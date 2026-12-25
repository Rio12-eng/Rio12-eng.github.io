import { MAIL, MATERIALS, PROJECTS, FIRST, FIELDS, SPAR_STEPS, HOLDS, PHASES, PARTS, THEMES, SKILLS, ROLES, INTERESTS, ASK } from './content.js';
import { BRIEFS } from './briefs.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tween = (from, to, ms, fn, done) => { if (calm) { fn(to); done?.(); return { stop() {} }; } let id; const t0 = performance.now(); const step = n => { const p = clamp((n - t0) / ms, 0, 1); fn(from + (to - from) * (1 - (1 - p) ** 3)); p < 1 ? id = requestAnimationFrame(step) : done?.(); }; id = requestAnimationFrame(step); return { stop: () => cancelAnimationFrame(id) }; };
const press = (group, on) => group.forEach(b => b.setAttribute('aria-pressed', b === on));
// swap content with a short fade, so nothing blinks
const swap = (el, fill) => { if (calm || !el.innerHTML) return fill(); el.getAnimations().forEach(a => a.cancel()); const out = el.animate({ opacity: [1, 0] }, { duration: 110, easing: 'ease-out', fill: 'forwards' }); out.onfinish = () => { fill(); out.cancel(); el.animate({ opacity: [0, 1], transform: ['translateY(6px)', 'none'] }, { duration: 280, easing: 'cubic-bezier(.22,1,.36,1)' }); }; };
// a spring that calls back every frame until it settles
const spring = (fn, k = 240, c = 18) => { let x = 0, v = 0, to = 0, id = 0, t = 0; const go = n => { let left = Math.min(.05, (n - t) / 1000 || .016); t = n; while (left > 0) { const h = Math.min(.008, left); v += ((to - x) * k - v * c) * h; x += v * h; left -= h; } const still = Math.abs(to - x) < .05 && Math.abs(v) < .5; if (still) { x = to; v = 0; } fn(x); id = still ? 0 : requestAnimationFrame(go); }; return { to(n, kick = 0) { to = n; v += kick; if (calm) { x = n; v = 0; return fn(x); } if (!id) { t = performance.now(); id = requestAnimationFrame(go); } }, put(n) { x = to = n; v = 0; fn(x); } }; };
const LABEL = { spar: 'Blade study', sea: 'Energy case', greenquest: 'GreenQuest', kpi: 'Paramedic dashboard', prong: 'Prong sleeve', lab: 'Product dissections', sustainability: 'Sustainability', ask: 'Ask me', experience: 'See my experience', contact: 'Get in touch', life: 'See what I do outside engineering', projects: 'See all projects', cv: 'Open my CV', mail: 'Email me' };
const CV = 'https://rio12-eng.github.io/Emiliano_Rioja_CV.pdf';

