// Car models (lofted bodies with glass, lights and spinning wheels) and the arcade driving physics for Dueck Drive.
import * as THREE from 'three';
import { Geo, clamp, lerp, TAU, angDiff, canvasTex } from './util.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------- the garage ----------
// speed = top speed m/s, acc = m/s^2, grip = tire grip, drift = how eager the tail is, price = [floor, seconds of income]
export const CARS = [
  { id: 'pico', name: 'Pico', kind: 'City hatch', speed: 38, acc: 9, grip: 1.0, gk: 7.5, drift: 0.9, brake: 28, price: [0, 0], L: 3.7, W: 1.74, H: 1.0, cab: 0.56, cabLen: 1.9, hood: 0.7, tail: 0.88, wheel: 0.31, spoiler: 0, color: '#f2c230' },
  { id: 'vento', name: 'Vento', kind: 'Sport coupe', speed: 52, acc: 14, grip: 1.05, gk: 8.5, drift: 1.0, brake: 31, price: [4e3, 240], L: 4.2, W: 1.82, H: 0.98, cab: 0.5, cabLen: 1.75, hood: 0.78, tail: 0.84, wheel: 0.33, spoiler: 1, color: '#d63a3a' },
  { id: 'drago', name: 'Drago', kind: 'Muscle drifter', speed: 60, acc: 19, grip: 0.9, gk: 7, drift: 1.35, brake: 31, price: [2e4, 900], L: 4.7, W: 1.9, H: 1.02, cab: 0.5, cabLen: 1.8, hood: 0.88, tail: 0.72, wheel: 0.35, spoiler: 2, color: '#e8641c' },
  { id: 'fulmine', name: 'Fulmine', kind: 'Super GT', speed: 72, acc: 23, grip: 1.18, gk: 10, drift: 0.95, brake: 36, price: [8e4, 2800], L: 4.5, W: 1.94, H: 0.92, cab: 0.44, cabLen: 1.6, hood: 0.85, tail: 0.8, wheel: 0.35, spoiler: 3, color: '#2f6bff' },
  { id: 'spettro', name: 'Spettro', kind: 'Hypercar', speed: 84, acc: 27, grip: 1.25, gk: 11, drift: 0.85, brake: 40, price: [4e5, 9000], L: 4.6, W: 2.0, H: 0.86, cab: 0.4, cabLen: 1.45, hood: 0.92, tail: 0.74, wheel: 0.36, spoiler: 4, color: '#14e0b8' },
];
export const PAINTS = ['#f2c230', '#d63a3a', '#e8641c', '#2f6bff', '#14e0b8', '#f4f4f4', '#18181c', '#8a3cff', '#ff4fa3', '#3aa84a', '#9aa4b2', '#0b2a6b'];
export const UPS = [{ id: 'eng', name: 'Engine', desc: '+7% power & top speed per level' }, { id: 'tyr', name: 'Tires', desc: '+8% grip per level' }, { id: 'nit', name: 'Nitro', desc: '+30% tank & stronger boost per level' }];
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
  cache.wg = {};
  const lathe = (prof, side, seg = 30) => { const pts = prof.map(([r, ax]) => new THREE.Vector2(r, ax * side)); if (side < 0) pts.reverse(); const g = new THREE.LatheGeometry(pts, seg); g.rotateZ(-Math.PI / 2); return g; };
  cache.getWheel = (R, w, side, sport) => {
    const k = R + '|' + w + '|' + side + '|' + sport; if (cache.wg[k]) return cache.wg[k];
    const rimR = R * 0.64, h = w / 2;
    const tire = lathe([[rimR * 0.98, -h * 0.92], [R * 0.8, -h * 1.02], [R * 0.93, -h * 0.95], [R * 0.985, -h * 0.62], [R, -h * 0.25], [R, h * 0.25], [R * 0.985, h * 0.62], [R * 0.93, h * 0.95], [R * 0.8, h * 1.02], [rimR * 0.98, h * 0.92]], side);
    const barrel = lathe([[rimR * 1.02, -h * 0.7], [rimR * 1.03, h * 0.95], [rimR * 0.98, h * 1.0], [rimR * 0.9, h * 0.92], [rimR * 0.86, h * 0.4], [rimR * 0.3, h * 0.55], [rimR * 0.16, h * 0.75], [0.001, h * 0.78]], side, 28);
    const parts = [barrel], n = sport ? 5 : 6;
    for (let i = 0; i < n; i++) {
      const sp = new THREE.BoxGeometry(h * 0.34, rimR * 0.82, rimR * (sport ? 0.2 : 0.14)); sp.translate(side * h * 0.72, rimR * 0.5, 0); sp.rotateX((i / n) * TAU); parts.push(sp);
    }
    const hub = new THREE.CylinderGeometry(rimR * 0.2, rimR * 0.2, h * 0.3, 14); hub.rotateZ(Math.PI / 2); hub.translate(side * h * 0.9, 0, 0); parts.push(hub);
    const rim = mergeGeometries(parts.map(g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }));
    const disc = new THREE.CylinderGeometry(rimR * 0.82, rimR * 0.82, 0.035, 26); disc.rotateZ(Math.PI / 2); disc.translate(-side * h * 0.1, 0, 0);
    cache.wg[k] = { tire, rim, disc }; return cache.wg[k];
  };
  cache.rubber = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.9, metalness: 0 });
  cache.alloy = new THREE.MeshStandardMaterial({ color: 0xb9c0ca, roughness: 0.22, metalness: 0.95, side: THREE.DoubleSide });
  cache.caliper = new THREE.MeshStandardMaterial({ color: 0xd8201c, roughness: 0.5, metalness: 0.2 });
  cache.discM = new THREE.MeshStandardMaterial({ color: 0x55585e, roughness: 0.45, metalness: 0.8 });
  cache.archIn = new THREE.MeshBasicMaterial({ color: 0x050506, side: THREE.BackSide });
  cache.glow = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { repeat: false });
  cache.beam = canvasTex(64, 128, (g, w, h) => { const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(255,245,215,0.9)'); gr.addColorStop(0.4, 'rgba(255,240,200,0.25)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const m = g.createLinearGradient(0, 0, w, 0); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.5, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = m; g.fillRect(0, 0, w, h); }, { repeat: false });
  cache.ok = true; return cache;
}

