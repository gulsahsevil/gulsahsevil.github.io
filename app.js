/* ==========================================================
   app.js — Gülşah Sevil dijital portfolyo (saf JavaScript)
   İçerik: js/data.js · Ayarlar: js/config.js
   ========================================================== */
(function () {
'use strict';
const S = window.SITE, C = window.SITE_CONFIG || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* tarayıcı izin vermiyorsa sessizce geç */ } }
};
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- ek arayüz metinleri (data.js'tekilere eklenir) ---- */
const EXTRA = {
  tr: { hero_hello: 'Merhaba, ben', hero_scroll: 'Aşağı kaydır', theatre_next: 'Perde yeni oyunlar için açık', theatre_next2: 'Yeni bir oyun izleyince buraya eklenecek.',
        cat_label: 'Kategori', visited: 'Gezdim', quote_day: 'Bugünün sözü', open: 'Aç', lucky_pick: 'Bugünün önerisi', go_sec: 'Bölüme git',
        results: 'sonuç', pdf_checking: 'Kontrol ediliyor…', gb_sending: 'Gönderiliyor…', gb_need: 'Lütfen bir mesaj yaz.', hobbies_t: 'Hobilerim', tl_t: 'Zaman çizelgem',
        pic_of: 'fotoğraf', play_chord: 'Akor', string: 'Tel', muted_note: 'Sesler tarayıcıda üretilir; kayıt kullanılmaz.', years: 'yıl', cover_alt: 'Kapak' },
  en: { hero_hello: "Hi, I'm", hero_scroll: 'Scroll down', theatre_next: 'The curtain is open for new plays', theatre_next2: 'A new play I watch will be added here.',
        cat_label: 'Category', visited: 'Visited', quote_day: "Today's quote", open: 'Open', lucky_pick: "Today's suggestion", go_sec: 'Go to section',
        results: 'results', pdf_checking: 'Checking…', gb_sending: 'Sending…', gb_need: 'Please write a message.', hobbies_t: 'My hobbies', tl_t: 'My timeline',
        pic_of: 'photo', play_chord: 'Chord', string: 'String', muted_note: 'Sounds are generated in the browser; no recordings are used.', years: 'years', cover_alt: 'Cover' }
};
['tr', 'en'].forEach(l => Object.assign(S.i18n[l], EXTRA[l]));

let lang = store.get('gs-lang', 'tr');
if (lang !== 'tr' && lang !== 'en') lang = 'tr';
const t = k => (S.i18n[lang] && S.i18n[lang][k]) || S.i18n.tr[k] || k;
const L = o => o == null ? '' : (typeof o === 'string' ? o : (o[lang] || o.tr || ''));
const norm = s => String(s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');
const sec = id => S.sections.find(x => x.id === id) || { icon: '✨', color: '#14b8a6' };
const picsFor = k => S.photos.filter(p => p.sec && p.sec.indexOf(k) > -1);
const rand = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- tema ---------- */
function applyTheme(th) {
  document.documentElement.setAttribute('data-theme', th);
  $('#themeIco').textContent = th === 'dark' ? '☀️' : '🌙';
  const m = $('meta[name="theme-color"]'); if (m) m.content = th === 'dark' ? '#0c1a1f' : '#14b8a6';
  $('#btnTheme').setAttribute('aria-label', th === 'dark' ? t('theme_light') : t('theme_dark'));
}
let theme = store.get('gs-theme', null) || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
$('#btnTheme').addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; store.set('gs-theme', theme); applyTheme(theme); });

/* ---------- pencere (dialog) yardımcıları: odak tuzağı + Esc ---------- */
let openDlgEl = null, lastFocus = null;
function openDlg(el, focusSel) {
  lastFocus = document.activeElement; openDlgEl = el; el.hidden = false; document.body.style.overflow = 'hidden';
  const f = (focusSel && $(focusSel, el)) || $('button,input,[href]', el); if (f) setTimeout(() => f.focus(), 30);
}
function closeDlg() {
  if (!openDlgEl) return; openDlgEl.hidden = true; openDlgEl = null; document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (openDlgEl) { closeDlg(); e.preventDefault(); } else if (!$('#drawer').hidden) closeDrawer(); }
  if (e.key === 'Tab' && openDlgEl) {
    const f = $$('button:not([hidden]),input,[href],textarea,select', openDlgEl).filter(x => x.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
  }
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') && !openDlgEl) { e.preventDefault(); openSearch(); }
});

/* ---------- geçişli gezinme ---------- */
const wipe = $('#wipe');
function goTo(id, noWipe) {
  const el = document.getElementById(id); if (!el) return;
  closeDrawer(); if (openDlgEl) closeDlg();
  const jump = () => {
    const root = document.documentElement; root.style.scrollBehavior = 'auto';
    el.scrollIntoView({ block: 'start' }); root.style.scrollBehavior = '';
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* file:// vb. */ }
    const h = $('h2', el); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  };
  if (reduce || noWipe) { jump(); return; }
  wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go');
  setTimeout(jump, 300);
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); goTo(a.getAttribute('data-go')); }
  const b = e.target.closest('a[href^="#"]:not([data-go])');
  if (b && b.getAttribute('href').length > 1) { const id = b.getAttribute('href').slice(1); if (document.getElementById(id)) { e.preventDefault(); goTo(id); } }
});

/* ---------- çekmece menü ---------- */
function openDrawer() { $('#drawer').hidden = false; $('#scrim').hidden = false; $('#btnMenu').setAttribute('aria-expanded', 'true'); $('#drawer a').focus(); }
function closeDrawer() { if ($('#drawer').hidden) return; $('#drawer').hidden = true; $('#scrim').hidden = true; $('#btnMenu').setAttribute('aria-expanded', 'false'); }
$('#btnMenu').addEventListener('click', () => $('#drawer').hidden ? openDrawer() : closeDrawer());
$('#drawerClose').addEventListener('click', () => { closeDrawer(); $('#btnMenu').focus(); });
$('#scrim').addEventListener('click', closeDrawer);

/* ---------- konfeti ---------- */
const cv = $('#confetti'), cx = cv.getContext('2d'); let parts = [], raf = 0;
function confetti(n) {
  if (reduce) return; cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#14b8a6', '#fbbf24', '#ff7a6b', '#ec4899', '#8b5cf6', '#4cc9f0', '#84cc16'];
  for (let i = 0; i < (n || 140); i++) parts.push({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .4, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 6 + Math.random() * 8, c: cols[rand(cols.length)], r: Math.random() * 6, vr: (Math.random() - .5) * .4, life: 120 + rand(60) });
  if (!raf) raf = requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.life-- > 0 && p.y < cv.height + 20);
  parts.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); cx.restore(); });
  raf = parts.length ? requestAnimationFrame(tick) : 0; if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
}

/* ---------- favoriler ---------- */
let favs = store.get('gs-favs', []);
const isFav = k => favs.indexOf(k) > -1;
const heart = k => `<button class="heart" type="button" data-fav="${esc(k)}" aria-pressed="${isFav(k)}" aria-label="${esc(t('fav_add'))}" title="${esc(t('fav_add'))}">♥</button>`;
document.addEventListener('click', e => {
  const h = e.target.closest('.heart[data-fav]'); if (!h) return; e.stopPropagation();
  const k = h.dataset.fav; favs = isFav(k) ? favs.filter(x => x !== k) : favs.concat(k); store.set('gs-favs', favs);
  $$('.heart[data-fav="' + k + '"]').forEach(x => x.setAttribute('aria-pressed', isFav(k)));
  renderFavorites(); if (isFav(k)) confetti(25);
});

/* ---------- bölüm başlıkları ---------- */
function renderHeads() {
  S.sections.forEach(s => {
    const el = document.getElementById(s.id); if (!el) return;
    el.style.setProperty('--c', s.color);
    const h = $('.sec-head', el); if (!h) return;
    h.innerHTML = `<h2 id="h-${s.id}"><span class="ico" aria-hidden="true">${s.icon}</span><span>${esc(t('s_' + s.id))}</span></h2><p>${esc(t('s_' + s.id + '_sub'))}</p>`;
  });
}

