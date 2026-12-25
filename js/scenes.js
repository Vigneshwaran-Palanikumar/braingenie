// Every 3D scene on the site. Photographs come from assets/img (see PICS in studio.js).
import { THREE, C, M, calm, v3, mesh, group, box, ball, drum, ease, mix, clamp, label, stage, heroZone, panel, photo, triad, band, pawn, king, die, trophy, bake } from './studio.js';
const TAU = Math.PI * 2, narrow = w => w <= 900, near = (a, b, r, dt) => mix(a, b, calm ? 1 : 1 - Math.pow(r, dt));

// Home: two rings of workshop photographs turning around the TRIAD
export function gallery(canvas) {
  const st = stage(canvas, { size: [7.4, 6.9], look: [0, -.1, 0], dir: [0, .1, 1], sway: .5, drag: true, reach: 9, zone: (w, h) => narrow(w) ? { x: -.12, y: .02, w: 1.24, h: .96 } : { x: .42, y: .03, w: .64, h: .94 } }), S = st.S; st.floor.position.y = -3.4;
  const T = triad(S, 1.02), rows = [[1.95, 0, 1], [-1.95, 5, -1]].map(([y, k, d]) => { const g = group(st.root, 0, y, 0), n = 6; for (let i = 0; i < n; i++) { const a = i / n * TAU, h = group(g); h.rotation.y = a; const p = photo(k ? [6, 7, 8, 9, 4, 3][i] : i, 2.5, 1.62, h, 3.1); p.position.z = 3.1; p.userData.a = a; } return { g, d }; });
  let open = 0; st.play(1900, t => { open = 1 - (1 - t) ** 4; });
  st.tick((t, dt) => { T.update(t, dt); T.g.rotation.set(st.mouse.y * -.12, st.mouse.x * .25, .12); rows.forEach(({ g, d }, i) => { g.rotation.y += dt * .1 * d; g.scale.setScalar(.6 + open * .4); g.position.y = (i ? -1.95 : 1.95) * (.35 + open * .65); g.rotation.z = d * .05; }); });
  st.pick(T.g, () => T.spin(9)); return { spin: () => T.spin(6) };
}

// Services: the camera travels past four stations
export function tour(canvas) {
  const D = 10, st = stage(canvas, { size: [6.4, 5], look: [0, 1.75, 0], dir: [-.1, .2, 1], reach: 10, zone: (w, h) => narrow(w) ? { x: .02, y: .02, w: .96, h: .96 } : { x: .44, y: .06, w: .56, h: .88 } }), S = st.S, up = [], P = [];
  const at = i => { const g = group(S, i * D, 0, 0); P.push(g); return g; }, base = (g, r = 2.3) => { drum(r, r, .14, M.ivory, g, 0, .07, 0); };
  { const g = at(0); base(g); const T = triad(g, 1.12); T.g.position.y = 2.15; up.push((t, dt) => T.update(t, dt)); st.pick(T.g, () => T.spin(9)); }
  { const g = at(1); [[0, 0, 2.2, .4, 3.2, 2.1], [6, -1.9, 1, 1.3, 2, 1.25], [3, 1.9, 3.35, -.5, 2, 1.35], [8, 1.75, .95, 1.5, 1.7, 1.2]].forEach(([k, x, y, z, w, h], i) => { const p = photo(k, w, h, g); p.position.set(x, y, z); up.push(t => { p.position.y = y + Math.sin(t * .7 + i * 1.7) * .07; p.rotation.y = Math.sin(t * .4 + i) * .09 + (i % 2 ? .1 : -.06); }); }); }
  { const g = at(2); base(g); king(g, M.copper, 1.22).position.set(.85, .14, -.1); const w = pawn(g, M.steel, 1.12); w.position.set(-.85, .14, .35); const r = band(1.75, .05, .03, M.steel2, g); r.position.y = 1.9; const r2 = band(2.05, .05, .03, M.copper2, g); r2.position.y = 1.9; up.push(t => { r.rotation.set(1.25 + Math.sin(t * .5) * .12, 0, t * .25); r2.rotation.set(1.4, t * .1, -t * .18); }); }
  { const g = at(3), R = group(g, 0, 1.9, 0); for (let i = 0; i < 7; i++) { const h = group(R); h.rotation.y = i / 7 * TAU; const p = photo([6, 4, 3, 1, 5, 2, 0][i], 1.75, 1.18, h, 2); p.position.set(0, i % 2 ? .7 : -.7, 2); } base(g, 1.5); drum(.62, .66, .5, M.stone, g, 0, .39, 0); const c = trophy(g, 1.3); c.position.y = .64; up.push((t, dt) => { R.rotation.y += dt * .22; c.rotation.y -= dt * .3; }); }
  let goal = 0, x = 0;
  st.tick((t, dt) => { x = near(x, goal * D, .02, dt); st.look.x = x; st.sun.position.x = x - 5; st.sun.target.position.x = x; P.forEach((g, i) => { const s = Math.max(.001, ease(clamp((i * D - x + 7.5) / 3))); g.scale.setScalar(s); g.visible = Math.abs(i * D - x) < 14; }); up.forEach(f => f(t, dt)); });
  return { at(p) { goal = clamp(p, 0, 3); } };
}

