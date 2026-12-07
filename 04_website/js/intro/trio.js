// Die drei Schüler: eine freie Figur mit Skelett (Quaternius, CC0), dreimal verwendet,
// mit je eigener Frisur, dem Shirt «I ♥ Deutschunterricht», Jeans und Turnschuhen.
// Die Bewegungen (Mesh2Motion, CC0) laufen nie nach der Uhr, sondern nach dem zurückgelegten Weg.
import * as THREE from 'three';
import { GLTFLoader } from '../../vendor/three/loaders/GLTFLoader.js';
import { clone as kloneSkelett } from '../../vendor/three/utils/SkeletonUtils.js';
import { MeshoptDecoder } from '../../vendor/three/libs/meshopt_decoder.module.js';

const ORT = new URL('../../assets/figur/', import.meta.url).href;
const V3 = THREE.Vector3, Q4 = THREE.Quaternion;
const sat = (x) => Math.min(1, Math.max(0, x));
const glatt = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mod1 = (x) => x - Math.floor(x);

// Wer wie aussieht. Reihenfolge: 0 = Locken (Justin), 1 = dunkler Mittelscheitel, 2 = hellbraun, etwas länger (steigt hoch).
export const TYPEN = [
  { haar: 'locken', farbe: 0x6c4829, gross: 1.0, gang: 'Walk_Relaxed', phase: 0.0, haut: [1.0, 0.99, 0.98] },
  { haar: 'vorhang', farbe: 0x2f1d13, gross: 0.985, gang: 'Walk', phase: 0.37, haut: [1.0, 1.0, 1.0] },
  { haar: 'lang', farbe: 0x8f6c44, gross: 1.015, gang: 'Walk', phase: 0.71, haut: [1.0, 0.98, 0.97] },
];
const MASS = 0.975;          // die Vorlage ist 1.81 m gross, Schüler sind kleiner
const SCHMAL = { x: 0.84, z: 0.8, oberarm: 0.76, unterarm: 0.84, hand: 0.95, schenkel: 0.84, wade: 0.9, kopf: 1.07 };
const DRUCK = { breite: 0.6, herzU: 0.5, herzV: 0.585, herzR: 0.09 };

