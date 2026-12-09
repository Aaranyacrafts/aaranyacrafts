/* Aaranya Crafts — shared site script.
   Products and contact details live in /data/products.json and /data/settings.json.
   Edit them from /admin; this file only displays them. */

const CATEGORIES = [
  { id: 'terrariums', name: 'Terrariums', blurb: 'Closed glass gardens, many with a wooden LED lamp', image: '/images/products/premium-globe-plus-1.jpg' },
  { id: 'desk-decor', name: 'Desk décor', blurb: 'Pen stands with a living terrarium', image: '/images/products/pen-stand-closed-terrarium-1.jpg' },
  { id: 'planters', name: 'Planters', blurb: 'Water planters, kokedama and easy greens', image: '/images/products/kokedama-2.jpg' },
  { id: 'preserved-moss', name: 'Preserved moss', blurb: 'No watering, no sunlight, no fuss', image: '/images/products/tree-of-life-moss-frame-1.jpg' }
];

const CLIENTS = [
  ['Adani Airports', 'adani-airports'], ['ONGC', 'ongc'], ['Zoya, a Tata product', 'zoya'], ['Jamawat', 'jamawat'],
  ['V2 Infotech', 'v2-infotech'], ['Cilantros', 'cilantros'], ['K.S. Studio', 'ks-studio'], ['AB Chemicals', 'ab-chemicals'],
  ['Heubach', 'heubach'], ['SeaWind', 'seawind'], ['Konnect', 'konnect'], ['Virat Shukla', 'virat-shukla']
];

const NAV = [
  { href: '/shop.html', label: 'Shop' },
  { href: '/services.html', label: 'Gifting & workshops' },
  { href: '/about.html', label: 'Our story' },
  { href: '/care.html', label: 'Care guide' },
  { href: '/contact.html', label: 'Contact' }
];

const LOGO_SRC = '/images/brand/logo.png';

const WA_ICON = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.8.7 12.04c0 2 .52 3.950 1.52 5.67L.6 23.6l6.03-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02"/></svg>`;

const DEFAULT_SETTINGS = {
  business_name: 'Aaranya Crafts', whatsapp: '919825892724', phone_display: '+91 98258 92724',
  email: 'aranyacrafts901@gmail.com', city: 'Gandhinagar, Gujarat', instagram: 'https://www.instagram.com/aaranyacrafts',
  facebook: 'https://www.facebook.com/aaranyacrafts', tagline: 'green. minimal. beautiful.'
};

let SETTINGS = DEFAULT_SETTINGS;

