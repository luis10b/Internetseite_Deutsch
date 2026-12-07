// Der Bibliothekar (Gewand-Silhouette), seine Hände für die Nahaufnahme, die Kerze.
import * as THREE from 'three';
import { FARBE, toon, flach } from './stil.js';

function schatten(o) { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; }

// Rotationskörper mit Faltenwurf: die Falten werden zum Saum hin tiefer.
function faltenKoerper(prof, seg, falten, tiefe, hoehe) {
  const geo = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), seg);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const w = Math.atan2(z, x), k = Math.pow(Math.max(0, 1 - y / hoehe), 1.3);
    const s = 1 + (Math.sin(w * falten) * tiefe + Math.sin(w * falten * 2 + 1.7) * tiefe * 0.45) * k;
    p.setX(i, x * s); p.setZ(i, z * s);
  }
  geo.computeVertexNormals();
  return geo;
}

export function baueBibliothekar() {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const M = (c, r = 1, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
  const kutte = M(0x2e2823), mantel = M(0x1c1714), haut = M(0xa98267, 0.8), haar = M(0xdcd6ca, 1), leder = M(0x17100b, 0.55);
  const strick = M(0x77643f, 0.9), messing = M(0xa07c3a, 0.32, { metalness: 0.9 }), dunkel = M(0x1d1410, 1);
  const add = (eltern, geo, mat, x, y, z, sc, rot) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    if (sc) m.scale.set(sc[0], sc[1], sc[2]); if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    eltern.add(m); return m;
  };
  const kugel = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);

  // Kutte mit Falten, Strick, Schlüsselbund, Schuhe
  // Die Kutte hängt an der Hüfte: so kann der Saum beim Gehen nachschwingen.
  const rock = new THREE.Group(); rock.position.y = 1.0; g.add(rock);
  add(rock, faltenKoerper([[0.4, 0], [0.39, 0.04], [0.31, 0.5], [0.24, 0.98], [0.215, 1.2], [0.19, 1.34], [0.1, 1.43], [0, 1.45]], 72, 11, 0.085, 1.25), kutte, 0, -1.0, 0, [1, 1, 0.84]);
  add(g, new THREE.TorusGeometry(0.236, 0.013, 8, 36), strick, 0, 0.99, 0, [1, 0.84, 1], [Math.PI / 2, 0, 0]);
  add(g, new THREE.CapsuleGeometry(0.011, 0.26, 4, 8), strick, 0.11, 0.84, 0.19, null, [0.08, 0, 0.1]);
  add(g, new THREE.CapsuleGeometry(0.011, 0.19, 4, 8), strick, 0.14, 0.87, 0.18, null, [0.1, 0, -0.08]);
  add(g, new THREE.TorusGeometry(0.034, 0.004, 6, 18), messing, -0.19, 0.9, 0.13, null, [0, 0.9, 0]);
  for (let i = 0; i < 3; i++) add(g, new THREE.BoxGeometry(0.009, 0.07, 0.003), messing, -0.2 + i * 0.012, 0.835, 0.135 + i * 0.006, null, [0, 0.5, (i - 1) * 0.25]);
  add(g, new THREE.BoxGeometry(0.1, 0.13, 0.035), leder, -0.17, 0.86, -0.13, null, [0, -0.9, 0.05]);   // Gürteltasche
  const fuss = [-1, 1].map((s) => add(g, new THREE.CapsuleGeometry(0.048, 0.12, 4, 10), leder, s * 0.1, 0.045, 0.1, [1, 0.8, 1], [Math.PI / 2, 0, 0]));

  // Oberkörper: gebeugt, eigener Drehpunkt in Hüfthöhe
  const ober = new THREE.Group(); ober.position.y = 1.0; g.add(ober);
  add(ober, faltenKoerper([[0.34, 0], [0.31, 0.2], [0.27, 0.36], [0.18, 0.47], [0.08, 0.53], [0, 0.54]], 56, 9, 0.07, 0.5), mantel, 0, -0.1, -0.01, [1, 1, 0.86]);
  add(ober, kugel(0.17), mantel, 0, 0.27, -0.11, [1.15, 0.9, 0.8]);                         // Buckel
  add(ober, kugel(0.13), mantel, 0, 0.38, -0.17, [1.15, 0.7, 0.75]);                        // Kapuze im Nacken
  add(ober, new THREE.TorusGeometry(0.115, 0.05, 10, 22), mantel, 0, 0.44, 0.015, null, [Math.PI / 2 - 0.3, 0, 0]);
  add(ober, new THREE.CylinderGeometry(0.045, 0.055, 0.1, 10), haut, 0, 0.5, 0.045, null, [0.35, 0, 0]);

  // Kopf
  const kopf = new THREE.Group(); kopf.position.set(0, 0.6, 0.09); kopf.rotation.x = 0.1; ober.add(kopf);
  add(kopf, kugel(0.098, 22, 18), haut, 0, 0, 0, [0.9, 1.08, 1]);
  add(kopf, kugel(0.07), haut, 0, -0.058, 0.022, [0.86, 0.8, 0.95]);                        // Kiefer
  add(kopf, new THREE.CapsuleGeometry(0.013, 0.085, 4, 8), haut, 0, 0.032, 0.086, null, [0, 0, Math.PI / 2]);   // Brauenwulst
  for (const s of [-1, 1]) {
    add(kopf, kugel(0.019, 10, 8), dunkel, s * 0.035, 0.012, 0.079);                        // Augenhöhle
    add(kopf, kugel(0.0045, 6, 6), new THREE.MeshBasicMaterial({ color: 0x8c7a62 }), s * 0.035, 0.012, 0.096); // Glanzpunkt
    add(kopf, kugel(0.022, 10, 8), haut, s * 0.058, -0.022, 0.066, [1, 0.8, 0.7]);          // Wange
    add(kopf, kugel(0.023, 10, 8), haut, s * 0.09, 0.0, -0.005, [0.4, 1, 0.7]);             // Ohr
    add(kopf, new THREE.CapsuleGeometry(0.0075, 0.03, 4, 6), haar, s * 0.037, 0.043, 0.094, null, [0, 0, Math.PI / 2 - s * 0.3]);  // Braue
    add(kopf, new THREE.CapsuleGeometry(0.011, 0.04, 4, 6), haar, s * 0.026, -0.047, 0.094, null, [0.15, 0, s * 1.15]);           // Schnurrbart
    // Brille
    add(kopf, new THREE.TorusGeometry(0.0225, 0.0026, 6, 20), messing, s * 0.036, 0.008, 0.106);
    add(kopf, new THREE.CircleGeometry(0.021, 18), M(0x9fb3c8, 0.08, { metalness: 0.9, transparent: true, opacity: 0.28 }), s * 0.036, 0.008, 0.106);
    add(kopf, new THREE.BoxGeometry(0.003, 0.003, 0.1), messing, s * 0.074, 0.01, 0.058, null, [0, s * 0.22, 0]);
  }
  add(kopf, new THREE.CylinderGeometry(0.0022, 0.0022, 0.03, 6), messing, 0, 0.012, 0.108, null, [0, 0, Math.PI / 2]);
  add(kopf, new THREE.ConeGeometry(0.018, 0.062, 8), haut, 0, -0.012, 0.11, [1, 1, 0.9], [Math.PI / 2 + 0.85, 0, 0]);            // Nase
  add(kopf, kugel(0.014, 8, 6), haut, 0, -0.03, 0.118);
  add(kopf, new THREE.SphereGeometry(0.103, 22, 10, 0, Math.PI * 2, 0, 1.0), mantel, 0, 0.014, -0.004, [0.93, 1.1, 1.03], [-0.28, 0, 0]);  // Kappe
  // Bart: ein langer Kern und Strähnen darum
  add(kopf, new THREE.ConeGeometry(0.076, 0.38, 14), haar, 0, -0.225, 0.07, [1, 1, 0.62], [Math.PI + 0.2, 0, 0]);
  const strahn = [[-0.045, -0.17, 0.06, 0.2], [0.045, -0.17, 0.06, -0.2], [-0.02, -0.21, 0.085, 0.07], [0.022, -0.2, 0.085, -0.09], [-0.066, -0.12, 0.03, 0.34], [0.066, -0.12, 0.03, -0.34], [0, -0.26, 0.075, 0]];
  for (const [x, y, z, r] of strahn) add(kopf, new THREE.ConeGeometry(0.03, 0.26, 8), haar, x, y, z, [1, 1, 0.7], [Math.PI + 0.22, 0, r]);
  // Haar unter der Kappe bis auf die Schultern
  for (const w of [1.35, 1.85, 2.4, 2.95, -2.95, -2.4, -1.85, -1.35]) {
    add(kopf, new THREE.CapsuleGeometry(0.017, 0.14, 4, 6), haar, Math.sin(w) * 0.086, -0.075, Math.cos(w) * 0.082, null, [Math.cos(w) * -0.25, 0, Math.sin(w) * 0.2]);
  }

  const arm = (s) => {
    const sch = new THREE.Group(); sch.position.set(s * 0.205, 0.365, 0.02); ober.add(sch);
    add(sch, kugel(0.064), kutte, 0, -0.015, 0);
    add(sch, new THREE.CylinderGeometry(0.066, 0.076, 0.31, 14), kutte, 0, -0.15, 0);
    const ell = new THREE.Group(); ell.position.y = -0.3; sch.add(ell);
    add(ell, kugel(0.076), kutte, 0, 0, 0);
    const hand = baueHand(-s);
    hand.g.rotation.z = Math.PI; hand.g.position.y = -0.33; ell.add(hand.g);     // Finger nach unten, Ärmel den Unterarm hinauf
    hand.setKruemmung(0.4);
    const anker = new THREE.Object3D(); anker.position.set(0, 0.05, 0.03); hand.g.add(anker);
    return { sch, ell, anker, hand };
  };
  const kerzenArm = arm(1);   // linke Hand der Figur (sie schaut nach +Z)
  const leiterArm = arm(-1);
  kerzenArm.hand.setKruemmung(0.22);
  schatten(g);
  // Nur die grossen Teile werfen Schatten. Brille, Finger und Bartsträhnen sähe man im Schatten ohnehin nicht,
  // sie kosten aber sechs Zeichenaufrufe pro Stück und Bild.
  g.traverse((m) => { if (m.isMesh) { m.geometry.computeBoundingSphere(); if (m.geometry.boundingSphere.radius * Math.max(m.scale.x, m.scale.y, m.scale.z) < 0.09) m.castShadow = false; } });
  return { g, ober, kopf, kerzenArm, leiterArm, fuss, rock };
}

