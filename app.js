/* ---------- data ---------- */
const KEY = 'platehold-v1';
// Turns any text into a number from 0 to 359. Used to pick stable colours.
const hue = (s) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
};
// Starting sample data: shops with menus, bookings, a complaint and customers.
const seed = () => ({
  rests: [
    {
      id: 'r1',
      name: 'Dosa Corner',
      type: 'Street food',
      addr: '12, 100 Feet Road, Indiranagar',
      km: 0.4,
      approved: true,
      active: true,
      gap: 15,
      slots: 8,
      items: [
        {
          id: 'i1',
          name: 'Masala Dosa',
          desc: 'Crisp rice crepe, potato masala, coconut chutney',
          price: 70,
          qty: 12,
        },
        {
          id: 'i2',
          name: 'Ghee Podi Idli',
          desc: 'Mini idlis tossed in gunpowder and ghee',
          price: 60,
          qty: 3,
        },
        {
          id: 'i3',
          name: 'Filter Coffee',
          desc: 'Decoction coffee in a steel tumbler',
          price: 30,
          qty: 25,
        },
        {
          id: 'i4',
          name: 'Medu Vada',
          desc: 'Two lentil doughnuts with sambar',
          price: 45,
          qty: 0,
        },
      ],
    },
    {
      id: 'r2',
      name: 'Brew & Bun Cafe',
      type: 'Cafe',
      addr: '4th Cross, HAL 2nd Stage',
      km: 0.9,
      approved: true,
      active: true,
      gap: 15,
      slots: 8,
      items: [
        {
          id: 'i5',
          name: 'Butter Croissant',
          desc: 'Baked this morning, laminated with butter',
          price: 120,
          qty: 6,
        },
        {
          id: 'i6',
          name: 'Paneer Kathi Roll',
          desc: 'Tandoori paneer, onions, mint chutney',
          price: 160,
          qty: 8,
        },
        {
          id: 'i7',
          name: 'Cold Coffee',
          desc: 'Blended with vanilla ice cream',
          price: 140,
          qty: 15,
        },
        {
          id: 'i8',
          name: 'Blueberry Muffin',
          desc: 'Soft, with a streusel top',
          price: 90,
          qty: 2,
        },
      ],
    },
    {
      id: 'r3',
      name: 'Biryani Bhavan',
      type: 'Restaurant',
      addr: '80 Feet Road, Domlur',
      km: 1.6,
      approved: true,
      active: true,
      gap: 30,
      slots: 6,
      items: [
        {
          id: 'i9',
          name: 'Chicken Dum Biryani',
          desc: 'Sealed pot, basmati, served with raita',
          price: 280,
          qty: 10,
        },
        {
          id: 'i10',
          name: 'Veg Biryani',
          desc: 'Seasonal vegetables, saffron rice',
          price: 220,
          qty: 7,
        },
        { id: 'i11', name: 'Burani Raita', desc: 'Garlic yoghurt, 150 ml', price: 40, qty: 20 },
        {
          id: 'i12',
          name: 'Gulab Jamun (2 pc)',
          desc: 'Warm, in cardamom syrup',
          price: 60,
          qty: 0,
        },
      ],
    },
    {
      id: 'r4',
      name: 'Chaat Gali',
      type: 'Street food',
      addr: 'Church Street Lane, Old Airport Rd',
      km: 2.1,
      approved: true,
      active: true,
      gap: 15,
      slots: 8,
      items: [
        {
          id: 'i13',
          name: 'Pani Puri (6 pc)',
          desc: 'Spiced water, sprouts, tamarind',
          price: 40,
          qty: 30,
        },
        {
          id: 'i14',
          name: 'Sev Puri',
          desc: 'Crisp puris with chutneys and sev',
          price: 50,
          qty: 14,
        },
        {
          id: 'i15',
          name: 'Dahi Papdi Chaat',
          desc: 'Chilled yoghurt, sweet chutney',
          price: 60,
          qty: 9,
        },
      ],
    },
    {
      id: 'r5',
      name: 'Mumbai Vada Pav Stall',
      type: 'Street food',
      addr: 'Jeevan Bima Nagar Main Rd',
      km: 2.8,
      approved: false,
      active: true,
      gap: 15,
      slots: 6,
      items: [
        {
          id: 'i16',
          name: 'Vada Pav',
          desc: 'Garlic chutney, fried green chilli',
          price: 25,
          qty: 40,
        },
      ],
    },
  ],
  bookings: [
    {
      id: 'PH-7K2M4Q',
      rid: 'r1',
      cust: 'Asha Menon',
      items: [{ id: 'i1', name: 'Masala Dosa', price: 70, qty: 2 }],
      total: 140,
      slot: 'Today, 8:15 AM',
      status: 'confirmed',
      at: Date.now() - 900000,
    },
    {
      id: 'PH-3XD9RB',
      rid: 'r1',
      cust: 'Vikram Rao',
      items: [
        { id: 'i3', name: 'Filter Coffee', price: 30, qty: 2 },
        { id: 'i2', name: 'Ghee Podi Idli', price: 60, qty: 1 },
      ],
      total: 120,
      slot: 'Today, 8:30 AM',
      status: 'preparing',
      at: Date.now() - 1200000,
    },
    {
      id: 'PH-9WQ5TN',
      rid: 'r2',
      cust: 'Neha Shah',
      items: [{ id: 'i5', name: 'Butter Croissant', price: 120, qty: 2 }],
      total: 240,
      slot: 'Today, 9:00 AM',
      status: 'confirmed',
      at: Date.now() - 600000,
    },
  ],
  complaints: [
    {
      id: 'c1',
      cust: 'Vikram Rao',
      text: 'Idli was cold when I collected my order from Dosa Corner.',
      open: true,
      at: Date.now() - 3600000,
    },
  ],
  customers: [
    { name: 'Asha Menon', email: 'asha@example.com', blocked: false },
    { name: 'Vikram Rao', email: 'vikram@example.com', blocked: false },
    { name: 'Neha Shah', email: 'neha@example.com', blocked: false },
    { name: 'You (demo)', email: 'you@example.com', blocked: false },
  ],
});
// D is the whole app data. Load it from the browser, or use the sample seed on first visit.
let D;
try {
  D = JSON.parse(localStorage.getItem(KEY));
} catch (e) {}
if (!D || !D.rests) D = seed();
D.reviews = D.reviews || [];
D.notes = D.notes || [];
D.lang = D.lang || 'en';
// Save D to the browser. try/catch keeps the app working if storage is blocked.
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(D));
  } catch (e) {}
};
// Text for the customer screens in English, Hindi, Tamil, Kannada and Telugu.
const L10 = {
  en: {
    r_customer: 'Customer',
    r_owner: 'Restaurant',
    r_admin: 'Admin',
    h1: 'Find food.',
    h2: 'Book in advance.',
    h3: 'Collect on time.',
    sub: 'Reserve your favourite dish before it sells out, then show your ticket at the counter.',
    discover: 'Discover',
    mine: 'My bookings',
    loc: 'Your location',
    update: 'Update',
    gps: 'Use my location',
    search: 'Search shops or dishes',
    all: 'All',
    away: 'km away',
    yb: 'Your booking',
    addhint: 'Add dishes to reserve them.',
    pickup: 'Pickup time',
    total: 'Total',
    confirm: 'Confirm booking',
    paycounter: 'Pay at the counter',
    payonline: 'Pay online (UPI)',
    pay: 'Pay',
    back: '← All shops',
    viewt: 'View ticket',
    cancel: 'Cancel',
    ticket: 'Pickup ticket',
    close: 'Close',
    alerts: 'Alerts',
    noalerts: 'No alerts yet.',
    rate: 'Rate this order',
    reviews: 'Reviews',
    noreviews: 'No reviews yet.',
    discount: 'Offer discount',
    newshop: 'New',
  },
  hi: {
    r_customer: 'ग्राहक',
    r_owner: 'रेस्टोरेंट',
    r_admin: 'एडमिन',
    h1: 'खाना खोजें।',
    h2: 'पहले से बुक करें।',
    h3: 'समय पर लें।',
    sub: 'बिक जाने से पहले अपना पसंदीदा व्यंजन आरक्षित करें, फिर काउंटर पर टिकट दिखाएँ।',
    discover: 'खोजें',
    mine: 'मेरी बुकिंग',
    loc: 'आपका स्थान',
    update: 'अपडेट',
    gps: 'मेरा स्थान उपयोग करें',
    search: 'दुकान या व्यंजन खोजें',
    all: 'सभी',
    away: 'किमी दूर',
    yb: 'आपकी बुकिंग',
    addhint: 'आरक्षित करने के लिए व्यंजन जोड़ें।',
    pickup: 'लेने का समय',
    total: 'कुल',
    confirm: 'बुकिंग पक्की करें',
    paycounter: 'काउंटर पर भुगतान',
    payonline: 'ऑनलाइन भुगतान (UPI)',
    pay: 'भुगतान करें',
    back: '← सभी दुकानें',
    viewt: 'टिकट देखें',
    cancel: 'रद्द करें',
    ticket: 'पिकअप टिकट',
    close: 'बंद करें',
    alerts: 'सूचनाएँ',
    noalerts: 'अभी कोई सूचना नहीं।',
    rate: 'ऑर्डर को रेट करें',
    reviews: 'समीक्षाएँ',
    noreviews: 'अभी कोई समीक्षा नहीं।',
    discount: 'छूट',
    newshop: 'नया',
  },
  ta: {
    r_customer: 'வாடிக்கையாளர்',
    r_owner: 'உணவகம்',
    r_admin: 'நிர்வாகி',
    h1: 'உணவைத் தேடுங்கள்.',
    h2: 'முன்கூட்டியே பதிவு செய்யுங்கள்.',
    h3: 'சரியான நேரத்தில் பெறுங்கள்.',
    sub: 'தீர்ந்து போகும் முன் உங்கள் விருப்ப உணவை முன்பதிவு செய்து, கவுண்டரில் டிக்கெட்டைக் காட்டுங்கள்.',
    discover: 'கண்டறி',
    mine: 'என் முன்பதிவுகள்',
    loc: 'உங்கள் இடம்',
    update: 'புதுப்பி',
    gps: 'என் இருப்பிடத்தைப் பயன்படுத்து',
    search: 'கடை அல்லது உணவைத் தேடு',
    all: 'அனைத்தும்',
    away: 'கி.மீ தொலைவில்',
    yb: 'உங்கள் முன்பதிவு',
    addhint: 'முன்பதிவு செய்ய உணவைச் சேர்க்கவும்.',
    pickup: 'எடுக்கும் நேரம்',
    total: 'மொத்தம்',
    confirm: 'முன்பதிவை உறுதிசெய்',
    paycounter: 'கவுண்டரில் பணம் செலுத்து',
    payonline: 'ஆன்லைன் பணம் (UPI)',
    pay: 'செலுத்து',
    back: '← எல்லா கடைகளும்',
    viewt: 'டிக்கெட்டைப் பார்',
    cancel: 'ரத்து செய்',
    ticket: 'பிக்கப் டிக்கெட்',
    close: 'மூடு',
    alerts: 'அறிவிப்புகள்',
    noalerts: 'அறிவிப்புகள் இல்லை.',
    rate: 'ஆர்டரை மதிப்பிடு',
    reviews: 'மதிப்புரைகள்',
    noreviews: 'மதிப்புரைகள் இல்லை.',
    discount: 'தள்ளுபடி',
    newshop: 'புதியது',
  },
  kn: {
    r_customer: 'ಗ್ರಾಹಕ',
    r_owner: 'ರೆಸ್ಟೋರೆಂಟ್',
    r_admin: 'ಅಡ್ಮಿನ್',
    h1: 'ಆಹಾರ ಹುಡುಕಿ.',
    h2: 'ಮುಂಚಿತವಾಗಿ ಬುಕ್ ಮಾಡಿ.',
    h3: 'ಸಮಯಕ್ಕೆ ಪಡೆಯಿರಿ.',
    sub: 'ಮುಗಿಯುವ ಮೊದಲು ನಿಮ್ಮ ನೆಚ್ಚಿನ ಖಾದ್ಯವನ್ನು ಕಾಯ್ದಿರಿಸಿ, ನಂತರ ಕೌಂಟರ್‌ನಲ್ಲಿ ಟಿಕೆಟ್ ತೋರಿಸಿ.',
    discover: 'ಹುಡುಕಿ',
    mine: 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು',
    loc: 'ನಿಮ್ಮ ಸ್ಥಳ',
    update: 'ಅಪ್‌ಡೇಟ್',
    gps: 'ನನ್ನ ಸ್ಥಳ ಬಳಸಿ',
    search: 'ಅಂಗಡಿ ಅಥವಾ ಖಾದ್ಯ ಹುಡುಕಿ',
    all: 'ಎಲ್ಲಾ',
    away: 'ಕಿ.ಮೀ ದೂರ',
    yb: 'ನಿಮ್ಮ ಬುಕಿಂಗ್',
    addhint: 'ಕಾಯ್ದಿರಿಸಲು ಖಾದ್ಯಗಳನ್ನು ಸೇರಿಸಿ.',
    pickup: 'ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯ',
    total: 'ಒಟ್ಟು',
    confirm: 'ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಿ',
    paycounter: 'ಕೌಂಟರ್‌ನಲ್ಲಿ ಪಾವತಿ',
    payonline: 'ಆನ್‌ಲೈನ್ ಪಾವತಿ (UPI)',
    pay: 'ಪಾವತಿಸಿ',
    back: '← ಎಲ್ಲಾ ಅಂಗಡಿಗಳು',
    viewt: 'ಟಿಕೆಟ್ ನೋಡಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    ticket: 'ಪಿಕಪ್ ಟಿಕೆಟ್',
    close: 'ಮುಚ್ಚಿ',
    alerts: 'ಸೂಚನೆಗಳು',
    noalerts: 'ಸೂಚನೆಗಳಿಲ್ಲ.',
    rate: 'ಆರ್ಡರ್ ರೇಟ್ ಮಾಡಿ',
    reviews: 'ವಿಮರ್ಶೆಗಳು',
    noreviews: 'ವಿಮರ್ಶೆಗಳಿಲ್ಲ.',
    discount: 'ರಿಯಾಯಿತಿ',
    newshop: 'ಹೊಸದು',
  },
  te: {
    r_customer: 'కస్టమర్',
    r_owner: 'రెస్టారెంట్',
    r_admin: 'అడ్మిన్',
    h1: 'ఆహారాన్ని వెతకండి.',
    h2: 'ముందుగానే బుక్ చేయండి.',
    h3: 'సమయానికి తీసుకోండి.',
    sub: 'అయిపోయేలోపు మీకు ఇష్టమైన వంటకాన్ని రిజర్వ్ చేసుకోండి, తర్వాత కౌంటర్ వద్ద టికెట్ చూపించండి.',
    discover: 'వెతకండి',
    mine: 'నా బుకింగ్‌లు',
    loc: 'మీ లొకేషన్',
    update: 'అప్‌డేట్',
    gps: 'నా లొకేషన్ ఉపయోగించండి',
    search: 'షాపులు లేదా వంటకాలను వెతకండి',
    all: 'అన్నీ',
    away: 'కి.మీ దూరం',
    yb: 'మీ బుకింగ్',
    addhint: 'రిజర్వ్ చేయడానికి వంటకాలను జోడించండి.',
    pickup: 'తీసుకునే సమయం',
    total: 'మొత్తం',
    confirm: 'బుకింగ్ నిర్ధారించండి',
    paycounter: 'కౌంటర్ వద్ద చెల్లింపు',
    payonline: 'ఆన్‌లైన్ చెల్లింపు (UPI)',
    pay: 'చెల్లించండి',
    back: '← అన్ని షాపులు',
    viewt: 'టికెట్ చూడండి',
    cancel: 'రద్దు చేయండి',
    ticket: 'పికప్ టికెట్',
    close: 'మూసివేయండి',
    alerts: 'నోటిఫికేషన్లు',
    noalerts: 'ఇంకా నోటిఫికేషన్లు లేవు.',
    rate: 'ఆర్డర్‌కు రేటింగ్ ఇవ్వండి',
    reviews: 'సమీక్షలు',
    noreviews: 'ఇంకా సమీక్షలు లేవు.',
    discount: 'డిస్కౌంట్',
    newshop: 'కొత్త',
  },
};
// tr("key") returns the text for the chosen language.
const tr = (k) => (L10[D.lang] || L10.en)[k] || L10.en[k];
// Adds an alert for a customer ("cust"), a shop id or "admin".
const notify = (to, text) => D.notes.push({ to, text, at: Date.now(), read: false });
// Alerts that belong to the current role.
function myNotes() {
  return D.notes.filter((n) =>
    S.role === 'owner' ? n.to === S.own : S.role === 'admin' ? n.to === 'admin' : n.to === 'cust',
  );
}
// Star average and review count for a shop card.
const ratingLine = (r) => {
  const v = D.reviews.filter((x) => x.rid === r.id);
  return v.length
    ? `★ ${(v.reduce((a, x) => a + x.stars, 0) / v.length).toFixed(1)} <span class="muted">(${v.length})</span>`
    : `<span class="muted">${tr('newshop')}</span>`;
};
// Dish picture: the uploaded photo, or a coloured letter tile.
const thumbHTML = (i) =>
  i.img
    ? `<div class="thumb" style="background:url(${i.img}) center/cover"></div>`
    : `<div class="thumb" style="${tileStyle(i.name)}">${esc(i.name[0])}</div>`;