/* ---------- statik metinler ---------- */
function applyStatic() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(e => e.setAttribute('aria-label', t(e.dataset.i18nAria)));
  $('#langLbl').textContent = lang === 'tr' ? 'EN' : 'TR';
  $('#bookQ').placeholder = t('search_ph'); $('#lblBookQ').textContent = t('search');
  $('#gq').placeholder = t('search_ph'); $('#gqHint').textContent = t('search_hint');
  $('#lbClose').setAttribute('aria-label', t('lb_close')); $('#lbPrev').setAttribute('aria-label', t('prev')); $('#lbNext').setAttribute('aria-label', t('next'));
  $('#hqPrev').setAttribute('aria-label', t('prev')); $('#hqNext').setAttribute('aria-label', t('next'));
  $('#tlTitle').textContent = t('tl_t'); $('#hobbyTitle').textContent = t('hobbies_t'); $('#playNote').textContent = t('play_note');
  document.title = lang === 'tr' ? 'Gülşah Sevil · Kişisel Dijital Portfolyo' : 'Gülşah Sevil · Personal Digital Portfolio';
  const md = $('meta[name="description"]'); if (md) md.content = lang === 'tr'
    ? "Gülşah Sevil'in kişisel sitesi: sosyal hizmet öğrencisi; edebiyat, şiir, müzik, tiyatro, fotoğraf ve kültür rotalarıyla dolu renkli bir dijital portfolyo."
    : "Gülşah Sevil's personal site: a social work student's colourful digital portfolio full of literature, poetry, music, theatre, photography and culture routes.";
  applyTheme(theme);
}

/* ---------- HERO ---------- */
function buildHero() {
  const n = $('#heroName'); n.innerHTML = '';
  'GÜLŞAH SEVİL'.split('').forEach((ch, i) => {
    const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true');
    if (ch === ' ') { s.className = 'sp'; s.innerHTML = '&nbsp;'; } else s.textContent = ch;
    s.style.animationDelay = (i * 0.06) + 's,' + (i * 0.2) + 's'; n.appendChild(s);
  });
  const deco = $('#heroDeco'); const em = ['📚', '🎭', '🎸', '📷', '🌷', '✨', '🦋', '🪶', '🎵', '🗺️', '☕', '🌿', '🦅', '🎨'];
  deco.innerHTML = em.map((e, i) => `<i style="left:${(i * 37 + 5) % 92}%;top:${(i * 53 + 8) % 86}%;--s:${1.6 + (i % 4) * .7}rem;--d:${5 + (i % 5)}s;--dl:${-i * .7}s">${e}</i>`).join('');
}
function renderHeroStats() {
  $('#heroStats').innerHTML = [['2', t('stat_class')], [S.books.length, t('stat_books')], [S.places.length, t('stat_places')], [S.goals.length, t('stat_goals')]]
    .map(x => `<li><b>${x[0]}</b>${esc(x[1])}</li>`).join('');
}
let wi = 0, wTimer;
function rotateWords() {
  const w = S.words[lang]; const el = $('#heroWord'); el.textContent = w[wi % w.length]; el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; wi++;
}
const HQ = S.quotes.filter(q => /Dostoyevski|Tolstoy/.test(typeof q.who === 'string' ? q.who : ''));
let hqi = 0, hqTimer;
function showHQ(i) {
  hqi = (i + HQ.length) % HQ.length; const q = HQ[hqi]; const bq = $('#hqText');
  bq.style.opacity = 0; setTimeout(() => { bq.textContent = '“' + L(q.text) + '”'; $('#hqWho').textContent = '— ' + q.who + ', ' + L(q.src); bq.style.opacity = 1; }, 180);
  $('#hqDots').innerHTML = HQ.map((_, k) => `<i class="${k === hqi ? 'on' : ''}"></i>`).join('');
}
function startHQ() { clearInterval(hqTimer); if (!reduce) hqTimer = setInterval(() => showHQ(hqi + 1), 9000); }
$('#hqPrev').addEventListener('click', () => { showHQ(hqi - 1); startHQ(); });
$('#hqNext').addEventListener('click', () => { showHQ(hqi + 1); startHQ(); });
$('#btnSurprise').addEventListener('click', () => {
  confetti(180); const ids = S.sections.map(s => s.id).filter(i => i !== 'about'); setTimeout(() => goTo(ids[rand(ids.length)]), 700);
});

/* ---------- menü kapıları + çekmece ---------- */
function renderDoors() {
  $('#doors').innerHTML = S.sections.map(s => `<button class="door reveal" style="--c:${s.color}" data-go="${s.id}"><span class="di" aria-hidden="true">${s.icon}</span><b>${esc(t('s_' + s.id))}</b><small>${esc(t('s_' + s.id + '_sub'))}</small></button>`).join('');
  $('#drawerList').innerHTML = S.sections.map(s => `<li><a href="#${s.id}" data-go="${s.id}" style="--c:${s.color}"><span aria-hidden="true">${s.icon}</span>${esc(t('s_' + s.id))}</a></li>`).join('');
}

/* ---------- şerit: fotoğraf şeridi ---------- */
function stripHTML(key) {
  const list = picsFor(key); if (!list.length) return '';
  return `<div class="pic-strip" data-strip="${key}" role="list" aria-label="${esc(t('sec_photos'))}">` +
    list.map((p, i) => `<button type="button" role="listitem" data-i="${i}" aria-label="${esc(L(p.title))}"><img loading="lazy" decoding="async" src="${esc(p.th)}" alt="${esc(L(p.title))}" ${p.w ? `width="${p.w}" height="${p.h}"` : ''}></button>`).join('') + '</div>';
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pic-strip button'); if (!b) return;
  const key = b.parentElement.dataset.strip; openLB(picsFor(key), +b.dataset.i, b);
});

/* ---------- HAKKIMDA / AKADEMİK / EĞİTİM ---------- */
function renderAbout() {
  $('#aboutBody').innerHTML = S.about.map(c => `<article class="card"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p></article>`).join('');
}
function renderAcademic() {
  const a = S.academic;
  $('#academicBody').innerHTML = `
  <div class="acad-hero">
    <div class="uni-card"><div class="big" aria-hidden="true">🎓</div><h3>${esc(L(a.uni))}</h3><p>${esc(L(a.dept))}</p></div>
    <article class="card"><div class="ci" aria-hidden="true">🤝</div><p>${esc(L(a.note))}</p></article>
  </div>
  <div class="cards">${a.interests.map(c => `<article class="card"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p></article>`).join('')}</div>
  ${stripHTML('zaim')}`;
}
function renderLearning() {
  const stL = { ongoing: t('status_ongoing'), planned: t('status_planned'), done: t('status_done') };
  const ceL = { none: t('cert_none'), planned: t('cert_planned'), done: t('cert_done') };
  $('#coursesBody').innerHTML = S.courses.map(c => `<article class="card"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(L(c.name))}</h3>
    <p><span class="badge">${esc(t('status_label'))}: ${esc(stL[c.status] || c.status)}</span> <span class="badge ${c.cert === 'planned' ? 'warn' : ''}">${esc(t('cert_label'))}: ${esc(ceL[c.cert] || c.cert)}</span></p><p>${esc(L(c.text))}</p></article>`).join('');
  $('#timeline').innerHTML = S.timeline.map((x, i) => `<li data-i="${x.icon}"><button class="tl-btn" aria-expanded="${i === 0}" aria-controls="tl${i}"><span><span class="when">${esc(L(x.when))}</span><strong>${esc(L(x.title))}</strong></span><span aria-hidden="true">${i === 0 ? '−' : '+'}</span></button><div id="tl${i}" class="tl-body ${i === 0 ? 'open' : ''}">${esc(L(x.text))}</div></li>`).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('.tl-btn'); if (!b) return; const body = document.getElementById(b.getAttribute('aria-controls'));
  const open = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', open); body.classList.toggle('open', open); b.lastElementChild.textContent = open ? '−' : '+';
});

