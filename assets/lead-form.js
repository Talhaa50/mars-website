/* Mars lead capture: saves the inquiry first, then opens WhatsApp. The key is public by design; database rules only let visitors add. */
(() => {
  const API = 'https://vrcgvpwjyyjdnywhlczb.supabase.co/rest/v1/leads', KEY = 'sb_publishable_161zRK7wwQ2g-ipCG8gmAg_ZD3IQL0q', WA = '923037144462';
  const $ = (s, r = document) => r.querySelector(s), digits = (s) => String(s || '').replace(/\D/g, '');
  const store = { get: (k) => { try { return sessionStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, v) } catch {} } };
  // where the visitor came from: ?utm_source=... wins, then the site that linked here
  const source = store.get('mars-src') || (() => {
    const p = new URLSearchParams(location.search), utm = [p.get('utm_source'), p.get('utm_campaign')].filter(Boolean).join(' / ');
    let host = ''; try { host = new URL(document.referrer).hostname.replace(/^(www|l|m|lm)\./, '') } catch {}
    const s = (utm || (host && host !== location.hostname ? host : 'Direct')).slice(0, 80); store.set('mars-src', s); return s;
  })();
  const KINDS = {
    price_list: { h: 'Get the full price list', p: 'Tell us where to send it. Mars sends the current list on WhatsApp.', b: 'Get it on WhatsApp', m: 'Please send me the full price list.' },
    site_visit: { h: 'Book a free site visit', p: 'Choose a day. We confirm the time with you, then drive you to the plots.', b: 'Book my free visit', m: 'I want to book a free site visit.' },
    payment_plan: { h: 'Get this payment plan', p: 'Leave your number and Mars will go through the plan with you.', b: 'Send on WhatsApp', m: 'I am interested in this payment plan.' },
    whatsapp: { h: 'Chat with Mars', p: 'Leave your number so we can call you back if the chat drops.', b: 'Open WhatsApp', m: 'I have a question about plots.' }
  };
  KINDS.townhouse = { h: 'Townhouse Residences', p: 'Leave your number and Mars will send you the brochure and floor prices.', b: 'Get the brochure on WhatsApp', m: 'Please send me the Townhouse Residences brochure and prices.', wa: '923037144462', save: 'payment_plan', block: 'Townhouse Residences' };
  const nice = (d) => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  function check(o) {
    if (!o.name) return ['name', 'Please enter your name.'];
    const n = digits(o.phone).length;
    if (n < 10 || n > 15) return ['phone', 'Please enter a valid mobile number, for example 0300 1234567.'];
    if (o.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(o.email)) return ['email', 'Please check the email address, or leave it empty.'];
    return null;
  }
  const link = (o) => `https://wa.me/${o.block === KINDS.townhouse.block ? KINDS.townhouse.wa : WA}?text=` + encodeURIComponent([`Assalam o alaikum Mars, I am ${o.name}.`, KINDS[o.kind].m, o.interest && `I want to: ${o.interest}`, o.block && `Block: ${o.block}`, o.visit_on && `Preferred day: ${nice(o.visit_on)}`, o.country && `I live in: ${o.country}`, `My number: ${o.phone}`].filter(Boolean).join('\n'));

  // opens WhatsApp at once (browsers only allow that during the tap) while the lead is being saved
  async function send(raw, msg) {
    const o = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, String(v || '').trim() || null])), url = link(o);
    const save = async () => { for (let i = 0; i < 2; i++) { try { const r = await fetch(API, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ ...o, kind: KINDS[o.kind].save || o.kind, source }) }); if (r.ok) return true; if (r.status < 500) return false } catch {} } return false };
    const saving = save(), a = document.createElement('a');
    const w = window.open(url, '_blank'); if (w) try { w.opener = null } catch {}
    msg.textContent = 'Sending…';
    const ok = await saving;
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.dataset.direct = ''; a.textContent = w ? 'open it again' : 'open WhatsApp';
    if (ok) store.set('mars-sent', '1');
    msg.textContent = ok ? (w ? 'Mars has your details and will contact you. Your WhatsApp message is ready too, or ' : 'Mars has your details and will contact you. To chat now, ') : 'We could not save your details. Please press send in WhatsApp so Mars gets them, or ';
    msg.append(a, '.'); msg.dataset.ok = ok ? '1' : '0';
    return ok;
  }

  const dlg = document.createElement('dialog'); dlg.className = 'lead-dlg'; dlg.setAttribute('aria-labelledby', 'ldH'); dlg.setAttribute('data-lenis-prevent', '');
  dlg.innerHTML = `<form method="dialog" novalidate><button type="button" class="ld-x" aria-label="Close">×</button><h2 id="ldH"></h2><p class="ld-p"></p>
<div class="hp" aria-hidden="true"><label>Leave empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
<div class="f"><input id="dName" name="name" maxlength="80" autocomplete="name" placeholder=" "><label for="dName">Your name</label></div>
<div class="f"><input id="dPhone" name="phone" maxlength="25" inputmode="tel" autocomplete="tel" placeholder=" "><label for="dPhone">WhatsApp number</label></div>
<div class="f"><input id="dEmail" name="email" type="email" maxlength="120" autocomplete="email" placeholder=" "><label for="dEmail">Email (optional)</label></div>
<div class="f sel ld-day"><input id="dDay" name="visit_on" type="date"><label for="dDay">Preferred day (optional)</label></div>
<button class="btn btn-gold btn-block" type="submit"><span></span></button><p class="form-msg" role="status"></p>
<p class="ld-priv">Mars uses these details only to contact you about property.</p><a class="ld-skip" data-direct target="_blank" rel="noopener">Continue to WhatsApp without leaving details</a></form>`;
  document.body.appendChild(dlg);
  const form = $('form', dlg), msg = $('.form-msg', dlg); let cur = { kind: 'whatsapp' };
  const tomorrow = () => { const d = new Date(Date.now() + 864e5); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10) };

  function open(kind, extra = {}, href) {
    const k = KINDS[kind]; cur = { kind, ...(k.block ? { block: k.block } : {}), ...extra };
    $('h2', dlg).textContent = extra.block && kind === 'payment_plan' ? `${extra.block} plan` : k.h; $('.ld-p', dlg).textContent = k.p; $('button[type=submit] span', dlg).textContent = k.b;
    $('.ld-day', dlg).hidden = kind !== 'site_visit'; form.visit_on.min = tomorrow(); if (kind !== 'site_visit') form.visit_on.value = '';
    const s = $('.ld-skip', dlg); s.hidden = kind !== 'whatsapp'; s.href = href || `https://wa.me/${WA}`; msg.textContent = '';
    $('button[type=submit]', dlg).disabled = false; dlg.showModal(); form.name.focus();
  }
  $('.ld-x', dlg).onclick = () => dlg.close();
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close() });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (form.elements.website.value) return dlg.close();
    const f = form.elements, o = { ...cur, name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), visit_on: f.visit_on.value }, bad = check(o);
    if (bad) { msg.textContent = bad[1]; f[bad[0]].focus(); return }
    if (o.visit_on && o.visit_on < tomorrow()) { msg.textContent = 'Please choose a day from tomorrow onward.'; f.visit_on.focus(); return }
    const b = $('button[type=submit]', dlg); b.disabled = true; if (!await send(o, msg)) b.disabled = false;
  });

  // any price-list, visit or plan button, and every plain WhatsApp link
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead],a[href*="wa.me/"]'); if (!t || 'direct' in t.dataset) return;
    if (!t.dataset.lead && store.get('mars-sent')) return;
    e.preventDefault(); e.stopPropagation();
    if (t.dataset.lead === 'payment_plan') return open('payment_plan', { block: $('#calcTabs [aria-selected=true]')?.textContent });
    open(t.dataset.lead || 'whatsapp', {}, t.href);
  }, true);

  // the form in the "Book a visit" section
  const lf = $('#leadForm');
  lf.addEventListener('submit', async (e) => {
    e.preventDefault(); const f = lf.elements, m = $('#formMsg'); if (f.website.value) return;
    const o = { kind: 'site_visit', name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(), block: f.block.value, interest: f.interest.selectedOptions[0].text, country: f.overseas.value.trim(), visit_on: f.visit_on.value }, bad = check(o);
    if (bad) { m.textContent = bad[1]; f[bad[0]].focus(); return }
    if (o.visit_on && o.visit_on < tomorrow()) { m.textContent = 'Please choose a day from tomorrow onward.'; f.visit_on.focus(); return }
    const b = $('button[type=submit]', lf); b.disabled = true; if (!await send(o, m)) b.disabled = false;
  });
  lf.elements.visit_on.min = tomorrow();
})();
