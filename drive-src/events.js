// Routes, bots, ghosts and the little things to find in the open world.
import { clamp, lerp, rng, TAU } from './util.js';

// ---------- the list of events ----------
// pay = seconds-of-income multiplier for a win
export const EVENT_DEFS = [
  { id: 'auto', name: 'Autodromo Grand Prix', blurb: 'Three laps of the private circuit. Kerbs, a long straight and a ramp in the pit lane.', road: 'auto', type: 'circuit', laps: 3, f0: 0, pay: 40, tier: 1, tod: 14 },
  { id: 'coast', name: 'Coast Sprint', blurb: 'Flat out along the sea road, over the Long Hop, to the line.', road: 'hwy', type: 'sprint', f0: 0.42, f1: 0.74, pay: 50, tier: 1, tod: 17.5 },
  { id: 'town', name: 'Centro Storico Circuit', blurb: 'Tight street racing round the old town. Three laps, no room for mistakes.', road: 'town', type: 'circuit', laps: 3, f0: 0, pay: 60, tier: 2, tod: 20.5 },
  { id: 'pass', name: 'Passo del Fulmine Climb', blurb: 'Up the mountain pass from the sea to the clouds. Every hairpin counts.', road: 'pass', type: 'sprint', f0: 0, f1: 1, pay: 80, tier: 2, tod: 9 },
  { id: 'rally', name: 'Sterrato del Bosco', blurb: 'Two laps of loose dirt through the pine forest. Slide it.', road: 'rally', type: 'circuit', laps: 2, f0: 0, pay: 100, tier: 3, tod: 11 },
  { id: 'grand', name: 'The Grand Loop', blurb: 'The whole coast, once round the island. The longest race there is.', road: 'hwy', type: 'circuit', laps: 1, f0: 0.27, pay: 160, tier: 3, tod: 6.6 },
];

export const DIFFS = [{ id: 'easy', name: 'Easy', pace: 0.86, mult: 0.6 }, { id: 'norm', name: 'Normal', pace: 0.95, mult: 1 }, { id: 'hard', name: 'Hard', pace: 1.03, mult: 1.6 }];

// ---------- a path along a road ----------
export function buildPath(W, def) {
  const road = W.roads.find(r => r.id === def.road), m = road.m, closed = def.type === 'circuit';
  let idx = [];
  if (closed) { const i0 = Math.floor(def.f0 * m); for (let k = 0; k < m; k++) idx.push((i0 + k) % m); idx.push(idx[0]); }
  else { const i0 = Math.floor(def.f0 * m), i1 = Math.min(m - 1, Math.floor(def.f1 * m)); for (let k = i0; k <= i1; k++) idx.push(k); }
  const n = idx.length, X = new Float32Array(n), Z = new Float32Array(n), Y = new Float32Array(n), S = new Float32Array(n), TX = new Float32Array(n), TZ = new Float32Array(n);
  for (let k = 0; k < n; k++) { const p = road.pts[idx[k]]; X[k] = p.x; Z[k] = p.z; Y[k] = road.ys[idx[k]]; if (k) S[k] = S[k - 1] + Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]); }
  for (let k = 0; k < n; k++) { const a = Math.max(0, k - 1), b = Math.min(n - 1, k + 1); let dx = X[b] - X[a], dz = Z[b] - Z[a]; if (closed && (k === 0 || k === n - 1)) { dx = X[1] - X[n - 2]; dz = Z[1] - Z[n - 2]; } const l = Math.hypot(dx, dz) || 1; TX[k] = dx / l; TZ[k] = dz / l; }
  const P = { road, n, X, Z, Y, S, TX, TZ, len: S[n - 1], closed, laps: closed ? def.laps : 1, hw: road.width / 2, def, v: null };
  // checkpoints along one lap (or the sprint); the last is the finish
  const K = Math.max(4, Math.round(P.len / (def.type === 'circuit' ? 260 : 340)));
  P.K = K; P.cps = [];
  for (let c = 0; c < K; c++) { const s = ((c + 1) / K) * P.len, q = sampleS(P, s, 0); P.cps.push({ x: q.x, z: q.z, y: q.y, yaw: q.yaw, tx: Math.sin(q.yaw), tz: Math.cos(q.yaw) }); }
  P.total = K * P.laps; P.s0 = 0; P.endS = P.len * P.laps;
  if (!closed) { P.s0 = 45; P.endS = P.len; const sp = (P.len - P.s0) / K; P.cps = []; for (let c = 0; c < K; c++) { const q = sampleS(P, P.s0 + (c + 1) * sp, 0); P.cps.push({ x: q.x, z: q.z, y: q.y, yaw: q.yaw, tx: Math.sin(q.yaw), tz: Math.cos(q.yaw) }); } }
  P.seg = (P.endS - P.s0) / P.total;
  return P;
}

