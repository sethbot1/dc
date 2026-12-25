// Owns the renderer: the mirror pass, the shadow passes, the main pass and the finish, plus moods and quality.
import { THREE, clamp, lerp, damp, col } from '../util.js';
import { light, ink } from '../shaders/toon.js';
import { Post } from '../shaders/post.js';
import { Court } from './court.js';
import { Crowd } from './crowd.js';
export class Stage {
  constructor(host, canvas) {
    this.host = host; this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.r.autoClear = true; this.r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(46, 1.6, 0.1, 400); this.vcam = new THREE.PerspectiveCamera(); this.post = new Post(this.r); this.actors = new THREE.Group(); this.scene.add(this.actors); this.t = 0; this.power = 1; this.powerGoal = 1; this.q = {};
    this.shScene = new THREE.Scene(); this.shMat = new Map(); this.sh = [0, 1].map(() => new THREE.WebGLRenderTarget(1024, 1024, { depthBuffer: false, type: THREE.UnsignedByteType })); this.shCam = [[-9.8, 11, -4.4], [9.8, 11, 13.5]].map(p => { const c = new THREE.PerspectiveCamera(70, 1, 1, 60); c.position.set(...p); c.up.set(0, 1, 0); c.lookAt(0, 0, 4.6); c.updateMatrixWorld(); return c; });
    this.refl = null; this.shake = 0; this.cx = 0; this.cy = 0;
  }
  setMood(m, words) {
    this.court?.dispose(); this.crowd?.dispose(); this.mood = m; this.court = new Court(m, words); this.scene.add(this.court.root); this.crowd = new Crowd(this.q.crowd ?? 1, m); this.scene.add(this.crowd.root);
    light.uKeyC.value.set(m.key_); light.uShade.value.set(m.shade); light.uRimC.value.set(m.rimL); light.uRim2.value.set(m.rim2); light.uFog.value.set(m.fog); light.uFogR.value.set(m.fogR[0], m.fogR[1]); ink.uInkC.value.set(m.ink || '#0c0714'); light.uAmb.value = m.amb || 1;
    this.lamps = this.court.lampAt.map(p => [p, m.lamp, m.pool]); const LP = light.uLP.value, LC = light.uLC.value; this.court.lampAt.forEach(([x, y, z], i) => { LP[i].set(x * 0.45, 7.4, lerp(z, 5, 0.4), 15.5); LC[i].set(m.lamp).multiplyScalar(m.pool); }); LP[4].set(-13, 6.4, 1.5, 11); LC[4].set(m.neon[1]).multiplyScalar(1.3); LP[5].set(13, 6.2, 3.5, 11); LC[5].set(m.neon[3]).multiplyScalar(1.3);
    const u = this.court.floor.material.uniforms; u.uRain.value = m.rain ? 1 : 0; u.sh1.value = this.sh[0].texture; u.sh2.value = this.sh[1].texture; u.uS1.value.multiplyMatrices(this.shCam[0].projectionMatrix, this.shCam[0].matrixWorldInverse); u.uS2.value.multiplyMatrices(this.shCam[1].projectionMatrix, this.shCam[1].matrixWorldInverse); this.applyQ(); this.scene.updateMatrixWorld(true);
  }
  quality(q) { Object.assign(this.q, q); this.applyQ(); this.resize(true); }
  applyQ() { const q = this.q; this.post.bloom = q.bloom !== 0; this.post.fin.uniforms.uB.value = (q.bloom ?? 1) * 0.62; ink.uInk.value = (q.ink ?? 1) * 2.5 * (this.H || 900) / 900; if (this.crowd) this.crowd.count(q.crowd ?? 1); if (this.court) { const u = this.court.floor.material.uniforms; u.uWet.value = (this.mood.wet ?? 1); u.uHas.value = q.wet === 0 ? 0 : 1; } }
  resize(force) {
    const w = this.host.clientWidth || innerWidth, h = this.host.clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, this.q.dpr || 2); const W = Math.max(2, Math.round(w * d)), H = Math.max(2, Math.round(h * d)); if (!force && W === this.W && H === this.H) return; this.W = W; this.H = H; this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.cam.aspect = W / H; this.cam.updateProjectionMatrix(); this.post.size(W, H, this.q.msaa ?? 4); this.refl?.dispose(); const k = this.q.wet === 1 ? 0.5 : 0.75; this.refl = new THREE.WebGLRenderTarget(Math.round(W * k), Math.round(H * k), { type: THREE.HalfFloatType, samples: 0, generateMipmaps: false }); ink.uRes.value.set(W, H); this.applyQ();
  }
  mirror() {
    const c = this.cam, v = this.vcam, u = this.court.floor.material.uniforms; const p = new THREE.Vector3().setFromMatrixPosition(c.matrixWorld), d = new THREE.Vector3(0, 0, -1).applyQuaternion(c.getWorldQuaternion(new THREE.Quaternion())), up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion);
    v.position.set(p.x, -p.y, p.z); v.up.set(up.x, -up.y, up.z).negate(); v.up.set(-up.x, up.y, -up.z); v.up.set(up.x, -up.y, up.z); v.lookAt(p.x + d.x, -(p.y + d.y), p.z + d.z); v.near = c.near; v.far = c.far; v.projectionMatrix.copy(c.projectionMatrix); v.updateMatrixWorld(); v.matrixWorldInverse.copy(v.matrixWorld).invert();
    u.uTM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    this.court.floor.visible = false; const f = this.fxRoot; if (f) f.visible = false; this.r.setRenderTarget(this.refl); this.r.render(this.scene, v); this.court.floor.visible = true; if (f) f.visible = true; u.refl.value = this.refl.texture;
  }
  shadows() { // flat silhouettes of the players and the ball, seen from two of the floodlights
    const hid = []; for (const o of [this.court.root, this.crowd.root, this.fxRoot]) if (o) { hid.push([o, o.visible]); o.visible = false; } const swaps = [];
    this.actors.traverse(o => { if (o.isMesh) { if (!o.userData.sh) { swaps.push([o, o.visible]); o.visible = false; } else { swaps.push([o, true, o.material]); o.material = o.userData.sh; } } }); this.r.setClearColor(0, 1); for (let i = 0; i < 2; i++) { this.r.setRenderTarget(this.sh[i]); this.r.render(this.scene, this.shCam[i]); }
    for (const [o, v, m] of swaps) { o.visible = v; if (m) o.material = m; } for (const [o, v] of hid) o.visible = v;
  }
  render(dt) {
    this.t += dt; light.uT.value = this.t; this.power = damp(this.power, this.powerGoal, 3.2, dt); light.uPower.value = this.power * (this.powerGoal && this.power < 0.93 ? (Math.random() < 0.12 ? 0.55 : 1) : 1);
    this.resize(); this.cam.updateMatrixWorld(); if (this.shake > 0.001) { const s = this.shake * 0.05; this.cam.position.x += (Math.random() - 0.5) * s; this.cam.position.y += (Math.random() - 0.5) * s; this.cam.updateMatrixWorld(); this.shake = damp(this.shake, 0, 7, dt); }
    this.r.info.reset(); this.shadows(); this.r.setClearColor(light.uFog.value, 1); if (this.q.wet !== 0 && (this.mood.wet ?? 1) > 0) this.mirror(); this.r.setRenderTarget(this.post.main); this.r.render(this.scene, this.cam); this.post.finish(this.t);
  }
  dispose() { this.court?.dispose(); this.crowd?.dispose(); this.post.dispose(); this.refl?.dispose(); this.sh.forEach(s => s.dispose()); this.r.dispose(); this.r.forceContextLoss?.(); }
}
