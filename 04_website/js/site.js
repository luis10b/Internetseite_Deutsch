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

  // Auftakt: sobald auch nur ein Streifen im Bild ist, entsteht alles zusammen (Licht, Kerze, Titel gestaffelt). Kein Warten auf eine Schwelle.
  var auf = document.getElementById('auftakt');
  ziele.forEach(function (el) { if (!(auf && auf.contains(el))) io.observe(el); });
  if (auf) {
    var io2 = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      auf.classList.add('in'); [].forEach.call(auf.querySelectorAll('.rv, .titel'), function (el) { el.classList.add('in'); });
      io2.disconnect();
    }, { threshold: 0.001 });
    io2.observe(auf);
  }
})();

// Kerze: brennt beim Scrollen ab. Die Flamme sitzt zwischen zwei Haltepunkten (Abschnitten) im gleichen Verhältnis wie die Seite zwischen deren Oberkanten.
(function () {
  var faden = document.getElementById('faden');
  if (!faden) return;
  var punkte = [].slice.call(faden.querySelectorAll('li'));
  var ziele = punkte.map(function (li) { return document.querySelector(li.querySelector('a').getAttribute('href')); });
  var site = document.getElementById('site'), n = punkte.length, wartet = false;
  function stand() {
    wartet = false;
    var mitte = innerHeight * 0.5, jetzt = -1, tops = ziele.map(function (z) { return z ? z.getBoundingClientRect().top : Infinity; });
    tops.forEach(function (t, i) { if (t <= mitte) jetzt = i; });
    var f = 0;   // Lesestand in Haltepunkt-Einheiten 0 … n-1
    if (jetzt >= 0) { f = jetzt; if (jetzt < n - 1) f += Math.min(1, Math.max(0, (mitte - tops[jetzt]) / Math.max(1, tops[jetzt + 1] - tops[jetzt]))); }
    punkte.forEach(function (li, i) { li.classList.toggle('jetzt', i === jetzt); li.classList.toggle('durch', i < jetzt); });
    faden.style.setProperty('--weit', (f / (n - 1)).toFixed(4));
    var r = site.getBoundingClientRect();
    faden.classList.toggle('da', r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.5);
  }
  function plane() { if (!wartet) { wartet = true; requestAnimationFrame(stand); } }
  addEventListener('scroll', plane, { passive: true }); addEventListener('resize', plane); stand();
  // Im Saal (Vollbild) gehört der Bildschirm dem Saal: die Kerze tritt zurück
  document.addEventListener('saal-zustand', function (e) { faden.classList.toggle('aus', !!e.detail && e.detail.zustand !== 'zu'); });
})();
