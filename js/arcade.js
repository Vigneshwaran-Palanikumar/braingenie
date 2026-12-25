// Four short simulations, each with its own live 3D scene.
import { TRIVIA } from './data.js';
import { $, $$, esc, note } from './site.js';
import { pieces, gauge, blocks, columns, dial } from './scenes.js';
const desk = pieces($('#pieces')); $('#stir').onclick = () => desk.stir();
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 1. Pressure Cooker: [customer says, options, best, what happens] ---------- */
const ROUNDS = [
  ['Your price is 20% higher than the other company!', ['Ask what the other quote covers', 'Offer 20% off right away', 'Say the other company is worse'], 0, 'It covered half the work. Now you’re comparing properly.'],
  ['We tried training last year. Nothing changed.', ['Say ours is different', 'Ask what happened after the workshop', 'Send a brochure'], 1, 'Nobody followed up. That was the real problem.'],
  ['I have two minutes. Convince me.', ['Talk faster', 'Ask to meet next week', 'Name one problem you can fix'], 2, 'One problem, said clearly. He gave you the next half hour.'],
  ['Your team missed the last deadline!', ['Own it and give a new date', 'Blame the supplier', 'Explain the whole story'], 0, 'He was ready for excuses. He had no reply to “you’re right”.'],
  ['I need to think about it.', ['Go quiet and wait', 'Ask what would make it an easy yes', 'Push for a signature today'], 1, 'Delivery dates. It was only ever the delivery dates.'],
  ['I’ve explained this three times to three people!', ['Transfer him to the right team', 'Repeat it back to him, then fix it', 'Ask him to send an email'], 1, 'Being heard once took off half the heat.'],
  ['Why should I trust a small company?', ['Show him a client like him', 'Say you’re not that small', 'Drop the price'], 0, 'He knew them. He called them. Done.'],
  ['My boss wants this cheaper or it’s off.', ['Say yes to keep the deal', 'Say no', 'Ask which part his boss can do without'], 2, 'Smaller scope, same rate, everyone keeps face.'],
  ['The last trainer read from the slides!', ['Promise nicer slides', 'Get him to play one round right now', 'Change the subject'], 1, 'He took part, and asked for another round.'],
  ['You people never call back.', ['“When did you call?”', '“You’re right. I’m calling you at four today.”', '“We’ve been very busy.”'], 1, 'You called at 3:58. He noticed.']
];
const ck = $('#cooker'), sayBox = $('.say', ck), man = gauge($('#gauge')); let heat = 0, round = 0, right = 0, raf = 0, prev = 0, live = false, deck = [];
const drawHeat = () => { man.heat(heat / 100); $('.meter', ck)?.style.setProperty('--heat', Math.min(1, heat / 100)); }, meter = () => `<div class="meter" style="--heat:${heat / 100}" role="img" aria-label="Customer pressure"><i></i></div>`;
function cookerStart() { heat = 22; round = right = 0; deck = shuffle(ROUNDS).slice(0, 6); ask(); }
function ask() { const r = deck[round]; sayBox.innerHTML = `${meter()}<p class="who">Round ${round + 1} of ${deck.length}</p><p class="line">“${esc(r[0])}”</p><div class="opts">${r[1].map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}</div>`; live = true; prev = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
function tick(now) { if (!live) return; heat += Math.min(100, now - prev) / 1000 * 4; prev = now; drawHeat(); if (heat >= 100) return finish(false); raf = requestAnimationFrame(tick); }
function finish(ok) {
  live = false; ok ? man.win() : man.boom();
  sayBox.innerHTML = `<p class="line">${ok ? `The customer stayed. You handled ${right} of ${deck.length} objections well.` : 'The customer walked out.'}</p><p>${ok ? 'India Cements Capital’s sales teams did a much longer version of this, then took a 30-day sprint back to their customers.' : 'This is the purpose of a simulation: the mistake costs nothing here.'}</p><div class="row"><button class="btn" id="go">Run it again</button><a class="more" href="stories.html#india-cements">Read their story</a></div>`;
  $('#go').onclick = cookerStart;
}
$('#go').onclick = cookerStart;
ck.addEventListener('click', e => {
  const i = e.target.dataset.i; if (i == null || !live) return; live = false; const r = deck[round], ok = +i === r[2]; heat = Math.max(5, heat + (ok ? -22 : 24)); right += ok; drawHeat(); if (heat >= 100) return finish(false);
  sayBox.innerHTML = `${meter()}<p class="who">${ok ? 'Pressure falling' : 'Pressure rising'}</p><p class="line">${ok ? esc(r[3]) : `A stronger response: ${esc(r[1][r[2]].replace(/^./, c => c.toLowerCase()))}`}</p>${ok ? '' : `<p>${esc(r[3])}</p>`}<button class="btn" id="nx">${round + 1 < deck.length ? 'Next' : 'See the result'}</button>`;
  $('#nx').onclick = () => { round++; round < deck.length ? ask() : finish(true); }; $('#nx').focus({ preventScroll: true });
});

/* ---------- 2. Silo Breaker: open a team and its neighbours flip too ---------- */
const TEAMS = ['Sales', 'Finance', 'Product', 'Support', 'HR', 'Design', 'Legal', 'Factory', 'Data'], keys = $('#silo-keys'); let open = [], moves = 0, par = 0;
const near = i => [i, i % 3 > 0 && i - 1, i % 3 < 2 && i + 1, i > 2 && i - 3, i < 6 && i + 3].filter(v => v !== false), flip = i => near(i).forEach(j => { open[j] = !open[j]; });
const world = blocks($('#blocks'), { names: TEAMS, tap: tapTeam }); keys.innerHTML = TEAMS.map(t => `<button>${t}</button>`).join('');
function drawSilo() { const n = open.filter(Boolean).length; $$('button', keys).forEach((b, i) => { b.classList.toggle('open', open[i]); b.setAttribute('aria-pressed', !!open[i]); }); world.set(open); $('#silo-info').textContent = n === 9 ? `All nine departments are connected. You took ${moves} moves; the shortest route is ${par}.` : `${n} of 9 departments open, ${moves} ${moves === 1 ? 'move' : 'moves'} so far.`; }
function newSilo() { do { open = Array(9).fill(true); const p = shuffle([...Array(9).keys()]).slice(0, 4); par = p.length; p.forEach(flip); } while (open.filter(Boolean).length > 5); moves = 0; drawSilo(); }
function tapTeam(i) { if (open.every(Boolean)) return; flip(i); moves++; drawSilo(); }
keys.onclick = e => { const i = $$('button', keys).indexOf(e.target); if (i >= 0) tapTeam(i); }; $('#silo-new').onclick = newSilo; newSilo();

/* ---------- 3. Leadership style ---------- */
const STYLE = {
  coach: ['The Coach', 'You’d rather ask than tell, and people grow around you. Just remember that sometimes they want you to simply decide.', 'services.html#coaching', 'Leadership coaching'],
  driver: ['The Driver', 'You’ve already started while others are still discussing it. Look back now and then. Is anyone following?', 'services.html#training', 'Leadership training'],
  connector: ['The Connector', 'People like working with you. Watch that keeping the peace doesn’t stop you saying the hard thing.', 'services.html#events', 'Team experiences'],
  builder: ['The Builder', 'You finish what you start and you can prove it. Say thank you more often. It is easily overlooked.', 'genie90.html', 'Genie90']
};
const Q = [
  ['The project is a week late. First thing you do?', ['Ask what got in the way|coach', 'Cut something and move|driver', 'Get everyone in one room|connector', 'Redo the plan|builder']],
  ['Which comment would you value most?', ['“I grew because of you”|coach', '“Good call, boss”|driver', '“You brought us together”|connector', '“You delivered”|builder']],
  ['Someone hasn’t said a word all meeting.', ['Speak with them privately later|coach', 'Give them something bold to do|driver', 'Pair them with a colleague|connector', 'Give them a clear role|builder']],
  ['A new market opens up. You start by…', ['Asking who wants to lead it|coach', 'Going first and learning fast|driver', 'Bringing the right people together|connector', 'Building the plan and the numbers|builder']],
  ['Two team members are in conflict. You…', ['Help each see the other side|coach', 'Decide, so work can go on|driver', 'Get them talking informally|connector', 'Write down who does what|builder']],
  ['Friday evening. It was a good week because…', ['Someone made real progress|coach', 'We tried something new|driver', 'The team worked well together|connector', 'Everything was delivered|builder']]
];
const st = $('#style'), row = columns($('#columns')); let stepN = 0, tally = {};
function drawQ() { const [q, o] = Q[stepN]; st.innerHTML = `<p class="who">Question ${stepN + 1} of ${Q.length}</p><p class="line">${q}</p><div class="opts">${o.map(x => { const [t, k] = x.split('|'); return `<button data-k="${k}">${t}</button>`; }).join('')}</div>`; }
st.onclick = e => {
  const k = e.target.dataset.k; if (!k) return; tally[k] = (tally[k] || 0) + 1; row.vote(k); if (++stepN < Q.length) return drawQ();
  const w = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0], [name, text, href, prog] = STYLE[w]; row.win(w); note.set(`Leadership style game result: ${name}`);
  st.innerHTML = `<p class="who">Your style</p><p class="line big">${name}</p><p class="lead">${text}</p><p class="small">An indication only. This is not a psychometric assessment.</p><div class="row"><a class="btn" href="${href}">${prog}</a><button class="btn ghost" id="re">Start again</button></div>`; $('#re').onclick = () => { stepN = 0; tally = {}; row.reset(); drawQ(); };
};
drawQ();

