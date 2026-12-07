/* Kleine Engine für «Du bist Klara». Kein Framework. Fortschritt in localStorage (geschichte-v1). */
(function () {
  'use strict';
  var G = window.GESCHICHTE, K = G.knoten, KEY = 'geschichte-v1';
  var buehne = document.getElementById('buehne');
  var balken = document.getElementById('fortschritt');
  var btnZurueck = document.getElementById('zurueck');
  var btnNeu = document.getElementById('neu');
  var Z = window.SZENEN || { hat: function () { return false; } };
  var AKT = { kleid: ['Akt I', 'Der Sonntag in der Stube'], sonne: ['Akt II', 'Die Woche danach'], leonhard2: ['Akt III', 'Die Nacht'] };
  var HILFE_KEY = 'geschichte-so-v1';
  var leise = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer = null;
  var S;

  /* ---------- Zustand ---------- */
  function frisch() { return { k: G.start, flags: {}, wahl: [], reveal: null, nachricht: '', stack: [], schritte: 0, ohneZeit: false }; }
  function lade() {
    try { var r = JSON.parse(localStorage.getItem(KEY) || 'null'); if (r && K[r.k] && Array.isArray(r.stack)) return r; } catch (e) { /* privat/geblockt */ }
    return null;
  }
  function speichere() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ohne Speicher weiterlesen */ } }
  function momentaufnahme() { var c = JSON.parse(JSON.stringify(S)); c.stack = []; return c; }
  var gespeichert = lade();
  S = frisch();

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
  function fundstelle(f, kopf) {
    return h('aside', { class: 'fund' }, [
      kopf ? h('p', { class: 'fund-kopf', text: kopf }) : null
    ].concat(f.z.map(function (z) {
      return h('figure', { class: 'zitat' }, [
        h('span', { class: 'seite', 'aria-label': 'Seite ' + z.s, text: 'S. ' + z.s }),
        h('blockquote', {}, [h('p', { text: '«' + z.z + '»' })]),
        h('figcaption', { text: z.wer + ' (Hebbel, S. ' + z.s + ')' })
      ]);
    })).concat([
      h('div', { class: 'warum' }, [h('p', { class: 'warum-kopf', text: 'Warum das so kommt' }), h('p', { text: f.warum })])
    ]));
  }
  function svgBox(html, klasse) { var d = document.createElement('div'); d.innerHTML = html; var n = d.firstChild; if (n && klasse) n.setAttribute('class', klasse); return n; }
  function panelFuer(id) {
    var szene = K[id] && K[id].szene || id;
    return Z.hat(szene) ? h('figure', { class: 'comic' }, [svgBox(Z.svg(szene))]) : null;
  }
  function aktKarte(id) {
    var a = AKT[id]; if (!a) return null;
    var k = h('div', { class: 'akt', 'aria-hidden': 'true' });
    k.innerHTML = Z.kerzeSvg();
    k.appendChild(h('p', { class: 'akt-nr', text: a[0] })); k.appendChild(h('p', { class: 'akt-zeile', text: a[1] }));
    return k;
  }
  function nachScroll(ziel) { try { ziel.scrollIntoView({ behavior: leise ? 'auto' : 'smooth', block: 'start' }); } catch (e) { /* alt */ } }

  /* ---------- Übergänge ---------- */
  function schiebe() { S.stack.push(JSON.stringify(momentaufnahme())); if (S.stack.length > 60) S.stack.shift(); }
  function gehe(ziel) { S.k = ziel; S.reveal = null; S.nachricht = ''; S.schritte++; }
  function waehle(node, opt, abgelaufen) {
    stoppeTimer(); schiebe();
    S.wahl.push({ k: S.k, o: opt.id });
    S.reveal = opt.id;
    S.nachricht = abgelaufen ? 'Du hast nicht geantwortet. Dein Schweigen gilt als Antwort.' : '';
    speichere(); zeige('reveal');
  }
  function weiter() {
    var node = K[S.k]; schiebe();
    if (S.reveal) { var o = node.optionen.filter(function (x) { return x.id === S.reveal; })[0]; if (o.flag) S.flags[o.flag] = true; gehe(o.ziel); }
    else gehe(node.weiter);
    speichere(); zeige('neu');
  }
  function zurueck() {
    if (!S.stack.length) return; stoppeTimer();
    var vorher = JSON.parse(S.stack.pop()); vorher.stack = S.stack; S = vorher;
    speichere(); zeige('neu');
  }
  var neuBestaetigen = 0;
  function neuBeginnen() {
    if (!neuBestaetigen) { neuBestaetigen = 1; btnNeu.textContent = 'Wirklich neu beginnen?'; setTimeout(function () { neuBestaetigen = 0; btnNeu.textContent = 'Neu beginnen'; }, 4000); return; }
    neuBestaetigen = 0; btnNeu.textContent = 'Neu beginnen'; stoppeTimer(); S = frisch(); gespeichert = null; speichere(); zeige('neu');
  }

  /* ---------- Zeitdruck ---------- */
  function stoppeTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function starteTimer(node, bar, zahl) {
    var rest = node.zeit * 1000, start = Date.now();
    timer = setInterval(function () {
      rest = node.zeit * 1000 - (Date.now() - start);
      var sek = Math.max(0, Math.ceil(rest / 1000));
      zahl.textContent = 'noch ' + sek + ' s';
      if (!leise) bar.style.transform = 'scaleX(' + Math.max(0, rest / (node.zeit * 1000)) + ')';
      if (rest <= 0) { stoppeTimer(); var o = node.optionen.filter(function (x) { return x.id === node.zeitOption; })[0]; waehle(node, o, true); }
    }, 200);
  }

  /* ---------- Anzeige ---------- */
  function zeige(modus) {
    stoppeTimer();
    var node = K[S.k];
    document.body.setAttribute('data-ton', node.ton || 'tag');
    btnZurueck.disabled = !S.stack.length || S.k === G.start;
    var p = node.art === 'titel' ? 0 : node.art === 'aufloesung' ? 100 : Math.min(94, 100 * (1 - Math.exp(-S.schritte / 8)));
    balken.style.transform = 'scaleX(' + (p / 100) + ')';
    balken.parentNode.setAttribute('aria-valuenow', Math.round(p));
    var seite = h('section', { class: 'bild art-' + node.art + (modus === 'neu' ? ' neu' : ''), 'aria-labelledby': 'titel' });
    if (node.art === 'titel') baueTitel(seite);
    else if (node.art === 'aufloesung') baueAufloesung(seite);
    else baueKnoten(seite, node);
    if (node.art === 'titel' && modus === 'neu' && !hilfeGesehen()) setTimeout(function () { walkthrough(true); }, 500);
    buehne.replaceChildren(seite);
    if (modus === 'neu') {
      window.scrollTo(0, 0);
      var t = document.getElementById('titel'); if (t) t.focus({ preventScroll: true });
    } else {
      var r = document.getElementById('reveal'); if (r) { nachScroll(r); r.focus({ preventScroll: true }); }
    }
  }

  function kopfzeile(seite, node) {
    seite.appendChild(h('p', { class: 'ort', text: node.ort }));
    if (node.abweichung) seite.appendChild(h('p', { class: 'abweichung', text: 'Hier weicht die Geschichte vom Stück ab' }));
    seite.appendChild(h('h1', { id: 'titel', tabindex: '-1', text: node.titel }));
  }

  function baueKnoten(seite, node) {
    var ak = aktKarte(S.k); if (ak) seite.appendChild(ak);
    kopfzeile(seite, node);
    var pn = panelFuer(S.k); if (pn) seite.appendChild(pn);
    var text = h('div', { class: 'text' });
    absaetze(node).forEach(function (t, i) {
      text.appendChild(h('p', { class: node.art === 'wenn' && i === 0 ? 'wenn-satz' : '', text: t }));
    });
    seite.appendChild(text);
    if (node.brief) seite.appendChild(h('figure', { class: 'brief' }, [h('p', { text: node.brief.z }), h('figcaption', { text: 'Der Brief, wie ihn das Stück zeigt (Hebbel, S. ' + node.brief.s + ')' })]));
    if (node.briefEigen) seite.appendChild(h('div', { class: 'brief eigen' }, node.briefEigen.map(function (t) { return h('p', { text: t }); })));
    if (node.optionen) baueWahl(seite, node);
    else {
      if (node.fund) seite.appendChild(fundstelle(node.fund, 'Aus dem Stück'));
      if (node.hilfe) seite.appendChild(hilfe());
      seite.appendChild(h('div', { class: 'aktion' }, [h('button', { class: 'weiter', type: 'button', onclick: weiter, text: node.weiterLabel || 'Weiter' })]));
    }
  }

  function baueWahl(seite, node) {
    var offen = !S.reveal;
    seite.appendChild(h('p', { class: 'frage', text: node.frage }));
    var liste = h('div', { class: 'optionen', role: 'group', 'aria-label': 'Deine Möglichkeiten' });
    node.optionen.forEach(function (o, i) {
      var gewaehlt = S.reveal === o.id;
      var b = h('button', {
        type: 'button', class: 'option' + (gewaehlt ? ' gewaehlt' : '') + (!offen && !gewaehlt ? ' blass' : ''),
        'aria-pressed': offen ? false : String(gewaehlt), disabled: offen ? false : true,
        onclick: function () { waehle(node, o); }
      }, [h('span', { class: 'ziffer', 'aria-hidden': 'true', text: String(i + 1) }), h('span', { class: 'label', text: o.label })]);
      liste.appendChild(b);
    });
    seite.appendChild(liste);
    if (offen) seite.appendChild(h('p', { class: 'tasten' }, ['Tastatur: Ziffer ', h('kbd', { text: '1' }), node.optionen.length > 2 ? ' bis ' : ' oder ', h('kbd', { text: String(node.optionen.length) }), ' drücken.']));

    if (offen && node.zeit && !leise && !S.ohneZeit) {
      var bar = h('span', { class: 'zeit-bar' }), zahl = h('span', { class: 'zeit-zahl', 'aria-hidden': 'true', text: 'noch ' + node.zeit + ' s' });
      seite.appendChild(h('div', { class: 'zeit' }, [
        h('div', { class: 'zeit-spur', 'aria-hidden': 'true' }, [bar]), zahl,
        h('button', { type: 'button', class: 'linkknopf', onclick: function () { S.ohneZeit = true; speichere(); zeige('neu'); }, text: 'Ohne Zeitdruck lesen' })
      ]));
      starteTimer(node, bar, zahl);
    } else if (offen && node.zeit) {
      seite.appendChild(h('p', { class: 'zeit-hinweis', text: 'Im Stück hat Klara keine Zeit zum Überlegen. Du hast sie.' }));
    }

    if (!offen) {
      var o = node.optionen.filter(function (x) { return x.id === S.reveal; })[0];
      var stueck = node.optionen.filter(function (x) { return x.id === node.stueck; })[0];
      var box = h('div', { class: 'reveal', id: 'reveal', tabindex: '-1' });
      if (S.nachricht) box.appendChild(h('p', { class: 'nachricht', text: S.nachricht }));
      if (o.folge) box.appendChild(h('p', { class: 'folge', text: o.folge }));
      box.appendChild(fundstelle(o.beleg, 'Aus dem Stück'));
      if (o.id !== stueck.id) box.appendChild(h('p', { class: 'stueck-satz' }, ['Im Stück entscheidet sich Klara anders: ', h('em', { text: stueck.label })]));
      box.appendChild(h('div', { class: 'aktion' }, [h('button', { class: 'weiter', type: 'button', onclick: weiter, text: 'Weiter' })]));
      seite.appendChild(box);
    }
  }

  function hilfe() {
    return h('aside', { class: 'hilfe', 'aria-label': 'Hilfe' }, [
      h('p', { text: 'Wenn dich diese Geschichte beschäftigt, oder wenn du selbst an einen Punkt kommst, an dem es nicht mehr weitergeht: Sprich mit jemandem. Die Dargebotene Hand ist Tag und Nacht erreichbar, anonym und kostenlos.' }),
      h('p', { class: 'hilfe-zeile' }, [h('a', { href: 'tel:143', text: 'Telefon 143' }), ' · ', h('a', { href: 'https://www.143.ch', rel: 'noopener', target: '_blank', text: 'www.143.ch' })])
    ]);
  }

  function baueTitel(seite) {
    seite.appendChild(h('p', { class: 'ort', text: 'Nach Friedrich Hebbel, «Maria Magdalena» (1844)' }));
    seite.appendChild(h('h1', { id: 'titel', tabindex: '-1', class: 'gross' }, ['Du bist ', h('span', { class: 'klara', text: 'Klara.' })]));
    seite.appendChild(h('div', { class: 'text' }, [
      h('p', { text: 'Du bist die Tochter eines Tischlers in einer mittleren Stadt. Etwas hat dich verändert, und niemand im Haus weiss davon. Du entscheidest, was du sagst, was du tust und was du lässt.' }),
      h('p', { text: 'Etwa zehn Minuten. Nach jeder Entscheidung zeigen wir dir die Stelle aus dem Stück und erklären, warum sie dort so ausgeht.' })
    ]));
    seite.appendChild(h('p', { class: 'hinweis', text: 'Hinweis: Die Geschichte erzählt vom Suizid einer jungen Frau, ohne Einzelheiten und ohne Wertung. Wenn dich das gerade belastet, lies sie lieber später.' }));
    var a = h('div', { class: 'aktion' });
    if (gespeichert && gespeichert.k !== G.start) a.appendChild(h('button', { class: 'weiter', type: 'button', onclick: function () { S = gespeichert; zeige('neu'); }, text: 'Weiterlesen' }));
    a.appendChild(h('button', { class: gespeichert && gespeichert.k !== G.start ? 'zweit' : 'weiter', type: 'button', onclick: function () { if (S.k !== G.start) S = frisch(); schiebe(); gehe(K[G.start].weiter); speichere(); zeige('neu'); }, text: 'Beginnen' }));
    seite.appendChild(a);
  }

  function pfadSzenen() {
    var ids = [], i, k;
    for (i = 0; i < S.stack.length; i++) { k = JSON.parse(S.stack[i]).k; if (K[k] && Z.hat(K[k].szene || k) && ids[ids.length - 1] !== (K[k].szene || k)) ids.push(K[k].szene || k); }
    return ids;
  }

  function baueAufloesung(seite) {
    var A = G.aufloesung;
    var endKnoten = null;
    for (var i = S.stack.length - 1; i >= 0 && !endKnoten; i--) { var k = JSON.parse(S.stack[i]).k; if (K[k] && K[k].art === 'ende') endKnoten = K[k]; }
    var aend = endKnoten ? A.enden[endKnoten.ende] : null;
    seite.appendChild(h('p', { class: 'ort', text: aend ? 'Dein Ausgang: ' + aend.titel : 'Auflösung' }));
    seite.appendChild(h('h1', { id: 'titel', tabindex: '-1', text: 'Was du entschieden hast' }));
    if (aend) seite.appendChild(h('p', { class: 'aufl-zeile', text: aend.zeile }));

    var wahlen = {}; S.wahl.forEach(function (w) { wahlen[w.k] = w.o; });
    var gleich = 0, tabelle = h('ol', { class: 'wege' });
    A.entscheidungen.forEach(function (id) {
      var n = K[id], o = wahlen[id];
      if (!o) return;
      var du = n.optionen.filter(function (x) { return x.id === o; })[0], st = n.optionen.filter(function (x) { return x.id === n.stueck; })[0];
      var same = du.id === st.id; if (same) gleich++;
      tabelle.appendChild(h('li', {}, [
        h('p', { class: 'weg-titel', text: n.titel }),
        h('p', { class: 'weg-du' }, [h('span', { class: 'marke', text: 'Du' }), ' ' + du.kurz]),
        h('p', { class: 'weg-stueck' }, [h('span', { class: 'marke', text: 'Stück' }), ' ' + (same ? 'Klara entscheidet genauso.' : st.kurz)])
      ]));
    });
    seite.appendChild(tabelle);

    var sz = pfadSzenen();
    if (sz.length) {
      seite.appendChild(h('h2', { text: 'Dein Weg als Comic-Streifen' }));
      seite.appendChild(h('ol', { class: 'streifen' }, sz.map(function (id) {
        return h('li', {}, [h('figure', {}, [h('div', { class: 'comic' }, [svgBox(Z.svg(id))]), h('figcaption', { text: Z.unter(id) })])]);
      })));
    }
    seite.appendChild(h('h2', { text: 'Was das Stück daraus macht' }));
    if (aend) seite.appendChild(h('p', { text: aend.deutung }));
    seite.appendChild(h('p', { text: A.stueck }));
    seite.appendChild(h('p', { class: 'gleich', text: 'Von ' + Object.keys(wahlen).length + ' Entscheidungen hast du ' + gleich + ' wie Hebbels Klara getroffen. Der Ausgang war in beiden Fällen derselbe: kein Ausweg.' }));

    seite.appendChild(h('h2', { text: 'These fürs Gespräch' }));
    seite.appendChild(h('p', { class: 'these', text: A.these }));

    seite.appendChild(h('h2', { text: 'Unser Kommentar' }));
    seite.appendChild(h('div', { class: 'kommentar', role: 'note' }, [
      h('p', { class: 'platzhalter', text: 'Hier schreibt die Gruppe ihren eigenen Kommentar zu dieser Wahlaufgabe.' }),
      h('ul', {}, A.fragen.map(function (f) { return h('li', { text: f }); }))
    ]));
    seite.appendChild(hilfe());
    seite.appendChild(h('div', { class: 'aktion' }, [
      h('button', { class: 'weiter', type: 'button', onclick: function () { stoppeTimer(); S = frisch(); gespeichert = null; speichere(); zeige('neu'); }, text: 'Noch einmal anders lesen' }),
      h('a', { class: 'zweit', href: 'index.html', text: 'Zur Webseite' })
    ]));
  }

  /* ---------- Walkthrough «So liest du das» ---------- */
  function hilfeGesehen() { try { return localStorage.getItem(HILFE_KEY) === '1'; } catch (e) { return true; } }
  function hilfeMerken() { try { localStorage.setItem(HILFE_KEY, '1'); } catch (e) { /* ohne Speicher */ } }
  var SCHRITTE = [
    { t: 'Du entscheidest', p: 'Zu jeder Entscheidung bekommst du zwei oder drei Möglichkeiten. Tippe eine an, oder drücke auf der Tastatur die Ziffer davor.',
      b: function () { return [h('span', { class: 'mini-opt an' }, [h('b', { text: '1' }), 'Ich sage es ihr.']), h('span', { class: 'mini-opt' }, [h('b', { text: '2' }), 'Ich schweige.'])]; } },
    { t: 'Dann liest du die Fundstelle', p: 'Danach zeigen wir dir die Stelle aus dem Stück, mit Seitenzahl, und erklären, warum es dort so ausgeht. Erst dann gehst du weiter.',
      b: function () { return [h('span', { class: 'mini-zit', text: '«Zitat aus dem Stück» (Hebbel, S. 35)' })]; } },
    { t: 'Zurück und Neu', p: 'Mit «Zurück» nimmst du eine Entscheidung zurück und probierst eine andere. «Neu beginnen» startet von vorn. Dein Stand bleibt auf diesem Gerät gespeichert.',
      b: function () { return [h('span', {}, [h('span', { class: 'mini-knopf', text: 'Zurück' }), h('span', { class: 'mini-knopf', text: 'Neu beginnen' })])]; } }
  ];
  var offenDialog = null;
  function walkthrough(erster) {
    if (offenDialog) return;
    var i = 0, vorher = document.activeElement;
    var dunkel = h('div', { class: 'so-dunkel' });
    var karte = h('div', { class: 'so', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'so-t', tabindex: '-1' });
    dunkel.appendChild(karte); document.body.appendChild(dunkel); offenDialog = dunkel;
    function zu() { hilfeMerken(); dunkel.remove(); offenDialog = null; document.removeEventListener('keydown', taste, true); if (vorher && vorher.focus && !erster) vorher.focus(); }
    function taste(e) {
      if (e.key === 'Escape') { zu(); return; }
      if (e.key >= '1' && e.key <= '9') { e.stopPropagation(); }
    }
    function zeichne() {
      var st = SCHRITTE[i], letzter = i === SCHRITTE.length - 1;
      karte.replaceChildren(
        h('div', { class: 'so-kopf' }, [h('p', { class: 'ort', style: 'margin:0', text: 'So liest du das · ' + (i + 1) + ' von 3' }),
          h('div', { class: 'so-punkte', 'aria-hidden': 'true' }, SCHRITTE.map(function (_, j) { return h('i', { class: j === i ? 'an' : '' }); }))]),
        h('div', { class: 'so-bild', 'aria-hidden': 'true' }, st.b()),
        h('h2', { id: 'so-t', text: st.t }), h('p', { text: st.p }),
        h('div', { class: 'so-fuss' }, [
          h('button', { class: 'linkknopf', type: 'button', onclick: zu, text: 'Überspringen' }),
          h('button', { class: 'weiter', type: 'button', onclick: function () { if (letzter) zu(); else { i++; zeichne(); karte.querySelector('.weiter').focus(); } }, text: letzter ? 'Los geht’s' : 'Weiter' })
        ]));
    }
    document.addEventListener('keydown', taste, true);
    zeichne(); karte.querySelector('.weiter').focus();
  }

  /* ---------- Steuerung ---------- */
  document.getElementById('so').addEventListener('click', function () { walkthrough(false); });
  btnZurueck.addEventListener('click', zurueck);
  btnNeu.addEventListener('click', neuBeginnen);
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (offenDialog) return;
    var node = K[S.k]; if (!node || !node.optionen || S.reveal) return;
    var i = parseInt(e.key, 10); if (i >= 1 && i <= node.optionen.length) { waehle(node, node.optionen[i - 1]); }
  });
  if (!gespeichert) speichere();
  zeige('neu');
})();