// ---------------------------------------------------------------------------------------------------------------
// Hand für die Nahaufnahme: EIN zusammenhängendes Netz (Handteller, Daumenballen, fünf sich verjüngende, gebogene
// Röhren mit breiten Ansätzen). Aus Schnittringen gebaut; beim Krümmen werden nur die Finger-Ringe neu gelegt.
// Ursprung am Handgelenk, Finger nach +Y, Handfläche nach +Z (Krümmung beugt nach +Z).
// ---------------------------------------------------------------------------------------------------------------
const SEG = 12;                       // Punkte je Ring
const _P = new THREE.Vector3(), _T = new THREE.Vector3(), _B = new THREE.Vector3(), _Zp = new THREE.Vector3(), _N = new THREE.Vector3();
const ZAXIS = new THREE.Vector3(0, 0, 1);
const stufe = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Warme Lichtkante: nur dort, wo die Fläche ohnehin Licht bekommt (Scherenschnitt: Kante hell, Rest bleibt Schatten).
function mitKante(mat, farbe, staerke) {
  const k = new THREE.Color(farbe).multiplyScalar(staerke);
  mat.onBeforeCompile = (s) => {
    s.uniforms.uKante = { value: k };
    s.fragmentShader = 'uniform vec3 uKante;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `
      float kn = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.4);
      float hell = dot(outgoingLight, vec3(0.33));
      outgoingLight += uKante * kn * (0.3 + 0.7 * smoothstep(0.03, 0.2, hell));
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'kante1';
  return mat;
}

