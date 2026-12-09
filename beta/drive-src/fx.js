// Sky, lighting, weather, particles and skid marks for Dueck Drive.
import * as THREE from 'three';
import { clamp, lerp, smooth, rng, TAU } from './util.js';

const C = h => new THREE.Color(h);

// ---------- the sky dome: gradient, sun, moon, stars and drifting clouds, all in one shader ----------
const skyVS = 'varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }';
const skyFS = `
varying vec3 vDir;
uniform vec3 uSun, uMoon, uZen, uHor, uCloudLit, uCloudDark, uSunCol;
uniform float uNight, uTime, uCloud, uRain;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<5;i++){ s += a * vn(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float hh = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHor, uZen, pow(hh, 0.5));
  float sd = max(dot(d, uSun), 0.0);
  c += uSunCol * pow(sd, 6.0) * 0.28 * (1.0 - uNight);
  c += uSunCol * pow(sd, 90.0) * 0.8 * (1.0 - uNight);
  float disc = smoothstep(0.99955, 0.99985, sd);
  c += uSunCol * disc * 6.0 * (1.0 - uRain * 0.9);
  float md = max(dot(d, uMoon), 0.0);
  c += vec3(0.75, 0.82, 1.0) * smoothstep(0.9992, 0.9996, md) * 2.2 * uNight;
  c += vec3(0.25, 0.3, 0.5) * pow(md, 40.0) * 0.4 * uNight;
  vec3 q = floor(d * 260.0);
  float st = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  c += vec3(1.0, 0.95, 0.9) * step(0.9972, st) * uNight * smoothstep(0.02, 0.35, d.y) * (0.6 + 0.4 * sin(uTime * 3.0 + st * 80.0));
  // clouds on a flat layer overhead
  if(d.y > 0.0){
    vec2 cp = d.xz / (d.y + 0.14) * 0.85 + vec2(uTime * 0.012, uTime * 0.004);
    float n = fbm(cp * 1.15);
    float cov = mix(0.62, 0.36, uCloud);
    float cl = smoothstep(cov, cov + 0.28, n) * smoothstep(0.0, 0.2, d.y);
    float lit = smoothstep(0.0, 0.5, fbm(cp * 1.15 + uSun.xz * 0.35) - n + 0.5);
    vec3 cc = mix(uCloudDark, uCloudLit, clamp(lit + sd * 0.4, 0.0, 1.0));
    cc = mix(cc, uCloudDark * 0.8, uRain * 0.7);
    c = mix(c, cc, cl * (0.55 + 0.4 * uCloud));
  }
  c = mix(c, uHor, smoothstep(0.0, -0.12, d.y));
  gl_FragColor = vec4(c, 1.0);
}`;

export function createSky(scene, renderer) {
  const u = {
    uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: new THREE.Vector3(0, -1, 0) }, uZen: { value: C('#2f6fc4') }, uHor: { value: C('#9cc7ee') },
    uCloudLit: { value: C('#ffffff') }, uCloudDark: { value: C('#8a94a8') }, uSunCol: { value: C('#fff1d0') }, uNight: { value: 0 }, uTime: { value: 0 }, uCloud: { value: 0.3 }, uRain: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: skyVS, fragmentShader: skyFS, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), mat); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome);
  // the same sky in a tiny scene, baked into a cube map so the paint and the sea reflect it
  const envScene = new THREE.Scene(), envDome = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), mat); envScene.add(envDome);
  const pm = new THREE.PMREMGenerator(renderer); let envRT = null, envKey = '';
  const K = { night: [C('#03050d'), C('#080d1c')], dusk: [C('#27386a'), C('#ff8a52')], day: [C('#2a68c0'), C('#a6cdf0')] };
  function update(tod, cloud, rain, dt, camPos, force) {
    u.uTime.value += dt;
    const a = ((tod - 6) / 24) * TAU, ca = Math.cos(a), sa = Math.sin(a);
    const sun = new THREE.Vector3(ca * 0.82, sa, ca * 0.57).normalize(), e = sun.y;
    u.uSun.value.copy(sun); u.uMoon.value.copy(sun).multiplyScalar(-1);
    const day = smooth(-0.06, 0.32, e), dusk = clamp(1 - Math.abs(e - 0.02) / 0.2, 0, 1), night = 1 - smooth(-0.22, 0.02, e);
    const zen = new THREE.Color().copy(K.night[0]).lerp(K.dusk[0], 1 - night).lerp(K.day[0], day), hor = new THREE.Color().copy(K.night[1]).lerp(K.dusk[1], clamp(1 - night, 0, 1) * (1 - day * 0.55)).lerp(K.day[1], day);
    hor.lerp(C('#ff7f45'), dusk * 0.45 * (1 - rain * 0.7));
    const grey = C('#7d8794').multiplyScalar(0.25 + 0.75 * day); zen.lerp(grey, rain * 0.75); hor.lerp(grey.clone().multiplyScalar(1.15), rain * 0.8);
    u.uZen.value.copy(zen); u.uHor.value.copy(hor); u.uNight.value = night; u.uCloud.value = cloud; u.uRain.value = rain;
    u.uSunCol.value.copy(C('#ffe6b8')).lerp(C('#ff9a55'), clamp(1 - e * 3.2, 0, 1));
    u.uCloudLit.value.copy(C('#ffffff')).lerp(C('#ffb27a'), dusk * 0.8).multiplyScalar(0.15 + 0.85 * day + 0.12 * night);
    u.uCloudDark.value.copy(C('#7e889c')).lerp(C('#6a4a5a'), dusk * 0.5).multiplyScalar(0.12 + 0.88 * day + 0.05 * night);
    dome.position.copy(camPos);
    const key = Math.round(tod * 3) + '|' + Math.round(rain * 4) + '|' + Math.round(cloud * 3);
    if (force || key !== envKey) { envKey = key; const old = envRT; envRT = pm.fromScene(envScene, 0, 0.1, 400); scene.environment = envRT.texture; if (old) old.dispose(); }
    return { sun, e, day, dusk, night, zen, hor };
  }
  return { update, uniforms: u, dome };
}