/* ---------- EDEBİYAT ---------- */
const bf = { author: 'all', status: 'all', q: '' };
const author = id => S.authors.find(a => a.id === id) || { name: id, years: '', bio: '', color: '#555' };
function coverHTML(b, big) {
  const a = author(b.author);
  if (b.cover) return `<div class="cover" style="background:${b.color}"><img src="${esc(b.cover)}" alt="${esc(t('cover_alt'))}: ${esc(b.title)}" onerror="this.remove()"></div>`;
  return `<div class="cover" style="background:linear-gradient(160deg,${b.color},#000 160%)" role="img" aria-label="${esc(t('cover_alt'))}: ${esc(b.title)}"><i>${esc(a.name)}</i><div class="orn" aria-hidden="true">${a.id === 'tolstoy' ? '🌾' : '🕯️'}</div><b>${esc(b.title)}</b></div>`;
}
function renderLiterature() {
  $('#authorsBody').innerHTML = S.authors.map(a => `<button class="author reveal" type="button" data-author="${a.id}" aria-pressed="${bf.author === a.id}"><span class="av" style="background:${a.color}" aria-hidden="true">${esc(a.name[0])}</span><span><h3>${esc(a.name)}</h3><small>${esc(a.years)}</small><p>${esc(L(a.bio))}</p></span></button>`).join('');
  const cnt = f => S.books.filter(f).length;
  $('#bookAuthorChips').innerHTML = `<button class="chip" aria-pressed="${bf.author === 'all'}" data-a="all">${esc(t('all'))} (${S.books.length})</button>` + S.authors.map(a => `<button class="chip" aria-pressed="${bf.author === a.id}" data-a="${a.id}">${esc(a.name)} (${cnt(b => b.author === a.id)})</button>`).join('');
  $('#bookStatusChips').innerHTML = [['all', t('all')], ['read', t('status_read')], ['want', t('status_want')]].map(s => `<button class="chip" aria-pressed="${bf.status === s[0]}" data-s="${s[0]}">${esc(s[1])}${s[0] !== 'all' ? ' (' + cnt(b => b.status === s[0]) + ')' : ''}</button>`).join('');
  drawShelf();
}
function drawShelf() {
  const q = norm(bf.q);
  const list = S.books.filter(b => (bf.author === 'all' || b.author === bf.author) && (bf.status === 'all' || b.status === bf.status) && (!q || norm(b.title + ' ' + author(b.author).name + ' ' + L(b.blurb)).indexOf(q) > -1));
  $('#bookShelf').innerHTML = list.length ? list.map(b => `<div class="bookw" style="position:relative">${heart('book:' + b.id)}<button class="book" type="button" data-book="${b.id}">${coverHTML(b)}<div class="meta">${esc(b.title)}<br><span class="st">${b.status === 'read' ? '✅ ' + esc(t('status_read')) : '🔖 ' + esc(t('status_want'))}</span></div></button></div>`).join('') : `<p class="empty">${esc(t('books_empty'))}</p>`;
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-author]'); if (a) { bf.author = bf.author === a.dataset.author ? 'all' : a.dataset.author; renderLiterature(); return; }
  const ca = e.target.closest('#bookAuthorChips .chip'); if (ca) { bf.author = ca.dataset.a; renderLiterature(); return; }
  const cs = e.target.closest('#bookStatusChips .chip'); if (cs) { bf.status = cs.dataset.s; renderLiterature(); return; }
  const bk = e.target.closest('[data-book]'); if (bk) openBook(bk.dataset.book, bk);
});
$('#bookQ').addEventListener('input', e => { bf.q = e.target.value; drawShelf(); });
function openBook(id, opener) {
  const b = S.books.find(x => x.id === id); if (!b) return; const a = author(b.author);
  $('#mBody').innerHTML = `<div class="m-head">${coverHTML(b)}<div style="flex:1;min-width:200px"><h3 id="mTitle">${esc(b.title)}</h3>
    <p><span class="badge">${esc(t('author'))}: ${esc(a.name)}</span> <span class="badge">${esc(t('year'))}: ${b.year}</span> <span class="badge">${b.status === 'read' ? '✅ ' + esc(t('status_read')) : '🔖 ' + esc(t('status_want'))}</span></p>
    <p>${esc(L(b.blurb))}</p></div></div>
    <div class="m-sec" style="--c:${b.color}"><h4>💭 ${esc(t('my_comment'))}</h4>${L(b.comment) ? `<p>${esc(L(b.comment))}</p>` : `<p class="empty">${esc(t('comment_empty'))}</p>`}</div>
    <div class="m-sec" style="--c:${a.color}"><h4>✍️ ${esc(a.name)} <small>(${esc(a.years)})</small></h4><p>${esc(L(a.bio))}</p></div>`;
  openDlg($('#modal'), '#mClose'); if (opener) lastFocus = opener;
}
$('#mClose').addEventListener('click', closeDlg);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeDlg(); });

/* ---------- ŞİİR ---------- */
function renderPoetry() {
  $('#poemBody').innerHTML = S.poems.map(p => `<article class="card poem reveal">${heart('poem:' + p.id)}<div class="ci" aria-hidden="true">${p.icon}</div><h3>${esc(p.title)}</h3><p><strong>${esc(p.poet)}</strong> <small>(${esc(p.years)})</small></p><p>${esc(L(p.intro))}</p>
    <div class="m-sec" style="--c:#6d83c9"><h4>💭 ${esc(t('my_comment'))}</h4>${L(p.comment) ? `<p>${esc(L(p.comment))}</p>` : `<p class="empty">${esc(t('comment_empty'))}</p>`}</div></article>`).join('');
  $('#fikretBody').innerHTML = `<h3>🏛️ ${esc(t('s_route'))}</h3><p>${esc(L(S.fikretVisit))}</p>${stripHTML('poetry')}`;
}

/* ---------- MÜZİK ---------- */
function renderMusic() {
  const m = S.music;
  $('#musicBody').innerHTML = `<div class="music-grid reveal"><button class="vinyl" id="vinyl" type="button" aria-pressed="false" aria-label="${esc(m.artist)}"><span aria-hidden="true">🎵</span></button>
   <div><h3 style="font-family:var(--serif);font-size:2rem;margin:0">${esc(m.artist)}</h3><p>${esc(L(m.text))}</p>
   <div class="song">🎶 ${esc(m.fav)}</div> <span class="hwrap">${heart('music:kol')}</span>
   <div class="links">${m.links.map(l => `<a class="btn btn-main btn-sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label)} (${esc(t('ext'))})">${l.icon} ${esc(l.label)} ↗</a>`).join('')}</div>
   ${L(m.comment) ? `<div class="m-sec"><h4>💭 ${esc(t('my_comment'))}</h4><p>${esc(L(m.comment))}</p></div>` : ''}</div></div>${stripHTML('music')}`;
  const v = $('#vinyl'); v.addEventListener('click', () => { const on = !v.classList.contains('on'); v.classList.toggle('on', on); v.setAttribute('aria-pressed', on); if (on) confetti(30); });
}