/* ---------- 1. The blade you can load ---------- */
{
  const FULL = 1262, knob = $('#pull'), stage = $('#stage'), out = { n: $('#n'), mm: $('#mm'), f: $('#f'), say: $('#verdict'), src: $('#src') };
  let mat = 'pla', load = 0, view = null, run = null; const ease = $('#worst'), blade = $('#blade');
  const paint = () => {
    const m = MATERIALS[mat], share = load / FULL, bend = m.bend * share, fos = load < 1 ? Infinity : m.fos / share, full = load >= FULL - 1;
    out.n.textContent = Math.round(load).toLocaleString('en-CA'); out.mm.textContent = bend.toFixed(1);
    out.f.textContent = load < 1 ? '–' : fos > 9.9 ? 'over 9.9' : mat === 'alu' ? `about ${+fos.toFixed(1)}` : fos.toFixed(2);
    const t = load < 1 ? 'No load yet' : fos < 1 ? (full ? 'Too weak at full load. The target is 1.1' : 'Already too weak at this load') : full ? (fos >= 1.1 ? 'Estimated to meet the 1.1 target' : 'Below the 1.1 target') : 'Holds here. The full load is 1,262 N';
    if (out.say.textContent !== t) out.say.textContent = t;
    out.say.dataset.ok = load < 1 || fos >= 1; out.src.textContent = m.note; ease.textContent = full ? 'Ease the load' : 'Back to full load';
    if (stage.classList.contains('held')) knob.dataset.say = `${Math.round(load).toLocaleString('en-CA')} N`;
    knob.setAttribute('aria-valuenow', Math.round(load)); knob.setAttribute('aria-valuetext', `${Math.round(load)} newtons, safety factor ${out.f.textContent}`);
    view?.set({ bendMm: bend, use: load < 1 ? 0 : 1.1 / fos, material: mat, jump: calm });
  };
  const canvasH = () => $('#blade').clientHeight; const to = v => { load = clamp(v, 0, FULL); paint(); };
  import('./turbine.js').then(({ makeTurbine }) => {
    view = makeTurbine($('#blade'), {}); view.onmove(() => { const [x, y] = view.handle(); knob.style.transform = `translate(${x * stage.clientWidth}px,${blade.offsetTop + y * canvasH()}px)`; }); const fit = () => { view.resize(); paint(); }; const watch = new ResizeObserver(fit); watch.observe(stage); fit();
    stage.classList.add('ready'); setTimeout(() => { if (load === 0) to(FULL); }, calm ? 0 : 350);
  }).catch(() => { stage.classList.add('flat'); to(FULL); });
  let x0 = null, l0 = 0;
  const down = e => { if (!view) return; run?.stop(); x0 = e.clientX; l0 = load; stage.setPointerCapture(e.pointerId); stage.classList.add('held'); };
  stage.addEventListener('pointerdown', down);
  stage.addEventListener('pointermove', e => { if (x0 !== null) to(l0 + (e.clientX - x0) * FULL / Math.min(220, stage.clientWidth * .4)); });
  ['pointerup', 'pointercancel'].forEach(t => stage.addEventListener(t, () => { x0 = null; stage.classList.remove('held'); knob.dataset.say = 'Pull me'; }));
  knob.addEventListener('keydown', e => { const d = { ArrowRight: 50, ArrowUp: 50, ArrowLeft: -50, ArrowDown: -50, PageUp: 250, PageDown: -250, Home: -FULL, End: FULL }[e.key]; if (d) { e.preventDefault(); run?.stop(); to(load + d); } });
  $$('[data-mat]').forEach((b, _, all) => b.addEventListener('click', () => { run?.stop(); mat = b.dataset.mat; press(all, b); paint(); }));
  ease.addEventListener('click', () => { run?.stop(); to(load >= FULL - 1 ? 250 : FULL); });
}

