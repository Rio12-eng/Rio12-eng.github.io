// A simplified blade: skin, ribs and spar, bolted to three struts. The spar bends with the real beam shape.
import * as THREE from './lib/three.module.min.js';

const SPAN = 0.95, END = 0.463, SHOWN = 4; // metres, bolt position, how much bending is exaggerated
const R = 0.62;

export function makeTurbine(canvas, { skyColor }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 20);

  scene.add(new THREE.HemisphereLight(0xf4ffe9, 0x5f7a4c, 1.55));
  const sun = new THREE.DirectionalLight(0xfff1d6, 3.4);
  sun.position.set(1.6, 1.9, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -1.4, right: 1.4, top: 1.4, bottom: -1.4, near: 0.5, far: 7 });
  sun.shadow.bias = -0.0006; sun.shadow.radius = 5;
  scene.add(sun);
  const back = new THREE.DirectionalLight(0xffffff, 1.1); back.position.set(-2, 0.6, -1.5); scene.add(back);

  /* materials */
  const grain = (base, dark, lines) => { // layer lines for printed PLA, wavy grain for birch, plain for metal
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = base; g.fillRect(0, 0, 256, 256); g.strokeStyle = dark;
    for (let i = 0; i < 256 && lines; i += lines === 'layers' ? 4 : 7) {
      g.globalAlpha = lines === 'layers' ? .22 : .1 + .16 * Math.abs(Math.sin(i * 1.7)); g.lineWidth = lines === 'layers' ? 1.2 : 1.5; g.beginPath();
      for (let x = 0; x <= 256; x += 16) g.lineTo(x, i + (lines === 'grain' ? 5 * Math.sin(x / 38 + i / 21) : 0));
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7); return t;
  };
  const LOOK = {
    pla: { map: grain('#9A6638', '#5d3817', 'layers'), roughness: .72, metalness: 0 },
    birch: { map: grain('#E9D3A7', '#a97f45', 'grain'), roughness: .6, metalness: 0 },
    alu: { map: grain('#C9D0D3', '#8f999d', null), roughness: .34, metalness: .75 },
  };
  const ribMat = new THREE.MeshStandardMaterial({ map: LOOK.pla.map, roughness: .7 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x17362f, roughness: .45, metalness: .35 });
  const bolt = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: .3, metalness: .6 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .2, roughness: .25, side: THREE.DoubleSide, depthWrite: false });
  const solidMat = new THREE.MeshStandardMaterial({ color: 0xf7f8f0, roughness: .55, side: THREE.DoubleSide });

  /* airfoil outline, chord along z, thickness along x */
  const foil = (chord, thick) => {
    const pts = [], y = t => 5 * thick * (.2969 * Math.sqrt(t) - .126 * t - .3516 * t * t + .2843 * t ** 3 - .1036 * t ** 4);
    for (let i = 0; i <= 28; i++) { const t = (1 - Math.cos(Math.PI * i / 28)) / 2; pts.push([(t - .32) * chord, y(t) * chord]); }
    for (let i = 27; i > 0; i--) { const t = (1 - Math.cos(Math.PI * i / 28)) / 2; pts.push([(t - .32) * chord, -y(t) * chord]); }
    const s = new THREE.Shape(); pts.forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); s.closePath(); return s;
  };
  const turn = g => { g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2); return g; }; // shape plane becomes horizontal
  const CH = .3, TH = .24;
  const ribShape = foil(CH * .97, TH * .95);
  const slot = new THREE.Path(); slot.absarc(.05, 0, .017, Math.PI / 2, -Math.PI / 2, true); slot.absarc(.118, 0, .012, -Math.PI / 2, Math.PI / 2, true); ribShape.holes.push(slot);
  const nose = new THREE.Path(); nose.absarc(-.05, 0, .014, 0, Math.PI * 2, true); ribShape.holes.push(nose);

  const blade = new THREE.Group(); blade.position.x = R; scene.add(blade);
  const ribs = [];
  for (let i = 0; i < 9; i++) {
    const g = turn(new THREE.ExtrudeGeometry(ribShape, { depth: .009, bevelEnabled: false, curveSegments: 12 }));
    const m = new THREE.Mesh(g, ribMat); m.position.y = -.44 + i * .11 - .0045; m.castShadow = m.receiveShadow = true; blade.add(m); ribs.push(m);
  }
  const skinGeo = turn(new THREE.ExtrudeGeometry(foil(CH, TH), { depth: SPAN, steps: 48, bevelEnabled: false })); skinGeo.translate(0, -SPAN / 2, 0);
  const skin = new THREE.Mesh(skinGeo, skinMat); skin.renderOrder = 3; blade.add(skin);
  const skinBase = skinGeo.attributes.position.array.slice();

  const sparGeo = new THREE.BoxGeometry(.026, SPAN, .026, 1, 120, 1);
  const sparBase = sparGeo.attributes.position.array.slice();
  sparGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(sparBase.length).fill(1), 3));
  const spar = new THREE.Mesh(sparGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 })); spar.castShadow = true; blade.add(spar);

  /* shaft, struts, bolts */
  const cyl = (r, h, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40), mat); m.castShadow = m.receiveShadow = true; return m; };
  const shaft = cyl(.026, 3, steel); scene.add(shaft);
  const arm = (y, angle, parent) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(R - .012, .016, .04), steel); b.position.set((R - .012) / 2, y, 0); b.castShadow = true; g.add(b); const h = cyl(.05, .034, steel); h.position.y = y; g.add(h); g.rotation.y = angle; parent.add(g); };
  [-END, 0, END].forEach(y => { arm(y, 0, scene); const p = cyl(.0105, .034, bolt); p.rotation.z = Math.PI / 2; p.position.set(.014, y, 0); blade.add(p); });
  [2.094, 4.189].forEach(a => { // the other two blades, skinned
    [-END, 0, END].forEach(y => arm(y, a, scene));
    const h = new THREE.Group(); const g = turn(new THREE.ExtrudeGeometry(foil(CH, TH), { depth: SPAN, bevelEnabled: false })); g.translate(0, -SPAN / 2, 0);
    const m = new THREE.Mesh(g, solidMat); m.position.x = R; m.castShadow = m.receiveShadow = true; h.add(m); h.rotation.y = a; scene.add(h);
  });

  /* beam physics: uniform load, clamped at three bolts */
  const local = y => { const L = END, a = Math.abs(y); return a >= L ? 0 : a / L; };
  const shape = y => { const u = local(y); return 16 * u * u * (1 - u) * (1 - u); };
  const moment = y => { const u = local(y); return Math.abs(6 * u - 1 - 6 * u * u); }; // 1 at the bolts, half that at midspan
  const cool = new THREE.Color('#2F6F63'), warm = new THREE.Color('#EFB23E'), hot = new THREE.Color('#C8391F'), tmp = new THREE.Color();
  const tint = r => r < .55 ? tmp.copy(cool).lerp(warm, r / .55 * .55) : tmp.copy(warm).lerp(hot, Math.min(1, (r - .55) / .4));

  let bend = 0, vel = 0, goal = 0, use = 0, useGoal = 0, id = 0, last = 0, onmove = () => {};
  const draw = () => renderer.render(scene, camera);
  function shapeAll() {
    const p = sparGeo.attributes.position, c = sparGeo.attributes.color;
    for (let i = 0; i < p.count; i++) { const y = sparBase[i * 3 + 1]; p.array[i * 3] = sparBase[i * 3] + shape(y) * bend; tint(moment(y) * use); tmp.toArray(c.array, i * 3); }
    p.needsUpdate = c.needsUpdate = true; sparGeo.computeVertexNormals();
    const s = skinGeo.attributes.position; for (let i = 0; i < s.count; i++) s.array[i * 3] = skinBase[i * 3] + shape(skinBase[i * 3 + 1]) * bend; s.needsUpdate = true; skinGeo.computeVertexNormals();
    ribs.forEach(m => m.position.x = shape(m.position.y + .0045) * bend);
    draw(); onmove();
  }
  function step(now) {
    let left = Math.min(.05, (now - last) / 1000 || .016); last = now;
    while (left > 0) { const h = Math.min(.008, left); vel += ((goal - bend) * 260 - vel * 17) * h; bend += vel * h; left -= h; }
    use += (useGoal - use) * .16;
    const still = Math.abs(goal - bend) < 2e-5 && Math.abs(vel) < 2e-4 && Math.abs(useGoal - use) < .004;
    if (still) { bend = goal; use = useGoal; vel = 0; }
    shapeAll(); id = still ? 0 : requestAnimationFrame(step);
  }
  let look = '';
  function set({ bendMm, use: u, material, jump }) {
    goal = bendMm / 1000 * SHOWN; useGoal = u;
    if (look !== material) { look = material; const L = LOOK[material]; ribMat.map = L.map; ribMat.roughness = L.roughness; ribMat.metalness = L.metalness; ribMat.needsUpdate = true; }
    if (jump) { bend = goal; use = useGoal; vel = 0; shapeAll(); } else if (!id) { last = performance.now(); id = requestAnimationFrame(step); }
  }
  const v = new THREE.Vector3();
  function handle() { v.set(R + shape(END / 2) * bend + .02, END / 2, .02).project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2]; }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const narrow = w / h < 1.05, d = narrow ? 2.85 : 2.62, a = .62;
    const cx = narrow && w < 600 ? .5 : .36; camera.position.set(Math.sin(a) * d + cx, .4, Math.cos(a) * d); camera.lookAt(cx, 0, 0);
    camera.updateProjectionMatrix(); draw();
  }
  return { set, handle, resize, onmove: f => { onmove = f; } };
}
