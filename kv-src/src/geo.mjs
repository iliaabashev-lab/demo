// Геометрические примитивы тура: скруглённые корпуса, подушки, лофты, драпировка ткани.
// Модуль работает и в Node (сборка), и в браузере: только математика three.js.
import * as THREE from 'three';

export const V3 = THREE.Vector3;
let seed = 1;
export const reseed = (s) => { seed = s; };
export const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed & 0xfffffff) / 0x10000000; };

function h3(x, y, z) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1442695041);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}
export function noise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const s = (t) => t * t * (3 - 2 * t), L = (a, b, t) => a + (b - a) * t;
  const u = s(x - xi), v = s(y - yi), w = s(z - zi);
  const c = (i, j, k) => h3(xi + i, yi + j, zi + k);
  return L(L(L(c(0, 0, 0), c(1, 0, 0), u), L(c(0, 1, 0), c(1, 1, 0), u), v),
    L(L(c(0, 0, 1), c(1, 0, 1), u), L(c(0, 1, 1), c(1, 1, 1), u), v), w) * 2 - 1;
}

export function make(pos, uv, idx, nor) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); else smooth(g);
  return g;
}

// Гладкие нормали с учётом совпадающих вершин: швы развёртки не видны на форме.
export function smooth(g, tol = 1e4) {
  const p = g.attributes.position, idx = g.index.array, map = new Map(), id = new Uint32Array(p.count), acc = [];
  for (let i = 0; i < p.count; i++) {
    const k = `${Math.round(p.getX(i) * tol)},${Math.round(p.getY(i) * tol)},${Math.round(p.getZ(i) * tol)}`;
    let v = map.get(k); if (v === undefined) { v = acc.length; map.set(k, v); acc.push(new V3()); } id[i] = v;
  }
  const a = new V3(), b = new V3(), c = new V3();
  for (let i = 0; i < idx.length; i += 3) {
    a.fromBufferAttribute(p, idx[i]); b.fromBufferAttribute(p, idx[i + 1]).sub(a); c.fromBufferAttribute(p, idx[i + 2]).sub(a);
    b.cross(c); for (let k = 0; k < 3; k++) acc[id[idx[i + k]]].add(b);
  }
  const n = new Float32Array(p.count * 3);
  acc.forEach((v) => v.normalize());
  for (let i = 0; i < p.count; i++) acc[id[i]].toArray(n, i * 3);
  g.setAttribute('normal', new THREE.BufferAttribute(n, 3));
  return g;
}

const FACES = [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]]; // нормаль, u, v, знак

// Корпус со скруглёнными рёбрами. grain: ось волокна (0 x, 1 y, 2 z); sub: деления для деформации.
export function rbox(w, h, d, r = 0.003, seg = 1, grain = -1, sub = 1) {
  const S = [w, h, d]; r = Math.min(r, w * 0.49, h * 0.49, d * 0.49);
  if (grain < 0) grain = S.indexOf(Math.max(...S));
  const pos = [], uv = [], nor = [], idx = [], ou = rnd() * 7, ov = rnd() * 7;
  const p = [0, 0, 0], q = [0, 0, 0], n = [0, 0, 0];
  for (const [fa, ua, va, sg] of FACES) {
    const line = (L) => {
      const a = [], H = L / 2;
      for (let i = 0; i <= seg; i++) a.push(-H + r * (1 - Math.tan((1 - i / seg) * Math.PI / 4)) );
      for (let i = 1; i < sub; i++) a.push(-H + r + (L - 2 * r) * i / sub);
      for (let i = seg; i >= 0; i--) a.push(H - r * (1 - Math.tan((1 - i / seg) * Math.PI / 4)));
      return a;
    };
    const U = line(S[ua]), VV = line(S[va]), base = pos.length / 3;
    for (const vv of VV) for (const uu of U) {
      p[fa] = sg * S[fa] / 2; p[ua] = uu; p[va] = vv; let l = 0;
      for (let k = 0; k < 3; k++) { const c = S[k] / 2 - r; q[k] = Math.max(-c, Math.min(c, p[k])); n[k] = p[k] - q[k]; l += n[k] * n[k]; }
      l = Math.sqrt(l) || 1;
      for (let k = 0; k < 3; k++) { n[k] /= l; pos.push(q[k] + n[k] * r); nor.push(n[k]); }
      let a = uu, b = vv; if (ua === grain) { a = vv; b = uu; }
      uv.push(a + ou, b + ov);
    }
    const nu = U.length;
    for (let j = 0; j < VV.length - 1; j++) for (let i = 0; i < nu - 1; i++) {
      const A = base + j * nu + i, B = A + 1, C = A + nu, D = C + 1;
      sg > 0 ? idx.push(A, B, D, A, D, C) : idx.push(A, D, B, A, C, D);
    }
  }
  return make(pos, uv, idx, nor);
}

