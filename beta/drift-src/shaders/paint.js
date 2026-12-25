// The cars: clear-coated paint with flakes, tinted glass, carbon, chrome and lamps, all reflecting the real street around them.
import { THREE } from '../util.js';
import { mat, keepA } from './common.js';
import { MAP } from '../engine/cargeo.js';
const VS = `attribute vec4 mat;varying vec3 vP,vN,vC,vO,vON;varying vec4 vM;varying vec2 vU;
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vO=position;vON=normal;vC=color;
#ifdef MODEL
vM=vec4(mat.xy,floor(mat.z*16.+.5),1.);vU=vec2(0.);
#else
vM=mat;vU=uv;
#endif
gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS = `varying vec3 vP,vN,vC,vO,vON;varying vec4 vM;varying vec2 vU;
uniform samplerCube uEnv;uniform sampler2D uMask,uLiv;uniform vec3 uCol,uLit;uniform vec4 uLP[3];uniform vec3 uLC[3];uniform float uFin,uHasLiv,uSplit,uE[8],uSpin,uShade,uZ0;uniform vec3 uRim;uniform int uSelf;
// lettering reads the right way round on both flanks
float flipz(float z,float y){if(uHasLiv>3.5&&uHasLiv<4.5&&vO.x>0.){if(abs(z+.08)<.2&&abs(y-.55)<.2)z=-.16-z;else if(abs(z+1.24)<.42&&abs(y-.8)<.07)z=-2.48-z;else if(abs(z-.9)<.22&&abs(y-.4)<.07)z=1.8-z;}return z;}
vec2 side(float z){return vec2((z+${(-MAP.z0).toFixed(2)})/${MAP.zs.toFixed(2)},1.-uSplit*(1.-vO.y/${MAP.ys.toFixed(2)}));}
vec2 topm(){return vec2((vO.z+${(-MAP.z0).toFixed(2)})/${MAP.zs.toFixed(2)},(1.-uSplit)*(.5+vO.x/${MAP.xs.toFixed(2)}));}
void main(){
 vec3 n=normalize(vN),v=normalize(cameraPosition-vP);if(!gl_FrontFacing)n=-n;vec3 base=vC,emit=vec3(0.);float rough=vM.x,metal=vM.y,coat=0.,g=vM.z,spk=1.;float line=0.,glass=0.,body=0.;
 #ifdef SHELL
 body=1.;vec3 m=vec3(0.);vec4 lv=vec4(0.);if(vU.x<.5){m=texture2D(uMask,side(vO.z)).rgb;lv=texture2D(uLiv,side(flipz(vO.z,vO.y)));}else if(vU.x<1.5){m=texture2D(uMask,topm()).rgb;lv=texture2D(uLiv,topm());}
 base=uCol;if(uHasLiv>.5)base=mix(base,lv.rgb,lv.a);if(vU.y<.5&&vU.x>.5&&vO.z<uZ0)m.gb=vec2(0.);glass=smoothstep(.35,.65,m.g);line=smoothstep(.2,.8,m.r)*(1.-glass);float trim=smoothstep(.35,.65,m.b);if(vU.y<.5&&vU.x<.5){glass=0.;}
 if(trim>.01){base=mix(base,vec3(.012),trim);body*=1.-trim;}
 #else
 if(g>8.5&&g<9.5){base=uCol;body=1.;
 #ifdef MODEL
 if(uHasLiv>.5&&abs(vON.z)<.82){vec4 lv=vON.y>.62?texture2D(uLiv,topm()):texture2D(uLiv,side(flipz(vO.z,vO.y)));base=mix(base,lv.rgb,lv.a);}
 #endif
 }
 #ifdef MODEL
 if(g>7.5&&g<8.5)glass=1.;if(g>9.5){base*=uRim;metal=.82;rough=.3;base*=.66;}
 #endif
 #endif
 if(body>.01){coat=body;rough=.42;if(uFin>.5&&uFin<1.5){metal=.62;vec2 q=vO.xz*340.+vO.y*290.;float f=h2(floor(q));n=normalize(n+(vec3(h2(floor(q)+3.),h2(floor(q)+7.),h2(floor(q)+11.))-.5)*.09*f);rough=.34;}else if(uFin>1.5&&uFin<2.5){coat=0.;rough=.62;metal=0.;}else if(uFin>2.5){float k=pow(1.-max(dot(n,v),0.),1.3);vec3 sh=.5+.5*cos(6.283*(k*.9+vec3(.0,.33,.67))+base*3.);base=mix(base,sh*max(max(base.r,base.g),max(base.b,.35)),.25+.55*k);metal=.45;rough=.3;}}
 base*=1.-line*.93;coat*=1.-line;
 if(glass>.01){base=mix(base,vec3(.006,.008,.012),glass);rough=mix(rough,.03,glass);metal*=1.-glass;coat=max(coat,glass);}
 if(g>6.5&&g<7.5){float a=atan(vO.z,vO.y),r=length(vO.yz);float tr=smoothstep(.35,.5,abs(fract(a*11.+abs(vO.x)*9.)-.5))*step(.5,abs(vON.y)+abs(vON.z)-abs(vON.x));base*=1.-.6*tr;
 #ifndef MODEL
 base+=.05*smoothstep(.012,.0,abs(r-.262))*step(.8,abs(vON.x));
 #endif
 }
 // light: sky, street lamps baked into the map, moon or sun, the other cars
 float sh=shadow(vP,n);vec3 up=vec3(0.,1.,0.);vec3 amb=ambient(n)*(.55+.45*smoothstep(.0,.55,vO.y+.3*uShade));vec3 dif=amb+uLit*(.38+.42*n.y+.2*max(n.y,0.));dif+=uSunC*sh*max(dot(n,uSunD),0.);{vec3 k=carLight(vP,n,uSelf);dif+=k*.62/(1.+.42*max(k.r,max(k.g,k.b)));}vec3 spec=vec3(0.);float gl=mix(900.,10.,sqrt(clamp(rough,0.,1.)));if(coat>.3)gl=max(gl,420.);
 for(int i=0;i<3;i++){vec3 l=uLP[i].xyz-vP;float d2=dot(l,l),at=max(0.,1.-d2/(uLP[i].w*uLP[i].w));at*=at;l*=inversesqrt(d2);float nl=max(dot(n,l),0.);dif+=uLC[i]*nl*at*.9;vec3 h=normalize(l+v);spec+=uLC[i]*pow(max(dot(n,h),0.),gl)*at*gl*.012;}
 {vec3 h=normalize(uSunD+v);spec+=uSunC*sh*pow(max(dot(n,h),0.),gl)*gl*.01;}
 vec3 R=reflect(-v,n);float under=mix(.3,1.,smoothstep(-.35,.08,R.y));R.y=max(R.y,-.35);float nv=max(dot(n,v),0.),fr=pow(1.-nv,5.);float ln=max(coat>.3?0.:rough*5.5,0.);vec3 env=min(textureLod(uEnv,R,coat>.3?1.6:ln+1.).rgb,vec3(1.9))*under;vec3 envb=textureLod(uEnv,R,5.2).rgb*under;
 vec3 F0=mix(vec3(.045),base,metal);vec3 col=base*(1.-metal*.75)*dif;
 col+=envb*F0*(metal*1.15)+spec*mix(vec3(.05),F0,metal)*(1.-line);
 float cf=.038+.95*fr;col+=(env*1.25*cf+spec*.06)*coat;if(coat<.3)col+=env*(1.-rough)*(1.-rough)*mix(vec3(cf*.7),F0,metal);
 // the edge light that lifts the car off a dark road
 col+=(uSky*1.05+uLit*.25+uSunC*.12)*pow(1.-nv,3.2)*(.35+.65*max(n.y*.5+.5,0.))*(body>.3||glass>.3?1.:.4);
  if(g>.5&&g<6.5){int k=int(g+.5);float e=k==1?uE[1]:k==2?uE[2]:k==3?uE[3]:k==4?uE[4]:k==5?uE[5]:uE[6];if(k==6){float r=length(vO.yz);col+=vec3(1.,.16,.02)*pow(e,1.6)*3.2*smoothstep(.08,.16,r)*(.75+.25*sin(atan(vO.z,vO.y)*24.));}else{col=mix(col,col*.35+base*.12,.5)+base*e*vM.w*(.55+.45*nv)*(k==3||k==4?.55+.6*step(.22,abs(fract(vU.x*5.)-.5))*step(.2,abs(fract(vU.y*3.)-.5)):1.);}}
 gl_FragColor=vec4(fogged(max(col,0.),vP,cameraPosition),0.);}`;
let blank = null; const none = () => { if (!blank) { blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); blank.needsUpdate = true; } return blank; };
export function carMats() {
  const u = { uMask: { value: none() }, uLiv: { value: none() }, uCol: { value: new THREE.Color() }, uLit: { value: new THREE.Vector3() }, uLP: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 50, 0, 1)) }, uLC: { value: [0, 1, 2].map(() => new THREE.Vector3()) }, uFin: { value: 0 }, uHasLiv: { value: 0 }, uSplit: { value: 0.42 }, uE: { value: [0, 0, 0, 0, 0, 0, 0, 0] }, uSelf: { value: -1 }, uShade: { value: 0 }, uZ0: { value: 0 }, uRim: { value: new THREE.Color(1, 1, 1) } };
  return { u, shell: mat(VS, FS, u, { defines: { SHELL: 1 } }), trim: mat(VS, FS, u, { side: THREE.DoubleSide }), model: mat(VS, FS, u, { side: THREE.DoubleSide, defines: { MODEL: 1 } }), dispose() { this.shell.dispose(); this.trim.dispose(); this.model.dispose(); } };
}
export const freeBlank = () => { blank?.dispose(); blank = null; };
// the soft dark patch where a car sits on the road: the whole underside, and tighter and darker round each tyre. uB: half width, tail, nose; uW: front x, z, rear x, z
export const contactMat = () => keepA(mat(`varying vec3 vP;varying vec2 vO;void main(){vO=position.xz;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z-=.0012*gl_Position.w;}`, `varying vec3 vP;varying vec2 vO;uniform vec3 uB;uniform vec4 uW;void main(){vec2 c=vec2(0.,(uB.y+uB.z)*.5),h=vec2(uB.x-.22,(uB.z-uB.y)*.5-.28);vec2 q=abs(vO-c)-h;float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=.86*smoothstep(.52,-.34,d);for(int i=0;i<2;i++){vec2 w=i==0?uW.xy:uW.zw;vec2 t=abs(vec2(abs(vO.x)-w.x,vO.y-w.y))-vec2(.1,.12);float e=length(max(t,0.));a=max(a,.95*exp(-e*e*42.));}gl_FragColor=vec4(fogged(vec3(.004,.003,.007),vP,cameraPosition),a);}`, { uB: { value: new THREE.Vector3() }, uW: { value: new THREE.Vector4() } }, { vertexColors: false }));
