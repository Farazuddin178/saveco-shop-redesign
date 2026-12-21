/* SaveCo Shop, design concept. Plain JavaScript, no build step.
   Words live in strings.js. All data is sample data kept in this browser only (localStorage). */
(() => {
'use strict';

const KEY = 'saveco-shop-demo-v3';
const STR = window.SAVECO_STR;
const IMG = cp => `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cp}.svg`;
const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- catalogue (pictures: Twemoji, CC-BY 4.0) */
const CATALOG = {
  rice:    { cp: '1f35a', en: 'Sona Masoori Rice', hi: 'सोना मसूरी चावल', sizes: ['1 kg', '5 kg', '10 kg'], price: 345 },
  dal:     { cp: '1fad8', en: 'Toor Dal', hi: 'तूर दाल', sizes: ['500 g', '1 kg'], price: 168 },
  milk:    { cp: '1f95b', en: 'Milk', hi: 'दूध', sizes: ['500 ml', '1 L'], price: 66 },
  bread:   { cp: '1f35e', en: 'Bread', hi: 'ब्रेड', sizes: ['400 g'], price: 45 },
  eggs:    { cp: '1f95a', en: 'Eggs', hi: 'अंडे', sizes: ['6 pcs', '12 pcs'], price: 48 },
  onion:   { cp: '1f9c5', en: 'Onion', hi: 'प्याज़', sizes: ['500 g', '1 kg'], price: 38 },
  tomato:  { cp: '1f345', en: 'Tomato', hi: 'टमाटर', sizes: ['500 g', '1 kg'], price: 32 },
  oil:     { cp: '1f33b', en: 'Sunflower Oil', hi: 'सूरजमुखी तेल', sizes: ['1 L', '5 L'], price: 185 },
  salt:    { cp: '1f9c2', en: 'Salt', hi: 'नमक', sizes: ['1 kg'], price: 28 },
  tea:     { cp: '1f375', en: 'Tea Powder', hi: 'चाय पत्ती', sizes: ['250 g', '500 g'], price: 140 },
  biscuit: { cp: '1f36a', en: 'Biscuits', hi: 'बिस्कुट', sizes: ['1 pack'], price: 30 },
  soap:    { cp: '1f9fc', en: 'Bath Soap', hi: 'नहाने का साबुन', sizes: ['1 pc', '4 pcs'], price: 42 },
  atta:    { cp: '1f33e', en: 'Wheat Atta', hi: 'गेहूँ आटा', sizes: ['1 kg', '5 kg', '10 kg'], price: 240 },
  banana:  { cp: '1f34c', en: 'Banana', hi: 'केला', sizes: ['6 pcs', '12 pcs'], price: 60 },
  potato:  { cp: '1f954', en: 'Potato', hi: 'आलू', sizes: ['500 g', '1 kg'], price: 34 },
  curd:    { cp: '1f963', en: 'Curd', hi: 'दही', sizes: ['200 g', '500 g'], price: 35 },
  chilli:  { cp: '1f336', en: 'Green Chilli', hi: 'हरी मिर्च', sizes: ['100 g', '250 g'], price: 15 },
  ghee:    { cp: '1f9c8', en: 'Ghee', hi: 'घी', sizes: ['200 ml', '500 ml', '1 L'], price: 320 },
  apple:   { cp: '1f34e', en: 'Apple', hi: 'सेब', sizes: ['500 g', '1 kg'], price: 180 },
  honey:   { cp: '1f36f', en: 'Honey', hi: 'शहद', sizes: ['250 g', '500 g'], price: 199 }
};

const STAGES = ['new', 'packing', 'ready', 'onway', 'done'];
const STAGE_ICON = { new: 'ph-bell-ringing', packing: 'ph-package', ready: 'ph-check-circle', onway: 'ph-moped', done: 'ph-flag-checkered' };
const ACT_ICON = { new: 'ph-play', packing: 'ph-check', ready: 'ph-moped', onway: 'ph-flag-checkered' };
const PEOPLE = ['Shaik Rehana', 'Prakash Rao', 'Nazia Fatima', 'Srinivas Yadav', 'Zubair Ahmed', 'Padma Latha'];
const SLABS = [[0, 2, 30], [2, 4, 45], [4, 6, 60]];
const SURGE = [['normal', 0], ['high', 10], ['very', 20], ['rain', 20]];
const WHY_ICON = { rotten: 'ph-warning-circle', expired: 'ph-calendar-check', leaked: 'ph-drop', broken: 'ph-prohibit' };
const H_ICON = { received: 'ph-warehouse', damaged: 'ph-trash', counter: 'ph-cash-register', added: 'ph-plus-circle', online: 'ph-moped' };
const ROLE_ICON = { picker: 'ph-package', biller: 'ph-cash-register', rider: 'ph-moped', helper: 'ph-hand-palm' };
const OFFER_ICON = { pct: 'ph-percent', flat: 'ph-currency-inr', free: 'ph-moped', b2g1: 'ph-gift' };

/* ---------------------------------------------------------------- sample data */
function seed() {
  const m = 60e3, h = 60 * m, d = 24 * h, now = Date.now();
  const P = (k, size, price, stock, on = true) => ({ k, size, price, stock, on });
  return {
    v: 3, lang: null, open: true, seen: {}, intro: false, nextId: 2042, nextBill: 1042, nextRow: 100,
    week: [2140, 3380, 2715, 4020, 3560, 2985], surge: 'normal',
    products: [
      P('rice', '5 kg', 345, 14), P('dal', '1 kg', 168, 3), P('milk', '1 L', 66, 22), P('bread', '400 g', 45, 4),
      P('eggs', '6 pcs', 48, 30), P('onion', '1 kg', 38, 0, false), P('tomato', '1 kg', 32, 18), P('oil', '1 L', 185, 11),
      P('salt', '1 kg', 28, 25), P('tea', '250 g', 140, 9), P('biscuit', '1 pack', 30, 40), P('soap', '1 pc', 42, 2),
      P('atta', '5 kg', 240, 7)
    ],
    orders: [
      { id: 2041, name: 'Farhana Begum', items: [['milk', 2], ['bread', 1], ['eggs', 1]], t: now - 4 * m, stage: 'new', pay: 'cod' },
      { id: 2040, name: 'Ravi Teja', items: [['rice', 1], ['dal', 1]], t: now - 9 * m, stage: 'new', pay: 'upi' },
      { id: 2039, name: 'Salma Khatoon', items: [['tomato', 2], ['salt', 1]], t: now - 14 * m, stage: 'new', pay: 'cod' },
      { id: 2038, name: 'Krishna Reddy', items: [['oil', 1], ['salt', 1], ['atta', 1]], t: now - 21 * m, stage: 'packing', pay: 'upi' },
      { id: 2037, name: 'Ayesha Siddiqua', items: [['biscuit', 3], ['tea', 1]], t: now - 28 * m, stage: 'ready', pay: 'cod' },
      { id: 2036, name: 'Venkatesh Goud', items: [['milk', 1], ['eggs', 2]], t: now - 35 * m, stage: 'onway', rider: 'Imran', pay: 'cod' },
      { id: 2035, name: 'Mohammed Arif', items: [['rice', 1], ['oil', 1]], t: now - 80 * m, stage: 'done', pay: 'upi' },
      { id: 2034, name: 'Lakshmi Prasanna', items: [['bread', 2], ['milk', 2]], t: now - 130 * m, stage: 'done', pay: 'cod' },
      { id: 2033, name: 'Zubair Ahmed', items: [['ghee', 1]], t: now - 5 * h, stage: 'cancelled', pay: 'upi', ghost: true },
      { id: 2032, name: 'Padma Latha', items: [['tomato', 1]], t: now - 7 * h, stage: 'returned', pay: 'upi', refund: 32 }
    ],
    riders: [
      { id: 'imran', name: 'Imran', status: 'busy', order: 2036, km: 1.2, trips: 5, cash: 0, week: 31, earned: 1395, paid: false },
      { id: 'suresh', name: 'Suresh', status: 'free', km: 0.3, trips: 4, cash: 530, week: 27, earned: 1215, paid: false },
      { id: 'rahul', name: 'Rahul', status: 'off', km: 3.8, trips: 0, cash: 0, week: 12, earned: 540, paid: true }
    ],
    cart: {},
    bills: [
      { id: 1041, items: [['milk', 2], ['biscuit', 1]], pay: 'upi', t: now - 50 * m },
      { id: 1040, items: [['atta', 1], ['salt', 1]], pay: 'cash', t: now - 95 * m }
    ],
    warehouse: [
      { id: 1, k: 'soap', qty: 24, status: 'arrived', t: now - 40 * m },
      { id: 2, k: 'onion', qty: 10, status: 'arrived', t: now - 70 * m },
      { id: 3, k: 'dal', qty: 20, status: 'onway', t: now - 3 * h },
      { id: 4, k: 'bread', qty: 12, status: 'asked', t: now - 5 * h }
    ],
    damage: [
      { k: 'tomato', qty: 2, why: 'rotten', t: now - 1 * d },
      { k: 'milk', qty: 1, why: 'leaked', t: now - 2 * d },
      { k: 'bread', qty: 1, why: 'expired', t: now - 3 * d }
    ],
    history: [
      { k: 'milk', n: -2, why: 'counter', t: now - 50 * m }, { k: 'biscuit', n: -1, why: 'counter', t: now - 50 * m },
      { k: 'atta', n: -1, why: 'counter', t: now - 95 * m }, { k: 'rice', n: -1, why: 'online', t: now - 80 * m },
      { k: 'tomato', n: -2, why: 'damaged', t: now - 1 * d }, { k: 'rice', n: 20, why: 'received', t: now - 2 * d },
      { k: 'milk', n: -1, why: 'damaged', t: now - 2 * d }, { k: 'eggs', n: 30, why: 'received', t: now - 2 * d }
    ],
    customers: [
      { name: 'Farhana Begum', area: 'Tolichowki', orders: 14, spent: 3920 },
      { name: 'Ravi Teja', area: 'Shaikpet', orders: 6, spent: 1860 },
      { name: 'Ayesha Siddiqua', area: 'Mehdipatnam', orders: 9, spent: 2410 },
      { name: 'Krishna Reddy', area: 'Tolichowki', orders: 3, spent: 1120 },
      { name: 'Venkatesh Goud', area: 'Masab Tank', orders: 5, spent: 990 },
      { name: 'Mohammed Arif', area: 'Tolichowki', orders: 11, spent: 4180 },
      { name: 'Salma Khatoon', area: 'Shaikpet', orders: 1, spent: 108, isNew: true },
      { name: 'Lakshmi Prasanna', area: 'Mehdipatnam', orders: 2, spent: 444, isNew: true }
    ],
    offers: [
      { id: 1, type: 'flat', v: 50, min: 399, on: true, used: 12, code: 'SAVE50' },
      { id: 2, type: 'free', v: 0, min: 499, on: true, used: 31, code: 'FREEDEL' },
      { id: 3, type: 'pct', v: 10, min: 999, on: true, used: 7, code: 'NOOR10' },
      { id: 4, type: 'b2g1', k: 'biscuit', on: false, used: 4 }
    ],
    staff: [
      { id: 1, name: 'Salim', role: 'picker', att: 'present' },
      { id: 2, name: 'Kavya', role: 'biller', att: null },
      { id: 3, name: 'Imran', role: 'rider', att: 'present' },
      { id: 4, name: 'Suresh', role: 'rider', att: 'present' },
      { id: 5, name: 'Rahul', role: 'rider', att: 'absent' }
    ],
    settings: { radius: 2.5, docs: { aadhaar: 'ok', pan: 'ok', licence: 'ok', gst: 'check', fssai: 'missing', bank: 'ok' } }
  };
}
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 3) S = seed();
const qp = new URLSearchParams(location.search).get('lang');
if (!S.lang && (qp === 'en' || qp === 'hi')) S.lang = qp;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } };

