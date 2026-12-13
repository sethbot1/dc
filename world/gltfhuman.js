// The real human: a rigged Blender (MPFB) body with Dueck's face, hoodie, jeans, sneakers and hair (assets/dueck-human.glb).
// It is driven by the same pose numbers as the procedural rig (rig.js), so every dance move works on it unchanged.
import * as THREE from '../vendor/three/three.module.js';
import { GLTFLoader } from '../vendor/three/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from '../vendor/three/jsm/utils/SkeletonUtils.js';

const MODEL_H = 1.903, PROC_H = 1.83;            // height of the GLB body, height the procedural pose numbers assume
let template = null;
export const hasTemplate = () => !!template;

export async function loadHumanTemplate(url) {
  const gltf = await new GLTFLoader().loadAsync(url);
  gltf.scene.updateMatrixWorld(true);
  addMouthOpen(gltf.scene);
  template = gltf.scene;
  return template;
}

// The model has no jaw bone or open-mouth shape, so build one: a "MouthOpen" morph that swings the chin, lower lip,
// lower teeth and the floor of the mouth down around a jaw hinge in front of the ears, like a real jaw.
// Mesh space is metres, +y up, +z forward (face at z~0.18, lips at y~1.71).
function addMouthOpen(scene) {
  const LIP_Y = 1.7115, HINGE = new THREE.Vector3(0, 1.745, 0.075), ANGLE = 0.32;
  const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const c = Math.cos(ANGLE), sn = Math.sin(ANGLE);
  scene.traverse(o => {
    if (!o.isMesh || !o.geometry || !o.morphTargetDictionary || o.morphTargetDictionary.MouthOpen !== undefined) return;
    const mn = o.material && o.material.name; if (!['Head', 'Skin', 'MouthIn', 'Teeth'].includes(mn)) return;
    const g = o.geometry, pos = g.attributes.position, n = pos.count, d = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      let w;
      if (mn === 'Teeth') w = y < LIP_Y ? 1 : 0;
      else if (mn === 'MouthIn') w = sstep(LIP_Y + 0.004, LIP_Y - 0.012, y);
      else w = sstep(LIP_Y + 0.0015, LIP_Y - 0.009, y) * sstep(0.02, 0.1, z) * (1 - sstep(0.042, 0.078, Math.abs(x))) * sstep(1.6, 1.665, y) * (y > 1.56 ? 1 : 0);
      if (w <= 0) continue;
      const py = y - HINGE.y, pz = z - HINGE.z;              // rotate about the x axis through the hinge, chin goes down
      const ny = py * c - pz * sn, nz = py * sn + pz * c;
      d[i * 3 + 1] = (ny - py) * w; d[i * 3 + 2] = (nz - pz) * w;
    }
    g.morphAttributes.position = g.morphAttributes.position || [];
    g.morphAttributes.position.push(new THREE.Float32BufferAttribute(d, 3));
    if (g.morphAttributes.normal) g.morphAttributes.normal.push(new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    const oldDict = { ...o.morphTargetDictionary }, oldInf = o.morphTargetInfluences.slice();
    o.updateMorphTargets();                                  // resizes the influences; keep the names glTF gave the old targets
    o.morphTargetDictionary = { ...oldDict, MouthOpen: g.morphAttributes.position.length - 1 };
    oldInf.forEach((v, k) => { o.morphTargetInfluences[k] = v; });
  });
}

const E = (x, y, z, o = 'XYZ') => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, o));
const name = n => 'mixamorig' + n;

// Everyone who isn't Dueck gets the same head texture tinted to their own skin tone, with their own hair, eyes and build.
const SKINS = [0xf1c9a8, 0xe0ac86, 0xc68863, 0xa8704b, 0x7d4b30, 0x56331f], HAIRS = [0x1a1210, 0x2b1a10, 0x5a3b22, 0x8a5a2b, 0xc9a45a, 0x9b3a1c, 0x3a3a3e, 0xb8b8b8], EYES = [0x4a3020, 0x2c4f8a, 0x4f6f4a, 0x6b5a45, 0x23262c];
const rngOf = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

