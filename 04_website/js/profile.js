/* Tinder-Profile («Gefunden?»): scroll-gesteuerter Walkthrough nach dem Muster des Gerichtssaals.
   Die Brücke (.pf-bruecke, hoch) liefert nur die Scrollstrecke, die Bühne (.pf-buehne) klebt. Fortschritt pg (0 … 1) kommt aus der Lage der Brücke,
   ein Lerp führt ihn weich nach. Eine rAF-Schleife läuft nur, solange die Brücke im Bild ist. Aus pg leitet setze() deterministisch die Szene ab:
   Titel → Handy fährt herein → Sperrbild → Start → Deck → «bereit» (Bedienung). Die Daten stehen in profile-daten.js (Zitate geprüft: tools/profile-pruefen.mjs). */
(function () {
  'use strict';
  var D = window.PROFILE, sek = document.getElementById('profile');
  if (!D || !sek) return;
  var bruecke = sek.querySelector('.pf-bruecke'), buehne = sek.querySelector('.pf-buehne');
  if (!bruecke || !buehne) return;

  var SCRUB = 2.6, HOLD = 1.1;   // in Bildschirmhöhen; gleiche Werte wie --pf-scrub / --pf-hold im CSS
  var P = D.personen, N = P.length;
  var reduziert = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var schmal = matchMedia('(max-width: 899px)');
  var ruhig = reduziert || schmal.matches;   // ohne Scrub: das Handy steht fertig da
  var S = window.PROFILE_ZUSTAND = { pg: 0, ziel: 0, szene: '', ph: '', idx: 0, ja: [], nein: [], matches: [], modus: 'deck', sperre: false, bereit: false, hinweisGezeigt: false, imBild: false, sichtbar: false, aktiv: false };

  /* ───────── kleine Helfer ───────── */
  function el(tag, cls, txt, kids) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    (kids || []).forEach(function (k) { if (k) e.appendChild(k); });
    return e;
  }
  function html(cls, h, tag) { var e = el(tag || 'div', cls); e.innerHTML = h; return e; }
  function sat(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function glatt(x) { x = sat(x); return x * x * (3 - 2 * x); }
  function weich(x) { x = sat(x); return 1 - Math.pow(1 - x, 3); }
  function knopf(cls, txt, fn) { var b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', fn); return b; }

  /* Eigene Ikonen (Strich, currentColor) */
  var IK = {
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    schluessel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="12" r="3.8"/><path d="M11.3 12H21M17.5 12v3.6M14.4 12v2.4"/></svg>',
    auf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>',
    ab: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    ort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s6-5.6 6-10.5a6 6 0 1 0-12 0C6 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2"/></svg>',
    beruf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="7.5" width="17" height="12" rx="1.5"/><path d="M9 7.5V5.5h6v2M3.5 13h17"/></svg>',
    jahre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    flagge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 21V4M5.5 5h11.5l-2.4 4 2.4 4H5.5"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h10M18 8h2M4 16h2M10 16h10"/><circle cx="16" cy="8" r="2"/><circle cx="8" cy="16" r="2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H11l-4.5 3.5V17H5a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 5 5.5z"/></svg>',
    funk: '<svg viewBox="0 0 22 12" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3.4" height="4" rx=".8"/><rect x="5" y="5.4" width="3.4" height="6.6" rx=".8"/><rect x="10" y="2.8" width="3.4" height="9.2" rx=".8"/><rect x="15" y="0" width="3.4" height="12" rx=".8"/></svg>',
    akku: '<svg viewBox="0 0 30 13" fill="none" aria-hidden="true"><rect x=".6" y=".6" width="25" height="11.8" rx="3.4" stroke="currentColor" opacity=".5" stroke-width="1.2"/><rect x="2.4" y="2.4" width="19" height="8.2" rx="2" fill="currentColor"/><path d="M27.4 4.4v4.2" stroke="currentColor" opacity=".5" stroke-width="1.6" stroke-linecap="round"/></svg>',
    flammeW: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" class="pf-fw" d="M8.6 1.2C9.8 3.8 13.6 5.6 16.3 8.9c1.8 2.2 2.6 4.5 2.4 7.1-.3 3.7-3.1 6.8-6.7 6.8-3.8 0-6.8-3-6.8-6.8 0-2.5 1-4.4 2.3-6.2.1 1.1.5 1.9 1.3 2.4C8 8.3 7.9 4.6 8.6 1.2zM12.5 13.2c-.7 1-.9 2-.9 3.3-.6-.1-1-.4-1.3-1.1-.6.8-1 1.4-1 2.2 0 1.6 1.4 2.8 3 2.8s3-1.2 3-2.9c0-1.4-.8-2.6-2.8-4.3z"/></svg>',
    flammeG: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" class="pf-fl" d="M8.6 1.2C9.8 3.8 13.6 5.6 16.3 8.9c1.8 2.2 2.6 4.5 2.4 7.1-.3 3.7-3.1 6.8-6.7 6.8-3.8 0-6.8-3-6.8-6.8 0-2.5 1-4.4 2.3-6.2.1 1.1.5 1.9 1.3 2.4C8 8.3 7.9 4.6 8.6 1.2zM12.5 13.2c-.7 1-.9 2-.9 3.3-.6-.1-1-.4-1.3-1.1-.6.8-1 1.4-1 2.2 0 1.6 1.4 2.8 3 2.8s3-1.2 3-2.9c0-1.4-.8-2.6-2.8-4.3z"/></svg>',
    stern: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z"/></svg>',
    herz: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.2C5.4 16.3 2.6 12.9 2.6 9a5 5 0 0 1 9.4-2.4A5 5 0 0 1 21.4 9c0 3.900-2.800 7.300-9.400 12.200z"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-5.5 7.500-5.500s6.500 1.500 7.500 5.500"/></svg>',
    raster: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/></svg>'
  };

  /* ───────── Porträts: die Radierungen der Figuren, mit eigenen IDs (nie in versteckten Knoten doppelt benutzen) ───────── */
  var idZaehler = 0, defsDa = false;
  function defsEinsetzen() {
    if (defsDa) return; defsDa = true;
    var d = window.FIGUREN_GESICHT_DEFS;
    if (d) buehne.insertAdjacentHTML('afterbegin', d.replace(/fn-/g, 'pfd-'));
    buehne.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="pfd-fl" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fd267a"/><stop offset=".55" stop-color="#ff4b5c"/><stop offset="1" stop-color="#ff6036"/></linearGradient></defs></svg>');
  }
  function portraet(id) {
    var s = window.FIGUREN_GESICHT && window.FIGUREN_GESICHT(id);
    if (!s) return '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#e2cd9f" stroke="#2a1812" stroke-width="1.6"/><text x="100" y="124" text-anchor="middle" font-size="84" font-family="serif" fill="#2a1812">' + id.charAt(0).toUpperCase() + '</text></svg>';
    idZaehler++;
    return s.replace(/fn([ck])-([a-z]+)/g, function (m, t, n) { return 'pf' + t + '-' + n + '-' + idZaehler; }).replace(/fn-(h1|h2|bg)/g, 'pfd-$1');
  }

  /* ───────── Aufbau des Handys ───────── */
  var box = sek.querySelector('.pf-handy-box');
  var handy, schirm, lock, splash, app, deck, aktionen, ende, toast, hinweis, matchBox, profil, rolle, live;
  var kartenListe = [], naechste = 0, toastTimer = 0, profilFuer = null, profilCache = {}, letztePerson = null;

  function aufbauen() {
    defsEinsetzen();
    var zeit = new Date();
    var hhmm = ('0' + zeit.getHours()).slice(-2) + ':' + ('0' + zeit.getMinutes()).slice(-2);
    var datum = zeit.toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' });

    handy = el('div', 'pf-handy sofort'); handy.tabIndex = 0; handy.setAttribute('role', 'group');
    handy.setAttribute('aria-label', 'Handy mit der App Tinder. Pfeil links: Nein. Pfeil rechts: Ja. S: Super-Like. Pfeil hoch: Profil lesen.');
    handy.dataset.szene = 'lock';
    var koerper = el('div', 'pf-koerper');
    schirm = el('div', 'pf-bildschirm');

    // Sperrbildschirm
    lock = el('div', 'pf-lock');
    lock.appendChild(el('div', 'pf-datum', datum));
    lock.appendChild(el('div', 'pf-zeit', hhmm));
    var ben = el('div', 'pf-benachrichtigung');
    ben.appendChild(html('pf-sym', IK.flammeW));
    var bk = el('b', null, D.app.name); bk.appendChild(el('i', null, 'jetzt'));
    ben.appendChild(el('div', null, null, [bk, el('span', null, N + ' neue Profile in deiner Nähe. Alle wollen dich kennenlernen.')]));
    lock.appendChild(ben);
    lock.appendChild(el('div', 'pf-fuss-satz', 'Zum Öffnen tippen'));

    // Start
    splash = el('div', 'pf-splash');
    splash.appendChild(html('pf-gross', IK.flammeW));
    var wort = el('div', 'pf-wort'); wort.setAttribute('aria-hidden', 'true');
    D.app.name.toLowerCase().split('').forEach(function (c, i) { var s = el('span', null, c); s.style.setProperty('--k', i); wort.appendChild(s); });
    splash.appendChild(wort); splash.appendChild(el('div', 'pf-claim', D.app.claim));

    // App
    app = el('div', 'pf-app');
    var leiste = el('div', 'pf-leiste');
    var marke = el('div', 'pf-marke'); marke.appendChild(html(null, IK.flammeG, 'span')); marke.appendChild(el('span', null, D.app.name.toLowerCase()));
    var ik = el('div', 'pf-leiste-ik'); ik.setAttribute('aria-hidden', 'true'); ik.innerHTML = '<span>' + IK.filter + '</span>';
    leiste.appendChild(marke); leiste.appendChild(ik);
    deck = el('div', 'pf-deck');
    aktionen = el('div', 'pf-aktionen');
    aktionen.appendChild(aktion('nein', 'Nein', IK.x, function () { wisch(-1); }));
    aktionen.appendChild(aktion('super', 'Super-Like', IK.stern, function () { wisch(1, false, true); }));
    aktionen.appendChild(aktion('ja', 'Ja', IK.herz, function () { wisch(1); }));
    var tabs = el('div', 'pf-tabs'); tabs.setAttribute('aria-hidden', 'true');
    [['an', IK.flammeG.replace('pf-fl', 'pf-fl')], ['', IK.raster], ['punkt', IK.stern], ['', IK.chat], ['', IK.person]].forEach(function (t) { tabs.appendChild(html(t[0], t[1], 'span')); });
    tabs.firstChild.firstChild.firstChild.setAttribute('class', 'pf-fl');
    ende = el('div', 'pf-ende');
    toast = el('div', 'pf-toast'); toast.setAttribute('aria-hidden', 'true');
    hinweis = el('div', 'pf-hinweis', 'Wische oder nutze ← →');
    matchBox = el('div', 'pf-match');
    profil = el('div', 'pf-profil'); profil.setAttribute('aria-hidden', 'true');
    rolle = el('div', 'pf-rolle'); profil.appendChild(rolle);
    app.appendChild(leiste); app.appendChild(deck); app.appendChild(aktionen); app.appendChild(tabs); app.appendChild(ende); app.appendChild(hinweis); app.appendChild(toast);

    var status = el('div', 'pf-status'); status.setAttribute('aria-hidden', 'true');
    status.appendChild(el('span', null, hhmm));
    status.appendChild(html(null, '<span style="display:inline-flex;gap:7px;align-items:center">' + IK.funk + IK.akku + '</span>', 'span'));
    var balken = el('div', 'pf-balken'); balken.setAttribute('aria-hidden', 'true');
    var insel = el('div', 'pf-insel'); insel.setAttribute('aria-hidden', 'true');
    var glanz = el('div', 'pf-glanz'); glanz.setAttribute('aria-hidden', 'true');

    [lock, splash, app, matchBox, profil, status, insel, balken, glanz].forEach(function (k) { schirm.appendChild(k); });
    koerper.appendChild(schirm); handy.appendChild(koerper); box.appendChild(handy);
    live = el('div', 'pf-sr'); live.setAttribute('aria-live', 'polite'); box.appendChild(live);
    fuelleDeck(); deckStehtBereit();
  }
  function aktion(cls, txt, ikon, fn) {
    var b = el('button', 'pf-aktion ' + cls); b.type = 'button'; b.setAttribute('aria-label', txt);
    b.appendChild(html('pf-rund', ikon, 'span')); b.appendChild(el('span', null, txt)); b.addEventListener('click', fn); return b;
  }

  /* ───────── Karten ───────── */
  function karteBauen(i) {
    var p = P[i], k = el('div', 'pf-karte'); k.dataset.i = i;
    var foto = el('div', 'pf-foto'); foto.innerHTML = portraet(p.id); k.appendChild(foto);
    var bt = el('div', 'pf-bildtext');
    var h = el('h3', null, p.name); h.appendChild(el('small', null, p.alter)); bt.appendChild(h);
    bt.appendChild(html('pf-beruf', IK.beruf + '<span></span>')); bt.lastChild.lastChild.textContent = p.beruf; bt.appendChild(el('p', 'pf-zeile', p.kurz));
    var ch = el('div', 'pf-chips'); p.chips.forEach(function (c) { ch.appendChild(el('span', 'pf-chip', c)); }); bt.appendChild(ch);
    k.appendChild(bt); k.appendChild(html('pf-info', IK.auf));
    k.appendChild(el('div', 'pf-stempel ja', 'Ja')); k.appendChild(el('div', 'pf-stempel nein', 'Nein')); k.appendChild(el('div', 'pf-stempel super', 'Super'));
    k.appendChild(el('div', 'pf-finger'));
    k.setAttribute('aria-hidden', 'true');
    return k;
  }
  function fuelleDeck() {
    while (kartenListe.length < 3 && naechste < N) {
      var k = karteBauen(naechste); kartenListe.push({ i: naechste, el: k }); deck.insertBefore(k, deck.firstChild); naechste++;
    }
    kartenListe.forEach(function (c, pos) { c.el.dataset.pos = pos; c.el.style.zIndex = 10 - pos; c.el.setAttribute('aria-hidden', pos ? 'true' : 'false'); });
  }
  function obersteKarte() { return kartenListe[0] || null; }
  function deckStehtBereit() { var t = obersteKarte(); live.textContent = t ? 'Profil: ' + P[t.i].name + ', ' + P[t.i].beruf + '. ' + P[t.i].kurz : ''; }
  function deckNeu() {
    deck.textContent = ''; kartenListe = []; naechste = 0; S.idx = 0; S.ja = []; S.nein = []; S.matches = [];
    fuelleDeck(); deckStehtBereit(); ende.classList.remove('an'); aktionen.style.visibility = ''; ende.textContent = '';
  }
  /* Karten fahren gestaffelt ein, wenn die Szene «Deck» beginnt */
  function deckRein() {
    var k = kartenListe.slice();
    k.forEach(function (c) { c.el.classList.add('rein'); c.el.style.transition = 'none'; });
    void deck.offsetWidth;
    k.forEach(function (c, pos) { c.el.style.transition = ''; setTimeout(function () { c.el.classList.remove('rein'); }, 260 + (2 - pos) * 130); });
  }

  /* Wischen */
  function wisch(dir, vonProfil, superLike) {
    if (S.sperre || !S.bereit) return;
    if (S.modus === 'meldung') { meldungZu(); return; }
    if (S.modus === 'profil' && !vonProfil) { schliesseProfil(); setTimeout(function () { wisch(dir, true, superLike); }, 260); return; }
    var t = obersteKarte(); if (!t) return;
    S.sperre = true; hinweisAus();
    var k = t.el, st = k.style;
    k.classList.remove('zieht'); k.classList.add('weg');
    var an = k.querySelector(superLike ? '.pf-stempel.super' : dir > 0 ? '.pf-stempel.ja' : '.pf-stempel.nein'); if (an) an.style.opacity = 1;
    st.transform = superLike ? 'translate(0,-640px) scale(.9)' : 'translate(' + (dir * 560) + 'px,' + (-30) + 'px) rotate(' + (dir * 26) + 'deg)'; st.opacity = 0;
    var p = P[t.i];
    setTimeout(function () {
      if (k.parentNode) k.parentNode.removeChild(k);
      kartenListe.shift(); S.idx++; fuelleDeck(); deckStehtBereit(); S.sperre = false;
      reagiere(p, dir, superLike);
    }, ruhig && reduziert ? 30 : 380);
  }
  function reagiere(p, dir, superLike) {
    letztePerson = p;
    if (dir > 0) { S.ja.push(p.id); if (p.ja.match) { S.matches.push(p.id); zeigeMatch(p); return; } toastZeigen(superLike ? 'Super-Like · kein Match' : p.ja.titel, p.ja.text.replace(/^(Kein Match)\.\s*/, '')); }
    else { S.nein.push(p.id); toastZeigen('Weggewischt', p.nein.replace(/^Weggewischt\.\s*/, '')); }
    pruefeEnde();
  }
  function toastZeigen(titel, text) {
    toast.textContent = ''; toast.appendChild(el('b', null, titel)); toast.appendChild(el('p', null, text));
    toast.classList.add('an'); live.textContent = titel + '. ' + text;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('an'); }, 4600);
  }
  function pruefeEnde() {
    if (S.idx < N) return;
    setTimeout(zeigeEnde, 520);
  }
  function zeigeEnde() {
    if (S.modus === 'meldung' || S.modus === 'profil') return;
    var e = D.ende; ende.textContent = '';
    ende.appendChild(el('h4', null, e.titel));
    var reihe = el('ul', 'pf-reihe'); reihe.setAttribute('aria-hidden', 'true');
    P.forEach(function (p) { var li = el('li', S.ja.indexOf(p.id) >= 0 ? 'j' : 'n'); li.innerHTML = portraet(p.id); reihe.appendChild(li); });
    ende.appendChild(reihe);
    ende.appendChild(el('div', 'pf-stand', N + ' Profile · ' + S.ja.length + ' Ja · ' + S.nein.length + ' Nein · ' + S.matches.length + ' Match' + (S.matches.length === 1 ? '' : 'es')));
    ende.appendChild(el('p', null, e.text));
    ende.appendChild(el('div', 'pf-deut', 'Deutung'));
    ende.appendChild(knopf('pf-btn dunkel', 'Nochmal wischen', function () { deckNeu(); deckRein(); }));
    ende.classList.add('an'); aktionen.style.visibility = 'hidden'; toast.classList.remove('an'); S.modus = 'ende';
    live.textContent = e.titel + '. ' + e.text;
  }

  /* Match: ironisch, nur wo es Sinn ergibt */
  function zeigeMatch(p) {
    S.modus = 'meldung'; matchBox.textContent = '';
    var paar = el('div', 'pf-paar');
    var a = el('div', 'pf-m a'); a.innerHTML = '<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="#fff4ea"/><g transform="translate(52 40) scale(4.2)"><path fill-rule="evenodd" class="pf-fl" d="M8.6 1.2C9.8 3.8 13.6 5.6 16.3 8.9c1.8 2.2 2.6 4.5 2.4 7.1-.3 3.7-3.1 6.8-6.7 6.8-3.8 0-6.8-3-6.8-6.8 0-2.5 1-4.4 2.3-6.2.1 1.1.5 1.9 1.3 2.4C8 8.3 7.9 4.6 8.6 1.2zM12.5 13.2c-.7 1-.9 2-.9 3.3-.6-.1-1-.4-1.3-1.1-.6.8-1 1.4-1 2.2 0 1.6 1.4 2.8 3 2.8s3-1.2 3-2.9c0-1.4-.8-2.6-2.8-4.3z"/></g></svg>';
    var b = el('div', 'pf-m b'); b.innerHTML = portraet(p.id);
    paar.appendChild(a); paar.appendChild(b);
    matchBox.appendChild(paar);
    matchBox.appendChild(el('h4', null, p.ja.titel + '!'));
    matchBox.appendChild(el('p', 'pf-mtext', p.name + ' und du. ' + p.ja.text));
    if (p.ja.z) { var q = el('div', 'pf-mz'); q.appendChild(document.createTextNode('«' + p.ja.z.z + '»')); q.appendChild(el('small', null, p.ja.z.wer + ' · S. ' + p.ja.z.s)); matchBox.appendChild(q); }
    matchBox.appendChild(el('div', 'pf-mdeut', 'Zugespitzt, nicht Hebbel'));
    matchBox.appendChild(knopf('pf-btn', 'Weiter wischen', function () { meldungZu(); }));
    matchBox.appendChild(knopf('pf-btn leise', 'Profil lesen', function () { meldungZu(true); oeffneProfil(p); }));
    void matchBox.offsetWidth; matchBox.classList.add('an'); handy.classList.add('meldung'); matchBox.setAttribute('aria-hidden', 'false');
    live.textContent = p.ja.titel + ' mit ' + p.name + '. ' + p.ja.text;
    var btn = matchBox.querySelector('.pf-btn'); if (btn && handy.contains(document.activeElement)) btn.focus({ preventScroll: true });
  }
  function meldungZu(ohneEnde) {
    matchBox.classList.remove('an'); matchBox.setAttribute('aria-hidden', 'true'); handy.classList.remove('meldung');
    if (S.modus === 'meldung') S.modus = 'deck';
    if (!ohneEnde) pruefeEnde();
  }

  /* ───────── Das ausführliche Profil ───────── */
  function profilBauen(p) {
    if (profilCache[p.id]) return profilCache[p.id];
    var w = el('div'), s = 0;
    var kopf = el('div', 'pf-pkopf'); kopf.innerHTML = portraet(p.id); w.appendChild(kopf);
    var in_ = el('div', 'pf-pinhalt'); function st(n) { n.style.setProperty('--s', s++); return n; }
    var h = el('h3', null, p.name); h.appendChild(el('small', null, p.alter)); in_.appendChild(st(h));
    var eck = el('div', 'pf-eck');
    [['beruf', p.beruf], ['ort', p.ort], ['jahre', 'Alter: ' + p.alter + ' (keine Zahl im Stück)']].forEach(function (z) { var c = html(null, IK[z[0]] + '<b></b>', 'span'); c.lastChild.textContent = z[1]; c.lastChild.style.fontWeight = 500; eck.appendChild(c); });
    in_.appendChild(st(eck));
    function block(label, kids, tag) {
      var b = el('section', 'pf-block'); var l = el('h4', null, label); if (tag) l.appendChild(el('em', null, tag)); b.appendChild(l);
      kids.forEach(function (k) { b.appendChild(k); }); return st(b);
    }
    function zit(o) { var d = el('div', 'pf-z'); d.appendChild(el('q', null, o.z)); d.appendChild(el('cite', null, o.wer + ' · S. ' + o.s)); return d; }
    function saetze(t) { return t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t]; }   // kurze Absätze: ein Satz je Zeile
    in_.appendChild(block('Über mich', saetze(p.bio).map(function (x) { return el('p', null, x.trim()); })));
    in_.appendChild(block('Sucht', [el('div', 'pf-sucht', p.sucht)]));
    var pb = el('section', 'pf-block'); pb.appendChild(el('h4', null, 'Prompts'));
    p.prompts.forEach(function (pr) {
      var c = el('div', 'pf-pr'); c.appendChild(el('div', 'pf-f', pr.f)); c.appendChild(el('div', 'pf-a', pr.a)); if (pr.z) c.appendChild(zit(pr.z)); pb.appendChild(c);
    });
    in_.appendChild(st(pb));
    var ul = el('ul', 'pf-flaggen'); p.flaggen.forEach(function (f) { ul.appendChild(html(null, IK.flagge + '<span></span>', 'li')); ul.lastChild.lastChild.textContent = f; });
    in_.appendChild(block('Rote Flaggen', [ul], 'Deutung'));
    var iu = el('ul', 'pf-inter'); p.interessen.forEach(function (x) { iu.appendChild(el('li', null, x)); });
    in_.appendChild(block('Interessen', [iu]));
    var aus = el('div', 'pf-aus'); aus.appendChild(zit(p.aus));
    in_.appendChild(block(p.aus.u || 'Aus dem Stück', [aus], 'Zitat'));
    in_.appendChild(block('Was dahintersteckt', [el('div', 'pf-deutbox', p.deutung)], 'Deutung'));
    in_.appendChild(st(el('p', 'pf-quelle', 'Das Profil ist frei erfunden und zugespitzt. Zitate stehen wörtlich im Drama (Reclam UB 3173), alles mit «Deutung» ist unsere Interpretation.')));
    w.appendChild(in_);
    profilCache[p.id] = w; return w;
  }
  function oeffneProfil(p) {
    if (S.modus !== 'deck' && S.modus !== 'ende') return;
    var vorher = S.modus; S.modus = 'profil'; profilFuer = p; hinweisAus();
    rolle.textContent = ''; rolle.appendChild(profilBauen(p)); rolle.scrollTop = 0; kopfFolgt();
    if (!profil.querySelector('.pf-zu')) {
      var z = knopf('pf-zu', '', schliesseProfil); z.setAttribute('aria-label', 'Profil schliessen'); z.innerHTML = IK.ab; profil.appendChild(z);
      var pl = el('div', 'pf-pleiste'); pl.appendChild(aktion('nein', 'Nein', IK.x, function () { wisch(-1, false); })); pl.appendChild(aktion('super', 'Super-Like', IK.stern, function () { wisch(1, false, true); })); pl.appendChild(aktion('ja', 'Ja', IK.herz, function () { wisch(1, false); })); profil.appendChild(pl);
    }
    var pl2 = profil.querySelector('.pf-pleiste'); pl2.style.visibility = (obersteKarte() && obersteKarte().i === P.indexOf(p)) ? '' : 'hidden';
    profil.setAttribute('aria-hidden', 'false'); profil.dataset.vorher = vorher;
    void profil.offsetWidth; profil.classList.add('an');
    live.textContent = 'Profil von ' + p.name + ' geöffnet. Pfeil nach unten oder Escape schliesst es.';
    var zb = profil.querySelector('.pf-zu'); if (zb && handy.contains(document.activeElement)) zb.focus({ preventScroll: true });
  }
  function schliesseProfil() {
    if (S.modus !== 'profil') return;
    S.modus = profil.dataset.vorher === 'ende' ? 'ende' : 'deck'; profil.classList.remove('an'); profil.setAttribute('aria-hidden', 'true');
    live.textContent = 'Profil geschlossen.'; if (handy.contains(document.activeElement)) handy.focus({ preventScroll: true });
    if (S.idx >= N && S.modus === 'deck') zeigeEnde();
  }
  var kopfWartet = false;
  function kopfFolgt() {
    var k = rolle.querySelector('.pf-pkopf svg'); if (!k) return;
    var y = rolle.scrollTop;
    k.style.transform = 'translateY(' + (y * 0.5).toFixed(1) + 'px) scale(' + (1 - Math.min(y, 330) / 330 * 0.1).toFixed(3) + ')';
  }

  /* ───────── Bedienung: Maus/Finger ziehen, Tasten ───────── */
  function bedienungAnschliessen() {
    rolle.addEventListener('scroll', function () { if (!kopfWartet) { kopfWartet = true; requestAnimationFrame(function () { kopfWartet = false; kopfFolgt(); }); } }, { passive: true });
    var wheelAcc = 0, wheelT = 0;
    rolle.addEventListener('wheel', function (e) {   // am oberen Rand weiter nach oben rollen schliesst das Profil
      if (rolle.scrollTop > 0 || e.deltaY >= 0) { wheelAcc = 0; return; }
      var jetzt = performance.now(); if (jetzt - wheelT > 400) wheelAcc = 0; wheelT = jetzt; wheelAcc += e.deltaY;
      if (wheelAcc < -140) { wheelAcc = 0; schliesseProfil(); }
    }, { passive: true });

    var d = null, rafW = false;
    deck.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || !S.bereit || S.sperre || S.modus !== 'deck') return;
      var t = obersteKarte(); if (!t || !t.el.contains(e.target)) return;
      hinweisAus(); handy.focus({ preventScroll: true });
      d = { k: t, id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0, vx: 0, lx: e.clientX, lt: performance.now() };
      t.el.classList.add('zieht'); try { t.el.setPointerCapture(e.pointerId); } catch (x) {}
    });
    deck.addEventListener('pointermove', function (e) {
      if (!d || e.pointerId !== d.id) return;
      var s = skala(); d.dx = (e.clientX - d.x) / s; d.dy = (e.clientY - d.y) / s;
      var jetzt = performance.now(), dt = Math.max(1, jetzt - d.lt); d.vx = (e.clientX - d.lx) / s / dt; d.lx = e.clientX; d.lt = jetzt;
      if (!rafW) { rafW = true; requestAnimationFrame(zeichneZug); }
    });
    function zeichneZug() {
      rafW = false; if (!d) return;
      var dy = d.dy < 0 ? d.dy * 0.7 : d.dy * 0.35, st = d.k.el.style;
      st.transform = 'translate(' + d.dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) rotate(' + (d.dx * 0.055).toFixed(2) + 'deg)';
      var ja = d.k.el.querySelector('.pf-stempel.ja'), nein = d.k.el.querySelector('.pf-stempel.nein');
      ja.style.opacity = sat(d.dx / 100).toFixed(2); nein.style.opacity = sat(-d.dx / 100).toFixed(2);
    }
    function ende_(e) {
      if (!d || (e && e.pointerId !== d.id)) return;
      var z = d; d = null; var k = z.k.el, st = k.style;
      k.classList.remove('zieht'); try { k.releasePointerCapture(z.id); } catch (x) {}
      var tap = Math.abs(z.dx) < 6 && Math.abs(z.dy) < 6 && performance.now() - z.t < 400;
      var schnell = Math.abs(z.vx) > 0.55 && Math.abs(z.dx) > 36;
      var zuruck = function () { st.transform = ''; k.querySelector('.pf-stempel.ja').style.opacity = ''; k.querySelector('.pf-stempel.nein').style.opacity = ''; };
      if (e && e.type === 'pointercancel') return zuruck();
      if (z.dx > 105 || (schnell && z.dx > 0)) return wisch(1);
      if (z.dx < -105 || (schnell && z.dx < 0)) return wisch(-1);
      if (tap || (z.dy < -64 && Math.abs(z.dy) > Math.abs(z.dx))) { zuruck(); oeffneProfil(P[z.k.i]); return; }
      zuruck();
    }
    deck.addEventListener('pointerup', ende_); deck.addEventListener('pointercancel', ende_);

    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      var imHandy = handy.contains(document.activeElement);
      if (e.key === 'Escape') {
        if (S.modus === 'profil') { e.preventDefault(); schliesseProfil(); } else if (S.modus === 'meldung') { e.preventDefault(); meldungZu(); }
        return;
      }
      if (!S.bereit || !(S.imBild || imHandy)) return;
      var bt = t && t.closest && t.closest('button');
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        if (S.modus === 'ende') return;
        e.preventDefault(); wisch(e.key === 'ArrowRight' ? 1 : -1);
      } else if ((e.key === 's' || e.key === 'S') && S.modus !== 'ende' && S.modus !== 'meldung') {
        e.preventDefault(); wisch(1, false, true);
      } else if (e.key === 'ArrowUp' && imHandy && S.modus === 'deck') {
        e.preventDefault(); var o = obersteKarte(); if (o) oeffneProfil(P[o.i]);
      } else if (e.key === 'ArrowDown' && imHandy && S.modus === 'profil' && rolle.scrollTop <= 0) {
        e.preventDefault(); schliesseProfil();
      } else if ((e.key === 'Enter' || e.key === ' ') && t === handy && S.modus === 'deck') {
        e.preventDefault(); var o2 = obersteKarte(); if (o2) oeffneProfil(P[o2.i]);
      } else if (e.key === 'Enter' && S.modus === 'meldung' && !bt) { e.preventDefault(); meldungZu(); }
    });
  }

  /* Hinweis-Geste: einmal, beim ersten «bereit» */
  function hinweisZeigen() {
    if (S.hinweisGezeigt || reduziert) return; S.hinweisGezeigt = true;
    var t = obersteKarte(); if (!t) return;
    t.el.classList.add('hinweis'); hinweis.classList.add('an');
    S.hinweisT = setTimeout(hinweisAus, 3600);
  }
  function hinweisAus() {
    clearTimeout(S.hinweisT); hinweis.classList.remove('an');
    kartenListe.forEach(function (c) { c.el.classList.remove('hinweis'); });
  }

  /* ───────── Maße und Zustand ───────── */
  function skala() { return S.s || 1; }
  var vh = innerHeight, vw = innerWidth, scrubPx = 1, bridgeTop = 0;
  function masse() {
    vh = innerHeight; vw = innerWidth;
    if (ruhig) { S.s = Math.min(1, (vw - 28) / 372); }
    else S.s = Math.min(1, (vh * 0.86) / 764, (vw * 0.9) / 372);
  }
  function einmalMessen() {
    var r = bruecke.getBoundingClientRect(), T = Math.max(1, r.height - vh);
    scrubPx = T * (SCRUB / (SCRUB + HOLD)); bridgeTop = r.top + scrollY;
  }

  /* setze(): aus pg die Szene ableiten und zeichnen */
  var lastT = '', lastK = '', lastKo = -1, lastLi = -1;
  function setzeSzene(szene, sofort) {
    if (S.szene === szene) return;
    var alt = S.szene; S.szene = szene;
    if (sofort) { handy.classList.add('sofort'); }
    handy.dataset.szene = szene;
    if (sofort) { void handy.offsetWidth; requestAnimationFrame(function () { requestAnimationFrame(function () { handy.classList.remove('sofort'); }); }); }
    if (szene === 'deck' && alt !== 'deck' && !sofort) deckRein();
  }
  function zeichne(pg, sofort) {
    var a = glatt((pg - 0.06) / 0.44);   // Handy fährt herein
    var y = (1 - a) * vh * 0.56, rx = (1 - a) * 30, rz = (1 - a) * -6, sc = S.s * (0.64 + 0.36 * a);
    var tr = 'perspective(1900px) translate3d(0,' + y.toFixed(1) + 'px,0) rotateX(' + rx.toFixed(2) + 'deg) rotateZ(' + rz.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
    if (!ruhig) {   // im ruhigen Modus bleibt alles stehen: Titel sichtbar, Handy fertig skaliert
      if (tr !== lastT) { box.style.transform = tr; lastT = tr; }
      var k = sat((pg - 0.02) / 0.22);
      var ko = 'opacity:' + (1 - k).toFixed(3) + ';transform:translate3d(0,' + (-k * 70).toFixed(1) + 'px,0) scale(' + (1 - 0.05 * k).toFixed(3) + ');visibility:' + (k >= 1 ? 'hidden' : 'visible');
      if (ko !== lastK) { kopf.style.cssText = ko; lastK = ko; }
      var li = a.toFixed(3); if (li !== lastLi) { licht.style.opacity = li; lastLi = li; }
    }
    var szene = pg < 0.6 ? 'lock' : pg < 0.8 ? 'splash' : 'deck';
    setzeSzene(szene, sofort);
    handy.classList.toggle('nachricht', pg >= 0.5);
    var ph = pg < 0.2 ? 'kopf' : pg < 0.97 ? 'rein' : 'bereit';
    if (ph !== S.ph) {
      S.ph = ph; sek.dataset.ph = ph;
      var bereit = ph === 'bereit';
      if (bereit !== S.bereit) {
        S.bereit = bereit;
        if (bereit) { hinweisZeigen(); } else { hinweisAus(); if (S.modus === 'profil') schliesseProfil(); if (S.modus === 'meldung') meldungZu(true); }
      }
    }
    var satz = pg < 0.24 ? -1 : pg < 0.5 ? 0 : pg < 0.8 ? 1 : 2;
    saetze.forEach(function (n, i) { n.classList.toggle('an', i === satz); });
    if (pg < 0.03 && (S.idx > 0 || S.ja.length) ) { deckNeu(); }
  }

  /* ───────── Schleife ───────── */
  var raf = 0, zuletzt = 0;
  function bild(jetzt) {
    raf = 0; if (!S.sichtbar || ruhig) return;
    var dt = Math.min(0.05, (jetzt - zuletzt) / 1000 || 0.016); zuletzt = jetzt;
    var r = bruecke.getBoundingClientRect();
    S.ziel = sat(-r.top / scrubPx);
    var diff = S.ziel - S.pg;
    S.pg = Math.abs(diff) < 0.0004 ? S.ziel : S.pg + diff * (1 - Math.exp(-dt * 11));
    zeichne(S.pg, false);
    var akt = r.top < vh * 0.35 && r.bottom > vh * 0.65;
    if (akt !== S.aktiv) { S.aktiv = akt; sek.classList.toggle('pf-aktiv', akt); }
    var zeigeNochmal = S.pg > 0.04; if (zeigeNochmal === nochmal.hidden) nochmal.hidden = !zeigeNochmal;
    raf = requestAnimationFrame(bild);
  }
  function starteBild() { if (!raf && !ruhig) { zuletzt = performance.now(); raf = requestAnimationFrame(bild); } }

  /* ───────── Überspringen / Zurück zum Anfang: eigener, abbrechbarer Scroll ───────── */
  var flug = 0;
  function scrollNach(ziel, ms) {
    cancelAnimationFrame(flug);
    ziel = Math.max(0, Math.round(ziel));
    if (reduziert || Math.abs(ziel - scrollY) < 2) { scrollTo({ top: ziel, left: 0, behavior: 'instant' }); return; }
    var von = scrollY, t0 = performance.now(), dauer = ms || Math.min(1500, Math.max(650, Math.abs(ziel - von) * 0.45));
    function ab() { cancelAnimationFrame(flug); removeEventListener('wheel', ab); removeEventListener('touchstart', ab); removeEventListener('keydown', ab); removeEventListener('pointerdown', ab); }
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (n) { addEventListener(n, ab, { passive: true, once: true }); });
    (function schritt(jetzt) {
      var u = sat((jetzt - t0) / dauer), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      scrollTo({ top: von + (ziel - von) * e, left: 0, behavior: 'instant' });
      if (u < 1) flug = requestAnimationFrame(schritt); else ab();
    })(t0);
  }
  function ueberspringen() {
    einmalMessen();
    if (S.pg < 0.95) scrollNach(bridgeTop + scrubPx + 6);   // Fahrt überspringen: das Handy steht bereit
    else scrollNach(bridgeTop + bruecke.offsetHeight);       // Abschnitt verlassen: weiter im Seitenfluss
  }
  function zumAnfang() {
    einmalMessen();
    if (S.modus === 'profil') schliesseProfil();
    scrollNach(bridgeTop, 1100);
  }

  /* ───────── Start ───────── */
  var kopf = sek.querySelector('.pf-kopf'), licht = sek.querySelector('.pf-licht'), saetze = [].slice.call(sek.querySelectorAll('.pf-links .pf-satz'));
  var skipBtn = sek.querySelector('.pf-skip'), nochmal = sek.querySelector('.pf-nochmal');
  aufbauen(); bedienungAnschliessen();
  skipBtn.addEventListener('click', ueberspringen); nochmal.addEventListener('click', zumAnfang);

  var gesehen = false;
  function modus() {
    ruhig = reduziert || schmal.matches || gesehen;
    sek.classList.toggle('pf-ruhig', ruhig); masse();
    if (ruhig) {
      cancelAnimationFrame(raf); raf = 0; box.style.transform = 'scale(' + S.s.toFixed(4) + ')'; box.style.transformOrigin = '50% 0';
      box.style.marginBottom = (-(1 - S.s) * 764).toFixed(1) + 'px'; kopf.style.cssText = ''; licht.style.opacity = '';
      lastT = ''; lastK = ''; S.pg = 1; S.ph = ''; zeichne(1, true); S.bereit = true; sek.dataset.ph = 'bereit';
    } else {
      box.style.transformOrigin = ''; box.style.marginBottom = ''; lastT = ''; lastK = '';
      einmalMessen(); var r = bruecke.getBoundingClientRect(); S.pg = S.ziel = sat(-r.top / scrubPx); S.ph = ''; S.bereit = false;
      zeichne(S.pg, true); if (S.sichtbar) starteBild();
    }
  }
  schmal.addEventListener('change', modus);
  if (window.Einmal) Einmal.registriere(bruecke, function () { gesehen = true; modus(); });
  var rzT = 0; addEventListener('resize', function () { clearTimeout(rzT); rzT = setTimeout(function () { masse(); einmalMessen(); lastT = ''; if (ruhig) modus(); else zeichne(S.pg, true); }, 120); });
  var ioB = new IntersectionObserver(function (es) { S.sichtbar = es[es.length - 1].isIntersecting; if (S.sichtbar) { einmalMessen(); starteBild(); } }, { rootMargin: '40% 0px' }); ioB.observe(bruecke);
  var ioH = new IntersectionObserver(function (es) { S.imBild = es[es.length - 1].isIntersecting; }, { threshold: 0.5 }); ioH.observe(box);
  addEventListener('load', function () { einmalMessen(); });
  modus();
  sek.classList.add('pf-bereit');
})();
