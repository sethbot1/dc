// The place: night sky, a huge basin of dunes with hills around it, the stage, laser towers, screens, pyro,
// fireworks and a crowd of thousands. Everything reacts to the show clock.
import * as THREE from '../vendor/three/three.module.js';
import { BEAT, hash, fract, smooth } from './show.js';
import { mergeGeometries } from '../vendor/three/jsm/utils/BufferGeometryUtils.js';

const UP = new THREE.Vector3(0, 1, 0);
export const ARENA_R = 1100;
export const STAGE_R = 95, STAGE_H = 6;

// ---------- terrain: one big island with beaches, grass, hills and the sea around it ----------
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const h = (a, b) => hash(a * 57.3 + b * 311.9);
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v;
}
const fbm = (x, y) => vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.28 + vnoise(x * 4.3, y * 4.3) * 0.17;
export const SEA = -1.5, MAP = 3200;                                // sea level, width of the terrain square
const shoreR = (x, z) => { const a = Math.atan2(z, x), c = Math.cos(a), s = Math.sin(a); return 1130 + 120 * vnoise(c * 1.7 + 5, s * 1.7 + 3) + 40 * vnoise(c * 5 + 1, s * 5 + 8); };
export function terrainHeight(x, z) {
  const r = Math.hypot(x, z), Rs = shoreR(x, z);
  const land = (fbm(x / 260, z / 260) - 0.4) * 12 * smooth((r - 240) / 200)
             + Math.pow(fbm(x / 420 + 9, z / 420 - 4), 1.8) * 70 * smooth((r - 380) / 300) * smooth((250 - z) / 500);   // hills on the north side
  const beach = (Rs - r) * 0.02 + SEA, s1 = smooth((r - (Rs - 220)) / 160);
  return land * (1 - s1) + beach * s1 - 40 * smooth((r - Rs - 150) / 500);
}

function makeTerrain() {
  const n = 520, g = new THREE.PlaneGeometry(MAP, MAP, n, n); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  const sand = new THREE.Color(0.52, 0.43, 0.3), wet = new THREE.Color(0.24, 0.2, 0.17), grassA = new THREE.Color(0.09, 0.24, 0.08), grassB = new THREE.Color(0.17, 0.33, 0.1), rock = new THREE.Color(0.3, 0.28, 0.27), deep = new THREE.Color(0.14, 0.17, 0.2);
  const step = MAP / n;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = terrainHeight(x, z); p.setY(i, y);
    const sl = Math.hypot(terrainHeight(x + step, z) - y, terrainHeight(x, z + step) - y) / step, nz = fbm(x / 40, z / 40), nz2 = fbm(x / 9, z / 9);
    c.copy(grassA).lerp(grassB, Math.min(1, nz * 1.4));
    c.lerp(rock, smooth((sl - 0.35) / 0.3) * 0.9 + smooth((y - 45) / 25) * 0.5);
    const r0 = Math.hypot(x, z), Rs = shoreR(x, z);
    c.lerp(new THREE.Color(0.2, 0.15, 0.1), (1 - smooth((r0 - 300) / 140)) * 0.9);      // packed dirt around the stage
    c.lerp(sand, (1 - smooth((y - (2.4 + nz * 1.6)) / 1.4)) * smooth((r0 - (Rs - 260)) / 80));   // sand only near the shore
    c.lerp(wet, 1 - smooth((y - (SEA + 0.9 + nz2 * 0.5)) / 0.7));                 // wet sand where the waves reach
    c.lerp(deep, smooth((SEA - 1.2 - y) / 4));
    c.multiplyScalar(0.8 + 0.4 * nz2 * (0.6 + 0.8 * nz));
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 }));
}

