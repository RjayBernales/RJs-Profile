#!/usr/bin/env python3
"""Music v2: full arrangement per project - drums, pad, bass, melody."""
import numpy as np, wave, os

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(11)
DUR = 31.0
N = int(DUR * SR)
T = np.arange(N) / SR
BPM = 100.0
BEAT = 60.0 / BPM

def save(name, y):
    y = np.tanh(y * 1.15)
    y = y / (np.max(np.abs(y)) + 1e-9) * 0.86
    stereo = np.column_stack([y, np.roll(y, 180)])
    pcm = (stereo * 32767).astype(np.int16)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("wrote", name)

def add(y, start, seg):
    i = int(start * SR); j = min(N, i + len(seg))
    if i < N: y[i:j] += seg[: j - i]

def tone(f, dur, harm=(1.0, 0.35, 0.12), tau=0.3):
    t = np.arange(int(dur * SR)) / SR
    out = sum(a * np.sin(2 * np.pi * f * k * t) for k, a in enumerate(harm, 1))
    return out * np.exp(-t / tau) * (1 - np.exp(-t / 0.01))

def kick(dur=0.22):
    t = np.arange(int(dur * SR)) / SR
    f = 110 * np.exp(-t * 22) + 42
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.09) * 0.9

def hat(dur=0.05, gain=0.12):
    n = rng.standard_normal(int(dur * SR))
    return np.diff(np.concatenate([[0], n])) * np.exp(-np.arange(len(n)) / SR / 0.012) * gain

def snare(dur=0.16):
    t = np.arange(int(dur * SR)) / SR
    n = rng.standard_normal(len(t))
    return (n * 0.35 + np.sin(2 * np.pi * 190 * t) * 0.3) * np.exp(-t / 0.05)

def pad_chord(root, semis, dur):
    t = np.arange(int(dur * SR)) / SR
    y = np.zeros_like(t)
    for s in semis:
        f = root * 2 ** (s / 12)
        y += sum(a * np.sin(2 * np.pi * f * k * t + 0.002 * k * t) for k, a in [(1, 0.4), (2, 0.12), (3, 0.04)])
    y = np.convolve(y, np.ones(120) / 120, mode="same")
    return y * (1 - np.exp(-t / 0.7)) * np.exp(-np.maximum(0, t - dur + 0.8) / 0.5) * 0.30

PROJECTS = {
    "pondwise":   (196.00, [[0,4,7,11],[-3,0,4,7],[-5,0,4,7],[-7,-3,0,4]], [7,11,12,11,7,4,2,4]),
    "fieldfix":   (174.61, [[0,3,7,10],[-4,0,3,7],[-2,2,5,8],[-5,-1,2,5]], [10,8,7,3,5,7,8,10]),
    "techbazaar": (220.00, [[0,4,7,11],[-3,0,4,9],[-5,0,4,7],[-2,2,6,9]], [12,11,7,9,12,14,12,9]),
    "portfolio":  (185.00, [[0,4,7,14],[-4,0,4,7],[-2,2,5,12],[-7,-3,0,7]], [12,7,9,12,16,14,12,9]),
    "elpms":      (164.81, [[0,4,7,11],[-5,0,4,7],[-3,0,3,10],[-7,-3,0,4]], [11,12,7,4,7,11,12,14]),
}

for name, (root, chords, melody) in PROJECTS.items():
    y = np.zeros(N)
    chord_dur = DUR / 8.0
    timeline = chords * 2
    for ci, semis in enumerate(timeline):
        start = ci * chord_dur
        add(y, start, pad_chord(root, semis, chord_dur + 0.9))
        # bass eighths
        for b in np.arange(0, chord_dur, BEAT / 2):
            add(y, start + b, tone(root / 2, 0.28, (1.0, 0.2), 0.12) * 0.55)
        # melody, one note per beat in second half of each chord
        for mi, beat in enumerate(np.arange(BEAT, chord_dur, BEAT)):
            semi = melody[(ci + mi) % len(melody)]
            add(y, start + beat, tone(root * 2 * 2 ** (semi / 12), 0.55, (1.0, 0.3, 0.08), 0.22) * 0.34)
    # drums
    for b in np.arange(0, DUR, BEAT):
        add(y, b, kick())
        add(y, b + BEAT / 2, hat())
        if int(round(b / BEAT)) % 4 in (1, 3):
            add(y, b, snare())
    # intro/outro shaping: quieter first bar, lift, fade
    shape = np.minimum(1, T / 1.0) * np.minimum(1, np.maximum(0, (DUR - T) / 2.2))
    shape *= 0.75 + 0.25 * np.minimum(1, np.maximum(0, (T - 2) / 6))
    y *= shape
    save(f"music2-{name}.wav", y)
print("done")
