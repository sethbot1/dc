// The cel look. Three materials share one lighting model: players (posed by bone matrices), scenery, and the ink hull.
import { THREE, col } from '../util.js';
export const BONES = 20;

// Every material looks at the same light values, so changing the mood repaints the whole court at once.
export const light = {
  uKey: { value: new THREE.Vector3(-0.45, 0.72, 0.52).normalize() }, uKeyC: { value: col('#ffe2b8') },
  uRimD: { value: new THREE.Vector3(0.55, 0.35, -0.76).normalize() }, uRimC: { value: col('#ff8a2a') }, uRim2: { value: col('#4a7dff') },
  uShade: { value: col('#4a3a78') }, uAmb: { value: 1 },
  uFog: { value: col('#241a3a') }, uFogR: { value: new THREE.Vector2(26, 90) },
  uLP: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 9, 0, 14)) }, uLC: { value: Array.from({ length: 6 }, () => col('#000')) },
  uPower: { value: 1 }, uT: { value: 0 }, uHype: { value: 0 },
};
const LIGHT = /* glsl */`
uniform vec3 uKey,uKeyC,uRimD,uRimC,uRim2,uShade,uFog;uniform vec2 uFogR;uniform float uAmb,uPower,uT;
uniform vec4 uLP[6];uniform vec3 uLC[6];
vec3 lamps(vec3 p,vec3 n,float wrap){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 d=uLP[i].xyz-p;float l=length(d);float a=clamp(1.-l/uLP[i].w,0.,1.);s+=uLC[i]*a*a*clamp(dot(n,d/l)*(1.-wrap)+wrap,0.,1.);}return s*uPower;}
vec3 fogged(vec3 c,vec3 p){float d=distance(cameraPosition,p);return mix(c,uFog,smoothstep(uFogR.x,uFogR.y,d)*.92);}`;

const POSE_V = /* glsl */`
uniform mat4 B[${BONES}];attribute vec4 bi;attribute vec4 bw;
mat4 skin(){return B[int(bi.x)]*bw.x+B[int(bi.y)]*bw.y+B[int(bi.z)]*bw.z+B[int(bi.w)]*bw.w;}`;

