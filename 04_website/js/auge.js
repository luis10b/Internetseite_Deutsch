/* Das Auge unter «Auf einen Blick»: die Pupille folgt der Maus, selten ein Lidschlag.
   Ohne Maus (Touch) schweift der Blick ruhig umher; bei reduzierter Bewegung steht das Auge still. */
(function () {
  'use strict';
  var fig = document.getElementById('auge'); if (!fig) return;
  var blick = document.getElementById('auge-blick'), form = document.getElementById('auge-form'),
      weiss = document.getElementById('auge-weiss'), lid = document.getElementById('auge-lid'),
      rand = document.getElementById('auge-rand'), falte = document.getElementById('auge-falte'),
      wimp = document.getElementById('auge-wimpern'), svg = fig.querySelector('svg');
  var reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CX = 240, CY = 120, X0 = 30, X1 = 450, MAXX = 66, MAXY = 22;

  /* Augenform als zwei Kurven; o = Öffnung 0 (zu) … 1 (offen) */
  function pfad(o) {
    var oben = CY - 118 * o, unten = CY + 98 * o;
    return 'M' + X0 + ' ' + CY + 'Q' + CX + ' ' + oben.toFixed(2) + ' ' + X1 + ' ' + CY + 'Q' + CX + ' ' + unten.toFixed(2) + ' ' + X0 + ' ' + CY + 'Z';
  }
  function obenY(t, o) { var c = CY - 118 * o, u = 1 - t; return u * u * CY + 2 * u * t * c + t * t * CY; }
  function lidSchlag(o) {
    var d = pfad(o);
    form.setAttribute('d', d); weiss.setAttribute('d', d); lid.setAttribute('d', d); rand.setAttribute('d', d);
    falte.setAttribute('d', 'M64 ' + (CY - 28).toFixed(1) + 'Q' + CX + ' ' + (CY - 154 * o - 0 * o).toFixed(1) + ' 416 ' + (CY - 28).toFixed(1));
    falte.style.opacity = (0.25 + 0.75 * o).toFixed(2);
    // Wimpern wachsen an der oberen Kante entlang, mit ihr nach unten
    var w = '';
    for (var i = 0; i < 15; i++) {
      var t = 0.1 + i * 0.057, u = 1 - t, c = CY - 118 * o;
      var x = u * u * X0 + 2 * u * t * CX + t * t * X1, y = obenY(t, o);
      var tx = 2 * u * (CX - X0) + 2 * t * (X1 - CX), ty = 2 * u * (c - CY) + 2 * t * (CY - c);
      var l = Math.hypot(tx, ty) || 1, nx = ty / l, ny = -tx / l;      // Normale nach aussen
      var len = (8 + 7 * Math.sin(t * Math.PI)) * (0.5 + 0.5 * o), sw = (t - 0.5) * 10;
      w += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (nx * len + sw * 0.4).toFixed(1) + ' ' + (ny * len).toFixed(1);
    }
    wimp.setAttribute('d', w);
  }
  lidSchlag(1);
  if (reduziert) { blick.setAttribute('transform', 'translate(' + CX + ' ' + CY + ')'); return; }

  var zx = 0, zy = 0, px = 0, py = 0, maus = null, zuletzt = 0, wandern = 0, sichtbar = false, lauf = false, tAlt = 0;
  var offen = 1, blinkStart = -1, naechster = performance.now() + 2600 + Math.random() * 2500;
  blick.setAttribute('transform', 'translate(' + CX + ' ' + CY + ')');

  window.addEventListener('pointermove', function (e) { maus = { x: e.clientX, y: e.clientY }; zuletzt = performance.now(); if (e.pointerType === 'touch') zuletzt -= 3000; start(); }, { passive: true });
  document.addEventListener('pointerleave', function () { zuletzt = 0; }, { passive: true });
  new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; if (sichtbar) start(); }, { threshold: .05 }).observe(fig);

  function ziel(jetzt) {
    var r = svg.getBoundingClientRect(), s = r.width / 480;
    var mx = r.left + CX * s, my = r.top + CY * s;
    if (maus && jetzt - zuletzt < 5500) {
      var dx = maus.x - mx, dy = maus.y - my, d = Math.hypot(dx, dy) || 1;
      var k = Math.min(1, d / (Math.max(160, r.width * 0.5)));        // nahe an der Pupille: genau darauf, weit weg: bis zum Rand
      var nx = dx / d * k, ny = dy / d * k;
      zx = nx * MAXX; zy = ny * MAXY * 1.1;
      // Blick bleibt im Oval des Auges
      var q = Math.hypot(zx / MAXX, zy / MAXY); if (q > 1) { zx /= q; zy /= q; }
    } else if (jetzt > wandern) {                                       // Ruhe: der Blick schweift langsam
      zx = (Math.random() * 2 - 1) * MAXX * 0.8; zy = (Math.random() * 2 - 1) * MAXY * 0.7;
      wandern = jetzt + 1800 + Math.random() * 2600;
    }
  }
  function bild(jetzt) {
    lauf = sichtbar;
    var dt = Math.min(0.05, (jetzt - tAlt) / 1000 || 0.016); tAlt = jetzt;
    ziel(jetzt);
    var f = 1 - Math.exp(-dt * 11);
    px += (zx - px) * f; py += (zy - py) * f;
    blick.setAttribute('transform', 'translate(' + (CX + px).toFixed(2) + ' ' + (CY + py).toFixed(2) + ')');
    // Lidschlag: selten, rasch zu, etwas langsamer auf
    var o = 1;
    if (blinkStart < 0 && jetzt > naechster) blinkStart = jetzt;
    if (blinkStart >= 0) {
      var t = (jetzt - blinkStart) / 320;
      if (t >= 1) { blinkStart = -1; naechster = jetzt + 4500 + Math.random() * 5500; o = 1; }
      else o = t < 0.38 ? 1 - Math.sin(t / 0.38 * Math.PI / 2) : Math.sin((t - 0.38) / 0.62 * Math.PI / 2);
    }
    if (Math.abs(o - offen) > .002) { offen = o; lidSchlag(Math.max(.02, o)); }
    if (lauf) requestAnimationFrame(bild);
  }
  function start() { if (!lauf && sichtbar) { lauf = true; tAlt = performance.now(); requestAnimationFrame(bild); } }
})();
