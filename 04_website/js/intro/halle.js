// Die Bibliothek im Stil «Schattenriss bei Kerzenlicht»: Halle, Regale, Bücher, Galerien, Oberlicht, Tür, Tisch, Leiter, Staub.
// Alles Unbewegte wird beim Bau je Material zu einem einzigen Netz verschmolzen (statt Hunderter Einzelteile): so bleibt
// die ganze Halle bei rund drei Dutzend Zeichenaufrufen. Licht gibt es nur von der Kerze, vom Türspalt und als kühles
// Himmelslicht; Lampen und Lichtschächte sind Sprites und durchscheinende Flächen.
import * as THREE from 'three';
import { mergeGeometries } from '../../vendor/three/utils/BufferGeometryUtils.js';
import { FARBE, LEDERTOENE, toon, flach, ringLicht } from './stil.js';

export const H = {
  halbB: 7, zHinten: -16, zVorn: 18, etageH: 5.2, etagen: 4,
  regalX: 6.4, jochStart: -15.5, jochTeil: 2.9, jochInnen: 2.6, joche: 11,
  reihen: 6, reiheAb: 0.3, reiheH: 0.74,
};
H.laenge = H.joche * H.jochTeil + 0.3;
H.zMitte = H.jochStart + H.laenge / 2;

// Der Platz des gelben Buchs: linke Wand, unterste Etage, fünftes Brett.
export const ZIEL = (() => {
  const joch = 4, reihe = 4;
  const z0 = H.jochStart + joch * H.jochTeil + 0.3;
  const zm = z0 + H.jochInnen / 2;
  return { joch, reihe, x: -H.regalX, y: H.reiheAb + reihe * H.reiheH + 0.02, z: zm, z0: zm - 0.62, z1: zm + 0.62 };
})();

export const LEITER = { fussX: -5.0, neig: 0.268, winkel: 0.262, hoehe: 4.85, startZ: -6.5 };

export function zufall(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Lichtstufen der Halle (siehe ringLicht in stil.js): 1.4 Ringe je Halbierung, äusserster Ring rund 10 m um die Kerze;
// das Himmelslicht wird nahe der Kamera dunkler, damit vorn Schattenrisse stehen.
const RING = { dichte: 1.4, rand: 0.68, vorn: 0.75, vornBis: 9 };
const ring = (mat) => ringLicht(mat, RING);

function leinwand(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function textur(c, rx = 1, ry = 1) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 8;
  return t;
}
const fest = (t) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ---------- Texturen: hell und ruhig, die Farbe kommt vom Material (Palette aus stil.js) ----------

// Holz: fast einfarbig, nur feine Maserung. Im Toon-Licht soll die Form sprechen, nicht die Textur.
function holzTextur(rnd, rx, ry) {
  const [c, g] = leinwand(256, 256);
  g.fillStyle = '#d8d0c6'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) {
    g.fillStyle = rnd() < 0.6 ? `rgba(60,40,25,${0.05 + rnd() * 0.1})` : `rgba(255,245,230,${0.04 + rnd() * 0.06})`;
    g.fillRect(rnd() * 256, 0, 0.6 + rnd() * 1.6, 256);
  }
  return textur(c, rx, ry);
}

