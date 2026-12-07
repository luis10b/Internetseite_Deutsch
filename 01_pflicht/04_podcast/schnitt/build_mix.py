#!/usr/bin/env python3
"""Podcast-Schnitt: Stimmen aufbereiten, Atmosphäre + Geräusche mischen, Lautheit auf -16 LUFS.
Aufruf:  python3 build_mix.py config_folge-01.json
Braucht: ffmpeg, ffprobe, Python 3 (nur Standardbibliothek)."""
import json, subprocess, sys, os, re, math

def run(cmd, capture=False):
    r = subprocess.run(cmd, capture_output=capture, text=True)
    if r.returncode != 0:
        print(r.stderr if capture else ""); sys.exit("ffmpeg-Fehler bei: " + " ".join(cmd[:6]) + " ...")
    return r

def dur(path):
    r = run(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",path], True)
    return float(r.stdout.strip())

cfg = json.load(open(sys.argv[1], encoding="utf-8"))
voices = cfg["voices"]; N = len(voices)
vstart = cfg.get("voice_start", 4.0)           # Sekunden Jingle vor der ersten Stimme
outro  = cfg.get("outro_len", 5.0)
vdur   = max(dur(v) for v in voices)
total  = vstart + vdur + outro
out    = cfg["out"]; os.makedirs(os.path.dirname(out) or ".", exist_ok=True)

inputs, fc, idx = [], [], 0
def add(path, loop=False):
    """Fügt eine Eingabedatei hinzu und gibt ihre Nummer im Filtergraph zurück."""
    global idx
    inputs.extend((["-stream_loop","-1"] if loop else []) + ["-i", path]); idx += 1
    return idx - 1
for v in voices: add(v)
bed_i = add(cfg["bed"]["file"], loop=True)
jin_i = add(cfg["jingle"])
cue_ids = [add(c["file"]) for c in cfg.get("cues", [])]

ms = int(vstart*1000)
# 1) Stimmen: Rumpel weg, Rauschen mindern, EQ, Zischlaute, Kompressor
for k in range(N):
    fc.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=mono,"
              f"highpass=f=85,afftdn=nr=10:nf=-45:tn=1,"
              f"equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,"
              f"deesser=i=0.35:f=0.5,"
              f"acompressor=threshold=-21dB:ratio=3:attack=12:release=180:makeup=4,"
              f"adelay={ms}|{ms}[v{k}]")
mixin = "".join(f"[v{k}]" for k in range(N))
fc.append(f"{mixin}amix=inputs={N}:normalize=0:duration=longest,alimiter=limit=0.9,asplit=2[voice][vkey]")
# 2) Atmosphäre: Schleife, leise, wird bei Sprache automatisch leiser (Ducking)
bdb = cfg["bed"].get("db", -30)
fc.append(f"[{bed_i}:a]aformat=sample_rates=48000:channel_layouts=mono,atrim=0:{total:.2f},volume={bdb}dB,"
          f"afade=t=in:d=2,afade=t=out:st={total-3:.2f}:d=3[bed0]")
fc.append("[bed0][vkey]sidechaincompress=threshold=0.02:ratio=6:attack=25:release=500[bed]")
# 3) Geräusche an Zeitmarken (Sekunden in der fertigen Folge)
cue_labels = []
for n, c in enumerate(cfg.get("cues", [])):
    t = int(c["t"]*1000); db = c.get("db", -22); lbl = f"c{n}"
    fade = c.get("fade_out", 0.8); L = min(c.get("len", 8.0), dur(c["file"]))
    fc.append(f"[{cue_ids[n]}:a]aformat=sample_rates=48000:channel_layouts=mono,atrim=0:{L:.2f},"
              f"afade=t=in:d=0.15,afade=t=out:st={max(L-fade,0):.2f}:d={fade},volume={db}dB,adelay={t}|{t}[{lbl}]")
    cue_labels.append(f"[{lbl}]")
# 4) Jingle vorn und hinten
jdb = cfg.get("jingle_db", -14)
fc.append(f"[{jin_i}:a]aformat=sample_rates=48000:channel_layouts=mono,volume={jdb}dB,asplit=2[j1][j2]")
fc.append(f"[j1]atrim=0:{vstart+1:.1f},afade=t=out:st={vstart-0.5:.1f}:d=1.5[jin]")
te = int((vstart+vdur)*1000)
fc.append(f"[j2]atrim=0:{outro+0.5:.1f},afade=t=out:st={outro-1.5:.1f}:d=2,adelay={te}|{te}[jout]")
parts = ["[voice]","[bed]"] + cue_labels + ["[jin]","[jout]"]
fc.append("".join(parts) + f"amix=inputs={len(parts)}:normalize=0:duration=longest,atrim=0:{total:.2f}[mix]")

tmp = out + "_mix.wav"
run(["ffmpeg","-y","-hide_banner","-loglevel","error"] + inputs +
    ["-filter_complex",";".join(fc),"-map","[mix]","-ar","48000","-c:a","pcm_s16le",tmp])

# 5) Lautheit auf YouTube-/Podcast-Norm (-16 LUFS, Spitze max -1.5 dB), zweistufig
r = run(["ffmpeg","-hide_banner","-i",tmp,"-af","loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json","-f","null","-"], True)
m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S).group(0))
ln = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
      f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
run(["ffmpeg","-y","-hide_banner","-loglevel","error","-i",tmp,"-af",ln,"-ar","48000","-c:a","pcm_s16le",out+".wav"])
run(["ffmpeg","-y","-hide_banner","-loglevel","error","-i",out+".wav","-c:a","libmp3lame","-b:a","192k",out+".mp3"])
os.remove(tmp)
print(f"Fertig: {out}.wav / {out}.mp3  ({total/60:.1f} Min., vorher {float(m['input_i']):.1f} LUFS -> -16 LUFS)")
