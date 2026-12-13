// Show effects and scene changes, modelled on the Astronomical event: neon island, fire clones, an underwater
// section with jellyfish, then space.
import * as THREE from '../vendor/three/three.module.js';
import { hash, smooth, hitsBetween, SECTIONS } from './show.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- one lightning bolt: jagged main channel + branches, as thin glowing prisms ----------
function boltGeometry(a, b, seed, width) {
  const segs = [];
  const rnd = (n) => hash(seed * 7.13 + n * 3.77) - 0.5;
  let k = 0;
  const jag = (p0, p1, depth, w) => {
    const pts = [p0.clone(), p1.clone()];
    const len = p0.distanceTo(p1);
    for (let it = 0; it < 6; it++) {                         // midpoint displacement
      const out = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const m = pts[i].clone().lerp(pts[i + 1], 0.5), d = pts[i].distanceTo(pts[i + 1]) * 0.34;
        m.add(V(rnd(k++) * d, rnd(k++) * d * 0.5, rnd(k++) * d));
        out.push(m, pts[i + 1]);
      }
      pts.length = 0; pts.push(...out);
    }
    for (let i = 0; i < pts.length - 1; i++) segs.push([pts[i], pts[i + 1], w]);
    if (depth < 2) for (let i = 4; i < pts.length - 6; i += 5 + Math.floor((rnd(k++) + 0.5) * 6)) {
      if (rnd(k++) + 0.5 < 0.55) {
        const dir = V(rnd(k++) * 2, -0.55 - Math.abs(rnd(k++)), rnd(k++) * 2).normalize().multiplyScalar(len * (0.12 + (rnd(k++) + 0.5) * 0.2));
        jag(pts[i], pts[i].clone().add(dir), depth + 1, w * 0.5);
      }
    }
  };
  jag(a, b, 0, width);
  const pos = [], idx = [];
  const up = V(0, 1, 0), s = V(), t = V(), d = V();
  for (const [p0, p1, w] of segs) {
    d.subVectors(p1, p0).normalize(); s.crossVectors(d, Math.abs(d.y) > 0.95 ? V(1, 0, 0) : up).normalize(); t.crossVectors(d, s).normalize();
    const o = pos.length / 3;
    for (const p of [p0, p1]) for (const [x, y] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) pos.push(p.x + (s.x * x + t.x * y) * w, p.y + (s.y * x + t.y * y) * w, p.z + (s.z * x + t.z * y) * w);
    for (let f = 0; f < 4; f++) { const n = (f + 1) % 4; idx.push(o + f, o + n, o + 4 + f, o + n, o + 4 + n, o + 4 + f); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  return g;
}

export function createVfx(scene, { fx, skyU, music, camera, getPlayer }) {
  const root = new THREE.Group(); scene.add(root);
  const state = { storm: 0, theme: 'auto', water: 0, space: 0, shake: 0, clones: 0, flash: 0 };
  const bolts = [], waves = [], meteors = [];
  const flashLight = new THREE.PointLight(0xaabbff, 0, 0, 0); scene.add(flashLight);

  // storm clouds: big dark soft puffs high up, only drawn while there's a storm
  const cloudN = 36, cpos = new Float32Array(cloudN * 3), csz = new Float32Array(cloudN), cal = new Float32Array(cloudN).fill(0.6);
  for (let i = 0; i < cloudN; i++) { const a = i * 2.399, r = 150 + (i % 9) * 150; cpos.set([Math.cos(a) * r, 700 + (i % 5) * 40, Math.sin(a) * r], i * 3); csz[i] = 500 + (i % 4) * 140; }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(cpos, 3)); cg.setAttribute('size', new THREE.BufferAttribute(csz, 1));
  const cloudMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { uScale: fx.uniforms.uScale, uA: { value: 0 }, uFlash: { value: 0 } },
    vertexShader: 'attribute float size; uniform float uScale; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*uScale/-mv.z,900.); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float uA,uFlash; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=(1.-smoothstep(.2,1.,d))*uA; gl_FragColor=vec4(mix(vec3(.05,.04,.1),vec3(.6,.65,1.),uFlash),a*.75); }',
  });
  const clouds = new THREE.Points(cg, cloudMat); clouds.frustumCulled = false; root.add(clouds);

  // jellyfish and bubbles for the underwater section
  const jelly = [], jg = new THREE.Group(); root.add(jg);
  const bellGeo = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
  for (let i = 0; i < 26; i++) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL(0.45 + hash(i) * 0.4, 1, 0.55).multiplyScalar(1.6), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
    const g = new THREE.Group(), bell = new THREE.Mesh(bellGeo, m); g.add(bell);
    for (let t = 0; t < 7; t++) { const a = (t / 7) * 6.283; const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.01, 2.4, 4), m); tent.position.set(Math.cos(a) * 0.6, -1.3, Math.sin(a) * 0.6); g.add(tent); }
    const sc = 12 + hash(i * 3) * 30; g.scale.setScalar(sc);
    const a = hash(i * 5) * 6.283, r = 220 + hash(i * 9) * 700;
    g.userData = { a, r, h: 60 + hash(i * 11) * 260, sp: 0.02 + hash(i * 13) * 0.03, ph: hash(i * 17) * 6.28 };
    jg.add(g); jelly.push(g);
  }
  jg.visible = false;

  // ---------- fire clones: giants made of flame (spawned by world.js with a factory so they share its rig code) ----------
  const clones = [];
  function addClone(rig) { clones.push(rig); root.add(rig.root); rig.root.visible = false; }

  // ---------- triggers ----------
  function strike(target, seed = Math.random() * 1000, width = 2.4) {
    const top = V(target.x + (hash(seed) - 0.5) * 300, 1100, target.z + (hash(seed + 1) - 0.5) * 300);
    const g = boltGeometry(top, target, seed, width), g2 = boltGeometry(top, target, seed, width * 4);
    const core = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xf2f6ff, toneMapped: false, fog: false, transparent: true }));
    const glow = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ color: 0x6f8bff, toneMapped: false, fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    core.frustumCulled = glow.frustumCulled = false; root.add(core, glow);
    bolts.push({ core, glow, age: 0, life: 0.55 + hash(seed) * 0.25, target, seed });
    state.flash = Math.max(state.flash, 0.7); flashLight.position.set(target.x, 40, target.z); flashLight.intensity = 3e4; flashLight.decay = 2; flashLight.distance = 0;
    for (let i = 0; i < 40; i++) fx.emit(target.x, target.y + 1, target.z, (Math.random() - 0.5) * 80, 20 + Math.random() * 60, (Math.random() - 0.5) * 80, 0.8 + Math.random() * 0.6, 0.7, 0.8, 1.2, 5, 60);
    const cam = camera.position, dist = cam.distanceTo(target);
    music && music.thunder(Math.min(2.2, dist / 700), Math.max(0.25, 1 - dist / 2500));
    state.shake = Math.max(state.shake, Math.max(0, 1 - dist / 1500) * 0.6);
  }
  function shockwave(at = V(0, 8, 0), color = 0xff5ad8) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 128), new THREE.MeshBasicMaterial({ color, toneMapped: false, fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = Math.PI / 2; m.position.copy(at); m.frustumCulled = false; root.add(m); waves.push({ m, age: 0 });
    for (let i = 0; i < 160; i++) { const a = Math.random() * 6.283, s = 60 + Math.random() * 140; fx.emit(at.x + Math.cos(a) * 60, at.y + 2, at.z + Math.sin(a) * 60, Math.cos(a) * s, 8 + Math.random() * 25, Math.sin(a) * s, 1.8 + Math.random(), 0.8, 0.6, 0.5, 14, 6); }
    state.shake = Math.max(state.shake, 0.9);
    music && music.boom(music.ctx ? music.ctx.currentTime : 0, 0.8);
  }
  function meteorShower(n = 14) {
    for (let i = 0; i < n; i++) {
      const a = hash(i * 1.7 + Math.random()) * 6.283, r = 300 + Math.random() * 900;
      const from = V(Math.cos(a) * r, 700 + Math.random() * 500, Math.sin(a) * r), to = V(Math.cos(a + 0.5) * r * 0.5, 0, Math.sin(a + 0.5) * r * 0.5);
      meteors.push({ p: from, v: to.sub(from).normalize().multiplyScalar(420 + Math.random() * 200), delay: i * 0.18 + Math.random() * 0.3, hue: Math.random() });
    }
  }
  function fireworks() { for (let b = 0; b < 6; b++) setTimeout(() => {
    const a = Math.random() * 6.283, r = 250 + Math.random() * 500, cx = Math.cos(a) * r, cz = -Math.abs(Math.sin(a)) * r - 80, cy = 150 + Math.random() * 280;
    const c = new THREE.Color().setHSL(Math.random(), 1, 0.55);
    for (let k = 0; k < 220; k++) { const u = Math.random() * 2 - 1, th = Math.random() * 6.283, s = Math.sqrt(1 - u * u), sp = 70 + Math.random() * 60; fx.emit(cx, cy, cz, s * Math.cos(th) * sp, u * sp, s * Math.sin(th) * sp, 2.4 + Math.random(), c.r * 1.3, c.g * 1.3, c.b * 1.3, 7, 30); }
  }, b * 350); }
  const api = {
    list: [
      ['⚡ Lightning strike', () => strike(V((Math.random() - 0.5) * 600, 0, 200 + Math.random() * 300))],
      ['⛈ Storm on/off', () => { state.stormManual = state.stormManual ? 0 : 1; }],
      ['🦶 Stomp shockwave', () => shockwave()],
      ['☄ Meteor shower', () => meteorShower()],
      ['🎆 Fireworks', fireworks],
      ['🔥 Fire clones on/off', () => { state.clonesManual = state.clonesManual ? 0 : 1; }],
      ['🌊 Underwater', () => api.setTheme('water')],
      ['🚀 Space', () => api.setTheme('space')],
      ['✨ Neon island', () => api.setTheme('neon')],
      ['🎬 Auto (follow the show)', () => api.setTheme('auto')],
    ],
    strike, shockwave, meteorShower, fireworks, state, addClone,
    setTheme(t) { state.theme = t; },
  };

  // ---------- hyperspace tunnel (space sections tagged 'warp') ----------
  const warpU = { uTime: { value: 0 }, uA: { value: 0 }, uHue: { value: 0 }, uBass: { value: 0 } };
  const warp = new THREE.Mesh(new THREE.CylinderGeometry(260, 260, 5200, 48, 1, true), new THREE.ShaderMaterial({
    uniforms: warpU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, fog: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 vUv; uniform float uTime,uA,uHue,uBass;
      vec3 hsl(float h){ vec3 k=clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.); return k; }
      float h1(float n){ return fract(sin(n*91.7)*43758.5); }
      void main(){
        float a=vUv.x*64., col=floor(a), fa=fract(a);
        float sp=1.2+h1(col)*2.6, ph=h1(col+7.)*10.;
        float y=fract(vUv.y*3.+uTime*sp*(.35+uBass*.5)+ph);
        float streak=smoothstep(.0,.04,y)*(1.-smoothstep(.04,.3+.25*h1(col+3.),y));
        float w=1.-smoothstep(.0,.18+.2*uBass,abs(fa-.5));
        float ends=smoothstep(0.,.25,vUv.y)*smoothstep(1.,.75,vUv.y);
        vec3 c=mix(hsl(fract(uHue+h1(col)*.25)),vec3(1.),.35*streak);
        float ring=pow(.5+.5*sin(vUv.y*120.-uTime*30.),18.)*.25*uBass;
        gl_FragColor=vec4(c*(streak*w*1.8+ring)*ends*uA,1.);
      }`,
  }));
  warp.frustumCulled = false; warp.visible = false; root.add(warp);

  // ---------- halo: stacked rings of light orbiting the giant's head ----------
  const halo = new THREE.Group(), haloRings = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.MeshBasicMaterial({ color: 0xff4fd8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const r = new THREE.Mesh(new THREE.TorusGeometry(46 + i * 17, 0.9 - i * 0.12, 8, 160), m); r.frustumCulled = false; halo.add(r); haloRings.push(r);
  }
  root.add(halo);

  // ---------- eye lasers ----------
  const eyeBeams = [];
  for (let i = 0; i < 2; i++) {
    const g = new THREE.CylinderGeometry(0.9, 0.9, 1, 8, 1, true).translate(0, 0.5, 0);
    const core = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
    const glow = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xff2d55, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
    glow.scale.set(5, 1, 5); core.frustumCulled = glow.frustumCulled = false; root.add(core, glow); eyeBeams.push({ core, glow });
  }
  const tmpA = V(0, 0, 0), tmpB = V(0, 0, 0), tmpD = V(0, 0, 0), UPV = V(0, 1, 0);
  let headPos = null, eyeFn = null;
  api.setHead = v => { headPos = v; };
  api.setEyes = fn => { eyeFn = fn; };
  // a hot glow sitting on each eye while the lasers fire
  const flareTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,.9)'); gr.addColorStop(0.4, 'rgba(255,255,255,.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const flares = [0, 1].map(() => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex, color: 0xff3b6b, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); sp.renderOrder = 5; root.add(sp); return sp; });
  const eyeDir = V(0, 0, 1), hitP = V(0, 0, 0);

  // ---------- big title card when the section changes ----------
  let lastSi = -1, lastT = 0;
  state.title = null; state.titleT = 0; state.kick = 0; state.rgb = 0;

  // what the show wants at this moment: the section carries its own plan
  function update(dt, L, t) {
    const sec = L.sec, fxTags = sec.fx || [], has = k => fxTags.includes(k);
    const auto = state.theme === 'auto', plan = [sec.theme || 'neon', sec.storm || 0, sec.clones || 0];
    const theme = auto ? plan[0] : state.theme;
    const wantWater = theme === 'water' ? 1 : 0, wantSpace = theme === 'space' ? 1 : 0;
    const k = 1 - Math.exp(-dt * 0.7);
    // blends are a pure function of show time: the previous section's look fades into this one's over a few seconds
    const prevSec = SECTIONS[(L.si - 1 + SECTIONS.length) % SECTIONS.length], bl = smooth((L.t - sec.t0) / 3.5);
    const mixS = f => f(prevSec) + (f(sec) - f(prevSec)) * bl;
    const tagOf = k2 => s2 => ((s2.fx || []).includes(k2) ? 1 : 0);
    if (auto) { state.water = mixS(s2 => (s2.theme === 'water' ? 1 : 0)); state.space = mixS(s2 => (s2.theme === 'space' ? 1 : 0)); }
    else { state.water += (wantWater - state.water) * k; state.space += (wantSpace - state.space) * k; }
    const storm = state.stormManual !== undefined ? state.stormManual : (auto ? plan[1] : 0);
    const wantClones = state.clonesManual !== undefined ? state.clonesManual : (auto ? plan[2] : 0);
    if (state.stormManual === undefined && auto) state.storm = mixS(s2 => s2.storm || 0); else state.storm += (storm - state.storm) * (1 - Math.exp(-dt * 0.8));
    if (state.clonesManual === undefined && auto) state.clones = mixS(s2 => s2.clones || 0); else state.clones += (wantClones - state.clones) * (1 - Math.exp(-dt * 0.8));

    // synchronised storm: same strikes for everyone
    const bucket = L.song ? L.beat + L.cycle * 100000 : Math.floor(t / 1.1);      // song: lightning lands on the beat
    if (state.lastBucket !== bucket) {
      state.lastBucket = bucket;
      if (state.storm > 0.15 && hash(bucket * 1.7) < state.storm * 0.75) {
        const a = hash(bucket * 3.1) * 6.283, r = 160 + hash(bucket * 5.3) * 700;
        strike(V(Math.cos(a) * r, 0, Math.sin(a) * r), bucket, 2.8);
      }
    }
    // bolts fade with a flicker
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i]; b.age += dt; const f = b.age / b.life;
      const fl = f < 0.5 ? (Math.sin(b.age * 90) > -0.3 ? 1 : 0.25) : 1 - (f - 0.5) * 2;
      b.core.material.opacity = Math.max(0, fl); b.glow.material.opacity = Math.max(0, fl) * 0.45;
      if (f >= 1) { root.remove(b.core, b.glow); b.core.geometry.dispose(); b.glow.geometry.dispose(); bolts.splice(i, 1); }
    }
    state.flash = Math.max(0, state.flash - dt * 3.2);
    flashLight.intensity = 3e4 * state.flash * state.flash;
    skyU.uFlash.value = state.flash; cloudMat.uniforms.uA.value = state.storm; cloudMat.uniforms.uFlash.value = state.flash;
    clouds.visible = state.storm > 0.02;

    for (let i = waves.length - 1; i >= 0; i--) {
      const w = waves[i]; w.age += dt; const s = 1 + w.age * 520; w.m.scale.set(s, s, s); w.m.material.opacity = Math.max(0, 1 - w.age / 2.2);
      w.m.material.color.setHSL((w.age * 0.4) % 1, 1, 0.6);
      if (w.age > 2.2) { root.remove(w.m); waves.splice(i, 1); }
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i]; if ((m.delay -= dt) > 0) continue;
      m.p.addScaledVector(m.v, dt);
      const c = new THREE.Color().setHSL(0.05 + m.hue * 0.1, 1, 0.55);
      for (let j = 0; j < 4; j++) fx.emit(m.p.x, m.p.y, m.p.z, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, 1.2, c.r * 1.6, c.g * 1.2, c.b * 0.6, 22, 0);
      if (m.p.y < 4) {
        for (let j = 0; j < 90; j++) fx.emit(m.p.x, 4, m.p.z, (Math.random() - 0.5) * 160, Math.random() * 120, (Math.random() - 0.5) * 160, 1.4, 1.5, 0.8, 0.2, 12, 40);
        const d = camera.position.distanceTo(m.p); state.shake = Math.max(state.shake, Math.max(0, 1 - d / 1400) * 0.5); meteors.splice(i, 1);
      }
    }
    // underwater: jellyfish drift, bubbles rise
    jg.visible = state.water > 0.05;
    if (jg.visible) {
      for (const g of jelly) { const u = g.userData, a = u.a + t * u.sp; g.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 0.8 + u.ph) * 14, Math.sin(a) * u.r); const p = 1 + 0.12 * Math.sin(t * 2 + u.ph); g.children[0].scale.set(1, p, 1); g.rotation.y = a; }
      for (const m of jelly) for (const c of [m.children[0]]) c.material.opacity = 0.55 * state.water;
      const cp = camera.position;
      for (let i = 0; i < 3; i++) fx.emit(cp.x + (Math.random() - 0.5) * 90, cp.y - 10 + Math.random() * 20, cp.z + (Math.random() - 0.5) * 90, 0, 8 + Math.random() * 6, 0, 5, 0.5, 0.9, 1, 0.5 + Math.random(), -3);
    }
    // fire clones: skyscraper-sized, copying the giant a beat late
    for (const c of clones) c.root.visible = state.clones > 0.05;

    // section change: title card, a stomp and a flash
    if (L.si !== lastSi) {
      if (lastSi >= 0 && t - lastT < 5) { state.title = sec.label; state.titleT = 0; state.titleBig = sec.id.startsWith('drop'); if (sec.id.startsWith('drop')) { shockwave(V(0, 8, 0)); state.flash = Math.max(state.flash, 0.45); state.kick = 1; state.rgb = 1; } }
      lastSi = L.si;
    }
    state.titleT += dt;
    // measured hits in the track: shockwave, camera kick, colour split
    if (L.song) {
      const a = lastT % 1e9, prevC = L.t - (t - lastT);
      const n = t - lastT > 0 && t - lastT < 0.5 ? hitsBetween(prevC, L.t) : 0;
      if (n) {
        state.kick = 1; state.rgb = 1;
        if (L.power > 0.55) shockwave(V(0, 8, 0), 0xffffff);
        if (has('lasers')) state.laserBurst = 1;
        if (has('meteors') || has('finale')) meteorShower(4);
      }
      void a;
    }
    // on-beat accents
    const beatKey = L.beat + L.cycle * 100000;
    if (beatKey !== state.lastBeatKey) {
      state.lastBeatKey = beatKey;
      if (sec.id.startsWith('drop')) state.rgb = Math.max(state.rgb, 0.35 * L.bass);
      if (has('meteors') && hash(beatKey * 0.77) < 0.45) meteorShower(2);
      if (has('finale') && L.beat % 2 === 0) fireworks();
    }
    state.kick *= Math.exp(-dt * 7); state.rgb *= Math.exp(-dt * 5);
    state.laserBurst = (state.laserBurst || 0) * Math.exp(-dt * 2.5);

    // warp tunnel: wrapped round the camera, pointing the way it looks
    state.warp = mixS(tagOf('warp'));
    warp.visible = state.warp > 0.02;
    if (warp.visible) {
      warpU.uTime.value = t; warpU.uA.value = state.warp * (0.55 + 0.6 * L.e); warpU.uHue.value = (t * 0.02) % 1; warpU.uBass.value = L.bass;
      camera.getWorldDirection(tmpD); warp.position.copy(camera.position).addScaledVector(tmpD, 600); warp.quaternion.setFromUnitVectors(UPV, tmpD);
    }

    // halo round the giant's head
    state.halo = mixS(tagOf('halo'));
    halo.visible = state.halo > 0.02 && !!headPos;
    if (halo.visible) {
      halo.position.copy(headPos); halo.position.y += 10;
      haloRings.forEach((r, i) => {
        r.rotation.set(Math.PI / 2 + Math.sin(t * 0.4 + i) * 0.5, t * (0.3 + i * 0.17) * (i % 2 ? -1 : 1), Math.cos(t * 0.3 + i * 2) * 0.4);
        const s = 1 + 0.18 * L.bass * (i + 1) / 4 + 0.08 * Math.exp(-L.b * 6); r.scale.setScalar(s);
        r.material.color.setHSL((t * 0.05 + i * 0.13) % 1, 1, 0.6); r.material.opacity = state.halo * (0.25 + 0.4 * L.e) * (sec.id.startsWith('drop') ? 0.6 : 1);
      });
    }

    // eye lasers: sweep the crowd on drops tagged 'lasers', flare on hits
    state.laser = mixS(tagOf('lasers'));
    for (let i = 0; i < 2; i++) {
      const b = eyeBeams[i], on = state.laser > 0.03 && (eyeFn || headPos);
      b.core.visible = b.glow.visible = flares[i].visible = !!on; if (!on) continue;
      // from the eyeball, out along where the face is looking, tipped down into the crowd and swaying a little
      if (!(eyeFn && eyeFn(i, tmpA, eyeDir))) { tmpA.copy(headPos); tmpA.x += (i ? 4.5 : -4.5); tmpA.y += 4; tmpA.z += 9; eyeDir.set(0, 0, 1); }
      tmpD.copy(eyeDir); tmpD.y -= 0.32 + 0.08 * Math.sin(t * 0.6); tmpD.x += 0.12 * Math.sin(t * 0.9 + i * 0.5); tmpD.normalize();
      let len = 2600, hits = false;
      if (tmpD.y < -0.02) { const l2 = (tmpA.y - 2) / -tmpD.y; if (l2 < len) { len = l2; hits = true; } }
      tmpB.copy(tmpA).addScaledVector(tmpD, len);
      flares[i].position.copy(tmpA).addScaledVector(eyeDir, 1.5);
      const fs = 4.5 + 3 * state.laserBurst + 1.5 * L.bass; flares[i].scale.set(fs, fs, 1);
      flares[i].material.opacity = Math.min(0.75, state.laser * (0.5 + 0.5 * state.laserBurst)); flares[i].material.color.setHSL((0.95 + 0.1 * Math.sin(t * 0.5)) % 1, 1, 0.62);
      for (const m of [b.core, b.glow]) { m.position.copy(tmpA); m.quaternion.setFromUnitVectors(UPV, tmpD); m.scale.y = len; }
      const w = 0.55 + 0.9 * state.laserBurst + 0.35 * L.bass; b.core.scale.x = b.core.scale.z = w; b.glow.scale.x = b.glow.scale.z = w * 3.5;
      const op = state.laser * (0.55 + 0.45 * L.e + state.laserBurst);
      b.core.material.opacity = Math.min(0.9, op); b.glow.material.opacity = Math.min(0.22, op * 0.2);
      b.glow.material.color.setHSL((0.95 + 0.1 * Math.sin(t * 0.5)) % 1, 1, 0.55);
      if (hits && Math.random() < 0.6) fx.emit(tmpB.x, 3, tmpB.z, (Math.random() - 0.5) * 50, 20 + Math.random() * 50, (Math.random() - 0.5) * 50, 0.9, 1.6, 0.4, 0.5, 6, 40);
    }
    lastT = t;
    return state;
  }
  api.update = update; api.clones = clones;
  return api;
}
void smooth;
