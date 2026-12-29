# Второе положение дверей: усреднение, шумоподавление, только посчитанные тексели. python tools/finish_doors.py <A|B|L|C> <папка с проходами>
from finish import *
def put(name, x, mask): i = np.flatnonzero(mask).astype(np.uint32); np.savez_compressed(f'out/{name}.npz', i=i, v=(x.reshape(-1, 3)[i] * 64).astype(np.float16)); log(name, len(i), x[mask].mean(0))
if SET == 'A':
    sky, mask = mean('A'); good = okmask(sky, mask); ind, _ = mean('I'); put('A', clean(sky, good, mask) + clean(ind, good, mask), mask)
    d, _ = mean('S'); put('S', settle(d / np.array([1, .80, .58], np.float32), good, mask), mask)
else: rgb, mask = mean(SET); good = okmask(rgb, mask); put(SET, clean(rgb, good, mask), mask)