/* ---------------------------------------------------------------- helpers */
function t(k, v = {}) {
  let s = (STR[S.lang] || STR.en)[k];
  if (s === undefined) s = STR.en[k] !== undefined ? STR.en[k] : k;
  for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b);
  return s;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ic = (n, fill) => `<i class="${fill ? 'ph-fill' : 'ph'} ${n}" aria-hidden="true"></i>`;
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const kfmt = n => n >= 1000 ? '₹' + (n / 1000).toFixed(1) + 'k' : '₹' + n;
const locale = () => S.lang === 'hi' ? 'hi-IN' : 'en-IN';
const prod = k => S.products.find(p => p.k === k);
const pname = k => CATALOG[k][S.lang === 'hi' ? 'hi' : 'en'];
const pimg = (k, w = 40) => `<img src="${IMG(CATALOG[k].cp)}" alt="" width="${w}" height="${w}" loading="lazy">`;
const price = k => (prod(k) || CATALOG[k]).price;
const total = o => o.items.reduce((s, [k, q]) => s + price(k) * q, 0);
const mins = o => Math.max(1, Math.round((Date.now() - o.t) / 60e3));
const isLate = o => o.stage === 'new' && mins(o) > 10;
const byStage = st => S.orders.filter(o => o.stage === st).sort((a, b) => a.t - b.t);
const isLow = p => p.stock > 0 && p.stock <= 5;
const isOut = p => !p.on || p.stock === 0;
const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
const todaySale = () => S.orders.filter(o => o.stage === 'done').reduce((s, o) => s + total(o), 0) + S.bills.reduce((s, b) => s + total(b), 0);
const route = () => { const r = (location.hash.slice(1) || 'home'); return VIEWS[r] ? r : 'home'; };
const empty = key => `<p class="empty-line">${ic('ph-check-circle', 1)} ${t(key)}</p>`;
function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60e3);
  if (m < 1) return t('ago_now');
  if (m < 60) return t('ago_min', { n: m });
  if (m < 1440) return t('ago_hr', { n: Math.round(m / 60) });
  return t('ago_day', { n: Math.round(m / 1440) });
}
function logStock(k, n, why) { S.history.unshift({ k, n, why, t: Date.now() }); S.history = S.history.slice(0, 60); }

/* Short sounds only: a tick on taps, a chime for new orders, deliveries and saved bills. */
let actx = null;
function tone(freqs, dur = 0.12) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = actx.currentTime;
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), s = t0 + i * dur;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.14, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + dur * 1.8);
      o.connect(g).connect(actx.destination);
      o.start(s); o.stop(s + dur * 2);
    });
  } catch (e) { /* no audio */ }
}
const tick = () => tone([880], 0.06);
const chime = () => tone([660, 880]);

/* ---------------------------------------------------------------- navigation */
const ICON = {
  home: 'ph-house', orders: 'ph-receipt', delivery: 'ph-moped', counter: 'ph-cash-register', stock: 'ph-package',
  money: 'ph-wallet', customers: 'ph-users-three', offers: 'ph-tag', staff: 'ph-identification-badge',
  settings: 'ph-gear-six', help: 'ph-question', more: 'ph-dots-nine'
};
const SIDE = [['grp_daily', ['home', 'orders', 'delivery', 'counter', 'stock']], ['grp_business', ['money', 'customers', 'offers', 'staff']], ['grp_shop', ['settings', 'help']]];
const TABS = ['home', 'orders', 'delivery', 'stock', 'more'];
const MORE = ['counter', 'money', 'customers', 'offers', 'staff', 'settings', 'help'];
function badge(id) {
  if (id === 'orders') return byStage('new').length;
  if (id === 'delivery') return byStage('ready').length;
  if (id === 'stock') return S.warehouse.filter(w => w.status === 'arrived').length;
  return 0;
}
function navLink(id, r, active) {
  const n = badge(id);
  return `<a href="#${id}" data-nav="${id}" class="${active ? 'active' : ''}" ${active ? 'aria-current="page"' : ''}>
    <span class="ni">${ic(ICON[id], active)}</span><span class="nl">${t('nav_' + id)}</span>${n ? `<span class="badge">${n}</span>` : ''}</a>`;
}
function renderNav(r) {
  const moreActive = !TABS.includes(r);
  $('#nav').innerHTML = `<div class="brand">${ic('ph-storefront', 1)}<span>SaveCo</span></div>
    <div class="side">${SIDE.map(([g, ids]) => `<p class="grp">${t(g)}</p>${ids.map(id => navLink(id, r, r === id)).join('')}`).join('')}</div>
    <div class="tabs">${TABS.map(id => navLink(id, r, id === r || (id === 'more' && moreActive))).join('')}</div>`;
}

function renderTop(r) {
  $('#top').innerHTML = `
    <div class="store"><span class="store-ic">${ic('ph-storefront', 1)}</span><div><b>${t('store')}</b><span>${t('appName')}</span></div></div>
    <div class="top-actions">
      <button class="idea-btn ${S.seen[r] ? '' : 'fresh'}" id="ideaBtn" type="button" data-cmd="guide" aria-label="${t('guide')}" title="${t('guide')}">${ic('ph-lightbulb', 1)}</button>
      <button class="icon-btn" type="button" data-cmd="lang" aria-label="${t('help_lang')}">${S.lang === 'hi' ? 'A' : 'अ'}</button>
      <button class="shop-toggle ${S.open ? 'on' : 'off'}" id="shopToggle" type="button" data-cmd="toggleShop" aria-pressed="${S.open}">
        <span class="knob">${ic(S.open ? 'ph-storefront' : 'ph-moon', 1)}</span><span>${S.open ? t('open') : t('closed')}</span>
      </button>
    </div>`;
}

const TAB = { delivery: 'riders', counter: 'new', stock: 'items' };
const TAB_DEFAULT = { ...TAB };
function tabs(page, list) {
  return `<div class="tabs-row" id="${page}Tabs" role="tablist">${list.map(([k, icon, label, count]) =>
    `<button type="button" role="tab" aria-selected="${TAB[page] === k}" class="tabb ${TAB[page] === k ? 'sel' : ''}" data-tab="${page}:${k}">${ic(icon, 1)}<span>${t(label)}</span>${count ? `<b class="tcount">${count}</b>` : ''}</button>`).join('')}</div>`;
}
const pageHead = (key, action = '') => `<div class="page-h"><h1>${t(key)}</h1>${action}</div>`;

/* ---------------------------------------------------------------- Home */
function vHome() {
  const nw = byStage('new'), late = nw.filter(isLate).length, ready = byStage('ready').length;
  const arrived = S.warehouse.filter(w => w.status === 'arrived').length;
  const low = S.products.filter(p => isLow(p) || p.stock === 0);
  let a;
  if (!S.open) a = { cls: 'closed', icon: 'ph-moon', title: t('attn_closed'), sub: t('tapToOpen'), attr: 'data-cmd="toggleShop"' };
  else if (nw.length) a = { cls: 'warn', icon: 'ph-bell-ringing', title: nw.length === 1 ? t('attn_new1') : t('attn_new', { n: nw.length }), sub: late ? t('attn_late', { n: late }) : t('attn_cta'), attr: 'data-go="orders"' };
  else if (ready) a = { cls: 'warn', icon: 'ph-moped', title: t('attn_ready', { n: ready }), sub: t('attn_ready_cta'), attr: 'data-go="delivery"' };
  else if (arrived) a = { cls: 'warn', icon: 'ph-warehouse', title: t('attn_arrived'), sub: t('attn_arrived_cta'), attr: 'data-go="stock:warehouse"' };
  else a = { cls: 'ok', icon: 'ph-check-circle', title: t('attn_clear'), sub: '', attr: 'data-go="orders"' };

  const tiles = [
    { tone: nw.length ? 'warn' : '', icon: 'ph-bell-ringing', v: nw.length, l: t('tile_new'), href: 'orders' },
    { tone: 'good', icon: 'ph-currency-inr', v: rs(todaySale()), l: t('tile_sale'), href: 'money' },
    { tone: low.length ? 'bad' : '', icon: 'ph-warning', v: low.length, l: t('tile_low'), href: 'stock' },
    { tone: '', icon: 'ph-moped', v: byStage('onway').length, l: t('tile_way'), href: 'delivery' }
  ];
  const recent = S.orders.filter(o => STAGES.slice(0, 4).includes(o.stage)).sort((x, y) => y.t - x.t).slice(0, 4);

  return `
  <button class="attn ${a.cls}" id="attn" type="button" ${a.attr}>
    <span class="ai">${ic(a.icon, 1)}</span>
    <span><b>${a.title}</b>${a.sub ? `<span class="sub">${a.sub} ${ic('ph-caret-right')}</span>` : ''}</span>
  </button>
  <section class="tiles" id="tiles">
    ${tiles.map(x => `<a class="tile ${x.tone}" href="#${x.href}"><span class="ti">${ic(x.icon, 1)}</span><span class="tv">${x.v}</span><span class="tl">${x.l}</span></a>`).join('')}
  </section>
  <section class="card" id="chartCard"><h2>${ic('ph-chart-bar', 1)} ${t('sale7')}</h2>${chart()}</section>
  <div class="grid2">
    <section class="card" id="recentCard">
      <div class="card-h"><h2>${ic('ph-receipt', 1)} ${t('recent')}</h2><a class="link" href="#orders">${t('seeAll')} ${ic('ph-caret-right')}</a></div>
      <div class="rows">${recent.length ? recent.map(o => `<a class="row" href="#orders">
        <span class="avatar">${initials(o.name)}</span>
        <span class="rm"><b>${esc(o.name)}</b><span>${ic(STAGE_ICON[o.stage], 1)} ${t('st_' + o.stage)}</span></span>
        <span class="ramt">${rs(total(o))}</span></a>`).join('') : empty('noOrders')}</div>
    </section>
    <section class="card" id="lowCard">
      <div class="card-h"><h2>${ic('ph-warning', 1)} ${t('lowList')}</h2><a class="link" href="#stock">${t('addStock')} ${ic('ph-caret-right')}</a></div>
      <div class="rows">${low.length ? low.slice(0, 4).map(p => `<a class="row" href="#stock">${pimg(p.k)}
        <span class="rm"><b>${esc(pname(p.k))}</b><span>${p.size}</span></span>
        <span class="pill ${p.stock === 0 ? 'bad' : 'warn'}">${p.stock === 0 ? t('finished') : t('left', { n: p.stock })}</span></a>`).join('') : empty('nothingLow')}</div>
    </section>
  </div>
  <p class="foot">${t('demo')}</p>`;
}

