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

// Lesezeichen: zieht sich beim Öffnen von oben herunter, dann öffnet sich das Blatt mit den Abschnitten; Schliessen = Blatt zu, Band hoch.
(function () {
  var lz = document.getElementById('lz'), knopf = document.getElementById('lz-knopf'), menue = document.getElementById('lz-menue'), site = document.getElementById('site'), faden = document.getElementById('faden');
  if (!lz || !knopf || !menue || !site) return;
  var punkte = [].slice.call(menue.querySelectorAll('li')), fPunkte = faden ? [].slice.call(faden.querySelectorAll('li')) : [];
  var offen = false, timer = 0;
  punkte.forEach(function (li, i) { li.style.setProperty('--i', i); });
  function hoehe() { lz.style.setProperty('--lz-h', Math.min(innerHeight - 8, menue.offsetHeight + 34) + 'px'); }
  function setze(an, fokus) {
    if (an === offen) return;
    offen = an; clearTimeout(timer); knopf.setAttribute('aria-expanded', an ? 'true' : 'false');
    if (an) {
      menue.hidden = false; hoehe();
      requestAnimationFrame(function () { lz.classList.add('offen'); });   // erst Band, das Blatt folgt per Verzögerung im CSS
      timer = setTimeout(function () { var z = menue.querySelector('li.jetzt a') || menue.querySelector('a'); if (z && fokus !== false) z.focus({ preventScroll: true }); }, 520);
    } else {
      lz.classList.remove('offen');
      timer = setTimeout(function () { if (!offen) menue.hidden = true; }, 900);
      if (fokus) knopf.focus({ preventScroll: true });
    }
  }
  knopf.addEventListener('click', function () { setze(!offen, !offen); });
  menue.addEventListener('click', function (e) { if (e.target.closest('a')) setze(false, false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && offen) { e.preventDefault(); setze(false, true); } });
  document.addEventListener('pointerdown', function (e) { if (offen && !lz.contains(e.target)) setze(false, false); });
  lz.addEventListener('focusout', function (e) { if (offen && e.relatedTarget && !lz.contains(e.relatedTarget)) setze(false, false); });
  addEventListener('resize', function () { if (offen) hoehe(); });
  function lage() {
    var r = site.getBoundingClientRect();
    lz.classList.toggle('da', r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.3);
    fPunkte.forEach(function (li, i) { if (punkte[i]) punkte[i].classList.toggle('jetzt', li.classList.contains('jetzt')); });
  }
  addEventListener('scroll', function () { requestAnimationFrame(lage); }, { passive: true }); addEventListener('resize', lage); lage();
  document.addEventListener('saal-zustand', function (e) { var weg = !!e.detail && e.detail.zustand !== 'zu'; lz.classList.toggle('aus', weg); if (weg) setze(false, false); });
})();
