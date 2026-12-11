// Small helpers shared by the whole heist: math, merged colored pieces (Kit), canvas textures and world-space UVs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const rr = (a, b) => a + Math.random() * (b - a);
export const ri = (a, b) => Math.floor(rr(a, b + 1));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const TAU = Math.PI * 2;
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export { mergeGeometries };

// a seeded random, so the trees and the lawn come out the same every time
export function rng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const _c = new THREE.Color();
function paint(g, color) {
  _c.set(color);
  if (g.index) g = g.toNonIndexed();
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  return g;
}
// A Kit is a bag of painted pieces that merge into one mesh (one draw call for a whole couch or a whole guard's arm).
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);
export class Kit {
  constructor() { this.parts = []; }
  add(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    g = paint(g, color);
    _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _m.compose(_p, _q, _s); g.applyMatrix4(_m);
    this.parts.push(g); return this;
  }
  box(w, h, d, color, x, y, z, rx, ry, rz) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz); }
  cyl(rt, rb, h, color, x, y, z, seg = 12, rx, ry, rz) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), color, x, y, z, rx, ry, rz); }
  sph(r, color, x, y, z, sx = 1, sy = 1, sz = 1, seg = 12) { const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.7 | 0)); g.scale(sx, sy, sz); return this.add(g, color, x, y, z); }
  cap(r, len, color, x, y, z, rx, ry, rz) { return this.add(new THREE.CapsuleGeometry(r, len, 4, 10), color, x, y, z, rx, ry, rz); }
  cone(r, h, color, x, y, z, seg = 10, rx, ry, rz) { return this.add(new THREE.ConeGeometry(r, h, seg), color, x, y, z, rx, ry, rz); }
  merged() { if (!this.parts.length) return null; const g = mergeGeometries(this.parts, false); this.parts.forEach(p => p.dispose()); this.parts = []; g.computeBoundingSphere(); return g; }
  mesh(mat) { return new THREE.Mesh(this.merged(), mat); }
}

export function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); if (opts.color !== false) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// Planar UVs in metres from each face's direction, so siding laps and shingles line up across every wall.
export function worldUV(g, tile = 1, offU = 0, offV = 0) {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)), nz = Math.abs(n.getZ(i));
    let u, v;
    if (ny >= nx && ny >= nz) { u = p.getX(i); v = p.getZ(i); }
    else if (nx >= nz) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u / tile + offU; uv[i * 2 + 1] = v / tile + offV;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
