/* ================================================================
   PAWCO — script.js
   Cart, Shop filters, Forms, Scroll animations, Navbar
   ================================================================ */

'use strict';

// ────────────────────────────────────────────────────────────────
// PRODUCTS DATA
// ────────────────────────────────────────────────────────────────
const PRODUCTS = [
  // KED MAMALARı
  { id:1,  name:'Premium Somonlu Kedi Maması',  type:'cat', category:'food',      price:185, oldPrice:220,  img:'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:2,  name:'Organik Tahılsız Kedi Maması', type:'cat', category:'food',      price:240, oldPrice:null, img:'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&q=80&auto=format&fit=crop', badge:'Yeni' },
  { id:3,  name:'Yaşlı Kediler Özel Mama',      type:'cat', category:'food',      price:165, oldPrice:null, img:'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:4,  name:'Kedi Ödül Bisküvisi',           type:'cat', category:'food',      price:75,  oldPrice:null, img:'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=400&q=80&auto=format&fit=crop', badge:null },
  // KÖPEK MAMALARı
  { id:5,  name:'Büyük Irk Köpek Maması',       type:'dog', category:'food',      price:290, oldPrice:350,  img:'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:6,  name:'Yavru Köpek Tavuklu Mama',     type:'dog', category:'food',      price:195, oldPrice:null, img:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80&auto=format&fit=crop', badge:'Yeni' },
  { id:7,  name:'Glutensiz Köpek Maması',       type:'dog', category:'food',      price:310, oldPrice:null, img:'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&q=80&auto=format&fit=crop', badge:null },
  // KED OYUNCAKLARI
  { id:8,  name:'Tüylü Fare Oyuncak Seti',      type:'cat', category:'toy',       price:89,  oldPrice:null, img:'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:9,  name:'Lazer Işıklı Kalem',           type:'cat', category:'toy',       price:125, oldPrice:160,  img:'https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:10, name:'Akıllı Otomatik Top',          type:'cat', category:'toy',       price:380, oldPrice:null, img:'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&q=80&auto=format&fit=crop', badge:'Yeni' },
  // KÖPEK OYUNCAKLARI
  { id:11, name:'Köpek Kemik Sakızlık',         type:'dog', category:'toy',       price:99,  oldPrice:null, img:'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:12, name:'Köpek Çekme İpi',              type:'dog', category:'toy',       price:75,  oldPrice:null, img:'https://images.unsplash.com/photo-1601758177266-bc599de87707?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:13, name:'Sesli Peluş Oyuncak',          type:'dog', category:'toy',       price:145, oldPrice:180,  img:'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  // KED AKSESUARLARı
  { id:14, name:'Taşıma Çantası Boho',          type:'cat', category:'accessory', price:420, oldPrice:null, img:'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:15, name:'Kedi Tırmalama Tahtası',       type:'cat', category:'accessory', price:255, oldPrice:300,  img:'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:16, name:'Lüks Kedi Yatağı',             type:'cat', category:'accessory', price:580, oldPrice:null, img:'https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?w=400&q=80&auto=format&fit=crop', badge:'Yeni' },
  { id:17, name:'Kapaklı Kum Sandığı',          type:'cat', category:'accessory', price:395, oldPrice:null, img:'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=400&q=80&auto=format&fit=crop', badge:null },
  // KÖPEK AKSESUARLARı
  { id:18, name:'Deri Köpek Tasması',           type:'dog', category:'accessory', price:175, oldPrice:null, img:'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80&auto=format&fit=crop', badge:null },
  { id:19, name:'Köpek Göğüs Tasması',          type:'dog', category:'accessory', price:290, oldPrice:340,  img:'https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:20, name:'Otomatik Gezdirme Kayışı',     type:'dog', category:'accessory', price:465, oldPrice:null, img:'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&q=80&auto=format&fit=crop', badge:'Yeni' },
  { id:21, name:'Ortopedik Köpek Yatağı',       type:'dog', category:'accessory', price:720, oldPrice:850,  img:'https://images.unsplash.com/photo-1534361960057-19f4434a5d37?w=400&q=80&auto=format&fit=crop', badge:'İndirim' },
  { id:22, name:'Taşınabilir Su Matarası',      type:'dog', category:'accessory', price:130, oldPrice:null, img:'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&q=80&auto=format&fit=crop', badge:null },
];

// ────────────────────────────────────────────────────────────────
// CART STORE
// ────────────────────────────────────────────────────────────────
const CartStore = {
  KEY: 'pawco_cart_v2',
  get() {
    try { return JSON.parse(localStorage.getItem(this.KEY) || '[]'); }
    catch { return []; }
  },
  set(items) { localStorage.setItem(this.KEY, JSON.stringify(items)); },
  add(product) {
    const items = this.get();
    const idx = items.findIndex(i => i.id === product.id);
    if (idx > -1) items[idx].qty++;
    else items.push({ ...product, qty: 1 });
    this.set(items);
    this.updateBadge();
    showToast(`"${product.name}" sepete eklendi 🐾`);
  },
  remove(id) {
    this.set(this.get().filter(i => i.id !== id));
    this.updateBadge();
  },
  updateQty(id, delta) {
    const items = this.get();
    const idx = items.findIndex(i => i.id === id);
    if (idx < 0) return;
    items[idx].qty += delta;
    if (items[idx].qty <= 0) { items.splice(idx, 1); }
    this.set(items);
    this.updateBadge();
  },
  total() { return this.get().reduce((s, i) => s + i.price * i.qty, 0); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const c = this.count();
    badges.forEach(b => { b.textContent = c; b.style.display = c > 0 ? '' : 'none'; });
  },
};

// ────────────────────────────────────────────────────────────────
// TOAST
// ────────────────────────────────────────────────────────────────
function showToast(msg) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2800);
}

// ────────────────────────────────────────────────────────────────
// MODAL
// ────────────────────────────────────────────────────────────────
function showModal(iconEmoji, title, message) {
  let backdrop = document.getElementById('pawco-modal');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'pawco-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal-box">
        <div class="modal-icon" id="modal-icon"></div>
        <h3 id="modal-title"></h3>
        <p id="modal-msg"></p>
        <button class="btn btn-primary btn-full" id="modal-close">Tamam</button>
      </div>`;
    document.body.appendChild(backdrop);
    backdrop.querySelector('#modal-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  }
  backdrop.querySelector('#modal-icon').textContent = iconEmoji;
  backdrop.querySelector('#modal-title').textContent = title;
  backdrop.querySelector('#modal-msg').textContent = message;
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const backdrop = document.getElementById('pawco-modal');
  if (backdrop) { backdrop.classList.remove('open'); document.body.style.overflow = ''; }
}

// ────────────────────────────────────────────────────────────────
// PRODUCT CARD RENDERER
// ────────────────────────────────────────────────────────────────
const TYPE_LABEL = { cat: 'Kedi', dog: 'Köpek' };
const CAT_LABEL  = { food: 'Mama', toy: 'Oyuncak', accessory: 'Aksesuar' };

function renderProductCard(p) {
  const badgeHTML = p.badge ? `<span class="product-badge${p.badge==='Yeni'?' new':''}">${p.badge}</span>` : '';
  const oldHTML   = p.oldPrice ? `<span class="product-price-old">${p.oldPrice}₺</span>` : '';
  const div = document.createElement('div');
  div.className = 'product-card reveal';
  div.dataset.type = p.type;
  div.dataset.category = p.category;
  div.dataset.price = p.price;
  div.dataset.id = p.id;
  div.innerHTML = `
    <div class="product-img-wrap">
      ${badgeHTML}
      <img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;transition:transform .4s ease" loading="lazy" />
    </div>
    <div class="product-body">
      <div class="product-meta">${TYPE_LABEL[p.type]} · ${CAT_LABEL[p.category]}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-footer">
        <div><span class="product-price">${p.price}₺</span>${oldHTML}</div>
        <button class="add-cart-btn" aria-label="${p.name} sepete ekle" data-id="${p.id}">
          <i class="fas fa-plus"></i>
        </button>
      </div>
    </div>`;
  div.querySelector('.add-cart-btn').addEventListener('click', () => CartStore.add(p));
  return div;
}

// ────────────────────────────────────────────────────────────────
// NAVBAR
// ────────────────────────────────────────────────────────────────
function initNavbar() {
  const navbar   = document.querySelector('.navbar');
  const ham      = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  ham?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
  });

  // Close on link click (mobile)
  navLinks?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      ham?.classList.remove('open');
    });
  });

  // Active link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  CartStore.updateBadge();
}

// ────────────────────────────────────────────────────────────────
// SCROLL REVEAL
// ────────────────────────────────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = +e.target.dataset.delay || 0;
        setTimeout(() => e.target.classList.add('visible'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
  els.forEach(el => obs.observe(el));
}

// ────────────────────────────────────────────────────────────────
// SMOOTH SCROLL
// ────────────────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = document.querySelector('.navbar')?.offsetHeight || 70;
      window.scrollTo({ top: target.offsetTop - offset - 12, behavior: 'smooth' });
    });
  });
}

// ────────────────────────────────────────────────────────────────
// FORM VALIDATION
// ────────────────────────────────────────────────────────────────
const Validators = {
  required: v => v.trim().length > 0,
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  phone:    v => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()),
  minLen:  (v, n) => v.trim().length >= n,
};

function validateField(input) {
  const rules = input.dataset.validate?.split('|') || [];
  const label = input.dataset.label || input.name || 'Alan';
  let msg = '';
  for (const rule of rules) {
    const [name, arg] = rule.split(':');
    if (name === 'required' && !Validators.required(input.value)) { msg = `${label} zorunludur.`; break; }
    if (name === 'email'    && input.value && !Validators.email(input.value))  { msg = 'Geçerli e-posta girin.'; break; }
    if (name === 'phone'    && input.value && !Validators.phone(input.value))  { msg = 'Geçerli telefon girin.'; break; }
    if (name === 'minLen'   && !Validators.minLen(input.value, +arg))          { msg = `En az ${arg} karakter.`; break; }
  }
  const errEl = input.closest('.form-group')?.querySelector('.form-error');
  input.classList.toggle('error', !!msg);
  if (errEl) { errEl.textContent = msg; errEl.classList.toggle('visible', !!msg); }
  return !msg;
}

function validateForm(form) {
  const fields = form.querySelectorAll('[data-validate]');
  let valid = true;
  fields.forEach(f => { if (!validateField(f)) valid = false; });
  if (!valid) {
    const first = form.querySelector('.error');
    first?.focus();
    showToast('Lütfen tüm alanları doğru doldurun.');
  }
  return valid;
}

function initFormValidation(formId, onSuccess) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll('[data-validate]').forEach(f => {
    f.addEventListener('blur', () => validateField(f));
    f.addEventListener('input', () => { if (f.classList.contains('error')) validateField(f); });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validateForm(form)) {
      form.reset();
      onSuccess();
    }
  });
}

// ────────────────────────────────────────────────────────────────
// INDEX PAGE
// ────────────────────────────────────────────────────────────────
function initIndexPage() {
  // Featured tabs + grid
  const tabBtns  = document.querySelectorAll('.featured-tab');
  const featGrid = document.getElementById('featured-grid');
  if (featGrid) {
    const renderFeatured = (filter) => {
      featGrid.innerHTML = '';
      const list = filter === 'all'
        ? PRODUCTS.filter(p => p.badge).slice(0, 8)
        : PRODUCTS.filter(p => p.type === filter).slice(0, 8);
      list.forEach((p, i) => {
        const card = renderProductCard(p);
        card.style.transitionDelay = `${i * 50}ms`;
        featGrid.appendChild(card);
      });
      initScrollReveal();
    };
    renderFeatured('all');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderFeatured(btn.dataset.filter);
      });
    });
  }
}

// ────────────────────────────────────────────────────────────────
// SHOP PAGE
// ────────────────────────────────────────────────────────────────
function initShopPage() {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  let activeType = 'all', activeCat = 'all';
  let minP = 0, maxP = 1000;

  const render = () => {
    const filtered = PRODUCTS.filter(p => {
      const tOk = activeType === 'all' || p.type === activeType;
      const cOk = activeCat  === 'all' || p.category === activeCat;
      const pOk = p.price >= minP && p.price <= maxP;
      return tOk && cOk && pOk;
    });

    const sort = document.getElementById('shop-sort')?.value || 'default';
    if (sort === 'price-asc')  filtered.sort((a,b) => a.price - b.price);
    if (sort === 'price-desc') filtered.sort((a,b) => b.price - a.price);
    if (sort === 'name')       filtered.sort((a,b) => a.name.localeCompare(b.name));

    grid.innerHTML = '';
    if (!filtered.length) {
      grid.innerHTML = `<div class="no-products"><i class="fas fa-search"></i><p>Ürün bulunamadı.</p></div>`;
      return;
    }
    const count = document.getElementById('shop-count');
    if (count) count.textContent = `${filtered.length} ürün listeleniyor`;
    filtered.forEach((p, i) => {
      const card = renderProductCard(p);
      card.style.transitionDelay = `${i * 40}ms`;
      grid.appendChild(card);
    });
    initScrollReveal();
  };

  // Type chips
  document.querySelectorAll('[data-filter-type]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter-type]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.dataset.filterType;
      render();
    });
  });
  // Category chips
  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.filterCat;
      render();
    });
  });
  // Price
  const priceMin = document.getElementById('price-min');
  const priceMax = document.getElementById('price-max');
  const priceLabel = document.getElementById('price-label');
  const priceMinIn = document.getElementById('price-min-input');
  const priceMaxIn = document.getElementById('price-max-input');
  const updatePrice = () => {
    minP = parseInt(priceMin?.value || 0);
    maxP = parseInt(priceMax?.value || 1000);
    if (priceLabel) priceLabel.textContent = `${minP}₺ – ${maxP}₺`;
    if (priceMinIn) priceMinIn.value = minP;
    if (priceMaxIn) priceMaxIn.value = maxP;
    render();
  };
  priceMin?.addEventListener('input', updatePrice);
  priceMax?.addEventListener('input', updatePrice);

  // Sort
  document.getElementById('shop-sort')?.addEventListener('change', render);

  render();
}

// ────────────────────────────────────────────────────────────────
// CART PAGE
// ────────────────────────────────────────────────────────────────
function initCartPage() {
  const container = document.getElementById('cart-container');
  const emptyState = document.getElementById('cart-empty');
  const summaryWrap = document.getElementById('cart-summary-wrap');
  if (!container) return;

  const render = () => {
    const items = CartStore.get();
    container.innerHTML = '';

    if (!items.length) {
      emptyState?.classList.remove('hidden');
      summaryWrap?.classList.add('hidden');
      return;
    }
    emptyState?.classList.add('hidden');
    summaryWrap?.classList.remove('hidden');

    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div class="cart-item-info">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-cat">${TYPE_LABEL[item.type]} · ${CAT_LABEL[item.category]}</div>
          </div>
        </div>
        <div class="cart-price cart-item-price-col">${item.price}₺</div>
        <div class="cart-qty">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">–</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
        </div>
        <div class="cart-subtotal cart-item-sub-col">${(item.price * item.qty).toLocaleString('tr-TR')}₺</div>
        <button class="remove-btn" data-id="${item.id}" aria-label="Ürünü kaldır">
          <i class="fas fa-trash-alt"></i>
        </button>`;
      row.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          CartStore.updateQty(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
          render();
        });
      });
      row.querySelector('.remove-btn').addEventListener('click', () => {
        CartStore.remove(parseInt(row.querySelector('.remove-btn').dataset.id));
        render();
      });
      container.appendChild(row);
    });

    // Update summary
    const subtotal = CartStore.total();
    const shipping = subtotal > 150 ? 0 : 29.90;
    const total = subtotal + shipping;
    el('summary-subtotal', `${subtotal.toLocaleString('tr-TR')}₺`);
    el('summary-shipping', shipping === 0 ? 'Ücretsiz' : `${shipping.toFixed(2)}₺`);
    el('summary-total',    `${total.toLocaleString('tr-TR')}₺`);
  };

  render();

  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (CartStore.count() > 0) location.href = 'checkout.html';
  });

  document.getElementById('apply-coupon')?.addEventListener('click', () => {
    const val = document.getElementById('coupon-input')?.value.trim();
    if (val === 'PAWCO10') showToast('Kupon uygulandı! %10 indirim 🎉');
    else showToast('Geçersiz kupon kodu.');
  });
}

