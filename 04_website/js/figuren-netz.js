/* Figuren-Netz: Knoten im gerechneten 3D-Raum (Feder-Dämpfer folgt der Maus, dazu ruhige Eigenbewegung),
   Klick = Kamerafahrt auf die Figur + Blatt «Porträt aus mehreren Sichten». Ein rAF-Loop, nur solange der Abschnitt im Bild ist. */
(function () {
  'use strict';
  var D = window.FIGUREN, GESICHT = window.FIGUREN_GESICHT;
  var site = document.getElementById('site'), sek = document.getElementById('figuren');
  if (!D || !GESICHT || !site || !sek) return;

  var reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gross = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
  var REIT = [['selbst', 'Selbstbild'], ['andere', 'Sicht der anderen'], ['stand', 'Stand und Rolle'], ['konflikt', 'Konflikt und Schuld'], ['akte', 'Entwicklung']];

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var byId = {}; D.figuren.forEach(function (f, i) { byId[f.id] = f; f.i = i; });

  /* ───────── Aufbau ───────── */
  var wurzel = el('div', 'fn'); wurzel.dataset.zustand = 'karte';
  wurzel.insertAdjacentHTML('afterbegin', window.FIGUREN_GESICHT_DEFS);
  var buehne = el('div', 'fn-buehne'); buehne.setAttribute('role', 'group'); buehne.setAttribute('aria-label', 'Netz der Figuren. Eine Figur wählen, um ihr Porträt zu öffnen.');
  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'fn-linien'); svg.setAttribute('aria-hidden', 'true');
  var gL = document.createElementNS(NS, 'g'), gT = document.createElementNS(NS, 'g'); svg.appendChild(gL); svg.appendChild(gT);
  buehne.appendChild(svg);

  D.kanten.forEach(function (k) {
    k.l = document.createElementNS(NS, 'line'); k.fang = document.createElementNS(NS, 'line'); k.fang.setAttribute('class', 'fn-fang');
    k.tx = document.createElementNS(NS, 'text'); k.tx.textContent = k.w; k.tx.style.opacity = 0;
    gL.appendChild(k.l); gL.appendChild(k.fang); gT.appendChild(k.tx);
    k.fang.addEventListener('pointerenter', function () { hovK = k; });
    k.fang.addEventListener('pointerleave', function () { if (hovK === k) hovK = null; });
    k.op = .5; k.top = 0;
  });

  D.figuren.forEach(function (f) {
    var b = el('button', 'fn-knoten'); b.type = 'button'; b.dataset.id = f.id;
    b.setAttribute('aria-label', f.name + ', ' + f.rolle + '. Porträt öffnen');
    var bild = el('span', 'fn-bild', GESICHT(f.id)); var nm = el('span', 'fn-name', '<b>' + esc(f.name) + '</b><small>' + esc(f.rolle) + '</small>');
    b.appendChild(bild); b.appendChild(nm); buehne.appendChild(b);
    f.b = b; f.bild = bild; f.nm = nm; f.foc = 0; f.vis = 1; f.x = f.y = 0; f.dd = 100;
    b.addEventListener('click', function () { oeffne(f.id, true); });
    b.addEventListener('pointerenter', function () { hov = f; }); b.addEventListener('pointerleave', function () { if (hov === f) hov = null; });
    b.addEventListener('focus', function () { hov = f; }); b.addEventListener('blur', function () { if (hov === f) hov = null; });
  });

  var blatt = el('aside', 'fn-blatt'); blatt.setAttribute('aria-label', 'Porträt'); blatt.setAttribute('aria-hidden', 'true'); blatt.inert = true;
  buehne.appendChild(blatt); wurzel.appendChild(buehne);
  wurzel.appendChild(el('p', 'fn-hinweis', 'Maus bewegen dreht das Netz · Klick auf eine Figur öffnet ihr Porträt · Esc führt zurück'));

  /* Liste für Handy und Touch */
  var liste = el('ul', 'fn-liste');
  D.figuren.forEach(function (f) {
    var li = el('li', 'fn-karte');
    li.innerHTML = '<span class="fn-bild">' + GESICHT(f.id) + '</span><h3>' + esc(f.name) + '</h3><p class="fn-rolle">' + esc(f.rolle) + '</p><p>' + esc(f.kurz) + '</p>' +
      '<p class="fn-kz">«' + esc(f.zitat.z) + '»<small>' + esc(f.zitat.wer) + ', S. ' + esc(f.zitat.s) + '</small></p>';
    liste.appendChild(li);
  });
  wurzel.appendChild(liste);

  var kopf = sek.querySelector('.kopf');
  kopf.insertAdjacentElement('afterend', wurzel);
  site.classList.add('fn-an');

  /* ───────── Blatt ───────── */
  function prosa(t) {
    var teile = t.split(/\s*Deutung:\s*/), s = '<p>' + esc(teile[0]) + '</p>';
    if (teile[1]) s += '<p class="fn-deutung"><span class="label">Deutung</span>' + esc(teile[1]) + '</p>';
    return s;
  }
  function zit(q) { return '<blockquote class="fn-q"><p>«' + esc(q.z) + '»</p><footer>' + esc(q.wer) + ', S. ' + esc(q.s) + '</footer></blockquote>'; }
  function inhalt(f, art) {
    if (art === 'selbst') return prosa(f.selbst.t) + f.selbst.q.map(zit).join('');
    if (art === 'andere') return '<ul class="fn-andere">' + f.andere.map(function (a) {
      return '<li><button type="button" class="fn-von" data-id="' + a.von + '">' + esc(byId[a.von].name) + ' →</button>' + (a.q ? '<p>' + esc(a.t) + '</p>' + zit(a.q) : '<p class="fn-deutung"><span class="label">Deutung</span>' + esc(a.t) + '</p>') + '</li>';
    }).join('') + '</ul>';
    if (art === 'stand') {
      var bz = D.kanten.filter(function (k) { return k.a === f.id || k.b === f.id; }).map(function (k) {
        var o = byId[k.a === f.id ? k.b : k.a]; return '<li><b>' + esc(k.w) + '</b>' + esc(o.name) + ': ' + esc(k.t) + '</li>';
      }).join('');
      return prosa(f.stand) + '<ul class="fn-bez">' + bz + '</ul>';
    }
    if (art === 'konflikt') return prosa(f.konflikt);
    return '<ol class="fn-akte">' + f.akte.map(function (t, i) { return '<li><span>' + ['I', 'II', 'III'][i] + '</span><p>' + esc(t) + '</p></li>'; }).join('') + '</ol>';
  }
  var aktiv = null, reiter = 'selbst';
  function zeichne(f) {
    blatt.innerHTML = '<p class="label">Porträt aus mehreren Sichten</p><h3 tabindex="-1">' + esc(f.name) + '</h3><p class="fn-rolle">' + esc(f.rolle) + ' · ' + esc(f.alter) + '</p>' +
      '<blockquote class="fn-zit"><p>«' + esc(f.zitat.z) + '»</p><footer>' + esc(f.zitat.wer) + ', S. ' + esc(f.zitat.s) + '</footer></blockquote>' +
      '<div class="fn-reiter" role="tablist" aria-label="Sichten">' + REIT.map(function (r) { return '<button type="button" role="tab" id="fnr-' + r[0] + '" data-r="' + r[0] + '" aria-selected="false" tabindex="-1">' + r[1] + '</button>'; }).join('') + '</div>' +
      '<div class="fn-inhalt" role="tabpanel" tabindex="0"></div>' +
      '<button type="button" class="fn-zurueck">← Zurück zur Karte<kbd>Esc</kbd></button>';
    zeigeReiter(f, reiter, false);
  }
  function zeigeReiter(f, r, anim) {
    reiter = r;
    [].forEach.call(blatt.querySelectorAll('[role=tab]'), function (b) { var an = b.dataset.r === r; b.setAttribute('aria-selected', an); b.tabIndex = an ? 0 : -1; });
    var c = blatt.querySelector('.fn-inhalt'); c.setAttribute('aria-labelledby', 'fnr-' + r); c.innerHTML = inhalt(f, r); c.scrollTop = 0;
    if (anim) { c.classList.remove('neu'); void c.offsetWidth; c.classList.add('neu'); }
  }
  blatt.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.r) zeigeReiter(byId[aktiv], t.dataset.r, true);
    else if (t.classList.contains('fn-zurueck')) schliesse(true);
    else if (t.dataset.id) oeffne(t.dataset.id, false, true);
  });
  blatt.addEventListener('keydown', function (e) {
    var t = e.target; if (!t.dataset || !t.dataset.r) return;
    var bs = [].slice.call(blatt.querySelectorAll('[role=tab]')), i = bs.indexOf(t), n = null;
    if (e.key === 'ArrowRight') n = bs[(i + 1) % bs.length]; else if (e.key === 'ArrowLeft') n = bs[(i + bs.length - 1) % bs.length];
    else if (e.key === 'Home') n = bs[0]; else if (e.key === 'End') n = bs[bs.length - 1];
    if (n) { e.preventDefault(); n.focus(); zeigeReiter(byId[aktiv], n.dataset.r, true); }
  });

  function oeffne(id, vomKnoten, ohneFokus) {
    if (!gross.matches) return;
    aktiv = id; if (vomKnoten) reiter = 'selbst';
    zeichne(byId[id]);
    wurzel.dataset.zustand = 'figur'; blatt.inert = false; blatt.setAttribute('aria-hidden', 'false'); hov = null;
    start();
    setTimeout(function () { var h = blatt.querySelector('h3'); if (h && !ohneFokus) h.focus({ preventScroll: true }); }, reduziert ? 0 : 420);
  }
  function schliesse(fokus) {
    if (!aktiv) return; var id = aktiv; aktiv = null;
    wurzel.dataset.zustand = 'karte'; blatt.inert = true; blatt.setAttribute('aria-hidden', 'true');
    start();
    if (fokus) byId[id].b.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && aktiv) { e.preventDefault(); schliesse(true); } });

  /* ───────── Bewegung ───────── */
  var W = 1000, H = 700, hov = null, hovK = null;
  var mx = 0, my = 0, tmx = 0, tmy = 0, yaw = 0, pit = 0, vy = 0, vp = 0, g = 0, letzte = 0, laeuft = false, sichtbar = false, id = 0, t0 = performance.now();
  var focus = null; // zuletzt gewählte Figur (bleibt, solange das Blatt ausfährt)

  function mass() { var r = buehne.getBoundingClientRect(); if (r.width) { W = r.width; H = r.height; } }
  new ResizeObserver(function () { mass(); if (!laeuft) start(); }).observe(buehne);
  buehne.addEventListener('pointermove', function (e) { var r = buehne.getBoundingClientRect(); tmx = ((e.clientX - r.left) / r.width - .5) * 2; tmy = ((e.clientY - r.top) / r.height - .5) * 2; if (!laeuft) start(); });
  buehne.addEventListener('pointerleave', function () { tmx = 0; tmy = 0; });

  function bewege(f, t, dt) {
    var kopieren = 0;
    // Zielwerte
    var zg = aktiv ? 1 : 0;
    g += (zg - g) * (1 - Math.exp(-dt * (reduziert ? 60 : 4.2)));
    if (Math.abs(zg - g) < .0008) g = zg;
    var ge = g * g * (3 - 2 * g);
    D.figuren.forEach(function (x) {
      var z = aktiv === x.id ? 1 : 0; x.foc += (z - x.foc) * (1 - Math.exp(-dt * (reduziert ? 60 : 4.6)));
      if (Math.abs(z - x.foc) < .0008) x.foc = z;
    });
    if (aktiv) focus = byId[aktiv]; else if (g === 0) focus = null;

    // Maus-Feder (aus bei reduzierter Bewegung)
    var ty = 0, tp = 0;
    if (!reduziert) {
      mx += (tmx - mx) * (1 - Math.exp(-dt * 6)); my += (tmy - my) * (1 - Math.exp(-dt * 6));
      var a = 1 - ge * .85;
      ty = (mx * .62 + Math.sin(t * .00011) * .26) * a; tp = (-my * .34 + Math.sin(t * .00008 + 1) * .1) * a;
      vy += (26 * (ty - yaw) - 7.5 * vy) * dt; vp += (26 * (tp - pit) - 7.5 * vp) * dt;
      yaw += vy * dt; pit += vp * dt;
    }
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    var RX = Math.min(W * .34, 620), RY = H * .31, sk = Math.min(1.12, Math.max(.82, H / 700));
    D.figuren.forEach(function (f) {
      var p = f.pos, x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy, y1 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
      var s = 3.4 / (3.4 - z2);
      var bob = reduziert ? 0 : Math.sin(t * .0007 + f.i * 1.7) * 4;
      f.bx = W / 2 + x1 * RX * s + bob * .5; f.by = H * .5 + y1 * RY * s + bob; f.bz = z2;
      f.bd = (f.id === 'klara' ? 138 : 108) * s * sk;
      f.bo = Math.max(.5, Math.min(1, .62 + (s - .85) * 1.4));
    });
    var fx = W * .265, fy = H * .46, fd = Math.min(H * .6, W * .34);
    var f0 = focus;
    D.figuren.forEach(function (f) {
      var fo = f.foc * f.foc * (3 - 2 * f.foc), push = ge * (1 - fo), x = f.bx, y = f.by, d = f.bd, o = f.bo;
      if (f0 && f !== f0) { var dx = f.bx - f0.bx, dy = f.by - f0.by, l = Math.hypot(dx, dy) || 1; x += dx / l * 140 * push; y += dy / l * 90 * push; }
      d *= 1 - .42 * push; o *= 1 - .88 * push;
      var hv = hov && hov !== f && !aktiv ? (D.kanten.some(function (k) { return (k.a === hov.id && k.b === f.id) || (k.b === hov.id && k.a === f.id); }) ? 1 : .38) : 1;
      o *= hv;
      var px = fx + mx * -12 * ge, py = fy + my * -8 * ge;
      f.x = x + (px - x) * fo; f.y = y + (py - y) * fo; f.dd = d + (fd - d) * fo; f.vis = o + (1 - o) * fo;
      var sc = f.dd / 100 * (hov === f && !aktiv ? 1.07 : 1);
      f.b.style.transform = 'translate3d(' + f.x.toFixed(1) + 'px,' + f.y.toFixed(1) + 'px,0)';
      f.b.style.zIndex = aktiv === f.id ? 60 : 10 + Math.round((f.bz + 2) * 8);
      f.b.style.opacity = f.vis.toFixed(3);
      f.bild.style.transform = 'scale(' + sc.toFixed(3) + ')';
      f.nm.style.transform = 'translateY(' + (f.dd / 2 + 10).toFixed(1) + 'px)';
      f.nm.style.opacity = (1 - ge * (1 - fo)).toFixed(3);
      f.b.tabIndex = aktiv && !(aktiv === f.id) ? -1 : 0;
    });
    // Linien
    D.kanten.forEach(function (k) {
      var A = byId[k.a], B = byId[k.b];
      var heiss = (hov && (hov.id === k.a || hov.id === k.b)) || hovK === k;
      var imFokus = aktiv && (aktiv === k.a || aktiv === k.b);
      var z = heiss ? .95 : (aktiv ? (imFokus ? .5 : .06) : .42) ;
      k.op += (z - k.op) * (1 - Math.exp(-dt * 9)); k.top += ((heiss || imFokus ? 1 : 0) - k.top) * (1 - Math.exp(-dt * 9));
      [k.l, k.fang].forEach(function (l) { l.setAttribute('x1', A.x.toFixed(1)); l.setAttribute('y1', A.y.toFixed(1)); l.setAttribute('x2', B.x.toFixed(1)); l.setAttribute('y2', B.y.toFixed(1)); });
      k.l.style.opacity = (k.op * Math.min(A.vis, B.vis) * 1.4).toFixed(3);
      k.l.style.stroke = heiss ? '#c9a45a' : '';
      k.tx.setAttribute('x', ((A.x + B.x) / 2).toFixed(1)); k.tx.setAttribute('y', ((A.y + B.y) / 2 - 6).toFixed(1));
      k.tx.style.opacity = (aktiv ? 0 : k.top).toFixed(3);
      k.fang.style.pointerEvents = aktiv ? 'none' : '';
    });
    var ruhig = Math.abs(vy) + Math.abs(vp) < .002 && Math.abs(tmx - mx) + Math.abs(tmy - my) < .002 && g === zg && D.figuren.every(function (x) { return x.foc === (aktiv === x.id ? 1 : 0); });
    return ruhig;
  }

  function schritt(now) {
    id = 0; if (!laeuft) return;
    var dt = Math.min(.033, (now - letzte) / 1000 || .016); letzte = now;
    var ruhig = bewege(null, now - t0, dt);
    if (reduziert && ruhig) { laeuft = false; return; }
    id = requestAnimationFrame(schritt);
  }
  function start() { if (!gross.matches || !sichtbar || laeuft) return; laeuft = true; letzte = performance.now(); id = requestAnimationFrame(schritt); }
  function halt() { laeuft = false; if (id) cancelAnimationFrame(id); id = 0; }

  new IntersectionObserver(function (es) { sichtbar = es[0].isIntersecting; if (sichtbar) { mass(); start(); } else halt(); }, { rootMargin: '80px' }).observe(buehne);
  document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else if (sichtbar) start(); });
  (gross.addEventListener ? gross.addEventListener.bind(gross, 'change') : gross.addListener.bind(gross))(function () { if (!gross.matches) { aktiv = null; wurzel.dataset.zustand = 'karte'; halt(); } else { mass(); start(); } });

  /* Prüfzugang für Messungen (kein Einfluss auf die Seite) */
  window.__fn = { oeffne: oeffne, schliesse: schliesse, messen: function () { return { W: W, H: H, g: g, laeuft: laeuft, aktiv: aktiv }; } };
})();