// ---------- lights, fog and shadows ----------
export function createLights(scene, renderer, quality) {
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = quality !== 'low';
  const SM = quality === 'high' ? 3072 : 2048; sun.shadow.mapSize.set(SM, SM);
  const sc = sun.shadow.camera; sc.left = -75; sc.right = 75; sc.top = 75; sc.bottom = -75; sc.near = 1; sc.far = 520;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.06; sun.shadow.radius = 2.4;
  scene.add(sun); scene.add(sun.target);
  const hemi = new THREE.HemisphereLight(0xaac8ff, 0x4a4030, 0.35); scene.add(hemi);
  scene.fog = new THREE.Fog(0x9cc7ee, 150, 2600);
  renderer.shadowMap.enabled = quality !== 'low'; renderer.shadowMap.type = THREE.PCFShadowMap;
  const texel = (2 * 75) / SM;
  const tmp = new THREE.Vector3();
  function update(sk, rain, follow) {
    const useSun = sk.e > -0.1, dir = useSun ? sk.sun : sk.sun.clone().multiplyScalar(-1);
    const sunI = 3.4 * smooth(-0.04, 0.3, sk.e) * (1 - rain * 0.65), moonI = 0.95 * sk.night * (1 - rain * 0.4);
    sun.intensity = Math.max(sunI, moonI) + 0.0001; sun.color.copy(C('#fff0d6')).lerp(C('#ff9d5c'), clamp(1 - sk.e * 3.4, 0, 1) * (useSun ? 1 : 0)).lerp(C('#ff7a3a'), clamp(1 - sk.e * 7, 0, 1) * (useSun ? 0.6 : 0)).lerp(C('#9db6ff'), sk.night * 0.8);
    // keep the shadow box centred on the car, snapped to whole texels so shadows don't shimmer
    tmp.copy(follow); tmp.x = Math.round(tmp.x / texel) * texel; tmp.z = Math.round(tmp.z / texel) * texel; tmp.y = Math.round(tmp.y / texel) * texel;
    sun.target.position.copy(tmp); sun.position.copy(tmp).addScaledVector(dir, 260); sun.target.updateMatrixWorld();
    hemi.intensity = (0.2 + 0.42 * sk.day) * (1 - rain * 0.2) + 0.4 * sk.night + 0.25 * sk.dusk; hemi.color.copy(sk.zen).lerp(C('#ffffff'), 0.45 * (1 - sk.dusk)).lerp(C('#ff9a6a'), sk.dusk * 0.55); hemi.groundColor.copy(C('#4a4030')).lerp(C('#6a3a24'), sk.dusk * 0.6).multiplyScalar(0.4 + 0.6 * sk.day);
    scene.environmentIntensity = 0.4 + 0.85 * sk.day * (1 - rain * 0.35) + 0.55 * sk.night + 0.2 * sk.dusk;
    scene.fog.color.copy(sk.hor); scene.fog.near = lerp(150, 40, rain); scene.fog.far = lerp(2600, 700, rain) * (0.75 + 0.25 * sk.day);
    renderer.toneMappingExposure = 0.9 + 0.2 * sk.day + 0.25 * sk.night + 0.1 * sk.dusk;
  }
  return { update, sun, hemi };
}

// ---------- particles: smoke, dust, sparks, fire, water ----------
const pVS = `
attribute float aSize; attribute float aAlpha; attribute vec3 aColor; varying float vA; varying vec3 vC; uniform float uScale;
void main(){ vA = aAlpha; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.1), 0.0, 220.0); }`;
const pFS = 'varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d) * vA; if(a < 0.01) discard; gl_FragColor = vec4(vC, a); }';

