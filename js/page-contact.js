/**
 * Populate contact page details from central config.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const cfg = window.SITE_CONFIG || {};
    const utils = window.UTILS || {};
    const sec = window.SECURITY || {};

    if (cfg.phone) {
      const phoneLink = document.querySelector('[data-contact="phone"]');
      if (phoneLink && utils.buildPhoneLink) {
        phoneLink.href = utils.buildPhoneLink(cfg.phone);
        const valueEl = phoneLink.querySelector('.contact-card-value');
        if (valueEl) valueEl.textContent = cfg.phone;
      }
    }

    if (cfg.phoneAlt) {
      const phoneAltLink = document.querySelector('[data-contact="phone-alt"]');
      if (phoneAltLink && utils.buildPhoneLink) {
        phoneAltLink.href = utils.buildPhoneLink(cfg.phoneAlt);
        const valueEl = phoneAltLink.querySelector('.contact-card-value');
        if (valueEl) valueEl.textContent = cfg.phoneAlt;
      }
    }

    if (cfg.whatsappNumber) {
      const waLink = document.querySelector('a[href^="https://wa.me"]');
      if (waLink && utils.buildWhatsAppLink) {
        const waText = 'Hi, I want to know more about your real estate and interior services.';
        const newHref = utils.buildWhatsAppLink(cfg.whatsappNumber, waText);
        if (sec.isSafeUrl ? sec.isSafeUrl(newHref) : newHref.startsWith('https://wa.me/')) {
          waLink.href = newHref;
          const valueEl = waLink.querySelector('.contact-card-value');
          if (valueEl) valueEl.textContent = cfg.whatsappNumber;
        }
      }
    }

    if (cfg.email) {
      const emailLink = document.querySelector('a[href^="mailto:"]');
      if (emailLink) {
        emailLink.href = 'mailto:' + cfg.email;
        const valueEl = emailLink.querySelector('.contact-card-value');
        if (valueEl) valueEl.textContent = cfg.email;
      }
    }

    if (cfg.address) {
      const addressValue = document.querySelector('.contact-card:not(a) .contact-card-value');
      if (addressValue) addressValue.textContent = cfg.address;
    }

    if (cfg.businessHours) {
      const hours = document.querySelector('.business-hours p');
      if (hours) hours.textContent = cfg.businessHours;
    }

    if (cfg.googleMapsEmbed) {
      const map = document.querySelector('iframe[src*="google.com/maps"]');
      if (map && (!sec.isSafeUrl || sec.isSafeUrl(cfg.googleMapsEmbed))) {
        map.src = cfg.googleMapsEmbed;
      }
    }
  });
})();
