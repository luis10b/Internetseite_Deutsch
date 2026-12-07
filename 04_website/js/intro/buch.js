// Das kleine gelbe Buch (Justins echtes Exemplar als Foto-Textur), sein Staub und die Nachbarn im Regal.
import * as THREE from 'three';
import { ZIEL, zufall } from './halle.js';
import { FARBE, toon } from './stil.js';
import { mergeGeometries } from '../../vendor/three/utils/BufferGeometryUtils.js';

export const B = { w: 0.125, h: 0.193, t: 0.011, ruecken: -6.445 };

// Ecken der Buchfläche im Foto (Pixel): oben links, oben rechts, unten rechts, unten links, jeweils vom Buch aus gesehen.
export const FOTOS = {
  vorn: { src: 'assets/buch-vorn.jpg', b: 1050, h: 1400, e: [[272, 300], [724, 274], [763, 1017], [254, 1025]] },
  hinten: { src: 'assets/buch-hinten.jpg', b: 1050, h: 1400, e: [[200, 242], [732, 247], [774, 1102], [146, 1142]] },
  // Das Rückenfoto liegt um 90° gedreht in der Datei; die Ecken folgen dem Buch, nicht dem Bild.
  ruecken: { src: 'assets/buch-ruecken.jpg', b: 1220, h: 95, e: [[1182, 17], [1178, 75], [40, 75], [44, 22]] },
};

function leinwand(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// Fläche, deren UVs das schräg fotografierte Buch entzerren (projektive Abbildung Einheitsquadrat -> Viereck).
function fotoFlaeche(w, h, foto) {
  const geo = new THREE.PlaneGeometry(w, h, 14, 14);
  const [p0, p1, p2, p3] = foto.e.map(([x, y]) => [x / foto.b, y / foto.h]);
  const dx1 = p1[0] - p2[0], dx2 = p3[0] - p2[0], sx = p0[0] - p1[0] + p2[0] - p3[0];
  const dy1 = p1[1] - p2[1], dy2 = p3[1] - p2[1], sy = p0[1] - p1[1] + p2[1] - p3[1];
  const det = dx1 * dy2 - dx2 * dy1;
  const G = (sx * dy2 - dx2 * sy) / det, Hh = (dx1 * sy - sx * dy1) / det;
  const a = p1[0] - p0[0] + G * p1[0], b = p3[0] - p0[0] + Hh * p3[0], c = p0[0];
  const d = p1[1] - p0[1] + G * p1[1], e = p3[1] - p0[1] + Hh * p3[1], f = p0[1];
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const s = uv.getX(i), t = 1 - uv.getY(i), n = G * s + Hh * t + 1;
    uv.setXY(i, (a * s + b * t + c) / n, 1 - (d * s + e * t + f) / n);
  }
  return geo;
}

const STAUB_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const STAUB_F = `
  uniform float uMenge, uLicht, uDeck; uniform vec2 uMass; varying vec2 vUv;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
  void main(){
    vec2 p = vUv*uMass;
    float f = fbm(p*1.3);
    float fein = fbm(p*9.0 + 4.0);
    float r = 1.0 - uMenge;
    float feld = vUv.x*0.55 + (1.0-vUv.y)*0.12 + f*0.5;
    float a = smoothstep(r*1.32 - 0.2, r*1.32 - 0.02, feld);
    a *= (0.72 + 0.28*f)*(0.88 + 0.12*fein);
    vec3 col = vec3(0.40,0.33,0.24)*(0.45 + 0.75*fein)*(0.12 + uLicht)*(1.35 - 0.75*vUv.x);
    gl_FragColor = vec4(col, a*uDeck);
  }`;
function staubMaterial(mx, my, deck) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, vertexShader: STAUB_V, fragmentShader: STAUB_F,
    uniforms: { uMenge: { value: 1 }, uLicht: { value: 0.6 }, uDeck: { value: deck }, uMass: { value: new THREE.Vector2(mx, my) } },
  });
}