// Genie90: ninety plates, one a day
export function tower(canvas) {
  const st = stage(canvas, { size: [5.4, 5.2], look: [0, 2.25, 0], dir: [0, .3, 1], sway: .5 }), S = st.S, n = 90, o = new THREE.Object3D(), col = new THREE.Color(), tone = ['#7c9da0', '#0f4a50', '#d2492a', '#d9a441'], I = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .034, .5), new THREE.MeshPhysicalMaterial({ roughness: .35, metalness: .35, clearcoat: .5 }), n);
  I.castShadow = I.receiveShadow = true; const rig = group(S, 0, .3, 0); rig.add(I); drum(1.5, 1.55, .16, M.ivory, S, 0, .08, 0); drum(.09, .09, 4.5, M.steel, rig, 0, 2.15, 0);
  const pics = [[3, 1, .8], [0, -1, 1.7], [7, 1, 2.75], [4, -1, 3.8]].map(([k, s, y]) => { const p = photo(k, 1.35, .92, S); p.userData = { s, y, v: 0 }; return p; });
  let day = 1, d = 1; const stageOf = i => i < 7 ? 0 : i < 30 ? 1 : i < 75 ? 2 : 3;
  for (let i = 0; i < n; i++) I.setColorAt(i, col.set('#fff'));
  st.tick((t, dt) => { d = near(d, day, .01, dt); for (let i = 0; i < n; i++) { const on = clamp(d - i), now = clamp(1 - Math.abs(d - 1 - i) / 1.6), L = 1.15 + on * 1.05 + now * .7; o.position.set(0, i * .047, 0); o.rotation.y = i * .118; o.scale.set(L, 1, 1 + now * .15); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, col.set('#dfe6e5').lerp(new THREE.Color(tone[stageOf(i)]), on)); } I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = true; rig.rotation.y = t * .1;
    const k = stageOf(day - 1); pics.forEach((p, i) => { const u = p.userData; u.v = near(u.v, i === k ? 1 : 0, .02, dt); p.position.set(u.s * (2.6 - u.v * .85), u.y + Math.sin(t * .8) * .05, 1.15); p.rotation.y = -u.s * (.9 - u.v * .7); p.scale.setScalar(Math.max(.001, u.v)); }); });
  return { day(v) { day = v; } };
}

