# Таблица поправок для телефона: списки вещей по номерам, у частей только разности номеров. python tools/ptab.py <папка pt_*.json> <pt.json>
import json, sys
P = {}; [P.update(json.load(open(f'{sys.argv[1]}/pt_{k}.json'))) for k in 'ASBLC']; L = sorted({tuple(l) for v in P.values() for l in v['u']}); I = sorted({i for l in L for i in l}); nl = {l: i for i, l in enumerate(L)}; ni = {k: i for i, k in enumerate(I)}; o = {}
for k, v in P.items(): u = [nl[tuple(l)] for l in v['u']]; assert u == sorted(u), k; o[k] = [v['cols'], v['h'], v.get('q', 0), [b - a for a, b in zip([0] + u, u)]]
s = json.dumps({'I': I, 'L': [[ni[i] for i in l] for l in L], 'P': o}, separators=(',', ':')); open(sys.argv[2], 'w').write(s); print('частей', len(P), 'списков', len(L), 'вещей', len(I), 'таблица', len(s) // 1000, 'КБ')
