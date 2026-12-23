// Idioma, menú, índice de proyectos, detalle y formulario. La cinta 3D vive en ribbon.js.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// El español vive en el HTML; aquí solo está el inglés y los textos que genera el script.
const EN = {
  skip: 'Skip to content', menu: 'Menu', nav_about: 'Profile', nav_projects: 'Projects', nav_stack: 'Stack', nav_contact: 'Contact',
  talk: 'Get in touch', live: 'See Queukly live', cta: 'View projects',
  sub1: 'Full-stack developer. I build the backend, interface', sub2: 'and deployment of software that businesses run on.',
  about_h: 'I model the data, write the API, build the interface and leave the system running on a server.',
  about_p: 'I have worked in bookings, restaurants, agribusiness, healthcare, logistics and e-commerce. My base is Java with Spring Boot and PostgreSQL; I use React for the interface, Rust when the server lives inside the client’s premises, and AI agents and automation where they take repetitive work off the team.',
  f1k: 'Education', f1v: 'Software programming, CampusLands and SENA, 2025', f2k: 'Specialisation', f2v: 'Artificial intelligence, CampusLands, 2025',
  f3k: 'Location', f3v: 'Santander, Colombia. Remote work, B2 English',
  projects: 'Projects', l1: 'BUILT TO', l2: 'OPERATE', cap: 'Eight systems, from the backend to the screen.', skipgrid: 'SEE THE GRID',
  talk_up: 'GET IN TOUCH', menu_up: 'MENU', bot: 'My own products and professional work: bookings, restaurants, commerce, agribusiness and artificial intelligence.',
  mid3: 'DATA', mid4: 'AI', all_up: 'SEE ALL', index_h: 'More projects', stack_h: 'What I work with',
  contact_h: 'Tell me what you need to build', contact_p: 'I read every message. You can also reach me directly:',
  f_name: 'Name', f_email: 'Email', f_msg: 'Message', f_send: 'Send message', up: 'Back to top'
};
const UI = {
  es: { open: 'Ver caso', flow: 'Cómo funciona', hi: 'Lo destacado', tech: 'Tecnologías', repo: 'Ver repositorio', live: 'Abrir', priv: 'Código privado', norepo: 'Repositorio no público', sending: 'Enviando…', ok: 'Mensaje enviado. Te respondo pronto.', err: 'No se pudo enviar. Escríbeme a arrublas1208@gmail.com.', mopen: 'Abrir menú', mclose: 'Cerrar menú' },
  en: { open: 'View case', flow: 'How it works', hi: 'Highlights', tech: 'Technologies', repo: 'View repository', live: 'Open', priv: 'Private code', norepo: 'Repository not public', sending: 'Sending…', ok: 'Message sent. I will reply soon.', err: 'It could not be sent. Write to me at arrublas1208@gmail.com.', mopen: 'Open menu', mclose: 'Close menu' }
};
const STACK = [
  [{ es: 'Backend', en: 'Backend' }, ['Java', 'Spring Boot', 'Rust', 'Axum', 'NestJS', 'Python']],
  [{ es: 'Interfaz', en: 'Interface' }, ['React', 'TypeScript', 'Next.js', 'ZK', 'Jetpack Compose', 'Electron']],
  [{ es: 'Datos', en: 'Data' }, ['PostgreSQL', 'MySQL', 'SQLite', 'Redis', 'Kafka', 'Elasticsearch']],
  [{ es: 'Automatización e IA', en: 'Automation and AI' }, ['n8n', 'Playwright', 'Claude', 'MCP', 'RAG']],
  [{ es: 'Servidores', en: 'Servers' }, ['Docker', 'Linux', 'SSH', 'Nginx', 'Caddy']]
];
let lang = 'es', filter = 'all';
$$('[data-t]').forEach((el) => { el.dataset.es = el.textContent; });

function setLang(l) {
  lang = l; document.documentElement.lang = l;
  $$('[data-t]').forEach((el) => { el.textContent = l === 'en' ? EN[el.dataset.t] : el.dataset.es; });
  const b = $('[data-lang-toggle]'); b.textContent = l === 'en' ? 'ES' : 'EN'; b.setAttribute('aria-label', l === 'en' ? 'Cambiar a español' : 'Switch to English');
  $('#burger').setAttribute('aria-label', UI[l].mopen);
  try { localStorage.setItem('lang', l); } catch (e) {}
  renderRows(); renderStack();
  dispatchEvent(new CustomEvent('langchange', { detail: l }));
}
window.portfolio = { get lang() { return lang; }, get ui() { return UI[lang]; }, openCase, toggleMenu };