/* ---------- 2. Every project at a glance, sorted for the visitor ---------- */
{
  const box = $('#lens'), list = $('#glance');
  list.innerHTML = PROJECTS.map(p => `<li data-id="${p.id}"><a href="#${p.id}"><b>${p.name}</b><span>${p.line}</span><i>${p.year}</i></a></li>`).join('');
  box.innerHTML = FIELDS.map(([k, n], i) => `<button data-k="${k}" aria-pressed="${!i}">${n}</button>`).join('');
  const show = k => {
    const rows = $$('li', list), was = new Map(rows.map(r => [r, r.offsetTop])), hit = r => k === 'all' || PROJECTS.find(p => p.id === r.dataset.id).why[k];
    const order = PROJECTS.map(p => $(`[data-id=${p.id}]`, list)); const rank = r => { const i = (FIRST[k] || []).indexOf(r.dataset.id); return i < 0 ? 99 : i; }; order.sort((a, b) => rank(a) - rank(b));
    order.forEach(r => { list.append(r); const p = PROJECTS.find(q => q.id === r.dataset.id); r.classList.toggle('off', !hit(r)); $('span', r).textContent = k !== 'all' && p.why[k] || p.line; });
    if (!calm) rows.forEach(r => { const d = was.get(r) - r.offsetTop; if (d) r.animate({ transform: [`translateY(${d}px)`, 'none'] }, { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' }); });
    press($$('button', box), $(`[data-k=${k}]`, box));
  };
  box.addEventListener('click', e => e.target.dataset.k && show(e.target.dataset.k));
}

/* ---------- 3. Spar steps ---------- */
{
  const tabs = $('#steps'), txt = $('#steptext'), pic = $('#stepfig');
  const arrows = Array.from({ length: 13 }, (_, i) => `M${66 + i * 39} 172V118m-7 11 7-11 7 11`).join('');
  const LOAD = `<svg viewBox="0 0 600 400" role="img" aria-label="The spar held at three bolts with 1,262 newtons spread along it"><rect width="600" height="400" fill="#EAF1E4"/><path d="${arrows}" fill="none" stroke="#34702F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="40" y="184" width="520" height="22" rx="3" fill="#9A6638"/><g fill="#10332B"><circle cx="47" cy="195" r="6"/><circle cx="300" cy="195" r="6"/><circle cx="553" cy="195" r="6"/><path d="m47 214 12 20H35ZM300 214l12 20h-24ZM553 214l12 20h-24Z"/></g><path d="M40 268V284M560 268V284M40 276H560" stroke="#10332B" stroke-width="1.5"/><g fill="#10332B" font-family="Instrument Sans,sans-serif" text-anchor="middle"><text x="300" y="58" font-size="30" font-weight="600">1,262 N at full load</text><text x="300" y="92" font-size="25">987 N spin + 275 N wind</text><text x="300" y="322" font-size="28">950 mm, held at three bolts</text></g></svg>`;
  const img = (f, a) => `<img src="${f}" alt="${a}" width="1500" height="1000">`;
  const PIC = { load: LOAD, bend: img('img/spar-deformation.jpg', 'ANSYS total deformation in wood PLA and birch'), stress: img('img/spar-stress.jpg', 'ANSYS equivalent stress in wood PLA and birch, highest at the end bolt holes'), hole: img('docs/spar-principal.jpg', 'ANSYS maximum principal stress in wood PLA and birch') };
  tabs.innerHTML = SPAR_STEPS.map(([n], i) => `<button aria-pressed="${!i}" data-i="${i}">${n}</button>`).join('');
  const show = i => { const [, t, f] = SPAR_STEPS[i]; swap(txt, () => { txt.textContent = t; }); { const old = [...pic.children]; pic.insertAdjacentHTML('beforeend', PIC[f]); const now = pic.lastElementChild; if (calm || !old.length) old.forEach(o => o.remove()); else now.animate({ opacity: [0, 1] }, { duration: 220, easing: 'ease-out' }).onfinish = () => old.forEach(o => o.remove()); } press($$('button', tabs), $(`[data-i="${i}"]`, tabs)); };
  tabs.addEventListener('click', e => e.target.dataset.i && show(+e.target.dataset.i)); show(0);
  ['img/spar-stress.jpg', 'docs/spar-principal.jpg'].forEach(f => { new Image().src = f; });
}

/* ---------- 4. Pull test ---------- */
{
  const svg = $('#pulltest'), plug = $('#plug'), hook = $('#hook'), coil = $('#coil'), grip = $('#grip'), read = $('#force'), say = $('#pullsay'), needle = $('#needle');
  let kind = 'none', force = 0, out = false, x0 = null, f0 = 0, back = null;
  const X = 342, MAX = 45, ST = 2.9; let slide = 0, stretch = 0;
  const paint = () => {
    const hx = X + slide, ex = hx + 96 + stretch;
    plug.setAttribute('transform', `translate(${slide} 0)`);
    hook.setAttribute('d', `M${hx - 12} 170H${hx + 20}`);
    let d = `M${hx + 20} 170`; const n = 9, w = (ex - hx - 20) / n; for (let i = 0; i < n; i++) d += `l${w / 4} -11 ${w / 2} 22 ${w / 4} -11`; coil.setAttribute('d', d);
    grip.setAttribute('transform', `translate(${ex} 170)`);
  };
  const S1 = spring(v => { slide = v; paint(); }, 190, 15), S2 = spring(v => { stretch = v; paint(); }, 420, 20);
  const draw = () => { const f = out ? HOLDS[kind][1] : force; read.textContent = Math.round(f); needle.style.transform = `scaleX(${f / MAX})`; needle.classList.toggle('low', out && f < 13); grip.setAttribute('aria-valuenow', Math.round(f)); };
  const reset = () => { out = false; force = 0; S1.to(0); S2.to(0); draw(); };
  const set = f => { if (out) return; force = clamp(f, 0, MAX); if (force >= HOLDS[kind][1]) { out = true; x0 = null; S1.to(112, 700); S2.to(0); swap(say, () => { say.textContent = HOLDS[kind][2]; }); } else S2.to(force * ST); draw(); };
  const pick = k => { back?.stop(); kind = k; $('#sleeve').style.display = k === 'sleeve' ? '' : 'none'; $('#clamp').style.display = k === 'clamp' ? '' : 'none'; $('#cup').style.display = k === 'suction' ? '' : 'none'; swap(say, () => { say.textContent = 'Pull the ring until the plug lets go'; }); press($$('[data-hold]'), $(`[data-hold=${k}]`)); reset(); };
  $$('[data-hold]').forEach(b => b.addEventListener('click', () => pick(b.dataset.hold)));
  const scale = () => 640 / svg.getBoundingClientRect().width;
  grip.addEventListener('pointerdown', e => { back?.stop(); if (out) { reset(); } x0 = e.clientX; f0 = force; grip.setPointerCapture(e.pointerId); });
  grip.addEventListener('pointermove', e => { if (x0 !== null) set(f0 + (e.clientX - x0) * scale() / ST); });
  ['pointerup', 'pointercancel'].forEach(t => grip.addEventListener(t, () => { x0 = null; if (!out) back = tween(force, 0, 350, set); }));
  grip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); out ? reset() : set(force + 2); } if (e.key === 'ArrowLeft') { e.preventDefault(); out ? reset() : set(force - 2); } });
  $('#pullfor').addEventListener('click', () => { back?.stop(); reset(); back = tween(0, HOLDS[kind][1], 900, set); });
  paint(); pick('none');
}

