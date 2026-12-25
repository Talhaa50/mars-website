'use strict';
const sb = supabase.createClient('https://vrcgvpwjyyjdnywhlczb.supabase.co', 'sb_publishable_161zRK7wwQ2g-ipCG8gmAg_ZD3IQL0q');
const $ = (s, r = document) => r.querySelector(s), esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WANT = { price_list: 'Full price list', site_visit: 'Free site visit', payment_plan: 'Payment plan', whatsapp: 'WhatsApp chat' }, ST = ['New', 'Called', 'Visit', 'Booked', 'Lost'];
const TZ = 'Asia/Karachi', when = (t) => new Date(t).toLocaleString('en-GB', { timeZone: TZ, day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }), day = (d) => new Date(d + 'T12:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
const local = (p) => p.replace(/^\+92(3\d\d)(\d{7})$/, '0$1 $2'), due = (l) => l.follow_up && l.follow_up <= today() && !['Booked', 'Lost'].includes(l.status);
let leads = [], tab = 'All', known = null, timer, chan;
const bar = (t, hot) => { $('#bar').textContent = t; $('#bar').classList.toggle('new', !!hot) };

const FILTERS = { All: () => true, 'Follow up': due, ...Object.fromEntries(ST.map((s) => [s, (l) => l.status === s])) };
function draw() {
  $('#tabs').innerHTML = Object.keys(FILTERS).map((k) => `<button data-t="${k}" aria-pressed="${k === tab}">${k} (${leads.filter(FILTERS[k]).length})</button>`).join('');
  const q = $('#q').value.trim().toLowerCase(), qd = q.replace(/\D/g, '').replace(/^0/, ''), L = leads.filter(FILTERS[tab]).filter((l) => !q || [l.name, l.block, l.email, l.source].some((v) => v?.toLowerCase().includes(q)) || qd.length > 2 && l.phone.includes(qd));
  $('#list').innerHTML = L.map((l) => `<article class="lead"><h2>${esc(l.name)}</h2><span class="st ${l.status}">${l.status}</span><p class="want">${WANT[l.kind]}${l.block ? ` · ${esc(l.block)}` : ''}${l.visit_on ? ` · ${day(l.visit_on)}` : ''}</p><p>${esc(local(l.phone))} · ${when(l.created_at)} · from ${esc(l.source || 'Direct')}</p>${l.follow_up ? `<p class="${due(l) ? 'due' : ''}">Follow up ${day(l.follow_up)}</p>` : ''}<div class="go"><a class="btn" href="tel:${esc(l.phone)}">Call</a><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${l.phone.replace(/\D/g, '')}">WhatsApp</a><button data-open="${l.id}">Details</button></div></article>`).join('') || `<p class="empty">${leads.length ? 'No leads match this filter.' : 'No leads yet. New inquiries from the website appear here.'}</p>`;
}
function beep() { try { const c = new AudioContext(), g = c.createGain(); g.connect(c.destination); g.gain.value = .12; [660, 880].forEach((f, n) => { const o = c.createOscillator(); o.frequency.value = f; o.connect(g); o.start(c.currentTime + n * .18); o.stop(c.currentTime + n * .18 + .15) }) } catch {} }
async function load() {
  const out = []; for (let a = 0; ; a += 1000) { const { data, error } = await sb.from('leads').select('*').order('id', { ascending: false }).range(a, a + 999); if (error) return bar('Could not load leads. Check your internet connection.'); out.push(...data); if (data.length < 1000) break }
  leads = out; const fresh = known ? leads.filter((l) => !known.has(l.id)) : []; known = new Set([...(known || []), ...leads.map((l) => l.id)]);
  if (fresh.length) { const l = fresh[0], t = fresh.length > 1 ? `${fresh.length} new leads` : `New lead: ${l.name}, ${WANT[l.kind]}`; bar(t, true); beep(); if (window.Notification?.permission === 'granted') try { new Notification(t, { body: local(l.phone), tag: 'lead' + l.id }) } catch {} }
  else if (!$('#bar').classList.contains('new')) bar(`${leads.length} lead${leads.length === 1 ? '' : 's'} saved. New ones appear by themselves.`);
  draw();
}
async function openLead(id) {
  const l = leads.find((x) => x.id === id), d = $('#one'); if (!l) return;
  const { data: notes, error } = await sb.from('lead_notes').select('*').eq('lead_id', id).order('id', { ascending: false });
  d.innerHTML = `<div class="top"><h1>${esc(l.name)}</h1><button data-x>Close</button></div><dl>${[['Wants', WANT[l.kind]], ['Interest', l.interest], ['Block', l.block], ['Visit day', l.visit_on && day(l.visit_on)], ['Number', local(l.phone)], ['Email', l.email], ['Lives in', l.country], ['Came from', l.source], ['Received', when(l.created_at)]].filter((r) => r[1]).map(([a, b]) => `<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
<form><div class="two"><label>Status<select name="status">${ST.map((s) => `<option${s === l.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label><label>Follow up on<input type="date" name="follow_up" value="${l.follow_up || ''}"></label></div><label>Add a note<textarea name="note" rows="2" maxlength="1000"></textarea></label><p class="err" role="alert"></p><div class="foot"><button type="button" data-del>Delete</button><button class="pri">Save</button></div></form>
<ul>${error ? '<li>Notes could not be loaded.</li>' : notes.map((n) => `<li>${esc(n.body)}<small>${when(n.created_at)} · ${esc(n.author)}</small></li>`).join('')}</ul>`;
  if (!d.open) d.showModal(); $('[data-x]', d).onclick = () => d.close();
  const err = (e) => { $('.err', d).textContent = e ? 'Not saved. Please try again.' : ''; return !!e };
  $('form', d).onsubmit = async (e) => { e.preventDefault(); const f = e.target, body = f.note.value.trim(), b = $('.pri', d); b.disabled = true;
    const u = await sb.from('leads').update({ status: f.status.value, follow_up: f.follow_up.value || null }).eq('id', id).select('id'); if (err(u.error || !u.data?.length)) return b.disabled = false;
    if (body) { const n = await sb.from('lead_notes').insert({ lead_id: id, body }); if (err(n.error)) return b.disabled = false } d.close(); load() };
  const del = $('[data-del]', d); del.onclick = async () => { if (del.textContent === 'Delete') { del.textContent = 'Delete for good?'; return } const r = await sb.from('leads').delete().eq('id', id); if (!err(r.error)) { d.close(); load() } };
}
$('#tabs').onclick = (e) => { const t = e.target.dataset.t; if (t) { tab = t; draw() } };
$('#q').oninput = draw; $('#list').onclick = (e) => { const i = e.target.dataset.open; if (i) { $('#bar').classList.remove('new'); openLead(+i) } };
$('#csv').onclick = () => { const K = ['created_at', 'name', 'phone', 'email', 'kind', 'block', 'interest', 'country', 'visit_on', 'source', 'status', 'follow_up'], c = (v) => `"${String(v ?? '').replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`, a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + [K.join(), ...leads.map((l) => K.map((k) => c(l[k])).join())].join('\r\n')], { type: 'text/csv' })); a.download = `mars-leads-${today()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3) };
$('#out').onclick = () => sb.auth.signOut();
const nb = $('#notify'); nb.hidden = !window.Notification || Notification.permission !== 'default'; nb.onclick = async () => { await Notification.requestPermission(); nb.hidden = Notification.permission !== 'default' };
$('#loginForm').onsubmit = async (e) => { e.preventDefault(); const f = e.target; $('.err', f).textContent = ''; const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }); if (error) $('.err', f).textContent = error.status === 400 ? 'Wrong email or password.' : 'Could not sign in. Please try again.'; else f.password.value = '' };
let user; sb.auth.onAuthStateChange((_, s) => { const id = s?.user?.id; if (id === user && known !== null) return; user = id; $('#login').hidden = !!s; $('#app').hidden = !s; clearInterval(timer); if (chan) sb.removeChannel(chan), chan = null;
  if (!s) { leads = []; known = new Set(); $('#list').innerHTML = ''; if ($('#one').open) $('#one').close(); return } known = null;
  setTimeout(() => { load(); timer = setInterval(load, 60000); chan = sb.channel('leads').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, load).subscribe() }) });
