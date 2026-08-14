/**
 * Initialise property listing page.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    if (window.PROPERTIES && window.PROPERTIES.initPropertyListing) {
      window.PROPERTIES.initPropertyListing();
    }
  });
})();
