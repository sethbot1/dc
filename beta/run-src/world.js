// The world around the track: sky, light, the street, and the town that streams past on both sides.
// Everything is placed by its distance along the run (d); its z is worked out from that every frame.
import * as THREE from 'three';
import { canvasTex, rr, ri, pick, chance, lerp, clamp, rng } from './util.js';
import * as M from './models.js';

// The four places the run goes through, over and over
export const BIOME_LEN = 900;
export const BIOMES = [
  { id: 'centro', name: 'Il Centro', top: '#1f8cff', hor: '#a8e6ff', fog: '#b4e4ff', near: 80, far: 235, sun: '#fff3d8', sunI: 2.5, hemiS: '#e4f4ff', hemiG: '#d8b48a', hemiI: 1.75, street: '#ffffff', side: '#ffeccc', outer: '#8ad05a', mtn: '#5cc06a', sunPos: [0.35, 0.55, -1], town: true },
  { id: 'mercato', name: 'Il Mercato', top: '#4a8cff', hor: '#ffd9a0', fog: '#ffe2b8', near: 75, far: 225, sun: '#ffe9c4', sunI: 2.5, hemiS: '#fff2e4', hemiG: '#e0b090', hemiI: 1.8, street: '#fff8ee', side: '#ffdfae', outer: '#d8b860', mtn: '#e8a878', sunPos: [-0.6, 0.35, -1], town: true },
  { id: 'notte', name: 'Notte in Piazza', top: '#1a1a6e', hor: '#7a4ae0', fog: '#4a3cb0', near: 70, far: 215, sun: '#c8d4ff', sunI: 1.9, hemiS: '#b0b4ff', hemiG: '#a070c0', hemiI: 1.75, street: '#c6c0f4', side: '#b4a8ee', outer: '#3a3a90', mtn: '#4438a8', sunPos: [0.4, 0.6, -1], town: true, night: true },
  { id: 'colline', name: 'Le Colline', top: '#2a9aff', hor: '#fff0b0', fog: '#e8f2c0', near: 80, far: 255, sun: '#ffe8b0', sunI: 2.5, hemiS: '#f0f8e0', hemiG: '#a0c060', hemiI: 1.6, street: '#fff6e0', side: '#e8dc9a', outer: '#92d84e', mtn: '#5cb85a', sunPos: [0.1, 0.3, -1], town: false },
];
export const biomeAt = d => BIOMES[Math.floor(Math.max(0, d) / BIOME_LEN) % BIOMES.length];

const STREET_W = 9, SIDE_W = 3.1, FAR = 230, LEN = 420;

