// Der alte Bibliothekar als geriggte Figur im Stil «Schattenriss bei Kerzenlicht».
// Grundlage: die freie Figur mit Skelett (Quaternius, CC0) und Bewegungen von Mesh2Motion (CC0), wie in trio.js.
// Alles, was die Bewegung treibt, hängt am Scroll (Weg, Höhe, Stelle u), nie an der Uhr: vor und zurück gibt dasselbe Bild.
// Nur das Atmen im Stehen läuft an t.
//
// Abmachungen für den Aufrufer:
// - B.g steht mit dem Ursprung zwischen den Füssen auf dem Boden und schaut nach +Z. Der Aufrufer schiebt B.g um «weg» vorwärts.
// - Beim Steigen bleibt B.g am Leiterfuss auf y = 0; die Figur hebt sich selbst um «hoch» (nur senkrecht; eine schräge
//   Leiter verlangt, dass der Aufrufer B.g um hoch * Neigung zur Leiter schiebt). Abstand Brust–Leiter: B.leiterAbstand.
// - Reihenfolge je Bild: pose() → aktion() (falls gebraucht) → greif()/schau(). pose() setzt die Aktion zurück.
// - Zeichenaufrufe: Figur 1, Schatten 1.
import * as THREE from 'three';
import { GLTFLoader } from '../../vendor/three/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../../vendor/three/libs/meshopt_decoder.module.js';
import { FARBE, STUFEN } from './stil.js';

const ORT = new URL('../../assets/figur/', import.meta.url).href;
const V3 = THREE.Vector3, Q4 = THREE.Quaternion;
const sat = (x) => Math.min(1, Math.max(0, x));
const glatt = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mod1 = (x) => x - Math.floor(x);
const INFO = {};

const MASS = 0.955;            // die Vorlage ist 1.81 m gross; der Alte ist kleiner und gebeugt
// Die Vorlage ist ein Kraftsportler: schmale Schultern, dünne Glieder, damit ein alter Mann daraus wird.
const SCHMAL = { x: 0.74, z: 0.8, oberarm: 0.66, unterarm: 0.78, hand: 0.9, schenkel: 0.78, wade: 0.82, kopf: 1.03 };
const VORSICHT = 0.22;          // Anteil walk-cautious im Gang (Rest walk-relaxed): kurze, ruhige Schritte
const GEBEUGT = { spine_01: 0.015, spine_02: 0.05, spine_03: 0.05, neck_01: -0.045, Head: -0.17 };
const FINGER = ['index', 'middle', 'ring', 'pinky', 'thumb'].flatMap((f) => [1, 2, 3].map((i) => f + '_0' + i + '_l'));
const FINGER_ACHSE = new THREE.Vector3(0, 0, 1), KRUEMM = 0.9, SPIEGEL = 1;
const GANG_MIN = 0.22;
// Der Push-Clip stemmt sich mit Ausfallschritt gegen eine Wand. Ein alter Mann schiebt eine Rollleiter: nur zu einem Teil
// darüberlegen, der Rest bleibt Stehen.
const AKT_HOECHST = { schieb: 0.6 };
const SPIEGEL_MODUS = Number(new URLSearchParams(location.search).get('sm') ?? 0);        // kleinster Gang beim Anlauf: darunter trippelt er nicht mehr, er steht
const OBEN = /^(spine_0[23]|clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb|neck|Head)/;
// Der rechte Arm schwingt beim Tragen weiter wie beim Gehen; nur Rumpf, Kopf und linker Arm nehmen die Trage-Haltung an.
const ARM_R = /^(clavicle|upperarm|lowerarm|hand|index|middle|ring|pinky|thumb).*_r$/;

const C = (hex, k = 1) => { const c = new THREE.Color(hex); return [c.r * k, c.g * k, c.b * k]; };
const TON = {
  rock: C(FARBE.mantel), hose: C(0x141110), schuh: C(0x0c0a09), haut: C(0xa07c5f, 0.4),
  auge: C(0x1a1410), glanz: C(FARBE.flamme, 0.7), haar: C(0xa7a39b, 0.36), braue: C(0x77726a, 0.34),
  nickel: C(0x9c9b95, 0.5), kragen: C(FARBE.papier, 0.62), manschette: C(FARBE.papier, 0.55), binde: C(0x2f2428), weste: C(0x2d2522),
  messing: C(FARBE.messing, 0.9), schoner: C(0x25211c), rockDunkel: C(0x0f0c0b),
};

// ---------- Geometrie ----------
const gruppeVon = (n) => (/^(pelvis|spine|clavicle|root)/.test(n) ? 0 : /^(neck|Head)/.test(n) ? 1 : /^upperarm/.test(n) ? 2 : /^lowerarm/.test(n) ? 3
  : /^(hand|index|middle|ring|pinky|thumb)/.test(n) ? 4 : /^thigh/.test(n) ? 5 : /^calf/.test(n) ? 6 : 7);

// Hülle über einem Teil des Körpers: gleiche Haut-Gewichte, geglättet (Muskeln weg) und nach aussen versetzt (aus trio.js).
function huelle(geo, maske, dicke, runden) {
  const pos = geo.attributes.position, idx = geo.index.array, n = pos.count;
  const schluessel = new Map(), zu = new Int32Array(n); const wp = [];
  for (let i = 0; i < n; i++) {
    const k = Math.round(pos.getX(i) * 2e4) + ',' + Math.round(pos.getY(i) * 2e4) + ',' + Math.round(pos.getZ(i) * 2e4);
    let w = schluessel.get(k);
    if (w === undefined) { w = wp.length / 3; schluessel.set(k, w); wp.push(pos.getX(i), pos.getY(i), pos.getZ(i)); }
    zu[i] = w;
  }
  const nW = wp.length / 3, drin = new Uint8Array(nW);
  for (let i = 0; i < n; i++) if (maske[i]) drin[zu[i]] = 1;
  const tris = [];
  for (let f = 0; f < idx.length; f += 3) if (drin[zu[idx[f]]] && drin[zu[idx[f + 1]]] && drin[zu[idx[f + 2]]]) tris.push(idx[f], idx[f + 1], idx[f + 2]);
  const nachbar = Array.from({ length: nW }, () => new Set());
  for (let f = 0; f < tris.length; f += 3) {
    const a = zu[tris[f]], b = zu[tris[f + 1]], c = zu[tris[f + 2]];
    nachbar[a].add(b).add(c); nachbar[b].add(a).add(c); nachbar[c].add(a).add(b);
  }
  let P = Float64Array.from(wp);
  const schritt = (lam) => {
    const Nn = new Float64Array(P.length);
    for (let i = 0; i < nW; i++) {
      const nb = nachbar[i];
      if (!nb.size) { Nn[i * 3] = P[i * 3]; Nn[i * 3 + 1] = P[i * 3 + 1]; Nn[i * 3 + 2] = P[i * 3 + 2]; continue; }
      let x = 0, y = 0, z = 0; for (const j of nb) { x += P[j * 3]; y += P[j * 3 + 1]; z += P[j * 3 + 2]; }
      const s = 1 / nb.size;
      Nn[i * 3] = P[i * 3] + (x * s - P[i * 3]) * lam; Nn[i * 3 + 1] = P[i * 3 + 1] + (y * s - P[i * 3 + 1]) * lam; Nn[i * 3 + 2] = P[i * 3 + 2] + (z * s - P[i * 3 + 2]) * lam;
    }
    P = Nn;
  };
  for (let r = 0; r < runden; r++) { schritt(0.55); schritt(-0.5); }     // glättet ohne zu schrumpfen
  const Nrm = new Float64Array(P.length), a = new V3(), b = new V3(), c = new V3(), e1 = new V3(), e2 = new V3();
  for (let f = 0; f < tris.length; f += 3) {
    const i0 = zu[tris[f]], i1 = zu[tris[f + 1]], i2 = zu[tris[f + 2]];
    a.set(P[i0 * 3], P[i0 * 3 + 1], P[i0 * 3 + 2]); b.set(P[i1 * 3], P[i1 * 3 + 1], P[i1 * 3 + 2]); c.set(P[i2 * 3], P[i2 * 3 + 1], P[i2 * 3 + 2]);
    e1.subVectors(b, a); e2.subVectors(c, a); e1.cross(e2);
    for (const i of [i0, i1, i2]) { Nrm[i * 3] += e1.x; Nrm[i * 3 + 1] += e1.y; Nrm[i * 3 + 2] += e1.z; }
  }
  const neu = new Map(), oP = [], oN = [], oI = [], oW = [], oIdx = [], herkunft = [];
  const sI = geo.attributes.skinIndex, sW = geo.attributes.skinWeight;
  for (const i of tris) {
    let j = neu.get(i);
    if (j === undefined) {
      j = oP.length / 3; neu.set(i, j); herkunft.push(i);
      const w = zu[i]; const l = Math.hypot(Nrm[w * 3], Nrm[w * 3 + 1], Nrm[w * 3 + 2]) || 1;
      const nx = Nrm[w * 3] / l, ny = Nrm[w * 3 + 1] / l, nz = Nrm[w * 3 + 2] / l, d = dicke(P[w * 3], P[w * 3 + 1], P[w * 3 + 2], i, nx, ny, nz);
      oP.push(P[w * 3] + nx * d, P[w * 3 + 1] + ny * d, P[w * 3 + 2] + nz * d); oN.push(nx, ny, nz);
      oI.push(sI.getX(i), sI.getY(i), sI.getZ(i), sI.getW(i)); oW.push(sW.getX(i), sW.getY(i), sW.getZ(i), sW.getW(i));
    }
    oIdx.push(j);
  }
  return { P: oP, N: oN, I: oI, W: oW, idx: oIdx, herkunft };
}

// Teile sammeln und am Ende zu EINEM Netz verschmelzen (ein Zeichenaufruf).
class Sammler {
  constructor() { this.P = []; this.N = []; this.I = []; this.W = []; this.F = []; this.L = []; this.A = []; this.idx = []; }
  teil(t, farbe, leucht = 0, kante = 1) {
    const o = this.P.length / 3, n = t.P.length / 3;
    this.P.push(...t.P); this.N.push(...t.N); this.I.push(...t.I); this.W.push(...t.W);
    for (let i = 0; i < n; i++) { const f = typeof farbe === 'function' ? farbe(t, i) : farbe; this.F.push(f[0], f[1], f[2]); this.L.push(leucht); this.A.push(typeof kante === 'function' ? kante(t, i) : kante); }
    for (const i of t.idx) this.idx.push(i + o);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.I, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.W, 4));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.F, 3));
    g.setAttribute('aLeucht', new THREE.Float32BufferAttribute(this.L, 1));
    g.setAttribute('aKante', new THREE.Float32BufferAttribute(this.A, 1));
    g.setIndex(this.idx);
    return g;
  }
}