// Ein Ring: Mitte c, Achsen s (seitlich) und n (Flächennormale), Halbachsen rx / rnPlus (Handflächenseite) / rnMinus (Rücken).
function ring(pos, o, c, s, n, rx, rnP, rnM) {
  for (let k = 0; k < SEG; k++) {
    const a = (k / SEG) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), rn = sa > 0 ? rnP : rnM;
    pos[o++] = c.x + s.x * rx * ca + n.x * rn * sa;
    pos[o++] = c.y + s.y * rx * ca + n.y * rn * sa;
    pos[o++] = c.z + s.z * rx * ca + n.z * rn * sa;
  }
  return o;
}

function indizes(ringe) {
  const ix = [];
  for (let j = 0; j < ringe - 1; j++) {
    for (let k = 0; k < SEG; k++) {
      const a = j * SEG + k, b = j * SEG + (k + 1) % SEG, c = (j + 1) * SEG + k, d = (j + 1) * SEG + (k + 1) % SEG;
      ix.push(a, c, b, b, c, d);
    }
  }
  return ix;
}

// Finger oder Daumen: Spine mit weicher Krümmung an den Gelenken, Radius verjüngt, Kuppe als Halbkugel.
// f: x,y,z Start (im Handteller versenkt), a/b Richtung (Winkel in der Handebene / Neigung zur Fläche), vor = Strecke bis zum
// Grundgelenk, l = Längen der Glieder, k = Beugefaktoren je Gelenk, r0/r1 = Radius am Ansatz / an der Kuppe.
const RING_FINGER = 22;
function kette(pos, o, f, c) {
  const sa = Math.sin(f.a), ca = Math.cos(f.a), sb = Math.sin(f.b), cb = Math.cos(f.b);
  const t0x = sa * cb, t0y = ca * cb, t0z = sb;
  _Zp.copy(ZAXIS).addScaledVector(_T.set(t0x, t0y, t0z), -t0z).normalize();
  _B.set(t0x, t0y, t0z).cross(_Zp).normalize();               // Biegeachse = Seitenrichtung des Fingers
  const gelenk = [f.vor]; for (let i = 0; i < f.l.length - 1; i++) gelenk.push(gelenk[i] + f.l[i]);
  const lang = f.vor + f.l.reduce((a, b) => a + b, 0);
  const ringeStamm = RING_FINGER - 4, ds = lang / (ringeStamm - 1);
  _P.set(f.x, f.y, f.z);
  let letzter = 0;
  const flaeche = (s) => {
    const t = Math.min(1, Math.max(0, (s - f.vor) / (lang - f.vor)));
    let r = f.r0 + (f.r1 - f.r0) * t;
    r *= 1 + 0.4 * (1 - stufe(0, f.vor + 0.004, s));          // breiter Ansatz: verschmilzt mit dem Handteller
    for (let i = 1; i < gelenk.length; i++) { const d = (s - gelenk[i]) / 0.008; r *= 1 + 0.07 * Math.exp(-d * d); }   // sanfte Wölbung am Gelenk
    return r;
  };
  let r = 0;
  for (let j = 0; j < ringeStamm; j++) {
    const s = j * ds;
    const th = f.k[0] * stufe(gelenk[0] - 0.012, gelenk[0] + 0.012, s) + (f.k[1] ?? 0) * stufe(gelenk[1] - 0.008, gelenk[1] + 0.008, s) + (f.k[2] ?? 0) * (gelenk[2] ? stufe(gelenk[2] - 0.008, gelenk[2] + 0.008, s) : 0);
    const cth = Math.cos(th * c), sth = Math.sin(th * c);
    _T.set(t0x * cth + _Zp.x * sth, t0y * cth + _Zp.y * sth, t0z * cth + _Zp.z * sth);
    if (j > 0) _P.addScaledVector(_T, ds);
    _N.crossVectors(_B, _T);
    r = flaeche(s);
    o = ring(pos, o, _P, _B, _N, r, r * 0.84, r * 0.97);
    letzter = th;
  }
  // Kuppe: vier Ringe einer Halbkugel
  for (let i = 1; i <= 4; i++) {
    const phi = (i / 4) * Math.PI / 2, rr = r * Math.cos(phi);
    const adv = r * Math.sin(phi) - (i > 1 ? r * Math.sin(((i - 1) / 4) * Math.PI / 2) : 0);
    _P.addScaledVector(_T, adv);
    o = ring(pos, o, _P, _B, _N, rr, rr * 0.84, rr * 0.97);
  }
  return o;
}

