// The sky: gradient, stars, a moon or a low sun, drifting cloud, and either mountains or a lit skyline on the horizon.
import { THREE } from '../util.js';
import { mat } from './common.js';
export function skyMat(o) {
  const c = k => ({ value: new THREE.Color(k) }); const m = mat(`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.);gl_Position=p.xyww;}`, `varying vec3 vD;uniform vec3 uTop,uMid,uHor,uRid,uCloud;uniform float uStar,uScape,uDisc,uCl,uNight;
#ifdef STOPS
uniform vec4 uSt[STOPS];
#endif

float ridge(float a,float s,float o){return fb(vec2(a*s+o,o*1.7))*1.0+abs(vn(vec2(a*s*2.3+o,3.))-.5)*.5;}
void main(){float az=0.;vec3 d=normalize(vD);float y=d.y,a=atan(d.x,d.z);vec3 c=mix(uMid,uTop,smoothstep(.08,.75,y));c=mix(uHor,c,smoothstep(-.02,.24,y));float sd=max(dot(d,uSunD),0.);
#ifdef STOPS
az=dot(normalize(d.xz+1e-5),normalize(uSunD.xz));float yy=y*(1.+.22*(1.-az));c=uSt[0].rgb;for(int i=1;i<STOPS;i++)c=mix(c,uSt[i].rgb,smoothstep(uSt[i-1].w,uSt[i].w,yy));c=mix(c,uSt[2].rgb,.34*(.5-.5*az)*smoothstep(.2,.0,y));
{vec2 dn=normalize(d.xz+1e-5);vec2 q=vec2(dn.x*2.1-dn.y*1.5,y*13.+dn.x*1.1+dn.y*1.7);float k=smoothstep(.5,.86,fb(q+uT*.003)*.7+fb(q*vec2(2.4,1.5)+9.)*.42)*smoothstep(.03,.12,y)*smoothstep(.62,.2,y);c=mix(c,mix(uCloud,uSt[0].rgb,.5*pow(max(az,0.),3.)),k*uCl);}
c+=uSunC*(pow(sd,2600.)*uDisc*2.2+pow(sd,110.)*.10+pow(sd,14.)*.035);if(false)
#endif
c+=uSunC*(pow(sd,900.)*uDisc*6.+pow(sd,40.)*.10+pow(sd,7.)*.08);
 if(uStar>0.&&y>0.){vec2 g=vec2(a*70.,asin(y)*75.);vec2 i=floor(g);float s=h2(i);if(s>.93){vec2 f=fract(g)-.5-(vec2(h2(i+3.),h2(i+5.))-.5)*.7;float t=.6+.4*sin(uT*(1.+s*3.)+s*90.);c+=vec3(.8,.88,1.)*exp(-dot(f,f)*190.)*uStar*t*smoothstep(.05,.3,y)*(s-.92)*22.;}}

#ifdef STOPS
if(false)
#endif
 if(uCl>0.&&y>.01){vec2 q=d.xz/(y+.14)*1.1+uT*.004;float k=fb(q*1.3);k=smoothstep(.46,.86,k)*smoothstep(.02,.22,y);c=mix(c,uCloud+uSunC*pow(sd,5.)*.35,k*uCl);}
 if(uScape<.5){for(int i=0;i<4;i++){float f=float(i);float r=ridge(a,1.6+f*1.1,f*13.7)*(.30-f*.055)-.075+f*.004;float e=smoothstep(.0025,-.0025,y-r);float lit=smoothstep(.0,.12,r-y);vec3 rc=mix(uRid,uHor,.74-f*.2);rc+=uSunC*.03*max(0.,dot(normalize(vec3(sin(a),.3,cos(a))),uSunD));rc=mix(rc,uHor,lit*.55);c=mix(c,rc,e);}}
 else{for(int i=0;i<3;i++){float f=float(i),n=70.+f*26.;float s=a/6.2832*n+f*.37,b=floor(s),w=fract(s);float ht=(.05+.16*pow(h1(b+f*31.),2.2))*(1.-f*.22)*(uScape>1.5?.62:1.)+.01;
#ifdef STOPS
ht*=mix(.62,.16,smoothstep(-.1,.55,az));
#endif
float e=step(y,ht)*step(.05,w);vec3 bc=mix(uRid,uHor,.62-f*.2);vec2 g=vec2(w*(5.+f*2.),y*(150.-f*20.));float on=step(.62,h2(floor(g)+b*7.+f*3.));vec2 q=abs(fract(g)-.5);bc+=mix(vec3(1.,.72,.38),vec3(.55,.75,1.),step(.75,h1(b+9.)))*on*step(max(q.x*1.2,q.y),.33)*(.16+f*.2)*uNight*smoothstep(-.01,.03,y);if(h1(b+4.)>.86)bc+=vec3(1.,.08,.05)*smoothstep(.006,.0,length(vec2((w-.5)*.05,y-ht+.003)))*(.5+.5*sin(uT*2.+b))*3.*uNight;c=mix(c,bc,e);}}
 c=mix(c,uHor,smoothstep(.02,-.06,y));gl_FragColor=vec4(c,0.);}`, { uTop: c(o.top), uMid: c(o.mid), uHor: c(o.hor), uRid: c(o.rid), uCloud: c(o.cloud), uStar: { value: o.star }, uScape: { value: o.scape || 0 }, uDisc: { value: o.disc ?? 1 }, uCl: { value: o.cl ?? 0.7 }, uNight: { value: o.stops ? 0.12 : 1 }, uSt: { value: (o.stops || []).map(([y, k]) => { const q = new THREE.Color(k); return new THREE.Vector4(q.r, q.g, q.b, y); }) } }, { defines: o.stops ? { STOPS: o.stops.length } : {}, side: THREE.BackSide, depthWrite: false, vertexColors: false }); return m;
}
// the three times of day
export const TIMES = {
  night: { n: ['Midnight wet', 'Mezzanotte bagnata'], top: '#050a1c', mid: '#0f1d42', hor: '#2c3b6b', rid: '#070b1a', cloud: '#1b2650', star: 1, cl: 0.75, sun: [-0.42, 0.5, 0.62], sunC: '#8fb0ff', sunK: 0.42, sky: '#33467f', skyK: 0.42, gnd: '#141624', gndK: 0.45, fogC: '#1a274d', fog: 0.0052, fogH: 0.022, wet: 1, rain: 1, lamps: 1, exp: 1.12, tint: '#fbfbff', shad: '#02040c', shK: 0.7 },
  // golden hour on the coast. want: these colours are the ones that should end up on screen, so the film curve is taken out of them first
  sunset: { n: ['Golden hour', 'Ora d’oro'], want: 1, stops: [[0, '#ffad78'], [0.075, '#f58f7c'], [0.17, '#c97ca8'], [0.31, '#7a68a8'], [0.52, '#334782'], [0.95, '#203263']], top: '#334782', mid: '#c97ca8', hor: '#ffad78', rid: '#8a74ad', cloud: '#e6a08f', star: 0, cl: 0.36, sun: [-0.8, 0.36, 0.5], sunC: '#ffaa78', sunK: 3.0, sky: '#7674bc', skyK: 1.04, gnd: '#8f6c80', gndK: 0.52, fogC: '#b993b2', fog: 0.0031, fogH: 0.009, wet: 0, dry: 1, rain: 0, lamps: 0.4, exp: 1, tint: '#ffffff', shad: '#000000', shK: 0.94 },
  dawn: { n: ['Foggy dawn', 'Alba nella nebbia'], top: '#6d86a8', mid: '#9fb2c4', hor: '#d6d8d4', rid: '#5b6d80', cloud: '#c2ccd4', star: 0, cl: 0.5, sun: [0.5, 0.3, 0.75], sunC: '#ffe2bd', sunK: 0.95, sky: '#a9bdd0', skyK: 0.92, gnd: '#5c6058', gndK: 0.62, fogC: '#bccad2', fog: 0.0098, fogH: 0.03, wet: 0.8, rain: 0, lamps: 0.55, exp: 0.86, tint: '#f7fbff', shad: '#02060a', shK: 0.55, disc: 0.4 },
};
// what each place changes. wx: what is in the air [1 snow, 2 embers, 3 leaves; how much]. dust: what lies on the road. moss: what grows on the rocks
export const LOOK = {
  autumn: { all: { moss: [0.12, 0.062, 0.018], dust: [0.17, 0.062, 0.016, 0.62] }, night: {}, sunset: { wx: [3, 0.14] }, dawn: { wx: [3, 0.12], fogC: '#d2c0a8', hor: '#e6d6bc', fog: 0.0075 } },
  canyon: { all: { moss: [0.36, 0.17, 0.085], dust: [0.34, 0.165, 0.085, 0.8], rain: 0, wet: 0, wx: [3, 0] }, night: { hor: '#553a5c', mid: '#1c1c44', fogC: '#33243c', rid: '#150c18', fog: 0.0032, gnd: '#2e1a18', gndK: 0.6 }, sunset: { fogC: '#d09a80', rid: '#8a4a48', gnd: '#a05a38', fog: 0.0024 }, dawn: { top: '#7c9cc0', mid: '#c8bfb0', hor: '#f0cfa6', rid: '#a8705a', fogC: '#e6c4a0', cloud: '#e8d8c4', fog: 0.0042, sunK: 1.7, sunC: '#ffd0a0', gnd: '#8a5236', shK: 0.85 } },
  snow: { all: { moss: [0.55, 0.63, 0.74], dust: [0.52, 0.60, 0.70, 0.78], rain: 0 }, night: { wx: [1, 1], wet: 0.45, hor: '#3d5488', fogC: '#2c4070', sky: '#4a66a8', skyK: 0.42, gnd: '#2a3862', gndK: 0.5, fog: 0.0062 }, sunset: { wx: [1, 0.22], sunK: 2.2, skyK: 0.9, rid: '#8c86bc', gnd: '#8a7c9c' }, dawn: { wx: [1, 0.9], wet: 0.5, hor: '#dfe8ee', fogC: '#c4d4e0', mid: '#a6bdd2', skyK: 0.7, sunK: 0.8, fog: 0.011 } },
  lava: { all: { moss: [0.05, 0.045, 0.045], dust: [0.055, 0.05, 0.05, 0.66], rain: 0, wx: [2, 0.42] }, night: { top: '#07060d', mid: '#26121c', hor: '#7a2a16', rid: '#120608', cloud: '#4a1c18', fogC: '#42190f', star: 0.35, wet: 0.2, sky: '#5c3a48', skyK: 0.4, gnd: '#5a2010', gndK: 0.6, sunK: 0.3, fog: 0.0046 }, sunset: { fogC: '#a8685c', rid: '#5a3044', gnd: '#8a4a38' }, dawn: { top: '#3c3840', mid: '#6e5a58', hor: '#c07c52', rid: '#40302e', cloud: '#6a5550', fogC: '#8a6450', wet: 0.15, sky: '#8a8088', skyK: 0.7, gnd: '#6a3a28', sunC: '#ffb27a', fog: 0.007 } },
  tokyo: { night: { hor: '#5a3f72', mid: '#1a1c46', cloud: '#4a3560', fogC: '#2c2650', sky: '#40407e', gnd: '#241c30', gndK: 0.6, fog: 0.0029 }, dawn: { fog: 0.007 } },
  roma: { night: { rain: 0, wet: 0.8, hor: '#4a4266', fogC: '#2a2642', gnd: '#2c2018', gndK: 0.6, fog: 0.0036 }, sunset: { fogC: '#d8a088', gnd: '#a8744c', fog: 0.0024 }, dawn: { fog: 0.006 } },
  venezia: { night: { rain: 0, wet: 0.9, hor: '#3a4a74', fogC: '#24304e', gnd: '#241e20', gndK: 0.6, fog: 0.0062 }, sunset: { fog: 0.0036, gnd: '#8a6a68' }, dawn: { fog: 0.012, hor: '#e2dcd0' } },
};
// the scene colour that comes out of the finish (shaders/post.js, fin) as the given screen colour
export function unfilm(hex, exp, sat) { const q = new THREE.Color(hex), f = y => { y = Math.min(y, 0.93); const a = 2.51 - 2.43 * y, b = 0.03 - 0.59 * y, c = -0.14 * y; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a) / 0.92; }, r = f(q.r), g = f(q.g), b = f(q.b), l = r * 0.25 + g * 0.65 + b * 0.1, k = v => Math.max(0, l + (v - l) / sat) / exp; return q.setRGB(k(r), k(g), k(b)); }
