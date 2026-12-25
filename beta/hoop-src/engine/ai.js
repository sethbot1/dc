// How everyone you are not controlling thinks: shoot when open, drive when there is a lane, find the free man, guard, help, box out.
import { clamp, lerp, hyp, rr, chance, pick, damp } from '../util.js';
import { C } from './court.js';
import { beyond } from './match.js';
const go = (p, x, z, sprint, stop = 0.15) => { const dx = x - p.x, dz = z - p.z, d = hyp(dx, dz); const k = d < stop ? 0 : Math.min(1, d * 1.6); p.wish.x = d ? dx / d * k : 0; p.wish.z = d ? dz / d * k : 0; p.wish.sprint = !!sprint && d > 1; return d; };
// how clear a straight line is: distance from the nearest opponent to it
function lane(m, p, x, z) { let c = 9; const dx = x - p.x, dz = z - p.z, l = hyp(dx, dz) || 1; for (const f of m.foes(p)) { if (f.st?.k === 'ankle') continue; const t = clamp(((f.x - p.x) * dx + (f.z - p.z) * dz) / (l * l), 0.05, 1); c = Math.min(c, hyp(p.x + dx * t - f.x, p.z + dz * t - f.z)); } return c; }
const SPOTS = [[0, 7.6], [5.3, 5.2], [-5.3, 5.2], [6.7, 0.6], [-6.7, 0.6], [3, 7.2], [-3, 7.2]];
export function think(m, p, dt) {
  const w = p.wish, a = p.ai, b = m.b; w.stance = false; p.handsUp = 0; a.t -= dt; if (m.flow !== 'live' && m.flow !== 'inbound') return; if (m.o.still?.(p)) { w.x = w.z = 0; return; }
  if (b.state === 'pass' && b.pass?.to === p && b.pass.kind !== 'alley') return receive(m, p);
  if (b.state === 'loose' || (b.state === 'air' && b.shot)) return loose(m, p, dt); if (p.has) return m.flow === 'live' ? handle(m, p, dt) : 0; const mine = b.holder ? b.holder.team === p.team : m.poss === p.team; mine ? offball(m, p, dt) : defend(m, p, dt);
}
// a pass is on its way to me: step to where it comes down instead of finishing my run
export function receive(m, p) { const b = m.b, P = b.pass, T = Math.max(0, P.T - P.t); p.wish.stance = false; go(p, clamp(b.p.x + b.v.x * T, -7.2, 7.2), clamp(b.p.z + b.v.z * T, -1.2, 12.1), true, 0.12); }
function handle(m, p, dt) {
  const a = p.ai, w = p.wish, lv = p.lv, st = p.style, d = p.distHoop(); if (p.st && !['catch', 'land'].includes(p.st.k)) { if (p.st.k === 'mv' && p.st.type === 'step' && p.st.t > p.st.D * 0.7 && a.plan === 'step') { m.startShot(p); a.plan = null; } return; }
  if (!m.cleared) { const x = clamp(p.x * 1.1 + (p.x >= 0 ? 0.5 : -0.5), -6, 6); go(p, x, 8.3, true); return; }
  const [f, fd] = m.near(p, m.foes(p)), con = m.contest(p), clk = m.o.clock ? m.clock : 9, three = beyond(p.x, p.z), rush = clamp(1 - clk / 8);
  if (a.t <= 0) {
    a.t = rr(0.2, 0.42) * lerp(1.5, 0.85, lv); const val = m.o.pts[three ? 1 : 0] / m.o.pts[0], q = m.prob(p, p.x, p.z, con) * val, clear = lane(m, p, 0, 0.4); const eD = (clear > 1.1 ? 1.05 : clear > 0.7 ? 0.72 : 0.42) * (0.6 + p.fin * 0.5) + (st.drive || 0) * 0.2 + (st.post || 0) * 0.12, eS = q * (three ? 0.92 + (st.three || 0) * 0.35 : 0.98) + rush * 0.7 - (d > 8.4 ? 0.5 : 0); let eP = 0, to = null; for (const r of m.mates(p)) { const [, rd] = m.near(r, m.foes(p)); const v = m.o.pts[beyond(r.x, r.z) ? 1 : 0] / m.o.pts[0], e = m.prob(r, r.x, r.z, m.contest(r)) * v * (rd > 1.8 ? 1.05 : 0.7) * (lane(m, p, r.x, r.z) > 0.55 ? 1 : 0.35) + (st.pass || 0) * 0.15 - 0.08; if (e > eP) { eP = e; to = r; } }
    const n = () => rr(-0.16, 0.16) * (1.4 - lv), S = eS + n(), D = eD + n() - 0.08, Q = eP + n(); const held = m.o.clock - clk;
    if (to && to.distHoop() < 5 && to.fin > 0.6 && !to.st && lane(m, to, 0, 0.4) > 1.2 && chance(0.12 + lv * 0.25)) { if (m.pass(p, 'alley', Math.atan2(to.x - p.x, to.z - p.z))) return; }
    if (clk < 3 && m.o.clock) a.plan = 'shoot'; else if (held < 1 && fd > 1 && !chance(0.2)) a.plan = 'probe'; else if (S > 0.62 && S >= D && S >= Q - 0.05) a.plan = chance((st.three || 0) * 0.5 + 0.16) && fd < 1.6 && p.hnd > 0.6 ? 'step' : 'shoot'; else if (Q > 0.66 && Q > D && to) a.plan = 'pass'; else if (D > 0.55 || clk < 6) a.plan = fd < 2 && chance(0.3 + p.hnd * 0.4) ? 'cross' : 'drive'; else a.plan = 'probe'; a.to = to; if (a.plan === 'probe') a.side = chance(0.25) ? -(a.side || 1) : a.side || pick([1, -1]);
  }
  if (a.plan === 'shoot') { if (m.startShot(p)) a.plan = null; else go(p, 0, 0.5, true); return; }
  if (a.plan === 'step') { if (!m.move(p, 'step')) m.startShot(p); return; }
  if (a.plan === 'pass' && a.to) { m.pass(p, chance(0.2) ? 'lob' : 'chest', Math.atan2(a.to.x - p.x, a.to.z - p.z)); a.plan = null; a.t = 0.3; return; }
  if (a.plan === 'cross') { const s = -p.hand, c = Math.cos(p.yaw), n = -Math.sin(p.yaw); m.move(p, chance(0.2) ? 'hesi' : 'cross', c * s * 0.5 - p.x / (d || 1) * 0.6, n * s * 0.5 - p.z / (d || 1) * 0.6); a.plan = 'drive'; a.t = Math.max(a.t, 0.5); return; }
  if (a.plan === 'drive') { let tx = 0, tz = 0.35; if (f && fd < 1.7) { const ux = -p.x / (d || 1), uz = -p.z / (d || 1), sd = Math.sign((f.x - p.x) * uz - (f.z - p.z) * ux) || 1; const k = clamp(1.7 - fd) * 1.1; tx = p.x + ux * 2 - uz * sd * k; tz = p.z + uz * 2 + ux * sd * k; } go(p, tx, tz, p.stam > 0.15, 0); if (d < 2.9 - (1 - p.ath) && (m.contest(p) < 0.62 + rush * 0.6 || d < 2)) { if (m.startShot(p)) a.plan = null; } return; }
  const an = Math.atan2(p.x, p.z) + (a.side || 1) * 0.35, R = clamp(d, 6.9, 7.9); if (Math.abs(an) > 1.15) a.side = -Math.sign(an); go(p, Math.sin(an) * R, Math.cos(an) * R, false, 0); w.x *= 0.62; w.z *= 0.62;
}
function offball(m, p, dt) {
  const a = p.ai, h = m.b.holder || p; a.s = (a.s || 0) - dt; if (p.st) return; const [, fd] = m.near(p, m.foes(p));
  if (a.s <= 0) { a.s = rr(1.6, 3.4); a.cut = false; a.scr = null; const r = Math.random(); if (r < 0.3 && fd < 2.6 && m.cleared) { a.cut = true; a.s = 1.5; } else if (r < 0.46 && m.cleared && h.man && h.distHoop() > 5) { a.scr = h.man; a.s = 1.7; } else { const o = m.mates(p); let b = null, bs = -9; for (const s of SPOTS) { let v = rr(0, 1.4) + Math.min(4, hyp(s[0] - h.x, s[1] - h.z)) * 0.7; for (const q of o) if (q !== h) v -= hyp(s[0] - q.x, s[1] - q.z) < 3 ? 2 : 0; v -= hyp(s[0] - p.x, s[1] - p.z) * 0.12; if (v > bs) { bs = v; b = s; } } a.spot = b; } }
  if (a.cut) { const d = go(p, Math.sign(p.x || 1) * 0.9, 0.9, true); if (d < 0.8) a.s = Math.min(a.s, 0.25); return; } if (a.scr) { const q = a.scr, ux = q.x - h.x, uz = q.z - h.z, n = hyp(ux, uz) || 1; go(p, q.x - uz / n * 0.62, q.z + ux / n * 0.62, true, 0.2); return; }
  if (!a.spot) a.spot = SPOTS[1 + p.idx]; go(p, a.spot[0], a.spot[1], hyp(a.spot[0] - p.x, a.spot[1] - p.z) > 3.5, 0.3);
}
function defend(m, p, dt) {
  const a = p.ai, lv = p.lv, b = m.b, w = p.wish; if (p.st && p.st.k !== 'land') return; let q = p.man; const h = b.holder || b.pass?.to; if (!q) return;
  // two people on one man, one man free: sort it out
  if (a.t <= 0) { a.t = rr(0.12, 0.3) * lerp(1.6, 0.8, lv); if (h && q !== h) { const o = h.man; if (o && o !== p && (o.st?.k === 'ankle' || o.dist(h) > 3.4) && p.dist(h) < o.dist(h) - 0.6) { o.man = q; q.man = o; p.man = h; h.man = p; q = h; } } a.think = 1; } else a.think = 0;
  const k = lerp(5, 13, lv); a.lag.x = damp(a.lag.x, q.x + q.vx * 0.12, k, dt); a.lag.z = damp(a.lag.z, q.z + q.vz * 0.12, k, dt); const mx = a.lag.x, mz = a.lag.z, d = hyp(mx, mz) || 1, ux = -mx / d, uz = -mz / d;
  // an extra defender does not crowd the ball: sit between it and the basket, on one side
  if (p.zone && q === h && b.state === 'held' && m.team(p.team).some(r => r !== p && r.man === q && r.st?.k !== 'ankle' && r.dist(q) < 3)) { const r = Math.min(2.6, d * 0.45), e = go(p, -ux * r - uz * p.zone * 1.5, Math.max(0.5, -uz * r + ux * p.zone * 1.5), p.distHoop() > d, 0.2); p.face = Math.atan2(q.x - p.x, q.z - p.z); w.stance = e < 1; return; }
  if (q === h && b.state === 'held') {
    const far = d > 8.2, shooter = q.sht > 0.72, gap = clamp((far ? 2 : 1.05) + (shooter ? -0.15 : 0.2) + (q.boost > 0 ? 0.3 : 0) + (1 - lv) * 0.35, 0.8, 2.4), e = p.dist(q); go(p, mx + ux * Math.min(gap, d * 0.75), mz + uz * Math.min(gap, d * 0.75), e > 2 || p.distHoop() > d + 0.2, 0.1); w.stance = e < 2.4 && !w.sprint; p.face = Math.atan2(q.x - p.x, q.z - p.z); p.handsUp = e < 1.6 && q.hold ? 0.8 : 0.1;
    const s = q.st; if (s && ['shoot', 'layup', 'dunk'].includes(s.k) && s.rel == null) { p.handsUp = 1; if (e < 2) go(p, q.x + ux * 0.62, q.z + uz * 0.62, true, 0.1); if (!s['r' + p.idx]) s['r' + p.idx] = { at: s.T * (s.k === 'dunk' ? 0.55 : 0.36) + rr(-0.05, 0.2) * (1.5 - lv), go: chance(0.3 + lv * 0.4 + (p.style.block || 0) * 0.25) }; const r = s['r' + p.idx]; if (r.go && s.t > r.at && e < 1.75) { r.go = false; m.jump(p); } }
    else if (a.think && e < 1.25 && p.can('stl') && chance((0.025 + lv * 0.05 + (p.style.steal || 0) * 0.1) * (Math.abs(2 * q.dph - 1) < 0.6 ? 1.8 : 0.6))) m.steal(p); return;
  }
  // away from the ball: between your man and the basket, leaning towards the ball; step in when a driver is loose
  let gx = lerp(mx, 0, 0.26), gz = lerp(mz, 0.4, 0.26); if (h) { gx = lerp(gx, h.x, 0.16); gz = lerp(gz, h.z, 0.16); const g = h.man, beaten = h.distHoop() < 5.4 && (g?.st?.k === 'ankle' || !g || g.distHoop() > h.distHoop() + 0.1 || g.dist(h) > 1.9); if (beaten && h.has) { const O = m.team(p.team).filter(r => r !== g && r.st?.k !== 'ankle').sort((r, s) => r.distHoop() - s.distHoop()); if (O[0] === p || O.length < 2) { const hd = h.distHoop() || 1, r = Math.min(1.5, hd * 0.55); gx = h.x / hd * r; gz = h.z / hd * r; w.stance = true; const s = h.st; if (s && ['layup', 'dunk'].includes(s.k) && s.rel == null && !s.done) { if (!s['r' + p.idx]) s['r' + p.idx] = { at: s.T * 0.5 + rr(-0.06, 0.16) * (1.5 - lv), go: chance(0.35 + lv * 0.35 + (p.style.block || 0) * 0.3) }; const q2 = s['r' + p.idx]; if (q2.go && s.t > q2.at && p.dist(h) < 1.9) { q2.go = false; m.jump(p); return; } } } } }
  const e = hyp(gx - p.x, gz - p.z); go(p, gx, gz, e > 1.8, 0.2); if (h) p.face = e < 1.6 ? Math.atan2(h.x - p.x, h.z - p.z) : null;
}
function loose(m, p, dt) {
  const b = m.b, lv = p.lv; if (p.st && p.st.k !== 'land') return; let tx, tz, T = 0; p.face = null;
  if (b.shot && !b.shot.hit) { const s = b.shot, f = p.team !== s.by.team, r = f ? 1.6 : 2.2; if (p === s.by) { go(p, p.x * 0.8, p.z * 0.8, false); return; } const an = Math.atan2(p.x, p.z), t = f && p.man ? Math.atan2(p.man.x, p.man.z) : an; go(p, Math.sin(t) * r * 1.1, Math.max(0.4, Math.cos(t) * r), true, 0.3); return; }
  const q = m.landing(1.9), g = m.landing(0.3), low = b.p.y < 1.9 && b.v.y < 1; tx = low ? g.x : q.x; tz = low ? g.z : q.z; T = q.T; if (b.p.y < 0.6) { tx = b.p.x + b.v.x * 0.25; tz = b.p.z + b.v.z * 0.25; } tx = clamp(tx, -7.4, 7.4); tz = clamp(tz, -1.4, 12.2);
  const R = m.team(p.team).map(r => [r, hyp(r.x - tx, r.z - tz)]).sort((x, y) => x[1] - y[1]), rank = R.findIndex(r => r[0] === p); if (rank > 1) { offball(m, p, dt); return; } const d = go(p, tx + (rank ? 0.8 : 0), tz + (rank ? 0.5 : 0), true, 0.1);
  if (d < 0.75 && b.p.y > 2.1 && b.p.y < 3.4 && b.v.y < 0.8 && T < 0.36 && chance(dt * lerp(5, 14, lv))) m.jump(p);
}
