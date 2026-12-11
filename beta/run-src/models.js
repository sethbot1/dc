// Everything you see, built from simple shapes: Dueck, the waiter, the obstacles, the buildings and the props.
import * as THREE from 'three';
import { Kit, canvasTex, rng, rr, ri, pick, chance, TAU } from './util.js';

export const MAT = {};
export function initMaterials() {
  MAT.v = new THREE.MeshLambertMaterial({ vertexColors: true });                          // most of the world
  MAT.vs = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05 }); // characters and obstacles
  MAT.glow = new THREE.MeshBasicMaterial({ vertexColors: true, fog: true });                // lamps, bulbs, candles
  MAT.cloth = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });   // laundry and flags
  MAT.gold = new THREE.MeshStandardMaterial({ color: 0xffcf30, metalness: 0.35, roughness: 0.32, emissive: 0xa06800, emissiveIntensity: 0.75 });
  return MAT;
}

// ---------- people ----------
// A person with joints: hips, a spine, a head, two arms (shoulder, elbow) and two legs (hip, knee).
// Faces -z (the way they run). The camera sees their back.
function limb(len, rTop, rBot, color, extra) {
  const k = new Kit(); k.cyl(rTop, rBot, len, color, 0, -len / 2, 0, 9); if (extra) extra(k, len); return k.mesh(MAT.vs);
}
export function makePerson(o) {
  const root = new THREE.Group(), spin = new THREE.Group(), body = new THREE.Group();
  root.add(spin); spin.position.y = 0.7; spin.add(body); body.position.y = -0.7;
  const J = { root, spin, body };
  const hips = new THREE.Group(); hips.position.y = 0.95; body.add(hips); J.hips = hips;
  const pel = new Kit(); pel.box(0.36 * o.w, 0.22, 0.24 * o.w, o.pants, 0, -0.02, 0);
  pel.box(0.38 * o.w, 0.06, 0.26 * o.w, o.belt, 0, 0.08, 0);                       // belt
  if (o.buckle) pel.box(0.09, 0.06, 0.02, o.buckle, 0, 0.08, -0.135 * o.w);
  hips.add(pel.mesh(MAT.vs));
  // spine and chest
  const chest = new THREE.Group(); chest.position.y = 0.1; hips.add(chest); J.chest = chest;
  const t = new Kit(), tw = 0.42 * o.w, td = 0.25 * o.w;
  t.box(tw, 0.52, td, o.shirt, 0, 0.27, 0);
  if (o.belly) t.sph(0.17 * o.w, o.shirt, 0, 0.17, -0.03, 1.15, 0.9, 0.8);
  if (o.trim) { t.box(tw + 0.01, 0.05, td + 0.01, o.trim, 0, 0.03, 0); t.box(0.03, 0.5, 0.01, o.trim2 || o.trim, 0, 0.28, -td / 2 - 0.004); }
  if (o.vest) { // a black vest, open over the shirt at the front
    const vw = tw + 0.04, vd = td + 0.04;
    t.box(vw, 0.46, 0.03, o.vest, 0, 0.27, vd / 2);                                 // back panel
    t.box(vw * 0.36, 0.46, 0.03, o.vest, -vw * 0.32, 0.27, -vd / 2);               // front left
    t.box(vw * 0.36, 0.46, 0.03, o.vest, vw * 0.32, 0.27, -vd / 2);                // front right
    t.box(0.03, 0.46, vd, o.vest, -vw / 2, 0.27, 0); t.box(0.03, 0.46, vd, o.vest, vw / 2, 0.27, 0);
    for (let i = 0; i < 3; i++) t.sph(0.012, '#777', vw * 0.15, 0.38 - i * 0.09, -vd / 2 - 0.02, 1, 1, 1, 6);  // buttons
    t.box(0.08, 0.02, 0.01, '#333', -vw * 0.3, 0.36, -vd / 2 - 0.02);             // pocket
  }
  if (o.bandana) { t.add(new THREE.TorusGeometry(0.11, 0.035, 6, 14), o.bandana, 0, 0.55, 0, Math.PI / 2); t.cone(0.07, 0.12, o.bandana, 0, 0.47, -0.12, 4, Math.PI, 0, 0); }
  t.cyl(0.06, 0.07, 0.08, o.skin, 0, 0.56, 0, 8);                                  // neck
  chest.add(t.mesh(MAT.vs));
  if (o.back) { // the name and number on the back of the jersey
    const tex = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; if (o.back[1]) { g.font = '900 26px Arial Black,Arial,sans-serif'; g.fillText(o.back[0], w / 2, 34); g.font = '900 72px Arial Black,Arial,sans-serif'; g.fillText(o.back[1], w / 2, 108); } else { g.font = '900 30px Arial Black,Arial,sans-serif'; g.fillText(o.back[0], w / 2, 52); g.fillStyle = o.back[2]; g.fillRect(14, 64, w - 28, 6); } });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    p.position.set(0, 0.3, td / 2 + 0.006); chest.add(p);
  }
  // head
  const neck = new THREE.Group(); neck.position.y = 0.6; chest.add(neck); J.neck = neck;
  const h = new Kit();
  h.sph(0.135, o.skin, 0, 0.13, 0, 0.95, 1.08, 1);
  h.sph(0.03, o.skin, -0.13, 0.12, 0, 0.6, 1, 1, 6); h.sph(0.03, o.skin, 0.13, 0.12, 0, 0.6, 1, 1, 6);       // ears
  h.sph(0.025, o.skin, 0, 0.1, -0.135, 1, 1, 1.2, 6);                                                        // nose
  h.sph(0.017, '#fff', -0.045, 0.15, -0.118, 1, 1, 0.6, 6); h.sph(0.017, '#fff', 0.045, 0.15, -0.118, 1, 1, 0.6, 6);
  h.sph(0.01, '#2a1a10', -0.045, 0.15, -0.128, 1, 1, 1, 6); h.sph(0.01, '#2a1a10', 0.045, 0.15, -0.128, 1, 1, 1, 6);
  h.box(0.05, 0.012, 0.01, o.hair, -0.048, 0.185, -0.122, 0, 0, 0.12); h.box(0.05, 0.012, 0.01, o.hair, 0.048, 0.185, -0.122, 0, 0, -0.12);
  if (o.mustache) { h.box(0.1, 0.022, 0.02, o.hair, 0, 0.072, -0.135); h.box(0.025, 0.04, 0.02, o.hair, -0.05, 0.055, -0.128); h.box(0.025, 0.04, 0.02, o.hair, 0.05, 0.055, -0.128); }
  h.box(0.06, 0.012, 0.01, '#8a3a2a', 0, 0.04, -0.13);                                                       // mouth
  if (o.bald) h.sph(0.14, o.hair, 0, 0.1, 0.045, 1.0, 0.55, 0.88, 12);                                       // a fringe round the back
  else h.sph(0.14, o.hair, 0, 0.19, 0.03, 1.0, 0.7, 0.95, 12);                                                // hair on top, the face stays clear
  if (o.tousled) { for (const [x, y, z, r] of [[-0.07, 0.27, -0.06, 0.06], [0.02, 0.29, -0.08, 0.065], [0.08, 0.26, -0.04, 0.055], [-0.02, 0.3, 0.03, 0.07], [0.07, 0.27, 0.06, 0.06], [-0.08, 0.25, 0.05, 0.06]]) h.sph(r, o.hair, x, y, z, 1, 0.8, 1, 8); h.box(0.2, 0.04, 0.04, o.hair, 0, 0.245, -0.11, 0.3, 0, 0); }
  if (o.shades) { h.box(0.2, 0.04, 0.02, '#111', 0, 0.15, -0.13); }
  if (o.hat) { // a straw sombrero vaquero
    h.cyl(0.29, 0.3, 0.025, o.hat, 0, 0.23, 0, 18);
    h.add(new THREE.TorusGeometry(0.29, 0.02, 6, 20), o.hat, 0, 0.245, 0, Math.PI / 2);
    h.cyl(0.13, 0.15, 0.17, o.hat, 0, 0.32, 0, 14);
    h.cyl(0.152, 0.152, 0.04, o.hatband, 0, 0.26, 0, 14);
    h.box(0.03, 0.05, 0.03, o.hatband2 || '#e0c23a', 0.0, 0.26, -0.15);
    h.box(0.18, 0.03, 0.04, o.hat2 || o.hat, 0, 0.405, 0);                                                    // the pinch on top
  }
  neck.add(h.mesh(MAT.vs));
  // arms
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * (tw / 2 + 0.06), 0.5, 0); chest.add(sh);
    const up = limb(0.28, 0.06, 0.05, o.sleeve, (k, len) => { k.sph(0.07, o.sleeve, 0, 0, 0, 1, 1, 1, 8); if (o.sleeveLen < 1) k.cyl(0.048, 0.046, len * (1 - o.sleeveLen), o.skin, 0, -len + len * (1 - o.sleeveLen) / 2, 0, 8); });
    sh.add(up);
    const el = new THREE.Group(); el.position.y = -0.28; sh.add(el);
    el.add(limb(0.26, 0.046, 0.04, o.skin, (k, len) => { k.sph(0.05, o.skin, 0, -len - 0.03, 0, 0.9, 1.1, 0.8, 8); }));
    J[s < 0 ? 'shL' : 'shR'] = sh; J[s < 0 ? 'elL' : 'elR'] = el;
  }
  // legs
  for (const s of [-1, 1]) {
    const hp = new THREE.Group(); hp.position.set(s * 0.1 * o.w, -0.05, 0); hips.add(hp);
    hp.add(limb(0.45, 0.085 * o.w, 0.065, o.pants));
    const kn = new THREE.Group(); kn.position.y = -0.45; hp.add(kn);
    kn.add(limb(0.42, 0.062, 0.05, o.pants, (k, len) => {
      if (o.boots) { k.cyl(0.06, 0.058, 0.18, o.boots, 0, -len + 0.06, 0, 8); k.box(0.1, 0.06, 0.22, o.boots, 0, -len - 0.04, -0.05); k.box(0.1, 0.03, 0.05, '#3a2414', 0, -len - 0.075, 0.05); }
      else { k.box(0.1, 0.07, 0.22, o.shoes, 0, -len - 0.035, -0.05); k.box(0.104, 0.02, 0.224, o.sole || '#eee', 0, -len - 0.07, -0.05); }
    }));
    J[s < 0 ? 'hpL' : 'hpR'] = hp; J[s < 0 ? 'knL' : 'knR'] = kn;
  }
  root.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
  return J;
}

