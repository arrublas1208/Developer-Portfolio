// ============ HERO v0.1 — Entrada split-text con blur invertido (Anime.js) ============
(function heroIntro() {
  const hero = document.querySelector('.hero');
  const nameEl = document.querySelector('.hero-name');
  if (!hero || !nameEl) return;

  // Split Text: agrupar por palabras (no se parten) y una <span> por letra
  const source = (nameEl.getAttribute('data-text') || nameEl.textContent).trim();
  nameEl.textContent = '';
  const words = source.split(/\s+/);
  words.forEach((word, wi) => {
    const wEl = document.createElement('span');
    wEl.className = 'word';
    for (const ch of word) {
      const s = document.createElement('span');
      s.className = 'letter'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
      wEl.appendChild(s);
    }
    nameEl.appendChild(wEl);
    // espacio real y separable entre palabras (permite quiebre solo entre palabras)
    if (wi < words.length - 1) nameEl.appendChild(document.createTextNode(' '));
  });
  const letters = nameEl.querySelectorAll('.letter');

  // Revelar el header al pasar el hero
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('header-visible', window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Sin animación: movimiento reducido o Anime.js no disponible → mostrar todo
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof anime === 'undefined') {
    document.documentElement.classList.remove('anim-ready');
    return;
  }

  // Asignar índice de línea a cada letra (para alternar la dirección del deslizamiento, como en SplitText)
  const wordEls = nameEl.querySelectorAll('.word');
  const tops = [];
  wordEls.forEach((w) => { const t = Math.round(w.offsetTop); if (tops.indexOf(t) === -1) tops.push(t); });
  tops.sort((a, b) => a - b);
  wordEls.forEach((w) => {
    const line = tops.indexOf(Math.round(w.offsetTop));
    w.querySelectorAll('.letter').forEach((l) => { l.dataset.line = line; });
  });

  // Timeline: fade general → letras (revelado con máscara vertical + blur) → texto superior → badge → esquinas
  // Movimiento basado en https://animejs.com/documentation/text/splittext
  anime.timeline({ easing: 'easeOutExpo' })
    .add({ targets: hero, opacity: [0, 1], duration: 400, easing: 'linear' })
    .add({
      targets: letters,
      // línea impar entra desde abajo (100%), línea par desde arriba (-100%) — igual que la doc
      translateY: (el) => [parseInt(el.dataset.line, 10) % 2 ? '100%' : '-100%', '0%'],
      filter: ['blur(16px)', 'blur(0px)'],
      opacity: [0, 1],
      duration: 820,
      delay: anime.stagger(30)
    }, '-=120')
    .add({ targets: '.hero-greeting', opacity: [0, 1], translateY: [16, 0], duration: 700 }, '-=520')
    .add({ targets: '.hero-pill', opacity: [0, 1], translateY: [18, 0], duration: 700 }, '-=560')
    // Estrellas: aparecen + se trasladan + giran (izquierda → horario, derecha → antihorario), lento
    .add({
      targets: '.spark',
      opacity: [0, 1],
      translateY: [18, 0],
      rotate: (el, i) => (i < 2 ? [-360, 0] : [360, 0]),
      duration: 1200,
      easing: 'easeOutCubic'
    }, '-=700')
    .add({ targets: '.corner', opacity: [0, 1], translateY: [-10, 0], duration: 600, delay: anime.stagger(120) }, '-=900');
})();


