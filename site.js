// Shared behaviour for the v2 previews: header shadow, menus, mobile drawer, tabs, video, reveal, sticky bar.
(function () {
  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.sticky-bar');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
    if (bar) bar.classList.toggle('show', window.scrollY > 620 && window.innerHeight + window.scrollY < document.body.scrollHeight - 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // dropdown menus: hover works in CSS; click and Escape for touch and keyboard
  document.querySelectorAll('.has-menu > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var box = btn.parentElement, open = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      e.stopPropagation();
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.has-menu.open').forEach(function (b) { b.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-menu.open').forEach(function (b) { b.classList.remove('open'); });
    var d = document.querySelector('.drawer.open'); if (d) d.classList.remove('open');
  });

  // mobile drawer
  var drawer = document.querySelector('.drawer');
  var burger = document.querySelector('.burger');
  if (drawer && burger) {
    burger.addEventListener('click', function () { drawer.classList.add('open'); });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('.close') || e.target.closest('a')) drawer.classList.remove('open');
    });
  }

  // tabs
  document.querySelectorAll('[data-tabs]').forEach(function (tabs) {
    var buttons = tabs.querySelectorAll('.tablist button');
    var panels = tabs.querySelectorAll('.panel');
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () {
        buttons.forEach(function (x, j) { x.setAttribute('aria-selected', i === j); });
        panels.forEach(function (p, j) { p.hidden = i !== j; });
      });
    });
  });

  // click-to-play video (YouTube or Vimeo)
  document.querySelectorAll('.player').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = b.dataset.yt
        ? 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0'
        : 'https://player.vimeo.com/video/' + b.dataset.vimeo + '?autoplay=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = b.getAttribute('aria-label') || 'Video';
      b.appendChild(f);
    }, { once: true });
  });

  // preview contact forms compose an email instead of posting anywhere
  document.querySelectorAll('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = [];
      new FormData(form).forEach(function (v, k) { if (v) lines.push(k + ': ' + v); });
      location.href = 'mailto:' + form.dataset.mailto + '?subject=' + encodeURIComponent('Website inquiry') + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  });

  // jump bar: mark the section being read
  var jump = document.querySelector('.jump');
  if (jump && 'IntersectionObserver' in window) {
    var jl = {};
    jump.querySelectorAll('a').forEach(function (a) { jl[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(jl).forEach(function (k) { jl[k].classList.toggle('on', k === en.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(jl).forEach(function (k) { var el = document.getElementById(k); if (el) spy.observe(el); });
  }
  // a link to something inside a closed fold opens it
  function openTarget() {
    var el = location.hash && document.querySelector(location.hash);
    var d = el && el.closest('details'); if (d) d.open = true;
  }
  window.addEventListener('hashchange', openTarget); openTarget();

  // gentle reveal on scroll
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var items = document.querySelectorAll('.section .head, .section .split, .cards > *, .choose > *, .steps > li, .stat, .quotes > *, .quote.lead, .cta-band, .faq, .tabs');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el, i) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      el.style.transitionDelay = (el.parentElement.matches('.cards,.choose,.steps,.stats,.quotes') ? (Array.prototype.indexOf.call(el.parentElement.children, el) % 4) * 80 : 0) + 'ms';
      io.observe(el);
    });
  }
})();
