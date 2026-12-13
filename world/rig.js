// A jointed human built from smooth, high-resolution shapes (not low poly), with Dueck's photo on the face.
// Used for the giant on the stage and for the small player/dancers. Units: ~1.83 m tall at scale 1.
import * as THREE from '../vendor/three/three.module.js';
import { hasTemplate, createGltfHuman, applyPoseGlb } from './gltfhuman.js';

export const BASE_HEIGHT = 1.83;
const ARM_KEYS = ['F', 'A', 'T', 'E', 'W'];            // forward raise, abduct (out), twist, elbow bend, wrist
const LEG_KEYS = ['HF', 'HA', 'HT', 'K'];              // thigh forward, thigh out, thigh twist, knee bend
export const POSE_KEYS = [
  'hX', 'hY', 'hZ', 'hRx', 'hRy', 'hRz', 'yaw', 'jump',
  'sRx', 'sRy', 'sRz', 'cRx', 'cRy', 'cRz', 'nRx', 'nRy', 'nRz', 'dRx', 'dRy', 'dRz',
  ...['l', 'r'].flatMap(s => [...ARM_KEYS, ...LEG_KEYS].map(k => s + k)),
];
export const neutralPose = () => Object.fromEntries(POSE_KEYS.map(k => [k, 0]));

// ---------- face ----------
export function makeFaceTexture(img) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, 0, 0, 256, 256);
  // keep only an oval around the face; everything else (rocks, shirt) fades to transparent
  g.globalCompositeOperation = 'destination-in';
  g.save(); g.translate(137, 134); g.scale(80, 106);
  const rg = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  rg.addColorStop(0, '#fff'); rg.addColorStop(0.72, '#fff'); rg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = rg; g.fillRect(-1, -1, 2, 2); g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export function sampleSkin(img) {
  const c = document.createElement('canvas'); c.width = c.height = 200;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, 200, 200);
  const px = [[78, 125], [138, 125], [108, 70]].map(([x, y]) => g.getImageData(x, y, 3, 3).data);
  let r = 0, gg = 0, b = 0;
  px.forEach(d => { r += d[0]; gg += d[1]; b += d[2]; });
  return new THREE.Color().setRGB(r / 3 / 255, gg / 3 / 255, b / 3 / 255, THREE.SRGBColorSpace);
}

function headGeometry() {
  const g = new THREE.SphereGeometry(1, 96, 72);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let { x, y, z } = v;
    const low = Math.max(0, -y);                                    // jaw: narrower and a touch longer below the cheekbones
    const taper = 1 - 0.2 * Math.pow(low, 1.4);
    let X = x * 0.082 * taper, Y = y * (y < 0 ? 0.112 : 0.104), Z = z * 0.094;
    if (z > 0) Z *= 1 - 0.07 * Math.max(0, 1 - Math.abs(x) * 1.2);   // flatter face front
    Z += 0.017 * Math.exp(-(Math.pow(x / 0.16, 2) + Math.pow((y + 0.05) / 0.17, 2))) * (z > 0 ? 1 : 0); // nose
    Z += 0.006 * Math.exp(-(Math.pow(x / 0.5, 2) + Math.pow((y - 0.28) / 0.12, 2))) * (z > 0 ? 1 : 0);  // brow
    p.setXYZ(i, X, Y, Z);
  }
  g.computeVertexNormals();
  return g;
}
function faceDecalGeometry(head) {
  const p = head.attributes.position, n = head.attributes.normal, idx = head.index.array;
  const keep = [];
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i], b = idx[i + 1], c = idx[i + 2];
    if (p.getZ(a) > 0.012 && p.getZ(b) > 0.012 && p.getZ(c) > 0.012 && p.getY(a) > -0.1 && p.getY(b) > -0.1 && p.getY(c) > -0.1) keep.push(a, b, c);
  }
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(p.count * 3), nor = new Float32Array(p.count * 3), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    pos[i * 3] = x + n.getX(i) * 0.0012; pos[i * 3 + 1] = y + n.getY(i) * 0.0012; pos[i * 3 + 2] = z + n.getZ(i) * 0.0012;
    nor[i * 3] = n.getX(i); nor[i * 3 + 1] = n.getY(i); nor[i * 3 + 2] = n.getZ(i);
    uv[i * 2] = 0.535 + x / 0.236;           // planar projection of the photo onto the front of the head
    uv[i * 2 + 1] = 0.50 + (y + 0.002) / 0.232;
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(keep);
  return g;
}
function hairGeometry(head) {
  const p = head.attributes.position, idx = head.index.array, keep = [];
  const ok = i => {                                   // hairline: low at the temples, a little higher in the middle, down to the nape at the back
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = Math.min(1, Math.max(0, z / 0.05 + 0.5));
    const front = 0.045 - 0.075 * Math.pow(Math.abs(x) / 0.082, 2);
    return y > -0.05 * (1 - t) + front * t;
  };
  for (let i = 0; i < idx.length; i += 3) if (ok(idx[i]) && ok(idx[i + 1]) && ok(idx[i + 2])) keep.push(idx[i], idx[i + 1], idx[i + 2]);
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(p.count * 3), n = head.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.045 + 0.025 * Math.max(0, y / 0.1) + 0.02 * Math.sin(x * 90) * Math.sin(z * 80 + y * 40);  // volume + a little tousle
    pos[i * 3] = x * k + n.getX(i) * 0.006; pos[i * 3 + 1] = y * k + 0.004 + n.getY(i) * 0.006; pos[i * 3 + 2] = z * k + n.getZ(i) * 0.006;
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(keep); g.computeVertexNormals();
  return g;
}
function noiseTexture(size, base, vary) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, size, size);
  for (let i = 0; i < size * size * 0.35; i++) {
    g.fillStyle = `rgba(${vary},${Math.random() * 0.35})`;
    g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 6);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}