/* ---------- 4. Knowledge check ---------- */
const topics = [...new Set(TRIVIA.map(t => t[0]))], tv = $('#trivia'), left = {}; let score = 0, played = 0;
const intro = t => { tv.innerHTML = `<p class="lead">${t}</p>${played ? `<p class="who">${score} correct out of ${played}</p>` : ''}<button class="btn" id="spin">${played ? 'Next question' : 'Start'}</button>`; $('#spin').onclick = () => W.spin(); };
const W = dial($('#dial'), topics, i => {
  if (i == null) { tv.innerHTML = '<p class="line">Selecting a topic…</p>'; return; }
  const t = topics[i]; if (!left[t]?.length) left[t] = shuffle(TRIVIA.filter(x => x[0] === t)); const [, q, o, a, x] = left[t].pop();
  tv.innerHTML = `<p class="who">${esc(t)}</p><p class="line">${esc(q)}</p><div class="opts">${o.map((v, j) => `<button data-j="${j}">${esc(v)}</button>`).join('')}</div>`;
  $('.opts', tv).onclick = e => { const j = e.target.dataset.j; if (j == null || $('.good', tv)) return; const ok = +j === a; played++; score += ok; $$('.opts button', tv)[a].classList.add('good'); if (!ok) e.target.classList.add('bad'); const d = document.createElement('div'); d.className = 'stack'; d.innerHTML = `<p>${esc(x)}</p><button class="btn small">Next question</button>`; tv.append(d); $('button', d).onclick = () => W.spin(); };
});
intro('Short questions about BrainGenie, how adults learn and how results are measured. The dial selects the topic.');
