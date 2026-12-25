// The game itself: possession, shots, passes, steals, blocks, rebounds, rules and score.
import { THREE, clamp, lerp, damp, wrap, ease, hyp, rr, pick, chance, seg, TAU } from '../util.js';
import { Player } from './player.js';
import { DUNKS } from './anim.js';
import { Ball, stepBall, lobTo, aimShot } from './ball.js';
import { C } from './court.js';
import { bodyShadow } from './shadowmat.js';
import { light } from '../shaders/toon.js';
import { think, receive } from './ai.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), G = 9.8;
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 0.75;
export const beyond = (x, z) => (z < C.cornerZ ? Math.abs(x) > C.corner : hyp(x, z) > C.arc);
export class Match {
  constructor(E, o) {
    this.E = E; this.o = { to: 11, pts: [1, 2], lv: 0.45, clock: 14, humans: [0], ...o }; this.P = []; this.S = E.stage; this.fx = E.fx; this.t = 0; this.score = [0, 0]; this.hype = 0.25; this.scale = 1; this.freeze = 0; this.slowT = 0; this.flow = 'wait'; this.ft = 0; this.fouls = [0, 0]; this.clock = this.o.clock; this.poss = 0; this.cleared = true; this.msg = [];
    this.o.teams.forEach((T, i) => T.players.forEach((q, k) => { const p = new Player({ ...q, team: i, idx: k, bare: this.o.bare }); p.i = this.P.length; p.human = !!q.human; p.style = T.style || {}; p.lv = T.lv ?? this.o.lv; p.ai = { t: rr(0, 0.3), lag: V(), spot: null, st: 0 }; this.S.actors.add(p.g); this.P.push(p); }));
    for (const p of this.P) p.man = this.team(1 - p.team)[p.idx % Math.max(1, this.team(1 - p.team).length)];
    this.lock = !!this.o.lock; this.b = new Ball(this.o.ball || 0, this.o.bare); this.S.actors.add(this.b.root); this.b.state = 'dead'; this.ctl = [null, null]; this.o.humans.forEach((t) => { this.ctl[t] = this.team(t)[0]; }); this.wasT = 0;
  }
  team(i) { return this.P.filter(p => p.team === i); } mates(p) { return this.P.filter(q => q.team === p.team && q !== p); } foes(p) { return this.P.filter(q => q.team !== p.team); }
  isHuman(p) { return this.lock ? p.human && !p.afk : this.ctl[p.team] === p; } near(p, list) { let b = null, d = 1e9; for (const q of list) { const e = p.dist(q); if (e < d) { d = e; b = q; } } return [b, d]; }
  pressure(p) { const f = this.foes(p); if (!f.length) return 0; const [, d] = this.near(p, f); return clamp(1 - (d - 0.8) / 1.5); }
  sfx(n, x, v) { this.E.audio?.play(n, { x, v }); }
  emit(k, d) { this.o.on?.(k, d, this); }
  say(txt, kind, p) { this.E.hud?.call(txt, kind, p); }
  cheer(v) { this.hype = Math.min(1, this.hype + v); this.E.audio?.cheer(v); }

