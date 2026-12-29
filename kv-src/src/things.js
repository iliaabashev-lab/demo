// Предметы квартиры. В каждой вершине лежит номер детали, а цвет, видимость и поворот детали — в маленькой таблице на видеокарте.
// Поэтому перекрасить, убрать или открыть что угодно стоит несколько чисел, а не новую геометрию и не лишние вызовы отрисовки.
import * as THREE from 'three';
import { oklch } from './mats.mjs';
import { LAMPS } from './live.mjs';
const V3 = THREE.Vector3, QU = 8.4 / 65535, W = 256, ROWS = 5, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const hexLin = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); };
export const linHex = (c) => '#' + c.map((v) => { v = clamp(v, 0, 1); return Math.round((v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055) * 255).toString(16).padStart(2, '0'); }).join('');
const sw = (...a) => a.map(([l, c, h, n]) => ({ n, c: linHex(oklch(l, c, h)) }));
// готовые цвета подобраны под каждую группу материалов в той же тёплой гамме, что и сама квартира, плюс несколько спокойных контрастных
export const SWATCH = {
  cloth: sw([.885, .019, 82, 'Молочный'], [.76, .035, 76, 'Песочный'], [.60, .048, 62, 'Табачный'], [.53, .105, 43, 'Терракота'], [.50, .052, 118, 'Олива'], [.50, .045, 240, 'Серо-синий'], [.37, .085, 20, 'Винный'], [.30, .006, 70, 'Графит']),
  wood: sw([.86, .020, 84, 'Белёный дуб'], [.72, .055, 76, 'Светлый дуб'], [.56, .055, 66, 'Дуб'], [.405, .033, 61, 'Орех'], [.43, .075, 42, 'Вишня'], [.52, .015, 70, 'Серый ясень'], [.29, .022, 50, 'Венге'], [.215, .004, 70, 'Чёрный']),
  wall: sw([.945, .008, 85, 'Белый'], [.895, .022, 82, 'Сливочный'], [.81, .032, 76, 'Льняной'], [.69, .036, 66, 'Кофе с молоком'], [.74, .032, 135, 'Шалфей'], [.70, .030, 235, 'Дымчатый голубой'], [.64, .062, 45, 'Глина'], [.40, .008, 70, 'Графит']),
  metal: sw([.76, .044, 80, 'Шампань'], [.74, .095, 82, 'Латунь'], [.62, .095, 48, 'Медь'], [.80, .004, 240, 'Хром'], [.46, .035, 60, 'Бронза'], [.23, .003, 70, 'Чёрный'], [.88, .008, 85, 'Белый'], [.52, .045, 150, 'Патина']),
  stone: sw([.235, .010, 60, 'Чёрный'], [.90, .008, 85, 'Белый'], [.74, .024, 76, 'Травертин'], [.54, .010, 70, 'Серый'], [.40, .055, 155, 'Зелёный'], [.56, .062, 32, 'Розовый'], [.38, .040, 45, 'Коричневый'], [.42, .040, 245, 'Синий']),
  front: sw([.325, .005, 75, 'Графит'], [.90, .012, 84, 'Белый'], [.76, .030, 78, 'Песочный'], [.60, .036, 64, 'Капучино'], [.52, .045, 135, 'Шалфей'], [.42, .050, 235, 'Синий'], [.42, .085, 28, 'Кирпич'], [.215, .004, 70, 'Чёрный']),
  thing: sw([.90, .012, 84, 'Белый'], [.78, .040, 78, 'Песочный'], [.58, .055, 60, 'Карамель'], [.55, .115, 42, 'Терракота'], [.52, .055, 125, 'Олива'], [.52, .055, 238, 'Синий'], [.44, .100, 22, 'Гранат'], [.26, .004, 70, 'Чёрный']),
  leaf: sw([.52, .046, 116, 'Олива'], [.48, .085, 135, 'Зелёный'], [.62, .070, 128, 'Молодая зелень'], [.62, .035, 160, 'Эвкалипт'], [.72, .070, 90, 'Сухая трава'], [.55, .100, 50, 'Осенний'], [.40, .070, 20, 'Бордовый'], [.86, .025, 84, 'Беленый']),
  light: [['Тёплый', '#ffd9ad'], ['Свеча', '#ffb469'], ['Нейтральный', '#fff1de'], ['Дневной', '#e9f0ff'], ['Закат', '#ff8a4a'], ['Роза', '#ff9d9d'], ['Мята', '#a9f0cf'], ['Небо', '#8fc2ff']].map(([n, c]) => ({ n, c })),
};
const KIND = [[/^(boucle|fabric|linen|knitB?|drapeF|rug|leather|weave)$/, 'cloth'], [/^(walnut|slabM?|floorWood|deck|wicker|bark)$/, 'wood'], [/^(plaster|ceiling|bough|reed|concrete|accent)$/, 'wall'], [/^(metal|steelIn)$/, 'metal'], [/^(marble|slate)$/, 'stone'], [/^(graphite|fridge|white|doorW|black)$/, 'front'], [/^(leaf|leafE|leafD|dry)$/, 'leaf'], [/^(led|bulb|halo)$/, 'light']];
export const kindOf = (m) => (KIND.find((k) => k[0].test(m)) || [0, 'thing'])[1];
const PART = { boucle: 'Букле', fabric: 'Ткань', linen: 'Лён', knit: 'Вязка', knitB: 'Ткань', drapeF: 'Ткань', rug: 'Ворс', leather: 'Кожа', walnut: 'Дерево', slab: 'Дерево', slabM: 'Дерево', floorWood: 'Дерево', deck: 'Дерево', wicker: 'Плетение', bark: 'Ствол', black: 'Тёмные детали', metal: 'Металл', steelIn: 'Сталь', graphite: 'Фасады', fridge: 'Корпус', white: 'Светлые детали', doorW: 'Полотно', marble: 'Камень', slate: 'Плитка', ceramic: 'Керамика', ceramicW: 'Керамика', plaster: 'Стены', ceiling: 'Потолок', concrete: 'Бетон', accent: 'Торцы', glass: 'Стекло', smoked: 'Тёмное стекло', paper: 'Бумага', leaf: 'Листья', leafE: 'Листья', leafD: 'Листья', dry: 'Сухоцвет', art0: 'Рисунок', art1: 'Рисунок', art2: 'Рисунок', mag: 'Страницы', lemon: 'Кожура', tomato: 'Кожура', label: 'Этикетка', amber: 'Стекло', whisky: 'Напиток', soil: 'Земля', coffee: 'Кофе', cheese: 'Сыр', sink: 'Чаша', hob: 'Стекло', ovenG: 'Стекло', ovenIn: 'Внутри', cone: 'Динамик' };
const NOPAINT = /^(tv|disp.*|mirror|mark|screenOff|outer)$/, SKINS = { soft: ['boucle', 'linen', 'fabric', 'leather'], floor: ['floorWood', 'deck', 'slate', 'concrete'] }, SKINN = { boucle: 'Букле', linen: 'Лён', fabric: 'Рогожка', leather: 'Кожа', drapeF: 'Портьера', floorWood: 'Паркет', deck: 'Доска', slate: 'Плитка', concrete: 'Бетон' };

