/* «Du bist Klara» als Buch in index.html (#geschichte). Nutzt js/geschichte-daten.js (Text, Zitate) und js/geschichte-szenen.js (Vektor-Bilder).
   Zustand in localStorage (geschichte-v1), dasselbe Format wie geschichte.html. Walkthrough: geschichte-so-v1.
   Jede Seitenwende ist ein 3D-gedrehtes Blatt (CSS), vor und zurück. Mobil (<700 px): eine Seite, seitliches Blättern.
   Kein Scroll-Trick: die Sektion liegt im normalen Seitenfluss, das Buch hat feste Höhe. */
(function () {
  'use strict';
  var wurzel = document.getElementById('geschichte');
  if (!wurzel || !window.GESCHICHTE || !window.SZENEN) return;
  var G = window.GESCHICHTE, K = G.knoten, Z = window.SZENEN, KEY = 'geschichte-v1', HILFE_KEY = 'geschichte-so-v1';
  var buch = wurzel.querySelector('.gb'), seiteL = wurzel.querySelector('.gb-links'), seiteR = wurzel.querySelector('.gb-rechts');
  var block = wurzel.querySelector('.gb-block'), mess = wurzel.querySelector('.gb-mess');
  var blatt = wurzel.querySelector('.gb-blatt'), vorn = blatt.querySelector('.gb-vorn'), hinten = blatt.querySelector('.gb-hinten');
  var btnNeu = document.getElementById('gb-neu'), btnSo = document.getElementById('gb-so');
  var live = document.getElementById('gb-live'), balken = document.getElementById('gb-balken');
  var mqLeise = window.matchMedia('(prefers-reduced-motion: reduce)'), mqKlein = window.matchMedia('(max-width: 699px)');
  var DAUER = 780;
  var AKT = { kleid: ['Akt I', 'Der Sonntag in der Stube'], sonne: ['Akt II', 'Der Tag danach'], leonhard2: ['Akt III', 'Die Nacht'] };
  var timer = null, beenden = null, dialog = null, neuTimer = null, S;

  /* ---------- Zustand ---------- */
  function frisch() { return { k: G.start, flags: {}, wahl: [], reveal: null, nachricht: '', stack: [], schritte: 0, ohneZeit: false, auf: 0, teil: 0 }; }
  function lade() {
    try { var r = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r && K[r.k] && Array.isArray(r.stack)) return r; } catch (e) { /* privat/geblockt */ }
    return null;
  }
  function speichere() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ohne Speicher weiterlesen */ } }
  function momentaufnahme() { var c = JSON.parse(JSON.stringify(S)); c.stack = []; return c; }
  S = lade() || frisch();

  /* ---------- Hilfen ---------- */
  function h(tag, attr, kinder) {
    var e = document.createElement(tag);
    for (var a in (attr || {})) {
      if (a === 'class') e.className = attr[a];
      else if (a === 'text') e.textContent = attr[a];
      else if (a.slice(0, 2) === 'on') e.addEventListener(a.slice(2), attr[a]);
      else if (attr[a] !== false && attr[a] != null) e.setAttribute(a, attr[a]);
    }
    (kinder || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function absaetze(node) {
    return (node.text || []).filter(function (t) {
      if (typeof t === 'string') return true;
      return t.wenn ? !!S.flags[t.wenn] : !S.flags[t.nicht];
    }).map(function (t) { return typeof t === 'string' ? t : t.t; });
  }
  function svgBox(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }
  function mobil() { return mqKlein.matches; }

  /* ---------- Bausteine ---------- */
  function bild(szene, ton, akt) {
    if (!Z.hat(szene)) return null;
    var kopf = akt ? h('div', { class: 'gb-akt' }, [svgBox(Z.kerzeSvg()), h('p', { class: 'gb-akt-nr', text: akt[0] }), h('p', { class: 'gb-akt-zeile', text: akt[1] })]) : null;
    return h('div', { class: 'gb-bild' + (akt ? ' mit-akt' : '') }, [
      kopf,
      h('figure', { class: 'gb-tafel' }, [h('div', { class: 'gb-flaeche', 'data-ton': ton }, [svgBox(Z.svg(szene))]), h('figcaption', { text: Z.unter(szene) })])
    ]);
  }
  function zitate(f, kopf, mitWarum) {
    var teile = [kopf ? h('p', { class: 'gb-kopfzeile', text: kopf }) : null];
    f.z.forEach(function (z) {
      teile.push(h('figure', { class: 'gb-zitat' }, [
        h('blockquote', {}, [h('p', { text: '«' + z.z + '»' })]),
        h('figcaption', {}, [z.wer + ' ', h('span', { class: 'gb-stelle', text: '(Hebbel, S. ' + z.s + ')' })])
      ]));
    });
    if (mitWarum && f.warum) teile.push(h('div', { class: 'gb-warum' }, [h('p', { class: 'gb-kopfzeile', text: 'Warum das so kommt' }), h('p', { text: f.warum })]));
    return h('section', { class: 'gb-fund' }, teile);
  }
  function kopfzeilen(ort, titel, gross) {
    return [h('p', { class: 'gb-ort', text: ort }), h('h3', { class: 'gb-titel' + (gross ? ' gross' : ''), tabindex: '-1' }, typeof titel === 'string' ? [titel] : titel)];
  }
  function knopf(text, fn, klasse, extra) {
    var a = { type: 'button', class: 'gb-knopf ' + (klasse || 'voll'), onclick: fn };
    for (var k in (extra || {})) a[k] = extra[k];
    var b = h('button', a, [h('span', { text: text })]);
    return b;
  }

  /* ---------- Übergänge ---------- */
  function schiebe() { S.stack.push(JSON.stringify(momentaufnahme())); if (S.stack.length > 80) S.stack.shift(); }
  function gehe(ziel) { S.k = ziel; S.reveal = null; S.nachricht = ''; S.schritte++; S.auf = 0; S.teil = 0; }
  function aktion(fn, dir) {
    if (beenden) beenden();
    if (dialog) return;
    if (fn() === false) return;
    speichere(); zeige(dir, true);
  }
  function waehle(node, opt, abgelaufen) {
    aktion(function () {
      if (K[S.k] !== node || S.reveal) return false;
      stoppeTimer(); schiebe();
      S.wahl.push({ k: S.k, o: opt.id });
      S.reveal = opt.id;
      S.nachricht = abgelaufen ? 'Du hast nicht geantwortet. Dein Schweigen gilt als Antwort.' : '';
    }, 1);
  }
  function weiter() {
    aktion(function () {
      var node = K[S.k];
      if (node.art === 'aufloesung') { if (S.auf >= 2) return false; schiebe(); S.auf++; return; }
      if (!S.reveal && !node.weiter) return false;
      schiebe();
      if (S.reveal) { var o = node.optionen.filter(function (x) { return x.id === S.reveal; })[0]; if (o.flag) S.flags[o.flag] = true; gehe(o.ziel); }
      else gehe(node.weiter);
    }, 1);
  }
  function zurWahl() { aktion(function () { if (S.teil) return false; schiebe(); S.teil = 1; }, 1); }
  function beginnen() {
    aktion(function () { if (S.k !== G.start) S = frisch(); schiebe(); gehe(K[G.start].weiter); }, 1);
    if (!hilfeGesehen()) setTimeout(function () { walkthrough(); }, DAUER + 200);
  }
  function zurueck() {
    if (!S.stack.length) return;
    aktion(function () { stoppeTimer(); var vorher = JSON.parse(S.stack.pop()); vorher.stack = S.stack; S = vorher; }, -1);
  }
  var neuBestaetigen = 0, neuTimerId = 0;
  function neuBeginnen() {
    if (!neuBestaetigen) {
      neuBestaetigen = 1; btnNeu.textContent = 'Wirklich neu beginnen?';
      neuTimerId = setTimeout(function () { neuBestaetigen = 0; btnNeu.textContent = 'Neu beginnen'; }, 4000); return;
    }
    clearTimeout(neuTimerId); neuBestaetigen = 0; btnNeu.textContent = 'Neu beginnen';
    aktion(function () { stoppeTimer(); S = frisch(); }, -1);
  }
  function nochmal() { aktion(function () { stoppeTimer(); S = frisch(); }, -1); }

  /* ---------- Zeitdruck (nur sichtbar, nur im Bild, nie bei geöffnetem Hinweis) ---------- */
  function stoppeTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function imBild() { var r = buch.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight && wurzel.getAttribute('data-zustand') !== 'zu'; }
  function starteTimer(t) {
    var gesamt = t.node.zeit * 1000, rest = gesamt, letzte = Date.now();
    timer = setInterval(function () {
      var jetzt = Date.now(), dt = jetzt - letzte; letzte = jetzt;
      if (document.hidden || beenden || dialog || wurzel.closest('[inert]') || !imBild()) return;
      rest -= dt;
      t.zahl.textContent = 'noch ' + Math.max(0, Math.ceil(rest / 1000)) + ' s';
      t.bar.style.transform = 'scaleX(' + Math.max(0, rest / gesamt) + ')';
      if (rest <= 0) { stoppeTimer(); var o = t.node.optionen.filter(function (x) { return x.id === t.node.zeitOption; })[0]; waehle(t.node, o, true); }
    }, 200);
  }

  /* ---------- Seiteninhalt ---------- */
  function nr() { return 2 * S.stack.length + 2; }

  function baue(modus) {
    var node = K[S.k], sp = { ton: node.ton || 'tag', titel: node.titel || 'Du bist Klara', id: S.k };
    neuTimer = null;
    if (node.art === 'titel') titelSeite(sp);
    else if (node.art === 'aufloesung') aufloesungSeite(sp, node);
    else if (node.optionen && S.reveal) enthuellungSeite(sp, node);
    else if (node.optionen) wahlSeite(sp, node, S.teil ? 'wahl' : (modus || 'ein'));
    else knotenSeite(sp, node);
    sp.art = node.optionen && !S.reveal ? 'wahl' : node.art;
    sp.p = node.art === 'titel' ? 0 : node.art === 'aufloesung' ? 100 : Math.min(94, 100 * (1 - Math.exp(-S.schritte / 8)));
    return sp;
  }

  function titelSeite(sp) {
    sp.titel = 'Du bist Klara';
    sp.l = { fluss: [h('div', { class: 'gb-vorsatz' }, [
      svgBox(Z.kerzeSvg()),
      h('p', { class: 'gb-ort', text: 'Nach Friedrich Hebbel' }),
      h('p', { class: 'gb-vorsatz-zeile', text: '«Maria Magdalena», 1844' })
    ])], nr: nr() };
    var a = [knopf('Beginnen', beginnen, 'voll', { 'data-pfeil': '1' })];
    sp.r = { fluss: kopfzeilen('Interaktive Geschichte · W1', ['Du bist ', h('span', { class: 'klara', text: 'Klara.' })], true).concat([
      h('div', { class: 'gb-text' }, [
        h('p', { text: 'Du bist die Tochter eines Tischlers in einer mittleren Stadt. Etwas hat dich verändert, und niemand im Haus weiss davon. Du entscheidest, was du sagst, was du tust und was du lässt.' }),
        h('p', { text: 'Etwa zehn Minuten. Nach jeder Entscheidung blätterst du zur Stelle aus dem Stück und liest, warum sie dort so ausgeht.' })
      ]),
    ]), unten: a, nr: nr() + 1 };
  }

  function textBlock(node) {
    var t = h('div', { class: 'gb-text' });
    absaetze(node).forEach(function (s, i) { t.appendChild(h('p', { class: node.art === 'wenn' && i === 0 ? 'wenn-satz' : '', text: s })); });
    return t;
  }
  function briefe(node) {
    var l = [];
    if (node.brief) l.push(h('figure', { class: 'gb-brief' }, [h('p', { text: node.brief.z }), h('figcaption', { text: 'Der Brief, wie ihn das Stück zeigt (Hebbel, S. ' + node.brief.s + ')' })]));
    return l;
  }
  function linkeSeite(sp, node, extra) {
    var szene = node.szene || sp.id, l = [];
    var b = bild(szene, node.ton || 'tag', AKT[sp.id]); if (b) l.push(b);
    (extra || []).forEach(function (e) { l.push(e); });
    return { fluss: l, nr: nr() };
  }

  function knotenSeite(sp, node) {
    var extra = briefe(node);
    if (node.fund) extra.push(zitate(node.fund, 'Aus dem Stück', false));
    sp.l = linkeSeite(sp, node, extra);
    var fl = kopfzeilen(node.ort, node.titel);
    if (node.abweichung) fl.splice(1, 0, h('p', { class: 'gb-abweichung', text: 'Hier weicht die Geschichte vom Stück ab' }));
    fl.push(textBlock(node));
    if (node.briefEigen) fl.push(h('div', { class: 'gb-brief eigen' }, node.briefEigen.map(function (t) { return h('p', { text: t }); })));
    sp.r = { fluss: fl, unten: [knopf(node.weiterLabel || 'Weiter', weiter, 'voll', { 'data-pfeil': '1' })], nr: nr() + 1 };
  }

  function wahlSeite(sp, node, modus) {
    sp.l = linkeSeite(sp, node, briefe(node));
    var fl = kopfzeilen(node.ort, node.titel);
    fl.push(textBlock(node));
    if (node.briefEigen) fl.push(h('div', { class: 'gb-brief eigen' }, node.briefEigen.map(function (t) { return h('p', { text: t }); })));
    if (modus === 'text') {
      sp.r = { fluss: fl, unten: [knopf('Weiter', zurWahl, 'voll', { 'data-pfeil': '1' })], nr: nr() + 1 };
      return;
    }
    var u = [], liste = h('div', { class: 'gb-optionen', role: 'group', 'aria-label': 'Deine Möglichkeiten' });
    node.optionen.forEach(function (o, i) {
      liste.appendChild(h('button', { type: 'button', class: 'gb-opt', 'data-nr': String(i + 1), 'aria-keyshortcuts': String(i + 1), onclick: function () { waehle(node, o); } },
        [h('span', { class: 'gb-ziffer', 'aria-hidden': 'true', text: String(i + 1) }), h('span', { class: 'gb-label', text: o.label })]));
    });
    u.push(liste);
    if (node.zeit && !mqLeise.matches && !S.ohneZeit) {
      var bar = h('span', { class: 'gb-zeit-bar' }), zahl = h('span', { class: 'gb-zeit-zahl', 'aria-hidden': 'true', text: 'noch ' + node.zeit + ' s' });
      u.push(h('div', { class: 'gb-zeit' }, [
        h('div', { class: 'gb-zeit-spur', 'aria-hidden': 'true' }, [bar]), zahl,
        h('button', { type: 'button', class: 'gb-link', onclick: function () { if (beenden) beenden(); S.ohneZeit = true; speichere(); zeige(0, true); }, text: 'Ohne Zeitdruck lesen' })
      ]));
      neuTimer = { node: node, bar: bar, zahl: zahl };
    } else if (node.zeit) {
      u.push(h('p', { class: 'gb-zeit-hinweis', text: 'Im Stück hat Klara keine Zeit zum Überlegen. Du hast sie.' }));
    }
    if (modus === 'wahl') {
      sp.r = { fluss: [h('p', { class: 'gb-ort', text: node.ort }), h('h3', { class: 'gb-titel', tabindex: '-1', text: node.frage })].concat(u), nr: nr() + 1 };
    } else {
      sp.r = { fluss: fl, unten: [h('p', { class: 'gb-frage', text: node.frage })].concat(u), nr: nr() + 1 };
    }
  }

  function enthuellungSeite(sp, node) {
    var o = node.optionen.filter(function (x) { return x.id === S.reveal; })[0];
    var stueck = node.optionen.filter(function (x) { return x.id === node.stueck; })[0];
    sp.l = { fluss: [zitate(o.beleg, 'Aus dem Stück', true)], nr: nr() };
    var fl = [h('p', { class: 'gb-ort', text: 'Du hast entschieden' }), h('h3', { class: 'gb-titel', tabindex: '-1', text: node.titel }),
      h('p', { class: 'gb-gewaehlt' }, [h('span', { class: 'gb-ziffer', 'aria-hidden': 'true', text: String(node.optionen.indexOf(o) + 1) }), h('span', { text: o.label })])];
    if (S.nachricht) fl.push(h('p', { class: 'gb-nachricht', text: S.nachricht }));
    if (o.folge) fl.push(h('p', { class: 'gb-folge', text: o.folge }));
    if (o.id !== stueck.id) fl.push(h('p', { class: 'gb-stueck-satz' }, ['Im Stück entscheidet sich Klara anders: ', h('em', { text: stueck.label })]));
    else fl.push(h('p', { class: 'gb-stueck-satz', text: 'Im Stück entscheidet sich Klara genauso.' }));
    sp.r = { fluss: fl, unten: [knopf('Weiter', weiter, 'voll', { 'data-pfeil': '1' })], nr: nr() + 1 };
  }

  function pfadSzenen() {
    var ids = [], i, k, s;
    for (i = 0; i < S.stack.length; i++) {
      k = JSON.parse(S.stack[i]).k; s = K[k] && (K[k].szene || k);
      if (s && Z.hat(s) && ids.indexOf(s) < 0) ids.push(s);
    }
    return ids;
  }
  function aufloesungSeite(sp, node) {
    var A = G.aufloesung, endKnoten = null;
    for (var i = S.stack.length - 1; i >= 0 && !endKnoten; i--) { var k = JSON.parse(S.stack[i]).k; if (K[k] && K[k].art === 'ende') endKnoten = K[k]; }
    var aend = endKnoten ? A.enden[endKnoten.ende] : null;
    var wahlen = {}; S.wahl.forEach(function (w) { wahlen[w.k] = w.o; });
    var gleich = 0, anzahl = 0;
    var tabelle = h('ol', { class: 'gb-wege' });
    A.entscheidungen.forEach(function (id) {
      var n = K[id], o = wahlen[id]; if (!o) return;
      var du = n.optionen.filter(function (x) { return x.id === o; })[0], st = n.optionen.filter(function (x) { return x.id === n.stueck; })[0];
      var same = du.id === st.id; anzahl++; if (same) gleich++;
      tabelle.appendChild(h('li', {}, [
        h('p', { class: 'gb-weg-titel', text: n.titel }),
        h('p', { class: 'gb-weg-zeile' }, [h('span', { class: 'gb-marke', text: 'Du' }), h('span', { text: du.kurz })]),
        h('p', { class: 'gb-weg-zeile leise' }, [h('span', { class: 'gb-marke', text: 'Stück' }), h('span', { text: same ? 'Klara entscheidet genauso.' : st.kurz })])
      ]));
    });
    var wegeListe = tabelle.children, eintraege = [].slice.call(wegeListe);
    var gleichSatz = 'Von ' + anzahl + ' Entscheidungen hast du ' + gleich + ' wie Hebbels Klara getroffen. Der Ausgang war in beiden Fällen derselbe: kein Ausweg.';
    if (!S.auf) {
      var sz = pfadSzenen(), fl = [h('p', { class: 'gb-ort', text: 'Auflösung · Dein Weg' }), h('h3', { class: 'gb-titel klein', text: 'Dein Weg als Comic-Streifen' })];
      if (sz.length) fl.push(h('ol', { class: 'gb-streifen' }, sz.map(function (id) {
        return h('li', {}, [h('figure', { title: Z.unter(id) }, [h('div', { class: 'gb-flaeche', 'data-ton': (K[id] && K[id].ton) || 'nacht' }, [svgBox(Z.svg(id))]), h('figcaption', { text: Z.unter(id) })])]);
      })));
      sp.l = { fluss: fl, nr: nr() };
      var fr = [h('p', { class: 'gb-ort', text: aend ? 'Dein Ausgang: ' + aend.titel : 'Auflösung' }), h('h3', { class: 'gb-titel', tabindex: '-1', text: 'Was du entschieden hast' })];
      if (aend) { fr.push(h('p', { class: 'gb-folge', text: aend.zeile })); fr.push(h('div', { class: 'gb-text' }, [h('p', { text: aend.deutung }), h('p', { class: 'leise', text: gleichSatz })])); }
      sp.r = { fluss: fr, unten: [knopf('Deine Entscheidungen', weiter, 'voll', { 'data-pfeil': '1' })], nr: nr() + 1 };
    } else if (S.auf === 1) {
      var halb = Math.ceil(eintraege.length / 2);
      sp.l = { fluss: [h('p', { class: 'gb-ort', text: 'Auflösung · Du und das Stück' }), h('h3', { class: 'gb-titel klein', text: 'Deine Entscheidungen' }), h('ol', { class: 'gb-wege' }, eintraege.slice(0, halb))], nr: nr() };
      sp.r = { fluss: [h('p', { class: 'gb-ort', text: 'Du  ·  Stück' }), h('h3', { class: 'gb-titel klein', tabindex: '-1', text: 'Und im Stück?' }), h('ol', { class: 'gb-wege' }, eintraege.slice(halb))],
        unten: [knopf('Was das Stück daraus macht', weiter, 'voll', { 'data-pfeil': '1' })], nr: nr() + 1 };
    } else {
      sp.l = { fluss: [
        h('p', { class: 'gb-ort', text: 'Auflösung · Das Stück' }), h('h3', { class: 'gb-titel klein', text: 'Was das Stück daraus macht' }),
        h('div', { class: 'gb-text' }, [h('p', { text: A.stueck })]),
        h('h4', { class: 'gb-kopfzeile', text: 'These fürs Gespräch' }), h('p', { class: 'gb-these', text: A.these })
      ], nr: nr() };
      sp.r = { fluss: [
        h('p', { class: 'gb-ort', text: 'Zum Weiterdenken' }),
        h('h3', { class: 'gb-titel', tabindex: '-1', text: 'Unser Kommentar' }),
        h('div', { class: 'gb-kommentar', role: 'note' }, [
          h('p', { class: 'gb-platzhalter', text: 'Hier schreibt die Gruppe ihren eigenen Kommentar zu dieser Wahlaufgabe.' }),
          h('ul', {}, A.fragen.map(function (f) { return h('li', { text: f }); }))
        ])
      ], unten: [h('div', { class: 'gb-zeile' }, [
        knopf('Noch einmal anders lesen', nochmal, 'voll'),
        h('a', { class: 'gb-knopf rand', href: '#projekt' }, [h('span', { text: 'Zu unseren Arbeiten' })])
      ])], nr: nr() + 1 };
    }
  }

  /* ---------- Seiten bauen, Schrift anpassen ---------- */
  function fuss(zahl, mitZurueck) {
    var z = h('button', { type: 'button', class: 'gb-rund', 'aria-label': 'Eine Seite zurückblättern', disabled: S.stack.length ? false : true, onclick: zurueck }, [h('span', { 'aria-hidden': 'true', text: '‹' })]);
    return h('div', { class: 'gb-fuss' }, [mitZurueck ? z : null, h('span', { class: 'gb-folio', 'aria-hidden': 'true', text: String(zahl) })]);
  }
  function pg(d, links, einzel) {
    var e = h('div', { class: 'gb-pg ' + (links ? 'gb-pg-l' : 'gb-pg-r') + (einzel ? ' einzel' : '') });
    var fl = h('div', { class: 'gb-fluss' }, d.fluss);
    fl.addEventListener('scroll', function () { fl.classList.toggle('mehr', fl.scrollTop + fl.clientHeight < fl.scrollHeight - 2); }, { passive: true });
    e.appendChild(fl);
    if (d.unten && d.unten.length) e.appendChild(h('div', { class: 'gb-unten' }, d.unten));
    e.appendChild(fuss(d.nr, links || einzel));
    return e;
  }
  function seiten(sp) {
    if (mobil()) {
      var m = { fluss: sp.l.fluss.concat(sp.r.fluss, sp.l.unten || []), unten: sp.r.unten, nr: sp.r.nr };
      return { r: pg(m, false, true) };
    }
    return { l: pg(sp.l, true), r: pg(sp.r, false) };
  }
  function messe(e) {
    if (!e) return 0;
    mess.appendChild(e); passe(e);
    var f = e.querySelector('.gb-fluss'), o = f.scrollHeight - f.clientHeight;
    e.remove(); return o;
  }
  /* Heft: Zeilenhöhe L aus der Schriftgrösse, alle Blöcke auf ganze Zeilen runden, Linien unter die Grundlinie der Schrift legen */
  function heft(e) {
    var f = e.querySelector('.gb-fluss'); if (!f) return;
    var cs = getComputedStyle(e), fs = parseFloat(cs.fontSize), mn = parseFloat(cs.getPropertyValue('--minpx')) || (mobil() ? 16 : 15);
    var sz = Math.max(mn, fs), L = Math.round(sz * 1.95);
    e.style.setProperty('--L', L + 'px');
    [].forEach.call(f.children, function (c) {
      c.style.marginBottom = ''; var r = c.offsetHeight % L; if (r > 0.5) c.style.marginBottom = (L - r) + 'px';
    });
    var pr = h('div', { class: 'gb-text gb-probe', 'aria-hidden': 'true' }, [h('span', { class: 'gb-sonde' })]);
    pr.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;line-height:' + L + 'px;font-size:' + sz + 'px';
    f.appendChild(pr);
    var y = pr.querySelector('.gb-sonde').offsetTop - pr.offsetTop + Math.round(L * 0.17);
    pr.remove();
    f.style.setProperty('--ly', (y - L) + 'px');
    var u = e.querySelector('.gb-unten');
    if (u) { var d = u.offsetTop - f.offsetTop; u.style.setProperty('--ly', ((((y - d) % L) + L) % L - L) + 'px'); }
  }
  function passe(e) {
    if (!e) return;
    var f = e.querySelector('.gb-fluss'); if (!f) return;
    e.style.removeProperty('--minpx');
    var stufen = mobil() ? [1, .96, .92] : [1, .94, .88, .82, .74, .66];
    for (var i = 0; i < stufen.length; i++) {
      e.style.setProperty('--tx', String(stufen[i])); heft(e);
      if (f.scrollHeight <= f.clientHeight + 1) break;
    }
    /* Niedrige Fenster (z. B. 1024 × 768): reicht auch die kleinste Stufe nicht, sinkt die Untergrenze der Schrift auf 14 px, dann auf 13 px */
    if (!mobil() && f.scrollHeight > f.clientHeight + 1) {
      var boeden = ['14px', '13px'];
      for (var b = 0; b < boeden.length; b++) {
        e.style.setProperty('--minpx', boeden[b]); heft(e);
        if (f.scrollHeight <= f.clientHeight + 1) break;
      }
    }
    /* Reicht es trotzdem nicht (kleines Fenster), scrollt nur die Seite selbst, mit weichem Rand als Hinweis */
    f.classList.toggle('mehr', f.scrollHeight > f.clientHeight + 1 && f.scrollTop + f.clientHeight < f.scrollHeight - 2);
  }

  /* ---------- Anzeige und Seitenwende ---------- */
  function zeige(dir, fokus) {
    stoppeTimer();
    var sp = baue(), neu = seiten(sp), klein = mobil();
    /* Passt Text plus Entscheidung nicht auf eine Seite, kommt erst der Text (Weiter), dann die Entscheidung. */
    if (sp.art === 'wahl' && !S.teil && messe(neu.r) > 1) { sp = baue('text'); neu = seiten(sp); }
    messe(neu.l); messe(neu.r);
    var timerNeu = neuTimer, altL = seiteL.firstElementChild, altR = seiteR.firstElementChild;
    balken.style.transform = 'scaleX(' + (sp.p / 100) + ')';
    balken.parentNode.setAttribute('aria-valuenow', String(Math.round(sp.p)));
    live.textContent = sp.titel;
    wurzel.setAttribute('data-spread', sp.id);
    function fertig() {
      beenden = null;
      if (neu.l) seiteL.replaceChildren(neu.l); else seiteL.replaceChildren();
      seiteR.replaceChildren(neu.r);
      seiteR.classList.remove('beschattet'); seiteL.classList.remove('beschattet');
      blatt.hidden = true; blatt.className = 'gb-blatt'; vorn.replaceChildren(); hinten.replaceChildren();
      block.classList.remove('laeuft');
      [neu.l, neu.r].forEach(function (x) { if (x) x.classList.remove('kommt', 'ein'); });
      if (fokus) { var t = neu.r.querySelector('.gb-titel'); if (t) t.focus({ preventScroll: true }); }
      if (timerNeu) starteTimer(timerNeu);
    }
    var ohne = !dir || (!altR && !altL);
    if (ohne) {
      seiteL.replaceChildren(); if (neu.l) seiteL.appendChild(neu.l); seiteR.replaceChildren(neu.r);
      passe(neu.l); passe(neu.r); fertig(); return;
    }
    if (mqLeise.matches || (klein && false)) {
      seiteL.replaceChildren(); if (neu.l) seiteL.appendChild(neu.l); seiteR.replaceChildren(neu.r);
      [neu.l, neu.r].forEach(function (x) { if (x) x.classList.add('ein'); });
      passe(neu.l); passe(neu.r);
      block.classList.add('laeuft'); var tz = setTimeout(fertig, 260); beenden = function () { clearTimeout(tz); fertig(); };
      return;
    }
    block.classList.add('laeuft');
    if (klein) {
      /* Eine Seite: die alte bleibt liegen und gleitet weg, die neue kommt seitlich herein */
      altR.classList.add(dir > 0 ? 'geht-v' : 'geht-z');
      neu.r.classList.add('kommt', dir > 0 ? 'von-r' : 'von-l');
      seiteR.appendChild(neu.r); passe(neu.r);
      var tm = setTimeout(fertig, 560); beenden = function () { clearTimeout(tm); fertig(); };
      return;
    }
    if (dir > 0) {
      seiteR.replaceChildren(neu.r); vorn.replaceChildren(altR); hinten.replaceChildren(neu.l);
      blatt.className = 'gb-blatt'; seiteR.classList.add('beschattet');
    } else {
      seiteL.replaceChildren(neu.l); vorn.replaceChildren(altL); hinten.replaceChildren(neu.r);
      blatt.className = 'gb-blatt rueck'; seiteL.classList.add('beschattet');
    }
    blatt.hidden = false; passe(neu.l); passe(neu.r);
    void blatt.offsetWidth;
    blatt.classList.add('los');
    var t = setTimeout(fertig, DAUER + 40); beenden = function () { clearTimeout(t); fertig(); };
  }

  /* ---------- Hinweis «So geht’s» ---------- */
  function hilfeGesehen() { try { return localStorage.getItem(HILFE_KEY) === '1'; } catch (e) { return true; } }
  function hilfeMerken() { try { localStorage.setItem(HILFE_KEY, '1'); } catch (e) { /* ohne Speicher */ } }
  var SCHRITTE = [
    { t: 'Du entscheidest', p: 'Zu jeder Entscheidung bekommst du zwei oder drei Möglichkeiten. Tippe eine an, oder drücke die Ziffer davor.',
      b: function () { return [h('span', { class: 'gb-mini an' }, [h('b', { text: '1' }), 'Ich sage es ihr.']), h('span', { class: 'gb-mini' }, [h('b', { text: '2' }), 'Ich schweige.'])]; } },
    { t: 'Dann blätterst du zum Stück', p: 'Danach siehst du die Stelle aus dem Stück mit Seitenzahl und liest, warum es dort so ausgeht. Erst dann geht es weiter.',
      b: function () { return [h('span', { class: 'gb-mini zit', text: '«Zitat aus dem Stück» (Hebbel, S. 35)' })]; } },
    { t: 'Zurück und Neu', p: 'Mit dem Pfeil unten links blätterst du zurück und probierst eine andere Entscheidung. «Neu beginnen» startet von vorn. Dein Stand bleibt auf diesem Gerät gespeichert.',
      b: function () { return [h('span', { class: 'gb-rund zeig', text: '‹' }), h('span', { class: 'gb-mini', text: 'Neu beginnen' })]; } }
  ];
  function walkthrough() {
    if (dialog) return;
    var i = 0, vorher = document.activeElement;
    var dunkel = h('div', { class: 'gb-dunkel' });
    var karte = h('div', { class: 'gb-so', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'gb-so-t', tabindex: '-1' });
    dunkel.appendChild(karte); buch.appendChild(dunkel); dialog = dunkel;
    function zu() { hilfeMerken(); dunkel.remove(); dialog = null; document.removeEventListener('keydown', taste, true); if (vorher && vorher.focus) vorher.focus({ preventScroll: true }); }
    function taste(e) {
      if (e.key === 'Escape') { e.preventDefault(); zu(); return; }
      if (e.key === 'Tab') {
        var fz = [].slice.call(karte.querySelectorAll('button')); if (!fz.length) return;
        var a = fz.indexOf(document.activeElement);
        if (e.shiftKey && a <= 0) { e.preventDefault(); fz[fz.length - 1].focus(); }
        else if (!e.shiftKey && (a === fz.length - 1 || a < 0)) { e.preventDefault(); fz[0].focus(); }
      }
    }
    function zeichne() {
      var st = SCHRITTE[i], letzter = i === SCHRITTE.length - 1;
      karte.replaceChildren(
        h('div', { class: 'gb-so-kopf' }, [h('p', { class: 'gb-ort', text: 'So geht’s · ' + (i + 1) + ' von 3' }),
          h('div', { class: 'gb-punkte', 'aria-hidden': 'true' }, SCHRITTE.map(function (_, j) { return h('i', { class: j === i ? 'an' : '' }); }))]),
        h('div', { class: 'gb-so-bild', 'aria-hidden': 'true' }, st.b()),
        h('h3', { id: 'gb-so-t', text: st.t }), h('p', { text: st.p }),
        h('div', { class: 'gb-zeile' }, [
          h('button', { class: 'gb-link', type: 'button', onclick: zu, text: 'Überspringen' }),
          h('button', { class: 'gb-knopf voll', type: 'button', onclick: function () { if (letzter) zu(); else { i++; zeichne(); karte.querySelector('.voll').focus(); } } }, [h('span', { text: letzter ? 'Los geht’s' : 'Weiter' })])
        ]));
    }
    document.addEventListener('keydown', taste, true);
    zeichne(); karte.querySelector('.voll').focus({ preventScroll: true });
  }

  /* ---------- Steuerung ---------- */
  btnSo.addEventListener('click', walkthrough);
  btnNeu.addEventListener('click', neuBeginnen);
  wurzel.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || dialog) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); zurueck(); }
    else if (e.key === 'ArrowRight') {
      var b = wurzel.querySelector('.gb-pg [data-pfeil]'); if (b) { e.preventDefault(); b.click(); }
    } else if (e.key >= '1' && e.key <= '9') {
      var o = wurzel.querySelector('.gb-pg .gb-opt[data-nr="' + e.key + '"]'); if (o) { e.preventDefault(); o.click(); }
    }
  });
  function neuAufbau() { if (beenden) beenden(); zeige(0, false); }
  if (mqKlein.addEventListener) mqKlein.addEventListener('change', neuAufbau); else mqKlein.addListener(neuAufbau);
  var rz = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rz); rz = setTimeout(function () { if (!beenden) { passe(seiteL.firstElementChild); passe(seiteR.firstElementChild); } }, 160);
  });
  if (document.fonts && document.fonts.load) document.fonts.load('16px "Playwrite DE Grund"').then(function () { if (!beenden) { passe(seiteL.firstElementChild); passe(seiteR.firstElementChild); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!beenden) { passe(seiteL.firstElementChild); passe(seiteR.firstElementChild); } });
  if (!lade()) speichere();
  zeige(0, false);

  /* ---------- Scroll-Auftritt: das Buch geht beim Hineinscrollen auf ----------
     Sticky Bühne (CSS), ein rAF-Loop mit Glättung, drei Zustände: zu → oeffnend → offen. Reines Lesen von getBoundingClientRect,
     geschrieben werden nur zwei CSS-Variablen (--e Auftritt, --o Deckel). Rückwärts scrollen schliesst das Buch wieder. */
  var skipBtn = document.getElementById('gb-skip'), blaetter = [seiteL, seiteR];
  var ist = { e: 0, o: 0 }, ziel = { e: 0, o: 0 }, laeuft = false, zustand = '';
  function ss(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function setzeZustand(z) {
    if (z === zustand) return; zustand = z; wurzel.setAttribute('data-zustand', z);
    blaetter.forEach(function (b) { if (z === 'offen') b.removeAttribute('inert'); else b.setAttribute('inert', ''); });
    if (skipBtn) skipBtn.hidden = z === 'offen';
  }
  function anwenden() {
    wurzel.style.setProperty('--e', ist.e.toFixed(4));
    wurzel.style.setProperty('--o', ist.o.toFixed(4));
    wurzel.style.setProperty('--lp', ss(0.82, 1, ist.o).toFixed(4));
    setzeZustand(ist.o > 0.995 ? 'offen' : ist.o > 0.004 ? 'oeffnend' : 'zu');
  }
  function messen() {
    var r = wurzel.getBoundingClientRect(), vh = window.innerHeight, lauf = Math.max(1, r.height - vh);
    ziel.e = ss(0.12, 0.9, (vh - r.top) / vh);
    ziel.o = ss(0.04, 0.4, Math.max(0, -r.top) / lauf);
  }
  function schleife() {
    messen();
    ist.e += (ziel.e - ist.e) * 0.16; ist.o += (ziel.o - ist.o) * 0.13;
    if (Math.abs(ziel.e - ist.e) < 0.0008) ist.e = ziel.e;
    if (Math.abs(ziel.o - ist.o) < 0.0008) ist.o = ziel.o;
    anwenden();
    if (ist.e !== ziel.e || ist.o !== ziel.o) requestAnimationFrame(schleife); else laeuft = false;
  }
  function anstossen() { if (!laeuft) { laeuft = true; requestAnimationFrame(schleife); } }
  function ohneAnim() { return mqLeise.matches || !wurzel.classList.contains('anim'); }
  function auftrittStart() {
    if (mqLeise.matches) { wurzel.classList.remove('anim'); ist.e = ist.o = 1; anwenden(); return; }
    wurzel.classList.add('anim'); messen(); ist.e = ziel.e; ist.o = ziel.o; anwenden();
    window.addEventListener('scroll', anstossen, { passive: true }); window.addEventListener('resize', anstossen);
  }
  if (skipBtn) skipBtn.addEventListener('click', function () {
    var r = wurzel.getBoundingClientRect(), vh = window.innerHeight, lauf = Math.max(1, r.height - vh);
    window.scrollTo({ top: window.scrollY + r.top + lauf * 0.5, behavior: mqLeise.matches ? 'auto' : 'smooth' });
  });
  if (mqLeise.addEventListener) mqLeise.addEventListener('change', auftrittStart);
  auftrittStart();
})();
