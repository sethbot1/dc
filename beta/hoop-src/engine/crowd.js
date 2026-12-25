// The neighbourhood, a few hundred of them in two draws. They sway, bounce with the hype and throw their arms up.
import { THREE, TAU, rng, col, lerp } from '../util.js';
import { Loft, SKINS, HAIRC } from './body.js';
import { light, LIGHT, ink } from '../shaders/toon.js';
import { ROWS } from './places.js';
const VERT = (hull) => `attribute float pid;attribute vec4 bw;attribute vec4 iA;attribute vec3 iSh,iSk,iPa;attribute float iH;uniform float uHype;${hull ? 'uniform float uInk;uniform vec2 uRes;' : ''}varying vec3 vN,vP,vC;
uniform float uT2;
void main(){vec3 p=position,n=normal;float ph=iA.w,ty=iA.z;float up=clamp(uHype*1.5-fract(ph*7.13)*.8+step(.86,fract(ph*3.7))*.5,0.,1.);
 // arms: weight in bw.x, side in bw.y, turned at the shoulder
 if(bw.x>0.){float a=-(.25+up*(2.35+.35*sin(uT2*9.+ph*40.)))*bw.x-(ty>.5?.5*bw.x*(1.-up):0.);vec3 o=vec3(bw.y*.19,1.42,0.);p-=o;float c=cos(a),s=sin(a);p.yz=mat2(c,s,-s,c)*p.yz;n.yz=mat2(c,s,-s,c)*n.yz;p.x+=bw.y*up*.1*bw.x*abs(p.y);p+=o;}
 float sw=sin(uT2*(1.6+fract(ph*5.)*1.2)+ph*30.);p.x+=sw*.035*p.y*(1.-bw.z);p.z+=sin(uT2*1.3+ph*17.)*.02*p.y;float hop=abs(sin(uT2*(5.2+fract(ph*9.)*2.)+ph*20.))*.26*up*(ty>.5?.3:1.);p.y=p.y*(1.-.03*up)+hop;
 float c=cos(iA.x),s=sin(iA.x);p*=iA.y;vec3 q=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);vec3 m=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);vec4 w=vec4(q+instanceMatrix[3].xyz,1.);vP=w.xyz;vN=m;
 vC=pid<.5?iSh:pid<1.5?iSk:pid<2.5?mix(vec3(.05,.03,.05),iSh.bgr,step(.93,fract(ph*11.)))*1.+vec3(.03):pid<3.5?iPa:vec3(.82,.78,.74);if(pid>1.5&&pid<2.5&&iH<.5)vC=iSk;
 vec4 o4=projectionMatrix*viewMatrix*w;${hull ? 'vec3 vn=mat3(viewMatrix)*m;o4.xy+=normalize(vn.xy+1e-5)*uInk/uRes*2.*clamp(o4.w,1.,9.)*.62;' : ''}gl_Position=o4;}`;
