// You: a small person in the crowd. WASD / arrows to move, Shift to run, Space to jump, 1-0 for dance moves,
// drag the mouse (or the right half of the screen on a phone) to look around.
import * as THREE from '../vendor/three/three.module.js';
import { createHuman, applyPose, neutralPose } from './rig.js';
import { EMOTE_ORDER, movePose, blendPoses } from './dance.js';
import { ARENA_R } from './environment.js';
import { BEAT, locate } from './show.js';

export class Player {
  constructor(scene, faceImage, dom) {
    this.rig = createHuman({ height: 1.78, faceImage, hoodie: 0x2f8f6b, pants: 0x20242c, accent: 0xffd23f, detail: 1 });
    scene.add(this.rig.root);
    this.pos = new THREE.Vector3(0, 0, 430); this.vy = 0; this.y = 0;
    this.yaw = Math.PI; this.camYaw = 0; this.camPitch = 0.22; this.dist = 7.5;
    this.fp = true; this.fpPitch = 0.12; this.lift = 0; this.floatY = 0;
    this.face = Math.PI; this.keys = new Set(); this.emote = null; this.emoteT = 0; this.walkPh = 0; this.speed = 0;
    this.pose = neutralPose(); this.tmpA = neutralPose(); this.tmpB = neutralPose();
    this.joy = { x: 0, y: 0, id: -1, ox: 0, oy: 0 }; this.look = { id: -1, x: 0, y: 0 };
    this.dom = dom; this.bind();
  }
  bind() {
    const d = this.dom;
    this.onKeyDown = e => {
      if (e.target && /input|textarea/i.test(e.target.tagName)) return;
      const k = e.key.toLowerCase(); this.keys.add(k);
      const i = '1234567890'.indexOf(e.key);
      if (i >= 0) { this.emote = this.emote === EMOTE_ORDER[i] ? null : EMOTE_ORDER[i]; this.emoteT = this.time || 0; }
      if (k === 'v') { this.fp = !this.fp; this.rig.root.visible = !this.fp; }
      if (k === ' ') e.preventDefault();
    };
    this.onKeyUp = e => this.keys.delete(e.key.toLowerCase());
    this.drag = null;
    this.onDown = e => { if (e.pointerType === 'mouse' && e.target === d) { if (this.fp && !document.pointerLockElement) { try { d.requestPointerLock(); } catch (er) { /* */ } } this.drag = { x: e.clientX, y: e.clientY }; d.setPointerCapture(e.pointerId); } };
    this.onMove = e => {
      if (document.pointerLockElement === d) { this.turn(e.movementX * 0.0024, e.movementY * 0.0024); return; }
      if (this.drag) { this.turn((e.clientX - this.drag.x) * 0.006, (e.clientY - this.drag.y) * 0.004); this.drag = { x: e.clientX, y: e.clientY }; }
    };
    this.onUp = () => { this.drag = null; };
    this.onWheel = e => { this.dist = Math.min(40, Math.max(3, this.dist * (1 + Math.sign(e.deltaY) * 0.08))); e.preventDefault(); };
    this.onTS = e => {
      for (const t of e.changedTouches) {
        if (t.clientX < innerWidth / 2 && this.joy.id < 0) Object.assign(this.joy, { id: t.identifier, ox: t.clientX, oy: t.clientY, x: 0, y: 0 });
        else if (this.look.id < 0) Object.assign(this.look, { id: t.identifier, x: t.clientX, y: t.clientY });
      }
    };
    this.onTM = e => {
      for (const t of e.changedTouches) {
        if (t.identifier === this.joy.id) { this.joy.x = Math.max(-1, Math.min(1, (t.clientX - this.joy.ox) / 50)); this.joy.y = Math.max(-1, Math.min(1, (t.clientY - this.joy.oy) / 50)); }
        else if (t.identifier === this.look.id) { this.turn((t.clientX - this.look.x) * 0.008, (t.clientY - this.look.y) * 0.005); this.look.x = t.clientX; this.look.y = t.clientY; }
      }
      e.preventDefault();
    };
    this.onTE = e => { for (const t of e.changedTouches) { if (t.identifier === this.joy.id) { this.joy.id = -1; this.joy.x = this.joy.y = 0; } if (t.identifier === this.look.id) this.look.id = -1; } };
    addEventListener('keydown', this.onKeyDown, true); addEventListener('keyup', this.onKeyUp, true);
    d.addEventListener('pointerdown', this.onDown); addEventListener('pointermove', this.onMove); addEventListener('pointerup', this.onUp);
    d.addEventListener('wheel', this.onWheel, { passive: false });
    d.addEventListener('touchstart', this.onTS, { passive: false }); d.addEventListener('touchmove', this.onTM, { passive: false }); d.addEventListener('touchend', this.onTE); d.addEventListener('touchcancel', this.onTE);
  }
  dispose() {
    removeEventListener('keydown', this.onKeyDown, true); removeEventListener('keyup', this.onKeyUp, true); removeEventListener('pointermove', this.onMove); removeEventListener('pointerup', this.onUp);
    for (const [n, f] of [['pointerdown', this.onDown], ['wheel', this.onWheel], ['touchstart', this.onTS], ['touchmove', this.onTM], ['touchend', this.onTE], ['touchcancel', this.onTE]]) this.dom.removeEventListener(n, f);
  }
  turn(dx, dy) {                                  // dx right, dy down
    this.camYaw -= dx;
    if (this.fp) this.fpPitch = Math.min(1.45, Math.max(-1.45, this.fpPitch - dy * (innerHeight > 0 ? 1 : 1)));
    else this.camPitch = Math.min(1.2, Math.max(-0.1, this.camPitch + dy * 0.7));
  }
  jumpKey() { return this.keys.has(' '); }