// Dueck, dressed as he is in the other 3D games, and the waiter from the trattoria in his black vest
export const DUECK = { w: 1, skin: '#e2b496', hair: '#7a5636', tousled: true, shirt: '#6c6e62', sleeve: '#6c6e62', sleeveLen: 0.55, pants: '#1c1c20', belt: '#2a2a2a', shoes: '#f2f2f2', sole: '#d8d8d8', back: ['DUECK', '', '#2e8b3a'] };
export const WAITER = { w: 1.12, skin: '#d9a07a', hair: '#24201c', shirt: '#f4f4f4', sleeve: '#f4f4f4', sleeveLen: 0.45, pants: '#1a1a1e', belt: '#141414', shoes: '#151515', sole: '#222', vest: '#111111', belly: true, mustache: true, bald: true };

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
  J.hips.position.y = 0.95 - bob - tuck * 0.15; J.hips.rotation.y = -s * 0.12 * run;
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

// a wooden roadblock, orange and white: jump it
export function makeBarrier() {
  const k = new Kit(), w = 2.0;
  for (const x of [-0.8, 0.8]) { k.box(0.08, 1.05, 0.08, '#6b4a2b', x, 0.5, -0.18, 0.3, 0, 0); k.box(0.08, 1.05, 0.08, '#6b4a2b', x, 0.5, 0.18, -0.3, 0, 0); }
  for (let i = 0; i < 6; i++) { const col = i % 2 ? '#ffffff' : '#d81e1e'; k.box(w / 6, 0.2, 0.06, col, -w / 2 + w / 12 + i * w / 6, 0.85, -0.04); k.box(w / 6, 0.14, 0.05, i % 2 ? '#d81e1e' : '#ffffff', -w / 2 + w / 12 + i * w / 6, 0.5, -0.04); }
  k.box(0.14, 0.1, 0.1, '#ffd23f', -0.85, 1.0, -0.04); k.box(0.14, 0.1, 0.1, '#ffd23f', 0.85, 1.0, -0.04);
  const m = k.mesh(MAT.vs); m.castShadow = true; return m;
}
// a gelato cart: jump it
export function makeCart() {
  const g = new THREE.Group(), k = new Kit(), col = pick(['#9ed9c8', '#f7b6c8', '#fbe3a0', '#a9cff0']);
  k.box(1.7, 0.75, 1.3, col, 0, 0.7, 0); k.box(1.74, 0.06, 1.34, '#f5f5f5', 0, 1.08, 0); k.box(1.74, 0.06, 1.34, '#f5f5f5', 0, 0.34, 0);
  k.box(1.5, 0.22, 1.1, '#cfe8ff', 0, 1.22, 0);                                    // the glass case
  for (let i = 0; i < 6; i++) for (const z of [-0.25, 0.25]) k.sph(0.11, ['#fff4d6', '#f7b6c8', '#7a4a2a', '#b8e07a', '#ffe38a', '#e0405a'][(i + (z > 0 ? 3 : 0)) % 6], -0.55 + i * 0.22, 1.3, z, 1, 0.8, 1, 8);  // the flavours
  for (const x of [-0.65, 0.65]) k.add(new THREE.TorusGeometry(0.28, 0.06, 6, 14), '#333', x, 0.3, -0.66 + (x > 0 ? 1.32 : 0), 0, 0, 0);
  for (const x of [-0.65, 0.65]) k.cyl(0.04, 0.04, 0.1, '#999', x, 0.3, x > 0 ? 0.66 : -0.66, 6, Math.PI / 2);
  k.box(0.06, 0.06, 0.6, '#888', 0, 0.9, 0.95);                                    // the handle
  const m = k.mesh(MAT.vs); m.castShadow = true; g.add(m);
  const s = plane(1.4, 0.38, signTex('GELATO', '#fff7e0', '#2e8b3a', 256, 64, 'serif')); s.position.set(0, 0.72, 0.66); g.add(s);
  return g;
}
// a hanging sign on two posts: roll under it
export function makeArch(night) {
  const g = new THREE.Group(), k = new Kit();
  for (const x of [-1.05, 1.05]) { k.box(0.14, 2.9, 0.14, '#5b3b22', x, 1.45, 0); k.box(0.3, 0.12, 0.3, '#3e2716', x, 0.06, 0); }
  k.box(2.3, 0.12, 0.16, '#5b3b22', 0, 2.85, 0);
  k.box(2.0, 1.3, 0.1, '#7a4f2c', 0, 1.95, 0);
  for (let i = 0; i < 9; i++) k.box(0.18, 0.14, 0.05, ['#2e8b3a', '#ffffff', '#d81e1e'][i % 3], -0.88 + i * 0.22, 1.32, 0.06);
  const m = k.mesh(MAT.vs); m.castShadow = true; g.add(m);
  const s = plane(1.8, 0.9, signTex(night ? 'ATTENZIONE' : 'ABBASSATI!', '#fff3d6', '#b3262a', 256, 128)); s.position.set(0, 2.05, 0.06); g.add(s);
  return g;
}
// wine barrels: jump them
export function makeBarrels() {
  const k = new Kit();
  for (const [x, z] of [[-0.5, 0.1], [0.5, -0.1]]) { k.cyl(0.4, 0.4, 1.05, '#8a5a32', x, 0.52, z, 14); k.cyl(0.45, 0.45, 0.5, '#946238', x, 0.52, z, 14); for (const y of [0.12, 0.34, 0.7, 0.92]) k.cyl(0.43 + (y > 0.3 && y < 0.8 ? 0.025 : 0), 0.43 + (y > 0.3 && y < 0.8 ? 0.025 : 0), 0.05, '#2e2e2e', x, y, z, 14); k.cyl(0.36, 0.36, 0.02, '#a0703f', x, 1.05, z, 14); }
  const m = k.mesh(MAT.vs); m.castShadow = true; return m;
}
// a city bus: go round it, or run up the ramp and along its roof
export const BUS_H = 3.0, BUS_L = 10.5;
export function makeBus(oncoming) {
  const g = new THREE.Group(), k = new Kit();
  const [body, stripe] = pick([['#f08a24', '#f4f1e8'], ['#f4f1e8', '#1f9e5a'], ['#e8f1f5', '#1f6fb5'], ['#c8d84a', '#2a2a2a'], ['#d82a2a', '#f4f1e8']]);
  const W = 2.2, H = BUS_H, L = BUS_L;
  k.box(W, H - 0.5, L, body, 0, 0.45 + (H - 0.5) / 2, 0);
  k.box(W + 0.02, 0.35, L + 0.02, stripe, 0, 1.1, 0);
  k.box(W - 0.2, 0.12, L - 0.4, '#d9d9d9', 0, H + 0.02, 0);                                    // roof
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.box(0.02, 0.85, 1.25, '#25323e', s * (W / 2 + 0.005), 2.0, -L / 2 + 1.2 + i * 1.6);   // side windows
  k.box(W - 0.3, 1.0, 0.02, '#25323e', 0, 2.0, L / 2 + 0.005);                                  // windscreen (front faces +z)
  k.box(W - 0.3, 0.9, 0.02, '#25323e', 0, 2.0, -L / 2 - 0.005);
  k.box(1.4, 0.28, 0.03, '#111', 0, 2.72, L / 2 + 0.01);                                          // destination board
  for (const x of [-0.8, 0.8]) { k.box(0.3, 0.18, 0.03, '#fff6c0', x, 0.85, L / 2 + 0.015); k.box(0.24, 0.12, 0.03, '#c22', x, 0.85, -L / 2 - 0.015); }
  k.box(W + 0.04, 0.25, 0.12, '#555', 0, 0.55, L / 2 + 0.05); k.box(W + 0.04, 0.25, 0.12, '#555', 0, 0.55, -L / 2 - 0.05);
  for (const z of [-L / 2 + 1.7, L / 2 - 1.7]) for (const s of [-1, 1]) { k.cyl(0.48, 0.48, 0.32, '#1c1c1c', s * (W / 2 - 0.12), 0.48, z, 14, 0, 0, Math.PI / 2); k.cyl(0.24, 0.24, 0.34, '#aaa', s * (W / 2 - 0.12), 0.48, z, 10, 0, 0, Math.PI / 2); }
  k.box(1.6, 0.2, 2.4, '#8a6a3a', 0, H + 0.18, -1.6);                                            // luggage on the rack
  k.box(0.6, 0.35, 0.5, pick(['#c9262b', '#2e4f86', '#ffd23f']), -0.4, H + 0.45, -2.2); k.box(0.5, 0.3, 0.6, '#6b4426', 0.45, H + 0.42, -1.2);
  const m = k.mesh(MAT.vs); m.castShadow = true; m.receiveShadow = true; g.add(m);
  const lab = plane(1.36, 0.26, signTex(pick(['CENTRO', 'STAZIONE', 'DUOMO', 'PORTO', 'PIAZZA', 'MERCATO']), '#111', '#ffb300', 256, 48)); lab.position.set(0, 2.72, L / 2 + 0.03); g.add(lab);
  if (oncoming) { const hl = new Kit(); for (const x of [-0.8, 0.8]) hl.box(0.3, 0.18, 0.02, '#fffbe0', x, 0.85, L / 2 + 0.04); g.add(hl.mesh(MAT.glow)); }
  return g;
}
export const RAMP_L = 5;
export function makeRamp() {
  const k = new Kit(), len = Math.hypot(RAMP_L, BUS_H), a = Math.atan2(BUS_H, RAMP_L);
  k.box(1.9, 0.12, len, '#9a6a3a', 0, BUS_H / 2, 0, a);    // tilted: low end toward the player (+z)
  for (let i = 0; i < 8; i++) { const f = (i + 0.5) / 8; k.box(1.92, 0.03, 0.08, '#6b4426', 0, BUS_H * (1 - f) + 0.08, -RAMP_L / 2 + RAMP_L * f, a); }
  for (const x of [-0.85, 0.85]) { k.box(0.1, BUS_H * 0.95, 0.1, '#5b3b22', x, BUS_H * 0.47, -RAMP_L / 2 + 0.2); k.box(0.1, BUS_H * 0.5, 0.1, '#5b3b22', x, BUS_H * 0.25, 0); }
  const m = k.mesh(MAT.vs); m.castShadow = true; m.receiveShadow = true; return m;
}

