# Свет за прижатыми вещами. Облако заливает закрытые места цветом ближайшего края, и после «убрать» на стене оставались полосы.
# Здесь такие места (tools/hid.mjs) заполняются плавно от освещённых краёв: и в основных картах, и в картах второго положения дверей, и в заплатках.
# python tools/under.py <геометрия> <готовые карты> — правит карты на месте; класс Under берёт tools/patch.py
import sys, json, os, time, numpy as np
from PIL import Image
from scipy.ndimage import label, find_objects, binary_dilation, binary_erosion, distance_transform_edt
from cv2 import medianBlur, dilate, blur as box3, GaussianBlur as blur, resize, INTER_LINEAR, connectedComponentsWithStats, morphologyEx, MORPH_OPEN, MORPH_CLOSE
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import splu
Image.MAX_IMAGE_PIXELS = None; R = 4096; KEYS = 'ABLCS'
class Fill:
    def __init__(s, H, cover, sub=False):  # H — неизвестное, cover — развёртка: из неё берутся края
        lab, n = label(H); s.parts = []; s.skip = 0
        for i, b in enumerate(find_objects(lab)):
            b = tuple(slice(max(0, q.start - 1), q.stop + 1) for q in b); me = lab[b] == i + 1; ok = cover[b] & ~H[b]; m = int(me.sum()); idx = np.full(me.shape, -1); idx[me] = np.arange(m); y, x = np.nonzero(me); dg = np.zeros(m); I, J, BI, BY, BX = [], [], [], [], []
            for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                yy, xx = y + dy, x + dx; z = (yy >= 0) & (xx >= 0) & (yy < me.shape[0]) & (xx < me.shape[1]); k = np.nonzero(z)[0]; yy, xx = yy[k], xx[k]; u = me[yy, xx]; I.append(k[u]); J.append(idx[yy[u], xx[u]]); e = ok[yy, xx]; BI.append(k[e]); BY.append(yy[e] + b[0].start); BX.append(xx[e] + b[1].start); np.add.at(dg, k[u | e], 1)
            BI, BY, BX = map(np.concatenate, (BI, BY, BX))
            if len(BI) < 3: s.skip += 1; continue
            I, J = np.concatenate(I), np.concatenate(J); A = coo_matrix((np.concatenate([-np.ones(len(I)), dg + 1e-9]), (np.concatenate([I, np.arange(m)]), np.concatenate([J, np.arange(m)]))), (m, m)).tocsc(); s.parts.append((y + b[0].start, x + b[1].start, splu(A), BI, BY, BX))
    def __call__(s, E):  # E — H×W×C, правится на месте
        for y, x, lu, BI, BY, BX in s.parts:
            for c in range(E.shape[2]): r = np.zeros(len(y)); np.add.at(r, BI, E[BY, BX, c]); E[y, x, c] = lu.solve(r)
        return E
def masks(lm):
    h = np.fromfile(f'{lm}/hid.bin', np.uint16).reshape(R, R); ids = json.load(open(f'{lm}/hid.json')); cover = h > 0
    for i, k in enumerate(ids):
        if k.startswith('rug') or k.startswith('mat'): h[h == i + 2] = 1  # под коврами пол посчитан как есть
    H = h > 1; return h, ids, cover, H, binary_dilation(H, np.ones((3, 3)), 2) & cover