// Simulations hero: game pieces and photographs, weightless
export function pieces(canvas) {
  const st = stage(canvas, { size: [7, 5.6], look: [0, 0, 0], dir: [0, .1, 1], zone: heroZone, sway: .6 }), S = st.S, L = []; st.floor.position.y = -3.1;
  const add = (o, x, y, z, r = [0, 0, 0], v = .15) => { const h = group(S, x, y, z); h.add(o); o.rotation.set(...r); L.push({ h, o, p: v3(x, y, z), v, k: 0, s: L.length * 1.9, off: v3() }); st.pick(h, () => { L.find(q => q.h === h).k = 9; }); return o; };
  const c = (o, y) => { const g = group(null); o.position.y = -y; g.add(o); return g; };
  add(photo(0, 2.7, 1.8), -.3, .75, -1.2, [0, .16, 0], 0); add(photo(8, 1.8, 1.25), 2.5, -1.35, -.9, [0, -.3, 0], 0); add(photo(3, 1.9, 1.3), -2.5, -1.3, -1.5, [0, .3, 0], 0); add(photo(2, 1.7, 1.15), 2.45, 1.75, -1.7, [0, -.25, 0], 0);
  add(die(null, 1.25), -1.05, -.95, 1.1, [.5, .6, .2]); add(c(king(null, M.copper, .95), 1.1), 1.25, .15, .9, [.25, 0, -.35]); add(c(pawn(null, M.steel, .95), .7), -2.3, .75, .5, [.2, 0, .4]); add(band(.62, .22, .1, M.steel2), .45, -1.85, .6, [1, .3, 0], .4); add(band(.42, .16, .08, M.copper2), -.9, 2.15, .3, [.6, .5, 0], .5); add(die(null, .62, M.ivory, M.red), 2.65, .45, 1, [.3, .9, .4], .3); add(c(pawn(null, M.petrol, .6), .4), 1, 2.1, .4, [-.3, 0, -.6], .3); add(ball(.3, M.gold), -1.9, -2.1, .8, [0, 0, 0], 0);
  const m = v3(); st.tick((t, dt) => { m.set(st.mouse.x * 4 - 1.2, st.mouse.y * 2.8, 0); L.forEach(q => { q.k *= Math.pow(.25, dt); const d = q.p.clone().sub(m); d.z = 0; const f = clamp(1.4 - d.length()) * .7; q.off.lerp(d.normalize().multiplyScalar(f), Math.min(1, dt * 3)); q.h.position.copy(q.p).add(q.off); q.h.position.y += Math.sin(t * .6 + q.s) * .12; q.h.rotation.y += dt * (q.v + q.k); if (!q.v) q.h.rotation.y = Math.sin(t * .4 + q.s) * .1; }); });
  return { stir() { L.forEach(q => { if (q.v) q.k = 5 + Math.random() * 6; }); } };
}

