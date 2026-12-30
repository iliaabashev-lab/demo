# Сведение проходов после tools/bake_state.py. python tools/finish_state.py <что> <папка с проходами>
#   base:A | base:B | base:L | base:C — основные карты (A — вместе с солнцем S);  two — второй атлас: нутро шкафов и замены;
#   lamp:B | lamp:L — доли групп ламп;  <состояние> — заплатки: насколько меняется свет, когда вещь убрана или заменена.
import sys, glob, json, numpy as np
WHAT, SRC = sys.argv[1:3]; sys.argv = ['finish.py', WHAT, SRC]; sys.path.insert(0, 'tools')
import finish as F
from finish import clean, settle, save, log, label, binary_dilation, distance_transform_edt
from states import States, Geo
from PIL import Image
from scipy.ndimage import gaussian_filter, uniform_filter
SUN = np.array([1, .80, .58], np.float32); KEYS = 'ASBLC'
def mean(st, name, a, seeds='*'):
    f = sorted(sum((glob.glob(f'{SRC}/{st}.{name}@{a}_{s}.npz') for s in seeds), [])); x = None
    if not f: return None, None
    for p in f:
        z = np.load(p); R = int(z['r'])
        if x is None: x = np.zeros((R * R, 3), np.float32); m = np.zeros(R * R, bool); m[z['i']] = True
        x[z['i']] += z['v'].astype(np.float32) / 64
    log(st, name, a, 'проходов', len(f), 'текселей', int(m.sum())); return (x / len(f)).reshape(R, R, 3), m.reshape(R, R)
# тёмные тексели под примыкающими деталями: порог общий для всех состояний
def okmask(rgb, mask, dark=None):
    F._ob.clear(); lum = rgb.sum(-1); dark = float(np.percentile(lum[mask], 50) * .004) if dark is None else dark; good = mask & ~binary_dilation(mask & (lum <= dark), np.ones((3, 3)))
    lab, n = label(mask, np.ones((3, 3))); tot = np.bincount(lab.ravel(), minlength=n + 1); ok = np.bincount(lab[good], minlength=n + 1); d = ok < np.maximum(1, tot * .02); d[0] = False; return good | (d[lab] & mask), dark
def sets(st, SET, a, seeds='*', dark=None, mask=None):  # готовые карты одного расчёта: {A, S} или {B}, {L}, {C}
    first = 'A' if SET in 'AS' else SET; x, m = mean(st, first, a, seeds)
    if x is None: return {}, None, None
    if mask is not None: m = m & mask
    if first == 'A':
        ind, _ = mean(st, 'I', a, seeds); d, _ = mean(st, 'S', a, seeds); return {'A': (x, ind), 'S': (d / SUN,)}, m, dark
    return {SET: (x,)}, m, dark
def cook(raw, m, dark):
    k0 = 'A' if 'A' in raw else next(iter(raw)); good, dark = okmask(raw[k0][0], m, dark); o = {}
    for k, xs in raw.items(): o[k] = settle(xs[0], good, m) if k == 'S' else sum(clean(x, good, m) for x in xs)
    return o, dark
J = {}
def loadJ():
    for k in KEYS: J[k] = json.load(open(f'lm/{k}.json'))
def code(k, x):
    j = J[k]
    if k == 'S': return (np.log1p(np.minimum(x, j['max']) / j['eps']) / j['K']).mean(-1, keepdims=True) * 255
    c, d = j['c'], j['d']; g = x[..., 1] + d[1]; return np.stack([(np.log((x[..., 0] + d[0]) / g) - c[0]) / c[1], np.log1p(np.minimum(x[..., 1], j['max']) / j['eps']) / j['K'], (np.log((x[..., 2] + d[2]) / g) - c[2]) / c[3]], -1) * 255