function chart() {
  const vals = [...S.week, todaySale()];
  const max = Math.max(...vals, 1);
  const days = vals.map((_, i) => {
    if (i === 6) return t('today');
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    return d.toLocaleDateString(locale(), { weekday: 'short' });
  });
  return `<div class="bars" role="img" aria-label="${t('sale7')}">${vals.map((v, i) => `
    <div class="bar ${i === 6 ? 'today' : ''}"><div class="bcol"><span class="bv">${kfmt(v)}</span>
    <span class="bf" style="height:${Math.max(4, v / max * 100)}%;animation-delay:${i * 50}ms"></span></div><span class="bd">${days[i]}</span></div>`).join('')}</div>`;
}

/* ---------------------------------------------------------------- Orders */
let openDone = false;
function vOrders() {
  const groups = ['new', 'packing', 'ready', 'onway'];
  const done = S.orders.filter(o => o.stage === 'done').sort((a, b) => b.t - a.t);
  const ret = S.orders.filter(o => o.stage === 'returned'), can = S.orders.filter(o => o.stage === 'cancelled');
  const row = (o, extra) => `<div class="row"><span class="avatar">${initials(o.name)}</span>
      <span class="rm"><b>${esc(o.name)}</b><span>#${o.id} · ${ago(o.t)}</span></span>${extra || `<span class="ramt">${rs(total(o))}</span>`}</div>`;
  return `
  ${pageHead('nav_orders')}
  <div class="stage-strip" id="stageStrip">${groups.map(st => {
    const n = byStage(st).length;
    return `<button type="button" class="sg ${st === 'new' && n ? 'has-new' : ''}" data-scroll="g-${st}">${ic(STAGE_ICON[st], 1)}<b>${n}</b><span>${t('st_' + st)}</span></button>`;
  }).join('')}</div>
  ${groups.map(st => {
    const list = byStage(st);
    return `<section class="group" id="g-${st}">
      <h2 class="gh">${ic(STAGE_ICON[st], 1)} ${t('st_' + st)} <span class="count">${list.length}</span></h2>
      ${list.length ? `<div class="orders-grid">${list.map(orderCard).join('')}</div>` : empty('noOrders')}
    </section>`;
  }).join('')}
  <details class="card done-list" id="doneList" ${openDone ? 'open' : ''}>
    <summary>${ic('ph-flag-checkered', 1)} ${t('doneToday')} <span class="pill good">${done.length}</span>
      <span class="pill">${ic('ph-arrow-u-up-left', 1)} ${ret.length}</span><span class="pill">${ic('ph-prohibit', 1)} ${can.length}</span>
      <i class="ph ph-caret-right chev" aria-hidden="true"></i></summary>
    <div class="rows">${done.map(o => row(o)).join('')}</div>
    <h3 class="sub-h">${ic('ph-arrow-u-up-left', 1)} ${t('returns')}</h3>
    <div class="rows">${ret.length ? ret.map(o => row(o, `<span class="pill warn">${t('refund', { amt: rs(o.refund) })}</span>`)).join('') : empty('noOrders')}</div>
    <h3 class="sub-h">${ic('ph-prohibit', 1)} ${t('cancelled')}</h3>
    <div class="rows">${can.length ? can.map(o => row(o, `<span class="pill">${rs(total(o))}</span>`)).join('') : empty('noOrders')}</div>
  </details>`;
}

