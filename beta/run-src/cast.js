// The cast and the things on the tracks: big-headed cartoon runners, trams, ramps, roadblocks, power-ups and the coin.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Kit, canvasTex, pick, TAU } from './util.js';
import { MAT, signTex } from './models.js';

// a box with soft, rounded edges
export function rbox(w, h, d, r = 0.08, seg = 5) {
  const g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  r = Math.min(r, w / 2, h / 2, d / 2);
  for (let i = 0; i < p.count; i++) {
    v.set(p.getX(i), p.getY(i), p.getZ(i)); const sx = Math.sign(v.x), sy = Math.sign(v.y), sz = Math.sign(v.z);
    v.set(sx * Math.max(0, Math.abs(v.x) - 0.1), sy * Math.max(0, Math.abs(v.y) - 0.1), sz * Math.max(0, Math.abs(v.z) - 0.1)); 
    const e = 0.4, q = [v.x, v.y, v.z].map(a => Math.abs(a) >= e - 1e-4 ? Math.sign(a) : 0);
    if (q[0] || q[1] || q[2]) v.set(q[0] || 0, q[1] || 0, q[2] || 0); v.normalize();
    // the outer ring of points makes the edge; the inner ones stay on the flat face
    const ox = Math.abs(p.getX(i)) > 0.49, oy = Math.abs(p.getY(i)) > 0.49, oz = Math.abs(p.getZ(i)) > 0.49;
    const fx = a => a / 0.3;   // inner points (±.1, ±.3) reach out to where the curve starts
    const X = ox ? sx : fx(p.getX(i)), Y = oy ? sy : fx(p.getY(i)), Z = oz ? sz : fx(p.getZ(i));
    v.set(ox ? sx : 0, oy ? sy : 0, oz ? sz : 0).normalize();
    p.setXYZ(i, (w / 2 - r) * Math.max(-1, Math.min(1, X)) + v.x * r, (h / 2 - r) * Math.max(-1, Math.min(1, Y)) + v.y * r, (d / 2 - r) * Math.max(-1, Math.min(1, Z)) + v.z * r);
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
const rb = (k, w, h, d, c, x, y, z, r, rx, ry, rz) => k.add(rbox(w, h, d, r), c, x, y, z, rx, ry, rz);
const cap = (k, r, len, c, x, y, z, rx, ry, rz) => k.add(new THREE.CapsuleGeometry(r, len, 5, 14), c, x, y, z, rx, ry, rz);
const ell = (k, c, x, y, z, rx, ry, rz, seg = 20, ax, ay, az) => { const g = new THREE.SphereGeometry(1, seg, seg * 0.7 | 0); g.scale(rx, ry, rz); return k.add(g, c, x, y, z, ax, ay, az); };
const lathe = (k, pts, c, sz, y = 0) => { const g = new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), 28); g.scale(1, 1, sz); g.computeVertexNormals(); return k.add(g, c, 0, y, 0); };
// a lock of hair: a fat curved teardrop
function lock(k, c, x, y, z, len, r, rx, ry, rz) { const g = new THREE.SphereGeometry(r, 12, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let t = p.getY(i) / r; if (t > 0) { const s = 1 - t * t * 0.55; p.setXYZ(i, p.getX(i) * s, t * len, p.getZ(i) * s + t * t * len * 0.28); } } g.computeVertexNormals(); k.add(g, c, x, y, z, rx, ry, rz); }