def raster(q, R):
    out = []; lo = np.floor(q.min(1) - .5).astype(np.int64); hi = np.ceil(q.max(1) - .5).astype(np.int64); sz = hi - lo + 1; ct = sz[:, 0] * sz[:, 1]; cut = np.unique(np.concatenate([[0], np.searchsorted(np.cumsum(ct), np.arange(0, ct.sum() + 4e6, 4e6)), [len(q)]]))
    for s, e in zip(cut[:-1], cut[1:]):
        c = ct[s:e]; t = np.repeat(np.arange(s, e), c)
        if not len(t): continue
        k = np.arange(len(t)) - np.repeat(np.concatenate([[0], np.cumsum(c)[:-1]]), c); w = sz[t, 0]; x = lo[t, 0] + k % w; y = lo[t, 1] + k // w; a, u, v = q[t, 0], q[t, 1] - q[t, 0], q[t, 2] - q[t, 0]; D = u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]; D = np.where(abs(D) < 1e-9, 1e9, D); px, py = x + .5 - a[:, 0], y + .5 - a[:, 1]
        B = (px * v[:, 1] - py * v[:, 0]) / D; C = (u[:, 0] * py - u[:, 1] * px) / D; A_ = abs(D); m = np.minimum(np.minimum(B * A_ / np.maximum(np.hypot(v[:, 0], v[:, 1]), 1e-6), C * A_ / np.maximum(np.hypot(u[:, 0], u[:, 1]), 1e-6)), (1 - B - C) * A_ / np.maximum(np.hypot(u[:, 0] - v[:, 0], u[:, 1] - v[:, 1]), 1e-6))  # расстояние до края в текселях
        z = (m >= -.71) & (x >= 0) & (y >= 0) & (x < R) & (y < R); out.append((t[z], np.clip(B[z], 0, 1), np.clip(C[z], 0, 1), x[z], y[z], np.minimum(m[z], 0)))
    o = [np.concatenate([o[i] for o in out]) for i in range(6)]; k = np.argsort(o[5], kind='stable'); return [v[k] for v in o[:5]]  # точка внутри треугольника важнее точки у края
