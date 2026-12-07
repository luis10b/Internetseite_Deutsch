#!/usr/bin/env python3
"""Listet längere Sprechpausen auf, damit Geräusche genau dort eingesetzt werden können.
Aufruf: python3 find_pauses.py aufnahme.wav [min_pause_s=1.5]   (alle Stimmen vorher ausrichten)"""
import subprocess, sys, re
f = sys.argv[1]; mn = float(sys.argv[2]) if len(sys.argv) > 2 else 1.5
r = subprocess.run(["ffmpeg","-hide_banner","-i",f,"-af",f"silencedetect=noise=-38dB:d={mn}","-f","null","-"],capture_output=True,text=True)
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
print(f"{len(st)} Pausen >= {mn} s gefunden in {f}:")
for i, s in enumerate(st, 1):
    e = en[i-1] if i-1 < len(en) else None
    print(f"  {i:2d}. {s:7.1f} s  bis  {e if e is None else round(e,1):>6}  (Mitte {((s+(e or s))/2):.1f} s)")
print("Tipp: Die Nummern der Pausen den [SOUND]-Stellen im Skript der Reihe nach zuordnen.")
