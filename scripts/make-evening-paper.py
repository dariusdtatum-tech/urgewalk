#!/usr/bin/env python3
"""Re-cut assets/paper/paper-evening.webp from the 1922 scan tile (assets/paper/paper-day.webp).

Deterministic, no generated texture: the evening tile is the same real paper grain as the daylight tile,
flattened, made seamless, and tinted to the evening paper colour. Needs Pillow, numpy, scipy.
Run from the repo root: python3 scripts/make-evening-paper.py
"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

SRC = 'assets/paper/paper-day.webp'
OUT = 'assets/paper/paper-evening.webp'
# Mean colour of the previous evening tile, kept so the overall shade does not change.
MEAN = np.array([31.97, 27.58, 22.40])
GRAIN = 2.6      # grain strength in levels (std of luminance), the daylight tile is 4.3 on a 234 base
QUALITY = 98     # about 20 KB; the grain is faint, so lower qualities smooth it away
BLUR = 40        # px, low-frequency tone that is divided out (wraps around the tile edges)

day = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float64)
lum = day @ np.array([0.299, 0.587, 0.114])
n = lum.shape[0]

# 1. Flatten: divide by a heavy wrapped blur, so the top-to-bottom drift and any blotches go away.
flat = lum / gaussian_filter(lum, BLUR, mode='wrap') - 1.0

# 2. Seamless: cross-fade the tile with itself shifted half a tile (power-preserving blend).
x = np.arange(n)
w = np.sin(np.pi * (x + 0.5) / n)            # 0 at the tile edges, 1 in the middle
w2d = np.outer(w, w)
shifted = np.roll(flat, (n // 2, n // 2), axis=(0, 1))
a, b = w2d, 1.0 - w2d
t = (a * flat + b * shifted) / np.sqrt(a * a + b * b)
t -= t.mean()
t /= t.std()

# 3. Tint to the evening paper: the same grain on every channel, scaled to each channel's mean.
base = GRAIN * t[:, :, None] * (MEAN / MEAN.mean())[None, None, :] ** 0.5
shift = MEAN.copy()
for _ in range(3):  # WebP's colour conversion moves the mean a little; nudge it back to MEAN
    out = np.clip(np.rint(shift[None, None, :] + base), 0, 255).astype(np.uint8)
    img = Image.fromarray(out, 'RGB')
    img.save(OUT, 'WEBP', quality=QUALITY, method=6)
    got = np.asarray(Image.open(OUT).convert('RGB')).astype(np.float64).mean((0, 1))
    shift += MEAN - got
print('wrote', OUT)