// Lokales System: Deckel vorn = +Z, Rücken an der Kante x = -w/2. "bilder" sind die geladenen Foto-Texturen (oder null).
export function baueBuch(bilder) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const { w, h, t } = B;
  // Das Foto bleibt unverfälscht: Lambert mit der Textur, kein Toon-Raster, ohne Tonemapping. Ein Grundleuchten (emissive)
  // hält es auch im Schatten lesbar; setSchein() hebt es später an.
  const karton = toon(FARBE.gelb, { emissive: FARBE.gelb, emissiveIntensity: 0.3 });
  const GRUND = 0.32;
  const foto = (k) => (bilder[k]
    ? new THREE.MeshLambertMaterial({ map: bilder[k], emissive: 0xffffff, emissiveMap: bilder[k], emissiveIntensity: GRUND, toneMapped: false })
    : new THREE.MeshLambertMaterial({ color: FARBE.gelb, emissive: FARBE.gelb, emissiveIntensity: GRUND, toneMapped: false }));
  const deckelMat = foto('vorn'), hintenMat = foto('hinten'), rueckenMat = foto('ruecken');
  const papier = toon(0xe8dcc0, { emissive: 0xfff4dc, emissiveIntensity: 0 });
  const blatt = toon(0xf3ead4, { emissive: 0xfff4dc, emissiveIntensity: 0, side: THREE.DoubleSide });
  const d = 0.0012;

  const hinten = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), karton); hinten.position.z = -t / 2 + d / 2; g.add(hinten);
  const hintenBild = new THREE.Mesh(fotoFlaeche(w, h, FOTOS.hinten), hintenMat); hintenBild.rotation.y = Math.PI; hintenBild.position.z = -t / 2 - 0.0003; g.add(hintenBild);
  const rueck = new THREE.Mesh(new THREE.BoxGeometry(d, h, t), karton); rueck.position.x = -w / 2 + d / 2; g.add(rueck);
  const rueckBild = new THREE.Mesh(fotoFlaeche(t, h, FOTOS.ruecken), rueckenMat); rueckBild.rotation.y = -Math.PI / 2; rueckBild.position.x = -w / 2 - 0.0003; g.add(rueckBild);
  const block = new THREE.Mesh(new THREE.BoxGeometry(w - 0.004, h - 0.004, t - 2 * d - 0.0006), papier); block.position.x = 0.0008; g.add(block);

  const angel = new THREE.Group(); angel.position.set(-w / 2, 0, t / 2 - d / 2); g.add(angel);
  const vorn = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), karton); vorn.position.x = w / 2; angel.add(vorn);
  const bild = new THREE.Mesh(fotoFlaeche(w, h, FOTOS.vorn), deckelMat); bild.position.set(w / 2, 0, d / 2 + 0.0003); angel.add(bild);
  const innen = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.003, h - 0.004), blatt); innen.rotation.y = Math.PI; innen.position.set(w / 2, 0, -d / 2 - 0.0003); angel.add(innen);

  const staubDeckel = staubMaterial(5, 7.6, 0.96), staubRuecken = staubMaterial(0.5, 7.6, 0.45);
  const sd = new THREE.Mesh(new THREE.PlaneGeometry(w, h), staubDeckel); sd.position.set(w / 2, 0, d / 2 + 0.0009); sd.renderOrder = 3; angel.add(sd);
  const sr = new THREE.Mesh(new THREE.PlaneGeometry(t, h), staubRuecken); sr.rotation.y = -Math.PI / 2; sr.position.x = -w / 2 - 0.0008; sr.renderOrder = 3; g.add(sr);

  const seiten = [], blaetter = [blatt];
  for (let i = 0; i < 3; i++) {
    const a = new THREE.Group(); a.position.set(-w / 2 + 0.001, 0, t / 2 - 0.002 - i * 0.0012); g.add(a);
    const m = blatt.clone(); m.emissive.multiplyScalar(1 - 0.13 * (i + 1)); blaetter.push(m);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.005, h - 0.006), m); s.position.x = (w - 0.005) / 2; a.add(s);
    seiten.push(a);
  }

  return {
    g, angel, seiten,
    setStaub(menge, licht) {
      staubDeckel.uniforms.uMenge.value = menge; staubRuecken.uniforms.uMenge.value = Math.min(1, menge * 1.15 + 0.25);
      staubDeckel.uniforms.uLicht.value = licht; staubRuecken.uniforms.uLicht.value = licht;
    },
    setOffen(a) {
      angel.rotation.y = -a;
      seiten.forEach((s, i) => { const v = Math.max(0, a - 0.5 - i * 0.45); s.rotation.y = -Math.min(v * 1.2, a * (0.9 - i * 0.26)); });
    },
    setGlut(v) { papier.emissiveIntensity = v * 0.8; for (const m of blaetter) m.emissiveIntensity = v; },
    setSchein(v) { deckelMat.emissiveIntensity = GRUND + v; hintenMat.emissiveIntensity = GRUND + v * 0.6; rueckenMat.emissiveIntensity = GRUND + v * 0.6; },
  };
}