async function getJSON(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error('Could not load ' + url);
  return res.json();
}
async function loadSettings() {
  try { SETTINGS = Object.assign({}, DEFAULT_SETTINGS, await getJSON('/data/settings.json')); } catch (e) { console.warn(e); }
  return SETTINGS;
}
async function loadProducts() {
  const data = await getJSON('/data/products.json');
  return (data.products || []).filter(p => p && p.name && !p.hidden);
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || '';
const productUrl = p => '/product.html?id=' + encodeURIComponent(p.id);

function priceInfo(p) {
  if (p.price_on_request) return { text: 'Price on request' };
  const opts = (p.options || []).filter(o => o && o.price > 0);
  if (opts.length) {
    const prices = opts.map(o => +o.price);
    const min = Math.min(...prices), max = Math.max(...prices);
    return { text: min === max ? inr(min) : 'From ' + inr(min), min };
  }
  if (p.price_max && p.price_max > p.price) return { text: inr(p.price) + ' – ' + inr(p.price_max), min: p.price };
  if (p.price > 0) return { text: inr(p.price), min: p.price };
  return { text: 'Price on request' };
}

function waUrl(text) {
  return 'https://wa.me/' + String(SETTINGS.whatsapp || '919825892724').replace(/\D/g, '') + '?text=' + encodeURIComponent(text);
}

function orderMessage(p, option, qty) {
  const link = location.origin + productUrl(p);
  let line = p.name;
  if (option) line += ' (' + option.label + ')';
  let price = '';
  if (p.price_on_request) price = 'Please share the price.';
  else if (option) price = 'Price: ' + inr(option.price) + ' per piece.';
  else if (p.price_max && p.price_max > p.price) price = 'Listed at ' + inr(p.price) + ' to ' + inr(p.price_max) + '.';
  else if (p.price > 0) price = 'Price: ' + inr(p.price) + ' per piece.';
  const q = qty && qty > 1 ? `Quantity: ${qty}\n` : '';
  return `Hi Aaranya Crafts, I would like to order:\n${line}${p.code ? ' [code ' + p.code + ']' : ''}\n${price}\n${q}Link: ${link}\n\nMy city / PIN code: `;
}

function productCard(p) {
  const pi = priceInfo(p);
  const img = (p.images && p.images[0]) || '/images/jar-terrarium.jpg';
  const wa = waUrl(orderMessage(p, null, 1));
  return `<article class="card reveal">
    <a class="card-img" href="${productUrl(p)}" aria-label="${esc(p.name)}">
      ${p.best_seller ? '<span class="badge">Best seller</span>' : ''}
      <img src="${esc(img)}" alt="${esc(p.name)}" loading="lazy" width="400" height="500">
    </a>
    <div class="card-quick"><a class="btn btn-wa btn-sm btn-block" href="${wa}" target="_blank" rel="noopener">${WA_ICON}Order on WhatsApp</a></div>
    <div class="card-body">
      <span class="card-cat">${esc(catName(p.category))}</span>
      <h3><a href="${productUrl(p)}">${esc(p.name)}</a></h3>
      <div class="price">${esc(pi.text)}</div>
      <a class="btn btn-wa btn-sm card-mobile-order" href="${wa}" target="_blank" rel="noopener">${WA_ICON}Order</a>
    </div>
  </article>`;
}

function clientTiles() {
  return CLIENTS.map(([name, file]) => `<div class="logo-tile"><img src="/images/clients/${file}.jpg" alt="${esc(name)}" loading="lazy"></div>`).join('');
}

function renderChrome() {
  const here = location.pathname.replace(/\/index\.html$/, '/');
  const isHere = href => here === href || here === href.replace('.html', '');
  const header = document.getElementById('site-header');
  if (header) {
    header.outerHTML = `<header class="site-header"><div class="wrap nav">
      <a class="brand" href="/" aria-label="Aaranya Crafts home"><img src="${LOGO_SRC}" alt="Aaranya Crafts" width="72" height="68"></a>
      <ul class="nav-links">${NAV.map(n => `<li><a href="${n.href}"${isHere(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}</ul>
      <div class="nav-cta">
        <a class="btn btn-head" href="${waUrl('Hi Aaranya Crafts, I have a question about your products.')}" target="_blank" rel="noopener">${WA_ICON}Order on WhatsApp</a>
        <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
      </div>
    </div></header>`;
    const menu = document.createElement('div');
    menu.className = 'mobile-menu'; menu.id = 'mobile-menu'; menu.setAttribute('aria-hidden', 'true');
    menu.innerHTML = `<div class="mm-top"><a href="/"><img src="${LOGO_SRC}" alt="Aaranya Crafts"></a><button class="mm-close" type="button" aria-label="Close menu">×</button></div>
      <ul>${[{ href: '/', label: 'Home' }].concat(NAV).map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
      <a class="btn btn-gold btn-block" href="${waUrl('Hi Aaranya Crafts!')}" target="_blank" rel="noopener">${WA_ICON}Chat on WhatsApp</a>
      <div class="mm-foot">${esc(SETTINGS.phone_display)} · ${esc(SETTINGS.email)}</div>`;
    document.body.appendChild(menu);
    const btn = document.querySelector('.menu-btn');
    const setMenu = open => {
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
    };
    btn.addEventListener('click', () => setMenu(true));
    menu.querySelector('.mm-close').addEventListener('click', () => setMenu(false));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    const hdr = document.querySelector('.site-header');
    const onScroll = () => hdr.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  const footer = document.getElementById('site-footer');
  if (footer) {
    const year = new Date().getFullYear();
    footer.outerHTML = `<footer class="site-footer"><div class="wrap">
      <div class="foot-top">
        <h2>Bring a little <em>forest</em> home.</h2>
        <div class="btn-row"><a class="btn btn-gold" href="${waUrl('Hi Aaranya Crafts!')}" target="_blank" rel="noopener">${WA_ICON}Chat on WhatsApp</a><a class="btn btn-ghost" href="/shop.html">Shop the collection</a></div>
      </div>
      <div class="foot-grid">
        <div>
          <a class="brand" href="/"><img src="${LOGO_SRC}" alt="Aaranya Crafts" loading="lazy"></a>
          <p class="foot-tag">${esc(SETTINGS.tagline)}</p>
          <p class="foot-about">Handcrafted terrariums, planters and preserved moss décor, made in ${esc(SETTINGS.city)} and delivered across India.</p>
        </div>
        <div><h4>Shop</h4><ul>${CATEGORIES.map(c => `<li><a href="/shop.html?category=${c.id}">${c.name}</a></li>`).join('')}<li><a href="/services.html#corporate">Corporate gifting</a></li><li><a href="/services.html#workshops">Workshops</a></li></ul></div>
        <div><h4>Help</h4><ul><li><a href="/shipping.html">Shipping</a></li><li><a href="/returns.html">Returns &amp; cancellations</a></li><li><a href="/care.html">Care guide &amp; FAQ</a></li><li><a href="/privacy.html">Privacy</a></li><li><a href="/terms.html">Terms</a></li></ul></div>
        <div><h4>Talk to us</h4><ul>
          <li><a href="${waUrl('Hi Aaranya Crafts!')}" target="_blank" rel="noopener">WhatsApp ${esc(SETTINGS.phone_display)}</a></li>
          <li><a href="tel:+${esc(String(SETTINGS.whatsapp).replace(/\D/g, ''))}">Call ${esc(SETTINGS.phone_display)}</a></li>
          <li><a href="mailto:${esc(SETTINGS.email)}">${esc(SETTINGS.email)}</a></li>
          <li><a href="${esc(SETTINGS.instagram)}" target="_blank" rel="noopener">Instagram</a> · <a href="${esc(SETTINGS.facebook)}" target="_blank" rel="noopener">Facebook</a></li>
          <li style="color:rgba(245,240,230,.6)">${esc(SETTINGS.city)}</li>
        </ul></div>
      </div>
      <div class="foot-bottom"><span>© ${year} ${esc(SETTINGS.business_name)}. Handmade in ${esc(SETTINGS.city)}.</span><span>Orders are confirmed and paid on WhatsApp (UPI or bank transfer).</span></div>
    </div></footer>
    <a class="wa-float" href="${waUrl('Hi Aaranya Crafts!')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}</a>`;
  }
  document.querySelectorAll('[data-setting]').forEach(el => { const v = SETTINGS[el.dataset.setting]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waUrl(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + SETTINGS.email; if (!a.textContent.trim()) a.textContent = SETTINGS.email; });
  document.querySelectorAll('[data-clients="marquee"]').forEach(el => { el.innerHTML = `<div class="marquee-track">${clientTiles()}${clientTiles().replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"')}</div>`; });
  document.querySelectorAll('[data-clients="grid"]').forEach(el => { el.innerHTML = clientTiles(); });
}

function observeReveal() {
  const els = document.querySelectorAll('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -60px 0px' });
  els.forEach(e => io.observe(e));
}

function wireCarousel(track, prev, next) {
  if (!track) return;
  const step = () => (track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 22 : 300);
  prev && prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next && next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

/* ---------- Page: home ---------- */
async function initHome() {
  const products = await loadProducts();
  const picks = products.filter(p => p.best_seller).concat(products.filter(p => !p.best_seller)).slice(0, 10);
  const track = document.getElementById('bestsellers');
  track.innerHTML = picks.map(productCard).join('');
  wireCarousel(track, document.getElementById('bs-prev'), document.getElementById('bs-next'));
  document.getElementById('collections').innerHTML = CATEGORIES.map((c, i) => {
    const n = products.filter(p => p.category === c.id).length;
    return `<a class="collection reveal d${i + 1}" href="/shop.html?category=${c.id}"><div class="img"><span class="num">0${i + 1} · ${n} pieces</span><img src="${c.image}" alt="" loading="lazy"></div><h3>${c.name}</h3><p>${c.blurb}</p></a>`;
  }).join('');
  const count = document.getElementById('stat-count'); if (count) count.textContent = products.length + '+';
}

/* ---------- Page: shop ---------- */
async function initShop() {
  const products = await loadProducts();
  const params = new URLSearchParams(location.search);
  let cat = params.get('category') || 'all';
  let sort = 'featured', q = '';
  const chips = document.getElementById('chips');
  chips.innerHTML = [{ id: 'all', name: 'All pieces' }].concat(CATEGORIES).map(c => `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${c.id === cat}">${c.name}</button>`).join('');
  const grid = document.getElementById('grid'), count = document.getElementById('count');
  function draw() {
    let list = products.filter(p => cat === 'all' || p.category === cat);
    if (q) list = list.filter(p => (p.name + ' ' + (p.summary || '') + ' ' + (p.code || '')).toLowerCase().includes(q));
    if (sort === 'low') list = list.slice().sort((a, b) => (priceInfo(a).min ?? 1e9) - (priceInfo(b).min ?? 1e9));
    if (sort === 'high') list = list.slice().sort((a, b) => (priceInfo(b).min ?? 0) - (priceInfo(a).min ?? 0));
    count.textContent = 'Showing ' + list.length + (list.length === 1 ? ' piece' : ' pieces');
    grid.innerHTML = list.length ? list.map(productCard).join('') : '<div class="empty" style="grid-column:1/-1">Nothing here yet. Message us on WhatsApp for something custom.</div>';
    observeReveal();
    document.getElementById('shop-title').innerHTML = cat === 'all' ? 'The <em>collection</em>' : esc(catName(cat));
    document.title = (cat === 'all' ? 'Shop all products' : catName(cat)) + ' | Aaranya Crafts';
  }
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    cat = b.dataset.cat;
    chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b));
    const u = new URL(location.href); if (cat === 'all') u.searchParams.delete('category'); else u.searchParams.set('category', cat);
    history.replaceState(null, '', u);
    draw();
  });
  document.getElementById('sort').addEventListener('change', e => { sort = e.target.value; draw(); });
  document.getElementById('search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); draw(); });
  draw();
}

/* ---------- Page: product ---------- */
async function initProduct() {
  const products = await loadProducts();
  const id = new URLSearchParams(location.search).get('id');
  const p = products.find(x => x.id === id);
  const root = document.getElementById('product');
  if (!p) {
    root.innerHTML = `<div class="section center"><h1>Product not <em>found</em></h1><p class="lead">It may have been renamed or sold out.</p><a class="btn btn-dark" href="/shop.html">Browse the shop</a></div>`;
    return;
  }
  document.title = p.name + ' | Aaranya Crafts';
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = p.summary || p.name;
  const images = (p.images && p.images.length) ? p.images : ['/images/jar-terrarium.jpg'];
  const opts = (p.options || []).filter(o => o && o.label);
  const pi = priceInfo(p);
  root.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> &nbsp;/&nbsp; <a href="/shop.html">Shop</a> &nbsp;/&nbsp; <a href="/shop.html?category=${esc(p.category)}">${esc(catName(p.category))}</a></nav>
    <div class="pdp">
      <div class="pdp-gallery">
        <div class="gallery-main"><img id="main-img" src="${esc(images[0])}" alt="${esc(p.name)}"></div>
        ${images.length > 1 ? `<div class="thumbs">${images.map((src, i) => `<button type="button" data-src="${esc(src)}" aria-current="${i === 0}" aria-label="Show photo ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join('')}</div>` : ''}
      </div>
      <div>
        ${p.code ? `<div class="code">${esc(catName(p.category))} · Code ${esc(p.code)}</div>` : `<div class="code">${esc(catName(p.category))}</div>`}
        <h1>${esc(p.name)}</h1>
        <p class="big-price" id="price">${esc(opts.length ? inr(opts[0].price) : pi.text)}</p>
        <div class="price-note">${p.price_on_request ? 'Message us for the current price.' : 'Price per piece · shipping confirmed on WhatsApp'}</div>
        <p class="summary">${esc(p.summary || '')}</p>
        ${opts.length ? `<div class="opt-label">Choose an option</div><div class="options" role="radiogroup" aria-label="Choose an option">${opts.map((o, i) => `<label class="opt"><span><input type="radio" name="opt" value="${i}" ${i === 0 ? 'checked' : ''}>${esc(o.label)}</span><strong>${inr(o.price)}</strong></label>`).join('')}</div>` : '<div style="height:26px"></div>'}
        <div class="buy-row">
          <div class="qty"><button type="button" data-q="-1" aria-label="Fewer">−</button><input id="qty" type="number" min="1" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" data-q="1" aria-label="More">+</button></div>
          <a id="order" class="btn btn-wa" target="_blank" rel="noopener">${WA_ICON}Order on WhatsApp</a>
        </div>
        <p class="muted" style="font-size:.86rem;margin-top:12px">Opens WhatsApp with this product and price filled in. Ordering 10 or more? <a href="${waUrl('Hi Aaranya Crafts, I have a bulk / corporate enquiry for ' + p.name + '. Quantity: ')}" target="_blank" rel="noopener">Send a bulk enquiry</a>.</p>
        <div class="assure">
          <div><strong>Handmade</strong>In Gandhinagar, each piece unique</div>
          <div><strong>All-India delivery</strong>Packed safe in a double box</div>
          <div><strong>Easy ordering</strong>Pay by UPI after we confirm</div>
        </div>
        <div class="acc">
          <details open><summary>Description</summary><div class="acc-body"><p>${esc(p.description || p.summary || '')}</p>${p.size ? `<p><strong style="color:var(--ink)">Size:</strong> ${esc(p.size)}</p>` : ''}${p.customisable ? `<p>Can be customised: size, theme, plants or your brand name. <a href="${waUrl('Hi Aaranya Crafts, I would like a customised version of ' + p.name + '.')}" target="_blank" rel="noopener">Ask about customising</a>.</p>` : ''}</div></details>
          ${(p.details && p.details.length) ? `<details><summary>What's included</summary><div class="acc-body"><ul class="details">${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div></details>` : ''}
          <details><summary>How ordering works</summary><div class="acc-body">${esc(SETTINGS.order_note || '')}</div></details>
          <details><summary>Delivery</summary><div class="acc-body">${esc(SETTINGS.delivery_note || '')} <a href="/shipping.html">Shipping policy</a></div></details>
          <details><summary>Care</summary><div class="acc-body">Keep in bright, indirect light, away from direct sun. See the <a href="/care.html">care guide</a> for details.</div></details>
        </div>
      </div>
    </div>
    <section class="section-sm" style="padding-top:0"><div class="head-row"><h2>You may also <em>like</em></h2><a class="link-arrow" href="/shop.html?category=${esc(p.category)}">See all ${esc(catName(p.category).toLowerCase())}</a></div><div class="grid" id="related"></div></section>`;

  const main = document.getElementById('main-img');
  root.querySelectorAll('.thumbs button').forEach(b => b.addEventListener('click', () => {
    main.src = b.dataset.src; root.querySelectorAll('.thumbs button').forEach(x => x.setAttribute('aria-current', x === b));
  }));
  const order = document.getElementById('order'), priceEl = document.getElementById('price'), qty = document.getElementById('qty');
  function update() {
    const sel = root.querySelector('input[name="opt"]:checked');
    const opt = sel ? opts[+sel.value] : null;
    if (opt) priceEl.textContent = inr(opt.price);
    order.href = waUrl(orderMessage(p, opt, Math.max(1, parseInt(qty.value) || 1)));
  }
  root.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { qty.value = Math.max(1, (parseInt(qty.value) || 1) + +b.dataset.q); update(); }));
  root.addEventListener('change', update); qty.addEventListener('input', update); update();

  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  document.getElementById('related').innerHTML = related.map(productCard).join('');

  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description || p.summary, image: images.map(i => location.origin + i), sku: p.code || p.id, brand: { '@type': 'Brand', name: 'Aaranya Crafts' } };
  if (pi.min) ld.offers = { '@type': 'Offer', priceCurrency: 'INR', price: pi.min, availability: 'https://schema.org/InStock', url: location.href };
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
}

/* ---------- Enquiry forms (services, contact) → WhatsApp or email ---------- */
function initForms() {
  document.querySelectorAll('form[data-enquiry]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const lines = ['Hi Aaranya Crafts, ' + form.dataset.enquiry];
      let via = 'whatsapp';
      new FormData(form).forEach((v, k) => { if (k === '__via') { via = v; return; } if (String(v).trim()) lines.push(k + ': ' + String(v).trim()); });
      const text = lines.join('\n');
      if (via === 'email') location.href = 'mailto:' + SETTINGS.email + '?subject=' + encodeURIComponent('Enquiry: ' + form.dataset.enquiry) + '&body=' + encodeURIComponent(text);
      else window.open(waUrl(text), '_blank', 'noopener');
    });
  });
}

(async function start() {
  await loadSettings();
  renderChrome();
  initForms();
  const page = document.body.dataset.page;
  try {
    if (page === 'home') await initHome();
    if (page === 'shop') await initShop();
    if (page === 'product') await initProduct();
  } catch (e) {
    console.error(e);
    const t = document.getElementById('grid') || document.getElementById('bestsellers') || document.getElementById('product');
    if (t) t.innerHTML = '<div class="empty" style="grid-column:1/-1">Products could not load. Please refresh, or message us on WhatsApp.</div>';
  }
  requestAnimationFrame(observeReveal);
})();
