/* Lesetagebuch: Zustand hängt nur vom Scrollstand ab. Ein rAF-Loop glättet, Knöpfe/Drag/Tasten setzen nur die Scrollposition. */
(function () {
  var D = window.PODCAST, sek = document.getElementById("podcast");
  if (!D || !sek) return;
  var N = D.eintraege.length, bruecke = sek.querySelector('.pc-bruecke'), karten = sek.querySelector('.pc-karten');
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  function zitate(t) {
    return esc(t).replace(/«([^»]+)»(\s*\(([^)]*)\))?/g, function (m, z, _k, b) {
      return '<q>«' + z + '»</q>' + (b ? ' <cite>(' + b + ')</cite>' : '');
    });
  }
  function absatz(t) {
    var teile = t.split(/\[\[([^|\]]+)\|([^\]]+)\]\]/), h = '';
    for (var i = 0; i < teile.length; i += 3) {
      h += zitate(teile[i]);
      if (i + 2 < teile.length) h += '<a href="' + teile[i + 1] + '">' + esc(teile[i + 2]) + '</a>';
    }
    return '<p>' + h + '</p>';
  }
  var nn = function (n) { return n < 10 ? '0' + n : '' + n; };
  // Motiv: gemalte Schallwellen um ein Mikrofon, Studiolicht von oben. Für alle Folgen gleich, nur die Balkenhöhen wechseln.
  function motiv(i) {
    var bal = '', h;
    for (var k = 0; k < 21; k++) { h = 10 + Math.abs(Math.sin((k + 1) * (1.3 + i * .37)) * 26) + Math.abs(Math.cos(k * .8 + i)) * 12; bal += '<rect class="pc-bal" style="--k:' + k + '" x="' + (14 + k * 11.2) + '" y="' + (150 - h / 2).toFixed(1) + '" width="5" height="' + h.toFixed(1) + '" rx="2.5"/>'; }
    var id = 'pc' + i;
    return '<svg class="pc-motiv" viewBox="0 0 250 300" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<radialGradient id="' + id + 'l" cx="50%" cy="0%" r="95%"><stop offset="0" stop-color="#f6e2b0" stop-opacity=".9"/><stop offset=".6" stop-color="#f1d9a0" stop-opacity=".18"/><stop offset="1" stop-color="#f1d9a0" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'k" x1="0" x2="1"><stop offset="0" stop-color="#3b2216"/><stop offset=".38" stop-color="#8a5a3a"/><stop offset=".62" stop-color="#6b4126"/><stop offset="1" stop-color="#2f1a10"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" x2="1"><stop offset="0" stop-color="#9c7436"/><stop offset=".45" stop-color="#e6c98a"/><stop offset="1" stop-color="#8a6428"/></linearGradient>' +
      '<clipPath id="' + id + 'c"><rect x="97" y="52" width="56" height="92" rx="28"/></clipPath>' +
      '</defs>' +
      '<path d="M125 0 L8 236 L242 236 Z" fill="url(#' + id + 'l)"/>' +
      '<g fill="none" stroke="#b89150" stroke-linecap="round" class="pc-wellen">' +
        '<path class="pc-ring r1" d="M50 66a96 96 0 0 0 0 108M200 66a96 96 0 0 1 0 108" stroke-width="3" stroke-opacity=".38"/>' +
        '<path class="pc-ring r2" d="M66 80a74 74 0 0 0 0 80M184 80a74 74 0 0 1 0 80" stroke-width="3" stroke-opacity=".55"/>' +
        '<path class="pc-ring r3" d="M80 94a52 52 0 0 0 0 52M170 94a52 52 0 0 1 0 52" stroke-width="3" stroke-opacity=".75"/>' +
      '</g>' +
      '<ellipse cx="125" cy="236" rx="58" ry="8" fill="#2a1812" opacity=".22"/>' +
      '<path d="M125 190v34M96 232h58" stroke="#4a2d1e" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M82 104v22a43 43 0 0 0 86 0v-22" fill="none" stroke="url(#' + id + 'g)" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="97" y="52" width="56" height="92" rx="28" fill="url(#' + id + 'k)"/>' +
      '<g clip-path="url(#' + id + 'c)" stroke="#f1d9a0" stroke-opacity=".28" stroke-width="1.2">' +
        '<path d="M97 70h56M97 84h56M97 98h56M97 112h56M97 126h56"/><path d="M111 52v92M125 52v92M139 52v92"/>' +
      '</g>' +
      '<rect x="97" y="96" width="56" height="7" fill="url(#' + id + 'g)"/>' +
      '<path d="M108 62a22 22 0 0 1 12-8" stroke="#fff4d8" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<g class="pc-bal-g" fill="#8a5a3a" fill-opacity=".85" transform="translate(0 112)">' + bal + '</g></svg>';
  }
  karten.innerHTML = D.eintraege.map(function (e, i) {
    return '<li class="pc-k" id="pc-k' + (i + 1) + '" data-i="' + i + '" aria-label="Folge ' + e.n + ': ' + esc(e.titel) + '"><div class="pc-papier">' +
      '<span class="pc-nr" aria-hidden="true">' + nn(e.n) + '</span>' +
      '<div class="pc-links">' + motiv(i) + '</div><div class="pc-rechts">' +
      '<p class="pc-eintrag">Folge ' + e.n + '</p>' +
      '<h3 class="pc-titel" aria-label="' + esc(e.titel) + '"><span class="pc-geist" aria-hidden="true">' + esc(e.titel) + '</span><span class="pc-tipp" aria-hidden="true">' + esc(e.titel) + '</span></h3>' +
      '<p class="pc-gelesen">' + esc(e.teil) + '</p><div class="pc-text">' + esc(e.text) + '</div>' +
      '<div class="pc-spieler" data-datei="' + e.datei + '" data-i="' + i + '"><p class="pc-folgt">Folge folgt</p></div></div></div></li>';
  }).join('');
  // Player: gebaut erst, wenn die Datei wirklich da ist. Sonst bleibt «Folge folgt».
  function zeit(t) { if (!isFinite(t)) return '0:00'; var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + (s < 10 ? '0' : '') + s; }
  [].forEach.call(karten.querySelectorAll('.pc-spieler'), function (box) {
    var datei = box.dataset.datei, a = new Audio(); a.preload = 'none';
    function bauen() {
      box.innerHTML = '<button type="button" class="pc-play" aria-label="Abspielen"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pc-p1" d="M8 5.5v13l11-6.5z"/><path class="pc-p2" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg></button>' +
        '<div class="pc-bahn"><input type="range" class="pc-fort" min="0" max="1000" value="0" aria-label="Fortschritt"><div class="pc-zeiten"><span class="pc-t0">0:00</span><span class="pc-t1">0:00</span></div></div>';
      var play = box.querySelector('.pc-play'), fort = box.querySelector('.pc-fort'), t0 = box.querySelector('.pc-t0'), t1 = box.querySelector('.pc-t1'), zieht = false;
      function farbe() { fort.style.setProperty('--f', (fort.value / 10) + '%'); }
      a.preload = 'metadata'; a.load();
      a.addEventListener('loadedmetadata', function () { t1.textContent = zeit(a.duration); });
      a.addEventListener('timeupdate', function () { if (!zieht && a.duration) { fort.value = a.currentTime / a.duration * 1000; farbe(); } t0.textContent = zeit(a.currentTime); });
      a.addEventListener('play', function () { box.classList.add('spielt'); play.setAttribute('aria-label', 'Pause'); });
      a.addEventListener('pause', function () { box.classList.remove('spielt'); play.setAttribute('aria-label', 'Abspielen'); });
      a.addEventListener('ended', function () { fort.value = 0; farbe(); });
      play.addEventListener('click', function () { if (a.paused) { [].forEach.call(document.querySelectorAll('audio'), function (x) { x.pause(); }); a.play(); } else a.pause(); });
      fort.addEventListener('input', function () { zieht = true; farbe(); if (a.duration) t0.textContent = zeit(fort.value / 1000 * a.duration); });
      fort.addEventListener('change', function () { zieht = false; if (a.duration) a.currentTime = fort.value / 1000 * a.duration; });
      a.controls = false; a.hidden = true; box.appendChild(a); a.setAttribute('aria-hidden', 'true'); farbe();
    }
    a.src = datei;
    fetch(datei, { method: 'HEAD' }).then(function (r) { if (r.ok && /audio|octet/.test(r.headers.get('content-type') || 'audio')) { box.classList.add('da'); bauen(); } }).catch(function () {});
  });
  var ks = [].slice.call(karten.children), tipp = ks.map(function (k) { return k.querySelector('.pc-tipp'); });
  var punkte = sek.querySelector('.pc-punkte'), stand = sek.querySelector('.pc-stand');
  punkte.innerHTML = D.eintraege.map(function (e, i) { return '<li><button type="button" data-i="' + i + '" aria-label="Folge ' + e.n + ': ' + esc(e.titel) + '"></button></li>'; }).join('');
  var pb = [].slice.call(punkte.querySelectorAll('button')), zurueck = sek.querySelector('.pc-zurueck'), vor = sek.querySelector('.pc-vor');

  var statisch = false, pos = 0, ziel = 0, aktiv = -1, laeuft = false, letzt = 0, sichtbar = false, tw = 0;
  var mq = matchMedia('(max-width: 999px)'), rm = !document.documentElement.classList.contains('js');
  function modus() {
    statisch = rm || mq.matches; sek.classList.toggle('pc-statisch', statisch);
    ks.forEach(function (k, i) { k.style.cssText = ''; tipp[i].textContent = D.eintraege[i].titel; });
    if (!statisch) { messen(); pos = ziel; zeichne(true); }
  }
  var top0 = 0, spanne = 1, gesehen = false;
  function messen() { var r = bruecke.getBoundingClientRect(); top0 = r.top + scrollY; spanne = Math.max(1, bruecke.offsetHeight - innerHeight); }
  // Kleine Haftung an ganzen Zahlen: Karten verweilen, ohne dass Scrollen blockiert.
  function haften(x) { var i = Math.floor(x), t = x - i, s = t * t * (3 - 2 * t); return i + t * .45 + s * .55; }
  function leseZiel() { if (gesehen) return; var t = Math.min(1, Math.max(0, (scrollY - top0) / spanne)); ziel = haften(t * (N - 1)); ziel = Math.min(N - 1, Math.max(0, ziel)); }
  function schreibe(i) {
    cancelAnimationFrame(tw); var voll = D.eintraege[i].titel, el = tipp[i], k = ks[i], t0 = performance.now();
    k.classList.add('pc-schreibt');
    (function s(now) { var n = Math.min(voll.length, Math.floor((now - t0) / 24)); el.textContent = voll.slice(0, n); if (n < voll.length && aktiv === i) tw = requestAnimationFrame(s); else { el.textContent = voll; k.classList.remove('pc-schreibt'); } })(t0);
  }
  function zeichne(hart) {
    var W = karten.clientWidth, kw = Math.min(innerWidth * .7, 940);
    for (var i = 0; i < N; i++) {
      var d = i - pos, a = Math.abs(d), v = d < 0 ? -1 : 1, k = ks[i];
      var x = v * kw * (.58 * Math.min(a, 1) + .1 * Math.min(Math.max(a - 1, 0), 2));
      var sc = 1 - .1 * Math.min(a, 2), ry = -d * 9, rz = d * 1.8, y = Math.min(a, 2) * 10;
      var op = a > 2.6 ? 0 : a > 1.6 ? (2.6 - a) : 1;
      k.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + (-a * 90).toFixed(1) + 'px) rotateY(' + Math.max(-20, Math.min(20, ry)).toFixed(2) + 'deg) rotateZ(' + rz.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      k.style.opacity = op.toFixed(3); k.style.zIndex = 100 - Math.round(a * 10);
      k.style.visibility = op <= 0 ? 'hidden' : 'visible'; k.style.pointerEvents = a < .5 ? 'auto' : (a < 1.6 ? 'auto' : 'none');
      k.firstChild.style.setProperty('--dim', Math.min(.34, a * .26).toFixed(3));
      k.querySelector('.pc-nr').style.setProperty('--par', (-d * 36).toFixed(1) + 'px');
      k.setAttribute('aria-hidden', a > .6 ? 'true' : 'false'); k.inert = a > .6;
    }
    var n = Math.round(pos);
    if (n !== aktiv) {
      aktiv = n; pb.forEach(function (b, i) { b.setAttribute('aria-current', i === n ? 'true' : 'false'); });
      stand.textContent = (n + 1) + ' / ' + N; zurueck.disabled = n === 0; vor.disabled = n === N - 1;
      if (!hart) schreibe(n);
    }
  }
  function schritt(now) {
    var dt = Math.min(.05, (now - letzt) / 1000 || .016); letzt = now;
    pos += (ziel - pos) * (1 - Math.exp(-dt * 9));
    if (Math.abs(ziel - pos) < .0008) pos = ziel;
    zeichne(false);
    if (pos !== ziel && sichtbar) requestAnimationFrame(schritt); else laeuft = false;
  }
  function wecken() { if (statisch || laeuft || !sichtbar) return; laeuft = true; letzt = performance.now(); requestAnimationFrame(schritt); }
  function beiScroll() { if (statisch) return; leseZiel(); if (!sichtbar) { pos = ziel; zeichne(true); return; } wecken(); }
  addEventListener('scroll', beiScroll, { passive: true });
  addEventListener('resize', function () { if (statisch) return; messen(); leseZiel(); pos = ziel; zeichne(true); });
  addEventListener('load', function () { if (!statisch) { messen(); leseZiel(); pos = ziel; zeichne(true); } });
  if (mq.addEventListener) mq.addEventListener('change', modus);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; sek.classList.toggle('pc-ruht', !sichtbar); if (sichtbar) { messen(); leseZiel(); wecken(); } }, { rootMargin: '30% 0px' }).observe(sek);
  else sichtbar = true;

  // Alle Bedienung geht über die Scrollposition, damit es nur eine Quelle der Wahrheit gibt.
  function zuEintrag(i) {
    i = Math.max(0, Math.min(N - 1, i));
    if (gesehen) { ziel = i; wecken(); return; }
    messen();
    scrollTo({ top: top0 + (i / (N - 1)) * spanne, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  zurueck.addEventListener('click', function () { zuEintrag(aktiv - 1); });
  vor.addEventListener('click', function () { zuEintrag(aktiv + 1); });
  punkte.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) zuEintrag(+b.dataset.i); });
  karten.addEventListener('click', function (e) { if (moved) return; var k = e.target.closest('.pc-k'); if (k && +k.dataset.i !== aktiv && !e.target.closest('a')) zuEintrag(+k.dataset.i); });
  addEventListener('keydown', function (e) {
    if (statisch || !sichtbar || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    var r = bruecke.getBoundingClientRect(); if (r.top > innerHeight * .3 || r.bottom < innerHeight * .7) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); zuEintrag(aktiv + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); zuEintrag(aktiv - 1); }
  });
  // Maus-Drag und Trackpad-Wischen (seitlich): verschiebt den Scrollstand
  var drag = null, moved = false;
  karten.addEventListener('pointerdown', function (e) { if (statisch || e.button !== 0 || e.pointerType === 'touch' || e.target.closest('a,.pc-text,.pc-spieler')) return; drag = { x: e.clientX, y: scrollY, z: ziel }; moved = false; });
  addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 4) { moved = true; karten.classList.add('zieht'); } if (moved) { if (gesehen) { ziel = Math.min(N - 1, Math.max(0, drag.z - dx / (Math.min(innerWidth * .7, 940) * .6))); wecken(); } else scrollTo(0, drag.y - dx * (spanne / (N - 1)) / (Math.min(innerWidth * .7, 940) * .6)); } });
  function ende() { if (!drag) return; drag = null; karten.classList.remove('zieht'); if (moved) { var i = gesehen ? Math.round(ziel) : Math.round(Math.min(1, Math.max(0, (scrollY - top0) / spanne)) * (N - 1)); setTimeout(function () { moved = false; }, 0); zuEintrag(i); } }
  addEventListener('pointerup', ende); addEventListener('pointercancel', ende);
  karten.addEventListener('wheel', function (e) { if (statisch || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (gesehen) { ziel = Math.min(N - 1, Math.max(0, ziel + e.deltaX / 420)); wecken(); } else scrollBy(0, e.deltaX * (spanne / (N - 1)) / 420); }, { passive: false });
  sek.querySelector('.pc-skip').addEventListener('click', function () {
    var n = sek.nextElementSibling; scrollTo({ top: (n ? n.getBoundingClientRect().top + scrollY : sek.offsetTop + sek.offsetHeight) - 0, behavior: 'smooth' });
  });
  modus();
})();
