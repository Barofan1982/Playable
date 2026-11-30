"""Render the original eight-bar holiday theme, its answering phrase and turnaround."""
from pathlib import Path
import subprocess

import numpy as np
from scipy.signal import butter, sosfilt

ROOT = Path(__file__).resolve().parent
RATE = 24000
NOTES = {"C":0,"C#":1,"D":2,"D#":3,"E":4,"F":5,"F#":6,"G":7,"G#":8,"A":9,"A#":10,"B":11}
# Each melody entry is an eighth-note start, length, and pitch. The second half answers the first.
MELODY = [
    [(0,2,"B4"),(2,1,"D5"),(3,1,"E5"),(4,3,"D5")],
    [(0,2,"B4"),(2,2,"G4"),(5,1,"A4"),(6,2,"B4")],
    [(0,2,"C5"),(2,1,"E5"),(3,1,"G5"),(4,2,"E5"),(6,1,"C5")],
    [(0,3,"A4"),(4,1,"F#4"),(5,1,"A4"),(6,2,"D5")],
    [(0,2,"B4"),(2,1,"D5"),(3,1,"E5"),(4,2,"G5"),(6,2,"F#5")],
    [(0,2,"E5"),(2,2,"C5"),(4,3,"G4")],
    [(0,2,"A4"),(2,1,"C5"),(3,1,"E5"),(4,2,"D5"),(6,2,"A4")],
    [(0,4,"G4"),(6,1,"D5"),(7,1,"E5")],
    [(0,3,"G5"),(4,2,"D5"),(6,2,"B4")],
    [(0,2,"D#5"),(2,1,"F#5"),(3,1,"A5"),(4,3,"F#5")],
    [(0,2,"E5"),(2,1,"B4"),(3,1,"D5"),(4,2,"G5"),(6,1,"E5")],
    [(0,3,"C#5"),(4,2,"B4"),(6,2,"A4")],
    [(0,2,"C5"),(2,1,"E5"),(3,1,"G5"),(4,3,"E5")],
    [(0,2,"B4"),(2,2,"G4"),(5,1,"B4"),(6,2,"D5")],
    [(0,2,"C5"),(2,2,"A4"),(4,2,"F#4"),(6,2,"A4")],
    [(0,4,"G4"),(5,1,"D4"),(6,1,"F#4"),(7,1,"A4")],
]
CHORDS = [
    ("G2","D3","B3 D4 G4"),("E2","B2","G3 B3 D4"),("A2","E3","C4 E4 G4"),("D2","A2","F#3 C4 D4"),
    ("G2","D3","B3 D4 G4"),("C3","G2","G3 C4 E4"),("D2","A2","F#3 C4 D4"),("G2","D3","G3 B3 D4"),
    ("G2","D3","B3 D4 G4"),("B2","F#3","A3 D#4 F#4"),("E2","B2","G3 B3 E4"),("A2","E3","G3 C#4 E4"),
    ("C3","G2","G3 C4 E4"),("G2","D3","B3 D4 G4"),("D2","A2","F#3 A3 C4"),("G2","D3","G3 B3 D4"),
]


def frequency(note):
    midi=12*(int(note[-1])+1)+NOTES[note[:-1]]
    return 440*2**((midi-69)/12)


def voice(note, duration, instrument):
    freq=frequency(note)
    if instrument=="flute":
        t=np.arange(int((duration+.16)*RATE))/RATE
        phase=2*np.pi*freq*t+.028*np.sin(2*np.pi*5.4*t)
        env=(1-np.exp(-55*t))*np.exp(-34*np.maximum(0,t-duration))
        wave=np.sin(phase)+.23*np.sin(2*phase)+.11*np.sin(3*phase)
    else:
        settings={
            "celesta":((1,.56),(2,.17),(3.02,.085),(4.12,.18),(7.01,.07)),
            "marimba":((1,.83),(3.98,.29),(9.15,.14)),
            "pluck":((1,.68),(2,.33),(3,.25),(4,.15),(5,.12)),
            "bass":((1,.80),(2,.33),(3,.19),(4,.07)),
        }
        t=np.arange(int((duration+.33)*RATE))/RATE
        decay={"celesta":2.6,"marimba":5,"pluck":5.6,"bass":3.3}[instrument]
        wave=sum(g*np.exp(-t*decay*(.7+r*.35))*np.sin(2*np.pi*freq*r*t) for r,g in settings[instrument])
        env=(1-np.exp(-t*(110 if instrument=="bass" else 350)))*np.exp(-16*np.maximum(0,t-duration))
    return wave*env


def bells(rng,accent):
    t=np.arange(round(.18*RATE))/RATE
    ring=sum(np.sin(2*np.pi*f*t+rng.uniform(0,6.28)) for f in (2731,3195,3760,4281,5441,6825))/5
    noise=sosfilt(butter(2,[3000,8500],btype="bandpass",fs=RATE,output="sos"),rng.standard_normal(t.size))
    return (ring+.32*noise)*(1-np.exp(-260*t))*np.exp(-t*(25 if accent else 37))


def render(name,bpm,lead,bitrate):
    rng=np.random.default_rng(812)
    beat=60/bpm
    size=round(64*beat*RATE)
    bus=np.zeros(size)
    def add(start,wave,gain):
        start=round((start*beat)*RATE)%size
        length=min(wave.size,size-start)
        bus[start:start+length]+=wave[:length]*gain
        if length<wave.size:bus[:wave.size-length]+=wave[length:]*gain
    def tick(bar,eighth):
        return 4*bar+eighth*.5+(.065 if eighth%2 else 0)
    for bar,(root,fifth,chord) in enumerate(CHORDS):
        for e,length,n in MELODY[bar]:
            t=tick(bar,e)
            add(t,voice(n,length*.5*beat*.86,lead),.30)
            if e==0 and bar%2==0:
                add(t+.018,voice(n,.42,"celesta"),.13)
        for e,pitch in [(0,root),(4,fifth)]:
            add(tick(bar,e),voice(pitch,.65*beat,"bass"),.30 if e==0 else .23)
        for e in (2,6):
            for i,pitch in enumerate(chord.split()):
                add(tick(bar,e)+.018*i,voice(pitch,.34*beat,"pluck"),.097*(1 if e==2 else .82))
        for e in (0,2,4,6,7):
            add(tick(bar,e)+.015,bells(rng,e in (2,6)),.071 if e in (2,6) else .032)
        if bar%4==3:
            for pos,note in [(5,chord.split()[0]),(7,chord.split()[-1])]:
                add(tick(bar,pos),voice(note,.3,"marimba"),.12)
    # Circular room reflections keep the bar-line seam and ringing bells continuous.
    dry=bus.copy()
    for sec,gain in ((.027,.11),(.053,.07),(.087,.04),(.133,.025)):
        bus+=gain*np.roll(dry,round(RATE*sec))
    bus=np.tanh(bus*1.5)
    bus*=.82/np.max(np.abs(bus))
    filename=ROOT/("music-"+name+".mp3")
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","f32le","-ar",str(RATE),"-ac","1","-i","pipe:0","-map_metadata","-1","-c:a","libmp3lame","-b:a",bitrate,str(filename)],input=bus.astype("<f4").tobytes(),check=True)
    print(name,round(size/RATE,2),filename.stat().st_size)


if __name__=="__main__":
    for settings in [("treasure",132,"celesta","56k"),("workshop",136,"flute","40k"),("coast",128,"marimba","56k")]:
        render(*settings)