function orderCard(o) {
  const idx = STAGES.indexOf(o.stage);
  const n = o.items.reduce((s, [, q]) => s + q, 0);
  const late = isLate(o);
  const meta = o.stage === 'onway'
    ? `<span class="pill good">${ic('ph-moped', 1)} ${t('riding', { name: o.rider })}</span>`
    : `<span class="pill ${late ? 'bad' : ''}">${ic('ph-clock', 1)} ${t('waiting', { n: mins(o) })}</span>`;
  return `<article class="order st-${o.stage} ${late ? 'is-late' : ''}" data-id="${o.id}" data-stage="${o.stage}">
    <div class="o-head"><span class="avatar">${initials(o.name)}</span>
      <div class="o-who"><b>${esc(o.name)}</b><span>#${o.id} · ${t('items', { n })}</span></div>
      <div class="o-amt">${rs(total(o))}<span class="paytag ${o.pay}">${o.pay === 'cod' ? ic('ph-money', 1) + ' ' + t('payCash') : ic('ph-check-circle', 1) + ' ' + t('payOnline')}</span></div></div>
    <ul class="o-items">${o.items.map(([k, q]) => `<li>${pimg(k, 34)}<span class="q">×${q}</span><span>${esc(pname(k))}</span></li>`).join('')}</ul>
    <div class="o-meta">${meta}<span class="prog" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${i <= idx ? 'on' : ''}"></i>`).join('')}</span></div>
    <button class="act" type="button" data-act="${o.id}">${ic(ACT_ICON[o.stage], 1)} ${t('act_' + o.stage)}</button>
  </article>`;
}

/* ---------------------------------------------------------------- Delivery */
function vDelivery() {
  const ready = byStage('ready');
  const head = pageHead('nav_delivery', `<button class="btn" type="button" data-cmd="requestRider">${ic('ph-user-plus', 1)} ${t('requestRider')}</button>`);
  const tb = tabs('delivery', [['riders', 'ph-moped', 'tab_riders', ready.length], ['pay', 'ph-currency-inr', 'tab_pay'], ['payouts', 'ph-hand-coins', 'tab_payouts', S.riders.filter(r => !r.paid).length]]);
  if (TAB.delivery === 'pay') {
    return head + tb + `
    <div class="grid2">
      <section class="card"><h2>${ic('ph-map-pin', 1)} ${t('pay_slabs')}</h2>
        <div class="rows">${SLABS.map(([a, b, p]) => `<div class="row"><span class="mi-ic">${ic('ph-moped', 1)}</span><span class="rm"><b>${t('slab', { a, b })}</b></span><span class="ramt big">${rs(p)}</span></div>`).join('')}</div>
        <p class="note">${ic('ph-info', 1)} ${t('pay_set')}</p></section>
      <section class="card"><h2>${ic('ph-cloud-rain', 1)} ${t('pay_surge')}</h2>
        <div class="surge">${SURGE.map(([k, v]) => `<span class="surge-chip ${S.surge === k ? 'sel' : ''}"><b>+${rs(v)}</b>${t('surge_' + k)}</span>`).join('')}</div>
        <p class="note">${ic('ph-hand-heart', 1)} ${t('pay_tips')}</p></section>
    </div>`;
  }
  if (TAB.delivery === 'payouts') {
    return head + tb + `<section class="card"><h2>${ic('ph-hand-coins', 1)} ${t('payout_week')}</h2><div class="rows">${S.riders.map(r => `
      <div class="row"><span class="avatar">${initials(r.name)}</span>
        <span class="rm"><b>${esc(r.name)}</b><span>${t('trips', { n: r.week })}</span></span>
        <span class="ramt">${rs(r.earned)}</span>
        ${r.paid ? `<span class="pill good">${ic('ph-check', 1)} ${t('payout_paid')}</span>` : `<button class="btn primary sm" type="button" data-payout="${r.id}">${t('payout_pay')}</button>`}
      </div>`).join('')}</div><p class="note">${ic('ph-info', 1)} ${t('sampleRates')}</p></section>`;
  }
  const free = S.riders.filter(r => r.status === 'free').length, busy = S.riders.filter(r => r.status === 'busy').length;
  const cash = S.riders.reduce((s, r) => s + r.cash, 0);
  return head + tb + `
  <section class="tiles three" id="rideStats">
    <div class="tile good"><span class="ti">${ic('ph-user-circle-check', 1)}</span><span class="tv">${free}</span><span class="tl">${t('del_free')}</span></div>
    <div class="tile"><span class="ti">${ic('ph-moped', 1)}</span><span class="tv">${busy}</span><span class="tl">${t('del_busy')}</span></div>
    <div class="tile ${cash ? 'warn' : ''}"><span class="ti">${ic('ph-money', 1)}</span><span class="tv">${rs(cash)}</span><span class="tl">${t('del_cash')}</span></div>
  </section>
  <section class="card" id="waitRider"><h2>${ic('ph-package', 1)} ${t('del_wait')}</h2>
    <div class="rows">${ready.length ? ready.map(o => `<div class="row"><span class="avatar">${initials(o.name)}</span>
      <span class="rm"><b>${esc(o.name)}</b><span>#${o.id} · ${rs(total(o))}</span></span>
      <button class="btn primary sm" type="button" data-act="${o.id}">${ic('ph-moped', 1)} ${t('assign')}</button></div>`).join('') : empty('noOrders')}</div>
  </section>
  <div class="riders">${S.riders.map(riderCard).join('')}</div>`;
}
function riderCard(r) {
  const st = r.status === 'free' ? ['good', t('r_free')] : r.status === 'busy' ? ['warn', t('r_busy', { id: r.order })] : ['', t('r_off')];
  return `<article class="rider st-${r.status}" data-id="${r.id}">
    <div class="o-head"><span class="avatar big">${initials(r.name)}</span>
      <div class="o-who"><b>${esc(r.name)}</b><span class="pill ${st[0]}">${st[1]}</span></div></div>
    <div class="r-meta"><span>${ic('ph-map-pin', 1)} ${t('kmAway', { n: r.km })}</span><span>${ic('ph-flag-checkered', 1)} ${t('tripsToday', { n: r.trips })}</span></div>
    ${r.cash ? `<div class="r-cash"><span>${ic('ph-money', 1)} ${t('cashWith')} <b>${rs(r.cash)}</b></span>
      <button class="btn primary sm" type="button" data-cash="${r.id}">${ic('ph-hand-coins', 1)} ${t('takeCash')}</button></div>` : ''}
  </article>`;
}

/* ---------------------------------------------------------------- Counter bill (walk-in customers) */
function vCounter() {
  const head = pageHead('nav_counter', `<button class="btn" type="button" data-cmd="scan">${ic('ph-barcode', 1)} ${t('scan')}</button>`);
  const tb = tabs('counter', [['new', 'ph-cash-register', 'tab_newbill'], ['bills', 'ph-receipt', 'tab_bills', S.bills.length]]);
  if (TAB.counter === 'bills') {
    return head + tb + `<section class="card"><div class="rows">${S.bills.length ? S.bills.map(b => `<div class="row">
      <span class="mi-ic">${ic('ph-receipt', 1)}</span>
      <span class="rm"><b>${t('billNo', { id: b.id })}</b><span>${t('items', { n: b.items.reduce((s, [, q]) => s + q, 0) })} · ${ago(b.t)}</span></span>
      <span class="pill ${b.pay === 'upi' ? 'good' : ''}">${ic(b.pay === 'upi' ? 'ph-qr-code' : 'ph-money', 1)} ${b.pay === 'upi' ? t('payByUpi') : t('payByCash')}</span>
      <span class="ramt">${rs(total(b))}</span></div>`).join('') : empty('noBills')}</div></section>`;
  }
  const lines = Object.entries(S.cart).filter(([, q]) => q > 0);
  const sum = lines.reduce((s, [k, q]) => s + price(k) * q, 0), count = lines.reduce((s, [, q]) => s + q, 0);
  return head + tb + `
  <div class="pos">
    <section id="posGrid"><p class="muted pos-tip">${ic('ph-hand-tap', 1)} ${t('pos_tap')}</p>
      <div class="pos-grid">${S.products.filter(p => p.stock > 0).map(p => `<button type="button" class="pos-item" data-cart="${p.k}">
        ${S.cart[p.k] ? `<b class="pos-q">${S.cart[p.k]}</b>` : ''}${pimg(p.k, 48)}<span class="pn">${esc(pname(p.k))}</span><span class="pp">${rs(p.price)}</span></button>`).join('')}</div>
    </section>
    <aside class="card bill" id="billBox"><h2>${ic('ph-receipt', 1)} ${t('bill')}</h2>
      ${lines.length ? `<div class="rows">${lines.map(([k, q]) => `<div class="row bill-line">${pimg(k, 36)}
        <span class="rm"><b>${esc(pname(k))}</b><span>${rs(price(k))}</span></span>
        <span class="mini-step"><button type="button" class="step sm" data-cminus="${k}" aria-label="−1">${ic('ph-minus')}</button><b>${q}</b><button type="button" class="step sm plus" data-cplus="${k}" aria-label="+1">${ic('ph-plus')}</button></span>
        </div>`).join('')}</div>` : `<p class="empty-line">${ic('ph-shopping-cart', 1)} ${t('billEmpty')}</p>`}
      <div class="bill-total"><span>${t('total')}</span><b>${rs(sum)}</b></div>
      <div class="pay-btns" id="payBtns">
        <button class="btn primary lg" type="button" data-pay="cash" ${lines.length ? '' : 'disabled'}>${ic('ph-money', 1)} ${t('payByCash')}</button>
        <button class="btn primary lg" type="button" data-pay="upi" ${lines.length ? '' : 'disabled'}>${ic('ph-qr-code', 1)} ${t('payByUpi')}</button>
      </div>
      ${lines.length ? `<button class="link danger" type="button" data-cmd="clearBill">${ic('ph-trash', 1)} ${t('clearBill')}</button>` : ''}
    </aside>
  </div>
  ${lines.length ? `<button class="bill-bar" type="button" data-scroll="billBox">${ic('ph-receipt', 1)} ${t('items', { n: count })} · <b>${rs(sum)}</b> ${ic('ph-caret-down')}</button>` : ''}`;
}

/* ---------------------------------------------------------------- Stock */
let stockFilter = 'all';
function vStock() {
  const arrived = S.warehouse.filter(w => w.status === 'arrived').length;
  const actions = {
    items: `<button class="btn primary" id="addBtn" type="button" data-cmd="addProduct">${ic('ph-plus', 1)} ${t('addProduct')}</button>`,
    warehouse: `<button class="btn primary" type="button" data-cmd="whAsk">${ic('ph-warehouse', 1)} ${t('wh_ask')}</button>`,
    damaged: `<button class="btn primary" type="button" data-cmd="dmgReport">${ic('ph-trash', 1)} ${t('dmg_report')}</button>`,
    history: ''
  };
  const head = pageHead('nav_stock', actions[TAB.stock]);
  const tb = tabs('stock', [['items', 'ph-package', 'tab_items'], ['warehouse', 'ph-warehouse', 'tab_warehouse', arrived], ['damaged', 'ph-trash', 'tab_damaged'], ['history', 'ph-clock-counter-clockwise', 'tab_history']]);

  if (TAB.stock === 'warehouse') {
    const sec = (st, key, icon) => {
      const list = S.warehouse.filter(w => w.status === st);
      return `<section class="card"><h2>${ic(icon, 1)} ${t(key)} <span class="count">${list.length}</span></h2><div class="rows">${list.length ? list.map(w => `
        <div class="row">${pimg(w.k)}<span class="rm"><b>${esc(pname(w.k))} ×${w.qty}</b><span>${ago(w.t)}</span></span>
        ${st === 'arrived' ? `<button class="btn primary sm" type="button" data-accept="${w.id}">${ic('ph-check', 1)} ${t('wh_accept')}</button>` : `<span class="pill ${st === 'onway' ? 'good' : ''}">${t(key)}</span>`}</div>`).join('') : empty('noneHere')}</div></section>`;
    };
    return head + tb + sec('arrived', 'wh_arrived', 'ph-seal-check') + `<div class="grid2">${sec('onway', 'wh_onway', 'ph-truck')}${sec('asked', 'wh_asked', 'ph-clock')}</div>`;
  }
  if (TAB.stock === 'damaged') {
    const loss = S.damage.reduce((s, x) => s + price(x.k) * x.qty, 0);
    return head + tb + `
    <section class="tiles one"><div class="tile ${loss ? 'bad' : ''}"><span class="ti">${ic('ph-trash', 1)}</span><span class="tv">${rs(loss)}</span><span class="tl">${t('dmg_loss')}</span></div></section>
    <section class="card"><div class="rows">${S.damage.length ? S.damage.map(x => `<div class="row">${pimg(x.k)}
      <span class="rm"><b>${esc(pname(x.k))} ×${x.qty}</b><span>${ago(x.t)}</span></span>
      <span class="pill bad">${ic(WHY_ICON[x.why], 1)} ${t('why_' + x.why)}</span><span class="ramt">− ${rs(price(x.k) * x.qty)}</span></div>`).join('') : empty('noneHere')}</div></section>`;
  }
  if (TAB.stock === 'history') {
    return head + tb + `<section class="card"><div class="rows">${S.history.map(x => `<div class="row">${pimg(x.k)}
      <span class="rm"><b>${esc(pname(x.k))}</b><span>${ic(H_ICON[x.why], 1)} ${t('h_' + x.why)} · ${ago(x.t)}</span></span>
      <span class="delta ${x.n > 0 ? 'up' : 'down'}">${x.n > 0 ? '+' : '−'}${Math.abs(x.n)}</span></div>`).join('')}</div></section>`;
  }
  const cnt = { all: S.products.length, low: S.products.filter(isLow).length, out: S.products.filter(isOut).length };
  const list = S.products.filter(p => stockFilter === 'all' || (stockFilter === 'low' && isLow(p)) || (stockFilter === 'out' && isOut(p)));
  return head + tb + `
  <div class="chips" id="stockChips">${[['all', 'ph-squares-four'], ['low', 'ph-warning'], ['out', 'ph-x-circle']].map(([f, i]) =>
    `<button type="button" aria-pressed="${stockFilter === f}" class="chip ${f} ${stockFilter === f ? 'sel' : ''}" data-filter="${f}">${ic(i, 1)} ${t('stock_' + f)} <b>${cnt[f]}</b></button>`).join('')}</div>
  ${list.length ? `<div class="prods">${list.map(prodCard).join('')}</div>` : empty('noneHere')}`;
}
function prodCard(p) {
  const out = isOut(p), low = isLow(p), shown = p.on && p.stock > 0;
  return `<article class="prod ${out ? 'out' : ''} ${low ? 'low' : ''}" data-id="${p.k}">
    <div class="p-top">${pimg(p.k, 56)}<div class="p-name"><b>${esc(pname(p.k))}</b><span>${p.size} · ${rs(p.price)}</span></div></div>
    <div class="p-stock">
      <button class="step minus" type="button" data-minus="${p.k}" aria-label="−1">${ic('ph-minus')}</button>
      <div class="p-count"><b>${p.stock}</b><span>${p.stock === 0 ? t('finished') : t('leftWord')}</span></div>
      <button class="step plus" type="button" data-plus="${p.k}" aria-label="+1">${ic('ph-plus')}</button>
    </div>
    <button class="avail ${p.on ? 'on' : ''}" type="button" data-avail="${p.k}" aria-pressed="${p.on}"><span class="sw"><span class="knob"></span></span>${shown ? t('inStock') : t('outStock')}</button>
  </article>`;
}

/* ---------------------------------------------------------------- Money */
function nextMonday(from, back = 0) {
  const d = new Date(from); d.setHours(12, 0, 0, 0);
  const add = ((8 - d.getDay()) % 7) || 7;
  d.setDate(d.getDate() + add - back * 7);
  return d;
}
function topItems() {
  const base = { milk: 48, bread: 31, eggs: 26, biscuit: 22, rice: 19, atta: 14 };
  const add = (k, q) => { base[k] = (base[k] || 0) + q; };
  S.orders.filter(o => o.stage === 'done').forEach(o => o.items.forEach(([k, q]) => add(k, q)));
  S.bills.forEach(b => b.items.forEach(([k, q]) => add(k, q)));
  return Object.entries(base).sort((a, b) => b[1] - a[1]).slice(0, 5);
}
function vMoney() {
  const sale = S.week.reduce((a, b) => a + b, 0) + todaySale();
  const fee = Math.round(sale * 0.08), del = Math.round(sale * 0.05), you = sale - fee - del;
  const fmt = d => d.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'short' });
  const pct = v => (v / sale * 100).toFixed(1) + '%';
  const top = topItems(), topMax = top[0][1];
  return `
  ${pageHead('nav_money', `<button class="btn" type="button" data-cmd="report">${ic('ph-download-simple', 1)} ${t('m_report')}</button>`)}
  <section class="card money-hero" id="youGet">
    <div class="lbl">${t('money_week')}</div>
    <div class="big">${rs(you)}</div>
    <div class="paydate" id="payDate">${ic('ph-bank', 1)} ${t('money_comes', { d: fmt(nextMonday(Date.now())) })}</div>
  </section>
  <div class="grid2">
    <section class="card" id="howCard">
      <h2>${ic('ph-calculator', 1)} ${t('m_how')}</h2>
      <div class="split" aria-hidden="true"><span style="width:${pct(you)};background:var(--green)"></span><span style="width:${pct(fee)};background:#E0A100"></span><span style="width:${pct(del)};background:#7C8A81"></span></div>
      <div class="mrow"><span class="mi">${ic('ph-shopping-bag', 1)}</span><span class="ml">${t('m_sale')}</span><span class="mv">${rs(sale)}</span></div>
      <div class="mrow"><span class="mi" style="color:#A86F00">${ic('ph-percent', 1)}</span><span class="ml">${t('m_fee')}</span><span class="mv">− ${rs(fee)}</span></div>
      <div class="mrow"><span class="mi">${ic('ph-moped', 1)}</span><span class="ml">${t('m_delivery')}</span><span class="mv">− ${rs(del)}</span></div>
      <div class="mrow total"><span class="mi">${ic('ph-hand-coins', 1)}</span><span class="ml">${t('m_you')}</span><span class="mv">${rs(you)}</span></div>
      <p class="note">${ic('ph-info', 1)} ${t('sampleRates')}</p>
    </section>
    <section class="card" id="topItems">
      <h2>${ic('ph-trophy', 1)} ${t('m_top')}</h2>
      <div class="rows">${top.map(([k, q]) => `<div class="row">${pimg(k)}<span class="rm"><b>${esc(pname(k))}</b>
        <span class="topbar"><i style="width:${q / topMax * 100}%"></i></span></span><span class="ramt">${t('sold', { n: q })}</span></div>`).join('')}</div>
    </section>
  </div>
  <section class="card" id="pastCard">
    <h2>${ic('ph-check-circle', 1)} ${t('m_past')}</h2>
    <div class="rows">${[15210, 13876, 12442].map((v, i) => `<div class="row"><span class="mi-ic">${ic('ph-bank', 1)}</span>
      <span class="rm"><b>${fmt(nextMonday(Date.now(), i + 1))}</b></span><span class="ramt">${rs(v)}</span>
      <span class="pill good">${ic('ph-check', 1)} ${t('m_paid')}</span></div>`).join('')}</div>
  </section>`;
}

/* ---------------------------------------------------------------- Customers */
let custFilter = 'all';
function vCustomers() {
  const reg = c => c.orders >= 5;
  const list = S.customers.filter(c => custFilter === 'all' || (custFilter === 'regular' && reg(c)) || (custFilter === 'new' && c.isNew)).sort((a, b) => b.spent - a.spent);
  return `
  ${pageHead('nav_customers')}
  <section class="tiles three" id="custStats">
    <div class="tile"><span class="ti">${ic('ph-users-three', 1)}</span><span class="tv">${S.customers.length}</span><span class="tl">${t('cus_total')}</span></div>
    <div class="tile good"><span class="ti">${ic('ph-crown-simple', 1)}</span><span class="tv">${S.customers.filter(reg).length}</span><span class="tl">${t('cus_regular')}</span></div>
    <div class="tile"><span class="ti">${ic('ph-sparkle', 1)}</span><span class="tv">${S.customers.filter(c => c.isNew).length}</span><span class="tl">${t('cus_new')}</span></div>
  </section>
  <div class="chips" id="custChips">${[['all', 'ph-users-three'], ['regular', 'ph-crown-simple'], ['new', 'ph-sparkle']].map(([f, i]) =>
    `<button type="button" aria-pressed="${custFilter === f}" class="chip ${custFilter === f ? 'sel' : ''}" data-cfilter="${f}">${ic(i, 1)} ${t('seg_' + f)}</button>`).join('')}</div>
  <div class="cards3">${list.map(c => `<article class="cust">
    <div class="o-head"><span class="avatar big">${initials(c.name)}</span>
      <div class="o-who"><b>${esc(c.name)}</b><span>${ic('ph-map-pin', 1)} ${esc(c.area)}</span></div>
      ${reg(c) ? `<span class="pill good">${ic('ph-crown-simple', 1)} ${t('seg_regular')}</span>` : c.isNew ? `<span class="pill warn">${ic('ph-sparkle', 1)} ${t('seg_new')}</span>` : ''}</div>
    <div class="r-meta"><span>${ic('ph-receipt', 1)} ${t('ordersN', { n: c.orders })}</span><span>${ic('ph-currency-inr', 1)} ${t('spent', { amt: rs(c.spent) })}</span></div>
    <button class="btn sm" type="button" data-cmd="callCust">${ic('ph-phone', 1)} ${t('call')}</button>
  </article>`).join('')}</div>`;
}

/* ---------------------------------------------------------------- Offers */
function offerText(o) {
  if (o.type === 'pct') return t('off_pct', { v: o.v, min: rs(o.min) });
  if (o.type === 'flat') return t('off_flat', { v: rs(o.v), min: rs(o.min) });
  if (o.type === 'free') return t('off_free', { min: rs(o.min) });
  return t('off_b2g1', { item: pname(o.k) });
}
function vOffers() {
  return `
  ${pageHead('nav_offers', `<button class="btn primary" id="addOffer" type="button" data-cmd="offerCreate">${ic('ph-plus', 1)} ${t('off_create')}</button>`)}
  <div class="cards3">${S.offers.map(o => `<article class="offer ${o.on ? '' : 'off'}">
    <div class="o-head"><span class="offer-ic">${o.type === 'b2g1' ? pimg(o.k, 34) : ic(OFFER_ICON[o.type], 1)}</span>
      <div class="o-who"><b>${esc(offerText(o))}</b>${o.code ? `<span class="code">${esc(o.code)}</span>` : ''}</div></div>
    <div class="r-meta"><span>${ic('ph-users-three', 1)} ${t('off_used', { n: o.used })}</span></div>
    <button class="avail ${o.on ? 'on' : ''}" type="button" data-offer="${o.id}" aria-pressed="${o.on}"><span class="sw"><span class="knob"></span></span>${o.on ? t('on') : t('off')}</button>
  </article>`).join('')}</div>`;
}

/* ---------------------------------------------------------------- Staff */
function vStaff() {
  const c = s => S.staff.filter(x => x.att === s).length;
  return `
  ${pageHead('nav_staff', `<button class="btn primary" id="addStaff" type="button" data-cmd="staffAdd">${ic('ph-user-plus', 1)} ${t('stf_add')}</button>`)}
  <section class="tiles three" id="staffStats">
    <div class="tile good"><span class="ti">${ic('ph-check-circle', 1)}</span><span class="tv">${c('present')}</span><span class="tl">${t('stf_present')}</span></div>
    <div class="tile ${c('half') ? 'warn' : ''}"><span class="ti">${ic('ph-sun', 1)}</span><span class="tv">${c('half')}</span><span class="tl">${t('stf_half')}</span></div>
    <div class="tile ${c('absent') + c(null) ? 'bad' : ''}"><span class="ti">${ic('ph-x-circle', 1)}</span><span class="tv">${c('absent') + c(null)}</span><span class="tl">${t('stf_absent')} / ${t('stf_notmarked')}</span></div>
  </section>
  <div class="cards3">${S.staff.map(s => `<article class="staff">
    <div class="o-head"><span class="avatar big">${initials(s.name)}</span>
      <div class="o-who"><b>${esc(s.name)}</b><span>${ic(ROLE_ICON[s.role], 1)} ${t('role_' + s.role)}</span></div></div>
    <div class="att" role="group">${[['present', 'ph-check'], ['half', 'ph-sun'], ['absent', 'ph-x']].map(([k, i]) =>
      `<button type="button" class="att-b ${k} ${s.att === k ? 'sel' : ''}" data-att="${s.id}:${k}" aria-pressed="${s.att === k}">${ic(i, 1)}<span>${t('stf_' + k)}</span></button>`).join('')}</div>
  </article>`).join('')}</div>`;
}

/* ---------------------------------------------------------------- Settings */
function vSettings() {
  const D = S.settings.docs;
  const docRow = (k, icon) => {
    const st = D[k], pill = st === 'ok' ? `<span class="pill good">${ic('ph-check', 1)} ${t('doc_ok')}</span>` : st === 'check' ? `<span class="pill warn">${ic('ph-clock', 1)} ${t('doc_check')}</span>` : `<span class="pill bad">${ic('ph-warning', 1)} ${t('doc_missing')}</span>`;
    return `<div class="row ${st === 'missing' ? 'need' : ''}"><span class="mi-ic">${ic(icon, 1)}</span>
      <span class="rm"><b>${t('doc_' + k)}</b>${k === 'fssai' ? `<span>${t('fssaiNote')}</span>` : ''}</span>${pill}
      ${st === 'ok' ? '' : `<button class="btn sm" type="button" data-cmd="upload">${ic('ph-upload-simple', 1)} ${t('upload')}</button>`}</div>`;
  };
  return `
  ${pageHead('nav_settings')}
  <div class="grid2">
    <section class="card" id="setShop"><div class="card-h"><h2>${ic('ph-storefront', 1)} ${t('set_shop')}</h2><button class="link" type="button" data-cmd="edit">${ic('ph-pencil-simple', 1)} ${t('edit')}</button></div>
      <div class="rows">
        <div class="row"><span class="mi-ic">${ic('ph-storefront', 1)}</span><span class="rm"><span>${t('appName')}</span><b>${t('store')}</b></span></div>
        <div class="row"><span class="mi-ic">${ic('ph-user-circle', 1)}</span><span class="rm"><span>${t('set_owner')}</span><b>Noor Ahmed</b></span></div>
        <div class="row"><span class="mi-ic">${ic('ph-map-pin', 1)}</span><span class="rm"><span>${t('set_area')}</span><b>Tolichowki, Hyderabad</b></span></div>
        <div class="row"><span class="mi-ic">${ic('ph-clock', 1)}</span><span class="rm"><span>${t('set_hours')}</span><b>7:00 AM - 10:00 PM</b></span></div>
        <div class="row"><span class="mi-ic">${ic('ph-bank', 1)}</span><span class="rm"><span>${t('set_bank')}</span><b>XXXX XXXX 4821</b></span><span class="pill good">${ic('ph-check', 1)} ${t('doc_ok')}</span></div>
      </div></section>
    <div class="stack">
      <section class="card" id="setRadius"><h2>${ic('ph-map-pin', 1)} ${t('set_radius')}</h2>
        <div class="stepper"><button class="step" type="button" data-radius="-0.5" aria-label="−0.5 km">${ic('ph-minus')}</button><span class="val">${S.settings.radius} km</span><button class="step plus" type="button" data-radius="0.5" aria-label="+0.5 km">${ic('ph-plus')}</button></div>
        <p class="note">${ic('ph-info', 1)} ${t('set_radiusNote', { n: S.settings.radius })}</p></section>
      <section class="card" id="setDocs"><h2>${ic('ph-file-text', 1)} ${t('set_docs')}</h2>
        <div class="rows">${docRow('fssai', 'ph-shield-check')}${docRow('gst', 'ph-file-text')}${docRow('aadhaar', 'ph-identification-card')}${docRow('pan', 'ph-identification-card')}${docRow('licence', 'ph-seal-check')}${docRow('bank', 'ph-bank')}</div></section>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------- More (phone) and Help */