// ---------- Texturen ----------
function hautTextur(bild) {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(bild, 0, 0, 1024, 1024);
  const d = x.getImageData(0, 0, 1024, 1024), p = d.data;
  // Bartschatten weg: im Gesichtsfeld (oben links) dunkle, entsättigte Haut an die Wangenfarbe angleichen. Lippen und Augen bleiben.
  const wange = [0, 0, 0]; let n = 0;
  for (let j = 190; j < 215; j++) for (let i = 60; i < 90; i++) { const o = (j * 1024 + i) * 4; wange[0] += p[o]; wange[1] += p[o + 1]; wange[2] += p[o + 2]; n++; }
  wange[0] /= n; wange[1] /= n; wange[2] /= n;
  for (let j = 225; j < 400; j++) for (let i = 20; i < 370; i++) {
    const u = (i - 190) / 175, v = (j - 300) / 90;
    const k = glatt(1.05, 0.6, Math.hypot(u, v));                          // Kiefer und Kinn
    const lippe = glatt(1.0, 0.55, Math.hypot((i - 190) / 46, (j - 268) / 24));
    const a = k * (1 - lippe) * 0.86;
    if (a <= 0) continue;
    const o = (j * 1024 + i) * 4;
    p[o] += (wange[0] - p[o]) * a; p[o + 1] += (wange[1] - p[o + 1]) * a; p[o + 2] += (wange[2] - p[o + 2]) * a;
  }
  // Heller und weniger orange: die Vorlage ist sonnengebräunt
  for (let o = 0; o < p.length; o += 4) {
    const l = 0.3 * p[o] + 0.59 * p[o + 1] + 0.11 * p[o + 2];
    p[o] = Math.min(255, (p[o] + (l - p[o]) * 0.2) * 1.13 + 6);
    p[o + 1] = Math.min(255, (p[o + 1] + (l - p[o + 1]) * 0.2) * 1.15 + 6);
    p[o + 2] = Math.min(255, (p[o + 2] + (l - p[o + 2]) * 0.2) * 1.2 + 8);
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = 4;
  return t;
}

function herzPfad(x, cx, cy, s) {
  x.beginPath();
  x.moveTo(cx, cy + s * 0.92);
  x.bezierCurveTo(cx - s * 1.5, cy - s * 0.1, cx - s * 0.75, cy - s * 1.15, cx, cy - s * 0.42);
  x.bezierCurveTo(cx + s * 0.75, cy - s * 1.15, cx + s * 1.5, cy - s * 0.1, cx, cy + s * 0.92);
  x.closePath();
}

function shirtTextur() {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d');
  x.fillStyle = '#f4f1ea'; x.fillRect(0, 0, N, N);
  // feines Gewebe, damit das Weiss nicht wie Plastik wirkt
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(${90 + Math.random() * 60 | 0},${85 + Math.random() * 50 | 0},${70 + Math.random() * 40 | 0},0.022)`; x.fillRect(Math.random() * N, Math.random() * N, 1 + Math.random() * 3, 1); }
  const my = N * (1 - DRUCK.herzV), hx = N * DRUCK.herzU + 62;
  x.fillStyle = '#16130f'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = "bold 168px 'American Typewriter','Rockwell','Georgia',serif";
  x.fillText('I', N / 2 - 88, my + 6);
  x.fillStyle = '#d81e2c'; herzPfad(x, hx, my, 66); x.fill();
  const g = x.createRadialGradient(hx - 26, my - 30, 2, hx - 26, my - 30, 46);
  g.addColorStop(0, 'rgba(255,255,255,.34)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; herzPfad(x, hx, my, 66); x.fill();
  x.fillStyle = '#16130f';
  let fs = 70; const schrift = (s) => `800 ${s}px 'Helvetica Neue','Arial Narrow',Arial,sans-serif`;
  x.font = schrift(fs); fs *= 412 / x.measureText('UNTERRICHT').width; x.font = schrift(fs);
  x.fillText('DEUTSCH', N / 2, my + 128); x.fillText('UNTERRICHT', N / 2, my + 128 + fs * 0.98);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { t, herz: new THREE.Vector2(hx / N, DRUCK.herzV) };
}

function jeansTextur() {
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d');
  x.fillStyle = '#31486b'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) { const h = Math.random() < 0.5; x.fillStyle = h ? 'rgba(170,190,220,.07)' : 'rgba(10,16,30,.08)'; x.fillRect(Math.random() * N, Math.random() * N, 1, 2 + Math.random() * 5); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 9);
  return t;
}

// ---------- Geometrie: schmaler machen, anziehen ----------
const gruppeVon = (n) => (/^(pelvis|spine|clavicle|root)/.test(n) ? 0 : /^(neck|Head)/.test(n) ? 1 : /^upperarm/.test(n) ? 2 : /^lowerarm/.test(n) ? 3
  : /^(hand|index|middle|ring|pinky|thumb)/.test(n) ? 4 : /^thigh/.test(n) ? 5 : /^calf/.test(n) ? 6 : 7);

// Hülle über einem Teil des Körpers: gleiche Haut-Gewichte, geglättet (Muskeln weg) und nach aussen versetzt.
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
  const neu = new Map(), oP = [], oN = [], oI = [], oW = [], oU = [], oIdx = [], herkunft = [];
  const sI = geo.attributes.skinIndex, sW = geo.attributes.skinWeight, uv = geo.attributes.uv;
  for (const i of tris) {
    let j = neu.get(i);
    if (j === undefined) {
      j = oP.length / 3; neu.set(i, j); herkunft.push(i);
      const w = zu[i]; const l = Math.hypot(Nrm[w * 3], Nrm[w * 3 + 1], Nrm[w * 3 + 2]) || 1;
      const nx = Nrm[w * 3] / l, ny = Nrm[w * 3 + 1] / l, nz = Nrm[w * 3 + 2] / l, d = dicke(P[w * 3], P[w * 3 + 1], P[w * 3 + 2], i);
      oP.push(P[w * 3] + nx * d, P[w * 3 + 1] + ny * d, P[w * 3 + 2] + nz * d); oN.push(nx, ny, nz);
      oI.push(sI.getX(i), sI.getY(i), sI.getZ(i), sI.getW(i)); oW.push(sW.getX(i), sW.getY(i), sW.getZ(i), sW.getW(i));
      oU.push(uv.getX(i), uv.getY(i));
    }
    oIdx.push(j);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(oP, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(oN, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(oU, 2));
  g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(oI, 4));
  g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(oW, 4));
  g.setIndex(oIdx);
  g.userData.herkunft = herkunft;
  return g;
}

function bereiteKoerper(wurzel, hautBild) {
  wurzel.updateMatrixWorld(true);
  let koerper, brauen, augen;
  wurzel.traverse((o) => { if (o.isSkinnedMesh) { const n = o.material.name || ''; if (/Hair/i.test(n)) brauen = o; else if (/Eye/i.test(n)) augen = o; else koerper = o; } });
  const skel = koerper.skeleton, geo = koerper.geometry;
  const O = {}; for (const b of skel.bones) O[b.name] = koerper.worldToLocal(b.getWorldPosition(new V3()));
  const grp = skel.bones.map((b) => gruppeVon(b.name));
  const pos = geo.attributes.position, sI = geo.attributes.skinIndex, sW = geo.attributes.skinWeight, n = pos.count;
  const G = new Float32Array(n * 8);
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const w = sW.getComponent(i, k); if (w > 0) G[i * 8 + grp[sI.getComponent(i, k)]] += w; }

  // --- Schmaler: Rumpf enger, Arme und Beine dünner, Kopf etwas grösser. Die Vorlage ist ein Kraftsportler. ---
  const S = SCHMAL, schulterX = Math.abs(O.upperarm_l.x), ein = (1 - S.x) * schulterX, zc = O.spine_02.z;
  const armAchse = (x, v) => { const sA = O.upperarm_l, sH = O.hand_l, t = sat((Math.abs(x) - Math.abs(sA.x)) / (Math.abs(sH.x) - Math.abs(sA.x))); v.y = sA.y + (sH.y - sA.y) * t; v.z = sA.z + (sH.z - sA.z) * t; };
  const beinAchse = (y, s, v) => {
    const a = O['thigh_' + s], b = O['calf_' + s], c = O['foot_' + s];
    if (y > b.y) { const t = sat((a.y - y) / (a.y - b.y)); v.x = a.x + (b.x - a.x) * t; v.z = a.z + (b.z - a.z) * t; }
    else { const t = sat((b.y - y) / (b.y - c.y)); v.x = b.x + (c.x - b.x) * t; v.z = b.z + (c.z - b.z) * t; }
  };
  const ax = new V3(), aus = new V3(), teil = new V3();
  const forme = (attr, i) => {
    const x = attr.getX(i), y = attr.getY(i), z = attr.getZ(i), sgn = Math.sign(x) || 1, g = G.subarray(i * 8, i * 8 + 8);
    aus.set(0, 0, 0);
    const dazu = (w, px, py, pz) => { if (w > 0) aus.x += px * w, aus.y += py * w, aus.z += pz * w; };
    dazu(g[0], x * S.x, y, zc + (z - zc) * S.z);
    dazu(g[1], x * S.kopf, O.Head.y + (y - O.Head.y) * S.kopf, O.Head.z + (z - O.Head.z) * S.kopf);
    armAchse(x, ax);
    for (const [k, f] of [[2, S.oberarm], [3, S.unterarm], [4, S.hand]]) dazu(g[k], x - sgn * ein, ax.y + (y - ax.y) * f, ax.z + (z - ax.z) * f);
    beinAchse(y, sgn > 0 ? 'l' : 'r', teil);
    for (const [k, f] of [[5, S.schenkel], [6, S.wade], [7, 1]]) dazu(g[k], teil.x + (x - teil.x) * f, y, teil.z + (z - teil.z) * f);
    attr.setXYZ(i, aus.x, aus.y, aus.z);
  };
  for (let i = 0; i < n; i++) forme(pos, i);
  pos.needsUpdate = true;
  // Brauen und Augen sitzen am Kopf: gleiche Vergrösserung
  if (brauen) { const p = brauen.geometry.attributes.position; brauen.geometry.computeBoundingBox(); const my = (brauen.geometry.boundingBox.min.y + brauen.geometry.boundingBox.max.y) / 2;
    for (let i = 0; i < p.count; i++) p.setY(i, my + (p.getY(i) - my) * 0.62 - 0.002); }
  for (const m of [brauen, augen]) {
    if (!m) continue; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * S.kopf, O.Head.y + (p.getY(i) - O.Head.y) * S.kopf, O.Head.z + (p.getZ(i) - O.Head.z) * S.kopf);
  }

  // --- Kleider: welche Stellen des Körpers bedeckt sind ---
  const saum = O.pelvis.y - 0.045, guertel = O.pelvis.y + 0.05, aermelX = schulterX - ein + 0.155, brustY = O.spine_03.y + 0.035;
  const shirt = new Uint8Array(n), hose = new Uint8Array(n), schuh = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const x = pos.getX(i), y = pos.getY(i), g = G.subarray(i * 8, i * 8 + 8);
    const rumpf = g[0] + g[5] > 0.45 && g[1] < 0.22, arm = g[2] + g[3] > 0.5 && Math.abs(x) < aermelX;
    shirt[i] = y > saum && (rumpf || arm || (g[0] + g[2] > 0.6 && g[1] < 0.22 && Math.abs(x) < aermelX)) ? 1 : 0;
    schuh[i] = g[7] > 0.5 || y < 0.085 ? 1 : 0;
    hose[i] = !schuh[i] && y < guertel && y > 0.07 && g[0] + g[5] + g[6] > 0.5 ? 1 : 0;
    if (y < 0.13 && y > 0.045 && g[6] > 0.5) hose[i] = 1;      // Hosenbein fällt bis auf den Schuh
  }
  const gShirt = huelle(geo, shirt, (x, y) => 0.012 + (Math.abs(x) > schulterX - ein + 0.02 ? 0.006 : 0), 7);
  const gHose = huelle(geo, hose, () => 0.01, 5);
  // Lockerer Schnitt: das Shirt fällt von der Brust gerade herunter, die Jeans hat ein gerades Bein.
  { const p = gShirt.attributes.position, h = gShirt.userData.herkunft, brustB = 0.158, brustT = 0.118;
    for (let i = 0; i < p.count; i++) {
      const g0 = G[h[i] * 8] + G[h[i] * 8 + 5]; if (g0 < 0.5) continue;
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), fall = glatt(brustY + 0.02, brustY - 0.2, y) * g0;
      const e = Math.hypot(x / brustB, (z - zc) / brustT);        // 1 = auf der Brust-Ellipse
      if (e < 1 && e > 0.01) { const k = 1 + (1 / e - 1) * fall; p.setXYZ(i, x * k, y, zc + (z - zc) * k); }
    } }
  { const p = gHose.attributes.position, h = gHose.userData.herkunft, t = new V3();
    for (let i = 0; i < p.count; i++) {
      const gb = G[h[i] * 8 + 5] + G[h[i] * 8 + 6]; if (gb < 0.35) continue;
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i); beinAchse(y, x > 0 ? 'l' : 'r', t);
      const r = Math.hypot(x - t.x, z - t.z), soll = 0.074 + 0.03 * glatt(0.3, 0.85, y), k = r > 0.001 && r < soll ? 1 + (soll / r - 1) * sat((gb - 0.35) / 0.4) : 1;
      // innen (zwischen den Beinen) nicht aufblasen, sonst stossen die Hosenbeine zusammen
      const innen = Math.sign(x) * (x - t.x) < 0 ? 0.45 : 1;
      p.setXYZ(i, t.x + (x - t.x) * (1 + (k - 1) * innen), y, t.z + (z - t.z) * k);
    } }
  const gSchuh = huelle(geo, schuh, (x, y, z) => 0.014 + 0.01 * glatt(0.02, 0.1, z), 9);
  // Shirt: Aufdruck von vorn aufprojiziert, Rücken und Ärmel bleiben weiss
  { const p = gShirt.attributes.position, nr = gShirt.attributes.normal, u = gShirt.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      if (nr.getZ(i) < -0.05) u.setXY(i, 0.02, 0.02);
      else u.setXY(i, sat(0.5 + p.getX(i) / DRUCK.breite), sat(0.5 + (p.getY(i) - brustY) / DRUCK.breite));
    } }
  { const p = gHose.attributes.position, u = gHose.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) + p.getZ(i) * 0.6, p.getY(i)); }
  // Schuh: flache Sohle, helle Kappe
  { const p = gSchuh.attributes.position, farbe = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i); if (y < 0.012) p.setY(i, -0.016);
      const sohle = y < 0.034, c = sohle ? [0.07, 0.06, 0.055] : [0.95, 0.95, 0.96];      // weisse Turnschuhe, dunkle Sohle
      farbe.set(c, i * 3);
    }
    gSchuh.setAttribute('color', new THREE.BufferAttribute(farbe, 3)); }
  // Körper: was ganz unter Stoff liegt, wird nicht gezeichnet (nichts kann durchstechen)
  { const idx = geo.index.array, bleibt = [], zu = (i) => shirt[i] || hose[i] || schuh[i];
    for (let f = 0; f < idx.length; f += 3) if (!(zu(idx[f]) && zu(idx[f + 1]) && zu(idx[f + 2]))) bleibt.push(idx[f], idx[f + 1], idx[f + 2]);
    geo.setIndex(bleibt); }

  const teile = {};
  for (const [name, g] of [['shirt', gShirt], ['hose', gHose], ['schuh', gSchuh]]) {
    const m = new THREE.SkinnedMesh(g); m.name = 'kleid_' + name; koerper.parent.add(m); m.bind(skel, koerper.bindMatrix); teile[name] = m;
  }
  koerper.name = 'koerper'; if (brauen) brauen.name = 'brauen'; if (augen) augen.name = 'augen';
  return { O, hautTex: hautTextur(hautBild), kopfDreh: O.Head };
}

// ---------- Frisuren ----------
function lockenGeo(kappe, O) {
  // Locken: viele kleine, leicht verdrehte Ringe und Kugeln auf der Kopfhaut, oben und über der Stirn voll, an den Seiten kurz.
  const p = kappe.attributes.position, nr = kappe.attributes.normal, teile = [];
  let saat = 7; const rnd = () => { saat = (saat * 16807) % 2147483647; return saat / 2147483647; };
  const yMin = O.Head.y + 0.085, yMax = O.Head.y + 0.2;
  const m = new THREE.Matrix4(), q = new Q4(), e = new THREE.Euler(), v = new V3(), nn = new V3(), sk = new V3();
  for (let i = 0; i < p.count; i += 1) {
    v.fromBufferAttribute(p, i); nn.fromBufferAttribute(nr, i);
    if (v.y < yMin - 0.03) continue;
    const hoch = glatt(yMin - 0.03, yMax - 0.05, v.y), vorn = glatt(-0.02, 0.07, v.z);
    const voll = Math.max(hoch, vorn * glatt(yMin, yMin + 0.05, v.y));
    if (voll < 0.2 && rnd() > 0.3) continue;
    const r = 0.0085 + 0.0075 * voll + rnd() * 0.004;
    v.addScaledVector(nn, 0.002 + 0.022 * voll * (0.4 + rnd()));
    if (vorn > 0.6 && hoch > 0.3) v.z += 0.012 * rnd(), v.y -= 0.012 * rnd();      // fällt in die Stirn
    e.set(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28); q.setFromEuler(e);
    const ring = rnd() < 0.72;
    const g = ring ? new THREE.TorusGeometry(r, r * 0.48, 6, 11) : new THREE.IcosahedronGeometry(r * 1.05, 1);
    sk.set(1, 1, ring ? 1.5 : 1); m.compose(v, q, sk); g.applyMatrix4(m);
    teile.push(g.index ? g.toNonIndexed() : g);
  }
  let anzahl = 0; for (const g of teile) anzahl += g.attributes.position.count;
  const P = new Float32Array(anzahl * 3), Nn = new Float32Array(anzahl * 3); let o = 0;
  for (const g of teile) { P.set(g.attributes.position.array, o); Nn.set(g.attributes.normal.array, o); o += g.attributes.position.count * 3; g.dispose(); }
  const aus = new THREE.BufferGeometry();
  aus.setAttribute('position', new THREE.BufferAttribute(P, 3)); aus.setAttribute('normal', new THREE.BufferAttribute(Nn, 3));
  return aus;
}

// Glattes Haar mit Mittelscheitel: eine Schale um den Schädel, vom Scheitel aus nach beiden Seiten gekämmt.
// ende(w) gibt an, bis auf welche Höhe das Haar bei Winkel w reicht (0 = vorn, ±π = hinten).
function scheitelGeo(O, { ende, dickeOben, dickeSeite, straehnen = 30 }) {
  const C = new V3(0, O.Head.y + 0.142, -0.012), rx = 0.08, ry = 0.094, rz = 0.099, SP = 96, ZL = 30;
  const P = [], I = [];
  for (let s = 0; s <= SP; s++) {
    const w = -Math.PI + (s / SP) * 2 * Math.PI, aw = Math.abs(w), sx = Math.sin(w), cz = Math.cos(w);
    const yE = ende(aw), rille = 1 + 0.3 * Math.sin(w * straehnen) * (0.55 + 0.45 * Math.sin(w * 7.3 + 1));
    const phiE = yE >= C.y ? Math.acos(sat((yE - C.y) / ry)) : Math.PI / 2, fall = Math.max(0, C.y - yE), lang = phiE * 0.1 + fall;
    for (let k = 0; k <= ZL; k++) {
      const u = k / ZL, weg = u * lang; let x, y, z;
      const dicke = (dickeOben + (dickeSeite - dickeOben) * glatt(0.1, 0.9, Math.min(1, weg / 0.1)) * Math.abs(sx)) * (1 + (rille - 1) * glatt(0.05, 0.5, u)) * (1 - 0.55 * glatt(0.8, 1, u));
      const tal = 1 - 0.85 * Math.exp(-Math.pow(weg / 0.013, 2)) * glatt(-0.6, 0.2, cz);          // Scheitelrinne
      if (weg <= phiE * 0.1) {
        const phi = weg / 0.1, sp = Math.sin(phi), cp = Math.cos(phi), d = dicke * tal;
        x = sx * sp * (rx + d); y = C.y + cp * (ry + d * 0.9); z = C.z + cz * sp * (rz + d);
      } else {
        const t = weg - phiE * 0.1, eng = 1 - 0.9 * t;      // unterhalb des Schädels fällt es gerade, leicht zum Hals hin
        x = sx * (rx + dicke) * eng; y = C.y - t; z = C.z + cz * (rz + dicke) * (cz < 0 ? 1 - 1.6 * t : eng);
      }
      P.push(x, y, z);
    }
  }
  for (let s = 0; s < SP; s++) for (let k = 0; k < ZL; k++) { const a = s * (ZL + 1) + k, b = a + ZL + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  return g;
}

function kuerze(geo, yGrenze, faktor) {
  // Langes Haar auf Kinnlänge stauchen: oberhalb der Grenze bleibt alles, darunter rückt es zusammen.
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < yGrenze) p.setY(i, yGrenze - (yGrenze - y) * faktor); }
  p.needsUpdate = true; geo.computeVertexNormals();
  return geo;
}

// ---------- Bewegungen ----------
function richteClip(gltf, name, erlaubt, beckenMass) {
  const clip = gltf.animations[0], spuren = []; const drift = new V3();
  for (const tr of clip.tracks) {
    const punkt = tr.name.lastIndexOf('.'); let knoten = tr.name.slice(0, punkt); const eig = tr.name.slice(punkt + 1);
    if (knoten === 'head') knoten = 'Head';
    if (!erlaubt.has(knoten) || knoten === 'root' || eig === 'scale') continue;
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
const _q = new Q4(), _qp = new Q4(), _v = new V3();
function drehWelt(knochen, q) {
  knochen.parent.getWorldQuaternion(_qp);
  knochen.quaternion.premultiply(_qp).premultiply(q).premultiply(_qp.invert());
}

function baueFigur(vorlage, daten, clips, haare, typ, mats) {
  const wurzel = kloneSkelett(vorlage);
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const mass = MASS * typ.gross;
  wurzel.scale.setScalar(mass); wurzel.position.y = 0.016 * mass; g.add(wurzel);
  const k = {}; wurzel.traverse((o) => { if (o.isBone) k[o.name] = o; });
  const haarMat = new THREE.MeshStandardMaterial({ color: typ.farbe, roughness: 0.58, side: THREE.DoubleSide });
  const haut = new THREE.MeshStandardMaterial({ map: daten.hautTex, roughness: 0.72, color: new THREE.Color(typ.haut[0], typ.haut[1], typ.haut[2]).multiplyScalar(0.8) });
  wurzel.traverse((o) => {
    if (!o.isSkinnedMesh) return;
    o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true;
    if (o.name === 'koerper') o.material = haut;
    else if (o.name === 'brauen') o.material = haarMat;
    else if (o.name === 'augen') { o.material = mats.auge; o.castShadow = false; }
    else if (o.name === 'kleid_shirt') o.material = mats.shirt;
    else if (o.name === 'kleid_hose') o.material = mats.hose;
    else if (o.name === 'kleid_schuh') o.material = mats.schuh;
  });
  // Frisur hängt am Kopfknochen und macht dessen Vergrösserung mit
  wurzel.updateMatrixWorld(true);
  const halter = new THREE.Group(); k.Head.add(halter);
  const inv = new THREE.Matrix4().copy(k.Head.matrixWorld).invert();
  const zumKopf = new THREE.Matrix4().multiplyMatrices(inv, wurzel.matrixWorld);
  for (const geo of haare[typ.haar]) {
    const m = new THREE.Mesh(geo, haarMat); m.castShadow = true; m.receiveShadow = true;
    m.applyMatrix4(zumKopf); halter.add(m);
  }
  halter.scale.setScalar(SCHMAL.kopf);

  const mixer = new THREE.AnimationMixer(wurzel), akt = {};
  for (const [n, c] of Object.entries(clips)) { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); akt[n] = a; }
  const geh = akt[typ.gang], steh = akt.Idle_Subtle, steig = akt.Climb, leiterSteh = akt.Ladder_Idle;
  const F = { g, k, mixer, akt, typ, mass, schrittLaenge: 1.3, steigHoehe: 0.6 };

  const merk = ['upperarm_l', 'upperarm_r', 'lowerarm_l', 'lowerarm_r', 'thigh_l', 'thigh_r', 'foot_l', 'foot_r', 'spine_01', 'spine_02', 'neck_01', 'Head'].map((n) => [k[n], k[n].quaternion.clone()]);
  const setze = (wG, wS, wL) => {
    geh.setEffectiveWeight(wG); steig.setEffectiveWeight(wS); leiterSteh.setEffectiveWeight(wL); steh.setEffectiveWeight(Math.max(0, 1 - wG - wS - wL));
  };
  // Messen, wie weit ein Durchlauf trägt: der Fuss, der am Boden (an der Sprosse) steht, wandert genau so schnell zurück, wie der Körper vorwärtskommt.
  const messe = (a, achse) => {
    const N = 96, d = a.getClip().duration, w = [], h = []; const alt = [geh, steig, leiterSteh, steh].map((x) => x.getEffectiveWeight());
    for (const x of [geh, steig, leiterSteh, steh]) x.setEffectiveWeight(x === a ? 1 : 0);
    for (let i = 0; i < N; i++) { a.time = i / N * d; mixer.update(0); g.updateMatrixWorld(true); k.foot_l.getWorldPosition(_v); w.push(_v.getComponent(achse)); h.push(_v.y); }
    [geh, steig, leiterSteh, steh].forEach((x, i) => x.setEffectiveWeight(alt[i]));
    const hMin = Math.min(...h), hMax = Math.max(...h), tempo = [];
    for (let i = 0; i < N; i++) {
      const v = (w[(i + 1) % N] - w[(i + N - 1) % N]) / (2 * d / N);
      if (achse === 2 ? h[i] < hMin + 0.18 * (hMax - hMin) && v < 0 : v < 0) tempo.push(-v);
    }
    if (achse === 1) {
      // Klettern: jeder Fuss steht die halbe Zeit auf einer Sprosse und wandert dabei so weit nach unten, wie der Körper steigt.
      let ab = 0; for (let i = 0; i < N; i++) ab += Math.max(0, w[i] - w[(i + 1) % N]);
      return 2 * ab;
    }
    tempo.sort((x, y) => x - y);
    return (tempo[tempo.length >> 1] || 0) * d;
  };
  g.position.set(0, 0, 0); g.rotation.set(0, 0, 0);
  F.schrittLaenge = messe(geh, 2) || 1.3;
  F.steigHoehe = messe(steig, 1) || 0.6;

  // Haltung für diesen Scroll-Stand. weg = zurückgelegte Meter, hoch = gestiegene Meter, t = Uhr (nur fürs Atmen im Stehen).
  F.pose = ({ weg = 0, gang = 0, hoch = 0, steigen = 0, anLeiter = 0, t = 0 }) => {
    const wS = steigen, wL = anLeiter * (1 - wS), wG = gang * (1 - wS - wL);
    setze(wG, wS, wL);
    geh.time = mod1(weg / F.schrittLaenge + typ.phase) * geh.getClip().duration;
    steig.time = mod1(hoch / F.steigHoehe) * steig.getClip().duration;
    steh.time = mod1((t + typ.phase * 5) / steh.getClip().duration) * steh.getClip().duration;
    leiterSteh.time = mod1(t / leiterSteh.getClip().duration) * leiterSteh.getClip().duration;
    // Der Mixer schreibt nur, was sich geändert hat. Was Hände, Blick und Haltung im letzten Bild verstellt haben, zuerst zurücksetzen.
    for (const [b, q] of merk) b.quaternion.copy(q);
    mixer.update(0);
    for (const [b, q] of merk) q.copy(b.quaternion);
    g.updateMatrixWorld(true);
    const frei = 1 - wS - wL;
    if (frei > 0.01) {
      _achse.set(0, 0, 1).applyQuaternion(g.quaternion);
      const arm = (0.2 - 0.07 * wG) * frei, bein = 0.075 * (1 - wG) * frei;
      drehWelt(k.upperarm_l, _q.setFromAxisAngle(_achse, -arm)); drehWelt(k.upperarm_r, _q.setFromAxisAngle(_achse, arm));
      if (bein > 0.001) {
        drehWelt(k.thigh_l, _q.setFromAxisAngle(_achse, -bein)); drehWelt(k.thigh_r, _q.setFromAxisAngle(_achse, bein));
        k.pelvis.updateWorldMatrix(false, true);
        drehWelt(k.foot_l, _q.setFromAxisAngle(_achse, bein)); drehWelt(k.foot_r, _q.setFromAxisAngle(_achse, -bein));
      }
      k.pelvis.updateWorldMatrix(false, true);
    }
  };
  // Oberkörper nach vorn beugen (zum Tisch hinunter)
  F.beuge = (w) => {
    if (!w) return;
    _achse.set(1, 0, 0).applyQuaternion(g.quaternion);
    drehWelt(k.spine_01, _q.setFromAxisAngle(_achse, w / 2)); k.spine_01.updateWorldMatrix(false, true);
    drehWelt(k.spine_02, _q.setFromAxisAngle(_achse, w / 2)); k.spine_01.updateWorldMatrix(false, true);
  };
  // Hand an einen Punkt im Raum führen (Schulter und Ellbogen folgen). gewicht 0–1.
  F.greif = (seite, ziel, gewicht, pol) => {
    if (gewicht <= 0) return;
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
  // Kopf heben (hoch > 0 = nach oben) und zur Seite drehen, verteilt auf Hals und Kopf.
  F.schau = (hoch, seit = 0) => {
    if (!hoch && !seit) return;
    _achse.set(1, 0, 0).applyQuaternion(g.quaternion);
    for (const b of [k.neck_01, k.Head]) {
      drehWelt(b, _q.setFromAxisAngle(_achse, -hoch / 2));
      drehWelt(b, _q.setFromAxisAngle(_v.set(0, 1, 0), seit / 2));
    }
    k.neck_01.updateWorldMatrix(false, true);
  };
  // Mitte der Faust (dort sitzt, was er trägt)
  F.faust = (seite, aus) => { k['hand_' + seite].getWorldPosition(aus); k['middle_01_' + seite].getWorldPosition(_v); return aus.lerp(_v, 0.75); };
  F.schulter = (seite, aus) => k['upperarm_' + seite].getWorldPosition(aus);
  return F;
}

export async function ladeTrio() {
  const lader = new GLTFLoader(); lader.setMeshoptDecoder(MeshoptDecoder);
  const hol = (d) => lader.loadAsync(ORT + d);
  const bild = (d) => new Promise((ok, nein) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => nein(new Error('Bild fehlt: ' + d)); i.src = ORT + d; });
  const frist = new Promise((_, nein) => setTimeout(() => nein(new Error('Figur lädt zu lange')), 20000));
  const [mann, gehA, gehB, steh, steig, leiter, hKurz, hScheitel, hLang, hautBild, augeBild] = await Promise.race([Promise.all([
    hol('mann.gltf'), hol('walk-relaxed.glb'), hol('walk.glb'), hol('idle-subtle.glb'), hol('climb-ladder.glb'), hol('ladder-idle.glb'),
    hol('haar-kurz.gltf'), hol('haar-scheitel.gltf'), hol('haar-lang.gltf'), bild('haut.jpg'), bild('auge.png'),
  ]), frist]);

  const vorlage = mann.scene;
  const daten = bereiteKoerper(vorlage, hautBild);
  const erlaubt = new Set(); vorlage.traverse((o) => { if (o.isBone) erlaubt.add(o.name); });
  const becken = vorlage.getObjectByName('pelvis');
  const mass = (g) => { const b = g.scene.getObjectByName('pelvis'); return b && b.position.length() > 1e-6 ? becken.position.length() / b.position.length() : 1; };
  const clips = {
    Walk_Relaxed: richteClip(gehA, 'Walk_Relaxed', erlaubt, mass(gehA)), Walk: richteClip(gehB, 'Walk', erlaubt, mass(gehB)),
    Idle_Subtle: richteClip(steh, 'Idle_Subtle', erlaubt, mass(steh)), Climb: richteClip(steig, 'Climb', erlaubt, mass(steig)),
    Ladder_Idle: richteClip(leiter, 'Ladder_Idle', erlaubt, mass(leiter)),
  };
  const netz = (g) => { let m; g.scene.updateMatrixWorld(true); g.scene.traverse((o) => { if (o.isMesh && !m) m = o; }); const geo = m.geometry.clone(); geo.applyMatrix4(m.matrixWorld); return geo; };
  const kurz = netz(hKurz), scheitel = netz(hScheitel), lang = kuerze(netz(hLang), daten.O.Head.y + 0.075, 0.42);
  const hy = daten.O.Head.y;
  const haare = {
    locken: [kurz, lockenGeo(kurz, daten.O)], scheitel: [scheitel], altLang: [lang],
    // dunkel, Mittelscheitel, vorn als Vorhang zur Seite, Ohren frei
    vorhang: [kurz, scheitelGeo(daten.O, { dickeOben: 0.016, dickeSeite: 0.026, straehnen: 34,
      ende: (w) => hy + (w < 0.9 ? 0.222 - 0.074 * Math.pow(w / 0.9, 1.5) : w < 1.9 ? 0.148 - 0.012 * glatt(0.9, 1.9, w) : 0.136 - 0.09 * glatt(1.9, 2.7, w)) })],
    // hellbraun, Mittelscheitel, glatt und länger, fällt über die Ohren
    lang: [kurz, scheitelGeo(daten.O, { dickeOben: 0.012, dickeSeite: 0.017, straehnen: 40,
      ende: (w) => hy + (w < 0.8 ? 0.22 - 0.105 * Math.pow(w / 0.8, 1.6) : w < 1.15 ? 0.115 - 0.075 * glatt(0.8, 1.15, w) : 0.04 - 0.015 * glatt(1.15, 2.6, w)) })],
  };

  const augeTex = new THREE.Texture(augeBild); augeTex.colorSpace = THREE.SRGBColorSpace; augeTex.flipY = false; augeTex.needsUpdate = true;
  const druck = shirtTextur(), puls = { value: 1 };
  // Das Weiss ist bewusst gedämpft: direkt neben der Kerze würde ein reinweisses Shirt ausbrennen.
  const shirt = new THREE.MeshStandardMaterial({ map: druck.t, color: 0xb9b4aa, roughness: 0.95, side: THREE.DoubleSide });
  shirt.onBeforeCompile = (sh) => {
    sh.uniforms.uPuls = puls; sh.uniforms.uHerz = { value: druck.herz };
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uPuls; uniform vec2 uHerz;')
      .replace('#include <map_fragment>', `
        vec2 hd = vMapUv - uHerz;
        vec2 hUv = length(hd) < ${DRUCK.herzR.toFixed(3)} ? uHerz + hd / uPuls : vMapUv;
        diffuseColor *= texture2D(map, hUv);`);
  };
  const mats = {
    shirt, auge: new THREE.MeshStandardMaterial({ map: augeTex, roughness: 0.25 }),
    hose: new THREE.MeshStandardMaterial({ map: jeansTextur(), roughness: 0.88, side: THREE.DoubleSide }),
    schuh: new THREE.MeshStandardMaterial({ vertexColors: true, color: 0xc9c9cc, roughness: 0.55 }),
  };
  const figuren = TYPEN.map((typ) => baueFigur(vorlage, daten, clips, haare, typ, mats));
  // Das Herz schlägt: zwei kurze Schläge, dann Ruhe.
  const schlag = (t) => { const u = mod1(t / 1.25); return 1 + 0.085 * (Math.exp(-Math.pow((u - 0.08) / 0.05, 2)) + 0.6 * Math.exp(-Math.pow((u - 0.3) / 0.06, 2))); };
  return { figuren, takt: (t) => { puls.value = schlag(t); } };
}