// a point at distance s along the path (wrapping for loops), pushed sideways by off metres
export function sampleS(P, s, off, hint) {
  if (P.closed) s = ((s % P.len) + P.len) % P.len; else s = clamp(s, 0, P.len);
  let i = hint != null ? hint : 0;
  if (i >= P.n - 1 || P.S[i] > s) i = 0;
  // walk or binary-search
  if (hint == null || P.S[i + 1] < s) { let lo = 0, hi = P.n - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (P.S[mid] <= s) lo = mid; else hi = mid; } i = lo; }
  const j = Math.min(P.n - 1, i + 1), seg = P.S[j] - P.S[i] || 1, t = clamp((s - P.S[i]) / seg, 0, 1);
  const tx = lerp(P.TX[i], P.TX[j], t), tz = lerp(P.TZ[i], P.TZ[j], t), l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l;
  return { x: lerp(P.X[i], P.X[j], t) + nx * off, z: lerp(P.Z[i], P.Z[j], t) + nz * off, y: lerp(P.Y[i], P.Y[j], t), yaw: Math.atan2(tx, tz), i, s };
}

// the fastest sensible speed at every point: corners limit it, then braking and acceleration are laid over the top
export function buildProfile(P, vmax, aLat, acc, dec) {
  const n = P.n, v = new Float32Array(n), kk = new Float32Array(n), W = 5;
  for (let i = 0; i < n; i++) {
    const a = P.closed ? (i - W + n - 1) % (n - 1) : Math.max(0, i - W), b = P.closed ? (i + W) % (n - 1) : Math.min(n - 1, i + W);
    const h0 = Math.atan2(P.TX[a], P.TZ[a]), h1 = Math.atan2(P.TX[b], P.TZ[b]); let dh = Math.abs(h1 - h0); if (dh > Math.PI) dh = TAU - dh;
    let ds = P.S[b] - P.S[a]; if (ds < 0) ds += P.len; ds = ds || 1; kk[i] = dh / ds;
  }
  for (let i = 0; i < n; i++) v[i] = Math.min(vmax, Math.sqrt(aLat / Math.max(kk[i], 1e-4)));
  const passes = P.closed ? 2 : 1;
  for (let p = 0; p < passes; p++) {
    for (let i = n - 2; i >= 0; i--) { const ds = P.S[i + 1] - P.S[i]; v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * dec * ds)); }
    if (P.closed && p === 0) v[n - 1] = Math.min(v[n - 1], v[0]);
    if (!P.closed) v[0] = Math.min(v[0], 1e9);
    for (let i = 1; i < n; i++) { const ds = P.S[i] - P.S[i - 1]; v[i] = Math.min(v[i], Math.sqrt(v[i - 1] * v[i - 1] + 2 * acc * ds)); }
    if (P.closed) { v[0] = Math.min(v[0], v[n - 1]); }
  }
  if (!P.closed) { v[0] = Math.min(v[0], 4); for (let i = 1; i < n; i++) { const ds = P.S[i] - P.S[i - 1]; v[i] = Math.min(v[i], Math.sqrt(v[i - 1] * v[i - 1] + 2 * acc * ds)); } }
  P.v = v; return v;
}
export function profileTime(P, v) { let t = 0; for (let i = 1; i < P.n; i++) { const ds = P.S[i] - P.S[i - 1], vv = Math.max(3, (v[i] + v[i - 1]) / 2); t += ds / vv; } return t * P.laps + (P.closed ? 3 : 0); }
// reference times for the medals: what a good driver in a quick car manages
export function parTimes(W, def) {
  const P = buildPath(W, def), dirt = P.road.surface === 'dirt';
  const v = buildProfile(P, dirt ? 42 : 66, dirt ? 22 : 38, 17, 30), t = profileTime(P, v);
  return { gold: t * 1040, silver: t * 1140, bronze: t * 1300 }; // in ms, like every other time in the game
}

