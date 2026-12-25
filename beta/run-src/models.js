// Everything you see, built from simple shapes: Dueck, the waiter, the obstacles, the buildings and the props.
import * as THREE from 'three';
import * as C from './cast.js';
import { Kit, canvasTex, rng, rr, ri, pick, chance, TAU } from './util.js';

export const MAT = {};
export function initMaterials() {
  MAT.v = new THREE.MeshLambertMaterial({ vertexColors: true });                          // most of the world
  // characters and obstacles: smooth, glossy like a toy, with a soft light round the edge
  const rim = m => { m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rimF=pow(1.0-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.0,1.0),3.0);outgoingLight+=(diffuseColor.rgb*.55+vec3(.16,.2,.28))*rimF*.75;
#include <opaque_fragment>`); }; return m; };
  MAT.vs = MAT.toon = rim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 }));
  MAT.toon2 = rim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0, side: THREE.DoubleSide }));
  MAT.glow = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });                // lamps, bulbs, candles
  MAT.cloth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });   // laundry and flags
  MAT.gold = new THREE.MeshStandardMaterial({ color: 0xffc81e, metalness: 0.15, roughness: 0.28, emissive: 0xd88400, emissiveIntensity: 0.55 });
  return MAT;
}

// Pose a person. ph: running phase, k: how much of each pose (run, jump, roll), t: time
export function pose(J, ph, run, air, tuck, idle, t) {
  const s = Math.sin(ph), c = Math.cos(ph);
  const legA = 0.95 * run, armA = 0.85 * run;
  // running
  let hL = s * legA, hR = -s * legA, kL = -Math.max(0, -c) * 1.5 * run - 0.15 * run, kR = -Math.max(0, c) * 1.5 * run - 0.15 * run;
  let aL = -s * armA, aR = s * armA, eL = 1.1 * run + 0.15, eR = 1.1 * run + 0.15, lean = 0.18 * run, bob = Math.abs(c) * 0.06 * run;
  // standing around
  if (idle > 0) { const b = Math.sin(t * 2) * 0.03; hL += 0; aL += b * idle; aR -= b * idle; lean += -0.02 * idle; eL += 0.1 * idle; eR += 0.1 * idle; }
  // in the air: knees up, arms out
  if (air > 0) { hL = hL * (1 - air) + 1.0 * air; hR = hR * (1 - air) + 0.25 * air; kL = kL * (1 - air) - 1.5 * air; kR = kR * (1 - air) - 0.6 * air; aL = aL * (1 - air) + 2.4 * air; aR = aR * (1 - air) + 2.2 * air; eL = eL * (1 - air) + 0.4 * air; eR = eR * (1 - air) + 0.5 * air; }
  // rolling: a tight ball
  if (tuck > 0) { hL = hL * (1 - tuck) + 2.0 * tuck; hR = hR * (1 - tuck) + 2.0 * tuck; kL = kL * (1 - tuck) - 2.3 * tuck; kR = kR * (1 - tuck) - 2.3 * tuck; aL = aL * (1 - tuck) + 1.2 * tuck; aR = aR * (1 - tuck) + 1.2 * tuck; eL = eL * (1 - tuck) + 1.6 * tuck; eR = eR * (1 - tuck) + 1.6 * tuck; lean = lean * (1 - tuck) + 0.9 * tuck; }
  J.hpL.rotation.x = hL; J.hpR.rotation.x = hR; J.knL.rotation.x = kL; J.knR.rotation.x = kR;
  J.shL.rotation.x = aL; J.shR.rotation.x = aR; J.elL.rotation.x = eL; J.elR.rotation.x = eR;
  J.shL.rotation.z = -0.12 - air * 0.5; J.shR.rotation.z = 0.12 + air * 0.5;
  J.chest.rotation.x = lean; J.chest.rotation.y = s * 0.15 * run; J.neck.rotation.x = -lean * 0.6;
  J.hips.position.y = J.hipY - bob - tuck * 0.15; J.hips.rotation.y = -s * 0.12 * run;
}