export class Particles {
  constructor(scene, max, additive) {
    this.max = max; this.n = 0; this.head = 0;
    this.pos = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max); this.color = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.max_ = new Float32Array(max); this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max); this.grav = new Float32Array(max); this.drag = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aColor', new THREE.BufferAttribute(this.color, 3).setUsage(THREE.DynamicDrawUsage));
    this.uniforms = { uScale: { value: 600 } };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: pVS, fragmentShader: pFS, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.geo = g; scene.add(this.pts);
    this.life.fill(0);
  }
  emit(x, y, z, vx, vy, vz, life, s0, s1, c, a, grav = 0, drag = 1) {
    const i = this.head; this.head = (this.head + 1) % this.max;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.life[i] = life; this.max_[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a; this.grav[i] = grav; this.drag[i] = drag;
    this.color[i * 3] = c[0]; this.color[i * 3 + 1] = c[1]; this.color[i * 3 + 2] = c[2];
  }
  update(dt, fov, height) {
    this.uniforms.uScale.value = height * 0.5 / Math.tan((fov * Math.PI / 180) / 2);
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) { this.alpha[i] = 0; this.size[i] = 0; continue; }
      this.life[i] -= dt; const t = 1 - this.life[i] / this.max_[i], dr = Math.pow(this.drag[i], dt * 60);
      this.vel[i * 3] *= dr; this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * dr - this.grav[i] * dt; this.vel[i * 3 + 2] *= dr;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] = lerp(this.s0[i], this.s1[i], t); this.alpha[i] = this.a0[i] * (1 - t) * Math.min(1, t * 8 + 0.2);
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.aSize.needsUpdate = true; this.geo.attributes.aAlpha.needsUpdate = true; this.geo.attributes.aColor.needsUpdate = true;
  }
}

// ---------- tire marks: a ring of little quads on the ground ----------
export class Skids {
  constructor(scene, max = 1600) {
    this.max = max; this.head = 0;
    this.p = new Float32Array(max * 4 * 3); this.c = new Float32Array(max * 4 * 4);
    const idx = []; for (let i = 0; i < max; i++) { const k = i * 4; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage)); g.setIndex(idx);
    this.geo = g; this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2; scene.add(this.mesh);
    this.last = {};
  }
  // add a mark from the wheel's last place to its new one; key says which wheel
  mark(key, x, y, z, hx, hz, w, a) {
    const L = this.last[key];
    if (!L) { this.last[key] = { x, y, z, hx, hz }; return; }
    if (Math.hypot(x - L.x, z - L.z) < 0.25) return;
    if (Math.hypot(x - L.x, z - L.z) > 6) { this.last[key] = { x, y, z, hx, hz }; return; }
    const i = this.head, k = i * 12, kc = i * 16; this.head = (i + 1) % this.max;
    const nx0 = -L.hz * w, nz0 = L.hx * w, nx1 = -hz * w, nz1 = hx * w;
    this.p.set([L.x - nx0, L.y + 0.04, L.z - nz0, L.x + nx0, L.y + 0.04, L.z + nz0, x - nx1, y + 0.04, z - nz1, x + nx1, y + 0.04, z + nz1], k);
    for (let q = 0; q < 4; q++) { this.c[kc + q * 4] = 0.02; this.c[kc + q * 4 + 1] = 0.02; this.c[kc + q * 4 + 2] = 0.03; this.c[kc + q * 4 + 3] = a; }
    this.last[key] = { x, y, z, hx, hz };
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.color.needsUpdate = true;
  }
  release(key) { delete this.last[key]; }
}

// ---------- rain: streaks that wrap around the camera, moved entirely on the GPU ----------
export function createRain(scene, count = 2600) {
  const P = new Float32Array(count * 6), E = new Float32Array(count * 2), r = rng(5);
  for (let i = 0; i < count; i++) { const x = r() * 44, y = r() * 44, z = r() * 44; P.set([x, y, z, x, y, z], i * 6); E[i * 2] = 0; E[i * 2 + 1] = 1; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aEnd', new THREE.BufferAttribute(E, 1));
  const u = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uRain: { value: 0 }, uVel: { value: new THREE.Vector3() } };
  const m = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: `attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec3 uVel; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y - uTime * 26.0, 44.0); p.x += uTime * 1.5; p = p - 22.0 + 0.0; vec3 w = mod(p - uCam + 22.0, 44.0) + uCam - 22.0; w.y = uCam.y + mod(position.y - uTime * 26.0 - uCam.y + 22.0, 44.0) - 22.0;
        w += vec3(0.0, aEnd * 0.9, 0.0) - uVel * aEnd * 0.012; vA = 0.35 * (1.0 - aEnd * 0.5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: 'uniform float uRain; varying float vA; void main(){ gl_FragColor = vec4(0.78, 0.84, 0.95, vA * uRain); }',
  });
  const lines = new THREE.LineSegments(g, m); lines.frustumCulled = false; lines.visible = false; scene.add(lines);
  return { lines, update(t, cam, rain, vel) { u.uTime.value = t; u.uCam.value.copy(cam); u.uRain.value = rain; u.uVel.value.copy(vel); lines.visible = rain > 0.03; } };
}