function el(id, text) {
  const e = document.getElementById(id);
  if (e) e.textContent = text;
}

// ────────────────────────────────────────────────────────────────
// CHECKOUT PAGE
// ────────────────────────────────────────────────────────────────
function initCheckoutPage() {
  // Render order summary
  const orderList = document.getElementById('order-items');
  if (orderList) {
    const items = CartStore.get();
    if (!items.length) { location.href = 'cart.html'; return; }
    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'order-item';
      div.innerHTML = `
        <div class="order-item-emoji">${item.emoji}</div>
        <div class="order-item-name">${item.name} <span class="text-muted">x${item.qty}</span></div>
        <div class="order-item-price">${(item.price * item.qty).toLocaleString('tr-TR')}₺</div>`;
      orderList.appendChild(div);
    });
    const subtotal = CartStore.total();
    const shipping = subtotal > 150 ? 0 : 29.90;
    el('co-subtotal', `${subtotal.toLocaleString('tr-TR')}₺`);
    el('co-shipping', shipping === 0 ? 'Ücretsiz' : `${shipping.toFixed(2)}₺`);
    el('co-total', `${(subtotal + shipping).toLocaleString('tr-TR')}₺`);
  }

  // Payment option selection
  document.querySelectorAll('.payment-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input[type=radio]').checked = true;
    });
  });

  // Form submit
  initFormValidation('checkout-form', () => {
    localStorage.removeItem('pawco_cart_v2');
    CartStore.updateBadge();
    showModal('🎉', 'Siparişiniz Alındı!', 'Teşekkürler! Siparişiniz onaylandı. Kısa sürede kargoya verilecektir.');
    document.getElementById('pawco-modal')?.querySelector('#modal-close')?.addEventListener('click', () => {
      location.href = 'index.html';
    }, { once: true });
  });
}

