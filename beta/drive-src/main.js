// Dueck Drive: the game loop that ties the world, cars, bots, ghosts, sound and menus together.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { clamp, lerp, smooth, angDiff, TAU, canvasTex, Geo } from './util.js';
import { createWorld } from './world.js';
import { createSky, createLights, Particles, Skids, createRain } from './fx.js';
import { CARS, makeCarModel, Vehicle, topSpeed, upMult } from './car.js';
import { EVENT_DEFS, DIFFS, buildPath, buildProfile, parTimes, Bot, Recorder, GhostPlayer, ghostOK, sampleS, buildCollectibles } from './events.js';
import { createAudio } from './audio.js';
import { injectCSS, buildDOM, fmtT, fmtD, drawSpeedo, homePage, eventsPage, ttPage, garagePage, settingsPage, pausePage, resultsPage, progressPage, esc } from './ui.js';

const SET_DEF = { q: 'auto', tod: 'auto', weather: 'auto', units: 'kmh', shake: '1', assist: '1', music: 0.6, sfx: 0.8, station: 0 };
const MEDAL_PAY = [0.3, 0.6, 1.2], POS_MULT = [1, 0.55, 0.32, 0.18, 0.1, 0.05];
const GHOST_KEY = 'dueckDriveGhosts1';
const BOT_NAMES = ['Marco', 'Giulia', 'Luca', 'Sofia', 'Enzo', 'Bianca', 'Rocco', 'Chiara'];

