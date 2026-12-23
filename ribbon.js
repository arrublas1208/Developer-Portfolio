// Cinta 3D de proyectos. Todo sale de un número: el progreso de scroll p (0 a 1).
const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const out = t => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));
const MEDIA = 'media/proyectos/';
const WORK = window.PROJECTS.filter(p => p.ribbon).sort((a, b) => a.ribbon - b.ribbon);
const track = $('track'), rib = $('rib'), hits = $('hits'), GRID_N = 6;
const name = p => p.title[window.portfolio.lang].split(' — ')[0];

// ---------- botones reales sobre la cuadrícula (teclado, lector de pantalla y toque) ----------
const btns = WORK.map(p => { const b = document.createElement('button'); b.type = 'button'; b.onclick = () => window.portfolio.openCase(p.id); hits.append(b); return b; });
const labels = () => btns.forEach((b, i) => { b.textContent = name(WORK[i]); });
labels(); addEventListener('langchange', labels);
const behave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const toGrid = () => scrollTo({ top: track.getBoundingClientRect().top + scrollY + (track.offsetHeight - rib.offsetHeight) * .94, behavior: 'instant' });
$('hint').onclick = $('pg-next').onclick = toGrid;
$('pg-prev').onclick = () => $('perfil').scrollIntoView({ behavior: behave() });

function flat() { // sin WebGL o con movimiento reducido
  document.body.classList.add('flat');
  btns.forEach((b, i) => { b.style.backgroundImage = `linear-gradient(to top,rgba(5,5,5,.8),rgba(5,5,5,0) 45%),url(${MEDIA}${WORK[i].id}.jpg)`; });
}