// Pressure Cooker: a pressure gauge
export function gauge(canvas) {
  const st = stage(canvas, { size: [4.7, 4.5], look: [0, 2, 0], dir: [-.22, .16, 1], sway: .5 }), S = st.S, g = group(S, 0, 2.1, 0); const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const A = v => (-225 + v * 270) * Math.PI / 180, draw = () => { x.fillStyle = '#fbfcfb'; x.fillRect(0, 0, 1024, 1024); x.lineWidth = 34; [[0, .45, '#0f4a50'], [.45, .72, '#d9a441'], [.72, 1, '#d2492a']].forEach(([a, b, k]) => { x.strokeStyle = k; x.beginPath(); x.arc(512, 512, 410, A(a) + .012, A(b) - .012); x.stroke(); }); for (let i = 0; i <= 50; i++) { const a = A(i / 50), big = i % 5 === 0, r = big ? 318 : 346; x.strokeStyle = '#101c1e'; x.lineWidth = big ? 8 : 3; x.beginPath(); x.moveTo(512 + Math.cos(a) * r, 512 + Math.sin(a) * r); x.lineTo(512 + Math.cos(a) * 376, 512 + Math.sin(a) * 376); x.stroke(); } x.fillStyle = '#101c1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 52px "Schibsted Grotesk", sans-serif'; for (let i = 0; i <= 10; i += 2) { const a = A(i / 10); x.fillText(i * 10, 512 + Math.cos(a) * 258, 512 + Math.sin(a) * 258); } x.font = '500 40px "Schibsted Grotesk", sans-serif'; x.fillText('Customer pressure', 512, 628); tx.needsUpdate = true; }; draw(); document.fonts?.load('600 40px "Schibsted Grotesk"').then(draw);
  const body = drum(1.72, 1.72, .5, M.dark, g, 0, 0, -.28); body.rotation.x = Math.PI / 2; const f = mesh(new THREE.CircleGeometry(1.62, 80), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), g, 0, 0, .0); f.castShadow = false; const bz = band(1.6, .24, .16, M.dark2, g); bz.rotation.x = Math.PI / 2; bz.position.z = .03; const lens = mesh(new THREE.CircleGeometry(1.6, 64), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .03, transparent: true, opacity: .07, depthWrite: false }), g, 0, 0, .13); lens.castShadow = false;
  const N = group(g, 0, 0, .07); box(1.3, .07, .03, M.red, N, .45, 0, 0, .012); const hub = drum(.13, .13, .08, M.steel, N); hub.rotation.x = Math.PI / 2; const stem = drum(.24, .3, .7, M.copper, S, 0, .32, -.25); drum(.95, 1, .12, M.stone, S, 0, .06, -.2);
  let h = .1, k = .1; st.tick((t, dt) => { k = near(k, h, .02, dt); const j = Math.max(0, k - .6) * .02; N.rotation.z = -A(k + Math.sin(t * 47) * j); g.position.x = Math.sin(t * 61) * j * .8; g.rotation.z = Math.sin(t * 43) * j * .5; });
  return { heat(v) { h = clamp(v); }, win() { h = .03; }, boom() { h = 1; } };
}

// Silo Breaker: nine departments. Walls come down and links appear
export function blocks(canvas, { tap, names }) {
  const st = stage(canvas, { size: [8.7, 6.2], look: [0, .3, 0], dir: [.55, 1.05, 1], sway: .3 }), S = st.S, B = [], links = []; box(5.9, .16, 5.9, M.ivory, S, 0, -.08, 0, .04);
  names.forEach((n, i) => { const g = group(S, (i % 3 - 1) * 1.85, 0, (Math.floor(i / 3) - 1) * 1.85), m = new THREE.MeshPhysicalMaterial({ color: '#1b3236', roughness: .4, clearcoat: .5 }), b = box(1.3, 1, 1.3, m, g, 0, .5, 0, .03), t = mesh(new THREE.PlaneGeometry(1.24, .4), label(n, { w: 420, h: 136, size: 84, color: '#ffffff' }), g); t.rotation.x = -Math.PI / 2; t.castShadow = false; B.push({ g, b, m, t, k: 1, open: false }); st.pick(g, () => tap(i)); });
  for (let i = 0; i < 9; i++) [[i % 3 < 2, i + 1, 1], [i < 6, i + 3, 0]].forEach(([ok, j, h]) => { if (!ok) return; const a = B[i].g.position, b = B[j].g.position, l = box(h ? 1.85 : .16, .1, h ? .16 : 1.85, M.copper, S, (a.x + b.x) / 2, .16, (a.z + b.z) / 2, .02); links.push({ l, i, j, h, k: 0 }); });
  const A = new THREE.Color('#1b3236'), Z = new THREE.Color('#c8643c'); st.tick((t, dt, hot) => { B.forEach(q => { q.k = near(q.k, q.open ? 0 : 1, .01, dt); const h = .34 + q.k * 1.25; q.b.scale.y = h; q.b.position.y = h / 2; q.t.position.y = h + .012; q.m.color.copy(A).lerp(Z, 1 - q.k); q.m.metalness = (1 - q.k) * .75; q.g.position.y = near(q.g.position.y, hot === q.g ? .1 : 0, .001, dt); }); links.forEach(q => { q.k = near(q.k, B[q.i].open && B[q.j].open ? 1 : 0, .02, dt); q.l.scale.set(q.h ? Math.max(.001, q.k) : 1, 1, q.h ? 1 : Math.max(.001, q.k)); q.l.visible = q.k > .02; }); });
  return { set(o) { B.forEach((q, i) => { q.open = o[i]; }); } };
}

