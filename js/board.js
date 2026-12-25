// The decision simulation. The visitor picks a problem from work, plays through four situations, and leaves with a plan.
import { PROBLEMS, STORIES } from './data.js';
import { $, esc, note, match } from './site.js';
import { THREE, M, v3, mesh, group, box, ease, mix, label, stage, pawn, king, band, die as makeDie, settle, trophy } from './studio.js';

const KIND = ['go', '', 'ask', '', 'wish', 'ask', '', 'wish', '', 'ask', '', '', 'ask', 'end'], MAT = { go: M.steel, '': M.ivory, ask: M.petrol, wish: M.copper, end: M.gold };
const NOTES = ['An uneventful week. Your team is watching what you do next.', 'A quiet stretch, which is a good time to listen.', 'Routine work. Nothing to decide here.', 'The team is getting on with the job.'];
const card = $('#board-card'), rollBtn = $('#roll'), bar = $('#board-progress');
const st = stage($('#board-canvas'), { size: [11.2, 7.6], look: [0, 0, .1], dir: [0, 1.02, 1], reach: 8, sway: .25, zone: (w, h) => w > 860 ? { x: .015, y: .06, w: Math.min(.62, .92 - Math.min(440, w * .38) / w), h: .9 } : { x: 0, y: .03, w: 1, h: .94 } }), S = st.S;
box(8.9, .4, 7.4, M.stone, S, 0, -.2, 0, .04);
const cells = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [3, 2], [2, 2], [1, 2], [0, 2], [0, 3], [1, 3], [2, 3]], spot = i => v3((cells[i][0] - 2) * 1.55, .2, (1.5 - cells[i][1]) * 1.6);
const tiles = KIND.map((k, i) => { const p = spot(i), o = box(1.36, .16, 1.36, MAT[k], S, p.x, .1, p.z, .02), t = { go: 'Start', ask: '?', wish: '+1' }[k]; if (t) { const f = mesh(new THREE.PlaneGeometry(1.05, 1.05), label(t, { size: t === '?' ? 170 : 84, color: k === 'ask' ? '#ffffff' : '#101c1e' }), o, 0, .085, 0); f.rotation.x = -Math.PI / 2; f.castShadow = false; } return o; });
const hero = king(S, M.copper, .56); hero.position.copy(spot(0));
const cup = trophy(S, .66); cup.position.copy(spot(13)).setX(spot(13).x + 1.55).setY(0);
// the team: eight pawns that turn from dull stone to polished steel as decisions go well
const OFF = new THREE.Color('#33484c'), ON = new THREE.Color('#e2e8e8'), team = Array.from({ length: 8 }, (_, i) => { const m = new THREE.MeshStandardMaterial({ color: OFF, metalness: .55, roughness: .55 }), g = pawn(S, m, .44); g.position.set(-2.75 + i * .68, 0, .74 + (i % 2) * .2); return { g, m, k: 0 }; });
const d = makeDie(S, .85, M.ivory, M.red), REST = v3(-.1, .32, -.02); d.position.copy(REST); d.quaternion.copy(settle(5)); d.scale.setScalar(.72);
let at = 0, busy = true, prob = null, round = 0, good = 0, happy = 0, done = false;
st.tick((t, dt) => team.forEach((p, i) => { p.k += ((i < happy ? 1 : 0) - p.k) * Math.min(1, dt * 3); p.m.color.lerpColors(OFF, ON, p.k); p.m.metalness = .55 + p.k * .45; p.m.roughness = .55 - p.k * .35; p.g.position.y = done ? Math.max(0, Math.sin(t * 3 - i * .5)) * .1 : 0; }));
const show = h => { card.innerHTML = h; card.animate?.([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); };

function choose() {
  busy = true; prob = null; done = false; happy = round = good = at = 0; rollBtn.hidden = true; bar.style.width = '0'; hero.position.copy(spot(0));
  show(`<h3>Which problem are you facing?</h3><p>Choose one. You take the manager’s seat for about two minutes, make four decisions and leave with a recommended plan.</p><div class="opts two">${PROBLEMS.map(p => `<button data-p="${p.id}">${esc(p.chip)}</button>`).join('')}</div><form class="own"><input id="own" aria-label="Or describe your own problem" placeholder="Or describe your own" maxlength="200"><button class="btn small">Start</button></form>`);
  $('.own', card).onsubmit = e => { e.preventDefault(); const v = $('#own').value.trim(); if (!v) return $('#own').focus(); const s = match(v)[0]; begin((PROBLEMS.find(p => p.story === s.story) || PROBLEMS.find(p => p.id === 'leaving')).id, v); };
}
let own = '';
export function begin(id, text = '') {
  prob = PROBLEMS.find(p => p.id === id) || PROBLEMS[0]; own = text; busy = false; rollBtn.hidden = false;
  show(`<h3>${esc(prob.chip)}</h3><p>${text ? `You wrote: “${esc(text)}”. This is the closest situation we work with.` : 'This is one of the problems clients bring to us most often.'} The pawns in the centre are your team. They brighten when a decision works.</p>`);
}
async function throwDie(v) {
  const end = settle(v), ax = v3(Math.random() - .3, .3, Math.random() + .5).normalize(), q = new THREE.Quaternion(), from = v3(5, 3.6, 4);
  await st.play(1250, t => { const e = 1 - (1 - t) ** 3; d.position.lerpVectors(from, REST, e); d.position.y = REST.y + Math.abs(Math.cos(e * 7.85)) * (1 - e) * 3; d.quaternion.copy(q.setFromAxisAngle(ax, (1 - e) * 15)).multiply(end); });
}
async function hop(to) {
  const a = hero.position.clone(), b = spot(to), an = Math.atan2(b.x - a.x, b.z - a.z), r = hero.rotation.y;
  await st.play(330, t => { hero.position.lerpVectors(a, b, t); hero.position.y = .2 + Math.sin(t * 3.14) * .5; hero.rotation.y = mix(r, an, Math.min(1, t * 2)); }); at = to; bar.style.width = at / (KIND.length - 1) * 100 + '%';
}
async function walk(n) { for (let i = 0; i < n && at < KIND.length - 1; i++) { await hop(at + 1); if (KIND[at] === 'ask' || KIND[at] === 'end') break; await st.wait(40); } const r = hero.rotation.y; await st.play(200, t => { hero.rotation.y = mix(r, 0, t); }); }
async function land() {
  const k = KIND[at];
  if (k === 'wish') { show('<h3>Early momentum</h3><p>A small win moves you one step further.</p>'); await st.wait(1300); await walk(1); return land(); }
  if (k === 'ask') {
    const [q, raw] = prob.asks[round], o = [...raw].sort(() => Math.random() - .5); show(`<p class="who">Situation ${round + 1} of 4</p><h3 class="q">${esc(q)}</h3><div class="opts">${o.map((x, i) => `<button data-i="${i}">${esc(x[0])}</button>`).join('')}</div>`); rollBtn.hidden = true;
    const i = await new Promise(r => { card.querySelector('.opts').onclick = e => { if (e.target.dataset.i) r(+e.target.dataset.i); }; }), [t, s, w] = o[i], best = o.find(x => x[1] === 2); round++; if (s === 2) good++; happy = Math.min(8, happy + s);
    show(`<p class="who s${s}">${['This made it harder', 'This helped a little', 'This worked'][s]}</p><h3 class="q">${esc(w)}</h3>${s === 2 ? '' : `<p>What tends to work better: <b>${esc(best[0].charAt(0).toLowerCase() + best[0].slice(1).replace(/\.$/, ''))}</b>.</p>`}`); rollBtn.hidden = false; return;
  }
  if (k === 'end') return finish();
  show(`<h3>${NOTES[at % NOTES.length]}</h3><p>Roll again to continue.</p>`);
}
function finish() {
  done = true; happy = 8; rollBtn.hidden = true; st.play(1600, k => { cup.rotation.y = ease(k) * 6.283; }); const s = STORIES.find(x => x.id === prob.story);
  note.set(`Our problem: ${own || prob.chip}\nDecision simulation result: ${good} of 4.`);
  show(`<p class="who">${good} of 4 decisions worked first time</p><h3>${good === 4 ? 'Strong judgement. Is it shared across your managers?' : good > 1 ? 'A solid start. These situations are harder with real people.' : 'Most managers are never trained for these moments.'}</h3><p><b>What we would recommend:</b></p><ol class="plan">${prob.plan.map(p => `<li>${esc(p)}</li>`).join('')}</ol>${s ? `<p class="proof"><b>${s.big}</b><span>${esc(s.unit)}<br><a href="stories.html#${s.id}">${esc(s.client)}</a></span></p>` : ''}<div class="row"><a class="btn" href="contact.html">Discuss this plan</a><button class="btn ghost" id="again">Try another problem</button></div>`);
  $('#again').onclick = choose;
}
rollBtn.onclick = async () => { if (busy || !prob) return; busy = true; rollBtn.disabled = true; const v = 1 + Math.floor(Math.random() * 6); show('<h3>Rolling…</h3>'); await throwDie(v); show(`<h3>You rolled a ${v}</h3><p>You stop at the next decision, marked with a question mark.</p>`); await st.wait(350); await walk(v); await land(); rollBtn.disabled = false; busy = false; };
card.addEventListener('click', e => { const p = e.target.dataset.p; if (p) begin(p); });
st.pick(d, () => rollBtn.click());
choose();
let pre = null; try { pre = sessionStorage.getItem('bg-problem'); sessionStorage.removeItem('bg-problem'); } catch { } if (pre) begin(pre);