// ---------- the sea: depth-tinted water with foam where it meets the beach ----------
function makeWater(U) {
  const N = 512, data = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const h = terrainHeight(((i + 0.5) / N - 0.5) * MAP, ((j + 0.5) / N - 0.5) * MAP), k = Math.max(0, Math.min(255, Math.round((h + 40) / 80 * 255)));
    data.set([k, k, k, 255], (j * N + i) * 4);
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uH: { value: tex }, uTime: U.uTime, uPower: U.uPower, uGlow: { value: new THREE.Color(1, 0.2, 0.8) }, uMoon: { value: new THREE.Vector3(-300, 420, -450).normalize() } }]),
    vertexShader: `varying vec3 vW;
      #include <fog_pars_vertex>
      void main(){ vec4 wp=modelMatrix*vec4(position,1.); vW=wp.xyz; vec4 mvPosition=viewMatrix*wp; gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: `uniform sampler2D uH; uniform float uTime,uPower; uniform vec3 uGlow,uMoon; varying vec3 vW;
      #include <fog_pars_fragment>
      float hs(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }
      void main(){
        float H=${(MAP / 2).toFixed(1)}; vec2 uv=(vW.xz+H)/(2.*H);
        float inside=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
        float depth=mix(40.,(${SEA.toFixed(2)})-(texture2D(uH,uv).r*80.-40.),inside);
        if(depth<-0.15) discard;
        vec2 p=vW.xz; float t=uTime; vec2 g=vec2(0.);
        vec2 d1=vec2(.8,.6),d2=vec2(-.5,.86),d3=vec2(.2,-.98);
        g+=d1*cos(dot(p,d1)*.09+t*.9)*.07+d2*cos(dot(p,d2)*.17+t*1.3)*.05+d3*cos(dot(p,d3)*.41+t*1.9)*.03+(vec2(vn(p*.3+t*.3),vn(p*.3-t*.25+7.))-.5)*.08;
        vec3 N=normalize(vec3(-g.x,1.,-g.y)); vec3 V=normalize(cameraPosition-vW);
        float fr=.03+.97*pow(1.-max(dot(N,V),0.),4.);
        vec3 R=reflect(-V,N);
        vec3 skyC=mix(vec3(.16,.1,.3),vec3(.03,.04,.16),clamp(R.y*1.5,0.,1.));
        vec3 toStage=normalize(vec3(0.,60.,0.)-vW);
        skyC+=uGlow*pow(max(dot(R,toStage),0.),30.)*(.25+uPower)*1.5;
        skyC+=vec3(.75,.85,1.)*pow(max(dot(R,uMoon),0.),700.)*4.;
        vec3 shallow=vec3(.1,.5,.5),deepc=vec3(.01,.06,.16);
        vec3 body=mix(shallow,deepc,1.-exp(-max(depth,0.)*.1))*(.55+.35*uPower);
        vec3 col=mix(body,skyC,fr);
        float wob=vn(p*.12+t*.15)*6.;
        float foam=(1.-smoothstep(0.,2.6,depth))*(.3+.7*smoothstep(.2,.8,.5+.5*sin(depth*2.4-t*1.1+wob)));
        foam=max(foam,(1.-smoothstep(0.,.4,depth))*.95);
        col=mix(col,vec3(.8,.88,.95)*(.55+.4*uPower),clamp(foam,0.,1.)*.85);
        float a=max(smoothstep(-.1,1.6,depth),foam*.85);
        gl_FragColor=vec4(col,clamp(a,0.,.97));
        #include <fog_fragment>

      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(14000, 14000, 1, 1).rotateX(-Math.PI / 2), mat); m.position.y = SEA; m.renderOrder = 1; m.frustumCulled = false;
  return m;
}