export function createGltfHuman({ height = 1.78, hoodie, pants, shoes, variant } = {}) {
  const model = cloneSkinned(template);
  const root = new THREE.Group(), scaleG = new THREE.Group(); root.add(scaleG); scaleG.add(model);
  scaleG.scale.setScalar(height / MODEL_H);
  const bones = {}, mats = new Map(); let rig_variant = null;
  model.traverse(o => {
    if (o.isBone) bones[o.name.replace(':', '')] = o;
    if (o.isMesh) {
      o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true;
      const m = o.material.clone(); o.material = m;
      mats.set(m.name, m);                 // by material name: multi-material meshes come in as base002_1 etc.
      if (m.isMeshStandardMaterial) { m.envMapIntensity = 0.9; }
    }
  });
  if (variant != null) {                                              // a different person: own skin tone, face, hair, build
    const rn = rngOf(variant * 7919 + 13), pick = a => a[Math.floor(rn() * a.length)];
    const skinHex = pick(SKINS), hairHex = pick(HAIRS), eyeHex = pick(EYES);
    const head = mats.get('Head'), body = mats.get('Skin');
    if (head) { const t = new THREE.Color(skinHex), b = new THREE.Color(0xe0aa90); head.color.setRGB(Math.min(t.r / b.r, 1.2), Math.min(t.g / b.g, 1.2), Math.min(t.b / b.b, 1.2)); }
    const lin = new THREE.Color(skinHex); if (body) body.color.copy(lin);
    const hm = mats.get('Hair'); if (hm) hm.color.set(hairHex);
    rig_variant = { w: 0.94 + rn() * 0.14, hairHex };
  }
  const tint = (n, c) => { const m = mats.get(n); if (m && c !== undefined) m.color.set(c); };
  tint('Hoodie', hoodie); tint('Jeans', pants); tint('Sneakers', shoes);
  const hair = variant == null && mats.get('Hair'); if (hair) { hair.color.set(0x6e4a2c); hair.roughness = 0.6; hair.metalness = 0; }
  // stage lights and bloom wash pale skin out to white, so pull the skin tones down a bit and keep them slightly rough
  for (const m of mats.values()) if (m.name === 'Head' || m.name === 'Skin') { m.color.multiplyScalar(0.5); m.roughness = 0.58; m.metalness = 0; m.emissive = m.color.clone().multiplyScalar(0.2); m.emissive.r *= 1.4; m.emissive.g *= 0.85; m.emissiveIntensity = 1; if (m.isMeshStandardMaterial) m.envMapIntensity = 0.45; }
  { const hd = mats.get('Head'); if (hd && hd.map) { hd.emissiveMap = hd.map; hd.needsUpdate = true; } }
  for (const m of mats.values()) if (m.name === 'Eyes') { m.roughness = 0.45; if (m.isMeshStandardMaterial) m.envMapIntensity = 0.3; m.emissive?.set(0x000000); }
  // Dueck's own face is a morph target ("Dueck": the grin, squint and cheeks). Everybody else stays neutral, with the teeth hidden.
  model.traverse(o => {
    if (!o.isMesh) return;
    const d = o.morphTargetDictionary;
    if (d && d.Dueck !== undefined) o.morphTargetInfluences[d.Dueck] = variant == null ? 1 : 0;
    const mn = o.material.name;
    if (mn === 'Teeth') { o.visible = variant == null; o.material.roughness = 0.5; o.material.metalness = 0; o.material.emissive?.set(0x000000); o.material.envMapIntensity = 0.3; }
    if (mn === 'MouthIn') { o.material.roughness = 1; o.material.metalness = 0; o.material.envMapIntensity = 0; }
  });
  if (variant != null) { const hm2 = mats.get('Hair'); if (hm2) { hm2.color.set(rig_variant.hairHex); } scaleG.scale.x *= rig_variant.w; scaleG.scale.z *= rig_variant.w; }

  // rest pose, captured once: world rotation of every bone, plus which way the arms point
  model.updateMatrixWorld(true);
  const B = n => bones[name(n)];
  const rest = new Map();
  const wq = new THREE.Quaternion(), wp = new THREE.Vector3();
  for (const b of Object.values(bones)) { b.getWorldQuaternion(wq); rest.set(b, { q: wq.clone(), lq: b.quaternion.clone(), lp: b.position.clone() }); }
  const parentOf = b => (b.parent && b.parent.isBone ? b.parent : null);
  const armBase = [0, 1].map(i => {
    const S = i === 0 ? 'Left' : 'Right';
    const a = B(S + 'Arm').getWorldPosition(new THREE.Vector3()), f = B(S + 'ForeArm').getWorldPosition(new THREE.Vector3());
    return new THREE.Quaternion().setFromUnitVectors(f.sub(a).normalize(), new THREE.Vector3(0, -1, 0));
  });
  const armRoot = B('Hips').parent;
  const armRootQ = armRoot ? armRoot.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
  const m0 = height / MODEL_H;                                   // rest heights were measured after scaling; store them in model units
  const footRest = [B('LeftFoot'), B('RightFoot')].map(b => b.getWorldPosition(new THREE.Vector3()).y / m0);
  const toeRest = [B('LeftToeBase'), B('RightToeBase')].map(b => b.getWorldPosition(new THREE.Vector3()).y / m0);
  const hipsOrder = [];
  const walk = b => { hipsOrder.push(b); b.children.forEach(c => c.isBone && walk(c)); };
  walk(B('Hips'));

  // eyes: where each eyeball sits relative to the head bone, plus a point straight ahead of the face, for the eye lasers
  root.updateMatrixWorld(true);
  const headBone = bones.mixamorigHead, invHead = new THREE.Matrix4().copy(headBone.matrixWorld).invert();
  const eyeLocal = [], eyeAhead = [];
  model.traverse(o => {
    if (!o.isMesh || !o.material || o.material.name !== 'Eyes') return;
    o.geometry.computeBoundingBox(); const c = o.geometry.boundingBox.getCenter(new THREE.Vector3());
    const ahead = c.clone(); ahead.z += 1;                       // mesh space faces +z
    eyeLocal.push(c.applyMatrix4(o.matrixWorld).applyMatrix4(invHead)); eyeAhead.push(ahead.applyMatrix4(o.matrixWorld).applyMatrix4(invHead));
  });
  eyeLocal.sort((a, b) => a.x - b.x);
  // eyes(i, pos, dir): world position of eye i and the way the face is looking
  const eyes = (i, pos, dir) => {
    const e = eyeLocal[Math.min(i, eyeLocal.length - 1)]; if (!e) return false;
    pos.copy(e).applyMatrix4(headBone.matrixWorld);
    if (dir) { dir.copy(eyeAhead[0]).applyMatrix4(headBone.matrixWorld).sub(tvE.copy(eyeLocal[0]).applyMatrix4(headBone.matrixWorld)).normalize(); }
    return true;
  };
  const mouthMeshes = []; model.traverse(o => { if (o.isMesh && o.morphTargetDictionary && o.morphTargetDictionary.MouthOpen !== undefined) mouthMeshes.push(o); });
  const setMouth = v => { for (const o of mouthMeshes) o.morphTargetInfluences[o.morphTargetDictionary.MouthOpen] = v; };
  setMouth(0);
  return { glb: true, setMouth, eyes, j: { head: bones.mixamorigHead }, root, scaleG, height, scale: height / PROC_H, bones, B, rest, armBase, armRootQ, footRest, toeRest, hipsOrder, parentOf, scratch: { cum: new Map(), nw: new Map() } };
}

