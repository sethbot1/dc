// Small helpers shared by the Dueck Drive modules: maths, seeded random, noise and a geometry builder.
import * as THREE from 'three';

export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const hyp = Math.hypot;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// value noise with quintic smoothing, summed into fractal noise. n2 is -1..1, fbm is about -1..1.
export function makeNoise(seed) {
  const r = rng(seed), P = new Uint8Array(512), V = new Float32Array(256);
  for (let i = 0; i < 256; i++) { P[i] = i; V[i] = r() * 2 - 1; }
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0, t = P[i]; P[i] = P[j]; P[j] = t; }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  const f = t => t * t * t * (t * (t * 6 - 15) + 10);
  function n2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255;
    const a = V[P[P[X] + Y]], b = V[P[P[X + 1] + Y]], c = V[P[P[X] + Y + 1]], d = V[P[P[X + 1] + Y + 1]];
    const u = f(xf), v = f(yf);
    return lerp(lerp(a, b, u), lerp(c, d, u), v);
  }
  function fbm(x, y, oct = 4, lac = 2.03, gain = 0.5) {
    let s = 0, amp = 1, fr = 1, norm = 0;
    for (let i = 0; i < oct; i++) { s += n2(x * fr + i * 17.3, y * fr - i * 9.1) * amp; norm += amp; amp *= gain; fr *= lac; }
    return s / norm;
  }
  return { n2, fbm };
}

export const col = h => new THREE.Color(h);
const _c = new THREE.Color();
export function rgb(hex) { _c.set(hex); return [_c.r, _c.g, _c.b]; }

