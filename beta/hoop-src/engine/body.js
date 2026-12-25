// Builds a player: one smooth mesh lofted around a skeleton, dressed from a "look". Everything is drawn in the bind pose
// (standing, arms down, facing +Z, feet at y=0) and bent by the bone matrices in pose.js. x>0 is the player's left.
import { THREE, TAU, clamp, lerp, tex, col } from '../util.js';
import { playerMat, inkMat, BONES } from '../shaders/toon.js';
export const B = { pelvis: 0, spine: 1, chest: 2, neck: 3, head: 4, uaL: 5, uaR: 6, faL: 7, faR: 8, haL: 9, haR: 10, thL: 11, thR: 12, shL: 13, shR: 14, ftL: 15, ftR: 16, toL: 17, toR: 18, tail: 19 };
export const J = { pelvis: [0, 1.04, 0], spine: [0, 1.14, 0], chest: [0, 1.34, 0], neck: [0, 1.62, -0.012], head: [0, 1.72, 0.005], sh: [0.205, 1.565, -0.005], el: [0.205, 1.255, -0.005], wr: [0.205, 0.975, -0.005], hip: [0.1, 1.0, 0], kn: [0.1, 0.535, 0], an: [0.1, 0.095, -0.01], toe: [0.1, 0.03, 0.13], tail: [0, 1.76, -0.1] };
export const LEN = { ua: 0.31, fa: 0.28, th: 0.465, sh: 0.44 };
// palette slots: 0 picture (kit), 1 skin, 2 hair, 3 trim, 4 sock, 5 sock stripe, 6 sleeve, 7 band, 8 shoe, 9 shoe accent, 10 sole, 11 gold, 12 dark, 13 face, 14 lace
class Loft {
  constructor() { this.p = []; this.n = []; this.uv = []; this.id = []; this.bi = []; this.bw = []; this.ix = []; }
  v(p, n, uv, id, b) { this.p.push(...p); this.n.push(...n); this.uv.push(...uv); this.id.push(id); const i = [0, 0, 0, 0], w = [0, 0, 0, 0]; b.forEach(([k, x], j) => { i[j] = k; w[j] = x; }); this.bi.push(...i); this.bw.push(...w); return this.id.length - 1; }
  // rings: {c:[x,y,z], a radius x, b radius z, sq squareness, id, w weights, u:[u0,u1], v, ax: axes} joined into a skin
  tube(rings, N = 18, o = {}) {
    const start = this.id.length, R = rings.length; const P = [];
    for (let i = 0; i < R; i++) { const r = rings[i], X = r.X || [1, 0, 0], Z = r.Z || [0, 0, 1], row = []; for (let j = 0; j <= N; j++) { const t = j / N * TAU + (o.off || 0), q = r.sq || 1, cs = Math.cos(t), sn = Math.sin(t), ca = Math.sign(cs) * Math.abs(cs) ** q * r.a * (r.fn ? r.fn(t) : 1), sa = Math.sign(sn) * Math.abs(sn) ** q * r.b * (r.fn ? r.fn(t) : 1); row.push([r.c[0] + X[0] * ca + Z[0] * sa, r.c[1] + X[1] * ca + Z[1] * sa, r.c[2] + X[2] * ca + Z[2] * sa]); } P.push(row); }
    for (let i = 0; i < R; i++) for (let j = 0; j <= N; j++) {
      const r = rings[i], a = P[Math.min(R - 1, i + 1)][j], b = P[Math.max(0, i - 1)][j], c = P[i][(j + 1) % N], d = P[i][(j - 1 + N) % N];
      let n = cross(sub(a, b), sub(c, d)); if (len(n) < 1e-9) n = sub(P[i][j], r.c); const m = sub(P[i][j], r.c); if (o.flip ? dot(n, m) > 0 : (dot(n, m) < 0 && len(m) > 1e-5)) n = n.map(x => -x);
      if (r.a < 1e-3) n = i === 0 ? sub(r.c, rings[1].c) : sub(r.c, rings[R - 2].c); n = nrm(n);
      const u = r.u || [0, 0]; this.v(P[i][j], n, [lerp(u[0], u[1], j / N), r.v ?? 0], r.id ?? o.id ?? 1, r.w || o.w);
    }
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < N; j++) { const a = start + i * (N + 1) + j, b = a + 1, c = a + N + 1, d = c + 1; const nn = cross(sub(P[i + 1][j], P[i][j]), sub(P[i][j + 1], P[i][j])), out = [this.n[a * 3], this.n[a * 3 + 1], this.n[a * 3 + 2]]; let f = dot(nn, out); if (Math.abs(f) < 1e-12) f = dot(cross(sub(P[i + 1][j], P[i][j + 1]), sub(P[i + 1][j + 1], P[i][j])), [this.n[c * 3], this.n[c * 3 + 1], this.n[c * 3 + 2]]); f > 0 ? this.ix.push(a, c, b, b, c, d) : this.ix.push(a, b, c, b, d, c); }
  }
  // a rounded blob
  ball(c, r, id, w, N = 14, o = {}) { const R = []; const M = Math.max(6, N * 0.7 | 0); for (let i = 0; i <= M; i++) { const a = i / M * Math.PI, y = Math.cos(a), s = Math.sin(a); R.push({ c: [c[0], c[1] + y * r[1], c[2]], a: s * r[0], b: s * r[2], id, w, fn: o.fn ? t => o.fn(t, a) : null }); } this.tube(R, N); }
  // a round string of points
  rope(pts, rad, id, w, N = 8) { const n = pts.length; this.tube(pts.map((p, i) => { const d = nrm(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])); let X = nrm(cross(d, Math.abs(d[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0])); const Z = cross(X, d), r = (typeof rad === 'function' ? rad(i / (n - 1)) : rad) * (i === 0 || i === n - 1 ? 0.01 : 1); return { c: p, a: r, b: r, X, Z, id, w: typeof w === 'function' ? w(i / (n - 1), p) : w }; }), N); }
  geo() { const g = new THREE.BufferGeometry(), f = (k, a, s) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), s)); f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.uv, 2); f('pid', this.id, 1); f('bi', this.bi, 4); f('bw', this.bw, 4); g.setIndex(this.ix); return g; }
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), nrm = a => { const l = len(a) || 1; return a.map(x => x / l); };
const bl = (a, b, k) => k <= 0 ? [[a, 1]] : k >= 1 ? [[b, 1]] : [[a, 1 - k], [b, k]];
export { Loft };

