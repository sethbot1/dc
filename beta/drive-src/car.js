// Car models (lofted bodies with glass, lights and spinning wheels) and the arcade driving physics for Dueck Drive.
import * as THREE from 'three';
import { Geo, clamp, lerp, TAU, angDiff } from './util.js';

// ---------- the garage ----------
// speed = top speed m/s, acc = m/s^2, grip = tyre grip, drift = how eager the tail is, price = [floor, seconds of income]
export const CARS = [
  { id: 'pico', name: 'Pico', kind: 'City hatch', speed: 38, acc: 9, grip: 1.0, gk: 7.5, drift: 0.9, brake: 28, price: [0, 0], L: 3.7, W: 1.74, H: 1.0, cab: 0.56, cabLen: 1.9, hood: 0.7, tail: 0.88, wheel: 0.31, spoiler: 0, color: '#f2c230' },
  { id: 'vento', name: 'Vento', kind: 'Sport coupe', speed: 52, acc: 14, grip: 1.05, gk: 8.5, drift: 1.0, brake: 31, price: [4e3, 240], L: 4.2, W: 1.82, H: 0.98, cab: 0.5, cabLen: 1.75, hood: 0.78, tail: 0.84, wheel: 0.33, spoiler: 1, color: '#d63a3a' },
  { id: 'drago', name: 'Drago', kind: 'Muscle drifter', speed: 60, acc: 19, grip: 0.9, gk: 7, drift: 1.35, brake: 31, price: [2e4, 900], L: 4.7, W: 1.9, H: 1.02, cab: 0.5, cabLen: 1.8, hood: 0.88, tail: 0.72, wheel: 0.35, spoiler: 2, color: '#e8641c' },
  { id: 'fulmine', name: 'Fulmine', kind: 'Super GT', speed: 72, acc: 23, grip: 1.18, gk: 10, drift: 0.95, brake: 36, price: [8e4, 2800], L: 4.5, W: 1.94, H: 0.92, cab: 0.44, cabLen: 1.6, hood: 0.85, tail: 0.8, wheel: 0.35, spoiler: 3, color: '#2f6bff' },
  { id: 'spettro', name: 'Spettro', kind: 'Hypercar', speed: 84, acc: 27, grip: 1.25, gk: 11, drift: 0.85, brake: 40, price: [4e5, 9000], L: 4.6, W: 2.0, H: 0.86, cab: 0.4, cabLen: 1.45, hood: 0.92, tail: 0.74, wheel: 0.36, spoiler: 4, color: '#14e0b8' },
];
export const PAINTS = ['#f2c230', '#d63a3a', '#e8641c', '#2f6bff', '#14e0b8', '#f4f4f4', '#18181c', '#8a3cff', '#ff4fa3', '#3aa84a', '#9aa4b2', '#0b2a6b'];
export const UPS = [{ id: 'eng', name: 'Engine', desc: '+7% power & top speed per level' }, { id: 'tyr', name: 'Tyres', desc: '+8% grip per level' }, { id: 'nit', name: 'Nitro', desc: '+30% tank & stronger boost per level' }];
export const upMult = (lv) => ({ eng: 1 + 0.07 * (lv[0] || 0), tyr: 1 + 0.08 * (lv[1] || 0), nit: 1 + 0.3 * (lv[2] || 0) });
export const topSpeed = (def, lv) => def.speed * upMult(lv || []).eng;

