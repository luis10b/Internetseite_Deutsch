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
        var h0 = e.bruecke.offsetHeight; e.an(); var dh = e.bruecke.offsetHeight - h0;
        if (dh) scrollTo({ top: scrollY + dh, left: 0, behavior: 'instant' });
      }
    }
  }
  function plane() { if (!wartet) { wartet = true; requestAnimationFrame(pruefe); } }
  window.Einmal = { registriere: function (bruecke, an) { if (!bruecke) return; liste.push({ bruecke: bruecke, an: an, erreicht: false, fertig: false }); } };
  addEventListener('scroll', plane, { passive: true });
})();
