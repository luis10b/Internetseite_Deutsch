/* Geführte Scroll-Animationen laufen nur beim ersten Durchfahren.
   Ist das Ende einer Brücke erreicht und die Brücke ganz über dem Bildschirm, wird sie auf Bühnenhöhe verkürzt und
   die Scrollposition um genau diese Differenz zurückgesetzt: kein Sprung. Beim zweiten Mal steht der Endzustand sofort da. */
(function () {
  'use strict';
  var liste = [], wartet = false;
  function pruefe() {
    wartet = false;
    for (var i = 0; i < liste.length; i++) {
      var e = liste[i]; if (e.fertig) continue;
      var r = e.bruecke.getBoundingClientRect();
      if (r.top < 0 && r.bottom <= innerHeight + 2) e.erreicht = true;   // wirklich bis ans Ende gefahren, nicht per Menü darüber gesprungen
      if (e.erreicht && r.bottom < -40) {
        e.fertig = true;
        var wz = document.documentElement; wz.style.overflowAnchor = 'none';   // nur für diesen Moment: wir gleichen selbst aus
        var h0 = e.bruecke.offsetHeight; e.an(); var dh = e.bruecke.offsetHeight - h0;
        if (dh) scrollTo({ top: scrollY + dh, left: 0, behavior: 'instant' });
        requestAnimationFrame(function () { wz.style.overflowAnchor = ''; });
      }
    }
  }
  function plane() { if (!wartet) { wartet = true; requestAnimationFrame(pruefe); } }
  window.Einmal = { registriere: function (bruecke, an) { if (!bruecke) return; liste.push({ bruecke: bruecke, an: an, erreicht: false, fertig: false }); } };
  addEventListener('scroll', plane, { passive: true });
})();

/* Nähte: Jedes Übergangsband bekommt oben und unten einen schmalen Schatten in der Farbe seiner Nachbarn.
   Bei gebrochenen Pixelhöhen (Safari, Retina, Scrollen über klebende Bühnen) blitzt so nie ein heller Streifen dazwischen. */
(function () {
  'use strict';
  function farben(el) {
    var cs = getComputedStyle(el), bi = cs.backgroundImage, k = bi.lastIndexOf('linear-gradient('), liste = k >= 0 ? bi.slice(k).match(/rgba?\([^)]*\)/g) : null;
    return liste && liste.length ? [liste[0], liste[liste.length - 1]] : [cs.backgroundColor, cs.backgroundColor];
  }
  function setze() {
    [].forEach.call(document.querySelectorAll('#site .ue'), function (el) {
      var f = farben(el); el.style.boxShadow = '0 -3px 0 0 ' + f[0] + ', 0 3px 0 0 ' + f[1];
    });
  }
  if (document.readyState === 'complete') setze(); else addEventListener('load', setze);
})();