// Набивная подушка сиденья: скруглённый короб с «короной» и живой неровностью ткани.
export function cushion(w, h, d, { r = 0.045, crown = 0.025, side = 0.012, wrinkle = 0.004, sub = 14 } = {}) {
  const g = rbox(w, h, d, r, 3, 2, sub), p = g.attributes.position, o = rnd() * 50;
  const f = (a, L) => Math.max(0, 1 - Math.pow(Math.abs(2 * a / L), 2.6));
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const fx = f(x, w), fy = f(y, h), fz = f(z, d);
    y += Math.sign(y) * crown * fx * fz; x += Math.sign(x) * side * fy * fz * (Math.abs(x) > w / 2 - r ? 1 : 0); z += Math.sign(z) * side * fy * fx * (Math.abs(z) > d / 2 - r ? 1 : 0);
    const k = wrinkle * (1 - 0.45 * fx * fz);
    y += k * noise(x * 9 + o, y * 5, z * 9) + k * 0.6 * noise(x * 21, o, z * 17);
    x += k * 0.6 * noise(y * 10, z * 10, o); z += k * 0.6 * noise(o, x * 10, y * 10);
    p.setXYZ(i, x, y, z);
  }
  return smooth(g);
}

// Декоративная подушка: заострённые углы, вогнутые кромки, складки от углов.
export function pillow(w, h, t, { n = 26, sag = 0.12, wr = 0.007, q = 0 } = {}) {
  const pos = [], uv = [], idx = [], o = rnd() * 90, N = n + 1;
  for (const sd of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
      const u = Math.sin((i / n - 0.5) * Math.PI) * (q ? 0.3 : 1) + (q ? (2 * i / n - 1) * 0.7 : 0), v = Math.sin((j / n - 0.5) * Math.PI);
      const e = Math.max(0, (1 - u * u) * (1 - v * v));
      const x = w / 2 * u * (1 - 0.075 * (1 - v * v)), y = h / 2 * v * (1 - 0.075 * (1 - u * u));
      const cor = Math.abs(u * v), a = Math.atan2(Math.abs(v) - 1, Math.abs(u) - 1);
      let z = sd * t / 2 * Math.pow(e, 0.4) * (1 - sag * v);
      const m = Math.pow(e, 0.35);
      z += sd * m * wr * (Math.sin(a * 16 + o + 3 * noise(u * 2, v * 2, o)) * cor * 1.5 + noise(u * 3 + o, v * 3, sd) * 1.4 + 0.5 * noise(u * 8, v * 8 + o, sd));
      if (q) { const k = Math.min(i % q, q - i % q) / (q / 2); z *= 0.80 + 0.20 * Math.sqrt(k * (2 - k)); } // простёжка: шов на каждом q-м столбце
      pos.push(x, y, z); uv.push(x + o, y + o);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const A = base + j * N + i, B = A + 1, C = A + N, D = C + 1;
      sd > 0 ? idx.push(A, B, D, A, D, C) : idx.push(A, D, B, A, C, D);
    }
  }
  return make(pos, uv, idx);
}
export const pillowEdge = (w, h) => {
  const a = []; const f = (u, v) => a.push(new V3(w / 2 * u * (1 - 0.075 * (1 - v * v)), h / 2 * v * (1 - 0.075 * (1 - u * u)), 0));
  const K = 9; for (let i = 0; i < K; i++) f(-1 + 2 * i / K, -1); for (let i = 0; i < K; i++) f(1, -1 + 2 * i / K);
  for (let i = 0; i < K; i++) f(1 - 2 * i / K, 1); for (let i = 0; i < K; i++) f(-1, 1 - 2 * i / K); return a;
};

