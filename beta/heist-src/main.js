// Golden Dueck Heist: a first-person shooter in a real-looking suburban house.
// Break in (pick the front door, shoot out the back slider, or walk in through the open garage), fight or sneak past
// Dueck's private security, take the Golden Dueck from the bonus room upstairs, and get back to the van.
// WASD move · mouse look · click shoot · right-click or Q aim · R reload · 1/2 or wheel swap · V knife · E use · C crouch · Shift sprint · Space jump
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { buildWorld, buildGrass, makeVan, makeSUV, F1 } from './house.js';
import { makePhys } from './physics.js';
import { createGuards } from './guards.js';
import { createAudio } from './audio.js';
import { injectCSS, buildDOM, esc } from './ui.js';
import * as TX from './textures.js';
import { clamp, lerp, rr, pick, angDiff, Kit } from './util.js';

const WEAP = {
  ar: { name: ['Tomato Blaster', 'Lanciapomodori'], mag: 30, res: 120, max: 240, rpm: 640, auto: true, dmg: 34, head: 120, hip: 0.03, ads: 0.0025, bloom: 0.011, recoil: 0.0105, reload: 2.1, noise: 38, fov: 50 },
  pistol: { name: ['Breadstick Pistol · Napkin Suppressor', 'Pistola Grissino · Silenziatore Tovagliolo'], mag: 12, res: 48, max: 96, rpm: 400, auto: false, dmg: 40, head: 120, hip: 0.02, ads: 0.002, bloom: 0.016, recoil: 0.02, reload: 1.5, noise: 3.5, fov: 60 },
};
const frame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));

