# Усреднение проходов, шумоподавление и кодировка карт. Запуск: python tools/finish.py <A|B|L|C> <папка с проходами>
import sys, json, glob, math, os, subprocess, time
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, label, find_objects, binary_dilation
SET, SRC = sys.argv[1], sys.argv[2]; t0 = time.time(); os.makedirs('out', exist_ok=True)
log = lambda *a: print(f'{time.time()-t0:.0f}s', *a, flush=True)
def mean(name):
    f = sorted(glob.glob(f'{SRC}/{name}_[0-9]*.npy')); a = None
    for p in f: x = np.load(p).astype(np.float32); a = x if a is None else a + x
    log(name, 'проходов', len(f)); return a / len(f), np.load(f'{SRC}/{name}_mask.npy')
def fill(x, k): idx = distance_transform_edt(~k, return_distances=False, return_indices=True); return x[idx[0], idx[1]]
def pfm(p, x): open(p, 'wb').write(f'PF\n{x.shape[1]} {x.shape[0]}\n-1.0\n'.encode() + x[::-1].astype('<f4').tobytes())
def rpfm(p):
    with open(p, 'rb') as f: f.readline(); w, h = map(int, f.readline().split()); f.readline(); return np.frombuffer(f.read(), '<f4').reshape(h, w, 3)[::-1]
def oidn(x): pfm('in.pfm', x); subprocess.run([os.environ.get('OIDN', 'oidn/bin/oidnDenoise'), '-f', 'RTLightmap', '--hdr', 'in.pfm', '-o', 'dn.pfm'], check=True, stdout=subprocess.DEVNULL); return np.maximum(rpfm('dn.pfm'), 0)
# Каждый кусок развёртки ложится на отдельный лист с полями: соседи по атласу не подмешиваются друг в друга.
GUT = 14
def layout(mask):
    lab, n = label(mask, np.ones((3, 3))); ob = find_objects(lab); order = sorted(range(n), key=lambda i: -(ob[i][0].stop - ob[i][0].start)); W = mask.shape[1] + 4 * GUT; x = y = GUT; hh = 0; pos = {}
    for i in order:
        h, w = ob[i][0].stop - ob[i][0].start, ob[i][1].stop - ob[i][1].start
        if x + w + GUT > W: x = GUT; y += hh + 2 * GUT; hh = 0
        pos[i] = (y, x); x += w + 2 * GUT; hh = max(hh, h)
    H = y + hh + GUT; log('кусков', n, 'лист', W, H); return lab, ob, pos, H, W
# поля заполняются зеркалом: шум в них такой же, как внутри, и фильтр не принимает его за рисунок
def pad(sh, good, lab):
    iy, ix = distance_transform_edt(~good, return_distances=False, return_indices=True); H, W = good.shape; oy, ox = np.nonzero(~good); ny, nx = iy[oy, ox], ix[oy, ox]; L = lab[ny, nx]; ry, rx = ny.copy(), nx.copy(); todo = np.ones(len(oy), bool); rng = np.random.default_rng(3)
    for k in range(10):
        if k == 0: cy, cx = 2 * ny - oy, 2 * nx - ox
        else: r = 1 + k; cy, cx = ny + rng.integers(-r, r + 1, len(ny)), nx + rng.integers(-r, r + 1, len(nx))
        cy, cx = np.clip(cy, 0, H - 1), np.clip(cx, 0, W - 1); ok = todo & good[cy, cx] & (lab[cy, cx] == L); ry[ok], rx[ok] = cy[ok], cx[ok]; todo &= ~ok
        if not todo.any(): break
    out = sh.copy(); out[oy, ox] = sh[ry, rx]; return out
def clean(rgb, good, mask):
    lab, ob, pos, H, W = layout(mask); sh = np.zeros((H, W, 3), np.float32); g = np.zeros((H, W), bool); l2 = np.zeros((H, W), np.int32)
    for i, (y, x) in pos.items():
        s = ob[i]; own = lab[s] == i + 1; h, w = own.shape; k = own & good[s]; sh[y:y + h, x:x + w][k] = rgb[s][k]; g[y:y + h, x:x + w][k] = True; l2[y:y + h, x:x + w][own] = i + 1
    d = oidn(pad(sh, g, l2)); log('шум убран'); out = np.zeros_like(rgb)
    for i, (y, x) in pos.items():
        s = ob[i]; own = lab[s] == i + 1; h, w = own.shape; k = own & good[s]
        out[s][k] = d[y:y + h, x:x + w][k]
    return settle(out, good, mask)