/* ---------- TİYATRO ---------- */
function renderTheatre() {
  const items = S.theatre.map((p, pi) => {
    const imgs = (p.poster ? [p.poster] : []).concat(p.photos || []);
    return `<article class="play reveal"><div class="tk">🎟️ ${esc(t('s_theatre'))}</div><h3>${esc(p.title)}</h3>
    <p>${p.cast ? esc(t('theatre_cast')) + ': <strong>' + esc(p.cast) + '</strong>' : ''}${p.venue ? ' · ' + esc(t('theatre_venue')) + ': ' + esc(p.venue) : ''}${p.date ? ' · ' + esc(t('theatre_date')) + ': ' + esc(p.date) : ''}</p>
    ${imgs.length ? `<div class="pics">${imgs.map((s, i) => `<button type="button" data-play="${pi}" data-i="${i}" aria-label="${esc(p.title)} ${i + 1}"><img loading="lazy" src="${esc(s)}" alt="${esc(p.title)}" onerror="this.closest('button').remove()"></button>`).join('')}</div>` : ''}
    ${L(p.comment) ? `<p>💭 ${esc(L(p.comment))}</p>` : ''}</article>`;
  }).join('');
  $('#theatreBody').innerHTML = items + `<article class="play empty-play reveal"><div><div style="font-size:3rem" aria-hidden="true">🎭</div><h3 style="font-family:var(--serif)">${esc(t('theatre_next'))}</h3><p>${esc(t('theatre_next2'))}</p></div></article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-play]'); if (!b) return; const p = S.theatre[+b.dataset.play];
  const imgs = (p.poster ? [p.poster] : []).concat(p.photos || []).map(s => ({ src: s, th: s, title: p.title, desc: L(p.comment), date: p.date }));
  openLB(imgs, +b.dataset.i, b);
});

/* ---------- FOTOĞRAF GALERİSİ + LIGHTBOX ---------- */
let pcat = 'all';
function renderPhotos() {
  const n = id => S.photos.filter(p => id === 'all' || p.cat === id).length;
  $('#photoChips').innerHTML = [{ id: 'all', label: { tr: t('all_photos'), en: t('all_photos') } }].concat(S.photoCats).filter(c => n(c.id) > 0 || c.id === 'all')
    .map(c => `<button class="chip" data-pc="${c.id}" aria-pressed="${pcat === c.id}">${esc(L(c.label))} (${n(c.id)})</button>`).join('');
  drawPhotos();
}
function visiblePhotos() { return S.photos.filter(p => pcat === 'all' || p.cat === pcat); }
function drawPhotos() {
  const list = visiblePhotos();
  $('#photoGrid').innerHTML = list.length ? list.map((p, i) => `<button class="ph" type="button" data-pi="${i}" style="animation-delay:${Math.min(i, 14) * 25}ms"><img loading="lazy" decoding="async" src="${esc(p.th || p.src)}" alt="${esc(L(p.title))}" ${p.w ? `width="${p.w}" height="${p.h}"` : ''} onerror="this.closest('button').remove()"><span>${esc(L(p.title))}</span></button>`).join('') : `<p class="empty">${esc(t('photo_soon'))}</p>`;
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-pc]'); if (c) { pcat = c.dataset.pc; renderPhotos(); return; }
  const p = e.target.closest('.ph'); if (p) openLB(visiblePhotos(), +p.dataset.pi, p);
});
let lbList = [], lbI = 0;
function openLB(list, i, opener) { lbList = list; lbI = i; showLB(); openDlg($('#lb'), '#lbClose'); if (opener) lastFocus = opener; }
function showLB() {
  const p = lbList[lbI]; if (!p) return; const img = $('#lbImg'); img.src = p.src; img.alt = L(p.title);
  const cat = S.photoCats.find(c => c.id === p.cat);
  $('#lbCap').innerHTML = `<strong>${esc(L(p.title))}</strong>${L(p.desc) ? '<small>' + esc(L(p.desc)) + '</small>' : ''}<small>${cat ? esc(L(cat.label)) : ''}${p.date ? ' · ' + esc(p.date) : ''} · ${lbI + 1} ${esc(t('lb_of'))} ${lbList.length}</small>`;
  $('#lbPrev').hidden = $('#lbNext').hidden = lbList.length < 2;
}
const lbStep = d => { lbI = (lbI + d + lbList.length) % lbList.length; showLB(); };
$('#lbPrev').addEventListener('click', () => lbStep(-1)); $('#lbNext').addEventListener('click', () => lbStep(1)); $('#lbClose').addEventListener('click', closeDlg);
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') closeDlg(); });
document.addEventListener('keydown', e => { if (openDlgEl && openDlgEl.id === 'lb') { if (e.key === 'ArrowLeft') lbStep(-1); if (e.key === 'ArrowRight') lbStep(1); } });
(function swipe() { let x0 = null; const lb = $('#lb'); lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); x0 = null; }); })();

/* ---------- KÜLTÜR HARİTASI (Leaflet + OpenStreetMap) ---------- */
let map = null, layer = null, mcat = 'all', leafletState = 'idle';
const pls = () => S.places.filter(p => mcat === 'all' || p.cat === mcat);
function renderPlaces() {
  $('#placeChips').innerHTML = [{ id: 'all', label: { tr: t('all'), en: t('all') } }].concat(S.placeCats).map(c => `<button class="chip" data-mc="${c.id}" aria-pressed="${mcat === c.id}">${esc(L(c.label))}</button>`).join('');
  const list = pls();
  $('#placeList').innerHTML = list.length ? list.map(p => {
    const cat = S.placeCats.find(c => c.id === p.cat);
    return `<div class="card place reveal" style="position:relative">${heart('place:' + p.id)}<button type="button" class="place" data-place="${p.id}" style="all:unset;cursor:pointer;display:block;width:100%"><div class="ci" aria-hidden="true">${p.icon}</div><span class="tag">${cat ? esc(L(cat.label)) : ''}${p.visited ? ' · ✅ ' + esc(t('route_visited')) : ''}</span><h3>${esc(L(p.name))}</h3><p>${esc(L(p.text))}</p></button></div>`;
  }).join('') : `<p class="empty">${esc(t('route_empty'))}</p>`;
  if (map) drawMarkers();
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-mc]'); if (c) { mcat = c.dataset.mc; renderPlaces(); return; }
  const p = e.target.closest('[data-place]'); if (p && map) { const pl = S.places.find(x => x.id === p.dataset.place); map.flyTo([pl.lat, pl.lng], 13); $('#map').scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }
});
function drawMarkers() {
  if (!window.L || !map) return; if (layer) layer.remove(); layer = L.layerGroup().addTo(map);
  const list = pls(); list.forEach(p => {
    const ic = L.divIcon({ className: '', html: `<div class="pin"><span>${p.icon}</span></div>`, iconSize: [38, 38], iconAnchor: [19, 38], popupAnchor: [0, -34] });
    L.marker([p.lat, p.lng], { icon: ic, title: L(p.name), alt: L(p.name) }).addTo(layer).bindPopup(`<strong>${esc(L(p.name))}</strong><br>${esc(L(p.text))}`);
  });
  if (list.length) map.fitBounds(L.latLngBounds(list.map(p => [p.lat, p.lng])).pad(.25), { maxZoom: 12 });
}
function loadMap() {
  if (leafletState !== 'idle') return; leafletState = 'loading';
  const fail = () => { leafletState = 'fail'; const m = $('#mapMsg'); m.hidden = false; m.textContent = t('map_fail'); m.style.padding = '1rem'; };
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
  const js = document.createElement('script'); js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
  js.onload = () => { try { map = L.map('map', { scrollWheelZoom: false }).setView([40.9, 31], 6); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map); drawMarkers(); leafletState = 'ok'; } catch (e) { fail(); } };
  js.onerror = fail; document.head.appendChild(js);
  setTimeout(() => { if (leafletState === 'loading') fail(); }, 12000);
}

/* ---------- BEŞİKTAŞ ---------- */
let eagles = 0;
function renderBjk() {
  const b = S.besiktas;
  const list = (arr, isObj) => arr.length ? `<ul>${arr.map(x => `<li>${esc(isObj ? L(x) : x)}</li>`).join('')}</ul>` : `<p class="empty">${esc(t('bjk_empty'))}</p>`;
  $('#bjkBody').innerHTML = `<div class="bjk-grid reveal">
   <div class="bjk-side"><h3>🦅 ${esc(t('s_besiktas'))}</h3>
     <button class="eagle" id="eagle" type="button" aria-label="${esc(t('bjk_chant'))}">🦅</button>
     <p style="text-align:center"><small>${esc(t('bjk_chant'))}</small><br><strong>${esc(t('eagle_count'))}: <span id="eagleN">${eagles}</span></strong></p>
     <div class="kv"><span>${esc(t('bjk_founded'))}: ${esc(b.founded)}</span><span>${esc(t('bjk_colors'))}: ${esc(t('bjk_colors_v'))}</span><span>${esc(t('bjk_mascot'))}: ${esc(t('bjk_mascot_v'))}</span></div></div>
   <div class="bjk-side w"><h3>⚽ ${esc(t('bjk_players'))}</h3>${list(b.players)}<h3>🏟️ ${esc(t('bjk_matches'))}</h3>${list(b.matches, true)}<h3>💭 ${esc(t('bjk_thoughts'))}</h3>${L(b.thoughts) ? `<p>${esc(L(b.thoughts))}</p>` : `<p class="empty">${esc(t('bjk_empty'))}</p>`}</div></div>`;
  $('#eagle').addEventListener('click', e => { const el = e.currentTarget; el.classList.remove('fly'); void el.offsetWidth; el.classList.add('fly'); $('#eagleN').textContent = ++eagles; if (eagles % 5 === 0) confetti(60); });
}

/* ---------- KARABÜK / HOBİLER ---------- */
function renderKarabuk() {
  $('#karabukBody').innerHTML = `<div class="cards">${S.karabuk.map(c => `<article class="card reveal"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p></article>`).join('')}</div>${stripHTML('karabuk')}`;
}
function renderHobbies() {
  $('#hobbyBody').innerHTML = S.hobbies.map(c => `<article class="card reveal"><div class="ci" aria-hidden="true">${c.icon}</div><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p></article>`).join('');
}

/* ---------- GİTAR (Web Audio — kayıt yok, sesler tarayıcıda üretilir) ---------- */
const OPEN = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63]; /* E A D G B e */
const SN = ['E', 'A', 'D', 'G', 'B', 'e'];
let actx = null, chord = 'Am';
function tone(f) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    const now = actx.currentTime, g = actx.createGain(), flt = actx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.setValueAtTime(3200, now); flt.frequency.exponentialRampToValueAtTime(500, now + 1.4);
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.35, now + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    [['triangle', 1, 1], ['sine', 2, .35], ['sawtooth', 1.003, .12]].forEach(o => { const os = actx.createOscillator(); os.type = o[0]; os.frequency.value = f * o[1]; const og = actx.createGain(); og.gain.value = o[2]; os.connect(og); og.connect(flt); os.start(now); os.stop(now + 1.9); });
    flt.connect(g); g.connect(actx.destination);
  } catch (e) { /* ses desteklenmiyorsa sessizce geç */ }
}
const freq = (i, fret) => OPEN[i] * Math.pow(2, fret / 12);
function renderGuitar() {
  const shape = S.chords[chord];
  const rows = [5, 4, 3, 2, 1, 0].map(i => { const fr = shape[i];
    return `<button class="gstring" type="button" data-str="${i}" aria-label="${esc(t('string'))} ${SN[i]}${fr < 0 ? ' ×' : fr === 0 ? ' (0)' : ' (' + fr + ')'}"><span class="nm">${SN[i]} ${fr < 0 ? '×' : fr === 0 ? '○' : ''}</span>${[1, 2, 3, 4, 5].map(f => `<span class="fret">${fr === f ? '<span class="dot">' + f + '</span>' : ''}</span>`).join('')}</button>`; }).join('');
  $('#guitarBody').innerHTML = `<h3 style="font-family:var(--serif);margin:.1rem 0 .6rem">🎸 ${esc(t('guitar_play'))}</h3>
   <div class="chord-row" role="group" aria-label="${esc(t('play_chord'))}">${Object.keys(S.chords).map(k => `<button class="chip" type="button" data-chord="${k}" aria-pressed="${k === chord}">${k}</button>`).join('')}</div>
   <div class="neck">${rows}</div><div class="tools-row"><button class="btn btn-fun btn-sm" id="strum" type="button">🎶 ${esc(t('guitar_strum'))}</button><small>${esc(t('muted_note'))}</small></div>`;
}
document.addEventListener('click', e => {
  const c = e.target.closest('[data-chord]'); if (c) { chord = c.dataset.chord; renderGuitar(); setTimeout(strum, 80); return; }
  const s = e.target.closest('.gstring'); if (s) { const i = +s.dataset.str, fr = S.chords[chord][i]; s.classList.remove('vib'); void s.offsetWidth; s.classList.add('vib'); tone(freq(i, fr < 0 ? 0 : fr)); return; }
  if (e.target.closest('#strum')) strum();
});
function strum() { S.chords[chord].forEach((fr, i) => { if (fr >= 0) setTimeout(() => { tone(freq(i, fr)); const el = $('.gstring[data-str="' + i + '"]'); if (el) { el.classList.remove('vib'); void el.offsetWidth; el.classList.add('vib'); } }, i * 85); }); }

/* ---------- HEDEFLER ---------- */
const NEXT = { todo: 'progress', progress: 'done', done: 'todo' };
let goalState = store.get('gs-goals', {});
const gs = g => goalState[g.id] || g.status;
function renderGoals() {
  const lab = { todo: t('status_todo'), progress: t('status_progress'), done: t('status_done') };
  const d = S.goals.filter(g => gs(g) === 'done').length, pct = Math.round(d / S.goals.length * 100);
  $('#goalsBody').innerHTML = `<p><strong>${d}/${S.goals.length}</strong> ${esc(t('goals_done'))}</p><div class="meter" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>
   <div class="goal-list">${S.goals.map(g => `<button class="goal reveal" type="button" data-goal="${g.id}" data-s="${gs(g)}"><span class="gi" aria-hidden="true">${g.icon}</span><span class="gt">${esc(L(g.title))}</span><span class="gs">${gs(g) === 'done' ? '✅ ' : gs(g) === 'progress' ? '🚧 ' : '📝 '}${esc(lab[gs(g)])}</span></button>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-goal]'); if (!b) return; const g = S.goals.find(x => x.id === b.dataset.goal); goalState[g.id] = NEXT[gs(g)]; store.set('gs-goals', goalState);
  renderGoals(); if (goalState[g.id] === 'done') confetti(90); const nb = $('[data-goal="' + g.id + '"]'); if (nb) nb.focus();
});

/* ---------- GÜNÜN SÖZÜ ---------- */
const doy = () => { const n = new Date(), s = new Date(n.getFullYear(), 0, 0); return Math.floor((n - s) / 864e5); };
let qi = doy() % S.quotes.length;
function renderQuote() {
  const q = S.quotes[qi];
  $('#quoteBody').innerHTML = `<div class="quote-card reveal"><small>${esc(t('quote_day'))}</small><blockquote id="qText">“${esc(L(q.text))}”</blockquote><cite>— ${esc(L(q.who))}</cite>
   <div class="q-src">${esc(t('quote_source'))}: ${esc(L(q.src))}${q.free ? ' · ' + esc(t('quote_note')) : ''}</div>
   <div class="row"><button class="btn btn-sm" id="qNew" type="button">🔄 ${esc(t('quote_new'))}</button><button class="btn btn-sm" id="qCopy" type="button">📋 ${esc(t('quote_copy'))}</button></div></div>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('#qNew')) { let n; do { n = rand(S.quotes.length); } while (n === qi && S.quotes.length > 1); qi = n; renderQuote(); $('#qNew').focus(); }
  if (e.target.closest('#qCopy')) { const q = S.quotes[qi], txt = `“${L(q.text)}” — ${L(q.who)}`, btn = $('#qCopy');
    const done = () => { btn.textContent = '✅ ' + t('quote_copied'); setTimeout(() => { btn.textContent = '📋 ' + t('quote_copy'); }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done); else { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (x) { /* yok */ } ta.remove(); done(); } }
});

/* ---------- OYUNLAR ---------- */
let qz = { i: -1, score: 0, done: false };
function renderQuiz() {
  const el = $('#gQuiz'), Q = S.quiz;
  if (qz.i < 0) { el.innerHTML = `<h3>🧠 ${esc(t('quiz_title'))}</h3><p>${Q.length} ${esc(t('quiz_q').toLowerCase())}</p><button class="btn btn-main" id="qzStart" type="button">${esc(t('quiz_start'))}</button>`; return; }
  if (qz.done) { el.innerHTML = `<h3>🏆 ${esc(t('quiz_title'))}</h3><p style="font-size:2rem;font-family:var(--serif)">${esc(t('quiz_score'))}: <strong>${qz.score}/${Q.length}</strong></p><button class="btn btn-main" id="qzStart" type="button">${esc(t('quiz_again'))}</button>`; return; }
  const q = Q[qz.i]; el.innerHTML = `<h3>🧠 ${esc(t('quiz_title'))}</h3><div class="q-meta"><span>${esc(t('quiz_q'))} ${qz.i + 1}/${Q.length}</span><span>⭐ ${qz.score}</span></div><p><strong>${esc(L(q.q))}</strong></p>
   <div class="opts" id="qzOpts">${q.a.map((a, k) => `<button class="opt" type="button" data-k="${k}">${esc(a)}</button>`).join('')}</div><p id="qzFb" aria-live="polite" style="min-height:1.5em;font-weight:700"></p><button class="btn btn-main btn-sm" id="qzNext" type="button" hidden>${qz.i === Q.length - 1 ? esc(t('quiz_finish')) : esc(t('quiz_next'))}</button>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('#qzStart')) { qz = { i: 0, score: 0, done: false }; renderQuiz(); return; }
  const o = e.target.closest('#qzOpts .opt'); if (o) { const q = S.quiz[qz.i], k = +o.dataset.k; $$('#qzOpts .opt').forEach((b, j) => { b.disabled = true; if (j === q.c) b.classList.add('ok'); });
    if (k === q.c) { qz.score++; $('#qzFb').textContent = '🎉 ' + t('quiz_right'); } else { o.classList.add('no'); $('#qzFb').textContent = '🤔 ' + t('quiz_wrong') + ' ' + q.a[q.c]; }
    const nx = $('#qzNext'); nx.hidden = false; nx.focus(); return; }
  if (e.target.closest('#qzNext')) { if (qz.i === S.quiz.length - 1) { qz.done = true; if (qz.score >= 8) confetti(160); } else qz.i++; renderQuiz(); const f = $('#gQuiz button'); if (f) f.focus(); }
});
let ps = { i: -1, tally: {} };
function renderPersona() {
  const el = $('#gPersona'), P = S.persona;
  if (ps.i < 0) { el.innerHTML = `<h3>🔮 ${esc(t('persona_title'))}</h3><p>${P.questions.length} ${esc(t('quiz_q').toLowerCase())}</p><button class="btn btn-main" id="psStart" type="button">${esc(t('persona_start'))}</button>`; return; }
  if (ps.i >= P.questions.length) {
    const keys = Object.keys(P.results); const top = keys.reduce((a, k) => (ps.tally[k] || 0) > (ps.tally[a] || 0) ? k : a, keys[0]); const r = P.results[top];
    el.innerHTML = `<h3>${r.icon} ${esc(t('persona_res'))}: ${esc(L(r.name))}</h3><p>${esc(L(r.text))}</p><div class="hero-cta" style="justify-content:flex-start;margin:.5rem 0"><button class="btn btn-fun btn-sm" type="button" data-go="${r.go}">${esc(t('go_sec'))} →</button><button class="btn btn-ghost btn-sm" id="psStart" type="button">${esc(t('persona_again'))}</button></div>`; return;
  }
  const q = P.questions[ps.i]; el.innerHTML = `<h3>🔮 ${esc(t('persona_title'))}</h3><div class="q-meta"><span>${esc(t('quiz_q'))} ${ps.i + 1}/${P.questions.length}</span></div><p><strong>${esc(L(q.q))}</strong></p><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-pk="${o.k}">${esc(L(o.t))}</button>`).join('')}</div>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('#psStart')) { ps = { i: 0, tally: {} }; renderPersona(); return; }
  const o = e.target.closest('[data-pk]'); if (o) { ps.tally[o.dataset.pk] = (ps.tally[o.dataset.pk] || 0) + 1; ps.i++; renderPersona(); if (ps.i >= S.persona.questions.length) confetti(60); const f = $('#gPersona button'); if (f) f.focus(); }
});
/* hafıza oyunu */
let mem = null;
function newMemory() {
  const pool = shuffle(S.photos).slice(0, 6); mem = { cards: shuffle(pool.concat(pool).map((p, i) => ({ id: p.th || p.src, t: L(p.title), up: false, done: false }))), first: null, lock: false, moves: 0, won: false }; renderMemory();
}
function renderMemory() {
  const el = $('#gMemory'); if (!mem) { el.innerHTML = ''; return; }
  el.innerHTML = `<h3>🃏 ${esc(t('mem_title'))}</h3><p>${esc(t('mem_sub'))}</p><div class="q-meta"><span>${mem.moves} ${esc(t('mem_moves'))}</span></div>
   <div class="memgrid">${mem.cards.map((c, i) => `<button class="mcard ${c.up ? 'up' : ''} ${c.done ? 'done' : ''}" type="button" data-m="${i}" aria-label="${c.up || c.done ? esc(c.t) : '?'}" ${c.done ? 'disabled' : ''}><span aria-hidden="true">❔</span><img src="${esc(c.id)}" alt=""></button>`).join('')}</div>
   <p aria-live="polite" style="font-weight:800;min-height:1.4em">${mem.won ? esc(t('mem_win')) : ''}</p><button class="btn btn-ghost btn-sm" id="memNew" type="button">${esc(t('mem_new'))}</button>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('#memNew')) { newMemory(); return; }
  const b = e.target.closest('[data-m]'); if (!b || !mem || mem.lock) return; const i = +b.dataset.m, c = mem.cards[i]; if (c.up || c.done) return;
  c.up = true;
  if (mem.first == null) { mem.first = i; renderMemory(); $('[data-m="' + i + '"]').focus(); return; }
  const a = mem.cards[mem.first]; mem.moves++; const fi = mem.first; mem.first = null;
  if (a.id === c.id) { a.done = c.done = true; a.up = c.up = false; if (mem.cards.every(x => x.done)) { mem.won = true; confetti(160); } renderMemory(); $('[data-m="' + i + '"]') ; }
  else { mem.lock = true; renderMemory(); setTimeout(() => { a.up = c.up = false; mem.lock = false; renderMemory(); const f = $('[data-m="' + fi + '"]'); if (f) f.focus(); }, 900); }
});
/* şans kutusu */
function lucky() {
  const pool = [];
  S.books.forEach(b => pool.push({ ic: '📚', t: b.title, s: author(b.author).name, go: 'literature' }));
  S.poems.forEach(p => pool.push({ ic: p.icon, t: p.title, s: p.poet, go: 'poetry' }));
  S.places.forEach(p => pool.push({ ic: p.icon, t: L(p.name), s: L(p.text), go: 'route' }));
  S.quotes.forEach(q => pool.push({ ic: '💬', t: '“' + L(q.text) + '”', s: L(q.who), go: 'quote' }));
  S.hobbies.forEach(h => pool.push({ ic: h.icon, t: L(h.title), s: L(h.text), go: h.title.tr === 'Gitar' ? 'guitar' : 'photos' }));
  return pool[rand(pool.length)];
}
function renderLucky(p) {
  $('#gLucky').innerHTML = `<h3>🎁 ${esc(t('lucky_title'))}</h3><button class="btn btn-fun" id="luckyBtn" type="button">${esc(t('lucky_btn'))}</button><div class="lucky-out" aria-live="polite">${p ? `<div style="font-size:2rem" aria-hidden="true">${p.ic}</div><strong>${esc(p.t)}</strong><br><small>${esc(p.s)}</small><br><button class="btn btn-main btn-sm" style="margin-top:.5rem" type="button" data-go="${p.go}">${esc(t('lucky_go'))} →</button>` : ''}</div>`;
}
document.addEventListener('click', e => { if (e.target.closest('#luckyBtn')) { renderLucky(lucky()); confetti(30); $('#luckyBtn').focus(); } });

