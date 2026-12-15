// Menu dropdown, header bar that slides away on scroll, footer year.
// If this script doesn't load, the section links show as a plain list under the bar.
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('.site-nav');
  var btn = document.querySelector('.menu-btn');
  var tabs = document.getElementById('site-tabs');
  var bar = document.querySelector('.header-bar');

  // ----- Menu dropdown -----
  if (nav && btn && tabs) {
    var isOpen = function () { return tabs.classList.contains('open'); };
    var setOpen = function (open) {
      tabs.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    btn.addEventListener('click', function () { setOpen(!isOpen()); });

    // Choosing a link closes the menu
    tabs.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    // Clicking anywhere outside the button and panel closes it
    document.addEventListener('click', function (e) {
      if (isOpen() && !nav.contains(e.target)) setOpen(false);
    });

    // Tabbing out of the last link closes it, so it never sits over the page unattended
    nav.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // ----- Header bar: hide after scrolling down, show again only back at the top -----
  if (bar) {
    var HIDE_AFTER = 80;   // px scrolled before the bar slides away
    var SHOW_BELOW = 10;   // px from the top before it comes back
    var hidden = false;
    var ticking = false;

    var update = function () {
      ticking = false;
      var y = window.scrollY;
      var next = hidden ? y > SHOW_BELOW : y > HIDE_AFTER;
      if (next === hidden) return;
      hidden = next;
      bar.classList.toggle('is-hidden', hidden);
      // inert keeps the name and LinkedIn link out of the tab order while the bar is away
      if (hidden) bar.setAttribute('inert', '');
      else bar.removeAttribute('inert');
    };

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();   // pages restored mid-scroll start with the bar hidden
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
});
