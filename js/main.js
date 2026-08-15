/**
 * Main shared JavaScript for Shree Ganesh Realty.
 * Handles header behaviour, mobile navigation, shared rendering,
 * UTM capture, lightbox, accordion, analytics placeholders and utilities.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};

  // ============================================================
  // Icons (inline SVG strings)
  // ============================================================
  const ICONS = {
    phone: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    whatsapp: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.839h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.13 1.558 5.997L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.687 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>',
    mail: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    mapPin: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    close: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chevronDown: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowRight: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    home: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    facebook: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
    instagram: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
    linkedin: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    youtube: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'
  };

  window.ICONS = ICONS;

  // ============================================================
  // Utility functions
  // ============================================================
  function escapeHtml(str) {
    if (window.SECURITY && window.SECURITY.escapeHtml) {
      return window.SECURITY.escapeHtml(str);
    }
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatPriceLabel(price) {
    if (price >= 10000000) {
      return '₹' + (price / 10000000).toFixed(2).replace(/\.00$/, '') + ' Cr';
    }
    if (price >= 100000) {
      return '₹' + (price / 100000).toFixed(2).replace(/\.00$/, '') + ' Lakh';
    }
    return '₹' + price.toLocaleString('en-IN');
  }

  function buildWhatsAppLink(number, message) {
    const sec = window.SECURITY;
    const clean = String(number).replace(/\D/g, '');
    if (clean.length < 5 || clean.length > 20) return '#';
    const safeMessage = sec ? sec.stripControlChars(message || '') : (message || '').replace(/[\x00-\x1F\x7F]/g, '');
    return `https://wa.me/${clean}?text=${encodeURIComponent(safeMessage)}`;
  }

  function buildPhoneLink(number) {
    const clean = String(number).replace(/[^\d+\-()\s]/g, '');
    return clean ? 'tel:' + clean.replace(/\s/g, '') : '#';
  }

  function getUTMString(prefix) {
    const sec = window.SECURITY;
    try {
      const params = new URLSearchParams(window.location.search);
      const parts = [];
      (cfg.utmParams || []).forEach(key => {
        if (!sec || !sec.isValidUtmKey(key)) return;
        const raw = params.get(key);
        if (!raw) return;
        const val = sec.sanitizeUtm(raw);
        if (val) parts.push(`${sec.escapeHtml(key)}=${encodeURIComponent(val)}`);
      });
      return parts.length ? (prefix || '?') + parts.join('&') : '';
    } catch (e) {
      return '';
    }
  }

  function getUTMTags() {
    const sec = window.SECURITY;
    try {
      const params = new URLSearchParams(window.location.search);
      const tags = {};
      (cfg.utmParams || []).forEach(key => {
        if (!sec || !sec.isValidUtmKey(key)) return;
        const raw = params.get(key);
        if (!raw) return;
        const val = sec.sanitizeUtm(raw);
        if (val) tags[key] = val;
      });
      return tags;
    } catch (e) {
      return {};
    }
  }

  window.UTILS = {
    escapeHtml,
    formatPriceLabel,
    buildWhatsAppLink,
    buildPhoneLink,
    getUTMString,
    getUTMTags
  };

  // ============================================================
  // Header / footer injection helpers
  // ============================================================
  function renderHeader() {
    const header = document.querySelector('[data-header]');
    if (!header) return;

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = [
      { label: 'Home', href: 'index.html', match: ['index.html', ''] },
      { label: 'Real Estate', href: 'properties.html', match: ['properties.html', 'property.html'] },
      { label: 'Interiors', href: 'interiors.html', match: ['interiors.html', 'portfolio.html'] },
      { label: 'About', href: 'about.html', match: ['about.html'] },
      { label: 'Contact', href: 'contact.html', match: ['contact.html', 'thank-you.html'] }
    ];

    const isActive = (item) => item.match.some(m => currentPath === m || (m === '' && currentPath === ''));

    const phoneLink = buildPhoneLink(cfg.phone || '');
    const waLink = buildWhatsAppLink(cfg.whatsappNumber || '', `Hi, I visited ${cfg.businessName || 'your website'} and have a question.`);

    header.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to main content</a>
      <div class="container">
        <a href="index.html" class="logo" aria-label="${cfg.businessName || 'Home'}">
          <img src="images/logo.png?v=2" alt="${escapeHtml(cfg.businessName || 'Shree Ganesh Realty')}" class="logo-img" width="443" height="330">
        </a>
        <nav class="desktop-nav" aria-label="Main navigation">
          <ul>
            ${navItems.map(item => `
              <li><a href="${item.href}${getUTMString('?')}" class="${isActive(item) ? 'active' : ''}">${item.label}</a></li>
            `).join('')}
          </ul>
        </nav>
        <div class="header-tools">
          <div class="header-actions">
            <a href="${phoneLink}" class="header-btn header-btn-call" aria-label="Call us">
              ${ICONS.phone} <span class="header-btn-label">Call Now</span>
            </a>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="header-btn header-btn-whatsapp" aria-label="WhatsApp us">
              ${ICONS.whatsapp} <span class="header-btn-label">WhatsApp</span>
            </a>
          </div>
          <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
            ${ICONS.menu}
          </button>
        </div>
      </div>
    `;

    document.getElementById('mobile-nav-backdrop')?.remove();
    document.getElementById('mobile-nav')?.remove();

    const phoneDisplay = escapeHtml(cfg.phone || '');
    const hoursDisplay = escapeHtml(cfg.businessHours || '');

    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-nav-backdrop';
    backdrop.id = 'mobile-nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.id = 'mobile-nav';
    mobileNav.setAttribute('role', 'dialog');
    mobileNav.setAttribute('aria-modal', 'true');
    mobileNav.setAttribute('aria-labelledby', 'mobile-nav-title');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.innerHTML = `
      <div class="mobile-nav-top">
        <p class="mobile-nav-title" id="mobile-nav-title">Menu</p>
        <button class="mobile-nav-close" type="button" aria-label="Close menu">
          ${ICONS.close}
        </button>
      </div>
      <nav class="mobile-nav-links" aria-label="Mobile navigation">
        <ul>
          ${navItems.map(item => `
            <li>
              <a href="${item.href}${getUTMString('?')}" class="${isActive(item) ? 'active' : ''}">
                <span>${item.label}</span>
                ${ICONS.arrowRight}
              </a>
            </li>
          `).join('')}
        </ul>
      </nav>
      <div class="mobile-nav-footer">
        <a href="${phoneLink}" class="btn btn-secondary">${ICONS.phone} Call Now</a>
        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">${ICONS.whatsapp} WhatsApp</a>
        ${phoneDisplay || hoursDisplay ? `
          <p class="mobile-nav-meta">
            ${phoneDisplay ? `<span>${phoneDisplay}</span>` : ''}
            ${hoursDisplay ? `<span>${hoursDisplay}</span>` : ''}
          </p>
        ` : ''}
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(mobileNav);

    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const backdrop = document.querySelector('.mobile-nav-backdrop');
    const closeBtn = document.querySelector('.mobile-nav-close');

    if (header) {
      const updateHeader = () => {
        const lightPage = Boolean(document.querySelector('.simple-page'));
        header.classList.toggle('scrolled', lightPage || window.scrollY > 20);
      };
      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
    }

    let savedScrollTop = 0;

    function getFocusable() {
      if (!mobileNav) return [];
      return Array.from(mobileNav.querySelectorAll('a[href], button:not([disabled])'));
    }

    function setPageInert(open) {
      header?.toggleAttribute('inert', open);
      document.getElementById('main-content')?.toggleAttribute('inert', open);
      document.querySelector('[data-footer]')?.toggleAttribute('inert', open);
    }

    function setMenuOpen(open) {
      mobileNav?.classList.toggle('open', open);
      backdrop?.classList.toggle('open', open);
      mobileNav?.setAttribute('aria-hidden', String(!open));
      backdrop?.setAttribute('aria-hidden', String(!open));
      setPageInert(open);

      if (open) {
        savedScrollTop = window.scrollY || window.pageYOffset;
        document.documentElement.classList.add('menu-open');
        document.body.classList.add('overflow-hidden');
      } else {
        document.documentElement.classList.remove('menu-open');
        document.body.classList.remove('overflow-hidden');
        if (savedScrollTop) {
          window.scrollTo(0, savedScrollTop);
          savedScrollTop = 0;
        }
      }

      if (toggle) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      }
      if (open) {
        closeBtn?.focus({ preventScroll: true });
      } else {
        toggle?.focus({ preventScroll: true });
      }
    }

    function closeMenu() {
      setMenuOpen(false);
    }

    // Prevent background scrolling while the mobile menu is open
    function preventBackgroundScroll(e) {
      if (!mobileNav || !mobileNav.classList.contains('open')) return;
      if (mobileNav.contains(e.target)) return;
      e.preventDefault();
    }

    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        const willOpen = !mobileNav.classList.contains('open');
        setMenuOpen(willOpen);
      });
    }

    if (closeBtn && mobileNav) {
      closeBtn.addEventListener('click', closeMenu);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeMenu);
    }

    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (e) => {
        if (!mobileNav.classList.contains('open')) return;
        if (e.key === 'Escape') {
          closeMenu();
          return;
        }
        if (e.key !== 'Tab') return;
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      });

      document.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
      document.addEventListener('wheel', preventBackgroundScroll, { passive: false });

      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024 && mobileNav.classList.contains('open')) {
          closeMenu();
        }
      });
    }
  }

  function renderFooter() {
    const footer = document.querySelector('[data-footer]');
    if (!footer) return;

    const phoneLink = buildPhoneLink(cfg.phone || '');
    const phoneAltLink = buildPhoneLink(cfg.phoneAlt || '');
    const socialWaLink = buildWhatsAppLink('919810130375', `Hi, I visited ${cfg.businessName || 'your website'} and have a question.`);

    const socialLinks = [
      { key: 'facebook', icon: ICONS.facebook },
      { key: 'instagram', icon: ICONS.instagram },
      { key: 'linkedin', icon: ICONS.linkedin },
      { key: 'youtube', icon: ICONS.youtube }
    ].filter(s => cfg.social && cfg.social[s.key]);

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo" aria-label="${cfg.businessName || 'Home'}">
              <img src="images/logo.png?v=2" alt="${escapeHtml(cfg.businessName || 'Shree Ganesh Realty')}" class="logo-img" width="443" height="330">
            </a>
            <p>${escapeHtml(cfg.shortDescription || '')}</p>
            <div class="footer-social">
              ${socialLinks.map(s => `
                <a href="${cfg.social[s.key]}" target="_blank" rel="noopener noreferrer" aria-label="${s.key}">${s.icon}</a>
              `).join('')}
              <a href="${socialWaLink}" target="_blank" rel="noopener noreferrer" class="footer-social-whatsapp" aria-label="WhatsApp 9810130375">${ICONS.whatsapp}</a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-title">Real Estate</h4>
            <ul class="footer-links">
              <li><a href="properties.html">All properties</a></li>
              <li><a href="properties.html?category=Residential">Residential</a></li>
              <li><a href="properties.html?category=Commercial">Commercial</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 class="footer-title">Interiors</h4>
            <ul class="footer-links">
              <li><a href="interiors.html">Home interiors</a></li>
              <li><a href="interiors.html#pricing">Packages</a></li>
              <li><a href="interiors.html#quote">Request a conversation</a></li>
            </ul>
          </div>
          <div class="footer-col footer-col-contact">
            <h4 class="footer-title">Contact</h4>
            <ul class="footer-contact">
              <li>${ICONS.phone} <a href="${phoneLink}">${escapeHtml(cfg.phone || '')}</a></li>
              ${cfg.phoneAlt ? `<li>${ICONS.phone} <a href="${phoneAltLink}">${escapeHtml(cfg.phoneAlt)}</a></li>` : ''}
              <li>${ICONS.mail} <a href="mailto:${escapeHtml(cfg.email || '')}">${escapeHtml(cfg.email || '')}</a></li>
              <li>${ICONS.mapPin} ${escapeHtml(cfg.address || '')}</li>
            </ul>
          </div>
        </div>
        <ul class="footer-legal">
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="privacy-policy.html">Privacy Policy</a></li>
          <li><a href="terms.html">Terms & Conditions</a></li>
          <li><a href="disclaimer.html">Disclaimer</a></li>
        </ul>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} ${escapeHtml(cfg.businessName || '')}. All rights reserved.</p>
          <p class="footer-credit">Design and <span class="footer-heart" aria-hidden="true">❤︎</span> by <a href="https://optimaxstudio.com/" target="_blank" rel="noopener noreferrer">Optimax Studio</a></p>
        </div>
      </div>
    `;
  }

  // ============================================================
  // Accordion
  // ============================================================
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('open');
        item.closest('.accordion').querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  // ============================================================
  // Lightbox
  // ============================================================
  function initLightbox() {
    if (document.getElementById('lightbox')) return;

    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Image preview');
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close">${ICONS.close}</button>
      <button class="lightbox-prev" aria-label="Previous">${ICONS.arrowRight}</button>
      <img src="" alt="" loading="lazy">
      <div class="lightbox-caption"></div>
      <button class="lightbox-next" aria-label="Next">${ICONS.arrowRight}</button>
    `;
    document.body.appendChild(lightbox);

    let images = [];
    let index = 0;

    function open(src, caption) {
      images = [];
      index = 0;
      lightbox.querySelector('img').src = src;
      lightbox.querySelector('img').alt = caption || '';
      lightbox.querySelector('.lightbox-caption').textContent = caption || '';
      lightbox.classList.add('active');
      document.body.classList.add('overflow-hidden');
    }

    function openGallery(items, startIndex) {
      images = items;
      index = startIndex || 0;
      updateImage();
      lightbox.classList.add('active');
      document.body.classList.add('overflow-hidden');
    }

    function updateImage() {
      const item = images[index];
      if (!item) return;
      lightbox.querySelector('img').src = item.src;
      lightbox.querySelector('img').alt = item.alt || '';
      lightbox.querySelector('.lightbox-caption').textContent = item.caption || `${index + 1} / ${images.length}`;
    }

    function close() {
      lightbox.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
    }

    function next() {
      if (!images.length) return;
      index = (index + 1) % images.length;
      updateImage();
    }

    function prev() {
      if (!images.length) return;
      index = (index - 1 + images.length) % images.length;
      updateImage();
    }

    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.querySelector('.lightbox-next').addEventListener('click', next);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', prev);

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    window.LIGHTBOX = { open, openGallery, close };

    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const src = el.dataset.src || el.src || el.href;
        const caption = el.dataset.caption || el.alt || '';
        open(src, caption);
      });
    });
  }

  // ============================================================
  // Analytics placeholders
  // Load trusted external scripts only; avoid inline script injections.
  // ============================================================
  function createExternalScript(src, async) {
    const script = document.createElement('script');
    script.src = src;
    if (async) script.async = true;
    script.referrerPolicy = 'no-referrer-when-downgrade';
    document.head.appendChild(script);
    return script;
  }

  function initAnalytics() {
    const a = cfg.analytics || {};

    // GA4
    if (a.ga4Id && /^G-[A-Z0-9]+$/.test(a.ga4Id)) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', a.ga4Id);
      createExternalScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(a.ga4Id)}`, true);
    }

    // GTM
    if (a.gtmId && /^GTM-[A-Z0-9]{1,10}$/.test(a.gtmId)) {
      window.dataLayer = window.dataLayer || [];
      const encodedId = encodeURIComponent(a.gtmId);

      // noscript iframe for JS-disabled browsers
      const noscript = document.createElement('noscript');
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.googletagmanager.com/ns.html?id=${encodedId}`;
      iframe.height = '0';
      iframe.width = '0';
      iframe.style.display = 'none';
      iframe.style.visibility = 'hidden';
      noscript.appendChild(iframe);
      document.body.insertBefore(noscript, document.body.firstChild);

      // external GTM script
      createExternalScript(`https://www.googletagmanager.com/gtm.js?id=${encodedId}&l=dataLayer`, true);
    }

    // Meta Pixel
    if (a.metaPixelId && /^\d{15,20}$/.test(String(a.metaPixelId))) {
      const _fbq = window._fbq = window.fbq = function () {
        _fbq.callMethod ? _fbq.callMethod.apply(_fbq, arguments) : _fbq.queue.push(arguments);
      };
      if (!window._fbq) window._fbq = _fbq;
      _fbq.push = _fbq;
      _fbq.loaded = true;
      _fbq.version = '2.0';
      _fbq.queue = [];
      createExternalScript('https://connect.facebook.net/en_US/fbevents.js', true);
      window.fbq('init', a.metaPixelId);
      window.fbq('track', 'PageView');
    }
  }

  // ============================================================
  // UTM preservation on internal links
  // ============================================================
  function preserveUTMs() {
    const utm = getUTMString('?');
    if (!utm) return;
    const sec = window.SECURITY;
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.indexOf('?') > -1 || href.indexOf('utm_') > -1) return;
      if (sec && !sec.isSafeUrl(href)) return;
      link.setAttribute('href', href + utm);
    });
  }

  // ============================================================
  // Initialise
  // ============================================================
  function init() {
    renderHeader();
    renderFooter();
    initAccordions();
    initLightbox();
    initAnalytics();
    preserveUTMs();
    applyHeroVideo();
  }

  function applyHeroVideo() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const markup = `
      <div class="hero-bg hero-bg-video">
        <video autoplay muted loop playsinline preload="auto" aria-hidden="true">
          <source src="videos/hero.webm" type="video/webm">
        </video>
      </div>
    `;

    document.querySelectorAll('.hero, .page-header').forEach(section => {
      if (section.querySelector('.hero-bg-video')) return;
      section.insertAdjacentHTML('afterbegin', markup);
      if (!section.querySelector('.hero-overlay')) {
        const video = section.querySelector('.hero-bg-video');
        video.insertAdjacentHTML('afterend', '<div class="hero-overlay"></div>');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
