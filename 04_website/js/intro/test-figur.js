// Prüfseite für den Bibliothekar allein: dunkler Boden mit Raster, eine Kerze als Punktlicht, ruhige Kamera.
// Ablauf über p (Query ?p=…):  -0.5..0 Tür öffnen · 0..1 = 8 m Gehen · 1..1.5 Kerze nehmen · 1.5..2 Schieben · 2..3 Steigen.
// Ansicht über ?ansicht=seite|vorn|dreiviertel|kopf. Mit ?mess werden die Messwerte als Warnung ausgegeben (für schuss.mjs).
import * as THREE from 'three';
import { FARBE, toon, flach } from './stil.js';
import { ladeBibliothekar } from './bibliothekar.js';

const q = new URLSearchParams(location.search);
const ansicht = q.get('ansicht') || 'seite';
const sat = (x) => Math.min(1, Math.max(0, x));
const glatt = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, stencil: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25;
const scene = new THREE.Scene(); scene.background = new THREE.Color(FARBE.tinte);
const kamera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

// Boden: dunkles Holz, darüber ein feines Raster (0.5 m), damit man Rutschen sieht
const boden = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(new THREE.Color(FARBE.holz).multiplyScalar(0.55)));
boden.rotation.x = -Math.PI / 2; scene.add(boden);
const raster = new THREE.GridHelper(40, 80, 0x3c2a1e, 0x2a1d15); raster.position.y = 0.002; scene.add(raster);
scene.add(new THREE.HemisphereLight(0x2a3450, 0x0a0806, q.has('hell') ? 4 : 0.55));
// Nur zum Prüfen der Form: ?hell gibt ein neutrales Arbeitslicht dazu
if (q.has('hell')) { const d = new THREE.DirectionalLight(0xffffff, 2.5); d.position.set(4, 5, 6); scene.add(d); }

// Tisch und Kerze
const ZIEL = 4;
const ANLAUF = Number(q.get('anlauf') || 1.4);   // Meter Anlauf und Halt                         // Ende des Gangs (z)
const tisch = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.6), toon(FARBE.holz)); tisch.position.set(0.0, 0.82, ZIEL + 0.62); scene.add(tisch);
const tischBeine = [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]].map(([x, z]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.8, 0.05), toon(FARBE.holz)); b.position.set(x, 0.4, ZIEL + 0.62 + z); scene.add(b); return b; });
const kerze = new THREE.Group();
{ const teller = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.012, 20), toon(0x8a6a34)); teller.position.y = 0.006; kerze.add(teller);
  const stab = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.12, 12), flach(0xd9b98c)); stab.position.y = 0.072; kerze.add(stab);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 8), flach(0xffe0a8)); fl.scale.set(0.8, 1.9, 0.8); fl.position.y = 0.155; kerze.add(fl); }
const tischOrt = new THREE.Vector3(0.12, 0.845, ZIEL + 0.45);
const licht = new THREE.PointLight(FARBE.bernstein, 2.2, 0, 2); scene.add(licht);
// Türlicht weit hinten: Gegenlicht für die Kante
const tuer = new THREE.PointLight(0xffc890, q.has('tuerlicht') ? 40 : 14, 0, 2); tuer.position.set(0, 2.1, q.has('tuerlicht') ? -6.5 : -9); scene.add(tuer);

// Leiter für das Steigen
let leiter;
const flamme = new THREE.Vector3();
let B;
const info = document.getElementById('info');