export const SKINS = ['#f3c8a2', '#e2a878', '#c4824f', '#9a5d36', '#74432a', '#4f2c1e'];
export const HAIRC = ['#1a1214', '#4a2a1a', '#8a5a2a', '#d8a848', '#c9252b', '#2f7dff', '#5fd06a', '#e85aa8', '#f2efe6'];
export const HAIRS = ['mohawk', 'afro', 'braids', 'locs', 'fade', 'bun', 'curls', 'bald'];
export const PATTERNS = ['plain', 'stripes', 'checks', 'flames', 'camo', 'stars', 'waves', 'pizza'];

export function buildBody(look) {
  const L = new Loft(), m = look.mass ?? 1, sl = look;
  const S = [[1, B.uaL, B.faL, B.haL, B.thL, B.shL, B.ftL, B.toL], [-1, B.uaR, B.faR, B.haR, B.thR, B.shR, B.ftR, B.toR]];
  // torso and vest in one: the armholes and neckline are painted as skin in the kit picture
  const T = [[0.905, 0.176, 0.134, 0, B.pelvis, B.pelvis, 0], [0.91, 0.19, 0.147, 0.0, B.pelvis, B.pelvis, 0], [0.98, 0.184, 0.141, 0, B.pelvis, B.pelvis, 0], [1.05, 0.176, 0.133, 0.002, B.pelvis, B.spine, 0.3], [1.13, 0.168, 0.122, 0.006, B.pelvis, B.spine, 0.8], [1.22, 0.17, 0.121, 0.01, B.spine, B.chest, 0.3], [1.31, 0.184, 0.129, 0.012, B.spine, B.chest, 0.8], [1.4, 0.2, 0.137, 0.012, B.chest, B.chest, 0], [1.48, 0.208, 0.133, 0.004, B.chest, B.chest, 0], [1.545, 0.205, 0.114, -0.006, B.chest, B.chest, 0], [1.59, 0.183, 0.092, -0.012, B.chest, B.chest, 0], [1.62, 0.132, 0.076, -0.014, B.chest, B.chest, 0], [1.645, 0.086, 0.068, -0.014, B.chest, B.neck, 0.4], [1.672, 0.06, 0.06, -0.012, B.chest, B.neck, 0.8]];
  L.tube(T.map(([y, a, b, z, b0, b1, k], i) => ({ c: [0, y, z], a: a * lerp(1, m, 0.8), b: b * lerp(1, m, 0.9), sq: 0.86, id: 0, w: bl(b0, b1, k), u: [0.5, 0], v: 1 - clamp((y - 0.9) / 0.78) * 0.98 - 0.01 })), 32, { off: -Math.PI / 2 });
  // neck and head
  L.tube([[1.6, 0.06], [1.66, 0.055], [1.72, 0.054], [1.77, 0.05]].map(([y, r], i) => ({ c: [0, y, -0.012 + i * 0.004], a: r * lerp(1, m, 0.5), b: r, id: 1, w: bl(B.neck, B.head, i / 3) })), 14);
  { const s0 = L.id.length; head(L, look); hair(L, look); const HS = look.big ? 2.35 : HS1, y0 = look.big ? 1.665 : 1.7; for (let i = s0; i < L.id.length; i++) { L.p[i * 3] *= HS; L.p[i * 3 + 1] = y0 + (L.p[i * 3 + 1] - 1.7) * HS; L.p[i * 3 + 2] *= HS; } }
  for (const [s, ua, fa, ha, th, sh, ft, to] of S) {
    const x = J.sh[0] * s * lerp(1, m, 0.45), sleeve = sl.sleeve === 3 || (sl.sleeve === 1 && s > 0) || (sl.sleeve === 2 && s < 0), aw = y => y > 1.32 ? [[ua, 1]] : y > 1.19 ? bl(ua, fa, (1.32 - y) / 0.13) : [[fa, 1]];
    const arm = [[1.625, 0.004], [1.615, 0.035], [1.585, 0.056], [1.545, 0.062], [1.49, 0.057], [1.43, 0.053], [1.37, 0.049], [1.31, 0.043], [1.27, 0.040], [1.235, 0.041], [1.18, 0.044], [1.13, 0.041], [1.06, 0.033], [1.0, 0.027], [0.965, 0.026]];
    L.tube(arm.map(([y, r]) => ({ c: [x, y, -0.005], a: r * m, b: r * m * 1.06, id: sleeve && y < 1.46 && y > 0.99 ? 6 : 1, w: aw(y) })), 14);
    if (sleeve) L.tube([[1.475, 0.0565], [1.465, 0.0595], [1.445, 0.0595], [1.435, 0.056]].map(([y, r]) => ({ c: [x, y, -0.005], a: r * m, b: r * m * 1.05, id: 7, w: [[ua, 1]] })), 14);
    if (sl.bands === 3 || (sl.bands === 1 && s > 0) || (sl.bands === 2 && s < 0)) L.tube([[1.045, 0.034], [1.04, 0.04], [0.995, 0.039], [0.99, 0.03]].map(([y, r]) => ({ c: [x, y, -0.005], a: r * m, b: r * m, id: 7, w: [[fa, 1]] })), 14);
    hand(L, x, s, ha, m);
    // legs: thigh, knee, calf
    const lx = J.hip[0] * s, lw = y => y > 0.6 ? [[th, 1]] : y > 0.47 ? bl(th, sh, (0.6 - y) / 0.13) : [[sh, 1]], tights = sl.tights === 3 || (sl.tights === 1 && s > 0) || (sl.tights === 2 && s < 0);
    const leg = [[0.95, 0.088], [0.86, 0.083], [0.76, 0.074], [0.66, 0.064], [0.6, 0.059], [0.545, 0.058], [0.5, 0.053], [0.45, 0.053], [0.39, 0.058], [0.33, 0.055], [0.26, 0.044], [0.2, 0.036], [0.13, 0.034], [0.09, 0.036]];
    L.tube(leg.map(([y, r]) => ({ c: [lx, y, y < 0.47 && y > 0.2 ? -0.012 : y > 0.5 && y < 0.62 ? 0.006 : 0], a: r * m, b: r * m * 1.05, id: tights && y > 0.24 ? 6 : 1, w: lw(y) })), 14);
    const sk = sl.sock === 2 ? 0.44 : sl.sock === 0 ? 0.2 : 0.31; // crew socks with a stripe
    L.tube([[sk, 0.05], [sk - 0.005, 0.0605], [sk - 0.03, 0.0605], [sk - 0.032, 0.0595], [sk - 0.05, 0.0585], [sk - 0.052, 0.058], [0.2, 0.0435], [0.12, 0.041]].map(([y, r], i) => ({ c: [lx, y, y > 0.2 ? -0.011 : 0], a: r * m * (sk > 0.4 ? 0.98 : sk < 0.25 ? 0.8 : 1), b: r * m * 1.05 * (sk < 0.25 ? 0.82 : 1), id: i === 3 || i === 4 ? 5 : 4, w: [[sh, 1]] })), 14);
    // one leg of the shorts, cut wide, with a hem
    const pw = y => y > 0.96 ? [[B.pelvis, 0.75], [th, 0.25]] : y > 0.86 ? [[B.pelvis, 0.3], [th, 0.7]] : [[th, 1]];
    const sh_ = [[1.075, 0.06, 0.1], [1.06, 0.092, 0.122], [1.0, 0.106, 0.13], [0.92, 0.111, 0.129], [0.82, 0.114, 0.127], [0.72, 0.12, 0.129], [0.625, 0.127, 0.134], [0.62, 0.122, 0.129], [0.66, 0.1, 0.106], [0.7, 0.05, 0.05]];
    L.tube(sh_.map(([y, a, b], i) => ({ c: [lx * (y > 0.98 ? 0.72 : y > 0.9 ? 0.9 : 1.04), y, 0], a: a * lerp(1, m, 0.8), b: b * lerp(1, m, 0.8), id: i > 6 ? 12 : 0, w: pw(y), u: s > 0 ? [0.75, 0.5] : [1, 0.75], v: 1 - clamp((y - 0.62) / 0.46), fn: y < 0.8 ? t => 1 + 0.035 * Math.sin(t * 5 + s) * (0.8 - y) * 5 : null })), 24, { off: -Math.PI / 2 });
    { const s0 = L.id.length; shoe(L, lx, s, sh, ft, to); for (let i = s0; i < L.id.length; i++) { L.p[i * 3] = lx + (L.p[i * 3] - lx) * 1.12; L.p[i * 3 + 2] *= 1.14; if (L.p[i * 3 + 1] < 0.13) L.p[i * 3 + 1] *= 1.06; } }
  }
  if (sl.chain) { const n = 26, pts = []; for (let i = 0; i <= n; i++) { const a = -0.42 * Math.PI + i / n * TAU * 0.92; pts.push([Math.sin(a + Math.PI * 0.5 - 0.0) * 0.088, 1.6 - 0.095 * Math.max(0, Math.cos(a + Math.PI * 0.5 - Math.PI / 2 - 0.0)) - 0.0, 0.0]); }
    const c = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU, f = (1 + Math.cos(a)) / 2; c.push([Math.sin(a) * 0.092, 1.622 - f * f * 0.135, -0.062 + f * 0.196]); }
    L.rope(c, 0.0085, 11, [[B.chest, 1]], 8); L.ball([0, 1.462, 0.143], [0.026, 0.03, 0.012], 11, [[B.chest, 1]], 10); }
  return L.geo();
}
function hand(L, x, s, b, m) {
  const w = [[b, 1]], y0 = 0.965;
  L.tube([[y0 + 0.02, 0.02, 0.026], [y0, 0.022, 0.03], [y0 - 0.04, 0.021, 0.043], [y0 - 0.085, 0.018, 0.044], [y0 - 0.1, 0.012, 0.036], [y0 - 0.104, 0.001, 0.001]].map(([y, a, c]) => ({ c: [x, y, 0.0], a: a * m, b: c * m, id: 1, w })), 12);
  for (let i = 0; i < 4; i++) { const z = -0.031 + i * 0.0205, l = [0.066, 0.082, 0.086, 0.074][i], k = -s; L.rope([[x, y0 - 0.085, z], [x, y0 - 0.1, z * 1.05], [x + k * 0.006, y0 - 0.1 - l * 0.5, z * 1.15], [x + k * 0.018, y0 - 0.1 - l * 0.9, z * 1.2], [x + k * 0.021, y0 - 0.1 - l, z * 1.2]], 0.0108 * m, 1, w, 7); }
  L.rope([[x, y0 - 0.02, 0.025], [x - s * 0.005, y0 - 0.04, 0.046], [x - s * 0.013, y0 - 0.075, 0.064], [x - s * 0.018, y0 - 0.1, 0.066]], 0.0125 * m, 1, w, 7);
}
function shoe(L, x, s, sh, ft, to) {
  // slices from heel to toe: z, half width, top height, sole height
  const Z = [[-0.098, 0.004, 0.05, 0.02], [-0.092, 0.032, 0.095, 0.034], [-0.07, 0.045, 0.125, 0.036], [-0.03, 0.047, 0.135, 0.034], [0.02, 0.046, 0.125, 0.032], [0.07, 0.049, 0.103, 0.032], [0.12, 0.054, 0.085, 0.032], [0.165, 0.054, 0.074, 0.031], [0.2, 0.045, 0.062, 0.031], [0.222, 0.025, 0.05, 0.03], [0.228, 0.003, 0.038, 0.028]];
  const wt = z => z > 0.16 ? [[to, 1]] : z > 0.09 ? bl(ft, to, (z - 0.09) / 0.07) : [[ft, 1]];
  const off = 0.006 * s;
  L.tube(Z.map(([z, w, h, b]) => ({ c: [x + off * clamp(z * 10), (h + b) / 2, z], a: w, b: (h - b) / 2 + 0.004, X: [1, 0, 0], Z: [0, 1, 0], sq: 0.82, id: z > 0.1 && z < 0.19 ? 9 : 8, w: wt(z) })), 18);
  L.tube(Z.map(([z, w, h, b]) => ({ c: [x + off * clamp(z * 10), b / 2 + 0.002, z * 1.03], a: w * 1.13, b: b / 2, X: [1, 0, 0], Z: [0, 1, 0], sq: 0.5, id: 10, w: wt(z) })), 16);
  // high collar, tongue, laces and a swoosh of colour on each side
  L.tube([[0.09, 0.044, 0.056], [0.14, 0.045, 0.054], [0.185, 0.046, 0.053], [0.2, 0.049, 0.056], [0.207, 0.046, 0.053], [0.203, 0.038, 0.044]].map(([y, a, b], i) => ({ c: [x, y, -0.018 + (y - 0.1) * 0.05], a, b, id: i > 2 ? 9 : 8, w: y > 0.15 ? [[ft, 0.45], [sh, 0.55]] : [[ft, 1]] })), 16);
  L.rope([[x, 0.115, 0.055], [x, 0.145, 0.042], [x, 0.19, 0.037], [x, 0.225, 0.042], [x, 0.232, 0.044]], 0.021, 9, [[ft, 0.7], [sh, 0.3]], 8);
  for (let i = 0; i < 4; i++) { const z = 0.045 + i * 0.022, y = 0.128 - i * 0.0105; L.rope([[x - 0.028, y - 0.008, z], [x - 0.012, y + 0.004, z], [x + 0.012, y + 0.004, z], [x + 0.028, y - 0.008, z]], 0.0048, 14, [[ft, 1]], 6); }
  for (const k of [-1, 1]) L.rope([[x + k * 0.043, 0.088, -0.06], [x + k * 0.0485, 0.062, -0.01], [x + k * 0.05, 0.07, 0.04], [x + k * 0.043, 0.098, 0.075]], 0.0075, 9, [[ft, 1]], 6);
}
const HC = [0, 1.822, 0.012], HS1 = 1.1;
function headR(y) { // half width and depth at height y (-1 chin .. 1 crown)
  const k = Math.sqrt(Math.max(0, 1 - y * y)); return y < 0 ? [k ** 0.72 * lerp(0.082, 0.066, (-y) ** 1.6), k ** 0.62 * lerp(0.1, 0.094, -y)] : [k ** 0.95 * 0.0835, k ** 0.9 * 0.103];
}
function head(L, look) {
  const R = [], M = 20; for (let i = 0; i <= M; i++) { const y = Math.cos(i / M * Math.PI), [a, b] = headR(y); R.push({ c: [HC[0], HC[1] + y * 0.122, HC[2] + (y < -0.3 ? 0.012 * (-y - 0.3) : 0)], a: Math.max(a, 0.0006), b: Math.max(b, 0.0006), id: 13, w: [[B.head, 1]] }); }
  const s0 = L.id.length; L.tube(R, 28);
  // face picture on the front half, plain skin elsewhere
  for (let i = s0; i < L.id.length; i++) { const x = L.p[i * 3], y = L.p[i * 3 + 1] - HC[1], z = L.p[i * 3 + 2]; if (z > 0.02) { L.id[i] = 0; } else L.id[i] = 1; L.uv[i * 2] = 0.515 + clamp((-x / 0.09 + 1) / 2) * 0.2; L.uv[i * 2 + 1] = 1.5; L.uv[i * 2 + 1] = 0; faceUV(L, i, x, y); }
  // the nose: a slim bridge and a small tip that only just stands off the face
  const n0 = L.id.length; L.rope([[0, HC[1] + 0.012, 0.1075], [0, HC[1] - 0.002, 0.1115], [0, HC[1] - 0.016, 0.1165], [0, HC[1] - 0.0235, 0.1145], [0, HC[1] - 0.026, 0.108]], t => lerp(0.0055, 0.0098, Math.sin(clamp(t * 1.12) * Math.PI) ** 0.8), 1, [[B.head, 1]], 10);
  // shaded as part of the face, so neither the outline nor the rim light draws a ring around it
  for (let i = n0; i < L.id.length; i++) { const v = nrm([L.n[i * 3] * 0.55, L.n[i * 3 + 1] * 0.3, Math.max(0.15, L.n[i * 3 + 2]) * 0.4 + 0.75]); for (let k = 0; k < 3; k++) L.n[i * 3 + k] = v[k]; }
  for (const s of [-1, 1]) L.ball([s * 0.0835, HC[1] - 0.005, 0.0], [0.012, 0.028, 0.019], 1, [[B.head, 1]], 10);
}
// the bottom strip of the kit picture holds the face
function faceUV(L, i, x, y) { L.uv[i * 2] = 0.25 + (-x / 0.2) * 0.25; L.uv[i * 2 + 1] = 0.0 + (y + 0.135) / 0.27; L.face = L.face || []; L.face.push(i); }
function hair(L, look) {
  const h = look.hair, w = [[B.head, 1]], top = HC[1] + 0.122, cap = (up0, thick, id = 2, front = 0.35) => { const up = Math.min(up0, -0.42); // a shell over the skull down to a hairline
    const R = [], N = 12; for (let i = 0; i <= N; i++) { const y = lerp(1, up, i / N), [a, b] = headR(y), k = i === N ? 0.96 : 1; R.push({ c: [0, HC[1] + y * 0.122 + thick * Math.max(0, y) * 0.9 - 0.0, HC[2] - 0.006], a: Math.max(0.0006, (a + thick) * k), b: Math.max(0.0006, (b + thick) * k), id, w, fn: null }); }
    const s0 = L.id.length; L.tube(R, 26); for (let i = s0; i < L.id.length; i++) { const z = L.p[i * 3 + 2], y = L.p[i * 3 + 1]; if (z > -0.045) { const lim = HC[1] + (z > 0.03 ? front * 0.122 * 1.6 * clamp((z - 0.03) / 0.05) : lerp(-0.042, 0, clamp((z + 0.045) / 0.075))); if (y < lim) { L.p[i * 3 + 1] = lim; const yy = clamp((lim - HC[1]) / 0.122, -1, 0.99), [a, b] = headR(yy), x = L.p[i * 3], ang = Math.atan2(z - HC[2], x); L.p[i * 3] = Math.cos(ang) * (a + thick * 0.4); L.p[i * 3 + 2] = HC[2] + Math.sin(ang) * (b + thick * 0.4); } } } };
  if (h === 'bald') return hb();
  if (h === 'fade') cap(0.15, 0.007);
  if (h === 'mohawk') { cap(0.25, 0.003, 12); for (let i = 0; i < 9; i++) { const a = lerp(-0.62, 1.95, i / 8), r = 0.112, y = HC[1] + Math.cos(a - 0.35) * r * 1.06, z = HC[2] - Math.sin(a - 0.35) * r * 0.96, l = lerp(0.085, 0.135, Math.sin(i / 8 * Math.PI)), dy = Math.cos(a - 0.45), dz = -Math.sin(a - 0.45); L.tube([0, 0.25, 0.6, 0.88, 1].map(k => ({ c: [0, y + dy * l * k - 0.004, z + dz * l * k - k * k * 0.02], a: lerp(0.022, 0.0015, k ** 1.4), b: lerp(0.029, 0.001, k ** 1.6), X: [1, 0, 0], Z: [0, dz, -dy], id: 2, w: k > 0.5 && i > 5 ? [[B.head, 0.5], [B.tail, 0.5]] : w })), 10); } }
  if (h === 'afro') { cap(0.1, 0.014, 2, 0.42); const s0 = L.id.length; L.ball([0, HC[1] + 0.078, HC[2] - 0.03], [0.152, 0.13, 0.14], 2, w, 30, { fn: (t, a) => 1 + 0.03 * Math.sin(t * 9 + a * 11) * Math.sin(a * 13) }); for (let i = s0; i < L.id.length; i++) { const y = L.p[i * 3 + 1] - HC[1]; if (y < 0.075 && L.p[i * 3 + 2] > 0.02) { const k = clamp((0.075 - y) / 0.05); L.p[i * 3 + 2] = lerp(L.p[i * 3 + 2], Math.min(L.p[i * 3 + 2], 0.03), k); } } }
  if (h === 'curls') { cap(0.35, 0.012); for (let i = 0; i < 46; i++) { const u = (i * 0.618) % 1, a = u * TAU, y = 0.42 + ((i * 7) % 46) / 46 * 0.58, [ra, rb] = headR(y); if (Math.sin(a) > 0.55 && y < 0.6) continue; L.ball([Math.cos(a) * (ra + 0.018), HC[1] + y * 0.135 + 0.012, HC[2] + Math.sin(a) * (rb + 0.014)], [0.027, 0.026, 0.027], 2, w, 8); } }
  if (h === 'bun') { cap(0.2, 0.009); L.ball([0, top + 0.022, HC[2] - 0.055], [0.05, 0.046, 0.05], 2, w, 14); L.rope(Array.from({ length: 13 }, (_, i) => [Math.cos(i / 12 * TAU) * 0.03, top + 0.0, HC[2] - 0.05 + Math.sin(i / 12 * TAU) * 0.03]), 0.008, 7, w, 6); }
  if (h === 'braids' || h === 'locs') {
    cap(0.18, h === 'locs' ? 0.012 : 0.004, h === 'locs' ? 2 : 12); const loc = h === 'locs', n = loc ? 24 : 9;
    if (!loc) for (let i = 0; i < n; i++) { const x = lerp(-0.068, 0.068, i / (n - 1)), pts = []; for (let k = 0; k <= 9; k++) { const a = lerp(-0.9, 1.75, k / 9), sx = Math.sqrt(Math.max(0.02, 1 - (x / 0.088) ** 2)); pts.push([x * (1 - 0.12 * Math.max(0, k - 5) / 4), HC[1] + Math.cos(a) * 0.129 * sx, HC[2] - Math.sin(a) * 0.111 * sx]); } const e = pts[9]; for (let k = 1; k <= 5; k++) pts.push([e[0] * (1 + k * 0.03), e[1] - k * 0.034, e[2] - 0.012 - k * 0.004]); L.rope(pts, t => 0.0098 + 0.0022 * Math.sin(t * 60), 2, t => t > 0.6 ? bl(B.head, B.tail, (t - 0.6) / 0.3) : w, 7); }
    else for (let i = 0; i < n; i++) { const a = lerp(-0.2, Math.PI + 0.2, i / (n - 1)) + Math.PI, row = i % 3, y0 = [0.95, 0.7, 0.45][row], [ra, rb] = headR(y0), ca = Math.cos(a), sa = Math.sin(a), l = 0.17 + (i * 37 % 10) * 0.008, x0 = ca * ra, z0 = HC[2] + sa * rb; L.rope([[x0, HC[1] + y0 * 0.126, z0], [ca * (ra + 0.03), HC[1] + y0 * 0.12, HC[2] + sa * (rb + 0.03)], [ca * 0.108, HC[1] + 0.02, HC[2] + sa * 0.122], [ca * 0.112, HC[1] - l * 0.5, HC[2] + sa * 0.124], [ca * 0.108, HC[1] - l, HC[2] + sa * 0.12]], t => lerp(0.0165, 0.012, t), 2, t => bl(B.head, B.tail, (t - 0.35) / 0.5), 8); }
  }
  hb();
  function hb() { if (!look.headband) return; const R = [0.36, 0.38, 0.56, 0.58].map((y, i) => { const [a, b] = headR(y), t = i === 0 || i === 3 ? 0.004 : (h === 'afro' || h === 'locs' || h === 'curls' ? 0.022 : 0.012); return { c: [0, HC[1] + y * 0.122, HC[2]], a: a + t, b: b + t, id: 7, w }; }); if (h !== 'afro') L.tube(R, 24); }
}

