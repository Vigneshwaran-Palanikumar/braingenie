// The 3D studio every scene uses: lighting, camera, real photographs as panels, and objects in metal, stone and glass.
import * as THREE from '../vendor/three.module.min.js';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';
export { THREE, RoundedBoxGeometry };

export const C = { ink: '#101c1e', petrol: '#0d3b40', plum: '#101c1e', copper: '#c8643c', red: '#d2492a', steel: '#c9d0d1', ivory: '#f4f3ee', white: '#ffffff', stone: '#24383b', mist: '#dfe6e5', gold: '#d9a441' };
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const mats = new Map();
export const clay = (c, r = .62, m = 0) => { const k = c + r + m; if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m })); return mats.get(k); };
export const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, typeof m === 'string' ? clay(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p?.add(o); return o; };
export const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p?.add(g); return g; };
export const box = (w, h, d, m, p, x, y, z, r = .08) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, p, x, y, z);
const shared = new Map(), keep = (k, f) => { if (!shared.has(k)) shared.set(k, f()); return shared.get(k); };
export const ball = (r, m, p, x, y, z) => mesh(keep('b' + r, () => { const n = r < .1 ? 10 : r < .2 ? 14 : r < .35 ? 20 : 28; return new THREE.SphereGeometry(r, n, Math.round(n * .7)); }), m, p, x, y, z);
// join the parts of a model that never move on their own, so the graphics card has far less to do
export function bake(root, live = []) {
  const stay = new Set(live);
  const visit = g => {
    const sets = new Map(); [...g.children].forEach(o => { if (o.isMesh && !o.children.length && !stay.has(o)) { const k = o.material.uuid + o.castShadow; (sets.get(k) || sets.set(k, []).get(k)).push(o); } else visit(o); });
    sets.forEach(list => {
      if (list.length < 2) return; const pos = [], nor = [], idx = [], a = v3(), nm = new THREE.Matrix3();
      list.forEach(o => { o.updateMatrix(); nm.getNormalMatrix(o.matrix); const G = o.geometry, P = G.attributes.position, N = G.attributes.normal, at = pos.length / 3; for (let i = 0; i < P.count; i++) { a.fromBufferAttribute(P, i).applyMatrix4(o.matrix); pos.push(a.x, a.y, a.z); a.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor.push(a.x, a.y, a.z); } if (G.index) for (let i = 0; i < G.index.count; i++) idx.push(at + G.index.getX(i)); else for (let i = 0; i < P.count; i++) idx.push(at + i); g.remove(o); });
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); G.setIndex(idx); const o = mesh(G, list[0].material, g); o.castShadow = list[0].castShadow;
    });
  };
  visit(root); return root;
}
export const drum = (r1, r2, h, m, p, x, y, z) => mesh(new THREE.CylinderGeometry(r1, r2, h, Math.max(r1, r2) > 1 ? 56 : Math.max(r1, r2) > .2 ? 32 : 14), m, p, x, y, z);
export const pill = (r, l, m, p, x, y, z) => mesh(keep('p' + r + '_' + l, () => new THREE.CapsuleGeometry(r, l, 5, 14)), m, p, x, y, z);
export const lathe = (pts, m, p, x, y, z) => mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(a => new THREE.Vector2(...a))).getPoints(28), 36), m, p, x, y, z);
export const ease = t => t * t * (3 - 2 * t);
export const mix = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/* text on an object */
export function label(text, { bg = null, color = C.plum, w = 256, h = 256, size = 110 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const draw = () => { const x = c.getContext('2d'); x.clearRect(0, 0, w, h); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, w, h); } x.fillStyle = color; x.font = `800 ${size}px "Schibsted Grotesk", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; const l = String(text).split('\n'); l.forEach((s, i) => x.fillText(s, w / 2, h / 2 + (i - (l.length - 1) / 2) * size * .95 + size * .07)); t.needsUpdate = true; };
  draw(); document.fonts?.load('800 40px "Schibsted Grotesk"').then(draw);
  return new THREE.MeshStandardMaterial({ map: t, roughness: .7, transparent: !bg });
}

/* ---------- stage ---------- */
// size: [width, height] of the subject. zone(w,h): which part of the canvas it should fill, as fractions {x,y,w,h}.
export function stage(canvas, { size = [6, 4], look = [0, 1.2, 0], dir = [0, .35, 1], fov = 28, zone, sway = .35, drag = false, reach = 7 } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.02;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, .1, 200), root = group(S);
  // soft studio light, so metal and stone read clearly
  const env = new THREE.Scene(), pm = new THREE.PMREMGenerator(R);
  env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ color: '#a9b5b6', side: THREE.BackSide })));
  // softboxes and dark cards: this is what makes metal read as metal
  [[0, 14, 2, 16, 10, '#ffffff', 5], [-13, 3, 6, 4, 16, '#ffffff', 6], [13, 5, 3, 3, 14, '#e9f6ff', 5], [4, 2, 14, 2, 9, '#ffffff', 3], [-5, 1, 14, 5, 12, '#0c1416', 1], [9, -2, -10, 12, 12, '#142022', 1], [0, -12, 0, 24, 24, '#9aa5a6', 1]].forEach(([x, y, z, w, h, c, i]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); env.add(p); });
  S.environment = pm.fromScene(env, .04).texture; S.environmentIntensity = 1.15; pm.dispose();
  S.add(new THREE.HemisphereLight('#ffffff', '#cfd9d9', .5));
  const sun = new THREE.DirectionalLight('#ffffff', 1.7); sun.position.set(-5, 11, 7); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.radius = 4; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 }); S.add(sun, sun.target);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ color: '#0d3b40', opacity: .16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);

  const st = { S, root, cam, sun, floor, R, canvas, look: v3(...look), dir: v3(...dir).normalize(), size, spin: 0, time: 0, w: 1, h: 1 };
  const ticks = new Set(), picks = [], jobs = new Set(), tags = new Set();
  st.tick = f => { ticks.add(f); return f; };
  st.pick = (o, f) => { picks.push({ o, f }); };
  // tween helper: await st.play(ms, t => ...)
  st.play = (ms, f) => new Promise(done => { if (calm) { f(1); return done(); } let t0 = 0; const j = now => { t0 ||= now; const t = Math.min(1, (now - t0) / ms); f(t); if (t === 1) { jobs.delete(j); done(); } }; jobs.add(j); });
  st.wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  // keep an html element over a 3D object
  st.tag = (el, o, up = 0) => { const t = { el, o, up }; tags.add(t); return t; };
  const eye = v3(), at = st.look.clone(), aim = v3(), p2 = new THREE.Vector2(9, 9), mouse = new THREE.Vector2(), ray = new THREE.Raycaster(), tmp = v3();
  st.mouse = mouse;
  const place = k => {
    const z = zone ? zone(st.w, st.h) : { x: 0, y: 0, w: 1, h: 1 }, tan = 2 * Math.tan(fov * Math.PI / 360), a = st.w / st.h;
    const d = Math.max(st.size[1] / (z.h * tan), st.size[0] / (z.w * a * tan));
    at.lerp(st.look, k); aim.copy(st.dir).applyAxisAngle(UP, mouse.x * sway * -.5).multiplyScalar(d).add(at); aim.y = Math.max(.3, aim.y - mouse.y * sway * d * .06);
    eye.lerp(aim, k); cam.position.copy(eye); cam.lookAt(at);
    cam.setViewOffset(st.w, st.h, -(z.x + z.w / 2 - .5) * st.w, -(z.y + z.h / 2 - .5) * st.h, st.w, st.h);
  };
  const UP = v3(0, 1, 0); let q = 1, slow = 0, seen = 0, skip = false; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
  const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; st.w = w; st.h = h; R.setPixelRatio(Math.min(devicePixelRatio, 1.5) * q); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); place(1); };
  new ResizeObserver(resize).observe(canvas); resize();
  const host = canvas.parentElement; let down = null, vel = 0, moved = 0, hot = null;
  const find = e => { const r = canvas.getBoundingClientRect(); p2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(p2, cam); const hits = ray.intersectObjects(picks.map(p => p.o), true); if (!hits.length) return null; let o = hits[0].object; while (o) { const p = picks.find(p => p.o === o); if (p) return p; o = o.parent; } return null; };
  host.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); if (down != null) { const dx = e.clientX - down; moved += Math.abs(dx); if (drag) { vel = dx * .006; st.spin += vel; } down = e.clientX; } else if (e.pointerType === 'mouse') { hot = e.target === canvas ? find(e) : null; canvas.style.cursor = hot ? 'pointer' : drag ? 'grab' : ''; } });
  canvas.addEventListener('pointerdown', e => { down = e.clientX; moved = 0; });
  addEventListener('pointerup', () => { down = null; });
  canvas.addEventListener('click', e => { if (moved > 8) return; const p = find(e); p ? p.f(e) : st.onmiss?.(e); });
  let on = false, last = 0;
  new IntersectionObserver(e => { on = e.at(-1).isIntersecting; }, { rootMargin: '80px' }).observe(canvas);
  R.setAnimationLoop(now => {
    if (!on) return;
    const gap = now - last, dt = Math.min(.1, gap / 1000); last = now;
    // if this computer struggles, draw fewer pixels rather than fewer frames
    if (gap < 150 && ++seen > 20) { slow = slow * .92 + gap * .08; if (slow > 30 && q > .55) { q *= .8; slow = 16; seen = 0; resize(); } }
    skip = !skip; if (q === 1 || skip) R.shadowMap.needsUpdate = true; if (!calm) st.time += dt;
    jobs.forEach(j => j(now)); ticks.forEach(f => f(st.time, dt, hot?.o));
    if (drag) { if (down == null) { vel *= .95; st.spin += vel; } root.rotation.y = st.spin; }
    place(calm ? 1 : 1 - Math.pow(.002, dt)); R.render(S, cam);
    tags.forEach(t => { t.o.getWorldPosition(tmp); tmp.y += t.up; tmp.project(cam); t.el.style.transform = `translate(-50%,-100%) translate(${clamp((tmp.x + 1) / 2 * st.w, t.el.offsetWidth / 2 + 8, st.w - t.el.offsetWidth / 2 - 8).toFixed(1)}px,${((1 - tmp.y) / 2 * st.h).toFixed(1)}px)`; });
  });
  return st;
}
// two layouts used by most page heroes: scene on the right on wide screens, below the words on phones
export const heroZone = (w, h) => w > 900 ? { x: .46, y: .04, w: .56, h: .92 } : { x: .02, y: .02, w: .96, h: .96 };


/* ---------- materials ---------- */
const metal = (color, roughness, side = THREE.FrontSide) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 1, side });
export const M = {
  steel: metal('#eef2f2', .2), copper: metal('#dd8458', .22), gold: metal('#dcae58', .22), dark: metal('#4f6a6f', .28),
  stone: new THREE.MeshPhysicalMaterial({ color: '#1b3236', roughness: .42, clearcoat: .5, clearcoatRoughness: .3 }), ivory: new THREE.MeshPhysicalMaterial({ color: '#f2f2ee', roughness: .4, clearcoat: .4 }),
  petrol: new THREE.MeshPhysicalMaterial({ color: '#0f4a50', roughness: .35, clearcoat: .6 }), red: new THREE.MeshPhysicalMaterial({ color: '#d2492a', roughness: .4, clearcoat: .5 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#d8eeee', roughness: .05, metalness: 0, transparent: true, opacity: .28, clearcoat: 1, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false })
};
M.steel2 = metal('#eef2f2', .2, THREE.DoubleSide); M.copper2 = metal('#dd8458', .22, THREE.DoubleSide); M.dark2 = metal('#4f6a6f', .28, THREE.DoubleSide);

/* ---------- pictures in space ---------- */
export const PICS = [['training-room.jpg', .1, .3, .9, .68], ['gameshop-mumbai.jpg', .1, .16, .8, .76], ['team-group.jpg', 0, .2, 1, .8], ['womens-day-kryptos.jpg', 0, .1, 1, .9], ['team-outdoor.jpg', .02, .08, .96, .85], ['gameshop-bangalore.jpg', 0, .33, 1, .56], ['rakshabandhan-lt.jpg', .06, .12, .88, .88], ['training-room.jpg', .28, .25, .6, .5], ['gameshop-mumbai.jpg', .3, .3, .5, .55], ['team-group.jpg', .4, .4, .6, .55]];
const rounded = (x, W, H, r) => { x.beginPath(); x.roundRect(0, 0, W, H, r); x.clip(); };
export function panel(w, h, parent, paint, bend = 0) {
  const c = document.createElement('canvas'); c.width = 900; c.height = Math.round(900 * h / w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const g = new THREE.PlaneGeometry(w, h, bend ? 24 : 1, 1); if (bend) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i) / bend; p.setX(i, Math.sin(a) * bend); p.setZ(i, Math.cos(a) * bend - bend); } g.computeVertexNormals(); }
  const o = group(parent), opt = { map: t, alphaToCoverage: true, alphaTest: .02, toneMapped: false };
  o.front = mesh(g, new THREE.MeshBasicMaterial(opt), o); o.back = mesh(g, new THREE.MeshBasicMaterial({ ...opt, transparent: true, opacity: .34, alphaToCoverage: false, depthWrite: false, side: THREE.BackSide }), o); o.front.receiveShadow = o.back.receiveShadow = false; o.back.castShadow = false;
  o.redraw = () => { const x = c.getContext('2d'); x.save(); x.clearRect(0, 0, c.width, c.height); rounded(x, c.width, c.height, 14); paint(x, c.width, c.height); x.restore(); t.needsUpdate = true; }; o.redraw(); return o;
}
const loaded = new Map(); const load = src => { if (!loaded.has(src)) loaded.set(src, new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'assets/img/' + src; })); return loaded.get(src); };
export function photo(k, w, h, parent, bend = 0) {
  const [src, cx, cy, cw, ch] = PICS[k % PICS.length]; let im = null;
  const o = panel(w, h, parent, (x, W, H) => { x.fillStyle = '#cbd5d4'; x.fillRect(0, 0, W, H); if (!im) return; let sw = im.width * cw, sh = im.height * ch, sx = im.width * cx, sy = im.height * cy; const want = W / H; if (sw / sh > want) { const n = sh * want; sx += (sw - n) / 2; sw = n; } else { const n = sw / want; sy += (sh - n) * .4; sh = n; } x.filter = 'saturate(.86) contrast(1.04)'; x.drawImage(im, sx, sy, sw, sh, 0, 0, W, H); }, bend);
  load(src).then(i => { im = i; o.redraw(); }); return o;
}

/* ---------- objects ---------- */
export function band(r, w, t, m, parent) {
  const g = group(parent), n = 120; mesh(new THREE.CylinderGeometry(r + t, r + t, w, n, 1, true), m, g); mesh(new THREE.CylinderGeometry(r, r, w, n, 1, true), m, g);
  [-1, 1].forEach(s => { const c = mesh(new THREE.RingGeometry(r, r + t, n), m, g, 0, s * w / 2, 0); c.rotation.x = -s * Math.PI / 2; }); return bake(g);
}
// TRIAD: three rings (organisation, function, individual) around one core
export function triad(parent, s = 1) {
  const g = group(parent); g.scale.setScalar(s); const mats = [M.steel2, M.dark2, M.copper2], hold = [];
  let p = g; [1.5, 1.16, .82].forEach((r, i) => { const h = group(p); band(r, .24 - i * .03, .06, mats[i], h).rotation.x = Math.PI / 2; const ax = i % 2 ? [0, 1, 0] : [1, 0, 0]; [-1, 1].forEach(q => { const d = drum(.045, .045, .3, M.copper, h, ax[0] * q * (r - .1), ax[1] * q * (r - .1), 0); if (ax[0]) d.rotation.z = Math.PI / 2; }); hold.push(h); p = h; });
  const core = mesh(new THREE.SphereGeometry(.42, 48, 36), M.copper, g); let boost = 0;
  return { g, core, hold, spin(n = 5) { boost = n; }, update(t, dt) { boost *= Math.pow(.35, dt); const v = dt * (1 + boost); hold[0].rotation.y += v * .28; hold[1].rotation.x += v * .5; hold[2].rotation.y -= v * .74; } };
}
const turned = (pts, m, parent) => lathe(pts, m, parent);
export function pawn(parent, m = M.steel, s = 1) { const g = group(parent); turned([[0, 0], [.5, 0], [.52, .08], [.46, .16], [.42, .2], [.3, .32], [.2, .62], [.17, .86], [.29, .92], [.29, .97], [.16, 1.02], [0, 1.03]], m, g); mesh(new THREE.SphereGeometry(.27, 36, 28), m, g, 0, 1.22, 0); g.scale.setScalar(s); return bake(g); }
export function king(parent, m = M.copper, s = 1) { const g = group(parent); turned([[0, 0], [.58, 0], [.6, .1], [.52, .2], [.46, .24], [.32, .42], [.22, .9], [.19, 1.4], [.36, 1.48], [.36, 1.55], [.2, 1.62], [.24, 1.75], [.38, 2.05], [.34, 2.12], [.1, 2.2], [0, 2.22]], m, g); box(.1, .34, .1, m, g, 0, 2.38, 0, .02); box(.28, .1, .1, m, g, 0, 2.4, 0, .02); g.scale.setScalar(s); return bake(g); }

export const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
const NRM = { 1: [0, 1, 0], 6: [0, -1, 0], 3: [1, 0, 0], 4: [-1, 0, 0], 2: [0, 0, 1], 5: [0, 0, -1] };
export function die(parent, s = .9, col = M.stone, pip = M.copper) {
  const d = group(parent); box(s, s, s, col, d, 0, 0, 0, s * .18); const pg = new THREE.CircleGeometry(s * .092, 24), Z = v3(0, 0, 1);
  for (const f in NRM) { const q = new THREE.Quaternion().setFromUnitVectors(Z, v3(...NRM[f])); PIPS[f].forEach(([a, b]) => { const p = mesh(pg, pip, d); p.castShadow = false; p.quaternion.copy(q); p.position.set(a * s * .25, b * s * .25, s * .502).applyQuaternion(q); }); }
  return bake(d);
}
export const settle = v => new THREE.Quaternion().setFromAxisAngle(v3(0, 1, 0), .3 + Math.random() * .5).multiply(new THREE.Quaternion().setFromUnitVectors(v3(...NRM[v]), v3(0, 1, 0)));
export function trophy(parent, s = 1) {
  const g = group(parent), m = new THREE.MeshStandardMaterial({ color: '#dcae58', roughness: .2, metalness: 1, side: THREE.DoubleSide });
  drum(.46, .52, .24, M.stone, g, 0, .12, 0); lathe([[0, .24], [.34, .24], [.3, .32], [.12, .48], [.09, .74], [.2, .88], [.44, 1.06], [.57, 1.4], [.62, 1.9], [.57, 1.9], [.5, 1.4], [0, 1.1]], m, g);
  [-1, 1].forEach(q => mesh(new THREE.TorusGeometry(.26, .04, 14, 40), m, g, q * .62, 1.5, 0)); g.scale.setScalar(s); return bake(g);
}
