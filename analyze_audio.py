"""Pre-computes per-frame audio spectrum for the animation.
Usage: python3 analyze_audio.py   (needs ffmpeg + numpy)
Writes audioData.json (30 fps, 48 log-spaced bands, 0-100 ints)."""
import json, subprocess, numpy as np

SRC, FPS, SR, NB = "dawateislami.m4a", 30, 22050, 48
raw = subprocess.run(
    ["ffmpeg", "-v", "error", "-i", SRC, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"],
    capture_output=True, check=True).stdout
x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
dur = len(x) / SR
frames = int(np.ceil(dur * FPS))
N = 2048
win = np.hanning(N)
freqs = np.fft.rfftfreq(N, 1 / SR)
edges = np.geomspace(60, 8000, NB + 1)
idx = [np.where((freqs >= edges[i]) & (freqs < edges[i + 1]))[0] for i in range(NB)]
spec = np.zeros((frames, NB), dtype=np.float32)
for f in range(frames):
    c = int((f / FPS) * SR)
    seg = x[max(0, c - N // 2): c + N // 2]
    if len(seg) < N:
        seg = np.pad(seg, (0, N - len(seg)))
    mag = np.abs(np.fft.rfft(seg * win))
    for b in range(NB):
        ii = idx[b] if len(idx[b]) else [min(np.searchsorted(freqs, edges[b]), len(freqs) - 1)]
        spec[f, b] = mag[ii].mean()
spec = np.log1p(spec * 40)
hi = np.percentile(spec, 97, axis=0) + 1e-6
spec = np.clip(spec / hi, 0, 1.15) ** 1.3
# smooth: fast attack, slow release
out = np.zeros_like(spec)
for f in range(frames):
    prev = out[f - 1] if f else 0
    out[f] = np.where(spec[f] > prev, spec[f], prev * 0.82 + spec[f] * 0.18)
out = np.clip(out, 0, 1)
bass = out[:, :8].mean(axis=1)
energy = out.mean(axis=1)
q = lambda a: np.round(np.clip(a, 0, 1) * 100).astype(int).tolist()
json.dump({"fps": FPS, "frames": frames, "duration": round(dur, 3), "bands": q(out),
           "bass": q(bass), "energy": q(energy)}, open("audioData.json", "w"),
          separators=(",", ":"))
print(f"frames={frames} duration={dur:.2f}s bands={NB}")
