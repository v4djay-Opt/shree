/**
 * Home page dynamic content renderer.
 * Renders interior services from SITE_CONFIG.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const utils = window.UTILS || {};
  const ICONS = window.ICONS || {};

  function renderInteriorServices() {
    const container = document.getElementById('interior-services-grid');
    if (!container || !cfg.interiorServices) return;

    container.innerHTML = cfg.interiorServices.map(service => `
      <div class="service-item">
        <div class="service-icon">${ICONS.home || '✦'}</div>
        <h3 class="service-title">${utils.escapeHtml(service.title)}</h3>
        <p class="service-desc">${utils.escapeHtml(service.description)}</p>
      </div>
    `).join('');
  }

  function renderRealEstateServices() {
    const container = document.getElementById('real-estate-services-grid');
    if (!container || !cfg.realEstateServices) return;

    container.innerHTML = cfg.realEstateServices.map(service => `
      <div class="service-item">
        <div class="service-icon">${ICONS.home || '✦'}</div>
        <h3 class="service-title">${utils.escapeHtml(service.title)}</h3>
        <p class="service-desc">${utils.escapeHtml(service.description)}</p>
      </div>
    `).join('');
  }

  function renderInteriorPricing() {
    const container = document.getElementById('interior-pricing-grid');
    if (!container || !cfg.interiorPricing) return;

    const keys = ['oneBhk', 'twoBhk', 'threeBhk'];
    container.innerHTML = keys.map(key => {
      const pkg = cfg.interiorPricing[key];
      if (!pkg) return '';
      const features = Array.isArray(pkg.features) ? pkg.features : [];
      return `
        <div class="pricing-card ${pkg.featured ? 'featured' : ''}">
          <h3 class="pricing-name">${utils.escapeHtml(pkg.label)}</h3>
          <div class="pricing-price">${utils.escapeHtml(pkg.priceDisplay || utils.formatPriceLabel(pkg.price))}</div>
          <div class="pricing-unit">${utils.escapeHtml(pkg.unit || 'onwards')}</div>
          <ul class="pricing-features">
            ${features.map(f => `<li>${ICONS.check || '✓'} ${utils.escapeHtml(f)}</li>`).join('')}
          </ul>
          <a href="interiors.html#quote" class="btn btn-outline btn-sm w-full">Enquire</a>
        </div>
      `;
    }).join('');
  }

  function initHeroVideo() {
    const host = document.querySelector('[data-hero-video]');
    const mount = host && host.querySelector('.hero-bg-video-inner');
    if (!host || !mount) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = host.getAttribute('data-hero-video');
    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return;

    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      loop: '1',
      playlist: id,
      controls: '0',
      modestbranding: '1',
      playsinline: '1',
      rel: '0'
    });
    if (window.location.protocol !== 'file:') {
      params.set('origin', window.location.origin);
    }

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${id}?${params.toString()}`;
    iframe.title = 'Background video';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('tabindex', '-1');
    iframe.setAttribute('aria-hidden', 'true');
    mount.appendChild(iframe);
  }

  function init() {
    initHeroVideo();
    renderInteriorServices();
    renderRealEstateServices();
    renderInteriorPricing();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
