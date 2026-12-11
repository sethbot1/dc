// Dueck's private security: black suits, white shirts, sunglasses, earpieces and rifles. They stand post or walk a beat,
// notice you slowly if you're careful and fast if you're not, radio each other, chase you through the house along waypoints,
// and shoot in short bursts.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { clamp, rr, pick, angDiff, Kit } from './util.js';

const SKIN = ['#e9bf9f', '#c99372', '#8d5a3c', '#f1cfb5', '#a8724f', '#5e3a26'];
const HAIR = ['#1b1410', '#3a2618', '#6b4a2a', '#111', '#2a2a2a'];
const RUN = 3.9, WALK = 1.45;
const HIT = [[1.66, 0.15, 1], [1.3, 0.25, 0], [0.98, 0.24, 0], [0.62, 0.2, 0], [0.25, 0.18, 0]];   // [height, radius, isHead]

const geo = {
  torso: new RoundedBoxGeometry(0.46, 0.6, 0.27, 3, 0.07), hips: new RoundedBoxGeometry(0.4, 0.2, 0.25, 2, 0.06),
  limb: new THREE.CapsuleGeometry(0.075, 0.32, 4, 10), arm: new THREE.CapsuleGeometry(0.062, 0.24, 4, 8),
  head: new THREE.SphereGeometry(0.115, 20, 16), shoe: new RoundedBoxGeometry(0.12, 0.08, 0.27, 2, 0.03),
  hand: new THREE.SphereGeometry(0.045, 10, 8),
};
geo.limb.translate(0, -0.2, 0); geo.arm.translate(0, -0.16, 0);

function makeModel(R) {
  const skin = new THREE.MeshStandardMaterial({ color: pick(SKIN), roughness: 0.6 });
  const suit = new THREE.MeshStandardMaterial({ color: '#141519', roughness: 0.82, envMapIntensity: 0.5 });
  const shirt = new THREE.MeshStandardMaterial({ color: '#f2f2f0', roughness: 0.6 });
  const dark = new THREE.MeshStandardMaterial({ color: '#0b0b0c', roughness: 0.25, metalness: 0.4 });
  const hair = new THREE.MeshStandardMaterial({ color: pick(HAIR), roughness: 0.8 });
  const mats = [skin, suit, shirt];
  const M = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; return o; };
  const root = new THREE.Group(), hips = new THREE.Group(); hips.position.y = 0.93; root.add(hips);
  hips.add(M(geo.hips, suit, 0, 0, 0));
  const legs = [], shins = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.1, -0.02, 0); hips.add(leg); leg.add(M(geo.limb, suit));
    const shin = new THREE.Group(); shin.position.y = -0.45; leg.add(shin); shin.add(M(geo.limb, suit)); shin.add(M(geo.shoe, dark, 0, -0.44, 0.05));
    legs.push(leg); shins.push(shin);
  }
  const torso = new THREE.Group(); torso.position.y = 0.06; hips.add(torso);
  torso.add(M(geo.torso, suit, 0, 0.3, 0));
  { const k = new Kit(); k.box(0.12, 0.42, 0.02, '#f2f2f0', 0, 0.38, 0.13); k.box(0.045, 0.34, 0.022, '#141414', 0, 0.36, 0.143); k.box(0.03, 0.06, 0.02, '#888', 0.14, 0.5, 0.13); torso.add(k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }))); }
  const head = new THREE.Group(); head.position.y = 0.62; torso.add(head);
  head.add(M(new THREE.CylinderGeometry(0.05, 0.055, 0.1, 10), skin, 0, 0.02, 0));
  const hd = M(geo.head, skin, 0, 0.14, 0.01); hd.scale.set(1, 1.15, 1.05); head.add(hd);
  const hr = M(new THREE.SphereGeometry(0.12, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, 0, 0.17, -0.005); hr.scale.set(1.02, 0.9, 1.06); head.add(hr);
  { const k = new Kit(); k.box(0.2, 0.045, 0.02, '#050505', 0, 0.16, 0.115); k.box(0.012, 0.01, 0.13, '#050505', 0.1, 0.165, 0.05); k.box(0.012, 0.01, 0.13, '#050505', -0.1, 0.165, 0.05); k.sph(0.016, '#e8e8e8', -0.118, 0.12, 0.0); k.cyl(0.004, 0.004, 0.12, '#d8d8d8', -0.115, 0.06, -0.01);
    head.add(k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.6 }))); }
  const arms = [], fores = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(s * 0.27, 0.53, 0); torso.add(arm); arm.add(M(geo.arm, suit));
    const fore = new THREE.Group(); fore.position.y = -0.31; arm.add(fore); fore.add(M(geo.arm, suit)); fore.add(M(geo.hand, skin, 0, -0.33, 0));
    arms.push(arm); fores.push(fore);
  }
  // the rifle, held across the chest
  const gun = new THREE.Group(); gun.position.set(0.04, 0.36, 0.3); torso.add(gun);
  { const k = new Kit(); k.box(0.06, 0.1, 0.5, '#1c1d20', 0, 0, 0); k.box(0.05, 0.05, 0.3, '#2a2b2e', 0, 0.01, 0.38); k.cyl(0.013, 0.013, 0.2, '#111', 0, 0.01, 0.6, 8, Math.PI / 2); k.box(0.045, 0.16, 0.07, '#141414', 0, -0.12, 0.08, 0.25); k.box(0.05, 0.08, 0.22, '#1c1d20', 0, -0.02, -0.33); k.box(0.035, 0.04, 0.08, '#0c0c0c', 0, 0.075, 0.05);
    const gm = k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.5 })); gm.castShadow = true; gun.add(gm); }
  const muzzle = new THREE.Object3D(); muzzle.position.set(0, 0.01, 0.72); gun.add(muzzle);
  root.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return { root, hips, torso, head, legs, shins, arms, fores, gun, muzzle, mats };
}