// Idiomas: traducción dinámica y botón con deslizamiento
const current = { lang: 'es' };
const T = {
  es: {
    nav_about: 'Sobre mí', nav_skills: 'Habilidades', nav_projects: 'Proyectos', nav_contact: 'Contacto',
    hero_title: 'Hola, soy <span class="highlight">Juan Jose Arrublas Gutierrez</span>',
    hero_role: 'Desarrollador Full Stack', hero_tagline: 'Transformando ideas en código funcional y hermoso',
    btn_projects: 'Ver Proyectos', btn_explore: 'Explorar',
    about_title: 'Sobre mí', about_subtitle: 'Una breve historia de mi pasión por la programación.',
    about_eyebrow: '01 — Sobre mí',
    about_text: 'Desarrollo software full stack y automatizaciones de extremo a extremo: APIs en Java/Spring Boot, sistemas clínicos y agroindustriales en ZK, flujos en n8n, bots con Playwright y agentes de IA con skills, subagentes y servidores MCP. Despliego en servidores Linux vía SSH con Docker y tengo bases en AWS. Lo he aplicado en dominios reales: logística, agroindustria, salud, e-commerce y reservas.',
    about_status: 'Disponible para proyectos', about_cta_projects: 'Ver proyectos →', about_cta_contact: 'Contacto',
    skills_title: 'Stack & herramientas', skills_subtitle: 'Una obra de arte interactiva: explora la galaxia técnica y mis soft skills.',
    projects_title: '03 — Proyectos', projects_subtitle: 'Sistemas que he <span class="serif-italic">construido</span>',
    projects_lead: 'Agentes de IA, automatizaciones y software full stack que corren en operación real.',
    idx_project: 'Proyecto', idx_area: 'Área', idx_stack: 'Stack',
    stat_projects: 'proyectos', stat_ai: 'de IA y agentes', stat_auto: 'automatizaciones', stat_clients: 'empresas implementadas',
    md_highlights: 'Lo destacado', md_flow: 'Cómo funciona', md_stack: 'Tecnologías', md_repo: 'Ver repositorio', md_private: 'Código privado · trabajo profesional', md_norepo: 'Repositorio no público · demo bajo solicitud', md_close: 'Cerrar',
    contact_linkedin: 'LinkedIn',
    filter_all: 'Todos', filter_js: 'JavaScript', filter_java: 'Java', filter_sql: 'SQL', filter_html: 'HTML', filter_python: 'Python', filter_ts: 'TypeScript',
    contact_title: 'Contacto', contact_subtitle: 'Conversemos sobre crear experiencias digitales únicas.',
    contact_headline: 'Construyamos algo <span class="serif-italic">juntos</span>',
    label_name: 'Nombre', label_email: 'Correo', label_message: 'Mensaje', submit_button: 'Enviar', message_ph: 'Escribe tu idea...',
    fallback: 'Si el formulario falla: ', footer_text: '© 2026 Juan José Arrublas Gutiérrez • "Automatizo lo repetitivo para que el equipo construya lo importante"',
    contact_github: 'GitHub', contact_email: 'Correo', contact_phone: 'Teléfono',
    legend: '<span class="dot frontend"></span> Frontend\n          <span class="dot backend"></span> Backend\n          <span class="dot data"></span> Bases de Datos\n          <span class="dot devops"></span> DevOps/Cloud\n          <span class="dot tools"></span> Herramientas/Otros',
    timeline: [
      { t: 'Inicio', p: 'Empecé en el mundo del código por curiosidad y creatividad. Desde entonces, me encanta construir experiencias digitales memorables.' },
      { t: 'Stack favorito', p: 'JavaScript/TypeScript, React, Node.js, y bases de datos SQL/NoSQL. Enfocado en patrones limpios y rendimiento.' },
      { t: 'Filosofía', p: 'Diseño centrado en el usuario, accesibilidad, y atención al detalle. Cada interacción cuenta.' },
      { t: 'Un toque personal', p: 'Me inspira el aprendizaje continuo y la creatividad; fuera del teclado, disfruto retos que potencian el pensamiento crítico.' }
    ],
    soft_front: ['Comunicación','Trabajo en equipo','Resolución de problemas','Adaptabilidad','Liderazgo','Creatividad'],
    soft_back: [
      'Transmiso ideas con claridad y empatía.',
      'Colaboro con ownership y respeto por el proceso.',
      'Divido retos en piezas manejables y elegantes.',
      'Aprendo rápido y me adapto a contextos cambiantes.',
      'Guío con ejemplo y foco en resultados.',
      'Diseño soluciones fuera de lo común.'
    ]
  },
  en: {
    nav_about: 'About', nav_skills: 'Skills', nav_projects: 'Projects', nav_contact: 'Contact',
    hero_title: 'Hi, I\'m <span class="highlight">Juan Jose Arrublas Gutierrez</span>',
    hero_role: 'Full‑Stack Developer', hero_tagline: 'Turning ideas into functional, beautiful code',
    btn_projects: 'View Projects', btn_explore: 'Explore',
    about_title: 'About Me', about_subtitle: 'A brief story of my passion for programming.',
    about_eyebrow: '01 — About me',
    about_text: 'I build full-stack software and automations end to end: Java/Spring Boot APIs, clinical and agri-business systems in ZK, n8n workflows, Playwright bots and AI agents with skills, subagents and MCP servers. I deploy to Linux servers over SSH with Docker and have a foundation in AWS. I\'ve applied it in real domains: logistics, agribusiness, healthcare, e-commerce and bookings.',
    about_status: 'Available for projects', about_cta_projects: 'View projects →', about_cta_contact: 'Contact',
    skills_title: 'Stack & tools', skills_subtitle: 'An interactive work of art: explore the tech galaxy and my soft skills.',
    projects_title: '03 — Projects', projects_subtitle: 'Systems I\'ve <span class="serif-italic">built</span>',
    projects_lead: 'AI agents, automations and full-stack software running in real operations.',
    idx_project: 'Project', idx_area: 'Area', idx_stack: 'Stack',
    stat_projects: 'projects', stat_ai: 'AI & agents', stat_auto: 'automations', stat_clients: 'companies onboarded',
    md_highlights: 'Highlights', md_flow: 'How it works', md_stack: 'Tech stack', md_repo: 'View repository', md_private: 'Private code · professional work', md_norepo: 'Repository not public · demo on request', md_close: 'Close',
    contact_linkedin: 'LinkedIn',
    filter_all: 'All', filter_js: 'JavaScript', filter_java: 'Java', filter_sql: 'SQL', filter_html: 'HTML', filter_python: 'Python', filter_ts: 'TypeScript',
    contact_title: 'Contact', contact_subtitle: 'Let\'s talk about crafting unique digital experiences.',
    contact_headline: 'Let\'s build something <span class="serif-italic">together</span>',
    label_name: 'Name', label_email: 'Email', label_message: 'Message', submit_button: 'Send', message_ph: 'Write your idea...',
    fallback: 'If the form fails: ', footer_text: '© 2026 Juan José Arrublas Gutiérrez • "I automate the repetitive so teams can build what matters"',
    contact_github: 'GitHub', contact_email: 'Email', contact_phone: 'Phone',
    legend: '<span class="dot frontend"></span> Frontend\n          <span class="dot backend"></span> Backend\n          <span class="dot data"></span> Databases\n          <span class="dot devops"></span> DevOps/Cloud\n          <span class="dot tools"></span> Tools/Other',
    timeline: [
      { t: 'Start', p: 'I entered the code world driven by curiosity and creativity. Since then, I love crafting memorable digital experiences.' },
      { t: 'Favorite Stack', p: 'JavaScript/TypeScript, React, Node.js, and SQL/NoSQL databases. Focused on clean patterns and performance.' },
      { t: 'Philosophy', p: 'User‑centered design, accessibility, and attention to detail. Every interaction matters.' },
      { t: 'Personal touch', p: 'Continuous learning and creativity inspire me; off‑keyboard I enjoy challenges that boost critical thinking.' }
    ],
    soft_front: ['Communication','Teamwork','Problem Solving','Adaptability','Leadership','Creativity'],
    soft_back: [
      'I communicate ideas clearly and empathetically.',
      'I collaborate with ownership and respect for process.',
      'I break down challenges into elegant, manageable pieces.',
      'I learn fast and adapt to changing contexts.',
      'I lead by example with focus on outcomes.',
      'I design out‑of‑the‑box solutions.'
    ]
  }
};

