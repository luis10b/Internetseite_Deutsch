// Prüft jedes Zitat der Tribunal-Daten wörtlich gegen das Drama und nennt die Seite, auf der es beginnt.
import fs from 'node:fs'; import vm from 'node:vm';
const drama = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/maria-magdalena-drama.md', import.meta.url), 'utf8');
// Seitenmarker merken, dann Markdown und Marker entfernen
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const win = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/tribunal-daten.js', import.meta.url), 'utf8'), { window: win });
let fehler = 0;
const pruefe = (ort, o) => {
  const teile = o.z.split('…').map(t => t.trim()).filter(Boolean);
  const pos = teile.map(t => plain.indexOf(t.replace(/\s+/g, ' ')));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT', ort, '→', teile[pos.indexOf(-1)].slice(0, 70)); return; }
  const von = seite(pos[0]), bis = seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  const ok = ist === o.s;
  console.log(ok ? 'ok   ' : 'SEITE', ort, 'Datei:', o.s, 'Text:', ist);
  if (!ok) fehler++;
};
for (const f of win.TRIBUNAL.faelle) for (const st of f.schritte) {
  for (const it of st.items || []) if (it.z) pruefe(f.id + '/' + (it.id || it.wer || ''), it);
}
pruefe('schluss', win.TRIBUNAL.schluss.zitat);
console.log(fehler ? fehler + ' Probleme' : 'alle Zitate stimmen');
