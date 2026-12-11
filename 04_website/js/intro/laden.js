// Ladebildschirm: Justins echtes Reclam-Heft steht grau da und bekommt mit dem Fortschritt von unten nach oben Farbe.
// Dazu Prozentzahl und Leiste. Ist alles bereit, wird das Buch zur Flamme, die Flamme zündet die Kerze an, und erst dann wird es hell.
// Eigene Datei ohne Module: läuft sofort, noch während three.js und die Halle geladen werden.
(() => {
  // Vorhang (inline in index.html) deckt alles ab, bis der Ladebildschirm selbst steht: so blitzt beim Laden nie die Seite durch.
  const vorhang = document.getElementById('vorhang');
  const vorhangWeg = () => { if (!vorhang || vorhang.classList.contains('weg')) return; vorhang.classList.add('weg'); setTimeout(() => vorhang.remove(), 600); };
  setTimeout(vorhangWeg, 5000);
  const wurzel = document.getElementById('intro-load');
  if (!wurzel) { vorhangWeg(); return; }
  const buch = wurzel.querySelector('.il-buch');
  const bilder = [...wurzel.querySelectorAll('.il-buch img')];
  const elFuell = document.getElementById('il-fuell'), elText = document.getElementById('il-text'), elZahl = document.getElementById('il-zahl');

  // Die Ecken der Buchfläche im Foto (wie FOTOS.vorn in buch.js): oben links, oben rechts, unten rechts, unten links.
  const FOTO = { b: 1050, h: 1400, e: [[272, 300], [724, 274], [763, 1017], [254, 1025]] };

  // Projektive Abbildung Viereck → Rechteck, damit das schräg fotografierte Heft gerade im Rahmen steht.
  function homografie(src, dst) {
    const A = [], r = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i], [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); r.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); r.push(v);
    }
    for (let i = 0; i < 8; i++) {                       // Gauss mit Spaltenwahl
      let m = i; for (let k = i + 1; k < 8; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k;
      [A[i], A[m]] = [A[m], A[i]]; [r[i], r[m]] = [r[m], r[i]];
      for (let k = i + 1; k < 8; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j < 8; j++) A[k][j] -= f * A[i][j]; r[k] -= f * r[i]; }
    }
    const h = new Array(8);
    for (let i = 7; i >= 0; i--) { let s = r[i]; for (let j = i + 1; j < 8; j++) s -= A[i][j] * h[j]; h[i] = s / A[i][i]; }
    return h;
  }
  function passe() {
    const W = buch.clientWidth, H = buch.clientHeight;
    if (!W || !H) return;
    const h = homografie(FOTO.e, [[0, 0], [W, 0], [W, H], [0, H]]);
    const m = `matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`;
    for (const b of bilder) b.style.transform = m;
    wurzel.classList.add('buch-da');
    setTimeout(vorhangWeg, 80);
  }
  const gelesen = Promise.all(bilder.map((b) => (b.complete ? Promise.resolve() : new Promise((ok) => { b.onload = b.onerror = ok; }))));
  gelesen.then(passe);
  addEventListener('resize', passe);

  // Angezeigter Stand läuft dem Ziel weich nach, damit Zahl und Farbe nicht springen, wenn ein Ladeschritt blockiert.
  let ziel = 0, wert = 0, letzt = performance.now(), lauf = true;
  function zeige() {
    wurzel.style.setProperty('--p', wert.toFixed(4));
    elFuell.style.transform = `scaleX(${wert.toFixed(4)})`;
    elZahl.textContent = `${Math.round(wert * 100)} %`;
  }
  function takt(jetzt) {
    if (!lauf) return;
    const dt = Math.min(0.1, (jetzt - letzt) / 1000); letzt = jetzt;
    if (wert < ziel) { wert = Math.min(ziel, wert + Math.max((ziel - wert) * dt * 3.2, dt * 0.03)); zeige(); }
    requestAnimationFrame(takt);
  }
  zeige(); requestAnimationFrame(takt);

  // Der Übergang «Das Buch wird zur Flamme, die Flamme zündet die Kerze an, dann wird es hell».
  // Alle Zeiten in Millisekunden ab dem Start von schau(); hier einstellbar. Paare sind [von, bis].
  const ZEIT = {
    glut: [0, 600],          // das Buch glüht leicht auf
    zahl: [0, 500],          // die Prozentzahl verblasst
    buchDunkel: [450, 1100], // das Buch wird dunkel wie Glut …
    buchWeg: [900, 1300],    // … und verschwindet (Deckkraft 0)
    dunkel: [600, 1100],     // der schwarze Ladeschirm wird durchsichtig (dahinter ist die Szene noch schwarz)
    wachsen: [450, 1300],    // die Flamme wächst aus dem Nichts an der Stelle des Buchs
    flug: [1300, 3400],      // sanfter Bogen zur Kerze, dabei schrumpft sie auf die Grösse der Kerzenflamme
    ankunft: [3400, 3800],   // kurzes stärkeres Aufflackern am Docht (Stärke 1 → FLARE → 1)
    anzuenden: [3500, 4600], // die echte 3D-Kerze geht an (start.kerze 0 → 1)
    schaderAus: [4000, 4700],// die gezeichnete Flamme blendet aus, die 3D-Flamme übernimmt
    hell: [4400, 7200],      // erst jetzt taucht die ganze Halle auf (start.hell 0 → 1)
    titel: [5600, 7000],     // Titel, «Scrollen», «Intro überspringen» blenden ein
    ende: 7200,
  };
  const FLARE = 1.6;         // Spitzenstärke beim Aufflackern
  const G_START = 0.2;       // Flammenhöhe beim Verlassen des Buchs, in Bildhöhen
  const G_MIN = 0.012;       // kleiner wird die Flamme nie, sonst ist sie nicht mehr lesbar
  const BOGEN = 0.07, SCHWANK = 0.012;
  const glatt = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const sat = (x) => Math.min(1, Math.max(0, x));
  const seg = (z, t) => sat((t - z[0]) / (z[1] - z[0]));
  const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const aus3 = (t) => 1 - Math.pow(1 - t, 3);
  const fuss = wurzel.querySelector('.il-fuss');
  const start = () => window.__start;
  const hole = () => window.__start || (window.__start = { hell: 1, kerze: 1, titel: 1, fl: { x: 0.5, y: 0.5, g: 0.2, s: 0 }, kerzeX: 0.5, kerzeY: 0.5, kerzeG: 0.02 });
  let rafId = 0, fertigGesetzt = false, schauBegonnen = false;
  // Endwerte: die Szene steht so da, wie sie ohne Ladebildschirm stünde.
  function ende() {
    cancelAnimationFrame(rafId); lauf = false; fertigGesetzt = true;
    const st = hole(); st.hell = st.kerze = st.titel = 1; st.fl.s = 0;
    wurzel.classList.add('fertig');
  }
  function schau() {
    if (fertigGesetzt) return;
    if (scrollY > 8) { ende(); return; }   // wer schon während des Ladens losgescrollt ist, bekommt keine Schau mehr
    const st = start() || hole();
    const rb = buch.getBoundingClientRect(), w = wurzel.getBoundingClientRect();
    // Flamme in Bild-UV (y nach oben): Fuss etwas unterhalb der Buchmitte, damit die Flammenmitte auf der Buchmitte liegt
    const ax = (rb.left + rb.width / 2 - w.left) / w.width;
    const ay = 1 - (rb.top + rb.height / 2 - w.top + 0.06 * w.height) / w.height;
    wurzel.classList.add('auf'); schauBegonnen = true;
    let t0 = 0;
    function bild(jetzt) {
      if (fertigGesetzt) return;
      if (!t0) t0 = jetzt;
      const t = jetzt - t0;
      if (t >= ZEIT.ende) { ende(); return; }
      // Buch: glüht, wird dunkel wie Glut, verschwindet
      const glut = glatt(...ZEIT.glut, t) * (1 - glatt(...ZEIT.buchDunkel, t));
      const dkl = glatt(...ZEIT.buchDunkel, t);
      wurzel.style.setProperty('--glut', glut.toFixed(3));
      wurzel.style.setProperty('--dkl', dkl.toFixed(3));
      wurzel.style.setProperty('--buch', (1 - glatt(...ZEIT.buchWeg, t)).toFixed(3));
      wurzel.style.setProperty('--dunkel', (1 - glatt(...ZEIT.dunkel, t)).toFixed(3));
      fuss.style.opacity = (1 - glatt(...ZEIT.zahl, t)).toFixed(3);
      // Flamme: wächst am Buch, fliegt im Bogen zur Kerze, flackert bei der Ankunft auf, blendet aus, sobald die 3D-Flamme brennt
      const fl = st.fl, wachs = aus3(seg(ZEIT.wachsen, t)), e = eio(seg(ZEIT.flug, t));
      const gz = Math.max(G_MIN, st.kerzeG);
      const g0 = G_START * wachs;
      fl.g = e > 0 ? G_START * Math.pow(gz / G_START, e) : Math.max(g0, 0.0001);
      fl.x = ax + (st.kerzeX - ax) * e + Math.sin(e * 9) * SCHWANK * (1 - e);
      fl.y = ay + (st.kerzeY - ay) * e + Math.sin(Math.PI * e) * BOGEN;
      const flare = 1 + (FLARE - 1) * Math.sin(Math.PI * seg(ZEIT.ankunft, t));
      fl.s = glatt(450, 1100, t) * flare * (1 - glatt(...ZEIT.schaderAus, t));
      st.kerze = eio(seg(ZEIT.anzuenden, t));
      st.hell = eio(seg(ZEIT.hell, t));
      st.titel = glatt(...ZEIT.titel, t);
      rafId = requestAnimationFrame(bild);
    }
    rafId = requestAnimationFrame(bild);
    // Wer scrollt oder «Intro überspringen» drückt, bekommt sofort die fertige Szene, nie einen hängenden Dunkelzustand.
    const stop = () => { removeEventListener('scroll', beiScroll); window.__laden.abbrechen(); };
    const beiScroll = () => { if (scrollY > 8) stop(); };
    addEventListener('scroll', beiScroll, { passive: true });
    const skip = document.getElementById('intro-skip');
    if (skip) skip.addEventListener('click', stop, { once: true });
  }

  // Zeitlimit: bleibt die Halle länger als 6 s aus, kommt die Seite trotzdem (ohne Schau), nie ein hängender Ladebildschirm.
  setTimeout(() => { if (!fertigGesetzt && !schauBegonnen) { ziel = 1; wert = 1; zeige(); ende(); vorhangWeg(); } }, 6000);

  window.__laden = {
    setze(anteil, text) { ziel = Math.max(ziel, Math.min(1, anteil)); if (text) elText.textContent = text; },
    // Alles bereit: Buch ganz farbig, kurz halten, dann Flamme. kurz = ohne Schau (Prüfstände, ?p=, ?mess).
    abbrechen() { ende(); },
    fertig(kurz) {
      ziel = 1;
      if (kurz) { wert = 1; zeige(); ende(); return Promise.resolve(); }
      elText.textContent = 'Das Buch ist offen';
      return new Promise((ok) => {
        const warte = () => {
          if (wert < 0.999) { requestAnimationFrame(warte); return; }
          setTimeout(() => { schau(); ok(); }, 450);
        };
        warte();
      });
    },
  };
})();