# «чёрные» тексели под примыкающими деталями не должны просачиваться наружу
# Кусок, тёмный целиком (комната за закрытой дверью), остаётся тёмным: чужой свет в него не переносится.
def okmask(rgb, mask):
    lum = rgb.sum(-1); hid = mask & (lum <= np.percentile(lum[mask], 50) * .004); good = mask & ~binary_dilation(hid, np.ones((3, 3)))
    lab, n = label(mask, np.ones((3, 3))); tot = np.bincount(lab.ravel(), minlength=n + 1); ok = np.bincount(lab[good], minlength=n + 1); dark = ok < np.maximum(1, tot * .02); dark[0] = False; log('кусков без света', int(dark.sum())); return good | (dark[lab] & mask)
# закрытые тексели берут значение у ближайшего соседа из своего же куска, поля вокруг кусков — у ближайшего края
def settle(x, good, mask):
    lab, n = label(mask, np.ones((3, 3))); out = x.copy(); bad = mask & ~good
    for i in np.unique(lab[bad]):
        s = OBJ(lab)[i - 1]; own = lab[s] == i; g = own & good[s]
        if not g.any(): continue
        iy, ix = distance_transform_edt(~g, return_distances=False, return_indices=True); b = own & ~g; out[s][b] = x[s][iy[b], ix[b]]
    return fill(out, mask)
_ob = {}
def OBJ(lab):
    if 'o' not in _ob: _ob['o'] = find_objects(lab)
    return _ob['o']
# Кодировка: зелёный канал — логарифм яркости, красный и синий — логарифмы отношений к зелёному в узких пределах.
# Восьми бит на широкий диапазон мало: шаг 3 % по каналам давал розовые и зелёные пятна. Так шаг оттенка около 0,5 %.
def save(name, rgb, mask, grey=False):
    R = rgb.shape[0]; med = float(np.median(rgb[mask])); eps = max(med * .25, 1e-6) if not grey else .02; half = rgb.reshape(R // 2, 2, R // 2, 2, 3).mean((1, 3)); rng = np.random.default_rng(1); J = {'med': med, 'cover': float(mask.mean())}
    if grey: mx = float(np.percentile(rgb[mask].max(-1), 99.97))
    else:
        mx = float(np.percentile(rgb[mask][:, 1], 99.98)); m = rgb[mask].mean(0); d = eps * .3 * m / max(m[1], 1e-9); rat = lambda x, k: np.log((x[..., k] + d[k]) / (x[..., 1] + d[1]))
        c = []; q = rgb[mask]
        for k in (0, 2): lo, hi = np.percentile(rat(q, k), [.02, 99.98]); c += [float(lo), float(max(hi - lo, .05))]
        J['c'] = c
    K = math.log(1 + mx / eps); J.update(eps=eps, K=K, max=mx)
    for x, r in ((rgb, R), (half, R // 2)):
        if grey: e = (np.log1p(np.minimum(x, mx) / eps) / K).mean(-1)
        else: e = np.stack([(rat(x, 0) - c[0]) / c[1], np.log1p(np.minimum(x[..., 1], mx) / eps) / K, (rat(x, 2) - c[2]) / c[3]], -1)
        u = np.clip(e * 255 + .5 + (rng.random(e.shape) - .5) * .9, 0, 255).astype(np.uint8); Image.fromarray(u).save(f'out/{name}_{r}.png', compress_level=1)
    json.dump(J, open(f'out/{name}.json', 'w')); log(name, J)
if __name__ == '__main__':
    if SET == 'A':
        sky, mask = mean('A'); good = okmask(sky, mask); ind, _ = mean('I'); save('A', clean(sky, good, mask) + clean(ind, good, mask), mask)
        d, _ = mean('S'); save('S', settle(d / np.array([1, .80, .58], np.float32), good, mask), mask, True)
    else: rgb, mask = mean(SET); good = okmask(rgb, mask); save(SET, clean(rgb, good, mask), mask)
