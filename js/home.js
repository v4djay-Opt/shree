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

  function init() {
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
