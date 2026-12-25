// The camera's finish: reflections on the wet road, glow, a film-like grade, speed blur and grain.
import { THREE } from '../util.js';
const V = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`, H = THREE.HalfFloatType;
export class Post {
  constructor(renderer) {
    this.r = renderer; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.sc = new THREE.Scene(); this.sc.add(this.quad); this.quad.frustumCulled = false; this.levels = []; this.bloom = 1; this.ssr = 2;
    const M = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: f, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
    // walks the reflected ray across the picture that was just drawn. alpha of the picture says how wet each pixel is
    this.ray = M({ t: { value: null }, d: { value: null }, P: { value: new THREE.Matrix4() }, I: { value: new THREE.Matrix4() }, W: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() }, uT: { value: 0 }, uRain: { value: 0 }, uN: { value: 26 } }, `precision highp float;varying vec2 v;uniform sampler2D t,d;uniform mat4 P,I,W;uniform vec2 px;uniform float uT,uRain,uN;
vec3 vp(vec2 u){float z=texture2D(d,u).r;vec4 q=I*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}float hh(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
void main(){float wet=texture2D(t,v).a;gl_FragColor=vec4(0.);if(wet<.02)return;vec3 p=vp(v);if(-p.z>220.)return;
 vec3 a=vp(v+vec2(px.x,0.))-p,b=p-vp(v-vec2(px.x,0.)),c=vp(v+vec2(0.,px.y))-p,e=p-vp(v-vec2(0.,px.y));vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(e.z)?c:e;vec3 n=normalize(cross(dx,dy));
 vec3 w=(W*vec4(p,1.)).xyz;float far=clamp(1.+p.z/60.,0.,1.);vec2 q=w.xz;vec2 g=vec2(vn(q*2.3)-.5,vn(q*2.3+9.)-.5)*(1.-wet)*.045;
 if(uRain>.0&&wet>.4){for(int i=0;i<2;i++){vec2 s=q*(3.+float(i)*1.7),c0=floor(s);float ph=fract(uT*1.3+h2(c0+float(i)*7.));vec2 o=fract(s)-.5-(vec2(h2(c0+1.),h2(c0+2.))-.5)*.4;float r=length(o);g+=o/max(r,.01)*sin((r-ph*.5)*48.)*exp(-abs(r-ph*.5)*22.)*(1.-ph)*.035*far*uRain;}}
 vec3 up=mat3(inverse(W))*vec3(g.x,0.,g.y);n=normalize(n+up*(.4+.6*far));vec3 vd=normalize(p),r=reflect(vd,n);if(r.z>.55)return;
 float j=hh(gl_FragCoord.xy),L=.12+.02*-p.z,pl=0.;vec2 u=v;float hit=0.;vec3 s=p;int N=int(uN);
 for(int i=0;i<40;i++){if(i>=N)break;float T=L*(1.+j*.35);s=p+r*T;vec4 k=P*vec4(s,1.);if(k.w<.05)break;vec2 uu=k.xy/k.w*.5+.5;if(uu.x<0.||uu.x>1.||uu.y>1.||uu.y<0.){u=uu;hit=-1.;break;}u=uu;float z=vp(u).z,dz=z-s.z;if(dz>0.&&dz<(L-pl)*1.5+.25){hit=1.;break;}pl=L;L=L*1.22+.09;}
 if(hit>.5){float lo=pl,hi=L*(1.+j*.35);for(int i=0;i<5;i++){float m=(lo+hi)*.5;s=p+r*m;vec4 k=P*vec4(s,1.);u=k.xy/k.w*.5+.5;if(vp(u).z>s.z)hi=m;else lo=m;}}
 else if(hit<-.5)return;
 vec2 ed=smoothstep(vec2(0.),vec2(.09,.06),u)*smoothstep(vec2(0.),vec2(.09,.03),1.-u);float f=pow(1.-max(dot(-vd,n),0.),3.);float k=ed.x*ed.y*(.12+.88*f);if(texture2D(t,u).a>.02&&hit>.5&&length(s-p)<1.)k*=.3;
 gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(5.))*k,k);}`);
    this.blur = M({ t: { value: null }, m: { value: null }, px: { value: new THREE.Vector2() } }, `varying vec2 v;uniform sampler2D t,m;uniform vec2 px;void main(){float w=texture2D(m,v).a;gl_FragColor=vec4(0.);if(w<.02)return;float r=mix(3.4,.9,smoothstep(.3,.9,w));vec4 s=vec4(0.);float a=0.;for(int i=-4;i<=4;i++){vec2 o=vec2(sin(float(i)*2.4)*.55,float(i))*px*r;float k=exp(-float(i*i)*.09)*step(.02,texture2D(m,v+o).a);s+=texture2D(t,v+o)*k;a+=k;}gl_FragColor=s/max(a,.001);}`);
    this.comp = M({ t: { value: null }, s: { value: null } }, `varying vec2 v;uniform sampler2D t,s;void main(){vec4 c=texture2D(t,v),r=texture2D(s,v);gl_FragColor=vec4(c.rgb*(1.-.72*c.a*r.a)+r.rgb*c.a*.8,c.a);}`);
    this.down = M({ t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } }, `varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;
vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(9.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(2.,3.6,l);}return c;}
void main(){gl_FragColor=vec4(s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625,1.);}`);
    this.up = M({ t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() } }, `varying vec2 v;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*1.5708+.785;c+=texture2D(t,v+vec2(cos(a),sin(a))*px*1.6).rgb*2.;}gl_FragColor=vec4(texture2D(b,v).rgb+c/12.,1.);}`);
    this.fin = M({ t: { value: null }, b: { value: null }, uB: { value: 0.5 }, uTime: { value: 0 }, uZoom: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.45) }, uA: { value: 1.7 }, uExp: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uShad: { value: new THREE.Color(0, 0, 0) }, uSat: { value: 1.12 }, uDim: { value: 0 }, uHit: { value: 0 } }, `varying vec2 v;uniform sampler2D t,b;uniform float uB,uTime,uZoom,uA,uExp,uSat,uDim,uHit;uniform vec2 uC;uniform vec3 uTint,uShad;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c;vec2 q=v-uC;float e=dot(q*vec2(uA*.7,1.),q*vec2(uA*.7,1.));if(uZoom>.004){float k=uZoom*smoothstep(.02,.34,e)*.09,j=h(v*713.+uTime);c=vec3(0.);for(int i=0;i<8;i++)c+=min(texture2D(t,v-q*k*(float(i)+j)/8.).rgb,vec3(9.));c/=8.;}else c=texture2D(t,v).rgb;
 float ca=(.0005+uZoom*.0005)*smoothstep(.05,.4,e);float cm=.8*(1.-smoothstep(.05,.3,uZoom));c.r=mix(c.r,texture2D(t,v+q*ca*2.).r,cm);c.b=mix(c.b,texture2D(t,v-q*ca*2.).b,cm);
 vec3 g=texture2D(b,v).rgb;c+=g*uB;if(uZoom>.3){float an=atan(q.y,q.x*uA)*46.,id=floor(an),r1=h(vec2(id,3.)),fz=fract(length(q)*.55-uTime*(1.5+floor(r1*3.)*.5)+r1*9.);float ln=step(.8,h(vec2(id,7.)))*smoothstep(.5,.1,abs(fract(an)-.5))*smoothstep(.0,.05,fz)*smoothstep(.22,.05,fz)*smoothstep(.10,.55,e);c+=(vec3(.05)+c*.5)*ln*smoothstep(.3,1.,uZoom);}c*=uExp;float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,uSat);c+=uShad*exp(-l*5.);c*=uTint;vec3 f=film(c*.92);float mx=max(max(c.r,c.g),c.b);f=mix(f,vec3(dot(f,vec3(.33))),smoothstep(5.,26.,mx)*.5);c=f;
 vec2 p=(v-.5)*vec2(uA,1.);c*=1.-.46*smoothstep(.42,1.25,length(p));c=mix(c,vec3(1.,.96,.9),uHit);c*=1.-uDim;c=pow(max(c,0.),vec3(1./2.2))+(h(v*913.+uTime)-.5)*.016;gl_FragColor=vec4(c,1.);}`);
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
  }
  size(w, h, ms) {
    this.free(); const o = { type: H, depthBuffer: false, generateMipmaps: false }, T = (a, b, q = o) => new THREE.WebGLRenderTarget(Math.max(1, a), Math.max(1, b), q); const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); dt.minFilter = dt.magFilter = THREE.NearestFilter;
    this.main = T(w, h, { type: H, samples: ms, depthBuffer: true, depthTexture: dt, generateMipmaps: false }); if (this.ssr) { const k = this.ssr > 1 ? 1 : 2, a = Math.round(w / (k === 1 ? 1.5 : 2)), b = Math.round(h / (k === 1 ? 1.5 : 2)); this.s1 = T(a, b); this.s2 = T(a, b); this.cmp = T(w, h); }
    let a = w >> 1, b = h >> 1; for (let i = 0; i < 6 && b > 8; i++) { this.levels.push([T(a, b), T(a, b)]); a >>= 1; b >>= 1; } this.fin.uniforms.uA.value = w / h;
  }
  pass(m, to) { this.quad.material = m; this.r.setRenderTarget(to); this.r.render(this.sc, this.cam); }
  finish(time, cam, rain, wet, vp) {
    const L = this.levels, M = this.main; let base = M;
    if (this.ssr && wet) { const u = this.ray.uniforms; u.t.value = M.texture; u.d.value = M.depthTexture; u.P.value.copy(cam.projectionMatrix); u.I.value.copy(cam.projectionMatrixInverse); u.W.value.copy(cam.matrixWorld); u.px.value.set(1 / M.width, 1 / M.height); u.uT.value = time % 100; u.uRain.value = rain; u.uN.value = this.ssr > 1 ? 30 : 20; this.pass(this.ray, this.s1); const b = this.blur.uniforms; b.t.value = this.s1.texture; b.m.value = M.texture; b.px.value.set(1 / this.s1.width, 1 / this.s1.height); this.pass(this.blur, this.s2); this.comp.uniforms.t.value = M.texture; this.comp.uniforms.s.value = this.s2.texture; this.pass(this.comp, this.cmp); base = this.cmp; }
    if (this.bloom) { let src = base.texture, w = base.width, h = base.height; L.forEach(([d], i) => { const u = this.down.uniforms; u.t.value = src; u.px.value.set(1 / w, 1 / h); u.first.value = i ? 0 : 1; this.pass(this.down, d); src = d.texture; w = d.width; h = d.height; }); let t = L[L.length - 1][0]; for (let i = L.length - 2; i >= 0; i--) { const u = this.up.uniforms; u.t.value = t.texture; u.b.value = L[i][0].texture; u.px.value.set(1 / t.width, 1 / t.height); this.pass(this.up, L[i][1]); t = L[i][1]; } this.fin.uniforms.b.value = t.texture; } else this.fin.uniforms.b.value = this.black;
    this.fin.uniforms.t.value = base.texture; this.fin.uniforms.uTime.value = time % 10; this.r.setRenderTarget(null); this.r.setViewport(...vp); this.r.setScissor(...vp); this.r.setScissorTest(true); this.quad.material = this.fin; this.r.render(this.sc, this.cam); this.r.setScissorTest(false);
  }
  free() { this.main?.depthTexture?.dispose(); this.main?.dispose(); for (const k of ['s1', 's2', 'cmp']) { this[k]?.dispose(); this[k] = null; } for (const p of this.levels) p.forEach(t => t.dispose()); this.levels = []; }
  dispose() { this.free(); for (const m of [this.ray, this.blur, this.comp, this.down, this.up, this.fin]) m.dispose(); this.quad.geometry.dispose(); this.black.dispose(); }
}
