/* «Du bist Klara»: Vektor-Szenen als Inline-SVG. Eine pro Knoten, gemeinsame Bausteine, Farben nur über Klassen
   (c0–c5, ak, ke, le), die in css/geschichte.css aus den Variablen --papier/--tinte/--akzent/--kerze/--leise gemischt werden.
   Klaras Tod wird nie gezeigt: nur Brunnen von weitem, leere Räume, Licht. */
(function () {
  'use strict';

  /* ---------- Grundformen ---------- */
  function R(k, x, y, w, h, e) { return '<rect class="' + k + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (e || '') + '/>'; }
  function P(k, d, e) { return '<path class="' + k + '" d="' + d + '"' + (e || '') + '/>'; }
  function O(k, x, y, r, e) { return '<circle class="' + k + '" cx="' + x + '" cy="' + y + '" r="' + r + '"' + (e || '') + '/>'; }
  function E(k, x, y, rx, ry, e) { return '<ellipse class="' + k + '" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"' + (e || '') + '/>'; }
  function G(x, y, s, inner, flip, k) { return '<g' + (k ? ' class="' + k + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + inner + '</g>'; }
  function L(n, s) { return '<g class="p' + n + '">' + s + '</g>'; }

  /* ---------- Atmosphäre ---------- */
  function nebel(y, op) {
    return '<g class="nb" opacity="' + (op || 0.35) + '">' + E('c0', 80, y, 190, 16) + E('c0', 300, y + 14, 210, 14) + E('c0', 190, y - 20, 150, 10) + '</g>';
  }
  function staub(n, x, y, w, h, seed) {
    var s = seed || 7, o = '';
    for (var i = 0; i < n; i++) {
      s = (s * 9301 + 49297) % 233280; var a = s / 233280;
      s = (s * 9301 + 49297) % 233280; var b = s / 233280;
      o += O('sz ke', Math.round(x + a * w), Math.round(y + b * h), 1.1 + (i % 3) * 0.4, ' style="animation-delay:-' + ((i * 1.7) % 9).toFixed(1) + 's"');
    }
    return o;
  }
  function mond(x, y, r) {
    return O('ak', x, y, r * 2.6, ' opacity=".08"') + O('ak', x, y, r * 1.7, ' opacity=".12"') + O('c5 mh', x, y, r);
  }
  function schnee(n) {
    var s = 3, o = '';
    for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; var a = s / 233280; s = (s * 9301 + 49297) % 233280; var b = s / 233280;
      o += O('c0 sn', Math.round(a * 400), Math.round(b * 120), 1.6, ' style="animation-delay:-' + ((i * 0.9) % 8).toFixed(1) + 's"'); }
    return o;
  }

  /* ---------- Bausteine: Raum, Fenster, Tür, Kerze, Tisch ---------- */
  function raum(b) {
    b = b || 232;
    return R('c1', 0, 0, 400, 300) + R('c2', 0, b - 46, 400, 46) + R('c3', 0, b - 48, 400, 2.5) + R('c2', 0, b, 400, 300 - b) + R('c3', 0, b, 400, 2.5)
      + '<g class="c3" opacity=".55">' + R('c3', 0, b + 22, 400, 1.5) + R('c3', 0, b + 46, 400, 1.5) + '</g>';
  }
  function fenster(x, y, w, h, licht, inner) {
    return R('c4', x - 5, y - 5, w + 10, h + 10) + R('himmel', x, y, w, h) + (inner || '')
      + R('c4', x + w / 2 - 1.5, y, 3, h) + R('c4', x, y + h * 0.42, w, 3)
      + (licht ? '<path class="strahl ke" d="M' + x + ' ' + (y + h) + ' L' + (x + w) + ' ' + (y + h) + ' L' + (x + w + licht) + ' 290 L' + (x + licht * 0.3 - 30) + ' 290Z"/>' : '');
  }
  function tuer(x, y, w, h, hell) {
    return R('c4', x - 6, y - 6, w + 12, h + 6) + R(hell ? 'ke' : 'c5', x, y, w, h, hell ? ' opacity=".42"' : ' opacity=".5"')
      + (hell ? P('strahl ke', 'M' + x + ' ' + (y + h) + ' H' + (x + w) + ' L' + (x + w + 70) + ' 300 H' + (x - 70) + 'Z') : '');
  }
  function kerze(x, y, s) {
    return G(x, y, s || 1,
      O('glut ke', 0, -26, 38, ' fill-opacity=".11"') + O('glut ke', 0, -26, 20, ' fill-opacity=".18"')
      + R('c0 o', -3.5, -20, 7, 20) + '<path class="flamme ke" d="M0 -36 C-4.5 -28 -3.5 -22 0 -20 C3.5 -22 4.5 -28 0 -36Z"/>');
  }
  function tisch(x, y, w, b) {
    b = b || 232;
    return R('c4', x, y, w, 7) + R('c3', x + 8, y + 7, w - 16, 9) + R('c4', x + 8, y + 7, 6, b - y - 7) + R('c4', x + w - 14, y + 7, 6, b - y - 7);
  }
  function brief(x, y, s) {
    return G(x, y, s, P('c0 o', 'M-30 0 H30 L28 38 H-28Z') + R('c4', -22, 8, 40, 2) + R('c4', -22, 15, 44, 2) + R('c4', -22, 22, 30, 2) + R('c4', -22, 29, 38, 2));
  }
  function sessel(x, b) { return P('c4', 'M' + x + ' ' + (b - 62) + ' q22 -8 44 0 V' + (b - 20) + ' H' + x + 'Z') + R('c3', x - 6, b - 40, 56, 22) + R('c4', x - 4, b - 22, 6, 22) + R('c4', x + 42, b - 22, 6, 22); }
  function brunnen(x, y, s) {
    return G(x, y, s, P('c4', 'M-28 0 L-24 -17 H24 L28 0Z') + R('c3', -26, -21, 52, 5) + R('c4', -4, -50, 8, 31) + P('c4', 'M-12 -50 H12 L0 -64Z')
      + '<path class="wa" d="M0 -46 Q-14 -50 -17 -22 M0 -46 Q14 -50 17 -22" fill="none"/>' + E('ak', 0, -19, 20, 3, ' opacity=".45"'));
  }

  /* ---------- Figuren (Füsse bei 0,0; ca. 100 hoch; blicken nach rechts, flip dreht) ---------- */
  function arm(p, w) {
    var y = -78, a = {
      ruhe: [-w - 3, -48, w + 3, -48], bauch: [-3, -54, 3, -54], vor: [-w - 3, -48, w + 26, -64], greif: [-w - 3, -48, w + 30, -52],
      hoch: [-w - 3, -48, w + 8, -112], faust: [-w - 3, -48, w + 14, -116], schreib: [-4, -54, w + 14, -56]
    }[p || 'ruhe'];
    return '<path class="ar" d="M' + (-w) + ' ' + y + ' L' + a[0] + ' ' + a[1] + ' M' + w + ' ' + y + ' L' + a[2] + ' ' + a[3] + '"/>';
  }
  function kopf(dx) { return dx || 0; }
  var FIG = {
    klara: function (o) {
      return arm(o.pose, 8) + P('c5', 'M-6 -80 Q0 -85 6 -80 L9.5 -56 L21 0 H-21 L-9.5 -56Z')
        + (o.braut ? P('c0 o', 'M-6 -80 Q0 -85 6 -80 L9.5 -56 L24 0 H-24 L-9.5 -56Z') + P('c0 o', 'M-8 -97 Q0 -110 8 -97 L13 -58 Q0 -66 -13 -58Z', ' opacity=".9"')
          : (o.back ? '' : P('c0 o', 'M-6 -54 H6 L11 -4 H-11Z')))
        + O('c5', kopf(o.dx), -92, 7) + O('c5', kopf(o.dx) - 6, -96, 4.8) + (o.back || o.braut ? '' : P('c0', 'M-3.5 -80.5 L0 -75 L3.5 -80.5Z'));
    },
    vater: function (o) {
      return arm(o.pose, 15) + P('c5', 'M-15 -84 Q0 -91 15 -84 L14 -48 L13 0 H3 L0 -32 L-3 0 H-13 L-14 -48Z')
        + P('le', 'M-10 -76 H10 L12.5 -22 H-12.5Z') + O('c5', kopf(o.dx), -97, 8.6) + P('c5', 'M-10 -100 Q' + kopf(o.dx) + ' -116 10 -100 L13 -98 H-13Z') + R('c4', -11 + kopf(o.dx), -101, 22, 2.4)
        + P('c0', 'M-5 -93 Q0 -90.5 5 -93 Q0 -91.8 -5 -93Z');
    },
    mutter: function (o) {
      return arm(o.pose, 7) + P('c0 o', 'M-6 -80 Q0 -85 6 -80 L8.5 -54 L24 0 H-24 L-8.5 -54Z') + P('c0 o', 'M-8 -96 Q0 -112 8 -96 L14 -52 Q0 -62 -14 -52Z', ' opacity=".85"')
        + O('c5', kopf(o.dx), -91, 7) + P('c5', 'M-8 -92 Q0 -106 8 -92 L8 -87 H-8Z') + O('c5', -6, -96, 4.6);
    },
    leonhard: function (o) {
      return arm(o.pose, 10.5) + P('c5', 'M-11 -88 Q0 -93 11 -88 L12 -48 L15 -30 H-15 L-12 -48Z') + P('c5', 'M-11 -30 H11 L10 0 H2 L0 -26 L-2 0 H-10Z')
        + P('c0', 'M-4 -88 L0 -81 L4 -88 L3 -92 H-3Z') + O('c5', kopf(o.dx), -99, 7.6) + P('c5', 'M-7.6 -101 Q' + kopf(o.dx) + ' -111 7.6 -101Z');
    },
    friedrich: function (o) {
      return arm(o.pose, 10) + P('c5', 'M-10 -86 Q0 -91 10 -86 L11 -50 L14 -22 H-14 L-11 -50Z') + P('c5', 'M-10 -22 H10 L9 0 H1.5 L0 -20 L-1.5 0 H-9Z')
        + P('c0', 'M-3.5 -86 L0 -80 L3.5 -86Z') + O('c5', kopf(o.dx), -97, 7.4)
        + '<g class="br" transform="translate(' + kopf(o.dx) + ' 0)"><circle cx="-3.2" cy="-97" r="2.5"/><circle cx="3.2" cy="-97" r="2.5"/><path d="M-0.7 -97 H0.7"/></g>';
    },
    karl: function (o) {
      return arm(o.pose, 11) + P('c5', 'M-11 -80 Q0 -85 11 -80 L12 -44 L11 -30 H-11 L-12 -44Z') + P('c5', 'M-11 -32 H11 L10 0 H1.5 L0 -26 L-1.5 0 H-10Z')
        + P('c0', 'M-4.5 -82 L0 -66 L4.5 -82Z') + O('c5', kopf(o.dx), -90, 7.4)
        + P('c5', 'M-8 -92 L-10 -98 L-5 -95 L-3 -101 L1 -96 L5 -101 L7 -95 L10 -98 L8 -91Z');
    },
    diener: function (o) {
      return arm(o.pose, 12) + P('c5', 'M-12 -88 Q0 -94 12 -88 L13 -46 L15 -26 H-15 L-13 -46Z') + P('c5', 'M-11 -26 H11 L10 0 H2 L0 -22 L-2 0 H-10Z')
        + R('c0', -10, -86, 20, 2, ' opacity=".55"') + O('c5', 0, -99, 7.6) + R('c5', -7, -118, 14, 17) + R('c5', -11, -102, 22, 3)
        + '<path class="ar" d="M22 -116 V0" style="stroke-width:2.4"/>';
    }
  };
  function fig(name, x, y, s, o) {
    o = o || {};
    return G(x, y, s, FIG[name](o), o.flip, o.geist ? 'geist' : (o.k || ''));
  }
  /* sitzend: Figur steht hinter dem Tisch, der Tisch verdeckt die Beine */
  function sitzt(name, x, tischY, s, o) { return fig(name, x, tischY + 12 + 46 * s, s, o); }

  /* ---------- Gasse bei Nacht ---------- */
  function fensterchen(list) {
    return list.map(function (a, i) { return R('ke fz', a[0], a[1], a[2] || 9, a[3] || 12, ' opacity=".7" style="animation-delay:-' + (i * 2.3) + 's"'); }).join('');
  }
  function gasse(tiefe) {
    return R('c1', 0, 0, 400, 300) + R('c2', 0, 190, 400, 110)
      + R('c3', 128, 108, 144, 82) + P('c3', 'M128 108 L200 70 L272 108Z') + R('c3', 292, 128, 70, 62) + P('c3', 'M292 128 L327 100 L362 128Z')
      + P('c4', 'M0 20 L128 96 V212 L0 290Z') + P('c4', 'M400 40 L272 106 V212 L400 280Z')
      + P('c2', 'M168 196 H232 L400 300 H0Z') + P('c3', 'M178 196 H222 L300 300 H100Z', ' opacity=".6"')
      + fensterchen([[150, 128], [176, 128], [214, 128], [236, 128], [306, 146, 8, 11], [330, 146, 8, 11], [40, 130, 14, 20], [68, 146, 12, 18], [330, 152, 14, 20]].slice(0, tiefe || 9));
  }

  /* ---------- Panel-Rahmen ---------- */
  function panel(inner, label) {
    return '<svg class="panel-svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" '
      + (label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true" focusable="false"') + '><g class="inhalt">' + inner
      + '</g><rect class="rahmen" x="2.5" y="2.5" width="395" height="295" rx="7" pathLength="1"/></svg>';
  }

  /* ---------- Die 20 Szenen ---------- */
  var S = {
    kleid: function () {
      return L(1, raum() + fenster(36, 46, 86, 104, 120) + R('c3', 300, 62, 34, 44) + R('c4', 304, 66, 26, 36, ' opacity=".6"') + staub(16, 40, 120, 120, 110))
        + L(2, fig('mutter', 232, 240, 1.78, { pose: 'ruhe' }) + fig('klara', 100, 252, 1.6, { pose: 'ruhe' })) + L(3, tisch(314, 196, 100) + P('c0 o', 'M326 196 q20 -12 46 0Z'));
    },
    leonhard1: function () {
      return L(1, raum() + tuer(262, 62, 92, 170, 1) + staub(14, 250, 120, 120, 100, 3))
        + L(2, fig('leonhard', 308, 238, 1.75, { flip: 1 }) + fig('klara', 118, 252, 1.7, { pose: 'bauch', back: 1 })) + L(3, tisch(20, 206, 96));
    },
    mutter: function () {
      return L(1, raum() + tuer(150, 56, 120, 176, 1)) + L(2, fig('diener', 186, 236, 1.8, {}) + fig('diener', 242, 236, 1.8, { flip: 1 }))
        + L(3, P('c0 o', 'M40 268 q24 -26 62 -12 q30 -8 46 16 q-40 16 -108 -4Z') + P('c0 o', 'M76 262 q14 -8 34 -2', ' opacity=".7"') + staub(12, 150, 100, 130, 120, 5));
    },
    brief: function () {
      return L(1, R('c1', 0, 0, 400, 300) + fenster(140, 26, 120, 92, 0) + R('c2', 0, 150, 400, 150) + staub(14, 100, 40, 220, 100, 9))
        + L(2, P('c3', 'M30 168 H370 L400 300 H0Z') + P('c0 o', 'M140 190 H270 L282 272 H128Z') + R('c4', 156, 210, 98, 3) + R('c4', 154, 222, 102, 3) + R('c4', 152, 234, 70, 3))
        + L(3, P('c5', 'M-4 232 Q70 212 136 234 L132 252 Q70 250 -4 272Z') + O('c5', 138, 242, 9) + kerze(340, 262, 1.1));
    },
    schwur: function () {
      return L(1, raum() + P('c4', 'M20 176 H196 V232 H20Z') + P('c0 o', 'M26 192 q64 -26 164 -2 V232 H26Z') + R('c3', 20, 170, 8, 62) + R('c4', 206, 196, 30, 36))
        + L(2, kerze(221, 196, 1.2) + fig('vater', 290, 246, 1.75, { flip: 1 }) + fig('klara', 354, 250, 1.6, { flip: 1, pose: 'hoch' }))
        + L(3, nebel(214, 0.12) + staub(10, 190, 100, 140, 100, 4));
    },
    sonne: function () {
      return L(1, raum() + fenster(36, 44, 96, 110, 210) + staub(22, 40, 120, 220, 120, 12))
        + L(2, P('c3', 'M200 250 L330 270 L300 280 L190 258Z', ' opacity=".5"') + fig('klara', 206, 252, 1.7, { pose: 'vor' }) + R('c4', 330, 190, 40, 8) + R('c4', 336, 198, 5, 40) + R('c4', 360, 198, 5, 40))
        + L(3, tisch(116, 206, 150) + E('c0 o', 150, 204, 14, 3.5) + E('c0 o', 190, 204, 14, 3.5) + E('c0 o', 232, 204, 14, 3.5));
    },
    sekretaer: function () {
      return L(1, raum() + tuer(156, 52, 88, 180, 1) + staub(14, 150, 100, 110, 110, 21))
        + L(2, fig('friedrich', 200, 240, 1.78, {}) + fig('klara', 80, 252, 1.6, { pose: 'bauch', flip: 0 })) + L(3, tisch(290, 206, 110) + brief(340, 206, 0.6));
    },
    wenn: function () {
      return L(1, R('c1', 0, 0, 400, 300) + O('ke', 200, 138, 78, ' opacity=".2"') + R('c2', 0, 140, 400, 160) + nebel(142, 0.4))
        + L(2, P('c3', 'M200 140 L30 300 H140Z') + P('c3', 'M200 140 L250 300 H370Z', ' opacity=".8"') + P('c4', 'M0 140 H400 V148 H0Z', ' opacity=".4"'))
        + L(3, fig('klara', 92, 252, 1.0, { back: 1, geist: 1 }) + fig('friedrich', 122, 252, 1.0, { geist: 1 }) + fig('klara', 308, 262, 1.15, { back: 1 }) + staub(10, 150, 60, 100, 80, 33));
    },
    gang: function () {
      return L(1, gasse() + mond(318, 56, 14) + nebel(180, 0.3)) + L(2, brunnen(200, 200, 0.9) + fig('klara', 188, 288, 0.95, { back: 1, pose: 'ruhe' })) + L(3, nebel(268, 0.22));
    },
    leonhard2: function () {
      return L(1, raum() + fenster(30, 50, 80, 96, 0, mond(70, 90, 11)) + R('c3', 300, 60, 56, 70) + R('c4', 306, 66, 44, 58, ' opacity=".5"'))
        + L(2, fig('klara', 66, 252, 1.45, { pose: 'ruhe' }) + sitzt('leonhard', 250, 190, 1.6, { flip: 1, pose: 'schreib' }))
        + L(3, tisch(150, 190, 220) + brief(200, 190, 0.7) + kerze(320, 190, 1.1));
    },
    nein: function () {
      return L(1, raum() + R('c3', 300, 40, 70, 90) + R('c4', 306, 46, 58, 78, ' opacity=".4"') + staub(12, 120, 80, 150, 120, 15))
        + L(2, fig('klara', 96, 262, 1.95, { pose: 'ruhe' }) + sitzt('leonhard', 306, 208, 1.7, { flip: 1, dx: -3 }))
        + L(3, tisch(168, 208, 220) + kerze(232, 208, 1.7) + brief(318, 210, 0.7));
    },
    pistolen: function () {
      var pis = function (x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')">' + R('c5', 0, 0, 60, 6) + P('c5', 'M0 0 L14 0 L12 28 L-2 28Z') + P('c5', 'M12 6 q10 12 24 6 L36 6Z') + R('c4', 12, 28, 0, 0) + '</g>'; };
      return L(1, R('c1', 0, 0, 400, 300) + R('c2', 0, 120, 400, 180) + staub(14, 120, 40, 200, 150, 8))
        + L(2, P('c3', 'M20 150 H380 L400 300 H0Z') + R('c4', 56, 172, 288, 100, ' rx="6"') + R('c3', 66, 182, 268, 80, ' rx="4"'))
        + L(3, pis(88, 204, 0) + pis(218, 240, -4) + kerze(350, 150, 1.3));
    },
    heim: function () {
      return L(1, raum() + tuer(24, 64, 70, 168, 0) + sessel(150, 232) + R('c4', 170, 120, 6, 40) + R('c3', 162, 112, 30, 10))
        + L(2, fig('klara', 66, 252, 1.75, { pose: 'ruhe' }) + sitzt('karl', 310, 198, 1.55, { flip: 1 }))
        + L(3, tisch(232, 198, 150) + R('c0 o', 280, 186, 8, 12) + kerze(344, 198, 1.1) + nebel(250, 0.1));
    },
    briefschreiben: function () {
      return L(1, raum() + fenster(218, 36, 110, 104, 0, mond(268, 76, 15)) + staub(10, 200, 60, 140, 120, 31))
        + L(2, fig('klara', 276, 262, 1.7, { back: 1, pose: 'schreib' })) + L(3, tisch(176, 200, 200) + brief(236, 202, 0.55) + kerze(190, 200, 1.1));
    },
    karlfaust: function () {
      return L(1, raum() + fig('karl', 330, 330, 3.4, { k: 'schatten', pose: 'faust' }))
        + L(2, fig('karl', 210, 252, 1.95, { pose: 'faust' }) + fig('klara', 330, 254, 1.5, { pose: 'bauch', flip: 1 }))
        + L(3, kerze(56, 232, 1.5) + nebel(240, 0.1));
    },
    wasser: function () {
      return L(1, raum() + fenster(28, 56, 96, 96, 0, mond(86, 88, 9) + brunnen(54, 150, 0.45)) + R('c4', 170, 82, 76, 150) + R('ke', 176, 88, 64, 144, ' opacity=".35"') + R('c4', 232, 160, 4, 8))
        + L(2, fig('klara', 262, 252, 1.7, { flip: 1, pose: 'greif' }) + sitzt('karl', 340, 204, 1.4, { flip: 1 }))
        + L(3, kerze(120, 232, 0.9) + P('c0 o', 'M280 148 q10 -4 20 0 l-3 18 h-14Z') + nebel(250, 0.08));
    },
    ende_brunnen: function () {
      return L(1, R('c1', 0, 0, 400, 300) + mond(300, 62, 17) + P('c3', 'M170 250 V190 H210 V170 H240 V250Z') + P('c3', 'M330 250 V200 H368 V250Z') + fensterchen([[184, 206, 8, 10], [346, 214, 8, 10]]) + R('c2', 0, 250, 400, 50) + nebel(246, 0.35))
        + L(2, brunnen(300, 252, 1.0) + R('c4', 0, 60, 150, 190) + P('c4', 'M-6 60 L75 20 L156 60Z') + R('c5', 52, 150, 52, 100, ' opacity=".6"') + R('ke tz', 76, 150, 4, 100, ' opacity=".9"'))
        + L(3, P('strahl ke', 'M76 250 H80 L140 300 H20Z') + nebel(280, 0.22) + staub(8, 70, 190, 60, 60, 17));
    },
    ende_ehe: function () {
      return L(1, R('c1', 0, 0, 400, 300) + R('c2', 0, 250, 400, 50) + P('c3', 'M100 252 V116 Q200 14 300 116 V252Z') + P('c5', 'M130 252 V124 Q200 50 270 124 V252Z', ' opacity=".45"') + schnee(26))
        + L(2, fig('klara', 168, 262, 1.75, { braut: 1, dx: 1 }) + fig('leonhard', 244, 262, 1.75, { dx: 4 })) + L(3, nebel(268, 0.3) + schnee(12));
    },
    ende_vater: function () {
      return L(1, raum() + tuer(262, 60, 100, 172, 1) + staub(16, 230, 100, 160, 130, 41))
        + L(2, sessel(70, 232) + R('c4', 24, 112, 6, 120) + P('c5', 'M24 118 Q40 104 56 118Z'))
        + L(3, tisch(150, 200, 100) + P('c5', 'M176 198 Q190 184 206 198Z') + R('c4', 172, 197, 38, 2.4) + E('c0 o', 230, 197, 9, 2.4) + P('wa', 'M104 100 q-8 -14 0 -26', ' fill="none"'));
    },
    ende_karl: function () {
      return L(1, raum() + fenster(40, 46, 96, 104, 150) + tuer(290, 64, 72, 168, 1) + staub(18, 40, 110, 200, 130, 51))
        + L(2, fig('vater', 190, 250, 1.85, { dx: -2, pose: 'ruhe' }))
        + L(3, R('c4', 80, 196, 220, 9) + R('c3', 90, 205, 8, 40) + R('c3', 282, 205, 8, 40) + P('c5', 'M128 196 L168 188 L172 196Z') + P('c3', 'M60 252 q10 -14 22 0 q-6 10 -14 4 M300 258 q8 -12 20 -2', ' fill="none" stroke="var(--tinte)" stroke-opacity=".4" stroke-width="2"'));
    }
  };

  var LABEL = {
    ende_brunnen: 'Nachtbild: ein Brunnen im Mondlicht, weit weg; am Haus eine Tür einen Spalt offen, Licht fällt heraus. Niemand ist zu sehen.',
    ende_ehe: 'Winterbild: Klara im Kleid der Mutter neben Leonhard, der zur Seite schaut.',
    ende_vater: 'Eine leere Stube, die Haustür steht offen, ein Sessel und eine Mütze auf dem Tisch.',
    ende_karl: 'Morgenbild: der Vater steht schweigend an der Hobelbank, die Tür bleibt leer.'
  };
  var UNTER = {
    kleid: 'Das Kleid der Mutter', leonhard1: 'Leonhard tritt ein', mutter: 'Die Haussuchung', brief: 'Der Brief auf dem Tisch', schwur: 'Der Schwur',
    sonne: 'Die leere Stube', sekretaer: 'Friedrich im Gegenlicht', wenn: 'Was wäre, wenn …', gang: 'Der Weg durch die Gassen',
    leonhard2: 'In Leonhards Zimmer', nein: 'Seine Antwort', pistolen: 'Zwei Pistolen', heim: 'Zurück in der Stube', briefschreiben: 'Der Brief an den Vater',
    karlfaust: 'Karl hört zu', wasser: 'Das Glas Wasser', ende_brunnen: 'Ende: Der Brunnen', ende_ehe: 'Ende: Der Name', ende_vater: 'Ende: Platz machen', ende_karl: 'Ende: Karls Faust'
  };

  window.SZENEN = {
    hat: function (id) { return !!S[id]; },
    unter: function (id) { return UNTER[id] || ''; },
    svg: function (id) { return S[id] ? panel(S[id](), LABEL[id]) : ''; },
    /* Kerze für die Akt-Karten */
    kerzeSvg: function () { return '<svg class="akt-kerze" viewBox="-40 -60 80 70" aria-hidden="true" focusable="false">' + kerze(0, 0, 1.6) + '</svg>'; }
  };
})();