// Ein Gitter (Ringe × Spalten) als Teil; fn(u, v) → [x, y, z] im Netz-Raum, gewicht(u, v, x, y, z) → [[knochen, w], ...].
function gitter(ringe, spalten, fn, gewicht, zu = false) {
  const P = [], I = [], W = [], idx = [];
  for (let r = 0; r <= ringe; r++) for (let s = 0; s <= spalten; s++) {
    const u = r / ringe, v = s / spalten, p = fn(u, v); P.push(p[0], p[1], p[2]);
    const g = gewicht(u, v, p); const ii = [0, 0, 0, 0], ww = [0, 0, 0, 0];
    g.slice(0, 4).forEach(([k, w], j) => { ii[j] = k; ww[j] = w; }); I.push(...ii); W.push(...ww);
  }
  const S = spalten + 1;
  for (let r = 0; r < ringe; r++) for (let s = 0; s < spalten; s++) {
    if (!zu && s === spalten) continue;
    const a = r * S + s, b = a + S; idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  return { P, N: Array.from(geo.attributes.normal.array), I, W, idx };
}

function bereite(wurzel) {
  wurzel.updateMatrixWorld(true);
  let koerper, brauen, augen;
  wurzel.traverse((o) => { if (o.isSkinnedMesh) { const n = o.material.name || ''; if (/Hair/i.test(n)) brauen = o; else if (/Eye/i.test(n)) augen = o; else koerper = o; } });
  const skel = koerper.skeleton, geo = koerper.geometry;
  const bi = {}; skel.bones.forEach((b, i) => { bi[b.name] = i; });
  const O = {}; for (const b of skel.bones) O[b.name] = koerper.worldToLocal(b.getWorldPosition(new V3()));
  const grp = skel.bones.map((b) => gruppeVon(b.name));
  const pos = geo.attributes.position, sI = geo.attributes.skinIndex, sW = geo.attributes.skinWeight, n = pos.count;
  const G = new Float32Array(n * 8);
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const w = sW.getComponent(i, k); if (w > 0) G[i * 8 + grp[sI.getComponent(i, k)]] += w; }

  // --- schmaler machen (wie trio.js) ---
  const S = SCHMAL, schulterX = Math.abs(O.upperarm_l.x), ein = (1 - S.x) * schulterX, zc = O.spine_02.z;
  const armAchse = (x, v) => { const sA = O.upperarm_l, sH = O.hand_l, t = sat((Math.abs(x) - Math.abs(sA.x)) / (Math.abs(sH.x) - Math.abs(sA.x))); v.y = sA.y + (sH.y - sA.y) * t; v.z = sA.z + (sH.z - sA.z) * t; };
  const beinAchse = (y, s, v) => {
    const a = O['thigh_' + s], b = O['calf_' + s], c = O['foot_' + s];
    if (y > b.y) { const t = sat((a.y - y) / (a.y - b.y)); v.x = a.x + (b.x - a.x) * t; v.z = a.z + (b.z - a.z) * t; }
    else { const t = sat((b.y - y) / (b.y - c.y)); v.x = b.x + (c.x - b.x) * t; v.z = b.z + (c.z - b.z) * t; }
  };
  const ax = new V3(), aus = new V3(), teil = new V3();
  const kopfForm = (x, y, z, v) => v.set(x * S.kopf, O.Head.y + (y - O.Head.y) * S.kopf, O.Head.z + (z - O.Head.z) * S.kopf);
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), sgn = Math.sign(x) || 1, g = G.subarray(i * 8, i * 8 + 8);
    aus.set(0, 0, 0);
    const dazu = (w, px, py, pz) => { if (w > 0) aus.x += px * w, aus.y += py * w, aus.z += pz * w; };
    dazu(g[0], x * S.x, y, zc + (z - zc) * S.z);
    kopfForm(x, y, z, teil); dazu(g[1], teil.x, teil.y, teil.z);
    armAchse(x, ax);
    for (const [k, f] of [[2, S.oberarm], [3, S.unterarm], [4, S.hand]]) dazu(g[k], x - sgn * ein, ax.y + (y - ax.y) * f, ax.z + (z - ax.z) * f);
    beinAchse(y, sgn > 0 ? 'l' : 'r', teil);
    for (const [k, f] of [[5, S.schenkel], [6, S.wade], [7, 1]]) dazu(g[k], teil.x + (x - teil.x) * f, y, teil.z + (z - teil.z) * f);
    pos.setXYZ(i, aus.x, aus.y, aus.z);
  }

  // --- Merkmale des Kopfs aus den Daten (damit Bart, Kappe, Brille sitzen, ohne Zahlen zu raten) ---
  let nase = -1, kinnY = 1e9, scheitelY = -1e9;
  for (let i = 0; i < n; i++) {
    if (G[i * 8 + 1] < 0.6) continue;
    const y = pos.getY(i), z = pos.getZ(i);
    if (nase < 0 || z > pos.getZ(nase)) nase = i;
    if (y > scheitelY) scheitelY = y;
  }
  const naseP = new V3().fromBufferAttribute(pos, nase);
  for (let i = 0; i < n; i++) if (G[i * 8 + 1] > 0.6 && pos.getZ(i) > naseP.z - 0.06 && Math.abs(pos.getX(i)) < 0.03) kinnY = Math.min(kinnY, pos.getY(i));
  const augeP = [new V3(), new V3()];
  { const p = augen.geometry.attributes.position, nn = [0, 0], t = new V3();
    for (let i = 0; i < p.count; i++) { kopfForm(p.getX(i), p.getY(i), p.getZ(i), t); const s = t.x > 0 ? 0 : 1; augeP[s].add(t); nn[s]++; }
    augeP[0].divideScalar(nn[0]); augeP[1].divideScalar(nn[1]); }
  const K = { nase: naseP, kinnY, scheitelY, auge: augeP, mitteZ: (naseP.z + O.Head.z) / 2 - 0.03 };
  const augY = (augeP[0].y + augeP[1].y) / 2;

  const sammler = new Sammler();
  // --- Kleider: welche Stellen bedeckt sind ---
  const handX = Math.abs(O.hand_l.x) - ein - 0.035, taille = O.pelvis.y + 0.06, knie = O.calf_l.y;
  const rock = new Uint8Array(n), hose = new Uint8Array(n), schuh = new Uint8Array(n), kopfHaut = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), y = pos.getY(i), g = G.subarray(i * 8, i * 8 + 8);
    const rumpf = g[0] + g[5] > 0.45 && g[1] < 0.35 && y > taille - 0.12, arm = g[2] + g[3] + g[4] > 0.5 && Math.abs(x) < handX;
    rock[i] = rumpf || arm || (g[0] + g[2] > 0.6 && g[1] < 0.35 && Math.abs(x) < handX) ? 1 : 0;
    schuh[i] = g[7] > 0.5 || y < 0.085 ? 1 : 0;
    hose[i] = !schuh[i] && !rock[i] && y < taille && y > 0.07 && g[0] + g[5] + g[6] > 0.5 ? 1 : 0;
    if (y < 0.13 && y > 0.045 && g[6] > 0.5) hose[i] = 1;
    kopfHaut[i] = g[1] > 0.6 ? 1 : 0;
  }
  // Gehrock oben: Rumpf und Ärmel, stark geglättet (kein Muskel mehr), Ärmel etwas weiter.
  const hRock = huelle(geo, rock, (x, y, z) => 0.016 + (Math.abs(x) > schulterX - ein + 0.03 ? 0.006 : 0) + 0.006 * glatt(taille + 0.25, taille, y), 9);
  // Rücken leicht rund und Brust flach: der Rock fällt von den Schultern gerade herunter.
  { const p = hRock.P, h = hRock.herkunft, brustY = O.spine_03.y;
    for (let j = 0; j < h.length; j++) {
      const g0 = G[h[j] * 8] + G[h[j] * 8 + 5]; if (g0 < 0.5) continue;
      const x = p[j * 3], y = p[j * 3 + 1], z = p[j * 3 + 2];
      if (z > zc) p[j * 3 + 2] = zc + (z - zc) * (1 - 0.25 * glatt(brustY + 0.05, brustY - 0.15, y) * g0);
      if (z < zc) p[j * 3 + 2] = z - 0.018 * glatt(brustY - 0.2, brustY + 0.05, y) * glatt(brustY + 0.25, brustY + 0.08, y) * (1 - Math.abs(x) / 0.2);
    } }
  sammler.teil(hRock, TON.rock);

  // Schösse: knielanger Rockteil von der Taille abwärts, vorn leicht offen. Gewichte: oben Becken, unten die Schenkel,
  // vorn und hinten je zur Hälfte beide Schenkel: so schwingt der Saum mit den Beinen, ohne dass ein Bein durchsticht.
  { let rx = 0, rzv = 0, rzh = 0;
    for (let j = 0; j < hRock.P.length / 3; j++) { const y = hRock.P[j * 3 + 1]; if (Math.abs(y - taille) < 0.03 && G[hRock.herkunft[j] * 8] > 0.5) {
      rx = Math.max(rx, Math.abs(hRock.P[j * 3])); const z = hRock.P[j * 3 + 2] - zc; if (z > 0) rzv = Math.max(rzv, z); else rzh = Math.max(rzh, -z); } }
    INFO.rock = { rx, rzv, rzh, taille, knie, zc, pelvis: O.pelvis.toArray(), head: O.Head.toArray(), nase: K.nase.toArray(), kinnY, scheitelY: K.scheitelY, auge: augeP[0].toArray(), hand: O.hand_l.toArray(), foot: O.foot_l.toArray() };
    const saum = taille - 0.27, bP = bi.pelvis, bL = bi.thigh_l, bR = bi.thigh_r;
    const t = gitter(14, 48, (u, v) => {
      const off = 0.3 + 0.26 * u;            // Öffnung vorn (Bogenmass, je Seite)
      const w = off + v * (2 * Math.PI - 2 * off), sx = Math.sin(w), cz = Math.cos(w);
      const f = 1 + 0.1 * u, y = taille + 0.02 + (saum - taille - 0.02) * u;
      const rz = cz > 0 ? rzv * (1 + 0.1 * u) : rzh * (1 + 0.16 * u);
      return [sx * (rx + 0.008) * f, y, zc + cz * (rz + 0.008) * f];
    }, (u, v, p) => {
      const h = 0.62 * Math.pow(u, 1.3), a = sat(0.5 + p[0] / (rx * 1.6));     // nicht ganz mit dem Schenkel: Stoff hängt
      return [[bP, 1 - h], [bL, h * a], [bR, h * (1 - a)]];
    });
    sammler.teil(t, TON.rock); }

  // Hose mit geradem Bein
  const hHose = huelle(geo, hose, () => 0.008, 5);
  { const p = hHose.P, h = hHose.herkunft, t = new V3();
    for (let j = 0; j < h.length; j++) {
      const gb = G[h[j] * 8 + 5] + G[h[j] * 8 + 6]; if (gb < 0.35) continue;
      const x = p[j * 3], y = p[j * 3 + 1], z = p[j * 3 + 2]; beinAchse(y, x > 0 ? 'l' : 'r', t);
      const r = Math.hypot(x - t.x, z - t.z), soll = 0.052 + 0.014 * glatt(0.3, 0.8, y), k = r > 0.001 && r < soll ? 1 + (soll / r - 1) * sat((gb - 0.35) / 0.4) : 1;
      const innen = Math.sign(x) * (x - t.x) < 0 ? 0.45 : 1;
      p[j * 3] = t.x + (x - t.x) * (1 + (k - 1) * innen); p[j * 3 + 2] = t.z + (z - t.z) * k;
    } }
  sammler.teil(hHose, TON.hose);
  const hSchuh = huelle(geo, schuh, (x, y, z) => 0.01 + 0.006 * glatt(0.02, 0.1, z), 9);
  for (let j = 0; j < hSchuh.P.length / 3; j++) if (hSchuh.P[j * 3 + 1] < 0.012) hSchuh.P[j * 3 + 1] = -0.014;
  sammler.teil(hSchuh, TON.schuh);

  // Gesichtsmasse und Hautfarbe: dunkle Augenpartie, gedämpfter Hautton, Lichtkante nur an Nase, Kinn und Wangenknochen
  const kopfV = []; for (let i = 0; i < n; i++) if (G[i * 8 + 1] > 0.6) kopfV.push(i);
  const kopfZ = O.Head.z, mundY = K.nase.y - 0.035;
  let ohrY = 0, ohrZ = 0; { let c = 0; for (const i of kopfV) if (Math.abs(pos.getX(i)) > 0.083 && pos.getY(i) > O.Head.y - 0.06) { ohrY += pos.getY(i); ohrZ += pos.getZ(i); c++; } ohrY /= c || 1; ohrZ /= c || 1; }
  const hautFarbe = (t, i) => {
    const x = t.P[i * 3], y = t.P[i * 3 + 1], z = t.P[i * 3 + 2]; let k = 1;
    if (y > K.nase.y - 0.12 && z > kopfZ - 0.02) {
      for (const a of K.auge) k *= 1 - 0.5 * glatt(0.04, 0.012, Math.hypot(x - a.x, (y - a.y) * 1.25));
      k *= 1 - 0.18 * glatt(0.03, 0.0, Math.abs(Math.abs(x) - 0.03) + Math.max(0, y - augY - 0.01) * 0.5) * glatt(augY - 0.02, augY + 0.02, y);
    }
    return [TON.haut[0] * k, TON.haut[1] * k, TON.haut[2] * k]; };
  const hautKante = (t, i) => {
    const x = t.P[i * 3], y = t.P[i * 3 + 1], z = t.P[i * 3 + 2];
    if (y < K.nase.y - 0.1) return 0.45;                      // Hals und Hände
    if (z < kopfZ) return 0.2;
    let k = 0.18;
    k = Math.max(k, 1 - Math.hypot(x - K.nase.x, y - K.nase.y, z - K.nase.z) / 0.03);
    k = Math.max(k, 1 - Math.hypot(x, y - K.kinnY, (z - 0.06) * 0.6) / 0.034);
    k = Math.max(k, 0.85 * (1 - Math.hypot(Math.abs(x) - 0.058, y - (augY - 0.03)) / 0.03));
    return k; };

  // Sichtbarer Körper: Kopf, Hals, Hände. Was unter Stoff liegt, fällt weg.
  { const idx = geo.index.array, P = [], N = [], I = [], W = [], o = [], neu = new Map();
    const nr = geo.attributes.normal;
    for (let f = 0; f < idx.length; f += 3) {
      const a = idx[f], b = idx[f + 1], c = idx[f + 2];
      if ((rock[a] || hose[a] || schuh[a]) && (rock[b] || hose[b] || schuh[b]) && (rock[c] || hose[c] || schuh[c])) continue;
      for (const i of [a, b, c]) {
        let j = neu.get(i);
        if (j === undefined) { j = P.length / 3; neu.set(i, j); P.push(pos.getX(i), pos.getY(i), pos.getZ(i)); N.push(nr.getX(i), nr.getY(i), nr.getZ(i));
          I.push(sI.getX(i), sI.getY(i), sI.getZ(i), sI.getW(i)); W.push(sW.getX(i), sW.getY(i), sW.getZ(i), sW.getW(i)); }
        o.push(j);
      }
    }
    sammler.teil({ P, N, I, W, idx: o }, hautFarbe, 0, hautKante); }

  // Augen bleiben (sonst Löcher), aber dunkel; die Brauen sind grau und schmal, nicht hell (sonst ein Balken über den Augen).
  const fremd = (m, farbe, versatz) => {
    const g = m.geometry, p = g.attributes.position, nr = g.attributes.normal, si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    const map = m.skeleton.bones.map((b) => bi[b.name]);
    const P = [], N = [], I = [], W = [], t = new V3();
    for (let i = 0; i < p.count; i++) {
      kopfForm(p.getX(i), p.getY(i), p.getZ(i), t); if (versatz) versatz(t, i);
      P.push(t.x, t.y, t.z); N.push(nr.getX(i), nr.getY(i), nr.getZ(i));
      I.push(map[si.getX(i)], map[si.getY(i)], map[si.getZ(i)], map[si.getW(i)]); W.push(sw.getX(i), sw.getY(i), sw.getZ(i), sw.getW(i));
    }
    sammler.teil({ P, N, I, W, idx: Array.from(g.index.array) }, farbe, 0, 0.3);
  };
  fremd(augen, TON.auge);
  if (brauen) { brauen.geometry.computeBoundingBox(); const bb = brauen.geometry.boundingBox, my = (bb.min.y + bb.max.y) / 2;
    fremd(brauen, TON.braue, (t) => { t.y += (t.y - (O.Head.y + (my - O.Head.y) * S.kopf)) * 0.25; t.z += 0.003; }); }

  // --- Werkzeuge für kleine Teile, die auf der Oberfläche sitzen ---
  // Oberfläche des Gesichts: vorderster Punkt nahe (x, y); Seite des Kopfs: äusserster Punkt nahe (y, z).
  const flaecheZ = (x, y, r = 0.011) => { let z = -1e9;
    for (const i of kopfV) { const dx = pos.getX(i) - x, dy = pos.getY(i) - y; if (dx * dx + dy * dy < r * r && pos.getZ(i) > kopfZ && pos.getZ(i) > z) z = pos.getZ(i); }
    return z > -1e8 ? z : K.nase.z - 0.04; };
  const seiteX = (s, y, z) => { let m = 0.075;
    for (const i of kopfV) { const dy = pos.getY(i) - y, dz = pos.getZ(i) - z; if (dy * dy + dz * dz < 1.2e-4 && s * pos.getX(i) > m) m = s * pos.getX(i); }
    return m; };
  // Gewichte vom nächsten Punkt einer Hülle (damit Zubehör mit dem Stoff darunter mitgeht)
  const gewVon = (hu) => (p) => { let b = 0, bd = 1e9;
    for (let j = 0; j < hu.P.length / 3; j++) { const d = (hu.P[j * 3] - p[0]) ** 2 + (hu.P[j * 3 + 1] - p[1]) ** 2 + (hu.P[j * 3 + 2] - p[2]) ** 2; if (d < bd) { bd = d; b = j; } }
    return [0, 1, 2, 3].map((k) => [hu.I[b * 4 + k], hu.W[b * 4 + k]]).filter((x) => x[1] > 0); };
  const vorneZ = (hus, x, y, r = 0.012) => { let z = -1e9;
    for (const hu of hus) for (let j = 0; j < hu.P.length / 3; j++) { const dx = hu.P[j * 3] - x, dy = hu.P[j * 3 + 1] - y; if (dx * dx + dy * dy < r * r && hu.P[j * 3 + 2] > zc + 0.005 && hu.P[j * 3 + 2] > z) z = hu.P[j * 3 + 2]; }
    return z > -1e8 ? z : zc + 0.08; };
  // Röhre entlang eines Linienzugs (Brillenrahmen, Bügel, Kette, Schlüsselring); Rahmen aus Tangente und fester Bezugsachse.
  const roehre = (pts, r, gew, seiten = 6) => {
    const m = pts.length - 1, fr = pts.map((p, i) => { const t = new V3().subVectors(pts[Math.min(m, i + 1)], pts[Math.max(0, i - 1)]).normalize();
      const ref = Math.abs(t.z) < 0.9 ? new V3(0, 0, 1) : new V3(0, 1, 0); const a = new V3().crossVectors(t, ref).normalize(), b = new V3().crossVectors(t, a).normalize(); return [a, b]; });
    return gitter(m, seiten, (u, v) => { const i = Math.round(u * m), w = v * Math.PI * 2, [a, b] = fr[i], c = Math.cos(w) * r, d = Math.sin(w) * r;
      return [pts[i].x + a.x * c + b.x * d, pts[i].y + a.y * c + b.y * d, pts[i].z + a.z * c + b.z * d]; }, (u, v, p) => gew(p), true);
  };
  // Dünner Streifen auf der Gesichtshaut (Falten): Linienzug in (x, y), z von der Oberfläche
  const falte = (pts, breite) => gitter(pts.length - 1, 1, (u, v) => { const i = Math.round(u * (pts.length - 1)), a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, x = pts[i][0] - dy / l * (v - 0.5) * breite, y = pts[i][1] + dx / l * (v - 0.5) * breite;
    return [x, y, flaecheZ(pts[i][0], pts[i][1]) + 0.0022]; }, () => [[bi.Head, 1]]);
  const kreis = (cx, cy, cz, rx, ry, N = 24, plane = null) => Array.from({ length: N + 1 }, (_, i) => { const w = i / N * Math.PI * 2, x = cx + Math.cos(w) * rx, y = cy + Math.sin(w) * ry; return new V3(x, y, plane ? plane(x, y) : cz); });

  // --- Haar: kurz, nach hinten gekämmt, Geheimratsecken, kurze graue Koteletten; kein Bart, keine Kappe ---
  { const linie = (x, z) => { const ax = Math.abs(x), zt = glatt(ohrZ - 0.03, ohrZ + 0.03, z);
      const seite = glatt(0.058, 0.072, ax) * glatt(ohrZ + 0.1, ohrZ + 0.06, z);
      const vorn = augY + 0.052 + 0.03 * glatt(0.02, 0.05, ax) * (1 - seite) - 0.135 * seite;   // Mitte tief, Schläfen hoch (Ecken), seitlich bis zur Kotelette hinab
      return (augY - 0.08) + (vorn - (augY - 0.08)) * zt; };
    const m = new Uint8Array(n);
    for (let i = 0; i < n; i++) { if (!kopfHaut[i]) continue; const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), ax = Math.abs(x);
      if (ax > 0.079 && Math.abs(z - ohrZ) < 0.04 && Math.abs(y - ohrY) < 0.05) continue;                  // Ohr bleibt frei
      m[i] = y > linie(x, z) && y > K.kinnY ? 1 : 0; }
    const t = huelle(geo, m, (x, y, z) => 0.003 + 0.0085 * glatt(0, 0.03, y - linie(x, z)) + 0.003 * glatt(augY + 0.05, augY + 0.12, y), 3);
    // gekämmte Strähnen: feine Helligkeitsstreifen, die von der Stirn nach hinten laufen
    sammler.teil(t, (tt, i) => { const x = tt.P[i * 3], z = tt.P[i * 3 + 2], s = 0.82 + 0.18 * Math.sin(x * 330 + z * 22) * Math.cos(z * 40);
      return [TON.haar[0] * s, TON.haar[1] * s, TON.haar[2] * s]; }, 0, 0.55);
    INFO.haar = { ohrY, ohrZ }; }

  // --- Gesicht: Falten angedeutet ---
  { const dunkel = C(FARBE.haut, 0.2), m = K.nase.y, tz = [];
    const L = (pts, b = 0.0017) => sammler.teil(falte(pts, b), dunkel, 0, 0.2);
    for (const yy of [augY + 0.044, augY + 0.059]) L(Array.from({ length: 9 }, (_, i) => { const x = -0.04 + i * 0.01; return [x, yy - 0.005 * (x / 0.04) ** 2]; }), 0.0016);   // Stirnfalten
    for (const s of [1, -1]) {
      L([[s * 0.008, augY + 0.022], [s * 0.006, augY + 0.034], [s * 0.007, augY + 0.044]], 0.0018);                                                     // Zornesfalte
      for (const w of [-0.4, 0, 0.4]) L([[s * 0.058, augY + 0.002], [s * (0.058 + Math.cos(w) * 0.007), augY + 0.002 + Math.sin(w) * 0.007], [s * (0.058 + Math.cos(w) * 0.015), augY + 0.002 + Math.sin(w) * 0.015]], 0.0014);   // Krähenfüsse
      L([[s * 0.017, augY - 0.016], [s * 0.032, augY - 0.024], [s * 0.05, augY - 0.016]], 0.002);                                                      // Augenringe
      L([[s * 0.021, m + 0.003], [s * 0.031, (m + mundY) / 2], [s * 0.030, mundY + 0.005]], 0.002);                                                    // Falte von der Nase zum Mund
    }
    L(Array.from({ length: 9 }, (_, i) => { const x = -0.022 + i * 0.0055; return [x, mundY + 0.001 - 0.0045 * (x / 0.022) ** 2]; }), 0.0022);        // Mund: Winkel leicht gesenkt
    L([[-0.011, mundY - 0.018], [0, mundY - 0.021], [0.011, mundY - 0.018]], 0.0016); }                                                               // Kinnfalte

  // --- Runde Nickelbrille: dünner Rahmen, zwei kleine Glanzpunkte, KEIN heller Balken ---
  { const gl = [[bi.Head, 1]], rr = 0.0185, st = 0.013;
    const ebene = [1, -1].map((s) => { const a = K.auge[s > 0 ? 0 : 1], x0 = a.x, y0 = a.y, z0 = flaecheZ(x0, y0, 0.016), zx = flaecheZ(x0 + s * 0.022, y0, 0.016), zy = flaecheZ(x0, y0 + 0.02, 0.016);
      const sx = (zx - z0) / (s * 0.022), sy = (zy - z0) / 0.02; return (x, y) => z0 + sx * (x - x0) + sy * (y - y0) + st; });
    [1, -1].forEach((s, k) => { const a = K.auge[k], pl = ebene[k];
      sammler.teil(roehre(kreis(a.x, a.y, 0, rr, rr, 28, pl), 0.0016, () => gl, 5), TON.nickel, 0, 0.5);
      // Glanzpunkt: klein, oben aussen (Spiegelung, keine Pupille)
      const gx = a.x + s * 0.008, gy = a.y + 0.0085;
      sammler.teil(gitter(1, 10, (u, v) => { const w = v * Math.PI * 2; return [gx + Math.cos(w) * 0.0028 * u, gy + Math.sin(w) * 0.0022 * u, pl(gx, gy) + 0.001]; }, () => gl, true), TON.glanz, 1, 0);
      // Bügel: vom äusseren Rand über die Schläfe, oben aufs Ohr und dahinter hinab
      const x1 = a.x + s * rr, y1 = a.y + 0.003, z1 = pl(x1, y1), pts = [new V3(x1, y1, z1)];
      for (let i = 1; i <= 7; i++) { const u = i / 7, z = z1 + (ohrZ + 0.014 - z1) * u, y = y1 + (ohrY + 0.03 - y1) * u * u, sx = seiteX(s, y, z) + (0.003 + 0.010 * glatt(0.1, 0.6, u));
        pts.push(new V3(x1 + (s * sx - x1) * glatt(0, 0.55, u), y, z)); }
      pts.push(new V3(s * (seiteX(s, ohrY + 0.02, ohrZ - 0.015) + 0.008), ohrY + 0.022, ohrZ - 0.014), new V3(s * (seiteX(s, ohrY - 0.015, ohrZ - 0.03) + 0.008), ohrY - 0.012, ohrZ - 0.03));
      sammler.teil(roehre(pts, 0.0012, () => gl, 5), TON.nickel, 0, 0.5);
    });
    // Brücke über der Nase
    const zb = (ebene[0](0.0, K.auge[0].y + 0.004) + ebene[1](0.0, K.auge[0].y + 0.004)) / 2;
    const br = Array.from({ length: 9 }, (_, i) => { const u = i / 8, x = (u - 0.5) * 2 * (K.auge[0].x - rr + 0.002); return new V3(x, K.auge[0].y + 0.006 + 0.005 * Math.cos((u - 0.5) * Math.PI), zb + 0.001 * (1 - Math.abs(u - 0.5) * 2)); });
    sammler.teil(roehre(br, 0.0015, () => gl, 5), TON.nickel, 0, 0.5); }

  // --- Hals: steifer hoher Kragen mit Spitzen (Vatermörder), Halsbinde mit Knoten, Rockkragen ---
  const hals = { cz: -0.04, rx: 0.058, rz: 0.066, y0: 1.5 };
  { const bN = bi.neck_01, gN = () => [[bN, 1]];
    sammler.teil(gitter(3, 44, (u, v) => { const w = 0.3 + v * (2 * Math.PI - 0.6), a = Math.min(w, 2 * Math.PI - w), tip = glatt(1.5, 0.35, a);
      const h = 0.046 + 0.03 * tip, y = hals.y0 + 0.004 + h * u, f = 1 + 0.5 * tip * u * u + 0.04 * u;
      return [Math.sin(w) * hals.rx * f, y, hals.cz + Math.cos(w) * hals.rz * f]; }, gN, true), TON.kragen, 0, 0.35);
    sammler.teil(gitter(2, 40, (u, v) => { const w = v * Math.PI * 2; return [Math.sin(w) * (hals.rx + 0.007 - 0.002 * u), hals.y0 + 0.012 + 0.032 * u, hals.cz + Math.cos(w) * (hals.rz + 0.007 - 0.002 * u)]; }, gN, true), TON.binde, 0, 0.3);
    const zk = hals.cz + hals.rz + 0.012;
    sammler.teil(gitter(8, 12, (u, v) => { const a = u * Math.PI, b = v * Math.PI * 2; return [Math.cos(b) * Math.sin(a) * 0.017, hals.y0 + 0.028 + Math.cos(a) * 0.012, zk + Math.sin(b) * Math.sin(a) * 0.011]; }, gN, true), TON.binde, 0, 0.3);
    // Rockkragen: niedriger Wulst am Halsansatz, damit zwischen Schulter und Hals nichts klafft
    sammler.teil(gitter(3, 36, (u, v) => { const w = v * Math.PI * 2, y = hals.y0 - 0.026 + 0.04 * u, f = 1.22 + 0.15 * (1 - u); return [Math.sin(w) * hals.rx * f, y, hals.cz + Math.cos(w) * hals.rz * f * 1.05]; },
      () => [[bi.spine_03, 0.5], [bN, 0.5]], true), TON.rock, 0, 1); }

  // --- Weste mit Knopfreihe, Uhrkette, Taschenschlitze ---
  const hVest = huelle(geo, (() => { const m = new Uint8Array(n);
    for (let i = 0; i < n; i++) { if (!rock[i]) continue; const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      m[i] = G[i * 8] > 0.5 && z > zc + 0.01 && y < 1.488 && y > taille - 0.115 && Math.abs(x) < 0.03 + 0.092 * glatt(1.47, 1.36, y) ? 1 : 0; }
    return m; })(), (x, y, z) => 0.0235 + 0.006 * glatt(taille + 0.25, taille, y), 6);
  sammler.teil(hVest, TON.weste, 0, 0.7);
  { const gw = gewVon(hVest), gm = [], R = [hVest, hRock];
    for (let k = 0; k < 6; k++) { const y = 1.44 - k * 0.058, z = vorneZ([hVest], 0, y) + 0.002, g = gw([0, y, z]);
      sammler.teil(gitter(5, 10, (u, v) => { const a = u * Math.PI, b = v * Math.PI * 2; return [Math.cos(b) * Math.sin(a) * 0.0072, y + Math.sin(b) * Math.sin(a) * 0.0072, z + Math.cos(a) * 0.0034]; }, () => g, true), TON.messing, 0, 0.6); }
    // Uhrkette: von der dritten Knopfloche in einem Bogen zur Westentasche rechts (die Kerzenhand ist links)
    const ketteY = 1.44 - 2 * 0.058, ke = Array.from({ length: 12 }, (_, i) => { const u = i / 11, x = -0.006 - 0.082 * u, y = ketteY - 0.22 * u - 0.02 * Math.sin(u * Math.PI);
      return new V3(x, y, vorneZ(R, x, y) + 0.0045); });
    sammler.teil(roehre(ke, 0.0021, (p) => gw(p.toArray ? p.toArray() : p), 5), TON.messing, 0, 0.6);
    for (const s of [1, -1]) { const x = s * 0.07, y = 1.105, a = new V3(x - 0.022, y, vorneZ(R, x - 0.022, y) + 0.003), b = new V3(x + 0.022, y + 0.006, vorneZ(R, x + 0.022, y + 0.006) + 0.003);
      sammler.teil(roehre([a, new V3((a.x + b.x) / 2, (a.y + b.y) / 2, vorneZ(R, x, y) + 0.003), b], 0.0016, (p) => gw(p.toArray ? p.toArray() : p), 4), TON.rockDunkel, 0, 0.4); } }

  // --- Ärmelschoner an den Unterarmen, helle Manschetten am Handgelenk ---
  for (const sg of [1, -1]) { const ell = Math.abs(O.lowerarm_l.x) - ein, ay = (x) => { const v = new V3(); armAchse(x + sg * ein, v); return v; };
    const bA = bi.lowerarm_l && sg > 0 ? bi.lowerarm_l : bi.lowerarm_r, gA = () => [[bA, 1]];
    let rs = 0, ns = 0; for (let j = 0; j < hRock.P.length / 3; j++) { const x = Math.abs(hRock.P[j * 3]); if (x > ell + 0.05 && x < handX - 0.04 && G[hRock.herkunft[j] * 8 + 3] > 0.9 && hRock.P[j * 3] * sg > 0) { const a = ay(x * sg); rs += Math.hypot(hRock.P[j * 3 + 1] - a.y, hRock.P[j * 3 + 2] - a.z); ns++; } }
    const rA = ns ? rs / ns : 0.04; INFO.ermel = { rA, ns, ell, handX };
    const rohr = (x0, x1, r0, r1, N = 3, bulge = 0) => gitter(N, 20, (u, v) => { const x = x0 + (x1 - x0) * u, a = ay(x * sg), w = v * Math.PI * 2, r = r0 + (r1 - r0) * u + bulge * Math.sin(u * Math.PI);
      return [x * sg, a.y + Math.cos(w) * r * 1.0, a.z + Math.sin(w) * r]; }, gA, true);
    sammler.teil(rohr(ell + 0.042, ell + 0.138, rA + 0.0055, rA + 0.0055, 6, 0.0028), TON.schoner, 0, 0.5);
    sammler.teil(rohr(handX - 0.026, handX + 0.012, rA + 0.0035, rA + 0.0035, 3, 0.0015), TON.manschette, 0, 0.35); }

  // --- Schlüsselbund am rechten Hüftrand, hängt mit dem Schenkel ---
  { const gP = () => [[bi.pelvis, 0.8], [bi.thigh_r, 0.2]], x0 = -0.158, y0 = taille - 0.1, z0 = zc + 0.01;
    sammler.teil(roehre(Array.from({ length: 17 }, (_, i) => { const w = i / 16 * Math.PI * 2; return new V3(x0 - 0.006, y0 - 0.012 + Math.cos(w) * 0.012, z0 + Math.sin(w) * 0.012); }), 0.0016, gP, 5), TON.messing, 0, 0.6);
    [[-0.016, 0.07, 0.0], [0.0, 0.055, 0.5], [0.014, 0.065, -0.4]].forEach(([dz, len, ang], k) => {
      const x = x0 - 0.008, z = z0 + dz * 1.2, y = y0 - 0.026, sa = Math.sin(ang), ca = 0;
      const schaft = [new V3(x, y, z), new V3(x - sa * 0.004, y - len * 0.5, z + ca), new V3(x - sa * 0.008, y - len, z)];
      sammler.teil(roehre(schaft, 0.0022, gP, 4), TON.messing, 0, 0.8);
      sammler.teil(roehre(kreis(x, y - 0.004, z, 0.0065, 0.0065, 12), 0.0017, gP, 4), TON.messing, 0, 0.8);
      sammler.teil(roehre([new V3(x - sa * 0.008, y - len, z), new V3(x - sa * 0.008, y - len, z + 0.009), new V3(x - sa * 0.008, y - len + 0.006, z + 0.009)], 0.002, gP, 4), TON.messing, 0, 0.8); }); }

  koerper.visible = false; if (brauen) brauen.visible = false; augen.visible = false;
  return { geo: sammler.geo(), koerper, skel, bi, O, K };
}