// ---------- lofted body: a stack of squircle cross-sections along the car ----------
function loft(secs, N = 18, expo = 3.2) {
  const P = [], I = [], S = secs.length;
  for (const s of secs) {
    for (let j = 0; j < N; j++) {
      const a = (j / N) * TAU, c = Math.cos(a), sn = Math.sin(a), e = 2 / expo;
      const x = s.w * Math.sign(c) * Math.pow(Math.abs(c), e), y = (s.y0 + s.y1) / 2 + (s.y1 - s.y0) / 2 * Math.sign(sn) * Math.pow(Math.abs(sn), e);
      P.push(x, y, s.z);
    }
  }
  for (let i = 0; i < S - 1; i++) for (let j = 0; j < N; j++) {
    const a = i * N + j, b = i * N + (j + 1) % N, c = (i + 1) * N + (j + 1) % N, d = (i + 1) * N + j;
    I.push(a, b, c, a, c, d);
  }
  // caps
  for (const [si, flip] of [[0, true], [S - 1, false]]) {
    const s = secs[si], ci = P.length / 3; P.push(0, (s.y0 + s.y1) / 2, s.z);
    for (let j = 0; j < N; j++) { const a = si * N + j, b = si * N + (j + 1) % N; if (flip) I.push(ci, a, b); else I.push(ci, b, a); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
  // normals: orientation of the triangles decides the winding; flip if inside-out
  g.computeVertexNormals();
  const pos = g.attributes.position, nor = g.attributes.normal; let dot = 0; for (let i = 0; i < pos.count; i += 7) { const px = pos.getX(i), py = pos.getY(i) - 0.65, pz = 0; dot += px * nor.getX(i) + py * nor.getY(i) + pz * nor.getZ(i); }
  if (dot < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } g.index.needsUpdate = true; g.computeVertexNormals(); }
  return g;
}

const cache = {};
function shared() {
  if (cache.ok) return cache;
  const wheelGeo = (r, w) => { const g = new THREE.CylinderGeometry(r, r, w, 22, 1); g.rotateZ(Math.PI / 2); return g; };
  cache.tireM = new THREE.MeshStandardMaterial({ color: 0x151517, roughness: 0.92, metalness: 0 });
  cache.rimM = new THREE.MeshStandardMaterial({ color: 0x8e97a3, roughness: 0.32, metalness: 0.85, envMapIntensity: 0.9 });
  cache.discM = new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.5, metalness: 0.4 });
  cache.glassM = new THREE.MeshPhysicalMaterial({ color: 0x0a1018, roughness: 0.06, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.8 });
  cache.trimM = new THREE.MeshLambertMaterial({ vertexColors: true });
  cache.headM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.55, 1.3), toneMapped: false });
  cache.arch = new THREE.MeshBasicMaterial({ color: 0x050506 });
  cache.wg = {}; cache.wgs = {};
  cache.spoke = new Geo(); for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; cache.spoke.box(0, 0, 0, 0.05, 0.9, 0.12, 0, '#ffffff'); void a; }
  cache.getWheel = (r, w) => { const k = r + '|' + w; if (!cache.wg[k]) { cache.wg[k] = { tire: wheelGeo(r, w), rim: wheelGeo(r * 0.66, w * 1.02), disc: wheelGeo(r * 0.5, w * 1.04), arch: wheelGeo(r * 1.16, 0.16) }; } return cache.wg[k]; };
  cache.ok = true; return cache;
}