export class Crowd {
  constructor(n, mood, seed = 9) {
    const L = new Loft(), b = [[0, 1]], T = (r, id, N = 8) => L.tube(r.map(([x, y, z, a, c]) => ({ c: [x, y, z], a, b: c, id, w: b })), N);
    T([[0, 0.82, 0, 0.13, 0.1], [0, 1.0, 0, 0.165, 0.115], [0, 1.25, 0, 0.185, 0.13], [0, 1.42, 0, 0.17, 0.11], [0, 1.5, 0, 0.075, 0.07], [0, 1.52, 0, 0.01, 0.01]], 0, 10); L.ball([0, 1.67, 0.01], [0.098, 0.125, 0.11], 1, b, 9); L.ball([0, 1.71, -0.016], [0.108, 0.115, 0.115], 2, b, 9);
    for (const s of [-1, 1]) { T([[s * 0.085, 0.9, 0, 0.09, 0.1], [s * 0.095, 0.5, 0.01, 0.068, 0.075], [s * 0.1, 0.09, 0, 0.055, 0.06]], 3, 7); L.ball([s * 0.105, 0.05, 0.05], [0.055, 0.05, 0.125], 4, b, 7); const s0 = L.id.length; T([[s * 0.205, 1.45, 0, 0.02, 0.02], [s * 0.21, 1.42, 0, 0.058, 0.06], [s * 0.225, 1.16, 0, 0.047, 0.05]], 0, 7); T([[s * 0.225, 1.18, 0, 0.036, 0.04], [s * 0.232, 0.95, 0.02, 0.031, 0.034], [s * 0.235, 0.86, 0.03, 0.045, 0.05], [s * 0.235, 0.81, 0.03, 0.01, 0.01]], 1, 7); for (let i = s0; i < L.id.length; i++) { L.bw[i * 4] = 1; L.bw[i * 4 + 1] = s; } }
    for (let i = 0; i < L.id.length; i++) if (!L.bw[i * 4 + 1]) L.bw[i * 4] = 0;
    const src = L.geo(), g = new THREE.InstancedBufferGeometry(); g.index = src.index; for (const k of ['position', 'normal', 'pid', 'bw']) g.setAttribute(k, src.attributes[k]);
    const R = rng(seed), P = []; const spot = (x, y, z, ry, sit) => P.push([x, y, z, ry, sit]);
    const far = mood.place, rows = far ? ROWS[far] : 5; if (far === 'arena') for (let t = 0; t < 6; t++) { const r = 18.1 + t * 1.35, n = Math.round(r * 5.4); for (let i = 0; i < n; i++) { const a = i / n * TAU; if (R() < 0.3) spot(Math.sin(a) * r * 1.08, 1.12 + t * 0.72, 5 - Math.cos(a) * r, -a, 0); } } if (far === 'canale') for (let i = 0; i < 16; i++) { const u = 0.1 + i / 16 * 0.8; spot(-21 + (R() - 0.5) * 3.6, 0.3 + Math.sin(u * Math.PI) * 4.7, -10.2 - 23.8 * u, Math.PI / 2 - 0.5, 0); } for (let r = 0; r < rows; r++) for (let x = -10; x <= 10; x += 0.62) if (R() < 0.86) spot(x + R() * 0.2, 0.61 + r * 0.52, -6.55 - r * 0.92, 0, 0); if (!far) for (let x = -14; x <= 14; x += 0.66) if (R() < 0.9) spot(x + R() * 0.2, 5.15, -12.2 - R() * 0.4, 0, 0); if (!far) for (let x = -13; x <= 13; x += 1.3) if (R() < 0.7) spot(x, 5.15, -13.6, 0, 0);
    for (const s of [-1, 1]) for (let z = -2; z < 15; z += 0.7) { if (R() < 0.74) spot(s * (10.0 + R() * 0.45), 0, z + R() * 0.3, -s * Math.PI / 2, 0); if (R() < 0.55) spot(s * (12.0 + R()), 0, z, -s * Math.PI / 2, 0); } for (let x = -9; x < 9; x += 0.9) if (Math.abs(x) > 2.4 && R() < 0.7) spot(x, 0, 18 + R(), Math.PI, 0); for (let x = -10; x <= 10; x += 0.9) if (R() < 0.45) spot(x, 0, -4.55 - R() * 0.2, 0, 0);
    for (let i = P.length - 1; i > 0; i--) { const j = R() * (i + 1) | 0; [P[i], P[j]] = [P[j], P[i]]; } this.max = P.length; const N = this.max, A = new Float32Array(N * 4), S = new Float32Array(N * 3), K = new Float32Array(N * 3), Q = new Float32Array(N * 3), H = new Float32Array(N), M = new THREE.InstancedBufferAttribute(new Float32Array(N * 16), 16), mt = new THREE.Matrix4(), c = col('#fff');
    P.forEach(([x, y, z, ry, sit], i) => { mt.makeTranslation(x, y, z).toArray(M.array, i * 16); A.set([ry + (R() - 0.5) * 0.5, lerp(0.88, 1.06, R()), sit, R()], i * 4); c.set(mood.crowd[R() * mood.crowd.length | 0]).offsetHSL((R() - 0.5) * 0.03, 0, (R() - 0.5) * 0.08).toArray(S, i * 3); c.set(SKINS[R() * SKINS.length | 0]).toArray(K, i * 3); c.set(['#2a2440', '#3a4a7a', '#4a3a34', '#1a1a24', '#6a5a4a'][R() * 5 | 0]).toArray(Q, i * 3); H[i] = R() < 0.93 ? 1 : 0; });
    g.setAttribute('iA', new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute('iSh', new THREE.InstancedBufferAttribute(S, 3)); g.setAttribute('iSk', new THREE.InstancedBufferAttribute(K, 3)); g.setAttribute('iPa', new THREE.InstancedBufferAttribute(Q, 3)); g.setAttribute('iH', new THREE.InstancedBufferAttribute(H, 1)); g.setAttribute('instanceMatrix', M);
    this.g = g; const U = { ...light, ...ink, uT2: light.uT }; const vs = h => 'attribute mat4 instanceMatrix;\n' + VERT(h);
    this.mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vs(false), fragmentShader: `${LIGHT}varying vec3 vN,vP,vC;void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float d=dot(n,uKey);vec3 c=vC*mix(uShade*.42,uKeyC*.36,smoothstep(0.,.06,d)*uPower);c+=vC*lamps(vP,n,.3)*.2;float f=1.-max(dot(n,v),0.);c+=uRimC*smoothstep(.6,.66,f)*smoothstep(0.,.2,dot(n,uRimD)+.35)*.5*(.4+.6*uPower);gl_FragColor=vec4(fogged(c,vP),1.);}` });
    this.hull = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, vertexShader: vs(true), fragmentShader: `uniform vec3 uInkC;${LIGHT}varying vec3 vN,vP,vC;void main(){gl_FragColor=vec4(fogged(uInkC,vP),1.);}` });
    this.root = new THREE.Group(); for (const m of [this.mat, this.hull]) { const o = new THREE.Mesh(g, m); o.frustumCulled = false; this.root.add(o); } this.count(n);
  }
  count(k) { this.g.instanceCount = Math.round(this.max * k); }
  dispose() { this.g.dispose(); this.mat.dispose(); this.hull.dispose(); this.root.removeFromParent(); }
}