const FINGER = [0.94, 1.0, 0.93, 0.74].map((fl, i) => ({
  x: 0.03 - i * 0.0205, y: 0.066 - Math.abs(i - 1.3) * 0.004, z: 0.0, a: [0.07, 0.01, -0.05, -0.12][i], b: 0,
  vor: 0.02, l: [0.042 * fl, 0.027 * fl, 0.021 * fl], k: [1.15, 1.3, 0.8], r0: 0.0098 * (i === 3 ? 0.84 : 1), r1: 0.0066 * (i === 3 ? 0.86 : 1),
}));
const DAUMEN = { x: 0.012, y: -0.004, z: 0.008, a: 0.5, b: 0.3, vor: 0.042, l: [0.034, 0.027], k: [0.55, 0.4], r0: 0.0135, r1: 0.0088 };

// Handteller-Schlüsselprofil: (y, halbe Breite, halbe Dicke). Handgelenk schmal, Mittelhand breit, Ende rund.
const PROFIL = [[-0.06, 0.026, 0.019], [-0.012, 0.0285, 0.0185], [0.012, 0.034, 0.0175], [0.036, 0.0405, 0.0155], [0.062, 0.0425, 0.0138],
  [0.08, 0.0425, 0.012], [0.091, 0.039, 0.0095], [0.097, 0.028, 0.006], [0.0995, 0.012, 0.003]];