export function tube(pts, r, { closed = false, seg = 0, rad = 8, tension = 0.5, line = false } = {}) {
  const P = pts.map((p) => (p.isVector3 ? p : new V3(...p)));
  let c;
  if (line) { c = new THREE.CurvePath(); for (let i = 0; i < P.length - 1; i++) c.add(new THREE.LineCurve3(P[i], P[i + 1])); }
  else c = new THREE.CatmullRomCurve3(P, closed, 'catmullrom', tension);
  const n = seg || (line ? P.length - 1 : Math.max(2, P.length * 5)), g = new THREE.TubeGeometry(c, n, r, rad, closed), L = c.getLength(), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * r * 6.28, uv.getX(i) * L);
  if (closed) return g;
  // Торцы закрываются полусферами, чтобы не было видно пустых трубок.
  const e = [0, 1].map((t) => { const s = new THREE.SphereGeometry(r, rad, 3); s.translate(...c.getPointAt(t).toArray()); return s; });
  return merge([g, ...e]);
}
// Скруглённая ломаная: точки + радиус изгиба, для каркасов и смесителей.
export function bent(pts, bend, r, o = {}) {
  const P = pts.map((p) => new V3(...p)), out = [P[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1].clone().sub(P[i]), b = P[i + 1].clone().sub(P[i]);
    const k = Math.min(bend, a.length() * 0.48, b.length() * 0.48); a.normalize(); b.normalize();
    const s = P[i].clone().addScaledVector(a, k), e = P[i].clone().addScaledVector(b, k), q = new THREE.QuadraticBezierCurve3(s, P[i], e);
    for (let t = 0; t <= 5; t++) out.push(q.getPoint(t / 5));
  }
  out.push(P[P.length - 1]);
  const c = new THREE.CurvePath(); for (let i = 0; i < out.length - 1; i++) c.add(new THREE.LineCurve3(out[i], out[i + 1]));
  const rad = o.rad || 9, pos = [], uv = [], idx = [], nor = [], T = [], N = [];
  let L = 0; const up = new V3(0.123, 0.97, 0.21);
  for (let i = 0; i < out.length; i++) {
    const t = new V3(); if (i) t.add(out[i].clone().sub(out[i - 1]).normalize()); if (i < out.length - 1) t.add(out[i + 1].clone().sub(out[i]).normalize());
    t.normalize(); T.push(t);
    const n = i ? N[i - 1].clone().addScaledVector(t, -N[i - 1].dot(t)).normalize() : new V3().crossVectors(t, up).normalize(); N.push(n);
    const b = new V3().crossVectors(t, n); if (i) L += out[i].distanceTo(out[i - 1]);
    for (let j = 0; j <= rad; j++) { const a = j / rad * Math.PI * 2, v = n.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a)); nor.push(v.x, v.y, v.z); v.multiplyScalar(r).add(out[i]); pos.push(v.x, v.y, v.z); uv.push(a * r, L); }
  }
  for (let i = 0; i < out.length - 1; i++) for (let j = 0; j < rad; j++) { const A = i * (rad + 1) + j, B = A + 1, C = A + rad + 1, D = C + 1; idx.push(A, B, D, A, D, C); }
  const g = make(pos, uv, idx, nor);
  const caps = [out[0], out[out.length - 1]].map((p) => { const s = new THREE.SphereGeometry(r, rad, 3); s.translate(p.x, p.y, p.z); return s; });
  return merge([g, ...caps]);
}

