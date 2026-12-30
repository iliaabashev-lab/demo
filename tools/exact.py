# Готовый свет одного состояния квартиры в кодах карты. python tools/exact.py <состояние> <папка с проходами>
# E_<состояние>@<атлас>_<карта>.npz: i — тексели, v — код ×16, s — видел ли тексель свет (0 — наглухо закрыт)
import sys, os, shutil
ST_, SRC_ = sys.argv[1:3]; sys.argv = ['finish_state.py', ST_, SRC_]; sys.path.insert(0, 'tools'); os.makedirs('lm', exist_ok=True)
for k in 'ASBLC': shutil.copy(f'fin/{k}.json', 'lm/')
exec(open('tools/finish_state.py', encoding='utf8').read().split("if WHAT.startswith('base:'):")[0])
loadJ(); n = 0
for a in (1, 2):
    for SET in 'ABLC':
        e, m, _ = sets(ST_, SET, a, '12')
        if m is None or not m.any(): continue
        F._ob.clear(); dk = J[SET]['dark']; k0 = 'A' if 'A' in e else SET; see = m & ~binary_dilation(m & (e[k0][0].sum(-1) <= dk), np.ones((3, 3))); E, _ = cook(e, m, dk); ix = np.flatnonzero(m).astype(np.uint32)
        for k in E:
            c = code(k, E[k]).reshape(len(m) ** 2, -1)[ix]; np.savez_compressed(f'out/E_{ST_}@{a}_{k}.npz', i=ix, v=np.round(np.clip(c, -200, 600) * 16).astype(np.int16), s=np.packbits(see.ravel()[ix])); n += 1; log(ST_, a, k, 'текселей', len(ix), 'закрыто', float(1 - see.ravel()[ix].mean()))
assert n, 'нет проходов'
