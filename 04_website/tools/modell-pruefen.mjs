// Prüft das Kommunikationsmodell: jedes Zitat wörtlich gegen Drama bzw. Vorwort samt Seite; keine Gedankenstriche, kein ß in eigenen Texten;
// jede Linie und jeder Knoten ist in der Seite eingebunden. Aufruf: node tools/modell-pruefen.mjs
import fs from 'node:fs';
const buch = [new URL('../../00_buch/', import.meta.url), new URL('../../internetseite-deutsch/00_buch/', import.meta.url)].find(u => fs.existsSync(new URL('maria-magdalena-drama.md', u)));
function lies(datei) {
  const roh = fs.readFileSync(new URL(datei, buch), 'utf8'), marks = []; let plain = '';
  for (const part of roh.split(/(\*\*\[S\. \d+\]\*\*)/)) {
    const m = part.match(/\[S\. (\d+)\]/);
    if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
  }
  return { plain, seite: pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; } };
}
const quellen = { drama: lies('maria-magdalena-drama.md'), vorwort: lies('hebbel-vorwort.md') };
global.window = {}; (0, eval)(fs.readFileSync(new URL('../js/modell-daten.js', import.meta.url), 'utf8'));
const D = window.MODELL; let fehler = 0, n = 0;
for (const k of D.knoten) for (const z of k.zitate || []) {
  n++; const q = quellen[z.q], pos = q.plain.indexOf(z.z.replace(/\s+/g, ' '));
  if (pos < 0) { fehler++; console.log('FEHLT', k.id, z.z.slice(0, 60)); continue; }
  const ist = q.seite(pos), ok = ist === z.s; if (!ok) fehler++;
  console.log(ok ? 'ok   ' : 'SEITE', k.id, z.q, 'Daten:', z.s, 'Text:', ist);
}
// eigene Texte: ohne Zitate
const eigen = [];
for (const q of D.fragen) eigen.push(q.t);
for (const k of D.knoten) { eigen.push(k.titel, k.kurz || ''); (k.punkte || []).forEach(p => eigen.push(p.join(' '))); (k.text || []).forEach(t => eigen.push(t)); }
for (const l of D.linien) if (l.lab) eigen.push(l.lab[0]);
for (const t of eigen) { if (/[–—]/.test(t)) { fehler++; console.log('Gedankenstrich:', t.slice(0, 60)); } if (/ß/.test(t)) { fehler++; console.log('ß:', t.slice(0, 60)); } }
// Einbindung
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
for (const s of ['id="modell"', 'href="#modell"', 'css/modell.css', 'js/modell-daten.js', 'js/modell.js']) if (!html.includes(s)) { fehler++; console.log('nicht eingebunden:', s); }
const ids = new Set(D.knoten.map(k => k.id)), lin = new Set(D.linien.map(l => l.id));
for (const k of D.knoten) { for (const i of k.nb || []) if (!ids.has(i)) { fehler++; console.log('nb unbekannt', k.id, i); } for (const l of k.linien || []) if (!lin.has(l)) { fehler++; console.log('linie unbekannt', k.id, l); } }
for (const q of D.fragen) for (const i of q.bez) if (!ids.has(i)) { fehler++; console.log('bez unbekannt', q.id, i); }
console.log(n + ' Zitate, ' + D.knoten.length + ' Knoten, ' + D.linien.length + ' Linien, ' + (fehler ? fehler + ' Probleme' : 'alles stimmt'));
process.exit(fehler ? 1 : 0);