/* ---------- FAVORİLER ---------- */
function renderFavorites() {
  const g = { book: [], poem: [], place: [], music: [] };
  favs.forEach(k => { const [ty, id] = k.split(':'); if (ty === 'book') { const b = S.books.find(x => x.id === id); if (b) g.book.push({ l: b.title, go: 'literature' }); }
    if (ty === 'poem') { const p = S.poems.find(x => x.id === id); if (p) g.poem.push({ l: p.title, go: 'poetry' }); }
    if (ty === 'place') { const p = S.places.find(x => x.id === id); if (p) g.place.push({ l: L(p.name), go: 'route' }); }
    if (ty === 'music') g.music.push({ l: S.music.fav, go: 'music' }); });
  const lab = { book: '📚 ' + t('fav_books'), poem: '🪶 ' + t('fav_poems'), place: '🗺️ ' + t('fav_places'), music: '🎵 ' + t('fav_music') };
  const html = Object.keys(g).filter(k => g[k].length).map(k => `<div class="fav-group"><h3>${esc(lab[k])}</h3><div class="fav-items">${g[k].map(x => `<button type="button" data-go="${x.go}">♥ ${esc(x.l)}</button>`).join('')}</div></div>`).join('');
  $('#favBody').innerHTML = (html || `<p class="empty">${esc(t('fav_empty'))}</p>`) + `<p class="note">${esc(t('fav_hint'))}</p>`;
}

