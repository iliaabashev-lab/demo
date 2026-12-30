import { decode } from './codec.mjs'; import { relighter } from './relight.js';
import * as THREE from 'three';
import { ALB } from './mats.mjs';
import { ROOMS, H, roomAt } from './rooms.mjs';
import { makeTextures, DT } from './tex.js';
import * as SH from './shaders.js';
import { initUI } from './ui.js';
import { things, hexLin, kindOf } from './things.js';
import { effects } from './fx.js';
import { LAMPS } from './live.mjs';

if (new URLSearchParams(location.search).get('dbg')) { window.ERR = []; const c = console.error; console.error = (...a) => { const t = a.map(String).join(' '); ERR.push((t.match(/ERROR:[^\n]*/g) || [t.slice(0, 300)]).join(' | ')); c(...a); }; addEventListener('error', (e) => ERR.push(e.message)); addEventListener('unhandledrejection', (e) => ERR.push(String(e.reason))); }
const $ = (s) => document.querySelector(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => (t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), V3 = THREE.Vector3;
const Q = new URLSearchParams(location.search), coarse = matchMedia('(pointer:coarse)').matches, calm = Q.has('calm') || matchMedia('(prefers-reduced-motion:reduce)').matches, low = Q.get('q') === 'low' || Q.get('q') === 'lite' || (coarse && Q.get('q') !== 'high');
// Телефон определяется по пальцу, а не по числу ядер или памяти: Safari занижает эти числа. Плавность подбирается по измеренному времени кадра.
// lite включается, только если прошлая загрузка на этом устройстве не дожила до конца: браузеру не хватило памяти.
const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch { /* приватный режим */ } } };
if (low && store.get('kv-run')) store.set('kv-lite', '1'); store.set('kv-run', '1');
const lite = Q.get('q') === 'lite' || (low && !!store.get('kv-lite'));
const canvas = $('#c'), renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', alpha: false, stencil: false, depth: false });
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.autoClear = true; renderer.setClearColor(0, 1); renderer.debug.checkShaderErrors = !!Q.get('dbg');
const HF = THREE.HalfFloatType, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .04, 80);
export const S = { view: 'top', light: 'day', sw: {}, tv: 0, room: null, ready: false, tour: false, wall: { liv: 'weave', bed: 'bough', hall: 'reed', log: 'stucco' } };
for (const r of ['bed', 'bath', 'hall', 'liv', 'kit', 'log']) S.sw[r] = { main: null, led: null };

// ───── Свет: четыре рассчитанные карты, смешанные по режиму суток и выключателям ─────
const WB = { day: [.85, 1, 1.24], eve: [.93, 1, 1.14], night: [.92, 1, 1.17], top: [1, 1, 1] }, WBR = { bath: [.92, 1, 1.17], hall: [.90, 1, 1.18] };
// лоджия: белая стена под прямым солнцем и под лампой в упор, поэтому своя выдержка и своя яркость ламп
const KR = { log: { day: .70, eve: .86, night: .86 } }, BR = { log: .5 };
const LM = {}; const BASE = { day: { A: [1, 1, 1], S: [1, .84, .64], C: 1, B: 0, L: .35, key: 1.34 }, eve: { A: [.185, .150, .150], S: [.58, .285, .125], C: .30, B: .34, L: .80, key: .62 }, night: { A: [.0095, .012, .0175], S: [0, 0, 0], C: .16, B: .17, L: 1.10, key: .54 } };
const cur = { wb: new V3(1, 1, 1), A: new V3(1, 1, 1), Sn: new V3(1, .84, .64), C: 1, key: 1, night: 0, eve: 0, studio: 1, top: 1, kb: .55, kl: .8 }, roomKeys = ['bed', 'bath', 'hall', 'log', 'liv', 'kit', 'out'];
const ENVBOX = { bed: [[.41, 0, .26], [3.60, 2.75, 3.12], [2.25, 1.35, 1.95]], bath: [[4.27, 0, .27], [6.53, 2.75, 1.96], [5.45, 1.45, 1.25]], hall: [[4.23, 0, 2.10], [6.79, 2.75, 3.27], [5.0, 1.45, 2.62]], log: [[.05, 0, 3.58], [.86, 2.75, 6.45], [.47, 1.45, 4.55]], liv: [[1.21, 0, 3.24], [5.44, 2.75, 6.27], [2.75, 1.35, 4.35]], kit: [[1.21, 0, 3.24], [5.44, 2.75, 6.27], [5.12, 1.78, 4.50]] }; ENVBOX.out = ENVBOX.liv;
const LD = { bed: [[-.85, .25, 0], [0, .9, .1]], bath: [[-.2, .7, .5], [0, .8, .4]], hall: [[-.5, .7, .3], [0, .95, 0]], log: [[-.9, .3, 0], [0, .9, 0]], liv: [[-.85, .3, .1], [0, .92, -.1]], kit: [[-.8, .4, 0], [0, .92, 0]], out: [[-.6, .7, .3], [0, .8, .2]] };
const RU = {}; for (const r of roomKeys) RU[r] = { uLA: { value: new V3() }, uLS: { value: new V3() }, uLB: { value: new V3() }, uLL: { value: new V3() }, uLC: { value: new V3() }, uLd: { value: new V3(0, 1, 0) }, uB0: { value: new V3(...ENVBOX[r][0]) }, uB1: { value: new V3(...ENVBOX[r][1]) }, uPP: { value: new V3(...ENVBOX[r][2]) }, tEnv: { value: null }, uGB: { value: [0, 1, 2, 3].map(() => new V3(1, 1, 1)) }, uGL: { value: [0, 1, 2].map(() => new V3(1, 1, 1)) }, uAv: { value: [new V3(1, 1, 1), new V3(1, 1, 1)] } };
const G = { uCr: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uTime: { value: 0 }, uRefl: { value: 1 }, uGrow: { value: calm ? H + 1 : 0 }, tA: { value: null }, tB: { value: null }, tL: { value: null }, tC: { value: null }, tS: { value: null }, uEp: { value: new THREE.Vector4() }, uLk: { value: new THREE.Vector4() }, uSk: { value: new THREE.Vector2() }, uHotB: { value: 0 }, tGl: { value: null }, uGlM: { value: new THREE.Matrix4() }, uGlP: { value: new THREE.Vector4() }, uGlOn: { value: 0 }, uGlK: { value: 1 }, tIt: { value: null }, uMod: { value: 0 }, tFB: { value: null }, tFL: { value: null }, uFr: { value: 0 } };
// второй атлас света: нутро шкафов и предметы на замену. Загружается, когда понадобится
const G2 = { on: false, tA: { value: null }, tB: { value: null }, tL: { value: null }, tC: { value: null }, tS: { value: null }, uFr: { value: 0 } };
const CUT = {}; for (const k of ['N', 'S', 'E', 'W', 'wi', 'in']) CUT[k] = { value: H + 1, to: H + 1 };
export const swOn = (r, k) => S.sw[r][k] ?? (k === 'main' ? BASE[S.light].B > 0 : BASE[S.light].L > .2);
// ───── Лампы: у каждой свой выключатель и свой цвет поверх выключателя комнаты ─────
const zone = (r) => (r === 'kit' || r === 'out' ? 'liv' : r), LFIX = { bed_l: 'sconce0', bed_r: 'sconce1', bed_ward: 'ward', tv_led: 'tvs', bar_led: 'bar', bar: 'pend', hall_key: 'key', log_w: 'sconce_log', tv: 'tv' }, LMP = {}, ZL = {}, WARM = hexLin('#ffd9ad');
for (const id in LAMPS) { const [r, t, g] = LAMPS[id]; LMP[id] = { m: 0, c: new V3(1, 1, 1), to: new V3(1, 1, 1) }; ((ZL[zone(r)] ??= { B: [], L: [] })[t])[g] = id; }
let TH = null, FX = null; const mid = new THREE.Vector3(); // свет ленты, ушедшей вместе с вещью, вычтен из карты: её место занимают остальные ленты комнаты
const alive = (id) => !LFIX[id] || !TH || TH.present(LFIX[id]);
export const lampOn = (id) => { const [r, , , k] = LAMPS[id]; return alive(id) && (S.mod?.lamp[id] ?? (k === 'tv' ? S.tv !== 3 && swOn('liv', 'main') : swOn(r, k === 'led' ? 'led' : 'main'))); };
const glowOf = (id, o) => { const h = S.mod?.glow[id]; if (!h) return o.set(1, 1, 1); const c = hexLin(h).map((v, i) => v / WARM[i]), l = .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; return o.set(c[0] / l, c[1] / l, c[2] / l); };
const snapLamps = () => { for (const id in LMP) { const o = LMP[id]; o.m = lampOn(id) ? 1 : 0; o.c.copy(glowOf(id, o.to)); } const b = BASE[S.light]; cur.kb = b.B || .55; cur.kl = b.L > .2 ? b.L : .8; };

let probeQ = [], probeAge = 0;
export function relight() { probeAge = 0; probeDirty = true; wake(4); }
let probeDirty = true;
// глаз привыкает к темноте: когда лампы выключены, комната видна еле-еле, холодным светом, а не пропадает в чёрном;
// у подсветок доля почти нулевая, иначе погашенная лента кажется тлеющей
const tmp = new V3(), DIM = new V3(.010, .0125, .017);
function lightStep(dt) {
  const b = BASE[S.light], k = calm ? 1 : 1 - Math.exp(-dt * 3.4); let moving = false;
  const go = (o, p, v) => { const d = v - o[p]; if (Math.abs(d) > 5e-4) { o[p] += d * k; moving = true; } else o[p] = v; };
  go(cur.A, 'x', b.A[0]); go(cur.A, 'y', b.A[1]); go(cur.A, 'z', b.A[2]); go(cur.Sn, 'x', b.S[0]); go(cur.Sn, 'y', b.S[1]); go(cur.Sn, 'z', b.S[2]); go(cur, 'C', b.C); go(cur, 'key', b.key * (S.view === 'walk' && KR[S.room] ? KR[S.room][S.light] : 1)); go(cur, 'night', S.light === 'night' ? 1 : 0); go(cur, 'eve', S.light === 'eve' ? 1 : 0); go(cur, 'top', fly && fly.from !== S.view ? clamp((cam.position.y - 2.7) / 2.2, 0, 1) : S.view === 'top' ? 1 : 0); go(cur, 'kb', b.B || .55); go(cur, 'kl', b.L > .2 ? b.L : .8); for (const id in LMP) { const o = LMP[id]; go(o, 'm', lampOn(id) ? 1 : 0); glowOf(id, o.to); go(o.c, 'x', o.to.x); go(o.c, 'y', o.to.y); go(o.c, 'z', o.to.z); }
  // баланс белого: глаз привыкает к свету комнаты, белое должно читаться белым, графит графитом
  const wb = S.view === 'top' ? WB.top : WBR[S.room] && S.light === 'day' ? WBR[S.room] : WB[S.light]; go(cur.wb, 'x', wb[0]); go(cur.wb, 'y', wb[1]); go(cur.wb, 'z', wb[2]);
  for (const r of roomKeys) {
    const u = RU[r], z = ZL[zone(r)], own = r === 'out' ? 'liv' : r, any = [0, 0];
    for (const [q, t, arr, n] of [[0, 'B', u.uGB.value, 4], [1, 'L', u.uGL.value, 3]]) { const av = u.uAv.value[q].set(0, 0, 0), gone = []; let k = 0, live = 0; mid.set(0, 0, 0); for (let g = 0; g < n; g++) { const id = z[t][g], o = id && LMP[id]; if (!o) { arr[g].set(0, 0, 0); continue; } if (q && LFIX[id] && RL?.led(LFIX[id])) { gone.push(g); continue; } arr[g].copy(o.c).multiplyScalar(o.m).addScaledVector(DIM, (1 - o.m) * (q ? .06 : 1 / Math.max(cur.kb, .1))); any[q] = Math.max(any[q], o.m, .02); mid.add(arr[g]); live++; if (LAMPS[id][0] === own && LAMPS[id][3] !== 'tv') { av.add(arr[g]); k++; } } for (const g of gone) arr[g].copy(mid).multiplyScalar(1 / Math.max(live, 1)); if (k) av.multiplyScalar(1 / k); if (!G.uFr.value) any[q] = Math.max(av.x, av.y, av.z); }
    const o = r === 'out' ? .5 : 1; u.uLA.value.copy(cur.A).multiplyScalar(LM.A * mix(1, .62, cur.top)); u.uLS.value.copy(cur.Sn).multiplyScalar(LM.S * mix(1, .62, cur.top)); u.uLB.value.set(1, 1.08, 1.20).multiplyScalar(any[0] < 1e-3 ? 0 : LM.B * cur.kb * o * (BR[r] || 1)); u.uLL.value.set(1.07, 1.12, 1.17).multiplyScalar(any[1] < 1e-3 ? 0 : LM.L * cur.kl * o);
    if (r === 'bed' && TH) { const c = TH.curtain(); if (c) { u.uLA.value.multiplyScalar(1 - .72 * c); u.uLS.value.multiplyScalar(Math.max(0, 1 - 1.6 * c)); } }
    u.uLC.value.set(1, 1 - .14 * cur.eve - .06 * cur.night, 1 - .30 * cur.eve + .05 * cur.night).multiplyScalar(LM.C * cur.C * cur.top);
    const day = clamp(cur.A.y * 1.6, 0, 1), [p, q] = LD[r]; u.uLd.value.set(mix(q[0], p[0], day), mix(q[1], p[1], day), mix(q[2], p[2], day)); if (cur.top > .01) u.uLd.value.lerp(tmp.set(-.35, .85, .4), cur.top * .6);
  }
  for (const m of emis) { const d = m.userData, o = LMP[d.lamp]; m.uniforms.uHot.value = (d.k === 'bulb' ? cur.kb : cur.kl) * (o ? o.m : 1); if (o) m.uniforms.uEm.value.copy(d.e).multiply(o.c); }
  G.uGlK.value = mix(mix(.24, .40, cur.eve), 1, cur.night);
  sky.uniforms.uNight.value = cur.night; sky.uniforms.uEve.value = cur.eve; sky.uniforms.uStudio.value = cur.top; sky.uniforms.uHot.value = mix(mix(1.55, .75, cur.eve), .30, cur.night) * mix(1, .62, cur.top);
  const sa = sky.uniforms.uStA.value, sb = sky.uniforms.uStB.value; sa.set(1.02, .90, .75).multiplyScalar(mix(mix(1, .10, cur.eve), .085, cur.night)); sb.set(1.50, 1.38, 1.20).multiplyScalar(mix(mix(1, .10, cur.eve), .085, cur.night));
  return moving;
}

