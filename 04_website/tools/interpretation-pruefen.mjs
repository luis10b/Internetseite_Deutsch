// Prüft die Interpretation: Zitate wörtlich im Buch, Seitenzahl stimmt, keine Gedankenstriche/ß in eigenem Text, Wörterzahl.
// Aufruf: node tools/interpretation-pruefen.mjs [index.html]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const hier = dirname(fileURLToPath(import.meta.url));
const root = join(hier, '..');
const htmlPfad = process.argv[2] || join(root, 'index.html');
import { existsSync } from 'node:fs';
const buchDir = process.env.BUCH_DIR || [join(root, '..', '00_buch'), join(root, '..', 'internetseite-deutsch', '00_buch')].find((d) => existsSync(join(d, 'maria-magdalena-drama.md')));
const html = readFileSync(htmlPfad, 'utf8');
const m = html.match(/<!-- ===== INTERPRETATION ===== -->([\s\S]*?)<!-- ===== \/INTERPRETATION ===== -->/);
if (!m) { console.error('Block INTERPRETATION fehlt'); process.exit(1); }
const block = m[1];

const quelle = { drama: readFileSync(join(buchDir, 'maria-magdalena-drama.md'), 'utf8'), vorwort: readFileSync(join(buchDir, 'hebbel-vorwort.md'), 'utf8') };
const norm = (t) => t.replace(/\*\*\[S\. (\d+)\]\*\*/g, ' §$1§ ').replace(/\*/g, '').replace(/\s+/g, ' ');
const buch = { drama: norm(quelle.drama), vorwort: norm(quelle.vorwort) };
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const zitate = [];
for (const r of block.matchAll(/<(blockquote|q)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
  const s = /data-s="(\d+)"/.exec(r[2]); const q = /data-q="(\w+)"/.exec(r[2]);
  zitate.push({ text: r[3].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), seite: s ? +s[1] : null, quelle: q ? q[1] : 'drama' });
}
let fehler = 0; const stellen = new Set();
for (const z of zitate) {
  const re = new RegExp(z.text.split(' ').map(esc).join('\\s+(?:§\\d+§\\s+)?'), 'g');
  const t = buch[z.quelle]; const tr = re.exec(t);
  if (!tr) { console.error('NICHT GEFUNDEN:', z.text); fehler++; continue; }
  if (/§\d+§/.test(tr[0])) { console.error('ÜBER SEITENGRENZE:', z.text); fehler++; continue; }
  const davor = [...t.slice(0, tr.index).matchAll(/§(\d+)§/g)];
  const seite = davor.length ? +davor[davor.length - 1][1] : null;
  if (seite !== z.seite) { console.error(`SEITE: «${z.text.slice(0, 50)}» steht auf S. ${seite}, angegeben ${z.seite}`); fehler++; }
  stellen.add(z.quelle + ':' + z.text);
}
// eigener Text = Block ohne Zitate und Markup
const eigen = block.replace(/<(blockquote|q)\b[\s\S]*?<\/\1>/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
if (/[–—]/.test(eigen)) { console.error('Gedankenstrich im eigenen Text'); fehler++; }
if (/ß/.test(eigen)) { console.error('ß im eigenen Text'); fehler++; }
if (/\bnicht\b[^.]{0,80}\bsondern\b/i.test(eigen)) { console.error('«nicht … sondern» im eigenen Text'); fehler++; }
const woerter = (eigen.match(/\S+/g) || []).length + zitate.reduce((a, z) => a + z.text.split(' ').length, 0);
const kommentar = zitate.length - stellen.size;
console.log(`Zitate: ${zitate.length} (verschiedene Stellen: ${stellen.size}), Wörter gesamt: ${woerter}, eigener Text: ${(eigen.match(/\S+/g)||[]).length}`);
if (stellen.size < 10) { console.error('weniger als 10 Stellen'); fehler++; }
console.log(fehler ? `FEHLER: ${fehler}` : 'GRÜN: alle Zitate wörtlich und mit richtiger Seite');
process.exit(fehler ? 1 : 0);
