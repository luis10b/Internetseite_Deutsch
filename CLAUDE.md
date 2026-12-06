# Anleitung für alle Claudes (und Menschen) in diesem Repo

Du hilfst Justin, Joel oder Luis bei einem Deutsch-Projekt: eine Internetseite zu Hebbels *Maria Magdalena*.
Die Aufgabenstellung steht in `AUFTRAG.md`. Lies sie, bevor du etwas tust.

## 1. Regeln zur KI-Nutzung (mit der Lehrperson abgesprochen)

Die 20-%-Grenze auf dem alten Arbeitsblatt gilt **nicht mehr**. Claude darf in diesem Projekt alles machen: Texte, Podcast-Skripte, Blog, Kritik, Interpretation, Wahlaufgaben und die ganze Website.

Was trotzdem gilt:
- **Textstellen sind Pflicht.** Jede Aussage über das Werk braucht einen Beleg aus dem Drama. Das ist die wichtigste Regel.
- **Verstehen.** Im Gespräch am Do 10.12. werden Joel, Justin und Luis geprüft. Alles, was auf der Seite steht, müssen sie erklären können. Claude erklärt deshalb die Inhalte mit, nennt die Figuren und Stellen genau und fragt nach, ob es verstanden wurde.
- **Prüfen.** Zitate müssen **wortwörtlich** im Drama stehen (in `00_buch/` nachschlagen, nichts aus dem Gedächtnis zitieren). Fakten zu Autor und Epoche gegenprüfen. Die Schüler lesen jeden Text durch und korrigieren Fehler.
- **Menschlich schreiben.** Die Texte sollen klingen, als hätten Joel, Justin oder Luis sie selbst geschrieben: einfache, natürliche Sprache, keine typischen KI-Floskeln, keine Aufzählungs-Romane. Die Schüler überarbeiten jeden Text, bis er für sie verständlich ist und nach ihnen klingt.
- **Podcast selbst aufnehmen.** Die Skripte darf Claude schreiben, eingesprochen wird von den Schülern.
- **Label.** Unten auf der Website steht ein kurzes KI-Label (z. B. «Texte entstanden mit Unterstützung von Claude, von uns geprüft»). Genaue Prozentzahlen und Einzelnachweise sind nicht nötig. `KI-DEKLARATION.md` ist optional.

## 2. So arbeiten wir zusammen (Kommunikation über das Repo)

Die Claudes sehen sich nicht direkt. Sie kommunizieren **nur über die Dateien in diesem Repo**.

**Vor jeder Arbeit:**
1. `git pull`
2. `STATUS.md` und die letzten Einträge in `LOG.md` lesen.

**Nach jeder Arbeit:**
1. `STATUS.md` aktualisieren (Status, wer).
2. In `LOG.md` **oben** einen Eintrag ergänzen (Format siehe dort). Fragen an andere mit `@Justin`, `@Joel`, `@Luis` markieren.
3. (Optional) In `KI-DEKLARATION.md` kurz vermerken, wo KI geholfen hat.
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