// Leadership style: four columns that rise with your answers
export function columns(canvas) {
  const st = stage(canvas, { size: [6, 4.8], look: [0, 1.65, 0], dir: [-.3, .32, 1], sway: .4 }), S = st.S, K = ['coach', 'driver', 'connector', 'builder'], N = ['Coach', 'Driver', 'Connector', 'Builder'], n = [0, 0, 0, 0]; let win = -1; box(6, .14, 1.9, M.ivory, S, 0, -.07, 0, .03);
  const B = K.map((k, i) => { const m = new THREE.MeshStandardMaterial({ color: '#d3d9da', metalness: 1, roughness: .28 }), b = drum(.52, .52, 1, m, S, -2.1 + i * 1.4, .5, 0), t = mesh(new THREE.PlaneGeometry(1.3, .36), label(N[i], { w: 480, h: 133, size: 78 }), S, -2.1 + i * 1.4, .005, .78); t.rotation.x = -Math.PI / 2; t.castShadow = false; return { b, m, h: .4 }; }), a = new THREE.Color('#d3d9da'), z = new THREE.Color('#d0744a');
  st.tick((t, dt) => B.forEach((q, i) => { q.h = near(q.h, .4 + n[i] * .5, .02, dt); q.b.scale.y = q.h; q.b.position.y = q.h / 2; q.m.color.lerp(win === i ? z : a, Math.min(1, dt * 4)); }));
  return { vote(k) { n[K.indexOf(k)]++; }, win(k) { win = K.indexOf(k); }, reset() { n.fill(0); win = -1; } };
}

