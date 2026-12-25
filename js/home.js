import { CLIENTS, STORIES, VOICES, PROBLEMS } from './data.js';
import { $, $$, esc, note, voices, clientTiles } from './site.js';
import { gallery } from './scenes.js';
gallery($('#gallery'));
$('#clients').innerHTML = clientTiles(CLIENTS); voices($('#voices'), VOICES);
$('#picks').innerHTML = STORIES.slice(0, 3).map(s => `<a href="stories.html#${s.id}"><b>${s.big}</b><span><span class="u">${esc(s.unit)}</span><h3>${esc(s.title)}</h3><span class="c">${esc(s.client)}</span></span><i>Read the case</i></a>`).join('');

/* how we work: the picture follows the step in view */
const steps = $$('.method li'), pics = $$('.pics img'), step = () => { const y = innerHeight * (innerWidth > 900 ? .5 : .72); let k = 0; steps.forEach((s, i) => { if (s.getBoundingClientRect().top < y) k = i; }); steps.forEach((s, i) => s.classList.toggle('on', i === k)); pics.forEach((p, i) => p.classList.toggle('on', i <= k)); };
addEventListener('scroll', step, { passive: true }); step();

/* problem finder */
const tabs = $('#need-tabs'), box = $('#need-panel');
tabs.innerHTML = PROBLEMS.map((p, i) => `<button role="tab" id="need-${i}" aria-controls="need-panel" data-i="${i}">${esc(p.chip)}</button>`).join('');
const show = i => {
  const p = PROBLEMS[i], s = STORIES.find(x => x.id === p.story); $$('button', tabs).forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); box.setAttribute('aria-labelledby', 'need-' + i);
  box.innerHTML = `<p class="lead">${esc(p.fix)}</p><ol class="plan">${p.plan.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="proof"><b>${s.big}</b><span>${esc(s.unit)}<br><a href="stories.html#${s.id}">${esc(s.client)}</a></span></p><div class="row"><a class="btn" href="contact.html" data-note="${esc('We would like to discuss: ' + p.chip)}">Discuss this</a><a class="more" id="sim" href="about.html#board">Work through it as a manager</a></div>`;
  $('#sim').onclick = () => { try { sessionStorage.setItem('bg-problem', p.id); } catch { } };
};
tabs.onclick = e => { if (e.target.dataset.i) show(+e.target.dataset.i); };
tabs.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (+e.target.dataset.i + d + PROBLEMS.length) % PROBLEMS.length; show(i); $('#need-' + i).focus(); };
show(0);
