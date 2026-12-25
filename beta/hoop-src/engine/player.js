// One player on the court: movement, moves, jumps, and the link between the skeleton and the ball.
import { THREE, clamp, lerp, damp, wrap, ease, seg, hyp, rr, pick, chance, TAU } from '../util.js';
import { Body } from './body.js';
import { Rig, NEUTRAL, locomotion, cadence } from './pose.js';
import { bodyShadow } from './shadowmat.js';
import { BONES } from '../shaders/toon.js';
import * as A from './anim.js';
import { C } from './court.js';
const G = 9.8;
// on the server there is nothing to draw, only bones to move
const nobody = look => ({ look, group: new THREE.Group(), mat: { uniforms: { uGlow: { value: 0 }, uFlash: { value: 0 } } }, bones: Array.from({ length: BONES }, () => new THREE.Matrix4()), mesh: { userData: { sh: { dispose() {} } } }, dispose() {} });
export class Player {
  constructor(o) {
    this.name = o.name; this.team = o.team ?? 0; this.idx = o.idx ?? 0; this.attr = o.attr || [70, 70, 70, 70, 70]; this.look = o.look; this.body = o.bare ? nobody(o.look) : new Body(o.look); this.g = this.body.group; if (!o.bare) this.body.mesh.userData.sh = bodyShadow(this.body.mat.uniforms.B); this.rig = new Rig(this.body.bones); this.pose = NEUTRAL(); this.h = o.look.h || 1;
    this.x = 0; this.z = 6; this.y = 0; this.vx = 0; this.vz = 0; this.yaw = Math.PI; this.st = null; this.stam = 1; this.hand = -1; this.dph = 0; this.ph = 0; this.t = rr(0, 9); this.low = 0; this.stance = 0; this.wish = { x: 0, z: 0, sprint: false, stance: false }; this.cool = {}; this.boost = 0; this.face = null; this.has = false; this.hold = false; this.k = 16; this.hands = [new THREE.Vector3(), new THREE.Vector3()]; this.bl = [0, 1, 0.3]; this.stats = { pts: 0, reb: 0, ast: 0, stl: 0, blk: 0, fgm: 0, fga: 0, grn: 0, ank: 0, dnk: 0, to: 0 };
  }
  get fin() { return this.attr[0] / 100; } get sht() { return this.attr[1] / 100; } get hnd() { return this.attr[2] / 100; } get def() { return this.attr[3] / 100; } get ath() { return this.attr[4] / 100; }
  place(x, z, yaw) { this.x = x; this.z = z; this.y = 0; this.vx = this.vz = 0; this.yaw = yaw ?? this.toHoop(); this.st = null; this.has = this.hold = false; this.stance = 0; this.boost = 0; this.body.mat.uniforms.uGlow.value = 0; }
  toHoop() { return Math.atan2(-this.x, -this.z); } distHoop() { return hyp(this.x, this.z); } dist(o) { return hyp(this.x - o.x, this.z - o.z); }
  local(x, z) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw), dx = x - this.x, dz = z - this.z; return [dx * c - dz * s, dx * s + dz * c]; }
  world(p, out = new THREE.Vector3()) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw), h = this.h; return out.set(this.x + (p[0] * c + p[2] * s) * h, this.y + p[1] * h, this.z + (-p[0] * s + p[2] * c) * h); }
  busy(...ok) { return this.st && !ok.includes(this.st.k); }
  can(k) { return !(this.cool[k] > 0); }
  set(k, o = {}) { this.st = { k, t: 0, ...o }; return this.st; }
  get air() { return this.y > 0.02; }
  get speedMax() { const w = this.wish; let v = 3.7 + this.ath * 0.5; if (w.sprint && this.stam > 0.04) v = 5.2 + this.ath * 1.35; if (this.has) v *= 0.93; if (this.stance > 0.5) v = Math.min(v, 3.1 + this.def * 1.5); if (this.boost > 0) v *= 1.16; if (this.slow > 0) v *= 0.45; return v; }

  update(dt, m) {
    this.t += dt; for (const k in this.cool) this.cool[k] -= dt; this.boost -= dt; this.slow = Math.max(0, (this.slow || 0) - dt); this.k = damp(this.k, 16, 6, dt);
    const s = this.st, w = this.wish; let mv = hyp(w.x, w.z); const wn = mv > 1 ? 1 / mv : 1; let lock = false;
    this.stance = damp(this.stance, w.stance && !this.has && !s ? 1 : 0, 10, dt); this.low = damp(this.low, this.has && (s?.k === 'mv' || (m && m.pressure(this) > 0.55 && mv > 0.1)) ? 0.75 : 0, 9, dt);
    if (s) { s.t += dt; lock = this.act(dt, m, s); }
    // anything that is not itself a jump falls: catching the ball or getting bumped in mid-air must not leave you hanging there
    if (this.y > 0 && !['shoot', 'layup', 'dunk', 'block', 'reb'].includes(this.st?.k)) { this.fall = (this.fall || 0) + G * dt; this.y = Math.max(0, this.y - this.fall * dt); } else this.fall = 0;
    if (!lock) { const vm = this.speedMax, tx = w.x * wn * vm, tz = w.z * wn * vm, ac = (mv > 0.05 ? 15 + this.ath * 11 : 13) * dt; const dx = tx - this.vx, dz = tz - this.vz, d = hyp(dx, dz); if (d > 0) { const k = Math.min(1, ac / d); this.vx += dx * k; this.vz += dz * k; } if (d > 5.6 && !(this.sq > 0)) { this.sq = 0.35; m?.sfx?.('squeak', this.x); } }
    this.sq = Math.max(0, (this.sq || 0) - dt);
    this.x += this.vx * dt; this.z += this.vz * dt; this.x = clamp(this.x, -9, 9); this.z = clamp(this.z, -3.1, 14.6); const dp = hyp(this.x, this.z + 2.35); if (dp < 0.6) { this.x *= 0.6 / dp; this.z = -2.35 + (this.z + 2.35) * 0.6 / dp; }
    const v = hyp(this.vx, this.vz); if (w.sprint && v > 4) this.stam = Math.max(0, this.stam - dt * (0.17 - this.ath * 0.06)); else this.stam = Math.min(1, this.stam + dt * (v < 1 ? 0.2 : 0.11));
    // facing
    let want = this.yaw; if (this.face != null) want = this.face; else if (this.has && v < 3.4) want = this.toHoop(); else if (v > 0.6) want = Math.atan2(this.vx, this.vz); if (!s?.lockYaw) this.yaw += wrap(want - this.yaw) * (1 - Math.exp(-dt * (v > 3 ? 11 : 9)));
    this.ph += dt * cadence(v);
    this.animate(dt, m, v);
  }
  // what a move does to the body each frame; true means the legs are not free
  act(dt, m, s) {
    const e = Math.exp, slow = k => { this.vx *= e(-dt * k); this.vz *= e(-dt * k); };
    switch (s.k) {
      case 'shoot': { const t0 = s.T * 0.36, ta = s.T + 0.05, H = s.H; this.y = s.t > t0 ? Math.max(0, H * (1 - ((s.t - ta) / (ta - t0)) ** 2)) : 0; slow(s.fade ? 1.2 : 5.5); this.face = this.toHoop(); if (s.t > 2 * ta - t0) { this.y = 0; this.face = null; this.set('land', { D: 0.16 }); } return true; }
      case 'layup': { const t0 = s.T * 0.42, ta = s.T + 0.04, q = seg(s.t, 0, s.T); this.y = s.t > t0 ? Math.max(0, s.H * (1 - ((s.t - ta) / (ta - t0)) ** 2)) : 0; if (s.t < s.T) { this.vx = (s.tx - s.sx) / s.T * (1.25 - q * 0.5); this.vz = (s.tz - s.sz) / s.T * (1.25 - q * 0.5); } else slow(2.5); this.face = Math.atan2(-this.x, -this.z); if (s.t > 2 * ta - t0) { this.y = 0; this.face = null; this.set('land', { D: 0.18 }); } return true; }
      case 'dunk': {
        s.lockYaw = true; const run = s.run, k = (s.t - run) / s.F; const go = (x, z) => { this.vx = (x - this.x) / dt; this.vz = (z - this.z) / dt; };
        if (s.t < run) { const q = s.t / run; go(lerp(s.sx, s.ox, q), lerp(s.sz, s.oz, q)); this.yaw += wrap(s.dir - this.yaw) * (1 - e(-dt * 16)); }
        else if (!s.done) { const q = clamp(k); go(lerp(s.ox, s.tx, q), lerp(s.oz, s.tz, q)); this.y = s.H * (1 - (1 - q) ** 2.1) + 0.12 * Math.sin(q * Math.PI); this.yaw = s.dir + (s.kind === 'spin' ? ease(seg(q, 0.05, 0.85)) * TAU * s.sp : s.kind === 'reverse' ? ease(seg(q, 0.1, 0.75)) * Math.PI * s.sp : 0); }
        else if (s.h < s.hang) { s.h += dt; go(s.tx, s.tz); this.y = damp(this.y, s.H - 0.12, 10, dt); s.vy = 0; }
        else { s.vy -= G * 1.15 * dt; this.y += s.vy * dt; this.vx *= 0.97; this.vz *= 0.97; if (!s.off) { s.off = 1; const a = s.dir; this.vx = -Math.sin(a) * 1.1; this.vz = -Math.cos(a) * 1.1; } if (this.y <= 0) { this.y = 0; m?.sfx?.('land', this.x); m?.fx?.dust(this.x, this.z, 10); this.set('land', { D: 0.3, deep: 1 }); } } return true; }
      case 'block': case 'reb': { const t0 = 0.12, D = s.D; const q = (s.t - t0) / D; this.y = q > 0 && q < 1 ? s.H * 4 * q * (1 - q) : 0; if (q <= 0) slow(6); else slow(0.6); if (q >= 1) this.set('land', { D: s.k === 'block' ? 0.3 : 0.16 }); return true; }
      case 'land': slow(9); if (s.t > s.D) this.st = null; return s.t < s.D * 0.7;
      case 'steal': slow(3); if (s.t > s.D) this.st = null; return true;
      case 'pass': slow(4); if (s.t > s.D) this.st = null; return true;
      case 'catch': if (s.t > 0.2) this.st = null; return false;
      case 'ankle': slow(5); s.lockYaw = true; if (s.t > s.D) this.st = null; return true;
      case 'bump': slow(4); if (s.t > s.D) this.st = null; return true;
      case 'mv': { const q = s.t / s.D; if (s.type === 'hesi') slow(q < 0.7 ? 5 : 0); else { const sp = s.sp * (1 - q * 0.45); this.vx = damp(this.vx, s.dx * sp, 18, dt); this.vz = damp(this.vz, s.dz * sp, 18, dt); } if (s.type === 'spin') { s.lockYaw = true; this.yaw = s.y0 + ease(q) * TAU * s.turn; } else this.face = s.type === 'step' ? this.toHoop() : null; if (q >= 1) { if (s.type !== 'hesi' && s.type !== 'step') this.hand = -s.hand; if (s.type === 'hesi') this.boost = 0.9; this.dph = 0; this.face = null; this.st = null; } return true; }
      case 'cele': slow(6); if (s.t > s.D) this.st = null; return true;
      case 'idle': slow(8); return true;
    } return false;
  }
  // standing still: the feet stay where they are on the court, and take a real step when the body has turned or drifted away from them
  plant(g, dt, on) {
    if (!on) { this.pt = null; return; } const F = ['fl', 'fr'], home = k => this.world([g[k][0], 0, g[k][2]], new THREE.Vector3()); if (!this.pt) this.pt = F.map((k, i) => { const w = this.world([this.rig.p[k][0], 0, this.rig.p[k][2]], new THREE.Vector3()); return { x: w.x, z: w.z, a: this.yaw, s: 0, up: this.rig.p[k][1] > 0.05 ? 1 : 0 }; });
    const P = this.pt; F.forEach((k, i) => { const p = P[i], o = P[1 - i], w = home(k), d = hyp(w.x - p.x, w.z - p.z); if (!p.s && !(o.s && o.s < 0.85) && (d > 0.12 || Math.abs(wrap(this.yaw - p.a)) > 0.5 || p.up)) { p.s = 0.001; p.fx = p.x; p.fz = p.z; p.fa = p.a; p.up = 0; } let h = 0; if (p.s) { p.s = Math.min(1, p.s + dt / 0.21); const e = ease(p.s); p.x = lerp(p.fx, w.x, e); p.z = lerp(p.fz, w.z, e); p.a = p.fa + wrap(this.yaw - p.fa) * e; h = Math.sin(p.s * Math.PI); if (p.s >= 1) p.s = 0; } const [lx, lz] = this.local(p.x, p.z); g[k] = [lx / this.h, h * 0.075, lz / this.h]; g[i ? 'pr' : 'pl'] = h * 0.35; g[i ? 'yr' : 'yl'] += clamp(wrap(p.a - this.yaw), -0.7, 0.7); });
  }
  animate(dt, m, v) {
    const g = this.pose, s = this.st, c = Math.cos(this.yaw), n = Math.sin(this.yaw), lx = v > 0.05 ? (this.vx * c - this.vz * n) / v : 0, lz = v > 0.05 ? (this.vx * n + this.vz * c) / v : 1; let b = null, kh = 24, k = this.k, kf = 26;
    locomotion(g, { v, lx, lz, ph: this.ph, low: this.low, t: this.t, stance: this.stance }); if (this.stance > 0.3) A.stanceArms(g, this.t, this.handsUp || 0);
    // lean into a start, sit back into a stop, bank through a turn
    if (dt > 0) { const q = 1 / Math.max(dt, 0.004), X = clamp((this.vx - (this.pvx ?? this.vx)) * q, -30, 30), Z = clamp((this.vz - (this.pvz ?? this.vz)) * q, -30, 30); this.pvx = this.vx; this.pvz = this.vz; this.acx = damp(this.acx || 0, X, 11, dt); this.acz = damp(this.acz || 0, Z, 11, dt); if (!this.air && (!s || s.k === 'mv' || s.k === 'catch')) { const f = this.acx * n + this.acz * c, r = this.acx * c - this.acz * n; g.lean += clamp(f * 0.014, -0.2, 0.2); g.side -= clamp(r * 0.013, -0.2, 0.2); g.hz -= clamp(f * 0.003, -0.05, 0.05); g.hx -= clamp(r * 0.003, -0.05, 0.05); g.hy -= Math.min(0.05, hyp(f, r) * 0.0028); } }
    this.plant(g, dt, v < 0.4 && !this.air && (!s || s.k === 'catch' || s.k === 'steal') && this.g.parent);
    if (this.lookAt) { const [a, z] = this.local(this.lookAt.x, this.lookAt.z); g.look = clamp(Math.atan2(a, z), -1.1, 1.1); }
    if (this.has && !this.hold && (!s || s.k === 'mv' || s.k === 'land')) {
      let d; const mv = s?.k === 'mv' ? s : null;
      if (mv && mv.type !== 'step') { const q = clamp(mv.t / mv.D), u = Math.abs(2 * q - 1), sh = 1 - (1 - u) ** 1.6; if (mv.type === 'hesi') { b = [mv.hand * 0.36, lerp(0.9, 1.22, Math.sin(q * Math.PI)), 0.32]; d = { u: 1, hi: 1.2 }; g.hy += 0.06 * Math.sin(q * Math.PI); g.lean -= 0.1; g.nod = -0.15; A.handOnBall(g, mv.hand, b, 1, 1.1); } else { const x = lerp(mv.hand * 0.4, -mv.hand * 0.4, ease(q)), z = mv.type === 'behind' ? 0.2 - Math.sin(q * Math.PI) * 0.5 : mv.type === 'legs' ? 0.3 - Math.sin(q * Math.PI) * 0.26 : 0.34; b = [x, A.GROUND + 0.6 * sh, z]; const now = q < 0.5 ? mv.hand : -mv.hand; A.handOnBall(g, now, b, u, 0.72); A.setHand(g, -now, [-now * 0.36, 0.86, 0.26], -0.8, 0.1, -1.4); g.side = -mv.dirL * 0.22 * Math.sin(q * Math.PI); g.hx = mv.hand * 0.08 * (1 - 2 * q); g.lean += 0.12; if (mv.type === 'legs') { g.fl = [0.17, 0, 0.32]; g.fr = [-0.17, 0, -0.32]; g.pr = 0.5; g.pl = 0; } } if (!mv.snd && q > 0.5) { mv.snd = 1; m?.sfx?.('dribble', this.x, 1); } kh = 60; }
      else { const per = lerp(0.62, 0.42, clamp(v / 5)) - this.low * 0.1, was = this.dph; this.dph = (this.dph + dt / per) % 1; if (was < 0.5 && this.dph >= 0.5) { m?.sfx?.('dribble', this.x, 0.55 + clamp(v / 7) * 0.4); } d = A.dribblePos(this.hand, this.dph, v, this.low, Math.max(0, lz)); b = d.p; A.handOnBall(g, this.hand, b, d.u, d.hi); A.guardArm(g, this.hand, v); g.twist *= 0.5; kh = 55; if (v < 0.5) g.hy -= 0.05; }
      this.bl = b;
    } else if (this.has && this.hold && !s) { b = this.bl = [0, 1.18, 0.36]; A.holdBall(g, b); kh = 20; }
    if (s) switch (s.k) {
      case 'shoot': b = A.shotPose(g, s.hand, s.t, s.T, s.rel, this.y); kh = 40; k = 24; break;
      case 'layup': b = A.layupPose(g, s.hand, s.t, s.T, s.rel, this.y); kh = 34; break;
      case 'dunk': { const q = clamp((s.t - s.run) / s.F); if (s.t < s.run) { A.runLegs(g, this.t); g.hy = 0.88; g.lean = 0.2; b = [s.hand * 0.1, 1.15, 0.34]; A.holdBall(g, b); } else b = A.dunkPose(g, s.kind, s.hand, q, s.done ? (s.h < s.hang ? 1 : 0) : 0, s.h || 0); if (s.done && s.h >= s.hang) { g.lean = 0; A.setHand(g, 1, [0.5, 1.5, 0.1], 0, 0.6); A.setHand(g, -1, [-0.5, 1.5, 0.1], 0, 0.6); g.fl = [0.15, 0.06, 0.06]; g.fr = [-0.15, 0.02, -0.02]; } kh = 38; k = 22; break; }
      case 'block': A.blockPose(g, s.hand, s.t, s.D, this.y, false); kh = 30; break; case 'reb': A.blockPose(g, s.hand, s.t, s.D, this.y, true); if (this.has) { b = [0, 1.9, 0.3]; A.holdBall(g, b); } kh = 30; break;
      case 'land': A.landPose(g, clamp(s.t / s.D)); if (this.has) { b = [0, 1.15, 0.35]; A.holdBall(g, b); } break;
      case 'steal': A.stealPose(g, s.hand, s.t, s.D, s.tgt); kh = 34; break; case 'pass': b = A.passPose(g, this.hand, s.t / s.D, s.kind); kh = 40; break;
      case 'catch': A.catchPose(g, clamp(s.t / 0.2), s.high); b = [0, lerp(s.high ? 1.9 : 1.38, 1.2, clamp(s.t / 0.2)), 0.42]; kh = 34; break; case 'ankle': A.anklePose(g, s.t, s.D, s.dir); k = 13; kf = 13; kh = 13; break; case 'bump': g.lean = -0.16; g.nod = -0.1; A.setHand(g, 1, [0.5, 1.35, 0.2], 0, 0.5); A.setHand(g, -1, [-0.5, 1.35, 0.2], 0, 0.5); break;
      case 'cele': A.celebrate(g, s.kind, s.t); k = 12; kh = 14; break; case 'idle': if (s.kind === 'sad') A.sad(g, s.t); else if (s.kind != null) A.celebrate(g, s.kind, s.t); k = 8; kh = 8; break;
    }
    if (this.ready && !this.has && !s) { const [a, z] = this.local(this.ready.x, this.ready.z); if (z > 0.2) { A.setHand(g, 1, [0.24, 1.32, 0.38], -0.3, 0.3, 0.3); A.setHand(g, -1, [-0.24, 1.32, 0.38], -0.3, 0.3, 0.3); } }
    if (b) this.bl = b; this.rig.to(g, dt, k, kh, kf); this.rig.solve(dt); this.g.position.set(this.x, this.y, this.z); this.g.rotation.y = this.yaw; for (let i = 0; i < 2; i++) { const h = this.rig.hand[i]; this.world([h.x, h.y, h.z], this.hands[i]); }
  }
  // where a held ball should be drawn. In the hand moves use the solved hand so it never floats
  ballPoint(out) {
    const s = this.st, one = s && ((s.k === 'dunk' && s.t > s.run + s.F * 0.25 && s.kind !== 'two') || (s.k === 'layup' && s.t > s.T * 0.6)); if (one) { const h = this.hands[s.hand > 0 ? 0 : 1]; return out.copy(h).add(new THREE.Vector3(0, s.k === 'layup' ? 0.13 : 0.075, 0)); }
    const two = this.hold || (s && ['shoot', 'pass', 'catch', 'dunk', 'layup', 'reb', 'land'].includes(s.k)); if (two && !(s?.k === 'shoot' && s.t > s.T * 0.5)) return out.addVectors(this.hands[0], this.hands[1]).multiplyScalar(0.5).add(new THREE.Vector3(Math.sin(this.yaw) * 0.045, 0.02, Math.cos(this.yaw) * 0.045));
    if (s?.k === 'shoot') { const h = this.hands[s.hand > 0 ? 0 : 1]; return out.copy(h).add(new THREE.Vector3(Math.sin(this.yaw) * 0.03, 0.115, Math.cos(this.yaw) * 0.03)); }
    return this.world(this.bl, out);
  }
  flash(v) { this.body.mat.uniforms.uFlash.value = v; } glow(v) { this.body.mat.uniforms.uGlow.value = v; }
  dispose() { this.body.mesh.userData.sh.dispose(); this.body.dispose(); }
}
