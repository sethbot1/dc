// Procedural dance moves. A move turns the beat clock into a pose; the choreography strings moves together and
// cross-fades between them. Everything is a pure function of show time, so every player sees the same dance.
import { neutralPose, POSE_KEYS } from './rig.js';
import { BEAT, locate, smooth, beatTime, beatsAt, SONG, SECTIONS, SHOW_LEN, hash } from './show.js';

const TAU = Math.PI * 2;
const S = x => Math.sin(x * TAU), C = x => Math.cos(x * TAU);
const arm = (P, s, F, A, E, T = 0, W = 0) => { P[s + 'F'] = F; P[s + 'A'] = A; P[s + 'E'] = E; P[s + 'T'] = T; P[s + 'W'] = W; };
const stance = (P, wide, knee) => { P.lHA = P.rHA = wide; P.lK = P.rK = knee; P.lHF = P.rHF = knee * 0.45; };

// ph: { n: beats since start, b: 0..1 within the beat, bar: 0..1 within the bar, k: seconds into this move }
export const MOVES = {
  idle(P, ph) {
    const br = S(ph.n / 6);
    stance(P, 0.06, 0.06 + 0.02 * br);
    arm(P, 'l', 0.05, 0.14 + 0.03 * br, 0.25); arm(P, 'r', 0.05, 0.14 - 0.03 * br, 0.25);
    P.hRz = 0.03 * S(ph.n / 8); P.nRy = 0.28 * S(ph.n / 11); P.dRx = 0.04 * br; P.sRx = 0.03;
  },
  bounce(P, ph) {
    const d = 0.5 - 0.5 * C(ph.b), pump = S(ph.n / 2);
    stance(P, 0.12, 0.12 + 0.42 * d);
    P.hRx = 0.05 * d; P.sRx = 0.1 + 0.12 * d; P.nRx = 0.18 * d; P.hRz = 0.05 * pump;
    arm(P, 'l', 0.9 + 0.35 * pump, 0.22, 1.5); arm(P, 'r', 0.9 - 0.35 * pump, 0.22, 1.5);
    P.sRy = 0.1 * pump;
  },
  rage(P, ph) {
    const d = 0.5 - 0.5 * C(ph.b), air = 4 * ph.b * (1 - ph.b);
    stance(P, 0.3, 0.45 + 0.25 * d - 0.2 * air);
    P.sRx = 0.38; P.cRx = 0.1; P.nRx = 0.1 + 0.55 * S(ph.b * 0.5) * -1 * -1; P.dRx = 0.2 * d;
    P.hRy = 0.15 * S(ph.n / 4); P.sRy = 0.22 * S(ph.n / 2);
    arm(P, 'l', 0.35 + 0.5 * d, 1.25, 0.5 + 0.6 * (1 - d), 0.4); arm(P, 'r', 0.35 + 0.5 * d, 1.25, 0.5 + 0.6 * (1 - d), 0.4);
    P.jump = 0.2 * air;
  },
  wave(P, ph) {
    const w = S(ph.n / 4);
    stance(P, 0.18, 0.18 + 0.08 * (0.5 - 0.5 * C(ph.b)));
    arm(P, 'l', 0.15 + 0.2 * S(ph.n / 2 + 0.25), 2.35 + 0.4 * S(ph.n / 2), 0.25 + 0.2 * S(ph.n / 2 + 0.5));
    arm(P, 'r', 0.15 + 0.2 * S(ph.n / 2 + 0.75), 2.35 + 0.4 * S(ph.n / 2 + 0.5), 0.25 + 0.2 * S(ph.n / 2));
    P.sRz = 0.2 * w; P.cRz = -0.1 * w; P.hRz = 0.08 * w; P.nRz = -0.15 * w; P.hX = 0.03 * w;
  },
  floss(P, ph) {
    const s = S(ph.n / 2), c = Math.abs(S(ph.n / 2));
    stance(P, 0.1, 0.35 + 0.12 * Math.abs(S(ph.n / 2 + 0.25)));
    P.hX = 0.07 * s; P.hRy = -0.55 * s; P.hRz = 0.06 * s; P.sRy = 0.3 * s;
    arm(P, 'l', -0.35, 0.55 + 0.85 * s, 0.1, 0.3); arm(P, 'r', -0.35, 0.55 - 0.85 * s, 0.1, 0.3);
    P.nRy = 0.3 * -s; P.nRx = 0.1 * c;
  },
  sprinkler(P, ph) {
    const step = Math.floor(ph.n * 2) / 2, jerk = smooth(ph.b * 2 % 1 * 3);
    stance(P, 0.14, 0.22 + 0.12 * (0.5 - 0.5 * C(ph.b)));
    const sw = ((step % 2) / 2) * 0.7 + 0.2 * jerk;
    arm(P, 'r', 0.15 - sw * 0.7, 1.52, 0.1 + 0.1 * jerk, 0.0);
    arm(P, 'l', 0.3, 2.25, 2.1, 0.5);                       // hand behind the head
    P.sRy = -0.35 * S(ph.n / 8); P.sRz = -0.1; P.dRz = 0.14; P.nRy = -0.3;
  },
  spin(P, ph) {
    const bar = ph.n / 4;
    P.yaw = Math.PI * 2 * smooth(bar % 1);
    stance(P, 0.2, 0.3);
    arm(P, 'l', 0.0, 1.5, 0.05); arm(P, 'r', 0.0, 1.5, 0.05);
    P.sRx = 0.12; P.jump = 0.12 * Math.sin(Math.PI * Math.min(1, (bar % 1) * 1.2));
  },
  stomp(P, ph) {
    const left = (ph.beat % 2) === 0, lift = Math.sin(Math.PI * Math.min(1, ph.b * 1.4));
    stance(P, 0.12, 0.25);
    const L = left ? 'l' : 'r', Rr = left ? 'r' : 'l';
    P[L + 'HF'] = 1.25 * lift; P[L + 'K'] = 1.3 * lift; P[Rr + 'K'] = 0.3 + 0.2 * (1 - lift);
    arm(P, L, 0.6, 0.35, 1.2); arm(P, Rr, 0.1, 2.5 + 0.2 * lift, 0.1);     // point at the sky
    P.sRx = 0.15; P.sRz = left ? -0.12 : 0.12; P.cRy = left ? 0.3 : -0.3;
    P.jump = 0.06 * lift;
  },
  tpose(P, ph) {
    const d = 0.5 - 0.5 * C(ph.b);
    stance(P, 0.34, 0.3 + 0.2 * d);
    arm(P, 'l', 0.0, 1.55, 0.05); arm(P, 'r', 0.0, 1.55, 0.05);
    P.cRx = -0.25; P.nRx = -0.35 - 0.1 * d; P.sRx = -0.05; P.hRx = 0.05 * d;
    P.lW = P.rW = 0.4;
  },
  leap(P, ph) {
    const p = ph.bar;
    if (p < 0.7) {                                          // coil down
      const c = smooth(p / 0.65);
      stance(P, 0.22, 0.4 + 1.0 * c); P.sRx = 0.1 + 0.5 * c; P.nRx = -0.2 * c;
      arm(P, 'l', -0.9 * c, 0.3, 0.4); arm(P, 'r', -0.9 * c, 0.3, 0.4);
    } else {                                                // explode up
      const a = (p - 0.7) / 0.3, up = Math.sin(Math.PI * a);
      stance(P, 0.25, 0.9 * (1 - 0.4 * up)); P.lHF = P.rHF = 0.5; P.sRx = -0.1;
      arm(P, 'l', 0.2, 2.6, 0.1); arm(P, 'r', 0.2, 2.6, 0.1); P.nRx = -0.35;
      P.jump = 1.15 * up;
    }
  },
  hype(P, ph) {
    const a = S(ph.n), d = 0.5 - 0.5 * C(ph.b * 2 % 1);
    stance(P, 0.14, 0.2 + 0.25 * d);
    arm(P, 'l', 0.6, 0.45, 1.7 + 0.2 * a); arm(P, 'r', 0.6, 0.45, 1.7 - 0.2 * a);
    P.lF += 0.9 * Math.max(0, a); P.rF += 0.9 * Math.max(0, -a);
    P.hRz = 0.06 * a; P.sRz = -0.08 * a; P.dRz = 0.1 * a; P.sRx = 0.12;
    P.jump = 0.04 * (1 - d);
  },
  float(P, ph) {
    const w = S(ph.n / 8);
    P.jump = 0.35 + 0.08 * S(ph.n / 6); P.yaw = 0.25 * w;
    P.lHF = 0.15; P.rHF = -0.1; P.lK = 0.25; P.rK = 0.55; P.lHA = P.rHA = 0.12;
    arm(P, 'l', 0.25, 1.1 + 0.3 * S(ph.n / 5), 0.3, 0.2, 0.3); arm(P, 'r', 0.25, 1.1 + 0.3 * S(ph.n / 5 + 0.5), 0.3, 0.2, 0.3);
    P.nRx = -0.28; P.cRx = -0.15; P.hRx = -0.12; P.hRz = 0.08 * w;
  },
  bow(P, ph) {
    const t = smooth(Math.min(1, ph.k / 3)), back = smooth((ph.k - 5) / 2);
    const lean = t * (1 - back);
    stance(P, 0.05, 0.08); P.sRx = 0.95 * lean; P.nRx = 0.2 * lean; P.hRx = 0.25 * lean;
    arm(P, 'l', -0.25 * lean, 0.2, 0.2); arm(P, 'r', 0.9 * lean, 0.1, 1.6 * lean);
  },
};
// keys on the keyboard for the small player
export const EMOTE_ORDER = ['bounce', 'floss', 'wave', 'hype', 'spin', 'stomp', 'sprinkler', 'tpose', 'rage', 'leap'];

