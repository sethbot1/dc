// Golden Dueck Heist: a first-person shooter in a real-looking suburban house.
// Break in (pick the front door, shoot out the back slider, or walk in through the open garage), fight or sneak past
// Dueck's private security, take the Golden Dueck from the bonus room upstairs, and get back to the van.
// WASD move · mouse look · click shoot · right-click or Q aim · R reload · 1/2 or wheel swap · V knife · E use · C crouch · Shift sprint · Space jump
// Tactical gear: G flashbang · T smoke · B breach charge · X recon drone (click pings guards so you see them through walls)
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { buildWorld, buildGrass, makeVan, makeSUV, F0, F1 } from './house.js';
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
  const sunDir = new THREE.Vector3(-0.78, 0.42, 0.5).normalize();     // late-afternoon sun: warm light, long shadows
  const mkSky = () => { const s = new Sky(); s.scale.setScalar(900); const u = s.material.uniforms; u.turbidity.value = 3.2; u.rayleigh.value = 1.3; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82; u.sunPosition.value.copy(sunDir); return s; };
  { const vs = mkSky(); vs.material.fragmentShader = vs.material.fragmentShader.replace('gl_FragColor = vec4( texColor, 1.0 );', 'gl_FragColor = vec4( min( texColor, vec3( 1.5 ) ), 1.0 );'); scene.add(vs); }   // clamp: the raw HDR sky (sun + mie glow) bloomed into a screen-wide haze
  const pmrem = new THREE.PMREMGenerator(renderer);
  { const es = new THREE.Scene(); es.add(mkSky()); const gp = new THREE.Mesh(new THREE.CircleGeometry(400, 24), new THREE.MeshBasicMaterial({ color: '#55574a' })); gp.rotation.x = -Math.PI / 2; gp.position.y = -2; es.add(gp);
    scene.environment = pmrem.fromScene(es, 0.02, 0.1, 1000).texture; scene.environmentIntensity = 0.4; }
  const sun = new THREE.DirectionalLight('#ffe0b5', 3.2);
  sun.target.position.set(2, 0, -3); sun.position.copy(sunDir).multiplyScalar(80).add(sun.target.position);
  sun.castShadow = true; sun.shadow.mapSize.set(lowEnd ? 2048 : 4096, lowEnd ? 2048 : 4096);
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 10, far: 190 }); sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03; sun.shadow.radius = lowEnd ? 1 : 2.5;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#c9dcff', '#806a52', 0.36); scene.add(hemi);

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
  composer.addPass(pass1);
  // ambient occlusion: soft contact shadows in corners, under furniture and where walls meet (high graphics only)
  let gtao = null;
  if (!lowEnd) { try { gtao = new GTAOPass(scene, camera, 1, 1); gtao.output = GTAOPass.OUTPUT.Default; gtao.blendIntensity = 0.85;
    gtao.updateGtaoMaterial({ radius: 0.55, distanceExponent: 1.4, thickness: 1.2, scale: 1.1, samples: 12, screenSpaceRadius: false });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); // smoke, sparks, glass and other see-through things must not cast AO
    gtao._overrideVisibility = function () { const c = this._visibilityCache; this.scene.traverse(o => { if (o.visible && (o.isPoints || o.isLine || o.isSprite || o.isInstancedMesh && o === pMesh || (o.material && !Array.isArray(o.material) && (o.material.transparent || o.material.blending === THREE.AdditiveBlending)))) { o.visible = false; c.push(o); } }); };
    composer.addPass(gtao); } catch (e) { gtao = null; } }
  composer.addPass(pass2);
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.24, 0.5, 2.4); if (!lowEnd) composer.addPass(bloom);
  composer.addPass(new OutputPass());
  // a light colour grade: a touch of contrast, warm highlights, cool shadows and a soft vignette
  const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, vig: { value: 0.32 }, white: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: `uniform sampler2D tDiffuse;uniform float vig;uniform float white;varying vec2 vUv;
      void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float l=dot(c,vec3(.299,.587,.114));
      c=mix(c,c*vec3(1.04,1.0,.94),smoothstep(.45,1.,l));c=mix(c,c*vec3(.93,.98,1.06),1.-smoothstep(0.,.35,l));
      c=(c-.5)*1.06+.5;c=mix(vec3(l),c,1.08);
      vec2 q=vUv-.5;c*=1.-vig*smoothstep(.25,.85,dot(q,q)*2.2);
      c=mix(c,vec3(1.),white);gl_FragColor=vec4(clamp(c,0.,1.),1.);}` });
  composer.addPass(grade);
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
    smoke: (ax, ay, az, bx, by, bz) => smokeBlocks(ax, ay, az, bx, by, bz),
    drone: () => (drone && drone.alive && drone.out ? drone : null),
    shootDrone(g, hit, from) {
      if (!drone || !drone.alive) return;
      const to = new THREE.Vector3(drone.x + (hit ? 0 : rr(-0.5, 0.5)), drone.y + 0.12 + (hit ? 0 : rr(-0.2, 0.4)), drone.z + (hit ? 0 : rr(-0.5, 0.5)));
      tracer(from, to); audio && audio.enemyShot(Math.hypot(g.x - P.x, g.z - P.z), 0, P.inside);
      if (hit) { drone.hp -= 34; burst(to.x, to.y, to.z, 6, ['#ffd27a', '#fff2c0', '#666'], 2.5, 0.3, 6, 0.015); if (drone.hp <= 0) killDrone(); }
    },
  }, flashTex);

  // ---------------- input ----------------
  const K = {}; let lmb = false, rmb = false, locked = false, mdx = 0, mdy = 0;
  const onKey = (e, down) => {
    if (st !== 'play') { if (down && e.code === 'Escape' && st === 'menu') { } return; }
    K[e.code] = down;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
    if (!down) return;
    if (e.code === 'KeyX') toggleDrone();
    if (R && R.droneOn) { if (e.code === 'Space') droneHop(); if (e.code === 'KeyP') pauseGame(); return; }
    if (e.code === 'KeyG') throwGear('flash'); if (e.code === 'KeyT') throwGear('smoke'); if (e.code === 'KeyB') plantBreach();
    if (e.code === 'KeyR') startReload();
    if (e.code === 'Digit1') swapTo('ar'); if (e.code === 'Digit2') swapTo('pistol');
    if (e.code === 'KeyV' || e.code === 'KeyF') melee();
    if (e.code === 'KeyC') toggleCrouch();
    if (e.code === 'KeyP') pauseGame();
    if (e.code === 'KeyM') { save.mute = !save.mute; audio && audio.setMute(save.mute); host.save(); }
  };
  const kd = e => onKey(e, true), ku = e => onKey(e, false);
  const mm = e => { if (locked && st === 'play' && !paused) { mdx += e.movementX || 0; mdy += e.movementY || 0; } };
  const md = e => { if (st !== "play" || paused) return; audio && audio.resume(); if (!locked) lockPointer(); if (R && R.droneOn) { if (e.button === 0 && locked) dronePing(); return; } if (e.button === 0) lmb = true; if (e.button === 2) rmb = true; };
  const mu = e => { if (e.button === 0) lmb = false; if (e.button === 2) rmb = false; };
  const wheel = e => { if (st === 'play' && locked && !R.droneOn) swapTo(R.cur === 'ar' ? 'pistol' : 'ar'); };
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
    for (const g of G.list) scene.remove(g.m.root); G.list.length = 0; for (const s of W.guards) G.spawn(s[0], s[1], s[2], s[3], s[4], s[5]); G.setAlarm(false, P);
    for (const p of pickups) scene.remove(p.mesh); pickups.length = 0; W.medkits.forEach(p => makePickup('med', p)); W.ammo.forEach(p => makePickup('ammo', p));
    for (const d of decals) scene.remove(d); decals.length = 0; parts.length = 0;
    suv.visible = false; suvBox.on = false;
    Object.assign(P, { x: W.spawn.x, y: 0, z: W.spawn.z, vx: 0, vz: 0, vy: 0, yaw: -0.08, pitch: 0.02, crouch: false, h: 1.75, eye: 1.62, eyeS: 1.62, hp: 100, alive: true, speed: 0, ground: true });
    R = { t: 0, stage: 0, kills: 0, heads: 0, knives: 0, shots: 0, hits: 0, score: 0, spotted: false, cur: 'ar', ammo: { ar: { mag: WEAP.ar.mag, res: WEAP.ar.res }, pistol: { mag: WEAP.pistol.mag, res: WEAP.pistol.res } },
      fireCD: 0, reload: 0, swap: 0, ads: 0, bloom: 0, kick: 0, recoilDebt: 0, knife: 0, use: 0, useKind: null, lastHurt: -9, stepD: 0, bob: 0, swayX: 0, swayY: 0, suvT: -1, radioT: 0, heartT: 0, alarm: false, grabT: 0, done: false, lowAmmo: false,
      gear: { flash: 3, smoke: 2, breach: 2, drone: 1 }, gearCD: 0, blind: 0, droneOn: false };
    dirs.length = 0; ui.dirs.innerHTML = ''; ui.feed.innerHTML = '';
    resetGear();
    GUN.ar.g.visible = true; GUN.pistol.g.visible = false;
    setObjective();
  }
  function setObjective() {
    const s = R.stage;
    ui.obj.textContent = s === 0 ? T('Break into the house', 'Entra in casa') : s === 1 ? T('Find the Golden Dueck', 'Trova il Dueck d\'Oro') : T('Get back to the van!', 'Torna al furgone!');
    ui.objSub.textContent = s === 0 ? T('Pick or breach the front door, shoot out the back slider, or try the open garage. Send the drone in first.', 'Scassina la porta, spara alla vetrata sul retro o prova il garage aperto.') : s === 1 ? T('It\'s upstairs, in the bonus room.', 'È di sopra, nella stanza dei giochi.') : T('Security is calling in backup. Move!', 'La sicurezza chiama rinforzi. Muoviti!');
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
      <div class="gh-keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${T('move', 'muoviti')} · ${T('mouse', 'mouse')} ${T('look', 'guarda')} · <kbd>click</kbd> ${T('shoot', 'spara')} · <kbd>right-click</kbd>/<kbd>Q</kbd> ${T('aim', 'mira')}<br><kbd>R</kbd> ${T('reload', 'ricarica')} · <kbd>1</kbd><kbd>2</kbd> ${T('rifle / silenced pistol', 'fucile / pistola silenziata')} · <kbd>V</kbd> ${T('knife', 'coltello')} · <kbd>E</kbd> ${T('use', 'usa')}<br><kbd>C</kbd> ${T('crouch', 'accovacciati')} · <kbd>Shift</kbd> ${T('sprint', 'corri')} · <kbd>Space</kbd> ${T('jump', 'salta')} · <kbd>Esc</kbd> ${T('pause', 'pausa')}<br><kbd>G</kbd> ${T('flashbang', 'flashbang')} · <kbd>T</kbd> ${T('smoke', 'fumogeno')} · <kbd>B</kbd> ${T('breach charge', 'carica da sfondamento')} · <kbd>X</kbd> ${T('recon drone (click to mark guards)', 'drone (click per segnalare)')}<br>${T('Some guards patrol and will hunt you down; the rest hold their rooms inside. Scout with the drone, flash a room, then go in.', 'Alcune guardie pattugliano e ti daranno la caccia; le altre difendono le stanze. Esplora col drone, flasha la stanza, poi entra.')}<br>${T('The rifle is loud and brings everyone running. The pistol is silenced. A knife from behind is silent too.', 'Il fucile è rumoroso e attira tutti. La pistola è silenziata. Anche il coltello alle spalle è silenzioso.')}</div>`;
  }
  const fmtT = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function endRun(win) {
    if (st !== 'play') return;
    st = 'over'; R.done = true; lmb = rmb = false; for (const k in K) K[k] = false;
    if (R.droneOn) leaveDrone(); R.blind = 0; grade.uniforms.white.value = 0; ui.white.style.opacity = 0;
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

  // ---------------- tactical gear: flashbangs, smoke, breach charges and a recon drone ----------------
  const gearMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.5 });
  function gearMesh(kind) {
    const k = new Kit();
    if (kind === 'flash') { k.cyl(0.035, 0.035, 0.12, '#3a3d42', 0, 0, 0, 10); k.cyl(0.037, 0.037, 0.02, '#e8c43a', 0, 0.02, 0, 10); k.box(0.016, 0.05, 0.02, '#888', 0.03, 0.05, 0); k.cyl(0.012, 0.012, 0.02, '#777', 0, 0.07, 0, 6); }
    else if (kind === 'smoke') { k.cyl(0.04, 0.04, 0.13, '#4f5d3a', 0, 0, 0, 10); k.cyl(0.042, 0.042, 0.025, '#d8d8d0', 0, 0.03, 0, 10); k.box(0.016, 0.05, 0.02, '#888', 0.035, 0.05, 0); }
    else { k.box(0.34, 0.26, 0.05, '#2c2f33', 0, 0, 0); k.box(0.3, 0.06, 0.055, '#c9a23a', 0, 0.07, 0); k.box(0.07, 0.05, 0.06, '#151515', 0.1, -0.06, 0.01); k.box(0.2, 0.025, 0.06, '#8a1a12', 0, -0.03, 0.002); }
    const m = k.mesh(gearMat); m.castShadow = true; scene.add(m); return m;
  }
  const nades = [], clouds = [], charges = [];
  const puffTex = TX.smokePuff();
  const boomLight = new THREE.PointLight('#fff2d0', 0, 16, 1.4); scene.add(boomLight);
  const ledMat = new THREE.MeshBasicMaterial({ color: '#ff2a1a' }), ledGeo = new THREE.SphereGeometry(0.018, 8, 6);
  function resetGear() {
    for (const n of nades) scene.remove(n.mesh); nades.length = 0;
    for (const c of clouds) for (const sp of c.sprites) scene.remove(sp); clouds.length = 0;
    for (const c of charges) scene.remove(c.mesh); charges.length = 0;
    if (drone) { scene.remove(drone.mesh); drone = null; }
    ui.root.classList.remove('drone'); ui.drone.hidden = true; ui.white.style.opacity = 0; grade.uniforms.white.value = 0;
    for (const g of G.list) g.markT = 0;
  }
  function busy() { return !R || st !== 'play' || paused || !P.alive || R.droneOn; }
  function throwGear(kind) {
    if (busy() || R.gearCD > 0) return;
    if (R.gear[kind] <= 0) { audio && audio.dry(); return; }
    R.gear[kind]--; R.gearCD = 0.7; R.throwAnim = 0.4;
    camera.getWorldDirection(fwd);
    const p = camera.position.clone().addScaledVector(fwd, 0.45); p.y -= 0.1;
    const sp = kind === 'flash' ? 14 : 12;
    const v = fwd.clone().multiplyScalar(sp); v.y += 2.6; v.x += P.vx * 0.6; v.z += P.vz * 0.6;
    nades.push({ kind, mesh: gearMesh(kind), p, v, fuse: kind === 'flash' ? 1.5 : 1.1, spin: rr(8, 14), bounces: 0 });
    audio && audio.pin();
    feed(kind === 'flash' ? T('FLASHBANG OUT', 'FLASHBANG LANCIATA') : T('SMOKE OUT', 'FUMOGENO LANCIATO'));
  }
  function stepNade(n, dt) {
    n.v.y -= 15 * dt;
    const len = n.v.length() * dt;
    if (len > 1e-5) {
      const dx = n.v.x * dt / len, dy = n.v.y * dt / len, dz = n.v.z * dt / len;
      const h = phys.ray(n.p.x, n.p.y, n.p.z, dx, dy, dz, len + 0.04, 'P') || phys.ray(n.p.x, n.p.y, n.p.z, dx, dy, dz, len + 0.04, 'R');
      if (h) {
        // glass breaks if thrown hard enough; otherwise bounce off whatever it hit
        const gl = W.glass.find(gl => !gl.broken && h.b === gl.b);
        if (gl && n.v.length() > 6) breakGlass(gl);
        else {
          n.p.x += dx * Math.max(0, h.t - 0.04); n.p.y += dy * Math.max(0, h.t - 0.04); n.p.z += dz * Math.max(0, h.t - 0.04);
          const vn = n.v.x * h.nx + n.v.y * h.ny + n.v.z * h.nz;
          n.v.x -= 1.6 * vn * h.nx; n.v.y -= 1.6 * vn * h.ny; n.v.z -= 1.6 * vn * h.nz; n.v.multiplyScalar(h.ny > 0.5 ? 0.55 : 0.65);
          if (h.ny > 0.5 && Math.abs(n.v.y) < 1.2) { n.v.y = 0; n.v.x *= 0.85; n.v.z *= 0.85; n.rest = true; }
          if (Math.abs(vn) > 1.5 && n.bounces++ < 6) audio && audio.clink();
          return;
        }
      }
      n.p.x += n.v.x * dt; n.p.y += n.v.y * dt; n.p.z += n.v.z * dt;
    }
    const gr = phys.groundAt(n.p.x, n.p.z, 0.02, n.p.y + 0.3);
    if (n.p.y < gr + 0.04) { n.p.y = gr + 0.04; if (n.v.y < 0) n.v.y = Math.abs(n.v.y) > 1.2 ? -n.v.y * 0.4 : 0; n.v.x *= 0.9; n.v.z *= 0.9; }
  }
  function smokeBlocks(ax, ay, az, bx, by, bz) {
    for (const c of clouds) {
      if (c.r < 0.6) continue;
      const dx = bx - ax, dy = by - ay, dz = bz - az, L2 = dx * dx + dy * dy + dz * dz || 1;
      const k = clamp(((c.x - ax) * dx + (c.y - ay) * dy + (c.z - az) * dz) / L2, 0, 1);
      const px = ax + dx * k - c.x, py = ay + dy * k - c.y, pz = az + dz * k - c.z;
      if (px * px + py * py * 1.6 + pz * pz < c.r * c.r * 0.8) return true;
    }
    return false;
  }
  function detonate(n) {
    const { x, y, z } = n.p; scene.remove(n.mesh);
    const pd = Math.hypot(x - P.x, y - P.y - 1.4, z - P.z);
    if (n.kind === 'flash') {
      audio && audio.bang(pd);
      boomLight.position.set(x, y + 0.3, z); boomLight.color.set('#f4f8ff'); boomLight.intensity = 260;
      burst(x, y + 0.1, z, 26, ['#ffffff', '#fff6d8', '#cccccc'], 4, 0.35, 2, 0.02);
      const hit = G.flash(x, y + 0.2, z, 10);
      if (hit.length) { feed(T('STUNNED', 'STORDITI') + ' ×' + hit.length, true); R.score += 25 * hit.length; }
      G.noise(x, y, z, 14, 'flash');
      // you get flashed too if you're looking at it
      if (pd < 14 && phys.clear(camera.position.x, camera.position.y, camera.position.z, x, y + 0.15, z)) {
        camera.getWorldDirection(fwd); const tx = x - camera.position.x, ty = y - camera.position.y, tz = z - camera.position.z, tl = Math.hypot(tx, ty, tz) || 1;
        const facing = (fwd.x * tx + fwd.y * ty + fwd.z * tz) / tl, k = clamp((1 - pd / 14) * (facing > 0.2 ? 1 : 0.35), 0, 1);
        if (k > 0.05) { R.blind = Math.max(R.blind, k * 3.2); audio && audio.ring(k); shake = Math.min(1, shake + 0.3 * k); }
      }
    } else if (n.kind === 'smoke') {
      audio && audio.hiss();
      // the smoke fills the room from the floor up, even if the can landed on a counter
      const fl = y > F1 - 0.3 ? F1 : W.inside({ x, y, z }) && x < 5 ? F0 : phys.groundAt(x, z, 0.05, 0.4);
      const c = { x, y: fl + 1.1, fl, z, r: 0.2, t: 0, life: 15, sprites: [] };
      for (let i = 0; i < 34; i++) {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex, color: i % 3 ? '#c9ccd0' : '#b4b8bc', transparent: true, depthWrite: false, opacity: 0, fog: true }));
        const a = Math.random() * 6.283, el = rr(-0.5, 1), d = Math.cbrt(Math.random());
        sp.userData = { ox: Math.cos(a) * Math.cos(el) * d, oy: Math.sin(el) * d * 0.6, oz: Math.sin(a) * Math.cos(el) * d, s: rr(1.8, 3.2), rot: rr(-0.3, 0.3) };
        sp.material.rotation = rr(0, 6); sp.renderOrder = 5; scene.add(sp); c.sprites.push(sp);
      }
      clouds.push(c);
    }
  }
  // breach charge: stick it on the door, glass or a wall, it beeps, then boom
  function plantBreach() {
    if (busy() || R.gearCD > 0) return;
    if (R.gear.breach <= 0) { audio && audio.dry(); return; }
    camera.getWorldDirection(fwd); const o = camera.position;
    const h = phys.ray(o.x, o.y, o.z, fwd.x, fwd.y, fwd.z, 2.4, 'R');
    if (!h || Math.abs(h.ny) > 0.5) { feed(T('GET CLOSER TO A WALL OR DOOR', 'AVVICINATI A UN MURO O UNA PORTA')); return; }
    R.gear.breach--; R.gearCD = 0.8;
    const m = gearMesh('breach'), px = o.x + fwd.x * h.t, py = o.y + fwd.y * h.t, pz = o.z + fwd.z * h.t;
    m.position.set(px + h.nx * 0.03, py, pz + h.nz * 0.03); m.lookAt(px + h.nx, py, pz + h.nz);
    const led = new THREE.Mesh(ledGeo, ledMat); led.position.set(0.12, 0.09, 0.03); m.add(led);
    charges.push({ mesh: m, led, x: px, y: py, z: pz, nx: h.nx, nz: h.nz, fuse: 2.6, beep: 0 });
    audio && audio.beep(false); feed(T('BREACH CHARGE SET', 'CARICA PIAZZATA'));
  }
  function blowCharge(c) {
    scene.remove(c.mesh);
    const { x, y, z } = c, pd = Math.hypot(x - P.x, y - P.y - 1.2, z - P.z);
    audio && audio.boom(pd); shake = Math.min(1, shake + clamp(1.4 - pd / 10, 0.2, 1));
    boomLight.position.set(x + c.nx * 0.5, y, z + c.nz * 0.5); boomLight.color.set('#ffb060'); boomLight.intensity = 320;
    burst(x, y, z, 40, ['#ffb030', '#ff6a10', '#fff0a0'], 5, 0.4, 3, 0.04, c.nx, 0, c.nz);
    burst(x, y, z, 30, ['#3a3530', '#6a625a', '#9a9288', '#d8d0c4'], 4, 1.1, 9, 0.05, c.nx, 0, c.nz);
    // the front door is blown off its hinges, glass nearby shatters
    if (!W.doorOpen && Math.hypot(W.frontDoor.x - x, W.frontDoor.z - z) < 2.4) { W.openDoor(); feed(T('DOOR BREACHED', 'PORTA SFONDATA')); }
    for (const gl of W.glass) if (!gl.broken && gl.center.distanceTo(new THREE.Vector3(x, y, z)) < 3.2) breakGlass(gl);
    // anyone close gets hurt, a little further gets dazed
    for (const g of G.list) {
      if (g.state === 'dead') continue; const d = Math.hypot(g.x - x, g.y + 1 - y, g.z - z);
      if (d < 3.2) { const k = G.damage(g, d < 1.8 ? 200 : 80, false, P, 'breach'); if (!k) { g.stunT = Math.max(g.stunT, 2.5); hitMark(false); } }
      else if (d < 6) g.stunT = Math.max(g.stunT, 1.6);
    }
    if (pd < 3.5 && P.alive) hurt((3.5 - pd) * 22, { x, z });
    G.noise(x, y, z, 30, 'boom');
  }
  // ---- the recon drone ----
  let drone = null;
  function makeDrone() {
    const k = new Kit();
    k.box(0.22, 0.08, 0.28, '#24272b', 0, 0.12, 0); k.box(0.16, 0.05, 0.16, '#3a3e44', 0, 0.18, -0.02);
    k.cyl(0.03, 0.03, 0.03, '#0a0a0a', 0, 0.15, 0.15, 12, Math.PI / 2); k.sph(0.018, '#3a6aff', 0, 0.15, 0.168);
    for (const sx of [-1, 1]) { k.cyl(0.1, 0.1, 0.05, '#151515', sx * 0.15, 0.1, 0, 14, 0, 0, Math.PI / 2); k.cyl(0.05, 0.05, 0.055, '#c9a23a', sx * 0.15, 0.1, 0, 10, 0, 0, Math.PI / 2); }
    k.cyl(0.004, 0.004, 0.18, '#111', 0.07, 0.27, -0.1, 4);
    const m = k.mesh(gearMat); m.castShadow = true;
    const led = new THREE.Mesh(ledGeo, new THREE.MeshBasicMaterial({ color: '#30ff60' })); led.position.set(0, 0.21, -0.1); m.add(led);
    scene.add(m); return m;
  }
  function toggleDrone() {
    if (!R || st !== 'play' || paused || !P.alive) return;
    if (R.droneOn) { leaveDrone(); return; }
    if (drone && drone.alive && drone.out) { enterDrone(); return; }
    if (R.gear.drone <= 0) { feed(T('NO DRONE LEFT', 'NESSUN DRONE')); return; }
    R.gear.drone--;
    camera.getWorldDirection(fwd); const fl = Math.hypot(fwd.x, fwd.z) || 1;
    drone = { x: P.x, y: P.y + 0.6, z: P.z, vx: fwd.x / fl * 5, vz: fwd.z / fl * 5, vy: 2, yaw: P.yaw, pitch: 0, hp: 100, alive: true, out: true, mesh: makeDrone(), whirT: 0, ground: false };
    audio && audio.pin(); enterDrone();
  }
  function enterDrone() { R.droneOn = true; lmb = rmb = false; P.vx = P.vz = 0; ui.root.classList.add('drone'); ui.drone.hidden = false; feed(T('DRONE ONLINE', 'DRONE ATTIVO')); }
  function leaveDrone() { R.droneOn = false; ui.root.classList.remove('drone'); ui.drone.hidden = true; for (const k in K) if (/^Key[WASD]$/.test(k)) K[k] = false; }
  function droneHop() { if (drone && drone.ground) { drone.vy = 4.2; drone.ground = false; } }
  function killDrone() {
    if (!drone) return; drone.alive = false; burst(drone.x, drone.y + 0.15, drone.z, 24, ['#ffd27a', '#fff2c0', '#444', '#222'], 3, 0.6, 8, 0.03);
    audio && audio.zap(); scene.remove(drone.mesh); feed(T('DRONE DESTROYED', 'DRONE DISTRUTTO'), false, true);
    if (R.droneOn) { leaveDrone(); ui.white.style.opacity = 0.6; }
  }
  // click in drone view: ping the guard under the reticle so he shows through walls
  function dronePing() {
    if (!drone || !drone.alive) return;
    camera.getWorldDirection(fwd); const o = camera.position;
    const wall = phys.ray(o.x, o.y, o.z, fwd.x, fwd.y, fwd.z, 30, 'R'), wt = wall ? wall.t : 30;
    let best = null, ba = 0.09;
    for (const g of G.list) {
      if (g.state === 'dead') continue;
      for (const hgt of [1.6, 1.1, 0.5]) {
        const dx = g.x - o.x, dy = g.y + hgt - o.y, dz = g.z - o.z, d = Math.hypot(dx, dy, dz); if (d > 30) continue;
        const a = Math.acos(clamp((dx * fwd.x + dy * fwd.y + dz * fwd.z) / d, -1, 1));
        if (a < ba && (d < wt + 0.5 || phys.clear(o.x, o.y, o.z, g.x, g.y + hgt, g.z)) && !smokeBlocks(o.x, o.y, o.z, g.x, g.y + hgt, g.z)) { ba = a; best = g; }
      }
    }
    audio && audio.ping();
    if (best) { const fresh = best.markT <= 0; best.markT = 45; if (fresh) { R.marked = (R.marked || 0) + 1; R.score += 20; } feed(T('GUARD MARKED', 'GUARDIA SEGNALATA') + (fresh ? ' +20' : ''), true); }
  }
  function stepDrone(dt) {
    if (!drone || !drone.alive) return;
    const d = drone;
    if (R.droneOn) {
      const sens = (save.sens || 1) * 0.0021;
      d.yaw -= mdx * sens; d.pitch = clamp(d.pitch - mdy * sens, -1.2, 1.0); mdx = mdy = 0;
      const f = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0), s = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0);
      const fx = -Math.sin(d.yaw), fz = -Math.cos(d.yaw), rx = Math.cos(d.yaw), rz = -Math.sin(d.yaw);
      let wx = fx * f + rx * s, wz = fz * f + rz * s; const wl = Math.hypot(wx, wz); if (wl > 0) { wx /= wl; wz /= wl; }
      const acc = d.ground ? 9 : 2;
      d.vx += (wx * 3.6 - d.vx) * Math.min(1, dt * acc); d.vz += (wz * 3.6 - d.vz) * Math.min(1, dt * acc);
      d.whirT -= dt; if (d.whirT <= 0 && wl > 0) { d.whirT = 0.09; audio && audio.whir(Math.hypot(d.vx, d.vz) / 3.6); }
    } else if (d.ground) { d.vx *= Math.exp(-dt * 8); d.vz *= Math.exp(-dt * 8); }
    d.x += d.vx * dt; d.z += d.vz * dt;
    phys.collide(d, 0.17, 0.25);
    d.vy -= 15 * dt; const ny = d.y + d.vy * dt, gr = phys.groundAt(d.x, d.z, 0.12, d.y);
    if (ny <= gr) { d.y = gr; d.vy = 0; d.ground = true; } else { d.y = ny; d.ground = false; }
    d.mesh.position.set(d.x, d.y, d.z); d.mesh.rotation.set(0, d.yaw + Math.PI, 0); d.mesh.visible = !R.droneOn;
    // drones a guard sees get noticed: quietly at first, but they will shoot it
    if (Math.random() < dt * 2) G.noise(d.x, d.y, d.z, 1.2, 'drone');
  }
  function stepGear(dt) {
    R.gearCD -= dt; R.throwAnim = Math.max(0, (R.throwAnim || 0) - dt);
    for (let i = nades.length - 1; i >= 0; i--) {
      const n = nades[i]; n.fuse -= dt;
      stepNade(n, dt);
      n.mesh.position.copy(n.p); if (!n.rest) { n.mesh.rotation.x += n.spin * dt; n.mesh.rotation.z += n.spin * 0.6 * dt; }
      if (n.fuse <= 0) { nades.splice(i, 1); detonate(n); }
    }
    for (let i = clouds.length - 1; i >= 0; i--) {
      const c = clouds[i]; c.t += dt;
      c.r = Math.min(3.4, 0.2 + c.t * 1.6) * (c.t > c.life - 2.5 ? clamp((c.life - c.t) / 2.5, 0.25, 1) : 1);
      const op = clamp(c.t * 1.2, 0, 1) * clamp((c.life - c.t) / 3, 0, 1);
      if (c.t >= c.life) { for (const sp of c.sprites) scene.remove(sp); clouds.splice(i, 1); continue; }
      for (const sp of c.sprites) { const u = sp.userData, rr2 = c.r; sp.position.set(c.x + u.ox * rr2, c.fl + 0.35 + (u.oy * 0.8 + 0.5) * Math.min(2.1, rr2 * 0.75), c.z + u.oz * rr2); const sc = u.s * (0.5 + 0.5 * Math.min(1, c.r / 3)); sp.scale.set(sc, sc, sc); sp.material.opacity = op * 0.72; sp.material.rotation += u.rot * dt; }
      if (c.t < 8 && Math.random() < dt * 20) burst(c.x + rr(-0.2, 0.2), c.fl + 0.1, c.z + rr(-0.2, 0.2), 1, ['#d8dadc', '#b8bcc0'], 0.8, 0.8, -0.6, 0.06);
    }
    for (let i = charges.length - 1; i >= 0; i--) {
      const c = charges[i]; c.fuse -= dt; c.beep -= dt;
      if (c.beep <= 0) { c.beep = c.fuse < 0.8 ? 0.1 : 0.32; c.led.visible = true; audio && audio.beep(c.fuse < 0.8); setTimeout(() => { c.led.visible = false; }, 50); }
      if (c.fuse <= 0) { charges.splice(i, 1); blowCharge(c); }
    }
    if (boomLight.intensity > 0) boomLight.intensity = Math.max(0, boomLight.intensity - dt * 1400);
    stepDrone(dt);
    // flash blindness fades
    if (R.blind > 0) R.blind = Math.max(0, R.blind - dt);
    const wv = clamp(R.blind, 0, 1); grade.uniforms.white.value = wv; ui.white.style.opacity = Math.max(wv * 0.6, parseFloat(ui.white.style.opacity || 0) - dt * 1.5);
  }
  const ICON = {
    flash: '<svg viewBox="0 0 24 24"><rect x="8" y="6" width="8" height="15" rx="2" fill="#cfd3d8"/><rect x="8" y="9" width="8" height="2" fill="#ffcf3a"/><path d="M15 6l3-3" stroke="#cfd3d8" stroke-width="2"/></svg>',
    smoke: '<svg viewBox="0 0 24 24"><rect x="8" y="9" width="8" height="12" rx="2" fill="#8fa36a"/><circle cx="9" cy="6" r="3" fill="#ddd"/><circle cx="14" cy="4.5" r="3.4" fill="#eee"/></svg>',
    breach: '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="11" rx="1.5" fill="#cfd3d8"/><rect x="4" y="9" width="16" height="2.4" fill="#ffcf3a"/><circle cx="17" cy="15" r="1.6" fill="#ff3a2a"/></svg>',
    drone: '<svg viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="7" rx="2" fill="#cfd3d8"/><circle cx="5.5" cy="14" r="3.5" fill="#ffcf3a"/><circle cx="18.5" cy="14" r="3.5" fill="#ffcf3a"/><circle cx="12" cy="11" r="1.6" fill="#3a6aff"/></svg>',
  };
  function gearHud() {
    let h = '';
    for (const [k, key] of [['flash', 'G'], ['smoke', 'T'], ['breach', 'B'], ['drone', 'X']]) {
      const n = R.gear[k], parked = k === 'drone' && drone && drone.alive && drone.out;
      h += `<div class="${n <= 0 && !parked ? 'none' : ''} ${k === 'drone' && R.droneOn ? 'on' : ''}"><kbd>${key}</kbd><b>${parked ? '●' : n}</b>${ICON[k]}</div>`;
    }
    setT(ui.gear, 'gear', h);
    if (R.droneOn && drone) ui.droneBat.style.width = Math.max(0, drone.hp) + '%';
    // pinged guards show through walls
    let mh = ''; const W2 = ui.root.clientWidth, H2 = ui.root.clientHeight;
    for (const g of G.list) {
      if (g.state === 'dead' || g.markT <= 0) continue;
      const v = tmpV.set(g.x, g.y + 2.05, g.z).project(camera); if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * W2, sy = (-v.y * 0.5 + 0.5) * H2; if (sx < -20 || sx > W2 + 20 || sy < -20 || sy > H2 + 20) continue;
      const d = Math.round(Math.hypot(g.x - camera.position.x, g.z - camera.position.z));
      mh += `<i class="${g.state === 'combat' ? '' : 'c'}" style="left:${sx | 0}px;top:${sy | 0}px"></i><u style="left:${sx | 0}px;top:${(sy + 2) | 0}px">${d}m</u>`;
    }
    setT(ui.marks, 'marks', mh);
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
    stepGear(dt);
    // ---- look ----
    const sens = (save.sens || 1) * 0.0021 * (1 - R.ads * 0.45);
    P.yaw -= mdx * sens; P.pitch -= mdy * sens; R.swayX += mdx * 0.00025; R.swayY += mdy * 0.00025; mdx = mdy = 0;
    const kl = (K.ArrowLeft ? 1 : 0) - (K.ArrowRight ? 1 : 0), ku_ = (K.ArrowUp ? 1 : 0) - (K.ArrowDown ? 1 : 0);
    P.yaw += kl * dt * 2.2 * (save.sens || 1); P.pitch += ku_ * dt * 1.6 * (save.sens || 1);
    // recoil settles back when you stop shooting
    if (!lmb || a.mag === 0) { const back = Math.min(R.recoilDebt, R.recoilDebt * dt * 7 + dt * 0.01); P.pitch -= back; R.recoilDebt -= back; }
    P.pitch = clamp(P.pitch, -1.45, 1.45);
    // ---- move ----
    if (P.alive && !R.droneOn) {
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
    const adsWant = (rmb || K.KeyQ) && !R.droneOn && R.reload <= 0 && R.swap <= 0 && !P.sprint && R.knife <= 0 && P.alive;
    R.ads += ((adsWant ? 1 : 0) - R.ads) * Math.min(1, dt * 12);
    if (lmb && P.alive && !R.droneOn && R.fireCD <= 0 && R.reload <= 0 && R.swap <= 0 && R.knife <= 0 && !P.sprint) {
      if (a.mag > 0) { fire(); if (!w.auto) lmb = false; }
      else { audio && audio.dry(); R.fireCD = 0.3; lmb = false; startReload(); }
    }
    // ---- interactions ----
    let can = null;
    if (!W.doorOpen && P.z > -0.2 && Math.hypot(P.x - W.frontDoor.x, P.z - W.frontDoor.z) < 1.3) can = { k: 'door', need: 2.2, txt: T('Hold <kbd>E</kbd> to pick the lock', 'Tieni premuto <kbd>E</kbd> per scassinare') };
    if (R.stage < 2 && Math.hypot(P.x - W.DUCK.x, P.z - W.DUCK.z) < 1.9 && Math.abs(P.y - F1) < 0.6) can = { k: 'duck', need: 0.9, txt: T('Hold <kbd>E</kbd> to take the Golden Dueck', 'Tieni premuto <kbd>E</kbd> per prendere il Dueck d\'Oro') };
    if (R.droneOn) can = null;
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
    let inside = P.inside;
    if (R.droneOn && drone) {   // looking through the drone's camera
      camera.position.set(drone.x, drone.y + 0.17, drone.z); camera.rotation.set(drone.pitch, drone.yaw, 0);
      if (Math.abs(camera.fov - 84) > 0.05) { camera.fov = 84; camera.updateProjectionMatrix(); }
      inside = W.inside(drone);
    }
    renderer.toneMappingExposure += ((inside ? 1.12 : 0.92) - renderer.toneMappingExposure) * Math.min(1, dt * 2);
    vmHemi.intensity = P.inside ? 0.55 : 1.15; vmSun.intensity = P.inside ? 0.6 : 2.2;
    // ---- viewmodel pose ----
    R.swayX *= Math.exp(-dt * 10); R.swayY *= Math.exp(-dt * 10);
    const pose = gun.hip.clone().lerp(gun.adsP, R.ads);
    const bx = Math.sin(R.bob) * 0.012 * bobA, by = -Math.abs(Math.cos(R.bob)) * 0.01 * bobA;
    const sprintK = P.sprint ? 1 : 0; R.sprintK = (R.sprintK || 0) + (sprintK - (R.sprintK || 0)) * Math.min(1, dt * 8);
    let rl = 0; if (R.reload > 0) { const k = 1 - R.reload / w.reload; rl = Math.sin(Math.min(1, k) * Math.PI); }
    let sw = 0; if (R.swap > 0) sw = Math.sin((1 - R.swap / 0.45) * Math.PI);
    let kn = 0; if (R.knife > 0) kn = Math.sin((1 - R.knife / 0.55) * Math.PI);
    gun.g.position.set(pose.x + bx - R.swayX * (1 - R.ads * 0.8) + R.sprintK * 0.03, pose.y + by + R.swayY * (1 - R.ads * 0.8) - rl * 0.06 - sw * 0.25 - kn * 0.2 - R.sprintK * 0.03 - Math.sin((R.throwAnim || 0) / 0.4 * Math.PI) * 0.18, pose.z + R.kick * (R.cur === 'ar' ? 0.045 : 0.03) * (1 - R.ads * 0.4));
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
    gearHud();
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
      if (gd.state !== 'combat' && d > 10 && !R.alarm && gd.markT <= 0) continue;
      g.fillStyle = gd.markT > 0 && gd.state !== 'combat' ? '#ffb02a' : '#ff4a3a'; g.beginPath(); g.arc((gd.x - P.x) * sc, (gd.z - P.z) * sc, 6, 0, 7); g.fill();
    }
    if (drone && drone.alive) { g.fillStyle = '#5ad0ff'; g.fillRect((drone.x - P.x) * sc - 5, (drone.z - P.z) * sc - 5, 10, 10); }
    { let mx = (tg.x - P.x) * sc, mz = (tg.z - P.z) * sc; const l = Math.hypot(mx, mz), k = l > s * 0.45 ? s * 0.45 / l : 1; g.fillStyle = '#ffd84a'; g.fillRect(mx * k - 8, mz * k - 8, 16, 16); }
    g.restore();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(c, c - 12); g.lineTo(c + 8, c + 8); g.lineTo(c - 8, c + 8); g.fill();
  }

  // ---------------- go ----------------
  newRun(); showMenu();
  if (host.debug) Object.assign(host.debug, { P, W, G, camera, scene, renderer, startGame, endRun, run: () => R, state: () => st, gear: () => ({ nades, clouds, charges, drone }), keys: K, mouse: (l, r) => { lmb = l; rmb = r; }, look: (dx, dy) => { mdx += dx; mdy += dy; }, setLocked: v => { locked = v; } });
  if (renderer.compileAsync) { try { await renderer.compileAsync(scene, camera); } catch (e) { } }
  ui.load.remove();
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    step(dt);
    vmRoot.visible = st === "play" && P.alive && !(R && R.droneOn); composer.render(dt);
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