/* ---------- ÖZGEÇMİŞ ---------- */
let pdfState = null;
async function pdfOk() {
  if (pdfState !== null) return pdfState; if (location.protocol === 'file:') return (pdfState = true);
  try { const r = await fetch(C.cvPdf, { method: 'HEAD' }); pdfState = r.ok; } catch (e) { pdfState = false; } return pdfState;
}
function renderCV() {
  const c = S.cv;
  $('#cvBody').innerHTML = `<div class="cv-actions"><button class="btn btn-main" id="cvView" type="button">👁️ ${esc(t('cv_view'))}</button><button class="btn btn-fun" id="cvDl" type="button">⬇️ ${esc(t('cv_download'))}</button><button class="btn btn-ghost" id="cvPrint" type="button">🖨️ ${esc(t('cv_print'))}</button></div>
   <p id="cvMsg" class="note" role="status" aria-live="polite"></p><div id="cvFrameBox"></div>
   <article class="cv-paper reveal" aria-label="${esc(t('s_cv'))}"><h2>Gülşah Sevil</h2><p>${esc(L(c.profile))}</p>
   <h3>${esc(t('cv_edu'))}</h3><ul>${c.education.map(e => `<li><strong>${esc(L(e.t))}</strong> — ${esc(L(e.d))}</li>`).join('')}</ul>
   <h3>${esc(t('cv_courses'))}</h3><ul>${S.courses.map(x => `<li>${esc(L(x.name))} — ${esc(x.status === 'ongoing' ? t('status_ongoing') : x.status === 'done' ? t('status_done') : t('status_planned'))}${x.cert === 'done' ? ' · ' + esc(t('cert_label')) + ': ' + esc(t('cert_done')) : ''}</li>`).join('')}</ul>
   <h3>${esc(t('cv_langs'))}</h3><ul>${c.languages.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul>
   <h3>${esc(t('cv_interests'))}</h3><p>${esc(L(c.interests))}</p></article>`;
}
document.addEventListener('click', async e => {
  const msg = $('#cvMsg');
  if (e.target.closest('#cvView')) { const box = $('#cvFrameBox'); if (box.firstChild) { box.innerHTML = ''; return; } msg.textContent = t('pdf_checking');
    if (await pdfOk()) { msg.textContent = ''; box.innerHTML = `<iframe class="cv-frame" src="${esc(C.cvPdf)}" title="${esc(t('s_cv'))}"></iframe>`; } else msg.textContent = t('cv_missing'); }
  if (e.target.closest('#cvDl')) { msg.textContent = t('pdf_checking');
    if (await pdfOk()) { msg.textContent = ''; const a = document.createElement('a'); a.href = C.cvPdf; a.download = 'Gulsah-Sevil-CV.pdf'; document.body.appendChild(a); a.click(); a.remove(); } else msg.textContent = t('cv_missing'); }
  if (e.target.closest('#cvPrint')) window.print();
});

