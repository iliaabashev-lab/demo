# Крупно участки карты света после «убрать». python tools/spots.py <состояние> канал:x,y ... — слева до, справа после
import sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None; T, G, H = 16, 256, int(__import__("os").environ.get("H", 44)); st = sys.argv[1]; z = np.load(f'dist/tmp/pt/{st}@1.npz'); at = {int(q): i for i, q in enumerate(z['t'])}; rows = []; B = {}
for a in sys.argv[2:]:
    k, p = a.split(':'); x, y = map(int, p.split(',')); y0, x0 = max(0, y - H), max(0, x - H)
    if k not in B: B[k] = np.asarray(Image.open(f'lm_t22/new_{k}.png').convert('RGB'))[..., 1]
    n = B[k][y0:y0 + 2 * H, x0:x0 + 2 * H].astype(np.float32); e = n.copy(); D = z['D' + k][..., 1 if k != 'S' else 0] / 4.
    for u in range(e.shape[0]):
        for v in range(e.shape[1]):
            i = at.get((y0 + u) // T * G + (x0 + v) // T)
            if i is not None: e[u, v] += D[i][(y0 + u) % T, (x0 + v) % T]
    lo, hi = np.percentile(e[e > 4], [2, 98]); f = lambda q: np.clip((q - lo) / max(6, hi - lo) * 235 + 10, 0, 255).astype(np.uint8); o = np.full((2 * H, 4 * H + 4), 0, np.uint8); o[:e.shape[0], :e.shape[1]] = f(n); o[:e.shape[0], 2 * H + 4:2 * H + 4 + e.shape[1]] = f(e); rows.append(np.pad(o, 2)); print(a, round(float(lo)), round(float(hi)))
n = len(rows); rows += [np.zeros_like(rows[0])] * (-n % 2); im = np.concatenate([np.concatenate(rows[i:i + 2], 1) for i in range(0, len(rows), 2)]); Image.fromarray(np.kron(im, np.ones((2, 2), np.uint8))).save('dist/tmp/spots.png')
