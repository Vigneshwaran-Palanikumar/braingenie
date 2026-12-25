// Shared by every page: header, footer, facts, problem finder.
import { FACTS, CONTACT, MATCHES, STORIES } from './data.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- header and footer ---------- */
const PAGES = [['about.html', 'About'], ['services.html', 'Services'], ['genie90.html', 'Genie90'], ['gamification.html', 'Gamification'], ['stories.html', 'Success stories'], ['certifications.html', 'Certifications'], ['blog.html', 'Blog']];
const here = location.pathname.split('/').pop() || 'index.html';
const link = ([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ''}>${t}</a>`;
$('#top').innerHTML = `<div class="wrap bar"><a class="brand" href="index.html" aria-label="BrainGenie home"><img src="assets/img/logo.png" alt="" width="67" height="48"><span>BrainGenie</span></a>
  <button class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav" aria-label="Main">${PAGES.map(link).join('')}<a class="btn" href="contact.html">Contact us</a></nav></div>`;
$('#foot').innerHTML = `<div class="wrap foot"><div><h2>Start with a free diagnostic consultation.</h2><a class="btn" href="contact.html">Request a consultation</a></div>
    <nav aria-label="Footer">${PAGES.map(link).join('')}${link(['contact.html', 'Contact'])}</nav>
    <address><a href="tel:${CONTACT.phoneLink}">${CONTACT.phone}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><span>Chennai, India</span>
      <a href="${CONTACT.linkedin}" rel="noopener">LinkedIn</a><a href="${CONTACT.youtube}" rel="noopener">YouTube</a><a href="${CONTACT.facebook}" rel="noopener">Facebook</a></address></div>
  <p class="wrap fine">© ${new Date().getFullYear()} BrainGenie</p>`;
const burger = $('.burger');
burger.onclick = () => burger.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));

/* ---------- facts: <b data-fact="minds"></b> ---------- */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
$$('[data-fact]').forEach(e => { e.textContent = FACTS[e.dataset.fact]; });
// big numbers count up when they come into view
const seen = new IntersectionObserver(es => es.forEach(({ isIntersecting, target: e }) => {
  if (!isIntersecting) return; seen.unobserve(e); const end = FACTS[e.dataset.fact], n = +end.replace(/\D/g, ''), t0 = performance.now();
  const f = t => { const k = Math.min(1, (t - t0) / 1100); e.textContent = k < 1 ? Math.round(n * (1 - (1 - k) ** 3)).toLocaleString('en-IN') : end; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}));
if (!still) $$('.nums [data-fact]').forEach(e => seen.observe(e));
$$('.headrow,.videos,.clients,.founders,.three,.levels').forEach(e => e.classList.add('up'));
/* photographs that drift as the page scrolls */
const rivers = $$('.river div'); const drift = () => rivers.forEach((d, i) => { const b = d.parentElement.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight - b.top) / (innerHeight + b.height))), room = d.scrollWidth - innerWidth; d.style.setProperty('--x', -room * (i % 2 ? 1 - k : k) + 'px'); });
if (rivers.length) { if (!still) addEventListener('scroll', drift, { passive: true }); addEventListener('load', drift); drift(); }

/* ---------- pass a note to the contact form (kept in this browser tab, never in the address) ---------- */
export const note = { set(t) { try { sessionStorage.setItem('bg-note', t); } catch { } }, get() { try { return sessionStorage.getItem('bg-note') || ''; } catch { return ''; } } };
addEventListener('click', e => { const n = e.target.closest('[data-note]'); if (n) note.set(n.dataset.note); });

/* ---------- the challenge assistant ---------- */
export function match(text) {
  const t = ' ' + text.toLowerCase() + ' ';
  const hits = MATCHES.map(m => ({ m, n: m.words.reduce((a, w) => a + (t.includes(w) ? w.length : 0), 0) })).filter(h => h.n).sort((a, b) => b.n - a.n);
  return hits.length ? hits.slice(0, 2).map(h => h.m) : [MATCHES.at(-1)];
}
const askBox = $('#ask');
if (askBox) {
  askBox.innerHTML = `
    <form><label for="challenge">Something else? Describe it in a sentence.</label>
      <div class="askrow"><input id="challenge" autocomplete="off" maxlength="300" placeholder="For example: our team leads avoid giving feedback"><button class="btn">Get a recommendation</button></div></form>
    <div class="answers" aria-live="polite"></div>`;
  const run = v => {
    if (!v.trim()) return $('#challenge').focus();
    $('.answers', askBox).innerHTML = match(v).map((m, i) => {
      const s = STORIES.find(x => x.id === m.story);
      return `<article><p class="who">${i ? 'Also relevant' : 'Our recommendation'}</p><h3>${m.title}</h3><p>${m.why}</p>
        ${s ? `<p class="proof"><b>${s.big}</b><span>${esc(s.unit)}<br><a href="stories.html#${s.id}">${esc(s.client)}</a></span></p>` : ''}
        <div class="row"><a class="btn" href="contact.html" data-note="${esc(`Our challenge: ${v}\nSuggested programme: ${m.title}`)}">Discuss this</a>${m.page !== 'contact.html' ? `<a class="more" href="${m.page}">See the programme</a>` : ''}</div></article>`;
    }).join('');
  };
  $('form', askBox).onsubmit = e => { e.preventDefault(); run($('#challenge').value); };
}

/* ---------- videos load only when clicked ---------- */
export const videoGrid = list => list.map(([id, t]) => `<button class="video" data-yt="${id}"><div class="th"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""></div><span>${esc(t)}</span></button>`).join('');
addEventListener('click', e => {
  const v = e.target.closest('[data-yt]'); if (!v) return;
  const d = document.createElement('dialog');
  d.className = 'player';
  d.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1" title="${esc(v.textContent)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe><button class="btn">Close video</button>`;
  document.body.append(d); d.showModal(); $('button', d).focus();
  $('button', d).onclick = () => d.close();
  d.onclick = x => { if (x.target === d) d.close(); };
  d.onclose = () => d.remove();
});

export function voices(box, list) {
  let i = 0; const draw = () => { const v = list[i]; box.innerHTML = `<blockquote><p>“${esc(v.quote)}”</p><footer>${v.logo ? `<img src="assets/logos/${v.logo}" alt="">` : ''}<span><b>${esc(v.name)}</b>${esc(v.role)}<br><span class="small">${esc(v.about)}</span></span></footer></blockquote><nav aria-label="Client quotes"><span class="small">${i + 1} of ${list.length}</span><button class="btn ghost" data-go="-1">Previous</button><button class="btn ghost" data-go="1">Next</button></nav>`; };
  box.onclick = e => { const g = +e.target.dataset.go; if (g) { i = (i + g + list.length) % list.length; draw(); $(`[data-go="${g}"]`, box).focus({ preventScroll: true }); } }; draw();
}
export const clientTiles = list => list.map(c => `<li>${c.logo ? `<img src="assets/logos/${c.logo}" alt="${esc(c.name)}">` : esc(c.name)}</li>`).join('');