/* ---------- 5. Ten second test ---------- */
{
  const box = $('#ten'), go = $('#tengo'), bar = $('#tenbar'), q = $('#tenq'), a = $('#tena'); let timer = null;
  const stop = () => { clearTimeout(timer); box.dataset.state = 'ask'; q.hidden = false; $('button', q).focus({ preventScroll: true }); };
  go.addEventListener('click', () => { box.dataset.state = 'look'; bar.style.animation = 'none'; bar.offsetWidth; bar.style.animation = ''; timer = setTimeout(stop, 10000); $('#tenskip').focus({ preventScroll: true }); });
  $('#tenskip').addEventListener('click', stop);
  q.addEventListener('click', e => { const k = e.target.dataset.see; if (!k) return; q.hidden = true; box.dataset.state = 'told'; a.hidden = false; $('#tenyou').textContent = k === 'yes' ? 'Same as our volunteers.' : 'Our volunteers looked elsewhere.'; $('#tenagain').focus({ preventScroll: true }); });
  $('#tenagain').addEventListener('click', () => { a.hidden = true; box.dataset.state = 'idle'; go.focus({ preventScroll: true }); });
}

/* ---------- 6. Pilot phases, gas plant question, product parts ---------- */
{
  const r = $('#phase'), out = $('#phaseout'), show = i => { const [w, n, t] = PHASES[i]; swap(out, () => { out.innerHTML = `<b>${n}</b><span>${w}</span><p>${t}</p>`; }); $$('#phasemarks button').forEach((b, k) => b.setAttribute('aria-pressed', k <= i)); r.value = i; };
  $('#phasemarks').innerHTML = PHASES.map(([w], i) => `<button data-p="${i}">${w}</button>`).join('');
  $('#phasemarks').addEventListener('click', e => e.target.dataset.p && show(+e.target.dataset.p)); r.addEventListener('input', () => show(+r.value)); show(0);

  $('#who').addEventListener('click', e => { const t = e.target.dataset.a; if (!t) return; press($$('#who button'), e.target); const w = $('#whosay'); if (w.hidden) { w.hidden = false; if (!calm) w.animate({ opacity: [0, 1], transform: ['translateY(8px)', 'none'] }, { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }); } $('#whoyou').textContent = t; });

  const parts = $('#parts'), txt = $('#parttext'), pick = i => { swap(txt, () => { txt.innerHTML = `<b>${PARTS[i][0]}</b> ${PARTS[i][1]}`; }); press($$('button', parts), $$('button', parts)[i]); };
  parts.insertAdjacentHTML('beforeend', PARTS.map(([n], i) => `<button data-n="${i}" aria-label="${n}" style="left:${i * 100 / 6}%"></button>`).join(''));
  parts.addEventListener('click', e => e.target.dataset.n && pick(+e.target.dataset.n)); pick(2);
}

/* ---------- 7. Sustainability themes, roles and skills ---------- */
{
  const nav = $('#themes'), out = $('#theme'), show = i => { const [, t, id, l] = THEMES[i]; swap(out, () => { out.innerHTML = `<p>${t}</p><a href="#${id}">${l}</a>`; }); press($$('button', nav), $$('button', nav)[i]); };
  nav.innerHTML = THEMES.map(([n], i) => `<button data-t="${i}">${n}</button>`).join(''); nav.addEventListener('click', e => e.target.dataset.t && show(+e.target.dataset.t)); show(0);

  $('#roles').innerHTML = ROLES.map(([r, o, w, d]) => `<li><b>${r}</b><i>${w}</i><span>${o}</span>${d ? `<p>${d}</p>` : ''}</li>`).join('');
  $('#skills').innerHTML = SKILLS.map(([n, ids, t]) => `<li><b>${n}</b><span>${t}${ids.length ? `. <a href="#${ids[0]}">${LABEL[ids[0]]}</a>` : ''}</span></li>`).join('');
}

