'use strict';
(() => {
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const create = (tag, cls, content) => { const el = document.createElement(tag); if (cls) el.className = cls; if (content !== undefined) el.textContent = content; return el; };
  const imagePath = name => 'assets/images/' + name + '.webp';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [
    { id: 'future', name: 'Future Vision', word: 'FUTURE', head: ['The future is yours', 'to create.'], desc: 'Inspire the next generation of curious learners, engineers, innovators and responsible technology creators.', cta: 'Discover our vision', href: '#ecosystem', kicker: 'THE WORLD OF POSSIBILITY', label: 'ASTRONAUT / FUTURE ASPIRATIONS', bg: '#100f28', tone: '#3e326d', accent: '#b5bbff', thumb: '#6251a9', objects: ['satellite', 'drone'], skills: ['Space Tech', 'Autonomy', 'Drones', 'Tech Ethics'], project: 'Autonomous Drone Mission', projectDesc: 'Design flight logic and telemetry for simulated missions.', outcome: 'Mission Simulation', alt: 'Original futuristic astronaut with research satellite and exploration drone' },
    { id: 'innovate', name: 'Innovate', word: 'INNOVATE', head: ['Imagine & build.', 'Innovate.'], desc: 'Connect coding, electronics and intelligent systems to explore original solutions for real-world problems.', cta: 'Explore innovation', href: '#projects', kicker: 'THE WORLD OF INTELLIGENCE', label: 'AI PROCESSOR / ORIGINAL SOLUTIONS', bg: '#071a17', tone: '#14584a', accent: '#79f3cd', thumb: '#157b63', objects: ['ai', 'sensor'], skills: ['IoT Systems', 'Embedded AI', 'Prototyping', 'Data'], project: 'Intelligent Home Hub', projectDesc: 'Automate lighting and safety alerts with connected sensors.', outcome: 'IoT Prototype', alt: 'Futuristic robotic hand holding a glowing artificial intelligence processor' },
    { id: 'learn', name: 'Learn', word: 'LEARN', head: ["Don't just use tech.", "Understand it."], desc: 'Explore computing, programming and AI. Discover how technology works — and begin creating your own.', cta: 'Explore learning', href: '#programs', kicker: 'THE WORLD OF LEARNING', label: 'HUMANOID ROBOT / COMPUTING & AI', bg: '#071425', tone: '#143e6e', accent: '#69d5ff', thumb: '#185a96', objects: ['cpu', 'memory'], skills: ['Python', 'Logic', 'AI Basics', 'Algorithms'], project: 'Mini AI Chatbot', projectDesc: 'Build a smart conversational assistant from scratch.', outcome: 'Working AI App', alt: 'Friendly futuristic humanoid robot with floating computing components' },
    { id: 'build', name: 'Build', word: 'BUILD', head: ['Turn your ideas', 'into reality.'], desc: 'Build software, circuits and robotic projects. Bring imagination and real engineering principles together.', cta: 'Explore projects', href: '#projects', kicker: 'THE WORLD OF ENGINEERING', label: 'ROBOTIC ROVER / HARDWARE & CODE', bg: '#21130e', tone: '#6b3514', accent: '#ffbb73', thumb: '#b25a24', objects: ['motor', 'gear'], skills: ['Circuits', 'Sensors', 'Robotics', 'Hardware'], project: 'Smart Obstacle Rover', projectDesc: 'Assemble motors & ultrasonic sensors to navigate paths.', outcome: 'Live Hardware Bot', alt: 'Advanced robotic rover with electronic and mechanical components' }
  ];
  const programs = [
    { id: 'computers', name: 'Computer Fundamentals', category: 'Software', focus: 'Foundations', desc: 'Understand how digital devices, operating systems and software work.', topics: ['Computer hardware and software', 'Operating systems and files', 'Digital literacy and responsible use', 'Introduction to computational thinking'], example: 'Explore the components of a computer and explain how they work together.' },
    { id: 'coding', name: 'Coding & Programming', category: 'Software', focus: 'Foundations', desc: 'Learn logic, Python and creative problem solving through code.', topics: ['Programming logic and variables', 'Conditions and loops', 'Functions and Python foundations', 'Debugging and problem solving'], example: 'Build a small quiz, game or useful Python program.' },
    { id: 'web', name: 'Web Development', category: 'Software', focus: 'Creative coding', desc: 'Design and build websites and browser-based tools.', topics: ['HTML structure', 'CSS layouts and styling', 'JavaScript interaction', 'Responsive design'], example: 'Create a personal portfolio or an interactive webpage.' },
    { id: 'networking', name: 'Networking', category: 'Software', focus: 'Connected systems', desc: 'Explore how computers communicate and how the internet works.', topics: ['Network fundamentals', 'Routers and servers', 'IP addresses and connections', 'Safe and responsible network use'], example: 'Design and explain a simple conceptual network diagram.' },
    { id: 'electronics', name: 'Electronics', category: 'Hardware', focus: 'Practical engineering', desc: 'Explore supervised low-voltage circuits, components and sensors.', topics: ['Safe low-voltage circuits', 'Breadboards and electronic components', 'Sensors, inputs and outputs', 'Microcontroller principles'], example: 'Build a supervised sensor-driven indicator prototype.' },
    { id: 'robotics', name: 'Robotics', category: 'Hardware', focus: 'Practical engineering', desc: 'Combine mechanics, motors, controllers and code in robotic projects.', topics: ['Mechanical assembly', 'Motors and movement', 'Sensors and control logic', 'Guided robotics prototypes'], example: 'Create and test an age-appropriate programmable robot car.' },
    { id: 'iot', name: 'Internet of Things', category: 'Intelligent systems', focus: 'Connected systems', desc: 'Explore how sensors and connected devices interact with the world.', topics: ['Connected device concepts', 'Environmental sensing', 'Data collection', 'Smart automation'], example: 'Design a supervised soil-moisture monitoring demonstration.' },
    { id: 'ai', name: 'Artificial Intelligence', category: 'Intelligent systems', focus: 'Emerging technology', desc: 'Understand AI concepts, data, patterns and responsible use.', topics: ['AI literacy and concepts', 'Data and pattern recognition', 'Practical AI ideas', 'Responsible and ethical AI'], example: 'Explore how a simple classifier recognizes patterns.' },
    { id: 'innovation', name: 'Innovation Projects', category: 'Intelligent systems', focus: 'Project-based learning', desc: 'Combine skills to imagine, design, test and refine original solutions.', topics: ['Design thinking', 'Software and hardware integration', 'Prototyping and testing', 'Presenting and documenting work'], example: 'Develop an original guided project addressing a useful problem.' }
  ];
  const grades = [
    { grade: 6, title: 'Technology Explorer', tag: 'Foundations', description: 'Discover how computers work, build digital confidence and begin experimenting with computational thinking.', skills: ['Computer basics', 'Digital literacy', 'Visual programming', 'Creative exploration'], image: 'computers', interest: 'computers' },
    { grade: 7, title: 'Digital Creator', tag: 'Foundations', description: 'Build confidence with programming logic, interactive activities and introductory digital projects.', skills: ['Programming logic', 'Problem solving', 'Interactive activities', 'Small digital projects'], image: 'coding', interest: 'coding' },
    { grade: 8, title: 'Young Coder', tag: 'Exploration', description: 'Explore Python foundations, logical exercises and introductory circuits or sensors where appropriate.', skills: ['Python foundations', 'Algorithms', 'Circuit basics', 'Guided experiments'], image: 'electronics', interest: 'coding' },
    { grade: 9, title: 'Technology Creator', tag: 'Creation', description: 'Apply code and web foundations to practical software and hardware prototypes.', skills: ['Python projects', 'Web foundations', 'Electronics', 'Guided prototypes'], image: 'web', interest: 'web' },
    { grade: 10, title: 'Technology Innovator', tag: 'Integration', description: 'Connect software, robotics, IoT and automation principles in progressively integrated projects.', skills: ['Web applications', 'Robotics', 'IoT', 'Automation'], image: 'robotics', interest: 'robotics' },
    { grade: 11, title: 'Future Engineer', tag: 'Integration', description: 'Explore software development, integrated hardware systems and intelligent technology concepts.', skills: ['Software engineering', 'Embedded concepts', 'AI literacy', 'Engineering projects'], image: 'ai', interest: 'ai' },
    { grade: 12, title: 'Future Technologist', tag: 'Innovation', description: 'Develop multidisciplinary projects, refine designs, document learning and explore capstone concepts.', skills: ['Advanced projects', 'Portfolio development', 'Integrated systems', 'Innovation'], image: 'innovation', interest: 'innovation' }
  ];
  const projects = [
    { id: 'rover', name: 'Programmable Rover', interest: 'robotics', desc: 'Combine wheels, motors, a controller and code to explore movement and sensing.', topics: ['Mechanical assembly', 'Control logic', 'Safe sensor integration', 'Test and refine behavior'], example: 'Investigate how control logic changes a small rover’s movement.' },
    { id: 'irrigation', name: 'Smart Irrigation', interest: 'iot', desc: 'Explore how environmental sensing can inform water-monitoring and automation concepts.', topics: ['Soil moisture sensing', 'Microcontroller principles', 'Inputs and outputs', 'Observe and document data'], example: 'Observe moisture readings and describe how they could inform a supervised decision.' },
    { id: 'home', name: 'Smart Home Prototype', interest: 'electronics', desc: 'Create a safe miniature demonstration of connected devices and sensor-based control.', topics: ['Electronic sensors', 'Logical conditions', 'Connected device concepts', 'Test and present a prototype'], example: 'Build a supervised low-voltage model showing simple sensor-based responses.' }
  ];
  const hero = $('.hero'), stage = $('#hero-stage'), art = $('#hero-art'), visuals = $('#visuals'), ambient = $('#ambient-visuals');
  let index = 0, desired = 0, ticket = 0, activeFilter = 'All domains', activeGrade = grades[0], detailInterest = 'general', previousFocus = null, pointer = null, summary = null, toastTimer;
  const safeIndex = i => (i + scenes.length) % scenes.length;
  const sceneEls = [], ambientEls = [];
  function setTheme(s) { hero.style.setProperty('--hero-bg', s.bg); hero.style.setProperty('--hero-tone', s.tone); hero.style.setProperty('--hero-accent', s.accent); $('meta[name=theme-color]').setAttribute('content', s.bg); }
  function restart(el, name) { el.classList.remove(name); void el.offsetWidth; el.classList.add(name); }
  function updateHero(s, i) {
    const word = $('#scene-word'); word.textContent = s.word; word.classList.toggle('long', s.word.length > 6); restart(word, 'word-in');
    const h = $('#hero-headline'); h.replaceChildren();
    s.head.forEach((t, k) => { if (k) { h.append(document.createElement('br'), document.createTextNode(' ')); } const el = k === s.head.length - 1 ? create('em', '', t) : document.createTextNode(t); h.append(el); });
    $('#hero-kicker').textContent = s.kicker; $('#hero-description').textContent = s.desc; $('#hero-cta').textContent = s.cta; $('#hero-cta').href = s.href;
    $('#world-skills').replaceChildren(...s.skills.map(t => create('span', '', t))); $('#world-project').textContent = s.project; $('#world-project-desc').textContent = s.projectDesc; $('#world-outcome').textContent = s.outcome;
    $('#scene-progress').style.width = ((i + 1) / scenes.length * 100) + '%'; $('#scene-status').textContent = s.name + ': ' + s.desc;
    restart($('#hero-copy'), 'copy-in');
  }
  const placements = [
    { left: '4%', top: '18%', size: '14%', p: 1.6, d: '6.4s', delay: '-1.7s', fg: false },
    { left: '77%', top: '68%', size: '17%', p: 2.1, d: '5.8s', delay: '-3.1s', fg: true },
    { left: '82%', top: '20%', size: '11%', p: 1.3, d: '7.2s', delay: '-4s', fg: false },
    { left: '12%', top: '70%', size: '10%', p: 2.0, d: '6.5s', delay: '-2.3s', fg: true }
  ];
  const cornerPlacements = [
    { left: '2%', top: '4%', size: '74px', p: 1.1, d: '7.0s', delay: '-1.2s', opacity: .55 },
    { right: '2%', top: '4%', size: '82px', p: 1.4, d: '6.2s', delay: '-2.6s', opacity: .65 },
    { left: '3%', bottom: '4%', size: '86px', p: 1.6, d: '6.8s', delay: '-3.4s', opacity: .65 },
    { right: '2%', bottom: '4%', size: '90px', p: 1.8, d: '5.9s', delay: '-0.9s', opacity: .75 }
  ];
  scenes.forEach((s, i) => {
    const v = create('div', 'scene-visual' + (i === 0 ? ' active' : '')); v.dataset.scene = s.id;
    const parts = placements.map((pos, k) => { const wrap = create('div', 'sprite-wrap' + (pos.fg ? ' foreground' : '')); Object.assign(wrap.style, { left: pos.left, top: pos.top, width: pos.size, aspectRatio: '1' }); wrap.style.setProperty('--parallax', pos.p); wrap.style.setProperty('--duration', pos.d); wrap.style.setProperty('--delay', pos.delay); const img = create('img', 'sprite'); img.alt = ''; img.dataset.src = imagePath('sprite-' + s.objects[k % 2]); wrap.append(img); return wrap; });
    const main = create('div', 'main-art'), img = create('img'); img.alt = s.alt; img.dataset.src = imagePath(s.id); img.decoding = 'async'; if (i === 0) img.fetchPriority = 'high'; main.append(img); v.append(parts[0], parts[2], main, parts[1], parts[3]); visuals.append(v); sceneEls.push(v);
    const c = create('div', 'corner-scene' + (i === 0 ? ' active' : ''));
    cornerPlacements.forEach((pos, k) => { const wrap = create('div', 'corner-sprite'); Object.assign(wrap.style, { width: pos.size, opacity: pos.opacity }); if (pos.left) wrap.style.left = pos.left; if (pos.right) wrap.style.right = pos.right; if (pos.top) wrap.style.top = pos.top; if (pos.bottom) wrap.style.bottom = pos.bottom; wrap.style.setProperty('--parallax', pos.p); wrap.style.setProperty('--duration', pos.d); wrap.style.setProperty('--delay', pos.delay); const ci = create('img'); ci.alt = ''; ci.dataset.src = imagePath('sprite-' + s.objects[(k === 1 || k === 2) ? 1 : 0]); wrap.append(ci); c.append(wrap); });
    ambient.append(c); ambientEls.push(c);
  });
  function loadScene(i) { const v = sceneEls[i]; for (const img of [...$$('img', v), ...$$('img', ambientEls[i])]) { if (!img.getAttribute('src')) img.src = img.dataset.src; } const main = $('.main-art img', v); if (main.complete && main.naturalWidth) return Promise.resolve(true); return main.decode().then(() => true).catch(() => false); }
  function prefetch(i) { for (const n of [safeIndex(i - 1), safeIndex(i + 1)]) loadScene(n); }
  loadScene(0).then(() => { if ('requestIdleCallback' in window) requestIdleCallback(() => prefetch(0), { timeout: 1200 }); else setTimeout(() => prefetch(0), 500); });
  setTheme(scenes[0]);
  async function selectScene(i) {
    i = safeIndex(i); desired = i; const id = ++ticket; if (i === index) return;
    const ready = await loadScene(i); if (id !== ticket) return;
    if (!ready) { showToast('Unable to load this visual. Please try another world.'); desired = index; return; }
    const old = index, direction = i === safeIndex(old - 1) ? -1 : 1, out = sceneEls[old], incoming = sceneEls[i], aOut = ambientEls[old], aIn = ambientEls[i];
    out.style.setProperty('--exit', (-direction * 94) + 'px'); out.classList.remove('active'); out.classList.add('exiting');
    incoming.classList.remove('exiting', 'active'); incoming.style.setProperty('--dir', (direction * 94) + 'px');
    aOut.classList.remove('active'); aOut.classList.add('exiting'); aIn.classList.remove('exiting', 'active');
    void incoming.offsetWidth;
    index = i; setTheme(scenes[i]); updateHero(scenes[i], i); incoming.classList.add('active'); aIn.classList.add('active');
    setTimeout(() => { if (!out.classList.contains('active')) out.classList.remove('exiting'); if (!aOut.classList.contains('active')) aOut.classList.remove('exiting') }, 950);
    prefetch(i);
  }
  let heroAutoTimer = null;
  function resetHeroAuto() {
    clearInterval(heroAutoTimer);
    if (reduced.matches) return;
    heroAutoTimer = setInterval(() => {
      if (document.hidden || hero.classList.contains('offscreen') || $$('dialog').some(d => d.open)) return;
      selectScene(desired + 1);
    }, 2500);
  }
  resetHeroAuto();
  $('#prev-scene').addEventListener('click', () => { selectScene(desired - 1); resetHeroAuto(); }); $('#next-scene').addEventListener('click', () => { selectScene(desired + 1); resetHeroAuto(); });
  stage.addEventListener('keydown', e => { if (e.target.closest('a,button,input,select,textarea')) return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); selectScene(desired + (e.key === 'ArrowLeft' ? -1 : 1)); resetHeroAuto(); } });
  stage.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('a,button')) return; pointer = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { stage.setPointerCapture(e.pointerId) } catch { } });
  stage.addEventListener('pointerup', e => { if (!pointer || pointer.id !== e.pointerId) return; const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y; pointer = null; if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.3) { selectScene(desired + (dx < 0 ? 1 : -1)); resetHeroAuto(); } });
  stage.addEventListener('pointercancel', () => { pointer = null });
  let frame = 0, lastPointer;
  stage.addEventListener('pointermove', e => { if (reduced.matches || e.pointerType !== 'mouse') return; lastPointer = { x: e.clientX, y: e.clientY }; if (frame) return; frame = requestAnimationFrame(() => { frame = 0; if (!lastPointer) return; const r = stage.getBoundingClientRect(), x = (lastPointer.x - r.left) / r.width - .5, y = (lastPointer.y - r.top) / r.height - .5; art.style.setProperty('--mx', (x * 27) + 'px'); art.style.setProperty('--my', (y * 22) + 'px'); art.style.setProperty('--rx', (x * 5) + 'deg'); ambient.style.setProperty('--mx', (x * 18) + 'px'); ambient.style.setProperty('--my', (y * 14) + 'px'); }); });
  stage.addEventListener('pointerleave', () => { lastPointer = null; art.style.setProperty('--mx', '0px'); art.style.setProperty('--my', '0px'); art.style.setProperty('--rx', '0deg'); ambient.style.setProperty('--mx', '0px'); ambient.style.setProperty('--my', '0px'); });
  // Program catalogue with category filters.
  const filters = ['All domains', 'Software', 'Hardware', 'Intelligent systems'];
  let programPage = 0;
  function attachCardTilt(card) {
    if (reduced.matches) return;
    card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.setProperty('--rx', (-y * 7) + 'deg'); card.style.setProperty('--ry', (x * 7) + 'deg'); card.style.setProperty('--px', (e.clientX - r.left) + 'px'); card.style.setProperty('--py', (e.clientY - r.top) + 'px'); });
    card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
  }
  function renderFilters() { const root = $('#program-filters'); root.replaceChildren(...filters.map(f => { const b = create('button', '', f); b.type = 'button'; b.setAttribute('aria-pressed', String(f === activeFilter)); b.addEventListener('click', () => { activeFilter = f; programPage = 0; $$('#program-filters button').forEach(x => x.setAttribute('aria-pressed', String(x.textContent === f))); renderPrograms(); }); return b; })); }
  function renderPrograms() {
    const list = programs.filter(p => activeFilter === 'All domains' || p.category === activeFilter);
    const perPage = 3, totalPages = Math.max(1, Math.ceil(list.length / perPage));
    programPage = ((programPage % totalPages) + totalPages) % totalPages;
    const pageItems = list.slice(programPage * perPage, programPage * perPage + perPage);
    const grid = $('#program-grid');
    grid.replaceChildren(...pageItems.map(p => {
      const card = create('article', 'program-card'), photo = create('button', 'program-photo'); photo.type = 'button'; photo.setAttribute('aria-label', 'Explore ' + p.name);
      const goProgram = () => { window.location.href = 'programs.html?domain=' + encodeURIComponent(p.id) + '#domain-details'; };
      const img = create('img'); img.src = imagePath('program-' + p.id); img.alt = 'Illustrative visual for ' + p.name; img.loading = 'lazy'; img.decoding = 'async'; photo.append(img); photo.addEventListener('click', goProgram);
      const content = create('div', 'program-content'); content.append(create('div', 'program-meta', p.category), create('h3', '', p.name), create('p', '', p.desc)); const bottom = create('div', 'program-bottom'), button = create('button', '', 'Explore program →'); button.type = 'button'; button.setAttribute('aria-label', 'Explore ' + p.name + ' syllabus, duration and timing'); button.addEventListener('click', goProgram); bottom.append(create('span', '', p.focus), button); content.append(bottom); card.append(photo, content); attachCardTilt(card); return card;
    }));
    restart(grid, 'cards-slide-in');
    $('#program-slider-controls').hidden = totalPages <= 1;
    $('#program-page-info').textContent = String(programPage + 1).padStart(2, '0') + ' / ' + String(totalPages).padStart(2, '0');
    $('#program-status').textContent = pageItems.length + ' of ' + list.length + ' learning domains displayed.';
  }
  $('#prev-programs').addEventListener('click', () => { programPage--; renderPrograms(); });
  $('#next-programs').addEventListener('click', () => { programPage++; renderPrograms(); });
  renderFilters(); renderPrograms();
  const gradeTabs = $('#grade-tabs');
  let gradeIndex = 0, gradeTimer = null;
  grades.forEach((g, i) => { const b = create('button'); b.id = 'grade-' + g.grade; b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'journey-panel'); b.setAttribute('aria-selected', String(i === 0)); b.tabIndex = i === 0 ? 0 : -1; b.append(create('span', 'timeline-node', String(g.grade).padStart(2, '0')), create('small', '', 'Class ' + g.grade)); b.addEventListener('click', () => { chooseGrade(i); syncGradeAuto(); }); b.addEventListener('keydown', e => { let to; if (e.key === 'ArrowRight') to = (i + 1) % grades.length; if (e.key === 'ArrowLeft') to = (i + grades.length - 1) % grades.length; if (e.key === 'Home') to = 0; if (e.key === 'End') to = grades.length - 1; if (to !== undefined) { e.preventDefault(); chooseGrade(to); syncGradeAuto(); $('#grade-' + grades[to].grade).focus(); } }); gradeTabs.append(b); });
  function chooseGrade(i) { const dir = i > gradeIndex ? 'swap-next' : (i < gradeIndex ? 'swap-prev' : ''); gradeIndex = i; const g = grades[i]; activeGrade = g; $$('#grade-tabs button').forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1 }); const panel = $('#journey-panel'); panel.setAttribute('aria-labelledby', 'grade-' + g.grade); $('#grade-caption').textContent = 'CLASS ' + g.grade + ' · ' + g.tag.toUpperCase(); $('#grade-title').textContent = g.title; $('#grade-description').textContent = g.description; $('#grade-skills').replaceChildren(...g.skills.map(s => create('span', '', s))); $('#grade-image').src = imagePath('program-' + g.image); $('#grade-image').alt = 'Illustrative technology visual for Class ' + g.grade; panel.classList.remove('swap-next', 'swap-prev', 'panel-in'); if (dir) restart(panel, dir); }
  chooseGrade(0);
  function syncGradeAuto() { clearInterval(gradeTimer); gradeTimer = null; if (reduced.matches || document.hidden) return; gradeTimer = setInterval(() => chooseGrade((gradeIndex + 1) % grades.length), 2000); }
  if (!reduced.matches) { document.addEventListener('visibilitychange', syncGradeAuto); syncGradeAuto(); }
  $('#grade-enquiry').addEventListener('click', () => { window.location.href = 'learning-path.html#stages'; });
  const projSelector = $('#project-selector');
  let activeProject = projects[0];
  projects.forEach((p, i) => {
    const b = create('button', 'project-tab'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0));
    const img = create('img'); img.src = imagePath('project-' + p.id); img.alt = ''; img.loading = 'lazy';
    const info = create('div'); info.append(create('small', '', String(i + 1).padStart(2, '0') + ' · ' + p.interest.toUpperCase()), create('strong', '', p.name));
    b.append(img, info); b.addEventListener('click', () => chooseProject(i)); projSelector.append(b);
  });
  function chooseProject(i) {
    const p = projects[i]; activeProject = p;
    $$('.project-tab').forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    $('#proj-img').src = imagePath('project-' + p.id); $('#proj-img').alt = 'Illustrative ' + p.name + ' educational prototype';
    $('#proj-kicker').textContent = String(i + 1).padStart(2, '0') + ' · ' + p.interest.toUpperCase() + ' PROTOTYPE';
    $('#proj-title').textContent = p.name; $('#proj-desc').textContent = p.desc;
    $('#proj-tags').replaceChildren(...p.topics.slice(0, 3).map(t => create('span', '', t)));
    restart($('#project-featured'), 'panel-in');
  }
  chooseProject(0);
  attachCardTilt($('#project-featured'));
  $('#proj-open').addEventListener('click', () => { window.location.href = 'projects.html#showcase'; });
  const audienceData = {
    students: { img: 'assets/images/learning.webp', caption: 'Illustrative learning environment', alt: 'Indian teenagers learning supervised robotics and programming in a technology classroom', desc: 'Understand how real technology works and build software, circuits, robots and original projects through guided online and offline labs.', bullets: ['Age-appropriate Class 6–12 progression', 'Software & hardware integrated together', 'B2C online & offline guided classes', 'Hands-on projects & problem solving'], cta: 'Explore a demo class →', role: 'student' },
    parents: { img: 'assets/images/program-electronics.webp', caption: 'Safe, supervised low-voltage labs', alt: 'Safe low-voltage breadboard, microcontroller and sensor kit for supervised student learning', desc: 'Encourage constructive, future-relevant skill development, creativity and confident problem solving for your child.', bullets: ['Meaningful use of technology', 'Structured Class 6–12 roadmap', 'Safe, supervised low-voltage labs', 'Online & offline learning options'], cta: 'Request a demo preview →', role: 'parent' },
    schools: { img: 'assets/images/Students Programming Robots in a Futuristic Lab-4.png', caption: 'Structured school STEM & robotics lab', alt: 'School students collaborating with a mentor in a structured STEM and robotics lab', desc: 'Collaborate on structured technology programs, robotics workshops, STEM clubs and practical innovation lab activities.', bullets: ['Structured school tech programs', 'Robotics & AI awareness workshops', 'STEM clubs & project showcases', 'Tailored institutional collaboration'], cta: 'Explore school collaboration →', role: 'school' }
  };
  const expTabs = $('.exp-tabs'), expGlider = expTabs ? create('span', 'exp-glider') : null;
  if (expTabs && expGlider) { expGlider.setAttribute('aria-hidden', 'true'); expTabs.prepend(expGlider); }
  function moveExpGlider(btn) {
    if (!expTabs || !btn) return;
    expTabs.style.setProperty('--exp-x', btn.offsetLeft + 'px');
    expTabs.style.setProperty('--exp-y', btn.offsetTop + 'px');
    expTabs.style.setProperty('--exp-w', btn.offsetWidth + 'px');
    expTabs.style.setProperty('--exp-h', btn.offsetHeight + 'px');
  }
  moveExpGlider($('[data-audience][aria-selected="true"]'));
  window.addEventListener('resize', () => moveExpGlider($('[data-audience][aria-selected="true"]')));
  $$('[data-audience]').forEach(btn => btn.addEventListener('click', () => {
    const d = audienceData[btn.dataset.audience]; if (!d) return;
    $$('[data-audience]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
    moveExpGlider(btn);
    const expImg = $('.experience-photo img'), expCap = $('.experience-photo .image-caption');
    if (expImg) { expImg.src = d.img; expImg.alt = d.alt; }
    if (expCap) expCap.textContent = d.caption;
    restart($('.experience-photo'), 'photo-swap');
    $('#exp-desc').textContent = d.desc;
    $('#exp-bullets').replaceChildren(...d.bullets.map(t => create('li', '', t)));
    const cta = $('#exp-cta'); cta.textContent = d.cta; cta.dataset.role = d.role;
    restart($('#exp-dynamic'), 'panel-in');
  }));
  attachCardTilt($('#exp-glass-card'));
  $$('.goinjob-step').forEach(attachCardTilt);
  const ezData = {
    drones: { sprite: 'sprite-drone', name: 'Autonomous Mini Drone', specs: 'Telemetry · Flight Control · Safety Review', title: 'From lab prototype to approved hardware.', desc: 'Swarnim Inotecs aims to develop and curate original aerial hardware — evaluated for flight safety, reliability, IP and quality before any marketplace listing.' },
    earbuds: { img: 'assets/images/concept-earbuds.svg', name: 'Smart Acoustic Earbuds', specs: 'Charging Case · USB-C · Low-Latency Audio', title: 'Precision-engineered personal audio.', desc: 'Intended future consumer audio hardware combining ergonomic industrial design, smart electronics and rigorous safety and quality verification.' },
    minitech: { sprite: 'sprite-sensor', name: 'Modular Mini Tech & IoT', specs: 'Smart Sensors · Robotics Kits · IP Approved', title: 'Student & partner creations, refined.', desc: 'Promising student prototypes and tech-company inventions undergo feasibility, safety and creator/guardian approval before reaching customers on EZtoShop.' }
  };
  const ezTabs = $('#ez-tabs'), ezGlider = ezTabs ? create('span', 'ez-glider') : null;
  if (ezTabs && ezGlider) { ezGlider.setAttribute('aria-hidden', 'true'); ezTabs.prepend(ezGlider); }
  function moveEzGlider(btn) {
    if (!ezTabs || !btn) return;
    ezTabs.style.setProperty('--ez-x', btn.offsetLeft + 'px');
    ezTabs.style.setProperty('--ez-y', btn.offsetTop + 'px');
    ezTabs.style.setProperty('--ez-w', btn.offsetWidth + 'px');
    ezTabs.style.setProperty('--ez-h', btn.offsetHeight + 'px');
  }
  moveEzGlider($('[data-ez][aria-selected="true"]'));
  window.addEventListener('resize', () => moveEzGlider($('[data-ez][aria-selected="true"]')));
  $$('[data-ez]').forEach(btn => btn.addEventListener('click', () => {
    const d = ezData[btn.dataset.ez]; if (!d) return;
    $$('[data-ez]').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
    moveEzGlider(btn);
    $('#ez-sprite').src = d.img || imagePath(d.sprite); $('#ez-concept-name').textContent = d.name; $('#ez-specs').textContent = d.specs; $('#ez-title').textContent = d.title; $('#ez-desc').textContent = d.desc;
    const ezBox = $('#ez-showcase');
    ezBox.classList.remove('entered');
    restart(ezBox, 'panel-in');
  }));
  attachCardTilt($('#ez-showcase'));
  // Native modal dialogs retain keyboard, focus and Escape support.
  const dialogs = $$('dialog');
  function openDialog(id) { const d = $('#' + id); if (!dialogs.some(x => x.open)) previousFocus = document.activeElement; dialogs.forEach(x => { if (x.open && x !== d) x.close('switch'); }); if (!d.open) d.showModal(); document.body.style.overflow = 'hidden'; }
  function closeDialog(id) { const d = $('#' + id); if (d.open) d.close(); }
  dialogs.forEach(d => {
    d.addEventListener('click', e => { if (e.target !== d) return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });
    d.addEventListener('close', () => { if (!dialogs.some(x => x.open)) { document.body.style.overflow = ''; if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true }); previousFocus = null; } });
  });
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeDialog(b.dataset.close)));
  function renderDetails({ title, kind, asset, desc, topics, example, interest, note }) {
    detailInterest = interest; $('#detail-kind').textContent = kind; $('#detail-title').textContent = title; $('#detail-image').src = imagePath(asset); $('#detail-image').alt = 'Illustrative visual for ' + title; $('#detail-description').textContent = desc; $('#detail-topics').replaceChildren(...topics.map(t => create('li', '', t))); $('#detail-example').replaceChildren(create('strong', '', 'Example learning activity: '), document.createTextNode(example)); $('#detail-note').textContent = note; openDialog('details-dialog');
  }
  function openProgram(p) { renderDetails({ title: p.name, kind: 'LEARNING DOMAIN', asset: 'program-' + p.id, desc: p.desc, topics: p.topics, example: p.example, interest: p.id, note: 'Indicative subject area; final course structure and availability are to be confirmed.' }); }
  function openProject(p) { renderDetails({ title: p.name, kind: 'ILLUSTRATIVE PROJECT', asset: 'project-' + p.id, desc: p.desc, topics: p.topics, example: p.example, interest: p.interest, note: 'Illustrative, age-appropriate supervised project concept. Not a verified student achievement or commercial product.' }); }
  $('#detail-enquiry').addEventListener('click', () => openEnquiry({ interest: detailInterest }));
  // An explicit client-side demo enquiry; no collection or transmission of contact data.
  const form = $('#enquiry-form'), interest = $('#interest');
  programs.forEach(p => { const option = create('option', '', p.name); option.value = p.id; interest.append(option); });
  function resetEnquiryView() { $('#enquiry-body').hidden = false; $('#enquiry-footer').hidden = false; $('#enquiry-success').hidden = true; summary = null; }
  function openEnquiry({ role = 'parent', grade = '', interest: topic = '' } = {}) {
    if (!$('#enquiry-dialog').open) { form.reset(); resetEnquiryView(); }
    $('#role').value = role; $('#enquiry-grade').value = grade; interest.value = topic; openDialog('enquiry-dialog');
  }
  function toggleMobile(value) { const m = $('#mobile-nav'), open = value ?? m.hidden; m.hidden = !open; $('#menu-toggle').setAttribute('aria-expanded', String(open)); $('#menu-toggle').setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  $$('[data-enquiry]').forEach(b => b.addEventListener('click', () => { toggleMobile(false); openEnquiry({ role: b.dataset.role || 'parent' }); }));
  $('#menu-toggle').addEventListener('click', () => toggleMobile());
  $$('#mobile-nav a').forEach(a => a.addEventListener('click', () => toggleMobile(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#mobile-nav').hidden) toggleMobile(false); });
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const data = new FormData(form), selected = id => { const select = $('#' + id); return select.selectedOptions[0]?.textContent || ''; };
    summary = { 'Audience': selected('role'), 'Class level': selected('enquiry-grade'), 'Technology interest': selected('interest'), 'Learning preference': String(data.get('mode')), 'Learning goals': String(data.get('goals') || '').trim() || 'Not specified' };
    const dl = $('#enquiry-summary'); dl.replaceChildren(...Object.entries(summary).flatMap(([key, value]) => [create('dt', '', key), create('dd', '', value)])); $('#enquiry-body').hidden = true; $('#enquiry-footer').hidden = true; $('#enquiry-success').hidden = false; $('#download-summary').focus();
  });
  $('#download-summary').addEventListener('click', () => {
    if (!summary) return; const content = 'SWARNIM TECH — DEMO ENQUIRY PREVIEW\n\n' + Object.entries(summary).map(([k, v]) => k + ': ' + v).join('\n') + '\n\nThis is an unsent local preview. No booking or enquiry has been submitted.\n';
    const uri = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' })); const a = create('a'); a.href = uri; a.download = 'swarnim-tech-enquiry-preview.txt'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(uri), 2000); showToast('Enquiry summary prepared for download.');
  });
  $('#edit-enquiry').addEventListener('click', () => { resetEnquiryView(); $('#role').focus(); });
  function showToast(t) { const toast = $('#toast'); toast.textContent = t; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 3000); }
  // Scroll motion and pausing decorative animations away from the viewport.
  if ('IntersectionObserver' in window && !reduced.matches) {
    document.documentElement.classList.add('motion-enabled');
    const observe = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pending'); observe.unobserve(e.target); } }), { threshold: .1 });
    $$('.section-heading,.intro-inner').forEach(el => { el.classList.add('reveal', 'pending'); observe.observe(el); });
    const isMobile = window.innerWidth <= 760;
    const enterRatio = isMobile ? .22 : .55;
    const exitRatio = isMobile ? .05 : .15;
    function observeReplay(el, onEnter, onExit) {
      if (!el) return;
      el.classList.add('pending');
      onExit(el);
      const obs = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.intersectionRatio >= enterRatio) {
          if (e.target.classList.contains('pending')) {
            e.target.classList.remove('pending');
            onEnter(e.target);
          }
        } else if (e.intersectionRatio <= exitRatio) {
          if (!e.target.classList.contains('pending')) {
            e.target.classList.add('pending');
            onExit(e.target);
          }
        }
      }), { threshold: [exitRatio, enterRatio], rootMargin: '0px 0px -8% 0px' });
      obs.observe(el);
    }
    const pillars = $('.ecosystem-pillars');
    if (pillars) pillars.classList.add('reveal');
    observeReplay(pillars, el => el.classList.add('entered'), el => el.classList.remove('entered'));
    if (isMobile) {
      const pg = $('#program-grid');
      if (pg) pg.classList.remove('cards-slide-in');
      const mobileCardObs = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.intersectionRatio >= .22) {
          if (e.target.classList.contains('card-pending')) {
            e.target.classList.remove('card-pending');
            e.target.classList.add('card-entered');
          }
        } else if (e.intersectionRatio <= .05) {
          if (!e.target.classList.contains('card-pending')) {
            e.target.classList.add('card-pending');
            e.target.classList.remove('card-entered');
          }
        }
      }), { threshold: [.05, .22], rootMargin: '0px 0px -6% 0px' });
      const watchProgramCards = () => {
        if (pg) pg.classList.remove('cards-slide-in');
        $$('#program-grid .program-card').forEach(c => { c.classList.add('card-pending'); c.classList.remove('card-entered'); mobileCardObs.observe(c); });
      };
      watchProgramCards();
      if (pg) new MutationObserver(watchProgramCards).observe(pg, { childList: true });
    } else {
      observeReplay($('#program-grid'), el => restart(el, 'cards-slide-in'), el => el.classList.remove('cards-slide-in'));
    }
    observeReplay($('#journey-panel'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    observeReplay($('.project-showcase'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    observeReplay($('.exp-glass-card'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    observeReplay($('.goinjob-flow'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    if (ezTabs) ezTabs.classList.add('pending');
    observeReplay($('.ez-showcase'), el => { el.classList.add('entered'); if (ezTabs) { ezTabs.classList.remove('pending'); ezTabs.classList.add('entered'); } }, el => { el.classList.remove('entered'); if (ezTabs) { ezTabs.classList.add('pending'); ezTabs.classList.remove('entered'); } });
    observeReplay($('#vision'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    const visionEl = $('#vision');
    if (visionEl) {
      const vImgs = $$('.vision-image', visionEl), vBar = $('#vision-reel-fill');
      let vIdx = 0;
      const playVisionBar = () => { if (vBar) restart(vBar, 'running'); };
      playVisionBar();
      if (vImgs.length > 1 && !reduced.matches) {
        setInterval(() => {
          const oldImg = vImgs[vIdx];
          vImgs.forEach(im => im.classList.remove('prev'));
          oldImg.classList.remove('active');
          oldImg.classList.add('prev');
          vIdx = (vIdx + 1) % vImgs.length;
          void vImgs[vIdx].offsetWidth;
          vImgs[vIdx].classList.add('active');
          playVisionBar();
          setTimeout(() => oldImg.classList.remove('prev'), 1450);
        }, 3600);
      }
      let lastY = window.scrollY, wasBelow = false;
      window.addEventListener('scroll', () => {
        const y = window.scrollY, up = y < lastY;
        const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
        const r = visionEl.getBoundingClientRect();
        if (atBottom || r.top < -40) wasBelow = true;
        if (up && wasBelow && r.top >= -20 && r.bottom > window.innerHeight * .35) {
          wasBelow = false;
          visionEl.classList.remove('pending', 'entered');
          void visionEl.offsetWidth;
          visionEl.classList.add('entered');
        }
        lastY = y;
      }, { passive: true });
    }
    observeReplay(hero, () => playHeroEntrance(), () => {
      if (sceneEls[index]) sceneEls[index].classList.remove('active');
      if (ambientEls[index]) ambientEls[index].classList.remove('active');
      $('#hero-copy')?.classList.remove('copy-in');
      $('.world-card')?.classList.remove('copy-in');
    });
    observeReplay($('.closing-glass'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    observeReplay($('.footer'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    const motion = new IntersectionObserver(entries => { for (const entry of entries) hero.classList.toggle('offscreen', !entry.isIntersecting) }, { threshold: 0 }); motion.observe(hero);
    $$('.pillar-card').forEach(card => {
      card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.setProperty('--rx', (-y * 8) + 'deg'); card.style.setProperty('--ry', (x * 8) + 'deg'); card.style.setProperty('--px', (e.clientX - r.left) + 'px'); card.style.setProperty('--py', (e.clientY - r.top) + 'px'); });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }
  document.addEventListener('visibilitychange', () => hero.classList.toggle('page-hidden', document.hidden));
  function playHeroEntrance() {
    const incoming = sceneEls[index], aIn = ambientEls[index];
    if (incoming) {
      incoming.classList.remove('active', 'exiting');
      incoming.style.setProperty('--dir', '94px');
      void incoming.offsetWidth;
      incoming.classList.add('active');
    }
    if (aIn) {
      aIn.classList.remove('active', 'exiting');
      void aIn.offsetWidth;
      aIn.classList.add('active');
    }
    restart($('#scene-word'), 'word-in');
    restart($('#hero-copy'), 'copy-in');
    const wc = $('.world-card');
    if (wc) restart(wc, 'copy-in');
  }
  $('#year').textContent = new Date().getFullYear();
})();
