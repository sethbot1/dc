// The cameras: behind the back, broadcast side, low street, plus the menu, locker and film shots.
import { THREE, clamp, lerp, damp, hyp, ease } from '../util.js';
export const CAMS = ['behind', 'side', 'low'];
export class Cam {
  constructor(S) { this.S = S; this.c = S.cam; this.mode = 'behind'; this.p = new THREE.Vector3(0, 3, 14); this.l = new THREE.Vector3(0, 1.4, 0); this.f = 48; this.gp = this.p.clone(); this.gl = this.l.clone(); this.gf = 48; this.yaw = 0; this.punch = 0; this.kick = 0; this.hard = true; }
  cut() { this.hard = true; }
  play(m, dt) {
    const A = this.c.aspect, tall = A < 1 ? 1 : 0; let p = m.ctl[m.o.humans[0] ?? 0] || m.b.holder || m.P[0]; if (m.o.humans.length > 1 || !m.o.humans.length) { const b = m.b.p; p = { x: b.x, z: b.z }; } const b = m.b.p, bx = clamp(b.x, -8, 8), bz = clamp(b.z, -1, 12); const fx = lerp(p.x, bx, 0.35), fz = lerp(p.z, bz, 0.35); let P = this.gp, L = this.gl; this.yaw = 0;
    if (this.mode === 'side') { P.set(10.2 + tall * 2.5, 4.7 + tall * 2, clamp(fz * 0.55 + 1.7, 1.5, 7.5)); L.set(-1.2, 0.95, clamp(fz * 0.75 + 0.6, 0.2, 8.5)); this.gf = tall ? 74 : 50; this.yaw = Math.PI / 2; }
    else if (this.mode === 'low') { P.set(fx * 0.72, 1.12, fz + 4.4 + tall * 1.4); L.set(fx * 0.52, 1.72, fz - 4.5); this.gf = tall ? 78 : 60; }
    else { const back = 4.9 + tall * 2.6; P.set(fx * 0.84, 2.75 + tall * 0.9 + clamp((4 - fz) * 0.1, 0, 0.4), fz + back); L.set(fx * 0.5, 1.35, fz - 3.2); this.gf = tall ? 66 : 50; }
    // on defence, step to one side so the ball handler does not stand in front of you
    { const o = m.b.holder, on = p.team != null && o && o.team !== p.team && m.o.humans.length === 1; if (on && Math.abs(p.x - o.x) > 0.5) this.sg = p.x > o.x ? 1 : -1; this.sx = damp(this.sx || 0, on ? (this.sg || 1) * 1.7 : 0, 2.2, dt); if (this.mode !== 'side') { P.x += this.sx; L.x -= this.sx * 0.3; } }
    if (this.mode !== 'side') { P.z = Math.max(P.z, 5.2 + tall * 2); L.z = Math.min(L.z, 2.2); } this.gf += ((m.me || m.ctl[0])?.wish?.sprint ? 2.5 : 0) - this.punch * 11; const h = m.b.holder, d = h?.st?.k === 'dunk' ? h.st : null; this.punch = damp(this.punch, d ? 1 : 0, d ? 7 : 2.4, dt); if (this.punch > 0.02) { L.lerp(_v.set(0, 2.5, 0), this.punch * 0.42); if (this.mode !== 'side') P.y -= this.punch * 0.9; } if (m.flow === 'over') { const t = m.ft * 0.4; P.set(Math.sin(t) * 6.5, 2.2, 5 + Math.cos(t) * 6.5); const w = m.team(m.winner)[0]; L.set(w.x, 1.4, w.z); this.gf = 46; }
    this.go(dt, 7); this.clear(m);
  }
  clear(m) { for (const q of m.P) q.g.visible = hyp(q.x - this.p.x, q.z - this.p.z) > 1.15 || Math.abs(this.p.y - 1.1 - q.y) > 1.6; }
  view(p, l, f, dt, k = 4) { this.gp.set(...p); this.gl.set(...l); this.gf = f; this.go(dt, k); }
  go(dt, k) { if (this.hard) { this.p.copy(this.gp); this.l.copy(this.gl); this.f = this.gf; this.hard = false; } else for (const x of ['x', 'y', 'z']) { this.p[x] = damp(this.p[x], this.gp[x], k, dt); this.l[x] = damp(this.l[x], this.gl[x], k * 1.25, dt); } this.f = damp(this.f, this.gf, 6, dt); const c = this.c; c.position.copy(this.p); c.up.set(0, 1, 0); c.lookAt(this.l); if (Math.abs(c.fov - this.f) > 0.01) { c.fov = this.f; c.updateProjectionMatrix(); } }
}
const _v = new THREE.Vector3();