// Builds one BufferGeometry out of boxes, cylinders, blobs and so on, with a vertex colour per piece.
export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.uv = []; this.i = []; }
  get vc() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, c, u = 0, v = 0) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.c.push(c[0], c[1], c[2]); this.uv.push(u, v); return this.vc - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  // an oriented box: centre, size, yaw about Y
  box(cx, cy, cz, sx, sy, sz, yaw, color, uvS = 0) {
    const c = typeof color === 'string' ? rgb(color) : color, co = Math.cos(yaw), si = Math.sin(yaw), hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const T = (x, y, z) => [cx + x * co + z * si, cy + y, cz - x * si + z * co];
    const N = (x, y, z) => [x * co + z * si, y, -x * si + z * co];
    const faces = [
      [[hx, -hy, -hz], [hx, -hy, hz], [hx, hy, hz], [hx, hy, -hz], [1, 0, 0], sz, sy],
      [[-hx, -hy, hz], [-hx, -hy, -hz], [-hx, hy, -hz], [-hx, hy, hz], [-1, 0, 0], sz, sy],
      [[-hx, hy, -hz], [hx, hy, -hz], [hx, hy, hz], [-hx, hy, hz], [0, 1, 0], sx, sz],
      [[-hx, -hy, hz], [hx, -hy, hz], [hx, -hy, -hz], [-hx, -hy, -hz], [0, -1, 0], sx, sz],
      [[hx, -hy, hz], [-hx, -hy, hz], [-hx, hy, hz], [hx, hy, hz], [0, 0, 1], sx, sy],
      [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz], [0, 0, -1], sx, sy],
    ];
    for (const [a, b, c2, d, nn, uw, uh] of faces) {
      const n = N(...nn), k = uvS ? 1 / uvS : 0, ids = [a, b, c2, d].map((q, j) => { const w = T(...q); return this.vert(w[0], w[1], w[2], n[0], n[1], n[2], c, [0, uw * k, uw * k, 0][j], [0, 0, uh * k, uh * k][j]); });
      this.quad(ids[0], ids[1], ids[2], ids[3]);
    }
  }
  // a vertical cylinder or cone with smooth sides; r0 at the bottom, r1 at the top
  cyl(cx, cy, cz, r0, r1, h, seg, color, cap = true) {
    const c = typeof color === 'string' ? rgb(color) : color, a0 = this.vc, sl = (r0 - r1) / h, nl = 1 / Math.hypot(1, sl);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * TAU, ca = Math.cos(a), sa = Math.sin(a);
      this.vert(cx + ca * r0, cy, cz + sa * r0, ca * nl, sl * nl, sa * nl, c, i / seg, 0);
      this.vert(cx + ca * r1, cy + h, cz + sa * r1, ca * nl, sl * nl, sa * nl, c, i / seg, 1);
    }
    for (let i = 0; i < seg; i++) { const a = a0 + i * 2; this.quad(a, a + 2, a + 3, a + 1); }
    if (cap && r1 > 0.001) { const t = this.vert(cx, cy + h, cz, 0, 1, 0, c); for (let i = 0; i < seg; i++) { const a = (i / seg) * TAU, b = ((i + 1) / seg) * TAU; const p = this.vert(cx + Math.cos(a) * r1, cy + h, cz + Math.sin(a) * r1, 0, 1, 0, c), q = this.vert(cx + Math.cos(b) * r1, cy + h, cz + Math.sin(b) * r1, 0, 1, 0, c); this.tri(t, q, p); } }
  }
  // a lumpy ball for foliage; r is a seed number so every tree is a little different
  blob(cx, cy, cz, rx, ry, rz, color, seed = 1, seg = 7, lump = 0.22) {
    const c = typeof color === 'string' ? rgb(color) : color, r = rng(seed * 977 + 13), rings = Math.max(3, seg - 2), a0 = this.vc;
    const pts = [];
    for (let j = 0; j <= rings; j++) for (let i = 0; i < seg; i++) {
      const th = (j / rings) * Math.PI, ph = (i / seg) * TAU, k = 1 + (r() - 0.5) * lump * (j === 0 || j === rings ? 0 : 1);
      pts.push([cx + Math.sin(th) * Math.cos(ph) * rx * k, cy + Math.cos(th) * ry * k, cz + Math.sin(th) * Math.sin(ph) * rz * k]);
    }
    for (let j = 0; j < rings; j++) for (let i = 0; i < seg; i++) {
      const A = j * seg + i, B = j * seg + ((i + 1) % seg), C = (j + 1) * seg + ((i + 1) % seg), D = (j + 1) * seg + i;
      const p = [pts[A], pts[B], pts[C], pts[D]], u = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], v = [p[3][0] - p[0][0], p[3][1] - p[0][1], p[3][2] - p[0][2]];
      let nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0]; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      const o = (pts[A][0] - cx) * nx + (pts[A][1] - cy) * ny + (pts[A][2] - cz) * nz; if (o < 0) { nx = -nx; ny = -ny; nz = -nz; }
      const ids = p.map(q => this.vert(q[0], q[1], q[2], nx, ny, nz, c)); if (o < 0) this.quad(ids[3], ids[2], ids[1], ids[0]); else this.quad(ids[0], ids[1], ids[2], ids[3]);
    }
  }
  // a gable roof over a rectangle (a closed little solid): the ridge runs along the long side
  roof(cx, cy, cz, sx, sz, h, yaw, color, over = 0.5) {
    const c = typeof color === 'string' ? rgb(color) : color, co = Math.cos(yaw), si = Math.sin(yaw), hx = sx / 2 + over, hz = sz / 2 + over, alongX = sx >= sz;
    const T = (x, y, z) => [cx + x * co + z * si, cy + y, cz - x * si + z * co];
    const rA = alongX ? [-hx, h, 0] : [0, h, -hz], rB = alongX ? [hx, h, 0] : [0, h, hz];
    const k0 = [-hx, 0, -hz], k1 = [hx, 0, -hz], k2 = [hx, 0, hz], k3 = [-hx, 0, hz], mid = [cx, cy + h / 3, cz];
    const add = (a, b, d) => {
      let A = T(...a), B = T(...b), C = T(...d);
      let nx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]), ny = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]), nz = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
      if (nx * (A[0] - mid[0]) + ny * (A[1] - mid[1]) + nz * (A[2] - mid[2]) < 0) { const t = B; B = C; C = t; nx = -nx; ny = -ny; nz = -nz; }
      const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      this.tri(this.vert(A[0], A[1], A[2], nx, ny, nz, c), this.vert(B[0], B[1], B[2], nx, ny, nz, c), this.vert(C[0], C[1], C[2], nx, ny, nz, c));
    };
    if (alongX) { add(k0, k1, rB); add(k0, rB, rA); add(k3, rA, rB); add(k3, rB, k2); add(k0, rA, k3); add(k1, k2, rB); }
    else { add(k0, rA, rB); add(k0, rB, k3); add(k1, rB, rA); add(k1, k2, rB); add(k0, k1, rA); add(k3, rB, k2); }
  }
  build(attrs = {}) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.vc > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere(); g.computeBoundingBox();
    void attrs;
    return g;
  }
}

export function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  if (opts.repeat !== false) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = opts.aniso || 4; t.needsUpdate = true;
  return t;
}
