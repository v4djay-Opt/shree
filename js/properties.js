/**
 * Property data loader, filters and card rendering.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const utils = window.UTILS || {};
  const sec = window.SECURITY || {};
  const ICONS = window.ICONS || {};

  let allProperties = [];
  let filters = {};

  // ============================================================
  // Data loading
  // ============================================================
  function embeddedProperties() {
    const data = window.PROPERTY_DATA;
    return data && Array.isArray(data.properties) ? data.properties : [];
  }

  async function loadProperties() {
    try {
      const response = await fetch('data/properties.json?v=20260815e', { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        const list = data.properties || [];
        if (list.length) {
          allProperties = list;
          return allProperties;
        }
      }
    } catch (error) {
      console.warn('Property JSON fetch failed, using embedded listings.', error);
    }
    allProperties = embeddedProperties();
    return allProperties;
  }

  function getProperties() {
    return allProperties;
  }

  function getFeatured(count = 6) {
    const featured = allProperties.filter(p => p.featured);
    if (featured.length < count) {
      const nonFeatured = allProperties.filter(p => !p.featured);
      return featured.concat(nonFeatured).slice(0, count);
    }
    return featured.slice(0, count);
  }

  function getBySlug(slug) {
    if (!slug || typeof slug !== 'string') return undefined;
    if (sec.isValidSlug && !sec.isValidSlug(slug)) return undefined;
    return allProperties.find(p => p.slug === slug || p.id === slug);
  }

  // ============================================================
  // Rendering property cards
  // ============================================================
  function layoutRowSizes(count) {
    const rows = [];
    let left = count;
    while (left > 0) {
      if (left === 1) {
        rows.push(1);
        left = 0;
      } else if (left === 2) {
        rows.push(2);
        left = 0;
      } else if (left % 3 === 0) {
        rows.push(3);
        left -= 3;
      } else {
        rows.push(2);
        left -= 2;
      }
    }
    return rows;
  }

  function layoutSpans(count) {
    const spans = [];
    layoutRowSizes(count).forEach(size => {
      const span = size === 1 ? 12 : size === 2 ? 6 : 4;
      for (let i = 0; i < size; i += 1) spans.push(span);
    });
    return spans;
  }

  function renderPropertyCard(property, span) {
    const waMessage = `Hi, I'm interested in ${property.projectName} at ${property.location}. Please share more details.`;
    const waLink = utils.buildWhatsAppLink(property.whatsappNumber || cfg.whatsappNumber, waMessage);
    const detailLink = `property.html?property=${encodeURIComponent(property.slug || property.id)}${utils.getUTMString('&')}`;
    const price = property.priceDisplay || utils.formatPriceLabel(property.startingPrice);
    const size = property.minimumSize && property.maximumSize
      ? `${property.minimumSize}-${property.maximumSize} ${property.sizeUnit}`
      : (property.minimumSize || property.maximumSize
        ? `${property.minimumSize || property.maximumSize} ${property.sizeUnit || ''}`
        : '');
    const cover = property.gallery && property.gallery[0]
      ? property.gallery[0]
      : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';
    const spanClass = span === 12 ? 'span-12' : span === 6 ? 'span-6' : 'span-4';

    return `
      <article class="card property-card property-card--${spanClass}">
        <a href="${detailLink}" class="card-media" aria-label="${utils.escapeHtml(property.projectName)}">
          ${property.featured ? `<span class="badge badge-dark">Featured</span>` : ''}
          <video class="card-media-video" muted loop playsinline preload="none" poster="${cover}" aria-hidden="true">
            <source src="videos/hero.webm" type="video/webm">
          </video>
          <img src="${cover}"
               alt="${utils.escapeHtml(property.projectName)} - ${utils.escapeHtml(property.location)}"
               loading="lazy"
               width="600" height="450"
               onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80';">
          <span class="card-media-overlay"></span>
        </a>
        <div class="card-body">
          <h3 class="card-title"><a href="${detailLink}">${utils.escapeHtml(property.projectName)}</a></h3>
          <p class="card-location">${utils.escapeHtml(property.location)}</p>
          <div class="card-meta">
            <span>${utils.escapeHtml(getCategory(property))}</span>
            <span>•</span>
            <span>${utils.escapeHtml(property.propertyType)}</span>
            <span>•</span>
            <span>${utils.escapeHtml(property.configuration)}</span>
            ${size ? `<span>•</span><span>${utils.escapeHtml(size)}</span>` : ''}
          </div>
          <div class="card-price">${utils.escapeHtml(price)}</div>
          <div class="card-meta">
            <span class="badge badge-accent">${utils.escapeHtml(property.status)}</span>
          </div>
          <div class="card-actions mt-md">
            <a href="${detailLink}" class="btn btn-secondary btn-sm">View Details</a>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" aria-label="WhatsApp enquiry for ${utils.escapeHtml(property.projectName)}">
              ${ICONS.whatsapp || 'WhatsApp'}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function bindCardVideos(container) {
    container.querySelectorAll('.property-card').forEach(card => {
      const video = card.querySelector('.card-media-video');
      const media = card.querySelector('.card-media');
      if (!video || !media) return;
      const play = () => { video.play().catch(() => {}); };
      const stop = () => { video.pause(); };
      media.addEventListener('mouseenter', play);
      media.addEventListener('mouseleave', stop);
      media.addEventListener('focusin', play);
      media.addEventListener('focusout', stop);
    });
  }

  function renderPropertyGrid(container, properties) {
    if (!container) return;
    if (!properties || !properties.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${ICONS.home || ''}</div>
          <h3>No properties found</h3>
          <p class="text-muted">No properties match this category yet. Share your requirement and we will continue the conversation.</p>
          <button class="btn btn-outline mt-md" id="clear-filters">Clear Filters</button>
        </div>
      `;
      const clearBtn = container.querySelector('#clear-filters');
      if (clearBtn) clearBtn.addEventListener('click', () => window.location.href = 'properties.html');
      return;
    }

    const spans = layoutSpans(properties.length);
    container.innerHTML = properties.map((property, i) => renderPropertyCard(property, spans[i])).join('');
    bindCardVideos(container);
  }

  // ============================================================
  // Filters and sorting for properties.html
  // ============================================================
  function getUniqueValues(key) {
    const values = new Set();
    allProperties.forEach(p => {
      if (Array.isArray(p[key])) p[key].forEach(v => values.add(v));
      else if (p[key]) values.add(p[key]);
    });
    return Array.from(values).sort();
  }

  function populateFilterOptions() {
    const locationSelect = document.getElementById('filter-location');
    const typeSelect = document.getElementById('filter-type');
    const configSelect = document.getElementById('filter-config');
    const statusSelect = document.getElementById('filter-status');

    if (locationSelect) {
      const locations = getUniqueValues('city').concat(getUniqueValues('microLocation'));
      locationSelect.innerHTML = '<option value="">All Locations</option>' +
        locations.map(v => `<option value="${utils.escapeHtml(v)}">${utils.escapeHtml(v)}</option>`).join('');
    }

    if (typeSelect) {
      typeSelect.innerHTML = '<option value="">All Types</option>' +
        getUniqueValues('propertyType').map(v => `<option value="${utils.escapeHtml(v)}">${utils.escapeHtml(v)}</option>`).join('');
    }

    if (configSelect) {
      configSelect.innerHTML = '<option value="">All Configurations</option>' +
        getUniqueValues('configuration').map(v => `<option value="${utils.escapeHtml(v)}">${utils.escapeHtml(v)}</option>`).join('');
    }

    if (statusSelect) {
      statusSelect.innerHTML = '<option value="">All Status</option>' +
        getUniqueValues('status').map(v => `<option value="${utils.escapeHtml(v)}">${utils.escapeHtml(v)}</option>`).join('');
    }
  }

  function readFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);
    return {
      category: params.get('category') || '',
      location: params.get('location') || params.get('city') || params.get('microLocation') || '',
      type: params.get('type') || '',
      config: params.get('config') || '',
      status: params.get('status') || '',
      price: params.get('price') || '',
      sort: params.get('sort') || 'featured'
    };
  }

  function applyFilters() {
    const params = new URLSearchParams();

    ['category', 'location', 'type', 'config', 'status', 'price', 'sort'].forEach(key => {
      const el = document.getElementById(`filter-${key}`);
      if (el) {
        filters[key] = el.value;
        if (filters[key] && filters[key] !== 'featured') {
          params.set(key === 'config' ? 'config' : key, filters[key]);
        }
      }
    });

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    window.history.replaceState({}, '', newUrl);

    runFilter();
    document.querySelectorAll('[data-category-tab]').forEach(tab => {
      const value = (tab.getAttribute('data-category-tab') || '').toLowerCase();
      const current = (filters.category || '').toLowerCase();
      tab.classList.toggle('active', value === current);
    });
  }

  function getCategory(property) {
    if (property.category) return property.category;
    const type = (property.propertyType || '').toLowerCase();
    if (type.includes('commercial') || type.includes('office') || type.includes('shop') || type.includes('retail')) {
      return 'Commercial';
    }
    return 'Residential';
  }

  function matchesFilter(property, filters) {
    const loc = (filters.location || '').toLowerCase();
    const type = (filters.type || '').toLowerCase();
    const config = (filters.config || '').toLowerCase();
    const status = (filters.status || '').toLowerCase();
    const category = (filters.category || '').toLowerCase();

    if (category) {
      const propertyCategory = getCategory(property).toLowerCase();
      if (propertyCategory !== category) return false;
    }

    if (loc && !(
      (property.location && property.location.toLowerCase().includes(loc)) ||
      (property.city && property.city.toLowerCase().includes(loc)) ||
      (property.microLocation && property.microLocation.toLowerCase().includes(loc))
    )) return false;

    if (type && (!property.propertyType || property.propertyType.toLowerCase() !== type)) return false;

    if (config && (!property.configuration || property.configuration.toLowerCase() !== config)) return false;

    if (status && (!property.status || property.status.toLowerCase() !== status)) return false;

    if (filters.price) {
      const range = filters.price.split('-');
      const min = parseInt(range[0], 10);
      const max = parseInt(range[1], 10);
      const price = parseInt(property.startingPrice, 10);
      if (!isNaN(min) && price < min) return false;
      if (!isNaN(max) && price > max) return false;
    }

    return true;
  }

  function runFilter() {
    let result = allProperties.filter(p => matchesFilter(p, filters));

    if (filters.sort === 'price-asc') {
      result.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (filters.sort === 'price-desc') {
      result.sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (filters.sort === 'recent') {
      result.sort((a, b) => (b.recentlyAdded ? 1 : 0) - (a.recentlyAdded ? 1 : 0));
    } else {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    const container = document.getElementById('property-grid');
    renderPropertyGrid(container, result);

    const countEl = document.getElementById('property-count');
    if (countEl) countEl.textContent = `${result.length} propert${result.length === 1 ? 'y' : 'ies'} found`;
  }

  function bindFilters() {
    const form = document.getElementById('property-filters');
    if (!form) return;

    form.querySelectorAll('select, input').forEach(input => {
      input.addEventListener('change', () => {
        applyFilters();
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      applyFilters();
    });

    document.getElementById('clear-filters')?.addEventListener('click', () => {
      form.reset();
      filters = readFiltersFromURL();
      applyFilters();
    });
  }

  function setFilterValues() {
    const mapping = {
      category: filters.category,
      location: filters.location,
      type: filters.type,
      config: filters.config,
      status: filters.status,
      price: filters.price,
      sort: filters.sort
    };

    Object.keys(mapping).forEach(key => {
      const el = document.getElementById(`filter-${key}`);
      if (el) el.value = mapping[key];
    });
  }

  // ============================================================
  // Initialise on property listing page
  // ============================================================
  async function initPropertyListing() {
    await loadProperties();
    populateFilterOptions();
    filters = readFiltersFromURL();
    setFilterValues();
    bindFilters();
    bindCategoryTabs();
    runFilter();
  }

  function bindCategoryTabs() {
    const tabs = document.querySelectorAll('[data-category-tab]');
    if (!tabs.length) return;

    function markActive() {
      const current = (filters.category || '').toLowerCase();
      tabs.forEach(tab => {
        const value = (tab.getAttribute('data-category-tab') || '').toLowerCase();
        tab.classList.toggle('active', value === current);
      });
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        e.preventDefault();
        const value = tab.getAttribute('data-category-tab') || '';
        const select = document.getElementById('filter-category');
        if (select) select.value = value;
        filters.category = value;
        applyFilters();
        markActive();
      });
    });

    markActive();
  }

  // ============================================================
  // Category counts
  // ============================================================
  function countByType(type) {
    return allProperties.filter(p => p.propertyType && p.propertyType.toLowerCase() === type.toLowerCase()).length;
  }

  window.PROPERTIES = {
    loadProperties,
    getProperties,
    getFeatured,
    getBySlug,
    renderPropertyCard,
    renderPropertyGrid,
    initPropertyListing,
    countByType
  };
})();