// the kit picture: vest on the left half, shorts on the right half, face underneath
export function kitTexture(look) {
  return tex(1024, 1024, (g, W, H) => {
    const K = 640, skin = look.skin, a = look.kit[0], b = look.kit[1], c = look.kit[2] || '#fff8ea';
    g.fillStyle = a; g.fillRect(0, 0, W, K);
    // vest, 512 wide: back centre at x=0, front centre at x=256 (wraps round)
    const X = u => u * 512, Y = y => (y - 0.9) / 0.78 * K, yy = y => K - Y(y);
    const art = (cx, front) => { g.save(); g.translate(cx, 0); g.fillStyle = b; if (look.vest === 1) { g.beginPath(); g.moveTo(-120, yy(1.5)); g.lineTo(120, yy(1.32)); g.lineTo(120, yy(1.24)); g.lineTo(-120, yy(1.42)); g.fill(); } else if (look.vest === 2) { for (let i = -3; i < 4; i++) g.fillRect(i * 34 - 5, yy(1.62), 10, K); } else if (look.vest === 3) { g.fillRect(-128, yy(1.2), 256, yy(1.05) - yy(1.2)); }
      g.font = "400 " + (front ? 150 : 190) + "px Anton, Impact, sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = b; g.fillStyle = c; const s = String(look.num), y = yy(front ? 1.235 : 1.29); g.save(); g.scale(0.78, 1); g.strokeText(s, 0, y); g.fillText(s, 0, y); g.restore();
      g.font = "400 44px Anton, Impact, sans-serif"; g.lineWidth = 7; const nm = (front ? look.team : look.name || '').toUpperCase().slice(0, 11); g.save(); const w = g.measureText(nm).width; const k = Math.min(0.85, 170 / Math.max(1, w)); g.scale(k, 1); g.strokeText(nm, 0, yy(front ? 1.372 : 1.44)); g.fillText(nm, 0, yy(front ? 1.372 : 1.44)); g.restore(); g.restore(); };
    art(0, false); art(512, false); art(256, true);
    // skin where the vest is cut away: two armholes and the neck
    for (const u of [128, 384]) { g.fillStyle = b; g.beginPath(); g.ellipse(u, yy(1.56), 72, 118, 0, 0, TAU); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(u, yy(1.565), 60, 108, 0, 0, TAU); g.fill(); }
    for (const [u, d] of [[256, 1.5], [0, 1.56], [512, 1.56]]) { g.fillStyle = b; g.beginPath(); g.ellipse(u, yy(1.66), 86, Y(1.66) - Y(d) + 12, 0, 0, TAU); g.fill(); g.fillStyle = skin; g.beginPath(); g.ellipse(u, yy(1.66), 76, Y(1.66) - Y(d), 0, 0, TAU); g.fill(); }
    g.fillStyle = skin; g.fillRect(0, 0, 512, yy(1.625)); g.fillStyle = b; g.fillRect(0, yy(0.935), 512, 40);
    // shorts: two legs of 256, back seam at the edges
    for (const x of [512, 768]) { g.save(); g.beginPath(); g.rect(x, 0, 256, K); g.clip(); pattern(g, look.pat, x, 0, 256, K, look.kit); g.fillStyle = b; g.fillRect(x, K - 44, 256, 44); g.fillStyle = c; g.fillRect(x, K - 52, 256, 8); g.fillStyle = b; g.fillRect(x, 0, 256, 56); g.fillStyle = c; g.fillRect(x + (x === 512 ? 178 : 62), 56, 16, K); g.fillStyle = b; g.fillRect(x + (x === 512 ? 168 : 52), 56, 10, K); g.fillRect(x + (x === 512 ? 194 : 78), 56, 10, K); g.restore(); }
    face(g, 0, K, 512, 384, look);
  });
}
function pattern(g, p, x, y, w, h, [a, b, c]) {
  g.fillStyle = a; g.fillRect(x, y, w, h); g.fillStyle = b; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  if (p === 'stripes') for (let i = 0; i < 9; i++) g.fillRect(x + i * 32 + 4, y, 12, h);
  if (p === 'checks') for (let j = 0; j < 20; j++) for (let i = 0; i < 8; i++) if ((i + j) % 2) g.fillRect(x + i * 32, y + j * 32, 32, 32);
  if (p === 'flames') for (let i = 0; i < 6; i++) { const X = x + i * 48 - 8; g.beginPath(); g.moveTo(X, y + h); g.quadraticCurveTo(X - 14, y + h - 180, X + 26, y + h - 330 - (i % 2) * 70); g.quadraticCurveTo(X + 22, y + h - 190, X + 62, y + h - 150); g.lineTo(X + 62, y + h); g.fill(); }
  if (p === 'camo') for (let i = 0; i < 60; i++) { g.fillStyle = i % 3 ? b : '#00000055'; g.beginPath(); g.ellipse(x + R() * w, y + R() * h, 18 + R() * 34, 10 + R() * 18, R() * 3, 0, TAU); g.fill(); }
  if (p === 'stars') for (let i = 0; i < 26; i++) { const X = x + ((i * 0.38) % 1) * w, Y = y + (i / 26) * h, r = 17; g.beginPath(); for (let k = 0; k < 10; k++) { const t = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r; g.lineTo(X + Math.cos(t) * q, Y + Math.sin(t) * q); } g.fill(); }
  if (p === 'waves') { g.strokeStyle = b; g.lineWidth = 13; for (let j = 0; j < 14; j++) { g.beginPath(); for (let i = 0; i <= w; i += 8) g.lineTo(x + i, y + j * 48 + Math.sin(i / 256 * TAU * 2) * 13); g.stroke(); } }
  if (p === 'pizza') for (let i = 0; i < 22; i++) { const X = x + ((i * 0.41 + 0.08) % 1) * w, Y = y + (i / 22) * h; g.save(); g.translate(X, Y); g.rotate(i * 1.3); g.fillStyle = '#e8b04a'; g.beginPath(); g.moveTo(0, 24); g.lineTo(-17, -14); g.quadraticCurveTo(0, -24, 17, -14); g.fill(); g.fillStyle = '#c9252b'; for (const [q, z] of [[-5, -6], [6, -3], [0, 8]]) { g.beginPath(); g.arc(q, z, 4, 0, TAU); g.fill(); } g.restore(); }
}
function face(g, x, y, w, h, L) {
  g.save(); g.translate(x, y); g.fillStyle = L.skin; g.fillRect(0, 0, 1024, h); g.translate(w / 2, h * 0.5); const s = w / 0.4 , Yk = h / 0.27; g.scale(1, 1);
  const X = m => m * 1280, YY = m => -m * Yk, dk = '#160c12', sh = c => { const k = col(c).multiplyScalar(0.55); return '#' + k.getHexString(); };
  for (const q of [-1, 1]) {
    const ex = X(0.036 * q), ey = YY(0.018);
    g.fillStyle = sh(L.skin); g.beginPath(); g.ellipse(ex, ey - 2, 31, 24, 0, 0, TAU); g.fill();
    g.fillStyle = '#fbf6ee'; g.beginPath(); g.ellipse(ex, ey + 3, 25, 17, q * 0.08, 0, TAU); g.fill();
    g.save(); g.clip(); g.fillStyle = L.eye || '#4a2a16'; g.beginPath(); g.arc(ex - q * 3, ey + 2, 13, 0, TAU); g.fill(); g.fillStyle = dk; g.beginPath(); g.arc(ex - q * 3, ey + 2, 7, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex - q * 3 + 5, ey - 3, 4, 0, TAU); g.fill(); g.restore();
    g.strokeStyle = dk; g.lineCap = 'round'; g.lineWidth = 9; g.beginPath(); g.moveTo(ex - 28, ey + (q > 0 ? -7 : 1)); g.quadraticCurveTo(ex, ey - 21, ex + 28, ey + (q > 0 ? 1 : -7)); g.stroke();
    g.strokeStyle = L.hairc === '#f2efe6' ? '#a8a49a' : L.hair === 'mohawk' ? dk : L.hairc; g.lineWidth = 13; g.beginPath(); g.moveTo(X(0.013 * q), YY(0.04)); g.lineTo(X(0.036 * q), YY(0.052)); g.lineTo(X(0.06 * q), YY(0.043)); g.stroke();
  }
  g.strokeStyle = sh(L.skin); g.lineWidth = 6; g.beginPath(); g.moveTo(-15, YY(-0.032)); g.quadraticCurveTo(0, YY(-0.04), 15, YY(-0.032)); g.stroke();
  const my = YY(-0.064); if (L.beard) { g.fillStyle = L.beard === 2 ? L.hairc : L.hairc + 'aa'; g.beginPath(); g.moveTo(X(-0.075), YY(-0.01)); g.quadraticCurveTo(X(-0.07), YY(-0.12), 0, YY(-0.13)); g.quadraticCurveTo(X(0.07), YY(-0.12), X(0.075), YY(-0.01)); g.quadraticCurveTo(X(0.055), YY(-0.045), X(0.028), YY(-0.043)); g.lineTo(X(-0.028), YY(-0.043)); g.quadraticCurveTo(X(-0.055), YY(-0.045), X(-0.075), YY(-0.01)); g.fill(); g.fillStyle = L.skin; g.beginPath(); g.ellipse(0, my + 2, 36, 15, 0, 0, TAU); g.fill(); }
  g.strokeStyle = dk; g.lineWidth = 8; g.beginPath(); g.moveTo(-28, my - 3); g.quadraticCurveTo(4, my + 11, 30, my - 8); g.stroke(); g.strokeStyle = sh(L.skin); g.lineWidth = 6; g.beginPath(); g.moveTo(-13, my + 19); g.lineTo(13, my + 18); g.stroke();
  if (L.paint) { g.strokeStyle = L.kit[1]; g.lineWidth = 12; for (const q of [-1, 1]) { g.beginPath(); g.moveTo(X(0.024 * q), YY(-0.012)); g.lineTo(X(0.06 * q), YY(-0.006)); g.stroke(); } }
  g.restore();
}
export const LOOK0 = { skin: SKINS[2], hair: 'mohawk', hairc: HAIRC[4], kit: ['#6a4bd8', '#ffb52a', '#fff8ea'], num: 7, team: 'Dueck', name: 'Dueck', vest: 0, pat: 'flames', shoe: ['#fff8ea', '#c9252b', '#fff8ea'], sock: 1, sleeve: 1, bands: 2, chain: 1, headband: 0, tights: 0, beard: 0, paint: 0, mass: 1, h: 1 };
export class Body {
  constructor(look) { this.group = new THREE.Group(); this.mat = playerMat(null); this.ink = inkMat(this.mat); this.bones = this.mat.uniforms.B.value; this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), this.mat); this.hull = new THREE.Mesh(this.mesh.geometry, this.ink); for (const m of [this.mesh, this.hull]) { m.frustumCulled = false; this.group.add(m); } this.shade = new THREE.Mesh(this.mesh.geometry, null); this.dress(look); }
  dress(look) {
    this.look = look = { ...LOOK0, ...look }; const g = buildBody(look), u = g.attributes.uv, id = g.attributes.pid, y = g.attributes.position;
    // kit in the top 640 rows, face in the rows below; pictures are stored upside down for the GPU
    for (let i = 0; i < u.count; i++) { const v = u.getY(i); if (y.getY(i) > 1.69) u.setY(i, (v * 384) / 1024); else if (id.getX(i) === 0) u.setY(i, 1 - v * 640 / 1024); }
    this.mesh.geometry.dispose(); this.mesh.geometry = this.hull.geometry = this.shade.geometry = g; this.mat.uniforms.map.value?.dispose(); this.mat.uniforms.map.value = kitTexture(look);
    const P = this.mat.uniforms.pal.value, set = (i, c) => P[i].set(c), k = look.kit;
    set(1, look.skin); set(2, look.hairc); set(3, k[1]); set(4, look.sockc || '#fff8ea'); set(5, k[0]); set(6, look.sleevec || k[0]); set(7, look.bandc || k[1]); set(8, look.shoe[0]); set(9, look.shoe[1]); set(10, look.shoe[2] || '#fff8ea'); set(11, '#ffc83a'); P[12].set(look.hairc).multiplyScalar(0.35).lerp(new THREE.Color(look.skin), 0.35); set(13, look.skin); set(14, '#fff8ea');
    this.group.scale.setScalar(look.h || 1);
  }
  dispose() { this.mesh.geometry.dispose(); this.mat.uniforms.map.value?.dispose(); this.mat.dispose(); this.ink.dispose(); this.group.removeFromParent(); }
}
