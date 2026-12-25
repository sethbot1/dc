// What every surface in the game shares: the fog, the sky light, the moon or sun with its shadow, and the lights of the cars.
import { THREE } from '../util.js';
export const CARS = 6;
const V = n => Array.from({ length: n }, () => new THREE.Vector4()), C = n => Array.from({ length: n }, () => new THREE.Vector3());
export const U = {
  uT: { value: 0 }, uFog: { value: new THREE.Color() }, uFogK: { value: new THREE.Vector4(0.004, 0.02, 0, 0.5) }, uSunD: { value: new THREE.Vector3(0.3, 0.6, 0.4).normalize() }, uSunC: { value: new THREE.Color() }, uSky: { value: new THREE.Color() }, uGnd: { value: new THREE.Color() },
  uShM: { value: new THREE.Matrix4() }, uShT: { value: null }, uShK: { value: 0 }, uShM2: { value: new THREE.Matrix4() }, uShT2: { value: null }, uShB: { value: new THREE.Vector2(0.0009, 0.002) }, uHaze: { value: new THREE.Color() }, uDry: { value: 0 }, uWet: { value: 1 }, uRain: { value: 0 }, uWx: { value: new THREE.Vector2() }, uMoss: { value: new THREE.Vector4(0.035, 0.06, 0.022, 0) }, uDust: { value: new THREE.Vector4() }, uPow: { value: 1 }, uEnv: { value: null }, uCP: { value: V(CARS) }, uCF: { value: V(CARS) }, uCG: { value: C(CARS) }, uCN: { value: 0 }, uNL: { value: V(8) }, uNC: { value: C(8) },
};
export const COMMON = `
precision highp float;precision highp int;
uniform float uT,uShK,uWet,uRain,uPow;uniform mat4 uShM2;uniform sampler2D uShT2;uniform vec2 uShB;uniform float uDry;uniform vec2 uWx;uniform vec4 uMoss,uDust;uniform vec3 uHaze;uniform vec3 uFog,uSunD,uSunC,uSky,uGnd;uniform vec4 uFogK;uniform mat4 uShM;uniform sampler2D uShT;uniform vec4 uCP[${CARS}],uCF[${CARS}];uniform vec3 uCG[${CARS}];uniform int uCN;
float h1(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.7)*.15+vn(p*8.3)*.08;}
float shLook(sampler2D t,vec3 c,float b,float k){vec2 px=1./vec2(textureSize(t,0));vec2 f=fract(c.xy/px-.5),o=(floor(c.xy/px-.5)+.5)*px;vec4 q=vec4(step(c.z-b,texture2D(t,o).r),step(c.z-b,texture2D(t,o+vec2(px.x,0.)).r),step(c.z-b,texture2D(t,o+vec2(0.,px.y)).r),step(c.z-b,texture2D(t,o+px).r));return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
// near the car: a sharp map redrawn every frame. everywhere else: one of the whole place, drawn once
float shadow(vec3 p,vec3 n){if(uShK<.01)return 1.;vec3 g=(uShM2*vec4(p+n*.35,1.)).xyz,c=(uShM*vec4(p+n*.1,1.)).xyz;vec2 e=min(c.xy,1.-c.xy);float k=c.z<1.?smoothstep(0.,.05,min(e.x,e.y)):0.,s=1.;if(k<1.&&g.x>0.&&g.y>0.&&g.x<1.&&g.y<1.&&g.z<1.)s=shLook(uShT2,g,uShB.y,1.);if(k>0.)s=mix(s,shLook(uShT,c,uShB.x,1.),k);return mix(1.,s,uShK);}
// headlight pools, brake glow and neon under the cars. k: how much a surface cares about facing the light
vec3 carLight(vec3 p,vec3 n,int skip){vec3 s=vec3(0.);for(int i=0;i<uCN;i++){if(i==skip)continue;vec3 d=p-uCP[i].xyz,f=uCF[i].xyz;float q=dot(d,d);if(q>8100.||dot(f,f)<.5)continue;float z=dot(d,f);vec3 r=normalize(cross(vec3(0.,1.,0.),f));float x=dot(d,r),y=d.y;
 if(z>1.9&&uCP[i].w>0.){float w=z-1.6,a=x/(w*.62+.7),b=x/(w*.2+.75);float up=smoothstep(.17,.0,(y-.66)/w);vec3 l=normalize(uCP[i].xyz+vec3(0.,.8,0.)+f*2.-p);float nl=max(dot(n,l),0.);s+=vec3(1.,.93,.8)*(1.-.68*uDry)*uCP[i].w*(exp(-a*a*1.5)*1.1+exp(-b*b*1.4)*2.2)*up*(.38+.62*nl)*smoothstep(1.9,5.5,z)*(3.4/(1.+w*w*.0055))*smoothstep(88.,50.,w);}
 float dz=z+2.35;float rr=x*x*.55+dz*dz*(dz>0.?6.:1.)+y*y;s+=mix(vec3(1.,.05,.03),vec3(.26,.035,.012),uDry)*uCF[i].w/(1.+rr*.55)*step(q,400.);
 vec2 g=max(abs(vec2(x,z))-vec2(.75,1.9),0.);s+=uCG[i]*exp(-dot(g,g)*1.5)*smoothstep(1.2,.0,abs(y))*2.6;}return s;}
vec3 fogged(vec3 c,vec3 p,vec3 cam){vec3 d=p-cam;float L=length(d);vec3 r=d/max(L,.001);float k=uFogK.y,h=max(cam.y-uFogK.z,-20.),f=r.y*k;float a=uFogK.x*exp(-h*k)*(abs(f*L)>.001?(1.-exp(-f*L))/f:L);float m=1.-exp(-max(a,0.));vec3 t=mix(uFog,uHaze,smoothstep(260.,1100.,L))+uSunC*uFogK.w*pow(max(dot(r,uSunD),0.),6.)*.5*(1.-uDry*.7);return mix(c,t,clamp(m,0.,1.));}
vec3 ambient(vec3 n){return mix(uGnd,uSky,n.y*.5+.5);}
`;
export const VERT = `attribute vec4 mat;attribute vec3 lit;varying vec3 vP,vN,vC,vL;varying vec4 vM;varying vec2 vU;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vC=color;vM=mat;vL=lit;vU=uv;gl_Position=projectionMatrix*viewMatrix*w;}`;
// blending that leaves the "how wet is this pixel" channel alone
export const keepA = m => { m.blending = THREE.CustomBlending; m.blendSrc = m._add ? THREE.OneFactor : THREE.SrcAlphaFactor; m.blendDst = m._add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor; m.blendEquation = THREE.AddEquation; m.blendSrcAlpha = THREE.ZeroFactor; m.blendDstAlpha = THREE.OneFactor; m.transparent = true; m.depthWrite = false; return m; };
export const mat = (vertexShader, fragmentShader, uniforms = {}, o = {}) => new THREE.ShaderMaterial({ vertexShader, fragmentShader: COMMON + fragmentShader, uniforms: { ...U, ...uniforms }, vertexColors: true, ...o });
