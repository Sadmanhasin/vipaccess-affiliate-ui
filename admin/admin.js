/* ==============================================================
   VipAccess TV — Admin panel: shared shell, helpers and SAMPLE data.
   Replace the SAMPLE section with your API calls.
   ============================================================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const fmt = n => Number(n).toLocaleString('en-US');
const usd = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pad2 = n => String(n).padStart(2, '0');
const fmtD = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const fmtDT = d => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase();
const ago = d => { const s = (Date.now() - d) / 1000; if (s < 60) return 'just now'; const m = s / 60, h = m / 60, dd = h / 24; return m < 60 ? `${Math.floor(m)} min ago` : h < 24 ? `${Math.floor(h)} hour${Math.floor(h) > 1 ? 's' : ''} ago` : dd < 30 ? `${Math.floor(dd)} day${Math.floor(dd) > 1 ? 's' : ''} ago` : dd < 365 ? `${Math.floor(dd / 30)} month${Math.floor(dd / 30) > 1 ? 's' : ''} ago` : `${Math.floor(dd / 365)} year${Math.floor(dd / 365) > 1 ? 's' : ''} ago`; };
const sod = (off = 0) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - off); return d; };
const initials = s => s.replace(/@.*/, '').split(/[._\-\s\d]+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
const AVC = ['#E3192D', '#121317', '#8E0A16', '#2A2D35', '#C5111F', '#5C5F69'];
const avColor = s => AVC[[...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % AVC.length];

const ICON = {
  cal: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  del: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  plus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>',
  chev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="m6 9 6 6 6-6"/></svg>',
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/></svg>',
  down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
};

/* ---------------- Shell: sidebar, drawer, toast ---------------- */
const NAV = [
  ['Overview'],
  ['dashboard', 'Dashboard', 'index.html', '<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>'],
  ['Management'],
  ['affiliates', 'Affiliates', 'affiliates.html', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>', 'pending'],
  ['campaigns', 'Campaigns', 'campaigns.html', '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'],
  ['marketing', 'Marketing Pages', 'marketing.html', '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 13h8M8 16h5"/>'],
  ['notice', 'Notice Board', 'notice.html', '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'],
  ['Analytics'],
  ['clicks', 'Clicks', 'clicks.html', '<path d="m9 9 5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5.1M5.1 8l-2.9-.8M14 4.1 12 6M6 12l-1.9 2"/>'],
  ['conversions', 'Conversions', 'conversions.html', '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'],
  ['System'],
  ['admins', 'Admins', 'admins.html', '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'],
];
const ME = { name: 'Super Admin', email: 'admin@vipaccess.tv', role: 'Admin' }; // SAMPLE — from your session

const setOpen = open => { document.body.classList.toggle('side-open', open); const m = $('#menuBtn'); if (m) m.setAttribute('aria-expanded', open); };
function shell(active) {
  const pending = (typeof AFFILIATES !== 'undefined') ? AFFILIATES.filter(a => a.status === 'pending').length : 0;
  // header menu button (each page has its own header)
  const top = $('.top');
  if (top && !$('#menuBtn')) {
    top.insertAdjacentHTML('afterbegin', '<button class="menu-btn" id="menuBtn" aria-label="Open menu" aria-controls="side" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>');
    $('#menuBtn').onclick = () => setOpen(true);
  }
  if ($('#side')) { // sidebar already on screen (in-page navigation): just update it
    $$('#side .nav a').forEach(a => { const on = a.dataset.k === active; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    const ct = $('#side .ct'); if (ct) { ct.textContent = pending; ct.hidden = !pending; }
    PAGE.begin(); return;
  }
  const nav = NAV.map(n => n.length === 1 ? `<div class="nav-h">${n[0]}</div>` :
    `<a href="${n[2]}" data-k="${n[0]}" ${n[0] === active ? 'class="on" aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">${n[3]}</svg><span>${n[1]}</span>${n[4] === 'pending' ? `<b class="ct" title="Pending approval" ${pending ? '' : 'hidden'}>${pending}</b>` : ''}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
<aside class="side" id="side" aria-label="Admin navigation">
  <button class="side-x" id="sideX" aria-label="Close menu"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  <a href="index.html" class="brand" aria-label="VipAccess TV admin — dashboard">
    <img class="brand-logo" src="../assets/logo.png" alt="VipAccess TV" width="186" height="42" />
    <img class="brand-icon" src="../assets/logo-mark.png" alt="VipAccess TV" width="46" height="46" />
    <span class="brand-sub"><i>Admin</i> panel</span>
  </a>
  <nav class="nav">${nav}</nav>
  <div class="side-foot">
    <a href="../index.html" class="switch-p"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg><span>Affiliate panel<small>View as an affiliate</small></span><svg class="go" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
    <div class="me">
      <span class="me-av">${initials(ME.name)}</span>
      <div class="me-t"><b>${esc(ME.name)}</b><small>${esc(ME.email)}</small></div>
      <a href="../portal.html" class="me-out" aria-label="Log out" title="Log out"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M9 16l-4-4 4-4M5 12h11"/></svg></a>
    </div>
  </div>
</aside>
<div class="side-bg" id="sideBg"></div>`);
  document.body.insertAdjacentHTML('beforeend', '<div class="toast" id="toast" role="status"></div>');
  $('#sideBg').onclick = () => setOpen(false);
  $('#sideX').onclick = () => setOpen(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') { setOpen(false); closeModal(); } });
  ROUTER.init();
  PAGE.begin();
}

/* ---------- Page lifecycle: timers & window listeners a page adds are removed when you leave it ---------- */
const PAGE = (() => {
  const _si = window.setInterval.bind(window), _ci = window.clearInterval.bind(window), _ael = window.addEventListener.bind(window), _rel = window.removeEventListener.bind(window);
  let on = false, timers = [], listeners = [];
  window.setInterval = (fn, ms, ...a) => { const id = _si(fn, ms, ...a); if (on) timers.push(id); return id; };
  window.addEventListener = (t, fn, o) => { _ael(t, fn, o); if (on) listeners.push([t, fn, o]); };
  return {
    begin() { on = true; },
    end() { timers.forEach(_ci); listeners.forEach(([t, fn, o]) => _rel(t, fn, o)); timers = []; listeners = []; on = false; },
  };
})();

/* ---------- In-page navigation: links swap the page content instead of reloading the whole page ---------- */
const ROUTER = (() => {
  const base = u => u.split('#')[0];
  let cur = base(location.href);
  const same = u => u.origin === location.origin && u.pathname.replace(/[^/]*$/, '') === location.pathname.replace(/[^/]*$/, '') && /\.html$/.test(u.pathname);
  const loadScript = src => [...document.scripts].some(x => x.src === src) ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.appendChild(s); });
  let busy = 0;
  async function go(url, push) {
    const tk = ++busy; let html;
    try { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw 0; html = await r.text(); } catch { location.href = url; return; } // e.g. opened as file:// → normal load
    if (tk !== busy) return;
    const doc = new DOMParser().parseFromString(html, 'text/html'), app = doc.querySelector('.app');
    if (!app) { location.href = url; return; }
    PAGE.end(); closeModal(); setOpen(false);
    // page styles
    $$('head style').forEach(x => x.remove());
    doc.querySelectorAll('head style').forEach(x => document.head.appendChild(x.cloneNode(true)));
    doc.querySelectorAll('head link[rel=stylesheet]').forEach(l => { if (![...document.querySelectorAll('head link[rel=stylesheet]')].some(x => x.href === l.href)) document.head.appendChild(l.cloneNode(true)); });
    document.title = doc.title;
    if (push) history.pushState({}, '', url);
    cur = base(location.href);
    // content
    const scripts = [...doc.body.querySelectorAll('script')];
    scripts.forEach(x => x.remove());
    $('.app').replaceWith(document.importNode(app, true));
    scrollTo(0, 0);
    for (const sc of scripts) {
      if (sc.src) { if (!/admin\.js$/.test(sc.src)) await loadScript(new URL(sc.getAttribute('src'), url).href); continue; }
      const code = sc.textContent, m = code.match(/^\s*shell\('(\w+)'\);?\s*$/);
      if (m) { shell(m[1]); continue; }
      const s = document.createElement('script'); s.textContent = `(() => {\n${code}\n})();`; document.body.appendChild(s); s.remove();
    }
  }
  return {
    init() {
      document.addEventListener('click', e => {
        const a = e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
        const u = new URL(a.getAttribute('href'), location.href);
        if (!same(u) || u.href.split('#')[0] === location.href.split('#')[0]) return;
        e.preventDefault(); go(u.href, true);
      });
      addEventListener('popstate', () => { if (base(location.href) !== cur) go(location.href, false); });
    },
    go,
  };
})();

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 1900); }

function pageNums(p, n) {
  const s = [...new Set([1, n, p - 1, p, p + 1])].filter(x => x >= 1 && x <= n).sort((a, b) => a - b), out = [];
  s.forEach((x, i) => { if (i && x - s[i - 1] > 1) out.push('…'); out.push(x); });
  return out;
}
function pager(el, page, pages, go) {
  el.innerHTML = pages <= 1 ? '' : `<button data-p="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Previous page">‹</button>` +
    pageNums(page, pages).map(x => x === '…' ? '<span>…</span>' : `<button data-p="${x}" ${x === page ? 'aria-current="page"' : ''}>${x}</button>`).join('') +
    `<button data-p="${page + 1}" ${page === pages ? 'disabled' : ''} aria-label="Next page">›</button>`;
  el.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) go(+b.dataset.p); };
}