function vMore() {
  return `${pageHead('more_title')}
  <div class="more-grid" id="moreGrid">${MORE.map(id => `<a class="more-tile" href="#${id}"><span class="ti">${ic(ICON[id], 1)}</span><b>${t('nav_' + id)}</b><span>${t('hint_' + id)}</span></a>`).join('')}</div>`;
}
function vHelp() {
  return `
  ${pageHead('help_title')}
  <div class="help-list" id="helpList">
    <button class="help-row" type="button" data-cmd="guideHome">${ic('ph-lightbulb', 1)}<span>${t('help_guide')}</span>${ic('ph-caret-right')}</button>
    <div class="help-row">${ic('ph-translate', 1)}<span>${t('help_lang')}</span>
      <div class="seg"><button type="button" data-lang="en" class="${S.lang !== 'hi' ? 'sel' : ''}">English</button><button type="button" data-lang="hi" class="${S.lang === 'hi' ? 'sel' : ''}">हिंदी</button></div></div>
    <button class="help-row" type="button" data-cmd="testOrder">${ic('ph-bell-ringing', 1)}<span>${t('help_test')}</span>${ic('ph-caret-right')}</button>
    <button class="help-row" type="button" data-cmd="call">${ic('ph-phone', 1)}<span>${t('help_call')}</span>${ic('ph-caret-right')}</button>
    <button class="help-row danger" type="button" data-cmd="reset">${ic('ph-arrow-counter-clockwise', 1)}<span>${t('help_reset')}</span>${ic('ph-caret-right')}</button>
  </div>
  <p class="foot">${t('demo')}</p>`;
}