const tq = new THREE.Quaternion(), tq2 = new THREE.Quaternion(), tv = new THREE.Vector3(), tvE = new THREE.Vector3();

export function applyPoseGlb(rig, P, ground = 0) {
  const { B, rest, armBase, scratch } = rig;
  const Qh = E(P.hRx, P.hRy, P.hRz, 'YXZ');
  const Qs = Qh.clone().multiply(E(P.sRx, P.sRy, P.sRz));
  const Qc = Qs.clone().multiply(E(P.cRx, P.cRy, P.cRz));
  const Qn = Qc.clone().multiply(E(P.nRx, P.nRy, P.nRz));
  const Qd = Qn.clone().multiply(E(P.dRx, P.dRy, P.dRz));
  const cumMap = new Map([[B('Hips'), Qh], [B('Spine'), Qs], [B('Spine1'), Qc], [B('Neck'), Qn], [B('Head'), Qd]]);
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? 'l' : 'r', side = i === 0 ? 1 : -1, S = i === 0 ? 'Left' : 'Right';
    const Qsh = Qc.clone().multiply(E(-P[s + 'F'], P[s + 'T'] * side, side * P[s + 'A'], 'ZXY'));
    const Qel = Qsh.clone().multiply(E(-P[s + 'E'], 0, 0));
    const Qwr = Qel.clone().multiply(E(P[s + 'W'] * 0.6, 0, side * P[s + 'W'] * 0.3));
    cumMap.set(B(S + 'Arm'), Qsh.multiply(armBase[i])); cumMap.set(B(S + 'ForeArm'), Qel.multiply(armBase[i])); cumMap.set(B(S + 'Hand'), Qwr.multiply(armBase[i]));
    const Qhp = Qh.clone().multiply(E(-P[s + 'HF'], P[s + 'HT'] * side, side * P[s + 'HA'], 'ZXY'));
    const Qkn = Qhp.clone().multiply(E(P[s + 'K'], 0, 0));
    const Qan = Qkn.clone().multiply(E(P[s + 'HF'] - P[s + 'K'] - P.hRx, 0, 0));
    cumMap.set(B(S + 'UpLeg'), Qhp); cumMap.set(B(S + 'Leg'), Qkn); cumMap.set(B(S + 'Foot'), Qan);
  }
  const { cum, nw } = scratch;
  const k = rig.height / PROC_H * 0 + MODEL_H / PROC_H;       // procedural metres -> model metres
  for (const b of rig.hipsOrder) {
    const p = rig.parentOf(b), r = rest.get(b);
    const c = cumMap.get(b) || (p ? cum.get(p) : null) || Qh;
    cum.set(b, c);
    const W = tq.copy(c).multiply(r.q);
    const pw = p ? nw.get(p) : rig.armRootQ;
    nw.set(b, W.clone());
    b.quaternion.copy(tq2.copy(pw).invert().multiply(W));
  }
  const hips = B('Hips');
  hips.position.set(r0(rest, hips).x + P.hX * k, r0(rest, hips).y + P.hY * k, r0(rest, hips).z + P.hZ * k);
  rig.root.rotation.y = P.yaw;
  rig.root.position.y = ground;
  rig.root.updateMatrixWorld(true);
  const sc = rig.scaleG.scale.y * rig.root.scale.y;
  let wy = Infinity;
  for (let i = 0; i < 2; i++) {
    const S = i === 0 ? 'Left' : 'Right';
    wy = Math.min(wy, B(S + 'Foot').getWorldPosition(tv).y - rig.footRest[i] * sc, B(S + 'ToeBase').getWorldPosition(tv).y - rig.toeRest[i] * sc);
  }
  rig.root.position.y += ground - wy + P.jump * rig.height;
  rig.root.updateMatrixWorld(true);
}
const r0 = (rest, b) => rest.get(b).lp;
