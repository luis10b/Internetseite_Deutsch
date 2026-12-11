// Prüft «Du bist Klara»: (1) jedes Zitat wörtlich im Drama, Seite = Marker, (2) alle Pfade der Geschichte, (3) Lesezeit des Hauptwegs.
// Aufruf: node tools/geschichte-pruefen.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const drama = fs.readFileSync(new URL('../../internetseite-deutsch/00_buch/maria-magdalena-drama.md', import.meta.url), 'utf8');
const marks = []; let plain = '';
for (const part of drama.split(/(\*\*\[S\. \d+\]\*\*)/)) {
  const m = part.match(/\[S\. (\d+)\]/);
  if (m) marks.push([plain.length, +m[1]]); else { let t = part.replace(/\*+/g, '').replace(/\s+/g, ' '); if (plain.endsWith(' ')) t = t.trimStart(); plain += t; }
}
const seite = pos => { let s = 0; for (const [p, n] of marks) if (p <= pos) s = n; return s; };
const win = {}; vm.runInNewContext(fs.readFileSync(new URL('../js/geschichte-daten.js', import.meta.url), 'utf8'), { window: win });
const G = win.GESCHICHTE; const K = G.knoten;

/* ---------- 1. Zitate ---------- */
let fehler = 0, zitate = 0;
const pruefe = (ort, o) => {
  zitate++;
  const teile = o.z.split('…').map(t => t.trim()).filter(Boolean);
  const pos = teile.map(t => plain.indexOf(t.replace(/\s+/g, ' ')));
  if (pos.includes(-1)) { fehler++; console.log('FEHLT ', ort, '→', teile[pos.indexOf(-1)].slice(0, 90)); return; }
  const von = seite(pos[0]), bis = seite(pos[pos.length - 1] + teile[teile.length - 1].length);
  const ist = von === bis ? String(von) : von + ' f.';
  if (ist !== o.s) { fehler++; console.log('SEITE ', ort, 'Datei:', o.s, 'Text:', ist, '→', o.z.slice(0, 60)); }
};
const alleStrings = [];
for (const [id, k] of Object.entries(K)) {
  for (const z of (k.fund && k.fund.z) || []) pruefe(id + '/fund', z);
  if (k.brief) pruefe(id + '/brief', k.brief);
  for (const o of k.optionen || []) for (const z of o.beleg.z) pruefe(id + '/' + o.id, z);
  for (const t of k.text || []) alleStrings.push([id, typeof t === 'string' ? t : t.t]);
  for (const o of k.optionen || []) { alleStrings.push([id + '/' + o.id + ' label', o.label]); alleStrings.push([id + '/' + o.id + ' folge', o.folge || '']); }
}
// Hinweis: wörtliche Rede in «…» im Fliesstext, die im Drama vorkommen sollte (≥3 Wörter), prüfen
let warn = 0;
// Auswahl-Texte (label) sind Klaras eigene, erfundene Sätze, keine Zitate: kein Warnen
for (const [ort, t] of alleStrings.filter(([o]) => !o.endsWith(' label'))) for (const m of t.matchAll(/«([^»]+)»/g)) {
  const s = m[1].replace(/[,.!?]+$/, '').trim(); if (s.split(/\s+/).length < 3) continue;
  const teile = s.split('…').map(x => x.trim());
  if (teile.some(x => plain.indexOf(x) === -1)) { warn++; console.log('WARNUNG (nicht wörtlich im Drama, eigene Rede?)', ort, '→', s.slice(0, 80)); }
}

