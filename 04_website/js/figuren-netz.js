/* Figuren-Netz: ein Blatt Papier auf dem Schreibtisch bei Nacht.
   Die Maus ist die Kerze (Flamme statt Zeiger, weich auslaufendes Licht auf einem Canvas in halber Auflösung).
   Die Figuren folgen der Maus federnd in Tiefenstaffelung und atmen leicht; die Beziehungen sind Tintenfäden
   mit einem Wort in Schreibschrift. Scroll-Auftritt: Brücke mit sticky Bühne, die Kerze wird entzündet und die
   Feder schreibt die Fäden in der Reihenfolge der Handlung. Ein rAF-Loop, nur solange die Bühne im Bild ist.
   Klick öffnet das Porträt (js/figuren-portraet.js). */
(function () {
  'use strict';
  var D = window.FIGUREN, GESICHT = window.FIGUREN_GESICHT;
  var site = document.getElementById('site'), sek = document.getElementById('figuren');
  if (!D || !GESICHT || !site || !sek) return;

  var AUFTRITT = true;   // Scroll-Auftritt an (aus: das Netz steht sofort geschrieben da)
  var reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gross = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  var mitAuftritt = AUFTRITT && !reduziert;
  var NACHT_AUFTRITT = 1, NACHT_FREI = .78, AKT = { I: 'Erster Akt', II: 'Zweiter Akt', III: 'Dritter Akt' };

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var NS = 'http://www.w3.org/2000/svg';
  function sv(tag, cls) { var e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function klemm(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function glatt(v) { v = klemm(v); return v * v * (3 - 2 * v); }
  function sanft(v) { v = klemm(v); return 1 - Math.pow(1 - v, 3); }
  function nach(a, b, t) { return a + (b - a) * t; }
  function folge(rate, dt) { return reduziert ? 1 : 1 - Math.exp(-dt * rate); }
  var byId = {}; D.figuren.forEach(function (f, i) { byId[f.id] = f; f.i = i; });

  /* Reihenfolge der Handlung: jede Kante wird von der schon bekannten Figur zur neuen geschrieben */
  var KANTEN = D.kanten.slice().sort(function (a, b) { return a.n - b.n; });
  var bekannt = { klara: true }; byId.klara.ein = -1;
  KANTEN.forEach(function (k, i) {
    k.von = bekannt[k.a] || !bekannt[k.b] ? k.a : k.b; k.zu = k.von === k.a ? k.b : k.a;
    if (!bekannt[k.zu]) byId[k.zu].ein = i;
    bekannt[k.a] = bekannt[k.b] = true;
  });
  D.figuren.forEach(function (f) { f.nb = D.figuren.filter(function (g) { return g !== f && D.kanten.some(function (k) { return (k.a === f.id && k.b === g.id) || (k.b === f.id && k.a === g.id); }); }); });
  function verbunden(f, g) { return f.nb.indexOf(g) >= 0; }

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
    k.frisch.setAttribute('pathLength', '1');   // Strich wächst über dashoffset 1 → 0, auch wenn sich der Faden mitbewegt
    k.wp = sv('path'); k.wp.id = 'fn-wp-' + i;
    k.wort = sv('text'); var tp = sv('textPath'); tp.setAttribute('href', '#fn-wp-' + i); tp.setAttribute('startOffset', '50%'); tp.textContent = k.feder; k.wort.appendChild(tp);
    var ti = sv('title'); ti.textContent = byId[k.a].name + ' und ' + byId[k.b].name + ': ' + k.feder + '\n«' + k.beleg.z + '»\n' + k.beleg.wer + ', S. ' + k.beleg.s; k.fang.appendChild(ti);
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
    f.b = b; f.bild = bild; f.nm = nm; f.op = 1; f.hv = 0; f.aus = {};
    f.z = f.pos[2];   // Tiefe: vorne bewegt sich mehr
    b.addEventListener('click', function () { if (geschrieben) oeffne(f.id); });
    b.addEventListener('pointerenter', function () { hovM = f; wecke(); }); b.addEventListener('pointerleave', function () { if (hovM === f) hovM = null; wecke(); });
    b.addEventListener('focus', function () { fok = f; maus = false; wecke(); }); b.addEventListener('blur', function () { if (fok === f) fok = null; wecke(); });
  });

  var nacht = el('canvas', 'fn-nacht'); nacht.setAttribute('aria-hidden', 'true'); buehne.appendChild(nacht);
  var ctx = nacht.getContext('2d');
  var flamme = el('span', 'fn-kerze', '<i></i>'); flamme.setAttribute('aria-hidden', 'true'); buehne.appendChild(flamme);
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
  function portraetOffen() { return !!(window.FN_PORTRAET && window.FN_PORTRAET.zustand().offen); }

  /* ───────── Zustand: aus (nicht im Bild) · auftritt · frei ───────── */
  var zustand = 'aus', geschrieben = !mitAuftritt, seitFrei = 9;
  function setze(z) {
    if (z === zustand) return;
    zustand = z; wurzel.dataset.zustand = z;
    if (z === 'frei' && !geschrieben) {   // einmal geschrieben, bleibt geschrieben: die frische Tinte trocknet
      geschrieben = true; seitFrei = 0;
      KANTEN.forEach(function (k) { k.zug = 1; k.nass = 1; k.wo = 1; });
      if (skip === document.activeElement) byId.klara.b.focus({ preventScroll: true });
    }
    skip.hidden = geschrieben;
    hinweis.textContent = geschrieben ? 'Die Maus ist die Kerze. Klick auf eine Figur, öffne ihr Porträt.' : 'Scrolle, und die Kerze wird entzündet.';
    D.figuren.forEach(function (f) { f.b.tabIndex = geschrieben ? 0 : -1; });
  }
  skip.addEventListener('click', function () {
    var r = bruecke.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + r.height - window.innerHeight, left: 0, behavior: 'instant' });
    lies(); wecke();
  });

  /* ───────── Lage ───────── */
  var W = 1000, H = 700, R0 = 320, RALL = 900, MY = .53;
  function pfad(A, B, k) {   // leicht gebogener, handgezogener Faden (Bogen zeigt von der Mitte weg)
    var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    var cx = (A.x + B.x) / 2 + nx * L * .1 * k.s, cy = (A.y + B.y) / 2 + ny * L * .1 * k.s, c = ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ';
    return ['M' + A.x.toFixed(1) + ' ' + A.y.toFixed(1) + 'Q' + c + B.x.toFixed(1) + ' ' + B.y.toFixed(1), 'M' + B.x.toFixed(1) + ' ' + B.y.toFixed(1) + 'Q' + c + A.x.toFixed(1) + ' ' + A.y.toFixed(1)];
  }
  function setzeFaeden() {
    KANTEN.forEach(function (k) {
      var A = byId[k.von], B = byId[k.zu], d = pfad(A, B, k);
      if (k.aus.d === d[0]) return; k.aus.d = d[0];
      k.ruhe.setAttribute('d', d[0]); k.frisch.setAttribute('d', d[0]); k.fang.setAttribute('d', d[0]);
      k.wp.setAttribute('d', A.x <= B.x ? d[0] : d[1]);   // das Wort läuft immer von links nach rechts
    });
  }
  function mass() {
    var r = buehne.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height;
    var RX = Math.min(W * .34, 560), RY = H * .33, sk = Math.min(1.1, Math.max(.84, H / 760));
    D.figuren.forEach(function (f) {
      f.x0 = W / 2 + f.pos[0] * RX; f.y0 = H * MY + f.pos[1] * RY; f.x = f.x0; f.y = f.y0; f.d = (f.id === 'klara' ? 138 : 108) * sk;
      f.nm.style.transform = 'translateY(' + (f.d / 2 + 10).toFixed(1) + 'px)';
      f.b.style.transform = 'translate3d(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px,0)'; f.aus = {};
    });
    KANTEN.forEach(function (k, i) {
      var A = byId[k.von], B = byId[k.zu], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
      var q = ((A.x + B.x) / 2 - W / 2) * (-dy / L) + ((A.y + B.y) / 2 - H * MY) * (dx / L);
      k.s = Math.abs(q) < 8 ? (i % 2 ? 1 : -1) : q > 0 ? 1 : -1; k.aus = {};
    });
    setzeFaeden(); setzeWoerter();
    R0 = Math.max(290, Math.min(400, Math.min(W, H) * .44)); RALL = Math.hypot(W, H) * .8;
    nacht.width = Math.max(1, Math.round(W / 2)); nacht.height = Math.max(1, Math.round(H / 2));
    if (lx == null) { lx = byId.klara.x; ly = byId.klara.y; lr = mitAuftritt ? 0 : R0; }
  }

  /* Wörter dorthin, wo sie keine Figur, keinen Namen und kein anderes Wort verdecken (gierig, längste Fäden zuerst).
     Jedes Wort wird als Reihe von Punkten entlang seines Fadens geprüft, so stimmt es auch für schräge Wörter. */
  function setzeWoerter() {
    var br = buehne.getBoundingClientRect(), kaesten = [], belegt = [], STELLEN = [.5, .44, .56, .38, .62, .32, .68, .27, .73, .22, .78];
    D.figuren.forEach(function (f) { [].forEach.call(f.nm.children, function (c) { var r = c.getBoundingClientRect(); kaesten.push([r.left - br.left - 6, r.top - br.top - 4, r.right - br.left + 6, r.bottom - br.top + 4]); }); });
    function frei(x, y) {
      var s = 1e9;
      D.figuren.forEach(function (f) { s = Math.min(s, Math.hypot(x - f.x, y - f.y) - f.d / 2 - 12); });
      kaesten.forEach(function (k) { s = Math.min(s, Math.max(k[0] - x, x - k[2], k[1] - y, y - k[3])); });
      belegt.forEach(function (b) { s = Math.min(s, Math.hypot(x - b[0], y - b[1]) - 26); });
      return s;
    }
    KANTEN.map(function (k) { return [k, k.wp.getTotalLength()]; }).sort(function (a, b) { return b[1] - a[1]; }).forEach(function (e) {
      var k = e[0], L = e[1], bw = k.wort.getComputedTextLength() || k.feder.length * 9, best = .5, bestS = -1e9, bestP = null, bestU = 1;
      var VERSUCHE = []; STELLEN.forEach(function (t) { VERSUCHE.push([t, 1], [t, -1]); });   // über oder unter dem Faden
      VERSUCHE.some(function (v) {
        var t = v[0], o = v[1] > 0 ? 14 : -11, pts = [], s = 1e9;
        for (var j = 0; j <= 6; j++) {
          var l = Math.max(0, Math.min(L, L * t + bw * (j / 6 - .5))), q = k.wp.getPointAtLength(l), q2 = k.wp.getPointAtLength(Math.min(L, l + 1));
          var dx = q2.x - q.x, dy = q2.y - q.y, n = Math.hypot(dx, dy) || 1, x = q.x + dy / n * o, y = q.y - dx / n * o;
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
  if (window.Einmal && mitAuftritt) Einmal.registriere(bruecke, function () { mitAuftritt = false; geschrieben = true; bruecke.classList.add('fn-ohne'); lies(); wecke(); });

  /* ───────── Mitbewegung: das Blatt folgt der Maus federnd, vorne mehr als hinten, dazu ruhiges Atmen ───────── */
  var ox = 0, oy = 0, vx = 0, vy = 0;
  function bewege(dt, t) {
    if (reduziert) return true;
    var tx = maus && !portraetOffen() ? (mx / W - .5) * 2 : 0, ty = maus && !portraetOffen() ? (my / H - .5) * 2 : 0;
    vx += (24 * (tx - ox) - 7 * vx) * dt; vy += (24 * (ty - oy) - 7 * vy) * dt; ox += vx * dt; oy += vy * dt;
    D.figuren.forEach(function (f) {
      var tiefe = .45 + (f.z + .55) * 1.05;   // 0,45 hinten … 1,5 vorne
      f.x = f.x0 + ox * 30 * tiefe + Math.cos(t * .00041 + f.i * 2.1) * 2.5;
      f.y = f.y0 + oy * 20 * tiefe + Math.sin(t * .00057 + f.i * 1.7) * 3.5;
      var s = 'translate3d(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px,0)';
      if (f.aus.tr !== s) { f.aus.tr = s; f.b.style.transform = s; }
    });
    setzeFaeden();
    return Math.abs(vx) + Math.abs(vy) < .001 && Math.abs(tx - ox) + Math.abs(ty - oy) < .001;
  }

  /* ───────── Bild ───────── */
  var lx = null, ly = 0, lr = 0, na = mitAuftritt ? NACHT_AUFTRITT : NACHT_FREI;
  var SEG = .67 / KANTEN.length;
  function schreibe(cache, key, el, wert, fn) { if (cache[key] !== wert) { cache[key] = wert; fn(el, wert); } }
  function setOp(e, v) { e.style.opacity = v; }
  function setOff(e, v) { e.style.strokeDashoffset = v; }
  function setTr(e, v) { e.style.transform = v; }
  function figur(f, sicht, extra) {   // Auftreten: einblenden und sanft auf volle Grösse
    schreibe(f.aus, 'op', f.b, f.op.toFixed(3), setOp);
    schreibe(f.aus, 'sc', f.bild, 'scale(' + (f.d / 100 * (.9 + .1 * sicht) * extra).toFixed(3) + ')', setTr);
  }

  function auftritt() {
    var kl = byId.klara, pz = p;
    // Licht: Funke auf Klara, dann öffnet sich die Kerze; mit der Feder von Figur zu Figur; zuletzt über das ganze Netz gehoben
    var zx = kl.x, zy = kl.y, zr = pz < .05 ? 46 * glatt(pz / .05) : nach(46, R0, sanft((pz - .05) / .08)), aktTxt = '';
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
    if (akt.textContent !== aktTxt && aktTxt) akt.textContent = aktTxt;
    schreibe(akt, 'op', akt, aktTxt ? '1' : '0', setOp);
    KANTEN.forEach(function (k, i) {
      var u = (pz - .13 - i * SEG) / SEG, zg = sanft((u - .2) / .65);
      schreibe(k.aus, 'off', k.frisch, (1 - zg).toFixed(4), setOff);
      schreibe(k.aus, 'fo', k.frisch, zg > .001 ? '1' : '0', setOp);
      schreibe(k.aus, 'ro', k.ruhe, '0', setOp);
      schreibe(k.aus, 'wo', k.wort, glatt((u - .72) / .28).toFixed(3), setOp);
      if (byId[k.zu].ein === i) byId[k.zu].sicht = glatt((u - .62) / .3);
    });
    kl.sicht = glatt((pz - .06) / .07);
    D.figuren.forEach(function (f) { f.op = f.sicht; figur(f, f.sicht, 1); });
    return true;
  }

  function frei(dt) {
    hov = hovM || (maus ? null : fok);
    var ruhig = true; seitFrei += dt;
    // Licht: es ist die Flamme an der Maus; über einer Figur hebt sich die Kerze, bis ihre Nachbarn im Licht liegen
    var zx, zy, zr = R0;
    if (maus) { zx = mx; zy = my; } else if (hov) { zx = hov.x; zy = hov.y; } else { zx = byId.klara.x; zy = byId.klara.y; }
    if (hov) hov.nb.forEach(function (g) { zr = Math.max(zr, (Math.hypot(g.x - zx, g.y - zy) + 90) * 1.25); });
    zr = Math.min(zr, RALL);
    var zn = NACHT_FREI + (mitAuftritt && p < .9 ? .12 * klemm((.9 - p) / .5) : 0);   // zurückgescrollt: das Licht dimmt nur
    var a = seitFrei < 1.4 ? folge(3.5, dt) : maus ? folge(22, dt) : folge(5, dt);   // nach dem Auftritt gleitet das Licht ruhig zur Maus
    lx += (zx - lx) * a; ly += (zy - ly) * a; lr += (zr - lr) * folge(4, dt); na += (zn - na) * folge(3, dt);
    if (Math.abs(zx - lx) + Math.abs(zy - ly) + Math.abs(zr - lr) > .3 || Math.abs(zn - na) > .002) ruhig = false;
    schreibe(akt, 'op', akt, '0', setOp);
    // Fäden: Hover schreibt die Fäden der Figur frisch (0,7 s), danach trocknet die Tinte zurück (0,6 s)
    KANTEN.forEach(function (k) {
      var heiss = (hov && (hov.id === k.a || hov.id === k.b)) || hovK === k;
      if (heiss) { k.nass = Math.min(1, k.nass + dt / .15); if (k.nass >= 1 || k.zug > 0) k.zug = Math.min(1, k.zug + dt / .7); }
      else { k.nass = Math.max(0, k.nass - dt / .6); if (!k.nass) k.zug = 0; }
      if (reduziert) { k.nass = heiss ? 1 : 0; k.zug = heiss ? 1 : 0; }
      var zw = heiss ? 1 : hov ? .28 : .7;
      k.wo += (zw - k.wo) * folge(8, dt);
      if ((heiss && k.zug < 1) || (!heiss && k.nass > 0) || Math.abs(zw - k.wo) > .004) ruhig = false;
      schreibe(k.aus, 'off', k.frisch, (1 - sanft(k.zug)).toFixed(4), setOff);
      schreibe(k.aus, 'fo', k.frisch, k.nass.toFixed(3), setOp);
      schreibe(k.aus, 'ro', k.ruhe, hov && !heiss ? '.45' : '1', setOp);
      schreibe(k.aus, 'wo', k.wort, k.wo.toFixed(3), setOp);
    });
    // Figuren: ohne Verbindung zur gewählten treten sie zurück, die gewählte hebt sich leicht
    D.figuren.forEach(function (f) {
      var zo = hov && hov !== f && !verbunden(hov, f) ? .34 : 1, zh = hov === f ? 1 : 0;
      f.op += (zo - f.op) * folge(8, dt); f.hv += (zh - f.hv) * folge(10, dt);
      if (Math.abs(zo - f.op) + Math.abs(zh - f.hv) > .004) ruhig = false;
      figur(f, 1, 1 + .07 * f.hv);
    });
    return ruhig;
  }

  /* Kerze: weich auslaufendes Licht (kein Scheinwerferkreis), warm im Kern, ruhiges Flackern wie eine Flamme */
  var flammeAn = -1;
  function kerze(t) {
    var n1 = reduziert ? 0 : (Math.sin(t * 5.1) + Math.sin(t * 8.7 + 1.3) + Math.sin(t * 13.3 + 2.1)) / 3;
    var n2 = reduziert ? 0 : (Math.sin(t * 6.3 + .7) + Math.sin(t * 10.9 + 2.9)) / 2;
    var r = lr * (1 + .025 * n1), x = (lx + n2 * 1.6) / 2, y = (ly - Math.abs(n1) * 1.2) / 2, rr = r / 2, w = 1 + .1 * n2;
    var cw = nacht.width, ch = nacht.height;
    ctx.globalCompositeOperation = 'copy'; ctx.globalAlpha = na; ctx.fillStyle = '#2a1812'; ctx.fillRect(0, 0, cw, ch); ctx.globalAlpha = 1;
    if (rr > .5) {
      var x0 = Math.max(0, x - rr), y0 = Math.max(0, y - rr), bw = Math.min(cw, x + rr) - x0, bh = Math.min(ch, y + rr) - y0;
      ctx.globalCompositeOperation = 'destination-out';
      var g = ctx.createRadialGradient(x, y, 0, x, y, rr);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.16, 'rgba(0,0,0,.97)'); g.addColorStop(.38, 'rgba(0,0,0,.8)');
      g.addColorStop(.6, 'rgba(0,0,0,.46)'); g.addColorStop(.8, 'rgba(0,0,0,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(x0, y0, bw, bh);
      ctx.globalCompositeOperation = 'source-over';
      var c = ctx.createRadialGradient(x, y, 0, x, y, rr);
      c.addColorStop(0, 'rgba(240,190,140,' + (.2 * w).toFixed(3) + ')'); c.addColorStop(.35, 'rgba(220,160,110,' + (.1 * w).toFixed(3) + ')'); c.addColorStop(1, 'rgba(200,130,85,0)');
      ctx.fillStyle = c; ctx.fillRect(x0, y0, bw, bh);
    }
    ctx.globalCompositeOperation = 'source-over';
    // Ränder oben und unten laufen in die Lederfarbe aus: keine sichtbare Kante zum Abschnitt und zu den Übergangsbändern
    var ek = ch * .16, eg = ctx.createLinearGradient(0, 0, 0, ek), ug = ctx.createLinearGradient(0, ch, 0, ch - ek);
    [[0, 1], [.25, .8], [.5, .5], [.75, .2], [1, 0]].forEach(function (s) { var f = 'rgba(42,24,18,' + s[1] + ')'; eg.addColorStop(s[0], f); ug.addColorStop(s[0], f); });
    ctx.fillStyle = eg; ctx.fillRect(0, 0, cw, ek); ctx.fillStyle = ug; ctx.fillRect(0, ch - ek, cw, ek);
    // die Flamme selbst: nur frei und mit der Maus auf der Bühne; sie sitzt genau am Zeiger
    var an = zustand === 'frei' && maus && !portraetOffen() ? 1 : 0;
    if (an !== flammeAn) { flammeAn = an; flamme.classList.toggle('an', !!an); }
    if (an) flamme.style.transform = 'translate3d(' + mx.toFixed(1) + 'px,' + my.toFixed(1) + 'px,0)';
    flamme.classList.toggle('hell', !!hovM);
  }

  /* ───────── Loop ───────── */
  var laeuft = false, sichtbar = false, id = 0, letzte = 0, t0 = performance.now(), messung = null;
  function schritt(now) {
    id = 0; if (!laeuft) return;
    var dt = Math.min(.05, (now - letzte) / 1000 || .016); letzte = now;
    if (portraetOffen()) { kerze((now - t0) / 1000); id = requestAnimationFrame(schritt); return; }   // hinter dem Porträt ruht das Netz
    var t0a = performance.now();
    if (mitAuftritt) {
      if (Math.abs(zielP - p) > .25) p = zielP; else { p += (zielP - p) * (1 - Math.exp(-dt * 5)); if (Math.abs(zielP - p) < .0005) p = zielP; }
    }
    setze(geschrieben || p >= .9 ? 'frei' : 'auftritt');
    var still = bewege(dt, now);
    var ruhig = zustand === 'frei' ? frei(dt) : (auftritt(), p === zielP);
    kerze((now - t0) / 1000);
    if (messung) { messung.arbeit.push(performance.now() - t0a); messung.abst.push(dt * 1000); }
    if (reduziert && ruhig && still) { laeuft = false; return; }
    id = requestAnimationFrame(schritt);
  }
  function start() {
    if (!gross.matches || !sichtbar || laeuft) return;
    lies(); if (mitAuftritt) p = zielP;   // (Wieder-)Start: kein Nachspulen
    laeuft = true; letzte = performance.now(); id = requestAnimationFrame(schritt);
  }
  function wecke() { if (!laeuft) start(); }
  function halt() { laeuft = false; if (id) cancelAnimationFrame(id); id = 0; zustand = 'aus'; wurzel.dataset.zustand = 'aus'; flammeAn = -1; flamme.classList.remove('an'); }

  setze(geschrieben ? 'frei' : 'auftritt');
  new ResizeObserver(function () { mass(); lies(); wecke(); }).observe(buehne);
  new IntersectionObserver(function (es) { sichtbar = es[es.length - 1].isIntersecting; if (sichtbar) { mass(); start(); } else halt(); }, { rootMargin: '80px' }).observe(buehne);
  document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else if (sichtbar) start(); });
  (gross.addEventListener ? gross.addEventListener.bind(gross, 'change') : gross.addListener.bind(gross))(function () { if (!gross.matches) halt(); else { mass(); start(); } });

  /* Prüfzugang für Messungen (kein Einfluss auf die Seite) */
  window.__fn = {
    messen: function () { return { W: W, H: H, p: p, zielP: zielP, zustand: zustand, geschrieben: geschrieben, laeuft: laeuft, licht: [lx, ly, lr, na], versatz: [ox, oy] }; },
    zeit: function (ms) { messung = { arbeit: [], abst: [] }; return new Promise(function (ok) { setTimeout(function () { var m = messung; messung = null; function med(a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? +a[a.length >> 1].toFixed(2) : null; } function mx(a) { return a.length ? +Math.max.apply(null, a).toFixed(2) : null; } ok({ n: m.arbeit.length, arbeitMedian: med(m.arbeit), arbeitMax: mx(m.arbeit), abstandMedian: med(m.abst), abstandMax: mx(m.abst) }); }, ms || 5000); }); }
  };
})();