rd = lambda p, k: (lambda a: a[..., 1:2] if k == 'S' else a)(np.asarray(Image.open(p).convert('RGB')))
I = json.load(open('bake/items.json'))['items']; FIX = {'ward': ('L', 1), 'tvs': ('L', 0), 'bar': ('L', 2), 'key': ('L', 2)}  # то же в frac.py; экран телевизора светит вперёд, стене за ним поправка не нужна
K9 = lambda n: np.ones((n, n), np.uint8)
cv2_open = lambda v, n: morphologyEx(v, MORPH_OPEN, K9(n)); cv2_close = lambda v, n: morphologyEx(v, MORPH_CLOSE, K9(n))
class Under:
    def __init__(s, lm):
        s.h, s.ids, s.cover, s.H, _ = masks(lm); s.old = {k: rd(f'{lm}/old_{k}.png', k) for k in KEYS}; s.new = {k: rd(f'{lm}/new_{k}.png', k) for k in KEYS}; s.box = {}
        for i, b in enumerate(find_objects(s.h.astype(np.int32))):
            if b is not None and i > 0: s.box[i - 1] = b
        z = np.load(f'{lm}/hidpos.npz'); s.q = {k: z[k] for k in z.files}; s.J = {k: json.load(open(f'{lm}/{k}.json')) for k in 'BL'}
    def dec(s, k, e):
        j = s.J[k]; c = j['c']; e = e / 255.; l = np.expm1(e[:, 1] * j['K']) * j['eps']; return np.stack([l * np.exp(c[0] + c[1] * e[:, 0]), l, l * np.exp(c[2] + c[3] * e[:, 2])], 1)
    def enc(s, k, v):
        j = s.J[k]; c = j['c']; l = np.maximum(v[:, 1], 1e-7); return np.stack([(np.log(np.maximum(v[:, 0], 1e-8) / l) - c[0]) / c[1], np.log1p(l / j['eps']) / j['K'], (np.log(np.maximum(v[:, 2], 1e-8) / l) - c[2]) / c[3]], 1) * 255
    # Вещь унесла свою подсветку, а облако её оставило: закрытое место получает свет только остальных ламп, по соседним стенам
    def dark(s, E, x):
        k, g = FIX[x]; q = s.q; z = np.nonzero(q['who'] == s.ids.index(x))[0]; f = q['f' + k] / 255.; f = 1 - np.maximum(0, 1 - f.sum(1)) if g == 0 else 1 - f[:, g - 1]; yy, xx = q['sy'] * 2, q['sx'] * 2; lin = s.dec(k, E[k][yy, xx]) * np.clip(f, 0, 1)[:, None]; out = np.zeros((len(z), 3), np.float32)
        for c in np.unique(q['hr'][z]):
            w = np.nonzero(q['hr'][z] == c)[0]; p = np.nonzero(q['g' + k] & (q['sr'] == c))[0][:3000]
            if len(p) < 30: continue
            for a in np.array_split(w, len(w) // 1500 + 1):
                A = q['P'][z[a]]; d2 = (A * A).sum(1)[:, None] + (q['sp'][p] ** 2).sum(1)[None] - 2 * A @ q['sp'][p].T; W = (.09 + np.maximum(d2, 0)) ** -1.5 * (.10 + np.maximum(q['N'][z[a]] @ q['sn'][p].T, 0)) ** 2; out[a] = W @ lin[p] / W.sum(1, keepdims=True)
        ok = out[:, 1] > 0; e = np.zeros((R // 2, R // 2, 3), np.float32); m = np.zeros((R // 2, R // 2), np.float32); y, x_ = q['hy'][z][ok], q['hx'][z][ok]; e[y, x_] = s.enc(k, out[ok]); m[y, x_] = 1
        if not ok.any(): return
        b = (slice(max(0, y.min() - 8), y.max() + 9), slice(max(0, x_.min() - 8), x_.max() + 9)); n = blur(m[b], (0, 0), 2.5); v = np.dstack([blur(e[b][..., c], (0, 0), 2.5) for c in range(3)]) / np.maximum(n, 1e-3)[..., None]; sz = (v.shape[1] * 2, v.shape[0] * 2); v = resize(v, sz, interpolation=INTER_LINEAR); B = tuple(slice(t.start * 2, t.stop * 2) for t in b); mm = np.kron(m[b], np.ones((2, 2))) > 0; E[k][B][mm] = v[mm]
    # Тонкий контур по краю закрытого места: тянем туда ровный свет изнутри и снаружи; наружный край берём, только если он не темнее вдвое
    def rim(s, E, i, alt=False):  # alt — на месте вещи стоит другая: внутри может быть её тень, край берём как есть
        lab, n = label(s.h[s.box[i]] == i + 2); o = s.box[i]
        for c, b in enumerate(find_objects(lab)):
            b = tuple(slice(max(0, q.start + w.start - 9), min(R, q.stop + w.start + 9)) for q, w in zip(b, o)); hh = s.h[b] == i + 2; me = np.zeros_like(hh); L, _ = label(hh); a = np.bincount(L.ravel()); a[0] = 0; me = L == a.argmax()
            if me.sum() < 12: continue
            cov = s.cover[b]; core = binary_erosion(me, np.ones((3, 3)), 5); core &= binary_erosion(cov, np.ones((3, 3)), 3); un = binary_dilation(me, np.ones((3, 3)), 2) & cov & ~core; g = E['A'][b][..., 1]; ok = cov & ~un
            if core.sum() > 20 and not alt: ok &= core | (g > .6 * np.median(g[core]))
            f = Fill(un, ok, sub=True)
            pad = binary_dilation(me, np.ones((3, 3)), 5) & ~cov; iy, ix = distance_transform_edt(~(cov & (me | un)), return_distances=False, return_indices=True)
            for k in E: e = E[k][b]; f(e); e[pad] = e[iy[pad], ix[pad]]
    def fix(s, z):  # разница одного состояния на первом атласе: D в шагах 1/4 кода
        T, G = 16, R // 16; t = z['t'].astype(np.int64); ch = {str(q) for q in z['ids']}; new = {k for k in ch if I[k].get('alt')}; ch |= {I[k]['alt'] for k in new} | {q for k in new for q in I[k].get('drop', [])}
        def gone(k):
            while k:
                if k in ch: return True
                k = I[k].get('par')
            return False
        lost = [x for x in FIX if x in ch and not new]; ids = [str(q) for q in z['ids']]
        for x in lost:  # снаружи закрытого места прибавка от унесённой лампы не нужна
            k = 'D' + FIX[x][0]; W = z['W']; a = W[..., 2] / 255.; a = (W[..., 0] == ids.index(x)) * a + (W[..., 1] == ids.index(x)) * (1 - a) if len(ids) < 60 else (W == ids.index(x)).any(-1) * 1.; a = np.kron(a.astype(np.float32), np.ones((1, T, T), np.float32)[:, :T // 8, :T // 8])[..., None]; d = z[k].astype(np.float32); z[k] = np.round(np.where(d[..., 1:2] > 0, d * (1 - .85 * a), d)).astype(z[k].dtype)
        mine = [i for i in s.box if gone(s.ids[i])]; me = np.isin(s.h, [i + 2 for i in mine]); ty, tx = np.divmod(t, G); hit = np.nonzero(s.H.reshape(G, T, G, T).any((1, 3)).ravel()[t])[0]; E, have = {}, np.zeros((G, G), bool); have[ty, tx] = True
        for k in KEYS:
            if 'D' + k not in z: continue
            e = s.old[k].astype(np.float32)
            for i, d in enumerate(z['D' + k]): y, x = ty[i] * T, tx[i] * T; e[y:y + T, x:x + T] += d / 4.
            e[s.H & ~me] = s.new[k][s.H & ~me]; m = me & ~np.kron(have, np.ones((T, T), bool)); e[m] = s.new[k][m]; E[k] = e
        if 'A' in E:
            for i in mine: s.rim(E, i, bool(new))
        # где свет вещи сильно менял карту, на границах её старой тени остаются тонкие линии и ступеньки: снимаем медианой, в каждой карте по её собственной тени
        z0 = np.zeros((R, R), bool); edge = binary_erosion(s.cover, np.ones((3, 3)), 2)
        for k in E:
            if k == 'S': continue
            zz = dilate((np.abs(E[k] - s.new[k]).max(-1) > 7).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; zz &= edge; z0 |= zz
            f = np.ascontiguousarray(E[k][..., 1]); zz &= box3((np.abs(f - medianBlur(f, 5)) > 5).astype(np.float32), (21, 21)) < .24  # частые рейки и ткань — это сама вещь, их не трогаем
            for c in range(3): f = np.ascontiguousarray(E[k][..., c]); f = medianBlur(medianBlur(f, 5), 5); E[k][..., c][zz] = f[zz]
            del f
        cz = s.calm(E, me); z0 |= cz
        if 'S' in E: z0 |= s.sun(E['S'], me)
        for x in lost: s.dark(E, x)
        pad = s.margin(E); z, t, ty, tx = s.grow(z, E, pad | z0); near = binary_dilation(s.H, np.ones((3, 3)), 6) | z0 | pad; hit = np.nonzero(near.reshape(G, T, G, T).any((1, 3)).ravel()[t])[0]; out = dict(z); out['W'] = z['W'].copy()
        for k in E:
            d = z['D' + k].copy()
            for i in hit: y, x = ty[i] * T, tx[i] * T; m = near[y:y + T, x:x + T]; d[i][m] = np.round((E[k][y:y + T, x:x + T] - s.new[k][y:y + T, x:x + T].astype(np.float32))[m] * 4)
            out['D' + k] = d
        out['W'] = s.specks(out['W'], t, len(ids))
        zone = binary_dilation(me, np.ones((3, 3)), 8); out['M'] = np.stack([zone[y * T:y * T + T, x * T:x * T + T] for y, x in zip(ty, tx)]).astype(np.uint8); del E
        return s.under(out, me) if (s.H & ~me).any() else out
    # Под снятой вещью и рядом свет ровный. Полоса по её бывшему краю, швы заливки и чёрная кромка шириной до 9 текселей — ошибка: такие места заново заполняются от соседних.
    # Сравнение идёт с медианой 21×21 внутри того же куска развёртки, поэтому ровные перепады и границы теней остаются
    def calm(s, E, me):
        done = np.zeros((R, R), bool); big = dilate(me.astype(np.uint8), np.ones((25, 25), np.uint8)) > 0; big &= s.cover; lab, n = label(big, np.ones((3, 3))); K = [k for k in E if k != 'S']; far = s.H & ~me
        for i, b in enumerate(find_objects(lab)):
            b = tuple(slice(max(0, q.start - 14), min(R, q.stop + 14)) for q in b); z = lab[b] == i + 1; cov = s.cover[b]; isl, m_ = label(cov); m = me[b] & z; cnt = np.bincount(isl[m], minlength=m_ + 1); cnt[0] = 0
            for j in np.nonzero(cnt >= 12)[0]:
                P = isl == j; ys, xs = np.nonzero(P); w = (slice(max(0, ys.min() - 11), ys.max() + 12), slice(max(0, xs.min() - 11), xs.max() + 12)); P = P[w]; core = binary_erosion(P, np.ones((3, 3)), 3)
                if core.sum() < 60: continue
                zone = P & z[w] & ~far[b][w]; iy, ix = distance_transform_edt(~core, return_distances=False, return_indices=True); rim_ = P & ~core
                for k in K:
                    e = E[k][b][w]; q = e[iy, ix]; bad = np.zeros_like(P)
                    for c in range(3):
                        u = np.clip(np.round(q[..., c]), 0, 255).astype(np.uint8); md = medianBlur(np.pad(u, 10, mode='edge'), 21)[10:-10, 10:-10].astype(np.float32); d = np.abs(q[..., c] - md); lim = 3.2 if c == 1 else 5.
                        if (box3((np.abs(q[..., c] - medianBlur(np.ascontiguousarray(q[..., c]), 5)) > 5).astype(np.float32), (21, 21)) > .3).mean() > .3: continue  # рейки и вязка
                        bad |= (d > lim) & core; bad |= rim_ & (np.abs(e[..., c] - q[..., c]) > 14)
                    bad = dilate(bad.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; bad &= zone
                    if not bad.any() or bad.sum() > .7 * zone.sum(): continue
                    v = np.ascontiguousarray(e); f = Fill(bad, P & ~bad & ~far[b][w], sub=True); f(v); e[bad] = v[bad]; done[b][w] |= bad
        return done
    # Солнце по краю снятой вещи: штрихи и контур уже 9 текселей. Крупные пятна света и тени рам не меняются
    def sun(s, e, me):
        m = me.astype(np.uint8); ring = (dilate(m, np.ones((27, 27), np.uint8)) > 0) & s.cover & ~(s.H & ~me); ys, xs = np.nonzero(ring)
        if not len(ys): return ring
        iy, ix = s.nb_(); v = e[..., 0].copy(); o = ~s.cover; y, x = np.nonzero(dilate(m, np.ones((53, 53), np.uint8)) * o > 0); v[y, x] = v[iy[y, x], ix[y, x]]; u = np.clip(np.round(v), 0, 255).astype(np.uint8); md = medianBlur(medianBlur(u, 17), 9).astype(np.float32)
        # тонкое: тоньше 9 текселей и светлое, и тёмное; прямой край большого пятна медиана не сдвигает
        op = cv2_open(v, 9); cl = cv2_close(v, 9); bad = ring & (((v - op > 10) & (v - md > 10)) | ((cl - v > 10) & (md - v > 10))); bad = (dilate(bad.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & ring
        e[..., 0][bad] = md[bad]; print('  солнце: точек', int(bad.sum()), flush=True); return bad
    def nb_(s):
        if not hasattr(s, 'nb'): iy, ix = distance_transform_edt(~s.cover, return_distances=False, return_indices=True); s.nb = iy.astype(np.int16), ix.astype(np.int16)
        return s.nb
    # Запас вокруг кусков развёртки: у мелких карт он подмешивается к краю, поэтому берёт новый свет ближайшей точки куска. Без этого по кромкам оставалась тёмная нитка
    def margin(s, E):
        chg = np.zeros((R, R), np.uint8)
        for k in E: chg |= (np.abs(E[k] - s.new[k]).max(-1) > 1.5).astype(np.uint8)
        chg[~s.cover] = 0; pad = (dilate(chg, np.ones((13, 13), np.uint8)) > 0) & ~s.cover
        n0, n1 = s.nb_(); y, x = np.nonzero(pad); iy, ix = n0[y, x], n1[y, x]
        for k in E: E[k][y, x] = E[k][iy, ix]
        return pad
    def grow(s, z, E, zone):  # плитки, которых в поправке не было, а свет в них теперь меняется
        T, G = 16, R // 16; m = np.zeros((R, R), bool)
        for k in E: m |= np.abs(E[k] - s.new[k]).max(-1) > 1.5
        m &= zone; have = np.zeros(G * G, bool); have[z['t']] = True; add = np.nonzero(m.reshape(G, T, G, T).any((1, 3)).ravel() & ~have)[0]; t = z['t'].astype(np.int64)
        if len(add):
            W = np.zeros((G * 8, G * 8, 3), np.uint8); ok = np.zeros((G * 8, G * 8), bool)
            for i, q in enumerate(t.tolist()): W[q // G * 8:q // G * 8 + 8, q % G * 8:q % G * 8 + 8] = z['W'][i]; ok[q // G * 8:q // G * 8 + 8, q % G * 8:q % G * 8 + 8] = True
            iy, ix = distance_transform_edt(~ok, return_distances=False, return_indices=True); w = np.stack([W[iy[q // G * 8:q // G * 8 + 8, q % G * 8:q % G * 8 + 8], ix[q // G * 8:q // G * 8 + 8, q % G * 8:q % G * 8 + 8]] for q in add.tolist()])
            n = np.concatenate([t, add]); o = np.argsort(n, kind='stable'); z = dict(z)
            for k in list(z):
                if k[0] == 'D': z[k] = np.concatenate([z[k], np.zeros((len(add), *z[k].shape[1:]), z[k].dtype)])[o]
            z['W'] = np.concatenate([z['W'], w])[o]; z['t'] = n[o].astype(z['t'].dtype); t = n[o]
        print('  новых плиток по краям', len(add), flush=True); return z, t, *np.divmod(t, G)
    # Клетка, которую шум расчёта приписал чужой вещи, после «убрать» оставалась тёмной точкой: берём хозяев у соседей
    def specks(s, W, t, n):
        if n >= 60: return W
        G = R // 16; ty, tx = np.divmod(t, G); B = np.full((G * 8, G * 8, 3), 255, np.uint8)
        for i in range(len(t)): B[ty[i] * 8:ty[i] * 8 + 8, tx[i] * 8:tx[i] * 8 + 8] = W[i]
        has = (B[..., :2] != 255).any(-1); bad = np.zeros_like(has)
        for a in range(n):
            m = ((B[..., 0] == a) & (B[..., 2] > 12)) | ((B[..., 1] == a) & (B[..., 2] < 243)); c, l, q, _ = connectedComponentsWithStats(m.astype(np.uint8), connectivity=8); w = q[:, 4] < 6; w[0] = False; bad |= w[l]
        ok = has & ~bad
        if not bad.any() or not ok.any(): return W
        d, (iy, ix) = distance_transform_edt(~ok, return_indices=True); z = bad & (d < 4); B[z] = B[iy[z], ix[z]]; return np.stack([B[y * 8:y * 8 + 8, x * 8:x * 8 + 8] for y, x in zip(ty, tx)])
    # Щель вокруг закрытого места: лучи туда попадают, но света почти нет, и разница от чужой вещи там случайная
    def contact(s, h, r=16):
        n = np.ones((2 * r + 1, 2 * r + 1), np.uint8); z = dilate(h.astype(np.uint8), n) > 0; low = np.zeros_like(z)
        for k in 'AB': g = np.where(s.cover, s.new[k][..., 1], 0).astype(np.float32); low |= g < dilate(box3(g, (3, 3)), n) - 26
        return z & low & s.cover
    # Под вещами, которые остались стоять, разница продолжается плавно: иначе при снятии двух соседних вещей на стене виден контур одной из них
    def under(s, z, me):
        T, G = 16, R // 16; t = z['t'].astype(np.int64); at = np.full(G * G, -1); at[t] = np.arange(len(t)); K = [k for k in KEYS if 'D' + k in z]; own = binary_dilation(me, np.ones((3, 3)), 6); oth = (binary_dilation(s.H & ~me, np.ones((3, 3)), 4) | s.contact(s.H & ~me)) & s.cover & ~me; lab, n = label(oth); add = {}; cnt = 0
        for i, b in enumerate(find_objects(lab)):
            y0, x0 = max(0, b[0].start - 8) // T, max(0, b[1].start - 8) // T; y1, x1 = min(G, (b[0].stop + 8) // T + 1), min(G, (b[1].stop + 8) // T + 1); B = (slice(y0 * T, y1 * T), slice(x0 * T, x1 * T)); ts = [(y, x, y * G + x) for y in range(y0, y1) for x in range(x0, x1)]
            if all(at[q] < 0 for _, _, q in ts): continue
            m = lab[B] == i + 1; ok = s.cover[B] & ~oth[B] & ~own[B]; ring = binary_dilation(m, np.ones((3, 3)), 5) & ok
            if ring.sum() < 6: continue
            def sheet(k):
                v = z[k]; c = np.zeros((m.shape[0], m.shape[1], v.shape[-1]), np.float32)
                for y, x, q in ts:
                    if at[q] >= 0: c[(y - y0) * T:(y - y0) * T + T, (x - x0) * T:(x - x0) * T + T] = v[at[q]]
                return c
            C = {k: sheet('D' + k) for k in K}
            if max(np.abs(C[k][ring]).max(initial=0) for k in K) < 6 and max(np.abs(C[k][m]).max(initial=0) for k in K) < 6: continue
            f = Fill(m, ok, sub=True); cnt += 1
            if not f.parts:
                for k in K: C[k][m] = 0
            W = np.full((m.shape[0] // 2, m.shape[1] // 2, 3), 255, np.uint8)
            for y, x, q in ts:
                if at[q] >= 0: W[(y - y0) * 8:(y - y0) * 8 + 8, (x - x0) * 8:(x - x0) * 8 + 8] = z['W'][at[q]]
            m2 = m.reshape(m.shape[0] // 2, 2, -1, 2).any((1, 3)); good = ~m2 & ring.reshape(m2.shape[0], 2, -1, 2).any((1, 3)) & (W[..., :2] != 255).any(-1)
            if good.any(): iy, ix = distance_transform_edt(~good, return_distances=False, return_indices=True); W[m2] = W[iy[m2], ix[m2]]
            for k in K: f(C[k])
            for y, x, q in ts:
                a = (slice((y - y0) * T, (y - y0) * T + T), slice((x - x0) * T, (x - x0) * T + T)); mm = m[a]
                if not mm.any(): continue
                w = W[(y - y0) * 8:(y - y0) * 8 + 8, (x - x0) * 8:(x - x0) * 8 + 8]; w2 = m2[(y - y0) * 8:(y - y0) * 8 + 8, (x - x0) * 8:(x - x0) * 8 + 8]
                if at[q] >= 0:
                    for k in K: z['D' + k][at[q]][mm] = np.round(C[k][a][mm])
                    z['W'][at[q]][w2] = w[w2]
                elif max(np.abs(C[k][a][mm]).max() for k in K) >= 5:
                    o = add.setdefault(q, ({k: np.zeros((T, T, C[k].shape[-1]), z['D' + k].dtype) for k in K}, np.full((8, 8, 3), 255, np.uint8)))
                    for k in K: o[0][k][mm] = np.round(C[k][a][mm])
                    o[1][w2] = w[w2]
        if add:
            q = sorted(add); z['t'] = np.concatenate([z['t'], np.array(q, z['t'].dtype)]); z['W'] = np.concatenate([z['W'], np.stack([add[v][1] for v in q])]); z['M'] = np.concatenate([z['M'], np.zeros((len(q), T, T), np.uint8)]); o = np.argsort(z['t'], kind='stable')
            for k in K: z['D' + k] = np.concatenate([z['D' + k], np.stack([add[v][0][k] for v in q])])[o]
            for k in ('t', 'W', 'M'): z[k] = z[k][o]
        print('  под соседними вещами мест', cnt, 'новых плиток', len(add), flush=True); return z
if __name__ == '__main__' and len(sys.argv) > 4:  # python tools/under.py <геометрия> <карты> <заплатки из облака> <куда исправленные>
    import glob, shutil; lm, src, dst = sys.argv[2:5]; t0 = time.time(); os.makedirs(dst, exist_ok=True); U = Under(lm); print('вещей', len(U.box), f'{time.time()-t0:.0f} с', flush=True)
    for f in sorted(glob.glob(src + '/*@[12].npz') + [src + '/S_4096.webp']):
        q = dst + '/' + os.path.basename(f)
        if os.environ.get('STS') and not f.endswith('.webp') and os.path.basename(f)[:-6] not in os.environ['STS'].split(): continue  # облако считает состояния в несколько потоков
        if not f.endswith('@1.npz'): shutil.copy(f, q); continue
        z = np.load(f); z = U.fix({k: z[k] for k in z.files}); np.savez(q, **z); print(f'{time.time()-t0:.0f} с', os.path.basename(f), len(z['t']), flush=True); del z
    sys.exit()
if __name__ == '__main__':
    import subprocess; lm = sys.argv[2]; t0 = time.time(); log = lambda *a: print(f'{time.time()-t0:.0f} с', *a, flush=True); h, ids, cover, H, Hd = masks(lm); log('закрыто', int(H.sum()), 'текселей'); fill = Fill(H, cover); log('кусков', len(fill.parts), 'без краёв', fill.skip); door = json.load(open(f'{lm}/door.json')); rng = np.random.default_rng(3)
    N, cols, G, dt = door['n'], door['cols'], door['grid'], np.array(door['t'])
    for k in KEYS:
        p = f'{lm}/old_{k}.png'
        if not os.path.exists(p): Image.fromarray(np.asarray(Image.open(f'{lm}/{k}_{R}.webp').convert('RGB'))).save(p, compress_level=1)
        a = np.asarray(Image.open(p)).astype(np.float32); E = fill(a.copy()); Image.fromarray(np.clip(np.round(E), 0, 255).astype(np.uint8)).save(f'{lm}/new_{k}.png', compress_level=1)
        for r in (4096, 3072, 2048):
            f = lambda q, m=Image.BOX if r == 2048 else Image.BILINEAR: q if r == R else np.stack([np.asarray(Image.fromarray(q[..., c]).resize((r, r), m)) for c in range(q.shape[2])], -1)
            hr = f(H[..., None].astype(np.float32))[..., 0] > .02; q = f(E); w = np.asarray(Image.open(f'{lm}/{k}_{r}.webp').convert('RGB')).astype(np.float32) if r != R else a; o = np.where(hr[..., None], q + (rng.random(q.shape, np.float32) - .5) * .9, w); o = np.clip(np.round(o), 0, 255).astype(np.uint8); (Image.fromarray(o[..., 1]) if k == 'S' else Image.fromarray(o)).save(f'{lm}/{k}_{r}.png', compress_level=1)
        # второе положение дверей: те же места в его плитках
        dp = f'{lm}/door_{k}_{R}.webp'; sh = np.asarray(Image.open(dp).convert('RGB')).astype(np.float32); B = a.copy(); ty, tx = np.divmod(dt, G); T = 16
        for i in range(N): u, v = i % cols * T, i // cols * T; B[ty[i] * T:ty[i] * T + T, tx[i] * T:tx[i] * T + T] = sh[v:v + T, u:u + T]
        fill(B); hit = np.nonzero(H.reshape(G, T, G, T).any((1, 3)).ravel()[dt])[0]
        for r in (4096, 3072, 2048):
            s = T * r // R; q = B if r == R else np.stack([np.asarray(Image.fromarray(B[..., c]).resize((r, r), Image.BOX if r == 2048 else Image.BILINEAR)) for c in range(3)], -1); hr = H if r == R else np.asarray(Image.fromarray(H.astype(np.float32)).resize((r, r), Image.BOX if r == 2048 else Image.BILINEAR)) > .02; dp = f'{lm}/door_{k}_{r}.webp'; sh = np.asarray(Image.open(dp).convert('RGB')).copy()
            for i in hit: u, v = i % cols * s, i // cols * s; y, x = ty[i] * s, tx[i] * s; m = hr[y:y + s, x:x + s]; sh[v:v + s, u:u + s][m] = np.clip(np.round(q[y:y + s, x:x + s][m]), 0, 255)
            Image.fromarray(sh[..., 1] if k == 'S' else sh).save(dp, lossless=True, quality=80, method=3)
        log(k, 'плиток дверей', len(hit))
    subprocess.run(['node', 'tools/enc.mjs', lm], check=True); log('готово')
