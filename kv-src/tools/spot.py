# Пятно на задней стенке шкафа в прихожей: узкий луч от подсветки полки попадал внутрь через щель открытой двери.
# Участок заново заполняется по краям в исходной карте и во всех поправках. python tools/spot.py <геометрия> <карты> <поправки>
import numpy as np, json, sys, os
from PIL import Image
from scipy.ndimage import binary_dilation
from cv2 import inpaint, INPAINT_TELEA
geo, lm, pt = sys.argv[1:4]; T = 16; G = 128; R = 2048; Q = 8.4 / 65535; g = json.load(open(f'{geo}/apt.json', encoding='utf8')); b = open(f'{geo}/apt.bin', 'rb').read()
SPOTS = [('hall_w', 2, 3.85, (5.50, 1.30, 6.06, 1.64))]  # вещь, ось стенки, её координата, x0 y0 x1 y1
mask = np.zeros((R, R), bool); cover = np.zeros((R, R), bool)
for m in g['meshes']:
    if m['lm'] != 2: continue
    n = m['vc']; P = np.frombuffer(b, np.uint16, n * 4, m['p']).reshape(-1, 4); L = np.frombuffer(b, np.uint16, n * 2, m['l']).reshape(-1, 2) / 65535 * R; X = np.frombuffer(b, np.uint32 if m['w'] == 4 else np.uint16, m['ic'], m['i']).reshape(-1, 3).astype(int); W = P[:, :3] * Q - .5
    for it, ax, z, (x0, y0, x1, y1) in SPOTS:
        w = W[X]; u = [a for a in (0, 1, 2) if a != ax]; ok = (np.ptp(w[..., ax], axis=1) < .004) & (abs(w[..., ax].mean(1) - z) < .006)
        for i in np.nonzero(ok)[0]:
            if g['pcs'][P[X[i][0], 3] - 1]['it'] != it: continue
            l = L[X[i]]; a = w[i][:, u]; M = np.array([l[1] - l[0], l[2] - l[0]]).T
            if abs(np.linalg.det(M)) < 1e-6: continue
            lo = np.floor(l.min(0)).astype(int); hi = np.ceil(l.max(0)).astype(int); xx, yy = np.meshgrid(np.arange(lo[0], hi[0] + 1), np.arange(lo[1], hi[1] + 1)); s = np.linalg.inv(M) @ np.stack([xx.ravel() + .5 - l[0][0], yy.ravel() + .5 - l[0][1]]); q = (s[0] >= -.02) & (s[1] >= -.02) & (s.sum(0) <= 1.02); p = a[0] + s[0][:, None] * (a[1] - a[0]) + s[1][:, None] * (a[2] - a[0]); yy, xx = yy.ravel(), xx.ravel(); q &= (yy >= 0) & (yy < R) & (xx >= 0) & (xx < R); k = q & (s.min(0) >= 0) & (s.sum(0) <= 1); cover[yy[k], xx[k]] = True; q &= (p[:, 0] > x0) & (p[:, 0] < x1) & (p[:, 1] > y0) & (p[:, 1] < y1); mask[yy[q], xx[q]] = True
print('закрашено текселей', mask.sum()); ys, xs = np.nonzero(mask); box = (slice(max(0, ys.min() - 24), ys.max() + 25), slice(max(0, xs.min() - 24), xs.max() + 25)); m = mask[box]
def fill(v):  # v — H×W×C, float: гармоническое заполнение по краям
    f = v.copy(); k = m & True; ring = binary_dilation(m, np.ones((3, 3)), 1)
    for c in range(v.shape[2]):
        e = v[..., c].copy(); e[k] = e[cover[box] & ~k & binary_dilation(m, np.ones((3, 3)), 6)].mean(); w = (cover[box]).astype(np.float32)
        for _ in range(900):
            s = np.zeros_like(e); n = np.zeros_like(e)
            for d, a in ((1, 0), (-1, 0), (1, 1), (-1, 1)): s += np.roll(e * w, d, a); n += np.roll(w, d, a)
            r = s / np.maximum(n, 1); e[k] = r[k]
        f[..., c] = e
    return f
src = f'{lm}/L2_2048.webp'; keep = f'{lm}/L2_raw.webp'
if not os.path.exists(keep): open(keep, 'wb').write(open(src, 'rb').read())
im = np.asarray(Image.open(keep).convert('RGB')).astype(np.float32).copy(); im[box] = fill(im[box]); Image.fromarray(np.round(im).astype(np.uint8)).save(src, quality=int(os.environ.get('Q2', 97)), method=6, use_sharp_yuv=True) if open(keep, 'rb').read(16)[12:16] != b'VP8L' else Image.fromarray(np.round(im).astype(np.uint8)).save(src, lossless=True, quality=100, method=6)
print(os.path.getsize(keep), '→', os.path.getsize(src))
for st in ('i0', 'i1', 'i2', 'i9'):
    f = f'{pt}/{st}@2.npz'; z = {k: v for k, v in np.load(f).items()}; at = {int(t): i for i, t in enumerate(z['t'])}; D = np.zeros((R // T * T, R // T * T, 3), np.float32); ts = {(y // T) * G + x // T for y, x in zip(ys, xs)}
    for t in range(G * G):
        y, x = divmod(t, G)
        if t in at and (y + 1) * T > box[0].start and y * T < box[0].stop and (x + 1) * T > box[1].start and x * T < box[1].stop: D[y * T:y * T + T, x * T:x * T + T] = z['DL'][at[t]]
    D[box] = fill(D[box]); no = 0
    for t in ts:
        y, x = divmod(t, G)
        if t in at: q = mask[y * T:y * T + T, x * T:x * T + T]; z['DL'][at[t]][q] = np.round(D[y * T:y * T + T, x * T:x * T + T][q])
        else: no += 1
    np.savez(f, **z); print(st, 'плиток', len(ts), 'нет', no)
