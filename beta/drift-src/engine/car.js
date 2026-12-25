// One car on screen: the shell, the trim, four wheels, the lamps, and how it leans.
import { THREE, clamp, damp, lerp, lin } from '../util.js';
import { HAS_WING, CARS, PAINTS, RIMC, GLOWS, FLAMES, SMOKES, LOOK0 } from '../data/cars.js';
import { shape, bodyGeo, trimGeo, wheelGeo, brakeGeo, maskTex, liveryTex, bolt } from './cargeo.js';
import { Geo } from './geo.js';
import { model, wideBody } from './models.js';
import { carMats, contactMat } from '../shaders/paint.js';
import { U } from '../shaders/common.js';
// the shut lines of a car type never change, so every copy of it shares one drawing
const masks = new Map(); const mask = (S, k) => { if (!masks.has(k)) masks.set(k, maskTex(S)); return masks.get(k); };
export const freeMasks = () => { masks.forEach(t => t.dispose()); masks.clear(); };
// where each model breathes out: [x, y, z]
// where each model's exhaust tips really are, measured off the models, in the body's own space
const PIPES = { moka: [[0.325, 0.25, -1.9]], sfoglia: [[0.53, 0.26, -1.87], [-0.53, 0.26, -1.87]], diavoletto: [[0.345, 0.19, -1.88], [-0.345, 0.19, -1.88]], bisonte: [[0.52, 0.3, -2.2], [-0.52, 0.3, -2.2]], shogun: [[-0.5, 0.265, -2.17]], fulmine: [[0.05, 0.255, -1.99], [-0.05, 0.255, -1.99], [0.15, 0.255, -1.99], [-0.15, 0.255, -1.99]] };
export class Car {
  constructor(id, look, slot = -1) { this.g = new THREE.Group(); this.tilt = new THREE.Group(); this.g.add(this.tilt); this.m = carMats(); this.slot = slot; this.m.u.uSelf.value = slot; this.parts = []; this.wheels = []; this.ao = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 6.4).rotateX(-Math.PI / 2), contactMat()); this.ao.position.y = 0.012; this.ao.renderOrder = 4; this.g.add(this.ao); this.roll = this.pitch = this.heave = 0; this.spin = [0, 0, 0, 0]; this.lamps = 1; this.ind = 0; this.build(id, look); }
  clear() { for (const o of this.parts) { o.parent?.remove(o); if (!o.geometry?.userData.keep) o.geometry?.dispose(); } this.parts = []; for (const w of this.wheels) w.pivot.parent?.remove(w.pivot); this.wheels = []; }
  build(id, look) {
    const c = CARS.find(c => c.id === id) || CARS[0], L = this.look = { ...LOOK0, ...look }; const key = c.id + L.wide + L.wing + L.rim + L.rimc; this.c = c;
    if (key !== this.key) {
      this.key = key; this.clear(); const M = model(c.id); if (M) this.real(c, L, M); else this.drawn(c, L); this.livK = ''; const u = this.ao.material.uniforms, f = this.wheels[0], r = this.wheels[2]; u.uB.value.set(M ? M.half : c.W, M ? M.tail : c.tail, M ? M.nose : c.nose); u.uW.value.set(Math.abs(f.x), f.z, Math.abs(r.x), r.z);
    }
    const lk = L.liv + ',' + L.livc + c.id + L.wide; if (lk !== this.livK) { this.livK = lk; this.liv?.dispose(); this.liv = L.liv ? liveryTex(this.S, L.liv, PAINTS[L.livc][1], 7 + (L.livc * 13 + L.liv * 29) % 91) : null; this.m.u.uHasLiv.value = L.liv; if (this.liv) this.m.u.uLiv.value = this.liv; }
    this.m.u.uCol.value.set(PAINTS[L.paint][1]); this.m.u.uFin.value = L.fin; this.m.u.uRim.value.set(RIMC[L.rimc][1]); const g = GLOWS[L.glow][1]; this.glow = g ? lin(g, 1) : [0, 0, 0]; this.flame = lin(FLAMES[L.flame][1]); this.smoke = lin(SMOKES[L.smoke][1]); this.rideY = (L.ride - 4) * 0.011; this.camber = (L.camb) * 0.0145;
  }
  add(g, m, p) { const o = new THREE.Mesh(g, m); o.layers.enable(2); p.add(o); this.parts.push(o); return o; }
  // four wheels: the pivot steers, cam leans, spin rolls. at(f) gives [distance from the middle, hub height, z]
  hang(at, dress) { this.wheels = [[1, 1], [-1, 1], [1, 0], [-1, 0]].map(([s, f]) => { const [x, y, z] = at(f), pivot = new THREE.Group(), cam = new THREE.Group(), spin = new THREE.Group(), flip = new THREE.Group(); pivot.position.set(s * x, y, z); this.g.add(pivot); pivot.add(cam); cam.add(spin); spin.add(flip); flip.rotation.y = s < 0 ? Math.PI : 0; dress(f, flip, cam, s); return { pivot, cam, spin, s, f, z, x: s * x }; }); }
  // the downloaded model: its own wheels unless the garage put others on, its own bodywork plus whatever is bolted to it
  real(c, L, M) {
    const S = this.S = shape(c, 0), w = L.wide, md = this.m.model; this.R = M.rear.r; this.add(w ? wideBody(c.id) : M.body, md, this.tilt); if (M.wing) this.add(M.wing, md, this.tilt); if (L.wing && !HAS_WING.includes(c.id)) { const G = new Geo(); bolt(G, L.wing, { T: M.tail, dy: M.deck, dw: M.half * 0.8, W: M.half * 0.8, hatch: 0, y: M.deck + 0.13 }); this.add(G.build(), this.m.trim, this.tilt); } S.pipes = PIPES[c.id] || [[-0.5, 0.27, M.tail]];
    const own = !L.rim, F = M.front, B = M.rear, gf = own ? null : wheelGeo(F.r, F.w, L.rim, RIMC[L.rimc][1]), gr = own ? null : wheelGeo(B.r, B.w * 1.06, L.rim, RIMC[L.rimc][1]), gb = own ? null : brakeGeo(B.r); this.hang(f => { const q = f ? F : B; return [q.x + w * (f ? 0.05 : 0.07), q.r, q.z]; }, (f, flip, cam, s) => { if (own) { const o = this.add(f ? M.wheelF : M.wheelR, md, flip); if (!f) o.scale.x = 1.06; return; } this.add(f ? gf : gr, this.m.trim, flip); const bf = new THREE.Group(); bf.rotation.y = s < 0 ? Math.PI : 0; bf.position.x = -s * 0.01; cam.add(bf); this.add(gb, this.m.trim, bf); });
  }
  // the car drawn from curves: only seen if a model file is missing
  drawn(c, L) {
    const S = this.S = shape(c, L.wide), add = (g, m, p) => this.add(g, m, p); this.R = c.R; add(bodyGeo(S), this.m.shell, this.tilt); add(trimGeo(S, L, L.wing), this.m.trim, this.tilt);
    const wr = c.p.kw > 300 ? 0.3 : 0.25, tr = z => S.side(z, 0)[0] - 0.03; const gf = wheelGeo(c.R, 0.235 + L.wide * 0.02, L.rim, RIMC[L.rimc][1]), gr = wheelGeo(c.R, wr + L.wide * 0.03, L.rim, RIMC[L.rimc][1]), gb = brakeGeo(c.R);
    this.wheels = [[1, 1], [-1, 1], [1, 0], [-1, 0]].map(([s, f]) => { const z = f ? c.zf : c.zr, w = (f ? 0.235 : wr) + L.wide * 0.03, pivot = new THREE.Group(), cam = new THREE.Group(), spin = new THREE.Group(); pivot.position.set(s * (tr(z) - w / 2), c.R, z); if (s < 0) cam.rotation.y = 0; this.g.add(pivot); pivot.add(cam); cam.add(spin); const flip = new THREE.Group(); flip.rotation.y = s < 0 ? Math.PI : 0; spin.add(flip); add(f ? gf : gr, this.m.trim, flip); const bf = new THREE.Group(); bf.rotation.y = s < 0 ? Math.PI : 0; bf.position.x = -s * 0.01; cam.add(bf); add(gb, this.m.trim, bf); return { pivot, cam, spin, s, f, z, x: s * (tr(z) - w / 2) }; });
    this.m.u.uMask.value = mask(S, c.id); this.m.u.uSplit.value = this.m.u.uMask.value.userData.split; this.m.u.uZ0.value = c.g.z0 + 0.1;
  }
  place(x, y, z, yaw, pitch = 0, roll = 0) { this.g.position.set(x, y, z); this.g.rotation.set(0, 0, 0); this.g.rotateY(yaw); this.g.rotateX(-pitch); this.g.rotateZ(roll); }
  // s: {steer, v, rear, brake, ax, ay, rev}: what the wheels and springs should show
  pose(s, dt) {
    const k = 1 - Math.exp(-dt * 9); this.roll += (clamp(s.ay * 0.0062 * (s.soft ?? 1), -0.075, 0.075) - this.roll) * k; this.pitch += (clamp(-s.ax * 0.0052, -0.045, 0.05) - this.pitch) * k; this.heave = damp(this.heave, s.bump || 0, 14, dt); this.tilt.rotation.set(-this.pitch, 0, this.roll); this.tilt.position.y = this.rideY + this.heave;
    this.wheels.forEach((w, i) => { this.spin[i] += (w.f ? s.v : s.rear) / this.R * dt; w.spin.rotation.x = this.spin[i] % 6.2832; w.pivot.rotation.y = w.f ? s.steer : 0; w.cam.rotation.z = w.s * (this.camber * (w.f ? 1 : 0.6)); });
    const E = this.m.u.uE.value, on = this.lamps * U.uPow.value, br = s.brake > 0.05 ? 1 : 0; this.heat = damp(this.heat || 0, s.brake > 0.1 && Math.abs(s.v) > 8 ? 1 : 0, s.brake > 0.1 ? 0.9 : 0.35, dt); E[1] = 5.2 * on; E[2] = 2.6 * on; E[3] = 1.7 * on + br * 1.5; E[4] = 0.7 * on + br * 6.5; E[5] = 0.5 * on; E[6] = this.heat; this.brk = damp(this.brk || 0, br, 22, dt);
  }
  // tells every surface in the world where this car's lights are, and tells the car about the lamps around it
  light(world) {
    const i = this.slot, p = this.g.position, f = new THREE.Vector3(0, 0, 1).applyQuaternion(this.g.quaternion); if (i >= 0) { const on = this.lamps * U.uPow.value; U.uCP.value[i].set(p.x, p.y, p.z, on * this.g.visible); U.uCF.value[i].set(f.x, f.y, f.z, this.g.visible ? 0.35 * on + 1.5 * (this.brk || 0) : 0); const g = this.g.visible ? 0.9 : 0; U.uCG.value[i].set(this.glow[0] * g, this.glow[1] * g, this.glow[2] * g); }
    const u = this.m.u, L = world?.lampsAt?.(p.x, p.y + 1, p.z); if (!L) { u.uLit.value.set(0, 0, 0); return; } const q = U.uPow.value; u.uLit.value.set(L.r * q, L.g * q, L.b * q); for (let k = 0; k < 3; k++) { const l = L.near[k]; if (l) { u.uLP.value[k].set(l.x, l.y, l.z, l.d); u.uLC.value[k].set(l.r * q, l.g * q, l.b * q); } else u.uLC.value[k].set(0, 0, 0); }
  }
  show(v) { this.g.visible = v; }
  dispose() { this.clear(); this.ao.geometry.dispose(); this.ao.material.dispose(); this.liv?.dispose(); this.m.dispose(); if (this.slot >= 0) { U.uCP.value[this.slot].w = 0; U.uCF.value[this.slot].w = 0; U.uCG.value[this.slot].set(0, 0, 0); } this.g.parent?.remove(this.g); }
}
