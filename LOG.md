# Log: Änderungen und Nachrichten

Neueste Einträge **oben**. Format:

```
## 2026-12-11 · Justin (mit Claude)
- Pflichtaufgabe 2: Kommunikationsmodell als Abschnitt `#modell` (`04_website/css/modell.css`, `js/modell.js`, `js/modell-daten.js`). Schaubild wie in der Vorlage, ausgefüllt, baut sich beim Scrollen auf; Kästen anklickbar mit Langtext und Textstellen. 8 Zitate geprüft (`tools/modell-pruefen.mjs`). Unter 1000 px Breite als Liste.

## 2026-12-11 22:00 · Claude (Luis) · Blog: neu verteilt und überarbeitet
- Einträge 1 bis 3 gehören Luis, 4 bis 6 Justin, 7 bis 9 Joel (je drei, leicht anderer Stil). Alle mit Luis' eigenen Antworten als Grundlage, kürzer und mit mehr Eigenem. Eintrag 4 hat ein neues Thema (Antons Vergangenheit statt Wortzählung), das Diagramm ist entfernt.
- Alle Zitate wortwörtlich gegen `00_buch/` geprüft. @Justin @Joel: bitte eure drei Einträge lesen und die Meinungen durch eure eigenen ersetzen, sie stammen aus Luis' Antworten. Seitenzahlen mit dem gedruckten Heft abgleichen.

## 2026-12-11 21:00 · Claude (Luis) · Blog-Einträge 1 bis 9 neu geschrieben
- Alle neun Einträge nach dem Buch neu geschrieben und mit dem Humanizer-Regelwerk überarbeitet. Korrigiert: Karl ist in Eintrag 9 nicht «kleiner Bruder» und nicht «kurz vorher verhaftet» (er wurde freigesprochen); Eintrag 2 und 8 ohne erfundene Details (weisses Kleid als «Vorhersage», Klaras Ruhe).
- 31 Zitate wortwörtlich gegen `00_buch/` geprüft (Build ohne Fehler). Das Redeanteile-Diagramm bleibt, der Text nennt nur noch ungefähre Zahlen. @Luis: Einträge lesen und in eigene Worte bringen.

## 2026-12-11 21:30 · Claude (Luis) · Podcast-Skripte alle fünf Folgen neu geschrieben
- Alle fünf Skripte nach dem Buch neu geschrieben und mit dem Humanizer-Regelwerk überarbeitet (keine Floskeln, keine Gedankenstriche ausser in Zitaten, kein Vergleich mit Gruppenchat).
- Fehler aus der alten Fassung korrigiert: Die goldene Kette ist nur eine Frage von Klara (S. 37), im Text trägt sie niemand um den Hals. Karl wird zwischen Akt 1 und 2 verhaftet, ist in Akt 2 im Gefängnis, wird freigesprochen und kommt in Akt 3 nach Hause. Lessing, Schiller und Emilia Galotti stehen nicht im Vorwort und sind jetzt als unser Vergleich markiert.
- 96 Zitate wortwörtlich gegen `00_buch/` geprüft (Build ohne Fehler). Word-Dateien neu erzeugt. Offen: `SEITEN-PRUEFEN.md` mit der gedruckten Reclam-Ausgabe abgleichen. @Joel @Justin: bitte die Folgen einmal laut lesen.

## 2026-12-11 (abends) · Justin (mit Claude)
- «Du bist Klara»: Buch öffnet sich beim Hereinscrollen (Deckel klappt auf, Bühne bleibt stehen, «Buch gleich öffnen» überspringt; reduzierte Bewegung = ohne Auftritt). Seiten wie ein liniertes Heft mit Handschrift (Playwrite DE Grund, lokal in `assets/fonts/`), Text liegt auf den Linien.
- Geschichte durch den Humanizer (Szenen, Entscheidungen, Enden; Zitate unverändert, `node tools/geschichte-pruefen.mjs` grün). Die Hilfe-Box «Die Dargebotene Hand 143» und der Hinweis auf der Titelseite sind entfernt.
- Kritik-Durchgang: Logikbrüche behoben (Hochzeitskleid der Mutter nicht mehr im Ende «Ehe», Vater-Ende ohne doppeltes Geständnis, Friedrich gesteht Klara alles, Tempus-/Grammatikfehler).
- Übergang unten in den Kommentar: Farbe läuft aus, keine Kante mehr.