/* Modal: openModal(html, onSubmit(form) -> false keeps it open) */
function openModal(html, onSubmit, wide) {
  let bg = $('#md');
  if (!bg) { document.body.insertAdjacentHTML('beforeend', '<div class="md-bg" id="md" role="dialog" aria-modal="true"><form class="md" id="mdForm" novalidate></form></div>'); bg = $('#md'); bg.onclick = e => { if (e.target === bg) closeModal(); }; }
  const f = $('#mdForm'); f.className = 'md' + (wide ? ' wide' : ''); f.innerHTML = html;
  f.onsubmit = e => { e.preventDefault(); if (onSubmit && onSubmit(f) === false) return; closeModal(); };
  $$('#mdForm [data-close]').forEach(b => b.onclick = closeModal);
  bg.classList.add('open'); setTimeout(() => { const i = f.querySelector('input,select,textarea'); i && i.focus(); }, 30);
}
function closeModal() { const bg = $('#md'); if (bg) bg.classList.remove('open'); }
function confirmBox(title, text, okLabel, onOk) {
  openModal(`<h3>${title}</h3><p class="muted" style="font-weight:600">${text}</p><div class="md-f"><button type="button" class="btn ghost" data-close>Cancel</button><button class="btn red">${okLabel}</button></div>`, () => { onOk(); });
}
const selHTML = (id, opts, val, label) => `<div class="sel"><select id="${id}" aria-label="${label || id}">${opts.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t)}</option>`; }).join('')}</select>${ICON.chev}</div>`;

/* Sparkline (inline SVG, single series) */
function spark(vals, color = '#E3192D') {
  const w = 96, h = 32, mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1;
  const pts = vals.map((v, i) => [i / (vals.length - 1) * w, h - 3 - (v - mn) / r * (h - 6)]);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L${w} ${h} L0 ${h}Z" fill="${color}" opacity=".08"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
const delta = (now, prev) => {
  if (!prev) return now ? '<span class="delta up">▲ new</span>' : '<span class="delta flat">— N/A</span>';
  const p = (now - prev) / prev * 100;
  return `<span class="delta ${p > 0 ? 'up' : p < 0 ? 'down' : 'flat'}">${p > 0 ? '▲' : p < 0 ? '▼' : '—'} ${Math.abs(p).toFixed(1)}%</span>`;
};

/* ==============================================================
   SAMPLE DATA — replace with your API
   ============================================================== */
const COUNTRY = { US: 'United States', GB: 'United Kingdom', CA: 'Canada', AU: 'Australia', NL: 'Netherlands', MY: 'Malaysia', SG: 'Singapore', IN: 'India', IL: 'Israel', PT: 'Portugal', DK: 'Denmark', JP: 'Japan', SA: 'Saudi Arabia', HR: 'Croatia', MX: 'Mexico', PK: 'Pakistan', TN: 'Tunisia', AL: 'Albania', NO: 'Norway', UY: 'Uruguay', VN: 'Vietnam', ZA: 'South Africa', NZ: 'New Zealand' };
const affUrl = email => { const a = AFFILIATES.find(x => x.email === email); return a ? 'affiliate.html?id=' + a.id : 'affiliates.html?q=' + encodeURIComponent(email); };
const cc = c => `<span class="cc"><i>${c}</i>${esc(COUNTRY[c] || c)}</span>`;

const CAMPAIGNS = (() => {
  const base = [
    [95, 'EPL SIGNUP', '2026', 'hot', 'Premier League', '#3D1A78', '2025-07-30', '2027-07-30', 10],
    [53, 'PARO VS HANEY', '2026', 'hot', 'Haney vs Paro', '#7A0A14', '2025-03-11', '2054-03-11', 9],
    [64, 'NCAAF SIGNUP', '2026', 'evergreen', 'NCAAF', '#1E2A4A', '2025-03-22', '2039-03-23', 1],
    [52, 'SOCCER SIGNUP', 'Soccer signup', 'evergreen', 'Soccer', '#1F3A2E', '2025-03-11', '2035-03-11', 1],
    [61, 'NBA SIGNUP', '2026', 'evergreen', 'NBA', '#1B2A55', '2025-02-01', '2036-02-01', 1],
    [60, 'NFL SIGNUP', '2026', 'evergreen', 'NFL', '#14213D', '2025-01-15', '2036-01-15', 1],
    [58, 'NHL SIGNUP', '2026', 'evergreen', 'NHL', '#22272F', '2025-01-10', '2036-01-10', 1],
    [57, 'MLB SIGNUP', '2026', 'evergreen', 'MLB', '#0F2B4C', '2025-01-08', '2036-01-08', 1],
    [55, 'UFC SIGNUP', 'Fight nights', 'evergreen', 'UFC', '#1A1A1A', '2024-12-20', '2035-12-20', 1],
    [54, 'BOXING', 'Fight nights', 'evergreen', 'Boxing', '#5A0E16', '2024-12-18', '2035-12-18', 1],
    [50, 'FORMULA 1 SIGNUP', '2026 season', 'evergreen', 'Formula 1', '#2B0B0E', '2024-12-01', '2035-12-01', 1],
    [49, 'CRICKET SIGNUP', '2026', 'evergreen', 'Cricket', '#173B2B', '2024-11-20', '2035-11-20', 1],
    [48, 'INTERNATIONAL RUGBY', 'Six Nations & more', 'evergreen', 'Rugby', '#2F2140', '2024-11-12', '2035-11-12', 1],
    [47, 'MMA SIGNUP', 'Fight nights', 'evergreen', 'MMA', '#24151A', '2024-11-02', '2035-11-02', 1],
    [46, 'RUGBY WC', 'World Cup', 'evergreen', 'Rugby WC', '#1C3326', '2024-10-21', '2035-10-21', 1],
    [45, 'TENNIS SIGNUP', 'Grand Slams', 'evergreen', 'Tennis', '#2C3A12', '2024-10-02', '2035-10-02', 1],
  ];
  return base.map(([id, name, sub, trend, banner, bg, from, to, prio], i) => ({
    id, name, sub, trend, banner, bg, from: new Date(from + 'T00:00:00'), to: new Date(to + 'T00:00:00'), prio,
    commission: 65, type: 'PERCENT', status: 'active',
    created: new Date(from + 'T00:00:00'), updated: new Date(Date.now() - (i < 2 ? 5 : 90 + i * 3) * 864e5),
  }));
})();

const MODERATORS = ['riad.moderator@example.com', 'sajon.moderator@example.com', 'mafia.moderator@example.com'];
const ADMINS = (() => {
  const r = rng(23), people = ['media.hub', 'shova.admin', 'riad.moderator', 'sajon.moderator', 'shahin.admin', 'sakib.admin', 'mafia.moderator', 'bondhon.admin', 'bondhon.ops', 'finance.admin', 'qa.admin'];
  return people.map((p, i) => ({ id: [2, 4, 8, 10, 11, 15, 16, 17, 18, 20, 23][i], email: p + '@example.com', role: p.includes('moderator') ? 'moderator' : 'admin', status: i === 5 ? 'inactive' : 'active', added: new Date(Date.now() - (400 - i * 30 - r() * 20) * 864e5) }));
})();

const AFFILIATES = (() => {
  const r = rng(268);
  const first = ['castasap', 'george.reddit', 'hasan.rhs', 'monirul.m', 'v2test.affiliate', 'rashidul.pro', 'sportsflash24', 'jmeghla', 'eliasmia', 'delowar.hossain', 'emon.hossain', 'irfan.mirza', 'sagor.bd', 'nadia.k', 'tanvir.live', 'arif.streams', 'sabbir.tv', 'mim.sports', 'rakib.media', 'joy.ahmed', 'nayeem.k', 'sumaiya.r', 'fahim.zone', 'shuvo.net', 'rafi.hub', 'tania.s', 'zahid.tv', 'mehedi.ok', 'nusrat.p', 'kamrul.z'];
  const sites = ['jokerguide.sx', 'reddit-sports.net', 'dailytvaccess.com', 'dailyneedit.blogspot.com', 'nfltv.site', 'partidodehoy.info', 'livescore-hub.net', 'streamzone.club', 'matchday.blog', 'kickoffnow.net'];
  const pays = ['Bank', 'Bank', 'Payoneer', 'Crypto', 'Crypto', 'N/A'];
  const out = [];
  for (let i = 0; i < 268; i++) {
    const nm = first[i % first.length] + (i >= first.length ? (Math.floor(i / first.length) + 1) : '');
    const st = i < 8 ? (i === 4 ? 'active' : 'pending') : r() < 0.86 ? 'active' : r() < .5 ? 'pending' : 'inactive';
    const hasWeb = r() > .12;
    out.push({
      id: 300 - i, email: nm + '@example.com', pay: pays[Math.floor(r() * pays.length)],
      web: hasWeb ? 'https://' + sites[Math.floor(r() * sites.length)] : '', skype: hasWeb ? nm.replace(/\./g, '') + '.live' : '', tg: hasWeb ? '@' + nm.replace(/\./g, '_') : '',
      created: new Date(Date.now() - (1 + i * 1.6 + r() * 2) * 864e5), status: st,
      balance: st === 'active' && r() > .55 ? Math.round(r() * 42000) / 100 : 0,
      moderator: MODERATORS[Math.floor(r() * MODERATORS.length)],
      clicks: Math.floor(r() * 4000), conversions: Math.floor(r() * 40),
    });
  }
  // match the live totals: 268 affiliates, 212 active
  let act = out.filter(a => a.status === 'active').length;
  for (let i = 8; i < out.length && act !== 212; i++) { if (act > 212 && out[i].status === 'active') { out[i].status = 'inactive'; act--; } else if (act < 212 && out[i].status !== 'active') { out[i].status = 'active'; act++; } }
  return out;
})();

/* clicks & conversions log (shared by dashboard, clicks, conversions pages) */
const COUPONS = { 'PARO VS HANEY': ['SONKER', '7WINXN'], 'SOCCER SIGNUP': ['SOCCERPASS', '9HAWVK', 'Soccer-2026-Live'], 'FORMULA 1 SIGNUP': ['FFLIVE'], 'UFC SIGNUP': ['UFCBLOG'], 'INTERNATIONAL RUGBY': ['RUGBY-LIVE-NEW'], 'BOXING': ['BOXLIVEBLOG'], 'NFL SIGNUP': ['NFLLIVEBLOG', 'abVy4i'], 'NBA SIGNUP': ['NBABLOG', 'hHKtQe'], 'EPL SIGNUP': ['NYCMARATHON', 'BOXBLOG', 'epllive', 'uLydQ0'], 'NCAAF SIGNUP': ['NCAAFBLOG'], 'NHL SIGNUP': ['6HXLK1'] };
const TREND_DAYS = [2819, 1571, 4956, 18133, 5358, 2344, 964]; // clicks, last 7 days (oldest → today)
const CLICKS = (() => {
  const r = rng(964), out = [], camps = Object.keys(COUPONS), ctry = ['US', 'US', 'US', 'NL', 'NL', 'MY', 'SG', 'IN', 'IL', 'PT', 'PK', 'TN', 'GB', 'CA'];
  for (let d = 0; d < 7; d++) {
    const n = Math.round(TREND_DAYS[6 - d] / (d === 0 ? 1 : 12)); // today in full, older days sampled
    for (let k = 0; k < n; k++) {
      const c = camps[Math.floor(r() * camps.length)], aff = AFFILIATES[Math.floor(r() * 60)];
      const s = sod(d).getTime(), e = d === 0 ? Date.now() : s + 864e5;
      out.push({ campaign: c, coupon: COUPONS[c][Math.floor(r() * COUPONS[c].length)], country: ctry[Math.floor(r() * ctry.length)], ip: `${[40, 52, 16, 209, 197, 223][Math.floor(r() * 6)]}.${Math.floor(r() * 250)}…${Math.floor(r() * 250)}`, affiliate: aff.email, device: ['Desktop', 'Desktop', 'Mobile', 'Bot', 'Desktop', 'Mobile'][Math.floor(r() * 6)], date: new Date(s + r() * (e - s)) });
    }
  }
  return out.sort((a, b) => b.date - a.date);
})();
const CONVERSIONS = (() => {
  const r = rng(974), out = [], camps = Object.keys(COUPONS), ctry = ['US', 'CA', 'GB', 'JP', 'DK', 'SA', 'HR', 'MX', 'US', 'US'];
  const offs = [0.3, 0.7, 1.4, 1.6, 1.8, 2, 2.1, 2.3, 2.6, 2.9, 3.1, 3.3, 3.6, 4.2, 5, 6.4, 8, 9.5, 11, 13, 15, 18, 21, 24, 27];
  offs.forEach((o, i) => {
    const c = i === 0 ? 'NHL SIGNUP' : camps[Math.floor(r() * camps.length)];
    out.push({ id: 9100 - i, commission: i === 0 ? 9.744 : [9.74, 12.99][Math.floor(r() * 2)], affiliate: AFFILIATES[Math.floor(r() * 40)].email, campaign: c, coupon: i === 0 ? '6HXLK1' : COUPONS[c][Math.floor(r() * COUPONS[c].length)], country: ctry[Math.floor(r() * ctry.length)], date: new Date(Date.now() - o * 864e5 - r() * 36e5), payment: r() > .12 ? 'release' : 'hold' });
  });
  return out;
})();