const RING_TELLER = 17, RING_BALLEN = 9;

export function baueHand(spiegel = 1, nackt = false) {
  const g = new THREE.Group();
  const haut = mitKante(toon(nackt ? 0xc89878 : 0x9d7456), FARBE.flamme, 0.55);

  const anzahl = RING_TELLER + RING_BALLEN + RING_FINGER * 5;
  const pos = new Float32Array(anzahl * SEG * 3);
  const ix = [];
  let versatz = 0;
  const addIx = (ringe) => { for (const v of indizes(ringe)) ix.push(v + versatz); versatz += ringe * SEG; };

  // Handteller (starr): Profil als Kurve, Handflächenseite flacher als der Rücken
  let o = 0;
  const kurve = new THREE.CatmullRomCurve3(PROFIL.map(([y, w, d]) => new THREE.Vector3(y, w, d)));
  const tmpC = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0);
  for (let j = 0; j < RING_TELLER - 1; j++) {
    const p = kurve.getPoint(j / (RING_TELLER - 2));
    o = ring(pos, o, tmpC.set(0, p.x, 0), X, ZAXIS, p.y, p.z * 0.86, p.z * 1.1);
  }
  o = ring(pos, o, tmpC.set(0, 0.1, 0), X, ZAXIS, 0, 0, 0);
  addIx(RING_TELLER);
  // Daumenballen: lang gezogene Wölbung vom Handgelenk zum Daumengrund
  const achse = new THREE.Vector3(0.02, 0.046, 0.003).normalize(), seit = new THREE.Vector3().crossVectors(achse, ZAXIS).normalize(), nor = new THREE.Vector3().crossVectors(seit, achse);
  const prof = [0.004, 0.012, 0.0175, 0.0185, 0.015, 0.009, 0.003];
  for (let j = 0; j < RING_BALLEN; j++) {
    const t = j / (RING_BALLEN - 1), k = t * (prof.length - 1), i0 = Math.min(prof.length - 2, Math.floor(k)), rr = prof[i0] + (prof[i0 + 1] - prof[i0]) * (k - i0);
    o = ring(pos, o, tmpC.set(0.008 + 0.02 * t, -0.006 + 0.058 * t, 0.011), seit, nor, rr * 1.1, rr * 0.75, rr * 0.5);
  }
  addIx(RING_BALLEN);
  const fingerAb = o;
  for (let i = 0; i < 5; i++) addIx(RING_FINGER);
  // Linke Hand = gespiegelt (x -> -x): dabei dreht sich der Umlaufsinn, also die Dreiecke umdrehen.
  if (spiegel < 0) for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(ix);

  // Handteller und Ballen bleiben fest; nur die Finger-Ringe werden beim Krümmen neu gelegt.
  const statisch = pos.slice(0, fingerAb);
  let zuletzt = NaN;
  const setKruemmung = (c) => {
    if (c === zuletzt) return; zuletzt = c;
    pos.set(statisch, 0);
    let q = fingerAb;
    for (const f of FINGER) q = kette(pos, q, f, c);
    kette(pos, q, DAUMEN, c);
    if (spiegel < 0) for (let i = 0; i < pos.length; i += 3) pos[i] = -pos[i];
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  };
  const netz = new THREE.Mesh(geo, haut); netz.frustumCulled = false; g.add(netz);

  // Ärmel des Gehrocks aus dem Dunkel, helle Manschette am Handgelenk
  if (nackt) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.041, 0.4, 20), haut); arm.scale.z = 0.82; arm.position.y = -0.225; g.add(arm);
  } else {
    const ag = new THREE.CylinderGeometry(0.046, 0.078, 0.36, 30, 6, true);
    const ap = ag.attributes.position;
    for (let i = 0; i < ap.count; i++) {
      const x = ap.getX(i), y = ap.getY(i), z = ap.getZ(i), w = Math.atan2(z, x), tief = 0.5 - y / 0.36;   // 0 an der Manschette, 1 oben
      const s = 1 + 0.09 * Math.sin(w * 5 + y * 9) * tief * tief + 0.04 * Math.sin(w * 9 - y * 14) * tief * tief;
      ap.setX(i, x * s); ap.setZ(i, z * s);
    }
    ag.computeVertexNormals();
    const stoff = mitKante(toon(FARBE.mantel, { side: THREE.DoubleSide }), FARBE.flamme, 0.3);
    const aermel = new THREE.Mesh(ag, stoff); aermel.scale.z = 0.84; aermel.position.y = -0.2; g.add(aermel);
    const hell = toon(0x9c917a, { emissive: 0x4a4234, emissiveIntensity: 0.1 });
    const bund = new THREE.Mesh(new THREE.CylinderGeometry(0.0495, 0.052, 0.034, 30, 1, true), toon(0x9c917a, { emissive: 0x4a4234, emissiveIntensity: 0.1, side: THREE.DoubleSide }));
    bund.scale.z = 0.84; bund.position.y = -0.037; g.add(bund);
    const kante = new THREE.Mesh(new THREE.TorusGeometry(0.0468, 0.0042, 6, 30), hell); kante.rotation.x = Math.PI / 2; kante.scale.y = 0.84; kante.position.y = -0.02; g.add(kante);
  }
  setKruemmung(0.15);
  return { g, setKruemmung };
}

