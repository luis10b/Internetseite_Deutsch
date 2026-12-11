// Gerichtssaal: einmalige, zeitgesteuerte Einfahrt (Tür, Mittelgang, Richterstuhl), danach Blick aus dem Richterstuhl.
// Der Saal ist ein Vollbild-Overlay (Öffnen/Schliessen und Seitensperre in tribunal.js). Die Fahrt läuft nur beim Betreten (einmal pro Besuch,
// 5,6 s, weich anfahren und bremsen) und auf «Zurück zum Eingang»; kein Scroll-Trigger, keine Scroll-Sperre per Events.
// Wie das Bibliotheks-Intro (js/intro/main.js): Ladebildschirm mit Fortschritt, Vorwärmen aller Stationen, Toon-Materialien (stil.js),
// Nebel, warmes Licht, Auflösung wird bei Last gesenkt. Knöpfe: «Überspringen», «Zurück zum Eingang» (hier), «Saal verlassen» (tribunal.js).
import * as THREE from 'three';
import { toon, flach } from './intro/stil.js';

// Farben und Stimmung der Bibliothek (intro/stil.js): Rotbraun, Mahagoni, Leder, Messing, warmes Licht
const FARBE = { tinte: 0x0a0807, wand: 0x4a2c1c, wand2: 0x56301f, holz: 0x2a1a12, holz2: 0x6b4126, bank: 0x5e3b25, stein: 0x1f1915, messing: 0x8a6a30, licht: 0xffc68a, fenster: 0xf0c890, tuch: 0x3a2a1c, polster: 0x5a3b24, laeufer: 0x6a4a2a, nebel: 0x1c120d, robe: 0x0a0807 };
const FAHRT_MS = 5600, ZURUECK_MS = 1700, SPRUNG_MS = 900;   // Einfahrt, Rückweg zur Tür, Überspringen

const sek = document.getElementById('tribunal');
const app = document.getElementById('tr-app');
if (sek && app) start();