// ───── Материалы ─────
// шероховатость, металл, F0, ворс, сила рельефа
const MP = { floorWood: [.56, 0, .85, .02, 1], walnut: [.62, 0, .75, .05, 1], slab: [.52, 0, .9, .03, 1], slabM: [.6, 0, .8, .04, 1], slate: [.60, 0, .8, .02, 1], deck: [.66, 0, .8, .03, 1], plaster: [.88, 0, .6, 0, .8], ceiling: [.95, 0, .4, 0, 0], concrete: [.8, 0, .8, 0, 1], stucco: [.86, 0, .6, 0, 1.1], brick: [.88, 0, .6, 0, 1], marble: [.14, 0, 1.15, 0, 0], graphite: [.68, 0, .75, .12, 1], fridge: [.56, 0, 1, .06, 0], black: [.62, 0, .85, .08, 0], metal: [.36, 1, 1, 0, .3], ceramic: [.56, 0, .9, .06, 1], ceramicW: [.58, 0, .85, .05, 1], boucle: [.96, 0, .35, .75, .75], fabric: [.93, 0, .4, .55, .7], linen: [.92, 0, .4, .35, .7], knit: [.95, 0, .35, .65, .8], drapeF: [.93, 0, .4, .45, .8], rug: [.97, 0, .3, .55, .6], leather: [.56, 0, .9, .12, 1], weave: [.88, 0, .7, .10, 1], bough: [.84, 0, .9, 0, 1], reed: [.76, 0, .8, .08, 1], leaf: [.52, 0, .9, 0, 0], bark: [.8, 0, .6, 0, 0], amber: [.10, 0, 1.3, 0, 0], paper: [.9, 0, .5, 0, 0], wicker: [.62, 0, .9, .1, 1], white: [.56, 0, .8, .03, 0], lemon: [.40, 0, 1, .1, 0], doorW: [.64, 0, .75, .05, 0], dry: [.9, 0, .4, .4, 0], coffee: [.12, 0, 1, 0, 0], sink: [.55, 0, .9, .05, 0], hob: [.07, 0, 1.2, 0, 0], cone: [.7, 0, .7, 0, 0], soil: [.95, 0, .3, 0, 0], steelIn: [.24, 1, 1, 0, 0], knitB: [.9, 0, .5, .3, 0], ovenG: [.06, 0, 1.2, 0, 0], screenOff: [.09, 0, 1.1, 0, 0], tomato: [.22, 0, 1, 0, 0], cheese: [.55, 0, .8, 0, 0], ovenIn: [.42, 0, 1, 0, 0], art0: [.85, 0, .6, 0, 0], art1: [.85, 0, .6, 0, 0], art2: [.85, 0, .6, 0, 0], mag: [.45, 0, .9, 0, 0], whisky: [.08, 0, 1.3, 0, 0], mark: [.4, 0, 1, 0, 0], leafE: [.60, 0, .8, .25, 0], leafD: [.95, 0, .3, .5, 0], label: [.86, 0, .6, 0, 0] };
const TEXOF = { slabM: 'walnut', fridge: 'metalD', doorW: null }, GRADE = { slabM: [2.3, 2.6, 2.4] };
const EMI = { led: [1, .76, .50, 5.2], halo: [1, .84, .66, 4.4], bulb: [1, .84, .66, 13], bulbI: [1, .90, .78, 7] };
const emis = [], mats = new Map(), progs = {};
let TX;
// ───── Обои ─────
// гостиная и кухня — одно пространство, поэтому и обои на них общие
const WZ = { liv: 'liv', kit: 'liv', bed: 'bed', hall: 'hall', log: 'log' }, WALLS = ['weave', 'bough', 'reed', 'plaster'], LOGW = ['stucco', 'brick', 'deck', 'concrete'], WNAME = { weave: 'Плетение', bough: 'Ветви', reed: 'Полоса', plaster: 'Краска', stucco: 'Штукатурка', brick: 'Кирпич', deck: 'Дерево', concrete: 'Бетон' };
const wallsOf = (z) => (z === 'log' ? LOGW : WALLS), outside = (m) => m.room === 'log' || m.room === 'out', isWall = (m) => m.mat === 'plaster' || m.lw; // lw: торцы лоджии, у них своя отделка
const skinOf = (m) => (m.own && S.mod?.skin[m.own]) || m.mat, wallMat = (room) => (WZ[room] ? S.wall[WZ[room]] : 'plaster');
function setWall(kind, room) {
  const z = (room ? [WZ[room]] : ['liv', 'bed', 'hall']).filter((k) => k && wallsOf(k).includes(kind)); if (!z.length) return;
  for (const k of z) S.wall[k] = kind; for (const M of meshes) if (isWall(M.userData) && z.includes(WZ[M.userData.room])) M.material = material(M.userData);
  relight(); TH.save(); ui.sync(); ui.toast('Стены: ' + WNAME[kind].toLowerCase());
}
// образцы для кнопок: настоящий кусок материала, снятый с той же карты
function wallChips() {
  const w = 132, h = 88, t = new THREE.WebGLRenderTarget(w, h, { depthBuffer: false }), px = new Uint8Array(w * h * 4), out = {}, sc = new THREE.Scene(), cm = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  for (const id of [...WALLS, ...LOGW]) {
    const T = TX[id], s = { weave: .11, bough: .46, reed: .15, plaster: .5, stucco: .8, brick: .42, deck: .5, concrete: 1.2 }[id], m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.QV, fragmentShader: 'precision highp float;in vec2 u;out vec4 O;uniform sampler2D a,n;uniform vec2 k;void main(){vec4 q=texture(n,u*k+.21);vec2 e=q.xy*2.-1.;O=vec4(texture(a,u*k+.21).rgb*q.z*(1.+.55*dot(e,vec2(-.6,.6))),1.);}', uniforms: { a: { value: T.map }, n: { value: T.nor }, k: { value: new THREE.Vector2(s / T.size[0], s * h / w / T.size[1]) } }, depthTest: false });
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.clear(); sc.add(q); renderer.setRenderTarget(t); renderer.render(sc, cm); renderer.readRenderTargetPixels(t, 0, 0, w, h, px); renderer.setRenderTarget(null);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), I = g.createImageData(w, h); for (let y = 0; y < h; y++) I.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); g.putImageData(I, 0, 0); out[id] = c.toDataURL('image/png'); m.dispose(); q.geometry.dispose();
  }
  t.dispose(); return out;
}
function material(m0) {
  const m = m0.lw || m0.mat === 'plaster' && outside(m0) ? { ...m0, mat: m0.lw && m0.room === 'log' ? S.wall.log : 'stucco' } : m0.mat === 'plaster' && WZ[m0.room] ? { ...m0, mat: wallMat(m0.room) } : m0.own && S.mod?.skin[m0.own] ? { ...m0, mat: S.mod.skin[m0.own] } : m0, L2 = m.lm === 2, X = L2 ? G2 : G;
  const key = [m.mat, L2 ? (G2.on ? 2 : 3) : m.lm, m.room, m.clip, EMI[m.mat] ? m.lamp || '' : ''].join('|'); let M = mats.get(key); if (M) return M;
  const P = MP[m.mat] || [.6, 0, 1, 0, 0], r = RU[m.room] || RU.out, tn = m.mat in TEXOF ? TEXOF[m.mat] : m.mat, t = tn && TX[tn], def = { LB: low ? '0.' : '1.' };
  const u = { ...pick(r), uTime: G.uTime, uRefl: G.uRefl, uGrow: G.uGrow, uCut: CUT[m.clip] || CUT.in, tA: X.tA, tB: X.tB, tL: X.tL, tC: X.tC, tS: X.tS, tIt: G.tIt, uMod: G.uMod, tFB: G.tFB, tFL: G.tFL, uFr: X.uFr, uMean: { value: 1 }, uEp: G.uEp, uLk: G.uLk, uCr: G.uCr, uSk: G.uSk, uCol: { value: new V3(...(ALB[m.mat] || [.5, .5, .5])) }, uRough: { value: P[0] }, uMetal: { value: P[1] }, uSpec: { value: P[2] }, uSheen: { value: P[3] }, uNor: { value: P[4] }, uEm: { value: new V3() }, uHot: { value: 1 }, uGrade: { value: new V3(...(GRADE[m.mat] || [1, 1, 1])) } };
  { const a = ALB[m.mat] || [.5, .5, .5], g = u.uGrade.value; u.uMean.value = Math.max(.004, .2126 * a[0] * (t ? g.x : 1) + .7152 * a[1] * (t ? g.y : 1) + .0722 * a[2] * (t ? g.z : 1)); }
  if (P[1] === 1) def.MET = 1; if (Q.has('nolm')) def.NOLM = 1; else if (m.lm && (!L2 || G2.on)) def.LMAP = 1; if (t) { def.TEX = 1; u.tMap = { value: t.map }; u.uSize = { value: new THREE.Vector2(...t.size) }; if (t.nor && P[4] > 0) { def.NOR = 1; u.tNor = { value: t.nor }; } }
  if ((m0.mat === 'graphite' && m.room === 'kit') || (m0.mat === 'walnut' && m.room === 'bath')) def.SEAM = m.room === 'kit' ? 'vec2(.430,.806)' : 'vec2(.6445,.8365)';
  const d = DT[m.mat]; if (d && TX) { const z = TX['det_' + d[0]]; def.DET = 1; u.tDet = { value: z.map }; u.uDet = { value: new THREE.Vector4(d[1] / z.size[0] * (d[4] || 1), d[1] / z.size[1] * (d[5] || 1), d[2], d[3]) }; }
  let fs = SH.FRAG, o = {};
  if (/^leaf/.test(m.mat)) def.LEAF = 1; if (m.mat === 'marble' && m.room === 'bath') def.OCC = 1; /* в мраморе у раковины отражается сама чаша: снимок комнаты сделан из одной точки и её там не видит */ if (m.mat === 'outer') def.OUTER = 1; if (m0.mat === 'plaster' && m.room === 'kit') def.SHAFT = 1;
  if (m.mat === 'glass' || m.mat === 'smoked') { def.GLASS = 1; Object.assign(u, { tGl: G.tGl, uGlM: G.uGlM, uGlP: G.uGlP, uGlOn: G.uGlOn, uGlK: G.uGlK }); u.uCol.value.set(...(m.mat === 'glass' ? [.5, .55, .53] : [.05, .042, .036])); u.uMetal.value = m.mat === 'glass' ? .03 : .50; o = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation }; }
  if (EMI[m.mat]) { const e = EMI[m.mat]; u.uEm.value.set(e[0], e[1], e[2]).multiplyScalar(e[3]); u.uCol.value.set(.35, .33, .30); }
  if (/^disp/.test(m.mat)) { def.TEX = 1; u.tMap = { value: disp[m.mat] }; u.uSize = { value: new THREE.Vector2(1, 1) }; u.uCol.value.setScalar(0); u.uGrade.value.setScalar(0); def.DISP = 1; fs = fs.replace('col+=uEm*uHot;', 'col+=lin(texture(tMap,vU).rgb)*1.6;'); }
  if (m.mat === 'mark') u.uCol.value.set(.34, .33, .31);
  if (m.mat === 'amber' || m.mat === 'whisky') { def.AMB = 1; if (m.mat === 'amber') def.FILL = 1; u.uCol.value.set(...(m.mat === 'amber' ? [1.05, 2.05, 4.3] : [.28, .95, 3.0])); } /* здесь цвет задан поглощением, а не отражением */
  if (m.mat === 'mirror') { def.MIRROR = 1; u.tMir = { value: null }; u.uMirM = { value: new THREE.Matrix4() }; u.uMirOn = { value: 0 }; }
  if (m.mat === 'tv') { fs = SH.TVF; u.uMode = tvU.uMode; u.uPow = tvU.uPow; u.tClock = tvU.tClock; }
  M = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.VERT, fragmentShader: fs, defines: def, uniforms: u, side: /leaf|glass|smoked|art|mag|mirror|tv|disp|mark/.test(m.mat) ? THREE.DoubleSide : THREE.FrontSide, ...o });
  if (EMI[m.mat]) { M.userData = { k: m.mat, r: m.room, lamp: m.lamp, e: u.uEm.value.clone() }; emis.push(M); }
  mats.set(key, M); return M;
}
const pick = ({ uLA, uLS, uLB, uLL, uLC, uLd, uB0, uB1, uPP, tEnv, uGB, uGL, uAv }) => ({ uLA, uLS, uLB, uLL, uLC, uLd, uB0, uB1, uPP, tEnv, uGB, uGL, uAv });

