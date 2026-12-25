import { CONTACT } from './data.js';
import { $, esc, note } from './site.js';
import { emblem } from './scenes.js';
const b = emblem($('#emblem'));
$('#c-info').innerHTML = `<a href="tel:${CONTACT.phoneLink}">${CONTACT.phone}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><span>Chennai, India</span>`;
const f = $('#contact'), done = $('#c-done');
$('#c-message').value = note.get();
if (!CONTACT.formEndpoint) $('#c-hint').textContent = 'Opens your email app with everything filled in.';
f.onsubmit = async e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(f));
  const text = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\nCompany: ${d.company || '-'}\nRegarding: ${d.topic}\n\n${d.message}`;
  const byHand = `<h3>One more step</h3><p>Press send in your email app. If nothing opened, copy your message and email it to <b>${esc(CONTACT.email)}</b>.</p><p class="row"><button class="btn" id="copy">Copy my message</button></p>`;
  const manual = () => { done.innerHTML = byHand; $('#copy').onclick = async x => { try { await navigator.clipboard.writeText(text); x.target.textContent = 'Copied'; } catch { x.target.textContent = 'Copy blocked by the browser'; } }; };
  if (CONTACT.formEndpoint) {
    const btn = $('button', f); btn.disabled = true;
    try {
      const r = await fetch(CONTACT.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      done.innerHTML = '<h3>Thank you. Your message has been sent.</h3><p>We will reply by email.</p>'; f.reset(); note.set(''); b.send();
    } catch { manual(); $('h3', done).textContent = 'That did not go through'; }
    btn.disabled = false; return;
  }
  location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(d.topic + (d.company ? ', ' + d.company : ''))}&body=${encodeURIComponent(text)}`;
  b.send(); manual();
};
