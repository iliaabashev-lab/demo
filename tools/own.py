# Чья тень в каждой точке: лучи из точки во все стороны, к окнам, солнцу и лампам; доля вещи — сколько лучей она закрывает. python tools/own.py <группа>
# O_<группа>@<атлас>.npz: c — клетки сетки (2 текселя), для карт A S B L C — две вещи, доля первой и метка «закрывают обе»; d — расстояние до вещей группы, см
import sys, os, json, time, numpy as np, multiprocessing as mp
sys.path.insert(0, 'tools'); from states import States, Geo
GR = sys.argv[1]; t0 = time.time(); log = lambda *a: print(f'{time.time()-t0:.0f}s', *a, flush=True); S = States(); G = Geo(S); I = S.I; os.makedirs('out', exist_ok=True); J = json.load(open('bake/scene.json'))
src = open('tools/finish_state.py', encoding='utf8').read(); i = src.index('def raster('); exec(src[i:src.index('\nss = ', i)]); ss = lambda v: (lambda u: u * u * (3 - 2 * u))(np.clip(v, 0, 1))
def room(k):
    b = I[k]['b']; x, z = (b[0] + b[3]) / 2, (b[2] + b[5]) / 2
    return 4 if x < 1.12 and z > 3.1 else 1 if z < 2.15 and x > 4.3 else 0 if x < 4.3 and z < 3.2 else 2 if z < 3.95 and x > 4.3 else 3
def cells(a, keep):
    N = 2048 if a == 1 else 1024; k = np.nonzero(keep)[0]; q = G.T[k]; t, B, C, x, y = raster(q['uv'].astype(np.float64) / 65535 * N, N); u = np.full(N * N, -1, np.int64); u[y * N + x] = np.arange(len(t)); c = np.nonzero(u >= 0)[0]; u = u[c]; t, B, C = t[u], B[u][:, None], C[u][:, None]; f = lambda v: v[t, 0] * (1 - B - C) + v[t, 1] * B + v[t, 2] * C
    P = f(q['p'].astype(np.float64)).astype(np.float32); n = f(q['n'].astype(np.float32)); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6); return N, c.astype(np.uint32), P, n.astype(np.float32)
if GR == 'n':  # комнаты: в пустой квартире последнюю поправку включает вся комната целиком
    BOX = [((.3, .1), (4.3, 3.2)), ((4.3, .1), (6.9, 2.15)), ((4.3, 2.15), (6.9, 3.95)), None, ((-.1, 3.1), (1.12, 6.6))]
    for a in (1, 2):
        N, c, P, n = cells(a, (G.at2 == (a == 2)) & (G.cls < 3)); p = P[:, [0, 2]] + n[:, [0, 2]] * .12; D = np.zeros((len(c), 5), np.float32)
        for r, b in enumerate(BOX):
            if b: lo, hi = np.array(b[0]), np.array(b[1]); q = np.maximum(lo - p, p - hi); D[:, r] = np.where((q < 0).all(1), q.max(1), np.linalg.norm(np.maximum(q, 0), axis=1))
        D[:, 3] = -D[:, [0, 1, 2, 4]].min(1); o = np.argsort(D, 1)[:, :2]; v = np.take_along_axis(D, o, 1); w = .5 + .5 * ss((v[:, 1] - v[:, 0]) / .16); W = np.stack([o[:, 0], o[:, 1], np.round(w * 255), np.zeros(len(c))], 1).astype(np.uint8)
        np.savez_compressed(f'out/O_n@{a}.npz', c=c, d=np.zeros(len(c), np.uint8), **{k: W for k in 'ASBLC'})
    json.dump([[k for k in sorted(S.big | S.small) if not I[k].get('par') and room(k) == r] for r in range(5)], open('out/O_n.json', 'w')); sys.exit()
IDS = S.new[GR] if GR[0] == 'v' else S.changed(GR) if GR[0] == 'x' else S.cls[GR]; IDS = [k for k in IDS if not any(k != q and k in S.desc(q) for q in IDS)]; REACH = S.reach(GR); PARTS = [({k} | S.old(k)) if GR[0] == 'v' else S.desc(k) for k in IDS]
who = np.full(G.N, -1, np.int16)
for j, p in enumerate(PARTS): who[G.isin(p)] = j
GV = G.T['p'][who >= 0].astype(np.float32); GW = who[who >= 0]; fix = ~G.isin(S.rm | S.alts) & (G.kind != 1) & (G.cls < 5); SV = G.T['p'][fix].astype(np.float32); AREA = [max((lambda e: float(e[0] * e[1] + e[1] * e[2] + e[0] * e[2]) / 3)(np.array(I[k]['b'][3:]) - np.array(I[k]['b'][:3])), 1e-4) for k in IDS]
n = 384; u = (np.arange(n) + .5) / n; ph = np.arange(n) * 2.399963; HEMI = np.stack([np.sqrt(u) * np.cos(ph), np.sqrt(u) * np.sin(ph), np.sqrt(1 - u)], 1).astype(np.float32); SUN = -np.array([.80, -.47, .27]); SUN /= np.linalg.norm(SUN)
# источники: (карта, точка, направление, сила, косинус края конуса)
LT = []
for y, z, w, h in [(1.58, 1.69, 1.48, 1.68), (1.80, 4.73, 2.30, 1.75)]:
    for a in (-.33, 0, .33):
        for b in (-.25, .25): LT.append(('A', (-.02, y + b * h, z + a * w), (1, 0, 0), w * h / 6 * 8, 0))
