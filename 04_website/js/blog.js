/* Lesetagebuch: Zustand hängt nur vom Scrollstand ab. Ein rAF-Loop glättet, Knöpfe/Drag/Tasten setzen nur die Scrollposition. */
(function () {
  var D = window.BLOG, sek = document.getElementById('blog');
  if (!D || !sek) return;
  var N = D.eintraege.length, bruecke = sek.querySelector('.bl-bruecke'), karten = sek.querySelector('.bl-karten');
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
  karten.innerHTML = D.eintraege.map(function (e, i) {
    return '<li class="bl-k" id="bl-k' + (i + 1) + '" data-i="' + i + '" aria-label="Eintrag ' + e.n + ': ' + esc(e.titel) + '"><div class="bl-papier">' +
      '<span class="bl-nr" aria-hidden="true">' + nn(e.n) + '</span><p class="bl-eintrag">Eintrag ' + e.n + '</p>' +
      '<h3 class="bl-titel" aria-label="' + esc(e.titel) + '"><span class="bl-geist" aria-hidden="true">' + esc(e.titel) + '</span><span class="bl-tipp" aria-hidden="true">' + esc(e.titel) + '</span></h3>' +
      '<p class="bl-gelesen">Gelesen: ' + esc(e.gelesen) + '</p><div class="bl-text" tabindex="0">' + e.text.map(absatz).join('') + '</div></div></li>';
  }).join('');
  var ks = [].slice.call(karten.children), tipp = ks.map(function (k) { return k.querySelector('.bl-tipp'); });
  var punkte = sek.querySelector('.bl-punkte'), stand = sek.querySelector('.bl-stand');
  punkte.innerHTML = D.eintraege.map(function (e, i) { return '<li><button type="button" data-i="' + i + '" aria-label="Eintrag ' + e.n + ': ' + esc(e.titel) + '"></button></li>'; }).join('');
  var pb = [].slice.call(punkte.querySelectorAll('button')), zurueck = sek.querySelector('.bl-zurueck'), vor = sek.querySelector('.bl-vor');

  var statisch = false, pos = 0, ziel = 0, aktiv = -1, laeuft = false, letzt = 0, sichtbar = false, tw = 0;
  var mq = matchMedia('(max-width: 999px)'), rm = !document.documentElement.classList.contains('js');
  function modus() {
    statisch = rm || mq.matches; sek.classList.toggle('bl-statisch', statisch);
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
    k.classList.add('bl-schreibt');
    (function s(now) { var n = Math.min(voll.length, Math.floor((now - t0) / 24)); el.textContent = voll.slice(0, n); if (n < voll.length && aktiv === i) tw = requestAnimationFrame(s); else { el.textContent = voll; k.classList.remove('bl-schreibt'); } })(t0);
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
      k.querySelector('.bl-nr').style.setProperty('--par', (-d * 36).toFixed(1) + 'px');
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
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; if (sichtbar) { messen(); leseZiel(); wecken(); } }, { rootMargin: '30% 0px' }).observe(sek);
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
  karten.addEventListener('click', function (e) { if (moved) return; var k = e.target.closest('.bl-k'); if (k && +k.dataset.i !== aktiv && !e.target.closest('a')) zuEintrag(+k.dataset.i); });
  addEventListener('keydown', function (e) {
    if (statisch || !sichtbar || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    var r = bruecke.getBoundingClientRect(); if (r.top > innerHeight * .3 || r.bottom < innerHeight * .7) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); zuEintrag(aktiv + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); zuEintrag(aktiv - 1); }
  });
  // Maus-Drag und Trackpad-Wischen (seitlich): verschiebt den Scrollstand
  var drag = null, moved = false;
  karten.addEventListener('pointerdown', function (e) { if (statisch || e.button !== 0 || e.pointerType === 'touch' || e.target.closest('a,.bl-text')) return; drag = { x: e.clientX, y: scrollY, z: ziel }; moved = false; });
  addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 4) { moved = true; karten.classList.add('zieht'); } if (moved) { if (gesehen) { ziel = Math.min(N - 1, Math.max(0, drag.z - dx / (Math.min(innerWidth * .7, 940) * .6))); wecken(); } else scrollTo(0, drag.y - dx * (spanne / (N - 1)) / (Math.min(innerWidth * .7, 940) * .6)); } });
  function ende() { if (!drag) return; drag = null; karten.classList.remove('zieht'); if (moved) { var i = gesehen ? Math.round(ziel) : Math.round(Math.min(1, Math.max(0, (scrollY - top0) / spanne)) * (N - 1)); setTimeout(function () { moved = false; }, 0); zuEintrag(i); } }
  addEventListener('pointerup', ende); addEventListener('pointercancel', ende);
  karten.addEventListener('wheel', function (e) { if (statisch || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (gesehen) { ziel = Math.min(N - 1, Math.max(0, ziel + e.deltaX / 420)); wecken(); } else scrollBy(0, e.deltaX * (spanne / (N - 1)) / 420); }, { passive: false });
  sek.querySelector('.bl-skip').addEventListener('click', function () {
    var n = sek.nextElementSibling; scrollTo({ top: (n ? n.getBoundingClientRect().top + scrollY : sek.offsetTop + sek.offsetHeight) - 0, behavior: 'smooth' });
  });
  if (window.Einmal) Einmal.registriere(bruecke, function () { if (statisch) return; gesehen = true; bruecke.classList.add('einmal'); ziel = pos = 0; zeichne(true); });
  modus();
})();
