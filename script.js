const coffees = [
  { id:1, name:"Espresso", desc:"Pure, intense, velvety. The soul of Italian coffee in a single shot.", price:3.50, rating:4.9, img:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&h=400&fit=crop", origin:"Ethiopia Yirgacheffe", roast:"Dark", notes:"Dark chocolate, caramel", brew:"9-bar pressure, 25s", tip:"Drink immediately — espresso fades fast.", mood:["focused","energized"], weather:["cold","mild"], sweet:["none"], milk:["none"] },
  { id:2, name:"Cappuccino", desc:"Silky microfoam, rich espresso, and warm milk in perfect thirds.", price:4.80, rating:4.8, img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=400&fit=crop", origin:"Colombia Huila", roast:"Medium-Dark", notes:"Hazelnut, toffee, milk chocolate", brew:"Double shot, 150ml steamed milk", tip:"The foam should be thick enough to hold a sugar cube for 4 seconds.", mood:["relaxed","social"], weather:["cold","rainy"], sweet:["light","medium"], milk:["full","oat"] },
  { id:3, name:"Café Latte", desc:"Generous, creamy milk poured over a perfect double espresso.", price:5.20, rating:4.7, img:"https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&h=400&fit=crop", origin:"Guatemala Antigua", roast:"Medium", notes:"Caramel, vanilla, honey", brew:"Double shot, 240ml steamed milk", tip:"Use whole milk for the richest microfoam texture.", mood:["relaxed","social"], weather:["cold","rainy","mild"], sweet:["medium","sweet"], milk:["full","oat","almond"] },
  { id:4, name:"Americano", desc:"Espresso diluted with hot water to reveal hidden floral complexity.", price:3.80, rating:4.6, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyHKTFOF2wd1SNDDz0ezleb9ZJ4a5NNVtnE4CtOEHvOY0NJkU4gka72wydwJWmqR0nbVQBSQrL1_1R2ot8kPlTg8ffXwRO0btOvHvZL3eyHXbpqDY&s=10&ec=121691707", origin:"Brazil Cerrado", roast:"Dark", notes:"Walnut, dark chocolate, cedar", brew:"Double shot + 120ml hot water", tip:"Add water to cup first, then espresso — it preserves the crema.", mood:["focused","energized"], weather:["cold","mild"], sweet:["none","light"], milk:["none"] },
  { id:5, name:"Mocha", desc:"Rich espresso meets velvety chocolate — the ultimate indulgence.", price:5.60, rating:4.8, img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&h=400&fit=crop", origin:"Yemen Mocca", roast:"Medium-Dark", notes:"Cocoa, brown sugar, toasted almond", brew:"Double shot, chocolate, steamed milk", tip:"Use 70% dark chocolate — it balances sweetness without overpowering.", mood:["relaxed","social"], weather:["cold","rainy"], sweet:["sweet","medium"], milk:["full","oat"] },
  { id:6, name:"Cold Brew", desc:"18-hour slow-steeped for extraordinary smoothness and natural sweetness.", price:5.00, rating:4.7, img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=400&fit=crop", origin:"Kenya AA", roast:"Light-Medium", notes:"Blackcurrant, jasmine, peach", brew:"18hr cold steep, 1:8 ratio", tip:"Steep at exactly 4°C for the cleanest extraction.", mood:["energized","focused"], weather:["hot","mild"], sweet:["none","light"], milk:["none","oat","almond"] },
  { id:7, name:"Flat White", desc:"A smaller, stronger version of the latte with a silkier microfoam.", price:4.60, rating:4.8, img:"https://static.toiimg.com/photo/86699095.cms", origin:"Rwanda Bourbon", roast:"Medium", notes:"Red berries, citrus, brown sugar", brew:"Ristretto shot, 120ml steamed milk", tip:"Use a ristretto for a sweeter, more concentrated base.", mood:["focused","social"], weather:["cold","mild"], sweet:["light","medium"], milk:["full"] },
  { id:8, name:"Macchiato", desc:"Espresso 'stained' with just a touch of creamy steamed milk.", price:4.20, rating:4.7, img:"https://t3.ftcdn.net/jpg/01/28/35/06/360_F_128350655_6EI2jVI2tx2saSSCp6VZKq23ev80MV5I.jpg", origin:"El Salvador Santa Ana", roast:"Medium-Dark", notes:"Dark plum, tobacco, cream", brew:"Double shot, 30ml steamed milk", tip:"The milk should be poured from height for a perfect marble effect.", mood:["energized","focused"], weather:["cold","mild"], sweet:["none","light"], milk:["full","oat"] },
];

const menuItems = [
  { cat:"hot", name:"Ethiopian Pour-Over", desc:"Single-origin hand-poured perfection", price:5.50 },
  { cat:"hot", name:"Turkish Coffee", desc:"Cardamom-spiced, intensely rich tradition", price:4.20 },
  { cat:"hot", name:"Cortado", desc:"Equal parts espresso and warm milk", price:4.40 },
  { cat:"hot", name:"Vienna Coffee", desc:"Espresso crowned with whipped cream", price:5.00 },
  { cat:"cold", name:"Nitro Cold Brew", desc:"Nitrogen-infused, creamy cascade", price:5.80 },
  { cat:"cold", name:"Iced Caramel Latte", desc:"Espresso, milk, house caramel on ice", price:5.40 },
  { cat:"cold", name:"Shakerato", desc:"Espresso shaken with ice until frothy", price:5.00 },
  { cat:"cold", name:"Cold Matcha Latte", desc:"Ceremonial grade matcha, oat milk, ice", price:5.60 },
  { cat:"dessert", name:"Tiramisu", desc:"Classic Italian espresso-soaked layers", price:7.50 },
  { cat:"dessert", name:"Panna Cotta", desc:"Vanilla cream with coffee caramel", price:6.80 },
  { cat:"dessert", name:"Cannoli", desc:"Ricotta-filled pastry shells, pistachio", price:5.50 },
  { cat:"dessert", name:"Affogato", desc:"Vanilla gelato drowned in espresso", price:6.00 },
  { cat:"snack", name:"Almond Croissant", desc:"Butter-laminated, almond cream filled", price:4.50 },
  { cat:"snack", name:"Cheese Focaccia", desc:"Rosemary, sea salt, aged parmesan", price:5.00 },
  { cat:"snack", name:"Avocado Toast", desc:"Sourdough, smashed avo, chili flakes", price:8.50 },
  { cat:"snack", name:"Overnight Oats", desc:"Chia, seasonal fruit, honey, granola", price:7.00 },
  { cat:"signature", name:"Veloura Signature Blend", desc:"House espresso, vanilla, salted caramel", price:6.50 },
  { cat:"signature", name:"Golden Turmeric Latte", desc:"Oat milk, turmeric, ginger, honey", price:5.80 },
  { cat:"signature", name:"Midnight Black", desc:"Activated charcoal latte, coconut milk", price:6.20 },
  { cat:"signature", name:"Rose Cardamom Cortado", desc:"Rose water, cardamom, single-origin", price:5.90 },
];

const gallery = [
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=600&fit=crop",
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=500&fit=crop",
];

const testimonials = [
  { text:"Veloura has ruined every other café for me. The espresso here is the finest I've had outside of Naples — and I say that having lived there for three years.", name:"Chiara Ferretti", role:"Food Critic, La Repubblica", stars:5 },
  { text:"The attention to detail in every cup is extraordinary. I can taste the difference between their Ethiopian and Colombian blends — that level of transparency and quality is rare.", name:"James Whitmore", role:"Coffee Consultant, London", stars:5 },
  { text:"Came for one espresso, stayed for two hours. The atmosphere is cinema. The flat white is art. The cannoli — divine. Veloura is a lifestyle.", name:"Sofia Andrade", role:"Interior Designer, Milan", stars:5 },
  { text:"I bring every client here. The experience — from the aroma as you walk in to the perfect latte art — communicates quality better than any presentation deck.", name:"Marcus Reinholt", role:"Creative Director", stars:5 },
];

const offers = [
  { badge:"Morning Ritual", title:"Dawn Espresso Set", desc:"Double espresso + freshly baked almond croissant every morning before 9am.", discount:"$8.50", was:"$12.00" },
  { badge:"Weekend Special", title:"Brunch for Two", desc:"Two signature drinks, two pastries, and a shared affogato. Perfect for slow Sundays.", discount:"$18.00", was:"$26.00" },
  { badge:"Loyalty", title:"Tenth Cup Free", desc:"Join the Veloura Circle. Every tenth drink is on us — forever. No expiry.", discount:"Free", was:"" },
];

const recDB = {
  "relaxed-cold-light-full": { id:2, why:"A warm cappuccino is the perfect companion for a calm, cold-weather moment. The thick microfoam and medium roast bring gentle warmth and comfort." },
  "relaxed-rainy-sweet-full": { id:5, why:"Nothing matches a rainy afternoon like a rich mocha. Chocolate and espresso together create a cocoon of warmth and sweetness." },
  "energized-hot-none-none": { id:6, why:"Cold brew is your weapon on a hot day — smooth, potent, zero bitterness. 18 hours of slow extraction delivers sustained, clean energy." },
  "focused-cold-none-none": { id:1, why:"A pure espresso cuts through distraction. No milk, no sugar — just the concentrated clarity of a perfect 25-second extraction." },
  "focused-mild-light-full": { id:7, why:"The flat white's ristretto base and minimal milk makes it the professional's choice — intense focus without sensory overload." },
  "social-cold-medium-oat": { id:3, why:"A latte is the universal language of café culture. Smooth, welcoming, endlessly photogenic — perfect for good company." },
  "social-mild-sweet-oat": { id:5, why:"A mocha brings people together. Rich, sweet, and indulgent — it's a conversation starter in a cup." },
  "energized-cold-none-almond": { id:6, why:"Cold brew with almond milk is peak summer energy — light, smooth, powerful, and beautifully nutty." },
  "relaxed-mild-none-none": { id:4, why:"An americano lets the bean speak. The hot water opens up hidden floral notes, perfect for slow, reflective moments." },
  "focused-cold-none-almond": { id:8, why:"A macchiato cuts straight to the point — bold espresso with just a whisper of milk. Precision in a cup." },
};

const picks = { mood:null, weather:null, sweet:null, milk:null };
let cart = JSON.parse(localStorage.getItem('vlCart') || '[]');
let tIdx = 0;
let tTimer;

window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('gone'), 1900);
  renderCoffees();
  renderMenu('hot');
  renderGallery();
  renderTestimonials();
  renderOffers();
  updateCartUI();
  initParticles();
  revealObserver();
  startTestiSlider();
  animateStats();
});

window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 50);
});