// ---------- obstacles ----------
const signTexCache = {};
export function signTex(text, bg, fg, w = 256, h = 64, style) {
  const key = text + bg + fg + w + h + (style || '');
  if (signTexCache[key]) return signTexCache[key];
  return (signTexCache[key] = canvasTex(w, h, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(5, 5, W - 10, H - 10);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = H * 0.56; g.font = `900 ${fs}px ${style === 'serif' ? 'Georgia,serif' : 'Arial Black,Arial,sans-serif'}`;
    while (g.measureText(text).width > W - 26 && fs > 8) { fs -= 2; g.font = `900 ${fs}px ${style === 'serif' ? 'Georgia,serif' : 'Arial Black,Arial,sans-serif'}`; }
    g.fillText(text, W / 2, H / 2 + 2);
  }));
}
function plane(w, h, tex) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: tex })); return m; }

export { makePerson, DUECK, WAITER, makeBarrier, makeCart, makeArch, makeBarrels, makePower, coinGeometry } from './cast.js';
export const BUS_H = 3.0, BUS_L = 10.5, RAMP_L = 5;
export const makeBus = oncoming => C.makeTram(oncoming);
export const makeRamp = () => C.makeRamp(BUS_H, RAMP_L);

// ---------- buildings ----------
export const WALLS = {
  centro: ['#ff9e4a', '#f2604a', '#ffd257', '#ff8a7a', '#5cc4d8', '#ffb86a', '#8ad48a', '#f7e0a8', '#ff7a9a', '#6fa8f0'],
  mercato: ['#ff9a3c', '#ffcf4a', '#f0644a', '#ffe09a', '#5ac8b4', '#ff8a6a'],
  notte: ['#6a5ad0', '#4a78d8', '#a05ac8', '#d0608c', '#3f8fb8', '#e0804a'],
};
const SIGNS = ['TRATTORIA', 'PIZZERIA', 'GELATERIA', 'PANETTERIA', 'FARMACIA', 'TABACCHI', 'MACELLERIA', 'CAFFÈ', 'ALIMENTARI', 'PASTICCERIA', 'OSTERIA', 'BAR SPORT', 'ENOTECA', 'FERRAMENTA', 'EDICOLA', 'LIBRERIA', 'SALUMERIA'];
const shade = (hex, f) => { const c = new THREE.Color(hex); c.multiplyScalar(f); return '#' + c.getHexString(); };
// a two- or three-storey building, its front facing +x (the street), occupying z from -w/2 to w/2
export function makeBuilding(w, floors, wall, theme, seed) {
  const R = rng(seed), g = new THREE.Group(), k = new Kit(), glow = new Kit();
  const H = floors * 3 + 0.6, D = 6, trim = R() < 0.5 ? '#fff6e6' : shade(wall, 0.65), dark = shade(wall, 0.75);
  k.box(D, H, w, wall, -D / 2, H / 2, 0);
  k.box(0.12, 0.7, w, dark, 0.06, 0.35, 0);                                         // base
  k.box(0.3, 0.3, w + 0.2, trim, 0.12, H - 0.15, 0);                               // cornice
  // the parapet: flat, stepped or with little arches
  const pt = Math.floor(R() * 3);
  if (pt === 0) k.box(0.25, 0.4, w, wall, -0.1, H + 0.2, 0);
  if (pt === 1) { k.box(0.25, 0.3, w, wall, -0.1, H + 0.15, 0); k.box(0.25, 0.45, w * 0.4, wall, -0.1, H + 0.5, 0); k.box(0.27, 0.08, w * 0.42, trim, -0.1, H + 0.74, 0); }
  if (pt === 2) { k.box(0.25, 0.25, w, wall, -0.1, H + 0.12, 0); for (let z = -w / 2 + 0.35; z < w / 2 - 0.2; z += 0.9) { k.box(0.25, 0.45, 0.45, wall, -0.1, H + 0.45, z); k.box(0.25, 0.2, 0.18, wall, -0.1, H + 0.75, z - 0.12); k.box(0.25, 0.2, 0.18, wall, -0.1, H + 0.75, z + 0.12); } }   // swallowtail battlements
  if (pt !== 2 && R() < 0.6) { // a tiled roof overhang
    for (let i = 0; i < Math.floor(w / 0.35); i++) k.cyl(0.1, 0.1, 1.0, '#f0623a', 0.25, H + 0.05, -w / 2 + 0.2 + i * 0.35, 6, 0, 0, Math.PI / 2 - 0.35);
  }
  k.box(0.18, H, 0.3, trim, 0.06, H / 2, -w / 2 + 0.15); k.box(0.18, H, 0.3, trim, 0.06, H / 2, w / 2 - 0.15);  // pilasters
  // the ground floor: a door and a shop window, or two windows
  const dz = (R() - 0.5) * (w - 2.6);
  k.box(0.1, 2.3, 1.2, '#a0522a', 0.02, 1.15, dz); k.box(0.14, 0.12, 1.5, trim, 0.06, 2.36, dz);
  k.cyl(0.6, 0.6, 0.12, trim, 0.06, 2.36, dz, 12, 0, 0, Math.PI / 2);               // arch over the door
  k.box(0.12, 0.1, 0.2, '#d9b04a', 0.12, 1.1, dz + 0.4);                            // handle
  const shop = R() < 0.7 && w > 4.5;
  if (shop) { const [a1] = [pick(['#ee2f3c', '#19a55a', '#2380ee', '#ff8a1f'])], n = 9, aw = Math.min(3.6, w - 0.8); for (let i = 0; i < n; i++) { const z = dz - aw / 2 + (i + 0.5) * aw / n, c = i % 2 ? '#ffffff' : a1; k.box(1.25, 0.07, aw / n, c, 0.66, 2.35, z, 0, 0, -0.42); k.cyl(aw / n / 2, aw / n / 2, 0.06, c, 1.24, 2.08, z, 12, 0, 0, Math.PI / 2); } }
  const winZ = []; for (let z = -w / 2 + 1.2; z < w / 2 - 0.9; z += 1.9) winZ.push(z);
  for (let f = 0; f < floors; f++) {
    const y = f * 3 + 1.55;
    for (const z of winZ) {
      if (f === 0 && Math.abs(z - dz) < 1.4) continue;
      const lit = theme === 'notte' && R() < 0.6;
      (lit ? glow : k).box(0.06, 1.25, 0.85, lit ? '#ffcf73' : '#3a78b0', 0.03, y + 0.1, z);
      k.box(0.12, 0.1, 1.05, trim, 0.06, y + 0.78, z); k.box(0.16, 0.08, 1.1, trim, 0.08, y - 0.56, z);
      if (R() < 0.6) { const sc = pick(['#1f9a55', '#2a78c8', '#e84a4a', '#18a0a0', '#ffffff']); k.box(0.06, 1.25, 0.32, sc, 0.12, y + 0.1, z - 0.62); k.box(0.06, 1.25, 0.32, sc, 0.12, y + 0.1, z + 0.62); }
      if (f > 0 && R() < 0.5) { // a little iron balcony with flower pots
        k.box(0.6, 0.08, 1.3, '#555', 0.32, y - 0.62, z);
        for (let b = 0; b < 7; b++) k.box(0.025, 0.55, 0.025, '#1b1b1b', 0.6, y - 0.32, z - 0.6 + b * 0.2);
        k.box(0.04, 0.04, 1.3, '#1b1b1b', 0.6, y - 0.05, z);
        for (const pz of [-0.35, 0.35]) { k.cyl(0.1, 0.07, 0.16, '#f0623a', 0.35, y - 0.5, z + pz, 8); k.sph(0.13, pick(['#d81e3a', '#ff5a7a', '#ffffff', '#e8305a']), 0.35, y - 0.36, z + pz, 1, 0.8, 1, 8); }   // geraniums
      } else if (f > 0 && R() < 0.4) { k.box(0.3, 0.18, 0.9, '#f0623a', 0.25, y - 0.5, z); for (let i = 0; i < 4; i++) k.sph(0.1, pick(['#e8305a', '#ffffff', '#ff7ab6']), 0.28, y - 0.36, z - 0.33 + i * 0.22, 1, 1, 1, 6); }
    }
  }
  // ivy and wisteria climbing a corner
  if (R() < 0.35) { const z0 = (R() < 0.5 ? -1 : 1) * (w / 2 - 0.6); for (let i = 0; i < 14; i++) k.sph(rr(0.2, 0.38), pick(['#3fae48', '#55c258', '#36983e', '#c98af0', '#b070e8']), 0.2, H - 0.3 - R() * H * 0.55, z0 + (R() - 0.5) * 1.2, 0.6, 1, 1, 6); }
  const m = k.mesh(MAT.v); m.receiveShadow = false; g.add(m);
  if (glow.parts.length) g.add(glow.mesh(MAT.glow));
  if (shop) { const s = plane(Math.min(3.2, w - 1.2), 0.6, signTex(SIGNS[Math.floor(R() * SIGNS.length)], pick(['#fff6e6', '#1f3b2a', '#7a1f2b', '#fef3c7']), pick(['#b3262a', '#2e6b3a', '#d9b04a', '#1f3b2a']), 320, 64, R() < 0.5 ? 'serif' : '')); s.rotation.y = Math.PI / 2; s.position.set(0.16, 2.98, dz); g.add(s); }
  return { g, H };
}
// ---------- props along the sidewalks ----------
export function makeLamp() {
  const k = new Kit(), gl = new Kit();
  k.cyl(0.07, 0.1, 4.2, '#1d1d1d', 0, 2.1, 0, 8); k.cyl(0.2, 0.22, 0.3, '#1d1d1d', 0, 0.15, 0, 8);
  k.box(0.9, 0.06, 0.06, '#1d1d1d', 0.45, 4.1, 0); k.cone(0.24, 0.25, '#1d1d1d', 0.85, 4.05, 0, 4, 0, Math.PI / 4, 0);
  gl.box(0.26, 0.32, 0.26, '#ffe2a0', 0.85, 3.78, 0); k.box(0.3, 0.05, 0.3, '#1d1d1d', 0.85, 3.6, 0);
  const g = new THREE.Group(); g.add(k.mesh(MAT.v), gl.mesh(MAT.glow)); return g;
}
// a lemon tree in a terracotta pot
export function makeLemonPot() {
  const k = new Kit(); k.cyl(0.38, 0.28, 0.55, '#e8703a', 0, 0.27, 0, 12); k.cyl(0.4, 0.4, 0.08, '#f58a50', 0, 0.55, 0, 12);
  k.cyl(0.05, 0.06, 0.8, '#6b4a2e', 0, 0.95, 0, 6); k.sph(0.5, '#3aa845', 0, 1.6, 0, 1, 0.9, 1, 10); k.sph(0.35, '#56c054', 0.2, 1.85, 0.1, 1, 1, 1, 8);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.45 + (i % 2) * 0.05; k.sph(0.07, '#f5d020', Math.cos(a) * r, 1.45 + (i % 3) * 0.17, Math.sin(a) * r, 1, 1.3, 1, 6); }
  return k.mesh(MAT.v);
}
// a stone pine, the Roman umbrella tree
export function makePine() {
  const k = new Kit(), h = rr(6.5, 9), lean = rr(-0.15, 0.15);
  k.cyl(0.16, 0.24, h, '#7a5a42', Math.sin(lean) * h / 2, h / 2, 0, 8, 0, 0, -lean);
  const tx = Math.sin(lean) * h;
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.sph(rr(1.2, 1.7), i % 2 ? '#33953f' : '#4cb04a', tx + Math.cos(a) * 1.4, h + rr(-0.1, 0.3), Math.sin(a) * 1.4, 1, 0.55, 1, 14); }
  k.sph(1.7, '#42a545', tx, h + 0.45, 0, 1.2, 0.6, 1.2, 16);
  return k.mesh(MAT.v);
}
export function makeBench() {
  const k = new Kit(); k.box(0.5, 0.08, 1.8, '#2e6b3a', 0, 0.48, 0); k.box(0.08, 0.5, 1.8, '#2e6b3a', -0.24, 0.8, 0);
  for (const z of [-0.75, 0.75]) { k.box(0.5, 0.45, 0.08, '#222', 0, 0.23, z); }
  return k.mesh(MAT.v);
}
// a market stall: striped awning, crates of tomatoes, lemons, aubergines...
export function makeStall(seed) {
  const R = rng(seed), k = new Kit(), w = 3.2, [a, b] = pick([['#2e8b3a', '#fff'], ['#d81e1e', '#fff'], ['#1f5fa0', '#fff'], ['#e8a020', '#fff'], ['#7a2a2a', '#f4e8c8']]);
  for (const [x, z] of [[-0.9, -w / 2 + 0.1], [-0.9, w / 2 - 0.1], [0.9, -w / 2 + 0.1], [0.9, w / 2 - 0.1]]) k.box(0.08, 2.4, 0.08, '#6b4426', x, 1.2, z);
  for (let i = 0; i < 8; i++) k.box(2.3, 0.08, w / 8, i % 2 ? a : b, 0.1, 2.45, -w / 2 + w / 16 + i * w / 8, 0, 0, -0.18);
  for (let i = 0; i < 8; i++) k.cone(w / 16, 0.25, i % 2 ? a : b, 1.25, 2.2, -w / 2 + w / 16 + i * w / 8, 3, Math.PI, 0, 0);
  k.box(1.6, 0.9, w - 0.3, '#8a5a32', 0, 0.45, 0); k.box(1.7, 0.06, w - 0.2, '#a87444', 0, 0.92, 0);
  const goods = [['#d81e1e', 0.13], ['#f5d020', 0.12], ['#ff8a1a', 0.14], ['#4a2a6a', 0.14], ['#7aa83a', 0.12], ['#f4f1e8', 0.11], ['#6a1a3a', 0.08]];
  for (let c = 0; c < 4; c++) { const [col, r] = goods[Math.floor(R() * goods.length)], z0 = -w / 2 + 0.6 + c * (w - 1) / 3; k.box(0.6, 0.12, 0.6, '#c49a5a', 0.3, 1.0, z0);
    for (let i = 0; i < 7; i++) k.sph(r, col, 0.3 + (R() - 0.5) * 0.4, 1.12 + (i > 4 ? r * 1.4 : 0), z0 + (R() - 0.5) * 0.4, 1, 1, 1, 7); }
  // strings of peperoncini and garlic hanging from the front
  for (const z of [-0.8, 0.8]) for (let i = 0; i < 6; i++) k.sph(0.07, z < 0 ? '#c81e1e' : '#f2eee0', 1.15, 2.05 - i * 0.14, z, 0.8, 1.3, 0.8, 6);
  if (R() < 0.5) k.box(0.05, 0.4, 0.7, '#f4e8c8', 1.2, 1.55, 0);   // a price board
  return k.mesh(MAT.v);
}
// a café table under a parasol, with two chairs (and a candle at night)
export function makeCafe(night) {
  const k = new Kit(), gl = new Kit(), col = pick(['#f4f1e8', '#2e6b3a', '#d8c8a0', '#7a2a2a']);
  k.cyl(0.42, 0.42, 0.04, '#f4f4f4', 0, 0.75, 0, 14); k.cyl(0.04, 0.04, 0.75, '#333', 0, 0.37, 0, 6); k.cyl(0.25, 0.25, 0.03, '#333', 0, 0.02, 0, 10);
  for (const z of [-0.65, 0.65]) { k.box(0.42, 0.04, 0.42, '#6b4a2e', 0, 0.45, z); k.box(0.42, 0.45, 0.04, '#6b4a2e', 0, 0.68, z + (z > 0 ? 0.2 : -0.2)); for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) k.box(0.03, 0.45, 0.03, '#4a3020', dx, 0.22, z + dz); }
  k.cyl(0.03, 0.03, 2.2, '#ddd', 0, 1.1, 0, 6); k.cone(1.1, 0.45, col, 0, 2.3, 0, 8); k.cone(1.12, 0.06, '#fff', 0, 2.06, 0, 8);
  k.cyl(0.04, 0.04, 0.12, '#ffffff', 0.1, 0.83, 0.05, 6); k.cyl(0.05, 0.03, 0.06, '#ffffff', -0.12, 0.8, -0.08, 8);   // a glass and a little cup
  if (night) { k.cyl(0.04, 0.04, 0.12, '#f4f1e8', 0, 0.83, -0.15, 6); gl.sph(0.04, '#ffcf3a', 0, 0.93, -0.15, 0.7, 1.4, 0.7, 6); }
  const g = new THREE.Group(); g.add(k.mesh(MAT.v)); if (night) g.add(gl.mesh(MAT.glow)); return g;
}
// a parked Vespa
export function makeVespa() {
  const k = new Kit(), col = pick(['#9ed9c8', '#d81e1e', '#f4f1e8', '#f5d020', '#1f5fa0', '#9aa0a8']);
  for (const z of [-0.55, 0.55]) { k.add(new THREE.TorusGeometry(0.2, 0.07, 6, 14), '#1b1b1b', 0, 0.22, z, 0, Math.PI / 2, 0); k.cyl(0.08, 0.08, 0.12, '#bbb', 0, 0.22, z, 8, 0, 0, Math.PI / 2); }
  k.sph(0.36, col, 0, 0.45, 0.4, 0.75, 0.75, 1.1, 10);                // the round rear body
  k.box(0.3, 0.1, 0.7, col, 0, 0.32, -0.05);                            // floorboard
  k.box(0.32, 0.7, 0.12, col, 0, 0.6, -0.45, -0.25, 0, 0);              // leg shield
  k.sph(0.22, col, 0, 0.42, -0.6, 0.7, 0.7, 1, 8);                       // front mudguard
  k.cyl(0.04, 0.04, 0.5, '#888', 0, 0.95, -0.52, 6, -0.25, 0, 0); k.box(0.7, 0.05, 0.05, '#888', 0, 1.18, -0.58); k.sph(0.08, '#fff6c0', 0, 1.12, -0.66, 1, 1, 1, 8);
  k.box(0.3, 0.1, 0.55, '#3a2a1e', 0, 0.85, 0.35);                      // seat
  return k.mesh(MAT.v);
}
// the Tuscan hills
export function makeCypress() {
  const k = new Kit(), h = rr(5, 9), c = pick(['#2f8f45', '#38a04c', '#278040']);
  k.cyl(0.12, 0.16, 0.8, '#5a4030', 0, 0.4, 0, 6);
  const g = new THREE.SphereGeometry(0.85, 16, 14); g.scale(1, h / 1.8, 1); k.add(g, c, 0, h / 2 + 0.5, 0);
  return k.mesh(MAT.v);
}
export function makeOlive() {
  const k = new Kit();
  k.cyl(0.12, 0.2, 1.4, '#6a5a48', 0, 0.7, 0, 7, 0, 0, 0.2); k.cyl(0.08, 0.1, 0.9, '#6a5a48', -0.3, 1.5, 0, 6, 0, 0, 0.6); k.cyl(0.08, 0.1, 0.9, '#6a5a48', 0.25, 1.5, 0.1, 6, 0, 0, -0.5);
  for (let i = 0; i < 6; i++) k.sph(rr(0.5, 0.75), pick(['#7fc06a', '#6ab05a', '#95d07c']), rr(-0.8, 0.8), rr(1.8, 2.4), rr(-0.6, 0.6), 1, 0.8, 1, 14);
  return k.mesh(MAT.v);
}
export function makeHay() {
  const k = new Kit(); for (let i = 0; i < ri(1, 3); i++) k.cyl(0.65, 0.65, 1.1, '#ffcf4a', rr(-1, 1), 0.65, i * 1.5, 14, 0, 0, Math.PI / 2);
  return k.mesh(MAT.v);
}
// a row of vines on posts
export function makeVines(len) {
  const k = new Kit();
  for (let r = 0; r < 4; r++) { const x = r * 2.2; for (let z = -len / 2 + 0.5; z < len / 2; z += 0.95) k.sph(0.62, ((z * 2 | 0) & 1) ? '#58b840' : '#6ccb4c', x, 0.95, z, 0.7, 0.95, 1, 10); for (let z = -len / 2; z <= len / 2; z += 3) k.box(0.07, 1.4, 0.07, '#6b4a2e', x, 0.7, z); for (let i = 0; i < len / 1.5; i++) k.sph(0.09, '#5a2a5a', x + rr(-0.28, 0.28), 0.45, rr(-len / 2, len / 2), 1, 1.3, 1, 5); }
  return k.mesh(MAT.v);
}
// a farmhouse with a proper pitched tile roof (gable walls closing both ends), chunky trim and green shutters: bright and clean, cartoon style
export function makeCasale(seed) {
  const R = rng(seed), k = new Kit(), w = 6.5 + R() * 4, h = 3.6 + R() * 2.4, d = 5.4;
  const wall = pick(['#ecc690', '#e6b67c', '#f0d2a0', '#e8bf8c']), quoin = '#f7e6c4', base = '#b98a5a', tile = pick(['#d4552e', '#c94c2a', '#dc6436']), tile2 = shade(tile, 0.86), trim = '#f7ecd8';
  k.box(d, h, w, wall, -d / 2, h / 2, 0);                                                         // the house
  k.box(d + 0.12, 0.55, w + 0.12, base, -d / 2, 0.27, 0);                                          // stone plinth
  for (const z of [-w / 2, w / 2]) for (let y = 0.8; y < h - 0.2; y += 0.7) k.box(0.14, 0.32, (y / 0.7 | 0) % 2 ? 0.5 : 0.8, quoin, 0.04, y, z - Math.sign(z) * 0.2);   // corner stones
  for (let i = 0; i < 8; i++) k.box(0.05, rr(0.2, 0.3), rr(0.35, 0.6), shade(wall, 0.9), 0.01, rr(0.9, h - 0.4), rr(-w / 2 + 0.8, w / 2 - 0.8));   // a few stones showing
  // the roof: gable walls under two sloping tile slabs meeting at a ridge along the house
  const rh = 1.5 + R() * 0.5, th = Math.atan2(rh, d / 2), L = Math.hypot(d / 2, rh) + 0.55;
  const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(-d, 0); tri.lineTo(-d / 2, rh); tri.closePath();
  const gab = new THREE.ExtrudeGeometry(tri, { depth: w, bevelEnabled: false }); gab.translate(0, h, -w / 2); k.add(gab, wall);
  for (const sd of [1, -1]) {               // sd 1: the slope facing the street, -1: the back
    const cx = -d / 2 + sd * (d / 4 + 0.12), cy = h + rh / 2 + 0.16;
    k.box(L, 0.24, w + 0.7, sd > 0 ? tile : tile2, cx, cy, 0, 0, 0, -sd * th);
    for (let r = 0; r < 5; r++) { const f = (r + 0.5) / 5 - 0.5, x = cx + Math.cos(th) * f * L * sd, y = cy + 0.14 - Math.sin(th) * f * L; k.box(0.08, 0.1, w + 0.7, shade(tile, 0.78), x, y, 0, 0, 0, -sd * th); }   // rows of tiles
  }
  k.cyl(0.17, 0.17, w + 0.8, shade(tile, 0.8), -d / 2, h + rh + 0.2, 0, 8, Math.PI / 2);         // ridge tiles
  k.box(0.22, 0.16, w + 0.1, trim, 0.06, h - 0.05, 0);                                             // eave trim
  // the door, under a stone arch, with a lamp and two pots
  const dz = (R() - 0.5) * (w - 3.4);
  k.box(0.16, 2.5, 1.5, quoin, 0.04, 1.25 + 0.3, dz); k.box(0.1, 2.2, 1.1, '#7a4a26', 0.1, 1.4, dz);
  for (let i = 0; i < 3; i++) k.box(0.11, 2.1, 0.04, '#5e3818', 0.11, 1.4, dz - 0.33 + i * 0.33);
  k.box(0.2, 0.25, 0.2, '#2a2a2a', 0.18, 2.95, dz + 0.95); k.box(0.16, 0.16, 0.16, '#ffd98a', 0.24, 2.85, dz + 0.95);
  for (const pz of [-1, 1]) { k.cyl(0.24, 0.18, 0.4, '#c0603a', 0.45, 0.2, dz + pz * 1.05, 10); k.sph(0.3, '#3f8a3a', 0.45, 0.6, dz + pz * 1.05, 1, 0.9, 1, 8); }
  // windows: white frames, green shutters, red geraniums in a box under each
  const winZ = []; for (let z = -w / 2 + 1.3; z < w / 2 - 1.1; z += 2.1) if (Math.abs(z - dz) > 1.5) winZ.push(z);
  const rows = h > 4.6 ? [1.75, h - 1.15] : [1.9];
  for (const z of winZ) for (const y of rows) {
    k.box(0.14, 1.2, 0.95, trim, 0.05, y, z); k.box(0.08, 1.0, 0.75, '#2e4a5e', 0.1, y, z); k.box(0.1, 0.06, 0.75, trim, 0.12, y, z); k.box(0.1, 1.0, 0.05, trim, 0.12, y, z);
    for (const sd of [-1, 1]) { k.box(0.08, 1.1, 0.42, '#3f8a4a', 0.12, y, z + sd * 0.7); k.box(0.09, 0.05, 0.36, '#347a3e', 0.16, y + 0.3, z + sd * 0.7); k.box(0.09, 0.05, 0.36, '#347a3e', 0.16, y - 0.3, z + sd * 0.7); }
    k.box(0.3, 0.2, 0.9, '#8a5a32', 0.2, y - 0.7, z); for (let i = 0; i < 4; i++) k.sph(0.12, i % 2 ? '#e8303a' : '#ff6a7a', 0.25, y - 0.52, z - 0.33 + i * 0.22, 1, 0.9, 1, 6);
  }
  // the chimney, sitting on the back slope
  const chz = w / 2 - 1.2, chx = -d * 0.7; k.box(0.6, 1.6, 0.6, wall, chx, h + rh * 0.6 + 0.4, chz); k.box(0.8, 0.14, 0.8, shade(tile, 0.75), chx, h + rh * 0.6 + 1.25, chz);
  return k.mesh(MAT.v);
}