// кто кому мешает открыться: мешающее сначала закрывается, потом открывается нужное (пары найдены tools/bump.py)
const BUMP = [[/^mv_sink0/, /^mv_(kdr\d|oven)/], [/^mv_curt/, /^mv_win\d/], [/^mv_ks0/, /^mv_ke2/], [/^mv_kst0/, /^mv_ket2/], [/^door_bal/, /^mv_tv0/]], SHORT = { mv_ket2: .949 };
export function things(K) {
  const { D, S, G, meshes, doors, ui } = K, P = D.pcs, I = D.items, N = P.length + 1, M = (S.mod = { off: {}, tint: {}, alt: {}, lamp: {}, glow: {}, skin: {}, ...S.mod });
  const tab = new Float32Array(W * Math.ceil(N / W) * ROWS * 4), tex = new THREE.DataTexture(tab, W, Math.ceil(N / W) * ROWS, THREE.RGBAFormat, THREE.FloatType); tex.minFilter = tex.magFilter = THREE.NearestFilter; G.tIt.value = tex;
  const at = (i, r) => (((i >> 8) * ROWS + r) * W + (i & 255)) * 4, scale = new Float32Array(N).fill(1), byItem = {}, byMv = {}, mesh2 = new Map(); P.forEach((p, i) => { (byItem[p.it] ??= []).push(i + 1); if (p.v >= 0) (byMv[p.v] ??= []).push(i + 1); });
  const MV = D.hits.filter((h) => h.mv).map((h, i) => ({ ...h.mv, id: h.id, n: h.n, it: h.it, i, cur: 0, to: 0, m: new THREE.Matrix4(), keys: h.mv.in || [] })), mvOf = Object.fromEntries(MV.map((o) => [o.id, o])), KEY = D.keys;
  // ── один проход по вершинам: габариты деталей и куски сеток для точного попадания пальцем
  const pb = Array.from({ length: N }, () => [9e9, 9e9, 9e9, -9e9, -9e9, -9e9]);
  function index(m, p, ix) {
    const runs = [], ids = new Set(); let r = null; for (let t = 0; t < ix.length; t += 3) { const id = p[ix[t] * 4 + 3]; if (!r || r.id !== id) { r = { id, a: t, b: t, x: [9e9, 9e9, 9e9, -9e9, -9e9, -9e9] }; runs.push(r); ids.add(id); } r.b = t + 3; const x = r.x; for (let k = 0; k < 3; k++) { const o = ix[t + k] * 4; for (let a = 0; a < 3; a++) { const v = p[o + a]; if (v < x[a]) x[a] = v; if (v > x[a + 3]) x[a + 3] = v; } } }
    const B = [9e9, 9e9, 9e9, -9e9, -9e9, -9e9]; let mvd = 0; for (const q of runs) { const b = pb[q.id] || pb[0]; for (let a = 0; a < 3; a++) { b[a] = Math.min(b[a], q.x[a]); b[a + 3] = Math.max(b[a + 3], q.x[a + 3]); B[a] = Math.min(B[a], q.x[a]); B[a + 3] = Math.max(B[a + 3], q.x[a + 3]); } const pc = P[q.id - 1]; if (pc && pc.v >= 0) mvd = 1; }
    m.runs = runs; m.ids = [...ids]; m.p16 = p; m.ix = ix; const e = mvd ? .75 : 0, b = new THREE.Box3(new V3(B[0], B[1], B[2]).multiplyScalar(QU).subScalar(.5 + e), new V3(B[3], B[4], B[5]).multiplyScalar(QU).subScalar(.5 - e)); return b;
  }
  // ── что сейчас видно
  const off = (id) => !!M.off[id], present = (id) => { const o = I[id]; return !o || (!off(id) && (!o.par || present(o.par))); };
  const altId = (slot) => (M.alt[slot] ? slot + '~' + M.alt[slot] : slot);
  const altOf = (s) => (M.alt[s] ? I[s + '~' + M.alt[s]] : null), base = (id) => (I[id]?.over ? I[id].alt : id), dropped = (id) => { for (const s in M.alt) if (altOf(s)?.drop?.includes(id)) return true; return false; };
  const shown = (id) => { const o = I[id]; if (!o) return true; if (o.alt) return M.alt[o.alt] === +id.split('~')[1] && present(o.alt) && !dropped(o.alt); const a = altOf(id); return present(id) && !(a && !a.over) && !dropped(id); };
  const bits = (id) => { const a = altOf(id); return a && a.over ? [...(byItem[id] || []), ...(byItem[id + '~' + M.alt[id]] || [])] : byItem[id] || []; };
  const an = {}; for (const id in byItem) an[id] = I[id]?.alt ? 0 : 1; let live = false, ver = 0;
  const keyOpen = (k) => MV.some((o) => o.cur > 0 && o.keys.includes(KEY[k]));
  function write(i) { // строка таблицы для детали i
    const p = P[i - 1], b = pb[i], o1 = at(i, 1), o0 = at(i, 0); let s = an[p.it] ?? 1; s = s * s * (3 - 2 * s); if (p.t === 1 && !(p.v >= 0 ? MV[p.v].cur > 0 : keyOpen(p.k))) s = 0;
    const mv = p.v >= 0 ? MV[p.v] : null, on = mv && mv.cur !== 0; scale[i] = s; for (let a = 0; a < 3; a++) tab[o1 + a] = (b[a] + b[a + 3]) / 2 * QU - .5;
    if (on) { const e = mv.m.elements; for (let r = 0; r < 3; r++) { const o = at(i, 2 + r); tab[o] = e[r]; tab[o + 1] = e[4 + r]; tab[o + 2] = e[8 + r]; tab[o + 3] = e[12 + r]; } } tab[o1 + 3] = s + (on ? 2 : 0);
    const c = M.tint[base(p.it) + '|' + p.m]; if (c && !(kindOf(p.m) === 'light')) { const q = hexLin(c); tab[o0] = q[0]; tab[o0 + 1] = q[1]; tab[o0 + 2] = q[2]; tab[o0 + 3] = 1; } else tab[o0 + 3] = 0;
  }
  function flush() {
    ver++; tex.needsUpdate = true; let any = Object.keys(M.tint).length > 0 || MV.some((o) => o.cur !== 0); if (!any) for (const id in an) if ((I[id]?.alt ? an[id] > 0 : an[id] < 1)) { any = true; break; } G.uMod.value = any ? 1 : 0;
    for (const m of meshes) m.userData.gone = !m.userData.ids.some((i) => !i || scale[i] > .004); K.vis();
  }
  const all = () => { for (let i = 1; i < N; i++) write(i); flush(); };
  // ── движение дверец, ящиков, штор, табуретов
  const m1 = new THREE.Matrix4(), ax = new V3();
  const foe = {}, foes = (id) => (foe[id] ??= [...MV, ...Object.values(doors)].filter((q) => BUMP.some(([a, b]) => (a.test(id) && b.test(q.id)) || (b.test(id) && a.test(q.id)))));
  // шторы и окна движутся вместе, остальные ждут, пока сосед уйдёт с дороги
  const wait = (o) => o.to && !o.sc && !/^mv_win/.test(o.id) && foes(o.id).some((q) => !q.to && Math.abs(q.cur) > .02);
  function pose(o) {
    const e = o.cur; if (o.v) o.m.makeTranslation(o.v[0] * e, o.v[1] * e, o.v[2] * e); else if (o.sc) { const k = 1 + (o.a - 1) * e; o.m.makeScale(1, 1, k); const E = o.m.elements; E[14] = o.p[2] * (1 - k); E[4] = -.10 * e / 2.73; E[12] = .10 * e; } // внизу штора отходит от стены и обходит радиатор
    else { o.m.makeTranslation(o.p[0], o.p[1], o.p[2]).multiply(m1.makeRotationAxis(ax.set(...o.ax), o.a ? o.a * e : e)).multiply(m1.makeScale(1, 1, e ? SHORT[o.id] || 1 : 1)).multiply(m1.makeTranslation(-o.p[0], -o.p[1], -o.p[2])); }
    for (const i of byMv[o.i] || []) write(i); if (o.keys.length) P.forEach((p, i) => { if (p.k >= 0 && o.keys.includes(KEY[p.k])) write(i + 1); });
  }
  const wash = { on: false, v: 0 }; let settle = 0;
  function step(dt, calm) {
    let act = false; const me = K.me;
    for (const o of MV) {
      if (o.spin) { wash.v += ((wash.on ? 5.2 : 0) - wash.v) * Math.min(1, dt * 1.2); if (wash.v > .02) { o.cur = (o.cur + wash.v * dt) % 6.28318; pose(o); act = true; } continue; }
      if (o.cur === o.to) continue; if (wait(o)) { act = true; continue; } const e = o.to - o.cur, q = calm ? 9 : (o.sc ? 1.1 : 1.75) * dt * clamp(Math.abs(e) * 2.4 + .10, .10, 1) * (o.turn ? .6 : 1); o.cur = Math.abs(e) <= q ? o.to : o.cur + Math.sign(e) * q; if (o.turn && o.cur === o.to && Math.abs(o.to % 1) < 1e-6) o.cur = o.to = 0; pose(o); act = true; if (o.cur === o.to) K.settled(o);
    }
    // высокая створка прикрывается, когда в неё упираются
    if (S.view === 'walk') for (const o of MV) if (o.tall && o.to && o.cur === o.to && o.p) { const b = D.hits.find((h) => h.id === o.id).b, w = Math.max(b[3] - b[0], b[5] - b[2]), c = [(b[0] + b[3]) / 2 - o.p[0], (b[2] + b[5]) / 2 - o.p[2]], a = o.a, x = c[0] * Math.cos(a) + c[1] * Math.sin(a), z = -c[0] * Math.sin(a) + c[1] * Math.cos(a), L = Math.hypot(x, z) || 1, t = clamp(((me.x - o.p[0]) * x + (me.z - o.p[2]) * z) / L, 0, w); if (Math.hypot(me.x - o.p[0] - x / L * t, me.z - o.p[2] - z / L * t) < .15) o.to = 0; }
    if (live) { live = false; for (const id in an) { const t = shown(id) ? 1 : 0; if (an[id] !== t) { const v = calm ? t : clamp(an[id] + Math.sign(t - an[id]) * dt * 4.2, 0, 1); an[id] = v; if (v !== t) live = true; for (const i of byItem[id]) write(i); act = true; } } if (!live) settle = .05; }
    if (act) flush(); if (settle > 0 && !live) { settle -= dt; act = true; if (settle <= 0) K.changed(); } return act;
  }
  const changed = () => { live = true; save(); K.wake(3); };
  // ── точное попадание: луч против треугольников, но только в тех кусках, чью коробку он задел
  const inv = new THREE.Matrix4(), lray = (ray, m) => { const r = m ? ray.clone().applyMatrix4(inv.copy(m).invert()) : ray, o = r.origin, d = r.direction; return [(o.x + .5) / QU, (o.y + .5) / QU, (o.z + .5) / QU, d.x, d.y, d.z]; };
  function pick(ray, top) {
    const R0 = lray(ray), mr = {}; let best = 1e9, hit = null;
    for (const m of meshes) {
      const u = m.userData; if (!m.layers.mask || !m.visible || u.gone || u.mat === 'outer') continue; const dg = doors[u.g], base = dg ? (mr[u.g] ??= lray(ray, dg.g.matrix)) : R0, two = m.material.side === THREE.DoubleSide, cut = top ? K.cut(u.clip) : 9, p = u.p16, ix = u.ix;
      for (const r of u.runs) {
        if (scale[r.id] < .5) continue; const pc = P[r.id - 1], v = pc && pc.v >= 0 && MV[pc.v].cur !== 0 ? pc.v : -1, q = v >= 0 ? (mr[v] ??= lray(ray, MV[v].m)) : base, x = r.x; let t0 = 0, t1 = best, ok = true;
        for (let a = 0; a < 3 && ok; a++) { const d = 1 / q[a + 3]; let lo = (x[a] - 2 - q[a]) * d, hi = (x[a + 3] + 2 - q[a]) * d; if (lo > hi) { const c = lo; lo = hi; hi = c; } if (lo > t0) t0 = lo; if (hi < t1) t1 = hi; if (t0 > t1) ok = false; } if (!ok) continue;
        const [ox, oy, oz, dx, dy, dz] = q; for (let t = r.a; t < r.b; t += 3) {
          const a = ix[t] * 4, b = ix[t + 1] * 4, c = ix[t + 2] * 4, ax0 = p[a], ay = p[a + 1], az = p[a + 2], ex = p[b] - ax0, ey = p[b + 1] - ay, ez = p[b + 2] - az, fx = p[c] - ax0, fy = p[c + 1] - ay, fz = p[c + 2] - az, hx = dy * fz - dz * fy, hy = dz * fx - dx * fz, hz = dx * fy - dy * fx, det = ex * hx + ey * hy + ez * hz; if (two ? Math.abs(det) < 1e-3 : det < 1e-3) continue;
          const f = 1 / det, sx = ox - ax0, sy = oy - ay, sz = oz - az, U = f * (sx * hx + sy * hy + sz * hz); if (U < 0 || U > 1) continue; const qx = sy * ez - sz * ey, qy = sz * ex - sx * ez, qz = sx * ey - sy * ex, V = f * (dx * qx + dy * qy + dz * qz); if (V < 0 || U + V > 1) continue; const T = f * (fx * qx + fy * qy + fz * qz); if (T > 1 && T < best) { if (top && ray.origin.y + T * QU * ray.direction.y > cut) continue; best = T; hit = { id: r.id, m, v }; }
        }
      }
    }
    if (!hit) return null; const pc = P[hit.id - 1]; return { t: best * QU, id: hit.id, it: base(pc.it), mat: pc.m, v: pc.v, lamp: hit.m.userData.lamp, room: hit.m.userData.room, m: hit.m };
  }
  // ── перекраска, убрать, вернуть, заменить
  const mats = (id) => { const s = [], L = bits(id), deep = L.every((i) => P[i - 1].t === 1); for (const i of L) { const p = P[i - 1]; if (!NOPAINT.test(p.m) && kindOf(p.m) !== 'light' && (deep || p.t !== 1) && !s.includes(p.m)) s.push(p.m); } const ar = (m) => { let a = 0; for (const i of L) if (P[i - 1].m === m) { const b = pb[i]; a = Math.max(a, (b[3] - b[0]) * (b[4] - b[1]) + (b[3] - b[0]) * (b[5] - b[2]) + (b[5] - b[2]) * (b[4] - b[1])); } return a; }; return s.sort((a, b) => ar(b) - ar(a)); };
  const like = (id) => { const k = id.replace(/~\d$/, ''), t = id.slice(k.length), r = /^(stool|night|sconce|pil|book|mug|garment|shoe|towels|sbox|basket|bottle|jar|sh|tumbler|frame|vase)\d+$/.exec(k), g = r ? new RegExp('^' + r[1] + '\\d+$') : /^d_(bed|bath|hall)$/.test(k) ? /^d_(bed|bath|hall)$/ : /^wall_(liv|bed|hall)$/.test(k) ? /^wall_(liv|bed|hall)$/ : /^fl_(liv|bed)$/.test(k) ? /^fl_(liv|bed)$/ : /^fl_(bath|hall|kit)$/.test(k) ? /^fl_(bath|hall|kit)$/ : /^k_(low|up|ant)$/.test(k) ? /^k_(low|up|ant)$/ : /^(win_bed|win_liv)$/.test(k) ? /^win_/ : null; return g ? Object.keys(byItem).filter((q) => (t ? q.endsWith(t) && g.test(q.slice(0, -t.length)) : !q.includes('~') && g.test(q))) : [id]; };
  function tint(ids, mat, c) { for (const id of ids) { const k = id + '|' + mat; if (c) M.tint[k] = c; else delete M.tint[k]; for (const q in I) if (q === id || (I[q].over && I[q].alt === id)) for (const i of byItem[q] || []) if (P[i - 1].m === mat) write(i); } flush(); save(); K.wake(2); }
  const colorOf = (id, mat) => M.tint[id + '|' + mat] || linHex(K.alb(mat, id));
  const remove = (id) => { const b = I[id]?.alt || id; M.off[b] = 1; drop0(b); changed(); return b; }, restore = (id) => { delete M.off[id]; changed(); }, restoreAll = () => { M.off = {}; changed(); };
  const alts = (id) => { const b = I[id]?.alt || id; return Object.keys(I).filter((k) => I[k].alt === b); };
  // кухня меняет фасады целиком; дверцы с накладками можно не закрывать
  const SET = [['k_low', 'k_up', 'k_ant']];
  function swap(id) { const b = I[id]?.alt || id, n = alts(b).length; if (!n) return null; const k = ((M.alt[b] || 0) + 1) % (n + 1); for (const q of SET.find((s) => s.includes(b)) || [b]) { if (k) M.alt[q] = k; else delete M.alt[q]; if (!I[q + '~1'].over) drop0(q); for (const i of bits(q)) write(i); } changed(); return altId(b); }
  // какой станет обстановка, если вещь убрать или заменить на следующую: по этому свет готовится заранее
  const ahead = (id) => { const b = I[id]?.alt || id, n = alts(b).length, L = []; if (I[b]?.rm) L.push({ off: { ...M.off, [b]: 1 }, alt: M.alt }); if (n) { const alt = { ...M.alt }, k = ((M.alt[b] || 0) + 1) % (n + 1); for (const q of SET.find((s) => s.includes(b)) || [b]) if (k) alt[q] = k; else delete alt[q]; L.push({ off: M.off, alt }); } return L; };
  const skins = (id) => { const k = id.replace(/~\d$/, ''); if (/^fl_(?!log)/.test(id)) return SKINS.floor; return meshes.some((m) => m.userData.own === id && !/^fl_/.test(id)) ? [...new Set([D.meshes.find((m) => m.own === id).mat, ...SKINS.soft])].slice(0, 5) : /^fl_/.test(k) ? SKINS.floor : null; };
  const skinOwn = (id) => D.meshes.find((m) => m.own === id)?.mat;
  function skin(ids, mat) { for (const id of ids) { const m0 = D.meshes.find((m) => m.own === id); if (!m0) continue; if (mat && mat !== m0.mat) M.skin[id] = mat; else delete M.skin[id]; delete M.tint[id + '|' + m0.mat]; K.reskin(id); for (const i of byItem[id]) write(i); } flush(); save(); K.wake(3); }
  const reset = () => { M.tint = {}; M.glow = {}; const s = Object.keys(M.skin); M.skin = {}; s.forEach(K.reskin); all(); save(); K.changed(); }, resetAll = () => { M.off = {}; M.alt = {}; M.lamp = {}; reset(); changed(); };
  // ── сохранение варианта: в телефоне и в ссылке
  let sT; const pack = () => { const o = {}; for (const k of ['off', 'tint', 'alt', 'lamp', 'glow', 'skin']) if (Object.keys(M[k]).length) o[k] = k === 'off' ? Object.keys(M.off) : M[k]; if (Object.entries(S.wall).some(([k, v]) => v !== K.wall0[k])) o.wall = S.wall; return o; };
  function save() { clearTimeout(sT); sT = setTimeout(() => { try { const o = pack(); Object.keys(o).length ? localStorage.setItem('kv-mod', JSON.stringify(o)) : localStorage.removeItem('kv-mod'); } catch { /* приватный режим */ } }, 250); ui.changes?.(); }
  function restoreFrom(o) { // чужая ссылка или старая запись могут называть предметы, которых уже нет
    if (!o || typeof o !== 'object') return; const okc = (c) => /^#[0-9a-f]{6}$/.test(c); for (const id of o.off || []) if (I[id]?.rm && !I[id].alt) M.off[id] = 1; for (const k in o.tint || {}) { const [id] = k.split('|'); if (byItem[id] && okc(o.tint[k])) M.tint[k] = o.tint[k]; } for (const s in o.alt || {}) if (I[s + '~' + o.alt[s]]) M.alt[s] = +o.alt[s]; for (const l in o.lamp || {}) if (LAMPS[l]) M.lamp[l] = !!o.lamp[l]; for (const l in o.glow || {}) if (LAMPS[l] && okc(o.glow[l])) M.glow[l] = o.glow[l]; for (const id in o.skin || {}) if (D.meshes.some((m) => m.own === id) && [...SKINS.soft, ...SKINS.floor, 'drapeF'].includes(o.skin[id])) M.skin[id] = o.skin[id]; for (const z in o.wall || {}) if (S.wall[z] && K.wallOk(z, o.wall[z])) S.wall[z] = o.wall[z];
  }
  function start(o) { restoreFrom(o); for (const id in an) an[id] = shown(id) ? 1 : 0; all(); }
  // ── подписи
  const LOC = { 'el': 'Выключатели и розетки' }, name = (id) => LOC[id] || I[id]?.n || 'Предмет';
  const mvLabel = (o) => (o.turn ? 'Повернуть' : o.sc ? (o.to ? 'Раздвинуть' : 'Задёрнуть') : o.to ? 'Закрыть' : 'Открыть');
  function toggle(id, v) { const o = mvOf[id]; if (!o) return; if (o.turn) o.to = Math.round(o.to * 4 + 1) / 4; else {
    o.to = v ?? !o.to ? 1 : 0; if (o.sc) for (const q of MV) if (q.sc) q.to = o.to; if (o.to) { if (o.keys.length) K.need(); for (const q of foes(id)) q.to = 0; } } K.wake(3); return o; }
  const drop0 = (b) => { for (const o of MV) if (o.it === b && !o.turn) { o.to = o.cur = 0; pose(o); } };
  const closeAll = () => { for (const o of MV) if (!o.turn && !o.sc) o.to = 0; wash.on = false; };
  const cols = () => D.cols.filter((c) => !c[6] || shown(c[6]));
  const curtain = () => { const c = MV.filter((o) => o.sc); return c.length ? c.reduce((a, o) => a + o.cur, 0) / c.length : 0; };
  const isOpen = (id) => !!mvOf[id]?.to, count = () => Object.keys(M.off).length;
  return { tex, index, step, pick, tint, mats, like, base, colorOf, remove, restore, restoreAll, swap, ahead, alts, altId, skins, skin, skinOwn, SKINN, PART, reset, resetAll, pack, start, name, mvOf, MV, mvLabel, toggle, closeAll, foes, wait, curtain, cols, shown, present, isOpen, count, wash, write, all, save, M, I, P, byItem, scale, pb, changed, get ver() { return ver; } };
}
