# Redesign «Maria Magdalena» (7.12.2026), Plan und Stand

Sicherung: Tag `vor-redesign` (Repo internetseite-deutsch), Kopien in ~/Archiv/Aufraeumen-2026-12-07/*.vor-redesign.
Plan vom Lead allein geschrieben (Token knapp, keine Planungs-Agenten); Bau durch 2 Sonnet-Agenten auf getrennten Dateien.

## Dramaturgie (Reihenfolge bleibt, Inhalte bleiben)
Intro (Bibliothek, unverändert) → Auftakt (Titel, Kerze) → Projekt → **Buch** (Geschichte) → **Saal** (Tribunal) → Blick → Handlung → Figuren → Themen → Titel → Epoche → Hebbel → Schlusswort → Quellen → Fuss.
Gedanke: man blättert sich vom hellen Papier ins Dunkel der Bibliothek (Buch), von dort ins Holz und Kerzenlicht des Saals, und kommt zum Lesen wieder ans Licht. Sektionen liegen wie Seiten übereinander (runde Oberkante, weicher Schatten, leichte Überlappung).

## Design-System (Tokens auf #site, aus js/intro/stil.js)
papier #f1e6cf (hell #f7efdf) · tinte #1d1410 · leder #7a2f22 · holz #6b4126 / dunkel #2a1812 · bernstein #f0a04e (ersetzt Gelb überall; kein Gelb, kein Grün) · messing #a8803c. Siegelrot #c3262b nur im Saal.
Schrift: Bricolage Grotesque (Titel, 600/700), Instrument Sans (Text), DM Mono (Etiketten, Zahlen). Cormorant nur noch kursiv für Hebbel-Zitate. Keine Serifen-Dominanz.
Radien 14 / 22 / 36 px, Karten und Sektionskanten rund; Schatten weich, warm (rgba(42,24,18,.18)), nie schwarz-hart.
Bewegung: ein Easing `cubic-bezier(.22,.61,.36,1)`; Dauern 240 (Hover) / 700 (Einblenden) / 1200 (Titel). Nur transform/opacity (+clip-path einmalig). IntersectionObserver oder CSS `animation-timeline: view()` mit Fallback; kein neuer Scroll-Handler. `will-change` nur kurz. Jede Animation hat eine reduced-motion-Variante (Endzustand sofort).

## Signatur (riskant, begründet): das Lesebändchen
Das Faden-Menü rechts wird zu einem Lesebändchen (bernstein-lederrote Bahn mit Punkten), das beim Scrollen wie ein Buchzeichen mitwächst und den Lesestand zeigt. Es ist das einzige durchgehende Element; alles andere bleibt ruhig.

## Übergangskatalog (Elemente `div.ue.ue-<name>` zwischen den Sektionen, aria-hidden)
1. ue-auftakt: Papier → Regalreihe aus Buchrücken (Leder/Holz), Rücken steigen gestaffelt auf.
2. ue-buch: Papier verläuft in Leder/Dunkel (200–280px Verlauf), Staub im Lichtschacht (≤12 Punkte, nur sichtbar animiert), Lesebändchen-Zipfel hängt in die Geschichte.
3. ue-saal (Buch→Saal, das Schmelzen): hohe Brücke (≈130svh) mit sticky Bühne: festes Saalbild aus CSS (Holztäfelung, Bogenfenster mit Lichtkegel, Bankreihen-Silhouette), blendet beim Scrollen von Buch-Dunkel in Holz/Licht über (opacity + scale 1→1.08 + Lichtkegel), mündet nahtlos in `#tribunal` (Teaser behält Mechanik, bekommt dieselbe Hintergrundfarbe, kein Sprung). Scroll-Position wird nie verschoben.
4. ue-blick: nach dem Saal Holz-Dunkel → Papier mit Kerzenschein-Verlauf.
5. Übrige Sektionen: runde Oberkante + Überlappung (-36px), Wechsel papier/papier-hell, kein Strich.

## Animationen (Inventar)
Auftakt: Titel zeilenweise, Kerze (Flamme flackert, scaleY/opacity). Projekt: Karten steigen gestaffelt, Hover hebt. Handlung: grosse Aktzahl als Seitenzahl, Wendepunkt als Lesebändchen. Figuren: Linien der Konstellation zeichnen sich (stroke-dashoffset), Hobelspäne (Meister Anton), Schleier/Kleid der Mutter als Linienzeichnung, Brunnenringe (Karl/Leonhard-Bezug unnötig, nur Themen «Schuld»). Hand-Motiv: ruhige Linienhand im Schlusswort, ohne Gag. Schlusswort: Kerze, Flamme wird langsam kleiner, sobald der letzte Satz sichtbar ist.
Mobile: einspaltig, Brücken ≤100svh, Staub aus, keine fixen Dauer-Animationen, `100svh`, kein `filter`.

## Dateien/Besitz
Agent A (Basis): index.html (Markup, Übergangs-Divs), css/site.css, js/site.js, css/intro.css (nur .intro-white/:root-Papier).
Agent B (Übergänge, Motive): neue Dateien css/uebergaenge.css, js/uebergaenge.js (Selektoren `#site .ue-*`, `.motiv-*`), nur Teaser/Hintergrund-Overrides für #tribunal dort. Nicht anfassen: geschichte-buch.*, tribunal.js, gerichtssaal.*, *-daten.js.

## Prüfplan
tools/tribunal-pruefen.mjs, tools/geschichte-pruefen.mjs; echte Scrolls bei 1440×900, 1280×720, 1024×768, 375×812; Saal öffnet nur beim Abwärtsscrollen; Menüsprünge; Konsole leer; reduced-motion.

## Stand / Offen (7.12. abends)
Gebaut nach Justins Vorgabe «clean statt viel»: Basis (Papier/Leder/Bernstein, Bricolage, runde Seiten-Sektionen), Auftakt mit Kerze, Lesebändchen, vier Übergänge (Papier-Verlauf, Papier→Leder zum Buch, Saal-Schmelzen mit sticky Saalbild, Saal→Papier). NICHT gebaut (bewusst gestrichen): Regalreihe, Staub, Hobel/Schleier/Wasserringe/Hand, fallende Flamme im Schlusswort.
Geprüft: beide Prüfskripte grün, Konsole leer, kein Quer-Scroll bei 375 px, Saal öffnet nur per echtem Scroll nach unten (offen sichtbar), Farbkanten gemessen. Kritiker-Befunde 1,2,3,5,6 und .wende-Rundung behoben.
Offen: echtes iPhone, Safari <26 (Fallback per .in vorhanden), Saalbild-CSS vs. 3D-Saal (Kritik: evtl. nur Lichtkegel), Fonts Inter/Cinzel evtl. überflüssig, Brücke-Teaser nicht verschränkt.

## Runde 2 (7.12. spät): erledigt / offen
Erledigt: Saal immer 3D (auch schmal), Brücke-Bild entfernt, Auslöser 40 %, ?v= an Assets (Cache war Ursache für «altes Bild»); Auftakt im Kerzenlicht; Kerze statt Bändchen; Bänder rund; Blick vor Saal.
Offen: echtes iPhone/Safari; weitere Animationen (Faden, Linienmotive) bewusst nicht gebaut; Intro-Ladezeit im Vorschau-Browser lang.
