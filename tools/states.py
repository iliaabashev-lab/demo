# Состояния квартиры для расчёта света: что убрано, что заменено, какие лампы горят. Один список для облака и для сборки заплаток.
# Соседние вещи разведены по разным группам: когда убрана вещь из группы 0, соседи из 1 и 2 стоят на месте и дают верную тень.
import json, re, numpy as np
RUG = re.compile(r'^(rug_|mat\d)')

def gap(a, b):
    d = np.maximum(np.maximum(np.array(a[:3]) - b[3:], np.array(b[:3]) - a[3:]), 0); return float(np.sqrt((d ** 2).sum()))

class States:
    def __init__(s, path='bake/items.json'):
        Q = json.load(open(path)); s.I, s.PC, s.MV = Q['items'], Q['pcs'], Q['mv']; I = s.I
        s.kids = {}
        for k, v in I.items():
            if v.get('par'): s.kids.setdefault(v['par'], []).append(k)
        t = {}
        for p in s.PC: t.setdefault(p['it'], set()).add(p['t'])
        s.alts = {k for k, v in I.items() if v.get('alt')}
        s.rugs = {k for k in I if RUG.match(k) or I[k].get('over')};  # накладки на фасады тоже тонкие: тени не дают
        s.over = {k for k in I if I[k].get('over')}; s.rug0 = s.rugs - s.alts; s.rug1 = s.rugs & s.alts
        s.rm = {k for k, v in I.items() if v.get('rm') and k not in s.alts}
        s.inner = {k for k in s.rm if t.get(k) == {1}}; R = s.rm - s.inner - s.rugs
        s.big = {k for k in R if I[k].get('big')}; s.small = R - s.big
        s.cls = {}
        for name, L in (('s', s.small), ('b', s.big), ('i', s.inner)):
            G = [[], [], []]
            for k in sorted(L, key=lambda k: (-s.vol(k), k)):
                d = [min([gap(I[k]['b'], I[q]['b']) for q in g], default=9.) for g in G]; G[int(np.argmax(d))].append(k)
            for j, g in enumerate(G): s.cls[name + str(j)] = sorted(g)
        s.cls['i9'] = sorted(s.cls['i0'] + s.cls['i1'] + s.cls['i2'])  # из шкафов вынуто всё сразу
        def up(k):
            k = I[k].get('par')
            while k and k not in s.small: k = I[k].get('par')
            return k
        s.cls['m9'] = sorted(k for k in s.small if not up(k))  # убраны все мелочи, мебель стоит
        s.new = {'va': ['sofa~1', 'night0~1', 'night1~1', 'pend~1', 'tree~1'], 'vb': ['table~1', 'stool0~1', 'stool1~1', 'pend~2', 'chair~1', 'bed~1', 'basin~1', 'sink~1'], 'vc': ['table~2', 'bar~1', 'wash~1', 'sconce0~1', 'sconce1~1', 'throw_bed~1'] + sorted(k for k in s.alts if re.match(r'pil\d+~1$', k))}
        assert set(sum(s.new.values(), [])) | s.rug1 == s.alts, s.alts ^ (set(sum(s.new.values(), [])) | s.rug1)
        # Соседи, которые в прошлом расчёте попали в одну группу, разведены; сочетания групп считаются честно, а не складываются
        s.cls.update(g0=['bed', 'table'], g3=['shelf_bed', 'stool0', 'tab_log'], g4=['stool1', 'tree'], b9=sorted(s.big), s3=['orb1'], d0=['sofa', 'night0', 'night1'], e0=['chair', 'spk'])  # d0 — то же, что b1, но тумба с лентой на месте: нужен только карте подсветки
        #  # orb1 стоит на полке из той же группы, поэтому посчитан отдельно
        s.names = ['base', 'open', 's0', 's1', 's2', 'b0', 'b1', 'b2', 'n', 'i0', 'i1', 'i2', 'i9', 'm9', 'va', 'vb', 'vc', 'xa', 'xb', 'xc', 'lamp', 'd0', 'e0', 'lampn']
    def vol(s, k): b = s.I[k]['b']; return (b[3] - b[0]) * (b[4] - b[1] + .05) * (b[5] - b[2])
    def desc(s, k): return {k}.union(*[s.desc(q) for q in s.kids.get(k, [])])
    def old(s, k): return {s.I[k]['alt']} | set(s.I[k].get('drop', []))
    # Сочетание групп через «_»: [(группа, вещи)]. Одну вещь нельзя сразу и убрать, и заменить: замена важнее, кроме стола в vb_g0
    def parts(s, st):
        I = s.I; out = []; old = set(); kill = set(); ps = st.split('_')
        for p in sorted(ps, key=lambda p: p[0] != 'v'):
            if p[0] == 'v':
                L = [k for k in s.new[p] if not (s.old(k) & old) and not (st == 'vb_g0' and I[k]['alt'] == 'table')]
                old |= set().union(*[s.old(k) for k in L])
            else: L = [k for k in s.cls[p] if k not in old]; kill |= set().union(*[s.desc(k) for k in L])
            out.append([p, L])
        for q in out:
            if q[0][0] == 'v': q[1] = [k for k in q[1] if not ({I[k]['alt'], I[k].get('par')} & kill)]
        return sorted(out, key=lambda q: ps.index(q[0]))
    def ids(s, p, L): return set(L).union(*[s.old(k) for k in L]) if p[0] == 'v' else set().union(*[s.desc(k) for k in L])
    # изменившиеся предметы: по ним размечается, чья это тень
    def changed(s, st):
        if '_' in st: return sum((L for _, L in s.parts(st)), [])
        if st in s.cls: return s.cls[st]
        if st == 'n': return sorted(k for k in s.big | s.small if not s.I[k].get('par'))
        if st in s.new: return s.new[st]
        if st[0] == 'x': return sorted(q for k in s.new['v' + st[1]] for q in s.kids.get(s.I[k]['alt'], []) if q not in s.I[k].get('drop', []) and q not in s.inner)
        return []
    def gone(s, st):
        if '_' in st: return set().union(*[s.ids(p, L) - set(L if p[0] == 'v' else []) for p, L in s.parts(st)])
        if st in s.cls: return set().union(*[s.desc(k) for k in s.cls[st]])
        if st in ('n', 'lampn'): return s.big | s.small | s.inner
        if st in s.new: return set().union(*[s.old(k) for k in s.new[st]])
        if st[0] == 'x': return s.gone('v' + st[1]).union(*[s.desc(k) for k in s.changed(st)])
        return set()
    def add(s, st):
        if '_' in st: return set().union(*[set(L) for p, L in s.parts(st) if p[0] == 'v'])
        return set(s.new.get('v' + st[1], [])) if st[0] in 'vx' else set()
    def ref(s, st): return 'open' if st[0] == 'i' else 'v' + st[1] if st[0] == 'x' else 'base'
    def isopen(s, st): return st == 'open' or st[0] == 'i'
    def reach(s, st): return {'g': 2.4, 'd': 2.4, 'e': 2.4, 's': .8, 'x': .8, 'i': .5, 'b': 2.4, 'v': 2.4}.get(st[0], 99)
    def atlases(s, st):
        if st[:4] == 'lamp': return [1]
        if st[0] in 'ix': return [2]
        return [1, 2]