// ---------- power-ups ----------
export function makePower(kind) {
  const g = new THREE.Group(), k = new Kit();
  if (kind === 'espresso') { k.cyl(0.24, 0.17, 0.3, '#ffffff', 0, 0, 0, 16); k.cyl(0.22, 0.22, 0.02, '#3a1f0e', 0, 0.15, 0, 16); k.add(new THREE.TorusGeometry(0.09, 0.03, 6, 12), '#ffffff', 0.27, 0.02, 0); k.cyl(0.36, 0.3, 0.04, '#ffffff', 0, -0.16, 0, 18); for (let i = 0; i < 3; i++) k.sph(0.05, '#e8e8e8', -0.06 + i * 0.06, 0.3 + i * 0.1, 0, 1, 1.4, 1, 6); }
  if (kind === 'iman') { k.add(new THREE.TorusGeometry(0.25, 0.09, 8, 18, Math.PI), '#d22b2b', 0, 0.05, 0, 0, 0, Math.PI); k.box(0.18, 0.15, 0.18, '#e8e8e8', -0.25, 0.12, 0); k.box(0.18, 0.15, 0.18, '#e8e8e8', 0.25, 0.12, 0); }
  if (kind === 'tenis') { for (const x of [-0.16, 0.16]) { k.box(0.24, 0.2, 0.5, x < 0 ? '#2e8b3a' : '#d81e1e', x, 0, 0); k.box(0.26, 0.07, 0.54, '#fff', x, -0.12, 0); k.box(0.2, 0.08, 0.1, '#fff', x, 0.08, -0.2); } k.cone(0.1, 0.25, '#ffd23f', 0.36, 0.1, 0.1, 4, 0, 0, -1.2); k.cone(0.1, 0.25, '#ffd23f', -0.36, 0.1, 0.1, 4, 0, 0, 1.2); }
  if (kind === 'pizza') { // a golden slice, point up
    const sl = new THREE.CylinderGeometry(0.6, 0.6, 0.08, 12, 1, false, -Math.PI / 6, Math.PI / 3); k.add(sl, '#ffcf30', 0, 0.3, 0, Math.PI / 2, 0, 0);
    k.add(new THREE.TorusGeometry(0.6, 0.07, 6, 8, Math.PI / 3), '#e8a23a', 0, 0.3, 0, 0, 0, -2 * Math.PI / 3);
    for (const [x, y] of [[0, -0.14], [-0.09, 0.02], [0.1, -0.02], [0, 0.17]]) k.cyl(0.055, 0.055, 0.03, '#d81e1e', x, y, 0.06, 10, Math.PI / 2, 0, 0); }
  const m = k.mesh(MAT.vs); g.add(m);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); g.add(ring); g.userData.ring = ring;
  return g;
}

