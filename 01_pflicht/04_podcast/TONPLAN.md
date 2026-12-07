# Tonplan: Geräusche, Atmosphäre, Musik

**Idee:** Man soll das Haus des Tischlermeisters hören, aber nur ganz leise. Geräusche kommen **nur dort, wo sie etwas bedeuten**, und sind immer leiser als die Stimmen. Keine Effekte, keine Filmmusik.

## Was wir brauchen
| Geräusch | Wo (Skript) | Bedeutung | Quelle |
|---|---|---|---|
| Werkstatt-Atmosphäre (leiser Raumton, Wanduhr, ab und zu Hobeln) | Anfang jeder Folge, danach nur ganz leise im Hintergrund | das Haus, die Enge, die Ordnung | echt (siehe unten) oder Platzhalter |
| Jingle (5 Sek., ruhige gezupfte Töne) | Anfang und Ende jeder Folge | Wiedererkennung | echt (Musik) oder Platzhalter |
| Glockenschlag / ferne Glocke | Übergänge, Folge 1, 2, 3, 4, 5 | Kirche, Sonntag, Tod | echt oder Platzhalter |
| Brunnenplätschern | Folge 2 (vor Raum/Zeit), Folge 4 (Brunnen), Folge 5 | der Brunnen als Symbol | echt oder Platzhalter |
| Stoff / Schranktür | Folge 4 (Kleid) | das Hochzeits-/Leichenkleid | nur echt (Platzhalter klingt schlecht) |
| Holzhammer, ein Schlag (Gericht) | Folge 5 | die Verhandlung | echt oder einfach «wooden gavel» suchen |
| Hobeln, Holz | Folgen 1, 3, 4 | Anton, Tischler | echt |

## Ehrlich zum Klang
- **Echte Aufnahmen klingen immer besser** als alles, was wir künstlich erzeugen. Die Platzhalter aus `schnitt/synth_sounds.py` (Raumton, Wanduhr, Glocke, Brunnen, Hobeln, Jingle) sind nur Notlösungen zum Testen. Das Hobeln und das Wasser klingen künstlich, die Glocke und der Raumton gehen.
- **Claude kann aus der Sandbox keine Geräusch-Seiten herunterladen** (die Seiten sind von dort gesperrt). Darum ist der Plan: **Luis (oder wer Zeit hat) lädt 6 bis 8 Dateien herunter**, legt sie in einen Ordner `sounds_real/`, und der Schnitt benutzt diese.

## Wo man gratis und erlaubt findet (Lizenz prüfen und in `QUELLEN.md` eintragen!)
- **freesound.org**, Filter *Licence: Creative Commons 0* (frei, keine Namensnennung nötig). Falls CC-BY: Namensnennung in der Beschreibung der Folge und auf der Website.
- **pixabay.com/sound-effects** und **pixabay.com/music** (Pixabay-Lizenz, YouTube erlaubt).
- **YouTube Audio Library** (im YouTube Studio, für Musik).
- Nicht verwenden: Sounds «von YouTube-Videos kopieren», «BBC Sound Effects» (nur privat), alles ohne Lizenzangabe.

## Suchbegriffe
`workshop hand plane` · `wood planing` · `grandfather clock tick` · `wall clock ticking quiet room` · `church bell distant village` · `well water bucket` · `fountain drip water` · `wardrobe door close` · `cloth rustle` · `room tone` · `acoustic guitar pluck jingle` / `calm marimba logo`

## Wichtig: Wie die Geräusche an die richtige Stelle kommen
Claude kann Audio nicht anhören, sondern nur messen. Darum: Bei jedem [SOUND] im Skript lassen die Sprecher **2 Sekunden Pause**. Mit `schnitt/find_pauses.py` finde ich diese Pausen, zähle sie in Reihenfolge und setze dort die Geräusche ein. Ob es am Ende gut klingt, müsst **ihr** anhören; sagt mir dann «Hobeln leiser», «Glocke früher», «Atmosphäre ganz weg», und ich passe die Einstellungen an.