// Richtet ein Objekt aus: lokale +Y entlang "finger", lokale +Z möglichst entlang "flaeche".
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _m = new THREE.Matrix4();
export function richte(q, finger, flaeche) {
  _y.copy(finger).normalize();
  _z.copy(flaeche).addScaledVector(_y, -flaeche.dot(_y)).normalize();
  _x.crossVectors(_y, _z);
  _m.makeBasis(_x, _y, _z);
  return q.setFromRotationMatrix(_m);
}

export function baueKerze() {
  const g = new THREE.Group();
  const messing = toon(FARBE.messing, { emissive: FARBE.messing, emissiveIntensity: 0.1 });
  // Wachs leuchtet von innen: drei harte Bänder (heller Rand der Flamme, warmes Wachs, dunkler Fuss) statt Verlauf.
  const wc = document.createElement('canvas'); wc.width = 4; wc.height = 16; const wx = wc.getContext('2d');
  [['#ffe6b8', 0, 4], ['#e0a35e', 4, 7], ['#a8672f', 11, 5]].forEach(([f, y, h]) => { wx.fillStyle = f; wx.fillRect(0, y, 4, h); });
  const wt = new THREE.CanvasTexture(wc); wt.colorSpace = THREE.SRGBColorSpace; wt.magFilter = wt.minFilter = THREE.NearestFilter; wt.generateMipmaps = false;
  const wachs = new THREE.MeshBasicMaterial({ map: wt, toneMapped: false });
  const teller = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.05, 0.012, 28), messing); teller.position.y = 0.006; g.add(teller);
  const rand = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.005, 8, 28), messing); rand.rotation.x = Math.PI / 2; rand.position.y = 0.013; g.add(rand);
  const tuelle = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.02, 0.022, 14), messing); tuelle.position.y = 0.022; g.add(tuelle);
  const griff = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.0045, 8, 16), messing); griff.position.set(0.098, 0.014, 0); g.add(griff);
  const stab = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.012, 0.11, 14), wachs); stab.position.y = 0.085; g.add(stab);
  const docht = new THREE.Mesh(new THREE.CylinderGeometry(0.001, 0.001, 0.012, 4), flach(0x120a05)); docht.position.y = 0.145; g.add(docht);

  // Die Flamme als gezeichnete Form: Tropfen aussen, Tropfen in der Mitte, heller Kern, blauer Fuss. Harte Kanten, ruhiges Flackern.
  const flammeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
    uniforms: { uT: { value: 0 }, uNeig: { value: 0 }, uKraft: { value: 1 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uT, uNeig, uKraft; varying vec2 vUv;
      // > 0 innerhalb eines Tropfens der Höhe h und Breite b (unten rund, oben spitz)
      float tropfen(vec2 p, float h, float b){
        float y = p.y/h;
        if (y <= 0.0 || y >= 1.0) return -1.0;
        float w = b*pow(sin(3.14159*pow(y,0.6)), 0.9)*(1.0 - 0.22*y);
        return w - abs(p.x);
      }
      void main(){
        float y = vUv.y, x = (vUv.x-0.5)*2.0;
        x -= uNeig*y*y*1.7;
        x += (sin(uT*7.0 + y*4.0)*0.05 + sin(uT*13.0 - y*6.0)*0.025)*y;
        float hh = 0.94 + 0.035*sin(uT*5.3) + 0.02*sin(uT*11.0);
        float aussen = tropfen(vec2(x,y), hh, 0.66);
        float mitte  = tropfen(vec2(x*1.1,y-0.015), hh*0.78, 0.5);
        float kern   = tropfen(vec2(x*1.3,y-0.03), hh*0.5, 0.42);
        float a = smoothstep(0.0, 0.05, aussen);
        vec3 col = vec3(1.0,0.5,0.12);
        col = mix(col, vec3(1.0,0.76,0.3), smoothstep(0.0, 0.04, mitte));
        col = mix(col, vec3(1.0,0.96,0.8), smoothstep(0.0, 0.04, kern));
        col = mix(col, vec3(0.45,0.55,1.0), (1.0 - smoothstep(0.1, 0.2, y))*smoothstep(0.0,0.04,kern)*0.8);
        col *= 0.88 + 0.12*min(uKraft, 1.2);
        gl_FragColor = vec4(col, a);
      }`,
  });
  const flamme = new THREE.Mesh(new THREE.PlaneGeometry(0.042, 0.095), flammeMat); flamme.position.y = 0.145 + 0.0475; g.add(flamme);

  // Schein: ein weicher Hof (Sprite statt Lampe, kostet kaum etwas)
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,200,130,1)'); gr.addColorStop(0.25, 'rgba(255,150,70,.35)'); gr.addColorStop(1, 'rgba(255,120,40,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const schein = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.4, fog: false }));
  schein.position.y = 0.185; schein.scale.setScalar(0.5); g.add(schein);

  return { g, flamme, flammeMat, schein, flammenHoehe: 0.185 };
}
