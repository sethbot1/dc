// The wet court: painted asphalt, puddles, a true mirror image of the scene, and the players' shadows from two floodlights.
import { THREE } from '../util.js';
import { light, LIGHT } from './toon.js';
export function floorMat(paint) {
  return new THREE.ShaderMaterial({
    uniforms: { ...light, paint: { value: paint }, refl: { value: null }, uTM: { value: new THREE.Matrix4() }, uWet: { value: 1 }, uRain: { value: 0 }, uHas: { value: 1 },
      sh1: { value: null }, sh2: { value: null }, uS1: { value: new THREE.Matrix4() }, uS2: { value: new THREE.Matrix4() } },
    vertexShader: `uniform mat4 uTM;varying vec4 vR;varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vR=uTM*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `${LIGHT}uniform sampler2D paint,refl,sh1,sh2;uniform mat4 uS1,uS2;uniform float uWet,uRain,uHas;varying vec4 vR;varying vec3 vP;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}
float shadow(sampler2D s,mat4 m){vec4 q=m*vec4(vP,1.);vec2 u=q.xy*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;float a=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)a+=textureLod(s,u+vec2(i,j)*.0011,0.).r;return smoothstep(.25,.75,a/9.);}
void main(){vec2 w=vP.xz;vec2 u=vec2(w.x/28.+.5,(5.-w.y)/28.+.5);vec4 pt=texture2D(paint,u);
 float g=vn(w*38.)*.5+vn(w*90.)*.5;vec3 a=pt.rgb*(.82+.3*g);
 float pud=smoothstep(.50,.62,fb(w*.42+vec2(3.1,8.7)))*uWet;float damp_=smoothstep(.3,.6,fb(w*.23+11.))*uWet;a*=1.-.38*damp_-.22*pud;
 vec3 n=vec3(0.,1.,0.);float k=dot(n,uKey);vec3 c=a*mix(uShade*.55,uKeyC*.55,.55*uPower);vec3 l=lamps(vP,n,.0);c+=a*l*.95;
 float s1=shadow(sh1,uS1),s2=shadow(sh2,uS2);c*=mix(vec3(1.),uShade*.55+.12,max(s1*.72,s2*.5)*uPower);
 // the mirror, broken up by the grain of the asphalt and by ripples in the puddles
 vec3 v=normalize(cameraPosition-vP);float fr=pow(1.-max(v.y,0.),3.2);vec2 rip=vec2(0.);
 if(uRain>0.)for(int i=0;i<3;i++){vec2 q=w*(1.7+float(i)*.6)+float(i)*3.7;vec2 id=floor(q);float t=fract(uT*.9+h(id));vec2 o=fract(q)-vec2(.3+.4*h(id+1.),.3+.4*h(id+2.));float r=length(o);rip+=normalize(o+1e-4)*sin((r-t*.45)*60.)*exp(-abs(r-t*.45)*26.)*(1.-t)*.6*uRain;}
 vec2 nz=(vec2(vn(w*22.),vn(w*22.+50.))-.5)*mix(.05,.004,pud)+rip*.012*(.3+pud);vec2 ruv=vR.xy/vR.w+nz*vec2(1.,2.2);
 vec3 m=texture2D(refl,ruv).rgb;if(pud<.98){m=m*.4+.2*(texture2D(refl,ruv+vec2(0.,.012)).rgb+texture2D(refl,ruv-vec2(0.,.012)).rgb+texture2D(refl,ruv+vec2(.006,0.)).rgb);}
 float amt=uWet*uHas*mix(.10+.40*fr,.34+.56*fr,pud)*(.55+.45*damp_+pud*.4);c=mix(c,m,clamp(amt,0.,.86));
 gl_FragColor=vec4(fogged(c,vP),1.);}`,
  });
}