# Геометрия и цели расчёта: одни и те же для Blender и для сборки
DT = np.dtype([('p', '<f4', 3), ('uv', '<u2', 2), ('n', 'i1', 3), ('m', 'u1')])
class Geo:
    def __init__(g, S, d='bake/', sub=0):
        import gzip
        g.S = S; g.T = np.frombuffer(gzip.open(d + 'all.bin.gz').read(), DT).reshape(-1, 3).copy(); own = gzip.open(d + 'own.bin.gz').read(); N = g.N = len(g.T)
        g.pc = np.frombuffer(own, '<u2', N).astype(np.int64) - 1; fl = np.frombuffer(own, 'u1', N, N * 2); g.cls = fl & 7; g.at2 = (fl & 8) > 0; g.inn = (fl & 16) > 0; g.back = (fl & 32) > 0
        PC = S.PC
        if sub: g.split(sub)
        g.name = np.array([p['it'] for p in PC])[g.pc]; g.kind = np.array([p['t'] for p in PC])[g.pc]; g.mv = np.array([p['v'] for p in PC])[g.pc]
        g.lo, g.hi = g.T['p'].min(1), g.T['p'].max(1)
    # крупные грани делятся пополам, пока не станут мельче: тогда для сочетания считается только место, где вещи влияют обе
    def split(g, size):
        keys = ('pc', 'cls', 'at2', 'inn', 'back')
        for _ in range(16):
            P = g.T['p']; e = np.stack([np.linalg.norm(P[:, i] - P[:, (i + 1) % 3], axis=1) for i in range(3)], 1); w = np.nonzero((e.max(1) > size) & (g.cls < 3))[0]
            if not len(w): break
            i = e[w].argmax(1); a = g.T[w, i]; b = g.T[w, (i + 1) % 3]; c = g.T[w, (i + 2) % 3]; m = a.copy(); m['p'] = (a['p'] + b['p']) / 2; m['uv'] = ((a['uv'].astype(np.int64) + b['uv'] + 1) // 2).astype(np.uint16)
            n = a['n'].astype(np.float32) + b['n']; n *= 127 / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-6); m['n'] = np.where((a['n'] == b['n']).all(1)[:, None], a['n'], np.round(n)).astype(np.int8)
            g.T[w] = np.stack([a, m, c], 1); g.T = np.concatenate([g.T, np.stack([m, b, c], 1)])
            for k in keys: v = getattr(g, k); setattr(g, k, np.concatenate([v, v[w]]))
        g.N = len(g.T)
    # где сочетание групп отличается от суммы: рядом с вещами каждой из них
    def both(g, st, SET='A'):
        S = g.S; P = S.parts(st); small = sum(p[0] == 's' for p, _ in P); K = [g.near(S.ids(p, L), {0: 4. if SET == 'L' and 'b' in st else 1.6, 1: .8 if p[0] == 's' else 1.1, 2: .5}[small]) for p, L in P]; return P, K
    def isin(g, ids): return np.isin(g.name, list(ids))
    def near(g, ids, R):
        k = np.zeros(g.N, bool)
        for q in ids: b = np.array(g.S.I[q]['b']); k |= (np.maximum(np.maximum(b[:3] - g.hi, g.lo - b[3:]), 0) ** 2).sum(1) < R * R
        return k
    # show — что видят лучи, tg[атлас] — где считать свет, ghost — ковры: лежат плоско, тени не дают, поэтому пол под ними посчитан как голый
    def plan(g, st, SET='A'):
        S = g.S; op = S.isopen(st); add = g.isin(S.add(st)); show = (~g.isin(S.alts) | add) & ((g.kind != 1) | op) & ~g.isin(S.gone(st)); ghost = g.isin(S.rugs); lit = g.cls < (2 if SET == 'C' else 3); tg = {}; r1 = g.isin(S.rug1) & ~g.at2
        if st == 'open': tg[1] = show & ~g.at2 & lit & ((g.back & (g.mv >= 0)) | g.inn)
        if op: tg[2] = show & g.at2 & (g.kind == 1) & lit
        elif '_' in st:
            P, K = g.both(st, SET); k = np.logical_and.reduce(K); tg[1] = (show | g.isin(S.rug0) | r1) & ~g.at2 & lit & k; tg[2] = g.at2 & lit & (g.isin(S.rug1) & k)
            for i, (p, L) in enumerate(P):
                if p[0] == 'v': tg[2] |= g.isin(L) & g.at2 & lit & np.logical_or.reduce([q for j, q in enumerate(K) if j != i])
        elif st[0] == 'x': tg[2] = add & g.at2 & lit & ~ghost
        elif st[:4] == 'lamp': tg[1] = (show | r1) & ~g.at2 & lit
        else:
            k = g.near([q for c in S.changed(st) for q in ([c] if st[0] == 'v' else S.desc(c))] + [q for c in S.new.get(st, []) for q in S.old(c)], S.reach(st)) if S.changed(st) and st != 'n' else np.ones(g.N, bool)
            tg[1] = (show | g.isin(S.rug0) | r1) & ~g.at2 & lit & k; tg[2] = g.at2 & lit & (g.isin(S.rug1) & k | add)
        return show & ~ghost, {a: k for a, k in tg.items() if k.any()}, ghost
    def rugs(g, alb): return [[*(g.S.I[k]['b'][i] for i in (0, 3, 2, 5)), *alb[int(np.bincount(g.T['m'][g.name == k].ravel()).argmax())][:3]] for k in sorted(g.S.rug0)]