// объём со знаком: если тело вывернуто, намотка и нормали разворачиваются наружу
export function outward(g) {
  const P = g.attributes.position, N = g.attributes.normal, I = g.index && g.index.array; if (!I) return g;
  g.computeBoundingBox(); const o = g.boundingBox.getCenter(new V3()), a = new V3(), b = new V3(), c = new V3(); let v = 0;
  for (let t = 0; t < I.length; t += 3) { a.fromBufferAttribute(P, I[t]).sub(o); b.fromBufferAttribute(P, I[t + 1]).sub(o); c.fromBufferAttribute(P, I[t + 2]).sub(o); v += a.dot(b.cross(c)); }
  if (v > -1e-8) return g;
  for (let t = 0; t < I.length; t += 3) { const q = I[t + 1]; I[t + 1] = I[t + 2]; I[t + 2] = q; }
  if (N) { let d = 0; const n = new V3(); for (let t = 0; t < I.length; t += 3) { a.fromBufferAttribute(P, I[t]); b.fromBufferAttribute(P, I[t + 1]).sub(a); c.fromBufferAttribute(P, I[t + 2]).sub(a); d += b.cross(c).dot(n.fromBufferAttribute(N, I[t])); } if (d < 0) for (let i = 0; i < N.array.length; i++) N.array[i] = -N.array[i]; }
  return g;
}
export function lathe(pts, { seg = 34, spline = true, n = 24 } = {}) {
  let P = pts.map(([r, y]) => new THREE.Vector2(r, y));
  if (spline) P = new THREE.SplineCurve(P).getPoints(n).map((v) => new THREE.Vector2(Math.max(0, v.x), v.y));
  const g = new THREE.LatheGeometry(P, seg), uv = g.attributes.uv, p = g.attributes.position;
  // развёртка в метрах: вазы — по окружности и длине контура, чаши и подушки сидений — от центра во все стороны, без лучей
  const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + P[i].distanceTo(P[i - 1]));
  let R = 0, a = 1e9, b = -1e9; for (const v of P) { R = Math.max(R, v.x); a = Math.min(a, v.y); b = Math.max(b, v.y); }
  const flat = 2 * R > (b - a) * 1.6 && P[0].x < 1e-4, m = P.length;
  if (flat && P[m - 1].x < 1e-4) { const L = S[m - 1]; for (let i = 0; i < m; i++) S[i] = Math.min(S[i], L - S[i]); }  // замкнутое тело: верх разворачивается от своего центра, низ от своего
  for (let i = 0; i < uv.count; i++) { const k = i % m, t = Math.atan2(p.getX(i), p.getZ(i)); flat ? uv.setXY(i, Math.sin(t) * S[k], Math.cos(t) * S[k]) : uv.setXY(i, uv.getX(i) * 6.2832 * R, S[k]); }
  return smooth(g);
}
// точка на поверхности тела: луч снаружи внутрь; нужна, чтобы кант лежал ровно по шву
const RC = new THREE.Raycaster();
export function onSurface(mesh, o, d) { RC.set(o, d); const h = RC.intersectObject(mesh, false)[0]; return h ? h.point : null; }
// кант по верхнему ребру подушки: каждая точка ищется на самой подушке
export function piping(g, w, h, d, r, rad = 0.0036) {
  const M = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); M.updateMatrixWorld(true);
  const W = w / 2 - r, D = d / 2 - r, A = [], line = (x0, z0, x1, z1, nx, nz, n) => { for (let i = 0; i < n; i++) { const t = i / n; A.push([x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, nx, nz]); } }, arc = (cx, cz, a0) => { for (let i = 0; i < 8; i++) { const t = a0 + i / 8 * Math.PI / 2; A.push([cx + Math.cos(t) * r, cz + Math.sin(t) * r, Math.cos(t), Math.sin(t)]); } };
  const nx = Math.round(2 * W / 0.035), nz = Math.round(2 * D / 0.035);
  arc(W, D, 0); line(W, D + r, -W, D + r, 0, 1, nx); arc(-W, D, Math.PI / 2); line(-W - r, D, -W - r, -D, -1, 0, nz); arc(-W, -D, Math.PI); line(-W, -D - r, W, -D - r, 0, -1, nx); arc(W, -D, Math.PI * 1.5); line(W + r, -D, W + r, D, 1, 0, nz);
  const k = Math.SQRT1_2, pts = []; for (const [x, z, ax, az] of A) { const c = new V3(x - ax * r, h / 2 - r, z - az * r), n = new V3(ax * k, k, az * k), p = onSurface(M, c.clone().addScaledVector(n, 0.2), n.clone().negate()); if (p) pts.push(p.addScaledVector(n, rad * 0.35)); }
  // лёгкое сглаживание: шов натянут и не повторяет каждую складку
  for (let q = 0; q < 2; q++) { const o = pts.map((p) => p.clone()), N = o.length; for (let i = 0; i < N; i++) pts[i].copy(o[i]).multiplyScalar(2).add(o[(i + 1) % N]).add(o[(i + N - 1) % N]).multiplyScalar(0.25); }
  return tube(pts, rad, { closed: true, seg: pts.length * 2, rad: 7 });
}
// наклейка на круглом теле: дуга цилиндра, картинка целиком в указанной части листа
export function wrapLabel(r, h, ang, [u0, v0, u1, v1], n = 16) {
  const pos = [], uv = [], idx = [], nor = []; for (let j = 0; j < 2; j++) for (let i = 0; i <= n; i++) { const t = (i / n - 0.5) * ang; pos.push(Math.sin(t) * r, (j - 0.5) * h, Math.cos(t) * r); nor.push(Math.sin(t), 0, Math.cos(t)); uv.push(u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * j); }
  for (let i = 0; i < n; i++) { const a = i, b = i + 1, c = i + n + 1, d = c + 1; idx.push(a, b, d, a, d, c); } return make(pos, uv, idx, nor);
}
// веер тонких полосок: ворс и метёлки сухоцветов. L = [[точка, направление, длина, ширина, изгиб], …]
export function blades(L, seg = 3) {
  const pos = [], uv = [], idx = [], s = new V3(), v = new V3(); for (const [p, d, len, w, bend] of L) {
    s.crossVectors(d, new V3(0, 1, 0)); if (s.lengthSq() < 1e-6) s.set(1, 0, 0); s.normalize(); const b = pos.length / 3;
    for (let i = 0; i <= seg; i++) { const t = i / seg, ww = w * (1 - t * t) * 0.5; v.copy(p).addScaledVector(d, len * t); v.y -= bend * len * t * t; pos.push(v.x - s.x * ww, v.y, v.z - s.z * ww, v.x + s.x * ww, v.y, v.z + s.z * ww); uv.push(t, 0, t, 1); }
    for (let i = 0; i < seg; i++) { const a = b + i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); } } return make(pos, uv, idx);
}
// ветка эвкалипта: дуга стебля и пары круглых листьев, к концу мельче
export function eucalyptus(base, az, lean, len, seed) {
  const pts = [], d = new V3(Math.sin(az) * lean, 1, Math.cos(az) * lean).normalize(), p = new V3(...base); for (let i = 0; i <= 10; i++) { pts.push(p.clone()); p.addScaledVector(d, len / 10); d.x += Math.sin(az) * 0.055 * (0.6 + lean) + 0.03 * noise(i * 0.7, seed, 1); d.z += Math.cos(az) * 0.055 * (0.6 + lean) + 0.03 * noise(i * 0.7, seed, 5); d.y -= 0.035 * lean * i / 5; d.normalize(); }
  const stem = tube(pts, 0.0016, { seg: 36, rad: 9 }), c = new THREE.CatmullRomCurve3(pts), pos = [], uv = [], idx = [], N = Math.round(len / 0.034), v = new V3();
  for (let i = 0; i < N; i++) for (const sd of [-1, 1]) {
    const t = 0.30 + 0.69 * (i + 0.18 * sd) / N, o = c.getPoint(Math.min(1, t)), tg = c.getTangent(Math.min(1, t)), a = i * 1.5708 + 0.5 * noise(i, seed, 9), up = Math.abs(tg.y) > 0.95 ? new V3(1, 0, 0) : new V3(0, 1, 0), e1 = new V3().crossVectors(tg, up).normalize(), e2 = new V3().crossVectors(tg, e1), out = e1.multiplyScalar(Math.cos(a) * sd).addScaledVector(e2, Math.sin(a) * sd).normalize();
    const R = (0.0245 - 0.0150 * Math.pow(t, 1.6)) * (0.88 + 0.24 * rnd()), dir = out.clone().multiplyScalar(0.86).addScaledVector(tg, 0.30 + 0.5 * t).normalize(), side = new V3().crossVectors(tg, dir).normalize(), n = new V3().crossVectors(dir, side).normalize(), b = pos.length / 3, K = 26, cup = 0.16 + 0.12 * rnd(), O = o.clone().addScaledVector(dir, 0.003);
    // лист: две дуги вокруг центра, мягкий сгиб по жилке, едва волнистый край, короткий черешок
    const at = (r, q) => { const x = r * Math.cos(q), y = r * Math.sin(q), w = Math.sin(q * 3 + i * 1.7 + sd); v.copy(O).addScaledVector(dir, R * (1 - x) * (1 + 0.05 * r * Math.cos(q * 2)) + 0.0012).addScaledVector(side, R * 0.93 * y).addScaledVector(n, R * (cup * (Math.sqrt(y * y + 0.012) - 0.35 * (1 - x)) + 0.045 * r * r * w)); pos.push(v.x, v.y, v.z); uv.push(0.5 - 0.5 * x, 0.5 + 0.5 * y); };
    at(0, 0); for (const r of [0.55, 1]) for (let k = 0; k <= K; k++) at(r, k / K * 6.2832); for (let k = 1; k <= K; k++) { const u = b + k, w = b + K + 1 + k; idx.push(b, u, u + 1, u, w, w + 1, u, w + 1, u + 1); }
  }
  return { stem, leaves: make(pos, uv, idx) };
}
export function cyl(r1, r2, h, { seg = 22, bev = 0.0015 } = {}) {
  bev = Math.min(bev, h * 0.3, r1 * 0.3 || 1, r2 * 0.3 || 1);
  const a = -h / 2, b = h / 2, pts = [[0, a], [r2 - bev, a], [r2 - bev, a], [r2, a + bev], [r2, a + bev], [r1, b - bev], [r1, b - bev], [r1 - bev, b], [r1 - bev, b], [0, b]].map((p) => new THREE.Vector2(Math.max(0, p[0]), p[1]));
  const g = new THREE.LatheGeometry(pts, seg), uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) { const y = p.getY(i); Math.abs(Math.abs(y) - b) < 1e-6 ? uv.setXY(i, p.getX(i), p.getZ(i)) : uv.setXY(i, uv.getX(i) * 6.28 * r1, y); }
  return g;
}

