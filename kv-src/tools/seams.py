# Швы развёртки: одна и та же точка поверхности лежит в двух кусках карты, свет в них обязан совпадать. python tools/seams.py <состояние> <вещь> <поверхность> [папка поправок]
import json, sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None; R, T, G = 4096, 16, 256; st, gone, it = sys.argv[1:4]; src = (sys.argv + ['dist/tmp/pt'])[4]
g = json.load(open('build_t22/apt.json', encoding='utf8')); b = open('build_t22/apt.bin', 'rb').read(); V = []
for m in g['meshes']:
    if m['lm'] != 1: continue
    n = m['vc']; P = np.frombuffer(b, np.uint16, n * 4, m['p']).reshape(-1, 4); L = np.frombuffer(b, np.uint16, n * 2, m['l']).reshape(-1, 2) / 65535 * R; ok = np.array([q.get('it') == it for q in g['pcs']])[np.maximum(P[:, 3].astype(int) - 1, 0)] & (P[:, 3] > 0)
    if ok.any(): N = np.frombuffer(b, np.int8, n * 4, m['n']).reshape(-1, 4)[:, :3] if m['u'] - m['n'] == n * 4 else np.zeros((n, 3)); V.append(np.concatenate([P[ok], L[ok], N[ok]], 1))
V = np.concatenate(V); key = V[:, :4].astype(np.int64) @ np.array([1, 1 << 16, 1 << 32, 1 << 48]); o = np.argsort(key, kind='stable'); V = V[o]; key = key[o]; z = np.load(f'{src}/{st}@1.npz'); at = {int(q): i for i, q in enumerate(z['t'])}; pr = np.nonzero((key[1:] == key[:-1]) & (np.abs(V[1:, 4:6] - V[:-1, 4:6]).max(1) > 4) & (np.abs(V[1:, 6:] - V[:-1, 6:]).max(1) < 12))[0]; print('пар на швах', len(pr))
H = np.fromfile('lm_t22/hid.bin', np.uint16).reshape(R, R) > 0
def near(x, y):  # ближайшая точка внутри куска
    x, y = int(x), int(y); q = [(abs(a) + abs(c), min(R - 1, max(0, x + a)), min(R - 1, max(0, y + c))) for a in range(-2, 3) for c in range(-2, 3)]; q = [v for v in q if H[v[2], v[1]]]; return min(q)[1:] if q else (min(R - 1, x), min(R - 1, y))
for k in 'ABLC':
    B = np.asarray(Image.open(f'lm_t22/new_{k}.png').convert('RGB'))[..., 1].astype(np.float32); D = z['D' + k][..., 1] / 4.
    def rd(v):
        x, y = near(v[4], v[5]); i = at.get(y // T * G + x // T); return B[y, x], B[y, x] + (D[i][y % T, x % T] if i is not None else 0)
    q = np.array([[*rd(V[i]), *rd(V[i + 1])] for i in pr]); d0, d1 = np.abs(q[:, 0] - q[:, 2]), np.abs(q[:, 1] - q[:, 3]); w = np.argsort(-d1)[:6]; print(k, 'до: медиана %.1f, 95%% %.1f | после: медиана %.1f, 95%% %.1f' % (np.median(d0), np.percentile(d0, 95), np.median(d1), np.percentile(d1, 95)), [((V[pr[i], :3] * 8.4 / 65535 - .5).round(2).tolist(), q[i].round().astype(int).tolist(), V[pr[i], 4:6].astype(int).tolist(), V[pr[i] + 1, 4:6].astype(int).tolist()) for i in w[:4]])
