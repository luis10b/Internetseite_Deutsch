/* Kommunikationsmodell: scroll-gesteuerter Aufbau. Der Zustand ist eine reine Funktion des Fortschritts p (0 bis 1),
   daher überspringt schnelles Scrollen nichts, und Neuladen oder Menüsprung landen sauber. Inhalte: modell-daten.js. */
(function () {
  'use strict';
  var D = window.MODELL, sek = document.getElementById('modell');
  if (!D || !sek) return;
  var bruecke = sek.querySelector('.mo-bruecke'), buehne = sek.querySelector('.mo-buehne'), rahmen = sek.querySelector('.mo-rahmen');
  var NS = 'http://www.w3.org/2000/svg', DW = D.breite, DH = D.hoehe;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var teile = [], knoten = {}, linien = {}, fokusAn = false, offen = null, letzterFokus = null;

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function sv(tag, attr) { var e = document.createElementNS(NS, tag); for (var k in attr) e.setAttribute(k, attr[k]); return e; }
  function klemme(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function weich(x) { return x * x * (3 - 2 * x); }
  function schoen(t) { return t.replace(/-/g, '­'); }   // «Literatur-soziologische» darf an der Fuge umbrechen

  /* ───────── Aufbau ───────── */
  var brett = el('div', 'mo-brett'), svg = sv('svg', { viewBox: '0 0 ' + DW + ' ' + DH, class: 'mo-svg', 'aria-hidden': 'true', focusable: 'false' });
  brett.style.width = DW + 'px'; brett.style.height = DH + 'px'; brett.appendChild(svg); rahmen.appendChild(brett);

  function teil(e, t, art) { e.style.setProperty('--v', 0); var o = { e: e, t: t, art: art, v: -1 }; teile.push(o); return o; }

  // Fragenleiste (Kopfzeile der Vorlage)
  var leiste = el('ol', 'mo-fragen');
  leiste.setAttribute('aria-label', 'Die sieben Fragen des Kommunikationsmodells');
  D.fragen.forEach(function (q, i) {
    var li = el('li', 'mo-frage mo-teil'); li.style.left = (19 + i * 178) + 'px';
    li.appendChild(el('b', null, (i + 1) + ' ' + q.k)); li.appendChild(el('span', null, q.t));
    li.addEventListener('mouseenter', function () { fokus(null, q.bez); }); li.addEventListener('mouseleave', entfokus);
    leiste.appendChild(li); teil(li, [i * .012, i * .012 + .05], 'q');
  });
  brett.appendChild(leiste);

  // Linien (Tinte zeichnet sich), Pfeilspitzen und Beschriftungen
  D.linien.forEach(function (l) {
    var g = { teile: [] };
    var p = sv('path', { d: l.d, class: 'mo-linie' + (l.gold ? ' gold' : ''), pathLength: 1 });
    p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1; svg.appendChild(p);
    g.teile.push(teil(p, l.t, 'linie'));
    if (l.kopf) {
      var h = sv('path', { d: 'M0 0 L-9 -4.6 L-9 4.6 Z', class: 'mo-kopf' + (l.gold ? ' gold' : ''), transform: 'translate(' + l.kopf[0] + ' ' + l.kopf[1] + ') rotate(' + l.kopf[2] + ')' });
      svg.appendChild(h); g.teile.push(teil(h, [l.t[1] - .015, l.t[1] + .015], 'kopf'));
    }
    if (l.lab) {
      var s = el('span', 'mo-lab ' + l.lab[3], l.lab[0]); s.style.left = l.lab[1] + 'px'; s.style.top = l.lab[2] + 'px';
      brett.appendChild(s); g.teile.push(teil(s, [l.t[0] + .02, l.t[1] + .02], 'lab'));
    }
    linien[l.id] = g;
  });

  // Knoten
  D.knoten.forEach(function (n) {
    var e = el(n.typ === 'pille' ? 'button' : 'div', 'mo-teil mo-' + n.typ + (n.haupt ? ' haupt' : '') + (n.klein ? ' klein' : '') + (n.schwach ? ' schwach' : '') + (n.gross ? ' gross' : ''));
    if (n.typ === 'pille') e.type = 'button';
    e.dataset.id = n.id; e.style.left = n.x + 'px'; e.style.top = n.y + 'px'; e.style.width = n.w + 'px'; e.style.height = n.h + 'px';
    e.tabIndex = 0; if (n.typ !== 'pille') e.setAttribute('role', 'button'); e.setAttribute('aria-haspopup', 'dialog');
    if (n.typ === 'kasten') {
      e.appendChild(el('h3', null, n.titel));
      var ul = el('ul'); (n.punkte || []).forEach(function (p) { var li = el('li'); if (p[0]) li.appendChild(el('b', null, p[0] + ' ')); li.appendChild(document.createTextNode(p[1])); ul.appendChild(li); });
      e.appendChild(ul);
      if (n.zitate) e.appendChild(el('i', 'mo-beleg', 'Beleg'));
    } else if (n.typ === 'siegel') {
      var innen = el('span', 'mo-siegel-text'); innen.appendChild(el('b', null, schoen(n.titel))); innen.appendChild(el('em', null, n.kurz || '')); e.appendChild(innen);
    } else e.appendChild(document.createTextNode(n.titel));
    e.setAttribute('aria-label', n.titel.replace(/-/g, '') + ': Details öffnen');
    e.addEventListener('mouseenter', function () { if (e.classList.contains('da')) fokus(n); }); e.addEventListener('mouseleave', entfokus);
    e.addEventListener('focus', function () { if (e.classList.contains('da')) fokus(n); }); e.addEventListener('blur', entfokus);
    e.addEventListener('click', function () { if (e.classList.contains('da')) oeffne(n, e); });
    e.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && e.classList.contains('da')) { ev.preventDefault(); oeffne(n, e); } });
    brett.appendChild(e); knoten[n.id] = { n: n, e: e }; teil(e, n.t, n.typ);
  });

  /* ───────── Fokus: Knoten und seine Linien hervorheben ───────── */
  function fokus(n, ids) {
    var an = {}; (ids || []).forEach(function (i) { an[i] = 1; });
    if (n) { an[n.id] = 1; (n.nb || []).forEach(function (i) { an[i] = 1; }); }
    var ls = {}; D.knoten.forEach(function (k) { if (an[k.id]) (k.linien || []).forEach(function (l) { ls[l] = 1; }); });
    Object.keys(knoten).forEach(function (id) { knoten[id].e.classList.toggle('hl', !!an[id]); });
    Object.keys(linien).forEach(function (id) { linien[id].teile.forEach(function (t) { t.e.classList.toggle('hl', !!ls[id]); }); });
    buehne.classList.add('mo-fokus'); fokusAn = true;
  }
  function entfokus() {
    if (!fokusAn) return; fokusAn = false; buehne.classList.remove('mo-fokus');
    teile.forEach(function (t) { t.e.classList.remove('hl'); });
  }

  /* ───────── Detail-Blatt ───────── */
  var blatt = sek.querySelector('.mo-blatt'), blattInnen = sek.querySelector('.mo-blatt-innen');
  function inhalt(n, ziel) {
    ziel.appendChild(el('h3', 'mo-blatt-h', n.titel.replace(/-/g, '')));
    (n.text || []).forEach(function (t) { ziel.appendChild(el('p', null, t)); });
    (n.zitate || []).forEach(function (z) {
      var f = el('figure', 'mo-zitat'); f.appendChild(el('blockquote', null, '«' + z.z + '»'));
      f.appendChild(el('figcaption', null, z.wer + ', S. ' + z.s)); ziel.appendChild(f);
    });
  }
  function oeffne(n, von) {
    blattInnen.textContent = ''; inhalt(n, blattInnen); blatt.hidden = false; buehne.classList.add('mo-offen'); offen = n; letzterFokus = von;
    void blatt.offsetWidth; blatt.classList.add('auf'); blatt.querySelector('.mo-zu').focus({ preventScroll: true });
  }
  function schliesse() {
    if (!offen) return; offen = null; blatt.classList.remove('auf'); buehne.classList.remove('mo-offen');
    setTimeout(function () { if (!offen) blatt.hidden = true; }, ruhig ? 0 : 220);
    if (letzterFokus) letzterFokus.focus({ preventScroll: true });
  }
  blatt.querySelector('.mo-zu').addEventListener('click', schliesse);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') schliesse(); });
  buehne.addEventListener('click', function (e) { if (offen && !e.target.closest('.mo-blatt') && !e.target.closest('.mo-teil')) schliesse(); });

  /* ───────── Liste für schmale Fenster (ohne Animation) ───────── */
  var liste = sek.querySelector('.mo-liste');
  var fl = el('ol', 'mo-liste-fragen'); D.fragen.forEach(function (q, i) { var li = el('li'); li.appendChild(el('b', null, (i + 1) + ' ' + q.k + ': ')); li.appendChild(document.createTextNode(q.t)); fl.appendChild(li); }); liste.appendChild(fl);
  D.knoten.forEach(function (n) {
    var a = el('article', 'mo-karte'); inhalt(n, a);
    if (n.punkte) { var ul = el('ul'); n.punkte.forEach(function (p) { ul.appendChild(el('li', null, (p[0] ? p[0] + ' ' : '') + p[1])); }); a.insertBefore(ul, a.children[1]); }
    liste.appendChild(a);
  });

  /* ───────── Fortschritt, Glättung, Zeichnen ───────── */
  var s = 1, ziel = 0, ist = -1, laeuft = false, letzt = 0, schmal = false, nah = true, alles = sek.querySelector('.mo-alles'), kerzeAus = false;
  function layout() {
    schmal = innerWidth < 1000; sek.classList.toggle('mo-schmal', schmal);
    var statisch = ruhig || schmal; sek.classList.toggle('mo-statisch', statisch);
    var w = buehne.clientWidth || innerWidth, h = innerHeight;
    s = statisch ? Math.min(1.2, w / DW) : Math.min(1.25, w / DW, (h - 4) / DH);
    brett.style.transform = 'scale(' + s + ')'; rahmen.style.width = DW * s + 'px'; rahmen.style.height = DH * s + 'px';
  }
  var gesehen = false;
  function fortschritt() {
    if (schmal || ruhig || gesehen) return 1;
    var r = bruecke.getBoundingClientRect(), spanne = Math.max(1, bruecke.offsetHeight - innerHeight);
    return klemme(-r.top / spanne / 0.84);
  }
  function zeichne(p) {
    for (var i = 0; i < teile.length; i++) {
      var t = teile[i], v = weich(klemme((p - t.t[0]) / (t.t[1] - t.t[0])));
      if (t.v >= 0 && Math.abs(v - t.v) < 0.0005) continue; t.v = v;
      t.e.style.setProperty('--v', v.toFixed(4));
      if (t.art === 'linie') t.e.style.strokeDashoffset = (1 - v).toFixed(4);
      else if (t.art !== 'lab' && t.art !== 'q' && t.art !== 'kopf') t.e.classList.toggle('da', v > .98);
    }
    buehne.classList.toggle('mo-fertig', p > .985);
    var kerze = document.getElementById('faden'), r = bruecke.getBoundingClientRect(), fest = !schmal && !ruhig && r.top < 40 && r.bottom > innerHeight * .5;
    if (kerze && fest !== kerzeAus) { kerzeAus = fest; kerze.classList.toggle('mo-weg', fest); }
    alles.hidden = p > .985 || schmal || ruhig;
  }
  function takt(now) {
    var dt = Math.min(.25, (now - letzt) / 1000 || .016); letzt = now;
    ziel = fortschritt();
    ist += (ziel - ist) * (1 - Math.exp(-dt * 10));
    if (Math.abs(ziel - ist) < .0006) { ist = ziel; laeuft = false; } else requestAnimationFrame(takt);
    zeichne(ist);
  }
  function plane() { if (schmal || ruhig || !nah) return; if (!laeuft) { laeuft = true; letzt = performance.now(); requestAnimationFrame(takt); } }
  addEventListener('scroll', plane, { passive: true });
  addEventListener('resize', function () { layout(); ziel = fortschritt(); if (schmal || ruhig) { ist = 1; zeichne(1); } else plane(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) {
    nah = e[0].isIntersecting; if (nah) { ziel = fortschritt(); if (Math.abs(ziel - ist) > .4) ist = ziel; plane(); }
  }, { rootMargin: '30% 0px' }).observe(sek);
  // «Alles zeigen»: springt ans Ende des Aufbaus
  alles.addEventListener('click', function () {
    var top = bruecke.getBoundingClientRect().top + scrollY, spanne = bruecke.offsetHeight - innerHeight;
    scrollTo({ top: top + spanne * 0.86, behavior: ruhig ? 'auto' : 'smooth' });
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  if (window.Einmal) Einmal.registriere(bruecke, function () { gesehen = true; bruecke.classList.add('einmal'); layout(); ist = ziel = 1; zeichne(1); });
  layout(); ziel = fortschritt(); ist = ziel; zeichne(ist);   // Neuladen und Menüsprung: sofort im richtigen Zustand
})();
