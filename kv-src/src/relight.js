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
  const quads = (L) => { const n = L.length, P = new Float32Array(n * 12), C = new Float32Array(n * 16), I = new Uint32Array(n * 6), g = new THREE.BufferGeometry(); L.forEach((c, i) => { for (let v = 0; v < 4; v++) { P.set([v & 1, v >> 1, 0], (i * 4 + v) * 3); C.set(c, (i * 4 + v) * 4); } I.set([0, 1, 2, 2, 1, 3].map((v) => v + i * 4), i * 6); }); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('c', new THREE.BufferAttribute(C, 4)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; };
  const lists = {}, LS = (a, k) => (lists[a + k] ??= Object.keys(PT).filter((q) => q.endsWith('@' + a + k)));
  const vec = (P, h) => P.u.map((i) => h[i]), any = (P, h) => P.u.some((i) => h[i]), sig = (q, h) => (any(PT[q], h) ? vec(PT[q], h).join('') : '');
  const table = () => (tb ??= (async () => { const q = JSON.parse(await (await get('pt.json')).text()), P = {}; for (const k in q.P) { const [cols, h, f, u] = q.P[k]; let n = 0; P[k] = { cols, h, q: f, u: Uint32Array.from(u, (v) => (n += v)), t: null }; } ID = q.I; SETS = q.L; PT = P; })().catch((e) => { tb = null; throw e; }));
  // листы поправок лежат в памяти видеокарты, пока хватает места: давно не нужные уходят первыми
  const sheets = new Map(), LIMIT = (small ? 40 : 160) * 1e6;
  const sheet = (key, w) => {
    const n = key + w; let q = sheets.get(n); if (q) { q.at = ++tick; return q; } const [st, a] = key.split('@'); q = { at: ++tick, size: 0, t: null }; sheets.set(n, q);
    const pic = (f) => createImageBitmap(f, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    // рядом с весами лежат номера плиток: разности по 7 бит
    q.p = (w ? get(`p_${st}_${a}_W.bin`, null, PT[key].h).then((f) => f.arrayBuffer()).then((b) => { const e = 4 + new DataView(b).getUint32(0, true), v = new Uint8Array(b), t = []; let n = 0, k = 0, z = 0; for (let i = 4; i < e; i++) { k |= (v[i] & 127) << z; if (v[i] > 127) z += 7; else { t.push(n += k); k = z = 0; } } PT[key].t ??= t; return pic(new Blob([v.subarray(e)], { type: 'image/webp' })); }) : get(`p_${st}_${a}_${PT[key].q ? 8 : a[0] === '1' ? LRT.A.width : 2048}.webp`, null, PT[key].h).then(pic)).then((b) => { q.t = near(new THREE.Texture(b)); q.size = b.width * b.height * 4; renderer.initTexture(q.t); b.close(); }).catch((e) => { sheets.delete(n); throw e; }); return q;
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
  function apply({ a, k, now, tiles, on, ht }) {
    const R = a === 1 ? LRT[k] : LRT2[k], z = a === 1 && DL.at[k], dm = z && (DL.map ??= new Map(DL.J.t.map((t, i) => [t, i]))), grid = a === 1 ? 256 : 128, s = R.width / grid, S = (store[k + a] ??= { p: [], n: 0, at: new Map() }), slots = []; let door = false;
    for (const t of tiles) { const d = z ? dm.get(t) : undefined; if (d === undefined) slots.push([t, 0, xy(t, grid)]); else { door = true; slots.push([t, 1, xy(d, DL.J.cols)], [t, 2, xy(d, DL.J.cols)]); } }
    const from = [R, z && z.c, z && z.a]; if (H && H.width !== HC * s) { H.dispose(); H = null; } H ??= target(HC * s); CP.uniforms.s.value = M.uniforms.s.value = s;
    for (let o = 0; o < slots.length; o += HC * HC) {
      const part = slots.slice(o, o + HC * HC), save = {}, load = {}, put = [[], [], []];
      part.forEach(([t, w, p], i) => { const id = t * 3 + w, h = xy(i, HC); let q = S.at.get(id); if (q === undefined) { S.at.set(id, q = S.n++); (save[(q / 1024 | 0) + '.' + w] ??= []).push([...xy(q % 1024, PG), ...p]); } (load[q / 1024 | 0] ??= []).push([...h, ...xy(q % 1024, PG)]); put[w].push([...p, ...h]); });
      for (const q in save) { const [n, w] = q.split('.').map(Number); S.p[n] ??= target(PG * s, R.texture); copy(save[q], from[w], S.p[n]); }
      for (const n in load) copy(load[n], S.p[n], H);
      for (const key of on) {
        const P = PT[key], I = at(key), L = []; part.forEach(([t], i) => { const q = I.get(t); if (q !== undefined) L.push([...xy(i, HC), ...xy(q, P.cols)]); }); if (!L.length) continue;
        const U = M.uniforms; AL.fill(0); vec(P, ht).forEach((q, n) => { AL[n * 2] = q; }); alpha.needsUpdate = true; U.q.value = P.q || 0; U.e.value = sheet(key, '').t; U.w.value = sheet(key, 'W').t; draw(L, H, M);
      }
      put.forEach((L, w) => { if (L.length) copy(L, H, from[w]); });
    }
    applied[k + a] = now; if (door) { z.k.set(0, 0, 0, 0); doorMix([k]); }
  }
  const load = (J) => Promise.all([...new Set(J.flatMap((j) => j.on.flatMap((q) => [q + '/W', q + '/'])))].map((q) => sheet(...q.split('/')).p));
  // Вещь выбрали: считаем, какие листы понадобятся, если её убрать или заменить, и готовим их заранее
  async function warm(ahead) { if (!LRT.A) return; await doorsReady(); await table(); const as = (f) => ahead.flatMap((q) => { ov = q; try { return f(); } finally { ov = null; } }); await Promise.all([...new Set(as(lack))].map((q) => sheet(q, 'W').p)); await load(as(plan)); }
  const dirty = () => (m().off && Object.keys(m().off).length) || Object.keys(m().alt).length;
  async function run() {
    if (busy) { again = true; return; } if (!LRT.A || (!PT && !dirty())) return; busy = true;
    try {
      await doorsReady(); await table(); let J;
      do { again = false; for (let L; (L = lack()).length;) await Promise.all(L.map((q) => sheet(q, 'W').p)); J = plan(); await load(J); if (again) continue; const ac = renderer.autoClear; renderer.autoClear = false; try { for (const j of J) apply(j); } finally { renderer.autoClear = ac; renderer.setRenderTarget(null); } } while (again || lack().length || plan().length); fails = 0; trim();
    } catch (e) { console.warn('свет после перестановки', e); if (++fails < 4) setTimeout(run, 1500 * fails); }
    H?.dispose(); H = null; busy = false; done(); wake(3);
  }
  return { run, warm, table, led: (id) => Object.keys(applied.L1 || {}).some((q) => q.startsWith('led-' + id + '-') || q.startsWith('led-' + id + '@')), get busy() { return busy; }, applied, get PT() { return PT; } };
}
