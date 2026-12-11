// Prüft tagebuch.fragment.html: jedes <q data-s="n"> wörtlich im Drama, Seite stimmt; zählt Wörter je Eintrag (60–110).
import fs from 'node:fs';
const lade = f => { const t = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/' + f, import.meta.url), 'utf8'); const marks = []; let plain = '';
  for (const part of t.split(/(\*\*\[S\. \d+\]\*\*|\[S\. \d+\])/)) { const m = part.match(/^\**\[S\. (\d+)\]\**$/);
    if (m) marks.push([plain.length, +m[1]]); else { let x = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) x = x.trimStart(); plain += x; } }
  return { plain, seite: pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; } }; };
const D = lade('maria-magdalena-drama.md');
const html = fs.readFileSync(new URL('../tagebuch.fragment.html', import.meta.url), 'utf8');
let fehler = 0, n = 0;
for (const m of html.matchAll(/<q data-s="([^"]+)">([\s\S]*?)<\/q>/g)) {
  n++; const teile = m[2].replace(/<[^>]+>/g, '').split('…').map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const pos = teile.map(t => D.plain.indexOf(t));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT', teile[pos.indexOf(-1)].slice(0, 80)); continue; }
  const von = D.seite(pos[0]); const bis = D.seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== m[1]) { fehler++; console.log('SEITE', m[1], '→', ist, '|', teile[0].slice(0, 60)); }
}
const eintraege = [...html.matchAll(/<h3 id="tb-e\d"[^>]*>([^<]+)<\/h3>[\s\S]*?<div class="tb-text">([\s\S]*?)<\/div>/g)];
for (const e of eintraege) { const w = e[2].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length; const ok = w >= 60 && w <= 110;
  if (!ok) fehler++; console.log(e[1], w + ' Wörter', ok ? '' : 'AUSSERHALB 60–110'); }
if (eintraege.length !== 7) { fehler++; console.log('Einträge:', eintraege.length, '(erwartet 7)'); }
if (/[ß]/.test(html)) { fehler++; console.log('enthält ß'); }
console.log(fehler ? fehler + ' Probleme bei ' + n + ' Zitaten' : 'alle ' + n + ' Zitate stimmen');