document.getElementById('ham').addEventListener('click', () => {
  document.getElementById('mobNav').classList.toggle('open');
});
document.querySelectorAll('.mob-nav a').forEach(a => a.addEventListener('click', () => document.getElementById('mobNav').classList.remove('open')));

function renderCoffees() {
  document.getElementById('coffeeGrid').innerHTML = coffees.map(c => `
    <div class="c-card reveal" onclick="openModal(${c.id})">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="c-body">
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
        <div class="c-row">
          <div>
            <div class="c-price">$${c.price.toFixed(2)}</div>
            <div class="c-meta">⭐ ${c.rating} · ${c.roast}</div>
          </div>
          <button class="c-add" onclick="event.stopPropagation();addToCart(${c.id})">+ Add</button>
        </div>
      </div>
    </div>`).join('');
}

function renderMenu(cat) {
  const items = menuItems.filter(m => m.cat === cat);
  document.getElementById('menuGrid').innerHTML = items.map((m, i) => `
    <div class="menu-item reveal" style="animation-delay:${i * .05}s">
      <div class="mi-left">
        <h4>${m.name}</h4>
        <p>${m.desc}</p>
      </div>
      <div class="mi-right">
        <div class="mi-price">$${m.price.toFixed(2)}</div>
        <button class="mi-add" onclick="quickAdd('${m.name}',${m.price})">+</button>
      </div>
    </div>`).join('');
  revealObserver();
}