export function ring(rx, rz, n = 2, cnt = 40, { ox = 0, oz = 0, fold = 0, folds = 0, ph = 0, clampX = null } = {}) {
  const a = [];
  for (let i = 0; i < cnt; i++) {
    const t = i / cnt * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = 1 + fold * Math.sin(t * folds + ph + 1.7 * Math.sin(t * 2 + ph));
    let x = ox + rx * k * Math.sign(c) * Math.pow(Math.abs(c), 2 / n); const z = oz + rz * k * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
    if (clampX !== null) x = Math.max(clampX, x); a.push([x, z]);
  }
  return a;
}
// Тело по сечениям: sec = [{y, p:[[x,z],…]}]
export function loft(sec, { caps = true } = {}) {
  const n = sec[0].p.length, pos = [], uv = [], idx = [];
  let L = 0;
  sec.forEach((s, j) => {
    if (j) L += Math.hypot(s.y - sec[j - 1].y, s.p[0][0] - sec[j - 1].p[0][0], s.p[0][1] - sec[j - 1].p[0][1]);
    let P = 0; for (let i = 0; i <= n; i++) { const q = s.p[i % n]; if (i) { const w = s.p[i - 1]; P += Math.hypot(q[0] - w[0], q[1] - w[1]); } pos.push(q[0], s.y, q[1]); uv.push(P, L); }
  });
  const N = n + 1;
  for (let j = 0; j < sec.length - 1; j++) for (let i = 0; i < n; i++) { const A = j * N + i, B = A + 1, C = A + N, D = C + 1; idx.push(A, D, B, A, C, D); }
  if (caps) for (const [j, f] of [[0, 1], [sec.length - 1, 0]]) {
    const s = sec[j], c = pos.length / 3; let mx = 0, mz = 0; s.p.forEach((q) => { mx += q[0] / n; mz += q[1] / n; });
    pos.push(mx, s.y, mz); uv.push(mx, mz); s.p.forEach((q) => { pos.push(q[0], s.y, q[1]); uv.push(q[0], q[1]); });
    for (let i = 0; i < n; i++) { const a = c + 1 + i, b = c + 1 + (i + 1) % n; f ? idx.push(c, a, b) : idx.push(c, b, a); }
  }
  return make(pos, uv, idx);
}

