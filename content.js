// Everything here comes from Emiliano's CV, reports and project files.
export const MAIL = 'emi.rioja@mail.utoronto.ca';

// Linear results at the 1,262 N design load. Wood PLA and birch: ANSYS. Aluminum: estimate.
// Birch uses its 30 MPa ultimate strength. The report used a 45 MPa yield value, which gives 0.29.
export const MATERIALS = {
  pla: { name: 'Wood PLA', bend: 29.5, fos: 0.374, note: 'From my ANSYS run.' },
  birch: { name: 'Baltic birch', bend: 17.9, fos: 0.194, note: 'From my ANSYS run, using birch’s 30 MPa ultimate strength.' },
  alu: { name: 'Aluminum', bend: 1.6, fos: 2, note: 'An estimate, not a simulation. Fatigue is not checked.' },
};

// The project list. "why" is the line shown when a visitor picks that field, and FIRST is the order for it.
export const PROJECTS = [
  { id: 'spar', name: 'Wind turbine blade', line: 'Tested wood-filled PLA and birch in simulation. Neither is safe', year: '2026',
    why: { energy: 'Stress analysis of a wind turbine blade part, checked by hand', sustainability: 'Tested whether bio-based materials can carry a real load', design: 'Finite element analysis with a clear recommendation' } },
  { id: 'kpi', name: 'Paramedic dashboard', line: 'For Toronto Paramedic Services. 1 of 16 finalists from 200 nominated projects', year: '2026',
    why: { consulting: 'Presented to a real client. 1 of 16 finalists from 200 nominated projects', design: 'Requirements, concept comparison and testing for a real client' } },
  { id: 'greenquest', name: 'GreenQuest', line: 'A campus app for commuting and waste emissions. Joint third of eleven teams', year: '2026',
    why: { sustainability: 'Led the research on the university’s indirect (Scope 3) emissions', consulting: 'Stakeholders, feasibility and a phased pilot, pitched to industry judges' } },
  { id: 'sea', name: 'AI and gas plants', line: 'Wrote the case and led operations for an energy efficiency competition', year: '2026',
    why: { energy: 'A case on making an Ontario gas plant more efficient without losing control of it', sustainability: 'Weighs efficiency gains against safety and accountability', consulting: 'Turned dense standards into a brief student teams could use' } },
  { id: 'prong', name: 'Prong sleeve', line: 'A silicone sleeve that added grip in a pull test', year: '2025',
    why: { design: 'Requirements, prototypes, force tests and a decision matrix' } },
  { id: 'lab', name: 'Product dissections', line: 'Three real products measured and rebuilt in SolidWorks', year: '2026',
    why: { design: 'Gear trains and planetary gears as parts, assemblies and drawings' } },
];
export const FIRST = { energy: ['spar', 'sea'], sustainability: ['greenquest', 'spar', 'sea'], consulting: ['kpi', 'greenquest', 'sea'], design: ['spar', 'prong', 'lab', 'kpi'] };
export const FIELDS = [['all', 'Everything'], ['energy', 'Energy'], ['sustainability', 'Sustainability'], ['consulting', 'Consulting'], ['design', 'Mechanical design']];

export const SPAR_STEPS = [
  ['Load', 'Spinning throws the blade outward with 987 N, and wind adds at most 275 N. UTWind supplied both values. I modelled the full spar, a hollow 12.7 mm square tube, held rigidly at its three bolts.', 'load'],
  ['Check', 'A beam theory hand calculation matched the deflection and strain energy within 1.5%. That confirms the stiffness of the model, not the stress peaks at the holes.', 'bend'],
  ['Result', 'The target was a safety factor of 1.1. Wood PLA reached 0.37. Birch reached 0.29, or about 0.19 using its ultimate strength. Stress is highest at the end bolts.', 'stress'],
  ['Limits', 'The model is linear and its bolts are perfectly rigid. Fatigue, heat and the weak directions in printed layers and wood grain are not included.', 'hole'],
];

export const HOLDS = {
  none: ['No sleeve', 11.8, 'It lets go at about 12 N, close to the 13 N minimum in the CSA standard. This is the charger falling out.'],
  sleeve: ['Our sleeve', 21.6, 'About 22 N: the outlet’s own 12 N plus the 10 N the sleeve added in a proxy test. Small, and still easy to pull out by hand.'],
  clamp: ['Clamp', 31.4, 'About 31 N. It holds harder, but it is bulky and snagged on backpack pockets.'],
  suction: ['Suction cup', 40.2, 'About 40 N. The strongest and still low-profile, but it takes the most force to unplug on purpose.'],
};