function stelle(p, t) {
  const g = B.g;
  let schrittWeg, weg = 0, gang = 0, tragen = 0, steigen = 0, hoch = 0, aktion = null, u = 0, aw = 0;
  let z = -4;
  if (p < 0) { aktion = 'tuer'; u = sat((p + 0.5) / 0.5); aw = glatt(-0.5, -0.45, p) * glatt(0, -0.05, p); }
  else if (p <= 1) { weg = 8 * p; z = -4 + weg; ({ gang, schrittWeg } = B.gangAuf(weg, 0, 8, ANLAUF)); }
  else { z = 4; weg = 8; schrittWeg = B.gangAuf(8, 0, 8, ANLAUF).schrittWeg; }
  if (p > 1 && p <= 1.5) { aktion = 'nimm'; u = (p - 1) / 0.5; aw = glatt(1, 1.1, p) * glatt(1.5, 1.42, p); }
  if (p > 1.5 && p <= 2) { aktion = 'schieb'; u = (p - 1.5) / 0.5; aw = glatt(1.5, 1.54, p) * glatt(2, 1.96, p); }
  if (p > 2) { steigen = glatt(2, 2.1, p); hoch = Math.max(0, (p - 2.1) / 0.9) * 2.27; }
  const mitKerze = q.has('tragen') && p >= 0 && p <= 1;
  const genommen = p > 1 + 0.5 * B.griff.u || mitKerze;
  tragen = genommen ? glatt(1.3, 1.45, p) * (1 - glatt(1.5, 1.55, p) * (p < 2 ? 1 : 0)) : 0;
  if (p > 2) tragen = 0;
  if (mitKerze) tragen = 1;
  // die Leiter steht 1.6 m links vom Tisch, damit beide frei im Bild stehen
  const fx = p > 2 ? -1.6 * glatt(2, 2.0001, p) : 0;
  // Auf der Leiter wie in main.js: 15° schräg, er steht 0.157 m hinter der untersten Sprosse und lehnt sich um die Füsse an
  const LN = 0.268, zL = ZIEL + 0.4;
  const zFig = p > 2 ? zL + LN * 0.144 - 0.157 + LN * hoch * steigen : z;
  g.position.set(fx, 0, p > 2 ? zFig : z); g.rotation.set(0, 0, 0);
  if (p > 2) {
    const pv = new THREE.Vector3(0, hoch * steigen, 0.1), a = new THREE.Vector3(), b = new THREE.Vector3();
    g.updateMatrixWorld(true); a.copy(pv); g.localToWorld(a); g.rotation.x = 0.2 * steigen; g.updateMatrixWorld(true); b.copy(pv); g.localToWorld(b); g.position.add(a.sub(b));
  }
  B.pose({ weg, gang, tragen, steigen, hoch, t, schrittWeg });
  if (aktion) B.aktion(aktion, u, aw);
  if (p > 2) {
    const k0 = (hoch * steigen + 1.2 - 0.012) / 0.379, kf = Math.floor(k0), yT = 0.012 + 0.379 * (kf + glatt(0.5, 0.95, k0 - kf));
    B.greif('r', new THREE.Vector3(fx - 0.17, yT, zL + LN * yT), steigen * glatt(0.02, 0.15, hoch));
    const h = new THREE.Vector3(0.36, 1.42, 0.1); g.localToWorld(h); B.greif('l', h, steigen);
  }
  if (genommen && p <= 2) { if (kerze.parent !== B.kerzenAnker) B.kerzenAnker.add(kerze); kerze.position.set(0, 0, 0); }
  else { if (kerze.parent !== scene) scene.add(kerze); kerze.position.copy(tischOrt); }
  if (leiter) { leiter.visible = p > 1.9; leiter.position.set(-1.6, 0, zL); leiter.rotation.x = 0.262; }
  kerze.updateMatrixWorld(true);
  flamme.set(0, 0.16, 0); kerze.localToWorld(flamme);
  licht.position.copy(flamme);
  licht.intensity = kerze.parent === scene ? 2.2 : 1.1;   // in der Hand nah am Gesicht: schwächer, sonst brennt der Bart aus
  // ?tuerlicht: Kante und Schatten vom Türlicht hinter ihm (das Bild, wenn er uns entgegenkommt)
  const quelle = q.has('tuerlicht') ? tuer.position : flamme;
  B.kante(quelle, 0.9);
  B.schatten(quelle, 1, q.has('tuerlicht') ? 5.5 : 4.5);
  // Kamera
  const fz = z, fy = 0.95 + hoch * steigen;
  if (ansicht === 'vorn') { kamera.position.set(0.25, 1.25 + fy - 0.95, fz + 4.6); kamera.lookAt(0, fy, fz); }
  else if (ansicht === 'dreiviertel') { kamera.position.set(3.3, 1.35 + fy - 0.95, fz + 3.3); kamera.lookAt(0, fy, fz); }
  else if (ansicht === 'kopf') { kamera.position.set(0.35, 1.62, fz + 1.3); kamera.lookAt(0, 1.55, fz); kamera.fov = 22; kamera.updateProjectionMatrix(); }
  else if (ansicht === 'kopfseite') { kamera.position.set(1.4, 1.6, fz + 0.1); kamera.lookAt(0, 1.55, fz); kamera.fov = 22; kamera.updateProjectionMatrix(); }
  else if (ansicht === 'ruecken') { kamera.position.set(-1.5, 1.3 + fy - 0.95, fz - 4.0); kamera.lookAt(0, fy, fz); }
  else { kamera.position.set(5.8, 1.0 + fy - 0.95, fz); kamera.lookAt(0, fy, fz); }
  // seitlich der Figur folgen (beim Steigen steht sie neben dem Tisch)
  kamera.position.x += fx; { const m = new THREE.Vector3(); kamera.getWorldDirection(m); kamera.lookAt(kamera.position.x + m.x, kamera.position.y + m.y, kamera.position.z + m.z); }
  info.textContent = `p ${p.toFixed(3)}  weg ${weg.toFixed(2)} m  gang ${gang.toFixed(2)}  ${aktion || ''}`;
}