ss = lambda v: (lambda u: u * u * (3 - 2 * u))(np.clip(v, 0, 1))
def patch(st):
    loadJ(); S = States(); G = Geo(S); ref = S.ref(st); ch = S.changed(st)
    for a in S.atlases(st):
        R = 4096 if a == 1 else 2048; T = 16; raws = {}; mask = None
        _, tg, _ = G.plan(st)
        if a not in tg: continue
        full = np.zeros(R * R, bool); LIT = (G.cls < 3) & (G.at2 == (a == 2))  # всё, что занято в атласе: чужие куски не трогаем
        r_ = raster(G.T['uv'][LIT].astype(np.float64) / 65535 * R, R); full[r_[4] * R + r_[3]] = True; del r_
        q = G.T[tg[a]]; t, B, C, x, y = raster(q['uv'].astype(np.float64) / 65535 * R, R); P = q['p'].astype(np.float64); pos = np.full((R * R, 3), np.nan, np.float32); pos[y * R + x] = P[t, 0] * (1 - B - C)[:, None] + P[t, 1] * B[:, None] + P[t, 2] * C[:, None]; del t, B, C, x, y
        D = {}; m0 = None
        for SET in 'ABLC':
            e, me, _ = sets(st, SET, a, '12'); b, mb, _ = sets(ref, SET, a, '12')
            if me is None or mb is None: continue
            m = me & mb
            if not m.any(): continue
            F._ob.clear(); dk = J[SET].get('dark'); k0 = 'A' if 'A' in e else SET; ge, _ = okmask(e[k0][0], m, dk); gb, _ = okmask(b[k0][0], m, dk); F._ob.clear(); E, _ = cook(e, m, dk); F._ob.clear(); Bz, _ = cook(b, m, dk); iy, ix = distance_transform_edt(~m, return_distances=False, return_indices=True); g = np.arange(R * R); near = iy.astype(np.int64).ravel() * R + ix.ravel()
            use = m.ravel() | (~full & (np.maximum(abs(near // R - g // R), abs(near % R - g % R)) <= 4)); f = use.reshape(R, R, 1)
            for k in E:
                cE, cB = code(k, E[k]).astype(np.float32), code(k, Bz[k]).astype(np.float32); d = cE - cB
                if a == 1 and ref == 'base':  # за прижатой к стене вещью в основной карте не свет, а заливка от соседей: там разница берётся прямо до готовой карты
                    im = Image.open(f'lm/{k}_{R}.webp'); lm = np.asarray(im.convert('L') if k == 'S' else im.convert('RGB')).astype(np.float32).reshape(R, R, -1); up = ss((cE.max(-1) if k == 'S' else cE[..., 1]) / 14 - (np.minimum(cB, lm)[..., 0 if k == 'S' else 1] + 10) / 14); z = np.maximum(up, binary_dilation(m & ~gb, np.ones((3, 3)), 2)) * ge
                    z = np.clip(gaussian_filter(np.maximum(z, 0).astype(np.float32), 1.) * 1.35, 0, 1)[..., None] * (ge[..., None]); d = d + (cB - lm) * z; q = z[..., 0] > .9; log(st, k, 'за вещами', int(q.sum()), 'правка', float(np.abs((cB - lm)[q]).mean()) if q.any() else 0, 'осталось', float(np.abs((lm + d - cE)[q]).mean()) if q.any() else 0)
                d = np.where(f, d, 0)
                amp = np.abs(d).max(-1) if k == 'S' else np.maximum(np.abs(d[..., 1]), .4 * np.maximum(np.abs(d[..., 0]), np.abs(d[..., 2]))); w = gaussian_filter(f[..., 0].astype(np.float32), 2.5); amp = gaussian_filter(amp, 2.5) / np.maximum(w, 1e-3); lo, hi = (1.0, 2.6) if st in ('n', 'i9', 'm9') else (.5, 1.7); D[k] = d * ss((amp - lo) / (hi - lo))[..., None]
                if k == 'S': D[k] = np.where(np.abs(d) < 3, 0, D[k])
            m0 = m if m0 is None else m0 | m; log(st, a, SET, 'код', {k: float(np.abs(D[k]).max()) for k in E})
        if m0 is None: continue
        # чья тень: ближайшие вещи из списка и доля первой
        miss = np.isnan(pos[:, 0]); iy, ix = distance_transform_edt(miss.reshape(R, R), return_distances=False, return_indices=True); pos = pos[iy.astype(np.int64).ravel() * R + ix.ravel()]; hp = pos.reshape(R, R, 3)[::2, ::2].reshape(-1, 3); n3 = 3 if st in ('n', 'i9', 'm9') else 2
        dd = np.full((len(ch), len(hp)), 9, np.float32)
        for i, c in enumerate(ch):
            for q in (S.desc(c) if st[0] != 'v' else {c} | S.old(c)): bx = np.array(S.I[q]['b'], np.float32); dd[i] = np.minimum(dd[i], np.sqrt((np.maximum(np.maximum(bx[:3] - hp, hp - bx[3:]), 0) ** 2).sum(1)))
        o = np.argsort(dd, 0)[:n3]; v = np.take_along_axis(dd, o, 0); reach = S.reach(st); W = np.full((len(hp), 3), 255, np.uint8)
        for i in range(len(o)): W[:, i] = np.where(v[i] < (reach if st not in ('n', 'i9', 'm9') or i == 0 else 1.2), o[i], 255)
        if st not in ('n', 'i9', 'm9'): W[:, 2] = 255 if len(o) < 2 else np.round(255 * (.5 + .5 * ss((v[1] - v[0]) / (.35 * (v[0] + v[1]) + .02))))
        fall = np.ones(len(hp), np.float32) if st in ('n', 'i9', 'm9') else 1 - ss((v[0] / reach - .5) / .5); fall = np.kron(fall.reshape(R // 2, R // 2), np.ones((2, 2), np.float32))[..., None]
        amp = np.zeros((R, R), np.float32)
        for k in D: D[k] = np.round(D[k] * fall * 4).astype(np.int16); amp = np.maximum(amp, np.abs(D[k]).max(-1))
        ty, tx = np.nonzero(amp.reshape(R // T, T, R // T, T).max((1, 3)) >= 3); n = len(ty); cut = lambda x, s: np.stack([x[i * s:i * s + s, j * s:j * s + s] for i, j in zip(ty, tx)]) if n else np.zeros((0, s, s, x.shape[-1]), x.dtype)
        log(st, a, 'плиток', n, 'из', (R // T) ** 2); np.savez_compressed(f'out/{st}@{a}.npz', t=(ty * (R // T) + tx).astype(np.int32), ids=np.array(ch), W=cut(W.reshape(R // 2, R // 2, 3), T // 2), **{'D' + k: cut(D[k], T) for k in D})
if WHAT.startswith('base:'):
    SET = WHAT[5]; raw, mask, _ = sets('base', SET, 1)
    op, om, _ = sets('open', SET, 1)  # изнанка дверец и стенки шкафов видны только открытыми
    if om is not None:
        for k in raw:
            for x, y in zip(raw[k], op[k]): x[om & mask] = y[om & mask]
    o, dark = cook(raw, mask, None)
    for k in o:
        save(k, o[k], mask, k == 'S'); j = json.load(open(f'out/{k}.json')); j['dark'] = dark
        if k != 'S': m = o[k][mask].mean(0); j['d'] = (j['eps'] * .3 * m / max(m[1], 1e-9)).tolist()
        json.dump(j, open(f'out/{k}.json', 'w'))
elif WHAT == 'two':
    loadJ(); rng = np.random.default_rng(1)
    for SET in 'ABLC':
        acc = {}; M = None
        for st in ('base', 'open', 'va', 'vb', 'vc'):
            r, m, _ = sets(st, SET, 2)
            if m is None: continue
            if st[0] == 'v': S = States(); G = Geo(S); k = G.isin(S.new[st]) & G.at2 & (G.cls < 3); t = raster(G.T['uv'][k].astype(np.float64) / 65535 * 2048, 2048); z = np.zeros((2048, 2048), bool); z[t[4], t[3]] = True; m = m & z  # ковры на замену берутся из основного состояния
            if M is None: M = np.zeros_like(m); acc = {k: tuple(np.zeros_like(x) for x in xs) for k, xs in r.items()}
            for k in r:
                for x, y in zip(acc[k], r[k]): x[m] = y[m]
            M |= m
        F._ob.clear(); o, _ = cook(acc, M, J[SET]['dark'])
        for k in o: u = np.clip(code(k, o[k]) + .5 + (rng.random((2048, 2048, 1 if k == 'S' else 3)) - .5) * .9, 0, 255).astype(np.uint8); Image.fromarray(u[..., 0] if k == 'S' else u).save(f'out/{k}2_2048.png', compress_level=1); log(k, 'второй атлас', M.mean())
elif WHAT.startswith('lamp:'):  # доли групп ламп в общей карте: 0-я группа — остаток
    SET = WHAT[5]; n = 4 if SET == 'B' else 3; g = []
    for i in range(n): x, m = mean('lamp', f'{SET}{i}', 1); g.append(x)
    good, dk = okmask(sum(g), m); g = [clean(x, good, m).sum(-1) for x in g]; t = np.maximum(sum(g), 1e-9); o = np.zeros((*t.shape, 3), np.uint8)
    for i in range(1, n): o[..., i - 1] = np.clip(g[i] / t * 255 + .5, 0, 255)
    Image.fromarray(o).save(f'out/lamp_{SET}.png'); log('доли', [float((q / t)[m].mean()) for q in g])
else: patch(WHAT)
