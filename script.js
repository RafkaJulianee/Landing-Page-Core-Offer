(function () {
  'use strict';

  function setupMobileMenu() {
    var toggleBtn = document.getElementById('menu-toggle');
    var mobileMenu = document.getElementById('mobile-menu');
    if (!toggleBtn || !mobileMenu) return;

    function closeMenu(returnFocus) {
      mobileMenu.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus) {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener('click', function () {
      var isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      mobileMenu.hidden = isOpen;
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu(true);
      }
    });
  }

  function setupOpsTabs() {
    var tabs = document.querySelectorAll('.ops-tab');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('aria-controls');

        tabs.forEach(function (other) {
          var isSelected = other === tab;
          other.setAttribute('aria-selected', String(isSelected));
          other.classList.toggle('is-active', isSelected);

          var panelId = other.getAttribute('aria-controls');
          var panel = panelId ? document.getElementById(panelId) : null;
          if (panel) {
            panel.hidden = panelId !== targetId;
          }
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupMobileMenu();
    setupOpsTabs();
  });
})();