/* ---------- ZİYARETÇİ DEFTERİ ---------- */
const okUrl = u => typeof u === 'string' && /^https:\/\//i.test(u);
function renderGuestbook() {
  const g = C.guestbook || {}, giscus = g.giscus || {}, hasF = typeof g.formspree === 'string' && /^https:\/\/formspree\.io\//i.test(g.formspree), hasG = giscus.repo && giscus.repoId && giscus.category && giscus.categoryId;
  let h = '';
  if (hasF) h += `<form class="gb" id="gbForm" novalidate><label for="gbN">${esc(t('gb_name'))}</label><input class="fld" id="gbN" name="name" maxlength="60" placeholder="${esc(t('gb_name_ph'))}" autocomplete="nickname">
    <label for="gbM">${esc(t('gb_msg'))}</label><textarea class="fld" id="gbM" name="message" maxlength="1000" required placeholder="${esc(t('gb_msg_ph'))}"></textarea>
    <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn-fun" type="submit">💌 ${esc(t('gb_send'))}</button><p class="gb-msg" id="gbMsg" role="status" aria-live="polite"></p><p class="note">${esc(t('gb_hint'))} ${esc(t('gb_note'))}</p></form>`;
  if (hasG) h += `<h3 class="sub-h">${esc(t('gb_public'))}</h3><div id="giscusBox"></div>`;
  if (!hasF && !hasG) h = `<article class="card"><div class="ci" aria-hidden="true">💌</div><p>${esc(t('gb_soon'))}</p></article>`;
  $('#gbBody').innerHTML = h;
  const f = $('#gbForm'); if (f) f.addEventListener('submit', async e => {
    e.preventDefault(); const msg = $('#gbMsg'); msg.className = 'gb-msg'; if (!f.message.value.trim()) { msg.classList.add('err'); msg.textContent = t('gb_need'); f.message.focus(); return; }
    msg.textContent = t('gb_sending');
    try { const r = await fetch(g.formspree, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      if (r.ok) { msg.classList.add('ok'); msg.textContent = t('gb_sent'); f.reset(); confetti(80); } else throw new Error('x'); }
    catch (x) { msg.classList.add('err'); msg.textContent = t('gb_err'); }
  });
  if (hasG && !$('#giscusBox script')) { const s = document.createElement('script'); s.src = 'https://giscus.app/client.js'; s.async = true; s.crossOrigin = 'anonymous';
    Object.entries({ 'data-repo': giscus.repo, 'data-repo-id': giscus.repoId, 'data-category': giscus.category, 'data-category-id': giscus.categoryId, 'data-mapping': 'pathname', 'data-reactions-enabled': '1', 'data-theme': theme === 'dark' ? 'dark' : 'light', 'data-lang': lang }).forEach(([k, v]) => s.setAttribute(k, v)); $('#giscusBox').appendChild(s); }
}

/* ---------- İLETİŞİM ---------- */
function renderContact() {
  const b = [];
  if (okUrl(C.github)) b.push(`<a class="btn btn-main" href="${esc(C.github)}" target="_blank" rel="noopener noreferrer">🐙 ${esc(t('contact_github'))} ↗</a>`);
  if (okUrl(C.linkedin)) b.push(`<a class="btn btn-main" href="${esc(C.linkedin)}" target="_blank" rel="noopener noreferrer">💼 ${esc(t('contact_linkedin'))} ↗</a>`);
  if (okUrl(C.instagram)) b.push(`<a class="btn btn-fun" href="${esc(C.instagram)}" target="_blank" rel="noopener noreferrer">📸 ${esc(t('contact_insta'))} ↗</a>`);
  if (C.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(C.email)) b.push(`<a class="btn btn-ghost" href="mailto:${esc(C.email)}">✉️ ${esc(t('contact_mail'))}</a>`);
  $('#contactBody').innerHTML = b.length ? `<div class="contact-btns">${b.join('')}</div>` : `<article class="card"><div class="ci" aria-hidden="true">✉️</div><p>${esc(t('contact_none'))}</p></article>`;
}

/* ---------- GENEL ARAMA ---------- */
function searchIndex() {
  const ix = [];
  S.sections.forEach(s => ix.push({ ic: s.icon, t: t('s_' + s.id), s: t('s_' + s.id + '_sub'), run: () => goTo(s.id) }));
  S.books.forEach(b => ix.push({ ic: '📚', t: b.title, s: author(b.author).name, k: L(b.blurb), run: () => { goTo('literature', true); setTimeout(() => openBook(b.id), 50); } }));
  S.authors.forEach(a => ix.push({ ic: '✍️', t: a.name, s: a.years, run: () => goTo('literature') }));
  S.poems.forEach(p => ix.push({ ic: p.icon, t: p.title, s: p.poet, run: () => goTo('poetry') }));
  S.quotes.forEach((q, i) => ix.push({ ic: '💬', t: L(q.text), s: L(q.who), run: () => { qi = i; renderQuote(); goTo('quote'); } }));
  S.places.forEach(p => ix.push({ ic: p.icon, t: L(p.name), s: L(p.text), run: () => goTo('route') }));
  S.courses.forEach(c => ix.push({ ic: c.icon, t: L(c.name), s: L(c.text), run: () => goTo('learning') }));
  S.goals.forEach(g => ix.push({ ic: g.icon, t: L(g.title), s: t('s_goals'), run: () => goTo('goals') }));
  S.theatre.forEach(p => ix.push({ ic: '🎭', t: p.title, s: p.cast, run: () => goTo('theatre') }));
  S.photos.forEach(p => ix.push({ ic: '📷', t: L(p.title), s: t('s_photos'), run: () => { pcat = 'all'; renderPhotos(); const i = S.photos.indexOf(p); openLB(S.photos, i); } }));
  ix.push({ ic: '🎵', t: S.music.artist + ' — ' + S.music.fav, s: t('s_music'), run: () => goTo('music') });
  return ix;
}
function openSearch() { openDlg($('#searchDlg'), '#gq'); $('#gq').value = ''; runSearch(); }
function runSearch() {
  const q = norm($('#gq').value.trim()), out = $('#gqRes');
  if (!q) { out.innerHTML = ''; return; }
  const res = searchIndex().filter(x => norm(x.t + ' ' + (x.s || '') + ' ' + (x.k || '')).indexOf(q) > -1).slice(0, 30);
  out.innerHTML = res.length ? res.map((x, i) => `<li><button type="button" data-r="${i}"><span aria-hidden="true">${x.ic}</span><span>${esc(x.t.length > 90 ? x.t.slice(0, 90) + '…' : x.t)}</span><small>${esc(x.s || '')}</small></button></li>`).join('') : `<li class="empty">${esc(t('search_none'))}</li>`;
  out._res = res;
}
$('#btnSearch').addEventListener('click', openSearch); $('#gqClose').addEventListener('click', closeDlg);
$('#gq').addEventListener('input', runSearch);
$('#gq').addEventListener('keydown', e => { if (e.key === 'Enter') { const b = $('#gqRes button'); if (b) b.click(); } if (e.key === 'ArrowDown') { const b = $('#gqRes button'); if (b) { b.focus(); e.preventDefault(); } } });
$('#gqRes').addEventListener('keydown', e => { const bs = $$('#gqRes button'), i = bs.indexOf(document.activeElement); if (e.key === 'ArrowDown' && bs[i + 1]) { bs[i + 1].focus(); e.preventDefault(); } if (e.key === 'ArrowUp') { (bs[i - 1] || $('#gq')).focus(); e.preventDefault(); } });
$('#gqRes').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = $('#gqRes')._res[+b.dataset.r]; closeDlg(); lastFocus = null; r.run(); });
$('#searchDlg').addEventListener('click', e => { if (e.target.id === 'searchDlg') closeDlg(); });

