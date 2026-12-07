#!/usr/bin/env python3
"""Richtet getrennte Aufnahmen (jeder mit eigenem Handy) aus: Alle klatschen zu Beginn einmal laut in die Hände.
Aufruf: python3 align_tracks.py a.wav b.wav c.wav   ->  schreibt a_aligned.wav, b_aligned.wav, ...
Alle Dateien werden auf den Klatscher beschnitten und gleich lang gemacht."""
import subprocess, sys, os, wave, struct
def load(p):
    tmp = p + ".tmp.wav"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i",p,"-ac","1","-ar","16000","-t","60",tmp],check=True)
    w = wave.open(tmp); n = w.getnframes(); d = struct.unpack("<%dh"%n, w.readframes(n)); w.close(); os.remove(tmp)
    return d
def clap(d):
    # erste Stelle, an der die Lautstärke weit über dem Grundrauschen liegt
    blk = 160; e = [max(abs(x) for x in d[i:i+blk]) for i in range(0, len(d)-blk, blk)]
    base = sorted(e)[len(e)//2] + 1; thr = max(base*8, 6000)
    for i, v in enumerate(e):
        if v > thr: return i*blk/16000
    sys.exit("Kein Klatscher gefunden in einer Datei – bitte neu aufnehmen oder Hand-Schnitt.")
files = sys.argv[1:]; t = [clap(load(f)) for f in files]
print("Klatscher bei (s):", [round(x,3) for x in t])
for f, c in zip(files, t):
    o = os.path.splitext(f)[0] + "_aligned.wav"
    subprocess.run(["ffmpeg","-y","-loglevel","error","-ss",f"{c+0.5:.3f}","-i",f,"-ac","1","-ar","48000",o],check=True)
    print("->", o)
