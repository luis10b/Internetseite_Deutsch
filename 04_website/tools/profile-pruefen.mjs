// Prüft jedes Zitat der Profil-Daten wörtlich gegen das Drama, nennt die Seite, auf der es beginnt,
// und prüft Aufbau (Pflichtfelder, Porträt je Figur). Aufruf: node tools/profile-pruefen.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const pfade = ['../../00_buch/maria-magdalena-drama.md', '../../internetseite-deutsch/00_buch/maria-magdalena-drama.md'].map(p => new URL(p, import.meta.url));
const drama = fs.readFileSync(pfade.find(p => fs.existsSync(p)), 'utf8');
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const win = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/profile-daten.js', import.meta.url), 'utf8'), { window: win });
const gs = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/figuren-gesichter.js', import.meta.url), 'utf8'), { window: gs });
const P = win.PROFILE; let fehler = 0, n = 0;
const pruefe = (ort, o) => {
  n++;
  if (!o || !o.z || !o.s || !o.wer) { fehler++; console.log('UNVOLLSTÄNDIG', ort); return; }
  const teile = o.z.split('…').map(t => t.trim()).filter(Boolean);
  const pos = teile.map(t => plain.indexOf(t.replace(/\s+/g, ' ')));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT', ort, '→', teile[pos.indexOf(-1)].slice(0, 70)); return; }
  const von = seite(pos[0]), bis = seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== o.s) { fehler++; console.log('SEITE', ort, 'Datei:', o.s, 'Text:', ist); }
};
const pflicht = ['id', 'name', 'alter', 'beruf', 'ort', 'kurz', 'bio', 'sucht', 'deutung'];
for (const f of P.personen) {
  for (const k of pflicht) if (!f[k]) { fehler++; console.log('FELD', f.id, k); }
  if (!f.prompts || f.prompts.length !== 3) { fehler++; console.log('PROMPTS', f.id); }
  if (!f.flaggen || f.flaggen.length < 3) { fehler++; console.log('FLAGGEN', f.id); }
  if (!f.interessen || f.interessen.length < 4) { fehler++; console.log('INTERESSEN', f.id); }
  if (!f.nein || !f.ja || !f.ja.text) { fehler++; console.log('REAKTION', f.id); }
  if (!gs.FIGUREN_GESICHT(f.id)) { fehler++; console.log('KEIN PORTRÄT', f.id); }
  f.prompts.forEach((p, i) => { if (p.z) pruefe(f.id + '/prompt' + i, p.z); });
  pruefe(f.id + '/aus', f.aus);
  if (f.ja.z) pruefe(f.id + '/match', f.ja.z);
}
if (!gs.FIGUREN_GESICHT('klara')) { fehler++; console.log('Klara-Porträt fehlt'); }
console.log(n + ' Zitate geprüft, ' + P.personen.length + ' Profile');
console.log(fehler ? fehler + ' Probleme' : 'alle Zitate stimmen');
process.exit(fehler ? 1 : 0);