  update(dt, t, power, getHeight, lift = 0) {
    this.time = t;
    this.lift += (lift - this.lift) * Math.min(1, dt * 0.8); this.floatY = this.lift * (55 + 6 * Math.sin(t * 0.7));
    this.rig.root.visible = !this.fp;
    const k = this.keys;
    if (k.has('arrowleft')) this.camYaw += dt * 1.8; if (k.has('arrowright')) this.camYaw -= dt * 1.8;
    let fx = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0) - this.joy.y;
    let sx = (k.has('d') ? 1 : 0) - (k.has('a') ? 1 : 0) + this.joy.x;
    const len = Math.hypot(fx, sx), moving = len > 0.08;
    const run = k.has('shift') || Math.hypot(this.joy.x, this.joy.y) > 0.9;
    const target = moving ? (run ? 9 : 4.2) : 0;
    this.speed += (target - this.speed) * Math.min(1, dt * 10);
    if (moving) {
      const dirx = (-Math.sin(this.camYaw) * fx + Math.cos(this.camYaw) * sx) / len, dirz = (-Math.cos(this.camYaw) * fx - Math.sin(this.camYaw) * sx) / len;
      this.pos.x += dirx * this.speed * dt; this.pos.z += dirz * this.speed * dt;
      this.face = Math.atan2(dirx, dirz); this.emote = null;
    }
    const r = Math.hypot(this.pos.x, this.pos.z);
    if (r > ARENA_R - 40) { this.pos.x *= (ARENA_R - 40) / r; this.pos.z *= (ARENA_R - 40) / r; }
    const sr = Math.hypot(this.pos.x, this.pos.z);
    if (sr < 112) { this.pos.x *= 112 / Math.max(sr, 0.01); this.pos.z *= 112 / Math.max(sr, 0.01); }     // the stage is for the giant
    const ground = getHeight(this.pos.x, this.pos.z);
    if (this.y <= ground + 0.01 && this.jumpKey()) { this.vy = 6.2; this.emote = null; }
    this.vy -= 18 * dt; this.y += this.vy * dt;
    if (this.y < ground) { this.y = ground; this.vy = 0; }
    const air = this.y - ground > 0.05;