// ---------- build a car model ----------
// opts: { color, ghost, def } -> { group, wheels:[{pivot,spin,front}], tail (material), head (material), body (paint material), setBrake(b), setLights(on) }
export function makeCarModel(def, color, opts = {}) {
  const C = shared(), g = new THREE.Group(), L = def.L, hl = L / 2, W = def.W / 2, H = def.H, wr = def.wheel, ww = 0.27;
  const ghost = !!opts.ghost;
  const paint = ghost ? new THREE.MeshBasicMaterial({ color: 0x66f0ff, transparent: true, opacity: 0.38, depthWrite: false }) : new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color).multiplyScalar(0.92), metalness: 0.35, roughness: 0.5, clearcoat: 0.0 });
  
  // ---- La Famiglia style: chunky flat-shaded boxes — body, dark-glass greenhouse, roof slab, LED lights
  const lo = wr * 0.86, ys = H * 0.56, sup = def.spoiler >= 3;
  const pr = (geo, c, col) => { // c: 8 corners [bottom -x-z, +x-z, +x+z, -x+z, top ...]
    const q = (a, b, cc, d) => { const A = c[a], B = c[b], Cc = c[cc], D = c[d]; const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const mx = (A[0] + Cc[0]) / 2, my = (A[1] + Cc[1]) / 2, mz = (A[2] + Cc[2]) / 2; const cx0 = c.reduce((s, p) => s + p[0], 0) / 8, cy0 = c.reduce((s, p) => s + p[1], 0) / 8, cz0 = c.reduce((s, p) => s + p[2], 0) / 8; if ((mx - cx0) * nx + (my - cy0) * ny + (mz - cz0) * nz < 0) { nx = -nx; ny = -ny; nz = -nz; [b, d] = [d, b]; } const ids = [a, b, cc, d].map(i => geo.vert(c[i][0], c[i][1], c[i][2], nx, ny, nz, col)); geo.quad(ids[0], ids[1], ids[2], ids[3]); };
    q(0, 1, 2, 3); q(4, 5, 6, 7); q(0, 1, 5, 4); q(1, 2, 6, 5); q(2, 3, 7, 6); q(3, 0, 4, 7);
  };
  const pw = (z0b, z1b, wb, z0t, z1t, wt, y0, y1, nz = 0) => [[-wb, y0, z0b], [wb, y0, z0b], [wb, y0, z1b], [-wb, y0, z1b], [-wt, y1, z0t], [wt, y1, z0t], [wt, y1, z1t], [-wt, y1, z1t]];
  const bg = new Geo(), wh = '#ffffff';
  // lower body: long low shell, hood and tail sloping down a little
  pr(bg, pw(-hl, hl, W * 0.98, -hl, hl - 0.07, W * 0.94, lo, ys), wh);
  // nose cap and tail cap (lower hood line)
  pr(bg, pw(hl * 0.35, hl, W * 0.97, hl * 0.35, hl - 0.05, W * 0.9, ys - 0.02, ys + 0.05 - (sup ? 0.12 : 0.03)), wh);
  const cz = -hl * 0.08 - (sup ? 0.1 : 0), cl = def.cabLen / 2, cy1 = H, cb = ys + 0.04;
  const glassG = new Geo(), gd = '#0d1118';
  pr(glassG, pw(cz - cl - 0.18, cz + cl + 0.42, W * 0.9, cz - cl + 0.12, cz + cl - 0.28 - (sup ? 0.25 : 0), W * 0.74, cb, cy1), gd);
  const rf = new Geo(); // roof slab and pillars in body colour
  rf.box(0, cy1 + 0.025, cz - 0.05 - (sup ? 0.05 : 0), W * 1.42, 0.06, (cz + cl - 0.28 - (sup ? 0.25 : 0)) - (cz - cl + 0.12) + 0.28, 0, wh);
  const body = new THREE.Mesh(bg.build(), paint); body.geometry.deleteAttribute('color'); body.castShadow = !ghost; g.add(body);
  const cab = new THREE.Mesh(glassG.build(), ghost ? paint : C.glassM); cab.geometry.deleteAttribute('color'); cab.castShadow = !ghost; g.add(cab);
  const roofMesh = new THREE.Mesh(rf.build(), paint); roofMesh.geometry.deleteAttribute('color'); roofMesh.castShadow = !ghost; g.add(roofMesh);
  // trims: bumpers, skirts, grille, splitter, wing, exhausts, mirrors
  const trim = ghost ? paint : C.trimM, tr = new Geo(), dk = '#0e0f12', gr = '#2a2d33', sv = '#b8bec8';
  const top = ys;
  tr.box(0, lo + 0.05, hl - 0.06, W * 1.96, 0.13, 0.16, 0, dk); tr.box(0, lo + 0.08, -hl + 0.06, W * 1.96, 0.16, 0.16, 0, dk); // bumpers
  tr.box(0, lo - 0.02, hl + 0.02, W * 1.9, 0.05, 0.3, 0, gr); // splitter
  tr.box(0, lo + 0.04, 0, W * 2.0, 0.1, L * 0.78, 0, dk); // skirts / underbody
  tr.box(0, ys - 0.17, hl + 0.005, W * 0.8, 0.16, 0.04, 0, gr); for (let i = 0; i < 3; i++) tr.box(0, ys - 0.2 + i * 0.05, hl + 0.025, W * 0.7, 0.012, 0.01, 0, sv); // grille
  for (const s of [-1, 1]) { tr.box(s * W * 0.7, lo + 0.05, -hl - 0.05, 0.12, 0.12, 0.2, 0, sv); tr.box(s * (W * 0.88 + 0.06), cb + 0.02, cz + cl * 0.82, 0.13, 0.1, 0.17, 0, dk); }
  if (def.spoiler >= 1) { const sh = def.spoiler === 1 ? 0.12 : 0.34 + 0.04 * def.spoiler, swd = W * (def.spoiler === 1 ? 1.5 : 1.9); for (const s of [-1, 1]) tr.box(s * W * 0.62, ys + sh * 0.45, -hl + 0.3, 0.07, sh, 0.18, 0, dk); tr.box(0, ys + sh * 0.9, -hl + 0.3, swd, 0.05, 0.3, 0, dk); }
  const trimMesh = new THREE.Mesh(tr.build(), trim); g.add(trimMesh);
  const hg = new Geo();
  for (const s of [-1, 1]) { hg.box(s * W * 0.66, ys - 0.07, hl + 0.012, W * 0.5, 0.075, 0.05, 0, wh); hg.box(s * W * 0.66, ys - 0.17, hl + 0.01, W * 0.34, 0.03, 0.05, 0, wh); }
  if (sup) hg.box(0, ys - 0.07, hl + 0.015, W * 0.5, 0.025, 0.04, 0, wh);
  const headMesh = new THREE.Mesh(hg.build(), ghost ? paint : C.headM); g.add(headMesh);
  const tail = ghost ? paint : new THREE.MeshBasicMaterial({ color: new THREE.Color(0.7, 0.02, 0.02), toneMapped: false });
  const tg = new Geo(); tg.box(0, ys - 0.05, -hl - 0.012, W * 1.7, 0.06, 0.04, 0, wh); for (const s of [-1, 1]) tg.box(s * W * 0.72, ys - 0.12, -hl - 0.012, W * 0.46, 0.1, 0.04, 0, wh);
  const tailMesh = new THREE.Mesh(tg.build(), tail); g.add(tailMesh);
  const pg = new Geo(); pg.box(0, lo + 0.26, -hl - 0.02, 0.4, 0.1, 0.02, 0, '#e8e8e8'); g.add(new THREE.Mesh(pg.build(), trim));
  const night = [];
  if (!ghost) {
    const mk = (map, col, w, h, x, y, z, rotX) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide, fog: false })); m.position.set(x, y, z); m.rotation.set(rotX, 0, 0); m.renderOrder = 3; g.add(m); return m; };
    const col = new THREE.Color(color).multiplyScalar(1.6);
    night.push([mk(C.glow, col, W * 2.9, L * 1.25, 0, 0.07, 0, -Math.PI / 2), 0.75]);
    for (const s of [-1, 1]) {
      night.push([mk(C.beam, new THREE.Color(1, 0.96, 0.82), 2.6, 15, s * W * 0.58, 0.55, hl + 7.2, -Math.PI / 2), 0.5]);
      night.push([mk(C.glow, new THREE.Color(1, 0.95, 0.8), 1.2, 1.2, s * W * 0.62, top - 0.36, hl + 0.2, 0), 0.8]);
      night.push([mk(C.glow, new THREE.Color(1, 0.08, 0.05), 1.4, 0.9, s * W * 0.7, top - 0.15, -hl - 0.15, 0), 0.9, 1]);
    }
  }
  // wheels, each tucked into a proper arch
  const wheels = [], wb = L * 0.34, track = W * 0.99 - ww * 0.5 + 0.09;
  for (const fx of [1, -1]) for (const fz of [1, -1]) {
    const wz = fz * wb * (fz > 0 ? 1.04 : 1), pivot = new THREE.Group(), spin = new THREE.Group(); pivot.position.set(fx * track, wr, wz); pivot.add(spin);
    const wg = C.getWheel(wr, ww, fx, def.spoiler >= 2);
    const tire = new THREE.Mesh(wg.tire, ghost ? paint : C.rubber), rim = new THREE.Mesh(wg.rim, ghost ? paint : C.alloy); tire.castShadow = !ghost; spin.add(tire, rim);
    if (!ghost) {
      spin.add(new THREE.Mesh(wg.disc, C.discM));
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.07, wr * 0.55, wr * 0.5), C.caliper); cal.position.set(-fx * ww * 0.1, 0, wr * 0.42); pivot.add(cal);
      const well = new THREE.Mesh(new THREE.CircleGeometry(wr * 1.2, 28), C.arch); well.rotation.y = fx * Math.PI / 2; well.position.set(fx * (W * 0.99 + 0.012), wr, wz); g.add(well);
    }
    g.add(pivot); wheels.push({ pivot, spin, front: fz > 0, x: fx * track, z: wz, r: wr });
  }
  const api = {
    group: g, wheels, wr, body: paint, tail, def,
    setBrake(b) { if (!ghost) tail.color.setRGB(0.55 + b * 2.4, 0.02 + b * 0.05, 0.02 + b * 0.05); },
    setLights(on) { if (!ghost) C.headM.color.setScalar(on ? 2.6 : 0.9); },
    setNight(n, brake) { for (const [m, o, b] of night) m.material.opacity = n * o * (b ? (0.5 + brake) : 1); },
    setColor(c) { if (!ghost) paint.color.set(c).multiplyScalar(0.92); },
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
    this.nitro = 1; this.boost = false; this.grounded = true; this.pitch = 0; this.rampT = 0; this.roll = 0; this.surf = 'asphalt'; this.onRoad = true; this.slip = 0; this.impact = 0; this.landed = 0; this.water = false; this.airT = 0; this.rampT = 0; this.rpm = 0.2; this.gear = 1; this.brakeOn = 0;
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
    const bp = 1 + (um.nit - 1) * 0.4, top = vmax0 * (this.boost ? 1.5 + 0.05 * (um.nit - 1) / 0.3 : 1) * (surf === 'grass' ? 0.9 : surf === 'sand' ? 0.8 : 1); this.boost = false;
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
      if (net > 0) sp += (d.acc * 0.6 + nit * 30 * bp) * net * Math.max(0, 1 - sp / top) * dt; else if (net < 0) sp -= 14 * -net * dt;
      sp -= (1 + Math.abs(this.slipA) * 2) * dt; if (hand) sp -= 2.5 * dt; sp = Math.max(0, sp);
      this.vx = Math.sin(vh) * sp; this.vz = Math.cos(vh) * sp;
      if (sp < 6 || !this.grounded || (!hand && Math.abs(inp.steer) < 0.15 && Math.abs(this.slipA) < 0.12 && this.dT > 0.3)) this.drift = false;
      sy3 = Math.sin(this.yaw); cy3 = Math.cos(this.yaw); vF = this.vx * sy3 + this.vz * cy3; vS = this.vx * cy3 - this.vz * sy3;
      this.driftAng = Math.abs(this.slipA);
    } else {
      if (net > 0) { if (vF < -0.5) vF += 22 * net * dt; else vF += (d.acc * (this.boost ? 2.6 * bp : 1)) * traction * net * dt * Math.max(0, 1 - vF / top) * (1.3 - 0.3 * clamp(vF / top, 0, 1)) + nit * 32 * bp * dt * clamp(1.15 - vF / top, 0, 1); }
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
    if (W.rampH && W.rampH(this.x, this.z) > 0.05) this.rampT = 0.5; else if (this.rampT > 0) this.rampT -= dt;
    this.vy -= GRAV * dt; this.y += this.vy * dt;
    if (this.y <= g) {
      if (!this.grounded && this.vy < -6) { this.landed = -this.vy; this.vx *= 0.985; this.vz *= 0.985; }
      // carry the slope's speed, so a ramp launches you
      let cv = (g - this.gPrev) / dt || 0; if (!isFinite(cv)) cv = 0;
      // only the stunt ramps launch the car: everything else is glued to the road
      this.y = g; this.vy = cv > 4 && this.rampT > 0 ? Math.min(cv * 0.9, 26) : 0; this.grounded = true; this.airT = 0;
    } else if (this.rampT > 0 ? (this.y > g + 0.5 || (this.y > g + 0.2 && this.vy > 4)) : this.y > g + 2.5) { if (this.grounded) { this.grounded = false; this.airT = 0; } this.airT += dt; }
    else if (this.grounded && (this.vy < 5 || !(this.rampT > 0))) { this.y = g; this.vy = 0; }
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
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw), d = this.def, k = Math.min(1, dt * 7);
    const tp = this.grounded ? -Math.atan(this.sl || 0) : -Math.atan2(this.vy, Math.max(8, this.speed)) * 0.7;
    const tr = this.grounded ? Math.atan(this.sw || 0) * -1 : 0;
    const lean = clamp(-this.yr * this.fwd * 0.004, -0.05, 0.05), dive = clamp(-this.accel * 0.0015, -0.03, 0.03);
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