// two-bar slots per section
const PLAN = {
  intro:  ['idle', 'idle', 'bounce', 'tpose'],
  build1: ['bounce', 'hype', 'hype', 'leap'],
  drop1:  ['tpose', 'rage', 'stomp', 'rage', 'floss', 'spin', 'rage', 'leap'],
  verse:  ['bounce', 'floss', 'sprinkler', 'bounce', 'wave', 'sprinkler', 'hype', 'floss'],
  build2: ['hype', 'stomp', 'hype', 'leap'],
  drop2:  ['rage', 'spin', 'rage', 'stomp', 'tpose', 'floss', 'rage', 'leap'],
  bridge: ['float', 'float', 'wave', 'float'],
  drop3:  ['tpose', 'rage', 'spin', 'rage', 'stomp', 'rage', 'floss', 'leap'],
  outro:  ['bounce', 'wave', 'idle', 'bow'],
};
const SLOT = SONG ? 4 : 2; // bars per move (song mode: longer, so each move has room to breathe)

function slotAt(loc) {
  const slot = Math.max(0, Math.floor(loc.secBar / SLOT)), plan = loc.sec.moves || PLAN[loc.sec.id] || PLAN.verse;
  let move = plan[slot % plan.length]; if (SONG && move === 'spin') move = 'sprinkler';   // he keeps facing the crowd in the show
  return { move, startT: beatTime(loc.sec.beat0 + slot * SLOT * 4), index: slot };
}