## 2026-12-11 · Justin (mit Claude)
- Figuren-Netz, dritter Schritt: Die Maus ist jetzt sichtbar eine Kerze (kleine Flamme statt Zeiger, weich auslaufendes warmes Licht). Das Netz bewegt sich wieder mit der Maus (vorne mehr als hinten) und atmet leicht, die Fäden gehen mit. Beim Auftritt glimmt zuerst ein Funke auf Klara, Figuren treten weich ins Licht.
- Figuren-Netz, zweiter Schritt: Scroll-Auftritt. Beim Hereinscrollen bleibt die Bühne stehen, die Kerze wird bei Klara entzündet und die Feder schreibt die zwölf Beziehungen in der Reihenfolge der Handlung (oben links: Erster/Zweiter/Dritter Akt). Danach ist das Netz frei (Maus, Tab, Klick). «Überspringen» unten rechts. Einmal geschrieben bleibt es geschrieben; Handy und reduzierte Bewegung ohne Auftritt.
- Figuren-Netz neu: «Ein Blatt Papier bei Nacht». Die Maus ist die Kerze (Lichtkreis, ausserhalb ist es dunkel, die Namen bleiben ahnbar). Die Beziehungen sind Tintenfäden; auf jedem Faden steht ein Wort in Schreibschrift (z. B. «Schwur», «Duell»), beim Darüberfahren zeigt ein Hinweis das Zitat mit Seite. Hover oder Tab auf eine Figur hebt die Kerze und schreibt ihre Fäden frisch. Die Porträts sind jetzt koloriert (gedämpfte Farben, kein Grün, kein Rot). Kein 3D mehr, die Figuren stehen fest.
- Daten: jede Beziehung hat jetzt Wort, Akt, Reihenfolge in der Handlung und ein Zitat; `node 04_website/tools/figuren-pruefen.mjs` prüft 238 Zitate, alles stimmt.
- Handy: unverändert die Liste, mit farbigen Porträts.

## 2026-12-10 11:20 · Claude (Luis)
- Podcast: alle fünf Skripte gesprochener formuliert (keine Doppelpunkte in den Sprechtexten), Zitate wortwörtlich gegen `00_buch/` geprüft, Seitenliste `SEITEN-PRUEFEN.md` aktualisiert. Nur diese Dateien, Justins Website ist unverändert.
- Aufnahme: eingesprochen wird von Luis, Joel und Justin selbst.
- Die fünf Skripte gibt es auch als Word-Dateien in `01_pflicht/04_podcast/word/` (gleicher Inhalt wie die `.md`-Dateien).

## 2026-12-08 (Nacht) · Justin (mit Claude)
- Figuren: Porträts stark ausgebaut. Pro Figur (alle 8, auch Adam und Wolfram) sieben Reiter: Steckbrief (8 Punkte), Akte (Vorgeschichte, Rolle in Akt I bis III, Wandel, Schicksal), Beziehungen (zu jeder anderen Figur + Sicht der anderen), Innenleben (Motive, Ehrbegriff, Wünsche, Ängste), Schuld, Themen (Deutung, Ehre, Moral, Schuld, Enge), Stellen (6 bis 8 Zitate mit Seite). Texte je rund 2400 Wörter in `js/figuren-text-<id>.js`, geschrieben aus dem Buchtext; was nicht im Text steht, ist als «im Text nicht angegeben» oder «Deutung:» gekennzeichnet. `tools/figuren-pruefen.mjs` prüft jetzt 226 Zitate und den Aufbau jeder Datei.
- Offen: Fliesstext-Kurzzitate (z. B. in Steckbriefen) werden nicht automatisch geprüft, nur die Zitat-Felder; Justin/Luis bitte stichprobenartig lesen.

