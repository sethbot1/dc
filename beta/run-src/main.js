// Corri, Dueck! An endless three-lane runner through an Italian town, in 3D.
// Dueck grabbed the last cannolo off the trattoria counter without paying, and the waiter (black vest, no sense of humour) wants it back.
// Swipe or use the arrow keys: left and right to change lanes, up to jump, down to roll.
import * as THREE from 'three';
import { clamp, lerp, rr, pick, chance, TAU, Kit } from './util.js';
import * as M from './models.js';
import { createWorld, biomeAt, BIOMES, BIOME_LEN, dispose } from './world.js';
import { createAudio } from './audio.js';
import { injectCSS, buildDOM } from './ui.js';

// the world curves away over the horizon (never in the shadow pass, which looks from the sun)
THREE.ShaderChunk.project_vertex = THREE.ShaderChunk.project_vertex.replace('gl_Position =', `#ifndef FLAT_WORLD
if(projectionMatrix[3][3]<.5){float bz=max(0.,-mvPosition.z-14.);mvPosition.y-=bz*bz*.00052;}
#endif
gl_Position =`);
const LANES = [-2.4, 0, 2.4];
const G = 40, JUMP_V = 13.2, SUPER_V = 19, ROLL_T = 0.62, STAND_H = 1.75, ROLL_H = 0.85;
const DUR = { espresso: 4.5, iman: 12, tenis: 12, pizza: 15 };
const ICON = { espresso: '☕', iman: '🧲', tenis: '👟', pizza: '🍕' };