// Fischgrat-Parkett als grafisches Muster: zwei Stabrichtungen, zwei Helligkeiten, klare dunkle Fugen.
// Die Richtung, die zur Kamera hin glänzt, ist heller, die andere dunkler: daran liest man das Muster auch von weitem.
function parkettFischgrat(rnd) {
  const [c, g] = leinwand(512, 512);
  const cw = 64, ph = 32;
  g.fillStyle = '#1d140e'; g.fillRect(0, 0, 512, 512);
  for (let col = 0; col < 8; col++) {
    const x0 = col * cw, dir = col % 2 ? 1 : -1;
    for (let k = -3; k < 19; k++) {
      const y = k * ph;
      const ya = dir > 0 ? y : y + cw, yb = dir > 0 ? y + cw : y;
      const basis = dir > 0 ? 226 : 176, v = (rnd() - 0.5) * 16;
      const r = basis + v, gg = (basis + v) * 0.95, b = (basis + v) * 0.88;
      g.beginPath(); g.moveTo(x0 + 1.2, ya + 1.2); g.lineTo(x0 + cw - 1.2, yb + 1.2); g.lineTo(x0 + cw - 1.2, yb + ph - 1.2); g.lineTo(x0 + 1.2, ya + ph - 1.2); g.closePath();
      g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`; g.fill();
      g.save(); g.clip();
      for (let i = 0; i < 4; i++) {
        const o = rnd() * ph;
        g.strokeStyle = `rgba(40,25,15,${0.05 + rnd() * 0.07})`; g.lineWidth = 0.8 + rnd();
        g.beginPath(); g.moveTo(x0, ya + o); g.lineTo(x0 + cw, yb + o); g.stroke();
      }
      g.restore();
    }
  }
  return textur(c, 14 / 3.6, 10);
}

// Bronze-Einlage unter dem Lesetisch: ein Kompassstern, gedämpft (das einzige gesättigte Gelb gehört dem Buch).
function sternTextur() {
  const [c, g] = leinwand(1024, 1024);
  g.translate(512, 512);
  g.fillStyle = '#2a211b'; g.beginPath(); g.arc(0, 0, 510, 0, 7); g.fill();
  const ring = (r, b, f) => { g.strokeStyle = f; g.lineWidth = b; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); };
  ring(498, 10, '#b59a72'); ring(470, 3, '#8a7458'); ring(404, 26, '#3a2e25'); ring(388, 3, '#b59a72'); ring(420, 3, '#b59a72');
  for (let i = 0; i < 64; i++) { g.save(); g.rotate(i * Math.PI / 32); g.fillStyle = i % 4 ? '#8a7458' : '#c9b08a'; g.fillRect(-1.5, -460, 3, i % 4 ? 16 : 34); g.restore(); }
  const zacke = (lang, breit, w) => {
    g.save(); g.rotate(w);
    g.fillStyle = '#a8946f'; g.beginPath(); g.moveTo(0, -lang); g.lineTo(-breit, 0); g.lineTo(0, 0); g.closePath(); g.fill();
    g.fillStyle = '#5a4a38'; g.beginPath(); g.moveTo(0, -lang); g.lineTo(breit, 0); g.lineTo(0, 0); g.closePath(); g.fill();
    g.restore();
  };
  for (let i = 0; i < 16; i++) if (i % 2) zacke(250, 34, i * Math.PI / 8);
  for (let i = 0; i < 8; i++) if (i % 2) zacke(330, 50, i * Math.PI / 4);
  for (let i = 0; i < 4; i++) zacke(382, 66, i * Math.PI / 2);
  ring(92, 5, '#b59a72'); g.fillStyle = '#2a211b'; g.beginPath(); g.arc(0, 0, 60, 0, 7); g.fill(); ring(60, 3, '#c9b08a');
  return fest(textur(c));
}

// Kassettendecke: ruhige Felder in zwei Tönen.
function deckeTextur() {
  const [c, g] = leinwand(128, 128);
  g.fillStyle = '#b8aea2'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#6e655c'; g.fillRect(12, 12, 104, 104);
  g.fillStyle = '#4a433c'; g.fillRect(24, 24, 80, 80);
  return textur(c, 12, 14);
}

function globusTextur(rnd) {
  const [c, g] = leinwand(512, 256);
  g.fillStyle = '#3e3a32'; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 30; i++) {
    const x = rnd() * 512, y = 40 + rnd() * 176, r = 14 + rnd() * 46;
    g.fillStyle = `rgba(140,126,100,${0.5 + rnd() * 0.4})`;
    g.beginPath(); g.ellipse(x, y, r * (0.7 + rnd()), r * (0.4 + rnd() * 0.5), rnd() * 3, 0, 7); g.fill();
  }
  g.strokeStyle = 'rgba(30,24,16,.5)'; g.lineWidth = 1.2;
  for (let x = 0; x < 512; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }
  for (let y = 0; y < 256; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  return textur(c);
}

// Drei Rückenmuster nebeneinander in einer Textur (die Instanz wählt eines): Bünde, Titelfeld, Kopf und Fuss.
// Hell gehalten: der Lederton kommt als Instanzfarbe dazu, die Linien werden zu dunklerem oder hellerem Leder.
function rueckenAtlas(rnd) {
  const [c, g] = leinwand(192, 256);
  for (let v = 0; v < 3; v++) {
    const x0 = v * 64;
    g.fillStyle = '#d4ccc2'; g.fillRect(x0, 0, 64, 256);
    // Rundung des Rückens als zwei harte Stufen statt Verlauf
    g.fillStyle = 'rgba(0,0,0,.32)'; g.fillRect(x0, 0, 7, 256); g.fillRect(x0 + 57, 0, 7, 256);
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x0 + 7, 0, 6, 256); g.fillRect(x0 + 51, 0, 6, 256);
    const hell = 'rgba(255,240,215,.55)', dunkel = 'rgba(20,10,5,.5)';
    if (v === 0) {
      for (const y of [30, 214]) { g.fillStyle = hell; g.fillRect(x0 + 6, y, 52, 2); g.fillRect(x0 + 6, y + 6, 52, 2); }
      g.fillStyle = dunkel; g.fillRect(x0 + 10, 66, 44, 34);
      g.fillStyle = hell; g.fillRect(x0 + 16, 78, 32, 2); g.fillRect(x0 + 20, 86, 24, 2);
    } else if (v === 1) {
      for (const y of [44, 100, 156, 212]) { g.fillStyle = dunkel; g.fillRect(x0, y, 64, 7); g.fillStyle = hell; g.fillRect(x0, y - 2, 64, 2); }
      g.fillStyle = hell; g.fillRect(x0 + 14, 66, 36, 2); g.fillRect(x0 + 18, 74, 28, 2);
    } else {
      g.fillStyle = dunkel; g.fillRect(x0, 0, 64, 22); g.fillRect(x0, 234, 64, 22);
      g.fillStyle = hell; g.fillRect(x0 + 6, 46, 52, 2); g.fillRect(x0 + 6, 124, 52, 2);
    }
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.1})`; g.fillRect(x0 + rnd() * 64, rnd() * 256, 2, 2); }
  }
  return fest(textur(c));
}

