// Movement Medical only (the shared behaviour is site.js). Kept in a file, never inline, so the pages'
// content security policy can refuse every script that is not one of the site's own files.
(function () {
  // menu: while it is open the page behind it cannot scroll, and focus moves into it
  var d = document.querySelector('.drawer'), b = document.querySelector('.burger');
  if (d && b && window.MutationObserver) {
    new MutationObserver(function () {
      var o = d.classList.contains('open');
      document.documentElement.classList.toggle('menu-open', o);
      b.setAttribute('aria-expanded', o);
      if (o) { var c = d.querySelector('.close'); if (c) c.focus(); }
      else if (d.contains(document.activeElement)) { b.focus(); }
    }).observe(d, { attributes: true, attributeFilter: ['class'] });
  }
  // print buttons
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });
})();
