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
    var r = site.getBoundingClientRect(), a = ziele[0] ? ziele[0].getBoundingClientRect().top : r.top;   // erst wenn das Titelblatt das Bild deckt
    faden.classList.toggle('da', a < innerHeight * 0.4 && r.bottom > innerHeight * 0.5);
  }
  function plane() { if (!wartet) { wartet = true; requestAnimationFrame(stand); } }
  addEventListener('scroll', plane, { passive: true }); addEventListener('resize', plane); stand();
  // Im Saal (Vollbild) gehört der Bildschirm dem Saal: die Kerze tritt zurück
  document.addEventListener('saal-zustand', function (e) { faden.classList.toggle('aus', !!e.detail && e.detail.zustand !== 'zu'); });
})();

// Lesezeichen-Band: öffnet das Menü, springt zu Abschnitten, zeigt den aktuellen Abschnitt (liest ihn aus der Kerze), tritt im Saal zurück
(function () {
  var lz = document.getElementById('lz'), knopf = document.getElementById('lz-knopf'), menue = document.getElementById('lz-menue'), site = document.getElementById('site'), faden = document.getElementById('faden');
  if (!lz || !knopf || !menue || !site) return;
  var punkte = [].slice.call(menue.querySelectorAll('li')), fPunkte = faden ? [].slice.call(faden.querySelectorAll('li')) : [];
  function auf(offen) {
    lz.classList.toggle('offen', offen); knopf.setAttribute('aria-expanded', offen ? 'true' : 'false'); menue.hidden = false;
    if (offen) { requestAnimationFrame(function () { lz.classList.add('offen'); }); }
    else { setTimeout(function () { if (!lz.classList.contains('offen')) menue.hidden = true; }, 420); }
  }
  knopf.addEventListener('click', function () { auf(!lz.classList.contains('offen')); });
  menue.addEventListener('click', function (e) { if (e.target.closest('a')) auf(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lz.classList.contains('offen')) { auf(false); knopf.focus(); } });
  document.addEventListener('pointerdown', function (e) { if (lz.classList.contains('offen') && !lz.contains(e.target)) auf(false); });
  function lage() {
    var r = site.getBoundingClientRect(), a = document.getElementById('auftakt').getBoundingClientRect().top;
    lz.classList.toggle('da', a < innerHeight * 0.3 && r.bottom > innerHeight * 0.3);
    fPunkte.forEach(function (li, i) { if (punkte[i]) punkte[i].classList.toggle('jetzt', li.classList.contains('jetzt')); });
  }
  addEventListener('scroll', function () { requestAnimationFrame(lage); }, { passive: true }); addEventListener('resize', lage); lage();
  document.addEventListener('saal-zustand', function (e) { var weg = !!e.detail && e.detail.zustand !== 'zu'; lz.classList.toggle('aus', weg); if (weg) auf(false); });
})();