// ---------- Material: Toon aus dem Stil, dazu eine warme Lichtkante (Fresnel) ----------
function figurMaterial(u) {
  const m = new THREE.MeshToonMaterial({ color: 0xffffff, vertexColors: true, gradientMap: STUFEN, side: THREE.DoubleSide });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aLeucht; attribute float aKante; varying float vLeucht; varying float vKante;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLeucht = aLeucht; vKante = aKante;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec3 uKanteOrt; uniform vec3 uKanteFarbe; uniform float uKanteKraft; varying float vLeucht; varying float vKante;`)
      .replace('#include <opaque_fragment>', `
      {
        // Kante nur dort, wo die Fläche vom Betrachter wegkippt UND zum Licht zeigt: eine harte, warme Linie am Umriss.
        vec3 V = normalize(vViewPosition);
        vec3 Lk = normalize(uKanteOrt + vViewPosition);
        float rand = 1.0 - clamp(dot(normal, V), 0.0, 1.0);
        float seite = smoothstep(-0.3, 0.25, dot(normal, Lk));
        float k = smoothstep(0.6, 0.7, rand) * seite;
        outgoingLight += uKanteFarbe * uKanteKraft * k * vKante * (1.0 - vLeucht);
        outgoingLight = mix(outgoingLight, diffuseColor.rgb * (0.35 + 1.4 * uKanteKraft), vLeucht);
      }
      #include <opaque_fragment>`);
  };
  return m;
}

