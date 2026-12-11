// Prüft jedes Zitat der Blogeinträge wörtlich gegen Drama und Vorwort und vergleicht die Seitenzahl.
import fs from 'node:fs'; import vm from 'node:vm';
// Im Repo liegt der Buchtext in ../../00_buch, im Arbeitsordner neben internetseite-deutsch.
const lies = p => { for (const d of ['../../00_buch/', '../../internetseite-deutsch/00_buch/']) { const u = new URL(d + p, import.meta.url); if (fs.existsSync(u)) return fs.readFileSync(u, 'utf8'); } throw new Error('Buchtext nicht gefunden: ' + p); };
const aufbereiten = md => {
  const marks = []; let plain = '';
  for (const part of md.split(/(\*\*\[S\. \d+\]\*\*|\n\[\d+\] )/)) {
    const m = part.match(/\[S\. (\d+)\]|^\n\[(\d+)\]/);
    if (m) marks.push([plain.length, +(m[1] || m[2])]);
    else { let t = part.replace(/\*+/g, '').replace(/»|«/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
  }
  return { plain, seite: pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; } };
};
const drama = aufbereiten(lies('maria-magdalena-drama.md')), vorwort = aufbereiten(lies('hebbel-vorwort.md'));
const win = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/blog-daten.js', import.meta.url), 'utf8'), { window: win });
let fehler = 0, zahl = 0;
const norm = s => s.replace(/\s+/g, ' ').trim();
for (const e of win.BLOG.eintraege) for (const absatz of e.text) {
  const re = /«([^»]+)»(\s*\(([^)]*)\))?/g; let m;
  const klar = absatz.replace(/\[\[[^|]*\|([^\]]*)\]\]/g, '$1');
  while ((m = re.exec(klar))) {
    const z = norm(m[1]).replace(/[.!?,]+$/, ''); const ort = 'E' + e.n + ' «' + z.slice(0, 40) + '»';
    if (!m[3] && /^(Wer ist schuld\?|Du bist Klara|Er oder der Tod!)$/.test(norm(m[1]))) continue;
    zahl++;
    const beleg = m[3] || '';
    const quelle = /^(Widmung|Vorwort)/.test(beleg) ? vorwort : drama;
    const pos = quelle.plain.indexOf(z);
    if (pos < 0) { fehler++; console.log('FEHLT ', ort); continue; }
    if (!beleg) { console.log('ok    ' + ort + ' (ohne Beleg, Text gefunden)'); continue; }
    const ist = quelle.seite(pos), soll = +beleg.match(/S\. (\d+)/)[1];
    const ok = ist === soll; if (!ok) fehler++;
    console.log(ok ? 'ok   ' : 'SEITE', ort, 'Beleg S.', soll, 'Text S.', ist);
  }
}
console.log(fehler ? fehler + ' Probleme' : 'alle ' + zahl + ' Zitate stimmen');
process.exit(fehler ? 1 : 0);
