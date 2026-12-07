/* Übergänge: reines CSS (Bänder zwischen den Abschnitten); hier nur aria-hidden. Das alte CSS-Saalbild ist entfernt (Runde 2): der echte 3D-Saal ist die einzige Saal-Darstellung. */
(function () {
  'use strict';
  var site = document.getElementById('site') || document;
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  /* einmal = nur beim ersten Sichtbarwerden; sonst .in folgt der Sichtbarkeit (Staub und Ringe laufen nur im Bild) */
  function beobachte(knoten, einmal, schwelle, margin) {
    if (ruhig || !('IntersectionObserver' in window)) { knoten.classList.add('in'); return; }
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { knoten.classList.add('in'); if (einmal) io.disconnect(); }
        else if (!einmal) knoten.classList.remove('in');
      });
    }, { threshold: schwelle, rootMargin: margin || '0px' });
    io.observe(knoten);
  }
  function neu(tag, klasse, eltern) {
    var n = document.createElement(tag);
    if (klasse) n.className = klasse;
    if (eltern) eltern.appendChild(n);
    return n;
  }
  function verstecken(n) { n.setAttribute('aria-hidden', 'true'); }

  /* ───── 4. Blick: nur CSS ───── */

  function start() {
    Array.prototype.forEach.call(site.querySelectorAll('.ue'), verstecken);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
}());
