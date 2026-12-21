/* SaveCo Shop, design concept. Plain JavaScript, no build step.
   All data is sample data kept in this browser only (localStorage). */
(() => {
'use strict';

const KEY = 'saveco-shop-demo-v1';
const IMG = cp => `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${cp}.svg`;
const $ = (s, r = document) => r.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- words */
const STR = {
  en: {
    appName: 'SaveCo Shop', store: 'Noor General Store',
    demo: 'Design concept with sample data. Not the live shop.',
    nav_home: 'Home', nav_orders: 'Orders', nav_stock: 'Stock', nav_money: 'Money', nav_help: 'Help',
    open: 'Open', closed: 'Closed',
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
    learn: 'Learn the app', learnSub: 'Small games. About 1 minute each.',
    lesson_orders: 'Pack an order', lesson_stock: 'Update stock', lesson_money: 'See your money', lesson_shop: 'Open and close shop',
    play: 'Play', replay: 'Again', startHere: 'Start here',
    st_new: 'New', st_packing: 'Packing', st_ready: 'Ready', st_onway: 'On the way', st_done: 'Delivered',
    act_new: 'Start packing', act_packing: 'Packing done', act_ready: 'Give to rider', act_onway: 'Delivered',
    waiting: 'Waiting {n} min', items: '{n} items', riding: '{name} is delivering',
    noOrders: 'No orders here right now.',
    doneToday: 'Delivered today',
    riderComing: 'Rider {name} is coming to pick up.',
    orderDone: 'Order delivered. Well done!',
    newOrderFrom: 'New order from {name}',
    stock_all: 'All', stock_low: 'Low', stock_out: 'Finished',
    left: '{n} left', leftWord: 'left', inStock: 'Customers can buy', outStock: 'Hidden from customers', finished: 'Finished',
    availOn: '{name} is shown to customers.', availOff: '{name} is hidden from customers.',
    addProduct: 'Add new item', noneHere: 'No items here.',
    pickItem: 'Which item?', pickSize: 'Which size?', setPrice: 'Price and quantity',
    price: 'Price', count: 'How many do you have?', save: 'Save item', next: 'Next', back: 'Back', close: 'Close',
    saved: '{name} added to your shop.', allAdded: 'All items are already in your shop.',
    money_week: 'Your money this week', money_comes: 'Comes to your bank on {d}',
    m_how: 'How it is counted', m_sale: 'Total sale', m_fee: 'SaveCo fee', m_delivery: 'Delivery charge', m_you: 'You get',
    m_past: 'Money already paid', m_paid: 'Paid', sampleRates: 'Sample rates for this demo.',
    help_title: 'Help', help_replay: 'Play the tour again', help_lang: 'Language', help_voice: 'Voice help',
    on: 'On', off: 'Off', help_test: 'Get a test order', help_call: 'Call SaveCo team',
    help_callNote: 'The real phone number will be added in the live app.', help_reset: 'Start the demo again',
    listen: 'Listen', ok: 'OK', stars: 'stars',
    c_lang: 'Choose your language',
    c_welcome_t: 'Welcome to your shop app',
    c_welcome_b: 'We will learn it together, one step at a time, like a game. It takes 2 minutes.',
    c_start: "Let's start", c_later: 'Later', c_skip: 'Skip',
    tapGlow: 'Tap the shining button',
    c1: 'This yellow box tells you what to do now. Always look here first.',
    c2: "These 4 boxes show your day: new orders, today's sale, low stock and orders on the way.",
    c3: 'This button opens or closes your shop. Green means open.',
    c4: 'All your orders are here. The red number shows new orders.',
    c5: 'Now you try! Tap the yellow box.',
    c6: 'This is a new order. Tap the green button to start packing.',
    c7: 'Good! Put the items in a bag. When the bag is ready, tap the button.',
    c_done_t: 'Level complete!', c_great: 'Shabash!',
    c_done_b: 'You packed your first order. You got 3 stars.',
    s1: 'This item is running low. When new stock comes, tap plus.',
    s2: 'If an item is finished, tap here. Customers will not see it.',
    s3: 'Good. Tap again to show it to customers.',
    s_done_b: 'You can update your stock. You got 2 stars.',
    m1: 'This is your money for this week, after the SaveCo fee and delivery.',
    m2: 'It comes to your bank every Monday. You do not need to do anything.',
    m_done_b: 'You know where your money is. You got 1 star.',
    o1: 'Tap here to close your shop. Try it now.',
    o2: 'Your shop is closed. Customers cannot order. Tap again to open it.',
    o_done_b: 'You can open and close your shop. You got 1 star.'
  },
  hi: {
    appName: 'SaveCo दुकान', store: 'नूर जनरल स्टोर',
    demo: 'यह नया डिज़ाइन है, सैंपल डेटा के साथ। असली दुकान नहीं।',
    nav_home: 'होम', nav_orders: 'ऑर्डर', nav_stock: 'सामान', nav_money: 'पैसा', nav_help: 'मदद',
    open: 'खुली', closed: 'बंद',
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
    learn: 'ऐप सीखें', learnSub: 'छोटे खेल। हर एक लगभग 1 मिनट।',
    lesson_orders: 'ऑर्डर पैक करना', lesson_stock: 'सामान अपडेट करना', lesson_money: 'अपना पैसा देखना', lesson_shop: 'दुकान खोलना और बंद करना',
    play: 'खेलें', replay: 'फिर से', startHere: 'यहाँ से शुरू करें',
    st_new: 'नया', st_packing: 'पैकिंग', st_ready: 'तैयार', st_onway: 'रास्ते में', st_done: 'पहुँच गया',
    act_new: 'पैकिंग शुरू करें', act_packing: 'पैकिंग हो गई', act_ready: 'राइडर को दें', act_onway: 'पहुँच गया',
    waiting: '{n} मिनट से इंतज़ार', items: '{n} सामान', riding: '{name} पहुँचा रहे हैं',
    noOrders: 'अभी यहाँ कोई ऑर्डर नहीं।',
    doneToday: 'आज पहुँचे ऑर्डर',
    riderComing: 'राइडर {name} सामान लेने आ रहे हैं।',
    orderDone: 'ऑर्डर पहुँच गया। बहुत बढ़िया!',
    newOrderFrom: '{name} का नया ऑर्डर',
    stock_all: 'सब', stock_low: 'कम', stock_out: 'खत्म',
    left: '{n} बचे', leftWord: 'बचे', inStock: 'ग्राहक खरीद सकते हैं', outStock: 'ग्राहकों से छिपा है', finished: 'खत्म',
    availOn: '{name} ग्राहकों को दिख रहा है।', availOff: '{name} ग्राहकों से छिपा दिया।',
    addProduct: 'नया सामान जोड़ें', noneHere: 'यहाँ कोई सामान नहीं।',
    pickItem: 'कौन सा सामान?', pickSize: 'कौन सा साइज़?', setPrice: 'दाम और गिनती',
    price: 'दाम', count: 'आपके पास कितने हैं?', save: 'सेव करें', next: 'आगे', back: 'पीछे', close: 'बंद करें',
    saved: '{name} आपकी दुकान में जुड़ गया।', allAdded: 'सारे सामान पहले से आपकी दुकान में हैं।',
    money_week: 'इस हफ़्ते आपका पैसा', money_comes: '{d} को आपके बैंक में आएगा',
    m_how: 'कैसे गिना गया', m_sale: 'कुल बिक्री', m_fee: 'SaveCo फीस', m_delivery: 'डिलीवरी खर्च', m_you: 'आपको मिलेगा',
    m_past: 'पहले मिला पैसा', m_paid: 'मिल गया', sampleRates: 'इस डेमो के लिए सैंपल रेट।',
    help_title: 'मदद', help_replay: 'टूर फिर से देखें', help_lang: 'भाषा', help_voice: 'आवाज़ से मदद',
    on: 'चालू', off: 'बंद', help_test: 'टेस्ट ऑर्डर मँगाएँ', help_call: 'SaveCo टीम को कॉल करें',
    help_callNote: 'असली ऐप में फ़ोन नंबर जोड़ा जाएगा।', help_reset: 'डेमो फिर से शुरू करें',
    listen: 'सुनें', ok: 'ठीक है', stars: 'स्टार',
    c_lang: 'अपनी भाषा चुनें',
    c_welcome_t: 'आपके दुकान ऐप में स्वागत है',
    c_welcome_b: 'हम इसे साथ में सीखेंगे, एक-एक कदम, एक खेल की तरह। बस 2 मिनट लगेंगे।',
    c_start: 'शुरू करें', c_later: 'बाद में', c_skip: 'छोड़ें',
    tapGlow: 'चमकते बटन को दबाएँ',
    c1: 'यह पीला डिब्बा बताता है कि अभी क्या करना है। हमेशा पहले यहाँ देखें।',
    c2: 'ये 4 डिब्बे आपका दिन दिखाते हैं: नए ऑर्डर, आज की बिक्री, कम सामान और रास्ते वाले ऑर्डर।',
    c3: 'यह बटन दुकान खोलता और बंद करता है। हरा मतलब दुकान खुली है।',
    c4: 'आपके सारे ऑर्डर यहाँ हैं। लाल नंबर नए ऑर्डर बताता है।',
    c5: 'अब आप करके देखें! पीले डिब्बे को दबाएँ।',
    c6: 'यह नया ऑर्डर है। पैकिंग शुरू करने के लिए हरा बटन दबाएँ।',
    c7: 'बढ़िया! सामान थैली में रखें। थैली तैयार हो तो बटन दबाएँ।',
    c_done_t: 'लेवल पूरा!', c_great: 'शाबाश!',
    c_done_b: 'आपने पहला ऑर्डर पैक कर लिया। आपको 3 स्टार मिले।',
    s1: 'यह सामान कम है। नया माल आए तो प्लस दबाएँ।',
    s2: 'अगर सामान खत्म हो जाए तो यहाँ दबाएँ। ग्राहक को नहीं दिखेगा।',
    s3: 'बढ़िया। ग्राहकों को फिर दिखाने के लिए दोबारा दबाएँ।',
    s_done_b: 'अब आप सामान अपडेट कर सकते हैं। आपको 2 स्टार मिले।',
    m1: 'यह इस हफ़्ते आपका पैसा है, SaveCo फीस और डिलीवरी के बाद।',
    m2: 'यह हर सोमवार आपके बैंक में आता है। आपको कुछ नहीं करना है।',
    m_done_b: 'अब आप जानते हैं कि आपका पैसा कहाँ है। आपको 1 स्टार मिला।',
    o1: 'दुकान बंद करने के लिए यहाँ दबाएँ। अभी करके देखें।',
    o2: 'दुकान बंद है। ग्राहक ऑर्डर नहीं कर सकते। खोलने के लिए फिर दबाएँ।',
    o_done_b: 'अब आप दुकान खोल और बंद कर सकते हैं। आपको 1 स्टार मिला।'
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
    v: 1, lang: null, voice: true, open: true, lessons: {}, intro: false, nextId: 2042, riderTurn: 1,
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
if (!S || S.v !== 1) S = seed();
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
const starsGot = () => Object.values(S.lessons).reduce((a, b) => a + b, 0);
const sayBtn = (txt, cls = '') => `<button class="say ${cls}" type="button" data-say="${esc(txt)}" aria-label="${esc(t('listen'))}">${ic('ph-speaker-high', 1)}</button>`;
const route = () => { const r = (location.hash.slice(1) || 'home'); return VIEWS[r] ? r : 'home'; };

/* ---------------------------------------------------------------- voice and sound */
let voices = [];
const loadVoices = () => { if ('speechSynthesis' in window) voices = speechSynthesis.getVoices(); };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(txt) {
  if (!S.voice || !('speechSynthesis' in window) || !txt) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt);
  const want = locale();
  u.lang = want;
  const v = voices.find(x => x.lang.replace('_', '-') === want) || voices.find(x => x.lang.startsWith(S.lang === 'hi' ? 'hi' : 'en'));
  if (v) u.voice = v;
  u.rate = 0.92;
  speechSynthesis.speak(u);
}
let actx = null;
function tone(freqs, dur = 0.12) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = actx.currentTime;
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), s = t0 + i * dur;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, s);
      g.gain.exponentialRampToValueAtTime(0.16, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, s + dur * 1.8);
      o.connect(g).connect(actx.destination);
      o.start(s); o.stop(s + dur * 2);
    });
  } catch (e) { /* no audio */ }
}
const tick = () => tone([880], 0.07);
const chime = big => tone(big ? [523, 659, 784, 1047] : [660, 880]);