// Planarer Schatten: dasselbe gehäutete Netz, nach dem Skinning vom Lichtpunkt auf den Boden projiziert.
function schattenMaterial(u) {
  const m = new THREE.MeshBasicMaterial({ color: FARBE.tinte, transparent: true, depthWrite: false, opacity: 1 });
  // Jedes Pixel nur einmal abdunkeln (sonst werden Arm über Rumpf doppelt dunkel)
  m.stencilWrite = true; m.stencilRef = 0x5c; m.stencilFunc = THREE.NotEqualStencilFunc;
  m.stencilZPass = THREE.ReplaceStencilOp; m.stencilFail = THREE.KeepStencilOp; m.stencilZFail = THREE.KeepStencilOp;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      uniform vec3 uLicht; uniform vec2 uFuss; uniform float uBoden, uMax; varying float vWeit;`)
      .replace('#include <project_vertex>', `
      vec4 wP = modelMatrix * vec4(transformed, 1.0);
      float hL = max(uLicht.y - uBoden, 0.05);
      float hP = clamp(wP.y - uBoden, 0.0, hL * 0.9);       // über dem Licht fiele der Punkt ins Unendliche
      vec2 s = wP.xz + (wP.xz - uLicht.xz) * (hP / (hL - hP));
      vec2 o = s - uFuss;
      float l = length(o);
      float lg = uMax * (1.0 - exp(-l / uMax));              // Länge weich begrenzen, wenn das Licht tief steht
      o *= l > 1e-4 ? lg / l : 1.0;
      vWeit = lg / uMax;
      vec4 mvPosition = viewMatrix * vec4(uFuss.x + o.x, uBoden, uFuss.y + o.y, 1.0);
      gl_Position = projectionMatrix * mvPosition;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vWeit;')
      .replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity * (1.0 - 0.75 * vWeit) );');
  };
  return m;
}

