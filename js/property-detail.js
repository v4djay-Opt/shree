/**
 * Dynamic property detail page handler.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const utils = window.UTILS || {};
  const sec = window.SECURITY || {};
  const ICONS = window.ICONS || {};

  async function loadPropertyData() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('property') || params.get('slug') || params.get('id');

    if (!slug || (sec.isValidSlug && !sec.isValidSlug(slug))) {
      showError('Property not specified. Please choose a property from the listings.');
      return;
    }

    await window.PROPERTIES.loadProperties();
    const property = window.PROPERTIES.getBySlug(slug);

    if (!property) {
      showError('Property not found. It may have been removed or the URL is incorrect.');
      return;
    }

    renderPropertyDetail(property);
  }

  function showError(message) {
    const hero = document.getElementById('property-hero');
    if (hero) {
      hero.innerHTML = `<div class="hero-overlay"></div><div class="container"><div class="empty-state"><h2>${utils.escapeHtml(message)}</h2><a href="properties.html" class="btn btn-primary mt-md">View All Properties</a></div></div>`;
    }
  }

  function renderPropertyDetail(property) {
    updateMeta(property);
    renderHero(property);
    renderQuickInfo(property);
    renderAbout(property);
    renderHighlights(property);
    renderAmenities(property);
    renderGallery(property);
    renderFloorPlans(property);
    renderLocation(property);
    renderRERA(property);
    renderFAQ(property);
    renderStickyCTA(property);
    populateEnquiryForm(property);
  }

  function updateMeta(property) {
    document.title = property.seoTitle || `${property.projectName} - ${property.location} | ${cfg.businessName}`;

    function setMeta(name, content) {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    }

    function setPropertyMeta(prop, content) {
      let tag = document.querySelector(`meta[property="${prop}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', prop);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    }

    const description = property.seoDescription || property.shortDescription || '';
    const image = property.gallery && property.gallery[0] ? property.gallery[0] : '';

    setMeta('description', description);
    setPropertyMeta('og:title', property.seoTitle || property.projectName);
    setPropertyMeta('og:description', description);
    setPropertyMeta('og:image', image);
    setPropertyMeta('og:type', 'website');
    setPropertyMeta('twitter:title', property.seoTitle || property.projectName);
    setPropertyMeta('twitter:description', description);
    setPropertyMeta('twitter:image', image);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && sec.isValidSlug && sec.isValidSlug(property.slug)) {
      canonical.setAttribute('href', `${window.location.origin}/property.html?property=${encodeURIComponent(property.slug)}`);
    }

    const schema = document.getElementById('schema-property');
    if (schema) {
      schema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: property.projectName,
        description: description,
        image: image,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: property.startingPrice ? String(property.startingPrice) : '0',
          availability: property.status && property.status.toLowerCase().includes('ready')
            ? 'https://schema.org/InStock'
            : 'https://schema.org/PreOrder'
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: property.city,
          addressRegion: 'Haryana',
          addressCountry: 'IN'
        }
      });
    }

    // BreadcrumbList structured data
    let breadcrumbSchema = document.getElementById('schema-breadcrumb');
    if (!breadcrumbSchema) {
      breadcrumbSchema = document.createElement('script');
      breadcrumbSchema.id = 'schema-breadcrumb';
      breadcrumbSchema.type = 'application/ld+json';
      document.head.appendChild(breadcrumbSchema);
    }
    breadcrumbSchema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/index.html` },
        { '@type': 'ListItem', position: 2, name: 'Properties', item: `${window.location.origin}/properties.html` },
        { '@type': 'ListItem', position: 3, name: property.projectName }
      ]
    });

    let faqSchema = document.getElementById('schema-faq');
    if (property.faq && property.faq.length) {
      if (!faqSchema) {
        faqSchema = document.createElement('script');
        faqSchema.id = 'schema-faq';
        faqSchema.type = 'application/ld+json';
        document.head.appendChild(faqSchema);
      }
      faqSchema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: property.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      });
    } else if (faqSchema) {
      faqSchema.remove();
    }
  }

  function safeImageUrl(src) {
    return src && sec.isSafeUrl && sec.isSafeUrl(src) ? src : 'assets/images/placeholder-property.jpg';
  }

  function renderHero(property) {
    const hero = document.getElementById('property-hero');
    if (!hero) return;

    const price = property.priceDisplay || utils.formatPriceLabel(property.startingPrice);
    const waMessage = `Hi, I'm interested in ${property.projectName} at ${property.location}. Please share more details.`;
    const waLink = utils.buildWhatsAppLink(property.whatsappNumber || cfg.whatsappNumber, waMessage);
    const phoneLink = utils.buildPhoneLink(property.phone || cfg.phone);

    hero.innerHTML = `
      <div class="hero-bg hero-bg-video">
        <video autoplay muted loop playsinline preload="auto" aria-hidden="true">
          <source src="videos/hero.webm" type="video/webm">
        </video>
      </div>
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="hero-content">
          <span class="badge badge-light mb-sm">${utils.escapeHtml(property.propertyType)}</span>
          <h1 class="hero-title">${utils.escapeHtml(property.projectName)}</h1>
          <p class="hero-lead">${utils.escapeHtml(property.location)} • ${utils.escapeHtml(property.configuration)}</p>
          <div class="hero-actions">
            <a href="#enquiry" class="btn btn-primary btn-lg">Schedule Site Visit</a>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-lg">${ICONS.whatsapp || 'WhatsApp'}</a>
            <a href="${phoneLink}" class="btn btn-white btn-lg">${ICONS.phone || 'Call'} Call Now</a>
          </div>
          <div class="hero-stats mt-xl">
            <div><div class="stat-value">${utils.escapeHtml(price)}</div><div class="stat-label">Starting Price</div></div>
            <div><div class="stat-value">${utils.escapeHtml(property.status)}</div><div class="stat-label">Status</div></div>
            <div><div class="stat-value">${utils.escapeHtml(property.possession || 'N/A')}</div><div class="stat-label">Possession</div></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuickInfo(property) {
    const container = document.getElementById('quick-info');
    if (!container) return;

    const size = property.minimumSize && property.maximumSize
      ? `${property.minimumSize}-${property.maximumSize} ${property.sizeUnit}`
      : `${property.minimumSize || property.maximumSize || ''} ${property.sizeUnit || ''}`;

    const items = [
      { label: 'Property Type', value: property.propertyType },
      { label: 'Starting Price', value: property.priceDisplay || utils.formatPriceLabel(property.startingPrice) },
      { label: 'Size', value: size },
      { label: 'Configuration', value: property.configuration },
      { label: 'Status', value: property.status },
      { label: 'Possession', value: property.possession || 'On Request' },
      { label: 'Developer', value: property.developer || 'On Request' },
      { label: 'Location', value: property.location }
    ];

    container.innerHTML = `
      <div class="enquiry-card">
        <h3 class="enquiry-card-title">Quick Information</h3>
        <div class="info-grid">
          ${items.map(item => `
            <div class="info-item">
              <span class="info-label">${utils.escapeHtml(item.label)}</span>
              <span class="info-value">${utils.escapeHtml(item.value || 'On Request')}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderAbout(property) {
    const container = document.getElementById('about-project');
    if (!container) return;
    container.innerHTML = `<h2 class="section-title mb-md">About ${utils.escapeHtml(property.projectName)}</h2><p class="text-body">${utils.escapeHtml(property.fullDescription || property.shortDescription || '')}</p>`;
  }

  function renderHighlights(property) {
    const container = document.getElementById('highlights');
    if (!container || !property.highlights || !property.highlights.length) {
      if (container) container.innerHTML = '';
      return;
    }
    container.innerHTML = `
      <h2 class="section-title mb-md">Highlights</h2>
      <ul class="feature-list">
        ${property.highlights.map(h => `
          <li><span class="feature-icon">${ICONS.check || '✓'}</span>${utils.escapeHtml(h)}</li>
        `).join('')}
      </ul>
    `;
  }

  function renderAmenities(property) {
    const container = document.getElementById('amenities');
    if (!container || !property.amenities || !property.amenities.length) {
      if (container) container.innerHTML = '';
      return;
    }
    container.innerHTML = `
      <h2 class="section-title mb-md">Amenities</h2>
      <div class="amenities-grid">
        ${property.amenities.map(a => `
          <div class="amenity-item"><span class="amenity-icon">${ICONS.check || '✓'}</span><span>${utils.escapeHtml(a)}</span></div>
        `).join('')}
      </div>
    `;
  }

  function renderGallery(property) {
    const container = document.getElementById('gallery-grid');
    const section = document.getElementById('gallery-section');
    function hide() {
      if (container) container.innerHTML = '';
      if (section) section.classList.add('hidden');
    }

    if (!container || !property.gallery || !property.gallery.length) {
      hide();
      return;
    }

    const images = property.gallery
      .filter(src => sec.isSafeUrl && sec.isSafeUrl(src))
      .map((src, i) => ({ src, alt: `${property.projectName} image ${i + 1}`, caption: `${property.projectName} - ${i + 1}` }));

    if (!images.length) {
      hide();
      return;
    }

    if (section) section.classList.remove('hidden');

    container.innerHTML = `
      ${images.map((img, i) => `
        <button class="gallery-item ${i === 0 ? 'gallery-main' : ''}" data-lightbox-gallery data-index="${i}" aria-label="View ${utils.escapeHtml(img.alt)}">
          <img src="${img.src}" alt="${utils.escapeHtml(img.alt)}" loading="lazy" width="600" height="450">
        </button>
      `).join('')}
    `;

    container.querySelectorAll('[data-lightbox-gallery]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index, 10) || 0;
        if (window.LIGHTBOX) window.LIGHTBOX.openGallery(images, idx);
      });
    });
  }

  function renderFloorPlans(property) {
    const container = document.getElementById('floor-plans');
    const section = document.getElementById('floor-plans-section');
    function hide() {
      if (container) container.innerHTML = '';
      if (section) section.classList.add('hidden');
    }

    if (!container || !property.floorPlans || !property.floorPlans.length) {
      hide();
      return;
    }

    const images = property.floorPlans
      .filter(src => sec.isSafeUrl && sec.isSafeUrl(src))
      .map((src, i) => ({ src, alt: `${property.projectName} floor plan ${i + 1}`, caption: `Floor Plan ${i + 1}` }));

    if (!images.length) {
      hide();
      return;
    }

    if (section) section.classList.remove('hidden');

    container.innerHTML = `
      <h2 class="section-title mb-md">Floor Plans</h2>
      <div class="gallery-grid">
        ${images.map((img, i) => `
          <button class="gallery-item" data-floorplan data-index="${i}" aria-label="View ${utils.escapeHtml(img.alt)}">
            <img src="${img.src}" alt="${utils.escapeHtml(img.alt)}" loading="lazy" width="600" height="450">
            <span class="gallery-caption">${utils.escapeHtml(img.caption)}</span>
          </button>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('[data-floorplan]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index, 10) || 0;
        if (window.LIGHTBOX) window.LIGHTBOX.openGallery(images, idx);
      });
    });
  }

  function renderLocation(property) {
    const container = document.getElementById('location-section');
    if (!container) return;

    const mapSrc = cfg.googleMapsEmbed || '';
    const isSafeMap = mapSrc && sec.isSafeUrl && sec.isSafeUrl(mapSrc);
    const nearby = property.nearby && property.nearby.length
      ? property.nearby.map(n => `<li>${utils.escapeHtml(n)}</li>`).join('')
      : '';

    if (!isSafeMap && !nearby) {
      container.classList.add('hidden');
      return;
    }

    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="section-label">Location</span>
          <h2 class="section-title">${utils.escapeHtml(property.location)}</h2>
        </div>
        <div class="location-grid">
          ${isSafeMap ? `
          <div class="map-wrapper">
            <iframe src="${mapSrc}" width="100%" height="360" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Location map"></iframe>
          </div>` : ''}
          ${nearby ? `
          <div class="nearby-card">
            <h3 class="enquiry-card-title">Nearby</h3>
            <ul class="nearby-list">${nearby}</ul>
          </div>` : ''}
        </div>
      </div>
    `;
  }

  function renderFAQ(property) {
    const container = document.getElementById('faq-section');
    if (!container) return;
    if (!property.faq || !property.faq.length) {
      container.classList.add('hidden');
      container.innerHTML = '';
      return;
    }

    container.classList.remove('hidden');
    const chevron = ICONS.chevronDown || '';
    container.innerHTML = `
      <div class="container">
        <div class="section-header">
          <span class="section-label">FAQ</span>
          <h2 id="faq-heading" class="section-title">Questions about ${utils.escapeHtml(property.projectName)}</h2>
        </div>
        <div class="accordion" style="max-width: 800px; margin: 0 auto;">
          ${property.faq.map((item, i) => `
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false" id="faq-q-${i}">
                <span>${utils.escapeHtml(item.q)}</span>
                ${chevron}
              </button>
              <div class="accordion-panel">
                <p>${utils.escapeHtml(item.a)}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const accordion = item.closest('.accordion');
        const isOpen = item.classList.contains('open');
        accordion.querySelectorAll('.accordion-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          const btn = openItem.querySelector('.accordion-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function renderRERA(property) {
    const container = document.getElementById('rera-section');
    if (!container) return;
    if (!property.reraNumber) {
      container.classList.add('hidden');
      return;
    }
    container.innerHTML = `
      <div class="container">
        <div class="rera-card">
          <h3 class="enquiry-card-title">RERA Information</h3>
          <p class="text-body">This project is registered under RERA. Registration number: <strong>${utils.escapeHtml(property.reraNumber)}</strong>.</p>
        </div>
      </div>
    `;
  }

  function renderStickyCTA(property) {
    const bar = document.getElementById('sticky-mobile-cta');
    if (!bar) return;

    const waMessage = `Hi, I'm interested in ${property.projectName} at ${property.location}. Please share more details.`;
    const waLink = utils.buildWhatsAppLink(property.whatsappNumber || cfg.whatsappNumber, waMessage);
    const phoneLink = utils.buildPhoneLink(property.phone || cfg.phone);

    bar.innerHTML = `
      <a href="${phoneLink}" class="btn btn-secondary btn-sm">${ICONS.phone || 'Call'}</a>
      <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn header-btn-whatsapp btn-sm">${ICONS.whatsapp || 'WhatsApp'}</a>
      <a href="#enquiry" class="btn btn-primary btn-sm">Enquire</a>
    `;
  }

  function populateEnquiryForm(property) {
    const field = document.getElementById('property-field');
    if (field) {
      field.value = `${property.projectName} (${property.location})`;
      field.readOnly = true;
    }
  }

  function start() {
    if (document.querySelector('[data-property-detail]')) {
      loadPropertyData();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