export async function boot(host, mount) {
  const it = !!host.it, T = (en, itx) => (it ? itx : en);
  const NAME = { espresso: T('Espresso rush', 'Carica di espresso'), iman: T('Coin magnet', 'Calamita'), tenis: T('Super sneakers', 'Super scarpe'), pizza: T('Golden pizza ×2', 'Pizza d\'oro ×2') };
  const save = host.data();
  const lowEnd = matchMedia('(pointer:coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4;
  injectCSS();
  const ui = buildDOM(mount, T);
  const renderer = new THREE.WebGLRenderer({ canvas: ui.canvas, antialias: !lowEnd, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowEnd ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.14;
  renderer.shadowMap.enabled = !lowEnd; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 1400);
  M.initMaterials();
  const W = createWorld(scene, renderer, lowEnd);
  const audio = createAudio();
  if (audio) audio.setMute(!!save.mute);

  // ---- the two people ----
  const P = M.makePerson(M.DUECK), C = M.makePerson(M.WAITER);
  P.root.scale.setScalar(1.14); C.root.scale.setScalar(1.12);
  scene.add(P.root, C.root);
  // the stolen cannolo in Dueck's hand
  { const k = new Kit(); k.cyl(0.045, 0.045, 0.2, '#c98a3a', 0, -0.04, -0.04, 8, 1.2, 0, 0); for (const f of [-1, 1]) k.sph(0.045, '#fff8e8', 0, -0.04 + Math.cos(1.2) * f * 0.1, -0.04 + Math.sin(1.2) * f * 0.1, 1, 1, 1, 6); const cn = k.mesh(M.MAT.vs); cn.position.y = -0.24; cn.scale.setScalar(1.5); P.elR.add(cn); }
  const shadowBlob = new THREE.Mesh(new THREE.CircleGeometry(0.45, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthWrite: false }));
  shadowBlob.rotation.x = -Math.PI / 2; scene.add(shadowBlob);

  // ---- coins (one instanced mesh) ----
  const MAXC = 420;
  const coinGeo = M.coinGeometry();
  const coinMesh = new THREE.InstancedMesh(coinGeo, M.MAT.gold, MAXC); coinMesh.count = 0; coinMesh.frustumCulled = false; scene.add(coinMesh);
  // ---- particles ----
  const MAXP = 500, parts = [];
  const pMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.075, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAXP);
  pMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 3), 3); pMesh.count = 0; pMesh.frustumCulled = false; scene.add(pMesh);
  const _col = new THREE.Color();
  function burst(x, y, z, n, cols, spd = 5, life = 0.8, grav = 12, size = 1) {
    for (let i = 0; i < n && parts.length < MAXP; i++) parts.push({ x, y, z, vx: rr(-1, 1) * spd, vy: rr(0.2, 1.2) * spd, vz: rr(-1, 1) * spd, t: 0, life: life * rr(0.6, 1.2), c: pick(cols), g: grav, s: size * rr(0.6, 1.4), r: rr(0, TAU) });
  }

  // ---- game state ----
  let st = 'menu', R = null, obs = [], coins = [], powers = [], genD = 0, t = 0, raf = 0, last = performance.now(), paused = false, deadT = 0, camK = 0, msgT = 0;
  const pl = { lane: 1, prevLane: 1, x: 0, y: 0, vy: 0, ground: true, roll: 0, slam: false, ph: 0, air: 0, tuck: 0, spin: 0 };
  const ch = { gap: 2.2, alert: 0, x: 0, ph: 0, grab: 0 };
  const best = () => save.best || 0;

  function newRun(from = 0) {
    for (const o of obs) { scene.remove(o.mesh); dispose(o.mesh); } obs = [];
    for (const p of powers) { scene.remove(p.mesh); dispose(p.mesh); } powers = []; coins = []; parts.length = 0;
    W.reset(from, from ? 130 : undefined);
    R = { dist: from, speed: 15, score: 0, coins: 0, mult: 1, pw: { espresso: 0, iman: 0, tenis: 0, pizza: 0 }, grace: 0, stumbles: 0, jumps: 0, rolls: 0, smashed: 0, beat: false, nextPower: rr(220, 320), biome: 0, combo: 0, comboT: 0 };
    Object.assign(pl, { lane: 1, prevLane: 1, x: 0, y: 0, vy: 0, ground: true, roll: 0, slam: false, air: 0, tuck: 0, spin: 0, deadG: 0 });
    Object.assign(ch, { gap: 2.0, alert: 3.5, x: 0, grab: 0 });
    genD = 70;
  }

  // ---- building the course, a row at a time ----
  const laneFree = (lane, d0, d1) => !obs.some(o => o.lane === lane && o.d1 > d0 - 1 && o.d0 < d1 + 1);
  function addObs(type, lane, d, extra = {}) {
    let mesh, o;
    const night = biomeAt(d).id === 'muertos';
    if (type === 'barrier') { mesh = M.makeBarrier(); o = { d0: d - 0.3, d1: d + 0.3, yb: 0, yt: 1.05 }; }
    if (type === 'barrels') { mesh = M.makeBarrels(); o = { d0: d - 0.5, d1: d + 0.5, yb: 0, yt: 1.1 }; }
    if (type === 'cart') { mesh = M.makeCart(); o = { d0: d - 0.7, d1: d + 0.7, yb: 0, yt: 1.35 }; }
    if (type === 'arch') { mesh = M.makeArch(night); o = { d0: d - 0.15, d1: d + 0.15, yb: 1.15, yt: 2.95 }; }
    if (type === 'bus') { mesh = M.makeBus(!!extra.v); o = { d0: d, d1: d + M.BUS_L, yb: 0, yt: M.BUS_H, top: true }; }
    if (type === 'ramp') { mesh = M.makeRamp(); o = { d0: d - M.RAMP_L, d1: d, yb: 0, yt: 0, ramp: true }; }
    Object.assign(o, { type, lane, mesh, v: extra.v || 0, hit: false });
    o.pd0 = o.d0; mesh.position.x = LANES[lane];
    mesh.traverse(m => { if (m.isMesh) { m.castShadow = !lowEnd; } });
    scene.add(mesh); obs.push(o); return o;
  }
  // coins spread out as you speed up, so a line or a jump arc still fits what you can actually reach
  const spread = () => clamp(R.speed / 15, 1, 10);
  function coinLine(lane, d0, n, y = 0.9, step = 2.3 * spread()) { for (let i = 0; i < n; i++) coins.push({ lane, x: LANES[lane], d: d0 + i * step, y, alive: true, mag: false }); }
  function coinArc(lane, dc, top = 1.05) { // over a jumpable obstacle, following the jump
    const sp = 1.9 * spread(); for (let i = -3; i <= 3; i++) { const f = i / 3.4; coins.push({ lane, x: LANES[lane], d: dc + i * sp, y: 0.9 + (top + 0.6) * (1 - f * f), alive: true, mag: false }); }
  }
  const SMALL = ['barrier', 'barrels', 'cart', 'arch'];
  function row(d) {
    const df = clamp(R.dist / 3500, 0, 1), k = Math.random();
    let gap = Math.max(15, R.speed * 1.05) + rr(2, 12) * (1.2 - df * 0.5);
    const lanes = [0, 1, 2].sort(() => Math.random() - 0.5);
    if (k < 0.2) { // one obstacle, coins beside it
      const ty = pick(SMALL); addObs(ty, lanes[0], d); if (ty !== 'arch' && chance(0.5)) coinArc(lanes[0], d); else coinLine(lanes[1], d - 6, 6);
    } else if (k < 0.42) { // two blocked, one free
      addObs(pick(SMALL), lanes[0], d); addObs(pick(SMALL), lanes[1], d + (chance(0.5) ? 0 : rr(3, 6))); coinLine(lanes[2], d - 5, 5);
    } else if (k < 0.52 && df > 0.15) { // all three: jump or roll
      for (const l of lanes) addObs(pick(['barrier', 'barrels', 'arch', 'cart']), l, d);
      coinLine(lanes[0], d - 6, 3, 0.9);
    } else if (k < 0.82) { // parked buses, maybe with a ramp
      const n = chance(0.45 + df * 0.25) ? 2 : 1;
      for (let i = 0; i < n; i++) {
        addObs('bus', lanes[i], d);
        if (i === 0 && chance(0.6)) { addObs('ramp', lanes[i], d); coinLine(lanes[i], d - M.RAMP_L + 1, 2, 1.6, 2); coinLine(lanes[i], d + 1, 4, M.BUS_H + 0.9, 2.3); }
      }
      if (n === 1) { if (chance(0.5)) addObs(pick(SMALL), lanes[1], d + rr(2, 6)); else coinLine(lanes[1], d - 2, 6); }
      else coinLine(lanes[2], d - 2, 6);
      gap += M.BUS_L + 2;
    } else { // a bus coming straight at you
      const l = lanes[0], meet = R.dist + (d - R.dist) * R.speed / (R.speed + 10);
      // only where its lane is clear, and there's always another clear lane to step into when it arrives
      if (laneFree(l, meet - 15, d + M.BUS_L) && [0, 1, 2].some(k => k !== l && laneFree(k, meet - 30, meet + 15))) { coins = coins.filter(c => !(c.lane === l && c.d > meet - 15 && c.d < d + M.BUS_L + 2)); addObs('bus', l, d + 20, { v: 10 }); coinLine(lanes[1], d - 4, 7); gap += 10; }
      else { addObs(pick(SMALL), lanes[1], d); coinLine(lanes[2], d - 4, 5); }
    }
    // a power-up now and then, in a lane that's clear
    if (d > R.nextPower) {
      const l = [0, 1, 2].find(l => laneFree(l, d - 8, d + 2));
      if (l != null) { const kind = pick(['espresso', 'iman', 'iman', 'tenis', 'tenis', 'pizza']); const m = M.makePower(kind); m.position.x = LANES[l]; scene.add(m); powers.push({ kind, lane: l, d: d - 4, y: 1.1, mesh: m }); R.nextPower = d + rr(320, 520); }
    }
    return gap;
  }

  // ---- input ----
  function act(a) {
    if (st !== 'play' || paused) return;
    if (a === 'left' || a === 'right') { const n = clamp(pl.lane + (a === 'left' ? -1 : 1), 0, 2); if (n !== pl.lane) { pl.prevLane = pl.lane; pl.lane = n; audio && audio.lane(); } }
    if (a === 'up') { if (pl.ground) { pl.vy = R.pw.tenis > 0 ? SUPER_V : JUMP_V; pl.ground = false; pl.roll = 0; R.jumps++; audio && audio.jump(); burst(pl.x, pl.y + 0.1, 0.2, 8, ['#d8c8b0', '#b8a890'], 2.5, 0.5); } }
    if (a === 'down') { if (pl.ground) { pl.roll = ROLL_T; R.rolls++; audio && audio.roll(); } else { pl.vy = Math.min(pl.vy, -26); pl.slam = true; } }
  }
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', Space: 'up', ArrowDown: 'down', KeyS: 'down' };
  function onKey(e) {
    if (e.type !== 'keydown') { if (KEYS[e.code] || e.code === 'Escape') { e.stopPropagation(); } return; }
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const a = KEYS[e.code];
    if (a) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) { if (st === 'menu' && (a === 'up' || e.code === 'Space')) start(); else act(a); } return; }
    if (e.code === 'Escape' || e.code === 'KeyP') { e.preventDefault(); e.stopPropagation(); if (st === 'play') setPause(!paused); else if (st === 'menu' && e.code === 'Escape') host.close(); else if (st === 'over' && e.code === 'Escape') host.close(); return; }
    if (e.code === 'KeyM') { e.stopPropagation(); toggleMute(); }
    if (e.code === 'Enter' && (st === 'over' || st === 'menu')) { e.preventDefault(); e.stopPropagation(); start(); }
  }
  addEventListener('keydown', onKey, true); addEventListener('keyup', onKey, true);
  let sw = null;
  const pd = e => { if (st !== 'play' || e.target.closest('button')) return; sw = { x: e.clientX, y: e.clientY, done: false }; };
  const pm = e => { if (!sw || sw.done) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; if (Math.hypot(dx, dy) < 26) return; sw.done = true; act(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'); };
  const pu = () => { sw = null; };
  ui.root.addEventListener('pointerdown', pd); ui.root.addEventListener('pointermove', pm); addEventListener('pointerup', pu); addEventListener('pointercancel', pu);
  ui.root.addEventListener('touchmove', e => { if (st === 'play') e.preventDefault(); }, { passive: false });
  const onVis = () => { if (document.hidden && st === 'play') setPause(true); };
  document.addEventListener('visibilitychange', onVis);

  function setPause(v) { paused = v; ui.pause(v); if (audio) audio.music(!v && st === 'play'); last = performance.now(); }
  function toggleMute() { save.mute = !save.mute; if (audio) audio.setMute(save.mute); ui.mute(save.mute); host.save(); }
  ui.onMute = toggleMute; ui.onPause = () => { if (st === 'play') setPause(!paused); };
  ui.onResume = () => setPause(false); ui.onQuit = () => host.close(); ui.onPlay = () => start();
  ui.mute(!!save.mute);

  function start() {
    if (audio) { audio.resume(); audio.music(true); audio.whistle(); }
    newRun(); st = 'play'; paused = false; camK = 0; ui.hideAll(); ui.hud(true); t = 0;
    msg(T('Swipe or use the arrows · ↑ jump · ↓ roll', 'Scorri o usa le frecce · ↑ salta · ↓ rotola'), 2.8);
  }
  function msg(s, d = 1.6) { ui.msg(s); msgT = d; }

  // ---- collisions ----
  const near = (o, x) => Math.abs(LANES[o.lane] - x) < 0.4 + (o.type === 'bus' ? 1.1 : 0.95);
  function groundAt() {
    let g = 0;
    for (const o of obs) {
      if (o.smashed || Math.abs(LANES[o.lane] - pl.x) > 1.0) continue;
      const a = o.d0 - R.dist, b = o.d1 - R.dist;   // ahead of the player
      if (a > 0.3 || b < -0.3) continue;
      if (o.ramp) { const h = clamp((R.dist - o.d0) / M.RAMP_L, 0, 1) * M.BUS_H; if (pl.y >= h - 0.7) g = Math.max(g, h); }
      else if (o.top && pl.y >= o.yt - 0.6) g = Math.max(g, o.yt);
    }
    return g;
  }
  function hitTest(prevDist) {
    const h = pl.roll > 0 ? ROLL_H : STAND_H;
    for (const o of obs) {
      if (o.ramp || o.smashed || o.hit) continue;
      const a = o.d0 - R.dist, b = o.d1 - R.dist;
      if (a > 0.35 || o.d1 - prevDist < -0.35 || !near(o, pl.x)) continue;
      if (pl.y + h <= o.yb + 0.02 || pl.y >= o.yt - 0.02) continue;
      if (o.top && pl.y >= o.yt - 0.6) continue;
      if (R.pw.espresso > 0) { smash(o); continue; }
      if (R.grace > 0) continue;
      const wasAhead = o.pd0 - prevDist >= 0.3;
      if (wasAhead && Math.abs(LANES[o.lane] - pl.x) < 1.0) return crash(o);
      stumble(o); return;
    }
  }
  function smash(o) { o.smashed = true; scene.remove(o.mesh); R.smashed++; audio && audio.smash(); burst(LANES[o.lane], 1, -0.5, 30, ['#ff7a1a', '#ffd23f', '#ffffff', '#8a5a32'], 7, 0.9); R.score += 50 * R.mult; }
  function stumble(o) {
    o.hit = true; audio && audio.stumble(); ui.shake(); R.stumbles++;
    if (pl.lane !== pl.prevLane) { const p = pl.lane; pl.lane = pl.prevLane; pl.prevLane = p; }
    if (ch.alert > 0) { crash(o, true); return; }
    ch.alert = 7; msg(T('Attenzione! The waiter is right behind you!', 'Attenzione! Il cameriere è proprio dietro di te!'), 2);
  }
  function crash(o, caught) {
    if (filmOn) return;
    if (st !== 'play') return;
    st = 'dead'; deadT = 0; audio && (audio.crash(), audio.music(false)); ui.shake(true); ui.hud(false);
    burst(pl.x, 1.2, -0.4, 36, ['#ffffff', '#ffd23f', '#ff4f8b', '#2ec4b6'], 6, 1.1);
    pl.deadG = groundAt(); pl.vy = 6; pl.ground = false; pl.roll = 0; ch.alert = 10;
    R.caught = !!caught;
  }

  // ---- the end of a run: pay, save, show the board ----
  async function finish() {
    st = 'over';
    const score = Math.floor(R.score), dist = Math.floor(R.dist), newBest = score > best();
    const pay = host.pay(R.coins * 0.35 + score / 2500);
    save.runs = (save.runs || 0) + 1; save.coins = (save.coins || 0) + R.coins; save.earned = (save.earned || 0) + pay;
    save.far = Math.max(save.far || 0, dist); if (newBest) save.best = score; save.smashed = (save.smashed || 0) + R.smashed;
    host.save();
    const board = { state: 'load', rows: [] };
    ui.results({ score, dist, coins: R.coins, pay: host.fmt(pay), best: best(), newBest, caught: R.caught, board, biome: biomeAt(R.dist).name, net: host.net.ready() });
    if (host.net.ready()) {
      try { const d = await host.net.call('GET', '/api/leaderboard?board=run&limit=10'); board.rows = (d && d.rows) || []; board.me = d && d.me; board.state = 'ok'; }
      catch (e) { board.state = 'err'; }
      if (st === 'over') ui.board(board, score);
    }
  }

  // ---- every frame ----
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
  const camPos = new THREE.Vector3(2.4, 1.7, -4.4), camLook = new THREE.Vector3(0, 1.1, 0), camWant = new THREE.Vector3(), lookWant = new THREE.Vector3();
  function step(dt) {
    t += dt;
    if (st === 'play') {
      const prevDist = R.dist;
      // up to about 3.5× the starting speed by ~6 km; past 600k points it keeps climbing, slowly:
      // 5× (75) at 1 million points, 10× (150) at 5 million
      let target = Math.min(52, 15 + R.dist * 0.006);
      if (R.score > 6e5) target = Math.max(target, R.score < 1e6 ? lerp(52, 75, (R.score - 6e5) / 4e5) : Math.min(150, lerp(75, 150, (R.score - 1e6) / 4e6)));
      for (const [lim, txt] of [[6e5, T('Turbo! Faster and faster!', 'Turbo! Sempre più veloce!')], [1e6, T('1,000,000! Speed ×5', '1.000.000! Velocità ×5')], [5e6, T('5,000,000! Speed ×10!', '5.000.000! Velocità ×10!')]]) if (R.score >= lim && !(R.speedMsg >= lim)) { R.speedMsg = lim; msg(txt, 2.4); }
      R.speed = lerp(R.speed, target, dt * 0.5);
      const spd = R.speed * (R.pw.espresso > 0 ? 1.65 : 1);
      R.dist += spd * dt;
      R.mult = Math.min(10, 1 + Math.floor(R.dist / 500));
      R.score += spd * dt * R.mult * (R.pw.pizza > 0 ? 2 : 1) * 0.6;
      if (!R.beat && best() > 0 && R.score > best()) { R.beat = true; msg(T('Nuovo record! New best!', 'Nuovo record!'), 2); audio && audio.best(); }
      for (const k in R.pw) if (R.pw[k] > 0) { R.pw[k] -= dt; if (R.pw[k] <= 0) { R.pw[k] = 0; if (k === 'espresso') R.grace = 1.4; } }
      if (R.grace > 0) R.grace -= dt;
      const bi = Math.floor(R.dist / BIOME_LEN);
      if (bi !== R.biome) { R.biome = bi; msg(biomeAt(R.dist).name, 2.2); }
      // build ahead
      while (genD < R.dist + 210) genD += row(genD);
      // obstacles
      for (let i = obs.length - 1; i >= 0; i--) {
        const o = obs[i]; o.pd0 = o.d0;
        if (o.v) { o.d0 -= o.v * dt; o.d1 -= o.v * dt; }
        const z = R.dist - o.d0;
        if (o.d1 < R.dist - 20) { scene.remove(o.mesh); dispose(o.mesh); obs.splice(i, 1); continue; }
        if (o.type === 'bus') o.mesh.position.z = z - M.BUS_L / 2; else if (o.ramp) o.mesh.position.z = z - M.RAMP_L / 2; else o.mesh.position.z = R.dist - (o.d0 + o.d1) / 2;
      }
      // the player
      pl.x = lerp(pl.x, LANES[pl.lane], Math.min(1, dt * (13 + R.speed * 0.15)));
      if (Math.abs(pl.x - LANES[pl.lane]) < 0.05) pl.prevLane = pl.lane;
      pl.vy -= G * dt * (pl.vy < 0 ? 1.15 : 1); pl.y += pl.vy * dt;
      const g = groundAt();
      if (pl.y <= g) { if (!pl.ground && pl.vy < -4) { audio && audio.land(); burst(pl.x, g + 0.05, 0.2, 6, ['#d8c8b0'], 2, 0.4); } pl.y = g; pl.vy = 0; if (!pl.ground && pl.slam) { pl.roll = ROLL_T; pl.slam = false; } pl.ground = true; }
      else if (pl.y - g > 0.05) pl.ground = false;
      if (pl.roll > 0) pl.roll -= dt;
      hitTest(prevDist);
      // coins
      const mag = R.pw.iman > 0;
      for (let i = coins.length - 1; i >= 0; i--) {
        const c = coins[i];
        if (!c.alive || c.d < R.dist - 5) { coins.splice(i, 1); continue; }
        const ahead = c.d - R.dist;
        if (mag && ahead < 26 && ahead > -1) c.mag = true;
        if (c.mag) { const k = Math.min(1, dt * 9); c.x = lerp(c.x, pl.x, k); c.y = lerp(c.y, pl.y + 0.9, k); c.d = lerp(c.d, R.dist, k); }
        if (Math.abs(c.x - pl.x) < 0.9 && c.d > prevDist - 0.9 && c.d < R.dist + 0.9 && Math.abs(c.y - (pl.y + 0.8)) < 1.1) {
          c.alive = false; R.coins++; R.score += 10 * R.mult * (R.pw.pizza > 0 ? 2 : 1); R.comboT = 0.5; R.combo++; audio && audio.coin(R.combo); burst(c.x, c.y, R.dist - c.d, 3, ['#ffd23f', '#fff3a0'], 2, 0.35, 0, 0.7);
          coins.splice(i, 1);
        }
      }
      if (R.comboT > 0) { R.comboT -= dt; if (R.comboT <= 0) R.combo = 0; }
      // power-ups
      for (let i = powers.length - 1; i >= 0; i--) {
        const p = powers[i], z = R.dist - p.d;
        p.mesh.position.set(LANES[p.lane], p.y + Math.sin(t * 3 + i) * 0.15, z); p.mesh.rotation.y = t * 2.2; p.mesh.userData.ring.rotation.x = t * 1.3;
        if (z > 10) { scene.remove(p.mesh); dispose(p.mesh); powers.splice(i, 1); continue; }
        if (Math.abs(LANES[p.lane] - pl.x) < 1 && Math.abs(z) < 1 && pl.y < p.y + 1.5) {
          R.pw[p.kind] = DUR[p.kind]; audio && audio.power(); msg(ICON[p.kind] + ' ' + NAME[p.kind], 1.6);
          burst(LANES[p.lane], p.y, z, 28, ['#ff4f8b', '#ffd23f', '#2ec4b6', '#7b61ff', '#ff7a1a', '#9bc53d'], 6, 1.2, 9);
          scene.remove(p.mesh); dispose(p.mesh); powers.splice(i, 1);
        }
      }
      if (R.pw.espresso > 0) burst(pl.x + rr(-0.2, 0.2), pl.y + rr(0.3, 1.2), 0.3, 2, ['#ff3a1a', '#ff9a1a', '#ffd23f'], 1.5, 0.35, -4);
      if (R.pw.pizza > 0 && chance(dt * 20)) burst(pl.x, pl.y + 2.2, 0, 1, ['#ff4f8b', '#ffd23f', '#2ec4b6', '#7b61ff'], 1.2, 1, 3);
      if (pl.ground && pl.roll <= 0 && chance(dt * 8)) burst(pl.x + rr(-0.15, 0.15), pl.y + 0.05, 0.25, 1, ['#cbbca6'], 0.8, 0.4, 2);
      // the chaser
      if (ch.alert > 0) ch.alert -= dt;
      const want = ch.alert > 0 ? 1.9 : 15;
      ch.gap = lerp(ch.gap, want, Math.min(1, dt * (want < ch.gap ? 2.5 : 0.35)));
      R._alert = ch.alert; ui.hudUpdate(R, T, ICON, DUR, best());
      if (msgT > 0) { msgT -= dt; if (msgT <= 0) ui.msg(''); }
    } else if (st === 'dead') {
      deadT += dt;
      pl.vy -= G * dt; pl.y = Math.max(groundAtSafe(), pl.y + pl.vy * dt); pl.spin = Math.min(1, pl.spin + dt * 2.5);
      ch.gap = lerp(ch.gap, 1.1, Math.min(1, dt * 3)); ch.grab = Math.min(1, ch.grab + dt * 1.2);
      if (deadT > 1.9) finish();
    }
    // ---- pose and place everyone ----
    const running = st === 'play';
    if (running) { pl.ph += dt * (8 + (R ? R.speed : 15) * 0.32); }
    pl.air = lerp(pl.air, running && !pl.ground ? 1 : 0, Math.min(1, dt * 12));
    pl.tuck = lerp(pl.tuck, running && pl.roll > 0 ? 1 : 0, Math.min(1, dt * 18));
    const idle = st === 'menu' ? 1 : 0;
    M.pose(P, pl.ph, running ? 1 : st === 'dead' ? 0 : 0, pl.air, pl.tuck, idle, t);
    P.root.position.set(pl.x, pl.y, 0);
    P.spin.rotation.x = running && pl.roll > 0 ? -(1 - pl.roll / ROLL_T) * TAU : 0;
    P.root.rotation.y = st === 'menu' ? -0.4 + Math.sin(t * 0.6) * 0.12 : running ? (LANES[pl.lane] - pl.x) * -0.12 : 0;
    if (st === 'dead' || st === 'over') { { const f = st === 'over' ? 1 : pl.spin; P.spin.rotation.x = 1.45 * f; P.spin.position.y = 0.7 - 0.44 * f; } P.root.position.z = Math.min(0.9, (P.root.position.z || 0) + dt * 2); }
    else { P.root.position.z = 0; P.spin.position.y = 0.7; }
    if (R && R.grace > 0) P.root.visible = Math.floor(t * 14) % 2 === 0; else P.root.visible = true;
    // the waiter
    ch.x = lerp(ch.x, pl.x + (st === 'play' ? (pl.x > 0.5 ? -0.85 : 0.85) : 0.7), Math.min(1, dt * 4));
    const cRun = st === 'play' || (st === 'dead' && ch.grab < 1);
    if (cRun) ch.ph += dt * (8 + (R ? R.speed : 15) * 0.3);
    M.pose(C, ch.ph, cRun ? 1 : 0, 0, 0, cRun ? 0 : 1, t);
    if (st === 'menu') { C.root.position.set(-2.1, 0, 1.4); C.root.rotation.y = -0.75; C.shR.rotation.x = 2.6 + Math.sin(t * 6) * 0.25; C.elR.rotation.x = 0.5; }
    else { C.root.position.set(ch.x, 0, ch.gap + (st === 'over' ? 0 : 0)); C.root.rotation.y = 0; if (st === 'dead' || st === 'over') { C.shL.rotation.x = lerp(C.shL.rotation.x, 1.6, ch.grab); C.shR.rotation.x = lerp(C.shR.rotation.x, 1.6, ch.grab); C.elL.rotation.x = 0.3; C.elR.rotation.x = 0.3; } }
    C.root.visible = st === 'menu' || ch.gap < 13;
    if (st === 'play' && ch.alert > 0 && chance(dt * 1.2)) audio && audio.whistle();
    shadowBlob.position.set(pl.x, (st === 'play' ? groundAtSafe() : 0) + 0.02, 0); shadowBlob.scale.setScalar(clamp(1 - (pl.y - groundAtSafe()) * 0.15, 0.4, 1)); shadowBlob.visible = lowEnd;
    // the world
    const dist = R ? R.dist : t * 2;
    W.update(st === 'menu' ? 0 : dist, dt, camera, pl.x);
    // coins
    let n = 0;
    for (const c of coins) { if (!c.alive) continue; const z = dist - c.d; if (z < -200 || z > 6) continue; _e.set(0, t * 4 + c.d * 0.3, 0); _q.setFromEuler(_e); _v.set(c.x, c.y + Math.sin(t * 4 + c.d) * 0.05, z); _s.set(1, 1, 1); _m.compose(_v, _q, _s); coinMesh.setMatrixAt(n++, _m); if (n >= MAXC) break; }
    coinMesh.count = n; coinMesh.instanceMatrix.needsUpdate = true;
    // particles (they stay put in the world, so they drift back past the camera)
    const spdNow = st === 'play' ? R.speed * (R.pw.espresso > 0 ? 1.65 : 1) : 0;
    let pn = 0;
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += dt; if (p.t > p.life) { parts.splice(i, 1); continue; }
      p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += (p.vz + spdNow) * dt; if (p.y < 0.03) { p.y = 0.03; p.vy *= -0.3; p.vx *= 0.7; p.vz *= 0.7; }
      const k = (1 - p.t / p.life) * p.s; _e.set(p.r + p.t * 5, p.r, 0); _q.setFromEuler(_e); _v.set(p.x, p.y, p.z); _s.set(k, k, k); _m.compose(_v, _q, _s);
      pMesh.setMatrixAt(pn, _m); pMesh.setColorAt(pn, _col.set(p.c)); pn++;
    }
    pMesh.count = pn; pMesh.instanceMatrix.needsUpdate = true; if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true;
    // the camera: in front of Dueck on the menu, then behind him for the run
    if (st === 'menu') { const wide = camera.aspect > 1.2; camWant.set(1.5, 1.4, -3.9); lookWant.set(wide ? 0.95 : -0.1, wide ? 1.02 : 1.25, 0.4); }
    else {
      camK = Math.min(1, camK + dt * 1.6);
      const ey = st === 'play' ? pl.y : 0;
      camWant.set(pl.x * 0.78, 3.5 + ey * 0.62, 5.7); lookWant.set(pl.x * 0.86, 1.05 + ey * 0.7, -7);
      if (st === 'dead' || st === 'over') { const sd = pl.x < -0.5 ? 1 : -1; camWant.set(pl.x + sd * 3.1, 2.1, 3.6); lookWant.set(pl.x - sd * 0.3, 0.85, 0.7); }
    }
    const ck = st === 'menu' ? 1 : Math.min(1, dt * (camK < 1 ? 3.5 : 9));
    camPos.lerp(camWant, ck); camLook.lerp(lookWant, ck);
    camera.position.copy(camPos); camera.position.x += ui.shakeAmt() * (Math.random() - 0.5); camera.position.y += ui.shakeAmt() * (Math.random() - 0.5);
    camera.lookAt(camLook);
    const fov = 62 + (st === 'play' ? Math.min(22, (R.speed - 15) * 0.35 - Math.max(0, R.speed - 52) * 0.27) + (R.pw.espresso > 0 ? 8 : 0) : 0);
    if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = lerp(camera.fov, fov, Math.min(1, dt * 4)); camera.updateProjectionMatrix(); }
  }
  function groundAtSafe() { return R && st === 'play' ? groundAt() : (pl.deadG || 0); }

  // ---- the intro's camera crew: the real run, a robot at the controls, scripted cameras (called by js/22-intros.js) ----
  let filmOn = false, fThink = 0;
  function pilot(dt) {
    R.grace = 0.5; fThink -= dt;
    const near = l => obs.filter(o => o.lane === l && !o.ramp && o.d1 > R.dist + 0.3 && o.yt > pl.y + 0.25).sort((a, b) => a.d0 - b.d0)[0];
    const o = near(pl.lane), gap = o ? o.d0 - R.dist : 99, lead = R.speed * 0.36;
    if (!o || gap > 30) return;
    if (o.type === 'bus') { const ramp = obs.find(q => q.ramp && q.lane === pl.lane && q.d1 > R.dist && Math.abs(q.d1 - o.d0) < 2); if (ramp || fThink > 0 || gap > 22) return;
      const op = [pl.lane - 1, pl.lane + 1].filter(l => l >= 0 && l < 3).sort((a, b) => (near(b) ? near(b).d0 : 1e9) - (near(a) ? near(a).d0 : 1e9)); act(op[0] < pl.lane ? 'left' : 'right'); fThink = 0.25; }
    else if (gap < lead && gap > 0 && pl.ground) { act(o.type === 'arch' ? 'down' : 'up'); }
  }
  const film = {
    begin() { filmOn = true; resize(); ui.hideAll(); ui.hud(false); if (audio) audio.music(false); ui.root.style.pointerEvents = 'none'; },
    shot(i) { newRun([0.01, 420, 1850, 960][i]); st = 'play'; paused = false; t = 0; ui.msg(''); R.speed = [17, 26, 34, 24][i]; genD = R.dist + 40; pl.y = 0; ch.gap = i === 0 ? 2.1 : 9; ch.alert = i === 0 ? 9 : 0; for (let k = 0; k < 40; k++) { pilot(1 / 60); step(1 / 60); } },
    run(dt, i, q) {
      pilot(dt); step(dt); ui.msg(''); if (i === 0) { ch.gap = 2.1 - q * 0.5; ch.alert = 2; }
      P.root.visible = true; const k = q * q * (3 - 2 * q), x = pl.x, y = pl.y;
      const C_ = [[[x - 1.9 + k * 3.2, 0.75 + k * 0.5 + y, -4.4 + k * 0.7], [x * 0.9, 1.25 + y, 1.4], 48], [[x * 0.6 + 1.5 - k * 2.4, 2.5 + y * 0.8 + k * 0.7, 5.2], [x * 0.8, 1.1 + y * 0.8, -8], 74], [[x + 3.4 - k * 1.3, 0.9 + y, 1.9 - k * 3.2], [x, 1.15 + y, -0.9], 62], [[x * 0.5 + Math.sin(t * 0.5) * 1.2, 5.6 + k, 9.5], [x * 0.5, 1.7, -14], 60]][i];
      camera.position.set(...C_[0]); camera.lookAt(...C_[1]); if (camera.fov !== C_[2]) { camera.fov = C_[2]; camera.updateProjectionMatrix(); }
      renderer.render(scene, camera);
    },
    end() { filmOn = false; st = 'menu'; R = null; pl.lane = 1; pl.x = pl.y = 0; for (const o of obs) scene.remove(o.mesh); obs = []; coins = []; for (const p of powers) scene.remove(p.mesh); powers = []; parts.length = 0; W.reset(); ui.root.style.pointerEvents = ''; ui.hideAll(); ui.hud(false); if (audio) audio.music(false);
      ui.menu({ best: best(), runs: save.runs || 0, coins: save.coins || 0, far: save.far || 0 }); last = performance.now(); },
    canvas: renderer.domElement,
  };

  function resize() { const w = ui.root.clientWidth || innerWidth, h = ui.root.clientHeight || innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  let running = true;
  function frame(now) {
    if (!running) return; raf = requestAnimationFrame(frame);
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (filmOn) return;
    if (paused) dt = 0;
    if (dt > 0) step(dt);
    renderer.render(scene, camera);
  }
  // the menu
  W.reset();
  ui.menu({ best: best(), runs: save.runs || 0, coins: save.coins || 0, far: save.far || 0 });
  raf = requestAnimationFrame(frame);

  function teardown() {
    running = false; cancelAnimationFrame(raf);
    removeEventListener('keydown', onKey, true); removeEventListener('keyup', onKey, true); removeEventListener('resize', resize);
    removeEventListener('pointerup', pu); removeEventListener('pointercancel', pu); document.removeEventListener('visibilitychange', onVis);
    if (audio) audio.destroy();
    scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
    renderer.dispose(); ui.root.remove();
  }
  return { destroy: teardown, film, debug: { get st() { return st; }, get R() { return R; }, pl, ch, act, start, get obs() { return obs; }, get coins() { return coins; }, scene, camera, renderer, W, step, crash } };
}