// ───── Экраны техники и часы на телевизоре рисуются холстом ─────
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); f(x, w, h); const t = new THREE.CanvasTexture(c); t.flipY = true; t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t; };
const disp = {}, tvU = { uMode: { value: 0 }, uPow: { value: 1 }, tClock: { value: null } }; let clockMin = -1, clockTex;
const hm = () => new Date().toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' });
function displays() {
  const mono = '"JetBrains Mono Variable",monospace', sans = '"Onest Variable",sans-serif', txt = (x, s, X, Y, f, c, al = 'left') => { x.font = f; x.fillStyle = c; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(s, X, Y); };
  disp.dispW = cv(320, 110, (x, w, h) => { x.fillStyle = '#050505'; x.fillRect(0, 0, w, h); txt(x, '0:48', 22, 44, `500 50px ${mono}`, '#f3e2c8'); txt(x, 'Хлопок 40°', 24, 88, `400 19px ${sans}`, '#a5937b'); x.strokeStyle = '#c9824f'; x.lineWidth = 6; x.beginPath(); x.arc(262, 55, 32, -1.57, 2.6); x.stroke(); x.strokeStyle = '#2b2520'; x.beginPath(); x.arc(262, 55, 32, 2.6, 4.7); x.stroke(); });
  disp.dispO = cv(260, 90, (x, w, h) => { x.fillStyle = '#050505'; x.fillRect(0, 0, w, h); txt(x, '180°', w / 2, h / 2 + 3, `500 46px ${mono}`, '#f0b27a', 'center'); });
  disp.dispC = cv(200, 80, (x, w, h) => { x.fillStyle = '#050505'; x.fillRect(0, 0, w, h); txt(x, '93°', w / 2, h / 2 + 2, `500 42px ${mono}`, '#f3e2c8', 'center'); });
  disp.dispI = cv(300, 200, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#26221e'); g.addColorStop(1, '#0d0c0b'); x.fillStyle = g; x.fillRect(0, 0, w, h); txt(x, 'Входная дверь', 20, 34, `500 21px ${sans}`, '#f1eadf'); txt(x, 'закрыта', 20, 62, `400 18px ${sans}`, '#a5937b'); x.fillStyle = '#c9824f'; x.beginPath(); x.roundRect(20, 130, 122, 46, 12); x.fill(); txt(x, 'Открыть', 81, 154, `500 19px ${sans}`, '#1a1512', 'center'); x.strokeStyle = '#5a5047'; x.lineWidth = 2; x.beginPath(); x.roundRect(158, 130, 122, 46, 12); x.stroke(); txt(x, 'Ответить', 219, 154, `500 19px ${sans}`, '#f1eadf', 'center'); });
  clock();
}
function clock() {
  const t = hm(); if (t === clockMin) return; clockMin = t; const sans = '"Onest Variable",sans-serif', d = new Date();
  const n = cv(1280, 724, (x, w, h) => { const g = x.createRadialGradient(w * .78, h * .15, 40, w * .5, h * .5, w * .8); g.addColorStop(0, '#6b4428'); g.addColorStop(.45, '#2f211a'); g.addColorStop(1, '#100d0b'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.textBaseline = 'alphabetic'; x.fillStyle = '#f4eadb'; x.font = `300 250px ${sans}`; x.letterSpacing = '-10px'; x.fillText(t, 84, 420); x.letterSpacing = '0px'; x.font = `400 44px ${sans}`; x.fillStyle = '#d3b494'; const s = d.toLocaleDateString('ru', { weekday: 'long', day: 'numeric', month: 'long' }); x.fillText(s[0].toUpperCase() + s.slice(1), 98, 506); });
  if (clockTex) clockTex.dispose(); clockTex = n; tvU.tClock.value = n;
}

// ───── Небо, пол под макетом ─────
const sky = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.SKYV, fragmentShader: SH.SKYF, side: THREE.BackSide, depthWrite: false, uniforms: { uNight: { value: 0 }, uEve: { value: 0 }, uStudio: { value: 1 }, uHot: { value: 1 }, uTime: G.uTime, uStA: { value: new V3() }, uStB: { value: new V3() } } });
const skyM = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), sky); skyM.frustumCulled = false; skyM.renderOrder = 5; scene.add(skyM);
const under = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2).translate(3.485, -.07, 3.27), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 p;void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: `precision highp float;in vec3 p;out vec4 O;uniform float k;uniform vec3 c;float bx(vec4 r){vec2 q=abs(p.xz-.5*(r.xy+r.zw))-.5*(r.zw-r.xy);return length(max(q,0.))+min(max(q.x,q.y),0.);}void main(){float d=min(min(bx(vec4(.40,.25,6.78,3.18)),bx(vec4(5.48,3.10,6.78,3.96))),min(min(bx(vec4(1.05,3.10,5.52,6.28)),bx(vec4(5.40,3.90,6.37,6.28))),bx(vec4(.02,3.56,1.15,6.46))));vec2 q2=abs(p.xz-vec2(4.25,2.75))-vec2(3.2,3.0);float d2=length(max(q2,0.))+min(max(q2.x,q2.y),0.);float s=.50*exp(-max(d+.02,0.)*9.)+.34*smoothstep(1.7,-.5,d2);O=vec4(vec3(.05,.036,.026)*s*0.,clamp(s,0.,.9)*k);}`, uniforms: { k: { value: 1 }, c: { value: new V3() } }, transparent: true, depthWrite: false })); under.renderOrder = 6; scene.add(under);
const ringM = new THREE.Mesh(new THREE.RingGeometry(.105, .125, 48).rotateX(-Math.PI / 2), new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: 'precision highp float;in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'precision highp float;out vec4 O;uniform float a;void main(){O=vec4(vec3(1.,.93,.82)*a,a);}', uniforms: { a: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor })); ringM.renderOrder = 9; ringM.visible = false; scene.add(ringM);

// ───── Загрузка ─────
const get = async (n, onp, h) => { const E = window.__A && window.__A[n]; if (E) { const b = atob(E.d || E), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); let bl = new Blob([a]); if (E.z) bl = await new Response(bl.stream().pipeThrough(new DecompressionStream('gzip'))).blob(); return bl; } const r = await fetch(n + (h || window.__V ? '?' + (h || window.__H?.[n] || window.__V) : '')); if (!r.ok) throw new Error(n + ' ' + r.status); if (!onp || !r.body) return r.blob(); const L = +r.headers.get('content-length') || 0, rd = r.body.getReader(), c = []; let g = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; c.push(value); g += value.length; onp(L ? Math.min(1, g / L) : .5); } return new Blob(c); };
const doors = {}, groups = {}, meshes = [], UZ = 'DecompressionStream' in window; let D;
// разворот журнала на столике: слева гуашь, справа набранная статья
function magazine() {
  const t = cv(2048, 1382, (x, w, h) => {
    x.fillStyle = '#e8dfcf'; x.fillRect(0, 0, w, h); const f = (g, z) => `${g} ${z}px "Onest Variable",sans-serif`, ink = '#2b221b';
    x.save(); x.beginPath(); x.rect(96, 104, 832, 1080); x.clip(); x.fillStyle = '#d9cbb2'; x.fillRect(96, 104, 832, 1080); let g;
    x.save(); x.translate(512, 640); x.rotate(-.035); const bl = (c, ...P) => { x.fillStyle = c; x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); };
    bl('#2a221c', [-300, -390], [-40, -390], [-46, 20], [-300, 34]); bl('#2a221c', [-16, -390], [300, -390], [300, -170], [96, -150], [90, 12], [-22, 18]); bl('#a4532b', [120, -126], [300, -142], [300, 150], [114, 160]); bl('#2a221c', [-300, 60], [-130, 50], [-122, 390], [-300, 390]); bl('#2a221c', [-104, 48], [90, 40], [92, 184], [300, 174], [300, 390], [-98, 390]); x.restore();
    let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5200; i++) { x.fillStyle = R() < .5 ? 'rgba(255,244,222,.07)' : 'rgba(40,24,12,.06)'; x.fillRect(96 + R() * 832, 104 + R() * 1080, 14 + R() * 70, 1 + R() * 1.6); } x.restore();
    x.fillStyle = '#7a6a59'; x.textBaseline = 'alphabetic'; x.font = f(400, 17); x.fillText('Без названия. Тушь, картон', 96, 1222); x.font = f(500, 17); x.fillText('46', 96, 1312); x.fillText('47', 1932, 1312); x.fillStyle = '#9a5a30'; x.fillText('Материалы', 1120, 122);
    x.fillStyle = ink; x.letterSpacing = '-2.6px'; x.font = f(500, 84); x.fillText('Тёплый графит', 1116, 226); x.letterSpacing = '0px'; x.font = f(400, 27); x.fillStyle = '#5d4e40'; x.fillText('Почему тёмная кухня не делает квартиру меньше', 1120, 280); x.fillRect(1120, 324, 832, 1.5);
    const C = [['Тёмный фасад отражает меньше света, чем белый, и глаз хуже видит, где кончается шкаф и начинается стена. Граница пропадает, кухня перестаёт спорить с комнатой.', 'Условий два. Рядом нужна светлая поверхность, которая принимает дневной свет: стена с обоями или диван. И у тёмного цвета должен быть тёплый подтон, иначе графит рядом с дубом выглядит синим.', 'Орех ставят там, где рука касается мебели каждый день: столешница бара, тумба, ручка двери. Масло закрывает поры и оставляет рисунок. Раз в год поверхность протирают тем же маслом, и мелкие царапины уходят.'], ['Лён мнётся, и это нормально. Складка на шторе ловит боковой свет и показывает нить. Гладить её до конца не нужно, хватит повесить ткань влажной.', 'Свет делят на три слоя. Верхний нужен для уборки, средний для еды и чтения, нижний для вечера. Ленты под баром хватает, чтобы пройти за водой и никого не разбудить.', 'Камень с белой прожилкой держит всю композицию: в нём есть и тёмный тон фасадов, и светлый тон стен. Поэтому его кладут один раз, на фартук и столешницу, и больше нигде не повторяют.']];
    x.fillStyle = ink; x.font = f(400, 21); C.forEach((ps, c) => { let y = 372; for (const p of ps) { let l = ''; for (const wd of p.split(' ')) { const q = l ? l + ' ' + wd : wd; if (x.measureText(q).width > 392) { x.fillText(l, 1120 + c * 440, y); y += 31; l = wd; } else l = q; } x.fillText(l, 1120 + c * 440, y); y += 47; } });
    g = x.createLinearGradient(944, 0, 1104, 0); g.addColorStop(0, 'rgba(60,42,26,0)'); g.addColorStop(.5, 'rgba(60,42,26,.34)'); g.addColorStop(1, 'rgba(60,42,26,0)'); x.fillStyle = g; x.fillRect(944, 0, 160, h);
  }); t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; return t;
}
// этикетки: верхняя половина листа — виски, правая нижняя четверть — флаконы, левая нижняя — чистая бумага
function labels() {
  const t = cv(1024, 1024, (x) => {
    x.fillStyle = '#e9dfcd'; x.fillRect(0, 0, 1024, 1024); const ink = '#2b211a', ac = '#8b4c27', f = (w, z) => `${w} ${z}px "Onest Variable",sans-serif`, T = (s, X, Y, w, z, c = ink, sp = 0) => { x.font = f(w, z); x.letterSpacing = sp + 'px'; x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, X + sp / 2, Y); };
    // координаты в десятых миллиметра: 116 × 88 мм и 49 × 58 мм
    x.save(); x.scale(1024 / 1160, 512 / 880); x.strokeStyle = ink; x.lineWidth = 3; x.strokeRect(150, 40, 860, 800); x.lineWidth = 9; x.strokeRect(168, 58, 824, 764); T('ВЫДЕРЖКА В ДУБЕ', 580, 135, 500, 44, ink, 12); T('12', 580, 385, 300, 380, ac, -12); T('лет', 580, 585, 400, 62, ac, 2); x.fillStyle = ink; x.fillRect(400, 660, 360, 3); T('ОДНОСОЛОДОВЫЙ', 580, 710, 500, 40, ink, 10); T('0,7 л     43 %', 580, 770, 400, 34, ink, 3); x.restore();
    x.save(); x.translate(512, 512); x.scale(512 / 490, 512 / 580); T('дуб и мох', 245, 190, 400, 74, ink, -1); x.fillStyle = ac; x.fillRect(205, 262, 80, 4); T('мыло для рук', 245, 330, 400, 36, ink, 1); T('300 мл', 245, 500, 400, 30, ink, 1); x.restore();
  }); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; return t;
}
// Свет посчитан для обоих положений каждой двери. Створка, стена за ней и пол рядом меняют свет по ходу двери:
// нужные плитки подмешиваются прямо в карты, материалы об этом не знают, в покое это не стоит ничего.
const LRT = {}, LRT2 = {}, DL = { K: ['A', 'S', 'B', 'L', 'C'], at: {} };
async function doorLight() {
  if (!LRT.A) return; const r = LRT.A.width, s = r / 256, J = JSON.parse(await (await get('door.json')).text()), w = J.cols * s, h = J.rows * s, all = [...DL.K, 'W'], im = await Promise.all(all.map((k) => get(`door_${k}_${r}.webp`)));
  const P = new Float32Array(J.n * 12), C = new Float32Array(J.n * 16), I = new Uint32Array(J.n * 6); J.t.forEach((t, i) => { for (let v = 0; v < 4; v++) { P.set([v & 1, v >> 1, 0], (i * 4 + v) * 3); C.set([t % J.grid, t / J.grid | 0, i % J.cols, i / J.cols | 0], (i * 4 + v) * 4); } I.set([0, 1, 2, 2, 1, 3].map((v) => v + i * 4), i * 6); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('c', new THREE.BufferAttribute(C, 4)); g.setIndex(new THREE.BufferAttribute(I, 1));
  const M = pass(SH.TILE, { a: tx(), b: tx(), w: tx(), k: { value: new THREE.Vector4() }, m: { value: 0 }, s: { value: s }, dst: v2() }); M.vertexShader = SH.TILEV; const q = new THREE.Mesh(g, M); q.frustumCulled = false; DL.sc = new THREE.Scene().add(q); DL.M = M; DL.r = r; DL.J = J;
  const sm = pass(SH.TSMOOTH, { t: tx(), s: { value: s } }), near = (o) => { o.generateMipmaps = false; o.minFilter = o.magFilter = THREE.NearestFilter; }, sheet = (k) => { const t = new THREE.WebGLRenderTarget(w, h, k === 'S' ? { format: THREE.RedFormat, type: HF, depthBuffer: false } : { type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2', depthBuffer: false }); near(t.texture); return t; };
  for (const [i, k] of all.entries()) {
    const b = await createImageBitmap(im[i], { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(b); t.flipY = false; near(t); t.needsUpdate = true; renderer.initTexture(t); b.close(); if (k === 'W') { M.uniforms.w.value = t; continue; }
    const a = sheet(k), c = sheet(k); sm.uniforms.t.value = t; quad(sm, a); t.dispose(); M.uniforms.m.value = 0; M.uniforms.b.value = LRT[k].texture; M.uniforms.dst.value.set(w, h); renderer.setRenderTarget(c); renderer.render(DL.sc, qc); renderer.setRenderTarget(null); DL.at[k] = { a, c, k: new THREE.Vector4() };
  }
  sm.dispose(); DL.on = true; wake(3);
}
const dK = new THREE.Vector4();
function doorMix(K) { const U = DL.M.uniforms, ac = renderer.autoClear; renderer.autoClear = false; U.m.value = 1; U.dst.value.set(DL.r, DL.r); U.k.value.copy(dK); for (const k of K) { const z = DL.at[k]; U.a.value = z.a.texture; U.b.value = z.c.texture; renderer.setRenderTarget(LRT[k]); renderer.render(DL.sc, qc); z.k.copy(dK); } renderer.setRenderTarget(null); renderer.autoClear = ac; }
function doorStep() {
  if (!DL.on) return false; ['door_hall', 'door_bed', 'door_bath', 'door_bal'].forEach((id, i) => { const d = doors[id]; dK.setComponent(i, d ? clamp((d.cur - d.ang) / ((d.ang ? 0 : d.open) - d.ang), 0, 1) : 0); });
  const use = { A: cur.A.y, S: cur.Sn.y * 2, B: 1, L: .8, C: cur.top * 4 }, W = DL.K.map((k) => { const z = DL.at[k].k; return [Math.max(Math.abs(z.x - dK.x), Math.abs(z.y - dK.y), Math.abs(z.z - dK.z), Math.abs(z.w - dK.w)), k]; }).filter((v) => v[0] > 1e-4).sort((a, b) => b[0] * (.02 + use[b[1]]) - a[0] * (.02 + use[a[1]])); if (!W.length) return false;
  // на телефоне одна карта за кадр: за пять кадров обходятся все, глазу это незаметно
  doorMix(W.slice(0, low ? 1 : 5).map((v) => v[1]));
  if (W.length <= (low ? 1 : 5)) probeDirty = true; return true;
}
async function load(onp) {
  const prog = {}, up = (k, w) => (v) => { prog[k] = v * w; onp(Object.values(prog).reduce((a, b) => a + b, 0)); };
  const size = lite ? 2048 : low ? 3072 : 4096, sfx = window.__LMS || size, base = window.__BASE || '';
  const [jb, bb, info, ...im] = await Promise.all([get(base + 'apt.json'), get(base + (UZ ? 'apt.gz' : 'apt.raw'), up('b', .35)), get(base + 'lm.json'), ...['A', 'B', 'L', 'C', 'S'].map((k) => get(`${base}${k}_${sfx}.webp`, up(k, .09)))]);
  D = JSON.parse(await jb.text()); const buf = decode(await (UZ ? new Response(bb.stream().pipeThrough(new DecompressionStream('gzip'))) : bb).arrayBuffer(), D, D.size), LI = JSON.parse(await info.text());
  const sm = Q.has('raw') ? null : pass(SH.SMOOTH, { t: tx(), n: v2() });
  for (const [i, k] of ['A', 'B', 'L', 'C', 'S'].entries()) {
    const b = await createImageBitmap(im[i], { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(b), one = k === 'S', n = b.width, mip = (o) => { o.generateMipmaps = !low; o.minFilter = low ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; o.anisotropy = low ? 1 : 4; };
    t.flipY = false; t.format = one ? THREE.RedFormat : THREE.RGBAFormat; if (sm) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; } else mip(t); t.needsUpdate = true; im[i] = null; renderer.initTexture(t); b.close(); let m = t;
    if (sm) { const rt = new THREE.WebGLRenderTarget(n, n, one ? { format: THREE.RedFormat, type: HF, depthBuffer: false } : { type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2', depthBuffer: false }); mip(rt.texture); sm.uniforms.t.value = t; sm.uniforms.n.value.set(n, n); LRT[k] = rt; quad(sm, rt); renderer.setRenderTarget(null); t.dispose(); m = rt.texture; }
    G['t' + k].value = m; LM[k] = LI[k].k; if (one) G.uSk.value.set(LI[k].eps, LI[k].K); else { G.uEp.value.setComponent(i, LI[k].eps); G.uLk.value.setComponent(i, LI[k].K); G.uCr.value[i].set(...LI[k].c); }
  }
  if (sm) sm.dispose();
  await document.fonts.ready.catch(() => 0); await Promise.race([Promise.all([document.fonts.load('500 20px "JetBrains Mono Variable"', '0'), document.fonts.load('400 20px "Onest Variable"', 'Ж0')]), new Promise((r) => setTimeout(r, 2500))]).catch(() => 0);
  displays(); TX = await makeTextures(renderer, lite ? .5 : low ? .75 : 1, up('t', .15));
  TX.label = { map: labels(), size: [1, 1] }; TX.mag = { map: magazine(), size: [1, 1] };
  const TW = (k) => { for (const m of [TX[k].map, TX[k].nor]) if (m) { m.wrapS = m.wrapT = THREE.RepeatWrapping; } }; for (const k in TX) if (TX[k].nor) TW(k);
  // торцы лоджии и откосы окон приписаны к стенам, а не к «отделке»: так их видно в панели цвета
  for (const q of D.pcs) if (q.m === 'concrete') { if (q.it === 'base_log') { q.it = 'wall_log'; q.m = 'accent'; } else if (q.it === 'base_out') { q.it = 'wall_out'; q.m = 'plaster'; } }
  S.mod = null; TH = things({ D, S, G, meshes, doors, ui, me, wallOk: (z, k) => wallsOf(z).includes(k), wall0: { ...S.wall }, wake, vis: () => (visKey = ''), alb: (m, id) => { const k = m === 'accent' ? S.wall.log : m === 'plaster' && /^wall_(liv|bed|hall)$/.test(id) ? S.wall[id.slice(5)] : m === 'plaster' && /^wall_(log|out)$/.test(id) ? 'stucco' : S.mod.skin[id] || m; return (ALB[k] || [.5, .5, .5]).map((v, i) => v * ((GRADE[k] || [1, 1, 1])[i])); }, cut: (c) => (CUT[c] || CUT.in).value, changed: () => { COLS = TH.cols(); buildGrid(); relight(); ui.changes(); relit(); }, settled: (o) => { relight(); ui.objSync(); }, need: () => light2(), reskin: (id) => { for (const M of meshes) if (M.userData.own === id) M.material = material(M.userData); relight(); } });
  for (const h of D.hits) if (h.door) { const d = h.door, g = new THREE.Group(); g.matrixAutoUpdate = false; doors[h.id] = { ...d, g, cur: d.ang, to: d.ang, id: h.id }; scene.add(g); }
  // плита под полом нужна только расчёту света: на экране её не видно, а в макете её торец давал пунктир по краю
  for (const [mi, m] of D.meshes.entries()) { m.i0 = mi; if (m.mat === 'concrete' && m.room === 'out' && m.clip === 'in' && m.g === 's') continue; m.lw = m.mat === 'concrete' && m.clip !== 'in' && outside(m); if (m.lamp === undefined && EMI[m.mat]) m.lamp = '';
    const g = new THREE.BufferGeometry(), at = (A, o, n, it, nm) => new THREE.BufferAttribute(new A(buf, o, n * it), it, nm);
    g.setAttribute('position', at(Uint16Array, m.p, m.vc, 4, true)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int8Array(buf, m.n, m.vc * 4), 4), 3, 0, true)); g.setAttribute('uv', at(Float32Array, m.u, m.vc, 2)); if (m.lm) g.setAttribute('lm', at(Uint16Array, m.l, m.vc, 2, true)); else g.setAttribute('lm', new THREE.BufferAttribute(new Uint8Array(m.vc * 2), 2, true));
    g.setIndex(new THREE.BufferAttribute(m.w === 4 ? new Uint32Array(buf, m.i, m.ic) : new Uint16Array(buf, m.i, m.ic), 1));
    const b = TH.index(m, new Uint16Array(buf, m.p, m.vc * 4), g.index.array); g.boundingBox = b; g.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
    const M = new THREE.Mesh(g, material(m)); M.matrixAutoUpdate = false; M.userData = m; const dg = doors[m.g]; if (M.material.transparent) M.renderOrder = 8; (groups[m.g] ??= []).push(M); meshes.push(M); (dg ? dg.g : scene).add(M);
  }
  for (const d of Object.values(doors)) poseDoor(d);
  TH.start(saved()); if (Object.keys(S.mod.skin).length || JSON.stringify(S.wall) !== '{"liv":"weave","bed":"bough","hall":"reed"}') for (const M of meshes) M.material = material(M.userData); COLS = TH.cols(); FX = effects({ THREE, scene, G, RU, D, TH, low });
}
let COLS = [];
const saved = () => { try { const h = location.hash.match(/v=([\w-]+)/); if (h) return JSON.parse(decodeURIComponent(escape(atob(h[1].replace(/-/g, '+').replace(/_/g, '/'))))); return JSON.parse(localStorage.getItem('kv-mod') || 'null'); } catch { return null; } };
// Второй атлас (нутро шкафов, замены) и доли ламп приезжают, только когда понадобились
const mapTex = async (n, lin) => { const b = await createImageBitmap(await get(n), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = new THREE.Texture(b); t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; renderer.initTexture(t); b.close(); return t; };
let l2 = null, fr2 = null, RL = null;
const light2 = () => (l2 ??= (async () => {
  if (Q.has('nolm')) return; const sm = pass(SH.SMOOTH, { t: tx(), n: v2() }), T2 = {};
  for (const k of ['A', 'S', 'B', 'L', 'C']) { const t = await mapTex(`${k}2_2048.webp`), n = 2048, rt = new THREE.WebGLRenderTarget(n, n, k === 'S' ? { format: THREE.RedFormat, type: HF, depthBuffer: false } : { type: 'UNSIGNED_INT_2_10_10_10_REV', internalFormat: 'RGB10_A2', depthBuffer: false }), o = rt.texture; o.generateMipmaps = !low; o.minFilter = low ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; o.anisotropy = low ? 1 : 4; sm.uniforms.t.value = t; sm.uniforms.n.value.set(n, n); quad(sm, rt); renderer.setRenderTarget(null); t.dispose(); T2[k] = rt; if (low) await new Promise((r) => setTimeout(r, 16)); }
  sm.dispose(); for (const k in T2) { LRT2[k] = T2[k]; G2['t' + k].value = T2[k].texture; } G2.on = true; for (const M of meshes) if (M.userData.lm === 2) M.material = material(M.userData); relit(); relight();
})().catch((e) => { console.warn('второй атлас', e); l2 = null; }));
const relit = () => { if (Q.has('nolm') || Q.has('raw')) return; if (Object.keys(S.mod.alt).length) light2(); fractions(); (RL ??= relighter({ renderer, get, mod: () => S.mod, items: D.items, LRT, LRT2, DL, doorsReady: () => DL.done, doorMix, top: (k) => ({ A: cur.A.y, S: cur.Sn.y * 2, B: BASE[S.light].B, L: BASE[S.light].L, C: S.view === 'top' ? 4 : 0 })[k], done: () => { probeDirty = true; wake(3); }, wake, small: low })).run(); feed(); };
let frT = null; const feed = () => { if (!RL || !frT || RL.fed) return; RL.fed = 1; RL.shares(...frT, (b, l) => { G.tFB.value = b; G.tFL.value = l; relight(); }); };
const mA = new THREE.Matrix4(), mB = new THREE.Matrix4();
function poseDoor(d) { d.g.matrix.makeTranslation(d.x, 0, d.z).multiply(mA.makeRotationY(d.cur - d.ang)).multiply(mB.makeTranslation(-d.x, 0, -d.z)); d.g.matrixWorldNeedsUpdate = true; }

// ───── Отражения: каждая комната снимается в куб со своей точки ─────
const cubes = {}; let probeI = 0, probePass = 0;
const PR = Object.keys(ENVBOX).filter((k) => k !== 'out');
const newCube = () => new THREE.WebGLCubeRenderTarget(low ? 256 : 512, { type: HF, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); let spare;
function initProbes() { spare = newCube(); for (const r of PR) { const t = newCube(), c = new THREE.CubeCamera(.05, 60, t); c.position.set(...ENVBOX[r][2]); c.updateMatrixWorld(true); cubes[r] = { t, c }; RU[r].tEnv.value = t.texture; } RU.out.tEnv.value = cubes.liv.t.texture; }
function setCuts(f) { const s = {}; for (const k in CUT) { s[k] = CUT[k].value; CUT[k].value = f ? f[k] : H + 1; } return s; }
function shootProbe(r) {
  see(r); // набор видимых сеток берём от комнаты снимка, а не от той, где стоит зритель
  const s = setCuts(), gr = G.uGrow.value, vis = groups.ceil.map((m) => m.visible), us = sky.uniforms.uStudio.value, uh = sky.uniforms.uHot.value, hid = meshes.filter((m) => !m.visible), C = roomKeys.map((k) => RU[k].uLC.value.clone()), A0 = roomKeys.map((k) => RU[k].uLA.value.clone()), S0 = roomKeys.map((k) => RU[k].uLS.value.clone());
  hid.forEach((m) => (m.visible = true)); groups.ceil.forEach((m) => (m.visible = true)); G.uGrow.value = H + 1; under.visible = ringM.visible = false; sky.uniforms.uStudio.value = 0; sky.uniforms.uHot.value = mix(mix(1.55, .75, cur.eve), .30, cur.night);
  roomKeys.forEach((k) => { RU[k].uLC.value.setScalar(0); RU[k].uLA.value.copy(cur.A).multiplyScalar(LM.A); RU[k].uLS.value.copy(cur.Sn).multiplyScalar(LM.S); }); for (const m of planes) if (m.mesh) m.mesh.material.uniforms.uMirOn.value = 0; G.uGlOn.value = 0;
  // снимок идёт в запасной куб, потом кубы меняются местами: читать и писать одну текстуру нельзя
  const q = cubes[r]; q.c.renderTarget = spare; q.c.update(renderer, scene); [q.t, spare] = [spare, q.t]; RU[r].tEnv.value = q.t.texture; if (r === 'liv') RU.out.tEnv.value = q.t.texture;
  roomKeys.forEach((k, i) => { RU[k].uLC.value.copy(C[i]); RU[k].uLA.value.copy(A0[i]); RU[k].uLS.value.copy(S0[i]); }); setCuts(s); G.uGrow.value = gr; groups.ceil.forEach((m, i) => (m.visible = vis[i])); hid.forEach((m) => (m.visible = false)); under.visible = S.view === 'top'; sky.uniforms.uStudio.value = us; sky.uniforms.uHot.value = uh;
}
export function allProbes(n = 2) { for (let i = 0; i < n; i++) for (const r of PR) shootProbe(r); probeDirty = false; }

// ───── Зеркала и стёкла: настоящее отражение в плоскости, а не снимок комнаты ─────
// каждый кадр рисуется не больше двух отражений: ближайшее зеркало и самое заметное стекло
const planes = [], mirCam = new THREE.PerspectiveCamera(), mirRT = new THREE.WebGLRenderTarget(8, 8, { type: HF, samples: 4 }), glRT = new THREE.WebGLRenderTarget(8, 8, { type: HF, samples: 4 }); let glassOn = !lite, crop = !Q.has('nocrop');
function initMirrors() {
  for (const [g, c, n] of [['mirrorB', .303, 1], ['mirrorH', 3.275, -1]]) for (const mesh of groups[g] || []) { const p = mesh.geometry.attributes.position, b = [9, 9, -9, -9]; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 8.4 - .5, y = p.getY(i) * 8.4 - .5; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); } planes.push({ mesh, ax: 'z', c, n, b }); }
  // стёкла находятся сами: большие плоские грани в осях квартиры
  const a = new V3(), b = new V3(), c = new V3(), n = new V3();
  // стекло двери в закрытом положении стоит в той же плоскости, что и окно: оно только расширяет границы
  for (const dr of [0, 1]) for (const M of meshes) if (/^(glass|smoked)$/.test(M.userData.mat) && !!doors[M.userData.g] === !!dr && M.userData.room !== 'out') {
    const I = M.geometry.index.array, p = M.geometry.attributes.position, V = (o, i) => o.fromBufferAttribute(p, i).multiplyScalar(8.4).subScalar(.5);
    for (let t = 0; t < I.length; t += 3) {
      V(a, I[t]); V(b, I[t + 1]); V(c, I[t + 2]); n.crossVectors(b.clone().sub(a), c.clone().sub(a)); const S2 = n.length() / 2; if (S2 < .06) continue; n.normalize(); const ax = Math.abs(n.x) > .99 ? 'x' : Math.abs(n.z) > .99 ? 'z' : 0; if (!ax) continue; const o = ax === 'x' ? 'z' : 'x', B = [Math.min(a[o], b[o], c[o]), Math.min(a.y, b.y, c.y), Math.max(a[o], b[o], c[o]), Math.max(a.y, b.y, c.y)];
      const q = planes.find((k) => k.glass && k.ax === ax && Math.abs(k.c - a[ax]) < .03 && Math.min(k.b[2], B[2]) > Math.max(k.b[0], B[0]) - (dr ? .4 : .12)); if (q && !dr && Math.abs(q.c - a[ax]) < .012) { q.lo = Math.min(q.lo, a[ax]); q.hi = Math.max(q.hi, a[ax]); } if (q) q.b = [Math.min(q.b[0], B[0]), Math.min(q.b[1], B[1]), Math.max(q.b[2], B[2]), Math.max(q.b[3], B[3])]; else if (!dr) planes.push({ glass: 1, ax, c: a[ax], lo: a[ax], hi: a[ax], b: B });
    }
  }
}
const fr = new THREE.Frustum(), pm = new THREE.Matrix4(), bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), planeBox = new THREE.Box3();
// Что видно из комнаты при таких закрытых дверях, посчитано заранее (tools/vis.mjs). Остальное видеокарте не отдаём.
let visKey = '', visOn = !Q.has('novis');
function see(...rooms) {
  const V = visOn && D.vis, all = !V || rooms.some((r) => !V.cells[r]); let st = 0; if (!all) V.doors.forEach((id, i) => { const d = doors[id]; if (d && d.cur === 0 && d.to === 0) st |= 1 << i; });
  const key = all ? '*' : rooms.join() + st; if (key === visKey) return; visKey = key;
  for (const m of meshes) { const o = m.userData.i0 * 2; m.layers.mask = !m.userData.gone && (all || rooms.some((r) => (parseInt(V.cells[r].substr(o, 2), 16) >> st) & 1)) ? 1 : 0; }
}
const camRoom = () => (S.view === 'walk' && !fly || S.free ? roomAt(cam.position.x, cam.position.z) : 'out');
// прямоугольник плоскости на буфере отражения, доли 0…1; null — не видно ни пикселя
function rectOn(m, M, w, h) {
  const z = m.ax === 'z', [u0, y0, u1, y1] = m.b, g = .04; let p = [[u0 - g, y0 - g], [u1 + g, y0 - g], [u1 + g, y1 + g], [u0 - g, y1 + g]].map(([u, y]) => (z ? new THREE.Vector4(u, y, m.c, 1) : new THREE.Vector4(m.c, y, u, 1)).applyMatrix4(M));
  const out = []; for (let i = 0; i < 4; i++) { const a = p[i], b = p[(i + 1) % 4], e = .02; if (a.w > e) out.push(a); if ((a.w > e) !== (b.w > e)) out.push(a.clone().lerp(b, (e - a.w) / (b.w - a.w))); } if (out.length < 3) return null;
  const X = out.map((v) => v.x / v.w * w), Y = out.map((v) => v.y / v.w * h), x0 = clamp(Math.floor(Math.min(...X)) - 2, 0, w), x1 = clamp(Math.ceil(Math.max(...X)) + 2, 0, w), v0 = clamp(Math.floor(Math.min(...Y)) - 2, 0, h), v1 = clamp(Math.ceil(Math.max(...Y)) + 2, 0, h);
  return x1 - x0 < 2 || v1 - v0 < 2 ? null : [x0, v0, x1 - x0, v1 - v0];
}
function reflect(m, n, rt, M4) {
  const z = m.ax === 'z', R = z ? new THREE.Matrix4().set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, -1, 2 * m.c, 0, 0, 0, 1) : new THREE.Matrix4().set(-1, 0, 0, 2 * m.c, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
  mirCam.projectionMatrix.copy(cam.projectionMatrix); mirCam.matrixAutoUpdate = mirCam.matrixWorldAutoUpdate = false;
  // отражённая камера: зеркалим мир по плоскости и возвращаем ориентацию по x
  const w = new THREE.Matrix4().multiplyMatrices(R, cam.matrixWorld).multiply(new THREE.Matrix4().makeScale(-1, 1, 1)); mirCam.matrixWorld.copy(w); mirCam.matrixWorldInverse.copy(w).invert(); mirCam.position.setFromMatrixPosition(w); mirCam.matrix.copy(w);
  const P = mirCam.projectionMatrix, pl = new THREE.Plane(z ? new V3(0, 0, n) : new V3(n, 0, 0), -n * (m.c + n * (m.glass ? .0005 : .004))).applyMatrix4(mirCam.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), q = new THREE.Vector4((Math.sign(cp.x) + P.elements[8]) / P.elements[0], (Math.sign(cp.y) + P.elements[9]) / P.elements[5], -1, (1 + P.elements[10]) / P.elements[14]); cp.multiplyScalar(2 / cp.dot(q));
  M4.copy(bias).multiply(P).multiply(mirCam.matrixWorldInverse);
  P.elements[2] = cp.x; P.elements[6] = cp.y; P.elements[10] = cp.z + 1; P.elements[14] = cp.w;
  // рисуем только ту часть буфера, где стоит зеркало или стекло: точки те же самые, работы в разы меньше
  const r = crop ? rectOn(m, M4, rt.width, rt.height) : [0, 0, rt.width, rt.height]; if (!r) return false; rt.viewport.set(...r);
  const sx = rt.width / r[2], sy = rt.height / r[3], ox = sx - 2 * r[0] / rt.width * sx - 1, oy = sy - 2 * r[1] / rt.height * sy - 1; for (let i = 0; i < 16; i += 4) { P.elements[i] = P.elements[i] * sx + P.elements[i + 3] * ox; P.elements[i + 1] = P.elements[i + 1] * sy + P.elements[i + 3] * oy; }
  mirCam.projectionMatrixInverse.copy(P).invert();
  { const u = (m.b[0] + m.b[2]) / 2, c = m.c + n * .05; see(camRoom(), z ? roomAt(u, c) : roomAt(c, u)); } ringM.visible = false; renderer.setRenderTarget(rt); renderer.render(scene, mirCam); renderer.setRenderTarget(null); return true;
}
function drawMirror() {
  for (const m of planes) if (m.mesh) m.mesh.material.uniforms.uMirOn.value = 0; G.uGlOn.value = 0; if (S.view === 'top' || fly) return;
  fr.setFromProjectionMatrix(pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let mi = null, gl = null;
  for (const m of planes) {
    if (m.glass && !glassOn || m.mesh === groups.mirrorH?.[0] && TH.mvOf.mv_hallw.cur) continue; const z = m.ax === 'z', e = cam.position[m.ax] - m.c, n = m.n || Math.sign(e) || 1, d = e * n; if (d < .03 || d > 5) continue; if (m.glass) m.c = n > 0 ? m.hi : m.lo; /* отражает ближняя к глазу грань */ const [u0, y0, u1, y1] = m.b;
    z ? (planeBox.min.set(u0, y0, m.c - .02), planeBox.max.set(u1, y1, m.c + .02)) : (planeBox.min.set(m.c - .02, y0, u0), planeBox.max.set(m.c + .02, y1, u1)); if (!fr.intersectsBox(planeBox)) continue;
    const see = (u) => (z ? clearTo(u, m.c + n * .06) : clearTo(m.c + n * .06, u)); if (!see((u0 + u1) / 2) && !see(u0 + .05) && !see(u1 - .05)) continue;
    const cu = cam.position[z ? 'x' : 'z'], du = clamp(cu, u0, u1) - cu, k = (u1 - u0) * (y1 - y0) / (d * d + du * du + .3) * (.35 + .65 * d / Math.hypot(d, du)); if (m.glass) { if (!gl || k > gl.k) gl = { m, n, k }; } else if (!mi || d < mi.d) mi = { m, n, d };
  }
  const gM = gl && new THREE.Matrix4();
  if (gl && !reflect(gl.m, gl.n, glRT, gM)) gl = null;
  if (mi) { const U = mi.m.mesh.material.uniforms; mi.m.mesh.visible = false; const ok = reflect(mi.m, mi.n, mirRT, U.uMirM.value); mi.m.mesh.visible = true; if (ok) { U.tMir.value = mirRT.texture; U.uMirOn.value = 1; } }
  if (gl) { G.uGlM.value.copy(gM); G.tGl.value = glRT.texture; G.uGlP.value.set(gl.m.ax === 'x' ? 1 : 0, 0, gl.m.ax === 'z' ? 1 : 0, gl.m.c); G.uGlOn.value = 1; }
}

// ───── Постобработка ─────
const qs = new THREE.Scene(), qc = new THREE.Camera(), qm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); qm.frustumCulled = false; qs.add(qm);
const pass = (fs, u) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: SH.QV, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false }), v2 = () => ({ value: new THREE.Vector2() }), tx = () => ({ value: null });
const pDown = pass(SH.DOWN, { t: tx(), px: v2(), first: { value: 0 } }), pUp = pass(SH.UP, { t: tx(), b: tx(), px: v2(), k: { value: .55 } }), pExp = pass(SH.EXPO, { t: tx(), p: tx(), k: { value: .1 }, reset: { value: 1 } });
const pFin = pass(SH.FINAL, { t: tx(), b: tx(), e: tx(), px: v2(), uKey: { value: .30 }, uAd: { value: .62 }, uLo: { value: .008 }, uHi: { value: 3 }, uBloom: { value: .07 }, uVig: { value: .22 }, uTime: G.uTime, uFade: { value: 1 }, uSat: { value: 1.10 }, uPk: { value: 0 }, uTint: { value: new V3(1, 1, 1) } }); export const FIN = pFin.uniforms, XK = { k: .30, ad: .62, top: 1.5, adTop: .12 };
const quad = (m, t) => { qm.material = m; renderer.setRenderTarget(t); renderer.render(qs, qc); };
let rtM, chain = [], ups = []; const ex = [0, 1].map(() => new THREE.WebGLRenderTarget(1, 1, { type: HF, depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })); let exI = 0, exReset = true;
const DPR = +Q.get('dpr') || devicePixelRatio || 1, PRX = Math.min(DPR, low ? (lite ? 1.75 : 2.5) : 2), PRN = Math.min(1, DPR); let pr = Math.min(DPR, lite ? 1.5 : 2), W = 1, HH = 1;
function resize() {
  W = innerWidth; HH = innerHeight; renderer.setPixelRatio(pr); renderer.setSize(W, HH, false); const w = Math.max(2, Math.floor(W * pr)), h = Math.max(2, Math.floor(HH * pr));
  [rtM, ...chain, ...ups].forEach((t) => t && t.dispose()); rtM = new THREE.WebGLRenderTarget(w, h, { type: HF, samples: 4, depthBuffer: true, stencilBuffer: false }); chain = []; ups = []; let a = w, b = h; for (let i = 0; i < 6; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); chain.push(new THREE.WebGLRenderTarget(a, b, { type: HF, depthBuffer: false })); if (i < 5) ups.push(new THREE.WebGLRenderTarget(a, b, { type: HF, depthBuffer: false })); }
  mirRT.setSize(Math.max(2, w * (low ? .85 : 1) | 0), Math.max(2, h * (low ? .85 : 1) | 0)); glRT.setSize(Math.max(2, w * .6 | 0), Math.max(2, h * .6 | 0)); cam.aspect = W / HH; wake(2);
}
function render(dt) {
  renderer.info.reset(); drawMirror(); ringM.visible = ringA > .01; ringM.material.uniforms.a.value = ringA * .85;
  see(camRoom()); renderer.setRenderTarget(rtM); renderer.render(scene, cam);
  let s = rtM; chain.forEach((c, i) => { pDown.uniforms.t.value = s.texture; pDown.uniforms.px.value.set(1 / s.width, 1 / s.height); pDown.uniforms.first.value = i ? 0 : 1; quad(pDown, c); s = c; });
  for (let i = 4; i >= 0; i--) { pUp.uniforms.t.value = s.texture; pUp.uniforms.b.value = chain[i].texture; pUp.uniforms.px.value.set(1 / s.width, 1 / s.height); quad(pUp, ups[i]); s = ups[i]; }
  pExp.uniforms.t.value = chain[3].texture; pExp.uniforms.p.value = ex[exI].texture; pExp.uniforms.k.value = 1 - Math.exp(-dt * 2.6); pExp.uniforms.reset.value = exReset ? 1 : 0; exI ^= 1; quad(pExp, ex[exI]); exReset = false;
  const f = pFin.uniforms; f.uTint.value.copy(cur.wb); f.uPk.value = .62 * cur.night + .20 * cur.eve; f.uKey.value = XK.k * cur.key * mix(1, XK.top, cur.top); f.uAd.value = mix(XK.ad, XK.adTop, cur.top); f.t.value = rtM.texture; f.b.value = s.texture; f.e.value = ex[exI].texture; f.px.value.set(1 / rtM.width, 1 / rtM.height); quad(pFin, null);
}

// ───── Столкновения и поиск пути ─────
const RAD = .19; let grid, GW, GH; const CS = .08;
const doorBox = (d) => { const a = d.w; return d.ax === 'Z' ? [d.x - .05, d.x + .05, Math.min(d.z, d.z + a), Math.max(d.z, d.z + a)] : [Math.min(d.x, d.x + a), Math.max(d.x, d.x + a), d.z - .05, d.z + .05]; };
const closed = (d) => Math.abs(d.cur) < .9 && Math.abs(d.to) < .9;
function blockers() { return [...COLS, ...Object.values(doors).filter(closed).map(doorBox)]; }
function push(p, bl) { for (let it = 0; it < 4; it++) { let hit = false; for (const c of bl) { const nx = clamp(p.x, c[0], c[1]), nz = clamp(p.z, c[2], c[3]), dx = p.x - nx, dz = p.z - nz, d2 = dx * dx + dz * dz; if (d2 >= RAD * RAD) continue; hit = true; if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (RAD - d) / d; p.x += dx * k; p.z += dz * k; } else { const e = [p.x - c[0], c[1] - p.x, p.z - c[2], c[3] - p.z], i = e.indexOf(Math.min(...e)); if (i === 0) p.x = c[0] - RAD; else if (i === 1) p.x = c[1] + RAD; else if (i === 2) p.z = c[2] - RAD; else p.z = c[3] + RAD; } } if (!hit) break; } return p; }
const free = (x, z, bl, r = RAD) => { for (const c of bl) { const dx = x - clamp(x, c[0], c[1]), dz = z - clamp(z, c[2], c[3]); if (dx * dx + dz * dz < r * r - 1e-6) return false; } return x > 0 && z > 0.2 && x < 6.97 && z < 6.5; };
function buildGrid() { GW = Math.ceil(7 / CS); GH = Math.ceil(6.6 / CS); grid = new Uint8Array(GW * GH); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const x = (i + .5) * CS, z = (j + .5) * CS; grid[j * GW + i] = free(x, z, COLS, RAD - .015) ? (free(x, z, COLS, .30) ? 2 : 1) : 0; }
  // только связанная с прихожей часть
  const q = [cell(5.0, 2.62)], seen = new Uint8Array(GW * GH); seen[q[0]] = 1; while (q.length) { const c = q.pop(); for (const o of [1, -1, GW, -GW]) if (grid[c + o] && !seen[c + o]) { seen[c + o] = 1; q.push(c + o); } } for (let i = 0; i < grid.length; i++) if (!seen[i]) grid[i] = 0; }
const cell = (x, z) => clamp(Math.floor(z / CS), 0, GH - 1) * GW + clamp(Math.floor(x / CS), 0, GW - 1), cx = (c) => (c % GW + .5) * CS, cz = (c) => (Math.floor(c / GW) + .5) * CS;
const near = (x, z) => { let b = -1, bd = 1e9; for (let i = 0; i < grid.length; i++) if (grid[i]) { const d = (cx(i) - x) ** 2 + (cz(i) - z) ** 2; if (d < bd) { bd = d; b = i; } } return b; };
export function path(x0, z0, x1, z1) {
  const s = near(x0, z0), g = near(x1, z1), N = grid.length, f = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), open = [[0, s]], cost = new Float32Array(N).fill(1e9); cost[s] = 0;
  const hh = (c) => Math.hypot(cx(c) - cx(g), cz(c) - cz(g));
  while (open.length) { let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i; const [, c] = open.splice(bi, 1)[0]; if (c === g) break; if (f[c] === -1) continue; f[c] = -1; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = c + dx + dz * GW; if (!grid[n] || f[n] === -1) continue; if (dx && dz && (!grid[c + dx] || !grid[c + dz * GW])) continue; const k = cost[c] + Math.hypot(dx, dz) * CS * (grid[n] === 2 ? 1 : 1.9); if (k < cost[n]) { cost[n] = k; from[n] = c; open.push([k + hh(n), n]); } } }
  const P = []; let c = g; while (c !== -1) { P.push([cx(c), cz(c)]); if (c === s) break; c = from[c]; } P.reverse();
  // спрямление
  const los = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .04); for (let i = 0; i <= n; i++) { const t = i / n; if (!free(mix(a[0], b[0], t), mix(a[1], b[1], t), COLS, RAD + .02)) return false; } return true; };
  const o = [P[0]]; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !los(P[i], P[j])) j--; o.push(P[j]); i = j; } return o;
}
const wallsHi = () => COLS.filter((c) => c[4] > 2.2);
function clearTo(x, z) { const ax = cam.position.x, az = cam.position.z, bl = [...wallsHi(), ...Object.values(doors).filter(closed).map(doorBox)], n = Math.ceil(Math.hypot(x - ax, z - az) / .05); for (let i = 1; i < n; i++) { const t = i / n, px = mix(ax, x, t), pz = mix(az, z, t); for (const c of bl) if (px > c[0] && px < c[1] && pz > c[2] && pz < c[3]) return false; } return true; }