// ────────────────────────────────────────────────────────────────
// APPOINTMENT PAGE
// ────────────────────────────────────────────────────────────────
function initAppointmentPage() {
  initFormValidation('appt-form', () => {
    showModal('📅', 'Randevunuz Alındı!', 'Randevu talebinizi aldık. En kısa sürede sizi arayarak onaylayacağız.');
  });
}

// ────────────────────────────────────────────────────────────────
// CONTACT PAGE
// ────────────────────────────────────────────────────────────────
function initContactPage() {
  initFormValidation('contact-form', () => {
    showModal('✉️', 'Mesajınız İletildi!', 'Ekibimiz en kısa sürede size geri dönecektir. Teşekkürler!');
  });
}

// ────────────────────────────────────────────────────────────────
// NEWSLETTER
// ────────────────────────────────────────────────────────────────
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (!input?.value || !Validators.email(input.value)) {
        showToast('Geçerli bir e-posta adresi girin.');
        return;
      }
      form.reset();
      showToast('Bültene başarıyla abone oldunuz! 🎉');
    });
  });
}

// ────────────────────────────────────────────────────────────────
// THREE.JS HERO PARTICLES
// ────────────────────────────────────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.z = 5;

  // Particles
  const count = 180;
  const geo   = new THREE.BufferGeometry();
  const pos   = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) pos[i] = (Math.random() - .5) * 12;
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: 0xFB6C13, size: .045, transparent: true, opacity: .6 });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let raf;
  const tick = () => {
    raf = requestAnimationFrame(tick);
    points.rotation.y += .0008;
    points.rotation.x += .0004;
    renderer.render(scene, camera);
  };
  tick();

  const onResize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', onResize, { passive: true });
}

// ────────────────────────────────────────────────────────────────
// PAGE ROUTER
// ────────────────────────────────────────────────────────────────
const PAGE_INIT = {
  'index.html':       () => { initIndexPage(); initHeroCanvas(); },
  'shop.html':        initShopPage,
  'cart.html':        initCartPage,
  'checkout.html':    initCheckoutPage,
  'appointment.html': initAppointmentPage,
  'contact.html':     initContactPage,
  '':                 () => { initIndexPage(); initHeroCanvas(); },
};

// ────────────────────────────────────────────────────────────────
// BOOT
// ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSmoothScroll();
  initScrollReveal();
  initNewsletter();

  const page = location.pathname.split('/').pop();
  const fn = PAGE_INIT[page];
  if (fn) fn();
});

// ESC closes modal
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
