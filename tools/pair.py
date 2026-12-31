# Сведение света после перестановки: из честных карт каждого состояния (exact.py) в поправки, которые складываются в телефоне.
# Поправка сочетания — то, чего не хватает сумме поправок его частей, поэтому для каждого посчитанного состояния итог совпадает с расчётом.
# python tools/pair.py <карта A|S|B|L|C> <папка E и O> <карты сайта> → out/p_*.webp, out/pt_<карта>.json, out/rep_<карта>.txt
import glob, cv2, sys, os, io, json, re, time, hashlib, itertools, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
from scipy.ndimage import label, distance_transform_edt, find_objects
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import splu
sys.path.insert(0, 'tools'); from states import States, Geo
KEY, SRC, LM = sys.argv[1:4]; CH = 1 if KEY == 'S' else 3; T = 16; t0 = time.time(); Image.MAX_IMAGE_PIXELS = None; REP = open(f'out/rep_{KEY}.txt', 'w', encoding='utf8') if os.makedirs('out', exist_ok=True) is None else None
def log(*a): s = f'{time.time()-t0:.0f} с ' + ' '.join(map(str, a)); print(s, flush=True); REP.write(s + '\n'); REP.flush()
S = States(); I = S.I; ss = lambda v: (lambda u: u * u * (3 - 2 * u))(np.clip(v, 0, 1)); have = lambda st, a: os.path.exists(f'{SRC}/E_{st}@{a}_{KEY}.npz')
ALIAS = {'b0': ('g0', 'g3', 'g4'), 'b0_b1': ('g0', 'g3', 'g4', 'b1'), 'b0_b2': ('g0', 'g3', 'g4', 'b2'), 'b0_d0': ('g0', 'g3', 'g4', 'd0'), 'b9': ('g0', 'g3', 'g4', 'b1', 'b2'), 'm9': ('s0', 's1', 's2'), 'i9': ('i0', 'i1', 'i2')}
ONE = ['g0', 'g3', 'g4', 'd0', 'b1', 'e0', 'b2', 's0', 's1', 's2', 's3', 'va', 'vb', 'vc', 'i0', 'i1', 'i2', 'xa', 'xb', 'xc']; GI = {g: json.load(open(f'{SRC}/O_{g}.json')) for g in ONE + ['n'] if os.path.exists(f'{SRC}/O_{g}.json')}
parts = lambda st: ALIAS.get(st) or tuple(st.split('_')); LIST = [q for q in open('combo/list.txt').read().split()] + ['b0', 'm9', 'i9', 'i0_i1', 'i0_i2', 'i1_i2']; MULTI = sorted({q for q in LIST if len(parts(q)) > 1}, key=lambda q: (len(parts(q)) + (q == 'b0_d0') * .5, ('b1' in parts(q)) + ('b2' in parts(q)), q))  # d0 — диван без тумбы с лентой: считается раньше b1, где лента уже ушла
TV_ = KEY == 'L'
REF = lambda st: 'open' if st[0] == 'i' else 'v' + st[1] if st[0] == 'x' else 'base'
def kin(k):  # вещь и всё, на чём она стоит
    o = []
    while k in I: o.append(k); k = I[k].get('par')
    return o
def allowed(st): return {k: set(L) for k, L in S.parts(st)} if '_' in st and st not in ALIAS else {g: set(GI[g]) for g in parts(st)}  # какие вещи каждой группы в этом состоянии и правда изменились
hit = lambda k, W: any(q in W for q in kin(k[1:])) if k[0] == '^' else k in W  # «^вещь»: убрана сама или вместе с опорой
# что изменилось в состоянии: вещь, ушедшая вместе с опорой, отдельно не считается
def wants(st):
    if st == 'n': return {k for k in S.big | S.small if not I[k].get('par')}
    L = set().union(*allowed(st).values()); return {k for k in L if '~' in k or not any(q in L for q in kin(k)[1:])}
for a_, b_ in (('g3_b2', 'b2_g3'), ('g4_b2', 'b2_g4')):  # одно и то же сочетание, посчитанное под другим именем
    for f_ in glob.glob(f'{SRC}/E_{a_}@*'): os.replace(f_, f_.replace(a_, b_))
DEC = lambda p: (lambda a: a[..., 1:2] if CH == 1 else a)(np.asarray(Image.open(p).convert('RGB')))
def area(n):
    M = np.zeros((n, T), np.float32)
    for i in range(n):
        a, b = i * T / n, (i + 1) * T / n
        for j in range(T): M[i, j] = max(0, min(b, j + 1) - max(a, j)) / (b - a)
    return M
