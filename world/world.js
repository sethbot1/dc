// ASTRO-DUECK: the live show. startWorld() takes over the screen with a 3D world that everyone enters at the same moment
// and sees at the same point of the show (position = shared clock - start time).
import * as THREE from '../vendor/three/three.module.js';
import { EffectComposer } from '../vendor/three/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from '../vendor/three/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../vendor/three/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from '../vendor/three/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from '../vendor/three/jsm/postprocessing/ShaderPass.js';
import { createHuman, applyPose, neutralPose } from './rig.js';
import { loadHumanTemplate } from './gltfhuman.js';
import { choreographyPose, followPose, giantPlace, applyWalk } from './dance.js';
import { createEnvironment, terrainHeight, STAGE_H } from './environment.js';
import { Player, Dancers } from './player.js';
import { Music } from './music.js';
import { createVfx } from './vfx.js';
import { createOverhaul } from './overhaul.js';
import { RoomEnvironment } from '../vendor/three/jsm/environments/RoomEnvironment.js';
import { locate, SHOW_LEN, BAR, smooth, SONG, hash, mouthAt } from './show.js';

const GIANT_H = 190, STAGE_TOP = STAGE_H - 0.2;
const css = `
#astro{position:fixed;inset:0;z-index:2147483000;background:#05030c;overflow:hidden;font-family:"DM Sans",system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none}
#astro canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#astro .hud{position:absolute;pointer-events:none;text-shadow:0 2px 10px rgba(0,0,0,.7)}
#astro .tl{left:18px;top:14px}#astro .tl b{display:block;font:900 clamp(18px,3vw,30px)/1 "Arial Black",Impact,sans-serif;letter-spacing:.06em;background:linear-gradient(90deg,#ff4fd8,#5cf0ff);-webkit-background-clip:text;background-clip:text;color:transparent;text-shadow:none}
#astro .tl span{font-size:13px;opacity:.85;letter-spacing:.14em}
#astro .live{display:inline-block;background:#ff2d55;border-radius:4px;padding:1px 7px;margin-right:8px;font-weight:800;animation:astrop 1.2s infinite}
@keyframes astrop{50%{opacity:.45}}
#astro .tr{right:14px;top:12px;display:flex;gap:8px;pointer-events:auto}
#astro button{font:700 15px inherit;border:1px solid rgba(255,255,255,.3);background:rgba(10,6,24,.55);color:#fff;border-radius:10px;padding:8px 12px;cursor:pointer;backdrop-filter:blur(6px)}
#astro button:hover{background:rgba(120,60,255,.5)}
#astro .bot{left:0;right:0;bottom:12px;text-align:center;font-size:12.5px;opacity:.8;letter-spacing:.04em}
#astro .load,#astro .tap{position:absolute;inset:0;display:grid;place-items:center;text-align:center;background:radial-gradient(60% 60% at 50% 45%,#2b0f4d,#05030c);z-index:5;transition:opacity .6s}
#astro .load h1{font:900 clamp(30px,7vw,72px)/1 "Arial Black",Impact,sans-serif;letter-spacing:.05em;margin:0 0 10px}
#astro .tap{background:rgba(5,3,12,.45);z-index:6;cursor:pointer;opacity:0;pointer-events:none}
#astro .tap.on{opacity:1;pointer-events:auto}
#astro .title{position:absolute;left:0;right:0;top:38%;text-align:center;pointer-events:none;font:900 clamp(34px,8vw,120px)/1 "Arial Black",Impact,sans-serif;letter-spacing:.08em;color:#fff;opacity:0;text-shadow:0 0 30px #ff4fd8,0 0 80px #5cf0ff;white-space:nowrap}
#astro .title.small{font-size:clamp(24px,4.5vw,64px);top:16%}
#astro .tap div{background:rgba(10,6,24,.8);border:2px solid #ff4fd8;border-radius:16px;padding:18px 28px;font:800 20px "DM Sans",sans-serif}
`;

function loadImage(url) {
  return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = url; });
}

// When the show starts: 11:40 AM US Central on Monday 14 December 2026 = 17:40 UTC (same instant as js/countdown.js).
export const SHOW_AT = Date.UTC(2026, 11, 14, 17, 40, 0);