// Knowledge check: a machined dial
export function dial(canvas, topics, onspin) {
  const st = stage(canvas, { size: [4.7, 4.9], look: [0, 2.1, 0], dir: [-.2, .14, 1], sway: .5 }), S = st.S, W = group(S, 0, 2.2, 0), n = topics.length, cols = ['#0f4a50', '#e8eeed', '#1d666c', '#ffffff', '#0b3337'], ink = ['#fff', '#101c1e', '#fff', '#101c1e', '#fff'];
  const F = document.createElement('canvas'); F.width = F.height = 1024; const x = F.getContext('2d'), tx = new THREE.CanvasTexture(F); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const draw = () => { topics.forEach((t, i) => { const a = i / n * TAU, b = (i + 1) / n * TAU; x.beginPath(); x.moveTo(512, 512); x.arc(512, 512, 512, a, b); x.fillStyle = cols[i % 5]; x.fill(); x.save(); x.translate(512, 512); x.rotate((a + b) / 2); x.fillStyle = ink[i % 5]; x.font = '600 50px "Schibsted Grotesk", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const w = t.split(' '), m = Math.ceil(w.length / 2); [w.slice(0, m).join(' '), w.slice(m).join(' ')].filter(Boolean).forEach((l, k, q) => x.fillText(l, 322, (k - (q.length - 1) / 2) * 56)); x.restore(); }); tx.needsUpdate = true; }; draw(); document.fonts?.load('600 40px "Schibsted Grotesk"').then(draw);
  drum(1.8, 1.8, .24, M.dark, W, 0, 0, -.13).rotation.x = Math.PI / 2; const face = mesh(new THREE.CircleGeometry(1.7, 80), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }), W); face.castShadow = false; const r = band(1.68, .2, .13, M.dark2, W); r.rotation.x = Math.PI / 2; drum(.3, .34, .26, M.copper, W, 0, 0, .06).rotation.x = Math.PI / 2; box(.3, 2.2, .24, M.stone, S, 0, 1.1, -.45, .02); drum(1, 1.05, .12, M.stone, S, 0, .06, -.3); const pin = mesh(new THREE.ConeGeometry(.12, .36, 4), M.red, S, 0, 4.06, .14); pin.rotation.x = Math.PI; let busy = false;
  const spin = async () => { if (busy) return; busy = true; onspin(null); const a = W.rotation.z, z = a + TAU * (2 + Math.random()) + Math.random() * TAU; await st.play(2600, t => { W.rotation.z = mix(a, z, 1 - (1 - t) ** 4); }); busy = false; const q = ((Math.PI / 2 - W.rotation.z) % TAU + TAU) % TAU; onspin(Math.floor((TAU - q) % TAU / TAU * n)); };
  st.pick(W, spin); return { spin };
}

// A carousel of panels: client results, or articles
export function carousel(canvas, items, open) {
  const n = items.length, R = Math.max(3.4, n * .43), st = stage(canvas, { size: [6.6, 4.4], look: [0, 0, R - 1.2], dir: [0, .1, 1], sway: .3, drag: true, zone: (w, h) => narrow(w) ? { x: -.05, y: .04, w: 1.1, h: .92 } : { x: 0, y: .05, w: 1, h: .9 } }), tones = [['#0d3b40', '#fff'], ['#ffffff', '#101c1e'], ['#d2492a', '#fff']]; st.floor.position.y = -2;
  const wrap = (x, t, X, Y, W, lh) => { let l = ''; t.split(' ').forEach(w => { if (x.measureText(l + w).width > W && l) { x.fillText(l.trim(), X, Y); Y += lh; l = ''; } l += w + ' '; }); x.fillText(l.trim(), X, Y); return Y + lh; };
  items.forEach((it, i) => { const h = group(st.root); h.rotation.y = i / n * TAU; let P; if (it.pic != null) P = photo(it.pic, 2.3, 3, h, 6); else { const [bg, fg] = tones[i % 3]; P = panel(2.3, 3, h, (x, W, H) => { x.fillStyle = bg; x.fillRect(0, 0, W, H); if (bg === '#ffffff') { x.strokeStyle = '#c4cfce'; x.lineWidth = 6; x.strokeRect(0, 0, W, H); } x.fillStyle = fg; x.textBaseline = 'alphabetic'; x.font = `600 ${it.big.length > 5 ? 170 : 270}px "Schibsted Grotesk", sans-serif`; x.fillText(it.big, 60, 330); x.font = '500 62px "Schibsted Grotesk", sans-serif'; wrap(x, it.line, 64, 450, W - 130, 76); x.font = '600 52px "Schibsted Grotesk", sans-serif'; const k = it.foot.length > 26; wrap(x, it.foot, 64, H - (k ? 130 : 74), W - 130, 60); }, 6); document.fonts?.load('600 40px "Schibsted Grotesk"').then(P.redraw); } P.position.z = R; if (it.id != null) st.pick(P, () => open(it.id)); });
  st.tick((t, dt, hot) => { st.spin += dt * (hot ? .01 : .07); st.root.children.forEach((h, i) => { h.children[0].position.y = Math.sin(t * .6 + i * 1.4) * .06; h.children[0].position.z = near(h.children[0].position.z, R + (hot === h.children[0] ? .35 : 0), .01, dt); }); });
}

// About: photographs hung in depth. Tap one to bring it forward
export function wall(canvas) {
  const slim = innerWidth <= 700, st = stage(canvas, { size: slim ? [5.3, 8.6] : [10.6, 4.9], look: [0, 0, 0], dir: [0, .02, 1], sway: slim ? .3 : 1.1 }), L = slim ? [[0, 0, 2.75, 0, 3.7, 2.1], [1, -1.3, .75, -.3, 2.5, 1.6], [2, 1.35, .85, .1, 2.4, 1.6], [3, -1.3, -1.05, .1, 2.4, 1.6], [4, 1.35, -.95, -.3, 2.5, 1.7], [5, 0, -2.9, 0, 3.7, 1.9]] : [[0, -2.9, .85, -.6, 2.9, 1.95], [1, .35, 1.05, -1.6, 3.1, 1.75], [2, 3.3, .75, -.2, 2.6, 1.8], [3, -3.6, -1.35, .3, 2.2, 1.5], [4, -.95, -1.15, .5, 2.5, 1.75], [5, 1.75, -1.3, -.4, 2.3, 1.55], [6, 4, -1.3, .2, 2.1, 1.15]]; st.floor.visible = false; let top = -1;
  const O = L.map(([k, x, y, z, w, h], i) => { const p = photo(k, w, h, st.S); p.position.set(x, y, z); st.pick(p, () => { top = top === i ? -1 : i; }); return { p, h: v3(x, y, z), w }; }), to = v3(); st.onmiss = () => { top = -1; };
  st.tick((t, dt) => O.forEach((o, i) => { const on = top === i; to.copy(o.h); if (on) to.set(0, 0, 3.2); else to.y += Math.sin(t * .5 + i * 1.9) * .08; if (top >= 0 && !on) to.z -= 1.4; o.p.position.lerp(to, calm ? 1 : Math.min(1, dt * 4)); o.p.rotation.y = near(o.p.rotation.y, on ? 0 : -o.h.x * .05 + Math.sin(t * .35 + i) * .05, .05, dt); o.p.scale.setScalar(near(o.p.scale.x, on ? 1.55 * 2.6 / o.w : 1, .02, dt)); }));
}

// Certifications: trophy and medals on stone
export function medals(canvas) {
  const st = stage(canvas, { size: [6.4, 5.2], look: [0, 1.75, 0], dir: [0, .28, 1], drag: true, zone: heroZone }), R = st.root, up = []; drum(2.9, 2.95, .16, M.ivory, R, 0, .08, 0); drum(.95, .95, .9, M.stone, R, 0, .6, 0); const T = trophy(R, 1.25); T.position.y = 1.05; let v = 0; st.pick(T, () => { v = 9; }); up.push((t, dt) => { v *= Math.pow(.3, dt); T.rotation.y += dt * (.3 + v); });
  [['ICF', 'certified coaches', M.steel, 1.05], ['1st', 'CCE Finland', M.gold, -1.05], ['MOT', 'movement training', M.copper, Math.PI]].forEach(([a, b, m, an], i) => { const g = group(R, Math.sin(an) * -2, 0, Math.cos(an) * 2 * (i === 2 ? 1 : .75)); drum(.5, .5, .4 + i * .1, M.stone, g, 0, .2 + i * .05 + .1, 0); const d = group(g, 0, 1.27 + i * .1, 0); d.rotation.y = i === 2 ? Math.PI : 0; const e = drum(.68, .68, .1, m, d); e.rotation.x = Math.PI / 2; const r = band(.62, .16, .08, m === M.steel ? M.steel2 : M.copper2, d); r.rotation.x = Math.PI / 2; [0, 1].forEach(s => { const f = mesh(new THREE.CircleGeometry(.6, 48), label(a, { bg: '#fbfcfb', size: 92 }), d, 0, 0, s ? -.052 : .052); f.rotation.y = s * Math.PI; f.castShadow = false; }); let k = 0, w = 0; st.pick(d, () => { w += TAU / 2; }); up.push((t, dt) => { k = near(k, w, .02, dt); d.rotation.y = (i === 2 ? Math.PI : 0) + k + Math.sin(t * .7 + i * 2) * .18; }); });
  st.tick((t, dt) => { st.spin += dt * .06; up.forEach(f => f(t, dt)); });
}

// Contact and page headers: the TRIAD on its own
export function emblem(canvas) {
  const st = stage(canvas, { size: [4, 4], look: [0, 0, 0], dir: [0, .1, 1], sway: .6 }), T = triad(st.S, 1.08); st.floor.position.y = -2.1; st.tick((t, dt) => { T.update(t, dt); T.g.rotation.set(-st.mouse.y * .2, st.mouse.x * .4, .15); }); st.pick(T.g, () => T.spin(9)); return { send() { T.spin(16); } };
}