// Schein einer Flamme in harten Stufen: heller Kern, zwei Höfe. Wie gedruckt statt wie eine Kameralinse.
function glimmTextur() {
  const [c, g] = leinwand(128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  const s = [[0, 'rgba(255,238,205,1)'], [0.085, 'rgba(255,224,176,1)'], [0.105, 'rgba(255,170,92,.5)'], [0.27, 'rgba(255,150,70,.36)'],
    [0.29, 'rgba(255,140,60,.13)'], [0.6, 'rgba(255,128,50,.07)'], [0.63, 'rgba(255,120,40,0)'], [1, 'rgba(255,120,40,0)']];
  for (const [o, f] of s) gr.addColorStop(o, f);
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Durchscheinende Lichtfläche mit drei harten Helligkeitsstufen entlang v und weichem Rand entlang u.
function stufenTextur(stufen, rand = 0.12) {
  const [c, g] = leinwand(64, 256);
  const img = g.createImageData(64, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) {
    const v = y / 255, u = x / 63;
    let a = 0;
    for (const [bis, wert] of stufen) if (v <= bis) { a = wert; break; }
    const kante = Math.min(1, Math.min(u, 1 - u) / rand);
    const i = (y * 64 + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.round(255 * a * kante);
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// Lichtbahn der offenen Tür: ein Trapez, das sich zum Betrachter hin öffnet und in drei Stufen ausläuft.
function bahnTextur() {
  const [c, g] = leinwand(256, 512);
  const stufen = [[0, 0.33, 1.0], [0.33, 0.62, 0.5], [0.62, 1.0, 0.2]];
  for (const [v0, v1, a] of stufen) {
    const breite = (v) => 0.15 + 0.3 * v;   // halbe Breite in u, unten (v=0) an der Tür
    g.fillStyle = `rgba(255,128,40,${a})`;
    g.beginPath();
    g.moveTo(128 - breite(v0) * 256, v0 * 512); g.lineTo(128 + breite(v0) * 256, v0 * 512);
    g.lineTo(128 + breite(v1) * 256, v1 * 512); g.lineTo(128 - breite(v1) * 256, v1 * 512); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return fest(t);
}

// Unbeleuchtete Fläche, die heller als Weiss leuchten darf (Türspalt): der Faktor hebt sie über die Tonkurve.
function leuchte(mat, faktor) {
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight *= ${faktor.toFixed(2)};\n#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'leuchte' + faktor;
  return mat;
}

// ---------- Bauhilfe: Teile sammeln, am Ende je Material verschmelzen ----------
function sammler() {
  const ablage = new Map(), d = new THREE.Object3D();
  const lege = (mat, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, ord = 'XYZ', eltern = null) => {
    d.position.set(x, y, z); d.rotation.set(rx, ry, rz, ord); d.updateMatrix();
    const gg = geo.clone(); gg.applyMatrix4(d.matrix); if (eltern) gg.applyMatrix4(eltern);
    if (!ablage.has(mat)) ablage.set(mat, []);
    ablage.get(mat).push(gg);
  };
  const box = (mat, w, h, dd, x, y, z, rx, ry, rz, ord, eltern) => lege(mat, new THREE.BoxGeometry(w, h, dd), x, y, z, rx, ry, rz, ord, eltern);
  const fertig = (eltern) => {
    for (const [mat, liste] of ablage) {
      const m = new THREE.Mesh(mergeGeometries(liste), mat);
      liste.forEach((x) => x.dispose());
      eltern.add(m);
    }
    ablage.clear();
  };
  return { lege, box, fertig };
}

// ---------- Bücher: eine einzige Instanzen-Gruppe für alle Rücken der Halle ----------
function baueBuecher(gruppe, rnd, extra) {
  const liste = [];
  const toene = LEDERTOENE.map((c) => new THREE.Color(c));
  // Bücher stehen in Reihen derselben Ausgabe (gleicher Ton, ähnliche Höhe): das wirkt ruhig und geordnet statt bunt.
  let reiheRest = 0, ton = 0, hoeheBasis = 0.5, muster = 0;
  const naechstes = () => {
    if (reiheRest-- <= 0) {
      reiheRest = 2 + (rnd() * 9 | 0); ton = (rnd() * toene.length) | 0; hoeheBasis = 0.4 + rnd() * 0.24; muster = (rnd() * 3) | 0;
    }
    return { f: toene[ton].clone().multiplyScalar(0.82 + rnd() * 0.3), h: hoeheBasis + (rnd() - 0.5) * 0.05, v: muster };
  };
  for (const seite of [-1, 1]) for (let et = 0; et < H.etagen; et++) for (let j = 0; j < H.joche; j++) for (let r = 0; r < H.reihen; r++) {
    const zA = H.jochStart + j * H.jochTeil + 0.32, zE = zA + H.jochInnen - 0.04;
    const yB = et * H.etageH + H.reiheAb + r * H.reiheH + 0.02;
    const amZiel = seite === -1 && et === 0 && j === ZIEL.joch && r === ZIEL.reihe;
    let z = zA;
    while (z < zE - 0.04) {
      if (amZiel && z > ZIEL.z0 - 0.11 && z < ZIEL.z1) { z = ZIEL.z1; continue; }
      if (rnd() < 0.025) { z += 0.08 + rnd() * 0.3; reiheRest = 0; continue; }
      const d = 0.04 + rnd() * 0.055;
      if (z + d > zE) break;
      const b = naechstes(), tiefe = 0.3 + rnd() * 0.1;
      liste.push({ x: seite * (H.regalX + 0.04 + rnd() * 0.02 + tiefe / 2), y: yB + b.h / 2, z: z + d / 2, sx: tiefe, sy: b.h, sz: d,
        rx: rnd() < 0.03 ? (rnd() - 0.5) * 0.3 : 0, ry: 0, f: b.f, v: b.v });
      z += d + 0.004;
    }
  }
  // Stirnwand: Buchrücken schauen nach vorn in die Halle
  const felder = [[-6.25, -3.75], [-3.7, -1.2], [1.2, 3.7], [3.75, 6.25]];
  for (let et = 0; et < H.etagen; et++) for (const [xa, xe] of (et === 0 ? felder : [...felder, [-1.08, 1.08]])) for (let r = 0; r < H.reihen; r++) {
    const yB = et * H.etageH + H.reiheAb + r * H.reiheH + 0.02;
    let x = xa + 0.03;
    while (x < xe - 0.07) {
      if (rnd() < 0.025) { x += 0.08 + rnd() * 0.3; reiheRest = 0; continue; }
      const d = 0.04 + rnd() * 0.055;
      if (x + d > xe - 0.03) break;
      const b = naechstes(), tiefe = 0.3 + rnd() * 0.1;
      liste.push({ x: x + d / 2, y: yB + b.h / 2, z: H.zHinten + 0.5 - rnd() * 0.02 - tiefe / 2, sx: d, sy: b.h, sz: tiefe, rx: 0, ry: 0, f: b.f, v: b.v });
      x += d + 0.004;
    }
  }
  for (const e of extra) liste.push({ ...e, f: toene[e.ton % toene.length].clone().multiplyScalar(0.8 + rnd() * 0.3), v: (rnd() * 3) | 0 });

  const geo = new THREE.BoxGeometry(1, 1, 1);
  const wahl = new Float32Array(liste.length);
  const mat = toon(0xffffff, { map: rueckenAtlas(rnd) });
  // Die Instanz wählt eines der drei Rückenmuster im Atlas.
  mat.onBeforeCompile = (s) => {
    s.vertexShader = 'attribute float aMuster;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv.x = (clamp(vMapUv.x, 0.02, 0.98) + aMuster) / 3.0;\n#endif');
  };
  ring(mat);
  mat.customProgramCacheKey = () => 'buecher';
  const im = new THREE.InstancedMesh(geo, mat, liste.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3();
  liste.forEach((b, i) => {
    e.set(b.rx, b.ry, 0); q.setFromEuler(e); p.set(b.x, b.y, b.z); s.set(b.sx, b.sy, b.sz);
    m4.compose(p, q, s); im.setMatrixAt(i, m4); im.setColorAt(i, b.f); wahl[i] = b.v;
  });
  geo.setAttribute('aMuster', new THREE.InstancedBufferAttribute(wahl, 1));
  gruppe.add(im);
  return liste.length;
}

export function baueHalle(scene) {
  const rnd = zufall(1844);
  const g = new THREE.Group(); scene.add(g);
  const S = sammler();
  const HOCH = H.etagen * H.etageH;

  const holz = ring(toon(FARBE.holz, { map: holzTextur(rnd, 1, 2) }));
  const holzQuer = ring(toon(FARBE.holz, { map: holzTextur(rnd, 6, 1) }));
  const holzDunkel = ring(toon(new THREE.Color(FARBE.holz).multiplyScalar(0.55)));
  const tinte = flach(FARBE.tinte);                          // Regalrückwände: hinter den Büchern ist es schwarz
  const stein = ring(toon(FARBE.stein));
  const messing = ring(toon(new THREE.Color(FARBE.messing).multiplyScalar(0.7)));
  const eisen = ring(toon(FARBE.mantel));
  const papier = ring(toon(FARBE.papier));
  const leder = ring(toon(LEDERTOENE[3]));

  // Schwebestaub zuerst: seine Uniforms (Kerzenort, Zeit, Flackern) setzt main.js in jedem Bild,
  // Boden, Wandleuchten und Glanz lesen dieselben Objekte mit, ohne dass main.js davon wissen muss.
  const staubU = { uT: { value: 0 }, uLicht: { value: new THREE.Vector3(0.14, 1.0, -0.36) }, uPx: { value: 10 }, uKraft: { value: 1 } };

  // ---------- Boden: Fischgrat-Parkett, Glanzstreifen der Kerze, Bronze-Stern unter dem Tisch ----------
  const bodenMat = toon(FARBE.holz, { map: parkettFischgrat(rnd) });
  bodenMat.onBeforeCompile = (s) => {
    s.uniforms.uKerze = staubU.uLicht; s.uniforms.uKraft = staubU.uKraft;
    s.vertexShader = 'varying vec3 vWelt;\n' + s.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWelt = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    // Glanzstreifen: die Spiegelung der Flamme im gewachsten Holz, in zwei harten Stufen, unterbrochen von den Fugen.
    s.fragmentShader = 'uniform vec3 uKerze; uniform float uKraft; varying vec3 vWelt;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `{
      vec3 zuK = normalize(cameraPosition - vWelt) + normalize(uKerze - vWelt);
      float hy = normalize(zuK).y;
      float gl = pow(max(hy, 0.0), 50.0);
      float dk = distance(uKerze, vWelt);
      gl *= 3.0 / (1.0 + dk * dk * 0.15);
      float w = fwidth(gl) + 1e-4;
      float stufe = 0.4 * smoothstep(0.1 - w, 0.1 + w, gl) + 0.6 * smoothstep(0.45 - w, 0.45 + w, gl);
      float fuge = smoothstep(0.08, 0.2, diffuseColor.r);
      // Justin (17.11.): die hellen Glanzstreifen auf dem Parkett stören, darum aus. Wert auf 0 statt Code löschen, falls er sie mal zurückwill.
      outgoingLight += vec3(1.0, 0.6, 0.28) * stufe * fuge * uKraft * 0.0;
    }
    #include <opaque_fragment>`);
  };
  ring(bodenMat);
  bodenMat.customProgramCacheKey = () => 'boden';
  const boden = new THREE.Mesh(new THREE.PlaneGeometry(14, 36), bodenMat);
  boden.rotation.x = -Math.PI / 2; boden.position.set(0, 0, 1); g.add(boden);
  const stern = new THREE.Mesh(new THREE.CircleGeometry(2.2, 72), ring(toon(0x8a8178, { map: sternTextur() })));
  stern.rotation.x = -Math.PI / 2; stern.position.set(0, 0.006, 0); g.add(stern);

  // ---------- Regale ----------
  const brett = new THREE.BoxGeometry(0.56, 0.04, H.jochInnen), pfeiler = new THREE.BoxGeometry(0.6, H.etageH - 0.3, 0.3);
  const stab = new THREE.CylinderGeometry(0.016, 0.016, 0.9, 5, 1, true);
  for (const s of [-1, 1]) for (let et = 0; et < H.etagen; et++) {
    const y0 = et * H.etageH;
    for (let j = 0; j <= H.joche; j++) S.lege(holz, pfeiler, s * (H.regalX + 0.26), y0 + (H.etageH - 0.3) / 2, H.jochStart + j * H.jochTeil + 0.15);
    for (let j = 0; j < H.joche; j++) for (let r = 0; r <= H.reihen; r++) {
      S.lege(holz, brett, s * (H.regalX + 0.28), y0 + H.reiheAb + r * H.reiheH, H.jochStart + j * H.jochTeil + 0.3 + H.jochInnen / 2);
    }
    S.box(holzQuer, 0.74, 0.3, H.laenge, s * (H.regalX + 0.27), y0 + H.etageH - 0.15, H.zMitte);
    S.box(holzQuer, 0.7, H.reiheAb, H.laenge, s * (H.regalX + 0.3), y0 + H.reiheAb / 2, H.zMitte);
    if (et > 0) {
      S.box(holzQuer, 1.5, 0.16, H.laenge, s * (H.regalX - 0.7), y0 - 0.08, H.zMitte);
      S.box(messing, 0.07, 0.07, H.laenge, s * 5.0, y0 + 1.0, H.zMitte);
      S.box(messing, 0.05, 0.05, H.laenge, s * 5.0, y0 + 0.12, H.zMitte);
      for (let z = H.jochStart + 0.1; z < H.jochStart + H.laenge; z += 0.26) S.lege(messing, stab, s * 5.0, y0 + 0.56, z);
    }
    S.lege(tinte, new THREE.PlaneGeometry(H.laenge, H.etageH), s * 6.95, y0 + H.etageH / 2, H.zMitte, 0, -s * Math.PI / 2, 0);
  }

  // ---------- Decke: Kassetten, Querbalken, Oberlicht ----------
  const decke = new THREE.Mesh(new THREE.PlaneGeometry(14, 36), ring(toon(new THREE.Color(FARBE.holz).multiplyScalar(0.6), { map: deckeTextur() })));
  decke.rotation.x = Math.PI / 2; decke.position.set(0, HOCH, 1); g.add(decke);
  for (let j = 0; j <= H.joche; j++) S.box(holzDunkel, 14, 0.35, 0.3, 0, HOCH - 0.17, H.jochStart + j * H.jochTeil + 0.15);
  // Das Oberlicht: ein kühles, klar gerahmtes Rechteck, das einzige Blau, das man als Fläche sieht.
  const [oc, og] = leinwand(128, 512);
  og.fillStyle = '#ffffff'; og.fillRect(0, 0, 128, 512);
  og.fillStyle = '#c9d3e6'; og.fillRect(0, 0, 22, 512); og.fillRect(106, 0, 22, 512);
  og.fillStyle = '#060607';
  for (let y = 0; y <= 512; y += 64) og.fillRect(0, y - 3, 128, 6);
  for (const x of [0, 61, 122]) og.fillRect(x, 0, 6, 512);
  const oberlicht = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 17), flach(FARBE.mond, { map: fest(textur(oc)), fog: false }));
  oberlicht.rotation.x = Math.PI / 2; oberlicht.position.set(0, HOCH - 0.36, -1); g.add(oberlicht);

  // ---------- Brücken zwischen den Galerien ----------
  const bruecke = (et, z) => {
    const y = et * H.etageH;
    S.box(holzQuer, 10, 0.16, 1.3, 0, y - 0.08, z);
    S.box(holzDunkel, 10, 0.34, 0.12, 0, y - 0.3, z);       // Unterzug: gibt der Brücke von unten eine kräftige Silhouette
    for (const dz of [-0.62, 0.62]) {
      S.box(messing, 10, 0.07, 0.07, 0, y + 1.0, z + dz); S.box(messing, 10, 0.05, 0.05, 0, y + 0.12, z + dz);
      for (let x = -4.9; x <= 4.9; x += 0.26) S.lege(messing, stab, x, y + 0.56, z + dz);
    }
  };
  bruecke(1, -9); bruecke(2, 4.5); bruecke(3, -4);

  // ---------- Wendeltreppe ins erste Geschoss ----------
  const tp = new THREE.Matrix4().makeTranslation(3.7, 0, -12.6);
  S.lege(eisen, new THREE.CylinderGeometry(0.08, 0.08, H.etageH + 1.0, 10), 0, (H.etageH + 1.0) / 2, 0, 0, 0, 0, 'XYZ', tp);
  const stufe = new THREE.BoxGeometry(1.0, 0.045, 0.3), pfost = new THREE.CylinderGeometry(0.012, 0.012, 0.95, 5, 1, true), hlauf = new THREE.BoxGeometry(0.04, 0.04, 0.36);
  for (let i = 0; i < 26; i++) {
    const w = i * 0.3 - 0.4, y = (i + 1) * H.etageH / 26;
    S.lege(holz, stufe, Math.cos(w) * 0.55, y, -Math.sin(w) * 0.55, 0, w, 0, 'XYZ', tp);
    S.lege(messing, pfost, Math.cos(w) * 1.02, y + 0.47, -Math.sin(w) * 1.02, 0, 0, 0, 'XYZ', tp);
    S.lege(messing, hlauf, Math.cos(w) * 1.02, y + 0.95, -Math.sin(w) * 1.02, 0.2, w, 0, 'YXZ', tp);
  }

  // ---------- Lampen: vier hängende Laternen (pendeln), Wandleuchten als ein einziges Punkte-Netz ----------
  const glimmTex = glimmTextur();
  const glimmer = [];
  const glimm = (eltern, x, y, z, gr) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glimmTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.85, fog: false }));
    sp.position.set(x, y, z); sp.scale.setScalar(gr); eltern.add(sp); glimmer.push({ sp, basis: 0.85, phase: glimmer.length * 1.7 }); return sp;
  };
  const laternen = [];
  const laterneMat = toon(new THREE.Color(FARBE.messing).multiplyScalar(0.5));
  for (const [z, tief] of [[-12, 7.5], [-5.5, 9.5], [8, 8.5], [13, 6.5]]) {
    const l = new THREE.Group(); l.position.set(0, HOCH - 0.3, z); g.add(l);
    const L = sammler();
    L.lege(laterneMat, new THREE.CylinderGeometry(0.012, 0.012, tief, 4, 1, true), 0, -tief / 2, 0);
    for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) L.box(laterneMat, 0.025, 0.5, 0.025, dx * 0.15, -tief - 0.25, dz * 0.15);
    L.lege(laterneMat, new THREE.ConeGeometry(0.26, 0.2, 4), 0, -tief + 0.1, 0, 0, Math.PI / 4, 0);
    L.box(laterneMat, 0.36, 0.03, 0.36, 0, -tief - 0.51, 0);
    L.fertig(l);
    glimm(l, 0, -tief - 0.3, 0, 1.0);
    laternen.push({ l, phase: z * 0.37 });
  }
  const wandOrte = [], wandPhase = [];
  for (const s of [-1, 1]) for (let et = 1; et < H.etagen; et++) for (const j of [1, 4, 7, 10]) {
    if ((j + et + (s > 0 ? 1 : 0)) % 2) continue;
    const x = s * (H.regalX - 0.12), y = et * H.etageH + 2.6, z = H.jochStart + j * H.jochTeil + 0.15;
    S.box(messing, 0.1, 0.03, 0.1, x, y - 0.07, z);
    wandOrte.push(x, y, z); wandPhase.push(wandOrte.length * 0.9);
  }
  const wgeo = new THREE.BufferGeometry();
  wgeo.setAttribute('position', new THREE.Float32BufferAttribute(wandOrte, 3));
  wgeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(wandPhase, 1));
  const wandU = { uT: staubU.uT, uH: { value: 800 }, uMap: { value: glimmTex } };
  const wand = new THREE.Points(wgeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: wandU,
    vertexShader: `
      uniform float uT, uH; attribute float aPhase; varying float vF;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 0.62 * projectionMatrix[1][1] * uH * 0.5 / max(0.1, -mv.z);
        vF = 0.85 * (0.82 + 0.18 * sin(uT * 6.3 + aPhase) * sin(uT * 2.1 + aPhase * 0.7));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform sampler2D uMap; varying float vF;
      void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(t.rgb, t.a * vF); }`,
  }));
  // Punktgrösse in Bildpunkten braucht die Höhe der Zeichenfläche: vor jedem Zeichnen frisch, kostet nichts.
  const groesse = new THREE.Vector2();
  wand.onBeforeRender = (r) => { r.getDrawingBufferSize(groesse); wandU.uH.value = groesse.y; };
  wand.frustumCulled = false; g.add(wand);
  // Keine Lampen-Punktlichter: jedes weitere Licht verteuert jeden Bildpunkt. Die Lampen sind nur Schein.
  const lampenLicht = [];

  // ---------- Globus neben dem Tisch ----------
  const gp = new THREE.Matrix4().makeTranslation(2.15, 0, -1.5);
  const globusKugel = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 18), ring(toon(0xa09a90, { map: globusTextur(rnd) })));
  globusKugel.position.set(2.15, 1.02, -1.5); globusKugel.rotation.set(0, 0.6, 0.4); g.add(globusKugel);
  S.lege(messing, new THREE.TorusGeometry(0.45, 0.014, 6, 40), 0, 1.02, 0, 0, 0.3, 0.4, 'XYZ', gp);
  S.lege(holz, new THREE.TorusGeometry(0.47, 0.02, 6, 40), 0, 1.02, 0, Math.PI / 2, 0, 0, 'XYZ', gp);
  S.lege(holz, new THREE.CylinderGeometry(0.035, 0.05, 0.5, 10), 0, 0.3, 0, 0, 0, 0, 'XYZ', gp);
  S.lege(holz, new THREE.CylinderGeometry(0.3, 0.34, 0.06, 20), 0, 0.03, 0, 0, 0, 0, 'XYZ', gp);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    S.lege(holz, new THREE.CylinderGeometry(0.018, 0.018, 0.62, 6), -Math.sin(a) * 0.2, 0.78, Math.cos(a) * 0.2, Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62, 'XYZ', gp);
  }

  // Bücherstapel am Boden und auf dem Tisch: kommen als Instanzen zu den Regalbüchern (kein eigener Zeichenaufruf)
  const extra = [];
  for (const [sx, sz] of [[-5.6, 3.4], [-5.5, -9.2], [5.5, -4.6], [5.6, 6.2], [4.9, -11.5], [-5.2, 9.5], [2.7, -7.2]]) {
    let yy = 0; const n = 3 + (rnd() * 6 | 0);
    for (let i = 0; i < n; i++) {
      const w = 0.26 + rnd() * 0.12, hh = 0.035 + rnd() * 0.05, d = 0.19 + rnd() * 0.08;
      extra.push({ x: sx + (rnd() - 0.5) * 0.05, y: yy + hh / 2, z: sz + (rnd() - 0.5) * 0.05, sx: w, sy: hh, sz: d, rx: 0, ry: (rnd() - 0.5) * 0.9, ton: (rnd() * 8) | 0 });
      yy += hh;
    }
  }
  let sy = 0.83;
  for (const [w, h, d, ton, r] of [[0.3, 0.05, 0.22, 1, 0.2], [0.28, 0.04, 0.2, 5, -0.15], [0.24, 0.045, 0.18, 0, 0.4]]) {
    extra.push({ x: -0.36, y: sy + h / 2, z: 0.12, sx: w, sy: h, sz: d, rx: 0, ry: r, ton }); sy += h;
  }
  const buecherZahl = baueBuecher(g, rnd, extra);

  // ---------- Stirnwand: Regale über alle Etagen, Galerien, die Tür in einer Nische ----------
  const sBrett = new THREE.BoxGeometry(2.5, 0.04, 0.5), sPfeiler = new THREE.BoxGeometry(0.12, H.etageH - 0.3, 0.6);
  for (let et = 0; et < H.etagen; et++) {
    const y0 = et * H.etageH;
    for (const xm of [-5.0, -2.45, 2.45, 5.0]) for (let r = 0; r <= H.reihen; r++) S.lege(holz, sBrett, xm, y0 + H.reiheAb + r * H.reiheH, H.zHinten + 0.27);
    for (const x of [-6.32, -3.725, -1.15, 1.15, 3.725, 6.32]) S.lege(holz, sPfeiler, x, y0 + (H.etageH - 0.3) / 2, H.zHinten + 0.3);
    if (et > 0) for (let r = 0; r <= H.reihen; r++) S.box(holz, 2.18, 0.04, 0.5, 0, y0 + H.reiheAb + r * H.reiheH, H.zHinten + 0.27);
    S.box(holz, 12.9, 0.3, 0.72, 0, y0 + H.etageH - 0.15, H.zHinten + 0.3);
    if (et > 0) {
      S.box(holz, 12.9, H.reiheAb, 0.66, 0, y0 + H.reiheAb / 2, H.zHinten + 0.3);
      S.box(holzQuer, 10, 0.16, 1.5, 0, y0 - 0.08, H.zHinten + 1.3);
      S.box(messing, 10, 0.07, 0.07, 0, y0 + 1.0, H.zHinten + 2.0); S.box(messing, 10, 0.05, 0.05, 0, y0 + 0.12, H.zHinten + 2.0);
      for (let x = -4.9; x <= 4.9; x += 0.26) S.lege(messing, stab, x, y0 + 0.56, H.zHinten + 2.0);
    }
  }
  for (const s of [-1, 1]) S.box(holz, 5.1, H.reiheAb, 0.66, s * 3.75, H.reiheAb / 2, H.zHinten + 0.3);
  S.box(holz, 2.18, H.etageH - 3.55, 0.3, 0, 3.4 + (H.etageH - 3.55) / 2, H.zHinten + 0.2);

  // ---------- Rückwand mit Türöffnung, Vorderwand ----------
  const tuerB = 1.5, tuerH = 2.9;
  S.box(stein, (14 - tuerB) / 2, 24, 0.4, -(14 + tuerB) / 4, 12, H.zHinten - 0.2);
  S.box(stein, (14 - tuerB) / 2, 24, 0.4, (14 + tuerB) / 4, 12, H.zHinten - 0.2);
  S.box(stein, tuerB, 24 - tuerH, 0.4, 0, tuerH + (24 - tuerH) / 2, H.zHinten - 0.2);
  S.box(holzDunkel, 0.22, tuerH + 0.2, 0.5, -tuerB / 2 - 0.11, tuerH / 2 + 0.1, H.zHinten - 0.08);
  S.box(holzDunkel, 0.22, tuerH + 0.2, 0.5, tuerB / 2 + 0.11, tuerH / 2 + 0.1, H.zHinten - 0.08);
  S.box(holzDunkel, tuerB + 0.7, 0.3, 0.56, 0, tuerH + 0.15, H.zHinten - 0.06);
  S.box(holzDunkel, tuerB + 1.0, 0.1, 0.62, 0, tuerH + 0.35, H.zHinten - 0.05);
  S.lege(stein, new THREE.PlaneGeometry(14, 24), 0, 12, 18.9, 0, Math.PI, 0);
  // Gang hinter der Tür
  S.lege(stein, new THREE.PlaneGeometry(3, 3), 0, 0, H.zHinten - 1.6, -Math.PI / 2, 0, 0);
  for (const s of [-1, 1]) S.lege(stein, new THREE.PlaneGeometry(3, 4), s * 1.45, 2, H.zHinten - 1.6, 0, -s * Math.PI / 2, 0);

  // Der Türspalt: ein hartes, warmes Rechteck. main.js dimmt glutMat.color mit dem Öffnen der Tür,
  // die Lichtbahn auf dem Parkett teilt sich dasselbe Farbobjekt und geht deshalb von selbst mit.
  const [gc, gg] = leinwand(32, 64);
  const ggr = gg.createLinearGradient(0, 0, 0, 64);
  ggr.addColorStop(0, '#ff8f3e'); ggr.addColorStop(1, '#ffb466');
  gg.fillStyle = ggr; gg.fillRect(0, 0, 32, 64);
  const glutMat = leuchte(flach(0x000000, { map: fest(textur(gc)), fog: false }), 2.0);
  const glut = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 4.4), glutMat); glut.position.set(0, 2.0, H.zHinten - 2.95); g.add(glut);
  const bahnMat = leuchte(flach(0x000000, { map: bahnTextur(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 0.3);
  bahnMat.color = glutMat.color;
  const bahn = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 7.2), bahnMat);
  bahn.rotation.x = -Math.PI / 2; bahn.position.set(0, 0.015, H.zHinten + 3.6); g.add(bahn);
  // Die Bahn ist so breit, wie die Tür offen steht (main.js setzt glutMat.color = Öffnung × 0.8).
  bahn.onBeforeRender = () => {
    const auf = Math.min(1, glutMat.color.r / 0.8), sx = 0.2 + 0.8 * auf;
    if (Math.abs(bahn.scale.x - sx) > 1e-4) { bahn.scale.x = sx; bahn.updateMatrixWorld(); }
  };
  const tuerLicht = new THREE.PointLight(FARBE.flamme, 0, 18, 1.6); tuerLicht.position.set(0, 2.3, H.zHinten - 0.7); g.add(tuerLicht);

  // Türblatt, Angel links (dreht sich: eigenes Netz)
  const tuer = new THREE.Group(); tuer.position.set(-tuerB / 2, 0, H.zHinten + 0.02); g.add(tuer);
  const T = sammler();
  T.box(holzDunkel, tuerB, tuerH, 0.09, tuerB / 2, tuerH / 2, 0);
  for (const y of [0.5, 1.45, 2.4]) T.box(eisen, tuerB - 0.1, 0.07, 0.11, tuerB / 2, y, 0);
  T.lege(eisen, new THREE.SphereGeometry(0.045, 8, 6), tuerB - 0.14, 1.3, 0.08);
  T.fertig(tuer);

  // ---------- Oberlicht: kühle Lichtschächte (durchscheinende Flächen) und ihr Fleck auf dem Boden ----------
  const schachtMat = flach(FARBE.mond, { map: stufenTextur([[0.34, 0.55], [0.66, 0.34], [1.0, 0.18]], 0.22), transparent: true, opacity: 0.16,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const sGeo = [];
  for (const [b, x, z, neig] of [[3.0, 0, -4.4, 0.2], [1.4, -0.9, -1.2, 0.2], [1.8, 0.8, 2.6, 0.2]]) {
    const pg = new THREE.PlaneGeometry(b, HOCH - 0.4);
    pg.applyMatrix4(new THREE.Matrix4().makeRotationX(neig));
    pg.applyMatrix4(new THREE.Matrix4().makeTranslation(x, (HOCH - 0.4) / 2, z));
    sGeo.push(pg);
  }
  // Die Lichtschächte (blauer Balken mitten im Bild) sind weg; nur der Fleck auf dem Boden bleibt.
  const schacht = new THREE.Mesh(mergeGeometries(sGeo), schachtMat); schacht.visible = false; g.add(schacht);
  const fleckMat = flach(FARBE.mond, { map: stufenTextur([[1.0, 1.0]], 0.3), transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const fleck = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 4.0), fleckMat);
  fleck.rotation.x = -Math.PI / 2; fleck.position.set(0, 0.012, -6.3); g.add(fleck);
  // Den Mond gibt es nur noch als Schein: ein Richtungslicht wäre ein drittes Licht in jedem Bildpunkt.
  const mond = new THREE.DirectionalLight(FARBE.mond, 0);
  g.add(new THREE.HemisphereLight(FARBE.nacht, FARBE.tinte, 40));

  // ---------- Lesetisch, Sessel ----------
  S.lege(holz, new THREE.CylinderGeometry(0.78, 0.78, 0.05, 40), 0, 0.805, 0);
  S.lege(holzDunkel, new THREE.CylinderGeometry(0.74, 0.7, 0.05, 40), 0, 0.76, 0);
  S.lege(holzDunkel, new THREE.CylinderGeometry(0.09, 0.14, 0.66, 14), 0, 0.42, 0);
  S.lege(holzDunkel, new THREE.CylinderGeometry(0.34, 0.4, 0.09, 24), 0, 0.045, 0);
  S.lege(papier, new THREE.BoxGeometry(0.2, 0.02, 0.28), 0.27, 0.842, 0.18, 0, 0.5, 0.06);
  S.lege(papier, new THREE.BoxGeometry(0.2, 0.02, 0.28), 0.445, 0.842, 0.085, 0, 0.5, -0.06);
  // Sessel links vom Tisch, zum Tisch gedreht, auf der Kamera-Seite seines Wegs: der Bibliothekar geht dahinter vorbei (17.11., Justin): vorn stünde er der Kamera als schwarzer Block im Weg, wenn sie dem Bibliothekar zur Leiter folgt.
  const sp = new THREE.Matrix4().compose(new THREE.Vector3(-1.9, 0, -0.8), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 1.17), new THREE.Vector3(1, 1, 1));
  for (const [w, h, d, x, y, z, rx] of [[0.7, 0.22, 0.7, 0, 0.36, 0, 0], [0.7, 0.85, 0.16, 0, 0.82, -0.36, -0.14], [0.14, 0.34, 0.72, -0.4, 0.55, 0, 0], [0.14, 0.34, 0.72, 0.4, 0.55, 0, 0], [0.74, 0.25, 0.74, 0, 0.13, 0, 0]]) {
    S.box(leder, w, h, d, x, y, z, rx, 0, 0, 'XYZ', sp);
  }

  // ---------- Rollleiter (wird geschoben: eigenes Netz) und ihre Laufschiene ----------
  const leiter = new THREE.Group(); leiter.position.set(LEITER.fussX, 0, LEITER.startZ); g.add(leiter);
  const lk = new THREE.Group(); lk.rotation.z = LEITER.winkel; leiter.add(lk);
  const lLang = Math.hypot(LEITER.hoehe, LEITER.hoehe * LEITER.neig);
  const LL = sammler();
  // Holme 0.6 m auseinander (sonst ragen die Knie des Bibliothekars durch), Sprossen auf den Höhen, auf denen seine Füsse
  // beim Steigen stehen: die Sohle steht 0.132 m über der Sprossenmitte der Ballenhöhe (gemessen): senkrecht 0.012 m + k · 0.379 m (ab k = 1), entlang der schrägen Holme gestreckt.
  for (const z of [-0.3, 0.3]) LL.box(holz, 0.05, lLang, 0.045, 0, lLang / 2, z);
  for (let y = 0.012 + 0.379; y < LEITER.hoehe - 0.1; y += 0.379) LL.lege(holz, new THREE.CylinderGeometry(0.016, 0.016, 0.6, 6), 0, y / Math.cos(LEITER.winkel), 0, Math.PI / 2, 0, 0);
  LL.fertig(lk);
  S.box(messing, 0.035, 0.035, H.laenge, -H.regalX + 0.1, LEITER.hoehe, H.zMitte);

  S.fertig(g);

  // ---------- Schwebender Staub, sichtbar nur in der Nähe der Flamme ----------
  const N = 2600, pos = new Float32Array(N * 3), saat = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (rnd() - 0.5) * 12.4; pos[i * 3 + 1] = rnd() * 7.5; pos[i * 3 + 2] = -14 + rnd() * 26;
    saat[i * 3] = rnd(); saat[i * 3 + 1] = rnd(); saat[i * 3 + 2] = rnd();
  }
  const sgeo = new THREE.BufferGeometry();
  sgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  sgeo.setAttribute('aSaat', new THREE.BufferAttribute(saat, 3));
  const staubMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: staubU,
    vertexShader: `
      uniform float uT; uniform vec3 uLicht; uniform float uPx;
      attribute vec3 aSaat; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uT*(0.05+0.09*aSaat.x) + aSaat.y*6.283)*0.55;
        p.y += sin(uT*(0.04+0.07*aSaat.y) + aSaat.z*6.283)*0.45;
        p.z += cos(uT*(0.05+0.08*aSaat.z) + aSaat.x*6.283)*0.55;
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        float d = distance(p, uLicht);
        vA = 1.0/(1.0 + d*d*0.5);
        gl_PointSize = clamp(uPx*(0.5+aSaat.x)/max(0.05,-mv.z), 0.0, 14.0);
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: `
      uniform float uKraft; varying float vA;
      void main(){
        vec2 c = gl_PointCoord-0.5; float r = dot(c,c)*4.0;
        float a = (1.0-smoothstep(0.0,1.0,r))*vA*uKraft;
        gl_FragColor = vec4(vec3(1.0,0.78,0.5)*a, a);
      }`,
  });
  const staub = new THREE.Points(sgeo, staubMat); staub.frustumCulled = false; g.add(staub);

  return {
    laternen, glimmer, lampenLicht, globusKugel,
    gruppe: g, tuer, glutMat, tuerLicht, leiter, staubMat, mond,
    kerzenPlatz: new THREE.Vector3(0.14, 0.83, -0.36),
    buecherZahl,
  };
}