export function createWorld(scene, renderer, lowEnd) {
  const W = { items: [], dist: 0 };
  // ---- sky dome ----
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, bot: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 0.5, -1).normalize() }, sunCol: { value: new THREE.Color() }, night: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform vec3 top,hor,bot,sunCol,sunDir;uniform float night;varying vec3 vp;
      float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){float y=vp.y;vec3 c=y>0.0?mix(hor,top,pow(clamp(y*1.9,0.0,1.0),0.8)):mix(hor,bot,clamp(-y*4.0,0.0,1.0));
      float s=max(dot(vp,normalize(sunDir)),0.0);c+=sunCol*(smoothstep(.9975,.9982,s)*.7+pow(s,60.0)*0.28);
      if(night>0.0&&y>0.05){vec2 g=floor(vp.xz/max(y,0.2)*160.0);float st=step(0.9965,h21(g));c+=vec3(st)*night*smoothstep(0.05,0.4,y);}
      gl_FragColor=vec4(c,1.0);}`,
  }));
  sky.renderOrder = -10; scene.add(sky); W.sky = sky;
  // ---- mountains far away (two layers) ----
  const mtns = [];
  for (const [r, hMin, hMax, k] of [[420, 26, 66, 0.62], [350, 10, 34, 1]]) {
    const n = 220, pos = [], hh = a => hMin + (hMax - hMin) * Math.pow(Math.abs(Math.sin(a * 5 + r) * 0.6 + Math.sin(a * 11 + r * 2) * 0.4), 0.7);
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI + (i / n) * Math.PI * 2, a1 = -Math.PI + ((i + 1) / n) * Math.PI * 2, h0 = hh(a0), h1 = hh(a1);
      const p = a => [Math.sin(a) * r, 0, -Math.cos(a) * r], [x0, , z0] = p(a0), [x1, , z1] = p(a1);
      pos.push(x0, -120, z0, x1, -120, z1, x1, h1, z1, x0, -120, z0, x1, h1, z1, x0, h0, z0);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const mm = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, side: THREE.DoubleSide }); mm.defines = { FLAT_WORLD: '' };
    const m = new THREE.Mesh(g, mm); m.userData.k = k; scene.add(m); mtns.push(m);
  }
  // ---- light ----
  const hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5); scene.add(sun); scene.add(sun.target);
  if (!lowEnd) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = -9; c.right = 9; c.top = 16; c.bottom = -14; c.near = 1; c.far = 60; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; }
  scene.fog = new THREE.Fog(0xffffff, 60, 220);
  W.sun = sun; W.hemi = hemi;

  // ---- the street, sidewalks and the land beyond ----
  const cobble = canvasTex(1024, 1024, (g, w, h) => {
    const R = rng(7), u = w / STREET_W, X = x => (x + STREET_W / 2) * u;
    g.fillStyle = '#e9d3ac'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 12; y++) { g.fillStyle = y % 2 ? 'rgba(255,255,255,.16)' : 'rgba(160,110,60,.08)'; g.fillRect(0, y * h / 12, w, h / 12 - 4); }
    for (const l of [-2.4, 0, 2.4]) {
      g.fillStyle = '#c9a878'; g.beginPath(); g.rect(X(l - 1.08), 0, 2.16 * u, h); g.fill();
      g.fillStyle = '#b08c62'; g.fillRect(X(l - 1.0), 0, 2 * u, h);
      for (let i = 0; i < 620; i++) { g.fillStyle = ['#c09c70', '#9c7a54', '#d0b084', '#a88660'][i % 4]; g.beginPath(); g.ellipse(X(l - 0.96 + R() * 1.92), R() * h, 5 + R() * 6, 4 + R() * 4, R() * 3, 0, 7); g.fill(); }
      for (let s = 0; s < 8; s++) { const y = s * h / 8 + 24; g.fillStyle = 'rgba(70,35,15,.35)'; g.beginPath(); g.roundRect(X(l - 0.88), y + 9, 1.76 * u, 62, 12); g.fill(); g.fillStyle = '#8a5434'; g.beginPath(); g.roundRect(X(l - 0.88), y, 1.76 * u, 60, 12); g.fill(); g.fillStyle = '#a76a44'; g.beginPath(); g.roundRect(X(l - 0.88), y, 1.76 * u, 22, 11); g.fill(); }
    }
  }, { repeat: true }); cobble.anisotropy = 12;
  cobble.repeat.set(1, LEN / 9);
  const street = new THREE.Mesh(new THREE.PlaneGeometry(STREET_W, LEN, 1, 140), new THREE.MeshLambertMaterial({ map: cobble }));
  street.rotation.x = -Math.PI / 2; street.position.z = -LEN / 2 + 20; street.receiveShadow = true; scene.add(street);
  { const rm = new THREE.MeshStandardMaterial({ color: 0xdfe6f2, roughness: 0.3, metalness: 0.25 }), rs = new THREE.MeshLambertMaterial({ color: 0x7a5a48 });
    for (const l of [-2.4, 0, 2.4]) for (const s of [-0.62, 0.62]) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, LEN, 1, 1, 140), rm); a.position.set(l + s, 0.115, -LEN / 2 + 20); const b = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, LEN, 1, 1, 140), rs); b.position.set(l + s, 0.045, -LEN / 2 + 20); a.receiveShadow = b.receiveShadow = true; scene.add(a, b); } }
  const tiles = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#c9c2b8'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#f2ece4' : '#e6dfd5'; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x * 64 + 32, y * 64 + 32, 8, 0, 7); g.fill(); }
  }, { repeat: true });
  tiles.repeat.set(1, LEN / 3);
  const sideMat = new THREE.MeshLambertMaterial({ map: tiles }), curbMat = new THREE.MeshLambertMaterial({ color: 0xfff6e2 });
  const sides = [];
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(SIDE_W, LEN, 1, 140), sideMat); p.rotation.x = -Math.PI / 2; p.position.set(s * (STREET_W / 2 + SIDE_W / 2), 0.16, -LEN / 2 + 20); p.receiveShadow = true; scene.add(p); sides.push(p);
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, LEN, 1, 1, 140), curbMat); c.position.set(s * (STREET_W / 2 + 0.1), 0.08, -LEN / 2 + 20); scene.add(c);
  }
  const outer = new THREE.Mesh(new THREE.PlaneGeometry(900, LEN + 200, 1, 160), new THREE.MeshLambertMaterial({ color: 0xc8a070 })); outer.rotation.x = -Math.PI / 2; outer.position.set(0, -0.02, -LEN / 2 - 60); scene.add(outer);
  W.streetMat = street.material; W.sideMat = sideMat; W.outerMat = outer.material;

  // ---- clouds ----
  const cloudTex = canvasTex(512, 256, (g, w, h) => { const C = [[110, 170, 52], [180, 125, 72], [275, 105, 88], [365, 140, 66], [425, 175, 44], [250, 175, 60]]; const p = (dy, c) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of C) { g.moveTo(x + r, y + dy); g.arc(x, y + dy, r, 0, 7); } g.roundRect(90, 150 + dy, 350, 66, 33); g.fill(); }; p(0, '#d3e6fb'); g.save(); g.globalCompositeOperation = 'source-atop'; p(-16, '#ffffff'); g.restore(); });
  const clouds = [];
  for (let i = 0; i < 9; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, fog: false, transparent: true, opacity: 0.95, depthWrite: false })); sp.scale.set(rr(60, 110), rr(25, 40), 1); sp.position.set(rr(-260, 260), rr(60, 120), rr(-420, -300)); sp.renderOrder = -5; scene.add(sp); clouds.push(sp); }

  // ---- the town streaming past ----
  const root = new THREE.Group(); scene.add(root);
  const cur = { L: 0, R: 0, lamp: 4, banner: 20, prop: { L: 3, R: 6 }, pole: 10 };
  let seed = 1;
  function place(obj, d, x, s) { obj.userData.d = d; obj.position.x = x; if (s > 0) obj.rotation.y = Math.PI; root.add(obj); W.items.push(obj); return obj; }
  // one side of the street: buildings, or the open desert
  function fillSide(side, s) {
    const d = cur[side], b = biomeAt(d);
    if (b.town) {
      if (chance(0.1)) { // an alley with a stone pine
        const w = rr(2.5, 3.5); place(M.makePine(), d + w / 2, s * rr(8.2, 9.5), s); cur[side] = d + w; return;
      }
      const w = rr(4.5, 8), floors = b.id === 'mercato' ? ri(1, 2) : ri(2, 3);
      const { g } = M.makeBuilding(w, floors, pick(M.WALLS[b.id]), b.id, seed++ * 7919);
      place(g, d + w / 2, s * (STREET_W / 2 + SIDE_W), s);
      cur[side] = d + w + (chance(0.25) ? rr(0.1, 0.6) : 0);
    } else {
      const k = Math.random();
      if (k < 0.12) { const a = M.makeCasale(seed++ * 31); place(a, d + 5, s * rr(11, 16), s); cur[side] = d + rr(11, 16); }
      else if (k < 0.5) { place(M.makeCypress(), d, s * rr(6.5, 9), s); cur[side] = d + rr(2.5, 4.5); }   // an avenue of cypresses
      else if (k < 0.7) { place(M.makeOlive(), d, s * rr(7, 16), s); cur[side] = d + rr(3, 6); }
      else if (k < 0.85) { place(M.makeVines(14), d + 7, s * rr(10, 14), s); cur[side] = d + rr(15, 18); }
      else { place(M.makeHay(), d, s * rr(9, 20), s); cur[side] = d + rr(3, 7); }
      if (chance(0.4)) place(chance(0.6) ? M.makeCypress() : M.makeOlive(), d + rr(0, 4), s * rr(25, 70), s);
    }
  }
  function fillProp(side, s) {
    const d = cur.prop[side], b = biomeAt(d), x = s * (STREET_W / 2 + rr(0.7, 1.4));
    if (b.id === 'mercato' && chance(0.75)) { place(M.makeStall(seed++ * 13), d + 1.6, s * (STREET_W / 2 + 1.5), s); cur.prop[side] = d + rr(3.6, 5.5); return; }
    if (b.town) { const k = Math.random(), night = b.id === 'notte';
      if (k < (night ? 0.55 : 0.3)) { place(M.makeCafe(night), d + 1, s * (STREET_W / 2 + 1.7), s); cur.prop[side] = d + rr(2.6, 4); return; }   // tables outside a trattoria
      if (k < 0.55) { place(M.makeLemonPot(), d, x, s); cur.prop[side] = d + rr(4, 10); return; }
      if (k < 0.8) { const v = M.makeVespa(); place(v, d, s * (STREET_W / 2 + rr(0.9, 1.6)), s); v.rotation.y += rr(-0.4, 0.4); cur.prop[side] = d + rr(4, 10); return; }
      place(M.makeBench(), d, s * (STREET_W / 2 + 2.2), s); cur.prop[side] = d + rr(6, 12); return; }
    cur.prop[side] = d + 10;
  }
  function fillLamp() {
    const d = cur.lamp, b = biomeAt(d);
    if (b.town) for (const s of [-1, 1]) place(M.makeLamp(), d, s * (STREET_W / 2 + 0.55), s);   // the arm points over the street
    else { // old wooden poles along the country road
      for (const s of [-1, 1]) { const k = new THREE.Group(), p = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 7, 6), new THREE.MeshLambertMaterial({ color: 0x6b4a2e })); p.position.y = 3.5; k.add(p); const bar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), p.material); bar.position.y = 6.6; k.add(bar); place(k, d, s * (STREET_W / 2 + 2.2), s); }
    }
    cur.lamp = d + (b.town ? 16 : 24);
  }
  function fillBanner() {
    const d = cur.banner, b = biomeAt(d);
    if (b.town) { const kind = b.id === 'notte' ? 'luci' : b.id === 'mercato' ? (chance(0.6) ? 'bandiere' : 'panni') : chance(0.6) ? 'panni' : chance(0.5) ? 'bandiere' : 'luci'; place(M.makeBanner(kind, STREET_W + SIDE_W * 2 - 0.4), d, 0, 0); cur.banner = d + rr(8, 13); }
    else cur.banner = d + 20;
  }
  let reach = 0;
  function stream() {
    reach = Math.min(FAR, reach + 0.5); const end = W.dist + reach;
    while (cur.L < end) fillSide('L', -1);
    while (cur.R < end) fillSide('R', 1);
    while (cur.prop.L < end) fillProp('L', -1);
    while (cur.prop.R < end) fillProp('R', 1);
    while (cur.lamp < end) fillLamp();
    while (cur.banner < end) fillBanner();
  }
  W.reset = (d = 0, far = FAR) => {
    for (const o of W.items) { root.remove(o); dispose(o); } W.items.length = 0;
    W.dist = d; cur.L = d - 12; cur.R = d - 12; cur.prop.L = d - 8; cur.prop.R = d - 6; cur.lamp = d - 6; cur.banner = d + 6; reach = far; stream(); look(d);
  };
  // ---- the colours of the current place, blended into the next ----
  const cA = new THREE.Color(), cB = new THREE.Color();
  const mix = (a, b, t, out) => out.copy(cA.set(a)).lerp(cB.set(b), t);
  W.blend = { night: 0, b: BIOMES[0] };
  const cloudCol = new THREE.Color();
  function look(d) {
    const i = Math.floor(Math.max(0, d) / BIOME_LEN), into = Math.max(0, d) - i * BIOME_LEN, A = BIOMES[i % 4], B = BIOMES[(i + 1) % 4];
    const t = clamp((into - (BIOME_LEN - 120)) / 120, 0, 1), s = t * t * (3 - 2 * t);
    mix(A.top, B.top, s, skyU.top.value); mix(A.hor, B.hor, s, skyU.hor.value); mix(A.outer, B.outer, s, skyU.bot.value).multiplyScalar(0.8);
    mix(A.sun, B.sun, s, skyU.sunCol.value);
    skyU.sunDir.value.set(lerp(A.sunPos[0], B.sunPos[0], s), lerp(A.sunPos[1], B.sunPos[1], s), -1).normalize();
    W.blend.night = lerp(A.night ? 1 : 0, B.night ? 1 : 0, s); skyU.night.value = W.blend.night;
    mix(A.fog, B.fog, s, scene.fog.color); scene.fog.near = lerp(A.near, B.near, s); scene.fog.far = lerp(A.far, B.far, s);
    mix(A.sun, B.sun, s, sun.color); sun.intensity = lerp(A.sunI, B.sunI, s);
    mix(A.hemiS, B.hemiS, s, hemi.color); mix(A.hemiG, B.hemiG, s, hemi.groundColor); hemi.intensity = lerp(A.hemiI, B.hemiI, s);
    mix(A.street, B.street, s, W.streetMat.color); mix(A.side, B.side, s, W.sideMat.color); mix(A.outer, B.outer, s, W.outerMat.color);
    for (const m of mtns) mix(A.mtn, B.mtn, s, m.material.color).lerp(scene.fog.color, 1 - m.userData.k * 0.8);
    W.blend.b = s < 0.5 ? A : B;
    cloudCol.copy(skyU.hor.value).lerp(cB.set('#ffffff'), 0.55).multiplyScalar(1 - W.blend.night * 0.7); for (const c of clouds) c.material.color.copy(cloudCol);
  }
  let sway = 0;
  W.update = (dist, dt, camera, px) => {
    W.dist = dist; stream(); look(dist);
    sway += dt;
    for (let i = W.items.length - 1; i >= 0; i--) {
      const o = W.items[i], z = dist - o.userData.d;
      if (z > 25) { root.remove(o); dispose(o); W.items.splice(i, 1); continue; }
      o.position.z = z;
      if (o.userData.sway) o.userData.sway.rotation.x = Math.sin(sway * 2.2 + o.userData.d) * 0.12;
    }
    W.streetMat.map.offset.y = (dist / 9) % 1; sideMat.map.offset.y = (dist / 3) % 1;
    sky.position.copy(camera.position); for (const m of mtns) m.position.set(camera.position.x, 0, camera.position.z);
    for (const c of clouds) { c.position.x += dt * 2; if (c.position.x > 300) c.position.x = -300; }
    sun.position.set(px + skyU.sunDir.value.x * 20 + 4, 22, 8); sun.target.position.set(px, 0, -3);
  };
  return W;
}
export function dispose(o) {
  const shared = new Set(Object.values(M.MAT));
  o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material && !shared.has(m.material)) m.material.dispose(); });   // textures are shared and kept
}