// ---------- Bewegungen ----------
// Spiegelt einen Clip links ↔ rechts (pickup-table greift mit rechts, die Kerze gehört in die linke Hand).
// Gespiegelt wird im Raum der Figur (x → −x), nicht in den Knochenachsen: die Achsen der Vorlage sind links und rechts
// nicht spiegelbildlich, darum: Abweichung jedes Knochens von seiner Ruhelage im Figurenraum spiegeln, auf den
// Gegenknochen legen und zurück in seine Elternachsen rechnen. Abgetastet mit 31 Stellen.
function spiegle(clip, wurzel, ruhe) {
  const knochen = []; wurzel.traverse((o) => { if (o.isBone) knochen.push(o); });
  const nach = new Map(knochen.map((b) => [b.name, b]));
  const gegen = (n) => nach.get(n.replace(/_l$/, '_§').replace(/_r$/, '_l').replace(/_§$/, '_r')) || nach.get(n);
  const alt = knochen.map((b) => [b.quaternion.clone(), b.position.clone()]);
  const mix = new THREE.AnimationMixer(wurzel), a = mix.clipAction(clip); a.play();
  const N = 30, zeiten = [], Q = new Map(knochen.map((b) => [b, []])), P = [];
  const wInv = new Q4(), mq = new Q4(), tmp = new Q4(), pv = new V3(), wInvM = new THREE.Matrix4();
  const becken = nach.get('pelvis');
  for (let i = 0; i <= N; i++) {
    const t = Math.min(i / N * clip.duration, clip.duration - 1e-4); zeiten.push(t);
    a.time = t; mix.update(0); wurzel.updateMatrixWorld(true);
    wurzel.getWorldQuaternion(wInv).invert(); wInvM.copy(wurzel.matrixWorld).invert();
    // gespiegelte Lage im Figurenraum je Knochen
    const modell = new Map();
    for (const b of knochen) { const g = gegen(b.name); g.getWorldQuaternion(mq).premultiply(wInv);
      tmp.copy(mq).multiply(ruhe.get(g).clone().invert()); tmp.y = -tmp.y; tmp.z = -tmp.z;      // Abweichung spiegeln
      modell.set(b, tmp.clone().multiply(ruhe.get(b))); }
    for (const b of knochen) {
      const eltern = b.parent && b.parent.isBone ? modell.get(b.parent) : b.parent.getWorldQuaternion(new Q4()).premultiply(wInv);
      const lokal = eltern.clone().invert().multiply(modell.get(b));
      Q.get(b).push(lokal.x, lokal.y, lokal.z, lokal.w);
    }
    becken.getWorldPosition(pv).applyMatrix4(wInvM); pv.x = -pv.x;
    pv.applyMatrix4(wurzel.matrixWorld); becken.parent.worldToLocal(pv); P.push(pv.x, pv.y, pv.z);
  }
  a.stop(); mix.uncacheRoot(wurzel);
  knochen.forEach((b, i) => { b.quaternion.copy(alt[i][0]); b.position.copy(alt[i][1]); });
  const spuren = knochen.map((b) => new THREE.QuaternionKeyframeTrack(b.name + '.quaternion', zeiten, Q.get(b)));
  spuren.push(new THREE.VectorKeyframeTrack('pelvis.position', zeiten, P));
  const c = new THREE.AnimationClip(clip.name + '_sp', clip.duration, spuren); c.userData = clip.userData;
  return c;
}