function applyLanguage(lang) {
  const L = T[lang];
  // barra superior
  document.getElementById('nav-about').textContent = L.nav_about;
  document.getElementById('nav-skills').textContent = L.nav_skills;
  document.getElementById('nav-projects').textContent = L.nav_projects;
  document.getElementById('nav-contact').textContent = L.nav_contact;
  const toggleText = document.querySelector('#lang-toggle .toggle-text');
  if (toggleText) toggleText.textContent = lang === 'en' ? 'EN' : 'ES';

  // hero: la portada v0.1 es estática (no se traduce)

  // About me (nueva sección tasteskill) — acceso seguro por si algún id no existe
  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('about-eyebrow', L.about_eyebrow);
  setTxt('about-text', L.about_text);
  setTxt('about-status', L.about_status);
  setTxt('about-cta-projects', L.about_cta_projects);
  setTxt('about-cta-contact', L.about_cta_contact);

  // headers (acceso seguro)
  setTxt('skills-title', L.skills_title);
  setTxt('projects-title', L.projects_title);
  const ps = document.getElementById('projects-subtitle'); if (ps) ps.innerHTML = L.projects_subtitle;
  setTxt('projects-lead', L.projects_lead);
  setTxt('idx-h-project', L.idx_project); setTxt('idx-h-area', L.idx_area); setTxt('idx-h-stack', L.idx_stack);
  setTxt('contact-linkedin', L.contact_linkedin);
  setTxt('contact-title', L.contact_title);
  setTxt('contact-subtitle', L.contact_subtitle);
  const ch = document.getElementById('contact-headline');
  if (ch) ch.innerHTML = L.contact_headline;

  // contacto
  document.getElementById('label-name').textContent = L.label_name;
  document.getElementById('label-email').textContent = L.label_email;
  document.getElementById('label-message').textContent = L.label_message;
  document.getElementById('submit-button').textContent = L.submit_button;
  const msg = document.getElementById('message');
  if (msg && L.message_ph) msg.placeholder = L.message_ph;
  const fb = document.getElementById('fallback');
  fb.innerHTML = `${L.fallback}<a href="mailto:arrublas1208@gmail.com?subject=Contacto%20Portafolio">arrublas1208@gmail.com</a>`;

  // footer
  document.getElementById('footer-text').textContent = L.footer_text;

  // contact links
  document.getElementById('contact-github').textContent = L.contact_github;
  document.getElementById('contact-email').textContent = L.contact_email;
  document.getElementById('contact-phone').textContent = L.contact_phone;
}