async function start() {
  const THREE = await import('three');
  btns.slice(GRID_N).forEach(b => { b.hidden = true; b.style.display = 'none'; });
  const renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, alpha: true });
  renderer.setClearColor(0, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), FOV = 35, camera = new THREE.PerspectiveCamera(FOV, 1, .1, 100);

  // ---------- medidas ----------
  const GZ = 8, NX = 28, NY = 3, BASE = 2.1 / 1.32;
  let W = 1, H = 1, asp = 1, cols = 3, rows = 2, tanH = .3153, K = 1, CARD_W, CARD_H, STEP;
  // ---------- riel ----------
  let PATH_L = 1; const SAMPLES = 1200, pathP = [], pathT = [];
  const PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
  function buildPath() {
    const pts = [], rise = 1 + (tanH / .3153 - 1) * .62; // en vertical la espiral usa el alto que sobra
    for (let i = 0; i <= 160; i++) {
      const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
      const depth = cs > 0 ? 7.6 + 16.4 * cs ** .9 : 7.6 + 2.2 * cs;
      const edge = .84 + .5 * span(.14 - t, 0, .14) + .8 * span(t, .84, 1);
      pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * .561, .5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * .63 * rise, -depth));
    }
    const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); path.arcLengthDivisions = 1500;
    PATH_L = path.getLength(); pathP.length = pathT.length = 0;
    for (let i = 0; i <= SAMPLES; i++) { pathP.push(path.getPointAt(i / SAMPLES)); pathT.push(path.getTangentAt(i / SAMPLES)); }
  }
  const at = (s, op, ot) => {
    const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i;
    op.lerpVectors(pathP[i], pathP[i + 1], k); ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
  };
  function resize() {
    W = rib.clientWidth; H = rib.clientHeight; asp = W / H;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    camera.aspect = asp; camera.fov = asp < 16 / 9 ? Math.atan(.561 / asp) * 360 / Math.PI : FOV; camera.updateProjectionMatrix();
    tanH = Math.tan(camera.fov * Math.PI / 360);
    cols = asp < .9 ? 2 : 3; rows = asp < .9 ? 3 : 2;
    K = asp < .9 ? 1.6 : 1; CARD_W = 2.1 * K; CARD_H = 1.32 * K; STEP = CARD_W + .008 * K;
    buildPath();
    btns.slice(0, GRID_N).forEach((b, i) => {
      const g = grid(i), s = W / g.vw;
      Object.assign(b.style, { width: g.w * s + 'px', height: g.h * s + 'px', left: W / 2 + (g.x - g.w / 2) * s + 'px', top: H / 2 - (g.y + g.h / 2) * s + 'px' });
    });
  }
  function grid(i) {
    const vh = 2 * GZ * tanH, vw = vh * asp, px = vh / H, tall = cols === 2;
    let gw = vw * (tall ? 1 - 44 / W : .74); if (tall && W > 560) gw = Math.min(gw, vw * .8);
    let gap = gw * (tall ? .028 : .017), cw = (gw - gap * (cols - 1)) / cols, ch = cw / BASE;
    if (tall) { gap = 10 * px; cw = (gw - gap) / 2; ch = Math.min(cw * 1.2, (vh - 172 * px - gap * 2) / 3); }
    else { const max = (vh - 190 * px) / 2; if (ch > max) { ch = max; cw = ch * BASE; gw = cw * 3 + gap * 2; } }
    const gy = tall ? gap : gap * 1.6, gh = ch * rows + gy * (rows - 1), c = i % cols, r = Math.floor(i / cols);
    return { x: -gw / 2 + cw / 2 + c * (cw + gap), y: gh / 2 - ch / 2 - r * (ch + gy) + (tall ? -3 * px : 0), w: cw, h: ch, vw, vh, c, r };
  }

  // ---------- tarjetas ----------
  const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
  const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
  void main(){
    vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
    float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
    float px=fwidth(d),a=1.-smoothstep(-px,px,d);
    if(a<.01)discard;
    vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
    vec3 c=mix(vec3(.075),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
    float edge=smoothstep(-.007-px,-.007,d);
    gl_FragColor=vec4(mix(c,vec3(1.),edge*.1),a);
  }`;
  const soft = (t, mip) => { t.colorSpace = THREE.NoColorSpace; t.magFilter = THREE.LinearFilter; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = mip; if (mip) t.anisotropy = 8; return t; };
  const loader = new THREE.TextureLoader();
  const cards = WORK.map((w, i) => {
    const mat = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, side: THREE.DoubleSide,
      uniforms: { map: { value: null }, cover: { value: new THREE.Vector2(1, 1) }, aspect: { value: BASE }, ready: { value: 0 }, radius: { value: .018 } } });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, NX, NY), mat); mesh.frustumCulled = false; scene.add(mesh);
    const c = { i, w, mat, mesh, geo: mesh.geometry, va: BASE, v: null };
    loader.load(`${MEDIA}${w.id}.jpg`, t => { if (!mat.uniforms.map.value) { mat.uniforms.map.value = soft(t, true); c.va = t.image.width / t.image.height; } mat.uniforms.ready.value = 1; });
    if (w.video) {
      const v = c.v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto', src: `${MEDIA}${w.id}.mp4` }); v.setAttribute('playsinline', '');
      // el póster queda puesto hasta que el video de verdad corre (iPhone en ahorro de batería no lo reproduce)
      v.addEventListener('timeupdate', () => { mat.uniforms.map.value = soft(new THREE.VideoTexture(v), false); c.va = v.videoWidth / v.videoHeight; mat.uniforms.ready.value = 1; }, { once: true });
    }
    return c;
  });
  function fit(c, ca) { const u = c.mat.uniforms; u.aspect.value = ca; u.cover.value.set(c.va > ca ? ca / c.va : 1, c.va > ca ? 1 : c.va / ca); }

  // ---------- poses ----------
  const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
  function poseRibbon(c, head) {
    const pos = c.geo.attributes.position, centre = head - c.i * STEP; fit(c, BASE);
    for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
      at(centre + (ix / NX - .5) * CARD_W, op, ot);
      up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
      vp.copy(op).addScaledVector(up, (.5 - iy / NY) * CARD_H);
      pos.setXYZ(iy * (NX + 1) + ix, vp.x, vp.y, vp.z);
    }
    pos.needsUpdate = true;
  }
  function poseGrid(c, q) {
    const g = grid(c.i), pos = c.geo.attributes.position; fit(c, g.w / g.h);
    const mid = (cols - 1) / 2, dx = (g.c - mid) * 1.2, dy = g.r < rows / 2 ? 1 : -1;
    const ox = dx * g.vw * .62 * (1 - q), oy = dy * g.vh * (g.c === 1 ? .95 : .34) * (1 - q), tilt = (1 - q) * .22 * (g.c - 1 || .5) * dy;
    const cs = Math.cos(tilt), sn = Math.sin(tilt);
    for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
      const x = (ix / NX - .5) * g.w, y = (.5 - iy / NY) * g.h;
      pos.setXYZ(iy * (NX + 1) + ix, g.x + ox + x * cs - y * sn, g.y + oy + x * sn + y * cs, -GZ - (1 - q) * .6 * Math.sin(ix / NX * Math.PI));
    }
    pos.needsUpdate = true;
  }

  // ---------- cuadro ----------
  const RIB_A = .14, RIB_B = .63; let p = 0;
  const goal = () => clamp(-track.getBoundingClientRect().top / (track.offsetHeight - H));
  function render() {
    const rise = 1 - out(span(p, 0, .12)), run = cols === 2 ? mix(-72, 132, span(p, 0, .6)) : mix(-50, 90, span(p, 0, .58)), lift = cols === 2 ? 24 : 34;
    $('l1').style.transform = `translate3d(${run}vw,${rise * lift}vh,0)`; $('l2').style.transform = `translate3d(${-run}vw,${rise * lift}vh,0)`;
    $('cap').style.opacity = 1 - span(p, .52, .57); $('cap').style.transform = `translate(-50%,calc(-50% + ${rise * lift}vh))`;
    const intro = 1 - span(p, 0, .05);
    for (const id of ['hint', 'pager', 'cross', 'glow']) { const s = $(id).style; s.opacity = intro; s.visibility = intro ? '' : 'hidden'; }
    $('rule').style.transform = `scaleX(${ease(span(p, .72, .86))})`;
    $('blurb').style.opacity = 1 - span(p, .11, .15) + span(p, .34, .4); // la cinta pasa por encima al entrar
    hits.classList.toggle('on', p > .8);
    const total = PATH_L + cards.length * STEP, head = total * span(p, RIB_A, RIB_B), end = PATH_L - CARD_W;
    for (const c of cards) {
      const s = head - c.i * STEP;
      if (s < end) { c.mesh.visible = s > CARD_W; if (c.mesh.visible) poseRibbon(c, head); }
      else if (c.i < GRID_N) { const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / total), q = out(span(p, st, st + .13)); c.mesh.visible = q > .001; if (c.mesh.visible) poseGrid(c, q); }
      else c.mesh.visible = false;
    }
    renderer.render(scene, camera);
  }
  let on = false, last = 0;
  function loop(now) {
    if (!on) return;
    const dt = Math.min(.1, (now - last) / 1000) || .016; last = now;
    const target = goal(); p += (target - p) * (1 - .91 ** (dt * 60)); if (Math.abs(target - p) < .00005) p = target;
    for (const c of cards) if (c.v) { if (c.mesh.visible && c.v.paused) c.v.play().catch(() => {}); else if (!c.mesh.visible && !c.v.paused) c.v.pause(); }
    render(); requestAnimationFrame(loop);
  }
  resize(); new ResizeObserver(resize).observe(rib);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; p = goal(); last = performance.now(); requestAnimationFrame(loop); }
    else if (!e.isIntersecting) { on = false; cards.forEach(c => c.v && c.v.pause()); }
  }).observe(track);

  // etiqueta que sigue al cursor
  const tag = $('name');
  hits.addEventListener('pointermove', e => { const k = btns.indexOf(e.target.closest('button')); tag.style.opacity = k < 0 ? 0 : 1; if (k < 0) return; const r = rib.getBoundingClientRect(); tag.textContent = window.portfolio.ui.open; tag.style.transform = `translate(${e.clientX - r.left + 14}px,${e.clientY - r.top + 16}px)`; });
  hits.addEventListener('pointerleave', () => { tag.style.opacity = 0; });
}

if (matchMedia('(prefers-reduced-motion: reduce)').matches) flat();
else new IntersectionObserver((e, io) => { if (e.some(x => x.isIntersecting)) { io.disconnect(); start().catch(err => { console.warn('Cinta 3D no disponible:', err); btns.forEach(b => { b.hidden = false; b.style.cssText = ''; }); flat(); }); } }, { rootMargin: '150% 0px' }).observe(track);