let pFest = Number(q.get('p') || 0), tFest = Number(q.get('t') || 3);
function masse() { renderer.setSize(innerWidth, innerHeight, false); kamera.aspect = innerWidth / innerHeight; kamera.updateProjectionMatrix(); }
function bild() { stelle(pFest, tFest); renderer.render(scene, kamera); }

try {
  B = await ladeBibliothekar();
  scene.add(B.g);
  // Kerze genau dorthin stellen, wo die linke Hand beim Nehmen zugreift; der Tisch steht darunter
  tischOrt.copy(B.griff.ort).add(new THREE.Vector3(0, 0.02, ZIEL));
  tisch.position.set(tischOrt.x + 0.25, tischOrt.y - 0.025, tischOrt.z + 0.12);
  tischBeine.forEach((b, i) => { b.scale.y = (tischOrt.y - 0.05) / 0.8; b.position.set(tisch.position.x + (i % 2 ? 0.55 : -0.55), (tischOrt.y - 0.05) / 2, tisch.position.z + (i < 2 ? -0.25 : 0.25)); });
  { const holz = toon(FARBE.holz), l = new THREE.Group();
    for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.6, 0.05), holz); h.position.set(s * 0.28, 1.8 / Math.cos(0.262) * 1.0, 0); h.scale.y = 1 / Math.cos(0.262); l.add(h); }
    for (let y = 0.012 + 0.379; y < 3.5; y += 0.379) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.56, 8), holz); s.rotation.z = Math.PI / 2; s.position.set(0, y / Math.cos(0.262), 0); l.add(s); }
    leiter = l; scene.add(l); }
  masse(); addEventListener('resize', masse);
  if (q.has('mess')) console.warn('MESSUNG ' + JSON.stringify(B.messung) + ' schritt ' + B.schritt.toFixed(3) + ' leiterAbstand ' + B.leiterAbstand.toFixed(3) + ' sprosse ' + B.sprosse.toFixed(3));
  const bank = (n = 40) => {
    const gl = renderer.getContext(), px = new Uint8Array(4);
    bild(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const t0 = performance.now();
    for (let i = 0; i < n; i++) { tFest += 1 / 60; bild(); }
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    return (performance.now() - t0) / n;
  };
  window.__intro = { fest: (p) => { pFest = p; bild(); }, renderer, bank, B, scene, kamera };
  const lauf = () => { bild(); requestAnimationFrame(lauf); };
  lauf();
  if (q.has('mess')) {
    // Rutschen des Standfusses über den ganzen Gang (auch Anlauf und Halt), in Weltkoordinaten
    const v = new THREE.Vector3(), erg = {};
    for (const [name, a, b] of [['anlauf', 0, ANLAUF / 8], ['mitte', ANLAUF / 8, 1 - ANLAUF / 8], ['halt', 1 - ANLAUF / 8, 1]]) {
      let max = 0;
      for (const seite of ['l', 'r']) {
        const bahn = [];
        const M = Math.round((b - a) * 4000); for (let i = 0; i <= M; i++) { stelle(a + (b - a) * i / M, 3); B.g.updateMatrixWorld(true); B.knochen['foot_' + seite].getWorldPosition(v); bahn.push(v.clone()); }
        const yMin = Math.min(...bahn.map((x) => x.y)); let lauf = null;
        for (const x of bahn) { if (x.y < yMin + 0.012) { if (!lauf) lauf = { a: x.z, b: x.z, c: x.x, d: x.x }; lauf.a = Math.min(lauf.a, x.z); lauf.b = Math.max(lauf.b, x.z); lauf.c = Math.min(lauf.c, x.x); lauf.d = Math.max(lauf.d, x.x); max = Math.max(max, Math.hypot(lauf.b - lauf.a, lauf.d - lauf.c)); } else { lauf = null; } }
      }
      erg[name] = +(max * 100).toFixed(2);
    }
    console.warn('RUTSCHEN cm ' + JSON.stringify(erg));
  }
  if (q.has('mess')) console.warn('ZEICHEN ' + renderer.info.render.calls + ' DREIECKE ' + renderer.info.render.triangles);
  window.__bereit = true;
} catch (e) {
  console.error('Figur: ' + (e && e.stack || e));
}