const sat = (x) => Math.min(1, Math.max(0, x));
const lerp = (a, b, t) => a + (b - a) * t;
const glatt = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function start() {
  const q = new URLSearchParams(location.search);
  const modus = q.get('saal');                 // ?saal=an / aus: Prüfschalter wie ?p= im Intro
  const festP = q.has('saalp') ? parseFloat(q.get('saalp')) : null;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Kein Canvas nur auf schwachen Geräten (wenig Speicher/Kerne): dort bleibt der ruhige Verlaufsstreifen. Handys im Hochformat bekommen den 3D-Saal ebenfalls.
  const schwach = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  if (modus === 'aus' || (schwach && modus !== 'an') || ruhig || !webglDa()) return;
  const saalBox = sek.querySelector('.tr-saal');
  if (!saalBox) return;

  sek.classList.add('gs-an');
  const SAAL_ANTEIL = 0.55;   // so viel vom Bild bleibt oben der Saal, wenn man sitzt (Papiere nur im unteren Teil)

  /* ───────── Bedienung: Ladebildschirm, «Überspringen», «Zurück zum Eingang» (der Saal ist ein Vollbild-Overlay, siehe tribunal.js) ───────── */
  const bg = document.createElement('div'); bg.className = 'gs-bg'; bg.setAttribute('aria-hidden', 'true');
  const canvas = document.createElement('canvas'); bg.appendChild(canvas); saalBox.insertBefore(bg, saalBox.firstChild);
  const vig = document.createElement('div'); vig.className = 'gs-vig'; vig.setAttribute('aria-hidden', 'true'); bg.after(vig);
  const laden = document.createElement('div'); laden.className = 'gs-laden'; laden.setAttribute('role', 'status'); laden.setAttribute('aria-live', 'polite');
  laden.innerHTML = '<div class="gs-laden-k"><p class="gs-laden-t">Der Gerichtssaal wird aufgeschlossen</p><div class="gs-laden-b"><i></i></div><p class="gs-laden-z">0 %</p></div>';
  saalBox.appendChild(laden);
  const ladeFuell = laden.querySelector('i'), ladeZahl = laden.querySelector('.gs-laden-z'), ladeText = laden.querySelector('.gs-laden-t');
  const skipBtn = document.createElement('button'); skipBtn.type = 'button'; skipBtn.className = 'gs-skip'; skipBtn.textContent = 'Überspringen'; skipBtn.hidden = true;   // der Weg in den Saal ist jetzt Scrollen, nichts zu überspringen
  const eingangBtn = document.createElement('button'); eingangBtn.type = 'button'; eingangBtn.className = 'gs-nochmal'; eingangBtn.textContent = 'Zurück zum Eingang';
  const knoepfe = sek.querySelector('.gs-knoepfe'); knoepfe.prepend(eingangBtn, skipBtn);
  function zeigeLaden(a, text) { ladeFuell.style.transform = `scaleX(${a.toFixed(3)})`; ladeZahl.textContent = Math.round(a * 100) + ' %'; if (text) ladeText.textContent = text; }
  const pause = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));   // zwei Bilder, damit der Balken gezeichnet wird

  /* ───────── Zustand: gehört tribunal.js (window.__saalSteuer: zu | faehrt | drin). Hier nur Kamera-Fahrt und Zeichnen. ─────────
     Alle Aktionen laufen über Steuer.setze(); abgleich() leitet daraus deterministisch ab, was die Kamera tut. ───────── */
  const Steuer = window.__saalSteuer;
  if (!Steuer) return;
  const DT_MAX = 0.05;   // geklemmtes Delta: nach Tab-Wechsel oder Hänger springt die Fahrt nie
  let bereit = false, anim = null;   // anim: { phasen: [{ von, nach, ms }], i, t }
  let starteBild = () => {}, stoppeBild = () => {}, setzeP = () => {}, aktuellesP = () => 0;
  const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);   // weich anfahren, weich bremsen
  function fahrt(phasen) { anim = { phasen, i: 0, t: 0, skip: false }; }
  skipBtn.addEventListener('click', () => ueberspringen());
  eingangBtn.addEventListener('click', () => { if (Steuer.zustand() === 'drin') { weg = 'zurueck'; Steuer.setze('zu'); } });
  /* ───────── Gang: scrollgesteuerter Weg von der Tür zum Richterstuhl ─────────
     Die Brücke (#tr-teaser, hoch) liefert nur die Scrollstrecke. Fortschritt p kommt aus ihrer Lage im Bild, ein Lerp führt ihn weich nach (schnelles Scrollen überspringt nichts).
     Am Ende der Strecke (Halteweg) setzt der Gang den Zustand «drin»; danach gehört alles tribunal.js (Sperre, Papiere, «Saal verlassen»). */
  const ov = document.getElementById('tr-overlay'), bruecke = document.getElementById('tr-teaser'), kommentar = sek.querySelector('.tr-kommentar');
  let weg = '', gangSichtbar = false, gangVis = 0, gangP = 0, dwell = 0, nutzerT = 0, gpA = -1, endeA = -1;
  ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'].forEach((n) => addEventListener(n, () => { nutzerT = performance.now(); }, { passive: true, capture: true }));
  ov.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.gs-verlassen')) weg = 'weiter'; }, true);
  const glatt0 = (x) => { x = sat(x); return x * x * (3 - 2 * x); };
  function gangMessen() {   // eine Rechteck-Messung je Bild, vor allen Schreibzugriffen
    const r = bruecke.getBoundingClientRect(), vh = innerHeight, T = Math.max(1, r.height - vh), strecke = 0.7 * T;
    return { tiefe: -r.top / strecke, ziel: sat(-r.top / strecke), vis: glatt0((0.6 * vh - r.top) / (0.6 * vh)) * glatt0((r.bottom - 0.4 * vh) / (0.6 * vh)) };
  }
  new IntersectionObserver((es) => { gangSichtbar = es[es.length - 1].isIntersecting; if (Steuer.zustand() !== 'zu') return; if (gangSichtbar) starteBild(); else { stoppeBild(); ov.classList.remove('gang'); } }, { rootMargin: '30% 0px' }).observe(bruecke);
  function ueberspringen() {
    if (Steuer.zustand() !== 'faehrt') return;
    if (!bereit || !anim) { Steuer.setze('drin'); return; }   // Saal noch nicht gebaut: Fahrt entfällt
    if (anim.skip) return;
    fahrt([{ von: aktuellesP(), nach: 1, ms: SPRUNG_MS }]); anim.skip = true;
  }
  Steuer.onSkip = ueberspringen;
  // Ankunft meldet die Kamera selbst (aus der Frame-Schleife), sonst nichts
  function ankunft() { anim = null; Steuer.setze('drin'); }
  let letzteAlt = 'zu';
  function abgleich(alt) {
    const z = Steuer.zustand();
    if (alt) letzteAlt = alt;
    if (z === 'zu') { anim = null; if (gangSichtbar && bereit && !abgebaut) starteBild(); else stoppeBild(); return; }
    if (abgebaut) { if (z === 'faehrt') Steuer.setze('drin'); return; }   // ohne 3D gibt es keine Fahrt
    if (!bereit) { if (!gestartet) starteBau(); return; }
    starteBild();
    if (z === 'faehrt') {
      if (festP !== null) { anim = null; setzeP(festP); Steuer.setze('drin'); return; }
      if (anim) return;
      const p = letzteAlt === 'drin' ? aktuellesP() : 0;
      if (letzteAlt !== 'drin') setzeP(0);
      fahrt(p > 0.001 ? [{ von: p, nach: 0, ms: ZURUECK_MS }, { von: 0, nach: 1, ms: FAHRT_MS }] : [{ von: 0, nach: 1, ms: FAHRT_MS }]);
    } else { anim = null; if (festP !== null) setzeP(festP); }   // drin: die Kamera läuft weich auf p = 1 zu (Schleife)
  }
  document.addEventListener('saal-zustand', (e) => {
    try {
      const d = e.detail || {};
      if (d.zustand !== 'zu') ov.classList.remove('gang');
      if (d.zustand === 'drin' && d.alt === 'zu' && !abgebaut) {   // ein Schwung darf nicht hinter das Ende der Strecke tragen: der Saal sitzt immer am Ende des Halteweges
        const r = bruecke.getBoundingClientRect(), T = r.height - innerHeight;
        if (-r.top > T) scrollTo({ top: scrollY + r.top + T, left: 0, behavior: 'instant' });
      }
      if (d.zustand === 'zu') {   // Verlassen: der Gang übernimmt sofort wieder die Anzeige, dann sauber weiter (oder zurück zur Tür)
        ov.style.setProperty('--gv', String(gangVis)); ov.classList.add('gang');
        if (d.alt === 'drin' && !abgebaut) {
          const sanft = ruhig ? 'auto' : 'smooth', abs = (n) => n.getBoundingClientRect().top + scrollY;
          const ziel = weg === 'zurueck' ? abs(bruecke) : (kommentar ? abs(kommentar) - innerHeight * 0.08 : abs(bruecke) + bruecke.offsetHeight);
          scrollTo({ top: Math.max(0, ziel), left: 0, behavior: sanft });
        }
        weg = '';
      }
      abgleich(d.alt);
    } catch (err) { console.error('Saal:', err); fehler(); }
  });
  function fehler() { abbauen(); Steuer.notfall(); }

  /* ───────── Bau vorab, wenn der Teaser im Anflug ist (nur Vorbereitung, keine Einfahrt) oder beim Öffnen ───────── */
  let gestartet = false;
  function starteBau() { if (gestartet) return; gestartet = true; io0.disconnect(); bauen().catch((e) => { console.error('Gerichtssaal konnte nicht starten:', e); fehler(); }); }
  const io0 = new IntersectionObserver((es) => { if (es[0].isIntersecting) starteBau(); }, { rootMargin: '300% 0px' });
  io0.observe(sek);

  let abgebaut = false, aufraeumen = () => {};
  function abbauen() {
    if (abgebaut) return; abgebaut = true; anim = null; aufraeumen();
    sek.classList.remove('gs-an'); [bg, vig, laden, skipBtn, eingangBtn].forEach((n) => n.remove());
  }

  async function bauen() {
    zeigeLaden(0.05, 'Die Tür wird geöffnet');
    await pause();
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
    catch (e) { abbauen(); abgleich(); return; }
    const pixelBasis = Math.min(devicePixelRatio || 1, 1.5);
    let skala = 1;
    renderer.setPixelRatio(pixelBasis);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;   // Toon-Stufen tragen die Form; Schattenkarten wären hier reine Kosten

    const szene = new THREE.Scene();
    szene.background = new THREE.Color(FARBE.tinte);
    szene.fog = new THREE.FogExp2(FARBE.nebel, 0.03);   // wie im Intro: die Ferne versinkt im warmen Dunkel
    const kamera = new THREE.PerspectiveCamera(52, 1, 0.1, 60);

    /* ───────── Material und Formen (alles mit Rundung: abgerundete Profile, Bögen, runde Säulen) ───────── */
    const holzTex = holz();
    const mHolz = toon(FARBE.wand, { map: holzTex });
    const mDunkel = toon(FARBE.holz, { map: holzTex });
    const mNuss = toon(FARBE.holz2, { map: holzTex });
    const mMessing = toon(FARBE.messing);
    const mPolster = toon(FARBE.polster);
    const bankTex = holzBank();
    const mBank = toon(FARBE.bank, { map: bankTex });
    const mTuch = toon(FARBE.tuch);
    const mRahmen = flach(FARBE.tinte);
    const geos = [];
    const reg = (g) => { geos.push(g); return g; };
    function box(b, h, t, x, y, z, mat, g = szene) {
      const m = new THREE.Mesh(reg(new THREE.BoxGeometry(b, h, t)), mat); m.position.set(x, y, z); g.add(m); return m;
    }
    function rform(w, h, r) {
      const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.max(0.005, Math.min(r, w / 2 - 0.001, h / 2 - 0.001));
      s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false);
      s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false);
      s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false);
      s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI, false); return s;
    }
    // Rundbogen: Rechteck mit Halbkreis oben, Ursprung in der Mitte der Rechteck-Unterkante
    function bogen(w, h) {
      const s = new THREE.Shape(), a = w / 2; s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(a, h); s.absarc(0, h, a, 0, Math.PI, false); s.lineTo(-a, 0); return s;
    }
    // Rahmen eines Rundbogenfensters: Bogen mit Loch
    function bogenRing(w, h, d) {
      const s = bogen(w, h), a = w / 2 - d, hole = new THREE.Path();
      hole.moveTo(-a, d); hole.lineTo(a, d); hole.lineTo(a, h); hole.absarc(0, h, a, 0, Math.PI, false); hole.lineTo(-a, d); s.holes.push(hole); return s;
    }
    function ex(shape, tiefe, bev, mat, x, y, z, g = szene) {
      const geo = reg(new THREE.ExtrudeGeometry(shape, { depth: tiefe, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 8 }));
      geo.translate(0, 0, -tiefe / 2);
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m;
    }
    // Abgerundeter Kasten mit Bevel: Mass wie box(), Radius r an den Kanten
    function rbox(b, h, t, x, y, z, mat, r = 0.1, g = szene) {
      const bev = Math.min(0.03, t / 4, b / 4, h / 4);
      return ex(rform(b - 2 * bev, h - 2 * bev, r - bev), t - 2 * bev, bev, mat, x, y, z, g);
    }
    // Liegender Kasten mit runden Längskanten (Tischplatte, Pult): um X gedreht
    function rplatte(b, d, h, x, y, z, mat, r = 0.06) {
      const m = rbox(b, d, h, x, y, z, mat, r); m.rotation.x = -Math.PI / 2; return m;
    }

    await pause(); zeigeLaden(0.15, 'Die Bänke werden gerückt');

    /* ───────── Raum: Boden, Wände, Decke (Saal 14 × 26, Richterwand bei z = −8, Tür bei z = +13) ───────── */
    box(14, 0.2, 26, 0, -0.1, 2.5, mDunkel);
    box(14, 0.2, 26, 0, 7.1, 2.5, mDunkel);
    box(14, 7, 0.3, 0, 3.5, -8.1, mHolz);
    box(14, 7, 0.3, 0, 3.5, 13.1, mHolz);
    [-7.15, 7.15].forEach((x) => box(0.3, 7, 26, x, 3.5, 2.5, mHolz));
    [-6.95, 6.95].forEach((x) => box(0.2, 1.8, 26, x, 0.9, 2.5, mDunkel));      // Vertäfelung
    box(14, 1.8, 0.2, 0, 0.9, 12.95, mDunkel);
    // Mittelgang-Läufer: ein heller Streifen führt den Blick zum Richterstuhl
    box(1.5, 0.02, 20.5, 0, 0.011, 2.8, toon(FARBE.laeufer));
    // Runde Säulen zwischen den Fenstern, mit Sockel und Kapitell
    const saeule = reg(new THREE.CylinderGeometry(0.22, 0.26, 6.9, 20)), sockel = reg(new THREE.CylinderGeometry(0.34, 0.38, 0.3, 20)), kapitell = reg(new THREE.CylinderGeometry(0.36, 0.24, 0.3, 20));
    [-1, 1].forEach((s) => [-6, -0.5, 4, 9].forEach((z) => {
      const x = s * 6.62;
      [[saeule, 3.45, mHolz], [sockel, 0.15, mNuss], [kapitell, 6.85, mNuss]].forEach(([geo, y, mat]) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); szene.add(m); });
    }));
    // Tür hinten: Rundbogen
    ex(bogen(2.5, 2.4), 0.22, 0.05, mRahmen, 0, 0, 12.88);
    ex(bogen(2.0, 2.2), 0.1, 0.03, toon(FARBE.holz2), 0, 0.02, 12.78);
    box(2.0, 0.06, 0.1, 0, 0.03, 12.72, flach(FARBE.licht));

    /* ───────── Hohe Rundbogenfenster mit Lichtschächten ───────── */
    const strahlTex = verlauf();
    const strahlMat = new THREE.MeshBasicMaterial({ map: strahlTex, color: FARBE.fenster, transparent: true, opacity: 0.24, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    const fensterMat = flach(FARBE.fenster, { fog: false, side: THREE.DoubleSide });
    const fensterZ = [-3.5, 1.5, 6.5];
    [-1, 1].forEach((s) => fensterZ.forEach((z) => {
      const rot = s * -Math.PI / 2;
      const f = new THREE.Mesh(reg(new THREE.ShapeGeometry(bogen(1.5, 2.2), 12)), fensterMat); f.position.set(s * 6.98, 2.4, z); f.rotation.y = rot; szene.add(f);
      const rahmen = ex(bogenRing(1.7, 2.3, 0.1), 0.08, 0.02, mRahmen, s * 6.93, 2.35, z); rahmen.rotation.y = rot;
      // Kreuzsprosse
      box(0.06, 3.0, 0.06, s * 6.9, 3.4, z, mRahmen); box(0.06, 0.06, 1.5, s * 6.9, 3.7, z, mRahmen);
      const o = 0.8, v = new Float32Array([s * 6.9, 5.4, z - o, s * 6.9, 5.4, z + o, s * 2.6, 0.02, z + 2.6 + o, s * 2.6, 0.02, z + 2.6 - o]);
      const geo = reg(new THREE.BufferGeometry());
      geo.setAttribute('position', new THREE.BufferAttribute(v, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2));
      geo.setIndex([0, 2, 1, 0, 3, 2]); szene.add(new THREE.Mesh(geo, strahlMat));
    }));

    await pause(); zeigeLaden(0.3, 'Die Richterbank wird poliert');

    /* ───────── Richterbank, Stuhl, Zeugenstand, Tische, Bänke ───────── */
    rplatte(10, 3.2, 0.6, 0, 0.3, -6.4, mDunkel, 0.5);                        // Podest mit runden Ecken
    rbox(5.4, 1.1, 0.5, 0, 1.15, -5.1, mHolz, 0.2);                          // Front der Richterbank
    rplatte(8.4, 1.7, 0.16, 0, 1.78, -5.45, mBank, 0.35);                    // Pult: breite Holzplatte mit Maserung, darauf liegen im Bild die Papiere
    const schild = ex(rform(0.7, 0.5, 0.2), 0.04, 0.01, mMessing, 0, 1.15, -4.82);
    rplatte(11, 0.6, 0.3, 0, 1.97, -6.3, mBank, 0.25);                        // Kante der Bank direkt vor dem Stuhl: bleibt unten im Bild
    rplatte(1.3, 1.1, 0.2, 0, 1.0, -7.1, mPolster, 0.3);                      // Sitz
    ex(bogen(1.5, 2.2), 0.2, 0.05, mHolz, 0, 1.2, -7.7);                      // hohe, gerundete Lehne (Rundbogen)
    ex(bogen(1.1, 1.8), 0.08, 0.03, mPolster, 0, 1.5, -7.56);                 // Polster der Lehne
    [-0.7, 0.7].forEach((x) => rbox(0.18, 0.6, 1.0, x, 1.55, -7.1, mHolz, 0.08));
    // Hammer und Klangblock auf der Bank rechts (im Blickfeld, neben den Papieren). Schlag: anheben, fallen, Rückprall, ruhen.
    const klangblock = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 28)), mNuss); klangblock.position.set(-1.2, 1.9, -5.1); szene.add(klangblock);
    const blockRing = new THREE.Mesh(reg(new THREE.TorusGeometry(0.22, 0.012, 8, 32)), mMessing); blockRing.rotation.x = Math.PI / 2; blockRing.position.set(-1.2, 1.905, -5.1); szene.add(blockRing);
    const hammer = new THREE.Group(); hammer.position.set(-1.85, 2.02, -5.1); szene.add(hammer);       // Drehpunkt am Griffende, rechts vom Block
    const hk = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.085, 0.085, 0.34, 22)), mNuss); hk.position.set(0.66, 0, 0); hammer.add(hk);
    [-0.15, 0.15].forEach((d) => { const r = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.095, 0.095, 0.035, 22)), mMessing); r.position.set(0.66, d, 0); hammer.add(r); });
    const hs = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.026, 0.036, 0.66, 12)), mNuss); hs.rotation.z = Math.PI / 2; hs.position.set(0.33, 0, 0); hammer.add(hs);
    const hg = new THREE.Mesh(reg(new THREE.SphereGeometry(0.045, 12, 10)), mNuss); hg.position.set(-0.02, 0, 0); hammer.add(hg);
    hammer.rotation.z = 0;

    // Richter-Silhouette im Stuhl (Schattenriss wie die Figuren im Intro); verschwindet, wenn die Kamera seinen Platz einnimmt
    const mRichter = flach(FARBE.robe, { transparent: true });
    const richter = new THREE.Group(); richter.position.set(0, 1.1, -7.15); szene.add(richter);
    const torso = new THREE.Mesh(reg(new THREE.CapsuleGeometry(0.34, 0.7, 6, 16)), mRichter); torso.position.y = 0.95; torso.scale.set(1.15, 1, 0.8); richter.add(torso);
    const kopf = new THREE.Mesh(reg(new THREE.SphereGeometry(0.17, 18, 14)), mRichter); kopf.position.y = 1.78; richter.add(kopf);
    const barett = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.19, 0.2, 0.09, 18)), mRichter); barett.position.y = 1.96; richter.add(barett);

    // Zeugenstand rechts der Bank (rund)
    rplatte(1.8, 1.5, 0.2, 4.0, 0.1, -4.6, mDunkel, 0.45);
    rbox(1.6, 1.1, 0.12, 4.0, 0.75, -3.9, mHolz, 0.15);
    rbox(0.12, 1.1, 1.3, 3.2, 0.75, -4.6, mHolz, 0.05); rbox(0.12, 1.1, 1.3, 4.8, 0.75, -4.6, mHolz, 0.05);

    // Tische: Anklage links, Verteidigung rechts
    function tisch(x, z) {
      rplatte(2.8, 1.2, 0.1, x, 1.05, z, mTuch, 0.12);
      rbox(2.8, 0.9, 0.1, x, 0.5, z + 0.55, mHolz, 0.1); rbox(2.8, 0.9, 0.1, x, 0.5, z - 0.55, mHolz, 0.1);
      [-0.55, 0.55].forEach((d) => rplatte(0.7, 0.5, 0.1, x + d * 1.1, 0.5, z + 1.15, mNuss, 0.2));   // Stühle
    }
    tisch(-3.2, -1.2); tisch(3.2, -1.2);
    // Schranke mit Lücke im Mittelgang; runde Pfosten
    [-1, 1].forEach((s) => {
      const w = 5.6, x = s * (0.85 + w / 2);
      rbox(w, 1.0, 0.1, x, 0.5, 2.2, mHolz, 0.1); rplatte(w + 0.1, 0.25, 0.1, x, 1.02, 2.2, mDunkel, 0.1);
      const pf = new THREE.Mesh(reg(new THREE.CylinderGeometry(0.1, 0.12, 1.15, 14)), mNuss); pf.position.set(s * 0.85, 0.575, 2.2); szene.add(pf);
      const kn = new THREE.Mesh(reg(new THREE.SphereGeometry(0.13, 14, 10)), mMessing); kn.position.set(s * 0.85, 1.2, 2.2); szene.add(kn);
    });

    // Zuschauerbänke: zwei Blöcke, Mittelgang, runde Profile
    for (let r = 0; r < 5; r++) {
      const z = 4.4 + r * 1.7;
      [-3.9, 3.9].forEach((x) => {
        rplatte(4.8, 0.6, 0.1, x, 0.55, z, mHolz, 0.14);
        rbox(4.8, 1.0, 0.1, x, 0.95, z + 0.35, mHolz, 0.2);
        rbox(4.8, 0.5, 0.1, x, 0.25, z, mDunkel, 0.08);
      });
    }

    /* ───────── Staub im Lichtschacht und Staubwölkchen beim Hammerschlag ───────── */
    const punktTex = weichPunkt();
    const STAUB_N = 150, sp0 = new Float32Array(STAUB_N * 3), sp = new Float32Array(STAUB_N * 3);
    { let sd = 11; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < STAUB_N; i++) {
        const sd1 = r() < 0.5 ? -1 : 1, zf = [-3.5, 1.5, 6.5][Math.floor(r() * 3)], u = r(), v = (r() - 0.5) * 1.5;
        sp0[i * 3] = lerp(sd1 * 6.9, sd1 * 2.6, u); sp0[i * 3 + 1] = lerp(5.4, 0.3, u); sp0[i * 3 + 2] = zf + u * 2.6 + v;
      } }
    const staubGeo = reg(new THREE.BufferGeometry()); staubGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const staubMat = new THREE.PointsMaterial({ size: 0.07, map: punktTex, color: FARBE.fenster, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const staub = new THREE.Points(staubGeo, staubMat); staub.frustumCulled = false; szene.add(staub);
    const PUFF_N = 36, pp = new Float32Array(PUFF_N * 3), pv = new Float32Array(PUFF_N * 3);
    const puffGeo = reg(new THREE.BufferGeometry()); puffGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const puffMat = new THREE.PointsMaterial({ size: 0.16, map: punktTex, color: FARBE.licht, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    const puff = new THREE.Points(puffGeo, puffMat); puff.frustumCulled = false; szene.add(puff);
    let puffT = -1;
    function puffStart() {
      for (let i = 0; i < PUFF_N; i++) {
        const a = (i / PUFF_N) * Math.PI * 2 + i * 0.7, rr = 0.5 + ((i * 37) % 10) / 14;
        pp[i * 3] = -1.2; pp[i * 3 + 1] = 1.97; pp[i * 3 + 2] = -5.1;
        pv[i * 3] = Math.cos(a) * 0.5 * rr; pv[i * 3 + 1] = 0.25 + ((i * 13) % 10) / 40; pv[i * 3 + 2] = Math.sin(a) * 0.5 * rr;
      }
      puffT = 0;
    }

    await pause(); zeigeLaden(0.45, 'Das Licht wird gestellt');

    /* ───────── Licht: wenige Lampen, harte Toon-Stufen; Wechsel sanft und lang ───────── */
    szene.add(new THREE.HemisphereLight(0x8a5c46, 0x2a1810, 1.0));
    const mond = new THREE.DirectionalLight(FARBE.fenster, 0.8); mond.position.set(-8, 8, -2); szene.add(mond);
    function lampe(x, y, z) { const l = new THREE.PointLight(FARBE.licht, 0, 0, 1.6); l.position.set(x, y, z); szene.add(l); return l; }
    const lichter = { bank: lampe(0, 4.4, -4.8), anklage: lampe(-3.2, 3.6, -1.2), verteidigung: lampe(3.2, 3.6, -1.2), zeuge: lampe(4.0, 3.6, -4.4), saal: lampe(0, 5.2, 4) };
    const grund = { bank: 16, anklage: 11, verteidigung: 11, zeuge: 8, saal: 12 };
    const hell = 38;
    const ziel = { bank: 1, anklage: 0.6, verteidigung: 0.6, zeuge: 0.5, saal: 0.8 };
    const SCHRITT = {
      uebersicht: { bank: 1, anklage: 0.6, verteidigung: 0.6, zeuge: 0.5, saal: 0.9 },
      lesen: { bank: 1.1, anklage: 0.7, verteidigung: 0.7, zeuge: 0.4, saal: 0.8 },
      beweis: { bank: 0.6, anklage: 0.5, verteidigung: 0.5, zeuge: 1.7, saal: 0.7 },
      wahl: { bank: 0.6, anklage: 0.6, verteidigung: 1.6, zeuge: 0.4, saal: 0.7 },
      twist: { bank: 0.6, anklage: 1.3, verteidigung: 1.3, zeuge: 1.3, saal: 0.7 },
      fenster: { bank: 0.6, anklage: 1.6, verteidigung: 0.6, zeuge: 0.4, saal: 0.7 },
      verteilung: { bank: 0.6, anklage: 1.3, verteidigung: 1.3, zeuge: 0.4, saal: 0.8 },
      spruch: { bank: 1.9, anklage: 0.4, verteidigung: 0.4, zeuge: 0.3, saal: 0.6 },
      ende: { bank: 1.3, anklage: 0.6, verteidigung: 0.6, zeuge: 0.5, saal: 0.9 },
    };
    let hammerT = -1, blitz = 0;   // Sekunden seit dem Schlag; Lichtblitz klingt ab
    const cur = { bank: 1, anklage: 0.6, verteidigung: 0.6, zeuge: 0.5, saal: 0.8 };
    const onSchritt = (e) => { Object.assign(ziel, SCHRITT[e.detail && e.detail.typ] || SCHRITT.uebersicht); };
    let zuck = 0, aufgeschlagen = false;
    const onHammer = () => { hammerT = 0; aufgeschlagen = false; };
    document.addEventListener('tribunal-schritt', onSchritt);
    document.addEventListener('tribunal-hammer', onHammer);
    function setzeLicht(k, t) {
      Object.keys(lichter).forEach((n) => {
        cur[n] += (ziel[n] - cur[n]) * k;
        lichter[n].intensity = hell * cur[n] * (grund[n] / 8) * (1 + Math.sin(t * 2 + n.length) * 0.02 + blitz * 1.6);
      });
    }

    await pause(); zeigeLaden(0.6, 'Die Zuschauer nehmen Platz');

    /* ───────── Kamera: Tür → Mittelgang → über die Bank in den Stuhl → Blick in den Saal. Alles hängt nur an p. ───────── */
    const Z0 = 12.1, ZB = -0.8, ZS = -7.0, YS = 2.55;
    const MAXW = 3 * Math.PI / 180, mitt = { x: 0, y: 0 }, soll = { x: 0, y: 0 };
    const onMaus = (e) => { soll.x = (e.clientX / innerWidth - 0.5) * 2; soll.y = (e.clientY / innerHeight - 0.5) * 2; };
    const onNeigen = (e) => { if (e.gamma == null) return; soll.x = Math.max(-1, Math.min(1, e.gamma / 20)); soll.y = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 20)); };
    const pos = new THREE.Vector3(), blick = new THREE.Vector3();
    function kameraSetzen(p) {
      // Weg (Runde 3, scrollgesteuert): Tür → Mittelgang → in weitem Bogen über die Richterbank hinweg in den Stuhl.
      // Der Bogen hebt die Kamera über die Bankfront (sonst stünde man beim Scrollen vor einer vollen Holzwand) und senkt sie wieder in den Sitz.
      const gang = sat(p / 0.5);                            // Mittelgang, linear mit dem Scrollen
      const anstieg = glatt(0.5, 0.88, p);                  // Bogen über die Bank in den Stuhl
      const dreh = glatt(0.82, 1, p);                       // Wendung zum Saal: durchgehend, kein Schnitt
      const z = lerp(Z0, ZB, gang);
      pos.set(0, 1.72 + 0.35 * gang + (YS - 1.72 - 0.35) * anstieg + 1.05 * Math.sin(Math.PI * anstieg), lerp(z, ZS, anstieg));
      // Blickrichtung: erst zur Richterwand, dann dreht sie sich um 180° zum Saal
      const w = Math.PI * eio(dreh);
      const pitch = lerp(-0.04, -0.095, dreh) - 0.3 * Math.sin(Math.PI * anstieg) * (1 - dreh);
      const mix = glatt(0.97, 1, p);                         // Parallax nur im Sitzen
      const yaw = w + mitt.x * MAXW * mix, nick = pitch - mitt.y * MAXW * mix;
      blick.set(Math.sin(yaw) * Math.cos(nick), Math.sin(nick) + lerp(0.04, 0, anstieg), -Math.cos(yaw) * Math.cos(nick));
      pos.y -= zuck * Math.sin(zuck * Math.PI) * 0.035 * glatt(0.96, 1, p);
      kamera.position.copy(pos); kamera.lookAt(pos.x + blick.x * 10, pos.y + blick.y * 10, pos.z + blick.z * 10);
      const fov = lerp(54, 62, glatt(0.6, 1, p));
      if (Math.abs(kamera.fov - fov) > 0.01) { kamera.fov = fov; kamera.updateProjectionMatrix(); }
      // Der Tisch deckt unten den Rest des Bildes: der Blick wandert so, dass die Mitte des Saals im oberen Teil liegt
      const off = (1 - SAAL_ANTEIL) / 2 * glatt(0.7, 1, p);
      if (off > 0.001) kamera.setViewOffset(bw, bh, 0, off * bh, bw, bh); else kamera.clearViewOffset();
      richter.visible = p < 0.7; mRichter.opacity = 1 - glatt(0.5, 0.68, p);
    }

    /* ───────── Grösse, Schleife ───────── */
    let bw = 1, bh = 1;
    function masse() {
      bw = canvas.clientWidth || innerWidth; bh = canvas.clientHeight || innerHeight;
      renderer.setSize(bw, bh, false); kamera.aspect = bw / bh; kamera.updateProjectionMatrix();
    }
    const ro = new ResizeObserver(masse); ro.observe(canvas); masse();

    let pGlatt = festP ?? 0, zuletzt = performance.now(), gesamt = 0, msSchnitt = 16, zaehler = 0, kostePruefen = false, raf = 0;
    let tischA = -1, etikA = -1;
    aktuellesP = () => pGlatt; setzeP = (v) => { pGlatt = v; };
    const px = new Uint8Array(4);

    function bild(jetzt, einmal) {
      if (einmal !== true) {
        raf = requestAnimationFrame(bildSicher);
        const ms = jetzt - zuletzt;
        if (ms < 100) msSchnitt = msSchnitt * 0.92 + ms * 0.08;
        // Ruckelt es, sinkt die Auflösung stufenweise. Der Bildabstand allein täuscht (Stromsparmodus), darum wird bei Verdacht ein Bild wirklich ausgemessen.
        if (++zaehler > 45 && bereit) { zaehler = 0; kostePruefen = msSchnitt > 24 && skala > 0.6; }
      }
      const dt = Math.min(DT_MAX, Math.max(0, (jetzt - zuletzt) / 1000)); zuletzt = jetzt; gesamt += dt;
      // Die Fahrt hängt nur an einer Uhr, die mit geklemmtem Delta mitläuft (nicht am Scrollen, nicht an der Wanduhr)
      if (anim) {
        const ph = anim.phasen[anim.i]; anim.t += dt * 1000;
        const u = sat(anim.t / ph.ms);
        pGlatt = lerp(ph.von, ph.nach, ease(u));
        if (u >= 1) { pGlatt = ph.nach; if (++anim.i >= anim.phasen.length) ankunft(); else anim.t = 0; }
      } else if (festP === null) {
        // Scrollgesteuert: Ziel aus der Lage der Brücke, Lerp führt weich nach (nie ein Sprung, nie übersprungener Weg)
        const zst = Steuer.zustand(), g = gangMessen(), ziel = zst === 'zu' ? g.ziel : 1;
        pGlatt += (ziel - pGlatt) * (1 - Math.exp(-dt * (zst === 'zu' ? 6 : 3)));
        if (Math.abs(ziel - pGlatt) < 0.0004) pGlatt = ziel;
        gangVis = g.vis; gangP = g.ziel;
        if (zst === 'zu') {
          if (!Steuer.scharf() && g.ziel < 0.9) Steuer.scharfSetze(true);
          // Einlass: am Ende der Strecke, nur nach echter Eingabe, mit kurzem Verweilen (oder tief im Halteweg, damit ein Schwung nichts überspringt)
          const echt = performance.now() - nutzerT < 5000 && g.vis > 0.6 && bereit;
          if (echt && Steuer.scharf() && g.tiefe >= 1 && (pGlatt > 0.97 || g.tiefe > 1.1)) { dwell += dt; if (dwell > 0.3 || g.tiefe > 1.1) { dwell = 0; Steuer.setze('drin'); } } else dwell = 0;
          if (Steuer.zustand() === 'zu') { ov.classList.toggle('gang', g.vis > 0.002); ov.style.setProperty('--gv', g.vis.toFixed(3)); }
        }
      }
      const p = pGlatt;
      if (gpA < 0 || Math.abs(p - gpA) > 0.004) { gpA = p; sek.style.setProperty('--gp', p.toFixed(3)); }
      const en = (p > 0.93 && Steuer.zustand() === 'zu') ? 1 : 0; if (en !== endeA) { endeA = en; sek.classList.toggle('gs-ende', !!en); }
      mitt.x += (soll.x - mitt.x) * Math.min(dt * 2.5, 1); mitt.y += (soll.y - mitt.y) * Math.min(dt * 2.5, 1);
      if (hammerT >= 0) {
        // Anheben (0,35 s, weich), fallen (0,15 s, beschleunigend), Aufprall bei 0,5 s, kleiner Rückprall, ruhen
        hammerT += dt; let a;
        if (hammerT < 0.35) a = eio(hammerT / 0.35);
        else if (hammerT < 0.5) a = 1 - Math.pow((hammerT - 0.35) / 0.15, 2);
        else if (hammerT < 0.75) a = 0.12 * Math.sin(((hammerT - 0.5) / 0.25) * Math.PI);
        else a = 0;
        hammer.rotation.z = a * 1.0;
        if (!aufgeschlagen && hammerT >= 0.5) { aufgeschlagen = true; blitz = 1; zuck = 1; puffStart(); }
        if (hammerT > 0.8) { hammerT = -1; hammer.rotation.z = 0; }
      }
      if (zuck > 0) zuck = Math.max(0, zuck - dt * 4.5);
      if (puffT >= 0) {
        puffT += dt; const k = puffT / 1.1;
        for (let i = 0; i < PUFF_N; i++) { pp[i * 3] += pv[i * 3] * dt; pp[i * 3 + 1] += pv[i * 3 + 1] * dt; pp[i * 3 + 2] += pv[i * 3 + 2] * dt; pv[i * 3] *= 0.97; pv[i * 3 + 2] *= 0.97; }
        puffGeo.attributes.position.needsUpdate = true; puffMat.opacity = 0.7 * (1 - k) * (1 - k);
        if (k >= 1) { puffT = -1; puffMat.opacity = 0; }
      }
      // Staub treibt langsam im Lichtschacht
      for (let i = 0; i < STAUB_N; i++) {
        sp[i * 3] = sp0[i * 3] + Math.sin(gesamt * 0.21 + i) * 0.12; sp[i * 3 + 1] = sp0[i * 3 + 1] + Math.sin(gesamt * 0.17 + i * 1.7) * 0.18; sp[i * 3 + 2] = sp0[i * 3 + 2] + Math.cos(gesamt * 0.19 + i * 0.6) * 0.12;
      }
      staubGeo.attributes.position.needsUpdate = true;
      if (blitz > 0) blitz = Math.max(0, blitz - dt * 1.8);
      setzeLicht(Math.min(dt * 1.1, 1), gesamt);   // Lichtwechsel langsam und weich (rund 2 s)
      kameraSetzen(p);
      // DOM nur bei Änderung schreiben: Papiere und Aktendeckel blenden per CSS weich ein, sobald man fast sitzt
      const drin = Steuer.zustand() === 'drin', ti = drin && p > 0.88 ? 1 : 0; if (ti !== tischA) { tischA = ti; sek.classList.toggle('gs-tisch', !!ti); }
      const et = drin && p > 0.9 ? 1 : 0; if (et !== etikA) { etikA = et; sek.classList.toggle('gs-etikett', !!et); }
      if (kostePruefen && einmal !== true) {
        kostePruefen = false;
        const gl = renderer.getContext(), a = performance.now();
        renderer.render(szene, kamera); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        if (performance.now() - a > 13) { skala -= 0.12; renderer.setPixelRatio(pixelBasis * skala); masse(); }
        msSchnitt = 16;
      } else renderer.render(szene, kamera);
    }

    function bildSicher(jetzt) { try { bild(jetzt); } catch (e) { console.error('Saal:', e); fehler(); } }

    /* Vorwärmen: jede Station einmal unsichtbar rendern, damit Shader und Texturen jetzt übersetzt werden und nicht mitten im Scrollen */
    const merk = festP;
    const stationen = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.85, 0.95, 1];
    for (let i = 0; i < stationen.length; i++) {
      const sp = stationen[i]; pGlatt = sp; setzeLicht(1, 0); kameraSetzen(sp); renderer.render(szene, kamera);
      zeigeLaden(0.6 + 0.4 * (i + 1) / stationen.length, i > 5 ? 'Das Urteil wird vorbereitet' : 'Die Zuschauer nehmen Platz'); await pause();
    }
    pGlatt = festP ?? 0; kameraSetzen(pGlatt); zuletzt = performance.now(); setzeLicht(1, 0);
    bereit = true; laden.classList.add('fertig'); setTimeout(() => { laden.hidden = true; }, 900);

    /* Gezeichnet wird nur, solange der Saal offen ist */
    let frei = false, freiT = 0;   // Zeichenfläche nach 2 s Pause auf 1 px verkleinern: spart Grafikspeicher für den Rest der Seite
    const an = () => {
      clearTimeout(freiT); if (frei) { frei = false; masse(); }
      if (raf || document.hidden) return;
      zuletzt = performance.now(); raf = requestAnimationFrame(bildSicher);
      addEventListener('pointermove', onMaus, { passive: true }); addEventListener('deviceorientation', onNeigen, { passive: true });
    };
    const aus = () => { clearTimeout(freiT); freiT = setTimeout(() => { if (!raf) { frei = true; renderer.setSize(1, 1, false); } }, 2000); cancelAnimationFrame(raf); raf = 0; removeEventListener('pointermove', onMaus); removeEventListener('deviceorientation', onNeigen); };
    starteBild = an; stoppeBild = aus;
    const onSicht = () => { if (document.hidden) aus(); else if (Steuer.zustand() !== 'zu') an(); };
    document.addEventListener('visibilitychange', onSicht);
    abgleich();
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); abbauen(); abgleich(); });

    // Prüfstand wie im Intro: n Bilder am Stück, Millisekunden je Bild
    window.__saal = {
      bank(n = 40) {
        const gl = renderer.getContext(); bild(performance.now(), true); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        const t0 = performance.now(); for (let i = 0; i < n; i++) bild(t0 + i * 16.7, true);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return (performance.now() - t0) / n;
      },
      p: () => pGlatt, ms: () => msSchnitt, skala: () => skala, zustand: () => Steuer.zustand(),
    };

    aufraeumen = () => {
      aus(); ro.disconnect();
      document.removeEventListener('tribunal-schritt', onSchritt); document.removeEventListener('tribunal-hammer', onHammer); document.removeEventListener('visibilitychange', onSicht);
      removeEventListener('pointermove', onMaus); removeEventListener('deviceorientation', onNeigen);
      geos.forEach((g) => g.dispose());
      szene.traverse((o) => { if (o.material) { [].concat(o.material).forEach((m) => m.dispose()); } });
      strahlTex.dispose(); holzTex.dispose(); renderer.dispose(); renderer.forceContextLoss();
    };
  }
}

