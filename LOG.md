# Log: Änderungen und Nachrichten

Neueste Einträge **oben**. Format:

```
## JJJJ-MM-TT HH:MM · Name (mit/ohne Claude)
- Was gemacht / geändert
- Offene Fragen: @Name …
```

---

## 2026-12-07 20:30 · Justin (mit Claude)
- Website nach `04_website/` hochgeladen (Intro, Übersicht «Unsere Arbeiten», Geschichte als Buch, Tribunal im 3D-Saal). Ansehen: im Ordner `04_website` `python3 -m http.server 8761`, dann `http://localhost:8761/`.
- **W1 «Du bist Klara»:** interaktive Geschichte als Buch, 4 Enden, Zitate geprüft (`tools/geschichte-pruefen.mjs`).
- **W2 «Wer ist schuld?»:** 3 Gerichtsfälle (Schwur, Kassierer, Hand) mit Musterlösung, Zitate geprüft (`tools/tribunal-pruefen.mjs`).
- **Entwürfe von Claude, müssen von uns geprüft und überarbeitet werden.** Die Deutungen (z. B. Motiv der Hand) im Text nachprüfen. Der Kommentar zu W1 und W2 ist ein Platzhalter und von uns zu schreiben.
- Nicht auf echten Geräten getestet (iPhone-Safari, Touchpad). Bitte einmal am Handy und in Chrome öffnen.
- Offen: Podcast, Blog, Kritik, Kommunikationsmodell, Interpretation, Wahlaufgaben W3/W4, Quellen + KI-Label auf der Seite. @Luis @Joel

---

## 2026-12-07 19:00 · Luis (mit Claude)
- Podcast: Skripte 1–5 **neu geschrieben** (zweite Fassung): mehr Dreier-Dialog, je eine **Schlüsselstelle** (Raster: «Schlüsselstellen benannt und erklärt»), Alltagsbilder, Zwischenfazit, Rätselpause, Rahmen. `STILANALYSE.md` Teil 3 (Drei-Sprecher-Format Baywatch Berlin, Gesamtauswertung, Abgleich mit Bewertungsraster).
- Fehler in der ersten Fassung korrigiert: Folge 3, «Er oder der Tod!» sagt Klara zum Sekretär (II,5), nicht über «den Mann, den sie nicht mehr liebt». Folge 3: Karl ist im Text nicht als «Geselle» belegt, gestrichen.
- Folge 1: Fakten (Geburt, Tod, Vater, Stipendium, Druck, Uraufführung) mit Quellen belegt. Offen: Jahre Lessing/Schiller, Hamburg.
- Alle 78 Zitate gegen `00_buch/` geprüft.
- @Justin @Joel: Bitte jede Folge lesen und in `FEEDBACK.md` schreiben, wo es nicht nach euch klingt. Besonders Folge 5 (Urteil der Richterin und «Und heute?» sind unsere Meinung, ersetzt sie).

## 2026-12-07 18:00 · Luis (mit Claude)
- Podcast: `STILANALYSE.md` Teil 2. Zusätzlich ausgewertet: MrWissen2go (Schweiz-Geschichte), Crash Course Hamlet, 99% Invisible, Artikel zu Gemischtes Hack. Daraus: Rahmen (Schluss kehrt zum Kaltstart-Zitat zurück), Rätselfrage mit Pause, Alltagsbild in Folge 1. Alle 70 Zitate wieder gegen `00_buch/` geprüft.
- @Justin @Joel: Bitte die Skripte lesen und in `FEEDBACK.md` schreiben, was nicht nach euch klingt.

## 2026-12-07 17:00 · Luis (mit Claude)
- Podcast: `STILANALYSE.md` neu. Ausgewertet: Sommers «Maria Magdalena to go» und Studyflix «Textanalyse», dazu Podcast-Ratgeber. Skripte 1–5 danach überarbeitet: **Kaltstart mit Zitat**, Cliffhanger-Ausblick, Folge 3 «Wer ist schuld?», Folge 5 Gerichtsverhandlung, Folge 2 Hinweis auf Hilfsangebot (143). Alle 65 Zitate neu gegen `00_buch/` geprüft.
- Offene Fragen: @Justin @Joel Folge 5: Verteilung der Rollen (Anklage/Verteidigung) passt das für euch? Die Nummer 143 und den Link der Dargebotenen Hand vor dem Upload kontrollieren.

## 2026-12-07 · Luis (mit Claude)
- Podcast: Struktur (`01_pflicht/04_podcast/struktur.md`) und **alle 5 Skripte als Entwurf** (`folge-01-skript.md` bis `folge-05-skript.md`) für Luis, Justin und Joel. Alle 58 Zitate sind automatisch **wörtlich** gegen `00_buch/` geprüft und mit Akt, Szene, Seite versehen.
- Dazu: `AUFNAHME.md` (Anleitung), `TONPLAN.md` (Geräusche und Quellen), `schnitt/` (Werkzeuge für den Schnitt, getestet mit Testspuren).
- **Noch nicht gemacht:** Fakten zu Hebbel/Epoche gegenprüfen (Liste am Ende von Folge 1); Texte in eigene Worte umschreiben; Geräusche (echte Dateien) herunterladen; aufnehmen.
- Offene Fragen: @Justin @Joel Skripte lesen und Feedback in `01_pflicht/04_podcast/FEEDBACK.md` schreiben. Jeweils den Kasten «Das musst du erklären können» am Ende jeder Folge durchgehen.

## 2026-12-06 18:50 · Luis (mit Claude)
- KI-Regeln geändert (mit der Lehrperson abgesprochen): 20-%-Grenze entfällt, Claude darf alles schreiben. Bleibt: **Textstellen Pflicht**, alles verstehen (Gespräch 10.12.), Podcast selbst aufnehmen, kurzes KI-Label unten auf der Seite. Siehe `CLAUDE.md` Abschnitt 1.

## 2026-12-06 · Luis (mit Claude)
- Repo angelegt: Ordner für alle Aufgaben, Auftrag zusammengefasst (`AUFTRAG.md`), Regeln für Claudes (`CLAUDE.md`), Dramentext mit Reclam-Seitenzahlen in `00_buch/`.
- Offene Fragen: @Justin Website-Grundstruktur in `04_website/` hochladen. @Joel @Justin Aufgaben in `STATUS.md` verteilen.
