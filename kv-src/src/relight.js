// Свет после перестановки. Вещь убрали или заменили — на её месте не должно остаться тени.
// Для каждой группы вещей и для сочетаний соседних групп в облаке посчитан настоящий свет (tools/cloud/tools/pair.py). Здесь эта разница
// прибавляется к исходным картам, и только в плитках вокруг неё, поэтому смена света занимает доли секунды.
// Поправка сочетания (кровать и тумбы, телевизор и полка под ним) включается, когда убраны все его вещи: тени складываются не поровну.
import * as THREE from 'three'; import * as SH from './shaders.js';
const KEY = ['A', 'S', 'B', 'L', 'C'];
export function relighter({ renderer, get, mod, items, LRT, LRT2, DL, doorsReady, doorMix, top, done, wake, small }) {
  let PT = null, tb = null, busy = false, again = false, ov = null, fails = 0, tick = 0; const scene = new THREE.Scene(), cam = new THREE.Camera(), AL = new Float32Array(512), alpha = new THREE.DataTexture(AL, 256, 1, THREE.RGFormat, THREE.FloatType);
  const near = (t) => { t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.NearestFilter; t.flipY = false; t.needsUpdate = true; return t; }; near(alpha);
  const mat = (f, uniforms, o = {}) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.PATCHV, fragmentShader: f, depthTest: false, depthWrite: false, uniforms: { s: { value: 16 }, dst: { value: new THREE.Vector2() }, ...uniforms }, ...o });
  const M = mat(SH.PATCH, { e: { value: null }, w: { value: null }, al: { value: alpha }, q: { value: 0 } }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation }), CP = mat(SH.BLIT, { t: { value: null } }), mesh = new THREE.Mesh(new THREE.BufferGeometry(), M); mesh.frustumCulled = false; scene.add(mesh);
  // насколько вещь отсутствует: ушла вместе с опорой — тень опоры уже учтена, заменена — за неё отвечает заплатка замены
  const m = () => ov || mod(), up = (id) => { for (let p = items[id]?.par; p; p = items[p]?.par) if (m().off[p] || (m().alt[p] && !items[p + '~' + m().alt[p]]?.over)) return p; return null; };
  // «^вещь» — условие для всей комнаты: вещь убрана сама или вместе с опорой; «!вещь» — убрана с опоры, которую заменили
  const want = (id) => { if (id[0] === '^') { for (let p = id.slice(1); p; p = items[p]?.par) if (m().off[p]) return 1; return 0; } const x = id[0] === '!'; if (x) id = id.slice(1); const o = items[id]; if (!o) return 0; if (id.includes('~')) return m().alt[o.alt] === +id.split('~')[1] && !m().off[o.alt] ? 1 : 0; if (!m().off[id]) return 0; const p = up(id); if (x) return p && !m().off[p] ? 1 : 0; return p ? 0 : 1; };
  // какие списки вещей сейчас выполнены: считается один раз на все части
  let ID = [], SETS = []; const hits = () => { const a = ID.map(want); return Uint8Array.from(SETS, (l) => { for (const i of l) if (!a[i]) return 0; return 1; }); };
  const quads = (L) => { const n = L.length, P = new Float32Array(n * 12), C = new Float32Array(n * 16), E = L[0].length > 4 && new Float32Array(n * 8), I = new Uint32Array(n * 6), g = new THREE.BufferGeometry(); L.forEach((c, i) => { for (let v = 0; v < 4; v++) { P.set([v & 1, v >> 1, 0], (i * 4 + v) * 3); C.set(E ? c.slice(0, 4) : c, (i * 4 + v) * 4); if (E) E.set(c.slice(4), (i * 4 + v) * 2); } I.set([0, 1, 2, 2, 1, 3].map((v) => v + i * 4), i * 6); }); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('c', new THREE.BufferAttribute(C, 4)); if (E) g.setAttribute('e', new THREE.BufferAttribute(E, 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const lists = {}, LS = (a, k) => (lists[a + k] ??= Object.keys(PT).filter((q) => q.endsWith('@' + a + k)));
  const vec = (P, h) => P.u.map((i) => h[i]), any = (P, h) => P.u.some((i) => h[i]), sig = (q, h) => (any(PT[q], h) ? vec(PT[q], h).join('') : '');
  const table = () => (tb ??= (async () => { const q = JSON.parse(await (await get('pt.json')).text()), P = {}; for (const k in q.P) { const [cols, h, f, u] = q.P[k]; let n = 0; P[k] = { cols, h, q: f, u: Uint32Array.from(u, (v) => (n += v)), t: null }; } ID = q.I; SETS = q.L; PT = P; })().catch((e) => { tb = null; throw e; }));
  // листы поправок лежат в памяти видеокарты, пока хватает места: давно не нужные уходят первыми
  const sheets = new Map(), LIMIT = (small ? 40 : 160) * 1e6;
  // одновременно качается не больше 16 файлов: на сотни запросов сразу браузер отвечает отказом
  let run_ = 0; const line = [], fetch1 = async (...a) => { if (run_ >= 16) await new Promise((r) => line.push(r)); run_++; try { return await get(...a); } finally { run_--; line.shift()?.(); } };
  // Номера плиток части (разности по 7 бит) лежат в одном файле с её весами, у плавных там же и сами значения. Веса до поры остаются сжатыми: сразу все в видеопамять не поместились бы
  const list = (key) => { const P = PT[key], [st, a] = key.split('@'); return P.p ??= fetch1(`p_${st}_${a}_W.bin`, null, P.h).then((f) => f.arrayBuffer()).then((b) => { const D = new DataView(b), e = 8 + D.getUint32(0, true), g = e + D.getUint32(4, true), v = new Uint8Array(b), t = []; let n = 0, k = 0, z = 0; for (let i = 8; i < e; i++) { k |= (v[i] & 127) << z; if (v[i] > 127) z += 7; else { t.push(n += k); k = z = 0; } } const W = (x) => new Blob([x], { type: 'image/webp' }); P.b = W(v.subarray(e, g)); if (P.q) P.v = W(v.subarray(g)); P.t = t; }).catch((e) => { P.p = null; throw e; }); };
  const sheet = (key, w) => {
    const n = key + w; let q = sheets.get(n); if (q) { q.at = ++tick; return q; } const [st, a] = key.split('@'); q = { at: ++tick, size: 0, t: null }; sheets.set(n, q);
    const pic = (f) => createImageBitmap(f, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    q.p = (w || PT[key].q ? list(key).then(() => pic(w ? PT[key].b : PT[key].v)) : fetch1(`p_${st}_${a}_${a[0] === '1' ? LRT.A.width : 2048}.webp`, null, PT[key].h).then(pic)).then((b) => { q.t = near(new THREE.Texture(b)); q.size = b.width * b.height * 4; renderer.initTexture(q.t); b.close(); }).catch((e) => { sheets.delete(n); throw e; }); return q;
  };
  const trim = () => { let sum = 0; for (const [n, q] of [...sheets].sort((x, y) => y[1].at - x[1].at)) if ((sum += q.size) > LIMIT && q.t) { q.t.dispose(); sheets.delete(n); } };
  // Исходные плитки откладываются перед первой правкой. Свет всегда складывается от них заново: если прибавлять и вычитать прямо в карте,
  // на краях шкалы теряется остаток, и после «убрал — вернул» на стенах оставались следы
  const PG = 32, HC = 64, store = {}, index = {}, applied = {}, xy = (i, c) => [i % c, i / c | 0], at = (key) => (index[key] ??= new Map(PT[key].t.map((t, i) => [t, i]))); let H = null;
  const target = (n, like) => { const t = new THREE.WebGLRenderTarget(n, n, like ? { format: like.format, type: like.type, internalFormat: like.internalFormat, depthBuffer: false } : { type: THREE.HalfFloatType, depthBuffer: false }); t.texture.generateMipmaps = false; t.texture.minFilter = t.texture.magFilter = THREE.NearestFilter; return t; };
  const draw = (L, rt, mt) => { if (!L.length) return; const g = quads(L); mesh.geometry = g; mesh.material = mt; mt.uniforms.dst.value.set(rt.width, rt.height); renderer.setRenderTarget(rt); renderer.render(scene, cam); g.dispose(); };
  const copy = (L, from, to) => { CP.uniforms.t.value = from.texture; draw(L, to, CP); };
  const maps = () => { const o = []; for (const a of LRT2.A ? [1, 2] : [1]) for (const k of KEY) if (k !== 'C' || top('C')) o.push([a, k]); return o; };
  const lack = () => { const h = hits(); return maps().flatMap(([a, k]) => LS(a, k).filter((q) => !PT[q].t && any(PT[q], h))); };
  function plan() {
    const J = [], ht = hits(); for (const [a, k] of maps()) {
      const was = applied[k + a] || {}, now = {}, chg = []; for (const q of LS(a, k)) { const v = sig(q, ht); if (v) now[q] = v; if (v !== (was[q] || '')) chg.push(q); } if (!chg.length) continue;
      const tiles = new Set(); for (const q of chg) for (const t of PT[q].t) tiles.add(t); J.push({ a, k, now, tiles, ht, on: Object.keys(now).filter((q) => PT[q].t.some((t) => tiles.has(t))) });
    } return J;
  }
  // Карта, плитки, которые меняются, и куда их вернуть: у плиток рядом с дверями есть ещё две копии — дверь открыта и закрыта
  function open({ a, k, tiles }) {
    const R = a === 1 ? LRT[k] : LRT2[k], z = a === 1 && DL.at[k], dm = z && (DL.map ??= new Map(DL.J.t.map((t, i) => [t, i]))), grid = a === 1 ? 256 : 128, slots = []; let door = false;
    for (const t of tiles) { const d = z ? dm.get(t) : undefined; if (d === undefined) slots.push([t, 0, xy(t, grid)]); else { door = true; slots.push([t, 1, xy(d, DL.J.cols)], [t, 2, xy(d, DL.J.cols)]); } }
    const s = R.width / grid; CP.uniforms.s.value = M.uniforms.s.value = s; return { k, z, R, s, door, slots, S: (store[k + a] ??= { p: [], n: 0, at: new Map() }), from: [R, z && z.c, z && z.a] };
  }
  // исходные плитки ложатся в T, к ним прибавляются поправки, сумма возвращается в карту
  function lay({ R, s, S, from }, part, T, hc) {
    const save = {}, load = {}, put = [[], [], []];
    part.forEach(([t, w, p], i) => { const id = t * 3 + w, h = xy(i, hc); let q = S.at.get(id); if (q === undefined) { S.at.set(id, q = S.n++); (save[(q / 1024 | 0) + '.' + w] ??= []).push([...xy(q % 1024, PG), ...p]); } (load[q / 1024 | 0] ??= []).push([...h, ...xy(q % 1024, PG)]); put[w].push([...p, ...h]); });
    for (const q in save) { const [n, w] = q.split('.').map(Number); S.p[n] ??= target(PG * s, R.texture); copy(save[q], from[w], S.p[n]); }
    for (const n in load) copy(load[n], S.p[n], T); return put;
  }
  function plus(key, part, T, hc, ht) {
    const P = PT[key], I = at(key), L = []; part.forEach(([t], i) => { const q = I.get(t); if (q !== undefined) L.push([...xy(i, hc), ...xy(q, P.cols)]); }); if (!L.length) return;
    const U = M.uniforms; AL.fill(0); vec(P, ht).forEach((q, n) => { AL[n * 2] = q; }); alpha.needsUpdate = true; U.q.value = P.q || 0; U.e.value = sheet(key, '').t; U.w.value = sheet(key, 'W').t; draw(L, T, M);
  }
  const shut = (c, put, T, job) => { put.forEach((L, w) => { if (L.length) copy(L, T, c.from[w]); }); if (job) { applied[job.k + job.a] = job.now; if (c.door) { c.z.k.set(0, 0, 0, 0); doorMix([c.k]); } if (job.a === 1) remix(job.k, job.tiles); } };
  // Доли ламп на открывшихся местах: под убранным столом свет делится между лампами не так, как в его тени
  const MX = mat(SH.MIXF, { o: { value: null }, c: { value: null }, f0: { value: null }, f1: { value: null }, m: { value: 1 } }, { vertexShader: SH.MIXV }); let fb = null, FM = null, fp = null;
  function remix(k, tiles) {
    const F = FM?.[k], S = store[k + 1], z = DL.at[k]; if (!F || !S) return; const P = [{}, {}], U = MX.uniforms; U.s.value = fb.n / 256; U.m.value = LRT[k].width / fb.n; U.f0.value = fb[k]; U.f1.value = F.f1;
    for (const t of tiles || new Set([...S.at.keys()].map((i) => i / 3 | 0))) { const d = z ? DL.map?.get(t) : undefined, w = d === undefined ? 0 : 1, q = S.at.get(t * 3 + w); if (q !== undefined) (P[w][q / 1024 | 0] ??= []).push([...xy(t, 256), ...xy(q % 1024, PG), ...(w ? xy(d, DL.J.cols) : xy(t, 256))]); }
    P.forEach((L, w) => { for (const n in L) { U.o.value = S.p[n].texture; U.c.value = (w ? z.c : LRT[k]).texture; draw(L[n], F, MX); } });
  }
  const mixed = () => {
    if (!fb || fp || !dirty()) return; const { n } = fb; fp = Promise.all(['B', 'L'].map(async (k) => { const b = await createImageBitmap(await get(`fr_${k}n_${n}.webp`), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = near(new THREE.Texture(b)); renderer.initTexture(t); b.close(); return t; })).then((T) => {
      FM = {}; raw(() => ['B', 'L'].forEach((k, i) => { const t = FM[k] = new THREE.WebGLRenderTarget(n, n, { depthBuffer: false }); t.texture.generateMipmaps = false; t.texture.minFilter = t.texture.magFilter = THREE.LinearFilter; t.f1 = T[i]; CP.uniforms.t.value = fb[k]; CP.uniforms.s.value = n; draw([[0, 0, 0, 0]], t, CP); remix(k); })); fb.set(FM.B.texture, FM.L.texture);
    }).catch((e) => { console.warn('доли ламп', e); fp = null; });
  };
  const shares = (B, L, n, set) => { fb = { B, L, n, set }; mixed(); };
  function apply(j) {
    const c = open(j); if (H && H.width !== HC * c.s) { H.dispose(); H = null; } H ??= target(HC * c.s);
    for (let o = 0; o < c.slots.length; o += HC * HC) { const part = c.slots.slice(o, o + HC * HC), put = lay(c, part, H, HC); for (const key of j.on) plus(key, part, H, HC, j.ht); shut(c, put, H, o + HC * HC >= c.slots.length && j); }
  }
  // Убрано сразу очень много: листы не помещаются в память телефона все вместе, поэтому карта складывается порциями и подменяется в самом конце
  const bytes = (key) => { const P = PT[key], z = P.q ? 8 : key.split('@')[1][0] === '1' ? LRT.A.width / 256 : 16; return P.t.length * (z * z + 64) * 4; }, raw = (f) => { const ac = renderer.autoClear; renderer.autoClear = false; try { return f(); } finally { renderer.autoClear = ac; renderer.setRenderTarget(null); } };
  const heavy = (J) => [...new Set(J.flatMap((j) => j.on))].reduce((n, q) => n + bytes(q), 0);
  async function pour(j) {
    const c = open(j), hc = Math.ceil(Math.sqrt(c.slots.length)), T = target(hc * c.s);
    try {
      const put = raw(() => lay(c, c.slots, T, hc)), Q = [...j.on]; while (Q.length) { const L = []; let n = 0; while (Q.length && (!L.length || n + bytes(Q[0]) < LIMIT * .7)) n += bytes(Q[0]), L.push(Q.shift()); await load([{ on: L }]); raw(() => { CP.uniforms.s.value = M.uniforms.s.value = c.s; for (const key of L) plus(key, c.slots, T, hc, j.ht); }); trim(); }
      raw(() => { CP.uniforms.s.value = c.s; shut(c, put, T, j); });
    } finally { T.dispose(); }
  }
  const load = (J) => Promise.all([...new Set(J.flatMap((j) => j.on.flatMap((q) => [q + '/W', q + '/'])))].map((q) => sheet(...q.split('/')).p));
  // Вещь выбрали: считаем, какие листы понадобятся, если её убрать или заменить, и готовим их заранее
  async function warm(ahead) { if (!LRT.A) return; await doorsReady(); await table(); const as = (f) => ahead.flatMap((q) => { ov = q; try { return f(); } finally { ov = null; } }); await Promise.all(as(lack).map(list)); const J = as(plan); if (heavy(J) < LIMIT * 2) await load(J); }
  const dirty = () => (m().off && Object.keys(m().off).length) || Object.keys(m().alt).length;
  async function run() {
    if (busy) { again = true; return; } if (!LRT.A || (!PT && !dirty())) return; busy = true;
    try {
      await doorsReady(); await table(); mixed(); let J;
      do { again = false; for (let L; (L = lack()).length;) await Promise.all(L.map(list)); J = plan(); if (heavy(J) > LIMIT * 2) { for (const j of J) await pour(j); continue; } await load(J); if (again) continue; raw(() => J.forEach(apply)); } while (again || lack().length || plan().length); fails = 0; trim();
    } catch (e) { console.warn('свет после перестановки', e); if (++fails < 4) setTimeout(run, 1500 * fails); }
    H?.dispose(); H = null; busy = false; done(); wake(3);
  }
  return { run, warm, table, shares, led: (id) => Object.keys(applied.L1 || {}).some((q) => q.startsWith('led-' + id + '-') || q.startsWith('led-' + id + '@')), get busy() { return busy; }, applied, get PT() { return PT; } };
}