function filterMenu(cat, btn) {
  document.querySelectorAll('.m-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

function renderGallery() {
  document.getElementById('galleryGrid').innerHTML = gallery.map((src, i) => `
    <div class="g-item reveal">
      <img src="${src}" alt="Veloura ${i+1}" loading="lazy">
    </div>`).join('');
}

function renderTestimonials() {
  const inner = document.getElementById('testiInner');
  const dots = document.getElementById('testiDots');
  inner.innerHTML = testimonials.map(t => `
    <div class="t-card">
      <div class="t-stars">${'★'.repeat(t.stars)}</div>
      <div class="t-text">"${t.text}"</div>
      <div class="t-author">
        <div class="t-av">${t.name.split(' ').map(n=>n[0]).join('')}</div>
        <div class="t-author-info"><span>${t.name}</span><small>${t.role}</small></div>
      </div>
    </div>`).join('');
  dots.innerHTML = testimonials.map((_, i) => `<div class="t-dot ${i===0?'active':''}" onclick="goTesti(${i})"></div>`).join('');
}

function goTesti(i) {
  tIdx = i;
  document.getElementById('testiInner').style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.t-dot').forEach((d, j) => d.classList.toggle('active', i === j));
  clearInterval(tTimer);
  startTestiSlider();
}

function startTestiSlider() {
  tTimer = setInterval(() => goTesti((tIdx + 1) % testimonials.length), 5000);
}

function renderOffers() {
  document.getElementById('offersGrid').innerHTML = offers.map(o => `
    <div class="offer-card reveal">
      <div class="offer-badge">${o.badge}</div>
      <h3>${o.title}</h3>
      <p>${o.desc}</p>
      <div class="offer-discount">${o.discount} ${o.was ? `<span>was ${o.was}</span>` : ''}</div>
    </div>`).join('');
}

function addToCart(id) {
  const coffee = coffees.find(c => c.id === id);
  if (!coffee) return;
  const ex = cart.find(i => i.id === id);
  if (ex) { ex.qty++; } else { cart.push({ id, name:coffee.name, price:coffee.price, img:coffee.img, qty:1 }); }
  saveCart();
  updateCartUI();
  showToast(`${coffee.name} added ☕`);
}

function quickAdd(name, price) {
  const ex = cart.find(i => i.name === name);
  if (ex) { ex.qty++; } else { cart.push({ id: Date.now(), name, price, img:'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=100&h=100&fit=crop', qty:1 }); }
  saveCart();
  updateCartUI();
  showToast(`${name} added ☕`);
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartItemsEl = document.getElementById('cartItems');
  
  if (cartCountEl) cartCountEl.textContent = count;
  if (cartTotalEl) cartTotalEl.textContent = total.toFixed(2);
  
  if (cartItemsEl) {
    cartItemsEl.innerHTML = cart.length ? cart.map(i => `
      <div class="cart-item">
        <img src="${i.img}" alt="${i.name}">
        <div class="ci-info"><h4>${i.name}</h4><p>$${(i.price * i.qty).toFixed(2)}</p></div>
        <div class="ci-ctrl">
          <button onclick="changeQty(${i.id},'${i.name}',-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="changeQty(${i.id},'${i.name}',1)">+</button>
        </div>
      </div>`).join('') : '<div class="cart-empty">Your cart is empty.<br>Add a coffee to begin.</div>';
  }
}

function changeQty(id, name, d) {
  const item = cart.find(i => i.id === id || i.name === name);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(i => i !== item);
  saveCart();
  updateCartUI();
}

function saveCart() { localStorage.setItem('vlCart', JSON.stringify(cart)); }

function toggleCart() {
  document.getElementById('cartPanel').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('show');
}

function checkout() {
  cart = [];
  saveCart();
  updateCartUI();
  toggleCart();
  showToast('Order placed! See you soon ☕');
}

function pick(btn, key, val) {
  document.querySelectorAll(`#${key} .r-opt`).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  picks[key] = val;
}

function recommend() {
  const { mood, weather, sweet, milk } = picks;
  if (!mood || !weather || !sweet || !milk) { showToast('Please select all preferences first!'); return; }
  const key = `${mood}-${weather}-${sweet}-${milk}`;
  let match = recDB[key];
  if (!match) {
    const keys = Object.keys(recDB);
    const partial = keys.find(k => k.startsWith(mood));
    match = recDB[partial] || recDB[Object.keys(recDB)[0]];
  }
  const c = coffees.find(x => x.id === match.id) || coffees[0];
  document.getElementById('recResult').innerHTML = `
    <div class="rec-card">
      <img src="${c.img}" alt="${c.name}">
      <h3>${c.name}</h3>
      <div class="r-why">${match.why}</div>
      <div class="r-tags">
        <span class="rtag">⏱ ${c.roast}</span>
        <span class="rtag">📍 ${c.origin}</span>
        <span class="rtag">☕ ${c.notes}</span>
        <span class="rtag">$${c.price.toFixed(2)}</span>
      </div>
      <button class="btn-gold" onclick="addToCart(${c.id})">Add to Order ✦</button>
    </div>`;
}

function openModal(id) {
  const c = coffees.find(x => x.id === id);
  if (!c) return;
  document.getElementById('modalBox').innerHTML = `
    <img src="${c.img}" class="m-img" alt="${c.name}">
    <div class="m-body">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:.5rem">
        <h2>${c.name}</h2>
        <button class="m-close" onclick="closeModal()">✕</button>
      </div>
      <div class="m-tags">
        <span class="m-tag">⭐ ${c.rating}</span>
        <span class="m-tag">${c.roast} Roast</span>
        <span class="m-tag">${c.origin}</span>
      </div>
      <p style="font-size:.9rem;color:var(--muted);margin-bottom:1.25rem;line-height:1.7">${c.desc}</p>
      <div class="m-sect"><h4>Tasting Notes</h4><p style="font-size:.85rem;color:var(--muted)">${c.notes}</p></div>
      <div class="m-sect"><h4>Brewing Method</h4><p style="font-size:.85rem;color:var(--muted)">${c.brew}</p></div>
      <div class="m-tip">💡 Barista Tip: ${c.tip}</div>
      <div style="display:flex;gap:.75rem;align-items:center">
        <div style="font-family:var(--serif);font-size:1.8rem;color:var(--gold2)">$${c.price.toFixed(2)}</div>
        <button class="btn-gold" onclick="addToCart(${c.id});closeModal()">Add to Cart ✦</button>
      </div>
    </div>`;
  document.getElementById('modalOv').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modalOv') || e.target.classList.contains('m-close') || e.target.textContent === '✕') {
    document.getElementById('modalOv').classList.remove('open');
    document.body.style.overflow = '';
  }
}

function bookTable(e) {
  e.preventDefault();
  const n = document.getElementById('bName').value;
  showToast(`Reservation confirmed for ${n} ✦`);
  e.target.reset();
}

function subscribe(e) {
  e.preventDefault();
  showToast('Welcome to the Inner Circle ✦');
  e.target.reset();
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (t) {
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }
}

function animateStats() {
  const els = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      const dur = 2000;
      const step = target / (dur / 16);
      let cur = 0;
      const t = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.floor(cur).toLocaleString() + (el.dataset.target == 96 ? '%' : '+');
        if (cur >= target) clearInterval(t);
      }, 16);
      obs.unobserve(el);
    });
  }, { threshold: .5 });
  els.forEach(el => obs.observe(el));
}

function revealObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal:not(.on)').forEach(el => obs.observe(el));
}

function initParticles() {
  const c = document.getElementById('ptc');
  if (!c) return;
  const ctx = c.getContext('2d');
  let W = c.width = window.innerWidth, H = c.height = window.innerHeight;
  const pts = Array.from({ length: 55 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.8 + .4,
    dx: (Math.random() - .5) * .25, dy: (Math.random() - .5) * .25,
    a: Math.random() * .45 + .08
  }));
  window.addEventListener('resize', () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; });
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,151,59,${p.a})`;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  })();
}

document.addEventListener('DOMContentLoaded', () => revealObserver());