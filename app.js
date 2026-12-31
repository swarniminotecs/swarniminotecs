'use strict';
(() => {
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const create = (tag, cls, content) => { const el = document.createElement(tag); if (cls) el.className = cls; if (content !== undefined) el.textContent = content; return el; };
  const imagePath = name => 'assets/images/' + name + '.webp';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [
    { id: 'future', name: 'Future Vision', word: 'FUTURE', head: ['Dream big,', 'build for tomorrow.'], desc: 'Explore space concepts, autonomous drones and future-ready engineering skills made simple for young minds.', cta: 'See our vision', href: '#vision', kicker: 'FUTURE TECH & AEROSPACE', label: 'ASTRONAUT / FUTURE ASPIRATIONS', bg: '#100f28', tone: '#3e326d', accent: '#b5bbff', thumb: '#6251a9', objects: ['satellite', 'drone'], skills: ['Space Basics', 'Drone Logic', 'Autonomy', 'Tech Ethics'], project: 'Mini Drone Mission', projectDesc: 'Plan simple flight paths and test safe drone controls.', outcome: 'Flight Simulation', alt: 'Original futuristic astronaut with research satellite and exploration drone' },
    { id: 'innovate', name: 'Innovate', word: 'INNOVATE', head: ['Create smart tech,', 'shape a smarter world.'], desc: 'Combine simple code with smart sensors to automate lights, alerts and everyday devices around you.', cta: 'See real projects', href: '#projects', kicker: 'SMART DEVICES & IOT', label: 'AI PROCESSOR / ORIGINAL SOLUTIONS', bg: '#071a17', tone: '#14584a', accent: '#79f3cd', thumb: '#157b63', objects: ['ai', 'sensor'], skills: ['Smart Sensors', 'IoT Basics', 'Automation', 'App Control'], project: 'Smart Home Hub', projectDesc: 'Control lights and safety alerts using simple sensors.', outcome: 'Working Prototype', alt: 'Futuristic robotic hand holding a glowing artificial intelligence processor' },
    { id: 'learn', name: 'Learn', word: 'LEARN', head: ["Don't just use tech.", "Understand how it works."], desc: 'Learn Python, logic and AI step by step — so you can create your own apps instead of just using them.', cta: 'Explore courses', href: '#programs', kicker: 'CODING & AI FOUNDATIONS', label: 'HUMANOID ROBOT / COMPUTING & AI', bg: '#071425', tone: '#143e6e', accent: '#69d5ff', thumb: '#185a96', objects: ['cpu', 'memory'], skills: ['Python', 'Logic', 'AI Basics', 'Problem Solving'], project: 'Mini AI Chatbot', projectDesc: 'Create a simple assistant that answers questions in Python.', outcome: 'Working AI App', alt: 'Friendly futuristic humanoid robot with floating computing components' },
    { id: 'build', name: 'Build', word: 'BUILD', head: ['Turn your ideas', 'into working robots.'], desc: 'Wire safe circuits, mount motors and write code to make real robots move, sense and avoid obstacles.', cta: 'See K–12 path', href: '#journey', kicker: 'HANDS-ON ROBOTICS', label: 'ROBOTIC ROVER / HARDWARE & CODE', bg: '#21130e', tone: '#6b3514', accent: '#ffbb73', thumb: '#b25a24', objects: ['motor', 'gear'], skills: ['Circuits', 'Motors', 'Sensors', 'Robot Assembly'], project: 'Obstacle-Avoiding Rover', projectDesc: 'Use ultrasonic sensors and motors to steer around objects.', outcome: 'Moving Robot Car', alt: 'Advanced robotic rover with electronic and mechanical components' }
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
    { grade: 1, title: 'Digital & 3D Device Explorer', tag: 'Stage 1 · Playful Tech', description: 'Explore computer parts in 3D, build mouse & keyboard confidence, and play pattern-logic games while learning core CBSE basics stress-free. Friendly mentors turn every session into playful discovery and joyful early tech habits.', highlights: ['Interactive 3D PC tour & puzzle', 'Playful 3D labs · Zero pressure', 'Smart CBSE Math & Science base', 'Guided mentor-led sessions', 'Mouse & keyboard fluency', 'Safe digital habits early'], src: 'assets/images/class-1.jpg', interest: 'computers' },
    { grade: 2, title: 'Logic Sequencing & 3D Shapes', tag: 'Stage 1 · Playful Tech', description: 'Develop step-by-step thinking with sequencing puzzles, 3D spatial blocks and creative digital drawing alongside fast-paced CBSE core academics. Smart visual exercises keep learning joyful, light and completely pressure-free.', highlights: ['Step-by-step puzzle & 3D art', 'Visual logic · Zero-pressure pace', 'Smart CBSE core with no filler', 'Hands-on creative lab tasks', 'Spatial 3D block thinking', 'Early problem-solving skills'], src: 'assets/images/class-2.jpg', interest: 'computers' },
    { grade: 3, title: 'Block Coding & 3D Stories', tag: 'Stage 1 · Playful Tech', description: 'Create animated stories with block coding, loops and events while moving characters in 3D scenes—building real computational logic from an early age. Weekly showcases help students present their creations confidently with mentors.', highlights: ['Animated 3D story with events', 'Block-coding studio · Core study', 'Early logical thinking & debug', 'Weekly mini-project showcases', 'Loop & sequence mastery', 'Interactive 3D character control'], src: 'assets/images/class-3.jpg', interest: 'coding' },
    { grade: 4, title: 'Game Logic & 3D Scenes', tag: 'Stage 2 · Interactive Creation', description: 'Use conditions and scoreboards to build interactive mini-games, 3D scenes and clean school slide decks with smart, pressure-free learning. Students finish core board topics early to spend more time creating real projects.', highlights: ['Mini-game with live scoreboards', 'Guided 3D labs · Smart CBSE pace', 'Interactive 3D scene transitions', 'Clean presentation & slide skills', 'If-else condition logic', 'Creative game design thinking'], src: 'assets/images/class-4.jpg', interest: 'coding' },
    { grade: 5, title: 'Visual Apps & 3D Circuit Labs', tag: 'Stage 2 · Interactive Creation', description: 'Build multi-level visual apps, watch 3D circuit animations, and test safe battery LED & buzzer kits with hands-on mentor guidance. Every concept is reinforced through real, safe hardware experiments and guided app debugging.', highlights: ['Multi-level app & LED/buzzer kit', '3D circuit sim + hands-on kit', 'Safe low-voltage lab experiments', 'Smart CBSE + practical tech', 'Visual UI & event logic', 'Step-by-step app debugging'], src: 'assets/images/Students Programming Robots in a Futuristic Lab-4.png', interest: 'electronics' },
    { grade: 6, title: '3D Inside the Computer & Terminal', tag: 'Stage 3 · Core Foundations', description: 'See CPU, RAM and SSD in 3D, master Windows & Linux files, binary 0s/1s and beginner terminal commands alongside core CBSE subjects. Learners gain real systems confidence and command-line fluency beyond textbook theory.', highlights: ['3D PC architecture & Linux CLI', 'OS + terminal labs · Core CBSE', 'Binary logic & file-system flow', 'Mentor-guided practical lab tasks', 'CPU, RAM & storage internals', 'Command-line confidence early'], src: 'assets/images/class-6.jpg', interest: 'computers' },
    { grade: 7, title: 'Python Foundations & Logic', tag: 'Stage 3 · Core Foundations', description: 'Visualize variables in 3D memory and build Python quizzes, loops, functions and mini-games in Smart LMS while keeping core CBSE prep sharp. Personal code reviews build clean programming habits and problem-solving confidence.', highlights: ['Python quiz app & mini-game', '3D memory model · Smart LMS labs', 'Loops, functions & clean code', 'Personal mentor code reviews', '3D variable & stack intuition', 'Problem-solving with Python'], src: 'assets/images/class-7.jpg', interest: 'coding' },
    { grade: 8, title: 'Python Apps & Safe Electronics', tag: 'Stage 3 · Core Foundations', description: 'Combine Python file handling with 3D voltage models, breadboard wiring and LDR/IR/ultrasonic sensors for real-world hardware projects. Students bridge software logic with live sensor circuits safely inside guided labs.', highlights: ['Python data logger + sensor kit', 'Breadboard + Python integration', 'LDR, IR & ultrasonic sensor labs', '3D voltage & circuit simulation', 'Real-time file I/O logging', 'Safe hardware prototyping'], src: 'assets/images/class-8.jpg', interest: 'electronics' },
    { grade: 9, title: 'Web & Microcontroller Maker', tag: 'Stage 4 · Systems & Robotics', description: 'Build responsive HTML5/CSS/JS websites and program microcontrollers with PWM and real sensor inputs alongside smart CBSE Board prep. Learners connect web dashboards directly to live embedded hardware and real devices.', highlights: ['Responsive web app & PWM control', 'Full-stack + embedded lab', 'Real sensor input programming', 'Smart CBSE + tech-stack balance', 'HTML5, CSS3 & JS DOM mastery', 'Live hardware-web dashboards'], src: 'assets/images/class-9.jpg', interest: 'web' },
    { grade: 10, title: 'Robotics & Smart IoT Builder', tag: 'Stage 4 · Systems & Robotics', description: 'Assemble 3D-modeled robot chassis, motor drivers and Wi-Fi IoT dashboards for autonomous rovers while staying ahead on CBSE Board exams. Live track testing sharpens both hardware debugging and confident board readiness.', highlights: ['Autonomous rover & IoT dashboard', 'Board-ready study + robotics lab', 'Motor drivers & obstacle sensing', 'Live prototype testing & demos', '3D CAD robot chassis assembly', 'Wi-Fi telemetry & cloud control'], src: 'assets/images/class-10.jpg', interest: 'robotics' },
    { grade: 11, title: 'AI & Embedded Automation', tag: 'Stage 5 · AI & Innovation', description: 'Explore 3D ML pattern models, clean datasets, train Python classifiers, vision demos and smart NLP chatbots in dedicated AI labs. Students apply machine learning directly to real camera and sensor automation prototypes.', highlights: ['Trained ML classifier & chatbot', 'Applied AI + Python research lab', 'Dataset cleaning & vision demos', 'Embedded automation integration', '3D neural pattern visualization', 'Real-time camera object detection'], src: 'assets/images/class-11.jpg', interest: 'ai' },
    { grade: 12, title: 'Product Engineering & EZtoShop Lab', tag: 'Stage 5 · AI & Innovation', description: 'Design 3D enclosures and test complete hardware-software products—from earbuds & speakers to smart bots ready for EZtoShop alongside Class 12 Board prep. Approved builds undergo safety and quality review for real launch.', highlights: ['Market-ready prototype for EZtoShop', 'Capstone hardware + software build', '3D enclosure & PCB-level testing', 'Board-exam focus + launch prep', 'End-to-end product engineering', 'Quality & safety validation'], src: 'assets/images/program-innovation.webp', interest: 'innovation' }
  ];
  const projects = [
    { id: 'rover', name: 'Programmable Rover', interest: 'robotics', desc: 'Wire DC motors, ultrasonic distance sensors and clean navigation code to build an autonomous rover that detects obstacles and steers safely. Students calibrate turning thresholds, debug motor speeds, and test real-time sensor feedback. Each prototype is demonstrated on live lab tracks under mentor guidance.', topics: ['Chassis & motor wiring', 'Obstacle sensing', 'Navigation logic', 'Live track testing'], example: 'Test how sensor distance thresholds change your rover’s turning behavior.' },
    { id: 'irrigation', name: 'Smart Irrigation', interest: 'iot', desc: 'Measure real-time soil moisture levels with analog sensors and program a microcontroller relay to trigger automated watering only when plants need hydration. Students log live moisture readings, tune dry-vs-wet thresholds, and conserve water automatically. Every build is tested safely using low-voltage pumps and real plant pots.', topics: ['Soil moisture sensors', 'Microcontroller control', 'Automated pump relay', 'Live data logging'], example: 'Calibrate dry vs. wet soil readings to automate a low-voltage water pump.' },
    { id: 'home', name: 'Smart Home Prototype', interest: 'electronics', desc: 'Build a working miniature smart home where lights, cooling fans and safety alerts respond automatically to motion, ambient light and environmental sensors. Students wire relay modules, program automated trigger rules, and test energy-saving modes. Finished models are presented as interactive demos with mentor supervision.', topics: ['Motion & light sensors', 'Relay & LED wiring', 'Smart automation rules', 'Prototype showcase'], example: 'Build a supervised model that turns on lights and alerts when motion is detected.' }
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
  if (visuals && stage && art && ambient) {
    scenes.forEach((s, i) => {
      const v = create('div', 'scene-visual' + (i === 0 ? ' active' : '')); v.dataset.scene = s.id;
      const parts = placements.map((pos, k) => { const wrap = create('div', 'sprite-wrap' + (pos.fg ? ' foreground' : '')); Object.assign(wrap.style, { left: pos.left, top: pos.top, width: pos.size, aspectRatio: '1' }); wrap.style.setProperty('--parallax', pos.p); wrap.style.setProperty('--duration', pos.d); wrap.style.setProperty('--delay', pos.delay); const img = create('img', 'sprite'); img.alt = ''; img.dataset.src = imagePath('sprite-' + s.objects[k % 2]); wrap.append(img); return wrap; });
      const main = create('div', 'main-art'), img = create('img'); img.alt = s.alt; img.dataset.src = imagePath(s.id); img.decoding = 'async'; if (i === 0) img.fetchPriority = 'high'; main.append(img); v.append(parts[0], parts[2], main, parts[1], parts[3]); visuals.append(v); sceneEls.push(v);
      const c = create('div', 'corner-scene' + (i === 0 ? ' active' : ''));
      cornerPlacements.forEach((pos, k) => { const wrap = create('div', 'corner-sprite'); Object.assign(wrap.style, { width: pos.size, opacity: pos.opacity }); if (pos.left) wrap.style.left = pos.left; if (pos.right) wrap.style.right = pos.right; if (pos.top) wrap.style.top = pos.top; if (pos.bottom) wrap.style.bottom = pos.bottom; wrap.style.setProperty('--parallax', pos.p); wrap.style.setProperty('--duration', pos.d); wrap.style.setProperty('--delay', pos.delay); const ci = create('img'); ci.alt = ''; ci.dataset.src = imagePath('sprite-' + s.objects[(k === 1 || k === 2) ? 1 : 0]); wrap.append(ci); c.append(wrap); });
      ambient.append(c); ambientEls.push(c);
    });
  }
  function loadScene(i) { const v = sceneEls[i]; if (!v) return Promise.resolve(false); for (const img of [...$$('img', v), ...$$('img', ambientEls[i])]) { if (!img.getAttribute('src')) img.src = img.dataset.src; } const main = $('.main-art img', v); if (main.complete && main.naturalWidth) return Promise.resolve(true); return main.decode().then(() => true).catch(() => false); }
  function prefetch(i) { for (const n of [safeIndex(i - 1), safeIndex(i + 1)]) loadScene(n); }
  if (visuals && stage && art && ambient) {
    loadScene(0).then(() => { if ('requestIdleCallback' in window) requestIdleCallback(() => prefetch(0), { timeout: 1200 }); else setTimeout(() => prefetch(0), 500); });
    setTheme(scenes[0]);
  }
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
  function resetHeroAuto(firstDelay = 2500) {
    clearTimeout(heroAutoTimer);
    clearInterval(heroAutoTimer);
    if (reduced.matches) return;
    const step = () => {
      if (!document.hidden && !hero.classList.contains('offscreen') && !$$('dialog').some(d => d.open)) {
        selectScene(desired + 1);
      }
    };
    heroAutoTimer = setTimeout(() => {
      step();
      heroAutoTimer = setInterval(step, 2500);
    }, firstDelay);
  }
  if (visuals && stage && art && ambient) {
    resetHeroAuto(3500);
    $('#prev-scene').addEventListener('click', () => { selectScene(desired - 1); resetHeroAuto(); }); $('#next-scene').addEventListener('click', () => { selectScene(desired + 1); resetHeroAuto(); });
    stage.addEventListener('keydown', e => { if (e.target.closest('a,button,input,select,textarea')) return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); selectScene(desired + (e.key === 'ArrowLeft' ? -1 : 1)); resetHeroAuto(); } });
    stage.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('a,button')) return; pointer = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { stage.setPointerCapture(e.pointerId) } catch { } });
    stage.addEventListener('pointerup', e => { if (!pointer || pointer.id !== e.pointerId) return; const dx = e.clientX - pointer.x, dy = e.clientY - pointer.y; pointer = null; if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.3) { selectScene(desired + (dx < 0 ? 1 : -1)); resetHeroAuto(); } });
    stage.addEventListener('pointercancel', () => { pointer = null });
    let frame = 0, lastPointer;
    stage.addEventListener('pointermove', e => { if (reduced.matches || e.pointerType !== 'mouse') return; lastPointer = { x: e.clientX, y: e.clientY }; if (frame) return; frame = requestAnimationFrame(() => { frame = 0; if (!lastPointer) return; const r = stage.getBoundingClientRect(), x = (lastPointer.x - r.left) / r.width - .5, y = (lastPointer.y - r.top) / r.height - .5; art.style.setProperty('--mx', (x * 27) + 'px'); art.style.setProperty('--my', (y * 22) + 'px'); art.style.setProperty('--rx', (x * 5) + 'deg'); ambient.style.setProperty('--mx', (x * 18) + 'px'); ambient.style.setProperty('--my', (y * 14) + 'px'); }); });
    stage.addEventListener('pointerleave', () => { lastPointer = null; art.style.setProperty('--mx', '0px'); art.style.setProperty('--my', '0px'); art.style.setProperty('--rx', '0deg'); ambient.style.setProperty('--mx', '0px'); ambient.style.setProperty('--my', '0px'); });
  }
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
  function chooseGrade(i) { const dir = i > gradeIndex ? 'swap-next' : (i < gradeIndex ? 'swap-prev' : ''); gradeIndex = i; const g = grades[i]; activeGrade = g; $$('#grade-tabs button').forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1 }); const panel = $('#journey-panel'); panel.setAttribute('aria-labelledby', 'grade-' + g.grade); $('#grade-caption').textContent = 'CLASS ' + g.grade + ' · ' + g.tag.toUpperCase(); $('#grade-title').textContent = g.title; $('#grade-description').textContent = g.description; const det = $('#grade-details'); if (det) det.replaceChildren(...(g.highlights || []).slice(0, 4).map(t => create('div', 'journey-detail-item', t))); $('#grade-image').src = g.src || imagePath('program-' + g.image); $('#grade-image').alt = 'Illustrative technology visual for Class ' + g.grade; panel.classList.remove('swap-next', 'swap-prev', 'panel-in'); if (dir) restart(panel, dir); }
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
    const det = $('#proj-details'); if (det) det.replaceChildren(...p.topics.slice(0, 4).map(t => create('div', 'project-detail-item', t)));
    restart($('#project-featured'), 'panel-in');
  }
  chooseProject(0);
  attachCardTilt($('#project-featured'));
  $('#proj-open').addEventListener('click', () => { window.location.href = 'projects.html#showcase'; });
  const audienceData = {
    students: { kicker: 'FOR STUDENTS · ONLINE & BRANCH LABS', head: ['Code online or', 'build at our branch.'], img: 'assets/images/learning.webp', caption: 'Online & branch coding labs', alt: 'Students learning coding and robotics online and at Swarnim Inotecs branch labs', desc: 'Students can reach out directly to join live coding, robotics and electronics classes — learn online from home or offline at our nearest Swarnim branch.', bullets: ['Online classes & branch labs', 'Direct student enrollment', 'Coding, robotics & AI projects', 'Personal mentor guidance'], cta: 'Join a coding class →', role: 'student' },
    parents: { kicker: 'FOR PARENTS · FUTURE-READY SKILLS', head: ['Guide your child into', 'future technology.'], img: 'assets/images/parents-tech.png', caption: 'Parents & child exploring tech together', alt: 'Indian parents sitting with their child exploring coding on a laptop and a robotics rover kit', desc: 'Understand how coding, AI and safe robotics shape your child’s future — collaborate with our mentors to choose the right online or branch program.', bullets: ['Clear Classes 1–12 roadmap', 'Safe low-voltage hardware labs', 'Online or branch flexibility', 'Direct parent-mentor support'], cta: 'Connect for your child →', role: 'parent' },
    schools: { kicker: 'FOR SCHOOLS · CAMPUS & ONLINE WORKSHOPS', head: ['Partner with us for', 'school workshops.'], img: 'assets/images/Students Programming Robots in a Futuristic Lab-4.png', caption: 'On-campus & online school workshops', alt: 'School students collaborating with a mentor in an on-campus STEM and robotics workshop', desc: 'Schools can collaborate with Swarnim Inotecs to host hands-on robotics, coding and AI workshops — delivered online or offline right on your school campus.', bullets: ['On-campus school workshops', 'Live online school batches', 'STEM & robotics lab setup', 'Certified mentor-led sessions'], cta: 'Partner with your school →', role: 'school' },
    colleges: { kicker: 'FOR COLLEGES · ON-CAMPUS CODING TRAINERS', head: ['Bring industry trainers', 'to your college.'], img: 'assets/images/s2-2.webp', caption: 'Dedicated college coding trainers', alt: 'Industry coding trainer guiding college students with laptops and robotics hardware on campus', desc: 'Colleges can partner with Swarnim Inotecs to bring dedicated company coding trainers directly to campus — delivering hands-on tech-stack training, bootcamps and placement-ready skills.', bullets: ['Dedicated campus trainers', 'Full-stack, AI & DSA labs', 'Hands-on project bootcamps', 'Industry-ready skill tracks'], cta: 'Partner with your college →', role: 'school' }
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
    const expImg = $('.experience-photo img'), expCap = $('.experience-photo .image-caption'), expHead = $('#exp-heading'), expKick = $('#exp-kicker');
    if (expImg) { expImg.src = d.img; expImg.alt = d.alt; }
    if (expCap) expCap.textContent = d.caption;
    if (expKick) expKick.textContent = d.kicker;
    if (expHead) { expHead.replaceChildren(document.createTextNode(d.head[0]), document.createElement('br'), create('em', '', d.head[1])); restart(expHead, 'panel-in'); }
    restart($('.experience-photo'), 'photo-swap');
    $('#exp-desc').textContent = d.desc;
    $('#exp-bullets').replaceChildren(...d.bullets.map(t => create('li', '', t)));
    const cta = $('#exp-cta'); cta.textContent = d.cta; cta.dataset.role = d.role;
    restart($('#exp-dynamic'), 'panel-in');
  }));
  attachCardTilt($('#exp-glass-card'));
  $$('.goinjob-step').forEach(attachCardTilt);
  const ezData = {
    drones: { sprite: 'sprite-drone', name: 'Autonomous Mini Drone', specs: 'Telemetry · Flight Control · Safety Review', title: 'From lab prototype to approved hardware.', desc: 'Swarnim Inotecs aims to develop and curate original aerial hardware — evaluated for flight safety, reliability, IP and quality before any marketplace listing. Alongside complete mini drones, students and makers can also source frames, propellers, flight controllers and sensor modules. Every kit and prototype is reviewed by mentors so young builders can safely test, refine and showcase real hardware.' },
    earbuds: { img: 'assets/images/concept-earbuds.svg', name: 'Smart Acoustic Earbuds', specs: 'Charging Case · USB-C · Low-Latency Audio', title: 'Precision-engineered personal audio.', desc: 'Intended future consumer audio hardware combining ergonomic industrial design, smart electronics and rigorous safety and quality verification. Students learn acoustic tuning, battery protection circuits and 3D-printed enclosure design from lab to final casing. Approved builds—from wireless earbuds and fast chargers to compact speakers—move toward real customer launches on EZtoShop.' },
    minitech: { sprite: 'sprite-sensor', name: 'Modular Mini Tech & IoT', specs: 'Smart Sensors · Robotics Kits · IP Approved', title: 'Student & partner creations, refined.', desc: 'Promising student prototypes and tech-company inventions undergo feasibility, safety and creator/guardian approval before reaching customers on EZtoShop. Makers can also explore Arduino boards, ultrasonic and IR sensors, breadboards and hands-on electronic tools in one place. Each listed product bridges classroom engineering with practical, everyday utility.' }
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
  function toggleMobile(value) { const m = $('#mobile-nav'), btn = $('#menu-toggle'); if (!m || !btn) return; const open = value ?? m.hidden; m.hidden = !open; btn.setAttribute('aria-expanded', String(open)); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  $$('[data-enquiry]').forEach(b => b.addEventListener('click', () => { toggleMobile(false); openEnquiry({ role: b.dataset.role || 'parent' }); }));
  const demoParams = new URLSearchParams(window.location.search);
  if (demoParams.get('demo') === '1') {
    openEnquiry({ interest: demoParams.get('course') || '' });
    const m = demoParams.get('months');
    if (m && $('#notes')) $('#notes').value = 'Interested in ' + m + '-month program track.';
  }
  if ($('#menu-toggle') && $('#mobile-nav')) {
    $('#menu-toggle').addEventListener('click', () => toggleMobile());
    $$('#mobile-nav a').forEach(a => a.addEventListener('click', () => toggleMobile(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#mobile-nav').hidden) toggleMobile(false); });
  }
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
    function observeReplay(el, onEnter, onExit) {
      if (!el) return;
      el.classList.add('pending');
      onExit(el);
      const enterThreshold = isMobile ? .05 : .38;
      const obs = new IntersectionObserver(entries => entries.forEach(e => {
        if (window.innerWidth <= 760 ? e.isIntersecting : e.intersectionRatio >= enterThreshold) {
          if (e.target.classList.contains('pending')) {
            e.target.classList.remove('pending');
            onEnter(e.target);
          }
        } else if (window.innerWidth <= 760 ? !e.isIntersecting : e.intersectionRatio <= .05) {
          if (!e.target.classList.contains('pending')) {
            e.target.classList.add('pending');
            onExit(e.target);
          }
        }
      }), { threshold: [.05, enterThreshold] });
      obs.observe(el);
    }
    const pillars = $('.ecosystem-pillars');
    if (pillars) pillars.classList.add('reveal');
    observeReplay(pillars, el => el.classList.add('entered'), el => el.classList.remove('entered'));
    if (isMobile) {
      const pg = $('#program-grid');
      if (pg) pg.classList.remove('cards-slide-in');
      const mobileCardObs = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.remove('card-pending');
          e.target.classList.add('card-entered');
        } else {
          e.target.classList.add('card-pending');
          e.target.classList.remove('card-entered');
        }
      }), { threshold: .05 });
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
      const vCard = $('.vision-card', visionEl);
      if (vCard) attachCardTilt(vCard);
      const vImgs = $$('.vision-image', visionEl), vCopy = $('.vision-copy', visionEl), vKick = $('#vision-kicker'), vHead = $('#vision-heading'), vP1 = $('#vision-p1'), vP2 = $('#vision-p2');
      const vStories = [
        { accent: '#ffbb73', bg: '#21130e', kicker: 'CHAPTER 01 · THE VISION', head: ['Every breakthrough begins', 'with a bold vision.'], p1: 'Before any machine flies or any code runs, there is a spark of curiosity — standing at the threshold of what could be built next. Every great invention begins when young learners ask how things work and dare to build their own answers.', p2: 'At Swarnim Inotecs, we nurture young thinkers to look beyond textbooks and imagine technologies that shape tomorrow.' },
        { accent: '#69d5ff', bg: '#071425', kicker: 'CHAPTER 02 · THE LAUNCH', head: ['Turning bold ideas', 'into liftoff.'], p1: 'With strong fundamentals in coding, electronics and engineering discipline, curiosity transforms into real, working prototypes. Step by step, early classroom experiments grow into reliable hardware and software systems.', p2: 'Guided labs and hands-on testing give students the propulsion to move from classroom concepts to real-world innovation.' },
        { accent: '#b5bbff', bg: '#100f28', kicker: 'CHAPTER 03 · THE FRONTIER', head: ['Autonomous robotics', 'for new frontiers.'], p1: 'From smart rovers and AI-driven sensors to intelligent hardware, today’s learners become tomorrow’s creators of autonomous systems. Real-time testing and problem-solving prepare them to engineer technologies for the future.', p2: 'Every circuit wired and algorithm tested builds the confidence to explore uncharted engineering challenges.' },
        { accent: '#79f3cd', bg: '#071a17', kicker: 'CHAPTER 04 · THE FUTURE HOME', head: ['Building tomorrow’s', 'living ecosystem.'], p1: 'Our long-term R&D vision unites practical education, local opportunity and original hardware into a sustainable future. By connecting SSOT learning, GoInJob careers and EZtoShop products, innovation becomes accessible to all.', p2: 'Empowering the next generation of engineers to design, build and live in a smarter, more connected world.' }
      ];
      let vIdx = 0;
      const applyVisionTheme = st => {
        if (!st) return;
        visionEl.style.setProperty('--v-accent', st.accent);
        visionEl.style.setProperty('--v-bg', st.bg);
      };
      applyVisionTheme(vStories[0]);
      if (vImgs.length > 1 && !reduced.matches) {
        setInterval(() => {
          const oldImg = vImgs[vIdx];
          vImgs.forEach(im => im.classList.remove('prev'));
          oldImg.classList.remove('active');
          oldImg.classList.add('prev');
          vIdx = (vIdx + 1) % vImgs.length;
          void vImgs[vIdx].offsetWidth;
          vImgs[vIdx].classList.add('active');
          const st = vStories[vIdx];
          if (st) {
            applyVisionTheme(st);
            if (vKick) vKick.textContent = st.kicker;
            if (vHead) vHead.replaceChildren(document.createTextNode(st.head[0]), document.createElement('br'), create('em', '', st.head[1]));
            if (vP1) vP1.textContent = st.p1;
            if (vP2) vP2.textContent = st.p2;
            if (vCopy) restart(vCopy, 'copy-in');
          }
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
    if (visuals) {
      observeReplay(hero, () => playHeroEntrance(), () => {
        if (sceneEls[index]) sceneEls[index].classList.remove('active');
        if (ambientEls[index]) ambientEls[index].classList.remove('active');
        $('#hero-copy')?.classList.remove('copy-in');
        $('.world-card')?.classList.remove('copy-in');
      });
    }
    observeReplay($('.closing-glass'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    observeReplay($('.footer'), el => el.classList.add('entered'), el => el.classList.remove('entered'));
    if (hero) {
      const motion = new IntersectionObserver(entries => { for (const entry of entries) hero.classList.toggle('offscreen', !entry.isIntersecting) }, { threshold: 0 }); motion.observe(hero);
    }
    $$('.pillar-card').forEach(card => {
      card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; card.style.setProperty('--rx', (-y * 8) + 'deg'); card.style.setProperty('--ry', (x * 8) + 'deg'); card.style.setProperty('--px', (e.clientX - r.left) + 'px'); card.style.setProperty('--py', (e.clientY - r.top) + 'px'); });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
    });
  }
  if (hero) document.addEventListener('visibilitychange', () => hero.classList.toggle('page-hidden', document.hidden));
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