// ---------- build a car model ----------
// opts: { color, ghost, def } -> { group, wheels:[{pivot,spin,front}], tail (material), head (material), body (paint material), setBrake(b), setLights(on) }
export function makeCarModel(def, color, opts = {}) {
  const C = shared(), g = new THREE.Group(), L = def.L, hl = L / 2, W = def.W / 2, H = def.H, wr = def.wheel, ww = 0.27;
  const ghost = !!opts.ghost;
  const paint = ghost ? new THREE.MeshBasicMaterial({ color: 0x66f0ff, transparent: true, opacity: 0.38, depthWrite: false }) : new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.8), metalness: 0.3, roughness: 0.4, clearcoat: 0.4, clearcoatRoughness: 0.12 });
  const glass = ghost ? paint : C.glassM, trim = ghost ? paint : C.trimM;
  // body shell
  const lo = wr * 0.9, top = H * 0.78, nose = hl * def.hood, tl = -hl * def.tail * 1.12 - hl * 0.1;
  const sec = [
    { z: -hl, w: W * 0.66, y0: lo + 0.1, y1: top * 0.92 }, { z: -hl + 0.12, w: W * 0.86, y0: lo, y1: top }, { z: -hl * 0.7, w: W * 0.97, y0: lo - 0.02, y1: top + 0.06 },
    { z: -hl * 0.2, w: W, y0: lo - 0.04, y1: top + 0.03 }, { z: hl * 0.35, w: W * 0.99, y0: lo - 0.04, y1: top - 0.04 }, { z: hl * 0.72, w: W * 0.95, y0: lo - 0.02, y1: top - 0.16 }, { z: hl * 0.92, w: W * 0.86, y0: lo + 0.03, y1: top - 0.28 }, { z: hl, w: W * 0.7, y0: lo + 0.12, y1: top - 0.4 },
  ]; void nose; void tl;
  const body = new THREE.Mesh(loft(sec), paint); body.castShadow = !ghost; g.add(body);
  // greenhouse
  const cz = def.cab * hl * 0.15 - 0.1, cl = def.cabLen / 2, ch = H * 0.36, base = top + 0.0;
  const gsec = [
    { z: cz + cl + 0.55, w: W * 0.8, y0: base - 0.14, y1: base + 0.0 }, { z: cz + cl, w: W * 0.8, y0: base - 0.1, y1: base + ch * 0.55 }, { z: cz + cl * 0.35, w: W * 0.74, y0: base - 0.06, y1: base + ch },
    { z: cz - cl * 0.5, w: W * 0.72, y0: base - 0.06, y1: base + ch }, { z: cz - cl - 0.05, w: W * 0.76, y0: base - 0.08, y1: base + ch * 0.6 }, { z: cz - cl - 0.5, w: W * 0.74, y0: base - 0.12, y1: base + ch * 0.05 },
  ];
  const cab = new THREE.Mesh(loft(gsec, 16, 3.6), glass); cab.castShadow = !ghost; g.add(cab);
  // roof panel in body colour
  const roof = new Geo(); roof.box(0, base + ch * 0.97, cz - cl * 0.08, W * 1.12, 0.045, cl * 1.35, 0, '#ffffff');
  // trims and details (dark plastics, bumpers, exhausts, splitter, diffuser)
  const tr = new Geo(), dk = '#101114', gr = '#3a3d44';
  tr.box(0, lo - 0.09, 0, W * 1.7, 0.1, L * 0.96, 0, dk); // underbody
  tr.box(0, lo + 0.02, hl - 0.04, W * 1.62, 0.16, 0.2, 0, dk); // front splitter lip
  tr.box(0, lo + 0.02, -hl + 0.04, W * 1.6, 0.18, 0.22, 0, dk); // rear diffuser
  tr.box(0, top - 0.3 + 0.04, hl - 0.03, W * 0.9, 0.12, 0.06, 0, gr); // grille
  tr.box(0, top - 0.15, -hl + 0.02, W * 0.9, 0.05, 0.05, 0, gr);
  for (const s of [-1, 1]) { tr.box(s * W * 0.36, lo + 0.1, -hl - 0.02, 0.12, 0.12, 0.2, 0, '#9aa0aa'); tr.box(s * (W * 0.99), lo + 0.17, 0, 0.04, 0.05, L * 0.55, 0, dk); } // exhausts, side skirts
  // wing mirrors
  for (const s of [-1, 1]) tr.box(s * (W * 0.98), base + ch * 0.1, cz + cl * 0.75, 0.14, 0.1, 0.18, 0, '#ffffff');
  if (def.spoiler >= 1) { const sh = def.spoiler === 1 ? 0.12 : def.spoiler === 2 ? 0.34 : def.spoiler === 3 ? 0.4 : 0.46, sw = W * (def.spoiler === 1 ? 0.8 : 1.5); for (const s of [-1, 1]) tr.box(s * W * 0.62, top + sh * 0.4 - 0.04, -hl + 0.28, 0.07, sh * 0.9, 0.2, 0, dk); tr.box(0, top + sh, -hl + 0.28, sw, 0.05, 0.38, 0, '#ffffff'); }
  const trimMesh = new THREE.Mesh(tr.build(), trim); g.add(trimMesh);
  // paint-coloured bits (roof panel) use the shell paint
  const roofMesh = new THREE.Mesh(roof.build(), paint); roofMesh.geometry.deleteAttribute('color'); g.add(roofMesh);
  // lights
  const lg = new Geo();
  for (const s of [-1, 1]) { lg.box(s * W * 0.68, top - 0.18, hl - 0.02, W * 0.4, 0.09, 0.08, s * 0.12, '#ffffff'); }
  const headMesh = new THREE.Mesh(lg.build(), ghost ? paint : C.headM); g.add(headMesh);
  const tail = ghost ? paint : new THREE.MeshBasicMaterial({ color: new THREE.Color(0.55, 0.02, 0.02), toneMapped: false });
  const tg = new Geo(); tg.box(0, top - 0.08, -hl + 0.005, W * 1.55, 0.07, 0.05, 0, '#ffffff'); for (const s of [-1, 1]) tg.box(s * W * 0.72, top - 0.2, -hl + 0.04, W * 0.34, 0.1, 0.05, 0, '#ffffff');
  const tailMesh = new THREE.Mesh(tg.build(), tail); g.add(tailMesh);
  // wheels
  const wheels = [], wg = C.getWheel(wr, ww), wb = L * 0.34, track = W * 0.93;
  for (const fx of [1, -1]) for (const fz of [1, -1]) {
    const pivot = new THREE.Group(), spin = new THREE.Group(); pivot.position.set(fx * track, wr, fz * wb * (fz > 0 ? 1.04 : 1)); pivot.add(spin);
    const tire = new THREE.Mesh(wg.tire, ghost ? paint : C.tireM), rim = new THREE.Mesh(wg.rim, ghost ? paint : C.rimM); tire.castShadow = !ghost; spin.add(tire, rim);
    if (!ghost) {
      const disc = new THREE.Mesh(wg.disc, C.discM); spin.add(disc);
      for (let k = 0; k < 5; k++) { const sp = new THREE.Mesh(new THREE.BoxGeometry(w3(ww), wr * 1.15, 0.05), C.rimM); sp.position.x = fx * ww * 0.5; sp.rotation.x = (k / 5) * Math.PI; spin.add(sp); }
      const arch = new THREE.Mesh(wg.arch, C.arch); arch.position.set(fx * (track - 0.13), wr + 0.04, fz * wb * (fz > 0 ? 1.04 : 1)); arch.scale.set(1, 1, 1); g.add(arch);
    }
    g.add(pivot); wheels.push({ pivot, spin, front: fz > 0, x: fx * track, z: fz * wb * (fz > 0 ? 1.04 : 1), r: wr });
  }
  const api = {
    group: g, wheels, wr, body: paint, tail, def,
    setBrake(b) { if (!ghost) tail.color.setRGB(0.55 + b * 2.4, 0.02 + b * 0.05, 0.02 + b * 0.05); },
    setLights(on) { headMesh.visible = true; if (!ghost) C.headM.color.setScalar(on ? 2.4 : 0.9); },
    setColor(c) { if (!ghost) paint.color.set(c).multiplyScalar(0.8); },
    dispose() { /* geometries are cached/shared; the loft ones are small */ },
  };
  return api;
}
function w3(w) { return w * 0.7; }