// ───── Камера ─────
const EYE = 1.60, orb = { th: .42, ph: 1.02, d: 13, tx: 3.45, tz: 3.25, vth: 0, vph: 0 }, goal = { ...orb };
export const me = { x: 5.0, z: 2.6, yaw: 0, pitch: 0, vx: 0, vz: 0 }; const mv = { x: 0, z: 0 }, keys = {}; let look = { yaw: 0, pitch: 0 }, route = null, fly = null, ringA = 0;
export const SPOT = { bed: [3.05, 2.55, 1.35, .95, 1.0], bath: [5.35, 1.74, 5.25, .3, 1.32], hall: [4.55, 2.62, 6.5, 2.75, 1.35], liv: [1.6, 3.88, 4.6, 5.3, 1.0], kit: [4.72, 3.75, 5.45, 5.75, 1.2], log: [.46, 3.98, .42, 5.9, .95] };
// на вертикальном экране свои точки: в узкий кадр попадает главное в комнате
const SPOTP = { liv: [1.75, 4.2, 4.3, 5.6, .95], kit: [4.45, 3.6, 5.4, 5.9, 1.1], bed: [3.75, 2.75, 1.9, .8, .95], bath: [4.75, 1.62, 5.7, .4, 1.05], hall: [4.75, 2.95, 6.5, 2.35, 1.2], log: [.46, 3.9, .5, 6.0, 1.0] }, spotOf = (r) => (W / HH < .8 ? SPOTP : SPOT)[r];
// приближение в комнате: щипок или колесо; при ходьбе само возвращается к обычному виду
let zoom = 1, zc = 1; const zoomed = (f) => 2 * Math.atan(Math.tan(f * Math.PI / 360) / zc) * 180 / Math.PI;
const fovWalk = () => { const a = W / HH; return a >= 1 ? 58 : clamp(2 * Math.atan(Math.tan(27 * Math.PI / 180) / a) * 180 / Math.PI, 60, 80); };
const fitD = () => { const a = W / HH, f = Math.tan(34 / 2 * Math.PI / 180); return a >= 1.15 ? 6.0 / f / Math.min(1.35, Math.max(1, a * .8)) * 1.02 : (a < .8 ? 4.72 : 4.25) / (f * a); };
// исходный ракурс макета: на вертикальном экране почти фронтально и сверху, чтобы квартира занимала кадр
const home = () => (W / HH < .8 ? { th: .24, ph: .70, d: fitD(), tx: 3.22, tz: 3.31 } : { th: .42, ph: 1.02, d: fitD(), tx: 3.45, tz: 3.25 });
const topPose = (o, p, q) => { const s = Math.sin(o.ph), t = new V3(o.tx, .55, o.tz), P = new V3(t.x + Math.sin(o.th) * s * o.d, t.y + Math.cos(o.ph) * o.d, t.z + Math.cos(o.th) * s * o.d); p.copy(P); q.setFromRotationMatrix(mA.lookAt(P, t, new V3(0, 1, 0))); };
const walkPose = (p, q) => { p.set(me.x, EYE, me.z); q.setFromEuler(new THREE.Euler(me.pitch, me.yaw, 0, 'YXZ')); };
const aim = (x, z, tx, tz, ty) => ({ yaw: Math.atan2(x - tx, z - tz), pitch: Math.atan2((ty ?? 1.35) - EYE, Math.hypot(tx - x, tz - z)) });
export function setView(v, room) {
  if (v === S.view && !room) return; zoom = zc = 1; stopTour(true); route = null; const p0 = cam.position.clone(), q0 = cam.quaternion.clone(), f0 = cam.fov, from = S.view;
  if (v === 'walk') queueMicrotask(() => lock()); else showCur();
  if (v === 'walk') { const r = room || 'liv', s = spotOf(r); if (from === 'walk') return goRoom(r); me.x = s[0]; me.z = s[1]; Object.assign(me, aim(s[0], s[1], s[2], s[3], s[4])); look = { yaw: me.yaw, pitch: me.pitch }; S.room = r; }
  if (v === 'top') { TH.closeAll(); setTimeout(relit, 60); } ui.obj(null); S.view = v; fly = { t: 0, T: calm ? .01 : 2.3, p0, q0, f0, from }; wake(3); ui.sync();
}
export function goRoom(r) { lock(); if (S.view === 'top') return setView('walk', r); const s = spotOf(r); walkTo(s[0], s[1], { room: r, end: aim(s[0], s[1], s[2], s[3], s[4]) }); }
export function walkTo(x, z, o = {}) { const P = path(me.x, me.z, x, z); if (P.length < 2) { if (o.end) route = { P: [[me.x, me.z]], i: 0, end: o.end, room: o.room }; wake(3); return; } route = { P, i: 1, ...o, v: 0 }; wake(3); }
export function toggleDoor(id, v) { const d = doors[id]; if (!d) return; const open = Math.abs(d.to) > .5; const n = v ?? !open; if (!n) { const b = doorBox(d); if (S.view === 'walk' && me.x > b[0] - .16 && me.x < b[1] + .16 && me.z > b[2] - .16 && me.z < b[3] + .16) { ui.toast('Вы стоите в проёме'); return; } } d.to = n ? d.open : 0; d.auto = false; wake(3); }
export const doorOpen = (id) => Math.abs(doors[id].to) > .5;