// ---------- buildings ----------
export const WALLS = {
  centro: ['#d9a05b', '#c8643c', '#e8c27a', '#b5523a', '#efd9a7', '#d98a5f', '#c9a86a', '#e6b58a', '#a85c3c', '#f0c98e', '#e3a99a'],
  mercato: ['#e0904a', '#e8c27a', '#c8643c', '#f0d29a', '#d98a5f', '#cfa070'],
  notte: ['#8a6a4a', '#7a4a3a', '#9a7a5a', '#6a5040', '#a0805a', '#7a5a4a'],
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
    for (let i = 0; i < Math.floor(w / 0.35); i++) k.cyl(0.1, 0.1, 1.0, '#b5482a', 0.25, H + 0.05, -w / 2 + 0.2 + i * 0.35, 6, 0, 0, Math.PI / 2 - 0.35);
  }
  k.box(0.18, H, 0.3, trim, 0.06, H / 2, -w / 2 + 0.15); k.box(0.18, H, 0.3, trim, 0.06, H / 2, w / 2 - 0.15);  // pilasters
  // the ground floor: a door and a shop window, or two windows
  const dz = (R() - 0.5) * (w - 2.6);
  k.box(0.1, 2.3, 1.2, '#4a2c18', 0.02, 1.15, dz); k.box(0.14, 0.12, 1.5, trim, 0.06, 2.36, dz);
  k.cyl(0.6, 0.6, 0.12, trim, 0.06, 2.36, dz, 12, 0, 0, Math.PI / 2);               // arch over the door
  k.box(0.12, 0.1, 0.2, '#d9b04a', 0.12, 1.1, dz + 0.4);                            // handle
  const shop = R() < 0.65 && w > 4.5;
  const winZ = []; for (let z = -w / 2 + 1.2; z < w / 2 - 0.9; z += 1.9) winZ.push(z);
  for (let f = 0; f < floors; f++) {
    const y = f * 3 + 1.55;
    for (const z of winZ) {
      if (f === 0 && Math.abs(z - dz) < 1.4) continue;
      const lit = theme === 'notte' && R() < 0.6;
      (lit ? glow : k).box(0.06, 1.25, 0.85, lit ? '#ffcf73' : '#22384a', 0.03, y + 0.1, z);
      k.box(0.12, 0.1, 1.05, trim, 0.06, y + 0.78, z); k.box(0.16, 0.08, 1.1, trim, 0.08, y - 0.56, z);
      if (R() < 0.6) { const sc = pick(['#2e6b3a', '#3a5a2a', '#4a6a4a', '#2f5a6a', '#6a4a2a']); k.box(0.06, 1.25, 0.32, sc, 0.12, y + 0.1, z - 0.62); k.box(0.06, 1.25, 0.32, sc, 0.12, y + 0.1, z + 0.62); }
      if (f > 0 && R() < 0.5) { // a little iron balcony with flower pots
        k.box(0.6, 0.08, 1.3, '#555', 0.32, y - 0.62, z);
        for (let b = 0; b < 7; b++) k.box(0.025, 0.55, 0.025, '#1b1b1b', 0.6, y - 0.32, z - 0.6 + b * 0.2);
        k.box(0.04, 0.04, 1.3, '#1b1b1b', 0.6, y - 0.05, z);
        for (const pz of [-0.35, 0.35]) { k.cyl(0.1, 0.07, 0.16, '#b5482a', 0.35, y - 0.5, z + pz, 8); k.sph(0.13, pick(['#d81e3a', '#ff5a7a', '#ffffff', '#e8305a']), 0.35, y - 0.36, z + pz, 1, 0.8, 1, 8); }   // geraniums
      } else if (f > 0 && R() < 0.4) { k.box(0.3, 0.18, 0.9, '#b5482a', 0.25, y - 0.5, z); for (let i = 0; i < 4; i++) k.sph(0.1, pick(['#e8305a', '#ffffff', '#ff7ab6']), 0.28, y - 0.36, z - 0.33 + i * 0.22, 1, 1, 1, 6); }
    }
  }
  // ivy and wisteria climbing a corner
  if (R() < 0.35) { const z0 = (R() < 0.5 ? -1 : 1) * (w / 2 - 0.6); for (let i = 0; i < 14; i++) k.sph(rr(0.2, 0.38), pick(['#2f6a2a', '#3f7f35', '#356a30', '#a77ad0', '#9a6ac0']), 0.2, H - 0.3 - R() * H * 0.55, z0 + (R() - 0.5) * 1.2, 0.6, 1, 1, 6); }
  const m = k.mesh(MAT.v); m.receiveShadow = false; g.add(m);
  if (glow.parts.length) g.add(glow.mesh(MAT.glow));
  if (shop) { const s = plane(Math.min(3.2, w - 1.2), 0.6, signTex(SIGNS[Math.floor(R() * SIGNS.length)], pick(['#fff6e6', '#1f3b2a', '#7a1f2b', '#fef3c7']), pick(['#b3262a', '#2e6b3a', '#d9b04a', '#1f3b2a']), 320, 64, R() < 0.5 ? 'serif' : '')); s.rotation.y = Math.PI / 2; s.position.set(0.14, 2.75, dz); g.add(s); }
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
  const k = new Kit(); k.cyl(0.38, 0.28, 0.55, '#b5562f', 0, 0.27, 0, 12); k.cyl(0.4, 0.4, 0.08, '#c8653a', 0, 0.55, 0, 12);
  k.cyl(0.05, 0.06, 0.8, '#6b4a2e', 0, 0.95, 0, 6); k.sph(0.5, '#3f7a35', 0, 1.6, 0, 1, 0.9, 1, 10); k.sph(0.35, '#4a8a3c', 0.2, 1.85, 0.1, 1, 1, 1, 8);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.45 + (i % 2) * 0.05; k.sph(0.07, '#f5d020', Math.cos(a) * r, 1.45 + (i % 3) * 0.17, Math.sin(a) * r, 1, 1.3, 1, 6); }
  return k.mesh(MAT.v);
}
// a stone pine, the Roman umbrella tree
export function makePine() {
  const k = new Kit(), h = rr(6.5, 9), lean = rr(-0.15, 0.15);
  k.cyl(0.16, 0.24, h, '#7a5a42', Math.sin(lean) * h / 2, h / 2, 0, 8, 0, 0, -lean);
  const tx = Math.sin(lean) * h;
  for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.sph(rr(1.2, 1.7), i % 2 ? '#3a5a2a' : '#46682f', tx + Math.cos(a) * 1.4, h + rr(-0.1, 0.3), Math.sin(a) * 1.4, 1, 0.45, 1, 8); }
  k.sph(1.7, '#40622c', tx, h + 0.35, 0, 1.2, 0.45, 1.2, 10);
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
  const k = new Kit(), h = rr(5, 9), c = pick(['#2c4a2a', '#30502c', '#284426']);
  k.cyl(0.12, 0.16, 0.8, '#5a4030', 0, 0.4, 0, 6);
  const g = new THREE.SphereGeometry(0.75, 10, 12); g.scale(1, h / 1.6, 1); k.add(g, c, 0, h / 2 + 0.5, 0);
  return k.mesh(MAT.v);
}
export function makeOlive() {
  const k = new Kit();
  k.cyl(0.12, 0.2, 1.4, '#6a5a48', 0, 0.7, 0, 7, 0, 0, 0.2); k.cyl(0.08, 0.1, 0.9, '#6a5a48', -0.3, 1.5, 0, 6, 0, 0, 0.6); k.cyl(0.08, 0.1, 0.9, '#6a5a48', 0.25, 1.5, 0.1, 6, 0, 0, -0.5);
  for (let i = 0; i < 6; i++) k.sph(rr(0.5, 0.75), pick(['#8a9a6a', '#7a8a5a', '#9aaa7a']), rr(-0.8, 0.8), rr(1.8, 2.4), rr(-0.6, 0.6), 1, 0.75, 1, 8);
  return k.mesh(MAT.v);
}
export function makeHay() {
  const k = new Kit(); for (let i = 0; i < ri(1, 3); i++) k.cyl(0.65, 0.65, 1.1, '#d8b45a', rr(-1, 1), 0.65, i * 1.5, 14, 0, 0, Math.PI / 2);
  return k.mesh(MAT.v);
}
// a row of vines on posts
export function makeVines(len) {
  const k = new Kit();
  for (let r = 0; r < 4; r++) { const x = r * 2.2; k.box(0.5, 1.0, len, '#4a7a30', x, 0.8, 0); for (let z = -len / 2; z <= len / 2; z += 3) k.box(0.07, 1.4, 0.07, '#6b4a2e', x, 0.7, z); for (let i = 0; i < len / 1.5; i++) k.sph(0.09, '#5a2a5a', x + rr(-0.28, 0.28), 0.45, rr(-len / 2, len / 2), 1, 1.3, 1, 5); }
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
