// Moves the skeleton. A pose is a small set of targets (hips, lean, feet, hands); arms and legs are solved from them,
// and every target glides towards its goal, so any move can flow into any other.
import { THREE, clamp, lerp, damp, ease, seg, TAU } from '../util.js';
import { B, J, LEN } from './body.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _a = V(), _b = V(), _c = V(), _d = V(), _x = V(), _y = V(), _z = V(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _t = V();
const BIND = []; { const set = (i, p, s = 1) => { BIND[i] = V(p[0] * s, p[1], p[2]); }; for (const k of ['pelvis', 'spine', 'chest', 'neck', 'head', 'tail']) set(B[k], J[k]); for (const [s, q] of [[1, 'L'], [-1, 'R']]) { set(B['ua' + q], J.sh, s); set(B['fa' + q], J.el, s); set(B['ha' + q], J.wr, s); set(B['th' + q], J.hip, s); set(B['sh' + q], J.kn, s); set(B['ft' + q], J.an, s); set(B['to' + q], J.toe, s); } }

export const NEUTRAL = () => ({ hy: 0.98, hx: 0, hz: 0, hipYaw: 0, hipLean: 0, hipRoll: 0, lean: 0.06, side: 0, twist: 0, look: 0, nod: 0, fl: [0.13, 0, 0.02], fr: [-0.13, 0, -0.02], pl: 0, pr: 0, yl: 0.18, yr: -0.18, hl: [0.3, 0.98, 0.12], hr: [-0.3, 0.98, 0.12], wl: 0, wr: 0, el: 0, er: 0, palmL: 0, palmR: 0 });
const KEYS = Object.keys(NEUTRAL());
// the head and shoulders arrive a touch after the hips
const SLOW = { look: 0.75, nod: 0.9, twist: 1, side: 0.95, lean: 1.05, hipYaw: 1.15 };
export class Rig {
  constructor(bones) { this.b = bones; this.p = NEUTRAL(); this.o = NEUTRAL(); this.v = NEUTRAL(); for (const n of KEYS) this.v[n] = Array.isArray(this.v[n]) ? [0, 0, 0] : 0; this.w = {}; for (const k in B) this.w[k] = new THREE.Matrix4(); this.hand = [V(), V()]; this.tail = V(0, 0, 0); this.tv = V(); this.px = V(); }
  // Follow pose g with weight. Every joint has its own speed: while the target moves smoothly it is matched exactly, and when it
  // jumps to a new pose the joint carries its momentum into it, so moves run into each other instead of snapping.
  to(g, dt, k = 16, kh = k, kf = k) {
    if (dt <= 0) return; const p = this.p, v = this.v, o = this.o; const one = (P, W, O, n, a, w, lim) => { const d = a - O[n], f = Math.abs(d) < lim * dt ? d / dt : 0, e = P[n] - a + f * dt, s = W[n] - f, x = Math.exp(-w * dt), q = (s + w * e) * dt; P[n] = a + (e + q) * x; W[n] = f + (s - w * q) * x; O[n] = a; };
    for (const n of KEYS) { const a = g[n]; if (a === undefined) continue; const h = n === 'hl' || n === 'hr', f = n === 'fl' || n === 'fr', w = (h ? kh * 1.15 : f || n === 'pl' || n === 'pr' ? kf * 1.35 : k * (SLOW[n] || 1.25)); if (Array.isArray(a)) for (let i = 0; i < 3; i++) one(p[n], v[n], o[n], i, a[i], w, h ? 8 : 14); else one(p, v, o, n, a, w, f ? 14 : 9); }
  }
  put(i, m) { const o = BIND[i]; this.b[i].copy(m).multiply(_m.makeTranslation(-o.x, -o.y, -o.z)); }
  // aim a bone whose rest direction is straight down along d, keeping its front towards f
  aim(m, at, d, f) { _y.copy(d).normalize().negate(); _x.crossVectors(_y, f); if (_x.lengthSq() < 1e-6) _x.set(1, 0, 0); _x.normalize(); _z.crossVectors(_x, _y); m.makeBasis(_x, _y, _z).setPosition(at); }
  limb(root, target, l1, l2, pole, mid) { _a.subVectors(target, root); let d = _a.length(); const mx = (l1 + l2) * 0.999; if (d > mx) { _a.multiplyScalar(mx / d); target.copy(root).add(_a); d = mx; } d = Math.max(d, Math.abs(l1 - l2) + 0.02); _a.normalize(); const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), h = Math.sqrt(1 - c * c) * l1; _b.copy(pole).addScaledVector(_a, -pole.dot(_a)); if (_b.lengthSq() < 1e-6) _b.set(0, 0, 1); _b.normalize(); return mid.copy(root).addScaledVector(_a, c * l1).addScaledVector(_b, h); }
  solve(dt) {
    const p = this.p, w = this.w;
    // hips, then the spine bends in two steps, then the head turns to look
    _e.set(p.hipLean, p.hipYaw, p.hipRoll, 'YXZ'); w.pelvis.makeRotationFromEuler(_e).setPosition(p.hx, p.hy + 0.04, p.hz);
    const step = (from, a, b, rx, ry, rz) => { _t.subVectors(BIND[B[b]], BIND[B[a]]).applyMatrix4(w[a]); _q.setFromRotationMatrix(w[a]); _e.set(rx, ry, rz, 'YXZ'); _q.multiply(new THREE.Quaternion().setFromEuler(_e)); w[b].makeRotationFromQuaternion(_q).setPosition(_t); };
    step(0, 'pelvis', 'spine', p.lean * 0.45, p.twist * 0.35, p.side * 0.45); step(0, 'spine', 'chest', p.lean * 0.55, p.twist * 0.65, p.side * 0.55);
    step(0, 'chest', 'neck', -p.lean * 0.35 + p.nod * 0.3, p.look * 0.35, -p.side * 0.3); step(0, 'neck', 'head', -p.lean * 0.45 + p.nod * 0.7, p.look * 0.65, -p.side * 0.4);
    // hair and braids trail behind the head
    if (dt > 0) { _t.setFromMatrixPosition(w.head); const acc = _c.subVectors(this.px, _t).multiplyScalar(1 / Math.max(dt, 0.004)); this.px.copy(_t); const goal = _d.set(clamp(acc.x * 0.12 + (this.windX || 0), -0.7, 0.7), 0, clamp(acc.z * 0.12 + acc.y * 0.08 + (this.windZ || 0), -0.9, 0.5)); this.tv.addScaledVector(_a.subVectors(goal, this.tail), dt * 130).multiplyScalar(Math.exp(-dt * 9)); this.tail.addScaledVector(this.tv, Math.min(dt, 0.03)); }
    _t.subVectors(BIND[B.tail], BIND[B.head]).applyMatrix4(w.head); _q.setFromRotationMatrix(w.head); _e.set(-clamp(this.tail.z, -1, 0.8), 0, clamp(this.tail.x, -0.8, 0.8)); w.tail.makeRotationFromQuaternion(_q.multiply(new THREE.Quaternion().setFromEuler(_e))).setPosition(_t);
    for (const [s, q, f, ang, yw, h, wrist, el, palm] of [[1, 'L', p.fl, p.pl, p.yl, p.hl, p.wl, p.el, p.palmL], [-1, 'R', p.fr, p.pr, p.yr, p.hr, p.wr, p.er, p.palmR]]) {
      // legs: the foot goes where it is told, the knee points forward and a little out
      const hip = V(J.hip[0] * s, J.hip[1], 0).sub(BIND[B.pelvis]).applyMatrix4(w.pelvis), an = V(f[0], f[1] + 0.095 + Math.max(0, Math.sin(ang)) * 0.1, f[2] - (ang > 0 ? (1 - Math.cos(ang)) * 0.1 : 0));
      const kp = V(Math.sin(yw + p.hipYaw * 0.5) + 0.08 * s, 0.0, Math.cos(yw)), kn = this.limb(hip, an, LEN.th, LEN.sh, kp, V());
      this.aim(w['th' + q], hip, _c.subVectors(kn, hip), kp); this.aim(w['sh' + q], kn, _c.subVectors(an, kn), kp);
      _e.set(ang, yw, 0, 'YXZ'); w['ft' + q].makeRotationFromEuler(_e).setPosition(an); _t.subVectors(BIND[B['to' + q]], BIND[B['ft' + q]]).applyMatrix4(w['ft' + q]); _e.set(Math.min(0, -ang) * (f[1] < 0.12 ? 0.9 : 0.2) + ang, yw, 0, 'YXZ'); w['to' + q].makeRotationFromEuler(_e).setPosition(_t);
      // arms: shoulders ride the chest, elbows hang back and out unless told otherwise (el lifts them)
      const sh = V(J.sh[0] * s, J.sh[1], J.sh[2]).sub(BIND[B.chest]); const ha = V(h[0], h[1], h[2]); { const c = _c.copy(sh).applyMatrix4(w.chest); const up = clamp((ha.y - c.y) / 0.5); sh.y += up * 0.045; sh.x -= up * 0.02 * s; } sh.applyMatrix4(w.chest);
      const ep = V(s * (0.55 + el * 0.8), -0.55 + el * 0.7, -0.75 + el * 0.4), eb = this.limb(sh, ha, LEN.ua, LEN.fa, ep, V());
      const fr = V(0.0, 0, 1).applyQuaternion(_q.setFromRotationMatrix(w.chest)); this.aim(w['ua' + q], sh, _c.subVectors(eb, sh), fr); _d.subVectors(ha, eb); this.aim(w['fa' + q], eb, _d, fr);
      // the hand follows the forearm, plus a flick at the wrist; palm turns it
      _q.setFromRotationMatrix(w['fa' + q]); _e.set(wrist, palm * s, 0, 'XYZ'); w['ha' + q].makeRotationFromQuaternion(_q.multiply(new THREE.Quaternion().setFromEuler(_e))).setPosition(ha); this.hand[s > 0 ? 0 : 1].set(0, -0.12, 0).applyMatrix4(w['ha' + q]);
    }
    for (const k in B) this.put(B[k], w[k]);
  }
}

