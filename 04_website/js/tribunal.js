/* Tribunal: Spiel-Mechanik. Die Inhalte stehen in tribunal-daten.js. Speichert nur Antworten im eigenen Browser (localStorage).
   Darstellung: Papier auf dem Tisch. Jeder Schritt ist ein Blatt; der Hammer verkündet das Urteil. */
(function () {
  'use strict';
  var D = window.TRIBUNAL, root = document.getElementById('tr-app');
  if (!D || !root) return;

  var KEY = 'tribunal-v1', S = lade(), cur = null, step = 0, sperre = false;
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lade() { try { var j = JSON.parse(localStorage.getItem(KEY)); if (j && j.a && j.f) return j; } catch (e) {} return { a: {}, f: {} }; }
  function speichere() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function fallVon(id) { return D.faelle.filter(function (f) { return f.id === id; })[0]; }

  function el(tag, cls, txt, kids) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    (kids || []).forEach(function (k) { if (k) e.appendChild(k); });
    return e;
  }
  function knopf(txt, cls, fn) { var b = el('button', 'tr-btn ' + (cls || ''), txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function zitat(o, ohneUnterschrift) {
    return el('figure', 'tr-zitat', null, [
      el('blockquote', null, '«' + o.z + '»'),
      ohneUnterschrift ? null : el('figcaption', null, (o.wer ? o.wer + ' · ' : '') + 'S. ' + o.s)
    ]);
  }
  function antw(id) { return S.a[id] || (S.a[id] = { v: {} }); }
  function blatt(cls, r) { var b = el('article', 'tr-blatt ' + (cls || '')); if (r != null) b.style.setProperty('--r', r + 'deg'); return b; }
  function dreiD() { var k = document.getElementById('tribunal'); return !!(k && k.classList.contains('gs-an')); }
  function datum() { return new Date().toLocaleDateString('de-CH', { day: '2-digit', month: '2-digit', year: 'numeric' }); }

  // Der Gerichtssaal (3D oben) hört mit und passt das Licht an; ohne ihn passiert nichts.
  function saal(typ) { document.dispatchEvent(new CustomEvent('tribunal-schritt', { detail: { typ: typ } })); }
  // Neuer Schritt: das Blatt beginnt oben.
  // Nur das Blatt-Fenster (root) scrollt; scrollIntoView würde auch das Overlay und die Seite verschieben
  function imFenster(e) {
    var r = root.getBoundingClientRect(), b = e.getBoundingClientRect();
    if (b.top < r.top) root.scrollTop += b.top - r.top; else if (b.bottom > r.bottom) root.scrollTop += Math.min(b.bottom - r.bottom, b.top - r.top);
  }
  function zumTisch() { root.scrollTop = 0; }   // die Seite dahinter ist gesperrt; nur das Blatt-Fenster springt nach oben
  // Sanfter Wechsel: das alte Blatt blendet aus, danach legt sich das neue auf
  function wechsel(fn) {
    if (sperre) return; sperre = true; root.classList.add('weg');
    setTimeout(function () { sperre = false; root.classList.remove('weg'); fn(); }, ruhig ? 140 : 260);
  }
  function zurUebersicht() { wechsel(function () { uebersicht(true); }); }
  function aufbau(inhalt, cls) { return el('div', 'tr-platte', null, [el('div', 'tr-flaeche ' + (cls || ''), null, inhalt)]); }

  /* ───────── Übersicht: drei Akten-Mappen ───────── */
  function uebersicht(nachScroll) {
    cur = null; root.textContent = ''; saal('uebersicht');
    var liste = el('ol', 'tr-mappen');
    D.faelle.forEach(function (f, i) {
      var fertig = !!S.f[f.id], zustand = fertig ? 'verhandelt' : (S.a[f.id] ? 'angefangen' : 'offen');
      var b = el('button', 'tr-mappe' + (fertig ? ' fertig' : ''), null, [
        el('span', 'tr-mappe-reiter', 'Fall ' + f.nr),
        el('span', 'tr-mappe-titel', f.titel),
        el('span', 'tr-mappe-frage', f.frage),
        el('span', 'tr-mappe-meta', f.vorwurf + ' · ' + f.angeklagt),
        el('span', 'tr-chip ' + zustand, zustand)
      ]);
      b.type = 'button'; b.style.setProperty('--r', ['-0.9deg', '0.5deg', '-0.4deg'][i % 3]);
      b.addEventListener('click', function () { wechsel(function () { oeffne(f.id, S.a[f.id] && !S.f[f.id] ? (S.a[f.id].pos || 0) : 0, true); }); });
      liste.appendChild(el('li', null, null, [b]));
    });
    var teile = [liste];
    var alle = D.faelle.every(function (f) { return S.f[f.id]; });
    if (alle) teile.push(abschluss());
    else teile.push(el('p', 'tr-hinweis', 'Drei Fälle, je etwa fünf Minuten. Du entscheidest selbst, in welcher Reihenfolge. Deine Antworten bleiben nur in diesem Browser gespeichert.'));
    root.appendChild(aufbau(teile, 'breit'));
    if (nachScroll) zumTisch();
  }

  function abschluss() {
    var box = blatt('abschluss', -0.3);
    box.appendChild(el('div', 'tr-blatt-kopf', null, [el('span', 'tr-az', 'Alle drei Fälle · Schlussblatt'), el('span', 'tr-siegel', 'Verhandelt')]));
    box.appendChild(el('h3', 'tr-titel', D.schluss.kopf)); box.appendChild(zitat(D.schluss.zitat)); box.appendChild(el('p', 'tr-text', D.schluss.text));
    box.appendChild(el('p', 'tr-label', 'Was du ins Gespräch mitnehmen kannst'));
    var ul = el('ul', 'tr-thesen');
    D.faelle.forEach(function (f) { ul.appendChild(el('li', null, null, [el('strong', null, 'Fall ' + f.nr + ' · ' + f.titel + ': '), document.createTextNode(f.these)])); });
    box.appendChild(ul);
    box.appendChild(knopf('Alles zurücksetzen und neu verhandeln', 'blatt-knopf', function () { S = { a: {}, f: {} }; speichere(); uebersicht(); }));
    return box;
  }

  /* ───────── Fall ───────── */
  function oeffne(id, i, scroll) { cur = fallVon(id); step = i; zeige(scroll); }
  function weiter(delta) { if (sperre) return; step += delta; antw(cur.id).pos = step; speichere(); wechsel(function () { zeige(true); }); }

  function zeige(scroll) {
    root.textContent = '';
    var n = cur.schritte.length, A = antw(cur.id);
    var namen = cur.schritte.map(function (s) { return s.name; }).concat(['Auflösung']);
    var st = step < n ? cur.schritte[step] : null;
    saal(st ? st.typ : 'ende');
    var fl = el('div', 'tr-flaeche'), hammerBtn = null;
    var ctx = {
      kopf: function (stempel) {
        return el('div', 'tr-blatt-kopf', null, [
          el('span', 'tr-az', 'Fall ' + cur.nr + ' · Blatt ' + (step + 1) + ' von ' + (n + 1)),
          stempel === false ? null : el('span', 'tr-siegel', stempel || (st ? st.name : 'Textbefund'))
        ]);
      },
      hammer: function (b) { hammerBtn = b; },
      verkuenden: verkuenden
    };

    var weiterBtn = knopf(step === n - 1 ? 'Urteil verkünden' : (step === n ? 'Fertig' : 'Weiter'), 'weiter', function () {
      if (st && st.typ === 'spruch' && ctx.hauptBlatt && ctx.im3d) return verkuenden(weiterBtn, ctx.hauptBlatt);
      if (step === n) { S.f[cur.id] = true; speichere(); var nx = D.faelle.filter(function (f) { return !S.f[f.id]; })[0]; return nx ? wechsel(function () { oeffne(nx.id, 0, true); }) : zurUebersicht(); }
      weiter(1);
    });
    function melde(bereit) { weiterBtn.disabled = !bereit; if (hammerBtn) hammerBtn.disabled = !bereit; }
    var ok = (st ? bauen[st.typ] : aufloesung)(fl, st, A, melde, ctx);
    weiterBtn.disabled = !ok; if (hammerBtn) hammerBtn.disabled = !ok;

    var punkte = el('ol', 'tr-punkte'); punkte.setAttribute('aria-label', 'Schritt ' + (step + 1) + ' von ' + (n + 1));
    namen.forEach(function (nm, i) { var li = el('li', i === step ? 'jetzt' : (i < step ? 'durch' : ''), null, [el('span', 'tr-sr', nm)]); li.title = nm; punkte.appendChild(li); });
    var links = (step > 0 && step < n) ? knopf('Zurück', 'zurueck', function () { weiter(-1); }) : knopf('Übersicht', 'zurueck', zurUebersicht);
    var rechts = (st && st.typ === 'spruch' && !ctx.im3d) ? el('span', 'tr-nav-hinweis', 'Urteil wählen, dann den Hammer') : weiterBtn;
    var nav = el('div', 'tr-nav', null, [links, punkte, rechts]);

    root.appendChild(el('div', 'tr-platte', null, [fl])); root.appendChild(nav);
    var h = fl.querySelector('h3'); if (h) { h.tabIndex = -1; if (scroll) { h.focus({ preventScroll: true }); zumTisch(); } }
  }

  /* Der Hammer: schlägt, der Tisch zuckt, im Saal blitzt es, das Blatt bekommt den Stempel, dann folgt die Auflösung. */
  function verkuenden(hammerBtn, blattEl) {
    if (sperre) return; sperre = true; root.classList.add('sperrt');
    S.f[cur.id] = true; speichere();
    var tisch = root.closest('.tr-tisch'), schlag = ruhig ? 0 : (dreiD() ? 540 : 160);
    hammerBtn.classList.add('schlaegt');
    document.dispatchEvent(new CustomEvent('tribunal-hammer'));   // der Saal hebt den Hammer; der Aufprall folgt bei 0,5 s
    setTimeout(function () {
      if (!ruhig && tisch) { tisch.classList.add('zuckt'); setTimeout(function () { tisch.classList.remove('zuckt'); }, 220); }
      blattEl.appendChild(el('div', 'tr-stempel-gross', null, [el('span', null, 'Urteil'), el('small', null, datum())]));
    }, schlag);
    setTimeout(function () { sperre = false; root.classList.remove('sperrt'); weiter(1); }, schlag + 1300);
  }

  /* Wahlzeilen: grosse Formularzeilen mit Kreis oder Kästchen links, ganze Zeile klickbar. */
  function zeilen(labels, onWahl, kasten, bezug) {
    var box = el('div', 'tr-zeilen'); box.setAttribute('role', 'radiogroup'); if (bezug) box.setAttribute('aria-labelledby', bezug);
    var bts = labels.map(function (t, i) {
      var b = el('button', 'tr-wahl' + (kasten ? ' kasten' : ''), null, [el('span', 'tr-box'), el('span', 'tr-wahl-t', t)]);
      b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
      b.addEventListener('click', function () { if (!sperre) onWahl(i); });
      box.appendChild(b); return b;
    });
    box.setze = function (a, alleSperren) {
      bts.forEach(function (b, i) { var g = a === i; b.classList.toggle('gewaehlt', g); b.setAttribute('aria-checked', g ? 'true' : 'false'); b.disabled = !!alleSperren; });
    };
    return box;
  }

  /* Jeder Baustein hängt seine Blätter an die Fläche und gibt zurück, ob "Weiter" schon erlaubt ist; er ruft melde(bereit) bei Änderungen. */
  var bauen = {
    lesen: function (fl, st, A, melde, ctx) {
      var b = blatt('haupt', -0.3); b.appendChild(ctx.kopf());
      b.appendChild(el('h3', 'tr-titel', st.kopf));
      st.text.forEach(function (t) { b.appendChild(el('p', 'tr-text', t)); });
      b.appendChild(el('p', 'tr-aufgabe', 'Zur Entscheidung: ' + cur.frage));
      fl.appendChild(b);
      return true;
    },

    beweis: function (fl, st, A, melde, ctx) {
      var key = 's' + step; A[key] = A[key] || [];
      var offen = A[key].length ? A[key][A[key].length - 1] : null;
      var haupt = blatt('haupt', -0.3); haupt.appendChild(ctx.kopf());
      haupt.appendChild(el('h3', 'tr-titel', st.kopf)); haupt.appendChild(el('p', 'tr-text', st.hinweis));
      var zaehler = el('p', 'tr-zaehler'); haupt.appendChild(zaehler);
      var akte = el('aside', 'tr-akte'); akte.setAttribute('aria-label', 'Akte');
      var lese = el('div', 'tr-lese-slot'), faecher = el('div', 'tr-faecher');
      fl.appendChild(akte); fl.appendChild(el('div', 'tr-mitte', null, [haupt, faecher, lese]));
      function item(id) { return st.items.filter(function (i) { return i.id === id; })[0]; }
      function neu(fokus) {
        var voll = A[key].length >= st.k;
        zaehler.textContent = A[key].length + ' von ' + st.k + ' gewählt';
        akte.textContent = ''; akte.appendChild(el('p', 'tr-akte-kopf', 'Akte · ' + A[key].length + '/' + st.k));
        for (var s = 0; s < st.k; s++) {
          var id = A[key][s];
          if (id) {
            var b = el('button', 'tr-akte-blatt' + (offen === id ? ' offen' : ''), null, [el('span', 'tr-akte-nr', String(s + 1)), el('span', null, item(id).titel)]);
            b.type = 'button'; b.dataset.id = id; b.setAttribute('aria-pressed', offen === id ? 'true' : 'false');
            b.addEventListener('click', (function (i) { return function () { offen = i; neu(i); }; })(id));
            akte.appendChild(b);
          } else akte.appendChild(el('p', 'tr-akte-leer', 'frei'));
        }
        lese.textContent = '';
        if (offen) {
          var o = item(offen), lb = blatt('lese', 0.5);
          lb.appendChild(el('p', 'tr-az', 'Beweisstück · S. ' + o.s));
          lb.appendChild(el('h4', 'tr-lese-t', o.titel)); lb.appendChild(zitat(o)); lb.appendChild(el('p', 'tr-zeigt', o.zeigt));
          lb.appendChild(knopf('Zurück auf den Tisch', 'blatt-knopf klein', function () {
            A[key].splice(A[key].indexOf(offen), 1); offen = A[key].length ? A[key][A[key].length - 1] : null; speichere(); neu();
          }));
          lese.appendChild(lb);
        } else lese.appendChild(el('p', 'tr-lese-leer', 'Tippe ein Blatt an: Es wird aufgeschlagen und wandert in die Akte.'));
        faecher.textContent = '';
        var frei = st.items.filter(function (it) { return A[key].indexOf(it.id) < 0; });
        frei.forEach(function (it, i) {
          var gesperrt = voll, c = i % 3;
          var k = el('button', 'tr-fach' + (gesperrt ? ' gesperrt' : ''), null, [el('span', 'tr-fach-t', it.titel), el('span', 'tr-fach-s', 'S. ' + it.s)]);
          k.type = 'button'; k.disabled = gesperrt; k.dataset.id = it.id;
          k.style.setProperty('--r', ((c - 1) * 2.4) + 'deg'); k.style.setProperty('--dy', (c === 1 ? 0 : 6) + 'px'); k.style.zIndex = String(i + 1);
          if (gesperrt) k.appendChild(el('span', 'tr-fach-u', 'Ungehört'));
          k.addEventListener('click', function () {
            if (sperre || A[key].length >= st.k) return;
            A[key].push(it.id); offen = it.id; speichere(); neu(it.id);
          });
          faecher.appendChild(k);
        });
        melde(voll);
        if (fokus) { var z = akte.querySelector('[data-id="' + fokus + '"]'); if (z) z.focus({ preventScroll: true }); }
        if (fokus) { var lb2 = lese.firstChild; if (lb2) imFenster(lb2); }
      }
      neu(); return A[key].length >= st.k;
    },

    wahl: function (fl, st, A, melde, ctx) { return optionen(fl, st, A, melde, ctx, false); },
    twist: function (fl, st, A, melde, ctx) { return optionen(fl, st, A, melde, ctx, true); },
    spruch: function (fl, st, A, melde, ctx) { return optionen(fl, st, A, melde, ctx, false, true); },

    fenster: function (fl, st, A, melde, ctx) {
      fl.classList.add('breit');
      var key = 's' + step; A[key] = A[key] || [];
      var haupt = blatt('haupt kurz', -0.3); haupt.appendChild(ctx.kopf());
      haupt.appendChild(el('h3', 'tr-titel', st.kopf)); haupt.appendChild(el('p', 'tr-text', 'Drei Szenen. Lies die Stelle und entscheide, was die Figur in diesem Moment wusste.'));
      var reihe = el('div', 'tr-momente');
      fl.appendChild(haupt); fl.appendChild(reihe);
      function alle() { return st.items.every(function (_, i) { return A[key][i]; }); }
      st.items.forEach(function (it, i) {
        var bl = blatt('moment', [-0.5, 0.35, -0.25][i % 3]);
        bl.appendChild(el('p', 'tr-az', 'Moment ' + (i + 1) + ' · ' + it.wer + ' · S. ' + it.s));
        bl.appendChild(zitat({ z: it.z, s: it.s }, true));
        var fr = el('p', 'tr-aufgabe', it.frage); fr.id = 'tr-m' + i; bl.appendChild(fr);
        var notiz = el('p', 'tr-notiz'); notiz.setAttribute('aria-live', 'polite');
        var kz = [['ja', 'Er wusste es'], ['ahnte', 'Er ahnte es'], ['nein', 'Er wusste nichts']];
        var z = zeilen(kz.map(function (o) { return o[1]; }), function (j) { A[key][i] = kz[j][0]; speichere(); zeig(); melde(alle()); }, false, 'tr-m' + i);
        function zeig() {
          var a = A[key][i], j = kz.map(function (o) { return o[0]; }).indexOf(a);
          z.setze(j, !!a);
          if (a) { notiz.className = 'tr-notiz da ' + (a === it.richtig ? 'treffer' : 'daneben'); notiz.textContent = ''; notiz.appendChild(el('strong', null, a === it.richtig ? 'Das steht so im Text. ' : 'Im Text steht es anders. ')); notiz.appendChild(document.createTextNode(it.befund)); }
        }
        bl.appendChild(z); bl.appendChild(notiz); zeig(); reihe.appendChild(bl);
      });
      return alle();
    },

    verteilung: function (fl, st, A, melde, ctx) {
      var pr = st.parteien || cur.schritte.filter(function (s) { return s.id === st.basis; })[0].parteien, w = A.v[st.id];
      if (!w) { w = A.v[st.id] = {}; pr.forEach(function (p) { w[p.id] = st.basis ? (A.v[st.basis][p.id] || 0) : 0; }); }
      var b = blatt('haupt formular', -0.3); b.appendChild(ctx.kopf());
      b.appendChild(el('h3', 'tr-titel', st.kopf)); b.appendChild(el('p', 'tr-text', st.frage));
      var frei = el('p', 'tr-frei'), freiBalken = el('i'), felder = {};
      var streifen = el('div', 'tr-frei-streifen', null, [frei, el('span', 'tr-balken', null, [freiBalken])]);
      b.appendChild(streifen);
      function summe() { return pr.reduce(function (s, p) { return s + w[p.id]; }, 0); }
      function anzeige() {
        pr.forEach(function (p) {
          var f = felder[p.id], d = st.basis ? w[p.id] - (A.v[st.basis][p.id] || 0) : 0;
          f.zahl.textContent = w[p.id]; f.delta.textContent = d ? (d > 0 ? '+' : '−') + Math.abs(d) : '';
          f.balken.style.width = w[p.id] + '%';
        });
        var s = summe();
        frei.textContent = s === 100 ? 'Alle 100 Punkte verteilt' : 'Noch frei: ' + (100 - s);
        freiBalken.style.width = s + '%';
        melde(s === 100);
      }
      pr.forEach(function (p, i) {
        var inp = el('input'); inp.type = 'range'; inp.min = 0; inp.max = 100; inp.step = 5; inp.value = w[p.id]; inp.id = 'tr-v' + i;
        inp.setAttribute('aria-label', p.name + ', ' + p.sub);
        var f = { zahl: el('span', 'tr-zahl'), delta: el('span', 'tr-delta'), balken: el('i') };
        f.wert = el('output', 'tr-wert', null, [f.zahl, f.delta]); felder[p.id] = f;
        inp.addEventListener('input', function () {
          var v = +inp.value, andere = summe() - w[p.id], max = 100 - andere;
          if (v > max) v = max; inp.value = v; w[p.id] = v; speichere(); anzeige();
        });
        var lab = el('label', null, null, [el('strong', null, p.name), el('small', null, p.sub)]); lab.htmlFor = inp.id;
        b.appendChild(el('div', 'tr-vzeile', null, [
          lab,
          f.wert, inp, el('span', 'tr-balken', null, [f.balken])
        ]));
      });
      fl.appendChild(b);
      anzeige(); return summe() === 100;
    }
  };

  function optionen(fl, st, A, melde, ctx, istTwist, istSpruch) {
    var key = 's' + step;
    var haupt = blatt('haupt', istSpruch ? -0.2 : 0.3);
    if (istTwist) {
      // Zweites Blatt: fliegt von rechts auf den Tisch, trägt den Stempel und die Zitate
      var neuBl = blatt('beweisstueck fliegt', 0.8);
      neuBl.appendChild(el('div', 'tr-blatt-kopf', null, [el('span', 'tr-az', 'Fall ' + cur.nr + ' · Nachtrag'), el('span', 'tr-siegel', 'Neues Beweisstück')]));
      neuBl.appendChild(el('h3', 'tr-titel', st.kopf));
      neuBl.appendChild(el('p', 'tr-text', st.text));
      st.items.forEach(function (it) { neuBl.appendChild(zitat(it)); });
      fl.appendChild(neuBl);
      haupt.appendChild(el('div', 'tr-blatt-kopf', null, [el('span', 'tr-az', 'Fall ' + cur.nr + ' · Blatt ' + (step + 1) + ' von ' + (cur.schritte.length + 1))]));
      var fr = el('p', 'tr-aufgabe gross', st.frage); fr.id = 'tr-frage'; haupt.appendChild(fr);
    } else {
      haupt.appendChild(ctx.kopf());
      haupt.appendChild(el('h3', 'tr-titel', st.kopf));
      if (st.frage) { var f2 = el('p', 'tr-aufgabe', st.frage); f2.id = 'tr-frage'; haupt.appendChild(f2); }
    }
    var notiz = el('p', 'tr-notiz'); notiz.setAttribute('aria-live', 'polite');
    var z = zeilen(st.optionen.map(function (o) { return o.t; }), function (i) { A[key] = i; speichere(); zeig(); melde(true); }, !!istSpruch, st.frage ? 'tr-frage' : null);
    function zeig() {
      z.setze(A[key] == null ? -1 : A[key]);
      var o = st.optionen[A[key]];
      notiz.textContent = o ? (o.folge || o.begr) : ''; notiz.className = 'tr-notiz' + (o ? ' da' : '');
    }
    haupt.appendChild(z); haupt.appendChild(notiz); zeig();
    fl.appendChild(haupt);
    if (istSpruch && dreiD()) {
      // Im 3D-Saal liegt der Hammer auf der Richterbank; der Knopf «Urteil verkünden» löst den Schlag aus
      ctx.im3d = true; ctx.hauptBlatt = haupt;
    } else if (istSpruch) {
      // Ohne 3D-Saal (Handy, Fallback): der Hammer ist der Knopf zum Verkünden
      var h = el('button', 'tr-hammer'); h.type = 'button'; h.setAttribute('aria-label', 'Urteil verkünden'); h.disabled = A[key] == null;
      h.innerHTML = HAMMER_SVG + '<span class="tr-hammer-t">Urteil verkünden</span>';
      h.addEventListener('click', function () { ctx.verkuenden(h, haupt); });
      ctx.hammer(h); fl.appendChild(el('div', 'tr-hammer-box', null, [h]));
    }
    return A[key] != null;
  }

  var HAMMER_SVG =
    '<svg viewBox="0 0 400 290" aria-hidden="true" focusable="false">' +
    '<ellipse cx="170" cy="262" rx="150" ry="16" fill="#000" opacity=".4"/>' +
    '<g class="hb"><path d="M62 214v28c0 14 48 24 108 24s108-10 108-24v-28z" fill="#3a2b21"/>' +
    '<path d="M62 214v28c0 14 48 24 108 24s108-10 108-24v-28z" fill="url(#hbs)" opacity=".55"/>' +
    '<ellipse cx="170" cy="214" rx="108" ry="22" fill="#4d3a2c"/><ellipse cx="170" cy="214" rx="86" ry="15" fill="#5a4535"/>' +
    '<path d="M62 238c0 14 48 24 108 24s108-10 108-24" fill="none" stroke="#84806c" stroke-width="5" opacity=".9"/></g>' +
    '<defs><linearGradient id="hbs" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient>' +
    '<linearGradient id="hhk" x1="0" x2="1"><stop offset="0" stop-color="#2a1e16"/><stop offset=".35" stop-color="#6a5240"/><stop offset="1" stop-color="#2a1e16"/></linearGradient>' +
    '<linearGradient id="hst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a5240"/><stop offset="1" stop-color="#2e2218"/></linearGradient></defs>' +
    '<g class="hh">' +
    '<path d="M150 150L338 158L338 176L150 184Z" fill="url(#hst)"/>' +
    '<rect x="318" y="150" width="30" height="34" rx="8" fill="#3a2b21"/>' +
    '<rect x="196" y="146" width="8" height="42" fill="#84806c"/>' +
    '<rect x="108" y="98" width="86" height="102" rx="6" fill="url(#hhk)"/>' +
    '<rect x="104" y="92" width="94" height="12" rx="4" fill="#84806c"/><rect x="104" y="194" width="94" height="12" rx="4" fill="#84806c"/>' +
    '<rect x="104" y="92" width="94" height="4" rx="2" fill="#a9a690" opacity=".5"/></g></svg>';

  /* ───────── Auflösung ───────── */
  function aufloesung(fl, _st, A, melde, ctx) {
    var b = blatt('haupt befund', -0.2); b.appendChild(ctx.kopf('Textbefund'));
    b.appendChild(el('h3', 'tr-titel', 'Auflösung · Fall ' + cur.nr));
    b.appendChild(el('p', 'tr-az leise', cur.titel + ' · ' + cur.vorwurf + ' · ' + cur.angeklagt));
    cur.schritte.forEach(function (st, i) {
      var key = 's' + i;
      if (st.typ === 'spruch' && A[key] != null) b.appendChild(el('p', 'tr-urteil', null, [el('span', 'tr-label', 'Dein Urteil'), document.createTextNode(st.optionen[A[key]].t + ' ' + st.optionen[A[key]].begr)]));
      if ((st.typ === 'wahl' || st.typ === 'twist') && A[key] != null) b.appendChild(el('p', 'tr-text klein', null, [el('strong', null, st.name + ': '), document.createTextNode(st.optionen[A[key]].t)]));
      if (st.typ === 'fenster') {
        var r = st.items.filter(function (it, j) { return A[key][j] === it.richtig; }).length;
        b.appendChild(el('p', 'tr-text klein', 'Du hast ' + r + ' von ' + st.items.length + ' Szenen so gelesen, wie sie im Text stehen.'));
      }
    });
    var letzte = null;
    cur.schritte.forEach(function (st) { if (st.typ === 'verteilung') letzte = st; });
    if (letzte) {
      var pr = letzte.parteien || cur.schritte.filter(function (s) { return s.id === letzte.basis; })[0].parteien, w = A.v[letzte.id];
      var top = pr.slice().sort(function (a, c) { return w[c.id] - w[a.id]; })[0];
      b.appendChild(el('p', 'tr-label', 'Deine Verteilung'));
      pr.forEach(function (p) { b.appendChild(el('div', 'tr-azeile', null, [el('span', null, p.name), el('span', 'tr-balken', null, [(function () { var i = el('i'); i.style.width = w[p.id] + '%'; return i; })()]), el('output', 'tr-wert', String(w[p.id]))])); });
      b.appendChild(el('p', 'tr-text klein', 'Am schwersten hast du «' + top.name + '» belastet (' + w[top.id] + ' von 100).'));
    }
    b.appendChild(el('p', 'tr-label', 'Was im Text steht'));
    cur.befund.forEach(function (t) { b.appendChild(el('p', 'tr-text', t)); });
    var beweis = cur.schritte.filter(function (s) { return s.typ === 'beweis'; })[0];
    if (beweis) {
      var gewaehlt = A['s' + cur.schritte.indexOf(beweis)] || [], ung = beweis.items.filter(function (it) { return gewaehlt.indexOf(it.id) < 0; });
      if (ung.length) {
        var d = el('details', 'tr-ungehoert-liste', null, [el('summary', null, 'Was das Gericht nicht gehört hat (' + ung.length + ')')]);
        ung.forEach(function (it) { d.appendChild(el('h4', 'tr-lese-t', it.titel)); d.appendChild(zitat(it)); d.appendChild(el('p', 'tr-zeigt', it.zeigt)); });
        b.appendChild(d);
      }
    }
    b.appendChild(el('p', 'tr-these', null, [el('span', 'tr-label', 'These'), document.createTextNode(cur.these)]));
    fl.appendChild(b);
    var mb = musterBlatt(A, ctx); if (mb) fl.appendChild(mb);
    return true;
  }

  /* ───────── Musterlösung: Deine Entscheidung | Befund | Unsere Lesart ───────── */
  var WISSEN = { ja: 'wusste es', ahnte: 'ahnte es', nein: 'wusste nichts' };
  var URTEIL = { gleich: 'gleich', etwas: 'etwas anders', anders: 'anders' };
  function parteienVon(st) { return st.parteien || cur.schritte.filter(function (x) { return x.id === st.basis; })[0].parteien; }
  function musterZeile(pk, A) {
    var st = cur.schritte[pk.schritt], key = 's' + pk.schritt, art, dein, unser, listeD = null, listeU = null, balken = null;
    if (pk.typ === 'fenster') {
      var tr = st.items.filter(function (it, j) { return A[key] && A[key][j] === it.richtig; }).length, n = st.items.length;
      art = tr === n ? 'gleich' : (tr === n - 1 ? 'etwas' : 'anders');
      listeD = st.items.map(function (it, j) { return it.wer + ': ' + (A[key] && A[key][j] ? WISSEN[A[key][j]] : 'nicht beantwortet'); });
      listeU = st.items.map(function (it) { return it.wer + ': ' + WISSEN[it.richtig]; });
    } else if (pk.typ === 'verteilung') {
      var pr = parteienVon(st), w = A.v[st.id] || {}, dist = 0;
      pr.forEach(function (p) { dist += Math.abs((w[p.id] || 0) - (pk.werte[p.id] || 0)); });
      dist = dist / 2; art = dist <= 10 ? 'gleich' : (dist <= 25 ? 'etwas' : 'anders');
      var top = function (o) { return pr.slice().sort(function (a, c) { return (o[c.id] || 0) - (o[a.id] || 0); })[0]; };
      dein = 'Am meisten: ' + top(w).name + ' (' + (w[top(w).id] || 0) + ')'; unser = 'Am meisten: ' + top(pk.werte).name + ' (' + pk.werte[top(pk.werte).id] + ')';
      balken = el('div', 'tr-m-balken', null, pr.map(function (p) {
        var d = (w[p.id] || 0) - pk.werte[p.id], ds = d === 0 ? 'gleich' : (d > 0 ? '+' : '−') + Math.abs(d);
        function reihe(txt, v, cls) { var i = el('i'); i.style.width = v + '%'; return el('div', 'tr-m-reihe ' + cls, null, [el('span', null, txt), el('span', 'tr-balken', null, [i]), el('output', 'tr-wert', String(v))]); }
        return el('div', 'tr-m-partei', null, [el('p', 'tr-m-name', null, [el('strong', null, p.name), el('small', null, 'Unterschied: ' + ds)]), reihe('Du', w[p.id] || 0, 'du'), reihe('Wir', pk.werte[p.id], 'wir')]);
      }));
    } else {
      var a = A[key], opt = st.optionen;
      art = a === pk.richtig ? 'gleich' : ((pk.nah || []).indexOf(a) > -1 ? 'etwas' : 'anders');
      dein = a != null ? opt[a].t : 'nicht beantwortet'; unser = opt[pk.richtig].t;
    }
    var z = el('div', 'tr-m-zeile ' + art);
    z.appendChild(el('p', 'tr-m-kopf', null, [el('strong', null, pk.name), el('span', 'tr-m-beleg', pk.beleg === 'Text' ? 'im Text belegt' : 'Deutung')]));
    function seite(titel, txt, liste, cls) {
      var d = el('div', 'tr-m-seite ' + cls, null, [el('span', 'tr-label', titel)]);
      if (liste) { var ul = el('ul'); liste.forEach(function (t) { ul.appendChild(el('li', null, t)); }); d.appendChild(ul); } else d.appendChild(el('p', null, txt));
      return d;
    }
    z.appendChild(seite('Deine Entscheidung', dein, listeD, 'links'));
    z.appendChild(el('div', 'tr-m-mitte', null, [el('span', 'tr-urt ' + art, URTEIL[art])]));
    z.appendChild(seite('Unsere Lesart', unser, listeU, 'rechts'));
    if (balken) z.appendChild(balken);
    z.appendChild(el('p', 'tr-m-erkl', pk[art]));
    return z;
  }
  function musterBlatt(A, ctx) {
    var m = cur.muster; if (!m) return null;
    var b = blatt('haupt muster', 0.25);
    b.appendChild(el('div', 'tr-blatt-kopf', null, [el('span', 'tr-az', 'Fall ' + cur.nr + ' · Nach dem Urteil'), el('span', 'tr-siegel', 'Lesart')]));
    b.appendChild(el('h3', 'tr-titel', 'Musterlösung'));
    b.appendChild(el('p', 'tr-az leise', 'Wie wir es uns gedacht haben'));
    b.appendChild(el('p', 'tr-text klein', m.hinweis));
    m.punkte.forEach(function (pk) { b.appendChild(musterZeile(pk, A)); });
    b.appendChild(el('p', 'tr-label', 'Warum so?'));
    b.appendChild(el('p', 'tr-text', m.warum));
    var beweis = cur.schritte.filter(function (x) { return x.typ === 'beweis'; })[0];
    var ul = el('ul', 'tr-tragend');
    m.tragend.forEach(function (t) {
      var o = typeof t === 'string' ? beweis.items.filter(function (it) { return it.id === t; })[0] : t;
      ul.appendChild(el('li', null, null, [el('strong', null, o.titel), el('span', 'tr-az', 'S. ' + o.s)]));
    });
    b.appendChild(el('p', 'tr-label', 'Tragende Stellen')); b.appendChild(ul);
    function liste(titel, arr) { var u = el('ul'); arr.forEach(function (t) { u.appendChild(el('li', null, t)); }); return el('div', 'tr-m-spalte', null, [el('span', 'tr-label', titel), u]); }
    b.appendChild(el('div', 'tr-m-zwei', null, [liste('Im Text belegt', m.belegt), liste('Unsere Deutung', m.deutung)]));
    return b;
  }

  /* ───────── Saal als Vollbild-Overlay ─────────
     Eine Wahrheit: Z ∈ zu | faehrt | drin. Alles läuft über setze(); sie setzt Klassen, Sperre, inert, Knöpfe und meldet «saal-zustand».
     Auslöser: Scrollen nach unten in den Block (IntersectionObserver, kein Scroll-Handler) oder der Knopf im Block.
     Der 3D-Controller (gerichtssaal.js) liest Z und ruft nur setze('drin') bei der Ankunft auf. */
  var sek = document.getElementById('tribunal'), ov = document.getElementById('tr-overlay'), betreten = document.getElementById('tr-betreten'), teaser = document.getElementById('tr-teaser');
  if (!ov) { uebersicht(false); return; }
  var html = document.documentElement, SS = 'tribunal-fahrt-gesehen', ZUSTAENDE = { zu: 1, faehrt: 1, drin: 1 };
  var Z = 'zu', y0 = 0, davor = null, inertListe = [], zuTimer = 0, offenTok = 0, scharf = true;
  function gesehen() { try { return sessionStorage.getItem(SS) === '1'; } catch (e) { return false; } }
  function merkeGesehen() { try { sessionStorage.setItem(SS, '1'); } catch (e) {} }
  function inertAn(an) {
    if (an) {
      for (var n = ov; n && n !== html; n = n.parentNode) {
        Array.prototype.forEach.call(n.parentNode.children, function (k) { if (k !== n && !k.inert) { k.inert = true; inertListe.push(k); } });
      }
    } else { inertListe.forEach(function (k) { k.inert = false; }); inertListe = []; }
  }
  function knoepfe() {
    var s = ov.querySelector('.gs-skip'), e = ov.querySelector('.gs-nochmal');
    if (s) s.disabled = Z !== 'faehrt'; if (e) e.disabled = Z !== 'drin';
  }
  function taste(e) {
    if (e.key === 'Escape') {   // Esc überspringt die Fahrt, schliesst nie
      if (Z === 'faehrt') { e.preventDefault(); if (Steuer.onSkip) Steuer.onSkip(); else setze('drin'); }
      return;
    }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(ov.querySelectorAll('button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])'), function (x) { return !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'; });
    if (!f.length) { e.preventDefault(); return; }
    var erster = f[0], letzter = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === erster || a === ov || !ov.contains(a))) { e.preventDefault(); letzter.focus(); }
    else if (!e.shiftKey && (a === letzter || !ov.contains(a))) { e.preventDefault(); erster.focus(); }
  }
  function sperreSeite() {
    y0 = scrollY; davor = document.activeElement;
    html.style.scrollbarGutter = 'stable'; html.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
    inertAn(true);
    clearTimeout(zuTimer); ov.classList.add('offen');
    var tok = ++offenTok;
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (tok === offenTok && Z !== 'zu') ov.classList.add('sichtbar'); }); });
    document.addEventListener('keydown', taste);
    try { ov.focus({ preventScroll: true }); } catch (e) {}
    if (Math.abs(scrollY - y0) > 1) scrollTo({ top: y0, left: 0, behavior: 'instant' });
  }
  function entsperreSeite() {
    ++offenTok;
    document.removeEventListener('keydown', taste);
    html.style.overflow = ''; html.style.scrollbarGutter = ''; document.body.style.overflow = '';
    inertAn(false);
    scrollTo({ top: y0, left: 0, behavior: 'instant' });   // exakt an die alte Stelle zurück
    ov.classList.remove('sichtbar');
    if (davor && davor.focus && document.contains(davor)) { try { davor.focus({ preventScroll: true }); } catch (e) {} }
    clearTimeout(zuTimer); zuTimer = setTimeout(function () { if (Z === 'zu') ov.classList.remove('offen'); }, ruhig ? 50 : 420);
  }
  function setze(z) {
    if (!ZUSTAENDE[z] || z === Z) return;
    var alt = Z, erste = false;
    try {
      if (alt === 'zu') { erste = !gesehen(); merkeGesehen(); Z = z; scharf = false; sperreSeite(); }
      else if (z === 'zu') { Z = z; entsperreSeite(); }
      else Z = z;
      sek.dataset.zustand = Z; knoepfe(); zeigeKnopf();
      document.dispatchEvent(new CustomEvent('saal-zustand', { detail: { zustand: Z, alt: alt, erste: erste } }));
    } catch (e) { console.error('Saal:', e); notfall(); }
  }
  // Öffnen: mit Fahrt nur beim ersten Betreten pro Besuch und nur mit 3D
  function oeffnen() {
    if (Z !== 'zu') return;
    var mit3d = sek.classList.contains('gs-an');
    setze('drin');   // mit 3D läuft der Weg in den Saal scrollgesteuert (gerichtssaal.js); hier wird nur noch eingetreten
  }
  function schliessen() { setze('zu'); }
  // Sicherheitsnetz: bei einem Fehler im Saal sauber schliessen und die Seite entsperren
  function notfall() {
    try { if (Z !== 'zu') { Z = 'zu'; sek.dataset.zustand = 'zu'; entsperreSeite(); document.dispatchEvent(new CustomEvent('saal-zustand', { detail: { zustand: 'zu', alt: 'fehler', erste: false } })); } }
    catch (e) {}
    html.style.overflow = ''; html.style.scrollbarGutter = ''; document.body.style.overflow = ''; inertAn(false);
  }
  addEventListener('error', function (e) { if (/gerichtssaal|tribunal/.test(e.filename || '')) notfall(); });
  var Steuer = window.__saalSteuer = { setze: setze, zustand: function () { return Z; }, scharf: function () { return scharf; }, scharfSetze: function (v) { if (Z === 'zu') { scharf = !!v; zeigeKnopf(); } }, onSkip: null, notfall: notfall };

  if (betreten) betreten.addEventListener('click', oeffnen);
  var verlassen = ov.querySelector('.gs-verlassen');
  if (verlassen) verlassen.addEventListener('click', schliessen);
  function zeigeKnopf() { if (betreten) { var t = scharf ? 'Gerichtssaal betreten' : 'Gerichtssaal erneut betreten'; if (betreten.textContent !== t) { betreten.textContent = t; betreten.setAttribute('aria-label', t); } } }

  /* ───────── Auslöser: Block per Scrollen nach unten zu ≥ 55 % im Bild → Saal öffnet sich ─────────
     Entschärft nach dem Verlassen, bis der Block ganz aus dem Bild ist (dann kommt man wieder von oben/unten neu hinein).
     Von unten kommend (Scrollen nach oben) öffnet nichts; Sprunglink #tribunal zählt als «von oben». */
  var lastY = scrollY, sprung = 0, nutzerT = 0;
  // Nur ein vom Nutzer ausgelöstes Scrollen zählt (Rad, Touch, Taste, Scrollbalken); die Scroll-Wiederherstellung nach dem Neuladen nicht.
  ['wheel', 'touchstart', 'touchmove', 'touchend', 'keydown', 'pointerdown'].forEach(function (n) { addEventListener(n, function () { nutzerT = Date.now(); }, { passive: true, capture: true }); });
  function schwelle(ratio, runter) { return !sek.classList.contains('gs-an') && ratio >= 0.4 && runter && scharf && Z === 'zu' && !document.hidden; }
  if (teaser && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      var e = es[es.length - 1], y = scrollY, jetzt = Date.now(), runter = (y > lastY && jetzt - nutzerT < 3000) || jetzt < sprung; lastY = y;
      if (e.intersectionRatio === 0 && !e.isIntersecting) { if (!scharf && Z === 'zu') { scharf = true; zeigeKnopf(); } return; }
      if (schwelle(e.intersectionRatio, runter)) oeffnen();
    }, { threshold: [0, 0.2, 0.4, 0.55, 1] }).observe(teaser);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#tribunal"]'); if (!a) return;
    sprung = Date.now() + 2500;
    if (Z === 'zu' && !scharf) { scharf = true; zeigeKnopf(); }   // ausdrücklicher Menüsprung = Wille zum Betreten
    setTimeout(function () {   // liegt der Block schon im Bild, kommt kein Beobachter-Ereignis: einmal nachsehen
      if (Z !== 'zu' || !scharf || !teaser || sek.classList.contains('gs-an')) return;
      var r = teaser.getBoundingClientRect(), sicht = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (sicht / r.height >= 0.4) oeffnen();
    }, 900);
  }, true);

  uebersicht(false);
})();