## 2026-12-08 (nachts, Runde 3) · Justin (mit Claude)
- Tinder-Flamme neu gezeichnet (Spitze nach links, Innenaussparung, Verlauf), im Startbild, in der Kopfzeile und in den Tabs.
- Bildfläche der Karten fest: Porträt hat eigene Fläche, Text liegt auf dunklem Verlauf darunter; im geöffneten Profil Porträt komplett sichtbar.
- Ruckeln: Handy-Ebene mit will-change, Schatten-Filter vom Porträt entfernt; Scroll- und Swipe-Messung bei 1440: Median 16,7 ms, keine Frames über 25 ms.

## 2026-12-08 (nachts, Runde 2) · Justin (mit Claude)
- «Tinder-Profile» steht jetzt direkt nach «Themen» und vor «Warum Maria Magdalena» (Menü 09, danach 10–14). Der beige Verlauf fliesst oben und unten weich in die Papierabschnitte, keine Bänder nötig.
- Die App heisst «Tinder»: Startbild mit eigener Flammen-Zeichnung, Swipe-Oberfläche mit Tabs unten, Knöpfe Nein / Super-Like (Taste S) / Ja, Match-Bildschirm im Flammen-Verlauf. App-Fläche mit runden Karten, Chips und Knöpfen in serifenloser App-Schrift; die Seite drumherum bleibt bei minimalen Radien.
- Profile übersichtlicher: Bio in kurzen Absätzen, Abschnitte «Über mich», «Sucht», «Prompts», «Rote Flaggen», «Interessen», Zitat, Deutung, jeweils mit Überschrift, Chips und Luft.
- Zitate geprüft (30, alle stimmen). Offen: Safari, Touchpad, echtes Gerät.

## 2026-12-08 (nachts) · Justin (mit Claude)
- Neuer Abschnitt ganz unten «Dating-Profile» (`#profile`, Menü «13 Dating-Profile», vor den Quellen): scroll-gesteuerter Walkthrough nach dem Muster des Saals. Ein Handy fährt in die Mitte, Sperrbild, App «Gefunden?» (eigenes Zeichen, kein Markenzeichen), dann sieben Karten (Leonhard, Friedrich, Karl, Wolfram, Adam, Anton, Klara). Wischen per Maus, Pfeiltasten oder Knöpfe Nein/Ja, Hinweis-Geste einmal; Karte antippen oder hochziehen öffnet das ausführliche Profil (Bio, Sucht, Prompts, Rote Flaggen, Interessen, Zitat, Deutung). Match-Moment nur bei Leonhard, Friedrich und Klara, ironisch kommentiert. Knöpfe «Überspringen» (erst zum bereiten Handy, dann aus dem Abschnitt) und «Zurück zum Anfang».
- Neu: `css/profile.css`, `js/profile.js`, `js/profile-daten.js`, `tools/profile-pruefen.mjs` (30 Zitate wörtlich gegen das Drama geprüft, Seiten stimmen). Hintergrund Papierbeige, oben und unten weich in die Seite verlaufen. Handy und reduzierte Bewegung: kein Scrub, das Handy steht fertig da.
- Profile sind frei erfunden und zugespitzt; Zitate stehen wörtlich mit Seite, alles andere ist als Deutung gekennzeichnet.
- Offen: Safari, Touchpad und echtes Gerät nicht geprüft.

## 2026-12-08 (spät) · Justin (mit Claude)
- Auftakt: die kleine Kerze oben links ist entfernt (SVG und ihr CSS). Sonst unverändert, die Naht zum Intro bleibt ohne Linie. Die Lesekerze rechts bleibt.

## 2026-12-08 (abends) · Justin (mit Claude)
- Figuren: Klick öffnet jetzt ein Vollbild-Porträt. Der Kreis wächst aus dem Medaillon, das Gesicht fährt gross nach links, rechts liegt die Akte mit sechs Reitern (Zitat, Selbstbild, Sicht der anderen, Stand und Rolle, Konflikt und Schuld, Entwicklung). Pfeiltasten wechseln die Reiter, Esc schliesst, Beziehungs-Chips wechseln zur anderen Person. Neu: `js/figuren-portraet.js`, `css/figuren-portraet.css`. Zitate weiter von `tools/figuren-pruefen.mjs` geprüft.

