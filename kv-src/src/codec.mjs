// Упаковка геометрии под мобильную сеть: разности соседних значений, разложенные по байтовым плоскостям, хорошо сжимаются gzip.
// Раскладка буфера не меняется, поэтому загрузчик читает его как раньше. Координаты текстуры округлены до 0,12 мм.
const UQ = 8192;
const zig = (d) => ((d << 1) ^ (d >> 15)) & 65535, zag = (z) => (z >>> 1) ^ -(z & 1);
function streams(D) {
  const L = []; for (const m of D.meshes) { L.push([m.p, m.vc, 4, 'h'], [m.n, m.vc, 4, 'b'], [m.u, m.vc, 2, 'f']); if (m.lm) L.push([m.l, m.vc, 2, 'h']); L.push([m.i, m.ic, 1, m.w === 4 ? 'w' : 'h']); } return L;
}
export function encode(buf, D) {
  const out = [], push = (a) => out.push(Buffer.from(a.buffer, a.byteOffset, a.byteLength));
  const half = (v, n, c) => { const lo = new Uint8Array(n * c), hi = new Uint8Array(n * c); for (let k = 0; k < c; k++) { let p = 0; for (let i = 0; i < n; i++) { const x = v[i * c + k], z = zig(((x - p) << 16) >> 16); p = x; lo[k * n + i] = z & 255; hi[k * n + i] = z >> 8; } } push(lo); push(hi); };
  for (const [o, n, c, t] of streams(D)) {
    if (t === 'h') half(new Uint16Array(buf, o, n * c), n, c);
    else if (t === 'b') { const v = new Uint8Array(buf, o, n * c), q = new Uint8Array(n * c); for (let k = 0; k < c; k++) { let p = 0; for (let i = 0; i < n; i++) { q[k * n + i] = v[i * c + k] - p; p = v[i * c + k]; } } push(q); }
    else { const f = t === 'f', v = f ? new Float32Array(buf, o, n * c) : new Uint32Array(buf, o, n), q = new Uint8Array(n * 4 * c); for (let k = 0; k < c; k++) { let p = 0; for (let i = 0; i < n; i++) { const x = f ? Math.round(v[i * c + k] * UQ) : v[i], d = x - p, z = (d << 1) ^ (d >> 31); p = x; for (let b = 0; b < 4; b++) q[(k * 4 + b) * n + i] = (z >>> (b * 8)) & 255; } } push(q); }
  }
  return Buffer.concat(out);
}
export function decode(z, D, size) {
  const buf = new ArrayBuffer(size), s = new Uint8Array(z); let at = 0;
  const half = (v, n, c) => { const N = n * c; for (let k = 0; k < c; k++) { let p = 0, j = at + k * n; for (let i = k; i < N; i += c, j++) { p = (p + zag(s[j] | (s[j + N] << 8))) & 65535; v[i] = p; } } at += N * 2; };
  for (const [o, n, c, t] of streams(D)) {
    if (t === 'h') half(new Uint16Array(buf, o, n * c), n, c);
    else if (t === 'b') { const v = new Uint8Array(buf, o, n * c); for (let k = 0; k < c; k++) { let p = 0; for (let i = 0; i < n; i++) { p = (p + s[at + k * n + i]) & 255; v[i * c + k] = p; } } at += n * c; }
    else { const f = t === 'f', v = f ? new Float32Array(buf, o, n * c) : new Uint32Array(buf, o, n); for (let k = 0; k < c; k++) { let p = 0; const a = at, g = at + n, h = g + n, l = h + n; for (let i = 0; i < n; i++) { const e = s[a + i] | (s[g + i] << 8) | (s[h + i] << 16) | (s[l + i] << 24); p += (e >>> 1) ^ -(e & 1); if (f) v[i * c + k] = p / UQ; else v[i] = p; } at += n * 4; } }
  }
  return buf;
}
