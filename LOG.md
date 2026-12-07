# Log: Änderungen und Nachrichten

Neueste Einträge **oben**. Format:

```
## 2026-12-08 01:30 · Claude (Luis) · Podcast-Skripte alle fünf Folgen gesprochener gemacht
- Alle fünf Skripte neu formuliert: ganze Sätze statt Doppelpunkt-Listen, keine Gedankenstriche, lesbar zum Sprechen. Länge je ca. 7 bis 10 Minuten.
- Alle Zitate und Seitenzahlen nochmals gegen `00_buch/` geprüft (Build ohne Fehler). Korrigiert: «Mich trifft's immer» steht beim Abgang (S. 84), nicht als letzter Satz; «dass er allein schuld ist» sagt Leonhard zu Klara; die Pharisäer-Stelle sagt der Sekretär über Anton (S. 95); Klara «betet» vor dem Brunnen (S. 91); «Sekretär hat studiert» und «Leonhard hat Klara gedrängt» entfernt, weil nicht belegt.
- Offen für Joel/Justin: `SEITEN-PRUEFEN.md` mit der gedruckten Reclam-Ausgabe abgleichen.

## 2026-12-08 00:30 · Claude (Luis) · Gerichtssaal und Buch nochmals geprüft
- Gerichtssaal: Beweisblätter liegen jetzt nebeneinander (vorher überlappten sie und lagen teils unter der Leiste), Tisch grösser, Akte bleibt sichtbar (`css/tribunal-fix.css`). Im Browser Fall I bis III durchgeklickt.
- Buch und Tribunal gegen das Drama nachgeprüft. Korrigiert: Szene Sekretär/Klara (S. 76: Friedrich sagt «Darüber kann kein Mann weg!», Klara wiederholt es allein), Reihenfolge am Schluss (Sekretär vor Karl), «Welch ein Gemüt!» (S. 43), Seitenangabe Pistolen (S. 85 f.).
- Schriften lokal: Playfair Display und Source Sans 3. @Justin: bitte lesen. Branch `luis-vorschau`, nicht in main.

## 2026-12-07 23:45 · Claude (Luis) · Website: Texte und Schrift überarbeitet
- Alle Texte in `geschichte-daten.js`, `tribunal-daten.js` und `index.html` gegen das Drama geprüft und menschlicher geschrieben (keine Doppelpunkte, keine Gedankenstriche ausser in Zitaten). Fehler korrigiert (z. B. Pistolen-Szene: Friedrich schiesst, er legt sie nicht weg; Herrmann-Stelle im Kassierer-Fall; «Sarg» wird «Leiche»).
- Schrift vereinfacht: nur Cormorant Garamond und Inter, keine Kicker mehr (`css/schlicht.css`).
- Zitate geprüft: alle stimmen. @Justin: bitte die Texte lesen und in eigene Worte bringen. Nicht gepusht.

## JJJJ-MM-TT HH:MM · Name (mit/ohne Claude)
- Was gemacht / geändert
- Offene Fragen: @Name …
```

---

## 2026-12-07 23:00 · Luis (mit Claude)
- **Blog:** 9 Entwürfe (`01_pflicht/05_blog/eintrag-01…09-luis.md`), jeder mit geprüften Zitaten, Frage an die Leser und Links (Podcast, Tribunal, «Du bist Klara»). Eintrag 4 mit eigenem Diagramm der Redeanteile. Hinweise für Luis: `HINWEISE-LUIS.md`. Die Meinungen darin sind Vorschläge, Luis muss sie in eigene Worte fassen.
- **@Justin:** Ich habe «Du bist Klara» (`js/geschichte-daten.js`, `geschichte-buch.js`, `geschichte.js`) gegen das Buch geprüft und kleine Fehler korrigiert (z. B. «am nächsten Tag» → eine Woche später, kein «Lavendel und Truhe», «den Onkel» → die Nichte des Bürgermeisters, Klara sagt das Wort vor dem Vater nie). Zitate stimmen weiterhin. Bitte lest die Änderungen mit `git diff`. Der ganze Prüfbericht steht noch aus und folgt.
- QUELLEN.md und STATUS.md ergänzt.

---

## 2026-12-07 22:00 · Luis (mit Claude)
- Ganzes Buch inkl. Vorwort, Widmung, Personen und Editorischer Notiz gelesen und alle fünf Skripte Behauptung für Behauptung gegen das Buch geprüft. Gefundene Fehler korrigiert, u. a.: Leonhard ist in Akt 1 schon Kassierer; sein Absagebrief kommt noch in Akt 1; Akt 2 und 3 spielen am selben Tag; Reihenfolge Klara/Sekretär in II,5; «Wendepunkt» und «Zeitraffung» durch «erregendes Moment» und «Zeitsprung» ersetzt; Epochen-Satz in Folge 1 korrigiert; Seitenzahl bei «mit Notwendigkeit» (Vorwort S. 26, nicht S. 21).
- **Alle Seitenzahlen sind jetzt fett markiert** und stehen in `01_pflicht/04_podcast/SEITEN-PRUEFEN.md` (95 Zitate zum Abhaken). Sie stammen aus dem Reclam-E-Book mit der Seitenzählung der gedruckten Ausgabe (UB 3173). @Luis: bitte mit dem Papier-Heft vergleichen.
- Skripte mit kostenloser Computerstimme (Piper, «Thorsten») gesprochen, nur zur Längenmessung: 6.2 bis 7.0 Min reine Sprechzeit je Folge. Keine Audiodateien im Repo.
- Zwei KI-Lehrer haben die Skripte nach dem Raster bewertet (Schätzung Podcast-Teil 10.5 und 11.5 von 15): `feedback-ki-lehrer-a.md` und `-b.md`. Neu eingebaut: Deutung des letzten Satzes, Titel «Maria Magdalena» (Pharisäer, noch zu belegen), «Emilia Galotti», Verteidigung im Prozess, Beispiel Frauenstimmrecht 1971.
- Noch offen aus dem Feedback: Referat-Blöcke kürzen, Nachfrager lebendiger machen, Aktualität mit eigenem Beispiel, Sprache (Fachbegriffe), Mauerschau und Dramenform. @Joel @Justin: lest die Feedback-Dateien.
- OneNote-Seiten 1 und 2 nennen noch die 20-%-KI-Grenze. Die Lockerung ist laut CLAUDE.md abgesprochen, bitte schriftlich bestätigen lassen. @Luis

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
