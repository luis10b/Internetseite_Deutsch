/* Interpretation: Leitlinie zeichnet sich beim Scrollen, Stationen blenden ein. Zustand wird bei jedem Scroll neu berechnet (Menüsprung und Zurückscrollen sind damit sicher). */
(function () {
  var liste = document.getElementById('ip-stationen');
  if (!liste || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var stationen = [].slice.call(liste.querySelectorAll('.ip-st'));
  var laeuft = false;
  function messen() {
    laeuft = false;
    var h = innerHeight, r = liste.getBoundingClientRect();
    var marke = h * 0.6; // Höhe im Fenster, bis zu der die Linie reicht
    var gesamt = Math.max(r.height - 56, 1);
    var p = Math.min(1, Math.max(0, (marke - r.top - 28) / gesamt));
    liste.style.setProperty('--p', p.toFixed(4));
    stationen.forEach(function (s) {
      var t = s.getBoundingClientRect().top;
      s.classList.toggle('on', t < h * 0.72);
    });
  }
  function anfordern() { if (!laeuft) { laeuft = true; requestAnimationFrame(messen); } }
  addEventListener('scroll', anfordern, { passive: true });
  addEventListener('resize', anfordern);
  messen();
})();