function richteClip(gltf, name, erlaubt, beckenMass, filter) {
  const clip = gltf.animations[0], spuren = []; const drift = new V3();
  for (const tr of clip.tracks) {
    const punkt = tr.name.lastIndexOf('.'); let knoten = tr.name.slice(0, punkt); const eig = tr.name.slice(punkt + 1);
    if (knoten === 'head') knoten = 'Head';
    if (!erlaubt.has(knoten) || knoten === 'root' || eig === 'scale') continue;
    if (filter && !filter(knoten)) continue;
    if (eig === 'position' && knoten !== 'pelvis') continue;      // Proportionen bleiben die der Figur
    const neu = tr.clone(); neu.name = knoten + '.' + eig;
    if (eig === 'position') {
      const w = neu.values, z = neu.times, m = z.length, T = z[m - 1] - z[0] || 1;
      drift.set(w[(m - 1) * 3] - w[0], w[(m - 1) * 3 + 1] - w[1], w[(m - 1) * 3 + 2] - w[2]);
      for (let i = 0; i < m; i++) { const u = (z[i] - z[0]) / T; for (let k = 0; k < 3; k++) w[i * 3 + k] = (w[i * 3 + k] - drift.getComponent(k) * u) * beckenMass; }
      drift.multiplyScalar(beckenMass);
    }
    spuren.push(neu);
  }
  const c = new THREE.AnimationClip(name, clip.duration, spuren); c.userData = { drift };
  return c;
}

const _a = new V3(), _b = new V3(), _c = new V3(), _t = new V3(), _ac = new V3(), _ab = new V3(), _ba = new V3(), _bc = new V3(), _achse = new V3();
const _q = new Q4(), _qp = new Q4(), _v = new V3(), _w = new V3(), _ziel = new V3();
function drehWelt(knochen, q) {
  knochen.parent.getWorldQuaternion(_qp);
  knochen.quaternion.premultiply(_qp).premultiply(q).premultiply(_qp.invert());
}

