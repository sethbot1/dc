// Show overhaul: the giant's glow, the sky set pieces, stage pyro and the scene transitions.
// Everything is driven by the show position (L) and the vfx state (vs), so it stays in step with the music for everyone.
import * as THREE from '../vendor/three/three.module.js';
import { hash, smooth, SECTIONS, hitsBetween } from './show.js';
import { terrainHeight } from './environment.js';

const ADD = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false };
const hsl = (h, s, l) => new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);

// ---------- rim light on a rig's materials (fresnel, pushed by the bass) ----------
export function addRim(rigRoot, uniforms) {
  rigRoot.traverse(o => {
    if (!o.isMesh || !o.material || !o.material.isMeshStandardMaterial) return;
    const m = o.material;
    m.onBeforeCompile = sh => {
      sh.uniforms.uRim = uniforms.uRim; sh.uniforms.uRimPow = uniforms.uRimPow;
      sh.fragmentShader = 'uniform vec3 uRim; uniform float uRimPow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n  { float fr = 1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0); totalEmissiveRadiance += uRim * pow(fr, uRimPow); }');
    };
    m.customProgramCacheKey = () => 'rim';
    m.needsUpdate = true;
  });
}

function radialTex(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function planetTex(seed, hue) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  for (let y = 0; y < 256; y++) {
    const v = Math.sin(y * (0.05 + hash(seed) * 0.1)) * 0.5 + Math.sin(y * 0.23 + seed) * 0.3 + Math.sin(y * 0.71 + seed * 3) * 0.2;
    g.fillStyle = `hsl(${(hue + 30 * v) % 360},${55 + 25 * hash(seed + 1)}%,${35 + 20 * v}%)`; g.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 40; i++) { g.fillStyle = `hsla(${hue + 40},70%,${50 + hash(seed + i) * 30}%,.25)`; g.beginPath(); g.ellipse(hash(seed * 3 + i) * 512, hash(seed * 5 + i) * 256, 10 + hash(i + seed) * 60, 3 + hash(i * 2 + seed) * 10, 0, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createOverhaul(scene, { fx, camera, giant, env, vfx }) {
  const root = new THREE.Group(); scene.add(root);
  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

  // ---------- giant: rim light + backlight aura ----------
  const rimU = { uRim: { value: new THREE.Color(0, 0, 0) }, uRimPow: { value: 2.6 } };
  addRim(giant.root, rimU);
  const auraTex = radialTex([[0, 'rgba(255,255,255,1)'], [0.18, 'rgba(255,255,255,.55)'], [0.45, 'rgba(255,255,255,.14)'], [1, 'rgba(255,255,255,0)']]);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: auraTex, color: 0xff4fd8, opacity: 0, ...ADD, depthTest: true })); aura.scale.set(420, 520, 1); root.add(aura);
  const aura2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: auraTex, color: 0x5cf0ff, opacity: 0, ...ADD })); aura2.scale.set(260, 330, 1); root.add(aura2);
  const hands = giant.B ? [giant.B('LeftHand'), giant.B('RightHand')] : [];
  const lastHand = [new THREE.Vector3(), new THREE.Vector3()];

  // ---------- volumetric light shafts from behind the stage ----------
  const shaftU = { uTime: { value: 0 } };
  const shaftGeo = new THREE.ConeGeometry(120, 1800, 32, 1, true).translate(0, -900, 0).rotateX(Math.PI);  // apex at the origin, opening up
  const shafts = [];
  for (let i = 0; i < 5; i++) {
    const m = new THREE.ShaderMaterial({
      ...ADD, side: THREE.FrontSide, uniforms: { uCol: { value: new THREE.Color() }, uA: { value: 0 }, uTime: shaftU.uTime },
      vertexShader: 'varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY=-position.y/1800.; vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 uCol; uniform float uA,uTime; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge=pow(abs(dot(vN,vV)),1.6); float fall=(1.-smoothstep(.0,1.,vY))*smoothstep(0.,.03,vY); float dust=.75+.25*sin(vY*40.-uTime*2.); gl_FragColor=vec4(uCol*edge*fall*dust*uA,1.); }',
    });
    const s = new THREE.Mesh(shaftGeo, m); s.frustumCulled = false; s.position.set((i - 2) * 70, 2, -150 - Math.abs(i - 2) * 25); root.add(s); shafts.push(s);
  }

  // ---------- drifting planets, a nebula sheet and a black hole for the space part ----------
  const space = new THREE.Group(); root.add(space); space.visible = false;
  const planets = [];
  for (let i = 0; i < 4; i++) {
    const tex = planetTex(i * 13.7 + 2, [190, 20, 280, 120][i]);
    const r = [260, 140, 420, 90][i];
    const p = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.9, fog: false }));
    const g = new THREE.Group(); g.add(p);
    if (i === 0 || i === 2) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r * 1.35, r * 2.1, 96), new THREE.MeshBasicMaterial({ color: hsl(i * 0.17 + 0.55, 0.8, 0.7), transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, fog: false }));
      ring.rotation.x = Math.PI / 2 - 0.4; g.add(ring);
    }
    g.userData = { a0: i * 1.7 + 0.6, rad: 1500 + i * 450, h: 250 + i * 260, sp: 0.012 + i * 0.006, spin: 0.05 + i * 0.03 };
    space.add(g); planets.push(g);
  }
  const holeU = { uTime: { value: 0 }, uA: { value: 0 }, uBass: { value: 0 } };
  const hole = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1800), new THREE.ShaderMaterial({
    ...ADD, blending: THREE.NormalBlending, uniforms: holeU,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uTime,uA,uBass;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=(vUv-.5)*2.; float r=length(p), a=atan(p.y,p.x);
        float sw=a+3.5/(r+.15)-uTime*.6;
        float disk=n(vec2(sw*3.,r*9.-uTime))*.6+n(vec2(sw*7.,r*21.))*.4;
        float ring=smoothstep(.22,.3,r)*(1.-smoothstep(.3,.95,r));
        vec3 hot=mix(vec3(1.,.55,.15),vec3(.9,.3,1.),smoothstep(.3,.8,r));
        vec3 col=hot*disk*ring*(1.6+1.4*uBass);
        float horizon=smoothstep(.25,.21,r);             // the black centre
        float glow=exp(-abs(r-.24)*40.)*2.5;              // photon ring
        col+=vec3(1.,.85,.6)*glow;
        float alpha=max(max(ring*disk, horizon), min(1.,glow))*uA*(1.-smoothstep(.85,1.,r));
        gl_FragColor=vec4(col*(1.-horizon),alpha); }`,
  }));
  hole.position.set(0, 520, -1500); hole.frustumCulled = false; space.add(hole);

  // ---------- rising flood for the dive into the water section ----------
  const floodU = { uTime: { value: 0 }, uA: { value: 0 } };
  const flood = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, uniforms: floodU,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `varying vec3 vW; uniform float uTime,uA;
      void main(){ vec2 p=vW.xz*.01; float c=sin(p.x*3.+uTime*1.3)*sin(p.y*2.7-uTime)+sin((p.x+p.y)*5.+uTime*2.)*.5;
        float caust=pow(abs(c),.35);
        vec3 col=mix(vec3(.0,.35,.5),vec3(.4,1.,1.),smoothstep(.6,1.,caust));
        float fade=1.-smoothstep(1500.,3000.,length(vW.xz));
        gl_FragColor=vec4(col,(.45+.35*smoothstep(.7,1.,caust))*uA*fade); }`,
  }));
  flood.frustumCulled = false; flood.visible = false; root.add(flood);

  // ---------- falling island chunks when we lift off ----------
  const rockGeo = new THREE.DodecahedronGeometry(1, 0), rockMat = new THREE.MeshStandardMaterial({ color: 0x3b2f3a, roughness: 0.95, emissive: 0xff3b8a, emissiveIntensity: 0.0 });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 160); rocks.frustumCulled = false; rocks.visible = false; root.add(rocks);
  const rockData = []; for (let i = 0; i < 160; i++) { const a = hash(i * 1.3) * 6.283, r = 160 + hash(i * 2.1) * 900; rockData.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, s: 6 + hash(i * 3.7) * 34, d: hash(i * 5.9), rx: hash(i) * 6, ry: hash(i + 9) * 6 }); }
  const dm = new THREE.Object3D();

  // ---------- world on fire: hundreds of flames across the whole map during the 'inferno' sections ----------
  const FIRE_N = 420;
  const fireM = new THREE.ShaderMaterial({
    ...ADD, side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uA: { value: 0 } },
    vertexShader: `attribute float aSeed; varying vec2 vUv; varying float vSeed; varying float vD; uniform float uT;
      void main(){ vUv=uv; vSeed=aSeed; vec3 p=position; p.x+=sin(uT*3.+aSeed*20.+p.y*.03)*p.y*.08;
        vec4 wp=instanceMatrix*vec4(p,1.); vec4 mv=modelViewMatrix*wp; vD=-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying vec2 vUv; varying float vSeed; varying float vD; uniform float uT,uA;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 uv=vUv; float x=(uv.x-.5)*2.;
        float fl=n(vec2(uv.x*4.+vSeed*9.,uv.y*3.-uT*2.6-vSeed*5.))*.6+n(vec2(uv.x*9.,uv.y*7.-uT*4.3))*.4;
        float shape=(1.-uv.y)*(1.-uv.y*.35)-abs(x)*(1.15-uv.y*.4)+fl*.55-.38;
        float a=smoothstep(0.,.35,shape)*uA*smoothstep(80.,320.,vD); if(a<.003) discard;
        vec3 c=mix(vec3(.9,.12,.01),vec3(1.,.55,.12),smoothstep(.15,.7,shape)); c=mix(c,vec3(1.,.85,.5),smoothstep(.85,1.2,shape));
        gl_FragColor=vec4(c*a*.55,1.); }`,
  });
  const fireG = new THREE.PlaneGeometry(1, 1, 1, 6).translate(0, 0.5, 0);
  const seeds = new Float32Array(FIRE_N * 2); for (let i = 0; i < FIRE_N * 2; i++) seeds[i] = hash(i * 1.37 + 9);
  fireG.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  const fire = new THREE.InstancedMesh(fireG, fireM, FIRE_N * 2); fire.frustumCulled = false; fire.visible = false;
  const firePos = [];
  { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), ps = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < FIRE_N; i++) {
      // a ring of fire around the arena plus flames scattered over every hill out to the edge of the map
      const ring = i < 90, a = ring ? (i / 90) * 6.2832 + hash(i) * 0.05 : hash(i * 3.1) * 6.2832;
      const r = ring ? 560 + hash(i * 5.3) * 40 : 180 + Math.sqrt(hash(i * 7.7)) * 1250;
      const x = Math.cos(a) * r, z = Math.sin(a) * r; if (!ring && Math.abs(x) < 170 && z > -80 && z < 600) { firePos.push(null); continue; }   // keep the crowd and stage clear
      const hgt = ring ? 110 + hash(i * 2.2) * 90 : 45 + hash(i * 4.4) * 120, w = hgt * (0.55 + hash(i * 6.6) * 0.3);
      firePos.push([x, terrainHeight(x, z) - 3, z, hgt]);
      for (let k = 0; k < 2; k++) { q.setFromAxisAngle(Y, a + k * Math.PI / 2); ps.set(x, terrainHeight(x, z) - 3, z); sc.set(w, hgt, 1); m.compose(ps, q, sc); fire.setMatrixAt(i * 2 + k, m); }
    }
    for (let i = 0; i < FIRE_N; i++) if (!firePos[i]) { m.makeScale(0, 0, 0); fire.setMatrixAt(i * 2, m); fire.setMatrixAt(i * 2 + 1, m); }
  }
  root.add(fire);
  const fireLight = new THREE.PointLight(0xff5a1a, 0, 2600, 1.2); fireLight.position.set(0, 120, 300); root.add(fireLight);
  let fireA = 0;

  // ---------- impact: a pillar of light slams down from the sky onto the giant ----------
  const pillarM = new THREE.ShaderMaterial({
    ...ADD, side: THREE.DoubleSide, uniforms: { uA: { value: 0 }, uCol: { value: new THREE.Color(1, 0.6, 1) }, uT: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 vUv; uniform float uA,uT; uniform vec3 uCol; void main(){ float edge=pow(sin(vUv.x*3.14159),2.); float streak=.75+.25*sin(vUv.y*60.-uT*40.); gl_FragColor=vec4((uCol+vec3(.6))*edge*streak*uA,1.); }',
  });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(60, 60, 3000, 32, 1, true).translate(0, 1500, 0), pillarM); pillar.frustumCulled = false; pillar.visible = false; root.add(pillar);
  let impactT = -1;
  function bigImpact() {
    impactT = 0;
    if (vfx) { vfx.shockwave(new THREE.Vector3(giant.root.position.x, 8, giant.root.position.z), 0xffffff); setTimeout(() => vfx.shockwave(new THREE.Vector3(0, 8, 0), 0xff4fd8), 180); setTimeout(() => vfx.shockwave(new THREE.Vector3(0, 8, 0), 0x5cf0ff), 380); vfx.meteorShower(12); vfx.fireworks(); setTimeout(() => vfx.fireworks(), 700); const st = vfx.state; st.kick = 1; st.rgb = 1; st.flash = Math.max(st.flash, 0.55); st.laserBurst = 1; st.shake = Math.max(st.shake, 1.2); }
    out.dolly = 1;
  }

  // ---------- stage pyro: confetti cannons and flame jets on the rim ----------
  const cannons = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; cannons.push([Math.cos(a) * 92, Math.sin(a) * 92]); }
  function confetti(n = 60) {
    for (const [cx, cz] of cannons) for (let k = 0; k < n / 6; k++) {
      const c = hsl(Math.random(), 1, 0.6), sp = 120 + Math.random() * 140;
      fx.emit(cx, 8, cz, cx * 0.25 + (Math.random() - 0.5) * 70, sp, cz * 0.25 + (Math.random() - 0.5) * 70, 3 + Math.random() * 2, c.r * 1.4, c.g * 1.4, c.b * 1.4, 2.6 + Math.random() * 2, 45);
    }
  }
  function flameJets(every = 2) {
    for (let i = 0; i < cannons.length; i += every) { const [cx, cz] = cannons[i]; for (let k = 0; k < 14; k++) fx.emit(cx, 6, cz, (Math.random() - 0.5) * 12, 160 + Math.random() * 110, (Math.random() - 0.5) * 12, 0.7 + Math.random() * 0.5, 1.6, 0.55 + Math.random() * 0.3, 0.1, 9 + Math.random() * 5, -20); }
  }

  let lastT = 0, lastBeatKey = -1, lastSi = -1;
  const sectionStarts = SECTIONS.map(s => s.t0);
  const out = { black: 0, whip: 0, dolly: 0 };

  function update(dt, L, t, vs) {
    const sec = L.sec, tags = sec.fx || [], drop = sec.id.startsWith('drop'), p = L.power;
    const beatKey = L.beat + L.cycle * 100000, newBeat = beatKey !== lastBeatKey; lastBeatKey = beatKey;
    const prevC = L.t - Math.min(0.5, Math.max(0, t - lastT)); lastT = t;
    const hit = L.song ? hitsBetween(prevC, L.t) > 0 : (drop && newBeat && L.beat % 4 === 0);

    // world on fire
    const wantFire = tags.includes('inferno') ? 1 : 0; fireA += (wantFire - fireA) * (1 - Math.exp(-dt * (wantFire ? 1.2 : 0.8)));
    fire.visible = fireA > 0.01 && vs.space < 0.5 && vs.water < 0.5; fireM.uniforms.uT.value = t; fireM.uniforms.uA.value = fireA * (0.7 + 0.3 * L.bass);
    fireLight.intensity = fire.visible ? fireA * (1.2 + 0.8 * L.bass) * 1e3 : 0;
    if (fire.visible && Math.random() < fireA * 0.9) for (let k = 0; k < 6; k++) { const f = firePos[(Math.random() * FIRE_N) | 0]; if (f) fx.emit(f[0] + (Math.random() - 0.5) * 30, f[1] + f[3] * (0.5 + Math.random() * 0.6), f[2] + (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30, 40 + Math.random() * 60, (Math.random() - 0.5) * 30, 1.5 + Math.random(), 1.0, 0.4, 0.1, 3.5, 10); }
    if (fire.visible && hit) for (let k = 0; k < 8; k++) { const f = firePos[(Math.random() * FIRE_N) | 0]; if (f) for (let j = 0; j < 10; j++) fx.emit(f[0], f[1] + 10, f[2], (Math.random() - 0.5) * 60, 160 + Math.random() * 200, (Math.random() - 0.5) * 60, 1.2 + Math.random() * 0.6, 1.1, 0.45, 0.12, 6, -60); }

    // giant glow: rim colour cycles with the show, flares on the beat and the bass
    giant.j.head.getWorldPosition(tmp);
    const hue = (t * 0.04 + (vs.space > 0.5 ? 0.55 : vs.water > 0.5 ? 0.45 : 0.85)) % 1;
    const rimI = Math.min(1.6, (0.25 + 0.6 * p) * (0.6 + 0.4 * L.bass) + 0.5 * Math.exp(-L.b * 7) * (drop ? 1 : 0.3) + 0.7 * (vs.kick || 0));
    rimU.uRim.value.copy(hsl(hue, 1, 0.55)).multiplyScalar(rimI);
    camera.getWorldDirection(tmp2); aura.position.set(giant.root.position.x, tmp.y - 70, giant.root.position.z).addScaledVector(tmp2, 90);   // just behind the giant from the camera's view
    aura.material.color.copy(hsl(hue, 1, 0.5)); const near = smooth((camera.position.distanceTo(aura.position) - 250) / 350);   // a close camera would sit inside the glow
    aura.material.opacity = near * Math.min(0.45, 0.06 + 0.25 * p * (0.4 + 0.6 * L.bass) + 0.15 * (vs.kick || 0));
    const as = 1 + 0.12 * L.bass + 0.15 * (vs.kick || 0); aura.scale.set(420 * as, 520 * as, 1);
    aura2.position.copy(aura.position).setY(tmp.y - 40); aura2.material.color.copy(hsl(hue + 0.5, 1, 0.55)); aura2.material.opacity = near * Math.min(0.3, 0.05 + 0.2 * L.hi * p);

    // energy trails off the hands on the high-energy parts
    if (hands.length && p > 0.6) for (let i = 0; i < 2; i++) {
      hands[i].getWorldPosition(tmp2);
      const v = tmp2.distanceTo(lastHand[i]) / Math.max(dt, 1e-3); const n = Math.min(6, Math.floor(v / 35) + (drop ? 1 : 0));
      const c = hsl(hue + i * 0.3, 1, 0.6);
      for (let k = 0; k < n; k++) { const f = k / Math.max(1, n); fx.emit(lastHand[i].x + (tmp2.x - lastHand[i].x) * f, lastHand[i].y + (tmp2.y - lastHand[i].y) * f, lastHand[i].z + (tmp2.z - lastHand[i].z) * f, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, 0.45 + Math.random() * 0.3, c.r * 1.1, c.g * 1.1, c.b * 1.1, 3.5, -4); }
      lastHand[i].copy(tmp2);
    } else if (hands.length) for (let i = 0; i < 2; i++) hands[i].getWorldPosition(lastHand[i]);

    // light shafts: wide fans behind the stage, sweeping in time, strongest on the drops
    shaftU.uTime.value = t;
    const shaftA = (vs.space > 0.6 ? 0.15 : 0.35) * (0.25 + 0.75 * p) * (drop ? 1 : 0.6) * (1 - 0.7 * vs.water);
    shafts.forEach((s, i) => {
      const k = i - 2, sw = Math.sin(t * (drop ? 0.9 : 0.35) + i * 0.6) * 0.35;
      tmp.set(Math.sin(k * 0.22 + sw), 1, -0.25 + 0.15 * Math.cos(t * 0.5 + i)).normalize();
      s.quaternion.setFromUnitVectors(UP, tmp);
      s.material.uniforms.uCol.value.copy(hsl(hue + k * 0.06, 1, 0.55));
      s.material.uniforms.uA.value = shaftA * (0.6 + 0.4 * Math.exp(-((L.beat + i) % 4 === 0 ? L.b : 1) * 5));
    });

    // space set pieces
    space.visible = vs.space > 0.05;
    if (space.visible) {
      for (const g of planets) { const u = g.userData, a = u.a0 + t * u.sp; g.position.set(Math.cos(a) * u.rad, u.h + Math.sin(t * 0.05 + u.a0) * 60, Math.sin(a) * u.rad * 0.6 - 900); g.children[0].rotation.y = t * u.spin; }
      const wantHole = tags.includes('warp') || tags.includes('lasers') || sec.label === 'ZERO G' ? 1 : 0.4;
      holeU.uTime.value = t; holeU.uBass.value = L.bass; holeU.uA.value = vs.space * wantHole;
      hole.lookAt(camera.position);
    }

    // island breaks away and falls when the show lifts off into space
    const sp = vs.space;
    rocks.visible = sp > 0.02 && sp < 0.995;
    if (rocks.visible) {
      for (let i = 0; i < rockData.length; i++) { const r = rockData[i], f = smooth((sp - r.d * 0.4) / 0.6);
        dm.position.set(r.x, -20 - f * 900 + (1 - f) * 0, r.z); dm.rotation.set(r.rx + f * 4, r.ry + f * 3, 0); dm.scale.setScalar(r.s * (0.3 + f)); dm.updateMatrix(); rocks.setMatrixAt(i, dm.matrix); }
      rocks.instanceMatrix.needsUpdate = true; rockMat.emissiveIntensity = 0.6 * sp;
      if (Math.random() < 0.5) for (let k = 0; k < 6; k++) { const a = Math.random() * 6.28, r = 150 + Math.random() * 700; fx.emit(Math.cos(a) * r, 2, Math.sin(a) * r, 0, -40 - Math.random() * 80, 0, 2, 1, 0.4, 0.8, 5, 60); }
    }
    env.sink && env.sink(sp);

    // the flood: a glowing water surface rises past the camera going in, and drops away coming out
    const w = vs.water; flood.visible = w > 0.01 && w < 0.99;
    if (flood.visible) { floodU.uTime.value = t; floodU.uA.value = 1; flood.position.y = -5 + w * 700; }

    // pyro: cannons and flame jets on drop starts, measured hits and downbeats
    if (L.si !== lastSi) { if (lastSi >= 0 && drop) { confetti(120); flameJets(1); if (tags.includes('impact') && L.t - sec.t0 < 1) { bigImpact(); confetti(240); } } lastSi = L.si; }
    if (impactT >= 0) {
      impactT += dt; const a = impactT < 0.08 ? impactT / 0.08 : Math.max(0, 1 - (impactT - 0.08) / 1.6);
      pillar.visible = a > 0.01; pillar.position.set(giant.root.position.x, 0, giant.root.position.z); pillarM.uniforms.uA.value = a * 1.4; pillarM.uniforms.uT.value = t;
      pillar.scale.set(1 + impactT * 1.5, 1, 1 + impactT * 1.5); pillarM.uniforms.uCol.value.copy(hsl(hue, 1, 0.6));
      if (impactT > 2) { impactT = -1; pillar.visible = false; }
    }
    if (hit && p > 0.5) { flameJets(drop ? 1 : 3); if (drop) confetti(36); }
    if (newBeat && drop && L.beat % 4 === 0) flameJets(4);
    if (newBeat && tags.includes('finale')) confetti(30);

    // blackout: the last two beats before a big drop go dark, then the drop slams in
    let black = 0;
    const next = SECTIONS[(L.si + 1) % SECTIONS.length];
    if (next && next.id.startsWith('drop') && next.power >= 1 && (next.clones || next.storm >= 1 || (next.fx || []).includes('finale') || (next.fx || []).includes('impact'))) {
      const tl = next.t0 - L.t; if (tl > 0 && tl < 1.6) black = smooth(1 - (tl - 0.15) / 1.0);
    }
    out.black = black;
    // whip-pan smear after a cut (set by the camera) and dolly-zoom on the biggest hit
    out.whip *= Math.exp(-dt * 14);
    if (hit && tags.includes('finale')) out.dolly = 1; out.dolly *= Math.exp(-dt * 1.5);
    void sectionStarts;
    return out;
  }
  return { update, confetti, flameJets, rimU, out };
}
