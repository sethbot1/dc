// A match that is really being played on the server. Your own player answers your buttons at once and is gently kept in step;
// everyone else, and the ball, are shown a moment in the past, smoothly, from the positions the server sends.
import { clamp, lerp, damp, wrap, ease, hyp } from '../util.js';
import { Match } from '../engine/match.js';
import { stepBall, aimShot } from '../engine/ball.js';
import { cadence } from '../engine/pose.js';
import { THREE } from '../util.js';
import { light } from '../shaders/toon.js';
import { unpack, packInput, openState, BTN } from './wire.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), FORCED = ['ankle', 'bump', 'catch', 'idle', 'cele'], SHOT = ['shoot', 'layup', 'dunk'];
export class NetMatch extends Match {
  constructor(E, o) {
    super(E, { ...o, lock: true }); this.net = E.net; this.me = o.you >= 0 ? this.P[o.you] : null; this.ctl = [null, null]; if (this.me) this.ctl[this.me.team] = this.me; for (const p of this.P) { p.defs = new Map(); p.cur = 0; p.ox = p.oz = 0; }
    this.q = []; this.evs = []; this.off = null; this.jit = 12; this.tr = null; this.seq = 0; this.hist = []; this.press = 0; this.sendT = 0; this.held_ = 0; this.did = []; this.bubs = {}; this.b.p.set(0, 1.2, 8); this.cutN = -1; this.flow = 'wait'; this.mis = 0; this.sn = 0; this.got = performance.now();
    for (const T of [0, 1]) this.team(T).forEach((p, i) => p.place([0, 5.7, -5.7][i], [8.5, 4.3, 4.3][i] - T * 1.8, T ? 0 : Math.PI));
  }
  // things only the server may decide or announce
  say() {} emit() {} cheer() {} crack() {} judge() {} trySteal(p) { p.st.done = true; p.face = null; }
  sfx(n, x, v) { if (n === 'dribble') return this.E.audio.play(n, { x, v }); if (!this.own) return; this.E.audio.play(n, { x, v }); this.did.push({ n, a: performance.now() }); if (this.did.length > 12) this.did.shift(); }
  held(p, s) { return this.relAt = s.t; }
  // ---------- from the server ----------
  snap(a) { const s = unpack(a); if (!s || s.P.length !== this.P.length) return; const n = performance.now(), d = n - s.t; if (this.off == null) this.off = d; else { this.off = Math.min(this.off + (n - this.got) * 0.004, d); } this.jit = Math.max(this.jit * 0.992, Math.min(160, d - this.off)); this.got = n; const L = this.q[this.q.length - 1]; if (L && s.t <= L.t) { if (L.t - s.t < 1000) return; this.q = []; } this.q.push(s); if (this.q.length > 40) this.q.shift(); this.N = s; this.agree(s); }
  push(j) { for (const e of j.e) { if (e[0] === 'st') { const p = this.P[e[1]]; if (p) { p.defs.set(e[2], openState(this, e[3])); if (p.defs.size > 24) p.defs.delete(p.defs.keys().next().value); } } else this.evs.push([j.at, e]); } if (this.evs.length > 400) this.evs.splice(0, 200); }
  sync(j) { j.st.forEach(([sn, d], i) => { if (sn && this.P[i]) this.P[i].defs.set(sn, openState(this, d)); }); j.stats?.forEach((s, i) => { if (this.P[i]) this.P[i].stats = s; }); }
  bub(i, n) { if (i >= 0) this.bubs[i] = { n, a: performance.now() }; }
  note(j) { this.E.hud?.call(this.E.L([j.name + ' left, a bot steps in', j.name + ' è uscito, entra un bot']), 'info'); }
  // compare where the server had me when it read my last buttons with where I thought I was
  agree(s) {
    const p = this.me; if (!p || !this.pred) return; const R = s.P[p.i], i = this.hist.findIndex(h => h.q === R.ack); if (i >= 0) { const h = this.hist[i], ex = R.x - h.x, ez = R.z - h.z, e = hyp(ex, ez), k = e > 2.2 ? 1 : e > 0.7 ? 0.32 : e < 0.03 ? 0 : 0.16; p.x += ex * k; p.z += ez * k; if (e > 2.2) this.E.cam.soft = 1; this.hist.splice(0, i); for (const q of this.hist) { q.x += ex * k; q.z += ez * k; } }
    p.stam = lerp(p.stam, R.stam, 0.15); if (R.slow) p.slow = Math.max(p.slow || 0, 0.06); if (R.boost && !(p.boost > 0)) p.boost = 0.08; p.hold = R.hold && !!p.has; const d = p.defs.get(R.sn);
    if (R.sn !== this.sn) { this.sn = R.sn; if (d) { if (FORCED.includes(d.k) || (d.k === 'dunk' && d.oop)) this.adopt(p, R, d); else if (p.st?.k === d.k) { const q = p.st; for (const k of ['kind', 'type', 'hang', 'sp', 'val', 'to', 'dirL']) if (d[k] !== undefined) q[k] = d[k]; if (d.sx != null && hyp(d.sx - q.sx, d.sz - q.sz) > 0.6) for (const k of ['sx', 'sz', 'ox', 'oz', 'tx', 'tz', 'dir', 'run', 'F', 'T']) if (d[k] !== undefined) q[k] = d[k]; } } }
    if (!p.st && !R.sn) { p.rolls = R.rolls; if (performance.now() - (this.mvAt || 0) > 500) p.hand = R.hand; }
  }
  adopt(p, R, d) { p.st = d ? { ...d, t: R.st, rel: R.rel, done: R.done, auto: R.auto, h: R.h } : null; p.y = R.y; p.face = null; this.mis = 0; }
  // ---------- one frame ----------
  update(rdt) {
    const now = performance.now(), Q = this.q, N = this.N; if (!N) { this.dt = rdt; for (const p of this.P) { p.lookAt = null; p.t += rdt; p.animate(rdt, this, 0); } return; }
    const goal = now - this.off - clamp(40 + this.jit * 1.1, 48, 200); if (this.tr == null || Math.abs(goal - this.tr) > 400) this.tr = goal; else this.tr += rdt * 1000 + clamp((goal - this.tr) * 0.08, -rdt * 250, rdt * 250); const tr = this.tr; while (Q.length > 2 && Q[1].t <= tr) Q.shift();
    const A = Q[0], B = Q[1] && Q[1].t > A.t ? Q[1] : null, ahead = Math.max(0, tr - A.t), k = B ? clamp(ahead / (B.t - A.t)) : 0, ex = B ? 0 : Math.min(ahead, 120) / 1000 * A.rate, dt = this.dt = Math.min(rdt, 1 / 20) * N.rate; this.t += dt; this.ft += dt; const cut = A.cut !== this.cutN; if (cut) { this.cutN = A.cut; this.ghost = null; this.E.cam?.cut?.(); }
    if (A.flow !== this.flow) { this.flow = A.flow; this.ft = 0; } this.score = A.score; this.clock = A.clock; this.poss = A.poss; this.cleared = N.cleared; this.winner = A.win; this.hype = damp(this.hype, A.hype, 6, rdt); light.uHype.value = this.hype;
    while (this.evs.length && this.evs[0][0] <= tr + 20) this.happen(this.evs.shift()[1]);
    // ---- the ball, as the server had it ----
    const b = this.b, S = A.b, was = b.state; b.state = S.state; b.holder = S.state === 'held' ? this.P[S.holder] || null : null; if (b.state !== was) { b.age = 0; if (was === 'held' && b.holder == null) { const y = this.lastYaw || 0; b.w.set(Math.cos(y) * 9, 0, -Math.sin(y) * 9); } } b.age = (b.age || 0) + dt; b.missed = S.missed; b.shot = S.shot ? { hit: S.hit, by: null } : null; b.pass = S.state === 'pass' ? { to: this.P[S.to] || null, kind: S.alley ? 'alley' : 'chest', T: S.T, t: S.pt + ahead / 1000 } : null;
    const p = this.me, pre = p && !N.P[p.i].afk && (N.flow === 'live' || N.flow === 'inbound') && (A.flow === 'live' || A.flow === 'inbound') && !cut;
    if (p && this.pred && !pre) { const R = A.P[p.i]; p.ox = cut ? 0 : p.x - R.x; p.oz = cut ? 0 : p.z - R.z; p.cur = -1; } if (p && !this.pred && pre) { this.hist = []; this.sn = N.P[p.i].sn; this.free = 0; } this.pred = pre;
    for (const q of this.P) { q.afk = A.P[q.i].afk; const mine = b.holder === q; if (q === p && pre) { if (N.b.holder !== q.i) { q.has = false; if (!mine) this.free = 0; } else if (mine && !this.free) { if (!q.has) q.dph = 0; q.has = true; } if (this.free && now - this.free > this.net.rtt + 700) { this.free = 0; this.ghost = null; } } else q.has = mine; }
    // the ball follows its real path between two snapshots
    if (b.state !== 'held') { b.p.set(...S.p); b.v.set(...S.v); b.py = b.p.y; b.through = S.through; const T = Math.min(ahead / 1000 * A.rate, 0.12), n = Math.ceil(T * 240); for (let i = 0; i < n; i++) stepBall(b, T / n, null); }
    for (const q of this.P) { q.lookAt = q.has ? null : b.p; if (!(q === p && pre)) this.follow(q, A.P[q.i], B && !(B.cut !== A.cut) ? B.P[q.i] : null, k, ex, dt, A.rate, ahead); }
    if (p) this.mine(p, dt, rdt, now, pre);
    if (b.state === 'held') { const h = b.holder; this.lastYaw = h.yaw; if (dt > 0) { const o = V().copy(b.p); h.ballPoint(b.p); b.v.subVectors(b.p, o).divideScalar(dt).clampLength(0, 9); } const d = h.st?.k === 'dunk'; b.w.set(d ? 0 : 5 * Math.cos(h.yaw), 0, d ? 0 : -5 * Math.sin(h.yaw)); }
    // a ball I just let go flies at once, then slides over to the server's version of the same shot
    const g = this.ghost; if (g) { const n = Math.max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) stepBall(g, dt / n, null); if (b.state !== 'held' || b.holder !== p) g.m += rdt / 0.45; b.p.lerpVectors(g.p, b.p, ease(g.m)); if (g.m >= 1) this.ghost = null; }
    // a ball that changes hands glides the last bit instead of snapping there
    { const o = this.bo || (this.bo = V()), l = this.bl; if (l && !cut && !this.ghost && (b.state !== was || b.holder !== this.bh)) { o.subVectors(l, b.p); if (o.length() > 2.5) o.set(0, 0, 0); } else if (cut) o.set(0, 0, 0); this.bh = b.holder; o.multiplyScalar(Math.exp(-13 * rdt)); b.p.add(o); (this.bl || (this.bl = V())).copy(b.p); }
    b.sync(dt); for (const q of this.P) q.glow(damp(q.body.mat.uniforms.uGlow.value, 0, 4, dt)); this.marks(); if (now - this.got > 1600 && !this.lag) { this.lag = 1; this.E.hud?.call(this.E.L(['Waiting for the server…', 'In attesa del server…']), 'info'); } else if (now - this.got < 400) this.lag = 0;
  }
  // everyone else: slide between two known positions
  follow(p, a, c, k, ex, dt, rate, ahead) {
    const L = (x, y) => (c ? lerp(x, y, k) : x); p.ox = damp(p.ox, 0, 7, dt); p.oz = damp(p.oz, 0, 7, dt); p.x = L(a.x, c?.x) + a.vx * ex + p.ox; p.z = L(a.z, c?.z) + a.vz * ex + p.oz; p.y = L(a.y, c?.y); p.vx = L(a.vx, c?.vx); p.vz = L(a.vz, c?.vz); p.yaw = c ? a.yaw + wrap(c.yaw - a.yaw) * k : a.yaw; p.stam = a.stam; p.hand = a.hand; p.hold = a.hold; p.handsUp = a.up ? 0.6 : 0; p.boost = a.boost ? 0.1 : 0; p.rolls = a.rolls;
    if (p.cur !== a.sn) { p.cur = a.sn; const d = a.sn ? p.defs.get(a.sn) : null; p.st = d ? { ...d } : null; if (p.st?.k === 'mv') p.dph = 0; } if (p.st) { const s = p.st; s.t = c && c.sn === a.sn ? lerp(a.st, c.st, k) : a.st + Math.min(ahead, 100) / 1000 * rate; s.rel = a.rel; s.done = a.done; s.h = a.h; s.auto = a.auto; }
    p.t += dt; p.k = damp(p.k, 16, 6, dt); const v = hyp(p.vx, p.vz); p.stance = damp(p.stance, a.stance && !p.has && !p.st ? 1 : 0, 10, dt); p.low = damp(p.low, p.has && (p.st?.k === 'mv' || (this.pressure(p) > 0.55 && v > 0.4)) ? 0.75 : 0, 9, dt); p.ready = a.ready ? this.b.p : null; p.ph += dt * cadence(v);
    if (p.has && !p.hold) { const e = ((a.dph - p.dph + 1.5) % 1) - 0.5; p.dph = (p.dph + e * Math.min(1, dt * 6) + 1) % 1; } p.animate(dt, this, v);
  }
  // me: buttons first, questions later
  mine(p, dt, rdt, now, pre) {
    const I = this.E.input.pads[0], idle = this.idle || !I, c = Math.cos(this.E.cam.yaw || 0), s = Math.sin(this.E.cam.yaw || 0), ix = idle ? 0 : I.x, iz = idle ? 0 : I.z, x = ix * c + iz * s, z = -ix * s + iz * c; let h = 0, d = 0; if (!idle) BTN.forEach((b, i) => { if (I.d[b]) h |= 1 << i; if (I.p[b]) d |= 1 << i; });
    this.relAt = null; if (pre) {
      this.own = 1; for (const k in p.cool) if (!(p.cool[k] > -9)) p.cool[k] = 0; const st = p.st; if (idle) { p.wish = { x: 0, z: 0, sprint: false, stance: false }; if (st && SHOT.includes(st.k)) this.letGo(p); } else this.drive(p, I, this.E.cam.yaw || 0, dt); if (p.st !== st && p.st?.k === 'mv') this.mvAt = now;
      p.update(dt, this); this.acts(p); this.nudge(p); this.own = 0; const R = this.N.P[p.i], a = p.st?.k, b = R.sn ? p.defs.get(R.sn)?.k : undefined; this.mis = a === b ? 0 : this.mis + rdt; if (this.mis > this.net.rtt / 1000 + 0.3) this.adopt(p, R, b ? p.defs.get(R.sn) : null);
    } else if (!idle) { p.wish.sprint = !!I.d.sprint; I.off = this.b.holder ? this.b.holder.team === p.team : this.poss === p.team; }
    this.press |= d; this.sendT -= rdt; if (d || h !== this.held_ || this.relAt != null || this.sendT <= 0) { this.sendT = 1 / 30; this.held_ = h; this.seq = (this.seq + 1) & 65535; this.net.raw(packInput(this.seq, x, z, h, this.press, this.relAt)); this.press = 0; if (pre) { this.hist.push({ q: this.seq, x: p.x, z: p.z }); if (this.hist.length > 90) this.hist.shift(); } }
  }
  nudge(a) { for (const b of this.P) { if (b === a) continue; const dx = a.x - b.x, dz = a.z - b.z, d = hyp(dx, dz) || 0.01; if (d < 0.62 && Math.abs(a.y - b.y) < 0.9) { const w = a.st?.k === 'dunk' || a.st?.k === 'layup' ? 0.15 : 0.5, k = (0.62 - d) / d * w; a.x += dx * k; a.z += dz * k; } } if (a.has && !a.air && this.flow === 'live') { a.x = clamp(a.x, -7.28, 7.28); a.z = clamp(a.z, -1.32, 12.15); } }
  fly(p, x, v) { p.has = p.hold = false; this.free = performance.now(); this.ghost = { p: x.clone(), v: v.clone(), py: x.y, m: 0 }; this.lastYaw = p.yaw; }
  release(p) { const s = p.st; if (s.rel != null) return; s.rel = s.t; const x = p.ballPoint(V()), k = s.kind_; this.sfx('release', p.x); this.fly(p, x, aimShot(x, 'in', 0, k === 'layup' && Math.abs(p.x) > 0.35).v); }
  slam(p) { const s = p.st; if (s.done) return; s.done = true; s.vy = 0; s.h = 0; const d = hyp(p.x, p.z) || 1; this.sfx('dunk', 0, 1); this.S.court.shakeRim(3.6); this.S.shake = 1.4; this.slamT = performance.now(); this.fly(p, V(p.x / d * 0.03, 3.16, p.z / d * 0.03), V(0, -5.6, 0)); }
  sendPass(p) { const s = p.st, q = s.to; s.sent = true; p.face = null; this.sfx('pass', p.x); if (!q) return; const x = p.ballPoint(V()), lob = s.kind !== 'chest', d = p.dist(q), T = lob ? 0.55 + d * 0.055 : 0.12 + d / 14; this.fly(p, x, V((q.x + q.vx * T * 0.7 - x.x) / T, ((lob ? 1.7 : 1.35) - x.y + 4.9 * T * T) / T, (q.z + q.vz * T * 0.7 - x.z) / T)); }
  // ---------- what the server says happened ----------
  happen(e) {
    const E = this.E, F = this.fx, L = E.L, now = performance.now(), at = i => this.P[i]; switch (e[0]) {
      case 'sfx': { const i = this.did.findIndex(d => d.n === e[1] && now - d.a < 900); if (i >= 0) { this.did.splice(i, 1); return; } if (e[1] === 'call') return; E.audio.play(e[1], { x: e[2], v: e[3] ?? undefined }); return; }
      case 'say': if (e[2] === 'info' && e[3] >= 0 && at(e[3]) !== this.me) return; E.hud.call(L(e[1]), e[2], at(e[3])); return; case 'res': if (at(e[1]) === this.me || e[2] === 'green') { E.hud.result(at(e[1]), e[2], e[3], e[4]); if (e[2] === 'green') at(e[1]).glow(0.8); } return; case 'plus': E.hud.plus(e[1], e[2], e[3] ? L(e[3]) : ''); return;
      case 'cheer': E.audio.cheer(e[1]); return; case 'burst': F.burst(V(...e[1]), e[2], e[3]); return; case 'spark': F.spark(...e.slice(1)); return; case 'comet': F.comet(e[1], e[2]); return; case 'confetti': F.confetti(e[1]); return; case 'dust': F.dust(e[1], e[2], e[3]); return;
      case 'rim': if (now - (this.slamT || 0) > 700) this.S.court.shakeRim(e[1]); return; case 'net': this.S.court.net.kick(e[1]); return; case 'shake': if (now - (this.slamT || 0) > 700) this.S.shake = e[1]; return; case 'wipe': E.hud.wipe(() => 0); return; case 'stats': e[1].forEach((s, i) => { if (at(i)) at(i).stats = s; }); return; case 'bub': this.bub(e[1], 8); return;
    }
  }
}