## 2026-12-08 (später) · Justin (mit Claude)
- Figuren-Abschnitt randlos: dunkles Leder in voller Breite, oben und unten mit je einem eigenen Übergangsband (`ue-fig-vor`, `ue-fig-nach`) wie die anderen Abschnitte; Netz ohne Kasten. Prüfung bei 1440 und 1280, keine Lücken, kein Seitenüberlauf.

## 2026-12-08 · Justin (mit Claude)
- Website: Abschnitt «Figuren» neu als Netz (Obsidian-Stil, dreht sich mit der Maus) mit 8 gezeichneten Porträts (Klara, Anton, Mutter, Karl, Leonhard, Sekretär Friedrich, Wolfram, Adam). Klick fliegt in die Figur und öffnet ein Blatt mit fünf Sichten (Selbstbild, Sicht der anderen, Stand, Konflikt, Entwicklung). 40 Zitate automatisch wörtlich gegen `00_buch/` geprüft (`04_website/tools/figuren-pruefen.mjs`). Handy: einfache Liste. Gerichtssaal, Menü, Buch, Intro unverändert.
- Nicht geprüft: Safari, Touchpad, echtes Handy.

## JJJJ-MM-TT HH:MM · Name (mit/ohne Claude)
- Was gemacht / geändert
- Offene Fragen: @Name …
```

---




## 2026-12-11 · Justin (mit Claude)
- «Unsere Blogs» steht jetzt direkt unter dem Kommunikationsmodell (vor «Du bist Klara»); Menü, Faden und Nummern angepasst.

## 2026-12-11 · Justin (mit Claude)
- Blog-Abschnitt heisst jetzt «Unsere Blogs». Der Abschnitt «Kritik» soll fast ans Ende vor «Quellen»; er ist noch nicht im Repo, beim Einbau dort platzieren.

## 2026-12-11 · Justin (mit Claude)
- Pflichtaufgabe 5: Blog als Abschnitt `#blog` «Lesetagebuch» (nach Interpretation): 9 Karten als scroll-gesteuertes Karussell (`04_website/css/blog.css`, `js/blog.js`, `js/blog-daten.js`), Pfeile, Punkte, Drag, Lesezeichenband; unter 1000 px Liste. Menü und Faden ergänzt, Karte in «Unsere Arbeiten» auf «fertig».
- Texte gegen den Buchtext geprüft (`node 04_website/tools/blog-pruefen.mjs`: 34 Zitate, alle wörtlich und mit richtiger Seite). Korrigiert: E3 (Apotheker-Konkurs: Leonhard rechtfertigt sich, fragt nicht von sich aus), E4 (tausend Taler: Gebhard, Anton erzählt es Leonhard), E7 («Darüber kann kein Mann weg» wird von «Ärmste!» gefolgt, also nicht Ablehnung), E1 (Reihenfolge Widmung/Vorwort), kleine Unschärfen in E5, E8, E9. Namen der Verfasser nicht mehr angezeigt.
- Rohtext: `01_pflicht/05_blog/blog-final.md` (massgeblich).

## 2026-12-11 · Claude (Luis)
- Podcast-Skripte Folge 1–5 überarbeitet: Gruppenchat-Vergleich und die Sätze «Am Ende könnt ihr …» entfernt, Quizfragen am Ende weg, Sprache durchgehend gesprochener und einfacher. Fakten und Zitate unverändert (Build prüft alle Zitate wörtlich). Word-Dateien neu erzeugt. @Luis liest sie noch einmal durch und passt an, was nicht nach ihm klingt.

