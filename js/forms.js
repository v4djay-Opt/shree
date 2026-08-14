/**
 * Form handling, validation and submission architecture.
 * Supports FormSubmit.co, Web3Forms, custom endpoint or CRM webhook.
 * Captures UTM parameters for analytics context.
 */

(function () {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const utils = window.UTILS || {};
  const sec = window.SECURITY || {};

  // ============================================================
  // Constants
  // ============================================================
  const MAX_NAME_LEN = 80;
  const MAX_PHONE_LEN = 22;
  const MAX_EMAIL_LEN = 120;
  const MAX_MESSAGE_LEN = 800;
  const MAX_FIELD_LEN = 200;

  // ============================================================
  // Form validation helpers
  // ============================================================
  function isValidPhone(value) {
    if (typeof sec.validatePhone === 'function') {
      return sec.validatePhone(value);
    }
    const digits = String(value).replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 && /^[\+]?[0-9\s\-]{10,22}$/.test(value);
  }

  function isValidEmail(value) {
    if (typeof sec.validateEmail === 'function') {
      return sec.validateEmail(value);
    }
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function sanitizeText(value, maxLen) {
    if (value == null) return '';
    let str = String(value).trim();
    if (sec.stripControlChars) str = sec.stripControlChars(str);
    if (str.length > maxLen) str = str.slice(0, maxLen);
    return str;
  }

  function setError(input, message) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
    let error = formGroup.querySelector('.form-error');
    if (!error) {
      error = document.createElement('div');
      error.className = 'form-error';
      formGroup.appendChild(error);
    }
    error.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
    const error = formGroup.querySelector('.form-error');
    if (error) error.textContent = '';
    input.removeAttribute('aria-invalid');
  }

  function clearAllErrors(form) {
    form.querySelectorAll('.form-error').forEach(el => el.textContent = '');
    form.querySelectorAll('[aria-invalid="true"]').forEach(el => el.removeAttribute('aria-invalid'));
  }

  function validateForm(form) {
    let valid = true;
    clearAllErrors(form);

    // Honeypot: if the hidden field is filled, silently reject
    const honeypotField = cfg.forms && cfg.forms.honeypotField ? cfg.forms.honeypotField : 'website';
    const honeypot = form.querySelector(`[name="${honeypotField}"]`);
    if (honeypot && honeypot.value.trim() !== '') {
      console.warn('Honeypot triggered');
      return false;
    }

    form.querySelectorAll('input, select, textarea').forEach(input => {
      if (input.name === honeypotField) return;

      let value = input.value.trim();
      if (input.maxLength && value.length > input.maxLength) {
        value = value.slice(0, input.maxLength);
        input.value = value;
      }

      if (input.hasAttribute('required') && !value) {
        setError(input, 'This field is required');
        valid = false;
      }

      if (input.type === 'tel' && value && !isValidPhone(value)) {
        setError(input, 'Please enter a valid phone number');
        valid = false;
      }

      if (input.type === 'email' && value && !isValidEmail(value)) {
        setError(input, 'Please enter a valid email address');
        valid = false;
      }
    });

    return valid;
  }

  // ============================================================
  // Submission backends
  // ============================================================
  function sanitizeDataValue(value) {
    if (value == null) return '';
    return sanitizeText(value, MAX_FIELD_LEN);
  }

  function collectFormData(form) {
    const data = new FormData(form);
    const obj = {};
    data.forEach((value, key) => {
      if (obj[key]) {
        if (!Array.isArray(obj[key])) obj[key] = [obj[key]];
        obj[key].push(sanitizeDataValue(value));
      } else {
        obj[key] = sanitizeDataValue(value);
      }
    });

    // Append sanitized UTM tags and page context
    const utms = typeof utils.getUTMTags === 'function' ? utils.getUTMTags() : {};
    obj.utm_source = sanitizeDataValue(utms.utm_source);
    obj.utm_medium = sanitizeDataValue(utms.utm_medium);
    obj.utm_campaign = sanitizeDataValue(utms.utm_campaign);
    obj.utm_content = sanitizeDataValue(utms.utm_content);
    obj.utm_term = sanitizeDataValue(utms.utm_term);
    obj.page_url = sanitizeText(window.location.href, 300);
    obj.submitted_at = new Date().toISOString();

    return obj;
  }

  function submitForm(form, data) {
    const settings = cfg.forms || {};

    // 1. FormSubmit.co integration
    if (settings.useFormSubmit && settings.formSubmitEmail) {
      form.action = `https://formsubmit.co/${encodeURIComponent(settings.formSubmitEmail)}`;
      form.method = 'POST';
      return true;
    }

    // 2. Web3Forms integration
    if (settings.useWeb3Forms && settings.web3FormsKey) {
      return submitToWeb3Forms(form, data, settings.web3FormsKey);
    }

    // 3. Custom endpoint / CRM webhook
    if (settings.customEndpoint || settings.crmEndpoint) {
      const endpoint = settings.customEndpoint || settings.crmEndpoint;
      if (!isValidEndpoint(endpoint)) {
        showFormMessage(form, 'Invalid submission endpoint.', 'error');
        return false;
      }
      return submitToCustomEndpoint(data, endpoint);
    }

    // 4. Default fallback: WhatsApp redirect
    fallbackSubmission(form, data);
    return false;
  }

  function isValidEndpoint(endpoint) {
    if (typeof endpoint !== 'string') return false;
    if (!endpoint.startsWith('/') && !endpoint.startsWith('https://')) return false;
    try {
      const url = new URL(endpoint, window.location.href);
      return url.protocol === 'https:' || url.protocol === window.location.protocol;
    } catch (e) {
      return endpoint.indexOf('..') === -1 && /^[\w\-.\/?:=&%]+$/.test(endpoint);
    }
  }

  async function submitToWeb3Forms(form, data, accessKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          ...data
        })
      });
      const result = await response.json();
      if (result.success) {
        redirectToThankYou();
      } else {
        showFormMessage(form, 'Submission failed. Please try again or contact us directly.', 'error');
      }
    } catch (error) {
      console.error(error);
      showFormMessage(form, 'Network error. Please try again.', 'error');
    }
    return false;
  }

  async function submitToCustomEndpoint(data, endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (response.ok) {
        redirectToThankYou();
      } else {
        throw new Error('Server responded with ' + response.status);
      }
    } catch (error) {
      console.error(error);
      alert('Unable to submit. Please call or WhatsApp us directly.');
    }
    return false;
  }

  function fallbackSubmission(form, data) {
    const name = sanitizeText(data.name, MAX_NAME_LEN) || '';
    const phone = sanitizeText(data.phone || data.mobile, MAX_PHONE_LEN) || '';
    const message = sanitizeText(data.message || data.requirement || data.interest, MAX_MESSAGE_LEN) || '';

    const waMessage = `Hi, I am ${name}. I want to enquire about ${message}. Please contact me at ${phone}.`;
    const waLink = utils.buildWhatsAppLink(cfg.whatsappNumber, waMessage);

    if (waLink && waLink.startsWith('https://wa.me/')) {
      window.open(waLink, '_blank', 'noopener,noreferrer');
    }

    redirectToThankYou(1500);
  }

  function showFormMessage(form, message, type) {
    const container = form.querySelector('.form-message') || document.createElement('div');
    container.className = `form-message ${type === 'error' ? 'form-error' : 'form-success'}`;
    container.textContent = message;
    if (!form.querySelector('.form-message')) {
      form.appendChild(container);
    }
  }

  function redirectToThankYou(delay) {
    const qs = typeof utils.getUTMString === 'function' ? utils.getUTMString('?') : '';
    const target = `thank-you.html${qs}`;
    if (delay) {
      setTimeout(() => { window.location.href = target; }, delay);
    } else {
      window.location.href = target;
    }
  }

  // ============================================================
  // Bind all forms
  // ============================================================
  function bindForms() {
    document.querySelectorAll('form[data-validate]').forEach(form => {
      // Apply safe max lengths to all text inputs
      form.querySelectorAll('input[type="text"], input[type="tel"], input[type="email"]').forEach(input => {
        if (!input.maxLength) {
          if (input.type === 'tel') input.maxLength = MAX_PHONE_LEN;
          else if (input.type === 'email') input.maxLength = MAX_EMAIL_LEN;
          else input.maxLength = MAX_FIELD_LEN;
        }
      });
      form.querySelectorAll('textarea').forEach(textarea => {
        if (!textarea.maxLength) textarea.maxLength = MAX_MESSAGE_LEN;
      });

      // Ensure honeypot exists
      const honeypotField = cfg.forms && cfg.forms.honeypotField ? cfg.forms.honeypotField : 'website';
      if (!form.querySelector(`[name="${honeypotField}"]`)) {
        const honeypot = document.createElement('input');
        honeypot.type = 'text';
        honeypot.name = honeypotField;
        honeypot.className = 'sr-only';
        honeypot.tabIndex = -1;
        honeypot.autocomplete = 'off';
        honeypot.setAttribute('aria-hidden', 'true');
        form.appendChild(honeypot);
      }

      form.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!validateForm(form)) {
          const firstError = form.querySelector('[aria-invalid="true"]');
          firstError?.focus();
          return;
        }

        const data = collectFormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.dataset.originalText = submitBtn.textContent;
          submitBtn.textContent = 'Please wait...';
        }

        const allowDefault = submitForm(form, data);

        if (!allowDefault && submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalText;
        }
      });
    });

    // Real-time error clearing
    document.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => clearError(input));
    });
  }

  document.addEventListener('DOMContentLoaded', bindForms);
})();