/* ---------------------------------------------------------------- views */
const NAV = [['home', 'ph-house'], ['orders', 'ph-receipt'], ['stock', 'ph-package'], ['money', 'ph-wallet'], ['help', 'ph-question']];

function renderNav(r) {
  const nNew = byStage('new').length;
  $('#nav').innerHTML = `<div class="brand">${ic('ph-storefront', 1)}<span>SaveCo</span></div>` +
    NAV.map(([id, icon]) => `<a href="#${id}" data-nav="${id}" class="${r === id ? 'active' : ''}" ${r === id ? 'aria-current="page"' : ''}>
      <span class="ni">${ic(icon, r === id)}</span><span>${t('nav_' + id)}</span>
      ${id === 'orders' && nNew ? `<span class="badge">${nNew}</span>` : ''}</a>`).join('');
}

function renderTop() {
  $('#top').innerHTML = `
    <div class="store"><span class="store-ic">${ic('ph-storefront', 1)}</span><div><b>${t('store')}</b><span>${t('appName')}</span></div></div>
    <div class="top-actions">
      <span class="star-count" aria-label="${starsGot()} ${t('stars')}">${ic('ph-star', 1)} ${starsGot()}/${MAXSTARS}</span>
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
  <div class="attn-wrap">
    <button class="attn ${a.cls}" id="attn" type="button" ${a.attr}>
      <span class="ai">${ic(a.icon, 1)}</span>
      <span><b>${a.title}</b>${a.sub ? `<span class="sub">${a.sub} ${ic('ph-caret-right', 0)}</span>` : ''}</span>
    </button>
    ${sayBtn(a.title + '. ' + a.sub)}
  </div>

  <section class="tiles" id="tiles" aria-label="Today">
    ${tiles.map(x => `<div class="tile ${x.tone}">
      <a class="tile-link" href="#${x.href}"><span class="ti">${ic(x.icon, 1)}</span><span class="tv">${x.v}</span><span class="tl">${x.l}</span></a>
      ${sayBtn(x.v + ' ' + x.l)}</div>`).join('')}
  </section>

  <div class="grid2">
    <section class="card"><h2>${ic('ph-chart-bar', 1)} ${t('sale7')}</h2>${chart()}</section>
    <section class="card" id="learn"><h2>${ic('ph-game-controller', 1)} ${t('learn')}</h2><p class="muted learn-sub">${t('learnSub')}</p>${learnPath()}</section>
  </div>

  <div class="grid2">
    <section class="card">
      <div class="card-h"><h2>${ic('ph-receipt', 1)} ${t('recent')}</h2><a class="link" href="#orders">${t('seeAll')} ${ic('ph-caret-right')}</a></div>
      <div class="rows">${recent.length ? recent.map(o => `<a class="row" href="#orders">
        <span class="avatar">${initials(o.name)}</span>
        <span class="rm"><b>${esc(o.name)}</b><span>${ic(STAGE_ICON[o.stage], 1)} ${t('st_' + o.stage)}</span></span>
        <span class="ramt">${rs(total(o))}</span></a>`).join('') : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('noOrders')}</p>`}</div>
    </section>
    <section class="card">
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