  // ---------- setting up a possession ----------
  check(team, why) {
    this.flow = 'check'; this.ft = 0; this.poss = team; this.cleared = true; this.clock = this.o.clock; const O = this.team(team), D = this.team(1 - team), b = this.b; const side = chance(0.5) ? 1 : -1; const spots = [[0, 8.5], [5.7 * side, 4.3], [-5.7 * side, 4.3]];
    O.forEach((p, i) => { p.place(spots[i][0], spots[i][1]); p.ai.spot = null; p.ready = null; }); D.forEach((p, i) => { const q = O[i % O.length]; const [x, z] = i ? [q.x * 0.72, q.z * 0.72] : [0, 6.7]; p.place(x, z); p.yaw = Math.atan2(q.x - x, q.z - z); p.man = q; if (i < O.length) q.man = p; p.zone = i >= O.length ? (i % 2 ? 1 : -1) : 0; p.ai.lag.set(q.x, 0, q.z); }); O.forEach((p, i) => { p.zone = i >= D.length && D.length ? (i % 2 ? 1 : -1) : 0; if (!p.man || !D.includes(p.man)) p.man = D[i % D.length]; });
    b.shot = b.pass = null; b.through = false; b.v.set(0, 0, 0); this.lastPass = null; const giver = D[0] || O[0]; this.give(giver); giver.hold = true; this.fx.comet(false); this.b.mat.uniforms.uFire.value = 0; if (this.o.humans.includes(team)) this.ctl[team] = O[0]; if (this.o.humans.includes(1 - team)) this.ctl[1 - team] = D[0] || null; this.E.cam?.cut?.(this);
  }
  give(p) { for (const q of this.P) q.has = false; p.has = true; p.dph = 0; this.b.state = 'held'; this.b.holder = p; this.b.pass = null; this.fx.comet(false); if (this.o.humans.includes(p.team) && this.flow !== 'check') this.ctl[p.team] = p; }
  drop() { const h = this.b.holder; if (h) { h.has = h.hold = false; } this.b.holder = null; }
  gain(p, how) {
    const b = this.b, was = this.poss, shot = b.shot; this.drop(); this.give(p); p.hold = false; b.shot = null; b.last = p; p.ready = null; if (p.st?.k === 'steal') p.st = null;
    if (how === 'reb') { p.stats.reb++; this.emit('reb', p); this.say(L_(this, p.team === was ? ['OFFENSIVE BOARD', 'RIMBALZO D\'ATTACCO'] : ['REBOUND', 'RIMBALZO']), 'small', p); }
    if (p.team !== was) { this.poss = p.team; this.clock = this.o.clock; this.cleared = beyond(p.x, p.z) || !this.foes(p).length; if (!this.cleared && this.isHuman(p)) this.say(L_(this, ['TAKE IT BACK', 'PORTALA FUORI']), 'info', p); this.emit('turn', p); } else if (how === 'reb') this.clock = this.o.clock;
    if (how !== 'pass') p.set('catch', { high: b.p.y > 1.7 });
  }
  // ---------- shooting ----------
  contest(p, x = p.x, z = p.z) { let c = 0; const hd = hyp(x, z) || 1; for (const q of this.foes(p)) { if (q.st?.k === 'ankle' || q.st?.k === 'bump') continue; const dx = q.x - x, dz = q.z - z, d = hyp(dx, dz); if (d > 2.4) continue; const front = 0.55 + 0.45 * ((-x * dx - z * dz) / (hd * (d || 1))); const up = q.st?.k === 'block' ? 1 : q.stance > 0.5 || q.handsUp ? 0.68 : 0.46; c = Math.max(c, clamp(1.12 - (d - 0.45) / 1.75) * up * clamp(front + 0.15)); } return clamp(c); }
  prob(p, x, z, con, err = 0) { const d = hyp(x, z), k = p.sht; let b = d < 1.8 ? 0.8 + p.fin * 0.2 : lerp(0.66, 0.34, clamp((d - 1.8) / 6)) + (k - 0.5) * 0.62; if (d > 8) b -= (d - 8) * 0.13; return clamp(b * (1 - con * 0.7) * Math.exp(-err * err * 1.1) * lerp(0.86, 1, p.stam), 0.02, 0.97); }
  window(p, s) { const d = p.distHoop(), k = s.kind === 'dunk' ? p.fin : s.kind === 'layup' ? p.fin : p.sht, df = this.o.diffW ?? 1; let w = 0.03 + 0.042 * k; if (s.kind === 'jump') w *= (1 - 0.5 * clamp((d - 4.5) / 5)) * (s.fade ? 0.86 : 1) * (s.rhythm ? 1.12 : 1); else w *= 1.25; return Math.max(0.012, w * (1 - 0.72 * this.contest(p)) * lerp(0.62, 1, p.stam) * df); }
  startShot(p) {
    if (p.st && !(p.st.k === 'mv' && p.st.t > p.st.D * 0.55) && p.st.k !== 'catch' && p.st.k !== 'land') return false; if (!p.has || p.air) return false; if (!this.cleared) { if (this.isHuman(p)) this.say(L_(this, ['TAKE IT BACK', 'PORTALA FUORI']), 'info', p); return false; }
    const d = p.distHoop(), v = hyp(p.vx, p.vz), to = d > 0.1 ? -(p.vx * p.x + p.vz * p.z) / (d * (v || 1)) : 1, hot = v > 1.8 && to > 0.35, wasStep = p.st?.k === 'mv' && p.st.type === 'step'; p.hold = false; const s = { hand: p.hand, rel: null, rhythm: wasStep || p.boost > 0 }; const behind = p.z < -0.4;
    if (d < 1.7 || (hot && d < 3.6 && !behind)) {
      const reach = 1.5 + p.ath * 2, can = p.fin + p.ath > 1.18 && (this.isHuman(p) ? p.wish.sprint || d < 1.3 : p.wantDunk || chance((p.fin + p.ath - 0.95) * 0.95)) && d < reach && d > 0.75 && !behind && (hot || d < 1.5) && p.stam > 0.1;
      let ux = p.x / (d || 1), uz = p.z / (d || 1); if (uz < 0.28) { uz = 0.28; const n = Math.sqrt(1 - uz * uz); ux = Math.sign(ux || 1) * n; }
      if (can) { const o0 = Math.min(d, 2.05), run = d > o0 + 0.05 ? clamp((d - o0) / Math.max(v, 4.6), 0.06, 0.34) : 0.09, F = 0.46, con = this.contest(p); let kinds = ['tomahawk', 'two']; if (p.fin > 0.62) kinds.push('cradle'); if (p.fin > 0.7 && con < 0.45) kinds.push('windmill', 'reverse'); if (p.fin + p.ath > 1.5 && con < 0.35) kinds.push('spin'); const kind = p.wantDunk || kinds[Math.floor(this.roll(p) * kinds.length)]; p.wantDunk = null; p.set('dunk', { ...s, kind, dir: Math.atan2(-ux, -uz), run, F, T: run + F, sx: p.x, sz: p.z, ox: ux * o0, oz: uz * o0, tx: ux * 0.47 * p.h, tz: uz * 0.47 * p.h, H: 3.23 - 2.18 * p.h, hang: rr(0.22, 0.5), h: 0, vy: 0, sp: chance(0.5) ? 1 : -1 }); p.st.kind_ = 'dunk'; }
      else { const side = p.x > 0.15 ? 1 : p.x < -0.15 ? -1 : p.hand; const T = 0.5; let tx = ux * 0.72, tz = uz * 0.72; if (behind) { tx = Math.sign(p.x || 1) * 0.8; tz = 0.15; } p.hand = Math.abs(p.x) > 0.6 ? (p.x > 0 ? 1 : -1) * (behind ? -1 : 1) : p.hand; p.set('layup', { ...s, hand: p.hand, T, H: 0.42 + p.ath * 0.22, sx: p.x, sz: p.z, tx: d < 0.8 ? p.x : tx, tz: d < 0.8 ? p.z : tz }); p.st.kind_ = 'layup'; }
    } else { p.set('shoot', { ...s, T: lerp(0.66, 0.54, p.sht), H: 0.34 + p.ath * 0.2, fade: v > 2.6 && to < 0.2 }); p.st.kind_ = 'jump'; }
    const q = p.st; q.val = this.o.pts[beyond(p.x, p.z) ? 1 : 0]; if (!this.isHuman(p)) q.aiRel = q.T + gauss() * lerp(0.1, 0.03, p.lv * 0.6 + p.sht * 0.4) * (q.kind_ === 'jump' ? 1 : 0.8); this.sfx('squeak', p.x); this.emit('shot', p); return true;
  }
  letGo(p) { // the player let go of the button, or the clock ran out on the motion
    const s = p.st; if (!s || s.rel != null || !['shoot', 'layup', 'dunk'].includes(s.k) || s.auto) return; const at = this.held(p, s); if (s.k !== 'shoot' && at < 0.15) { s.auto = 1; return; } if (s.k === 'shoot' && Math.min(at, s.t) < s.T * 0.5) { s.due = 1; return; }
    if (s.judged) return; const w = this.window(p, { kind: s.kind_, fade: s.fade, rhythm: s.rhythm }), e = this.held(p, s) - s.T; s.judged = { e, w, green: Math.abs(e) <= w }; if (s.k === 'shoot') this.release(p); else if (s.k === 'layup' && s.t >= s.T * 0.8) this.release(p);
  }
  held(p, s) { return s.t; }
  release(p) {
    const s = p.st, b = this.b; if (s.rel != null) return; s.rel = s.t; const con = this.contest(p), d = p.distHoop(), J = s.judged || { e: gauss() * 0.05, w: 0, green: false, quiet: true }; if (!this.isHuman(p) && !J.quiet && !this.o.sure) J.green = Math.abs(J.e) <= J.w && chance(0.55 + p.lv * 0.45); const kind = s.kind_; let how, pr;
    if (J.green) { how = 'pure'; pr = 1; } else { pr = kind === 'layup' ? clamp((0.74 + p.fin * 0.26) * (1 - con * 0.55) * Math.exp(-((J.e / 0.22) ** 2)), 0.05, 0.97) : this.prob(p, p.x, p.z, con, J.e / 0.13); how = chance(pr) ? 'in' : 'out'; } if (this.o.sure) how = this.o.sure;
    b.p.copy(p.ballPoint(V())); const bank = kind === 'layup' ? Math.abs(p.x) > 0.35 && how !== 'pure' : how === 'in' && d < 5 && Math.abs(p.x) > 2 && p.z > 1 && p.z < 4 && chance(0.35); const a = aimShot(b.p, how === 'pure' && kind === 'layup' ? 'in' : how, J.e < 0 ? -1 : 1, bank && how === 'in'); this.drop(); b.v.copy(a.v); b.py = b.p.y; b.through = false; b.state = 'air'; b.w.set(-Math.cos(p.yaw) * 9, 0, Math.sin(p.yaw) * 9).multiplyScalar(-1); b.last = p; b.skip = p; b.skipT = 0.5; b.age = 0;
    b.shot = { by: p, val: s.val, kind, green: J.green, con, d, t: 0, hit: false, clean: how === 'pure', foul: null }; p.stats.fga++; if (J.green) p.stats.grn++; this.sfx('release', p.x); if (J.green) { this.fx.comet(true, '#3aff8a'); this.sfx('green'); this.fx.spark(b.p.x, b.p.y, b.p.z, '#5aff9a', 12, 2.4); p.glow(0.8); }
    this.judge(p, J, con); for (const q of this.foes(p)) if (q.st?.k === 'block' && q.dist(p) < 0.75 && q.air && chance(0.16 + (1 - q.def) * 0.2)) { b.shot.foul = q; } this.emit('release', { p, J, con, how });
  }
  judge(p, J, con) { if (J.quiet) return; if (this.isHuman(p) || J.green) { const e = J.e, a = Math.abs(e); this.E.hud?.result(p, J.green ? 'green' : e < 0 ? 'early' : 'late', J.green ? (con > 0.45 ? ['TOUGH SHOT!', 'TIRO DIFFICILE!'] : ['EXCELLENT!', 'PERFETTO!']) : a < J.w + 0.05 ? (e < 0 ? ['SLIGHTLY EARLY', 'APPENA PRESTO'] : ['SLIGHTLY LATE', 'APPENA TARDI']) : e < 0 ? ['EARLY', 'PRESTO'] : ['LATE', 'TARDI'], con); } }
  slam(p) {
    const s = p.st, b = this.b; if (s.done) return; s.done = true; s.vy = 0; const J = s.judged, con = this.contest(p, p.x, p.z), F = this.foes(p); let blk = null, post = null; for (const q of F) { const d = hyp(q.x - p.x, q.z - p.z); if (d < 1.25) { if (q.st?.k === 'block' && q.y > 0.18) { const fr = q.dist({ x: 0, z: 0 }) < 1.9; if (fr && !J?.green && chance(clamp(0.2 + q.def * 0.55 + q.ath * 0.2 - p.fin * 0.42, 0.06, 0.6))) blk = q; else post = q; } else if (d < 0.95) post = q; } }
    p.stats.fga++; if (J?.green) p.stats.grn++; if (blk && !this.o.sure) { s.hang = 0; p.has = false; b.p.copy(p.ballPoint(V())); this.blocked(blk, p); return; }
    const miss = !J?.green && !this.o.sure && chance(0.03 + con * 0.14 + (J ? clamp(Math.abs(J.e) * 1.1, 0, 0.3) : 0)); this.drop(); b.state = 'air'; b.last = p; b.skip = p; b.skipT = 0.8; b.age = 0; b.through = false; b.shot = { by: p, val: s.val, kind: 'dunk', green: J?.green, con, d: 1, t: 0, hit: false, clean: true, foul: null, name: s.kind, oop: s.oop }; const u = V(p.x, 0, p.z).normalize();
    if (miss) { b.p.set(u.x * 0.2, 3.24, u.z * 0.2); b.py = b.p.y; b.v.set(u.x * rr(2, 3.6), rr(3.4, 5), u.z * rr(2, 3.6)); s.hang = 0.05; this.sfx('rim', 0, 1); this.S.court.shakeRim(2.5); this.S.shake = 0.8; this.say(L_(this, ['STUFFED BY THE RIM', 'IL FERRO DICE NO']), 'bad', p); return; }
    b.p.set(u.x * 0.03, 3.16, u.z * 0.03); b.py = b.p.y; b.v.set(0, -5.6, 0); this.S.court.shakeRim(post ? 5 : 3.6); this.S.shake = post ? 2.4 : 1.4; this.sfx('dunk', 0, 1); this.fx.burst(V(0, 3.05, 0.15), J?.green ? 'green' : post ? 'red' : 'gold', post ? 2.8 : 2.1); this.freeze = post ? 0.13 : 0.06; this.slowT = post ? 0.55 : 0.2; p.stats.dnk++; b.shot.post = post; if (J) this.judge(p, J, con);
    if (post) { const a = Math.atan2(post.x - p.x, post.z - p.z); post.set('ankle', { D: 1.7, dir: chance(0.5) ? 1 : -1 }); post.y = 0; post.vx = Math.sin(a) * 3.4; post.vz = Math.cos(a) * 3.4; if (chance(0.12)) b.shot.foul = post; }
  }
  blocked(q, p) { const b = this.b; this.drop(); b.state = 'loose'; b.shot = null; b.pass = null; const a = Math.atan2(p.x, p.z) + rr(-1.1, 1.1); b.v.set(Math.sin(a) * rr(2, 4.2), rr(1, 2.8), Math.cos(a) * rr(2, 4.2)); b.w.set(rr(-9, 9), 0, rr(-9, 9)); b.last = q; b.skip = p; b.skipT = 0.5; b.age = 0; this.fx.comet(false); q.stats.blk++; this.fx.burst(b.p.clone(), 'blue', 2.2); this.freeze = 0.09; this.slowT = 0.35; this.S.shake = 1.5; this.sfx('block', b.p.x, 1); this.say(L_(this, pick([['REJECTED!', 'RESPINTO!'], ['NOT IN MY HOUSE', 'NON A CASA MIA'], ['BLOCKED!', 'STOPPATA!']])), 'blue', q); this.cheer(0.4); this.emit('block', q); }
  // ---------- passing ----------
  pass(p, kind = 'chest', dir) {
    if (!p.has || (p.st && !['mv', 'catch', 'land'].includes(p.st.k) && !(p.st.k === 'shoot' && p.st.rel == null))) return false; const M = this.mates(p); if (!M.length) return false; let best = null, bs = -9; for (const q of M) { if (q.st?.k === 'ankle') continue; const a = Math.atan2(q.x - p.x, q.z - p.z); let s = dir ? Math.cos(wrap(a - dir)) * 2 : 0; const [, d] = this.near(q, this.foes(p)); s += clamp(d / 3) * 0.8; if (kind === 'alley') s += clamp(1 - q.distHoop() / 8); if (s > bs) { bs = s; best = q; } } if (!best) return false; const q = best;
    p.hold = false; p.air && (p.y = p.y); if (kind === 'alley') { const d = q.distHoop(); if (d > 7.6 || !this.cleared || q.st) kind = 'lob'; }
    p.set('pass', { D: 0.34, kind, to: q, sent: false }); p.face = Math.atan2(q.x - p.x, q.z - p.z); return true;
  }
  sendPass(p) {
    const s = p.st, q = s.to, b = this.b; s.sent = true; b.p.copy(p.ballPoint(V())); this.drop(); p.face = null; b.state = 'pass'; b.last = p; b.skip = p; b.skipT = 0.3; b.age = 0; b.py = b.p.y; b.tried = new Set(); this.sfx('pass', p.x);
    if (s.kind === 'alley') { const d = q.distHoop() || 1; let ux = q.x / d, uz = q.z / d; if (uz < 0.3) { uz = 0.3; ux = Math.sign(ux || 1) * 0.954; } const o0 = Math.min(d, 2.05), run = clamp((d - o0) / 6.2, 0.22, 0.95), F = 0.52; q.st = null; q.set('dunk', { kind: pick(q.fin > 0.7 ? ['tomahawk', 'two', 'windmill', 'reverse'] : ['tomahawk', 'two']), hand: q.hand, dir: Math.atan2(-ux, -uz), run, F, T: run + F, sx: q.x, sz: q.z, ox: ux * o0, oz: uz * o0, tx: ux * 0.47 * q.h, tz: uz * 0.47 * q.h, H: 3.23 - 2.18 * q.h, hang: 0.5, h: 0, vy: 0, sp: 1, oop: p, kind_: 'dunk', val: this.o.pts[0], rel: null, auto: 1 }); const T = run + F * 0.66, tg = V(ux * 0.85, 3.42, uz * 0.85); b.v.set((tg.x - b.p.x) / T, (tg.y - b.p.y + 0.5 * G * T * T) / T, (tg.z - b.p.z) / T); b.pass = { from: p, to: q, kind: 'alley', T, t: 0 }; if (this.o.humans.includes(p.team)) this.ctl[p.team] = q; this.say(L_(this, ['ALLEY…', 'ALLEY…']), 'info', p); return; }
    const d = p.dist(q), lob = s.kind === 'lob', T = lob ? 0.55 + d * 0.055 : 0.12 + d / 14; const tx = clamp(q.x + q.vx * T * 0.7, -7.1, 7.1), tz = clamp(q.z + q.vz * T * 0.7, -1.1, 12), ty = lob ? 1.7 : 1.35; b.v.set((tx - b.p.x) / T, (ty - b.p.y + 0.5 * G * T * T) / T, (tz - b.p.z) / T); b.w.set(rr(-3, 3), 0, rr(-3, 3)); b.pass = { from: p, to: q, kind: s.kind, T, t: 0 }; q.ready = b.p; if (q.team === p.team && this.o.humans.includes(p.team)) this.ctl[p.team] = q;
  }
  // ---------- dribble moves ----------
  move(p, type, x = 0, z = 0) {
    if (!p.has || p.hold || p.air || !p.can('mv') || (p.st && !(p.st.k === 'mv' && p.st.t > p.st.D * 0.6) && p.st.k !== 'catch')) return false; if (p.stam < 0.05) return false; const st = hyp(x, z), d = p.distHoop() || 1, hx = -p.x / d, hz = -p.z / d; p.stam = Math.max(0, p.stam - 0.07); let dx, dz, D, sp; const lt = [Math.cos(p.yaw), -Math.sin(p.yaw)], from = p.hand; const [f, fd] = this.near(p, this.foes(p)); let name = type;
    if (type === 'step') { dx = -hx * 0.95 + (st > 0.3 ? x * 0.5 : 0); dz = -hz * 0.95 + (st > 0.3 ? z * 0.5 : 0); D = 0.32; sp = 5.4 + p.hnd * 1.2; if (p.z > 11.4) return false; } else if (type === 'hesi') { D = 0.36; dx = dz = 0; sp = 0; } else { if (type === 'cross') { const v = hyp(p.vx, p.vz), r = this.roll(p); name = fd < 1.15 && v > 2.6 && p.hnd > 0.6 && r < 0.6 ? 'spin' : v > 4 ? 'behind' : r > 0.6 ? 'legs' : 'cross'; } const sd = -from; dx = lt[0] * sd + (st > 0.3 ? x * 0.75 : hx * 0.35); dz = lt[1] * sd + (st > 0.3 ? z * 0.75 : hz * 0.35); D = name === 'spin' ? 0.46 : name === 'behind' ? 0.38 : 0.34; sp = 4.7 + p.hnd * 2; } const n = hyp(dx, dz) || 1; dx /= n; dz /= n;
    p.set('mv', { type: name, hand: from, D, dx, dz, sp, dirL: dx * lt[0] + dz * lt[1], y0: p.yaw, turn: from }); p.cool.mv = D + lerp(0.34, 0.16, p.hnd); this.sfx('squeak', p.x); this.fx.dust(p.x, p.z, 4); this.emit('move', { p, type: name });
    this.crack(p, f, fd, type, dx, dz); p.combo = (p.combo || 0) + 1; p.comboT = 1.2; return true;
  }
  // the same press gives the same move on every screen
  roll(p) { const x = Math.sin(((p.rolls = ((p.rolls || 0) + 1) & 255) + p.i * 31.7) * 78.233) * 43758.5453; return x - Math.floor(x); }
  // what a dribble move does to the man in front
  crack(p, f, fd, type, dx, dz) {
    if (f && fd < 2.1 && !(f.cool.brk > 0) && f.st?.k !== 'ankle' && !f.air) { const fv = (f.vx * dx + f.vz * dz) / 5; let c = 0.1 + (p.hnd - f.def) * 0.7 + clamp(-fv) * 0.42 + (f.st?.k === 'steal' ? 0.42 : 0) + (f.wish.sprint ? 0.12 : 0) - (f.stance > 0.6 && !f.st ? 0.07 : 0) + (type === 'step' ? -0.03 : 0) + (p.combo || 0) * 0.07; if (this.isHuman(p)) c *= this.o.easy ?? 1; if (type === 'hesi') { if (chance(0.3 + p.hnd * 0.4)) f.slow = 0.45; } else if (chance(clamp(c, 0.03, 0.72)) || this.o.breaker) { const s = Math.sign(dx * Math.cos(f.yaw) - dz * Math.sin(f.yaw)) || 1; f.set('ankle', { D: rr(1.25, 1.7), dir: -s }); f.cool.brk = 5; p.stats.ank++; p.boost = 0.6; this.say(L_(this, ['ANKLE BREAKER!', 'CAVIGLIE ROTTE!']), 'gold', p); this.fx.burst(V(f.x, 0.35, f.z), 'gold', 1.5); this.slowT = 0.45; this.sfx('ohh'); this.cheer(0.4); this.emit('ankle', p); } else if (chance(0.55)) f.slow = 0.22 + p.hnd * 0.16; }
  }
  // ---------- defence ----------
  steal(p) { if (p.busy('mv', 'catch') || p.air || !p.can('stl')) return false; p.cool.stl = 0.95; const h = this.b.holder; let tgt = null; if (h && h.team !== p.team && p.dist(h) < 1.7) { const w = h.ballPoint(V()), [x, z] = p.local(w.x, w.z); tgt = [clamp(x, -0.5, 0.5), clamp(w.y, 0.55, 1.3), clamp(z, 0.3, 0.75)]; p.face = Math.atan2(h.x - p.x, h.z - p.z); } p.set('steal', { D: 0.36, hand: tgt && tgt[0] > 0 ? 1 : -1, tgt, done: false }); return true; }
  trySteal(p) {
    p.st.done = true; p.face = null; const h = this.b.holder; if (!h || h.team === p.team || p.dist(h) > 1.3 || this.flow !== 'live' || h.air) return; const u = Math.abs(2 * h.dph - 1), mv = h.st?.k === 'mv', loose = mv ? (h.st.type === 'hesi' ? 0.3 : 0.2) : u < 0.55 ? 0.34 : 0, back = Math.cos(wrap(Math.atan2(p.x - h.x, p.z - h.z) - h.yaw)); let c = 0.07 + p.def * 0.3 - h.hnd * 0.22 + loose + (back > 0.2 ? 0.06 : -0.12) + (h.stam < 0.2 ? 0.1 : 0); if (this.o.steal) c = 1;
    if (chance(clamp(c, 0.02, 0.62))) { p.stats.stl++; h.stats.to++; h.set('bump', { D: 0.4 }); this.fx.burst(this.b.p.clone(), 'blue', 1.3); this.sfx('steal', p.x); this.say(L_(this, ['STEAL!', 'RUBATA!']), 'blue', p); this.gain(p, 'steal'); p.boost = 0.8; this.cheer(0.25); this.emit('steal', p); }
    else if (loose < 0.1 && chance(0.5)) { p.slow = 0.7; p.stam = Math.max(0, p.stam - 0.18); this.fouls[p.team]++; this.say(L_(this, ['REACH-IN', 'FALLO DI MANO']), 'bad', p); this.sfx('whistle', 0, 0.35); if (this.fouls[p.team] % 4 === 0) this.dead(h.team, ['FOUL · BALL BACK', 'FALLO · PALLA A NOI'], 1); } else p.slow = 0.28;
  }
  jump(p) { if (p.busy('mv', 'catch') || p.air || !p.can('jmp') || p.has) return false; p.cool.jmp = 0.5; const b = this.b, held = b.state === 'held'; const h = b.holder; if (held && h) p.face = Math.atan2(h.x - p.x, h.z - p.z); else p.face = Math.atan2(b.p.x - p.x, b.p.z - p.z); const reb = !held && !(b.shot && b.age < 0.3); p.set(reb ? 'reb' : 'block', { hand: 1, D: reb ? 0.6 : 0.62, H: 0.5 + p.ath * 0.42 }); this.sfx('squeak', p.x); return true; }