function lerpPose(out, a, b, w) {
  const ay = a.yaw, d = ((b.yaw - ay + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;   // yaw by the short way round
  for (const k of POSE_KEYS) out[k] = a[k] + (b[k] - a[k]) * w;
  out.yaw = ay + d * w;
  return out;
}

function evalMove(name, t, startT) {
  const P = neutralPose(), L = locate(t), n = L.beats * L.mult;
  MOVES[name](P, { n, beat: Math.floor(n), b: n % 1, bar: (n / 4) % 1, k: t - startT });
  return P;
}

const smoother = x => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };

// A groove that never stops: weight shifts, a bounce on the beat, the head nodding a little behind the body,
// arms swinging with follow-through. It runs underneath every move, so the dance reads as one body moving.
function groove(P, L, w) {
  const n = L.beats * L.mult, ph = n * Math.PI * 2, half = n * Math.PI;
  const bounce = 0.5 - 0.5 * Math.cos(ph);                     // down on the beat
  const sway = Math.sin(half), swayLag = Math.sin(half - 0.6), nod = 0.5 - 0.5 * Math.cos(ph - 0.9);
  P.lK += 0.16 * bounce * w; P.rK += 0.16 * bounce * w; P.lHF += 0.06 * bounce * w; P.rHF += 0.06 * bounce * w;
  P.hX += 0.035 * sway * w; P.hRz += 0.07 * sway * w; P.hRy += 0.08 * swayLag * w;
  P.sRz -= 0.05 * sway * w; P.cRz -= 0.04 * swayLag * w; P.sRy -= 0.06 * swayLag * w;
  P.nRx += 0.06 * nod * w; P.nRz += 0.05 * swayLag * w; P.dRx += 0.03 * nod * w;
  P.lF += 0.12 * Math.sin(half + 0.4) * w; P.rF -= 0.12 * Math.sin(half + 0.4) * w;
  P.lE += 0.12 * bounce * w; P.rE += 0.12 * bounce * w;
}

// Impact drops: crouch, launch on the last beats of the build, slam down exactly on the drop, hold a landing crouch.
function impactMove(P, L) {
  const n = SECTIONS.length;
  for (let k = 0; k < 2; k++) {
    const sec = SECTIONS[(L.si + k) % n]; if (!(sec.fx || []).includes('impact')) continue;
    const tl = sec.beat0 - L.beats;                               // beats until the slam (negative: after it)
    let w = 0, Q = neutralPose();
    if (tl > 0 && tl <= 4.5) {
      w = smooth((4.5 - tl) / 0.8);
      if (tl > 2) { const c = smooth((4.5 - tl) / 2.5); Q.lK = Q.rK = 0.4 + 1.0 * c; Q.lHF = Q.rHF = 0.25 + 0.6 * c; Q.sRx = 0.15 + 0.4 * c; Q.lHA = Q.rHA = 0.2; arm(Q, 'l', -0.9 * c, 0.4, 0.5); arm(Q, 'r', -0.9 * c, 0.4, 0.5); Q.nRx = -0.25; }
      else { const a = 1 - tl / 2, up = Math.sin(Math.PI * Math.min(1, a)); Q.jump = 0.55 * up; Q.lK = Q.rK = 0.25 + 0.5 * (1 - up); Q.lHF = Q.rHF = 0.3; Q.sRx = -0.05; arm(Q, 'l', 0.3, 2.5 - 1.6 * a * a, 0.2); arm(Q, 'r', 0.3, 2.5 - 1.6 * a * a, 0.2); Q.nRx = -0.3; }
    } else if (tl <= 0 && tl > -4) {
      const h = -tl, rel = smooth(Math.max(0, h - 1.2) / 2.8);       // land in a deep crouch, one fist down, then rise
      w = 1 - rel;
      Q.lK = 1.5; Q.rK = 1.0; Q.lHF = 1.2; Q.rHF = 0.2; Q.lHA = 0.25; Q.rHA = 0.3; Q.sRx = 0.7; Q.nRx = -0.45; Q.hY = -0.12;
      arm(Q, 'r', 1.1, 0.25, 0.3); arm(Q, 'l', 0.2, 1.2, 1.4);
    }
    if (w > 0) { for (const key of POSE_KEYS) if (key !== 'yaw') P[key] += (Q[key] - P[key]) * w; P.yaw *= 1 - w; }
    return;
  }
}

// Walking: between drops the giant strolls to a new spot on the stage every few bars, then turns back to the crowd.
// Waypoints are worked out once from the beat grid, so every player sees the same walk.
const WIN = 16, MOVE_B = 7, STRIDE = 0.26;           // beats per window, beats spent walking, stride as a fraction of height
let WAY = null;
function buildWay() {
  WAY = []; const nWin = Math.ceil(beatsAt(SHOW_LEN) / WIN) + 1; let px = 0, pz = 0, dist = 0;
  for (let k = 0; k < nWin; k++) {
    const sec = SECTIONS.find((s2, i) => s2.beat0 <= k * WIN && (!SECTIONS[i + 1] || SECTIONS[i + 1].beat0 > k * WIN)) || SECTIONS[0];
    const nextImpact = SECTIONS.find(s2 => (s2.fx || []).includes('impact') && s2.beat0 > k * WIN && s2.beat0 <= (k + 1) * WIN + 4);
    let x = px, z = pz;
    if (nextImpact) { x = 0; z = 0; }                                       // centre stage for the slam
    else if (!sec.id.startsWith('drop') && sec.id !== 'intro' && sec.label !== 'ZERO G') { const a = hash(k * 3.17) * 6.283, r = 25 + hash(k * 7.3) * 45; x = Math.sin(a) * r; z = Math.cos(a) * r * 0.8 + 8; }
    const seg = Math.hypot(x - px, z - pz);
    WAY.push({ x0: px, z0: pz, x1: x, z1: z, d0: dist, seg }); dist += seg; px = x; pz = z;
  }
}
// where the giant stands at show time t, which way it walks, how fast, and the walk-cycle phase
export function giantPlace(t, height) {
  if (!SONG) return null;
  if (!WAY) buildWay();
  const L = locate(t), b = Math.max(0, L.beats), k = Math.min(WAY.length - 1, Math.floor(b / WIN)), w = WAY[k];
  const f = Math.min(1, (b - k * WIN) / MOVE_B), e = f * f * (3 - 2 * f);
  const x = w.x0 + (w.x1 - w.x0) * e, z = w.z0 + (w.z1 - w.z0) * e;
  const moving = w.seg > 1 && f < 1 ? Math.sin(Math.PI * f) : 0;
  return { x, z, moving, yaw: Math.atan2(w.x1 - w.x0, w.z1 - w.z0), phase: (w.d0 + w.seg * e) / (height * STRIDE) };
}
// fold a walk cycle into a dance pose (weight w), facing the walk direction
export function applyWalk(P, place, w) {
  if (!place || w <= 0.001) return P;
  const s = Math.sin(place.phase * Math.PI), c = Math.cos(place.phase * Math.PI), a = 0.55;
  const W = neutralPose();
  W.lHF = a * s; W.rHF = -a * s; W.lK = a * 1.1 * Math.max(0, -c) + 0.12; W.rK = a * 1.1 * Math.max(0, c) + 0.12;
  W.lF = -a * 0.7 * s; W.rF = a * 0.7 * s; W.lE = W.rE = 0.45; W.lA = W.rA = 0.12; W.sRy = 0.14 * s; W.hRz = 0.05 * s; W.hY = -0.02 * Math.abs(c);
  W.nRx = -0.12; W.sRx = 0.06;
  for (const k of POSE_KEYS) if (k !== 'yaw' && k !== 'jump') P[k] += (W[k] - P[k]) * w;
  const fy = Math.max(-0.45, Math.min(0.45, Math.sin(place.yaw) * 0.45)); P.yaw += (fy - P.yaw) * w;   // turn only slightly toward the walk, never away from the crowd
  return P;
}

// Song mode: long moves, slow overlapping blends, a constant groove underneath, scaled by how hard the track hits.
function flowPose(t, out) {
  const L = locate(t), cur = slotAt(L), lenBeats = SLOT * 4;
  const slotBeat = L.beats - (L.sec.beat0 + cur.index * lenBeats);
  const A = evalMove(cur.move, L.t, cur.startT);
  let P = A;
  const BL = 3;                                                   // beats of blend into a new move
  if (slotBeat < BL) {
    const prevLoc = locate(cur.startT - 0.001 + (t - L.t)), prev = slotAt(prevLoc);
    const B = evalMove(prev.move, L.t, prev.startT);
    P = lerpPose(neutralPose(), B, A, smoother(slotBeat / BL));
  }
  // quiet parts: the same moves, smaller; loud parts: full size
  const amt = 0.55 + 0.45 * Math.min(1, L.power);
  const N = neutralPose(); for (const k of POSE_KEYS) if (k !== 'yaw') P[k] = N[k] + (P[k] - N[k]) * amt;
  groove(P, L, 0.6 + 0.6 * Math.min(1, L.power));
  // never turn his back on the crowd
  P.yaw = Math.max(-0.35, Math.min(0.35, P.yaw));
  // feet on the ground: hops stay small, real floating only in the zero-g part
  if (L.sec.label !== 'ZERO G') P.jump *= 0.12;
  // chin up: look out over the crowd, not at the floor
  P.nRx = Math.min(P.nRx, 0.12) - 0.16; P.dRx = Math.min(P.dRx, 0.06) - 0.08; P.sRx = Math.min(P.sRx, 0.3);
  impactMove(P, L);
  return Object.assign(out, P);
}

// the giant's pose at show time t (cycles included, so slots line up with the music)
export function choreographyPose(t, out = neutralPose()) {
  if (SONG) return flowPose(t, out);
  const L = locate(t), cur = slotAt(L);
  const A = evalMove(cur.move, L.t, cur.startT);
  const fade = (L.t - cur.startT) / (BEAT * 0.75);            // one beat to blend in
  if (fade >= 1) return Object.assign(out, A);
  const prevLoc = locate(cur.startT - 0.001 + (t - L.t));
  const prev = slotAt(prevLoc);
  const B = evalMove(prev.move, L.t, prev.startT);
  return lerpPose(out, B, A, smooth(fade));
}

// single move (the player's emotes and the little dancers)
export function movePose(name, t, out = neutralPose(), startT = 0) {
  const L = locate(t), n = L.beats * L.mult;
  MOVES[name](Object.assign(out, neutralPose()), { n, beat: Math.floor(n), b: ((n % 1) + 1) % 1, bar: (((n / 4) % 1) + 1) % 1, k: t - startT });
  return out;
}
export function blendPoses(out, a, b, w) { return lerpPose(out, a, b, w); }

// Follow-through: the shown pose chases the target like a body with weight. Hips and legs keep up with the beat,
// the spine, head and arms trail a touch behind, so moves flow into each other instead of snapping.
const FAST = new Set(['hX', 'hY', 'hZ', 'jump', 'lHF', 'rHF', 'lK', 'rK', 'lHA', 'rHA', 'lHT', 'rHT']);
export function followPose(shown, target, dt) {
  for (const k of POSE_KEYS) {
    const rate = k === 'yaw' ? 6 : FAST.has(k) ? 16 : k.length === 2 && (k[0] === 'l' || k[0] === 'r') ? 9 : 11;
    const a = 1 - Math.exp(-dt * rate);
    if (k === 'yaw') { const d = ((target.yaw - shown.yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; shown.yaw += d * a; }
    else shown[k] += (target[k] - shown[k]) * a;
  }
  return shown;
}
export { neutralPose };