const LESSON_ORDER = ['orders', 'stock', 'money', 'shop'];
const LESSON_ICON = { orders: 'ph-receipt', stock: 'ph-package', money: 'ph-wallet', shop: 'ph-storefront' };
function learnPath() {
  const next = LESSON_ORDER.find(id => !S.lessons[id]);
  return `<ol class="path">${LESSON_ORDER.map(id => {
    const got = S.lessons[id] || 0, max = LESSONS[id].stars, done = got > 0, isNext = id === next;
    return `<li class="node ${done ? 'done' : ''} ${isNext ? 'next' : ''}">
      <span class="dot">${done ? ic('ph-check', 0) : ic(LESSON_ICON[id], 1)}</span>
      <div class="nd"><b>${t('lesson_' + id)}</b>
        <span class="stars">${'<i class="ph-fill ph-star on"></i>'.repeat(got)}${'<i class="ph ph-star"></i>'.repeat(max - got)}</span>
        ${isNext ? `<span class="tag">${t('startHere')}</span>` : ''}</div>
      <button class="btn ${isNext ? 'primary' : 'ghost'} sm" type="button" data-lesson="${id}">${ic(done ? 'ph-arrow-counter-clockwise' : 'ph-play', 1)} ${done ? t('replay') : t('play')}</button>
    </li>`;
  }).join('')}</ol>`;
}

