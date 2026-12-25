// Coloured pieces that merge into one mesh, so a whole wall of props costs one draw.
import { THREE, col } from '../util.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
export class Kit {
  constructor() { this.a = []; }
  add(g, c, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { if (g.index) g = g.toNonIndexed(); const n = g.attributes.position.count, k = col(c), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = k.r; a[i * 3 + 1] = k.g; a[i * 3 + 2] = k.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.applyMatrix4(_m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s)); this.a.push(g); return this; }
  box(w, h, d, c, x, y, z, rx, ry, rz) { return this.add(new THREE.BoxGeometry(w, h, d), c, x, y, z, rx, ry, rz); }
  cyl(a, b, h, c, x, y, z, n = 12, rx, ry, rz) { return this.add(new THREE.CylinderGeometry(a, b, h, n), c, x, y, z, rx, ry, rz); }
  sph(r, c, x, y, z, n = 12) { return this.add(new THREE.SphereGeometry(r, n, n * 0.7 | 0), c, x, y, z); }
  bar(p, q, r, c, n = 8) { const d = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), l = d.length(), g = new THREE.CylinderGeometry(r, r, l, n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return this.add(g, c, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2); }
  geo() { const g = mergeGeometries(this.a.map(g => { for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k); return g; })); this.a.forEach(x => x.dispose()); this.a = []; return g; }
  mesh(mat) { return new THREE.Mesh(this.geo(), mat); }
}