export async function boot(host, mount) {
  const it = !!host.it, T = (en, itx) => (it ? itx : en), N = a => (it ? a[1] : a[0]);
  const save = host.data();
  injectCSS();
  const ui = buildDOM(mount, T);
  await frame(); await frame();
  const lowEnd = save.gfx === 'lo';

  // ---------------- renderer, sky, light ----------------
  const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowEnd ? 1 : 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#cbd8e4', 90, 330);
  const camera = new THREE.PerspectiveCamera(74, 1, 0.05, 1000); camera.rotation.order = 'YXZ';
  const sunDir = new THREE.Vector3(-0.48, 0.62, 0.62).normalize();
  const mkSky = () => { const s = new Sky(); s.scale.setScalar(900); const u = s.material.uniforms; u.turbidity.value = 3.2; u.rayleigh.value = 1.3; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82; u.sunPosition.value.copy(sunDir); return s; };
  { const vs = mkSky(); vs.material.fragmentShader = vs.material.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( min( texColor, vec3( 1.5 ) ), 1.0 );'); scene.add(vs); }   // clamp: the raw HDR sky (sun + mie glow) bloomed into a screen-wide haze
  const pmrem = new THREE.PMREMGenerator(renderer);
  { const es = new THREE.Scene(); es.add(mkSky()); const gp = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: '#55574a' })); gp.rotation.x = -Math.PI / 2; gp.position.y = -2; es.add(gp);
    scene.environment = pmrem.fromScene(es, 0.02, 0.1, 1000).texture; scene.environmentIntensity = 0.4; }
  const sun = new THREE.DirectionalLight('#fff1dc', 2.9);
  sun.target.position.set(2, 0, -3); sun.position.copy(sunDir).multiplyScalar(80).add(sun.target.position);
  sun.castShadow = true; sun.shadow.mapSize.set(lowEnd ? 2048 : 4096, lowEnd ? 2048 : 4096);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 10, far: 170 }); sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03; sun.shadow.radius = lowEnd ? 1 : 2.5;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#d6e6ff', '#7a6e5e', 0.3); scene.add(hemi);

  // ---------------- the world ----------------
  const W = buildWorld(scene, lowEnd);
  await frame();
  buildGrass(scene, W, lowEnd ? 0 : 26000);
  const phys = makePhys(W);
  const van = makeVan(); van.position.copy(W.van); scene.add(van);
  W.boxes.push({ x0: W.van.x - 2.75, y0: 0, z0: W.van.z - 1.05, x1: W.van.x + 3.25, y1: 2.4, z1: W.van.z + 1.05, P: true, R: true, on: true });
  const suv = makeSUV(); suv.visible = false; suv.rotation.y = Math.PI; scene.add(suv);
  const suvBox = { x0: 8.5, y0: 0, z0: 40.3, x1: 13.5, y1: 2.3, z1: 42.3, P: true, R: true, on: false }; W.boxes.push(suvBox);
  const audio = createAudio(); if (audio) audio.setMute(!!save.mute);
  const flashTex = TX.flash(), holeTex = TX.bulletHole(), glowTex = TX.glow();

  // pickups: first-aid kits and ammo cans around the house
  const pickups = [];
  function makePickup(kind, p) {
    const k = new Kit();
    if (kind === 'med') { k.box(0.36, 0.22, 0.26, '#f2f2f2', 0, 0.11, 0); k.box(0.2, 0.06, 0.262, '#d01818', 0, 0.12, 0); k.box(0.06, 0.2, 0.262, '#d01818', 0, 0.11, 0); k.box(0.12, 0.03, 0.04, '#333', 0, 0.235, 0); }
    else { k.box(0.4, 0.22, 0.2, '#4a5530', 0, 0.11, 0); k.box(0.12, 0.03, 0.05, '#222', 0, 0.235, 0); k.box(0.3, 0.06, 0.202, '#c9a23a', 0, 0.13, 0); }
    const m = k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, emissive: '#222', emissiveIntensity: 0.3 })); m.position.copy(p); m.castShadow = true; scene.add(m);
    const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: kind === 'med' ? '#ff6060' : '#ffd060', blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.5 })); gl.scale.set(0.9, 0.9, 0.9); gl.position.y = 0.2; m.add(gl);
    const o = { kind, mesh: m, p: p.clone(), on: true }; pickups.push(o); return o;
  }

  // ---------------- effects: particles, decals, tracers, muzzle light ----------------
  const MAXP = 600, parts = [];
  const pMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: '#fff' }), MAXP);
  pMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 3), 3); pMesh.count = 0; pMesh.frustumCulled = false; scene.add(pMesh);
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _e = new THREE.Euler();
  function burst(x, y, z, n, cols, spd = 3, life = 0.6, grav = 9, size = 0.03, nx = 0, ny = 1, nz = 0) {
    for (let i = 0; i < n && parts.length < MAXP; i++) parts.push({ x, y, z, vx: rr(-1, 1) * spd + nx * spd, vy: rr(-0.3, 1) * spd + ny * spd * 0.6, vz: rr(-1, 1) * spd + nz * spd, t: 0, life: life * rr(0.6, 1.3), c: pick(cols), g: grav, s: size * rr(0.5, 1.5), r: rr(0, 6) });
  }
  const decals = [], decalGeo = new THREE.PlaneGeometry(0.09, 0.09), decalMat = new THREE.MeshBasicMaterial({ map: holeTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  function decal(x, y, z, nx, ny, nz) {
    let d = decals.length < 140 ? null : decals.shift();
    if (!d) { d = new THREE.Mesh(decalGeo, decalMat); scene.add(d); }
    d.position.set(x + nx * 0.004, y + ny * 0.004, z + nz * 0.004); d.lookAt(x + nx, y + ny, z + nz); d.rotateZ(Math.random() * 6); const s = rr(0.7, 1.2); d.scale.set(s, s, s); decals.push(d);
  }
  const tracers = [], trGeo = new THREE.CylinderGeometry(0.008, 0.008, 1, 4, 1, true); trGeo.rotateX(Math.PI / 2);
  const trMat = new THREE.MeshBasicMaterial({ color: '#ffe7a8', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false });
  function tracer(a, b) {
    let t = tracers.find(t => t.life <= 0); if (!t) { t = { mesh: new THREE.Mesh(trGeo, trMat), life: 0 }; scene.add(t.mesh); tracers.push(t); }
    const len = a.distanceTo(b); t.mesh.position.copy(a).lerp(b, 0.5); t.mesh.lookAt(b); t.mesh.scale.set(1, 1, len); t.mesh.visible = true; t.life = 0.06;
  }
  const mLight = new THREE.PointLight('#ffc070', 0, 9, 1.6); scene.add(mLight);

  // ---------------- viewmodel ----------------
  const vmScene = new THREE.Scene(); vmScene.environment = scene.environment; vmScene.environmentIntensity = 0.6;
  const vmCam = new THREE.PerspectiveCamera(58, 1, 0.01, 10);
  const vmHemi = new THREE.HemisphereLight('#dfe9ff', '#4a4030', 1.2), vmSun = new THREE.DirectionalLight('#fff0d8', 2.2); vmSun.position.set(-0.6, 1, 0.4);
  vmScene.add(vmHemi, vmSun);
  const VMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.25 });
  const VSkin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0 });
  function limb(k, a, b, r, col) {          // a capsule between two points, for the arms
    const d = new THREE.Vector3().subVectors(b, a), len = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); const e = new THREE.Euler().setFromQuaternion(q);
    k.cap(r, len, col, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, e.x, e.y, e.z);
  }
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  // The guns look like Call of Dueck's: dark metal, tomato-red parts, a wooden stock and a red-dot sight; the pistol is a breadstick.
  // (Same parts, colours and hip/aim positions as Call of Dueck's Tomato Blaster and Breadstick Pistol with a napkin suppressor.)
  const MET = '#2b2b30', DK = '#151518', TOM = '#d8281c', WOOD = '#5a3a1e', BREAD = '#d9ad61', CRUST = '#f2d99a';
  function makeAR() {
    const g = new THREE.Group(), k = new Kit(), L = 0.62, T = 0.085, oz = -L * 0.3;
    k.box(0.068, 0.1, 0.372, MET, 0, 0, -L * 0.32);                  // receiver
    k.box(0.06, 0.07, 0.1, TOM, 0, 0.005, -L * 0.68);                // red handguard
    k.cyl(0.014, 0.014, 0.174, DK, 0, 0.01, -L * 0.9, 8, Math.PI / 2); // barrel
    k.cyl(0.035, 0.035, 0.06, TOM, 0, 0.02, -L * 0.78, 10, Math.PI / 2); // muzzle ring
    k.box(0.024, 0.036, 0.22, DK, 0, 0.065, -L * 0.3);               // top rail
    k.box(0.012, 0.04, 0.012, DK, 0, 0.072, -L * 0.62);              // front post
    k.box(0.052, 0.12, 0.06, DK, 0, -0.08, -L * 0.08, -0.15);        // grip
    k.box(0.056, 0.09, 0.12, WOOD, 0, -0.025, 0.04);                 // wooden stock
    k.box(0.032, 0.012, 0.06, DK, 0, T + 0.006, oz);                 // red dot: base and two frames
    for (const fz of [oz - 0.02, oz + 0.02]) { k.box(0.036, 0.006, 0.008, DK, 0, T + 0.047, fz); for (const sd of [-1, 1]) k.box(0.006, 0.04, 0.008, DK, sd * 0.015, T + 0.03, fz); }   // hollow frames you look through
    const body = k.mesh(VMat); g.add(body);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff2a1a' })); dot.position.set(0, T + 0.03, oz - 0.025); g.add(dot);
    const mag = new Kit(); mag.box(0.048, 0.14, 0.07, TOM, 0, 0, 0); const magM = mag.mesh(VMat); magM.position.set(0, -0.1, -L * 0.4); g.add(magM);
    return { g, mag: magM, magHome: magM.position.clone(), muzzle: V3(0, 0.01, -0.66), hip: V3(0.17, -0.175, -0.5), adsP: V3(0, -(T + 0.03), -0.36), eject: V3(0.04, 0.02, -0.12) };
  }
  function makePistol() {
    const g = new THREE.Group(), k = new Kit(), L = 0.3;
    k.box(0.06, 0.08, 0.27, BREAD, 0, 0, -L * 0.4);                  // the breadstick
    for (let i = 0; i < 5; i++) k.box(0.062, 0.008, 0.024, CRUST, 0, 0.042, -L * 0.1 - i * 0.05);
    k.box(0.052, 0.14, 0.064, DK, 0, -0.08, -0.02, -0.12);           // grip
    k.box(0.04, 0.04, 0.05, DK, 0, -0.15, -0.02);                    // mag base
    k.cyl(0.024, 0.024, 0.15, DK, 0, 0, -L * 0.85 - 0.075, 12, Math.PI / 2); // napkin suppressor
    k.box(0.006, 0.014, 0.006, '#f4f0e6', 0, 0.052, -L * 0.75); for (const sd of [-1, 1]) k.box(0.006, 0.014, 0.008, '#f4f0e6', sd * 0.01, 0.052, -0.01);
    const body = k.mesh(VMat); g.add(body);
    return { g, mag: null, muzzle: V3(0, 0, -0.41), hip: V3(0.17, -0.175, -0.46), adsP: V3(0, -0.058, -0.36), eject: V3(0.03, 0.03, -0.08) };
  }
  function makeKnife() { const g = new THREE.Group(), k = new Kit(); k.box(0.02, 0.03, 0.11, '#1a1a1a', 0, 0, 0.02); k.box(0.004, 0.035, 0.17, '#d8dde2', 0, 0.006, -0.12); k.box(0.03, 0.012, 0.01, '#555', 0, 0, -0.035); const hk = new Kit(); hk.box(0.05, 0.07, 0.08, '#1a1a1a', 0, -0.01, 0.03); limb(hk, V3(0, -0.03, 0.06), V3(0.12, -0.25, 0.32), 0.042, '#24282c'); g.add(k.mesh(VMat), hk.mesh(VSkin)); g.visible = false; return g; }
  const GUN = { ar: makeAR(), pistol: makePistol() }, knifeVM = makeKnife();
  const vmRoot = new THREE.Group(); vmScene.add(vmRoot); vmRoot.add(GUN.ar.g, GUN.pistol.g, knifeVM);
  const vmFlash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); vmFlash.visible = false; vmRoot.add(vmFlash);
  const shells = [], shellGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.022, 6), shellMat = new THREE.MeshStandardMaterial({ color: '#d8a23a', metalness: 1, roughness: 0.3 });

  // ---------------- post ----------------
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: lowEnd ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt);
  const pass1 = new RenderPass(scene, camera), pass2 = new RenderPass(vmScene, vmCam); pass2.clear = false; pass2.clearDepth = true;
  composer.addPass(pass1); composer.addPass(pass2);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.22, 0.5, 2.6); if (!lowEnd) composer.addPass(bloom);
  composer.addPass(new OutputPass());
  function resize() {
    const w = ui.root.clientWidth || innerWidth, h = ui.root.clientHeight || innerHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = vmCam.aspect = w / h; camera.updateProjectionMatrix(); vmCam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(ui.root); resize();

  // ---------------- guards ----------------
  const P = { x: 0, y: 0, z: 0, vx: 0, vz: 0, vy: 0, yaw: 0, pitch: 0, ground: true, crouch: false, h: 1.75, eye: 1.62, eyeS: 1.62, hp: 100, alive: true, speed: 0, inside: false };
  let R = null;    // the current run
  const G = createGuards(scene, W, phys, {
    accuracy: () => 1,
    shoot(g, hit, from, dist) {
      if (!R || st !== 'play') return;
      const pan = clamp(-Math.sin(angDiff(P.yaw + Math.PI, Math.atan2(g.x - P.x, g.z - P.z))), -1, 1) * 0.8;
      audio && audio.enemyShot(dist, pan, P.inside);
      const to = new THREE.Vector3(P.x, P.y + P.eye - 0.35, P.z);
      if (!hit) { to.x += rr(-0.9, 0.9); to.y += rr(-0.5, 0.7); to.z += rr(-0.9, 0.9); if (dist < 25 && Math.random() < 0.5) audio && audio.whiz(pan); }
      const d = to.clone().sub(from), L = d.length(); d.divideScalar(L);
      const w = phys.ray(from.x, from.y, from.z, d.x, d.y, d.z, L, 'R');
      if (w) { const hx = from.x + d.x * w.t, hy = from.y + d.y * w.t, hz = from.z + d.z * w.t; tracer(from, new THREE.Vector3(hx, hy, hz)); decal(hx, hy, hz, w.nx, w.ny, w.nz); burst(hx, hy, hz, 4, ['#bbb', '#888'], 1.5, 0.4, 6, 0.025, w.nx, w.ny, w.nz); return; }
      breakGlassAlong(from, d, L);
      tracer(from, to);
      if (hit) hurt(7 + Math.random() * 3, g);
    },
    died(g, head, how) {
      R.kills++; if (head) R.heads++; if (how === 'knife') R.knives++;
      feed(head ? T('HEADSHOT', 'COLPO ALLA TESTA') + ' +150' : how === 'knife' ? T('SILENT TAKEDOWN', 'ELIMINAZIONE SILENZIOSA') + ' +150' : T('ELIMINATED', 'ELIMINATO') + ' +100', head || how === 'knife');
      R.score += head || how === 'knife' ? 150 : 100; hitMark(true); audio && audio.kill();
      // a dropped magazine
      const k = new Kit(); k.box(0.05, 0.18, 0.09, '#222', 0, 0.045, 0, 0, 0, Math.PI / 2); k.box(0.052, 0.03, 0.092, '#d6a521', 0.08, 0.045, 0, 0, 0, Math.PI / 2);
      const m = k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.4, emissive: '#3a2a00' })); m.position.set(g.x + Math.sin(g.yaw) * 0.6, g.y + 0.02, g.z + Math.cos(g.yaw) * 0.6); scene.add(m);
      pickups.push({ kind: 'mag', mesh: m, p: m.position.clone(), on: true });
    },
    spotted(g, was) { if (!R) return; if (!R.spotted) { R.spotted = true; feed(T('SPOTTED!', 'SCOPERTO!'), false, true); } audio && audio.spotted(); },
    shout(g) { const pan = clamp(-Math.sin(angDiff(P.yaw + Math.PI, Math.atan2(g.x - P.x, g.z - P.z))), -1, 1); audio && audio.shout(pan); },
    heard() { },
    doorOpened() { },
  }, flashTex);

  // ---------------- input ----------------
  const K = {}; let lmb = false, rmb = false, locked = false, mdx = 0, mdy = 0;
  const onKey = (e, down) => {
    if (st !== 'play') { if (down && e.code === 'Escape' && st === 'menu') { } return; }
    K[e.code] = down;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    if (!down) return;
    if (e.code === 'KeyR') startReload();
    if (e.code === 'Digit1') swapTo('ar'); if (e.code === 'Digit2') swapTo('pistol');
    if (e.code === 'KeyV' || e.code === 'KeyF') melee();
    if (e.code === 'KeyC') toggleCrouch();
    if (e.code === 'KeyP') pauseGame();
    if (e.code === 'KeyM') { save.mute = !save.mute; audio && audio.setMute(save.mute); host.save(); }
  };
  const kd = e => onKey(e, true), ku = e => onKey(e, false);
  const mm = e => { if (locked && st === 'play' && !paused) { mdx += e.movementX || 0; mdy += e.movementY || 0; } };
  const md = e => { if (st !== "play" || paused) return; audio && audio.resume(); if (!locked) lockPointer(); if (e.button === 0) lmb = true; if (e.button === 2) rmb = true; };
  const mu = e => { if (e.button === 0) lmb = false; if (e.button === 2) rmb = false; };
  const wheel = e => { if (st === 'play' && locked) swapTo(R.cur === 'ar' ? 'pistol' : 'ar'); };
  const ctx = e => e.preventDefault();
  const plc = () => { locked = document.pointerLockElement === ui.canvas; ui.lock.hidden = locked || st !== 'play' || paused; if (!locked && st === 'play' && !paused) pauseGame(); };
  addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('mousemove', mm); ui.canvas.addEventListener('mousedown', md); addEventListener('mouseup', mu);
  ui.canvas.addEventListener('wheel', wheel, { passive: true }); ui.root.addEventListener('contextmenu', ctx); document.addEventListener('pointerlockchange', plc);
  function lockPointer() { try { const r = ui.canvas.requestPointerLock({ unadjustedMovement: true }); if (r && r.catch) r.catch(() => { try { ui.canvas.requestPointerLock(); } catch (e) { } }); } catch (e) { try { ui.canvas.requestPointerLock(); } catch (x) { } } }

  // ---------------- the run ----------------
  let st = 'menu', paused = false, raf = 0, last = performance.now(), t = 0, orbit = 0, shake = 0;
  const dirs = [];
  function newRun() {
    // reset the house
    for (const g of W.glass) { g.broken = false; g.mesh.visible = true; } W.slider.broken = false; W.slider.block.on = true;
    W.doorOpen = false; W.doorBox.on = true; W.door.rotation.y = 0;
    W.duckRoot.visible = true; W.duckRoot.userData.case.visible = true;
    for (const g of G.list) scene.remove(g.m.root); G.list.length = 0; for (const s of W.guards) G.spawn(s[0], s[1], s[2], s[3], s[4]); G.setAlarm(false, P);
    for (const p of pickups) scene.remove(p.mesh); pickups.length = 0; W.medkits.forEach(p => makePickup('med', p)); W.ammo.forEach(p => makePickup('ammo', p));
    for (const d of decals) scene.remove(d); decals.length = 0; parts.length = 0;
    suv.visible = false; suvBox.on = false;
    Object.assign(P, { x: W.spawn.x, y: 0, z: W.spawn.z, vx: 0, vz: 0, vy: 0, yaw: -0.08, pitch: 0.02, crouch: false, h: 1.75, eye: 1.62, eyeS: 1.62, hp: 100, alive: true, speed: 0, ground: true });
    R = { t: 0, stage: 0, kills: 0, heads: 0, knives: 0, shots: 0, hits: 0, score: 0, spotted: false, cur: 'ar', ammo: { ar: { mag: WEAP.ar.mag, res: WEAP.ar.res }, pistol: { mag: WEAP.pistol.mag, res: WEAP.pistol.res } },
      fireCD: 0, reload: 0, swap: 0, ads: 0, bloom: 0, kick: 0, recoilDebt: 0, knife: 0, use: 0, useKind: null, lastHurt: -9, stepD: 0, bob: 0, swayX: 0, swayY: 0, suvT: -1, radioT: 0, heartT: 0, alarm: false, grabT: 0, done: false, lowAmmo: false };
    dirs.length = 0; ui.dirs.innerHTML = ''; ui.feed.innerHTML = '';
    GUN.ar.g.visible = true; GUN.pistol.g.visible = false;
    setObjective();
  }
  function setObjective() {
    const s = R.stage;
    ui.obj.textContent = s === 0 ? T('Break into the house', 'Entra in casa') : s === 1 ? T('Find the Golden Dueck', 'Trova il Dueck d\'Oro') : T('Get back to the van!', 'Torna al furgone!');
    ui.objSub.textContent = s === 0 ? T('Pick the front door lock, shoot out the back slider, or try the open garage.', 'Scassina la porta, spara alla vetrata sul retro o prova il garage aperto.') : s === 1 ? T('It\'s upstairs, in the bonus room.', 'È di sopra, nella stanza dei giochi.') : T('Security is calling in backup. Move!', 'La sicurezza chiama rinforzi. Muoviti!');
  }
  function startGame() {
    newRun(); st = 'play'; paused = false;
    ui.menu.hidden = true; ui.title.hidden = true; ui.over.hidden = true; ui.pause.hidden = true; ui.hud.hidden = false; ui.root.classList.add('play');
    ui.x.hidden = true;
    audio && audio.resume(); lockPointer();
    bigMsg(T('GOLDEN DUECK HEIST', 'IL COLPO DEL DUECK D\'ORO'), T('Get in. Get the duck. Get out.', 'Entra. Prendi il papero. Esci.'));
  }
  function pauseGame() {
    if (st !== 'play' || paused) return; paused = true; lmb = rmb = false; for (const k in K) K[k] = false;
    if (document.pointerLockElement) document.exitPointerLock();
    ui.pause.hidden = false; ui.lock.hidden = true; ui.x.hidden = false;
    ui.pause.innerHTML = `<h2>${T('Paused', 'In pausa')}</h2><button class="gh-go" data-a="resume">${T('Resume', 'Riprendi')}</button>
      <div class="gh-set">${T('Mouse', 'Mouse')} <input type="range" min="0.3" max="3" step="0.05" value="${save.sens || 1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn" data-a="restart">${T('Restart', 'Ricomincia')}</button><button class="gh-btn" data-a="mute">${save.mute ? T('Sound off', 'Audio off') : T('Sound on', 'Audio on')}</button><button class="gh-btn" data-a="quit">${T('Quit', 'Esci')}</button></div>`;
  }
  function resume() { paused = false; ui.pause.hidden = true; ui.x.hidden = true; last = performance.now(); lockPointer(); }
  function showMenu() {
    st = 'menu'; paused = false; ui.hud.hidden = true; ui.over.hidden = true; ui.pause.hidden = true; ui.lock.hidden = true; ui.title.hidden = false; ui.menu.hidden = false; ui.x.hidden = false; ui.root.classList.remove('play');
    if (document.pointerLockElement) document.exitPointerLock();
    const best = save.best ? fmtT(save.best) : '—';
    ui.menu.innerHTML = `<div class="gh-stats"><div><small>${T('Heists', 'Colpi')}</small><b>${save.wins || 0}</b></div><div><small>${T('Best time', 'Record')}</small><b>${best}</b></div><div><small>${T('Takedowns', 'Eliminati')}</small><b>${save.kills || 0}</b></div><div><small>${T('Headshots', 'Alla testa')}</small><b>${save.heads || 0}</b></div></div>
      <button class="gh-go" data-a="play">${T('Start the heist', 'Inizia il colpo')}</button>
      <div class="gh-set">${T('Mouse', 'Mouse')} <input type="range" min="0.3" max="3" step="0.05" value="${save.sens || 1}" data-a="sens"></div>
      <div class="gh-row"><button class="gh-btn ${save.gfx !== 'lo' ? 'on' : ''}" data-a="gfx">${save.gfx === 'lo' ? T('Graphics: fast', 'Grafica: veloce') : T('Graphics: high', 'Grafica: alta')}</button><button class="gh-btn" data-a="mute">${save.mute ? T('Sound off', 'Audio off') : T('Sound on', 'Audio on')}</button></div>
      <div class="gh-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${T('move', 'muoviti')} · ${T('mouse', 'mouse')} ${T('look', 'guarda')} · <kbd>click</kbd> ${T('shoot', 'spara')} · <kbd>right-click</kbd>/<kbd>Q</kbd> ${T('aim', 'mira')}<br><kbd>R</kbd> ${T('reload', 'ricarica')} · <kbd>1</kbd><kbd>2</kbd> ${T('rifle / silenced pistol', 'fucile / pistola silenziata')} · <kbd>V</kbd> ${T('knife', 'coltello')} · <kbd>E</kbd> ${T('use', 'usa')}<br><kbd>C</kbd> ${T('crouch', 'accovacciati')} · <kbd>Shift</kbd> ${T('sprint', 'corri')} · <kbd>Space</kbd> ${T('jump', 'salta')} · <kbd>Esc</kbd> ${T('pause', 'pausa')}<br>${T('The rifle is loud and brings everyone running. The pistol is silenced. A knife from behind is silent too.', 'Il fucile è rumoroso e attira tutti. La pistola è silenziata. Anche il coltello alle spalle è silenzioso.')}</div>`;
  }
  const fmtT = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function endRun(win) {
    if (st !== 'play') return;
    st = 'over'; R.done = true; lmb = rmb = false; for (const k in K) K[k] = false;
    if (document.pointerLockElement) document.exitPointerLock();
    audio && audio.alarm(false); audio && audio.music(0); audio && (win ? audio.win() : audio.lose());
    const ghost = win && !R.spotted, time = R.t;
    let m = win ? 30 + R.kills * 1.5 + R.heads + R.knives + (ghost ? 25 : 0) + Math.max(0, (300 - time) / 12) : R.kills * 0.6;
    const pay = m > 0 ? host.pay(m) : 0;
    save.runs = (save.runs || 0) + 1; save.kills = (save.kills || 0) + R.kills; save.heads = (save.heads || 0) + R.heads; save.earned = (save.earned || 0) + pay;
    let nb = false; if (win) { save.wins = (save.wins || 0) + 1; if (ghost) save.ghosts = (save.ghosts || 0) + 1; if (!save.best || time < save.best) { save.best = Math.round(time); nb = true; } }
    host.save();
    const acc = R.shots ? Math.round(R.hits / R.shots * 100) : 0;
    ui.hud.hidden = true; ui.root.classList.remove('play'); ui.over.hidden = false; ui.x.hidden = false; ui.lock.hidden = true;
    ui.over.innerHTML = `<h2 class="${win ? '' : 'bad'}">${win ? T('Heist <i>complete</i>', 'Colpo <i>riuscito</i>') : T('<i>Busted</i>', '<i>Preso</i>')}</h2>
      <p class="sub">${win ? (ghost ? T('In and out without anyone seeing you. A ghost.', 'Dentro e fuori senza farti vedere. Un fantasma.') : T('The Golden Dueck is in the van. Drive!', 'Il Dueck d\'Oro è nel furgone. Vai!')) : T('Security got you. The duck stays in the house.', 'La sicurezza ti ha preso. Il papero resta in casa.')}</p>
      <div class="gh-stats"><div><small>${T('Time', 'Tempo')}</small><b>${fmtT(time)}${nb ? ' ★' : ''}</b></div><div><small>${T('Takedowns', 'Eliminati')}</small><b>${R.kills}</b></div><div><small>${T('Headshots', 'Alla testa')}</small><b>${R.heads}</b></div><div><small>${T('Accuracy', 'Precisione')}</small><b>${acc}%</b></div><div><small>${T('Knife', 'Coltello')}</small><b>${R.knives}</b></div><div><small>${T('Score', 'Punti')}</small><b>${R.score + (win ? 1000 : 0)}</b></div></div>
      ${pay ? `<div class="gh-pay">+ ${esc(host.fmt(pay))} Duecks</div>` : ''}
      <button class="gh-go" data-a="play">${win ? T('Do it again', 'Ancora') : T('Try again', 'Riprova')}</button>
      <div class="gh-row"><button class="gh-btn" data-a="menu">${T('Menu', 'Menu')}</button><button class="gh-btn" data-a="quit">${T('Back to the games', 'Torna ai giochi')}</button></div>`;
  }
  ui.root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || b.tagName === 'INPUT') return;
    const a = b.dataset.a; audio && audio.resume();
    if (a === 'play') startGame();
    else if (a === 'resume') resume();
    else if (a === 'restart') { ui.pause.hidden = true; startGame(); }
    else if (a === 'menu') showMenu();
    else if (a === 'quit') host.close();
    else if (a === 'mute') { save.mute = !save.mute; audio && audio.setMute(save.mute); host.save(); b.textContent = save.mute ? T('Sound off', 'Audio off') : T('Sound on', 'Audio on'); }
    else if (a === 'gfx') { save.gfx = save.gfx === 'lo' ? 'hi' : 'lo'; host.save(); b.textContent = save.gfx === 'lo' ? T('Graphics: fast (next time)', 'Grafica: veloce (alla prossima)') : T('Graphics: high (next time)', 'Grafica: alta (alla prossima)'); b.classList.toggle('on', save.gfx !== 'lo'); }
  });
  ui.root.addEventListener('input', e => { if (e.target.dataset.a === 'sens') { save.sens = +e.target.value; host.save(); } });
  ui.lock.addEventListener('click', () => lockPointer());
  ui.x.onclick = () => host.close();

  // ---------------- HUD helpers ----------------
  let hmT = 0;
  function hitMark(kill, head) { ui.hm.classList.toggle('k', !!kill); ui.hm.classList.toggle('h', !kill && !!head); ui.hm.style.opacity = 1; hmT = 0.18; }
  function feed(text, gold, red) { const d = document.createElement('div'); d.textContent = text; if (gold) d.className = 'h'; if (red) d.style.color = '#ff5a4a'; ui.feed.appendChild(d); setTimeout(() => d.remove(), 1500); while (ui.feed.children.length > 4) ui.feed.firstChild.remove(); }
  function bigMsg(a, b) { ui.msg.querySelector('b').textContent = a; ui.msg.querySelector('span').textContent = b; ui.msg.classList.remove('show'); void ui.msg.offsetWidth; ui.msg.classList.add('show'); }
  function hurt(d, g) {
    if (!P.alive) return;
    P.hp -= d; R.lastHurt = t; shake = Math.min(1, shake + 0.35);
    ui.flash.style.opacity = 0.25; audio && Math.random() < 0.4 && audio.hurt();
    const el = document.createElement('i'); ui.dirs.appendChild(el); dirs.push({ el, x: g.x, z: g.z, t: 1.2 });
    if (P.hp <= 0) { P.hp = 0; P.alive = false; setTimeout(() => endRun(false), 1300); bigMsg(T('DOWN', 'A TERRA'), ''); }
  }

  // ---------------- weapons ----------------
  const W_ = () => WEAP[R.cur], A_ = () => R.ammo[R.cur];
  function swapTo(k) { if (!R || R.cur === k || R.swap > 0 || st !== 'play') return; R.cur = k; R.swap = 0.45; R.reload = 0; audio && audio.swap(); }
  function startReload() { const w = W_(), a = A_(); if (R.reload > 0 || R.swap > 0 || a.mag >= w.mag || a.res <= 0) return; R.reload = w.reload; audio && audio.reload(w.reload / 2); }
  function finishReload() { const w = W_(), a = A_(), n = Math.min(w.mag - a.mag, a.res); a.mag += n; a.res -= n; }
  function toggleCrouch() { if (P.crouch) { if (phys.ceilingAt(P.x, P.z, 0.3, P.y + 1.2) > P.y + 1.78) P.crouch = false; } else P.crouch = true; }
  function rayBox(ox, oy, oz, dx, dy, dz, b) {
    const ix = 1 / (dx || 1e-12), iy = 1 / (dy || 1e-12), iz = 1 / (dz || 1e-12);
    let t0 = (b.x0 - ox) * ix, t1 = (b.x1 - ox) * ix; if (t0 > t1) [t0, t1] = [t1, t0];
    let u0 = (b.y0 - oy) * iy, u1 = (b.y1 - oy) * iy; if (u0 > u1) [u0, u1] = [u1, u0]; t0 = Math.max(t0, u0); t1 = Math.min(t1, u1);
    let v0 = (b.z0 - oz) * iz, v1 = (b.z1 - oz) * iz; if (v0 > v1) [v0, v1] = [v1, v0]; t0 = Math.max(t0, v0); t1 = Math.min(t1, v1);
    return t1 >= t0 && t1 >= 0 ? Math.max(0, t0) : -1;
  }
  function breakGlass(gl) {
    if (gl.broken) return; gl.broken = true; gl.mesh.visible = false;
    if (gl.door) { W.slider.broken = true; W.slider.block.on = false; }
    const c = gl.center; burst(c.x, c.y, c.z, 40, ['#cfe6f2', '#ffffff', '#9fc4d8'], 2.2, 1.2, 10, 0.05);
    audio && audio.glass(Math.hypot(c.x - P.x, c.z - P.z));
    G.noise(c.x, c.y, c.z, gl.door ? 16 : 12, 'glass');
  }
  function breakGlassAlong(o, d, maxT) { for (const gl of W.glass) { if (gl.broken) continue; const tt = rayBox(o.x, o.y, o.z, d.x, d.y, d.z, gl.b); if (tt >= 0 && tt < maxT) breakGlass(gl); } }
  const fwd = new THREE.Vector3(), rgt = new THREE.Vector3(), up = new THREE.Vector3();
  function fire() {
    const w = W_(), a = A_(), gun = GUN[R.cur];
    a.mag--; R.fireCD = 60 / w.rpm; R.kick = 1; R.shots++;
    audio && (R.cur === 'ar' ? audio.rifle() : audio.pistol());
    G.noise(P.x, P.y, P.z, w.noise, 'shot');
    // flash, light, shell
    vmFlash.visible = true; vmFlash.material.rotation = Math.random() * 6; const fs = R.cur === 'ar' ? rr(0.16, 0.22) : 0.09; vmFlash.scale.set(fs, fs, fs); R.flashT = 0.045;
    camera.getWorldDirection(fwd); mLight.position.copy(camera.position).addScaledVector(fwd, 0.8); mLight.intensity = R.cur === 'ar' ? 26 : 6;
    let s = shells.find(s => s.life <= 0); if (!s) { s = { mesh: new THREE.Mesh(shellGeo, shellMat), life: 0 }; vmRoot.add(s.mesh); shells.push(s); }
    s.mesh.position.copy(gun.eject).applyMatrix4(gun.g.matrix); s.v = new THREE.Vector3(rr(0.8, 1.3), rr(0.9, 1.4), rr(0, 0.3)); s.life = 0.6; s.mesh.visible = true; s.mesh.rotation.set(rr(0, 3), rr(0, 3), 0);
    // where the bullet goes
    const moving = Math.hypot(P.vx, P.vz);
    const spread = lerp(w.hip, w.ads, R.ads) + R.bloom + (P.ground ? 0 : 0.05) + moving * (1 - R.ads * 0.7) * 0.006 - (P.crouch ? 0.006 : 0);
    rgt.set(1, 0, 0).applyQuaternion(camera.quaternion); up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const a1 = Math.random() * 6.283, r1 = Math.sqrt(Math.random()) * Math.max(0, spread);
    const dir = fwd.clone().addScaledVector(rgt, Math.cos(a1) * r1).addScaledVector(up, Math.sin(a1) * r1).normalize();
    const o = camera.position;
    const wall = phys.ray(o.x, o.y, o.z, dir.x, dir.y, dir.z, 200, 'R'), wt = wall ? wall.t : 200;
    const gh = G.rayHit(o.x, o.y, o.z, dir.x, dir.y, dir.z, wt);
    const endT = gh ? gh.t : wt;
    breakGlassAlong(o, dir, endT);
    if (gh) {
      R.hits++;
      const hx = o.x + dir.x * gh.t, hy = o.y + dir.y * gh.t, hz = o.z + dir.z * gh.t;
      burst(hx, hy, hz, gh.head ? 14 : 8, ['#8a0a0a', '#b01515', '#5a0505'], 1.6, 0.5, 8, 0.03, -dir.x, -dir.y, -dir.z);
      const killed = G.damage(gh.g, gh.head ? w.head : w.dmg * rr(0.9, 1.1), gh.head, P, 'gun');
      if (!killed) { hitMark(false, gh.head); audio && (gh.head ? audio.head() : audio.hit()); R.score += 10; }
      else if (gh.head) audio && audio.head();
    } else if (wall) {
      const hx = o.x + dir.x * wt, hy = o.y + dir.y * wt, hz = o.z + dir.z * wt;
      decal(hx, hy, hz, wall.nx, wall.ny, wall.nz);
      burst(hx, hy, hz, 6, ['#d8d2c4', '#a8a296', '#6a665e'], 1.8, 0.5, 7, 0.03, wall.nx, wall.ny, wall.nz);
      if (Math.random() < 0.3) burst(hx, hy, hz, 3, ['#ffd27a', '#fff2c0'], 3, 0.18, 4, 0.012, wall.nx, wall.ny, wall.nz);
      audio && Math.hypot(hx - P.x, hz - P.z) < 20 && audio.impact('wall');
    }
    if (R.cur === 'ar' && R.shots % 2 === 0) { const from = new THREE.Vector3().copy(gun.muzzle).applyMatrix4(gun.g.matrix); const wp = camera.position.clone().addScaledVector(fwd, 0.6).addScaledVector(rgt, 0.12).addScaledVector(up, -0.1); tracer(wp, o.clone().addScaledVector(dir, Math.min(endT, 60))); void from; }
    R.bloom = Math.min(0.08, R.bloom + w.bloom);
    const kickUp = w.recoil * (1 - R.ads * 0.35) * (P.crouch ? 0.75 : 1);
    P.pitch += kickUp; R.recoilDebt += kickUp; P.yaw += rr(-1, 1) * w.recoil * 0.3;
  }
  function melee() {
    if (!R || R.knife > 0 || R.reload > 0 || st !== 'play') return;
    R.knife = 0.55; audio && audio.knife();
    camera.getWorldDirection(fwd);
    let best = null, bd = 2.1;
    for (const g of G.list) {
      if (g.state === 'dead') continue;
      const dx = g.x - P.x, dz = g.z - P.z, d = Math.hypot(dx, dz); if (d > bd || Math.abs(g.y - P.y) > 1) continue;
      const ang = Math.acos(clamp((dx * fwd.x + dz * fwd.z) / (d * Math.hypot(fwd.x, fwd.z) || 1), -1, 1)); if (ang > 0.7) continue;
      best = g; bd = d;
    }
    if (best) {
      const behind = Math.abs(angDiff(best.yaw, Math.atan2(P.x - best.x, P.z - best.z))) > 1.9;
      const silent = best.state !== 'combat' || behind;
      setTimeout(() => { if (best.state === 'dead' || !R || R.done) return; const k = G.damage(best, silent ? 999 : 60, false, P, 'knife'); burst(best.x, best.y + 1.2, best.z, 10, ['#8a0a0a', '#b01515'], 1.5, 0.5, 8, 0.03); if (!k) hitMark(false); else R.score += 50; }, 140);
    }
    for (const gl of W.glass) if (!gl.broken && gl.center.distanceTo(camera.position) < 1.6) { breakGlass(gl); break; }
    G.noise(P.x, P.y, P.z, 1.5, 'knife');
  }

  // ---------------- the loop ----------------
  const tmpV = new THREE.Vector3();
  function step(dt) {
    t += dt;
    W.update(dt, t);
    if (st === 'play' && !paused) tickPlay(dt);
    else if (st !== 'play') { // menu: a slow drift around the front of the house
      orbit += dt * 0.05;
      const a = Math.sin(orbit) * 0.9, r = 31;
      camera.position.set(1.5 + Math.sin(a) * r, 7.5 + Math.sin(orbit * 0.7) * 1.2, -3 + Math.cos(a) * r);
      camera.lookAt(1.5, 3.6, -4); camera.fov = 50; camera.updateProjectionMatrix();
      G.update(dt, { x: 0, y: -50, z: 200, alive: false, eye: 1.6, speed: 0 }, t);
    }
    // particles
    let n = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += dt; if (p.t >= p.life) { parts.splice(i, 1); continue; }
      p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.vx *= 0.97; p.vz *= 0.97;
      if (p.y < 0.01) { p.y = 0.01; p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; }
      const k = 1 - p.t / p.life, sc = p.s * (0.4 + k * 0.6);
      _e.set(p.r + p.t * 5, p.r, 0); _q.setFromEuler(_e); _m4.compose(_v.set(p.x, p.y, p.z), _q, _s.set(sc, sc, sc)); pMesh.setMatrixAt(n, _m4); pMesh.setColorAt(n, _c.set(p.c)); n++;
    }
    pMesh.count = n; if (n) { pMesh.instanceMatrix.needsUpdate = true; pMesh.instanceColor.needsUpdate = true; }
    for (const tr of tracers) if (tr.life > 0) { tr.life -= dt; if (tr.life <= 0) tr.mesh.visible = false; }
    if (mLight.intensity > 0) mLight.intensity = Math.max(0, mLight.intensity - dt * 600);
    for (const p of pickups) if (p.on) { p.mesh.rotation.y += dt * 1.5; }
    // the duck turns slowly on its pedestal
    if (W.duckRoot.visible) { W.duckRoot.rotation.y += dt * 0.6; W.duckRoot.position.y = F1 + 1.12 + Math.sin(t * 1.4) * 0.015; }
  }

  function tickPlay(dt) {
    R.t += dt;
    const w = W_(), a = A_(), gun = GUN[R.cur];
    // ---- look ----
    const sens = (save.sens || 1) * 0.0021 * (1 - R.ads * 0.45);
    P.yaw -= mdx * sens; P.pitch -= mdy * sens; R.swayX += mdx * 0.00025; R.swayY += mdy * 0.00025; mdx = mdy = 0;
    const kl = (K.ArrowLeft ? 1 : 0) - (K.ArrowRight ? 1 : 0), ku_ = (K.ArrowUp ? 1 : 0) - (K.ArrowDown ? 1 : 0);
    P.yaw += kl * dt * 2.2 * (save.sens || 1); P.pitch += ku_ * dt * 1.6 * (save.sens || 1);
    // recoil settles back when you stop shooting
    if (!lmb || a.mag === 0) { const back = Math.min(R.recoilDebt, R.recoilDebt * dt * 7 + dt * 0.01); P.pitch -= back; R.recoilDebt -= back; }
    P.pitch = clamp(P.pitch, -1.45, 1.45);
    // ---- move ----
    if (P.alive) {
      const f = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0), s = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0);
      const sprint = K.ShiftLeft && f > 0 && !P.crouch && R.ads < 0.3 && R.reload <= 0;
      const sp = P.crouch ? 2.2 : R.ads > 0.5 ? 2.7 : sprint ? 6.6 : 4.4;
      const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), rx = Math.cos(P.yaw), rz = -Math.sin(P.yaw);
      let wx = fx * f + rx * s, wz = fz * f + rz * s; const wl = Math.hypot(wx, wz); if (wl > 0) { wx /= wl; wz /= wl; }
      const acc = P.ground ? 12 : 2.5;
      P.vx += (wx * sp - P.vx) * Math.min(1, dt * acc); P.vz += (wz * sp - P.vz) * Math.min(1, dt * acc);
      if (K.Space && P.ground) { P.vy = 5.4; P.ground = false; if (P.crouch) toggleCrouch(); }
      P.sprint = sprint;
    } else { P.vx *= 0.9; P.vz *= 0.9; }
    const ox = P.x, oz = P.z;
    P.x += P.vx * dt; P.z += P.vz * dt;
    phys.collide(P, 0.32, P.h);
    P.vy -= 17 * dt;
    let ny = P.y + P.vy * dt;
    const gr = phys.groundAt(P.x, P.z, 0.26, P.y);
    if (P.vy > 0) { const c = phys.ceilingAt(P.x, P.z, 0.3, P.y + 0.3); if (ny + P.h > c) { ny = c - P.h; P.vy = 0; } }
    if (ny <= gr || (P.ground && P.vy <= 0 && P.y - gr < 0.48)) { if (!P.ground && P.vy < -5) audio && audio.land(); if (gr > P.y + 0.02) P.eyeS -= (gr - P.y); P.y = gr; P.vy = 0; P.ground = true; }
    else { P.y = ny; P.ground = false; }
    P.speed = Math.hypot(P.x - ox, P.z - oz) / dt;
    const th = P.crouch ? 1.15 : 1.75; P.h += (th - P.h) * Math.min(1, dt * 12); P.eye = P.h - 0.13;
    P.eyeS += (P.eye - P.eyeS) * Math.min(1, dt * 14);
    P.inside = W.inside(P);
    // footsteps
    if (P.ground && P.speed > 0.5) {
      R.stepD += P.speed * dt; R.bob += P.speed * dt * 1.9;
      if (R.stepD > (P.sprint ? 1.9 : 1.6)) {
        R.stepD = 0;
        const surf = P.inside ? (P.y > 2 || (P.x < -3 && P.z > -5) ? 'carpet' : 'hard') : (P.z > 34.4 || (P.x > -6 && P.x < -1 && P.z > 2.8) || (P.x > 15 && P.x < 19.6) ? 'hard' : 'grass');
        audio && audio.step(surf, P.sprint); if (P.sprint) G.noise(P.x, P.y, P.z, 7, 'steps'); else if (!P.crouch) G.noise(P.x, P.y, P.z, 2.2, 'steps');
      }
    }
    // ---- weapon state ----
    R.fireCD -= dt; R.knife -= dt; R.bloom = Math.max(0, R.bloom - dt * 0.12); R.kick *= Math.exp(-dt * 16);
    if (R.flashT > 0) { R.flashT -= dt; if (R.flashT <= 0) vmFlash.visible = false; }
    if (R.swap > 0) { R.swap -= dt; GUN.ar.g.visible = R.cur === 'ar' || (R.swap > 0.22 && R.cur !== 'ar'); GUN.pistol.g.visible = !GUN.ar.g.visible; }
    if (R.reload > 0) { R.reload -= dt; if (R.reload <= 0) finishReload(); }
    const adsWant = (rmb || K.KeyQ) && R.reload <= 0 && R.swap <= 0 && !P.sprint && R.knife <= 0 && P.alive;
    R.ads += ((adsWant ? 1 : 0) - R.ads) * Math.min(1, dt * 12);
    if (lmb && P.alive && R.fireCD <= 0 && R.reload <= 0 && R.swap <= 0 && R.knife <= 0 && !P.sprint) {
      if (a.mag > 0) { fire(); if (!w.auto) lmb = false; }
      else { audio && audio.dry(); R.fireCD = 0.3; lmb = false; startReload(); }
    }
    // ---- interactions ----
    let can = null;
    if (!W.doorOpen && P.z > -0.2 && Math.hypot(P.x - W.frontDoor.x, P.z - W.frontDoor.z) < 1.3) can = { k: 'door', need: 2.2, txt: T('Hold <kbd>E</kbd> to pick the lock', 'Tieni premuto <kbd>E</kbd> per scassinare') };
    if (R.stage < 2 && Math.hypot(P.x - W.DUCK.x, P.z - W.DUCK.z) < 1.9 && Math.abs(P.y - F1) < 0.6) can = { k: 'duck', need: 0.9, txt: T('Hold <kbd>E</kbd> to take the Golden Dueck', 'Tieni premuto <kbd>E</kbd> per prendere il Dueck d\'Oro') };
    if (can && K.KeyE && P.alive) {
      if (R.useKind !== can.k) { R.useKind = can.k; R.use = 0; }
      R.use += dt; if (can.k === 'door' && Math.random() < dt * 9) audio && audio.pick();
      if (R.use >= can.need) { R.use = 0; R.useKind = null; useDone(can.k); can = null; }
    } else { R.use = 0; R.useKind = null; }
    if (can) { ui.prompt.hidden = false; if (ui.promptT._h !== can.txt) { ui.promptT.innerHTML = can.txt; ui.promptT._h = can.txt; } ui.promptB.style.width = (R.use / can.need * 100) + '%'; ui.promptBar.style.visibility = R.use > 0 ? 'visible' : 'hidden'; }
    else ui.prompt.hidden = true;
    // pickups
    for (const p of pickups) {
      if (!p.on || Math.abs(p.p.y - P.y) > 1 || Math.hypot(p.p.x - P.x, p.p.z - P.z) > 1.1) continue;
      if (p.kind === 'med' && P.hp < 100) { P.hp = 100; take(p); feed(T('+ HEALTH', '+ SALUTE')); audio && audio.heal(); }
      else if (p.kind === 'ammo') { R.ammo.ar.res = Math.max(R.ammo.ar.res, WEAP.ar.max * 0.75 | 0); R.ammo.pistol.res = Math.max(R.ammo.pistol.res, WEAP.pistol.max * 0.75 | 0); take(p); feed(T('+ AMMO', '+ MUNIZIONI')); audio && audio.pickup(); }
      else if (p.kind === 'mag') { R.ammo.ar.res = Math.min(WEAP.ar.max, R.ammo.ar.res + 15); R.ammo.pistol.res = Math.min(WEAP.pistol.max, R.ammo.pistol.res + 6); take(p); audio && audio.pickup(); }
    }
    // stages
    if (R.stage === 0 && P.inside) { R.stage = 1; setObjective(); }
    if (R.stage === 2 && Math.hypot(P.x - W.van.x, P.z - W.van.z) < 4.2 && P.alive) { endRun(true); return; }
    // health comes back if you stay out of the fire
    if (P.alive && t - R.lastHurt > 4.5 && P.hp < 100) P.hp = Math.min(100, P.hp + dt * 22);
    if (P.alive && P.hp < 35) { R.heartT -= dt; if (R.heartT <= 0) { R.heartT = 0.9; audio && audio.heart(); } }
    // backup arrives in a black SUV after the alarm
    if (R.suvT >= 0) {
      R.suvT += dt;
      const k = clamp(R.suvT / 3.2, 0, 1), e = 1 - Math.pow(1 - k, 3);
      suv.visible = true; suv.position.set(lerp(80, 11, e), 0, 41.3);
      if (k >= 1 && !R.suvDone) { R.suvDone = true; suvBox.on = true; for (let i = 0; i < 4; i++) { const g = G.spawn(9 + i * 1.1, 0, 39.3, Math.PI, null); G.toAlert(g, P.x, P.y, P.z, 'alarm'); } feed(T('BACKUP HAS ARRIVED', 'SONO ARRIVATI I RINFORZI'), false, true); }
    }
    if (R.alarm) { R.radioT -= dt; if (R.radioT <= 0) { R.radioT = 3; G.radio(P); } }
    // ---- guards ----
    G.update(dt, P, t);
    // ---- camera ----
    shake = Math.max(0, shake - dt * 2.5);
    const bobA = P.ground ? Math.min(1, P.speed / 4.4) * (1 - R.ads * 0.85) : 0;
    camera.position.set(P.x, P.y + P.eyeS + Math.abs(Math.cos(R.bob)) * 0.045 * bobA - 0.02 * bobA, P.z);
    camera.rotation.set(P.pitch + (Math.random() - 0.5) * shake * 0.02, P.yaw + (Math.random() - 0.5) * shake * 0.02, 0);
    const fovT = lerp(74, w.fov, R.ads) + (P.sprint ? 4 : 0);
    if (Math.abs(camera.fov - fovT) > 0.05) { camera.fov += (fovT - camera.fov) * Math.min(1, dt * 14); camera.updateProjectionMatrix(); }
    vmCam.fov = lerp(58, 44, R.ads); vmCam.updateProjectionMatrix();
    renderer.toneMappingExposure += ((P.inside ? 1.12 : 0.92) - renderer.toneMappingExposure) * Math.min(1, dt * 2);
    vmHemi.intensity = P.inside ? 0.55 : 1.15; vmSun.intensity = P.inside ? 0.6 : 2.2;
    // ---- viewmodel pose ----
    R.swayX *= Math.exp(-dt * 10); R.swayY *= Math.exp(-dt * 10);
    const pose = gun.hip.clone().lerp(gun.adsP, R.ads);
    const bx = Math.sin(R.bob) * 0.012 * bobA, by = -Math.abs(Math.cos(R.bob)) * 0.01 * bobA;
    const sprintK = P.sprint ? 1 : 0; R.sprintK = (R.sprintK || 0) + (sprintK - (R.sprintK || 0)) * Math.min(1, dt * 8);
    let rl = 0; if (R.reload > 0) { const k = 1 - R.reload / w.reload; rl = Math.sin(Math.min(1, k) * Math.PI); }
    let sw = 0; if (R.swap > 0) sw = Math.sin((1 - R.swap / 0.45) * Math.PI);
    let kn = 0; if (R.knife > 0) kn = Math.sin((1 - R.knife / 0.55) * Math.PI);
    gun.g.position.set(pose.x + bx - R.swayX * (1 - R.ads * 0.8) + R.sprintK * 0.03, pose.y + by + R.swayY * (1 - R.ads * 0.8) - rl * 0.06 - sw * 0.25 - kn * 0.2 - R.sprintK * 0.03, pose.z + R.kick * (R.cur === 'ar' ? 0.045 : 0.03) * (1 - R.ads * 0.4));
    gun.g.rotation.set(R.kick * 0.06 * (1 - R.ads * 0.6) + rl * 0.3 - R.sprintK * 0.25, R.sprintK * 0.6 + rl * 0.15, rl * 0.5 + R.sprintK * 0.15);
    if (gun.mag) { gun.mag.position.copy(gun.magHome); if (R.reload > 0) { const k = 1 - R.reload / w.reload; if (k > 0.15 && k < 0.6) gun.mag.position.y -= Math.min(1, (k - 0.15) / 0.15) * 0.25; } }
    gun.g.updateMatrix();
    vmFlash.position.copy(gun.muzzle).applyMatrix4(gun.g.matrix);
    knifeVM.visible = R.knife > 0; if (knifeVM.visible) { const k = 1 - R.knife / 0.55; knifeVM.position.set(0.18 - k * 0.3, -0.12 + Math.sin(k * Math.PI) * 0.05, -0.3 - Math.sin(k * Math.PI) * 0.12); knifeVM.rotation.set(-0.3, 0.9 - k * 1.8, -0.6 + k * 0.4); }
    for (const s of shells) if (s.life > 0) { s.life -= dt; s.v.y -= 6 * dt; s.mesh.position.addScaledVector(s.v, dt * 0.35); s.mesh.rotation.x += dt * 20; if (s.life <= 0) s.mesh.visible = false; }
    // ---- music and ambience ----
    let lvl = 0; for (const g of G.list) { if (g.state === 'combat') { lvl = 2; break; } if (g.detect > 0.3 && g.state !== 'dead') lvl = 1; }
    if (R.alarm) lvl = 2; audio && audio.music(lvl); audio && audio.tick(dt, !P.inside);
    hud(dt);
  }
  function take(p) { p.on = false; scene.remove(p.mesh); }
  function useDone(k) {
    if (k === 'door') { W.openDoor(); audio && audio.unlock(); feed(T('DOOR UNLOCKED', 'PORTA APERTA')); G.noise(W.frontDoor.x, W.frontDoor.y, W.frontDoor.z, 3, 'door'); }
    if (k === 'duck') {
      R.stage = 2; R.alarm = true; W.duckRoot.visible = false; W.duckRoot.userData.case.visible = false; R.ghostSoFar = !R.spotted;
      audio && audio.grab(); setTimeout(() => audio && R && !R.done && audio.alarm(true), 700);
      G.setAlarm(true, P); R.suvT = -1; setTimeout(() => { if (R && !R.done) { R.suvT = 0; audio && audio.engine(Math.hypot(P.x - 11, P.z - 41)); } }, 6000);
      R.score += 500; bigMsg(T('YOU HAVE THE GOLDEN DUECK', 'HAI IL DUECK D\'ORO'), T('The alarm is going off. Get to the van!', 'L\'allarme suona. Corri al furgone!'));
      ui.alarm.hidden = false; ui.carry.hidden = false; setObjective();
      const c = W.duckRoot.position; burst(c.x, c.y + 0.2, c.z, 30, ['#ffd23f', '#fff2a0', '#ffb000'], 2, 0.9, 3, 0.03);
    }
  }
  // ---------------- HUD ----------------
  let lastHud = {};
  const setT = (el, k, v) => { if (lastHud[k] !== v) { lastHud[k] = v; el.innerHTML = v; } };
  function hud(dt) {
    const w = W_(), a = A_();
    setT(ui.time, 'time', fmtT(R.t));
    setT(ui.ammoN, 'ammo', `${a.mag}<small>/${a.res}</small>`);
    ui.ammoN.classList.toggle('low', a.mag <= Math.ceil(w.mag * 0.25));
    setT(ui.ammoW, 'wn', esc(N(w.name)));
    setT(ui.ammoR, 'ar', R.reload > 0 ? T('RELOADING', 'RICARICA') : a.mag === 0 && a.res > 0 ? T('PRESS R', 'PREMI R') : a.mag === 0 ? T('NO AMMO', 'SENZA COLPI') : '');
    ui.hp.style.width = P.hp + '%'; ui.hp.classList.toggle('low', P.hp < 35);
    ui.alarm.hidden = !R.alarm; ui.carry.hidden = R.stage < 2;
    ui.vig.style.opacity = clamp((100 - P.hp) / 70, 0, 1) * 0.95;
    const fo = parseFloat(ui.flash.style.opacity || 0); if (fo > 0) ui.flash.style.opacity = Math.max(0, fo - dt * 1.6);
    ui.canvas.style.filter = P.hp < 45 ? `saturate(${(0.3 + P.hp / 45 * 0.7).toFixed(2)})` : '';
    // crosshair opens with spread, hides when aiming down sights
    const moving = Math.hypot(P.vx, P.vz), spread = lerp(w.hip, w.ads, R.ads) + R.bloom + moving * 0.006;
    const px = 6 + spread * 260, op = 1 - R.ads * 1.4;
    const bars = ui.ch.children; bars[0].style.top = (-px - 9) + 'px'; bars[1].style.top = px + 'px'; bars[2].style.left = (-px - 9) + 'px'; bars[3].style.left = px + 'px';
    ui.ch.style.opacity = Math.max(0, op); ui.ch.style.display = P.sprint ? 'none' : '';
    if (hmT > 0) { hmT -= dt; if (hmT <= 0) ui.hm.style.opacity = 0; }
    // damage direction arcs
    for (let i = dirs.length - 1; i >= 0; i--) { const d = dirs[i]; d.t -= dt; if (d.t <= 0) { d.el.remove(); dirs.splice(i, 1); continue; } const rel = angDiff(P.yaw + Math.PI, Math.atan2(d.x - P.x, d.z - P.z)); d.el.style.transform = `rotate(${-rel}rad)`; d.el.style.opacity = Math.min(1, d.t * 1.5); }
    // who's noticing you
    let dh = '';
    for (const g of G.list) { if (g.state === 'dead' || g.state === 'combat' || g.detect < 0.05) continue; const rel = angDiff(P.yaw + Math.PI, Math.atan2(g.x - P.x, g.z - P.z)); const c = g.detect > 0.6 ? '#ff5a4a' : g.detect > 0.3 ? '#ffc52e' : '#ffffff'; dh += `<i style="transform:rotate(${(-rel).toFixed(3)}rad);border-color:${c};opacity:${(0.3 + g.detect * 0.7).toFixed(2)}"></i>`; }
    setT(ui.dets, 'dets', dh);
    // objective marker
    const tg = R.stage === 0 ? tmpV.set(W.frontDoor.x, W.frontDoor.y + 1.2, W.frontDoor.z) : R.stage === 1 ? tmpV.set(W.DUCK.x, W.DUCK.y + 1.3, W.DUCK.z) : tmpV.set(W.van.x, 2.6, W.van.z);
    const dist = Math.hypot(tg.x - P.x, tg.z - P.z), show = !(R.stage === 0 && P.inside) && dist > 2.5;
    let wh = '';
    if (show) {
      const v = tg.clone().project(camera), W2 = ui.root.clientWidth, H2 = ui.root.clientHeight;
      let sx = (v.x * 0.5 + 0.5) * W2, sy = (-v.y * 0.5 + 0.5) * H2; const behind = v.z > 1;
      if (behind) { sx = W2 - sx; sy = H2 - 60; }
      sx = clamp(sx, 50, W2 - 50); sy = clamp(sy, 70, H2 - 90);
      wh = `<div class="gh-wp" style="left:${sx | 0}px;top:${sy | 0}px">${Math.round(dist)} m</div>`;
    }
    setT(ui.wps, 'wp', wh);
    setT(ui.score, 'sc', T(`Kills ${R.kills} · Score ${R.score}`, `Uccisioni ${R.kills} · Punti ${R.score}`));
    minimap(tg);
  }
  // the minimap, like Call of Dueck's: walls around you, turning with you; guards show when they're close or fighting
  const mmg = ui.mm.getContext('2d');
  function minimap(tg) {
    const g = mmg, s = 340, sc = s / 50, c = s / 2;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, s, s); g.fillStyle = 'rgba(10,14,20,.6)'; g.fillRect(0, 0, s, s);
    g.save(); g.translate(c, c); g.rotate(P.yaw);
    const fy = P.y + 1;
    g.fillStyle = 'rgba(200,190,170,.5)';
    for (const b of W.boxes) {
      if (!b.on || !b.P || b.y1 - b.y0 < 1.2 || b.y0 > fy + 0.5 || b.y1 < fy - 0.5) continue;
      const x = (b.x0 - P.x) * sc, z = (b.z0 - P.z) * sc, w = (b.x1 - b.x0) * sc, h = (b.z1 - b.z0) * sc;
      if (x > s || z > s || x + w < -s || z + h < -s) continue;
      g.fillRect(x, z, w, h);
    }
    for (const gd of G.list) {
      if (gd.state === 'dead') continue; const d = Math.hypot(gd.x - P.x, gd.z - P.z);
      if (gd.state !== 'combat' && d > 10 && !R.alarm) continue;
      g.fillStyle = '#ff4a3a'; g.beginPath(); g.arc((gd.x - P.x) * sc, (gd.z - P.z) * sc, 6, 0, 7); g.fill();
    }
    { let mx = (tg.x - P.x) * sc, mz = (tg.z - P.z) * sc; const l = Math.hypot(mx, mz), k = l > s * 0.45 ? s * 0.45 / l : 1; g.fillStyle = '#ffd84a'; g.fillRect(mx * k - 8, mz * k - 8, 16, 16); }
    g.restore();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, c - 12); g.lineTo(c + 8, c + 8); g.lineTo(c - 8, c + 8); g.fill();
  }

  // ---------------- go ----------------
  newRun(); showMenu();
  if (host.debug) Object.assign(host.debug, { P, W, G, camera, scene, renderer, startGame, endRun, run: () => R, state: () => st, keys: K, mouse: (l, r) => { lmb = l; rmb = r; }, look: (dx, dy) => { mdx += dx; mdy += dy; }, setLocked: v => { locked = v; } });
  if (renderer.compileAsync) { try { await renderer.compileAsync(scene, camera); } catch (e) { } }
  ui.load.remove();
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    step(dt);
    vmRoot.visible = st === "play" && P.alive; composer.render(dt);
  }
  raf = requestAnimationFrame(loop);

  return {
    destroy() {
      cancelAnimationFrame(raf); ro.disconnect();
      removeEventListener('keydown', kd); removeEventListener('keyup', ku); removeEventListener('mousemove', mm); removeEventListener('mouseup', mu); document.removeEventListener('pointerlockchange', plc);
      if (document.pointerLockElement) document.exitPointerLock();
      audio && audio.destroy();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) m[k].dispose(); m.dispose(); }); });
      composer.dispose && composer.dispose(); rt.dispose(); pmrem.dispose(); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { }
    },
  };
}