export function createGuards(scene, W, phys, hooks, flashTex) {
  const list = [];
  const flashMat = new THREE.SpriteMaterial({ map: flashTex, color: '#ffd8a0', blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  let alarm = false;
  const nav = W.nav;

  function spawn(x, y, z, yaw, patrol, role, extra = {}) {
    const m = makeModel();
    const fl = new THREE.Sprite(flashMat); fl.scale.set(0.5, 0.5, 0.5); fl.visible = false; m.muzzle.add(fl);
    scene.add(m.root);
    const g = Object.assign({ m, fl, x, y, z, yaw, vy: 0, hp: 100, state: patrol ? 'patrol' : 'idle', patrol, pi: 0, wait: rr(0, 2), post: { x, y, z, yaw },
      path: null, pathFor: null, repath: 0, target: null, last: null, seen: false, seeT: 0, lostT: 0, detect: 0, fireT: 0, burst: 0, react: 0, strafe: 1, strafeT: 0,
      ph: Math.random() * 6, spd: 0, check: Math.random() * 0.1, deadT: 0, fall: 0, look: 0, lookT: 0, stuck: 0, sx: x, sz: z, aimPitch: 0, flashT: 0, shoutT: 0, hitT: 0, searchT: 0,
      hold: role === 'hold', stunT: 0, markT: 0, guardT: 0, droneT: 0, droneSee: 0 }, extra);
    list.push(g); place(g); return g;
  }
  function place(g) { g.m.root.position.set(g.x, g.y, g.z); g.m.root.rotation.y = g.yaw; }
  for (const [x, y, z, yaw, p, role] of W.guards) spawn(x, y, z, yaw, p, role);

  // ---------- waypoints ----------
  function nearestNode(x, y, z) {
    let best = null, bd = 1e9, fb = null, fd = 1e9;
    for (const n of nav) {
      if (Math.abs(n.y - y) > 1.4) continue;
      const d = Math.hypot(n.x - x, n.z - z);
      if (d < fd) { fd = d; fb = n; }
      if (d < bd && d < 16 && phys.walkable(x, z, n.x, n.z, y)) { bd = d; best = n; }
    }
    return best || fb;
  }
  function route(a, b) {           // Dijkstra over the little waypoint graph
    if (!a || !b) return null; if (a === b) return [b];
    const dist = new Map([[a.i, 0]]), prev = new Map(), open = [a];
    while (open.length) {
      open.sort((p, q) => dist.get(p.i) - dist.get(q.i)); const n = open.shift();
      if (n === b) break;
      for (const e of n.nb) {
        if (e.gate === 'slider' && !W.slider.broken) continue;
        const m = nav[e.j], d = dist.get(n.i) + Math.hypot(m.x - n.x, m.z - n.z) + Math.abs(m.y - n.y) * 2;
        if (d < (dist.has(m.i) ? dist.get(m.i) : 1e9)) { dist.set(m.i, d); prev.set(m.i, n); if (!open.includes(m)) open.push(m); }
      }
    }
    if (!prev.has(b.i)) return null;
    const p = [b]; let c = b; while (prev.has(c.i) && prev.get(c.i) !== a) { c = prev.get(c.i); p.unshift(c); }
    return p;
  }
  // steer toward a point, along waypoints when the way isn't straight. Returns distance left.
  function goTo(g, tx, ty, tz, speed, dt) {
    const d = Math.hypot(tx - g.x, tz - g.z), sameFloor = Math.abs(ty - g.y) < 1.2;
    let wx = tx, wz = tz;
    g.repath -= dt;
    const direct = sameFloor && d < 18 && (g.repath > 0 ? g.direct : (g.direct = phys.walkable(g.x, g.z, tx, tz, g.y)));
    if (g.repath <= 0) {
      g.repath = 0.6;
      if (!direct) { const a = nearestNode(g.x, g.y, g.z), b = nearestNode(tx, ty, tz); g.path = route(a, b); }
      else g.path = null;
    }
    if (!direct && g.path && g.path.length) {
      const n = g.path[0];
      if (Math.hypot(n.x - g.x, n.z - g.z) < 0.55 && Math.abs(n.y - g.y) < 1.2) { g.path.shift(); }
      if (g.path.length) { wx = g.path[0].x; wz = g.path[0].z;
        // a guard heading through the front door unlocks it
        if (!W.doorOpen && Math.hypot(W.frontDoor.x - g.x, W.frontDoor.z - 0.6 - g.z) < 1.8) { W.openDoor(); hooks.doorOpened && hooks.doorOpened(); } }
    }
    const dx = wx - g.x, dz = wz - g.z, dd = Math.hypot(dx, dz);
    if (dd > 0.05) {
      const want = Math.atan2(dx, dz); if (!g.seen) g.yaw += angDiff(g.yaw, want) * Math.min(1, dt * 8);
      const s = Math.min(speed, dd / dt); g.vx = dx / dd * s; g.vz = dz / dd * s;
    } else { g.vx = 0; g.vz = 0; }
    return d;
  }
  function body(g, dt) {
    const ox = g.x, oz = g.z;
    g.x += (g.vx || 0) * dt; g.z += (g.vz || 0) * dt;
    phys.collide(g, 0.3, 1.8);
    const gr = phys.groundAt(g.x, g.z, 0.2, g.y);
    if (g.y > gr + 0.02) { g.vy -= 20 * dt; g.y = Math.max(gr, g.y + g.vy * dt); } else { g.y = gr; g.vy = 0; }
    g.spd = Math.hypot(g.x - ox, g.z - oz) / Math.max(dt, 1e-4);
    // stuck? nudge sideways and look for a new way
    if ((g.vx || g.vz) && g.spd < 0.25) { g.stuck += dt; if (g.stuck > 0.8) { g.stuck = 0; g.repath = 0; g.direct = false; g.x += rr(-0.15, 0.15); g.z += rr(-0.15, 0.15); } } else g.stuck = 0;
  }

  // ---------- senses ----------
  function alertNear(x, y, z, r, tx, ty, tz, why) {
    for (const g of list) { if (g.state === 'dead' || g.state === 'combat') continue; const d = Math.hypot(g.x - x, (g.y - y) * 2.5, g.z - z); if (d < r) toAlert(g, tx, ty, tz, why); }
  }
  // inside defenders never leave the house: they dig in at their post, face the trouble and wait for you to come to them
  function toGuard(g, x, y, z, why) {
    if (g.state === 'dead' || g.state === 'combat') return;
    if (g.state !== 'guard') hooks.heard && hooks.heard(g, why);
    g.state = 'guard'; g.target = { x, y, z }; g.guardT = alarm ? 1e9 : 28; g.detect = Math.max(g.detect, 0.25);
  }
  function toAlert(g, x, y, z, why) {
    if (g.state === 'dead' || g.state === 'combat') return;
    if (g.hold) return toGuard(g, x, y, z, why);
    if (g.state !== 'alert') hooks.heard && hooks.heard(g, why);
    g.state = 'alert'; g.target = { x, y, z }; g.repath = 0; g.searchT = 0;
  }
  function toCombat(g, P) {
    if (g.state === 'dead') return;
    const was = g.state; g.state = 'combat'; g.react = was === 'alert' ? rr(0.2, 0.4) : rr(0.45, 0.8); g.last = { x: P.x, y: P.y, z: P.z }; g.lostT = 0; g.detect = 1; g.burst = 0; g.fireT = g.react;
    if (g.shoutT <= 0) { g.shoutT = 6; hooks.shout && hooks.shout(g); }
    alertNear(g.x, g.y, g.z, 11, P.x, P.y, P.z, 'shout');
    hooks.spotted && hooks.spotted(g, was);
  }

  // ---------- the brain ----------
  const tmp = new THREE.Vector3();
  function update(dt, P, t) {
    for (const g of list) {
      if (g.state === 'dead') { animDead(g, dt); continue; }
      g.shoutT -= dt; g.hitT -= dt; g.markT -= dt;
      if (g.stunT > 0) { g.stunT -= dt; g.seen = false; g.vx = 0; g.vz = 0; body(g, dt); anim(g, dt, P); if (g.stunT <= 0 && g.state !== 'combat') toAlert(g, P.x, P.y, P.z, 'flash'); continue; }
      const ex = g.x, ey = g.y + 1.62, ez = g.z, dx = P.x - g.x, dz = P.z - g.z, dist = Math.hypot(dx, dz, (P.y - g.y) * 1.5);
      // look (staggered, ten times a second)
      g.check -= dt;
      if (g.check <= 0) {
        g.check = 0.1;
        let see = false;
        if (P.alive && dist < 42) {
          const ang = Math.abs(angDiff(g.yaw, Math.atan2(dx, dz))), fov = g.state === 'combat' ? 1.9 : g.state === 'alert' || g.state === 'guard' ? 1.3 : 1.05;
          const sm = hooks.smoke || (() => false);
          if ((ang < fov || dist < 2.2) && phys.clear(ex, ey, ez, P.x, P.y + P.eye, P.z) && !sm(ex, ey, ez, P.x, P.y + P.eye, P.z)) see = true;
          if (!see && (ang < fov || dist < 2.2) && phys.clear(ex, ey, ez, P.x, P.y + 0.9, P.z) && !sm(ex, ey, ez, P.x, P.y + 0.9, P.z)) see = true;
        }
        // an enemy drone buzzing around gets shot at
        const dr = hooks.drone && hooks.drone();
        g.droneSee = 0;
        if (dr && !see && g.state !== 'combat') {
          const ddx = dr.x - g.x, ddz = dr.z - g.z, dd = Math.hypot(ddx, ddz, (dr.y - g.y) * 1.5);
          if (dd < 9 && (Math.abs(angDiff(g.yaw, Math.atan2(ddx, ddz))) < 1.2 || dd < 2) && phys.clear(ex, ey, ez, dr.x, dr.y, dr.z) && !(hooks.smoke && hooks.smoke(ex, ey, ez, dr.x, dr.y, dr.z))) g.droneSee = dd;
        }
        g.seen = see;
        if (see) {
          g.last = { x: P.x, y: P.y, z: P.z }; g.lostT = 0;
          if (g.state !== 'combat') {
            let rate = dist < 3.5 ? 6 : 10 / (dist + 1.5);
            if (P.crouch) rate *= 0.45; if (P.speed > 5) rate *= 1.6; if (g.state === 'alert' || g.state === 'guard') rate *= 3;
            if (P.inside === false) { if (dist > 12) rate *= 0.45; if (dist > 22) rate *= 0.4; }
            if (alarm) rate *= 4;
            g.detect += rate * 0.1;
            if (g.detect >= 1) toCombat(g, P);
            else if (g.detect > 0.35 && g.state !== 'alert' && g.state !== 'guard') { g.state = 'sus'; g.susT = 2.5; }
          }
        } else if (g.state !== 'combat') g.detect = Math.max(0, g.detect - 0.035);
      }
      g.vx = 0; g.vz = 0;
      if (g.droneSee && g.state !== 'combat') {
        const dr = hooks.drone();
        g.yaw += angDiff(g.yaw, Math.atan2(dr.x - g.x, dr.z - g.z)) * Math.min(1, dt * 6);
        g.droneT += dt;
        if (g.droneT > 0.7) { g.fireT -= dt; if (g.fireT <= 0) { g.fireT = rr(0.25, 0.5);
          g.fl.visible = true; g.fl.material.rotation = Math.random() * 6; g.flashT = 0.05; g.m.muzzle.getWorldPosition(tmp);
          hooks.shootDrone && hooks.shootDrone(g, Math.random() < 0.45, tmp.clone()); } }
        body(g, dt); anim(g, dt, P, true); if (g.flashT > 0) { g.flashT -= dt; if (g.flashT <= 0) g.fl.visible = false; }
        continue;
      }
      g.droneT = 0;
      if (g.state === 'guard') {
        const tg = g.target || g.post;
        if (Math.hypot(g.post.x - g.x, g.post.z - g.z) > 0.6) goTo(g, g.post.x, g.post.y, g.post.z, RUN * 0.7, dt);
        else { g.yaw += angDiff(g.yaw, Math.atan2(tg.x - g.x, tg.z - g.z) + Math.sin(t * 0.5 + g.ph) * 0.35) * Math.min(1, dt * 3); }
        g.guardT -= dt; if (g.guardT <= 0) g.state = 'idle';
      } else if (g.state === 'idle') {
        g.lookT -= dt; if (g.lookT <= 0) { g.lookT = rr(2.5, 6); g.look = rr(-0.9, 0.9); }
        const want = g.post.yaw + g.look; g.yaw += angDiff(g.yaw, want) * Math.min(1, dt * 1.5);
        if (Math.hypot(g.post.x - g.x, g.post.z - g.z) > 0.6) goTo(g, g.post.x, g.post.y, g.post.z, WALK, dt);
      } else if (g.state === 'patrol') {
        const n = nav[g.patrol[g.pi]];
        if (g.wait > 0) { g.wait -= dt; }
        else if (goTo(g, n.x, n.y, n.z, WALK, dt) < 0.6) { g.pi = (g.pi + 1) % g.patrol.length; g.wait = rr(1.5, 3.5); }
      } else if (g.state === 'sus') {
        g.yaw += angDiff(g.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 2.5);
        g.susT -= dt; if (g.susT <= 0 && g.detect < 0.3) g.state = g.patrol ? 'patrol' : 'idle';
        if (g.detect > 0.6 && g.last && !g.hold) goTo(g, g.last.x, g.last.y, g.last.z, WALK, dt);
      } else if (g.state === 'alert') {
        const tg = g.target || g.last || g.post;
        const left = goTo(g, tg.x, tg.y, tg.z, alarm ? RUN : RUN * 0.8, dt);
        if (left < 1.2) { g.searchT += dt; g.yaw += dt * 1.6 * Math.sin(t * 0.7 + g.ph); if (g.searchT > 3.5) { g.searchT = 0; const n = pick(nav.filter(n => Math.abs(n.y - g.y) < 1.4 && Math.hypot(n.x - g.x, n.z - g.z) < 12)) || g.post; g.target = { x: n.x, y: n.y, z: n.z }; } }
      } else if (g.state === 'combat') {
        if (g.seen) {
          g.yaw += angDiff(g.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 9);
          g.react -= dt;
          // keep a fighting distance, sidestep while shooting
          g.strafeT -= dt; if (g.strafeT <= 0) { g.strafeT = rr(0.8, 2.0); g.strafe = Math.random() < 0.5 ? -1 : 1; if (Math.random() < 0.25) g.strafe = 0; }
          let mx = 0, mz = 0; const ux = dx / (dist || 1), uz = dz / (dist || 1);
          if (dist > 15 && !g.hold) { mx += ux; mz += uz; } else if (dist < 3.5) { mx -= ux * 0.7; mz -= uz * 0.7; }
          mx += -uz * g.strafe * 0.8; mz += ux * g.strafe * 0.8;
          // a defender only sidesteps around their post
          if (g.hold) { const px = g.post.x - g.x, pz = g.post.z - g.z, pd = Math.hypot(px, pz); if (pd > 2.2) { mx = px / pd; mz = pz / pd; } }
          const ml = Math.hypot(mx, mz); if (ml > 0.01) { const sp = dist > 15 ? RUN : 1.7; g.vx = mx / ml * sp; g.vz = mz / ml * sp; }
          shoot(g, P, dt, dist);
        } else {
          g.lostT += dt;
          const lt = g.last || P;
          if (g.hold) {
            // defenders fall back to their post and hold the angle you were last seen at
            if (Math.hypot(g.post.x - g.x, g.post.z - g.z) > 0.6) goTo(g, g.post.x, g.post.y, g.post.z, RUN * 0.7, dt);
            else g.yaw += angDiff(g.yaw, Math.atan2(lt.x - g.x, lt.z - g.z)) * Math.min(1, dt * 4);
            if (g.lostT > 4) { g.state = 'guard'; g.target = { x: lt.x, y: lt.y, z: lt.z }; g.guardT = alarm ? 1e9 : 30; }
          } else if (goTo(g, lt.x, lt.y, lt.z, RUN, dt) < 1 && g.lostT > 5) { g.state = 'alert'; g.target = { x: lt.x, y: lt.y, z: lt.z }; g.searchT = 2; }
        }
      }
      body(g, dt);
      anim(g, dt, P);
      if (g.flashT > 0) { g.flashT -= dt; if (g.flashT <= 0) g.fl.visible = false; }
    }
  }
  function shoot(g, P, dt, dist) {
    if (g.react > 0 || !P.alive) return;
    g.fireT -= dt;
    if (g.fireT > 0) return;
    if (g.burst <= 0) { g.burst = 3 + (Math.random() * 3 | 0); }
    g.burst--; g.fireT = g.burst > 0 ? 0.11 : rr(0.55, 1.15);
    let p = 0.6 - dist * 0.017; if (P.speed > 4.5) p -= 0.16; else if (P.speed > 2) p -= 0.07; if (P.crouch) p -= 0.08; if (g.hitT > 0) p -= 0.2;
    p = clamp(p * hooks.accuracy(), 0.05, 0.6);
    g.fl.visible = true; g.fl.material.rotation = Math.random() * 6; g.flashT = 0.05;
    g.m.muzzle.getWorldPosition(tmp);
    hooks.shoot(g, Math.random() < p, tmp.clone(), dist);
  }
  function anim(g, dt, P, aimDrone) {
    const m = g.m, moving = g.spd > 0.2, run = g.spd > 2.5;
    g.ph += dt * (run ? 10 : 6.5) * (moving ? 1 : 0);
    const a = moving ? (run ? 0.75 : 0.45) : 0;
    m.legs[0].rotation.x = Math.sin(g.ph) * a; m.legs[1].rotation.x = -Math.sin(g.ph) * a;
    m.shins[0].rotation.x = Math.max(0, -Math.sin(g.ph - 0.6)) * a * 1.4; m.shins[1].rotation.x = Math.max(0, Math.sin(g.ph - 0.6)) * a * 1.4;
    m.hips.position.y = 0.93 + (moving ? Math.abs(Math.cos(g.ph)) * 0.04 - 0.02 : Math.sin(performance.now() / 900 + g.ph) * 0.005);
    const aim = g.state === 'combat' || g.state === 'alert' || g.state === 'guard' || aimDrone;
    // aim pitch toward the player when fighting
    const pitch = g.state === 'combat' && g.seen ? Math.atan2((P.y + 1.2) - (g.y + 1.4), Math.hypot(P.x - g.x, P.z - g.z)) : 0;
    g.aimPitch += (pitch - g.aimPitch) * Math.min(1, dt * 8);
    m.torso.rotation.x = -g.aimPitch * 0.8 + (run && !g.seen ? 0.12 : 0);
    m.torso.rotation.y = 0;
    const [L, Rr] = m.arms, [FL, FR] = m.fores;
    if (aim) { Rr.rotation.set(-1.15, 0, -0.25); FR.rotation.set(-0.9, 0, 0); L.rotation.set(-1.25, 0, 0.55); FL.rotation.set(-0.35, 0, 0); m.gun.position.set(0.06, 0.45, 0.32); m.gun.rotation.set(0, 0, 0); }
    else { Rr.rotation.set(-0.55, 0, -0.2); FR.rotation.set(-1.0, 0, 0); L.rotation.set(-0.75, 0, 0.6); FL.rotation.set(-0.9, 0, 0); m.gun.position.set(0.05, 0.3, 0.28); m.gun.rotation.set(0.55, -0.35, 0); }
    if (moving && !aim) { L.rotation.x += Math.sin(g.ph) * 0.15; Rr.rotation.x -= Math.sin(g.ph) * 0.15; }
    if (g.stunT > 0) { const w = Math.sin(performance.now() / 120 + g.ph) * 0.12; L.rotation.set(-2.4 + w, 0, 0.5); FL.rotation.set(-1.6, 0, 0); Rr.rotation.set(-2.3 - w, 0, -0.5); FR.rotation.set(-1.7, 0, 0); m.torso.rotation.x = 0.35; m.gun.position.set(0.15, 0.1, 0.3); m.gun.rotation.set(1.2, 0, 0.4); }
    m.head.rotation.y = g.state === 'idle' ? Math.sin(performance.now() / 1700 + g.ph) * 0.35 : 0;
    place(g);
  }
  function animDead(g, dt) {
    if (g.fall < 1) {
      g.fall = Math.min(1, g.fall + dt * 2.4);
      const e = 1 - Math.pow(1 - g.fall, 3);
      g.m.root.rotation.set(-e * Math.PI / 2 * g.fallDir, g.yaw, 0, 'YXZ');
      g.m.root.position.set(g.x, g.y + e * 0.14, g.z);
      g.m.legs[0].rotation.x = e * 0.3; g.m.arms[0].rotation.set(-e * 2.6, 0, 0.6); g.m.arms[1].rotation.set(-e * 2.4, 0, -0.5);
      g.m.gun.position.set(0.3 * e, 0.3, 0.5 * e);
    }
  }
  // ---------- getting hurt ----------
  function damage(g, amount, head, P, how) {
    if (g.state === 'dead') return false;
    g.hp -= amount; g.hitT = 0.4;
    for (const m of g.m.mats) { m.emissive.set('#ff2020'); m.emissiveIntensity = 0.7; }
    setTimeout(() => { for (const m of g.m.mats) m.emissiveIntensity = 0; }, 70);
    if (g.hp <= 0) {
      g.state = 'dead'; g.fall = 0; g.fl.visible = false;
      g.fallDir = Math.cos(angDiff(g.yaw, Math.atan2(P.x - g.x, P.z - g.z))) > 0 ? 1 : -1;     // fall away from you
      hooks.died(g, head, how);
      return true;
    }
    if (g.state !== 'combat' && g.stunT <= 0) { toCombat(g, P); g.react = rr(0.25, 0.5); }
    return false;
  }
  // nearest guard a ray hits: {g, t, head}
  function rayHit(ox, oy, oz, dx, dy, dz, maxT) {
    let best = null, bt = maxT;
    for (const g of list) {
      if (g.state === 'dead') continue;
      const qx = g.x - ox, qz = g.z - oz; if (qx * qx + qz * qz > (bt + 1) * (bt + 1)) continue;
      for (const [h, r, isHead] of HIT) {
        const cx = g.x + Math.sin(g.yaw) * (isHead ? 0.02 : 0), cy = g.y + h, cz = g.z + Math.cos(g.yaw) * (isHead ? 0.02 : 0);
        const lx = cx - ox, ly = cy - oy, lz = cz - oz, tc = lx * dx + ly * dy + lz * dz; if (tc < 0) continue;
        const d2 = lx * lx + ly * ly + lz * lz - tc * tc; if (d2 > r * r) continue;
        const t = tc - Math.sqrt(r * r - d2); if (t < bt) { bt = t; best = { g, t, head: !!isHead }; }
      }
    }
    return best;
  }
  return {
    list, spawn, update, damage, rayHit, toCombat, toAlert,
    noise(x, y, z, r, why) { alertNear(x, y, z, r, x, y, z, why); },
    setAlarm(on, P) { alarm = on; if (on) for (const g of list) { if (g.state !== 'dead' && g.state !== 'combat') toAlert(g, P.x, P.y, P.z, 'alarm'); } },
    radio(P) { for (const g of list) if (g.state === 'alert') g.target = { x: P.x, y: P.y, z: P.z }; else if (g.state === 'guard') g.target = { x: P.x, y: P.y, z: P.z }; else if (g.state === 'combat' && !g.seen && !g.hold) g.last = { x: P.x, y: P.y, z: P.z }; },
    // flashbang: stun everyone who has a clear look at the bang
    flash(x, y, z, r) { const hit = []; for (const g of list) { if (g.state === 'dead') continue; const d = Math.hypot(g.x - x, g.y + 1.5 - y, g.z - z); if (d > r || !phys.clear(g.x, g.y + 1.6, g.z, x, y, z)) continue;
      const facing = Math.cos(angDiff(g.yaw, Math.atan2(x - g.x, z - g.z))); const s = (d < 2.5 ? 5.5 : 4.5 * (1 - d / r) + 1.5) * (facing > 0 ? 1 : 0.6); g.stunT = Math.max(g.stunT, s); g.seen = false; g.burst = 0; g.fl.visible = false; hit.push(g); } return hit; },
    alive() { return list.filter(g => g.state !== 'dead').length; },
  };
}
