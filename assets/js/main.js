(function () {
  'use strict';

  var root = document.documentElement;
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* ----- Tema terang / gelap ----- */
  var themeBtn = document.getElementById('themeToggle');
  var themeLabel = document.getElementById('themeLabel');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, save) {
    root.setAttribute('data-theme', theme);
    var dark = theme === 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', themeBtn.getAttribute(dark ? 'data-aria-light' : 'data-aria-dark'));
    }
    if (themeLabel) { themeLabel.textContent = themeBtn.getAttribute(dark ? 'data-label-light' : 'data-label-dark'); }
    if (metaTheme) { metaTheme.setAttribute('content', dark ? '#090C02' : '#E6EED6'); }
    if (save) { try { localStorage.setItem('kandri-theme', theme); } catch (e) {} }
  }
  if (themeBtn) {
    applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
    themeBtn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ----- Menu seluler ----- */
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  function setMenu(open) {
    nav.className = open ? 'nav is-open' : 'nav';
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', menuBtn.getAttribute(open ? 'data-close' : 'data-open'));
  }
  if (nav && menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(nav.className.indexOf('is-open') === -1);
    });
  }

  /* ----- Menu turun (desktop) ----- */
  function closeSubs(except) {
    each(document.querySelectorAll('.has-sub'), function (li) {
      if (li === except) { return; }
      li.className = 'has-sub';
      var b = li.querySelector('.sub-toggle');
      if (b) { b.setAttribute('aria-expanded', 'false'); }
    });
  }
  each(document.querySelectorAll('.sub-toggle'), function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentNode;
      var open = li.className.indexOf('is-open') === -1;
      closeSubs(li);
      li.className = open ? 'has-sub is-open' : 'has-sub';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest) { return; }
    if (!e.target.closest('.has-sub')) { closeSubs(null); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.keyCode === 27) {
      closeSubs(null);
      if (nav && nav.className.indexOf('is-open') !== -1) { setMenu(false); menuBtn.focus(); }
    }
  });
})();