// Contacto: UX de envío
const form = document.getElementById('contact-form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const res = await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
  if (res.ok) {
    alert('¡Gracias! Te responderé pronto.'); form.reset();
  } else {
    alert('No se pudo enviar. Usa el correo de fallback, por favor.');
  }
});

// ============ Reveals al hacer scroll — bidireccional (entra al bajar y al subir) ============
(function scrollReveals() {
  const els = document.querySelectorAll('.sr');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { e.target.classList.toggle('in', e.isIntersecting); });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
})();

// ============ Toggle de idioma ES/EN (siempre visible) ============
function setLang(lang) {
  current.lang = lang;
  document.body.classList.toggle('lang-en', lang === 'en');
  applyLanguage(lang);
  renderWork();
  document.querySelectorAll('.lang-float [data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
}
document.querySelectorAll('.lang-float [data-lang]').forEach((b) => {
  b.addEventListener('click', () => setLang(b.dataset.lang));
});


// ============ Proyectos v2: casos destacados + índice + modal ============
const workEl = {
  featured: document.getElementById('work-featured'),
  index: document.getElementById('project-grid'),
  filters: document.getElementById('work-filters'),
  stats: document.getElementById('work-stats'),
  preview: document.getElementById('work-preview'),
  modal: document.getElementById('project-modal')
};
let workFilter = 'all';
let lastFocus = null;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>';

function flowHTML(steps) {
  return '<div class="flow">' + steps.map((st, i) =>
    (i ? '<span class="flow-link" aria-hidden="true"></span>' : '') + '<span class="flow-node"><i>' + pad(i + 1) + '</i>' + esc(st) + '</span>'
  ).join('') + '</div>';
}

function renderWork() {
  if (!workEl.index || !window.PROJECTS) return;
  const lang = current.lang, L = T[lang], cats = window.PROJECT_CATS[lang];
  const all = window.PROJECTS;

  // Estadísticas
  const count = (c) => all.filter((p) => p.cat === c).length;
  workEl.stats.innerHTML = [
    [all.length, L.stat_projects], [count('ia'), L.stat_ai], [count('auto'), L.stat_auto], ['30+', L.stat_clients]
  ].map(([n, t]) => '<div class="work-stat"><b>' + n + '</b><span>' + esc(t) + '</span></div>').join('');

  // Filtros
  workEl.filters.innerHTML = Object.keys(cats).filter((k) => k === 'all' || count(k)).map((k) =>
    '<button type="button" class="work-filter' + (k === workFilter ? ' active' : '') + '" data-cat="' + k + '" aria-pressed="' + (k === workFilter) + '">' +
      esc(cats[k]) + '<sup>' + (k === 'all' ? all.length : count(k)) + '</sup></button>'
  ).join('');

  // Destacados
  const show = (p) => workFilter === 'all' || p.cat === workFilter;
  let n = 0;
  workEl.featured.innerHTML = all.filter((p) => p.featured).map((p) => {
    n++;
    const visual = p.flow ? flowHTML(p.flow[lang]) : (p.image ? '<img src="' + p.image + '" alt="" loading="lazy">' : '');
    return '<button type="button" class="case' + (p.wide ? ' is-wide' : '') + (show(p) ? '' : ' is-hidden') + '" data-id="' + p.id + '">' +
      '<div class="case-visual">' + visual + '</div>' +
      '<div class="case-body">' +
        '<div class="case-meta"><span>' + esc(cats[p.cat]) + ' · ' + p.year + '</span><span class="case-num">' + pad(n) + '</span></div>' +
        '<h3 class="case-title">' + esc(p.title[lang]) + '</h3>' +
        '<p class="case-desc">' + esc(p.desc[lang]) + '</p>' +
        '<div class="case-foot">' + p.stack.slice(0, 4).map((t) => '<span class="chip">' + esc(t) + '</span>').join('') +
          (p.private ? '<span class="chip chip-private">' + (lang === 'en' ? 'Private' : 'Privado') + '</span>' : '') +
          '<span class="case-arrow">' + ARROW + '</span></div>' +
      '</div></button>';
  }).join('');
  // si un filtro deja una tarjeta "wide" sola o vacía, el grid se adapta solo

  // Índice
  const rest = all.filter((p) => !p.featured);
  workEl.index.innerHTML = rest.map((p, i) =>
    '<li class="idx-row' + (show(p) ? '' : ' is-hidden') + '" tabindex="0" role="button" data-id="' + p.id + '"' + (p.image ? ' data-img="' + p.image + '"' : '') + '>' +
      '<span class="idx-num">' + pad(n + i + 1) + '</span>' +
      '<div><h3 class="idx-title">' + esc(p.title[lang]) + '</h3><p class="idx-desc">' + esc(p.desc[lang]) + '</p></div>' +
      '<span class="idx-area">' + esc(cats[p.cat]) + '</span>' +
      '<div class="idx-stack">' + p.stack.slice(0, 3).map((t) => '<span class="chip">' + esc(t) + '</span>').join('') + '</div>' +
      '<span class="idx-go">' + ARROW + '</span>' +
    '</li>'
  ).join('');
  const anyIdx = rest.some(show);
  const head = document.querySelector('.work-index-head');
  if (head) head.style.display = anyIdx ? '' : 'none';
}

function openWork(id) {
  const p = window.PROJECTS.find((x) => x.id === id);
  if (!p) return;
  const lang = current.lang, L = T[lang], cats = window.PROJECT_CATS[lang];
  const body = workEl.modal.querySelector('.modal-body');
  body.innerHTML =
    '<div class="md-meta">' + esc(cats[p.cat]) + ' · ' + p.year + '</div>' +
    '<h3>' + esc(p.title[lang]) + '</h3>' +
    '<p>' + esc(p.long[lang]) + '</p>' +
    (p.flow ? '<div class="md-label">' + esc(L.md_flow) + '</div><div class="md-flow">' + flowHTML(p.flow[lang]) + '</div>' : '') +
    (p.highlights ? '<div class="md-label">' + esc(L.md_highlights) + '</div><ul class="md-list">' + p.highlights[lang].map((h) => '<li>' + esc(h) + '</li>').join('') + '</ul>' : '') +
    '<div class="md-label">' + esc(L.md_stack) + '</div><div class="md-stack">' + p.stack.map((t) => '<span class="chip">' + esc(t) + '</span>').join('') + '</div>' +
    '<div class="md-actions">' +
      (p.repo ? '<a class="md-btn" href="' + p.repo + '" target="_blank" rel="noreferrer">' + esc(L.md_repo) + ' ↗</a>'
              : '<span class="md-note">' + esc(p.private ? L.md_private : L.md_norepo) + '</span>') +
    '</div>';
  lastFocus = document.activeElement;
  workEl.modal.classList.add('show');
  workEl.modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  workEl.modal.querySelector('.modal-close').focus();
}
function closeWork() {
  workEl.modal.classList.remove('show');
  workEl.modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocus) lastFocus.focus();
}