// ---------- the moves. Each writes a pose from a clock; lx,lz is the walking direction seen from the body, v the speed ----------
// steps per second (pairs of them) at a given speed; everyone advances their walking clock with this
export const cadence = v => (0.95 + v * 0.25) * clamp(v / 0.5);
const herm = (u, a, b, m) => { const u2 = u * u, u3 = u2 * u; return a * (2 * u3 - 3 * u2 + 1) + m * (u3 - 2 * u2 + u) + b * (3 * u2 - 2 * u3) + m * (u3 - u2); };
export function locomotion(o, { v, lx, lz, ph, low = 0, t = 0, stance = 0 }) {
  const g = o, run = clamp((v - 1.8) / 3.6), mv = clamp(v / 0.6), f = ph % 1, duty = lerp(0.6, 0.32, run), stride = v * duty / (0.95 + v * 0.25), fw = Math.max(0, lz);
  // a planted foot travels back exactly as fast as the body goes forward, so it stays put on the court; then it swings through
  const foot = (q, s) => { const down = q < duty, u = down ? q / duty : (q - duty) / (1 - duty), a = down ? 0.5 - u : herm(u, -0.5, 0.5, -(1 - duty) / duty), h = down ? 0 : Math.sin(Math.PI * u ** 0.82) * lerp(0.075, 0.3, run) * lerp(0.55, 1, fw), w = lerp(0.145 + stance * 0.24 + low * 0.05, 0.07, mv * (1 - stance) * Math.abs(lz));
    const pitch = down ? lerp(-0.24, 0, clamp(u * 6)) + ease((u - 0.55) / 0.45) * lerp(0.6, 0.85, run) : lerp(lerp(0.6, 0.85, run) + Math.sin(Math.min(1, u * 2.2) * Math.PI) * 0.35 * run, -0.24, ease(u * 1.15)); return [[s * w + lx * a * stride, h * mv, lz * a * stride + (1 - mv) * s * 0.05 + run * 0.03], pitch * mv * lerp(0.35, 1, fw), a]; };
  const [a, pa, da] = foot(f, 1), [b, pb, db] = foot((f + 0.5) % 1, -1); g.fl = a; g.pl = pa; g.fr = b; g.pr = pb;
  const D = clamp(da - db, -1, 1) * mv, on = Math.cos((f - duty / 2) * TAU) * mv, two = Math.cos((f - duty / 2) * TAU * 2), br = Math.sin(t * 2.1) * 0.006, still = (1 - mv) * (1 - stance), sway = Math.sin(t * 0.75) * still;
  g.hy = 0.965 - low * 0.17 - stance * 0.17 - run * 0.05 - two * lerp(-0.012, 0.038, run) * mv + br * (1 - mv); g.hx = on * lerp(0.03, 0.014, run) + sway * 0.028; g.hz = 0; g.hipYaw = -0.2 * D * lz + sway * 0.05; g.hipRoll = on * 0.055 + sway * 0.045; g.hipLean = stance * 0.32 + low * 0.18 + run * 0.06;
  g.lean = 0.07 + run * 0.17 * fw + low * 0.16 + stance * 0.2 - Math.max(0, -lz) * 0.05 * mv + two * 0.018 * run; g.side = -lx * 0.09 * mv - sway * 0.05 - on * 0.02; g.twist = (0.3 + 0.08 * run) * D * lz - sway * 0.06; g.look = 0; g.nod = -two * 0.02 * run; g.yl = 0.2 + stance * 0.25; g.yr = -0.2 - stance * 0.25;
  const arm = (s, k) => { const up = Math.max(0, k); return [s * lerp(0.285, 0.25 - up * 0.07, run), lerp(1.0 + Math.abs(k) * 0.03, 1.12 + up * 0.24 - Math.max(0, -k) * 0.03, run) + br * 2 - low * 0.05 + sway * s * 0.01, lerp(0.09, 0.06, run) + k * lerp(0.19, 0.35, run)]; };
  g.hl = arm(1, -D * lz); g.hr = arm(-1, D * lz); g.wl = g.wr = 0.15; g.el = g.er = 0; g.palmL = g.palmR = 0; return g;
}
