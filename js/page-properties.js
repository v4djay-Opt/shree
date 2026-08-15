/**
 * Initialise property listing page.
 */

(function () {
  'use strict';

  function start() {
    if (window.PROPERTIES && window.PROPERTIES.initPropertyListing) {
      window.PROPERTIES.initPropertyListing();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
