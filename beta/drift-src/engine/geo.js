// Collects triangles with colours and surface numbers, then hands them to the graphics card in one piece.
import { THREE, TAU } from '../util.js';
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _n = new THREE.Vector3();
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; this.uv = []; this.M = null; this.N = null; this.flip = false; this.col = [1, 1, 1]; this.mat = [0.6, 0, 0, 0]; }
  get count() { return this.p.length / 3; }
  // everything added while a matrix is set goes through it
  with(M, f) { const o = [this.M, this.N, this.flip]; this.M = this.M ? this.M.clone().multiply(M) : M; this.N = new THREE.Matrix3().getNormalMatrix(this.M); this.flip = this.M.determinant() < 0; f(this); [this.M, this.N, this.flip] = o; return this; }
  paint(c, m) { if (c) this.col = c; if (m) this.mat = m; return this; }
  v(x, y, z, nx, ny, nz, u = 0, w = 0) { if (this.M) { _a.set(x, y, z).applyMatrix4(this.M); x = _a.x; y = _a.y; z = _a.z; _n.set(nx, ny, nz).applyMatrix3(this.N).normalize(); nx = _n.x; ny = _n.y; nz = _n.z; } this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(this.col[0], this.col[1], this.col[2]); this.m.push(this.mat[0], this.mat[1], this.mat[2], this.mat[3]); this.uv.push(u, w); return this.p.length / 3 - 1; }
  t(a, b, c) { this.flip ? this.i.push(a, c, b) : this.i.push(a, b, c); }
  // flat four-cornered face, corners counter-clockwise seen from the front
  quad(a, b, c, d, uv) { _a.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); _b.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); const n = new THREE.Vector3().crossVectors(_a, _b).normalize(), U = uv || [0, 0, 1, 1]; const i = this.v(...a, n.x, n.y, n.z, U[0], U[1]); this.v(...b, n.x, n.y, n.z, U[2], U[1]); this.v(...c, n.x, n.y, n.z, U[2], U[3]); this.v(...d, n.x, n.y, n.z, U[0], U[3]); this.t(i, i + 1, i + 2); this.t(i, i + 2, i + 3); }
  box(x, y, z, w, h, d, skip = '') { const a = x - w / 2, b = x + w / 2, e = y - h / 2, f = y + h / 2, g = z - d / 2, k = z + d / 2; if (!skip.includes('f')) this.quad([a, e, k], [b, e, k], [b, f, k], [a, f, k]); if (!skip.includes('b')) this.quad([b, e, g], [a, e, g], [a, f, g], [b, f, g]); if (!skip.includes('r')) this.quad([b, e, k], [b, e, g], [b, f, g], [b, f, k]); if (!skip.includes('l')) this.quad([a, e, g], [a, e, k], [a, f, k], [a, f, g]); if (!skip.includes('t')) this.quad([a, f, k], [b, f, k], [b, f, g], [a, f, g]); if (!skip.includes('d')) this.quad([a, e, g], [b, e, g], [b, e, k], [a, e, k]); }
  // smooth sheet: f(u,v) gives a point; the front faces where u cross v points
  sheet(nu, nv, f, uvf) {
    const P = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv, i, j)); const at = (i, j) => P[Math.max(0, Math.min(nv, j)) * (nu + 1) + Math.max(0, Math.min(nu, i))], s = this.count;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { let l = at(i - 1, j), r = at(i + 1, j), d = at(i, j - 1), u = at(i, j + 1); _a.set(r[0] - l[0], r[1] - l[1], r[2] - l[2]); _b.set(u[0] - d[0], u[1] - d[1], u[2] - d[2]); _n.crossVectors(_a, _b); if (_n.lengthSq() < 1e-14) { const jj = j < nv / 2 ? j + 1 : j - 1, ii = i < nu / 2 ? i + 1 : i - 1; l = at(ii - 1, jj); r = at(ii + 1, jj); d = at(ii, jj - 1); u = at(ii, jj + 1); _a.set(r[0] - l[0], r[1] - l[1], r[2] - l[2]); _b.set(u[0] - d[0], u[1] - d[1], u[2] - d[2]); _n.crossVectors(_a, _b); } _n.normalize(); const p = at(i, j), q = uvf ? uvf(i / nu, j / nv, p) : [i / nu, j / nv]; const { x, y, z } = _n; this.v(p[0], p[1], p[2], x, y, z, q[0], q[1]); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = s + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; this.t(a, b, d); this.t(a, d, c); }
  }
  // turned shape round the x axis: profile of [x, radius]
  lathe(P, seg = 28, a0 = 0, a1 = TAU) { this.sheet(seg, P.length - 1, (u, _, i, j) => { const a = a1 - (a1 - a0) * u; return [P[j][0], Math.cos(a) * P[j][1], Math.sin(a) * P[j][1]]; }); }
  // upright cylinder or cone
  cyl(x, y, z, r0, r1, h, seg = 10, cap = true) { const s = this.count, k = (r0 - r1) / h; for (let j = 0; j < 2; j++) for (let i = 0; i <= seg; i++) { const a = i / seg * TAU, c = Math.cos(a), q = Math.sin(a), r = j ? r1 : r0, l = Math.hypot(1, k); this.v(x + c * r, y + j * h, z + q * r, c / l, k / l, q / l, i / seg, j); } for (let i = 0; i < seg; i++) { const a = s + i, b = a + 1, c = a + seg + 1, d = c + 1; this.t(a, d, b); this.t(a, c, d); } if (cap && r1 > 0.001) { const m = this.v(x, y + h, z, 0, 1, 0), f = this.count; for (let i = 0; i <= seg; i++) { const a = i / seg * TAU; this.v(x + Math.cos(a) * r1, y + h, z + Math.sin(a) * r1, 0, 1, 0); } for (let i = 0; i < seg; i++) this.t(m, f + i + 1, f + i); } }
  // round bar between two points
  bar(a, b, r, seg = 6) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); this.with(new THREE.Matrix4().compose(A, q, new THREE.Vector3(1, 1, 1)), g => g.cyl(0, 0, 0, r, r, L, seg)); }
  build(extra) {
    const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(a, k)); F('position', new Float32Array(this.p), 3); F('normal', new Float32Array(this.n), 3); F('color', new Float32Array(this.c), 3); F('mat', new Float32Array(this.m), 4); F('uv', new Float32Array(this.uv), 2); if (extra) extra(g, F);
    g.setIndex(new THREE.BufferAttribute(this.count > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}
// the world is cut into square pieces, so what is behind the camera costs nothing
export class Chunks { constructor(size = 90) { this.s = size; this.m = new Map(); } at(x, z) { const k = Math.floor(x / this.s) + ',' + Math.floor(z / this.s); let g = this.m.get(k); if (!g) this.m.set(k, g = new Geo()); return g; } *[Symbol.iterator]() { yield* this.m.values(); } }
