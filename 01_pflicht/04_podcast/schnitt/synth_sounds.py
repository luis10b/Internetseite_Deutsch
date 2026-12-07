#!/usr/bin/env python3
"""Erzeugt einfache Platzhalter-Geräusche (WAV, 44.1 kHz mono) in ./sounds_synth/.
Echte Aufnahmen (CC0) klingen besser: siehe ../TONPLAN.md. Diese hier sind Notlösung/Platzhalter."""
import numpy as np, os
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(7)
out="sounds_synth"; os.makedirs(out,exist_ok=True)
def save(name,x,peak=0.8):
    x=x/ (np.max(np.abs(x))+1e-9)*peak
    wavfile.write(f"{out}/{name}.wav",SR,(x*32767).astype(np.int16))
def bp(x,lo,hi,o=2):
    return sosfilt(butter(o,[lo,hi],btype="band",fs=SR,output="sos"),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,btype="low",fs=SR,output="sos"),x)
def pink(n):
    w=rng.standard_normal(n); f=np.fft.rfft(w); k=np.arange(len(f)); k[0]=1
    return np.fft.irfft(f/np.sqrt(k),n)
# 1) Raumton (Loop, 30 s) – leises Rauschen, tief
n=SR*30; rt=lp(pink(n),900); rt=rt/np.max(np.abs(rt))
fade=SR//2; rt[:fade]*=np.linspace(0,1,fade); rt[-fade:]*=np.linspace(1,0,fade)
save("raumton",rt,0.5)
# 2) Wanduhr (tick-tack, 30 s, 1 Tick/Sek.)
n=SR*30; c=np.zeros(n)
for s in range(30):
    for j,(off,amp) in enumerate([(0,1.0),(int(0.5*SR),0.7)]):
        i=s*SR+off; L=int(0.03*SR)
        t=np.arange(L)/SR; env=np.exp(-t*220)
        click=bp(rng.standard_normal(L),1500,4200)*env*amp*(1.0 if j==0 else 0.8)
        c[i:i+L]+=click
save("wanduhr",c,0.6)
# 3) Glocke (Einzelschlag, 6 s) – Teiltöne eines Glockenklangs
t=np.arange(SR*6)/SR; f0=392.0
parts=[(0.5,1.0,2.2),(1,1.0,1.6),(1.2,0.6,1.8),(1.5,0.5,1.5),(2,0.8,1.3),(2.5,0.4,1.1),(3,0.35,0.9),(4.1,0.25,0.7)]
b=sum(a*np.sin(2*np.pi*f0*m*t)*np.exp(-t*d) for m,a,d in parts)
b[:200]*=np.linspace(0,1,200)
save("glocke",b,0.7)
# 3b) ferne Glocke = tiefpassgefiltert + leise
save("glocke_fern",lp(b,1800,3)*0.6,0.35)
# 4) Wasser/Brunnen (12 s): Tropfen + leises Plätschern
n=SR*12; w=bp(pink(n),400,2500)*0.15
for _ in range(34):
    i=rng.integers(0,n-SR//4); L=int(0.12*SR); t=np.arange(L)/SR
    f=rng.uniform(700,1700); fm=f*(1+2.5*t)
    d=np.sin(2*np.pi*np.cumsum(fm)/SR)*np.exp(-t*28)*rng.uniform(0.3,1.0)
    w[i:i+L]+=d
save("brunnen",w,0.6)
# 5) Hobeln (6 s): zwei, drei lange Striche aus gefiltertem Rauschen
n=SR*6; h=np.zeros(n)
for s in (0.4,2.4,4.2):
    L=int(1.1*SR); i=int(s*SR); t=np.arange(L)/SR
    env=np.sin(np.pi*np.clip(t/1.1,0,1))**1.5
    sw=bp(rng.standard_normal(L),1800,6500)*env
    sw+=0.4*bp(rng.standard_normal(L),300,900)*env
    h[i:i+L]+=sw
save("hobeln",h,0.6)
# 6) Jingle (5 s): vier weiche gezupfte Töne (Dur-Pentatonik)
n=SR*5; j=np.zeros(n)
for k,(fr,st) in enumerate([(392,0.0),(494,0.35),(587,0.7),(784,1.05)]):
    L=int(2.8*SR); t=np.arange(L)/SR
    tone=(np.sin(2*np.pi*fr*t)+0.35*np.sin(2*np.pi*2*fr*t)+0.12*np.sin(2*np.pi*3*fr*t))*np.exp(-t*2.2)
    tone[:100]*=np.linspace(0,1,100); i=int(st*SR); m=min(L,n-i); j[i:i+m]+=tone[:m]
save("jingle",j,0.6)
print("fertig:",sorted(os.listdir(out)))
