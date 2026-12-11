// Bühne, Scroll-Zeitleiste und Kamera der Bibliotheks-Storyline.
// Alles hängt am Scroll-Anteil p (vor und zurück dasselbe Bild); nur Flackern und Atmen hängen an der Uhr t.
import * as THREE from 'three';
import { EffectComposer } from '../../vendor/three/postprocessing/EffectComposer.js';
import { RenderPass } from '../../vendor/three/postprocessing/RenderPass.js';
import { ShaderPass } from '../../vendor/three/postprocessing/ShaderPass.js';
import { baueHalle, ZIEL, LEITER } from './halle.js';
import { baueHand, baueKerze, richte } from './figur.js';
import { baueBuch, baueNachbarn, baueWirbel, B, FOTOS } from './buch.js';
import { ladeBibliothekar } from './bibliothekar.js';
import { FARBE } from './stil.js';

const V3 = THREE.Vector3;
const sat = (x) => Math.min(1, Math.max(0, x));
const seg = (p, a, b) => sat((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const glatt = (a, b, x) => { const t = sat((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eio = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const weich = (t) => 0.45 * t + 0.55 * t * t * (3 - 2 * t);
const mixW = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

const intro = document.getElementById('intro');
const buehne = intro.querySelector('.intro-stage');
const canvas = document.getElementById('intro-canvas');
const elWeiss = document.getElementById('intro-white');
const elHinweis = document.getElementById('intro-hint');
const elSkip = document.getElementById('intro-skip');
const elLaden = document.getElementById('intro-load');
const zeilen = [...intro.querySelectorAll('.intro-line')].map((el) => ({ el, von: +el.dataset.von, bis: +el.dataset.bis, b: +(el.dataset.blende || 0.014), a: -1 }));

const frage = new URLSearchParams(location.search);
let festP = frage.has('p') ? parseFloat(frage.get('p')) : null;
const festT = frage.has('t') ? parseFloat(frage.get('t')) : null;
const MESSEN = frage.has('mess');
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Der Einstieg: laden.js lässt das Buch zur Flamme werden, die Flamme zündet die Kerze an, danach wird es hell.
// Beide Seiten reden über dieses eine Objekt. Ohne Schau (?p=, ?mess, kein laden.js) steht alles auf 1 und ändert nichts am Bild.
// hell: Halle taucht aus dem Dunkel · kerze: 3D-Kerze brennt · titel: Auftakt-Text · fl: Schader-Flamme (Bild-UV, y nach oben, g = Höhe in Bildhöhen, s = Stärke)
// kerzeX/Y/G: wohin die echte Kerzenflamme im Bild fällt (schreibt main.js jedes Bild, damit die Flamme dort landet).
const SCHAU = festP === null && !MESSEN && !ruhig && !!window.__laden;
const aus = SCHAU ? 0 : 1;
const einstieg = window.__start = { hell: aus, kerze: aus, titel: aus, fl: { x: 0.5, y: 0.5, g: 0.2, s: 0 }, kerzeX: 0.5, kerzeY: 0.5, kerzeG: 0.02 };

const SCHNITT = 0.645;     // harter Schnitt in die Nahaufnahme
const LICHT_WEIT = 26;     // Kerze in der Halle
const LICHT_HAND = 0.55;   // Anteil, solange er sie trägt: nah am Gesicht brennt sonst der Bart aus
const LICHT_NAH = 0.46;    // dieselbe Kerze, eine Handbreit vor den Büchern

// ---------- Drehbuch der Figur (Orte in Metern, Zeiten in p) ----------
// Tür in der Rückwand (z = -16), Lesetisch im Ursprung, Rollleiter an der linken Wand, Buch bei ZIEL.
const BZ = ZIEL.z;
const TUER_ORT = [0, -16.7];
const TISCH_ORT = [0.0, -1.06];                 // er steht hinter dem Tisch, Blick zu uns (+Z)
const KERZE_TISCH = new V3(0.2, 0.83, -0.64);   // dort steht die Kerze, wo seine linke Hand sie erreicht
const LEITER_START = -4.0;                      // Leitermitte (z) vor dem Schieben
const SCHIEB_ABST = 0.45;                       // er steht so weit hinter der Leitermitte
const SCHIEB_X = -4.7;
// B.g bei hoch = 0: die unterste Sprosse (0.144 m, an der Neigung schon leicht zur Wand) liegt 0.107 m vor ihm (bibliothekar.js)
const KLETTER_X = LEITER.fussX - LEITER.neig * 0.144 + 0.107 + 0.05;   // +0.05: gemessen, der Fussballen liegt dann auf der Sprosse
// Sprossenhöhen der Halle-Leiter: die Fusssohle steht auf der Sprosse, wenn deren Mitte 0.132 m unter der Ballenhöhe des Standfusses liegt
const SPROSSE0 = 0.012, SPROSSE_D = 0.379;
const LEHN = 0.2, LEHN_P = new V3();            // Neigung des Oberkörpers zur Leiter (rad); Drehpunkt an den Füssen
const HOCH = 2.0;                               // so hoch steigt er: Hände auf Höhe des Buchs
const T = {
  tuer: [0.03, 0.1], auf: [0.05, 0.085], zu: [0.2, 0.29],
  gang1: [0.095, 0.345],
  greif: [0.352, 0.388], nimm: [0.372, 0.392], tragen: [0.384, 0.404],
  gang2: [0.418, 0.5],
  schieb: [0.505, 0.55],
  schritt: [0.553, 0.574],
  steigen: [0.568, 0.584], hoch: [0.58, 0.641],
};

const ladeBild = (src) => new Promise((ok) => {
  const i = new Image();
  i.onload = () => {
    const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight;
    c.getContext('2d').drawImage(i, 0, 0);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t);
  };
  i.onerror = () => ok(null);
  i.src = src;
});

// Fortschritt im Ladebildschirm. Wartet zwei Bilder, damit der Balken wirklich gezeichnet wird, bevor der nächste schwere Schritt blockiert.
const elFuell = document.getElementById('il-fuell'), elText = document.getElementById('il-text'), elZahl = document.getElementById('il-zahl');
const lade = (anteil, text) => new Promise((ok) => {
  if (window.__laden) window.__laden.setze(anteil, text);
  requestAnimationFrame(() => requestAnimationFrame(ok));
});

// Kubische Bézierkurve in der Bodenebene, nach Bogenlänge abgetastet (damit die Geschwindigkeit nur vom Drehbuch kommt).
function kurve(...P) {
  const at = (t, i) => { const u = 1 - t; return u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]; };
  const M = 400, s = new Float32Array(M + 1);
  for (let n = 1; n <= M; n++) s[n] = s[n - 1] + Math.hypot(at(n / M, 0) - at((n - 1) / M, 0), at(n / M, 1) - at((n - 1) / M, 1));
  const L = s[M];
  return {
    L,
    // f = Anteil der Strecke (0..1) → Ort
    ort(f, aus) {
      const ziel = sat(f) * L; let a = 0, b = M;
      while (b - a > 1) { const m = (a + b) >> 1; if (s[m] < ziel) a = m; else b = m; }
      const t = (a + (s[b] > s[a] ? (ziel - s[a]) / (s[b] - s[a]) : 0)) / M;
      aus[0] = at(t, 0); aus[1] = at(t, 1); return aus;
    },
  };
}
const gerade = (A, Bp) => kurve(A, [lerp(A[0], Bp[0], 1 / 3), lerp(A[1], Bp[1], 1 / 3)], [lerp(A[0], Bp[0], 2 / 3), lerp(A[1], Bp[1], 2 / 3)], Bp);

// Geschwindigkeit über eine Strecke: weich anfahren und anhalten (Anteil RAMPE der Zeit), dazwischen gleichmässig.
const RAMPE = 0.2;
const FAHRT = (() => {
  const M = 600, F = new Float32Array(M + 1);
  for (let n = 1; n <= M; n++) { const u = (n - 0.5) / M; F[n] = F[n - 1] + glatt(0, RAMPE, u) * glatt(1, 1 - RAMPE, u) / M; }
  for (let n = 0; n <= M; n++) F[n] /= F[M];
  return (u) => { const x = sat(u) * M, n = Math.min(M - 1, Math.floor(x)); return F[n] + (F[n + 1] - F[n]) * (x - n); };
})();

async function start() {
  await lade(0.05, 'Das Buch wird geholt');
  const bilder = {};
  // Figur und Fotos laden gleichzeitig; schlägt die Figur fehl, wirft start() und das Intro wird ausgeblendet.
  const figurLaden = ladeBibliothekar();
  await Promise.all(Object.keys(FOTOS).map(async (k) => { bilder[k] = await ladeBild(FOTOS[k].src); }));
  await lade(0.15, 'Der Bibliothekar kommt');
  const fig = await figurLaden;

  const klein = Math.min(innerWidth, innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: true, powerPreference: 'high-performance' });
  // Obergrenze 1.25: 1.5 hielte das 6-ms-Ziel nicht an jeder Station (Prüfstand im Bericht); die Absenkung unten bleibt als Sicherung.
  const pixelBasis = Math.min(devicePixelRatio || 1, klein ? 1.5 : 1.75);
  let skala = 1;
  renderer.setPixelRatio(pixelBasis);
  // Tonkurve, Farbstimmung und sRGB macht der eine Schlussdurchgang (siehe Nachbearbeitung); die Szene rendert linear.
  renderer.toneMapping = THREE.NoToneMapping;
  // Keine Schattenkarten: eine Punktlicht-Schattenkarte sind sechs zusätzliche Szenen-Durchgänge je Bild.
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(FARBE.tinte);
  scene.fog = new THREE.FogExp2(FARBE.nebel, 0.019);   // kühles Tinten-Dunkel: die Ferne wird kalt, der Kerzenkreis bleibt warm
  const kamera = new THREE.PerspectiveCamera(50, 1, 0.03, 80);

  const BY = ZIEL.y + B.h / 2;
  await lade(0.3, 'Regale werden gefüllt');
  const halle = baueHalle(scene);
  await lade(0.5, 'Kerzen werden angezündet');
  scene.add(fig.g);
  const kerze = baueKerze(); scene.add(kerze.g);
  const tuerOrt = halle.tuerLicht.getWorldPosition(new V3());

  // Auf der linken Galerie wandert eine Laterne: man sieht nur ihren Schein, nicht den, der sie trägt.
  const wanderLicht = new THREE.Sprite(new THREE.SpriteMaterial({ map: halle.glimmer[0].sp.material.map, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.8, fog: false }));
  wanderLicht.scale.setScalar(0.8); scene.add(wanderLicht);
  const tuerLampe = new THREE.Sprite(new THREE.SpriteMaterial({ map: halle.glimmer[0].sp.material.map, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.7, fog: false }));
  tuerLampe.position.set(0, 3.95, -15.25); tuerLampe.scale.setScalar(0.42); scene.add(tuerLampe);
  const nah = new THREE.Group(); scene.add(nah);
  const handBuch = baueHand(1), handKerze = baueHand(-1);
  nah.add(handBuch.g, handKerze.g);
  baueNachbarn(scene);
  const buch = baueBuch(bilder); scene.add(buch.g);
  const wirbel = baueWirbel(new V3(-6.4 + 0.17 + B.t / 2, BY + 0.03, BZ)); scene.add(wirbel.p);

  // Abfall 1.2: Die Kerze erhellt ihren Kreis, Vordergrund und Ferne bleiben Schattenriss.
  const licht = new THREE.PointLight(0xffc68a, LICHT_WEIT, 0, 1.2);
  scene.add(licht);

  // Weisser Schein, der am Ende aus dem Buch bricht
  const wc = document.createElement('canvas'); wc.width = wc.height = 128; const wx = wc.getContext('2d');
  const wg = wx.createRadialGradient(64, 64, 0, 64, 64, 64);
  wg.addColorStop(0, 'rgba(255,255,255,1)'); wg.addColorStop(0.35, 'rgba(255,250,235,.55)'); wg.addColorStop(1, 'rgba(255,245,220,0)');
  wx.fillStyle = wg; wx.fillRect(0, 0, 128, 128);
  const strahlen = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(wc), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0, fog: false }));
  strahlen.renderOrder = 10; scene.add(strahlen);

  // Nachbearbeitung: ein einziger Vollbild-Durchgang. Kein Bloom (der Schein kommt von Sprites), keine Farbsäume.
  // Zweifache Mehrfach-Abtastung im Zwischenbild glättet die harten Toon-Kanten ohne weiteren Durchgang
  // (vierfach kostete gemessen 1.5–3 ms je Bild mehr, sichtbar kaum besser).
  // Der Schablonenpuffer gehört dazu: der Schatten der Figur dunkelt jeden Bildpunkt darüber nur einmal ab.
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2, stencilBuffer: true }));
  composer.addPass(new RenderPass(scene, kamera));
  const schluss = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uSchwarz: { value: 0 }, uWeiss: { value: 0 }, uVig: { value: 0.9 }, uKorn: { value: 0.028 }, uBelicht: { value: 1.25 },
      uHelle: { value: 1 }, uFl: { value: new THREE.Vector4(0.5, 0.5, 0.2, 0) }, uPool: { value: new THREE.Vector4(0.5, 0.5, 0.1, 0) }, uAsp: { value: 1.78 }, uT: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uSchwarz, uWeiss, uVig, uKorn, uBelicht, uHelle, uAsp, uT; uniform vec4 uFl, uPool; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      vec3 fit(vec3 v){ vec3 a = v*(v+0.0245786)-0.000090537; vec3 b = v*(0.983729*v+0.4329510)+0.238081; return a/b; }
      vec3 aces(vec3 c){
        const mat3 ein = mat3(vec3(0.59719,0.07600,0.02840), vec3(0.35458,0.90834,0.13383), vec3(0.04823,0.01566,0.83777));
        const mat3 aus = mat3(vec3(1.60475,-0.10208,-0.00327), vec3(-0.53108,1.10813,-0.07276), vec3(-0.07367,-0.00605,1.07602));
        return clamp(aus*fit(ein*(c*uBelicht/0.6)), 0.0, 1.0);
      }
      vec3 srgb(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4))-0.055, step(0.0031308, c)); }
      void main(){
        vec3 col = texture2D(tDiffuse, vUv).rgb;
        col = mix(aces(col), vec3(0.905, 0.823, 0.672), uWeiss);   // Durchblendung ins warme Papier der Seite (#f4ead6), nicht ins Weiss
        float l = dot(col, vec3(0.2126,0.7152,0.0722));
        col *= mix(mix(vec3(0.88,0.97,1.16), vec3(1.03,1.0,0.94), smoothstep(0.015, 0.4, l)), vec3(1.0), uWeiss);
        vec2 c = vUv-0.5;
        col *= 1.0 - uVig*smoothstep(0.08, 0.62, dot(c,c));
        // Einstieg: die Halle ist dunkel, bis die Kerze brennt. Die Lichtlache um die Kerze ist ein breiter Fleck auf dem Boden, kein Kreis.
        vec2 dl = vUv - uPool.xy; dl.x *= uAsp; dl.y *= 1.9;
        float lache = uPool.w * exp(-dot(dl,dl)/(uPool.z*uPool.z));
        float hl = max(uHelle, min(1.0, lache));
        col *= hl*hl;
        // Die fliegende Flamme: gezeichnet wie die 3D-Flamme der Kerze (figur.js), damit der Wechsel nicht springt.
        if (uFl.w > 0.001) {
          float fx = (vUv.x-uFl.x)*uAsp/(uFl.z*0.225), fy = (vUv.y-uFl.y)/uFl.z;
          fx -= sin(fy*7.+uT*11.)*.07*fy + sin(fy*13.-uT*17.)*.035*fy;
          float fw = 0.62*sqrt(max(fy,0.)+0.02)*(1.-fy)*1.9*smoothstep(0.,.08,fy);
          float fa = (fy > 0. && fy < 1.) ? smoothstep(fw, fw*0.55, abs(fx)) : 0.;
          float hi = clamp(1. - abs(fx)/max(fw,0.001), 0., 1.);
          vec3 fc = mix(vec3(1.,.42,.08), vec3(1.,.9,.62), smoothstep(0.1, 0.8, hi));
          fc = mix(fc, vec3(.25,.4,1.)*.8, (1.-smoothstep(.04,.2,fy))*smoothstep(.2,.7,hi));
          col += fc*fa*2.4*uFl.w*(.88+.12*sin(uT*23.));
          float hr = length(vec2((vUv.x-uFl.x)*uAsp, vUv.y-(uFl.y+uFl.z*.4)))/(uFl.z*1.8);
          col += vec3(1.,.55,.2)*exp(-hr*hr*2.5)*.11*min(uFl.w,1.);
        }
        col = srgb(clamp(col, 0.0, 1.0));
        // Papierkorn: fest im Bild, damit Ruhe herrscht; in den Mitteltönen am stärksten, in Schwarz und Weiss kaum.
        float m = smoothstep(0.0, 0.25, l) * (1.0 - smoothstep(0.6, 1.0, l));
        col += (h(floor(gl_FragCoord.xy))-0.5)*uKorn*(0.35+0.65*m);
        col *= 1.0-uSchwarz;
        gl_FragColor = vec4(max(col, 0.0), 1.0);
      }`,
  });
  composer.addPass(schluss);

  let seite = 1, tanHalb = 0.4;
  let puffer0 = false;
  function masse() {
    const w = buehne.clientWidth, h = buehne.clientHeight;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(w, h);
    seite = w / h; schluss.uniforms.uAsp.value = seite; kamera.aspect = seite; kamera.updateProjectionMatrix();
  }
  masse(); addEventListener('resize', masse);

  // ---------- Wege der Figur: einmal über p vorausgerechnet ----------
  // Ort, Blickrichtung, Gang und Schrittphase hängen so nur am Scroll-Stand: vor und zurück sieht jeder Schritt gleich aus.
  const STRECKEN = [
    { p: T.gang1, k: gerade(TUER_ORT, TISCH_ORT) },
    // vom Tisch nach links hinten, hinter die Leiter: Bogen, damit er am Ende in Schieberichtung (+Z) ankommt
    { p: T.gang2, k: kurve(TISCH_ORT, [-1.4, -0.95], [SCHIEB_X, LEITER_START - SCHIEB_ABST - 1.25], [SCHIEB_X, LEITER_START - SCHIEB_ABST]) },
    { p: T.schieb, k: gerade([SCHIEB_X, LEITER_START - SCHIEB_ABST], [SCHIEB_X, BZ - SCHIEB_ABST]) },
    // um den Holm herum vor die Leiter, Blick zur Wand (−X)
    { p: T.schritt, k: kurve([SCHIEB_X, BZ - SCHIEB_ABST], [SCHIEB_X + 0.02, BZ - 0.15], [-4.42, BZ + 0.02], [KLETTER_X, BZ]) },
  ];
  for (const S of STRECKEN) {
    // Anlauf in Metern: so weit kommt er in der Anfahr-Rampe (gangAuf hält damit den Standfuss fest)
    S.anlauf = Math.min(S.k.L * FAHRT(RAMPE) * 1.15, S.k.L * 0.45);
  }
  const TAB = 4000, dp = SCHNITT / TAB;
  const PX = new Float32Array(TAB + 1), PZ = new Float32Array(TAB + 1), PR = new Float32Array(TAB + 1);
  const PG = new Float32Array(TAB + 1), PS = new Float32Array(TAB + 1);
  {
    const o = [0, 0], o2 = [0, 0];
    let r = 0;   // Blickrichtung der letzten Bewegung (beim Stehen bleibt sie)
    for (let n = 0; n <= TAB; n++) {
      const p = n * dp;
      let x = TUER_ORT[0], z = TUER_ORT[1], g = 0, sw = 0, roh = null;
      for (const S of STRECKEN) {
        if (p < S.p[0]) break;
        const u = seg(p, S.p[0], S.p[1]), f = FAHRT(u);
        S.k.ort(f, o); x = o[0]; z = o[1];
        if (p <= S.p[1]) {
          const weg = f * S.k.L, a = S.k.ort(Math.min(1, f + 0.02), o2);
          const ga = B_gangAuf(weg, S.k.L, S.anlauf); g = ga.gang; sw = ga.schrittWeg;
          if (f < 0.98) roh = Math.atan2(a[0] - x, a[1] - z);
          else { const b = S.k.ort(0.98, o2); roh = Math.atan2(x - b[0], z - b[1]); }
          // Beim Schieben geht er geradeaus, die Kurven geben die Richtung vor
        }
      }
      if (roh !== null) r = roh;
      PX[n] = x; PZ[n] = z; PR[n] = r; PG[n] = g; PS[n] = sw;
    }
    // Richtung abwickeln (keine Sprünge über ±π) und weichzeichnen: Drehungen am Ort laufen so über einige Zentimeter Scroll
    for (let n = 1; n <= TAB; n++) PR[n] = PR[n - 1] + Math.atan2(Math.sin(PR[n] - PR[n - 1]), Math.cos(PR[n] - PR[n - 1]));
    const weichzeichne = (q, rr) => { const aus = new Float32Array(TAB + 1); let s = 0, m = 0;
      for (let n = 0; n <= TAB + rr; n++) { if (n <= TAB) { s += q[n]; m++; } if (n - 2 * rr - 1 >= 0) { s -= q[n - 2 * rr - 1]; m--; } if (n - rr >= 0 && n - rr <= TAB) aus[n - rr] = s / m; }
      return aus; };
    PR.set(weichzeichne(weichzeichne(PR, 40), 40));
  }
  function B_gangAuf(weg, L, anlauf) { return fig.gangAuf(weg, 0, L, anlauf); }
  const lies = (q, p) => { const u = sat(p / SCHNITT) * TAB, n = Math.min(TAB - 1, Math.floor(u)); return q[n] + (q[n + 1] - q[n]) * (u - n); };

  // ---------- Hilfsgrössen (einmal angelegt, im Bildtakt nur beschrieben) ----------
  const tmp = new V3(), tmp2 = new V3(), ziel = new V3(), anker = new V3(), kerzenOrt = new V3();
  const qA = new THREE.Quaternion(), qB = new THREE.Quaternion();
  const pA = new V3(), pB = new V3(), handZiel = new V3(), flammeOrt = new V3(), quelle = new V3(), blick = new V3();
  const holm = (h, z, aus) => aus.set(LEITER.fussX - LEITER.neig * h, h, z);      // Punkt auf einem Leiterholm in Höhe h

  // Stellt die Figur für p; gibt zurück, wie weit die Kerze schon in der Hand ist.
  const F = { nimm: 0, tragen: 0, steigen: 0, hoch: 0, lz: LEITER_START };
  function stelleFigur(p, t) {
    const x0 = lies(PX, p), z = lies(PZ, p), ry = lies(PR, p), gang = lies(PG, p), sw = lies(PS, p);
    const steigen = glatt(T.steigen[0], T.steigen[1], p);
    const hoch = HOCH * weich(seg(p, T.hoch[0], T.hoch[1]));
    const nimm = glatt(T.nimm[0], T.nimm[1], p);
    const tragen = glatt(T.tragen[0], T.tragen[1], p);
    // Auf der Leiter folgt er ihrer Neigung zur Wand
    const x = steigen > 0 ? lerp(x0, KLETTER_X - LEITER.neig * hoch, steigen) : x0;
    const lz = lerp(LEITER_START, BZ, FAHRT(seg(p, T.schieb[0], T.schieb[1])));
    halle.leiter.position.z = lz;
    fig.g.position.set(x, 0, z);
    fig.g.rotation.set(0, ry, 0);
    // Auf der Leiter lehnt er sich der Leiter zu (sie steht 15° schräg), um die Füsse als Drehpunkt: so erreichen die Arme die Sprossen
    if (steigen > 0) {
      LEHN_P.set(0, hoch * steigen, 0.1); fig.g.updateMatrixWorld(true); tmp.copy(LEHN_P); fig.g.localToWorld(tmp);
      fig.g.rotation.x = LEHN * steigen; fig.g.updateMatrixWorld(true); tmp2.copy(LEHN_P); fig.g.localToWorld(tmp2);
      fig.g.position.add(tmp.sub(tmp2));
    }
    fig.pose({ weg: sw, gang, tragen: tragen * (1 - steigen), steigen, hoch, t, schrittWeg: sw });
    // Tür aufdrücken, bevor er heraustritt
    const ta = glatt(T.tuer[0], T.tuer[0] + 0.012, p) * (1 - glatt(T.tuer[1] - 0.012, T.tuer[1], p));
    if (ta > 0) fig.aktion('tuer', seg(p, T.tuer[0], T.tuer[1]), ta);
    // Beim Schieben lehnt er sich leicht gegen die Leiter
    const sa = glatt(T.schieb[0] - 0.006, T.schieb[0] + 0.006, p) * (1 - glatt(T.schieb[1] - 0.006, T.schieb[1] + 0.004, p));
    if (sa > 0) fig.aktion('schieb', 0.45, 0.22 * sa);
    // Am Tisch: Blick hinunter, die linke Hand holt die Kerze
    const amTisch = glatt(T.greif[0] - 0.01, T.greif[0], p) * (1 - glatt(T.tragen[1], T.tragen[1] + 0.012, p));
    const greifW = glatt(T.greif[0], T.greif[1] - 0.012, p) * (1 - nimm);
    if (greifW > 0) { handZiel.copy(KERZE_TISCH); handZiel.y += 0.012; fig.greif('l', handZiel, greifW); }
    // Rechte Hand am Holm, solange er schiebt
    const halte = glatt(T.schieb[0] - 0.014, T.schieb[0], p) * (1 - glatt(T.schieb[1], T.schieb[1] + 0.008, p));
    if (halte > 0) fig.greif('r', holm(1.0, lz - 0.3, handZiel), halte);
    // Auf der Leiter hält die linke Hand die Kerze seitlich hoch, weg von den Sprossen
    if (steigen > 0) { handZiel.set(0.36, 1.42, 0.1); fig.g.localToWorld(handZiel); fig.greif('l', handZiel, steigen); }
    // Rechte Hand greift die Sprossen: sie bleibt auf einer Sprosse, solange er steigt, und fasst in der zweiten Hälfte jedes Schritts die nächste
    if (steigen > 0) {
      const u = (hoch + 1.2 - SPROSSE0) / SPROSSE_D, k = Math.floor(u), f = u - k, kk = k + glatt(0.5, 0.95, f);
      holm(SPROSSE0 + SPROSSE_D * kk, lz - 0.17, handZiel); fig.greif('r', handZiel, steigen * glatt(0.02, 0.15, hoch));
    }
    fig.schau(-0.42 * amTisch + 0.38 * glatt(T.hoch[0], T.hoch[1], p), 0);
    fig.kerzenAnker.getWorldPosition(anker);
    F.nimm = nimm; F.tragen = tragen; F.steigen = steigen; F.hoch = hoch * steigen; F.lz = lz;
    // Blickpunkt der Kamera: sein Kopf, ohne das Wippen des Gangs (das ist im Skelett, nicht in g)
    blick.set(x, 1.5 + F.hoch, z);
  }

  // ---------- Kamera: ruhige Fahrt auf Augenhöhe, harter Schnitt in die Nahaufnahme ----------
  // a = Ort, z = festes Blickziel, w = wie sehr der Blick der Figur folgt, f = Brennweite (Grad)
  const FAHRT_K = [
    { p: 0.00, a: [0.5, 1.6, 16.2], z: [0, 7.4, -8], w: 0, f: 64 },     // die ganze Bibliothek von weitem
    { p: 0.05, a: [0.48, 1.6, 15.5], z: [0, 6.6, -9], w: 0, f: 62 },    // die Tür geht auf
    { p: 0.13, a: [0.55, 1.58, 12.2], z: [0, 2.0, -15], w: 0.75, f: 50 },
    { p: 0.24, a: [0.8, 1.56, 7.6], z: [0, 1.6, -8], w: 0.95, f: 42 },
    { p: 0.335, a: [1.05, 1.55, 4.1], z: [0, 1.5, -1], w: 1, f: 38 },   // vor dem Tisch: wir treffen ihn
    { p: 0.41, a: [0.85, 1.48, 3.7], z: [0, 1.2, -1], w: 1, f: 38 },
    // Weg zur Leiter und Schieben: links am Sessel vorbei, sonst steht seine Lehne als schwarzer Block im Bild
    { p: 0.5, a: [-2.3, 1.58, 2.7], z: [-4.7, 1.4, -4.4], w: 1, f: 40 },
    { p: 0.56, a: [-2.6, 1.62, 1.5], z: [-4.8, 1.6, -2.8], w: 1, f: 40 },
    { p: 0.645, a: [-2.85, 1.9, 0.7], z: [-5.5, 3.0, -2.3], w: 1, f: 42 },
  ];
  const hermite = (v0, v1, m0, m1, t) => { const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * v0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * v1 + (t3 - t2) * m1; };
  // Catmull-Rom über p; die Steigungen sind auf die Abschnittslänge bezogen, damit die Fahrt nicht ruckt.
  function bahn(p, wert) {
    const K = FAHRT_K; let i = 0;
    while (i < K.length - 2 && p > K[i + 1].p) i++;
    const k0 = K[i], k1 = K[i + 1], dt = k1.p - k0.p, t = sat((p - k0.p) / dt);
    const kV = K[Math.max(0, i - 1)], kN = K[Math.min(K.length - 1, i + 2)];
    const m0 = (wert(k1) - wert(kV)) / (k1.p - kV.p) * dt, m1 = (wert(kN) - wert(k0)) / (kN.p - k0.p) * dt;
    return hermite(wert(k0), wert(k1), m0, m1, t);
  }
  // Blickziel weich nachgeführt: über p vorausgerechnet wie der Weg, damit es nicht mit dem Schritt pumpt
  const BLICK = (() => {
    const BX = new Float32Array(TAB + 1), BYa = new Float32Array(TAB + 1), BZa = new Float32Array(TAB + 1);
    for (let n = 0; n <= TAB; n++) {
      const p = n * dp;
      const hoch = HOCH * weich(seg(p, T.hoch[0], T.hoch[1])) * glatt(T.steigen[0], T.steigen[1], p);
      const amTisch = glatt(T.greif[0] - 0.012, T.greif[0], p) * (1 - glatt(T.tragen[1], T.gang2[0] + 0.02, p));
      BX[n] = PX[n]; BYa[n] = 1.45 + hoch - 0.3 * amTisch; BZa[n] = PZ[n];
    }
    const w = (q, rr) => { const aus = new Float32Array(TAB + 1); let s = 0, m = 0;
      for (let n = 0; n <= TAB + rr; n++) { if (n <= TAB) { s += q[n]; m++; } if (n - 2 * rr - 1 >= 0) { s -= q[n - 2 * rr - 1]; m--; } if (n - rr >= 0 && n - rr <= TAB) aus[n - rr] = s / m; }
      return aus; };
    return { x: w(w(BX, 60), 60), y: w(w(BYa, 60), 60), z: w(w(BZa, 60), 60) };
  })();

  let pGlatt = festP ?? 0, zuletzt = performance.now(), bereit = false;
  const rohP = () => {
    if (festP !== null) return festP;
    const lang = intro.offsetHeight - 2 * innerHeight;   // letzte 100vh: Nachlauf, in dem die Seite über die stehende Bühne hochgleitet
    return lang > 0 ? sat(scrollY / lang) : 1;
  };

  let msSchnitt = 16, zaehler = 0, zeitFigur = 0, kostePruefen = false;
  const pxProbe = new Uint8Array(4), pF = new V3(), pS = new V3();
  let hinweisA = -1, skipA = -1, weissA = -1, titelA = -1;
  function bild(jetzt, einmal) {
    if (einmal !== true) {
      requestAnimationFrame(bild);
      if (mess) messeBild(jetzt);
      // Ruckelt es, wird die Auflösung stufenweise gesenkt (nie wieder erhöht, sonst pumpt das Bild).
      // Der Bildabstand allein reicht dafür nicht: Im Stromsparmodus deckelt der Browser auf 30 Bilder/s, obwohl ein Bild
      // nur 3 ms kostet. Darum wird bei Verdacht ein Bild wirklich ausgemessen (kostePruefen), und nur echte Last senkt die Auflösung.
      const ms = jetzt - zuletzt;
      if (ms < 100) msSchnitt = msSchnitt * 0.92 + ms * 0.08;
      if (++zaehler > 45 && bereit) { zaehler = 0; kostePruefen = msSchnitt > 24 && skala > 0.6; }
    }
    const dt = Math.min(0.1, (jetzt - zuletzt) / 1000); zuletzt = jetzt;
    const roh = rohP();
    pGlatt += (roh - pGlatt) * (1 - Math.exp(-dt * 4.2));
    if (Math.abs(roh - pGlatt) < 0.0002) pGlatt = roh;
    const p = pGlatt, t = festT ?? jetzt / 1000;

    // DOM: Texte, Hinweis, Weiss (nur schreiben, wenn sich etwas ändert)
    // Blendet der Titel gerade ein (einstieg.titel < 1), werden Texte, Hinweis und Skip jedes Bild neu geschrieben.
    const titelNeu = einstieg.titel !== titelA; titelA = einstieg.titel;
    if (titelNeu) { for (const z of zeilen) z.a = -1; hinweisA = skipA = -1; }
    for (const z of zeilen) {
      const a = glatt(z.von, z.von + 0.014, p) * (1 - glatt(z.bis - z.b, z.bis, p));
      if (Math.abs(a - z.a) > 0.004 || (a !== z.a && (a === 0 || a === 1))) {
        z.a = a; z.el.style.opacity = (a * einstieg.titel).toFixed(3);
        z.el.style.transform = `translateY(${((1 - a) * 14).toFixed(1)}px)`;
      }
    }
    const hin = p < 0.012 ? 1 : 0; if (hin !== hinweisA) { hinweisA = hin; elHinweis.style.opacity = hin * einstieg.titel; }
    const sk = p > 0.93 ? 0 : 1; if (sk !== skipA) { skipA = sk; elSkip.style.opacity = sk * einstieg.titel; }
    const weiss = Math.max(glatt(0.968, 0.994, p), glatt(0.985, 1, roh));
    if (Math.abs(weiss - weissA) > 0.002 || (weiss !== weissA && (weiss === 0 || weiss === 1))) {
      weissA = weiss; elWeiss.style.opacity = weiss.toFixed(3);
      // Ganz weiss: auch der Untergrund wird Papier, sonst blitzt am Übergang eine dunkle Haarlinie durch.
      const papier = weiss >= 0.999 ? '#f4ead6' : '';
      if (intro.style.background !== papier) { intro.style.background = papier; buehne.style.background = papier; }
    }

    // Intro vorbei: nichts mehr rendern und die grossen Grafikpuffer (Bloom, Multisampling) freigeben. Sonst fehlen dem Browser weiter unten
    // Kacheln im Speicher und es blitzen helle Flächen auf. Kommt man zurück, werden die Puffer wieder in voller Grösse angelegt.
    if (roh >= 1 && p >= 0.9995 && bereit) {
      if (!puffer0) { puffer0 = true; composer.setSize(1, 1); renderer.setSize(1, 1, false); }
      return;
    }
    if (puffer0) { puffer0 = false; masse(); }

    const istNah = p >= SCHNITT;
    // ruhiges Atmen statt Zittern: langsame Wellen, kleine Ausschläge, nichts über 8 Hz
    const flack = 0.9 + 0.045 * Math.sin(t * 3.1) + 0.025 * Math.sin(t * 5.3 + 1.3) + 0.02 * Math.sin(t * 1.3 + 0.4);

    // Tür: geht auf, er tritt heraus, sie fällt hinter ihm langsam zu
    const auf = eio(seg(p, T.auf[0], T.auf[1])) * (1 - eio(seg(p, T.zu[0], T.zu[1])));
    halle.tuer.rotation.y = -auf * 1.75;
    halle.glutMat.color.setScalar(auf * 0.8);
    halle.tuerLicht.intensity = auf * 16;

    // Leben in der Halle: Laternen pendeln, Lampen flackern, der Globus dreht sich
    for (const L of halle.laternen) { L.l.rotation.z = Math.sin(t * 0.5 + L.phase) * 0.035; L.l.rotation.x = Math.cos(t * 0.37 + L.phase) * 0.022; }
    for (const G of halle.glimmer) G.sp.material.opacity = G.basis * (0.92 + 0.08 * Math.sin(t * 2.7 + G.phase) * Math.sin(t * 1.1 + G.phase * 0.7));
    halle.globusKugel.rotation.y = 0.6 + t * 0.06;
    wanderLicht.visible = !istNah;
    if (wanderLicht.visible) {
      const gz = -2 + 9.5 * Math.sin(t * 0.06);
      wanderLicht.position.set(-5.6, 6.2 + Math.abs(Math.sin(gz / 0.54 * Math.PI)) * 0.025, gz);
    }

    // Figur
    fig.sichtbar(!istNah);
    halle.leiter.visible = !istNah; nah.visible = istNah;
    if (!istNah) { const t0 = performance.now(); stelleFigur(Math.min(p, SCHNITT), t); zeitFigur += performance.now() - t0; }

    // ---- Nahaufnahme: Abläufe ----
    const q1 = eio(seg(p, 0.652, 0.685));       // Kerzenhand kommt
    const q2 = eio(seg(p, 0.672, 0.705));       // Buchhand greift
    const q3 = eio(seg(p, 0.705, 0.735));       // herausziehen
    const q4 = eio(seg(p, 0.735, 0.768));       // drehen
    const q5 = seg(p, 0.778, 0.832);           // blasen
    const q6 = eio(seg(p, 0.838, 0.89));       // schweben
    const q7 = weich(seg(p, 0.885, 0.965));    // aufgehen
    const Kf = Math.max(1, 0.66 / seite);
    const kamX = -6.4 + 0.52 * Kf;

    // ---- Kamera ----
    kamera.up.set(0, 1, 0);
    if (!istNah) {
      kamera.position.set(bahn(p, (k) => k.a[0]), bahn(p, (k) => k.a[1]), bahn(p, (k) => k.a[2]));
      ziel.set(bahn(p, (k) => k.z[0]), bahn(p, (k) => k.z[1]), bahn(p, (k) => k.z[2]));
      tmp.set(lies(BLICK.x, p), lies(BLICK.y, p), lies(BLICK.z, p));
      ziel.lerp(tmp, sat(bahn(p, (k) => k.w)));
      // Hochformat: weiter zurück und etwas weitwinkliger, damit er und das Buch im Bild bleiben
      kamera.fov = bahn(p, (k) => k.f) * (seite < 1 ? 1.3 : 1);
      // Atmen der Hand, die die Kamera führt: kaum merklich
      kamera.position.x += Math.sin(t * 0.31) * 0.012; kamera.position.y += Math.sin(t * 0.23 + 1) * 0.008;
    } else {
      kamera.position.set(kamX + Math.sin(t * 0.4) * 0.004 - 0.12 * glatt(0.75, 1, q7), BY + 0.045 + Math.sin(t * 0.33 + 2) * 0.003, BZ + Math.sin(t * 0.27) * 0.003);
      ziel.set(-6.4, BY + 0.02, BZ);
      kamera.fov = 46;
    }
    kamera.lookAt(ziel);
    kamera.updateProjectionMatrix(); kamera.updateMatrixWorld();
    tanHalb = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2));
    const pxMass = buehne.clientHeight * renderer.getPixelRatio() / (2 * tanHalb);

    // ---- Buch: Regal -> gezogen -> gezeigt -> schwebend vor der Kamera ----
    const G = buch.g;
    const xRegal = B.ruecken - B.w / 2;
    const dF = Math.max(0.42, 0.32 / (0.849 * seite));
    let bx = xRegal + 0.2 * q3, by = BY, bz = BZ, bry = Math.PI, brx = 0;
    bx = lerp(bx, -6.4 + 0.17, q4); by = lerp(by, BY + 0.03, q4); bry = lerp(Math.PI, Math.PI / 2, q4); brx = -0.14 * q4;
    bx = lerp(bx, kamX - dF, q6); by = lerp(by, BY + 0.035, q6) + Math.sin(t * 0.9) * 0.004 * q6 + Math.sin(Math.PI * q6) * 0.02; brx = lerp(brx, 0, q6);
    bz = lerp(bz, BZ - B.w / 2 * q7, q6);
    G.position.set(bx, by, bz); G.rotation.set(brx, bry + Math.sin(Math.PI * q6) * 0.25, Math.sin(t * 0.7) * 0.015 * q6);
    buch.setOffen(q7 * 2.7);
    buch.setGlut(0.3 * q7 + Math.pow(glatt(0.7, 1, q7), 2) * 7);
    buch.setSchein(0.45 * q6 * (1 - q7 * 0.5));

    // ---- Hände (Nahaufnahme) und Kerze ----
    if (istNah) {
      const f1 = tmp.set(-0.85, 0.12, 0.5).normalize();
      richte(qA, f1, tmp2.set(0, -1, 0));
      const hakX = xRegal + B.w / 2 + 0.2 * q3;
      pA.set(hakX + 0.022, BY + B.h / 2 + 0.024, BZ - 0.01).addScaledVector(f1, -0.084);
      pA.add(tmp2.set(0.3, -0.32, -0.42).multiplyScalar(1 - q2));
      const f2 = tmp.set(-0.3, 0.08, 0.95).normalize();
      richte(qB, f2, tmp2.set(0, 1, 0));
      pB.set(-6.4 + 0.17, BY + 0.03 - B.h / 2 - 0.014, BZ).addScaledVector(f2, -0.088);
      pB.add(tmp2.set(0.08, -0.55, -0.12).multiplyScalar(q6));
      handBuch.g.position.lerpVectors(pA, pB, q4);
      handBuch.g.position.y -= Math.sin(Math.PI * q4) * 0.06;
      handBuch.g.quaternion.slerpQuaternions(qA, qB, q4);
      handBuch.setKruemmung(lerp(lerp(0.25, 0.7, q2), 0.14, q4));
      const halbW = (kamX + 6.2) * tanHalb * seite;
      const zc = Math.min(0.2, halbW * 0.6);
      const f3 = tmp.set(-0.45, 0.25, -0.85).normalize();
      richte(handKerze.g.quaternion, f3, tmp2.set(0, 1, 0));
      kerzenOrt.set(-6.4 + 0.2, BY - 0.215, BZ + zc);
      kerzenOrt.add(tmp2.set(0.1, -0.42, 0.12).multiplyScalar(1 - q1));
      kerzenOrt.add(tmp2.set(0.1, -0.5, 0.1).multiplyScalar(q6));
      handKerze.g.position.copy(kerzenOrt).addScaledVector(f3, -0.078); handKerze.g.position.y -= 0.02;
      kerze.g.position.copy(kerzenOrt);
    } else {
      kerze.g.position.lerpVectors(KERZE_TISCH, anker, F.nimm);
    }

    // ---- Licht ----
    const q5h = Math.sin(Math.PI * glatt(0, 1, q5));
    const hauch = q5h * (0.75 + 0.25 * Math.sin(t * 31));
    kerze.flammeMat.uniforms.uT.value = t;
    kerze.flammeMat.uniforms.uNeig.value = -hauch * 0.9 + Math.sin(t * 2.3) * 0.06;
    kerze.flammeMat.uniforms.uKraft.value = (1 - hauch * 0.35) * einstieg.kerze;
    kerze.flamme.quaternion.copy(kamera.quaternion);
    flammeOrt.copy(kerze.g.position); flammeOrt.y += kerze.flammenHoehe;
    licht.position.copy(flammeOrt);
    licht.position.x += Math.sin(t * 13.1) * 0.004; licht.position.z += Math.cos(t * 9.7) * 0.004;
    const kz = einstieg.kerze;   // Einstieg: 0 → 1 beim Anzünden, danach immer 1
    licht.intensity = kz * (istNah ? LICHT_NAH * (1 - 0.3 * hauch) * (1 - 0.8 * q6) : LICHT_WEIT * lerp(1, lerp(LICHT_HAND, 0.85, F.steigen), F.tragen)) * flack;
    kerze.schein.material.opacity = 0.38 * flack * (istNah ? 0.6 : 1) * kz;
    kerze.flamme.visible = kz > 0.02;
    kerze.schein.scale.setScalar(istNah ? 0.22 : 0.55);

    // ---- Schatten und Lichtkante der Figur ----
    // Solange die Tür offen ist, kommt das Licht von hinten aus der Tür: sein langer Schatten fällt auf uns zu.
    // Danach wandert die Quelle weich zur Kerze; in seiner Hand sitzt sie über und vor ihm, sonst läge sie im Körper.
    if (!istNah) {
      const zurKerze = glatt(T.zu[0], T.zu[1] + 0.02, p);
      quelle.copy(flammeOrt);
      if (F.tragen > 0) { tmp.set(0, 0.95, 0.3).applyQuaternion(fig.g.quaternion); quelle.addScaledVector(tmp, F.tragen); }
      quelle.lerp(tuerOrt, 1 - zurKerze);
      const schattenKraft = Math.max(auf, zurKerze * 0.85) * (1 - glatt(T.steigen[0], T.hoch[0] + 0.02, p) * 0.7);
      fig.schatten(quelle, schattenKraft, lerp(7, 3, zurKerze));
      fig.kante(quelle, lerp(1.1, 0.8, zurKerze));
    }

    // ---- Staub: Schicht auf dem Deckel, Wirbel im Bild, Schwebstaub in der Halle ----
    buch.setStaub(1 - 0.93 * glatt(0.0, 0.85, q5), 0.12 * flack * (1 - 0.3 * hauch));
    const wu = wirbel.mat.uniforms;
    wu.uF.value = q5; wu.uL.value = seg(p, 0.778, 1); wu.uT.value = t; wu.uKamX.value = kamX;
    wu.uBreit.value = Math.min(1, seite / 1.5);
    wu.uPx.value = 0.0042 * pxMass;
    wu.uLicht.value = 0.8 * flack * (1 - 0.55 * q6) + 0.55 * q6 + 1.4 * glatt(0.5, 1, q7);
    wirbel.p.visible = q5 > 0;
    halle.staubMat.uniforms.uT.value = t;
    halle.staubMat.uniforms.uLicht.value.copy(licht.position);
    halle.staubMat.uniforms.uPx.value = (istNah ? 0.006 : 0.03) * pxMass;
    halle.staubMat.uniforms.uKraft.value = (istNah ? 0.55 : 0.9) * flack * (1 - q6);
    scene.fog.density = 0.019 + 0.5 * q6;

    // ---- Weisser Durchbruch ----
    const durch = glatt(0.8, 1, q7);
    strahlen.position.set(bx + 0.02, by, BZ);
    strahlen.material.opacity = durch;
    strahlen.scale.setScalar(0.04 + durch * durch * 1.8 * Kf);

    // ---- Nachbearbeitung ----
    // Einstieg: wo steht die echte Flamme im Bild? (Fuss = Docht, Höhe = Flammenfläche, projiziert)
    if (einstieg.hell < 1 || einstieg.kerze < 1) {
      kamera.updateMatrixWorld(); kerze.g.updateWorldMatrix(true, false);
      kerze.g.localToWorld(pF.set(0, 0.145, 0)); pF.project(kamera);
      kerze.g.localToWorld(pS.set(0, 0.145 + 0.095, 0)); pS.project(kamera);
      einstieg.kerzeX = pF.x * 0.5 + 0.5; einstieg.kerzeY = pF.y * 0.5 + 0.5; einstieg.kerzeG = Math.abs(pS.y - pF.y) * 0.5;
    }
    const su = schluss.uniforms;
    su.uHelle.value = einstieg.hell; su.uT.value = t;
    su.uFl.value.set(einstieg.fl.x, einstieg.fl.y, einstieg.fl.g, einstieg.fl.s);
    su.uPool.value.set(einstieg.kerzeX, einstieg.kerzeY, lerp(0.01, 0.26, eio(einstieg.kerze)), einstieg.kerze);
    schluss.uniforms.uVig.value = 0.9 * (1 - durch);
    schluss.uniforms.uSchwarz.value = 1 - glatt(0, 0.013, Math.abs(p - SCHNITT));
    schluss.uniforms.uWeiss.value = glatt(0.96, 0.988, p);
    if (kostePruefen && einmal !== true) {
      // Ein Bild mit Warten auf die Grafikkarte: echte Kosten statt Bildabstand.
      kostePruefen = false;
      const gl = renderer.getContext(), a = performance.now();
      composer.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pxProbe);
      if (performance.now() - a > 13) { skala -= 0.12; renderer.setPixelRatio(pixelBasis * skala); masse(); }
      msSchnitt = 16;
    } else composer.render();

    if (!bereit && einmal !== true) { bereit = true; intro.dataset.bereit = '1'; if (window.__laden) window.__laden.fertig(festP !== null || frage.has('mess')); else elLaden.style.display = 'none'; }
  }

  // ---------- Messung im echten Browser (?mess) ----------
  // Fährt p in 45 s gleichmässig durch und sammelt die echten Bildabstände aus requestAnimationFrame je Abschnitt.
  const ABSCHNITTE = [['Totale', 0, 0.07], ['Entgegenkommen', 0.07, 0.36], ['Tisch', 0.36, 0.42], ['Leiter', 0.42, SCHNITT], ['Nah', SCHNITT, 0.84], ['Buch', 0.84, 1]];
  let mess = null;
  function messeBild(jetzt) {
    if (mess.t0 === null) { mess.t0 = jetzt; mess.letzt = jetzt; festP = 0; pGlatt = 0; return; }
    const u = (jetzt - mess.t0) / 45000;
    const pVorher = festP;
    mess.werte[ABSCHNITTE.findIndex(([, a, b]) => pVorher >= a && pVorher < b) >>> 0]?.push(jetzt - mess.letzt);
    mess.letzt = jetzt;
    if (u >= 1) { messeEnde(); return; }
    festP = u; pGlatt = u;
  }
  function messeEnde() {
    const stat = (a) => {
      if (!a.length) return { median: null, p95: null, bps: null, n: 0 };
      const s = [...a].sort((x, y) => x - y), q = (f) => s[Math.min(s.length - 1, Math.floor(f * s.length))];
      const summe = a.reduce((x, y) => x + y, 0);
      return { median: +q(0.5).toFixed(2), p95: +q(0.95).toFixed(2), bps: +(1000 * a.length / summe).toFixed(1), n: a.length };
    };
    const erg = { abschnitte: {}, fenster: `${innerWidth}x${innerHeight}`, pixel: +renderer.getPixelRatio().toFixed(2), sichtbar: document.visibilityState };
    ABSCHNITTE.forEach(([n], i) => { erg.abschnitte[n] = stat(mess.werte[i]); });
    erg.gesamt = stat(mess.werte.flat());
    erg.gueltig = !(erg.gesamt.median > 200);
    window.__mess = erg;
    mess = null;
    const el = document.createElement('pre'); el.id = 'mess';
    const zeile = (n, s) => `${n.padEnd(16)}${String(s.median ?? '–').padStart(8)} ms${String(s.p95 ?? '–').padStart(9)} ms${String(s.bps ?? '–').padStart(8)} B/s`;
    el.textContent = [
      erg.gueltig ? 'Messung (Median · 95. Perzentil · Bilder/s)' : 'Fenster war nicht sichtbar, Messung ungültig',
      ...ABSCHNITTE.map(([n]) => zeile(n, erg.abschnitte[n])), zeile('gesamt', erg.gesamt),
      `Sichtbarkeit ${erg.sichtbar} · Fenster ${erg.fenster} · Pixelverhältnis ${erg.pixel}`,
    ].join('\n');
    buehne.appendChild(el);
  }

  elSkip.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo(0, intro.offsetTop + intro.offsetHeight - innerHeight);
  });
  // Prüfstand: rendert n Bilder am Stück und wartet auf die Grafikkarte. Ergebnis = Millisekunden je Bild,
  // unabhängig davon, ob das Fenster sichtbar ist (requestAnimationFrame wird in versteckten Fenstern gedrosselt).
  const bank = (n = 40) => {
    const gl = renderer.getContext(), px = new Uint8Array(4);
    bild(performance.now(), true); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const t0 = performance.now();
    zeitFigur = 0;
    for (let i = 0; i < n; i++) bild(t0 + i * 16.7, true);
    const cpu = performance.now() - t0;
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    window.__bankTeile = { figur: +(zeitFigur / n).toFixed(2), cpu: +(cpu / n).toFixed(2) };
    return (performance.now() - t0) / n;
  };
  window.__intro = { bank, fest: (v) => { festP = v; pGlatt = v; }, setP: (v) => scrollTo(0, v * (intro.offsetHeight - 2 * innerHeight)), renderer, scene, kamera, licht, figur: fig };
  // Vorwärmen: Jede Station einmal unsichtbar rendern. So werden alle Shader und Texturen jetzt übersetzt
  // und nicht erst mitten im Scrollen, wo es sonst jedes Mal stockt (Tür offen, Schatten, Kerze in der Hand, Leiter, Nah, Buch).
  await lade(0.7, 'Kerzen werden angezündet');
  const merk = festP;
  const stationen = [0.02, 0.08, 0.2, 0.38, 0.45, 0.52, 0.6, 0.66, 0.72, 0.8, 0.87, 0.93, 0.97];
  for (let i = 0; i < stationen.length; i++) {
    festP = stationen[i]; pGlatt = stationen[i];
    bild(performance.now(), true);
    await lade(0.7 + 0.3 * (i + 1) / stationen.length, i > 7 ? 'Staub wird aufgewirbelt' : 'Kerzen werden angezündet');
  }
  festP = merk; pGlatt = merk ?? rohP();
  for (const z of zeilen) z.a = -1;
  hinweisA = skipA = weissA = -1;
  zuletzt = performance.now();
  if (MESSEN) mess = { t0: null, letzt: 0, werte: ABSCHNITTE.map(() => []) };
  requestAnimationFrame(bild);
}

if (!ruhig) start().catch((e) => {
  console.error('Intro konnte nicht starten:', e);
  // Ohne WebGL oder ohne Figur bleibt die Seite benutzbar: Intro weg, Inhalt da.
  intro.style.display = 'none';
});