export async function boot(host, mount) {
  injectCSS();
  const root = document.createElement('div'); root.id = 'drv'; mount.appendChild(root);
  const ui = buildDOM(root), D = host.data();
  const dflt = () => { D.car = D.car || 'pico'; D.cars = D.cars || {}; if (!D.cars.pico) D.cars.pico = { lv: [0, 0, 0], color: CARS[0].color }; D.best = D.best || {}; D.medals = D.medals || {}; D.wins = D.wins || {}; D.coins = D.coins || []; D.found = D.found || []; D.traps = D.traps || {}; D.zones = D.zones || {}; D.jumps = D.jumps || {}; D.odo = D.odo || 0; D.races = D.races || 0; D.set = Object.assign({}, SET_DEF, D.set || {}); D.driftBest = D.driftBest || 0; };
  dflt();
  const SET = () => D.set;
  const loadBar = (p, m) => { ui.lb.style.width = Math.round(p * 100) + '%'; if (m) ui.lt.textContent = m; };

  // ---------- renderer ----------
  const dpr = Math.min(window.devicePixelRatio || 1, 2), cores = navigator.hardwareConcurrency || 4;
  let Q = SET().q === 'auto' ? (cores <= 4 ? 'med' : 'high') : SET().q;
  let ratioScale = 1;
  const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.setClearColor(0x9cc7ee);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1.7, 0.4, 5200);
  loadBar(0.02, 'Building the island…');
  await new Promise(r => setTimeout(r, 30));
  const W = await createWorld({ quality: Q, progress: (p, m) => loadBar(0.05 + p * 0.6, m) });
  scene.add(W.group);
  loadBar(0.7, 'Painting the sky…');
  await new Promise(r => setTimeout(r, 10));
  const sky = createSky(scene, renderer), lights = createLights(scene, renderer, Q);
  const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: Q === 'high' ? 4 : Q === 'med' ? 2 : 0 }));
  const rpass = new RenderPass(scene, camera), bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.55, 0.88), opass = new OutputPass();
  comp.addPass(rpass); comp.addPass(bloom); comp.addPass(opass);
  let usePost = Q !== 'low', postChecked = 0;
  const resize = () => {
    const w = root.clientWidth || innerWidth, h = root.clientHeight || innerHeight, r = (Q === 'low' ? Math.min(dpr, 1) * 0.8 : Q === 'med' ? Math.min(dpr, 1.25) : dpr) * ratioScale;
    renderer.setPixelRatio(r); renderer.setSize(w, h, false); comp.setPixelRatio(r); comp.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  resize(); addEventListener('resize', resize);

  // ---------- cars ----------
  loadBar(0.78, 'Wheeling out the cars…');
  const carDef = id => CARS.find(c => c.id === id) || CARS[0];
  let player = null, playerModel = null;
  const mkPlayer = () => {
    if (playerModel) { scene.remove(playerModel.group); }
    const def = carDef(D.car), own = D.cars[def.id] || D.cars.pico;
    playerModel = makeCarModel(def, own.color || def.color); scene.add(playerModel.group);
    const old = player; player = new Vehicle(def, playerModel, own.lv);
    if (old) { player.reset(W, old.x, old.z, old.yaw); }
    return player;
  };
  mkPlayer(); player.reset(W, W.spawn.x, W.spawn.z, W.spawn.yaw);
  // headlights
  const spot = new THREE.SpotLight(0xfff0d0, 0, 120, 0.5, 0.65, 1.4); spot.position.set(0, 0.8, 1.5); scene.add(spot); scene.add(spot.target);
  const glowTex = canvasTex(128, 128, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,230,170,0.9)'); gr.addColorStop(0.35, 'rgba(255,200,120,0.28)'); gr.addColorStop(1, 'rgba(255,190,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { repeat: false });

  // ---------- night lights along the roads ----------
  const lampN = (W.lamps || []).length;
  let lampHeads = null, lampPools = null;
  if (lampN) {
    const hm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.2, 0.7).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.6, 1.6), toneMapped: false, fog: true }), lampN);
    const pm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }), lampN);
    const o = new THREE.Object3D();
    W.lamps.forEach((v, k) => { const hx = v[0] + Math.cos(v[3]) * 1.7, hz = v[2] - Math.sin(v[3]) * 1.7; o.position.set(hx, v[1] + 6.9, hz); o.rotation.set(0, v[3], 0); o.scale.set(1, 1, 1); o.updateMatrix(); hm.setMatrixAt(k, o.matrix); o.position.set(hx, v[1] + 0.1, hz); o.scale.set(26, 1, 26); o.rotation.set(0, 0, 0); o.updateMatrix(); pm.setMatrixAt(k, o.matrix); });
    hm.frustumCulled = false; pm.frustumCulled = false; hm.visible = false; pm.visible = false; scene.add(hm, pm); lampHeads = hm; lampPools = pm;
  }

  // ---------- particles, skids, rain ----------
  const smoke = new Particles(scene, 700, false), spark = new Particles(scene, 500, true), skids = new Skids(scene, 2200), rain = createRain(scene, Q === 'low' ? 1200 : 2600);
  const P3 = { x: 0, y: 0, z: 0 };

  // ---------- world dressing: coins, traps, zones, event beacons ----------
  loadBar(0.84, 'Hiding coins…');
  const COL = buildCollectibles(W);
  const coinGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.13, 20).rotateX(Math.PI / 2);
  const coinMesh = new THREE.InstancedMesh(coinGeo, new THREE.MeshStandardMaterial({ color: 0xffc42a, emissive: 0xff9a00, emissiveIntensity: 0.7, metalness: 1, roughness: 0.25 }), COL.coins.length); coinMesh.frustumCulled = false; scene.add(coinMesh);
  const coinBeam = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.1, 0.1, 40, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd040, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending }), COL.coins.length); coinBeam.frustumCulled = false; scene.add(coinBeam);
  const beamMat = (c, op = 0.5) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uC: { value: new THREE.Color(c) }, uO: { value: op }, uT: { value: 0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'varying vec2 vUv; uniform vec3 uC; uniform float uO, uT; void main(){ float a = pow(1.0 - vUv.y, 1.4) * uO * (0.85 + 0.15 * sin(vUv.y * 40.0 - uT * 5.0)); gl_FragColor = vec4(uC * 1.6, a); }' });
  // speed trap gantries
  { const g = new Geo(); for (const t of COL.traps) { const nx = -t.tz, nz = t.tx, yaw = Math.atan2(t.tx, t.tz); for (const s of [-1, 1]) g.box(t.x + nx * s * (t.hw + 1.6), t.y + 3.6, t.z + nz * s * (t.hw + 1.6), 0.5, 7.2, 0.5, yaw, '#3b4252'); g.box(t.x, t.y + 7.1, t.z, (t.hw + 1.6) * 2 + 0.6, 0.9, 0.7, yaw, '#2b303c'); g.box(t.x, t.y + 7.1, t.z, (t.hw + 1.6) * 2 - 1, 0.5, 0.78, yaw, '#ffb020'); }
    const m = new THREE.Mesh(g.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.3, emissive: 0x331c00, emissiveIntensity: 0.6 })); m.castShadow = true; scene.add(m); }
  // drift zones
  const zoneMat = new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
  for (const z of COL.zones) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(z.r - 0.7, z.r, 72).rotateX(-Math.PI / 2), zoneMat); ring.position.set(z.x, z.y + 0.1, z.z); scene.add(ring);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(z.r - 0.7, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.08, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); disc.position.set(z.x, z.y + 0.08, z.z); scene.add(disc);
    const bm = beamMat(0xff7a1a, 0.35); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, b = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 60, 8, 1, true).translate(0, 30, 0), bm); b.position.set(z.x + Math.cos(a) * z.r, z.y, z.z + Math.sin(a) * z.r); scene.add(b); }
  }
  // event paths and their start beacons
  loadBar(0.9, 'Laying out the events…');
  const EV = EVENT_DEFS.map(def => { const P = buildPath(W, def), par = parTimes(W, def); const start = sampleS(P, P.closed ? 0 : P.s0, 0); return { def, P, par, start, km: (P.closed ? P.len * P.laps : P.len - P.s0) / 1000, laps: P.closed ? def.laps : 1, type: def.type }; });
  const label = (txt, col) => { const t = canvasTex(512, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(8,12,22,.78)'; g.fillRect(0, 20, w, 88); g.fillStyle = col; g.fillRect(0, 20, 10, 88); g.font = 'italic 900 40px Segoe UI,system-ui,sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(txt, w / 2 + 6, 76); }, { repeat: false }); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, fog: false })); s.scale.set(26, 6.5, 1); s.renderOrder = 20; return s; };
  const beacons = EV.map(e => { const g = new THREE.Group(), c = e.def.tier === 3 ? 0xff5a3a : e.def.tier === 2 ? 0xffa22a : 0x39d6ff, bm = beamMat(c, 0.6);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 220, 18, 1, true).translate(0, 110, 0), bm); g.add(beam);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(e.P.hw + 1.5, 0.45, 8, 48), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); ring.rotation.y = e.start.yaw; ring.position.y = 0; g.add(ring);
    const lb = label(e.def.name, '#' + new THREE.Color(c).getHexString()); lb.position.y = 24; g.add(lb);
    g.position.set(e.start.x, e.start.y, e.start.z); scene.add(g); return { g, bm, ring, lb, e }; });
  // checkpoint gates (pooled)
  const mkGate = (c) => { const g = new THREE.Group(), bm = beamMat(c, 0.7); g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 150, 12, 1, true).translate(0, 75, 0), bm)); const ring = new THREE.Mesh(new THREE.TorusGeometry(8, 0.5, 8, 48), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); g.add(ring); g.visible = false; scene.add(g); return { g, ring, bm, c }; };

  // ---------- turn arrows (like La Famiglia's race chevrons): neon chevrons on the far side of every coming bend ----------
  const chevTex = canvasTex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.lineJoin = 'miter'; for (const [lw, col] of [[34, 'rgba(40,120,255,0.35)'], [22, 'rgba(70,160,255,0.8)'], [9, 'rgba(235,250,255,1)']]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(34, 18); g.lineTo(88, 64); g.lineTo(34, 110); g.stroke(); } });
  const chevMats = Array.from({ length: 8 }, () => new THREE.MeshBasicMaterial({ map: chevTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide, opacity: 0 }));
  const chevGeo = new THREE.PlaneGeometry(7.5, 7.5);
  const chevRows = [0, 1].map(() => { const g = new THREE.Group(); g.visible = false; const arr = []; for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(chevGeo, chevMats[k]); m.frustumCulled = false; g.add(m); arr.push(m); } scene.add(g); return { g, arr }; });
  function findCorners(P) {
    const out = [], step = 6, span = 28, n = Math.floor(P.len / step); let run = null;
    const yawAt = (s) => sampleS(P, s, 0).yaw;
    for (let i = 0; i <= n; i++) {
      const s = i * step, d = angDiff(yawAt(s - span), yawAt(s + span)), a = Math.abs(d);
      if (a > 0.34) { if (!run || Math.sign(d) !== run.sg) { if (run) out.push(run); run = { sg: Math.sign(d), best: 0, s: s, s0: s, s1: s }; } run.s1 = s; if (a > run.best) { run.best = a; run.s = s; } }
      else if (run) { out.push(run); run = null; }
    }
    if (run) out.push(run);
    return out.map(c => { const q = sampleS(P, c.s, 0), a = sampleS(P, c.s - 24, 0), din = [Math.sin(a.yaw), Math.cos(a.yaw)]; return { s: c.s, s0: c.s0, s1: c.s1, x: q.x, z: q.z, din, left: c.sg > 0, mag: c.best }; });
  }
  function updateChevrons() {
    if (!ev || ev.state === 'done' || !ev.P) { for (const r of chevRows) r.g.visible = false; return; }
    const P = ev.P; if (!P.corners) P.corners = findCorners(P);
    const ps = P.s0 + ev.prog, base = P.closed ? ((ps % P.len) + P.len) % P.len : ps; const show = [];
    for (const c of P.corners) { let d = c.s - base; if (P.closed) { if (d < -20) d += P.len; } if (d > -12 && d < 230) show.push([d, c]); }
    show.sort((a, b) => a[0] - b[0]);
    const tt = clock * 1.3;
    for (let r = 0; r < 2; r++) {
      const row = chevRows[r], it = show[r]; if (!it) { row.g.visible = false; continue; }
      // chevrons stand on the OUTSIDE edge of the bend, spread along the whole curve, each turned to follow the track and pointing round the bend
      const c = it[1], d = it[0], hw = P.hw, left = c.left, ext = Math.max(0, c.s1 - c.s0), N = clamp(Math.round(ext / 9) + 3, 4, 8), sp = (ext + 14) / (N - 1), alpha = (r === 0 ? 1 : 0.6) * clamp((230 - d) / 80, 0, 1) * clamp((d + 12) / 14, 0, 1);
      row.g.visible = true;
      for (let k = 0; k < 8; k++) {
        const m = row.arr[k]; if (k >= N) { m.visible = false; continue; } m.visible = true;
        let sk = c.s0 - 7 + k * sp; if (P.closed) sk = ((sk % P.len) + P.len) % P.len; else sk = clamp(sk, 0, P.len);
        const q = sampleS(P, sk, 0), dx = Math.sin(q.yaw), dz = Math.cos(q.yaw), ox = left ? -dz : dz, oz = left ? dx : -dx, off = hw + 4.2;
        const x = q.x + ox * off, z = q.z + oz * off, y = W.H(x, z) + 3.4;
        m.position.set(x, y, z); m.rotation.set(0, Math.atan2(-dx, -dz), 0); m.scale.set(left ? -1 : 1, 1, 1);
        const ph = (((tt - k * 0.15) % 1) + 1) % 1; chevMats[k].opacity = alpha * (0.55 + 0.7 * Math.pow(1 - ph, 2.5));
      }
    }
  }
  const gates = [mkGate(0xffd33a), mkGate(0x39d6ff), mkGate(0x39d6ff), mkGate(0xffffff)];
  const placeGate = (gt, cp, hw, c) => { if (!cp) { gt.g.visible = false; return; } gt.g.visible = true; gt.g.position.set(cp.x, cp.y, cp.z); gt.ring.rotation.y = cp.yaw + Math.PI / 2 * 0; gt.ring.geometry.dispose(); gt.ring.geometry = new THREE.TorusGeometry(hw + 1.5, 0.45, 8, 48); if (c != null) { gt.ring.material.color.set(c); gt.bm.uniforms.uC.value.set(c); } };

  // ---------- audio ----------
  let audio = null; const startAudio = () => { if (!audio) { audio = createAudio(); if (audio) { audio.setMusic(SET().music); audio.setSfx(SET().sfx); audio.tune(+SET().station); } } else audio.resume(); };

  // ---------- mini map ----------
  loadBar(0.94, 'Drawing the map…');
  await new Promise(r => setTimeout(r, 10));
  const MAPPX = 512, mapCv = document.createElement('canvas'); mapCv.width = mapCv.height = MAPPX;
  { const g = mapCv.getContext('2d'), img = g.createImageData(MAPPX, MAPPX), S = W.size, d = img.data;
    for (let j = 0; j < MAPPX; j++) for (let i = 0; i < MAPPX; i++) {
      const x = (i / MAPPX - 0.5) * S, z = (j / MAPPX - 0.5) * S, h = W.H(x, z), hx = W.H(x + 14, z) - W.H(x - 14, z), shade = clamp(1 + hx * 0.05, 0.6, 1.4);
      let r, gg, b;
      if (h < 0) { const t = clamp(-h / 40, 0, 1); r = lerp(40, 10, t); gg = lerp(110, 40, t); b = lerp(150, 80, t); }
      else if (h < 3) { r = 206; gg = 190; b = 140; }
      else if (h < 140) { const t = h / 140; r = lerp(80, 60, t) * shade; gg = lerp(130, 96, t) * shade; b = lerp(70, 62, t) * shade; }
      else { const t = clamp((h - 140) / 200, 0, 1); r = lerp(110, 235, t) * shade; gg = lerp(105, 235, t) * shade; b = lerp(98, 240, t) * shade; }
      const k = (j * MAPPX + i) * 4; d[k] = r; d[k + 1] = gg; d[k + 2] = b; d[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const wp = (x, z) => [(x / S + 0.5) * MAPPX, (z / S + 0.5) * MAPPX];
    for (const road of W.roads) { g.beginPath(); road.pts.forEach((p, i) => { const [a, b] = wp(p.x, p.z); i ? g.lineTo(a, b) : g.moveTo(a, b); }); if (road.closed) g.closePath(); g.lineWidth = road.id === 'hwy' ? 3.2 : 2.2; g.strokeStyle = road.surface === 'dirt' ? '#b58a50' : road.id === 'hwy' ? '#ffffff' : '#e8e8e8'; g.lineJoin = 'round'; g.stroke(); }
  }
  const mm = ui.mini.getContext('2d'), mmS = ui.mini.width;
  const w2m = (x, z) => [(x / W.size + 0.5) * MAPPX, (z / W.size + 0.5) * MAPPX];

  // ---------- state ----------
  let mode = 'menu', menuName = 'home', modeBeforePause = 'roam', hudHidden = false, photo = null;
  let tod = SET().tod === 'auto' ? 17.2 : +SET().tod, rainV = 0, rainT = SET().weather === 'auto' ? 0 : +SET().weather, nextWx = 120, camMode = 0, clock = 0, shakeT = 0;
  let camYaw = player.yaw, camFov = 62, camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), showroomA = 0.8;
  const inp = { thr: 0, brk: 0, steer: 0, hand: 0, nitro: 0 }, keys = {}, pad = { on: false };
  let ev = null, evBoard = { rows: [], state: 'load' }, evCfg = { diff: 'norm', ghost: 'none', ttEvent: null }, lastResult = null, lastStart = null;
  let driftPts = 0, driftT = 0, driftBank = 0, driftLast = 0, inZone = null, zoneScore = 0, jumpStart = null, speedTrapCool = 0, msgT = 0, hintT = 14, coinFlash = 0;
  const found = new Set(D.found), coinGot = new Set(D.coins);
  const toast = (t, cls = '') => { const d = document.createElement('div'); d.className = 'tt ' + cls; d.innerHTML = t; ui.toasts.appendChild(d); setTimeout(() => d.remove(), 3800); while (ui.toasts.children.length > 4) ui.toasts.firstChild.remove(); };
  const say = (big, sub, small, ms = 1400) => { ui.center.innerHTML = `<div class="big ${small ? 'sm' : ''}">${big}</div>${sub ? `<div class="sub">${sub}</div>` : ''}`; msgT = ms / 1000; };
  const unit = () => SET().units === 'mph' ? ['mph', 2.23694] : ['km/h', 3.6];
  const money = n => host.fmt(n);
  const save = () => { D.coins = [...coinGot]; D.found = [...found]; host.save(); };
  const stat = (k, v) => { if (v > (D[k] || 0)) D[k] = v; };

  // ---------- ghosts on disk ----------
  const gLoad = () => { try { return JSON.parse(localStorage.getItem(GHOST_KEY) || '{}'); } catch (e) { return {}; } };
  const gSave = (id, d) => { try { const o = gLoad(); o[id] = d; localStorage.setItem(GHOST_KEY, JSON.stringify(o)); } catch (e) { } };
  const localGhost = id => gLoad()[id] || null;
  const net = host.net;
  const netOK = () => !!(net && net.ready && net.ready());
  async function fetchBoard(id) {
    evBoard = { rows: [], state: netOK() ? 'load' : 'off' };
    if (!netOK()) return evBoard;
    try { const r = await net.call('GET', '/api/drive/board?track=' + encodeURIComponent(id)); evBoard = { rows: (r.rows || []).map(x => ({ pid: x.pid, name: x.name, car: x.car, ms: x.ms, me: !!x.me })), state: 'ok' }; }
    catch (e) { evBoard = { rows: [], state: 'err' }; }
    return evBoard;
  }

  // ---------- menus ----------
  const menuEl = ui.menu;
  function showMenu(name, html, clear) { mode = mode === 'menu' || mode === 'paused' ? mode : 'menu'; menuName = name; menuEl.className = 'menu on' + (clear ? ' clear' : ''); menuEl.innerHTML = html; }
  function hideMenu() { menuEl.className = 'menu'; menuEl.innerHTML = ''; menuName = ''; }
  const homeLine = () => `Cash ${money(host.money())} · ${D.coins.length}/${COL.coins.length} coins · ${Object.values(D.medals).filter(Boolean).length} medals · ${((D.odo || 0) / 1000).toFixed(1)} km driven`;
  const openHome = () => { mode = 'menu'; hud(false); showMenu('home', homePage({ line: homeLine() }), true); };
  const openEvents = () => { const list = EV.map(e => ({ id: e.def.id, name: e.def.name, blurb: e.def.blurb, km: e.km, laps: e.laps, type: e.type, medal: D.medals[e.def.id] || 0, best: D.best[e.def.id + ':tt'] })); showMenu('events', eventsPage(list, { diff: evCfg.diff, diffs: DIFFS, diffName: DIFFS.find(d => d.id === evCfg.diff).name, carName: carDef(D.car).name })); };
  const openTT = async (id) => { const e = EV.find(x => x.def.id === id); evCfg.ttEvent = id; const render = () => showMenu('tt', ttPage({ id, name: e.def.name, par: e.par, best: D.best[id + ':tt'], hasLocal: !!localGhost(id) }, evBoard, evCfg)); evBoard = { rows: [], state: netOK() ? 'load' : 'off' }; render(); await fetchBoard(id); if (menuName === 'tt') render(); };
  const garageData = () => { const def = carDef(D.car), own = D.cars[def.id]; return { owned: Object.fromEntries(CARS.map(c => [c.id, !!D.cars[c.id]])), car: D.car, money: host.money(), prices: CARS.map(c => host.price(c.price)), fmt: money, lv: own.lv, upPrice: [0, 1, 2].map(k => host.price([3000 * (1 + def.price[1] / 400), 60 + 180 * (own.lv[k] + 1) ** 1.6 * (1 + def.price[1] / 800)])), color: own.color }; };
  const openGarage = () => showMenu('garage', garagePage(garageData()), false);
  const openSettings = () => showMenu('settings', settingsPage(SET()));
  const openProgress = () => { const m = Object.values(D.medals).reduce((a, b) => a + b, 0), items = [{ name: 'Event medals', n: m, of: EV.length * 3 }, { name: 'Coins', n: D.coins.length, of: COL.coins.length }, { name: 'Landmarks found', n: found.size, of: COL.marks.length }, { name: 'Speed traps', n: Object.keys(D.traps).length, of: COL.traps.length, note: 'best ' + Math.round(Math.max(0, ...Object.values(D.traps)) * 3.6) + ' km/h' }, { name: 'Drift zones', n: Object.keys(D.zones).length, of: COL.zones.length }, { name: 'Jumps', n: Object.keys(D.jumps).length, of: W.items.jumps.length, note: 'best ' + Math.round(Math.max(0, ...Object.values(D.jumps))) + ' m' }, { name: 'Cars owned', n: Object.keys(D.cars).length, of: CARS.length }, { name: 'Races won', n: Object.values(D.wins).reduce((a, b) => a + b, 0), of: Math.max(EV.length, 1), note: D.races + ' started' }]; items.forEach(i => { i.of = Math.max(i.of, i.n, 1); }); showMenu('progress', progressPage({ items, total: items.reduce((a, b) => a + b.n, 0), max: items.reduce((a, b) => a + b.of, 0) })); };
  const openMap = () => {
    mode = mode === 'paused' ? 'paused' : 'paused'; showMenu('map', '<div class="panel"><button class="x" data-act="back">✕</button><h2>Isola Dueck</h2><div class="bigmap"><canvas width="720" height="720"></canvas></div></div>');
    const cv = menuEl.querySelector('canvas'), g = cv.getContext('2d'), S = 720 / MAPPX; g.drawImage(mapCv, 0, 0, 720, 720);
    const pt = (x, z) => { const [a, b] = w2m(x, z); return [a * S, b * S]; };
    g.font = '700 13px Segoe UI'; g.textAlign = 'center';
    for (const e of EV) { const [a, b] = pt(e.start.x, e.start.z); g.fillStyle = e.def.tier === 3 ? '#ff5a3a' : e.def.tier === 2 ? '#ffa22a' : '#39d6ff'; g.beginPath(); g.arc(a, b, 7, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 3; g.strokeText(e.def.name, a, b - 12); g.fillText(e.def.name, a, b - 12); }
    for (const l of COL.marks) { const [a, b] = pt(l.x, l.z); g.fillStyle = found.has(l.id) ? '#9cff9c' : '#ffffff55'; g.fillRect(a - 4, b - 4, 8, 8); if (found.has(l.id)) { g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.strokeText(l.name, a, b - 8); g.fillText(l.name, a, b - 8); } }
    for (const z of COL.zones) { const [a, b] = pt(z.x, z.z); g.fillStyle = '#ff7a1a'; g.beginPath(); g.arc(a, b, 5, 0, TAU); g.fill(); }
    COL.coins.forEach((c, i) => { if (coinGot.has(i)) return; const [a, b] = pt(c.x, c.z); g.fillStyle = '#ffd24a'; g.fillRect(a - 2, b - 2, 4, 4); });
    const [px, pz] = pt(player.x, player.z); g.save(); g.translate(px, pz); g.rotate(-player.yaw + Math.PI); g.fillStyle = '#ff2d55'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -11); g.lineTo(8, 9); g.lineTo(0, 5); g.lineTo(-8, 9); g.closePath(); g.fill(); g.stroke(); g.restore();
  };
  const openPause = () => { if (mode === 'menu' || mode === 'paused') return; modeBeforePause = mode; mode = 'paused'; showMenu('pause', pausePage(mode === 'paused' && !!ev), true); menuEl.classList.remove('clear'); menuEl.innerHTML = pausePage(!!ev); };
  const resume = () => { hideMenu(); mode = modeBeforePause || 'roam'; hud(true); };
  const hud = on => { ui.hud.classList.toggle('off', !on || hudHidden); };

  // ---------- starting things ----------
  function fadeTo(fn) { ui.fade.style.opacity = 1; setTimeout(() => { fn(); ui.fade.style.opacity = 0; }, 380); }
  function startRoam() { startAudio(); hideMenu(); fadeTo(() => { clearEvent(); mode = 'roam'; hud(true); botsClear(); hintT = 14; }); }
  function travelTo(id) { startAudio(); const e = EV.find(x => x.def.id === id); hideMenu(); fadeTo(() => { clearEvent(); const s = sampleS(e.P, e.P.closed ? -14 : e.P.s0 - 14, 0); player.reset(W, s.x, s.z, s.yaw); snapCam(); mode = 'roam'; hud(true); }); }
  function clearEvent() { if (ev) { for (const b of ev.bots) scene.remove(b.model.group); if (ev.gh) scene.remove(ev.gh.model.group); ev = null; } for (const g of gates) g.g.visible = false; ui.topl.innerHTML = ''; ui.top.innerHTML = ''; }
  function botsClear() { }
  const snapCam = () => { camYaw = player.yaw; camPos.set(player.x - Math.sin(camYaw) * 7, player.y + 3, player.z - Math.cos(camYaw) * 7); };

  async function startEvent(id, kind) {
    startAudio(); const e = EV.find(x => x.def.id === id), P = e.P, diff = DIFFS.find(d => d.id === evCfg.diff), def = e.def;
    hideMenu();
    let ghData = null;
    if (kind === 'tt' && evCfg.ghost !== 'none') {
      if (evCfg.ghost === 'mine') ghData = localGhost(id);
      else if (evCfg.ghost === 'world' || /^pid:/.test(evCfg.ghost)) { try { const pid = evCfg.ghost === 'world' ? (evBoard.rows[0] || {}).pid : evCfg.ghost.slice(4); if (pid != null) { const r = await net.call('GET', '/api/drive/ghost?track=' + encodeURIComponent(id) + '&pid=' + encodeURIComponent(pid)); ghData = r.data || null; } } catch (er) { toast('Couldn\'t fetch that ghost', 'red'); } }
      if (ghData && !(ghData.p && ghData.p.length > 12)) ghData = null;
    }
    ui.fade.style.opacity = 1; await new Promise(r => setTimeout(r, 380));
    clearEvent(); D.races++; if (def.tod != null && SET().tod === 'auto') tod = def.tod; if (SET().weather === 'auto') { rainT = 0; }
    const top = topSpeed(carDef(D.car), player.lv), dirt = P.road.surface === 'dirt';
    const nBots = kind === 'race' ? 5 : 0, bots = [];
    ev = { def, e, P, kind, state: 'count', cd: 4.2, t: 0, cp: 0, lastCp: 0, bots, gh: null, rec: new Recorder(), lapT: 0, laps: [], splits: [], diff, prog: 0, rank: 1, over: 0, ghT: null, ghData };
    const aLat = dirt ? 22 : 38, v = buildProfile(P, top * 0.97 * (dirt ? 0.8 : 1), aLat, carDef(D.car).acc * 0.9, 30);
    const botCars = CARS.filter(c => c.speed <= topSpeed(carDef(D.car), player.lv) * 1.2); const slots = 6; const psl = 3; let si = 0;
    const slotPos = k => { const row = k >> 1, col = k & 1 ? 2.7 : -2.7; return { s: P.s0 - 8 - row * 9.5, off: col }; };
    for (let k = 0; k < slots; k++) {
      if (k === psl) continue; if (bots.length >= nBots) break; const sl = slotPos(k), bd = botCars[Math.floor(Math.random() * botCars.length)] || CARS[0], pal = ['#d63a3a', '#2f6bff', '#f4f4f4', '#18181c', '#8a3cff', '#3aa84a', '#ff4fa3', '#e8641c'], col = pal[(si * 3 + 1) % pal.length];
      const mdl = makeCarModel(bd, col); scene.add(mdl.group); const bot = new Bot(P, mdl, { name: BOT_NAMES[si % BOT_NAMES.length], skill: diff.pace * (1 - si * 0.012) * (0.985 + Math.random() * 0.02), lane: sl.off, s0: sl.s, color: col, def: bd }); bots.push(bot); si++;
    }
    ev.bots = bots; const sp = slotPos(psl), q = sampleS(P, sp.s, sp.off); player.reset(W, q.x, q.z, q.yaw); player.nitro = 1; snapCam();
    if (ghData) { const gm = makeCarModel(carDef(CARS[ghData.car] ? CARS[ghData.car].id : D.car), '#66f0ff', { ghost: true }); scene.add(gm.group); ev.gh = new GhostPlayer(ghData, gm); ev.ghT = ghostCpTimes(ghData, P); gm.group.visible = true; }
    placeGate(gates[3], sampleS(P, P.closed ? 0 : P.s0, 0), P.hw, 0xffffff);
    mode = 'event'; hud(true); ui.fade.style.opacity = 0; lastStart = { id, kind };
    ui.topl.innerHTML = '<div class="chip pos"><small>Position</small><b>--</b></div><div class="chip lap"><small>Lap</small><b>-</b></div><div class="chip tim"><small>Time</small><b>0:00.000</b><div class="d"></div></div>';
    refreshGates(); if (audio) audio.beep(false);
  }
  function ghostCpTimes(gd, P) { const out = [], n = gd.p.length / 3, hz = gd.hz || 8; let i0 = 0; for (let c = 0; c < P.total; c++) { const cp = P.cps[c % P.K], R = P.hw + 9; let found2 = -1; for (let i = i0; i < n; i++) { if (Math.hypot(gd.p[i * 3] / 10 - cp.x, gd.p[i * 3 + 1] / 10 - cp.z) < R) { found2 = i; break; } } if (found2 < 0) { out.push(null); } else { out.push(found2 / hz); i0 = found2 + 1; } } return out; }
  function refreshGates() { if (!ev) return; const P = ev.P, hw = P.hw; const cur = ev.cp < P.total ? P.cps[ev.cp % P.K] : null, nxt = ev.cp + 1 < P.total ? P.cps[(ev.cp + 1) % P.K] : null; placeGate(gates[0], cur, hw, ev.cp === P.total - 1 ? 0xffffff : 0xffd33a); placeGate(gates[1], nxt, hw, ev.cp + 1 === P.total - 1 ? 0xffffff : 0x39d6ff); gates[2].g.visible = false; if (ev.state !== 'count') gates[3].g.visible = false; if (cur) gates[0].ring.scale.setScalar(1); }

  function stepEvent(dt) {
    const P = ev.P;
    if (ev.state === 'count') {
      const c0 = Math.ceil(ev.cd); ev.cd -= dt; const c1 = Math.ceil(ev.cd);
      if (ev.cd <= 0) { ev.state = 'go'; ev.t = 0; ev.rec.start(); gates[3].g.visible = false; say('GO!', ''); if (audio) audio.beep(true); }
      else if (c1 !== c0 && c1 <= 3 && c1 > 0) { say(String(c1), ev.def.name, false, 900); if (audio) audio.beep(false); }
      for (const b of ev.bots) b.step(dt, W, 1, false);
      if (ev.gh) ev.gh.update(0, dt, W);
      return false;
    }
    if (ev.state === 'go' || ev.state === 'done') {
      if (ev.state === 'go') ev.t += dt;
      // rubber banding: help the stragglers a little, slow the runaways a little
      const pp = ev.prog;
      for (const b of ev.bots) { const bp = b.s - P.s0, gap = bp - pp, rb = ev.diff.id === 'hard' ? 1 : clamp(1 - gap / 700, 0.94, 1.07); b.step(dt, W, ev.kind === 'race' ? rb : 1, ev.state === 'go' || true); }
      if (ev.state === 'go') {
        ev.rec.tick(dt, player.x, player.z, player.yaw);
        if (ev.gh) ev.gh.update(ev.t, dt, W);
        // collisions with bots
        for (const b of ev.bots) { const dx = player.x - b.x, dz = player.z - b.z, d = Math.hypot(dx, dz); if (d < 3.1 && d > 0.01 && Math.abs(player.y - b.y) < 2) { const nx = dx / d, nz = dz / d, push = 3.1 - d; player.x += nx * push * 0.75; player.z += nz * push * 0.75; const rv = (player.vx - Math.sin(b.yaw) * b.v) * nx + (player.vz - Math.cos(b.yaw) * b.v) * nz; if (rv < 0) { player.vx -= 1.25 * rv * nx * 0.55; player.vz -= 1.25 * rv * nz * 0.55; b.hit = 0.7; if (rv < -3 && audio) audio.hit(-rv); shakeT = Math.max(shakeT, Math.min(0.6, -rv * 0.05)); for (let k = 0; k < 6; k++) spark.emit(b.x + nx * 1.5, b.y + 0.6, b.z + nz * 1.5, (Math.random() - 0.5) * 8, Math.random() * 4, (Math.random() - 0.5) * 8, 0.4, 0.5, 0.1, [1.6, 1.0, 0.4], 1, 9, 0.98); } } }
        // checkpoints
        const cp = P.cps[ev.cp % P.K], R = P.hw + 9, dd = Math.hypot(player.x - cp.x, player.z - cp.z);
        if (dd < R) {
          ev.cp++; const t = ev.t;
          if (audio) audio.cp();
          let delta = null; if (ev.ghT && ev.ghT[ev.cp - 1] != null) delta = (t - ev.ghT[ev.cp - 1]) * 1000;
          ev.splits.push(t);
          if (ev.cp % P.K === 0 && P.closed && ev.cp < P.total) { const lt = t - ev.lapT; ev.lapT = t; ev.laps.push(lt); toast(`Lap ${ev.cp / P.K} · ${fmtT(lt * 1000)}`, 'cyan'); }
          else if (ev.cp < P.total) { say(delta != null ? `<span class="${delta <= 0 ? 'good' : 'bad'}">${fmtD(delta)}</span>` : 'Checkpoint', '', true, 1000); }
          if (ev.cp >= P.total) { finishEvent(); return true; }
          refreshGates();
        }
        // progress along the route, for the standings
        const nc = P.cps[ev.cp % P.K], prev = ev.cp ? P.cps[(ev.cp - 1) % P.K] : { x: sampleS(P, P.closed ? 0 : P.s0, 0).x, z: sampleS(P, P.closed ? 0 : P.s0, 0).z }, segL = Math.hypot(nc.x - prev.x, nc.z - prev.z) || 1, dn = Math.hypot(player.x - nc.x, player.z - nc.z);
        ev.prog = ev.cp * P.seg + clamp(1 - dn / segL, 0, 1) * P.seg;
        let rank = 1; for (const b of ev.bots) if (!b.done && b.s - P.s0 > ev.prog || b.done) rank++;
        ev.rank = rank;
        // dropped in the sea? back on the road
      }
    }
    return false;
  }

  function finishEvent() {
    const P = ev.P, def = ev.def, ms = Math.round(ev.t * 1000); ev.state = 'done'; ev.finalMs = ms; gates[0].g.visible = gates[1].g.visible = false;
    const lines = []; let big, title = def.name, sub = ev.kind === 'race' ? 'Race · ' + ev.diff.name : 'Time trial';
    const key = def.id + ':' + ev.kind; const prevBest = D.best[key]; const isPB = prevBest == null || ms < prevBest; if (isPB) D.best[key] = ms;
    let rows = null, pay = 0;
    if (ev.kind === 'race') {
      const rest = ev.bots.map(b => ({ name: b.name, ms: b.done ? Math.round(b.finish * 1000) : null, est: Math.round((ev.t + Math.max(0, P.endS - b.s) / Math.max(12, b.v || 20)) * 1000) }));
      const rk = [{ name: 'You', ms, me: true }, ...rest.map(r => ({ name: r.name, ms: r.ms != null && r.ms < ms ? r.ms : r.est > ms ? r.est : r.est + ms }))].sort((a, b) => a.ms - b.ms);
      const place = rk.findIndex(r => r.me) + 1; rows = rk.map(r => ({ name: r.name, ms: r.ms, me: r.me }));
      big = ['1st', '2nd', '3rd', '4th', '5th', '6th'][place - 1] + (place === 1 ? ' 🏆' : '');
      pay = host.pay(def.pay * (POS_MULT[place - 1] || 0.03) * ev.diff.mult); lines.push(`Time ${fmtT(ms)}${isPB && prevBest != null ? ' · personal best!' : ''}`, `Prize ${money(pay)}`);
      if (place === 1) { D.wins[def.id] = (D.wins[def.id] || 0) + 1; }
    } else {
      const par = ev.e.par, medal = ms <= par.gold ? 3 : ms <= par.silver ? 2 : ms <= par.bronze ? 1 : 0, old = D.medals[def.id] || 0;
      big = fmtT(ms); lines.push(medal ? ['Bronze', 'Silver', 'Gold'][medal - 1] + ' medal' + (isPB && prevBest != null ? ' · new personal best!' : '') : 'No medal — bronze is ' + fmtT(par.bronze));
      let bonus = 0; for (let m = old + 1; m <= medal; m++) bonus += MEDAL_PAY[m - 1] * def.pay; if (medal > old) D.medals[def.id] = medal;
      pay = host.pay(def.pay * 0.12 + bonus); lines.push(`Reward ${money(pay)}${medal > old ? ' (medal bonus!)' : ''}`);
      if (medal > old && audio) audio.medal();
      // every finished run goes to the server, which keeps only your fastest: a run that beats your world time counts even if it isn't a personal best here
      { const gd = ev.rec.data(ms, Math.max(0, CARS.findIndex(c => c.id === D.car)), D.cars[D.car].color); if (ghostOK(gd, ms)) { if (isPB) gSave(def.id, gd); uploadGhost(def.id, ms, gd); } }
      if (ev.ghT && ev.gh) { const gms = ev.gh.d.ms; lines.push(ms < gms ? `Beat the ghost by ${((gms - ms) / 1000).toFixed(2)}s` : `Ghost won by ${((ms - gms) / 1000).toFixed(2)}s`); }
    }
    host.save(); save();
    lastResult = { title, sub, big, lines, rows };
    setTimeout(() => { if (mode === 'event' && ev && ev.state === 'done') { mode = 'paused'; modeBeforePause = 'roam'; showMenu('results', resultsPage(Object.assign({ next: null }, lastResult)), false); } }, 1800);
    say(ev.kind === 'race' ? 'FINISH!' : fmtT(ms), '');
  }
  async function uploadGhost(id, ms, gd) {
    if (!netOK()) return; try { const r = await net.call('POST', '/api/drive/ghost', { track: id, ms, car: carDef(D.car).name, data: gd }); if (r && r.improved) toast(`🌍 World rank #${r.rank} on ${esc(EV.find(e => e.def.id === id).def.name)}`, 'gold'); } catch (e) { }
  }

  // ---------- input ----------
  const kd = e => { if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return; const k = e.key.toLowerCase(); keys[k] = true; if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault(); if (e.repeat) return; onKey(k); };
  const ku = e => { keys[e.key.toLowerCase()] = false; };
  addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  const onBlur = () => { for (const k in keys) keys[k] = false; if (mode === 'roam' || mode === 'event') openPause(); }; addEventListener('blur', onBlur);
  function onKey(k) {
    startAudio();
    if (k === 'escape') { if (mode === 'menu') { if (menuName !== 'home') openHome(); } else if (mode === 'paused') { if (menuName === 'pause' || menuName === 'results') { if (menuName === 'pause') resume(); } else if (menuName === 'map' || menuName === 'settings' || menuName === 'events' || menuName === 'garage' || menuName === 'progress' || menuName === 'tt') { if (ev || mode === 'paused') { showMenu('pause', pausePage(!!ev), true); menuEl.classList.remove('clear'); } } } else if (mode === 'roam' || mode === 'event') openPause(); else if (mode === 'photo') exitPhoto(); return; }
    if (mode === 'roam' || mode === 'event') {
      if (k === 'c') { camMode = (camMode + 1) % 3; toast(['Chase camera', 'Close camera', 'Hood camera'][camMode]); }
      else if (k === 'm') { modeBeforePause = mode; mode = 'paused'; openMap(); }
      else if (k === 'h') { hudHidden = !hudHidden; hud(true); }
      else if (k === 'p') enterPhoto();
      else if (k === 'n') { if (audio) { const n = (audio.station() + 2) % 4 - 1; audio.tune(n); SET().station = n; toast(n < 0 ? 'Radio off' : '📻 ' + audio.stations[n], 'cyan'); } }
      else if (k === 'r') { if (mode === 'event' && ev && ev.state === 'count') return; player.respawn(W); player.vx = player.vz = 0; snapCam(); }
      else if (k === 'enter' && mode === 'roam') { const near = nearBeacon(); if (near) { modeBeforePause = 'roam'; mode = 'paused'; openEvents(); } }
    } else if (mode === 'photo') { if (k === 'p') exitPhoto(); }
    else if (mode === 'paused' && k === 'm' && menuName === 'map') { showMenu('pause', pausePage(!!ev), true); }
  }
  function enterPhoto() { photo = { a: camYaw + Math.PI, e: 0.18, d: 7 }; modeBeforePause = mode; mode = 'photo'; hud(false); toast('Photo mode · drag to orbit · scroll to zoom · P to exit', 'cyan'); }
  function exitPhoto() { photo = null; mode = modeBeforePause === 'event' && ev ? 'event' : 'roam'; hud(true); }
  let drag = null; ui.canvas.addEventListener('mousedown', e => { drag = [e.clientX, e.clientY]; }); addEventListener('mouseup', () => { drag = null; });
  addEventListener('mousemove', e => { if (drag && photo) { photo.a -= (e.clientX - drag[0]) * 0.005; photo.e = clamp(photo.e + (e.clientY - drag[1]) * 0.004, -0.05, 1.3); drag = [e.clientX, e.clientY]; } });
  ui.canvas.addEventListener('wheel', e => { if (photo) { photo.d = clamp(photo.d + e.deltaY * 0.01, 3, 24); e.preventDefault(); } }, { passive: false });
  let padPrev = {};
  function readInput(dt) {
    const k = keys; let thr = (k.w || k.arrowup) ? 1 : 0, brk = (k.s || k.arrowdown) ? 1 : 0, st = ((k.a || k.arrowleft) ? -1 : 0) + ((k.d || k.arrowright) ? 1 : 0), hand = k[' '] ? 1 : 0, nit = (k.shift) ? 1 : 0;
    const gp = (navigator.getGamepads && navigator.getGamepads() || []).find(g => g && g.connected);
    if (gp) {
      const ax = gp.axes[0] || 0; if (Math.abs(ax) > 0.12) st = clamp(ax * 1.15, -1, 1); const rt = gp.buttons[7] ? gp.buttons[7].value : 0, lt = gp.buttons[6] ? gp.buttons[6].value : 0; if (rt > 0.05) thr = rt; if (lt > 0.05) brk = lt; if (gp.buttons[0] && gp.buttons[0].pressed) hand = 1; if ((gp.buttons[2] && gp.buttons[2].pressed) || (gp.buttons[5] && gp.buttons[5].pressed)) nit = 1;
      const edge = (i, f) => { const p = gp.buttons[i] && gp.buttons[i].pressed; if (p && !padPrev[i]) f(); padPrev[i] = p; }; edge(9, () => onKey('escape')); edge(3, () => onKey('r')); edge(4, () => onKey('c')); edge(8, () => onKey('m'));
    }
    if (SET().assist === '1' && !gp) { const sp = player.speed; st *= 1 / (1 + sp * 0.006); }
    inp.thr = thr; inp.brk = brk; inp.steer = st; inp.hand = hand; inp.nitro = nit;
  }
  const nearBeacon = () => { for (const b of beacons) if (Math.hypot(player.x - b.e.start.x, player.z - b.e.start.z) < 16) return b; return null; };

  // ---------- menu clicks ----------
  const act = (a, ds, el) => {
    switch (a) {
      case 'roam': startRoam(); break; case 'events': startAudio(); openEvents(); break; case 'garage': startAudio(); openGarage(); break; case 'settings': openSettings(); break; case 'progress': openProgress(); break;
      case 'quit': teardown(); host.close(); break;
      case 'back': if (mode === 'paused' && (modeBeforePause === 'roam' || modeBeforePause === 'event') && menuName !== 'home') { showMenu('pause', pausePage(!!ev), true); menuEl.classList.remove('clear'); } else openHome(); break;
      case 'diff': evCfg.diff = ds.id; openEvents(); break;
      case 'race': startEvent(ds.id, 'race'); break;
      case 'tt': evCfg.ghost = localGhost(ds.id) ? 'mine' : 'none'; openTT(ds.id); break;
      case 'ghostsel': evCfg.ghost = ds.id; openTT(evCfg.ttEvent); break;
      case 'ghost': evCfg.ghost = 'pid:' + ds.pid; toast('Ghost selected', 'cyan'); startEvent(evCfg.ttEvent, 'tt'); break;
      case 'ttgo': startEvent(ds.id, 'tt'); break;
      case 'travel': travelTo(ds.id); break;
      case 'resume': resume(); break;
      case 'restart': if (lastStart) startEvent(lastStart.id, lastStart.kind); break;
      case 'retry': if (lastStart) startEvent(lastStart.id, lastStart.kind); break;
      case 'abandon': hideMenu(); clearEvent(); mode = 'roam'; hud(true); break;
      case 'map': openMap(); break;
      case 'drive': { D.car = ds.id; const ow = D.cars[ds.id]; mkPlayer(); player.setUpgrades(ow.lv); save(); openGarage(); break; }
      case 'buy': { const c = CARS.find(x => x.id === ds.id), pr = host.price(c.price); if (host.spend(pr)) { D.cars[c.id] = { lv: [0, 0, 0], color: c.color }; D.car = c.id; mkPlayer(); save(); if (audio) audio.medal(); toast('🚗 ' + c.name + ' is yours!', 'gold'); } openGarage(); break; }
      case 'upgrade': { const k = +ds.id, gd = garageData(), ow = D.cars[D.car]; if (ow.lv[k] < 3 && host.spend(gd.upPrice[k])) { ow.lv[k]++; player.setUpgrades(ow.lv); save(); if (audio) audio.cp(); } openGarage(); break; }
      case 'paint': { D.cars[D.car].color = ds.id; playerModel.setColor(ds.id); save(); openGarage(); break; }
    }
  };
  menuEl.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el) return; startAudio(); act(el.dataset.act, el.dataset, el); });
  menuEl.addEventListener('input', applySetting); menuEl.addEventListener('change', applySetting);
  function applySetting(e) {
    const k = e.target.dataset && e.target.dataset.set; if (!k) return; let v = e.target.value; if (k === 'music' || k === 'sfx') v = +v; SET()[k] = v;
    if (k === 'music' && audio) audio.setMusic(v); if (k === 'sfx' && audio) audio.setSfx(v); if (k === 'station') { SET().station = +v; if (audio) audio.tune(+v); }
    if (k === 'tod') { tod = v === 'auto' ? tod : +v; } if (k === 'weather') { rainT = v === 'auto' ? 0 : +v; } if (k === 'q') { setQuality(v); }
    host.save();
  }
  function setQuality(v) { Q = v === 'auto' ? (cores <= 4 ? 'med' : 'high') : v; usePost = Q !== 'low' && postOK; ratioScale = 1; resize(); renderer.shadowMap.enabled = Q !== 'low'; lights.sun.castShadow = Q !== 'low'; scene.traverse(o => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => m.needsUpdate = true); } }); }
  let postOK = true;

  // ---------- per-frame things ----------
  const tmpV = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  let fpsAcc = 0, fpsN = 0, lowCnt = 0, hudT = 0;
  function nitroFlames(dt) {
    if (!player.boost) return; for (const s of [-1, 1]) { player.pt(s * player.def.W * 0.36, 0.3, -player.def.L / 2 - 0.1, P3); const back = -1, sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
      spark.emit(P3.x, P3.y, P3.z, sy * back * 14 + (Math.random() - 0.5) * 2 + player.vx * 0.7, (Math.random() - 0.3) * 1.5, cy * back * 14 + (Math.random() - 0.5) * 2 + player.vz * 0.7, 0.22, 0.9, 0.1, [0.4, 0.7, 2.0], 0.9, 0, 0.9); }
  }
  function playerFx(dt) {
    const p = player, sy = Math.sin(p.yaw), cy = Math.cos(p.yaw), sp = p.speed, w = p.def.W * 0.46, lz = -p.def.L * 0.3;
    const slide = Math.abs(p.slip), loose = p.grounded && p.surf !== 'asphalt' && sp > 6;
    for (let k = 0; k < 2; k++) {
      const sd = k ? 1 : -1; p.pt(sd * w, 0.05, lz, P3); const key = 'r' + k;
      if (p.grounded && slide > 2.6 && sp > 8 && (p.surf === 'asphalt' || p.surf === 'dirt')) skids.mark(key, P3.x, P3.y, P3.z, sy, cy, 0.17, p.surf === 'dirt' ? 0.35 : clamp(slide * 0.1, 0.25, 0.7)); else skids.release(key);
      if (p.grounded && ((slide > 3 && sp > 8 && p.surf === 'asphalt') || (this_brakeSkid && sp > 10))) { if (Math.random() < dt * 60 * clamp(slide * 0.12, 0.2, 0.8)) smoke.emit(P3.x, P3.y + 0.2, P3.z, (Math.random() - 0.5) * 2 - p.vx * 0.05, 0.8 + Math.random(), (Math.random() - 0.5) * 2 - p.vz * 0.05, 1.3, 0.8, 3.4, [0.9, 0.9, 0.92], 0.35, -0.1, 0.97); }
      if (loose && Math.random() < dt * 60 * clamp(sp / 40, 0.2, 1)) { const c = p.surf === 'sand' ? [0.85, 0.75, 0.55] : p.surf === 'dirt' ? [0.62, 0.5, 0.36] : [0.35, 0.5, 0.25]; smoke.emit(P3.x, P3.y + 0.2, P3.z, (Math.random() - 0.5) * 3 - p.vx * 0.08, 1 + Math.random() * 1.5, (Math.random() - 0.5) * 3 - p.vz * 0.08, 1.1, 0.7, 2.8, c, 0.4, -0.2, 0.96); }
      if (rainV > 0.3 && p.grounded && sp > 12 && p.surf === 'asphalt' && Math.random() < dt * 40) smoke.emit(P3.x, P3.y + 0.1, P3.z, (Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2, 0.7, 0.6, 1.6, [0.8, 0.85, 0.9], 0.18, 0, 0.97);
    }
    if (p.impact > 5) { for (let k = 0; k < 10; k++) spark.emit(p.x, p.y + 0.7, p.z, (Math.random() - 0.5) * 9, Math.random() * 5, (Math.random() - 0.5) * 9, 0.45, 0.45, 0.1, [1.7, 1.1, 0.4], 1, 10, 0.98); if (audio) audio.hit(p.impact); shakeT = Math.max(shakeT, Math.min(0.9, p.impact * 0.07)); }
    if (p.landed > 6) { if (audio) audio.land(p.landed); shakeT = Math.max(shakeT, Math.min(0.7, p.landed * 0.03)); for (let k = 0; k < 8; k++) smoke.emit(p.x + (Math.random() - 0.5) * 3, p.y + 0.2, p.z + (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 4, 1, (Math.random() - 0.5) * 4, 0.9, 1, 3, [0.8, 0.8, 0.75], 0.3, 0, 0.96); p.landed = 0; }
    nitroFlames(dt);
  }
  let this_brakeSkid = false;

  function updateWorldEvents(dt) {
    const p = player, t = clock;
    // coins
    const o = tmpO; let ci = 0;
    for (let i = 0; i < COL.coins.length; i++) { const c = COL.coins[i]; if (coinGot.has(i)) { o.position.set(0, -999, 0); o.scale.setScalar(0.0001); } else { o.position.set(c.x, c.y + Math.sin(t * 2 + i) * 0.15, c.z); o.rotation.set(0, t * 2.4 + i, 0); o.scale.setScalar(1);
      const dx = p.x - c.x, dz = p.z - c.z; if (dx * dx + dz * dz < 16 && Math.abs(p.y + 1 - c.y) < 4) { coinGot.add(i); const amt = host.pay(1.5); coinFlash = 1; if (audio) audio.coin(); toast(`🪙 Coin ${coinGot.size}/${COL.coins.length} · +${money(amt)}`, 'gold'); if (coinGot.size === COL.coins.length) { const b = host.pay(120); toast(`🏆 All coins found! +${money(b)}`, 'gold'); if (audio) audio.medal(); } save(); } } o.updateMatrix(); coinMesh.setMatrixAt(i, o.matrix); const s0 = o.scale.x; o.rotation.set(0, 0, 0); o.position.y += 20; o.scale.set(s0, s0, s0); o.updateMatrix(); coinBeam.setMatrixAt(i, o.matrix); ci++; }
    coinMesh.instanceMatrix.needsUpdate = true; coinBeam.instanceMatrix.needsUpdate = true;
    // landmarks
    for (const l of COL.marks) if (!found.has(l.id) && Math.hypot(p.x - l.x, p.z - l.z) < 75) { found.add(l.id); const amt = host.pay(14); if (audio) audio.medal(); toast(`📍 Discovered ${esc(l.name)} · +${money(amt)}`, 'gold'); save(); }
    // speed traps
    speedTrapCool -= dt;
    for (const tr of COL.traps) { const dx = p.x - tr.x, dz = p.z - tr.z, along = dx * tr.tx + dz * tr.tz, side = Math.abs(-dx * tr.tz + dz * tr.tx); if (side < tr.hw + 1 && Math.abs(along) < 2.2 && p.grounded && !tr.hit) { tr.hit = true; const v = p.speed, old = D.traps[tr.id] || 0, kmh = v * 3.6; const stars = kmh >= 230 ? 3 : kmh >= 190 ? 2 : kmh >= 150 ? 1 : 0, oldStars = old * 3.6 >= 230 ? 3 : old * 3.6 >= 190 ? 2 : old * 3.6 >= 150 ? 1 : 0; ui.nfx.style.opacity = 0.0; flash(); let amt = 0; if (stars > oldStars) amt = host.pay(10 * (stars - oldStars)); if (v > old) D.traps[tr.id] = v; toast(`📸 ${esc(tr.name)}: ${Math.round(v * unit()[1])} ${unit()[0]} ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${amt ? ' · +' + money(amt) : ''}`, 'cyan'); if (audio) audio.cp(); save(); } if (Math.abs(along) > 12) tr.hit = false; }
    // drift scoring
    if (p.drifting) { driftT += dt; driftPts += dt * Math.abs(p.slip) * Math.min(p.speed, 40) * (1 + driftT * 0.3) * 0.9; driftLast = 0; p.nitro = Math.min(1, p.nitro + dt * 0.06); }
    else if (driftPts > 0) { driftLast += dt; if (p.impact > 4 || !p.grounded && driftLast > 0.4) { driftPts = 0; driftT = 0; driftLast = 0; } else if (driftLast > 1.1) { if (driftPts > 250) { driftBank += driftPts; if (!inZone) { const amt = host.pay(driftPts / 500); toast(`🌀 Drift ${Math.round(driftPts)} pts · +${money(amt)}`, 'cyan'); } else zoneScore += driftPts; stat('driftBest', Math.round(driftPts)); } driftPts = 0; driftT = 0; driftLast = 0; } }
    // drift zones
    let z = null; for (const zz of COL.zones) if (Math.hypot(p.x - zz.x, p.z - zz.z) < zz.r) z = zz;
    if (z && !inZone) { inZone = z; zoneScore = 0; toast(`🌀 ${esc(z.name)} — drift for points! Best ${Math.round(D.zones[z.id] || 0)}`, 'cyan'); }
    else if (!z && inZone) { const zz = inZone; inZone = null; if (driftPts > 250) { zoneScore += driftPts; driftPts = 0; } const old = D.zones[zz.id] || 0; if (zoneScore > 300) { const stars = zoneScore >= 16000 ? 3 : zoneScore >= 8000 ? 2 : zoneScore >= 3000 ? 1 : 0, os = old >= 16000 ? 3 : old >= 8000 ? 2 : old >= 3000 ? 1 : 0; let amt = host.pay(zoneScore / 600 + 20 * Math.max(0, stars - os)); if (zoneScore > old) D.zones[zz.id] = Math.round(zoneScore); toast(`🌀 ${esc(zz.name)}: ${Math.round(zoneScore)} pts ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} · +${money(amt)}`, 'gold'); save(); } zoneScore = 0; }
    // jumps
    if (!p.grounded && !jumpStart && p.airT > 0.12) jumpStart = { x: p.x, z: p.z, t: 0 };
    if (jumpStart) { jumpStart.t += dt; if (p.grounded) { const d = Math.hypot(p.x - jumpStart.x, p.z - jumpStart.z); if (jumpStart.t > 0.7 && d > 22) { let rid = null, bd = 60; for (const j of W.items.jumps) { const dd = Math.hypot(jumpStart.x - j.x, jumpStart.z - j.z); if (dd < bd) { bd = dd; rid = j; } } if (rid) { const old = D.jumps[rid.id] || 0; let amt = 0; if (d > old + 3) { D.jumps[rid.id] = d; amt = host.pay(6 + d / 8); } toast(`🚀 ${esc(rid.name)}: ${Math.round(d)} m air${amt ? ' · +' + money(amt) : ''}`, 'gold'); save(); } else toast(`🚀 ${Math.round(d)} m air`, 'cyan'); } jumpStart = null; } }
  }
  const tmpO = new THREE.Object3D();
  const flashEl = document.createElement('div'); flashEl.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .35s'; root.appendChild(flashEl);
  const flash = () => { flashEl.style.transition = 'none'; flashEl.style.opacity = 0.7; requestAnimationFrame(() => { flashEl.style.transition = 'opacity .45s'; flashEl.style.opacity = 0; }); };

  // ---------- camera ----------
  const camTarget = new THREE.Vector3();
  function updateCamera(dt) {
    const p = player, sp = p.speed;
    if (mode === 'menu' || (mode === 'paused' && (menuName === 'garage' || menuName === 'home' || menuName === 'events' || menuName === 'tt' || menuName === 'results' && false))) {
      showroomA += dt * 0.28; const r = 7.2 + (menuName === 'garage' ? 0.6 : 0.8), a = showroomA + (menuName === 'garage' ? 0.9 : 0);
      camTarget.set(p.x + Math.sin(a) * r, p.y + 1.9 + Math.sin(showroomA * 0.5) * 0.35, p.z + Math.cos(a) * r); camPos.lerp(camTarget, Math.min(1, dt * 3)); camLook.set(p.x, p.y + 0.7, p.z); camera.position.copy(camPos); camera.lookAt(camLook); camFov += (48 - camFov) * Math.min(1, dt * 4); camera.fov = camFov; camera.updateProjectionMatrix(); return;
    }
    if (mode === 'photo' && photo) { camTarget.set(p.x + Math.sin(photo.a) * Math.cos(photo.e) * photo.d, p.y + 1 + Math.sin(photo.e) * photo.d, p.z + Math.cos(photo.a) * Math.cos(photo.e) * photo.d); camPos.lerp(camTarget, Math.min(1, dt * 8)); camera.position.copy(camPos); camera.lookAt(p.x, p.y + 0.8, p.z); camFov += (45 - camFov) * Math.min(1, dt * 5); camera.fov = camFov; camera.updateProjectionMatrix(); return; }
    const velH = sp > 4 ? Math.atan2(p.vx, p.vz) : p.yaw, want = p.yaw + angDiff(p.yaw, velH) * (p.fwd > 0 ? 0.5 : 0);
    camYaw += angDiff(camYaw, want) * Math.min(1, dt * (sp > 5 ? 4.2 : 2));
    const boostK = p.boost ? 1 : 0; const fovT = (camMode === 2 ? 74 : 60) + clamp(sp, 0, 90) * 0.26 + boostK * 11; camFov += (fovT - camFov) * Math.min(1, dt * 3);
    let shake = 0; if (SET().shake === '1') { shake = shakeT * 0.35 + (p.grounded ? clamp(sp / 80, 0, 1) * (p.surf === 'asphalt' ? 0.008 : 0.05) : 0) + boostK * 0.02; }
    shakeT = Math.max(0, shakeT - dt * 2.2);
    if (camMode === 2) { p.pt(0, p.def.H * 0.95, p.def.L * 0.12, P3); camera.position.set(P3.x, P3.y, P3.z); const ll = tmpV.set(Math.sin(p.yaw) * 30, 0, Math.cos(p.yaw) * 30).add(camera.position); ll.y += -p.pitch * 14; camera.lookAt(ll); camera.rotateZ(-p.roll * 0.6); playerModel.group.visible = false; }
    else {
      playerModel.group.visible = true;
      const dist = (camMode === 1 ? 5.0 : 6.6) + clamp(sp * 0.018, 0, 1.6) + boostK * 0.6, hgt = (camMode === 1 ? 1.7 : 2.3) + clamp(sp * 0.004, 0, 0.5);
      camTarget.set(p.x - Math.sin(camYaw) * dist, p.y + hgt, p.z - Math.cos(camYaw) * dist);
      camPos.x += (camTarget.x - camPos.x) * Math.min(1, dt * 14); camPos.z += (camTarget.z - camPos.z) * Math.min(1, dt * 14); camPos.y += (camTarget.y - camPos.y) * Math.min(1, dt * 6);
      const gH = W.H(camPos.x, camPos.z) + 0.9; if (camPos.y < gH) camPos.y = gH;
      camera.position.copy(camPos); camLook.set(p.x + Math.sin(camYaw) * 3.5, p.y + 1.1 + (camMode === 1 ? 0.2 : 0.5), p.z + Math.cos(camYaw) * 3.5); camera.lookAt(camLook);
    }
    if (shake > 0.001) { camera.position.x += (Math.random() - 0.5) * shake; camera.position.y += (Math.random() - 0.5) * shake; camera.position.z += (Math.random() - 0.5) * shake; }
    camera.fov = camFov; camera.updateProjectionMatrix();
  }

  // ---------- HUD ----------
  function updateHUD(dt) {
    const p = player, [u, k] = unit(), gearFrac = clamp(p.speed / (p.def.speed * upMult(p.lv).eng), 0, 1.1) * 5.4, gear = Math.min(6, 1 + Math.floor(gearFrac));
    drawSpeedo(ui.speedo, { speed: p.speed * k, unit: u, rpm: (gearFrac % 1) * 0.8 + 0.2 + (p.boost ? 0.1 : 0), nitro: p.nitro, boost: p.boost, gear: p.fwd < -0.6 ? 'R' : p.speed < 0.6 ? 'N' : String(gear), drift: driftPts > 60 ? Math.round(driftPts) : 0 });
    ui.nfx.style.opacity = p.boost ? 1 : 0; ui.vig.style.opacity = 0.3 + clamp(p.speed / 90, 0, 0.5);
    // mini map
    const g = mm, S = mmS, scale = S / 2 / 330 * (MAPPX / W.size) * (W.size / 1) / 1; // px per metre
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S, S); g.save(); g.translate(S / 2, S / 2); g.rotate(p.yaw + Math.PI);
    const ppm = (S / 2) / 330, mpp = MAPPX / W.size; g.scale(ppm / mpp, ppm / mpp); const [mx, mz] = w2m(p.x, p.z); g.translate(-mx, -mz); g.drawImage(mapCv, 0, 0);
    const sc = 1 / (ppm / mpp);
    const dot = (x, z, r, c) => { const [a, b] = w2m(x, z); g.fillStyle = c; g.beginPath(); g.arc(a, b, r * sc * 1, 0, TAU); g.fill(); };
    if (ev && ev.state !== 'done') { const P = ev.P; g.beginPath(); for (let i = 0; i < P.n; i += 2) { const [a, b] = w2m(P.X[i], P.Z[i]); i ? g.lineTo(a, b) : g.moveTo(a, b); } g.lineWidth = 6 * sc; g.strokeStyle = 'rgba(255,214,58,.9)'; g.stroke(); const cp = P.cps[ev.cp % P.K]; if (ev.cp < P.total) dot(cp.x, cp.z, 8, '#fff'); for (const b of ev.bots) dot(b.x, b.z, 6, '#ff4d4d'); if (ev.gh && ev.gh._o) dot(ev.gh._o.x, ev.gh._o.z, 6, '#66f0ff'); }
    else { for (const b of beacons) dot(b.e.start.x, b.e.start.z, 9, b.e.def.tier === 3 ? '#ff5a3a' : b.e.def.tier === 2 ? '#ffa22a' : '#39d6ff'); COL.coins.forEach((c, i) => { if (!coinGot.has(i) && Math.hypot(c.x - p.x, c.z - p.z) < 330) dot(c.x, c.z, 4, '#ffd24a'); }); }
    g.restore(); g.fillStyle = '#ff2d55'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(S / 2, S / 2 - 14); g.lineTo(S / 2 + 10, S / 2 + 11); g.lineTo(S / 2, S / 2 + 6); g.lineTo(S / 2 - 10, S / 2 + 11); g.closePath(); g.fill(); g.stroke();
    // event chips
    if (ev && ev.state !== 'count' || ev && ev.state === 'count') {
      const posEl = ui.topl.querySelector('.pos b'), lapEl = ui.topl.querySelector('.lap b'), tEl = ui.topl.querySelector('.tim b'), dEl = ui.topl.querySelector('.tim .d');
      if (posEl) { const P = ev.P; posEl.textContent = ev.kind === 'race' ? ev.rank + ' / ' + (ev.bots.length + 1) : '—'; ui.topl.querySelector('.pos small').textContent = ev.kind === 'race' ? 'Position' : 'Time trial'; lapEl.textContent = P.closed ? Math.min(P.laps, Math.floor(ev.cp / P.K) + 1) + ' / ' + P.laps : 'CP ' + Math.min(ev.cp + 1, P.total) + '/' + P.total; tEl.textContent = fmtT(ev.state === 'done' ? ev.finalMs : ev.t * 1000); const bt = D.best[ev.def.id + ':' + ev.kind]; dEl.innerHTML = bt != null ? 'Best ' + fmtT(bt) : 'No best yet'; }
    }
    ui.top.innerHTML = `<div class="chip">💰 ${money(host.money())}</div><div class="chip">🪙 ${coinGot.size}/${COL.coins.length}</div>` + (audio && audio.station() >= 0 ? `<div class="chip">📻 ${audio.stations[audio.station()]}</div>` : '');
    // hints & prompts
    const nb = mode === 'roam' ? nearBeacon() : null; let hint = '';
    if (nb) hint = `<div class="tt gold" style="font-size:18px">Press <b>ENTER</b> to open “${esc(nb.e.def.name)}”</div>`;
    else if (hintT > 0 && mode === 'roam') hint = '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> drive · <kbd>Space</kbd> handbrake · <kbd>Shift</kbd> nitro · <kbd>C</kbd> camera · <kbd>M</kbd> map · <kbd>R</kbd> reset · <kbd>N</kbd> radio<br>Follow the glowing beams to events. Collect coins, hit speed traps, drift in the orange zones, find landmarks.';
    if (ui.botl.dataset.h !== hint) { ui.botl.dataset.h = hint; ui.botl.innerHTML = hint; }
    ui.botl.style.opacity = hint ? 1 : 0;
  }

  // ---------- time, weather ----------
  function updateEnv(dt) {
    if (SET().tod === 'auto') tod = (tod + dt * (24 / 900)) % 24; else tod = +SET().tod;
    if (SET().weather === 'auto') { nextWx -= dt; if (nextWx <= 0) { nextWx = 80 + Math.random() * 160; rainT = Math.random() < 0.3 ? 0.4 + Math.random() * 0.6 : 0; } } else rainT = +SET().weather;
    rainV += (rainT - rainV) * Math.min(1, dt * 0.25);
  }

  // ---------- the loop ----------
  let last = performance.now(), running = true, raf = 0, frameNo = 0;
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt; frameNo++;
    // auto quality
    fpsAcc += dt; fpsN++; if (fpsAcc > 4) { const fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; if (SET().q === 'auto' && mode !== 'menu') { if (fps < 30) { lowCnt++; if (lowCnt >= 2) { lowCnt = 0; if (ratioScale > 0.65) { ratioScale = Math.max(0.6, ratioScale - 0.15); resize(); } else if (usePost) { usePost = false; } else if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; lights.sun.castShadow = false; scene.traverse(o => { if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => m.needsUpdate = true); } }); } } } else lowCnt = 0; } }
    const playing = mode === 'roam' || mode === 'event';
    readInput(dt);
    const evLocked = mode === 'event' && ev && (ev.state === 'count' || ev.state === 'done');
    updateEnv(dt);
    if (playing || mode === 'menu' || mode === 'paused' || mode === 'photo') {
      if (playing) {
        const ein = evLocked ? (ev.state === 'done' ? { thr: 0, brk: 0.3, steer: 0, hand: 0, nitro: 0 } : { thr: 0, brk: 0, steer: 0, hand: 1, nitro: 0 }) : inp;
        player.brakeOn = ein.brk > 0 && player.fwd > 1 || ein.hand ? 1 : 0; this_brakeSkid = ein.brk > 0.8 && player.fwd > 20 && player.grounded;
        if (!(mode === 'event' && ev && ev.state === 'count')) { const x0 = player.x, z0 = player.z; player.step(dt, ein, W, { rain: rainV, noNitro: false }); D.odo += Math.hypot(player.x - x0, player.z - z0); }
        else { player.sync(dt); }
        // sea
        if (player.water) { if (audio) audio.splash(); for (let k = 0; k < 24; k++) spark.emit(player.x, 0.2, player.z, (Math.random() - 0.5) * 8, 4 + Math.random() * 5, (Math.random() - 0.5) * 8, 1, 0.8, 0.2, [0.7, 0.85, 1.2], 0.8, 14, 0.99); toast('🌊 Splash! Back on the road', 'cyan'); const keep = player.lastSafe; player.reset(W, keep.x, keep.z, keep.yaw); snapCam(); }
        if (mode === 'event' && ev) stepEvent(dt);
        updateWorldEvents(dt);
        playerFx(dt);
        if (hintT > 0) hintT -= dt * (player.speed > 5 ? 1 : 0.2);
        if (msgT > 0) { msgT -= dt; if (msgT <= 0) ui.center.innerHTML = ''; }
        hudT += dt; if (hudT > 0.033) { hudT = 0; if (!hudHidden) updateHUD(dt); }
        if (audio) { const gf = clamp(player.speed / (player.def.speed * upMult(player.lv).eng), 0, 1.1) * 5.4; audio.update((gf % 1) * 0.8 + 0.2 + (player.boost ? 0.12 : 0), inp.thr, player.speed, player.grounded ? clamp((Math.abs(player.slip) - 2) / 8, 0, 1) + (this_brakeSkid ? 0.4 : 0) : 0, player.boost, player.surf, !evLocked || true, 1); }
      } else if (mode === 'paused' || mode === 'menu') { player.sync(dt); if (audio) audio.update(0.2, 0, 0, 0, false, 'asphalt', false); if (mode === 'paused' && ev && ev.state === 'done') { for (const b of ev.bots) b.step(dt, W, 1, true); } if (mode === 'menu' && !hudT++) { /* nothing */ } }
      if (mode === 'photo') { player.sync(dt); }
    }
    // weather + sky
    const cloud = 0.28 + rainV * 0.55;
    const sk = sky.update(tod, cloud, rainV, dt, camera.position, false);
    lights.update(sk, rainV, tmpV.set(player.x, player.y, player.z));
    // night lights
    const night = sk.night; if (W.mats.windows && 'emissiveIntensity' in W.mats.windows) W.mats.windows.emissiveIntensity = night * 1.4;
    if (lampHeads) { lampHeads.visible = lampPools.visible = night > 0.25; lampPools.material.opacity = clamp((night - 0.2) * 0.9, 0, 0.7); }
    { const nk = clamp((night - 0.15) * 1.5 + (rainV > 0.5 ? 0.4 : 0), 0, 1); playerModel.setLights(nk > 0.3); playerModel.setNight(nk, player.brakeOn); if (ev) for (const b of ev.bots) { b.model.setLights(nk > 0.3); b.model.setNight(nk, 0); } }
    spot.intensity = clamp((night - 0.2) * 1.4, 0, 1) * 1800; if (spot.intensity > 0) { player.pt(0, 0.7, 2.0, P3); spot.position.set(P3.x, P3.y, P3.z); player.pt(0, 0.2, 40, P3); spot.target.position.set(P3.x, P3.y, P3.z); spot.target.updateMatrixWorld(); }
    // water, trees, beams
    W.seaTex && W.seaTex.forEach((t, i) => { t.offset.x = clock * (i ? -0.004 : 0.003); t.offset.y = clock * (i ? 0.002 : 0.004); });
    W.treeTime.value = clock; if (W.windmillBlades) W.windmillBlades.rotation.z = clock * 0.6;
    for (const b of beacons) { b.bm.uniforms.uT.value = clock; b.ring.rotation.z = clock * 0.5; b.g.visible = (mode !== 'event' || !ev) && mode !== 'menu'; b.lb.visible = Math.hypot(player.x - b.e.start.x, player.z - b.e.start.z) < 1400; b.lb.scale.setScalar(Math.max(1, Math.hypot(camera.position.x - b.e.start.x, camera.position.z - b.e.start.z) / 160)); }
    for (const g of gates) { g.bm.uniforms.uT.value = clock; }
    updateChevrons();
    updateCamera(dt);
    smoke.update(dt, camera.fov, renderer.domElement.height); spark.update(dt, camera.fov, renderer.domElement.height);
    rain.update(clock, camera.position, rainV, tmpV.set(player.vx, player.vy, player.vz));
    // draw
    if (usePost && postOK) { comp.render(); if (postChecked < 4) { postChecked++; if (postChecked === 4) { const gl = renderer.getContext(), a = new Uint8Array(8); gl.readPixels(Math.floor(gl.drawingBufferWidth / 2), Math.floor(gl.drawingBufferHeight / 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, a); if (a[3] === 0) { postOK = false; usePost = false; } } } }
    else renderer.render(scene, camera);
  }
  const first = () => { loadBar(1, 'Ready!'); setTimeout(() => { ui.load.style.display = 'none'; }, 250); openHome(); mode = 'menu'; };
  // prime shaders and the sky before showing anything
  updateEnv(0); sky.update(tod, 0.3, 0, 0, camera.position, true); snapCam(); camera.position.copy(camPos);
  try { renderer.compile(scene, camera); } catch (e) { }
  raf = requestAnimationFrame(frame); first();

  function teardown() {
    running = false; cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('resize', resize); removeEventListener('blur', onBlur);
    if (audio) audio.dispose(); try { renderer.dispose(); comp.dispose(); } catch (e) { } root.remove(); host.save();
  }
  return { destroy: teardown, debug: { W, scene, camera, player, renderer, comp, get ev() { return ev; }, startEvent, startRoam, act, EV, COL, setTod: v => { tod = v; SET().tod = String(v); }, get mode() { return mode; }, keys, openGarage, openEvents, sky, lights, onKey, get photo() { return photo; } } };
}