/* ---------- dil ---------- */
$('#btnLang').addEventListener('click', () => { lang = lang === 'tr' ? 'en' : 'tr'; store.set('gs-lang', lang); renderAll(); showHQ(hqi); rotateWords(); });

/* ---------- kaydırma: ilerleme, yukarı çık, aktif bölüm, belirme ---------- */
let ticking = false;
function onScroll() {
  const h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  $('#progress span').style.width = (p * 100) + '%'; $('#toTop').hidden = h.scrollTop < 700; ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
$('#toTop').addEventListener('click', () => goTo('hero'));
let io = null, spy = null;
function observe() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .08, rootMargin: '0px 0px -30px 0px' });
  $$('.card,.game,.play,.author,.goal,.visit,.quote-card,.guitar,.music-grid,.cv-paper,.gb,.door,.sec-head').forEach(e => { if (!e.classList.contains('reveal')) e.classList.add('reveal'); });
  $$('.reveal:not(.in)').forEach(e => io.observe(e));
  if (!spy) { spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('#drawerList a').forEach(a => a.classList.toggle('on', a.dataset.go === en.target.id)); } }), { rootMargin: '-45% 0px -50% 0px' });
    S.sections.forEach(s => { const el = document.getElementById(s.id); if (el) spy.observe(el); }); }
  const r = document.getElementById('route'); if (r && leafletState === 'idle' && !r._o) { r._o = new IntersectionObserver(es => { if (es[0].isIntersecting) { loadMap(); r._o.disconnect(); } }, { rootMargin: '600px' }); r._o.observe(r); }
}

/* ---------- hepsini çiz ---------- */
function renderAll() {
  applyStatic(); renderHeads(); renderHeroStats(); renderDoors(); renderAbout(); renderAcademic(); renderLearning(); renderLiterature(); renderPoetry(); renderMusic(); renderTheatre();
  renderPhotos(); renderPlaces(); renderBjk(); renderKarabuk(); renderGuitar(); renderHobbies(); renderGoals(); renderQuote(); renderQuiz(); renderPersona();
  if (!mem) newMemory(); else renderMemory(); renderLucky(null); renderFavorites(); renderCV(); renderGuestbook(); renderContact(); observe();
  if (map) drawMarkers();
}

/* ---------- açılış ---------- */
function init() {
  buildHero(); renderAll(); showHQ(0); startHQ(); rotateWords(); wTimer = setInterval(rotateWords, 2600); $('#yr').textContent = new Date().getFullYear(); onScroll();
  const intro = $('#intro'), nm = $('#introName'); let seen = false; try { seen = sessionStorage.getItem('gs-intro') === '1'; } catch (e) { /* yok */ }
  const hash = location.hash.slice(1);
  const afterIntro = () => { intro.classList.add('out'); setTimeout(() => { intro.style.display = 'none'; }, 750); try { sessionStorage.setItem('gs-intro', '1'); } catch (e) { /* yok */ }
    if (hash && document.getElementById(hash)) setTimeout(() => goTo(hash, true), 100); };
  if (seen || reduce) { intro.style.display = 'none'; if (hash && document.getElementById(hash)) setTimeout(() => goTo(hash, true), 50); return; }
  nm.innerHTML = 'GÜLŞAH SEVİL'.split('').map((c, i) => `<span style="animation-delay:${i * .08}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  const to = setTimeout(afterIntro, 2500); intro.addEventListener('click', () => { clearTimeout(to); afterIntro(); }, { once: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