    // pose
    const P = this.pose;
    let yawDiff = ((this.face - this.yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    this.yaw += yawDiff * Math.min(1, dt * 12);
    if (this.emote && !moving) {
      movePose(this.emote, t, this.tmpA, this.emoteT);
      blendPoses(P, P, this.tmpA, Math.min(1, dt * 9));
    } else {
      const w = this.tmpA; Object.assign(w, neutralPose());
      if (air) { w.lHF = 0.6; w.rHF = 0.1; w.lK = 0.9; w.rK = 0.5; w.lF = 0.4; w.rF = 0.4; w.lA = 0.6; w.rA = 0.6; w.lE = 0.6; w.rE = 0.6; }
      else if (moving) {
        this.walkPh += dt * (this.speed * 1.45);
        const s = Math.sin(this.walkPh), c = Math.cos(this.walkPh), a = this.speed > 6 ? 1.1 : 0.62;
        w.lHF = a * s; w.rHF = -a * s; w.lK = a * 1.1 * Math.max(0, -c) + 0.1; w.rK = a * 1.1 * Math.max(0, c) + 0.1;
        w.lF = -a * 0.8 * s; w.rF = a * 0.8 * s; w.lE = 0.4 + 0.5 * (this.speed > 6); w.rE = w.lE; w.lA = w.rA = 0.1;
        w.sRx = this.speed > 6 ? 0.25 : 0.06; w.sRy = 0.18 * s; w.hY = 0;
      } else {
        const Lb = locate(t), b = (Lb.beats * Lb.mult) % 1, v = power > 0.5 ? 1 : 0.35, d = 0.5 - 0.5 * Math.cos(b * Math.PI * 2);
        w.lK = w.rK = 0.1 + 0.28 * d * v; w.lHF = w.rHF = 0.05 + 0.1 * d * v; w.lHA = w.rHA = 0.08;
        w.lF = 0.1 + 0.5 * v; w.rF = 0.1 + 0.5 * v; w.lA = w.rA = 0.2; w.lE = w.rE = 0.4 + 1.0 * v; w.sRx = 0.06 * d * v; w.nRx = -0.15 * v;
      }
      blendPoses(P, P, w, Math.min(1, dt * 12));
    }
    this.rig.root.position.x = this.pos.x; this.rig.root.position.z = this.pos.z;
    applyPose(this.rig, Object.assign(this.tmpB, P, { yaw: this.yaw + P.yaw }), this.y + this.floatY);
  }
  eye(out) { return out.set(this.pos.x, this.y + this.floatY + 1.62, this.pos.z); }
  cameraTarget(out) {
    const cx = this.pos.x + Math.sin(this.camYaw) * Math.cos(this.camPitch) * this.dist;
    const cz = this.pos.z + Math.cos(this.camYaw) * Math.cos(this.camPitch) * this.dist;
    out.set(cx, this.y + 1.6 + Math.sin(this.camPitch) * this.dist, cz);
    return out;
  }
}

// small dancers standing around you
export class Dancers {
  constructor(scene, faceImage, center, n = 9) {
    this.list = [];
    const hoods = [0xd8433a, 0x3a6fd8, 0xf0b429, 0x8a49c9, 0x1fa6a0, 0xe8e8ee, 0xdc6aa6, 0x4c4c58, 0x7aa63a];
    for (let i = 0; i < n; i++) {
      const rig = createHuman({ height: 1.65 + Math.random() * 0.25, faceImage: null, hoodie: hoods[i % hoods.length], pants: [0x23262e, 0x2f4a78, 0x6b5a45, 0x1a1a1e, 0x4a4f5a][i % 5], shoes: [0xf2f2f2, 0x222222, 0xd8433a, 0xe8d8a0][i % 4], detail: 0.4, variant: i + 1 });
      const a = (i / n) * Math.PI * 2 + 0.4, r = 5 + (i % 3) * 2.6;
      rig.root.position.set(center.x + Math.sin(a) * r, 0, center.z + Math.cos(a) * r);
      scene.add(rig.root);
      this.list.push({ rig, base: rig.root.position.clone(), a, i, A: neutralPose(), B: neutralPose(), P: neutralPose() });
    }
  }
  update(t, getHeight) {
    const slotLen = BEAT * 8;
    for (const d of this.list) {
      const slot = Math.floor(t / slotLen) + d.i * 3, st = (Math.floor(t / slotLen)) * slotLen, f = Math.min(1, (t - st) / BEAT);
      movePose(EMOTE_ORDER[((slot % 10) + 10) % 10], t, d.A, 0);
      movePose(EMOTE_ORDER[(((slot - 1) % 10) + 10) % 10], t, d.B, 0);
      blendPoses(d.P, d.B, d.A, f);
      d.P.yaw += Math.atan2(-d.base.x, -d.base.z);       // face the stage
      applyPose(d.rig, d.P, getHeight(d.base.x, d.base.z));
    }
  }
}
