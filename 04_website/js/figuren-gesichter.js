/* Porträts der Figuren: ein Stil (Radierung in Braun, Schraffur statt Fläche), acht Gesichter aus Parametern.
   Licht kommt von links oben, die rechte Seite wird schraffiert. Kein Grün, kein Rot. window.FIGUREN_GESICHT(id) liefert das SVG als Text. */
(function () {
  'use strict';
  var INK = '#2a1812', PAP = '#efe1c0', PAP2 = '#e2cd9f', HOLZ = '#6b4126', MESS = '#a8803c', BERN = '#e3a63f';

  /* gemeinsame Schraffuren, einmal im Dokument (url(#fn-h1) gilt in allen Porträts) */
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<pattern id="fn-h1" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="3.4" stroke="' + INK + '" stroke-width=".85"/></pattern>' +
    '<pattern id="fn-h2" width="2.8" height="2.8" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><line x1="0" y1="0" x2="0" y2="2.8" stroke="' + INK + '" stroke-width=".8"/></pattern>' +
    '<radialGradient id="fn-hl" cx="36%" cy="28%" r="75%"><stop offset="0" stop-color="#fff6e2" stop-opacity=".62"/><stop offset="1" stop-color="#fff6e2" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="fn-bg" cx="38%" cy="30%" r="85%"><stop offset="0" stop-color="#f6ebd0"/><stop offset="1" stop-color="' + PAP2 + '"/></radialGradient>' +
    '</defs></svg>';

  function kopfPfad(p) {
    var cx = p.cx, cy = p.cy, rx = p.rx, ry = p.ry, j = p.jaw, k = p.kinn, t = cy - ry, b = cy + ry;
    var f = function (n) { return +n.toFixed(1); };
    return 'M' + cx + ',' + t +
      ' C' + f(cx + rx * .62) + ',' + t + ' ' + f(cx + rx) + ',' + f(cy - ry * .55) + ' ' + f(cx + rx) + ',' + f(cy - ry * .1) +
      ' C' + f(cx + rx) + ',' + f(cy + ry * .35) + ' ' + f(cx + rx * j) + ',' + f(cy + ry * .68) + ' ' + f(cx + rx * j * k) + ',' + f(b - ry * .06) +
      ' Q' + f(cx + rx * j * k * .4) + ',' + b + ' ' + cx + ',' + b +
      ' Q' + f(cx - rx * j * k * .4) + ',' + b + ' ' + f(cx - rx * j * k) + ',' + f(b - ry * .06) +
      ' C' + f(cx - rx * j) + ',' + f(cy + ry * .68) + ' ' + f(cx - rx) + ',' + f(cy + ry * .35) + ' ' + f(cx - rx) + ',' + f(cy - ry * .1) +
      ' C' + f(cx - rx) + ',' + f(cy - ry * .55) + ' ' + f(cx - rx * .62) + ',' + t + ' ' + cx + ',' + t + 'Z';
  }

  function auge(x, y, w, h, lid, gx, gy, innen) {
    // innen = +1 (Innenseite rechts) oder -1; lid = Hängen des Oberlids
    var d = 'M' + (x - w) + ',' + y + ' Q' + x + ',' + (y - h - lid) + ' ' + (x + w) + ',' + y + ' Q' + x + ',' + (y + h * .7) + ' ' + (x - w) + ',' + y + 'Z';
    return '<path d="' + d + '" fill="#f6ecd2" stroke="' + INK + '" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<circle cx="' + (x + gx) + '" cy="' + (y + gy - .3) + '" r="' + (h * .85).toFixed(1) + '" fill="' + INK + '"/>' +
      '<path d="M' + (x - w - 1) + ',' + (y - .5) + ' Q' + x + ',' + (y - h - lid - 1.6) + ' ' + (x + w + 1) + ',' + (y - .5) + '" fill="none" stroke="' + INK + '" stroke-width="1.9" stroke-linecap="round"/>' +
      '<path d="M' + (x - w * .7) + ',' + (y + h * .9 + 1.6) + ' Q' + x + ',' + (y + h * 1.5 + 2) + ' ' + (x + w * .7) + ',' + (y + h * .9 + 1.6) + '" fill="none" stroke="' + INK + '" stroke-width=".7" opacity=".5"/>';
  }
  function braue(x, y, w, tilt, dick, links) {
    // tilt > 0: Innenende oben (sorgenvoll), < 0: Innenende unten (streng)
    var s = links ? 1 : -1;
    var ax = x - s * (w + 3), ay = y + tilt * .5, ix = x + s * (w + 1), iy = y - tilt;
    return '<path d="M' + ax + ',' + ay + ' Q' + x + ',' + (Math.min(ay, iy) - 4) + ' ' + ix + ',' + iy + '" fill="none" stroke="' + INK + '" stroke-width="' + dick + '" stroke-linecap="round"/>';
  }

  function kopf(p) {
    p = Object.assign({ cx: 100, cy: 96, rx: 35, ry: 45, jaw: .8, kinn: .5, ey: 92, edx: 15, ew: 7, eh: 3.4, lid: 0, gaze: [0, .4],
      btilt: 0, bdick: 2.2, by: 79, nlen: 20, nw: 5, my: 124, mw: 10, mc: 0, falten: '', schatten: .5, ohr: 1 }, p);
    var cx = p.cx, id = p.id, d = kopfPfad(p), ny = p.ey + p.nlen, HAUT = p.haut || PAP;
    var s = '';
    // Ohren
    if (p.ohr) {
      s += '<ellipse cx="' + (cx - p.rx - 1) + '" cy="' + (p.ey + 6) + '" rx="4.6" ry="8" fill="' + HAUT + '" stroke="' + INK + '" stroke-width="1.3"/>' +
           '<ellipse cx="' + (cx + p.rx + 1) + '" cy="' + (p.ey + 6) + '" rx="4.6" ry="8" fill="' + HAUT + '" stroke="' + INK + '" stroke-width="1.3"/>';
    }
    // Hals
    var hw = p.hals || 20;
    s += '<path d="M' + (cx - hw) + ',' + (p.cy + p.ry - 8) + ' L' + (cx - hw - 3) + ',170 L' + (cx + hw + 3) + ',170 L' + (cx + hw) + ',' + (p.cy + p.ry - 8) + 'Z" fill="' + HAUT + '" stroke="' + INK + '" stroke-width="1.3"/>' +
         '<path d="M' + (cx + 2) + ',' + (p.cy + p.ry - 6) + ' L' + (cx + 2) + ',172 L' + (cx + hw + 4) + ',172 L' + (cx + hw) + ',' + (p.cy + p.ry - 8) + 'Z" fill="url(#fn-h1)" opacity=".55"/>';
    // Kopf
    s += '<path d="' + d + '" fill="' + HAUT + '" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>';
    s += '<clipPath id="fnc-' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#fnc-' + id + ')">' +
         '<rect x="' + (cx + p.rx * .3) + '" y="' + (p.cy - p.ry) + '" width="' + p.rx + '" height="' + p.ry * 2.1 + '" fill="url(#fn-h1)" opacity="' + p.schatten + '"/>' +
         '<rect x="' + (cx + p.rx * .62) + '" y="' + (p.cy - p.ry) + '" width="' + p.rx + '" height="' + p.ry * 2.1 + '" fill="url(#fn-h2)" opacity="' + (p.schatten * .8) + '"/>' +
         '<ellipse cx="' + cx + '" cy="' + (p.cy + p.ry * .98) + '" rx="' + p.rx * .8 + '" ry="7" fill="url(#fn-h1)" opacity=".5"/>' +
         '<ellipse cx="' + cx + '" cy="' + (p.by + 3) + '" rx="' + (p.edx + p.ew + 6) + '" ry="4.5" fill="url(#fn-h1)" opacity=".28"/>' +
         '</g>';
    // Nase (Schattenseite rechts)
    var nw = p.nw;
    s += '<path d="M' + (cx + 1) + ',' + (p.ey + 4) + ' C' + (cx - 1) + ',' + (ny - 9) + ' ' + (cx - 3) + ',' + (ny - 3) + ' ' + (cx - nw) + ',' + (ny - .5) + ' Q' + cx + ',' + (ny + 3.6) + ' ' + (cx + nw) + ',' + (ny - .5) + '" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>' +
         '<path d="M' + (cx + 3) + ',' + (p.ey + 9) + ' L' + (cx + nw + 1) + ',' + (ny - 1) + ' L' + (cx + 1) + ',' + (ny + 1) + 'Z" fill="url(#fn-h2)" opacity=".7"/>';
    // Augen und Brauen
    s += auge(cx - p.edx, p.ey, p.ew, p.eh, p.lid, p.gaze[0], p.gaze[1], 1) + auge(cx + p.edx, p.ey, p.ew, p.eh, p.lid, p.gaze[0], p.gaze[1], -1);
    s += braue(cx - p.edx, p.by, p.ew, p.btilt, p.bdick, true) + braue(cx + p.edx, p.by + (p.bAsym || 0), p.ew, p.btilt + (p.bAsymT || 0), p.bdick, false);
    // Mund
    var my = p.my, mw = p.mw, c = p.mc;
    s += '<path d="M' + (cx - mw) + ',' + (my - c) + ' Q' + cx + ',' + (my + 1.6 + Math.abs(c) * .3) + ' ' + (cx + mw) + ',' + (my - c) + '" fill="none" stroke="' + INK + '" stroke-width="1.7" stroke-linecap="round"/>' +
         '<path d="M' + (cx - mw * .55) + ',' + (my + 4.2) + ' Q' + cx + ',' + (my + 6.6) + ' ' + (cx + mw * .55) + ',' + (my + 4.2) + '" fill="none" stroke="' + INK + '" stroke-width="1" opacity=".6" stroke-linecap="round"/>';
    // Falten
    if (p.falten) s += '<g fill="none" stroke="' + INK + '" stroke-width=".9" stroke-linecap="round" opacity=".75">' + p.falten + '</g>';
    return s;
  }

  var G = {};

  /* ─────── Klara: jung, Blick gesenkt, glattes Haar mit Mittelscheitel, Zöpfe über den Ohren ─────── */
  G.klara = {
    vor: '<path d="M18,200 C22,160 60,144 100,144 C140,144 178,160 182,200Z" fill="' + INK + '"/><path d="M18,200 C22,160 60,144 100,144 C140,144 178,160 182,200Z" fill="url(#fn-h2)" opacity=".5"/>' +
         '<path d="M72,150 L100,182 L128,150 L118,146 L100,162 L82,146Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.3"/>',
    p: { rx: 32, ry: 44, jaw: .72, kinn: .5, cy: 98, ey: 96, edx: 14, ew: 7.4, eh: 3.9, lid: 1.6, gaze: [-.4, 1.3], btilt: 2.4, bdick: 1.7, by: 83, nlen: 17, nw: 4, my: 126, mw: 8, mc: -.2, hals: 16, schatten: .42,
      falten: '<path d="M88,118 Q85,123 87,128"/><path d="M112,118 Q115,123 113,128"/>' },
    nach: '<path d="M65,108 C55,66 76,48 100,48 C124,48 145,66 135,108 C133,86 126,72 113,66 C108,64 104,63 100,63 C96,63 92,64 87,66 C74,72 67,86 65,108Z" fill="' + INK + '"/>' +
          '<path d="M65,108 C55,66 76,48 100,48 C124,48 145,66 135,108 C133,86 126,72 113,66 L100,63 L87,66 C74,72 67,86 65,108Z" fill="url(#fn-h2)" opacity=".4"/>' +
          '<path d="M100,50 L100,63" stroke="' + PAP + '" stroke-width="1" opacity=".55"/>' +
          '<path d="M82,58 Q94,52 100,52 M90,56 Q80,64 74,78 M118,56 Q127,64 128,80" stroke="' + PAP + '" stroke-width=".8" fill="none" opacity=".35"/>' +
          '<ellipse cx="64" cy="118" rx="7.5" ry="14" fill="' + INK + '"/><ellipse cx="136" cy="118" rx="7.5" ry="14" fill="' + INK + '"/>' +
          '<path d="M61,106 Q64,118 62,130 M66,106 Q68,118 66,130" stroke="' + PAP + '" stroke-width=".7" fill="none" opacity=".5"/><path d="M134,106 Q136,118 134,130 M139,106 Q140,118 138,130" stroke="' + PAP + '" stroke-width=".7" fill="none" opacity=".5"/>' +
          '<circle cx="100" cy="173" r="2.6" fill="' + BERN + '" stroke="' + INK + '" stroke-width=".8"/>'
  };

  /* ─────── Meister Anton: Tischler, breites Gesicht, schwere Brauen, Bleistift hinterm Ohr, Schurz ─────── */
  G.anton = {
    vor: '<path d="M14,200 C18,160 58,146 100,146 C142,146 182,160 186,200Z" fill="' + INK + '"/><path d="M14,200 C18,160 58,146 100,146 C142,146 182,160 186,200Z" fill="url(#fn-h1)" opacity=".5"/>' +
         '<path d="M70,166 L130,166 L134,200 L66,200Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.4"/><path d="M70,166 L130,166 L134,200 L66,200Z" fill="url(#fn-h2)" opacity=".5"/>' +
         '<path d="M78,150 L72,168 M122,150 L128,168" stroke="' + HOLZ + '" stroke-width="5" stroke-linecap="round"/><path d="M82,176 L118,176" stroke="' + INK + '" stroke-width="1.2" opacity=".6"/>' +
         '<path d="M84,148 L100,166 L116,148Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.3"/>',
    p: { rx: 42, ry: 46, jaw: .95, kinn: .78, cy: 98, ey: 94, edx: 17, ew: 7, eh: 2.8, lid: 1.2, gaze: [1, .2], btilt: -3.2, bdick: 3.6, by: 82, nlen: 21, nw: 6.5, my: 128, mw: 12, mc: -2.6, hals: 24, schatten: .5,
      falten: '<path d="M78,66 Q100,60 122,66"/><path d="M80,72 Q100,67 120,72"/><path d="M92,76 L92,82 M108,76 L108,82"/><path d="M82,108 Q79,120 84,132"/><path d="M118,108 Q121,120 116,132"/><path d="M70,90 L65,88 M70,94 L64,95 M130,90 L135,88 M130,94 L136,95"/>' },
    nach: '<path d="M58,92 C54,60 74,46 100,46 C126,46 146,60 142,92 C140,74 132,64 120,58 C108,54 92,54 80,58 C68,64 60,74 58,92Z" fill="url(#fn-h1)" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<path d="M58,92 C57,76 60,66 66,58 M142,92 C143,76 140,66 134,58" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<path d="M60,96 L58,112 M62,98 L61,108 M140,96 L142,112 M138,98 L139,108" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M52,92 L46,106" stroke="' + MESS + '" stroke-width="2.6" stroke-linecap="round"/><path d="M52,92 L50.6,95.2" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>'
  };

  /* ─────── Die Mutter: dünnes, mildes Gesicht, Haube mit Rüschen, Myrtenzweig am Kleid ─────── */
  G.mutter = {
    vor: '<path d="M16,200 C22,162 60,146 100,146 C140,146 178,162 184,200Z" fill="' + INK + '"/><path d="M16,200 C22,162 60,146 100,146 C140,146 178,162 184,200Z" fill="url(#fn-h2)" opacity=".5"/>' +
         '<path d="M64,150 Q100,176 136,150 L130,200 L70,200Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M130,152 L134,200 L102,200Z" fill="url(#fn-h1)" opacity=".4"/>' +
         '<path d="M96,176 Q100,188 106,196 M100,184 q-6,-3 -9,-1 M101,186 q6,-4 9,-2 M103,191 q-6,-2 -9,1 M104,192 q6,-3 9,0" fill="none" stroke="' + INK + '" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="91" cy="183" rx="2.6" ry="1.2" fill="' + INK + '" transform="rotate(-20 91 183)"/><ellipse cx="110" cy="189" rx="2.6" ry="1.2" fill="' + INK + '" transform="rotate(20 110 189)"/>',
    p: { rx: 31, ry: 44, jaw: .74, kinn: .5, cy: 100, ey: 96, edx: 14, ew: 7, eh: 3.4, lid: 2.2, gaze: [.2, .8], btilt: 3.4, bdick: 1.5, by: 85, nlen: 18, nw: 4.4, my: 127, mw: 9, mc: .9, hals: 15, schatten: .38,
      falten: '<path d="M84,70 Q100,66 116,70"/><path d="M90,100 Q86,98 82,100"/><path d="M110,100 Q114,98 118,100"/><path d="M86,114 Q83,122 86,129"/><path d="M114,114 Q117,122 114,129"/><path d="M88,104 Q93,108 98,106 M102,106 Q107,108 112,104"/>' },
    nach: '<path d="M62,112 C50,66 74,38 100,38 C126,38 150,66 138,112 C138,90 130,70 118,62 C108,58 92,58 82,62 C70,70 62,90 62,112Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.6"/>' +
          '<path d="M62,112 C50,66 74,38 100,38 C126,38 150,66 138,112 C138,90 130,70 118,62Z" fill="url(#fn-h1)" opacity=".35"/>' +
          '<path d="M72,60 C66,70 62,92 62,112 M128,60 C134,70 138,92 138,112 M64,102 Q57,112 66,126 Q60,126 62,134 Q70,134 72,126" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<path d="M82,62 Q100,55 118,62" stroke="' + INK + '" fill="none" stroke-width="1.2"/><path d="M78,70 Q100,62 122,70" stroke="' + INK + '" fill="none" stroke-width=".8" opacity=".6"/>' +
          '<path d="M92,52 L90,44 M100,50 L100,40 M108,52 L110,44" stroke="' + INK + '" stroke-width=".9" opacity=".55"/>' +
          '<path d="M70,128 Q100,150 130,128 L126,142 Q100,160 74,142Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M100,150 L94,166 L100,162 L106,166Z" fill="' + INK + '"/>'
  };

  /* ─────── Karl: jung, trotzig, wirres Haar, offenes Halstuch, Blick zur Seite (will zur See) ─────── */
  G.karl = {
    vor: '<path d="M16,200 C22,162 60,148 100,148 C140,148 178,162 184,200Z" fill="' + INK + '"/><path d="M16,200 C22,162 60,148 100,148 C140,148 178,162 184,200Z" fill="url(#fn-h1)" opacity=".5"/>' +
         '<path d="M80,150 L100,172 L120,150 L112,146 L100,158 L88,146Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.3"/>' +
         '<path d="M84,160 Q100,176 116,160 L122,172 Q100,190 78,172Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M84,160 Q100,176 116,160" fill="none" stroke="' + PAP + '" stroke-width=".9" opacity=".5"/><path d="M100,176 L96,192 L102,188 L106,194 L104,180Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.1"/>',
    p: { rx: 31, ry: 45, jaw: .82, kinn: .55, cy: 98, ey: 94, edx: 14, ew: 6.8, eh: 3.6, lid: .4, gaze: [2.2, -.1], btilt: -2.2, bdick: 2.3, by: 81, bAsym: -1.6, nlen: 19, nw: 4.6, my: 126, mw: 10, mc: .5, hals: 17, schatten: .45,
      falten: '<path d="M88,114 Q86,120 88,125"/><path d="M92,70 L96,73"/>' },
    nach: '<path d="M64,98 C54,60 74,40 100,40 C126,40 146,60 136,98 C134,82 130,72 122,66 C112,70 106,66 100,66 C92,70 82,66 76,66 C70,72 66,82 64,98Z" fill="' + INK + '"/>' +
          '<path d="M64,98 C54,60 74,40 100,40 C126,40 146,60 136,98 C134,82 130,72 122,66 C112,70 106,66 100,66 C92,70 82,66 76,66 C70,72 66,82 64,98Z" fill="url(#fn-h2)" opacity=".45"/>' +
          '<path d="M82,44 L74,32 M92,40 L90,26 M104,40 L108,26 M116,42 L124,30 M128,50 L138,42 M70,52 L60,46" stroke="' + INK + '" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M80,52 Q92,46 108,50 M86,60 Q98,54 112,58" stroke="' + PAP + '" stroke-width=".8" fill="none" opacity=".4"/>' +
          '<path d="M72,124 Q76,134 86,138 Q100,142 114,138 Q124,134 128,124 L126,132 Q114,142 100,142 Q86,142 74,132Z" fill="url(#fn-h1)" opacity=".55"/>'
  };

  /* ─────── Leonhard: glatt, schmales Lächeln, Haar ölig zur Seite, hoher Kragen, Uhrkette ─────── */
  G.leonhard = {
    vor: '<path d="M14,200 C18,160 58,148 100,148 C142,148 182,160 186,200Z" fill="' + INK + '"/>' +
         '<path d="M14,200 C18,160 58,148 100,148 C142,148 182,160 186,200Z" fill="url(#fn-h2)" opacity=".4"/>' +
         '<path d="M70,148 L100,200 L130,148 L118,146 L100,176 L82,146Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.2"/>' +
         '<path d="M84,152 Q100,180 116,152 L122,146 Q100,158 78,146Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.2"/>' +
         '<path d="M118,176 Q128,184 138,178" fill="none" stroke="' + MESS + '" stroke-width="1.6"/><circle cx="138" cy="178" r="2.2" fill="' + MESS + '"/>',
    p: { rx: 33, ry: 45, jaw: .78, kinn: .5, cy: 98, ey: 94, edx: 14.5, ew: 6.8, eh: 2.6, lid: -.2, gaze: [.4, 0], btilt: -.8, bdick: 1.9, by: 82, bAsym: -1.6, nlen: 19, nw: 4.4, my: 126, mw: 9.5, mc: 1.5, hals: 17, schatten: .5,
      falten: '<path d="M108,121 Q111,126 109,130"/><path d="M92,122 Q90,124 91,127"/>' },
    nach: '<path d="M64,100 C54,56 78,42 102,42 C128,42 148,58 136,100 C134,84 130,72 122,64 C108,56 90,58 78,66 C70,74 66,86 64,100Z" fill="' + INK + '"/>' +
          '<path d="M64,100 C54,56 78,42 102,42 C128,42 148,58 136,100 C134,84 130,72 122,64 C108,56 90,58 78,66 C70,74 66,86 64,100Z" fill="url(#fn-h2)" opacity=".4"/>' +
          '<path d="M118,48 C104,52 90,60 80,70 M122,50 C108,56 96,64 88,74 M112,46 C100,50 88,58 78,66" stroke="' + PAP + '" stroke-width=".9" fill="none" opacity=".5"/>' +
          '<path d="M82,66 C92,60 108,56 122,64 L100,60Z" fill="' + INK + '"/>' +
          '<path d="M66,106 L67,120 M134,106 L133,120" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M76,146 L82,126 L94,132 L100,152 L106,132 L118,126 L124,146 L108,152 L100,160 L92,152Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<path d="M86,148 L100,172 L114,148 L100,156Z" fill="' + INK + '"/>'
  };

  /* ─────── Der Sekretär (Friedrich): blass, ernst, runde Brille, Haar fällt in die Stirn, Feder in der Tasche ─────── */
  G.sekretaer = {
    vor: '<path d="M16,200 C20,162 60,148 100,148 C140,148 180,162 184,200Z" fill="' + INK + '"/><path d="M16,200 C20,162 60,148 100,148 C140,148 180,162 184,200Z" fill="url(#fn-h1)" opacity=".38"/>' +
         '<path d="M72,150 L100,196 L128,150 L118,146 L100,170 L82,146Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.2"/>' +
         '<path d="M126,176 L158,134" stroke="' + INK + '" stroke-width="1.2"/><path d="M126,176 C140,150 152,138 160,132 C156,146 142,164 126,176Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M130,172 L156,138 M134,166 L152,146" stroke="' + INK + '" stroke-width=".6" opacity=".6"/>',
    p: { rx: 29, ry: 46, jaw: .72, kinn: .52, cy: 98, ey: 94, edx: 13.5, ew: 6.6, eh: 3.4, lid: .6, gaze: [-.3, .4], btilt: 1.6, bdick: 1.8, by: 80, nlen: 21, nw: 4.2, my: 128, mw: 9, mc: -.1, hals: 15, schatten: .5,
      falten: '<path d="M91,110 Q89,117 91,123"/><path d="M109,110 Q111,117 109,123"/><path d="M96,70 L96,76"/>' },
    nach: '<path d="M66,92 C56,56 78,42 102,42 C128,42 144,60 134,92 C132,78 126,68 118,64 C112,74 98,76 88,68 C80,66 74,74 72,84 C70,88 68,90 66,92Z" fill="' + INK + '"/>' +
          '<path d="M66,92 C56,56 78,42 102,42 C128,42 144,60 134,92 C132,78 126,68 118,64 C112,74 98,76 88,68 C80,66 74,74 72,84Z" fill="url(#fn-h2)" opacity=".4"/>' +
          '<path d="M88,68 C94,76 104,80 112,72 M98,74 L96,84 M106,72 L106,80" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<path d="M72,58 Q86,48 104,48 M80,54 Q96,52 112,54" stroke="' + PAP + '" stroke-width=".8" fill="none" opacity=".4"/>' +
          '<path d="M87,122.5 Q93,119 100,121 Q107,119 113,122.5 Q107,125.5 100,124 Q93,125.5 87,122.5Z" fill="' + INK + '"/>' +
          '<circle cx="86.5" cy="94" r="10.6" fill="none" stroke="' + INK + '" stroke-width="1.4"/><circle cx="113.5" cy="94" r="10.6" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' +
          '<path d="M97,92 Q100,89 103,92 M76,92 L68,88 M124,92 L132,88" stroke="' + INK + '" stroke-width="1.3" fill="none"/>' +
          '<path d="M80,89 Q84,86 88,88" stroke="' + PAP + '" stroke-width=".9" fill="none" opacity=".7"/>' +
          '<path d="M74,146 L82,124 L96,132 L100,150 L104,132 L118,124 L126,146 L108,152 L100,158 L92,152Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M88,148 L100,166 L112,148 L100,154Z" fill="' + INK + '"/>'
  };

  /* ─────── Wolfram: Kaufmann, rundes Gesicht, sorgenvolle Brauen, Augenringe, graue Koteletten ─────── */
  G.wolfram = {
    vor: '<path d="M10,200 C14,160 56,146 100,146 C144,146 186,160 190,200Z" fill="' + INK + '"/><path d="M10,200 C14,160 56,146 100,146 C144,146 186,160 190,200Z" fill="url(#fn-h2)" opacity=".35"/>' +
         '<path d="M70,152 Q100,178 130,152 L134,200 L66,200Z" fill="' + PAP2 + '" stroke="' + INK + '" stroke-width="1.3"/>' +
         '<path d="M88,170 L88,200 M100,172 L100,200 M112,170 L112,200" stroke="' + INK + '" stroke-width=".7" opacity=".45"/>' +
         '<circle cx="94" cy="178" r="2" fill="' + MESS + '"/><circle cx="106" cy="186" r="2" fill="' + MESS + '"/><path d="M106,186 Q124,176 130,184" fill="none" stroke="' + MESS + '" stroke-width="1.3"/>',
    p: { rx: 41, ry: 44, jaw: 1, kinn: .8, cy: 100, ey: 95, edx: 16.5, ew: 7, eh: 4.1, lid: .2, gaze: [.4, .5], btilt: 4.4, bdick: 2, by: 80, nlen: 20, nw: 6.4, my: 128, mw: 10.5, mc: -1.7, hals: 24, schatten: .46,
      falten: '<path d="M82,70 Q100,66 118,70"/><path d="M86,75 Q100,72 114,75"/><path d="M79,103 Q86,108 93,104"/><path d="M107,104 Q114,108 121,103"/><path d="M80,118 Q76,126 82,134"/><path d="M120,118 Q124,126 118,134"/><path d="M80,145 Q100,152 120,145"/>' },
    nach: '<path d="M60,90 C56,58 76,46 100,46 C124,46 144,58 140,90 C140,76 134,66 128,62 C120,56 112,58 100,58 C88,58 80,56 72,62 C66,66 60,76 60,90Z" fill="url(#fn-h1)" stroke="' + INK + '" stroke-width="1.4"/>' +
          '<path d="M62,92 C54,100 56,124 66,138 C60,128 62,108 66,98Z" fill="' + INK + '" /><path d="M138,92 C146,100 144,124 134,138 C140,128 138,108 134,98Z" fill="' + INK + '"/>' +
          '<path d="M60,100 Q56,114 62,128 M64,100 Q61,114 66,130 M140,100 Q144,114 138,128 M136,100 Q139,114 134,130" stroke="' + INK + '" stroke-width="1.6" fill="none"/>' +
          '<path d="M72,150 L80,130 L94,136 L100,152 L106,136 L120,130 L128,150 L110,156 L100,162 L90,156Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M92,152 Q100,160 108,152 Q100,170 92,152Z" fill="' + INK + '"/>'
  };

  /* ─────── Adam: Gerichtsdiener, langes Gesicht, Hakennase, Grinsen, schiefer Blick, Amtshut ─────── */
  G.adam = {
    vor: '<path d="M14,200 C18,160 58,148 100,148 C142,148 182,160 186,200Z" fill="' + INK + '"/>' +
         '<path d="M60,152 L88,150 L100,200 L56,200Z" fill="' + PAP2 + '" stroke="' + INK + '" stroke-width="1.3"/><path d="M140,152 L112,150 L100,200 L144,200Z" fill="' + PAP2 + '" stroke="' + INK + '" stroke-width="1.3"/>' +
         '<path d="M60,152 L88,150 L100,200 L56,200Z" fill="url(#fn-h1)" opacity=".4"/><path d="M140,152 L112,150 L100,200 L144,200Z" fill="url(#fn-h2)" opacity=".5"/>' +
         '<circle cx="78" cy="170" r="2.3" fill="' + MESS + '"/><circle cx="74" cy="184" r="2.3" fill="' + MESS + '"/><circle cx="122" cy="170" r="2.3" fill="' + MESS + '"/><circle cx="126" cy="184" r="2.3" fill="' + MESS + '"/>' +
         '<path d="M88,150 L100,168 L112,150Z" fill="' + PAP + '" stroke="' + INK + '" stroke-width="1.2"/>',
    p: { rx: 33, ry: 49, jaw: .86, kinn: .6, cy: 100, ey: 96, edx: 14.5, ew: 6.6, eh: 2.4, lid: .1, gaze: [3, 0], btilt: -3.4, bdick: 2.6, by: 83, bAsym: -3.4, bAsymT: 2.6, nlen: 24, nw: 5.6, my: 130, mw: 11.5, mc: 1.9, hals: 17, schatten: .5,
      falten: '<path d="M87,114 Q83,122 87,130"/><path d="M113,114 Q117,122 113,130"/><path d="M118,127 Q123,125 125,121"/><path d="M80,96 L74,94 M120,96 L126,94"/>' },
    nach: '<path d="M70,102 L68,116 M72,104 L70,114 M130,102 L132,116 M128,104 L130,114" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
          '<path d="M76,124 Q82,140 100,144 Q118,140 124,124 Q116,138 100,140 Q84,138 76,124Z" fill="url(#fn-h1)" opacity=".7"/>' +
          '<path d="M94,129 L96,134 L100,129 L104,134 L106,129" fill="' + PAP + '" stroke="' + INK + '" stroke-width=".8"/>' +
          '<path d="M56,80 C54,66 68,60 100,60 C132,60 146,66 144,80 L150,84 C140,90 60,90 50,84Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
          '<path d="M56,80 C54,66 68,60 100,60 C132,60 146,66 144,80Z" fill="url(#fn-h2)" opacity=".35"/>' +
          '<path d="M64,50 L72,28 C90,22 110,22 128,28 L136,50 C120,58 80,58 64,50Z" fill="' + INK + '"/><path d="M64,50 L72,28 C90,22 110,22 128,28 L136,50 C120,58 80,58 64,50Z" fill="url(#fn-h1)" opacity=".4"/>' +
          '<path d="M62,56 C80,66 120,66 138,56 L144,70 C120,82 80,82 56,70Z" fill="' + HOLZ + '" stroke="' + INK + '" stroke-width="1.3"/>' +
          '<path d="M64,50 C80,60 120,60 136,50 L138,56 C120,66 80,66 62,56Z" fill="' + MESS + '" opacity=".0"/>' +
          '<circle cx="100" cy="64" r="5" fill="' + MESS + '" stroke="' + INK + '" stroke-width="1.1"/><path d="M97,62 L100,66 L103,62" stroke="' + INK + '" stroke-width=".8" fill="none"/>'
  };

  /* Kolorierte Radierung: Tinte und Schraffur bleiben, darunter gedämpfte Lasuren je Figur (kein Grün, kein Rot).
     grund = Papierton des Medaillons, kleid = Tintenflächen in «vor», haar = Tintenflächen in «nach», haut = Gesicht. */
  var FARBE = {
    klara:     { grund: '#c9cfd6', kleid: '#5d6f8c', haar: '#4a2c1a', haut: '#f1dcc4' },
    anton:     { grund: '#e3cf9f', kleid: '#4b3a2c', haar: '#8a8378', haut: '#e2c29c' },
    mutter:    { grund: '#d4cdd6', kleid: '#6a6274', haar: '#3a2e3e', haut: '#efdcc8' },
    karl:      { grund: '#c6d0d8', kleid: '#2f3a52', haar: '#3a2416', haut: '#e8cba8', ersetze: [[HOLZ, '#b88a2e']] },
    leonhard:  { grund: '#d6c8cf', kleid: '#4e3546', haar: '#22160f', haut: '#ecd4b8' },
    sekretaer: { grund: '#e6d9b0', kleid: '#2c3446', haar: '#a88a55', haut: '#efd8bd' },
    wolfram:   { grund: '#dcc4a2', kleid: '#5a3a22', haar: '#6b5a48', haut: '#e6caa6' },
    adam:      { grund: '#cfcac0', kleid: '#3b3f48', haar: '#2a2a2e', haut: '#dcb994' }
  };
  var INKF = 'fill="' + INK + '"';
  function faerbe(teil, farbe, F) {
    if (!teil) return '';
    var t = teil.split(INKF).join('fill="' + farbe + '"');
    // Haar nur aus Schraffur (Anton, Wolfram): Farbfläche unter die Schraffur legen
    t = t.replace(/<path d="([^"]+)" fill="url\(#fn-h1\)" stroke=/g, function (m, d) { return '<path d="' + d + '" fill="' + farbe + '"/>' + m; });
    (F.ersetze || []).forEach(function (r) { t = t.split(r[0]).join(r[1]); });
    return t;
  }

  function svg(id) {
    var g = G[id]; if (!g) return '';
    var F = FARBE[id] || { grund: PAP2, kleid: INK, haar: INK, haut: PAP };
    var p = Object.assign({ id: id, haut: F.haut }, g.p);
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<clipPath id="fnk-' + id + '"><circle cx="100" cy="100" r="96"/></clipPath>' +
      '<circle cx="100" cy="100" r="98" fill="' + F.grund + '"/><circle cx="100" cy="100" r="98" fill="url(#fn-hl)"/>' +
      '<g clip-path="url(#fnk-' + id + ')">' +
      '<path d="M200,70 A110,110 0 0 1 60,200 L200,200Z" fill="url(#fn-h1)" opacity=".18"/>' +
      faerbe(g.vor, F.kleid, F) + kopf(p) + faerbe(g.nach, F.haar, F) +
      '</g><circle cx="100" cy="100" r="96" fill="none" stroke="' + INK + '" stroke-width="1.6"/></svg>';
  }

  window.FIGUREN_GESICHT = svg;
  window.FIGUREN_GESICHT_DEFS = DEFS;
})();
