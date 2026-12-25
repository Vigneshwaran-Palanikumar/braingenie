import { VIDEOS, EVENT_VIDEOS, FAQS } from './data.js';
import { $, $$, esc, videoGrid, note } from './site.js';
import { tour } from './scenes.js';
const walk = tour($('#tour')), stops = $$('#road article');
const step = () => { const p = -($('#road').getBoundingClientRect().top - 77) / stops[0].offsetHeight, i = Math.floor(p); walk.at(i + Math.max(0, Math.min(1, (p - i - .2) / .6))); };
addEventListener('scroll', step, { passive: true }); step();
$('#mix').onclick = e => { const b = e.target.closest('button'); if (b) $$('#mix button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); };

$('#videos').innerHTML = videoGrid(VIDEOS); $('#event-videos').innerHTML = videoGrid(EVENT_VIDEOS);
$('#faqs').innerHTML = FAQS.map(([q, a], i) => `<details class="faq" ${i ? '' : 'open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
const Q = [['Organisation', 'Employees can explain where the company is heading.'], ['Organisation', 'Strong performers can see a future here.'], ['Function', 'Departments resolve issues without escalation.'], ['Function', 'Managers address difficult issues early.'], ['Individual', 'People speak up when they disagree.'], ['Individual', 'Skills from the last training are still in use.']];
const TIP = { Organisation: ['The gap appears to be organisational. Training alone is unlikely to close it, so begin with a diagnosis.', 'contact.html'], Function: ['The gap sits between departments. Start with manager training, followed by a cross-team simulation.', '#training'], Individual: ['The gap is in individual confidence and habits. Coaching and practice-based training fit best.', '#coaching'] };
const f = $('#checkup');
const draw = () => { f.innerHTML = `<div class="ends"><span>1 = rarely true</span><span>5 = always true</span></div>` + Q.map(([, q], i) => `<fieldset><legend>${q}</legend><div class="scale">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" id="q${i}-${n}" name="q${i}" value="${n}" required><span>${n}</span></label>`).join('')}</div></fieldset>`).join('') + '<button class="btn">See the result</button>'; };
draw();
f.onsubmit = e => {
  e.preventDefault(); const d = new FormData(f), s = {};
  Q.forEach(([l], i) => { s[l] = (s[l] || 0) + +d.get('q' + i); });
  const min = Math.min(...Object.values(s)), low = Object.keys(s).find(k => s[k] === min), [tip, href] = min >= 8 ? ['Scores are strong at every level. Coaching will help sustain them.', '#coaching'] : TIP[low];
  note.set(`Capability check (out of 10): ${Object.entries(s).map(([k, v]) => `${k} ${v}`).join(', ')}`);
  f.innerHTML = Object.entries(s).map(([k, v]) => `<div class="res ${v === min && min < 8 ? 'low' : ''}"><p><span>${k}</span><span>${v} / 10</span></p><i style="--w:${v * 10}%"></i></div>`).join('') + `<h3>${tip}</h3><div class="row after"><a class="btn" href="contact.html">Discuss the result</a>${href[0] === '#' ? `<a class="more" href="${href}">See the relevant service</a>` : ''}<button type="button" class="btn ghost" id="redo">Start again</button></div>`;
  $('#redo').onclick = draw; f.scrollIntoView({ block: 'center' });
};