## 2026-12-08 03:00 · Justin (mit Claude)
- Naht Intro → Auftakt: die Linie war die Oberkante des Kerzenlicht-Glühens im Titelblatt (Maske stand an der Blattkante noch bei 66 %); Maske blendet jetzt bis zur Blattkante ganz aus, Kante weg.
- Lesezeichen-Menü: dunkelbrauner Rand, gestrichelte Steppkante innen, kräftigerer Schatten; auf hellem und dunklem Grund geprüft, kein Gelb.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-08 02:00 · Justin (mit Claude)
- Übergang Intro → Auftakt wieder wie vorher (Überlappung 100vh, Papier-Fläche, Überspringen ans Bühnenende). Titel «Maria» / «Magdalena» auf zwei Zeilen, deutlich grösser.
- Menü neu: Lesezeichen aus Stoffband mit Nähten in Braun, fährt beim Öffnen von oben herunter (leichtes Nachschwingen), danach klappt ein Papierblatt mit den Abschnitten auf; ohne Gelb. Esc, Fokus, Tab-Verlassen, reduced-motion.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-08 01:10 · Justin (mit Claude)
- Auftakt: schiebt sich schon ins weiss werdende Intro (keine leere Zwischenfläche), Titel «Maria Magdalena» in einer Zeile, darunter Friedrich Hebbel, «Projekt von Justin, Luis und Joel», Untertitel; Inhaltsverzeichnis entfernt. «Intro überspringen» landet direkt auf dem Titelblatt.
- Neues Menü als Lesezeichen-Band oben rechts (Braun/Gold, springt zu allen Abschnitten, Esc/Aussenklick schliesst, im Saal ausgeblendet). Kommentar unter dem Saal im Farbton des Saals.
- Unsere Arbeiten: Pflichtteil, Podcast und Blog (Platzhalter «folgt», Ids `pj-podcast`/`pj-blog`), Wahlaufgaben W1–W4.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-08 00:20 · Justin (mit Claude)
- Redesign Runde 3, Prüfung und Feinschliff: Eckenrundung in Buch und Saal-Overlay per computed border-radius geprüft (nichts über 8 px, `.gb-rund` von Kreis auf 4 px), alle Übergänge Intro bis Fuss angesehen, Dateiversion ?v=20261207k. Prüfskripte grün.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-07 23:59 · Justin (mit Claude)
- Redesign Runde 3: Saal als scrollgesteuerter Gang (Tür, Mittelgang, Bogen über die Bank, Richterstuhl), rastet am Ende ein, «Saal verlassen» scrollt sauber weiter; Auftakt als Titelblatt, das Intro blendet in Papier (kein Weiss), Seite gleitet über die Bühne; Farben in Braun und Gold (kein Rot), kleine Radien, flache Abschnitte mit langen Verläufen als Übergänge.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-07 23:30 · Justin (mit Claude)
- Redesign Runde 2: Gerichtssaal öffnet jetzt auch im schmalen Fenster/Handy als 3D-Saal (vorher nur ab 700 px, sonst altes Hintergrundbild); CSS-Saalbild-Brücke entfernt, Auslöser schon ab 40 % des Teasers; Dateien in index.html mit Versionsnummer (?v=), damit Browser nie alte Stile laden.
- Auftakt nach dem Intro: warmes Licht statt Weiss, Titel entsteht aus dem Kerzenlicht. Lesebändchen ersetzt durch Kerze (brennt beim Scrollen ab, Haltepunkte = Abschnitte). Alle Übergänge als lange, runde Verläufe. «Auf einen Blick» steht jetzt zwischen Geschichte und Saal.
- Offen: echtes iPhone/Safari prüfen.

## 2026-12-07 23:30 · Justin (mit Claude)
- **Webseite im Redesign** (04_website): warmes Papier, Leder und Bernstein statt Weiss/Gelb, Bricolage/Instrument Sans, runde «Seiten»-Sektionen, Lesebändchen rechts, neuer Auftakt mit Kerze, vier fliessende Übergänge (Papier → Buch, Buch → Saal mit Saalbild, Saal → Papier). Inhalte, Buch und Saal unverändert. Plan und Stand: `04_website/REDESIGN-PLAN.md`.
- Rückweg: Git-Tag `vor-redesign` (Stand vor dem Redesign). Prüfskripte beider Seiten grün.