// ---------- the driving model ----------
const SURF = { asphalt: [1, 0.0], dirt: [0.74, 0.55], grass: [0.52, 1.5], sand: [0.44, 2.4], snow: [0.4, 1] };
const GRAV = 26;

export class Vehicle {
  constructor(def, model, lv) {
    this.def = def; this.model = model; this.lv = lv || [0, 0, 0];
    this.x = 0; this.y = 0; this.z = 0; this.yaw = 0; this.vx = 0; this.vz = 0; this.vy = 0; this.yr = 0; this.steer = 0;
    this.nitro = 1; this.boost = false; this.grounded = true; this.pitch = 0; this.roll = 0; this.surf = 'asphalt'; this.onRoad = true; this.slip = 0; this.impact = 0; this.landed = 0; this.water = false; this.airT = 0; this.rpm = 0.2; this.gear = 1; this.brakeOn = 0;
    this.wspin = 0; this.drifting = false; this.drift = false; this.slipA = 0; this.dT = 0; this.driftAng = 0; this.accel = 0; this.latG = 0; this.hp = 0;
    this.spf = 0; this.wh = [0, 0, 0, 0]; this.lastSafe = { x: 0, z: 0, yaw: 0, y: 0 }; this.safeT = 0; this.rq = { n: 0 };
  }
  get speed() { return Math.hypot(this.vx, this.vz); }
  get fwd() { return this.vx * Math.sin(this.yaw) + this.vz * Math.cos(this.yaw); }
  setUpgrades(lv) { this.lv = lv || [0, 0, 0]; }
  reset(W, x, z, yaw, keepSpeed) {
    this.x = x; this.z = z; this.y = W.H(x, z); this.yaw = yaw; if (!keepSpeed) { this.vx = this.vz = this.vy = 0; } this.yr = 0; this.steer = 0; this.grounded = true; this.water = false; this.pitch = this.roll = 0; this.airT = 0;
    this.lastSafe = { x, z, yaw, y: this.y }; this.safeT = 0; this.sync();
  }
  // press-and-hold respawn: back on the last good bit of road, facing along it
  respawn(W) { const s = this.lastSafe; this.reset(W, s.x, s.z, s.yaw); }
  step(dt, inp, W, env) {
    const n = dt > 1 / 55 ? Math.ceil(dt * 55) : 1, h = dt / n;
    for (let i = 0; i < n; i++) this.sub(h, inp, W, env);
    this.sync(dt);
  }
  sub(dt, inp, W, env) {
    const d = this.def, um = upMult(this.lv), vmax0 = d.speed * um.eng, pow0 = d.acc * (0.85 + 0.15 * um.eng) * (um.eng ** 0.8);
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    let vF = this.vx * sy + this.vz * cy, vS = this.vx * cy - this.vz * sy;
    const sp = Math.hypot(vF, vS);
    // ----- what are we on?
    const q = W.near(this.x, this.z), onRoad = q.road >= 0 && q.d < q.hw + 1.3; this.onRoad = onRoad;
    let surf = 'grass';
    if (onRoad) surf = W.roads[q.road].surface; else if (this.y < 2.3 && this.grounded) surf = 'sand';
    this.surf = surf; const sg = SURF[surf] || SURF.grass;
    let grip = sg[0] * d.grip * um.tyr; if ((surf === 'asphalt' || surf === 'dirt') && env.rain) grip *= 1 - 0.3 * env.rain;
    if (!this.grounded) grip = 0.04;
    // ----- the La Famiglia driving model: simple, grippy and fun, with a proper arcade drift
    const hand = !!inp.hand, thr = inp.thr || 0, brk = inp.brk || 0, net = thr - brk, gk0 = d.gk * um.tyr * sg[0] * (!this.grounded ? 0.05 : 1) * ((surf === 'asphalt' || surf === 'dirt') && env.rain ? 1 - 0.28 * env.rain : 1);
    const top = vmax0 * (this.boost ? 1.18 : 1) * (surf === 'grass' ? 0.9 : surf === 'sand' ? 0.8 : 1); this.boost = false;
    let sy3 = Math.sin(this.yaw), cy3 = Math.cos(this.yaw);
    const hlf = d.L * 0.36, tk = d.W * 0.45;
    let hF = W.H(this.x + sy3 * hlf, this.z + cy3 * hlf), hR = W.H(this.x - sy3 * hlf, this.z - cy3 * hlf);
    let hLt = W.H(this.x + cy3 * tk, this.z - sy3 * tk), hRt = W.H(this.x - cy3 * tk, this.z + sy3 * tk);
    const sl = (hF - hR) / (2 * hlf), sw = (hLt - hRt) / (2 * tk);
    const spd0 = Math.hypot(vF, vS);
    // nitro
    let nit = 0;
    if (inp.nitro && this.nitro > 0.01 && net > 0.1 && this.grounded && !env.noNitro) { this.boost = true; nit = 1; this.nitro = Math.max(0, this.nitro - dt * 0.22 / um.nit); } else this.nitro = Math.min(1, this.nitro + dt * 0.025);
    // start a drift: handbrake into a turn, or a flat-out turn at speed
    if (!this.drift && this.grounded && vF > 9 && Math.abs(inp.steer) > 0.2 && (surf === 'asphalt' || surf === 'dirt') && (hand || (thr > 0 && Math.abs(inp.steer) > 0.9 && spd0 > top * 0.6))) {
      this.drift = true; this.dT = 0; const vh = Math.atan2(this.vx, this.vz); this.slipA = angDiff(vh, this.yaw) - inp.steer * 0.18;
    }
    const traction = clamp(gk0 / d.gk * 1.1 + 0.1, 0.3, 1);
    if (this.drift) {
      let sp = spd0, vh = Math.atan2(this.vx, this.vz); this.dT += dt;
      this.steer += (inp.steer - this.steer) * Math.min(1, dt * 6); const turn = -this.steer * 1.25 * clamp(sp / 10, 0, 1); vh += turn * dt;
      const tg = -this.steer * 0.7; this.slipA += (tg - this.slipA) * Math.min(1, dt * (Math.abs(tg) > Math.abs(this.slipA) ? 3.2 : 4.5));
      this.yaw = vh + this.slipA; this.yr = turn;
      if (net > 0) sp += (d.acc * 0.6 + nit * 8) * net * Math.max(0, 1 - sp / top) * dt; else if (net < 0) sp -= 14 * -net * dt;
      sp -= (1 + Math.abs(this.slipA) * 2) * dt; if (hand) sp -= 2.5 * dt; sp = Math.max(0, sp);
      this.vx = Math.sin(vh) * sp; this.vz = Math.cos(vh) * sp;
      if (sp < 6 || !this.grounded || (!hand && Math.abs(inp.steer) < 0.15 && Math.abs(this.slipA) < 0.12 && this.dT > 0.3)) this.drift = false;
      sy3 = Math.sin(this.yaw); cy3 = Math.cos(this.yaw); vF = this.vx * sy3 + this.vz * cy3; vS = this.vx * cy3 - this.vz * sy3;
      this.driftAng = Math.abs(this.slipA);
    } else {
      if (net > 0) { if (vF < -0.5) vF += 22 * net * dt; else vF += (d.acc * (this.boost ? 1.5 : 1)) * traction * net * dt * Math.max(0, 1 - vF / top) * (1.3 - 0.3 * clamp(vF / top, 0, 1)) + nit * 10 * dt * clamp(1 - vF / top, 0, 1); }
      else if (net < 0) { if (vF > 0.5) vF += d.brake * 0.8 * net * dt * clamp(traction + 0.3, 0.5, 1); else vF = Math.max(-10, vF + 6 * net * dt); }
      else vF *= Math.max(0, 1 - 0.5 * dt);
      if (hand) vF *= Math.max(0, 1 - 1.4 * dt);
      vF -= vF * (0.04 + sg[1] * 0.12) * dt;
      vF -= Math.sign(vF) * Math.min(Math.abs(vF), (this.grounded ? sl * GRAV * 0.5 : 0) * dt * Math.sign(vF || 1)) * 0; if (this.grounded) vF -= sl * GRAV * 0.45 * dt;
      this.steer += (inp.steer - this.steer) * Math.min(1, dt * (Math.abs(inp.steer) > Math.abs(this.steer) ? 5 : 9));
      const sp = Math.abs(vF), yr = -this.steer * clamp(vF / 6, -1, 1) * 2.1 * (1 - 0.5 * clamp(sp / top, 0, 1)) * (hand ? 1.35 : 1);
      if (this.grounded) { this.yr = yr; this.yaw += yr * dt; } else this.yaw += this.yr * dt * 0.6;
      sy3 = Math.sin(this.yaw); cy3 = Math.cos(this.yaw);
      if (this.grounded) vS *= Math.exp(-(hand ? 1.1 : d.gk * um.tyr * sg[0] * (env.rain && surf !== 'grass' ? 1 - 0.28 * env.rain : 1)) * dt);
      this.vx = vF * sy3 + vS * cy3; this.vz = vF * cy3 - vS * sy3;
    }
    // very steep ground: slide back down instead of climbing walls
    const gx = sy3 * sl + cy3 * sw, gz = cy3 * sl - sy3 * sw, gm = Math.hypot(gx, gz);
    if (gm > 0.85 && this.grounded) { const k = (gm - 0.85) * 40 * dt / gm; this.vx -= gx * k; this.vz -= gz * k; }
    this.accel = net > 0 ? d.acc * net * Math.max(0, 1 - vF / top) : net < 0 ? -20 : 0; this.slip = vS; this.latG = vS;
    // ----- move
    this.x += this.vx * dt; this.z += this.vz * dt;
    // trees, houses, lamps
    const col = this.rq; this.impact = 0;
    for (let it = 0; it < 2; it++) if (W.collide(this.x, this.z, d.W * 0.5 + 0.05, col)) {
      this.x += col.x * col.pen; this.z += col.z * col.pen;
      const vn = this.vx * col.x + this.vz * col.z;
      if (vn < 0) { const e = col.tree ? 0.12 : 0.28; this.vx -= (1 + e) * vn * col.x; this.vz -= (1 + e) * vn * col.z; this.vx *= 0.93; this.vz *= 0.93; this.impact = Math.max(this.impact, -vn); this.yr += (Math.random() - 0.5) * Math.min(2, -vn * 0.08); }
    }
    // ----- height
    const g = W.H(this.x, this.z);
    this.vy -= GRAV * dt; this.y += this.vy * dt;
    if (this.y <= g) {
      if (!this.grounded && this.vy < -6) { this.landed = -this.vy; this.vx *= 0.985; this.vz *= 0.985; }
      // carry the slope's speed, so a ramp launches you
      this.y = g; this.vy = Math.max(-1, (g - this.gPrev) / dt || 0); if (!isFinite(this.vy)) this.vy = 0; this.vy = clamp(this.vy, -18, 30); this.grounded = true; this.airT = 0;
    } else if (this.y > g + 0.22) { if (this.grounded) { this.grounded = false; this.airT = 0; } this.airT += dt; }
    else this.grounded = true;
    this.gPrev = g;
    this.wh[0] = hF; this.wh[1] = hR; this.wh[2] = hLt; this.wh[3] = hRt; this.sl = sl; this.sw = sw;
    // water: below sea level the car is lost
    if (g < -0.35 && this.y < 0.2) this.water = true;
    // remember the last good road for respawns
    if (onRoad && this.grounded && !this.water) { this.safeT += dt; if (this.safeT > 0.8) { this.safeT = 0; const ry = Math.atan2(q.tx, q.tz); this.lastSafe = { x: this.x, z: this.z, yaw: Math.cos(this.yaw - ry) < 0 ? ry + Math.PI : ry, y: g }; } }
    // drift state
    this.drifting = this.grounded && (this.drift || (this.speed > 12 && Math.abs(this.slip) > 3.4)) && (surf === 'asphalt' || surf === 'dirt');
    this.rpm = clamp(Math.abs(vF) / vmax0, 0, 1.1);
  }
  // put the model where the physics says it is
  sync(dt = 0.016) {
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), d = this.def, k = Math.min(1, dt * 11);
    const tp = this.grounded ? -Math.atan(this.sl || 0) : -Math.atan2(this.vy, Math.max(8, this.speed)) * 0.7;
    const tr = this.grounded ? Math.atan(this.sw || 0) * -1 : 0;
    const lean = clamp(-this.yr * this.fwd * 0.0075, -0.09, 0.09), dive = clamp(-this.accel * 0.0035, -0.07, 0.07);
    this.pitch += (tp + dive - this.pitch) * k; this.roll += (tr + lean - this.roll) * k;
    const m = this.model.group; m.position.set(this.x, this.y, this.z); m.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
    const sp = this.fwd, rot = sp / this.model.wr; this.wspin = (this.wspin + rot * dt) % TAU;
    for (const w of this.model.wheels) { w.spin.rotation.x = this.wspin; if (w.front) w.pivot.rotation.y = -this.steer * 0.42 * (1 - Math.min(0.6, this.speed / 130)); }
    this.model.setBrake(this.brakeOn);
    void sy; void cy; void d;
  }
  // world position of a wheel or other body point
  pt(lx, ly, lz, out) { const c = Math.cos(this.yaw), s = Math.sin(this.yaw); out.x = this.x + lx * c + lz * s; out.z = this.z - lx * s + lz * c; out.y = this.y + ly; return out; }
}