const VIEWS = { home: vHome, orders: vOrders, delivery: vDelivery, counter: vCounter, stock: vStock, money: vMoney, customers: vCustomers, offers: vOffers, staff: vStaff, settings: vSettings, help: vHelp, more: vMore };

function render() {
  const r = route();
  document.documentElement.lang = S.lang === 'hi' ? 'hi' : 'en';
  $('#ribbon').textContent = t('demo');
  renderNav(r);
  renderTop(r);
  $('#view').innerHTML = VIEWS[r]();
  $('#view').dataset.route = r;
  document.title = `${t(r === 'more' ? 'nav_more' : 'nav_' + r)} | ${t('appName')}`;
}

/* ---------------------------------------------------------------- actions */
function advance(id) {
  const o = S.orders.find(x => String(x.id) === String(id));
  if (!o) return;
  if (o.stage === 'ready') return openRiderPick(o.id);
  const i = STAGES.indexOf(o.stage);
  if (i < 0 || i >= 4) return;
  o.stage = STAGES[i + 1];
  if (o.stage === 'done') {
    const r = S.riders.find(x => x.status === 'busy' && x.order === o.id);
    if (r) { r.status = 'free'; r.order = null; r.trips++; if (o.pay === 'cod') r.cash += total(o); }
    o.items.forEach(([k, q]) => { const p = prod(k); if (p) p.stock = Math.max(0, p.stock - q); logStock(k, -q, 'online'); });
    chime(); toast(t('orderDone'), 'ph-confetti');
  } else tick();
  save(); render(); flash(o.id);
}
function flash(id) {
  const card = document.querySelector(`.order[data-id="${id}"]`);
  if (card) { card.classList.add('moved'); card.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); }
}
function assignRider(orderId, riderId) {
  const o = S.orders.find(x => String(x.id) === String(orderId)), r = S.riders.find(x => x.id === riderId);
  if (!o || !r || r.status !== 'free') return;
  o.stage = 'onway'; o.rider = r.name; r.status = 'busy'; r.order = o.id;
  closeSheet(); tick(); save(); render(); flash(o.id);
  toast(t('riderComing', { name: r.name }), 'ph-moped');
}
function addOrder() {
  const pool = S.products.filter(p => !isOut(p)).map(p => p.k).sort(() => Math.random() - 0.5);
  const items = pool.slice(0, 1 + Math.floor(Math.random() * 3)).map(k => [k, 1 + Math.floor(Math.random() * 2)]);
  if (!items.length) items.push(['milk', 1]);
  const name = PEOPLE[S.nextId % PEOPLE.length];
  S.orders.push({ id: S.nextId++, name, items, t: Date.now(), stage: 'new', pay: Math.random() < 0.5 ? 'cod' : 'upi' });
  S.open = true;
  save(); chime(); render();
  toast(t('newOrderFrom', { name }), 'ph-bell-ringing');
}
let toastTimer = 0;
function toast(msg, icon = 'ph-check-circle') {
  const el = $('#toast');
  el.innerHTML = `${ic(icon, 1)}<span>${esc(msg)}</span>`;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ---------------------------------------------------------------- bottom sheets (step by step forms) */
function openSheet(title, steps, step, body, foot) {
  const w = $('#sheet');
  w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="sh-head"><div><h2>${title}</h2>${steps > 1 ? `<div class="sh-steps" aria-hidden="true">${Array.from({ length: steps }, (_, i) => `<i class="${i < step ? 'on' : ''}"></i>`).join('')}</div>` : ''}</div>
      <button class="close" type="button" data-cmd="closeSheet" aria-label="${t('close')}">${ic('ph-x')}</button></div>
    ${body}${foot ? `<div class="sh-foot">${foot}</div>` : ''}</div>`;
  w.hidden = false;
}
function closeSheet() { const w = $('#sheet'); w.hidden = true; w.innerHTML = ''; SH = null; }
const pickGrid = (keys, sel) => keys.length
  ? `<div class="pick">${keys.map(k => `<button type="button" class="pk ${sel === k ? 'sel' : ''}" data-sp="${k}">${pimg(k, 48)}<span>${esc(pname(k))}</span></button>`).join('')}</div>`
  : empty('allAdded');
const stepper = (label, icon, val, field, stepv) => `<div class="field"><label>${ic(icon, 1)} ${label}</label>
  <div class="stepper"><button class="step" type="button" data-sv="${field}:${-stepv}" aria-label="−">${ic('ph-minus')}</button><span class="val">${val}</span><button class="step plus" type="button" data-sv="${field}:${stepv}" aria-label="+">${ic('ph-plus')}</button></div></div>`;
const backBtn = `<button class="btn" type="button" data-cmd="shBack">${ic('ph-arrow-left', 1)} ${t('back')}</button>`;
const selItem = k => `<div class="sel-item">${pimg(k, 44)}${esc(pname(k))}</div>`;

/* One sheet state object; its kind decides the steps. */
let SH = null;
function drawSheet() {
  if (!SH) return;
  const { kind, step } = SH;
  if (kind === 'rider') {
    const o = S.orders.find(x => x.id === SH.order), free = S.riders.filter(r => r.status === 'free');
    const body = `<div class="sel-item"><span class="avatar">${initials(o.name)}</span>${esc(o.name)} · #${o.id} · ${rs(total(o))}</div>
      ${free.length ? '' : `<p class="empty-line warn">${ic('ph-warning', 1)} ${t('noFreeRider')}</p>`}
      <div class="rider-pick">${S.riders.map(r => `<button type="button" class="rp ${r.status}" data-assign="${o.id}:${r.id}" ${r.status === 'free' ? '' : 'disabled'}>
        <span class="avatar big">${initials(r.name)}</span><span class="rm"><b>${esc(r.name)}</b><span>${r.status === 'free' ? t('r_free') : r.status === 'busy' ? t('r_busy', { id: r.order }) : t('r_off')} · ${t('kmAway', { n: r.km })}</span></span>${r.status === 'free' ? ic('ph-caret-right') : ''}</button>`).join('')}</div>`;
    return openSheet(t('pickRider'), 1, 1, body, free.length ? '' : `<button class="btn" type="button" data-cmd="requestRider">${ic('ph-user-plus', 1)} ${t('requestRider')}</button>`);
  }
  if (kind === 'add') {
    if (step === 1) return openSheet(t('addProduct'), 3, 1, `<p class="sh-q">${t('pickItem')}</p>${pickGrid(Object.keys(CATALOG).filter(k => !prod(k)), SH.k)}`);
    if (step === 2) return openSheet(t('addProduct'), 3, 2, `${selItem(SH.k)}<p class="sh-q">${t('pickSize')}</p><div class="sizes">${CATALOG[SH.k].sizes.map(s => `<button type="button" class="chip ${SH.size === s ? 'sel' : ''}" data-ssize="${esc(s)}">${esc(s)}</button>`).join('')}</div>`, backBtn);
    return openSheet(t('addProduct'), 3, 3, `${selItem(SH.k)}${stepper(t('price'), 'ph-currency-inr', rs(SH.price), 'price', 5)}${stepper(t('count'), 'ph-package', SH.qty, 'qty', 1)}`, backBtn + `<button class="btn primary lg" type="button" data-cmd="shSave">${ic('ph-check', 1)} ${t('save')}</button>`);
  }
  if (kind === 'wh') {
    if (step === 1) return openSheet(t('wh_ask'), 2, 1, `<p class="sh-q">${t('pickItem')}</p>${pickGrid(S.products.map(p => p.k), SH.k)}`);
    return openSheet(t('wh_ask'), 2, 2, `${selItem(SH.k)}${stepper(t('howMany'), 'ph-package', SH.qty, 'qty', 5)}`, backBtn + `<button class="btn primary lg" type="button" data-cmd="shSave">${ic('ph-paper-plane-tilt', 1)} ${t('send')}</button>`);
  }
  if (kind === 'dmg') {
    if (step === 1) return openSheet(t('dmg_report'), 3, 1, `<p class="sh-q">${t('pickItem')}</p>${pickGrid(S.products.filter(p => p.stock > 0).map(p => p.k), SH.k)}`);
    if (step === 2) return openSheet(t('dmg_report'), 3, 2, `${selItem(SH.k)}<p class="sh-q">${t('whyQ')}</p><div class="type-grid">${Object.keys(WHY_ICON).map(w => `<button type="button" class="type-b ${SH.why === w ? 'sel' : ''}" data-swhy="${w}">${ic(WHY_ICON[w], 1)}<span>${t('why_' + w)}</span></button>`).join('')}</div>`, backBtn);
    return openSheet(t('dmg_report'), 3, 3, `${selItem(SH.k)}${stepper(t('howMany'), 'ph-package', SH.qty, 'qty', 1)}`, backBtn + `<button class="btn primary lg" type="button" data-cmd="shSave">${ic('ph-check', 1)} ${t('save')}</button>`);
  }
  if (kind === 'offer') {
    if (step === 1) return openSheet(t('off_create'), 2, 1, `<p class="sh-q">${t('off_type')}</p><div class="type-grid">${Object.keys(OFFER_ICON).map(ty => `<button type="button" class="type-b ${SH.type === ty ? 'sel' : ''}" data-stype="${ty}">${ic(OFFER_ICON[ty], 1)}<span>${t('off_t_' + ty)}</span></button>`).join('')}</div>`);
    if (SH.type === 'b2g1') return openSheet(t('off_create'), 2, 2, `<p class="sh-q">${t('pickItem')}</p>${pickGrid(S.products.map(p => p.k), SH.k)}`, backBtn + `<button class="btn primary lg" type="button" data-cmd="shSave" ${SH.k ? '' : 'disabled'}>${ic('ph-check', 1)} ${t('save')}</button>`);
    const preview = `<div class="sel-item">${ic(OFFER_ICON[SH.type], 1)} ${esc(offerText(SH))}</div>`;
    const val = SH.type === 'free' ? '' : stepper(t('off_value'), 'ph-tag', SH.type === 'pct' ? SH.v + '%' : rs(SH.v), 'v', SH.type === 'pct' ? 5 : 10);
    return openSheet(t('off_create'), 2, 2, preview + val + stepper(t('off_min'), 'ph-shopping-bag', rs(SH.min), 'min', 50), backBtn + `<button class="btn primary lg" type="button" data-cmd="shSave">${ic('ph-check', 1)} ${t('save')}</button>`);
  }
  if (kind === 'staff') {
    return openSheet(t('stf_add'), 1, 1, `<div class="field"><label for="stfName">${ic('ph-user', 1)} ${t('stf_name')}</label><input id="stfName" class="input" type="text" autocomplete="off" maxlength="30" value="${esc(SH.name || '')}"></div>
      <p class="sh-q">${t('stf_role')}</p><div class="type-grid">${Object.keys(ROLE_ICON).map(r => `<button type="button" class="type-b ${SH.role === r ? 'sel' : ''}" data-srole="${r}">${ic(ROLE_ICON[r], 1)}<span>${t('role_' + r)}</span></button>`).join('')}</div>`,
      `<button class="btn primary lg" type="button" data-cmd="shSave">${ic('ph-check', 1)} ${t('save')}</button>`);
  }
}
function openRiderPick(orderId) { SH = { kind: 'rider', order: orderId, step: 1 }; drawSheet(); }
function sheetSave() {
  const s = SH;
  if (s.kind === 'add') {
    S.products.unshift({ k: s.k, size: s.size, price: s.price, stock: s.qty, on: s.qty > 0 });
    logStock(s.k, s.qty, 'added');
    toast(t('saved', { name: pname(s.k) }));
  } else if (s.kind === 'wh') {
    S.warehouse.push({ id: S.nextRow++, k: s.k, qty: s.qty, status: 'asked', t: Date.now() });
    toast(t('wh_sent', { n: s.qty, name: pname(s.k) }), 'ph-paper-plane-tilt');
  } else if (s.kind === 'dmg') {
    const p = prod(s.k), q = Math.min(s.qty, p.stock);
    p.stock -= q;
    S.damage.unshift({ k: s.k, qty: q, why: s.why, t: Date.now() });
    logStock(s.k, -q, 'damaged');
    toast(t('dmg_saved', { n: q, name: pname(s.k) }), 'ph-trash');
  } else if (s.kind === 'offer') {
    const code = s.type === 'pct' ? 'NOOR' + s.v : s.type === 'flat' ? 'SAVE' + s.v : s.type === 'free' ? 'FREEDEL' : '';
    S.offers.unshift({ id: S.nextRow++, type: s.type, v: s.v, min: s.min, k: s.k, on: true, used: 0, code });
    toast(t('off_saved'), 'ph-tag');
  } else if (s.kind === 'staff') {
    const name = ($('#stfName').value || '').trim();
    if (!name) { $('#stfName').focus(); return; }
    S.staff.push({ id: S.nextRow++, name, role: s.role || 'helper', att: null });
    toast(t('stf_saved', { name }), 'ph-user-plus');
  }
  closeSheet(); chime(); save(); render();
}

/* ---------------------------------------------------------------- counter bill */
function cartAdd(k, n) {
  const p = prod(k); if (!p) return;
  const q = Math.max(0, Math.min(p.stock, (S.cart[k] || 0) + n));
  if (q) S.cart[k] = q; else delete S.cart[k];
  tick(); save(); render();
}
function payBill(how) {
  const items = Object.entries(S.cart).filter(([, q]) => q > 0);
  if (!items.length) return;
  const bill = { id: S.nextBill++, items, pay: how, t: Date.now() };
  items.forEach(([k, q]) => { const p = prod(k); p.stock = Math.max(0, p.stock - q); logStock(k, -q, 'counter'); });
  S.bills.unshift(bill); S.cart = {};
  chime(); save(); render();
  toast(t('billSaved', { amt: rs(total(bill)) }), 'ph-receipt');
}

/* ---------------------------------------------------------------- lightbulb guide: highlight one area, say what it does, Next */
const GUIDES = {
  home: [['#attn', 'g_home_attn'], ['#tiles', 'g_home_tiles'], ['#chartCard', 'g_home_chart'], ['#recentCard', 'g_home_recent'],
    ['#lowCard', 'g_home_low'], ['#shopToggle', 'g_toggle'], ['@nav', 'g_nav'], ['#ideaBtn', 'g_bulb']],
  orders: [['#stageStrip', 'g_ord_strip'], ['.order', 'g_ord_card'], ['.order .o-meta', 'g_ord_meta'], ['.order .act', 'g_ord_act'], ['#doneList', 'g_ord_done']],
  delivery: [['#rideStats', 'g_del_stats'], ['#waitRider', 'g_del_wait'], ['.rider', 'g_del_card'], ['.rider .r-cash', 'g_del_cash'], ['#deliveryTabs', 'g_del_tabs']],
  counter: [['#posGrid', 'g_pos_grid'], ['#billBox', 'g_pos_bill'], ['#payBtns', 'g_pos_pay'], ['#counterTabs', 'g_pos_tabs']],
  stock: [['#stockTabs', 'g_stk_tabs'], ['#stockChips', 'g_stk_chips'], ['#addBtn', 'g_stk_add'], ['.prod .p-stock', 'g_stk_count'], ['.prod .avail', 'g_stk_avail']],
  money: [['#youGet', 'g_mon_you'], ['#payDate', 'g_mon_date'], ['#howCard', 'g_mon_how'], ['#topItems', 'g_mon_top'], ['#pastCard', 'g_mon_past']],
  customers: [['#custStats', 'g_cus_stats'], ['#custChips', 'g_cus_chips'], ['.cust', 'g_cus_card']],
  offers: [['#addOffer', 'g_off_add'], ['.offer', 'g_off_card'], ['.offer .avail', 'g_off_switch']],
  staff: [['#staffStats', 'g_stf_stats'], ['.staff .att', 'g_stf_att'], ['#addStaff', 'g_stf_add']],
  settings: [['#setShop', 'g_set_shop'], ['#setRadius', 'g_set_radius'], ['#setDocs', 'g_set_docs']],
  help: [['#helpList', 'g_help_list'], ['#ideaBtn', 'g_bulb']],
  more: [['#moreGrid', 'g_more'], ['#ideaBtn', 'g_bulb']]
};
const resolveSel = sel => sel === '@nav' ? (innerWidth >= 900 ? '#nav .side' : '#nav .tabs') : sel;

let guide = null, raf = 0;
function startGuide() {
  closeSheet();
  const r = route();
  if (TAB[r]) TAB[r] = TAB_DEFAULT[r];
  if (r === 'stock') stockFilter = 'all';
  if (r === 'customers') custFilter = 'all';
  render();
  const steps = GUIDES[r].filter(([sel]) => document.querySelector(resolveSel(sel)));
  if (!steps.length) return;
  guide = { r, steps, i: 0 };
  const c = $('#coach');
  c.className = 'coach'; c.innerHTML = ''; c.hidden = false;
  showStep();
}
function showStep() {
  const sel = resolveSel(guide.steps[guide.i][0]), key = guide.steps[guide.i][1];
  const el = $(sel);
  if (!el) return endGuide();
  cancelAnimationFrame(raf);
  if (!el.closest('#top, #nav')) {
    const box = (el.closest('.order, .prod, .rider') || el).getBoundingClientRect();
    const topH = $('#top').getBoundingClientRect().bottom;
    const extra = guide.r === 'orders' && el.id !== 'stageStrip' ? 100 : 0;
    window.scrollTo({ top: Math.max(0, scrollY + box.top - topH - 16 - extra), behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  const n = guide.steps.length, last = guide.i === n - 1;
  $('#coach').innerHTML = `
    <div class="blk" data-b="t"></div><div class="blk" data-b="b"></div><div class="blk" data-b="l"></div><div class="blk" data-b="r"></div>
    <div class="ring"></div>
    <div class="bubble" role="dialog" aria-live="polite">
      <div class="b-top">
        <span class="b-bulb">${ic('ph-lightbulb', 1)}</span>
        <span class="b-steps" aria-label="${t('stepOf', { a: guide.i + 1, b: n })}">${Array.from({ length: n }, (_, i) => `<i class="${i < guide.i ? 'done' : i === guide.i ? 'cur' : ''}"></i>`).join('')}</span>
        <button class="close" type="button" data-cmd="endGuide" aria-label="${t('close')}">${ic('ph-x')}</button>
      </div>
      <p class="b-text">${t(key)}</p>
      <div class="b-foot">
        ${guide.i > 0 ? `<button class="btn" type="button" data-cmd="guideBack">${ic('ph-arrow-left', 1)} ${t('back')}</button>` : '<span></span>'}
        <button class="btn primary lg" type="button" data-cmd="${last ? 'endGuide' : 'guideNext'}">${last ? `${ic('ph-check', 1)} ${t('done')}` : `${t('next')} ${ic('ph-arrow-right', 1)}`}</button>
      </div>
    </div>`;
  tick();
  const loop = () => { position(sel); raf = requestAnimationFrame(loop); };
  loop();
}
function place(el, x, y, w, h) {
  if (!el) return;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.width = Math.max(0, w) + 'px'; el.style.height = Math.max(0, h) + 'px';
}
function position(sel) {
  const el = $(sel), c = $('#coach');
  if (!el || !c.firstElementChild) return;
  const r = el.getBoundingClientRect(), pad = 8, W = innerWidth, H = innerHeight;
  const x = r.left - pad, y = r.top - pad, w = r.width + pad * 2, h = r.height + pad * 2;
  place(c.querySelector('[data-b=t]'), 0, 0, W, y);
  place(c.querySelector('[data-b=b]'), 0, y + h, W, H - y - h);
  place(c.querySelector('[data-b=l]'), 0, y, x, h);
  place(c.querySelector('[data-b=r]'), x + w, y, W - x - w, h);
  place(c.querySelector('.ring'), x, y, w, h);
  const b = c.querySelector('.bubble');
  if (b) b.classList.toggle('at-top', r.top + r.height / 2 > H * 0.55);
}
function endGuide() {
  cancelAnimationFrame(raf);
  const r = guide && guide.r;
  guide = null;
  hideOverlay();
  if (r) { S.seen[r] = true; S.intro = true; save(); render(); toast(t('guideEnd'), 'ph-lightbulb'); }
}

/* ---------------------------------------------------------------- first visit */
function showSplash() {
  const c = $('#coach');
  c.hidden = false; c.className = 'coach splash';
  c.innerHTML = `<div class="splash-card">
    <div class="logo">${ic('ph-storefront', 1)}<span>SaveCo</span></div>
    <h1>Choose your language<span>अपनी भाषा चुनें</span></h1>
    <div class="lang-btns">
      <button class="lang-btn" type="button" data-lang="en"><b>English</b><span>A</span></button>
      <button class="lang-btn" type="button" data-lang="hi"><b>हिंदी</b><span>अ</span></button>
    </div></div>`;
}
function showWelcome() {
  const c = $('#coach');
  c.hidden = false; c.className = 'coach splash';
  c.innerHTML = `<div class="splash-card">
    <div class="big-bulb">${ic('ph-lightbulb', 1)}</div>
    <h1>${t('welcome_t')}</h1><p>${t('welcome_b')}</p>
    <div class="splash-actions">
      <button class="btn primary lg" type="button" data-cmd="welcomeGo">${ic('ph-play', 1)} ${t('welcome_go')}</button>
      <button class="btn ghost" type="button" data-cmd="welcomeLater">${t('welcome_later')}</button>
    </div></div>`;
}
function hideOverlay() { const c = $('#coach'); c.hidden = true; c.innerHTML = ''; c.className = 'coach'; }

/* ---------------------------------------------------------------- one click handler for the whole app */
const ATTRS = ['go', 'act', 'assign', 'cash', 'payout', 'tab', 'cart', 'cplus', 'cminus', 'pay', 'plus', 'minus', 'avail', 'accept', 'filter', 'cfilter',
  'offer', 'att', 'radius', 'lang', 'scroll', 'sp', 'ssize', 'sv', 'swhy', 'stype', 'srole', 'cmd'];
const SELECTOR = ATTRS.map(a => `[data-${a}]`).join(',');
document.addEventListener('click', e => {
  if (e.target === $('#sheet')) { closeSheet(); return; }
  const el = e.target.closest(SELECTOR);
  if (!el) {
    if (e.target.closest('.coach .blk, .coach .ring')) { const b = $('.bubble'); if (b) { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); } }
    return;
  }
  if (el.disabled) return;
  const d = el.dataset;
  if (d.go) { const [pg, tb] = d.go.split(':'); if (tb) TAB[pg] = tb; if (route() === pg) render(); else location.hash = pg; return; }
  if (d.act) { advance(d.act); return; }
  if (d.assign) { const [o, r] = d.assign.split(':'); assignRider(o, r); return; }
  if (d.cash) { const r = S.riders.find(x => x.id === d.cash); const amt = r.cash; r.cash = 0; chime(); save(); render(); toast(t('cashTaken', { amt: rs(amt), name: r.name }), 'ph-hand-coins'); return; }
  if (d.payout) { const r = S.riders.find(x => x.id === d.payout); r.paid = true; chime(); save(); render(); toast(t('payoutDone', { name: r.name }), 'ph-hand-coins'); return; }
  if (d.tab) { const [pg, tb] = d.tab.split(':'); TAB[pg] = tb; tick(); render(); return; }
  if (d.cart) { cartAdd(d.cart, 1); return; }
  if (d.cplus) { cartAdd(d.cplus, 1); return; }
  if (d.cminus) { cartAdd(d.cminus, -1); return; }
  if (d.pay) { payBill(d.pay); return; }
  if (d.plus || d.minus) {
    const p = prod(d.plus || d.minus);
    if (d.plus) { p.stock++; if (p.stock === 1) p.on = true; logStock(p.k, 1, 'added'); }
    else if (p.stock > 0) { p.stock--; logStock(p.k, -1, 'counter'); }
    tick(); save(); render(); return;
  }
  if (d.avail) {
    const p = prod(d.avail);
    p.on = !p.on;
    if (p.on && p.stock === 0) p.stock = 1;
    tick(); save(); render();
    toast(t(p.on ? 'availOn' : 'availOff', { name: pname(p.k) }), p.on ? 'ph-eye' : 'ph-eye-slash');
    return;
  }
  if (d.accept) {
    const w = S.warehouse.find(x => String(x.id) === d.accept), p = prod(w.k);
    if (p) { p.stock += w.qty; p.on = true; }
    w.status = 'done'; logStock(w.k, w.qty, 'received');
    chime(); save(); render(); toast(t('wh_accepted', { n: w.qty, name: pname(w.k) }), 'ph-warehouse');
    return;
  }
  if (d.filter) { stockFilter = d.filter; tick(); render(); return; }
  if (d.cfilter) { custFilter = d.cfilter; tick(); render(); return; }
  if (d.offer) { const o = S.offers.find(x => String(x.id) === d.offer); o.on = !o.on; tick(); save(); render(); toast(t(o.on ? 'offOn' : 'offOff'), 'ph-tag'); return; }
  if (d.att) {
    const [id, st] = d.att.split(':'), s = S.staff.find(x => String(x.id) === id);
    s.att = s.att === st ? null : st;
    tick(); save(); render(); if (s.att) toast(t('stf_marked', { name: s.name, s: t('stf_' + st) }), 'ph-identification-badge');
    return;
  }
  if (d.radius) { S.settings.radius = Math.min(6, Math.max(0.5, S.settings.radius + Number(d.radius))); tick(); save(); render(); return; }
  if (d.lang) { const first = !S.lang; S.lang = d.lang; save(); render(); if (first) showWelcome(); else tick(); return; }
  if (d.scroll) { const g = document.getElementById(d.scroll); if (g) g.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); return; }
  if (d.sp) {
    SH.k = d.sp; tick();
    if (SH.kind === 'add') { SH.price = CATALOG[d.sp].price; SH.size = null; SH.step = 2; }
    else if (SH.kind === 'wh' || SH.kind === 'dmg') SH.step = 2;
    drawSheet(); return;
  }
  if (d.ssize) { SH.size = d.ssize; SH.step = 3; tick(); drawSheet(); return; }
  if (d.swhy) { SH.why = d.swhy; SH.step = 3; tick(); drawSheet(); return; }
  if (d.stype) {
    SH.type = d.stype; SH.step = 2; SH.k = null;
    Object.assign(SH, { pct: { v: 10, min: 499 }, flat: { v: 50, min: 399 }, free: { v: 0, min: 499 }, b2g1: { v: 0, min: 0 } }[d.stype]);
    tick(); drawSheet(); return;
  }
  if (d.srole) { SH.name = ($('#stfName') || {}).value || ''; SH.role = d.srole; tick(); drawSheet(); return; }
  if (d.sv) {
    const [f, n] = d.sv.split(':');
    const max = SH.kind === 'dmg' ? prod(SH.k).stock : 999;
    SH[f] = Math.max(f === 'qty' && SH.kind !== 'add' ? 1 : f === 'v' ? 5 : 0, Math.min(f === 'qty' ? max : 99999, SH[f] + Number(n)));
    if (f === 'v' && SH.type === 'pct') SH.v = Math.min(50, SH.v);
    tick(); drawSheet(); return;
  }

  switch (d.cmd) {
    case 'toggleShop':
      S.open = !S.open; tick(); save(); render();
      toast(S.open ? t('shopOpenToast') : t('shopClosedToast'), S.open ? 'ph-storefront' : 'ph-moon');
      break;
    case 'lang': S.lang = S.lang === 'hi' ? 'en' : 'hi'; save(); render(); break;
    case 'guide': startGuide(); break;
    case 'guideNext': guide.i++; showStep(); break;
    case 'guideBack': guide.i = Math.max(0, guide.i - 1); showStep(); break;
    case 'endGuide': endGuide(); break;
    case 'guideHome': if (route() !== 'home') { location.hash = 'home'; setTimeout(startGuide, 150); } else startGuide(); break;
    case 'welcomeGo': hideOverlay(); if (route() !== 'home') location.hash = 'home'; setTimeout(startGuide, 150); break;
    case 'welcomeLater': hideOverlay(); S.intro = true; save(); render(); break;
    case 'addProduct': SH = { kind: 'add', step: 1, qty: 10 }; drawSheet(); break;
    case 'whAsk': SH = { kind: 'wh', step: 1, qty: 10 }; drawSheet(); break;
    case 'dmgReport': SH = { kind: 'dmg', step: 1, qty: 1 }; drawSheet(); break;
    case 'offerCreate': SH = { kind: 'offer', step: 1 }; drawSheet(); break;
    case 'staffAdd': SH = { kind: 'staff', step: 1, role: 'picker' }; drawSheet(); setTimeout(() => { const i = $('#stfName'); if (i) i.focus(); }, 50); break;
    case 'shBack': SH.step = Math.max(1, SH.step - 1); drawSheet(); break;
    case 'shSave': sheetSave(); break;
    case 'closeSheet': closeSheet(); break;
    case 'clearBill': S.cart = {}; tick(); save(); render(); break;
    case 'scan': toast(t('scanToast'), 'ph-barcode'); break;
    case 'requestRider': closeSheet(); toast(t('requestRiderToast'), 'ph-user-plus'); break;
    case 'report': toast(t('reportToast'), 'ph-download-simple'); break;
    case 'callCust': toast(t('callToast'), 'ph-phone'); break;
    case 'upload': toast(t('uploadToast'), 'ph-upload-simple'); break;
    case 'edit': toast(t('editToast'), 'ph-pencil-simple'); break;
    case 'testOrder': addOrder(); break;
    case 'call': toast(t('help_callNote'), 'ph-phone'); break;
    case 'reset': {
      hideOverlay(); closeSheet(); guide = null; cancelAnimationFrame(raf);
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      S = seed(); stockFilter = 'all'; custFilter = 'all'; Object.assign(TAB, TAB_DEFAULT);
      if (location.hash && location.hash !== '#home') location.hash = 'home'; else render();
      showSplash();
      break;
    }
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#sheet').hidden) { closeSheet(); return; }
  if (e.key === 'Enter' && e.target.id === 'stfName') { sheetSave(); return; }
  if (!guide) return;
  if (e.key === 'Escape') endGuide();
  else if (e.key === 'ArrowRight' && guide.i < guide.steps.length - 1) { guide.i++; showStep(); }
  else if (e.key === 'ArrowLeft' && guide.i > 0) { guide.i--; showStep(); }
});
document.addEventListener('toggle', e => { if (e.target.id === 'doneList') openDone = e.target.open; }, true);
window.addEventListener('hashchange', () => {
  if (guide) { cancelAnimationFrame(raf); guide = null; hideOverlay(); }
  closeSheet(); render(); window.scrollTo(0, 0);
});

/* Keep "waiting N min" fresh. */
setInterval(() => {
  if (!$('#sheet').hidden || guide) return;
  const r = route();
  if (r === 'home' || r === 'orders') render();
}, 30000);

render();
if (!S.lang) showSplash();
else if (!S.intro) showWelcome();
})();
