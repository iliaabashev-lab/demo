# Заплатки света для убранных и заменённых вещей: из облачных разниц в листы плиток. python tools/patch.py <light из облака> <готовые карты, куда и пишем>
# pt.json — список плиток и вещей, p_<состояние>_<атлас>_<карта>_<размер>.webp — разница кода света (128 — ноль, шаг 2), _W — чья тень.
import cv2, sys, json, os, glob, time, re, hashlib, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from scipy.ndimage import gaussian_filter, uniform_filter, distance_transform_edt
src, lm = sys.argv[1:3]; T = 16; t0 = time.time(); log = lambda *a: print(f'{time.time()-t0:.0f} с', *a, flush=True); Image.MAX_IMAGE_PIXELS = None; I = json.load(open('bake/items.json'))['items']; PT = {}; tot = {}
for f in glob.glob(f'{lm}/p_*.webp'): os.remove(f)
ss = lambda v: (lambda u: u * u * (3 - 2 * u))(np.clip(v, 0, 1)); BY = np.tile((np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16, (4, 4))
def area(n):  # усреднение плитки 16 → n
    M = np.zeros((n, T), np.float32)
    for i in range(n):
        a, b = i * T / n, (i + 1) * T / n
        for j in range(T): M[i, j] = max(0, min(b, j + 1) - max(a, j)) / (b - a)
    return M
AR = {16: None, 12: area(12), 8: area(8)}; load = lambda p: {k: v for k, v in np.load(p, allow_pickle=True).items()}
over = np.maximum(np.asarray(Image.open(f'{lm}/S_4096.webp').convert('L')).astype(np.int16) - np.asarray(Image.open(f'{src}/S_4096.webp').convert('L')), 0)
ONLY = [int(q) for q in os.environ.get('ONLY', '').split(',') if q]; STS = os.environ.get('STS', '').split()  # проба: только такие размеры и состояния
# Основная карта после сжатия на резкой границе «тень за вещью — свет» отличается от точной, и после «убрать» там оставалась цветная полоска.
# Поэтому к разнице добавляется то, чего не хватает сжатой карте каждого размера. Размеры сводятся по плиткам, как и сами разницы.
COR = {}
def cor(c, s):
    if (c, s) not in COR:
        f = (lambda v: v[..., 1:2]) if c == 'S' else (lambda v: v); q = f(np.asarray(Image.open(f'{lm}/new_{c}.png').convert('RGB'))); b = f(np.asarray(Image.open(f'{lm}/{c}_{4096 * s // T}.webp').convert('RGB'))); o = np.empty(b.shape, np.int8); n = s // 4; M = np.eye(4, dtype=np.float32) if s == 16 else AR[s][:n, :4]
        for y in range(0, 1024, 64): o[y * n:(y + 64) * n] = np.clip(np.round(np.einsum('ij,ajbkc,lk->aiblc', M, q[y * 4:(y + 64) * 4].astype(np.float32).reshape(64, 4, 1024, 4, -1), M, optimize=True).reshape(64 * n, 1024 * n, -1) - b[y * n:(y + 64) * n]), -127, 127)
        COR[c, s] = o
    return COR[c, s]
# Солнце — резкая граница: на краю бывшей тени поправка складывается с картой другого размера и даёт светлый пунктир.
# Поэтому для каждого размера считается, сколько не хватает именно этому файлу до верного рисунка, а тонкие выбросы срезаются
def sunny(D, t):
    G = R // T; N = np.asarray(Image.open(f'{lm}/new_S.png').convert('RGB'))[..., 1].astype(np.float32); F = np.zeros_like(N); at = [(slice(q // G * T, q // G * T + T), slice(q % G * T, q % G * T + T)) for q in t.tolist()]
    for i, b in enumerate(at): F[b] = D[i, ..., 0]
    W = np.clip((cv2.blur(np.abs(F), (5, 5)) - 1) / 3, 0, 1); F += N; F = np.minimum(F, cv2.dilate(cv2.medianBlur(F, 5), np.ones((3, 3), np.uint8))); F, W = (np.stack([v[b] for b in at]) for v in (F, W))
    def at_size(s, x):
        B = np.asarray(Image.open(f'{lm}/S_{256 * s}.webp').convert('L')).astype(np.float32); f, w = (v if s == 16 else np.einsum('ij,njk,lk->nil', AR[s], v, AR[s], optimize=True) for v in (F, W)); b = np.stack([B[q // G * s:q // G * s + s, q % G * s:q % G * s + s] for q in t.tolist()]); return (x[..., 0] * (1 - w) + (f - b) * w)[..., None]
    return at_size
def spread(v, t, G, fill=0):  # плитки 8×8 на общий лист и обратно
    B = np.full((G * 8, G * 8) + v.shape[3:], fill, v.dtype); ty, tx = np.divmod(t.astype(np.int64), G)
    for i in range(len(t)): B[ty[i] * 8:ty[i] * 8 + 8, tx[i] * 8:tx[i] * 8 + 8] = v[i]
    return B, lambda q: np.stack([q[ty[i] * 8:ty[i] * 8 + 8, tx[i] * 8:tx[i] * 8 + 8] for i in range(len(t))])
def holes(W, t, G):  # одиночная дырка в «чья тень» давала точку на стене: берём хозяев соседа
    B, back = spread(W, t, G, 255); e = (B[..., 0] == 255) & (B[..., 1] == 255); z = e & (uniform_filter((~e).astype(np.float32), 3) > .6); iy, ix = distance_transform_edt(e, return_distances=False, return_indices=True); B[z] = B[iy[z], ix[z]]; return back(B)
# Чья тень складывается в клетке: две вещи, которые заметнее всего видны из этой точки поверхности. Сама поверхность, её основа и всё, что стоит на других вещах, не считаются.
# Облачный список «три ближайшие вещи» не годился: на ковре в нём были сам ковёр и подушки, и поправка ложилась кусками
GEO = {}
def cells(a, N, geo=os.environ.get('GEO', 'build_t22')):
    if a in GEO: return GEO[a]
    g = json.load(open(f'{geo}/apt.json', encoding='utf8')); b = open(f'{geo}/apt.bin', 'rb').read(); pos = np.full((N, N, 3), np.nan, np.float32); nrm = np.zeros((N, N, 3), np.float32); rec = np.full((N, N), -1, np.int32)
    for m in g['meshes']:
        if m['lm'] != a: continue
        n = m['vc']; P = np.frombuffer(b, np.uint16, n * 4, m['p']).reshape(-1, 4); L = np.frombuffer(b, np.uint16, n * 2, m['l']).reshape(-1, 2) / 65535 * N; X = np.frombuffer(b, np.uint32 if m['w'] == 4 else np.uint16, m['ic'], m['i']).reshape(-1, 3).astype(np.int64)
        w = (P[:, :3] * (8.4 / 65535) - .5).astype(np.float32)[X]; q = L[X]; pc = P[X[:, 0], 3].astype(np.int32) - 1; fn = np.cross(w[:, 1] - w[:, 0], w[:, 2] - w[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-12)
        lo = np.floor(q.min(1) - .5).astype(np.int64); hi = np.ceil(q.max(1) - .5).astype(np.int64); sz = hi - lo + 1; ct = sz[:, 0] * sz[:, 1]; cs = np.cumsum(ct); s0 = 0
        while s0 < len(ct):
            e0 = max(s0 + 1, int(np.searchsorted(cs, (cs[s0 - 1] if s0 else 0) + 3000000))); c = ct[s0:e0]; t = np.repeat(np.arange(s0, e0), c); k = np.arange(len(t)) - np.repeat(np.concatenate([[0], np.cumsum(c)[:-1]]), c); s0 = e0
            x = lo[t, 0] + k % sz[t, 0]; y = lo[t, 1] + k // sz[t, 0]; o, u, v = q[t, 0], q[t, 1] - q[t, 0], q[t, 2] - q[t, 0]; D = u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]; D = np.where(np.abs(D) < 1e-9, 1e9, D); px, py = x + .5 - o[:, 0], y + .5 - o[:, 1]
            B = (px * v[:, 1] - py * v[:, 0]) / D; C = (u[:, 0] * py - u[:, 1] * px) / D; z = (B >= -.6) & (C >= -.6) & (B + C <= 1.6) & (x >= 0) & (y >= 0) & (x < N) & (y < N); t, x, y, B, C = t[z], x[z], y[z], np.clip(B[z], 0, 1)[:, None], np.clip(C[z], 0, 1)[:, None]
            pos[y, x] = w[t, 0] * (1 - B - C) + w[t, 1] * B + w[t, 2] * C; nrm[y, x] = fn[t]; rec[y, x] = pc[t]
    no = rec < 0; iy, ix = distance_transform_edt(no, return_distances=False, return_indices=True); GEO[a] = pos[iy, ix], nrm[iy, ix], rec[iy, ix], [p.get('it') for p in g['pcs']]; return GEO[a]
def refine(W, t, G, st, ids, a):  # два хозяина каждой клетки и насколько они рядом
    N = G * 8; pos, nrm, rec, its = cells(a, N); ty, tx = np.divmod(t.astype(np.int64), G); yy = (ty[:, None, None] * 8 + np.arange(8)[None, :, None] + np.zeros((1, 1, 8), int)).ravel(); xx = (tx[:, None, None] * 8 + np.arange(8)[None, None, :] + np.zeros((1, 8, 1), int)).ravel()
    P, Nn, r = pos[yy, xx], nrm[yy, xx], rec[yy, xx]; s1, s2 = np.zeros(len(P), np.float32), np.zeros(len(P), np.float32); o1, o2 = np.full(len(P), 255, np.uint8), np.full(len(P), 255, np.uint8)
    def chain(k):
        c = set()
        while k in I: c.add(k); k = I[k].get('par')
        return c
    ch = [chain(k) for k in its]
    for j, k in enumerate(ids):
        if k not in I or 'b' not in I[k] or not (st[0] == 'i' or root(k, st)): continue
        b = np.array(I[k]['b'], np.float32); q = np.clip(P, b[:3], b[3:]) - P; d2 = (q * q).sum(1); c = np.clip(P, b[:3] * .75 + b[3:] * .25, b[:3] * .25 + b[3:] * .75) - P; cs = (c * Nn).sum(1) / np.sqrt((c * c).sum(1) + 1e-6); e = b[3:] - b[:3]
        s = np.sqrt(max(1e-4, float(e[0] * e[1] + e[1] * e[2] + e[0] * e[2]) / 3)) / (d2 + .02) * np.clip(np.abs(cs) * .8 + .2, 0, 1) * (cs > -.35); own = np.array([k in c_ for c_ in ch]); s[own[r]] = 0
        up = s > s1; s2 = np.where(up, s1, np.maximum(s2, s)); o2 = np.where(up, o1, np.where(s >= s2, j, o2)).astype(np.uint8); o1 = np.where(up, j, o1).astype(np.uint8); s1 = np.maximum(s1, s)
    # на втором атласе и у мелочей вещи меньше и ближе друг к другу
    k = ss((s2 - .5) / 1.0); no = s2 < .5; o2[no] = 255; o1[no] = 255; return np.stack([o1, o2, np.full_like(o1, 255)], -1).reshape(-1, 8, 8, 3), k.reshape(-1, 8, 8).astype(np.float32)
MID = {}
def sheet(x, cols, rows, name):
    n, s = len(x), x.shape[1]; o = np.full((rows * cols, s, s, x.shape[-1]), 255 if name.endswith('_W') else 128, np.uint8); o[:n] = x; o = o.reshape(rows, cols, s, s, -1).transpose(0, 2, 1, 3, 4).reshape(rows * s, cols * s, -1)
    p = f'{lm}/{name}.webp'; Image.fromarray(o[..., 0] if o.shape[-1] == 1 else o).save(p, lossless=True, quality=70, method=4); return os.path.getsize(p)
ALL = {'n': ('s0', 's1', 's2', 'b0', 'b1', 'b2'), 'i9': ('i0', 'i1', 'i2'), 'm9': ('s0', 's1', 's2')}  # убрано всё: вся квартира; всё из закрытых шкафов; все мелочи при стоящей мебели
SMALL = {str(k) for q in ('s0', 's1', 's2') for k in np.load(f'{src}/{q}@2.npz')['ids']} if os.path.exists(f'{src}/m9@1.npz') else set()
def root(k, st):  # вещь первой в цепочке: то, что стоит на ней, уходит вместе с ней и отдельно не считается
    k = I[k].get('par')
    while k and st == 'm9' and k not in SMALL: k = I[k].get('par')
    return not k
def total(z, R, all_):  # сумма простых заплаток в плитках общего состояния
    G = R // T; t = set(z['t'].tolist()); S = {}
    for st in ALL[all_]:
        p = f'{src}/{st}@{a_}.npz'
        if not os.path.exists(p): continue
        q = load(p); al = np.array([1. if st[0] == 'i' or root(k, all_) else 0. for k in q['ids']] + [0.] * (256 - len(q['ids'])), np.float32); w = q['W'][..., 2] / 255.; k = np.kron(al[q['W'][..., 0]] * w + al[q['W'][..., 1]] * (1 - w), np.ones((1, 2, 2), np.float32))[..., None]
        for i, tt in enumerate(q['t'].tolist()):
            for c in 'ASBLC':
                if 'D' + c in q: v = q['D' + c][i] / 4. * k[i]; S.setdefault(tt, {}); S[tt][c] = S[tt].get(c, 0) + v
    return S
def room(k):
    b = I[k]['b']; x, z_ = (b[0] + b[3]) / 2, (b[2] + b[5]) / 2
    if x < 1.12 and z_ > 3.1: return 'log'
    if z_ < 2.15 and x > 4.3: return 'bath'
    if x < 4.3 and z_ < 3.2: return 'bed'
    if z_ < 3.95 and x > 4.3: return 'hall'
    return 'kit' if x > 4.36 else 'liv'
def parts(st, W, ids, a):  # большие вещи по одной, остальное по комнатам; плитка с тенями из разных частей идёт в общую
    if st[0] == 'x' or len(W) < 400: return [('', np.arange(len(W)))]
    g = ids if st[0] == 'b' else [room(k) for k in ids]; names = sorted(set(g)); lut = np.full(256, -1); lut[:len(g)] = [names.index(q) for q in g]; q = W.reshape(len(W), -1, 3); o = lut[q[..., :3 if st in ALL else 2]]
    if st not in ALL: o = np.where(np.stack([q[..., 2] > 0, q[..., 2] < 255], -1), o, -1)
    o = o.reshape(len(W), -1); m = len(names); hi = o.max(1); lo = np.where(o < 0, 99, o).min(1); mid = ((o >= 0) & (o != hi[:, None]) & (o != lo[:, None])).any(1); part = np.where(hi < 0, -1, np.where(mid, m * m, np.minimum(lo, 98) * m + hi)); key = np.unique(part[part >= 0]); out = []; rest = []
    for q in key:
        ix = np.nonzero(part == q)[0]
        if len(ix) < 60 or q == m * m: rest.append(ix); continue
        x, y = names[q // m], names[q % m]; out.append((re.sub(r'\W', '', x if x == y else x + '.' + y) if x == y else re.sub(r'[^\w.]', '', x + '.' + y), ix))
    if rest: out.append(('mix', np.sort(np.concatenate(rest))))
    return out
files = sorted(glob.glob(f'{src}/*@[12].npz')); jobs = []; ex = ThreadPoolExecutor(max(3, (os.cpu_count() or 4) - 1))
for f in files:
    st, a_ = os.path.basename(f)[:-4].split('@'); a = int(a_); R = 4096 if a == 1 else 2048; G = R // T; z = load(f); t = z['t']; K = [c for c in 'ASBLC' if 'D' + c in z]; D = {c: z['D' + c].astype(np.float32) / 4 for c in K}; W = z['W']
    if STS and st not in STS: continue
    if st[0] in 'bs': W = holes(W, t, G)
    if st in ALL:  # в пустой квартире: чего не хватает сумме отдельных разниц
        S = total(z, R, st); base = {tt: i for i, tt in enumerate(t.tolist())}; al = sorted(tt for tt in set(base) | set(S) if tt in base); keep = []; 
        W, KP = refine(W, t, G, st, [str(k) for k in z['ids']], a)
        if st == 'n' and SMALL: ow = np.array([str(k) in SMALL for k in z['ids']] + [True] * (256 - len(z['ids']))); W = np.where(ow[W].all(-1)[..., None], np.uint8(255), W)  # где сошлись только мелочи, отвечает m9
        if st == 'n':  # где уже поправил замер «убраны мелочи», общий замер добавляет только остаток
            for tt in al:
                if (a, tt) in MID: S.setdefault(tt, {}); S[tt] = {c: S[tt].get(c, 0) + MID[a, tt].get(c, 0) for c in set(S[tt]) | set(MID[a, tt])}
        N = {c: [] for c in K}; RS = {c: np.zeros((len(al), T, T, D[c].shape[-1]), np.float32) for c in K}; ix = np.array([base[tt] for tt in al]); mag = np.zeros((len(al), T, T), np.float32)
        for n_, tt in enumerate(al):
            for c in K:
                r = D[c][base[tt]] - S.get(tt, {}).get(c, 0); q = gaussian_filter(np.abs(r).max(-1), 2., mode='nearest'); RS[c][n_] = r * ss((q - 1.5) / 2.5)[..., None]; mag[n_] = np.maximum(mag[n_], np.abs(RS[c][n_]).max(-1))
        KP = np.where((W[..., :2] != 255).all(-1), KP, 0); B_, back = spread(KP, t, G); PW = np.kron(back(cv2.GaussianBlur(B_, (0, 0), 1.2) * (B_ > 0)), np.ones((1, 2, 2), np.float32))[ix][..., None]; log(st, a, 'клеток с парой', int((KP > 0).sum()), 'сильных', int((KP > .9).sum()), 'поправка больше 6:', int((mag > 6).sum()), 'из них без пары:', int(((mag > 6) & (PW[..., 0] < .3)).sum()))
        for n_, tt in enumerate(al):
            r = {c: RS[c][n_] * PW[n_] for c in K}; m = max(np.abs(v).max() for v in r.values())
            if m >= 1.5:
                keep.append(base[tt])
                for c in K: N[c].append(r[c])
                if st == 'm9': MID[a, tt] = r
        del RS
        t = t[keep]; W = W[keep]; D = {c: np.array(v, np.float32).reshape(-1, T, T, 1 if c == 'S' else 3) for c, v in N.items()}
    if not len(t): log(st, a, 'пусто'); continue
    if a == 1 and 'S' in D: ov = np.stack([over[(q // G) * T:(q // G) * T + T, (q % G) * T:(q % G) * T + T] for q in t.tolist()])[..., None]; D['S'] = np.where(D['S'] > 0, np.maximum(D['S'] - ov, 0), D['S'])
    big = np.clip((gaussian_filter(np.abs(D['A'][..., 1]), (0, 1.5, 1.5), mode='nearest') - 8) / 16, 0, 1)[..., None] * (z['M'][..., None] if 'M' in z else 1) if a == 1 and st not in ALL and 'A' in D else None
    ids = [str(k) for k in z['ids']]; X = {c: {} for c in K}
    sun = sunny(D['S'], t) if a == 1 and st not in ALL and 'S' in D else None
    for c in K:
        if np.abs(D[c]).max() < 1: continue
        for s in ((16, 12, 8) if a == 1 else (16,)):
            if ONLY and a == 1 and R * s // T not in ONLY: continue
            x = D[c] if s == 16 else np.einsum('ij,njkc,lk->nilc', AR[s], D[c], AR[s], optimize=True)
            if c == 'S' and sun is not None: x = sun(s, x)
            if big is not None: C = cor(c, s); x = x + (big if s == 16 else np.einsum('ij,njkc,lk->nilc', AR[s], big, AR[s], optimize=True)) * np.stack([C[(q // G) * s:(q // G) * s + s, (q % G) * s:(q % G) * s + s] for q in t.tolist()])
            X[c][R * s // T] = np.clip(np.floor(128 + x / 2 + BY[None, :s, :s, None]), 0, 255).astype(np.uint8)
    # Состояние режется на части по вещам или комнатам: телефон качает только ту, где что-то изменилось
    for name, ix in parts(st, W, ids, a):
        w = W[ix]; tt = t[ix]; pos3 = st in ALL; own = w if pos3 else w[..., :2]; live = own != 255
        if not pos3: live = live & np.stack([w[..., 2] > 0, w[..., 2] < 255], -1)
        us = sorted(set(own[live].tolist())); lut = np.full(256, 255, np.uint8); lut[us] = np.arange(len(us)); w = np.concatenate([lut[own], w[..., 2:]], -1) if not pos3 else lut[own]
        n = len(tt); cols = int(np.ceil(np.sqrt(n))); rows = -(-n // cols); used = [c for c in K if X[c] and np.abs(D[c][ix]).max() >= 1]; key = f'{st}-{name}' if name else st; H = hashlib.md5()
        for c in used:
            for r, x in X[c].items(): H.update(x[ix].tobytes()); jobs.append((r, ex.submit(sheet, x[ix], cols, rows, f'p_{key}_{a}_{c}_{r}')))
        H.update(w.tobytes()); jobs.append((0, ex.submit(sheet, w, cols, rows, f'p_{key}_{a}_W'))); P = PT[f'{key}@{a}'] = {'grid': G, 'cols': cols, 'rows': rows, 'ids': [ids[k] for k in us], 'k': ''.join(used), 't': np.diff(tt, prepend=0).tolist(), 'd': 1, 'h': H.hexdigest()[:8]}
        if pos3: S = {frozenset(x for x in q if x != 255) for q in np.unique(w.reshape(-1, 3), axis=0).tolist()} - {frozenset()}; S = [q for q in S if not any(r < q for r in S if len(r) < len(q))]; P['u'] = sorted(sorted(q) for q in S)  # без единого полного сочетания эту заплатку можно не грузить
        log(key, a, 'плиток', n, ''.join(used), len(us))
    del X, sun
for r, j in jobs: tot[r] = tot.get(r, 0) + j.result()
json.dump(PT, open(f'{lm}/pt.json', 'w'), separators=(',', ':')); log({k: f'{v/1e6:.2f} МБ' for k, v in tot.items()}, 'pt.json', os.path.getsize(f'{lm}/pt.json') // 1024, 'КБ')