AR = {12: area(12), 8: area(8)}; UP = np.array([[max(0, 1 - abs(min(max((i + .5) / 2 - .5, 0), 7) - j)) for j in range(8)] for i in range(T)], np.float32); BY = np.tile((np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + .5) / 16, (4, 4)); PT = {}; ex = ThreadPoolExecutor(os.cpu_count()); jobs = []; tot = {}
blur = lambda v, s: cv2.GaussianBlur(v, (0, 0), s)
class Atlas:
    def __init__(s, a):
        s.a = a; s.R = R = 4096 if a == 1 else 2048; s.G = R // T; s.N = R // 2; s.at2 = lambda v: np.kron(v, np.ones((2, 2), v.dtype))
        if a == 1: s.new = (DEC(f'{LM}/old_{KEY}.png') + DEC(f'{LM}/del_{KEY}.png')).astype(np.float32)
        else: s.new = DEC(f'{LM}/L2_raw.webp' if KEY == 'L' and os.path.exists(f'{LM}/L2_raw.webp') else f'{LM}/{KEY}2_2048.webp').astype(np.float32)
        s.E = {}; s.full = np.zeros((R, R), bool); s.O = {}; s.U = {}; s.ref = {}
        for st in (['base'] if a == 1 else ['base', 'open', 'va', 'vb', 'vc']):
            if have(st, a): s.full |= s.load(st)[1]
        s.lab, _ = label(s.full, np.ones((3, 3))); d, (iy, ix) = distance_transform_edt(~s.full, return_indices=True); s.pad = np.nonzero((d > 0) & (d <= 7)); s.pn = iy[s.pad], ix[s.pad]; s.q4 = s.lab.reshape(R // 4, 4, R // 4, 4).max((1, 3)); log('атлас', a, 'занято', round(float(s.full.mean()), 3))
        G = Geo(S); src = open('tools/finish_state.py', encoding='utf8').read(); i = src.index('def raster('); ns = {'np': np}; exec(src[i:src.index('\nss = ', i)], ns); k = (G.at2 == (a == 2)) & (G.cls < 3); q = G.T[k]; c_ = q['p'].mean(1) + q['n'][:, 0].astype(np.float32) / 127 * .06; x_, z_ = c_[:, 0], c_[:, 2]
        rt = np.where((x_ < 1.12) & (z_ > 3.1), 4, np.where((z_ < 2.15) & (x_ > 4.3), 1, np.where((x_ < 4.3) & (z_ < 3.2), 0, np.where((z_ < 3.95) & (x_ > 4.3), 2, 3)))).astype(np.uint8); t = ns['raster'](q['uv'].astype(np.float64) / 65535 * s.N, s.N); rm = np.full((s.N, s.N), 255, np.uint8); rm[t[4], t[3]] = rt[t[0]]; dd, (iy, ix) = distance_transform_edt(rm == 255, return_indices=True); s.rm = np.where(dd < 6, rm[iy, ix], 255); del q, t, c_
        if a == 2:  # основа второго атласа складывается так же, как в расчёте: ковры, открытые шкафы, предметы на замену
            s.addm = {}
            for v in ('va', 'vb', 'vc'): k = G.isin(S.new[v]) & G.at2 & (G.cls < 3); t = ns['raster'](G.T['uv'][k].astype(np.float64) / 65535 * R, R); z = np.zeros((R, R), bool); z[t[4], t[3]] = True; s.addm[v] = z
            s.selfid = {}
            for v in ('va', 'vb', 'vc'):
                z = np.full((R, R), 255, np.uint8)
                for j, q_ in enumerate(GI.get(v, [])): k = G.isin(({q_} | set(S.desc(q_))) & set(S.new[v])) & G.at2 & (G.cls < 3); t = ns['raster'](G.T['uv'][k].astype(np.float64) / 65535 * R, R) if k.any() else None; (z.__setitem__((t[4], t[3]), j) if t is not None else None)
                s.selfid[v] = z.reshape(s.N, 2, s.N, 2).min((1, 3)).ravel()
            if KEY == 'L':  # задняя стенка шкафа прихожей: луч подсветки сквозь щель открытой двери, tools/spot.py
                k = G.isin(['hall_w']) & G.at2 & (np.ptp(G.T['p'][..., 2], axis=1) < .004) & (np.abs(G.T['p'][..., 2].mean(1) - 3.85) < .006); q = G.T[k]; t, B, C, x, y = ns['raster'](q['uv'].astype(np.float64) / 65535 * R, R); w = lambda c: q['p'][t, 0, c] * (1 - B - C) + q['p'][t, 1, c] * B + q['p'][t, 2, c] * C; X, Y = w(0), w(1); z = (X > 5.5) & (X < 6.06) & (Y > 1.3) & (Y < 1.64); s.spot = np.zeros((R, R), bool); s.spot[y[z], x[z]] = True; log('пятно в шкафу', int(s.spot.sum()))
        del G
    LAMP = {'ward': ('bed', 1), 'tvs': ('liv', 0), 'bar': ('liv', 2), 'key': ('hall', 2)}
    def lost(s, st): g = S.gone(st) if st not in ('base', 'open') else set(); al = {I[k]['alt'] for k in S.add(st)}; return [s.LAMP[k] for k in s.LAMP if k in g and k not in al]
    def left(s, st):  # какая доля подсветки осталась
        if not hasattr(s, 'fr'):
            g = json.load(open(f'{LM}/apt.json', encoding='utf8')); b = open(f'{LM}/apt.bin', 'rb').read(); im = Image.new('L', (s.R // 2, s.R // 2), 0); dr = ImageDraw.Draw(im); Z = {'kit': 'liv', 'out': 'liv'}; s.zn = ['', 'bed', 'bath', 'hall', 'liv', 'log', 'ice']
            for m in g['meshes']:
                if m.get('lm') != 1: continue
                L = np.frombuffer(b, np.uint16, m['vc'] * 2, m['l']).reshape(-1, 2) / 65535 * (s.R // 2) - .5; X = np.frombuffer(b, np.uint32 if m['w'] == 4 else np.uint16, m['ic'], m['i']).reshape(-1, 3).astype(np.int64); c = s.zn.index(Z.get(m['room'], m['room']))
                for t in L[X].reshape(-1, 6).tolist(): dr.polygon(t, fill=c, outline=c)
            f = cv2.resize(np.asarray(Image.open(f'{LM}/fr_L_2048.webp').convert('RGB')), (s.R, s.R), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255; s.room_ = s.at2(np.asarray(im)); s.fr = np.stack([np.maximum(1 - f[..., 0] - f[..., 1], 0), f[..., 0], f[..., 1]], -1)
        o = np.ones((s.R, s.R), np.float32)
        for z, g in s.lost(st): k = s.room_ == s.zn.index(z); o[k] -= s.fr[..., g][k]
        return np.maximum(o, .01)
    def load(s, st):
        if getattr(s, 'last', ('',))[0] != st: s.last = st, s.load_(st)
        v, m, e = s.last[1]; return v.copy(), m, e
    def load_(s, st): return s.read(st)
    def dim(s, st):  # на сколько темнеет готовая карта, когда вещь уносит с собой свою ленту
        j = json.load(open(f'{LM}/L.json')); g = np.maximum(s.new[..., 1], 0); l = np.expm1(g / 255 * j['K']) * (s.left(st) if isinstance(st, str) else st); o = np.zeros_like(s.new); o[..., 1] = np.where(s.full, np.log1p(l) / j['K'] * 255 - g, 0); return o  # крайние каналы — оттенок, их не гасим
    def unit(s, n, D, L): D = np.concatenate([D[..., :CH], np.zeros((s.R, s.R, 1), np.float32)], -1); s.pads(D); t = s.tiles(D, .8); log(n, s.a, 'плиток', len(t)); (s.U.__setitem__(n, dict(t=t, x=s.cut(D, t).astype(np.float16), c=np.zeros((len(t), 8, 8, 2), np.int32), w=np.ones((len(t), 8, 8), np.float32), L=[L])) if len(t) else None)
    def grow(s, v, got, zone):  # продолжить значение внутрь закрытых мест того же куска и сгладить
        d, (iy, ix) = distance_transform_edt(~got, return_indices=True); k = zone & ~got & (s.lab[iy, ix] == s.lab) & (s.lab > 0); o = np.where(got, v, np.where(k, v[iy, ix], 0)); g = (got | k).astype(np.float32); return np.where(g > 0, blur(o * g, 4.) / np.maximum(blur(g, 4.), 1e-3), 0).astype(np.float32)
    def leds2(s):  # ковры и предметы на замену: сколько света приходит на них от каждой ленты, видно по расчётам без вещи-носителя
        if KEY != 'L' or s.a != 2: return
        ALT = s.addm['va'] | s.addm['vb'] | s.addm['vc']; RM = s.at2(s.rm)
        for k, src in {'tvs': ['va_b1', 'b1', 'vb_b1', 'vc_b1'], 'bar': ['b2', 'va_b2', 'vb_b2'], 'ward': ['b2', 'va_b2', 'vb_b2', 'vc_b2'], 'key': ['s1']}.items():
            zone = s.full & (RM == room(k)); v = np.zeros((s.R, s.R), np.float32); got = np.zeros((s.R, s.R), bool)
            for st in src:
                rf = {'b1': 'd0', 'vb_b1': 'vb_d0', 'vc_b1': 'vc_d0'}.get(st) or (parts(st)[0] if st[0] == 'v' else 'base')
                if not have(st, 2) or not have(rf, 2) or k not in S.gone(st) or any(I[q].get('alt') == k for q in S.add(st)): log('нет', k, st); continue
                cE, mE, eE = s.load(st); cB, mB, _ = s.load(rf); z = zone & mE & mB & eE & ~got & (s.addm[rf[:2]] | (~ALT & (st == 'va_b1')) if rf[0] == 'v' else ~ALT); v[z] = np.minimum(cE[..., 1] - cB[..., 1], 0)[z]; got |= z
            if not got.any(): continue
            v = s.grow(v, got, zone & ~ALT); h = got & ALT; v = np.where(zone & ALT & ~got, v[h].mean() if h.any() else 0, v); D = np.zeros((s.R, s.R, CH), np.float32); D[..., 1] = v; log(k, 'на коврах и заменах', round(float(v[zone].mean()), 1)); s.unit('led-' + k, D, ('^' + k,))
    def leds3(s):  # обе ленты гостиной сразу
        if KEY != 'L' or s.a != 2 or not have('b1_b2', 2): return
        ALT = s.addm['va'] | s.addm['vb'] | s.addm['vc']; zone = s.full & (s.at2(s.rm) == 3); D, m = s.diff('b1_b2', True); q = (D - s.total('b1_b2'))[..., 1]; got = zone & m & ~ALT & s.load('b1_b2')[2]
        if not got.any(): return
        v = s.grow(q, got, zone & ~ALT); v = np.where(zone & ALT, v[got].mean(), v); D = np.zeros((s.R, s.R, CH), np.float32); D[..., 1] = v; s.unit('led-bar-tvs', D, ('^bar', '^tvs'))
    def leds(s):  # пары лент одной комнаты: вместе темнеет не так, как по одной
        if KEY != 'L' or s.a != 1: return
        s.left('base'); one = {}; put = s.unit
        def rest(ks): o = np.ones((s.R, s.R), np.float32); [o.__setitem__(m_, o[m_] - s.fr[..., g][m_]) for z, g in ks for m_ in [s.room_ == s.zn.index(z)]]; return np.maximum(o, .01)
        for k, zg in s.LAMP.items(): one[k] = s.dim(rest([zg])); put('led-' + k, one[k], ('^' + k,))
        for a, b in itertools.combinations(s.LAMP, 2):
            if s.LAMP[a][0] == s.LAMP[b][0]: put(f'led-{a}-{b}', s.dim(rest([s.LAMP[a], s.LAMP[b]])) - one[a] - one[b], tuple(sorted(('^' + a, '^' + b))))
    def read(s, st):
        z = np.load(f'{SRC}/E_{st}@{s.a}_{KEY}.npz'); R = s.R; i = z['i']; v = np.zeros((R * R, CH), np.float32); v[i] = z['v'].astype(np.float32) / 16; m = np.zeros(R * R, bool); m[i] = True; e = np.zeros(R * R, bool); e[i] = np.unpackbits(z['s'])[:len(i)] > 0; return v.reshape(R, R, CH), m.reshape(R, R), e.reshape(R, R)
    def base(s, st):
        r = REF(st)
        if s.a == 2 and r == 'base':
            r = 'mix'
            if r not in s.ref:
                v = np.zeros((s.R, s.R, CH), np.float32); m = np.zeros((s.R, s.R), bool); e = m.copy()
                for q in ('base', 'va', 'vb', 'vc'):
                    if have(q, 2): x, mm, ee = s.load(q); mm = mm & s.addm[q] if q != 'base' else mm; v[mm] = x[mm]; m |= mm; e = np.where(mm, ee, e)
                s.ref[r] = v, m, e
        elif r not in s.ref: s.ref[r] = s.load(r)
        return s.ref[r]
    # закрытые места: разница продолжается внутрь плавно от краёв (уравнение Лапласа на сетке вчетверо крупнее)
    def fill(s, D, U, K):
        if not U.any(): return D
        R = s.R; q = R // 4; box = lambda v: cv2.resize(v, (q, q), interpolation=cv2.INTER_AREA); k = box(K.astype(np.float32)); u = box(U.astype(np.float32)); un = (u > 0) & (k < .25); D4 = np.stack([box(np.ascontiguousarray(D[..., c] * K)) for c in range(D.shape[2])], -1) / np.maximum(k, 1e-3)[..., None]; un = un & (s.q4 > 0); L, n = label(un)
        kn = (k >= .25); big = np.abs(D4).max(-1) * kn; near = cv2.dilate(np.where(big > 1, 1, 0).astype(np.uint8), np.ones((3, 3), np.uint8)) > 0; use = np.unique(L[un & near]); un &= np.isin(L, use[use > 0]); X = D4 * kn[..., None]
        if un.any():
            ix = np.full((q, q), -1); y, x = np.nonzero(un); m = len(y); ix[y, x] = np.arange(m); dg = np.zeros(m); I_, J_, rhs = [], [], np.zeros((m, D.shape[2])); l0 = s.q4[y, x]
            for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                yy, xx = np.clip(y + dy, 0, q - 1), np.clip(x + dx, 0, q - 1); same = s.q4[yy, xx] == l0; a = same & un[yy, xx] & ((yy != y) | (xx != x)); b = same & kn[yy, xx] & ~un[yy, xx]; I_.append(np.nonzero(a)[0]); J_.append(ix[yy[a], xx[a]]); dg += a + b; np.add.at(rhs, np.nonzero(b)[0], D4[yy[b], xx[b]])
            I_, J_ = np.concatenate(I_), np.concatenate(J_); A = coo_matrix((np.concatenate([-np.ones(len(I_)), dg + 1e-4]), (np.concatenate([I_, np.arange(m)]), np.concatenate([J_, np.arange(m)]))), (m, m)).tocsc(); lu = splu(A, permc_spec='MMD_AT_PLUS_A'); X[y, x] = np.stack([lu.solve(rhs[:, c]) for c in range(D.shape[2])], -1)
        # узкие закрытые места (крайний тексель стены в углу) берут значение соседей всегда, даже если крупных закрытых мест нет
        w = (kn | un).astype(np.float32); up = lambda v: cv2.resize(v, (R, R), interpolation=cv2.INTER_LINEAR); wn = up(w); z = U & (np.repeat(np.repeat(un, 4, 0), 4, 1) | (wn > .3))
        for c in range(D.shape[2]): f = up(np.ascontiguousarray(X[..., c] * w)) / np.maximum(wn, 1e-3); D[..., c][z] = f[z]
        return D
    def force(s, q, k):
        w = np.maximum(blur(k.astype(np.float32), 3.), 1e-3); w1 = np.maximum(blur(k.astype(np.float32), 1.5), 1e-3); f = lambda v: np.maximum(np.abs(blur(v * k, 3.)) / w, .45 * blur(np.abs(v) * k, 1.5) / w1)
        return f(q[..., 0]) if CH == 1 else np.maximum(f(q[..., 1]), .4 * np.maximum(f(q[..., 0]), f(q[..., 2])))
    def hidden(s, cE, cB, m):  # места, закрытые вплотную и до, и после (стена за телевизором, когда убрали тумбу): там почти темно, разница — один шум
        if KEY == 'S': return np.zeros_like(m)
        b = lambda v, k, g=2.: blur(v * k, g) / np.maximum(blur(k.astype(np.float32), g), 1e-3); lim = 30 if TV_ else 45
        if not hasattr(s, 'RF'):  # самый светлый вариант каждой точки: так она выглядит, когда её открыли
            s.RF = np.full((s.R, s.R), -999., np.float32); keep = getattr(s, 'last', None)
            for q in ['base', 'open', *ONE, 'n', 'b9', 'm9', 'b0', 'i9']:
                if have(q, s.a): v, mq, eq = s.read(q); k = mq & eq; s.RF = np.maximum(s.RF, np.where(k, b(np.nan_to_num(v[..., 1]), k), -999.)); del v
            if keep: s.last = keep
        h = np.zeros_like(m)
        for g in (2., .8): vb, bb = b(cE[..., 1], m, g), b(cB[..., 1], m, g); h |= m & (s.RF - np.maximum(vb, bb) > lim) & (vb - bb < .35 * (s.RF - bb))  # второй проход ловит щели в пару текселей
        return cv2.morphologyEx(h.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8)).astype(bool) & m
    # насколько состояние отличается от готовой карты; последний слой — где итог должен совпасть с расчётом точно
    def diff(s, st, many):
        cE, mE, eE = s.load(st); cB, mB, eB = s.base(st); m = mE & mB; c = np.where(m[..., None], cE - cB - (dm := s.dim(st) if KEY == 'L' and s.a == 1 and not many and s.lost(st) else 0), 0); amp = np.abs(c[..., 0]) if CH == 1 else np.maximum(np.abs(c[..., 1]), .4 * np.maximum(np.abs(c[..., 0]), np.abs(c[..., 2]))); hid = s.hidden(np.nan_to_num(cE), np.nan_to_num(cB), m); s.hd = st, hid; seen = m & eE & ~hid
        g = 1 if many else ss((s.force(c, seen) - .7) / 1.1); am = blur(amp * seen, 2.) / np.maximum(blur(seen.astype(np.float32), 2.), 1e-3); z = ss((am - 2) / 4); op = cv2.dilate((seen & ~eB).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; op &= seen; soft = np.maximum(blur(op.astype(np.float32), 1.5), op); z = np.maximum(z, soft); g = np.maximum(g, soft) * np.ones_like(soft)
        if KEY == 'S': g = np.maximum(g * (cv2.dilate(amp * seen, np.ones((5, 5), np.uint8)) > 3), op)
        if s.a == 2 and REF(st) == 'open' or s.a == 2 and st[0] == 'x': z = np.where(op, 1, z * 0) if st[0] == 'x' else z
        if not many: s.T_ = c + dm + (cB - s.new) * z[..., None]
        D = np.zeros((s.R, s.R, CH + 1), np.float32); D[..., :CH] = c * g[..., None] + (cB - s.new) * z[..., None]; D[..., CH] = z; D[~seen] = 0; U = m & ~seen; D = s.fill(D, U, seen); return D, m
    def fade(s, q, m):  # посчитано только рядом с вещами: дальше по той же стене поправка продолжается и плавно сходит на нет, без границы на диагонали треугольника
        q[~m] = 0; no = s.full & ~m; H = s.R // 8; n4 = no.reshape(H, 8, H, 8).mean((1, 3)); h4 = (m & s.full).reshape(H, 8, H, 8).mean((1, 3)); l = s.q4.reshape(H, 2, H, 2).max((1, 3))
        if not no.any(): return q
        V = np.stack([cv2.resize(np.ascontiguousarray(q[..., c]), (H, H), interpolation=cv2.INTER_AREA) for c in range(q.shape[2])], -1) / np.maximum(h4, 1e-3)[..., None]; have = h4 >= .2; need = (n4 > .1) & ~have & (l > 0)
        if not np.abs(V[have]).max(initial=0) > 1: return q
        V[~have] = 0; d = np.where(have, 0, 999.).astype(np.float32); got = have.copy(); SH = [((slice(1, None), slice(None)), (slice(None, -1), slice(None))), ((slice(None, -1), slice(None)), (slice(1, None), slice(None))), ((slice(None), slice(1, None)), (slice(None), slice(None, -1))), ((slice(None), slice(None, -1)), (slice(None), slice(1, None)))]
        for k in range(1, 41):  # волна от края посчитанного, только внутри своего куска
            S_ = np.zeros_like(V); W_ = np.zeros((H, H), np.float32)
            for a, b in SH: z = got[b] & (l[a] == l[b]); S_[a] += V[b] * z[..., None]; W_[a] += z
            new = need & ~got & (W_ > 0)
            if not new.any(): break
            V[new] = S_[new] / W_[new][:, None]; d[new] = k; got |= new
        ext = got & ~have
        if not ext.any(): return q
        for _ in range(30):
            S_ = V.copy(); W_ = np.ones((H, H), np.float32)
            for a, b in SH: z = got[b] & (l[a] == l[b]); S_[a] += V[b] * z[..., None]; W_[a] += z
            V[ext] = (S_ / W_[..., None])[ext]
        V *= (1 - ss(d / 40))[..., None]; w = got.astype(np.float32); up = lambda v: cv2.resize(v, (s.R, s.R), interpolation=cv2.INTER_LINEAR); wn = up(w); z = no & np.kron(ext | have, np.ones((8, 8), bool)) & (wn > .05)
        for c in range(q.shape[2]): f = up(np.ascontiguousarray(V[..., c] * w)) / np.maximum(wn, 1e-3); q[..., c][z] = f[z]
        return q
    def own(s, g):
        if g not in s.O:
            z = np.load(f'{SRC}/O_{g}@{s.a}.npz'); W = np.full((s.N * s.N, 4), 255, np.uint8); W[:, 3] = 0; W[z['c']] = z[KEY]; d = np.full(s.N * s.N, 255, np.uint8); d[z['c']] = z['d']; no = W[:, 0].reshape(s.N, s.N) == 255; on = np.zeros(s.N * s.N, bool); on[z['c']] = True
            if s.a == 2 and g in s.selfid: f = s.selfid[g]; k = f != 255; W[k] = np.stack([f[k], f[k] * 0 + 255, f[k] * 0 + 255, f[k] * 0], 1); on |= k
            dd, (iy, ix) = distance_transform_edt(~on.reshape(s.N, s.N), return_indices=True); W = W.reshape(s.N, s.N, 4)[iy, ix]; W[dd > 5] = (255, 255, 255, 0); d = d.reshape(s.N, s.N)[iy, ix]; s.O[g] = W, d
        return s.O[g]
    def tiles(s, D, th): R, G = s.R, s.G; q = D[..., :CH]; return np.flatnonzero((np.abs(q).max(-1).reshape(G, T, G, T).max((1, 3)) >= th).ravel())
    def cut(s, X, t, n=T): ty, tx = np.divmod(t, s.G); return np.stack([X[y * n:y * n + n, x * n:x * n + n] for y, x in zip(ty.tolist(), tx.tolist())]) if len(t) else np.zeros((0, n, n) + X.shape[2:], X.dtype)
    def edge(s, gs, okk):  # 0 там, где у какой-то из групп рядом нет своей вещи, 1 в глубине общей области
        if not hasattr(s, 'cf'): s.cf = s.full.reshape(s.N, 2, s.N, 2).max((1, 3)); s.cl = s.lab.reshape(s.N, 2, s.N, 2).max((1, 3))
        live = np.ones((s.N, s.N), bool)
        for g in gs: W = s.own(g)[0]; ids = GI[g]; ok = np.array([i < len(ids) and (g == 'n' or ids[i] in okk[g]) for i in range(256)]); w = W[..., 2] / 255.; a, b = ok[W[..., 0]], ok[W[..., 1]]; v_ = np.where(W[..., 3] == 1, a & b, a * w + b * (1 - w)) > .004; live &= v_ | ~v_ & (W[..., 0] < len(ids)) & np.array([len(l) > 0 for l in s.spare(g, okk)] + [False] * 251)[s.rm]
        no = s.cf & ~live
        if not no.any(): return np.ones((s.N, s.N), np.float32)
        d, (iy, ix) = distance_transform_edt(~no, return_indices=True); return ss((np.where(s.cl[iy, ix] == s.cl, d, 99) - .5) / 8).astype(np.float32)
    def selves(s, st):
        gs = parts(st); vs = [g for g in gs if g[0] == 'v']
        if s.a != 2 or len(gs) != 2 or not vs or st == 'n': return None
        al = allowed(st); ix = np.full(s.N * s.N, 255, np.uint8); o = []
        for v in vs:
            for j, k in enumerate(GI[v]): ix[s.selfid[v] == j] = len(o); L = [q for g in gs if g != v for q in sorted(al[g]) if room(q) == room(k)]; o.append(tuple(sorted({k, *(q if '~' in q else '^' + q for q in L)})) if L and k in al[v] else None)
        return ix.reshape(s.N, s.N), o
    def rooms(s, st):  # крупные вещи и полные наборы: свет, который меняется во всей комнате, включается, когда из неё убрано всё перечисленное
        gs = parts(st)
        if s.a == 2 and any(g[0] == 'v' for g in gs): return s.selves(st)
        if st == 'n' or not (st in ALIAS or all(g[0] in 'gbdevs' for g in gs)) or 'n' not in GI or not os.path.exists(f'{SRC}/O_n@{s.a}.npz'): return None
        W = sorted(wants(st)); o = []
        for ids in GI['n']: r_ = room(ids[0]); L = [k for k in W if room(k) == r_]; o.append(tuple(k if '~' in k else '^' + k for k in L) if L and (len(gs) == 1 or sum(any(k in GI[g] for k in L) for g in gs) > 1) else tuple('^' + k for k in W) if st in ALIAS else None)
        return s.own('n')[0][..., 0], o
    # чьё сочетание отвечает за клетку: две самые вероятные комбинации вещей и доля первой
    def spare(s, g, okk): return [tuple('^' + k if '~' not in k else k for k in sorted(okk[g]) if room(k) == r_) for r_ in range(5)] if g != 'n' else [()] * 5
    def combos(s, gs, t, okk, st=None):
        opt = []; SP = {g: s.spare(g, okk) for g in gs}; RM = s.cut(s.rm, t, 8).reshape(-1)
        for g in gs:
            W = s.cut(s.own(g)[0], t, 8).reshape(-1, 4).astype(np.int64); w = W[:, 2] / 255.; both = W[:, 3] == 1; ids = GI[g]; ok = np.array([i < len(ids) and (g == 'n' or ids[i] in okk[g]) for i in range(256)]); a, b = ok[W[:, 0]], ok[W[:, 1]]; p0, p1 = np.where(both, a & b, a * w), np.where(both, 0, b * (1 - w)); fb = (W[:, 0] < len(ids)) & (p0 + p1 <= 1e-4) & np.array([len(l) > 0 for l in SP[g]] + [False] * 251)[RM]; opt.append([(np.where(fb, 200000 + RM, np.where(both, 65536 + W[:, 0] * 256 + W[:, 1], W[:, 0])), np.where(fb, 1., p0)), (W[:, 1], np.where(fb, 0, p1))])
        if len(gs) < 3:
            C = []; P = []
            for ch in itertools.product((0, 1), repeat=len(gs)): C.append(np.stack([opt[i][j][0] for i, j in enumerate(ch)], -1)); P.append(np.prod([opt[i][j][1] for i, j in enumerate(ch)], 0))
            C, P = np.stack(C, 1), np.stack(P, 1)
        else:  # групп много: лучшая комбинация и та, где заменена самая спорная вещь
            f = [[np.where(o[1][1] > o[0][1], o[1][q], o[0][q]) for q in (0, 1)] + [np.where(o[1][1] > o[0][1], o[0][q], o[1][q]) for q in (0, 1)] for o in opt]; ra = np.stack([x[3] / np.maximum(x[1], 1e-6) for x in f], -1); jx = ra.argmax(1); C0 = np.stack([x[0] for x in f], -1); P0 = np.prod([x[1] for x in f], 0); C1 = np.stack([np.where(jx == i, x[2], x[0]) for i, x in enumerate(f)], -1); C, P = np.stack([C0, C1], 1), np.stack([P0, P0 * ra.max(1)], 1)
        n, q, f = C.shape; M = C.reshape(-1, f); code = np.zeros(len(M), np.int64)
        for i in range(f): v, inv = np.unique(M[:, i], return_inverse=True); code = code * len(v) + inv
        _, fi, inv = np.unique(code, return_index=True, return_inverse=True); uq = M[fi]; inv = inv.reshape(n, q); lists = []; good = np.zeros(len(uq), bool)
        for i, row in enumerate(uq.tolist()):
            L = []
            for g, c in zip(gs, row): L += [GI[g][c]] if c < 256 and c < len(GI[g]) else [GI[g][x] for x in ((c - 65536) >> 8, (c - 65536) & 255) if x < len(GI[g])] if 65536 <= c < 200000 else list(SP[g][c - 200000]) if c >= 200000 else [None]
            if gs == ('n',) and L[0]: L = L[0]
            if TV_ and 'b1' in gs and None not in L and L and 'tvs' in okk.get('b1', ()) and not {'tvs', '^tvs'} & set(L): L = [*L, '^tvs']
            if TV_ and 'b2' in gs and None not in L and L and 'bar' in okk.get('b2', ()) and not {'bar', '^bar', 'ward', '^ward'} & set(L): L = [*L, '^bar']  # что меняет пропавшая лента бара, включается только вместе с баром
            good[i] = None not in L and len(L) > 0 and not any(q_ in L for k in L if '~' not in k for q_ in kin(k)[1:]); lists.append(tuple(sorted(set(L))) if good[i] else None)
        P = P * good[inv]; o = np.argsort(-P, 1)[:, :2]; p = np.take_along_axis(P, o, 1); c = np.take_along_axis(inv, o, 1)
        w = p[:, 0] / np.maximum(p.sum(1), 1e-9); dead = p[:, 0] <= 1e-4; c0 = np.where(dead, -1, c[:, 0]); c1 = np.where(dead | (p[:, 1] <= 1e-3), -1, c[:, 1]); w = np.where(c1 < 0, 1., w); f = s.cut(s.edge(gs, okk), t, 8).reshape(-1); rm = s.rooms('_'.join(gs) if st is None else st); lone = np.full(len(f), -1)
        if rm is not None: z = s.cut(rm[0], t, 8).reshape(-1).astype(np.int64); ln = np.array([len(lists) + i if i < len(rm[1]) and rm[1][i] else -1 for i in range(256)]); lone = ln[z]; lists += [l or None for l in rm[1]]
        low = (f < 1) & ~dead; c1 = np.where(low & (f < .999), lone, c1); w = np.where(low, w * f if rm is None else f, w); c0 = np.where(dead, lone, c0); c1 = np.where(dead, -1, c1); w = np.where(dead, 1., w)
        return np.stack([c0, c1], -1).reshape(-1, 8, 8, 2).astype(np.int32), w.reshape(-1, 8, 8).astype(np.float32), lists
    def share(s, u, W):  # доля поправки u в состоянии, где изменились вещи W
        c, w, L = s.U[u]['c'], s.U[u]['w'], s.U[u]['L']; on = np.array([l is not None and all(hit(k, W) for k in l) for l in L] + [False]); return on[c[..., 0]] * w + on[c[..., 1]] * (1 - w)
    def add(s, st, D, m, th, base=None):
        gs = parts(st) if st != 'n' else ('n',); t = s.tiles(D, th)
        if not len(t): log(st, s.a, 'пусто'); return
        c, w, L = s.combos(gs, t, allowed(st) if st != 'n' else {}, st); x = s.cut(D, t).astype(np.float16); dead = np.kron(c[..., 0] < 0, np.ones((1, 2, 2), bool)); x[dead] = 0; k = np.nonzero(np.abs(x[..., :CH]).max((1, 2, 3)) >= th)[0]
        if not len(k): log(st, s.a, 'пусто'); return
        s.U[st] = dict(t=t[k], x=x[k], c=c[k], w=w[k], L=L); log(st, s.a, 'плиток', len(k), 'сочетаний', len(L))
    def total(s, st, skip=()):  # что соберётся в телефоне из уже готовых поправок
        W = wants(st); X = np.zeros((s.R, s.R, CH + 1), np.float32); P = set(parts(st)) | ({'d0'} if 'b1' in parts(st) else set()) | ({'e0'} if 'b2' in parts(st) else set()) if st != 'n' else None
        for u, q in s.U.items():
            if u in skip or (P is not None and u[:3] != 'led' and not set(parts(u)) <= P): continue
            f = np.kron(s.share(u, W), np.ones((1, 2, 2), np.float32))[..., None]
            for i in np.nonzero(f.reshape(len(f), -1).max(1) > 0)[0]: y, x = divmod(int(q['t'][i]), s.G); X[y * T:y * T + T, x * T:x * T + T] += q['x'][i] * f[i]
        return X
    def run(s):
        s.leds(); s.leds2()
        for g in ONE:
            if not have(g, s.a) or not os.path.exists(f'{SRC}/O_{g}@{s.a}.npz'): continue
            if TV_ and REF(g) == 'base' and g[0] != 'v': D, m = s.diff(g, True); s.T_ = D[..., :CH].copy(); D[m] -= s.total(g)[m]; D *= ss((s.force(D, s.full & s.load(g)[2] & m) - .7) / 1.1)[..., None]
            else: D, m = s.diff(g, False)
            r = S.reach(g); d = s.own(g)[1].astype(np.float32) / 100 / min(r, 2.5); f = 1 - ss((d - (.8 if KEY == 'S' else .5)) / (.2 if KEY == 'S' else .5)); f = s.at2(f.astype(np.float32))[..., None]
            own_ = {room(k) for k in GI[g]}; RT = s.at2(s.rm); f = f * (~np.isin(RT, [r_ for r_ in range(5) if r_ not in own_]))[..., None] if g[0] in 'gbdev' and KEY != 'S' else f; far = s.fade(D[..., :CH] * (1 - f), m) if KEY != 'S' else 0
            for r_ in range(5):  # далеко от вещи остаётся плавная разница: её лента и отражённый свет по всей комнате
                c = [k for k in GI[g] if room(k) == r_] or ([{'g0': 'table' if r_ == 4 else 'bed', 'g3': 'stool0', 'g4': 'stool1', 'b1': 'sofa', 'd0': 'sofa', 'e0': 'spk', 'b2': 'bar'}.get(g) or max(GI[g], key=S.vol)] if g[0] in 'gbdev' else []); lamp = [k for k in c if TV_ and k in s.LAMP and g != 'd0']
                if KEY == 'S' or not c or not lamp and (g[0] not in 'gbdevs' or TV_ and g in ('b1', 'b2')): continue
                k = lamp[0] if lamp else max(c, key=S.vol); F = far * (RT == r_)[..., None]; s.calm(F, .9); s.unit(f"led-{g}{k.replace('~', 'v')}{RN[r_]}-far", F, (k if '~' in k else '^' + k,))
            D *= f; s.spotfix(g, D); s.calm(D, .9); s.pads(D); s.add(g, D, m, 1.); s.check(g, 'после поправки', s.T_ - s.total(g)[..., :CH], m, g)
        for st in MULTI:
            if not have(st, s.a) or any(p not in GI for p in parts(st)): continue
            if st == 'b1_b2': s.leds3()
            D, m = s.diff(st, True); s.spotfix(st, D); X = s.total(st); q = D - X; s.check(st, 'сумма частей', q, m, st); q = s.fade(q, m); am = s.force(q, s.full); q *= ss((am - 1.) / 1.6)[..., None]; s.calm(q, 1.3); q[~s.full] = 0; s.pads(q); s.add(st, q, m, 1.5)
            if st in s.U: s.check(st, 'после поправки', D - s.total(st), m, st)
        if have('n', s.a): D, m = s.diff('n', True); q = D - s.total('n'); s.check('n', 'сумма частей', q, m, 'n'); am = s.force(q, s.full); q *= ss((am - 1.) / 1.6)[..., None]; s.calm(q, 1.3); q[~s.full] = 0; s.pads(q); s.add('n', q, m, 1.5); s.check('n', 'после поправки', D - s.total('n'), m, 'n')
        for u in list(s.U): s.save(u)
        log('плавных плиток', s.cnt[0], 'из', s.cnt[1])
    def check(s, st, what, q, m, name):
        e = s.load(st)[2] & m; e = e & ~s.hd[1] if s.hd[0] == st else e; v = np.abs(q[..., 0 if CH == 1 else 1])[e]; _ = s.heat(st, q, e) if what[0] == 'п' and s.a == 1 and st in ('b0', 'b9', 'm9', 'g0_s0', 'b1_s0', 'b0_b2') else 0; log('   ', st, s.a, what, 'среднее', round(float(v.mean()), 2), '99%', round(float(np.percentile(v, 99)), 1), '>8:', f'{float((v > 8).mean()):.4f}'); s.where(st, q, e) if what[0] == 'п' and (v > 8).mean() > .012 else 0
    def where(s, st, q, e):  # у каких вещей поправка не дотянула и насколько там светло
        v = np.abs(q[..., 0 if CH == 1 else 1]); E = s.load(st)[0][..., 0 if CH == 1 else 1]; bad = e & (v > 8); o = []
        if s.a == 2: Z = [(GI[g][j], s.selfid[g] == j) for g in s.selfid for j in range(len(GI[g]))]
        else: W = s.own('n')[0][..., 0]; Z = [(str(GI['n'][j][:2]), W.ravel() == j) for j in range(len(GI['n']))]
        rest = np.ones(s.N * s.N, bool)
        for k, z in Z + [('прочее', None)]:
            z = rest if z is None else z; rest = rest & ~z if z is not rest else rest; m = s.at2(z.reshape(s.N, s.N)) & bad
            if m.sum() > 400: o.append((int(m.sum()), k, round(float(q[..., 0 if CH == 1 else 1][m].mean()), 1), round(float(E[m].mean()), 1), round(float(s.new[..., 0 if CH == 1 else 1][m].mean()), 1)))
        log('      где (точек, вещь, ошибка, расчёт, готовая карта):', sorted(o, reverse=True)[:8])
    def heat(s, st, q, e): v = np.where(e, np.clip(q[..., 0 if CH == 1 else 1] * 5 + 128, 1, 255), 0).astype(np.uint8); Image.fromarray(v[::3, ::3]).save(f'out/err_{KEY}_{st}.jpg', quality=70)
    def calm(s, D, lo):  # рябь расчёта в поправке не хранится: где отклонение от плавного света меньше порога, остаётся плавный свет
        if not hasattr(s, 'fw'): s.fw = np.maximum(blur(s.full.astype(np.float32), 2.5), 1e-3)
        for c in range(CH): v = D[..., c]; b = blur(v * s.full, 2.5) / s.fw; g = ss((blur(np.abs(v - b), 2.) - lo) / (lo * 1.3)); D[..., c] = np.where(s.full, b + (v - b) * g, 0)
    def pads(s, D): D[s.pad] = D[s.pn]
    def spotfix(s, st, D):
        if s.a == 2 and KEY == 'L' and st[0] == 'i': U = s.spot; K = s.full & ~(cv2.dilate(U.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0); D[U] = 0; s.fill(D, U, K)
    def corr(s, n):
        if not hasattr(s, 'C'): s.C = {}
        if n not in s.C:
            b = DEC(f'{LM}/{KEY}_{256 * n}.webp').astype(np.float32); R = s.R; v = s.new if n == 16 else np.concatenate([np.einsum('ij,ajbkc,lk->aiblc', AR[n], s.new[y:y + 256].reshape(16, T, s.G, T, CH), AR[n], optimize=True).reshape(16 * n, s.G * n, CH) for y in range(0, R, 256)]); s.C[n] = np.round(v - b).astype(np.int16)
        return s.C[n]
    def save(s, u):
        q = s.U[u]; t, x, c, w, L = (q[k] for k in ('t', 'x', 'c', 'w', 'L')); x = x.astype(np.float32); a = s.a; nm = u.replace('_', '')
        if a == 1 and len(t) > 300:  # части: крупные вещи по одной, остальное по комнатам
            lab_ = [None if l is None else re.sub(r'\W', '', l[0]) if len(parts(u)) == 1 and u[0] in 'gbv' else RN[room(l[0].lstrip('^!'))] for l in L] + [None]; names = sorted({k for k in lab_ if k}); lut = np.array([names.index(k) if k else -1 for k in lab_]); z = lut[c].reshape(len(t), -1); hi = z.max(1); lo = np.where(z < 0, 99, z).min(1); part = np.where(hi < 0, -1, np.where(lo == hi, hi, 98)); n_ = np.bincount(part[part >= 0], minlength=99); part = np.where((part >= 0) & (n_[np.maximum(part, 0)] < 250), 98, part); P = [(names[k] if k < 98 else 'mix', np.nonzero(part == k)[0]) for k in np.unique(part[part >= 0])]
        else: P = [('', np.arange(len(t)))]
        for name, ix in P:
            if not len(ix): continue
            L = [None if l is None else tuple('!' + k for k in l) if u[0] == 'x' and l[0][0] != '!' else l for l in L]; lim = .6 if len(parts(u)) == 1 else .75; v = x[ix]; q8 = np.einsum('ij,njkc,lk->nilc', AR[8], v[..., :CH], AR[8], optimize=True); er = v[..., :CH] - np.einsum('ij,njkc,lk->nilc', UP, q8, UP, optimize=True)
            if a == 1: C = s.corr(16); er += v[..., CH:] * np.stack([C[y * T:y * T + T, xx * T:xx * T + T] for y, xx in zip(*np.divmod(t[ix], s.G))])
            soft = ((er ** 2).mean((1, 2)).max(-1) < lim ** 2) & (np.abs(er).max((1, 2, 3)) < 3. * lim) & (np.abs(q8).max((1, 2, 3)) < 62); s.cnt = getattr(s, 'cnt', np.zeros(2, int)) + [int(soft.sum()), len(ix)]
            for easy, j, (ix, us) in [(e_, j, z_) for e_, ii in ((0, ix[~soft]), (1, ix[soft])) if len(ii) for j, z_ in enumerate(chunks(ii, c, L))]:
                key = (f'{nm}-{name}{j or ""}' if name or j else nm) + '-q' * easy; lut = np.full(len(L) + 1, 255, np.uint8); lut[us] = np.arange(len(us)); W = np.concatenate([lut[c[ix]], np.round(np.round(w[ix] * 16) * 255 / 16).astype(np.uint8)[..., None]], -1); n = len(ix); cols = int(np.ceil(np.sqrt(n))); rows = -(-n // cols); H = hashlib.md5(W.tobytes() + t[ix].tobytes())
                if easy:
                    d = np.clip(np.round(128 + 2 * np.einsum('ij,njkc,lk->nilc', AR[8], x[ix][..., :CH], AR[8], optimize=True)), 0, 255).astype(np.uint8); H.update(d.tobytes()); 
                for z in () if easy else ((16, 12, 8) if a == 1 else (16,)):
                    v = x[ix] if z == 16 else np.einsum('ij,njkc,lk->nilc', AR[z], x[ix], AR[z], optimize=True); d = v[..., :CH]
                    if a == 1: C = s.corr(z); d = d + v[..., CH:] * np.stack([C[y * z:y * z + z, xx * z:xx * z + z] for y, xx in zip(*np.divmod(t[ix], s.G))])
                    d = np.clip(np.floor(128 + d / 2 + BY[None, :z, :z, None]), 0, 255).astype(np.uint8); H.update(d.tobytes()); jobs.append((256 * z if a == 1 else 2048, ex.submit(sheet, d, cols, rows, f'p_{key}_{a}{KEY}_{256 * z if a == 1 else 2048}')))
                jobs.append((8 if easy else 0, ex.submit(sheet, W, cols, rows, f'p_{key}_{a}{KEY}_W', t[ix], d if easy else None))); PT[f'{key}@{a}{KEY}'] = dict(cols=cols, u=[list(L[k]) for k in us], h=H.hexdigest()[:8], **({'q': 1} if easy else {}))
def chunks(ix, c, L):  # в одном листе не больше 250 сочетаний
    o = [ix]
    while o:
        i = o.pop(0); us = np.unique(c[i]); us = us[us >= 0]; us = np.array(sorted(us.tolist(), key=lambda k: L[k]), np.int64)
        if len(us) > 250: o[:0] = [i[:len(i) // 2], i[len(i) // 2:]]
        else: yield i, us
RN = ['bed', 'bath', 'hall', 'liv', 'log']
def room(k):
    b = I[k]['b']; x, z = (b[0] + b[3]) / 2, (b[2] + b[5]) / 2; return 4 if x < 1.12 and z > 3.1 else 1 if z < 2.15 and x > 4.3 else 0 if x < 4.3 and z < 3.2 else 2 if z < 3.95 and x > 4.3 else 3
def grid(x, cols, rows, e): n, z = len(x), x.shape[1]; o = np.full((rows * cols, z, z, x.shape[-1]), e, np.uint8); o[:n] = x; o = o.reshape(rows, cols, z, z, -1).transpose(0, 2, 1, 3, 4).reshape(rows * z, cols * z, -1); return Image.fromarray(o[..., 0] if o.shape[-1] == 1 else o)
def sheet(x, cols, rows, name, t=None, d8=None):
    im = grid(x, cols, rows, 128 if t is None else 255); p = f'out/{name}.webp'
    if t is None: im.save(p, lossless=True, quality=90, method=5); return os.path.getsize(p)
    b = io.BytesIO(); im.save(b, 'webp', lossless=True, quality=90, method=5); d = np.diff(t, prepend=0); assert (d[1:] > 0).all(); v = bytearray(); p = f'out/{name}.bin'  # номера плиток: разности по 7 бит
    for k in d.tolist():
        while k > 127: v.append(k & 127 | 128); k >>= 7
        v.append(k)
    w = b.getvalue(); b = io.BytesIO()
    if d8 is not None: grid(d8, cols, rows, 128).save(b, 'webp', lossless=True, quality=90, method=5)
    open(p, 'wb').write(len(v).to_bytes(4, 'little') + len(w).to_bytes(4, 'little') + bytes(v) + w + b.getvalue()); return os.path.getsize(p)
for a in (1, 2): Atlas(a).run()
for r, j in jobs: tot[r] = tot.get(r, 0) + j.result()
json.dump(PT, open(f'out/pt_{KEY}.json', 'w'), separators=(',', ':')); log({k: f'{v/1e6:.2f} МБ' for k, v in tot.items()}, 'частей', len(PT))