## 2026-12-07 22:00 · Luis (mit Claude)
- Ganzes Buch inkl. Vorwort, Widmung, Personen und Editorischer Notiz gelesen und alle fünf Skripte Behauptung für Behauptung gegen das Buch geprüft. Gefundene Fehler korrigiert, u. a.: Leonhard ist in Akt 1 schon Kassierer; sein Absagebrief kommt noch in Akt 1; Akt 2 und 3 spielen am selben Tag; Reihenfolge Klara/Sekretär in II,5; «Wendepunkt» und «Zeitraffung» durch «erregendes Moment» und «Zeitsprung» ersetzt; Epochen-Satz in Folge 1 korrigiert; Seitenzahl bei «mit Notwendigkeit» (Vorwort S. 26, nicht S. 21).
- **Alle Seitenzahlen sind jetzt fett markiert** und stehen in `01_pflicht/04_podcast/SEITEN-PRUEFEN.md` (95 Zitate zum Abhaken). Sie stammen aus dem Reclam-E-Book mit der Seitenzählung der gedruckten Ausgabe (UB 3173). @Luis: bitte mit dem Papier-Heft vergleichen.
- Skripte mit kostenloser Computerstimme (Piper, «Thorsten») gesprochen, nur zur Längenmessung: 6.2 bis 7.0 Min reine Sprechzeit je Folge. Keine Audiodateien im Repo.
- Zwei KI-Lehrer haben die Skripte nach dem Raster bewertet (Schätzung Podcast-Teil 10.5 und 11.5 von 15): `feedback-ki-lehrer-a.md` und `-b.md`. Neu eingebaut: Deutung des letzten Satzes, Titel «Maria Magdalena» (Pharisäer, noch zu belegen), «Emilia Galotti», Verteidigung im Prozess, Beispiel Frauenstimmrecht 1971.
- Noch offen aus dem Feedback: Referat-Blöcke kürzen, Nachfrager lebendiger machen, Aktualität mit eigenem Beispiel, Sprache (Fachbegriffe), Mauerschau und Dramenform. @Joel @Justin: lest die Feedback-Dateien.
- OneNote-Seiten 1 und 2 nennen noch die 20-%-KI-Grenze. Die Lockerung ist laut CLAUDE.md abgesprochen, bitte schriftlich bestätigen lassen. @Luis

## 2026-12-07 22:00 · Justin (mit Claude)
- Seite abgeschlossen geprüft: Gerichtssaal (Fall I–III, Neuladen, Verlassen/Wiederbetreten, 4 Breiten, Zufallstest 300 Aktionen) und Buch (4 Enden, Zurückblättern, Neu beginnen, 4 Breiten) laufen, Konsole leer.
- Behoben: Saal öffnete nach Neuladen von selbst (nur noch nach Nutzer-Scrollen); Menüsprung `#tribunal` wirkt jetzt immer; Buchseiten bei 1024 px waren unten abgeschnitten.
- Neu: Abschnitt «Quellen» (Reclam UB 3173, Vorwort, Figuren, Schriften) und KI-Label im Fuss; Tribunal und Quellen im Menü.
- Nicht geprüft: iPhone-Safari, Touchpad, Frame-Zeit im sichtbaren Fenster. Bitte einmal am Handy öffnen, hart neu laden.
- Offen: Satz zu den Intro-Bildern (Buchumschlag) in «Quellen» prüfen. «Unser Kommentar» zu W1/W2 schreibt die Gruppe. W3/W4 nicht gebaut. @Luis @Joel

---