export const PHASES = [
  ['Month 1', 'Deployment', 'QR codes go up at refill stations, campus cafés and sustainability hubs. Students start logging actions and earning points.'],
  ['Months 2 to 3', 'Engagement', 'Residence competitions, sustainability clubs and campus events bring more people in.'],
  ['Months 4 to 6', 'Optimization', 'Participation data refines the missions, rewards and leaderboards, ready for a campus-wide rollout.'],
];

export const PARTS = [
  ['Assembly', 'The full drive, with every part on one axis.'],
  ['Case', 'Holds the gears in line and carries the ring gear.'],
  ['Sun gear', 'Sits on the motor and drives the planet gears around it.'],
  ['Planet carrier', 'Its three pins hold the planet gears and pass on their rotation.'],
  ['Lower carrier', 'The second carrier, with a shaft toward the bit.'],
  ['Bit holder', 'The output end. The brief also asked for a button that locks the output shaft.'],
];

export const THEMES = [
  ['Materials', 'A bio-based material only helps if the part survives. I tested wood PLA and birch for a turbine blade spar, and neither was strong enough. I have not compared their life-cycle impact with aluminum yet.', 'spar', 'See the blade study'],
  ['Habits', 'GreenQuest assumes people choose the sustainable option more often when it fits the day they already have. A pilot would have to test that.', 'greenquest', 'See GreenQuest'],
  ['Energy', 'Efficiency can lower the emissions of each unit of electricity while gas plants still run. It does not replace retiring them, and it does not address upstream methane.', 'sea', 'See the energy case'],
  ['Community', 'I plant and harvest at the U of T Sky Garden, a rooftop garden, and present wind energy at Hi-Skule, Skule Fair and an Engineers Without Borders workshop.', 'life', 'See what else I do'],
];

export const SKILLS = [
  ['ANSYS', ['spar'], 'Static structural analysis of turbine blade parts, with a hand calculation'],
  ['SolidWorks', ['lab'], 'Parts, assemblies and drawings, with my team, for three real products'],
  ['Prototyping and testing', ['prong'], 'Built and pull-tested several concepts with a team of four'],
  ['Requirements', ['kpi', 'prong'], 'Written for a real client, and tied to CSA and NEMA standards'],
  ['Comparing concepts', ['kpi', 'prong'], 'Pugh charts, a scoring method, used on two projects'],
  ['Stakeholder mapping', ['greenquest', 'kpi'], 'For a campus platform and a paramedic service'],
  ['Technical writing', ['sea', 'spar'], 'A competition case and an analysis report'],
  ['Emissions research', ['greenquest'], 'Scope 3: student commuting and waste at the University of Toronto'],
  ['3D printing', [], 'Prusa i3 and Bambu Lab printers'],
  ['Data tools', [], 'Python and Minitab in coursework, MATLAB (MathWorks Onramp completed), Excel and Google Workspace'],
];

// [role, organization, when, what I did]
export const ROLES = [
  ['Competitions Operational Director', 'Sustainable Engineers Association', '2026 to present', 'Lead operations for the Energy Efficiency Competition and wrote its 2026 case.'],
  ['3D Printing and Manufacturing', 'UTWind, wind turbine design team', '2025 to present', 'Analyze blade parts in ANSYS, helped design and build the electrical cabinet, and present wind energy at outreach events.'],
  ['Operational Director', 'Mexican Students Association, a new student group', '', 'Help set up how the group runs from scratch.'],
  ['Intern, Global Markets and Treasury', 'Actinver, Mexico City', '', 'Supported treasury and middle-office operations across trading desks, currencies, funds and exchanges.'],
  ['BASc in Mechanical Engineering, PEY Co-op', 'University of Toronto', 'Spring 2030', ''],
];

export const INTERESTS = [
  ['Soccer', 'I play Division 1 intramural soccer with Skule B, the engineering faculty team.'],
  ['Running', 'I am training for a half marathon in Toronto in May 2027.'],
  ['Markets', 'I follow the stock market and like comparing how different investment strategies behave over time.'],
  ['Growing food', 'At the U of T Sky Garden I plant, harvest and look after a rooftop garden above the city.'],
  ['Teaching', 'I taught history and math to 45 fifth-graders with games, riddles and puzzles.'],
];