// Reads an uploaded photo and shrinks it to a 160px square so it fits in browser storage.
function readImg(file) {
  return new Promise((res) => {
    if (!file) return res('');
    const fr = new FileReader();
    fr.onerror = () => res('');
    fr.onload = () => {
      const im = new Image();
      im.onerror = () => res('');
      im.onload = () => {
        const c = document.createElement('canvas');
        c.width = c.height = 160;
        const w = im.width,
          h = im.height,
          m = Math.min(w, h);
        c.getContext('2d').drawImage(im, (w - m) / 2, (h - m) / 2, m, m, 0, 0, 160, 160);
        res(c.toDataURL('image/jpeg', 0.7));
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

// S is the screen state: current role, tab, filters, cart and so on. It is not saved.
const S = {
  dist: '',
  lim: 60,
  state: 'Karnataka',
  city: 'Bengaluru',
  pay: 'counter',
  upi: '',
  role: 'customer',
  ctab: 'discover',
  otab: 'stock',
  atab: 'regs',
  loc: 'Indiranagar, Bengaluru',
  type: 'All',
  q: '',
  rid: null,
  cart: {},
  slot: '',
  own: 'r1',
  verify: null,
  vmsg: '',
};
// Formats a number as Indian rupees.
const rupee = (n) => '₹' + Number(n).toLocaleString('en-IN');
// Makes text safe to put inside HTML.
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
// Finds a shop by its id.
const R = (id) => D.rests.find((r) => r.id === id);
// Random 6 character code used in booking IDs.
const uid = () =>
  Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()
    .replace(/[01OI]/g, '7');
// Fake distance in km, changed by the location text, for demo only.
const dist = (r) => (r.km * (1 + (hue(S.loc) % 5) / 10)).toFixed(1);
// Small message that appears at the bottom for 2.4 seconds.
const toast = (m) => {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
};
// Pickup times: starts 15 minutes from now, using the shop's gap and slot count.
function slotsFor(r) {
  const g = r.gap,
    n = new Date();
  let t = new Date(n.getTime() + 15 * 60000);
  t.setMinutes(Math.ceil(t.getMinutes() / g) * g, 0, 0);
  return Array.from(
    { length: r.slots },
    (_, i) =>
      'Today, ' +
      new Date(t.getTime() + i * g * 60000)
        .toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
        .toUpperCase(),
  );
}
// Badge showing Sold out, Only N left or N available.
const stockPill = (q) =>
  q <= 0
    ? '<span class="pill bad">Sold out</span>'
    : q <= 3
      ? `<span class="pill warn">Only ${q} left</span>`
      : `<span class="pill ok">${q} available</span>`;
// Badge for a booking status.
const stPill = (s) =>
  ({
    confirmed: '<span class="pill">Confirmed</span>',
    preparing: '<span class="pill warn">Being prepared</span>',
    ready: '<span class="pill ok">Ready to collect</span>',
    collected: '<span class="pill grey">Collected</span>',
    cancelled: '<span class="pill bad">Cancelled</span>',
  })[s];
// Colour gradient for a letter tile.
const tileStyle = (k) =>
  `background:linear-gradient(135deg,hsl(${hue(k)} 55% 34%),hsl(${(hue(k) + 40) % 360} 60% 46%))`;

/* ---------- India directory (small sample, not the full national list) ---------- */
// Every state and union territory with its main cities.
const CITIES = {
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Tirupati'],
  'Arunachal Pradesh': ['Itanagar'],
  Assam: ['Guwahati', 'Dibrugarh'],
  Bihar: ['Patna', 'Gaya'],
  Chhattisgarh: ['Raipur', 'Bilaspur'],
  Goa: ['Panaji', 'Margao'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
  Haryana: ['Gurugram', 'Faridabad'],
  'Himachal Pradesh': ['Shimla', 'Dharamshala'],
  Jharkhand: ['Ranchi', 'Jamshedpur'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi'],
  Kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
  'Madhya Pradesh': ['Bhopal', 'Indore'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Manipur: ['Imphal'],
  Meghalaya: ['Shillong'],
  Mizoram: ['Aizawl'],
  Nagaland: ['Kohima', 'Dimapur'],
  Odisha: ['Bhubaneswar', 'Cuttack'],
  Punjab: ['Ludhiana', 'Amritsar'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur'],
  Sikkim: ['Gangtok'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  Telangana: ['Hyderabad', 'Warangal'],
  Tripura: ['Agartala'],
  'Uttar Pradesh': ['Lucknow', 'Varanasi', 'Kanpur', 'Noida'],
  Uttarakhand: ['Dehradun'],
  'West Bengal': ['Kolkata', 'Siliguri'],
  'Andaman and Nicobar Islands': ['Port Blair'],
  Chandigarh: ['Chandigarh'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman'],
  Delhi: ['Delhi', 'New Delhi'],
  'Jammu and Kashmir': ['Srinagar', 'Jammu'],
  Ladakh: ['Leh'],
  Lakshadweep: ['Kavaratti'],
  Puducherry: ['Puducherry'],
};
// Sample listed places: [name, type, city, state, area]. Not bookable.
const DIR = [
  ['Leopold Cafe', 'Restaurant', 'Mumbai', 'Maharashtra', 'Colaba'],
  ['Britannia & Co.', 'Restaurant', 'Mumbai', 'Maharashtra', 'Ballard Estate'],
  ['Kailash Parbat', 'Restaurant', 'Mumbai', 'Maharashtra', 'Colaba'],
  ['Bademiya', 'Street food', 'Mumbai', 'Maharashtra', 'Colaba'],
  ["Karim's", 'Restaurant', 'Delhi', 'Delhi', 'Jama Masjid'],
  ['Bukhara, ITC Maurya', 'Restaurant', 'New Delhi', 'Delhi', 'Chanakyapuri'],
  ['Paradise Biryani', 'Restaurant', 'Hyderabad', 'Telangana', 'Secunderabad'],
  ['Shadab Hotel', 'Restaurant', 'Hyderabad', 'Telangana', 'Charminar'],
  ['MTR', 'Restaurant', 'Bengaluru', 'Karnataka', 'Lalbagh Road'],
  ['Vidyarthi Bhavan', 'Restaurant', 'Bengaluru', 'Karnataka', 'Basavanagudi'],
  ['CTR (Central Tiffin Room)', 'Restaurant', 'Bengaluru', 'Karnataka', 'Malleshwaram'],
  ['Murugan Idli Shop', 'Restaurant', 'Madurai', 'Tamil Nadu', 'Multiple outlets'],
  ['Flurys', 'Cafe', 'Kolkata', 'West Bengal', 'Park Street'],
  ['Peter Cat', 'Restaurant', 'Kolkata', 'West Bengal', 'Park Street'],
  ['Vaishali', 'Restaurant', 'Pune', 'Maharashtra', 'FC Road'],
  ['Laxmi Misthan Bhandar (LMB)', 'Restaurant', 'Jaipur', 'Rajasthan', 'Johari Bazaar'],
  ['Tunday Kababi', 'Street food', 'Lucknow', 'Uttar Pradesh', 'Aminabad'],
  ['Raj Mandir Cinema', 'Theater', 'Jaipur', 'Rajasthan', 'Bhagwan Das Road'],
  ['Maratha Mandir', 'Theater', 'Mumbai', 'Maharashtra', 'Mumbai Central'],
  ['Gaiety Galaxy', 'Theater', 'Mumbai', 'Maharashtra', 'Bandra'],
  ['Delite Cinema', 'Theater', 'Delhi', 'Delhi', 'Asaf Ali Road'],
  ['PVR Priya', 'Theater', 'New Delhi', 'Delhi', 'Vasant Vihar'],
  ['Sathyam Cinemas', 'Theater', 'Chennai', 'Tamil Nadu', 'Royapettah'],
  ['Devi Cineplex', 'Theater', 'Chennai', 'Tamil Nadu', 'Anna Salai'],
  ['Sandhya 70mm', 'Theater', 'Hyderabad', 'Telangana', 'RTC X Roads'],
  ['Prasads IMAX', 'Theater', 'Hyderabad', 'Telangana', 'Necklace Road'],
  ['Kamakya Theatre', 'Theater', 'Bengaluru', 'Karnataka', 'Banashankari'],
  ['Urvashi Theatre', 'Theater', 'Bengaluru', 'Karnataka', 'Lalbagh Road'],
  ['E-Square', 'Theater', 'Pune', 'Maharashtra', 'University Road'],
  ['Nandan', 'Theater', 'Kolkata', 'West Bengal', 'AJC Bose Road'],
];
// District names for every state and union territory.
const DISTRICTS = {
  'Andhra Pradesh': [
    'Alluri Sitharama Raju',
    'Anakapalli',
    'Ananthapuramu',
    'Annamayya',
    'Bapatla',
    'Chittoor',
    'Dr. B.R. Ambedkar Konaseema',
    'East Godavari',
    'Eluru',
    'Guntur',
    'Kakinada',
    'Krishna',
    'Kurnool',
    'Nandyal',
    'NTR',
    'Palnadu',
    'Parvathipuram Manyam',
    'Prakasam',
    'Sri Potti Sriramulu Nellore',
    'Sri Sathya Sai',
    'Srikakulam',
    'Tirupati',
    'Visakhapatnam',
    'Vizianagaram',
    'West Godavari',
    'YSR Kadapa',
  ],
  'Arunachal Pradesh': [
    'Anjaw',
    'Changlang',
    'Dibang Valley',
    'East Kameng',
    'East Siang',
    'Kamle',
    'Kra Daadi',
    'Kurung Kumey',
    'Lepa Rada',
    'Lohit',
    'Longding',
    'Lower Dibang Valley',
    'Lower Siang',
    'Lower Subansiri',
    'Namsai',
    'Pakke-Kessang',
    'Papum Pare',
    'Shi Yomi',
    'Siang',
    'Tawang',
    'Tirap',
    'Upper Siang',
    'Upper Subansiri',
    'West Kameng',
    'West Siang',
  ],
  Assam: [
    'Bajali',
    'Baksa',
    'Barpeta',
    'Biswanath',
    'Bongaigaon',
    'Cachar',
    'Charaideo',
    'Chirang',
    'Darrang',
    'Dhemaji',
    'Dhubri',
    'Dibrugarh',
    'Dima Hasao',
    'Goalpara',
    'Golaghat',
    'Hailakandi',
    'Hojai',
    'Jorhat',
    'Kamrup',
    'Kamrup Metropolitan',
    'Karbi Anglong',
    'Karimganj',
    'Kokrajhar',
    'Lakhimpur',
    'Majuli',
    'Morigaon',
    'Nagaon',
    'Nalbari',
    'Sivasagar',
    'Sonitpur',
    'South Salmara-Mankachar',
    'Tamulpur',
    'Tinsukia',
    'Udalguri',
    'West Karbi Anglong',
  ],
  Bihar: [
    'Araria',
    'Arwal',
    'Aurangabad',
    'Banka',
    'Begusarai',
    'Bhagalpur',
    'Bhojpur',
    'Buxar',
    'Darbhanga',
    'East Champaran',
    'Gaya',
    'Gopalganj',
    'Jamui',
    'Jehanabad',
    'Kaimur',
    'Katihar',
    'Khagaria',
    'Kishanganj',
    'Lakhisarai',
    'Madhepura',
    'Madhubani',
    'Munger',
    'Muzaffarpur',
    'Nalanda',
    'Nawada',
    'Patna',
    'Purnia',
    'Rohtas',
    'Saharsa',
    'Samastipur',
    'Saran',
    'Sheikhpura',
    'Sheohar',
    'Sitamarhi',
    'Siwan',
    'Supaul',
    'Vaishali',
    'West Champaran',
  ],
  Chhattisgarh: [
    'Balod',
    'Baloda Bazar',
    'Balrampur',
    'Bastar',
    'Bemetara',
    'Bijapur',
    'Bilaspur',
    'Dantewada',
    'Dhamtari',
    'Durg',
    'Gariaband',
    'Gaurela-Pendra-Marwahi',
    'Janjgir-Champa',
    'Jashpur',
    'Kabirdham',
    'Kanker',
    'Khairagarh-Chhuikhadan-Gandai',
    'Kondagaon',
    'Korba',
    'Koriya',
    'Mahasamund',
    'Manendragarh-Chirmiri-Bharatpur',
    'Mohla-Manpur-Ambagarh Chowki',
    'Mungeli',
    'Narayanpur',
    'Raigarh',
    'Raipur',
    'Rajnandgaon',
    'Sakti',
    'Sarangarh-Bilaigarh',
    'Sukma',
    'Surajpur',
    'Surguja',
  ],
  Goa: ['North Goa', 'South Goa'],
  Gujarat: [
    'Ahmedabad',
    'Amreli',
    'Anand',
    'Aravalli',
    'Banaskantha',
    'Bharuch',
    'Bhavnagar',
    'Botad',
    'Chhota Udaipur',
    'Dahod',
    'Dang',
    'Devbhoomi Dwarka',
    'Gandhinagar',
    'Gir Somnath',
    'Jamnagar',
    'Junagadh',
    'Kheda',
    'Kutch',
    'Mahisagar',
    'Mehsana',
    'Morbi',
    'Narmada',
    'Navsari',
    'Panchmahal',
    'Patan',
    'Porbandar',
    'Rajkot',
    'Sabarkantha',
    'Surat',
    'Surendranagar',
    'Tapi',
    'Vadodara',
    'Valsad',
  ],
  Haryana: [
    'Ambala',
    'Bhiwani',
    'Charkhi Dadri',
    'Faridabad',
    'Fatehabad',
    'Gurugram',
    'Hisar',
    'Jhajjar',
    'Jind',
    'Kaithal',
    'Karnal',
    'Kurukshetra',
    'Mahendragarh',
    'Nuh',
    'Palwal',
    'Panchkula',
    'Panipat',
    'Rewari',
    'Rohtak',
    'Sirsa',
    'Sonipat',
    'Yamunanagar',
  ],
  'Himachal Pradesh': [
    'Bilaspur',
    'Chamba',
    'Hamirpur',
    'Kangra',
    'Kinnaur',
    'Kullu',
    'Lahaul and Spiti',
    'Mandi',
    'Shimla',
    'Sirmaur',
    'Solan',
    'Una',
  ],
  Jharkhand: [
    'Bokaro',
    'Chatra',
    'Deoghar',
    'Dhanbad',
    'Dumka',
    'East Singhbhum',
    'Garhwa',
    'Giridih',
    'Godda',
    'Gumla',
    'Hazaribagh',
    'Jamtara',
    'Khunti',
    'Koderma',
    'Latehar',
    'Lohardaga',
    'Pakur',
    'Palamu',
    'Ramgarh',
    'Ranchi',
    'Sahibganj',
    'Seraikela Kharsawan',
    'Simdega',
    'West Singhbhum',
  ],
  Karnataka: [
    'Bagalkot',
    'Ballari',
    'Belagavi',
    'Bengaluru Rural',
    'Bengaluru Urban',
    'Bidar',
    'Chamarajanagar',
    'Chikkaballapur',
    'Chikkamagaluru',
    'Chitradurga',
    'Dakshina Kannada',
    'Davanagere',
    'Dharwad',
    'Gadag',
    'Hassan',
    'Haveri',
    'Kalaburagi',
    'Kodagu',
    'Kolar',
    'Koppal',
    'Mandya',
    'Mysuru',
    'Raichur',
    'Ramanagara',
    'Shivamogga',
    'Tumakuru',
    'Udupi',
    'Uttara Kannada',
    'Vijayanagara',
    'Vijayapura',
    'Yadgir',
  ],
  Kerala: [
    'Alappuzha',
    'Ernakulam',
    'Idukki',
    'Kannur',
    'Kasaragod',
    'Kollam',
    'Kottayam',
    'Kozhikode',
    'Malappuram',
    'Palakkad',
    'Pathanamthitta',
    'Thiruvananthapuram',
    'Thrissur',
    'Wayanad',
  ],
  'Madhya Pradesh': [
    'Agar Malwa',
    'Alirajpur',
    'Anuppur',
    'Ashoknagar',
    'Balaghat',
    'Barwani',
    'Betul',
    'Bhind',
    'Bhopal',
    'Burhanpur',
    'Chhatarpur',
    'Chhindwara',
    'Damoh',
    'Datia',
    'Dewas',
    'Dhar',
    'Dindori',
    'Guna',
    'Gwalior',
    'Harda',
    'Indore',
    'Jabalpur',
    'Jhabua',
    'Katni',
    'Khandwa',
    'Khargone',
    'Maihar',
    'Mandla',
    'Mandsaur',
    'Mauganj',
    'Morena',
    'Narmadapuram',
    'Narsinghpur',
    'Neemuch',
    'Niwari',
    'Pandhurna',
    'Panna',
    'Raisen',
    'Rajgarh',
    'Ratlam',
    'Rewa',
    'Sagar',
    'Satna',
    'Sehore',
    'Seoni',
    'Shahdol',
    'Shajapur',
    'Sheopur',
    'Shivpuri',
    'Sidhi',
    'Singrauli',
    'Tikamgarh',
    'Ujjain',
    'Umaria',
    'Vidisha',
  ],
  Maharashtra: [
    'Ahilyanagar',
    'Akola',
    'Amravati',
    'Beed',
    'Bhandara',
    'Buldhana',
    'Chandrapur',
    'Chhatrapati Sambhajinagar',
    'Dharashiv',
    'Dhule',
    'Gadchiroli',
    'Gondia',
    'Hingoli',
    'Jalgaon',
    'Jalna',
    'Kolhapur',
    'Latur',
    'Mumbai City',
    'Mumbai Suburban',
    'Nagpur',
    'Nanded',
    'Nandurbar',
    'Nashik',
    'Palghar',
    'Parbhani',
    'Pune',
    'Raigad',
    'Ratnagiri',
    'Sangli',
    'Satara',
    'Sindhudurg',
    'Solapur',
    'Thane',
    'Wardha',
    'Washim',
    'Yavatmal',
  ],
  Manipur: [
    'Bishnupur',
    'Chandel',
    'Churachandpur',
    'Imphal East',
    'Imphal West',
    'Jiribam',
    'Kakching',
    'Kamjong',
    'Kangpokpi',
    'Noney',
    'Pherzawl',
    'Senapati',
    'Tamenglong',
    'Tengnoupal',
    'Thoubal',
    'Ukhrul',
  ],
  Meghalaya: [
    'East Garo Hills',
    'East Jaintia Hills',
    'East Khasi Hills',
    'Eastern West Khasi Hills',
    'North Garo Hills',
    'Ri Bhoi',
    'South Garo Hills',
    'South West Garo Hills',
    'South West Khasi Hills',
    'West Garo Hills',
    'West Jaintia Hills',
    'West Khasi Hills',
  ],
  Mizoram: [
    'Aizawl',
    'Champhai',
    'Hnahthial',
    'Khawzawl',
    'Kolasib',
    'Lawngtlai',
    'Lunglei',
    'Mamit',
    'Saiha',
    'Saitual',
    'Serchhip',
  ],
  Nagaland: [
    'Chümoukedima',
    'Dimapur',
    'Kiphire',
    'Kohima',
    'Longleng',
    'Mokokchung',
    'Mon',
    'Niuland',
    'Noklak',
    'Peren',
    'Phek',
    'Shamator',
    'Tseminyü',
    'Tuensang',
    'Wokha',
    'Zünheboto',
  ],
  Odisha: [
    'Angul',
    'Balangir',
    'Balasore',
    'Bargarh',
    'Bhadrak',
    'Boudh',
    'Cuttack',
    'Deogarh',
    'Dhenkanal',
    'Gajapati',
    'Ganjam',
    'Jagatsinghpur',
    'Jajpur',
    'Jharsuguda',
    'Kalahandi',
    'Kandhamal',
    'Kendrapara',
    'Kendujhar',
    'Khordha',
    'Koraput',
    'Malkangiri',
    'Mayurbhanj',
    'Nabarangpur',
    'Nayagarh',
    'Nuapada',
    'Puri',
    'Rayagada',
    'Sambalpur',
    'Subarnapur',
    'Sundargarh',
  ],
  Punjab: [
    'Amritsar',
    'Barnala',
    'Bathinda',
    'Faridkot',
    'Fatehgarh Sahib',
    'Fazilka',
    'Ferozepur',
    'Gurdaspur',
    'Hoshiarpur',
    'Jalandhar',
    'Kapurthala',
    'Ludhiana',
    'Malerkotla',
    'Mansa',
    'Moga',
    'Mohali',
    'Muktsar',
    'Pathankot',
    'Patiala',
    'Rupnagar',
    'Sangrur',
    'Shaheed Bhagat Singh Nagar',
    'Tarn Taran',
  ],
  Rajasthan: [
    'Ajmer',
    'Alwar',
    'Banswara',
    'Baran',
    'Barmer',
    'Bharatpur',
    'Bhilwara',
    'Bikaner',
    'Bundi',
    'Chittorgarh',
    'Churu',
    'Dausa',
    'Dholpur',
    'Dungarpur',
    'Hanumangarh',
    'Jaipur',
    'Jaisalmer',
    'Jalore',
    'Jhalawar',
    'Jhunjhunu',
    'Jodhpur',
    'Karauli',
    'Kota',
    'Nagaur',
    'Pali',
    'Pratapgarh',
    'Rajsamand',
    'Sawai Madhopur',
    'Sikar',
    'Sirohi',
    'Sri Ganganagar',
    'Tonk',
    'Udaipur',
  ],
  Sikkim: ['Gangtok', 'Gyalshing', 'Mangan', 'Namchi', 'Pakyong', 'Soreng'],
  'Tamil Nadu': [
    'Ariyalur',
    'Chengalpattu',
    'Chennai',
    'Coimbatore',
    'Cuddalore',
    'Dharmapuri',
    'Dindigul',
    'Erode',
    'Kallakurichi',
    'Kancheepuram',
    'Kanyakumari',
    'Karur',
    'Krishnagiri',
    'Madurai',
    'Mayiladuthurai',
    'Nagapattinam',
    'Namakkal',
    'Nilgiris',
    'Perambalur',
    'Pudukkottai',
    'Ramanathapuram',
    'Ranipet',
    'Salem',
    'Sivaganga',
    'Tenkasi',
    'Thanjavur',
    'Theni',
    'Thoothukudi',
    'Tiruchirappalli',
    'Tirunelveli',
    'Tirupathur',
    'Tiruppur',
    'Tiruvallur',
    'Tiruvannamalai',
    'Tiruvarur',
    'Vellore',
    'Viluppuram',
    'Virudhunagar',
  ],
  Telangana: [
    'Adilabad',
    'Bhadradri Kothagudem',
    'Hanumakonda',
    'Hyderabad',
    'Jagtial',
    'Jangaon',
    'Jayashankar Bhupalpally',
    'Jogulamba Gadwal',
    'Kamareddy',
    'Karimnagar',
    'Khammam',
    'Kumuram Bheem Asifabad',
    'Mahabubabad',
    'Mahabubnagar',
    'Mancherial',
    'Medak',
    'Medchal-Malkajgiri',
    'Mulugu',
    'Nagarkurnool',
    'Nalgonda',
    'Narayanpet',
    'Nirmal',
    'Nizamabad',
    'Peddapalli',
    'Rajanna Sircilla',
    'Rangareddy',
    'Sangareddy',
    'Siddipet',
    'Suryapet',
    'Vikarabad',
    'Wanaparthy',
    'Warangal',
    'Yadadri Bhuvanagiri',
  ],
  Tripura: [
    'Dhalai',
    'Gomati',
    'Khowai',
    'North Tripura',
    'Sepahijala',
    'South Tripura',
    'Unakoti',
    'West Tripura',
  ],
  'Uttar Pradesh': [
    'Agra',
    'Aligarh',
    'Ambedkar Nagar',
    'Amethi',
    'Amroha',
    'Auraiya',
    'Ayodhya',
    'Azamgarh',
    'Baghpat',
    'Bahraich',
    'Ballia',
    'Balrampur',
    'Banda',
    'Barabanki',
    'Bareilly',
    'Basti',
    'Bhadohi',
    'Bijnor',
    'Budaun',
    'Bulandshahr',
    'Chandauli',
    'Chitrakoot',
    'Deoria',
    'Etah',
    'Etawah',
    'Farrukhabad',
    'Fatehpur',
    'Firozabad',
    'Gautam Buddha Nagar',
    'Ghaziabad',
    'Ghazipur',
    'Gonda',
    'Gorakhpur',
    'Hamirpur',
    'Hapur',
    'Hardoi',
    'Hathras',
    'Jalaun',
    'Jaunpur',
    'Jhansi',
    'Kannauj',
    'Kanpur Dehat',
    'Kanpur Nagar',
    'Kasganj',
    'Kaushambi',
    'Kushinagar',
    'Lakhimpur Kheri',
    'Lalitpur',
    'Lucknow',
    'Maharajganj',
    'Mahoba',
    'Mainpuri',
    'Mathura',
    'Mau',
    'Meerut',
    'Mirzapur',
    'Moradabad',
    'Muzaffarnagar',
    'Pilibhit',
    'Pratapgarh',
    'Prayagraj',
    'Raebareli',
    'Rampur',
    'Saharanpur',
    'Sambhal',
    'Sant Kabir Nagar',
    'Shahjahanpur',
    'Shamli',
    'Shravasti',
    'Siddharthnagar',
    'Sitapur',
    'Sonbhadra',
    'Sultanpur',
    'Unnao',
    'Varanasi',
  ],
  Uttarakhand: [
    'Almora',
    'Bageshwar',
    'Chamoli',
    'Champawat',
    'Dehradun',
    'Haridwar',
    'Nainital',
    'Pauri Garhwal',
    'Pithoragarh',
    'Rudraprayag',
    'Tehri Garhwal',
    'Udham Singh Nagar',
    'Uttarkashi',
  ],
  'West Bengal': [
    'Alipurduar',
    'Bankura',
    'Birbhum',
    'Cooch Behar',
    'Dakshin Dinajpur',
    'Darjeeling',
    'Hooghly',
    'Howrah',
    'Jalpaiguri',
    'Jhargram',
    'Kalimpong',
    'Kolkata',
    'Malda',
    'Murshidabad',
    'Nadia',
    'North 24 Parganas',
    'Paschim Bardhaman',
    'Paschim Medinipur',
    'Purba Bardhaman',
    'Purba Medinipur',
    'Purulia',
    'South 24 Parganas',
    'Uttar Dinajpur',
  ],
  'Andaman and Nicobar Islands': ['Nicobar', 'North and Middle Andaman', 'South Andaman'],
  Chandigarh: ['Chandigarh'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Dadra and Nagar Haveli', 'Daman', 'Diu'],
  Delhi: [
    'Central Delhi',
    'East Delhi',
    'New Delhi',
    'North Delhi',
    'North East Delhi',
    'North West Delhi',
    'Shahdara',
    'South Delhi',
    'South East Delhi',
    'South West Delhi',
    'West Delhi',
  ],
  'Jammu and Kashmir': [
    'Anantnag',
    'Bandipora',
    'Baramulla',
    'Budgam',
    'Doda',
    'Ganderbal',
    'Jammu',
    'Kathua',
    'Kishtwar',
    'Kulgam',
    'Kupwara',
    'Poonch',
    'Pulwama',
    'Rajouri',
    'Ramban',
    'Reasi',
    'Samba',
    'Shopian',
    'Srinagar',
    'Udhampur',
  ],
  Ladakh: ['Kargil', 'Leh'],
  Lakshadweep: ['Lakshadweep'],
  Puducherry: ['Karaikal', 'Mahe', 'Puducherry', 'Yanam'],
};
const DM = {
  Mumbai: 'Mumbai City',
  Delhi: 'Central Delhi',
  'New Delhi': 'New Delhi',
  Hyderabad: 'Hyderabad',
  Bengaluru: 'Bengaluru Urban',
  Madurai: 'Madurai',
  Kolkata: 'Kolkata',
  Pune: 'Pune',
  Jaipur: 'Jaipur',
  Lucknow: 'Lucknow',
  Chennai: 'Chennai',
};
DIR.forEach((d) => {
  d[5] = d[5] || DM[d[2]] || '';
});
const gg = DIR.find((d) => d[0] === 'Gaiety Galaxy');
if (gg) gg[5] = 'Mumbai Suburban';
// City coordinates used to find the nearest city from GPS.
const CITY_XY = [
  ['Bengaluru', 'Karnataka', 12.97, 77.59],
  ['Mysuru', 'Karnataka', 12.3, 76.64],
  ['Mumbai', 'Maharashtra', 19.08, 72.88],
  ['Pune', 'Maharashtra', 18.52, 73.86],
  ['Nagpur', 'Maharashtra', 21.15, 79.09],
  ['Nashik', 'Maharashtra', 20.0, 73.79],
  ['Delhi', 'Delhi', 28.61, 77.21],
  ['Hyderabad', 'Telangana', 17.39, 78.49],
  ['Chennai', 'Tamil Nadu', 13.08, 80.27],
  ['Coimbatore', 'Tamil Nadu', 11.02, 76.96],
  ['Madurai', 'Tamil Nadu', 9.93, 78.12],
  ['Kolkata', 'West Bengal', 22.57, 88.36],
  ['Jaipur', 'Rajasthan', 26.91, 75.79],
  ['Lucknow', 'Uttar Pradesh', 26.85, 80.95],
  ['Ahmedabad', 'Gujarat', 23.02, 72.57],
  ['Surat', 'Gujarat', 21.17, 72.83],
  ['Kochi', 'Kerala', 9.93, 76.27],
  ['Thiruvananthapuram', 'Kerala', 8.52, 76.94],
  ['Visakhapatnam', 'Andhra Pradesh', 17.69, 83.22],
  ['Vijayawada', 'Andhra Pradesh', 16.51, 80.65],
  ['Tirupati', 'Andhra Pradesh', 13.63, 79.42],
  ['Bhopal', 'Madhya Pradesh', 23.26, 77.41],
  ['Indore', 'Madhya Pradesh', 22.72, 75.86],
  ['Patna', 'Bihar', 25.59, 85.14],
  ['Chandigarh', 'Chandigarh', 30.73, 76.78],
  ['Guwahati', 'Assam', 26.14, 91.74],
  ['Bhubaneswar', 'Odisha', 20.3, 85.82],
  ['Dehradun', 'Uttarakhand', 30.32, 78.03],
  ['Amritsar', 'Punjab', 31.63, 74.87],
  ['Raipur', 'Chhattisgarh', 21.25, 81.63],
  ['Ranchi', 'Jharkhand', 23.34, 85.31],
];
// Sample places plus any places imported from a CSV.
const allPlaces = () => DIR.concat(D.places || []);
// Removes blanks and duplicates, then sorts.
const uniq = (a) => [...new Set(a.filter(Boolean))].sort();
// City choices for the City dropdown.
const cityOpts = () =>
  uniq(
    (CITIES[S.state] || []).concat(
      allPlaces()
        .filter((d) => !S.state || d[3] === S.state)
        .map((d) => d[2]),
    ),
  );
// District choices for the District dropdown.
const distOpts = () =>
  uniq(
    (S.state ? DISTRICTS[S.state] || [] : Object.values(DISTRICTS).flat()).concat(
      allPlaces()
        .filter((d) => !S.state || d[3] === S.state)
        .map((d) => d[5]),
    ),
  );
// Builds the cards for listed places using the State, City, District and category filters.
// Straight-line distance in km between two GPS points (haversine formula).
function kmBetween(lat1, lon1, lat2, lon2) {
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
function dirHTML() {
  const q = S.q.toLowerCase();
  const L = allPlaces().filter(
    (d) =>
      (!S.state || d[3] === S.state) &&
      (!S.city || d[2] === S.city) &&
      (!S.dist || d[5] === S.dist) &&
      (S.type === 'All' || d[1] === S.type) &&
      (!q || d[0].toLowerCase().includes(q)),
  );
  // If GPS is on, sort places that have coordinates by distance from the user.
  if (S.pos) {
    const km = (d) =>
      d[6] != null && d[7] != null ? kmBetween(S.pos.lat, S.pos.lon, d[6], d[7]) : 1e9;
    L.sort((a, b) => km(a) - km(b));
  }
  const where = S.dist || S.city || S.state || 'India';
  const shown = L.slice(0, S.lim);
  return (
    `<div style="grid-column:1/-1" class="stack"><h3>${S.type === 'Theater' ? 'Theaters' : 'More places'} in ${esc(where)} <span class="muted small">(${L.length})</span></h3><div class="muted small">Listings are sample or imported data. These places do not take PlateHold bookings yet. Check hours and details before you go.</div></div>` +
    (shown.length
      ? shown
          .map(
            (d) =>
              `<div class="card pad stack" data-k="${d[1]}" style="gap:6px;border-top:4px solid var(--cc)"><div class="row"><b>${esc(d[0])}</b><span class="pill cpill">${d[1]}</span></div><div class="muted small">${[d[4], d[2], d[5] && d[5] !== d[2] ? d[5] + ' district' : '', d[3]].filter(Boolean).map(esc).join(', ')}</div><a class="small" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d[0] + ' ' + (d[2] || d[5] || '') + ' ' + d[3])}" target="_blank" rel="noopener">Open in Maps</a>${S.pos && d[6] != null && d[7] != null ? ' <span class="muted small">· ' + kmBetween(S.pos.lat, S.pos.lon, d[6], d[7]).toFixed(1) + ' km away</span>' : ''}</div>`,
          )
          .join('') +
        (L.length > shown.length
          ? `<div style="grid-column:1/-1;text-align:center"><button class="btn ghost" data-act="more">Show more (${L.length - shown.length} left)</button></div>`
          : '')
      : `<div class="empty card" style="grid-column:1/-1">No listings here yet. The site only has sample places until an admin imports a full list (Admin, Import places).</div>`)
  );
}
// Reads CSV text into rows. Handles quoted values that contain commas.
function parseCSV(t) {
  const rows = [];
  let r = [],
    c = '',
    q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) {
      if (ch == '"') {
        if (t[i + 1] == '"') {
          c += '"';
          i++;
        } else q = false;
      } else c += ch;
    } else if (ch == '"') q = true;
    else if (ch == ',') {
      r.push(c);
      c = '';
    } else if (ch == '\n' || ch == '\r') {
      if (ch == '\r' && t[i + 1] == '\n') i++;
      r.push(c);
      c = '';
      if (r.some((x) => x.trim())) rows.push(r);
      r = [];
    } else c += ch;
  }
  r.push(c);
  if (r.some((x) => x.trim())) rows.push(r);
  return rows;
}
// Turns words like cinema or fast_food into Theater, Cafe, Street food or Restaurant.
const normType = (x) => {
  x = (x || '').toLowerCase();
  return /cinema|theat|multiplex/.test(x)
    ? 'Theater'
    : /cafe|coffee/.test(x)
      ? 'Cafe'
      : /fast|street|stall|chaat/.test(x)
        ? 'Street food'
        : 'Restaurant';
};
// Adds rows from a CSV file to the imported places and skips duplicates.
function importCSV(text) {
  const rows = parseCSV(text);
  if (rows.length && /^name$/i.test((rows[0][0] || '').trim())) rows.shift();
  D.places = D.places || [];
  const seen = new Set(D.places.map((d) => d.slice(0, 5).join('|')));
  let n = 0;
  for (const r of rows) {
    const [name, type, state, district, city, area, lat, lon] = r.map((x) => (x || '').trim());
    if (!name) continue;
    const e = [
        name,
        normType(type),
        city || district || '',
        state || '',
        area || '',
        district || '',
        // GPS columns 7 and 8. null when the row has no valid coordinates.
        isFinite(parseFloat(lat)) ? parseFloat(lat) : null,
        isFinite(parseFloat(lon)) ? parseFloat(lon) : null,
      ],
      k = e.slice(0, 5).join('|');
    if (seen.has(k)) continue;
    seen.add(k);
    D.places.push(e);
    n++;
  }
  return n;
}
/* ---------- render ---------- */
// Redraws the page for the current role, then saves.
function render() {
  $roles();
  const a = document.getElementById('app');
  a.innerHTML = S.role === 'customer' ? customer() : S.role === 'owner' ? owner() : admin();
  save();
}
// Draws the Customer / Restaurant / Admin switch, the Alerts count and the language box.
function $roles() {
  const r = document.getElementById('roles');
  r.innerHTML = [
    ['customer', tr('r_customer')],
    ['owner', tr('r_owner')],
    ['admin', tr('r_admin')],
  ]
    .map(
      ([k, l]) =>
        `<button data-act="role" data-a="${k}" aria-pressed="${S.role === k}">${l}</button>`,
    )
    .join('');
  const n = myNotes().filter((x) => !x.read).length;
  document.getElementById('bell').textContent = tr('alerts') + (n ? ' (' + n + ')' : '');
  document.getElementById('lang').value = D.lang;
}

// Line icons for the category tiles.
const ICON = {
  All: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/></svg>',
  Restaurant:
    '<svg viewBox="0 0 24 24"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/></svg>',
  Cafe: '<svg viewBox="0 0 24 24"><path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM16 10h2a2 2 0 0 1 0 4h-2M7 3v2M11 3v2"/></svg>',
  'Street food':
    '<svg viewBox="0 0 24 24"><path d="M3 9l2-5h14l2 5M3 9h18M5 9v11M19 9v11M3 20h18M9 20v-6h6v6"/></svg>',
  Theater:
    '<svg viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 0 0 4a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4a2 2 0 0 0 0-4V6H3zM14 6v12"/></svg>',
};
// Category tiles: [filter value, label].
const CATS = [
  ['All', 'Everything'],
  ['Restaurant', 'Restaurants'],
  ['Cafe', 'Cafes'],
  ['Street food', 'Street food'],
  ['Theater', 'Theaters'],
];
// Number of places in each category for the tile labels.
function catCounts() {
  const c = { Restaurant: 0, Cafe: 0, 'Street food': 0, Theater: 0 };
  D.rests.filter((r) => r.approved && r.active).forEach((r) => (c[r.type] = (c[r.type] || 0) + 1));
  allPlaces().forEach((d) => (c[d[1]] = (c[d[1]] || 0) + 1));
  c.All = c.Restaurant + c.Cafe + c['Street food'] + c.Theater;
  return c;
}
// Customer screen: search, category tiles, filters, results, or the menu of one shop.
function customer() {
  const mine = D.bookings.filter((b) => b.cust === 'You (demo)');
  const hero = S.rid
    ? ''
    : `<section class="hero"><h1>${tr('h1')} <b>${tr('h2')}</b> ${tr('h3')}</h1><p class="muted" style="margin:0">${tr('sub')}</p></section>`;
  const tabs = `<div class="tabs" role="tablist"><button role="tab" data-act="ctab" data-a="discover" aria-selected="${S.ctab === 'discover'}">${tr('discover')}</button><button role="tab" data-act="ctab" data-a="mine" aria-selected="${S.ctab === 'mine'}">${tr('mine')} (${mine.length})</button></div>`;
  if (S.ctab === 'mine') return hero + tabs + myBookings(mine);
  if (S.rid) return menuView();
  const n = catCounts();
  return (
    tabs +
    `<section class="heropanel"><h1>${tr('h1')} <b>${tr('h2')}</b> ${tr('h3')}</h1><p>${tr('sub')}</p><input id="search" type="search" placeholder="${tr('search')}" value="${esc(S.q)}" aria-label="${tr('search')}"></section>
 <div class="cats">${CATS.map(([k, l]) => `<button class="cat" data-k="${k}" data-act="type" data-a="${k}" aria-pressed="${S.type === k}">${ICON[k]}<b>${k === 'All' ? tr('all') : l}</b><span>${n[k]} places</span></button>`).join('')}</div>
 <form class="card pad bar" data-form="loc"><label class="f" style="flex:1;min-width:170px">${tr('loc')}<input id="loc" value="${esc(S.loc)}" placeholder="Area or street"></label>
  <label class="f">State or UT<select id="st" data-change="state"><option value="">All India</option>${Object.keys(
    CITIES,
  )
    .map((x) => `<option ${x === S.state ? 'selected' : ''}>${x}</option>`)
    .join('')}</select></label>
  <label class="f">City<select id="ct" data-change="city"><option value="">All cities</option>${cityOpts()
    .map((x) => `<option ${x === S.city ? 'selected' : ''}>${esc(x)}</option>`)
    .join('')}</select></label>
  <label class="f">District<select id="dt" data-change="dist"><option value="">All districts</option>${distOpts()
    .map((x) => `<option ${x === S.dist ? 'selected' : ''}>${esc(x)}</option>`)
    .join('')}</select></label>
  <button class="btn" type="submit" style="align-self:end">${tr('update')}</button><button class="btn ghost" type="button" data-act="gps" style="align-self:end">${tr('gps')}</button></form>
 <div class="grid" id="list" style="margin-top:16px">${restList()}</div>`
  );
}
// Results: bookable shops first, then listed places.
function restList() {
  const b = bookList();
  return (
    (b
      ? `<div style="grid-column:1/-1"><h3>Book ahead on PlateHold</h3><div class="muted small">Reserve dishes and collect at your pickup time.</div></div>` +
        b
      : '') + dirHTML()
  );
}
// Cards for bookable shops that match the filters.
function bookList() {
  const q = S.q.toLowerCase();
  const L = D.rests
    .filter(
      (r) =>
        r.approved &&
        r.active &&
        (!S.city || (r.city || 'Bengaluru') === S.city) &&
        (!S.state || (r.state || 'Karnataka') === S.state) &&
        (S.type === 'All' || r.type === S.type) &&
        (!q ||
          r.name.toLowerCase().includes(q) ||
          r.items.some((i) => i.name.toLowerCase().includes(q))),
    )
    .sort((a, b) => dist(a) - dist(b));
  if (!L.length) return '';
  return L.map((r) => {
    const out = r.items.filter((i) => i.qty <= 0).length,
      av = r.items.length - out;
    return `<button class="card rcard" data-k="${r.type}" data-act="open" data-a="${r.id}"><div class="tile">${esc(r.name[0])}</div>
  <div class="pad stack" style="gap:6px"><div class="row"><h3>${esc(r.name)}</h3><span class="mono">${dist(r)} km</span></div>
  <div class="muted small">${esc(r.addr)}</div>
  <div class="row"><span>${ratingLine(r)}</span>${r.offer && r.offer.pct ? `<span class="pill warn">${r.offer.pct}% off</span>` : ''}</div>
  <div class="row"><span class="pill grey">${r.type}</span><span class="small">${av} available${out ? ` · <span style="color:var(--bad)">${out} sold out</span>` : ''}</span></div></div></button>`;
  }).join('');
}
// One shop: menu, quantity buttons, pickup time, payment choice and total.
function menuView() {
  const r = R(S.rid);
  const slots = slotsFor(r);
  if (!slots.includes(S.slot)) S.slot = slots[0];
  const lines = Object.entries(S.cart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const it = r.items.find((i) => i.id === id);
      return { ...it, q };
    });
  const sub = lines.reduce((s, l) => s + l.price * l.q, 0),
    pct = r.offer && r.offer.pct ? r.offer.pct : 0,
    disc = Math.round((sub * pct) / 100),
    total = sub - disc;
  const rv = D.reviews
    .filter((x) => x.rid === r.id)
    .slice(-3)
    .reverse();
  return `<div class="stack" style="padding-top:18px"><div><button class="btn ghost sm" data-act="back">${tr('back')}</button></div>
 <div class="stack" style="gap:6px"><h1 style="font-size:30px">${esc(r.name)}</h1><div class="muted">${r.type} · ${esc(r.addr)} · ${dist(r)} ${tr('away')} · ${ratingLine(r)}</div>
 ${pct ? `<div class="note"><b>${pct}% off</b> · ${esc(r.offer.label || 'Special offer')}</div>` : ''}</div>
 <div class="menu"><div class="stack"><div class="card">${r.items
   .map((i) => {
     const q = S.cart[i.id] || 0;
     return `<div class="item ${i.qty <= 0 ? 'out' : ''}">
  ${thumbHTML(i)}
  <div style="min-width:0"><h3>${esc(i.name)}</h3><div class="muted small">${esc(i.desc)}</div><div style="margin-top:4px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${rupee(i.price)}</b>${stockPill(i.qty)}</div></div>
  <div class="step"><button data-act="dec" data-a="${i.id}" aria-label="Remove one ${esc(i.name)}" ${q <= 0 ? 'disabled' : ''}>−</button><span>${q}</span><button data-act="inc" data-a="${i.id}" aria-label="Add one ${esc(i.name)}" ${q >= i.qty ? 'disabled' : ''}>+</button></div></div>`;
   })
   .join('')}</div>
  <div class="card pad stack" style="gap:8px"><h3>${tr('reviews')}</h3>${rv.length ? rv.map((x) => `<div class="small"><b>${'★'.repeat(x.stars)}${'☆'.repeat(5 - x.stars)}</b> ${esc(x.text)} <span class="muted">· ${esc(x.cust)}</span></div>`).join('') : `<div class="muted small">${tr('noreviews')}</div>`}</div></div>
 <aside class="card panel"><h3>${tr('yb')}</h3>
  ${lines.length ? lines.map((l) => `<div class="line"><span>${l.q} × ${esc(l.name)}</span><span>${rupee(l.q * l.price)}</span></div>`).join('') : `<div class="muted small">${tr('addhint')}</div>`}
  ${disc ? `<div class="line small"><span>${tr('discount')} (${pct}%)</span><span>− ${rupee(disc)}</span></div>` : ''}
  <label class="f">${tr('pickup')}<select id="slot" data-change="slot">${slots.map((s) => `<option ${s === S.slot ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
  <div class="stack" style="gap:6px"><label class="small"><input type="radio" name="pay" value="counter" data-change="pay" ${S.pay !== 'online' ? 'checked' : ''}> ${tr('paycounter')}</label>
  <label class="small"><input type="radio" name="pay" value="online" data-change="pay" ${S.pay === 'online' ? 'checked' : ''}> ${tr('payonline')}</label>
  ${S.pay === 'online' ? `<input id="upi" placeholder="name@upi" value="${esc(S.upi)}" aria-label="UPI ID"><div class="muted small">Demo payment. No money moves.</div>` : ''}</div>
  <div class="line total"><span>${tr('total')}</span><span>${rupee(total)}</span></div>
  <button class="btn" data-act="book" ${lines.length ? '' : 'disabled'}>${S.pay === 'online' ? tr('pay') + ' ' + rupee(total) : tr('confirm')}</button></aside></div></div>`;
}
// The customer's bookings with ticket, cancel and review actions.
function myBookings(L) {
  const sorted = [...L].sort((a, b) => b.at - a.at);
  return `<div class="stack">${
    sorted.length
      ? sorted
          .map((b) => {
            const rv = D.reviews.find((x) => x.bid === b.id);
            return `<div class="card pad stack" style="gap:10px"><div class="row"><div style="min-width:0"><div class="row" style="justify-content:flex-start"><b>${esc(R(b.rid).name)}</b> ${stPill(b.status)}</div>
  <div class="muted small">${b.items.map((i) => i.qty + ' × ' + esc(i.name)).join(', ')}</div><div class="small">${esc(b.slot)} · ${rupee(b.total)}${b.paid ? ' · paid' : ''} · <span class="mono">${b.id}</span></div></div>
  <div class="bar"><button class="btn sm" data-act="ticket" data-a="${b.id}">${tr('viewt')}</button>${b.status === 'confirmed' ? `<button class="btn sm danger" data-act="cancel" data-a="${b.id}">${tr('cancel')}</button>` : ''}</div></div>
  ${b.status === 'collected' ? (rv ? `<div class="small"><b>${'★'.repeat(rv.stars)}${'☆'.repeat(5 - rv.stars)}</b> ${esc(rv.text)}</div>` : `<form class="bar" data-form="review" data-bid="${b.id}"><select name="stars" aria-label="Stars">${[5, 4, 3, 2, 1].map((n) => `<option value="${n}">${n} ★</option>`).join('')}</select><input name="text" required placeholder="${tr('rate')}" style="flex:1;min-width:140px"><button class="btn sm" type="submit">${tr('rate')}</button></form>`) : ''}</div>`;
          })
          .join('')
      : '<div class="empty card">No bookings yet. Pick a shop and reserve your first dish.</div>'
  }
 <form class="card pad stack" data-form="complaint"><h3>Report a problem</h3><textarea id="ctext" required placeholder="Tell us what went wrong with an order or a shop"></textarea><div><button class="btn" type="submit">Send to admin</button></div></form></div>`;
}
// Pop-up ticket with booking ID, QR code, items and total.
function ticketHTML(b) {
  const r = R(b.rid);
  return `<div class="overlay" data-act="close"><div class="ticket" data-stop="1"><div class="head"><div class="small" style="opacity:.8">${tr('ticket')}</div><h2 style="font-size:22px">${esc(r.name)}</h2></div>
 <div class="body"><div id="qr"></div><div class="mono" style="font-size:18px">${b.id}</div><div>${stPill(b.status)}</div><div class="perf"></div>
 <table class="bill">${b.items.map((i) => `<tr><td>${i.qty} × ${esc(i.name)}</td><td style="text-align:right">${rupee(i.qty * i.price)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td style="text-align:right"><b>${rupee(b.total)}</b></td></tr></table>
 <div class="small"><b>${esc(b.slot)}</b></div><div class="small">${b.paid ? 'Paid online (demo)' : 'Pay at counter'}${b.disc ? ' · Saved ' + rupee(b.disc) : ''}</div><div class="muted small">${esc(r.addr)}</div>
 <button class="btn ghost" data-act="close">${tr('close')}</button></div></div></div>`;
}
// Shows the ticket and draws the QR code.
function showTicket(id) {
  const b = D.bookings.find((x) => x.id === id);
  if (!b) return;
  document.getElementById('modal').innerHTML = ticketHTML(b);
  try {
    new QRCode(document.getElementById('qr'), {
      text: 'PLATEHOLD|' + b.id + '|' + b.rid,
      width: 150,
      height: 150,
    });
  } catch (e) {
    document.getElementById('qr').textContent = 'QR unavailable';
  }
}

/* ---------- owner ---------- */
// Shop owner screen: stock, bookings, ticket check, pickup times, offers, reviews, register.
function owner() {
  const r = R(S.own);
  const bk = D.bookings.filter((b) => b.rid === r.id).sort((a, b) => b.at - a.at);
  const open = bk.filter((b) => ['confirmed', 'preparing', 'ready'].includes(b.status)).length;
  const sold = r.items.filter((i) => i.qty <= 0).length;
  const rev = bk.filter((b) => b.status === 'collected').reduce((s, b) => s + b.total, 0);
  const T = [
    ['stock', 'Menu & stock'],
    ['orders', `Bookings (${open})`],
    ['verify', 'Verify ticket'],
    ['slots', 'Pickup times'],
    ['offers', 'Offers'],
    ['reviews', 'Reviews'],
    ['reg', 'Register a shop'],
  ];
  let body = '';
  if (S.otab === 'stock')
    body = `<div class="card scroll"><table class="tbl"><thead><tr><th>Dish</th><th>Price ₹</th><th>Quantity</th><th>Status</th><th></th></tr></thead><tbody>
  ${
    r.items
      .map(
        (i) => `<tr><td><b>${esc(i.name)}</b><div class="muted small">${esc(i.desc)}</div></td>
  <td><input type="number" min="0" value="${i.price}" data-change="price" data-a="${i.id}" aria-label="Price of ${esc(i.name)}"></td>
  <td><div class="step"><button data-act="stk" data-a="${i.id}:-1" aria-label="Decrease stock">−</button><input type="number" min="0" value="${i.qty}" data-change="qty" data-a="${i.id}" aria-label="Stock of ${esc(i.name)}"><button data-act="stk" data-a="${i.id}:1" aria-label="Increase stock">+</button></div></td>
  <td>${stockPill(i.qty)}</td><td><button class="btn sm danger" data-act="del" data-a="${i.id}">Remove</button></td></tr>`,
      )
      .join('') || '<tr><td colspan="5" class="empty">No dishes yet.</td></tr>'
  }</tbody></table></div>
  <form class="card pad stack" data-form="item" style="margin-top:14px"><h3>Add a dish</h3><div class="form">
  <label class="f">Name<input id="in" required></label><label class="f">Description<input id="id" placeholder="One line"></label>
  <label class="f">Price ₹<input id="ip" type="number" min="0" required></label><label class="f">Quantity today<input id="iq" type="number" min="0" required></label>
  <label class="f">Photo (optional)<input id="iimg" type="file" accept="image/*"></label><button class="btn" type="submit">Add dish</button></div></form>`;
  if (S.otab === 'orders')
    body = `<div class="stack">${
      bk.length
        ? bk
            .map(
              (
                b,
              ) => `<div class="card pad row"><div style="min-width:0"><div class="row" style="justify-content:flex-start"><b>${esc(b.cust)}</b>${stPill(b.status)}</div>
  <div class="muted small">${b.items.map((i) => i.qty + ' × ' + esc(i.name)).join(', ')}</div><div class="small">${esc(b.slot)} · ${rupee(b.total)} · <span class="mono">${b.id}</span></div></div>
  <div class="bar">${b.status === 'confirmed' ? `<button class="btn sm" data-act="st" data-a="${b.id}:preparing">Start preparing</button>` : ''}${b.status === 'preparing' ? `<button class="btn sm" data-act="st" data-a="${b.id}:ready">Mark ready</button>` : ''}${['confirmed', 'preparing', 'ready'].includes(b.status) ? `<button class="btn sm ghost" data-act="vfy" data-a="${b.id}">Verify</button>` : ''}</div></div>`,
            )
            .join('')
        : '<div class="empty card">No bookings yet.</div>'
    }</div>`;
  if (S.otab === 'verify') {
    const v = S.verify && D.bookings.find((b) => b.id === S.verify && b.rid === r.id);
    body = `<div class="stack" style="max-width:520px"><div class="note">A phone camera cannot be used inside this preview. Scan the customer's QR with any scanner app and paste the code, or type the booking ID printed under the QR.</div>
  <form class="bar" data-form="verify"><input id="vid" placeholder="PH-XXXXXX" value="${esc(S.verify || '')}" style="flex:1" class="mono"><button class="btn" type="submit">Verify</button></form>
  ${S.vmsg ? `<div class="pill bad" style="align-self:flex-start">${esc(S.vmsg)}</div>` : ''}
  ${
    v
      ? `<div class="card pad stack"><div class="row"><b>${esc(v.cust)}</b>${stPill(v.status)}</div>
   <table class="bill">${v.items.map((i) => `<tr><td>${i.qty} × ${esc(i.name)}</td><td style="text-align:right">${rupee(i.qty * i.price)}</td></tr>`).join('')}<tr><td><b>Total</b></td><td style="text-align:right"><b>${rupee(v.total)}</b></td></tr></table>
   <div class="small muted">Pickup: ${esc(v.slot)}</div>
   ${['confirmed', 'preparing', 'ready'].includes(v.status) ? `<button class="btn" data-act="collect" data-a="${v.id}">Confirm and mark collected</button>` : v.status === 'collected' ? '<div class="pill ok" style="align-self:flex-start">Order bill issued. Already collected.</div>' : '<div class="pill bad" style="align-self:flex-start">This booking was cancelled.</div>'}</div>`
      : ''
  }</div>`;
  }
  if (S.otab === 'slots')
    body = `<form class="card pad stack" data-form="slots" style="max-width:520px"><h3>Pickup times</h3><p class="muted small" style="margin:0">Customers pick from these slots, starting 15 minutes from now.</p>
  <div class="form"><label class="f">Gap between slots<select id="sgap">${[15, 30, 60].map((g) => `<option value="${g}" ${r.gap === g ? 'selected' : ''}>${g} minutes</option>`).join('')}</select></label>
  <label class="f">Number of slots<select id="scnt">${[4, 6, 8, 10, 12].map((g) => `<option ${r.slots === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label></div>
  <label class="small" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="sact" ${r.active ? 'checked' : ''}> Accepting bookings</label>
  <div><button class="btn" type="submit">Save</button></div><div class="muted small">Preview: ${slotsFor(r).slice(0, 3).join(' · ')} …</div></form>`;
  if (S.otab === 'reg')
    body = `<form class="card pad stack" data-form="reg" style="max-width:640px"><h3>Register a new shop</h3><div class="form">
  <label class="f">Shop name<input id="rn" required></label><label class="f">Type<select id="rt"><option>Restaurant</option><option>Cafe</option><option>Street food</option></select></label>
  <label class="f">Address<input id="ra" required></label></div><div><button class="btn" type="submit">Submit for approval</button></div><div class="muted small">New shops stay hidden from customers until an admin approves them.</div></form>`;
  if (S.otab === 'offers')
    body = `<form class="card pad stack" data-form="offer" style="max-width:520px"><h3>Offers and discounts</h3><p class="muted small" style="margin:0">The discount applies to every booking at your shop and shows on your menu.</p>
  <div class="form"><label class="f">Discount<select id="opct">${[0, 5, 10, 15, 20, 25, 30].map((p) => `<option value="${p}" ${((r.offer && r.offer.pct) || 0) === p ? 'selected' : ''}>${p ? p + '% off' : 'No offer'}</option>`).join('')}</select></label>
  <label class="f">Offer name<input id="olab" value="${esc((r.offer && r.offer.label) || '')}" placeholder="Weekday morning offer"></label></div><div><button class="btn" type="submit">Save offer</button></div></form>`;
  if (S.otab === 'reviews') {
    const rv = D.reviews.filter((x) => x.rid === r.id).reverse();
    body = `<div class="stack">${rv.length ? rv.map((x) => `<div class="card pad"><b>${'★'.repeat(x.stars)}${'☆'.repeat(5 - x.stars)}</b> ${esc(x.text)} <span class="muted small">· ${esc(x.cust)}</span></div>`).join('') : `<div class="empty card">${tr('noreviews')}</div>`}</div>`;
  }
  return `<div class="hero"><h1>Shop dashboard</h1></div><div class="bar" style="margin-bottom:14px"><label class="f">Shop<select id="ownsel" data-change="own">${D.rests.map((x) => `<option value="${x.id}" ${x.id === S.own ? 'selected' : ''}>${esc(x.name)}${x.approved ? '' : ' (pending)'}</option>`).join('')}</select></label>${r.approved ? '' : '<span class="pill warn">Awaiting admin approval</span>'}</div>
 <div class="stats"><div class="card stat"><span class="muted small">Open bookings</span><b>${open}</b></div><div class="card stat"><span class="muted small">Sold-out dishes</span><b>${sold}</b></div><div class="card stat"><span class="muted small">Collected revenue</span><b>${rupee(rev)}</b></div></div>
 <div class="tabs" role="tablist">${T.map(([k, l]) => `<button role="tab" data-act="otab" data-a="${k}" aria-selected="${S.otab === k}">${l}</button>`).join('')}</div>${body}`;
}

/* ---------- admin ---------- */
// Admin screen: approvals, shops, customers, bookings, complaints, import places.
function admin() {
  const pend = D.rests.filter((r) => !r.approved),
    oc = D.complaints.filter((c) => c.open);
  const T = [
    ['regs', `Registrations (${pend.length})`],
    ['shops', 'Shops'],
    ['cust', 'Customers'],
    ['bk', 'Bookings'],
    ['comp', `Complaints (${oc.length})`],
    ['imp', 'Import places'],
  ];
  let b = '';
  if (S.atab === 'regs')
    b = pend.length
      ? `<div class="stack">${pend.map((r) => `<div class="card pad row"><div><b>${esc(r.name)}</b> <span class="pill grey">${r.type}</span><div class="muted small">${esc(r.addr)}</div></div><div class="bar"><button class="btn sm" data-act="approve" data-a="${r.id}">Approve</button><button class="btn sm danger" data-act="reject" data-a="${r.id}">Reject</button></div></div>`).join('')}</div>`
      : '<div class="empty card">No registrations waiting.</div>';
  if (S.atab === 'shops')
    b = `<div class="card scroll"><table class="tbl"><thead><tr><th>Shop</th><th>Type</th><th>Dishes</th><th>Status</th><th></th></tr></thead><tbody>${D.rests
      .filter((r) => r.approved)
      .map(
        (r) =>
          `<tr><td><b>${esc(r.name)}</b><div class="muted small">${esc(r.addr)}</div></td><td>${r.type}</td><td>${r.items.length}</td><td>${r.active ? '<span class="pill ok">Live</span>' : '<span class="pill bad">Suspended</span>'}</td><td><button class="btn sm ghost" data-act="susp" data-a="${r.id}">${r.active ? 'Suspend' : 'Reinstate'}</button></td></tr>`,
      )
      .join('')}</tbody></table></div>`;
  if (S.atab === 'cust')
    b = `<div class="card scroll"><table class="tbl"><thead><tr><th>Name</th><th>Email</th><th>Bookings</th><th>Status</th><th></th></tr></thead><tbody>${D.customers.map((c, i) => `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.email)}</td><td>${D.bookings.filter((x) => x.cust === c.name).length}</td><td>${c.blocked ? '<span class="pill bad">Blocked</span>' : '<span class="pill ok">Active</span>'}</td><td><button class="btn sm ghost" data-act="block" data-a="${i}">${c.blocked ? 'Unblock' : 'Block'}</button></td></tr>`).join('')}</tbody></table></div>`;
  if (S.atab === 'bk')
    b = `<div class="card scroll"><table class="tbl"><thead><tr><th>ID</th><th>Shop</th><th>Customer</th><th>Pickup</th><th>Total</th><th>Status</th></tr></thead><tbody>${[
      ...D.bookings,
    ]
      .sort((a, c) => c.at - a.at)
      .map(
        (x) =>
          `<tr><td class="mono">${x.id}</td><td>${esc(R(x.rid).name)}</td><td>${esc(x.cust)}</td><td>${esc(x.slot)}</td><td>${rupee(x.total)}</td><td>${stPill(x.status)}</td></tr>`,
      )
      .join('')}</tbody></table></div>`;
  if (S.atab === 'comp')
    b = D.complaints.length
      ? `<div class="stack">${D.complaints.map((c) => `<div class="card pad row"><div style="min-width:0"><div class="row" style="justify-content:flex-start"><b>${esc(c.cust)}</b>${c.open ? '<span class="pill warn">Open</span>' : '<span class="pill ok">Resolved</span>'}</div><div>${esc(c.text)}</div></div>${c.open ? `<button class="btn sm" data-act="resolve" data-a="${c.id}">Mark resolved</button>` : ''}</div>`).join('')}</div>`
      : '<div class="empty card">No complaints.</div>';
  if (S.atab === 'imp')
    b = `<div class="card pad stack" style="max-width:720px"><h3>Import theaters, restaurants and street stalls</h3>
  <p class="muted small" style="margin:0">Upload a CSV with columns in this order: <span class="mono">name, type, state, district, city, area, lat, lon</span>. The last two columns hold the GPS point of each place (optional, but needed for "nearest first"). Type can be cinema, restaurant, cafe, fast_food or food_court. A header row is optional. Imported rows appear under Discover with State, City and District filters. They stay in this browser.</p>
  <label class="f">CSV file<input id="impfile" type="file" accept=".csv,text/csv" data-change="impfile"></label>
  <div class="small"><b>${(D.places || []).length}</b> imported places ${(D.places || []).length ? '<button class="btn sm danger" data-act="clearimp" style="margin-left:8px">Clear imported</button>' : ''}</div>
  <div class="note"><b>Getting the data.</b> OpenStreetMap holds most cinemas and restaurants in India. In Overpass Turbo (overpass-turbo.eu) run the query below, then export the result as CSV and upload it here, one state at a time.<pre class="mono" style="white-space:pre-wrap;margin:8px 0 0">[out:csv(name,amenity,"addr:state","addr:district","addr:city","addr:suburb",::lat,::lon;true;",")][timeout:600];
area["ISO3166-2"="IN-KA"]->.a;
nwr["amenity"~"^(cinema|restaurant|cafe|fast_food|food_court|ice_cream)$"](area.a);
out center;</pre><div style="margin-top:8px">Run it once per state, changing <span class="mono">IN-KA</span> to the state code (for example IN-MH, IN-TN, IN-UP). All of India in one query is too large and will time out. Cinemas become Theaters, cafes become Cafes, fast_food becomes Street food, and the rest become Restaurants. Browsers keep about 5 MB, so a few tens of thousands of places is the limit here.</div></div></div>`;
  const live = D.bookings.filter((x) =>
    ['confirmed', 'preparing', 'ready'].includes(x.status),
  ).length;
  return `<div class="hero"><h1>Admin dashboard</h1></div><div class="stats"><div class="card stat"><span class="muted small">Live shops</span><b>${D.rests.filter((r) => r.approved && r.active).length}</b></div><div class="card stat"><span class="muted small">Pending approvals</span><b>${pend.length}</b></div><div class="card stat"><span class="muted small">Active bookings</span><b>${live}</b></div><div class="card stat"><span class="muted small">Open complaints</span><b>${oc.length}</b></div></div>
 <div class="tabs" role="tablist">${T.map(([k, l]) => `<button role="tab" data-act="atab" data-a="${k}" aria-selected="${S.atab === k}">${l}</button>`).join('')}</div>${b}`;
}

/* ---------- actions ---------- */
// A holds one function per button. A button with data-act="book" runs A.book().
const A = {
  role: (a) => {
    S.role = a;
    S.rid = null;
    render();
  },
  ctab: (a) => {
    S.ctab = a;
    S.rid = null;
    render();
  },
  otab: (a) => {
    S.otab = a;
    render();
  },
  atab: (a) => {
    S.atab = a;
    render();
  },
  type: (a) => {
    S.type = a;
    S.lim = 60;
    render();
  },
  more: () => {
    S.lim += 60;
    render();
  },
  clearimp: () => {
    D.places = [];
    render();
    toast('Imported places cleared');
  },
  gps: () => {
    if (!navigator.geolocation)
      return toast('This browser has no location access. Choose your state and city above.');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const a = pos.coords.latitude,
          o = pos.coords.longitude;
        let best = null,
          bd = 1e9;
        for (const c of CITY_XY) {
          const d = (c[2] - a) ** 2 + ((c[3] - o) * Math.cos((a * Math.PI) / 180)) ** 2;
          if (d < bd) {
            bd = d;
            best = c;
          }
        }
        S.pos = { lat: a, lon: o }; // exact GPS position, used to sort places by distance
        S.state = best[1];
        S.city = best[0];
        S.dist = '';
        S.lim = 60;
        S.loc = 'Near ' + best[0];
        render();
        toast('Showing places near ' + best[0] + ', nearest first');
      },
      () =>
        toast(
          'Location is blocked in this preview. Choose your state and city above, or run the site from VS Code to use GPS.',
        ),
      { timeout: 8000 },
    );
  },
  open: (a) => {
    S.rid = a;
    S.cart = {};
    S.ctab = 'discover';
    render();
    scrollTo(0, 0);
  },
  back: () => {
    S.rid = null;
    render();
  },
  inc: (a) => {
    const it = R(S.rid).items.find((i) => i.id === a);
    S.cart[a] = Math.min(it.qty, (S.cart[a] || 0) + 1);
    render();
  },
  dec: (a) => {
    S.cart[a] = Math.max(0, (S.cart[a] || 0) - 1);
    render();
  },
  book: () => {
    const r = R(S.rid),
      cust = D.customers.find((c) => c.name === 'You (demo)');
    if (cust.blocked) return toast('Your account is blocked. Contact support.');
    const lines = [];
    for (const [id, q] of Object.entries(S.cart)) {
      if (q <= 0) continue;
      const it = r.items.find((i) => i.id === id);
      if (!it || it.qty < q) {
        toast((it ? it.name : 'An item') + ' just sold out. Quantities updated.');
        S.cart[id] = it ? it.qty : 0;
        return render();
      }
      lines.push({ id, name: it.name, price: it.price, qty: q });
    }
    if (!lines.length) return;
    if (S.pay === 'online' && !/^[\w.\-]{2,}@[a-z]{2,}$/i.test(S.upi.trim()))
      return toast('Enter a valid UPI ID, for example name@upi');
    lines.forEach((l) => {
      r.items.find((i) => i.id === l.id).qty -= l.qty;
    });
    const sub = lines.reduce((s, l) => s + l.price * l.qty, 0),
      disc = r.offer && r.offer.pct ? Math.round((sub * r.offer.pct) / 100) : 0;
    const b = {
      id: 'PH-' + uid(),
      rid: r.id,
      cust: 'You (demo)',
      items: lines,
      total: sub - disc,
      disc,
      paid: S.pay === 'online',
      slot: S.slot,
      status: 'confirmed',
      at: Date.now(),
    };
    D.bookings.push(b);
    notify(r.id, 'New booking ' + b.id + ' for ' + b.slot + ' (' + rupee(b.total) + ')');
    S.cart = {};
    S.rid = null;
    S.ctab = 'mine';
    render();
    showTicket(b.id);
    toast(b.paid ? 'Payment received. Booking confirmed.' : 'Booking confirmed');
  },
  ticket: (a) => showTicket(a),
  close: () => {
    document.getElementById('modal').innerHTML = '';
  },
  cancel: (a) => {
    const b = D.bookings.find((x) => x.id === a);
    if (b.status !== 'confirmed') return;
    b.status = 'cancelled';
    const r = R(b.rid);
    notify(r.id, 'Booking ' + b.id + ' was cancelled by the customer');
    b.items.forEach((l) => {
      const it = r.items.find((i) => i.id === l.id);
      if (it) it.qty += l.qty;
    });
    render();
    toast('Booking cancelled. Stock returned.');
  },
  stk: (a) => {
    const [id, d] = a.split(':');
    const it = R(S.own).items.find((i) => i.id === id);
    it.qty = Math.max(0, it.qty + +d);
    render();
  },
  del: (a) => {
    const r = R(S.own);
    r.items = r.items.filter((i) => i.id !== a);
    render();
  },
  st: (a) => {
    const [id, s] = a.split(':');
    const b = D.bookings.find((b) => b.id === id);
    b.status = s;
    if (b.cust === 'You (demo)')
      notify(
        'cust',
        s === 'ready'
          ? 'Your order ' + b.id + ' is ready to collect at ' + R(b.rid).name
          : 'Your order ' + b.id + ' is being prepared',
      );
    render();
  },
  vfy: (a) => {
    S.verify = a;
    S.vmsg = '';
    S.otab = 'verify';
    render();
  },
  collect: (a) => {
    const b = D.bookings.find((x) => x.id === a);
    b.status = 'collected';
    if (b.cust === 'You (demo)')
      notify('cust', 'Order ' + a + ' collected. Thank you. You can now rate it.');
    render();
    toast('Marked as collected. Bill issued.');
  },
  approve: (a) => {
    R(a).approved = true;
    notify(a, 'Your shop was approved and is now visible to customers');
    render();
    toast('Shop approved');
  },
  reject: (a) => {
    D.rests = D.rests.filter((r) => r.id !== a);
    if (S.own === a) S.own = 'r1';
    render();
  },
  susp: (a) => {
    const r = R(a);
    r.active = !r.active;
    render();
  },
  block: (a) => {
    D.customers[a].blocked = !D.customers[a].blocked;
    render();
  },
  resolve: (a) => {
    D.complaints.find((c) => c.id === a).open = false;
    render();
  },
  bell: () => {
    const L = myNotes().sort((a, b) => b.at - a.at);
    document.getElementById('modal').innerHTML =
      `<div class="overlay" data-act="close"><div class="ticket"><div class="head"><h2 style="font-size:20px">${tr('alerts')}</h2></div><div class="body" style="align-items:stretch">${L.length ? L.map((n) => `<div class="small"><b>${new Date(n.at).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</b> ${esc(n.text)}</div>`).join('') : `<div class="muted">${tr('noalerts')}</div>`}<button class="btn ghost" data-act="close">${tr('close')}</button></div></div></div>`;
    L.forEach((n) => (n.read = true));
    $roles();
    save();
  },
};
// One click listener for the whole page. It finds the button's data-act and runs that action.
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.dataset.act === 'close' && el.classList.contains('overlay') && e.target !== el) return;
  A[el.dataset.act] && A[el.dataset.act](el.dataset.a);
});
// Dropdowns, stock boxes, language and file choices.
document.addEventListener('change', (e) => {
  const t = e.target,
    k = t.dataset.change;
  if (!k) return;
  if (k === 'slot') {
    S.slot = t.value;
    return;
  }
  if (k === 'state') {
    S.state = t.value;
    S.city = '';
    S.dist = '';
    S.lim = 60;
    render();
    return;
  }
  if (k === 'city') {
    S.city = t.value;
    S.dist = '';
    S.lim = 60;
    render();
    return;
  }
  if (k === 'dist') {
    S.dist = t.value;
    S.lim = 60;
    render();
    return;
  }
  if (k === 'impfile') {
    const f = t.files[0];
    if (!f) return;
    f.text().then((x) => {
      const n = importCSV(x);
      render();
      toast(n + ' places imported');
    });
    return;
  }
  if (k === 'lang') {
    D.lang = t.value;
    render();
    return;
  }
  if (k === 'pay') {
    S.pay = t.value;
    render();
    return;
  }
  if (k === 'own') {
    S.own = t.value;
    render();
    return;
  }
  const it = R(S.own).items.find((i) => i.id === t.dataset.a);
  if (!it) return;
  it[k] = Math.max(0, parseInt(t.value) || 0);
  render();
  toast('Saved');
});
// Live search as you type, and the UPI box.
document.addEventListener('input', (e) => {
  if (e.target.id === 'upi') S.upi = e.target.value;
  if (e.target.id === 'search') {
    S.q = e.target.value;
    document.getElementById('list').innerHTML = restList();
  }
});
// All forms: location, complaint, add dish, offer, review, verify ticket, slots, register shop.
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target.dataset.form;
  const v = (id) => document.getElementById(id);
  if (f === 'loc') {
    S.loc = v('loc').value.trim() || S.loc;
    render();
    toast('Showing shops near ' + S.loc);
  }
  if (f === 'complaint') {
    D.complaints.unshift({
      id: 'c' + Date.now(),
      cust: 'You (demo)',
      text: v('ctext').value.trim(),
      open: true,
      at: Date.now(),
    });
    notify('admin', 'New complaint from a customer');
    render();
    toast('Sent to admin');
  }
  if (f === 'item') {
    const r = R(S.own);
    readImg(v('iimg').files[0]).then((img) => {
      r.items.push({
        id: 'i' + Date.now(),
        name: v('in').value.trim(),
        desc: v('id').value.trim(),
        price: +v('ip').value,
        qty: +v('iq').value,
        img,
      });
      render();
      toast('Dish added');
    });
  }
  if (f === 'offer') {
    const r = R(S.own),
      p = +v('opct').value;
    r.offer = p ? { pct: p, label: v('olab').value.trim() } : null;
    render();
    toast(p ? 'Offer saved' : 'Offer removed');
  }
  if (f === 'review') {
    const fm = e.target,
      b = D.bookings.find((x) => x.id === fm.dataset.bid);
    D.reviews.push({
      rid: b.rid,
      bid: b.id,
      cust: 'You (demo)',
      stars: +fm.elements.stars.value,
      text: fm.elements.text.value.trim(),
    });
    notify(b.rid, 'New ' + fm.elements.stars.value + '-star review from a customer');
    render();
    toast('Thanks for your review');
  }
  if (f === 'verify') {
    const id = v('vid')
      .value.trim()
      .toUpperCase()
      .replace(/^PLATEHOLD\|/, '')
      .split('|')[0];
    const b = D.bookings.find((x) => x.id === id);
    S.verify = id;
    S.vmsg = !b
      ? 'No booking with that ID.'
      : b.rid !== S.own
        ? 'This ticket is for a different shop.'
        : '';
    render();
  }
  if (f === 'slots') {
    const r = R(S.own);
    r.gap = +v('sgap').value;
    r.slots = +v('scnt').value;
    r.active = v('sact').checked;
    render();
    toast('Pickup times saved');
  }
  if (f === 'reg') {
    const id = 'r' + Date.now();
    D.rests.push({
      id,
      name: v('rn').value.trim(),
      type: v('rt').value,
      addr: v('ra').value.trim(),
      km: +(1 + Math.random() * 3).toFixed(1),
      approved: false,
      active: true,
      gap: 15,
      slots: 8,
      items: [],
    });
    notify('admin', 'New shop registration: ' + v('rn').value.trim());
    S.own = id;
    S.otab = 'stock';
    render();
    toast('Submitted. Waiting for admin approval.');
  }
});
{
  const r2 = R('r2');
  if (r2 && !('offer' in r2)) r2.offer = { pct: 10, label: 'Weekday morning offer' };
}
render();