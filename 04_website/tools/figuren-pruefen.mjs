// Prüft jedes Zitat der Figuren-Daten wörtlich gegen das Drama, nennt die Seite, auf der es beginnt,
// und prüft Figuren, Beziehungen und Porträts auf Konsistenz. Aufruf: node tools/figuren-pruefen.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const drama = fs.readFileSync(new URL('../../00_buch/maria-magdalena-drama.md', import.meta.url), 'utf8');
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const win = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/figuren-daten.js', import.meta.url), 'utf8'), { window: win });
const gs = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/figuren-gesichter.js', import.meta.url), 'utf8'), { window: gs });
const F = win.FIGUREN; let fehler = 0, n = 0;
const pruefe = (ort, o) => {
  n++;
  const teile = o.z.split('…').map(t => t.trim()).filter(Boolean);
  const pos = teile.map(t => plain.indexOf(t.replace(/\s+/g, ' ')));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT', ort, '→', teile[pos.indexOf(-1)].slice(0, 70)); return; }
  const von = seite(pos[0]), bis = seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== o.s) { fehler++; console.log('SEITE', ort, 'Datei:', o.s, 'Text:', ist); }
};
for (const f of F.figuren) {
  pruefe(f.id + '/zitat', f.zitat);
  f.selbst.q.forEach((q, i) => pruefe(f.id + '/selbst' + i, q));
  f.andere.forEach((a, i) => { if (a.q) pruefe(f.id + '/andere' + i, a.q); if (!F.figuren.some(x => x.id === a.von)) { fehler++; console.log('UNBEKANNT', a.von); } });
  if (f.akte.length !== 3) { fehler++; console.log('AKTE', f.id); }
  if (!gs.FIGUREN_GESICHT(f.id)) { fehler++; console.log('KEIN PORTRÄT', f.id); }
}
for (const k of F.kanten) for (const id of [k.a, k.b]) if (!F.figuren.some(x => x.id === id)) { fehler++; console.log('KANTE UNBEKANNT', id); }
for (const f of F.figuren) if (!F.kanten.some(k => k.a === f.id || k.b === f.id)) { fehler++; console.log('OHNE LINIE', f.id); }
console.log(n + ' Zitate, ' + F.figuren.length + ' Figuren, ' + F.kanten.length + ' Linien: ' + (fehler ? fehler + ' Probleme' : 'alles stimmt'));
process.exit(fehler ? 1 : 0);
