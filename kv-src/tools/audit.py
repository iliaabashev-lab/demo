# Проверка поправок света числами: тонкие линии и точки там, где вещь убрана. python tools/audit.py <папка поправок> [состояния]
import sys, glob, os, json, numpy as np
from PIL import Image
from cv2 import medianBlur, connectedComponentsWithStats
from scipy.ndimage import binary_erosion
Image.MAX_IMAGE_PIXELS = None; R, T, G = 4096, 16, 256; src = sys.argv[1]; want = sys.argv[2:]
cover = np.fromfile('lm_t22/hid.bin', np.uint16).reshape(R, R) > 0; inn = binary_erosion(cover, np.ones((3, 3)), 5); N = {}
for f in sorted(glob.glob(f'{src}/*@1.npz')):
    st = os.path.basename(f)[:-6]
    if want and st not in want: continue
    z = np.load(f); t = z['t']; ids = [str(k) for k in z['ids']]; W = np.full((G * 8, G * 8), 255, np.uint8)
    w = z['W']; o = np.where(w[..., 2] >= 128, w[..., 0], w[..., 1])
    for i, q in enumerate(t.tolist()): W[q // G * 8:q // G * 8 + 8, q % G * 8:q % G * 8 + 8] = o[i]
    res = {}
    for k in 'ABLC':
        if 'D' + k not in z: continue
        if k not in N: N[k] = np.asarray(Image.open(f'lm_t22/new_{k}.png').convert('RGB'))[..., 1].astype(np.float32)
        E = N[k].copy(); D = z['D' + k][..., 1] / 4.
        for i, q in enumerate(t.tolist()): E[q // G * T:q // G * T + T, q % G * T:q % G * T + T] += D[i]
        zone = np.abs(E - N[k]) > 8; thin = np.abs(E - medianBlur(E.astype(np.float32), 5)); m = (thin > 5) & zone & inn; n, lab, s, c = connectedComponentsWithStats(m.astype(np.uint8), connectivity=8)
        for j in range(1, n):
            if s[j, 4] < 12: continue
            y, x = c[j][1], c[j][0]; a = int(W[min(G * 8 - 1, int(y) // 2), min(G * 8 - 1, int(x) // 2)]); a = ids[a] if a < len(ids) else '-'; r = res.setdefault((a, k), [0, 0, 0, 0, 0]); r[0] += 1; r[1] += int(s[j, 4])
            if s[j, 4] > r[2]: r[2:] = [int(s[j, 4]), int(x), int(y)]
    # одиночные клетки чужого хозяина
    sp = 0
    for a in np.unique(o):
        if a == 255: continue
        n, lab, s, c = connectedComponentsWithStats((W == a).astype(np.uint8), connectivity=8); sp += int((s[1:, 4] < 4).sum())
    q = sorted(res.items(), key=lambda v: -v[1][1]); print(st, 'линий', sum(v[0] for _, v in q), 'текселей', sum(v[1] for _, v in q), 'чужих клеток', sp, '|', ' '.join(f'{a}/{k}:{v[1]}({v[3]},{v[4]})' for (a, k), v in q[:9]), flush=True)