/* ---------- 8. Ask me ---------- */
{
  const topics = ['Hiring', 'Engineering', 'Sustainability', 'Me'], bar = $('#topics'), list = $('#questions'), form = $('#askform'), inp = $('#askq'), ans = $('#answer');
  let topic = topics[0];
  const words = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{2,}/g) || [];
  const skip = new Set('the a an and or of to in on is are was were be been do does did done you your yours have has had can could would will should what which who whom how why when where tell me my about with for from it its this that these any some at as so more most much many if give show see get know please like want need really ever still able into out up our we us they whats hows im working works'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(nesses|ness|ing|ies|ed|es|s|e)$/, '') : w.replace(/s$/, '');
  const bag = s => new Set(words(s).filter(w => !skip.has(w)).map(stem));
  const index = ASK.map(a => ({ key: new Set([...bag(a[1]), ...bag(a[3])]), body: bag(a[2]) }));
  const href = id => id === 'cv' ? CV : id === 'mail' ? `mailto:${MAIL}` : `#${id}`;
  const draw = on => { bar.innerHTML = topics.map(t => `<button aria-pressed="${t === topic}" data-t="${t}">${t}</button>`).join(''); list.innerHTML = ASK.map((a, i) => a[0] === topic ? `<li><button data-i="${i}" aria-pressed="${i === on}">${a[1]}</button></li>` : '').join(''); };
  const tell = i => { const [t, q, a, , id] = ASK[i]; swap(ans, () => { ans.innerHTML = `<h3></h3><p></p><a href="${href(id)}">${LABEL[id]}</a>`; $('h3', ans).textContent = q; $('p', ans).textContent = a; }); if (t) topic = t; draw(i); };
  const reveal = () => { if (innerWidth < 900) ans.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); };
  bar.addEventListener('click', e => { if (!e.target.dataset.t) return; topic = e.target.dataset.t; tell(ASK.findIndex(a => a[0] === topic)); });
  const choose = e => { if (e.target.dataset.i) { tell(+e.target.dataset.i); reveal(); } };
  list.addEventListener('click', choose); ans.addEventListener('click', choose);
  // An answer is shown only when it covers most of what was typed. Otherwise: say so, offer the closest questions and an email.
  const find = text => {
    const w = [...new Set(words(text).filter(x => !skip.has(x)).map(stem))]; if (!w.length) return { near: [] };
    const all = index.map((s, i) => { const hit = w.filter(x => s.key.has(x)).length; return { i, hit, score: hit * 3 + w.filter(x => s.body.has(x)).length }; }).sort((a, b) => b.score - a.score);
    const known = x => index.some(s => s.key.has(x) || s.body.has(x)), strange = w.filter(x => !known(x)).length, top = all[0];
    return top.hit && top.hit / w.length >= .5 && strange / w.length < .5 ? { best: top.i } : { near: all.filter(a => a.hit && ASK[a.i][0]).slice(0, 2).map(a => a.i) };
  };
  form.addEventListener('submit', e => {
    e.preventDefault(); const text = inp.value.trim(); if (!text) return inp.focus();
    const f = find(text); if (f.best !== undefined) { tell(f.best); return reveal(); }
    swap(ans, () => { ans.innerHTML = `<h3></h3><p>I haven’t answered that one here. Send it to me and I’ll reply myself.</p>${f.near.length ? `<div class="near"><b>The closest I have</b>${f.near.map(i => `<button data-i="${i}">${ASK[i][1]}</button>`).join('')}</div>` : ''}<a href="mailto:${MAIL}?subject=${encodeURIComponent('Question from your portfolio')}&body=${encodeURIComponent(text)}">Email me this question</a>`; $('h3', ans).textContent = text; }); reveal();
  });
  tell(0);
}

/* ---------- 9. The longer study behind each project ---------- */
{
  const dlg = $('#brief'), body = $('#briefbody'), title = $('#brieftitle'), by = $('#briefby');
  $$('[data-brief]').forEach(b => { b.insertAdjacentHTML('beforeend', `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4"/></svg>${BRIEFS[b.dataset.brief].button}`); });
  const show = id => { const d = BRIEFS[id]; title.textContent = d.title; by.textContent = d.by; body.innerHTML = d.html; dlg.showModal(); dlg.scrollTop = 0; $('#briefclose').focus({ preventScroll: true }); if (!calm) { dlg.animate({ transform: ['translateX(48px)', 'none'], opacity: [0, 1] }, { duration: 340, easing: 'cubic-bezier(.22,1,.36,1)' }); } };
  const close = () => { if (calm) return dlg.close(); dlg.animate({ transform: ['none', 'translateX(48px)'], opacity: [1, 0] }, { duration: 180, easing: 'ease-in' }).onfinish = () => dlg.close(); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-brief]'); if (b) show(b.dataset.brief); });
  $('#briefclose').addEventListener('click', close); dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
}

