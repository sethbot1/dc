// The camera's finish: glow from anything brighter than white, a light grade, grain, speed blur and impact flash.
import { THREE } from '../util.js';
const V = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post {
  constructor(renderer) {
    this.r = renderer; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.sc = new THREE.Scene(); this.sc.add(this.quad); this.quad.frustumCulled = false;
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: f, depthTest: false, depthWrite: false });
    this.down = M({ t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } }, `varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;
vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(8.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(1.0,1.35,l);}return c;}
void main(){gl_FragColor=vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`);
    this.up = M({ t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() } }, `varying vec2 v;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*1.5708+.785;c+=texture2D(t,v+vec2(cos(a),sin(a))*px*1.6).rgb*2.;}gl_FragColor=vec4(texture2D(b,v).rgb+c/12.,1.);}`);
    this.fin = M({ t: { value: null }, b: { value: null }, uB: { value: 0.8 }, uTime: { value: 0 }, uHit: { value: 0 }, uZoom: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) }, uSat: { value: 1.08 }, uVig: { value: 0.42 }, uDim: { value: 0 }, uA: { value: 1.7 }, uLift: { value: new THREE.Color(0.012, 0.004, 0.03) } },
      `varying vec2 v;uniform sampler2D t,b;uniform float uB,uTime,uHit,uZoom,uSat,uVig,uDim,uA;uniform vec2 uC;uniform vec3 uLift;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c;if(uZoom>.001){c=vec3(0.);for(int i=0;i<9;i++)c+=texture2D(t,mix(v,uC,float(i)/8.*uZoom*.12)).rgb;c/=9.;}else c=texture2D(t,v).rgb;
 vec3 g=texture2D(b,v).rgb;c+=g*uB;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,uSat);c+=uLift*(1.-l);
 // soft shoulder: colours stay flat like paint, only real light sources roll off to white
 vec3 x=max(c-.8,0.);c=min(c,.8)+x/(1.+x*2.4);c=mix(c,c*c*(3.-2.*c),.18);
 vec2 p=(v-.5)*vec2(uA,1.);c*=1.-uVig*smoothstep(.45,1.15,length(p));c+=(h(v*913.+uTime)-.5)*.018;c*=1.-uDim;
 if(uHit>0.){float k=dot(c,vec3(.33));c=mix(c,mix(vec3(.05,.02,.08),vec3(1.,.95,.86),step(.36,k)),uHit);}
 c=pow(max(c,0.),vec3(1./2.2));gl_FragColor=vec4(c,1.);}`);
    this.levels = []; this.bloom = true;
  }
  size(w, h, ms) {
    this.free(); const o = { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: false };
    this.main = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: ms, depthBuffer: true });
    let a = w >> 1, b = h >> 1; for (let i = 0; i < 6 && b > 8; i++) { this.levels.push([new THREE.WebGLRenderTarget(a, b, o), new THREE.WebGLRenderTarget(a, b, o)]); a >>= 1; b >>= 1; }
    this.fin.uniforms.uA.value = w / h;
  }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  finish(time) {
    const L = this.levels; let src = this.main.texture, w = this.main.width, h = this.main.height;
    if (this.bloom) {
      L.forEach(([d], i) => { const u = this.down.uniforms; u.t.value = src; u.px.value.set(1 / w, 1 / h); u.first.value = i ? 0 : 1; this.pass(this.down, d); src = d.texture; w = d.width; h = d.height; });
      let t = L[L.length - 1][0]; for (let i = L.length - 2; i >= 0; i--) { const u = this.up.uniforms; u.t.value = t.texture; u.b.value = L[i][0].texture; u.px.value.set(1 / t.width, 1 / t.height); this.pass(this.up, L[i][1]); t = L[i][1]; }
      this.fin.uniforms.b.value = t.texture;
    } else this.fin.uniforms.b.value = black();
    this.fin.uniforms.t.value = this.main.texture; this.fin.uniforms.uTime.value = time % 10; this.pass(this.fin, null);
  }
  free() { this.main?.dispose(); for (const p of this.levels) p.forEach(t => t.dispose()); this.levels = []; }
  dispose() { this.free(); for (const m of [this.down, this.up, this.fin]) m.dispose(); this.quad.geometry.dispose(); _b?.dispose(); _b = null; }
}
let _b = null; const black = () => { if (!_b) { _b = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); _b.needsUpdate = true; } return _b; };