## 2026-12-07 20:30 · Justin (mit Claude)
- Website nach `04_website/` hochgeladen (Intro, Übersicht «Unsere Arbeiten», Geschichte als Buch, Tribunal im 3D-Saal). Ansehen: im Ordner `04_website` `python3 -m http.server 8761`, dann `http://localhost:8761/`.
- **W1 «Du bist Klara»:** interaktive Geschichte als Buch, 4 Enden, Zitate geprüft (`tools/geschichte-pruefen.mjs`).
- **W2 «Wer ist schuld?»:** 3 Gerichtsfälle (Schwur, Kassierer, Hand) mit Musterlösung, Zitate geprüft (`tools/tribunal-pruefen.mjs`).
- **Entwürfe von Claude, müssen von uns geprüft und überarbeitet werden.** Die Deutungen (z. B. Motiv der Hand) im Text nachprüfen. Der Kommentar zu W1 und W2 ist ein Platzhalter und von uns zu schreiben.
- Nicht auf echten Geräten getestet (iPhone-Safari, Touchpad). Bitte einmal am Handy und in Chrome öffnen.
- Offen: Podcast, Blog, Kritik, Kommunikationsmodell, Interpretation, Wahlaufgaben W3/W4, Quellen + KI-Label auf der Seite. @Luis @Joel

---

## 2026-12-08 · Justin (mit Claude)
- Wahlaufgaben komplett: fünf stehen mit Kommentar auf der Seite (Nr. 2 Porträt, 3 Tinder, 4 Tagebuch, 9 «Du bist Klara», 10 «Wer ist schuld?»). Kommentare einheitlich (Aufgabe und Form, Idee und Aufbau, am Stück belegt, Deutung und Fachbegriffe, Grenzen und KI), `04_website/css/kommentar.css`.
- Neu: Klaras Tagebuch (7 Einträge, Sätze gegen den Buchtext geprüft und korrigiert). Übersicht «Unsere Arbeiten»: Wahlbereich nach Auftrag-Nummern, Status fertig.
- Prüfung: `node 04_website/tools/kommentare-pruefen.mjs` (25 Zitate wörtlich, Seiten stimmen).
- Offen: Nr. 9 «Ein anderes Ende» (Karte «folgt»). Seitenzahlen sind aus der Textdatei, Abgleich mit dem gedruckten Heft steht noch aus.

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

## 2026-12-11 · Justin (mit Claude) · Endrunde
- Genau 4 Wahlaufgaben; Klaras Tagebuch und Platzhalter «Ein anderes Ende» entfernt; alle Kommentare eingeklappt (`<details>`, Tastatur bedienbar).
- Neu: Auge unter «Auf einen Blick» (folgt der Maus), Titel-Zeichnung und Randnotiz, Zeitstrahl in «Epoche», Sprechblase im Schlusswort, KI-Tafel «20 %» bei den Quellen, Figuren-Auftritt doppelt so lang, Übergänge um die Tinder-Profile. Handlung und Themen sprachlich überarbeitet (Humanizer), Themen mit Belegen. Disclaimer im Tribunal entfernt.
- Hinweis: Die 20 % KI stehen auf Justins Wunsch laut Arbeitsblatt-Vorgabe auf der Seite; die Absprache vom 6.12. (Grenze entfällt) bleibt gültig, der Text sagt offen, dass Design und Bau deutlich mehr KI enthalten.

## 2026-12-11 (Abend) · Justin (mit Claude)
- Wahlaufgaben heissen überall «Wahlelement 1–4». «Du bist Klara»: neues Leinen-Cover mit Prägung, Deckelschwung mit Schatten und Licht, Rückseite als Vorsatzpapier (kein Aufblitzen), «So geht's» ersetzt durch einen Satz mit «Überspringen», «Neu beginnen» im offenen Buch.
- Porträt-Ansicht: ohne Gelb, kräftigere Schrift, ruhigere Trenner, runder Zurück-Knopf, Texte ohne Gedankenstrich-Einschübe (Zitate wörtlich).

## 2026-12-11 (Abend) · Justin (mit Claude)
- Pflichtaufgabe 3 Interpretation: Thema «Ehre als Gefängnis: Wer ist schuld an Klaras Tod?», Leitthese, 5 Teilthesen mit 17 geprüften Textstellen (Seitenzahlen gegen `00_buch` abgeglichen), Bezüge Zeitgeschichte, Autor, Vergleich, Gegenwart, Gegenposition, Fazit. Abschnitt nach «Handlung», Leitlinie zeichnet sich beim Scrollen. Menü neu nummeriert.