LT.append(('C', (-3., 8.5, 9.5), (6.6, -8.5, -6.4), 400, 0))
for l in J['lights']:
    if l.get('open') and GR[0] != 'i': continue
    d = np.subtract(l['to'], l['pos']).astype(float); d /= np.linalg.norm(d)
    if l['t'] == 'spot': LT.append((l['set'], tuple(l['pos']), tuple(d), l['p'], np.cos(np.radians(l['size'] / 2)))); continue
    x = np.cross(d, [0, 0, 1.] if l['c'] == 'halo' and l['w'] < .2 else [0, 1., 0]); x = np.array([1., 0, 0]) if np.linalg.norm(x) < .3 else x / np.linalg.norm(x); yv = np.cross(d, x); L_ = [x * l['w'], yv * l['h']]; big = L_[int(l['h'] > l['w'])]; m = 5 if max(l['w'], l['h']) > .4 else 1
    for s in range(m): LT.append((l['set'], tuple(np.array(l['pos']) + big * ((s + .5) / m - .5)), tuple(d), l['p'] * 3 / m, 0))
SC = {}
def scene(name, V):
    if name not in SC:
        from embreex import rtcore_scene as rs; from embreex.mesh_construction import TriangleMesh
        s = rs.EmbreeScene(); SC[name] = (s, TriangleMesh(s, V.reshape(-1, 3, 3)))
    return SC[name][0]
def shoot(o, d, far):  # что закрывает луч первым и на каком расстоянии
    r = scene('g', GV).run(o.astype(np.float32), d.astype(np.float32), dists=far.astype(np.float32), output=1); p = np.asarray(r['primID']); return np.where(p >= 0, GW[np.maximum(p, 0)], -1), np.asarray(r['tfar'])