export function extrude(shape, depth, bevel = 0.004, seg = 3, cs = 24) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: seg, curveSegments: cs });
  g.setIndex([...Array(g.attributes.position.count).keys()]); return g;
}

// Сетка с толщиной: замкнутая оболочка вокруг листа (шторы, пледы, полотенца).
// лист без толщины, одна сторона; для двусторонних материалов
export function sheet(P, nx, nz) {
  const pos = [], uv = [], idx = [], at = (i, j) => P[j * nx + i];
  for (let j = 0; j < nz; j++) for (let i = 0, w = 0; i < nx; i++) { const p = at(i, j); if (i) w += p.distanceTo(at(i - 1, j)); pos.push(p.x, p.y, p.z); uv.push(w, j ? p.distanceTo(at(i, 0)) : 0); }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const A = j * nx + i, B = A + 1, C = A + nx, D = C + 1; idx.push(A, D, B, A, C, D); }
  return make(pos, uv, idx);
}
export function shell(P, nx, nz, th) {
  const pos = [], uv = [], idx = [], N = nx * nz, W = new Float32Array(N), Q = new Float32Array(N), nn = [...Array(N)].map(() => new V3());
  const at = (i, j) => P[j * nx + i], a = new V3(), b = new V3();
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    a.copy(at(Math.min(i + 1, nx - 1), j)).sub(at(Math.max(i - 1, 0), j)); b.copy(at(i, Math.min(j + 1, nz - 1))).sub(at(i, Math.max(j - 1, 0)));
    nn[j * nx + i].crossVectors(b, a).normalize();
    W[j * nx + i] = i ? W[j * nx + i - 1] + at(i, j).distanceTo(at(i - 1, j)) : 0; Q[j * nx + i] = j ? Q[(j - 1) * nx + i] + at(i, j).distanceTo(at(i, j - 1)) : 0;
  }
  for (const s of [1, -1]) for (let k = 0; k < N; k++) {
    const i = k % nx, j = (k / nx) | 0, e = (i === 0 || j === 0 || i === nx - 1 || j === nz - 1) ? 0 : 1;
    const t = typeof th === 'function' ? th(i / (nx - 1), j / (nz - 1)) : th;
    pos.push(P[k].x + nn[k].x * s * t / 2 * e, P[k].y + nn[k].y * s * t / 2 * e, P[k].z + nn[k].z * s * t / 2 * e); uv.push(W[k], Q[k]);
  }
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const A = j * nx + i, B = A + 1, C = A + nx, D = C + 1;
    idx.push(A, D, B, A, C, D, N + A, N + B, N + D, N + A, N + D, N + C);
  }
  return make(pos, uv, idx);
}

