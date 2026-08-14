/**
 * Home page dynamic content renderer.
 * Loads featured properties, interior services, pricing and location tags from config + JSON.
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

  function renderInteriorPricing() {
    const container = document.getElementById('interior-pricing-grid');
    if (!container || !cfg.interiorPricing) return;

    const keys = ['oneBhk', 'twoBhk', 'threeBhk', 'fourBhk'];
    container.innerHTML = keys.map(key => {
      const pkg = cfg.interiorPricing[key];
      if (!pkg) return '';
      const features = Array.isArray(pkg.features) ? pkg.features : [];
      return `
        <div class="pricing-card ${pkg.featured ? 'featured' : ''}">
          <h3 class="pricing-name">${utils.escapeHtml(pkg.label)}</h3>
          <div class="pricing-price">${utils.escapeHtml(pkg.priceDisplay || utils.formatPriceLabel(pkg.price))}</div>
          <div class="pricing-unit">${utils.escapeHtml(pkg.unit)}</div>
          <ul class="pricing-features">
            ${features.map(f => `<li>${ICONS.check || '✓'} ${utils.escapeHtml(f)}</li>`).join('')}
          </ul>
          <a href="interiors.html#quote" class="btn btn-outline btn-sm w-full">Get Free Estimate</a>
        </div>
      `;
    }).join('');
  }

  function renderLocationTags() {
    const container = document.getElementById('real-estate-locations');
    if (!container || !cfg.realEstateLocations) return;

    container.innerHTML = cfg.realEstateLocations.map(loc => `
      <a href="properties.html?location=${encodeURIComponent(loc)}" class="location-tag">${utils.escapeHtml(loc)}</a>
    `).join('');
  }

  async function renderFeaturedProperties() {
    const container = document.getElementById('featured-properties-grid');
    if (!container || !window.PROPERTIES) return;

    await window.PROPERTIES.loadProperties();
    const properties = window.PROPERTIES.getFeatured(6);
    window.PROPERTIES.renderPropertyGrid(container, properties);
  }

  async function renderCategoryCounts() {
    if (!window.PROPERTIES) return;
    await window.PROPERTIES.loadProperties();

    document.querySelectorAll('[data-count]').forEach(el => {
      const type = el.dataset.count;
      const count = window.PROPERTIES.countByType(type);
      el.textContent = count;
    });
  }

  function init() {
    renderInteriorServices();
    renderInteriorPricing();
    renderLocationTags();
    renderFeaturedProperties();
    renderCategoryCounts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