// The web server's clock, read from the Date header, so changing the computer's clock can't open the show early.
async function serverClock() {
  const p0 = performance.now();
  const r = await fetch(new URL('./world.js', import.meta.url).href + '?_=' + Date.now(), { method: 'HEAD', cache: 'no-store' });
  const h = r.headers.get('date'), t = h ? new Date(h).getTime() : NaN;
  if (isNaN(t)) throw new Error('no server time');
  const at = t + 500 + (performance.now() - p0) / 2, p1 = performance.now();   // the Date header only has whole seconds
  return () => at + (performance.now() - p1);
}

export async function startWorld(opts) {
  let { now, T0, onExit = () => {} } = opts;
  // The show only opens once the server says it has started, whatever the caller passes in
  // (so calling startWorld from the browser console early does nothing).
  {
    let clock;
    try { clock = await serverClock(); } catch (e) { throw new Error('Could not check the time with the server'); }
    if (opts.replay) {
      if (clock() < SHOW_AT + SHOW_LEN * 1000) throw new Error('The replay opens when the live show is over');
      now = clock; T0 = clock();
    } else {
      if (clock() < SHOW_AT - 2000) throw new Error('The show has not started yet');
      now = clock; T0 = SHOW_AT;
    }
  }
  const quality = opts.quality ?? (matchMedia('(pointer:coarse)').matches ? 0.5 : 1);
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
  const root = document.createElement('div'); root.id = 'astro';
  root.innerHTML = `<div class="load"><div><h1>ASTRO-DUECK</h1><div id="astromsg">Loading the world…</div></div></div>
    <div class="tap"><div>🔊 Tap to turn the sound on</div></div>
    <div class="hud bot">WASD move · Shift run · Space jump · 1–0 dance · mouse look (click to capture) · V first/third person · C cinematic / free camera · M mute · Esc leave</div>`;
  document.body.appendChild(root);
  const prevOverflow = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';

  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  const dpr = Math.min(devicePixelRatio || 1, quality < 1 ? 1 : 1.5);
  renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  root.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const FOV = 62, camera = new THREE.PerspectiveCamera(FOV, innerWidth / innerHeight, 0.3, 14000);

  const faceImage = await loadImage(new URL('../assets/dueck-face.png', import.meta.url).href);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.3;
  const env = createEnvironment(scene, { faceImage, quality, viewportHeight: innerHeight * dpr, fov: FOV });

  // the giant (a real rigged human from assets/dueck-human.glb; falls back to the built-in mannequin if the file can't load)
  try { await loadHumanTemplate(new URL('../assets/dueck-human.glb?v=24', import.meta.url).href); } catch (e) { console.warn('human model failed, using the built-in one', e); }
  const giant = createHuman({ height: GIANT_H, faceImage, hoodie: 0x4a3020, pants: 0x4a5f8c, accent: 0xff2d55, detail: 1 });
  giant.root.position.set(0, STAGE_TOP, 0); scene.add(giant.root);
  giant.root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const key = new THREE.DirectionalLight(0xfff0e0, 1.6); key.position.set(60, 300, 520); key.target.position.set(0, 90, 0); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 100, far: 900 }); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.6;
  scene.add(key, key.target);
  const gPose = neutralPose(), gTarget = neutralPose(); let gInit = false, mouthV = 0;

  const player = new Player(scene, faceImage, renderer.domElement);
  const dancers = new Dancers(scene, faceImage, player.pos, quality < 1 ? 5 : 9);

  const music = new Music(() => showTime());
  const vfx = createVfx(scene, { fx: env.fx, skyU: env.skyU, music, camera });
  // skyscraper-sized clones made of fire, like the event
  const fireMat = new THREE.MeshStandardMaterial({ color: 0x1a0600, emissive: 0xff5a12, emissiveIntensity: 2.2, roughness: 0.6 });
  const cloneRigs = [];
  for (let i = 0; i < 4; i++) {
    const c = createHuman({ height: 150, faceImage: null, detail: 0.4 }); c.root.traverse(o => { if (o.isMesh) o.material = fireMat; });
    const a = Math.PI * (0.3 + i * 0.47) + 0.2, r = 560; c.root.position.set(Math.cos(a) * r, 0, Math.sin(a) * r - 120); c.base = c.root.position.clone(); c.pose = neutralPose();
    vfx.addClone(c); cloneRigs.push(c);
  }
  const ov = createOverhaul(scene, { fx: env.fx, camera, giant, env, vfx });
  const showTime = () => Math.max(0, (now() - T0) / 1000);
  const headW = new THREE.Vector3();

  // post
  const rt = new THREE.WebGLRenderTarget(innerWidth * dpr, innerHeight * dpr, { type: THREE.HalfFloatType, samples: quality < 1 ? 0 : 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.8, SONG ? 0.42 : 0.6, SONG ? 0.95 : 0.82); composer.addPass(bloom);
  const rave = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uRgb: { value: 0 }, uZoom: { value: 0 }, uFlash: { value: 0 }, uVig: { value: 0.35 }, uTime: { value: 0 }, uWarp: { value: 0 }, uBlack: { value: 0 }, uWhip: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uRgb,uZoom,uFlash,uVig,uTime,uWarp,uBlack,uWhip; varying vec2 vUv;
      void main(){
        vec2 c=vUv-.5; float r=length(c);
        vec3 col=vec3(0.);
        // radial punch-zoom blur on the big hits (and a long smear in hyperspace)
        float z=uZoom*.06+uWarp*.035;
        for(int i=0;i<8;i++){ float k=float(i)/7.; vec2 uv=.5+c*(1.-z*k)+vec2((k-.5)*uWhip*.045,0.);
          vec2 off=c*uRgb*.018*(1.+r*2.);
          col+=vec3(texture2D(tDiffuse,uv+off).r,texture2D(tDiffuse,uv).g,texture2D(tDiffuse,uv-off).b); }
        col/=8.;
        col+=uFlash*vec3(.9,.85,1.)*(.6+.4*(1.-r));
        float l=dot(col,vec3(.2126,.7152,.0722)); col=max(mix(vec3(l),col,1.22),0.);   // punchier colour
        col=col*col/(col+.06)*1.06;                                                     // crush the haze in the shadows
        col*=1.-uVig*smoothstep(.35,.85,r);
        col*=1.-.96*uBlack*(1.-.6*smoothstep(.9,2.5,l));   // blackout: only the brightest glow survives
        gl_FragColor=vec4(col,1.);
      }`,
  });
  composer.addPass(rave);
  composer.addPass(new OutputPass());

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight); composer.setPixelRatio(dpr); composer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); env.setSize(innerHeight * dpr);
  };
  addEventListener('resize', resize);

  // audio
  const tap = root.querySelector('.tap');
  let muted = false;
  const tryAudio = async () => { const ok = await music.start(); tap.classList.toggle('on', !ok); return ok; };
  tap.onclick = async () => { await tryAudio(); };
  let cine = opts.cinematic ?? true, cineAuto = showTime() < 14;
  const onKey = e => {
    const k = e.key.toLowerCase();
    if (music.state !== 'running' && k !== 'm') tryAudio();   // any key also turns the sound on
    if (k === 'c') { cine = !cine; cineAuto = false; }
    if (k === 'm' && !e.repeat) { muted = !muted; music.setMuted(muted); }
    if (e.key === 'Escape') exit();
  };
  addEventListener('keydown', onKey, true);
  const block = e => e.stopImmediatePropagation();           // the clicker underneath must not hear the world's keys
  ['keydown', 'keyup', 'keypress'].forEach(n => addEventListener(n, block, true));

  // cameras
  const camPos = new THREE.Vector3(0, 40, 600), look = new THREE.Vector3(0, 70, 0), tgt = new THREE.Vector3(), lk = new THREE.Vector3(), tmp = new THREE.Vector3();
  let cineClones = 0, cineShotId = -1, lastShotId = -1;
  // Song mode: a shot list like a concert edit. Every shot has a start and end position (eased across the shot)
  // and frames the giant's real head/chest. Shots stay in front of the stage (the screens and crowd face +z),
  // except in space where there's nothing to hide behind. Shot type follows the energy of the section.
  const SH = {
    hero:    (u, s, H) => [[u * 120, 6, 230], [u * 60, 14, 175], 0.75],               // low angle, slow push up at the face
    wide:    (u, s, H) => [[u * 260, 30, 760], [u * 180, 45, 660], 0.35],              // establishing, from the back of the crowd
    crowd:   (u, s, H) => [[u * 90 - 40, 3.5, 420], [u * 90 + 40, 3.5, 400], 0.6],      // eye level over the crowd's heads
    orbit:   (u, s, H) => { const a0 = u * 1.0, a1 = a0 - Math.sign(u || 1) * 0.7; return [[Math.sin(a0) * 330, 90, Math.cos(a0) * 330], [Math.sin(a1) * 330, 110, Math.cos(a1) * 330], 0.55]; },
    crane:   (u, s, H) => [[u * 150, 8, 380], [u * 90, 320, 300], 0.5],                 // rises from the floor to above the head
    face:    (u, s, H) => [[u * 70, H.y - 10, 200], [u * 40, H.y + 5, 160], 0.95],      // close on the face
    top:     (u, s, H) => [[u * 60, 520, 260], [u * 30, 470, 200], 0.2],                // looking down on the rings
    profile: (u, s, H) => [[Math.sign(u || 1) * 230, 60, 200], [Math.sign(u || 1) * 200, 120, 120], 0.6],
    floatup: (u, s, H) => { const a0 = u * 3.14, a1 = a0 + 0.9; return [[Math.sin(a0) * 300, -60, Math.cos(a0) * 300], [Math.sin(a1) * 260, 80, Math.cos(a1) * 260], 0.7]; },   // space: from below
    spiral:  (u, s, H) => { const a0 = u * 3.14, a1 = a0 + 1.6; return [[Math.sin(a0) * 420, 260, Math.cos(a0) * 420], [Math.sin(a1) * 220, 140, Math.cos(a1) * 220], 0.6]; },
  };
  const DECK = {
    drop:   ['hero', 'orbit', 'face', 'crowd', 'profile', 'orbit', 'top', 'hero', 'face', 'wide'],
    build:  ['crane', 'crowd', 'hero', 'orbit', 'crane'],
    calm:   ['wide', 'orbit', 'crowd', 'profile', 'crane', 'face'],
    space:  ['spiral', 'floatup', 'orbit', 'face', 'spiral', 'hero'],
    water:  ['crowd', 'orbit', 'hero', 'wide', 'face'],
    intro:  ['wide', 'crowd', 'crane'],
  };
  const sA = new THREE.Vector3(), sB = new THREE.Vector3(), chest = new THREE.Vector3();
  function cineShot(t) {
    const L = locate(t), id = L.sec.id, drop = id.startsWith('drop');
    const per = SONG ? (drop ? 8 : 16) : 16, sf = SONG ? (L.beats - L.sec.beat0) / per : t / (BAR * 4);
    const shot = SONG ? L.si * 37 + Math.floor(sf) : Math.floor(sf), s = sf % 1;
    cineShotId = shot;
    if (SONG) {
      const theme = L.sec.theme;
      const deck = theme === 'space' ? DECK.space : theme === 'water' && !drop ? DECK.water : id === 'intro' ? DECK.intro : drop ? DECK.drop : id.startsWith('build') ? DECK.build : DECK.calm;
      const k = Math.floor(sf), kind = (L.sec.fx || []).includes('impact') && k === 0 ? 'hero' : deck[(k + L.si * 3) % deck.length];
      const u = (hash(shot * 2.13) - 0.5) * 2;                    // which side, how far round
      chest.set(giant.root.position.x, (headW.y + giant.root.position.y) * 0.5 + 25, giant.root.position.z);
      const [a, b, lookUp] = SH[kind](u, s, headW);
      const e = smooth(s) * 0.85 + s * 0.15;
      sA.fromArray(a); sB.fromArray(b); tgt.lerpVectors(sA, sB, e);
      tgt.x += giant.root.position.x * 0.6;
      if (theme !== 'space') tgt.y = Math.max(tgt.y, terrainHeight(tgt.x, tgt.z) + 3);
      lk.lerpVectors(chest, headW, lookUp); lk.y += 6 * Math.sin(t * 0.7);
      if (cineClones > 0.1 && kind === 'wide') tgt.z = Math.min(tgt.z, 470);   // stay inside the fire giants
      return;
    }
    const a = Math.PI + Math.sin(shot * 1.3) * 1.3 + t * (drop ? 0.02 : 0.01), r = (drop ? 480 : 640) + 90 * Math.sin(shot * 2.3);
    const h = (drop ? 12 : 40) + 50 * ((shot * 0.37) % 1) + 15 * Math.sin(t * 0.2);
    tgt.set(Math.sin(a) * r, STAGE_TOP + h * 1.4, Math.cos(a) * r);
    lk.set(0, 95 + 15 * Math.sin(t * 0.3) + (shot % 2) * 15, 0);
    if (shot % 4 === 3) { tgt.set(80 * Math.sin(t * 0.3), 260, 230); lk.set(0, 70, 0); }
    if (!drop && id === 'intro') { tgt.set(0, 18, 520 - 60 * smooth(s)); lk.set(0, 50, 0); }
  }

  // the loop
  let raf = 0, last = performance.now(), dead = false, frames = 0, fpsT = 0, fpsN = 0;
  const loadEl = root.querySelector('.load');
  function frame(nowMs) {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const rawDt = (nowMs - last) / 1000, dt = Math.min(0.05, rawDt); last = nowMs;
    const t = showTime();
    if (t >= SHOW_LEN) { exit(true); return; }      // the show is over
    const L = locate(t);
    // giant: rises out of the stage at the very first show, then dances to the choreography
    const place = SONG ? giantPlace(t, GIANT_H) : null;
    if (SONG) { choreographyPose(t, gTarget); gTarget.yaw += Math.sin(t * 0.07) * 0.18; applyWalk(gTarget, place, place ? place.moving : 0); if (!gInit) { Object.assign(gPose, gTarget); gInit = true; } followPose(gPose, gTarget, dt); } else choreographyPose(t, gPose);
    const rise = L.cycle === 0 ? smooth(t / 9) : 1;
    giant.root.scale.setScalar(0.02 + 0.98 * rise);
    if (place) { giant.root.position.x = place.x; giant.root.position.z = place.z; }
    else { giant.root.position.x = Math.sin(t * 0.11) * 26 * L.power; giant.root.position.z = Math.cos(t * 0.083) * 16 * L.power; }
    if (!SONG) gPose.yaw += Math.sin(t * 0.07) * 0.25;
    applyPose(giant, gPose, STAGE_TOP);
    if (giant.setMouth) {                                         // lip sync: snaps open on a syllable, eases shut
      const want = Math.min(1, mouthAt(t + 0.03) * 1.15);
      mouthV += (want - mouthV) * (1 - Math.exp(-dt * (want > mouthV ? 38 : 20)));
      giant.setMouth(mouthV);
    }

    giant.j.head.getWorldPosition(headW); vfx.setHead(headW); if (giant.eyes && !vfx._eyesSet) { vfx.setEyes(giant.eyes); vfx._eyesSet = true; }
    const vs = vfx.update(dt, L, t); cineClones = vs.clones;
    const oo = ov.update(dt, L, t, vs);
    env.applyTheme(vs);
    player.update(dt, t, L.power, terrainHeight, vs.space);
    dancers.update(t, terrainHeight);
    env.update(dt, L, t, camera, giant);
    for (let i = 0; i < cloneRigs.length; i++) {            // fire clones copy the giant, a beat or two late
      const c = cloneRigs[i]; if (!c.root.visible) continue;
      if (SONG) { choreographyPose(Math.max(0, t - 0.5 - i * 0.22), c.tgt || (c.tgt = neutralPose())); followPose(c.pose, c.tgt, dt); } else choreographyPose(Math.max(0, t - 0.5 - i * 0.22), c.pose);
      c.root.position.copy(c.base);
      const ft = Math.min(1, vs.clones); c.root.scale.setScalar(0.02 + 0.98 * ft);
      applyPose(c, c.pose, terrainHeight(c.base.x, c.base.z));
      c.j.head.getWorldPosition(tmp);
      for (let k = 0; k < 5; k++) env.fx.emit(tmp.x + (Math.random() - 0.5) * 8, tmp.y + 6, tmp.z + (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 10, 25 + Math.random() * 30, (Math.random() - 0.5) * 10, 1.4, 1.5, 0.5, 0.08, 14, -6);
    }

    // camera
    if (cineAuto && t > 20) cineAuto = false;
    const fpMode = player.fp && !(cine || cineAuto);
    if (cine || cineAuto) { cineShot(t); if (SONG && cineShotId !== lastShotId) { lastShotId = cineShotId; camPos.copy(tgt); look.copy(lk); if (L.sec.id.startsWith('drop')) ov.out.whip = 1; } }
    else if (fpMode) { player.eye(tgt); }
    else { player.cameraTarget(tgt); lk.set(player.pos.x, player.y + player.floatY + 1.4, player.pos.z); }
    const k = 1 - Math.exp(-dt * (cine || cineAuto ? (SONG ? 5 : 1.4) : 9));
    camPos.lerp(tgt, k); look.lerp(lk, k);
    const wantFov = fpMode ? 78 : 62 + (cine || cineAuto ? 28 * (ov.out.dolly || 0) : 0); if (Math.abs(camera.fov - wantFov) > 0.05) { camera.fov += (wantFov - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); }
    if (fpMode) { camPos.copy(tgt); camera.position.copy(tgt); camera.rotation.set(player.fpPitch, player.camYaw, 0, 'YXZ'); }
    else {
      camera.position.copy(camPos);
      const gh = terrainHeight(camera.position.x, camera.position.z) + 1.2; if (camera.position.y < gh && vs.space < 0.5) camera.position.y = gh;
      camera.lookAt(look);
    }
    const sh = vs.shake; if (sh > 0.002) { camera.position.x += (Math.random() - 0.5) * sh * 2.2; camera.position.y += (Math.random() - 0.5) * sh * 2.2; camera.rotation.z += (Math.random() - 0.5) * sh * 0.03; vs.shake *= Math.exp(-dt * 3.2); }
    bloom.strength = SONG ? 0.38 + 0.4 * L.power * (0.6 + 0.4 * Math.exp(-L.b * 6)) + 0.2 * L.bass * L.power + 0.22 * vs.kick : 0.55 + 0.5 * L.power * (0.6 + 0.4 * Math.exp(-L.b * 6));
    rave.uniforms.uRgb.value = vs.rgb + 0.15 * vs.flash; rave.uniforms.uZoom.value = vs.kick; rave.uniforms.uFlash.value = Math.min(0.18, 0.12 * vs.flash * vs.flash + 0.06 * vs.kick);
    rave.uniforms.uWarp.value = vs.warp || 0; rave.uniforms.uBlack.value = oo.black; rave.uniforms.uWhip.value = oo.whip; rave.uniforms.uVig.value = 0.3 + 0.25 * (vs.warp || 0); rave.uniforms.uTime.value = t;
    if (vs.kick > 0.3) vs.shake = Math.max(vs.shake, 0.35 * vs.kick);

    composer.render(dt);
    if (++frames === 3) { loadEl.style.opacity = '0'; setTimeout(() => loadEl.remove(), 700); }
    fpsT += rawDt; fpsN++; if (fpsT > 1) { world.fps = Math.round(fpsN / fpsT); fpsT = 0; fpsN = 0; }
  }
  // first-frame camera placement
  player.cameraTarget(camPos); look.set(player.pos.x, player.y + 1.4, player.pos.z);
  raf = requestAnimationFrame(frame);
  tryAudio();
  // browsers only start sound after a tap, click or key on the page (the refresh before the show counts as a new page):
  // every one of them tries again until the sound is on, and the "Tap to turn the sound on" card stays up until then
  const unlock = () => { if (!dead && music.state !== 'running') tryAudio(); };
  for (const n of ['pointerdown', 'touchend', 'click']) addEventListener(n, unlock, true);

  function exit(ended = false) {
    if (dead) return; dead = true; cancelAnimationFrame(raf);
    removeEventListener('resize', resize); removeEventListener('keydown', onKey, true);
    for (const n of ['pointerdown', 'touchend', 'click']) removeEventListener(n, unlock, true);
    ['keydown', 'keyup', 'keypress'].forEach(n => removeEventListener(n, block, true));
    music.stop(); player.dispose(); composer.dispose?.();
    renderer.dispose(); renderer.forceContextLoss?.();
    root.remove(); style.remove(); document.documentElement.style.overflow = prevOverflow;
    onExit(ended);
  }
  const world = { exit, vfx, music, scene, camera, renderer, env, player, giant, fps: 0, showTime, setCinematic: v => { cine = v; cineAuto = false; } };
  return world;
}
void SHOW_LEN;