// ---------- plants: palms along the beaches, leafy trees and bushes inland, rocks on the shore ----------
function makeNature(quality, wind) {
  let seed = 1234567; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const paint = (g, fn) => { const p = g.attributes.position, c = new Float32Array(p.count * 3), q = new THREE.Color(); for (let i = 0; i < p.count; i++) { fn(q, p.getX(i), p.getY(i), p.getZ(i)); c.set([q.r, q.g, q.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  const toNI = g => { const n = g.index ? g.toNonIndexed() : g; return n; };
  // palm
  const trunk = new THREE.CylinderGeometry(0.28, 0.5, 11, 7, 8); trunk.translate(0, 5.5, 0);
  { const p = trunk.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / 11; p.setX(i, p.getX(i) + t * t * 2.2); } trunk.computeVertexNormals(); }
  paint(trunk, (q, x, y) => q.setRGB(0.3 - 0.05 * Math.sin(y * 3), 0.2, 0.12));
  const fronds = [];
  for (let k = 0; k < 10; k++) {
    const L = 8, seg = 8, pos = [], idx = [];
    for (let j = 0; j <= seg; j++) { const s = j / seg; for (const w of [-1, 1]) pos.push(s * L, s * 1.6 - s * s * 3.4, w * 1.15 * (1 - s * 0.78) * (0.4 + 0.6 * Math.sin(Math.min(1, s * 3) * 1.57))); }
    for (let j = 0; j < seg; j++) { const a = j * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    g.rotateY((k / 10) * Math.PI * 2 + rnd() * 0.4); g.rotateZ((rnd() - 0.5) * 0.25); g.translate(2.2, 11, 0);
    fronds.push(g);
  }
  const crown = mergeGeometries(fronds.map(toNI)); crown.computeVertexNormals();
  paint(crown, (q, x, y, z) => { const d = Math.min(1, Math.hypot(x - 2.2, z) / 8); q.setRGB(0.07 + 0.1 * d, 0.3 + 0.12 * d, 0.07); });
  // leafy tree
  const bole = new THREE.CylinderGeometry(0.35, 0.6, 6, 7); bole.translate(0, 3, 0); paint(bole, q => q.setRGB(0.24, 0.16, 0.1));
  const blobs = [[0, 7.6, 0, 3.4], [2.1, 6.4, 0.6, 2.4], [-1.9, 6.7, -0.8, 2.5], [0.3, 9.2, 0.4, 2.3]].map(([x, y, z, r]) => { const g = new THREE.IcosahedronGeometry(r, 2); g.translate(x, y, z); return paint(g, (q, px, py, pz) => { const n = vnoise(px * 1.3, pz * 1.3 + py); q.setRGB(0.07 + 0.07 * n, 0.22 + 0.13 * n, 0.06); }); });
  const canopy = mergeGeometries(blobs.map(toNI)); canopy.computeVertexNormals();
  const bush = new THREE.IcosahedronGeometry(1.3, 2); bush.scale(1, 0.7, 1); bush.translate(0, 0.7, 0); paint(bush, (q, x, y, z) => { const n = vnoise(x * 2, z * 2); q.setRGB(0.08 + 0.06 * n, 0.24 + 0.1 * n, 0.07); });
  const rockG = new THREE.DodecahedronGeometry(1.4, 1); { const p = rockG.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.8 + 0.5 * vnoise(p.getX(i) * 2 + 3, p.getZ(i) * 2 + p.getY(i)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.7, p.getZ(i) * k); } rockG.computeVertexNormals(); }
  paint(rockG, (q, x, y, z) => q.setRGB(0.3 + 0.08 * vnoise(x * 3, z * 3), 0.29, 0.28));

  const mat = (side) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, side });
  const windMat = (m) => { m.onBeforeCompile = sh => { sh.uniforms.uWind = wind; sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float wph = instanceMatrix[3].x*0.05 + instanceMatrix[3].z*0.07; float wa = clamp(length(position.xz - vec2(2.2,0.))/8.,0.,1.);
      transformed.y += sin(uWind*1.6 + wph + position.x*0.4)*0.28*wa; transformed.z += sin(uWind*1.1 + wph)*0.2*wa;`); }; return m; };
  const mk = (geo, material, count) => { const m = new THREE.InstancedMesh(geo, material, count); m.frustumCulled = false; return m; };
  const list = [];
  const place = (count, accept, scaleFn, meshes, tint) => {
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), sc = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    while (n < count && tries++ < count * 60) {
      const a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 1300, x = Math.cos(a) * r, z = Math.sin(a) * r, y = terrainHeight(x, z);
      if (!accept(x, z, y, r)) continue;
      const s = scaleFn(); e.set((rnd() - 0.5) * 0.12, rnd() * 6.2832, (rnd() - 0.5) * 0.12); q.setFromEuler(e); pos.set(x, y - 0.2, z); sc.setScalar(s);
      M.compose(pos, q, sc); col.setHSL(tint.h + (rnd() - 0.5) * 0.04, 0.1, 0.9 + rnd() * 0.25);
      for (const m of meshes) { m.setMatrixAt(n, M); m.setColorAt(n, col); }
      n++;
    }
    for (const m of meshes) { m.count = n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  };
  const crowdZone = (x, z, r) => r < 900 && z > -200;                    // the crowd stands on the south side: keep trees out of it
  const spawnZone = (x, z) => Math.hypot(x, z - 430) < 40;
  const pm = Math.round(1000 * quality), tm = Math.round(520 * quality), bm = Math.round(900 * quality), rm = Math.round(140 * quality);
  const palmT = mk(trunk, mat(THREE.FrontSide), pm), palmC = mk(crown, windMat(mat(THREE.DoubleSide)), pm);
  place(pm, (x, z, y, r) => y > 0.9 && y < 22 && r > 270 && !crowdZone(x, z, r) && !spawnZone(x, z) && (y < 6 || fbm(x / 160, z / 160) > 0.56), () => 0.8 + rnd() * 0.7, [palmT, palmC], { h: 0.3 });
  const treeT = mk(bole, mat(THREE.FrontSide), tm), treeC = mk(canopy, mat(THREE.FrontSide), tm);
  place(tm, (x, z, y, r) => y > 3.5 && y < 70 && r > 300 && !crowdZone(x, z, r) && !spawnZone(x, z) && fbm(x / 200 + 4, z / 200) > 0.5, () => 0.9 + rnd() * 0.9, [treeT, treeC], { h: 0.28 });
  const bushM = mk(bush, mat(THREE.FrontSide), bm);
  place(bm, (x, z, y, r) => y > 1.4 && y < 60 && r > 230 && !spawnZone(x, z) && fbm(x / 70, z / 70) > 0.5 && (!crowdZone(x, z, r) || rnd() < 0.15), () => 0.7 + rnd() * 1.1, [bushM], { h: 0.3 });
  const rockM = mk(rockG, mat(THREE.FrontSide), rm);
  place(rm, (x, z, y, r) => y > -2.5 && y < 2.2 && r > 600, () => 0.5 + rnd() * 1.6, [rockM], { h: 0.08 });
  return [palmT, palmC, treeT, treeC, bushM, rockM];
}

// ---------- sky ----------
function makeSky(U) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `
      varying vec3 vD; uniform float uTime, uPower, uHue, uPulse, uWater, uSpace, uFlash;
      float h3(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }
      float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(h3(vec3(i,1.)),h3(vec3(i+vec2(1,0),1.)),f.x),mix(h3(vec3(i+vec2(0,1),1.)),h3(vec3(i+vec2(1,1),1.)),f.x),f.y); }
      void main(){
        vec3 d=normalize(vD); float h=d.y;
        vec3 hz=mix(vec3(1.0,.28,.18),vec3(.25,.45,1.0),uHue);
        vec3 col=mix(hz,vec3(.30,.07,.42),smoothstep(0.0,.22,h));
        col=mix(col,vec3(.015,.01,.07),smoothstep(.15,.85,h));
        col*=.55+.5*uPower;
        // stars
        vec3 q=d*170.; vec3 id=floor(q); float r=h3(id); vec3 f=fract(q)-.5;
        float star=step(.9965,r)*(1.-smoothstep(.0,.34,length(f)))*(.6+.4*sin(uTime*3.+r*40.));
        col+=vec3(.9,.9,1.)*star*mix(smoothstep(.05,.3,h),1.,uSpace);
        // aurora ribbons
        float a=n2(vec2(atan(d.z,d.x)*3.+uTime*.05,h*9.))*smoothstep(.1,.35,h)*(1.-smoothstep(.4,.9,h));
        col+=mix(vec3(.1,1.,.6),vec3(.7,.2,1.),n2(vec2(d.x*6.,uTime*.1)))*a*a*.7*(.3+uPower);
        // moon
        vec3 md=normalize(vec3(-.55,.45,-.7)); float md2=dot(d,md);
        col+=vec3(.75,.8,1.)*smoothstep(.9965,.9985,md2)*1.4+vec3(.35,.4,.8)*pow(max(md2,0.),90.)*.35;
        col+=hz*uPulse*.12*(1.-smoothstep(0.,.5,h));
        vec3 wc=mix(vec3(.0,.38,.5),vec3(.0,.07,.17),smoothstep(-.2,.8,h))+vec3(.1,.45,.45)*pow(max(h,0.),3.)*(.6+.4*sin(uTime*.7+d.x*9.));
        col=mix(col,wc,uWater);
        vec3 sc=vec3(.008,.0,.03)+vec3(.35,.07,.55)*n2(d.xz*3.+uTime*.02)*n2(d.yx*5.)*1.4+vec3(star)*.9;
        col=mix(col,sc,uSpace);
        col+=vec3(.5,.55,1.)*uFlash*.45;
        gl_FragColor=vec4(col,1.);
      }`,
  });
  const s = new THREE.Mesh(new THREE.SphereGeometry(6000, 48, 24), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}

// ---------- particles (fire, sparks, fireworks) ----------
export class Particles {
  constructor(max, scale) {
    this.max = max; this.i = 0;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3); this.size = new Float32Array(max); this.alpha = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.age = new Float32Array(max).fill(1e9);
    this.grav = new Float32Array(max); this.s0 = new Float32Array(max);
    const g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1)); g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    this.uniforms = { uScale: { value: scale } };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: `attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float uScale;
        void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*uScale/-mv.z,160.); gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 vC; varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=1.-smoothstep(.0,1.,d); gl_FragColor=vec4(vC*vA*a*.85,1.); }`,
    }));
    this.points.frustumCulled = false;
  }
  emit(x, y, z, vx, vy, vz, life, r, g, b, size, grav = 30) {
    const i = this.i = (this.i + 1) % this.max, k = i * 3;
    this.pos[k] = x; this.pos[k + 1] = y; this.pos[k + 2] = z; this.vel[k] = vx; this.vel[k + 1] = vy; this.vel[k + 2] = vz;
    this.col[k] = r; this.col[k + 1] = g; this.col[k + 2] = b; this.life[i] = life; this.age[i] = 0; this.s0[i] = size; this.grav[i] = grav;
  }
  update(dt) {
    for (let i = 0; i < this.max; i++) {
      const a = this.age[i] += dt;
      if (a >= this.life[i]) { this.alpha[i] = 0; this.size[i] = 0; continue; }
      const k = i * 3, t = a / this.life[i];
      this.vel[k + 1] -= this.grav[i] * dt; const d = Math.pow(0.5, dt * 1.5);
      this.vel[k] *= d; this.vel[k + 2] *= d;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      this.alpha[i] = 1 - t * t; this.size[i] = this.s0[i] * (1 - 0.5 * t);
    }
    this.geo.attributes.position.needsUpdate = this.geo.attributes.color.needsUpdate = this.geo.attributes.size.needsUpdate = this.geo.attributes.alpha.needsUpdate = true;
  }
}

// ---------- crowd ----------
function makeCrowd(count, shared) {
  const body = new THREE.CapsuleGeometry(0.19, 0.42, 4, 10); body.scale(1.15, 1, 0.75); body.translate(0, 1.2, 0);
  const legG = new THREE.CapsuleGeometry(0.075, 0.62, 3, 6); const l1 = legG.clone(); l1.translate(0.1, 0.4, 0); const l2 = legG.clone(); l2.translate(-0.1, 0.4, 0);
  const armG = new THREE.CapsuleGeometry(0.055, 0.5, 3, 6);
  const a1 = armG.clone(); a1.rotateZ(0.45); a1.translate(0.3, 1.38, 0); const a2 = armG.clone(); a2.rotateZ(-0.45); a2.translate(-0.3, 1.38, 0);
  const merge = (gs) => {
    const pos = [], nor = [], idx = []; let o = 0;
    for (const g of gs) { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); } for (const i of g.index.array) idx.push(i + o); o += p.count; }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); m.setIndex(idx); return m;
  };
  const head = new THREE.SphereGeometry(0.14, 14, 10); head.translate(0, 1.72, 0);
  const inject = (mat) => {
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uBeats = shared.uBeats; sh.uniforms.uPower = shared.uPower;
      sh.vertexShader = 'uniform float uBeats; uniform float uPower;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        `#include <begin_vertex>
         float ph = fract(instanceMatrix[3].x*0.0137 + instanceMatrix[3].z*0.0211);
         float hop = pow(abs(sin(uBeats*3.14159265 + ph*2.4)),1.6);
         transformed.y += (0.05 + 0.5*uPower*hop) * (0.6 + 0.8*ph);`);
    };
  };
  const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.8 }), headMat = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const legMat = new THREE.MeshStandardMaterial({ roughness: 0.85 }); inject(bodyMat); inject(headMat); inject(legMat);
  const bm = new THREE.InstancedMesh(merge([body, a1, a2]), bodyMat, count), hm = new THREE.InstancedMesh(head, headMat, count), lm = new THREE.InstancedMesh(merge([l1, l2]), legMat, count);
  const M = new THREE.Matrix4(), c = new THREE.Color(), skins = [0xf0c8a0, 0xd9a577, 0xa8714a, 0x7a4b2e, 0xe6b894, 0x5b3a24];
  let placed = 0, tries = 0;
  while (placed < count && tries++ < count * 20) {
    const south = Math.random() < 0.78, ang = south ? (Math.random() - 0.5) * Math.PI * 1.55 + Math.PI / 2 : Math.random() * Math.PI * 2;
    const r = 215 + Math.pow(Math.random(), 0.62) * 640;
    const x = Math.cos(ang) * r, z = Math.sin(ang) * r;
    if (Math.hypot(x, z - 430) < 22) continue;                       // keep the spawn area open
    const sc = 0.9 + Math.random() * 0.25;
    M.makeScale(sc, sc, sc).setPosition(x, terrainHeight(x, z), z);
    bm.setMatrixAt(placed, M); hm.setMatrixAt(placed, M); lm.setMatrixAt(placed, M);
    bm.setColorAt(placed, c.setHSL(Math.random(), 0.55 + Math.random() * 0.4, 0.35 + Math.random() * 0.3));
    hm.setColorAt(placed, c.set(skins[Math.floor(Math.random() * skins.length)]));
    lm.setColorAt(placed, c.set([0x23262e, 0x2f4a78, 0x6b5a45, 0x1a1a1e, 0x4a4f5a][Math.floor(Math.random() * 5)]));
    placed++;
  }
  bm.count = hm.count = lm.count = placed; bm.instanceMatrix.needsUpdate = hm.instanceMatrix.needsUpdate = lm.instanceMatrix.needsUpdate = true;
  bm.frustumCulled = hm.frustumCulled = lm.frustumCulled = false;
  return [bm, hm, lm];
}

// ---------- screens ----------
function makeScreen(faceImg) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false });
  const draw = (L, time, label) => {
    const h = (time * 22) % 360, p = L.power, pulse = Math.exp(-L.b * 5);
    const bg = g.createLinearGradient(0, 0, 1024, 512); bg.addColorStop(0, `hsl(${h},90%,${18 + 20 * pulse}%)`); bg.addColorStop(1, `hsl(${(h + 90) % 360},90%,${12 + 14 * pulse}%)`);
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 48; i++) {                                    // equaliser bars
      const v = 0.12 + 0.88 * Math.abs(Math.sin(time * (2 + (i % 7) * 0.6) + i * 0.7)) * (0.25 + 0.75 * p);
      g.fillStyle = `hsla(${(h + i * 5) % 360},95%,60%,.85)`; g.fillRect(i * 21.3 + 2, 512 - v * 230, 17, v * 230);
    }
    if (faceImg) {
      g.save(); g.beginPath(); g.arc(512, 215, 120 + 18 * pulse, 0, 7); g.clip();
      g.drawImage(faceImg, 392 - 9 * pulse, 95 - 9 * pulse, 240 + 18 * pulse, 240 + 18 * pulse); g.restore();
      g.lineWidth = 8; g.strokeStyle = '#fff'; g.beginPath(); g.arc(512, 215, 120 + 18 * pulse, 0, 7); g.stroke();
    }
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '900 84px "Arial Black", Impact, sans-serif'; g.fillText('ASTRO-DUECK', 512, 98 - 4);
    g.font = '800 40px Arial, sans-serif'; g.fillText(label, 512, 478);
    tex.needsUpdate = true;
  };
  return { mat, draw };
}

// ---------- the whole place ----------
export function createEnvironment(scene, { faceImage, quality = 1, viewportHeight = 800, fov = 60 }) {
  const shared = { uBeats: { value: 0 }, uPower: { value: 0 } };
  const skyU = { uTime: { value: 0 }, uPower: { value: 0.3 }, uHue: { value: 0 }, uPulse: { value: 0 }, uWater: { value: 0 }, uSpace: { value: 0 }, uFlash: { value: 0 } };
  scene.fog = new THREE.FogExp2(0x2a1240, 0.00042);
  scene.background = new THREE.Color(0x0a0618);
  const sky = makeSky(skyU); scene.add(sky);

  const terrain = makeTerrain(); scene.add(terrain);
  const water = makeWater(skyU); scene.add(water);
  const wind = { value: 0 }; const nature = makeNature(quality, wind); nature.forEach(m => scene.add(m));

  // lights
  scene.add(new THREE.HemisphereLight(0x7a64d0, 0x1c1030, 0.5));
  const moon = new THREE.DirectionalLight(0xa9bcff, 0.55); moon.position.set(-300, 420, -450); scene.add(moon);
  const back = new THREE.DirectionalLight(0xff6a3d, 0.8); back.position.set(60, 90, -300); scene.add(back);
  const spotA = new THREE.SpotLight(0xff2bd6, 14, 0, 0.5, 1, 0); spotA.position.set(-220, 40, 340); spotA.target.position.set(0, 70, 0);
  const spotB = new THREE.SpotLight(0x25d4ff, 14, 0, 0.5, 1, 0); spotB.position.set(220, 40, 340); spotB.target.position.set(0, 70, 0);
  const spotC = new THREE.SpotLight(0xffffff, 6, 0, 0.35, 1, 0); spotC.position.set(0, 12, 380); spotC.target.position.set(0, 90, 0);
  scene.add(spotA, spotB, spotC, spotA.target, spotB.target, spotC.target);

  // stage
  const stage = new THREE.Group(); scene.add(stage);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(STAGE_R, STAGE_R + 6, STAGE_H, 96), new THREE.MeshStandardMaterial({ color: 0x141018, metalness: 0.85, roughness: 0.28 }));
  base.position.y = STAGE_H / 2 - 0.2; stage.add(base);
  const ringMats = [];
  for (const [r, w] of [[STAGE_R - 1, 1.6], [STAGE_R - 18, 1.1], [STAGE_R - 40, 0.9], [STAGE_R - 62, 0.7]]) {
    const m = new THREE.MeshBasicMaterial({ color: 0xff3bd0, toneMapped: false, fog: false });
    const t = new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, 128), m); t.rotation.x = Math.PI / 2; t.position.y = STAGE_H - 0.1; stage.add(t); ringMats.push(m);
  }
  // pulse floor around the stage
  const floorU = { uTime: { value: 0 }, uWave: { value: 9 }, uColor: { value: new THREE.Color(1, 0.2, 0.8) }, uPower: { value: 0.3 } };
  const floor = new THREE.Mesh(new THREE.CircleGeometry(ARENA_R, 128), new THREE.ShaderMaterial({
    uniforms: floorU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: 'varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vP; uniform float uTime,uWave,uPower; uniform vec3 uColor;
      void main(){ float r=length(vP); float ang=atan(vP.y,vP.x);
        float rings=smoothstep(.0,.05,abs(fract(r/55.-uTime*.05)-.5)-.45);
        float spokes=smoothstep(.0,.03,abs(fract(ang*24./6.2831)-.5)-.47)*smoothstep(110.,260.,r);
        float wave=(1.-smoothstep(0.,26.,abs(r-uWave*520.)))*(1.-smoothstep(.2,1.,uWave))*1.6;
        float fade=(1.-smoothstep(300.,${ARENA_R}.,r))*smoothstep(90.,150.,r);
        gl_FragColor=vec4(uColor*((rings*.18+spokes*.12)*(.4+uPower)+wave)*fade,1.); }`,
  }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.35; scene.add(floor);

  // laser beams, shot from the rim of the stage (no tower pillars blocking the view of the giant)
  const N = 20, towers = [], beams = [];
  for (let i = 0; i < N; i++) {
    const ang = (i / N) * Math.PI * 2, x = Math.cos(ang) * 140, z = Math.sin(ang) * 140;
    const bm = new THREE.MeshBasicMaterial({ color: 0xff3bd0, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.55, 2600, 6, 1, true).translate(0, 1300, 0), bm);
    beam.position.set(x * 0.68, STAGE_H, z * 0.68); beam.frustumCulled = false; scene.add(beam);
    towers.push({ x, z, cm: { color: new THREE.Color() } }); beams.push({ beam, bm, i });
  }

  // planet with rings
  const pc = document.createElement('canvas'); pc.width = 512; pc.height = 256; const pg = pc.getContext('2d');
  for (let y = 0; y < 256; y++) { pg.fillStyle = `hsl(${(330 + 28 * Math.sin(y * 0.09) + 20 * Math.sin(y * 0.31)) % 360},70%,${42 + 14 * Math.sin(y * 0.17)}%)`; pg.fillRect(0, y, 512, 1); }
  const planetTex = new THREE.CanvasTexture(pc); planetTex.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Group(); planet.position.set(620, 520, -2300);
  planet.add(new THREE.Mesh(new THREE.SphereGeometry(420, 64, 48), new THREE.MeshStandardMaterial({ map: planetTex, roughness: 0.9, emissive: 0x2a0a30, emissiveMap: planetTex, emissiveIntensity: 0.7, fog: false })));
  const ring = new THREE.Mesh(new THREE.RingGeometry(560, 900, 128, 1), new THREE.MeshBasicMaterial({ color: 0xffb3ec, transparent: true, opacity: 0.4, side: THREE.DoubleSide, fog: false, depthWrite: false }));
  ring.rotation.x = Math.PI / 2 - 0.35; ring.rotation.y = 0.3; planet.add(ring); scene.add(planet);

  // screens
  const scr = makeScreen(faceImage), screens = [], screenParts = [];
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 130), scr.mat); m.position.set(s * 330, 78, 40); m.rotation.y = -s * 0.5; scene.add(m); screenParts.push(m);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(268, 138, 4), new THREE.MeshStandardMaterial({ color: 0x0f0d14, metalness: 0.8, roughness: 0.4 })); fr.position.copy(m.position); fr.rotation.copy(m.rotation); fr.translateZ(-3); scene.add(fr); screenParts.push(fr);
    for (const dx of [-100, 100]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(8, 20, 8), fr.material); leg.position.set(m.position.x, 6, m.position.z); leg.translateX(dx); scene.add(leg); screenParts.push(leg); }
    screens.push(m);
  }

  // crowd and particles
  const crowd = makeCrowd(Math.round(5200 * quality), shared); crowd.forEach(c => scene.add(c));
  const pScale = viewportHeight / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
  const fx = new Particles(Math.round(14000 * Math.min(1, quality + 0.3)), pScale); scene.add(fx.points);

  const tmp = new THREE.Color();
  let lastBeat = -1, frame = 0;
  const hueOf = (t, k) => tmp.setHSL(((t * 0.03 + k) % 1 + 1) % 1, 1, 0.55);
  const col = new THREE.Color();

  function update(dt, L, time, camera, giant) {
    frame++;
    const p = L.power, pulse = Math.exp(-L.b * 6), id = L.sec.id, drop = id.startsWith('drop');
    shared.uBeats.value = L.beats; shared.uPower.value = p * (id === 'intro' ? 0.2 : 1);
    skyU.uTime.value = time; skyU.uPower.value = p; skyU.uHue.value = drop ? 0.5 + 0.5 * Math.sin(time * 0.2) : (id === 'bridge' ? 0.8 : 0.1 + 0.1 * p); skyU.uPulse.value = pulse * p;
    floorU.uTime.value = time; floorU.uWave.value = Math.min(9, L.b * (BEAT) * 1.2 + (drop ? 0 : 5)); floorU.uPower.value = p;
    floorU.uColor.value.copy(hueOf(time, 0.85));
    ringMats.forEach((m, i) => m.color.copy(hueOf(time * 2, i * 0.08)).multiplyScalar(1.2 + 2.2 * pulse * p));
    sky.position.copy(camera.position); wind.value = time; water.material.uniforms.uGlow.value.copy(hueOf(time, 0.85));

    // lights follow the music
    spotA.color.copy(hueOf(time, 0.9)); spotB.color.copy(hueOf(time, 0.4));
    spotA.intensity = spotB.intensity = 1.2 + 5 * p * (0.5 + 0.5 * pulse); spotC.intensity = 0.8 + 2.2 * pulse * p;
    back.intensity = 0.5 + 1.0 * p * pulse;

    // laser beams
    for (const { beam, bm, i } of beams) {
      const on = id === 'intro' ? (i % 5 === 0 && L.secT > 0.5) : id === 'outro' ? i % 4 === 0 : id === 'bridge' ? i % 2 === 0 : i % 4 !== 3;
      beam.visible = on; if (!on) continue;
      const a = time * (drop ? 0.9 : 0.35) * (i % 2 ? 1 : -1) + i * 1.7, e = 0.45 + 0.45 * Math.sin(time * (drop ? 1.7 : 0.6) + i * 0.8);
      const d = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e) * 0.9 + 0.35).normalize();
      beam.quaternion.setFromUnitVectors(UP, d);
      bm.color.copy(hueOf(time * 1.5, i / N)); bm.opacity = (0.06 + 0.13 * p) * (drop ? 0.7 + 0.5 * pulse : 1);
      towers[i].cm.color.copy(bm.color).multiplyScalar(1.5 + 2 * pulse);
    }

    // planet
    planet.rotation.y = time * 0.01;

    // screens
    if (frame % 3 === 0) scr.draw(L, time, L.sec.label);

    // fire and fireworks, one decision per beat so every player sees the same ones
    const beat = L.beat + L.cycle * 1000;
    if (beat !== lastBeat) {
      lastBeat = beat;
      const hit = drop && true, build = id.startsWith('build') && L.secT > 0.5;
      if (hit || build || (id === 'outro' && L.secBar > 5)) {
        for (let i = 0; i < N; i += (drop ? 2 : 4)) {
          const t = towers[i], a = Math.atan2(t.z, t.x);
          for (let k = 0; k < (drop ? 7 : 3); k++) fx.emit(t.x * 0.74, 6, t.z * 0.74, (Math.random() - 0.5) * 14, 110 + Math.random() * 90, (Math.random() - 0.5) * 14, 1.2 + Math.random() * 1.1, 0.7, 0.3 + Math.random() * 0.2, 0.06, 4.5, 25);
        }
      }
      const fwChance = drop ? 0.55 : id === 'outro' ? 0.5 : 0.08;
      if (hash(beat * 1.31) < fwChance || (drop && L.secBar === 0 && L.beat % 4 === 0)) {
        const a = hash(beat * 2.7) * Math.PI * 2, r = 250 + hash(beat * 5.1) * 500;
        const cx = Math.cos(a) * r, cz = -Math.abs(Math.sin(a)) * r - 80, cy = 150 + hash(beat * 9.1) * 260;
        const c = hueOf(0, hash(beat * 3.3)); const n = 170;
        for (let k = 0; k < n; k++) {
          const u = Math.random() * 2 - 1, th = Math.random() * 6.283, s = Math.sqrt(1 - u * u), sp = 70 + Math.random() * 50;
          fx.emit(cx, cy, cz, s * Math.cos(th) * sp, u * sp, s * Math.sin(th) * sp, 2.2 + Math.random() * 1.2, c.r * 1.3, c.g * 1.3, c.b * 1.3, 7, 30);
        }
      }
    }
    // embers around the giant while it's going hard
    if (p > 0.5) for (let k = 0; k < 2; k++) fx.emit((Math.random() - 0.5) * 160, 8, (Math.random() - 0.5) * 160, 0, 30 + Math.random() * 30, 0, 3, 1, 0.5, 0.2, 2.5, -5);
    fx.update(dt);
  }

  const fogNeon = new THREE.Color(0x2a1240), fogWater = new THREE.Color(0x06506a), fogSpace = new THREE.Color(0x020006);
  function applyTheme(s) {                                           // s: { water, space } 0..1
    skyU.uWater.value = s.water; skyU.uSpace.value = s.space;
    scene.fog.color.copy(fogNeon).lerp(fogWater, s.water).lerp(fogSpace, s.space);
    scene.fog.density = 0.00042 + 0.0019 * s.water - 0.00037 * s.space;
    terrain.visible = water.visible = s.space < 0.995; nature.forEach(m => { m.visible = s.space < 0.995; }); crowd.forEach(c => { c.visible = s.space < 0.995; }); screenParts.forEach(m => { m.visible = s.space < 0.6; });
  }
  // lift-off: the island drops away under the stage (the stage and the giant stay put)
  const sinkers = [terrain, water, ...nature, ...crowd], sinkBase = sinkers.map(o => o.position.y);
  function sink(sp) { const d = sp * sp * 900; sinkers.forEach((o, i) => { o.position.y = sinkBase[i] - d; }); }
  return { update, applyTheme, sink, skyU, fx, terrain, shared, setSize(h) { fx.uniforms.uScale.value = h / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2)); } };
}
