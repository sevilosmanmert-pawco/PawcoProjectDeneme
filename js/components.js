(function () {

  const topbarHTML = `
<div class="topbar">
  <div class="container">
    <div class="topbar-inner">
      <div class="topbar-left">
        <i class="fas fa-phone"></i>
        <span>+90 444 2 795</span>
      </div>
      <div class="topbar-social">
        <a href="https://wa.me/904442795" target="_blank" rel="noopener" class="topbar-icon wa" aria-label="WhatsApp">
          <i class="fab fa-whatsapp"></i>
        </a>
        <span class="topbar-sep">|</span>
        <a href="https://instagram.com/pawco.tr" target="_blank" rel="noopener" class="topbar-icon ig" aria-label="Instagram">
          <i class="fab fa-instagram"></i>
        </a>
     
      </div>
    </div>
  </div>
</div>`;

 //navbar 
  const navbarHTML = `
<nav class="navbar" role="navigation" aria-label="Ana Navigasyon">
  <div class="container">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo" aria-label="Pawco Ana Sayfa">
        <div class="nav-logo-icon" aria-hidden="true"><i class="fas fa-paw"></i></div>
        <span>Pawco</span>
      </a>
      <ul class="nav-links" id="nav-links" role="list">
        <li><a href="index.html"       class="nav-link">Ana Sayfa</a></li>
        <li><a href="shop.html"        class="nav-link">Mağaza</a></li>
        <li><a href="appointment.html" class="nav-link">Randevu</a></li>
        <li><a href="about.html"       class="nav-link">Hakkımızda</a></li>
        <li><a href="contact.html"     class="nav-link">İletişim</a></li>
        <li>
          <a href="cart.html" class="nav-link nav-cart" aria-label="Sepet">
            <i class="fas fa-shopping-bag"></i>
            Sepet
            <span class="cart-badge" aria-label="Sepet adedi">0</span>
          </a>
        </li>
        <li id="nav-auth-item"></li>
      </ul>
      <button class="hamburger" id="hamburger" aria-label="Menüyü aç/kapat" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</nav>`;

  // footer
  const footerHTML = `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-brand-logo">
          <div class="nav-logo-icon" aria-hidden="true"><i class="fas fa-paw"></i></div>
          <span>Pawco</span>
        </div>
        <p>Evcil dostlarınız için en kaliteli ürünler ve hizmetler. Tüylü ailenize özel bir alışveriş deneyimi.</p>
        <div class="footer-social">
          <a href="https://instagram.com/pawco.tr" target="_blank" rel="noopener" class="footer-social-btn" aria-label="Instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="https://wa.me/904442795" target="_blank" rel="noopener" class="footer-social-btn" aria-label="WhatsApp">
            <i class="fab fa-whatsapp"></i>
          </a>
          <a href="https://facebook.com/pawco.tr" target="_blank" rel="noopener" class="footer-social-btn" aria-label="Facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="https://twitter.com/pawco.tr" target="_blank" rel="noopener" class="footer-social-btn" aria-label="Twitter/X">
            <i class="fab fa-x-twitter"></i>
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Mağaza</h4>
        <ul>
          <li><a href="shop.html">Tüm Ürünler</a></li>
          <li><a href="shop.html?type=cat">Kedi Ürünleri</a></li>
          <li><a href="shop.html?type=dog">Köpek Ürünleri</a></li>
          <li><a href="shop.html?cat=food">Mamalar</a></li>
          <li><a href="shop.html?cat=toy">Oyuncaklar</a></li>
          <li><a href="shop.html?cat=accessory">Aksesuarlar</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Biz Kimiz</h4>
        <ul>
          <li><a href="about.html">Hakkımızda</a></li>
          <li><a href="appointment.html">Randevu Al</a></li>
          <li><a href="contact.html">İletişim</a></li>
          <li><a href="#">Gizlilik Politikası</a></li>
          <li><a href="#">Kullanım Koşulları</a></li>
          <li><a href="#">İade Politikası</a></li>
        </ul>
      </div>
      <div class="footer-col footer-newsletter">
        <h4>Bülten</h4>
        <p>Kampanya ve yeni ürünlerden haberdar olun.</p>
        <form class="newsletter-form" novalidate aria-label="Bülten kayıt formu">
          <div class="newsletter-row">
            <input type="email" class="newsletter-input" placeholder="E-posta adresiniz" aria-label="E-posta" required />
            <button type="submit" class="btn btn-primary btn-sm" aria-label="Abone ol">
              <i class="fas fa-paper-plane"></i>
            </button>
          </div>
        </form>
        <div style="margin-top:24px">
          <p style="font-size:.78rem;color:rgba(255,255,255,.35);margin-bottom:10px">İLETİŞİM</p>
          <p style="font-size:.83rem;color:rgba(255,255,255,.55)">
            <i class="fas fa-phone" style="margin-right:6px;color:var(--orange)"></i>+90 444 2 795<br>
            <i class="fas fa-envelope" style="margin-right:6px;color:var(--orange)"></i>info@pawco.com.tr<br>
            <i class="fas fa-map-marker-alt" style="margin-right:6px;color:var(--orange)"></i>Kartal , İstanbul
          </p>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2024 Pawco. Tüm hakları saklıdır. Sevgiyle yapıldı 🐾</p>
      <div class="footer-bottom-links">
        <a href="#">Gizlilik</a>
        <a href="#">Koşullar</a>
        <a href="#">Çerezler</a>
      </div>
    </div>
  </div>
</footer>`;

  // Inject
  function inject(selector, html, position = 'beforebegin') {
    const el = document.querySelector(selector);
    if (el) el.insertAdjacentHTML(position, html);
  }

  const mainEl = document.querySelector('main');
  if (mainEl) {
    mainEl.insertAdjacentHTML('beforebegin', topbarHTML + navbarHTML);
    mainEl.insertAdjacentHTML('afterend', footerHTML);
  }

  // Session-aware nav
  const authItem = document.getElementById('nav-auth-item');
  if (authItem) {
    try {
      const session = JSON.parse(localStorage.getItem('pawco_session') || 'null');
      if (session) {
        const first = session.name.split(' ')[0];
        authItem.innerHTML = `
          <div style="position:relative">
            <button id="user-dd-btn" style="display:flex;align-items:center;gap:8px;background:var(--gray-100);border:none;border-radius:99px;padding:5px 14px 5px 6px;cursor:pointer;font-family:inherit;font-size:.88rem;font-weight:600;color:var(--gray-900)">
              <span style="width:28px;height:28px;border-radius:50%;background:var(--orange);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;flex-shrink:0">${first[0].toUpperCase()}</span>
              ${first}
              <i class="fas fa-chevron-down" style="font-size:.6rem;color:var(--gray-400)"></i>
            </button>
            <div id="user-dd" style="display:none;position:absolute;right:0;top:calc(100% + 8px);background:#fff;border:1px solid var(--gray-200);border-radius:var(--radius);box-shadow:var(--shadow-md);min-width:170px;z-index:500;overflow:hidden">
              <a href="profile.html" style="display:flex;align-items:center;gap:10px;padding:11px 16px;font-size:.87rem;font-weight:600;color:var(--gray-900)" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background=''"><i class="fas fa-user" style="color:var(--orange);width:14px"></i> Profilim</a>
              <a href="profile.html?tab=orders" style="display:flex;align-items:center;gap:10px;padding:11px 16px;font-size:.87rem;font-weight:600;color:var(--gray-900)" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background=''"><i class="fas fa-box" style="color:var(--orange);width:14px"></i> Siparişlerim</a>
              <a href="profile.html?tab=returns" style="display:flex;align-items:center;gap:10px;padding:11px 16px;font-size:.87rem;font-weight:600;color:var(--gray-900)" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background=''"><i class="fas fa-undo" style="color:var(--orange);width:14px"></i> İadelerim</a>
              <hr style="border:none;border-top:1px solid var(--gray-100);margin:4px 0">
              <button onclick="localStorage.removeItem('pawco_session');location.href='index.html'" style="display:flex;align-items:center;gap:10px;padding:11px 16px;font-size:.87rem;font-weight:600;color:#ef4444;width:100%;background:none;border:none;cursor:pointer;font-family:inherit" onmouseover="this.style.background='#fef2f2'" onmouseout="this.style.background=''"><i class="fas fa-sign-out-alt" style="width:14px"></i> Çıkış Yap</button>
            </div>
          </div>`;
        const btn = document.getElementById('user-dd-btn');
        const dd  = document.getElementById('user-dd');
        btn.addEventListener('click', e => { e.stopPropagation(); dd.style.display = dd.style.display === 'none' ? 'block' : 'none'; });
        document.addEventListener('click', () => { if(dd) dd.style.display = 'none'; });
      } else {
        authItem.innerHTML = `<a href="login.html" class="nav-link" style="display:flex;align-items:center;gap:6px;background:var(--orange);color:#fff;border-radius:var(--radius);padding:7px 16px;font-weight:600;font-size:.88rem"><i class="fas fa-sign-in-alt"></i> Giriş Yap</a>`;
      }
    } catch(e) {}
  }
})();