/* ---------- 10. Interests, with a ball to kick ---------- */
{
  $('#likes').innerHTML = INTERESTS.map(([n, t]) => `<li><b>${n}</b><p>${t}</p></li>`).join('');

  const svg = $('#pitch'), ball = $('#ball'), aim = $('#aim'), say = $('#kicksay'); let x, y, vx = 0, vy = 0, id = 0, turn = 0, drag = null, goals = 0, kicks = 0, last = 0;
  const HOME = [120, 200], place = () => { ball.setAttribute('transform', `translate(${x} ${y}) rotate(${turn})`); };
  const home = () => { [x, y] = HOME; vx = vy = 0; place(); if (!calm) ball.firstElementChild.animate({ opacity: [0, 1] }, { duration: 240 }); };
  const done = t => { id = 0; say.textContent = t; setTimeout(home, calm ? 0 : 700); };
  const fly = n => {
    const dt = Math.min(.03, (n - last) / 1000 || .016); last = n; x += vx * dt; y += vy * dt; turn += vx * dt * 1.4; vx *= 1 - 1.1 * dt; vy *= 1 - 1.1 * dt;
    if (y < 22 || y > 298) { y = clamp(y, 22, 298); vy *= -.7; } if (x < 22) { x = 22; vx *= -.7; }
    if (x > 560) { if (y > 92 && y < 228) { place(); goals++; return done(`Goal. That is ${goals} from ${kicks}`); } if (x > 578) { x = 578; vx *= -.6; } }
    place(); if (Math.hypot(vx, vy) < 60) return done('Just missed. Try again'); id = requestAnimationFrame(fly);
  };
  const kick = (dx, dy) => { kicks++; vx = dx; vy = dy; last = performance.now(); aim.setAttribute('d', ''); if (calm) { let n = 0; while (n++ < 600) { x += vx * .016; y += vy * .016; vx *= .982; vy *= .982; if (y < 22 || y > 298) vy *= -.7; if (x > 560 && y > 92 && y < 228) { goals++; return done(`Goal. That is ${goals} from ${kicks}`); } if (x > 578 || Math.hypot(vx, vy) < 60) return done('Just missed. Try again'); } } id = requestAnimationFrame(fly); };
  const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 640 / r.width, (e.clientY - r.top) * 320 / r.height]; };
  ball.addEventListener('pointerdown', e => { if (id) return; drag = at(e); ball.setPointerCapture(e.pointerId); });
  ball.addEventListener('pointermove', e => { if (!drag) return; const [px, py] = at(e), dx = clamp(HOME[0] - px, -100, 100), dy = clamp(HOME[1] - py, -100, 100); x = HOME[0] - dx * .5; y = HOME[1] - dy * .5; place(); aim.setAttribute('d', `M${HOME[0]} ${HOME[1]}L${HOME[0] + dx * 2} ${HOME[1] + dy * 2}`); });
  ball.addEventListener('pointerup', e => { if (!drag) return; drag = null; const dx = HOME[0] - x, dy = HOME[1] - y; if (Math.hypot(dx, dy) < 6) { aim.setAttribute('d', ''); return kick(620, (Math.random() - .5) * 260 - 40); } kick(dx * 19, dy * 19); });
  ball.addEventListener('pointercancel', () => { drag = null; aim.setAttribute('d', ''); home(); });
  ball.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !id) { e.preventDefault(); kick(620, (Math.random() - .5) * 260 - 40); } });
  home();
}

/* ---------- 11. The menu follows the page ---------- */
{
  const links = $$('header.bar a[href^="#"]'), spots = links.map(a => $(a.getAttribute('href'))); let due = false;
  const mark = () => { due = false; let on = -1; const tops = spots.map(s => s.getBoundingClientRect().top); const order = tops.map((t, i) => [t, i]).filter(([t]) => t < innerHeight * .4).sort((a, b) => b[0] - a[0]); if (order.length) on = order[0][1]; links.forEach((a, i) => i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(mark); } }, { passive: true }); mark();
}
