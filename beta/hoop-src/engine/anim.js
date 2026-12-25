// Poses for every basketball move. Each function fills the pose g; the player's own clock drives them.
import { clamp, lerp, ease, out3, seg, TAU } from '../util.js';
export const setHand = (g, s, p, w = 0, el = 0, palm = 0) => { if (s > 0) { g.hl = p; g.wl = w; g.el = el; g.palmL = palm; } else { g.hr = p; g.wr = w; g.er = el; g.palmR = palm; } };
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const GROUND = 0.121;
// where the ball is during a dribble, seen from the body. d: 0 in the hand, .5 on the floor
export function dribblePos(s, d, v, low, lz = 1) { const u = Math.abs(2 * d - 1), sh = 1 - (1 - u) ** 1.6, hi = lerp(0.98, 0.66, low) + 0.04 * clamp(v / 5); return { p: [s * lerp(0.36, 0.42, low), GROUND + (hi - GROUND) * sh, 0.24 + clamp(v / 6) * 0.3 * lz + low * 0.1], u, hi }; }
export function handOnBall(g, s, b, u, hi) { const y = Math.max(b[1], GROUND + (hi - GROUND) * 0.62) + 0.155; setHand(g, s, [b[0] + s * 0.012, y, b[2] - 0.105], -1.05 + (1 - u) * 0.45, 0.12, -1.45); }
export function guardArm(g, s, v) { setHand(g, -s, [-s * 0.4, 1.12, 0.3 - v * 0.012], -0.4, 0.3, -0.6); }
export function stanceArms(g, t, up) { const w = Math.sin(t * 7) * 0.05; setHand(g, 1, [0.62, 1.12 + w + up * 0.55, 0.34], -0.35, 0.35, 0.9); setHand(g, -1, [-0.62, 1.12 - w + up * 0.55, 0.34], -0.35, 0.35, 0.9); }
export const holdBall = (g, p, w = 0.12) => { setHand(g, 1, [p[0] + w, p[1] - 0.02, p[2] - 0.09], -0.55, 0.35, 0); setHand(g, -1, [p[0] - w, p[1] - 0.02, p[2] - 0.09], -0.55, 0.35, 0); };
const air = (g, k, tuck = 0) => { g.fl = [0.1, 0.02 + tuck * 0.32, -0.05 - tuck * 0.1]; g.fr = [-0.1, 0.02 + tuck * 0.12, 0.05]; g.pl = 0.55 * k; g.pr = 0.5 * k; };