/* ───────── kleine Helfer ───────── */
function webglDa() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

// Holz: fast einfarbig mit feiner Maserung (die Farbe kommt vom Material)
function holz() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); g.fillStyle = '#d8d0c6'; g.fillRect(0, 0, 128, 128);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40; i++) { g.fillStyle = r() < 0.6 ? `rgba(60,40,25,${0.05 + r() * 0.1})` : `rgba(255,245,230,${0.04 + r() * 0.06})`; g.fillRect(r() * 128, 0, 0.6 + r() * 1.4, 128); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2);
  return t;
}

// Lichtstrahl: oben (am Fenster) hell, unten weich ausgeblendet, seitlich weiche Kanten
function verlauf() {
  const c = document.createElement('canvas'); c.width = 16; c.height = 64;
  const g = c.getContext('2d'), v = g.createLinearGradient(0, 0, 0, 64);
  v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(0.25, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = v; g.fillRect(0, 0, 16, 64);
  g.globalCompositeOperation = 'destination-in';
  const h = g.createLinearGradient(0, 0, 16, 0);
  h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(0.5, 'rgba(0,0,0,1)'); h.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = h; g.fillRect(0, 0, 16, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Bankholz: kräftigere, ruhige Maserung als Streifen mit Astdeutung (dunkles Nussholz)
function holzBank() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const g = c.getContext('2d'); g.fillStyle = '#c9bcae'; g.fillRect(0, 0, 256, 256);
  let s = 21; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) { const y = r() * 256, h = 0.8 + r() * 3.2; g.fillStyle = r() < 0.55 ? `rgba(40,26,16,${0.06 + r() * 0.16})` : `rgba(255,240,220,${0.04 + r() * 0.08})`; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + (r() - 0.5) * 8, 170, y + (r() - 0.5) * 8, 256, y + (r() - 0.5) * 3); g.lineTo(256, y + h); g.lineTo(0, y + h); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.45, 0.45); t.anisotropy = 4;
  return t;
}
function weichPunkt() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), v = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
