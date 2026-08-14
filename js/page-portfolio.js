/**
 * Initialise portfolio filter on the portfolio page.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('#portfolio-grid .portfolio-item');
    if (!buttons.length || !items.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', function () {
        const filter = this.dataset.filter;
        buttons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        items.forEach(item => {
          const categories = (item.dataset.category || '').split(/\s+/);
          if (filter === 'all' || categories.includes(filter)) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });
})();
