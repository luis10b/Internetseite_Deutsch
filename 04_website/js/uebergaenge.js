/* Übergänge und Motive (Agent B). Baut nur das Saalbild in .ue-saal (falls vorhanden); Auftakt, Buch und Blick sind reines CSS. Kein Scroll-Handler: nur IntersectionObserver (Klasse .in). */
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

  /* ───── 3. Saal: festes Saalbild (SVG, 1600 x 900, unten fest) ───── */
  function saal(ue) {
    var reihen = [[600, 260, 740, 860, 1340, 16], [680, 180, 720, 880, 1420, 18], [770, 90, 700, 900, 1510, 20]];
    var baenke = reihen.map(function (r) {
      var y = r[0];
      return [[r[1], r[2]], [r[3], r[4]]].map(function (s) {
        return '<rect x="' + s[0] + '" y="' + (y - 34) + '" width="' + (s[1] - s[0]) + '" height="34" rx="8"/>' +
               '<rect x="' + (s[0] - 8) + '" y="' + y + '" width="' + (s[1] - s[0] + 16) + '" height="' + r[5] + '" rx="5"/>';
      }).join('');
    }).join('');
    var tafeln = '';
    for (var x = 0; x < 1600; x += 160) tafeln += '<rect x="' + (x + 16) + '" y="540" width="128" height="250" rx="6" fill="rgba(0,0,0,.2)" stroke="rgba(240,160,78,.08)"/>';
    var pfeiler = '';
    for (var p = 0; p < 1600; p += 400) pfeiler += '<rect x="' + (p + 190) + '" y="0" width="20" height="540" fill="rgba(0,0,0,.16)"/>';
    var bild =
      '<defs>' +
        '<linearGradient id="ue-wand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d120d"/><stop offset="1" stop-color="#2e1b13"/></linearGradient>' +
        '<radialGradient id="ue-halo" cx="800" cy="300" r="380" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f0a04e" stop-opacity=".34"/><stop offset="1" stop-color="#f0a04e" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="ue-glas" cx="800" cy="260" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd9a1"/><stop offset=".45" stop-color="#f0a04e"/><stop offset="1" stop-color="#a8531f"/></radialGradient>' +
        '<linearGradient id="ue-boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e1b13" stop-opacity="0"/><stop offset=".55" stop-color="#2e1b13" stop-opacity="1"/></linearGradient>' +
      '</defs>' +
      '<rect width="1600" height="900" fill="url(#ue-wand)"/>' + pfeiler +
      '<rect width="1600" height="900" fill="url(#ue-halo)"/>' +
      '<rect x="0" y="520" width="1600" height="16" fill="rgba(0,0,0,.28)"/>' + tafeln +
      '<path d="M680 480V230a120 120 0 0 1 240 0V480Z" fill="url(#ue-glas)" stroke="#0f0805" stroke-width="14"/>' +
      '<path d="M800 110V480M680 340H920M680 415H920" stroke="#0f0805" stroke-width="6" fill="none"/>' +
      '<rect x="656" y="480" width="288" height="16" rx="3" fill="#3a2418"/>' +
      '<g fill="#120a06" opacity=".92">' + baenke + '</g>' +
      '<rect x="0" y="740" width="1600" height="160" fill="url(#ue-boden)"/>';
    var licht =
      '<defs><linearGradient id="ue-kegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a04e" stop-opacity="0"/><stop offset=".14" stop-color="#f0a04e" stop-opacity=".26"/><stop offset=".6" stop-color="#f0a04e" stop-opacity=".08"/><stop offset="1" stop-color="#f0a04e" stop-opacity="0"/></linearGradient></defs>' +
      '<polygon points="690,496 910,496 1360,900 240,900" fill="url(#ue-kegel)"/>';
    var b = neu('div', 'buehne', ue);
    var kopf = '<svg xmlns="' + NS + '" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" class="';
    b.innerHTML = kopf + 'saal-bild">' + bild + '</svg>' + kopf + 'saal-licht">' + licht + '</svg>';
    beobachte(ue, true, 0.12);   // nur Rückfall ohne animation-timeline; mit view() läuft alles über CSS
  }

  /* ───── 4. Blick: nur CSS ───── */

  var bauer = { 'ue-saal': saal };
  function start() {
    Object.keys(bauer).forEach(function (k) {
      var ue = site.querySelector('.ue.' + k);
      if (ue && !ue.firstChild) { verstecken(ue); bauer[k](ue); }
    });
    Array.prototype.forEach.call(site.querySelectorAll('.ue'), verstecken);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
}());
