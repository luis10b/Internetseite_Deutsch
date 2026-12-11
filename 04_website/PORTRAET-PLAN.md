# Porträt aus mehreren Sichten (Abschnitt «Figuren»)

## Konzept
Dunkle Lederfläche mit einem Obsidian-artigen Netz. 8 Figuren sind Knoten (Medaillon mit Radierung/Holzschnitt-Porträt in Braun auf Papier), Linien sind Beziehungen. Die Karte liegt im 3D-Raum (nur gerechnet, kein WebGL): Mausbewegung dreht sie sanft (Feder-Dämpfer), dazu eine ruhige Eigenbewegung. Hover hebt eine Figur und ihre Nachbarn hervor, Linien tragen beim Hover ein Beziehungswort.
Klick: die Kamera fliegt auf die Figur (sie wandert nach links und wächst, die übrigen treten zurück), rechts erscheint ein Blatt «Porträt aus mehreren Sichten». Zurück-Knopf oder Esc fliegt sanft zur Karte zurück.

## Figuren (Reclam, Personenverzeichnis)
Klara (Mitte) · Meister Anton · Mutter (Meister Antons Frau) · Karl · Leonhard · Sekretär (Friedrich) · Wolfram (Kaufmann) · Adam (Gerichtsdiener). Knabe, Magd, zweiter Gerichtsdiener: zu klein für einen Knoten.

## Beziehungen (12 Linien)
Klara–Anton (Schwur) · Klara–Mutter · Klara–Karl · Klara–Leonhard (Verlobung, Kind) · Klara–Sekretär (Jugendliebe) · Anton–Mutter (Ehe) · Anton–Karl · Anton–Adam (alte Rechnung) · Karl–Adam (Verhaftung) · Karl–Wolfram (Verdacht) · Wolfram–Adam (Anzeige) · Leonhard–Sekretär (Duell).

## Sichten im Blatt
Schlüsselzitat (immer oben) · Reiter: Selbstbild · Sicht der anderen (mit Sprung zur anderen Figur) · Stand und Rolle · Konflikt und Schuld · Entwicklung (Akt I–III). Deutungen sind als «Deutung» gekennzeichnet; Zitate tragen `[S. n]`.

## Dateien
- `js/figuren-daten.js` Texte, Zitate, Beziehungen (window.FIGUREN)
- `js/figuren-gesichter.js` SVG-Porträts aus Parametern (ein Stil, 8 Gesichter)
- `js/figuren-netz.js` Netz, Feder-Physik, Zoom, Blatt, Liste für Handy (ein rAF-Loop, läuft nur im Bild)
- `css/figuren-netz.css`
- `tools/figuren-pruefen.mjs` prüft jedes Zitat wörtlich + Seite gegen das Drama
- `index.html`: nur `#figuren` + Einbindung. Alte Grafik und Karten bleiben als Fassung ohne JS.

## Prüfplan
1. `node tools/figuren-pruefen.mjs` grün (alle Zitate wörtlich, Seite stimmt, Figuren/Linien konsistent).
2. Browser 1440×900 und 1280×800: Konsole leer; Maus bewegen (Karte dreht), Hover, Klick, alle Reiter, Sprung zu anderer Figur, Esc, Zurück-Knopf, Tab-Taste/Fokus.
3. Frame-Zeit per rAF-Messung (Karte, Flug). Screenshots nur als Beleg (scale 0.5).
4. reduced-motion und schmale Breite (Liste) geprüft. Nicht prüfbar: Safari, Touchpad, echtes Gerät.
5. Tag `vor-portraet`, Kopie nach `internetseite-deutsch/04_website/`, STATUS/LOG, push.
