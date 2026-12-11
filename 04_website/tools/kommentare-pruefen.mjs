// Prüft jedes <q data-s="n"> / <q data-v="n"> in den Kommentaren wörtlich gegen Drama bzw. Vorwort und die Seite, auf der es beginnt.
import fs from 'node:fs';
const lade = f => { const t = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/' + f, import.meta.url), 'utf8'); const marks = []; let plain = '';
  for (const part of t.split(/(\*\*\[S\. \d+\]\*\*|\[S\. \d+\])/)) { const m = part.match(/^\**\[S\. (\d+)\]\**$/);
    if (m) marks.push([plain.length, +m[1]]); else { let x = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) x = x.trimStart(); plain += x; } }
  return { plain, seite: pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; } }; };
const D = lade('maria-magdalena-drama.md'), V = lade('hebbel-vorwort.md');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let fehler = 0, n = 0;
for (const m of html.matchAll(/<q(?: class="[^"]*")? data-(s|v)="([^"]+)">([\s\S]*?)<\/q>/g)) {
  n++; const B = m[1] === 'v' ? V : D; const teile = m[3].replace(/<[^>]+>/g, '').split('…').map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const pos = teile.map(t => B.plain.indexOf(t));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT', teile[pos.indexOf(-1)].slice(0, 80)); continue; }
  const von = B.seite(pos[0]), bis = B.seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== m[2]) { fehler++; console.log('SEITE', m[2], '→', ist, '|', teile[0].slice(0, 60)); }
}
console.log(fehler ? fehler + ' Probleme von ' + n : 'alle ' + n + ' Zitate stimmen');