def work(job):
    P, Nn = job; m = len(P); K = len(IDS); x_, z_ = P[:, 0] + Nn[:, 0] * .06, P[:, 2] + Nn[:, 2] * .06; rp = np.where((x_ < 1.12) & (z_ > 3.1), 4, np.where((z_ < 2.15) & (x_ > 4.3), 1, np.where((x_ < 4.3) & (z_ < 3.2), 0, np.where((z_ < 3.95) & (x_ > 4.3), 2, 3)))); prox = np.zeros((m, K), np.float32); dm = np.full(m, 99, np.float32); near = np.full((m, K), 99, np.float32)
    for j, p in enumerate(PARTS):
        for q in p:
            b = np.array(I[q]['b'], np.float32); near[:, j] = np.minimum(near[:, j], np.sqrt((np.maximum(np.maximum(b[:3] - P, P - b[3:]), 0) ** 2).sum(1)))
        prox[:, j] = np.minimum(.3 * AREA[j] / (near[:, j] ** 2 + .02), 1) * (near[:, j] < REACH) * np.where(rp == room(IDS[j]), 1, .02)  # вещь за стеной хозяином по близости не бывает
    dm = near.min(1); O = P + Nn * .0015; up = np.where(np.abs(Nn[:, 1:2]) < .9, np.array([[0, 1, 0]], np.float32), np.array([[1, 0, 0]], np.float32)); X = np.cross(up, Nn); X /= np.maximum(np.linalg.norm(X, axis=1, keepdims=True), 1e-6); Y = np.cross(Nn, X); AO = np.zeros((m, K), np.float32); far = np.full(m, REACH, np.float32); rows = np.arange(m)
    for h in HEMI: w, t = shoot(O, X * h[0] + Y * h[1] + Nn * h[2], far); k = w >= 0; AO[rows[k], w[k]] += 1 / len(HEMI) / (1 + (t[k] / .7) ** 2)
    DI = {c: np.zeros((m, K), np.float32) for c in 'ABLC'}; TO = {c: np.full(m, 1e-9, np.float32) for c in 'ABLC'}
    for c, p, dr, pw, cone in LT:
        v = np.array(p, np.float32) - O; r2 = (v * v).sum(1); r = np.sqrt(r2); v /= r[:, None]; ca = -(v @ np.array(dr, np.float32) / np.linalg.norm(dr)); e = pw * np.maximum((v * Nn).sum(1), 0) * (np.maximum(ca, 0) if not cone else (ca > cone)) / (r2 + .01); k = np.nonzero((e > .004) & (r < 9 + 20 * (c == 'C')))[0]
        if not len(k): continue
        o, d, f = O[k], v[k], r[k] - .02
        if c != 'C': z = np.asarray(scene('s', SV).run(o, d, dists=f.copy())); k, o, d, f = (q[z < 0] for q in (k, o, d, f))
        if not len(k): continue
        w, _ = shoot(o, d, f); np.add.at(TO[c], k, e[k]); q = w >= 0; np.add.at(DI[c], (k[q], w[q]), e[k[q]])
    out = {}
    def two(s):
        a = np.argsort(-s, 1)[:, :2]; a = np.concatenate([a, a], 1)[:, :2] if a.shape[1] < 2 else a; v = np.take_along_axis(s, a, 1)
        if K < 2: v[:, 1] = 0
        w = v[:, 0] / np.maximum(v.sum(1), 1e-9); w = .5 + .5 * ss((w - .5) / .4); o0 = np.where(v[:, 0] > 0, a[:, 0], 255); o1 = np.where((v[:, 1] > 0) & (w < .998), a[:, 1], 255); return np.stack([o0, o1, np.where(o1 == 255, 255, np.round(w * 255)), np.zeros(m)], 1).astype(np.uint8)
    base = AO + .04 * prox  # луч в дальнюю вещь весит меньше: она сама отдаёт отражённый свет, а стоящая вплотную прячет точку целиком
    for c in 'ABLC': out[c] = two(base + 2.5 * DI[c] / TO[c][:, None] * (TO[c] > .02)[:, None])
    one = np.zeros((m, K), np.float32); both = np.full((m, 2), 255, np.uint8); nb = np.zeros(m); lit = (Nn @ SUN) > .02; a = np.cross(SUN, [0, 1, 0]); a /= np.linalg.norm(a); b2 = np.cross(SUN, a)
    for da, db in ((0, 0), (.007, 0), (-.007, 0), (0, .007), (0, -.007)):
        d = np.tile((SUN + a * da + b2 * db).astype(np.float32), (m, 1)); o = O.copy(); first = np.full(m, -1); second = np.full(m, -1); go = lit.copy()
        for _ in range(8):
            k = np.nonzero(go)[0]
            if not len(k): break
            w, t = shoot(o[k], d[k], np.full(len(k), 9., np.float32)); h = w >= 0; go[k[~h]] = False; k, w, t = k[h], w[h], t[h]; o[k] += d[k] * (t + .002)[:, None]; n1 = first[k] < 0; first[k[n1]] = w[n1]; n2 = ~n1 & (w != first[k]); second[k[n2]] = w[n2]; go[k[n2]] = False
        s1 = (first >= 0) & (second < 0); one[rows[s1], first[s1]] += 1; s2 = second >= 0; nb += s2; both[s2, 0] = np.minimum(first, second)[s2]; both[s2, 1] = np.maximum(first, second)[s2]
    q = two(one * 1. + base * .02); z = nb >= 3; q[z, 0], q[z, 1], q[z, 2], q[z, 3] = both[z, 0], both[z, 1], 128, 1; out['S'] = q; return out, np.minimum(np.round(dm * 100), 255).astype(np.uint8)
if __name__ == '__main__':
    log(GR, 'вещей', len(IDS), 'граней', len(GV), 'точек света', len(LT))
    for a in ([2] if GR[0] in 'ix' else [1, 2]):
        k = (G.at2 == (a == 2)) & (G.cls < 3) & G.near(set().union(*PARTS), REACH) & (who < 0); 
        if GR[0] == 'v' and a == 2: k |= G.isin(S.new[GR]) & (G.cls < 3) & G.at2
        if not k.any(): continue
        N, c, P, Nn = cells(a, k); log('атлас', a, 'клеток', len(c)); CH = 60000
        with mp.get_context('fork').Pool(os.cpu_count()) as pool: R = pool.map(work, [(P[i:i + CH], Nn[i:i + CH]) for i in range(0, len(c), CH)], 1)
        np.savez_compressed(f'out/O_{GR}@{a}.npz', c=c, d=np.concatenate([r[1] for r in R]), **{q: np.concatenate([r[0][q] for r in R]) for q in 'ASBLC'}); log('готово', a)
    json.dump(IDS, open(f'out/O_{GR}.json', 'w'))
