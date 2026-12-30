# Доли ламп в пустой квартире: по ним делится свет там, где вещь убрали и место открылось. python tools/frn.py <папка с lampn.*.npz> <куда> → fr_Bn_2048.webp, fr_Ln_1024.webp и другие
import glob, sys, cv2, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt
src, out = sys.argv[1:3]; R = 2048
for K, n in (('B', 4), ('L', 3)):
    I = np.zeros((n, R, R), np.float32); M = np.zeros((R, R), bool); c = 0
    for g in range(n):
        F = glob.glob(f'{src}/lampn.{K}{g}@1_*.npz'); assert len(F) == 2, (K, g, F)
        for f in F: z = np.load(f); assert int(z['r']) == R; v = np.zeros(R * R, np.float32); v[z['i']] = z['v'].astype(np.float32) @ np.array([.2126, .7152, .0722], np.float32) / 64 / len(F); I[g] += v.reshape(R, R); m = np.zeros(R * R, bool); m[z['i']] = True; M |= m.reshape(R, R)
    w = M.astype(np.float32); B = lambda v, s: cv2.GaussianBlur(v, (0, 0), s) / np.maximum(cv2.GaussianBlur(w, (0, 0), s), 1e-3); a = np.stack([B(q, 1.2) for q in I]); b = np.stack([B(q, 5) for q in I]); t = np.median(a.sum(0)[M]); k = np.clip(a.sum(0) / (.08 * t), 0, 1); q = a * k + b * (1 - k); f = q / np.maximum(q.sum(0), 1e-9)
    print(K, 'занято', round(float(M.mean()), 3), 'медиана', float(t), 'доли', f[:, M].mean(1).round(3)); d, (iy, ix) = distance_transform_edt(~M, return_indices=True); o = np.zeros((R, R, 3), np.float32)
    for g in range(1, n): o[..., g - 1] = np.where(d <= 4, f[g][iy, ix], 0)
    for z in (2048, 1024): q = o if z == R else cv2.resize(o, (z, z), interpolation=cv2.INTER_AREA); Image.fromarray(np.clip(np.round(q * 255), 0, 255).astype(np.uint8)).save(f'{out}/fr_{K}n_{z}.webp', quality=92, method=5)