export function playerMat(map) {
  return new THREE.ShaderMaterial({
    uniforms: { ...light, B: { value: Array.from({ length: BONES }, () => new THREE.Matrix4()) }, pal: { value: Array.from({ length: 16 }, () => col('#888')) }, map: { value: map }, uFlash: { value: 0 }, uGlow: { value: 0 }, uGlowC: { value: col('#ffb03a') } },
    vertexShader: `${POSE_V}
attribute float pid;varying vec3 vN,vP;varying vec2 vUv;flat varying float vId;
void main(){mat4 m=modelMatrix*skin();vec4 p=m*vec4(position,1.);vP=p.xyz;vN=normalize(mat3(m)*normal);vUv=uv;vId=pid;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `${LIGHT}
uniform vec3 pal[16];uniform sampler2D map;uniform float uFlash,uGlow;uniform vec3 uGlowC;varying vec3 vN,vP;varying vec2 vUv;flat varying float vId;
void main(){int id=int(vId+.5);vec3 a=id==0?texture2D(map,vUv).rgb:pal[id];
 vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(!gl_FrontFacing)n=-n;
 float d=dot(n,uKey);float lit=smoothstep(.02,.07,d),hi=smoothstep(.62,.67,d);
 vec3 sh=a*uShade*1.25;vec3 c=mix(sh,a*uKeyC,lit*uPower);c=mix(c,a*uKeyC*1.16+.02,hi*.75*uPower);
 c+=a*lamps(vP,n,.35)*.16;{float q=max(c.r,max(c.g,c.b));c*=1./max(1.,q/.93);}
 // hard-edged light around the silhouette: warm from behind on one side, cool on the other
 float f=1.-max(dot(n,v),0.);float r1=smoothstep(.56,.62,f)*smoothstep(-.05,.2,dot(n,uRimD)),r2=smoothstep(.62,.68,f)*smoothstep(.1,.35,dot(n,normalize(vec3(-uRimD.x,.15,uRimD.z))));
 c=mix(c,uRimC*1.12+a*.12,r1*.85*(.35+.65*uPower));c+=uRim2*r2*(.14+a*.5)*.7;
 // skin and shoes catch a crisp highlight
 if(id==1||id==8||id==9){vec3 h=normalize(uKey+v);c+=uKeyC*smoothstep(.962,.972,dot(n,h))*(id==1?.16:.34)*uPower;}
 c+=uGlowC*uGlow*(r1+r2+.12)*1.6;c=mix(c,vec3(1.6),uFlash);gl_FragColor=vec4(fogged(c,vP),1.);}`,
  });
}
export function inkMat(shared) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, uniforms: { ...light, B: shared.uniforms.B, uInk: ink.uInk, uInkC: ink.uInkC, uRes: ink.uRes },
    vertexShader: `${POSE_V}uniform float uInk;uniform vec2 uRes;varying vec3 vP;
void main(){mat4 m=modelMatrix*skin();vec4 w=m*vec4(position,1.);vP=w.xyz;vec4 p=projectionMatrix*viewMatrix*w;vec3 n=mat3(viewMatrix)*mat3(m)*normal;vec2 o=normalize(n.xy+1e-5);
 p.xy+=o*uInk/uRes*2.*clamp(p.w,1.,14.)*mix(1.,.55,smoothstep(5.,14.,p.w));gl_Position=p;}`,
    fragmentShader: `uniform vec3 uInkC;${LIGHT}varying vec3 vP;void main(){gl_FragColor=vec4(fogged(uInkC,vP),1.);}`,
  });
}
export const ink = { uInk: { value: 2.6 }, uInkC: { value: col('#0c0714') }, uRes: { value: new THREE.Vector2(1600, 900) } };

// Scenery: colour per vertex or a picture, softer three-step light, lamps as pools. o.glow makes it a light source.
export function envMat(o = {}) {
  const m = new THREE.ShaderMaterial({
    side: o.side || THREE.FrontSide, transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, vertexColors: true,
    uniforms: { ...light, map: { value: o.map || null }, uGlow: { value: o.glow || 0 }, uTint: { value: col(o.tint || '#ffffff') }, uOff: { value: new THREE.Vector2() } },
    defines: { ...(o.map ? { MAP: 1 } : {}), ...(o.cut ? { CUT: 1 } : {}), ...(o.power ? { POWER: 1 } : {}) },
    vertexShader: `varying vec3 vN,vP,vC;varying vec2 vUv;void main(){
#ifdef USE_INSTANCING
 vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
#else
 vec4 p=modelMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*normal);
#endif
 vP=p.xyz;vUv=uv;
#ifdef USE_COLOR
 vC=color;
#else
 vC=vec3(1.);
#endif
 gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `${LIGHT}uniform sampler2D map;uniform float uGlow;uniform vec3 uTint;uniform vec2 uOff;varying vec3 vN,vP,vC;varying vec2 vUv;
void main(){vec4 t=vec4(1.);
#ifdef MAP
 t=texture2D(map,vUv+uOff);
#endif
#ifdef CUT
 if(t.a<.42)discard;
#endif
 vec3 a=t.rgb*vC*uTint,n=normalize(vN);if(!gl_FrontFacing)n=-n;float d=dot(n,uKey);float k=.5*smoothstep(-.1,0.,d)+.5*smoothstep(.45,.55,d);
 vec3 c=a*mix(uShade*.62,uKeyC*.62,k*uPower)*uAmb;vec3 l=lamps(vP,n,.25);float L=max(l.r,max(l.g,l.b));l*=(floor(L*5.+.5)/5.+.04)/(L+.04)*.6+.4;c+=a*l;{float q=max(c.r,max(c.g,c.b));c*=1./max(1.,q/.9);}
 float g=uGlow;
#ifdef POWER
 g*=uPower;
#endif
 c=mix(c,a*(1.+g),step(.001,uGlow));gl_FragColor=vec4(fogged(c,vP),t.a);}`,
  });
  return m;
}
// ink hull for solid props (no bones)
export function propInk() {
  return new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { ...light, ...ink },
    vertexShader: `uniform float uInk;uniform vec2 uRes;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 p=projectionMatrix*viewMatrix*w;vec3 n=mat3(viewMatrix)*mat3(modelMatrix)*normal;p.xy+=normalize(n.xy+1e-5)*uInk/uRes*2.*clamp(p.w,1.,12.)*.8;gl_Position=p;}`,
    fragmentShader: `uniform vec3 uInkC;${LIGHT}varying vec3 vP;void main(){gl_FragColor=vec4(fogged(uInkC,vP),1.);}` });
}
export { LIGHT };