// jump shot. t seconds in, T the perfect release, rel the moment it left (or null). Returns where the ball sits.
export function shotPose(g, s, t, T, rel, jump) {
  const load = ease(seg(t, 0, T * 0.34)), rise = ease(seg(t, T * 0.3, T * 0.85)), inair = jump > 0.02 ? 1 : 0, f = rel == null ? 0 : clamp((t - rel) / 0.1);
  g.hy = 0.96 - 0.17 * load * (1 - rise) + 0.02 * rise; g.lean = 0.12 * load * (1 - rise) - 0.03 * rise; g.hipLean = 0.2 * load * (1 - rise); g.hipYaw = -s * 0.14; g.twist = s * 0.1; g.look = 0; g.nod = -0.12 * rise; g.side = 0; g.hipRoll = 0; g.hx = 0; g.hz = 0;
  g.fl = [0.15, 0, -s * 0.03]; g.fr = [-0.15, 0, s * 0.03]; g.pl = g.pr = 0; g.yl = 0.12; g.yr = -0.12; if (inair) air(g, 1); else { g.pl = g.pr = seg(t, T * 0.26, T * 0.38) * 0.5 * (rel == null ? 1 : 0); }
  const dip = [s * 0.08, 0.95, 0.3], chest = [s * 0.1, 1.42, 0.3], set = [s * 0.13, 2.02, 0.17], a = seg(t, 0, T * 0.32), b = seg(t, T * 0.32, T * 0.78); let ball = a < 1 ? mix3(chest, dip, Math.sin(a * Math.PI) * 0.9) : mix3(chest, set, ease(b));
  if (rel != null) { setHand(g, s, mix3([s * 0.16, 1.95, 0.1], [s * 0.15, 2.18, 0.3], out3(f)), lerp(0.9, -1.15, f), 0.25, 1.5); setHand(g, -s, mix3([-s * 0.03, 1.98, 0.16], [-s * 0.18, 1.86, 0.3], out3(f)), -0.1, 0.4, 0); }
  else { const k = ease(b); setHand(g, s, [ball[0] + s * 0.02, ball[1] - lerp(0.04, 0.155, k), ball[2] - lerp(0.12, 0.075, k)], lerp(-0.4, 0.95, k), lerp(0.1, 0.3, k), lerp(-0.6, 1.5, k)); setHand(g, -s, [ball[0] - s * 0.135, ball[1] - 0.05, ball[2] - 0.03], -0.1, 0.4, 0); }
  return ball;
}
export function layupPose(g, s, t, T, rel, jump) {
  const a = ease(seg(t, 0, T * 0.5)), b = ease(seg(t, T * 0.45, T * 0.95)); g.hy = 0.94; g.hx = g.hz = 0; g.lean = 0.14 * (1 - b); g.hipLean = 0.08; g.side = -s * 0.1 * b; g.twist = s * 0.24 * b; g.nod = -0.3 * b; g.look = 0; g.hipYaw = 0; g.hipRoll = -s * 0.1 * b;
  if (jump > 0.02) { const up = s > 0 ? 'fl' : 'fr', dn = s > 0 ? 'fr' : 'fl'; g[up] = [s * 0.12, 0.42, 0.2]; g[dn] = [-s * 0.08, 0.02, -0.14]; g[s > 0 ? 'pl' : 'pr'] = 0.25; g[s > 0 ? 'pr' : 'pl'] = 0.7; } else runLegs(g, t);
  const ball = mix3(mix3([s * 0.16, 1.15, 0.32], [s * 0.2, 1.45, 0.34], a), [s * 0.2, 2.24, 0.34], b), f = rel == null ? 0 : clamp((t - rel) / 0.12);
  setHand(g, s, rel == null ? [ball[0], ball[1] - 0.16, ball[2] - 0.05] : [s * 0.2, 2.16, 0.36], rel == null ? lerp(-0.6, 0.55, b) : lerp(0.55, -0.6, f), 0.2, lerp(-0.4, 1.5, b)); setHand(g, -s, b < 0.4 ? [ball[0] - s * 0.14, ball[1] - 0.04, ball[2] - 0.02] : [-s * 0.42, 1.32, 0.2], -0.2, 0.4, 0); return ball;
}
export function runLegs(g, t) { const f = t * 3.1; for (const [s, a, p] of [[1, 'fl', 'pl'], [-1, 'fr', 'pr']]) { const q = Math.sin(f * TAU / 2 + (s > 0 ? 0 : Math.PI)); g[a] = [s * 0.09, Math.max(0, Math.cos(f * TAU / 2 + (s > 0 ? 0 : Math.PI))) * 0.2, q * 0.42]; g[p] = q < 0 ? 0.6 : -0.2; } }
export const DUNKS = ['tomahawk', 'two', 'windmill', 'spin', 'reverse', 'cradle'];
// k: 0 leaving the floor, 1 the slam. hang>0 while holding the rim
export function dunkPose(g, kind, s, k, hang, t) {
  const c = ease(seg(k, 0.05, 0.62)), d = seg(k, 0.78, 1); g.hy = 0.96; g.hx = g.hz = 0; g.nod = -0.15 * c + 0.35 * d; g.look = 0; g.hipYaw = 0; g.hipRoll = 0; g.side = 0; g.yl = 0.15; g.yr = -0.15; g.lean = -0.26 * c + 0.52 * d; g.hipLean = 0.12 + 0.15 * d; g.twist = s * 0.3 * c * (1 - d);
  g[s > 0 ? 'fl' : 'fr'] = [s * 0.12, 0.46 * c * (1 - d * 0.5), 0.14 - 0.3 * c]; g[s > 0 ? 'fr' : 'fl'] = [-s * 0.13, 0.2 * c, 0.24 * c]; g.pl = g.pr = 0.6 * c;
  let ball; const slam = [s * 0.05, 2.18, 0.42];
  if (kind === 'two') { ball = mix3(mix3([0, 1.3, 0.34], [0, 2.3, -0.08], c), [0, 2.2, 0.42], ease(d)); setHand(g, 1, [0.115, ball[1] - 0.03, ball[2] - 0.05], lerp(0.5, -0.9, d), 0.5); setHand(g, -1, [-0.115, ball[1] - 0.03, ball[2] - 0.05], lerp(0.5, -0.9, d), 0.5); g.fl = [0.16, 0.42 * c, -0.22 * c]; g.fr = [-0.16, 0.42 * c, -0.22 * c]; }
  else {
    if (kind === 'windmill') { const a = lerp(-0.6, TAU * 0.86, ease(seg(k, 0.05, 0.95))); ball = [s * 0.34, 1.6 + Math.sin(a - 1.2) * 0.62, 0.05 + Math.cos(a - 1.2) * -0.5]; ball = mix3(ball, slam, ease(d)); }
    else if (kind === 'cradle') ball = mix3(mix3([s * 0.2, 1.2, 0.34], [s * 0.5, 1.75, -0.15], c), slam, ease(seg(k, 0.6, 1)));
    else ball = mix3(mix3([s * 0.16, 1.25, 0.34], [s * 0.26, 2.2, -0.16], c), slam, ease(d));
    const h = kind === 'cradle' ? [ball[0], ball[1] + 0.02, ball[2] - 0.12] : [ball[0] + s * 0.02, ball[1] - 0.09, ball[2] - 0.11]; setHand(g, s, h, lerp(-0.3, 0.3, c) - d * 1.1, 0.35, kind === 'windmill' ? 0.4 : 1.2); setHand(g, -s, mix3([ball[0] - s * 0.13, ball[1], ball[2]], [-s * 0.46, 1.5, 0.22], ease(seg(k, 0.1, 0.4))), -0.2, 0.6);
  }
  if (kind === 'reverse') { ball = mix3([ball[0], ball[1], lerp(ball[2], 0.1, c)], [s * 0.06, 2.2, -0.4], ease(d)); setHand(g, s, [ball[0] + s * 0.02, ball[1] - 0.1, ball[2] + 0.08], 0.3, 0.3, 1.2); g.lean = -0.3 * c; g.nod = -0.4 * c; }
  if (hang > 0) { const w = Math.sin(t * 7) * 0.16 * Math.exp(-t * 1.5), z = kind === 'reverse' ? -0.1 : 0.36; setHand(g, s, [s * 0.1, 2.14, z], -0.9, 0.3, 1.2); if (kind === 'two') setHand(g, -s, [-s * 0.1, 2.14, z], -0.9, 0.3, 1.2); g.lean = 0.05; g.nod = 0.1; g.fl = [0.13, 0.24, 0.16 + w * 2]; g.fr = [-0.13, 0.12, 0.05 + w * 2]; g.pl = g.pr = 0.4; }
  return ball;
}
export function blockPose(g, s, t, T, jump, both) { const u = ease(seg(t, 0.08, 0.24)), sw = seg(t, T * 0.4, T * 0.62); g.hy = 0.93 - 0.14 * (1 - u); g.lean = -0.05 + 0.14 * sw; g.hipLean = 0; g.nod = -0.3; g.look = 0; g.twist = s * 0.22; g.side = -s * 0.12 * u; if (jump > 0.02) air(g, 1, 0.5); setHand(g, s, mix3([s * 0.36, 1.35, 0.3], [s * lerp(0.2, 0.05, sw), 2.24, lerp(0.02, 0.36, sw)], u), lerp(0.4, -0.7, sw), 0.3, 1.4); setHand(g, -s, both ? mix3([-s * 0.36, 1.35, 0.3], [-s * 0.14, 2.24, 0.2], u) : mix3([-s * 0.4, 1.2, 0.2], [-s * 0.5, 1.5, 0.24], u), -0.1, 0.5, 0.6); }
export function stealPose(g, s, t, D, tgt) { const k = Math.sin(seg(t, 0, D) * Math.PI); g.hy = 0.8; g.lean = 0.24 + 0.3 * k; g.hipLean = 0.22; g.twist = -s * 0.3 * k; g.nod = -0.1; setHand(g, s, mix3([s * 0.5, 1.05, 0.3], tgt || [s * 0.12, 0.85, 0.72], k), -0.6, 0.1, -1.2); setHand(g, -s, [-s * 0.6, 1.1, 0.1], 0, 0.4); }
export function passPose(g, s, k, kind) { const w = ease(seg(k, 0, 0.45)), f = ease(seg(k, 0.45, 0.7)), hi = kind !== 'chest'; g.hy = 0.92; g.lean = 0.06 + 0.16 * f; g.fl = [0.12, 0, 0.18 + 0.16 * f]; g.fr = [-0.13, 0, -0.16]; g.pl = 0; g.pr = 0.5 * f; const a = hi ? [0, 2.05, 0.06] : [0, 1.35, 0.26], b = hi ? [0, 2.05, 0.42] : [0, 1.42, 0.62], ball = mix3(mix3([s * 0.2, 1.1, 0.34], a, w), b, f), o = lerp(0.12, 0.17, f); setHand(g, 1, [o, ball[1] - 0.02, ball[2] - 0.08], -0.4 * f, 0.5 - f * 0.3, -f * 1.2); setHand(g, -1, [-o, ball[1] - 0.02, ball[2] - 0.08], -0.4 * f, 0.5 - f * 0.3, -f * 1.2); return ball; }
export function anklePose(g, t, D, dir) { // legs go one way, the body the other, down on the seat, then up again
  const a = ease(seg(t, 0, 0.3)), b = ease(seg(t, D - 0.45, D)), d = a * (1 - b), w = Math.sin(t * 26) * 0.05 * (1 - seg(t, 0, 0.6)); g.hy = lerp(0.92, 0.24, d); g.hz = -0.22 * d; g.hx = -dir * 0.12 * d; g.lean = -0.25 * d + w; g.hipLean = -0.45 * d; g.side = dir * 0.3 * d; g.nod = 0.3 * d; g.look = dir * 0.3; g.fl = [0.24 + dir * 0.1 * d, 0.02 + 0.1 * d * (1 - seg(t, 0.3, 0.6)), 0.52 * d]; g.fr = [-0.2 + dir * 0.16 * d, 0.02, 0.4 * d]; g.pl = g.pr = -0.5 * d; setHand(g, 1, [0.48, lerp(1.2, 0.13, d), -0.42 * d], 0.6 * d, 0.2, 1.2); setHand(g, -1, [-0.48, lerp(1.4, 0.13, d), -0.42 * d], 0.6 * d, 0.2, 1.2);
}
export function catchPose(g, k, high) { g.hy = 0.9; const y = high ? 1.9 : 1.38; holdBall(g, [0, lerp(y, 1.2, k), lerp(0.46, 0.34, k)], lerp(0.2, 0.12, k)); }
export function landPose(g, k) { const q = Math.sin(k * Math.PI); g.hy = 0.96 - 0.2 * q; g.lean = 0.08 + 0.2 * q; g.hipLean = 0.2 * q; g.fl = [0.17, 0, 0.05]; g.fr = [-0.17, 0, -0.03]; g.pl = g.pr = 0; setHand(g, 1, [0.4, 1.02, 0.18], 0, 0.3); setHand(g, -1, [-0.4, 1.02, 0.18], 0, 0.3); }
export function celebrate(g, kind, t) { const b = Math.abs(Math.sin(t * 6)); g.hy = 0.94 - 0.05 * b; g.lean = 0; g.hipLean = 0; g.pl = g.pr = 0; g.fl = [0.17, 0, 0.03]; g.fr = [-0.17, 0, -0.03]; g.twist = 0; g.side = 0; g.nod = -0.1; g.look = 0;
  if (kind === 0) { setHand(g, 1, [0.3, 2.1 + 0.05 * b, 0.06], 0.1, 0.4); setHand(g, -1, [-0.3, 2.1 + 0.05 * b, 0.06], 0.1, 0.4); } // both arms up
  else if (kind === 1) { const q = Math.sin(t * 9) * 0.1; setHand(g, -1, [-0.05, 1.45 + q, 0.4], -0.3, 0.5, 0.5); setHand(g, 1, [0.34, 1.0, 0.05], 0, 0); g.side = 0.1; } // chest thump
  else if (kind === 2) { g.nod = 0.2 * Math.sin(t * 8); setHand(g, 1, [0.13, 1.46, 0.24], 0, 1.0, 0); setHand(g, -1, [-0.13, 1.4, 0.26], 0, 1.0, 0); g.lean = -0.08; } // arms crossed
  else { const a = t * 7; g.hx = Math.sin(a) * 0.07; g.side = Math.sin(a) * 0.14; g.fl = [0.18, Math.max(0, Math.sin(a)) * 0.1, 0]; g.fr = [-0.18, Math.max(0, -Math.sin(a)) * 0.1, 0]; setHand(g, 1, [0.5 + Math.sin(a) * 0.1, 1.5 + Math.cos(a) * 0.2, 0.25], 0, 0.6); setHand(g, -1, [-0.5 + Math.sin(a) * 0.1, 1.5 - Math.cos(a) * 0.2, 0.25], 0, 0.6); } }
export function sad(g, t) { g.hy = 0.9; g.lean = 0.42; g.hipLean = 0.3; g.nod = 0.3; g.fl = [0.18, 0, 0.02]; g.fr = [-0.18, 0, -0.02]; g.pl = g.pr = 0; setHand(g, 1, [0.17, 0.72 + Math.sin(t * 5) * 0.01, 0.34], 0, 0.6); setHand(g, -1, [-0.17, 0.72 + Math.sin(t * 5) * 0.01, 0.34], 0, 0.6); }