/* ---------- 2. Pfade ---------- */
const nachfolger = id => {
  const k = K[id]; if (!k) return null;
  if (k.optionen) return k.optionen.map(o => [o.ziel, o]);
  if (k.weiter) return [[k.weiter, null]];
  return [];
};
const erreicht = new Set(), ende = new Set(); const pfade = [];
const dfs = (id, weg, flags) => {
  if (!K[id]) { fehler++; console.log('ZIEL FEHLT', weg.join(' > '), '>', id); return; }
  erreicht.add(id);
  const nf = nachfolger(id);
  if (!nf.length) { ende.add(id); pfade.push({ weg: [...weg, id], flags }); if (id !== 'aufloesung') { fehler++; console.log('SACKGASSE', id); } return; }
  for (const [ziel, o] of nf) dfs(ziel, [...weg, id + (o ? ':' + o.id : '')], o && o.flag ? { ...flags, [o.flag]: 1 } : flags);
};
dfs(G.start, [], {});
for (const id of Object.keys(K)) if (!erreicht.has(id)) { fehler++; console.log('NICHT ERREICHBAR', id); }
console.log('\nPfade bis zur Auflösung:', pfade.length);
const enden = Object.entries(K).filter(([, k]) => k.art === 'ende').map(([id]) => id);
for (const e of enden) console.log(' Ende', e, 'erreichbar über', pfade.filter(p => p.weg.some(w => w === e || w.startsWith(e + ':'))).length, 'Pfade');

/* ---------- 3. Wörter ---------- */
const zaehle = s => (s.match(/[\p{L}\p{N}’-]+/gu) || []).length;
const wortePfad = p => {
  let w = 0;
  p.weg.forEach(s => {
    const [id, oid] = s.split(':'); const k = K[id]; if (!k) return;
    for (const t of k.text || []) { if (typeof t === 'string') w += zaehle(t); else if ((t.wenn && p.flags[t.wenn]) || (t.nicht && !p.flags[t.nicht])) w += zaehle(t.t); }
    if (k.fund) { w += zaehle(k.fund.warum); for (const z of k.fund.z) w += zaehle(z.z); }
    if (k.brief) w += zaehle(k.brief.z);
    if (k.briefEigen) w += zaehle(k.briefEigen.join(' '));
    if (k.frage) w += zaehle(k.frage);
    if (k.optionen) for (const o of k.optionen) w += zaehle(o.label) * (o.id === oid ? 1 : 0.5);
    if (oid) { const o = k.optionen.find(x => x.id === oid); w += zaehle(o.folge || '') + zaehle(o.beleg.warum); for (const z of o.beleg.z) w += zaehle(z.z); }
  });
  return Math.round(w);
};
// Hauptweg = überall die Option, die Klara im Drama wählt
const haupt = (() => { let id = G.start, weg = [], flags = {}; while (K[id] && nachfolger(id).length) { const k = K[id]; if (k.optionen) { const o = k.optionen.find(x => x.id === k.stueck); weg.push(id + ':' + o.id); if (o.flag) flags[o.flag] = 1; id = o.ziel; } else { weg.push(id); id = k.weiter; } } weg.push(id); return { weg, flags }; })();
const ohneAufl = { weg: haupt.weg.filter(s => s !== 'aufloesung'), flags: haupt.flags };
const aufl = zaehle(G.aufloesung.stueck) + zaehle(G.aufloesung.these) + zaehle(G.aufloesung.fragen.join(' ')) + 60;
console.log('\nHauptweg:', haupt.weg.join(' → '));
console.log('Wörter Hauptweg bis zum Ende:', wortePfad(ohneAufl), '≈', (wortePfad(ohneAufl) / 200).toFixed(1), 'Min.');
console.log('Wörter mit Auflösung (≈ +' + aufl + '):', wortePfad(ohneAufl) + aufl, '≈', ((wortePfad(ohneAufl) + aufl) / 200).toFixed(1), 'Min.');
const alle = pfade.map(wortePfad); console.log('Kürzester Pfad:', Math.min(...alle), 'Wörter, längster:', Math.max(...alle), 'Wörter');
console.log('Zitate geprüft:', zitate);
console.log(fehler ? '\n' + fehler + ' PROBLEME' : '\nalle Zitate stimmen, alle Pfade führen zum Ziel' + (warn ? ' (' + warn + ' Warnungen oben prüfen)' : ''));
process.exit(fehler ? 1 : 0);
