// LAUNCH VERSION. Edit the shop's details here: phone, address, hours, special, prices and menu.
// Orders come in by phone. Nothing a visitor does here is sent anywhere.
{
const defaults = {
  phone: '(661) 725-5381',
  street: '1213 Cecil Ave',
  city: 'Delano, CA 93215',
  // Not confirmed by the owners yet, so the site says to call. Set allDay for 24 hours, or hoursSet to show the days below.
  allDay: false,
  hoursSet: false,
  // Sunday first. Used only when hoursSet is true. An empty opening time means closed.
  hours: Array.from({length: 7}, () => ({open: '05:00', close: '20:00'})),
  special: {on: false, en: '', es: ''},
  // dozen: price of a full box of 12 (blank = no dozen deal). tax: percent, charged only on items marked taxable.
  money: {dozen: '', tax: 0},
  orders: true,   // take pickup orders on the site
  lead: 30,       // minutes of notice needed (the owners should confirm)
  // Limits on changes customers can make online. Past these, they have to call.
  rules: {
    adds: 2,       // add-on requests per order
    addMax: 12,    // items in one add-on request
    addCutoff: 10, // no add-ons this close to pickup, in minutes
    delays: 2,     // times a customer can push the pickup back 15 minutes
    stockHours: 12, // pickups within this many hours come out of the donuts on hand; later ones get baked
    big: 36,       // orders this size show "call to confirm" on the order screen
  },
  // Optional freshness words. Use 'now' or 'low', for example {glazed: 'now', maple: 'low'}. Never put counts here:
  // anyone can read this file. When inventory is connected, the private server should send only these words.
  fresh: {},
  v: 2, // raise this when the built-in menu changes, so browsers drop their old saved copy
  // Prices are from the boards in the shop, photographed December 2026.
  // look = which drawing to use: glazed, choc, sprinkles, crumb, twist, maple, chocbar, buttermilk, fritter, claw, roll, cinnamon or half
  menu: [
    {id: 'glazed',     look: 'glazed',     on: true, row: 'classics', price: '1.75', en: 'Glazed donut', es: 'Dona glaseada'},
    {id: 'choc',       look: 'choc',       on: true, row: 'classics', price: '1.75', en: 'Chocolate donut', es: 'Dona de chocolate'},
    {id: 'sprinkles',  look: 'sprinkles',  on: true, row: 'classics', price: '1.75', en: 'Iced cake donut', es: 'Dona de pastel con glaseado'},
    {id: 'crumb',      look: 'crumb',      on: true, row: 'classics', price: '1.75', en: 'Crumb donut', es: 'Dona con migas dulces'},
    {id: 'twist',      look: 'twist',      on: true, row: 'classics', price: '1.75', en: 'Twist', es: 'Trenza'},
    {id: 'maple',      look: 'maple',      on: true, row: 'classics', price: '1.75', en: 'Maple bar', es: 'Barra de maple'},
    {id: 'chocbar',    look: 'chocbar',    on: true, row: 'classics', price: '1.75', en: 'Chocolate bar', es: 'Barra de chocolate'},
    {id: 'buttermilk', look: 'buttermilk', on: true, row: 'filled', price: '2.25', en: 'Buttermilk bar', es: 'Barra de buttermilk'},
    {id: 'fritter',    look: 'fritter',    on: true, row: 'big', price: '3.50', en: 'Apple fritter', es: 'Fritter de manzana'},
    {id: 'claw',       look: 'claw',       on: true, row: 'big', price: '3.50', en: 'Bear claw', es: 'Garra de oso'},
    {id: 'roll',       look: 'roll',       on: true, row: 'big', price: '3.50', en: 'Chocolate chip roll', es: 'Rollo con chispas de chocolate'},
    {id: 'cinnamon',   look: 'cinnamon',   on: true, row: 'big', price: '3.50', en: 'Cinnamon roll', es: 'Rollo de canela'},
  ],
  extras: [
    {id: 'holes',    on: true, row: 'holes', price: '1.00', en: 'Donut holes, 8 pieces', es: 'Bolitas de dona, 8 piezas'},
    {id: 'coffee',   on: true, row: 'coffee', size: 0, price: '2.00', en: 'Small coffee', es: 'Café chico'},
    {id: 'coffee-m', on: true, row: 'coffee', size: 1, price: '2.25', en: 'Medium coffee', es: 'Café mediano'},
    {id: 'coffee-l', on: true, row: 'coffee', size: 2, price: '2.50', en: 'Large coffee', es: 'Café grande'},
  ],
  // The full price board on the website
  board: [
    {id: 'classics', en: 'Classics', es: 'Clásicas', price: '$1.75', list: "Glazed, maple, chocolate, sugar, crumb, coconut, twists, bars, iced cake and devil's food", lista: "Glaseada, maple, chocolate, azúcar, migas, coco, trenzas, barras, de pastel con glaseado y devil's food"},
    {id: 'filled', en: 'Filled and buttermilk', es: 'Rellenas y buttermilk', price: '$2.25', list: 'Fancy filled, filled bars and buttermilk bars', lista: 'Rellenas especiales, barras rellenas y barras de buttermilk'},
    {id: 'big', en: 'Big pastries', es: 'Piezas grandes', price: '$3.50', list: 'Apple fritter, bear claw, cinnamon roll, butterfly, chocolate chip and peanut butter', lista: 'Fritter de manzana, garra de oso, rollo de canela, mariposa, chispas de chocolate y crema de cacahuate'},
    {id: 'holes', en: 'Donut holes', es: 'Bolitas de dona', price: '$1.00', list: '8 pieces', lista: '8 piezas'},
    // sizes: small, medium, large, extra large. Leave one blank if there isn't that size.
    {id: 'coffee', en: 'Coffee', es: 'Café', sizes: ['2.00', '2.25', '2.50', ''], list: '', lista: ''},
    {en: 'Hot chocolate, cappuccino', es: 'Chocolate caliente, capuchino', sizes: ['3.00', '3.50', '4.00', ''], list: '', lista: ''},
    {en: 'Soda', es: 'Refresco', sizes: ['1.75', '2.00', '2.25', '2.75'], list: '', lista: ''},
    {en: 'Snow cone', es: 'Raspado', sizes: ['3.00', '', '4.50', ''], list: 'Cherry, grape, watermelon, strawberry, bubble gum, blueberry, apple', lista: 'Cereza, uva, sandía, fresa, chicle, mora azul, manzana'},
  ],
};
const read = (key, fallback) => fallback; // no demo data on the live site
const write = () => false;

window.Shop = {
  load() {
    const base = structuredClone(defaults), saved = read('fosters-shop', {});
    if (saved.v !== base.v) { // saved before the current menu: keep the shop's details and added items, take the new menu and prices
      for (const k of ['menu', 'extras']) saved[k] = [...base[k], ...(saved[k] || []).filter(i => i.added)];
      if (saved.samplePrices) saved.money = {...saved.money, dozen: ''};
      delete saved.samplePrices; delete saved.board; saved.v = base.v;
    }
    if (saved.board && !saved.board.some(g => g.sizes)) delete saved.board; // older one-line prices
    return {...base, ...saved};
  },
  save: shop => write('fosters-shop', shop),
  orders: () => read('fosters-orders', []),
  // Saving also moves stock: picked-up orders leave the shelf, and bringing one back returns them
  saveOrders(list) {
    const was = Object.fromEntries(Shop.orders().map(o => [o.id, o.status]));
    if (!write('fosters-orders', list)) return false;
    const s = Shop.stock();
    for (const o of list) {
      const now = o.status === 'done', before = was[o.id] === 'done';
      if (now === before || o.sample) continue;
      const sign = now ? -1 : 1;
      for (const [id, n] of Object.entries(o.ids || {})) shift(s, id, 'online', sign * n);
      if (o.any) s.recount = Math.max(0, (s.recount || 0) - sign * o.any); // baker's choice: types unknown until someone counts
    }
    write('fosters-stock', s);
    return true;
  },

  // ----- Money, in cents -----
  cents: p => { const n = String(p ?? '').replace(/[^\d.]/g, ''); return n === '' || isNaN(n) ? null : Math.round(n * 100); },
  usd: c => (c / 100).toLocaleString('en-US', {style: 'currency', currency: 'USD'}),
  // boxes: lists of donut ids. extras: {id: how many}. any: donuts in a baker's choice.
  // missing is true when something has no price, so no total should be shown.
  price({boxes = [], extras = {}, any = 0}) {
    const shop = Shop.load(), all = Object.fromEntries([...shop.menu, ...shop.extras].map(i => [i.id, i])), dozen = Shop.cents(shop.money.dozen);
    let sub = 0, save = 0, taxable = 0, missing = false;
    const each = (id, n) => { const p = Shop.cents(all[id]?.price); if (p === null) { missing = true; return; } sub += p * n; if (all[id].taxed) taxable += p * n; };
    for (const b of boxes) {
      const full = b.reduce((a, id) => a + (Shop.cents(all[id]?.price) ?? Infinity), 0);
      if (b.length === 12 && dozen !== null && dozen < full) { sub += dozen; if (full < Infinity) save += full - dozen; taxable += dozen * b.filter(id => all[id]?.taxed).length / 12; }
      else b.forEach(id => each(id, 1));
    }
    for (const [id, n] of Object.entries(extras)) if (n) each(id, n);
    if (any) { if (dozen === null) missing = true; else { const on = shop.menu.filter(m => m.on), p = Math.round(any * dozen / 12); sub += p; taxable += p * on.filter(m => m.taxed).length / (on.length || 1); } }
    const tax = Math.round(taxable * (+shop.money.tax || 0) / 100);
    return {missing, sub, save, tax, total: sub + tax};
  },
  addCost: (a, b) => !a || !b || a.missing || b.missing ? {missing: true} : {missing: false, sub: a.sub + b.sub, save: a.save + b.save, tax: a.tax + b.tax, total: a.total + b.total},

  // ----- Inventory -----
  // items: {id: {n: on the shelf, keep: held back for walk-ins}}. An item that isn't listed is not counted.
  // log: every change, kept so sales reports can be built later.
  stock: () => ({items: {}, log: [], recount: 0, ...read('fosters-stock', {})}),
  // kind: baked, counter, waste or count
  move(id, kind, n) {
    const s = Shop.stock();
    if (kind === 'count') { s.items[id] ??= {n: 0, keep: 0}; s.recount = 0; shift(s, id, kind, n - s.items[id].n); }
    else if (s.items[id]) shift(s, id, kind, kind === 'baked' ? n : -n);
    write('fosters-stock', s);
  },
  keep(id, n) { const s = Shop.stock(); if (s.items[id]) s.items[id].keep = n; write('fosters-stock', s); },
  untrack(id) { const s = Shop.stock(); delete s.items[id]; write('fosters-stock', s); },
  undo() {
    const s = Shop.stock(), last = s.log.at(-1);
    if (!last || last.kind === 'online') return;
    s.log.pop(); if (s.items[last.id]) s.items[last.id].n = Math.max(0, s.items[last.id].n - last.n);
    write('fosters-stock', s);
  },
  // Donuts promised to open orders that are due soon
  held(id) { return dueSoon().reduce((a, o) => a + (o.ids?.[id] || 0), 0); },
  // How many more can be sold online right now. Infinity means nobody is counting it.
  free(id) {
    const s = Shop.stock(), one = x => s.items[x] ? Math.max(0, s.items[x].n - s.items[x].keep - Shop.held(x)) : Infinity;
    return Shop.load().menu.some(m => m.id === id) ? Math.min(one(id), Shop.freeTotal()) : one(id);
  },
  // All donuts together, less any baker's choice orders
  freeTotal() {
    const s = Shop.stock(), sum = Shop.load().menu.filter(m => m.on).reduce((a, m) => a + (s.items[m.id] ? Math.max(0, s.items[m.id].n - s.items[m.id].keep - Shop.held(m.id)) : Infinity), 0);
    return Math.max(0, sum - s.recount - dueSoon().reduce((a, o) => a + (o.any || 0), 0));
  },
};
const dueSoon = () => { const end = Date.now() + Shop.load().rules.stockHours * 3600000; return Shop.orders().filter(o => !o.sample && ['new', 'making', 'ready'].includes(o.status) && new Date(o.when) < end); };
function shift(s, id, kind, n) {
  const x = s.items[id], m = [...Shop.load().menu, ...Shop.load().extras].find(i => i.id === id);
  if (x) { const to = Math.max(0, x.n + n); if (kind !== 'online') n = to - x.n; x.n = to; }
  if (n) s.log.push({t: new Date().toISOString(), id, kind, n, price: m?.price || '', cost: m?.cost || ''});
}
}
