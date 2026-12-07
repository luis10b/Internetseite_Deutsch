#!/usr/bin/env python3
"""Schneidet Versprecher/Pausen heraus. Man gibt an, was BEHALTEN wird.
Aufruf: python3 cut.py roh.wav fertig.wav "0:00-1:12,1:20-3:45,3:52-end"
Zeiten als M:SS oder Sekunden. Zwischen den Stücken wird 60 ms überblendet (kein Klicken)."""
import subprocess, sys
def sec(x):
    if x == "end": return None
    if ":" in x: m, s = x.split(":"); return int(m)*60 + float(s)
    return float(x)
src, dst, spec = sys.argv[1:4]
parts = [p.split("-") for p in spec.split(",")]
fc, labs = [], []
for i, (a, b) in enumerate(parts):
    a, b = sec(a), sec(b)
    t = f"atrim=start={a}" + (f":end={b}" if b is not None else "") + ",asetpts=PTS-STARTPTS"
    fc.append(f"[0:a]{t},afade=t=in:d=0.03,afade=t=out:st=0:d=0.03[x{i}]" if False else f"[0:a]{t}[x{i}]")
    labs.append(f"[x{i}]")
cur = labs[0]
for i in range(1, len(labs)):
    fc.append(f"{cur}{labs[i]}acrossfade=d=0.06:c1=tri:c2=tri[y{i}]"); cur = f"[y{i}]"
subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-i",src,"-filter_complex",";".join(fc),"-map",cur,dst],check=True)
print("->", dst)
