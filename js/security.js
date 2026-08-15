/**
 * Security helpers for Shree Ganesh Realty.
 * Centralises input validation, output encoding and URL safety checks.
 */

(function () {
  'use strict';

  const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'tel:', 'mailto:']);
  const ALLOWED_UTM_KEYS = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']);

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isValidSlug(value) {
    return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && value.length <= 120;
  }

  function isValidUtmKey(key) {
    return typeof key === 'string' && ALLOWED_UTM_KEYS.has(key);
  }

  function sanitizeUtm(value) {
    if (value == null) return '';
    const str = String(value).trim();
    if (str.length > 120) return str.slice(0, 120);
    // Allow common URL-safe characters used in campaign names
    return str.replace(/[^a-zA-Z0-9_\-./:?=&%]/g, '');
  }

  function isSafeUrl(url, allowedProtocols) {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed.toLowerCase().startsWith('javascript:')) return false;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !trimmed.startsWith('//')) {
      return true;
    }
    const protocols = allowedProtocols || SAFE_PROTOCOLS;
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (!protocols.has(parsed.protocol)) return false;
      if (parsed.protocol === 'javascript:') return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function isSameOriginRelative(url) {
    if (typeof url !== 'string') return false;
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.origin === window.location.origin;
    } catch (e) {
      return false;
    }
  }

  function validatePhone(value) {
    const digits = String(value).replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 && /^[\+]?[0-9\s\-]{10,22}$/.test(value);
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function stripControlChars(value) {
    if (value == null) return '';
    return String(value).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  }

  function truncate(value, maxLength) {
    if (value == null) return '';
    const str = String(value).trim();
    return str.length > maxLength ? str.slice(0, maxLength) : str;
  }

  window.SECURITY = {
    escapeHtml,
    isValidSlug,
    isValidUtmKey,
    sanitizeUtm,
    isSafeUrl,
    isSameOriginRelative,
    validatePhone,
    validateEmail,
    stripControlChars,
    truncate,
    ALLOWED_UTM_KEYS: Array.from(ALLOWED_UTM_KEYS)
  };
})();
