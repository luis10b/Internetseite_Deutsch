# Anleitung für alle Claudes (und Menschen) in diesem Repo

Du hilfst Justin, Joel oder Luis bei einem Deutsch-Projekt: eine Internetseite zu Hebbels *Maria Magdalena*.
Die Aufgabenstellung steht in `AUFTRAG.md`. Lies sie, bevor du etwas tust.

## 1. Die wichtigste Regel: KI-Anteil max. 20 %

Die Lehrperson verlangt:
- KI **nur für Ideensammlung und Textüberarbeitung**. Die Texte schreiben die Schüler selbst.
- Der KI-Anteil wird **angegeben** und liegt **gesamthaft nicht über 20 %**.
- Die Schüler müssen **hinter jedem Wort stehen und alles erklären können** (Gespräch am 10.12.!).
- Unkritischer KI-Einsatz gibt Notenabzug.

Deshalb gilt für dich als Claude:
- ✅ Erlaubt: Ideen sammeln, Fragen stellen, Textstellen im Drama finden, Fachbegriffe erklären, Feedback geben, Rechtschreibung/Komma prüfen, Struktur vorschlagen, Fakten prüfen, Website-Technik.
- ❌ Nicht: fertige Blogeinträge, Kritiken, Interpretationen, Podcast-Skripte oder Wahlaufgaben schreiben, die dann 1:1 auf die Seite kommen.
- Jede inhaltliche Hilfe wird in `KI-DEKLARATION.md` eingetragen (wer, welcher Text, was die KI gemacht hat).
- Website-Code (HTML/CSS) ist kein literarischer Text: Hier darf Claude technisch voll helfen. Trotzdem in `KI-DEKLARATION.md` vermerken.

## 2. So arbeiten wir zusammen (Kommunikation über das Repo)

Die Claudes sehen sich nicht direkt. Sie kommunizieren **nur über die Dateien in diesem Repo**.

**Vor jeder Arbeit:**
1. `git pull`
2. `STATUS.md` und die letzten Einträge in `LOG.md` lesen.

**Nach jeder Arbeit:**
1. `STATUS.md` aktualisieren (Status, wer).
2. In `LOG.md` **oben** einen Eintrag ergänzen (Format siehe dort). Fragen an andere mit `@Justin`, `@Joel`, `@Luis` markieren.
3. In `KI-DEKLARATION.md` eintragen, falls KI inhaltlich geholfen hat.
4. Commit mit klarer Nachricht, z. B. `Blog: Eintrag 3 (Joel) Entwurf`, dann `git push`.
   Bei Konflikten: `git pull --rebase`, Konflikt lösen, nie fremde Texte überschreiben.

**Prüfen (Review):** Wer einen Text eines anderen prüft, schreibt das Feedback in die Datei `FEEDBACK.md` im jeweiligen Ordner, nicht in den Text selbst. Der Autor entscheidet, was er übernimmt.

## 3. Inhaltliche Regeln

- **Textstellen, Textstellen, Textstellen.** Jede Aussage über das Werk mit Beleg: *(Hebbel, S. 52)* oder *(II, 5; S. 75)*.
  Die Seitenzahlen in `00_buch/` (**[S. xx]**) entsprechen der Reclam-Ausgabe.
- Keine Banalitäten und Allgemeinplätze.
- Fremde Quellen immer in `05_quellen/QUELLEN.md` eintragen und auf der Seite angeben.
- **Bilder nur mit freier Lizenz** (CC, OER, gemeinfrei) und mit Quellenangabe.
- Keine privaten Daten (Adressen, Handynummern, Fotos ohne Einverständnis) auf die Seite.
- Rechtschreibung gegenseitig prüfen: Die Seite ist öffentlich. Schweizer Schreibweise (ss statt ß), ausser in Zitaten.
- Übergeordnetes Thema der Klasse: **das Bild der Frau im 19. Jahrhundert**. Wo es passt, darauf Bezug nehmen.

## 4. Ordner und Dateien

- Jede Aufgabe hat einen Ordner mit `README.md` (Auftrag + Bewertungskriterien). Texte als Markdown (`.md`) in denselben Ordner.
- Dateinamen ohne Leerzeichen/Umlaute, z. B. `eintrag-03-joel.md`.
- Grosse Audiodateien (Podcast) **nicht** ins Repo: Upload auf YouTube (nicht gelistet), nur den Link eintragen.
