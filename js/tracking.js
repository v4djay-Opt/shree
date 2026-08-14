/**
 * Tracking / UTM helpers for ad landing page support.
 * Captures UTM parameters on first visit and preserves them for the session.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const sec = window.SECURITY || {};
  const UTM_STORAGE_KEY = 'shree_utms';
  const MAX_UTM_LEN = 120;

  function sanitizeUtmValue(value) {
    if (typeof sec.sanitizeUtm === 'function') return sec.sanitizeUtm(value);
    if (value == null) return '';
    return String(value).trim().slice(0, MAX_UTM_LEN).replace(/[^a-zA-Z0-9_\-./:?=&%]/g, '');
  }

  function captureUTMs() {
    try {
      const params = new URLSearchParams(window.location.search);
      const utms = {};
      (cfg.utmParams || []).forEach(key => {
        if (typeof sec.isValidUtmKey === 'function' && !sec.isValidUtmKey(key)) return;
        const raw = params.get(key);
        if (raw) {
          const value = sanitizeUtmValue(raw);
          if (value) utms[key] = value;
        }
      });

      if (Object.keys(utms).length > 0) {
        sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utms));
      }

      return utms;
    } catch (e) {
      // sessionStorage may be disabled in private mode
      return {};
    }
  }

  function getStoredUTMs() {
    try {
      const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
      if (!stored) return {};
      const parsed = JSON.parse(stored);
      const utms = {};
      Object.keys(parsed).forEach(key => {
        if (typeof sec.isValidUtmKey === 'function' && !sec.isValidUtmKey(key)) return;
        const value = sanitizeUtmValue(parsed[key]);
        if (value) utms[key] = value;
      });
      return utms;
    } catch (e) {
      return {};
    }
  }

  function appendUTMsToForms() {
    const utms = { ...getStoredUTMs(), ...captureUTMs() };
    if (!Object.keys(utms).length) return;

    document.querySelectorAll('form').forEach(form => {
      Object.entries(utms).forEach(([key, value]) => {
        if (!form.querySelector(`input[name="${key}"]`)) {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value;
          form.appendChild(input);
        }
      });
    });
  }

  function appendUTMsToLinks() {
    const utms = getStoredUTMs();
    if (!Object.keys(utms).length) return;

    const qs = Object.entries(utms)
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
      .join('&');

    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('https://wa.me')) return;
      if (href.indexOf('?') > -1) return;
      if (href.indexOf('utm_') > -1) return;
      if (typeof sec.isSafeUrl === 'function' && !sec.isSafeUrl(href)) return;

      link.setAttribute('href', `${href}?${qs}`);
    });
  }

  function init() {
    captureUTMs();
    appendUTMsToForms();
    appendUTMsToLinks();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
