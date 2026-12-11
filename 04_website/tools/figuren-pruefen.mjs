// Prüft die Figuren-Daten: jedes Zitat wörtlich gegen das Drama (mit der Seite, auf der es beginnt),
// dazu den Aufbau jedes Porträts (js/figuren-text-<id>.js). Aufruf: node tools/figuren-pruefen.mjs [id]
import fs from 'node:fs'; import vm from 'node:vm';
const drama = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/maria-magdalena-drama.md', import.meta.url), 'utf8');
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const lade = (datei, win) => vm.runInNewContext(fs.readFileSync(new URL('../js/' + datei, import.meta.url), 'utf8'), { window: win });
const win = {}; lade('figuren-daten.js', win);
const gs = {}; lade('figuren-gesichter.js', gs);
const F = win.FIGUREN; const nur = process.argv[2];
const ids = F.figuren.map(f => f.id);
let fehler = 0, n = 0; const meld = (...a) => { fehler++; console.log(...a); };
const pruefeZitat = (ort, o) => {
  n++;
  if (typeof o.z !== 'string' || typeof o.s !== 'string' || typeof o.wer !== 'string') return meld('ZITAT UNVOLLSTÄNDIG', ort, '(z, s, wer nötig)');
  const teile = o.z.split('…').map(t => t.trim()).filter(Boolean);
  const pos = teile.map(t => plain.indexOf(t.replace(/\s+/g, ' ')));
  if (pos.includes(-1)) return meld('FEHLT', ort, '→', teile[pos.indexOf(-1)].slice(0, 80));
  const von = seite(pos[0]), bis = seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== o.s) meld('SEITE', ort, 'Datei:', o.s, 'Text:', ist);
};
// alle Objekte mit z und s im ganzen Baum prüfen
const wandere = (ort, v) => {
  if (Array.isArray(v)) v.forEach((x, i) => wandere(ort + '[' + i + ']', x));
  else if (v && typeof v === 'object') { if ('z' in v || 's' in v) pruefeZitat(ort, v); for (const k of Object.keys(v)) if (k !== 'z') wandere(ort + '.' + k, v[k]); }
};
const STECK = ['Name', 'Alter', 'Stand und Beruf', 'Familie', 'Ort im Stück', 'Aussehen und Auftreten', 'Sprache und Redeweise', 'Eigenarten und Gewohnheiten'];
const str = (ort, v) => { if (typeof v !== 'string' || v.trim().length < 3) meld('LEER', ort); };
const liste = (ort, v, min) => { if (!Array.isArray(v) || v.length < min) meld('ZU KURZ', ort, '(mindestens ' + min + ')'); };
for (const f of F.figuren) {
  if (nur && f.id !== nur) continue;
  pruefeZitat(f.id + '/zitat', f.zitat);
  if (!gs.FIGUREN_GESICHT(f.id)) meld('KEIN PORTRÄT', f.id);
  if (!F.kanten.some(k => k.a === f.id || k.b === f.id)) meld('OHNE LINIE', f.id);
  const datei = new URL('../js/figuren-text-' + f.id + '.js', import.meta.url);
  if (!fs.existsSync(datei)) { meld('TEXTDATEI FEHLT', 'js/figuren-text-' + f.id + '.js'); continue; }
  const w = {}; lade('figuren-text-' + f.id + '.js', w);
  const T = w.FIGUREN_TEXT && w.FIGUREN_TEXT[f.id]; if (!T) { meld('KEIN OBJEKT', f.id); continue; }
  const o = f.id;
  liste(o + '/steckbrief', T.steckbrief, 8);
  if (Array.isArray(T.steckbrief)) { if (T.steckbrief.map(x => x.k).join('|') !== STECK.join('|')) meld('STECKBRIEF-SCHLÜSSEL', o, 'erwartet:', STECK.join(', ')); T.steckbrief.forEach((x, i) => str(o + '/steckbrief' + i, x.v)); }
  liste(o + '/vorgeschichte', T.vorgeschichte, 3); (T.vorgeschichte || []).forEach((x, i) => str(o + '/vorgeschichte' + i, x.t));
  if (!Array.isArray(T.akte) || T.akte.length !== 3) meld('AKTE (genau 3)', o); else T.akte.forEach((a, i) => { str(o + '/akt' + i + '/szenen', a.szenen); str(o + '/akt' + i + '/rolle', a.rolle); liste(o + '/akt' + i + '/punkte', a.punkte, 2); });
  str(o + '/wandel', T.wandel); str(o + '/schicksal', T.schicksal);
  const andere = ids.filter(x => x !== o);
  if (!Array.isArray(T.beziehungen) || T.beziehungen.map(b => b.mit).sort().join() !== andere.slice().sort().join()) meld('BEZIEHUNGEN (genau eine je andere Figur)', o, 'erwartet:', andere.join(', '));
  else T.beziehungen.forEach((b, i) => { str(o + '/bez' + i + '/art', b.art); str(o + '/bez' + i + '/t', b.t); });
  liste(o + '/sichtDerAnderen', T.sichtDerAnderen, 2); (T.sichtDerAnderen || []).forEach((s, i) => { if (!ids.includes(s.von)) meld('UNBEKANNT', o, s.von); str(o + '/sicht' + i, s.t); });
  const I = T.innenleben || {}; str(o + '/innenleben/selbstbild', I.selbstbild); str(o + '/innenleben/werte', I.werte); liste(o + '/innenleben/motive', I.motive, 3); liste(o + '/innenleben/wuensche', I.wuensche, 2); liste(o + '/innenleben/aengste', I.aengste, 2);
  const S = T.schuld || {}; str(o + '/schuld/frage', S.frage); liste(o + '/schuld/fuer', S.fuer, 2); liste(o + '/schuld/gegen', S.gegen, 2); str(o + '/schuld/urteil', S.urteil);
  if (S.urteil && !/Deutung:/.test(S.urteil)) meld('DEUTUNG NICHT GEKENNZEICHNET', o + '/schuld/urteil');
  str(o + '/deutung', T.deutung); if (T.deutung && !/Deutung:/.test(T.deutung)) meld('DEUTUNG NICHT GEKENNZEICHNET', o + '/deutung');
  const Th = T.themen || {}; for (const k of ['ehre', 'moral', 'schuld', 'enge']) str(o + '/themen/' + k, Th[k]);
  liste(o + '/stellen', T.stellen, 6); (T.stellen || []).forEach((s, i) => { str(o + '/stellen' + i + '/t', s.t); if (!['I', 'II', 'III'].includes(s.akt)) meld('AKT', o + '/stellen' + i, '(I, II oder III)'); });
  wandere(o, T);
}
for (const k of F.kanten) for (const id of [k.a, k.b]) if (!ids.includes(id)) meld('KANTE UNBEKANNT', id);
// Fäden im Netz: Wort in Schreibschrift, Beleg wörtlich im Drama, Reihenfolge der Handlung 1…n lückenlos
F.kanten.forEach((k, i) => { const o = 'kante ' + k.a + '–' + k.b; str(o + '/feder', k.feder); if (!['I', 'II', 'III'].includes(k.akt)) meld('AKT', o); if (!k.beleg) meld('KEIN BELEG', o); else pruefeZitat(o + '/beleg', k.beleg); });
if (F.kanten.map(k => k.n).sort((a, b) => a - b).join() !== F.kanten.map((k, i) => i + 1).join()) meld('REIHENFOLGE n NICHT 1…' + F.kanten.length);
console.log(n + ' Zitate geprüft, ' + (nur ? nur : ids.length + ' Figuren') + ': ' + (fehler ? fehler + ' Probleme' : 'alles stimmt'));
process.exit(fehler ? 1 : 0);
