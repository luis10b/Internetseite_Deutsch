/* Figuren-Netz: ein Blatt Papier auf dem Schreibtisch bei Nacht.
   Die Figuren stehen fest in 2D, die Maus ist die Kerze (ein Licht-Canvas über der Bühne, halbe Auflösung),
   die Beziehungen sind Tintenfäden mit einem Wort in Schreibschrift. Scroll-Auftritt: Brücke mit sticky Bühne,
   die Kerze wird entzündet und die Feder schreibt die Fäden in der Reihenfolge der Handlung.
   Ein rAF-Loop, nur solange die Bühne im Bild ist. Klick öffnet das Porträt (js/figuren-portraet.js). */
(function () {
  'use strict';
  var D = window.FIGUREN, GESICHT = window.FIGUREN_GESICHT;
  var site = document.getElementById('site'), sek = document.getElementById('figuren');
  if (!D || !GESICHT || !site || !sek) return;

  var AUFTRITT = true;   // Scroll-Auftritt an (aus: das Netz steht sofort geschrieben da)
  var reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gross = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  var mitAuftritt = AUFTRITT && !reduziert;
  var NACHT_AUFTRITT = .93, NACHT_FREI = .75, AKT = { I: 'Erster Akt', II: 'Zweiter Akt', III: 'Dritter Akt' };

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var NS = 'http://www.w3.org/2000/svg';
  function sv(tag, cls) { var e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function klemm(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function glatt(v) { v = klemm(v); return v * v * (3 - 2 * v); }
  function sanft(v) { v = klemm(v); return 1 - Math.pow(1 - v, 3); }
  function nach(a, b, t) { return a + (b - a) * t; }
  var byId = {}; D.figuren.forEach(function (f, i) { byId[f.id] = f; f.i = i; });

  /* Reihenfolge der Handlung: jede Kante wird von der schon bekannten Figur zur neuen geschrieben */
  var KANTEN = D.kanten.slice().sort(function (a, b) { return a.n - b.n; });
  var bekannt = { klara: true }; byId.klara.ein = -1;
  KANTEN.forEach(function (k, i) {
    k.von = bekannt[k.a] || !bekannt[k.b] ? k.a : k.b; k.zu = k.von === k.a ? k.b : k.a;
    if (!bekannt[k.zu]) byId[k.zu].ein = i;
    bekannt[k.a] = bekannt[k.b] = true;
  });
  function verbunden(f, g) { return D.kanten.some(function (k) { return (k.a === f.id && k.b === g.id) || (k.b === f.id && k.a === g.id); }); }

  /* ───────── Aufbau ───────── */
  var wurzel = el('div', 'fn');
  wurzel.insertAdjacentHTML('afterbegin', window.FIGUREN_GESICHT_DEFS);
  var bruecke = el('div', 'fn-bruecke' + (mitAuftritt ? '' : ' fn-ohne'));
  var buehne = el('div', 'fn-buehne'); buehne.setAttribute('role', 'group'); buehne.setAttribute('aria-label', 'Netz der Figuren. Eine Figur wählen, um ihr Porträt zu öffnen.');
  var svg = sv('svg', 'fn-linien'); svg.setAttribute('aria-hidden', 'true');
  var defs = sv('defs'), gRuhe = sv('g'), gFrisch = sv('g'), gWort = sv('g', 'fn-wort'), gFang = sv('g');
  [defs, gRuhe, gFrisch, gWort, gFang].forEach(function (g) { svg.appendChild(g); });
  buehne.appendChild(svg);

  KANTEN.forEach(function (k, i) {
    k.ruhe = sv('path', 'fn-ruhe'); k.frisch = sv('path', 'fn-frisch'); k.fang = sv('path', 'fn-fang');
    k.wp = sv('path'); k.wp.id = 'fn-wp-' + i;
    k.wort = sv('text'); var tp = sv('textPath'); tp.setAttribute('href', '#fn-wp-' + i); tp.setAttribute('startOffset', '50%'); tp.textContent = k.feder; k.wort.appendChild(tp);
    var ti = sv('title'); ti.textContent = byId[k.a].name + ' – ' + byId[k.b].name + ': ' + k.feder + '\n«' + k.beleg.z + '»\n' + k.beleg.wer + ', S. ' + k.beleg.s; k.fang.appendChild(ti);
    defs.appendChild(k.wp); gRuhe.appendChild(k.ruhe); gFrisch.appendChild(k.frisch); gWort.appendChild(k.wort); gFang.appendChild(k.fang);
    k.fang.addEventListener('pointerenter', function () { hovK = k; wecke(); });
    k.fang.addEventListener('pointerleave', function () { if (hovK === k) hovK = null; wecke(); });
    k.zug = 0; k.nass = 0; k.wo = 0; k.aus = {};
  });

  D.figuren.forEach(function (f) {
    var b = el('button', 'fn-knoten'); b.type = 'button'; b.dataset.id = f.id;
    b.setAttribute('aria-label', f.name + ', ' + f.rolle + '. Porträt öffnen');
    var bild = el('span', 'fn-bild', GESICHT(f.id)); var nm = el('span', 'fn-name', '<b>' + esc(f.name) + '</b><small>' + esc(f.rolle) + '</small>');
    b.appendChild(bild); b.appendChild(nm); buehne.appendChild(b);
    f.b = b; f.bild = bild; f.nm = nm; f.op = 1; f.aus = {};
    b.addEventListener('click', function () { if (geschrieben) oeffne(f.id); });
    b.addEventListener('pointerenter', function () { hovM = f; wecke(); }); b.addEventListener('pointerleave', function () { if (hovM === f) hovM = null; wecke(); });
    b.addEventListener('focus', function () { fok = f; maus = false; wecke(); }); b.addEventListener('blur', function () { if (fok === f) fok = null; wecke(); });
  });

  var nacht = el('canvas', 'fn-nacht'); nacht.setAttribute('aria-hidden', 'true'); buehne.appendChild(nacht);
  var ctx = nacht.getContext('2d');
  var akt = el('p', 'fn-akt'); akt.setAttribute('aria-hidden', 'true'); buehne.appendChild(akt);
  var hinweis = el('p', 'fn-hinweis'); buehne.appendChild(hinweis);
  var skip = el('button', 'fn-skip', 'Überspringen'); skip.type = 'button'; buehne.appendChild(skip);
  bruecke.appendChild(buehne); wurzel.appendChild(bruecke);

  /* Liste für Handy und Touch */
  var liste = el('ul', 'fn-liste');
  D.figuren.forEach(function (f) {
    var li = el('li', 'fn-karte');
    li.innerHTML = '<span class="fn-bild">' + GESICHT(f.id) + '</span><h3>' + esc(f.name) + '</h3><p class="fn-rolle">' + esc(f.rolle) + '</p><p>' + esc(f.kurz) + '</p>' +
      '<p class="fn-kz">«' + esc(f.zitat.z) + '»<small>' + esc(f.zitat.wer) + ', S. ' + esc(f.zitat.s) + '</small></p>';
    liste.appendChild(li);
  });
  wurzel.appendChild(liste);
  sek.querySelector('.kopf').insertAdjacentElement('afterend', wurzel);
  site.classList.add('fn-an');

  /* Klick: das Porträt öffnet sich als Vollbild (js/figuren-portraet.js) */
  function oeffne(id) { if (gross.matches && window.FN_PORTRAET) window.FN_PORTRAET.oeffne(id, byId[id].b); }

  /* ───────── Zustand: aus (nicht im Bild) · auftritt · frei ───────── */
  var zustand = 'aus', geschrieben = !mitAuftritt;
  function setze(z) {
    if (z === zustand) return;
    zustand = z; wurzel.dataset.zustand = z;
    if (z === 'frei' && !geschrieben) {   // einmal geschrieben, bleibt geschrieben: die frische Tinte trocknet
      geschrieben = true;
      KANTEN.forEach(function (k) { k.zug = 1; k.nass = 1; });
      if (skip === document.activeElement) byId.klara.b.focus({ preventScroll: true });
    }
    skip.hidden = geschrieben;
    hinweis.textContent = geschrieben ? 'Die Maus ist die Kerze · Klick auf eine Figur öffnet ihr Porträt · Esc führt zurück' : 'Scrollen entzündet die Kerze';
    D.figuren.forEach(function (f) { f.b.tabIndex = geschrieben ? 0 : -1; });
  }
  skip.addEventListener('click', function () {
    var r = bruecke.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + r.height - window.innerHeight, left: 0, behavior: 'instant' });
    lies(); wecke();
  });

  /* ───────── Mass und feste Lage (nur bei Grössenänderung) ───────── */
  var W = 1000, H = 700, R0 = 260, RALL = 900, nachtBild = null;
  function mass() {
    var r = buehne.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height;
    var RX = Math.min(W * .34, 560), RY = H * .33, sk = Math.min(1.1, Math.max(.84, H / 760));
    D.figuren.forEach(function (f) {
      f.x = W / 2 + f.pos[0] * RX; f.y = H * .53 + f.pos[1] * RY; f.d = (f.id === 'klara' ? 138 : 108) * sk;
      f.b.style.transform = 'translate3d(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px,0)';
      f.nm.style.transform = 'translateY(' + (f.d / 2 + 10).toFixed(1) + 'px)';
      f.aus.sc = null;
    });
    KANTEN.forEach(function (k, i) {
      var A = byId[k.von], B = byId[k.zu], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
      var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, nx = -dy / L, ny = dx / L;
      var s = (mx - W / 2) * nx + (my - H * .53) * ny >= 0 ? 1 : -1;   // der Bogen zeigt von der Mitte weg
      if (Math.abs((mx - W / 2) * nx + (my - H * .53) * ny) < 8) s = i % 2 ? 1 : -1;
      var cx = mx + nx * L * .1 * s, cy = my + ny * L * .1 * s;
      var d = 'M' + A.x.toFixed(1) + ' ' + A.y.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + B.x.toFixed(1) + ' ' + B.y.toFixed(1);
      k.ruhe.setAttribute('d', d); k.frisch.setAttribute('d', d); k.fang.setAttribute('d', d);
      var links = A.x <= B.x;   // das Wort läuft immer von links nach rechts
      k.wp.setAttribute('d', links ? d : 'M' + B.x.toFixed(1) + ' ' + B.y.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + A.x.toFixed(1) + ' ' + A.y.toFixed(1));
      k.L = k.frisch.getTotalLength(); k.frisch.style.strokeDasharray = k.L.toFixed(1) + ' ' + (k.L + 2).toFixed(1); k.aus = {};
    });
    setzeWoerter();
    R0 = Math.max(210, Math.min(300, Math.min(W, H) * .34)); RALL = Math.hypot(W, H) * .62;
    nacht.width = Math.max(1, Math.round(W / 2)); nacht.height = Math.max(1, Math.round(H / 2));
    // Nachtschicht in der Farbe des Leders: ausserhalb des Lichts geht das Blatt nahtlos in den Abschnitt über
    nachtBild = document.createElement('canvas'); nachtBild.width = nacht.width; nachtBild.height = nacht.height;
    var c = nachtBild.getContext('2d'); c.fillStyle = '#2a1812'; c.fillRect(0, 0, nacht.width, nacht.height);
    if (lx == null) { lx = byId.klara.x; ly = byId.klara.y; lr = mitAuftritt ? 0 : R0; }
    gezeichnet = null;
  }

  /* Wörter dorthin, wo sie keine Figur, keinen Namen und kein anderes Wort verdecken (gierig, längste Fäden zuerst).
     Jedes Wort wird als Reihe von Punkten entlang seines Fadens geprüft, so stimmt es auch für schräge Wörter. */
  function setzeWoerter() {
    var br = buehne.getBoundingClientRect(), kaesten = [], belegt = [], STELLEN = [.5, .44, .56, .38, .62, .32, .68, .27, .73, .22, .78];
    D.figuren.forEach(function (f) { [].forEach.call(f.nm.children, function (c) { var r = c.getBoundingClientRect(); kaesten.push([r.left - br.left - 6, r.top - br.top - 4, r.right - br.left + 6, r.bottom - br.top + 4]); }); });
    function frei(x, y) {
      var s = 1e9;
      D.figuren.forEach(function (f) { s = Math.min(s, Math.hypot(x - f.x, y - f.y) - f.d / 2 - 8); });
      kaesten.forEach(function (k) { s = Math.min(s, Math.max(k[0] - x, x - k[2], k[1] - y, y - k[3])); });
      belegt.forEach(function (b) { s = Math.min(s, Math.hypot(x - b[0], y - b[1]) - 26); });
      return s;
    }
    KANTEN.slice().sort(function (a, b) { return b.L - a.L; }).forEach(function (k) {
      var L = k.wp.getTotalLength(), bw = k.wort.getComputedTextLength() || k.feder.length * 9, best = .5, bestS = -1e9, bestP = null, bestU = 1;
      var VERSUCHE = []; STELLEN.forEach(function (t) { VERSUCHE.push([t, 1], [t, -1]); });   // über oder unter dem Faden
      VERSUCHE.some(function (v) {
        var t = v[0], o = v[1] > 0 ? 14 : -11, pts = [], s = 1e9;
        for (var j = 0; j <= 6; j++) {
          var l = Math.max(0, Math.min(L, L * t + bw * (j / 6 - .5))), q = k.wp.getPointAtLength(l), q2 = k.wp.getPointAtLength(Math.min(L, l + 1));
          var dx = q2.x - q.x, dy = q2.y - q.y, n = Math.hypot(dx, dy) || 1, x = q.x + dy / n * o, y = q.y - dx / n * o;   // Mitte der Schrift liegt über dem Faden
          pts.push([x, y]); s = Math.min(s, frei(x, y));
        }
        if (s > bestS) { bestS = s; best = t; bestP = pts; bestU = v[1]; }
        return s > 0;
      });
      belegt.push.apply(belegt, bestP);
      k.wort.firstChild.setAttribute('startOffset', (best * 100).toFixed(0) + '%');
      k.wort.setAttribute('dy', bestU > 0 ? '-6' : '19');
    });
  }

  /* ───────── Eingaben ───────── */
  var hov = null, hovM = null, fok = null, hovK = null, maus = false, mx = 0, my = 0;   // hov = Maus auf einer Figur, sonst Tastaturfokus, solange die Maus ruht
  buehne.addEventListener('pointermove', function (e) { var r = buehne.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; maus = true; wecke(); });
  buehne.addEventListener('pointerleave', function () { maus = false; wecke(); });

  /* Scroll: Ziel-p aus der Lage der Brücke; Sprünge (Neuladen, Menüsprung, Überspringen) werden hart gesetzt */
  var p = 0, zielP = 0;
  function lies() {
    if (!mitAuftritt) { zielP = 1; p = 1; return; }
    var r = bruecke.getBoundingClientRect(), T = Math.max(1, r.height - window.innerHeight);
    zielP = klemm(-r.top / T);
    if (Math.abs(zielP - p) > .25) p = zielP;
  }
  window.addEventListener('scroll', function () { if (sichtbar) { lies(); wecke(); } }, { passive: true });

  /* ───────── Bild ───────── */
  var lx = null, ly = 0, lr = 0, na = mitAuftritt ? NACHT_AUFTRITT : NACHT_FREI, gezeichnet = null;
  var SEG = .67 / KANTEN.length;

  function schreibe(cache, key, el, wert, fn) { if (cache[key] !== wert) { cache[key] = wert; fn(el, wert); } }
  function setOp(e, v) { e.style.opacity = v; }
  function setOff(e, v) { e.style.strokeDashoffset = v; }

  function auftritt(dt) {
    var kl = byId.klara, pz = p;
    // Licht: zuerst auf Klara entzündet, dann mit der Feder von Figur zu Figur, zuletzt über das ganze Netz gehoben
    var zx = kl.x, zy = kl.y, zr = R0 * sanft((pz - .05) / .08), aktTxt = '';
    if (pz >= .13 && pz < .8) {
      var i = Math.min(KANTEN.length - 1, Math.floor((pz - .13) / SEG)), u = (pz - .13 - i * SEG) / SEG, k = KANTEN[i];
      var vorher = i ? byId[KANTEN[i - 1].zu] : kl, A = byId[k.von], B = byId[k.zu];
      if (u < .25) { var m = glatt(u / .25); zx = nach(vorher.x, A.x, m); zy = nach(vorher.y, A.y, m); }
      else { var z = sanft((u - .2) / .65); zx = nach(A.x, B.x, z); zy = nach(A.y, B.y, z); }
      zr = R0; aktTxt = AKT[k.akt] || '';
    } else if (pz >= .8) {
      var e = byId[KANTEN[KANTEN.length - 1].zu], h = glatt((pz - .8) / .1);
      zx = nach(e.x, W / 2, h); zy = nach(e.y, H * .5, h); zr = nach(R0, RALL, h);
    }
    lx = zx; ly = zy; lr = zr; na = NACHT_AUFTRITT;
    if (akt.textContent !== aktTxt) akt.textContent = aktTxt;
    akt.style.opacity = aktTxt ? 1 : 0;
    KANTEN.forEach(function (k, i) {
      var u = (pz - .13 - i * SEG) / SEG, zg = sanft((u - .2) / .65);
      schreibe(k.aus, 'off', k.frisch, (k.L * (1 - zg)).toFixed(1), setOff);
      schreibe(k.aus, 'fo', k.frisch, zg > 0 ? '1' : '0', setOp);
      schreibe(k.aus, 'ro', k.ruhe, '0', setOp);
      schreibe(k.aus, 'wo', k.wort, glatt((u - .7) / .3).toFixed(3), setOp);
      if (byId[k.zu].ein === i) byId[k.zu].op = glatt((u - .6) / .3);
    });
    kl.op = glatt((pz - .05) / .08);
    D.figuren.forEach(function (f) { schreibe(f.aus, 'op', f.b, f.op.toFixed(3), setOp); schreibe(f.aus, 'sc', f.bild, 'scale(' + (f.d / 100).toFixed(3) + ')', function (e, v) { e.style.transform = v; }); });
    return true;
  }

  function frei(dt, t) {
    hov = hovM || (maus ? null : fok);
    var a = reduziert ? 1 : 1 - Math.exp(-dt * 8), ar = reduziert ? 1 : 1 - Math.exp(-dt * 5), ruhig = true;
    // Licht: Hover/Fokus hebt die Kerze bis zur fernsten Nachbarfigur, sonst folgt es der Maus, ohne Maus Klara
    var zx, zy, zr = R0;
    if (hov) {
      zx = hov.x; zy = hov.y;
      D.figuren.forEach(function (g) { if (g !== hov && verbunden(hov, g)) zr = Math.max(zr, Math.hypot(g.x - hov.x, g.y - hov.y) + 70); });
      zr = Math.min(zr, Math.hypot(W, H));
    } else if (maus) { zx = mx; zy = my; } else { zx = byId.klara.x; zy = byId.klara.y; }
    var zn = NACHT_FREI + (mitAuftritt && p < .9 ? .14 * klemm((.9 - p) / .5) : 0);   // zurückgescrollt: das Licht dimmt nur
    lx += (zx - lx) * a; ly += (zy - ly) * a; lr += (zr - lr) * ar; na += (zn - na) * (reduziert ? 1 : 1 - Math.exp(-dt * 3));
    if (Math.abs(zx - lx) + Math.abs(zy - ly) + Math.abs(zr - lr) > .3 || Math.abs(zn - na) > .002) ruhig = false;
    akt.style.opacity = 0;
    // Fäden: Hover schreibt die Fäden der Figur frisch (0,7 s), danach trocknet die Tinte zurück (0,4 s)
    KANTEN.forEach(function (k) {
      var heiss = (hov && (hov.id === k.a || hov.id === k.b)) || hovK === k;
      if (heiss) { k.nass = 1; k.zug = Math.min(1, k.zug + dt / .7); } else { k.nass = Math.max(0, k.nass - dt / .4); if (!k.nass) k.zug = 0; }
      if (reduziert) { if (heiss) k.zug = 1; else { k.nass = 0; k.zug = 0; } }
      var zw = heiss ? 1 : hov ? .3 : .66;
      k.wo += (zw - k.wo) * (reduziert ? 1 : 1 - Math.exp(-dt * 9));
      if ((heiss && k.zug < 1) || (!heiss && k.nass > 0) || Math.abs(zw - k.wo) > .004) ruhig = false;
      schreibe(k.aus, 'off', k.frisch, (k.L * (1 - sanft(k.zug))).toFixed(1), setOff);
      schreibe(k.aus, 'fo', k.frisch, k.nass.toFixed(3), setOp);
      schreibe(k.aus, 'ro', k.ruhe, hov && !heiss ? '.45' : '1', setOp);
      schreibe(k.aus, 'wo', k.wort, k.wo.toFixed(3), setOp);
    });
    // Figuren: ohne Verbindung zur gewählten treten sie zurück
    D.figuren.forEach(function (f) {
      var zo = hov && hov !== f && !verbunden(hov, f) ? .38 : 1;
      f.op += (zo - f.op) * (reduziert ? 1 : 1 - Math.exp(-dt * 9)); if (Math.abs(zo - f.op) > .004) ruhig = false;
      schreibe(f.aus, 'op', f.b, f.op.toFixed(3), setOp);
      schreibe(f.aus, 'sc', f.bild, 'scale(' + (f.d / 100 * (hov === f ? 1.07 : 1)).toFixed(3) + ')', function (e, v) { e.style.transform = v; });
    });
    return ruhig;
  }

  function kerze(t) {
    var r = lr * (reduziert ? 1 : 1 + .01 * (Math.sin(t * 1.7) + Math.sin(t * 2.9 + 1) + Math.sin(t * 4.3 + 2)) / 3);
    var sig = (lx / 2).toFixed(1) + ',' + (ly / 2).toFixed(1) + ',' + (r / 2).toFixed(1) + ',' + na.toFixed(3);
    if (sig === gezeichnet || !nachtBild) return; gezeichnet = sig;
    var cw = nacht.width, ch = nacht.height, x = lx / 2, y = ly / 2, rr = r / 2;
    ctx.globalCompositeOperation = 'copy'; ctx.globalAlpha = na; ctx.drawImage(nachtBild, 0, 0);
    ctx.globalAlpha = 1;
    if (rr > .5) {
      ctx.globalCompositeOperation = 'destination-out';
      var g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.5, 'rgba(0,0,0,.92)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(Math.max(0, x - rr), Math.max(0, y - rr), Math.min(cw, rr * 2), Math.min(ch, rr * 2));
      ctx.globalCompositeOperation = 'source-over';
      var w = ctx.createRadialGradient(x, y, 0, x, y, rr * .8); w.addColorStop(0, 'rgba(255,170,80,.10)'); w.addColorStop(1, 'rgba(255,170,80,0)');
      ctx.fillStyle = w; ctx.fillRect(Math.max(0, x - rr), Math.max(0, y - rr), Math.min(cw, rr * 2), Math.min(ch, rr * 2));
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  /* ───────── Loop ───────── */
  var laeuft = false, sichtbar = false, id = 0, letzte = 0, t0 = performance.now(), messung = null;
  function schritt(now) {
    id = 0; if (!laeuft) return;
    var dt = Math.min(.05, (now - letzte) / 1000 || .016); letzte = now;
    if (window.FN_PORTRAET && window.FN_PORTRAET.zustand().offen) { id = requestAnimationFrame(schritt); return; }   // hinter dem Porträt ruht das Netz
    var t0a = performance.now();
    if (mitAuftritt) {
      if (Math.abs(zielP - p) > .25) p = zielP; else { p += (zielP - p) * (1 - Math.exp(-dt * 5)); if (Math.abs(zielP - p) < .0005) p = zielP; }
    }
    setze(geschrieben || p >= .9 ? 'frei' : 'auftritt');
    var ruhig = zustand === 'frei' ? frei(dt, now) : (auftritt(dt), p === zielP);
    kerze((now - t0) / 1000);
    if (messung) { messung.arbeit.push(performance.now() - t0a); messung.abst.push(dt * 1000); }
    if (reduziert && ruhig) { laeuft = false; return; }
    id = requestAnimationFrame(schritt);
  }
  function start() {
    if (!gross.matches || !sichtbar || laeuft) return;
    lies(); if (mitAuftritt) p = zielP;   // (Wieder-)Start: kein Nachspulen
    laeuft = true; letzte = performance.now(); id = requestAnimationFrame(schritt);
  }
  function wecke() { if (!laeuft) start(); }
  function halt() { laeuft = false; if (id) cancelAnimationFrame(id); id = 0; zustand = 'aus'; wurzel.dataset.zustand = 'aus'; }

  setze(geschrieben ? 'frei' : 'auftritt');
  new ResizeObserver(function () { mass(); lies(); wecke(); }).observe(buehne);
  new IntersectionObserver(function (es) { sichtbar = es[es.length - 1].isIntersecting; if (sichtbar) { mass(); start(); } else halt(); }, { rootMargin: '80px' }).observe(buehne);
  document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else if (sichtbar) start(); });
  (gross.addEventListener ? gross.addEventListener.bind(gross, 'change') : gross.addListener.bind(gross))(function () { if (!gross.matches) halt(); else { mass(); start(); } });

  /* Prüfzugang für Messungen (kein Einfluss auf die Seite) */
  window.__fn = {
    messen: function () { return { W: W, H: H, p: p, zielP: zielP, zustand: zustand, geschrieben: geschrieben, laeuft: laeuft, licht: [lx, ly, lr, na] }; },
    zeit: function (ms) { messung = { arbeit: [], abst: [] }; return new Promise(function (ok) { setTimeout(function () { var m = messung; messung = null; function med(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? +a[a.length >> 1].toFixed(2) : null; } function mx(a) { return a.length ? +Math.max.apply(null, a).toFixed(2) : null; } ok({ n: m.arbeit.length, arbeitMedian: med(m.arbeit), arbeitMax: mx(m.arbeit), abstandMedian: med(m.abst), abstandMax: mx(m.abst) }); }, ms || 5000); }); }
  };
})();