// Same joints as before (hips, chest, neck, shoulders, elbows, hips, knees), so every pose still works. Faces -z.
export function makePerson(o) {
  const root = new THREE.Group(), spin = new THREE.Group(), body = new THREE.Group(), HIP = 0.72, B = o.w;
  root.add(spin); spin.position.y = 0.7; spin.add(body); body.position.y = -0.7;
  const J = { root, spin, body, hipY: HIP };
  const add = (g, k) => { const m = k.mesh(MAT.toon); m.castShadow = true; g.add(m); return m; };
  const hips = new THREE.Group(); hips.position.y = HIP; body.add(hips); J.hips = hips;
  const pel = new Kit(); ell(pel, o.pants, 0, -0.01, 0, 0.2 * B, 0.14, 0.165 * B); add(hips, pel);
  const chest = new THREE.Group(); chest.position.y = 0.06; hips.add(chest); J.chest = chest;
  const t = new Kit(), b = o.belly ? 0.07 : 0;
  lathe(t, [[0.001, -0.06], [0.19, -0.05], [0.215, 0], [0.205 + b, 0.12], [0.215 + b * 0.8, 0.24], [0.225, 0.34], [0.2, 0.42], [0.13, 0.475], [0.075, 0.5], [0.001, 0.5]].map(([r, h]) => [r * B, h]), o.shirt, 0.8);
  t.add(new THREE.TorusGeometry(0.21 * B, 0.022, 8, 28).scale(1, 0.8, 1), o.hem, 0, -0.01, 0, Math.PI / 2);
  t.add(new THREE.TorusGeometry(0.09 * B, 0.022, 8, 20), o.collar || o.hem, 0, 0.485, 0, Math.PI / 2);
  t.cyl(0.07, 0.08, 0.1, o.skin, 0, 0.52, 0, 14);
  if (o.vest) { // black waistcoat all round the back, open at the front over the shirt
    const g = new THREE.LatheGeometry([[0.225, -0.03], [0.232 + b, 0.12], [0.24 + b * 0.8, 0.24], [0.243, 0.34], [0.215, 0.425], [0.14, 0.48]].map(([r, h]) => new THREE.Vector2(r * B, h)), 26, Math.PI + 0.5, TAU - 1.0); g.scale(1, 1, 0.83); t.add(g, o.vest, 0, 0, 0);
    for (const s of [-1, 1]) ell(t, '#e02438', s * 0.075, 0.42, -0.2 * B, 0.065, 0.04, 0.03, 12, 0, 0, s * 0.4); ell(t, '#a01020', 0, 0.42, -0.215 * B, 0.025, 0.028, 0.025, 10);
    rb(t, 0.09, 0.05, 0.02, '#ffffff', 0.12, 0.3, -0.2 * B, 0.01);
  }
  add(chest, t);
  if (o.apron) { const g = new THREE.CylinderGeometry(0.235 * B, 0.27 * B, 0.42, 20, 1, true, Math.PI / 2 + 0.35, Math.PI - 0.7); g.scale(1, 1, 0.95); const a = new Kit(); a.add(g, '#ffffff', 0, -0.19, 0); a.add(new THREE.TorusGeometry(0.215 * B, 0.025, 8, 28).scale(1, 0.85, 1), '#ffffff', 0, 0.02, 0, Math.PI / 2); rb(a, 0.1, 0.08, 0.05, '#ffffff', 0, 0.02, 0.2 * B, 0.02); rb(a, 0.05, 0.2, 0.02, '#ffffff', -0.05, -0.09, 0.2 * B, 0.01, 0, 0, -0.25); rb(a, 0.05, 0.2, 0.02, '#ffffff', 0.05, -0.09, 0.2 * B, 0.01, 0, 0, 0.25); const m = a.mesh(MAT.toon2); m.castShadow = true; hips.add(m); }
  if (o.back) { // the name printed across his back, following the curve of the shirt
    const tex = canvasTex(512, 320, (g, w, h) => { g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '900 112px "Arial Black",Impact,sans-serif'; g.strokeStyle = '#1d5b3a'; g.lineWidth = 22; g.strokeText(o.back, w / 2, 138); g.fillStyle = '#fff'; g.fillText(o.back, w / 2, 138); ['#19a55a', '#ffffff', '#e8323f'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.roundRect(76 + i * 122, 192, 114, 30, 8); g.fill(); }); });
    const g = new THREE.CylinderGeometry(0.2275 * B, 0.2215 * B, 0.27, 24, 1, true, -0.95, 1.9); g.scale(1.01, 1, 0.815);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.y = 0.235; chest.add(m);
  }
  // the head: big and round
  const neck = new THREE.Group(); neck.position.y = 0.52; chest.add(neck); J.neck = neck;
  const h = new Kit(), Y = 0.27;
  ell(h, o.skin, 0, Y, 0, 0.255, 0.265, 0.25, 26); ell(h, o.skin, 0, Y - 0.1, -0.03, 0.2, 0.15, 0.2, 20);
  for (const s of [-1, 1]) {
    ell(h, o.skin, s * 0.255, Y - 0.02, 0.01, 0.04, 0.065, 0.05, 12); ell(h, o.blush, s * 0.268, Y - 0.02, 0, 0.026, 0.038, 0.03, 10);
    ell(h, '#ffffff', s * 0.092, Y + 0.02, -0.212, 0.066, 0.082, 0.045, 18); ell(h, o.eye, s * 0.084, Y + 0.012, -0.243, 0.038, 0.048, 0.024, 14); ell(h, '#140c08', s * 0.082, Y + 0.012, -0.258, 0.021, 0.029, 0.015, 12); ell(h, '#ffffff', s * 0.082 - 0.012, Y + 0.03, -0.27, 0.01, 0.012, 0.006, 8);
    rb(h, 0.11, 0.032, 0.035, o.brow, s * 0.094, Y + (o.angry ? 0.112 : 0.128), -0.225, 0.015, 0.2, s * -0.25, s * (o.angry ? 0.42 : -0.12));
    ell(h, o.blush, s * 0.15, Y - 0.075, -0.186, 0.04, 0.026, 0.02, 10, 0, s * 0.6, 0);
  }
  ell(h, o.nose || o.skin, 0, Y - 0.045, -0.262, o.angry ? 0.055 : 0.034, o.angry ? 0.046 : 0.03, o.angry ? 0.05 : 0.036, 14);
  if (o.mustache) for (const s of [-1, 1]) { ell(h, o.hair, s * 0.065, Y - 0.1, -0.245, 0.078, 0.035, 0.032, 14, 0, 0, s * -0.25); lock(h, o.hair, s * 0.13, Y - 0.115, -0.225, 0.07, 0.028, 0, 0, s * -0.7); }
  else { const g = new THREE.TorusGeometry(0.066, 0.013, 6, 14, Math.PI * 0.8); h.add(g, '#7a2a22', 0.01, Y - 0.078, -0.226, 0.15, 0, Math.PI * 1.1); }
  if (o.bald) { for (let i = 0; i < 9; i++) { const a = -1.75 + i / 8 * 3.5; ell(h, o.hair, Math.sin(a) * 0.235, Y - 0.03, Math.cos(a) * 0.222, 0.075, 0.1, 0.06, 12, 0, a, 0); } }
  else { // thick tousled hair: a full cap with chunky locks swept every way
    ell(h, o.hair, 0, Y + 0.055, 0.035, 0.278, 0.245, 0.262, 24); ell(h, o.hair, 0, Y - 0.05, 0.085, 0.235, 0.2, 0.2, 18);
    const L = [[0, .25, -.13, .2, .1, -1.15, 0, .15], [-.12, .24, -.1, .19, .09, -.9, .2, .6], [.12, .24, -.1, .19, .09, -.95, -.2, -.5], [0, .29, .0, .2, .11, -.35, 0, .2], [-.12, .27, .04, .18, .1, 0, 0, .7], [.13, .27, .05, .18, .1, .1, 0, -.7], [0, .27, .12, .19, .1, .75, 0, 0], [-.13, .2, .15, .17, .09, 1.1, .2, .5], [.13, .2, .15, .17, .09, 1.1, -.2, -.5], [-.23, .13, .03, .14, .08, .1, 0, 1.5], [.23, .13, .03, .14, .08, .1, 0, -1.5], [0, .1, .23, .15, .09, 1.9, 0, 0], [-.13, .02, .2, .14, .085, 2.4, 0, .3], [.13, .02, .2, .14, .085, 2.4, 0, -.3], [0, -.04, .22, .12, .08, 2.7, 0, 0], [-.22, -.0, .06, .12, .06, 2.7, 0, .3], [.22, -.0, .06, .12, .06, 2.7, 0, -.3]];
    L.forEach((l, i) => lock(h, i % 3 === 1 ? o.hair2 : o.hair, l[0], Y + l[1] - 0.02, l[2], l[3], l[4], l[5], l[6], l[7]));
  }
  add(neck, h);
  for (const s of [-1, 1]) { // arms
    const sh = new THREE.Group(); sh.position.set(s * (0.232 * B + 0.025), 0.385, 0); chest.add(sh);
    const up = new Kit(); ell(up, o.shirt, 0, 0, 0, 0.09, 0.09, 0.09, 16); cap(up, 0.056, 0.18, o.skin, 0, -0.12, 0); up.cyl(0.086, 0.098, o.longSleeve ? 0.23 : 0.17, o.shirt, 0, o.longSleeve ? -0.12 : -0.085, 0, 18); up.add(new THREE.TorusGeometry(0.093, 0.014, 6, 18), o.hem, 0, o.longSleeve ? -0.23 : -0.168, 0, Math.PI / 2); add(sh, up);
    const el = new THREE.Group(); el.position.y = -0.23; sh.add(el);
    const lo = new Kit(); cap(lo, 0.052, 0.15, o.skin, 0, -0.085, 0); ell(lo, o.skin, 0, -0.225, 0, 0.066, 0.075, 0.06, 14); ell(lo, o.skin, -s * 0.05, -0.2, -0.025, 0.026, 0.045, 0.028, 10, 0, 0, s * -0.5);
    if (o.band) lo.add(new THREE.CylinderGeometry(0.061, 0.061, 0.05, 16), s < 0 ? '#e8323f' : '#19a55a', 0, -0.155, 0);
    add(el, lo); J[s < 0 ? 'shL' : 'shR'] = sh; J[s < 0 ? 'elL' : 'elR'] = el;
  }
  for (const s of [-1, 1]) { // legs, with great big trainers
    const hp = new THREE.Group(); hp.position.set(s * 0.105 * B, -0.03, 0); hips.add(hp);
    const th = new Kit(); cap(th, 0.098, 0.2, o.pants, 0, -0.14, 0); add(hp, th);
    const kn = new THREE.Group(); kn.position.y = -0.3; hp.add(kn);
    const sn = new Kit(); cap(sn, 0.082, 0.14, o.pants, 0, -0.08, 0); sn.cyl(0.09, 0.094, 0.06, o.cuff, 0, -0.2, 0, 18); sn.cyl(0.06, 0.06, 0.07, o.sock, 0, -0.25, 0, 14);
    ell(sn, o.shoes, 0, -0.3, 0.02, 0.09, 0.08, 0.1, 16); ell(sn, o.shoes, 0, -0.325, -0.09, 0.093, 0.07, 0.13, 16); rb(sn, 0.2, 0.055, 0.36, o.sole, 0, -0.375, -0.045, 0.027); rb(sn, 0.206, 0.02, 0.366, o.stripe, 0, -0.362, -0.045, 0.01);
    for (let i = 0; i < 3; i++) cap(sn, 0.01, 0.075, o.lace, 0, -0.262 - i * 0.012, -0.07 - i * 0.038, 0, 0, Math.PI / 2); ell(sn, o.stripe, s * 0.082, -0.315, -0.02, 0.018, 0.03, 0.06, 10); ell(sn, o.stripe, 0, -0.285, 0.112, 0.03, 0.05, 0.015, 10);
    add(kn, sn); J[s < 0 ? 'hpL' : 'hpR'] = hp; J[s < 0 ? 'knL' : 'knR'] = kn;
  }
  return J;
}
export const DUECK = { w: 1, skin: '#f2b48c', blush: '#ee8f78', eye: '#4a86c8', brow: '#6b4322', hair: '#8a5428', hair2: '#a46a34', shirt: '#6f9a86', hem: '#557d6b', pants: '#2b3350', cuff: '#3d4870', sock: '#ffffff', shoes: '#ffffff', sole: '#f2f2f2', stripe: '#e8323f', lace: '#d5dbe6', back: 'DUECK', band: true };
export const WAITER = { w: 1.3, skin: '#eda27a', blush: '#e2694f', nose: '#e88466', eye: '#4a3018', brow: '#2a1c14', hair: '#2a1c14', hair2: '#3a281c', shirt: '#ffffff', hem: '#dfe6f2', collar: '#ffffff', pants: '#23242f', cuff: '#23242f', sock: '#e02438', shoes: '#1a1a22', sole: '#3a3a48', stripe: '#33333f', lace: '#55556a', vest: '#22222e', belly: true, mustache: true, bald: true, angry: true, apron: true, longSleeve: true };