// волна «ripple fold»: ровный шаг, мягкий профиль, книзу складка чуть шире
export function curtain(x, z0, z1, y0, y1, folds, amp) {
  const nx = folds * 24 + 1, ny = 18, P = [], o = rnd() * 40;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const s = i / (nx - 1), t = j / (ny - 1), y = y0 + (y1 - y0) * t, ph = s * folds * Math.PI * 2 + (0.18 + 0.5 * (1 - t)) * noise(s * folds * 0.45, t * 1.1, o);
    const am = amp * (0.86 + 0.22 * (1 - t) + 0.16 * noise(s * 4, t * 1.2, o + 9));
    P.push(new V3(x + am * Math.sin(ph) + 0.0012 * noise(s * 9, t * 3, o), y, z0 + (z1 - z0) * s - 0.13 * am * Math.sin(ph * 2) + 0.010 * (1 - t) * noise(s * 2, t * 1.5, o)));
  }
  return shell(P, nx, ny, 0.004);
}

// Драпировка: позиционная динамика на сетке, столкновения со скруглёнными коробами.
export function drape({ nx, nz, start, cols, steps = 420, thick = 0.008, floor = 0.006, stiff = 0.25, wind = 0.0006, inflate = null, smoothN = 2 }) {
  const N = nx * nz, P = [], Q = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const v = new V3(...start(i / (nx - 1), j / (nz - 1))); P.push(v); Q.push(v.clone()); }
  const C = [], add = (a, b, k) => C.push([a, b, P[a].distanceTo(P[b]), k]), id = (i, j) => j * nx + i;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    if (i < nx - 1) add(id(i, j), id(i + 1, j), 1); if (j < nz - 1) add(id(i, j), id(i, j + 1), 1);
    if (i < nx - 1 && j < nz - 1) { add(id(i, j), id(i + 1, j + 1), 0.6); add(id(i + 1, j), id(i, j + 1), 0.6); }
    if (i < nx - 2) add(id(i, j), id(i + 2, j), stiff); if (j < nz - 2) add(id(i, j), id(i, j + 2), stiff);
  }
  const d = new V3(), g = new V3(), hh = thick / 2 + 0.002;
  const solve = (p, q) => {
    for (const c of cols) {
      const lx = p.x - c[0], ly = p.y - c[1], lz = p.z - c[2], r = c[6] + hh, qx = Math.abs(lx) - (c[3] - c[6]), qy = Math.abs(ly) - (c[4] - c[6]), qz = Math.abs(lz) - (c[5] - c[6]);
      const mx = Math.max(qx, 0), my = Math.max(qy, 0), mz = Math.max(qz, 0), l = Math.hypot(mx, my, mz);
      if (l > 0) { if (l >= r) continue; g.set(mx * Math.sign(lx), my * Math.sign(ly), mz * Math.sign(lz)).divideScalar(l); p.addScaledVector(g, r - l); }
      else { const m = Math.max(qx, qy, qz); g.set(0, 0, 0); if (m === qy) g.y = Math.sign(ly) || 1; else if (m === qx) g.x = Math.sign(lx) || 1; else g.z = Math.sign(lz) || 1; p.addScaledVector(g, r - m); }
      d.copy(p).sub(q); const vn = d.dot(g); d.addScaledVector(g, -vn); q.addScaledVector(d, 0.55); // трение
    }
    if (p.y < floor + hh) { p.y = floor + hh; q.x += (p.x - q.x) * 0.6; q.z += (p.z - q.z) * 0.6; }
  };
  for (let s = 0; s < steps; s++) {
    for (let k = 0; k < N; k++) { const p = P[k], q = Q[k]; d.copy(p).sub(q).multiplyScalar(0.975); q.copy(p); p.add(d); p.y -= 0.0011; if (s < steps * 0.6) { p.x += wind * noise(p.x * 6, p.z * 6, s * 0.03); p.z += wind * noise(p.z * 6, s * 0.03, p.x * 6); } }
    for (let it = 0; it < 7; it++) {
      for (const [a, b, L, k] of C) { d.copy(P[b]).sub(P[a]); const l = d.length() || 1e-6; d.multiplyScalar((l - L) / l * 0.5 * k); P[a].add(d); P[b].sub(d); }
      for (let k = 0; k < N; k++) solve(P[k], Q[k]);
    }
  }
  for (let s = 0; s < smoothN; s++) { const R = P.map((p) => p.clone()); for (let j = 1; j < nz - 1; j++) for (let i = 1; i < nx - 1; i++) { const k = id(i, j); P[k].copy(R[k]).multiplyScalar(0.5).addScaledVector(R[k - 1], 0.125).addScaledVector(R[k + 1], 0.125).addScaledVector(R[k - nx], 0.125).addScaledVector(R[k + nx], 0.125); } }
  return shell(P, nx, nz, inflate || thick);
}