  // ---------- one frame ----------
  update(rdt) {
    if (this.freeze > 0) { this.freeze -= rdt; rdt *= 0.04; } let k = 1; if (this.slowT > 0) { this.slowT -= rdt; k = 0.38; } this.scale = damp(this.scale, k, 14, rdt); const dt = Math.min(rdt, 1 / 24) * this.scale * (this.o.speed || 1); this.dt = dt; this.t += dt; this.ft += dt;
    if (this.flow !== 'wait') this.controls(dt); for (const p of this.P) { p.lookAt = p.has ? null : this.b.p; if (!this.isHuman(p) || this.auto) think(this, p, dt); if (this.flow !== 'live' && this.flow !== 'inbound') { p.wish.x = this.flow === 'dead' && p.st?.k !== 'idle' ? p.wish.x * 0.9 : 0; p.wish.z = 0; p.wish.stance = this.flow === 'check' && p.team !== this.poss; } p.comboT = (p.comboT || 0) - dt; if (p.comboT < 0) p.combo = 0; p.glow(damp(p.body.mat.uniforms.uGlow.value, 0, 4, dt)); }
    for (const p of this.P) { p.update(dt, this); this.acts(p); }
    this.bodies(dt); this.ball(dt); this.rules(dt);
    this.hype = damp(this.hype, this.o.hype ?? 0.22, 0.32, dt); light.uHype.value = this.hype; if (!this.o.bare) this.marks();
  }
  // whatever a player is in the middle of: let go, slam, throw, reach
  acts(p) { const s = p.st; if (!s) { if (p.face != null && !p.has) p.face = p.stance > 0.4 ? p.face : null; return; }
      if (s.k === 'shoot') { if (s.due && s.t >= s.T * 0.5) { s.due = 0; this.letGo(p); } if (s.aiRel && s.t >= s.aiRel) { s.judged = { e: s.aiRel - s.T, w: this.window(p, { kind: 'jump', fade: s.fade }), green: this.o.sure === 'pure' }; this.release(p); } else if (s.rel == null && s.t > s.T * 1.32 + (this.o.grace || 0)) { if (p.has) { s.judged = { e: s.t - s.T, w: 0, green: false }; this.release(p); } } }
      else if (s.k === 'layup') { if (s.rel == null && s.t >= s.T) { if (s.aiRel) s.judged = { e: s.aiRel - s.T, w: this.window(p, { kind: 'layup' }), green: false }; if (s.judged || s.auto || s.t > s.T * 1.25) this.release(p); } } else if (s.k === 'dunk') { if (s.oop && !p.has && !s.done && this.b.pass?.to !== p) { s.done = true; s.hang = 0; } if (!s.done && s.t >= s.T) { if (p.has) { if (s.aiRel) { const w = this.window(p, { kind: 'dunk' }); s.judged = { e: s.aiRel - s.T, w, green: Math.abs(s.aiRel - s.T) < w && chance(0.3 + p.lv * 0.4) }; } this.slam(p); } else { s.done = true; s.hang = 0; } } }
      else if (s.k === 'pass' && !s.sent && s.t > 0.17) this.sendPass(p); else if (s.k === 'steal' && !s.done && s.t > 0.15) this.trySteal(p); }
  marks() {
    for (let i = 0; i < 2; i++) { const p = this.ctl[i]; this.fx.ring(i, p && this.flow !== 'wait' && !this.film ? p : null, this.o.humans.length > 1 && i === 1 ? '#4ab8ff' : '#ff9a2a', p ? p.stam : 1); }
    const b = this.b, L = this.fx.land; if ((b.state === 'loose' || (b.shot && b.shot.hit)) && b.p.y > 0.7 && this.flow === 'live') { const q = this.landing(); L.visible = true; L.position.set(q.x, 0.013, q.z); L.scale.setScalar(0.5); L.material.uniforms.on.value = 0.6; } else L.visible = false;
  }
  landing(y = 0.3) { const b = this.b, v = b.v.y, T = (v + Math.sqrt(Math.max(0, v * v + 2 * G * Math.max(0, b.p.y - y)))) / G; return { x: b.p.x + b.v.x * T * 0.95, z: b.p.z + b.v.z * T * 0.95, T }; }
  controls(dt) {
    if (this.lock) { for (const p of this.P) if (p.pad && !p.afk) this.drive(p, p.pad, 0, dt); return; }
    for (const t of this.o.humans) { const i = this.o.humans.length > 1 ? t : 0; if (this.ctl[t]) this.drive(this.ctl[t], this.E.input.pads[i], this.E.cam.yaw || 0, dt); }
  }
  // one person's buttons moving one player
  drive(p, I, cam, dt) {
      const t = p.team, off = this.b.holder ? this.b.holder.team === t : this.poss === t; const c = Math.cos(cam), s = Math.sin(cam); const w = p.wish; w.x = I.x * c + I.z * s; w.z = -I.x * s + I.z * c; w.sprint = !!I.d.sprint; w.stance = !off && !!I.d.hesi; I.off = off; if (this.auto || (this.flow !== 'live' && this.flow !== 'inbound')) return; const m = hyp(w.x, w.z), dir = m > 0.3 ? Math.atan2(w.x, w.z) : null; if (m < 0.3 && this.b.state === 'pass' && this.b.pass?.to === p && this.b.pass.kind !== 'alley') receive(this, p);
      if (p.has) {
        if (this.flow === 'inbound') { if (I.p.pass || I.p.lob || I.p.shoot) this.pass(p, 'chest', dir); return; }
        if (p.st && ['shoot', 'layup', 'dunk'].includes(p.st.k)) { if (I.r.shoot || (!I.d.shoot && !p.st.auto)) this.letGo(p); if (I.p.pass && p.st.rel == null && p.st.k === 'shoot') this.pass(p, 'chest', dir); }
        else if (I.p.shoot) this.startShot(p); else if (I.p.pass) this.pass(p, 'chest', dir); else if (I.p.lob) this.pass(p, 'alley', dir); else if (I.p.cross) this.move(p, 'cross', w.x, w.z); else if (I.p.step) this.move(p, 'step', w.x, w.z); else if (I.p.hesi) this.move(p, 'hesi', w.x, w.z);
      } else if (p.st?.k === 'dunk' && p.st.oop) { /* in the air already */ } else {
        const h = this.b.holder; if (!off) { if (h && p.dist(h) < 3.2 && !w.sprint) p.face = Math.atan2(h.x - p.x, h.z - p.z); else if (!p.st) p.face = null; if (w.stance && h && p.dist(h) < 2.6 && m < 0.15) { const d = h.distHoop() || 1, gx = h.x - h.x / d * 1.05, gz = h.z - h.z / d * 1.05, ex = gx - p.x, ez = gz - p.z, e = hyp(ex, ez); if (e > 0.12) { w.x = ex / e * Math.min(1, e * 2); w.z = ez / e * Math.min(1, e * 2); } } }
        if (I.p.shoot) this.jump(p); if (!off && I.p.pass) this.steal(p); if (I.p.cross && !off && !this.lock) this.swap(t); if (off && I.p.pass && this.lock) this.shout(p); p.handsUp = !off && I.d.hesi ? 0.6 : 0;
      }
  }
  // calling for the ball: a computer team-mate holding it will look for you first
  shout(p) { const h = this.b.holder; if (!h || h.team !== p.team || h === p || p.shoutT > this.t) return; p.shoutT = this.t + 1; this.sfx('call', p.x); this.emit('call', p); if (!this.isHuman(h) && this.flow === 'live' && !h.air) this.pass(h, 'chest', Math.atan2(p.x - h.x, p.z - h.z)); }
  swap(t) { const T = this.team(t), b = this.b, c = this.ctl[t]; const o = T.filter(p => p !== c && p.st?.k !== 'ankle'); if (!o.length) return; const tg = b.holder || b.p; o.sort((a, q) => hyp(a.x - tg.x, a.z - tg.z ) - hyp(q.x - tg.x, q.z - tg.z)); this.ctl[t] = o[0]; }
  // take over whoever is guarding this man (automatic switching)
  swapTo(h) { const t = 1 - h.team; if (!this.o.humans.includes(t)) return; const g = this.team(t).filter(p => p.st?.k !== 'ankle').sort((a, b) => a.dist(h) - b.dist(h))[0]; if (g) this.ctl[t] = g; }
  bodies(dt) {
    const P = this.P; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], b = P[j], dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz) || 0.01, m = 0.62; if (d < m && Math.abs(a.y - b.y) < 0.9) { const wa = a.st?.k === 'dunk' || a.st?.k === 'layup' ? 0.15 : a.stance > 0.5 ? 0.3 : 0.5, wb = b.st?.k === 'dunk' || b.st?.k === 'layup' ? 0.15 : b.stance > 0.5 ? 0.3 : 0.5, k = (m - d) / d, s = wa + wb; a.x -= dx * k * wa / s; a.z -= dz * k * wa / s; b.x += dx * k * wb / s; b.z += dz * k * wb / s;
      for (const [p, q, sg] of [[a, b, 1], [b, a, -1]]) if (p.has && q.team !== p.team && !p.air && !p.st) { const into = (p.vx * dx + p.vz * dz) * sg / d; if (into > 1.5) { const f = Math.exp(-dt * (q.stance > 0.5 ? 9 : 5) * (1.2 - p.fin * 0.5)); p.vx *= f; p.vz *= f; } } } }
    const h = this.b.holder; if (h && !h.air && this.flow === 'live') { h.x = clamp(h.x, -C.side + 0.22, C.side - 0.22); h.z = clamp(h.z, C.base + 0.25, C.half - 0.25); }
  }
  ball(dt) {
    const b = this.b, H = this.S.court; b.age = (b.age || 0) + dt; b.skipT = (b.skipT || 0) - dt;
    if (b.state === 'held') { const h = b.holder; const o = b.p.clone(); h.ballPoint(b.p); if (dt > 0) b.v.subVectors(b.p, o).divideScalar(dt).clampLength(0, 9); const d = h.st?.k === 'dunk'; b.w.set(d ? 0 : 5 * Math.cos(h.yaw), 0, d ? 0 : -5 * Math.sin(h.yaw)); b.sync(dt); b.mat.uniforms.uFire.value = damp(b.mat.uniforms.uFire.value, d && h.st.judged?.green ? 1 : 0, 8, dt); }
    else {
      const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n; if (b.shot) b.shot.t += dt; if (b.pass) b.pass.t += dt;
      for (let i = 0; i < n; i++) stepBall(b, h, (k, v) => { if (k === 'floor') { this.sfx('bounce', b.p.x, clamp(v / 6)); if (b.state === 'pass') { b.state = 'loose'; b.pass = null; } if (b.shot && b.state === 'air') { b.shot.hit = true; } b.floor = 1; } else if (k === 'rim') { this.sfx('rim', b.p.x, clamp(v / 5)); H.shakeRim(v * 0.35 * (Math.random() < 0.5 ? 1 : -1)); if (b.shot) b.shot.hit = true; this.fx.comet(false); this.emit('rim', b); } else if (k === 'glass') { this.sfx('glass', 0, clamp(v / 6)); if (b.shot) b.shot.hit = true; } else if (k === 'net') { H.net.kick(v); this.sfx('net', 0, 1); this.scored(); } });
      if (b.state === 'pass' && b.pass?.kind === 'alley') { const q = b.pass.to; if (b.pass.t >= b.pass.T - 0.02) { if (q.st?.k === 'dunk' && !q.st.done) { q.has = true; b.holder = q; b.state = 'held'; b.last = q; this.lastPass = { from: b.pass.from, to: q, t: this.t }; b.pass = null; this.sfx('catch', q.x); this.fx.comet(true, '#ffb03a'); } else { b.state = 'loose'; b.pass = null; } } }
      b.sync(dt);
    }
    // hands on the ball
    if (this.flow === 'live' || this.flow === 'check' || this.flow === 'inbound') this.touch();
  }
  touch() {
    const b = this.b; if (b.state === 'held' || b.state === 'dead') return; const hr = hyp(b.p.x, b.p.z);
    if (b.state === 'pass') { const P = b.pass; for (const q of this.P) { if (q === b.last || q.st?.k === 'ankle') continue; const d = hyp(b.p.x - q.x, b.p.z - q.z); if (q === P.to) { if (P.kind === 'alley') continue; if (d < 0.7 && b.p.y < 2.35 + q.y || (P.t > P.T * 0.8 && d < 1.15 && b.p.y < 2.1)) { this.lastPass = { from: P.from, to: q, t: this.t }; q.st = null; this.sfx('catch', q.x); this.gain(q, 'pass'); q.set('catch', { high: b.p.y > 1.7 }); if (this.flow !== 'live') { this.flow = 'live'; this.ft = 0; this.clock = this.o.clock; this.emit('live'); } return; } } else if (q.team !== P.from.team && this.flow === 'live' && !b.tried.has(q)) { const rch = q.st?.k === 'steal' || q.st?.k === 'block' ? 0.8 : 0.5; if (d < rch && b.p.y < 2.25 + q.y) { b.tried.add(q); if (chance((q.st?.k === 'steal' || q.st?.k === 'block' ? 0.7 : 0.1) + q.def * 0.22)) { q.stats.stl++; P.from.stats.to++; this.say(L_(this, ['INTERCEPTED!', 'INTERCETTATA!']), 'blue', q); this.sfx('steal', q.x); this.cheer(0.2); this.gain(q, 'steal'); this.emit('steal', q); return; } } } } if (P.t > P.T + 0.5) { b.state = 'loose'; b.pass = null; } return; }
    // a shot on its way can be blocked before it starts to fall
    if (b.state === 'air' && b.shot && !b.shot.hit && b.v.y > 0 && b.age < 0.4) { for (const q of this.foes(b.shot.by)) { if (q.st?.k !== 'block' || q.y < 0.1) continue; const m = Math.min(q.hands[0].distanceTo(b.p), q.hands[1].distanceTo(b.p)), near = hyp(q.x - b.p.x, q.z - b.p.z); if ((m < 0.36 || (near < 0.7 && b.p.y < q.y + 2.42)) && !b.shot.tried?.has(q)) { (b.shot.tried ||= new Set()).add(q); const c = clamp(0.14 + q.def * 0.42 + (q.h - 1) * 2 - (b.shot.green ? 0.35 : 0) - (b.shot.kind === 'jump' ? 0.12 : 0), 0.08, 0.9); if (chance(c) || this.o.block) { this.blocked(q, b.shot.by); return; } } } }
    if (b.state === 'air' && b.shot) { const s = b.shot; if (!(s.hit || (b.v.y < 0 && b.p.y < 2.6))) return; }
    if (b.p.y > 2.75 && hr < 0.42) return; let best = null, bd = 9; for (const q of this.P) { if (q === b.skip && b.skipT > 0) continue; const k = q.st?.k; if (['ankle', 'bump', 'shoot', 'layup', 'dunk', 'pass', 'cele'].includes(k)) continue; const d = hyp(b.p.x - q.x, b.p.z - q.z), up = k === 'reb' || k === 'block', r = up ? 0.8 : 0.58, top = (up ? 2.45 : 2.1) * q.h + q.y; if (d < r && b.p.y < top) { const s = d - (up ? 0.3 : 0); if (s < bd) { bd = s; best = q; } } } if (best) { const reb = b.shot || b.missed; b.missed = false; this.sfx('catch', best.x); this.gain(best, reb ? 'reb' : 'loose'); }
  }
  scored() {
    const b = this.b, s = b.shot; if (this.flow !== 'live') return; if (!s) return; const p = s.by, tm = p.team; let v = s.val; const and1 = !!s.foul; if (and1) v++; this.score[tm] += v; p.stats.pts += v; p.stats.fgm++; b.shot = null; b.state = 'air';
    const lp = this.lastPass; let ast = null; if (lp && lp.to === p && lp.from.team === tm && this.t - lp.t < 3.2) { ast = lp.from; ast.stats.ast++; } this.streak = this.streak?.p === p ? { p, n: this.streak.n + 1 } : { p, n: 1 };
    const three = s.val === this.o.pts[1] && s.kind === 'jump'; if (s.kind !== 'dunk') { this.fx.spark(0, 2.85, 0, s.green ? '#5aff9a' : '#ffd27a', s.green ? 24 : 12, 3.2); if (s.green) this.fx.burst(V(0, 3.0, 0.1), 'green', 1.5); }
    const big = s.kind === 'dunk' ? (s.oop ? ['ALLEY-OOP!', 'ALLEY-OOP!'] : s.post ? ['POSTERIZED!', 'IN TESTA!'] : { windmill: ['WINDMILL!', 'MULINO!'], spin: ['THREE-SIXTY!', 'TRECENTOSESSANTA!'], reverse: ['REVERSE JAM!', 'ROVESCIATA!'], cradle: ['ROCK THE CRADLE!', 'CULLA!'], two: ['TWO-HAND SLAM!', 'A DUE MANI!'] }[s.name] || ['SLAM!', 'SCHIACCIATA!']) : three ? (s.d > 8 ? ['FROM THE STREET!', 'DALLA STRADA!'] : s.clean ? ['SWISH!', 'SOLO RETE!'] : ['FROM DEEP!', 'DA LONTANO!']) : s.clean && s.kind === 'jump' ? ['SWISH!', 'SOLO RETE!'] : s.kind === 'layup' ? ['BUCKET', 'CANESTRO'] : ['GOOD!', 'BUONO!'];
    this.say(L_(this, big), s.kind === 'dunk' ? (s.post ? 'red' : 'gold') : s.green ? 'green' : 'white', p); this.E.hud?.plus(tm, v, and1 ? L_(this, ['AND-1!', 'E UNO!']) : this.streak.n >= 3 ? L_(this, ['ON FIRE', 'IN FIAMME']) : ''); this.cheer(s.kind === 'dunk' ? (s.post || s.oop ? 0.95 : 0.7) : three ? 0.5 : 0.28); if (and1) this.sfx('whistle', 0, 0.5); this.emit('score', { p, v, s, ast });
    const to = this.o.to, win = (this.score[tm] >= to && this.score[tm] - this.score[1 - tm] >= 2) || (this.o.cap && this.t > this.o.cap && this.score[tm] > this.score[1 - tm]); if (this.o.gym) { this.flow = 'dead'; this.ft = 0; this.deadT = 1.0; this.next = tm; return; } if (win) this.over(tm); else { this.flow = 'dead'; this.ft = 0; this.deadT = s.kind === 'dunk' ? 2.1 : 1.6; this.next = 1 - tm; this.why = null; } setTimeout(() => { if (this.gone) return; for (const q of this.team(tm)) if (!q.st && q !== p) q.set('cele', { D: 1.4, kind: pick([0, 3]) }); if (!p.st || p.st.k === 'land') p.set('cele', { D: 1.6, kind: pick([0, 1, 2, 3]) }); }, 450);
  }
  dead(team, txt, d = 1.1) { if (this.flow !== 'live') return; this.flow = 'dead'; this.ft = 0; this.deadT = d; this.next = team; if (txt) this.say(L_(this, txt), 'info'); }
  inbound(team, x, z) { const O = this.team(team); if (O.length < 2) return this.check(team); const D = this.team(1 - team); this.check(team); this.flow = 'inbound'; this.ft = 0; const sx = Math.abs(x) >= C.side - 0.1 ? Math.sign(x) * (C.side + 0.35) : clamp(x, -6, 6), bz = Math.abs(x) >= C.side - 0.1 ? clamp(z, 0, 10) : z < 0 ? C.base - 0.35 : C.half + 0.35; const p = O[0]; p.place(sx, bz, Math.atan2(-sx, 5 - bz)); this.give(p); p.hold = true; D[0].place(sx * 0.82, lerp(bz, 5, 0.22)); if (O[1]) O[1].place(1.5, 6.5); if (this.o.humans.includes(team)) this.ctl[team] = p; }
  rules(dt) {
    const b = this.b; this.wasT = this.t;
    if (this.flow === 'check') { const g = b.holder; if (g && this.ft > (this.o.checkT ?? 0.75) && !g.st && b.state === 'held') { const o = this.team(this.poss)[0]; if (g === o) { g.hold = false; this.flow = 'live'; this.ft = 0; this.emit('live'); } else { g.set('pass', { D: 0.34, kind: 'chest', to: o, sent: false }); } } if (this.ft > 3) { this.gain(this.team(this.poss)[0], 'loose'); this.flow = 'live'; } return; }
    if (this.flow === 'inbound') { const p = b.holder; if (p && !p.st && (this.ft > 3.5 || (!this.isHuman(p) && this.ft > 0.55))) this.pass(p, 'chest', null); if (this.ft > 6) this.flow = 'live'; return; }
    if (this.flow === 'dead') { if (this.ft > this.deadT) { if (this.o.gym) { this.o.gym(this); return; } const f = () => { if (!this.gone) { if (this.oob) { const [x, z] = this.oob; this.oob = null; this.inbound(this.next, x, z); } else this.check(this.next); } }; this.flow = 'wipe'; this.E.hud?.wipe ? this.E.hud.wipe(f) : f(); } return; } if (this.flow !== 'live') return;
    if (!this.cleared && b.holder && beyond(b.holder.x, b.holder.z)) { this.cleared = true; if (this.isHuman(b.holder)) this.say(L_(this, ['CLEAR', 'LIBERO']), 'info', b.holder); }
    if (b.state === 'air' && b.shot && b.shot.hit && b.v.y < 0 && b.p.y < 2.8) { const s = b.shot; if (s.foul) { b.shot = null; this.sfx('whistle', 0, 0.6); return this.dead(s.by.team, ['SHOOTING FOUL · BALL BACK', 'FALLO SUL TIRO · PALLA A NOI'], 1.2); } b.state = 'loose'; b.missed = true; this.emit('miss', s); }
    if (this.o.clock && !this.o.gym) { if (b.state === 'held' || b.state === 'pass' || (b.state === 'loose' && !b.missed)) { const c = this.clock; this.clock -= dt; if (c > 5 && this.clock <= 5) this.sfx('tick'); else if (this.clock < 5 && Math.floor(c) !== Math.floor(this.clock)) this.sfx('tick'); if (this.clock <= 0) { const h = b.holder; if (h?.st && ['shoot', 'layup', 'dunk'].includes(h.st.k)) { this.clock = 0.01; } else { this.clock = 0; this.sfx('buzzer'); if (h) h.stats.to++; return this.dead(1 - this.poss, ['SHOT CLOCK', '14 SECONDI'], 1.2); } } } }
    if (b.state === 'loose' || b.state === 'pass') { const r = 0.05; if ((Math.abs(b.p.x) > C.side + r || b.p.z < C.base - r || b.p.z > C.half + r) && b.p.y < 0.2) { const t = b.last ? 1 - b.last.team : 0; this.oob = [b.p.x, b.p.z]; this.sfx('whistle', 0, 0.5); this.emit('oob', b); if (this.o.gym) return this.o.gym(this); return this.dead(t, ['OUT OF BOUNDS', 'FUORI'], 0.9); } if (hyp(b.p.x, b.p.z - 5) > 13 || b.p.z < -3.4 || (b.age > 7)) { this.oob = null; if (this.o.gym) return this.o.gym(this); this.dead(b.last ? 1 - b.last.team : 0, ['OUT OF BOUNDS', 'FUORI'], 0.6); } }
  }
  over(t) { this.flow = 'over'; this.ft = 0; this.winner = t; this.slowT = 0.9; this.hype = 1; this.o.hype = 0.85; this.sfx('buzzer'); this.E.audio?.cheer(1); this.fx.confetti(120); this.emit('end', t); setTimeout(() => { if (this.gone) return; for (const q of this.P) { q.has = false; q.set('idle', { kind: q.team === t ? pick([0, 1, 2, 3]) : 'sad' }); } this.emit('over', t); }, 1100); }
  dispose() { this.gone = true; for (const p of this.P) p.dispose(); this.b.dispose(); this.fx.ring(0); this.fx.ring(1); this.fx.land.visible = false; this.fx.comet(false); }
}
const L_ = (m, a) => m.E.L(a);
