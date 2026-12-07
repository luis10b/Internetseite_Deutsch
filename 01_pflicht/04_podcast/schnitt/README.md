# Schnitt: So wird aus den Aufnahmen die fertige Folge

Alles läuft mit **ffmpeg** (gratis) und Python. Die Skripte sind in diesem Ordner. Die Rohaufnahmen und fertigen Audios kommen **nicht** ins Repo (siehe `.gitignore`).

## Schritte
1. **Ausrichten** (wenn jeder ein eigenes Handy hatte): `python3 align_tracks.py luis.m4a justin.m4a joel.m4a` findet den Klatscher am Anfang und schneidet alle Spuren gleich.
2. **Versprecher entfernen:** Die Zeiten, die man **behält**, angeben: `python3 cut.py roh.wav sauber.wav "0:00-1:12,1:20-3:45,3:52-end"` (die Zeiten sagt, wer die Aufnahme gehört hat).
3. **Pausen für Geräusche finden:** `python3 find_pauses.py sauber.wav 1.5`.
4. **Mischen:** In `config_folge-01.json` eintragen, welche Dateien und welche Geräusche an welcher Sekunde; dann `python3 build_mix.py config_folge-01.json`.
5. **Video für YouTube:** `./make_video.sh cover.png folge-01.mp3 folge-01.mp4` (Standbild plus Ton).

## Was `build_mix.py` pro Stimme macht
| Schritt | Wirkung |
|---|---|
| Hochpass 85 Hz | Trittschall, Tischklopfen, Rumpeln weg |
| Rauschminderung (afftdn) | Raumrauschen und Handy-Rauschen leiser |
| EQ: –2 dB bei 220 Hz, +2.5 dB bei 3.2 kHz | weniger «Kisten-Klang», mehr Verständlichkeit |
| De-Esser | scharfe «S» abschwächen |
| Kompressor | leise und laute Stellen näher zusammen |
| Mischen, Begrenzer | Spitzen abfangen |
| Atmosphäre mit Ducking | Hintergrund wird automatisch leiser, sobald jemand spricht |
| Lautheit –16 LUFS, Spitze max –1.5 dB | gleiche Lautstärke wie Podcasts/YouTube, nicht zu leise |

## Beispiel-Konfiguration
```json
{
  "voices": ["voices/luis.wav", "voices/justin.wav", "voices/joel.wav"],
  "bed": {"file": "sounds_real/raumton.wav", "db": -30},
  "jingle": "sounds_real/jingle.wav", "jingle_db": -14,
  "voice_start": 4.0, "outro_len": 5.0,
  "cues": [
    {"t": 12, "file": "sounds_real/hobeln.wav", "db": -22, "len": 6},
    {"t": 95, "file": "sounds_real/glocke.wav", "db": -20, "len": 6}
  ],
  "out": "out/folge-01"
}
```

## Was getestet ist und was nicht
- **Getestet:** Die Befehle laufen, die Lautheit landet bei –16 LUFS (mit künstlichen Testspuren gemessen), Ausrichten, Schneiden und Pausen-Suche funktionieren.
- **Nicht getestet:** Wie es mit **euren echten Stimmen** klingt. Das hängt vom Raum und vom Handy ab. Nach der ersten Aufnahme schickt ihr mir **30 Sekunden** zum Testen, ich stelle die Rauschminderung und den EQ darauf ein (messen kann ich, hören nicht), und ihr sagt mir, ob es gut klingt.
