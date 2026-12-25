import { G90 } from './data.js';
import { $, $$, esc } from './site.js';
import { tower } from './scenes.js';
const scene = tower($('#g90')), day = $('#day'), chat = $('#chat'), names = Object.keys(G90.skills); let skill = names[0], stageNow = -1, shown = 0;
$('#skills').innerHTML = names.map(n => `<button aria-pressed="${n === skill}">${n}</button>`).join('');
$('#marks').innerHTML = G90.stages.map(([d, t]) => `<button data-d="${d}">${t}</button>`).join('');
function go() {
  const d = +day.value, i = G90.stages.findLastIndex(s => d >= s[0]); $('#dayout').textContent = 'Day ' + d; scene.day(d);
  const list = G90.skills[skill].filter(m => m[0] <= d);
  if (list.length !== shown) { while (chat.children.length > list.length) chat.lastChild.remove(); list.slice(chat.children.length).forEach(([n, w, t]) => { const e = document.createElement('div'); e.className = w.split(' ')[0]; e.innerHTML = `<small>Day ${n}<br>${w}</small><span>${esc(t)}</span>`; chat.append(e); }); shown = list.length; chat.scrollTop = 1e5; }
  if (i !== stageNow) { stageNow = i; const [n, t, x] = G90.stages[i], end = G90.stages[i + 1]?.[0] - 1 || 90; $('#g90card').innerHTML = `<h2>${t}, day ${n} to ${end}</h2><p>${esc(x)}</p>`; $$('#marks button').forEach((b, j) => b.setAttribute('aria-current', i === j)); }
}
let raf = 0; const glide = to => { cancelAnimationFrame(raf); const a = +day.value, t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1400); day.value = Math.round(a + (to - a) * k); go(); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
day.oninput = () => { cancelAnimationFrame(raf); go(); };
$('#marks').onclick = e => { if (e.target.dataset.d) glide(+e.target.dataset.d + 2 > 90 ? 90 : +e.target.dataset.d); };
$('#skills').onclick = e => { if (e.target.tagName !== 'BUTTON') return; skill = e.target.textContent; $$('#skills button').forEach(b => b.setAttribute('aria-pressed', b === e.target)); chat.innerHTML = ''; shown = 0; go(); };
go(); setTimeout(() => { if (+day.value === 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) glide(12); }, 1200);