function renderRows() {
  const cats = window.PROJECT_CATS[lang], rest = window.PROJECTS.filter((p) => !p.ribbon);
  const n = (c) => rest.filter((p) => c === 'all' || p.cat === c).length;
  $('#filters').innerHTML = Object.keys(cats).filter(n).map((c) => `<button type="button" data-cat="${c}" aria-pressed="${c === filter}">${esc(cats[c])}</button>`).join('');
  $('#rows').innerHTML = rest.filter((p) => filter === 'all' || p.cat === filter).map((p) =>
    `<li><button type="button" data-id="${p.id}"><span class="row-t">${esc(p.title[lang])}</span><span class="row-d">${esc(p.desc[lang])}</span><span class="row-s">${p.stack.slice(0, 3).map(esc).join(', ')}</span><span class="row-a" aria-hidden="true">→</span></button></li>`).join('');
}
function renderStack() {
  $('#stack-list').innerHTML = STACK.map(([k, v]) => `<div><dt>${esc(k[lang])}</dt><dd>${v.map((x) => `<span>${esc(x)}</span>`).join('')}</dd></div>`).join('');
}
$('#filters').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; filter = b.dataset.cat; renderRows(); $(`#filters [data-cat="${filter}"]`).focus(); });
$('#rows').addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) openCase(b.dataset.id); });

// ---------- detalle ----------
const dlg = $('#case');
function openCase(id) {
  const p = window.PROJECTS.find((x) => x.id === id), L = UI[lang], base = `media/proyectos/${p.id}`;
  const media = !p.ribbon ? '' : `<div class="case-media">${p.video ? `<video src="${base}.mp4" poster="${base}.jpg" autoplay muted loop playsinline></video>` : `<img src="${base}.jpg" alt="">`}</div>`;
  $('.case-body', dlg).innerHTML = `${media}<div class="case-txt"><h2 id="case-t">${esc(p.title[lang])}</h2><p class="case-long">${esc(p.long[lang])}</p>
    ${p.flow ? `<h3>${L.flow}</h3><ol class="flow">${p.flow[lang].map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
    <h3>${L.hi}</h3><ul class="hi">${p.highlights[lang].map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    <h3>${L.tech}</h3><p class="tech">${p.stack.map(esc).join(', ')}</p>
    <p class="case-act">${p.live ? `<a class="pill" href="${p.live}" target="_blank" rel="noreferrer"><span>${L.live} ${esc(new URL(p.live).host)}</span></a>` : ''}${p.repo ? `<a class="pill" href="${p.repo}" target="_blank" rel="noreferrer"><span>${L.repo}</span></a>` : `<small>${p.private ? L.priv : L.norepo}</small>`}</p></div>`;
  dlg.showModal(); dlg.scrollTop = 0; document.documentElement.classList.add('lock');
}
dlg.addEventListener('close', () => { $('.case-body', dlg).innerHTML = ''; document.documentElement.classList.remove('lock'); });
$('.case-x', dlg).addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

// ---------- menú ----------
let menuFrom = null;
function toggleMenu(open = !document.body.classList.contains('is-open')) {
  const was = document.body.classList.contains('is-open'); if (was === open) return;
  if (open) menuFrom = document.activeElement;
  document.body.classList.toggle('is-open', open); document.documentElement.classList.toggle('lock', open);
  $('#menu').setAttribute('aria-hidden', !open);
  const b = $('#burger'); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? UI[lang].mclose : UI[lang].mopen);
  if (open) b.focus({ preventScroll: true }); else if (menuFrom) menuFrom.focus({ preventScroll: true });
}
$('#burger').addEventListener('click', () => toggleMenu());
$('#rib-menu').addEventListener('click', () => toggleMenu(true));
$('#menu').addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMenu(false); });

$('[data-lang-toggle]').addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

// ---------- formulario ----------
$('#contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const f = e.target, st = $('#form-status'), btn = $('button', f);
  st.textContent = UI[lang].sending; btn.disabled = true;
  try {
    const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!r.ok) throw 0; f.reset(); st.textContent = UI[lang].ok;
  } catch (_) { st.textContent = UI[lang].err; }
  btn.disabled = false;
});

if (matchMedia('(prefers-reduced-motion: reduce)').matches) $('.plate-video').pause();
let saved = 'es'; try { saved = localStorage.getItem('lang') || 'es'; } catch (e) {}
setLang(saved === 'en' ? 'en' : 'es');
