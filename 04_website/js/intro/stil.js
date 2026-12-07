// Der gemeinsame Stil des Intros: «Schattenriss bei Kerzenlicht».
// Wenige Farben, harte Lichtstufen, eine einzige kräftige Farbe (das Reclam-Gelb). Raum, Figur und Buch nehmen ihre
// Farben und Materialien von hier, damit alles aus einem Guss ist.
import * as THREE from 'three';

export const FARBE = {
  tinte: 0x0a0807,      // tiefstes Dunkel: Schattenrisse, Hintergrund, Nebel
  nacht: 0x18203a,      // kühles Gegenlicht (Oberlicht, Mond): nur als Schattenfarbe, nie als Fläche
  holz: 0x6b4126,       // Regale, Boden, Leiter im Licht
  leder: 0x7a2f22,      // Buchrücken (Grundton, darf je Buch leicht streuen)
  bernstein: 0xf0a04e,  // Kerzenlicht auf Flächen
  flamme: 0xffd08a,     // die Flamme selbst, Lichtkanten
  papier: 0xf1e6cf,     // Schrift, Buchseiten, Haar und Bart
  mantel: 0x1b1613,     // Gehrock des Bibliothekars
  haut: 0xb98a68,
  messing: 0xa8803c,    // Kerzenteller, Beschläge, Goldlinien auf den Lederrücken
  stein: 0x1f1915,      // Mauer, Türnische, Gang (Raum)
  mond: 0x8fa6d6,       // das Oberlicht selbst und seine Lichtschächte: das einzige kühle Licht, das man als Fläche sieht (Raum)
  nebel: 0x1a2240,      // Nebel und Ferne: kühles Tinten-Dunkel, damit hinten kalt und vorn warm wird (Raum)
  gelb: 0xf2c200,       // nur das kleine gelbe Buch
};

// Ruhige Familie aus Lederrücken (Ochsenblut, Tabak, Kastanie): verwandte Töne statt buntem Rauschen.
// Raum und Nahaufnahme nehmen dieselben Töne, damit die Regale von weitem und von nah dieselben sind.
export const LEDERTOENE = [0x4e2418, 0x3e2016, 0x5a3420, 0x2f1b12, 0x4a2a1c, 0x3b2b1f, 0x5c2b1e, 0x2a1913];

// Vier harte Helligkeitsstufen für alle beleuchteten Flächen (Scherenschnitt statt weicher Verlauf).
export const STUFEN = (() => {
  const d = new Uint8Array([22, 22, 22, 255, 96, 96, 96, 255, 188, 188, 188, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 4, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
})();

// Standardmaterial des Intros. Kein MeshStandardMaterial mehr in der Szene: Toon ist billiger und gibt den Stil.
export function toon(farbe, opt = {}) {
  return new THREE.MeshToonMaterial({ color: farbe, gradientMap: STUFEN, ...opt });
}

// Unbeleuchtete Fläche (Schattenriss, Glut, Papier, das von innen leuchtet).
export function flach(farbe, opt = {}) {
  return new THREE.MeshBasicMaterial({ color: farbe, ...opt });
}

// Kerzenlicht in harten Ringen (für Toon-Materialien): Die Helligkeit des direkten Lichts springt in Stufen,
// je Stufe um den Faktor 2^(1/dichte), statt weich mit der Entfernung abzufallen. Unterhalb von «rand» bleibt
// nur das kühle Himmelslicht. So zeichnet die Kerze einen Lichtkreis wie mit dem Zirkel, auf Boden, Regal und Figur.
// Die Kante wird über fwidth geglättet, damit sie nicht treppt.
// «vorn» (0..1) dunkelt das Himmelslicht nahe der Kamera ab (bis «vornBis» Meter): so steht der Vordergrund als Schattenriss vor dem Licht.
export function ringLicht(mat, { dichte = 1.0, rand = 0.5, vorn = 0, vornBis = 8 } = {}) {
  const vorher = mat.onBeforeCompile;
  mat.onBeforeCompile = (s, r) => {
    if (vorher) vorher(s, r);
    const zeile = 'vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;';
    s.fragmentShader = s.fragmentShader.replace('#include <lights_toon_pars_fragment>', `
      vec3 ringStufe(vec3 e) {
        float l = max(max(e.r, e.g), e.b);
        float x = log2(max(l, 1e-6)) * ${dichte.toFixed(3)};
        float w = clamp(fwidth(x), 1e-3, 0.5);
        float k = floor(x) + smoothstep(1.0 - w, 1.0, fract(x));
        float aus = smoothstep(${(rand * dichte).toFixed(3)} - w, ${(rand * dichte).toFixed(3)} + w, x);
        return e * (exp2(k / ${dichte.toFixed(3)}) / max(l, 1e-6)) * aus;
      }
      ${THREE.ShaderChunk.lights_toon_pars_fragment.replace(zeile, zeile.replace('vec3 irradiance = ', 'vec3 irradiance = ringStufe( ').replace(';', ' );'))
        .replace('reflectedLight.indirectDiffuse += irradiance', `reflectedLight.indirectDiffuse += irradiance * (1.0 - ${vorn.toFixed(3)} * (1.0 - smoothstep(${(vornBis * 0.35).toFixed(2)}, ${vornBis.toFixed(2)}, length(vViewPosition))))`)}`);
  };
  mat.customProgramCacheKey = () => `ring${dichte}_${rand}_${vorn}_${vornBis}`;
  return mat;
}
