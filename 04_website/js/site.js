/* Inhaltsseite: dezentes Einblenden beim Scrollen. Ohne JS bleibt alles sichtbar. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduziert = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduziert || !('IntersectionObserver' in window)) return;

  var site = document.getElementById('site');
  if (!site) return;

  // Gestaffelte Gruppen: jedem Kind eine Verzögerungsstufe geben
  site.querySelectorAll('[data-stagger]').forEach(function (gruppe) {
    Array.prototype.forEach.call(gruppe.children, function (kind, i) {
      kind.style.setProperty('--i', String(i % 4));
    });
  });

  var ziele = site.querySelectorAll('.rv, .titel, .mark');
  root.classList.add('js');

  var io = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  // Auftakt etwas verzögert, damit der Titel nach dem Intro-Weiss auftaucht
  ziele.forEach(function (el) { io.observe(el); });
})();

// Faden: zeigt, in welchem Segment man ist, und verbindet die Abschnitte mit einer Linie.
(function () {
  var faden = document.getElementById('faden');
  if (!faden) return;
  var punkte = [].slice.call(faden.querySelectorAll('li'));
  var ziele = punkte.map(function (li) { return document.querySelector(li.querySelector('a').getAttribute('href')); });
  var liste = faden.querySelector('ol'), site = document.getElementById('site');
  function stand() {
    var mitte = innerHeight * 0.5, jetzt = -1;
    ziele.forEach(function (z, i) { if (z && z.getBoundingClientRect().top <= mitte) jetzt = i; });
    punkte.forEach(function (li, i) { li.classList.toggle('jetzt', i === jetzt); li.classList.toggle('durch', i < jetzt); });
    liste.style.setProperty('--weit', jetzt <= 0 ? 0 : jetzt / (punkte.length - 1));
    var r = site.getBoundingClientRect();
    faden.classList.toggle('da', r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.5);
  }
  addEventListener('scroll', stand, { passive: true }); addEventListener('resize', stand); stand();
})();

