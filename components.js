const BASE = '';

const CONTACT = {
  phone:    '0401 322 422',
  phoneTel: '0401322422',
  email:    'info@zenithpestcontrol.com.au',
  address:  'Melbourne & Geelong, VIC',
  hours:    'Mon–Sun · 7AM to 9PM',
};

const LOGO_SVG = `<svg class="logo-svg" viewBox="0 0 110 96" fill="none" xmlns="http://www.w3.org/2000/svg">
  <polygon points="55,5 10,86 100,86" stroke="#CC1A1A" stroke-width="6.5" fill="none" stroke-linejoin="round"/>
  <polygon points="55,86 32.5,45.5 77.5,45.5" stroke="#CC1A1A" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
  <circle cx="55" cy="5" r="3.2" fill="#CC1A1A"/>
  <circle cx="10" cy="86" r="3.2" fill="#CC1A1A"/>
  <circle cx="100" cy="86" r="3.2" fill="#CC1A1A"/>
  <circle cx="55" cy="86" r="2" fill="#CC1A1A"/>
  <circle cx="32.5" cy="45.5" r="2" fill="#CC1A1A"/>
  <circle cx="77.5" cy="45.5" r="2" fill="#CC1A1A"/>
  <ellipse cx="55" cy="52" rx="6" ry="5.5" fill="currentColor"/>
  <ellipse cx="55" cy="64" rx="9" ry="8.5" fill="currentColor"/>
  <path d="M51.5 47 Q49.5 43.5 49 41" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  <path d="M58.5 47 Q60.5 43.5 61 41" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/>
  <path d="M50 49 Q42 40 38 34" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M49 53 Q38 51 31 50" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M46 61 Q36 62 28 66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M48 70 Q39 77 34 83" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M60 49 Q68 40 72 34" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M61 53 Q72 51 79 50" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M64 61 Q74 62 82 66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
  <path d="M62 70 Q71 77 76 83" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
</svg>`;

const NAV_HTML = `
<nav class="site-nav" id="site-nav">

  <div class="nav-ribbon">
    <div class="nav-ribbon-inner">
      <div class="ribbon-left">Timing: 7 AM to 9 PM &nbsp;|&nbsp; Open 7 Days a Week</div>
      <div class="ribbon-right">
        <a href="tel:${CONTACT.phoneTel}" class="ribbon-call">
          <svg width="14" height="14" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.01l-2.2 2.21z" fill="#CC1A1A"/></svg>
          ${CONTACT.phone}
        </a>
        <a href="${BASE}/quote/" class="btn btn-red btn-sm">Free Quote</a>
      </div>
    </div>
  </div>

  <div class="nav-logo-band">
    <div class="nav-logo-band-inner">
      <a href="${BASE}/" class="nav-logo">
        ${LOGO_SVG}
        <div class="nav-logo-text">
          <span class="nav-logo-zenith">ZENITH</span>
          <span class="nav-logo-sub">Pest Control</span>
        </div>
      </a>
      <div class="nav-trust-badges">
        <div class="nav-trust-badge">
          <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" fill="currentColor"/></svg>
          Licensed &amp; Insured
        </div>
        <div class="nav-trust-badge">
          <svg width="14" height="14" viewBox="0 0 24 24"><path d="M13 2.05v2.02c3.95.49 7 3.85 7 7.93 0 3.21-1.81 6-4.72 7.28L13 17v5h5l-1.22-1.22C19.91 19.07 22 15.76 22 12c0-5.18-3.95-9.45-9-9.95zM11 2.05C5.95 2.55 2 6.82 2 12c0 3.76 2.09 7.07 5.22 8.78L6 22h5V2.05z" fill="currentColor"/></svg>
          Same-Day Available
        </div>
      </div>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <div class="nav-menubar">
    <div class="nav-menubar-inner">
      <ul class="nav-links" id="nav-links">
        <li><a href="${BASE}/" data-page="home">Home</a></li>
        <li><a href="${BASE}/about/" data-page="about">About</a></li>
        <li><a href="${BASE}/services/" data-page="services">Services</a></li>
        <li><a href="${BASE}/contact/" data-page="contact">Contact</a></li>
      </ul>
    </div>
  </div>

</nav>`;

