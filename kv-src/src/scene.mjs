// Квартира 33,9 м²: вся геометрия, источники света, препятствия и точки взаимодействия.
import * as THREE from 'three';
import * as G from './geo.mjs';
const { rbox, cushion, pillow, pillowEdge, tube, bent, lathe, cyl, ring, loft, extrude, shell, curtain, drape, rnd } = G;
import { H, ROOMS, roomAt } from './rooms.mjs'; import { live } from './live.mjs';
export { H, ROOMS, roomAt };

export function buildScene() {
  G.reseed(20);
  // items — всё, что можно выбрать, перекрасить и (если rm) убрать; big — крупная мебель, slot — место, где есть замены
  const parts = [], cols = [], lights = [], items = {}, cnt = {}, hits = []; hits.push = (...a) => { for (const h of a) hits[hits.length] = { ...h, it: h.it || ctx.item || undefined }; return hits.length; };
  let ctx = { g: 's', clip: 'in', m: null };
  const M4 = new THREE.Matrix4();
  // lm: плотность светокарты (0 — деталь освещается зондом комнаты)
  const add = (geo, mat, o = {}) => {
    if (!/^(sink|leaf)/.test(mat) && !o.raw) G.outward(geo);
    if (ctx.m) geo.applyMatrix4(ctx.m);
    parts.push({ geo, mat, g: o.g || ctx.g, clip: o.clip || ctx.clip, lm: o.lm ?? 1, solid: !!o.solid, box: o.box || null, cast: o.cast !== false, lamp: o.lamp || ctx.lamp || null, room: o.room || ctx.room || null, face: o.face || ctx.face || null, open: !!(o.open || ctx.open), item: o.item || ctx.item || null });
    return geo;
  };
  const wuv = (g, sx = 0, sy = 0) => { const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const a = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))], k = a.indexOf(Math.max(...a)); u.setXY(i, (k === 0 ? p.getZ(i) : p.getX(i)) + sx, (k === 1 ? p.getZ(i) : p.getY(i)) + sy); } return g; };
  const T = (g, x, y, z, rx = 0, ry = 0, rz = 0) => { if (rx || ry || rz) g.applyMatrix4(M4.makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); return g.translate(x, y, z); };
  const abox = (w, h, d, x, y, z) => tb([x - w / 2, y - h / 2, z - d / 2, x + w / 2, y + h / 2, z + d / 2]);
  const tb = (b) => (!ctx.m ? b : ctx.t ? [b[0] + ctx.t[0], b[1], b[2] + ctx.t[1], b[3] + ctx.t[0], b[4], b[5] + ctx.t[1]] : null);
  // короб в мировых координатах, оси только кратны прямому углу
  const wb = (b) => { const p = tp([b[0], b[1], b[2]]), q = tp([b[3], b[4], b[5]]); return [0, 1, 2].map((i) => +Math.min(p[i], q[i]).toFixed(4)).concat([0, 1, 2].map((i) => +Math.max(p[i], q[i]).toFixed(4))); };
  const tp = (p) => { if (!ctx.m) return p; const v = new THREE.Vector3(...p).applyMatrix4(ctx.m); return [v.x, v.y, v.z]; };
  // сдвиг группы предметов целиком: едут и геометрия, и свет, и препятствия
  const mv = (dx, dz, fn) => { const o = ctx, m = new THREE.Matrix4().makeTranslation(dx, 0, dz), t = o.t || [0, 0]; ctx = { ...o, m: o.m ? o.m.clone().multiply(m) : m, t: o.m && !o.t ? null : [t[0] + dx, t[1] + dz] }; fn(); ctx = o; };
  const B = (w, h, d, x, y, z, mat, o = {}) => {
    const g = rbox(w, h, d, o.r ?? Math.min(0.0025, Math.min(w, h, d) * 0.3), o.seg || 1, o.grain ?? -1, 1);
    T(g, x, y, z, o.rx, o.ry, o.rz); if (o.wuv) wuv(g, o.sx, o.sy);
    return add(g, mat, { ...o, box: o.rx || o.ry || o.rz ? null : abox(w, h, d, x, y, z) });
  };
  const R = (w, h, d, r, x, y, z, mat, o = {}) => B(w, h, d, x, y, z, mat, { r, seg: r > 0.008 ? 3 : 2, ...o });
  // Плоские коробки без фасок: стены и состыкованные плиты.
  const P = (x1, y1, z1, x2, y2, z2, mat, o = {}) => {
    const g = new THREE.BoxGeometry(x2 - x1, y2 - y1, z2 - z1); g.translate((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2); wuv(g, o.sx, o.sy);
    return add(g, mat, { ...o, box: tb([x1, y1, z1, x2, y2, z2]) });
  };
  const C = (r1, r2, h, x, y, z, mat, o = {}) => add(T(cyl(r1, r2, h, o), x, y, z, o.rx, o.ry, o.rz), mat, o);
  const Lt = (pts, x, y, z, mat, o = {}) => { const g = lathe(pts, o); if (o.sx || o.sz) g.scale(o.sx || 1, 1, o.sz || 1); return add(T(g, x, y, z, o.rx, o.ry, o.rz), mat, o); };
  const Tu = (pts, r, mat, o = {}) => add(tube(pts, r, o), mat, { lm: 0.6, ...o });
  const Be = (pts, b, r, mat, o = {}) => add(bent(pts, b, r, o), mat, { lm: 0.6, ...o });
  const at = (x, y, z, ry, fn) => { const o = ctx; const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z); ctx = { ...o, t: null, m: o.m ? o.m.clone().multiply(m) : m }; fn(); ctx = o; };
  const grp = (c, fn) => { const o = ctx; ctx = { ...o, ...c }; fn(); ctx = o; };
  const col = (x1, x2, z1, z2, h = 1, soft) => { const t = ctx.t || [0, 0], c = [x1 + t[0], x2 + t[0], z1 + t[1], z2 + t[1], h]; c.push(soft ? 1 : 0); if (ctx.item && items[ctx.item].rm) c.push(ctx.item); cols.push(c); };
  const it = (id, n, o, fn) => { if (typeof o === 'function') { fn = o; o = {}; } items[id] ??= { n, rm: 1, ...o }; grp({ item: id }, fn); }, pr = (k, n, fn) => it(k + (cnt[k] = (cnt[k] || 0) + 1), n, fn), as = (k, n, f) => (...a) => pr(k, n, () => f(...a));
  // накладной вариант: основа остаётся, поверх ложится рамка или рейка и ездит вместе с ней
  const FACN = ['С рамкой', 'Рифлёные'], over = (id, k, n, fn) => it(id + '~' + k, n, { alt: id, over: 1, big: items[id].big }, fn);
  const overlay = (id, w, h, mat, place, { names = FACN, frame = {}, reed = {}, lm = 1 } = {}) => { over(id, 1, names[0], () => add(place(G.facadeFrame(w, h, frame)), mat, { raw: 1, lm })); const { mx = 0, my = 0, ...o } = reed; over(id, 2, names[1], () => { add(place(G.reeds(w - 2 * mx, h - 2 * my, o)), mat, { raw: 1, lm: lm * 0.55 }); add(place(new THREE.PlaneGeometry(w - 2 * mx, h - 2 * my).translate(0, 0, 0.0007)), 'black', { raw: 1, lm: 0.3 }); }); };
  const lamp = (id, fn) => grp({ lamp: id }, fn), skip = (n) => { for (let i = 0; i < n * 2; i++) rnd(); };
  const plane = (w, h, x, y, z, ry, mat, o = {}) => { const g = new THREE.PlaneGeometry(w, h); if (o.rx) g.rotateX(o.rx); return add(T(g, x, y, z, 0, ry), mat, o); };
  const area = (set, w, h, pos, to, p, c = 'led') => lights.push({ t: 'area', set, w, h, pos: tp(pos), to: tp(to), p, c, lamp: ctx.lamp, open: ctx.open ? 1 : 0 });
  const spot = (pos, to, p, size = 78) => lights.push({ t: 'spot', set: 'B', pos: tp(pos), to: tp(to), p, size, lamp: ctx.lamp });

  // ───── Оболочка по плану застройщика (жилая 3,78×2,88; кухня 4,24×3,05 с нишей; СУ 2,28×1,72) ─────
  const wall = (x1, z1, x2, z2, y1, y2, mat, clip = 'in', o = {}) => { P(x1, y1, z1, x2, y2, z2, mat, { solid: true, clip, ...o }); if (y1 < 1.5 && y2 > 0.4) col(x1, x2, z1, z2, y2); };
  P(0, -0.22, 0, 6.97, -0.025, 6.54, 'concrete', { lm: 0.5 });
  const floor = (x1, z1, x2, z2, mat, swap) => {
    const g = new THREE.PlaneGeometry(x2 - x1, z2 - z1); g.rotateX(-Math.PI / 2); g.translate((x1 + x2) / 2, 0, (z1 + z2) / 2);
    const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) swap ? u.setXY(i, p.getZ(i), p.getX(i)) : u.setXY(i, p.getX(i), p.getZ(i));
    add(g, mat, { lm: 1.25 });
  };
  const fl = (r, ...a) => it('fl_' + r, 'Пол', { rm: 0 }, () => floor(...a)); fl('bed', 0.40, 0.25, 4.22, 3.18, 'floorWood', true); fl('liv', 1.10, 3.18, 4.16, 6.28, 'floorWood', true);
  fl('bath', 4.22, 0.25, 6.54, 2.03, 'slate'); fl('hall', 4.22, 2.03, 6.97, 3.18, 'slate'); fl('kit', 4.16, 3.18, 5.48, 6.28, 'slate'); fl('hall', 5.48, 3.18, 6.97, 3.96, 'slate'); fl('kit', 5.48, 3.96, 6.37, 6.28, 'slate'); fl('log', 0.02, 3.56, 0.88, 6.48, 'deck');
  B(0.016, 0.005, 2.60, 4.16, 0.0015, 4.72, 'metal'); B(0.016, 0.005, 0.84, 4.22, 0.0015, 2.60, 'metal'); B(0.75, 0.005, 0.016, 5.41, 0.0015, 2.03, 'metal');

  // углы относятся к боковым стенам: в разрезе они уходят вместе с ними и торцы не торчат
  wall(0.40, 0, 6.54, 0.25, 0, H, 'concrete', 'N'); wall(0, 0, 0.40, 0.25, 0, H, 'concrete', 'W'); wall(6.54, 0, 6.97, 0.25, 0, H, 'concrete', 'E'); wall(1.205, 6.28, 6.37, 6.54, 0, H, 'concrete', 'S'); wall(6.37, 6.28, 6.97, 6.54, 0, H, 'concrete', 'E'); wall(0.07, 6.46, 1.205, 6.54, 0, H, 'concrete', 'S'); wall(0, 6.46, 0.07, 6.54, 0, H, 'concrete', 'W');
  wall(0, 0.25, 0.40, 0.95, 0, H, 'concrete', 'W'); wall(0, 2.43, 0.40, 3.13, 0, H, 'concrete', 'W'); wall(0, 0.95, 0.40, 2.43, 0, 0.72, 'concrete', 'W'); wall(0, 0.95, 0.40, 2.43, 2.42, H, 'concrete', 'W');
  wall(0, 3.13, 1.205, 3.56, 0, H, 'plaster', 'W'); wall(0, 5.90, 0.07, 6.46, 0, H, 'concrete', 'W');
  // стена с балконным блоком: дверь 3,66–4,52 и окно 4,52–5,17
  wall(0.86, 3.56, 1.205, 3.66, 0, H, 'plaster'); wall(0.86, 5.17, 1.205, 6.46, 0, H, 'plaster'); wall(0.86, 4.52, 1.205, 5.17, 0, 0.72, 'plaster'); wall(0.86, 3.66, 1.205, 5.17, 2.42, H, 'plaster'); P(1.0, 0, 6.28, 1.205, H, 6.46, 'plaster', { clip: 'S' });
  // восток: шахты и стена входа
  wall(6.54, 0.25, 6.97, 1.97, 0, H, 'plaster', 'E'); wall(6.78, 2.09, 6.97, 2.27, 0, H, 'plaster', 'E'); wall(6.78, 3.27, 6.97, 3.86, 0, H, 'plaster', 'E'); wall(6.78, 2.27, 6.97, 3.27, 2.14, H, 'plaster', 'E');
  wall(6.02, 4.09, 6.97, 5.63, 0, H, 'plaster', 'E'); wall(6.37, 5.63, 6.97, 6.28, 0, H, 'plaster', 'E');
  // перегородки
  wall(4.18, 0.25, 4.26, 2.03, 0, H, 'plaster'); wall(4.18, 2.03, 4.26, 2.09, 0, H, 'plaster'); wall(4.18, 2.09, 4.26, 2.18, 0, H, 'plaster'); wall(4.18, 2.18, 4.26, 3.02, 2.15, H, 'plaster'); wall(4.18, 3.02, 4.26, 3.13, 0, H, 'plaster');
  wall(4.26, 1.97, 5.035, 2.09, 0, H, 'plaster'); wall(5.035, 1.97, 5.78, 2.09, 2.15, H, 'plaster'); wall(5.78, 1.97, 6.78, 2.09, 0, H, 'plaster'); wall(6.78, 1.97, 6.97, 2.09, 0, H, 'plaster', 'E');
  wall(1.205, 3.13, 4.16, 3.23, 0, H, 'plaster'); wall(4.16, 3.13, 4.455, 3.23, 0, H, 'plaster'); wall(0.40, 3.13, 1.205, 3.14, 0, H, 'plaster'); wall(4.455, 3.13, 5.29, 3.23, 2.15, H, 'plaster'); wall(5.29, 3.13, 5.52, 3.23, 0, H, 'plaster'); wall(5.44, 3.23, 5.52, 3.86, 0, H, 'plaster'); wall(5.44, 3.86, 6.78, 4.09, 0, H, 'plaster'); wall(6.78, 3.86, 6.97, 4.09, 0, H, 'plaster', 'E');
  // внутренняя отделка наружных стен
  grp({ clip: 'S' }, () => { P(1.205, 0, 6.272, 4.16, H, 6.28, 'plaster'); P(4.16, 0, 6.272, 6.37, H, 6.28, 'plaster'); }); grp({ clip: 'N' }, () => P(0.40, 0, 0.25, 4.18, H, 0.258, 'plaster'));
  grp({ clip: 'W' }, () => { P(0.40, 0, 0.25, 0.408, H, 0.95, 'plaster'); P(0.40, 0, 2.43, 0.408, H, 3.13, 'plaster'); P(0.40, 0, 0.95, 0.408, 0.72, 2.43, 'plaster'); P(0.40, 2.42, 0.95, 0.408, H, 2.43, 'plaster'); });
  grp({ clip: 'N' }, () => P(4.26, 0, 0.25, 6.54, H, 0.258, 'slate')); grp({ clip: 'E' }, () => P(6.532, 0, 0.258, 6.54, H, 1.97, 'slate'));
  P(4.26, 0, 0.258, 4.268, H, 1.97, 'slate'); P(4.268, 0, 1.962, 5.015, H, 1.97, 'slate'); P(5.80, 0, 1.962, 6.532, H, 1.97, 'slate'); P(5.015, 2.17, 1.962, 5.80, H, 1.97, 'slate');

  // теневой плинтус и теневой зазор под потолком
  const skirt = (x1, z1, x2, z2, clip = 'in') => grp({ clip }, () => { P(x1, 0, z1, x2, 0.05, z2, 'black', { lm: 0.5 }); P(x1, H - 0.016, z1, x2, H, z2, 'black', { lm: 0.4, g: 'ceil' }); });
  skirt(0.408, 3.122, 4.18, 3.13); skirt(1.213, 3.23, 4.43, 3.238); skirt(1.205, 5.19, 1.213, 6.27); skirt(4.26, 2.10, 4.268, 2.16); skirt(4.28, 3.122, 4.44, 3.13); skirt(5.81, 2.09, 6.78, 2.098); skirt(5.432, 3.24, 5.44, 4.09); skirt(5.44, 4.09, 5.45, 4.098);
  skirt(1.22, 6.264, 3.9, 6.272, 'S'); skirt(0.408, 0.95, 0.416, 2.43, 'W'); skirt(5.31, 3.23, 5.44, 3.238);

  // окно спальни
  const win = (x, z1, z2, y1, y2, mid, id, extra) => {
    const zs = mid ? [z1 + 0.028, mid, z2 - 0.028] : [z1 + 0.028, z2 - 0.028], hh = y2 - y1, yc = (y1 + y2) / 2;
    zs.forEach((z, i) => R(0.07, hh, mid && i === 1 ? 0.07 : 0.056, 0.006, x, yc, z, 'black', { lm: 0.6 })); for (const y of [y1 + 0.028, y2 - 0.028]) R(0.07, 0.056, z2 - z1 - 0.1, 0.006, x, y, (z1 + z2) / 2, 'black', { lm: 0.6 });
    for (let i = 0; i < zs.length - 1; i++) grp({ g: 'mv_' + id + i }, () => { const a = zs[i] + 0.034, b = zs[i + 1] - 0.034, c = (a + b) / 2, l = mid ? !i : false; hits.push({ id: 'mv_' + id + i, n: 'окно', b: tb([x - 0.01, y1 + 0.03, a, x + 0.06, y2 - 0.03, b]), mv: { ax: [0, 1, 0], p: tp([x + 0.043, 0, l ? a : b]), a: l ? 1.25 : -1.25 } }); if (extra && i === zs.length - 2) extra(); for (const z of [a + 0.02, b - 0.02]) R(0.05, hh - 0.12, 0.04, 0.005, x + 0.018, yc, z, 'black', { lm: 0.5 }); for (const y of [y1 + 0.078, y2 - 0.078]) R(0.05, 0.04, b - a - 0.08, 0.005, x + 0.018, y, c, 'black', { lm: 0.5 }); /* притвор закрывает щель между створкой и рамой */ for (const z of [a, b]) R(0.007, hh - 0.092, 0.024, 0.002, x + 0.041, yc, z, 'black', { lm: 0.4 }); for (const y of [y1 + 0.058, y2 - 0.058]) R(0.007, 0.024, b - a, 0.002, x + 0.0405, y, c, 'black', { lm: 0.4 }); P(x + 0.004, y1 + 0.09, a + 0.03, x + 0.014, y2 - 0.09, b - 0.03, 'glass', { lm: 0, cast: false }); });
  };
  grp({ clip: 'W' }, () => { R(0.36, 0.032, 1.56, 0.008, 0.292, 0.737, 1.69, 'white'); R(0.17, 0.010, 1.50, 0.003, 0.045, 0.727, 1.69, 'black', { lm: 0.5, rz: 0.05 }); it('win_bed', 'Окно', { rm: 0 }, () => win(0.14, 0.95, 2.43, 0.735, 2.42, 1.69, 'win', () => { R(0.02, 0.12, 0.026, 0.006, 0.19, 1.5, 1.755, 'metal', { lm: 0.5 }); R(0.024, 0.022, 0.11, 0.008, 0.212, 1.545, 1.80, 'metal', { lm: 0.5 }); })); });
  // остекление лоджии
  grp({ clip: 'W' }, () => {
    P(0.025, 0.06, 3.58, 0.045, 0.9, 5.88, 'smoked', { lm: 0, cast: false }); P(0.03, 0.95, 3.58, 0.04, H - 0.07, 5.88, 'glass', { lm: 0, cast: false });
    for (const z of [3.588, 4.35, 5.11, 5.872]) R(0.06, H - 0.06, 0.055, 0.006, 0.035, H / 2, z, 'black', { lm: 0.6 }); for (const y of [0.03, 0.925, H - 0.026]) R(0.064, 0.056, 2.26, 0.006, 0.035, y, 4.73, 'black', { lm: 0.6 });
  });
  col(0, 0.08, 3.56, 5.9, H);
  // балконный блок
  it('win_liv', 'Окно', { rm: 0 }, () => win(1.10, 4.52, 5.17, 0.735, 2.42, 0, 'winl')); R(0.41, 0.032, 0.70, 0.008, 1.048, 0.737, 4.845, 'white'); R(0.34, 0.03, 0.86, 0.006, 1.03, 0.012, 4.09, 'black', { lm: 0.7 });
  for (const z of [3.678, 4.502]) R(0.07, 2.40, 0.036, 0.005, 1.10, 1.215, z, 'black', { lm: 0.6 }); R(0.07, 0.036, 0.80, 0.005, 1.10, 2.40, 4.09, 'black', { lm: 0.6 });
  col(0.86, 1.205, 4.52, 5.17, H);

  // двери: короб, полотно, ручка на розетке. ang — угол, в котором полотно запечено, open — угол открытия
  const door = (px, pz, w, ax, ang, key, mat, open = ang) => it('d_' + key, 'Дверь', { rm: 0 }, () => {
    const s = Math.sign(w), L = Math.abs(w), dp = key === 'bed' ? 0.10 : 0.14, glass = key === 'bal';
    if (!glass) grp({ clip: 'wi' }, () => {
      if (ax === 'Z') { for (const z of [pz + 0.011 * s, pz + w - 0.011 * s]) B(dp, 2.15, 0.022, px, 1.075, z, 'black', { lm: 0.6 }); B(dp, 0.022, L, px, 2.139, pz + w / 2, 'black', { lm: 0.6 }); }
      else { for (const x of [px + 0.011 * s, px + w - 0.011 * s]) B(0.022, 2.15, dp, x, 1.075, pz, 'black', { lm: 0.6 }); B(L, 0.022, dp, px + w / 2, 2.139, pz, 'black', { lm: 0.6 }); }
    });
    grp({ g: 'door_' + key, clip: 'wi' }, () => at(px, 0, pz, ang, () => {
      const l = L - 0.05, c = s * (0.025 + l / 2), h = s * (0.025 + l - 0.055);
      if (glass) { for (const q of [0.025 + 0.035, 0.025 + l - 0.035]) R(0.05, 2.34, 0.07, 0.005, 0.01, 1.205, q, 'black', { lm: 0.6 }); for (const [y, hh] of [[0.10, 0.13], [2.34, 0.07]]) R(0.05, hh, l - 0.13, 0.005, 0.01, y, c, 'black', { lm: 0.6 }); P(0.005, 0.16, 0.09, 0.015, 2.31, l - 0.04, 'glass', { lm: 0, cast: false }); }
      else ax === 'Z' ? R(0.042, 2.115, l, 0.003, 0, 1.064, c, mat, { grain: 1 }) : R(l, 2.115, 0.042, 0.003, c, 1.064, 0, mat, { grain: 1 });
      if (!glass) for (const q of [-1, 1]) overlay('d_' + key, l - 0.006, 2.109, mat, (g) => (ax === 'Z' ? T(g, q * 0.021, 1.064, c, 0, q * Math.PI / 2) : T(g, c, 1.064, q * 0.021, 0, q > 0 ? 0 : Math.PI)), { names: ['Дверь с филёнками', 'Рифлёная дверь'], frame: { b: 0.105, mid: [-0.12] }, reed: { mx: 0.10, my: 0.10, p: 0.034, t: 0.008 }, lm: 0.45 });
      for (const q of glass ? [1] : [-1, 1]) {
        const p = (a, b, y = 1.0) => (ax === 'Z' ? [q * a + (glass ? 0.012 : 0), y, b] : [b, y, q * a]), rr = ax === 'Z' ? { rz: Math.PI / 2 } : { rx: Math.PI / 2 };
        C(0.024, 0.024, 0.008, ...p(0.025, h), 'metal', { ...rr, lm: 0.6 }); if (!glass) C(0.022, 0.022, 0.006, ...p(0.024, h, 0.92), 'metal', { ...rr, lm: 0.6 });
        Be([p(0.02, h), p(0.062, h), p(0.062, h - s * 0.12)], 0.018, 0.0085, 'metal');
      }
    }));
    hits.push({ id: 'door_' + key, door: { x: px, z: pz, w, ax, ang, open }, h: 2.13 });
  });
  door(4.22, 3.02, -0.84, 'Z', 1.50, 'bed', 'doorW'); door(5.78, 2.03, -0.745, 'X', 0, 'bath', 'graphite', 1.50); door(5.29, 3.18, -0.835, 'X', 1.52, 'hall', 'doorW'); door(1.10, 3.70, 0.78, 'Z', 0, 'bal', 'black', 1.48);

  // выключатели и розетки
  const sw = (x, y, z, ry, dbl, room, clip = 'in') => it('el', 'Выключатели', { rm: 0 }, () => { grp({ clip }, () => at(x, y, z, ry, () => { const w = dbl ? 0.152 : 0.082; R(w, 0.082, 0.008, 0.003, 0, 0, 0.002, 'black', { lm: 0.7 }); for (const q of dbl ? [-0.036, 0.036] : [0]) R(0.058, 0.058, 0.008, 0.002, q, 0, 0.0055, 'graphite', { lm: 0.7 }); })); hits.push({ id: 'sw_' + room, p: [x, y, z], r: 0.13 }); });
  sw(3.30, 0.96, 3.128, Math.PI, true, 'bed'); sw(4.36, 0.96, 3.128, Math.PI, true, 'hall'); sw(5.36, 0.96, 3.232, 0, false, 'kit'); sw(5.90, 1.0, 1.960, Math.PI, false, 'bath'); sw(4.30, 0.96, 3.232, 0, true, 'liv');
  const sock = (x, y, z, ry, clip = 'in') => it('el', 'Выключатели', { rm: 0 }, () => grp({ clip }, () => at(x, y, z, ry, () => { R(0.082, 0.082, 0.007, 0.003, 0, 0, 0.002, 'black', { lm: 0.7 }); C(0.022, 0.022, 0.004, 0, 0, 0.005, 'graphite', { rx: Math.PI / 2, lm: 0.7 }); })));
  sock(3.62, 0.28, 3.232, 0); sock(1.30, 0.28, 3.232, 0); sock(1.207, 0.28, 5.30, Math.PI / 2);

  function book_(w, h, d, x, y, z, ry, mat) { at(x, y, z, ry, () => { B(w, 0.002, d, 0, h / 2 - 0.001, 0, mat, { lm: 0.8 }); B(w, 0.002, d, 0, -h / 2 + 0.001, 0, mat, { lm: 0.5 }); B(0.0025, h, d, -w / 2, 0, 0, mat, { lm: 0.7 }); B(w - 0.005, h - 0.004, d - 0.006, -0.0005, 0, 0, 'paper', { lm: 0.7 }); }); }
  function mug_(x, y, z, a, mat = 'ceramic', k = 1) { Lt([[0, 0.003], [0.021, 0.002], [0.0235, 0], [0.0265, 0.0008], [0.0305, 0.0035], [0.0333, 0.0085], [0.0348, 0.016], [0.0356, 0.030], [0.036, 0.068], [0.0357, 0.0702], [0.0350, 0.0712], [0.0341, 0.0705], [0.0337, 0.068], [0.0333, 0.030], [0.032, 0.015], [0.027, 0.008], [0, 0.0065]].map(([a, b]) => [a * k, b]), x, y, z, mat, { spline: false, seg: 36 }); C(0.0322 * k, 0.0322 * k, 0.002, x, y + 0.055, z, 'coffee', { lm: 0.5 }); at(x, y, z, a, () => Tu([[0.034 * k, 0.058, 0], [0.056 * k, 0.055, 0], [0.058 * k, 0.03, 0], [0.034 * k, 0.018, 0]], 0.0042, mat, { rad: 10 })); }
  function sprig(x, y, z, i) {
    const a = i * 2.4 + 0.3 * rnd(), l = 0.17 + rnd() * 0.10, sp = 0.05 + 0.03 * rnd(), dx = Math.cos(a) * sp, dz = Math.sin(a) * sp, P2 = [[x, y - 0.06, z], [x + dx * 0.22, y + l * 0.35, z + dz * 0.22], [x + dx * 0.6, y + l * 0.75, z + dz * 0.6], [x + dx, y + l, z + dz]]; Tu(P2, 0.0009, 'dry', { lm: 0, rad: 5 });
    const d = new THREE.Vector3(dx * 1.2, l * 0.42, dz * 1.2).normalize(), H = 0.026 + 0.009 * rnd(), R = H * 0.25, q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d), c = new THREE.Vector3(...P2[3]);
    const g = lathe([[0, 0], [R * 0.62, H * 0.12], [R, H * 0.42], [R * 0.78, H * 0.74], [R * 0.3, H * 0.95], [0, H]], { seg: 12, n: 10 }); g.applyQuaternion(q); add(g.translate(c.x, c.y, c.z), 'dry', { lm: 0 });
    const L = []; for (let k = 0; k < 90; k++) { const t = (k + 0.5) / 90, an = k * 2.39996, rr = R * 0.92 * Math.sin(Math.PI * Math.pow(t, 0.72)), p = new THREE.Vector3(Math.cos(an) * rr, t * H * 0.96, Math.sin(an) * rr), n = new THREE.Vector3(Math.cos(an) * (1.0 - 0.5 * t), 0.75 + 0.9 * t, Math.sin(an) * (1.0 - 0.5 * t)).normalize(); L.push([p.applyQuaternion(q).add(c), n.applyQuaternion(q), 0.0085 + 0.004 * rnd(), 0.0011, 0.05]); } add(G.blades(L, 2), 'leafD', { lm: 0 });
  }
  // одежда на плечиках: стан с мягкими фалдами книзу, рукава с заломом у локтя и манжетой, воротник со стойкой, деревянные плечики
  function garment_(x, y, z, len, hw, mat, ry) {
    at(x, y, z, ry, () => {
      const o = rnd() * 9, k = hw / 0.21, thick = mat === 'boucle' ? 1.25 : mat === 'leather' ? 1.1 : 1, ss = (a, b, v) => { const u = Math.min(1, Math.max(0, (v - a) / (b - a))); return u * u * (3 - 2 * u); }, N = 44;
      const Y = [0, 0.007, 0.016, 0.028, 0.043, 0.060, 0.080, 0.105, 0.14, 0.20, 0.28, 0.37, 0.47, 0.57, 0.67, 0.77, 0.86, 0.93, 0.975, 0.992, 1], s = [];
      for (const t of Y) {
        const top = t < 0.105, yy = top ? t * 0.95 : 0.09975 + (t - 0.105) / 0.895 * (len - 0.09975), w = 0.046 + 0.154 * Math.pow(ss(-0.02, 0.112, t), 0.8) - 0.014 * ss(0.12, 0.36, t) + 0.020 * ss(0.45, 1, t), d = (0.014 + 0.017 * ss(0, 0.09, t) - 0.004 * ss(0.12, 0.4, t) + 0.006 * ss(0.5, 1, t)) * thick, f = ss(0.10, 0.9, t), e = t > 0.98 ? 0.985 : 1;
        const p = ring(d * e, w * k * e, 2.2, N).map(([px, pz], q) => { const u = pz / (w * k), fa = Math.sin(u * 7.5 + o + 0.9 * Math.sin(t * 2.6 + o)) * 0.010 * f + Math.sin(u * 15 + o * 2 + t * 2.2) * 0.0038 * f + Math.sin(u * 4 + t * 17 + o) * 0.0016 * ss(0.12, 0.3, t); return [px + fa * (1 - 0.35 * u * u), pz + 0.004 * Math.sin(t * 9 + o + q * 0.2) * f]; });
        s.push({ y: -0.072 - yy, p });
      }
      s.reverse(); add(loft(s), mat, { lm: 0.7 });
      const sl = Math.min(len - 0.12, 0.60) * (mat === 'paper' || mat === 'linen' ? 1 : 0.97), wz = 0.182 * k;
      for (const b of [-1, 1]) {
        const a = [], P0 = o + b * 2, cx = (t) => 0.007 * Math.sin(t * 3.1 + P0) * t, cz = (t) => b * (wz - 0.012 + 0.030 * ss(0, 0.16, t) + 0.010 * Math.sin(t * 2.4 + P0) * t);
        for (const t of [0, 0.02, 0.05, 0.09, 0.15, 0.23, 0.31, 0.38, 0.43, 0.47, 0.51, 0.56, 0.63, 0.72, 0.82, 0.90, 0.925, 0.93, 0.97, 0.995, 1]) {
          const cuff = t > 0.927, r = ss(-0.03, 0.10, t), rx = ((0.021 - 0.005 * t) * r + (cuff ? 0.0016 : 0) + 0.0022 * Math.sin(t * 46 + P0) * ss(0.30, 0.42, t) * (1 - ss(0.52, 0.66, t))) * thick, rz = (0.046 - 0.012 * t - (cuff ? 0.002 : 0) + 0.004 * ss(0.80, 0.90, t) * (cuff ? 0 : 1)) * r * (0.55 + 0.45 * k) , e = t === 1 ? 0.94 : 1;
          a.push({ y: -0.088 - 0.020 * (1 - r) - t * sl, p: ring(rx * e, rz * e, 2.1, 18, { ox: cx(t), oz: cz(t), fold: cuff ? 0 : 0.05, folds: 5, ph: P0 + t * 3 }) });
        }
        a.reverse(); add(loft(a), mat, { lm: 0.7 });
      }
      const cv = [[-0.0640, 0.0135, 0.036], [-0.0560, 0.0150, 0.0385], [-0.0530, 0.0172, 0.0415], [-0.0555, 0.0200, 0.0450], [-0.0700, 0.0238, 0.0540], [-0.0840, 0.0262, 0.0640], [-0.0862, 0.0255, 0.0635]];
      add(loft(cv.reverse().map(([yy, rx, rz]) => ({ y: yy, p: ring(rx * thick, rz * (0.6 + 0.4 * k), 2.2, 28) }))), mat, { lm: 0.5 });
      B(0.012, 0.016, 0.060, 0, -0.052, 0, 'walnut', { lm: 0.3 });
      Tu([[0, -0.048, 0], [0, -0.035, 0], [0, -0.02, 0.012], [0, 0.0, 0.016], [0, 0.014, 0.004], [0, 0.012, -0.012]], 0.0018, 'metal', { rad: 6 });
    });
  }
  function shoe_(x, y, z, ry, mat) {
    at(x, y, z, ry, () => {
      const o = (k, f, b, w) => { const a = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); const zz = c > 0 ? c * (0.142 - f) : c * (0.138 - b); a.push([s * w * k * (1 + 0.16 * c), zz]); } return a; };
      const sw2 = 0.043; add(loft([{ y: 0, p: o(0.96, 0.004, 0.003, sw2) }, { y: 0.004, p: o(1, 0, 0, sw2) }, { y: 0.024, p: o(1.02, 0, 0, sw2) }, { y: 0.028, p: o(0.98, 0.003, 0.002, sw2) }]), 'paper', { lm: 0.6 });
      add(loft([[0.026, 0.004, 0.004, 0.97], [0.045, 0.012, 0.004, 0.95], [0.058, 0.05, 0.006, 0.88], [0.07, 0.10, 0.008, 0.80], [0.085, 0.135, 0.008, 0.74], [0.102, 0.158, 0.002, 0.70], [0.1, 0.165, 0.008, 0.62], [0.06, 0.165, 0.01, 0.58]].map(([yy, f, b, k]) => ({ y: yy, p: o(k, f, b, sw2) }))), mat, { lm: 0.7 });
      for (let i = 0; i < 4; i++) B(0.034 - i * 0.002, 0.003, 0.006, 0, 0.064 + i * 0.0075, 0.062 - i * 0.017, 'paper', { rx: 0.45, lm: 0.4 });
    });
  }
  function towels_(x, y, z, w, d, mats) { let h = 0; for (const m of mats) { const t = 0.045 + rnd() * 0.012; for (let k = 0; k < 2; k++) { add(T(cushion(w - rnd() * 0.01, t * 0.52, d - rnd() * 0.012, { r: t * 0.25, crown: 0.003, side: 0.002, wrinkle: 0.003, sub: 8 }), x + (rnd() - 0.5) * 0.006, y + h + t * 0.25, z), m, { lm: 0.7 }); h += t * 0.49; } } }
  function hang_(x, y, z, w, l1, l2, mat, ax) { const P2 = [], nx = 18, ny = 40, o = rnd() * 9; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const s = (i / (nx - 1) - 0.5) * w, t = j / (ny - 1) * (l1 + l2 + 0.05), a = t < l1 ? 0 : t < l1 + 0.05 ? (t - l1) / 0.05 : 1; const yy = t < l1 ? -(l1 - t) : t < l1 + 0.05 ? 0.016 * Math.sin(a * Math.PI) : -(t - l1 - 0.05); const off = (t < l1 ? 1 : t < l1 + 0.05 ? Math.cos(a * Math.PI) : -1) * 0.015 + (a === 0 ? 1 : 0) * 0.008 * Math.sin(s * 34 + o) * Math.min(1, -yy * 4); P2.push(ax === 'x' ? new THREE.Vector3(x + off, y + yy, z - s) : new THREE.Vector3(x + s, y + yy, z + off)); } add(shell(P2, nx, ny, 0.009), mat, { lm: 0.8 }); }
  function bottle_(x, y, z, r, h, mat) { Lt([[0, 0], [r * 0.9, 0], [r, r * 0.12], [r, h * 0.78], [r * 0.85, h * 0.86], [r * 0.38, h * 0.9], [r * 0.38, h], [0, h]], x, y, z, mat, { spline: false, seg: 28, lm: mat === 'amber' ? 0.6 : 0.8 }); C(r * 0.46, r * 0.46, 0.018, x, y + h + 0.007, z, 'black', { lm: 0.4 }); Be([[x, y + h + 0.012, z], [x, y + h + 0.036, z], [x, y + h + 0.034, z + 0.034]], 0.008, 0.0045, 'black'); add(T(G.wrapLabel(r * 1.012, h * 0.40, 1.9, [0.5, 0, 1, 0.5]), x, y + h * 0.43, z), 'label', { lm: 0.6 }); }
  function diffuser_(x, y, z) { Lt([[0, 0], [0.03, 0], [0.036, 0.012], [0.034, 0.055], [0.014, 0.072], [0.014, 0.088], [0, 0.088]], x, y, z, 'amber'); for (let r = 0; r < 5; r++) { const a = r * 1.3; Tu([[x, y + 0.03, z], [x + Math.cos(a) * 0.035, y + 0.22, z + Math.sin(a) * 0.035]], 0.0014, 'bark', { line: true, rad: 5, lm: 0 }); } }
  function tumbler_(x, y, z) { Lt([[0, 0.012], [0.030, 0.012], [0.0335, 0.088], [0.0355, 0.088], [0.032, 0.002], [0, 0]], x, y, z, 'smoked', { spline: false, lm: 0, cast: false }); C(0.030, 0.029, 0.03, x, y + 0.028, z, 'whisky', { lm: 0, cast: false }); }
  function euca(x, y, z, i) { const E = G.eucalyptus([x, y, z], [-1.75, -0.7, 0.55, 1.6, 2.5][i], [0.42, 0.30, 0.20, 0.44, 0.24][i], [0.52, 0.62, 0.70, 0.50, 0.44][i], i * 7 + 3); add(E.stem, 'bark', { lm: 0 }); add(E.leaves, 'leafE', { lm: 0 }); }
  function frame_(x, y, z, w, h, mat) { const o = ctx, q = new THREE.Matrix4().makeRotationX(-0.13).setPosition(x, y, z + 0.035); ctx = { ...o, t: null, m: o.m ? o.m.clone().multiply(q) : q }; for (const s of [-1, 1]) { B(0.010, h, 0.016, s * (w / 2 - 0.005), h / 2, 0, 'black', { lm: 0.6 }); B(w - 0.02, 0.010, 0.016, 0, s > 0 ? h - 0.005 : 0.005, 0, 'black', { lm: 0.6 }); } B(w - 0.01, h - 0.01, 0.004, 0, h / 2, -0.005, 'black', { lm: 0.3 }); const g = new THREE.PlaneGeometry(w - 0.018, h - 0.018); add(T(g, 0, h / 2, 0.001), mat, { lm: 0.9 }); ctx = o; }
  function bottleW_(x, y, z) { Lt([[0, 0.004], [0.034, 0], [0.038, 0.006], [0.038, 0.14], [0.034, 0.165], [0.015, 0.19], [0.0135, 0.25], [0.016, 0.253], [0.016, 0.265], [0, 0.265]], x, y, z, 'amber', { spline: false }); C(0.017, 0.017, 0.03, x, y + 0.27, z, 'black', { lm: 0.4 }); add(T(G.wrapLabel(0.0386, 0.088, 2.9, [0, 0.5, 1, 1]), x, y + 0.080, z, 0, -1.15), 'label', { lm: 0.8 }); add(T(G.wrapLabel(0.0386, 0.062, 1.7, [0.04, 0.04, 0.08, 0.08]), x, y + 0.074, z, 0, -1.15 + Math.PI), 'label', { lm: 0.4 }); }
  function espresso_(x, y, z) {
    R(0.25, 0.10, 0.24, 0.014, x, y + 0.30, z, 'black'); R(0.23, 0.25, 0.10, 0.012, x, y + 0.13, z - 0.065, 'black'); R(0.25, 0.034, 0.24, 0.010, x, y + 0.017, z, 'black'); B(0.21, 0.004, 0.13, x, y + 0.036, z + 0.045, 'metal', { lm: 0.7 }); for (let i = 0; i < 7; i++) B(0.20, 0.003, 0.004, x, y + 0.0385, z - 0.008 + i * 0.018, 'black', { lm: 0.3 });
    C(0.034, 0.036, 0.04, x, y + 0.235, z + 0.05, 'metal'); C(0.036, 0.034, 0.024, x, y + 0.205, z + 0.05, 'metal'); Tu([[x, y + 0.205, z + 0.08], [x, y + 0.20, z + 0.19]], 0.011, 'walnut', { line: true }); Be([[x - 0.01, y + 0.2, z + 0.05], [x - 0.012, y + 0.178, z + 0.05]], 0.004, 0.005, 'metal'); Be([[x + 0.10, y + 0.26, z + 0.09], [x + 0.115, y + 0.24, z + 0.13], [x + 0.115, y + 0.08, z + 0.135]], 0.02, 0.0045, 'metal');
    C(0.024, 0.024, 0.010, x - 0.075, y + 0.305, z + 0.123, 'metal', { rx: Math.PI / 2 }); plane(0.07, 0.028, x + 0.03, y + 0.305, z + 0.1212, 0, 'dispC', { lm: 0, cast: false }); mug(x, y + 0.039, z + 0.055, 2.6, 'ceramicW', 0.75); for (const dx of [-0.06, 0.01, 0.075]) mug(x + dx, y + 0.35, z - 0.02, dx * 30, dx ? 'ceramicW' : 'ceramic', 0.8);
  }
  function kettle_(x, y, z) { Lt([[0, 0], [0.066, 0], [0.072, 0.008], [0.062, 0.09], [0.048, 0.15], [0.044, 0.155], [0.040, 0.165], [0.012, 0.172], [0, 0.172]], x, y + 0.02, z, 'black', { spline: false, seg: 48 }); C(0.075, 0.078, 0.018, x, y + 0.009, z, 'graphite'); C(0.011, 0.009, 0.02, x, y + 0.20, z, 'walnut'); Tu([[x - 0.055, y + 0.05, z + 0.02], [x - 0.10, y + 0.07, z + 0.03], [x - 0.095, y + 0.15, z + 0.03], [x - 0.115, y + 0.185, z + 0.036], [x - 0.135, y + 0.18, z + 0.042]], 0.0055, 'black', { seg: 40 }); Be([[x + 0.045, y + 0.155, z - 0.01], [x + 0.105, y + 0.165, z - 0.02], [x + 0.10, y + 0.05, z - 0.02]], 0.03, 0.009, 'walnut'); }
  function knife(x, y, z, h, w) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h * 0.7); s.quadraticCurveTo(w / 2, h * 0.92, -w / 2, h); s.lineTo(-w / 2, 0); const g = extrude(s, 0.0016, 0.0003, 1, 10); g.rotateY(-Math.PI / 2); add(T(g, x, y - 0.03, z), 'steelIn', { lm: 0.6 }); R(0.014, 0.115, 0.024, 0.005, x, y - 0.09, z, 'black', { lm: 0.6 }); C(0.0145, 0.0145, 0.014, x, y - 0.034, z, 'metal', { lm: 0.4 }); }
  function board(x, y, z, w, h, mat, tilt) { const s = new THREE.Shape(), r = 0.03; s.moveTo(-w / 2 + r, 0); s.lineTo(w / 2 - r, 0); s.quadraticCurveTo(w / 2, 0, w / 2, r); s.lineTo(w / 2, h - r); s.quadraticCurveTo(w / 2, h, w / 2 - r, h); s.lineTo(-w / 2 + r, h); s.quadraticCurveTo(-w / 2, h, -w / 2, h - r); s.lineTo(-w / 2, r); s.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0); const q = new THREE.Path(); q.absarc(0, h - 0.035, 0.012, 0, Math.PI * 2, true); s.holes.push(q); const g = extrude(s, 0.014, 0.003, 3, 14); g.rotateY(-Math.PI / 2); g.rotateZ(-tilt); add(T(g, x, y + 0.004, z), mat); }
  // бутылка для масла: матовая керамика, латунный дозатор, льняная этикетка
  function bottleO_(x, y, z, k = 1) { const h = 0.17 * k; Lt([[0, 0], [0.0275, 0], [0.0298, 0.0018], [0.0305, 0.006], [0.0305, h - 0.014], [0.0288, h - 0.001], [0.0235, h + 0.013], [0.0165, h + 0.027], [0.0122, h + 0.042], [0.0112, 0.236 * k], [0.0114, 0.247 * k], [0.0104, 0.25 * k], [0, 0.25 * k]], x, y, z, 'ceramic', { seg: 48, n: 40 }); C(0.0118, 0.0112, 0.006, x, y + 0.252 * k, z, 'metal', { lm: 0.4 }); C(0.0075, 0.0095, 0.013, x, y + 0.2605 * k, z, 'metal', { lm: 0.4 }); Tu([[x, y + 0.262 * k, z], [x - 0.004, y + 0.281 * k, z], [x - 0.014, y + 0.294 * k, z], [x - 0.032, y + 0.300 * k, z]], 0.0027, 'metal'); }
  // плетёная корзина: лоза через стойку, жгут по краю, льняной вкладыш с отворотом, кожаные петли
  function basket_(x, y, z, w, h, d, face = 0) {
    at(x, y, z, face, () => {
      const per = (k, n, ry) => { const W = w / 2 - k, D = d / 2 - k, r = Math.min(0.045, W, D), a = [], L = [2 * (D - r), r * Math.PI / 2, 2 * (W - r), r * Math.PI / 2, 2 * (D - r), r * Math.PI / 2, 2 * (W - r), r * Math.PI / 2], T0 = L.reduce((q, v) => q + v, 0), C4 = [[1, 1], [-1, 1], [-1, -1], [1, -1]]; for (let i = 0; i < n; i++) { let t = i / n * T0, e = 0; while (t > L[e]) { t -= L[e]; e++; } const c = C4[(e >> 1) % 4], nx = [1, 0, -1, 0][e >> 1], nz = [0, 1, 0, -1][e >> 1], o = ry ? ry(i) : 0; if (e % 2) { const g = (e >> 1) * Math.PI / 2 + t / r; a.push([c[0] * (W - r) + Math.cos(g) * (r + o), c[1] * (D - r) + Math.sin(g) * (r + o)]); } else { const m = t - L[e] / 2; a.push([nx * (W + o) - nz * m, nz * (D + o) + nx * m]); } } return a; };
      const st = Math.round((w + d) * 2 / 0.024) * 2, rows = Math.max(6, Math.round(h / 0.0135)), s = []; for (let j = 0; j < rows; j++) { const tp = -0.012 * (1 - j / rows); s.push({ y: j / rows * h, p: per(0.004 - tp * 0.6, st, () => -0.0022) }); s.push({ y: (j + 0.5) / rows * h, p: per(0.004 - tp * 0.6, st, (i) => 0.0008 + ((i >> 1) + j & 1 ? 1 : -1) * (i & 1 ? 0.0022 : 0.0016)) }); } s.push({ y: h, p: per(0.004, st, () => -0.002) });
      add(loft(s, { caps: false }), 'wicker', { lm: 0.8 });
      for (const [q, r] of [[h - 0.002, 0.005], [0.004, 0.005]]) add(tube(per(q > 0.01 ? 0.0055 : 0.010, 44).map(([a, b]) => [a, q, b]), r, { closed: true, seg: 90, rad: 7 }), 'wicker', { lm: 0.5 });
      add(loft([{ y: h - 0.040, p: per(-0.002, 72, (i) => 0.0016 * Math.sin(i * 1.9)) }, { y: h - 0.02, p: per(-0.0035, 72, (i) => 0.0012 * Math.sin(i * 1.9 + 0.6)) }, { y: h + 0.004, p: per(-0.003, 72) }, { y: h + 0.010, p: per(0.004, 72) }, { y: h + 0.004, p: per(0.012, 72) }, { y: h - 0.03, p: per(0.014, 72, (i) => 0.002 * Math.sin(i * 1.3)) }], { caps: false }), 'linen', { lm: 0.8 });
      add(T(cushion(w - 0.034, 0.03, d - 0.034, { r: 0.014, crown: 0.012, wrinkle: 0.010, sub: 10 }), 0, h - 0.034, 0), 'linen', { lm: 0.6 });
      Be([[-0.045, h - 0.052, d / 2 + 0.002], [-0.043, h - 0.052, d / 2 + 0.018], [0.043, h - 0.052, d / 2 + 0.018], [0.045, h - 0.052, d / 2 + 0.002]], 0.012, 0.005, 'leather'); for (const q of [-0.045, 0.045]) C(0.009, 0.009, 0.004, q, h - 0.052, d / 2 + 0.004, 'metal', { rx: Math.PI / 2, lm: 0.4 });
    });
  }
  // короб с крышкой и биркой
  function sbox_(x, y, z, w, h, d, mat) { R(w, h - 0.055, d, 0.010, x, y + (h - 0.055) / 2, z, mat); R(w + 0.008, 0.055, d + 0.008, 0.010, x, y + h - 0.026, z, mat); B(w - 0.004, 0.003, d - 0.004, x, y + h - 0.0555, z, 'black', { lm: 0.3 }); R(0.075, 0.034, 0.004, 0.0015, x, y + h * 0.42, z + d / 2 + 0.0015, 'metal', { lm: 0.5 }); B(0.063, 0.022, 0.001, x, y + h * 0.42, z + d / 2 + 0.0038, 'paper', { lm: 0.5 }); C(0.006, 0.006, 0.006, x, y + h * 0.24, z + d / 2 + 0.003, 'metal', { rx: Math.PI / 2, lm: 0.4 }); }
  const book = as('book', 'Книга', book_), mug = as('mug', 'Кружка', mug_), garment = as('garment', 'Одежда', garment_), shoe = as('shoe', 'Обувь', shoe_), towels = as('towels', 'Полотенца', towels_), bottle = as('bottle', 'Флакон', bottle_), diffuser = as('diffuser', 'Аромадиффузор', diffuser_), tumbler = as('tumbler', 'Бокал', tumbler_), frame = as('frame', 'Картина в рамке', frame_), bottleW = as('bottleW', 'Бутылка', bottleW_), kettle = as('kettle', 'Чайник', kettle_), board2 = as('board2', 'Доска', board2_), bottleO = as('bottleO', 'Бутылка масла', bottleO_), basket = as('basket', 'Корзина', basket_), sbox = as('sbox', 'Короб', sbox_), sprigVase = as('sprigVase', 'Ваза с сухоцветом', sprigVase_), hang = as('hang', 'Полотенце', hang_), espresso = as('espresso', 'Кофемашина', espresso_);
  const pil = (w, h, t, x, y, z, rx, ry, rz, mat, o) => { pr('pil', 'Подушка', () => { add(T(pillow(w, h, t, o), x, y, z, rx, ry, rz), mat); add(T(tube(pillowEdge(w, h), 0.0035, { closed: true, seg: 72, rad: 6 }), x, y, z, rx, ry, rz), mat, { lm: 0.5 }); }); PIL.push({ id: 'pil' + cnt.pil, m: ctx.m, a: [w, h, t, x, y, z, rx, ry, rz], mat }); }, PIL = [];

  // ───── Спальня ─────
  items.head = { n: 'Панели над кроватью', rm: 0 }; const BX = 1.98; // ось кровати
  grp({ clip: 'N', item: 'head' }, () => {
    const y = 1.95, z0 = 0.258; B(1.40, 1.58, 0.01, 1.12, y, z0 + 0.005, 'black', { lm: 0.7 });
    for (let sx = 0.435; sx <= 1.80; sx += 0.0496) B(0.026, 1.58, 0.03, sx, y, z0 + 0.025, 'walnut', { r: 0.002 });
    B(1.742, 1.578, 0.003, 2.7005, y, z0 + 0.0018, 'black', { lm: 0.3 });  // чёрная подложка: шов между панелями тёмный при любом цвете стен
    for (let i = 0; i < 4; i++) B(0.434, 1.58, 0.024, 2.045 + i * 0.437, y, z0 + 0.016, 'walnut', { grain: 1 });
    P(0.41, 0.01, z0, 3.592, 1.14, z0 + 0.016, 'graphite'); P(0.41, 1.14, z0, 3.592, 1.154, z0 + 0.05, 'black', { lm: 0.6 });
    lamp('bed_head', () => { B(3.12, 0.006, 0.012, 1.995, 1.137, z0 + 0.040, 'led', { lm: 0, cast: false }); area('L', 3.1, 0.03, [1.995, 1.13, z0 + 0.046], [1.995, 0, z0 + 0.16], 6); });
  });
  it('rug_bed', 'Ковёр', { big: 1 }, () => { R(2.40, 0.016, 1.90, 0.007, BX, 0.009, 1.80, 'rug', { grain: 2 }); });
  mv(BX - 1.66, -0.01, () => {
    it('bed', 'Кровать', { big: 1 }, () => {
    B(1.52, 0.10, 1.88, 1.66, 0.05, 1.36, 'black', { lm: 0.5 });
    add(T(cushion(1.74, 0.25, 2.08, { r: 0.045, crown: 0.002, side: 0.004, wrinkle: 0.0025, sub: 24 }), 1.66, 0.225, 1.38), 'boucle');
    for (let i = 0; i < 6; i++) add(T(cushion(0.286, 0.86, 0.12, { r: 0.035, crown: 0, side: 0.014, wrinkle: 0.003, sub: 10 }), 0.945 + i * 0.286, 0.72, 0.345), 'boucle');
    add(T(cushion(1.62, 0.20, 1.98, { r: 0.055, crown: 0.004, side: 0.004, wrinkle: 0.002, sub: 18 }), 1.66, 0.43, 1.40), 'linen');
    const bedCols = [[1.66, 0.43, 1.40, 0.81, 0.10, 0.99, 0.055], [1.66, 0.225, 1.38, 0.875, 0.125, 1.045, 0.045]];
    add(drape({ nx: 70, nz: 58, thick: 0.03, start: (u, v) => [0.64 + 2.04 * u, 0.60 + 0.012 * Math.sin(u * 9 + v * 7), 1.04 + 1.66 * v], cols: bedCols, steps: 260, stiff: 0.5, wind: 0.001, inflate: (u, v) => 0.05 + 0.014 * Math.sin(u * Math.PI * 6) * Math.sin(v * Math.PI * 5) }), 'fabric');
    add(T(cushion(1.76, 0.05, 0.27, { r: 0.024, crown: 0.012, side: 0.006, wrinkle: 0.006, sub: 26 }), 1.66, 0.572, 1.11), 'linen'); });
    it('throw_bed', 'Плед', () => { add(drape({ nx: 64, nz: 26, thick: 0.012, start: (u, v) => [0.62 + 2.08 * u, 0.70 + 0.03 * Math.sin(u * 5), 1.86 + 0.60 * v + 0.10 * Math.sin(u * 3.3) + 0.03 * Math.sin(u * 17) * (v - 0.5)], cols: [[1.66, 0.45, 1.40, 0.855, 0.125, 1.04, 0.06], [1.66, 0.225, 1.38, 0.905, 0.15, 1.08, 0.05]], steps: 240, wind: 0.003 }), 'knit'); });
    pil(0.70, 0.46, 0.19, 1.27, 0.72, 0.50, -0.42, 0.05, 0.02, 'fabric'); pil(0.70, 0.46, 0.19, 2.05, 0.72, 0.50, -0.42, -0.05, -0.02, 'fabric');
    pil(0.60, 0.40, 0.17, 1.33, 0.68, 0.68, -0.56, 0.07, -0.03, 'linen'); pil(0.60, 0.40, 0.17, 2.00, 0.68, 0.68, -0.56, -0.08, 0.03, 'linen'); pil(0.48, 0.28, 0.14, 1.66, 0.645, 0.86, -0.66, 0.02, 0.02, 'boucle');
    it('bed', '', () => col(0.80, 2.54, 0.28, 2.44, 0.6));
    for (const [ni, [nx, s]] of [[0.545, -1], [2.775, 1]].entries()) {
      it('night' + ni, 'Прикроватная тумба', { big: 1, slot: 1 }, () => { R(0.40, 0.022, 0.36, 0.004, nx, 0.485, 0.47, 'walnut'); R(0.40, 0.022, 0.36, 0.004, nx, 0.315, 0.47, 'walnut'); for (const q of [-0.19, 0.19]) B(0.02, 0.15, 0.36, nx + q, 0.40, 0.47, 'walnut', { grain: 2 }); });
      skip(2);
      it('sconce' + ni, 'Бра', () => { const lx = nx + s * 0.02; C(0.03, 0.03, 0.014, lx, 0.98, 0.29, 'black', { rx: Math.PI / 2 }); Be([[lx, 0.98, 0.29], [lx, 0.98, 0.345], [lx, 0.93, 0.375]], 0.02, 0.006, 'black');
      Lt([[0.012, 0.055], [0.021, 0.05], [0.027, -0.05], [0.024, -0.05], [0.019, 0.03], [0, 0.035]], lx, 0.90, 0.392, 'black', { rx: 0.45, rz: -s * 0.12, spline: false }); lamp(s < 0 ? 'bed_l' : 'bed_r', () => { C(0.02, 0.02, 0.004, lx, 0.864, 0.375, 'bulb', { rx: 0.45, rz: -s * 0.12, lm: 0, cast: false });
      spot([lx, 0.85, 0.37], [lx - s * 0.12, 0.3, 0.62], 6, 95); }); }); it('night' + ni, '', () => col(nx - 0.21, nx + 0.21, 0.28, 0.66, 0.5));
    }
    book(0.15, 0.022, 0.21, 0.53, 0.507, 0.46, 0.25, 'leather'); book(0.13, 0.016, 0.19, 0.535, 0.526, 0.465, -0.1, 'graphite'); mug(2.74, 0.496, 0.52, 0.5);
    pr('vase', 'Ваза с сухоцветом', () => { Lt([[0, 0], [0.034, 0], [0.04, 0.05], [0.028, 0.10], [0.011, 0.13], [0.013, 0.155], [0.009, 0.155], [0.008, 0.13], [0, 0.1]], 2.85, 0.496, 0.42, 'ceramicW'); for (let i = 0; i < 5; i++) sprig(2.85, 0.64, 0.42, i); });
  });
  // шкаф 1,9 м вдоль восточной стены: четыре дымчатые створки, подсветка, наполнение. Локально: ширина по x, фасад смотрит в +z
  const WW = 1.90; it('ward', 'Шкаф', { big: 1 }, () => { at(4.178, 0, 0.26 + WW / 2, -Math.PI / 2, () => {
    const h2 = WW / 2; for (const x of [-h2 + 0.01, 0, h2 - 0.01]) B(0.02, H - 0.05, 0.56, x, H / 2, 0.285, 'walnut', { grain: 1 }); B(WW - 0.04, 0.24, 0.56, 0, 2.62, 0.285, 'walnut', { grain: 0 }); B(WW - 0.04, 0.07, 0.54, 0, 0.035, 0.275, 'black', { lm: 0.6 });
    for (const x of [-h2 / 2, h2 / 2]) { B(0.91, 2.45, 0.012, x, 1.28, 0.012, 'walnut', { grain: 1 }); for (const y of x < 0 ? [0.08, 0.50, 2.06] : [0.08, 0.98, 2.06]) B(0.91, 0.022, 0.52, x, y, 0.275, 'walnut', { grain: 0 }); Tu([[x - 0.45, 1.95, 0.28], [x + 0.45, 1.95, 0.28]], 0.011, 'metal', { line: true }); lamp('bed_ward', () => { for (const q of [-0.446, 0.446]) { B(0.006, 2.3, 0.010, x + q, 1.25, 0.535, 'led', { lm: 0, cast: false, grain: 1 }); area('L', 0.03, 2.2, [x + q * 0.97, 1.25, 0.53], [x, 1.25, 0.1], 2.2); } }); }
    ['fabric', 'linen', 'boucle', 'leather', 'linen', 'fabric', 'boucle', 'linen'].forEach((m, i) => garment(-h2 + 0.075 + i * 0.11, 1.95, 0.28, 0.80 + (i * 37 % 5) * 0.08, 0.20, m, 0));
    ['paper', 'fabric', 'linen', 'boucle', 'paper', 'leather'].forEach((m, i) => garment(0.10 + i * 0.115, 1.95, 0.28, 0.66 + (i * 23 % 4) * 0.05, 0.19, m, 0));
    for (const [x, m] of [[-0.70, 'boucle'], [-0.27, 'fabric'], [0.27, 'boucle'], [0.70, 'fabric']]) sbox(x, 2.072, 0.28, 0.36, 0.22, 0.38, m);
    for (const [x, m] of [[-0.82, 'white'], [-0.71, 'white'], [-0.52, 'black'], [-0.41, 'black'], [-0.22, 'leather'], [-0.11, 'leather']]) shoe(x, 0.092, 0.33, 0, m); towels(0.24, 0.092, 0.27, 0.32, 0.34, ['linen', 'fabric', 'linen', 'boucle']); towels(0.68, 0.092, 0.27, 0.32, 0.34, ['fabric', 'fabric', 'linen']); for (const x of [0.24, 0.69]) basket(x, 0.50, 0.28, 0.38, 0.24, 0.38); B(0.91, 0.02, 0.52, h2 / 2, 0.49, 0.275, 'walnut', { grain: 0 });
    for (let i = 0; i < 4; i++) grp({ g: 'mv_ward' + i }, () => { const x = -h2 + WW / 8 + i * WW / 4, w = WW / 4 - 0.004, l = !(i % 2); hits.push({ id: 'mv_ward' + i, n: 'шкаф', b: wb([x - w / 2, 0.07, 0.56, x + w / 2, 2.5, 0.605]), mv: { ax: [0, 1, 0], p: tp([l ? x - w / 2 : x + w / 2, 0, 0.592]), a: (l ? -1 : 1) * (i ? 1.47 : 0.64), tall: 1 } }); P(x - w / 2 + 0.014, 0.08, 0.578, x + w / 2 - 0.014, 2.48, 0.584, 'smoked', { lm: 0, cast: false }); for (const q of [-1, 1]) B(0.016, 2.43, 0.022, x + q * (w / 2 - 0.008), 1.28, 0.581, 'black', { lm: 0.6 }); for (const y of [0.074, 2.488]) B(w - 0.03, 0.016, 0.022, x, y, 0.581, 'black', { lm: 0.6 }); B(0.008, 0.5, 0.014, x + (i % 2 ? -1 : 1) * (w / 2 - 0.03), 1.2, 0.597, 'metal', { lm: 0.6 });
      grp({ g: 'alt:mv_ward' + i }, () => { over('ward', 1, 'Шкаф с раскладкой', () => { for (const y of [0.56, 1.04, 1.52, 2.00]) B(w - 0.030, 0.012, 0.020, x, y, 0.581, 'black', { lm: 0.6 }); }); over('ward', 2, 'Шкаф с глухими створками', () => { P(x - w / 2 + 0.0162, 0.0825, 0.5735, x + w / 2 - 0.0162, 2.4795, 0.5885, 'walnut', { grain: 1, lm: 0.5 }); }); }); });
  });
  col(3.57, 4.18, 0.25, 2.17, H, 1); });
  // ТВ напротив кровати и полка
  it('shelf_bed', 'Полка', { big: 1 }, () => { R(1.20, 0.12, 0.22, 0.004, BX, 0.56, 3.018, 'graphite'); });  it('tv_bed', 'Телевизор', () => { R(1.06, 0.61, 0.03, 0.004, BX, 1.28, 3.112, 'black'); grp({ g: 'alt' }, () => over('tv_bed', 1, 'Телевизор в ореховой раме', () => add(T(G.facadeFrame(1.092, 0.642, { b: 0.028, t: 0.040, c: 0.003 }), BX, 1.28, 3.129, 0, Math.PI), 'walnut', { raw: 1 }))); P(BX - 0.516, 0.988, 3.0955, BX + 0.516, 1.572, 3.0965, 'screenOff', { lm: 0.5 }); }); book(0.2, 0.03, 0.15, BX + 0.42, 0.636, 3.02, 0.1, 'linen');
  pr('vase', 'Ваза', () => { Lt([[0, 0], [0.03, 0], [0.055, 0.04], [0.05, 0.085], [0.03, 0.10], [0.026, 0.10], [0.045, 0.08], [0.048, 0.04], [0, 0.01]], BX - 0.42, 0.62, 3.01, 'ceramicW'); });  it('shelf_bed', '', () => col(BX - 0.6, BX + 0.6, 2.90, 3.13, 0.8));
  grp({ clip: 'W' }, () => {
    it('rad', 'Радиатор', { rm: 0 }, () => { for (let z = 1.06; z <= 2.33; z += 0.0665) Tu([[0.465, 0.12, z], [0.465, 0.62, z]], 0.0125, 'black', { line: true, seg: 1, rad: 10 }); for (const y of [0.12, 0.62]) R(0.034, 0.034, 1.36, 0.012, 0.465, y, 1.692, 'black'); C(0.016, 0.016, 0.05, 0.465, 0.09, 1.04, 'metal'); });
    it('curt', 'Шторы', () => { grp({ g: 'mv_curt0' }, () => add(curtain(0.522, 0.44, 0.99, 0.012, H - 0.03, 6, 0.040), 'drapeF')); grp({ g: 'mv_curt1' }, () => add(curtain(0.522, 2.40, 3.02, 0.012, H - 0.03, 7, 0.040), 'drapeF')); hits.push({ id: 'mv_curt0', n: 'шторы', b: [0.47, 0, 0.44, 0.58, 2.72, 0.99], mv: { sc: 1, p: [0, 0, 0.44], a: 2.36 } }, { id: 'mv_curt1', n: 'шторы', b: [0.47, 0, 2.40, 0.58, 2.72, 3.02], mv: { sc: 1, p: [0, 0, 3.02], a: 2.12 } }); B(0.03, 0.022, 2.72, 0.522, H - 0.014, 1.76, 'black', { lm: 0.5 }); col(0.48, 0.59, 0.28, 1.0, H); col(0.48, 0.59, 2.4, 3.1, H); });
  });
  col(0.40, 0.50, 1.0, 2.4, 0.7);

  // ───── Санузел ─────
  grp({ clip: 'N' }, () => {
    mv(0.28, -0.01, () => {
      it('shower', 'Душ', { rm: 0 }, () => { R(0.28, 0.046, 0.05, 0.012, 4.38, 1.08, 0.315, 'black'); for (const x of [4.225, 4.535]) { C(0.024, 0.024, 0.034, x, 1.08, 0.315, 'black', { rz: Math.PI / 2 }); C(0.0245, 0.0245, 0.006, x + (x < 4.38 ? -0.012 : 0.012), 1.08, 0.315, 'metal', { rz: Math.PI / 2, lm: 0.5 }); } for (const x of [4.31, 4.45]) C(0.028, 0.028, 0.014, x, 1.08, 0.277, 'black', { rx: Math.PI / 2 });
      Be([[4.38, 1.1, 0.315], [4.38, 2.27, 0.315], [4.38, 2.27, 0.60]], 0.09, 0.011, 'black'); C(0.012, 0.012, 0.05, 4.38, 2.245, 0.60, 'black'); C(0.135, 0.14, 0.012, 4.38, 2.215, 0.60, 'black', { seg: 48 }); C(0.128, 0.128, 0.004, 4.38, 2.208, 0.60, 'graphite', { seg: 48 }); C(0.018, 0.018, 0.03, 4.38, 1.72, 0.285, 'black', { rx: Math.PI / 2 });
      Tu([[4.30, 1.06, 0.32], [4.27, 0.84, 0.335], [4.20, 0.66, 0.345], [4.12, 0.74, 0.345], [4.10, 1.0, 0.34], [4.115, 1.22, 0.345]], 0.0065, 'metal', { seg: 48 });
      Tu([[4.115, 1.22, 0.345], [4.115, 1.34, 0.355], [4.115, 1.40, 0.375]], 0.011, 'black'); C(0.045, 0.03, 0.022, 4.115, 1.41, 0.39, 'black', { rx: 1.0 }); R(0.03, 0.045, 0.045, 0.008, 4.115, 1.27, 0.30, 'black'); });
      it('sh_nis', 'Полка в душе', { rm: 0 }, () => { R(0.48, 0.36, 0.012, 0.003, 4.59, 1.36, 0.274, 'black'); for (const y of [1.187, 1.533]) R(0.48, 0.014, 0.10, 0.003, 4.59, y, 0.315, 'black'); for (const x of [4.357, 4.823]) R(0.014, 0.36, 0.10, 0.003, x, 1.36, 0.315, 'black'); lamp('bath_shelf', () => { B(0.44, 0.006, 0.010, 4.59, 1.523, 0.30, 'led', { lm: 0, cast: false }); area('L', 0.44, 0.02, [4.59, 1.518, 0.31], [4.59, 1.2, 0.30], 0.9); }); });
      [[4.44, 0.15], [4.55, 0.17], [4.66, 0.13]].forEach(([x, h], i) => bottle(x, 1.194, 0.325, 0.026, h, i === 1 ? 'ceramicW' : 'amber'));
    });
    mv(0.195, -0.01, () => {
      skip(4);
      it('van', 'Тумба с раковиной', { rm: 0 }, () => { P(4.945, 0.84, 0.268, 5.715, 0.872, 0.755, 'marble'); });
      it('basin', 'Раковина', { rm: 0 }, () => { const sec = (k, z, y) => ({ y, p: ring(0.245 * k, 0.17 * k, 2.6, 64, {}) });
      at(5.33, 0.872, 0.515, 0, () => { add(loft([sec(0.62, 0, 0), sec(0.72, 0, 0.004), sec(0.86, 0, 0.04), sec(0.96, 0, 0.09), sec(1, 0, 0.128), sec(0.995, 0, 0.132), sec(0.965, 0, 0.132), sec(0.955, 0, 0.128), sec(0.90, 0, 0.085), sec(0.76, 0, 0.04), sec(0.5, 0, 0.022), sec(0.12, 0, 0.018)]), 'ceramic'); C(0.022, 0.022, 0.004, 0, 0.0205, 0, 'metal'); });
      Be([[5.33, 1.11, 0.27], [5.33, 1.11, 0.46], [5.33, 1.085, 0.46]], 0.018, 0.0115, 'black'); C(0.026, 0.026, 0.01, 5.33, 1.11, 0.275, 'black', { rx: Math.PI / 2 }); C(0.026, 0.026, 0.01, 5.46, 1.11, 0.275, 'black', { rx: Math.PI / 2 }); C(0.016, 0.016, 0.05, 5.46, 1.11, 0.30, 'black', { rx: Math.PI / 2 }); Be([[5.46, 1.11, 0.318], [5.46, 1.16, 0.318]], 0.005, 0.0045, 'metal'); });
      bottle(5.03, 0.872, 0.42, 0.03, 0.14, 'amber'); pr('cup', 'Стакан со щётками', () => { Lt([[0, 0.004], [0.026, 0], [0.032, 0.008], [0.031, 0.09], [0.0285, 0.09], [0.028, 0.012], [0, 0.01]], 5.64, 0.872, 0.40, 'ceramic', { spline: false }); for (const [dx, r] of [[0.01, 0.2], [-0.012, -0.25]]) { Tu([[5.64 + dx, 0.89, 0.40], [5.64 + dx * 2.6, 1.03, 0.40 + r * 0.08]], 0.0035, dx > 0 ? 'white' : 'black', { line: true }); B(0.009, 0.022, 0.010, 5.64 + dx * 2.65, 1.04, 0.40 + r * 0.09, 'white', { lm: 0.4 }); } });
      towels(5.62, 0.872, 0.63, 0.13, 0.17, ['linen']);
      it('mir_bath', 'Зеркало', { rm: 0 }, () => { const mz = 0.312; C(0.38, 0.38, 0.03, 5.33, 1.58, 0.285, 'black', { rx: Math.PI / 2, seg: 64, lm: 0.4 }); add(T(new THREE.CircleGeometry(0.398, 72), 5.33, 1.58, mz + 0.001), 'mirror', { lm: 0, g: 'mirrorB' }); C(0.40, 0.40, 0.006, 5.33, 1.58, mz - 0.003, 'metal', { rx: Math.PI / 2, seg: 72, lm: 0.4 });
      grp({ g: 'alt' }, () => over('mir_bath', 1, 'Зеркало в ореховой раме', () => Lt([[0.394, 0.026], [0.394, 0.034], [0.397, 0.038], [0.426, 0.038], [0.430, 0.034], [0.430, 0]], 5.33, 1.58, 0.285, 'walnut', { rx: Math.PI / 2, spline: false, seg: 120 })));
      lamp('bath_mir', () => { add(T(new THREE.TorusGeometry(0.372, 0.007, 8, 80), 5.33, 1.58, 0.294), 'halo', { lm: 0, cast: false }); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832; area('L', 0.12, 0.02, [5.33 + 0.385 * Math.cos(a), 1.58 + 0.385 * Math.sin(a), 0.292], [5.33 + 0.70 * Math.cos(a), 1.58 + 0.70 * Math.sin(a), 0.272], 0.34, 'halo'); } area('L', 0.6, 0.6, [5.33, 1.6, 0.36], [5.33, 1.35, 1.6], 1.8, 'halo'); });
      hits.push({ id: 'mirror', b: tb([4.93, 1.17, 0.25, 5.73, 1.99, 0.35]) }); }); col(4.92, 5.74, 0.26, 0.76, 0.9);
    });
    // инсталляция унитаза на северной стене
    it('inst', 'Стенка с полками', { rm: 0 }, () => { P(5.945, 0, 0.258, 6.532, 1.16, 0.39, 'slate'); P(5.94, 1.16, 0.258, 6.532, 1.178, 0.395, 'marble'); R(0.22, 0.145, 0.010, 0.003, 6.235, 0.98, 0.395, 'black'); R(0.095, 0.075, 0.006, 0.002, 6.18, 0.98, 0.402, 'graphite', { lm: 0.5 }); R(0.075, 0.075, 0.006, 0.002, 6.295, 0.98, 0.402, 'graphite', { lm: 0.5 });
    R(0.587, 0.03, 0.15, 0.003, 6.238, 1.62, 0.333, 'walnut'); lamp('bath_shelf', () => { B(0.56, 0.006, 0.010, 6.238, 1.602, 0.30, 'led', { lm: 0, cast: false }); area('L', 0.55, 0.02, [6.238, 1.597, 0.30], [6.238, 1.0, 0.30], 0.9); }); R(0.587, 0.03, 0.15, 0.003, 6.238, 2.05, 0.333, 'walnut'); });
    diffuser(6.08, 1.178, 0.325); towels(6.38, 1.635, 0.335, 0.24, 0.13, ['fabric', 'linen', 'fabric']); bottle(6.03, 1.635, 0.335, 0.026, 0.15, 'amber'); bottle(6.11, 1.635, 0.335, 0.024, 0.13, 'ceramicW'); basket(6.17, 2.066, 0.330, 0.30, 0.15, 0.125); pr('vase', 'Ваза', () => { Lt([[0, 0], [0.036, 0], [0.05, 0.03], [0.05, 0.075], [0.03, 0.13], [0.022, 0.15], [0.018, 0.15], [0, 0.12]], 6.46, 2.065, 0.335, 'ceramicW'); });
  });
  it('sh_box', 'Душевая', { rm: 0 }, () => { R(0.79, 0.026, 0.785, 0.004, 4.663, 0.013, 0.655, 'slate', { wuv: true }); B(0.64, 0.004, 0.05, 4.66, 0.0275, 0.35, 'black', { lm: 0.6 }); B(0.60, 0.004, 0.012, 4.66, 0.029, 0.35, 'metal', { lm: 0.6 });
  P(5.052, 0.02, 0.27, 5.062, 2.16, 1.06, 'smoked', { lm: 0, cast: false }); B(0.02, 2.14, 0.016, 5.057, 1.09, 0.268, 'black', { lm: 0.5 }); B(0.014, 2.14, 0.014, 5.057, 1.09, 1.063, 'black', { lm: 0.5 }); Tu([[4.27, 2.15, 1.063], [5.057, 2.15, 1.063]], 0.008, 'black', { line: true }); }); col(5.02, 5.10, 0.26, 1.07, 2);
  it('wc', 'Унитаз', { rm: 0 }, () => at(6.235, 0, 0.392, -Math.PI / 2, () => {
    const d = (y, L, w, n = 2.5) => ({ y, p: ring(L, w, n, 64, { clampX: 0 }) }), q = (y, L, w, c = 0.085) => ({ y, p: ring(L, w, 2.3, 64, { clampX: c }) });
    add(loft([d(0.10, 0.20, 0.10), d(0.105, 0.28, 0.12), d(0.15, 0.38, 0.145), d(0.24, 0.46, 0.17), d(0.34, 0.50, 0.178), d(0.395, 0.51, 0.18), d(0.40, 0.505, 0.177), q(0.401, 0.466, 0.140), q(0.393, 0.458, 0.133), q(0.34, 0.448, 0.126), q(0.27, 0.42, 0.110, 0.095), q(0.21, 0.35, 0.082, 0.12), q(0.17, 0.29, 0.056, 0.14)]), 'ceramic');
    add(loft([q(0.212, 0.352, 0.083, 0.119), q(0.213, 0.352, 0.083, 0.119)]), 'glass', { lm: 0, cast: false });
    add(loft([d(0.402, 0.50, 0.176), d(0.404, 0.512, 0.182), d(0.418, 0.514, 0.183), d(0.42, 0.508, 0.18), q(0.4205, 0.458, 0.133), q(0.417, 0.452, 0.128), q(0.404, 0.450, 0.127)], { caps: false }), 'graphite');
    grp({ g: 'mv_lid', face: [0, 1, 0] }, () => add(loft([d(0.423, 0.508, 0.18), d(0.425, 0.514, 0.183), d(0.442, 0.514, 0.183), d(0.448, 0.50, 0.176)]), 'ceramic')); hits.push({ id: 'mv_lid', n: 'крышку', b: wb([0, 0.40, -0.185, 0.515, 0.45, 0.185]), mv: { ax: [1, 0, 0], p: tp([0.047, 0.424, 0]), a: -1.56 } });
  })); col(6.02, 6.44, 0.25, 0.91, 0.45); col(5.94, 6.54, 0.25, 0.40, 1.2);
  grp({ clip: 'E' }, () => { pr('ph', 'Держатель с бумагой', () => { Be([[6.532, 0.70, 0.72], [6.477, 0.70, 0.72], [6.477, 0.70, 0.86]], 0.012, 0.006, 'black'); add(T(lathe([[0.02, -0.05], [0.052, -0.05], [0.052, 0.05], [0.02, 0.05], [0.02, -0.05]], { spline: false }), 6.477, 0.685, 0.79, Math.PI / 2), 'paper'); }); pr('brush', 'Ёршик', () => { C(0.042, 0.040, 0.15, 6.475, 0.076, 0.50, 'black'); C(0.0065, 0.0065, 0.26, 6.475, 0.27, 0.50, 'metal'); }); });
  // полотенцесушитель на западной стене
  mv(0.28, 0.06, () => { it('tw', 'Полотенцесушитель', { rm: 0 }, () => { for (const z of [1.24, 1.64]) Tu([[4.05, 1.07, z], [4.05, 2.07, z]], 0.010, 'black', { line: true }); for (const y of [1.12, 1.32, 1.52, 1.72, 2.02]) Tu([[4.05, y, 1.24], [4.05, y, 1.64]], 0.008, 'black', { line: true }); for (const z of [1.24, 1.64]) for (const y of [1.2, 1.95]) C(0.012, 0.012, 0.06, 4.02, y, z, 'black', { rz: Math.PI / 2, lm: 0.4 }); }); hang(4.05, 1.735, 1.44, 0.30, 0.42, 0.34, 'fabric', 'x'); });
  // постирочная колонна в юго-восточном углу
  const ZW = 1.663; it('laun', 'Колонна со стиральной машиной', { rm: 0 }, () => at(6.532, 0, ZW, 0, () => {
    B(0.60, 0.835, 0.014, -0.30, 0.42, -0.295, 'graphite'); skip(1); B(0.54, 0.045, 0.57, -0.27, 0.022, 0, 'black', { lm: 0.4 });
    const X = -0.597; it('wash', 'Стиральная машина', { rm: 0 }, () => { B(0.006, 0.105, 0.56, X + 0.001, 0.775, 0, 'black', { lm: 0.7 }); plane(0.16, 0.055, X - 0.0025, 0.775, -0.01, -Math.PI / 2, 'dispW', { lm: 0, cast: false }); C(0.030, 0.032, 0.022, X - 0.011, 0.775, 0.15, 'metal', { rz: Math.PI / 2 }); B(0.003, 0.003, 0.012, X - 0.0235, 0.80, 0.15, 'white', { lm: 0.3 }); R(0.006, 0.07, 0.15, 0.003, X - 0.001, 0.775, -0.19, 'graphite', { lm: 0.6 }); });
    add(wuv(T(rbox(0.632, 0.03, 0.606, 0.003), -0.316, 0.87, 0)), 'marble');
    B(0.014, 0.73, 0.60, -0.008, 1.25, 0, 'walnut', { grain: 2 }); for (const z of [-0.292, 0.292]) B(0.42, 0.73, 0.016, -0.215, 1.25, z, 'walnut', { grain: 1 }); B(0.40, 0.022, 0.568, -0.215, 1.25, 0, 'walnut', { grain: 2 }); lamp('bath_laun', () => { for (const [y, p] of [[1.608, 1.4], [1.236, 0.8]]) { B(0.010, 0.006, 0.55, -0.40, y, 0, 'led', { lm: 0, cast: false }); area('L', 0.02, 0.55, [-0.39, y - 0.006, 0], [-0.25, 0.9, 0], p); } });
    towels(-0.25, 0.886, -0.13, 0.28, 0.24, ['fabric', 'linen', 'fabric']); bottle(-0.24, 0.886, 0.08, 0.03, 0.16, 'amber'); bottle(-0.24, 0.886, 0.17, 0.026, 0.13, 'ceramicW'); basket(-0.21, 1.262, -0.135, 0.25, 0.18, 0.30, -Math.PI / 2); for (let i = 0; i < 3; i++) bottle(-0.25, 1.262, 0.06 + i * 0.075, 0.024, 0.13 + i * 0.012, i === 1 ? 'ceramic' : 'amber');
    skip(3);
  })); col(5.92, 6.54, 1.36, 1.97, H, 1);

  // ───── Прихожая ─────
  grp({ clip: 'E' }, () => it('d_in', 'Входная дверь', { rm: 0 }, () => {
    for (const z of [2.288, 3.252]) B(0.10, 2.14, 0.036, 6.83, 1.07, z, 'black'); B(0.10, 0.036, 1.0, 6.83, 2.122, 2.77, 'black'); R(0.05, 2.10, 0.926, 0.003, 6.825, 1.052, 2.77, 'graphite', { grain: 1 }); for (const y of [0.55, 1.08, 1.61]) B(0.004, 0.005, 0.91, 6.7995, y, 2.77, 'black', { lm: 0.4 });
    Be([[6.80, 0.55, 2.42], [6.75, 0.55, 2.42], [6.75, 1.60, 2.42], [6.80, 1.60, 2.42]], 0.012, 0.011, 'metal'); R(0.018, 0.19, 0.06, 0.007, 6.793, 1.08, 2.36, 'black'); C(0.012, 0.012, 0.008, 6.783, 1.12, 2.36, 'metal', { rz: Math.PI / 2 }); P(6.80, 0, 2.27, 6.97, 0.012, 3.27, 'black', { lm: 0.4 }); hits.push({ id: 'use_in', label: 'Входная дверь', b: [6.74, 0.02, 2.30, 6.86, 2.10, 3.24] });
    grp({ g: 'alt' }, () => overlay('d_in', 0.918, 2.09, 'graphite', (g) => T(g, 6.7990, 1.052, 2.77, 0, -Math.PI / 2), { names: ['Входная дверь с филёнками', 'Входная дверь с рейкой'], frame: { b: 0.135, t: 0.007, mid: [-0.10] }, reed: { mx: 0.17, my: 0.10, p: 0.034, t: 0.009 }, lm: 0.6 }));
    // гладкие филёнки закрывают полосы заводского полотна
    grp({ g: 'alt' }, () => over('d_in', 1, '', () => { for (const [y, h] of [[-0.10 - 0.0675 - 0.371, 0.742], [-0.10 + 0.0675 + 0.471, 0.942]]) add(T(wuv(new THREE.PlaneGeometry(0.652, h)), 6.7962, 1.052 + y, 2.77, 0, -Math.PI / 2), 'graphite', { raw: 1, lm: 0.6 }); }));
  })); col(6.76, 6.97, 2.09, 3.86, H);
  // ниша у входа: слева шкаф с зеркалом в рост, справа открытая секция с крючками и банкеткой
  items.hall_w = { n: 'Шкаф в прихожей', rm: 0 }; grp({ item: 'hall_w' }, () => { const NZ = 3.275; skip(2); B(1.25, 0.06, 0.54, 6.15, 0.03, 3.58, 'black', { lm: 0.5 }); plane(0.596, 2.644, 5.838, 1.395, NZ, Math.PI, 'mirror', { lm: 0, g: 'mirrorH' });
  B(0.018, 2.67, 0.565, 6.162, 1.395, 3.575, 'walnut', { grain: 1 }); B(0.018, 2.67, 0.565, 6.765, 1.395, 3.575, 'walnut', { grain: 1 }); B(0.585, 0.022, 0.56, 6.463, 0.07, 3.575, 'walnut', { grain: 0 }); B(0.585, 0.022, 0.56, 6.463, 2.02, 3.575, 'walnut', { grain: 0 }); skip(2);
  B(0.585, 1.92, 0.008, 6.463, 1.05, 3.852, 'black', { lm: 0.6 }); for (let x = 6.196; x <= 6.74; x += 0.0486) B(0.025, 1.92, 0.026, x, 1.05, 3.836, 'walnut', { r: 0.002 });
  lamp('hall_niche', () => { B(0.56, 0.006, 0.010, 6.463, 2.006, 3.42, 'led', { lm: 0, cast: false }); area('L', 0.55, 0.02, [6.463, 2.0, 3.43], [6.463, 0.4, 3.62], 3.2); }); lamp('hall_mir', () => { B(0.006, 2.62, 0.012, 6.1505, 1.395, 3.283, 'led', { lm: 0, cast: false, grain: 1 }); area('L', 0.02, 2.5, [6.150, 1.395, 3.265], [6.0, 1.395, 2.2], 3.4); });
  for (const x of [6.30, 6.463, 6.63]) { Tu([[x, 1.70, 3.83], [x, 1.70, 3.755]], 0.009, 'metal', { line: true }); C(0.018, 0.018, 0.012, x, 1.70, 3.75, 'metal', { rx: Math.PI / 2 }); } }); garment(6.33, 1.73, 3.755, 0.92, 0.17, 'boucle', Math.PI / 2); garment(6.62, 1.73, 3.750, 0.78, 0.155, 'leather', Math.PI / 2);
  pr('cush', 'Подушка банкетки', () => { add(T(cushion(0.582, 0.10, 0.50, { r: 0.04, crown: 0.012, sub: 12 }), 6.463, 0.45, 3.575), 'boucle'); }); grp({ item: 'hall_w' }, () => { R(0.585, 0.03, 0.53, 0.004, 6.463, 0.385, 3.575, 'walnut'); }); shoe(6.25, 0.082, 3.50, Math.PI, 'white'); shoe(6.36, 0.082, 3.50, Math.PI, 'white'); shoe(6.55, 0.082, 3.50, Math.PI, 'black'); shoe(6.66, 0.082, 3.50, Math.PI, 'black'); pr('vase', 'Ваза', () => { Lt([[0, 0], [0.05, 0], [0.06, 0.05], [0.05, 0.12], [0.03, 0.16], [0.026, 0.16], [0.044, 0.12], [0.052, 0.05], [0, 0.01]], 6.32, 2.031, 3.45, 'ceramicW'); }); basket(6.57, 2.032, 3.50, 0.28, 0.17, 0.26, Math.PI);
  col(5.52, 6.78, 3.27, 3.86, H, 1);
  // северная стена: полка для ключей и графика
  it('key', 'Полка для ключей', () => { R(0.72, 0.035, 0.17, 0.004, 6.30, 0.90, 2.178, 'walnut'); lamp('hall_key', () => { B(0.70, 0.006, 0.010, 6.30, 0.879, 2.12, 'led', { lm: 0, cast: false }); area('L', 0.70, 0.02, [6.30, 0.874, 2.125], [6.30, 0.2, 2.20], 1.4); });  col(5.94, 6.66, 2.09, 2.27, 1); }); pr('keys', 'Лоток с ключами', () => { R(0.20, 0.012, 0.12, 0.005, 6.12, 0.924, 2.18, 'leather'); [[0, 0], [0.012, 0.01], [0.024, -0.004]].forEach(([a, b], i) => R(0.05, 0.002, 0.009, 0.001, 6.10 + a, 0.932 + i * 0.001, 2.18 + b, 'metal', { ry: 0.5 + i * 0.7, lm: 0.4 })); }); diffuser(6.52, 0.918, 2.175); sprigVase(6.38, 0.918, 2.17);
  function sprigVase_(x, y, z) { Lt([[0, 0], [0.03, 0], [0.045, 0.03], [0.045, 0.08], [0.026, 0.13], [0.014, 0.17], [0.018, 0.185], [0.013, 0.185], [0.01, 0.17], [0, 0.14]], x, y, z, 'ceramic'); for (let i = 0; i < 6; i++) sprig(x, y + 0.18, z, i); }
  it('art', 'Картина', () => { { const w = 0.52, h = 0.72, x = 6.30, y = 1.56; for (const s of [-1, 1]) { B(0.014, h, 0.022, x + s * (w / 2 - 0.007), y, 2.101, 'black', { lm: 0.6 }); B(w - 0.028, 0.014, 0.022, x, y + s * (h / 2 - 0.007), 2.101, 'black', { lm: 0.6 }); } plane(w - 0.02, h - 0.02, x, y, 2.103, 0, 'art2', { lm: 1 }); } });
  it('ic', 'Домофон', { rm: 0 }, () => { R(0.018, 0.15, 0.20, 0.005, 6.773, 1.48, 2.18, 'black'); plane(0.15, 0.10, 6.7635, 1.49, 2.18, -Math.PI / 2, 'dispI', { lm: 0, cast: false }); }); pr('mat', 'Коврик', () => { R(0.46, 0.012, 0.76, 0.005, 6.42, 0.006, 2.77, 'boucle', { grain: 2 }); });

  // ───── Лоджия ─────
  it('slats', 'Рейки', { rm: 0 }, () => { B(0.80, H - 0.06, 0.006, 0.475, H / 2, 3.5635, 'black', { lm: 0.5 }); for (let x = 0.10; x <= 0.85; x += 0.0415) B(0.028, H - 0.06, 0.026, x, H / 2, 3.579, 'walnut', { r: 0.002 }); });
  it('sconce_log', 'Бра', () => { { const sx = 0.822, sz = 5.62; C(0.034, 0.034, 0.17, sx, 1.72, sz, 'black'); C(0.02, 0.02, 0.04, sx + 0.03, 1.72, sz, 'black', { rz: Math.PI / 2 }); lamp('log_w', () => { for (const s of [-1, 1]) { C(0.026, 0.026, 0.003, sx, 1.72 + s * 0.085, sz, 'bulb', { lm: 0, cast: false }); spot([sx - 0.004, 1.72 + s * 0.10, sz], [sx + 0.02, 1.72 + s, sz], 9, 70); } }); } });
  const chair = (x, z, ry) => at(x, 0, z, ry, () => {
    for (const s of [-1, 1]) Be([[s * 0.285, 0.30, -0.22], [s * 0.285, 0.012, -0.29], [s * 0.285, 0.012, 0.26], [s * 0.285, 0.56, 0.25], [s * 0.285, 0.56, -0.29], [s * 0.285, 0.30, -0.22]], 0.035, 0.0095, 'black');
    for (const [y, zz] of [[0.29, 0.22], [0.27, -0.20], [0.56, -0.29]]) Tu([[-0.285, y, zz], [0.285, y, zz]], 0.0085, 'black', { line: true });
    for (const s of [-1, 1]) R(0.045, 0.016, 0.42, 0.007, s * 0.285, 0.574, -0.01, 'walnut', { grain: 2 });
    add(T(cushion(0.52, 0.12, 0.52, { r: 0.045, crown: 0.022 }), 0, 0.365, 0.02, -0.09), 'boucle'); add(T(cushion(0.52, 0.12, 0.48, { r: 0.045, crown: 0.022 }), 0, 0.655, -0.255, Math.PI / 2 - 0.26), 'boucle');
    pil(0.40, 0.26, 0.12, 0, 0.55, -0.125, -0.30, 0, 0.05, 'linen');
  });
  it('chair', 'Кресло', { big: 1, slot: 1 }, () => { chair(0.47, 5.62, Math.PI); col(0.16, 0.80, 5.28, 6.0, 0.7); }); it('rug_log', 'Коврик', { big: 1 }, () => R(0.56, 0.012, 1.0, 0.005, 0.46, 0.006, 4.95, 'boucle', { grain: 2 }));
  mv(0.13, -0.27, () => { it('tab_log', 'Столик', { big: 1 }, () => { Lt([[0, 0], [0.13, 0], [0.135, 0.008], [0.05, 0.02], [0.018, 0.05], [0.015, 0.25], [0.018, 0.44], [0.05, 0.468], [0, 0.468]], 0.50, 0, 5.02, 'black', { spline: false }); C(0.19, 0.19, 0.018, 0.50, 0.477, 5.02, 'marble', { seg: 56 }); col(0.32, 0.70, 4.84, 5.20, 0.55); }); tumbler(0.55, 0.486, 5.06); book(0.14, 0.016, 0.20, 0.44, 0.495, 4.98, 0.5, 'leather'); });
  // оливковое дерево
  it('tree', 'Оливковое дерево', { big: 1, slot: 1 }, () => {
    const px = 0.27, pz = 6.25; at(px, 0, pz, 0, () => { const s = []; for (const [y, r] of [[0, 0.115], [0.01, 0.12], [0.15, 0.14], [0.29, 0.155], [0.30, 0.152], [0.30, 0.14], [0.27, 0.135]]) s.push({ y, p: ring(r, r, 2, 96, { fold: y > 0.005 && y < 0.295 ? 0.018 : 0, folds: 24 }).map((q, i) => q) }); add(loft(s), 'concrete'); C(0.134, 0.134, 0.01, 0, 0.268, 0, 'soil'); });
    const leaves = []; const br = (p, d, l, r, dep) => {
      const pts = [p.clone()]; let q = p.clone(), dd = d.clone(); const n = 4; for (let i = 0; i < n; i++) { dd.x += (rnd() - 0.5) * 0.35; dd.z += (rnd() - 0.5) * 0.35; dd.y += 0.06; dd.normalize(); q = q.clone().addScaledVector(dd, l / n); pts.push(q); }
      add(tube(pts, r, { rad: dep > 1 ? 5 : 8, seg: dep > 1 ? 6 : 10 }), 'bark', { lm: 0 });
      if (dep < 3) { const k = dep === 0 ? 5 : 4; for (let i = 0; i < k; i++) { const a = i / k * 6.283 + rnd(), e = 0.55 + rnd() * 0.5; br(pts[1 + Math.min(n - 1, (i % n) + (dep ? 0 : 1))], new THREE.Vector3(Math.cos(a) * Math.sin(e), Math.cos(e), Math.sin(a) * Math.sin(e)), l * (0.46 + rnd() * 0.16), r * 0.55, dep + 1); } }
      if (dep >= 1) for (let i = 0; i < 6 + dep * 4; i++) { const t = pts[1 + ((rnd() * n) | 0)]; leaves.push([t, rnd() * 6.283, 0.35 + rnd() * 1.1, 0.045 + rnd() * 0.028]); }
    };
    br(new THREE.Vector3(px, 0.26, pz), new THREE.Vector3(0.06, 1, -0.04), 0.72, 0.014, 0);
    const pos = [], uv = [], idx = [];
    // Лист: 7 рядов по 3 точки, ланцет с острым кончиком, жёлоб по средней жилке, загиб к концу. Лист, который упёрся бы в стекло или стену, растёт в другую сторону.
    const X0 = 0.10, X1 = 0.83, ROW = [0, .1, .24, .42, .62, .82, 1], COL = [-1, 0, 1];
    for (const [p0, a, e, L] of leaves) {
      const p = p0.clone(); p.x = Math.min(X1, Math.max(X0, p.x)); let dx = Math.cos(a) * Math.sin(e); const lim = dx > 0 ? (X1 - p.x) / L : (p.x - X0) / L; if (Math.abs(dx) > lim) dx = -dx;
      const d = new THREE.Vector3(dx, Math.cos(e), Math.sin(a) * Math.sin(e)).normalize(), s = new THREE.Vector3(-d.z, 0, d.x); if (s.lengthSq() < 1e-4) s.set(1, 0, 0); s.normalize();
      const n = new THREE.Vector3().crossVectors(d, s), b = pos.length / 3, w = L * 0.125, bend = 0.10 + 0.10 * ((a * 7.3) % 1), tw = ((a * 3.7) % 1 - 0.5) * 0.7;
      for (const t of ROW) { const q = Math.max(0.05, Math.pow(Math.sin(Math.PI * Math.pow(t, 0.86) * 0.985 + 0.02), 0.8)) * w, c = Math.cos(tw * t), z = Math.sin(tw * t); for (const k of COL) { const f = L * (0.03 * t - bend * t * t) + q * 0.34 * k * k + q * k * z, v = p.clone().addScaledVector(d, L * t).addScaledVector(s, q * k * c).addScaledVector(n, f); v.x = Math.min(0.845, Math.max(0.085, v.x)); pos.push(v.x, v.y, v.z); uv.push(t, k * 0.5 + 0.5); } }
      for (let r = 0; r < 6; r++) for (let k = 0; k < 2; k++) { const o = b + r * 3 + k; idx.push(o, o + 4, o + 3, o, o + 1, o + 4); }
    }
    add(G.make(pos, uv, idx), 'leaf', { lm: 0 }); col(0.07, 0.5, 6.10, 6.46, 1.2);
  });

  // ───── Гостиная ─────
  it('rug_liv', 'Ковёр', { big: 1, slot: 1 }, () => { R(2.30, 0.016, 1.90, 0.007, 2.52, 0.009, 4.92, 'rug', { grain: 0 }); });
  mv(0.07, -0.21, () => {
  it('tv', 'Телевизор', () => {
  R(1.47, 0.85, 0.022, 0.006, 2.48, 1.42, 3.478, 'black'); R(1.0, 0.5, 0.03, 0.006, 2.48, 1.36, 3.455, 'black', { lm: 0.3 }); { const g = new THREE.PlaneGeometry(1.446, 0.818); add(T(g, 2.48, 1.425, 3.4902), 'tv', { lm: 0, cast: false, g: 'tv' }); }
  grp({ g: 'alt' }, () => over('tv', 1, 'Телевизор в ореховой раме', () => add(T(G.facadeFrame(1.506, 0.886, { b: 0.027, t: 0.037, c: 0.003 }), 2.48, 1.42, 3.462), 'walnut', { raw: 1 })));
  hits.push({ id: 'tv', b: tb([1.74, 0.98, 3.42, 3.22, 1.86, 3.52]), label: 'Телевизор: сменить экран' }); lamp('tv', () => area('B', 1.3, 0.7, [2.48, 1.42, 3.53], [2.48, 1.2, 6], 1.1, 'tv')); });
  it('tvs', 'Тумба под телевизор', { big: 1 }, () => { R(1.72, 0.022, 0.38, 0.003, 2.52, 0.551, 3.632, 'graphite'); R(1.72, 0.018, 0.38, 0.003, 2.52, 0.33, 3.632, 'graphite'); skip(4); lamp('tv_led', () => { B(1.66, 0.006, 0.010, 2.52, 0.318, 3.55, 'led', { lm: 0, cast: false }); area('L', 1.66, 0.03, [2.52, 0.312, 3.56], [2.52, 0, 3.6], 2.6); }); col(1.64, 3.40, 3.44, 3.84, 0.7); });
  it('sb', 'Саундбар', () => { R(1.02, 0.056, 0.095, 0.020, 2.48, 0.592, 3.70, 'knitB'); C(0.004, 0.004, 0.002, 2.48, 0.60, 3.749, 'led', { rx: Math.PI / 2, lm: 0, cast: false, lamp: 'tv' }); }); book(0.27, 0.028, 0.20, 3.02, 0.577, 3.64, 0.06, 'linen'); book(0.23, 0.02, 0.17, 3.02, 0.601, 3.64, -0.12, 'leather');
  it('stb', 'Приставка', () => { R(0.27, 0.05, 0.22, 0.014, 3.23, 0.589, 3.61, 'black'); B(0.23, 0.003, 0.004, 3.23, 0.592, 3.7205, 'led', { lm: 0, cast: false, lamp: 'tv' }); }); it('rem', 'Пульт', () => { at(2.16, 0.5725, 3.790, 1.30, () => { R(0.040, 0.011, 0.168, 0.005, 0, 0, 0, 'graphite', { lm: 0.8 }); C(0.0125, 0.0125, 0.0014, 0, 0.0060, -0.050, 'metal', { lm: 0.4, seg: 32 }); C(0.0095, 0.0095, 0.0018, 0, 0.0062, -0.050, 'black', { lm: 0.4, seg: 32 }); for (const [dx, dz] of [[-0.009, -0.022], [0.009, -0.022], [-0.009, -0.004], [0.009, -0.004]]) C(0.0036, 0.0036, 0.0014, dx, 0.0060, dz, 'black', { lm: 0.3, seg: 16 }); }); });
  it('euca', 'Ваза с эвкалиптом', () => { Lt([[0, 0], [0.045, 0], [0.066, 0.03], [0.074, 0.09], [0.058, 0.16], [0.028, 0.21], [0.022, 0.25], [0.028, 0.268], [0.024, 0.268], [0.017, 0.25], [0.02, 0.2], [0, 0.18]], 1.82, 0.562, 3.62, 'ceramic'); for (let i = 0; i < 5; i++) euca(1.82, 0.70, 3.62, i); });

  it('spk', 'Колонка', { big: 1 }, () => { R(0.22, 1.0, 0.28, 0.005, 1.50, 0.515, 3.62, 'walnut', { grain: 1 }); B(0.26, 0.012, 0.32, 1.50, 0.008, 3.62, 'black', { lm: 0.5 }); R(0.206, 0.984, 0.010, 0.003, 1.50, 0.515, 3.765, 'black'); for (const [y, r] of [[0.86, 0.034], [0.68, 0.07], [0.49, 0.07]]) { Lt([[r * 0.95, 0], [r, 0.004], [r + 0.009, 0.004], [r + 0.011, 0]], 1.50, y, 3.77, 'metal', { rx: Math.PI / 2, spline: false }); Lt([[0, -0.006], [r * 0.3, -0.008], [r * 0.34, -0.014], [r * 0.78, -0.003], [r * 0.88, 0.003], [r * 0.97, 0]], 1.50, y, 3.771, 'cone', { rx: Math.PI / 2, seg: 36 }); } C(0.028, 0.028, 0.006, 1.50, 0.30, 3.771, 'black', { rx: Math.PI / 2 }); col(1.38, 1.62, 3.46, 3.80, 1); });
  for (const [i, y] of [[0, 1.08], [1, 1.44], [2, 1.80]]) {
    it('sh' + i, 'Полка', () => R(0.64, 0.024, 0.20, 0.003, 3.56, y, 3.545, 'black'));
    if (i === 2) { frame(3.37, y + 0.012, 3.49, 0.19, 0.25, 'art0'); for (let b = 0; b < 6; b++) pr('book', 'Книга', () => at(3.60 + b * 0.031, y + 0.012 + (0.085 + (b * 31 % 4) * 0.012), 3.54, Math.PI / 2, () => { const h = 0.17 + (b * 31 % 4) * 0.024; const m = ['linen', 'leather', 'graphite', 'paper', 'fabric', 'graphite'][b]; for (const q of [-1, 1]) B(0.13, h, 0.0022, 0, 0, q * 0.0112, m, { lm: 0.7 }); B(0.0025, h, 0.0246, -0.0650, 0, 0, m, { lm: 0.8 }); B(0.122, h - 0.007, 0.0202, 0.001, 0, 0, 'paper', { lm: 0.6 }); for (const q of [0.30, 0.335, -0.36]) B(0.0006, 0.0011, 0.0160, -0.0665, h * q, 0, /graphite|leather|fabric/.test(m) ? 'metal' : 'black', { lm: 0.2 }); })); }
    else if (i === 1) { pr('vase', 'Ваза', () => { Lt([[0, 0], [0.034, 0], [0.05, 0.03], [0.052, 0.075], [0.03, 0.13], [0.019, 0.16], [0.023, 0.172], [0.018, 0.172], [0.014, 0.16], [0, 0.13]], 3.36, y + 0.012, 3.55, 'ceramicW'); }); pr('vase', 'Чаша', () => { Lt([[0, 0], [0.04, 0], [0.046, 0.02], [0.036, 0.055], [0.03, 0.055], [0.036, 0.02], [0, 0.008]], 3.49, y + 0.012, 3.56, 'ceramic'); }); frame(3.71, y + 0.012, 3.49, 0.19, 0.23, 'art1'); }
    else { book(0.24, 0.026, 0.17, 3.43, y + 0.026, 3.55, 0.05, 'linen'); book(0.21, 0.022, 0.15, 3.43, y + 0.05, 3.55, -0.08, 'graphite'); pr('orb', 'Шар', () => { add(T(new THREE.SphereGeometry(0.03, 28, 20), 3.43, y + 0.091, 3.55), 'metal', { lm: 0.6 }); }); pr('vase', 'Кашпо', () => { Lt([[0, 0], [0.042, 0], [0.058, 0.03], [0.056, 0.08], [0.046, 0.10], [0.042, 0.10], [0.05, 0.078], [0.052, 0.03], [0, 0.01]], 3.75, y + 0.012, 3.55, 'concrete'); }); }
  }


  });
  // диван с оттоманкой у окна: ось зеркалится, чтобы сесть с видом на ТВ и не мешать барным стульям
  const sX = (x) => 4.94 - x; mv(0, -0.26, () => { it('sofa', 'Диван', { big: 1, slot: 1 }, () => {
  B(2.08, 0.05, 0.80, sX(2.58), 0.025, 6.02, 'black', { lm: 0.4 }); B(0.66, 0.05, 0.66, sX(3.29), 0.025, 5.18, 'black', { lm: 0.4 });
  const cu = (w, h, d, x, y, z, rx = 0, o = {}) => { const g = cushion(w, h, d, o), pipe = o.pipe && G.piping(g, w, h, d, o.r || 0.045); add(T(g, x, y, z, rx), 'boucle'); if (o.pipe) add(T(pipe, x, y, z, rx), 'boucle', { lm: 0.4 }); };
  cu(2.20, 0.17, 0.94, sX(2.58), 0.135, 6.02, 0, { r: 0.03, crown: 0, side: 0.003, sub: 22, wrinkle: 0.002 }); cu(0.80, 0.17, 0.80, sX(3.28), 0.135, 5.17, 0, { r: 0.03, crown: 0, side: 0.003, wrinkle: 0.002 });
  cu(2.20, 0.62, 0.20, sX(2.58), 0.45, 6.40, 0, { r: 0.06, crown: 0.006, side: 0.01, sub: 24 }); cu(0.21, 0.48, 0.94, sX(1.585), 0.36, 6.02, 0, { r: 0.06, crown: 0.008, side: 0.01, sub: 16 }); cu(0.21, 0.48, 0.94, sX(3.575), 0.36, 6.02, 0, { r: 0.06, crown: 0.008, side: 0.01, sub: 16 });
  cu(0.885, 0.17, 0.78, sX(2.135), 0.305, 5.92, 0, { r: 0.05, crown: 0.024, side: 0.010, pipe: 1, sub: 18 }); cu(0.885, 0.17, 0.78, sX(3.022), 0.305, 5.92, 0, { r: 0.05, crown: 0.024, side: 0.010, pipe: 1, sub: 18 }); cu(0.80, 0.17, 0.77, sX(3.28), 0.305, 5.145, 0, { r: 0.05, crown: 0.024, side: 0.010, pipe: 1, sub: 18 });
  for (const x of [2.13, 3.01]) cu(0.87, 0.19, 0.44, sX(x), 0.62, 6.205, -Math.PI / 2 + 0.20, { r: 0.065, crown: 0.028, side: 0.012, wrinkle: 0.007, sub: 16 });
  col(1.24, 3.48, 5.52, 6.54, 0.8); col(1.24, 2.08, 4.76, 5.56, 0.45); });
  pil(0.46, 0.44, 0.17, sX(1.80), 0.60, 5.98, 0.28, -0.45, -0.1, 'fabric'); pil(0.44, 0.32, 0.15, sX(2.18), 0.55, 5.99, 0.40, -0.12, 0.05, 'linen'); pil(0.46, 0.44, 0.17, sX(3.36), 0.60, 5.98, 0.28, 0.42, 0.09, 'fabric');
  it('throw', 'Плед', () => { add(drape({ nx: 34, nz: 50, thick: 0.012, start: (u, v) => [sX(3.58) + 0.60 * u + 0.05 * Math.sin(v * 5), 0.56 + 0.02 * Math.sin(v * 8), 4.42 + 1.08 * v + 0.05 * Math.sin(u * 4)], cols: [[sX(3.28), 0.315, 5.145, 0.415, 0.10, 0.40, 0.05], [sX(3.28), 0.135, 5.17, 0.41, 0.09, 0.41, 0.03]], steps: 300, wind: 0.003 }), 'knit'); });
  });
  mv(0.36, -0.15, () => {
  // журнальный столик
  (() => {
    it('table', 'Журнальный столик', { big: 1, slot: 1 }, () => { const s = new THREE.Shape(), a = 0.46, b = 0.29, k = 0.62; s.moveTo(a, 0); s.bezierCurveTo(a, b * k, a * k, b, 0.02, b); s.bezierCurveTo(-a * 0.75, b * 1.02, -a, b * 0.55, -a, 0.03); s.bezierCurveTo(-a, -b * 0.7, -a * 0.6, -b, -0.02, -b); s.bezierCurveTo(a * 0.7, -b, a, -b * 0.6, a, 0);
    const g = extrude(s, 0.018, 0.006, 4, 30); g.rotateX(Math.PI / 2); add(wuv(T(g, 2.40, 0.392, 4.86), 0.3), 'marble');
    for (const [x, z] of [[-0.27, -0.13], [0.27, -0.13], [-0.27, 0.13], [0.27, 0.13]]) Tu([[2.40 + x, 0.365, 4.86 + z], [2.40 + x * 1.18, 0.004, 4.86 + z * 1.25]], 0.011, 'black', { line: true }); add(T(tube([[-0.26, 0, -0.125], [0.26, 0, -0.125], [0.26, 0, 0.125], [-0.26, 0, 0.125]], 0.007, { closed: true, seg: 60, tension: 0.05 }), 2.40, 0.36, 4.86), 'black', { lm: 0.4 }); col(1.90, 2.90, 4.54, 5.18, 0.42); });
    pr('tray', 'Поднос', () => { at(2.62, 0.398, 4.82, 0.15, () => { R(0.28, 0.010, 0.20, 0.004, 0, 0.005, 0, 'walnut'); for (const q of [-1, 1]) { R(0.28, 0.016, 0.008, 0.003, 0, 0.012, q * 0.098, 'walnut'); R(0.008, 0.016, 0.20, 0.003, q * 0.138, 0.012, 0, 'walnut'); } }); });
    mug(2.67, 0.409, 4.84, 0.8, 'ceramicW', 0.86); pr('candle', 'Свеча', () => { Lt([[0, 0], [0.032, 0], [0.035, 0.005], [0.035, 0.07], [0.0315, 0.07], [0.031, 0.05], [0, 0.05]], 2.56, 0.408, 4.80, 'amber', { spline: false }); Tu([[2.56, 0.455, 4.80], [2.56, 0.47, 4.80]], 0.001, 'black', { line: true, lm: 0 }); });
    // раскрытый журнал: разворот с прогибом страниц и видимая толща бумаги по краям
    pr('mag', 'Журнал', () => { at(2.22, 0.3985, 4.89, -0.22, () => {
      const top = (x) => 0.006 + 0.012 * Math.sqrt(Math.abs(x)) * (1 - Math.abs(x) * 0.75), xs = [...Array(33)].map((_, i) => { const t = i / 16 - 1; return Math.sign(t) * t * t; }), v = (x, y, z) => new THREE.Vector3(x * 0.2, y, z), Z = 0.135;
      const pg = G.sheet([...xs.map((x) => v(x, top(x), -Z)), ...xs.map((x) => v(x, top(x), Z))], 33, 2), u = pg.attributes.uv; for (let i = 0; i < 66; i++) u.setXY(i, (xs[i % 33] + 1) / 2, i < 33 ? 1 : 0); add(pg, 'mag');
      add(G.sheet([...xs.map((x) => v(x, top(x), Z)), ...xs.map((x) => v(x, 0, Z))], 33, 2), 'paper', { lm: 0.6 }); add(G.sheet([...xs.map((x) => v(x, 0, -Z)), ...xs.map((x) => v(x, top(x), -Z))], 33, 2), 'paper', { lm: 0.6 });
      for (const q of [-1, 1]) add(G.sheet([v(q, 0, -q * Z), v(q, 0, q * Z), v(q, top(1), -q * Z), v(q, top(1), q * Z)], 2, 2), 'paper', { lm: 0.6 });
    }); });
  })();

  });

  // ───── Барная стойка: слэб ореха 2 м, отделяет кухню от гостиной ─────
  const Z0 = 4.25, BL = 2.0, bX = 4.175; it('bar', 'Барная стойка', { big: 1 }, () => { B(0.26, 0.08, BL - 0.16, bX, 0.04, Z0 + BL / 2 + 0.02, 'black', { lm: 0.5 }); B(0.29, 0.86, BL - 0.10, bX + 0.01, 0.51, Z0 + BL / 2 + 0.05, 'graphite'); for (let z = Z0 + 0.075; z <= Z0 + BL - 0.02; z += 0.0459) add(T(cyl(0.0185, 0.0185, 0.86, { seg: 14 }), bX - 0.138, 0.51, z), 'walnut', { lm: 0.8 }); for (let x = bX - 0.10; x <= bX + 0.15; x += 0.0459) add(T(cyl(0.0185, 0.0185, 0.86, { seg: 14 }), x, 0.51, Z0 + 0.052), 'walnut', { lm: 0.8 });
  lamp('bar_led', () => { B(0.010, 0.006, BL - 0.12, bX - 0.165, 0.936, Z0 + BL / 2 + 0.05, 'led', { lm: 0, cast: false }); area('L', 0.03, BL - 0.14, [bX - 0.18, 0.93, Z0 + BL / 2 + 0.05], [bX - 0.26, 0, Z0 + BL / 2 + 0.05], 4.4); });
  (() => {
    const s = new THREE.Shape(), W = 0.53, k = BL / 1.5; s.moveTo(0.03, 0); s.lineTo(W, 0); s.lineTo(W, BL + 0.02); s.lineTo(0, BL + 0.02); s.bezierCurveTo(-0.036, 1.18 * k, 0.030, 0.86 * k, -0.022, 0.55 * k); s.bezierCurveTo(-0.045, 0.27 * k, 0.004, 0.10 * k, 0.03, 0);
    const g = extrude(s, 0.046, 0.009, 5, 40); g.rotateX(Math.PI / 2); T(g, bX - 0.285, 1.0, Z0); const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const y = p.getY(i) - 1, nr = g.attributes.normal, ed = Math.min(1, Math.max(0, -y / 0.004)); u.setXY(i, (p.getX(i) - bX + 0.33) / 0.62 + ed * y / 0.62 * Math.sign(nr.getX(i)) * Math.min(1, Math.abs(nr.getX(i)) * 1.5), (p.getZ(i) - Z0 + 0.02) / 2.06 + ed * y / 2.06 * nr.getZ(i)); } add(g, 'slab');
  })();
  col(bX - 0.31, bX + 0.25, Z0 - 0.01, 6.28, 1.05); });
  const STOOLS = [[4.60, 0.24], [5.12, -0.12]]; for (const [k, [z, r]] of STOOLS.entries()) it('stool' + k, 'Барный стул', { big: 1, slot: 1 }, () => { col(3.49, 3.83, z - 0.17, z + 0.17, 0.9); at(3.66, 0, z, r, () => {
    const L = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; for (const [a, b] of L) Tu([[a * 0.165, 0.006, b * 0.165], [a * 0.115, 0.655, b * 0.115]], 0.0105, 'black', { line: true }); const f = 0.150; add(tube([[f, 0.23, f], [f, 0.23, -f], [-f, 0.23, -f], [-f, 0.23, f]], 0.008, { closed: true, seg: 60, tension: 0.02 }), 'metal', { lm: 0.5 });
    // сиденье: мягкая подушка на тонком основании, шов по кромке; спинка — гнутая чаша, которая сходит к сиденью плавной линией
    hits.push({ id: 'mv_stool' + k, n: 'стул', b: [3.45, 0.62, z - 0.2, 3.87, 0.93, z + 0.2], mv: { ax: [0, 1, 0], p: [3.66, 0, z], a: 6.2832, turn: 1 } });
    grp({ g: 'mv_stool' + k }, () => {
    C(0.150, 0.138, 0.014, 0, 0.660, 0, 'black', { lm: 0.4, seg: 48 });
    Lt([[0, -0.0285], [0.120, -0.0280], [0.158, -0.0250], [0.1730, -0.0150], [0.1765, -0.002], [0.1735, 0.0115], [0.162, 0.0235], [0.140, 0.0312], [0.105, 0.0330], [0.055, 0.0318], [0, 0.0310]], 0, 0.6945, 0, 'leather', { seg: 72, n: 48 });
    { const c = []; for (let i = 0; i < 72; i++) { const t = i / 72 * 6.2832; c.push([Math.cos(t) * 0.1695, 0.7125, Math.sin(t) * 0.1695]); } add(tube(c, 0.0024, { closed: true, seg: 144, rad: 6 }), 'leather', { lm: 0.4 }); }
    const P2 = [], nx = 72, ny = 22, A = 1.78, top = (s) => 0.008 + 0.196 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 2.5)), 0.72), cs = (k) => 0.5 - 0.5 * Math.cos(Math.PI * k);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const s = (cs(i / (nx - 1)) * 0.55 + i / (nx - 1) * 0.45) * 2 - 1, t = cs(j / (ny - 1)), a = Math.PI + s * A, hh = top(s), r = 0.1845 + 0.030 * Math.pow(t * hh / 0.2, 1.25); P2.push(new THREE.Vector3(Math.cos(a) * r, 0.6925 + (hh + 0.004) * t, Math.sin(a) * r)); }
    const pf = (t) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * t - 1), 3.2)), 0.5), g = shell(P2, nx, ny, (u, v) => 0.0265 * pf(cs(v)) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 14)), 0.5) * (0.72 + 0.28 * Math.min(1, top((cs(u) * 0.55 + u * 0.45) * 2 - 1) / 0.12))); add(g, 'leather');
    // кант по верхней кромке спинки и две строчки по бокам
    { const c = []; for (let i = 1; i < nx - 1; i++) { const v = P2[(ny - 1) * nx + i]; c.push([v.x, v.y + 0.0006, v.z]); } add(tube(c, 0.0031, { seg: 150, rad: 8 }), 'leather', { lm: 0.5 }); }
    for (const q of [0.27, 0.73]) { const i = Math.round(q * (nx - 1)), c = []; for (let j = 1; j < ny - 1; j++) { const v = P2[j * nx + i], m = Math.hypot(v.x, v.z), h = 0.01325 * pf(cs(j / (ny - 1))) + 0.0004; c.push([v.x * (1 + h / m), v.y - h * 0.12, v.z * (1 + h / m)]); } add(tube(c, 0.0013, { seg: 44, rad: 6 }), 'leather', { lm: 0.3 }); }
    });
  }); });
  it('pend', 'Подвесы над баром', { slot: 1 }, () => { for (const z of [4.62, 5.18, 5.74]) { const x = bX - 0.02; Tu([[x, H, z], [x, 2.05, z]], 0.0022, 'black', { line: true, lm: 0, rad: 6 }); C(0.03, 0.03, 0.018, x, H - 0.009, z, 'black', { lm: 0.5, g: 'ceil' }); Lt([[0, 0.17], [0.012, 0.168], [0.026, 0.15], [0.027, -0.14], [0.024, -0.14], [0.023, -0.12], [0, -0.12]], x, 1.90, z, 'black', { spline: false }); C(0.024, 0.024, 0.004, x, 1.775, z, 'metal', { lm: 0.4 }); lamp('bar', () => { C(0.022, 0.022, 0.003, x, 1.768, z, 'bulb', { lm: 0, cast: false }); spot([x, 1.755, z], [x, 0, z], 13, 88); }); } });
  mv(-0.315, 0.10, () => {
  it('lemons', 'Чаша с лимонами', () => { Lt([[0, 0], [0.06, 0], [0.066, 0.006], [0.12, 0.045], [0.142, 0.085], [0.137, 0.088], [0.115, 0.052], [0.06, 0.016], [0, 0.013]], 4.48, 1.001, 5.42, 'ceramic', { seg: 56 }); [[0, 0.055, 0.0], [0.062, 0.062, 0.03], [-0.055, 0.062, 0.04], [0.01, 0.062, -0.065]].forEach(([x, y, z], i) => { const g = lathe([[0, -0.0375], [0.0055, -0.0365], [0.013, -0.0325], [0.0245, -0.0215], [0.0305, -0.006], [0.0300, 0.008], [0.0225, 0.0225], [0.0115, 0.0325], [0.0068, 0.0375], [0.0050, 0.0425], [0, 0.0445]], { seg: 32, n: 30 }); add(T(g, 4.48 + x, 1.005 + y, 5.42 + z, [1.35, 1.15, 1.5, 1.25][i], [0.4, 2.1, 3.6, 5.2][i], 0), 'lemon', { lm: 0.7 }); }); });
  }); tumbler(4.14, 1.0, 4.62); tumbler(4.22, 1.0, 4.73); bottleW(4.27, 1.0, 4.60);
  // стеллаж для бокалов и книг у торца стойки
  book(0.20, 0.028, 0.26, 4.20, 1.015, 5.98, 0.08, 'linen'); book(0.18, 0.024, 0.24, 4.20, 1.041, 5.98, -0.1, 'leather'); pr('vase', 'Ваза', () => { Lt([[0, 0], [0.04, 0], [0.07, 0.05], [0.072, 0.12], [0.05, 0.20], [0.03, 0.235], [0.034, 0.25], [0.028, 0.25], [0.022, 0.235], [0, 0.2]], 4.20, 1.053, 5.98, 'ceramicW'); });

  // ───── Кухня в нише у шахты ─────
  const kit = (clip, fn) => grp({ clip, item: 'k_low' }, fn); Object.assign(items, { k_low: { n: 'Нижние шкафы кухни', rm: 0 }, k_up: { n: 'Верхние шкафы кухни', rm: 0 }, k_ant: { n: 'Антресоли кухни', rm: 0 }, k_st: { n: 'Столешница и фартук', rm: 0 }, sink: { n: 'Мойка', rm: 0 }, hob: { n: 'Варочная панель', rm: 0 }, oven: { n: 'Духовка', rm: 0 }, fridge: { n: 'Холодильник', rm: 0 }, hood: { n: 'Вытяжка', rm: 0 } }); const ks = (id, fn) => grp({ item: id }, fn);
  kit('in', () => {
    mv(-0.352, 0.145, () => { skip(3); B(0.56, 0.06, 0.59, 6.10, 0.03, 4.25, 'black', { lm: 0.4 }); ks('k_ant', () => { B(0.61, 0.545, 0.60, 6.065, 2.465, 4.25, 'graphite', { grain: 1 }); }); });
    col(5.40, 6.02, 4.09, 4.70, H, 1);
    // корпуса и цоколи
    skip(1); P(4.45, 0.70, 5.71, 5.43, 0.87, 5.764, 'black', { lm: 0.3 }); P(4.45, 0.70, 6.148, 5.43, 0.87, 6.27, 'black', { lm: 0.3 }); P(4.45, 0.70, 5.764, 4.662, 0.87, 6.148, 'black', { lm: 0.3 }); P(5.198, 0.70, 5.764, 5.43, 0.87, 6.148, 'black', { lm: 0.3 }); B(0.50, 0.06, 1.56, 5.75, 0.03, 5.485, 'black', { lm: 0.4 }); B(0.98, 0.06, 0.50, 4.94, 0.03, 6.01, 'black', { lm: 0.4 });
    // тень-шов между шкафчиком изголовья и гардеробом: в зазоре 2 см была видна стена
    add(T(rbox(0.0195, 1.585, 0.018, 0.0006, 1, -1, 1), 3.5832, 1.945, 0.2715), 'black', { lm: 0 });
    // планка между пеналом и мраморным фартуком: без неё в щели 5 мм видна стена
    add(T(rbox(0.030, 1.72, 0.0062, 0.0006, 1, -1, 1), 6.0045, 1.76, 4.6981), 'black', { lm: 0 });
    // задняя стенка тумбы под мойкой: из кухни не видна, но в разрезе с юга без неё тумба пустая
    add(T(rbox(0.98, 0.80, 0.0012, 0.0003, 1, -1, 1), 4.94, 0.47, 6.2708), 'black', { lm: 0 });
    skip(2); B(0.012, 0.03, 0.98, 5.454, 0.828, 5.19, 'black', { lm: 0.4 }); B(0.018, 0.032, 0.99, 5.448, 0.862, 5.19, 'graphite'); skip(2); B(1.0, 0.03, 0.012, 4.93, 0.828, 5.706, 'black', { lm: 0.4 }); B(1.01, 0.032, 0.018, 4.93, 0.862, 5.70, 'graphite');
    // столешница с вырезом под мойку, заходит в угловую нишу
    ks('k_st', () => { P(5.423, 0.88, 4.70, 6.012, 0.91, 6.272, 'marble'); P(6.012, 0.88, 5.638, 6.362, 0.91, 6.272, 'marble'); P(4.425, 0.88, 5.675, 4.67, 0.91, 6.272, 'marble'); P(5.19, 0.88, 5.675, 5.423, 0.91, 6.272, 'marble'); P(4.67, 0.88, 5.675, 5.19, 0.91, 5.77, 'marble'); P(4.67, 0.88, 6.14, 5.19, 0.91, 6.272, 'marble');
    // вырез под мойку скруглён: в четырёх углах каменные вставки с вогнутой дугой
    for (const [cx, cz, sx, sz] of [[4.67, 5.77, 1, 1], [5.19, 5.77, -1, 1], [4.67, 6.14, 1, -1], [5.19, 6.14, -1, -1]]) { const r = 0.042, sh = new THREE.Shape(), a = []; for (let i = 0; i <= 14; i++) { const q = i / 14 * Math.PI / 2; a.push([r - Math.sin(q) * r, r - Math.cos(q) * r]); } const pt = [[0, 0], ...a].map(([x, z]) => [cx + sx * x, -(cz + sz * z)]); if (sx * sz > 0) pt.reverse(); pt.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }); g.setIndex([...Array(g.attributes.position.count).keys()]); g.rotateX(-Math.PI / 2); add(wuv(T(g, 0, 0.88, 0)), 'marble'); } });
    mv(-0.34, -0.26, () => ks('sink', () => {
      const s = (k, y) => ({ y, p: ring(0.262 * k, 0.187 * k, 14, 64).map(([a, b]) => [a + 5.27, b + 6.215]) }); add(loft([s(1, 0.882), s(0.998, 0.86), s(0.985, 0.752), s(0.975, 0.734), s(0.955, 0.724), s(0.92, 0.7205), s(0.55, 0.7175), s(0.16, 0.7155)], { caps: false }), 'sink'); C(0.045, 0.045, 0.003, 5.27, 0.7165, 6.215, 'metal', { seg: 48 }); C(0.030, 0.030, 0.002, 5.27, 0.7185, 6.215, 'black', { seg: 40, lm: 0.5 }); C(0.022, 0.024, 0.004, 5.27, 0.7205, 6.215, 'metal', { seg: 40, lm: 0.5 });
      Be([[5.27, 0.91, 6.455], [5.27, 1.27, 6.455], [5.27, 1.27, 6.25], [5.27, 1.17, 6.25]], 0.10, 0.012, 'black'); C(0.024, 0.026, 0.03, 5.27, 0.925, 6.455, 'black'); C(0.0145, 0.0145, 0.05, 5.27, 1.16, 6.25, 'metal'); Be([[5.29, 0.98, 6.455], [5.33, 0.985, 6.455], [5.35, 1.03, 6.455]], 0.01, 0.0055, 'metal'); bottle(5.62, 0.91, 6.42, 0.028, 0.15, 'amber'); pr('sponge', 'Губка', () => R(0.10, 0.028, 0.065, 0.012, 5.62, 0.924, 6.30, 'linen'));
    }));
    mv(-0.352, -0.30, () => {
      ks('hob', () => { R(0.53, 0.007, 0.58, 0.003, 6.06, 0.9135, 5.30, 'hob'); for (const [a, b, r] of [[-0.12, -0.145, 0.075], [-0.12, 0.145, 0.095], [0.12, -0.145, 0.095], [0.12, 0.145, 0.075]]) { const g2 = new THREE.RingGeometry(r, r + 0.0022, 64); g2.rotateX(-Math.PI / 2); add(T(g2, 6.06 + a, 0.9176, 5.30 + b), 'mark', { lm: 0, cast: false }); for (const q of [0, 1]) { const g3 = new THREE.PlaneGeometry(q ? 0.002 : 0.022, q ? 0.022 : 0.002); g3.rotateX(-Math.PI / 2); add(T(g3, 6.06 + a, 0.9176, 5.30 + b), 'mark', { lm: 0, cast: false }); } } });
      skip(1); ks('oven', () => { R(0.022, 0.125, 0.594, 0.004, 5.796, 0.655, 5.30, 'black'); plane(0.13, 0.045, 5.7838, 0.655, 5.30, -Math.PI / 2, 'dispO', { lm: 0, cast: false }); for (const z of [5.08, 5.52]) C(0.020, 0.022, 0.022, 5.776, 0.655, z, 'metal', { rz: Math.PI / 2 }); });  B(0.02, 0.09, 0.594, 5.80, 0.775, 5.30, 'graphite'); B(0.02, 0.055, 0.594, 5.80, 0.096, 5.30, 'graphite');
    });
    at(6.08, 0.91, 5.98, -Math.PI / 2 - 0.35, () => espresso(0, 0, 0)); kettle(5.80, 0.91, 5.42);
  });
  kit('E', () => {
    ks('k_st', () => { P(6.012, 0.91, 4.70, 6.02, 1.53, 5.63, 'marble'); P(6.02, 0.91, 5.63, 6.362, 1.53, 5.638, 'marble'); P(6.362, 0.91, 5.638, 6.37, 1.53, 6.272, 'marble'); });
    skip(8); ks('hood', () => { B(0.24, 0.012, 0.56, 5.85, 1.539, 5.0, 'metal', { lm: 0.7 }); for (let i = 0; i < 9; i++) B(0.20, 0.002, 0.006, 5.85, 1.532, 4.78 + i * 0.055, 'black', { lm: 0.3 }); });
    ks('k_up', () => lamp('kit_led', () => { B(0.010, 0.006, 1.22, 5.71, 1.541, 5.32, 'led', { lm: 0, cast: false }); area('L', 0.03, 1.22, [5.72, 1.535, 5.32], [5.77, 0.9, 5.32], 3.6); }));
    it('knives', 'Ножи на планке', () => { mv(-0.355, -0.52, () => { R(0.018, 0.045, 0.38, 0.004, 6.355, 1.25, 5.96, 'walnut', { grain: 2 }); [[5.83, 0.20, 0.036], [5.92, 0.17, 0.030], [6.0, 0.13, 0.022], [6.08, 0.16, 0.012]].forEach(([z, h, w]) => knife(6.341, 1.25, z, h, w)); }); });
    bottleO(5.95, 0.91, 4.78); bottleO(5.94, 0.91, 4.87, 0.75);
  });
  kit('S', () => {
    ks('k_st', () => { P(4.425, 0.91, 6.264, 6.362, 1.53, 6.272, 'marble'); }); skip(8);
    ks('k_up', () => lamp('kit_led', () => { B(1.9, 0.006, 0.010, 5.40, 1.541, 5.98, 'led', { lm: 0, cast: false }); area('L', 1.88, 0.03, [5.40, 1.535, 5.99], [5.40, 0.9, 6.04], 5.2); }));
    board2(5.42, 0.91, 6.225, 0.26, 0.38, 'walnut', 0.10); board2(5.52, 0.91, 6.19, 0.20, 0.28, 'slabM', 0.12); for (const x of [4.50, 4.60]) { pr('jar', 'Банка', () => { Lt([[0, 0], [0.04, 0], [0.043, 0.01], [0.043, 0.11], [0.040, 0.115], [0, 0.115]], x, 0.91, 6.20, 'ceramicW', { spline: false }); C(0.041, 0.041, 0.016, x, 1.033, 6.20, 'walnut'); }); }
  });
  function board2_(x, y, z, w, h, mat, tilt) { at(x, y, z, -Math.PI / 2, () => board(0, 0, 0, w, h, mat, tilt)); }
  col(5.40, 6.37, 4.70, 6.28, 1.6); col(4.40, 6.37, 5.67, 6.28, 1.6);

  // ───── Потолок и трековый свет ─────
  grp({ g: 'ceil' }, () => {
    for (const q of [[0.02, 0.02, 4.22, 3.18], [4.22, 0.02, 6.95, 2.03], [4.22, 2.03, 6.95, 3.18], [5.48, 3.18, 6.95, 3.97], [0.02, 3.18, 1.0, 6.52], [1.0, 3.18, 4.16, 6.52], [4.16, 3.18, 5.48, 3.97], [4.16, 3.97, 6.95, 6.52]]) P(q[0], H, q[1], q[2], H + 0.1, q[3], 'ceiling');
    const track = (id, x, z, len, hz, n, aim) => it('tr_' + id, 'Трек со светильниками', { rm: 0 }, () => lamp(id, () => { B(hz ? len : 0.034, 0.018, hz ? 0.034 : len, x, H - 0.009, z, 'black', { lm: 0.6 }); for (let i = 0; i < n; i++) { const s = len * ((i + 0.5) / n - 0.5) * 0.86, px = x + (hz ? s : 0), pz = z + (hz ? 0 : s), [ax, az] = aim[i % aim.length], tx = px + ax, tz = pz + az; const d = new THREE.Vector3(ax, -2.2, az).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d), m = new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(px, H - 0.075, pz); const pt = (g) => g.applyMatrix4(m); C(0.006, 0.006, 0.04, px, H - 0.035, pz, 'black', { lm: 0.3 }); add(pt(lathe([[0, 0.05], [0.024, 0.05], [0.0275, 0.046], [0.0275, -0.052], [0.0245, -0.052], [0.022, -0.036], [0, -0.034]], { spline: false, seg: 28 })), 'black', { lm: 0.6 }); add(pt(cyl(0.021, 0.021, 0.003, { seg: 24 }).translate(0, -0.038, 0)), 'bulb', { lm: 0, cast: false }); const o = new THREE.Vector3(0, -0.06, 0).applyMatrix4(m); spot([o.x, o.y, o.z], [tx, 0, tz], 26, 74); } }));
    track('liv_track', 2.55, 4.55, 2.30, true, 4, [[0, -0.75], [0.1, 0.4], [-0.1, -0.7], [0.1, 0.5]]); track('kit_track', 4.93, 4.75, 1.75, false, 3, [[0.35, 0], [0.4, 0.1], [0.1, 0.5]]); track('hall_track', 5.45, 2.62, 1.55, true, 3, [[-0.1, 0.1], [0.05, 0.4], [0.2, 0.3]]); track('bed_track', 2.05, 1.80, 2.15, true, 4, [[-0.3, -0.4], [0, 0.4], [0.2, -0.6], [0.6, 0.0]]); track('bath_track', 5.42, 1.15, 1.25, true, 3, [[-0.25, 0], [0.05, -0.45], [0.35, 0.15]]);
    B(1.40, 0.004, 0.06, 2.55, H - 0.001, 3.55, 'black', { lm: 0.6 }); for (const z of [3.535, 3.565]) B(1.38, 0.006, 0.004, 2.55, H - 0.003, z, 'graphite', { lm: 0.3 });
  });
  G.reseed(77); live({ cur: () => ctx, over, overlay, PIL, pillow, pillowEdge, tube, drape, loft, ring, stage: { bX, Z0, BL }, items, it, pr, as, euca, pil, cushion, curtain, STOOLS, bX, sX, THREE, G, H, B, R, P, C, Lt, Tu, Be, T, at, grp, lamp, add, area, plane, col, tp, wb, wuv, hits, mug, tumbler, bottle, towels, sbox, basket, book, garment, shoe, bottleO, bottleW });
  return { parts, cols, lights, hits, items };
}