// ---------- the bots ----------
export class Bot {
  constructor(P, model, o) {
    this.P = P; this.model = model; this.name = o.name; this.skill = o.skill; this.lane = o.lane; this.s = o.s0 || 0; this.v = 0; this.hint = 0; this.x = 0; this.z = 0; this.y = 0; this.yaw = 0; this.pitch = 0; this.pace = 1; this.hit = 0; this.done = false; this.t = 0; this.off = o.lane; this.wspin = 0; this.laneT = Math.random() * 6; this.color = o.color; this.def = o.def;
    this.place(0);
  }
  total() { return this.P.endS; }
  place(dt) {
    const P = this.P, q = sampleS(P, this.s, this.off, this.hint); this.hint = q.i;
    const dyaw = ((q.yaw - this.yaw + Math.PI * 3) % TAU) - Math.PI; this.yaw = dt ? this.yaw + dyaw * Math.min(1, dt * 9) : q.yaw;
    const q2 = sampleS(P, this.s + 3, this.off, q.i);
    this.pitch += (-Math.atan2(q2.y - q.y, 3) - this.pitch) * Math.min(1, (dt || 1) * 8);
    this.x = q.x; this.z = q.z; this.y = dt ? this.y + (q.y - this.y) * Math.min(1, dt * 14) : q.y;
  }
  step(dt, W, rubber, go) {
    const P = this.P;
    if (go && !this.done) {
      const sm = ((this.s % P.len) + P.len) % P.len, qi = sampleS(P, sm, 0, this.hint).i;
      const vt = (P.v[qi] || 20) * this.skill * this.pace * rubber * (this.hit > 0 ? 0.82 : 1), acc = 17, dec = 28;
      this.v += clamp(vt - this.v, -dec * dt, acc * dt); this.s += this.v * dt; this.t += dt;
      if (this.hit > 0) this.hit -= dt;
      if (this.s >= this.total()) { this.done = true; this.s = this.total(); this.finish = this.t; }
    } else if (this.done) { this.v *= Math.exp(-0.5 * dt); this.s += this.v * dt; }
    if (go) { this.laneT += dt; this.off += ((this.lane + Math.sin(this.laneT * 0.35) * 1.3) - this.off) * Math.min(1, dt * 0.8); } else this.off = this.lane;
    this.place(dt);
    const m = this.model.group; m.position.set(this.x, this.y, this.z); m.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    this.wspin = (this.wspin + this.v / this.model.wr * dt) % TAU; for (const w of this.model.wheels) w.spin.rotation.x = this.wspin;
    this.model.setBrake(0);
  }
}

// ---------- ghosts ----------
export const GHOST_HZ = 8;
export class Recorder {
  constructor() { this.a = []; this.t = 0; this.n = 0; }
  start() { this.a = []; this.t = 0; this.n = 0; }
  tick(dt, x, z, yaw) { this.t += dt; while (this.t >= this.n / GHOST_HZ) { this.a.push(Math.round(x * 10), Math.round(z * 10), Math.round(yaw * 100)); this.n++; } }
  data(ms, car, color) { return { v: 1, hz: GHOST_HZ, ms, car, color, p: this.a.slice() }; }
}
export class GhostPlayer {
  constructor(data, model) { this.d = data; this.model = model; this.on = false; this.wspin = 0; this.px = 0; this.pz = 0; }
  pos(t, out) {
    const a = this.d.p, hz = this.d.hz || GHOST_HZ, n = a.length / 3, f = t * hz, i = Math.floor(f);
    if (i >= n - 1) { out.x = a[(n - 1) * 3] / 10; out.z = a[(n - 1) * 3 + 1] / 10; out.yaw = a[(n - 1) * 3 + 2] / 100; out.end = true; return out; }
    if (i < 0) { out.x = a[0] / 10; out.z = a[1] / 10; out.yaw = a[2] / 100; out.end = false; return out; }
    const u = f - i, k = i * 3, k2 = k + 3; out.x = lerp(a[k], a[k2], u) / 10; out.z = lerp(a[k + 1], a[k2 + 1], u) / 10;
    const y0 = a[k + 2] / 100, y1 = a[k2 + 2] / 100; let dy = y1 - y0; dy = ((dy + Math.PI * 3) % TAU) - Math.PI; out.yaw = y0 + dy * u; out.end = false; return out;
  }
  update(t, dt, W) {
    const o = this._o || (this._o = {}); this.pos(t, o);
    const m = this.model.group, y = W.H(o.x, o.z); m.position.set(o.x, y, o.z); m.rotation.set(0, o.yaw, 0, 'YXZ'); m.visible = !o.end || t < this.d.ms / 1000 + 2;
    const sp = Math.hypot(o.x - this.px, o.z - this.pz) / Math.max(dt, 1e-3); this.px = o.x; this.pz = o.z; this.wspin = (this.wspin + sp / this.model.wr * dt) % TAU; for (const w of this.model.wheels) w.spin.rotation.x = this.wspin;
    return o;
  }
}
// quick sanity check used by the client and mirrored on the server
export function ghostOK(d, ms) {
  if (!d || !Array.isArray(d.p) || d.p.length < 12 || d.p.length > 24000 || d.p.length % 3) return false;
  const hz = d.hz || GHOST_HZ, n = d.p.length / 3; if (Math.abs(n / hz - ms / 1000) > 3) return false;
  for (let i = 1; i < n; i++) { const dx = d.p[i * 3] - d.p[i * 3 - 3], dz = d.p[i * 3 + 1] - d.p[i * 3 - 2]; if (Math.hypot(dx, dz) / 10 * hz > 220) return false; }
  return true;
}