const FOOTER_HTML = `
<div class="mobile-cta-bar">
  <a href="tel:${CONTACT.phoneTel}" class="mobile-cta-call">
    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.01l-2.2 2.21z" fill="currentColor"/></svg>
    Call Us
  </a>
  <a href="${BASE}/quote/" class="mobile-cta-quote">
    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="currentColor"/></svg>
    Free Quote
  </a>
</div>
<div class="trust-bar">
  <div class="trust-bar-inner">
    <div class="trust-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>Licensed & Insured</div>
    <div class="trust-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M13 2.05v2.02c3.95.49 7 3.85 7 7.93 0 3.21-1.81 6-4.72 7.28L13 17v5h5l-1.22-1.22C19.91 19.07 22 15.76 22 12c0-5.18-3.95-9.45-9-9.95zM11 2.05C5.95 2.55 2 6.82 2 12c0 3.76 2.09 7.07 5.22 8.78L6 22h5V2.05z"/></svg>Same-Day Available</div>
    <div class="trust-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/></svg>100% Satisfaction Guarantee</div>
    <div class="trust-item"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>7AM–9PM · 7 Days</div>
  </div>
</div>
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-about">
        <a href="${BASE}/" class="nav-logo" style="gap:12px;">
          ${LOGO_SVG}
          <div class="nav-logo-text">
            <div class="nav-logo-zenith">ZENITH</div>
            <div class="nav-logo-sub">Pest Control</div>
          </div>
        </a>
        <p>Melbourne's trusted pest control specialists. Licensed, insured, and satisfaction-guaranteed. Serving homes and businesses across Melbourne and Geelong.</p>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul class="footer-links">
          <li><a href="${BASE}/services/cockroaches/">Cockroaches</a></li>
          <li><a href="${BASE}/services/ants/">Ants</a></li>
          <li><a href="${BASE}/services/spiders/">Spiders</a></li>
          <li><a href="${BASE}/services/bed-bugs/">Bed Bugs</a></li>
          <li><a href="${BASE}/services/rodents/">Rodents</a></li>
          <li><a href="${BASE}/services/termites/">Termites</a></li>
          <li><a href="${BASE}/services/possum-removal/">Possum Removal</a></li>
          <li><a href="${BASE}/services/wasp-removal/">Wasp Removal</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul class="footer-links">
          <li><a href="${BASE}/">Home</a></li>
          <li><a href="${BASE}/about/">About Us</a></li>
          <li><a href="${BASE}/services/">All Services</a></li>
          <li><a href="${BASE}/quote/">Free Quote</a></li>
          <li><a href="${BASE}/contact/">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact-row">
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.01l-2.2 2.21z" fill="#CC1A1A"/></svg>
          <a href="tel:${CONTACT.phoneTel}">${CONTACT.phone}</a>
        </div>
        <div class="footer-contact-row">
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="#CC1A1A"/></svg>
          <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
        </div>
        <div class="footer-contact-row">
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" fill="#CC1A1A"/></svg>
          <span>${CONTACT.hours}</span>
        </div>
        <div class="footer-contact-row">
          <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#CC1A1A"/></svg>
          <span>${CONTACT.address}</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-copy">© 2026 Zenith Pest Control. All rights reserved. Licensed & Insured.</div>
      <div class="footer-social">
        <a href="https://www.facebook.com/profile.php?id=61559100815428" target="_blank" rel="noopener" class="social-icon" aria-label="Facebook">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
        </a>
        <a href="https://www.instagram.com/zenithpestcontrol/" target="_blank" rel="noopener" class="social-icon" aria-label="Instagram">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </a>
      </div>
    </div>
  </div>
</footer>`;

function fitLogoSub() {
  document.querySelectorAll('.nav-logo-sub').forEach(sub => {
    const zenith = sub.previousElementSibling;
    if (!zenith) return;
    // Measure intrinsic text widths (block elements expand to fill parent, so force max-content)
    sub.style.letterSpacing = '0';
    sub.style.width = 'max-content';
    zenith.style.width = 'max-content';
    const zenithW = zenith.getBoundingClientRect().width;
    const subW = sub.getBoundingClientRect().width;
    sub.style.width = '';
    zenith.style.width = '';
    const diff = zenithW - subW;
    const len = sub.textContent.trim().length;
    if (len > 1 && diff > 0) {
      sub.style.letterSpacing = (diff / len) + 'px';
    }
  });
}

function init() {
  // Inject nav
  const navEl = document.getElementById('nav-placeholder');
  if (navEl) navEl.outerHTML = NAV_HTML;

  // Fit "Pest Control" sub-text width to match ZENITH after fonts load
  document.fonts.ready.then(fitLogoSub);

  // Inject footer
  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;

  // Set active nav link
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    const page = a.dataset.page;
    if (page === 'home' && (path === BASE + '/' || path === BASE + '/index.html')) {
      a.classList.add('active');
    } else if (page !== 'home' && path.startsWith(BASE + '/' + page)) {
      a.classList.add('active');
    }
  });

  // Mobile toggle
  document.addEventListener('click', e => {
    const toggle = e.target.closest('#nav-toggle');
    const links = document.getElementById('nav-links');
    if (toggle && links) {
      links.classList.toggle('nav-open');
      return;
    }
    // close on outside click
    if (!e.target.closest('.nav-menubar') && links) {
      links.classList.remove('nav-open');
    }
  });

  // Normalize all tel/mailto links in page content to match CONTACT config
  document.querySelectorAll('a[href^="tel:"]').forEach(el => {
    el.href = 'tel:' + CONTACT.phoneTel;
    el.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent = n.textContent.replace(/\d{4}\s\d{3}\s\d{3}|\d{10}/, CONTACT.phone);
    });
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
    el.href = 'mailto:' + CONTACT.email;
    el.childNodes.forEach(n => {
      if (n.nodeType === 3) n.textContent = n.textContent.replace(/[^\s@]+@[^\s@]+\.[^\s@]+/, CONTACT.email);
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
