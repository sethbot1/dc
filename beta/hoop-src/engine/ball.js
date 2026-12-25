// The ball: flight, bounce, rim, glass and cords. aim() searches real trajectories, so a make really goes in and a miss really misses.
import { THREE, TAU, clamp, rr, tex, hyp } from '../util.js';
import { C } from './court.js';
import { light, LIGHT, ink } from '../shaders/toon.js';
import { plainShadow } from './shadowmat.js';
const G = 9.8, V = () => new THREE.Vector3();
export function stepBall(b, h, ev) {
  const p = b.p, v = b.v; v.y -= G * h; v.multiplyScalar(1 - 0.045 * h); p.addScaledVector(v, h); const r = C.ball; let hit = null;
  if (p.y < r) { p.y = r; if (v.y < -0.5) { hit = 'floor'; if (ev) ev('floor', -v.y); v.y *= -0.74; v.x *= 0.93; v.z *= 0.93; } else { v.y = 0; v.x *= 1 - 0.9 * h; v.z *= 1 - 0.9 * h; } }
  // glass
  if (Math.abs(p.x) < C.bw + r && p.y > C.by0 - r && p.y < C.by1 + r) { const zf = C.board, zb = C.board - 0.055, cx = clamp(p.x, -C.bw, C.bw), cy = clamp(p.y, C.by0, C.by1), cz = clamp(p.z, zb, zf), dx = p.x - cx, dy = p.y - cy, dz = p.z - cz, d = hyp(dx, dy, dz); if (d < r) { if (d > 1e-5) { const nx = dx / d, ny = dy / d, nz = dz / d, vn = v.x * nx + v.y * ny + v.z * nz; p.x = cx + nx * r; p.y = cy + ny * r; p.z = cz + nz * r; if (vn < 0) { const k = -vn * 1.68; v.x += nx * k; v.y += ny * k; v.z += nz * k; if (vn < -0.6) { hit = 'glass'; ev && ev('glass', -vn); } } } else { p.z = v.z < 0 ? zf + r : zb - r; v.z *= -0.6; } } }
  // iron: the nearest point on the ring
  const hr = hyp(p.x, p.z); if (Math.abs(p.y - C.rim) < r + 0.02 && Math.abs(hr - C.rimR) < r + 0.02) { const k = C.rimR / (hr || 1e-4), cx = p.x * k, cz = p.z * k, dx = p.x - cx, dy = p.y - C.rim, dz = p.z - cz, d = hyp(dx, dy, dz), m = r + C.tube; if (d < m && d > 1e-5) { const nx = dx / d, ny = dy / d, nz = dz / d, vn = v.x * nx + v.y * ny + v.z * nz; p.x = cx + nx * m; p.y = C.rim + ny * m; p.z = cz + nz * m; if (vn < 0) { const e = -vn * 1.56; v.x += nx * e; v.y += ny * e; v.z += nz * e; if (vn < -0.35) { hit = 'rim'; ev && ev('rim', -vn); } } } }
  // pole
  { const dx = p.x, dz = p.z + 2.35, d = hyp(dx, dz); if (p.y < 3.3 && d < 0.24 + r) { const nx = dx / (d || 1), nz = dz / (d || 1), vn = v.x * nx + v.z * nz; p.x = nx * (0.24 + r); p.z = -2.35 + nz * (0.24 + r); if (vn < 0) { v.x -= nx * vn * 1.6; v.z -= nz * vn * 1.6; } } }
  // through the hoop: crossing the ring's plane going down, inside it
  const was = b.py ?? p.y; if (was > C.rim && p.y <= C.rim && hyp(p.x, p.z) < C.rimR - 0.02 && v.y < 0) { b.through = true; ev && ev('net', -v.y); hit = 'net'; }
  if (b.through && p.y < C.rim && p.y > C.rim - 0.42) { const k = 1 - 7 * h; v.x *= k; v.z *= k; if (v.y < -2.6) v.y *= 1 - 5.5 * h; const q = hyp(p.x, p.z), lim = 0.11; if (q > lim) { p.x *= lim / q; p.z *= lim / q; } } if (p.y < C.rim - 0.42 || p.y > C.rim + 0.3) b.through = false;
  b.py = p.y; return hit;
}
// launch speed that carries a ball from a to t with the given peak above the higher end
export function lobTo(a, t, peak, out = V()) { const top = Math.max(a.y, t.y) + peak, up = Math.sqrt(2 * G * (top - a.y)), dn = Math.sqrt(2 * G * (top - t.y)), T = (up + dn) / G; return out.set((t.x - a.x) / T, up, (t.z - a.z) / T).multiplyScalar(1 + 0.0225 * T * 0.9).setY(up * (1 + 0.02 * T)); }
const sim = { p: V(), v: V() };
export function goesIn(p, v) { sim.p.copy(p); sim.v.copy(v); sim.py = p.y; sim.through = false; let iron = false, glass = false; for (let i = 0; i < 700; i++) { const h = stepBall(sim, 1 / 180, null); if (h === 'net') return { in: true, iron, glass, t: i / 180 }; if (h === 'rim') iron = true; if (h === 'glass') glass = true; if (sim.p.y < 2.2 && sim.v.y < 0) break; } return { in: false, iron, glass }; }
// find a launch that does what was decided. how: 'pure' (nothing but net), 'in', 'out'; off<0 short, >0 long
export function aimShot(from, how, off = 0, bank = false) {
  const d = hyp(from.x, from.z), t = V(), v = V(); const best = V(); let ok = false;
  for (let i = 0; i < 60; i++) { const peak = clamp(0.55 + d * 0.16, 0.6, 1.75) + rr(-0.08, 0.12), s = how === 'pure' ? 0.018 : how === 'in' ? 0.05 + i * 0.002 : 0.1 + i * 0.004, u = d > 0.2 ? [from.x / d, from.z / d] : [0, 1]; if (bank) t.set(rr(-0.12, 0.12) - from.x * 0.03, 3.42 + rr(-0.05, 0.12), C.board + C.ball + 0.01); else { let q = how === 'out' ? -(off || (Math.random() < 0.5 ? -1 : 1)) * rr(0.19, 0.34) : 0; t.set(u[0] * q + rr(-s, s), C.rim, u[1] * q + rr(-s, s)); if (how === 'out' && Math.random() < 0.35) { t.x += -u[1] * rr(-0.3, 0.3); t.z += u[0] * rr(-0.3, 0.3); } } lobTo(from, t, bank ? 0.35 + d * 0.05 : peak, v); const r = goesIn(from, v); best.copy(v); const good = how === 'pure' ? r.in && !r.iron && !r.glass : how === 'in' ? r.in : !r.in && (r.iron || r.glass || i > 40); if (good) { ok = true; break; } }
  return { v: best, ok };
}
export class Ball {
  constructor(look = 0, bare) {
    this.p = V().set(0, 1, 6); this.v = V(); this.py = 1; this.q = new THREE.Quaternion(); this.w = V(); this.held = null; this.trail = [];
    if (bare) { this.root = new THREE.Group(); this.mat = { uniforms: { uFire: { value: 0 } } }; this.bare = 1; return; }
    const T = tex(1024, 512, (g, w, h) => { const c = [['#e8762a', '#2a140c'], ['#c9252b', '#fff8ea'], ['#2f7dff', '#fff8ea'], ['#1d7a4b', '#ffd27a']][look] || ['#e8762a', '#2a140c']; g.fillStyle = c[0]; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.10)'; for (let y = 4; y < h; y += 11) for (let x = (y / 11 % 2) * 6; x < w; x += 12) { g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); } g.strokeStyle = c[1]; g.lineWidth = 11; for (const x of [0, w / 2, w]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); for (const x of [w * 0.25, w * 0.75]) { g.beginPath(); g.ellipse(x, h / 2, w * 0.12, h * 0.36, 0, 0, TAU); g.stroke(); } });
    const m = this.mat = new THREE.ShaderMaterial({ uniforms: { ...light, map: { value: T }, uFire: { value: 0 } }, vertexShader: 'varying vec3 vN,vP;varying vec2 u;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vN=normalize(mat3(modelMatrix)*normal);u=uv;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: `${LIGHT}uniform sampler2D map;uniform float uFire;varying vec3 vN,vP;varying vec2 u;void main(){vec3 a=texture2D(map,u).rgb,n=normalize(vN),v=normalize(cameraPosition-vP);float d=dot(n,uKey);vec3 c=mix(a*uShade*1.3,a*uKeyC*1.05,smoothstep(-.02,.05,d)*uPower);c+=uKeyC*smoothstep(.95,.97,dot(n,normalize(uKey+v)))*.3*uPower;float f=1.-max(dot(n,v),0.);c+=uRimC*smoothstep(.55,.62,f)*smoothstep(-.1,.2,dot(n,uRimD)+.3)*.9;c+=vec3(1.6,.7,.15)*uFire*(f+.25);gl_FragColor=vec4(fogged(c,vP),1.);}` });
    const g = new THREE.SphereGeometry(C.ball, 28, 20); this.mesh = new THREE.Mesh(g, m); this.mesh.userData.sh = plainShadow(); this.hull = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { ...light, ...ink }, vertexShader: 'uniform float uInk;uniform vec2 uRes;void main(){vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);vec3 n=mat3(viewMatrix)*mat3(modelMatrix)*normal;p.xy+=normalize(n.xy+1e-5)*uInk/uRes*2.*clamp(p.w,1.,14.);gl_Position=p;}', fragmentShader: 'uniform vec3 uInkC;void main(){gl_FragColor=vec4(uInkC,1.);}' })); this.root = new THREE.Group(); this.root.add(this.mesh, this.hull);
  }
  sync(dt) { const a = this.w.length() * dt; if (a > 1e-5) this.q.premultiply(new THREE.Quaternion().setFromAxisAngle(this.w.clone().normalize(), a)); this.root.position.copy(this.p); this.root.quaternion.copy(this.q); }
  dispose() { if (this.bare) return; this.mesh.geometry.dispose(); this.mat.uniforms.map.value.dispose(); this.mat.dispose(); this.hull.material.dispose(); this.mesh.userData.sh.dispose(); this.root.removeFromParent(); }
}