let openDone = false;
function vOrders() {
  const groups = ['new', 'packing', 'ready', 'onway'];
  const done = S.orders.filter(o => o.stage === 'done').sort((a, b) => b.t - a.t);
  return `
  <div class="page-h"><h1>${t('nav_orders')}</h1></div>
  <div class="stage-strip">${groups.map(st => {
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
    <summary>${ic('ph-flag-checkered', 1)} ${t('doneToday')} <span class="pill good">${done.length}</span>${ic('ph-caret-right', 0).replace('ph ', 'ph chev ')}</summary>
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
  const say = `${o.name}. ${o.items.map(([k, q]) => q + ' ' + pname(k)).join(', ')}. ${rs(total(o))}. ${t('act_' + o.stage)}.`;
  return `<article class="order st-${o.stage} ${late ? 'is-late' : ''}" data-id="${o.id}" data-stage="${o.stage}">
    <div class="o-head"><span class="avatar">${initials(o.name)}</span>
      <div class="o-who"><b>${esc(o.name)}</b><span>#${o.id} · ${t('items', { n })}</span></div>
      <div class="o-amt">${rs(total(o))}</div></div>
    <ul class="o-items">${o.items.map(([k, q]) => `<li><img src="${IMG(CATALOG[k].cp)}" alt="" width="34" height="34" loading="lazy"><span class="q">×${q}</span><span>${esc(pname(k))}</span></li>`).join('')}</ul>
    <div class="o-meta">${meta}<span class="prog" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${i <= idx ? 'on' : ''}"></i>`).join('')}</span></div>
    <div class="o-actions"><button class="act" type="button" data-act="${o.id}">${ic(ACT_ICON[o.stage], 1)} ${t('act_' + o.stage)}</button>${sayBtn(say)}</div>
  </article>`;
}

let stockFilter = 'all';
function vStock() {
  const cnt = { all: S.products.length, low: S.products.filter(isLow).length, out: S.products.filter(isOut).length };
  const list = S.products.filter(p => stockFilter === 'all' || (stockFilter === 'low' && isLow(p)) || (stockFilter === 'out' && isOut(p)));
  return `
  <div class="page-h"><h1>${t('nav_stock')}</h1><button class="btn primary" type="button" data-cmd="addProduct">${ic('ph-plus', 1)} ${t('addProduct')}</button></div>
  <div class="chips" role="tablist">${[['all', 'ph-squares-four'], ['low', 'ph-warning'], ['out', 'ph-x-circle']].map(([f, i]) =>
    `<button type="button" role="tab" aria-selected="${stockFilter === f}" class="chip ${f} ${stockFilter === f ? 'sel' : ''}" data-filter="${f}">${ic(i, 1)} ${t('stock_' + f)} <b>${cnt[f]}</b></button>`).join('')}</div>
  ${list.length ? `<div class="prods">${list.map(prodCard).join('')}</div>` : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('noneHere')}</p>`}`;
}