def rugmat(nt, sock, rugs):  # пол под ковром отражает свет цветом ковра
    L = nt.links; geo = nt.nodes.new('ShaderNodeNewGeometry'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], sp.inputs[0])
    def op(kind, a, b):
        m = nt.nodes.new('ShaderNodeMath'); m.operation = kind
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): m.inputs[i].default_value = v
            else: L.new(v, m.inputs[i])
        return m.outputs[0]
    low = op('LESS_THAN', sp.outputs[1], .006)
    for x0, x1, z0, z1, r, gg, b in rugs:
        k = low
        for o, v in (('GREATER_THAN', x0), ('LESS_THAN', x1)): k = op('MULTIPLY', k, op(o, sp.outputs[0], v))
        for o, v in (('GREATER_THAN', z0), ('LESS_THAN', z1)): k = op('MULTIPLY', k, op(o, sp.outputs[2], v))
        mx = nt.nodes.new('ShaderNodeMixRGB'); L.new(k, mx.inputs[0]); L.new(sock, mx.inputs[1]); mx.inputs[2].default_value = (r, gg, b, 1); sock = mx.outputs[0]
    return sock

if __name__ == '__main__':
    import sys; S = States(sys.argv[1] if len(sys.argv) > 1 else 'bake/items.json')
    for st in S.names: c = S.changed(st); print(st, len(c), 'убрано', len(S.gone(st)), ' '.join(c)[:400])
