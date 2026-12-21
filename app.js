/* SaveCo Shop, design concept. Plain JavaScript, no build step.
   All data is sample data kept in this browser only (localStorage). */
(() => {
'use strict';

const KEY = 'saveco-shop-demo-v2';
const IMG = cp => `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cp}.svg`;
const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- words */
const STR = {
  en: {
    appName: 'SaveCo Shop', store: 'Noor General Store',
    demo: 'Design concept with sample data. Not the live shop.',
    nav_home: 'Home', nav_orders: 'Orders', nav_stock: 'Stock', nav_money: 'Money', nav_help: 'Help',
    open: 'Open', closed: 'Closed', guide: 'Show guide',
    shopOpenToast: 'Shop open. Customers can order now.',
    shopClosedToast: 'Shop closed. Customers cannot order now.',
    tapToOpen: 'Tap to open the shop',
    attn_new: '{n} new orders waiting', attn_new1: '1 new order waiting',
    attn_cta: 'Tap to start packing', attn_late: '{n} waiting too long. Tap to start',
    attn_clear: 'All done. No order waiting', attn_closed: 'Your shop is closed. Customers cannot order.',
    tile_new: 'New orders', tile_sale: "Today's sale", tile_low: 'Low stock', tile_way: 'On the way',
    sale7: 'Sales this week', today: 'Today',
    recent: 'Latest orders', seeAll: 'See all', lowList: 'Running low', addStock: 'Add stock',
    nothingLow: 'Nothing is running low.',
    st_new: 'New', st_packing: 'Packing', st_ready: 'Ready', st_onway: 'On the way', st_done: 'Delivered',
    act_new: 'Start packing', act_packing: 'Packing done', act_ready: 'Give to rider', act_onway: 'Delivered',
    waiting: 'Waiting {n} min', items: '{n} items', riding: '{name} is delivering',
    noOrders: 'No orders here right now.', doneToday: 'Delivered today',
    riderComing: 'Rider {name} is coming to pick up.', orderDone: 'Order delivered. Well done!',
    newOrderFrom: 'New order from {name}',
    stock_all: 'All', stock_low: 'Low', stock_out: 'Finished',
    left: '{n} left', leftWord: 'left', inStock: 'Customers can buy', outStock: 'Hidden from customers', finished: 'Finished',
    availOn: '{name} is shown to customers.', availOff: '{name} is hidden from customers.',
    addProduct: 'Add new item', noneHere: 'No items here.',
    pickItem: 'Which item?', pickSize: 'Which size?', price: 'Price', count: 'How many do you have?',
    save: 'Save item', back: 'Back', next: 'Next', done: 'Got it', close: 'Close',
    saved: '{name} added to your shop.', allAdded: 'All items are already in your shop.',
    money_week: 'Your money this week', money_comes: 'Comes to your bank on {d}',
    m_how: 'How it is counted', m_sale: 'Total sale', m_fee: 'SaveCo fee', m_delivery: 'Delivery charge', m_you: 'You get',
    m_past: 'Money already paid', m_paid: 'Paid', sampleRates: 'Sample rates for this demo.',
    help_title: 'Help', help_guide: 'Show the guide for the Home screen', help_lang: 'Language',
    help_test: 'Get a test order', help_call: 'Call SaveCo team',
    help_callNote: 'The real phone number will be added in the live app.', help_reset: 'Start the demo again',
    welcome_t: 'Welcome to your shop app',
    welcome_b: 'We will show you around, one step at a time. Tap the bulb on any screen to see the guide again.',
    welcome_go: 'Show me', welcome_later: 'Later',
    guideEnd: 'You can tap the bulb anytime to see this again.',
    stepOf: '{a} of {b}',
    g_home_attn: 'This box tells you what needs your attention right now. Tap it to act.',
    g_home_tiles: "Your day in 4 numbers: new orders, today's sale, low stock and orders on the way. Tap a box to open it.",
    g_home_chart: 'Sales for the last 7 days. The dark green bar is today.',
    g_home_recent: 'Your latest orders. Tap one to go to Orders.',
    g_home_low: 'Items that are running low or finished. Tap one to add stock.',
    g_toggle: 'This opens or closes your shop. Green means open. Red means closed.',
    g_nav: 'Use these buttons to move between screens: Home, Orders, Stock, Money and Help.',
    g_bulb: 'Tap this bulb on any screen to see its guide.',
    g_ord_strip: 'How many orders are at each step. Tap one to jump there.',
    g_ord_card: 'Each order shows the customer, the items with pictures, and the total amount.',
    g_ord_meta: 'How long the customer has waited. Red means too long. The green lines show how far the order has moved.',
    g_ord_act: 'One big button for the next step: Start packing, Packing done, Give to rider, Delivered.',
    g_ord_done: 'Orders delivered today are kept here.',
    g_stk_chips: 'Show all items, only items running low, or only finished items.',
    g_stk_add: 'Add a new item in 3 easy steps: pick it, pick the size, set price and quantity.',
    g_stk_count: 'Tap plus when new stock comes. Tap minus when you sell it outside the app.',
    g_stk_avail: 'Switch off to hide an item from customers. Switch on to show it again.',
    g_mon_you: 'This is the money you get this week.',
    g_mon_date: 'The day this money comes to your bank.',
    g_mon_how: 'How it is counted: total sale, minus the SaveCo fee and the delivery charge.',
    g_mon_past: 'Money that has already been paid to you.',
    g_help_list: 'Change the language, get a test order, or call the SaveCo team from here.'
  },
  hi: {
    appName: 'SaveCo दुकान', store: 'नूर जनरल स्टोर',
    demo: 'यह नया डिज़ाइन है, सैंपल डेटा के साथ। असली दुकान नहीं।',
    nav_home: 'होम', nav_orders: 'ऑर्डर', nav_stock: 'सामान', nav_money: 'पैसा', nav_help: 'मदद',
    open: 'खुली', closed: 'बंद', guide: 'गाइड देखें',
    shopOpenToast: 'दुकान खुली। अब ग्राहक ऑर्डर कर सकते हैं।',
    shopClosedToast: 'दुकान बंद। अब ग्राहक ऑर्डर नहीं कर सकते।',
    tapToOpen: 'दुकान खोलने के लिए दबाएँ',
    attn_new: '{n} नए ऑर्डर इंतज़ार में', attn_new1: '1 नया ऑर्डर इंतज़ार में',
    attn_cta: 'पैकिंग शुरू करने के लिए दबाएँ', attn_late: '{n} ऑर्डर देर से। शुरू करने के लिए दबाएँ',
    attn_clear: 'सब काम पूरा। कोई ऑर्डर बाकी नहीं', attn_closed: 'दुकान बंद है। ग्राहक ऑर्डर नहीं कर सकते।',
    tile_new: 'नए ऑर्डर', tile_sale: 'आज की बिक्री', tile_low: 'कम सामान', tile_way: 'रास्ते में',
    sale7: 'इस हफ़्ते की बिक्री', today: 'आज',
    recent: 'ताज़ा ऑर्डर', seeAll: 'सब देखें', lowList: 'खत्म होने वाला सामान', addStock: 'सामान जोड़ें',
    nothingLow: 'कोई सामान कम नहीं है।',
    st_new: 'नया', st_packing: 'पैकिंग', st_ready: 'तैयार', st_onway: 'रास्ते में', st_done: 'पहुँच गया',
    act_new: 'पैकिंग शुरू करें', act_packing: 'पैकिंग हो गई', act_ready: 'राइडर को दें', act_onway: 'पहुँच गया',
    waiting: '{n} मिनट से इंतज़ार', items: '{n} सामान', riding: '{name} पहुँचा रहे हैं',
    noOrders: 'अभी यहाँ कोई ऑर्डर नहीं।', doneToday: 'आज पहुँचे ऑर्डर',
    riderComing: 'राइडर {name} सामान लेने आ रहे हैं।', orderDone: 'ऑर्डर पहुँच गया। बहुत बढ़िया!',
    newOrderFrom: '{name} का नया ऑर्डर',
    stock_all: 'सब', stock_low: 'कम', stock_out: 'खत्म',
    left: '{n} बचे', leftWord: 'बचे', inStock: 'ग्राहक खरीद सकते हैं', outStock: 'ग्राहकों से छिपा है', finished: 'खत्म',
    availOn: '{name} ग्राहकों को दिख रहा है।', availOff: '{name} ग्राहकों से छिपा दिया।',
    addProduct: 'नया सामान जोड़ें', noneHere: 'यहाँ कोई सामान नहीं।',
    pickItem: 'कौन सा सामान?', pickSize: 'कौन सा साइज़?', price: 'दाम', count: 'आपके पास कितने हैं?',
    save: 'सेव करें', back: 'पीछे', next: 'आगे', done: 'समझ गया', close: 'बंद करें',
    saved: '{name} आपकी दुकान में जुड़ गया।', allAdded: 'सारे सामान पहले से आपकी दुकान में हैं।',
    money_week: 'इस हफ़्ते आपका पैसा', money_comes: '{d} को आपके बैंक में आएगा',
    m_how: 'कैसे गिना गया', m_sale: 'कुल बिक्री', m_fee: 'SaveCo फीस', m_delivery: 'डिलीवरी खर्च', m_you: 'आपको मिलेगा',
    m_past: 'पहले मिला पैसा', m_paid: 'मिल गया', sampleRates: 'इस डेमो के लिए सैंपल रेट।',
    help_title: 'मदद', help_guide: 'होम स्क्रीन की गाइड देखें', help_lang: 'भाषा',
    help_test: 'टेस्ट ऑर्डर मँगाएँ', help_call: 'SaveCo टीम को कॉल करें',
    help_callNote: 'असली ऐप में फ़ोन नंबर जोड़ा जाएगा।', help_reset: 'डेमो फिर से शुरू करें',
    welcome_t: 'आपके दुकान ऐप में स्वागत है',
    welcome_b: 'हम आपको एक-एक कदम सब दिखाएँगे। किसी भी स्क्रीन पर बल्ब दबाकर गाइड फिर देख सकते हैं।',
    welcome_go: 'दिखाइए', welcome_later: 'बाद में',
    guideEnd: 'बल्ब दबाकर आप यह कभी भी फिर देख सकते हैं।',
    stepOf: '{a} / {b}',
    g_home_attn: 'यह डिब्बा बताता है कि अभी किस काम पर ध्यान देना है। काम करने के लिए इसे दबाएँ।',
    g_home_tiles: 'आपका दिन 4 नंबरों में: नए ऑर्डर, आज की बिक्री, कम सामान और रास्ते वाले ऑर्डर। खोलने के लिए डिब्बा दबाएँ।',
    g_home_chart: 'पिछले 7 दिन की बिक्री। गहरा हरा डंडा आज का है।',
    g_home_recent: 'आपके ताज़ा ऑर्डर। ऑर्डर स्क्रीन पर जाने के लिए दबाएँ।',
    g_home_low: 'जो सामान कम है या खत्म हो गया। सामान जोड़ने के लिए दबाएँ।',
    g_toggle: 'यह बटन दुकान खोलता और बंद करता है। हरा मतलब खुली, लाल मतलब बंद।',
    g_nav: 'इन बटनों से स्क्रीन बदलें: होम, ऑर्डर, सामान, पैसा और मदद।',
    g_bulb: 'किसी भी स्क्रीन की गाइड देखने के लिए यह बल्ब दबाएँ।',
    g_ord_strip: 'हर कदम पर कितने ऑर्डर हैं। वहाँ जाने के लिए दबाएँ।',
    g_ord_card: 'हर ऑर्डर में ग्राहक, सामान की तस्वीरें और कुल रकम दिखती है।',
    g_ord_meta: 'ग्राहक कितनी देर से इंतज़ार कर रहा है। लाल मतलब बहुत देर। हरी लाइनें बताती हैं कि ऑर्डर कहाँ तक पहुँचा।',
    g_ord_act: 'अगले काम के लिए एक बड़ा बटन: पैकिंग शुरू, पैकिंग हो गई, राइडर को दें, पहुँच गया।',
    g_ord_done: 'आज पहुँचे ऑर्डर यहाँ रखे जाते हैं।',
    g_stk_chips: 'सारा सामान, कम सामान, या खत्म सामान देखें।',
    g_stk_add: '3 आसान कदम में नया सामान जोड़ें: सामान चुनें, साइज़ चुनें, दाम और गिनती डालें।',
    g_stk_count: 'नया माल आए तो प्लस दबाएँ। ऐप के बाहर बेचें तो माइनस दबाएँ।',
    g_stk_avail: 'बंद करें तो सामान ग्राहकों से छिप जाएगा। चालू करें तो फिर दिखेगा।',
    g_mon_you: 'यह इस हफ़्ते आपको मिलने वाला पैसा है।',
    g_mon_date: 'जिस दिन यह पैसा आपके बैंक में आएगा।',
    g_mon_how: 'कैसे गिना गया: कुल बिक्री में से SaveCo फीस और डिलीवरी खर्च घटाकर।',
    g_mon_past: 'जो पैसा आपको पहले ही मिल चुका है।',
    g_help_list: 'यहाँ से भाषा बदलें, टेस्ट ऑर्डर मँगाएँ, या SaveCo टीम को कॉल करें।'
  }
};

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
const RIDERS = ['Imran', 'Suresh'];
const PEOPLE = ['Shaik Rehana', 'Prakash Rao', 'Nazia Fatima', 'Srinivas Yadav', 'Zubair Ahmed', 'Padma Latha'];

/* ---------------------------------------------------------------- state */
function seed() {
  const m = 60e3, now = Date.now();
  const P = (k, size, price, stock, on = true) => ({ k, size, price, stock, on });
  return {
    v: 2, lang: null, open: true, seen: {}, intro: false, nextId: 2042, riderTurn: 1,
    week: [2140, 3380, 2715, 4020, 3560, 2985],
    products: [
      P('rice', '5 kg', 345, 14), P('dal', '1 kg', 168, 3), P('milk', '1 L', 66, 22), P('bread', '400 g', 45, 4),
      P('eggs', '6 pcs', 48, 30), P('onion', '1 kg', 38, 0, false), P('tomato', '1 kg', 32, 18), P('oil', '1 L', 185, 11),
      P('salt', '1 kg', 28, 25), P('tea', '250 g', 140, 9), P('biscuit', '1 pack', 30, 40), P('soap', '1 pc', 42, 2),
      P('atta', '5 kg', 240, 7)
    ],
    orders: [
      { id: 2041, name: 'Farhana Begum', items: [['milk', 2], ['bread', 1], ['eggs', 1]], t: now - 4 * m, stage: 'new' },
      { id: 2040, name: 'Ravi Teja', items: [['rice', 1], ['dal', 1]], t: now - 9 * m, stage: 'new' },
      { id: 2039, name: 'Salma Khatoon', items: [['tomato', 2], ['salt', 1]], t: now - 14 * m, stage: 'new' },
      { id: 2038, name: 'Krishna Reddy', items: [['oil', 1], ['salt', 1], ['atta', 1]], t: now - 21 * m, stage: 'packing' },
      { id: 2037, name: 'Ayesha Siddiqua', items: [['biscuit', 3], ['tea', 1]], t: now - 28 * m, stage: 'ready' },
      { id: 2036, name: 'Venkatesh Goud', items: [['milk', 1], ['eggs', 2]], t: now - 35 * m, stage: 'onway', rider: 'Imran' },
      { id: 2035, name: 'Mohammed Arif', items: [['rice', 1], ['oil', 1]], t: now - 80 * m, stage: 'done' },
      { id: 2034, name: 'Lakshmi Prasanna', items: [['bread', 2], ['milk', 2]], t: now - 130 * m, stage: 'done' }
    ]
  };
}
let S = null;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
if (!S || S.v !== 2) S = seed();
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
const price = k => (prod(k) || CATALOG[k]).price;
const total = o => o.items.reduce((s, [k, q]) => s + price(k) * q, 0);
const mins = o => Math.max(1, Math.round((Date.now() - o.t) / 60e3));
const isLate = o => o.stage === 'new' && mins(o) > 10;
const byStage = st => S.orders.filter(o => o.stage === st).sort((a, b) => a.t - b.t);
const isLow = p => p.stock > 0 && p.stock <= 5;
const isOut = p => !p.on || p.stock === 0;
const initials = n => n.split(' ').map(w => w[0]).slice(0, 2).join('');
const todaySale = () => S.orders.filter(o => o.stage === 'done').reduce((s, o) => s + total(o), 0);
const route = () => { const r = (location.hash.slice(1) || 'home'); return VIEWS[r] ? r : 'home'; };

/* Short sounds only (no voice): a tick on taps, a chime for new orders and deliveries. */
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

/* ---------------------------------------------------------------- views */
const NAV = [['home', 'ph-house'], ['orders', 'ph-receipt'], ['stock', 'ph-package'], ['money', 'ph-wallet'], ['help', 'ph-question']];

function renderNav(r) {
  const nNew = byStage('new').length;
  $('#nav').innerHTML = `<div class="brand">${ic('ph-storefront', 1)}<span>SaveCo</span></div>` +
    NAV.map(([id, icon]) => `<a href="#${id}" data-nav="${id}" class="${r === id ? 'active' : ''}" ${r === id ? 'aria-current="page"' : ''}>
      <span class="ni">${ic(icon, r === id)}</span><span>${t('nav_' + id)}</span>
      ${id === 'orders' && nNew ? `<span class="badge">${nNew}</span>` : ''}</a>`).join('');
}

function renderTop(r) {
  const fresh = !S.seen[r];
  $('#top').innerHTML = `
    <div class="store"><span class="store-ic">${ic('ph-storefront', 1)}</span><div><b>${t('store')}</b><span>${t('appName')}</span></div></div>
    <div class="top-actions">
      <button class="idea-btn ${fresh ? 'fresh' : ''}" id="ideaBtn" type="button" data-cmd="guide" aria-label="${t('guide')}" title="${t('guide')}">${ic('ph-lightbulb', 1)}</button>
      <button class="icon-btn" type="button" data-cmd="lang" aria-label="${t('help_lang')}">${S.lang === 'hi' ? 'A' : 'अ'}</button>
      <button class="shop-toggle ${S.open ? 'on' : 'off'}" id="shopToggle" type="button" data-cmd="toggleShop" aria-pressed="${S.open}">
        <span class="knob">${ic(S.open ? 'ph-storefront' : 'ph-moon', 1)}</span><span>${S.open ? t('open') : t('closed')}</span>
      </button>
    </div>`;
}

function vHome() {
  const nw = byStage('new'), late = nw.filter(isLate).length;
  const low = S.products.filter(p => isLow(p) || p.stock === 0);
  const way = byStage('onway').length;
  let a;
  if (!S.open) a = { cls: 'closed', icon: 'ph-moon', title: t('attn_closed'), sub: t('tapToOpen'), attr: 'data-cmd="toggleShop"' };
  else if (nw.length) a = { cls: 'warn', icon: 'ph-bell-ringing', title: nw.length === 1 ? t('attn_new1') : t('attn_new', { n: nw.length }), sub: late ? t('attn_late', { n: late }) : t('attn_cta'), attr: 'data-go="orders"' };
  else a = { cls: 'ok', icon: 'ph-check-circle', title: t('attn_clear'), sub: '', attr: 'data-go="orders"' };

  const tiles = [
    { tone: nw.length ? 'warn' : '', icon: 'ph-bell-ringing', v: nw.length, l: t('tile_new'), href: 'orders' },
    { tone: 'good', icon: 'ph-currency-inr', v: rs(todaySale()), l: t('tile_sale'), href: 'money' },
    { tone: low.length ? 'bad' : '', icon: 'ph-warning', v: low.length, l: t('tile_low'), href: 'stock' },
    { tone: '', icon: 'ph-moped', v: way, l: t('tile_way'), href: 'orders' }
  ];
  const recent = [...S.orders].filter(o => o.stage !== 'done').sort((x, y) => y.t - x.t).slice(0, 4);

  return `
  <button class="attn ${a.cls}" id="attn" type="button" ${a.attr}>
    <span class="ai">${ic(a.icon, 1)}</span>
    <span><b>${a.title}</b>${a.sub ? `<span class="sub">${a.sub} ${ic('ph-caret-right', 0)}</span>` : ''}</span>
  </button>

  <section class="tiles" id="tiles" aria-label="Today">
    ${tiles.map(x => `<a class="tile ${x.tone}" href="#${x.href}"><span class="ti">${ic(x.icon, 1)}</span><span class="tv">${x.v}</span><span class="tl">${x.l}</span></a>`).join('')}
  </section>

  <section class="card" id="chartCard"><h2>${ic('ph-chart-bar', 1)} ${t('sale7')}</h2>${chart()}</section>

  <div class="grid2">
    <section class="card" id="recentCard">
      <div class="card-h"><h2>${ic('ph-receipt', 1)} ${t('recent')}</h2><a class="link" href="#orders">${t('seeAll')} ${ic('ph-caret-right')}</a></div>
      <div class="rows">${recent.length ? recent.map(o => `<a class="row" href="#orders">
        <span class="avatar">${initials(o.name)}</span>
        <span class="rm"><b>${esc(o.name)}</b><span>${ic(STAGE_ICON[o.stage], 1)} ${t('st_' + o.stage)}</span></span>
        <span class="ramt">${rs(total(o))}</span></a>`).join('') : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('noOrders')}</p>`}</div>
    </section>
    <section class="card" id="lowCard">
      <div class="card-h"><h2>${ic('ph-warning', 1)} ${t('lowList')}</h2><a class="link" href="#stock">${t('addStock')} ${ic('ph-caret-right')}</a></div>
      <div class="rows">${low.length ? low.slice(0, 4).map(p => `<a class="row" href="#stock">
        <img src="${IMG(CATALOG[p.k].cp)}" alt="" width="40" height="40" loading="lazy">
        <span class="rm"><b>${esc(pname(p.k))}</b><span>${p.size}</span></span>
        <span class="pill ${p.stock === 0 ? 'bad' : 'warn'}">${p.stock === 0 ? t('finished') : t('left', { n: p.stock })}</span></a>`).join('') : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('nothingLow')}</p>`}</div>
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

let openDone = false;
function vOrders() {
  const groups = ['new', 'packing', 'ready', 'onway'];
  const done = S.orders.filter(o => o.stage === 'done').sort((a, b) => b.t - a.t);
  return `
  <div class="page-h"><h1>${t('nav_orders')}</h1></div>
  <div class="stage-strip" id="stageStrip">${groups.map(st => {
    const n = byStage(st).length;
    return `<button type="button" class="sg ${st === 'new' && n ? 'has-new' : ''}" data-scroll="g-${st}">${ic(STAGE_ICON[st], 1)}<b>${n}</b><span>${t('st_' + st)}</span></button>`;
  }).join('')}</div>
  ${groups.map(st => {
    const list = byStage(st);
    return `<section class="group" id="g-${st}">
      <h2 class="gh">${ic(STAGE_ICON[st], 1)} ${t('st_' + st)} <span class="count">${list.length}</span></h2>
      ${list.length ? `<div class="orders-grid">${list.map(orderCard).join('')}</div>` : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('noOrders')}</p>`}
    </section>`;
  }).join('')}
  <details class="card done-list" id="doneList" ${openDone ? 'open' : ''}>
    <summary>${ic('ph-flag-checkered', 1)} ${t('doneToday')} <span class="pill good">${done.length}</span><i class="ph ph-caret-right chev" aria-hidden="true"></i></summary>
    <div class="rows">${done.map(o => `<div class="row"><span class="avatar">${initials(o.name)}</span>
      <span class="rm"><b>${esc(o.name)}</b><span>#${o.id}</span></span><span class="ramt">${rs(total(o))}</span></div>`).join('')}</div>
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
      <div class="o-amt">${rs(total(o))}</div></div>
    <ul class="o-items">${o.items.map(([k, q]) => `<li><img src="${IMG(CATALOG[k].cp)}" alt="" width="34" height="34" loading="lazy"><span class="q">×${q}</span><span>${esc(pname(k))}</span></li>`).join('')}</ul>
    <div class="o-meta">${meta}<span class="prog" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${i <= idx ? 'on' : ''}"></i>`).join('')}</span></div>
    <button class="act" type="button" data-act="${o.id}">${ic(ACT_ICON[o.stage], 1)} ${t('act_' + o.stage)}</button>
  </article>`;
}

let stockFilter = 'all';
function vStock() {
  const cnt = { all: S.products.length, low: S.products.filter(isLow).length, out: S.products.filter(isOut).length };
  const list = S.products.filter(p => stockFilter === 'all' || (stockFilter === 'low' && isLow(p)) || (stockFilter === 'out' && isOut(p)));
  return `
  <div class="page-h"><h1>${t('nav_stock')}</h1><button class="btn primary" id="addBtn" type="button" data-cmd="addProduct">${ic('ph-plus', 1)} ${t('addProduct')}</button></div>
  <div class="chips" id="stockChips" role="tablist">${[['all', 'ph-squares-four'], ['low', 'ph-warning'], ['out', 'ph-x-circle']].map(([f, i]) =>
    `<button type="button" role="tab" aria-selected="${stockFilter === f}" class="chip ${f} ${stockFilter === f ? 'sel' : ''}" data-filter="${f}">${ic(i, 1)} ${t('stock_' + f)} <b>${cnt[f]}</b></button>`).join('')}</div>
  ${list.length ? `<div class="prods">${list.map(prodCard).join('')}</div>` : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('noneHere')}</p>`}`;
}

function prodCard(p) {
  const out = isOut(p), low = isLow(p), shown = p.on && p.stock > 0;
  return `<article class="prod ${out ? 'out' : ''} ${low ? 'low' : ''}" data-id="${p.k}">
    <div class="p-top"><img src="${IMG(CATALOG[p.k].cp)}" alt="" width="56" height="56" loading="lazy">
      <div class="p-name"><b>${esc(pname(p.k))}</b><span>${p.size} · ${rs(p.price)}</span></div></div>
    <div class="p-stock">
      <button class="step minus" type="button" data-minus="${p.k}" aria-label="−1">${ic('ph-minus', 0)}</button>
      <div class="p-count"><b>${p.stock}</b><span>${p.stock === 0 ? t('finished') : t('leftWord')}</span></div>
      <button class="step plus" type="button" data-plus="${p.k}" aria-label="+1">${ic('ph-plus', 0)}</button>
    </div>
    <button class="avail ${p.on ? 'on' : ''}" type="button" data-avail="${p.k}" aria-pressed="${p.on}"><span class="sw"><span class="knob"></span></span>${shown ? t('inStock') : t('outStock')}</button>
  </article>`;
}

function nextMonday(from, back = 0) {
  const d = new Date(from); d.setHours(12, 0, 0, 0);
  const add = ((8 - d.getDay()) % 7) || 7;
  d.setDate(d.getDate() + add - back * 7);
  return d;
}
function vMoney() {
  const sale = S.week.reduce((a, b) => a + b, 0) + todaySale();
  const fee = Math.round(sale * 0.08), del = Math.round(sale * 0.05), you = sale - fee - del;
  const fmt = d => d.toLocaleDateString(locale(), { weekday: 'long', day: 'numeric', month: 'short' });
  const past = [15210, 13876, 12442];
  const pct = v => (v / sale * 100).toFixed(1) + '%';
  return `
  <div class="page-h"><h1>${t('nav_money')}</h1></div>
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
    <section class="card" id="pastCard">
      <h2>${ic('ph-check-circle', 1)} ${t('m_past')}</h2>
      <div class="rows">${past.map((v, i) => `<div class="row"><span class="avatar">${ic('ph-bank', 1)}</span>
        <span class="rm"><b>${fmt(nextMonday(Date.now(), i + 1))}</b></span><span class="ramt">${rs(v)}</span>
        <span class="pill good">${ic('ph-check', 1)} ${t('m_paid')}</span></div>`).join('')}</div>
    </section>
  </div>`;
}

function vHelp() {
  return `
  <div class="page-h"><h1>${t('help_title')}</h1></div>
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

const VIEWS = { home: vHome, orders: vOrders, stock: vStock, money: vMoney, help: vHelp };

function render() {
  const r = route();
  document.documentElement.lang = S.lang === 'hi' ? 'hi' : 'en';
  $('#ribbon').textContent = t('demo');
  renderNav(r);
  renderTop(r);
  $('#view').innerHTML = VIEWS[r]();
  document.title = `${t('nav_' + r)} | ${t('appName')}`;
}

/* ---------------------------------------------------------------- actions */
function advance(id) {
  const o = S.orders.find(x => String(x.id) === String(id));
  if (!o) return;
  const i = STAGES.indexOf(o.stage);
  if (i >= 4) return;
  o.stage = STAGES[i + 1];
  if (o.stage === 'onway') { o.rider = RIDERS[S.riderTurn++ % RIDERS.length]; toast(t('riderComing', { name: o.rider }), 'ph-moped'); tick(); }
  else if (o.stage === 'done') { chime(); toast(t('orderDone'), 'ph-confetti'); }
  else tick();
  save(); render();
  const card = document.querySelector(`.order[data-id="${o.id}"]`);
  if (card) { card.classList.add('moved'); card.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); }
}

function addOrder() {
  const pool = S.products.filter(p => !isOut(p)).map(p => p.k).sort(() => Math.random() - 0.5);
  const items = pool.slice(0, 1 + Math.floor(Math.random() * 3)).map(k => [k, 1 + Math.floor(Math.random() * 2)]);
  if (!items.length) items.push(['milk', 1]);
  const name = PEOPLE[S.nextId % PEOPLE.length];
  S.orders.push({ id: S.nextId++, name, items, t: Date.now(), stage: 'new' });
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

/* ---------------------------------------------------------------- add item sheet */
function openSheet(html) {
  const w = $('#sheet');
  w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  w.hidden = false;
}
function closeSheet() { const w = $('#sheet'); w.hidden = true; w.innerHTML = ''; }

let AF = null;
function openAdd() { AF = { step: 1, k: null, size: null, price: 0, stock: 10 }; drawAdd(); }
function drawAdd() {
  const avail = Object.keys(CATALOG).filter(k => !prod(k));
  const c = AF.k && CATALOG[AF.k];
  const selItem = c ? `<div class="sel-item"><img src="${IMG(c.cp)}" alt="" width="44" height="44">${esc(pname(AF.k))}${AF.size ? ` · ${AF.size}` : ''}</div>` : '';
  let body = '', foot = '';
  if (AF.step === 1) {
    body = avail.length
      ? `<p class="sh-q">${t('pickItem')}</p><div class="pick">${avail.map(k => `<button type="button" class="pk ${AF.k === k ? 'sel' : ''}" data-pick="${k}"><img src="${IMG(CATALOG[k].cp)}" alt="" width="48" height="48" loading="lazy"><span>${esc(pname(k))}</span></button>`).join('')}</div>`
      : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('allAdded')}</p>`;
  } else if (AF.step === 2) {
    body = `${selItem}<p class="sh-q">${t('pickSize')}</p><div class="sizes">${c.sizes.map(s => `<button type="button" class="chip ${AF.size === s ? 'sel' : ''}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div>`;
    foot = `<button class="btn" type="button" data-cmd="addBack">${ic('ph-arrow-left', 1)} ${t('back')}</button>`;
  } else {
    body = `${selItem}
      <div class="field"><label>${ic('ph-currency-inr', 1)} ${t('price')}</label>
        <div class="stepper"><button class="step" type="button" data-pr="-5" aria-label="−5">${ic('ph-minus')}</button><span class="val">${rs(AF.price)}</span><button class="step plus" type="button" data-pr="5" aria-label="+5">${ic('ph-plus')}</button></div></div>
      <div class="field"><label>${ic('ph-package', 1)} ${t('count')}</label>
        <div class="stepper"><button class="step" type="button" data-sk="-1" aria-label="−1">${ic('ph-minus')}</button><span class="val">${AF.stock}</span><button class="step plus" type="button" data-sk="1" aria-label="+1">${ic('ph-plus')}</button></div></div>`;
    foot = `<button class="btn" type="button" data-cmd="addBack">${ic('ph-arrow-left', 1)} ${t('back')}</button><button class="btn primary lg" type="button" data-cmd="addSave">${ic('ph-check', 1)} ${t('save')}</button>`;
  }
  openSheet(`
    <div class="sh-head"><div><h2>${t('addProduct')}</h2><div class="sh-steps" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i <= AF.step ? 'on' : ''}"></i>`).join('')}</div></div>
      <button class="close" type="button" data-cmd="closeSheet" aria-label="${t('close')}">${ic('ph-x')}</button></div>
    ${body}${foot ? `<div class="sh-foot">${foot}</div>` : ''}`);
}

/* ---------------------------------------------------------------- lightbulb guide: highlight one area, say what it does, Next */
const GUIDES = {
  home: [
    ['#attn', 'g_home_attn'], ['#tiles', 'g_home_tiles'], ['#chartCard', 'g_home_chart'],
    ['#recentCard', 'g_home_recent'], ['#lowCard', 'g_home_low'], ['#shopToggle', 'g_toggle'],
    ['#nav', 'g_nav'], ['#ideaBtn', 'g_bulb']
  ],
  orders: [
    ['#stageStrip', 'g_ord_strip'], ['.order', 'g_ord_card'], ['.order .o-meta', 'g_ord_meta'],
    ['.order .act', 'g_ord_act'], ['#doneList', 'g_ord_done']
  ],
  stock: [
    ['#stockChips', 'g_stk_chips'], ['#addBtn', 'g_stk_add'], ['.prod .p-stock', 'g_stk_count'], ['.prod .avail', 'g_stk_avail']
  ],
  money: [['#youGet', 'g_mon_you'], ['#payDate', 'g_mon_date'], ['#howCard', 'g_mon_how'], ['#pastCard', 'g_mon_past']],
  help: [['#helpList', 'g_help_list'], ['#ideaBtn', 'g_bulb']]
};

let guide = null, raf = 0;

function startGuide() {
  closeSheet();
  const r = route();
  render();
  const steps = GUIDES[r].filter(([sel]) => document.querySelector(sel));
  if (!steps.length) return;
  guide = { r, steps, i: 0 };
  const c = $('#coach');
  c.className = 'coach'; c.innerHTML = ''; c.hidden = false;
  showStep();
}

function showStep() {
  const [sel, key] = guide.steps[guide.i];
  const el = $(sel);
  if (!el) return endGuide();
  cancelAnimationFrame(raf);
  if (!el.closest('#top, #nav')) {
    const box = (el.closest('.order, .prod') || el).getBoundingClientRect();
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
    <h1>${t('welcome_t')}</h1>
    <p>${t('welcome_b')}</p>
    <div class="splash-actions">
      <button class="btn primary lg" type="button" data-cmd="welcomeGo">${ic('ph-play', 1)} ${t('welcome_go')}</button>
      <button class="btn ghost" type="button" data-cmd="welcomeLater">${t('welcome_later')}</button>
    </div></div>`;
}
function hideOverlay() { const c = $('#coach'); c.hidden = true; c.innerHTML = ''; c.className = 'coach'; }

/* ---------------------------------------------------------------- one click handler for the whole app */
document.addEventListener('click', e => {
  if (e.target === $('#sheet')) { closeSheet(); return; }
  const el = e.target.closest('[data-go],[data-act],[data-plus],[data-minus],[data-avail],[data-cmd],[data-filter],[data-lang],[data-scroll],[data-pick],[data-size],[data-pr],[data-sk]');
  if (!el) {
    if (e.target.closest('.coach .blk, .coach .ring')) { const b = $('.bubble'); if (b) { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); } }
    return;
  }
  const d = el.dataset;
  if (d.go) { location.hash = d.go; return; }
  if (d.act) { advance(d.act); return; }
  if (d.scroll) { const g = document.getElementById(d.scroll); if (g) g.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
  if (d.filter) { stockFilter = d.filter; tick(); render(); return; }
  if (d.plus || d.minus) {
    const p = prod(d.plus || d.minus);
    if (d.plus) { p.stock++; if (p.stock === 1) p.on = true; } else p.stock = Math.max(0, p.stock - 1);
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
  if (d.lang) {
    const first = !S.lang;
    S.lang = d.lang; save(); render();
    if (first) showWelcome(); else tick();
    return;
  }
  if (d.pick) { AF.k = d.pick; AF.price = CATALOG[d.pick].price; AF.size = null; AF.step = 2; tick(); drawAdd(); return; }
  if (d.size) { AF.size = d.size; AF.step = 3; tick(); drawAdd(); return; }
  if (d.pr) { AF.price = Math.max(5, AF.price + Number(d.pr)); tick(); drawAdd(); return; }
  if (d.sk) { AF.stock = Math.max(0, AF.stock + Number(d.sk)); tick(); drawAdd(); return; }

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
    case 'addProduct': openAdd(); break;
    case 'addBack': AF.step = Math.max(1, AF.step - 1); drawAdd(); break;
    case 'addSave': {
      S.products.unshift({ k: AF.k, size: AF.size, price: AF.price, stock: AF.stock, on: AF.stock > 0 });
      const name = pname(AF.k);
      save(); closeSheet(); stockFilter = 'all'; render(); chime(); toast(t('saved', { name }), 'ph-check-circle');
      break;
    }
    case 'closeSheet': closeSheet(); break;
    case 'testOrder': addOrder(); break;
    case 'call': toast(t('help_callNote'), 'ph-phone'); break;
    case 'reset': {
      hideOverlay(); closeSheet(); guide = null; cancelAnimationFrame(raf);
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      S = seed(); stockFilter = 'all';
      if (location.hash && location.hash !== '#home') location.hash = 'home'; else render();
      showSplash();
      break;
    }
  }
});

document.addEventListener('keydown', e => {
  if (!guide) return;
  if (e.key === 'Escape') endGuide();
  else if (e.key === 'ArrowRight' && guide.i < guide.steps.length - 1) { guide.i++; showStep(); }
  else if (e.key === 'ArrowLeft' && guide.i > 0) { guide.i--; showStep(); }
});
document.addEventListener('toggle', e => { if (e.target.id === 'doneList') openDone = e.target.open; }, true);
window.addEventListener('hashchange', () => {
  if (guide) { cancelAnimationFrame(raf); guide = null; hideOverlay(); }
  render(); window.scrollTo(0, 0);
});

/* Keep "waiting N min" fresh. */
setInterval(() => {
  if (!$('#sheet').hidden || guide) return;
  const r = route();
  if (r === 'home' || r === 'orders') render();
}, 30000);

/* ---------------------------------------------------------------- start */
render();
if (!S.lang) showSplash();
else if (!S.intro) showWelcome();
})();