function prodCard(p) {
  const out = isOut(p), low = isLow(p), shown = p.on && p.stock > 0;
  const say = `${pname(p.k)}, ${p.size}. ${rs(p.price)}. ${p.stock === 0 ? t('finished') : t('left', { n: p.stock })}.`;
  return `<article class="prod ${out ? 'out' : ''} ${low ? 'low' : ''}" data-id="${p.k}">
    <div class="p-top"><img src="${IMG(CATALOG[p.k].cp)}" alt="" width="56" height="56" loading="lazy">
      <div class="p-name"><b>${esc(pname(p.k))}</b><span>${p.size} · ${rs(p.price)}</span></div>${sayBtn(say)}</div>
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
  const pay = nextMonday(Date.now());
  const past = [15210, 13876, 12442];
  const pct = v => (v / sale * 100).toFixed(1) + '%';
  return `
  <div class="page-h"><h1>${t('nav_money')}</h1></div>
  <section class="card money-hero" id="youGet">
    <div class="lbl">${t('money_week')}</div>
    <div class="big">${rs(you)}</div>
    <div class="paydate" id="payDate">${ic('ph-bank', 1)} ${t('money_comes', { d: fmt(pay) })}</div>
  </section>
  <div class="grid2">
    <section class="card">
      <h2>${ic('ph-calculator', 1)} ${t('m_how')}</h2>
      <div class="split" aria-hidden="true"><span style="width:${pct(you)};background:var(--green)"></span><span style="width:${pct(fee)};background:#E0A100"></span><span style="width:${pct(del)};background:#7C8A81"></span></div>
      <div class="mrow"><span class="mi">${ic('ph-shopping-bag', 1)}</span><span class="ml">${t('m_sale')}</span><span class="mv">${rs(sale)}</span></div>
      <div class="mrow"><span class="mi" style="color:#A86F00">${ic('ph-percent', 1)}</span><span class="ml">${t('m_fee')}</span><span class="mv">− ${rs(fee)}</span></div>
      <div class="mrow"><span class="mi">${ic('ph-moped', 1)}</span><span class="ml">${t('m_delivery')}</span><span class="mv">− ${rs(del)}</span></div>
      <div class="mrow total"><span class="mi">${ic('ph-hand-coins', 1)}</span><span class="ml">${t('m_you')}</span><span class="mv">${rs(you)}</span></div>
      <p class="note">${ic('ph-info', 1)} ${t('sampleRates')}</p>
    </section>
    <section class="card">
      <h2>${ic('ph-check-circle', 1)} ${t('m_past')}</h2>
      <div class="rows">${past.map((v, i) => `<div class="row"><span class="mi avatar">${ic('ph-bank', 1)}</span>
        <span class="rm"><b>${fmt(nextMonday(Date.now(), i + 1))}</b></span><span class="ramt">${rs(v)}</span>
        <span class="pill good">${ic('ph-check', 1)} ${t('m_paid')}</span></div>`).join('')}</div>
    </section>
  </div>`;
}

function vHelp() {
  return `
  <div class="page-h"><h1>${t('help_title')}</h1></div>
  <div class="help-list">
    <button class="help-row" type="button" data-lesson="orders">${ic('ph-play-circle', 1)}<span>${t('help_replay')}</span>${ic('ph-caret-right')}</button>
    <div class="help-row">${ic('ph-translate', 1)}<span>${t('help_lang')}</span>
      <div class="seg"><button type="button" data-lang="en" class="${S.lang !== 'hi' ? 'sel' : ''}">English</button><button type="button" data-lang="hi" class="${S.lang === 'hi' ? 'sel' : ''}">हिंदी</button></div></div>
    <div class="help-row">${ic('ph-speaker-high', 1)}<span>${t('help_voice')}</span>
      <button class="avail ${S.voice ? 'on' : ''}" type="button" data-cmd="voice" aria-pressed="${S.voice}"><span class="sw"><span class="knob"></span></span>${S.voice ? t('on') : t('off')}</button></div>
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
  renderTop();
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
  if (o.stage === 'onway') { o.rider = RIDERS[S.riderTurn++ % RIDERS.length]; toast(t('riderComing', { name: o.rider }), 'ph-moped'); }
  else if (o.stage === 'done') { chime(); toast(t('orderDone'), 'ph-confetti'); }
  else tick();
  save(); render();
  const card = document.querySelector(`.order[data-id="${o.id}"]`);
  if (card) { card.classList.add('moved'); if (!coach) card.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }); }
}

function addOrder(silent) {
  const pool = S.products.filter(p => !isOut(p)).map(p => p.k).sort(() => Math.random() - 0.5);
  const items = pool.slice(0, 1 + Math.floor(Math.random() * 3)).map(k => [k, 1 + Math.floor(Math.random() * 2)]);
  if (!items.length) items.push(['milk', 1]);
  const name = PEOPLE[S.nextId % PEOPLE.length];
  S.orders.push({ id: S.nextId++, name, items, t: Date.now(), stage: 'new' });
  S.open = true;
  save();
  if (!silent) { chime(); toast(t('newOrderFrom', { name }), 'ph-bell-ringing'); }
  render();
}