// ---------- strung across the street ----------
// washing on a line, little tricolour flags, or string lights
export function makeBanner(kind, width) {
  const k = new Kit(), half = width / 2, sag = 0.7, y0 = rr(6.2, 7.2);
  const curve = x => y0 - sag * (1 - (x / half) ** 2);
  const line = new Kit();
  for (let x = -half; x < half; x += 0.5) line.box(0.52, 0.015, 0.015, kind === 'luci' ? '#222' : '#eee', x + 0.25, curve(x + 0.25) + (kind === 'luci' ? 0.3 : 0), 0, 0, 0, Math.atan2(curve(x + 0.5) - curve(x), 0.5));
  if (kind === 'panni') { // washing day: shirts, towels, sheets and socks
    const cols = ['#ffffff', '#f4f1e8', '#9ec8e8', '#f7b6c8', '#d81e1e', '#2e8b3a', '#f5d020', '#1f5fa0', '#e8e0d0'];
    for (let x = -half + 0.5; x < half - 0.4;) {
      const y = curve(x), t = Math.random(), c = pick(cols);
      if (t < 0.35) { k.box(0.5, 0.55, 0.02, c, x + 0.25, y - 0.3, 0); k.box(0.22, 0.2, 0.02, c, x - 0.05, y - 0.12, 0, 0, 0, 0.6); k.box(0.22, 0.2, 0.02, c, x + 0.55, y - 0.12, 0, 0, 0, -0.6); x += 0.8; }   // a shirt
      else if (t < 0.6) { k.box(0.55, 0.8, 0.02, c, x + 0.27, y - 0.4, 0); k.box(0.55, 0.06, 0.025, pick(cols), x + 0.27, y - 0.7, 0); x += 0.7; }                                              // a towel
      else if (t < 0.75) { k.box(0.95, 0.75, 0.02, c, x + 0.48, y - 0.38, 0); x += 1.1; }                                                                                                       // a sheet
      else { k.box(0.1, 0.3, 0.02, c, x + 0.05, y - 0.15, 0); k.box(0.1, 0.3, 0.02, c, x + 0.22, y - 0.15, 0); x += 0.45; }                                                                  // socks
      k.box(0.04, 0.07, 0.04, '#c8a070', x - 0.1, y, 0);   // peg
    }
    const g = new THREE.Group(), m = k.mesh(MAT.cloth); g.add(m, line.mesh(MAT.v)); g.userData.sway = m; return g;
  }
  if (kind === 'bandiere') { // little green, white and red flags
    const cols = ['#2e8b3a', '#ffffff', '#d81e1e'];
    let i = 0; for (let x = -half + 0.4; x < half - 0.3; x += 0.55, i++) { const y = curve(x), sh = new THREE.Shape(); sh.moveTo(-0.22, 0); sh.lineTo(0.22, 0); sh.lineTo(0, -0.5); sh.lineTo(-0.22, 0); k.add(new THREE.ShapeGeometry(sh), cols[i % 3], x, y, 0, 0, 0, Math.atan2(curve(x + 0.1) - y, 0.1) * 0.6); }
    const g = new THREE.Group(), m = k.mesh(MAT.cloth); g.add(m, line.mesh(MAT.v)); g.userData.sway = m; return g;
  }
  const gl = new Kit();
  for (let x = -half + 0.3; x < half; x += 0.7) gl.sph(0.09, pick(['#ffe08a', '#ffd06a', '#fff0c0', '#ffc070']), x, curve(x) + 0.18, 0, 1, 1.25, 1, 6);
  const g = new THREE.Group(); g.add(line.mesh(MAT.v), gl.mesh(MAT.glow)); return g;
}
