// The Dueck Drive island: terrain, roads, towns, trees, landmarks and the sea. Everything is made from code, nothing is loaded.
import * as THREE from 'three';
import { clamp, lerp, smooth, TAU, rng, makeNoise, Geo, rgb, canvasTex, hyp } from './util.js';

export const SEA = 0;
const ISL = 1500;
const tick = () => new Promise(r => setTimeout(r, 0));

export async function createWorld(opt = {}) {
  const prog = opt.progress || (() => {});
  const Q = opt.quality || 'high';
  const NZ = makeNoise(20260);
  const W = { roads: [], ramps: [], plateaus: [], colliders: new Map(), group: new THREE.Group(), mats: {}, items: {}, loops: {} };

  // ---------- the land, before roads are cut into it ----------
  function baseH(x, z) {
    const r = hyp(x, z) / ISL, a = Math.atan2(z, x);
    const coast = 1 + 0.16 * NZ.n2(Math.cos(a) * 1.7 + 3, Math.sin(a) * 1.7) + 0.07 * NZ.n2(Math.cos(a) * 5, Math.sin(a) * 5 + 9);
    const rr = r * coast, mask = smooth(1.02, 0.72, rr), mtn = Math.pow(smooth(0.62, 0.04, rr), 1.25);
    const hills = NZ.fbm(x * 0.0016 + 10, z * 0.0016 + 4, 4) * 0.5 + 0.5, det = NZ.fbm(x * 0.008, z * 0.008, 3) * 0.5 + 0.5;
    const rid = 1 - Math.abs(NZ.fbm(x * 0.0021 + 3, z * 0.0021, 4));
    let h = mask * (13 + hills * 40 + det * 9) + mtn * (110 + 230 * rid * rid);
    h -= (1 - mask) * 46;
    return h;
  }
  W.baseH = baseH;

  // ---------- plateaus: flat places for the circuit, the town ----------
  const addPlateau = (x, z, r, fade) => { const y = Math.max(6, baseH(x, z) * 0.7 + 4); W.plateaus.push({ x, z, r, fade, y }); return y; };
  const AUTO = { x: 330, z: -560, rot: -0.35 }; AUTO.y = addPlateau(AUTO.x, AUTO.z, 450, 240);
  const TOWN = { x: 360, z: 640, rot: 0.2 }; TOWN.y = addPlateau(TOWN.x, TOWN.z, 330, 160);
  W.AUTO = AUTO; W.TOWN = TOWN;

  // ---------- roads ----------
  // terrain including the plateau skirts, so roads ride over them instead of fighting them
  const hb = (x, z) => { let h = baseH(x, z); for (const p of W.plateaus) { const d = hyp(x - p.x, z - p.z); if (d < p.r + p.fade) h = lerp(h, p.y, 1 - smooth(p.r, p.r + p.fade, d)); } return h; };
  function makeRoad(id, ctrl, o = {}) {
    const closed = !!o.closed, curve = new THREE.CatmullRomCurve3(ctrl.map(p => new THREE.Vector3(p[0], 0, p[1])), closed, 'centripetal');
    const len = curve.getLength(), n = Math.max(12, Math.round(len / 4));
    let pts = curve.getSpacedPoints(n); if (closed) pts.pop();
    const m = pts.length, ys = new Float32Array(m);
    const win = o.flat != null ? m : Math.max(2, Math.round((o.smoothLen || 90) / 4));
    for (let i = 0; i < m; i++) {
      if (o.flat != null) { ys[i] = o.flat; continue; }
      let s = 0, c = 0;
      for (let k = -win; k <= win; k++) { let j = i + k; if (closed) j = ((j % m) + m) % m; else j = clamp(j, 0, m - 1); s += hb(pts[j].x, pts[j].z); c++; }
      ys[i] = Math.max(o.minY != null ? o.minY : 3, s / c);
    }
    const maxG = (o.grade || 0.16) * 4;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 1; i < m; i++) ys[i] = clamp(ys[i], ys[i - 1] - maxG, ys[i - 1] + maxG);
      for (let i = m - 2; i >= 0; i--) ys[i] = clamp(ys[i], ys[i + 1] - maxG, ys[i + 1] + maxG);
      if (closed) { ys[0] = (ys[0] + ys[m - 1]) / 2; ys[m - 1] = ys[0]; }
    }
    if (o.flat == null) { // iron out every bump and kink: a wide box blur, so nothing launches the car
      const R = 5, ys0 = Float32Array.from(ys), keepEnds = !closed;
      for (let pass = 0; pass < 8; pass++) { const src = Float32Array.from(ys); for (let i = 0; i < m; i++) { if (keepEnds && (i < 2 || i > m - 3)) continue; let sum = 0; for (let k = -R; k <= R; k++) { let j = i + k; j = closed ? ((j % m) + m) % m : clamp(j, 0, m - 1); sum += src[j]; } ys[i] = sum / (2 * R + 1); } }
      void ys0;
    }
    if (o.pin) { // match the road it joins at both ends
      const L = Math.min(40, m >> 1);
      for (let i = 0; i < L; i++) { const t = 1 - i / L, t2 = t * t; if (o.pin[0] != null) ys[i] = lerp(ys[i], o.pin[0], t2); if (o.pin[1] != null) ys[m - 1 - i] = lerp(ys[m - 1 - i], o.pin[1], t2); }
    }
    const road = { id, name: o.name || id, closed, width: o.width || 12, shoulder: o.shoulder || 26, surface: o.surface || 'asphalt', pts, ys, m, len, kerbs: !!o.kerbs, lines: o.lines !== false, idx: W.roads.length, s: new Float32Array(m) };
    for (let i = 1; i < m; i++) road.s[i] = road.s[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    W.roads.push(road); return road;
  }

  // the coast highway: follows the shore, a little way inland
  function coastR(a) { for (let r = 1700; r > 300; r -= 5) if (baseH(Math.cos(a) * r, Math.sin(a) * r) >= 18) return r; return 900; }
  const HN = 84; let hr = Array.from({ length: HN }, (_, k) => coastR((k / HN) * TAU) - 55);
  for (let p = 0; p < 4; p++) hr = hr.map((v, k) => (hr[(k + HN - 1) % HN] + v * 2 + hr[(k + 1) % HN]) / 4);
  const hwy = makeRoad('hwy', hr.map((r, k) => { const a = (k / HN) * TAU, w = 28 * NZ.n2(k * 0.33, 7.7); return [Math.cos(a) * (r + w), Math.sin(a) * (r + w)]; }), { closed: true, width: 13, name: 'Autostrada del Mare', smoothLen: 140, grade: 0.12 });

  // the mountain pass: winds up from the west and comes down in the north
  const lc = (cx, cz, rot, pts) => pts.map(([x, z]) => [cx + x * Math.cos(rot) - z * Math.sin(rot), cz + x * Math.sin(rot) + z * Math.cos(rot)]);
  const autoPts = []; for (let k = 0; k < 40; k++) { const a = (k / 40) * TAU, r = 1 + 0.30 * Math.sin(2 * a + 0.6) + 0.17 * Math.sin(3 * a + 2.1) + 0.06 * Math.sin(5 * a + 0.3) + 0.03 * Math.sin(7 * a); autoPts.push([Math.cos(a) * 180 * r * 1.55, Math.sin(a) * 180 * r * 0.95]); }
  const passC = []; for (let k = 0; k <= 46; k++) { const u = k / 46, r = 230 + (hr[0] - 200) * Math.pow(Math.abs(2 * u - 1), 1.15), a = (214 + 161 * u + 13 * Math.sin(u * Math.PI * 9) * (0.4 + 0.6 * Math.sin(u * Math.PI))) * Math.PI / 180; passC.push([Math.cos(a) * r, Math.sin(a) * r]); }
  // keep the pass well clear of the autodromo: relax its line away from the circuit (and its infield), so no road crosses the track at another height
  {
    const poly = new THREE.CatmullRomCurve3(lc(AUTO.x, AUTO.z, AUTO.rot, autoPts).map(p => new THREE.Vector3(p[0], 0, p[1])), true, 'centripetal').getSpacedPoints(300); poly.pop();
    // the circuit is star-shaped about its centre, so keep-out is a radius per bearing; projecting radially never folds the line back on itself
    const NB = 720, Rb = new Float32Array(NB).fill(0); for (const v of poly) { const k = Math.floor(((Math.atan2(v.z - AUTO.z, v.x - AUTO.x) + TAU) % TAU) / TAU * NB); Rb[k] = Math.max(Rb[k], Math.hypot(v.x - AUTO.x, v.z - AUTO.z)); }
    for (let it = 0; it < 4; it++) for (let k = 0; k < NB; k++) if (!Rb[k]) { const p = Rb[(k + NB - 1) % NB], n = Rb[(k + 1) % NB]; Rb[k] = p && n ? (p + n) / 2 : p || n; }
    const keep = (x, z) => { const t = ((Math.atan2(z - AUTO.z, x - AUTO.x) + TAU) % TAU) / TAU * NB, k = Math.floor(t) % NB, f = t - Math.floor(t); return lerp(Rb[k], Rb[(k + 1) % NB], f); };
    const CLR = 105, P = new THREE.CatmullRomCurve3(passC.map(p => new THREE.Vector3(p[0], 0, p[1])), false, 'centripetal').getSpacedPoints(360).map(v => [v.x, v.z]);
    const push = () => { for (let i = 1; i < P.length - 1; i++) { const dx = P[i][0] - AUTO.x, dz = P[i][1] - AUTO.z, d = Math.hypot(dx, dz) || 1, K = keep(P[i][0], P[i][1]) + CLR; if (d < K) { P[i][0] = AUTO.x + dx / d * K; P[i][1] = AUTO.z + dz / d * K; } } };
    for (let it = 0; it < 80; it++) { push(); const Q = P.map(p => p.slice()); for (let i = 1; i < P.length - 1; i++) { P[i][0] = (Q[i - 1][0] + Q[i][0] * 2 + Q[i + 1][0]) / 4; P[i][1] = (Q[i - 1][1] + Q[i][1] * 2 + Q[i + 1][1]) / 4; } }
    const smoothP = w => { const Q = P.map(p => p.slice()); for (let i = 1; i < P.length - 1; i++) { P[i][0] += ((Q[i - 1][0] + Q[i + 1][0]) / 2 - Q[i][0]) * w; P[i][1] += ((Q[i - 1][1] + Q[i + 1][1]) / 2 - Q[i][1]) * w; } };
    for (let it = 0; it < 60; it++) smoothP(0.5); push(); for (let it = 0; it < 12; it++) smoothP(0.5);
    passC.length = 0; for (let i = 0; i < P.length; i += 5) passC.push(P[i]); if ((P.length - 1) % 5) passC.push(P[P.length - 1]);
  }
  const nearHwy = (x, z) => { let best = 1e9, bi = 0; for (let i = 0; i < hwy.m; i++) { const d = (hwy.pts[i].x - x) ** 2 + (hwy.pts[i].z - z) ** 2; if (d < best) { best = d; bi = i; } } return bi; };
  { const a = nearHwy(passC[0][0], passC[0][1]), b = nearHwy(passC[passC.length - 1][0], passC[passC.length - 1][1]); passC.unshift([hwy.pts[a].x, hwy.pts[a].z]); passC.push([hwy.pts[b].x, hwy.pts[b].z]); }
  const pass = makeRoad('pass', passC, { width: 11, name: 'Passo del Fulmine', smoothLen: 70, grade: 0.17, pin: [hwy.ys[nearHwy(passC[0][0], passC[0][1])], hwy.ys[nearHwy(passC[passC.length - 1][0], passC[passC.length - 1][1])]] });

  // the autodromo: a closed circuit on its own flat plateau
  const auto = makeRoad('auto', lc(AUTO.x, AUTO.z, AUTO.rot, autoPts), { closed: true, width: 15, flat: AUTO.y, kerbs: true, name: 'Autodromo di Porto Dueck', shoulder: 34 });

  // the town: a grid of streets on its own plateau
  const tw = 300, th = 210, cc = 55, townC = [[-tw + cc, -th], [tw - cc, -th], [tw, -th + cc], [tw, th - cc], [tw - cc, th], [-tw + cc, th], [-tw, th - cc], [-tw, -th + cc]];
  const townR = makeRoad('town', lc(TOWN.x, TOWN.z, TOWN.rot, townC), { closed: true, width: 13, flat: TOWN.y, name: 'Centro Storico', shoulder: 22 });
  const townS = [makeRoad('townH', lc(TOWN.x, TOWN.z, TOWN.rot, [[-tw, 0], [-tw / 2, 0], [tw / 2, 0], [tw, 0]]), { width: 12, flat: TOWN.y, shoulder: 20 }),
    makeRoad('townV', lc(TOWN.x, TOWN.z, TOWN.rot, [[-60, -th], [-60, 0], [-60, th]]), { width: 12, flat: TOWN.y, shoulder: 20 }),
    makeRoad('townV2', lc(TOWN.x, TOWN.z, TOWN.rot, [[170, -th], [170, 0], [170, th]]), { width: 11, flat: TOWN.y, shoulder: 20 })];

  // the rally loop: a dirt road through the western forest
  const RAL = { x: -560, z: -150 };
  const ralPts = []; for (let k = 0; k < 28; k++) { const a = (k / 28) * TAU, r = 1 + 0.32 * Math.sin(2 * a + 1) + 0.2 * Math.sin(3 * a + 0.4) + 0.12 * Math.sin(6 * a); ralPts.push([RAL.x + Math.cos(a) * 185 * r * 1.2, RAL.z + Math.sin(a) * 185 * r]); }
  const rally = makeRoad('rally', ralPts, { closed: true, width: 9, surface: 'dirt', name: 'Sterrato del Bosco', smoothLen: 100, grade: 0.14, shoulder: 18, lines: false });

  // spurs that join everything to the highway
  const closestPair = (A, B, avoid) => { let best = 1e18, ai = 0, bi = 0; for (let i = 0; i < A.m; i += 3) for (let j = 0; j < B.m; j += 3) { if (avoid && Math.hypot(B.pts[j].x - avoid[0], B.pts[j].z - avoid[1]) < 500) continue; const d = (A.pts[i].x - B.pts[j].x) ** 2 + (A.pts[i].z - B.pts[j].z) ** 2; if (d < best) { best = d; ai = i; bi = j; } } return [ai, bi]; };
  function spur(id, A, B, o = {}) {
    const [ai, bi] = closestPair(A, B, o.avoid), a = A.pts[ai], b = B.pts[bi], dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L, nz = dx / L;
    const c = [[a.x, a.z], [a.x + dx * 0.33 + nx * L * 0.06, a.z + dz * 0.33 + nz * L * 0.06], [a.x + dx * 0.66 - nx * L * 0.05, a.z + dz * 0.66 - nz * L * 0.05], [b.x, b.z]];
    return makeRoad(id, c, { width: 11, name: o.name || id, smoothLen: 60, pin: [A.ys[ai], B.ys[bi]], shoulder: 22 });
  }
  spur('spurAuto', auto, hwy, { name: 'Via dell\'Autodromo' }); spur('spurTown', townR, hwy, { name: 'Via del Centro' }); spur('spurRally', rally, hwy, { name: 'Via del Bosco' });
  spur('spurTown2', townR, hwy, { name: 'Via del Porto', avoid: [hwy.pts[closestPair(townR, hwy)[1]].x, hwy.pts[closestPair(townR, hwy)[1]].z] });
  W.loops = { hwy, pass, auto, town: townR, rally };

  // ---------- fast road lookup ----------
  const tot = W.roads.reduce((s, r) => s + r.m, 0);
  const SX = new Float32Array(tot), SZ = new Float32Array(tot), SY = new Float32Array(tot), SH = new Float32Array(tot), SSH = new Float32Array(tot), SR = new Uint8Array(tot), SN = new Int32Array(tot), SS = new Float32Array(tot);
  { let g = 0; for (const r of W.roads) { r.base = g; for (let i = 0; i < r.m; i++, g++) { SX[g] = r.pts[i].x; SZ[g] = r.pts[i].z; SY[g] = r.ys[i]; SH[g] = r.width / 2; SSH[g] = r.shoulder; SR[g] = r.idx; SS[g] = r.s[i]; SN[g] = i < r.m - 1 ? g + 1 : r.closed ? r.base : -1; } } }
  const CELL = 48, grid = new Map(); const ck = (cx, cz) => cx * 4096 + cz;
  for (let i = 0; i < tot; i++) { const cx = Math.floor(SX[i] / CELL), cz = Math.floor(SZ[i] / CELL); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = ck(cx + a, cz + b); let L = grid.get(k); if (!L) grid.set(k, L = []); if (a === 0 && b === 0) L.push(i); else { /* neighbours get it too so a 1-cell search is enough */ L.push(i); } } }
  const RQ = { d: 1e9, y: 0, hw: 6, sh: 20, road: -1, s: 0, t: 0, tx: 0, tz: 1 };
  function near(x, z) {
    const L = grid.get(ck(Math.floor(x / CELL), Math.floor(z / CELL)));
    if (!L) { RQ.d = 1e9; RQ.road = -1; return RQ; }
    let best = 1e18, bi = -1, bt = 0;
    for (let q = 0; q < L.length; q++) {
      const i = L[q], j = SN[i], ax = SX[i], az = SZ[i];
      let t = 0, px = ax, pz = az;
      if (j >= 0) { const bx = SX[j] - ax, bz = SZ[j] - az, l2 = bx * bx + bz * bz || 1; t = clamp(((x - ax) * bx + (z - az) * bz) / l2, 0, 1); px = ax + bx * t; pz = az + bz * t; }
      const d = (px - x) ** 2 + (pz - z) ** 2; if (d < best) { best = d; bi = i; bt = t; }
    }
    const j = SN[bi], yy = j >= 0 ? lerp(SY[bi], SY[j], bt) : SY[bi];
    RQ.d = Math.sqrt(best); RQ.y = yy; RQ.hw = SH[bi]; RQ.sh = SSH[bi]; RQ.road = SR[bi]; RQ.s = SS[bi] + (j >= 0 ? (SS[j] > SS[bi] ? SS[j] - SS[bi] : 4) * bt : 0);
    if (j >= 0) { const tx = SX[j] - SX[bi], tz = SZ[j] - SZ[bi], l = Math.hypot(tx, tz) || 1; RQ.tx = tx / l; RQ.tz = tz / l; } else { RQ.tx = 0; RQ.tz = 1; }
    return RQ;
  }
  W.near = near;

  // ---------- ramps (the jumps) ----------
  function rampH(x, z) {
    let h = 0;
    for (const r of W.ramps) {
      const dx = x - r.x, dz = z - r.z, u = dx * r.fx + dz * r.fz, v = -dx * r.fz + dz * r.fx;
      if (u < 0 || u > r.len || Math.abs(v) > r.w) continue;
      h = Math.max(h, r.h * Math.pow(u / r.len, 1.25) * smooth(r.w, r.w * 0.78, Math.abs(v)));
    }
    return h;
  }
  W.ramps.length = 0; W.rampH = rampH;

  function H(x, z) {
    let h = baseH(x, z);
    for (const p of W.plateaus) { const d = hyp(x - p.x, z - p.z); if (d < p.r + p.fade) h = lerp(h, p.y, 1 - smooth(p.r, p.r + p.fade, d)); }
    const q = near(x, z);
    if (q.road >= 0 && q.d < q.hw + q.sh) h = lerp(h, q.y, 1 - smooth(q.hw + 0.6, q.hw + q.sh, q.d));
    if (W.ramps.length && !W.skipRamps) h += rampH(x, z);
    return h;
  }
  W.H = H;
  W.roadAt = near;

  // jump ramps sit on the roads
  function addRamp(road, frac, h = 2.6, len = 16, w = 5.5) {
    const i = Math.floor(frac * road.m) % road.m, p = road.pts[i], q = road.pts[(i + 2) % road.m], dx = q.x - p.x, dz = q.z - p.z, l = Math.hypot(dx, dz);
    const r = { x: p.x, z: p.z, fx: dx / l, fz: dz / l, len, h, w, y: road.ys[i], road: road.id, i }; W.ramps.push(r); return r;
  }
  addRamp(hwy, 0.08); addRamp(hwy, 0.52, 3, 18); addRamp(auto, 0.02, 2.4, 14); addRamp(pass, 0.5, 2.4, 14);
  W.items.jumps = W.ramps.map((r, k) => ({ id: 'j' + k, x: r.x, z: r.z, fx: r.fx, fz: r.fz, name: ['Coast Leap', 'Long Hop', 'Grandstand Gap', 'Pass Pounce'][k] }));

  prog(0.08, 'Shaping the island');
  await tick();

  // ---------- terrain mesh ----------
  W.skipRamps = true;
  const NTER = Q === 'low' ? 300 : Q === 'med' ? 360 : 420, SIZE = 3300, step = SIZE / NTER;
  const tg = new THREE.PlaneGeometry(SIZE, SIZE, NTER, NTER); tg.rotateX(-Math.PI / 2);
  const pos = tg.attributes.position, cols = new Float32Array(pos.count * 3), hs = new Float32Array(pos.count);
  const nz2 = makeNoise(99);
  const C = { sand: rgb('#dccb97'), wet: rgb('#b8a374'), g1: rgb('#6a9a3a'), g2: rgb('#527f30'), g3: rgb('#7aa044'), dry: rgb('#a3a352'), rock: rgb('#837c72'), rock2: rgb('#6a645c'), snow: rgb('#eef3f6'), grav: rgb('#8b8374'), shallow: rgb('#2fa7a8'), deep: rgb('#0a3d5e'), dirt: rgb('#7d6446'), plaza: rgb('#a39b8e') };
  const mix = (a, b, t, o) => { o[0] = lerp(a[0], b[0], t); o[1] = lerp(a[1], b[1], t); o[2] = lerp(a[2], b[2], t); return o; };
  const tmp = [0, 0, 0], tmp2 = [0, 0, 0];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i); let h = H(x, z); const q = RQ.road >= 0 ? RQ : null;
    let roadW = 0; if (q && q.d < q.hw + 9) roadW = 1 - smooth(q.hw + 1, q.hw + 9, q.d);
    hs[i] = h; pos.setY(i, h - 0.5 * roadW * (h > SEA + 1 ? 1 : 0));
  }
  tg.computeVertexNormals();
  const nor = tg.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = hs[i], sl = 1 - nor.getY(i), n1 = nz2.fbm(x * 0.012, z * 0.012, 3) * 0.5 + 0.5, n2 = nz2.n2(x * 0.05, z * 0.05) * 0.5 + 0.5;
    let c;
    if (h < SEA - 14) c = C.deep; else if (h < SEA) c = mix(C.shallow, C.deep, smooth(0, -14, h) * 1, tmp);
    else if (h < 4.5) c = mix(C.wet, C.sand, smooth(0, 2.2, h), tmp);
    else {
      c = mix(C.g1, C.g2, n1, tmp); mix(c, C.g3, n2 * 0.5, tmp); c = tmp;
      if (h > 30) mix(tmp, C.dry, smooth(30, 120, h) * 0.8, tmp);
      mix(tmp, C.sand, (1 - smooth(4.5, 11, h)) * 0.7, tmp);
      if (sl > 0.12 || h > 150) mix(tmp, n1 > 0.5 ? C.rock : C.rock2, Math.max(smooth(0.1, 0.32, sl), smooth(140, 220, h)), tmp);
      if (h > 250) mix(tmp, C.snow, smooth(250, 290, h) * (1 - smooth(0.2, 0.5, sl) * 0.6), tmp);
    }
    // plazas and road shoulders
    const dd = W.near(x, z);
    if (dd.road >= 0) { const sh = 1 - smooth(dd.hw + 0.5, dd.hw + 5, dd.d); if (sh > 0) { mix(c, dd.road === W.loops.rally.idx ? C.dirt : C.grav, sh * 0.85, tmp2); c = tmp2; } }
    const pl = W.plateaus[1]; if (pl && hyp(x - pl.x, z - pl.z) < 300) { const k = 1 - smooth(230, 320, hyp(x - pl.x, z - pl.z)); mix(c, C.plaza, k * 0.5, tmp2); c = tmp2; }
    const v = 0.93 + n2 * 0.14; cols[i * 3] = c[0] * v; cols[i * 3 + 1] = c[1] * v; cols[i * 3 + 2] = c[2] * v;
  }
  tg.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const uv = tg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / 14, pos.getZ(i) / 14);
  const grassTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); const r = rng(5);
    for (let i = 0; i < 4200; i++) { const v = 200 + r() * 55 | 0, x = r() * w, y = r() * h; g.fillStyle = `rgba(${v - 40},${v - 20},${v - 60},.35)`; g.fillRect(x, y, 1 + r() * 2, 2 + r() * 4); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(255,255,255,${r() * .4})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
  });
  const terrainMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: grassTex, roughness: 0.96, metalness: 0 });
  const terrain = new THREE.Mesh(tg, terrainMat); terrain.receiveShadow = true; terrain.name = 'terrain'; W.group.add(terrain);
  W.mats.terrain = terrainMat; W.skipRamps = false;
  prog(0.3, 'Paving the roads'); await tick();

  // ---------- road meshes ----------
  const asphaltTex = canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#3b3b40'; g.fillRect(0, 0, w, h); const r = rng(11);
    for (let i = 0; i < 9000; i++) { const v = 40 + r() * 40 | 0; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); }
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(w * .28, 0, w * .12, h); g.fillRect(w * .6, 0, w * .12, h);
    g.fillStyle = '#e8e8e2'; g.fillRect(w * .03, 0, w * .022, h); g.fillRect(w * .948, 0, w * .022, h);
    g.fillStyle = '#e8e8e2'; for (let k = 0; k < 2; k++) g.fillRect(w * .494, k * h / 2, w * .014, h * .24);
  });
  const asphaltNoLines = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#3b3b40'; g.fillRect(0, 0, w, h); const r = rng(12); for (let i = 0; i < 9000; i++) { const v = 40 + r() * 40 | 0; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(w * .28, 0, w * .12, h); g.fillRect(w * .6, 0, w * .12, h); });
  const dirtTex = canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#7a5f42'; g.fillRect(0, 0, w, h); const r = rng(13); for (let i = 0; i < 9000; i++) { const v = 90 + r() * 60 | 0; g.fillStyle = `rgba(${v + 20},${v},${v - 30},.55)`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } g.fillStyle = 'rgba(40,25,10,.35)'; g.fillRect(w * .26, 0, w * .13, h); g.fillRect(w * .61, 0, w * .13, h); g.fillStyle = 'rgba(110,130,60,.25)'; g.fillRect(w * .46, 0, w * .08, h); });
  const kerbTex = canvasTex(16, 64, (g, w, h) => { g.fillStyle = '#d8232a'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#f4f4f0'; g.fillRect(0, h / 2, w, h / 2); });
  for (const t of [asphaltTex, asphaltNoLines, dirtTex]) t.anisotropy = 8;
  const roadMats = {
    asphalt: new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.86, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    plain: new THREE.MeshStandardMaterial({ map: asphaltNoLines, roughness: 0.86, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    dirt: new THREE.MeshStandardMaterial({ map: dirtTex, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    kerb: new THREE.MeshStandardMaterial({ map: kerbTex, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
  };
  W.mats.road = roadMats;
  function ribbon(road, off0, off1, dy, mat, vScale) {
    const m = road.m, cnt = road.closed ? m + 1 : m, P = new Float32Array(cnt * 6), UV = new Float32Array(cnt * 4), IDX = [];
    for (let k = 0; k < cnt; k++) {
      const i = k % m, p = road.pts[i], a = road.pts[(i + 1) % m], b = road.pts[(i - 1 + m) % m];
      let tx = a.x - b.x, tz = a.z - b.z; if (!road.closed && i === 0) { tx = a.x - p.x; tz = a.z - p.z; } if (!road.closed && i === m - 1) { tx = p.x - b.x; tz = p.z - b.z; }
      const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const nx = -tz, nz = tx, y = road.ys[i] + dy;
      P.set([p.x + nx * off0, y, p.z + nz * off0, p.x + nx * off1, y, p.z + nz * off1], k * 6);
      const s = k < m ? road.s[k] : road.s[m - 1] + Math.hypot(road.pts[0].x - road.pts[m - 1].x, road.pts[0].z - road.pts[m - 1].z);
      UV.set([0, s / vScale, 1, s / vScale], k * 4);
      if (k < cnt - 1) { const q = k * 2; IDX.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.BufferAttribute(UV, 2)); g.setIndex(IDX); g.computeVertexNormals();
    // up-facing normals, regardless of winding
    const nn = g.attributes.normal; for (let i = 0; i < nn.count; i++) { if (nn.getY(i) < 0) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i)); }
    const mesh = new THREE.Mesh(g, mat); mesh.receiveShadow = true; return mesh;
  }
  W.roadMeshes = [];
  for (const r of W.roads) {
    const hw = r.width / 2, mat = r.surface === 'dirt' ? roadMats.dirt : r.lines ? roadMats.asphalt : roadMats.plain;
    const mesh = ribbon(r, -hw, hw, 0.06 + r.idx * 0.004, mat, 12); W.group.add(mesh); W.roadMeshes.push(mesh);
    if (r.kerbs) { W.group.add(ribbon(r, -hw - 1.5, -hw, 0.07, roadMats.kerb, 3)); W.group.add(ribbon(r, hw, hw + 1.5, 0.07, roadMats.kerb, 3)); }
  }
  // the jump ramps: a striped wedge on top of the road
  {
    const rg = new Geo();
    for (const r of W.ramps) {
      const yaw = Math.atan2(r.fx, r.fz), ex = r.fx, ez = r.fz, nx = -r.fz, nz = r.fx, hw = r.w * 0.78, y0 = r.y + 0.06, S = 8;
      const P = (u, v, hh) => [r.x + ex * u + nx * v, y0 + hh, r.z + ez * u + nz * v];
      const H2 = u => r.h * Math.pow(u / r.len, 1.25);
      const face = (a, b, c, d, color) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = n.map(q => q / l); const ids = [a, b, c, d].map(p => rg.vert(p[0], p[1], p[2], n[0], n[1], n[2], color)); rg.quad(ids[0], ids[1], ids[2], ids[3]); };
      for (let k = 0; k < S; k++) { const u0 = r.len * k / S, u1 = r.len * (k + 1) / S, c = k % 2 ? rgb('#1c1c20') : rgb('#ffc21a'); face(P(u0, -hw, H2(u0)), P(u0, hw, H2(u0)), P(u1, hw, H2(u1)), P(u1, -hw, H2(u1)), c); face(P(u0, hw, 0), P(u1, hw, 0), P(u1, hw, H2(u1)), P(u0, hw, H2(u0)), rgb('#2a2a30')); face(P(u1, -hw, 0), P(u0, -hw, 0), P(u0, -hw, H2(u0)), P(u1, -hw, H2(u1)), rgb('#2a2a30')); }
      face(P(r.len, hw, 0), P(r.len, -hw, 0), P(r.len, -hw, r.h), P(r.len, hw, r.h), rgb('#c9252b')); void yaw;
    }
    if (rg.vc) { const m = new THREE.Mesh(rg.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })); m.castShadow = true; m.receiveShadow = true; W.group.add(m); }
  }
  // posts along the road edges and lamps
  {
    const post = new Geo(); post.box(0, 0.45, 0, 0.12, 0.9, 0.12, 0, '#eeeeee'); post.box(0, 0.7, 0.07, 0.1, 0.12, 0.02, 0, '#ff9a20');
    const lamp = new Geo(); lamp.cyl(0, 0, 0, 0.12, 0.08, 7.2, 6, '#3a3d44'); lamp.box(0.9, 7.1, 0, 2, 0.12, 0.3, 0, '#3a3d44'); lamp.box(1.7, 6.98, 0, 0.7, 0.1, 0.4, 0, '#fff4d0');
    const pm = [], lm = [];
    for (const r of W.roads) {
      if (r.surface === 'dirt') continue; const hw = r.width / 2 + 1.2;
      for (let i = 0; i < r.m; i += 6) {
        const p = r.pts[i], a = r.pts[(i + 1) % r.m], tx = a.x - p.x, tz = a.z - p.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l;
        for (const sd of [-1, 1]) { pm.push([p.x + nx * hw * sd, H(p.x + nx * hw * sd, p.z + nz * hw * sd) - 0.05, p.z + nz * hw * sd, Math.atan2(-nz * sd, nx * sd)]); }
        if (i % 24 === 0 && (r.id.startsWith('town') || r.id === 'auto' || r.id === 'hwy' && i % 48 === 0)) lm.push([p.x + nx * (hw + 0.8), H(p.x + nx * (hw + 0.8), p.z + nz * (hw + 0.8)) - 0.05, p.z + nz * (hw + 0.8), Math.atan2(nz, -nx)]);
      }
    }
    const mk = (geo, list, mat, shadow) => { const im = new THREE.InstancedMesh(geo.build(), mat, list.length), d = new THREE.Object3D(); list.forEach((v, k) => { d.position.set(v[0], v[1], v[2]); d.rotation.set(0, v[3], 0); d.updateMatrix(); im.setMatrixAt(k, d.matrix); }); im.castShadow = shadow; im.frustumCulled = false; W.group.add(im); return im; };
    const stdV = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.2 });
    mk(post, pm, stdV, false); W.lampMesh = mk(lamp, lm, stdV, false);
    W.lamps = lm; // used to put glow dots on at night
  }

  prog(0.45, 'Planting trees'); await tick();

  // ---------- colliders ----------
  const GC = 24, gk = (x, z) => Math.floor(x / GC) * 8192 + Math.floor(z / GC);
  function addCol(x, z, r, tree) { const k = gk(x, z); let L = W.colliders.get(k); if (!L) W.colliders.set(k, L = []); L.push([x, z, r, tree ? 1 : 0]); }
  W.collide = function (x, z, rad, out) {
    out.n = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
      const L = W.colliders.get(gk(x + a * GC, z + b * GC)); if (!L) continue;
      for (const c of L) { const dx = x - c[0], dz = z - c[1], d = Math.hypot(dx, dz), m = c[2] + rad; if (d < m && d > 0.001) { out.n++; out.x = dx / d; out.z = dz / d; out.pen = m - d; out.tree = c[3]; return true; } }
    }
    return false;
  };

  // ---------- trees, bushes, rocks ----------
  const R = rng(777);
  const pine = new Geo(), broad = new Geo(), palm = new Geo(), bush = new Geo(), rock = new Geo(), cyp = new Geo();
  pine.cyl(0, 0, 0, 0.35, 0.22, 4, 6, '#5a3d27'); for (let k = 0; k < 4; k++) pine.cyl(0, 1.6 + k * 1.9, 0, 2.5 - k * 0.5, 0.15, 3.6, 7, k % 2 ? '#2e5a34' : '#386840');
  broad.cyl(0, 0, 0, 0.42, 0.3, 3.6, 6, '#6a4a2e'); broad.blob(0, 5.1, 0, 3.0, 2.5, 3.0, '#5d9a3c', 1, 8); broad.blob(1.5, 4.0, 0.8, 2.0, 1.6, 2.0, '#4f8a35', 2, 7); broad.blob(-1.3, 4.2, -1, 2.1, 1.7, 2.1, '#6aa845', 3, 7);
  palm.cyl(0, 0, 0, 0.3, 0.2, 7.5, 6, '#8d7552'); for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; for (let j = 0; j < 3; j++) { const rr = 0.8 + j * 0.9, yy = 7.4 - j * 0.45; palm.box(Math.cos(a) * rr, yy, Math.sin(a) * rr, 1.8, 0.07, 0.5, -a, '#3f8a3f'); } }
  cyp.cyl(0, 0, 0, 0.25, 0.2, 1.2, 5, '#5a3d27'); cyp.cyl(0, 1, 0, 1.15, 0.05, 7.5, 7, '#2c5c30');
  bush.blob(0, 0.5, 0, 1.0, 0.75, 1.0, '#5c9a3a', 5, 6); bush.blob(0.7, 0.4, 0.3, 0.7, 0.55, 0.7, '#4a8a32', 6, 6);
  rock.blob(0, 0.5, 0, 1.4, 1.0, 1.2, '#8a857c', 9, 6, 0.35); rock.blob(1.0, 0.3, 0.4, 0.8, 0.6, 0.8, '#77726a', 10, 6, 0.35);
  const treeMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
  const timeU = { value: 0 }; W.treeTime = timeU;
  treeMat.onBeforeCompile = sh => { sh.uniforms.uTime = timeU; sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    float sw = sin(uTime * 1.6 + instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.05) * 0.035 * max(position.y - 2.0, 0.0);
    transformed.x += sw; transformed.z += sw * 0.6;
    #endif`); };
  W.mats.tree = treeMat;
  const kinds = { pine: [pine, 1.0], broad: [broad, 0.9], palm: [palm, 1.0], cyp: [cyp, 1.0], bush: [bush, 1.0], rock: [rock, 1.0] };
  const CHK = 400, chunks = new Map();
  const dens = Q === 'low' ? 0.45 : Q === 'med' ? 0.75 : 1;
  function plant(kind, x, z, s, yaw, tint) { const cx = Math.floor((x + 1650) / CHK), cz = Math.floor((z + 1650) / CHK), k = cx * 100 + cz; let c = chunks.get(k); if (!c) chunks.set(k, c = {}); (c[kind] = c[kind] || []).push([x, z, s, yaw, tint]); }
  const nearAnyRoad = (x, z, pad) => { const q = near(x, z); return q.road >= 0 && q.d < q.hw + pad; };
  const TRY = Math.round(14000 * dens);
  let treeCount = 0;
  for (let t = 0; t < TRY; t++) {
    const x = (R() * 2 - 1) * 1550, z = (R() * 2 - 1) * 1550, h = H(x, z); if (h < 1.6) continue;
    if (nearAnyRoad(x, z, 8)) continue;
    let ok = true; for (const p of W.plateaus) { if (hyp(x - p.x, z - p.z) < p.r * 0.8 && R() < 0.96) { ok = false; break; } } if (!ok) continue;
    const hh = H(x + 3, z), slope = Math.abs(hh - h) / 3; if (slope > 0.7) { if (R() < 0.5 && h > 20) { plant('rock', x, z, 0.8 + R() * 1.6, R() * TAU, 0.8 + R() * 0.4); } continue; }
    const f = NZ.fbm(x * 0.004 + 40, z * 0.004, 3) * 0.5 + 0.5, n = R();
    let kind = null;
    if (h < 11) { if (n < 0.08 * (1.2 - h / 11)) kind = 'palm'; else if (n < 0.2) kind = 'bush'; }
    else if (h < 120) { const forest = smooth(0.42, 0.62, f); if (n < 0.62 * forest + 0.03) kind = f > 0.55 && n < 0.18 ? 'cyp' : (R() < 0.45 ? 'pine' : 'broad'); else if (n < 0.62 * forest + 0.12) kind = 'bush'; else if (n > 0.995) kind = 'rock'; }
    else if (h < 230) { if (n < 0.22 * smooth(230, 120, h) + 0.02) kind = 'pine'; else if (n > 0.97) kind = 'rock'; }
    if (!kind) continue;
    const s = kind === 'bush' ? 0.7 + R() * 0.9 : kind === 'rock' ? 0.7 + R() * 1.8 : 0.85 + R() * 0.65;
    plant(kind, x, z, s, R() * TAU, 0.82 + R() * 0.3); treeCount++;
    if (kind === 'pine' || kind === 'broad' || kind === 'palm' || kind === 'cyp') addCol(x, z, 0.55 * s, true); else if (kind === 'rock') addCol(x, z, 1.2 * s, false);
  }
  const inBuilding = (x, z, mg) => { for (const r of bRect) { const dx = x - r[0], dz = z - r[1]; if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue; const c2 = Math.cos(r[4]), s2 = Math.sin(r[4]); if (Math.abs(dx * c2 - dz * s2) < r[2] / 2 + mg && Math.abs(dx * s2 + dz * c2) < r[3] / 2 + mg) return true; } return false; };
  function flushTrees() {
  const dummy = new THREE.Object3D(), col3 = new THREE.Color(), built = {};
  for (const [k, c] of chunks) for (const kind in c) {
    const list = c[kind].filter(v => !nearAnyRoad(v[0], v[1], 1.6) && !inBuilding(v[0], v[1], 4)), [geo] = kinds[kind], im = new THREE.InstancedMesh(built[kind] || (built[kind] = geo.build()), treeMat, list.length);
    list.forEach((v, i) => { const [x, z, s, yaw, tint] = v; dummy.position.set(x, H(x, z) - 0.15, z); dummy.rotation.set(0, yaw, 0); dummy.scale.set(s, s * (0.9 + (tint - 0.8) * 0.5), s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); col3.setRGB(tint, tint * (0.95 + (yaw % 1) * 0.1), tint * 0.95); im.setColorAt(i, col3); });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = kind !== 'bush'; im.receiveShadow = false; W.group.add(im);
  }
  }
  W.treeCount = treeCount;

  prog(0.62, 'Building the town'); await tick();

  // ---------- buildings: the town, farms ----------
  const winTex = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { g.fillStyle = '#34445a'; g.fillRect(14 + a * 56, 22 + b * 56, 34, 34); g.fillStyle = '#4a6080'; g.fillRect(16 + a * 56, 24 + b * 56, 30, 14); g.fillStyle = '#e8e4da'; g.fillRect(12 + a * 56, 56 + b * 56 - 1, 38, 4); } });
  const winLit = canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const r = rng(3); for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { if (r() < 0.55) { g.fillStyle = '#ffd68a'; g.fillRect(16 + a * 56, 24 + b * 56, 30, 30); } } });
  const bMat = new THREE.MeshStandardMaterial({ vertexColors: true, map: winTex, emissiveMap: winLit, emissive: new THREE.Color('#ffcf88'), emissiveIntensity: 0, roughness: 0.85 });
  const rMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
  W.mats.windows = bMat;
  const wallC = ['#e9d3a8', '#d9b88a', '#e3a57a', '#cfc2a8', '#e8c9b0', '#c9a37f', '#efe3c6', '#d98f6a'], roofC = ['#b4533a', '#a64a34', '#c0603f', '#8c4030'];
  W.items.land = []; const bw = new Geo(), br = new Geo();
  const bRect = [];
  function building(x, z, sx, sz, floors, yaw) {
    { const co = Math.cos(yaw), si = Math.sin(yaw), mg = 4; // never put a building on or beside a road
      for (let u = -1; u <= 1; u += 0.5) for (let v = -1; v <= 1; v += 0.5) { const lx = u * (sx / 2 + mg), lz = v * (sz / 2 + mg), q = W.near(x + lx * co + lz * si, z - lx * si + lz * co); if (q.road >= 0 && q.d < q.hw + 2.5) return false; } }
    // sit on the highest ground under the footprint and carry the walls down to the lowest, so nothing floats or sinks
    let hmax = -1e9, hmin = 1e9; { const co0 = Math.cos(yaw), si0 = Math.sin(yaw); for (let u = -1; u <= 1; u += 0.5) for (let v = -1; v <= 1; v += 0.5) { const lx = u * sx / 2, lz = v * sz / 2, gh = H(x + lx * co0 + lz * si0, z - lx * si0 + lz * co0); if (gh > hmax) hmax = gh; if (gh < hmin) hmin = gh; } }
    if (hmax - hmin > 3.2) return false;
    const y0 = hmax, h = floors * 3.3 + 0.6, wc = wallC[(R() * wallC.length) | 0], rc = roofC[(R() * roofC.length) | 0], wb = hmin - 0.7, wt = y0 + h - 0.3;
    bw.box(x, (wb + wt) / 2, z, sx, wt - wb, sz, yaw, wc, 6.6); br.roof(x, y0 + h - 0.35, z, sx, sz, 2 + R() * 1.4, yaw, rc, 0.45);
    bRect.push([x, z, sx, sz, yaw]);
    { // shopfront, awnings, chimney and rooftop clutter
      const co = Math.cos(yaw), si = Math.sin(yaw), P = (lx, lz) => [x + lx * co + lz * si, z - lx * si + lz * co], AWN = ['#c9252b', '#2f6fb0', '#2e8b57', '#e0a21b', '#8a3cff'], ac = AWN[(R() * AWN.length) | 0];
      if (sx > 11 && floors >= 1) for (const sd of [-1, 1]) { const [px, pz] = P(0, sd * (sz / 2 + 0.9)); br.box(px, y0 + 3.3, pz, sx * 0.8, 0.22, 1.9, yaw, ac); }
      const cx0 = P(sx * 0.22, sz * 0.12); br.box(cx0[0], y0 + h + 0.9, cx0[1], 1.1, 3.2, 1.1, yaw, '#6b5a50');
      if (floors >= 3) { const t = P(-sx * 0.2, -sz * 0.15); br.box(t[0], y0 + h + 0.7, t[1], 2.6, 1.6, 2.6, yaw, '#7d7f86'); br.cyl(t[0] + 2.4, y0 + h, t[1], 1.1, 1.1, 2.2, 10, '#9a7a52'); }
    }
    const n = Math.max(1, Math.round(Math.max(sx, sz) / 8)); for (let k = 0; k < n; k++) { const f = (k + 0.5) / n - 0.5, ox = Math.cos(yaw) * (sx >= sz ? f * sx : 0) + Math.sin(yaw) * (sx >= sz ? 0 : f * sz), oz = -Math.sin(yaw) * (sx >= sz ? f * sx : 0) + Math.cos(yaw) * (sx >= sz ? 0 : f * sz); addCol(x + ox, z + oz, Math.min(sx, sz) * 0.5 + 1.5, false); }
  }
  // town blocks: between the streets
  {
    const co = Math.cos(TOWN.rot), si = Math.sin(TOWN.rot), L = (lx, lz) => [TOWN.x + lx * co - lz * si, TOWN.z + lx * si + lz * co];
    const xs = [-tw, -60, 170, tw], zs = [-th, 0, th];
    for (let a = 0; a < xs.length - 1; a++) for (let b = 0; b < zs.length - 1; b++) {
      const x0 = xs[a] + 15, x1 = xs[a + 1] - 15, z0 = zs[b] + 15, z1 = zs[b + 1] - 15;
      // a ring of houses facing the streets, a plaza or garden inside
      for (let x = x0; x < x1 - 14; x += 24 + R() * 8) for (const zz of [z0 + 8, z1 - 8]) { if (R() < 0.12) continue; const [wx, wz] = L(x + 11, zz); building(wx, wz, 16 + R() * 6, 12 + R() * 5, 1 + ((R() * 4) | 0), -TOWN.rot); }
      for (let z = z0 + 28; z < z1 - 30; z += 24 + R() * 8) for (const xx of [x0 + 8, x1 - 8]) { if (R() < 0.15) continue; const [wx, wz] = L(xx, z + 11); building(wx, wz, 12 + R() * 4, 16 + R() * 6, 1 + ((R() * 4) | 0), -TOWN.rot); }
      if (R() < 0.7) { const [wx, wz] = L((x0 + x1) / 2, (z0 + z1) / 2); for (let k = 0; k < 5; k++) { const qx = wx + (R() - 0.5) * 30, qz = wz + (R() - 0.5) * 20; plant('broad', qx, qz, 0.8 + R() * 0.4, R() * TAU, 0.9); addCol(qx, qz, 0.6, true); } }
    }
    // a bell tower in the middle
    const [tx, tz] = L(55, 108), ty = H(tx, tz); bw.box(tx, ty + 17, tz, 8, 34, 8, 0, '#e4d4b2', 8); br.roof(tx, ty + 34, tz, 8, 8, 7, 0, '#9a3f2c', 0.6); br.box(tx, ty + 30.5, tz, 5, 3, 5, 0, '#b8a888'); addCol(tx, tz, 6, false); W.items.tower = [tx, tz];
  }
  // farmhouses scattered inland
  for (let k = 0; k < 26; k++) {
    for (let t = 0; t < 30; t++) { const a = R() * TAU, r = 300 + R() * 950, x = Math.cos(a) * r, z = Math.sin(a) * r, h = H(x, z); if (h < 9 || h > 90 || nearAnyRoad(x, z, 20)) continue; if (W.plateaus.some(p => hyp(x - p.x, z - p.z) < p.r + 40)) continue; if (Math.abs(H(x + 6, z) - h) > 2 || Math.abs(H(x, z + 6) - h) > 2) continue; building(x, z, 11 + R() * 4, 8 + R() * 3, 1 + (R() < 0.3 ? 1 : 0), R() * TAU); for (let q = 0; q < 4; q++) { plant('cyp', x + 12 + q * 4, z + 12, 1, 0, 1); } break; }
  }
  // ---------- more to see: downtown towers, plaza, villages, petrol stations, billboards, harbour ----------
  {
    const co = Math.cos(TOWN.rot), si = Math.sin(TOWN.rot), L = (lx, lz) => [TOWN.x + lx * co - lz * si, TOWN.z + lx * si + lz * co];
    const xs = [-tw, -60, 170, tw], zs = [-th, 0, th];
    // interior blocks: taller towards the centre
    for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) {
      const x0 = xs[a] + 50, x1 = xs[a + 1] - 50, z0 = zs[b] + 55, z1 = zs[b + 1] - 55, mid = a === 1 ? 1 : 0;
      for (let x = x0; x < x1 - 10; x += 34 + R() * 8) for (let z = z0; z < z1 - 10; z += 36 + R() * 8) {
        if (R() < 0.15) continue; const [wx, wz] = L(x + 8, z + 8); if (Math.hypot(wx - W.items.tower[0], wz - W.items.tower[1]) < 26) continue;
        building(wx, wz, 15 + R() * 8, 14 + R() * 8, mid ? 3 + ((R() * 6) | 0) : 1 + ((R() * 4) | 0), -TOWN.rot);
      }
    }
    // a fountain plaza
    { const [fx, fz] = L(55, -108), fy = H(fx, fz); br.cyl(fx, fy, fz, 7.5, 7.5, 0.9, 24, '#bdb6a6'); br.cyl(fx, fy + 0.9, fz, 6.4, 6.4, 0.2, 24, '#4a9bd0'); br.cyl(fx, fy, fz, 1.6, 1.0, 3.6, 12, '#cfc8b8'); br.cyl(fx, fy + 3.4, fz, 3.2, 3.2, 0.4, 16, '#cfc8b8'); br.cyl(fx, fy + 3.8, fz, 0.5, 0.2, 1.6, 8, '#cfc8b8'); addCol(fx, fz, 8.5, false); W.items.land.push({ id: 'fountain', name: 'Piazza della Fontana', x: fx, z: fz }); }
    // plane trees and benches along the streets
    for (const rd of W.roads) if (rd.id.startsWith('town')) for (let i = 4; i < rd.m - 2; i += 6) {
      const p = rd.pts[i], q = rd.pts[(i + 1) % rd.m], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l, nz = tx / l, off = rd.width / 2 + 4.2;
      for (const sd of [-1, 1]) { const x = p.x + nx * off * sd, z = p.z + nz * off * sd; if (bRect.some(r => Math.abs(r[0] - x) < 14 && Math.abs(r[1] - z) < 14 && (() => { const dx = x - r[0], dz = z - r[1], c2 = Math.cos(r[4]), s2 = Math.sin(r[4]); return Math.abs(dx * c2 - dz * s2) < r[2] / 2 + 1.5 && Math.abs(dx * s2 + dz * c2) < r[3] / 2 + 1.5; })())) continue; if (R() < 0.7) { plant('broad', x, z, 0.65 + R() * 0.25, R() * TAU, 0.9); addCol(x, z, 0.5, true); } else br.box(x, H(x, z) + 0.5, z, 0.5, 0.9, 2.2, Math.atan2(nx, nz), '#6b4a2e'); }
    }
  }
  // villages along the coast road
  {
    const sp = [0.07, 0.19, 0.31, 0.46, 0.62, 0.78, 0.9];
    for (const f of sp) {
      const i0 = Math.floor(f * hwy.m), p = hwy.pts[i0], q = hwy.pts[(i0 + 3) % hwy.m], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz) || 1, tnx = tx / l, tnz = tz / l, ix = -p.x, iz = -p.z, il = Math.hypot(ix, iz) || 1; let nx = -tnz, nz = tnx; if (nx * ix + nz * iz < 0) { nx = -nx; nz = -nz; }
      const yaw = Math.atan2(tnx, tnz);
      let made = 0; for (let k = -4; k <= 4 && made < 12; k++) for (const row of [0, 1]) {
        const d = 24 + row * 22 + R() * 6, x = p.x + tnx * k * 17 + nx * d, z = p.z + tnz * k * 17 + nz * d, h = H(x, z); if (h < 4 || h > 95 || W.plateaus.some(pl => hyp(x - pl.x, z - pl.z) < pl.r + 30)) continue; if (Math.abs(H(x + 7, z) - h) > 2.4 || Math.abs(H(x, z + 7) - h) > 2.4) continue;
        if (R() < 0.18) continue; const n0 = bRect.length; building(x, z, 8 + R() * 5, 8 + R() * 4, 1 + (R() < 0.35 ? 1 : 0), yaw + (R() - 0.5) * 0.25); if (bRect.length > n0) { made++; if (R() < 0.6) plant('cyp', x + 6, z + 6, 0.9, 0, 1); }
      }
      if (made > 2) W.items.land.push({ id: 'vil' + f, name: ['Borgo Rosa', 'San Dueck', 'Porto Vecchio', 'Casa Mare', 'Le Dune', 'Villa Sole', 'Monte Alto'][sp.indexOf(f)], x: p.x + nx * 40, z: p.z + nz * 40 });
    }
  }
  // petrol stations and billboards beside the road
  {
    const gs = new Geo();
    for (const f of [0.14, 0.4, 0.68, 0.86]) {
      const i0 = Math.floor(f * hwy.m), p = hwy.pts[i0], q = hwy.pts[(i0 + 3) % hwy.m], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz) || 1, tnx = tx / l, tnz = tz / l, yaw = Math.atan2(tnx, tnz);
      let nx = -tnz, nz = tnx; if (nx * -p.x + nz * -p.z < 0) { nx = -nx; nz = -nz; }
      const d = hwy.width / 2 + 16, x = p.x + nx * d, z = p.z + nz * d, y = H(x, z); if (y < 4 || Math.abs(H(x + 8, z) - y) > 2 || Math.abs(H(x, z + 8) - y) > 2) continue;
      const cl = Math.cos(yaw), sl = Math.sin(yaw), P = (lx, lz) => [x + lx * cl + lz * sl, z - lx * sl + lz * cl];
      { const hw0 = hwy.width / 2, cm = hw0 + (d - hw0) / 2 + 4, cxp = p.x + nx * cm, czp = p.z + nz * cm; gs.box(cxp, y - 1.2, czp, d - hw0 + 8, 2.9, 24, yaw, '#4a4c52'); }
      for (const [lx, lz] of [[-7, -3], [7, -3], [-7, 3], [7, 3]]) { const [a, b] = P(lx, lz); gs.box(a, y + 2.6, b, 0.5, 5.2, 0.5, yaw, '#e8e8e8'); }
      gs.box(x, y + 5.4, z, 17, 0.5, 9, yaw, '#e8e8e8'); gs.box(x, y + 5.75, z, 17.2, 0.3, 9.2, yaw, '#c9252b');
      for (const lx of [-3.5, 3.5]) { const [a, b] = P(lx, 0); gs.box(a, y + 0.6, b, 0.9, 1.2, 1.8, yaw, '#d8d8d8'); gs.box(a, y + 1.0, b, 0.95, 0.5, 1.4, yaw, '#e0a21b'); }
      { const [a, b] = P(0, 11); gs.box(a, y + 2, b, 14, 4, 6, yaw, '#e9e1cc'); gs.box(a, y + 4.2, b, 14.6, 0.5, 6.6, yaw, '#c9252b'); gs.box(a, y + 1.4, b - 0, 12, 1.6, 0.2 + 6.05, yaw, '#4a6a88'); addCol(a, b, 6, false); }
      { const [a, b] = P(-12, 0); gs.box(a, y + 5, b, 0.5, 10, 0.5, yaw, '#555'); gs.box(a, y + 10, b, 3, 3.4, 0.5, yaw, '#c9252b'); }
      W.items.land.push({ id: 'gas' + f, name: 'Stazione di servizio', x, z });
    }
    // billboards: the sponsor ads (img/billboards), angled towards traffic, lit a little so they read at night
    const ADS = ['puffs-tennis', 'boing-shampoo', 'grape-expectations', 'shirt-happens', 'duecks-cars'], BW = 18, BH = BW * 640 / 1840, adMats = {}, tl = new THREE.TextureLoader(), adSlot = [4, 2, 0, 3, 1];
    const adMat = id => adMats[id] || (adMats[id] = (() => { const t = tl.load(new URL('img/billboards/' + id + '.webp', document.baseURI).href); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.85, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); })());
    W.adMat = adMat;
    let placed = 0;
    for (let k = 0; k < 18; k++) {
      const f = (k + 0.37) / 18, i0 = Math.floor(f * hwy.m), p = hwy.pts[i0], q = hwy.pts[(i0 + 3) % hwy.m], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz) || 1, tnx = tx / l, tnz = tz / l;
      let nx = -tnz, nz = tnx; if (R() < 0.5) { nx = -nx; nz = -nz; } const d = hwy.width / 2 + 15 + R() * 3, x = p.x + nx * d, z = p.z + nz * d, y = H(x, z); if (y < 3 || nearAnyRoad(x, z, 8)) continue; R();
      // board normal: back along the road and tilted towards it, so the face looks at oncoming cars
      const ca = Math.cos(0.45), sa = Math.sin(0.45), Nx = -tnx * ca - nx * sa, Nz = -tnz * ca - nz * sa, yawN = Math.atan2(Nx, Nz), wx = Nz, wz = -Nx; // wx,wz: along the board
      const ends = [-1, 1].map(e => H(x + wx * BW / 2 * e, z + wz * BW / 2 * e)); if (Math.abs(ends[0] - y) > 4 || Math.abs(ends[1] - y) > 4 || nearAnyRoad(x + wx * BW / 2, z + wz * BW / 2, 6) || nearAnyRoad(x - wx * BW / 2, z - wz * BW / 2, 6)) continue;
      const base = Math.max(y, ends[0], ends[1]), cy = base + 5.2 + BH / 2, id = ADS[adSlot[placed % 5] % 5]; placed++;
      for (const e of [-1, 1]) { const px = x + wx * 5.6 * e, pz = z + wz * 5.6 * e; gs.box(px, (cy - BH / 2 + H(px, pz) - 1) / 2, pz, 0.55, cy - BH / 2 - H(px, pz) + 1, 0.55, yawN, '#3b3e46'); }
      gs.box(x, cy, z, BW + 0.9, BH + 0.9, 0.5, yawN, '#23262c'); gs.box(x, cy - BH / 2 - 0.55, z, BW + 0.9, 0.3, 1.4, yawN, '#4a4d55');
      for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), adMat(id)); m.position.set(x + Nx * 0.36 * s, cy, z + Nz * 0.36 * s); m.rotation.y = yawN + (s > 0 ? 0 : Math.PI); W.group.add(m); }
      addCol(x, z, 1.2, false);
    }
    // autodromo trackside: barriers, tyre walls on the outside of the bends, sponsor boards, flags, a pit building and trees, so the circuit isn't an empty strip
    {
      const RA = rng(4242), hw = auto.width / 2, m = auto.m, AI = ['puffs-tennis', 'boing-shampoo', 'grape-expectations', 'shirt-happens', 'duecks-cars'], FC = ['#c9252b', '#f2c230', '#2f6fb0', '#2e8b57'];
      const T = i => { const a = auto.pts[((i % m) + m) % m], b = auto.pts[(((i + 1) % m) + m) % m], dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; };
      const skipJ = (x, z) => { const q = near(x, z); return q.road >= 0 && q.road !== auto.idx && q.d < q.hw + 14; };
      for (let i = 0; i < m; i += 2) {
        const p = auto.pts[i], [tx, tz] = T(i), nx = -tz, nz = tx, yaw = Math.atan2(tx, tz), y = auto.ys[i], [ax, az] = T(i - 4), [bx, bz] = T(i + 4), cx = bx - ax, cz = bz - az, mag = Math.hypot(cx, cz), corner = mag > 0.3, ox = corner ? -cx / mag : 0, oz = corner ? -cz / mag : 0, alt = (i / 2) % 2;
        for (const sd of [-1, 1]) {
          const px = (o) => p.x + nx * o * sd, pz = (o) => p.z + nz * o * sd; if (skipJ(px(hw + 7.5), pz(hw + 7.5))) continue;
          const outer = corner && nx * sd * ox + nz * sd * oz > 0.4;
          // crash barrier: a low concrete wall with a red/white top
          gs.box(px(hw + 7.5), y + 0.45, pz(hw + 7.5), 0.45, 0.9, 8.1, yaw, '#c4c7cc'); gs.box(px(hw + 7.5), y + 0.95, pz(hw + 7.5), 0.5, 0.18, 8.1, yaw, alt ? '#d23a34' : '#f2f2f2');
          if (outer) { // tyre wall: stacks of three, red and white tops
            for (let k = 0; k < 3; k++) { const o2 = hw + 4.6, tx2 = p.x + nx * o2 * sd + tx * (k * 2.6 - 2.6), tz2 = p.z + nz * o2 * sd + tz * (k * 2.6 - 2.6); for (let h = 0; h < 3; h++) gs.cyl(tx2, y + h * 0.55, tz2, 0.62, 0.62, 0.55, 10, h === 2 ? ((k + i) % 2 ? '#d23a34' : '#f2f2f2') : '#1b1c20'); }
          }
          // sponsor boards facing the track, on the straights
          if (!corner && i % 18 === 6 && (sd > 0) === ((i / 18 | 0) % 2 === 0)) {
            const o3 = hw + 12, bx2 = px(o3), bz2 = pz(o3), fx = -nx * sd, fz = -nz * sd, yawN = Math.atan2(fx, fz), BWd = 14, BHd = BWd * 640 / 1840;
            if (!skipJ(bx2, bz2) && W.adMat) { for (const e of [-5.5, 5.5]) gs.box(bx2 + tx * e, y + 1.2, bz2 + tz * e, 0.4, 2.4, 0.4, yawN, '#3b3e46'); gs.box(bx2, y + 2.4 + BHd / 2, bz2, BWd + 0.7, BHd + 0.7, 0.4, yawN, '#23262c');
              const mm = new THREE.Mesh(new THREE.PlaneGeometry(BWd, BHd), W.adMat(AI[(i / 18 | 0) % 5])); mm.position.set(bx2 + fx * 0.3, y + 2.4 + BHd / 2, bz2 + fz * 0.3); mm.rotation.y = yawN; W.group.add(mm); }
          }
          // flags
          if (i % 22 === 4) { const o4 = hw + 11, fx0 = px(o4), fz0 = pz(o4); gs.box(fx0, y + 3.5, fz0, 0.22, 7, 0.22, yaw, '#dcdcdc'); gs.box(fx0 + tx * 1.3, y + 6.3, fz0 + tz * 1.3, 0.06, 1.5, 2.5, yaw, FC[((i / 22 | 0) + (sd > 0 ? 1 : 0)) % 4]); }
        }
        // trees and shrubs beyond the barriers
        if (i % 3 === 0 && RA() < 0.6) { const sd = RA() < 0.5 ? -1 : 1, off = hw + 16 + RA() * 44, al = (RA() - 0.5) * 10, x = p.x + nx * off * sd + tx * al, z = p.z + nz * off * sd + tz * al; if (!nearAnyRoad(x, z, 15) && Math.abs(H(x + 5, z) - H(x, z)) < 2.5 && Math.abs(H(x, z + 5) - H(x, z)) < 2.5) { plant(RA() < 0.6 ? 'broad' : 'cyp', x, z, 0.8 + RA() * 0.6, RA() * TAU, 0.9 + RA() * 0.2); addCol(x, z, 0.5, true); } }
      }
      // pit building along the start straight, opposite the grandstand, with garage doors and a race-control tower
      { const i0 = 2, i1 = 17, side = -1; for (let i = i0; i <= i1; i += 2) { const p = auto.pts[i], [tx, tz] = T(i), nx = -tz, nz = tx, yaw = Math.atan2(tx, tz), y = auto.ys[i], o = hw + 22, x = p.x + nx * o * side, z = p.z + nz * o * side, fxx = p.x + nx * (o - 4.7) * side, fzz = p.z + nz * (o - 4.7) * side;
          gs.box(x, y + 2.4, z, 9, 4.8, 8.2, yaw, '#e9e1cc'); gs.box(x, y + 5, z, 10, 0.5, 9.2, yaw, '#c9252b'); gs.box(x, y + 6.3, z, 7, 2.2, 6, yaw, '#cfd8e0');
          gs.box(fxx, y + 1.7, fzz, 0.3, 3.4, 6.2, yaw, '#2a2d34'); gs.box(fxx, y + 3.7, fzz, 0.4, 0.5, 7.2, yaw, FC[(i / 2) % 4]); if ((i - i0) % 4 === 0) addCol(x, z, 6, false); }
        const pe = auto.pts[i1 + 3], [tx, tz] = T(i1 + 3), nx = -tz, nz = tx, x = pe.x + nx * (hw + 22) * side, z = pe.z + nz * (hw + 22) * side, y = auto.ys[i1 + 3], yaw = Math.atan2(tx, tz); gs.box(x, y + 7, z, 6, 14, 6, yaw, '#e9e1cc'); gs.box(x, y + 14.8, z, 8, 0.6, 8, yaw, '#c9252b'); gs.box(x, y + 12.2, z, 6.4, 2.6, 6.4, yaw, '#4a6a88'); addCol(x, z, 4.5, false); }
    }
    // harbour: container stacks and a gantry crane near the pier
    { const ha = Math.PI * 0.55; let hr2 = 1700; for (; hr2 > 300; hr2 -= 3) if (baseH(Math.cos(ha) * hr2, Math.sin(ha) * hr2) >= 1) break; const bx = Math.cos(ha) * (hr2 - 60), bz = Math.sin(ha) * (hr2 - 60), yaw = ha + Math.PI / 2, CC = ['#c9252b', '#2f6fb0', '#e0a21b', '#2e8b57', '#d8d8d0', '#8a3cff'];
      const cl = Math.cos(yaw), sl = Math.sin(yaw), P = (lx, lz) => [bx + lx * cl + lz * sl, bz - lx * sl + lz * cl]; const y = H(bx, bz);
      if (y > 1 && !nearAnyRoad(bx, bz, 40)) { for (let a = 0; a < 6; a++) for (let b = 0; b < 3; b++) { const st = (R() * 3 | 0) + 1; for (let k = 0; k < st; k++) { const [px, pz] = P(a * 6.4 - 16, b * 2.9 - 8); gs.box(px, y + 1.4 + k * 2.7, pz, 6.1, 2.6, 2.5, yaw, CC[(R() * CC.length) | 0]); } } addCol(...P(0, -6), 14, false);
        for (const sd of [-1, 1]) { const [px, pz] = P(-22 + 0, sd * 9); gs.box(px, y + 9, pz, 1, 18, 1, yaw, '#f2c230'); } const [cx1, cz1] = P(-22, 0); gs.box(cx1, y + 18, cz1, 1.2, 1.2, 28, yaw + Math.PI / 2, '#f2c230'); W.items.land.push({ id: 'harbour', name: 'Porto Container', x: bx, z: bz }); } }
    const m = new THREE.Mesh(gs.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 })); m.castShadow = true; m.receiveShadow = true; W.group.add(m);
  }
  const wallMesh = new THREE.Mesh(bw.build(), bMat); wallMesh.castShadow = true; wallMesh.receiveShadow = true; W.group.add(wallMesh);
  rMat.side = THREE.DoubleSide; const roofMesh = new THREE.Mesh(br.build(), rMat); roofMesh.castShadow = true; W.group.add(roofMesh);
  flushTrees();

  // ---------- landmarks ----------
  prog(0.75, 'Raising landmarks'); await tick();
  const lm = new Geo(), lmGlow = [];
  // lighthouse on the coast, where the highway touches the shore on the east
  {
    const a = 0.25; let r = 1700; for (; r > 300; r -= 3) if (baseH(Math.cos(a) * r, Math.sin(a) * r) >= 5) break;
    const x = Math.cos(a) * (r - 6), z = Math.sin(a) * (r - 6), y = Math.max(H(x, z), 3);
    for (let k = 0; k < 6; k++) lm.cyl(x, y + k * 6.5, z, 5.2 - k * 0.42, 4.8 - k * 0.42, 6.5, 12, k % 2 ? '#f4f4f0' : '#c9252b');
    lm.cyl(x, y + 39, z, 4.2, 4.2, 1, 12, '#2a2a30'); lm.cyl(x, y + 40, z, 2.6, 2.6, 4, 12, '#ffe9a0'); lm.cyl(x, y + 44, z, 4, 0.2, 2.4, 12, '#c9252b');
    addCol(x, z, 5.5, false); W.items.lighthouse = [x, y + 42, z]; W.items.land.push({ id: 'lighthouse', name: 'The Lighthouse', x, z });
  }
  // radio tower on the peak
  {
    let bx = 0, bz = 0, bh = -1; for (let t = 0; t < 4000; t++) { const x = (R() - 0.5) * 700, z = (R() - 0.5) * 700, h = baseH(x, z); if (h > bh) { bh = h; bx = x; bz = z; } }
    const y = bh; for (let k = 0; k < 10; k++) { const s = 6 - k * 0.45; lm.box(bx, y + k * 5 + 2.5, bz, s, 5, s, 0, k % 2 ? '#dcdcdc' : '#c9252b'); } lm.cyl(bx, y + 50, bz, 0.4, 0.1, 14, 6, '#aaaaaa'); lm.box(bx + 6, y + 1.5, bz, 7, 3, 7, 0.3, '#8a8478');
    addCol(bx, bz, 4, false); W.items.tower2 = [bx, y + 62, bz]; W.items.land.push({ id: 'summit', name: 'Monte Dueck summit', x: bx, z: bz }); W.items.summit = [bx, y, bz];
  }
  // windmill
  {
    for (let t = 0; t < 400; t++) { const a = R() * TAU, r = 500 + R() * 600, x = Math.cos(a) * r, z = Math.sin(a) * r, h = H(x, z); if (h < 25 || h > 80 || nearAnyRoad(x, z, 25) || Math.abs(H(x + 8, z) - h) > 3) continue; lm.cyl(x, h - 1, z, 4.3, 2.6, 15, 12, '#efe6d2'); lm.cyl(x, h + 14, z, 3.4, 0.1, 3.4, 12, '#8c4030'); lm.cyl(x, h + 5.5, z, 3.55, 3.55, 0.35, 12, '#8a6a46'); lm.box(x, h + 1.2, z + 4.0, 1.7, 2.5, 0.35, 0, '#4a3322'); lm.box(x, h + 8, z + 3.0, 0.9, 1.3, 0.35, 0, '#3a3a44'); lm.box(x, h + 11, z + 2.8, 0.8, 1.1, 0.35, 0, '#3a3a44'); addCol(x, z, 4.5, false); W.items.windmill = [x, h + 12, z]; W.items.land.push({ id: 'windmill', name: 'Il Mulino', x, z }); break; }
  }
  // villa on a hill, a harbour pier, a stone arch
  {
    for (let t = 0; t < 600; t++) { const a = R() * TAU, r = 700 + R() * 400, x = Math.cos(a) * r, z = Math.sin(a) * r, h = H(x, z); if (h < 30 || h > 70 || nearAnyRoad(x, z, 30) || Math.abs(H(x + 14, z) - h) > 2 || Math.abs(H(x, z + 14) - h) > 2) continue; building(x, z, 26, 14, 3, 0.4); lm.box(x + 17, h + 1, z + 6, 8, 2, 8, 0.4, '#8f8a80'); W.items.land.push({ id: 'villa', name: 'Villa Dueck', x, z }); break; }
    const ha = Math.PI * 0.55; let hr2 = 1700; for (; hr2 > 300; hr2 -= 3) if (baseH(Math.cos(ha) * hr2, Math.sin(ha) * hr2) >= 1) break;
    const px = Math.cos(ha) * hr2, pz = Math.sin(ha) * hr2, yaw = Math.atan2(Math.sin(ha), Math.cos(ha));
    for (let k = 0; k < 14; k++) { lm.box(px + Math.cos(ha) * k * 3, 1.0, pz + Math.sin(ha) * k * 3, 3, 0.4, 5, -yaw + Math.PI / 2, '#8a6a46'); if (k % 3 === 0) lm.cyl(px + Math.cos(ha) * k * 3 + 2, -1, pz + Math.sin(ha) * k * 3 + 2, 0.3, 0.3, 3, 6, '#5a432c'); }
    W.items.land.push({ id: 'pier', name: 'Il Molo', x: px, z: pz });
  }
  const lmMesh = new THREE.Mesh(lm.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 })); lmMesh.castShadow = true; lmMesh.receiveShadow = true; W.group.add(lmMesh);
  // windmill blades
  if (W.items.windmill) { // four proper sails on a hub, spinning about the shaft
    const [wx, wy, wz] = W.items.windmill, g = new THREE.Group(), wood = new THREE.MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.8 }), cloth = new THREE.MeshStandardMaterial({ color: 0xf3ecd8, roughness: 0.9, side: THREE.DoubleSide });
    for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2; const bar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 10.5, 0.3), wood); bar.position.y = 5.5; const sail = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7.4, 0.08), cloth); sail.position.set(1.35, 6.2, 0.08); sail.rotation.y = 0.28; for (const o of [bar, sail]) { o.castShadow = true; arm.add(o); } g.add(arm); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.4, 10).rotateX(Math.PI / 2), wood); hub.castShadow = true; g.add(hub);
    const holder = new THREE.Group(); holder.position.set(wx, wy, wz + 3.3); holder.add(g); W.group.add(holder); W.windmillBlades = g; }

  // the autodromo: start gantry and grandstands
  {
    const ge = new Geo(), p0 = auto.pts[0], p1 = auto.pts[3], tx = p1.x - p0.x, tz = p1.z - p0.z, yaw = Math.atan2(tx, tz), y = auto.ys[0];
    const nx = Math.cos(yaw), nz = -Math.sin(yaw), hw = auto.width / 2 + 3;
    for (const sd of [-1, 1]) ge.box(p0.x + nx * hw * sd, y + 4.5, p0.z + nz * hw * sd, 1.2, 9, 1.2, yaw, '#2a2d34');
    ge.box(p0.x, y + 9.2, p0.z, hw * 2 + 1.2, 1.8, 1.4, yaw, '#c9252b'); ge.box(p0.x, y + 8.2, p0.z, hw * 2 + 1, 0.4, 1.2, yaw, '#f4f4f0');
    for (let k = 0; k < 3; k++) { const gx = auto.pts[12 + k * 9].x, gz = auto.pts[12 + k * 9].z; void gx; void gz; }
    // grandstand along the start straight
    const gp = auto.pts[10], q = auto.pts[11], gyaw = Math.atan2(q.x - gp.x, q.z - gp.z), gnx = Math.cos(gyaw), gnz = -Math.sin(gyaw);
    for (let r = 0; r < 6; r++) ge.box(gp.x + gnx * (-hw - 12 - r * 2.2), y + 1 + r * 1.3, gp.z + gnz * (-hw - 12 - r * 2.2), 2.2, 2 + r * 1.3, 46, gyaw, r % 2 ? '#2f5fa8' : '#c9252b');
    const mm = new THREE.Mesh(ge.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })); mm.castShadow = true; W.group.add(mm); W.startGantry = [p0.x, y, p0.z];
    for (let r = 0; r < 6; r++) for (let sg = 0; sg < 46; sg += 2) { /* colliders only at the ends */ void sg; } addCol(gp.x + gnx * (-hw - 16), gp.z + gnz * (-hw - 16), 6, false);
  }

  // ---------- the sea ----------
  const nTex = (() => {
    const N = 256, hgt = new Float32Array(N * N), nn = makeNoise(31);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N * TAU, v = y / N * TAU; hgt[y * N + x] = nn.fbm(Math.cos(u) * 2.2 + 5, Math.sin(u) * 2.2 + Math.cos(v) * 2.2, 4) + nn.fbm(Math.sin(v) * 2.6, Math.cos(v) * 2.6 + Math.sin(u) * 1.7, 3) * 0.6; }
    const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = hgt[y * N + (x + 1) % N] - hgt[y * N + (x + N - 1) % N], dy = hgt[((y + 1) % N) * N + x] - hgt[((y + N - 1) % N) * N + x], l = Math.hypot(dx * 6, dy * 6, 1), o = (y * N + x) * 4; im.data[o] = (dx * 6 / l * 0.5 + 0.5) * 255; im.data[o + 1] = (dy * 6 / l * 0.5 + 0.5) * 255; im.data[o + 2] = (1 / l * 0.5 + 0.5) * 255; im.data[o + 3] = 255; }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(220, 220); t.anisotropy = 8; return t;
  })();
  const nTex2 = nTex.clone(); nTex2.repeat.set(70, 70); nTex2.needsUpdate = true;
  const seaMat = new THREE.MeshPhysicalMaterial({ color: 0x0b5c78, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.86, normalMap: nTex, normalScale: new THREE.Vector2(0.45, 0.45), envMapIntensity: 1.4, clearcoat: 0.6, clearcoatRoughness: 0.15 });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000), seaMat); sea.rotation.x = -Math.PI / 2; sea.position.y = SEA; sea.receiveShadow = true; W.group.add(sea); W.sea = sea; W.mats.sea = seaMat; W.seaTex = [nTex, nTex2];
  // the deep seabed far out, so the horizon is never empty
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000), new THREE.MeshBasicMaterial({ color: 0x082b40 })); bed.rotation.x = -Math.PI / 2; bed.position.y = -60; W.group.add(bed);

  prog(0.9, 'Placing the events');
  await tick();
  // spawn on the highway near the harbour
  { const i = Math.floor(hwy.m * 0.285), p = hwy.pts[i], q = hwy.pts[i + 3]; W.spawn = { x: p.x, z: p.z, yaw: Math.atan2(q.x - p.x, q.z - p.z) }; }
  W.size = SIZE; W.near = near;
  // never let a prop block a road: drop colliders that sit on the tarmac or its verge
  { const keep = {}; for (const [k, L] of W.colliders) { const out = L.filter(c => { const q = W.near(c[0], c[1]); return !(q.road >= 0 && q.d < q.hw + c[2] + 2.2); }); if (out.length) keep[k] = out; else W.colliders.delete(k); if (out.length) W.colliders.set(k, out); } void keep; }
  W.addCollider = addCol;
  return W;
}