// [topic, question, answer, extra search words, link]. A blank topic is only shown when someone searches for it.
export const ASK = [
  ['Hiring', 'What are you looking for?', 'An internship from May to August 2027, for 12 to 16 weeks, in energy, sustainability or engineering consulting. Toronto first, then the rest of Ontario and Canada. I am not looking for a 12 to 16 month PEY placement yet.', 'internship role job seek opportunity want seeking position pey coop placement full', 'contact'],
  ['Hiring', 'Tell me about yourself', 'I am a second-year mechanical engineering student at the University of Toronto. A hike in Oaxaca got me interested in sustainability. I analyze blade parts for the wind turbine team, wrote an energy competition case, and have presented a design to Toronto Paramedic Services. I like testing an idea properly, even when the answer turns out to be no.', 'yourself introduce introduction background story bio why hire strengths strength best good', 'projects'],
  ['', 'When are you available, and for how long?', 'May to August 2027, for 12 to 16 weeks.', 'availability start end date dates long weeks months length duration term summer begin free full time part work', 'contact'],
  ['Hiring', 'Have you worked with a real client?', 'Yes. Our team of five designed a dispatch dashboard for Toronto Paramedic Services. I worked on requirements and stakeholder analysis, compared concepts, and presented our conclusions to the client in April 2026.', 'client paramedic dashboard presentation customer', 'kpi'],
  ['Hiring', 'What was your part in the team projects?', 'On the paramedic dashboard: requirements, stakeholders, comparing concepts and presenting. On GreenQuest: leading the emissions research. In the machine design course I led the research on the wheel for our suspension platform. The blade analysis is my own, using loads supplied by UTWind.', 'role contribution individual teamwork responsible yourself team player group personally', 'projects'],
  ['Me', 'What have you led?', 'Operations for the SEA Energy Efficiency Competition, including writing its case. I am also Operational Director of the Mexican Students Association, a new group where much of the work is setting things up from scratch.', 'leadership lead leader manage director organize', 'experience'],
  ['Hiring', 'Do you have hands-on experience?', 'Yes. At UTWind I helped design and build an electrical cabinet for the turbine, with custom shelving and a magnetic door closure. With my teams, I also built and pull-tested prototypes for the prong sleeve, and took apart and measured three products.', 'hands build built shop workshop machine tools practical fabrication site manufacturing cabinet safety lab experience work', 'experience'],
  ['Engineering', 'What are you still learning?', 'SolidWorks, mostly. My team has rebuilt mechanisms from three real products and I keep practising. MATLAB is also new to me: so far I have finished the MathWorks Onramp.', 'weakness weaknesses improve worst bad learn learning beginner', 'experience'],
  ['Me', 'When do you graduate?', 'Spring 2030, with a BASc in Mechanical Engineering and the PEY Co-op program at the University of Toronto.', 'graduation graduate year degree class 2030 pey university school program', 'experience'],
  ['Engineering', 'How do you know your simulation is right?', 'I checked it with a beam theory hand calculation, which matched the deflection and strain energy within 1.5%. That confirms the stiffness, not the stress peaks at the bolt holes. Simple bending alone gives about 100 MPa at the bolts, twice what wood PLA can take, so the conclusion holds either way.', 'fea ansys validation validate verify mesh accuracy correct trust check', 'spar'],
  ['Engineering', 'Tell me about something that failed', 'Both materials in the blade study. On the prong sleeve, our first assumption failed too: we expected plugs to fall out by tipping. In our tests they did tip, but stayed connected, and a small straight pull took them out. That changed which ideas we kept.', 'failure fail mistake wrong lesson learned challenge problem', 'prong'],
  ['Engineering', 'How do you choose between designs?', 'Requirements first, then a feasibility screen, then a Pugh chart, which scores each idea against the same criteria. When I can, I test before deciding. The prong sleeve was not the strongest option, but it was the easiest to live with.', 'decision decide pugh concept selection trade off tradeoff matrix', 'prong'],
  ['Engineering', 'How was the pull test done?', 'We loosened a new outlet by hand to imitate a worn one and pulled with a spring scale. It was a proxy test: the outlet alone let go at 11.8 N, the sleeve added 9.8 N, and we summed the two. The scale reads to about 2 N, so treat the numbers as indicative.', 'method measure force scale uncertainty error newton 22 prong sleeve', 'prong'],
  ['Engineering', 'What have you studied so far?', 'Thermodynamics, materials science, mechanical engineering design, probability and statistics, and engineering analysis.', 'courses course coursework classes class subjects study', 'experience'],
  ['Engineering', 'Which tools do you use?', 'ANSYS and SolidWorks for engineering, Python, MATLAB, Minitab and Excel for data, and 3D printing for prototypes.', 'software tool programs python excel ansys solidworks matlab skill skills cad code coding programming', 'experience'],
  ['Engineering', 'Can I read the full reports?', 'Every project has a button that opens a longer page. The blade study is a web version of my own report. The course reports are not posted, because the university asks students to keep coursework offline, but I am happy to talk through them.', 'document report reports pdf download paper', 'projects'],
  ['Sustainability', 'Why does sustainability matter to you?', 'It started with a hike in the Sierra Sur in Oaxaca, where I met people whose daily lives depend closely on the land around them. It made me question what I count as progress. I want to ask who a project affects before I call it an improvement.', 'purpose oaxaca hike values green climate care passion passionate', 'sustainability'],
  ['Sustainability', 'What are Scope 3 emissions?', 'Indirect emissions across an organization’s value chain, excluding the energy it buys, which is Scope 2. Commuting, waste and purchased goods are examples. At the University of Toronto, student commuting and waste were about 17,600 tonnes of CO₂e in fiscal 2023, roughly 4% of its Scope 3 estimate, excluding investments.', 'carbon ghg footprint co2 commuting waste scope emissions', 'greenquest'],
  ['Sustainability', 'Did the bio-based materials work?', 'Not for this part. Wood PLA and Baltic birch both fell well below the safety target for the blade spar. I tested strength, not life-cycle impact, so whether they are truly greener than aluminum is still an open question.', 'wood pla birch bio materials material spar blade lca life cycle', 'spar'],
  ['Sustainability', 'Why write a case about a gas plant?', 'Because gas plants are still running and the decisions about them are hard. The case asks teams to make one more efficient with AI, then to weigh every gain against safety failsafes and who is accountable.', 'natural gas ai ieso nerc power generation energy', 'sea'],
  ['Sustainability', 'What do you do at UTWind?', 'I am on the 3D Printing and Manufacturing subteam. I run finite element analysis on blade parts, helped build the electrical cabinet, and present wind energy at outreach events.', 'wind turbine club cabinet utwind renewable energy', 'spar'],
  ['Sustainability', 'What do you do for it outside class?', 'I direct competitions for the Sustainable Engineers Association, volunteer at the U of T Sky Garden, and volunteered at an Ontario Geothermal Association event.', 'volunteer garden geothermal clubs community extracurricular', 'life'],
  ['Me', 'Which languages do you speak?', 'Spanish is my first language, English is fluent, and I have a B1 certificate in French.', 'language languages spanish french english bilingual speak', 'experience'],
  ['Me', 'Do you have any finance experience?', 'Yes. I interned at Actinver in Mexico City, in the Global Markets and Treasury Office. I supported treasury and middle-office operations across trading desks, currencies, funds and exchanges.', 'finance financial bank money investment actinver job experience', 'experience'],
  ['Me', 'Can you explain technical work simply?', 'I turned dense power system standards into a brief for student teams, explain wind energy at outreach events, and taught history and math to 45 fifth-graders with games.', 'communication communicate teaching writing explain outreach', 'sea'],
  ['Me', 'What do you do for fun?', 'I play Division 1 intramural soccer with Skule B. I am also training for a half marathon in Toronto in May 2027, follow the markets, and help at a rooftop garden.', 'running run runner marathon half race soccer football hobby sport sports hobbies interests free time investing fun play', 'life'],
  ['', 'Do you have work experience?', 'Yes. I interned at Actinver in Mexico City, supporting treasury and middle-office operations. I have not had an engineering job yet. My engineering experience comes from UTWind and team design projects, including one for Toronto Paramedic Services.', 'work experience job jobs employment employed worked professional', 'experience'],
  ['', 'Would you relocate?', 'Yes. Toronto is my first choice, and I am open to roles across Canada.', 'relocate relocation move moving calgary vancouver montreal ottawa alberta ontario remote location city travel', 'contact'],
  ['', 'Can I see your CV?', 'Yes, it is one page. Open it with the link below.', 'cv resume résumé curriculum', 'cv'],
  ['', 'Are you authorized to work in Canada?', 'Happy to confirm. Email me and I will send my work eligibility and any co-op paperwork.', 'authorized authorization eligible eligibility permit visa citizen citizenship legally legal able sponsor sponsorship status', 'mail'],
  ['', 'How can I reach you?', 'Email is best: emi.rioja@mail.utoronto.ca. I am also on LinkedIn, linked at the end of the page.', 'phone number call contact email reach linkedin', 'mail'],
  ['', 'What are your grades?', 'My grades are not on this page. Email me and I can send what you need.', 'gpa grade grades marks average transcript cgpa', 'mail'],
];