export function merge(list) {
  const pos = [], nor = [], uv = [], idx = []; let o = 0;
  for (const g of list) {
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); uv.push(u.getX(i), u.getY(i)); }
    if (g.index) for (const i of g.index.array) idx.push(i + o); else for (let i = 0; i < p.count; i++) idx.push(i + o);
    o += p.count;
  }
  return make(pos, uv, idx, nor);
}

// ───── Накладки на фасады и двери: лежат на плоскости z = 0, лицом к +z, без изнанки ─────
const flat = (Q) => { // Q: [четыре точки, куда смотрит, волокно поперёк]
  const pos = [], nor = [], uv = [], idx = []; for (const [p, d, rot] of Q) { let [a, b, c, e] = p; const s = (x, y) => x.map((v, i) => v - y[i]), X = s(b, a), Y = s(c, a); let n = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]]; const L = Math.hypot(...n) || 1; n = n.map((v) => v / L); let f = 0; if (n[0] * d[0] + n[1] * d[1] + n[2] * d[2] < 0) { n = n.map((v) => -v); f = 1; } const o = pos.length / 3; for (const q of [a, b, c, e]) { pos.push(...q); nor.push(...n); const u = [q[0] + q[2] * Math.sign(n[0] || 1) * Math.abs(n[0]), q[1] + q[2] * Math.abs(n[1])]; uv.push(...(rot ? [u[1], u[0]] : u)); } f ? idx.push(o, o + 2, o + 1, o, o + 3, o + 2) : idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
};
// рамка: две стойки, поперечины сверху и снизу и там, где названо в mid (высота от середины)
export function facadeFrame(w, h, { b = 0.055, t = 0.006, c = 0.002, mid = [] } = {}) {
  const X = w / 2, Y = h / 2, Q = [], F = [0, 0, 1], R = [[-Y, -Y + b], ...mid.map((y) => [y - b / 2, y + b / 2]), [Y - b, Y]], rect = (x0, y0, x1, y1, rot) => Q.push([[[x0, y0, t], [x1, y0, t], [x1, y1, t], [x0, y1, t]], F, rot]);
  rect(-X + c, -Y + c, -X + b - c, Y - c); rect(X - b + c, -Y + c, X - c, Y - c); for (const [a, e] of R) rect(-X + b - c, a + c, X - b + c, e - c, 1);
  const edge = (x0, y0, x1, y1, s) => { const P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], I = [[x0 + c * s, y0 + c * s], [x1 - c * s, y0 + c * s], [x1 - c * s, y1 - c * s], [x0 + c * s, y1 - c * s]], D = [[0, -1], [1, 0], [0, 1], [-1, 0]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, d = [D[i][0] * s, D[i][1] * s, 0]; Q.push([[[...P[i], t - c], [...P[j], t - c], [...I[j], t], [...I[i], t]], [d[0], d[1], 1], !(i & 1)]); Q.push([[[...P[i], 0], [...P[j], 0], [...P[j], t - c], [...P[i], t - c]], d, !(i & 1)]); } };
  edge(-X, -Y, X, Y, 1); for (let i = 0; i + 1 < R.length; i++) edge(-X + b, R[i][1], X - b, R[i + 1][0], -1); return flat(Q);
}
// рейка: полукруглые бруски вплотную, между ними тонкая тёмная щель
export function reeds(w, h, { p = 0.026, t = 0.009, gap = 0.0025, seg = 8 } = {}) {
  const n = Math.max(1, Math.round(w / p)), s = w / n, r = (s - gap) / 2, pos = [], nor = [], uv = [], idx = [];
  for (let k = 0; k < n; k++) { const cx = -w / 2 + (k + 0.5) * s, o = pos.length / 3; for (let i = 0; i <= seg; i++) { const a = Math.PI * i / seg, C = -Math.cos(a), S = Math.sin(a), L = Math.hypot(C / r, S / t); for (const y of [-h / 2, h / 2]) { pos.push(cx + C * r, y, S * t); nor.push(C / r / L, 0, S / t / L); uv.push(cx + r * a, y + k * 0.37); } } for (let i = 0; i < seg; i++) { const a = o + i * 2; idx.push(a, a + 2, a + 3, a, a + 3, a + 1); }
    for (const q of [-1, 1]) { const e = pos.length / 3; for (let i = 0; i <= seg; i++) { const a = Math.PI * i / seg; pos.push(cx - Math.cos(a) * r, q * h / 2, Math.sin(a) * t); nor.push(0, q, 0); uv.push(cx - Math.cos(a) * r, Math.sin(a) * t); } for (let i = 1; i < seg; i++) q > 0 ? idx.push(e, e + i, e + i + 1) : idx.push(e, e + i + 1, e + i); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