// A smooth body part lofted through elliptical cross-sections: profile rows are [y, halfWidth, halfDepth, zShift].
function loft(profile, mat, radial = 56, rings = 28) {
  const ys = profile.map(r => r[0]);
  const at = (y, c) => {                               // Catmull-Rom through the profile
    let i = 0; while (i < ys.length - 2 && y > ys[i + 1]) i++;
    const t = Math.min(1, Math.max(0, (y - ys[i]) / (ys[i + 1] - ys[i])));
    const g = k => profile[Math.min(ys.length - 1, Math.max(0, k))][c];
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
  };
  const pos = [], idx = [], y0 = ys[0], y1 = ys[ys.length - 1];
  for (let r = 0; r <= rings; r++) {
    const y = y0 + (y1 - y0) * (r / rings), w = Math.max(0.004, at(y, 1)), d = Math.max(0.004, at(y, 2)), z = at(y, 3);
    for (let k = 0; k <= radial; k++) { const a = (k / radial) * Math.PI * 2; pos.push(Math.sin(a) * w, y, Math.cos(a) * d + z); }
  }
  for (let r = 0; r < rings; r++) for (let k = 0; k < radial; k++) { const a = r * (radial + 1) + k, b = a + radial + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g, mat);
}

// ---------- the body ----------
export function createHuman(opts = {}) {
  if (hasTemplate()) return createGltfHuman(opts);          // the real rigged human, when its file has loaded
  const { height = BASE_HEIGHT, faceImage = null, hoodie = 0xb8854f, pants = 0x2c3140, shoes = 0xf2f2f2, accent = 0xd8261f, detail = 1 } = opts;
  const seg = detail > 0.5 ? [48, 32] : [20, 14];
  const skinColor = faceImage ? sampleSkin(faceImage) : new THREE.Color(0xe1b093);
  const skin = new THREE.MeshPhysicalMaterial({ color: skinColor, roughness: 0.55, sheen: 0.6, sheenColor: new THREE.Color(0xffb7a0), sheenRoughness: 0.5 });
  const fabricMap = noiseTexture(128, '#ffffff', '90,90,90'); fabricMap.repeat.set(3, 3);
  const mHood = new THREE.MeshStandardMaterial({ color: hoodie, roughness: 0.92, bumpMap: fabricMap, bumpScale: 0.12 });
  const mPants = new THREE.MeshStandardMaterial({ color: pants, roughness: 0.88, bumpMap: fabricMap, bumpScale: 0.1 });
  const mShoe = new THREE.MeshStandardMaterial({ color: shoes, roughness: 0.45 });
  const mAccent = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.5 });
  const mSole = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.8 });
  const mHair = new THREE.MeshStandardMaterial({ color: 0x6f4e2f, roughness: 0.85, bumpMap: fabricMap, bumpScale: 1.4 });

  const root = new THREE.Group();
  const scaleG = new THREE.Group(); root.add(scaleG);
  scaleG.scale.setScalar(height / BASE_HEIGHT);
  const J = n => { const o = new THREE.Object3D(); o.name = n; return o; };
  const ell = (parent, mat, sx, sy, sz, x = 0, y = 0, z = 0, s = seg) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, s[0], s[1]), mat);
    m.scale.set(sx, sy, sz); m.position.set(x, y, z); parent.add(m); return m;
  };
  const cap = (parent, mat, r, len, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 10, detail > 0.5 ? 28 : 12), mat);
    m.position.set(x, y, z); parent.add(m); return m;
  };
  const hips = J('hips'); hips.position.y = 0.96; scaleG.add(hips);
  hips.add(loft([[-0.15, 0.12, 0.10, 0], [-0.08, 0.18, 0.118, -0.005], [0.0, 0.195, 0.125, -0.005], [0.09, 0.172, 0.11, 0], [0.18, 0.158, 0.102, 0.003]], mPants, 48, 16));
  const spine = J('spine'); spine.position.y = 0.07; hips.add(spine);
  const chest = J('chest'); chest.position.y = 0.2; spine.add(chest);
  chest.add(loft([[-0.14, 0.158, 0.104, 0], [-0.06, 0.172, 0.11, 0.002], [0.04, 0.2, 0.122, 0.006], [0.13, 0.222, 0.132, 0.012], [0.2, 0.218, 0.124, 0.008], [0.26, 0.19, 0.108, 0.0], [0.3, 0.115, 0.075, -0.01], [0.33, 0.062, 0.056, -0.01]], mHood, 56, 26));
  // hood bunched at the back of the neck
  const hood = ell(chest, mHood, 0.115, 0.07, 0.07, 0, 0.34, -0.075); hood.rotation.x = -0.4;
  const neck = J('neck'); neck.position.y = 0.3; chest.add(neck);
  cap(neck, skin, 0.046, 0.06, 0, 0.045, 0.005);
  const head = J('head'); head.position.y = 0.09; neck.add(head);
  const headGroup = new THREE.Group(); headGroup.position.set(0, 0.125, 0.008); head.add(headGroup);
  const hg = headGeometry();
  headGroup.add(new THREE.Mesh(hg, skin));
  ell(headGroup, skin, 0.011, 0.03, 0.022, 0.083, -0.004, -0.005, [10, 8]);   // ears
  ell(headGroup, skin, 0.011, 0.03, 0.022, -0.083, -0.004, -0.005, [10, 8]);
  headGroup.add(new THREE.Mesh(hairGeometry(hg), mHair));
  if (faceImage) {
    const face = new THREE.Mesh(faceDecalGeometry(hg), new THREE.MeshStandardMaterial({
      map: makeFaceTexture(faceImage), transparent: true, roughness: 0.62, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
    face.renderOrder = 2; headGroup.add(face);
  }
  // arms
  const sh = [], el = [], wr = [];
  for (const s of [1, -1]) {
    const shoulder = J('shoulder'); shoulder.position.set(0.215 * s, 0.25, 0); chest.add(shoulder);
    ell(shoulder, mHood, 0.075, 0.075, 0.075, 0, 0, 0, [24, 16]);
    cap(shoulder, mHood, 0.052, 0.2, 0, -0.16, 0);
    const elbow = J('elbow'); elbow.position.y = -0.315; shoulder.add(elbow);
    ell(elbow, mHood, 0.052, 0.05, 0.052, 0, 0, 0, [20, 14]);
    cap(elbow, mHood, 0.044, 0.17, 0, -0.125, 0);
    const cuff = ell(elbow, mHood, 0.05, 0.03, 0.05, 0, -0.255, 0, [20, 12]); cuff.rotation.z = 0;
    const wrist = J('wrist'); wrist.position.y = -0.285; elbow.add(wrist);
    ell(wrist, skin, 0.04, 0.056, 0.02, 0, -0.05, 0, [20, 14]);           // palm
    for (let f = 0; f < 4; f++) cap(wrist, skin, 0.0085, 0.045, -0.024 + f * 0.016, -0.12 + (f === 1 || f === 2 ? -0.006 : 0), 0);
    const thumb = cap(wrist, skin, 0.0095, 0.03, -0.04 * s, -0.06, 0.012); thumb.rotation.z = 0.5 * s;
    sh.push(shoulder); el.push(elbow); wr.push(wrist);
  }
  // legs
  const hp = [], kn = [], an = [], soles = [];
  for (const s of [1, -1]) {
    const hipJ = J('hip'); hipJ.position.set(0.1 * s, -0.02, 0); hips.add(hipJ);
    cap(hipJ, mPants, 0.088, 0.27, 0, -0.22, 0);
    const knee = J('knee'); knee.position.y = -0.44; hipJ.add(knee);
    ell(knee, mPants, 0.082, 0.07, 0.082, 0, 0, 0, [20, 14]);
    cap(knee, mPants, 0.074, 0.28, 0, -0.22, 0);
    const ankle = J('ankle'); ankle.position.y = -0.44; knee.add(ankle);
    ell(ankle, mPants, 0.078, 0.05, 0.078, 0, -0.02, 0, [20, 12]);      // jeans pooling on the shoe
    const shoe = ell(ankle, mShoe, 0.058, 0.043, 0.125, 0, -0.045, 0.045);
    ell(ankle, mAccent, 0.06, 0.02, 0.07, 0, -0.03, 0.08, [16, 10]);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.018, 0.27), mSole); sole.position.set(0, -0.083, 0.04); ankle.add(sole);
    const mark = J('sole'); mark.position.set(0, -0.092, 0.04); ankle.add(mark);
    hp.push(hipJ); kn.push(knee); an.push(ankle); soles.push(mark);
  }
  root.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { root, height, scale: height / BASE_HEIGHT, j: { hips, spine, chest, neck, head, sh, el, wr, hp, kn, an }, soles, headGroup };
}

