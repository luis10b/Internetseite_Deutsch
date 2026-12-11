// Prüft jedes Zitat der Kritik (index.html, Abschnitt #kritik) wörtlich gegen das Drama und die angegebene Seite.
import fs from 'node:fs';
const drama = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/maria-magdalena-drama.md', import.meta.url), 'utf8');
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const sek = html.match(/<section id="kritik"[\s\S]*?<\/section>/)[0];
let fehler = 0, n = 0;
for (const m of sek.matchAll(/<blockquote>([\s\S]*?)<\/blockquote><figcaption>([^<]*?), S\. (\d+)<\/figcaption>/g)) {
  n++; const z = m[1].replace(/\s+/g, ' ').trim(); const pos = plain.indexOf(z);
  if (pos < 0) { fehler++; console.log('FEHLT', z.slice(0, 70)); continue; }
  const ist = seite(pos); const ok = ist === +m[3];
  if (!ok) fehler++; console.log(ok ? 'ok   ' : 'SEITE', m[2], 'Datei:', m[3], 'Text:', ist);
}
const text = sek.replace(/<[^>]+>/g, ' ');
if (/[–—]/.test(text)) { fehler++; console.log('Gedankenstrich gefunden'); }
if (/ß/.test(text)) { fehler++; console.log('ß gefunden'); }
console.log(n + ' Zitate, ' + (fehler ? fehler + ' Probleme' : 'alle stimmen'));