// Чёткость держится на максимуме, который телефон тянет. Замер — медиана 40 кадров. Если после снижения чёткости кадр не стал быстрее,
// значит, частоту ограничивает система (режим энергосбережения айфона даёт 30 кадров), и чёткость возвращается.
const tm = []; let trial = null, floorMs = 25, ceilPr = PRX, skip = 0;
let quick = 0; function pace(ms) {
  if (skip > 0) { skip--; return; } tm.push(ms); if (tm.length < 40) return; const m = tm.sort((a, b) => a - b)[20]; tm.length = 0;
  // долгая ровная скорость снимает старый потолок: случайная заминка не должна навсегда снижать чёткость
  quick = m < 18.5 ? quick + 1 : 0; if (quick > 14 && ceilPr < PRX) { ceilPr = Math.min(PRX, ceilPr * 1.16); quick = 0; }
  if (m > 42 && pr <= 1.4 && glassOn && !trial) glassOn = false; const go = (v) => { pr = v; resize(); skip = 6; };
  if (trial) { const t = trial; trial = null; if (t.dir < 0 && m > t.m * .88) { floorMs = Math.max(floorMs, t.m * 1.25); return go(t.pr); } if (t.dir > 0 && m > 21) { ceilPr = t.pr; return go(t.pr); } }
  if (m > floorMs && pr > PRN) { trial = { dir: -1, m, pr }; go(Math.max(PRN, pr * .82)); ceilPr = Math.min(ceilPr, trial.pr); } else if (m < 18.5 && pr < ceilPr - .02) { trial = { dir: 1, m, pr }; go(Math.min(ceilPr, pr * 1.15)); }
}
let last = 0, wakeT = 5; export function wake(s = 1) { wakeT = Math.max(wakeT, s); }
const ui = initUI({ setWall, WZ, WALLS, LOGW, wallsOf, WNAME, S, setView, goRoom, setLight, toggleSwitch, nextTV, setTV, toggleTour, photo, swOn, lampOn, toggleLamp, setGlow, LAMPS, get TH() { return TH; }, ready: (id, fn) => ready(id, fn), toggleLook, lock, get dotted() { return S.look; }, act: (o) => doAct(o), clearOf, relight, share, wall0: { ...S.wall }, rewall: () => { for (const M of meshes) if (isWall(M.userData)) M.material = material(M.userData); relight(); }, ROOMS, SPOT, me, coarse, mapGo: (x, z) => (S.view === 'top' ? 0 : walkTo(x, z)), reset: () => { Object.assign(goal, home()); wake(3); }, wake, doors, joy: mv });
// лампы, которые человек сам включил или погасил, при смене времени суток остаются как есть
export function setLight(l) { S.light = l; fractions(); relight(); ui.sync(); }
export function toggleSwitch(r, k = 'main', v) { const on = v ?? !swOn(r, k); S.sw[r][k] = on; for (const id in LAMPS) if (LAMPS[id][0] === r && (LAMPS[id][3] === 'led') === (k === 'led')) delete S.mod.lamp[id]; fractions(); relight(); ui.sync(); }
export function toggleLamp(id, v) { S.mod.lamp[id] = v ?? !lampOn(id); fractions(); TH.save(); relight(); ui.sync(); }
export function setGlow(id, c) { if (c) S.mod.glow[id] = c; else delete S.mod.glow[id]; fractions(); TH.save(); wake(3); }
const fractions = (early) => {
  if (fr2 || Q.has('nolm') || !S.mod) return; const one = early || Object.keys(S.mod.lamp).length || Object.keys(S.mod.glow).length || S.tv === 3 || Object.values(LFIX).some((id) => S.mod.off[id]); if (!one) return;
  const n = low ? 1024 : 2048; fr2 = Promise.all([mapTex(`fr_B_${n}.webp`), mapTex(`fr_L_${n}.webp`)]).then(([b, l]) => { G.tFB.value = b; G.tFL.value = l; G.uFr.value = 1; frT = [b, l, n]; feed(); relight(); }).catch((e) => { console.warn('доли ламп', e); fr2 = null; });
};
function share() { const o = TH.pack(), u = location.href.split('#')[0] + (Object.keys(o).length ? '#v=' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : ''); if (navigator.share && coarse) navigator.share({ title: 'Квартира 33,9 м²', url: u }).catch(() => 0); else navigator.clipboard?.writeText(u).then(() => ui.toast('Ссылка на ваш вариант скопирована'), () => ui.toast('Не получилось скопировать ссылку')); }
export function setTV(m) { S.tv = m; fractions(); tvU.uMode.value = m; clock(); relight(); ui.sync(); }
export function nextTV() { setTV((S.tv + 1) % 4); ui.toast(['Камин', 'Часы', 'Дюны на закате', 'Телевизор выключен'][S.tv]); }
function photo() { const n = pr; pr = Math.max(low ? 2.5 : 2, n); resize(); placeCam(); render(0); canvas.toBlob(async (b) => { pr = n; resize(); if (!b) return ui.toast('Не получилось сохранить снимок'); const f = new File([b], 'kvartira.jpg', { type: 'image/jpeg' }); if (coarse && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch { /* отмена */ } return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'kvartira.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); ui.toast('Снимок сохранён'); }, 'image/jpeg', .93); }
// прогулка по всем комнатам
let tour = null; const TOUR = ['hall', 'kit', 'liv', 'log', 'bed', 'bath'];
function toggleTour() { if (S.tour) return stopTour(); S.tour = true; ui.sync(); tour = { i: -1, wait: 0 }; if (S.view === 'top') { setView('walk', 'hall'); S.tour = true; tour = { i: 0, wait: 3.2 }; } wake(3); ui.sync(); }
function stopTour(q) { if (!S.tour) return; S.tour = false; tour = null; if (!q) route = null; ui.sync(); }
function tourStep(dt) { if (!tour || fly || route) return; wakeT = Math.max(wakeT, .5); look.yaw += Math.sin(tour.wait * .9) * .05 * dt; tour.wait -= dt; if (tour.wait > 0) return; tour.i++; if (tour.i >= TOUR.length) { S.tour = false; tour = null; setView('top'); ui.sync(); return; } const s = spotOf(TOUR[tour.i]); for (const d of Object.values(doors)) if (!closed(d)) continue; walkTo(s[0], s[1], { room: TOUR[tour.i], end: aim(s[0], s[1], s[2], s[3], s[4]), slow: .8 }); tour.wait = 3.4; }

function placeCam() {
  if (fly && (S.view === 'top') !== (fly.from === 'top')) {
    // облёт: камера всё время смотрит на комнату, спускается сверху и встаёт ровно в точку входа
    const e = ease(clamp(fly.t / fly.T, 0, 1)), s = S.view === 'top' ? 1 - e : e, R = 1.6, cp = Math.cos(me.pitch), t1 = [me.x - Math.sin(me.yaw) * cp * R, EYE + Math.sin(me.pitch) * R, me.z - Math.cos(me.yaw) * cp * R], ts = ease(clamp(s * 1.35, 0, 1));
    const tg = new V3(mix(orb.tx, t1[0], ts), mix(.55, t1[1], ts), mix(orb.tz, t1[2], ts)), d = Math.exp(mix(Math.log(orb.d), Math.log(R), s)), az = orb.th + dA(me.yaw, orb.th) * ease(clamp(s * 1.15, 0, 1)), po = mix(orb.ph, Math.PI / 2 + me.pitch, Math.pow(s, 2.6)), P = new V3(tg.x + Math.sin(az) * Math.sin(po) * d, tg.y + Math.cos(po) * d, tg.z + Math.cos(az) * Math.sin(po) * d);
    const q = new THREE.Quaternion().setFromRotationMatrix(mA.lookAt(P, tg, new V3(0, 1, 0))); if (!fly.o) fly.o = fly.p0.clone().sub(P); cam.position.copy(P).addScaledVector(fly.o, (1 - e) ** 3); cam.quaternion.slerpQuaternions(fly.q0, q, clamp(e * 4, 0, 1)); const f = mix(34, fovWalk(), Math.pow(s, 1.6)); cam.fov = mix(fly.f0, f, clamp(e * 4, 0, 1));
  } else if (fly) { const a = new V3(), q = new THREE.Quaternion(), e = ease(clamp(fly.t / fly.T, 0, 1)); S.view === 'top' ? topPose(orb, a, q) : walkPose(a, q); cam.position.lerpVectors(fly.p0, a, e); cam.quaternion.slerpQuaternions(fly.q0, q, e); cam.fov = mix(fly.f0, S.view === 'top' ? 34 : fovWalk(), e); }
  else if (S.view === 'top') { topPose(orb, cam.position, cam.quaternion); cam.fov = 34; } else { walkPose(cam.position, cam.quaternion); cam.fov = zoomed(fovWalk()); }
  cam.near = cam.position.y > 3.2 ? .5 : .04; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  skyM.position.set(0, 0, 0); const ceil = cam.position.y < H - .02; groups.ceil && groups.ceil.forEach((m) => (m.visible = ceil)); under.visible = !ceil; under.material.uniforms.k.value = cur.top;
}
function step(dt, T) {
  let act = false; G.uTime.value = T % 3600; if (G.uGrow.value < H + 1) { G.uGrow.value = Math.min(H + 1, G.uGrow.value + dt * (.35 + G.uGrow.value * 1.5)); act = true; }
  if (route || tour || Math.hypot(me.vx, me.vz) > .15) zoom = 1; if (zoom !== zc) { const e = zoom - zc; zc = Math.abs(e) < .002 ? zoom : zc + e * (calm ? 1 : 1 - Math.exp(-dt * 9)); act = true; }
  tourStep(dt); if (fly) { fly.t += dt; act = true; if (fly.t >= fly.T) { fly = null; ui.sync(); } }
  // вид сверху
  const k = 1 - Math.exp(-dt * (calm ? 60 : 9)); if (S.view === 'top') { for (const p of ['th', 'ph', 'd', 'tx', 'tz']) { const d = goal[p] - orb[p]; if (Math.abs(d) > 1e-4) { orb[p] += d * k; act = true; } } }
  // ходьба
  if (S.view === 'walk' && !fly) {
    let fx = (keys.KeyD || keys.ArrowRight && keys.ShiftLeft ? 1 : 0) - (keys.KeyA || keys.ArrowLeft && keys.ShiftLeft ? 1 : 0) + mv.x, fz = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - mv.z; if (!keys.ShiftLeft) look.yaw += ((keys.ArrowLeft || keys.KeyQ ? 1 : 0) - (keys.ArrowRight || keys.KeyE ? 1 : 0)) * dt * 1.7;
    const L = Math.hypot(fx, fz); if (L > .05) { route && (route = null); stopTour(true); const s = 1.55 * Math.min(1, L) / L, c = Math.cos(me.yaw), n = Math.sin(me.yaw); mvx = (fx * c - fz * n) * s; mvz = (-fx * n - fz * c) * s; } else mvx = mvz = 0;
    const a = 1 - Math.exp(-dt * 10); me.vx += (mvx - me.vx) * a; me.vz += (mvz - me.vz) * a;
    if (route) {
      const g = route.P[route.i], rem = route.i < route.P.length ? route.P.slice(route.i).reduce((s, q, i, arr) => s + Math.hypot(q[0] - (i ? arr[i - 1][0] : me.x), q[1] - (i ? arr[i - 1][1] : me.z)), 0) : 0;
      if (g && rem > .02) { const V = route.slow || 1.35; route.v = Math.min(V, (route.v || 0) + dt * 2.2, .25 + rem * 1.7); let st = route.v * dt; const nd = nextDoor(g); if (nd) { if (!nd.to) nd.auto = true; nd.to = nd.open; if (Math.abs(nd.cur) < .8 && dist2door(nd) < .75) st = 0; }
        while (st > 0 && route.i < route.P.length) { const q = route.P[route.i], dx = q[0] - me.x, dz = q[1] - me.z, d = Math.hypot(dx, dz); if (d <= st) { me.x = q[0]; me.z = q[1]; st -= d; route.i++; } else { me.x += dx / d * st; me.z += dz / d * st; st = 0; } }
        const ah = ahead(.75); if (rem > .9 || !route.end) turn(ah ? Math.atan2(me.x - ah[0], me.z - ah[1]) : look.yaw, -.06, dt * (route.end || rem > .4 ? 3.0 : 0)); else turn(route.end.yaw, route.end.pitch, dt * 3.2); }
      else if (route.end) { turn(route.end.yaw, route.end.pitch, dt * 4); if (Math.abs(dA(route.end.yaw, look.yaw)) < .01) route = null; } else route = null; act = true;
    } else if (Math.hypot(me.vx, me.vz) > .004) { const p = push({ x: me.x + me.vx * dt, z: me.z + me.vz * dt }, blockers()); if (Math.hypot(p.x - me.x, p.z - me.z) < .2 * Math.hypot(me.vx, me.vz) * dt) bump(dt); me.x = p.x; me.z = p.z; act = true; }
    if (followEdge(dt)) act = true; aimAt(T); look.pitch = clamp(look.pitch, -1.25, 1.2); const b = 1 - Math.exp(-dt * (calm ? 60 : 16)); const dy = dA(look.yaw, me.yaw), dp = look.pitch - me.pitch; if (Math.abs(dy) + Math.abs(dp) > 2e-4) { me.yaw += dy * b; me.pitch += dp * b; act = true; }
    const r = roomAt(me.x, me.z); if (r !== 'out' && r !== S.room) { S.room = r; ui.room(r); ui.sync(); }
  }
  // двери, открытые по пути, закрываются за спиной, если в расчёте света они закрыты
  for (const d of Object.values(doors)) if (d.auto && !d.ang && d.to && d.cur === d.to && !willPass(d) && (dist2door(d) > .95 || dist2door(d) > .4 && Math.hypot(me.x - d.x, me.z - d.z) > Math.abs(d.w) + .3)) { d.auto = false; d.to = 0; act = true; }
  for (const d of Object.values(doors)) if (d.cur !== d.to) { if (d.to && TH) { for (const q of TH.foes(d.id)) q.to = 0; if (TH.wait(d)) { act = true; continue; } } const e = d.to - d.cur, m = calm ? 9 : 2.4 * dt * clamp(Math.abs(e) * 2.2 + .12, .12, 1); d.cur = Math.abs(e) <= m ? d.to : d.cur + Math.sign(e) * m; poseDoor(d); act = true; if (d.cur === d.to) probeDirty = true; }
  // стены со стороны камеры опускаются
  const top = S.view === 'top', cxn = Math.sin(orb.th), czn = Math.cos(orb.th); CUT.S.to = top && czn > .20 ? 0 : H + 1; CUT.N.to = top && czn < -.20 ? 0 : H + 1; CUT.E.to = top && cxn > .20 ? 0 : H + 1; CUT.W.to = top && cxn < -.20 ? 0 : H + 1; CUT.wi.to = top ? 2.06 : H + 1;
  if (!(fly && fly.from === 'top' && fly.t < fly.T * .35)) for (const n in CUT) { const c = CUT[n]; const t = c.to > H ? H + .001 : c.to; if (c.value > H + .01) c.value = H + .001; const e = t - c.value; if (Math.abs(e) > .002) { c.value += e * (G.uGrow.value < .6 ? 1 : 1 - Math.exp(-dt * 6)); act = true; } else c.value = t; }
  for (const m of meshes) { const u = m.userData; const one = u.clip.length === 1, shell = u.mat === 'outer'; if (one || shell) m.visible = (!one || CUT[u.clip].value > (shell || /concrete|plaster|slate/.test(u.mat) ? .012 : .5)) && (!shell || cur.top > .01); }
  if (ringA > 0) { ringA = Math.max(0, ringA - dt * 1.1); act = true; }
  if (doorStep()) act = true; if (TH.step(dt, calm)) act = true; if (FX.step(dt, T, S, cam)) act = true;
  if (lightStep(dt)) { act = true; probeDirty = true; probeAge = 0; }
  placeCam(); return act;
}
let mvx = 0, mvz = 0, bumpT = 0;
function bump(dt) { bumpT += dt; if (bumpT > .5) { for (const d of Object.values(doors)) if (closed(d) && dist2door(d) < .32) { ui.toast('Дверь закрыта. Нажмите на неё, чтобы открыть'); bumpT = -4; } if (bumpT > 0) bumpT = 0; } }
const dA = (a, b) => { let d = (a - b) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
const turn = (y, p, k) => { const e = 1 - Math.exp(-k); look.yaw += dA(y, look.yaw) * e; look.pitch += (p - look.pitch) * e; };
const dist2door = (d) => { const b = doorBox(d); return Math.hypot(me.x - clamp(me.x, b[0], b[1]), me.z - clamp(me.z, b[2], b[3])); };
function ahead(L) { let x = me.x, z = me.z; for (let i = route.i; i < route.P.length; i++) { const q = route.P[i], d = Math.hypot(q[0] - x, q[1] - z); if (d >= L) return [x + (q[0] - x) * L / d, z + (q[1] - z) * L / d]; L -= d; x = q[0]; z = q[1]; } return Math.hypot(x - me.x, z - me.z) > .25 ? [x, z] : null; }
// остаток пути ещё проходит через этот проём?
function willPass(d) { if (!route) return false; const b = doorBox(d); let x = me.x, z = me.z; for (let i = route.i; i < route.P.length; i++) { const q = route.P[i], n = Math.max(1, Math.ceil(Math.hypot(q[0] - x, q[1] - z) / .05)); for (let j = 0; j <= n; j++) { const px = mix(x, q[0], j / n), pz = mix(z, q[1], j / n); if (px > b[0] - .08 && px < b[1] + .08 && pz > b[2] - .08 && pz < b[3] + .08) return true; } x = q[0]; z = q[1]; } return false; }
function nextDoor() { let x = me.x, z = me.z, L = 1.6; for (let i = route.i; i < route.P.length && L > 0; i++) { const q = route.P[i], n = Math.ceil(Math.hypot(q[0] - x, q[1] - z) / .05); for (let j = 1; j <= n && L > 0; j++) { const px = mix(x, q[0], j / n), pz = mix(z, q[1], j / n); L -= .05; for (const d of Object.values(doors)) if (closed(d) || Math.abs(d.cur) < 1.2 && d.to) { const b = doorBox(d); if (px > b[0] - .08 && px < b[1] + .08 && pz > b[2] - .08 && pz < b[3] + .08) return d; } } x = q[0]; z = q[1]; } return null; }

// ───── Указатель ─────
const ray = new THREE.Ray(), rc = new THREE.Raycaster(), ndc = new THREE.Vector2();
function pickAt(X, Y) {
  ndc.set(X / W * 2 - 1, 1 - Y / HH * 2); rc.setFromCamera(ndc, cam); ray.copy(rc.ray); const H2 = S.view === 'top', bx = new THREE.Box3(), v = new V3(), x = TH.pick(ray, H2), T = x ? x.t : 1e9, o = { id: null, floor: null, x, at: x && ray.at(x.t, new V3()) }; let bd = 1e9;
  if (x) { const g = x.m.userData.g, m = x.v >= 0 ? TH.MV[x.v] : null; if (doors[g]) o.id = g; else if (m && (m.it === x.it || !TH.I[x.it]?.rm)) o.id = m.spin ? 'mv_wash' : m.id; else if (x.lamp && LAMPS[x.lamp]) o.id = 'lamp_' + x.lamp; if (/^(fl_|rug|mat)/.test(x.it)) o.floor = ray.at(x.t, new V3()); }
  if (!o.id) for (const h of D.hits) {
    if (h.door || h.mv || h.it && !TH.shown(h.it)) continue; if (h.id.startsWith('lamp_') && !alive(h.id.slice(5))) continue;
    if (h.b) { bx.min.set(h.b[0], h.b[1], h.b[2]); bx.max.set(h.b[3], h.b[4], h.b[5]); if (ray.intersectBox(bx, v)) { const d = v.distanceTo(ray.origin); if (d < bd && d < T + .03 && T < d + .30) { bd = d; o.id = h.id; } } }
    else if (!H2) { const t = ray.intersectSphere(new THREE.Sphere(new V3(...h.p), h.r), v); if (t) { const d = v.distanceTo(ray.origin); if (d < bd && d < T + .03 && T < d + .30) { bd = d; o.id = h.id; } } }
  }
  if (H2 && !o.floor) { const t = -ray.origin.y / ray.direction.y; if (t > 0) o.floor = ray.at(t, new V3()); } return o;
}
const HL = (id) => D.hits.find((h) => h.id === id), cap = (s) => s[0].toUpperCase() + s.slice(1);
// что сделает нажатие: подпись для подсказки и для кнопки под предметом
function LBL(id) {
  if (!id) return null; if (id.startsWith('door_')) return doorOpen(id) ? 'Закрыть дверь' : 'Открыть дверь'; const m = TH.mvOf[id]; if (m) return m.turn ? 'Повернуть стул' : TH.mvLabel(m) + ' ' + m.n;
  if (id === 'tv') return 'Сменить экран'; if (id === 'mirror') return lampOn('bath_mir') ? 'Выключить подсветку' : 'Включить подсветку'; if (id.startsWith('sw_')) return swOn(id.slice(3), 'main') ? 'Выключить свет' : 'Включить свет'; if (id.startsWith('lamp_')) return lampOn(id.slice(5)) ? 'Выключить' : 'Включить';
  if (id.startsWith('tap_')) return FX.on(id) ? 'Закрыть воду' : 'Включить воду'; if (id.startsWith('hob_')) return FX.on(id) ? 'Выключить конфорку' : 'Включить конфорку'; if (id === 'use_wash') return TH.wash.on ? 'Остановить стирку' : 'Включить стирку'; return HL(id)?.label || HL(id)?.n || null;
}
const doAct = (o) => { if (o.act) use(o.act); };
// панель с цветами закрыла саму вещь — взгляд доворачивается так, чтобы вещь была посередине свободного места
function clearOf(at, p) {
  if (!at || S.view !== 'walk' || fly) return; const l = p.offsetLeft, t = p.offsetTop, r = l + p.offsetWidth, b = t + p.offsetHeight, v = at.clone().project(cam), X = (v.x + 1) / 2 * W, Y = (1 - v.y) / 2 * HH; if (v.z < 1 && (X < l - 40 || X > r + 40 || Y < t - 70 || Y > b + 200)) return;
  const wide = p.offsetWidth > W * .7, k = Math.tan(cam.fov * Math.PI / 360), dx = at.x - me.x, dz = at.z - me.z, xc = wide ? W / 2 : l > W / 2 ? l / 2 : (r + W) / 2, yc = wide ? (t + 70) / 2 : HH / 2; route = null; stopTour(true);
  look.yaw = Math.atan2(-dx, -dz) + Math.atan((xc / W * 2 - 1) * k * W / HH); look.pitch = clamp(Math.atan2(at.y - EYE, Math.max(.2, Math.hypot(dx, dz))) - Math.atan((1 - yc / HH * 2) * k), -1.25, 1.2); wake(30);
}
function use(id) {
  const m = TH.mvOf[id]; if (id.startsWith('door_')) toggleDoor(id); else if (m) TH.toggle(id); else if (id === 'tv') nextTV(); else if (id === 'mirror') toggleLamp('bath_mir'); else if (id.startsWith('lamp_')) toggleLamp(id.slice(5));
  else if (id.startsWith('sw_')) { toggleSwitch(id.slice(3)); ui.toast(swOn(id.slice(3), 'main') ? 'Свет включён' : 'Свет выключен'); } else if (id === 'use_in') ui.toast('За этой дверью подъезд'); else if (id === 'use_wash') { TH.wash.on = !TH.wash.on; if (TH.wash.on) TH.toggle('mv_wash', false); wake(3); ui.toast(TH.wash.on ? 'Стирка: хлопок, 40°' : 'Стирка остановлена'); }
  else { if (id === 'use_flush') TH.toggle('mv_lid', true); const t = FX.use(id); if (t) ui.toast(t); wake(3); } ui.objSync(); FX.learn(id);
}
// предмет под пальцем: имя, материал, что с ним можно сделать
// Свет для вещи готовится, пока человек читает её панель. Сама вещь меняется вместе со светом, поэтому тень не остаётся висеть
const soon = (id) => { if (Q.has('nolm') || Q.has('raw') || !RL || !TH.I[id]?.rm && !TH.alts(id).length) return Promise.resolve(); return Promise.all([TH.alts(id).length ? light2() : 0, RL.warm(TH.ahead(id))]).catch(() => 0); };
const ready = (id, fn) => { let go = false; const f = () => { if (!go) { go = true; fn(); } }; soon(id).then(f); setTimeout(f, 2500); };
// После запуска, когда сеть и видеокарта свободны, подтягивается всё, что нужно лампам и шкафам
async function idle() { if (Q.has('nolm') || Q.has('raw')) return; const net = navigator.connection; if (net?.saveData || /2g/.test(net?.effectiveType || '')) return; try { await DL.done; fractions(true); await fr2; await RL.table(); if (low) for (const k of 'ASBL') await get(`${k}2_2048.webp`); else await light2(); } catch (e) { console.warn('подгрузка', e); } }
let warmT = 0; function select(h, id) { const x = h.x; clearTimeout(warmT); if (!x || x.it === 'outer') return ui.obj(null); warmT = setTimeout(() => soon(x.it), 120); const lamp = id?.startsWith('lamp_') ? id.slice(5) : id === 'mirror' ? 'bath_mir' : null; ui.obj({ it: x.it, mat: x.mat, at: h.at, act: id && !id.startsWith('sw_') ? id : null, lamp, title: lamp && !/^(sconce|pend)/.test(x.it) ? HL(id)?.n || HL(id)?.label : null, lbl: LBL }); }
// На компьютере в прогулке курсор спрятан, мышь ведёт взгляд, а точка в центре показывает, на что наведён щелчок.
// Щелчок по вещи открывает её меню, и для него возвращается обычный курсор. Меню закрыли или пошли дальше — курсор снова спрятан. Esc возвращает его в любой момент.
// Где браузер не отдаёт курсор странице, он просто делается невидимым, а у края экрана поворот продолжается сам
const cr = { x: 0, on: false }, panelEl = document.getElementById('panel'), dot = document.getElementById('dot'); let soft = false, noLock = !canvas.requestPointerLock, ever = false, freed = false, told = false, aimT = 0, again = 0;
S.look = !coarse && (store.get('kv-look') ?? '1') !== '0';
const locked = () => soft || document.pointerLockElement === canvas;
function lock() { if (!S.look || locked() || S.view !== 'walk' || tour) return; if (noLock) return setSoft(true); try { canvas.requestPointerLock()?.catch?.(() => 0); } catch { lockBad(); } }
// сразу после Esc браузер секунду отказывает: пробуем ещё раз. Отказал с самого начала — обходимся без него
function lockBad() { if (locked()) return; if (!ever) { noLock = true; return lock(); } clearTimeout(again); again = setTimeout(() => { if (!document.body.classList.contains('sel')) try { canvas.requestPointerLock()?.catch?.(() => 0); } catch { /* останется обычный курсор */ } }, 1300); }
function setSoft(v) { if (soft !== v) { soft = v; cr.on = false; lockNow(); } }
function showCur() { clearTimeout(again); if (!locked()) return; freed = true; if (soft) setSoft(false); else document.exitPointerLock(); }
function lockNow() { const on = locked(); if (on && !soft) ever = true; document.body.classList.toggle('aim', on); dot.classList.remove('hot'); ui.tip(null); ui.aim(''); aimT = 0; if (on) { ui.obj(null); if (!told) { told = true; ui.toast('Наведите точку и щёлкните по вещи или по полу', 4200); } } freed = false; wake(3); }
document.addEventListener('pointerlockerror', lockBad); document.addEventListener('pointerlockchange', lockNow);
const turnBy = (dx, dy) => { const s = cam.fov / HH * Math.PI / 180 * 2.4; look.yaw -= dx * s; look.pitch = clamp(look.pitch - dy * s, -1.25, 1.2); if (route?.end) route.end = null; wake(2); };
function followEdge(dt) { if (!soft || !cr.on || fly || route) return false; const e = cr.x / W * 2 - 1, k = clamp((Math.abs(e) - .7) / .25, 0, 1); if (!k) return false; look.yaw -= Math.sign(e) * k * k * dt * 2.6; return true; }
function aimAt(now) { if (!locked() || fly || now - aimT < .09) return; aimT = now; const h = pickAt(W / 2, HH / 2), l = h.id && LBL(h.id), w = !h.floor && h.x && h.x.it !== 'outer'; dot.classList.toggle('hot', !!(l || w)); ui.aim(l || (w ? TH.name(h.x.it) : '')); }
function toggleLook(v) { S.look = v ?? !S.look; store.set('kv-look', S.look ? '1' : '0'); canvas.style.cursor = ''; if (S.look) lock(); else showCur(); ui.sync(); }
const ptr = new Map(); let pinch = 0, moved = 0, downT = 0, hold = 0;
canvas.addEventListener('pointerdown', (e) => { if (!locked()) canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button }); moved = ptr.size > 1 ? 99 : 0; downT = performance.now(); pinch = 0; stopTour(); wake(3); clearTimeout(hold); if (ptr.size === 1 && S.ready) { const X = e.clientX, Y = e.clientY; hold = setTimeout(() => { if (moved < 9 && ptr.size === 1 && !fly) { moved = 99; if (locked()) return; const h = pickAt(X, Y); select(h, h.id); } }, 430); } });
canvas.addEventListener('pointermove', (e) => {
  if (locked()) { const dx = e.movementX, dy = e.movementY; cr.x = e.clientX; cr.on = true; if (Math.abs(dx) + Math.abs(dy) < (soft ? 260 : 500) && !fly) turnBy(dx, dy); return; }
  const p = ptr.get(e.pointerId); if (!p) { if (!coarse && S.ready && !fly) { hover(e.clientX, e.clientY); } return; } const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (moved < 6 && ptr.size === 1) return; wake(2);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (S.view === 'top') { if (pinch) goal.d = clamp(goal.d * pinch / d, 3.2, 34); pan(dx / 2, dy / 2); } else if (pinch && !fly) { zoom = zc = clamp(zoom * d / pinch, 1, 5); const s = cam.fov / HH * Math.PI / 360; look.yaw += dx * s; look.pitch = clamp(look.pitch + dy * s, -1.25, 1.2); } pinch = d; return; }
  if (S.view === 'top') { if (p.b === 2 || e.shiftKey) pan(dx, dy); else { goal.th -= dx * .0062; goal.ph = clamp(goal.ph - dy * .0045, .12, 1.32); } }
  else { const s = cam.fov / HH * Math.PI / 180 * (coarse ? 1.25 : 1.05); look.yaw += dx * s; look.pitch = clamp(look.pitch + dy * s, -1.25, 1.2); route && route.end && (route.end = null); }
});
const pan = (dx, dy) => { const s = goal.d * .0011, c = Math.cos(goal.th), n = Math.sin(goal.th); goal.tx = clamp(goal.tx - (dx * c + dy * n) * s, .3, 6.6); goal.tz = clamp(goal.tz - (-dx * n + dy * c) * s, .3, 6.2); };
const up = (e) => { const p = ptr.get(e.pointerId); clearTimeout(hold); if (!p) return; ptr.delete(e.pointerId); pinch = 0; if (moved > 9 || performance.now() - downT > 550 || !S.ready || fly || e.type === 'pointercancel') return; const aim = locked(); if (S.view === 'walk' && S.look && !aim && p.b === 0) { ui.obj(null); return lock(); }
  const h = aim ? pickAt(W / 2, HH / 2) : pickAt(e.clientX, e.clientY); if (S.view === 'walk' && p.b === 2 && !aim) return h.x && h.x.it !== 'outer' ? select(h, h.id) : ui.obj(null);
  if (aim && !h.floor && h.x && h.x.it !== 'outer') { if (h.id) use(h.id); showCur(); return select(h, h.id); }
  if (h.id && (S.view === 'walk' || /^(door|tv|lamp)/.test(h.id))) { use(h.id); return S.view === 'walk' ? select(h, h.id) : 0; } if (S.view === 'walk' && !h.floor) return select(h); ui.obj(null); if (!h.floor) return; const r = roomAt(h.floor.x, h.floor.z); if (S.view === 'top') { if (r !== 'out') setView('walk', r); return; } ringM.position.set(h.floor.x, .012, h.floor.z); ringA = 1; walkTo(h.floor.x, h.floor.z); };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', (e) => e.preventDefault());
let hv = 0; function hover(X, Y) { const t = performance.now(); if (t - hv < 60) return; hv = t; const h = pickAt(X, Y), l = h.id && LBL(h.id), w = S.view === 'walk' && !h.floor && h.x; canvas.style.cursor = l || w ? 'pointer' : 'grab'; ui.tip(l || (w ? TH.name(h.x.it) : null), X, Y); }
canvas.addEventListener('pointerleave', () => { cr.on = false; ui.tip(null); }); canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (S.view === 'top') goal.d = clamp(goal.d * Math.exp(e.deltaY * .0011), 3.2, 34); else if (!fly) zoom = clamp(zoom * Math.exp(-e.deltaY * .0014), 1, 5); wake(2); }, { passive: false });
addEventListener('keydown', (e) => { if (e.target.closest && e.target.closest('input,select,textarea') || e.ctrlKey || e.metaKey || e.altKey) return; keys[e.code] = true; if (e.repeat) return; if (S.view === 'walk' && !locked() && /^(Key[WASD]|Arrow)/.test(e.code) && !panelEl.classList.contains('on')) { ui.obj(null); lock(); } wake(3); if (S.view === 'top' && /Arrow/.test(e.code)) { goal.th += e.code === 'ArrowLeft' ? -.3 : e.code === 'ArrowRight' ? .3 : 0; goal.ph = clamp(goal.ph + (e.code === 'ArrowUp' ? -.12 : e.code === 'ArrowDown' ? .12 : 0), .12, 1.32); } const n = +e.key; if (n >= 1 && n <= 6) goRoom(['liv', 'kit', 'bed', 'bath', 'hall', 'log'][n - 1]); if (e.code === 'KeyL') setLight({ day: 'eve', eve: 'night', night: 'day' }[S.light]); if (e.code === 'KeyT') nextTV(); if (e.code === 'KeyV') setView(S.view === 'top' ? 'walk' : 'top', S.room); if (e.code === 'KeyH') ui.hide(); if (e.code === 'KeyM' && !coarse) ui.look(); if (e.code === 'KeyZ') ui.undo(); if (e.code === 'Escape') { if (soft) setSoft(false); else if (S.look && document.body.classList.contains('sel')) ui.obj(null, true); } if (e.code === 'KeyF' && S.view === 'walk') { const h = pickAt(W / 2, HH / 2); let id = h.id; if (!id) { const d = Object.values(doors).sort((a, b) => dist2door(a) - dist2door(b))[0]; if (dist2door(d) < 1.3) id = d.id; } id && use(id); } });
addEventListener('keyup', (e) => { keys[e.code] = false; }); addEventListener('blur', () => { for (const k in keys) keys[k] = false; }); addEventListener('resize', resize); document.addEventListener('visibilitychange', () => { last = 0; wake(3); });