// ---------- posing ----------
// Arms hang along -Y; leg/arm "forward" is +Z. The character's left is +X.
export function applyPose(rig, P, ground = 0) {
  if (rig.glb) return applyPoseGlb(rig, P, ground);
  const j = rig.j;
  j.hips.position.set(P.hX, 0.96 + P.hY, P.hZ);
  j.hips.rotation.set(P.hRx, P.hRy, P.hRz, 'YXZ');
  j.spine.rotation.set(P.sRx, P.sRy, P.sRz);
  j.chest.rotation.set(P.cRx, P.cRy, P.cRz);
  j.neck.rotation.set(P.nRx, P.nRy, P.nRz);
  j.head.rotation.set(P.dRx, P.dRy, P.dRz);
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? 'l' : 'r', side = i === 0 ? 1 : -1;
    j.sh[i].rotation.set(-P[s + 'F'], P[s + 'T'] * side, side * P[s + 'A'], 'ZXY');
    j.el[i].rotation.set(-P[s + 'E'], 0, 0);
    j.wr[i].rotation.set(P[s + 'W'] * 0.6, 0, side * P[s + 'W'] * 0.3);
    j.hp[i].rotation.set(-P[s + 'HF'], P[s + 'HT'] * side, side * P[s + 'HA'], 'ZXY');
    j.kn[i].rotation.set(P[s + 'K'], 0, 0);
    j.an[i].rotation.set(P[s + 'HF'] - P[s + 'K'] - P.hRx - P.sRx * 0, 0, 0);   // keep the shoes flat
  }
  rig.root.rotation.y = P.yaw;
  rig.root.position.y = ground;
  rig.root.updateMatrixWorld(true);
  const wy = Math.min(new THREE.Vector3().setFromMatrixPosition(rig.soles[0].matrixWorld).y, new THREE.Vector3().setFromMatrixPosition(rig.soles[1].matrixWorld).y);
  rig.root.position.y += ground - wy + P.jump * rig.height;
  rig.root.updateMatrixWorld(true);
}
