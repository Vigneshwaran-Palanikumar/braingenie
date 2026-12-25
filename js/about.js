import { FOUNDERS } from './data.js';
import { $, esc } from './site.js';
import { wall } from './scenes.js';
wall($('#wall'));
$('#founder-cards').innerHTML = FOUNDERS.map(f => `<article class="founder"><div class="pic"><img src="assets/img/${f.photo}" alt="${esc(f.name)}" loading="lazy"></div><h3>${esc(f.name)}</h3><p>Co-founder</p><p>${esc(f.text)}</p><a class="btn" target="_blank" rel="noopener" href="${f.linkedin || 'https://www.linkedin.com/search/results/people/?keywords=' + encodeURIComponent(f.name + ' BrainGenie')}">Connect on LinkedIn</a></article>`).join('');
