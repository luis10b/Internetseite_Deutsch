/* Porträt als Vollbild: Der Knoten öffnet sich (Kreis wächst aus dem Medaillon, das Gesicht fährt gross nach links),
   rechts liegt die Akte mit sechs Sichten. Beziehungen sind Chips und wechseln zur anderen Person. Esc, Pfeile, Fokusfalle. */
(function () {
  'use strict';
  var D = window.FIGUREN, GESICHT = window.FIGUREN_GESICHT, site = document.getElementById('site');
  if (!D || !GESICHT || !site) return;
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.22,.61,.36,1)';
  var REIT = [['zitat', 'Zitat'], ['selbst', 'Selbstbild'], ['andere', 'Sicht der anderen'], ['stand', 'Stand und Rolle'], ['konflikt', 'Konflikt und Schuld'], ['akte', 'Entwicklung']];
  var byId = {}; D.figuren.forEach(function (f) { byId[f.id] = f; });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* Wörter einzeln, damit sie gestaffelt einfliessen (--n = Reihenfolge, gedeckelt) */
  var zaehler = 0;
  function woerter(t) { return esc(t).split(' ').map(function (w) { return '<span class="w" style="--n:' + Math.min(zaehler++, 70) + '">' + w + '</span>'; }).join(' '); }
  function block(inner, tag, cls) { zaehler = 0; return '<' + (tag || 'div') + ' class="fo-b ' + (cls || '') + '">' + inner + '</' + (tag || 'div') + '>'; }
  function prosa(t) {
    var teile = t.split(/\s*Deutung:\s*/), s = block('<p class="fo-text">' + woerter(teile[0]) + '</p>');
    if (teile[1]) s += block('<span class="label">Deutung</span><p>' + woerter(teile[1]) + '</p>', 'div', 'fo-deutung');
    return s;
  }
  function zit(q, gross) {
    return block('<p>«' + woerter(q.z) + '»</p><footer>' + esc(q.wer) + ', S. ' + esc(q.s) + '</footer>', 'blockquote', 'fo-q' + (gross ? ' gross' : ''));
  }
  function chipSmall(id) { return '<span class="fo-av">' + GESICHT(id) + '</span>'; }

  var inh = {
    zitat: function (f) {
      var weitere = f.selbst.q.concat(f.andere.filter(function (a) { return a.q; }).map(function (a) { return a.q; }));
      return zit(f.zitat, true) + (weitere.length ? block('<span class="label">Weitere Stellen</span>', 'div', 'fo-kopf') + weitere.map(function (q) { return zit(q); }).join('') : '');
    },
    selbst: function (f) { return prosa(f.selbst.t) + f.selbst.q.map(function (q) { return zit(q); }).join(''); },
    andere: function (f) {
      return f.andere.map(function (a) {
        return block('<button type="button" class="fo-von" data-id="' + a.von + '">' + chipSmall(a.von) + '<span>' + esc(byId[a.von].name) + '</span><i aria-hidden="true">→</i></button>' +
          (a.q ? '<p class="fo-text">' + woerter(a.t) + '</p>' + '<blockquote class="fo-q"><p>«' + woerter(a.q.z) + '»</p><footer>' + esc(a.q.wer) + ', S. ' + esc(a.q.s) + '</footer></blockquote>'
               : '<div class="fo-deutung"><span class="label">Deutung</span><p>' + woerter(a.t) + '</p></div>'), 'div', 'fo-andere');
      }).join('');
    },
    stand: function (f) {
      var bz = D.kanten.filter(function (k) { return k.a === f.id || k.b === f.id; }).map(function (k) {
        var o = byId[k.a === f.id ? k.b : k.a];
        return '<li><b>' + esc(k.w) + '</b><button type="button" class="fo-link" data-id="' + o.id + '">' + esc(o.name) + '</button> ' + esc(k.t) + '</li>';
      }).join('');
      return prosa(f.stand) + block('<span class="label">Verbindungen</span><ul class="fo-bez">' + bz + '</ul>');
    },
    konflikt: function (f) { return prosa(f.konflikt); },
    akte: function (f) {
      return block('<ol class="fo-akte">' + f.akte.map(function (t, i) { return '<li><span class="fo-rom">' + ['I', 'II', 'III'][i] + '</span><p>' + woerter(t) + '</p></li>'; }).join('') + '</ol>', 'div', 'fo-zeit');
    }
  };

  /* ───── Gerüst ───── */
  var ov = document.createElement('div'); ov.className = 'fo'; ov.hidden = true; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Porträt');
  ov.innerHTML =
    '<div class="fo-links"><div class="fo-anker"><svg class="fo-ringe" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="196" class="r1"/><circle cx="200" cy="200" r="178" class="r2"/><circle cx="200" cy="200" r="162" class="r3"/></svg>' +
      '<div class="fo-bild" aria-hidden="true"></div></div>' +
      '<div class="fo-name"><h2 tabindex="-1"></h2><p class="fo-rolle"></p></div>' +
      '<div class="fo-chips" aria-label="Beziehungen"></div></div>' +
    '<div class="fo-rechts"><div class="fo-kopfzeile"><p class="label">Porträt aus mehreren Sichten</p><button type="button" class="fo-zurueck">← Zurück zur Karte<kbd>Esc</kbd></button></div>' +
      '<div class="fo-reiter" role="tablist" aria-label="Sichten">' + REIT.map(function (r) { return '<button type="button" role="tab" id="for-' + r[0] + '" data-r="' + r[0] + '" aria-selected="false" aria-controls="fo-feld" tabindex="-1">' + r[1] + '</button>'; }).join('') + '<span class="fo-strich" aria-hidden="true"></span></div>' +
      '<div class="fo-feld" id="fo-feld" role="tabpanel" tabindex="0"></div></div>';
  site.appendChild(ov);
  var bildEl = ov.querySelector('.fo-bild'), h2 = ov.querySelector('h2'), rolle = ov.querySelector('.fo-rolle'), chips = ov.querySelector('.fo-chips'), feld = ov.querySelector('.fo-feld'), strich = ov.querySelector('.fo-strich'), reiterEl = ov.querySelector('.fo-reiter');
  var tabs = [].slice.call(reiterEl.querySelectorAll('[role=tab]'));

  var aktuell = null, rtab = 'zitat', offen = false, quelle = null, laufend = false;

  function stricheSetzen() {
    var a = tabs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0]; if (!a) return;
    strich.style.width = a.offsetWidth + 'px'; strich.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  function kopf(f) {
    bildEl.innerHTML = GESICHT(f.id); h2.textContent = f.name; rolle.textContent = f.rolle + ' · ' + f.alter;
    chips.innerHTML = D.kanten.filter(function (k) { return k.a === f.id || k.b === f.id; }).map(function (k, i) {
      var o = byId[k.a === f.id ? k.b : k.a];
      return '<button type="button" class="fo-chip" data-id="' + o.id + '" style="--n:' + i + '" title="' + esc(k.t) + '">' + chipSmall(o.id) + '<span><b>' + esc(o.name) + '</b><small>' + esc(k.w) + '</small></span></button>';
    }).join('');
  }
  function inhaltSetzen(f, r, richtung) {
    rtab = r;
    tabs.forEach(function (b) { var an = b.dataset.r === r; b.setAttribute('aria-selected', an); b.tabIndex = an ? 0 : -1; });
    feld.setAttribute('aria-labelledby', 'for-' + r);
    zaehler = 0; feld.innerHTML = inh[r](f); feld.scrollTop = 0;
    feld.dataset.richtung = richtung || 0; feld.classList.remove('neu'); void feld.offsetWidth; feld.classList.add('neu');
    stricheSetzen();
  }
  function zeigeTab(r) {
    if (r === rtab || laufend) return;
    var von = tabs.map(function (b) { return b.dataset.r; }).indexOf(rtab), nach = tabs.map(function (b) { return b.dataset.r; }).indexOf(r);
    inhaltSetzen(byId[aktuell], r, nach > von ? 1 : -1);
  }

  /* Öffnen: Kreis aus dem Medaillon, Gesicht fährt (FLIP) auf seinen grossen Platz */
  function mitte(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r }; }
  var fallenLassen = [];
  function stoppeAlles() { fallenLassen.forEach(function (a) { try { a.cancel(); } catch (e) {} }); fallenLassen = []; }

  function oeffne(id, quellEl) {
    if (offen) return;
    offen = true; aktuell = id; quelle = quellEl; rtab = 'zitat';
    kopf(byId[id]); tabs.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
    ov.hidden = false; document.documentElement.classList.add('fo-offen'); ov.classList.remove('zu'); ov.classList.add('auf', 'oeffnet');
    inhaltSetzen(byId[id], 'zitat', 0);
    var m = mitte(quellEl.querySelector('.fn-bild') || quellEl), z = bildEl.getBoundingClientRect();
    var rad = Math.hypot(Math.max(m.x, innerWidth - m.x), Math.max(m.y, innerHeight - m.y)) + 20;
    stoppeAlles();
    if (ruhig) { ov.classList.remove('oeffnet'); ov.style.clipPath = 'none'; chipsEin(); setTimeout(function () { h2.focus({ preventScroll: true }); }, 0); return; }
    laufend = true;
    var dx = m.x - (z.left + z.width / 2), dy = m.y - (z.top + z.height / 2), s = m.r.width / z.width;
    fallenLassen.push(ov.animate([{ clipPath: 'circle(' + m.r.width / 2 + 'px at ' + m.x + 'px ' + m.y + 'px)' }, { clipPath: 'circle(' + rad + 'px at ' + m.x + 'px ' + m.y + 'px)' }], { duration: 950, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' }));
    fallenLassen.push(bildEl.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }, { transform: 'none' }], { duration: 950, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' }));
    fallenLassen[0].onfinish = function () { laufend = false; ov.style.clipPath = 'none'; stoppeAlles(); ov.classList.remove('oeffnet'); chipsEin(); h2.focus({ preventScroll: true }); };
  }
  function chipsEin() { chips.classList.remove('ein'); void chips.offsetWidth; chips.classList.add('ein'); }

  function schliesse() {
    if (!offen || laufend) return;
    offen = false;
    var f = quelle && document.body.contains(quelle) ? quelle : null;
    var ziel = f ? f.querySelector('.fn-bild') : null, vis = false;
    if (aktuell && byId[aktuell] && byId[aktuell].b) { f = byId[aktuell].b; ziel = f.querySelector('.fn-bild'); }
    if (ziel) { var r = ziel.getBoundingClientRect(); vis = r.bottom > 0 && r.top < innerHeight && r.width > 0; }
    function fertig() { stoppeAlles(); ov.hidden = true; ov.style.clipPath = ''; document.documentElement.classList.remove('fo-offen'); laufend = false; if (f) f.focus({ preventScroll: true }); }
    if (ruhig || !vis) { ov.classList.add('zu'); setTimeout(fertig, ruhig ? 0 : 350); return; }
    laufend = true;
    var m = mitte(ziel), z = bildEl.getBoundingClientRect();
    var rad = Math.hypot(Math.max(m.x, innerWidth - m.x), Math.max(m.y, innerHeight - m.y)) + 20;
    var dx = m.x - (z.left + z.width / 2), dy = m.y - (z.top + z.height / 2), s = m.r.width / z.width;
    stoppeAlles();
    var a = ov.animate([{ clipPath: 'circle(' + rad + 'px at ' + m.x + 'px ' + m.y + 'px)' }, { clipPath: 'circle(' + m.r.width / 2 + 'px at ' + m.x + 'px ' + m.y + 'px)' }], { duration: 800, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' });
    var b = bildEl.animate([{ transform: 'none' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 800, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'both' });
    fallenLassen.push(a, b); ov.classList.add('zu'); a.onfinish = fertig;
  }

  /* Wechsel von Porträt zu Porträt */
  function wechsle(id) {
    if (id === aktuell || laufend) return;
    laufend = true; ov.classList.add('wechsel');
    setTimeout(function () {
      aktuell = id; kopf(byId[id]); inhaltSetzen(byId[id], rtab, 0); chipsEin();
      ov.classList.remove('wechsel'); ov.classList.add('rein');
      setTimeout(function () { ov.classList.remove('rein'); laufend = false; h2.focus({ preventScroll: true }); }, ruhig ? 0 : 520);
    }, ruhig ? 0 : 320);
  }

  ov.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.r) zeigeTab(t.dataset.r);
    else if (t.classList.contains('fo-zurueck')) schliesse();
    else if (t.dataset.id) wechsle(t.dataset.id);
  });
  document.addEventListener('keydown', function (e) {
    if (!offen) return;
    if (e.key === 'Escape') { e.preventDefault(); schliesse(); return; }
    if (e.key === 'Tab') { // Fokusfalle
      var f = [].slice.call(ov.querySelectorAll('button:not([disabled]), [tabindex="0"], h2')).filter(function (n) { return n.tabIndex >= 0 && n.offsetParent; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
      var i = tabs.map(function (b) { return b.dataset.r; }).indexOf(rtab), n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      e.preventDefault(); zeigeTab(tabs[n].dataset.r); tabs[n].focus({ preventScroll: true });
    }
  });
  window.addEventListener('resize', function () { if (offen) stricheSetzen(); });

  window.FN_PORTRAET = { oeffne: oeffne, schliesse: schliesse, wechsle: wechsle, zustand: function () { return { offen: offen, aktuell: aktuell, tab: rtab, laufend: laufend }; } };
})();