let toastTimer = 0;
function toast(msg, icon = 'ph-check-circle') {
  const el = $('#toast');
  el.innerHTML = `${ic(icon, 1)}<span>${esc(msg)}</span>`;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  if (!coach) speak(msg);
}

/* ---------------------------------------------------------------- sheets */
let afterSheet = null;
function openSheet(html, center) {
  const w = $('#sheet');
  w.className = 'sheet-wrap' + (center ? ' center' : '');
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
      ? `<p class="sh-q">${sayBtn(t('pickItem'))} ${t('pickItem')}</p><div class="pick">${avail.map(k => `<button type="button" class="pk ${AF.k === k ? 'sel' : ''}" data-pick="${k}"><img src="${IMG(CATALOG[k].cp)}" alt="" width="48" height="48" loading="lazy"><span>${esc(pname(k))}</span></button>`).join('')}</div>`
      : `<p class="empty-line">${ic('ph-check-circle', 1)} ${t('allAdded')}</p>`;
  } else if (AF.step === 2) {
    body = `${selItem}<p class="sh-q">${sayBtn(t('pickSize'))} ${t('pickSize')}</p><div class="sizes">${c.sizes.map(s => `<button type="button" class="chip ${AF.size === s ? 'sel' : ''}" data-size="${esc(s)}">${esc(s)}</button>`).join('')}</div>`;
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

function celebrate(title, body, n, after) {
  openSheet(`<div class="celebrate">
    <div class="trophy">${ic('ph-trophy', 1)}</div>
    <div class="cstars">${Array.from({ length: n }, (_, i) => `<i class="ph-fill ph-star" style="--d:${200 + i * 200}ms"></i>`).join('')}</div>
    <h2>${title}</h2><p>${body}</p>
    <button class="btn primary lg" type="button" data-cmd="celebrateOk">${t('ok')}</button></div>`, true);
  afterSheet = after || null;
  confetti(); chime(true); speak(title + ' ' + body);
}

function confetti() {
  if (reduceMotion) return;
  const fx = $('#fx'), colors = ['#15803D', '#EFC344', '#86DBA2', '#D99A00', '#2B5FA8', '#E66A5C'];
  for (let i = 0; i < 46; i++) {
    const d = document.createElement('span');
    d.className = 'cf';
    d.style.left = Math.random() * 100 + 'vw';
    d.style.background = colors[i % colors.length];
    d.style.setProperty('--x', (Math.random() * 160 - 80) + 'px');
    d.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
    d.style.animationDuration = (1.6 + Math.random() * 1.4) + 's';
    d.style.animationDelay = (Math.random() * 0.3) + 's';
    fx.appendChild(d);
  }
  setTimeout(() => { fx.innerHTML = ''; }, 3500);
}
function praise() {
  tone([784, 1047], 0.09);
  const fx = $('#fx'), p = document.createElement('div');
  p.className = 'praise';
  p.innerHTML = `${ic('ph-star', 1)} ${t('c_great')}`;
  fx.appendChild(p);
  setTimeout(() => p.remove(), 1200);
}

/* ---------------------------------------------------------------- coach: learn by doing, one step at a time */
const LESSONS = {
  orders: { stars: 3, done: 'c_done_b', steps: [
    { route: 'home', sel: '#attn', key: 'c1', init() { S.open = true; if (!byStage('new').length) addOrder(true); } },
    { route: 'home', sel: '#tiles', key: 'c2' },
    { route: 'home', sel: '#shopToggle', key: 'c3' },
    { route: 'home', sel: '[data-nav="orders"]', key: 'c4' },
    { route: 'home', sel: '#attn', key: 'c5', wait: true, init() { S.open = true; if (!byStage('new').length) addOrder(true); } },
    { route: 'orders', sel: '#g-new .order .act', key: 'c6', wait: true, capture: true },
    { route: 'orders', sel: () => `.order[data-id="${coach.ref}"] .act`, key: 'c7', wait: true }
  ] },
  stock: { stars: 2, done: 's_done_b', steps: [
    { route: 'stock', key: 's1', wait: true, sel: () => `.prod[data-id="${coach.ref}"] .plus`,
      init() { stockFilter = 'all'; let p = S.products.find(isLow); if (!p) { p = prod('dal') || S.products[0]; p.stock = 3; } p.on = true; coach.ref = p.k; } },
    { route: 'stock', key: 's2', wait: true, sel: () => `.prod[data-id="${coach.ref}"] .avail` },
    { route: 'stock', key: 's3', wait: true, sel: () => `.prod[data-id="${coach.ref}"] .avail` }
  ] },
  money: { stars: 1, done: 'm_done_b', steps: [
    { route: 'money', sel: '#youGet', key: 'm1' },
    { route: 'money', sel: '#payDate', key: 'm2' }
  ] },
  shop: { stars: 1, done: 'o_done_b', steps: [
    { route: 'home', sel: '#shopToggle', key: 'o1', wait: true, init() { S.open = true; } },
    { route: 'home', sel: '#shopToggle', key: 'o2', wait: true }
  ] }
};
const MAXSTARS = Object.values(LESSONS).reduce((a, l) => a + l.stars, 0);

let coach = null, raf = 0;
const curStep = () => coach && LESSONS[coach.id].steps[coach.i];
const selOf = st => typeof st.sel === 'function' ? st.sel() : st.sel;

function startLesson(id) {
  closeSheet();
  coach = { id, i: 0, ref: null, waiting: false };
  const c = $('#coach');
  c.className = 'coach'; c.innerHTML = ''; c.hidden = false;
  runStep();
}

function runStep() {
  const st = curStep();
  if (!st) return finishLesson();
  if (st.init) st.init();
  save();
  cancelAnimationFrame(raf);
  $('#coach').innerHTML = '';
  if (route() !== st.route) location.hash = st.route; else render();
  setTimeout(() => {
    if (!coach) return;
    render();
    const el = $(selOf(st));
    if (!el) { coach.i++; return runStep(); }
    if (!el.closest('#top, #nav')) {
      const r = (el.closest('.order, .prod') || el).getBoundingClientRect();
      const topH = $('#top').getBoundingClientRect().bottom;
      const extra = route() === 'orders' ? 96 : 0;
      window.scrollTo({ top: Math.max(0, scrollY + r.top - topH - 16 - extra), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    setTimeout(() => {
      if (!coach) return;
      coach.waiting = !!st.wait;
      drawCoach(st);
      speak(t(st.key));
    }, reduceMotion ? 60 : 450);
  }, 90);
}

function drawCoach(st) {
  const L = LESSONS[coach.id], n = L.steps.length;
  $('#coach').innerHTML = `
    <div class="blk" data-b="t"></div><div class="blk" data-b="b"></div><div class="blk" data-b="l"></div><div class="blk" data-b="r"></div>
    <div class="ring ${st.wait ? 'pulse' : 'solid'}"></div>
    ${st.wait ? `<div class="hand">${ic('ph-hand-pointing', 1)}</div>` : ''}
    <div class="bubble" role="dialog" aria-live="polite">
      <div class="b-top"><span class="b-steps" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < coach.i ? 'done' : i === coach.i ? 'cur' : ''}"></i>`).join('')}</span>
        <button class="b-skip" type="button" data-cmd="skipCoach">${t('c_skip')}</button></div>
      <div class="b-body">${sayBtn(t(st.key), 'big')}<p>${t(st.key)}</p></div>
      ${st.wait
        ? `<div class="b-hint">${ic('ph-hand-tap', 1)} ${t('tapGlow')}</div>`
        : `<button class="btn primary lg" type="button" data-cmd="coachNext">${t('next')} ${ic('ph-arrow-right', 1)}</button>`}
    </div>`;
  const loop = () => { position(); raf = requestAnimationFrame(loop); };
  loop();
}

function place(el, x, y, w, h) {
  if (!el) return;
  el.style.left = x + 'px'; el.style.top = y + 'px';
  el.style.width = Math.max(0, w) + 'px'; el.style.height = Math.max(0, h) + 'px';
}
function position() {
  const st = curStep(); if (!st) return;
  const el = $(selOf(st)), c = $('#coach');
  if (!el || !c.firstElementChild) return;
  const r = el.getBoundingClientRect(), pad = 8, W = innerWidth, H = innerHeight;
  const x = r.left - pad, y = r.top - pad, w = r.width + pad * 2, h = r.height + pad * 2;
  place(c.querySelector('[data-b=t]'), 0, 0, W, y);
  place(c.querySelector('[data-b=b]'), 0, y + h, W, H - y - h);
  place(c.querySelector('[data-b=l]'), 0, y, x, h);
  place(c.querySelector('[data-b=r]'), x + w, y, W - x - w, h);
  place(c.querySelector('.ring'), x, y, w, h);
  const hand = c.querySelector('.hand');
  if (hand) { hand.style.left = Math.min(W - 60, x + Math.min(w / 2, 140)) + 'px'; hand.style.top = Math.min(H - 60, y + h - 22) + 'px'; }
  const b = c.querySelector('.bubble');
  if (b) b.classList.toggle('at-top', r.top + r.height / 2 > H * 0.55);
}

function finishLesson() {
  const id = coach.id, L = LESSONS[id];
  endCoach();
  S.lessons[id] = L.stars;
  S.intro = true;
  save(); render();
  celebrate(t('c_done_t'), t(L.done), L.stars, () => { if (route() !== 'home') location.hash = 'home'; else render(); });
}
function endCoach() {
  cancelAnimationFrame(raf);
  coach = null;
  const c = $('#coach');
  c.hidden = true; c.innerHTML = ''; c.className = 'coach';
}

/* Practice steps wait for the real tap on the real button. */
document.addEventListener('click', e => {
  if (!coach || !coach.waiting) return;
  const st = curStep();
  const el = e.target.closest(selOf(st));
  if (!el) return;
  coach.waiting = false;
  if (st.capture) { const card = el.closest('[data-id]'); coach.ref = card && card.dataset.id; }
  cancelAnimationFrame(raf);
  $('#coach').innerHTML = '';
  setTimeout(() => { if (!coach) return; praise(); coach.i++; setTimeout(runStep, 500); }, 250);
}, true);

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
    <div class="logo">${ic('ph-game-controller', 1)}<span>SaveCo</span></div>
    <h1>${t('c_welcome_t')}</h1>
    <p>${t('c_welcome_b')}</p>
    <div class="levels-preview" aria-hidden="true">${LESSON_ORDER.map(id => `<span>${ic(LESSON_ICON[id], 1)}</span>`).join('')}</div>
    <div class="splash-actions">
      <button class="btn primary lg" type="button" data-cmd="startTour">${ic('ph-play', 1)} ${t('c_start')}</button>
      <button class="btn ghost" type="button" data-cmd="laterTour">${t('c_later')}</button>
    </div></div>`;
  speak(t('c_welcome_t') + '. ' + t('c_welcome_b'));
}

/* ---------------------------------------------------------------- one click handler for the whole app */
document.addEventListener('click', e => {
  const sheet = $('#sheet');
  if (e.target === sheet && !afterSheet) { closeSheet(); return; }
  const el = e.target.closest('[data-say],[data-go],[data-act],[data-lesson],[data-plus],[data-minus],[data-avail],[data-cmd],[data-filter],[data-lang],[data-scroll],[data-pick],[data-size],[data-pr],[data-sk]');
  if (!el) {
    if (e.target.closest('.coach .blk')) { const b = $('.bubble'); if (b) { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); } }
    return;
  }
  const d = el.dataset;
  if (d.say !== undefined) { speak(d.say); return; }
  if (d.go) { location.hash = d.go; return; }
  if (d.act) { advance(d.act); return; }
  if (d.lesson) { startLesson(d.lesson); return; }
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
  if (d.pick) { AF.k = d.pick; AF.price = CATALOG[d.pick].price; AF.size = null; AF.step = 2; tick(); speak(pname(d.pick)); drawAdd(); return; }
  if (d.size) { AF.size = d.size; AF.step = 3; tick(); drawAdd(); return; }
  if (d.pr) { AF.price = Math.max(5, AF.price + Number(d.pr)); tick(); drawAdd(); return; }
  if (d.sk) { AF.stock = Math.max(0, AF.stock + Number(d.sk)); tick(); drawAdd(); return; }

  switch (d.cmd) {
    case 'toggleShop':
      S.open = !S.open; save(); render();
      toast(S.open ? t('shopOpenToast') : t('shopClosedToast'), S.open ? 'ph-storefront' : 'ph-moon');
      break;
    case 'lang': S.lang = S.lang === 'hi' ? 'en' : 'hi'; save(); render(); break;
    case 'voice': S.voice = !S.voice; if (!S.voice && 'speechSynthesis' in window) speechSynthesis.cancel(); save(); render(); break;
    case 'addProduct': openAdd(); break;
    case 'addBack': AF.step = Math.max(1, AF.step - 1); drawAdd(); break;
    case 'addSave': {
      S.products.unshift({ k: AF.k, size: AF.size, price: AF.price, stock: AF.stock, on: AF.stock > 0 });
      const name = pname(AF.k);
      save(); closeSheet(); stockFilter = 'all'; render(); chime(); toast(t('saved', { name }), 'ph-check-circle');
      break;
    }
    case 'closeSheet': closeSheet(); break;
    case 'celebrateOk': { const f = afterSheet; afterSheet = null; closeSheet(); if (f) f(); break; }
    case 'coachNext': coach.i++; runStep(); break;
    case 'skipCoach': endCoach(); S.intro = true; save(); render(); break;
    case 'startTour': startLesson('orders'); break;
    case 'laterTour': endCoach(); S.intro = true; save(); render(); break;
    case 'testOrder': addOrder(false); break;
    case 'call': toast(t('help_callNote'), 'ph-phone'); break;
    case 'reset': {
      endCoach(); closeSheet();
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      S = seed(); stockFilter = 'all';
      if (location.hash && location.hash !== '#home') location.hash = 'home'; else render();
      showSplash();
      break;
    }
  }
});

document.addEventListener('toggle', e => { if (e.target.id === 'doneList') openDone = e.target.open; }, true);
window.addEventListener('hashchange', () => { render(); if (!coach) window.scrollTo(0, 0); });

/* Keep "waiting N min" fresh. */
setInterval(() => {
  if (!$('#sheet').hidden || coach) return;
  const r = route();
  if (r === 'home' || r === 'orders') render();
}, 30000);

/* ---------------------------------------------------------------- start */
render();
if (!S.lang) showSplash();
else if (!S.intro) showWelcome();
})();