if (workEl.index) {
  workEl.filters.addEventListener('click', (e) => {
    const b = e.target.closest('.work-filter'); if (!b) return;
    workFilter = b.dataset.cat; renderWork();
  });
  const onOpen = (e) => { const t = e.target.closest('[data-id]'); if (t) openWork(t.dataset.id); };
  workEl.featured.addEventListener('click', onOpen);
  workEl.index.addEventListener('click', onOpen);
  workEl.index.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(e); } });
  workEl.modal.querySelector('.modal-close').addEventListener('click', closeWork);
  workEl.modal.addEventListener('click', (e) => { if (e.target === workEl.modal) closeWork(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && workEl.modal.classList.contains('show')) closeWork(); });

  // Vista previa flotante con imagen al pasar por filas del índice
  const prevImg = workEl.preview.querySelector('img');
  workEl.index.addEventListener('mousemove', (e) => {
    const row = e.target.closest('.idx-row');
    if (row && row.dataset.img) {
      if (prevImg.getAttribute('src') !== row.dataset.img) prevImg.src = row.dataset.img;
      workEl.preview.style.left = (e.clientX + 150) + 'px';
      workEl.preview.style.top = e.clientY + 'px';
      workEl.preview.classList.add('show');
    } else workEl.preview.classList.remove('show');
  });
  workEl.index.addEventListener('mouseleave', () => workEl.preview.classList.remove('show'));
}

// Inicializar
applyLanguage('es');
renderWork();
