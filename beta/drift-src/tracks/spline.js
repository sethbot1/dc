// A road: corner points become straights and curves, and every two metres we know where it is, how it leans and how wide it is.
import { clamp, lerp, mod, wrap, hyp, curve } from '../util.js';
export const DS = 2;
export class Road {
  // P: [x, z, y, corner radius, half width]
  constructor(P, o = {}) {
    const n = P.length, raw = []; const HW = o.hw || 5.6;
    for (let i = 0; i < n; i++) {
      const A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n], ax = A[0] - B[0], az = A[1] - B[1], cx = C[0] - B[0], cz = C[1] - B[1], la = hyp(ax, az), lc = hyp(cx, cz), d1 = [ax / la, az / la], d2 = [cx / lc, cz / lc]; const ang = Math.acos(clamp(d1[0] * d2[0] + d1[1] * d2[1], -1, 1)), th = Math.PI - ang; if (th < 0.03) { raw.push([B[0], B[1], B[2], B[4] || HW, i]); continue; } let t = B[3] / Math.tan(ang / 2); const mx = Math.min(la, lc) * 0.485; if (t > mx) t = mx; const r = t * Math.tan(ang / 2);
      const a = [B[0] + d1[0] * t, B[1] + d1[1] * t], k = Math.max(3, Math.ceil(th * r / 4)); const bis = [d1[0] + d2[0], d1[1] + d2[1]], bl = hyp(bis[0], bis[1]) || 1, cd = r / Math.sin(ang / 2), O = [B[0] + bis[0] / bl * cd, B[1] + bis[1] / bl * cd], a0 = Math.atan2(a[1] - O[1], a[0] - O[0]), e = [B[0] + d2[0] * t, B[1] + d2[1] * t], a1 = Math.atan2(e[1] - O[1], e[0] - O[0]), da = wrap(a1 - a0);
      for (let j = 0; j <= k; j++) { const q = a0 + da * j / k; raw.push([O[0] + Math.cos(q) * r, O[1] + Math.sin(q) * r, B[2], B[4] || HW, i]); }
    }
    // even spacing
    const L = [0]; for (let i = 1; i <= raw.length; i++) { const a = raw[i - 1], b = raw[i % raw.length]; L.push(L[i - 1] + hyp(b[0] - a[0], b[1] - a[1])); } const len = L[raw.length], N = this.n = Math.round(len / DS); this.ds = len / N; let X = new Float64Array(N), Z = new Float64Array(N); this.at = []; { let j = 0; for (let i = 0; i < N; i++) { const s = i * this.ds; while (L[j + 1] < s) j++; const a = raw[j], b = raw[(j + 1) % raw.length], f = (s - L[j]) / Math.max(1e-6, L[j + 1] - L[j]); X[i] = lerp(a[0], b[0], f); Z[i] = lerp(a[1], b[1], f); } for (let i = 0; i < n; i++) { const js = raw.map((r, q) => r[4] === i ? L[q] : null).filter(v => v !== null); this.at.push((js[0] + js[js.length - 1]) / 2); } }
    const blur = (A, k, it) => { for (let q = 0; q < it; q++) { const B = new Float64Array(N); for (let i = 0; i < N; i++) { let s = 0; for (let j = -k; j <= k; j++) s += A[mod(i + j, N)]; B[i] = s / (2 * k + 1); } A = B; } return A; }; X = blur(X, 2, 3); Z = blur(Z, 2, 3);
    // height and width run smoothly from corner to corner
    const lp = (ix, soft) => { const A = new Float64Array(N); for (let i = 0; i < N; i++) { const s = i * this.ds; let k = this.at.findIndex(v => v > s); if (k < 0) k = 0; const a = mod(k - 1, n), sa = this.at[a], sb = this.at[k], w = mod(sb - sa, len) || len, f = mod(s - sa, len) / w; A[i] = lerp(ix === 4 ? P[a][4] || HW : P[a][2], ix === 4 ? P[k][4] || HW : P[k][2], f); } return blur(A, soft, 3); };
    this.x = X; this.z = Z; this.y = lp(2, 9); if (o.lift) for (let i = 0; i < N; i++) this.y[i] += o.lift(X[i], Z[i]); this.hw = lp(4, 5); this.len = this.ds * N; const T = i => { const a = mod(i - 1, N), b = mod(i + 1, N), dx = X[b] - X[a], dz = Z[b] - Z[a], l = hyp(dx, dz); return [dx / l, dz / l, (this.y[b] - this.y[a]) / l]; }; this.tx = new Float64Array(N); this.tz = new Float64Array(N); this.gr = new Float64Array(N); for (let i = 0; i < N; i++) [this.tx[i], this.tz[i], this.gr[i]] = T(i); this.yaw = Float64Array.from({ length: N }, (_, i) => Math.atan2(this.tx[i], this.tz[i])); let K = new Float64Array(N); for (let i = 0; i < N; i++) K[i] = wrap(this.yaw[mod(i + 1, N)] - this.yaw[mod(i - 1, N)]) / (2 * this.ds); this.k = blur(K, 2, 2); this.b = blur(Float64Array.from(this.k, v => clamp(v * (o.bank ?? 2.4), -0.1, 0.1)), 4, 3); if (o.flat) for (let i = 0; i < N; i++) this.b[i] *= clamp((this.y[i] - 1.2) / 3);
    this.h = new Map(); for (let i = 0; i < N; i++) { const q = this.key(X[i], Z[i]); (this.h.get(q) || this.h.set(q, []).get(q)).push(i); }
    this.corners = []; for (let i = 0; i < N; i++) { const k = Math.abs(this.k[i]); if (k < 0.0135) continue; let top = true; for (let j = -14; j <= 14; j++) { const q = Math.abs(this.k[mod(i + j, N)]); if (q > k || (q === k && j < 0)) { top = false; break; } } if (!top) continue; let a = i, b = i; const sg = Math.sign(this.k[i]); while (Math.abs(this.k[mod(a, N)]) > k * 0.4 && i - a < 60 && Math.sign(this.k[mod(a, N)]) === sg) a--; while (Math.abs(this.k[mod(b, N)]) > k * 0.4 && b - i < 60 && Math.sign(this.k[mod(b, N)]) === sg) b++; const p = this.corners[this.corners.length - 1]; if (p && i - p.i < 16 && p.side === sg) continue; this.corners.push({ i, a, b, side: sg, r: 1 / k }); }
  }
  key(x, z) { return Math.floor(x / 20) * 4096 + Math.floor(z / 20); }
  // a place given as corner number and a bit, like 13.4
  corner(u) { const n = this.at.length, i = Math.floor(u) % n, a = this.at[i], b = this.at[(i + 1) % n]; return mod(a + mod(b - a, this.len) * (u - Math.floor(u)), this.len); }
  // samples near a point: f(index, squared distance)
  around(x, z, r, f) { const a = Math.floor((x - r) / 20), b = Math.floor((x + r) / 20), c = Math.floor((z - r) / 20), d = Math.floor((z + r) / 20), R = r * r; for (let i = a; i <= b; i++) for (let j = c; j <= d; j++) { const L = this.h.get(i * 4096 + j); if (L) for (const q of L) { const e = (this.x[q] - x) ** 2 + (this.z[q] - z) ** 2; if (e < R) f(q, e); } } }
  // where on the road is this? hint: the sample it was near a moment ago
  find(x, z, hint = -1, y = null) {
    const N = this.n; let b = -1, bd = 1e18; const t = i => { i = mod(i, N); const d = (this.x[i] - x) ** 2 + (this.z[i] - z) ** 2 + (y != null ? (this.y[i] - y) ** 2 * 4 : 0); if (d < bd) { bd = d; b = i; } }; if (hint >= 0) for (let i = -10; i <= 10; i++) t(hint + i); else for (let i = 0; i < N; i++) t(i);
    const dx = x - this.x[b], dz = z - this.z[b], al = dx * this.tx[b] + dz * this.tz[b], q = this.o || (this.o = {}); q.i = b; const i0 = al < 0 ? mod(b - 1, N) : b, i1 = mod(i0 + 1, N), f = clamp(al < 0 ? 1 + al / this.ds : al / this.ds), g = (A) => A[i0] + (A[i1] - A[i0]) * f; q.s = mod((i0 + f) * this.ds, this.len); let tx = g(this.tx), tz = g(this.tz); const l = hyp(tx, tz); tx /= l; tz /= l; q.tx = tx; q.tz = tz; const px = g(this.x), pz = g(this.z); q.d = (x - px) * tz - (z - pz) * tx; q.hw = g(this.hw); q.k = g(this.k); q.b = g(this.b); q.gr = g(this.gr); q.y = g(this.y) - q.d * q.b; q.yaw = Math.atan2(tx, tz); return q;
  }
  // the point a distance s along and d to the left
  pos(s, d = 0) { const N = this.n, u = mod(s, this.len) / this.ds, i = Math.floor(u) % N, j = (i + 1) % N, f = u - Math.floor(u), g = A => A[i] + (A[j] - A[i]) * f; let tx = g(this.tx), tz = g(this.tz); const l = hyp(tx, tz); tx /= l; tz /= l; const b = g(this.b); return { x: g(this.x) + tz * d, z: g(this.z) - tx * d, y: g(this.y) - d * b, tx, tz, yaw: Math.atan2(tx, tz), k: g(this.k), hw: g(this.hw), b, gr: g(this.gr), i }; }
  // the same for a whole sample, as a plain point: used while building
  p(i, d, up = 0) { i = mod(i, this.n); return [this.x[i] + this.tz[i] * d, this.y[i] - d * this.b[i] + up, this.z[i] - this.tx[i] * d]; }
  // walking distance from a to b along the road, shortest way, signed
  gap(a, b) { let d = mod(b - a, this.len); return d > this.len / 2 ? d - this.len : d; }
}