// Der aufgewirbelte Staub: löst sich vom Deckel und windet sich dann als zweiarmige Spirale auf die Kamera zu.
// Wenige, klar gezeichnete Körner in zwei Grössen (klein/gross), die im Kerzenlicht golden aufblitzen.
// Weltkoordinaten; "mitte" ist die Deckelmitte im Moment des Blasens (Deckel schaut nach +X, Bild-rechts = -Z, Kerze links = +Z).
export function baueWirbel(mitte) {
  const rnd = zufall(4711);
  const N = 1500, pos = new Float32Array(N * 3), a1 = new Float32Array(N * 2), a2 = new Float32Array(N * 4), a3 = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    a1[i * 2] = rnd(); a1[i * 2 + 1] = rnd();
    for (let k = 0; k < 4; k++) a2[i * 4 + k] = rnd();
    a3[i] = rnd() < 0.14 ? 1 : 0;      // grosse Körner
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aStart', new THREE.BufferAttribute(a1, 2));
  geo.setAttribute('aSaat', new THREE.BufferAttribute(a2, 4));
  geo.setAttribute('aGr', new THREE.BufferAttribute(a3, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false,
    uniforms: {
      uMitte: { value: mitte.clone() }, uF: { value: 0 }, uL: { value: 0 }, uT: { value: 0 }, uKamX: { value: -5.8 },
      uPx: { value: 6 }, uLicht: { value: 0.7 }, uBreit: { value: 1 },
    },
    vertexShader: `
      uniform vec3 uMitte; uniform float uF, uL, uT, uKamX, uPx, uBreit;
      attribute vec2 aStart; attribute vec4 aSaat; attribute float aGr; varying float vA; varying float vGlut;
      void main(){
        vec3 start = uMitte + vec3(0.004, (aStart.y-0.5)*${B.h.toFixed(3)}, -(aStart.x-0.5)*${B.w.toFixed(3)});
        float f = clamp(uF*1.75 - aStart.x*0.55 - aSaat.x*0.2, 0.0, 1.0);
        float e = 1.0 - (1.0-f)*(1.0-f)*(1.0-f);
        // Spirale um die Blickachse: u = Weg zur Kamera, zwei Arme, Streuung quer zum Arm
        float u = aSaat.x;
        float arm = aSaat.y > 0.5 ? 0.0 : 3.14159;
        float ang = arm + u*5.2 + uT*0.12 + (aSaat.z-0.5)*0.55*(0.4+u);
        float rad = (0.035 + 0.42*pow(u, 0.85)) * (1.0 + 0.1*sin(uT*0.37 + aSaat.w*19.0));
        vec3 ziel = vec3(mix(-6.36, uKamX - 0.07, pow(u, 1.35)),
                         uMitte.y + sin(ang)*rad*0.85 + 0.05*uL,
                         uMitte.z + cos(ang)*rad*1.5*uBreit);
        ziel += 0.012*vec3(sin(uT*0.71 + aSaat.x*31.0), sin(uT*0.93 + aSaat.y*37.0), cos(uT*0.83 + aSaat.z*29.0));
        vec3 p = mix(start, ziel, e);
        p += vec3(0.05, 0.04, -0.16)*sin(3.14159*e)*(0.4 + aSaat.z);
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_PointSize = clamp(uPx*mix(0.5, 1.5, aGr)*(0.8 + 0.4*aSaat.z)/max(0.03,-mv.z), 1.6, 22.0);
        // Aufblitzen: kurze, scharfe Spitzen statt gleichmässigem Glimmen; die Kerzenseite (+Z, links im Bild) leuchtet stärker
        float blitz = pow(0.5 + 0.5*sin(uT*(0.9 + aSaat.x) + aSaat.w*60.0), 4.0);
        float seite = 0.55 + 0.45*smoothstep(-0.25, 0.35, p.z - uMitte.z);
        vGlut = blitz;
        vA = smoothstep(0.0, 0.12, f)*(1.0 - 0.5*uL)*seite*(0.5 + 0.8*blitz);
        gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: `
      uniform float uLicht; varying float vA; varying float vGlut;
      void main(){
        float r = length(gl_PointCoord-0.5)*2.0;
        float scheibe = 1.0 - smoothstep(0.62, 0.95, r);            // klarer Rand
        float a = scheibe*vA*uLicht;
        vec3 gold = mix(vec3(1.0,0.66,0.28), vec3(1.0,0.9,0.6), vGlut*(1.0 - smoothstep(0.0,0.6,r)));
        gl_FragColor = vec4(gold*a, a);
      }`,
  });
  const p = new THREE.Points(geo, mat); p.frustumCulled = false; p.renderOrder = 6;
  return { p, mat };
}

// Die schweren Lederbände links und rechts vom gelben Buch: eine ruhige Reihe dunkler Rücken in Tinten- und Ledertönen.
// Alle Rücken in EINEM Netz (Vertexfarben), alle Goldlinien in einem zweiten: zwei Zeichenaufrufe für die ganze Reihe.
export function baueNachbarn(gruppe) {
  const rnd = zufall(912);
  const farben = [0x4a2c20, 0x2c3650, 0x55382a, 0x62332c, 0x2e4038, 0x46382a, 0x283048, 0x5a4430, 0x3a2630];
  const leder = [], gold = [];
  const farbig = (geo, hex) => {
    const c = new THREE.Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(a, 3)); return geo;
  };
  const stelle = (z0, z1) => {
    let z = z0;
    while (z < z1 - 0.03) {
      const d = Math.min(0.045 + rnd() * 0.055, z1 - z);
      const h = 0.33 + rnd() * 0.25, tiefe = 0.3 + rnd() * 0.1;
      const farbe = farben[(rnd() * farben.length) | 0];
      const x = B.ruecken - 0.004 - rnd() * 0.02 - tiefe / 2, y = ZIEL.y + h / 2, zm = z + d / 2;
      leder.push(farbig(new THREE.BoxGeometry(tiefe, h, d).translate(x, y, zm), farbe));
      const xf = x + tiefe / 2;                                   // Rückenfläche
      const baender = 1 + (rnd() * 2 | 0);
      for (let i = 1; i <= baender; i++) {                        // erhabene Bünde mit Goldlinie
        const yb = ZIEL.y + (i / (baender + 1)) * h;
        leder.push(farbig(new THREE.BoxGeometry(0.004, 0.012, d * 1.01).translate(xf + 0.0015, yb, zm), farbe));
        gold.push(new THREE.BoxGeometry(0.002, 0.0028, d * 0.9).translate(xf + 0.0038, yb + 0.0075, zm));
        gold.push(new THREE.BoxGeometry(0.002, 0.0028, d * 0.9).translate(xf + 0.0038, yb - 0.0075, zm));
      }
      if (rnd() < 0.4) {                                          // Titelschild, dunkler, mit einer Goldzeile
        const ys = ZIEL.y + h * (0.66 + rnd() * 0.16);
        leder.push(farbig(new THREE.BoxGeometry(0.0022, 0.07, d * 0.82).translate(xf + 0.0012, ys, zm), 0x120b0a));
        gold.push(new THREE.BoxGeometry(0.002, 0.003, d * 0.6).translate(xf + 0.0028, ys + 0.012, zm));
        gold.push(new THREE.BoxGeometry(0.002, 0.003, d * 0.45).translate(xf + 0.0028, ys - 0.006, zm));
      }
      z += d + 0.003;
    }
  };
  stelle(ZIEL.z0 + 0.005, ZIEL.z - B.t / 2 - 0.004);
  stelle(ZIEL.z + B.t / 2 + 0.004, ZIEL.z1 - 0.005);
  const lm = new THREE.Mesh(mergeGeometries(leder), toon(0xffffff, { vertexColors: true, emissive: 0x140d0a }));
  const gm = new THREE.Mesh(mergeGeometries(gold), toon(FARBE.messing, { emissive: FARBE.messing, emissiveIntensity: 0.08 }));
  gruppe.add(lm, gm);
}