// ---------- things to find in the open world ----------
export function buildCollectibles(W) {
  const R = rng(4242), out = { coins: [], traps: [], zones: [], marks: [] };
  const clear = (x, z, r) => { const q = W.near(x, z); return !(q.d < q.hw + r); };
  // 36 coins: strung along the roads, plus some tucked away
  const hwy = W.roads.find(r => r.id === 'hwy'), pass = W.roads.find(r => r.id === 'pass'), auto = W.roads.find(r => r.id === 'auto'), town = W.roads.find(r => r.id === 'town'), rally = W.roads.find(r => r.id === 'rally');
  const onRoad = (road, f, off = 0) => { const i = Math.floor(f * road.m) % road.m, p = road.pts[i], q = road.pts[(i + 1) % road.m], dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz) || 1; return [p.x - dz / l * off, p.z + dx / l * off]; };
  const add = (x, z, tag) => out.coins.push({ x, z, y: W.H(x, z) + 1.3, tag });
  for (let k = 0; k < 8; k++) { const [x, z] = onRoad(hwy, 0.03 + k * 0.12, (k % 2 ? 2 : -2)); add(x, z, 'coast'); }
  for (let k = 0; k < 5; k++) { const [x, z] = onRoad(pass, 0.1 + k * 0.19, 0); add(x, z, 'pass'); }
  for (let k = 0; k < 3; k++) { const [x, z] = onRoad(rally, 0.1 + k * 0.3, 0); add(x, z, 'rally'); }
  for (let k = 0; k < 3; k++) { const [x, z] = onRoad(auto, 0.15 + k * 0.3, 0); add(x, z, 'auto'); }
  for (let k = 0; k < 3; k++) { const [x, z] = onRoad(town, 0.12 + k * 0.3, 0); add(x, z, 'town'); }
  // tucked away: hills, beaches and the pier
  let tries = 0; while (out.coins.length < 36 && tries++ < 3000) { const a = R() * TAU, r = 250 + R() * 1300, x = Math.cos(a) * r, z = Math.sin(a) * r, h = W.H(x, z); if (h < 3 || h > 120 || !clear(x, z, 14)) continue; add(x, z, 'wild'); }
  // speed traps
  const T = [[hwy, 0.06, 'Harbour Trap'], [hwy, 0.31, 'Cypress Trap'], [hwy, 0.58, 'Lighthouse Trap'], [hwy, 0.87, 'Sunset Trap'], [pass, 0.42, 'Pass Trap'], [auto, 0.3, 'Pit Straight']];
  for (const [road, f, name] of T) { const i = Math.floor(f * road.m), p = road.pts[i], q = road.pts[i + 1], dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz); out.traps.push({ id: 't' + out.traps.length, name, x: p.x, z: p.z, y: road.ys[i], tx: dx / l, tz: dz / l, hw: road.width / 2 }); }
  // drift zones: flat open ground clear of the roads
  const flat = (cx, cz, R0, need) => { let best = null, bs = -1; for (let t = 0; t < 400; t++) { const a = R() * TAU, r = Math.sqrt(R()) * R0, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, h = W.H(x, z); let ok = true, mn = 1e9; for (let k = 0; k < 8; k++) { const hh = W.H(x + Math.cos(k * 0.785) * need, z + Math.sin(k * 0.785) * need); if (Math.abs(hh - h) > 1.3) ok = false; const q = W.near(x + Math.cos(k * 0.785) * need, z + Math.sin(k * 0.785) * need); mn = Math.min(mn, q.d - q.hw); } if (!ok) continue; const sc = mn; if (sc > bs && h > 3) { bs = sc; best = [x, z]; } } return best; };
  const spots = [[W.AUTO.x, W.AUTO.z, 150, 36, 'Infield Skidpad'], [W.TOWN.x + 120, W.TOWN.z - 20, 240, 26, 'Piazza Drift'], [W.AUTO.x - 140, W.AUTO.z + 380, 300, 28, 'Harbour Lot']];
  for (const [cx, cz, R0, rad, name] of spots) { const p = flat(cx, cz, R0, rad); if (p) out.zones.push({ id: 'z' + out.zones.length, name, x: p[0], z: p[1], r: rad, y: W.H(p[0], p[1]) }); }
  for (const l of W.items.land || []) out.marks.push({ id: l.id, name: l.name, x: l.x, z: l.z });
  return out;
}
