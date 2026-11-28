/* WYNES CONSULTING — site interactions (vanilla JS, no dependencies)
   1. Mobile hamburger menu
   2. Compact header on scroll
   3. Fade-in on scroll
   4. Current year in the footer copyright */
(function () {
  'use strict';

  /* 4. Copyright year — HTML keeps "2023" as the no-JS fallback */
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.js-year').forEach(function (el) { el.textContent = year; });

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');

  /* 1. Mobile menu */
  if (header && toggle) {
    var setOpen = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });
    // Close with Escape and return focus to the button
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Close when clicking outside the header
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
    });
    // Reset when resizing up to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  /* 2. Compact header once scrolled */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 3. Fade-in on scroll */
  var items = document.querySelectorAll('.reveal');
  var finish = function (el) {
    // Once revealed, drop the reveal classes so the element's own hover transitions apply
    el.addEventListener('transitionend', function done(e) {
      if (e.propertyName !== 'opacity') return;
      el.classList.remove('reveal', 'is-visible');
      el.removeEventListener('transitionend', done);
    });
    el.classList.add('is-visible');
  };

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) { el.classList.remove('reveal'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        finish(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) { io.observe(el); });
})();
