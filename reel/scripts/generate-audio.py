#!/usr/bin/env python3
"""Generate original music beds + SFX for the promos (no samples)."""
import numpy as np, wave, os

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)

def save(name, y):
    y = np.clip(y, -0.98, 0.98)
    stereo = np.column_stack([y, y]) if y.ndim == 1 else y
    pcm = (stereo * 32767).astype(np.int16)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("wrote", name, f"{len(y)/SR:.1f}s")

def lowpass(y, n=64):
    return np.convolve(y, np.ones(n) / n, mode="same")

def tone(freq, t, harmonics=(1.0, 0.4, 0.15)):
    y = np.zeros_like(t)
    for i, a in enumerate(harmonics, 1):
        y += a * np.sin(2 * np.pi * freq * i * t)
    return y

def env_ad(t, attack, decay_tau):
    return (1 - np.exp(-t / attack)) * np.exp(-t / decay_tau)

# project: (root Hz, chord semitone sets, mood brightness)
PROJECTS = {
    "pondwise":   (196.00, [[0, 4, 7, 11], [ -3, 0, 4, 7], [-5, 0, 4, 7], [-7, -3, 0, 4]]),
    "fieldfix":   (174.61, [[0, 3, 7, 10], [-4, 0, 3, 7], [-2, 2, 5, 9], [-5, -1, 2, 5]]),
    "techbazaar": (220.00, [[0, 4, 7, 11], [-3, 0, 4, 9], [-5, 0, 4, 7], [-2, 2, 6, 9]]),
    "portfolio":  (185.00, [[0, 4, 7, 14], [-4, 0, 4, 7], [-2, 2, 5, 12], [-7, -3, 0, 7]]),
    "elpms":      (164.81, [[0, 4, 7, 11], [-5, 0, 4, 7], [-3, 0, 3, 10], [-7, -3, 0, 4]]),
}
DUR = 31.0
t_all = np.arange(int(DUR * SR)) / SR

for name, (root, chords) in PROJECTS.items():
    y = np.zeros_like(t_all)
    chord_dur = DUR / len(chords) / 2  # each chord twice through
    timeline = chords + chords
    for ci, semis in enumerate(timeline):
        start = ci * chord_dur
        idx = (t_all >= start) & (t_all < start + chord_dur + 1.2)
        tt = t_all[idx] - start
        pad = np.zeros_like(tt)
        for s in semis:
            f = root * 2 ** (s / 12)
            pad += tone(f, tt, (0.5, 0.18, 0.06)) + 0.3 * tone(f * 1.003, tt, (0.4, 0.1, 0.03))
        pad *= (1 - np.exp(-tt / 0.8)) * np.exp(-np.maximum(0, tt - chord_dur) / 0.6)
        y[idx] += 0.16 * lowpass(pad, 96)
        # bass pulse on beats
        for b in np.arange(0, chord_dur, 0.625):
            bi = (t_all[idx] >= b) & (t_all[idx] < b + 0.5)
            bt = tt[bi]
            contrib = 0.20 * np.sin(2 * np.pi * (root / 2) * bt) * np.exp(-bt / 0.22)
            tmp = np.zeros_like(tt); tmp[bi] = contrib; y[idx] += tmp
        # sparkle arpeggio
        scale = [0, 4, 7, 11, 12, 16]
        for k, step in enumerate(np.arange(0.3125, chord_dur, 0.625)):
            f = root * 2 * 2 ** (scale[(ci + k) % len(scale)] / 12)
            ai = (tt >= step) & (tt < step + 0.45)
            tmp = np.zeros_like(tt)
            tmp[ai] = 0.07 * tone(f, tt[ai] - step, (1.0, 0.3, 0.08)) * np.exp(-(tt[ai] - step) / 0.16)
            y[idx] += tmp
    # gentle master fade
    y *= np.minimum(1, t_all / 1.2) * np.minimum(1, np.maximum(0, (DUR - t_all) / 2.0))
    stereo = np.column_stack([y, np.roll(y, 240)])
    save(f"music-{name}.wav", stereo)

def noise(dur):
    return rng.standard_normal(int(dur * SR))

whoosh_t = np.arange(int(0.7 * SR)) / SR
whoosh = lowpass(noise(0.7), 400) * np.sin(np.pi * whoosh_t / 0.7) ** 2
whoosh = lowpass(whoosh, 40) * 2.2
save("sfx-whoosh.wav", whoosh)

ding_t = np.arange(int(0.9 * SR)) / SR
ding = (np.sin(2*np.pi*880*ding_t) + 0.6*np.sin(2*np.pi*1318*ding_t)) * np.exp(-ding_t/0.28) * 0.5
save("sfx-ding.wav", ding)

click_t = np.arange(int(0.09 * SR)) / SR
click = noise(0.09) * np.exp(-click_t/0.012) * 0.6
save("sfx-click.wav", click)

pop_t = np.arange(int(0.35 * SR)) / SR
pop = np.sin(2*np.pi*(520+900*pop_t)*pop_t) * np.exp(-pop_t/0.1) * 0.5
save("sfx-pop.wav", pop)

chime = np.zeros(int(1.6 * SR))
for i, f in enumerate([523.25, 659.25, 783.99, 1046.5]):
    s = int(i * 0.16 * SR); seg_t = np.arange(len(chime)-s)/SR
    chime[s:] += 0.22 * np.sin(2*np.pi*f*seg_t) * np.exp(-seg_t/0.7)
save("sfx-chime.wav", chime)
print("done")