const obj = k => { const m = k.mesh(MAT.toon); m.castShadow = true; m.receiveShadow = true; return m; };
const decal = (w, h, tex) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex, transparent: true }));
let stripeT;
const stripes = () => stripeT || (stripeT = canvasTex(512, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#ee2f3c'; for (let x = -96; x < w + 96; x += 128) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 64, h); g.lineTo(x + 128, 0); g.lineTo(x + 64, 0); g.fill(); } }));

export function makeBarrier() { // a red and white roadblock: jump it
  const g = new THREE.Group(), k = new Kit();
  for (const x of [-0.82, 0.82]) { cap(k, 0.06, 0.92, '#ffb51f', x, 0.5, -0.17, 0.32); cap(k, 0.06, 0.92, '#ffb51f', x, 0.5, 0.17, -0.32); }
  rb(k, 2.1, 0.36, 0.12, '#ffffff', 0, 0.8, 0, 0.05); rb(k, 2.0, 0.2, 0.1, '#ffffff', 0, 0.38, 0, 0.04);
  for (const x of [-0.72, 0.72]) { k.cyl(0.07, 0.09, 0.07, '#30303c', x, 1.0, 0, 14); ell(k, '#ff9a1a', x, 1.07, 0, 0.11, 0.1, 0.11, 16); }
  g.add(obj(k)); const s = decal(2.0, 0.3, stripes()); s.position.set(0, 0.8, 0.066); const s2 = decal(1.92, 0.15, stripes()); s2.position.set(0, 0.38, 0.056); g.add(s, s2); return g;
}
export function makeCart() { // a gelato cart: jump it
  const g = new THREE.Group(), k = new Kit(), [col, dk] = pick([['#37c8b4', '#1f9b8c'], ['#ff7fa8', '#e05484'], ['#4aa8ff', '#2a7fd8'], ['#ffc23a', '#e89a10']]);
  rb(k, 1.9, 0.62, 1.25, col, 0, 0.66, 0, 0.14); rb(k, 1.94, 0.12, 1.29, dk, 0, 0.42, 0, 0.05); rb(k, 1.98, 0.1, 1.33, '#ffffff', 0, 0.98, 0, 0.05);
  const F = ['#fff1cf', '#ff8fb4', '#7a4528', '#9be06a', '#ffd84a', '#ef3a55', '#b78cf0', '#ffffff'];
  for (let i = 0; i < 4; i++) for (const z of [-0.3, 0.3]) { const c = F[(i * 2 + (z > 0 ? 1 : 0)) % 8]; ell(k, c, -0.63 + i * 0.42, 1.06, z, 0.2, 0.16, 0.22, 16); ell(k, c, -0.6 + i * 0.42, 1.18, z, 0.12, 0.1, 0.13, 12); }
  for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) { k.add(new THREE.TorusGeometry(0.25, 0.06, 10, 22), '#2c2c38', x, 0.31, z); k.cyl(0.07, 0.07, 0.1, '#ffd23f', x, 0.31, z, 12, Math.PI / 2); for (let a = 0; a < 4; a++) cap(k, 0.016, 0.42, '#ffffff', x, 0.31, z, 0, 0, a * Math.PI / 4); }
  g.add(obj(k)); const s = decal(1.3, 0.34, signTex('GELATO', '#ffffff', '#e8323f', 256, 64)); s.position.set(0, 0.7, 0.632); g.add(s); return g;
}
export function makeArch() { // a big sign on two posts: roll under it
  const g = new THREE.Group(), k = new Kit();
  for (const x of [-1.06, 1.06]) { k.cyl(0.085, 0.085, 2.9, '#ffb51f', x, 1.45, 0, 14); for (const y of [0.5, 0.95]) k.cyl(0.09, 0.09, 0.2, '#30303c', x, y, 0, 14); k.cyl(0.2, 0.24, 0.14, '#30303c', x, 0.07, 0, 16); ell(k, '#ff5a3a', x, 2.95, 0, 0.13, 0.13, 0.13, 14); }
  rb(k, 2.24, 1.5, 0.16, '#1c50c8', 0, 2.02, 0, 0.09); rb(k, 2.08, 0.2, 0.2, '#ffffff', 0, 1.3, 0, 0.06);
  g.add(obj(k)); const s2 = decal(2.0, 0.17, stripes()); s2.position.set(0, 1.3, 0.108);
  const s = decal(1.95, 1.2, archT || (archT = canvasTex(512, 316, (c, w, h) => { c.strokeStyle = '#fff'; c.lineWidth = 12; c.beginPath(); c.roundRect(10, 10, w - 20, h - 20, 34); c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 86px "Arial Black",Impact,sans-serif'; c.fillText('GIÙ!', w / 2, 112); c.fillStyle = '#ffd23f'; for (const y of [150, 205]) { c.beginPath(); c.moveTo(w / 2 - 84, y); c.lineTo(w / 2, y + 48); c.lineTo(w / 2 + 84, y); c.lineTo(w / 2 + 84, y + 36); c.lineTo(w / 2, y + 88); c.lineTo(w / 2 - 84, y + 36); c.fill(); } }))); s.position.set(0, 2.12, 0.086); g.add(s, s2); return g;
}
let archT;
export function makeBarrels() { // wine barrels: jump them
  const k = new Kit();
  for (const [x, z] of [[-0.52, 0.08], [0.52, -0.08]]) {
    const g = new THREE.LatheGeometry([[0.001, 0], [0.38, 0], [0.4, 0.03], [0.46, 0.3], [0.48, 0.53], [0.46, 0.76], [0.4, 1.03], [0.35, 1.05], [0.34, 1.0], [0.001, 1.0]].map(p => new THREE.Vector2(...p)), 22); k.add(g, '#c27a3e', x, 0, z);
    for (const [y, r] of [[0.14, 0.432], [0.34, 0.472], [0.72, 0.472], [0.92, 0.432]]) k.add(new THREE.CylinderGeometry(r, r, 0.075, 22), '#4a4f66', x, y, z);
    ell(k, '#8c1f4a', x, 0.53, z + 0.47, 0.13, 0.13, 0.03, 16); ell(k, '#ffd23f', x, 0.53, z + 0.485, 0.08, 0.08, 0.03, 14);
  }
  return obj(k);
}
// A tram on its rails: go round it, or up the ramp and along the roof. Its face looks at you.
export const TRAM_H = 3.0, TRAM_L = 10.5;
const faceTex = {};
function face(c1, c2, on) { const key = c1 + on; return faceTex[key] || (faceTex[key] = canvasTex(512, 640, (g, w, h) => {
  const r = (x, y, a, b, q, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, a, b, q); g.fill(); };
  r(116, 26, 280, 68, 18, '#15182a'); g.fillStyle = '#ffc62a'; g.font = '900 46px "Arial Black",Impact,sans-serif'; g.textAlign = 'center'; g.fillText(pick(['DUOMO', 'CENTRO', 'PORTO', 'STAZIONE'].map(s => s)), 256, 77, 256);
  r(38, 112, 436, 236, 46, '#141a30'); const gl = g.createLinearGradient(0, 120, 0, 340); gl.addColorStop(0, '#5fb4ee'); gl.addColorStop(1, '#234a86'); r(52, 126, 194, 208, 34, gl); r(266, 126, 194, 208, 34, gl);
  g.save(); g.beginPath(); g.roundRect(52, 126, 194, 208, 34); g.roundRect(266, 126, 194, 208, 34); g.clip(); g.fillStyle = 'rgba(255,255,255,.35)'; for (const x of [80, 300]) { g.beginPath(); g.moveTo(x + 70, 126); g.lineTo(x + 122, 126); g.lineTo(x + 30, 334); g.lineTo(x - 22, 334); g.fill(); } g.restore();
  r(0, 384, 512, 62, 0, c2); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(256, 416, 58, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#7a3d00'; g.font = '900 72px "Arial Black",Impact,sans-serif'; g.fillText('D', 256, 443);
  for (const x of [86, 426]) { g.fillStyle = '#2a2f45'; g.beginPath(); g.arc(x, 512, 52, 0, 7); g.fill(); g.fillStyle = on ? '#fff7c4' : '#ffe9a0'; g.beginPath(); g.arc(x, 512, 40, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 10, 500, 16, 0, 7); g.fill(); }
  r(170, 492, 172, 16, 8, 'rgba(0,0,0,.35)'); r(170, 518, 172, 16, 8, 'rgba(0,0,0,.35)'); r(170, 544, 172, 16, 8, 'rgba(0,0,0,.35)');
})); }
export function makeTram(oncoming) {
  const g = new THREE.Group(), k = new Kit(), W = 2.16, H = TRAM_H, L = TRAM_L;
  const [c1, c2] = oncoming ? ['#ef3340', '#ffffff'] : pick([['#19a764', '#fff3d2'], ['#ff8a1f', '#fff3d2'], ['#2380ee', '#ffffff'], ['#f7c21f', '#e8472f'], ['#22b8c4', '#ffffff'], ['#a04ee0', '#ffe07a']]);
  rb(k, W, H - 0.62, L, c1, 0, 0.5 + (H - 0.62) / 2, 0, 0.26);
  rb(k, W + 0.05, 0.2, L - 0.3, c2, 0, 1.12, 0, 0.05);
  rb(k, W - 0.14, 0.24, L - 0.24, '#f2f4fa', 0, H - 0.11, 0, 0.1);                                      // the roof you run on
  for (let i = 0; i < 7; i++) rb(k, 1.3, 0.05, 0.75, i % 2 ? '#d9deea' : '#c9d0e0', 0, H + 0.0, -L / 2 + 1.2 + i * 1.35, 0.02);
  for (const s of [-1, 1]) { rb(k, 0.06, 1.08, L - 0.9, '#1a2138', s * (W / 2 - 0.005), 1.98, 0, 0.03); for (let i = 0; i < 6; i++) { rb(k, 0.05, 0.86, 1.3, i === 2 ? c2 : '#4fa3e2', s * (W / 2 + 0.015), 1.98, -L / 2 + 1.35 + i * 1.56, 0.025); if (i !== 2) rb(k, 0.03, 0.86, 0.2, '#a8dcff', s * (W / 2 + 0.035), 1.98, -L / 2 + 1.05 + i * 1.56, 0.012); } }
  rb(k, W - 0.12, 0.34, L - 0.5, '#343a50', 0, 0.42, 0, 0.08);                                           // skirt
  for (const z of [-L / 2 + 1.7, -L / 2 + 2.8, L / 2 - 2.8, L / 2 - 1.7]) for (const s of [-1, 1]) { k.cyl(0.33, 0.33, 0.14, '#23283a', s * 0.92, 0.34, z, 18, 0, 0, Math.PI / 2); k.cyl(0.16, 0.16, 0.17, '#c6ccd8', s * 0.93, 0.34, z, 12, 0, 0, Math.PI / 2); }
  for (const s of [-1, 1]) { rb(k, W - 0.3, 0.2, 0.22, '#ffb51f', 0, 0.44, s * (L / 2 + 0.03), 0.07); }
  g.add(obj(k)); const f = decal(1.86, 2.3, face(c1, c2, oncoming)); f.position.set(0, 1.62, L / 2 + 0.012); g.add(f);
  if (oncoming) for (const x of [-0.62, 0.62]) { const s = new THREE.Sprite(glowMat()); s.scale.setScalar(1.7); s.position.set(x, 0.95, L / 2 + 0.25); g.add(s); }
  return g;
}
export function makeRamp(BH, RL) { // a painted ramp up to a tram's roof
  const g = new THREE.Group(), k = new Kit(), len = Math.hypot(RL, BH), a = Math.atan2(BH, RL);
  rb(k, 1.96, 0.2, len, '#ffb51f', 0, BH / 2 - 0.08, 0, 0.07, a);
  for (const x of [-0.94, 0.94]) rb(k, 0.12, 0.3, len, '#e8323f', x, BH / 2, 0, 0.05, a);
  for (const x of [-0.8, 0.8]) for (const f of [0.12, 0.42, 0.7]) k.cyl(0.07, 0.07, BH * (1 - f) - 0.1, '#4a5170', x, BH * (1 - f) / 2, -RL / 2 + RL * f, 12);
  g.add(obj(k)); const t = decal(1.7, len - 0.3, chev()); t.rotation.x = -Math.PI / 2 + a; t.position.set(0, BH / 2 + 0.045, 0.02); g.add(t); return g;
}
let chevT; const chev = () => chevT || (chevT = canvasTex(256, 896, (g, w, h) => { g.fillStyle = '#ffffff'; for (let y = 40; y < h; y += 170) { g.beginPath(); g.moveTo(30, y + 90); g.lineTo(w / 2, y); g.lineTo(w - 30, y + 90); g.lineTo(w - 30, y + 148); g.lineTo(w / 2, y + 58); g.lineTo(30, y + 148); g.fill(); } }));

let haloT; const halo = () => haloT || (haloT = canvasTex(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.35, 'rgba(255,255,255,.4)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }));
const glowMat = (c = '#fff2b0', o = 0.9) => new THREE.SpriteMaterial({ map: halo(), color: c, opacity: o, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
export function makePower(kind) {
  const g = new THREE.Group(), k = new Kit();
  if (kind === 'espresso') { const cup = new THREE.LatheGeometry([[0.001, -0.17], [0.16, -0.17], [0.23, -0.08], [0.28, 0.16], [0.25, 0.17], [0.24, 0.1], [0.001, 0.1]].map(p => new THREE.Vector2(...p)), 24); k.add(cup, '#ffffff', 0, 0, 0); k.cyl(0.242, 0.242, 0.02, '#5a2e14', 0, 0.115, 0, 22); k.add(new THREE.TorusGeometry(0.1, 0.034, 10, 18), '#ffffff', 0.3, 0.02, 0); k.cyl(0.4, 0.3, 0.05, '#e8323f', 0, -0.2, 0, 26); for (let i = 0; i < 3; i++) ell(k, '#ffffff', -0.09 + i * 0.09, 0.32 + (i % 2) * 0.12, 0, 0.035, 0.11, 0.035, 10, 0, 0, i % 2 ? 0.4 : -0.4); }
  if (kind === 'iman') { k.add(new THREE.TorusGeometry(0.27, 0.1, 14, 26, Math.PI), '#ee2f3c', 0, 0.05, 0); for (const x of [-0.27, 0.27]) { k.cyl(0.1, 0.1, 0.14, '#ee2f3c', x, -0.02, 0, 16); k.cyl(0.103, 0.103, 0.16, '#eef2fa', x, -0.17, 0, 16); } }
  if (kind === 'tenis') for (const s of [-1, 1]) { const x = s * 0.17; ell(k, s < 0 ? '#19a55a' : '#ee2f3c', x, 0.02, 0.1, 0.125, 0.15, 0.17); ell(k, s < 0 ? '#19a55a' : '#ee2f3c', x, -0.04, -0.14, 0.125, 0.1, 0.18); rb(k, 0.28, 0.09, 0.6, '#ffffff', x, -0.14, -0.02, 0.04); for (let i = 0; i < 3; i++) ell(k, '#ffd23f', s * (0.32 + i * 0.03), 0.1 + i * 0.07, 0.14, 0.03, 0.05, 0.15 - i * 0.03, 10, 0.5); }
  if (kind === 'pizza') { const sl = new THREE.CylinderGeometry(0.72, 0.72, 0.1, 16, 1, false, -Math.PI / 6, Math.PI / 3); k.add(sl, '#ffce2e', 0, 0.36, 0, Math.PI / 2, 0, 0); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i / 6 - 0.5) * Math.PI / 3 + Math.PI; ell(k, i % 2 ? '#e89a3a' : '#f0a848', Math.cos(a) * 0.72, 0.36 - Math.sin(a) * -0.72 * 1, 0, 0.1, 0.09, 0.1, 12); } for (const [x, y] of [[0, -0.12], [-0.1, 0.1], [0.12, 0.08], [0, 0.26]]) for (const z of [-0.055, 0.055]) ell(k, '#e02c30', x, y, z, 0.075, 0.075, 0.02, 12); }
  const col = { espresso: '#ffb060', iman: '#ff8090', tenis: '#80ffb0', pizza: '#ffe060' }[kind];
  const m = k.mesh(MAT.toon); m.scale.setScalar(1.45); m.castShadow = true; g.add(m);
  const s = new THREE.Sprite(glowMat(col, 0.75)); s.scale.setScalar(3); s.renderOrder = 1; g.add(s);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.035, 8, 36), new THREE.MeshBasicMaterial({ color: col })); g.add(ring); g.userData.ring = ring; return g;
}
export function coinGeometry() { // a fat gold coin with a raised rim and a D on both sides
  const P = []; const add = (g, m) => { if (m) g.applyMatrix4(m); if (g.index) g = g.toNonIndexed(); P.push(g); };
  const d = new THREE.CylinderGeometry(0.35, 0.35, 0.07, 26); d.rotateX(Math.PI / 2); add(d);
  add(new THREE.TorusGeometry(0.345, 0.062, 8, 26));
  for (const s of [-1, 1]) { const b = new THREE.BoxGeometry(0.075, 0.36, 0.05); b.translate(-0.1 , 0, 0); const t = new THREE.TorusGeometry(0.142, 0.038, 6, 12, Math.PI); t.rotateZ(-Math.PI / 2); t.translate(-0.08, 0, 0); for (const q of [b, t]) { if (s < 0) q.rotateY(Math.PI); q.translate(0, 0, s * 0.045); add(q); } }
  return mergeGeometries(P, false);
}
