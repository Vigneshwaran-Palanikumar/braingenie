import { STORIES, VOICES, CLIENTS } from './data.js';
import { $, $$, esc, voices, clientTiles } from './site.js';
import { carousel } from './scenes.js';
const li = a => a.map(x => `<li>${esc(x)}</li>`).join('');
$('#stories').innerHTML = STORIES.map(s => `<details class="story" id="${s.id}" data-theme="${s.theme}"><summary><b>${s.big}</b><span><span class="u">${esc(s.unit)}</span><h2>${esc(s.title)}</h2>${esc(s.client)}</span></summary>
  <div class="detail"><div><h3>Challenge</h3><ul>${li(s.challenge)}</ul></div><div><h3>Approach</h3><ul>${s.approach.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ul></div><div><h3>Results</h3><ul>${li(s.results)}</ul></div>
  <p class="full"><span>${esc(s.outcome)}</span><a class="btn" href="contact.html" data-note="${esc(`We read the ${s.client} story and want something similar.`)}">Discuss a similar programme</a></p></div></details>`).join('');
const names = { all: 'All stories', leadership: 'Leadership', communication: 'Communication', collaboration: 'Collaboration', culture: 'Culture and Gen Z', sales: 'Sales' };
$('#filters').innerHTML = Object.entries(names).map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === 'all'}">${n}</button>`).join('');
$('#filters').onclick = e => { const k = e.target.dataset.k; if (!k) return; $$('#filters button').forEach(b => b.setAttribute('aria-pressed', b === e.target)); $$('.story').forEach(s => { s.hidden = k !== 'all' && s.dataset.theme !== k; }); };
const open = () => { const s = location.hash && document.getElementById(location.hash.slice(1)); if (s && s.matches('.story')) { s.open = true; s.scrollIntoView(); } else if (!location.hash) $('.story').open = true; };
open(); addEventListener('hashchange', open);
voices($('#voices'), VOICES); $('#clients').innerHTML = clientTiles(CLIENTS);
const items = STORIES.flatMap((s, i) => [{ big: s.big, line: s.unit, foot: s.client, id: s.id }, ...(i % 2 ? [{ pic: [0, 1, 2, 3, 4][i >> 1] }] : [])]);
carousel($('#cases'), items, id => { $('[data-k=all]').click(); const e = document.getElementById(id); e.open = true; e.scrollIntoView(); });