export async function ladeBibliothekar() {
  const lader = new GLTFLoader(); lader.setMeshoptDecoder(MeshoptDecoder);
  const hol = (d) => lader.loadAsync(ORT + d);
  const frist = new Promise((_, nein) => setTimeout(() => nein(new Error('Bibliothekar lädt zu lange')), 20000));
  const namen = ['mann.gltf', 'walk-relaxed.glb', 'm2m/walk-cautious.glb', 'idle-subtle.glb', 'm2m/walk-carry.glb', 'm2m/idle-lantern.glb',
    'climb-ladder.glb', 'ladder-idle.glb', 'm2m/open-door.glb', 'm2m/pickup-table.glb', 'm2m/push.glb'];
  const [mann, gR, gC, steh, trag, later, steig, leiter, tuer, nimm, schieb] = await Promise.race([Promise.all(namen.map(hol)), frist]);

  const wurzel = mann.scene;
  // Ruhelage jedes Knochens im Figurenraum (vor jeder Bewegung), fürs Spiegeln
  const ruhe = new Map(); { wurzel.updateMatrixWorld(true); const wi = wurzel.getWorldQuaternion(new Q4()).invert();
    wurzel.traverse((o) => { if (o.isBone) ruhe.set(o, o.getWorldQuaternion(new Q4()).premultiply(wi)); }); }
  const D = bereite(wurzel);
  const erlaubt = new Set(); wurzel.traverse((o) => { if (o.isBone) erlaubt.add(o.name); });
  const becken = wurzel.getObjectByName('pelvis');
  const mass = (g) => { const b = g.scene.getObjectByName('pelvis'); return b && b.position.length() > 1e-6 ? becken.position.length() / b.position.length() : 1; };
  const oben = (k) => OBEN.test(k) && !ARM_R.test(k), unten = (k) => !OBEN.test(k), rechts = (k) => ARM_R.test(k);
  const rc = (g, n, f) => richteClip(g, n, erlaubt, mass(g), f);
  const clips = {
    gC_o: rc(gC, 'gC_o', oben), gC_u: rc(gC, 'gC_u', unten), gR_o: rc(gR, 'gR_o', oben), gR_u: rc(gR, 'gR_u', unten),
    st_o: rc(steh, 'st_o', oben), st_u: rc(steh, 'st_u', unten),
    gC_r: rc(gC, 'gC_r', rechts), gR_r: rc(gR, 'gR_r', rechts), st_r: rc(steh, 'st_r', rechts), tr_o: rc(trag, 'tr_o', oben), la_o: rc(later, 'la_o', oben),
    steig: rc(steig, 'steig'), leiter: rc(leiter, 'leiter'), tuer: rc(tuer, 'tuer'), nimm: rc(nimm, 'nimm'), schieb: rc(schieb, 'schieb'),
  };

  clips.nimm = spiegle(clips.nimm, wurzel, ruhe);
  const g = new THREE.Group(); g.rotation.order = 'YXZ'; g.name = 'bibliothekar';
  wurzel.scale.setScalar(MASS); const grundY = 0.016 * MASS; wurzel.position.y = grundY; g.add(wurzel);
  const k = {}; wurzel.traverse((o) => { if (o.isBone) k[o.name] = o; });
  const knochen = D.skel.bones, merk = knochen.map((b) => b.quaternion.clone());

  const kante = { uKanteOrt: { value: new V3() }, uKanteFarbe: { value: new THREE.Color(FARBE.flamme) }, uKanteKraft: { value: 0.9 } };
  const kanteWelt = new V3(0, 3, -3);
  const netz = new THREE.SkinnedMesh(D.geo, figurMaterial(kante)); netz.name = 'bibliothekar_netz';
  D.koerper.parent.add(netz); netz.bind(D.skel, D.koerper.bindMatrix); netz.frustumCulled = false;
  netz.onBeforeRender = (r, s, cam) => { kante.uKanteOrt.value.copy(kanteWelt).applyMatrix4(cam.matrixWorldInverse); };
  const su = { uLicht: { value: new V3(0, 3, 0) }, uFuss: { value: new THREE.Vector2() }, uBoden: { value: 0.01 }, uMax: { value: 4.5 } };
  const schMat = schattenMaterial(su);
  const schatten = new THREE.SkinnedMesh(D.geo, schMat); schatten.name = 'bibliothekar_schatten';
  D.koerper.parent.add(schatten); schatten.bind(D.skel, D.koerper.bindMatrix); schatten.frustumCulled = false; schatten.renderOrder = 2; schatten.visible = false;
  schatten.onBeforeRender = () => { g.getWorldPosition(_w); su.uFuss.value.set(_w.x, _w.z); };

  const mixer = new THREE.AnimationMixer(wurzel), akt = {};
  for (const [n, c] of Object.entries(clips)) { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); akt[n] = a; }
  const dauer = (n) => akt[n].getClip().duration;

  const kerzenAnker = new THREE.Object3D(); kerzenAnker.name = 'kerzenAnker'; g.add(kerzenAnker);
  const zustand = { weg: 0, schrittWeg: 0, gang: 0, tragen: 0, steigen: 0, hoch: 0, t: 0, aName: null, aU: 0, aW: 0 };
  const versatz = { nimmDreh: 0, gang: [0, 0], phase: { gC: 0, gR: 0 }, korr: null, zyklus: 1.2, steig: 0.6 };

  // Gewichte setzen und den Mixer an den Stellen auswerten, die der Scroll vorgibt.
  const gewichte = (z) => {
    const wa = z.aName ? z.aW * (AKT_HOECHST[z.aName] ?? 1) : 0, ws = z.steigen * (1 - wa), frei = (1 - z.steigen) * (1 - wa);
    const wG = z.gang * frei, wSt = (1 - z.gang) * frei, tr = z.tragen;
    const wC = VORSICHT, wR = 1 - VORSICHT;
    akt.gC_u.setEffectiveWeight(wG * wC); akt.gR_u.setEffectiveWeight(wG * wR); akt.st_u.setEffectiveWeight(wSt);
    akt.gC_o.setEffectiveWeight(wG * (1 - tr) * wC); akt.gR_o.setEffectiveWeight(wG * (1 - tr) * wR);
    akt.gC_r.setEffectiveWeight(wG * wC); akt.gR_r.setEffectiveWeight(wG * wR); akt.st_r.setEffectiveWeight(wSt);
    akt.tr_o.setEffectiveWeight(wG * tr); akt.st_o.setEffectiveWeight(wSt * (1 - tr)); akt.la_o.setEffectiveWeight(wSt * tr);
    const anf = glatt(0, 0.12, z.hoch);
    akt.steig.setEffectiveWeight(ws * anf); akt.leiter.setEffectiveWeight(ws * (1 - anf));
    for (const n of ['tuer', 'nimm', 'schieb']) akt[n].setEffectiveWeight(z.aName === n ? wa : 0);
    const ph = mod1(z.schrittWeg / versatz.zyklus);
    akt.gC_u.time = akt.gC_o.time = akt.gC_r.time = mod1(ph + versatz.phase.gC) * dauer('gC_u');
    akt.gR_u.time = akt.gR_o.time = akt.gR_r.time = mod1(ph + versatz.phase.gR) * dauer('gR_u');
    akt.tr_o.time = mod1(ph + versatz.phase.tr) * dauer('tr_o');
    akt.st_u.time = akt.st_o.time = akt.st_r.time = mod1(z.t / dauer('st_u')) * dauer('st_u');
    akt.la_o.time = mod1(z.t / dauer('la_o')) * dauer('la_o');
    akt.leiter.time = mod1(z.t / dauer('leiter')) * dauer('leiter');
    akt.steig.time = mod1(z.hoch / versatz.steig + versatz.phase.steig) * dauer('steig');
    if (z.aName) akt[z.aName].time = Math.min(sat(z.aU) * dauer(z.aName), dauer(z.aName) - 1e-4);
    return { wa, ws, frei, wG, ph };
  };

  const auswerten = () => {
    const z = zustand;
    for (let i = 0; i < knochen.length; i++) knochen[i].quaternion.copy(merk[i]);
    const w = gewichte(z);
    mixer.update(0);
    for (let i = 0; i < knochen.length; i++) merk[i].copy(knochen[i].quaternion);
    // Körper: beim Gehen den Standfuss am Boden halten (Tabelle aus der Messung), beim Steigen anheben.
    wurzel.position.set(0, grundY + z.hoch * z.steigen * (1 - w.wa), 0);
    wurzel.rotation.y = z.aName === 'nimm' && versatz.nimmDreh ? -versatz.nimmDreh * w.wa : 0;
    // Im Stehen stehen die Füsse der Vorlage hinter dem Ursprung: nach vorn holen, damit Stehen und Standmitte im Gang
    // dieselbe Fusslage haben (sonst gleitet der Fuss beim Anhalten).
    if (versatz.halt) wurzel.position.z += (versatz.halt[0] + versatz.halt[1]) / 2 * (1 - z.gang) * w.frei;
    if (versatz.korr && w.wG > 0) { const T = versatz.korr, N = T.length, f = w.ph * N, i0 = Math.floor(f) % N, i1 = (i0 + 1) % N, a = f - Math.floor(f); wurzel.position.z += (T[i0] * (1 - a) + T[i1] * a) * w.wG; }
    if (versatz.korrY && w.ws > 0) { const T = versatz.korrY, N = T.length, f = mod1(z.hoch / versatz.steig) * N, i0 = Math.floor(f) % N, i1 = (i0 + 1) % N, a = f - Math.floor(f);
      wurzel.position.y += (T[i0] * (1 - a) + T[i1] * a) * w.ws * glatt(0, 0.12, z.hoch); }
    g.updateMatrixWorld(true);
    // Haltung des Alten: gebeugter Rücken, Kopf vorgeschoben, Blick wieder gehoben.
    const beug = 1 - 0.7 * w.ws;
    _achse.set(1, 0, 0).applyQuaternion(g.quaternion);
    for (const [n, wi] of Object.entries(GEBEUGT)) { drehWelt(k[n], _q.setFromAxisAngle(_achse, wi * beug)); k[n].updateWorldMatrix(false, true); }
    // Arme leicht vom Körper weg: der Rock trägt auf, sonst stechen die Hände in die Schösse.
    if (w.frei > 0.01) {
      _achse.set(0, 0, 1).applyQuaternion(g.quaternion);
      const arm = (0.12 - 0.04 * w.wG) * w.frei;
      drehWelt(k.upperarm_l, _q.setFromAxisAngle(_achse, -arm * (1 - z.tragen))); drehWelt(k.upperarm_r, _q.setFromAxisAngle(_achse, arm));
      k.spine_03.updateWorldMatrix(false, true);
    }
    // Kerze vor der Brust: linke Hand an einen festen Punkt vor dem Brustbein, leicht mit dem Schritt wippend.
    if (z.tragen > 0.001 && w.ws < 0.99) {
      _ziel.set(0.09, 1.06 + 0.012 * Math.sin(w.ph * Math.PI * 4) * w.wG, 0.29); g.localToWorld(_ziel);
      greif('l', _ziel, z.tragen * (1 - w.ws) * (1 - w.wa));
    }
    // Die linke Hand schliesst sich um den Griff des Leuchters
    // (beide Hände sonst locker halb geschlossen: gespreizte Finger wirken wie Krallen)
    { const fl = (0.3 + 0.7 * z.tragen) * KRUEMM, fr = 0.3 * KRUEMM;
      for (const n of FINGER) { const d = n.startsWith('thumb') ? 0.35 : 1, bl = k[n], br = k[n.slice(0, -1) + 'r'];
        if (bl) bl.quaternion.multiply(_q.setFromAxisAngle(FINGER_ACHSE, fl * d));
        if (br) br.quaternion.multiply(_q.setFromAxisAngle(FINGER_ACHSE, fr * d * SPIEGEL)); }
      k.hand_l.updateWorldMatrix(false, true); k.hand_r.updateWorldMatrix(false, true); }
    anker();
  };
  const anker = () => {
    k.hand_l.getWorldPosition(_a); k.middle_01_l.getWorldPosition(_b); _a.lerp(_b, 0.7);
    g.worldToLocal(_a); kerzenAnker.position.copy(_a); kerzenAnker.position.y += 0.02;
    kerzenAnker.updateMatrixWorld(true);
  };

  // Hand an einen Punkt im Raum führen (Schulter und Ellbogen folgen), aus trio.js.
  const greif = (seite, ziel, gewicht, pol) => {
    if (!(gewicht > 0)) return;
    const U = k['upperarm_' + seite], L = k['lowerarm_' + seite], H = k['hand_' + seite];
    U.getWorldPosition(_a); L.getWorldPosition(_b); H.getWorldPosition(_c);
    _t.copy(_c).lerp(ziel, gewicht);
    const la = _a.distanceTo(_b), lb = _b.distanceTo(_c), lt = Math.min(Math.max(_a.distanceTo(_t), 0.06), (la + lb) * 0.995);
    _ac.subVectors(_c, _a).normalize(); _ab.subVectors(_b, _a).normalize(); _ba.subVectors(_a, _b).normalize(); _bc.subVectors(_c, _b).normalize();
    const w1 = Math.acos(Math.min(1, Math.max(-1, _ba.dot(_bc)))), z1 = Math.acos(Math.min(1, Math.max(-1, (la * la + lb * lb - lt * lt) / (2 * la * lb))));
    _achse.crossVectors(_ac, _ab);
    if (_achse.lengthSq() < 1e-6) _achse.crossVectors(_ac, pol || _v.set(0, -1, 0));
    _achse.normalize();
    drehWelt(L, _q.setFromAxisAngle(_achse, z1 - w1)); U.updateWorldMatrix(false, true);
    H.getWorldPosition(_c);
    _ac.subVectors(_c, _a).normalize(); _ab.subVectors(_t, _a).normalize();
    drehWelt(U, _q.setFromUnitVectors(_ac, _ab)); U.updateWorldMatrix(false, true);
  };

  // ---------- Messen: Phasen der Gänge angleichen, Schrittlänge und Fusshaltung ----------
  // Oben- und Unten-Teile wirken auf getrennte Knochen, darum je volles Gewicht
  const nur = (namen) => { for (const [n, a] of Object.entries(akt)) a.setEffectiveWeight(namen.includes(n) ? 1 : 0); };
  const fussBahn = (setze, N = 96) => {
    const L = [], R = [];
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < knochen.length; j++) knochen[j].quaternion.copy(merk[j]);
      setze(i / N); mixer.update(0); for (let j = 0; j < knochen.length; j++) merk[j].copy(knochen[j].quaternion);
      g.updateMatrixWorld(true);
      k.foot_l.getWorldPosition(_v); L.push(_v.clone()); k.foot_r.getWorldPosition(_v); R.push(_v.clone());
    }
    return { L, R };
  };
  const vorneZeit = (name) => {
    // Phase, an der der linke Fuss am weitesten vorn ist (Fersenauftritt): danach richten wir alle Gänge aus.
    nur([name + '_u', name + '_o', name + '_r']);
    const b = fussBahn((u) => { akt[name + '_u'].time = akt[name + '_o'].time = akt[name + '_r'].time = u * dauer(name + '_u'); });
    let m = 0; for (let i = 1; i < b.L.length; i++) if (b.L[i].z > b.L[m].z) m = i;
    return m / b.L.length;
  };
  g.position.set(0, 0, 0); g.rotation.set(0, 0, 0);
  versatz.phase.gC = vorneZeit('gC'); versatz.phase.gR = vorneZeit('gR');
  { nur(['tr_o']); versatz.phase.tr = 0; }
  // Gemischter Gang: Bahn beider Füsse über einen Zyklus
  const gangBahn = () => fussBahn((u) => { Object.assign(zustand, { weg: u * versatz.zyklus, schrittWeg: u * versatz.zyklus, gang: 1, tragen: 0, steigen: 0, hoch: 0, aName: null }); gewichte(zustand); });
  const b = gangBahn(), N = b.L.length;
  // Standfuss je Phase (der tiefere, weich gewichtet) und seine Rückwärtsbewegung je Phase
  const wl = b.L.map((p, i) => 1 / (1 + Math.exp((p.y - b.R[i].y) / 0.008)));
  const ds = []; for (let i = 0; i < N; i++) {
    const n1 = (i + 1) % N, n0 = (i + N - 1) % N;
    ds.push((wl[i] * (b.L[n1].z - b.L[n0].z) + (1 - wl[i]) * (b.R[n1].z - b.R[n0].z)) * N / 2);
  }
  const zyklus = -ds.reduce((s, x) => s + x, 0) / N;      // Meter je Gangzyklus (zwei Schritte)
  // Ausgleich: der Körper bewegt sich innerhalb des Zyklus so, dass der Standfuss stillsteht.
  const korr = new Float32Array(N); let acc = 0;
  for (let i = 0; i < N; i++) { korr[i] = acc; acc += -(zyklus + ds[i]) / N; }
  const mittel = korr.reduce((s, x) => s + x, 0) / N; for (let i = 0; i < N; i++) korr[i] -= mittel;
  versatz.zyklus = zyklus; versatz.korr = korr;
  // Wie stark die Schritte beim Überblenden schrumpfen: Schrittlänge bei gang g geteilt durch die volle (gemessen, nicht linear angenommen).
  { const A = [];
    for (const gg of [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1]) {
      const bb = fussBahn((u) => { Object.assign(zustand, { weg: u * zyklus, schrittWeg: u * zyklus, gang: gg, tragen: 0, steigen: 0, hoch: 0, aName: null }); gewichte(zustand); }, 64);
      const M = bb.L.length; let sum = 0;
      for (let i = 0; i < M; i++) { const n1 = (i + 1) % M, n0 = (i + M - 1) % M, w = 1 / (1 + Math.exp((bb.L[i].y - bb.R[i].y) / 0.008));
        sum += (w * (bb.L[n1].z - bb.L[n0].z) + (1 - w) * (bb.R[n1].z - bb.R[n0].z)) * M / 2; }
      A.push([gg, Math.max(0.05, -sum / M / zyklus)]);
    }
    versatz.weite = A; INFO.weite = A.map(([a, b]) => [a, +b.toFixed(3)]); }
  // Mitte des Standes: der linke Fuss steht unter dem Körper, der rechte schwingt vorbei. Dort sieht der Gang dem Stehen
  // am ähnlichsten, darum lassen wir jeden Halt genau auf diese Phase fallen.
  { let best = 0, bz = 1e9; for (let i = 0; i < N; i++) if (wl[i] > 0.9 && Math.abs(b.L[i].z) < bz) { bz = Math.abs(b.L[i].z); best = i; }
    versatz.mitte = best / N;
    // Fusslage im Stehen gegen die Standmitte im Gang: um diesen Rest verschiebt sich der Körper beim Anhalten,
    // damit der Standfuss nicht nach hinten oder vorn gezogen wird.
    nur(['st_u', 'st_o', 'st_r']); const bs = fussBahn((u) => { akt.st_u.time = akt.st_o.time = akt.st_r.time = u * 0.01; }, 2);
    const bR = (best + (N >> 1)) % N;
    versatz.halt = [b.L[best].z + korr[best] - bs.L[0].z, b.R[bR].z + korr[bR] - bs.R[0].z];
    INFO.halt = { walkL: +b.L[best].z.toFixed(3), idleL: +bs.L[0].z.toFixed(3), walkR: +b.R[(best + (N >> 1)) % N].z.toFixed(3), idleR: +bs.R[0].z.toFixed(3) }; }
  // Rutschen messen: Weltlage des Standfusses über zwei Zyklen, nur solange er wirklich steht.
  const rutsch = () => {
    let max = 0;
    for (const seite of ['L', 'R']) {
      const bahn = []; const M = 192;
      for (let i = 0; i < M; i++) {
        const weg = (i / M) * 2 * zyklus; Object.assign(zustand, { weg, schrittWeg: weg, gang: 1, tragen: 0, steigen: 0, hoch: 0, aName: null, aW: 0 });
        g.position.z = weg; auswerten(); (seite === 'L' ? k.foot_l : k.foot_r).getWorldPosition(_v); bahn.push(_v.clone());
      }
      const yMin = Math.min(...bahn.map((p) => p.y));
      let lauf = null;
      for (const p of bahn) {
        if (p.y < yMin + 0.012) { if (!lauf) lauf = { a: p.z, b: p.z }; lauf.a = Math.min(lauf.a, p.z); lauf.b = Math.max(lauf.b, p.z); max = Math.max(max, lauf.b - lauf.a); }
        else lauf = null;
      }
    }
    g.position.set(0, 0, 0); return max;
  };
  const rutschen = rutsch();

  // Steigen: derselbe Gedanke senkrecht. Standfuss ist der, der relativ zum Körper sinkt (der andere steigt rasch zur
  // nächsten Sprosse). Der Körper muss so schnell steigen, wie der Standfuss sinkt; Rest als Ausgleichstabelle.
  nur(['steig']); versatz.phase.steig = 0;
  { const bb = fussBahn((u) => { akt.steig.time = u * dauer('steig'); }), M = bb.L.length;
    const vL = [], vR = [];
    for (let i = 0; i < M; i++) { const n1 = (i + 1) % M, n0 = (i + M - 1) % M; vL.push((bb.L[n1].y - bb.L[n0].y) * M / 2); vR.push((bb.R[n1].y - bb.R[n0].y) * M / 2); }
    const wS = vL.map((v, i) => 1 / (1 + Math.exp((v - vR[i]) / 0.05)));
    const ds = vL.map((v, i) => wS[i] * v + (1 - wS[i]) * vR[i]);
    const zy = -ds.reduce((s, x) => s + x, 0) / M;
    const kt = new Float32Array(M); let acc = 0;
    for (let i = 0; i < M; i++) { kt[i] = acc; acc += -(zy + ds[i]) / M; }
    const mt = kt.reduce((s, x) => s + x, 0) / M; for (let i = 0; i < M; i++) kt[i] -= mt;
    versatz.steig = zy; versatz.korrY = kt;
    // Sprossen: Höhe, auf der jeder Fuss jeweils steht (Weltlage im Stand), daraus der Abstand
    const auf = [];
    for (const [F, w] of [[bb.L, wS], [bb.R, wS.map((x) => 1 - x)]]) {
      let lauf = null;
      for (let r = 0; r < 2 * M; r++) { const i = r % M, y = F[i].y + zy * (r / M) + kt[i];
        if (w[i] > 0.7) { (lauf || (lauf = [])).push(y); } else if (lauf) { auf.push(lauf.reduce((s, x) => s + x, 0) / lauf.length); lauf = null; } }
    }
    auf.sort((x, y) => x - y);
    const abst = []; for (let i = 1; i < auf.length; i++) if (auf[i] - auf[i - 1] > 0.05) abst.push(auf[i] - auf[i - 1]);
    abst.sort((x, y) => x - y);
    versatz.sprosse = abst[abst.length >> 1] || zy / 4;
    INFO.steig = { auf: auf.map((x) => +x.toFixed(3)), zy: +zy.toFixed(3) };
    let hz = 0, fz = 0, pz = 0;
    for (let i = 0; i < 8; i++) { akt.steig.time = i / 8 * dauer('steig'); mixer.update(0); g.updateMatrixWorld(true);
      k.hand_l.getWorldPosition(_v); hz += _v.z / 8; k.ball_l.getWorldPosition(_v); fz += _v.z / 8; k.pelvis.getWorldPosition(_v); pz += _v.z / 8; }
    INFO.steig.z = { hand: +hz.toFixed(3), ballen: +fz.toFixed(3), becken: +pz.toFixed(3) };
    versatz.leiterZ = fz; }      // Sprossenmitte unter dem Fussballen

  // Der Clip dreht den Körper zu einem Tisch an der Seite. Unser Tisch steht vor ihm: diese Drehung (gemessen an der
  // Schulterlinie zur Griffstelle) heben wir auf, damit er beim Nehmen geradeaus zum Tisch schaut.
  { const gu = (() => { let best = 1e9, bu = 0.5; for (let i = 0; i <= 60; i++) { Object.assign(zustand, { weg: 0, schrittWeg: 0, gang: 0, tragen: 0, steigen: 0, hoch: 0, t: 0, aName: 'nimm', aU: i / 60, aW: 1 }); auswerten();
        k.hand_l.getWorldPosition(_a); if (_a.y < best) { best = _a.y; bu = i / 60; } } return bu; })();
    Object.assign(zustand, { aName: 'nimm', aU: gu, aW: 1 }); auswerten();
    k.upperarm_l.getWorldPosition(_a); k.upperarm_r.getWorldPosition(_b); _a.sub(_b);
    versatz.nimmDreh = -Math.atan2(-_a.z, _a.x); INFO.nimmDreh = +versatz.nimmDreh.toFixed(3); }
  // Griff beim Nehmen: an welcher Stelle u die linke Hand am tiefsten ist und wo sie dann steht (in B.g, Blick +Z).
  // Dort muss die Kerze stehen; ab dieser Stelle gehört sie in B.kerzenAnker.
  const griff = { u: 0.5, ort: new V3() };
  { let best = 1e9; for (let i = 0; i <= 60; i++) { const u = i / 60;
      Object.assign(zustand, { weg: 0, schrittWeg: 0, gang: 0, tragen: 0, steigen: 0, hoch: 0, t: 0, aName: 'nimm', aU: u, aW: 1 }); auswerten();
      k.hand_l.getWorldPosition(_a); k.middle_01_l.getWorldPosition(_b); _a.lerp(_b, 0.7);
      if (_a.y < best) { best = _a.y; griff.u = u; griff.ort.copy(_a); } } }
  Object.assign(zustand, { weg: 0, gang: 0, tragen: 0, steigen: 0, hoch: 0, t: 0, aName: null, aW: 0 });
  auswerten();

  const weite = (gg) => { const A = versatz.weite; if (gg >= 1) return 1; let i = 0; while (i < A.length - 2 && A[i + 1][0] < gg) i++;
    const [a0, b0] = A[i], [a1, b1] = A[i + 1], t = sat((gg - a0) / (a1 - a0)); return b0 + (b1 - b0) * t; };
  const B = {
    g, kerzenAnker, netz, schattenNetz: schatten,
    schritt: zyklus / 2,
    leiterAbstand: versatz.leiterZ,
    griff,
    sprosse: versatz.sprosse,
    messung: { info: INFO, drift: Object.fromEntries(Object.entries(clips).map(([n, c]) => [n, c.userData.drift.toArray().map((x) => +x.toFixed(3))])), zyklus, rutschen, steigZyklus: versatz.steig, phasen: { ...versatz.phase } },
    pose({ weg = 0, gang = 0, tragen = 0, steigen = 0, hoch = 0, t = 0, schrittWeg } = {}) {
      Object.assign(zustand, { weg, schrittWeg: schrittWeg ?? weg, gang: sat(gang), tragen: sat(tragen), steigen: sat(steigen), hoch: Math.max(0, hoch), t, aName: null, aW: 0, aU: 0 });
      auswerten();
    },
    aktion(name, u, gewicht = 1) {
      if (!akt[name === 'tuer' ? 'tuer' : name]) return;
      Object.assign(zustand, { aName: name, aU: u, aW: sat(gewicht) });
      auswerten();
    },
    greif(seite, zielWelt, gewicht) { greif(seite, zielWelt, gewicht); anker(); },
    schau(hoch, seit = 0) {
      if (!hoch && !seit) return;
      _achse.set(1, 0, 0).applyQuaternion(g.quaternion);
      for (const bn of [k.neck_01, k.Head]) {
        drehWelt(bn, _q.setFromAxisAngle(_achse, -hoch / 2));
        drehWelt(bn, _q.setFromAxisAngle(_v.set(0, 1, 0), seit / 2));
      }
      k.neck_01.updateWorldMatrix(false, true);
    },
    // Gang über ein Wegstück [von, bis] mit weichem Anlauf und Halt (je «anlauf» Meter). Gibt gang und schrittWeg für pose().
    // Warum: beim Überblenden Stehen↔Gehen sind die Schritte kürzer (gang mal Zyklus). Damit der Standfuss trotzdem steht,
    // muss die Schrittphase dort schneller laufen: dPhase/dWeg = 1 / (Zyklus · gang). Das hängt nur am Weg, nie an der Uhr.
    gangAuf(weg, von, bis, anlauf = 0.8) {
      const g = (w) => glatt(von, von + anlauf, w) * glatt(bis, bis - anlauf, w);
      const w = Math.min(Math.max(weg, von), bis), n = 48, h = (w - von) / n;
      // Abschnittsweise integrieren (Anlauf, gerade Strecke, Halt): sonst wandert der Rechenfehler mit dem Weg und der Fuss rutscht.
      const stueck = (a, b2) => { if (b2 <= a) return 0; let s = 0; const hh = (b2 - a) / n; for (let i = 0; i < n; i++) s += hh / weite(Math.max(g(a + (i + 0.5) * hh), GANG_MIN)); return s; };
      const m1 = Math.min(von + anlauf, (von + bis) / 2), m2 = Math.max(bis - anlauf, m1);
      const teil = (x) => stueck(von, Math.min(x, m1)) + Math.max(0, Math.min(x, m2) - m1) + stueck(m2, Math.max(x, m2));
      // fester Versatz, damit der Halt bei «bis» auf eine Standmitte fällt (Phase mitte oder mitte + ½)
      const Z = versatz.zyklus, ende = teil(bis) / Z, off = mod1(2 * (versatz.mitte - ende)) / 2;
      return { gang: g(w), schrittWeg: teil(w) + off * Z };
    },
    // Wo die Lichtkante herkommt (Weltpunkt des stärksten Lichts) und wie stark sie ist.
    kante(lichtWelt, staerke = 0.9) { kanteWelt.copy(lichtWelt); kante.uKanteKraft.value = staerke; },
    schatten(lichtWelt, staerke, maxLaenge = 4.5) {
      su.uLicht.value.copy(lichtWelt); su.uMax.value = maxLaenge; schMat.opacity = 0.6 * sat(staerke);
      schatten.visible = staerke > 0.003 && netz.visible;
    },
    sichtbar(b) { g.visible = b; },
    knochen: k,
  };
  return B;
}