function frame(T) {
  requestAnimationFrame(frame); if (document.hidden) return; const now = T / 1000, raw = last ? now - last : .016; if (!S.ready) return; const dt = Math.min(.05, raw);
  const live = wakeT > 0 || ptr.size || Object.values(keys).some(Boolean) || Math.hypot(mv.x, mv.z) > .02; const tvSeen = S.tv !== 3 && S.tv !== 1 && (S.view === 'top' || S.room === 'liv' || S.room === 'kit' || S.room === 'log');
  if (!live && raw < (tvSeen ? 1 / 32 : .5)) return; last = now; const act = step(dt, now); wakeT = act ? Math.max(wakeT, .4) : wakeT - dt;
  if (S.tv === 1) clock();
  // отражения обновляются по одной комнате за кадр, когда свет уже устоялся
  probeAge += dt; if (probeDirty && probeAge > (fly ? 9 : .12)) { shootProbe(PR[probeI]); probeI++; if (probeI >= PR.length) { probeI = 0; if (++probePass >= 2) { probePass = 0; probeDirty = false; } } wakeT = Math.max(wakeT, .3); }
  render(dt); ui.frame(cam, W, HH, fly);
  if (live && act && raw < .2 && !fly) pace(raw * 1000);
}
(async () => {
  try {
    if (!renderer.capabilities.isWebGL2 && !renderer.getContext().texelFetchOffset) throw new Error('webgl2'); renderer.info.autoReset = false; renderer.extensions.get('EXT_color_buffer_float'); renderer.extensions.get('EXT_color_buffer_half_float'); renderer.extensions.get('OES_texture_float_linear');
    await load((v) => ui.progress(v)); initProbes(); initMirrors(); buildGrid(); W = innerWidth; HH = innerHeight; Object.assign(goal, home()); Object.assign(orb, goal); if (!calm) { orb.th = goal.th - .55; orb.d = goal.d * 1.12; } S.ready = true; resize(); lightStep(9); snapLamps(); lightStep(9); placeCam(); await renderer.compileAsync(scene, cam); for (const r of PR) { shootProbe(r); await new Promise((f) => setTimeout(f, 0)); } probeDirty = true; probePass = 1; ui.chips(wallChips()); ui.ready(); DL.done = new Promise((ok) => setTimeout(() => doorLight().catch((e) => console.warn('свет дверей', e)).then(ok), 1200)); relit(); setTimeout(idle, 2200); setTimeout(() => store.set('kv-run', null), 6000); last = 0; wake(4); requestAnimationFrame(frame);
  } catch (e) { console.error(e); ui.fail(e); }
})();
// доступ для проверки сцены из консоли
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (!document.hidden && low) { if (lite) return ui.fail(new Error('lost')); store.set('kv-lite', '1'); } store.set('kv-run', null); document.hidden ? addEventListener('visibilitychange', () => location.reload(), { once: true }) : location.reload(); });
if (!window.__A && 'serviceWorker' in navigator && (location.protocol === 'https:' || Q.has('sw'))) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => 0));
addEventListener('pagehide', () => store.set('kv-run', null)); for (const g of ['gesturestart', 'gesturechange']) document.addEventListener(g, (e) => e.preventDefault(), { passive: false });
window.APT = { get RL() { return RL; }, light2, relit, LRT, LRT2, get TH() { return TH; }, get FX() { return FX; }, pickAt, use, select, LMP, G2, ui, DL, doorStep, poseDoor, get zoom() { return zoom; }, set zoom(v) { zoom = v; }, setWall, planes, get visOn() { return visOn; }, set visOn(v) { visOn = v; visKey = ''; }, get crop() { return crop; }, set crop(v) { crop = v; }, get glassOn() { return glassOn; }, set glassOn(v) { glassOn = v; }, put(x, z, yaw) { route = null; me.x = x; me.z = z; me.vx = me.vz = 0; me.yaw = yaw; look = { yaw, pitch: 0 }; }, XK, cur, sky, pace, get pr() { return pr; }, low, lite, S, me, orb, goal, doors, setView, goRoom, setLight, toggleSwitch, toggleDoor, setTV, walkTo, path, FIN, BASE, LM, RU, renderer, relight, groups, CUT, snap(room, l) { if (l) { S.light = l; } S.room = room; S.view = 'walk'; fly = null; route = null; G.uGrow.value = H + 1; for (let i = 0; i < 40; i++) lightStep(.2); S.view = 'walk'; cur.top = 0; for (const k in CUT) CUT[k].value = H + .001; meshes.forEach((m) => (m.visible = true)); lightStep(9); allProbes(2); exReset = true; }, at(x, y, z, tx, ty, tz, fov = 62) { cam.position.set(x, y, z); cam.quaternion.setFromRotationMatrix(mA.lookAt(cam.position, new V3(tx, ty, tz), new V3(0, 1, 0))); cam.fov = fov; cam.near = .03; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); groups.ceil.forEach((m) => (m.visible = y < H)); under.visible = y > H; exReset = true; render(.016); return [renderer.info.render.triangles, renderer.info.render.calls]; }, cubes, THREE, scene, meshes, freeze(v) { S.ready = !v; }, run(sec, fps = 60) { let t = performance.now() / 1000; for (let i = 0; i < sec * fps; i++) { t += 1 / fps; step(1 / fps, t); } if (probeDirty) allProbes(1); render(.016); ui.frame(cam, W, HH, fly); return { view: S.view, room: S.room, x: +me.x.toFixed(2), z: +me.z.toFixed(2), yaw: +me.yaw.toFixed(2), route: !!route, fly: !!fly }; }, keys, joy: mv, exposure() { const b = new Uint16Array(4); renderer.readRenderTargetPixels(ex[exI], 0, 0, 1, 1, b); return THREE.DataUtils.fromHalfFloat(b[0]); }, info: () => ({ pr, W, HH, low, tri: renderer.info.render.triangles, calls: renderer.info.render.calls, wakeT, probeDirty, fly: !!fly, route: route && route.i }) };
