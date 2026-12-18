"""Two original 30-second cues. Run with Python, NumPy and FFmpeg."""
from pathlib import Path
import subprocess
import numpy as np

RATE = 48000
OUT = Path(__file__).resolve().parents[1] / "public/zero"
rng = np.random.default_rng(194)
def mix(start, sound, pan=0):
    at = round(start * RATE)
    end = min(len(track), at + len(sound))
    if end > at:
        track[at:end] += sound[:end-at,None]*np.sqrt([1-pan,1+pan])

def note(at, pitch, length, gain, pan=0, bowed=False):
    t = np.arange(round(length*RATE))/RATE
    a = 2*np.pi*440*2**((pitch-69)/12)*t
    if bowed:
        a = a + .095*np.sin(31*t)
        wave = sum(np.sin(a*i+.19*i)/i**1.5 for i in range(1,8))
        wave *= (1-np.exp(-t*3))*np.minimum(1,(length-t)/.84)
    else:
        wave = np.sin(a+.8*np.exp(-t*9)*np.sin(2*a))+.22*np.sin(a*2.002)
        wave *= (1-np.exp(-t*170))*np.exp(-4*t/length)*np.minimum(1,(length-t)*30)
    mix(at,gain*wave,pan)

def hit(at,gain):
    t = np.arange(RATE)/RATE
    mix(at,gain*np.sin(2*np.pi*(49*t+3*(1-np.exp(-30*t))))*np.exp(-10*t))

def sweep(at):
    t = np.arange(RATE)/RATE
    n = rng.standard_normal(len(t))
    mix(at-.75, np.convolve(n,np.ones(30)/6,'same')*.075*np.exp(-((t-.74)/.18)**2),-.3)

for world in [False,True]:
    track = np.zeros((RATE*30,2))
    if world:
        # Sustained fifths with a rising horn line across the three Earth districts.
        for j,(start,duration,bass,notes) in enumerate([
            (0,4,38,[50,57,62,65]),(4,4,34,[50,53,58,62]),
            (8,3,36,[48,55,60,64]),(11,4,41,[53,57,60,67]),
            (15,4,31,[50,55,58,65]),(19,4,34,[53,58,62,69]),
            (23,4,36,[55,60,64,67]),(27,3,38,[50,57,62,69])]):
            hit(start,.6)
            if j: sweep(start)
            for offset,pan in [(-.06,-.6),(.06,.6)]:
                note(start,bass+offset,duration+.8,.13,pan,True)
                for i,pitch in enumerate(notes):
                    note(start+i*.07,pitch+offset,duration+.65,.068,pan,True)
            for k in range(duration*2):
                if j in (0,7) and k>3:break
                note(start+k*.5,notes[[0,1,2,1,3,2,1,2][k]]+12,1.8,.12,(-1)**k*.38)
                if j in (4,5,6) and k%2==0:hit(start+k*.5,.44)
            note(start+.12,notes[-1],duration+.38,.15,.1,True)
    else:
        for j,bass in enumerate([38,38,34,34,41,41,36,36,38,38,34,36,36,38]):
            start=j*2
            chord={38:[50,57,60,65],34:[46,53,57,62],41:[53,57,60,67],36:[48,55,60,64]}[bass]
            for i,n in enumerate(chord):
                note(start,n,2.85,.06,i*.42-.63,True)
            for k in range(8 if j<13 else 1):
                at=start+k*.25
                if k in (0,3,6):note(at,bass,.82,.36)
                if k%2==0 and j not in (1,8):hit(at,.54)
                if k%2 and j>1:
                    mix(at,.025*np.diff(rng.normal(size=4801))*np.exp(-np.arange(4800)/680),.4)
                if (k+j)%3 and j!=8:
                    pitch=chord[(k+j)%4]+12
                    note(at,pitch,.68,.112,-.22)
                    note(at+.375,pitch,.55,.046,.62)
            if j in (2,5,8,11,13):sweep(start)
        for k,n in enumerate([62,69,74,77]):note(26+k*.11,n,3,.13,k*.3-.5)
    track[-48000:] *= np.linspace(1,0,48000)[:,None]
    filename='continent.m4a' if world else 'desktop.m4a'
    subprocess.run('ffmpeg -loglevel error -y -f f32le -ar 48000 -ac 2 -i - -af loudnorm=I=-16:TP=-2:LRA=9 -ar 48000 -c:a aac -b:a 256k'.split()+[str(OUT/filename)],input=np.tanh(track).astype('f').tobytes(),check=True)
