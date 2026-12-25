

// ===== La Famiglia 3D: an open city to run, steal, shoot and climb the family in (PC, WebGL2) =====
const FAM=(()=>{
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const N=a=>L(a[0],a[1]),TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,rr=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot;
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),payOf=(a,m)=>Math.round(Math.max(a,base()*m)),priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
// ---------- weapons (the same kitchen arsenal as Call of Dueck, plus your fists) ----------
// dmg per bullet, rpm, mag, reserve, hip spread, aim spread, recoil, reload s, fov when aiming, pellets, auto
const WP={
 fist:{n:["Fists","Pugni"],d:34,rpm:110,mag:0,res:0,hs:0,as:0,rc:0,rl:0,fov:62,p:1,auto:1,col:[.9,.75,.6],len:.2,snd:[200,.1,.3],melee:1,cost:[0,0]},
 bp:{n:["Breadstick Pistol","Pistola Grissino"],d:34,rpm:380,mag:12,res:96,hs:.03,as:.012,rc:.05,rl:1.3,fov:62,p:1,auto:0,col:[.85,.68,.38],len:.3,snd:[1100,.08,.55],cost:[600,90],amc:[60,6]},
 sm:{n:["Salami SMG","Mitra Salame"],d:20,rpm:900,mag:36,res:216,hs:.06,as:.018,rc:.012,rl:1.6,fov:58,p:1,auto:1,col:[.62,.22,.2],len:.46,snd:[1300,.05,.4],cost:[2500,300],amc:[150,14],car:1},
 ps:{n:["Pepper Shaker","Spargipepe"],d:15,rpm:75,mag:6,res:42,hs:.1,as:.075,rc:.09,rl:2.6,fov:60,p:9,auto:0,col:[.25,.22,.2],len:.6,snd:[380,.16,.9],pump:1,cost:[4000,480],amc:[180,16]},
 tb:{n:["Tomato Blaster","Lanciapomodori"],d:28,rpm:620,mag:30,res:180,hs:.045,as:.008,rc:.018,rl:1.9,fov:52,p:1,auto:1,col:[.85,.15,.1],len:.62,snd:[900,.07,.5],cost:[7000,800],amc:[220,20]},
 os:{n:["Olive Sniper","Cecchino d'Oliva"],d:120,rpm:52,mag:5,res:35,hs:.12,as:.0006,rc:.11,rl:2.8,fov:22,p:1,auto:0,col:[.3,.38,.12],len:.95,snd:[520,.22,1],scope:1,cost:[11000,1200],amc:[300,26]},
 lm:{n:["Lasagna LMG","Mitragliatrice Lasagna"],d:25,rpm:720,mag:90,res:270,hs:.07,as:.02,rc:.014,rl:4,fov:55,p:1,auto:1,col:[.9,.6,.2],len:.75,snd:[700,.08,.6],slow:.85,cost:[18000,2000],amc:[400,34]},
 rv:{n:["Ravioli Revolver","Revolver Raviolo"],d:62,rpm:150,mag:6,res:48,hs:.035,as:.007,rc:.1,rl:2.2,fov:58,p:1,auto:0,col:[.95,.85,.55],len:.34,snd:[640,.13,.85],cost:[1500,180],amc:[90,8],car:1},
 mp:{n:["Panzerotto Uzi","Uzi Panzerotto"],d:15,rpm:1150,mag:32,res:256,hs:.08,as:.035,rc:.01,rl:1.4,fov:60,p:1,auto:1,col:[.9,.55,.2],len:.3,snd:[1500,.04,.35],cost:[3200,380],amc:[140,12],car:1},
 db:{n:["Double Espresso","Doppio Espresso"],d:17,rpm:220,mag:2,res:36,hs:.14,as:.11,rc:.16,rl:2,fov:62,p:12,auto:0,col:[.35,.22,.14],len:.55,snd:[300,.2,1],cost:[5000,560],amc:[160,14],car:1},
 ak:{n:["Arancino AK","AK Arancino"],d:32,rpm:600,mag:30,res:210,hs:.05,as:.01,rc:.022,rl:2.1,fov:50,p:1,auto:1,col:[.95,.55,.15],len:.7,snd:[820,.08,.6],cost:[9000,950],amc:[240,22]},
 mg:{n:["Minestrone Minigun","Minigun Minestrone"],d:17,rpm:1800,mag:200,res:600,hs:.08,as:.05,rc:.006,rl:5,fov:58,p:1,auto:1,col:[.75,.3,.15],len:.8,snd:[600,.04,.4],slow:.6,spin:1,cost:[40000,4200],amc:[600,55]},
 fl:{n:["Fettuccine Flamer","Lanciafiamme Fettuccine"],d:7,rpm:1200,mag:100,res:300,hs:.1,as:.1,rc:0,rl:3,fov:62,p:1,auto:1,col:[.95,.8,.3],len:.7,snd:[180,.06,.25],flame:1,cost:[22000,2400],amc:[350,30]},
 gl:{n:["Gnocchi Launcher","Lanciagnocchi"],d:140,rpm:110,mag:6,res:24,hs:.02,as:.01,rc:.12,rl:3.2,fov:55,p:1,auto:0,col:[.9,.85,.6],len:.6,snd:[260,.15,.7],boom:1,gren:1,cost:[26000,2900],amc:[500,44]},
 rk:{n:["RPG-7","RPG-7"],d:420,rpm:40,mag:1,res:8,hs:.01,as:.004,rc:.25,rl:3,fov:50,p:1,auto:0,col:[.28,.32,.22],len:1,snd:[180,.35,1],boom:1,rocket:1,cost:[45000,5000],amc:[900,80]},
 mc:{n:["Meatball Cannon","Cannone Polpetta"],d:260,rpm:50,mag:1,res:6,hs:.02,as:.01,rc:.2,rl:2.6,fov:55,p:1,auto:0,col:[.45,.3,.2],len:.8,snd:[200,.3,1],boom:1,cost:[32000,3600],amc:[700,60]}};
const GUNS=["fist","bp","rv","mp","sm","db","ps","tb","ak","os","lm","mg","fl","gl","mc","rk"];
// ---------- outfits (third person) ----------
// body, legs, skin, accent, hat
const FITS=[
 {n:["Street clothes","Abiti da strada"],c:["#4a5a6a","#2a2e38","#f0c8a8","#d8341e","flat"],cost:[0,0]},
 {n:["Pinstripe suit","Gessato"],c:["#2a2a32","#2a2a32","#f0c8a8","#e8e8e8","fedora"],cost:[1500,120]},
 {n:["White suit","Completo bianco"],c:["#ece6da","#ece6da","#f0c8a8","#c9252b","fedora"],cost:[4000,320]},
 {n:["Tricolore tracksuit","Tuta tricolore"],c:["#2f8a4a","#f4f4f4","#f0c8a8","#c9252b","cap"],cost:[2500,200]},
 {n:["Chef's whites","Divisa da chef"],c:["#f4f4f4","#3a3a3a","#f0c8a8","#c9252b","toque"],cost:[3000,250]},
 {n:["Leather jacket","Giubbotto di pelle"],c:["#3a2418","#2a3a5a","#f0c8a8","#c8a040","hair"],cost:[5000,420]},
 {n:["Don's velvet","Velluto del Don"],c:["#5a1420","#1a1a1a","#f0c8a8","#d8b048","fedora"],cost:[20000,1500]}];
// ---------- save ----------
const famS=()=>{if(!S.fam||typeof S.fam!=="object"||Array.isArray(S.fam))S.fam={};const z=S.fam;
  for(const k of["st","earned","jobs","kills","deliv","coll","slots","wins","spent"])z[k]=Math.max(0,Math.floor(+z[k]||0));
  if(!Array.isArray(z.guns))z.guns=[];z.guns=GUNS.filter(k=>k==="fist"||z.guns.includes(k));
  if(!z.am||typeof z.am!=="object"||Array.isArray(z.am))z.am={};for(const k of GUNS)z.am[k]=cl(Math.floor(+z.am[k]||0),0,WP[k].res*3);
  if(!Array.isArray(z.can))z.can=[];z.can=[...new Set(z.can.filter(i=>Number.isInteger(i)&&i>=0&&i<30))];
  if(!Array.isArray(z.fits))z.fits=[0];z.fits=[...new Set([0,...z.fits.filter(i=>Number.isInteger(i)&&i>=0&&i<FITS.length)])];z.fit=z.fits.includes(z.fit)?z.fit:0;
  if(z.gq!=null)z.gq=[0,1,2,3].includes(z.gq)?z.gq:2;z.sens=cl(+z.sens||1,.3,3);z.sauce=[0,1,2].includes(z.sauce)?z.sauce:2;z.tod=[0,1,2].includes(z.tod)?z.tod:2;if(!z.ink){z.ink=1;z.tod=2}/* the new look starts at night; the menu and the bed still change it */z.cam=z.cam?1:0;
  if(!z.done||typeof z.done!=="object"||Array.isArray(z.done))z.done={};
  z.gym=cl(Math.floor(+z.gym||0),0,5);z.arm=cl(Math.floor(+z.arm||0),0,100);z.drift=Math.max(0,Math.floor(+z.drift||0));if(!["none","hair","bun","fedora","flat","cap","toque"].includes(z.hat))z.hat=null;z.robs=Math.max(0,Math.floor(+z.robs||0));
  if(!Array.isArray(z.lots))z.lots=[];z.lots=[...new Set(z.lots.filter(i=>Number.isInteger(i)&&i>=0&&i<6))];if(!Array.isArray(z.garage))z.garage=[];z.garage=[...new Set(z.garage.filter(m=>["vespa","small","sedan","van","sport","limo","tempesta","fulmine","diavolo"].includes(m)))];
  if(!Array.isArray(z.stunts))z.stunts=[];z.stunts=[...new Set(z.stunts.filter(i=>Number.isInteger(i)&&i>=0&&i<16))];if(!Array.isArray(z.ramp))z.ramp=[];z.ramp=[...new Set(z.ramp.filter(i=>Number.isInteger(i)&&i>=0&&i<8))];
  if(!z.race||typeof z.race!=="object"||Array.isArray(z.race))z.race={};for(const k of Object.keys(z.race)){const v=+z.race[k];if(!(v>0)||!/^[0-9]$/.test(k))delete z.race[k];else z.race[k]=v}if(!Array.isArray(z.dogs))z.dogs=[];z.dogs=z.dogs.filter(d=>d&&typeof d==='object'&&Number.isInteger(d.b)&&d.b>=0&&d.b<8&&typeof d.n==='string'&&typeof d.k==='string').slice(0,8).map(d=>({k:d.k.slice(0,16),n:d.n.slice(0,16),b:d.b}));z.st=Math.min(z.st,MIS.length);return z};
// pay real Duecks, and count it for the family's leaderboard too
function payOut(v,job){v=Math.max(0,Math.round(v));if(!v)return 0;earn(v);const z=famS();z.earned+=v;if(job){z.jobs++;try{const m=MF.stats();m.jobs++;m.earned+=v}catch(e){}}return v}
function spend(v){if(S.d<v)return false;S.d-=v;famS().spent+=v;return true}
// ---------- sound (all made here, nothing loaded) ----------
let AC=null,NB=null,MG=null;
function ac(){if(S.mute)return null;try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.55;MG.connect(AC.destination);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}}
function noise(dur,f,q,vol,type="lowpass",at=0,dest){const a=ac();if(!a)return;const t=a.currentTime+at,s=a.createBufferSource();s.buffer=NB;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest||MG);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function tone(f,dur,type,vol,at=0,f2,dest){const a=ac();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest||MG);o.start(t);o.stop(t+dur+.02)}
const SND={
  shot(w,dist=0){const s=WP[w]?WP[w].snd:[900,.07,.5],v=s[2]/(1+dist*.04);noise(s[1]*1.6,s[0]*2.2,.7,.5*v,"lowpass");noise(s[1],s[0]*5,.5,.35*v,"bandpass");tone(s[0]*.18,s[1]*1.4,"sine",.5*v,0,40)},
  enemy(d){const v=.35/(1+d*.05);noise(.09,1800,.8,v,"bandpass");tone(160,.08,"square",v*.3,0,60)},
  hit(){tone(1800,.05,"square",.12)},head(){tone(2400,.08,"triangle",.2);tone(3200,.06,"sine",.12,.03)},kill(){tone(900,.08,"triangle",.15);tone(1350,.12,"triangle",.12,.06)},
  boom(d=0){const v=1/(1+d*.03);noise(1.1,500,.5,.9*v);noise(.35,2200,.6,.4*v,"bandpass");tone(70,.9,"sine",.8*v,0,25)},
  reload(){tone(600,.04,"square",.1);tone(400,.05,"square",.1,.25);noise(.06,3000,1,.15,"highpass",.5)},
  click(){tone(1500,.03,"square",.08)},empty(){tone(300,.05,"square",.1)},hurt(){tone(160,.18,"sawtooth",.15,0,90)},
  step(){noise(.05,600,1,.05)},pick(){tone(700,.06,"triangle",.15);tone(1050,.08,"triangle",.12,.06)},
  streak(){[523,659,784,1047].forEach((f,i)=>tone(f,.18,"triangle",.15,i*.08))},
  melee(){noise(.12,900,1,.3,"bandpass");tone(200,.1,"triangle",.3,0,90)},
  radio(){noise(.08,2500,2,.12,"bandpass")}};
// Nonna's song: a music box melody for the menus and the sad scenes
let songT=null,songOn=false;
const SONG=[[67,1],[72,1],[74,.5],[76,1.5],[74,.5],[72,.5],[71,1],[67,2],[69,1],[71,1],[72,.5],[74,1.5],[72,.5],[71,.5],[69,1],[64,2],
  [65,1],[69,1],[72,.5],[71,1.5],[69,.5],[67,.5],[65,1],[64,1.5],[62,.5],[60,1],[62,.5],[64,.5],[65,1],[67,1],[64,.5],[62,.5],[60,3]];
function song(on,sad){songOn=on;clearTimeout(songT);if(!on)return;let i=0;const bpm=sad?62:78,go=()=>{if(!songOn)return;const a=ac();if(!a){songT=setTimeout(go,1000);return}
  const[n,b]=SONG[i%SONG.length],f=440*Math.pow(2,(n-69)/12),d=b*60/bpm;tone(f,Math.min(2.4,d*1.6),"sine",.07);tone(f*2,Math.min(1.2,d),"triangle",.018);if(i%4===0)tone(f/2,d*2,"sine",.03);i++;songT=setTimeout(go,d*1000)};go()}
let ENG=null;
function engine(kind){const a=ac();if(ENG){try{ENG.o.stop();ENG.o2.stop()}catch(e){}ENG=null}if(!a||!kind)return;const o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();
  o.type="sawtooth";o2.type="square";f.type="lowpass";f.frequency.value=kind==="plane"?900:300;g.gain.value=.06;o.connect(f);o2.connect(f);f.connect(g);g.connect(MG);o.start();o2.start();ENG={o,o2,g,kind}}
function engineSet(v){if(!ENG||!AC)return;const t=AC.currentTime,b=ENG.kind==="plane"?70+v*90:35+v*40;ENG.o.frequency.setTargetAtTime(b,t,.1);ENG.o2.frequency.setTargetAtTime(b*1.01+3,t,.1);ENG.g.gain.setTargetAtTime(.04+v*.05,t,.1)}
// ---------- WebGL: a small deferred-looking forward renderer ----------
// Every vertex: position, normal, colour, glow, material (11 floats). Materials paint stone, wood, plaster,
// metal, water, leaves and so on in the shader, so the world needs no image files.
const NOISE=`
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.5+vn(p*2.03+1.7)*.25+vn(p*4.01+3.1)*.125+vn(p*8.05+7.3)*.0625;}
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`;
const VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aE;layout(location=4)in float aM;
uniform mat4 uVP,uSM;uniform float uNB;out vec3 vP;out vec3 vN;out vec3 vC;out float vE;out float vM;out vec4 vS;
void main(){vP=aP;vN=aN;vC=aC;vE=aE;vM=aM;vS=uSM*vec4(aP+aN*uNB,1.);gl_Position=uVP*vec4(aP,1.);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vP;in vec3 vN;in vec3 vC;in float vE;in float vM;in vec4 vS;
uniform vec3 uEye,uSun,uSunC,uSky,uGnd,uFogC,uTop,uHor,uG2;uniform float uFog,uTime,uTile,uGSpec,uTone,uShOn,uSmR,uWet;uniform vec4 uL[12];uniform vec3 uLC[12];uniform int uNL;
uniform sampler2DShadow uShadow;uniform vec2 uShTx;
out vec4 o;
${NOISE}
float shadow(vec3 n){if(uShOn<.5)return 1.;vec3 s=vS.xyz/vS.w;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)return 1.;
 float b=.0012*(1.+(1.-abs(dot(n,uSun)))*2.),z=s.z-b,a=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)a+=texture(uShadow,vec3(s.xy+vec2(i,j)*uShTx*1.25,z));a/=9.;
 vec2 e=min(s.xy,1.-s.xy);return mix(1.,a,clamp(min(e.x,e.y)*14.,0.,1.));}
vec3 skyc(vec3 d){float h=clamp(d.y,0.,1.);return mix(uHor,uTop,pow(h,.55))*1.05;}
vec3 bump(vec3 n,float h){vec3 dpx=dFdx(vP),dpy=dFdy(vP);float dhx=dFdx(h),dhy=dFdy(h);vec3 r1=cross(dpy,n),r2=cross(n,dpx);float det=dot(dpx,r1);
 if(abs(det)<1e-9)return n;vec3 g=sign(det)*(dhx*r1+dhy*r2),b=abs(det)*n-g;float l=dot(b,b);return l>1e-20&&!(l!=l)?b*inversesqrt(l):n;}
void main(){vec3 n=normalize(vN);int m=int(vM+.5);vec3 al=vC*vC;float dd=length(vP-uEye);vec3 V=(uEye-vP)/max(dd,.001);
 vec3 add=vec3(0.);float px=length(fwidth(vP)),spec=.03,shin=12.,wrap=0.,h=0.,lod=clamp(1.-dd/70.,0.,1.)*clamp(1.5-px*28.,0.,1.),refl=0.,ao=1.;
 vec2 tp=abs(n.y)>.6?vP.xz:abs(n.x)>.6?vP.zy:vP.xy;   // the face's own flat coordinates
 if(m==1||m==9||m==10||m==13){ // ground: tiles, grass, snow, sand
   if(m==1){vec2 uv=vP.xz/uTile,c=floor(uv),f=fract(uv);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)),r=h1(vec3(c,3.)),fw=fwidth(uv.x)+fwidth(uv.y),mo=mix(1.,smoothstep(.015,.055+fw*1.5,e),clamp(1.2-fw*5.,0.,1.));
     vec3 g2=uG2*uG2;al=mix(al,g2,step(.5,r))*(.86+.24*h1(vec3(c,9.)))*(.82+.32*fbm(vP*.32));al=mix(al*.5,al,mo);h=mo*.7*lod+fbm(vP*3.)*.15;spec=uGSpec*mix(1.,mo,lod);shin=40.;
     float pud=smoothstep(.55,.62,fbm(vP*.07+5.))*uWet;spec=mix(spec,.9,pud);shin=mix(shin,120.,pud);al*=1.-pud*.35;h*=1.-pud;}
   else if(m==9){vec3 g2=uG2*uG2;float a=fbm(vP*.09),b=vn(vP*7.)*lod;al=mix(al,g2,smoothstep(.35,.65,a))*(.78+.3*b+.2*fbm(vP*.6));al=mix(al,vec3(.32,.26,.16)*.45,smoothstep(.62,.72,fbm(vP*.05+3.))*.6);h=b*.6;}
   else if(m==10){float a=fbm(vP*.5);al=al*(.9+.12*a);h=a*.8;float sp=step(.99,h1(floor(vP*18.)))*lod*lod;spec=.2+sp*1.5;shin=60.+sp*200.;}
   else{float a=fbm(vP*.4);al*=.88+.22*a;float pb=smoothstep(.74,.8,vn(vP*5.))*lod;al=mix(al,al*.8,pb);float rp=sin(vP.x*2.6+vP.z*.7+fbm(vP*.3)*6.)*.5+.5;h=a*.3+pb*.4+rp*.35*lod;
     float wet=smoothstep(-235.5,-240.5,vP.x)*step(-207.,vP.z);al*=1.-wet*.45;spec=mix(spec,.6,wet);shin=mix(shin,90.,wet);refl=wet*.12;
     float wash=smoothstep(-239.,-241.3,vP.x)*step(-207.,vP.z)*smoothstep(.2,.9,sin(uTime*.9+vP.z*.07)*.5+.5);al=mix(al,al*.7+vec3(.06,.1,.1),wash);refl=max(refl,wash*.35);}}
 else if(m==2){ // plaster walls, sometimes with bricks under it
   float a=fbm(vP*.8);al*=.84+.28*a;al*=mix(.62,1.,smoothstep(0.,1.6,vP.y));
   if(abs(n.y)<.5){float bk=smoothstep(.58,.66,fbm(vP*.22+2.));if(bk>0.){vec2 u=vec2(tp.x*2.,tp.y*4.5);u.x+=floor(u.y)*.5;vec2 f=fract(u);float fw=fwidth(u.x)+fwidth(u.y),mo=mix(1.,smoothstep(.03,.09+fw,min(min(f.x,1.-f.x),min(f.y,1.-f.y)*2.)),clamp(1.2-fw*4.,0.,1.));
     vec3 br=vec3(.52,.22,.13)*(.8+.4*h1(vec3(floor(u),1.)));al=mix(al,mix(vec3(.25,.22,.2),br,mo),bk);h=mix(a*.3,mo*.8,bk);}else h=a*.4;
     al*=1.-.18*smoothstep(.55,.9,vn(vec3(tp.x*3.,vP.y*.25,1.)))*(1.-smoothstep(0.,4.,vP.y-1.));}}
 else if(m==3){ // wood planks
   float t=abs(n.y)>.6?vP.x+vP.z*.13:(abs(n.x)>.6?vP.z:vP.x),gr=fbm(vec3(t*.7,tp.y*7.,1.)),w=sin(t*40.*0.+(tp.y*26.+gr*7.)*1.)*.5+.5;
   float pl=fract(tp.y*3.6),fs=fwidth(tp.y*3.6);float seam=mix(1.,smoothstep(.0,.06+fs,pl)*smoothstep(1.,.94-fs,pl),clamp(1.2-fs*5.,0.,1.));w=mix(.5,w,lod);al*=(.72+.22*w+.18*gr)*mix(.55,1.,seam);h=seam*.6+w*.15;spec=.06;shin=20.;}
 else if(m==4){float a=fbm(vP*4.);al*=.86+.2*a;spec=.5;shin=60.;h=a*.08;refl=.08;}
 else if(m==18){float a=fbm(vP*.05),b=fbm(vP*.4);al*=.7+.5*a+.15*b;float st=smoothstep(.45,.55,sin(vP.y*.35+a*6.)*.5+.5);al*=.88+.12*st;h=b*.6;}
 else if(m==5){ // stone blocks / marble
   vec2 u=vec2(tp.x*.9,tp.y*1.7);u.x+=floor(u.y)*.5;vec2 f=fract(u);float fw=fwidth(u.x)+fwidth(u.y),mo=mix(1.,smoothstep(.01,.05+fw,min(min(f.x,1.-f.x),min(f.y,1.-f.y))),clamp(1.2-fw*4.,0.,1.));
   float a=fbm(vP*1.1);al*=(.8+.3*a)*(.9+.15*h1(vec3(floor(u),5.)))*mix(.62,1.,mo);float vein=smoothstep(.96,1.,sin(vP.x*1.7+vP.y*1.1+a*9.))*lod;al*=1.-vein*.3;h=mo*.6+a*.25;spec=.12;shin=30.;}
 else if(m==6){ // water: waves, sky and the sun on it
   vec2 q=vP.xz;float t=uTime;
   vec3 wn=normalize(vec3(sin(q.x*.33+q.y*.12+t*.9)*.07+sin(q.x*.9+t*1.3)*.05+sin(q.x*2.7+q.y*1.3+t*2.)*.03+(vn(vec3(q*1.5,t*.6))-.5)*.13+(vn(vec3(q*6.,t*1.5))-.5)*.07*lod,1.,
     cos(q.y*.29-q.x*.1+t*.8)*.07+cos(q.y*1.1+t*1.1)*.05+sin(q.y*3.1-q.x+t*2.4)*.03+(vn(vec3(q*1.5+9.,t*.6))-.5)*.13+(vn(vec3(q*6.+3.,t*1.5))-.5)*.07*lod));
   n=wn;
   // how far from the shore: the beach to the west, the quays to the south and north
   float sd=1e4;if(vP.x<-241.3&&vP.z>-207.&&vP.z<200.)sd=-241.3-vP.x;if(vP.z>200.)sd=min(sd,vP.z-200.);if(vP.z<=-207.&&vP.x<-238.)sd=min(sd,-238.-vP.x);
   bool beach=vP.z>-207.&&vP.z<200.&&vP.x<-240.;
   vec3 deep=vec3(.012,.07,.15),mid=vec3(.02,.17,.25),sha=vec3(.1,.42,.42);al=mix(deep,mid,smoothstep(90.,15.,sd));
   if(beach){float sv=clamp(1.-sd/10.,0.,1.);al=mix(al,sha,sv);float ca=pow(abs(sin((vn(vec3(q*1.1,t*.7))+vn(vec3(q*2.3+4.,t*.9))*.5)*7.)),8.);al=mix(al,vec3(.55,.48,.33)*(.75+.9*ca),sv*sv*.55);}
   else if(sd<100.)al=mix(al,vec3(.03,.2,.24),clamp(1.-sd/12.,0.,1.)*.5);
   float fn=fbm(vec3(q*.3,t*.2)),foam=0.;
   if(beach){float band=smoothstep(.82,1.,sin(sd*1.05-t*1.7+fn*5.))*clamp(1.-sd/11.,0.,1.);float edge=smoothstep(1.4,0.,sd+(fn-.5)*1.2+sin(t*.9+q.y*.07)*.5);foam=clamp(band*.9+edge,0.,1.);}
   else if(sd<100.)foam=smoothstep(1.2,0.,sd+(fn-.5)*.8)*.8;
   foam+=smoothstep(.8,.92,fbm(vec3(q*.12,t*.12)))*.22*smoothstep(10.,40.,sd);foam=clamp(foam*(.55+.6*fbm(vec3(q*2.2,t*.7))),0.,1.);
   float fr=.025+.975*pow(1.-max(dot(n,V),0.),5.);al=mix(al,vec3(.85,.88,.86),foam);refl=fr*(1.-foam)*.95+.03*(1.-foam);spec=2.4*(1.-foam);shin=480.;
   // the sun glittering on the ripples
   vec3 H2=normalize(uSun+V);add+=uSunC*pow(max(dot(n,H2),0.),900.)*step(.93,hh(floor(q*3.5)+floor(t*5.)))*14.*(1.-foam)*lod;}
 else if(m==7){float fr=.1+.9*pow(1.-max(dot(n,V),0.),4.);refl=.45+fr*.4;spec=.9;shin=160.;al*=.4;}
 else if(m==8){float a=fbm(vP*1.6);al*=.55+.75*a;h=fbm(vP*5.)*1.2;wrap=.55;}
 else if(m==11){wrap=.45;spec=.05;shin=16.;al*=.96+.08*vn(vP*30.);}
 else if(m==14){ // roof tiles
   float r=mix(.5,sin(tp.x*20.)*.5+.5,lod),row=fract(tp.y*2.6),rw=smoothstep(0.,.12+fwidth(tp.y*2.6),row);rw=mix(1.,rw,lod);al*=(.72+.3*r)*(.85+.25*h1(vec3(floor(tp.x*3.18),floor(tp.y*2.6),2.)))*mix(.6,1.,rw);h=r*.6+rw*.3;}
 else if(m==17){spec=.9;shin=90.;refl=.12;}
 else if(m==19){ // asphalt: grit, patches, tyre-polished lanes, puddles when wet
   float a=fbm(vP*.3),b=vn(vP*11.)*lod,pt=smoothstep(.62,.66,fbm(vP*.06+2.));al*=(.78+.36*a+.14*b)*mix(1.,.82,pt);h=b*.5;spec=.05+.05*pt;shin=24.;
   float pud=smoothstep(.6,.66,fbm(vP*.05+5.))*uWet;spec=mix(spec,.9,pud);shin=mix(shin,140.,pud);al*=1.-pud*.3;h*=1.-pud;}
 else if(m==20){float a=fbm(vP*.12),b=vn(vP*6.)*lod;al*=(.74+.42*a+.2*b);al=mix(al,al*vec3(1.15,1.05,.6),smoothstep(.6,.75,fbm(vP*.04+9.))*.5);h=b*.7;wrap=.25;}
 else if(m==21){vec2 u=tp*vec2(1.,1.);float r=step(.5,fract(u.x*.5+.25*step(.5,fract(u.y*.5))));al*=mix(.55,1.,step(.5,fract(floor(u.x)*.5+floor(u.y)*.5)));spec=.5;shin=80.;refl=.06;}
 else if(m==12){float a=vn(vP*24.)*lod;al*=.92+.12*a;h=a*.15;wrap=.15;}
 else {float a=vn(vP*9.)*lod;al*=.94+.1*a;h=a*.1;}
 if(h!=0.&&lod>0.)n=bump(n,h*.022*lod);
 if(abs(n.y)<.7)ao=mix(.62,1.,smoothstep(0.,1.1,vP.y-floor(vP.y/40.)*40.));
 float sh=shadow(normalize(vN));float nl=dot(n,uSun),dif=max((dot(normalize(mix(normalize(vN),n,.35)),uSun)+wrap)/(1.+wrap),0.);dif=mix(dif,smoothstep(.02,.07,dif)*.5+smoothstep(.42,.48,dif)*.45,.8);
 vec3 amb=mix(uGnd,uSky,n.y*.5+.5)*ao*.72;
 vec3 c=al*(amb+uSunC*dif*sh);
 vec3 H=normalize(uSun+V);c+=uSunC*pow(max(dot(n,H),0.),shin)*spec*(shin+8.)/70.*sh*step(0.,nl);
 if(wrap>.3)c+=al*uSunC*pow(max(dot(-V,uSun),0.),6.)*.35*sh;
 if(refl>0.){vec3 r=reflect(-V,n);c=mix(c,skyc(r)*(.25+.75*sh)*(.4+.6*clamp(r.y*2.+.5,0.,1.)),refl);}
 for(int i=0;i<12;i++){if(i>=uNL)break;vec3 q=uL[i].xyz-vP;float d=length(q);float a=clamp(1.-d/uL[i].w,0.,1.);a*=a;{float s=sqrt(a)*4.,f=(floor(s)+smoothstep(.4,.6,fract(s)))/4.;a=mix(a,f*f,.22);}vec3 l=q/max(d,.001);
   c+=al*uLC[i]*a*(max((dot(n,l)+wrap)/(1.+wrap),0.)*.8+.2);c+=uLC[i]*a*pow(max(dot(n,normalize(l+V)),0.),shin)*spec*(shin+8.)/70.;}
 c+=al*max(vE,0.)*2.4;c+=add*sh;
 float fg=exp(-pow(dd*uFog,1.6));vec3 fc=uFogC*uFogC;fc+=uSunC*.18*pow(max(dot(-V,uSun),0.),8.);c=mix(fc,c,fg);
 c=max(c,vec3(0.));if(uTone>.5){c=vec3(1.)-exp(-c*1.05);c=pow(c,vec3(1./2.2));c+=(hh(gl_FragCoord.xy)-.5)*.008;}
 o=vec4(c,1.);}`;
// soft sprites: glow (added on top) and smoke (see-through). uv rides in the normal.
const PVS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in float aE;
uniform mat4 uVP;out vec2 vU;out vec3 vC;out float vE;out float vD;uniform vec3 uEye;
void main(){vU=aN.xy;vC=aC;vE=aE;vD=length(aP-uEye);gl_Position=uVP*vec4(aP,1.);}`;
const PFS=`#version 300 es
precision highp float;in vec2 vU;in vec3 vC;in float vE;in float vD;uniform float uMode,uFog,uTone;uniform vec3 uFogC,uAmb;out vec4 o;
void main(){float r=length(vU);if(r>1.)discard;float fg=exp(-pow(vD*uFog,1.6));
 if(uMode<.5){float a=pow(1.-r,1.6);vec3 c=vC*vC*vE*a*fg;if(uTone>.5)c=vec3(1.)-exp(-c*1.05);o=vec4(c,1.);}
 else{float a=(1.-r*r)*(1.-r)*vE;vec3 c=vC*vC*uAmb;c=mix(uFogC*uFogC,c,fg);if(uTone>.5){c=vec3(1.)-exp(-c*1.05);c=pow(c,vec3(1./2.2));}o=vec4(c*a,a);}}`;
const SVS=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 vQ;void main(){vQ=P[gl_VertexID];gl_Position=vec4(P[gl_VertexID],1.,1.);}`;
const SFS=`#version 300 es
precision highp float;in vec2 vQ;uniform vec3 uR,uU,uF,uTop,uHor,uSun,uSunC;uniform vec2 uTan;uniform float uStars,uTime,uTone,uCloud;out vec4 o;
${NOISE}
void main(){vec3 d=normalize(uF+uR*vQ.x*uTan.x+uU*vQ.y*uTan.y);float h=clamp(d.y,0.,1.);
 vec3 top=uTop*uTop,hor=uHor*uHor,c=mix(hor,top,pow(h,.5));float s=max(dot(d,uSun),0.);
 c+=uSunC*(pow(s,900.)*40.+pow(s,60.)*.35+pow(s,6.)*.18);
 if(uStars>0.){vec3 q=floor(d*260.);float st=step(.9972,h1(q))*h*uStars*(.6+.4*sin(uTime*3.+h1(q+1.)*40.));c+=vec3(st)*1.4;}
 if(d.y>.01&&uCloud>0.){vec2 p=d.xz/(d.y+.12)*1.6+vec2(uTime*.02,uTime*.008);float cl=fbm(vec3(p,uTime*.01));cl=smoothstep(.45,.85,cl)*uCloud*smoothstep(.0,.25,d.y);
   vec3 cc=mix(hor*1.1,vec3(1.)*(.3+.7*length(uSunC)*.5),.5)+uSunC*pow(s,4.)*.6;c=mix(c,cc,cl*.8);}
 if(d.y<0.)c=mix(hor,hor*.5,clamp(-d.y*4.,0.,1.));
 if(uTone>.5){c=vec3(1.)-exp(-c*1.05);c=pow(c,vec3(1./2.2));}o=vec4(c,1.);}`;
// shadows: only depth
const DVS=`#version 300 es
layout(location=0)in vec3 aP;uniform mat4 uL;void main(){gl_Position=uL*vec4(aP,1.);}`;
const DFS=`#version 300 es
precision mediump float;void main(){}`;
// ---------- post: ambient occlusion, bloom, light shafts, tone and anti-aliasing ----------
const QVS=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 vT;void main(){vT=P[gl_VertexID]*.5+.5;gl_Position=vec4(P[gl_VertexID],0.,1.);}`;
const AOFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uD;uniform vec2 uTan,uPx;uniform float uN,uF,uRad;out vec4 o;
float lin(float d){float z=d*2.-1.;return 2.*uN*uF/(uF+uN-z*(uF-uN));}
vec3 vp(vec2 uv){float z=lin(texture(uD,uv).r);return vec3((uv*2.-1.)*uTan*z,-z);}
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float d=texture(uD,vT).r;if(d>=.99999){o=vec4(1);return;}vec3 P=vp(vT);float fade=1.-smoothstep(45.,90.,-P.z);if(fade<=0.){o=vec4(1);return;}
 vec3 a=vp(vT+vec2(uPx.x,0))-P,b=P-vp(vT-vec2(uPx.x,0)),c=vp(vT+vec2(0,uPx.y))-P,e=P-vp(vT-vec2(0,uPx.y));
 vec3 dx=abs(a.z)<abs(b.z)?a:b,dy=abs(c.z)<abs(e.z)?c:e;vec3 N=normalize(cross(dx,dy));
 vec2 bq=mod(floor(gl_FragCoord.xy),4.);float an=(bq.x*4.+bq.y+fract(bq.x*.37+bq.y*.71))/16.*6.283;vec3 rv=vec3(cos(an),sin(an),0.);vec3 T=normalize(rv-N*dot(rv,N)),B=cross(N,T);
 float occ=0.;float R=uRad*clamp(-P.z/8.,.5,1.5);
 for(int i=0;i<12;i++){float fi=float(i);float r=fract(sin(fi*91.7)*437.5),t=fi*2.4,z=fract(sin(fi*17.3)*91.1)*.9+.1;float sc=mix(.15,1.,(fi+1.)/12.);sc*=sc;
   vec3 k=normalize(vec3(cos(t)*sqrt(1.-z*z),sin(t)*sqrt(1.-z*z),z))*sc*R;vec3 S=P+T*k.x+B*k.y+N*k.z;
   vec2 uv=S.xy/(-S.z)/uTan*.5+.5;if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)continue;float sd=lin(texture(uD,uv).r);
   occ+=step(sd,-S.z-.03)*smoothstep(0.,1.,R/abs(-P.z-sd));}
 o=vec4(vec3(clamp(1.-occ/12.*1.35*fade,0.,1.)),1.);}`;
const BLURAO=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uPx;out vec4 o;
void main(){float s=0.;for(int i=-2;i<=1;i++)for(int j=-2;j<=1;j++)s+=texture(uT,vT+(vec2(i,j)+.5)*uPx).r;o=vec4(vec3(s/16.),1.);}`;
const MULFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform float uK;out vec4 o;void main(){float a=texture(uT,vT).r;o=vec4(vec3(mix(1.,a,uK)),1.);}`;
const PREFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uPx;uniform float uTh;out vec4 o;
void main(){vec3 c=(texture(uT,vT+uPx*vec2(-1,-1)).rgb+texture(uT,vT+uPx*vec2(1,-1)).rgb+texture(uT,vT+uPx*vec2(-1,1)).rgb+texture(uT,vT+uPx*vec2(1,1)).rgb)*.25;
 float b=max(c.r,max(c.g,c.b)),k=max(b-uTh,0.);k=k*k/(k+.5);o=vec4(min(c*k/max(b,1e-4),vec3(60.)),1.);}`;
const DOWNFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uPx;out vec4 o;
void main(){vec3 c=texture(uT,vT).rgb*4.;c+=texture(uT,vT+uPx*vec2(-1,-1)).rgb+texture(uT,vT+uPx*vec2(1,-1)).rgb+texture(uT,vT+uPx*vec2(-1,1)).rgb+texture(uT,vT+uPx*vec2(1,1)).rgb;o=vec4(c/8.,1.);}`;
const UPFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uPx;out vec4 o;
void main(){vec3 c=vec3(0);c+=texture(uT,vT+uPx*vec2(-2,0)).rgb+texture(uT,vT+uPx*vec2(2,0)).rgb+texture(uT,vT+uPx*vec2(0,-2)).rgb+texture(uT,vT+uPx*vec2(0,2)).rgb;
 c+=(texture(uT,vT+uPx*vec2(-1,1)).rgb+texture(uT,vT+uPx*vec2(1,1)).rgb+texture(uT,vT+uPx*vec2(-1,-1)).rgb+texture(uT,vT+uPx*vec2(1,-1)).rgb)*2.;o=vec4(c/12.,1.);}`;
const SHMFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uD;uniform vec2 uSp;uniform float uAsp;out vec4 o;
void main(){float d=texture(uD,vT).r;float m=step(.99999,d);float r=length((vT-uSp)*vec2(uAsp,1.));o=vec4(vec3(m*pow(max(1.-r*1.1,0.),2.2)),1.);}`;
const SHBFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uSp;out vec4 o;
void main(){vec2 d=(vT-uSp)/48.*.95;vec2 p=vT;float s=0.,w=1.;for(int i=0;i<48;i++){s+=texture(uT,p).r*w;w*=.965;p-=d;}o=vec4(vec3(s/18.),1.);}`;
const COMPFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uS,uB,uSh;uniform float uExp,uBloom,uShaft,uHdr,uHurt,uTime,uSat,uAsp,uVig,uCon;uniform vec3 uShC,uLift,uGain;out vec4 o;
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 uv=vT,q=uv-.5;vec3 c=texture(uS,uv).rgb;
 if(uHurt>0.){float k=uHurt*.012*length(q)*2.;c.r=texture(uS,uv+q*k).r;c.b=texture(uS,uv-q*k).b;}
 c+=texture(uB,uv).rgb*uBloom+texture(uSh,uv).r*uShC*uShaft;
 if(uHdr>.5)c=aces(c*uExp);c=pow(c,vec3(1./2.2));
 c=c*uGain+uLift;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=mix(c,c*c*(3.-2.*c),uCon);
 float v=length(q*vec2(uAsp,1.));c*=mix(1.,smoothstep(1.05,.3,v),uVig);c+=(hh(gl_FragCoord.xy)-.5)*.012;
 c=clamp(ink3(clamp(c,0.,1.),vT),0.,1.);o=vec4(c,dot(c,vec3(.299,.587,.114)));}`;
const FXFS=`#version 300 es
precision highp float;in vec2 vT;uniform sampler2D uT;uniform vec2 uPx;out vec4 o;
void main(){vec3 rgbM=texture(uT,vT).rgb;float lM=texture(uT,vT).a,lNW=texture(uT,vT+vec2(-1,-1)*uPx).a,lNE=texture(uT,vT+vec2(1,-1)*uPx).a,lSW=texture(uT,vT+vec2(-1,1)*uPx).a,lSE=texture(uT,vT+vec2(1,1)*uPx).a;
 float mn=min(lM,min(min(lNW,lNE),min(lSW,lSE))),mx=max(lM,max(max(lNW,lNE),max(lSW,lSE)));if(mx-mn<max(.0312,mx*.125)){o=vec4(rgbM,1.);return;}
 vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),((lNW+lSW)-(lNE+lSE)));float red=max((lNW+lNE+lSW+lSE)*.03125,1./128.),rc=1./(min(abs(dir.x),abs(dir.y))+red);dir=clamp(dir*rc,vec2(-8),vec2(8))*uPx;
 vec3 a=.5*(texture(uT,vT+dir*(1./3.-.5)).rgb+texture(uT,vT+dir*(2./3.-.5)).rgb),b=a*.5+.25*(texture(uT,vT-dir*.5).rgb+texture(uT,vT+dir*.5).rgb);
 float lb=dot(b,vec3(.299,.587,.114));o=vec4((lb<mn||lb>mx)?a:b,1.);}`;
let gl=null,prog=null,sprog=null,pprog=null,dprog=null,U_={},SU={},PU={},DU={},PP={},cv=null,hud=null,hg=null,svao=null,dvao=null,dbuf=null,gvao=null,gbuf=null,avao=null,abuf=null,nS=0,sbuf=null,isOpen=false,raf=0,lastF=0,T=0;
const VF=11,MAXV=300000,DB=new Float32Array(MAXV*VF);let dn=0;
// graphics quality: 0 fast, 1 good, 2 high, 3 ultra
const QN=[["Fast","Veloce"],["Good","Buona"],["High","Alta"],["Ultra","Ultra"]];
const QS=[{sh:0,post:0,ao:0,shaft:0,scale:.85,dpr:1},{sh:1024,post:1,ao:0,shaft:0,scale:1,dpr:1},{sh:2048,post:1,ao:1,shaft:1,scale:1,dpr:1.25},{sh:4096,post:1,ao:1,shaft:1,scale:1,dpr:2}];
let HDR=false,FBS=null,shFB=null,shTex=null,shSize=0;
// the shaders take seconds to build the first time: warm() hands them to the graphics driver while the intro plays, and initGL() picks them up
const WARM=new Map();let wg=null,wt=0;
function warmOK(){if(gl||!WARM.size)return true;const x=wg.getExtension("KHR_parallel_shader_compile");return x?[...WARM.values()].every(p=>wg.getProgramParameter(p,x.COMPLETION_STATUS_KHR)):performance.now()-wt>4000}
function warm(){if(gl||WARM.size||!PCOK)return;try{const g=$("famgl").getContext("webgl2",{antialias:false,alpha:false,depth:true,powerPreference:"high-performance"});if(!g)return;wg=g;wt=performance.now();g.getExtension("KHR_parallel_shader_compile");const q=[[VS,FS],[SVS,SFS],[PVS,PFS],[DVS,DFS],...[AOFS,BLURAO,MULFS,PREFS,DOWNFS,UPFS,SHMFS,SHBFS,INK.glsl(COMPFS,"rim"),FXFS].map(f=>[QVS,f])];
  for(const[v,f]of q){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.linkProgram(p);WARM.set(v+f,p)}g.flush()}catch(e){WARM.clear()}}
function initGL(){if(gl)return true;cv=$("famgl");hud=$("famhud");hg=hud.getContext("2d");gl=cv.getContext("webgl2",{antialias:false,alpha:false,depth:true,powerPreference:"high-performance"});if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x),s.slice(0,80));return x};
  const mk=(v,f,us)=>{let p=WARM.get(v+f);if(!p){p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p)}if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
    const U={};for(const u of us)U[u]=gl.getUniformLocation(p,u);return[p,U]};
  [prog,U_]=mk(VS,FS,["uVP","uSM","uNB","uEye","uSun","uSunC","uSky","uGnd","uFogC","uTop","uHor","uG2","uFog","uTime","uTile","uGSpec","uTone","uShOn","uWet","uL","uLC","uNL","uShadow","uShTx"]);
  [sprog,SU]=mk(SVS,SFS,["uR","uU","uF","uTop","uHor","uSun","uSunC","uTan","uStars","uTime","uTone","uCloud"]);
  [pprog,PU]=mk(PVS,PFS,["uVP","uEye","uMode","uFog","uFogC","uAmb","uTone"]);[dprog,DU]=mk(DVS,DFS,["uL"]);
  HDR=!!gl.getExtension("EXT_color_buffer_float");
  const post=(f,us)=>mk(QVS,f,us);
  PP.ao=post(AOFS,["uD","uTan","uPx","uN","uF","uRad"]);PP.blurao=post(BLURAO,["uT","uPx"]);PP.mul=post(MULFS,["uT","uK"]);PP.pre=post(PREFS,["uT","uPx","uTh"]);PP.down=post(DOWNFS,["uT","uPx"]);PP.up=post(UPFS,["uT","uPx"]);
  PP.shm=post(SHMFS,["uD","uSp","uAsp"]);PP.shb=post(SHBFS,["uT","uSp"]);PP.comp=post(INK.glsl(COMPFS,"rim"),["uDp","uIp","uIz","uS","uB","uSh","uExp","uBloom","uShaft","uHdr","uHurt","uTime","uSat","uAsp","uVig","uCon","uShC","uLift","uGain"]);PP.fx=post(FXFS,["uT","uPx"]);
  const attr=()=>{for(let i=0;i<5;i++)gl.enableVertexAttribArray(i);const S=VF*4;gl.vertexAttribPointer(0,3,gl.FLOAT,false,S,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,S,12);gl.vertexAttribPointer(2,3,gl.FLOAT,false,S,24);gl.vertexAttribPointer(3,1,gl.FLOAT,false,S,36);gl.vertexAttribPointer(4,1,gl.FLOAT,false,S,40)};
  svao=gl.createVertexArray();gl.bindVertexArray(svao);sbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sbuf);attr();
  dvao=gl.createVertexArray();gl.bindVertexArray(dvao);dbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,dbuf);gl.bufferData(gl.ARRAY_BUFFER,DB.byteLength,gl.DYNAMIC_DRAW);attr();
  gvao=gl.createVertexArray();gl.bindVertexArray(gvao);gbuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,gbuf);gl.bufferData(gl.ARRAY_BUFFER,SPG.a.byteLength,gl.DYNAMIC_DRAW);attr();
  avao=gl.createVertexArray();gl.bindVertexArray(avao);abuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,abuf);gl.bufferData(gl.ARRAY_BUFFER,SPA.a.byteLength,gl.DYNAMIC_DRAW);attr();
  gl.bindVertexArray(null);return true}
// render targets
function tex(w,h,ifmt,fmt,type,filt){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,ifmt,w,h,0,fmt,type,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function target(w,h,kind,depth){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);let t;
  if(kind==="hdr")t=HDR?tex(w,h,gl.RGBA16F,gl.RGBA,gl.HALF_FLOAT,gl.LINEAR):tex(w,h,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR);else t=tex(w,h,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let d=null;
  if(depth){d=tex(w,h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0)}
  return{f,t,d,w,h}}
function freeT(x){if(!x)return;gl.deleteFramebuffer(x.f);gl.deleteTexture(x.t);if(x.d)gl.deleteTexture(x.d)}
function makeTargets(w,h){if(FBS){for(const k in FBS)if(Array.isArray(FBS[k]))FBS[k].forEach(freeT);else freeT(FBS[k])}
  const h2=[Math.max(1,w>>1),Math.max(1,h>>1)];FBS={w,h,scene:target(w,h,"hdr",1),ldr:target(w,h,"ldr"),ao:target(...h2,"ldr"),ao2:target(...h2,"ldr"),sm:target(...h2,"ldr"),sb:target(...h2,"ldr"),bl:[]};
  for(let i=1;i<=5;i++)FBS.bl.push(target(Math.max(1,w>>i),Math.max(1,h>>i),"hdr"));gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function shadowTarget(n){if(shSize===n)return;if(shFB){gl.deleteFramebuffer(shFB);gl.deleteTexture(shTex)}shSize=n;if(!n){shFB=null;return}
  shTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,n,n,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
  shFB=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shTex,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
function uploadStatic(arr){gl.bindVertexArray(svao);gl.bindBuffer(gl.ARRAY_BUFFER,sbuf);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);nS=arr.length/VF;gl.bindVertexArray(null)}
function persp(fy,a,n,f){const t=1/Math.tan(fy/2),nf=1/(n-f);return[t/a,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,0,2*f*n*nf,0]}
function ortho(l,r,b,t,n,f){return[2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1]}
function look(e,c,up=[0,1,0]){let zx=e[0]-c[0],zy=e[1]-c[1],zz=e[2]-c[2],l=hyp(zx,zy,zz)||1;zx/=l;zy/=l;zz/=l;
  let xx=up[1]*zz-up[2]*zy,xy=up[2]*zx-up[0]*zz,xz=up[0]*zy-up[1]*zx;l=hyp(xx,xy,xz)||1;xx/=l;xy/=l;xz/=l;
  const yx=zy*xz-zz*xy,yy=zz*xx-zx*xz,yz=zx*xy-zy*xx;return[xx,yx,zx,0,xy,yy,zy,0,xz,yz,zz,0,-(xx*e[0]+xy*e[1]+xz*e[2]),-(yx*e[0]+yy*e[1]+yz*e[2]),-(zx*e[0]+zy*e[1]+zz*e[2]),1]}
function mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
const fwdOf=(y,p)=>[Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)];
// 3x3 rotations (row-major arrays of 9)
function rot(yaw,pitch=0,roll=0){const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
  // R = Ry(-yaw) * Rx(pitch) * Rz(roll); yaw 0 faces -z, positive yaw turns toward +x
  const a=[cy,0,-sy,0,1,0,sy,0,cy],b=[1,0,0,0,cp,-sp,0,sp,cp],c=[cr,-sr,0,sr,cr,0,0,0,1];return m3(m3(a,b),c)}
function m3(a,b){const o=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o}
const mv=(R,x,y,z)=>[R[0]*x+R[1]*y+R[2]*z,R[3]*x+R[4]*y+R[5]*z,R[6]*x+R[7]*y+R[8]*z];
// a frame: origin + rotation. Parts are placed inside frames, like a skeleton.
const FR0=(x,y,z,R)=>({o:[x,y,z],R});
function sub(F,lx,ly,lz,R2){const p=mv(F.R,lx,ly,lz);return{o:[F.o[0]+p[0],F.o[1]+p[1],F.o[2]+p[2]],R:R2?m3(F.R,R2):F.R}}
// ---------- geometry ----------
// materials: 19 asphalt, 20 park grass, 21 chequered floor; 0 paint, 1 tiles, 2 plaster, 3 wood, 4 metal, 5 stone, 6 water, 7 glass, 8 leaves, 9 grass, 10 snow, 11 skin, 12 cloth, 13 sand, 14 roof tiles, 17 wet sauce
let OUT=DB,on=0,MT=0;   // the buffer being written (dynamic by default; the static mesh swaps in its own array)
function vx(x,y,z,n,c,e){if(on+VF>OUT.length)return;OUT[on++]=x;OUT[on++]=y;OUT[on++]=z;OUT[on++]=n[0];OUT[on++]=n[1];OUT[on++]=n[2];OUT[on++]=c[0];OUT[on++]=c[1];OUT[on++]=c[2];OUT[on++]=e||0;OUT[on++]=MT}
const BOXF=[[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]],[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],
  [[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]]];
// a box in frame F centred at (lx,ly,lz) with half sizes
function bx(F,lx,ly,lz,hx,hy,hz,c,e,noBottom){for(let f=0;f<6;f++){if(noBottom&&f===5)continue;const[n0,q]=BOXF[f],n=mv(F.R,n0[0],n0[1],n0[2]),k=f===5?.7:1,cc=k===1?c:[c[0]*k,c[1]*k,c[2]*k];
  const P=q.map(v=>{const p=mv(F.R,lx+v[0]*hx,ly+v[1]*hy,lz+v[2]*hz);return[F.o[0]+p[0],F.o[1]+p[1],F.o[2]+p[2]]});
  vx(...P[0],n,cc,e);vx(...P[1],n,cc,e);vx(...P[2],n,cc,e);vx(...P[0],n,cc,e);vx(...P[2],n,cc,e);vx(...P[3],n,cc,e)}}
const ID=rot(0);
function abox(x0,y0,z0,x1,y1,z1,c,e,noB){bx({o:[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],R:ID},0,0,0,(x1-x0)/2,(y1-y0)/2,(z1-z0)/2,c,e,noB)}
function quad(a,b,c_,d,n,c,e){vx(...a,n,c,e);vx(...b,n,c,e);vx(...c_,n,c,e);vx(...a,n,c,e);vx(...c_,n,c,e);vx(...d,n,c,e)}
// a round post: sides with smooth normals and a lid
function cyl(F,lx,ly,lz,r,hy,c,e,seg=10,r2){const top=r2==null?r:r2;for(let i=0;i<seg;i++){const a0=i/seg*TAU,a1=(i+1)/seg*TAU,c0=Math.cos(a0),s0=Math.sin(a0),c1=Math.cos(a1),s1=Math.sin(a1),sl=(r-top)/(2*hy);
  const p=(x,y,z)=>{const q=mv(F.R,lx+x,ly+y,lz+z);return[F.o[0]+q[0],F.o[1]+q[1],F.o[2]+q[2]]},nn=(cc,ss)=>norm3(mv(F.R,cc,sl,ss));
  const A=p(c0*r,-hy,s0*r),B_=p(c1*r,-hy,s1*r),C=p(c1*top,hy,s1*top),D_=p(c0*top,hy,s0*top),n0=nn(c0,s0),n1=nn(c1,s1);
  vx(...A,n0,c,e);vx(...C,n1,c,e);vx(...B_,n1,c,e);vx(...A,n0,c,e);vx(...D_,n0,c,e);vx(...C,n1,c,e);
  if(top>0){const up=mv(F.R,0,1,0),M=p(0,hy,0);vx(...M,up,c,e);vx(...C,up,c,e);vx(...D_,up,c,e)}}}
const norm3=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]};
// a lumpy ball (tree tops, bushes, rocks, clouds of smoke frozen in stone): an icosahedron split once, pushed about by noise
const ICO=(()=>{const t=(1+Math.sqrt(5))/2,v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(norm3),
  f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]],out=[];
  const mid=(a,b)=>norm3([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]);
  for(const[a,b,c]of f){const A=v[a],B_=v[b],C=v[c],ab=mid(A,B_),bc=mid(B_,C),ca=mid(C,A);out.push([A,ab,ca],[B_,bc,ab],[C,ca,bc],[ab,bc,ca])}out.lo=f.map(([a,b,c])=>[v[a],v[b],v[c]]);return out})();
function blob(x,y,z,rx,ry,rz,c,e,seed=1,lump=.22,lo){const d=p=>{const k=1+lump*(Math.sin(p[0]*3.1+seed)*Math.sin(p[1]*2.7+seed*1.7)*Math.sin(p[2]*3.3+seed*.7)+.35*Math.sin(p[0]*7+p[2]*5+seed*3));return[x+p[0]*rx*k,y+p[1]*ry*k,z+p[2]*rz*k]};
  for(const[a,b,cc]of lo?ICO.lo:ICO){const A=d(a),B_=d(b),C=d(cc),u=[B_[0]-A[0],B_[1]-A[1],B_[2]-A[2]],w=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],n=norm3([u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]);
    const k=.9+.2*Math.sin(A[0]*1.3+A[2]*.7+seed),cc2=[c[0]*k,c[1]*k,c[2]*k];vx(...A,n,cc2,e);vx(...B_,n,cc2,e);vx(...C,n,cc2,e)}}
// a jagged mountain: rings of rock that narrow to a peak, snow on the top
function mountain(x,z,r,h,c,snow,seed){const S=11,rings=[[1,0],[.72,.32],[.42,.62],[.16,.88],[0,1]],P=rings.map(([k,y],ri)=>Array.from({length:S},(_,i)=>{const a=i/S*TAU+seed,j=ri===4?0:1+.28*Math.sin(i*2.7+seed*3+ri)+.12*Math.sin(i*5.1+ri*2);return[x+Math.cos(a)*r*k*j,h*y*(ri&&ri<4?1+.1*Math.sin(i*3.3+seed):1),z+Math.sin(a)*r*k*j]}));
  const sc=hexc("#f2f5f8");for(let ri=0;ri<4;ri++)for(let i=0;i<S;i++){const a=P[ri][i],b=P[ri][(i+1)%S],cc=P[ri+1][(i+1)%S],d=P[ri+1][i];
    for(const[A,B_,C]of[[a,b,cc],[a,cc,d]]){if(ri===3&&C===d&&A===a&&false)continue;const u=[B_[0]-A[0],B_[1]-A[1],B_[2]-A[2]],w=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],n=norm3([u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]]).map(v=>-v);
      const yy=(A[1]+B_[1]+C[1])/3,s=snow&&yy>h*(.55+.08*Math.sin(A[0]*.1))&&n[1]>.25,col=s?sc:shade(c,.85+.3*n[1]);MT=s?10:18;vx(...A,n,col,0);vx(...B_,n,col,0);vx(...C,n,col,0)}}MT=0}
// ---------- soft sprites ----------
const SPG={a:new Float32Array(40000*VF),n:0},SPA={a:new Float32Array(40000*VF),n:0};
let CR=[1,0,0],CU=[0,1,0],CF=[0,0,-1];
function spv(S,x,y,z,u,v,c,e){const a=S.a;if(S.n+VF>a.length)return;let i=S.n;a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=u;a[i++]=v;a[i++]=0;a[i++]=c[0];a[i++]=c[1];a[i++]=c[2];a[i++]=e;a[i++]=0;S.n=i}
function sprite(S,x,y,z,s,c,e,ang=0){const ca=Math.cos(ang),sa=Math.sin(ang),r=[CR[0]*ca+CU[0]*sa,CR[1]*ca+CU[1]*sa,CR[2]*ca+CU[2]*sa],u=[CU[0]*ca-CR[0]*sa,CU[1]*ca-CR[1]*sa,CU[2]*ca-CR[2]*sa];
  const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(r[0]*a+u[0]*b)*s,y+(r[1]*a+u[1]*b)*s,z+(r[2]*a+u[2]*b)*s,a,b]);for(const i of[0,1,2,0,2,3]){const p=P[i];spv(S,p[0],p[1],p[2],p[3],p[4],c,e)}}
const glow=(x,y,z,s,c,e=1,ang)=>sprite(SPG,x,y,z,s,c,e,ang),puff=(x,y,z,s,c,a)=>sprite(SPA,x,y,z,s,c,a,(x*7.3+z*3.1)%TAU);
// old name kept: a bright flat sprite
function bill(x,y,z,s,c,e){glow(x,y,z,s*1.6,c,Math.max(.6,e||1))}
// light lying flat on the road under a car: soft all round, no hard edges
function under(c,w,l,col,e){const f=fwdOf(c.yaw,0),r=[Math.cos(c.yaw),Math.sin(c.yaw)],y=floorAt(c.p[0],c.p[2],c.p[1]+.5)+.035,P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[c.p[0]+r[0]*a*w+f[0]*b*l,c.p[2]+r[1]*a*w+f[2]*b*l,a,b]);for(const i of[0,1,2,0,2,3]){const p=P[i];spv(SPG,p[0],y,p[1],p[2],p[3],col,e)}}
// a glowing line (tracers, lasers)
function streak(a,b,c,w,e=3){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[camP[0]-a[0],camP[1]-a[1],camP[2]-a[2]],s=norm3([d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]]).map(x=>x*w*2.5);
  const P=[[a[0]-s[0],a[1]-s[1],a[2]-s[2],-1],[b[0]-s[0],b[1]-s[1],b[2]-s[2],-1],[b[0]+s[0],b[1]+s[1],b[2]+s[2],1],[a[0]+s[0],a[1]+s[1],a[2]+s[2],1]];for(const i of[0,1,2,0,2,3]){const p=P[i];spv(SPG,p[0],p[1],p[2],p[3],0,c,e)}}
// a flat splat on the ground (sauce pools, scorch marks)
function disc(x,y,z,r,c,e,seed=1){const n=[0,1,0],K=11;for(let i=0;i<K;i++){const a0=i/K*TAU,a1=(i+1)/K*TAU,r0=r*(.7+.3*Math.sin(seed*7+i*2.1)),r1=r*(.7+.3*Math.sin(seed*7+(i+1)*2.1));
  vx(x,y,z,n,c,e);vx(x+Math.cos(a1)*r1,y,z+Math.sin(a1)*r1,n,c,e);vx(x+Math.cos(a0)*r0,y,z+Math.sin(a0)*r0,n,c,e)}}
const hexc=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const shade=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
// ---------- the world: solid boxes, decoration, lights ----------
let W=null;
const GC=8;
function newWorld(o){W=Object.assign({boxes:[],deco:[],lights:[],sp:{},water:[],fires:[],sh:[],glows:[],keep:[],size:60,start:[0,0,0],snow:0,ground:"#9c8b6c",ground2:null,tile:4,gm:1,gspec:.08,
  top:"#3f86dc",hor:"#f2dcb6",sun:[.4,.7,.3],sunC:[1.25,1.1,.9],sky:[.55,.62,.75],gnd:[.42,.36,.3],fog:.012,fogC:"#d9cdb4",stars:0,cloud:.7,wet:0,shadow:1,dyn:[],
  grade:{exp:1,sat:1.08,lift:[0,0,0],gain:[1,1,1],con:.15,bloom:.55,shaft:.5,vig:.55}},o);
  const l=hyp(...W.sun);W.sun=W.sun.map(v=>v/l);W.grid=new Map();MT=0;return W}
// solid box. opt: {m: material, hid: collision only (something round is drawn instead), inv: blocks walking but not bullets, tag}
function B(x0,z0,x1,z1,h,c,y0=0,e=0,opt){const b={x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1),y0,y1:y0+h,c:typeof c==="string"?hexc(c):c,e,m:MT,...opt};W.boxes.push(b);return b}
function D(x0,z0,x1,z1,h,c,y0=0,e=0,m){const d={x0,z0,x1,z1,y0,y1:y0+h,c:typeof c==="string"?hexc(c):c,e,m:m==null?MT:m};W.deco.push(d);return d}
// something drawn into the scenery that isn't a box (trees, posts, mountains): f(F) draws it when the map is built
function SH(f){W.sh.push(f)}
function SP(tag,x,z){(W.sp[tag]=W.sp[tag]||[]).push([x,z])}
function LT(x,y,z,r,c,fl){W.lights.push({p:[x,y,z],r,c:typeof c==="string"?hexc(c).map(v=>v*1.6):c,fl:fl||0,ph:Math.random()*9})}
function GL(x,y,z,s,c,e=1){W.glows.push([x,y,z,s,typeof c==="string"?hexc(c):c,e])}
function gridKey(i,j){return i*4096+j}
function buildGrid(){W.grid.clear();const all=W.boxes.concat(W.dyn);all.forEach((b,ix)=>{b.ix=ix;for(let i=Math.floor(b.x0/GC);i<=Math.floor(b.x1/GC);i++)for(let j=Math.floor(b.z0/GC);j<=Math.floor(b.z1/GC);j++){const k=gridKey(i,j);let a=W.grid.get(k);if(!a)W.grid.set(k,a=[]);a.push(b)}})}
const solid=b=>!b.off;
function near(x,z,r){const out=[];for(let i=Math.floor((x-r)/GC);i<=Math.floor((x+r)/GC);i++)for(let j=Math.floor((z-r)/GC);j<=Math.floor((z+r)/GC);j++){const a=W.grid.get(gridKey(i,j));if(a)for(const b of a)if(!out.includes(b)&&solid(b))out.push(b)}return out}
// ray against the boxes: returns the distance to the first hit (or max)
let STAMP=1;
function rayBoxes(o,d,max,cam){STAMP++;let best=max,hitB=null,hitN=null;const step=GC*.5;
  for(let t=0;t<=max+step;t+=step){const x=o[0]+d[0]*t,z=o[2]+d[2]*t,i=Math.floor(x/GC),j=Math.floor(z/GC);
    for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a=W.grid.get(gridKey(i+di,j+dj));if(!a)continue;for(const b of a){if(b.st===STAMP||!solid(b)||b.inv)continue;b.st=STAMP;
      if(cam&&Math.min(b.x1-b.x0,b.z1-b.z0)<.8)continue;   // the camera looks past poles, trunks, posts and railings
      const r=slab(o,d,b);if(cam&&r&&r[0]<=1e-6)continue;if(r&&r[0]<best){best=r[0];hitB=b;hitN=r[1]}}}
    if(t>best)break}
  return{t:best,b:hitB,n:hitN}}
function slab(o,d,b){let tmin=-1e9,tmax=1e9,n=null;const lo=[b.x0,b.y0,b.z0],hi=[b.x1,b.y1,b.z1];
  for(let a=0;a<3;a++){if(Math.abs(d[a])<1e-9){if(o[a]<lo[a]||o[a]>hi[a])return null;continue}
    let t1=(lo[a]-o[a])/d[a],t2=(hi[a]-o[a])/d[a];if(t1>t2){const q=t1;t1=t2;t2=q}
    if(t1>tmin){tmin=t1;n=[0,0,0];n[a]=d[a]>0?-1:1}if(t2<tmax)tmax=t2;if(tmin>tmax)return null}
  if(tmax<0)return null;return[Math.max(0,tmin),n||[0,1,0]]}
function los(a,b){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d);if(l<.01)return true;const r=rayBoxes(a,[d[0]/l,d[1]/l,d[2]/l],l);return r.t>=l-.05}
// the floor under a point (box tops you can stand on)
function floorAt(x,z,y,r=.3){let f=0;for(const b of near(x,z,r+1))if(!b.inv&&!b.prop&&x+r>b.x0&&x-r<b.x1&&z+r>b.z0&&z-r<b.z1&&b.y1<=y+.5&&b.y1>f)f=b.y1;if(W.ramps&&W.ramps.length){const h=rampAt(x,z,y);if(h>f)f=h}return f}
// push a cylinder out of the boxes
function collide(p,r,h){for(const b of near(p[0],p[2],r+1)){if(b.y1<=p[1]+.45||b.y0>=p[1]+h)continue;if(b.sea&&floorAt(p[0],p[2],p[1]+.3,r)>.05)continue;
  const cx=cl(p[0],b.x0,b.x1),cz=cl(p[2],b.z0,b.z1),dx=p[0]-cx,dz=p[2]-cz,d=hyp(dx,dz);
  if(d<r){if(d>1e-4){p[0]=cx+dx/d*r;p[2]=cz+dz/d*r}else{const l=p[0]-b.x0,ri=b.x1-p[0],f=p[2]-b.z0,bk=b.z1-p[2],m=Math.min(l,ri,f,bk);if(m===l)p[0]=b.x0-r;else if(m===ri)p[0]=b.x1+r;else if(m===f)p[2]=b.z0-r;else p[2]=b.z1+r}}}
  const s=W.size-1;p[0]=cl(p[0],-s,s);p[2]=cl(p[2],-s,s)}
// is this patch of ground empty? (no box in the way, no water, inside the map, away from the spots people need)
function clear(x0,z0,x1,z1,y0=0,y1=2){const s=W.size-1.5;if(x0<-s||x1>s||z0<-s||z1>s)return false;
  for(const b of W.boxes)if(b.y1>Y0+.05&&!b.inv&&x1>b.x0&&x0<b.x1&&z1>b.z0&&z0<b.z1&&y1>b.y0&&y0<b.y1)return false;
  for(const[a,b,c,d]of W.water)if(x1>a&&x0<c&&z1>b&&z0<d)return false;
  for(const[x,z,r]of W.keep)if(x1>x-r&&x0<x+r&&z1>z-r&&z0<z+r)return false;return true}
// the nearest empty spot to (x,z) for something of radius r, searching outwards (null if there's none close by)
function spot(x,z,r,max=8,y1=2){if(clear(x-r,z-r,x+r,z+r,0,y1))return[x,z];for(let d=.6;d<=max;d+=.6){const n=Math.max(6,Math.round(d*5));for(let i=0;i<n;i++){const a=i/n*TAU+d,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(clear(px-r,pz-r,px+r,pz+r,0,y1))return[px,pz]}}return null}
// somewhere a person can stand near (x,z): not inside a box or the water, not outside the map
function freePt(x,z,r=.45,max=14){const s=W.size-2,ok=(x,z)=>{if(Math.abs(x)>s||Math.abs(z)>s)return false;for(const b of near(x,z,r+1))if(x+r>b.x0&&x-r<b.x1&&z+r>b.z0&&z-r<b.z1&&b.y1>.45&&b.y0<1.9)return false;return true};
  if(ok(x,z))return[x,z];for(let d=.5;d<=max;d+=.5){const n=Math.max(8,Math.round(d*6));for(let i=0;i<n;i++){const a=i/n*TAU,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(ok(px,pz))return[px,pz]}}return[x,z]}
// keep a spot free of random props (start points, allies, objectives)
function keep(x,z,r=1.5){W.keep.push([x,z,r])}
// ---------- scenery pieces ----------
const sr=(()=>{let s=1;return{seed(v){s=v},r(){s=(s*16807)%2147483647;return(s-1)/2147483646}}})();
const R_=(a,b)=>a+sr.r()*(b-a);
const WALLC=["#e8b878","#d9a066","#efd2a1","#c97b4a","#e3c08d","#b8674a","#f0dcb4","#d4925e"];
function withM(m,f){const o=MT;MT=m;try{return f()}finally{MT=o}}
function house(x0,z0,x1,z1,h,c,night,roof="#9b4a2c"){withM(2,()=>B(x0,z0,x1,z1,h,c));const snowy=roof==="#e8eef4";
  withM(snowy?10:14,()=>D(x0-.35,z0-.35,x1+.35,z1+.35,.35,roof,h));withM(5,()=>{D(x0-.12,z0-.12,x1+.12,z1+.12,.25,shade(hexc(c),.8),h-.3);D(x0-.08,z0-.08,x1+.08,z1+.08,.5,"#8a8070",0)});
  // windows, shutters, sills and flower boxes on all four sides; a door on one
  const dside=Math.floor(sr.r()*4);
  const win=(ax,az,bx_,bz,face)=>{const L_=hyp(bx_-ax,bz-az),n=Math.max(1,Math.floor(L_/3));for(let f=0;f*3.2<h-1.4;f++)for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(ax,bx_,t),z=lerp(az,bz,t),y=f*3.2+1.2;if(y+1.4>h)continue;
    const door=f===0&&face===dside&&i===Math.floor(n/2),lit=!door&&night&&sr.r()<.55,wc=door?"#4a2a18":lit?"#ffcf7a":"#2a3240",e=lit?.9:0,hh=door?2.3:1.3,yy=door?0:y;
    const pl=(dx0,dz0,dx1,dz1,hgt,col,yb,em,m)=>{if(face===0)D(x+dx0,z-dz1,x+dx1,z-dz0,hgt,col,yb,em,m);if(face===1)D(x+dx0,z+dz0,x+dx1,z+dz1,hgt,col,yb,em,m);if(face===2)D(x-dz1,z+dx0,x-dz0,z+dx1,hgt,col,yb,em,m);if(face===3)D(x+dz0,z+dx0,x+dz1,z+dx1,hgt,col,yb,em,m)};
    if(door){pl(-.65,0,.65,.07,hh,wc,0,0,3);pl(-.8,0,.8,.1,.18,"#d8ccb0",hh,0,5);continue}
    pl(-.5,0,.5,.06,hh,wc,yy,e,7);pl(-.6,0,.6,.16,.1,"#d8ccb0",yy-.1,0,5);pl(-.04,0,.04,.08,hh,"#5a4a3a",yy,0,3);
    const sc=sr.r()<.5?"#3f7a4a":"#6b3a2a";pl(-.88,0,-.55,.08,1.3,sc,yy,0,3);pl(.55,0,.88,.08,1.3,sc,yy,0,3);
    if(f>0&&sr.r()<.35){pl(-.5,.06,.5,.34,.22,"#8a4a2a",yy-.32,0,3);for(let k=0;k<4;k++)pl(-.42+k*.24,.12,-.28+k*.24,.3,.14,pick(["#d8341e","#ff7aa0","#ffd84a","#e8e8f0"]),yy-.1,0,8)}}};
  win(x0,z0,x1,z0,0);win(x0,z1,x1,z1,1);win(x0,z0,x0,z1,2);win(x1,z0,x1,z1,3)}
function crate(x,z,s=1.1,c="#9a6b3c",y=0){const p=y?[x,z]:spot(x,z,s/2+.05,4);if(!p)return;[x,z]=p;withM(3,()=>{B(x-s/2,z-s/2,x+s/2,z+s/2,s,c,y,0,{tag:"prop"});D(x-s/2-.02,z-.07,x+s/2+.02,z+.07,s*.98,shade(hexc(c),.72),y+.01);D(x-.07,z-s/2-.02,x+.07,z+s/2+.02,s*.98,shade(hexc(c),.72),y+.01);D(x-s/2-.02,z-s/2-.02,x+s/2+.02,z+s/2+.02,.08,shade(hexc(c),.72),y+s-.06)})}
function barrel(x,z,c="#7a4a2a"){const p=spot(x,z,.42,4);if(!p)return;[x,z]=p;B(x-.4,z-.4,x+.4,z+.4,1.1,c,0,0,{hid:1,tag:"prop"});const cc=hexc(c);
  SH(()=>{MT=3;cyl(FR0(x,.55,z,ID),0,0,0,.4,.55,cc,0,12);MT=4;cyl(FR0(x,.3,z,ID),0,0,0,.42,.05,[.3,.3,.32],0,12);cyl(FR0(x,.85,z,ID),0,0,0,.42,.05,[.3,.3,.32],0,12)})}
function stall(x,z,col,w=3,d=2){withM(3,()=>{B(x-w/2,z-d/2,x+w/2,z+d/2,1,"#8a5a30",0,0,{tag:"stall"});for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])D(x+a*(w/2-.06)-.06,z+b*(d/2-.06)-.06,x+a*(w/2-.06)+.06,z+b*(d/2-.06)+.06,2.6,"#5a3a20")});
  withM(12,()=>{for(let i=0;i<4;i++)D(x-w/2-.2+i*(w+.4)/4,z-d/2-.3,x-w/2-.2+(i+1)*(w+.4)/4,z+d/2+.3,.12,i%2?"#f4efe0":col,2.6)});
  const fruit=[];for(let i=0;i<7;i++)fruit.push([x-w/2+.35+i*.4,z+R_(-.3,.3),pick(["#d8341e","#f2b632","#5aa83a","#8a3fa0","#f07a1a"])]);SH(()=>{MT=8;for(const[fx,fz,c]of fruit)for(let k=0;k<3;k++)blob(fx+(k-1)*.1,1.12,fz+(k%2)*.12,.13,.11,.13,hexc(c),0,fx*9+k,.1,1);MT=0})}
function column(x,z,h=7,c="#e8dcc0",r=.55){B(x-r,z-r,x+r,z+r,h,c,0,0,{hid:1,m:5});const cc=hexc(c);SH(()=>{MT=5;cyl(FR0(x,h/2,z,ID),0,0,0,r,h/2-.4,cc,0,16);bx(FR0(x,.2,z,ID),0,0,0,r+.2,.2,r+.2,cc);bx(FR0(x,h-.2,z,ID),0,0,0,r+.25,.2,r+.25,cc);cyl(FR0(x,h-.5,z,ID),0,0,0,r+.08,.1,cc,0,16);MT=0})}
function tree(x,z,s=1,c="#4f7a34",trunk="#6a4a2a",snowy){const p=spot(x,z,.6*s,5,4);if(!p)return;[x,z]=p;if(!clear(x-1.6*s,z-1.6*s,x+1.6*s,z+1.6*s,1.5*s,6*s))return;
  B(x-.25*s,z-.25*s,x+.25*s,z+.25*s,2.2*s,trunk,0,0,{hid:1,tag:"prop"});const tc=hexc(trunk),fc=hexc(c),sd=x*3.1+z*1.7;
  SH(()=>{MT=3;cyl(FR0(x,1.4*s,z,ID),0,0,0,.28*s,1.4*s,tc,0,8,.16*s);MT=snowy?10:8;blob(x,3.3*s,z,1.7*s,1.25*s,1.7*s,fc,0,sd);blob(x+.7*s,4.1*s,z-.3*s,1.1*s,1*s,1.1*s,shade(fc,1.1),0,sd+2);blob(x-.6*s,4.3*s,z+.4*s,1*s,.9*s,1*s,shade(fc,1.18),0,sd+4);MT=0})}
function cypress(x,z,s=1){const p=spot(x,z,.5,5,4);if(!p)return;[x,z]=p;B(x-.3,z-.3,x+.3,z+.3,1.5*s,"#4a3a24",0,0,{hid:1,tag:"prop"});const sd=x+z;
  SH(()=>{MT=3;cyl(FR0(x,.75*s,z,ID),0,0,0,.25,.75*s,hexc("#4a3a24"),0,8);MT=8;blob(x,3.4*s,z,.85*s,2.9*s,.85*s,hexc("#2f5a2e"),0,sd,.12);blob(x,5.6*s,z,.5*s,1.4*s,.5*s,hexc("#2a5229"),0,sd+3,.12);MT=0})}
function bush(x,z,s=1,c="#3f6a2a"){const p=spot(x,z,.7*s,3);if(!p)return;const fc=hexc(c);SH(()=>{MT=8;blob(p[0],.45*s,p[1],.95*s,.65*s,.95*s,fc,0,p[0]*3+p[1]);MT=0})}
function rock(x,z,s=1,c="#8a8478"){const p=spot(x,z,.8*s,3);if(!p)return;B(p[0]-.6*s,p[1]-.6*s,p[0]+.6*s,p[1]+.6*s,.9*s,c,0,0,{hid:1,tag:"prop"});const cc=hexc(c);SH(()=>{MT=5;blob(p[0],.35*s,p[1],.95*s,.7*s,.85*s,cc,0,p[0]+p[1]*2,.3);MT=0})}
function lamp(x,z,night,c="#ffd38a"){B(x-.12,z-.12,x+.12,z+.12,3.6,"#2a2a2a",0,0,{hid:1});SH(()=>{MT=4;cyl(FR0(x,1.8,z,ID),0,0,0,.09,1.8,[.16,.16,.17],0,8);cyl(FR0(x,.15,z,ID),0,0,0,.2,.15,[.16,.16,.17],0,8);bx(FR0(x,3.95,z,ID),0,0,0,.28,.06,.28,[.16,.16,.17]);MT=0});
  withM(7,()=>D(x-.22,z-.22,x+.22,z+.22,.45,night?c:"#d8d0b8",3.45,night?1.4:0));if(night){LT(x,3.4,z,10,c);GL(x,3.68,z,1.3,c,1.3)}}
function blaze(x,z,s=1,y=0){W.fires.push({x,y,z,s});LT(x,y+1.2,z,9*s,[2.6,1.2,.38],1)}
function fountain(x,z){B(x-3,z-3,x+3,z+3,.8,"#d8ccb0",0,0,{hid:1,m:5});B(x-.5,z-.5,x+.5,z+.5,2.2,"#e8dcc0",0,0,{hid:1,m:5});const st=hexc("#d8ccb0");
  SH(()=>{MT=5;cyl(FR0(x,.4,z,ID),0,0,0,3.2,.4,st,0,20);MT=6;cyl(FR0(x,.79,z,ID),0,0,0,2.85,.02,[.25,.5,.6],0,20);MT=5;cyl(FR0(x,1.3,z,ID),0,0,0,.45,1.,st,0,12);cyl(FR0(x,2.3,z,ID),0,0,0,1.3,.12,st,0,16,1.5);cyl(FR0(x,2.9,z,ID),0,0,0,.25,.5,st,0,10);MT=6;cyl(FR0(x,2.43,z,ID),0,0,0,1.2,.02,[.25,.5,.6],0,16);MT=0});
  (W.fount=W.fount||[]).push([x,z])}
function walls(s,h,c){withM(2,()=>{B(-s,-s,s,-s+1,h,c);B(-s,s-1,s,s,h,c);B(-s,-s,-s+1,s,h,c);B(s-1,-s,s,s,h,c)})}
function ring(cx,cz,r,n,h,c,gap){withM(5,()=>{for(let i=0;i<n;i++){const a=i/n*TAU;if(gap&&gap(a))continue;const x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,w=r*TAU/n/2*.95;B(x-w,z-w,x+w,z+w,h,c)}})}
function skyline(s,n,minH,maxH,night,col){withM(night?7:2,()=>{for(let i=0;i<n;i++){const a=i/n*TAU,r=s+R_(10,40),x=Math.cos(a)*r,z=Math.sin(a)*r,w=R_(4,9),h=R_(minH,maxH);D(x-w,z-w,x+w,z+w,h,col||pick(WALLC));
  if(night)for(let k=0;k<6;k++){const y=R_(3,h-2);D(x-w-.05,z+R_(-w,w)-.4,x+w+.05,z+R_(-w,w)+.4,.6,"#ffd07a",y,1)}}})}
function mountains(s,n,c="#7d8aa0",snow=true){const cc=hexc(c);for(let i=0;i<n;i++){const a=i/n*TAU+R_(0,.2),r=s+R_(130,230),x=Math.cos(a)*r,z=Math.sin(a)*r,w=R_(70,120),h=R_(55,120),sd=R_(0,9);SH(()=>mountain(x,z,w,h,cc,snow,sd))}}
// ---------- the city: Porto Dueck, a whole Italian harbour town ----------
// Avenues run north-south (x), streets east-west (z). Every block is a raised pavement with buildings on it.
const AV=[-200,-120,-40,40,120,200],ST=[-200,-120,-40,40,120],RH=7,LO=2.4,PO=5.6,SWK=3.5,Y0=.15;
const blkR=(i,j)=>({x0:AV[i]+RH,x1:AV[i+1]-RH,z0:ST[j]+RH,z1:ST[j+1]-RH});
const sp=a=>a[Math.floor(sr.r()*a.length)];
const OLDC=["#e8c99a","#e7b07a","#f1dcb4","#d9a27a","#efc7a8","#e3d1a6","#f0d8c0","#d98a5e","#e0b48a","#c9845a","#f2e0b8","#d6a070","#e6a88a","#f0c890"],
  SHUTC=["#3f6b3a","#2f5a7a","#7a3a28","#55607a","#4a6a4a","#2a4a3a"],ROOFC=["#b8553a","#c46a45","#a8472f","#cf7b4f","#9e5a3c"],
  MODC=["#d8d2c4","#bfb8aa","#e8e2d4","#a8a49a","#c8bca8","#9aa0a6"],GLASC=["#6a8aa8","#5a7a90","#7a98b0","#4a6a80","#8aa0b0"];
// districts, for the name that pops up when you drive in
const DN={old:["Centro Storico","Centro Storico"],down:["Città Nuova","Città Nuova"],hills:["Le Colline","Le Colline"],ind:["Zona Industriale","Zona Industriale"],port:["Il Porto","Il Porto"],
  beach:["Spiaggia d'Oro","Spiaggia d'Oro"],park:["Parco Dueck","Parco Dueck"],villa:["Villa Dueck","Villa Dueck"],rossi:["Terra dei Rossi","Terra dei Rossi"],piazza:["Piazza Grande","Piazza Grande"],campagna:["La Campagna","La Campagna"],monti:["I Monti","I Monti"],mare:["Il Mare","Il Mare"]};
const BD=[["hills","park","old","old","hills"],["old","old","piazza","down","down"],["old","old","down","down","down"],["ind","ind","old","rossi","ind"]];
function distAt(x,z){if(z>215)return"mare";if(x>275)return z<-215?"monti":"campagna";if(z<-275)return"monti";if(z<-207)return x>-60&&x<60?"villa":"hills";if(x<-207)return"beach";if(x>207)return z<-40?"rossi":"hills";if(z>127)return"port";
  let i=0,j=0;while(i<4&&x>AV[i+1])i++;while(j<3&&z>ST[j+1])j++;return BD[j][i]}
// a box on one face of a building. face 0 north (-z), 1 south (+z), 2 west (-x), 3 east (+x); a = place along the face, w = width, o0..o1 = distance out from the wall
function fb(f,Rr,a,w,o0,o1,y,h,c,e,m){if(f===0)D(a-w/2,Rr.z0-o1,a+w/2,Rr.z0-o0,h,c,y,e,m);else if(f===1)D(a-w/2,Rr.z1+o0,a+w/2,Rr.z1+o1,h,c,y,e,m);else if(f===2)D(Rr.x0-o1,a-w/2,Rr.x0-o0,a+w/2,h,c,y,e,m);else D(Rr.x1+o0,a-w/2,Rr.x1+o1,a+w/2,h,c,y,e,m)}
const span=(f,Rr)=>f<2?[Rr.x0,Rr.x1]:[Rr.z0,Rr.z1];
const lit=()=>W.night&&sr.r()<.5;
// flat painted things on the ground (lane lines, crossings, parking bays): just a top face, no box
function FL(x0,z0,x1,z1,y,c,m=0,e=0){W.flats.push([x0,z0,x1,z1,y,typeof c==="string"?hexc(c):c,m,e])}
// windows on the faces of a building, floor by floor
function oldWin(Rr,f,y,fl,sh,shop){const[s0,s1]=span(f,Rr),n=Math.max(1,Math.floor((s1-s0)/3.4)),bal=sr.r()<.4;
  for(let k=0;k<n;k++){const a=s0+(k+.5)*(s1-s0)/n,on=lit();
    fb(f,Rr,a,1.04,-.01,.05,y,1.55,on?"#ffcf7a":"#2a3240",on?.9:0,7);fb(f,Rr,a,1.3,0,.16,y-.1,.1,"#d8ccb0",0,5);
    if(sh){fb(f,Rr,a-.72,.36,0,.07,y,1.55,sh,0,3);fb(f,Rr,a+.72,.36,0,.07,y,1.55,sh,0,3)}
    if(bal&&fl>0&&k%2===1){fb(f,Rr,a,2.1,0,.9,y-.18,.14,"#cfc6b4",0,5);fb(f,Rr,a,2.1,.86,.9,y-.04,.85,"#2a2a2a",0,4);if(sr.r()<.5)for(let q=-1;q<=1;q+=2)fb(f,Rr,a+q*.6,.3,.55,.85,y-.04,.3,sp(["#d8341e","#ff7aa0","#ffd84a","#5aa83a"]),0,8)}}}
// a tiled roof with two slopes and gable ends
function gable(Rr,y,wc,rc,rh){const o=.45,cc=hexc(wc),rcc=hexc(rc);
  SH(()=>{MT=14;if(Rr.x1-Rr.x0>=Rr.z1-Rr.z0){const zc=(Rr.z0+Rr.z1)/2,ry=y+rh,dz=zc-Rr.z0+o,n1=norm3([0,dz,-rh]),n2=norm3([0,dz,rh]);
      quad([Rr.x0-o,y-.15,Rr.z0-o],[Rr.x1+o,y-.15,Rr.z0-o],[Rr.x1+o,ry,zc],[Rr.x0-o,ry,zc],n1,rcc);quad([Rr.x0-o,ry,zc],[Rr.x1+o,ry,zc],[Rr.x1+o,y-.15,Rr.z1+o],[Rr.x0-o,y-.15,Rr.z1+o],n2,rcc);
      MT=2;for(const[x,s]of[[Rr.x0,-1],[Rr.x1,1]]){const n=[s,0,0];vx(x,y,Rr.z0,n,cc);vx(x,y,Rr.z1,n,cc);vx(x,ry,zc,n,cc)}}
    else{const xc=(Rr.x0+Rr.x1)/2,ry=y+rh,dx=xc-Rr.x0+o,n1=norm3([-rh,dx,0]),n2=norm3([rh,dx,0]);
      quad([Rr.x0-o,y-.15,Rr.z0-o],[xc,ry,Rr.z0-o],[xc,ry,Rr.z1+o],[Rr.x0-o,y-.15,Rr.z1+o],n1,rcc);quad([xc,ry,Rr.z0-o],[Rr.x1+o,y-.15,Rr.z0-o],[Rr.x1+o,y-.15,Rr.z1+o],[xc,ry,Rr.z1+o],n2,rcc);
      MT=2;for(const[z,s]of[[Rr.z0,-1],[Rr.z1,1]]){const n=[0,0,s];vx(Rr.x0,y,z,n,cc);vx(Rr.x1,y,z,n,cc);vx(xc,ry,z,n,cc)}}MT=0})}
// a shop front on the ground floor: big window, door, striped awning and a sign
function shopFront(Rr,f,a,w,col,sign){const on=true;fb(f,Rr,a,w*.62,-.01,.06,Y0+.55,2.3,W.night?"#ffd89a":"#3a4450",W.night?.75:.05,7);fb(f,Rr,a,w*.66,0,.1,Y0+.4,.15,"#6a5040",0,3);
  fb(f,Rr,a+w*.38,1.2,-.01,.05,Y0,2.6,"#3a2416",0,3);for(let s=0;s<4;s++)fb(f,Rr,a-w*.42+s*w*.21+w*.105,w*.21,.05,1.5,Y0+3,.1,s%2?"#f4efe0":col,0,12);
  fb(f,Rr,a,w*.7,.02,.12,Y0+3.25,.65,sign||col,W.night?.55:0,0)}
// an old town building: plaster, shutters, cornice, a tiled roof
function oldB(Rr,h,faces,o={}){(W.bld||(W.bld=[])).push({t:"old",Rr,h,faces,flat:!!o.flat,shop:o.shop?o.shop.f:-1});const c=o.c||sp(OLDC),sh=sp(SHUTC),flh=3.25,nf=Math.max(1,Math.floor((h-1.2)/flh));
  withM(2,()=>B(Rr.x0,Rr.z0,Rr.x1,Rr.z1,h,c,Y0));
  for(const f of faces){const[s0,s1]=span(f,Rr),mid=(s0+s1)/2,len=s1-s0;fb(f,Rr,mid,len,0,.07,Y0,.9,shade(hexc(c),.78),0,5);fb(f,Rr,mid,len+.5,0,.3,Y0+h-.45,.4,"#e8dcc4",0,5);
    for(let fl=0;fl<nf;fl++){const y=Y0+1.25+fl*flh;if(fl===0&&o.shop&&o.shop.f===f)continue;oldWin(Rr,f,y,fl,sh)}
    if(o.shop&&o.shop.f===f)shopFront(Rr,f,o.shop.a!=null?o.shop.a:mid,Math.min(len-1,9),o.shop.c||sp(["#c9252b","#2f8a4a","#2a5a8a","#b86a1a"]),o.shop.sign)}
  if(o.flat){withM(5,()=>{for(const f of[0,1,2,3])fb(f,Rr,f<2?(Rr.x0+Rr.x1)/2:(Rr.z0+Rr.z1)/2,(f<2?Rr.x1-Rr.x0:Rr.z1-Rr.z0)+.5,0,.3,Y0+h,.9,"#e8dcc4",0,5)});
    if(sr.r()<.5)withM(12,()=>D(Rr.x0+1,Rr.z0+1,Rr.x0+4,Rr.z0+3,.06,"#f4f0e8",Y0+h+1.2))}
  else gable(Rr,Y0+h,c,o.roof||sp(ROOFC),Math.min(4,(Math.min(Rr.x1-Rr.x0,Rr.z1-Rr.z0))*.28))}
// a modern block: stone, glass bands floor by floor
function modB(Rr,h,faces,o={}){(W.bld||(W.bld=[])).push({t:"mod",Rr,h,faces,flat:false,shop:o.shop?o.shop.f:-1});const c=o.c||sp(MODC),g=o.g||sp(GLASC),flh=3.6,nf=Math.max(1,Math.floor((h-.6)/flh));
  withM(5,()=>B(Rr.x0,Rr.z0,Rr.x1,Rr.z1,h,c,Y0));
  for(const f of faces){const[s0,s1]=span(f,Rr),len=s1-s0,mid=(s0+s1)/2,segs=Math.max(1,Math.round(len/8));
    for(let fl=o.shop&&o.shop.f===f?1:0;fl<nf;fl++){const y=Y0+.9+fl*flh;for(let s=0;s<segs;s++){const a=s0+.5+(s+.5)*(len-1)/segs,on=lit();fb(f,Rr,a,(len-1)/segs-.5,-.01,.05,y,2.1,on?"#ffe2a8":g,on?.85:0,7)}
      fb(f,Rr,mid,len,0,.12,y+2.35,.22,shade(hexc(c),.85),0,5)}
    if(o.shop&&o.shop.f===f)shopFront(Rr,f,o.shop.a!=null?o.shop.a:mid,Math.min(len-1,12),o.shop.c||"#2a5a8a",o.shop.sign)}
  withM(5,()=>{for(const f of[0,1,2,3])fb(f,Rr,f<2?(Rr.x0+Rr.x1)/2:(Rr.z0+Rr.z1)/2,(f<2?Rr.x1-Rr.x0:Rr.z1-Rr.z0)+.3,0,.15,Y0+h,.8,shade(hexc(c),.9),0,5)});
  if(sr.r()<.7)withM(4,()=>{const x=lerp(Rr.x0+2,Rr.x1-5,sr.r()),z=lerp(Rr.z0+2,Rr.z1-4,sr.r());D(x,z,x+3,z+2,1.4,"#9a9ca0",Y0+h);D(x+.3,z+.3,x+1.3,z+1.3,.3,"#3a3a3a",Y0+h+1.4)})}
// a glass tower
function tower(Rr,h,o={}){const g=o.g||sp(GLASC),c=o.c||sp(MODC),flh=3.6;withM(7,()=>B(Rr.x0,Rr.z0,Rr.x1,Rr.z1,h,g,Y0));
  withM(5,()=>{const nf=Math.floor(h/flh);for(let fl=1;fl<nf;fl++)for(const f of[0,1,2,3])fb(f,Rr,f<2?(Rr.x0+Rr.x1)/2:(Rr.z0+Rr.z1)/2,(f<2?Rr.x1-Rr.x0:Rr.z1-Rr.z0)+.16,0,.08,Y0+fl*flh,.32,c,0,5);
    for(const f of[0,1,2,3]){const[s0,s1]=span(f,Rr);for(let a=s0;a<=s1+.01;a+=(s1-s0)/Math.max(1,Math.round((s1-s0)/4)))fb(f,Rr,a,.22,0,.12,Y0,h,c,0,5)}
    D(Rr.x0-.3,Rr.z0-.3,Rr.x1+.3,Rr.z1+.3,1.2,c,Y0+h);D(Rr.x0+2,Rr.z0+2,Rr.x1-2,Rr.z1-2,2.5,shade(hexc(c),.8),Y0+h)});
  if(W.night){const nf=Math.floor(h/flh);for(let fl=0;fl<nf;fl++)for(const f of[0,1,2,3])if(sr.r()<.35){const[s0,s1]=span(f,Rr),a=lerp(s0+3,s1-3,sr.r());fb(f,Rr,a,lerp(3,8,sr.r()),.0,.03,Y0+fl*flh+.6,2.4,"#ffe2a8",.7,7)}}
  if(o.ant)SH(()=>{MT=4;cyl(FR0((Rr.x0+Rr.x1)/2,Y0+h+2.5+6,(Rr.z0+Rr.z1)/2,ID),0,0,0,.12,6,[.5,.5,.52],0,6);MT=0});
  if(o.ant&&W.night){GL((Rr.x0+Rr.x1)/2,Y0+h+15,(Rr.z0+Rr.z1)/2,1.2,"#ff3020",1.5)}}
// a warehouse
function shed(Rr,h,faces,o={}){const c=o.c||sp(["#8a8e92","#6a7a8a","#9a8a72","#7a6a5a","#5a6a5a"]);withM(4,()=>B(Rr.x0,Rr.z0,Rr.x1,Rr.z1,h,c,Y0));
  for(const f of faces){const[s0,s1]=span(f,Rr),mid=(s0+s1)/2,len=s1-s0;fb(f,Rr,mid,Math.min(8,len*.4),-.01,.08,Y0,Math.min(5.5,h-1.5),shade(hexc(c),.6),0,4);
    for(let a=s0+1;a<s1-1;a+=1.2)fb(f,Rr,a,.12,0,.08,Y0,h,shade(hexc(c),.85),0,4);
    const on=lit();fb(f,Rr,mid,len-2,-.01,.04,Y0+h-1.6,.9,on?"#ffe2a8":"#3a4450",on?.6:0,7)}
  withM(4,()=>{const n=Math.max(2,Math.floor((Rr.x1-Rr.x0)/6));for(let i=0;i<n;i++){const x=Rr.x0+(i+.5)*(Rr.x1-Rr.x0)/n;D(x-1.2,Rr.z0+1,x+1.2,Rr.z1-1,.35,"#9ab0c0",Y0+h,0,7)}})}
// a family house with a garden wall
function villa(Rr,h,c){const hc=c||sp(OLDC);house(Rr.x0,Rr.z0,Rr.x1,Rr.z1,h,hc,W.night,sp(ROOFC));gable(Rr,h+.35,hc,sp(ROOFC),Math.min(3.5,Math.min(Rr.x1-Rr.x0,Rr.z1-Rr.z0)*.3))}
// trees and furniture, placed exactly (no searching)
function ctree(x,z,s=1,c){W.occ.push([x,z,1.6*s]);B(x-.25*s,z-.25*s,x+.25*s,z+.25*s,2.2*s,"#6a4a2a",Y0,0,{hid:1});const fc=hexc(c||sp(["#4f7a34","#5a8a3a","#3f6a2a","#6a8a3a"])),tc=hexc("#6a4a2a"),sd=x*3.1+z*1.7;
  SH(()=>{MT=3;cyl(FR0(x,Y0+1.4*s,z,ID),0,0,0,.28*s,1.4*s,tc,0,7,.16*s);MT=8;blob(x,Y0+3.3*s,z,1.7*s,1.25*s,1.7*s,fc,0,sd,.22,1);blob(x+.7*s,Y0+4.1*s,z-.3*s,1.1*s,1*s,1.1*s,shade(fc,1.12),0,sd+2,.22,1);MT=0})}
function ccyp(x,z,s=1){W.occ.push([x,z,.8*s]);B(x-.3,z-.3,x+.3,z+.3,1.5*s,"#4a3a24",Y0,0,{hid:1});const sd=x+z;SH(()=>{MT=8;blob(x,Y0+3.2*s,z,.8*s,2.9*s,.8*s,hexc("#2f5a2e"),0,sd,.12,1);blob(x,Y0+5.5*s,z,.45*s,1.3*s,.45*s,hexc("#2a5229"),0,sd+3,.12,1);MT=0})}
function cpalm(x,z,s=1){W.occ.push([x,z,1.5*s]);B(x-.25,z-.25,x+.25,z+.25,3,"#7a5a3a",Y0,0,{hid:1});SH(()=>{MT=3;for(let i=0;i<6;i++)cyl(FR0(x+i*.08*s,Y0+.6+i*1.1*s,z,rot(0,0,.06)),0,0,0,.2*s-.015*i,.6*s,[.5,.38,.25],0,6);MT=8;
  for(let i=0;i<7;i++){const a=i/7*TAU,F=FR0(x+.5*s+Math.cos(a)*1.4*s,Y0+7*s-.3,z+Math.sin(a)*1.4*s,rot(-a+Math.PI/2,-.35));bx(F,0,0,0,.35*s,.05,1.5*s,[.3,.55,.22])}MT=0})}
function bench(x,z,ax){return prop("bench",x,z,ax?0:-Math.PI/2)}
function clamp_(x,z){lamp(x,z,W.night);const b=W.boxes[W.boxes.length-1];b.y0=Y0}
// ---------- inside: enterable buildings ----------
// A real room on the ground floor (walls with a door gap, floor, ceiling, lights), solid storeys above.
// Returns the inside rectangle so furniture can go in it.
function ib(Rr,o){const t=.35,h=o.h||4.4,H=Math.max(o.H||h+3.5,h+.6),wc=o.wall||sp(OLDC),ic=o.inner||"#efe6d4",f=o.face,dw=o.dw||1.8,dh=o.dh||2.8;
  const mid=f<2?(Rr.x0+Rr.x1)/2:(Rr.z0+Rr.z1)/2,a=o.at!=null?o.at:mid,doors={[f]:[a,dw,dh]};if(o.back!=null)doors[o.back[0]]=[o.back[1],1.6,2.6];if(o.backs)for(const b of o.backs)doors[b[0]]=[b[1],2.2,2.9];
  const I={x0:Rr.x0+t,z0:Rr.z0+t,x1:Rr.x1-t,z1:Rr.z1-t,y0:Y0,h};
  const wall=(fi,u0,u1,y,hh)=>{if(u1-u0<.01)return;if(fi===0)B(u0,Rr.z0,u1,Rr.z0+t,hh,wc,y);else if(fi===1)B(u0,Rr.z1-t,u1,Rr.z1,hh,wc,y);else if(fi===2)B(Rr.x0,u0,Rr.x0+t,u1,hh,wc,y);else B(Rr.x1-t,u0,Rr.x1,u1,hh,wc,y)};
  const ven=(fi,u0,u1,y,hh,c,m)=>{if(u1-u0<.01)return;const e=.025;if(fi===0)D(u0,Rr.z0+t,u1,Rr.z0+t+e,hh,c,y,0,m);else if(fi===1)D(u0,Rr.z1-t-e,u1,Rr.z1-t,hh,c,y,0,m);else if(fi===2)D(Rr.x0+t,u0,Rr.x0+t+e,u1,hh,c,y,0,m);else D(Rr.x1-t-e,u0,Rr.x1-t,u1,hh,c,y,0,m)};
  withM(o.wm==null?2:o.wm,()=>{for(let fi=0;fi<4;fi++){const[s0,s1]=fi<2?[Rr.x0,Rr.x1]:[Rr.z0+t,Rr.z1-t],d=doors[fi];
    if(!d){wall(fi,s0,s1,Y0,h);continue}wall(fi,s0,d[0]-d[1]/2,Y0,h);wall(fi,d[0]+d[1]/2,s1,Y0,h);wall(fi,d[0]-d[1]/2,d[0]+d[1]/2,Y0+d[2],h-d[2])}
    B(Rr.x0,Rr.z0,Rr.x1,Rr.z1,H-h,wc,Y0+h)});
  // the inside: painted walls, skirting, floor, ceiling
  for(let fi=0;fi<4;fi++){const[s0,s1]=fi<2?[I.x0,I.x1]:[I.z0,I.z1],d=doors[fi],segs=d?[[s0,d[0]-d[1]/2],[d[0]+d[1]/2,s1]]:[[s0,s1]];
    for(const[u0,u1]of segs){ven(fi,u0,u1,Y0,h,ic,o.im==null?11:o.im);ven(fi,u0-.001,u1+.001,Y0,.22,"#5a3a22",3)}if(d){ven(fi,d[0]-d[1]/2,d[0]+d[1]/2,Y0+d[2],h-d[2],ic,o.im==null?11:o.im)}}
  D(I.x0,I.z0,I.x1,I.z1,.02,o.floor||"#a8835a",Y0,0,o.fm==null?3:o.fm);D(I.x0,I.z0,I.x1,I.z1,.05,o.ceil||"#f2ead8",Y0+h-.05,0,11);
  const nx=Math.max(1,Math.round((I.x1-I.x0)/9)),nz=Math.max(1,Math.round((I.z1-I.z0)/9));
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=I.x0+(i+.5)*(I.x1-I.x0)/nx,z=I.z0+(j+.5)*(I.z1-I.z0)/nz;LT(x,Y0+h-.7,z,o.lr||10,o.lc||"#ffd8a0");withM(7,()=>D(x-.35,z-.35,x+.35,z+.35,.12,"#fff4dc",Y0+h-.18,1.3))}
  // the door from outside: frame, step, a sign with a light over it
  const df=(fi,da,dd)=>{fb(fi,Rr,da-dd[1]/2-.15,.3,0,.12,Y0,dd[2]+.2,"#d8ccb0",0,5);fb(fi,Rr,da+dd[1]/2+.15,.3,0,.12,Y0,dd[2]+.2,"#d8ccb0",0,5);fb(fi,Rr,da,dd[1]+.6,0,.14,Y0+dd[2],.28,"#d8ccb0",0,5)};
  df(f,a,doors[f]);if(o.back)df(o.back[0],o.back[1],doors[o.back[0]]);
  if(o.sign){fb(f,Rr,a,Math.min(7,(f<2?Rr.x1-Rr.x0:Rr.z1-Rr.z0)*.6),.05,.22,Y0+dh+.5,.9,o.sign,o.signE==null?(W.night?1.1:.25):o.signE,0);
    if(o.awn)for(let s=0;s<5;s++)fb(f,Rr,a-3+s*1.2+.6,1.2,.15,1.6,Y0+dh+.25,.1,s%2?"#f4efe0":o.awn,0,12)}
  // display windows either side of the door
  if(o.win!==false){const[s0,s1]=span(f,Rr);for(const side of[-1,1]){const lo=side<0?s0+1.2:a+dw/2+.9,hi=side<0?a-dw/2-.9:s1-1.2;if(hi-lo<1.4)continue;
    const wa=(lo+hi)/2,ww=Math.min(hi-lo,6);fb(f,Rr,wa,ww,-.01,.05,Y0+.8,2.2,"#ffe0a8",.35,7);fb(f,Rr,wa,ww,-t-.04,-t+.005,Y0+.8,2.2,"#cfe4f0",.15,7);
    // the hole in the wall shows as glass from both sides; the frame around it
    fb(f,Rr,wa,ww+.3,0,.12,Y0+.65,.15,"#d8ccb0",0,5)}}
  // storeys above: windows on the street faces
  const floors=Math.floor((H-h-.6)/3.25);for(const fi of(o.faces||[f]))for(let fl=0;fl<floors;fl++)oldWin(Rr,fi,Y0+h+.9+fl*3.25,fl+1,o.shut===false?null:sp(SHUTC));
  if(o.roof==="flat"||!o.roof)withM(5,()=>{for(const fi of[0,1,2,3])fb(fi,Rr,fi<2?(Rr.x0+Rr.x1)/2:(Rr.z0+Rr.z1)/2,(fi<2?Rr.x1-Rr.x0:Rr.z1-Rr.z0)+.4,0,.25,Y0+H,.8,"#e8dcc4",0,5)});
  else gable(Rr,Y0+H,wc,o.roof,Math.min(4,Math.min(Rr.x1-Rr.x0,Rr.z1-Rr.z0)*.25));
  const dp=f===0?[a,Rr.z0-1.2]:f===1?[a,Rr.z1+1.2]:f===2?[Rr.x0-1.2,a]:[Rr.x1+1.2,a];I.door=dp;I.name=o.name;I.k=o.k;if(o.k)W.icons.push({k:o.k,x:dp[0],z:dp[1],n:o.name});W.ints.push(I);return I}
function spot_(k,x,z,n,r=1.6,o){W.spots.push({k,x,z,r,n,...o})}
// furniture
function table(x,z,w,d,c="#7a4a2a",cloth){withM(3,()=>B(x-w/2,z-d/2,x+w/2,z+d/2,.78,c,Y0));if(cloth)withM(12,()=>D(x-w/2-.05,z-d/2-.05,x+w/2+.05,z+d/2+.05,.04,cloth,Y0+.78))}
function chairs(x,z,w,d){withM(3,()=>{for(const s of[-1,1]){D(x+s*(w/2+.35)-.22,z-.22,x+s*(w/2+.35)+.22,z+.22,.06,"#6a3a20",Y0+.45);D(x+s*(w/2+.55)-.03,z-.22,x+s*(w/2+.55)+.03,z+.22,.55,"#6a3a20",Y0+.45);
  for(const a of[-1,1])D(x+s*(w/2+.35)+a*.18-.03,z-.2,x+s*(w/2+.35)+a*.18+.03,z+.2,.45,"#6a3a20",Y0)}})}
function counter(x0,z0,x1,z1,c="#7a4a2a",top="#ece6da"){withM(3,()=>B(x0,z0,x1,z1,1.05,c,Y0));withM(5,()=>D(x0-.05,z0-.05,x1+.05,z1+.05,.06,top,Y0+1.05))}
function shelf(x0,z0,x1,z1,h,c="#6a4a2a",items){withM(3,()=>B(x0,z0,x1,z1,h,c,Y0));const ax=x1-x0>z1-z0;for(let y=.5;y<h-.2;y+=.55){withM(3,()=>D(x0-.02,z0-.02,x1+.02,z1+.02,.04,shade(hexc(c),.8),Y0+y));
  if(items){const n=Math.floor((ax?x1-x0:z1-z0)/.35);for(let i=0;i<n;i++)if(sr.r()<.8){const u=(ax?x0:z0)+.2+i*.35,c2=sp(items),hh=lerp(.18,.4,sr.r());withM(sp([0,4,7]),()=>ax?D(u-.12,z0-.06,u+.12,z0+.12,hh,c2,Y0+y+.04):D(x0-.06,u-.12,x0+.12,u+.12,hh,c2,Y0+y+.04))}}}}
function rug(x0,z0,x1,z1,c,c2){withM(12,()=>{D(x0,z0,x1,z1,.03,c,Y0+.02);if(c2)D(x0+.3,z0+.3,x1-.3,z1-.3,.035,c2,Y0+.02)})}
function plant(x,z,s=1){withM(5,()=>B(x-.3*s,z-.3*s,x+.3*s,z+.3*s,.6*s,"#b86a4a",Y0));const fc=hexc("#3f7a3a");SH(()=>{MT=8;blob(x,Y0+.6*s+.5*s,z,.5*s,.6*s,.5*s,fc,0,x+z,.3,1);MT=0})}
// ---------- building the city ----------
// tod: 0 day, 1 sunset, 2 night
const TODS=[
 {top:"#3a7ed8",hor:"#f2dcb6",sun:[.45,.75,.3],sunC:[1.55,1.4,1.12],sky:[.42,.5,.66],gnd:[.36,.32,.27],fog:.0022,fogC:"#d9d0bc",stars:0,cloud:.7,grade:{exp:1,sat:1.1,lift:[0,0,.01],gain:[1.03,1,.96],con:.16,bloom:.45,shaft:.5,vig:.45}},
 {top:"#3a5fa8",hor:"#ffb27a",sun:[-.62,.3,.36],sunC:[1.9,1.2,.72],sky:[.45,.42,.55],gnd:[.36,.27,.22],fog:.0026,fogC:"#e6b08a",stars:0,cloud:.8,grade:{exp:1.02,sat:1.15,lift:[.012,.004,0],gain:[1.06,.99,.9],con:.2,bloom:.65,shaft:.85,vig:.55}},
 {top:"#0b0626",hor:"#6a2f78",sun:[-.3,.62,.42],sunC:[.34,.34,.72],sky:[.2,.16,.4],gnd:[.17,.09,.12],fog:.0034,fogC:"#3a1f58",stars:1,cloud:.45,grade:{exp:1.3,sat:1.15,lift:[.01,.004,.022],gain:[1.05,.98,1.06],con:.16,bloom:1.35,shaft:0,vig:.55}}];
function city(tod){const T_=TODS[tod],night=tod===2;
  newWorld({size:480,ground:"#3c3c40",ground2:"#b3a690",gm:19,tile:1.6,gspec:.1,start:[0,0,0],shadow:1,wet:night?1:0,...T_,grade:{...T_.grade}});
  W.night=night;W.bld=[];W.npcs=[];W.occ=[];W.props=[];W.ramps=[];W.flats=[];W.icons=[];W.ints=[];W.spots=[];W.park=[];W.pw=[];W.cops=[];W.cannoli=[];W.labels=[];sr.seed(2027);
  // the sea, south and west, with a quay
  W.water.push([-482,200,482,482],[-482,-482,-238,-207],[-482,-207,-241.3,200]);B(-482,200,482,482,3,"#2a4a5a",-1,0,{inv:1,sea:1});B(-482,-482,-238,-207,3,"#2a4a5a",-1,0,{inv:1,sea:1});B(-482,-207,-241.3,-60,3,"#2a4a5a",-1,0,{inv:1,sea:1});B(-482,-56,-241.3,200,3,"#2a4a5a",-1,0,{inv:1,sea:1});B(-272,-60,-262,-56,3,"#2a4a5a",-1,0,{inv:1,sea:1});
  // land that isn't road: grass hills north and east, the beach west, the docks south
  withM(20,()=>{B(-238,-480,480,-207,Y0,"#6a8a40");B(207,-207,270,127,Y0,"#6a8a40");B(270,-207,480,200,Y0,"#6a8a40")});withM(13,()=>B(-238,-207,-207,200,Y0,"#e2cfa0"));withM(19,()=>B(-207,127,270,200,Y0,"#8e8c86"));
  withM(5,()=>{B(-238,-480,480,-478,1.4,"#a89a80",Y0);B(478,-478,480,200,1.4,"#a89a80",Y0)});
  // the blocks: raised pavement with a kerb
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const b=blkR(i,j),park=i===1&&j===0;withM(park?20:1,()=>B(b.x0,b.z0,b.x1,b.z1,Y0,park?"#6a8a40":"#b9ad98"));
    if(park)withM(1,()=>{for(const[a,c,d,e]of[[b.x0,b.z0,b.x1,b.z0+SWK],[b.x0,b.z1-SWK,b.x1,b.z1],[b.x0,b.z0,b.x0+SWK,b.z1],[b.x1-SWK,b.z0,b.x1,b.z1]])D(a,c,d,e,.01,"#b9ad98",Y0)});
    withM(5,()=>{D(b.x0,b.z0,b.x1,b.z0+.32,.03,"#d8d0c0",Y0);D(b.x0,b.z1-.32,b.x1,b.z1,.03,"#d8d0c0",Y0);D(b.x0,b.z0,b.x0+.32,b.z1,.03,"#d8d0c0",Y0);D(b.x1-.32,b.z0,b.x1,b.z1,.03,"#d8d0c0",Y0)});
    W.pw.push({i,j,c:[[b.x0+1.8,b.z0+1.8],[b.x1-1.8,b.z0+1.8],[b.x1-1.8,b.z1-1.8],[b.x0+1.8,b.z1-1.8]]})}
  roads();stuntRamps();
  // ----- the blocks, one by one -----
  // (0,0) and (4,0): the hills, houses with gardens
  for(const i of[0,4])hillsBlock(i,0);
  parkBlock();churchBlock();
  perim(3,0,{res:[[72,-144.5,86,-130.5],[50.5,-175,63.5,-161]],shopP:.5});cafe();alimentari({x0:50.5,z0:-175,x1:63.5,z1:-161},2,1);
  perim(0,1,{res:[[-144.5,-90,-130.5,-70],[-180,-109.5,-164,-96.5]]});safehouse();gym();
  perim(1,1,{res:[[-92,-64.5,-74,-50.5],[-72,-109.5,-58,-95.5],[-109.5,-85,-96.5,-71]],shopP:.55});pizzeria();sarto();barber();
  piazza();
  downBlock(3,1,{res:[[54,-104,106,-70]]});casino();
  downBlock(4,1,{res:[[136,-108,184,-82]]});police();
  perim(0,2,{shopP:.25,res:[[-143.5,-8,-130.5,6]]});alimentari({x0:-143.5,z0:-8,x1:-130.5,z1:6},3,0);
  perim(1,2,{res:[[-64.5,-9,-50.5,9],[-100,16.5,-86,29.5]],shopP:.5});armeria();alimentari({x0:-100,z0:16.5,x1:-86,z1:29.5},1,2);
  downBlock(2,2,{plaza:1,res:[[-29.5,-29.5,-2,-2]]});agency();
  downBlock(3,2,{res:[[50.5,-17,84,17]]});bank();
  downBlock(4,2,{res:[[132,-26,168,6]]});hospital();
  garage();indBlock(0,3,{res:[[-174,50.5,-144,76]]});
  indBlock(1,3,{});
  perim(2,3,{shopP:.45,res:[[-14,50.5,14,66],[-6,95.5,8,109.5]]});dealer();arcade();
  downBlock(3,3,{res:[[48,48,112,112]],low:1});club();
  indBlock(4,3,{lot:1});
  docks();donVilla();rossiVilla();beach();outskirts();shopkeepers();streetLife();superParks();clubMore();clubMore2();cityDetail();bigLand();carrier();armSpots();streetChars();autodromo();stuntPark();fishSpots();hospLife();clubRooms();{const p=freePt(10,-212,1.4,14);W.park.push({x:p[0],z:p[1],yaw:Math.PI/2,veh:"roadster",col:"#c81a24"})}
  // golden cannoli hidden around the city
  const CN=[[-150,-160],[-80,-165],[0,-205.5],[95,-170],[160,-150],[-160,-60],[-100,-60],[0,-80],[80,-55],[150,-100],[-170,10],[-70,20],[0,0],[60,25],[150,15],
    [-160,95],[-80,100],[0,90],[80,100],[160,90],[-120,170],[-40,190],[60,150],[180,180],[-222,-120],[-222,60],[235,-40],[240,60],[-60,-240],[80,-245]];
  CN.forEach(([x,z],i)=>{const p=freePt(x,z,.4,10);W.cannoli.push({i,x:p[0],z:p[1],y:floorAt(p[0],p[1],20)})});
  W.start=[-128.6,-80];buildGrid();return W}
// lane lines, crossings, parking bays
function roads(){const dash=(x0,z0,x1,z1,along)=>{const L_=along?z1-z0:x1-x0;for(let u=0;u<L_-1.5;u+=6){if(along)FL(x0,z0+u,x1,z0+u+3,.006,"#e8e4d8");else FL(x0+u,z0,x0+u+3,z1,.006,"#e8e4d8")}};
  for(const x of AV)for(let s=0;s<ST.length-1;s++){const z0=ST[s]+RH+4.5,z1=ST[s+1]-RH-4.5;dash(x-.09,z0,x+.09,z1,1);FL(x-4.5,z0,x-4.38,z1,.006,"#e8e4d8");FL(x+4.38,z0,x+4.5,z1,.006,"#e8e4d8");
    for(let z=z0+6;z<z1-6;z+=7)for(const sd of[-1,1])if(sr.r()<.3)W.park.push({x:x+sd*PO,z:z+3.5,yaw:sd>0?Math.PI:0})}
  for(const z of ST)for(let a=0;a<AV.length-1;a++){const x0=AV[a]+RH+4.5,x1=AV[a+1]-RH-4.5;dash(x0,z-.09,x1,z+.09,0);FL(x0,z-4.5,x1,z-4.38,.006,"#e8e4d8");FL(x0,z+4.38,x1,z+4.5,.006,"#e8e4d8");
    for(let x=x0+6;x<x1-6;x+=7)for(const sd of[-1,1])if(sr.r()<.3)W.park.push({x:x+3.5,z:z+sd*PO,yaw:sd>0?-Math.PI/2:Math.PI/2})}
  // zebra crossings on every side of every junction
  for(const x of AV)for(const z of ST){for(const sd of[-1,1]){if(z+sd*RH>ST[0]-RH-1&&z+sd*RH<ST[ST.length-1]+RH+1)for(let u=-5.5;u<=5.5;u+=1.1)FL(x+u-.3,z+sd*(RH+.8)-(sd>0?0:2.8),x+u+.3,z+sd*(RH+.8)+(sd>0?2.8:0),.007,"#ecebe4");
    for(let u=-5.5;u<=5.5;u+=1.1)FL(x+sd*(RH+.8)-(sd>0?0:2.8),z+u-.3,x+sd*(RH+.8)+(sd>0?2.8:0),z+u+.3,.007,"#ecebe4")}}
}
// a perimeter block of old houses around a courtyard (res = lots kept for special buildings)
function perim(i,j,o={}){const b=blkR(i,j),x0=b.x0+SWK,z0=b.z0+SWK,x1=b.x1-SWK,z1=b.z1-SWK,dp=13,res=o.res||[];
  const hit=(a,c,d,e)=>res.some(([p,q,r,s])=>a<r&&d>p&&c<s&&e>q);let gap=Math.floor(sr.r()*4);
  const side=(f,lo,hi,mk)=>{let u=lo;let gi=0;while(u<hi-6){let w=Math.min(hi-u,lerp(10,17,sr.r()));if(hi-u-w<7)w=hi-u;const Rr=mk(u,u+w);gi++;
    if(f===gap&&gi===2&&w>8){u+=w;continue}// an alley into the courtyard
    if(!hit(Rr.x0,Rr.z0,Rr.x1,Rr.z1))oldB(Rr,lerp(9,16,sr.r()),[f],{shop:sr.r()<(o.shopP||.3)?{f}:null,flat:sr.r()<.25});u+=w}};
  side(0,x0,x1,(a,c)=>({x0:a,z0:z0,x1:c,z1:z0+dp}));side(1,x0,x1,(a,c)=>({x0:a,z0:z1-dp,x1:c,z1:z1}));
  side(2,z0+dp,z1-dp,(a,c)=>({x0:x0,z0:a,x1:x0+dp,z1:c}));side(3,z0+dp,z1-dp,(a,c)=>({x0:x1-dp,z0:a,x1:x1,z1:c}));
  // the courtyard: a little garden
  withM(20,()=>D(x0+dp+1,z0+dp+1,x1-dp-1,z1-dp-1,.02,"#6a8a40",Y0));for(let k=0;k<3;k++)rt(ctree,lerp(x0+dp+4,x1-dp-4,sr.r()),lerp(z0+dp+4,z1-dp-4,sr.r()),.8+sr.r()*.3,4)}
function downBlock(i,j,o={}){const b=blkR(i,j),x0=b.x0+SWK,z0=b.z0+SWK,x1=b.x1-SWK,z1=b.z1-SWK,res=o.res||[];const hit=(a,c,d,e)=>res.some(([p,q,r,s])=>a<r&&d>p&&c<s&&e>q);
  const g=4,cw=(x1-x0-g)/2,ch=(z1-z0-g)/2;
  for(let a=0;a<2;a++)for(let c=0;c<2;c++){const Rr={x0:x0+a*(cw+g)+(o.plaza?3:0),z0:z0+c*(ch+g)+(o.plaza?3:0),x1:x0+a*(cw+g)+cw-(o.plaza?3:0),z1:z0+c*(ch+g)+ch-(o.plaza?3:0)};if(hit(Rr.x0,Rr.z0,Rr.x1,Rr.z1))continue;
    const faces=[c===0?0:1,a===0?2:3];if(!o.low&&sr.r()<.55)tower(Rr,lerp(32,62,sr.r()),{ant:sr.r()<.4});else modB(Rr,lerp(14,26,sr.r()),faces,{shop:sr.r()<.5?{f:faces[0]}:null})}
  // a little plaza in the cross between the buildings
  withM(5,()=>D((x0+x1)/2-g/2-1,(z0+z1)/2-g/2-1,(x0+x1)/2+g/2+1,(z0+z1)/2+g/2+1,.02,"#d8ccb4",Y0));
  if(o.plaza){const cx=(x0+x1)/2,cz=(z0+z1)/2;fountain(cx,cz);for(const[dx,dz]of[[-8,-8],[8,-8],[-8,8],[8,8]])ctree(cx+dx,cz+dz,.9);bench(cx-6,cz,0);bench(cx+6,cz,0)}}
function indBlock(i,j,o={}){const b=blkR(i,j),x0=b.x0+SWK,z0=b.z0+SWK,x1=b.x1-SWK,z1=b.z1-SWK,res=o.res||[];const hit=(a,c,d,e)=>res.some(([p,q,r,s])=>a<r&&d>p&&c<s&&e>q);
  const lots=[{x0:x0,z0:z0,x1:x0+28,z1:z0+24},{x0:x1-30,z0:z0,x1:x1,z1:z0+22},{x0:x0,z0:z1-26,x1:x0+26,z1:z1},{x0:x1-28,z0:z1-24,x1:x1,z1:z1}];
  lots.forEach((Rr,k)=>{if(hit(Rr.x0,Rr.z0,Rr.x1,Rr.z1)||(o.lot&&k>1))return;shed(Rr,lerp(7,11,sr.r()),[k<2?0:1])});
  // a yard: containers, crates, a chain fence
  if(o.lot){for(let k=0;k<6;k++)W.park.push({x:x0+6+k*7,z:z1-8,yaw:0,lot:1,sport:k%2})}
  const cx=(x0+x1)/2,cz=(z0+z1)/2;for(let k=0;k<5;k++)cont(cx+lerp(-12,12,sr.r()),cz+lerp(-6,6,sr.r()),sp(["#a8402a","#2a6a8a","#c8a030","#3a7a4a","#8a8a8a"]),1,6)
  withM(4,()=>{for(let u=x0;u<x1;u+=3)D(u,z0-.05,u+.08,z0+.05,2.2,"#7a7a7a",Y0)})}
function hillsBlock(i,j){const b=blkR(i,j),x0=b.x0+SWK,z0=b.z0+SWK,x1=b.x1-SWK,z1=b.z1-SWK;
  for(let a=0;a<2;a++)for(let c=0;c<2;c++){const cx=lerp(x0,x1,.25+a*.5),cz=lerp(z0,z1,.25+c*.5),w=lerp(9,13,sr.r()),d=lerp(8,11,sr.r());villa({x0:cx-w/2,z0:cz-d/2,x1:cx+w/2,z1:cz+d/2},lerp(6,8.5,sr.r()));
    withM(20,()=>D(cx-13,cz-13,cx+13,cz+13,.02,"#5f8a3a",Y0));withM(5,()=>{const hx0=lerp(x0,x1,a*.5),hx1=lerp(x0,x1,a*.5+.5),hz0=lerp(z0,z1,c*.5),hz1=lerp(z0,z1,c*.5+.5);
      for(const[p,q,r,s]of[[hx0,hz0,hx1,hz0+.4],[hx0,hz1-.4,hx1,hz1],[hx0,hz0,hx0+.4,hz1],[hx1-.4,hz0,hx1,hz1]]){const gapX=(r-p)>(s-q),m=gapX?(p+r)/2:(q+s)/2;if(gapX){B(p,q,m-1.6,s,1.3,"#d8c8a8",Y0);B(m+1.6,q,r,s,1.3,"#d8c8a8",Y0)}else{B(p,q,r,m-1.6,1.3,"#d8c8a8",Y0);B(p,m+1.6,r,s,1.3,"#d8c8a8",Y0)}}});
    for(let k=0;k<3;k++)rt(sr.r()<.5?ccyp:ctree,cx+lerp(-11,11,sr.r()),cz+(sr.r()<.5?-1:1)*lerp(7,11,sr.r()),.9,2.5)}}
function parkBlock(){const b=blkR(1,0),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;
  // gravel paths in a cross and a ring, a pond, a statue of Dueck, trees and benches
  withM(13,()=>{D(cx-2,b.z0+SWK,cx+2,b.z1-SWK,.03,"#d8c8a0",Y0);D(b.x0+SWK,cz-2,b.x1-SWK,cz+2,.03,"#d8c8a0",Y0)});
  W.water.push([cx+8,cz+8,cx+24,cz+22]);B(cx+8,cz+8,cx+24,cz+22,2,"#2a4a5a",-1,0,{inv:1,water:1});
  withM(5,()=>{B(cx-2.2,cz-2.2,cx+2.2,cz+2.2,1.4,"#d8ccb0",Y0);B(cx-1.4,cz-1.4,cx+1.4,cz+1.4,1.2,"#d8ccb0",Y0+1.4)});
  SH(()=>{MT=4;const gc=[.75,.6,.3];cyl(FR0(cx,Y0+3.6,cz,ID),0,0,0,.55,.8,gc,0,10);blob(cx,Y0+5,cz,.75,.85,.75,gc,0,7,.05,1);cyl(FR0(cx,Y0+5.7,cz,ID),0,0,0,.9,.06,gc,0,12);cyl(FR0(cx,Y0+5.95,cz,ID),0,0,0,.55,.22,gc,0,12);MT=0});
  for(const[dx,dz,ax]of[[-6,4,0],[6,-4,0],[4,-14,1],[-4,14,1],[-14,4,1],[14,-4,1]])bench(cx+dx,cz+dz,ax);
  keep(cx,cz,5);for(let k=0;k<26;k++){const x=lerp(b.x0+8,b.x1-8,sr.r()),z=lerp(b.z0+8,b.z1-8,sr.r());if(Math.abs(x-cx)<5||Math.abs(z-cz)<5||(x>cx+5&&x<cx+27&&z>cz+5&&z<cz+25)||(x<b.x0+30&&z<b.z0+30))continue;rt(sr.r()<.3?ccyp:ctree,x,z,.9+sr.r()*.4,2)}dogPark()}
// ---------- the dog park: a fenced wood-chip yard in the north-west corner of Parco Dueck, with jumps, a tunnel, weave poles, a water bowl and a pack of dogs ----------
function dogParkRect(){const b=blkR(1,0);return[b.x0+7,b.z0+7,b.x0+25,b.z0+25]}
function dogPark(){const[x0,z0,x1,z1]=dogParkRect(),gx=(x0+x1)/2,gz=(z0+z1)/2,wood="#8a6a45";keep(gx,gz,13);
  withM(13,()=>D(x0,z0,x1,z1,.03,"#b8996a",Y0));
  const rx=(a,b,z)=>{for(const y of[.35,.8])B(a,z-.05,b,z+.05,.1,wood,Y0+y)},rz=(x,a,b)=>{for(const y of[.35,.8])B(x-.05,a,x+.05,b,.1,wood,Y0+y)},post=(x,z)=>B(x-.08,z-.08,x+.08,z+.08,1.2,"#6a4a2a",Y0);
  withM(4,()=>{rx(x0,x1,z0);rz(x0,z0,z1);rz(x1,z0,z1);rx(x0,gx-1.6,z1);rx(gx+1.6,x1,z1);
    for(let x=x0;x<=x1+.01;x+=3){post(x,z0);if(Math.abs(x-gx)>1.7)post(x,z1)}post(gx-1.6,z1);post(gx+1.6,z1);for(let z=z0+3;z<z1;z+=3){post(x0,z);post(x1,z)}
    // two jumps with a red bar, a blue tunnel, and a row of weave poles
    for(const[jx,jz]of[[gx-5,gz-4],[gx+4,gz-1]]){B(jx-1.1,jz-.07,jx-.95,jz+.07,1,"#f4f4f0",Y0);B(jx+.95,jz-.07,jx+1.1,jz+.07,1,"#f4f4f0",Y0);D(jx-.95,jz-.04,jx+.95,jz+.04,.08,"#c9252b",Y0+.85)}
    B(gx-1.5,gz+1.2,gx+1.5,gz+2.2,.9,"#2a5a9a",Y0);D(gx-1.5,gz+1.35,gx-1.3,gz+2.05,.8,"#0c1c30",Y0);
    for(let k=0;k<5;k++)B(gx-6+k*1.1-.04,gz+3.5-.04+(k%2?.35:-.35),gx-6+k*1.1+.04,gz+3.5+.04+(k%2?.35:-.35),.9,k%2?"#f4f4f0":"#2f8a4a",Y0);
    D(gx+5.2,gz+4.8,gx+6.2,gz+5.8,.12,"#3a8ad8",Y0)});
  bench(gx-6,z1-1.6,1);bench(gx+6,z1-1.6,1);prop("bin",x1+1.2,z1-2,0);
  W.labels.push({x:gx,z:z0,y:4,n:["Dog Park","Parco dei Cani"]})}
function piazza(){const b=blkR(2,1),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;
  for(let x=b.x0+SWK;x<b.x1-SWK-1;x+=6)for(let z=b.z0+SWK;z<b.z1-SWK-1;z+=6)if(((x+z)/6&1)===0)FL(x,z,x+6,z+6,Y0+.004,"#c8b898",5);
  for(let r=8;r<=24;r+=8)for(let k=0;k<48;k++){const a=k/48*TAU,a2=(k+.5)/48*TAU;FL(cx+Math.cos(a)*r-.3,cz+Math.sin(a)*r-.3,cx+Math.cos(a)*r+.3,cz+Math.sin(a)*r+.3,Y0+.006,"#8a6a4a",5)}
  fountain(cx,cz);for(const[dx,dz]of[[-22,-22],[22,-22],[-22,22],[22,22]]){withM(5,()=>B(cx+dx-1.2,cz+dz-1.2,cx+dx+1.2,cz+dz+1.2,.7,"#d8ccb0",Y0));ctree(cx+dx,cz+dz,1.1)}
  for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4;prop("stall",cx+Math.cos(a)*14,cz+Math.sin(a)*14,-a+Math.PI/2,{c:sp(["#c9252b","#2f8a4a","#2a5a8a","#d88a1a"])})}
  for(const[dx,dz]of[[-10,0],[10,0],[0,-10],[0,10]])bench(cx+dx,cz+dz,dx===0?1:0);
  // café tables with umbrellas along the north side
  for(let k=0;k<5;k++){const x=b.x0+12+k*10,z=b.z0+9;table(x,z,1,1,"#e8e4dc");chairs(x,z,1,1);SH(()=>{MT=4;cyl(FR0(x,Y0+1.4,z,ID),0,0,0,.04,1.4,[.3,.3,.3],0,6);MT=12;cyl(FR0(x,Y0+2.7,z,ID),0,0,0,1.6,.25,k%2?[.85,.2,.15]:[.95,.93,.85],0,10,.1);MT=0})}
  W.labels.push({x:cx,z:cz,y:6,n:DN.piazza})}
// ----- the special buildings -----
function churchBlock(){const b=blkR(2,0),cx=(b.x0+b.x1)/2;
  const I=ib({x0:cx-12,z0:b.z0+SWK+1,x1:cx+12,z1:b.z0+SWK+31},{face:1,h:11,H:12,wall:"#efe2c4",inner:"#f2e8d4",floor:"#d8cfc0",fm:21,dw:3,dh:4.6,roof:"#a8472f",faces:[1],k:"church",name:["Chiesa di San Dueck","Chiesa di San Dueck"],lc:"#ffd8a8",lr:14,win:false,shut:false});
  // the bell tower
  withM(2,()=>B(cx+12,b.z0+SWK+1,cx+17,b.z0+SWK+6,26,"#efe2c4",Y0));withM(5,()=>{D(cx+11.8,b.z0+SWK+.8,cx+17.2,b.z0+SWK+6.2,.5,"#e0d4b8",Y0+26);for(let k=0;k<4;k++)D(cx+12.4+k*1.2,b.z0+SWK+.8,cx+12.8+k*1.2,b.z0+SWK+1.1,2.5,"#3a3028",Y0+21)});
  SH(()=>{MT=14;const x=cx+14.5,z=b.z0+SWK+3.5,y=Y0+26.5;for(let k=0;k<4;k++){const a=k/4*TAU+Math.PI/4;const p0=[x+Math.cos(a)*3.7,y,z+Math.sin(a)*3.7],p1=[x+Math.cos(a+TAU/4)*3.7,y,z+Math.sin(a+TAU/4)*3.7],tp=[x,y+5,z],n=norm3([Math.cos(a+TAU/8),.8,Math.sin(a+TAU/8)]);vx(...p0,n,[.66,.28,.18]);vx(...p1,n,[.66,.28,.18]);vx(...tp,n,[.66,.28,.18])}MT=0});
  // facade: steps, round window, columns
  withM(5,()=>{D(cx-4,I.z1+.35,cx+4,I.z1+1.8,.15,"#e0d4b8",Y0);D(cx-3.5,I.z1+.35,cx+3.5,I.z1+1.2,.3,"#e0d4b8",Y0)});
  for(const dx of[-6,-3.2,3.2,6])column(cx+dx,I.z1+1.2,9,"#efe6d0",.4);withM(7,()=>D(cx-1.5,I.z1+.3,cx+1.5,I.z1+.42,3,"#c86a3a",Y0+6.6,.8));
  // inside: pews, an altar, coloured windows, candles
  for(let r=0;r<7;r++)for(const s of[-1,1]){const z=I.z1-6-r*2.6,x=cx+s*4.6;withM(3,()=>{B(x-3.2,z-.35,x+3.2,z+.35,.46,"#6a4028",Y0);D(x-3.2,z+.3,x+3.2,z+.42,1.05,"#6a4028",Y0)})}
  withM(5,()=>{B(cx-3,I.z0+2,cx+3,I.z0+3.4,1.1,"#efe6d0",Y0);D(cx-5,I.z0,cx+5,I.z0+5,.3,"#c9b89a",Y0)});withM(12,()=>D(cx-3.1,I.z0+1.9,cx+3.1,I.z0+3.5,.04,"#c9252b",Y0+1.1));
  withM(4,()=>{D(cx-.08,I.z0+.1,cx+.08,I.z0+.3,4,"#c8a040",Y0+3);D(cx-1.2,I.z0+.1,cx+1.2,I.z0+.3,.16,"#c8a040",Y0+5.6)});
  const glass=["#c8342a","#2a6ad8","#e8b830","#2a9a4a","#9a3ac8"];for(let k=0;k<5;k++){const z=I.z0+4+k*5;for(const s of[-1,1]){const x=s<0?I.x0+.03:I.x1-.03;withM(7,()=>D(x-.03,z-.8,x+.03,z+.8,4,sp(glass),Y0+4,1.1))}}
  for(let k=0;k<9;k++){const x=cx+lerp(-2.6,2.6,k/8);withM(11,()=>D(x-.05,I.z0+2.5,x+.05,I.z0+2.6,.3,"#f4eedc",Y0+1.15));GL(x,Y0+1.55,I.z0+2.55,.12,"#ffc060",2)}
  LT(cx,Y0+2.5,I.z0+3,8,"#ffb060",1);spot_("candle",cx,I.z0+5.6,["Light a candle","Accendi una candela"],2.4);
  // the square in front
  for(let x=b.x0+SWK;x<b.x1-SWK;x+=4)for(let z=I.z1+2;z<b.z1-SWK;z+=4)if(((x+z)/4&1)===0)FL(x,z,x+4,z+4,Y0+.004,"#c8b898",5);fountain(cx-16,(I.z1+b.z1)/2+1);
  for(const s of[-1,1])for(let k=0;k<2;k++)oldB({x0:s<0?b.x0+SWK:b.x1-SWK-12,z0:b.z0+SWK+k*18,x1:s<0?b.x0+SWK+12:b.x1-SWK,z1:b.z0+SWK+k*18+16},lerp(10,14,sr.r()),[s<0?2:3],{shop:sr.r()<.5?{f:s<0?2:3}:null})}
function cafe(){const I=ib({x0:72,z0:-144.5,x1:86,z1:-130.5},{face:1,wall:"#e8c088",inner:"#f0e0c8",floor:"#3a2a20",fm:21,sign:"#2a5a3a",awn:"#2a6a3a",k:"cafe",name:["Bar Centrale","Bar Centrale"],faces:[1],roof:"#b8553a",H:12});
  counter(I.x0+1,I.z0+1,I.x1-1,I.z0+2.2,"#4a2a18","#ece6da");withM(4,()=>{B(I.x0+3,I.z0+1.2,I.x0+4.4,I.z0+2,.55,"#b8b8bc",Y0+1.1);D(I.x0+3.2,I.z0+1.9,I.x0+4.2,I.z0+2.05,.08,"#2a2a2a",Y0+1.3)});
  shelf(I.x0+.3,I.z0+.05,I.x1-.3,I.z0+.45,2.6,"#4a2a18",["#2a5a2a","#8a2a1a","#d8b040","#e8e4d8"]);
  for(const[x,z]of[[I.x0+3,I.z1-3],[I.x1-3,I.z1-3],[I.x0+3,I.z1-7],[I.x1-3,I.z1-7]]){table(x,z,.9,.9,"#e8e4dc");chairs(x,z,.9,.9)}
  spot_("cafe",(I.x0+I.x1)/2,I.z0+3,["Order an espresso","Ordina un espresso"])}
function safehouse(){const I=ib({x0:-144.5,z0:-90,x1:-130.5,z1:-70},{face:3,at:-80,wall:"#d9a27a",inner:"#efe0c8",floor:"#9a6a40",fm:3,sign:"#7a3a28",signE:.2,k:"safe",name:["Your safehouse","Il tuo rifugio"],faces:[3],roof:"#a8472f",H:13,win:true});
  // bed, sofa and TV, kitchen, wardrobe, gun locker
  withM(3,()=>{B(I.x0+.3,I.z0+.3,I.x0+2.4,I.z0+3,.55,"#6a3a20",Y0);D(I.x0+.3,I.z0+.3,I.x0+2.4,I.z0+.5,1.2,"#6a3a20",Y0)});withM(12,()=>{D(I.x0+.35,I.z0+.5,I.x0+2.35,I.z0+2.95,.18,"#e8e0d0",Y0+.55);D(I.x0+.4,I.z0+1.4,I.x0+2.3,I.z0+2.95,.22,"#8a2a2a",Y0+.58);D(I.x0+.6,I.z0+.6,I.x0+2.1,I.z0+1.2,.15,"#f4f0e8",Y0+.75)});
  withM(12,()=>{B(I.x1-1.2,I.z0+5,I.x1-.3,I.z0+8.5,.45,"#3a4a6a",Y0);D(I.x1-.6,I.z0+5,I.x1-.3,I.z0+8.5,.9,"#3a4a6a",Y0+.45)});withM(3,()=>B(I.x0+3,I.z0+6,I.x0+3.6,I.z0+7.5,.5,"#5a3a20",Y0));
  withM(4,()=>{B(I.x0+.3,I.z0+5.8,I.x0+.7,I.z0+7.8,.7,"#2a2a2a",Y0);D(I.x0+.68,I.z0+5.9,I.x0+.72,I.z0+7.7,.9,"#4a8ad8",Y0+.75,.7)});rug(I.x0+1.5,I.z0+5,I.x1-2,I.z0+9,"#7a2a2a","#c8a060");
  counter(I.x0+.3,I.z1-1.2,I.x0+6,I.z1-.3,"#e8e0d0","#5a5a5a");withM(4,()=>B(I.x0+6.2,I.z1-1,I.x0+7.2,I.z1-.3,2,"#d8dce0",Y0));table(I.x0+4,I.z1-4,1.4,1,"#7a4a2a","#f4f0e8");chairs(I.x0+4,I.z1-4,1.4,1);
  withM(3,()=>B(I.x1-1.6,I.z0+.3,I.x1-.3,I.z0+2.2,2.3,"#5a3420",Y0));withM(4,()=>B(I.x1-1.1,I.z1-2.6,I.x1-.3,I.z1-.8,1.9,"#3a4a3a",Y0));plant(I.x0+.8,I.z1-5.4);
  spot_("bed",I.x0+1.4,I.z0+3.6,["Sleep (save and heal)","Dormi (salva e cura)"],1.6);spot_("ward",I.x1-1,I.z0+2.9,["Wardrobe","Armadio"],1.5);spot_("locker",I.x1-1.3,I.z1-1.8,["Gun locker: refill ammo","Armadietto: munizioni"],1.5)}
function pizzeria(){const I=ib({x0:-92,z0:-64.5,x1:-74,z1:-50.5},{face:1,wall:"#efc7a8",inner:"#f4e6cc",floor:"#c8a070",fm:21,sign:"#c9252b",awn:"#2f8a4a",k:"pizza",name:["Pizzeria Da Dueck","Pizzeria Da Dueck"],faces:[1],roof:"#c46a45",H:11});
  counter(I.x0+1,I.z0+3.5,I.x1-5,I.z0+4.4,"#8a4a2a");withM(5,()=>B(I.x1-4.5,I.z0+.3,I.x1-.5,I.z0+3,2.2,"#a8583a"));SH(()=>{MT=5;blob(I.x1-2.5,Y0+2.2,I.z0+1.7,2,1.4,1.4,hexc("#b8684a"),0,3,.06,1);MT=0});
  withM(5,()=>D(I.x1-3.4,I.z0+2.98,I.x1-1.6,I.z0+3.02,1,"#2a1208",Y0+.9));D(I.x1-3.3,I.z0+3,I.x1-1.7,I.z0+3.05,.25,"#ff7a1a",Y0+1,2.2);blaze(I.x1-2.5,I.z0+3.2,.3,Y0+.9);
  for(let k=0;k<4;k++){const x=I.x0+2.5+k*4,z=I.z1-3;table(x,z,1.2,1.2,"#7a4a2a",k%2?"#c9252b":"#f4f0e8");chairs(x,z,1.2,1.2)}
  for(let k=0;k<3;k++){const x=I.x0+2.5+k*4,z=I.z1-7.2;table(x,z,1.2,1.2,"#7a4a2a",k%2?"#f4f0e8":"#c9252b");chairs(x,z,1.2,1.2)}
  spot_("pizza",I.x0+4,I.z0+5.4,["Pizza counter","Bancone delle pizze"])}
function sarto(){const I=ib({x0:-72,z0:-109.5,x1:-58,z1:-95.5},{face:0,wall:"#e3d1a6",inner:"#e8dcc8",floor:"#6a4030",fm:3,sign:"#1a1a2a",awn:"#5a1420",k:"tailor",name:["Sartoria Elegante","Sartoria Elegante"],faces:[0],roof:"#a8472f",H:11});
  for(let k=0;k<3;k++){const z=I.z0+3+k*3.2;withM(4,()=>{D(I.x0+.6,z-.03,I.x0+4,z+.03,.04,"#8a8a8a",Y0+1.7);D(I.x0+.6,z-.03,I.x0+.66,z+.03,1.7,"#8a8a8a",Y0);D(I.x0+3.94,z-.03,I.x0+4,z+.03,1.7,"#8a8a8a",Y0)});
    for(let q=0;q<7;q++)withM(12,()=>D(I.x0+.8+q*.45,z-.25,I.x0+1.1+q*.45,z+.25,1,sp(["#2a2a32","#ece6da","#5a1420","#2f5a7a","#3a2418","#6a6a6a"]),Y0+.7))}
  counter(I.x1-4,I.z1-3,I.x1-.6,I.z1-2.2,"#3a2418");withM(7,()=>D(I.x1-.06,I.z0+2,I.x1-.02,I.z0+4,2.2,"#cfe4f0",Y0+.2,.2));rug(I.x0+5,I.z0+3,I.x1-1,I.z1-5,"#5a1420","#c8a060");
  for(const z of[I.z0+6,I.z0+9]){withM(12,()=>{B(I.x1-2.4,z-.25,I.x1-1.9,z+.25,1.2,"#ece6da",Y0);D(I.x1-2.55,z-.35,I.x1-1.75,z+.35,.6,"#2a2a32",Y0+1.2)});SH(()=>{MT=11;blob(I.x1-2.15,Y0+2.05,z,.17,.2,.17,[.9,.8,.7],0,z,.05,1);MT=0})}
  spot_("tailor",I.x1-2.3,I.z1-4,["Try on outfits","Prova gli abiti"])}
function casino(){const x0=56,x1=104,z0=-100,z1=-72,cx=(x0+x1)/2;
  const I=ib({x0,z0,x1,z1},{face:1,h:6.5,H:13,dw:4,dh:3.6,wall:"#efe2c4",inner:"#3a1418",im:12,floor:"#8a1820",fm:12,sign:"#ffd84a",signE:1.6,awn:"#c9252b",k:"casino",name:["Casinò Lucky Dueck","Casinò Lucky Dueck"],faces:[1],lc:"#ffcc80",lr:11,roof:"flat"});
  // neon: gold sign, pink trim, lights along the roof
  withM(7,()=>{D(x0-.1,z1+.02,x1+.1,z1+.25,.3,"#ff5ac8",Y0+6.9,1.8);D(x0-.1,z1+.02,x1+.1,z1+.25,.3,"#ff5ac8",Y0+12.4,1.8);for(let x=x0+2;x<x1-1;x+=4)D(x-.3,z1+.05,x+.3,z1+.3,.6,"#ffe68a",Y0+9.2,2)});
  for(const dx of[-9,-4.5,4.5,9])column(cx+dx,z1+3,6.5,"#f4eedc",.45);withM(5,()=>D(cx-11,z1,cx+11,z1+5,.9,"#efe2c4",Y0+6.5));
  withM(12,()=>D(cx-2,z1+.3,cx+2,z1+20,.02,"#a8141c",Y0));for(const dx of[-14,14])cpalm(cx+dx,z1+12);fountain(cx+20,z1+12);
  // inside: rows of slot machines, two roulette tables, a bar, a back office
  for(let r=0;r<2;r++)for(let k=0;k<8;k++){const x=I.x0+3+k*2.1,z=I.z0+7+r*5;withM(4,()=>{B(x-.6,z-.45,x+.6,z+.45,1.7,"#c8a040",Y0);D(x-.45,z+.44,x+.45,z+.47,.7,sp(["#ff4a8a","#4ad8ff","#ffd84a","#8aff6a"]),Y0+.8,1.6);D(x-.5,z+.3,x+.5,z+.6,.08,"#2a2a2a",Y0+.75)});
    if(k%3===0)spot_("slots",x,z+1.4,["Play the slots","Gioca alle slot"],1.2)}
  for(const[x,z]of[[I.x1-14,I.z0+8],[I.x1-14,I.z0+15]]){withM(3,()=>B(x-2.2,z-1.2,x+2.2,z+1.2,.9,"#4a2a18",Y0));withM(12,()=>D(x-2.1,z-1.1,x+2.1,z+1.1,.03,"#1a6a3a",Y0+.9));SH(()=>{MT=3;cyl(FR0(x-1.2,Y0+.98,z,ID),0,0,0,.55,.06,[.4,.22,.12],0,16);MT=4;cyl(FR0(x-1.2,Y0+1.06,z,ID),0,0,0,.08,.08,[.8,.7,.3],0,8);MT=0});
    spot_("roul",x,z+1.9,["Roulette table","Tavolo della roulette"],1.4)}
  counter(I.x1-6,I.z1-6,I.x1-.5,I.z1-5,"#2a1410","#d8b048");shelf(I.x1-6,I.z1-4.5,I.x1-.5,I.z1-4.1,2.2,"#2a1410",["#2a5a2a","#8a2a1a","#d8b040","#e8e4d8","#4a2a6a"]);
  // the back office (mission 6), behind a wall with a door
  withM(2,()=>{B(I.x0,I.z0+3.2,I.x0+8,I.z0+3.5,6.5,"#3a1418",Y0);B(I.x0+9.6,I.z0+3.2,I.x0+12,I.z0+3.5,6.5,"#3a1418",Y0);B(I.x0+8,I.z0+3.2,I.x0+9.6,I.z0+3.5,3.7,"#3a1418",Y0+2.8);B(I.x0+12,I.z0,I.x0+12.3,I.z0+3.5,6.5,"#3a1418",Y0)});
  withM(3,()=>B(I.x0+2,I.z0+.8,I.x0+5,I.z0+1.8,.8,"#4a2818",Y0));W.office=[I.x0+4,I.z0+2.4];
  for(let k=0;k<3;k++)GL(I.x0+12+k*10,Y0+5.6,I.z0+12,1,"#ffe0a0",1);rug(I.x0+1,I.z1-6,I.x0+18,I.z1-1,"#c8a040","#8a1820");
  spot_("cash",I.x1-3,I.z1-7,["Cashier","Cassa"],1.4)}
function police(){const x0=136,x1=184,z0=-108,z1=-84;const I=ib({x0,z0,x1,z1},{face:1,h:4.6,H:15,dw:3,wall:"#d8d2c4",inner:"#e8ecf0",floor:"#9aa0a6",fm:1,sign:"#2a4a9a",signE:.9,k:"police",name:["Questura","Questura"],faces:[1],lc:"#e8f0ff",roof:"flat",shut:false});
  counter(I.x0+14,I.z1-7,I.x0+30,I.z1-6,"#3a4a6a","#d8dce0");for(let k=0;k<3;k++)bench(I.x0+4+k*3,I.z1-1.5,1);
  // cells at the back
  withM(4,()=>{for(let k=0;k<4;k++){const x=I.x0+3+k*5;B(x,I.z0,x+.2,I.z0+4,4.6,"#9a9ca0",Y0);for(let q=0;q<8;q++)D(x+.4+q*.55,I.z0+4,x+.46+q*.55,I.z0+4.06,4.3,"#4a4a4e",Y0)}B(I.x0+23,I.z0,I.x0+23.2,I.z0+4,4.6,"#9a9ca0",Y0)});
  withM(4,()=>{for(let k=0;k<6;k++)B(I.x1-1,I.z0+1+k*1.1,I.x1-.3,I.z0+2+k*1.1,2,"#5a6a7a",Y0)});
  spot_("fine",I.x0+22,I.z1-5,["Front desk: pay off the police","Sportello: paga la polizia"],1.6);W.copHQ=[(x0+x1)/2,z1+3];
  for(let k=0;k<4;k++)W.park.push({x:x0+6+k*6,z:z1+5.5,yaw:0,cop:1})}
function armeria(){const I=ib({x0:-64.5,z0:-9,x1:-50.5,z1:9},{face:3,at:0,wall:"#c9845a",inner:"#d8ccb0",floor:"#5a4030",fm:3,sign:"#3a3a3a",awn:"#4a4a4a",k:"guns",name:["Armeria Dueck","Armeria Dueck"],faces:[3],roof:"#a8472f",H:11});
  counter(I.x1-5,I.z0+3,I.x1-4,I.z1-3,"#4a3020","#d8ccb0");
  for(let k=0;k<5;k++)for(let r=0;r<3;r++){const z=I.z0+2+k*3,y=Y0+1.1+r*.75;withM(4,()=>D(I.x0+.02,z-.9,I.x0+.12,z+.9,.06,"#5a3a20",y-.1));withM(4,()=>{D(I.x0+.12,z-.7,I.x0+.22,z+.5,.14,"#2a2a2e",y);D(I.x0+.12,z+.3,I.x0+.22,z+.7,.24,"#6a4a2a",y-.08)})}
  withM(5,()=>{B(I.x0+3,I.z1-3,I.x0+6,I.z1-.3,1.1,"#8a8a80",Y0)});withM(12,()=>{for(let k=0;k<3;k++)D(I.x0+3.5+k*.8,I.z1-2,I.x0+3.9+k*.8,I.z1-1,.3,"#4a5a3a",Y0+1.1)});
  spot_("guns",I.x1-3.2,0,["Buy guns and ammo","Compra armi e munizioni"],1.8)}
function bank(){const x0=50.5,x1=84,z0=-17,z1=17;const I=ib({x0,z0,x1,z1},{face:2,at:0,h:7,H:16,dw:3,dh:4.2,wall:"#e8e2d4",inner:"#efe8da",floor:"#d8d0c0",fm:5,sign:"#1a3a6a",signE:.4,k:"bank",name:["Banca Dueck","Banca Dueck"],faces:[2,0,1],lc:"#fff0d8",lr:12,roof:"flat",win:false,shut:false});
  for(let k=-3;k<=3;k++)column(x0-2.2,k*3.6,9,"#f4eedc",.55);withM(5,()=>{D(x0-4,-13,x0,13,.3,"#e0d8c8",Y0);D(x0-3.4,-13,x0,13,.3,"#e0d8c8",Y0+.3);D(x0-3.5,-13.5,x0+.2,13.5,1.5,"#efe8da",Y0+9)});
  // tellers behind glass, a waiting area, and the vault through a back wall
  counter(I.x0+12,I.z0+2,I.x0+13,I.z1-2,"#5a3a20","#d8d0c0");withM(7,()=>D(I.x0+12.4,I.z0+2,I.x0+12.6,I.z1-2,1.4,"#cfe4f0",Y0+1.1,.1));
  withM(2,()=>{B(I.x0+20,I.z0,I.x0+20.4,-1.6,7,"#efe8da",Y0);B(I.x0+20,1.6,I.x0+20.4,I.z1,7,"#efe8da",Y0);B(I.x0+20,-1.6,I.x0+20.4,1.6,4.2,"#efe8da",Y0+2.8)});
  withM(4,()=>{B(I.x1-.8,-2.4,I.x1-.3,2.4,4.6,"#6a6a70",Y0);for(let k=0;k<6;k++)B(I.x0+21+k*1.6,I.z0+.3,I.x0+22.2+k*1.6,I.z0+1.6,2.4,"#a8a8b0",Y0);for(let k=0;k<6;k++)B(I.x0+21+k*1.6,I.z1-1.6,I.x0+22.2+k*1.6,I.z1-.3,2.4,"#a8a8b0",Y0)});
  SH(()=>{MT=4;cyl(FR0(I.x1-.85,Y0+2.3,0,rot(Math.PI/2,Math.PI/2)),0,0,0,2,.18,[.62,.62,.66],0,24);cyl(FR0(I.x1-1.05,Y0+2.3,0,rot(Math.PI/2,Math.PI/2)),0,0,0,.5,.1,[.8,.7,.3],0,12);MT=0});
  for(let k=0;k<8;k++){const x=I.x0+22+k*1.1,z=lerp(-1,1,(k*7)%3/2);withM(4,()=>D(x,z-.3,x+.8,z+.3,.35,"#e8c040",Y0,.25))}
  for(let k=0;k<3;k++)bench(I.x0+6,I.z0+5+k*9,0);rug(I.x0+2,-2,I.x0+11,2,"#1a3a6a","#c8a040");W.vault=[I.x1-2.5,0];W.bankIn=[I.x0+8,0];
  spot_("vault",I.x1-2.5,0,["The vault","Il caveau"],2.2)}
function hospital(){const Rr={x0:132,z0:-26,x1:168,z1:6};modB(Rr,22,[2,1],{c:"#f2f2ee",g:"#7a98b0"});
  withM(7,()=>{fb(2,Rr,-10,4,.05,.15,Y0+16,4,"#e8e8e8",.3);fb(2,Rr,-10,1.2,.15,.22,Y0+16.4,3.2,"#e81a1a",1.2);fb(2,Rr,-10,3.2,.15,.22,Y0+17.4,1.2,"#e81a1a",1.2)});
  withM(5,()=>D(Rr.x0-6,-14,Rr.x0,-6,.3,"#d8d0c0",Y0+3.6));for(const z of[-14,-6])column(Rr.x0-5.4,z,3.6,"#e8e8e8",.25);
  W.hosp=[Rr.x0-5,-10];W.icons.push({k:"hosp",x:Rr.x0-3,z:-10,n:["Ospedale","Ospedale"]})}
function garage(){const x0=-174,x1=-144,z0=50.5,z1=76;const I=ib({x0,z0,x1,z1},{face:0,at:-159,dw:8,dh:5,h:6.5,H:7.5,wm:4,wall:"#8a8e92",inner:"#b8bcc0",im:4,floor:"#6a6a6a",fm:19,sign:"#d88a1a",signE:1,k:"garage",name:["Carrozzeria Veloce","Carrozzeria Veloce"],faces:[0],lc:"#f0f4ff",roof:"flat",win:false,shut:false});
  for(const x of[I.x0+3,I.x1-3]){withM(4,()=>{D(x-1.6,I.z0+6,x+1.6,I.z0+11,.12,"#c8a030",Y0);D(x-1.8,I.z0+6,x-1.5,I.z0+11,2,"#c8a030",Y0)})}
  shelf(I.x0+.3,I.z1-1,I.x1-.3,I.z1-.3,2.4,"#5a5a60",["#c8343a","#e8c040","#3a5a8a","#2a2a2a"]);withM(4,()=>{for(let k=0;k<4;k++)B(I.x0+.3,I.z0+14+k*1.6,I.x0+1,I.z0+15.2+k*1.6,1,"#c83a2a",Y0)});
  withM(0,()=>{for(let k=0;k<6;k++)FL(-163+k*1.6,I.z0+1,-162.8+k*1.6,I.z0+3,Y0+.005,"#e8c040")});
  spot_("spray",-159,I.z0+9,["Respray and repair (drive in)","Riverniciatura e riparazione (entra con l'auto)"],5,{car:1})}
function club(){const x0=60,x1=92,z0=50.5,z1=74;const I=ib({x0,z0,x1,z1},{face:0,at:76,h:5.5,H:9,dw:2.4,wall:"#2a2a32",inner:"#1a1420",im:12,floor:"#2a2a2a",fm:21,sign:"#ff2a3a",signE:2,k:"club",name:["Club Rosso","Club Rosso"],faces:[0],lc:"#ff4a8a",lr:11,roof:"flat",win:false,shut:false,backs:[[1,82.5],[3,71.6]]});
  withM(7,()=>{D(x0-.05,z0-.25,x1+.05,z0-.02,.25,"#ff2a3a",Y0+5.8,2);D(x0-.05,z0-.25,x1+.05,z0-.02,.25,"#ff2a3a",Y0+8.6,2)});
  for(let a=0;a<6;a++)for(let c=0;c<6;c++)D(I.x0+6+a*2,I.z0+6+c*2,I.x0+8+a*2,I.z0+8+c*2,.03,(a+c)%2?"#ff3a8a":"#3a8aff",Y0+.02,1.1,7);
  counter(I.x1-6,I.z0+2,I.x1-5,I.z1-4,"#1a1a1a","#c8343a");for(let k=0;k<3;k++){withM(12,()=>{B(I.x0+.4,I.z1-3-k*5,I.x0+3,I.z1-.8-k*5,.5,"#6a1420",Y0);D(I.x0+.3,I.z1-3-k*5,I.x0+.6,I.z1-.8-k*5,1.1,"#6a1420",Y0+.5)});table(I.x0+3.7,I.z1-1.9-k*5,.8,.8,"#1a1a1a")}
  LT(I.x0+12,Y0+4,I.z0+12,10,"#ff3a8a");LT(I.x0+8,Y0+4,I.z0+8,9,"#3a8aff");W.clubIn=[I.x0+12,I.z0+12]}
function docks(){// warehouses, containers, cranes, piers into the sea
  const I=ib({x0:-20,z0:140,x1:20,z1:166},{face:0,dw:4.5,dh:4.5,h:8,H:9,wm:4,wall:"#7a6a5a",inner:"#8a7a6a",im:4,floor:"#5a5a5a",fm:19,sign:"#8a1818",signE:.3,k:"wh",name:["Magazzino Rossi","Magazzino Rossi"],back:[1,8],faces:[0],lc:"#ffe8c0",roof:"flat",win:false,shut:false});
  keep(0,I.z0+2,3);keep(8,I.z1-2,3);keep(I.x1-2.7,I.z1-2.4,2.5);for(let k=0;k<5;k++)crates(lerp(I.x0+6,I.x1-6,sr.r()),lerp(I.z0+6,I.z1-6,sr.r()),2)
  withM(3,()=>B(I.x1-4,I.z1-3,I.x1-1.5,I.z1-1.8,.9,"#6a4a2a",Y0));W.ledger=[I.x1-2.7,I.z1-2.4];W.whIn=[0,153];
  for(const x of[-150,-110,-70,50,90,130,170,210]){const w=lerp(22,30,sr.r());shed({x0:x-w/2,z0:134,x1:x+w/2,z1:134+lerp(14,20,sr.r())},lerp(7,10,sr.r()),[0])}
  for(const x of[-120,40,180])keep(x,196,7);for(const x of[-80,100])keep(x,197,5);for(let k=0;k<28;k++){const x=lerp(-200,250,sr.r()),z=lerp(172,193,sr.r());if(Math.abs(x)<30)continue;cont(x,z,sp(["#a8402a","#2a6a8a","#c8a030","#3a7a4a","#8a8a8a","#d86a2a"]),0,4)}
  for(const x of[-120,40,180]){const c=[.85,.62,.12];withM(4,()=>{for(const dx of[-4,4])for(const dz of[-3,3])B(x+dx-.4,196+dz-.4,x+dx+.4,196+dz+.4,22,"#c89a2a",Y0);D(x-5,193,x+5,199,1.2,"#c89a2a",Y0+22);D(x-3,170,x+3,225,1.4,"#c89a2a",Y0+23.2);D(x-2,175,x+2,181,3,"#3a3a3a",Y0+24.4)})}
  // piers and boats
  for(const x of[-80,100]){withM(3,()=>B(x-3,200,x+3,240,.5,"#7a5a3a",-.35));for(let z=203;z<240;z+=6)for(const s of[-1,1])SH(()=>{MT=3;cyl(FR0(x+s*3,-.9,z,ID),0,0,0,.18,1,[.4,.3,.2],0,6);MT=0});
    for(const s of[-1,1]){const bx_=x+s*8,bz=222;SH(()=>{MT=0;const F=FR0(bx_,-.55,bz,rot(s*.05));bx(F,0,.4,0,2.2,.7,6,[.92,.92,.9]);bx(F,0,1.2,1,1.6,.6,2,[.25,.45,.7]);MT=7;bx(F,0,1.55,1,1.5,.25,1.9,[.5,.7,.85]);MT=0})}}
  W.labels.push({x:0,z:136,y:10,n:DN.port})}
function donVilla(){// Don Dueck's villa on the hill: walls, gates, cypress avenue, a grand house with the Don's office
  const gx=0,z0=-266,z1=-209;withM(5,()=>{B(-46,z0,46,z0+1,2.6,"#e8dcc4",Y0);B(-46,z0,-45,z1,2.6,"#e8dcc4",Y0);B(45,z0,46,z1,2.6,"#e8dcc4",Y0);B(-46,z1-1,-5,z1,2.6,"#e8dcc4",Y0);B(5,z1-1,46,z1,2.6,"#e8dcc4",Y0);
    for(const s of[-1,1]){B(gx+s*5-.8,z1-1.4,gx+s*5+.8,z1+.4,3.6,"#e8dcc4",Y0)}});withM(4,()=>{for(let k=0;k<10;k++){const x=-4.5+k;if(Math.abs(x)<.3)continue;D(x-.04,z1-.6,x+.04,z1-.5,2.4,"#2a2a2a",Y0)}});
  withM(13,()=>D(-3,z1-36,3,z1,.03,"#d8c8a0",Y0));for(let z=z1-6;z>z1-28;z-=6)for(const s of[-1,1])ccyp(gx+s*5,z,1.2);
  villaHouse();fountain(0,z1-18);
  // vineyard rows and cypresses on the hill
  for(const s of[-1,1])for(let r=0;r<8;r++){const x=s*(60+r*5);withM(8,()=>{for(let z=-262;z<-214;z+=1.6)D(x-.35,z,x+.35,z+1.2,1.1,"#4a7a2a",Y0)})}
  for(let k=0;k<18;k++){const x=sp([-1,1])*lerp(110,230,sr.r()),z=lerp(-262,-214,sr.r());rt(sr.r()<.5?ccyp:ctree,x,z,1+sr.r()*.4,5)}
  W.labels.push({x:0,z:-230,y:14,n:DN.villa})}
function rossiVilla(){const x0=214,x1=266,z0=-170,z1=-100;withM(5,()=>{B(x0,z0,x1,z0+1,3,"#b8a888",Y0);B(x0,z1-1,x1,z1,3,"#b8a888",Y0);B(x1-1,z0,x1,z1,3,"#b8a888",Y0);B(x0,z0,x0+1,-140,3,"#b8a888",Y0);B(x0,-130,x0+1,z1,3,"#b8a888",Y0)});
  const Rr={x0:232,z0:-152,x1:262,z1:-118};const I=ib(Rr,{face:2,at:-135,dw:2.6,h:5,H:10,wall:"#c8b8a0",inner:"#e0d4c0",floor:"#3a2a20",fm:21,k:"rossi",name:["Villa Rossi","Villa Rossi"],faces:[2],roof:"#8a3a28",lc:"#ffc890"});
  withM(3,()=>{B(I.x1-6,I.z0+12,I.x1-2,I.z0+14,.85,"#3a1810",Y0)});shelf(I.x1-.8,I.z0+1,I.x1-.3,I.z1-1,3,"#3a1810",["#8a1818","#2a2a2a","#c8a040"]);rug(I.x0+4,I.z0+6,I.x1-4,I.z1-6,"#2a2a2a","#8a1818");
  for(let k=0;k<6;k++)crate(lerp(220,230,sr.r()),lerp(-165,-105,sr.r()),1.1,"#7a5a3a",Y0);for(let k=0;k<8;k++)rt(ccyp,lerp(218,228,sr.r()),lerp(-168,-102,sr.r()),1.1,3);
  W.rossiIn=[(I.x0+I.x1)/2,(I.z0+I.z1)/2];W.rossiGate=[211,-135];W.labels.push({x:240,z:-135,y:13,n:DN.rossi})}
function beach(){const I=ib({x0:-230,z0:-12,x1:-216,z1:2},{face:3,at:-5,wall:"#f4e8c8",inner:"#f4ecd8",floor:"#c8a878",fm:3,sign:"#2a8ad8",awn:"#2a8ad8",k:"lido",name:["Lido Dueck","Lido Dueck"],faces:[3],roof:"#c46a45",H:5,win:true});
  counter(I.x0+1,I.z0+1,I.x0+2,I.z1-1,"#2a6a9a","#f4f0e8");spot_("cafe",I.x0+3.4,-5,["Order a granita","Ordina una granita"]);keep(-214,-5,3);
  withM(3,()=>B(-262,-60,-238,-56,.5,"#7a5a3a",-.35));W.labels.push({x:-222,z:-100,y:6,n:DN.beach});
  for(let k=0;k<8;k++){const x=lerp(-234,-212,sr.r()),z=lerp(-190,190,sr.r()),c=sp([[.85,.2,.15],[.2,.45,.8],[.95,.8,.2],[.2,.7,.4]]);if(!vacant(x-1.6,z-1.6,x+3,z+1.6))continue;W.occ.push([x,z,1.6]);
    B(x-.08,z-.08,x+.08,z+.08,2.4,"#eee",Y0,0,{hid:1});SH(()=>{MT=4;cyl(FR0(x,Y0+1.2,z,ID),0,0,0,.05,1.2,[.9,.9,.9],0,6);MT=12;cyl(FR0(x,Y0+2.4,z,ID),0,0,0,1.5,.25,c,0,10,.1);MT=12;bx(FR0(x+1.4,Y0+.1,z,ID),0,0,0,.6,.06,1,[.95,.95,.9]);MT=0})}
  for(let k=0;k<10;k++)rt(cpalm,lerp(-232,-210,sr.r()),lerp(-195,195,sr.r()),1+sr.r()*.3,4);beachLife()}
function outskirts(){airbase();
  for(let k=0;k<40;k++){const x=lerp(212,265,sr.r()),z=lerp(-200,120,sr.r());if(x>212&&z>-172&&z<-98)continue;if(z>-98)continue;rt(sr.r()<.4?ccyp:ctree,x,z,1+sr.r()*.5,4)}
}
// ---------- who's who ----------
const ET={
 civ:{n:["Passer-by","Passante"],hp:55,spd:1.5,civ:1},
 cop:{n:["Police officer","Poliziotto"],hp:100,spd:3.9,dmg:7,rate:.28,burst:[1,3],range:42,acc:.05,cop:1},
 swat:{n:["Special agent","Agente speciale"],hp:170,spd:3.7,dmg:7,rate:.1,burst:[3,6],range:48,acc:.045,cop:1},
 rossi:{n:["Rossi soldier","Soldato dei Rossi"],hp:100,spd:3.8,dmg:6,rate:.11,burst:[3,6],range:40,acc:.05},
 rossiS:{n:["Rossi heavy","Picchiatore dei Rossi"],hp:150,spd:3.4,dmg:5,pel:5,rate:1,burst:[1,2],range:16,acc:.1},
 guard:{n:["Bank guard","Guardia giurata"],hp:110,spd:3.6,dmg:7,rate:.3,burst:[1,3],range:40,acc:.05},
 capo:{n:["Don Rossi","Don Rossi"],hp:1600,spd:2.6,dmg:7,rate:.07,burst:[10,18],range:52,acc:.055,sc:1.12,boss:1},
 snitch:{n:["The Informant","L'Informatore"],hp:140,spd:6.2,civ:1},
 don:{n:["Don Dueck","Don Dueck"],hp:9999,spd:0,calm:1,still:1},
 vinny:{n:["Vinny","Vinny"],hp:9999,spd:4.5,calm:1},
 heli:{n:["Police helicopter","Elicottero della polizia"],hp:900,air:1,dmg:6,rate:.09,burst:[6,10],range:95,acc:.045,cop:1},
 tank:{n:["Army tank","Carro armato"],hp:1600,spd:5,veh:1,cop:1},
 clerk:{n:["Shopkeeper","Negoziante"],hp:9999,spd:0,calm:1,still:1},sun:{n:["Sunbather","Bagnante"],hp:9999,spd:0,calm:1,still:1},nonna:{n:["Nonna","Nonna"],hp:9999,spd:0,calm:1,still:1},fam:{n:["Family soldier","Soldato della famiglia"],hp:9999,spd:0,calm:1,still:1},
 dancer:{n:["Clubber","Ballerino"],hp:55,kill:1,spd:0,calm:1,still:1,dance:1},dj:{n:["DJ Dueckino","DJ Dueckino"],hp:9999,spd:0,calm:1,still:1,dance:2},bouncer:{n:["Bouncer","Buttafuori"],hp:9999,spd:0,calm:1,still:1,sc:1.12},
 guest:{n:["Clubber","Ballerino"],hp:55,kill:1,spd:0,calm:1,still:1},dancer2:{n:["Clubber","Ballerino"],hp:55,kill:1,spd:0,calm:1,still:1,dance:3},
 crew:{n:["Deck crew","Equipaggio"],hp:9999,spd:0,calm:1,still:1},busker:{n:["Street musician","Musicista di strada"],hp:55,spd:0,calm:1,still:1},painter:{n:["Painter","Pittore"],hp:55,spd:0,calm:1,still:1},fisher:{n:["Fisherman","Pescatore"],hp:55,spd:0,calm:1,still:1},gelataio:{n:["Gelato seller","Gelataio"],hp:55,spd:0,calm:1,still:1}};
const SKIN=["#f0c8a8","#e0b090","#c89070","#a87050","#8a5a3a","#f4d4b8"];
const hx=h=>typeof h==="string"&&h[0]==="#"?hexc(h):h;
function lookOf(k){const s=pick(SKIN);if(LOOKX[k])return LOOKX[k](s);
  if(k==="cop")return["#1e2c4e","#1e2c4e",s,"#f4f4f4","cop"];if(k==="bouncer")return["#141418","#141418",s,"#141418","none"];if(k==="army")return["#4a5a3a","#3e4c32",s,"#2a3a2a","helm"];if(k==="dj")return["#1a1a1e","#2a2a2e",s,"#ff3a8a","cap"];if(k==="dancer")return[pick(["#ff3a8a","#3a8aff","#ffd84a","#9a3aff","#f4f4f4","#2affc8"]),pick(["#1a1a1e","#2a2a3a","#f4f4f4"]),s,"#ffd84a",pick(["hair","bun","none","hair"])];if(k==="swat")return["#2a2e34","#2a2e34",s,"#d8c030","helm"];
  if(k==="rossi"||k==="rossiS")return[pick(["#3a1818","#2a2a2e","#4a2a20"]),"#1e1e22",s,"#c9252b",pick(["fedora","fedora","none"])];
  if(k==="capo")return["#ece6da","#ece6da","#e0b090","#8a1818","fedora"];if(k==="guard")return["#4a5a6a","#2a2e38",s,"#d8c040","cap"];
  if(k==="don")return["#2a2a32","#2a2a32","#e8c0a0","#c9252b","fedora"];if(k==="vinny")return["#5a4a3a","#2a2a2e","#e0b090","#c8a040","flat"];
  if(k==="snitch")return["#c8a040","#3a3a40",s,"#e8e8e8","cap"];if(k==="sun"){const sw=pick(["#c9252b","#2a7ac8","#e8a020","#2f8a4a","#e85a9a","#1a1a1e"]);return[sw,s,s,sw,pick(["hair","none","bun"])]}if(k==="nonna")return["#1e1e22","#1e1e22","#f0d0b8","#e8e8e8","bun"];if(k==="fam"||k==="suit")return["#2a2a32","#2a2a32",s,"#e8e8e8",k==="fam"?"fedora":"hair"];
  if(k==="grocer")return["#f4f4f0","#3a3a40",s,"#2f8a4a","none"];if(k==="chef")return["#f4f4f4","#3a3a3a",s,"#c9252b","toque"];if(k==="barber")return["#e8e4dc","#2a2a2e",s,"#2a5a8a","hair"];if(k==="coach")return["#c9252b","#2a2a2e",s,"#f4f4f4","cap"];
  const top=pick(["#c9252b","#2f6a8a","#e8e0d0","#3a7a4a","#d88a1a","#6a3a8a","#2a2a32","#e8c040","#8a5a3a","#f4f4f4","#4a6aa8"]),leg=pick(["#2a3a5a","#3a3a40","#5a4a3a","#d8d0c0","#2a2a2e"]);
  return[top,leg,s,pick(["#c9252b","#2f8a4a","#ffd84a","#f4f4f4"]),pick(["none","none","none","hair","cap","flat","bun","hair"])]}
// ---------- run state ----------
let camYaw=0,R=null,P=null,st="menu",paused=false,K={},locked=false,MB=[0,0],drag=null;
// drunk: forward/back and left/right swap. HK remembers which key each held key is pressing, so it swaps cleanly mid-hold.
const DRK={w:"s",s:"w",a:"d",d:"a",arrowup:"arrowdown",arrowdown:"arrowup",arrowleft:"arrowright",arrowright:"arrowleft"};let HK={},drunkOn=false;
const drk=k=>drunkOn&&DRK[k]||k;
const ENTS=[],PROJ=[],PART=[],DECAL=[],PICK=[],CARS=[];
let nid=1,LTX=[];
function saucePal(){const s=famS().sauce;return s===2?[[.52,.04,.03],[.7,.08,.04],[.42,.02,.02]]:s===1?[[.62,.12,.06],[.75,.2,.08]]:[[1,.85,.2],[.3,.7,1],[1,.4,.7],[.5,1,.5]]}
function spawnE(k,x,z,o){const t=ET[k],lk=lookOf(k),e={id:nid++,k,team:t.cop?"cop":t.civ||t.calm?"civ":"en",p:[x,0,z],v:[0,0,0],yaw:rr(0,TAU),hp:t.hp,max:t.hp,sc:t.sc||1,lc:lk.map(hx),
  fireCd:rr(.5,1.5),burst:0,see:0,thinkT:rr(0,.3),str:Math.random()<.5?1:-1,strT:rr(1,2),tgt:null,dead:0,deadT:0,hitT:0,anim:rr(0,9),react:.5,hostile:!(t.civ||t.calm),...o};
  if(t.air){e.p[1]=o&&o.y!=null?o.y:40;e.pitch=0;e.roll=0}else if(!t.veh&&!(o&&o.exact)){const f=freePt(x,z,.4,8);e.p[0]=f[0];e.p[2]=f[1]}
  if(!t.air)e.p[1]=floorAt(e.p[0],e.p[2],(o&&o.py)||.5);if(k==="tank"){e.tyaw=e.yaw}if(k==="civ"&&!(o&&o.plain))civArch(e);ENTS.push(e);return e}
const alive=team=>ENTS.filter(e=>!e.dead&&(!team||e.team===team));
// ---------- particles, decals ----------
function part(p,v,life,c,s,g=9.8,e=0,kind){if(PART.length>900)PART.shift();PART.push({p:[...p],v:[...v],life,max:life,c,s,g,e,kind})}
function sauce(p,n,dir,big){const pal=saucePal(),sa=famS().sauce;if(sa===1)n=Math.ceil(n*.5);for(let i=0;i<n;i++){const v=[rr(-2.5,2.5)+(dir?dir[0]*4:0),rr(1,5),rr(-2.5,2.5)+(dir?dir[2]*4:0)];part(p,v,rr(.5,1.1),pick(pal),rr(.05,.13)*(big?1.6:1),11,sa?0:.4,"sauce")}}
function decal(x,z,r,c,y=.02,grow){if(famS().sauce===0)return;if(DECAL.length>200)DECAL.shift();DECAL.push({x,z,y:y+DECAL.length*.0001,r,c,g:grow?0:1,seed:Math.random()*9})}
function boom(p,r,dmg,team,src){SND.boom(hyp(p[0]-camP[0],p[1]-camP[1],p[2]-camP[2]));const pp=P.veh?P.veh.p:P.p;shake(cl(1.4-hyp(p[0]-pp[0],p[2]-pp[2])/(r*4),0,1.2));
  for(let i=0;i<26;i++)part(p,[rr(-8,8),rr(2,12),rr(-8,8)],rr(.4,.9),pick([[1,.6,.15],[1,.85,.3],[.9,.3,.05]]),rr(.25,.6),3,2,"fire");
  for(let i=0;i<14;i++)part(p,[rr(-3,3),rr(1,5),rr(-3,3)],rr(1.2,2.4),[.25,.24,.22],rr(.5,1.1),-.8,0,"smoke");
  for(let i=0;i<10;i++)part(p,[rr(-9,9),rr(4,12),rr(-9,9)],rr(.8,1.4),[.3,.25,.2],rr(.08,.16),14,0,"debris");
  if(p[1]<2)decal(p[0],p[2],r*.45,[.08,.07,.06],floorAt(p[0],p[2],p[1]+1)+.015);LTX.push({p:[p[0],p[1]+1,p[2]],r:r*3,c:[3,1.6,.5],t:.25});
  for(const e of ENTS){if(e.dead||(e.inv&&!e.boss))continue;const d=hyp(e.p[0]-p[0],(e.p[1]+1)-p[1],e.p[2]-p[2]);if(d<r+(ET[e.k].air?6:ET[e.k].veh?2:0))hurtE(e,dmg*(1-d/(r*1.6)),src,d<1.5?null:[(e.p[0]-p[0])/d,0,(e.p[2]-p[2])/d],0,1)}
  for(const c of CARS){const d=hyp(c.p[0]-p[0],c.p[2]-p[2]);if(d<r+1.5){if(!(c.dead&&c.blown)){HITC=c;HITP=p;hurtCar(c,dmg*1.2*(1-d/(r*2)),src)};blastCar(c,p,r)}}
  for(const pr of W.props){if(pr.gone)continue;const q=pr.d?pr.d.p:[pr.x,pr.y,pr.z],d=hyp(q[0]-p[0],q[2]-p[2]);if(d<r+1){const k=(r+1-d)*2.2/Math.max(d,.4);if(!pr.st){pr.by=src;knock(pr,[(q[0]-p[0])*k,(q[2]-p[2])*k],"boom")}else if(pr.d){pr.d.v[0]+=(q[0]-p[0])*k;pr.d.v[1]+=3;pr.d.v[2]+=(q[2]-p[2])*k;pr.d.rest=0}}}
  for(const e of ENTS)if(e.rag&&e.dead){const q=e.rag.x[0],d=hyp(q[0]-p[0],q[2]-p[2]);if(d<r+1){const k=(r+1-d)*1.6/Math.max(d,.5);pushRag(e.rag,[(q[0]-p[0])*k,3+(r-d),(q[2]-p[2])*k])}}
  if(src!=="pl"||true){const d=hyp(pp[0]-p[0],pp[1]+1-p[1],pp[2]-p[2]);if(d<r&&!(src==="pl"&&P.veh)){hurtP(dmg*(1-d/(r*1.5))*(P.veh?.5:.35),p);if(!P.veh&&d<r*.85){const n=Math.max(d,.5),k=(r-d)*1.3/n;ragP([(pp[0]-p[0])*k,2+(r-d)*.5,(pp[2]-p[2])*k],null,1.5)}}}
  if(src==="pl")crime(2,p,1)}
// ---------- damage ----------
function hurtE(e,d,src,dir,head,expl){if(e.dead||d<=0)return;const t=ET[e.k];if(t.calm&&!t.kill&&e.k!=="snitch")return;if(e.inv)return;
  if(t.veh&&!expl&&src==="pl"&&!P.veh)d*=.08;e.hp-=d;e.hitT=.12;e.lastD=d;
  if(!t.veh&&!t.air)sauce([e.p[0],e.p[1]+1.2*e.sc,e.p[2]],head?10:5,dir,head);else for(let i=0;i<6;i++)part([e.p[0],e.p[1]+1.5,e.p[2]],[rr(-6,6),rr(2,8),rr(-6,6)],.4,[1,.8,.3],.08,9,2,"spark");
  if(src==="pl"){if(e.thief){}else if(t.civ){e.flee=8;e.from=[P.p[0],P.p[2]]}else if(!e.hostile){e.hostile=1;if(e.team==="en")for(const o of ENTS)if(o.team==="en"&&!o.dead&&hyp(o.p[0]-e.p[0],o.p[2]-e.p[2])<30)o.hostile=1}e.tgt=P;
    if(t.cop)crime(e.hp<=0?3:2,e.p,1);else if((t.civ||t.kill)&&e.k!=="snitch"&&!e.thief)crime(1,e.p)}
  if(e.hp<=0)killE(e,src,dir,head,expl);
  else if(expl&&d>10&&!t.veh&&!t.air&&!e.car&&!t.boss){const dd=dir||[rr(-1,1),0,rr(-1,1)];ragHit(e,[dd[0]*6,0,dd[2]*6],8,1)}}
function killE(e,src,dir,head,expl){if(R){if(e.k==="heli")R.heliT=R.T+90;if(e.k==="tank")R.tankT=R.T+60}e.dead=1;e.deadT=0;e.hp=0;const t=ET[e.k];e.fallDir=dir?Math.atan2(dir[0],-dir[2]):e.yaw;if(e.car){const c=e.car;e.car=null;if(c.driver===e)c.driver=null;const r=rgtC(c);e.p=[c.p[0]-r[0]*1.3,c.p[1],c.p[2]-r[1]*1.3];e.yaw=c.yaw}
  // the body goes limp: pushed by the shot, thrown by a blast
  if(!t.veh&&!t.air&&!e.rag){const kb=expl?8:Math.min(6,1.2+(e.lastD||20)*.035)+(head?.6:0),d=dir||[Math.sin(e.yaw),0,-Math.cos(e.yaw)];e.rag=newRag(e.p,e.yaw,e.sc||1,[d[0]*kb,expl?4.5:.3,d[2]*kb],expl?null:[d[0]*-.6,0,d[2]*-.6],expl?2:.35);e.rag.hatOff=Math.random()<.4}
  if(t.veh||t.air){boom([e.p[0],e.p[1]+1.5,e.p[2]],t.air?10:8,120,"x","x");if(t.air)e.fallV=[0,-2,0]}
  else{sauce([e.p[0],e.p[1]+1.2*e.sc,e.p[2]],head?24:14,dir,true);e.pool=1;if(famS().sauce===0)for(let i=0;i<30;i++)part([e.p[0],e.p[1]+1.2,e.p[2]],[rr(-4,4),rr(3,8),rr(-4,4)],rr(.8,1.6),pick(saucePal()),.1,6,.5,"conf")}
  if(src==="pl"){R.kills++;famS().kills++;if(!t.civ){feed(N(t.n),head,expl);SND.kill()}hitMark(1);if(t.cop)crime(3,e.p,1);else if((t.civ||t.kill)&&!e.thief)crime(2,e.p)}
  // what people drop: money (Duecks) from anyone, guns and ammo from the armed
  if(!t.air&&!t.veh&&e.k!=="snitch"){const m=t.civ?payOf(15,.4):payOf(40,1.2);PICK.push({k:"cash",v:Math.round(m*rr(.6,1.4)),x:e.p[0],z:e.p[2],y:e.p[1],t:0,life:40});
    if(!t.civ&&Math.random()<.55)PICK.push({k:"ammo",x:e.p[0]+rr(-.6,.6),z:e.p[2]+rr(-.6,.6),y:e.p[1],t:0,life:40});
    if(!t.civ&&Math.random()<(e.k==="swat"?.45:.18))PICK.push({k:"arm",x:e.p[0]+rr(-.6,.6),z:e.p[2]+rr(-.6,.6),y:e.p[1],t:0,life:40})}
  if(e.onDie)e.onDie(e)}
function hurtP(d,from){if(P.dead||P.inv>0||st!=="play")return;if(P.veh){hurtCar(P.veh,d*1.2,"x");P.hurtT=0;if(from)dmgDir(from);return}
  d*=(R.diff||1)*(1-.06*(famS().gym||0));if(P.arm>0){const a=Math.min(P.arm,d);P.arm-=a;d-=a;R.armFlash=.25;if(P.arm<=0){P.arm=0;R.toast={text:L("Armour broken!","Giubbotto distrutto!"),t:1.5}}}P.hp-=d;P.hurtT=0;R.hurtFlash=Math.min(1,R.hurtFlash+d/40);if(from)dmgDir(from);if(Math.random()<.35)SND.hurt();if(P.hp<=0)playerDown()}
// ---------- crime and the police ----------
// level 1: something a passer-by would call in · 2: shooting, a body · 3: a dead officer
function crime(lv,at,loud){if(!R||R.noCops)return;const pp=P.veh?P.veh.p:P.p;
  for(const e of ENTS)if(!e.dead&&ET[e.k].civ&&hyp(e.p[0]-at[0],e.p[2]-at[2])<(loud?40:18)){e.flee=rr(6,10);e.from=[at[0],at[2]]}for(const d of DOGS)if(hyp(d.p[0]-at[0],d.p[2]-at[2])<(loud?40:18)){if(d.pal)d.barkT=0;else{d.flee=rr(4,7);d.from=[at[0],at[2]]}}
  // seen by the police, or loud enough to be heard
  let seen=lv>=3||R.want>0;if(!seen)for(const e of ENTS)if(!e.dead&&ET[e.k].cop&&hyp(e.p[0]-pp[0],e.p[2]-pp[2])<55&&los([e.p[0],e.p[1]+1.6,e.p[2]],[pp[0],pp[1]+1.2,pp[2]])){seen=true;break}
  if(!seen)for(const c of CARS)if(c.cop&&c.driver&&!c.dead&&hyp(c.p[0]-pp[0],c.p[2]-pp[2])<50){seen=true;break}
  if(!seen){if(ENTS.some(e=>!e.dead&&ET[e.k].civ&&!e.car&&hyp(e.p[0]-at[0],e.p[2]-at[2])<25)){R.witness=Math.max(R.witness||0,lv);R.witT=R.witT||rr(3,6)}return}
  const was=Math.ceil(R.want);if(lv===3){R.copKills=(R.copKills||0)+1;R.want=Math.min(5,Math.max(R.want,2)+(R.copKills%2===0?1:0))}else R.want=Math.max(R.want,lv);
  if(was>0&&lv>=2){R.heat=(R.heat||0)+(lv===3?1.5:.25);if(R.heat>=4){R.heat=0;R.want=Math.min(5,Math.ceil(R.want)+1)}}
  R.lost=0;R.lastSeen=[pp[0],pp[2]];if(Math.ceil(R.want)>was){SND.siren1();R.starFlash=1.5}}
// ---------- the player ----------
function newPlayer(x,z,yaw){const z_=famS();[x,z]=freePt(x,z,.4);P={p:[x,floorAt(x,z,.3),z],v:[0,0,0],yaw:yaw||0,pitch:-.08,by:yaw||0,hp:100,arm:cl(+z_.arm||0,0,100),hurtT:9,w:z_.guns.slice(),wi:0,am:{},fireCd:0,reloadT:0,ads:0,crouch:0,onG:1,meleeT:0,kick:0,bob:0,veh:null,dead:0,inv:0,pump:0,spr:0,swap:0,anim:0,walk:0,boost:0};
  for(const w of GUNS){const tot=w==="fist"?0:(z_.am[w]||(z_.guns.includes(w)?WP[w].mag+WP[w].res:0)),d=WP[w];P.am[w]={mag:Math.min(d.mag,tot),res:Math.max(0,tot-d.mag)}}return P}
function saveAmmo(){if(!P)return;const z=famS();z.arm=Math.round(P.dead?0:P.arm||0);z.guns=P.w.slice();for(const w of GUNS)if(w!=="fist")z.am[w]=Math.min(WP[w].res*3,(P.am[w].mag||0)+(P.am[w].res||0))}
const curW=()=>P.w[P.wi]||"fist";
function reload(){const w=curW(),a=P.am[w],d=WP[w];if(d.melee||P.reloadT>0||a.mag>=d.mag||a.res<=0)return;P.reloadT=d.rl;P.ads=Math.min(P.ads,.3);SND.reload()}
function finishReload(){const w=curW(),a=P.am[w],d=WP[w],n=Math.min(d.mag-a.mag,a.res);a.mag+=n;a.res-=n}
function swapTo(i){i=((i%P.w.length)+P.w.length)%P.w.length;if(i===P.wi)return;P.wi=i;P.reloadT=0;P.swap=.35;SND.click()}
let camP=[0,0,0],shk=0,CAMF=[0,0,-1];function shake(v){shk=Math.max(shk,v)}
const FP=()=>famS().cam===1&&!P.veh&&!P.rag;
function eyeH(){return P.crouch?1.15:1.62}
function aimDir(){return fwdOf(P.yaw,P.pitch)}
function spread(){const d=WP[curW()],mv=hyp(P.v[0],P.v[2]);let s=lerp(d.hs,d.as,P.ads);s*=1+mv*.06*(1-P.ads*.6);if(!P.onG)s*=2;if(P.crouch)s*=.7;if(P.veh)s*=1.6;return s+P.kick*.08}
// where the crosshair points: from the camera, through walls, people and cars (not you)
function aimPoint(max=300){const c=camP,f=CAMF,r=rayBoxes(c,f,max);let t=r.t;for(const e of ENTS){if(e.dead)continue;const h=hitTest(e,c,f,t);if(h&&h[0]>.5)t=h[0]}
  for(const cr of CARS){if(cr===P.veh)continue;const h=hitCar(cr,c,f,t);if(h!=null&&h>.5)t=h}if(f[1]<-1e-3){const tg=(0-c[1])/f[1];if(tg>0&&tg<t)t=tg}return[c[0]+f[0]*t,c[1]+f[1]*t,c[2]+f[2]*t]}
function muzzle(){if(P.veh){const v=P.veh,r=[Math.cos(v.yaw),0,Math.sin(v.yaw)],s=v.gunSide||-1;return[v.p[0]+r[0]*s*1.1,v.p[1]+1.25,v.p[2]+r[2]*s*1.1]}
  if(FP()){const f=aimDir(),r=[Math.cos(P.yaw),0,Math.sin(P.yaw)],e=[P.p[0],P.p[1]+eyeH(),P.p[2]],a=1-P.ads;return[e[0]+f[0]*.9+r[0]*.22*a,e[1]+f[1]*.9-.14*a-.05,e[2]+f[2]*.9+r[2]*.22*a]}
  const f=[Math.sin(P.by),0,-Math.cos(P.by)],r=[Math.cos(P.by),0,Math.sin(P.by)];return[P.p[0]+f[0]*.75+r[0]*.12,P.p[1]+1.38-(P.crouch?.45:0),P.p[2]+f[2]*.75+r[2]*.12]}
// fire the current gun. In third person the bullet leaves the gun and flies to wherever the crosshair is.
function fire(){const w=curW(),d=WP[w],a=P.am[w];if(P.swap>0||P.reloadT>0||P.fireCd>0||(P.spr>.5&&!P.veh)||P.meleeT>0)return;
  if(d.melee){if(!P.veh)melee();return}if(P.veh&&!d.car){R.toast={text:L("Only the pistol and the SMG fit out of a car window","Dal finestrino si usano solo pistola e mitra"),t:1.6};P.fireCd=.6;return}
  if(d.spin&&(P.spin||0)<.8)return;if(P.kickT>0)return;
  if(a.mag<=0){if(a.res>0)reload();else{SND.empty();P.fireCd=.25}return}
  a.mag--;P.fireCd=60/d.rpm;SND.shot(w);P.kick=Math.min(1,P.kick+d.rc*3);const rk=d.rc*(1-P.ads*.45)*rr(.7,1.1)*(FP()?1:.6);P.pitch=cl(P.pitch+rk,-1.45,1.45);P.yaw+=d.rc*rr(-.3,.3)*(FP()?1:.5);
  const mz=muzzle();let o,f;if(FP()){o=[P.p[0],P.p[1]+eyeH(),P.p[2]];f=aimDir()}else{const ap=aimPoint();o=mz;f=norm3([ap[0]-mz[0],ap[1]-mz[1],ap[2]-mz[2]])}
  if(!P.veh)P.by=Math.atan2(f[0],-f[2]);P.aimT=1.2;
  const r=norm3([-f[2],0,f[0]]),u=norm3([r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]);
  LTX.push({p:mz,r:7,c:[2.6,1.6,.6],t:.05});crime(1,P.veh?P.veh.p:P.p,1);
  if(d.flame){flame(mz,f,d);return}
  if(d.rocket){PROJ.push({p:mz,v:[f[0]*75,f[1]*75,f[2]*75],team:"pl",kind:"rocket",dmg:d.d,r:7.5,life:5,g:0});for(let i=0;i<8;i++)part(mz,[rr(-1,1)-f[0]*4,rr(0,1.5),rr(-1,1)-f[2]*4],rr(.6,1.2),[.75,.74,.72],rr(.3,.6),-.4,0,"smoke");return}
  if(d.gren){PROJ.push({p:mz,v:[f[0]*34,f[1]*34+3,f[2]*34],team:"pl",kind:"meat",dmg:d.d,r:4.5,life:4,g:11,gn:1});return}
  if(d.boom){PROJ.push({p:mz,v:[f[0]*45,f[1]*45+2,f[2]*45],team:"pl",kind:"meat",dmg:d.d,r:6,life:4,g:6});return}
  const sp=spread();for(let k=0;k<d.p;k++){const a1=rr(0,TAU),m=sp*Math.sqrt(Math.random()),dir=norm3([f[0]+r[0]*Math.cos(a1)*m+u[0]*Math.sin(a1)*m,f[1]+r[1]*Math.cos(a1)*m+u[1]*Math.sin(a1)*m,f[2]+r[2]*Math.cos(a1)*m+u[2]*Math.sin(a1)*m]);
    const hit=shoot(o,dir,d.d,"pl",260);if(k<3)PROJ.push({p:[...mz],v:[dir[0]*260,dir[1]*260,dir[2]*260],team:"fx",kind:"tr",life:Math.min(.25,hit/260),c:[1,.85,.5]})}}
// a bullet along a ray: walls stop it; the first body or car in the way takes the damage
function shoot(o,d,dmg,team,max){const wall=rayBoxes(o,d,max);let best=wall.t,he=null,head=0,hc=null,hd=null;
  if(team==="pl")for(const e of ENTS){if(!e.rag||!e.dead)continue;const q=e.rag.x[0],t=(q[0]-o[0])*d[0]+(q[1]-o[1])*d[1]+(q[2]-o[2])*d[2];if(t<0||t>best)continue;const m=hyp(o[0]+d[0]*t-q[0],o[1]+d[1]*t-q[1],o[2]+d[2]*t-q[2]);if(m<.5){pushRag(e.rag,[d[0]*Math.min(4,dmg*.05),.5,d[2]*Math.min(4,dmg*.05)],[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t],.6);sauce([q[0],q[1],q[2]],2,d)}}
  for(const e of ENTS){if(e.dead||e.team===team||(e.k==="don"||e.k==="vinny"))continue;if(e.car&&!ET[e.k].air)continue;const h=hitTest(e,o,d,best);if(h&&h[0]<best){best=h[0];he=e;head=h[1];hc=null}}
  for(const c of CARS){if(team==="pl"&&c===P.veh)continue;if(team!=="pl"&&c.driver&&c.driver.team===team)continue;const h=hitCar(c,o,d,best);if(h!=null&&h<best){best=h;hc=c;he=null}}
  if(team==="pl")for(const dg of DOGS){if(dg.dead)continue;const h=sph(o,d,[dg.p[0],dg.p[1]+.3,dg.p[2]],.42);if(h!=null&&h<best){best=h;hd=dg;he=null;hc=null}}
  if(team!=="pl"&&P&&!P.dead){const tp=P.veh?P.veh.p:P.p,c=[tp[0],tp[1]+(P.veh?.9:P.crouch?.8:1.1),tp[2]],h=sph(o,d,c,P.veh?2:.5);if(h!=null&&h<best){hurtP(dmg,o);return h}}
  const hp=[o[0]+d[0]*best,o[1]+d[1]*best,o[2]+d[2]*best];
  if(hd){hurtDog(hd,dmg,d);hitMark(0);SND.hit()}
  else if(he){hurtE(he,dmg*(head?2.2:1),team,d,head);if(team==="pl"){hitMark(0,head);if(head)SND.head();else SND.hit()}}
  else if(hc){hurtCar(hc,dmg*.7,team);for(let i=0;i<4;i++)part(hp,[rr(-2,2),rr(1,3),rr(-2,2)],.3,[1,.8,.4],.04,9,2,"spark");if(team==="pl")hitMark(0)}
  else if(best<max){if(wall.b&&wall.b.prop&&team==="pl")shotProp(wall.b.prop,o);for(let i=0;i<4;i++)part(hp,[rr(-2,2)+wall.n[0]*3,rr(1,3),rr(-2,2)+wall.n[2]*3],.35,wall.b?shade(wall.b.c,.8):[.75,.7,.6],.04,9,0,"debris");part(hp,[wall.n[0]*.6,.4,wall.n[2]*.6],.5,[.6,.58,.55],.12,-.3,0,"smoke")}
  return best}
function hitTest(e,o,d,max){const t=ET[e.k],s=e.sc;
  if(t.air||t.veh){const c=[e.p[0],e.p[1]+(t.air?0:1.5),e.p[2]],r=t.air?3.4:3.2;const h=sph(o,d,c,r);return h!=null&&h<max?[h,0]:null}
  const yb=e.p[1],hc=[e.p[0],yb+1.62*s,e.p[2]],hh=sph(o,d,hc,.24*s);
  const b={x0:e.p[0]-.36*s,x1:e.p[0]+.36*s,y0:yb,y1:yb+1.45*s,z0:e.p[2]-.36*s,z1:e.p[2]+.36*s};if(e.dead){b.y1=yb+.4;b.x0-=.5;b.x1+=.5;b.z0-=.5;b.z1+=.5}const bb=slab(o,d,b);
  let best=null;if(hh!=null&&hh<max&&!e.dead)best=[hh,1];if(bb&&bb[0]<max&&(!best||bb[0]<best[0]))best=[bb[0],0];return best}
function sph(o,d,c,r){const oc=[o[0]-c[0],o[1]-c[1],o[2]-c[2]],b=oc[0]*d[0]+oc[1]*d[1]+oc[2]*d[2],q=oc[0]**2+oc[1]**2+oc[2]**2-r*r,h=b*b-q;if(h<0)return null;const t=-b-Math.sqrt(h);return t>=0?t:null}
function melee(){if(P.meleeT>0)return;P.meleeT=.45;P.fireCd=.45;SND.melee();const f=FP()?aimDir():[Math.sin(P.yaw),0,-Math.cos(P.yaw)];P.by=Math.atan2(f[0],-f[2]);P.aimT=.8;
  for(const e of ENTS){if(e.dead||ET[e.k].veh||ET[e.k].air||e.k==="don"||e.k==="vinny")continue;const dx=e.p[0]-P.p[0],dz=e.p[2]-P.p[2],d=hyp(dx,dz);if(d<1.9&&d>.01&&Math.abs(e.p[1]-P.p[1])<1.2){const dot=(dx*f[0]+dz*f[2])/d;if(dot>.4){hurtE(e,(ET[e.k].boss?40:WP.fist.d)*(1+.25*(famS().gym||0)),"pl",[dx/d,0,dz/d],0);if(!e.dead&&!ET[e.k].boss&&Math.random()<(P.boost>0?.6:.3))ragHit(e,[dx/d*4,0,dz/d*4],5,0);else{e.p[0]+=dx/d*.5;e.p[2]+=dz/d*.5}hitMark(0);SND.hit();crime(1,e.p);break}}}
  for(const dg of DOGS){if(dg.dead)continue;const dx=dg.p[0]-P.p[0],dz=dg.p[2]-P.p[2],d=hyp(dx,dz);if(d<1.9&&d>.01&&Math.abs(dg.p[1]-P.p[1])<1.2&&(dx*f[0]+dz*f[2])/d>.4){hurtDog(dg,WP.fist.d*(1+.25*(famS().gym||0)),[dx/d,0,dz/d]);hitMark(0);SND.hit();break}}}
function throwGren(){}
// ---------- projectiles ----------
function stepProj(dt){for(let i=PROJ.length-1;i>=0;i--){const q=PROJ[i];q.life-=dt;if(q.g)q.v[1]-=q.g*dt;const o=[...q.p],sp=hyp(...q.v),d=[q.v[0]/sp,q.v[1]/sp,q.v[2]/sp],step=sp*dt;
  if(q.kind==="tr"){q.p[0]+=q.v[0]*dt;q.p[1]+=q.v[1]*dt;q.p[2]+=q.v[2]*dt;if(q.life<=0)PROJ.splice(i,1);continue}
  let hitT=step,hitE=null,hitC=null;const wall=rayBoxes(o,d,step);if(wall.t<hitT)hitT=wall.t;
  const gy=floorAt(q.p[0],q.p[2],q.p[1]);if(q.p[1]+q.v[1]*dt<gy){const tg=(q.p[1]-gy)/Math.max(.001,-q.v[1]*dt)*step;if(tg<hitT)hitT=Math.max(0,tg)}
  if(q.kind==="eb"){for(const e of ENTS){if(e.dead||e.team===q.team||e.k==="don"||e.k==="vinny"||e.car)continue;const h=hitTest(e,o,d,hitT);if(h&&h[0]<hitT){hitT=h[0];hitE=e}}
    for(const c of CARS){if(c===P.veh||(c.driver&&c.driver.team===q.team))continue;const h=hitCar(c,o,d,hitT);if(h!=null&&h<hitT){hitT=h;hitC=c;hitE=null}}
    if(q.team!=="pl"&&!P.dead){const tp=P.veh?P.veh.p:P.p,c=[tp[0],tp[1]+(P.veh?.9:P.crouch?.8:1.1),tp[2]],h=sph(o,d,c,P.veh?2.1:.5);
      if(h!=null&&h<hitT){hurtP(q.dmg,q.from||o);PROJ.splice(i,1);continue}
      if(!q.wz&&!P.veh){const cx=c[0]-o[0],cy=c[1]-o[1],cz=c[2]-o[2],tt=cx*d[0]+cy*d[1]+cz*d[2];if(tt>0&&tt<step){const m=hyp(cx-d[0]*tt,cy-d[1]*tt,cz-d[2]*tt);if(m<2.5){q.wz=1;tone(rr(1800,2600),.08,"sine",.05,0,900)}}}}}
  if(hitE){hurtE(hitE,q.dmg,q.team,d,0);PROJ.splice(i,1);continue}if(hitC){hurtCar(hitC,q.dmg*.6,q.team);PROJ.splice(i,1);continue}
  q.p[0]+=d[0]*hitT;q.p[1]+=d[1]*hitT;q.p[2]+=d[2]*hitT;const ended=hitT<step-1e-4||q.life<=0;
  if(q.kind==="meat"||q.kind==="shell"||q.kind==="rocket"){if(!ended){for(const e of ENTS){if(e.dead||e.team===q.team)continue;if(hyp(e.p[0]-q.p[0],e.p[1]+1-q.p[1],e.p[2]-q.p[2])<1.3){q.life=0;break}}
      for(const c of CARS){if(c===P.veh&&q.team==="pl")continue;if(hyp(c.p[0]-q.p[0],c.p[2]-q.p[2])<2.2&&Math.abs(c.p[1]+1-q.p[1])<1.5){q.life=0;break}}
      if(q.team!=="pl"){const tp=P.veh?P.veh.p:P.p;if(hyp(tp[0]-q.p[0],tp[1]+1-q.p[1],tp[2]-q.p[2])<(P.veh?2.5:1))q.life=0}}
    part(q.p,[rr(-.5,.5),rr(0,1),rr(-.5,.5)],.6,[.6,.6,.6],.25,-1,0,"smoke");if(ended||q.life<=0){boom(q.p,q.r,q.dmg,q.team,q.team);PROJ.splice(i,1)}continue}
  if(ended){if(hitT<step-1e-4)for(let j=0;j<3;j++)part(q.p,[rr(-2,2),rr(1,3),rr(-2,2)],.3,[.8,.75,.6],.05);PROJ.splice(i,1)}}}
// ---------- cars ----------
// length, width, height, top speed m/s, acceleration, health, grip
const CM={
 small:{n:["Piccola","Piccola"],L:3.6,Wd:1.7,H:1.5,top:34,acc:8,hp:80,grip:7.5},
 sedan:{n:["Berlina","Berlina"],L:4.6,Wd:1.9,H:1.45,top:42,acc:9,hp:110,grip:7},
 sport:{n:["Saetta","Saetta"],L:4.4,Wd:2,H:1.2,top:58,acc:15,hp:95,grip:8.5},
 van:{n:["Furgone","Furgone"],L:5.2,Wd:2.1,H:2.3,top:31,acc:6.5,hp:170,grip:6},
 police:{n:["Polizia","Polizia"],L:4.7,Wd:1.95,H:1.5,top:50,acc:12,hp:160,grip:8},
 limo:{n:["Ammiraglia","Ammiraglia"],L:5.6,Wd:2,H:1.45,top:44,acc:9,hp:150,grip:7},
 vespa:{n:["Vespetta","Vespetta"],L:1.9,Wd:.72,H:1.3,top:31,acc:12,hp:45,grip:9.5},
 fulmine:{n:["Fulmine","Fulmine"],L:4.5,Wd:2.05,H:1.12,top:76,acc:24,hp:110,grip:10,sup:1},
 tempesta:{n:["Tempesta GT","Tempesta GT"],L:4.8,Wd:2,H:1.18,top:70,acc:20,hp:120,grip:9.5,sup:2},
 diavolo:{n:["Diavolo","Diavolo"],L:4.6,Wd:2.1,H:1.05,top:84,acc:27,hp:100,grip:11,sup:3},
 tank:{n:["Carro armato","Carro armato"],L:6.4,Wd:3.6,H:2.9,top:16,acc:5,hp:1500,grip:14,heavy:1},
 plane:{n:["Falco (aereo)","Falco (aereo)"],L:7.4,Wd:2.2,H:2.4,top:78,acc:20,hp:260,grip:9,fly:1},
 heli:{n:["Calabrone (elicottero d'attacco)","Calabrone (elicottero d'attacco)"],L:11,Wd:3,H:3.4,top:58,acc:16,hp:700,grip:9,fly:1,heli:1},
 jet:{n:["Saetta (caccia a reazione)","Saetta (caccia a reazione)"],L:13,Wd:9,H:3.2,top:150,acc:44,hp:450,grip:10,fly:1,jet:1}};
const CARC=["#c9252b","#2a5a9a","#e8e4dc","#2a2a2e","#3a7a4a","#d8b040","#8a8a90","#6a2a3a","#4a8ab8","#e87a2a","#f4f4f0","#1a3a2a"];
const DV=[[1,0],[0,1],[-1,0],[0,-1]],rgt=d=>[-DV[d][1],DV[d][0]],okN=(a,s)=>a>=0&&a<AV.length&&s>=0&&s<ST.length;
const yawOf=(dx,dz)=>Math.atan2(dx,-dz);
function newCar(m,x,z,yaw,o){const M=CM[m],c={id:nid++,m,p:[x,0,z],yaw,v:[0,0],spd:0,steer:0,hp:M.hp,max:M.hp,col:hexc(o&&o.col||(m==="police"?"#f4f4f0":m==="limo"?"#1a1a1e":pick(CARC))),driver:null,cop:m==="police",siren:0,dead:0,burn:0,blown:0,brake:0,ai:null,blk:0,wheel:0,...o};if(typeof c.col==="string")c.col=hexc(c.col);
  c.p[1]=floorAt(x,z,1,.8);CARS.push(c);return c}
const fwdC=c=>[Math.sin(c.yaw),-Math.cos(c.yaw)],rgtC=c=>[Math.cos(c.yaw),Math.sin(c.yaw)];
// the two circles a car is made of, for bumping into things
function circ(c){const M=CM[c.m],f=fwdC(c),k=M.L/2-M.Wd/2;return[[c.p[0]+f[0]*k,c.p[2]+f[1]*k],[c.p[0]-f[0]*k,c.p[2]-f[1]*k],M.Wd/2+.05]}
function hitCar(c,o,d,max){if(c.blown&&c.dead)return null;const[a,b,r]=circ(c),y=c.p[1]+.8,M=CM[c.m];let best=null;for(const q of[a,b,[(a[0]+b[0])/2,(a[1]+b[1])/2]]){const h=sph(o,d,[q[0],y,q[1]],r+.12);if(h!=null&&h<max&&(best==null||h<best))best=h}
  if(best!=null&&o[1]+d[1]*best>c.p[1]+M.H+.3)return null;if(best!=null){HITC=c;HITP=[o[0]+d[0]*best,o[1]+d[1]*best,o[2]+d[2]*best]}return best}
function hurtCar(c,d,src){if(c.dead||d<=0)return;const M_=CM[c.m];if(M_.heavy)d*=.3;else if(M_.heli)d*=.5;else if(!M_.fly)d*=.4;addDent(c,d);c.hp-=d;if(src)c.lastHitBy=src;if(src==="pl"&&c.driver&&c.driver!==P){const e=c.driver;if(ET[e.k].cop)crime(2,c.p,1);else if(!ET[e.k].civ){e.hostile=1}else if(c.ai)c.ai.panic=8}
  if(c.hp<=0){c.hp=0;c.dead=1;c.burn=rr(6,9);if(c.ai)c.ai=null}}
function blowCar(c){c.blown=1;c.burn=0;c.col=[.12,.11,.1];c.flip=0;c.air=1;c.vy=0;boom([c.p[0],c.p[1]+1,c.p[2]],7,130,"x",c.lastHitBy==="pl"?"pl":"x");c.v[0]+=rr(-2,2);c.v[1]+=rr(-2,2);
  if(c.driver&&c.driver!==P){c.driver.car=null;c.driver.p=[c.p[0],c.p[1],c.p[2]];killE(c.driver,"x",null,0,1)}c.driver=null;if(P.veh===c){P.veh=null;P.p=[c.p[0]+2,c.p[1],c.p[2]];P.hp=0;playerDown()}}
// ---------- driving: the same physics for you and everyone else ----------
// thr: -1..1 (negative brakes, then reverses), steer: -1..1, hb: handbrake
function drive(c,thr,steer,hb,dt){if(c.air||c.flip)return airDrive(c,dt);const M=CM[c.m],f=fwdC(c),r=rgtC(c);let fv=c.v[0]*f[0]+c.v[1]*f[1],lv=c.v[0]*r[0]+c.v[1]*r[1];const top=M.top*(c.boost?1.15:1);
  c.brake=0;if(c.dead){thr=0;hb=1}
  let yr=0,sp=0,f2=f;
  if(c===P.veh&&c.m!=="vespa"&&!M.heavy&&!M.fly&&!c.dead&&driftCheck(c,thr,steer,hb,fv,lv,top)){const o=driftStep(c,thr,steer,hb,dt,top);fv=o[0];lv=c.slip;yr=o[1];sp=Math.abs(fv);f2=fwdC(c)}
  else{
  if(thr>0){if(fv<-.5){fv+=22*thr*dt;c.brake=1}else fv+=M.acc*thr*dt*Math.max(0,1-fv/top)*(1.3-.3*fv/top)}
  else if(thr<0){if(fv>.5){fv+=22*thr*dt;c.brake=1}else fv=Math.max(-10,fv+6*thr*dt)}
  else fv*=Math.max(0,1-.5*dt);
  if(hb){fv*=Math.max(0,1-1.4*dt);c.brake=1}fv-=fv*.04*dt;
  c.steer=lerp(c.steer,steer,Math.min(1,dt*(Math.abs(steer)>Math.abs(c.steer)?5:9)));
  sp=Math.abs(fv);yr=M.heavy?c.steer*.85*(fv<-.3?-1:1):c.steer*cl(fv/6,-1,1)*2.1*(1-.5*cl(sp/top,0,1))*(hb?1.35:1);c.yaw+=yr*dt;
  lv*=Math.exp(-(hb?1.1:M.grip)*dt);f2=fwdC(c);const r2=rgtC(c);c.v=[f2[0]*fv+r2[0]*lv,f2[1]*fv+r2[1]*lv];c.spd=fv;c.slip=lv}
  c.p[0]+=c.v[0]*dt;c.p[2]+=c.v[1]*dt;c.wheel+=fv*dt/.35;
  // knock over street furniture, bump into the city
  carProps(c);const[a,b,rad]=circ(c);let hitN=null,push=[0,0];
  for(const q of[a,b]){const s=[q[0],c.p[1],q[1]];collide(s,rad,1.5);const dx=s[0]-q[0],dz=s[2]-q[1];if(dx||dz){push[0]+=dx;push[1]+=dz;const l=hyp(dx,dz);if(l>1e-4)hitN=[dx/l,dz/l]}}
  if(hitN){c.p[0]+=push[0];c.p[2]+=push[1];const vn=c.v[0]*hitN[0]+c.v[1]*hitN[1];if(vn<0){c.v[0]-=hitN[0]*vn*1.25;c.v[1]-=hitN[1]*vn*1.25;const imp=-vn;if(imp>6){hurtCar(c,(imp-5)*3.2,"x");if(c===P.veh){shake(Math.min(1,imp/22));SND.crash(imp)}}if(c.m==="vespa"&&imp>7.5&&c.driver)throwRider(c,imp);if(c.drift&&imp>5)driftEnd(c,false);
    const f3=fwdC(c);c.spd=c.v[0]*f3[0]+c.v[1]*f3[1]}}
  // ride up onto pavements and ramps, take off from the end of a ramp
  groundCar(c,dt,fv,yr,thr,top);
  if(Math.abs(lv)>4.5&&sp>6&&Math.random()<.6){const bk=[c.p[0]-f2[0]*CM[c.m].L*.4,c.p[1]+.2,c.p[2]-f2[1]*CM[c.m].L*.4];part(bk,[rr(-.5,.5),rr(.3,1),rr(-.5,.5)],rr(.6,1.2),[.75,.74,.72],rr(.3,.6),-.4,0,"smoke");if(c===P.veh)SND.skid()}}
// cars push each other apart and trade a bit of speed
function carBumps(dt){for(let i=0;i<CARS.length;i++){const A=CARS[i];for(let j=i+1;j<CARS.length;j++){const Bc=CARS[j];if(Math.abs(A.p[0]-Bc.p[0])>7||Math.abs(A.p[2]-Bc.p[2])>7||Math.abs(A.p[1]-Bc.p[1])>2.5)continue;
  const ca=circ(A),cb=circ(Bc);for(const p of[ca[0],ca[1]])for(const q of[cb[0],cb[1]]){const dx=p[0]-q[0],dz=p[1]-q[1],d=hyp(dx,dz),mn=ca[2]+cb[2];if(d<mn&&d>1e-4){const nx=dx/d,nz=dz/d,o=(mn-d)/2;
    const ha=CM[A.m].heavy,hb_=CM[Bc.m].heavy,wa=ha&&!hb_?.03:hb_&&!ha?1.6:A.parked&&!Bc.parked?.25:1,wb=hb_&&!ha?.03:ha&&!hb_?1.6:Bc.parked&&!A.parked?.25:1;if(ha!==hb_){const T_=ha?A:Bc,O=ha?Bc:A;if(Math.abs(T_.spd)>1.2&&!O.blown){hurtCar(O,O.hp>40?14:4,T_===P.veh?"pl":"x");if(O.m==="vespa"&&O.driver)throwRider(O,6)}}A.p[0]+=nx*o*wa;A.p[2]+=nz*o*wa;Bc.p[0]-=nx*o*wb;Bc.p[2]-=nz*o*wb;
    const rv=(A.v[0]-Bc.v[0])*nx+(A.v[1]-Bc.v[1])*nz;if(rv<0){const k=-rv*.6;A.v[0]+=nx*k*wa;A.v[1]+=nz*k*wa;Bc.v[0]-=nx*k*wb;Bc.v[1]-=nz*k*wb;A.parked=Bc.parked=0;
      if(-rv>5&&!(A.race&&Bc.race)){HITC=A;HITP=[(p[0]+q[0])/2,0,(p[1]+q[1])/2];hurtCar(A,(-rv-4)*2.2,Bc===P.veh?"pl":"x");HITC=Bc;HITP=[(p[0]+q[0])/2,0,(p[1]+q[1])/2];hurtCar(Bc,(-rv-4)*2.2,A===P.veh?"pl":"x");for(const V of[A,Bc])if(V.m==="vespa"&&V.driver&&-rv>6)throwRider(V,-rv);if(A===P.veh||Bc===P.veh){SND.crash(-rv);shake(Math.min(.8,-rv/25));const o2=A===P.veh?Bc:A;if(o2.cop&&o2.driver)crime(1,o2.p);else if(o2.ai&&o2.driver){o2.ai.honk=1.5}}}}}}}}}
// a moving car hits people
function carHits(c){const sp=Math.abs(c.spd);if(sp<2.5&&!c.air)return;const[a,b,rad]=circ(c),f=fwdC(c),rg=rgtC(c),M=CM[c.m];
  for(const e of ENTS){if(e.car||ET[e.k].air||ET[e.k].veh||e.k==="don"||e.k==="vinny")continue;if(Math.abs(e.p[0]-c.p[0])>9||Math.abs(e.p[2]-c.p[2])>9)continue;
    // bodies on the ground get shoved along
    if(e.rag){if(e.rag.car!==c&&segD(e.rag.x[0][0],e.rag.x[0][2],a,b)<rad+.5&&e.rag.x[0][1]<c.p[1]+M.H)pushRag(e.rag,[c.v[0]*.25,sp*.12,c.v[1]*.25],e.rag.x[0],1.4);continue}
    if(e.dead)continue;const dx=e.p[0]-c.p[0],dz=e.p[2]-c.p[2],al=dx*f[0]+dz*f[1],la=dx*rg[0]+dz*rg[1];
    // someone in the road sees you coming and dives out of the way
    if(c===P.veh&&sp>8&&!e.dived&&!e.down&&ET[e.k].civ&&al>M.L/2+1&&al<M.L/2+sp*.5&&Math.abs(la)<1.6&&(e.id%5<2)&&Math.random()<.05){e.dived=1;const s=la>=0?1:-1;e.fly=[rg[0]*s*5.5+c.v[0]*.1,3.2,rg[1]*s*5.5+c.v[1]*.1];e.yaw=Math.atan2(rg[0]*s,-rg[1]*s);continue}
    const dd=segD(e.p[0],e.p[2],a,b);if(dd<rad+.38&&Math.abs(e.p[1]-c.p[1])<1.6){const dir=norm3([c.v[0],0,c.v[1]]);
      ragHit(e,[c.v[0]*.55,0,c.v[1]*.55],sp,0,[c.v[0]*.45,1.2+sp*.08,c.v[1]*.45]);hurtE(e,sp*7,c===P.veh?"pl":"x",dir,0,0);if(!e.dead){e.flee=8;e.from=[c.p[0],c.p[2]]}if(c===P.veh){SND.thud();shake(Math.min(.5,.15+sp*.015))}}}
  if(c!==P.veh&&!P.veh&&!P.dead){const dd=segD(P.p[0],P.p[2],a,b);if(dd<rad+.4&&Math.abs(P.p[1]-c.p[1])<1.5){if(P.rag)pushRag(P.rag,[c.v[0]*.25,sp*.1,c.v[1]*.25],P.rag.x[0],1.4);
    else{hurtP(sp*3.2,c.p);if(sp>5)ragP([c.v[0]*.55,0,c.v[1]*.55],[c.v[0]*.45,1.2+sp*.08,c.v[1]*.45]);else{P.v=[c.v[0]*.9+f[0]*2,3,c.v[1]*.9+f[1]*2];P.onG=0}}}}}
function segD(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz,t=l?cl(((x-a[0])*dx+(z-a[1])*dz)/l,0,1):0;return hyp(x-(a[0]+dx*t),z-(a[1]+dz*t))}
// ---------- traffic: following the lanes from junction to junction ----------
const nodeP=(a,s)=>[AV[a],ST[s]];
function entryPt(a,s,d){const N=nodeP(a,s),r=rgt(d),k=RH+3;return[N[0]-DV[d][0]*k+r[0]*LO,N[1]-DV[d][1]*k+r[1]*LO]}
function exitPt(a,s,d){const N=nodeP(a,s),r=rgt(d),k=RH+3;return[N[0]+DV[d][0]*k+r[0]*LO,N[1]+DV[d][1]*k+r[1]*LO]}
function chooseDir(a,s,d,away){const o=[];for(let nd=0;nd<4;nd++){if(nd===(d+2)%4)continue;if(okN(a+DV[nd][0],s+DV[nd][1]))o.push(nd)}if(!o.length)return(d+2)%4;
  if(away){const pp=P.veh?P.veh.p:P.p;let best=o[0],bd=-1;for(const nd of o){const n=nodeP(a+DV[nd][0],s+DV[nd][1]),dd=hyp(n[0]-pp[0],n[1]-pp[2])+rr(0,25);if(dd>bd){bd=dd;best=nd}}return best}
  return Math.random()<.5&&o.includes(d)?d:pick(o)}
function planTurn(c){const ai=c.ai,a=ai.a,s=ai.s,d=ai.d,nd=chooseDir(a,s,d,ai.flee),N=nodeP(a,s),r1=rgt(d),r2=rgt(nd),E=entryPt(a,s,d),X=exitPt(a,s,nd);
  if(nd!==d){const co=[N[0]+r1[0]*LO+r2[0]*LO,N[1]+r1[1]*LO+r2[1]*LO];ai.wps.push([(E[0]+2*co[0]+X[0])/4,(E[1]+2*co[1]+X[1])/4,1])}
  ai.wps.push([X[0],X[1],nd!==d?1:0]);ai.a=a+DV[nd][0];ai.s=s+DV[nd][1];ai.d=nd;const E2=entryPt(ai.a,ai.s,nd);ai.wps.push([E2[0],E2[1],2])}
// put a car with a driver on a random lane somewhere between min and max metres from (x,z)
function spawnTraffic(x,z,min,max,m,driverK,o){for(let tries=0;tries<12;tries++){const vert=Math.random()<.5;let a,s,d,t;
    if(vert){a=Math.floor(Math.random()*AV.length);s=Math.floor(Math.random()*(ST.length-1));d=Math.random()<.5?1:3;}else{s=Math.floor(Math.random()*ST.length);a=Math.floor(Math.random()*(AV.length-1));d=Math.random()<.5?0:2}
    t=rr(.2,.8);const from=vert?[a,d===1?s:s+1]:[d===0?a:a+1,s],to=[from[0]+DV[d][0],from[1]+DV[d][1]];if(!okN(...to))continue;
    const A=nodeP(...from),Bn=nodeP(...to),r=rgt(d),px=lerp(A[0],Bn[0],t)+r[0]*LO,pz=lerp(A[1],Bn[1],t)+r[1]*LO,dd=hyp(px-x,pz-z);if(dd<min||dd>max)continue;
    if(CARS.some(c=>hyp(c.p[0]-px,c.p[2]-pz)<9))continue;const pp=P.veh?P.veh.p:P.p;if(hyp(px-pp[0],pz-pp[2])<min*.8)continue;
    const c=newCar(m||pick(["small","sedan","sedan","small","van","sport","sedan","vespa"]),px,pz,yawOf(DV[d][0],DV[d][1]),o);const E=entryPt(to[0],to[1],d);c.ai={a:to[0],s:to[1],d,wps:[[E[0],E[1],2]],cruise:rr(9,13.5),mode:"traffic"};
    const dr=spawnE(driverK||"civ",px,pz,{exact:1});dr.car=c;c.driver=dr;c.spd=c.ai.cruise*.8;const f=fwdC(c);c.v=[f[0]*c.spd,f[1]*c.spd];return c}return null}
// is something in front of this car? (other cars, people, you)
function blocked(c){const f=fwdC(c),r=rgtC(c),M=CM[c.m],look=M.L/2+3+Math.max(0,c.spd)*.9;
  const chk=(x,z,w)=>{const dx=x-c.p[0],dz=z-c.p[2],al=dx*f[0]+dz*f[1],la=Math.abs(dx*r[0]+dz*r[1]);return al>M.L*.3&&al<look&&la<M.Wd/2+w};
  for(const o of CARS)if(o!==c&&!(o.blown&&o.dead&&false)){if(Math.abs(o.p[0]-c.p[0])>look+4||Math.abs(o.p[2]-c.p[2])>look+4)continue;const[a,b,rr_]=circ(o);if(chk(a[0],a[1],rr_)||chk(b[0],b[1],rr_)||chk(o.p[0],o.p[2],rr_))return o===P.veh?2:1}
  for(const e of ENTS)if(!e.dead&&!e.car&&!ET[e.k].air&&Math.abs(e.p[0]-c.p[0])<look+2&&Math.abs(e.p[2]-c.p[2])<look+2&&chk(e.p[0],e.p[2],.5))return 1;
  if(!P.veh&&!P.dead&&chk(P.p[0],P.p[2],.5))return 2;return 0}
function stepTraffic(c,dt){const ai=c.ai;if(!ai.wps.length)planTurn(c);const w=ai.wps[0],dx=w[0]-c.p[0],dz=w[1]-c.p[2],dist=hyp(dx,dz);
  if(dist<(w[2]===1?3.2:4.5)){ai.wps.shift();if(!ai.wps.length)planTurn(c);return stepTraffic(c,0)}
  if(!dt)return;const want=yawOf(dx,dz),err=angD(c.yaw,want);let steer=cl(err*2.4,-1,1),tgt=ai.panic>0?ai.cruise*1.6:ai.cruise;
  const turning=ai.wps.some(q=>q[2]===1);if(turning&&dist<16)tgt=Math.min(tgt,6.5);if(Math.abs(err)>.5)tgt=Math.min(tgt,5);
  if(ai.flee){tgt=22;if(turning&&dist<14)tgt=10}
  ai.ghost=Math.max(0,(ai.ghost||0)-dt);const bl=ai.ghost>0||ai.flee?0:blocked(c);if(bl){tgt=0;ai.blk=(ai.blk||0)+dt;if(bl===2&&ai.blk>1.5&&!ai.honked){ai.honked=1;SND.horn(hyp(c.p[0]-camP[0],c.p[2]-camP[2]))}if(ai.blk>6){ai.ghost=2;ai.blk=0}}else{ai.blk=0;ai.honked=0}
  ai.panic=Math.max(0,(ai.panic||0)-dt);const thr=cl((tgt-c.spd)*.45,-1,1);drive(c,thr,steer,0,dt)}
// police (and gangsters) chasing you: through the streets until they can see you, then straight at you
function stepChase(c,dt){const ai=c.ai,pp=P.veh?P.veh.p:P.p,dx=pp[0]-c.p[0],dz=pp[2]-c.p[2],dist=hyp(dx,dz);ai.t=(ai.t||0)-dt;
  if(ai.t<=0){ai.t=.5;ai.see=dist<55&&los([c.p[0],c.p[1]+1.2,c.p[2]],[pp[0],pp[1]+1,pp[2]]);
    if(!ai.see){let ba=0,bs=0,bd=1e9;for(let a=0;a<AV.length;a++)for(let s=0;s<ST.length;s++){const n=nodeP(a,s),d=hyp(n[0]-c.p[0],n[1]-c.p[2]);if(d<bd){bd=d;ba=a;bs=s}}
      let ta=0,ts=0,td=1e9;for(let a=0;a<AV.length;a++)for(let s=0;s<ST.length;s++){const n=nodeP(a,s),d=hyp(n[0]-pp[0],n[1]-pp[2]);if(d<td){td=d;ta=a;ts=s}}
      if(bd>9)ai.goal=nodeP(ba,bs);else if(ba!==ta||bs!==ts){const ddx=ta-ba,dds=ts-bs;ai.goal=Math.abs(ddx)>=Math.abs(dds)&&ddx?nodeP(ba+Math.sign(ddx),bs):nodeP(ba,bs+Math.sign(dds))}else ai.goal=[pp[0],pp[2]]}}
  let tx,tz;if(ai.see||!ai.goal){const lead=P.veh?.45:0;tx=pp[0]+(P.veh?P.veh.v[0]*lead:0);tz=pp[2]+(P.veh?P.veh.v[1]*lead:0)}else{tx=ai.goal[0];tz=ai.goal[1]}
  const err=angD(c.yaw,yawOf(tx-c.p[0],tz-c.p[2]));let steer=cl(err*2.2,-1,1),thr=1;if(Math.abs(err)>1.2&&c.spd>8)thr=-.4;
  if(!P.veh&&dist<16){thr=c.spd>1?-1:0;if(c.spd<2&&ai.crew&&!ai.out){ai.out=1;bail(c)}}
  if(ai.rev>0){ai.rev-=dt;thr=-1;steer=-ai.rs}else if(c.spd<1.2&&thr>0){ai.stuck=(ai.stuck||0)+dt;if(ai.stuck>1.1){ai.stuck=0;ai.rev=1.1;ai.rs=Math.sign(err)||1}}else ai.stuck=0;
  drive(c,thr,steer,Math.abs(err)>1.3&&c.spd>12?1:0,dt);
  // the man in the passenger seat shoots
  if(ai.gun&&ai.see&&dist<38){ai.cd=(ai.cd||rr(1,2))-dt;if(ai.cd<=0){ai.cd=ai.burst>0?.12:rr(1.2,2.2);ai.burst=ai.burst>0?ai.burst-1:4;const o=[c.p[0],c.p[1]+1.3,c.p[2]],tg=[pp[0],pp[1]+1,pp[2]],err2=.06+(P.veh?hyp(P.veh.v[0],P.veh.v[1])*.004:0);
    const d=norm3([tg[0]-o[0]+rr(-1,1)*err2*dist,tg[1]-o[1]+rr(-.6,.6)*err2*dist,tg[2]-o[2]+rr(-1,1)*err2*dist]);PROJ.push({p:o,v:d.map(v=>v*80),team:c.driver?c.driver.team:"cop",kind:"eb",dmg:6,life:1,from:o,c:[1,.45,.3]});SND.enemy(dist)}}}
// the crew get out and fight on foot
function bail(c){const r=rgtC(c),n=c.ai.crew;for(let i=0;i<n;i++){const s=i%2?1:-1,e=spawnE(c.ai.crewK||"cop",c.p[0]+r[0]*s*1.8,c.p[2]+r[1]*s*1.8,{hostile:1});e.tgt=P;e.react=.6;if(c.ai.mis)R.mis.push(e)}
  if(c.driver){const d=c.driver;d.car=null;d.p=[c.p[0]-r[0]*1.8,c.p[1],c.p[2]-r[1]*1.8];d.hostile=1;c.driver=null;if(c.ai.mis)R.mis.push(d)}c.ai=null;c.parked=1}
function stepCars(dt){for(let i=CARS.length-1;i>=0;i--){const c=CARS[i];
  if(c.dead&&!c.blown){c.burn-=dt;if(Math.random()<.6)part([c.p[0],c.p[1]+1.2,c.p[2]],[rr(-.4,.4),2,rr(-.4,.4)],1.4,[.1,.1,.1],.9,-1,0,"smoke");if(Math.random()<.5)part([c.p[0]+rr(-.5,.5),c.p[1]+1,c.p[2]+rr(-.5,.5)],[rr(-.5,.5),rr(2,4),rr(-.5,.5)],rr(.4,.8),[1,.55,.15],.3,-.5,2.5,"fire");if(c.burn<=0)blowCar(c)}
  else if(!c.dead&&c.hp<c.max*.35&&Math.random()<.3){const f=fwdC(c);part([c.p[0]+f[0]*CM[c.m].L*.38,c.p[1]+1.1,c.p[2]+f[1]*CM[c.m].L*.38],[rr(-.3,.3),1.6,rr(-.3,.3)],1.5,c.hp<c.max*.15?[.12,.12,.12]:[.6,.6,.6],.5,-.8,0,"smoke")}
  if(c.ai&&c.ai.mode==="race")continue;if(c===P.veh){carHits(c);continue}if(CM[c.m].fly&&c.fly)continue;
  if(c.ai&&c.driver&&!c.dead&&c.ai.mode!=="park"){if(c.ai.mode==="chase")stepChase(c,dt);else stepTraffic(c,dt);carHits(c)}
  else if(c.air||c.flip||Math.abs(c.spd)>.05||hyp(c.v[0],c.v[1])>.05){drive(c,0,0,1,dt);if(Math.abs(c.spd)<.1&&hyp(c.v[0],c.v[1])<.1){c.v=[0,0];c.spd=0}carHits(c)}
  if(c.cop&&c.siren)c.sirT=(c.sirT||0)+dt}carBumps(dt)}
// ---------- getting in and out ----------
function nearCar(){let best=null,bd=1e9;for(const c of CARS){if(c.dead||c.show)continue;const[q0,q1,r]=circ(c),d=Math.min(hyp(c.p[0]-P.p[0],c.p[2]-P.p[2])-2.2,segD(P.p[0],P.p[2],q0,q1)-r);if(d<1.4&&d<bd&&Math.abs(c.p[1]-P.p[1])<1.5){bd=d;best=c}}return best}
function enterCar(c){if(c.driver&&c.driver!==P){const d=c.driver,r=rgtC(c);d.car=null;d.p=[c.p[0]-r[0]*1.9,c.p[1],c.p[2]-r[1]*1.9];const fp=freePt(d.p[0],d.p[2],.4,4);d.p[0]=fp[0];d.p[2]=fp[1];d.p[1]=floorAt(fp[0],fp[1],c.p[1]+.5);
    if(ET[d.k].cop){d.hostile=1;crime(2,c.p,1)}else if(ET[d.k].civ){d.flee=9;d.from=[P.p[0],P.p[2]];crime(1,c.p)}else d.hostile=1;c.driver=null;R.toast={text:L("Car jacked!","Auto rubata!"),t:1.4}}
  else if(c.parked&&!c.mine&&Math.random()<.25&&!c.cop){SND.alarm();crime(1,c.p)}
  if(c.cop){crime(1,c.p);c.siren=0}
  c.ai=null;c.driver=P;c.parked=0;P.veh=c;P.ads=0;P.reloadT=0;engine("car");R.radio&&radioOn(R.radio);const M=CM[c.m];R.toast={text:N(M.n),t:1.6};if(M.jet&&!c.fly&&onDeck(c.p[0],c.p[2])&&Math.abs(c.p[1]-CARRIER.deck)<1){c.p=[CATX,CARRIER.deck,CATZ];c.yaw=-Math.PI/2;c.spd=0;c.thr=0;c.v=[0,0];c.cat=1;R.camYaw=c.yaw;R.toast={text:L("On the catapult! Hold W, then look up to lift off","Sulla catapulta! Tieni W, poi guarda in alto per decollare"),t:3.5}}R.camYaw=c.yaw;R.freeLook=0;
  if(!WP[curW()].car){const i=P.w.findIndex(w=>WP[w].car);if(i>=0)P.wi=i}}
function exitCar(){const c=P.veh;if(!c)return;if(c.drift)driftEnd(c,true);const r=rgtC(c),M=CM[c.m];let spot=null;for(const s of[-1,1]){const x=c.p[0]-r[0]*s*(M.Wd/2+.8),z=c.p[2]-r[1]*s*(M.Wd/2+.8);let ok=true;for(const b of near(x,z,1))if(x+.4>b.x0&&x-.4<b.x1&&z+.4>b.z0&&z-.4<b.z1&&b.y1>c.p[1]+.45&&b.y0<c.p[1]+1.9){ok=false;break}if(ok){spot=[x,z];break}}
  if(!spot)spot=freePt(c.p[0],c.p[2],.4,6);P.veh=null;c.driver=null;c.mine=1;P.p=[spot[0],floorAt(spot[0],spot[1],c.p[1]+1),spot[1]];P.v=[c.v[0]*.3,0,c.v[1]*.3];P.yaw=c.yaw;P.by=c.yaw;engine(null);radioOff();R.lastCar=c;
  if(Math.abs(c.spd)>8){hurtP(Math.abs(c.spd)*1.2,null);P.v=[c.v[0]*.5,2,c.v[1]*.5]}}
function stepDrive(dt){const c=P.veh;if(!c)return;if(vehStep(c,dt))return;const thr=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),steer=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);
  c.boost=P.boost>0;drive(c,thr,steer,K[" "]?1:0,dt);engineSet(cl(Math.abs(c.spd)/CM[c.m].top,0,1)*.9+(thr?0.1:0));
  P.p=[c.p[0],c.p[1],c.p[2]];
  // the camera follows behind the car unless you've just moved the mouse
  R.freeLook=Math.max(0,(R.freeLook||0)-dt);if(R.freeLook<=0){const vy=Math.atan2(c.v[0],-c.v[1]),tgt=c.spd<-2?c.yaw+Math.PI:c.drift?c.yaw+angD(c.yaw,vy)*.65:c.yaw;P.yaw+=angD(P.yaw,tgt)*Math.min(1,dt*3);P.pitch=lerp(P.pitch,-.16,dt*2)}
  P.fireCd-=dt;P.swap=Math.max(0,P.swap-dt);if(P.reloadT>0){P.reloadT-=dt;if(P.reloadT<=0){P.reloadT=0;finishReload()}}
  if(MB[0]&&(WP[curW()].auto||!P.trig)){const ap=aimPoint(),r=rgtC(c);c.gunSide=((ap[0]-c.p[0])*r[0]+(ap[2]-c.p[2])*r[1])>0?1:-1;fire();P.trig=1}if(!MB[0])P.trig=0;
  P.hurtT+=dt;if(c.dead&&!c.blown&&c.burn<2.5&&!R.warnBurn){R.warnBurn=1;R.toast={text:L("Get out, it's going to blow! (F)","Scendi, sta per esplodere! (F)"),t:2}}}
// ---------- drawing cars ----------
function drawCar(c){drawCar0(c);if(c.dents&&!c.blown)drawDents(c)}
function drawCar0(c){if(c.m==="vespa")return drawVespa(c);if(c.m==="tank")return drawTankC(c);if(c.m==="plane")return drawPlaneC(c);if(c.m==="heli")return drawHeliC(c);if(c.m==="jet")return drawJet(c);if(c.m==="roadster")return drawRoadster(c);if(CM[c.m].sup)return drawSuper(c);const M=CM[c.m],F=FR0(c.p[0],c.p[1],c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),col=c.blown?[.13,.12,.11]:c.col,L2=M.L/2,W2=M.Wd/2,dk=[.08,.08,.09],ch=[.6,.6,.62];
  const lowH=c.m==="sport"?.24:.3,by=.36+lowH;MT=17;bx(F,0,by,0,W2,lowH,L2,col);
  // cabin: glass all round, roof on top
  const cl_=c.m==="van"?M.L*.32:c.m==="sport"?M.L*.28:c.m==="small"?M.L*.3:M.L*.25,cz=c.m==="van"?-L2+cl_+.05:c.m==="sport"?.25:.1,chH=c.m==="van"?M.H-by-lowH-.05:M.H-by-lowH;
  if(c.m==="van"){MT=17;bx(F,0,by+lowH+chH*.5+.02,L2*.35,W2-.02,chH*.5+.02,L2*.62,col)}
  MT=7;bx(F,0,by+lowH+chH*.45,cz,W2-.1,chH*.45,cl_,c.blown?[.05,.05,.05]:[.18,.22,.27]);if(c.door>.01)carDoor(c,F,by,lowH,chH,cz,cl_,W2,col);MT=17;bx(F,0,by+lowH+chH*.92,cz,W2-.14,.05,cl_-.06,col);
  for(const s of[-1,1])bx(F,s*(W2-.12),by+lowH+chH*.45,cz-cl_+.06,.05,chH*.45,.06,col);
  // bumpers, lights, grille, mirrors
  MT=4;bx(F,0,.42,-L2-.04,W2-.05,.12,.08,c.m==="sport"?dk:ch);bx(F,0,.42,L2+.04,W2-.05,.12,.08,c.m==="sport"?dk:ch);bx(F,0,by,-L2-.01,W2*.45,.08,.02,dk);
  const hl=W.night||c.siren?1.8:.25;MT=7;for(const s of[-1,1]){bx(F,s*(W2-.3),by+.06,-L2-.01,.2,.07,.03,[1,.96,.85],c.blown?0:hl);bx(F,s*(W2-.25),by+.06,L2+.01,.2,.06,.03,[.9,.08,.05],c.blown?0:c.brake?2.2:W.night?.9:.3)}
  MT=17;for(const s of[-1,1])bx(F,s*(W2+.06),by+lowH+.08,cz-cl_+.2,.06,.06,.1,col);
  if(c.m==="sport"){MT=4;bx(F,0,by+lowH+.35,L2-.2,W2-.1,.03,.2,dk);for(const s of[-1,1])bx(F,s*(W2-.3),by+lowH+.18,L2-.2,.04,.15,.04,dk)}
  if(c.cop){MT=0;for(const s of[-1,1])bx(F,s*(W2+.005),by+.02,0,.01,.1,L2*.85,[.12,.25,.6]);const fl=c.siren&&!c.dead?Math.floor((c.sirT||0)*6)%2:2;MT=7;
    bx(F,-.3,by+lowH+chH+.08,cz,.28,.07,.12,[1,.1,.1],fl===0?3:.3);bx(F,.3,by+lowH+chH+.08,cz,.28,.07,.12,[.15,.3,1],fl===1?3:.3);
    if(c.siren&&!c.dead&&hyp(c.p[0]-camP[0],c.p[2]-camP[2])<120){const p=mv3(F,fl?.3:-.3,by+lowH+chH+.1,cz);glow(...p,1.3,fl?[.2,.4,1]:[1,.15,.1],2.2)}}
  if(c.m==="limo"){MT=4;for(const s of[-1,1])bx(F,s*(W2+.01),by+.02,0,.01,.03,L2*.9,[.8,.7,.35])}
  // wheels: the front ones steer
  MT=0;const wy=.34;for(const fz of[-1,1])for(const s of[-1,1]){const W_=sub(F,s*(W2-.12),wy,fz*(L2-(c.m==="small"?.6:.85)),rot(fz<0?c.steer*.45:0,0,0));cyl(sub(W_,0,0,0,rot(0,0,Math.PI/2)),0,0,0,.34,.12,dk,0,10);MT=4;cyl(sub(W_,s*.12,0,0,rot(0,0,Math.PI/2)),0,0,0,.2,.012,[.7,.7,.72],0,8);MT=0}
  // a driver's head through the window
  // the driver sits inside the cabin: head and shoulders sized to fit under the roof
  {const lc=c===P.veh?myLook():c.driver&&c.driver.lc;if(lc&&!c.blown){const hs=Math.min(.12,chH*.26),hy=by+lowH+chH*.92-.06-hs*1.15,sx=-Math.min(.38,W2-.35);MT=12;bx(F,sx,hy-hs-.1,cz-.05,.2,.1,.12,lc[0]);MT=11;bx(F,sx,hy,cz-.08,hs,hs*1.1,hs,lc[2]);MT=0}}
  if(c===P.veh&&!FP()){const lc=myLook();MT=11;bx(F,-.38,by+lowH+.55,cz-.1,.13,.15,.13,lc[2]);MT=12;hat(sub(F,-.38,by+lowH+.55,cz-.1),"x",lc,.75)}
  if(c.dead&&!c.blown){glow(c.p[0],c.p[1]+1.3,c.p[2],1.6,[1,.5,.15],1.2)}
  if(W.night&&!c.blown&&!c.dead&&(c.driver||c===P.veh)){for(const s of[-1,1])glow(...mv3(F,s*(W2-.3),by+.06,-L2-.12),.34,[1,.95,.8],.8)}MT=0}
// ---------- people: walking the pavements, running from trouble, fighting ----------
const posOf=t=>t===P?(P.veh?P.veh.p:P.p):t.p;
const chestOf=t=>{const p=posOf(t);if(t===P)return[p[0],p[1]+(P.veh?1:P.crouch?.9:1.25),p[2]];const k=ET[t.k];return[p[0],p[1]+(k.air?0:k.veh?1.4:1.2*t.sc),p[2]]};
const norm=v=>{const l=hyp(...v)||1;return v.map(x=>x/l)};
function mv2(e,to,spd,dt,strafe){let dx=to[0]-e.p[0],dz=to[1]-e.p[2],d=hyp(dx,dz);if(d<.05)return;dx/=d;dz/=d;
  if(e.detT>0){e.detT-=dt;const a=e.detA,c=Math.cos(a),s=Math.sin(a);[dx,dz]=[dx*c-dz*s,dx*s+dz*c]}
  for(const o of ENTS){if(o===e||o.dead||o.car||ET[o.k].air)continue;const ox=e.p[0]-o.p[0],oz=e.p[2]-o.p[2];if(Math.abs(ox)>1.3||Math.abs(oz)>1.3)continue;const od=hyp(ox,oz);if(od<1.1&&od>.01){dx+=ox/od*.5;dz+=oz/od*.5}}
  if(P&&!P.dead&&!P.veh){const ox=e.p[0]-P.p[0],oz=e.p[2]-P.p[2],od=hyp(ox,oz);if(od<1.1&&od>.01){dx+=ox/od*.8;dz+=oz/od*.8}}
  const l=hyp(dx,dz)||1,x0=e.p[0],z0=e.p[2];e.p[0]+=dx/l*spd*dt;e.p[2]+=dz/l*spd*dt;collide(e.p,.38*e.sc,1.8*e.sc);
  for(const c of CARS){if(Math.abs(c.p[0]-e.p[0])>4||Math.abs(c.p[2]-e.p[2])>4)continue;const[a,b,r]=circ(c);for(const q of[a,b]){const ox=e.p[0]-q[0],oz=e.p[2]-q[1],od=hyp(ox,oz);if(od<r+.4&&od>.01){e.p[0]=q[0]+ox/od*(r+.4);e.p[2]=q[1]+oz/od*(r+.4)}}}
  e.p[1]=floorAt(e.p[0],e.p[2],e.p[1]+.35);
  const moved=hyp(e.p[0]-x0,e.p[2]-z0);if(moved<spd*dt*.3){e.blk=(e.blk||0)+dt;if(e.blk>.35){e.blk=0;e.detT=rr(.8,1.6);e.detA=(Math.random()<.5?1:-1)*rr(1.1,1.8)}}else e.blk=0;
  if(!strafe)e.yaw+=angD(e.yaw,Math.atan2(dx,-dz))*Math.min(1,dt*7);e.walk=spd}
// the pavement loop around each block; at a corner people sometimes cross the road
function pathInit(e){let bi=0,bd=1e9;W.pw.forEach((b,i)=>{for(let k=0;k<4;k++){const d=hyp(b.c[k][0]-e.p[0],b.c[k][1]-e.p[2]);if(d<bd){bd=d;bi=i;e.ci=k}}});e.pb=bi;e.cw=Math.random()<.5?1:-1;e.path=1}
function walkOn(e,dt,spd){if(!e.path)pathInit(e);const b=W.pw[e.pb],tg=b.c[e.ci];mv2(e,tg,spd,dt);
  if(hyp(tg[0]-e.p[0],tg[1]-e.p[2])<.9){if(Math.random()<.3){const k=e.ci,sx=k===0||k===3?-1:1,sz=k<2?-1:1;const across=Math.random()<.5;
      const ni=across?b.i+sx:b.i,nj=across?b.j:b.j+sz,nb=W.pw.findIndex(q=>q.i===ni&&q.j===nj);if(nb>=0){e.pb=nb;e.ci=across?[1,0,3,2][k]:[3,2,1,0][k];return}}
    e.ci=(e.ci+e.cw+4)%4;if(Math.random()<.12)e.idle=rr(2,6)}}
function stepE(e,dt){const t=ET[e.k];e.anim+=dt;e.hitT=Math.max(0,e.hitT-dt);if(e.car)return;
  if(e.rag){stepRag(e.rag,dt);const pv=e.rag.x[0];e.p[0]=pv[0];e.p[2]=pv[2];e.p[1]=floorAt(pv[0],pv[2],pv[1]+.4);
    if(e.dead){e.deadT+=dt;if(e.pool&&e.deadT>.8&&e.rag.rest>.2){e.pool=0;decal(pv[0],pv[2],.9*e.sc,pick(saucePal()),e.p[1]+.02,1)}}
    else if(e.rag.t>e.getUp&&(e.rag.sleep||e.rag.rest>.3))ragGetUp(e);return}
  if(e.fly){e.fly[1]-=16*dt;e.p[0]+=e.fly[0]*dt;e.p[1]+=e.fly[1]*dt;e.p[2]+=e.fly[2]*dt;collide(e.p,.35,1.6);const fy=floorAt(e.p[0],e.p[2],e.p[1]+.3);if(e.p[1]<=fy&&e.fly[1]<0){e.p[1]=fy;e.fly=null;if(!e.dead){e.down=1.2}}return}
  if(e.dead){e.deadT+=dt;if(t.air){e.fallV[1]-=12*dt;e.p[0]+=e.fallV[0]*dt;e.p[1]+=e.fallV[1]*dt;e.p[2]+=e.fallV[2]*dt;e.roll=(e.roll||0)+dt*3;e.yaw+=dt*4;if(Math.random()<.5)part(e.p,[0,1,0],1.5,[.2,.2,.2],1.2,-.5,0,"smoke");if(e.p[1]<floorAt(e.p[0],e.p[2],e.p[1]+2)+1&&!e.crashed){e.crashed=1;boom([e.p[0],e.p[1]+1,e.p[2]],9,80,"x","x")}}
    else if(t.veh){if(Math.random()<.2)part([e.p[0],e.p[1]+2.5,e.p[2]],[rr(-.4,.4),2,rr(-.4,.4)],2,[.15,.15,.15],1,-1,0,"smoke")}
    else if(e.pool&&e.deadT>.5){e.pool=0;decal(e.p[0],e.p[2],.9*e.sc,pick(saucePal()),e.p[1]+.02,1)}return}
  if(e.down>0){e.down-=dt;return}
  if(t.air)return stepHeli(e,dt);if(e.k==="tank")return stepTank(e,dt);
  if(e.goto){mv2(e,e.goto,e.gspd||t.spd||4,dt);if(hyp(e.goto[0]-e.p[0],e.goto[1]-e.p[2])<.8){e.goto=null;if(e.onArrive)e.onArrive()}return}
  if(t.dance)return;if(t.still||e.k==="vinny"){if(e.follow&&!P.veh){const d=hyp(P.p[0]-e.p[0],P.p[2]-e.p[2]);if(d>3)mv2(e,[P.p[0],P.p[2]],d>7?5.5:3,dt);else e.yaw+=angD(e.yaw,Math.atan2(P.p[0]-e.p[0],-(P.p[2]-e.p[2])))*dt*3}else if(hyp(P.p[0]-e.p[0],P.p[2]-e.p[2])<8)e.yaw+=angD(e.yaw,Math.atan2(P.p[0]-e.p[0],-(P.p[2]-e.p[2])))*dt*2;return}
  // people who don't fight: walk, stop for a chat, run when there's trouble
  if(t.civ){if(e.flee>0){e.flee-=dt;const fx=e.p[0]-e.from[0],fz=e.p[2]-e.from[1],fl=hyp(fx,fz)||1;mv2(e,[e.p[0]+fx/fl*6,e.p[2]+fz/fl*6],e.k==="snitch"?t.spd:5.4,dt);if(e.flee<=0)e.path=0;return}
    if(e.idle>0){e.idle-=dt;return}walkOn(e,dt,t.spd*(e.spdM||1));if(e.arch==="jog")e.idle=0;return}
  // police and gangsters
  const angry=e.hostile&&(e.team!=="cop"||R.want>0);
  if(!angry){if(e.team==="cop"&&e.hostile&&R.want<=0){e.hostile=0;e.tgt=null}if(e.guard){if(e.home&&hyp(e.home[0]-e.p[0],e.home[1]-e.p[2])>1.5)mv2(e,e.home,2,dt);return}walkOn(e,dt,1.6);return}
  e.thinkT-=dt;if(e.thinkT<=0){e.thinkT=rr(.25,.4);e.tgt=P.dead?null:P;const was=e.see;e.see=e.tgt?los([e.p[0],e.p[1]+1.5*e.sc,e.p[2]],chestOf(P)):0;if(e.see&&!was)e.react=rr(.4,.8);if(e.see&&e.team==="cop"){R.lost=0;R.lastSeen=[posOf(P)[0],posOf(P)[2]]}}
  const tg=e.tgt;if(!tg)return;const tp=posOf(tg),dx=tp[0]-e.p[0],dz=tp[2]-e.p[2],dist=hyp(dx,dz),face=Math.atan2(dx,-dz);
  if(e.hold){}else if(!e.see||dist>(t.range||40)*.8)mv2(e,[tp[0],tp[2]],t.spd*(e.see?1:1.1),dt);
  else{e.strT-=dt;if(e.strT<=0){e.strT=rr(1,2.4);e.str=-e.str;if(Math.random()<.3)e.str=0}const pref=(t.range||40)*.4,fw=dist>pref+4?.6:dist<pref-4?-.5:0,
    sx=Math.cos(face)*e.str+Math.sin(face)*fw,sz=Math.sin(face)*e.str-Math.cos(face)*fw;if(sx||sz)mv2(e,[e.p[0]+sx*3,e.p[2]+sz*3],t.spd*.6,dt,1)}
  e.yaw+=angD(e.yaw,face)*Math.min(1,dt*8);e.react-=dt;
  e.fireCd-=dt;if(e.see&&dist<t.range&&e.react<=0&&e.fireCd<=0){if(e.burst<=0)e.burst=Math.floor(rr(t.burst[0],t.burst[1]+1));eShot(e,tg,dist,t);e.burst--;e.fireCd=e.burst>0?t.rate:rr(.9,1.9)}}
function eShot(e,tg,dist,t){const o=[e.p[0]+Math.sin(e.yaw)*.6*e.sc,e.p[1]+(t.air?-1.5:1.35*e.sc),e.p[2]-Math.cos(e.yaw)*.6*e.sc],c=chestOf(tg);
  let mvE=0;if(tg===P)mvE=P.veh?hyp(P.veh.v[0],P.veh.v[1])*.006:hyp(P.v[0],P.v[2])*.012;const err=(t.acc+mvE)*(1+(tg===P&&P.crouch?.3:0));
  for(let k=0;k<(t.pel||1);k++){const d=norm([c[0]-o[0]+rr(-1,1)*err*dist,c[1]-o[1]+rr(-.7,.7)*err*dist,c[2]-o[2]+rr(-1,1)*err*dist]);
    PROJ.push({p:[...o],v:d.map(v=>v*85),team:e.team,kind:"eb",dmg:t.dmg,life:t.range/85+.3,from:o,c:[1,.45,.3]})}
  LTX.push({p:o,r:5,c:[2,1.3,.5],t:.04});part(o,[0,0,0],.05,[1,.7,.3],.22,0,3,"fire");const d=hyp(o[0]-camP[0],o[2]-camP[2]);if(d<80)SND.enemy(d);e.lastShot=R.T}
// the police helicopter circles you and its gunner fires down
function stepHeli(e,dt){const pp=posOf(P);e.ang=(e.ang||0)+dt*.35;const tx=pp[0]+Math.cos(e.ang)*26,tz=pp[2]+Math.sin(e.ang)*26,ty=Math.max(pp[1],0)+30;
  e.p[0]+=(tx-e.p[0])*Math.min(1,dt*.8);e.p[2]+=(tz-e.p[2])*Math.min(1,dt*.8);e.p[1]+=(ty-e.p[1])*Math.min(1,dt*.6);e.yaw+=angD(e.yaw,Math.atan2(pp[0]-e.p[0],-(pp[2]-e.p[2])))*dt*2;
  e.see=los([e.p[0],e.p[1]-2,e.p[2]],chestOf(P));if(e.see){R.lost=0;R.lastSeen=[pp[0],pp[2]]}const t=ET.heli,dist=hyp(pp[0]-e.p[0],pp[1]-e.p[1],pp[2]-e.p[2]);
  e.fireCd-=dt;if(e.see&&e.fireCd<=0&&!P.dead){if(e.burst<=0)e.burst=Math.floor(rr(t.burst[0],t.burst[1]+1));eShot(e,P,dist,t);e.burst--;e.fireCd=e.burst>0?t.rate:rr(1.6,2.6)}
  if(hyp(camP[0]-e.p[0],camP[2]-e.p[2])<200&&Math.random()<.05)noise(.25,180,.6,.12/(1+dist*.02))}
function stepTank(e,dt){const pp=posOf(P),dx=pp[0]-e.p[0],dz=pp[2]-e.p[2],dist=hyp(dx,dz),face=Math.atan2(dx,-dz);e.thinkT-=dt;if(e.thinkT<=0){e.thinkT=.5;e.see=los([e.p[0],e.p[1]+2.6,e.p[2]],chestOf(P))}
  if(dist>30||!e.see){e.yaw+=cl(angD(e.yaw,face),-dt*.9,dt*.9);const s=ET.tank.spd*dt;e.p[0]+=Math.sin(e.yaw)*s;e.p[2]-=Math.cos(e.yaw)*s;collide(e.p,2.4,2.5);e.anim+=dt}
  for(const c of CARS)if(c!==P.veh&&hyp(c.p[0]-e.p[0],c.p[2]-e.p[2])<3.4&&!c.dead){hurtCar(c,999,"x")}
  e.tyaw+=cl(angD(e.tyaw,face),-dt*1.2,dt*1.2);e.fireCd-=dt;
  if(e.see&&e.fireCd<=0&&Math.abs(angD(e.tyaw,face))<.08&&dist<120){e.fireCd=rr(3.5,5);const o=[e.p[0]+Math.sin(e.tyaw)*4,e.p[1]+2.5,e.p[2]-Math.cos(e.tyaw)*4],c=chestOf(P),tt=dist/90;
    const d=norm([c[0]-o[0]+rr(-2,2),c[1]-o[1]+2*tt*tt+rr(-.5,.5),c[2]-o[2]+rr(-2,2)]);PROJ.push({p:o,v:d.map(v=>v*90),team:"cop",kind:"shell",dmg:110,r:5,life:4,g:4});
    for(let i=0;i<8;i++)part(o,[rr(-2,2),rr(0,2),rr(-2,2)],.8,[.5,.5,.5],.6,-1,0,"smoke");SND.boom(dist*.6)}}
// ---------- keeping the city alive around you ----------
let popT=0;
function sidewalkPt(min,max){const pp=posOf(P);for(let k=0;k<20;k++){const b=pick(W.pw),i=Math.floor(Math.random()*4),a=b.c[i],c=b.c[(i+1)%4],t=Math.random(),x=lerp(a[0],c[0],t),z=lerp(a[1],c[1],t),d=hyp(x-pp[0],z-pp[2]);if(d>=min&&d<=max)return[x,z]}return null}
function population(dt){popT-=dt;if(popT>0)return;popT=.5;const pp=posOf(P),night=W.night;
  // people on foot
  let civ=0;for(let i=ENTS.length-1;i>=0;i--){const e=ENTS[i];if(e.mis||e.car)continue;const d=hyp(e.p[0]-pp[0],e.p[2]-pp[2]);
    if((ET[e.k].civ||(!e.hostile&&e.team!=="en"))&&d>150&&!e.keep){ENTS.splice(i,1);continue}if(e.dead&&d>90){ENTS.splice(i,1);continue}if(ET[e.k].civ&&!e.dead)civ++}
  const want=(night?24:42)*(R.mode==="free"?1:.8);for(let k=0;k<3&&civ<want;k++){const s=sidewalkPt(40,110);if(s){spawnE("civ",s[0],s[1]);civ++}}
  stepNpcs();
  // a couple of beat cops
  if(!R.noCops&&alive("cop").filter(e=>!e.car).length<2){const s=sidewalkPt(60,120);if(s){const e=spawnE("cop",s[0],s[1]);e.hostile=0}}
  // cars: parked ones appear near you, traffic drives the lanes
  R.parkOn=R.parkOn||new Set();W.park.forEach((q,i)=>{const d=hyp(q.x-pp[0],q.z-pp[2]);if(d<150&&!R.parkOn.has(i)){R.parkOn.add(i);if(q.show){newCar(q.show,q.x,q.z,q.yaw,{parked:1,pi:i,show:1,col:q.col,mine:1});return}if(q.veh){const v=newCar(q.veh,q.x,q.z,q.yaw,{parked:1,pi:i,col:q.col,mil:q.mil});if(q.py)v.p[1]=q.py;return}const c=newCar(q.cop?"police":q.lot?(q.sport?"sport":pick(["sedan","limo"])):pick(["small","sedan","small","sedan","van","sport","vespa"]),q.x,q.z,q.yaw,{parked:1,pi:i});if(q.cop){c.copPark=1}}});
  let traffic=0;for(let i=CARS.length-1;i>=0;i--){const c=CARS[i];if(c===P.veh||c.keep)continue;const d=hyp(c.p[0]-pp[0],c.p[2]-pp[2]);
    if(c.pi!=null&&d>190&&!c.mine){R.parkOn.delete(c.pi);if(c.driver&&c.driver!==P){const j=ENTS.indexOf(c.driver);if(j>=0)ENTS.splice(j,1)}CARS.splice(i,1);continue}
    if(c.pi==null&&d>210){if(c.driver&&c.driver!==P){const j=ENTS.indexOf(c.driver);if(j>=0)ENTS.splice(j,1)}CARS.splice(i,1);continue}
    if(c.ai&&c.ai.mode==="traffic"&&c.driver)traffic++}
  for(let k=0;k<2&&traffic<(night?12:18);k++){if(spawnTraffic(pp[0],pp[2],75,170)){traffic++}}
  if(!R.noCops&&!CARS.some(c=>c.cop&&c.ai&&c.ai.mode==="traffic")&&R.want<=0)spawnTraffic(pp[0],pp[2],90,170,"police","cop");
  // the police when you're wanted
  const stars=Math.ceil(R.want);if(stars>0&&!R.noCops){const onFoot=ENTS.filter(e=>!e.dead&&ET[e.k].cop&&!e.car&&!ET[e.k].air&&e.k!=="tank").length,cars=CARS.filter(c=>c.cop&&c.ai&&c.ai.mode==="chase").length;
    if(onFoot<[0,2,4,6,8,10][stars]&&Math.random()<.5){const s=sidewalkPt(40,85);if(s){const e=spawnE(stars>=3&&Math.random()<.5?"swat":"cop",s[0],s[1],{hostile:1});e.tgt=P}}
    if(cars<[0,1,2,3,4,4][stars]&&Math.random()<.4){const c=spawnTraffic(pp[0],pp[2],80,150,"police","cop");if(c){c.siren=1;c.ai={mode:"chase",crew:stars>=3?2:1,crewK:stars>=3?"swat":"cop",gun:stars>=2}}}
    if(stars>=4&&!ENTS.some(e=>e.k==="heli"&&!e.dead)&&(R.heliT||0)<R.T){const a=rr(0,TAU);spawnE("heli",cl(pp[0]+Math.cos(a)*200,-460,460),cl(pp[2]+Math.sin(a)*200,-460,460),{y:55,hostile:1})}
    if(stars>=5&&!ENTS.some(e=>e.k==="tank"&&!e.dead)&&(R.tankT||0)<R.T){const n=pick(AV.flatMap(x=>ST.map(z=>[x,z])).filter(([x,z])=>{const d=hyp(x-pp[0],z-pp[2]);return d>90&&d<170}));if(n){const e=spawnE("tank",n[0],n[1],{hostile:1});e.tyaw=e.yaw}}}
  if(stars===0){for(const c of CARS)if(c.cop&&c.ai&&c.ai.mode==="chase"){c.siren=0;c.ai={mode:"park"};c.parked=1}for(let i=ENTS.length-1;i>=0;i--){const e=ENTS[i];if((e.k==="heli"||e.k==="tank")&&!e.dead&&hyp(e.p[0]-pp[0],e.p[2]-pp[2])>60)ENTS.splice(i,1)}}}
// losing the police: stay out of their sight long enough
function stepWanted(dt){R.starFlash=Math.max(0,(R.starFlash||0)-dt);if(R.witT>0){R.witT-=dt;if(R.witT<=0&&R.witness){const lv=R.witness;R.witness=0;R.want=Math.max(R.want,lv>=2?2:1);R.lost=0;SND.siren1();R.starFlash=1.5;R.lastSeen=[posOf(P)[0],posOf(P)[2]]}}
  if(R.want<=0)return;R.lost=(R.lost||0)+dt;for(const c of CARS)if(c.cop&&c.ai&&c.ai.mode==="chase"&&c.ai.see){R.lost=0;break}
  const need=8+Math.ceil(R.want)*4;if(R.lost>need){R.want=0;R.heat=0;R.copKills=0;R.toast={text:L("You lost the police","Hai seminato la polizia"),t:2.2};SND.pick()}}
// ---------- you, on foot ----------
function stepP(dt){stepX(dt);if(P.rag)return stepRagP(dt);if(P.dead)return;if(P.ent)return stepEnter(dt);if(P.veh)return stepDrive(dt);
  const d=WP[curW()],fw=(K.w?1:0)-(K.s?1:0),sd=(K.d?1:0)-(K.a?1:0),cy=Math.cos(P.yaw),sy=Math.sin(P.yaw);
  let wx=sy*fw+cy*sd,wz=-cy*fw+sy*sd;const wl=hyp(wx,wz);if(wl>0){wx/=wl;wz/=wl}
  P.spr=lerp(P.spr,K.shift&&wl>0&&!MB[1]&&P.reloadT<=0?1:0,dt*8);if(P.spr>.5)P.crouch=0;
  P.ads=cl(P.ads+(MB[1]&&P.spr<.5&&P.swap<=0&&!d.melee?1:-1)*dt*(d.scope?5:7),0,1);
  const spd=(P.crouch?2.7:lerp(5,8.4,P.spr))*lerp(1,.62,P.ads)*(d.slow||1)*(P.boost>0?1.25:1);
  const acc=P.onG?14:3;P.v[0]=lerp(P.v[0],wx*spd,Math.min(1,acc*dt));P.v[2]=lerp(P.v[2],wz*spd,Math.min(1,acc*dt));
  if(K[" "]&&P.onG){P.v[1]=5.8;P.onG=0}P.v[1]-=16*dt;if(P.chute){P.v[1]=Math.max(P.v[1],-4.5);P.v[0]=lerp(P.v[0],wx*4,dt);P.v[2]=lerp(P.v[2],wz*4,dt)}P.p[0]+=P.v[0]*dt;P.p[2]+=P.v[2]*dt;P.p[1]+=P.v[1]*dt;
  for(const e of ENTS){if(e.dead||ET[e.k].air||e.car)continue;const r=(e.k==="tank"?2.6:.42*e.sc)+.36,dx=P.p[0]-e.p[0],dz=P.p[2]-e.p[2],dd=hyp(dx,dz);if(dd<r&&dd>.001&&Math.abs(P.p[1]-e.p[1])<1.6){P.p[0]=e.p[0]+dx/dd*r;P.p[2]=e.p[2]+dz/dd*r}}
  for(const c of CARS){if(Math.abs(c.p[0]-P.p[0])>4||Math.abs(c.p[2]-P.p[2])>4)continue;const[a,b,r]=circ(c);if(P.p[1]>c.p[1]+CM[c.m].H-.2)continue;for(const q of[a,b]){const ox=P.p[0]-q[0],oz=P.p[2]-q[1],od=hyp(ox,oz);if(od<r+.36&&od>.01){P.p[0]=q[0]+ox/od*(r+.36);P.p[2]=q[1]+oz/od*(r+.36)}}}
  collide(P.p,.36,P.crouch?1.2:1.8);
  let fy=floorAt(P.p[0],P.p[2],P.p[1]);for(const c of CARS){if(Math.abs(c.p[0]-P.p[0])>3||Math.abs(c.p[2]-P.p[2])>3)continue;const[a,b,r]=circ(c);if(segD(P.p[0],P.p[2],a,b)<r&&P.p[1]>=c.p[1]+CM[c.m].H-.5)fy=Math.max(fy,c.p[1]+CM[c.m].H)}
  if(P.p[1]<=fy){if(!P.onG&&P.v[1]<-12)hurtP((-P.v[1]-12)*4,null);P.p[1]=fy;P.v[1]=0;P.onG=1}else if(P.p[1]>fy+.05)P.onG=0;
  const mv=hyp(P.v[0],P.v[2]);P.walk=mv;if(P.onG&&mv>.5){const ob=P.bob;P.bob+=dt*mv*1.35;if(Math.floor(ob/Math.PI)!==Math.floor(P.bob/Math.PI))SND.step()}
  // the body turns to where you walk, or to where you aim
  P.aimT=Math.max(0,(P.aimT||0)-dt);if(P.ads>.2||P.aimT>0||FP())P.by+=angD(P.by,P.yaw)*Math.min(1,dt*14);else if(mv>.4)P.by+=angD(P.by,Math.atan2(P.v[0],-P.v[2]))*Math.min(1,dt*10);
  P.anim+=dt;P.fireCd-=dt;P.swap=Math.max(0,P.swap-dt);P.meleeT=Math.max(0,P.meleeT-dt);P.kick=Math.max(0,P.kick-dt*4);P.inv=Math.max(0,P.inv-dt);
  if(P.reloadT>0){P.reloadT-=dt;if(P.reloadT<=0){P.reloadT=0;finishReload()}}
  if(MB[0]&&(d.auto||!P.trig)){fire();P.trig=1}if(!MB[0])P.trig=0;
  P.hurtT+=dt;if(P.hurtT>4)P.hp=Math.min(100,P.hp+12*dt);R.hurtFlash=Math.max(0,R.hurtFlash-dt*.7);
  // things on the ground
  for(let i=PICK.length-1;i>=0;i--){const k=PICK[i];k.t+=dt;k.life-=dt;if(k.life<=0){PICK.splice(i,1);continue}if(hyp(k.x-P.p[0],k.z-P.p[2])>1.4||Math.abs(k.y-P.p[1])>1.5)continue;
    if(k.k==="cash"){payOut(k.v);R.cash=(R.cash||0)+k.v;feed("+"+fmt(k.v)+" Duecks",0,0,1);SND.coin();PICK.splice(i,1)}
    else if(k.k==="ammo"){let got=0;for(const w of P.w){if(w==="fist")continue;const a=P.am[w];if(a.res<WP[w].res*2){a.res=Math.min(WP[w].res*2,a.res+WP[w].mag);got=1}}if(got){feed(L("+ Ammo","+ Munizioni"));SND.pick();PICK.splice(i,1)}}
    else if(k.k==="bag"){const v=payOut(payOf(900,45),true);SND.win();R.big={t:3.5,a:L("Bag returned!","Borsa recuperata!"),b:L("The lady gives you a reward: +","La signora ti ricompensa: +")+fmt(v)+" Duecks"};R.marker=null;PICK.splice(i,1)}
    else if(k.k==="arm"){if(P.arm<100){P.arm=100;k.got=1;feed(L("+ Armour","+ Giubbotto"));SND.pick();PICK.splice(i,1)}}}}
// ---------- drawing people (toy-soldier boxes with real light on them) ----------
const BOOT=[.12,.1,.09],BELT=[.16,.12,.08];
// e: {p,yaw,anim,walk,dead,deadT,fallDir,hitT,down,fly}, c: [body,legs,skin,accent,hat]
function drawMan(e,c,o={}){const s=(e.sc||1),dead=e.dead,lying=dead||e.down>0;let fall=dead?Math.min(1,e.deadT/.55):e.down>0?1:0;
  const hit=e.hitT>0?1.6:1,col=v=>e.hitT>0?[Math.min(1,v[0]*hit),v[1]*.8,v[2]*.8]:v;
  const yaw=dead?e.fallDir:e.yaw,pitch=e.fly?-.8:-fall*Math.PI/2*.97*(e.supine?-1:1),sink=dead&&e.deadT>20?(e.deadT-20)*.3:0,cr=o.crouch&&!lying?.3:0;
  const F=FR0(e.p[0],e.p[1]+(lying?.22*fall*s:0)-sink,e.p[2],rot(yaw,pitch));
  const dn=lying?0:o.dance||0,dT=(R?R.T:0)*(dn===2?8.27:6.5)+(e.id||0)*1.7,sp=e.walk||0,run=sp>3.2,ph=e.anim*(run?11:7.5),walk=dn===1?Math.sin(dT)*.3:sp>.3&&!lying?Math.sin(ph)*(run?.85:.55):0,bobY=dn?Math.abs(Math.sin(dT))*(dn===1?.09:.04):sp>.3&&!lying?Math.abs(Math.cos(ph))*(run?.06:.035):0;
  // legs with knees: thigh from the hip, shin from the knee (a crouch is a real squat, feet under you)
  const kk=o.kick||0;MT=12;for(const sd of[-1,1]){const sw=walk*sd,kick=sd>0?kk:0,th=(cr?1.05+sw*.45:sw)+kick*1.6,kn=cr?-1.55+Math.max(0,-sw)*.25:-Math.max(0,-sw)*.85-(kick?Math.sin(kick*Math.PI)*.5:0);
    const T_=sub(F,.14*sd*s,(.86-cr)*s+bobY,0,rot(0,th));bx(T_,0,-.2*s,0,.11*s,.21*s,.12*s,col(c[1]));const Kn=sub(T_,0,-.41*s,0,rot(0,kn));bx(Kn,0,-.19*s,0,.1*s,.2*s,.11*s,col(c[1]));MT=0;bx(Kn,0,-.39*s,-.03*s,.12*s,.07*s,.16*s,BOOT);MT=12}
  const Tz=sub(F,0,(.86-cr)*s+bobY,0,rot(0,o.lean||(cr?-.22:run?-.12:0)));bx(Tz,0,.36*s,0,.27*s,.38*s,.17*s,col(c[0]));
  if(o.vest){const V=col([.17,.2,.15]);MT=12;bx(Tz,0,.42*s,0,.295*s,.27*s,.195*s,V);for(const sd of[-1,1])bx(Tz,sd*.17*s,.72*s,0,.07*s,.04*s,.19*s,V);MT=4;bx(Tz,0,.5*s,-.2*s,.17*s,.11*s,.012*s,[.25,.28,.22]);
    for(const sd of[-1,1])bx(Tz,sd*.14*s,.27*s,-.2*s,.07*s,.06*s,.02*s,[.22,.25,.2]);MT=12}
  MT=0;bx(Tz,0,.02*s,0,.28*s,.045*s,.18*s,BELT);bx(Tz,0,.02*s,-.185*s,.045*s,.035*s,.01*s,[.75,.65,.3]);MT=12;
  if(c[4]==="fedora"||c[4]==="cop"){bx(Tz,0,.55*s,-.172*s,.05*s,.16*s,.01*s,c[3]);bx(Tz,0,.7*s,-.171*s,.1*s,.05*s,.01*s,[.95,.95,.95])}
  const H=sub(Tz,0,.92*s,0,rot(0,o.look||0));MT=11;bx(H,0,0,0,.17*s,.19*s,.17*s,col(c[2]));MT=0;bx(H,-.07*s,.03*s,-.17*s,.025*s,.025*s,.01,[.08,.08,.08]);bx(H,.07*s,.03*s,-.17*s,.025*s,.025*s,.01,[.08,.08,.08]);bx(H,0,-.09*s,-.171*s,.05*s,.012*s,.01,[.5,.25,.2]);
  if(o.tache){bx(H,0,-.05*s,-.175*s,.08*s,.018*s,.01,[.25,.2,.18])}MT=12;hat(H,c[4],c,s);
  // arms: out front holding a gun, swinging when walking, a punch
  const armed=o.armed,punch=o.punch||0;if(armed&&!lying)holdGun(Tz,s,o.gw||"bp",o.aimP,col(c[0]),col(c[2]));else for(const sd of[-1,1]){let ax,az=0;if(lying)ax=0;else if(armed)ax=1.35+(sd<0?.12:0)+(o.aimP||0);else if(dn===2)ax=1.2+Math.sin(dT+sd)*.12;else if(dn)ax=(Math.floor(dT/Math.PI/4)%2?2.6:1.2)+Math.sin(dT+sd*1.6)*.5;else if(punch&&sd>0)ax=1.5*punch;else if(o.hands)ax=-.5;else if(o.arm!=null&&(sd>0||o.armL!=null))ax=sd>0?o.arm:o.armL;else ax=walk*-sd*.7;
    if(armed)az=sd*.25;else if(dn===1)az=sd*.35;const A=sub(Tz,.33*sd*s,.66*s,0,rot(0,ax,az));MT=12;bx(A,0,-.26*s,0,.08*s,.26*s,.09*s,col(c[0]));MT=11;bx(A,0,-.58*s,0,.07*s,.07*s,.07*s,col(c[2]))}
  MT=0}
function hat(H,k,c,s){const a=c[3];switch(k){
  case"toque":bx(H,0,.3*s,0,.17*s,.14*s,.17*s,[.96,.96,.96]);bx(H,0,.46*s,0,.21*s,.07*s,.21*s,[.96,.96,.96]);break;
  case"fedora":bx(H,0,.2*s,0,.24*s,.02*s,.24*s,[.2,.2,.23]);bx(H,0,.28*s,0,.16*s,.08*s,.16*s,[.2,.2,.23]);bx(H,0,.22*s,0,.165*s,.02*s,.165*s,a);break;
  case"cop":bx(H,0,.22*s,0,.19*s,.06*s,.19*s,[.95,.95,.95]);bx(H,0,.18*s,0,.185*s,.03*s,.185*s,[.12,.2,.45]);bx(H,0,.16*s,-.2*s,.15*s,.015*s,.07*s,[.05,.05,.05]);break;
  case"helm":MT=4;bx(H,0,.17*s,0,.21*s,.11*s,.21*s,[.18,.19,.2]);bx(H,0,.06*s,-.19*s,.15*s,.05*s,.02*s,[.1,.1,.12]);break;
  case"cap":bx(H,0,.2*s,0,.18*s,.05*s,.18*s,a);bx(H,0,.17*s,-.2*s,.15*s,.015*s,.08*s,a);break;
  case"hair":bx(H,0,.12*s,.04*s,.19*s,.12*s,.2*s,[.25,.15,.1]);bx(H,0,-.12*s,.16*s,.17*s,.2*s,.05*s,[.25,.15,.1]);break;
  case"bun":bx(H,0,.17*s,.03*s,.18*s,.06*s,.18*s,[.82,.82,.84]);bx(H,0,.26*s,.08*s,.08*s,.07*s,.08*s,[.82,.82,.84]);break;
  case"flat":bx(H,0,.2*s,-.02*s,.19*s,.05*s,.2*s,[.35,.3,.25]);bx(H,0,.17*s,-.2*s,.15*s,.015*s,.06*s,[.35,.3,.25]);break;
  case"straw":bx(H,0,.2*s,0,.32*s,.015*s,.32*s,[.9,.8,.5]);bx(H,0,.27*s,0,.17*s,.07*s,.17*s,[.9,.8,.5]);bx(H,0,.215*s,0,.175*s,.02*s,.175*s,a);break;
  case"band":bx(H,0,.12*s,.04*s,.19*s,.1*s,.2*s,[.25,.15,.1]);bx(H,0,.09*s,0,.185*s,.03*s,.185*s,a);break;
  case"beanie":bx(H,0,.2*s,0,.185*s,.09*s,.185*s,a);bx(H,0,.32*s,0,.05*s,.04*s,.05*s,a);break;
  case"beret":bx(sub(H,0,.21*s,0,rot(0,0,.2)),0,0,0,.21*s,.045*s,.2*s,[.15,.15,.18]);break;
  case"bald":bx(H,0,.0*s,.08*s,.18*s,.07*s,.12*s,[.85,.85,.85]);break;
  default:bx(H,0,.15*s,.02*s,.18*s,.05*s,.18*s,[.18,.12,.08])}}
function drawE(e){const t=ET[e.k];if(e.rag)return drawRag(e.rag,e.lc,e.hitT>0);if(t.air)return drawHeli(e);if(e.k==="tank")return drawTank(e.p,e.yaw,e.tyaw,0,[.3,.36,.24],e.dead,e.anim*3);
  const armed=!t.civ&&!t.calm&&(e.hostile&&(e.team!=="cop"||R.want>0)),gw=e.gw||EGUN[e.k]||"bp";
  civPose(e);drawMan(e,e.lc,{arm:e.armX,armL:e.armL,armed,gw,dance:t.dance&&!armed?t.dance:0,hands:(t.civ&&e.flee>0)||e.handsUntil>R.T,tache:e.k==="don"||e.k==="capo"||e.k==="vinny",vest:e.k==="swat"});if(e.arch||LOOKX[e.k])drawCivX(e)}
function drawHeli(e){const F=FR0(e.p[0],e.p[1],e.p[2],rot(e.yaw,e.dead?.3:-.08,e.roll||0)),c=e.dead?[.12,.12,.12]:[.15,.22,.45],w=[.92,.92,.95];MT=17;
  bx(F,0,0,0,1.1,1.05,2,c);bx(F,0,-.35,-1.4,1,.65,.9,w);MT=7;bx(F,0,.25,-1.9,.95,.6,.55,[.2,.3,.4]);MT=17;cyl(sub(F,0,.25,3.6,rot(0,Math.PI/2)),0,0,0,.32,2.2,c,0,8,.16);bx(F,0,.9,5.6,.08,.7,.4,c);
  MT=4;for(const s of[-1,1])bx(F,s*.85,-1.35,0,.06,.05,1.8,[.2,.2,.2]);bx(F,0,1.15,0,.25,.15,.25,[.2,.2,.2]);if(!e.dead){const a=T*28;bx(sub(F,0,1.32,0,rot(a)),0,0,0,.18,.03,6.2,[.15,.15,.15]);bx(sub(F,0,1.32,0,rot(a+Math.PI/2)),0,0,0,.18,.03,6.2,[.15,.15,.15]);bx(sub(F,.35,.9,5.6,rot(0,a,Math.PI/2)),0,0,0,.05,.02,.9,[.15,.15,.15])}
  MT=7;const fl=Math.floor(T*5)%2;bx(F,-.5,1.05,-.6,.12,.06,.12,[1,.1,.1],fl?3:.3);bx(F,.5,1.05,-.6,.12,.06,.12,[.2,.3,1],fl?.3:3);MT=0;
  if(W.night&&!e.dead){const pp=posOf(P);for(let k=1;k<6;k++){const t=k/6;glow(lerp(e.p[0],pp[0],t),lerp(e.p[1]-1,pp[1],t),lerp(e.p[2],pp[2],t),.6+t*1.6,[1,1,.9],.25)}}}
function drawTank(p,yaw,tyaw,tp,col,dead,trk=0){const c=dead?[.1,.1,.1]:col,F=FR0(p[0],p[1],p[2],rot(yaw));MT=4;
  bx(F,0,1,0,1.7,.6,2.9,c);bx(F,0,1.55,.2,1.45,.25,2.2,shade(c,1.1));bx(F,0,1.2,-2.95,1.5,.35,.12,shade(c,.85));
  for(const sd of[-1,1]){MT=0;bx(F,1.85*sd,.65,0,.32,.62,3.1,[.12,.12,.12]);MT=4;for(let i=-3;i<=3;i++)bx(F,1.85*sd,.55,i*.85+(trk%.85),.34,.22,.08,[.26,.26,.26]);
    for(let i=-2;i<=2;i++)cyl(sub(F,1.85*sd+.34*sd,.55,i*1.1,rot(0,0,Math.PI/2)),0,0,0,.42,.05,[.2,.2,.2],0,10);bx(F,1.55*sd,1.65,1.6,.18,.12,.5,[.2,.2,.2])}
  bx(F,.8,1.85,2.5,.12,.2,.12,[.15,.15,.15]);
  const Tt=FR0(p[0],p[1]+1.95,p[2],rot(tyaw));bx(Tt,0,.25,.2,1.15,.42,1.4,shade(c,1.05));cyl(sub(Tt,0,.72,.6),0,0,0,.4,.06,shade(c,.9),0,10);bx(Tt,-.6,.6,1.3,.06,.25,.06,[.1,.1,.1]);
  const Bb=sub(Tt,0,.35,-.9,rot(0,tp));cyl(sub(Bb,0,0,-1.8,rot(0,Math.PI/2)),0,0,0,.13,1.9,shade(c,.8),0,8);cyl(sub(Bb,0,0,-3.6,rot(0,Math.PI/2)),0,0,0,.2,.22,[.1,.1,.1],0,8);MT=0}
// ---------- the gun in your hands ----------
let swX=0,swY=0;
function drawView(dt){if(P.veh||P.dead||!FP())return;kickFP();if(curW()==="fist"){const Rv=rot(P.yaw,P.pitch),F=FR0(P.p[0],P.p[1]+eyeH(),P.p[2],Rv),pu=P.meleeT>0?Math.sin((.45-P.meleeT)/.45*Math.PI):0,bob=Math.sin(P.bob)*.02;
  const sk=myLook();MT=11;bx(F,.16+bob,-.2-pu*.02,-.42-pu*.22,.05,.05,.06,sk[2]);bx(F,-.16-bob,-.21,-.4,.05,.05,.06,sk[2]);MT=12;bx(sub(F,.16+bob,-.24-pu*.02,-.3-pu*.2,rot(0,-.3)),0,0,0,.055,.055,.12,sk[0]);bx(sub(F,-.16-bob,-.25,-.28,rot(0,-.3)),0,0,0,.055,.055,.12,sk[0]);MT=0;return}const w=curW(),d=WP[w],a=P.ads,bob=Math.sin(P.bob)*.018*(1-a*.8),bob2=Math.abs(Math.cos(P.bob))*.012*(1-a*.8),
  rlT=P.reloadT>0?Math.min(1,(d.rl-P.reloadT)/d.rl):0,rl=P.reloadT>0?Math.sin(rlT*Math.PI):0,sw=P.swap>0?P.swap/.4:0,ml=P.meleeT>0?Math.sin((.55-P.meleeT)/.55*Math.PI):0,spr=P.spr;
  swX=lerp(swX,0,Math.min(1,dt*9));swY=lerp(swY,0,Math.min(1,dt*9));
  const Rv=rot(P.yaw,P.pitch),e=[P.p[0],P.p[1]+eyeH(),P.p[2]],F=FR0(e[0],e[1],e[2],Rv);
  const kx=lerp(.17,0,a)+bob-spr*.05-swX*.0006*(1-a*.7),ky=lerp(-.175,-.1,a)-bob2-rl*.16-sw*.4+spr*-.04+swY*.0006*(1-a*.7),kz=lerp(-.46,-.36,a)+P.kick*.06;
  const G=sub(F,kx,ky,kz,rot(spr*.55+ml*.4+swX*.002,rl*.45-P.kick*.12-sw+swY*.0015,ml*.3+rl*.35));if(d.scope&&a>.95)return;const L=d.len;
  const MET=[.16,.16,.18],DK=[.08,.08,.09],acc=d.col;
  const mag=(x,y,z,hx,hy,hz,c)=>{const drop=P.reloadT>0?Math.max(0,Math.sin(Math.min(1,rlT*1.6)*Math.PI))*.25:0;bx(G,x,y-drop,z,hx,hy,hz,c)};
  const g=gunMesh(G,w,{mag,pump:P.pump,spin:P.spinA||0,empty:P.am[w]&&P.am[w].mag<=0&&P.reloadT<=0});
  // gloved hands on the grip and the front of the gun, sleeves back to elbows below the screen
  const slv=myLook()[0],glv=[.16,.14,.13],hR=mv3(G,...g.grip),hL=mv3(G,...g.fore),eR=mv3(F,.3,-.42,-.05),eL=mv3(F,-.26,-.4,-.12);
  MT=12;segB(eR,hR,.045,slv);segB(eL,hL,.043,slv);bx({o:hR,R:G.R},0,0,.0,.038,.045,.05,glv);bx({o:hL,R:G.R},0,0,0,.04,.036,.055,glv);MT=0;
  if(P.fireCd>60/d.rpm-.05&&P.fireCd>0&&!d.boom){const m=muzzle(),s=.1+Math.random()*.06;glow(...m,s*1.6,[1,.75,.35],2.2,Math.random()*3);glow(...m,s*.8,[1,.95,.8],3)}}
const mv3=(F,x,y,z)=>{const p=mv(F.R,x,y,z);return[F.o[0]+p[0],F.o[1]+p[1],F.o[2]+p[2]]};
// ---------- graphics quality ----------
const GQ=()=>{const z=famS();return z.gq==null?(TCH.on?0:2):cl(z.gq,0,3)};let fpsT=0,fpsN=0,fpsAcc=0,gqAuto=false;
function gqWatch(dt){if(gqAuto||st!=="play"||paused)return;fpsT+=dt;if(fpsT<2)return;fpsAcc+=dt;fpsN++;if(fpsT>6){const avg=fpsAcc/fpsN,z=famS();fpsT=0;fpsAcc=0;fpsN=0;
  if(avg>1/30&&GQ()>0){z.gq=GQ()-1;R.toast={text:L(`Graphics set to ${N(QN[z.gq])} so the game runs smoothly (Settings to change)`,`Grafica impostata su ${N(QN[z.gq])} per andare fluido (Impostazioni per cambiare)`),t:4}}else gqAuto=true}}
// ---------- the camera ----------
let dynN=0,VPm=null,FOV=1.15,SMm=null,camSm=null,camSpd=0;
const BIAS=[.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1];
function useT(u,t,unit){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,unit)}
function pass(p,fb,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,fb?fb.f:null);gl.viewport(0,0,fb?fb.w:w,fb?fb.h:h);gl.useProgram(p[0]);return p[1]}
function tri(){gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3)}
// pull the camera in so walls never come between it and you
// it pulls in at once for a real wall, then eases back out, so nothing flicking past makes it pump in and out
let camArm=null,camDt=0;
function camRay(pv,eye,raw){const d=[eye[0]-pv[0],eye[1]-pv[1],eye[2]-pv[2]],l=hyp(...d);if(l<.01)return eye;const n=[d[0]/l,d[1]/l,d[2]/l],r=rayBoxes(pv,n,l+.3,1);let t=Math.max(.3,Math.min(l,r.t-.3));
  if(!raw){const wall=r.t-.3<l;if(camArm==null||(wall&&t<camArm))camArm=t;else camArm+=(t-camArm)*Math.min(1,camDt*(t<camArm?5:2.5));t=Math.min(l,camArm)}return[pv[0]+n[0]*t,pv[1]+n[1]*t,pv[2]+n[2]*t]}
function camera(dt){let eye,ctr,up=[0,1,0];camDt=dt;
  if(R.cam){eye=R.cam.eye;ctr=R.cam.at}
  else if(P.dead){const a=R.T*.3,b=P.veh?P.veh.p:P.p;eye=[b[0]+Math.cos(a)*7,b[1]+6,b[2]+Math.sin(a)*7];ctr=[b[0],b[1]+.5,b[2]]}
  else if(P.veh){const v=P.veh,f=fwdOf(P.yaw,P.pitch),M=CM[v.m],sp=Math.abs(v.spd),dist=M.L*1.25+3.2+sp*.05,pv=[v.p[0],v.p[1]+M.H+.5,v.p[2]];eye=camRay(pv,[pv[0]-f[0]*dist,pv[1]-f[1]*dist+.6,pv[2]-f[2]*dist]);ctr=[pv[0]+f[0]*8,pv[1]+f[1]*8,pv[2]+f[2]*8]}
  else if(FP()){const e=[P.p[0],P.p[1]+eyeH(),P.p[2]],f=fwdOf(P.yaw,P.pitch);eye=e;ctr=[e[0]+f[0],e[1]+f[1],e[2]+f[2]]}
  else{const f=fwdOf(P.yaw,P.pitch),r=[Math.cos(P.yaw),0,Math.sin(P.yaw)],a=P.ads,sh=lerp(.55,.62,a),pv=[P.p[0]+r[0]*sh,P.p[1]+(P.crouch?1.15:1.58),P.p[2]+r[2]*sh],dist=lerp(3.4,1.55,a)+P.spr*.4;
    eye=camRay([P.p[0],pv[1],P.p[2]],[pv[0]-f[0]*dist,pv[1]-f[1]*dist,pv[2]-f[2]*dist]);ctr=[eye[0]+f[0]*10,eye[1]+f[1]*10,eye[2]+f[2]*10]}
  // smooth the camera's OFFSET from you, not its place in the world: you stay locked on screen however uneven the frames are
  // (smoothing a world position by a per-frame fraction made you slide forward and back whenever frame times wobbled)
  const anc=P.veh?P.veh.p:P.p,off=[eye[0]-anc[0],eye[1]-anc[1],eye[2]-anc[2]];
  if(camSm&&hyp(camSm[0]-off[0],camSm[2]-off[2])>25)camSm=null;
  if(camSm&&!R.cam&&!FP()){const k=1-Math.exp(-dt*(P.veh?9:16));for(let a=0;a<3;a++)off[a]=lerp(camSm[a],off[a],k);eye=[anc[0]+off[0],anc[1]+off[1],anc[2]+off[2]];
    eye=P.veh?camRay([P.veh.p[0],P.veh.p[1]+CM[P.veh.m].H+.5,P.veh.p[2]],eye,1):camRay([P.p[0],P.p[1]+(P.crouch?1.15:1.58),P.p[2]],eye,1);
    if(!P.veh){const f=fwdOf(P.yaw,P.pitch);ctr=[eye[0]+f[0]*10,eye[1]+f[1]*10,eye[2]+f[2]*10]}}
  camSm=off;if(!R.cam&&!FP())eye[1]=Math.max(eye[1],Math.min(anc[1],floorAt(eye[0],eye[2],eye[1]+.6,.05))+.25);
  const sk=shk>0?[rr(-1,1)*shk*.08,rr(-1,1)*shk*.08,rr(-1,1)*shk*.08]:[0,0,0];shk=Math.max(0,shk-dt*2.5);return[[eye[0]+sk[0],eye[1]+sk[1],eye[2]+sk[2]],ctr,up]}
// ---------- the frame ----------
function render(dt){const q=QS[GQ()],w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,q.dpr)*q.scale,CW=Math.max(2,Math.round(w*dpr)),CH=Math.max(2,Math.round(h*dpr)),post=q.post;
  if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}const hd=Math.min(devicePixelRatio||1,2);if(hud.width!==Math.round(w*hd)||hud.height!==Math.round(h*hd)){hud.width=Math.round(w*hd);hud.height=Math.round(h*hd)}
  if(post&&(!FBS||FBS.w!==CW||FBS.h!==CH))makeTargets(CW,CH);
  let[eye,ctr,up]=camera(dt);camP=eye;camYaw=yawOf(ctr[0]-eye[0],ctr[2]-eye[2]);
  const fz=norm3([ctr[0]-eye[0],ctr[1]-eye[1],ctr[2]-eye[2]]);CF=fz;CAMF=fz;CR=norm3([fz[2]*up[1]-fz[1]*up[2],fz[0]*up[2]-fz[2]*up[0],fz[1]*up[0]-fz[0]*up[1]]).map(v=>-v);CU=[CR[1]*fz[2]-CR[2]*fz[1],CR[2]*fz[0]-CR[0]*fz[2],CR[0]*fz[1]-CR[1]*fz[0]];
  const d=P.veh?null:WP[curW()],tfov=P.veh?1.12+Math.min(.18,(camSpd+=(Math.abs(P.veh.spd)-camSpd)*Math.min(1,dt*1.5))*.004):(camSpd=0,0)||d&&!d.melee?lerp(1.15,(FP()?d.fov:Math.max(d.fov,40)*1.15)*Math.PI/180,P.ads):1.15;FOV=lerp(FOV,tfov,Math.min(1,dt*(P.ads>.05?12:4)));
  const NEAR=P&&!P.veh&&FP()?.1:.2,far=1100,asp=w/h,proj=persp(FOV,asp,NEAR,far),view=look(eye,ctr,up);VPm=mul(proj,view);
  OUT=DB;on=0;SPG.n=0;SPA.n=0;MT=0;drawDyn(dt);const nDyn=on;dynN=on/VF;
  gl.bindVertexArray(dvao);gl.bindBuffer(gl.ARRAY_BUFFER,dbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,DB,0,nDyn);
  // 1. the sun's shadows, centred a little ahead of the camera, snapped to texels so edges don't crawl
  const shOn=!!(q.sh&&W.shadow&&W.sun[1]>.05);let shR=0;
  if(shOn){shadowTarget(q.sh);shR=P.veh?85:60;const tx=2*shR/q.sh,fw=norm3([fz[0],0,fz[2]]);
    let c=[eye[0]+fw[0]*shR*.45,0,eye[2]+fw[2]*shR*.45];const lu=Math.abs(W.sun[1])>.98?[0,0,1]:[0,1,0];let lv=look([c[0]+W.sun[0]*300,c[1]+W.sun[1]*300,c[2]+W.sun[2]*300],c,lu);
    const rx=[lv[0],lv[4],lv[8]],ry=[lv[1],lv[5],lv[9]],ax=c[0]*rx[0]+c[1]*rx[1]+c[2]*rx[2],ay=c[0]*ry[0]+c[1]*ry[1]+c[2]*ry[2],sx=Math.round(ax/tx)*tx-ax,sy=Math.round(ay/tx)*tx-ay;
    c=[c[0]+rx[0]*sx+ry[0]*sy,c[1]+rx[1]*sx+ry[1]*sy,c[2]+rx[2]*sx+ry[2]*sy];lv=look([c[0]+W.sun[0]*300,c[1]+W.sun[1]*300,c[2]+W.sun[2]*300],c,lu);
    const LM=mul(ortho(-shR,shR,-shR,shR,1,700),lv);SMm=mul(BIAS,LM);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,q.sh,q.sh);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
    gl.useProgram(dprog);gl.uniformMatrix4fv(DU.uL,false,LM);gl.bindVertexArray(svao);gl.drawArrays(gl.TRIANGLES,0,nS);gl.bindVertexArray(dvao);gl.drawArrays(gl.TRIANGLES,0,nDyn/VF);gl.disable(gl.POLYGON_OFFSET_FILL)}
  // 2. the sky, then the scene
  const G=W.grade,tone=post&&HDR?0:1;
  gl.bindFramebuffer(gl.FRAMEBUFFER,post?FBS.scene.f:null);gl.viewport(0,0,CW,CH);gl.clearColor(...hexc(W.fogC),1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(sprog);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.uniform3fv(SU.uR,CR);gl.uniform3fv(SU.uU,CU);gl.uniform3fv(SU.uF,fz);gl.uniform3fv(SU.uTop,hexc(W.top));gl.uniform3fv(SU.uHor,hexc(W.hor));gl.uniform3fv(SU.uSun,W.sun);gl.uniform3fv(SU.uSunC,W.sunC);
  const ty=Math.tan(FOV/2);gl.uniform2f(SU.uTan,ty*asp,ty);gl.uniform1f(SU.uStars,W.stars);gl.uniform1f(SU.uTime,T%1000);gl.uniform1f(SU.uTone,tone);gl.uniform1f(SU.uCloud,W.cloud||0);tri();
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  gl.useProgram(prog);gl.uniformMatrix4fv(U_.uVP,false,VPm);gl.uniform3fv(U_.uEye,eye);gl.uniform3fv(U_.uSun,W.sun);gl.uniform3fv(U_.uSunC,W.sunC);gl.uniform3fv(U_.uSky,W.sky);gl.uniform3fv(U_.uGnd,W.gnd);
  gl.uniform3fv(U_.uFogC,hexc(W.fogC));gl.uniform3fv(U_.uTop,hexc(W.top).map(v=>v*v));gl.uniform3fv(U_.uHor,hexc(W.hor).map(v=>v*v));gl.uniform3fv(U_.uG2,hexc(W.ground2||W.ground));
  gl.uniform1f(U_.uFog,W.fog);gl.uniform1f(U_.uTime,T%1000);gl.uniform1f(U_.uTile,W.tile);gl.uniform1f(U_.uGSpec,W.gspec||.08);gl.uniform1f(U_.uTone,tone);gl.uniform1f(U_.uWet,W.wet||0);
  gl.uniform1f(U_.uShOn,shOn?1:0);if(shOn){gl.uniformMatrix4fv(U_.uSM,false,SMm);gl.uniform1f(U_.uNB,2*shR/q.sh*1.5);gl.uniform2f(U_.uShTx,1/q.sh,1/q.sh);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(U_.uShadow,5)}
  else{gl.uniformMatrix4fv(U_.uSM,false,BIAS);gl.uniform1f(U_.uNB,0);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,null);gl.uniform1i(U_.uShadow,5)}
  // the 12 nearest lights (fires flicker, sirens flash)
  const extra=LTX.map(l=>({p:l.p,r:l.r,c:l.c,fl:0}));for(const c of CARS)if(c.cop&&c.siren&&!c.dead&&hyp(c.p[0]-eye[0],c.p[2]-eye[2])<70){const fl=Math.floor((c.sirT||0)*6)%2;extra.push({p:[c.p[0],c.p[1]+2.2,c.p[2]],r:11,c:fl?[.4,.7,3]:[3,.3,.25],fl:0})}
  if(W.night)for(const c of CARS)if((c.driver||c===P.veh)&&!c.dead&&hyp(c.p[0]-eye[0],c.p[2]-eye[2])<50){const f=fwdC(c);extra.push({p:[c.p[0]+f[0]*6,c.p[1]+.8,c.p[2]+f[1]*6],r:10,c:[1.6,1.5,1.2],fl:0})}
  const Ls=W.lights.concat(extra).map(l=>({l,d:hyp(l.p[0]-eye[0],l.p[1]-eye[1],l.p[2]-eye[2])-l.r})).sort((a,b)=>a.d-b.d).slice(0,12),LU=new Float32Array(48),LCc=new Float32Array(36);
  Ls.forEach(({l},i)=>{const f=l.fl?.75+.25*Math.sin(T*13+l.ph)*Math.sin(T*7.3+l.ph*2):1;LU.set([...l.p,l.r],i*4);LCc.set(l.c.map(v=>v*f),i*3)});gl.uniform4fv(U_.uL,LU);gl.uniform3fv(U_.uLC,LCc);gl.uniform1i(U_.uNL,Ls.length);
  gl.bindVertexArray(svao);gl.drawArrays(gl.TRIANGLES,0,nS);gl.bindVertexArray(dvao);gl.drawArrays(gl.TRIANGLES,0,nDyn/VF);
  const h2w=post?FBS.ao.w:0,h2h=post?FBS.ao.h:0;
  // 3. ambient occlusion
  if(post&&q.ao){gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);let u=pass(PP.ao,FBS.ao);useT(u.uD,FBS.scene.d,0);gl.uniform2f(u.uTan,ty*asp,ty);gl.uniform2f(u.uPx,1/h2w,1/h2h);gl.uniform1f(u.uN,NEAR);gl.uniform1f(u.uF,far);gl.uniform1f(u.uRad,.7);tri();
    u=pass(PP.blurao,FBS.ao2);useT(u.uT,FBS.ao.t,0);gl.uniform2f(u.uPx,1/h2w,1/h2h);tri();
    u=pass(PP.mul,FBS.scene);useT(u.uT,FBS.ao2.t,0);gl.uniform1f(u.uK,.85);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);tri();gl.disable(gl.BLEND)}
  // 4. light shafts from the sun
  let shaftK=0,sp=null;if(post&&q.shaft&&G.shaft>0&&W.sun[1]>0){const s=[eye[0]+W.sun[0]*1000,eye[1]+W.sun[1]*1000,eye[2]+W.sun[2]*1000],m=VPm,cx=m[0]*s[0]+m[4]*s[1]+m[8]*s[2]+m[12],cy=m[1]*s[0]+m[5]*s[1]+m[9]*s[2]+m[13],cw=m[3]*s[0]+m[7]*s[1]+m[11]*s[2]+m[15];
    if(cw>0){sp=[cx/cw*.5+.5,cy/cw*.5+.5];const face=Math.max(0,fz[0]*W.sun[0]+fz[1]*W.sun[1]+fz[2]*W.sun[2]);shaftK=G.shaft*Math.pow(face,2)*.5*cl(1.4-Math.max(Math.abs(sp[0]-.5),Math.abs(sp[1]-.5)),0,1)}}
  if(shaftK>.01){gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);let u=pass(PP.shm,FBS.sm);useT(u.uD,FBS.scene.d,0);gl.uniform2f(u.uSp,...sp);gl.uniform1f(u.uAsp,asp);tri();
    u=pass(PP.shb,FBS.sb);useT(u.uT,FBS.sm.t,0);gl.uniform2f(u.uSp,...sp);tri()}
  // 5. smoke and glow
  gl.bindFramebuffer(gl.FRAMEBUFFER,post?FBS.scene.f:null);gl.viewport(0,0,CW,CH);gl.enable(gl.DEPTH_TEST);gl.depthMask(false);gl.enable(gl.BLEND);
  for(const g of W.glows)if(Math.abs(g[0]-eye[0])<260&&Math.abs(g[2]-eye[2])<260)glow(g[0],g[1],g[2],g[3],g[4],g[5]);
  gl.useProgram(pprog);gl.uniformMatrix4fv(PU.uVP,false,VPm);gl.uniform3fv(PU.uEye,eye);gl.uniform1f(PU.uFog,W.fog);gl.uniform3fv(PU.uFogC,hexc(W.fogC));gl.uniform1f(PU.uTone,tone);
  gl.uniform3fv(PU.uAmb,[W.sky[0]*.8+W.sunC[0]*.45,W.sky[1]*.8+W.sunC[1]*.45,W.sky[2]*.8+W.sunC[2]*.45]);
  if(SPA.n){gl.uniform1f(PU.uMode,1);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(avao);gl.bindBuffer(gl.ARRAY_BUFFER,abuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPA.a,0,SPA.n);gl.drawArrays(gl.TRIANGLES,0,SPA.n/VF)}
  if(SPG.n){gl.uniform1f(PU.uMode,0);gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(gvao);gl.bindBuffer(gl.ARRAY_BUFFER,gbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPG.a,0,SPG.n);gl.drawArrays(gl.TRIANGLES,0,SPG.n/VF)}
  gl.disable(gl.BLEND);gl.depthMask(true);
  // 6. the gun in first person, with its own depth
  if(!R.cam&&FP()){on=0;SPG.n=0;MT=0;drawView(dt);if(on||SPG.n){gl.depthRange(0,.01);const GV=mul(persp(1.32,asp,.01,10),view);
    if(on){gl.useProgram(prog);gl.uniformMatrix4fv(U_.uVP,false,GV);gl.bindVertexArray(dvao);gl.bindBuffer(gl.ARRAY_BUFFER,dbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,DB,0,on);gl.drawArrays(gl.TRIANGLES,0,on/VF)}
    if(SPG.n){gl.useProgram(pprog);gl.uniformMatrix4fv(PU.uVP,false,GV);gl.uniform1f(PU.uMode,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.bindVertexArray(gvao);gl.bindBuffer(gl.ARRAY_BUFFER,gbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPG.a,0,SPG.n);gl.drawArrays(gl.TRIANGLES,0,SPG.n/VF);gl.disable(gl.BLEND);gl.depthMask(true)}gl.depthRange(0,1)}}
  gl.bindVertexArray(null);if(!post)return;
  // 7. bloom, 8. tone, colour, film look, smoothing
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);const BL=FBS.bl;
  let u=pass(PP.pre,BL[0]);useT(u.uT,FBS.scene.t,0);gl.uniform2f(u.uPx,.5/CW,.5/CH);gl.uniform1f(u.uTh,tone?.82:1.05);tri();
  for(let i=1;i<BL.length;i++){u=pass(PP.down,BL[i]);useT(u.uT,BL[i-1].t,0);gl.uniform2f(u.uPx,1/BL[i-1].w,1/BL[i-1].h);tri()}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=BL.length-1;i>0;i--){u=pass(PP.up,BL[i-1]);useT(u.uT,BL[i].t,0);gl.uniform2f(u.uPx,.5/BL[i].w,.5/BL[i].h);tri()}gl.disable(gl.BLEND);
  u=pass(PP.comp,FBS.ldr);useT(u.uS,FBS.scene.t,0);useT(u.uB,BL[0].t,1);useT(u.uSh,shaftK>.01?FBS.sb.t:FBS.ao.t,2);useT(u.uDp,FBS.scene.d,3);INK.bind3(gl,u,NEAR,far,CW,CH);
  const hurt=P&&!P.veh?Math.max(R?R.hurtFlash:0,(1-P.hp/100)*.6):0;
  gl.uniform1f(u.uExp,G.exp*.82);gl.uniform1f(u.uBloom,G.bloom*.12);gl.uniform1f(u.uShaft,shaftK);gl.uniform3fv(u.uShC,W.sunC.map(v=>v*.5));gl.uniform1f(u.uHdr,tone?0:1);gl.uniform1f(u.uHurt,hurt);gl.uniform1f(u.uTime,T);
  gl.uniform1f(u.uSat,(P.dead?.2:G.sat*1.06));gl.uniform1f(u.uAsp,asp);gl.uniform1f(u.uVig,G.vig);gl.uniform1f(u.uCon,G.con+.14);gl.uniform3fv(u.uLift,G.lift);gl.uniform3fv(u.uGain,G.gain);tri();
  u=pass(PP.fx,null,CW,CH);useT(u.uT,FBS.ldr.t,0);gl.uniform2f(u.uPx,1/CW,1/CH);tri();gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
// everything that moves, written into the dynamic buffer each frame
function drawDyn(dt){const ex=camP[0],ez=camP[2],nearC=(x,z,r)=>Math.abs(x-ex)<r&&Math.abs(z-ez)<r;
  for(const dc of DECAL){if(!nearC(dc.x,dc.z,90))continue;if(dc.g<1)dc.g=Math.min(1,dc.g+dt*.5);MT=dc.c[0]<.15&&dc.c[1]<.15?13:17;disc(dc.x,dc.y,dc.z,dc.r*(.3+.7*dc.g),dc.c,0,dc.seed)}MT=0;
  for(const f of W.fires){if(!nearC(f.x,f.z,80))continue;const n=6;for(let i=0;i<n;i++){const t=(T*1.3+i/n)%1,x=f.x+Math.sin(i*3.1+T*2)*.35*f.s*(1-t),z=f.z+Math.cos(i*2.3+T*1.7)*.35*f.s*(1-t);glow(x,f.y+t*2.2*f.s,z,((1-t)*.75+.2)*f.s,[1,lerp(.7,.22,t),.12],2.2*(1-t*.6),i+T)}glow(f.x,f.y+.5*f.s,f.z,1.4*f.s,[1,.5,.15],.7)}
  if(W.fount)for(const[x,z]of W.fount){if(!nearC(x,z,70))continue;for(let i=0;i<16;i++){const a=i/16*TAU,t=(T*.8+i*.37)%1,r=t*1.1;puff(x+Math.cos(a)*r,2.9+t*1.2-t*t*2.5,z+Math.sin(a)*r,.07,[.75,.88,1],.55)}}
  drawSea();drawSkids();
  for(const pr of W.props)if(nearC(pr.x,pr.z,pr.k==="lamp"?150:100))drawProp(pr);
  for(const e of ENTS){if(e.car||!nearC(e.p[0],e.p[2],ET[e.k].air||e.k==="tank"?400:115))continue;drawE(e)}
  for(const c of CARS){if(!nearC(c.p[0],c.p[2],170))continue;drawCar(c)}
  // you, in third person
  if(P.rag&&!(R.cam&&R.cam.noMe))drawRag(P.rag,myLook());
  else if(!P.veh&&!FP()&&!(R.cam&&R.cam.noMe)){const me={p:P.p,yaw:P.by,anim:P.anim,walk:P.walk,dead:P.dead,deadT:P.deadT||0,fallDir:P.by,hitT:0,sc:1},w=WP[curW()];
    drawMan(me,myLook(),{dance:P.dance>0&&!P.veh?1:0,armed:!w.melee&&!P.dead&&!(P.dance>0),gw:curW(),kick:P.kickT>0?Math.sin((.5-P.kickT)/.5*Math.PI):0,punch:P.meleeT>0?Math.sin((.45-P.meleeT)/.45*Math.PI):0,crouch:P.crouch,aimP:P.ads>.3||P.aimT>0?-P.pitch*.8:0,lean:P.spr>.5?-.15:0,vest:P.arm>0})}
  drawX();clubFX();clubFX2();clubOutFX();carrierFX();drawDogs();drawFishing();clubRoomsFX();
  for(const q of PROJ){if(q.bomb||q.kind==="rocket")continue;if(q.kind==="tr"||q.kind==="eb"){const sp=hyp(...q.v),L_=q.kind==="tr"?4:2.6,b=[q.p[0]-q.v[0]/sp*L_,q.p[1]-q.v[1]/sp*L_,q.p[2]-q.v[2]/sp*L_];streak(b,q.p,q.c||[1,.8,.4],.03,q.kind==="tr"?2:3)}
    else{const s=q.kind==="meat"?.28:.25;MT=q.kind==="meat"?17:4;blob(...q.p,s,s,s,q.kind==="meat"?[.45,.25,.15]:[.2,.2,.2],0,T*3,.2);MT=0;if(q.kind!=="meat")glow(...q.p,.5,[1,.6,.2],2.5)}}
  for(const k of PICK){if(!nearC(k.x,k.z,60))continue;const y=k.y+.45+Math.sin(k.t*3)*.12,F=FR0(k.x,y,k.z,rot(k.t*1.8));MT=4;
    if(k.k==="cash"){MT=12;bx(F,0,0,0,.22,.04,.12,[.35,.6,.3]);bx(F,0,.05,0,.2,.03,.11,[.4,.68,.35]);MT=0;glow(k.x,y,k.z,.6,[.5,1,.4],.3)}else if(k.k==="arm"){MT=12;bx(F,0,0,0,.3,.36,.1,[.17,.2,.15]);for(const sd of[-1,1])bx(F,sd*.2,.4,0,.07,.06,.1,[.17,.2,.15]);MT=4;bx(F,0,.08,-.106,.17,.13,.012,[.35,.5,.85],.5);MT=0;glow(k.x,y,k.z,1.1,[.45,.65,1],.6)}else if(k.k==="bag"){MT=12;bx(F,0,0,0,.25,.2,.1,[.75,.2,.35]);bx(F,0,.26,0,.15,.06,.02,[.75,.2,.35]);MT=0;glow(k.x,y,k.z,1,[1,.5,.8],.6)}else{bx(F,0,0,0,.3,.2,.2,[.3,.4,.22]);bx(F,0,.21,0,.31,.02,.21,[.9,.75,.2],.6);glow(k.x,y,k.z,.7,[.6,1,.4],.35)}MT=0}
  // golden cannoli you haven't found
  const found=famS().can;for(const c of W.cannoli){if(found.includes(c.i)||!nearC(c.x,c.z,70))continue;const y=c.y+.7+Math.sin(T*2+c.i)*.15,F=FR0(c.x,y,c.z,rot(T*1.5,0,.4));MT=17;cyl(sub(F,0,0,0,rot(0,0,Math.PI/2)),0,0,0,.13,.3,[1,.78,.2],.4,10);MT=12;bx(F,.3,0,0,.03,.12,.12,[.98,.95,.85]);bx(F,-.3,0,0,.03,.12,.12,[.98,.95,.85]);MT=0;glow(c.x,y,c.z,1.1,[1,.85,.3],.5)}
  for(const p of PART){const k=p.kind;if(!nearC(p.p[0],p.p[2],120))continue;if(k==="sauce"||k==="conf"||k==="debris"){MT=k==="sauce"?17:k==="debris"?5:12;bx(FR0(...p.p,rot(p.life*9,p.life*7)),0,0,0,p.s,p.s,p.s,p.c,p.e)}
    else if(k==="water"){puff(...p.p,p.s*(1+(1-p.life/p.max)*1.5),p.c,.55*Math.min(1,p.life/p.max*2))}
    else if(k==="smoke"||k==="air"){const f=p.life/p.max;puff(...p.p,p.s*(1+(1-f)*1.6),p.c,.5*Math.min(1,f*1.6)*Math.min(1,(1-f)*8))}else glow(...p.p,p.s*(.4+.6*p.life/p.max)*2,p.c,(p.e||1.5)*Math.min(1,p.life/p.max*2))}MT=0;
  // where to go: a tall soft beam of light, like a lighthouse
  const beam=(x,z,c)=>{const y=floorAt(x,z,3);for(let i=0;i<9;i++)glow(x,y+.5+i*2.2,z,1.3-i*.06,c,.5-i*.04);MT=7;disc(x,y+.03,z,1.6,c,1.2,1);MT=0};
  if(R.marker&&!R.cam)beam(R.marker[0],R.marker[1],R.markC||[1,.82,.2]);if(R.race&&!R.cam&&R.race.t>=0){const rc=R.race,n=rc.nodes,nx=n[rc.cp+1]||(rc.lap+1<RACES[rc.i].laps?n[1]:null);if(nx)beam(nx[0],nx[1],[.35,.6,1])}if(R.wp&&!R.marker)beam(R.wp[0],R.wp[1],[.9,.3,1]);
  if(R.race&&!R.cam&&R.race.t>-3.5)raceChevrons(R.race);
  if(W.snow)return}
// street race corners: big floating neon chevrons (outlined, white-hot core, blue halo) in a row on the far side of each turn,
// pointing the way to go, with a pulse of light running along them in the direction of the turn
const CHV=[[-.75,1],[-.12,1],[.78,0],[-.12,-1],[-.75,-1],[.14,0]];
function chevronRow(pv,tg,nx,near){const din=norm3([tg[0]-pv[0],0,tg[1]-pv[1]]),dout=norm3([nx[0]-tg[0],0,nx[1]-tg[1]]),t=angD(yawOf(din[0],din[2]),yawOf(dout[0],dout[2]));if(Math.abs(t)<.35)return;
  const sgn=t>0?1:-1,rgt=[-din[2],0,din[0]],side=[rgt[0]*sgn,0,rgt[2]*sgn],F0=rot(yawOf(din[0],din[2])),N=Math.abs(t)>1.2?6:5,a=near?1:.6,Z=2.15;
  for(let k=0;k<N;k++){const off=-RH+1.5+k*5.3,x=tg[0]+din[0]*(RH+SWK*.7)+side[0]*off,z=tg[1]+din[2]*(RH+SWK*.7)+side[2]*off,y=floorAt(x,z,3)+Z+.9;
    const ph=((T*1.3-k*.15)%1+1)%1,pulse=Math.pow(1-ph,2.5),br=a*(.65+.9*pulse),F=FR0(x,y,z,F0);
    MT=7;for(let e=0;e<6;e++){const p=CHV[e],q=CHV[(e+1)%6],px=p[0]*sgn*Z,py=p[1]*Z,qx=q[0]*sgn*Z,qy=q[1]*Z,L=Math.hypot(qx-px,qy-py),Fe=sub(F,(px+qx)/2,(py+qy)/2,0,rot(0,0,Math.atan2(qy-py,qx-px)));
      bx(Fe,0,0,.02,L/2+.05,.07,.04,[.9,.98,1],6*br);bx(Fe,0,0,-.02,L/2+.14,.2,.03,[.15,.45,1],3.4*br);
      MT=0;glow(x+mv(F0,(px+qx)/2,0,0)[0],y+(py+qy)/2,z+mv(F0,(px+qx)/2,0,0)[2],1.9,[.25,.55,1],.45*br);MT=7}
    MT=0;glow(x,y,z,5.5,[.2,.45,1],.35*br)}}
function raceChevrons(rc){const n=rc.nodes,laps=RACES[rc.i].laps,at=j=>j<n.length?n[j]:(rc.lap+1<laps?n[j-n.length+1]:null);
  for(let d=0;d<2;d++){const j=rc.cp+d,pv=at(j-1)||n[0],tg=at(j),nx=at(j+1);if(tg&&nx&&pv!==tg)chevronRow(pv,tg,nx,d===0)}}
function stepParts(dt){for(let i=PART.length-1;i>=0;i--){const p=PART[i];p.life-=dt;if(p.life<=0){PART.splice(i,1);continue}p.v[1]-=p.g*dt;if(p.kind==="air"){const dr=Math.max(0,1-dt*6);p.v[0]*=dr;p.v[1]*=dr;p.v[2]*=dr}p.p[0]+=p.v[0]*dt;p.p[1]+=p.v[1]*dt;p.p[2]+=p.v[2]*dt;
  if((p.kind==="sauce"||p.kind==="debris"||p.kind==="conf")&&p.v[1]<0){const fy=floorAt(p.p[0],p.p[2],p.p[1]+.2,.05)+.02;if(p.p[1]<fy){if(p.kind==="sauce"&&Math.random()<.25)decal(p.p[0],p.p[2],rr(.1,.28),p.c,fy);p.p[1]=fy;p.v=[p.v[0]*.3,0,p.v[2]*.3];p.g=0;if(p.kind!=="conf")p.life=Math.min(p.life,.4)}}}
  for(let i=LTX.length-1;i>=0;i--){LTX[i].t-=dt;if(LTX[i].t<=0)LTX.splice(i,1)}}
// ---------- the still city, built once ----------
function buildStatic(){const tmp=new Float32Array(12000000);OUT=tmp;on=0;const s=W.size,g1=hexc(W.ground);
  const inWater=(x,z)=>W.water.some(([a,b,c,d])=>x>=a&&x<c&&z>=b&&z<d);
  const cell=10;MT=W.gm;for(let x=-s;x<s;x+=cell)for(let z=-s;z<s;z+=cell){if(inWater(x+cell/2,z+cell/2)||(x<-236&&z+cell>-207&&z<200))continue;quad([x,0,z+cell],[x+cell,0,z+cell],[x+cell,0,z],[x,0,z],[0,1,0],g1,0)}
  // beyond the city: hills to the north and east, the sea to the south and west
  const far=1600,gg=hexc("#5a7a3a");MT=20;quad([-238,-.05,-s],[far,-.05,-s],[far,-.05,-far],[-238,-.05,-far],[0,1,0],gg);quad([s,-.05,200],[far,-.05,200],[far,-.05,-s],[s,-.05,-s],[0,1,0],gg);
  MT=6;const sea=[.2,.34,.38];quad([-far,-.05,far],[far,-.05,far],[far,-.05,482],[-far,-.05,482],[0,1,0],sea);quad([-far,-.05,482],[-482,-.05,482],[-482,-.05,-far],[-far,-.05,-far],[0,1,0],sea);quad([-482,-.05,-482],[-238,-.05,-482],[-238,-.05,-far],[-482,-.05,-far],[0,1,0],sea);quad([s,-.05,482],[far,-.05,482],[far,-.05,200],[s,-.05,200],[0,1,0],sea);
  for(const[a,b,c,d]of W.water){MT=6;quad([a,-.05,d],[c,-.05,d],[c,-.05,b],[a,-.05,b],[0,1,0],[.2,.34,.38],0);MT=5;if(d-b<100&&c-a<100){abox(a-.3,-2,b-.3,c+.3,.15,b,[.6,.56,.48]);abox(a-.3,-2,d,c+.3,.15,d+.3,[.6,.56,.48]);abox(a-.3,-2,b,a,.15,d,[.6,.56,.48]);abox(c,-2,b,c+.3,.15,d,[.6,.56,.48])}}
  MT=5;abox(-238,-3,-482,-237.7,Y0,-207,[.6,.56,.48]);abox(-238,-3,199.7,482,Y0,200,[.6,.56,.48]);
  const mc=hexc("#6f7e70");for(const[x,z,r,h]of[[-200,-860,260,180],[150,-920,300,220],[760,-780,240,160],[900,-250,280,190],[900,150,220,140],[420,-1060,260,240],[-620,-860,240,170]])mountain(x,z,r,h,mc,false,x*.01+z*.003);
  MT=8;blob(-560,-6,520,90,26,70,hexc("#4a6a3a"),0,3,.25);blob(380,-6,700,120,34,80,hexc("#4a6a3a"),0,5,.25);MT=0;
  zfix();for(const b of W.boxes)if(!b.inv&&!b.water&&!b.hid){MT=b.m||0;abox(b.x0+zb(b,0),b.y0,b.z0+zb(b,4),b.x1+zb(b,1),b.y1+zb(b,3),b.z1+zb(b,5),b.c,b.e,b.y0<=.16)}
  for(const b of W.deco){MT=b.m||0;const k=a=>Math.min(.004,a*.25),ex=k(b.x1-b.x0),ey=k(b.y1-b.y0),ez=k(b.z1-b.z0);abox(b.x0+ex+zb(b,0),b.y0+ey,b.z0+ez+zb(b,4),b.x1-ex+zb(b,1),b.y1-ey+zb(b,3),b.z1-ez+zb(b,5),b.c,b.e)}
  for(const[x0,z0,x1,z1,y0,c,m,e]of W.flats){const y=y0+.01;MT=m;quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,1,0],c,e)}
  for(const f of W.sh){MT=0;f()}MT=0;
  uploadStatic(tmp.subarray(0,on));const used=on;W.staticUsed=used;OUT=DB;on=0;return used}
// ---------- talking ----------
const WHO={nonna:["Nonna","Nonna"],don:["Don Dueck","Don Dueck"],vinny:["Vinny","Vinny"],capo:["Don Rossi","Don Rossi"],radio:["Police radio","Radio della polizia"],mgr:["Manager","Direttore"],snitch:["Informant","Informatore"],nonna:["Nonna","Nonna"]};
function say(who,text,dur){if(!R)return;const line={who,text:Array.isArray(text)?N(text):text,t:dur||Math.max(2.8,(Array.isArray(text)?N(text):text).length*.055)};R.subs.push(line);if(who==="radio")SND.radio()}
function feed(txt){R.feed.unshift({t:3.5,txt});R.feed.length=Math.min(5,R.feed.length)}
function hitMark(kill,head){R.hm=.22;if(kill)R.hmK=.4;if(head)R.hmH=.3}
function dmgDir(from){const pp=posOf(P),a=Math.atan2(from[0]-pp[0],-(from[2]-pp[2]))-P.yaw;R.dirs.push({a,t:1.2})}
// ---------- the story: Don Dueck's errands ----------
const atP=(x,z,r)=>hyp(posOf(P)[0]-x,posOf(P)[2]-z)<r;
const inCar=()=>!!P.veh;
const misAlive=()=>R.mis.filter(e=>!e.dead&&!ET[e.k].civ&&!e.car).length+R.mis.filter(e=>!e.dead&&e.car).length;
function gang(k,x,z,o){const e=spawnE(k,x,z,{mis:1,hostile:1,...o});R.mis.push(e);return e}
const MIS=[
 {n:["Welcome to Porto Dueck","Benvenuto a Porto Dueck"],pay:[2000,30],sub:["Meet the Don","Conosci il Don"],start:"safe",
  steps:[
   {obj:["Get a car: walk up to one and press F","Prendi un'auto: avvicinati e premi F"],on(){say("vinny",["Cugino! You made it. The Don wants to see you up at the villa. Grab any car, nobody minds. Well... somebody minds.","Cugino! Ce l'hai fatta. Il Don ti vuole alla villa. Prendi un'auto qualsiasi, a nessuno importa. Beh... a qualcuno importa."],6)},done:()=>inCar()},
   {obj:["Drive up to Villa Dueck","Guida fino a Villa Dueck"],at:()=>[0,-203],done:()=>atP(0,-203,9)},
   {obj:["Walk in and talk to the Don (E)","Entra e parla con il Don (E)"],at:()=>W.donSpot,use:"don",done:()=>R.used&&atP(...W.donSpot,2.4),fin(){talkDon([["don",["So. My sister's boy. You have her eyes and, I hope, not her temper.","Dunque. Il figlio di mia sorella. Hai i suoi occhi e, spero, non il suo carattere."]],["don",["Porto Dueck is ours. Every café, every boat, every slice. But the Rossi family thinks it should be theirs.","Porto Dueck è nostra. Ogni caffè, ogni barca, ogni fetta. Ma la famiglia Rossi pensa che debba essere loro."]],["don",["Come back when you're rested. There's work.","Torna quando ti sei riposato. C'è lavoro."]]])}}]},
 {n:["Protection","Il Pizzo"],pay:[3500,60],sub:["Three shops, one problem","Tre negozi, un problema"],start:"don",
  steps:[
   {obj:["Collect from Bar Centrale (go inside, E at the counter)","Riscuoti al Bar Centrale (entra, E al bancone)"],on(){give("bp",48);say("don",["Take this breadstick. It shoots. Collect what the shops owe us, politely.","Prendi questo grissino. Spara. Riscuoti quello che i negozi ci devono, con educazione."],5)},at:()=>[79,-141],use:1,done:()=>R.used&&atP(79,-141,3)},
   {obj:["Collect from the Sartoria Elegante","Riscuoti alla Sartoria Elegante"],on(){feed("+ "+L("envelope","busta"))},at:()=>[-61.6,-105],use:1,done:()=>R.used&&atP(-61.6,-105,3)},
   {obj:["Collect from the Lido on the beach","Riscuoti al Lido sulla spiaggia"],on(){feed("+ "+L("envelope","busta"))},at:()=>[-226.6,-5],done:()=>atP(-226.6,-5,30)},
   {obj:["The Rossi got there first. Deal with them.","I Rossi sono arrivati prima. Occupatene."],on(){for(let i=0;i<4;i++)gang(i%3?"rossi":"rossiS",-222+rr(-5,5),-5+rr(-12,12));say("vinny",["Those are Rossi boys! Careful, cugino!","Sono uomini dei Rossi! Attento, cugino!"])},done:()=>misAlive()===0},
   {obj:["Take the envelope to the Don","Porta la busta al Don"],at:()=>W.donSpot,use:"don",done:()=>R.used&&atP(...W.donSpot,2.4),fin(){talkDon([["don",["The Rossi, in OUR shops. They want a war. Fine. Wars are expensive, and I am very, very rich.","I Rossi, nei NOSTRI negozi. Vogliono la guerra. Bene. Le guerre costano, e io sono molto, molto ricco."]]])}}]},
 {n:["Hot Wheels","Ruote che scottano"],pay:[5000,90],sub:["Steal the Saetta","Ruba la Saetta"],start:"don",
  steps:[
   {obj:["Steal Rossi's red Saetta from his car lot","Ruba la Saetta rossa dal parcheggio dei Rossi"],on(){say("don",["Rossi's son drives a red Saetta. He loves it more than his mother. Bring it to the Carrozzeria.","Il figlio di Rossi guida una Saetta rossa. La ama più di sua madre. Portala alla Carrozzeria."],5);
     const c=newCar("sport",153,104,0,{col:"#d81a1a",keep:1,mis:1});R.misCar=c;for(let i=0;i<3;i++){const e=gang(i?"rossi":"rossiS",150+i*4,98,{guard:1,hostile:0});e.home=[e.p[0],e.p[2]]}},at:()=>R.misCar&&[R.misCar.p[0],R.misCar.p[2]],done:()=>P.veh===R.misCar,
    tick(){if(R.misCar&&R.misCar.dead)fail(L("The Saetta was wrecked","La Saetta è distrutta"));if(atP(153,104,22))for(const e of R.mis)e.hostile=1}},
   {obj:["Rossi called the police on you! Lose them","Rossi ti ha denunciato! Semina la polizia"],on(){R.want=Math.max(R.want,2);R.lost=0;SND.siren1();say("radio",["All units: red Saetta, stolen, heading out of the industrial zone.","A tutte le unità: Saetta rossa, rubata, in uscita dalla zona industriale."])},done:()=>R.want<=0,tick(){if(R.misCar.dead)fail(L("The Saetta was wrecked","La Saetta è distrutta"))}},
   {obj:["Bring the Saetta into the Carrozzeria","Porta la Saetta nella Carrozzeria"],at:()=>[-159,60],done:()=>P.veh===R.misCar&&atP(-159,60,5)&&Math.abs(R.misCar.spd)<3,tick(){if(R.misCar.dead)fail(L("The Saetta was wrecked","La Saetta è distrutta"))},
    fin(){say("vinny",["Madonna, what a car. The Don will have it painted green by tonight.","Madonna, che macchina. Il Don la farà verniciare di verde entro stasera."]);R.misCar.keep=0;R.misCar.mine=1}}]},
 {n:["The Warehouse","Il Magazzino"],pay:[7000,120],sub:["Take Rossi's ledger","Prendi il registro dei Rossi"],start:"don",
  steps:[
   {obj:["Go to the Rossi warehouse at the docks","Vai al magazzino dei Rossi al porto"],on(){say("don",["Rossi keeps a little book. Every cop he pays, every boat he owns. I want that book.","Rossi tiene un libretto. Ogni poliziotto che paga, ogni barca che possiede. Voglio quel libretto."],5);
     for(let i=0;i<9;i++){const e=gang(i%3===2?"rossiS":"rossi",W.whIn[0]+rr(-15,15),W.whIn[1]+rr(-9,9),{guard:1,hostile:0});e.home=[e.p[0],e.p[2]]}for(let i=0;i<3;i++){const e=gang("rossi",rr(-25,25),134,{guard:1,hostile:0});e.home=[e.p[0],e.p[2]]}},
    at:()=>[0,137],done:()=>atP(0,140,30),fin(){for(const e of R.mis)e.hostile=1}},
   {obj:["Take out the Rossi guards","Elimina le guardie dei Rossi"],done:()=>misAlive()===0},
   {obj:["Grab the ledger (E)","Prendi il registro (E)"],at:()=>W.ledger,use:1,done:()=>R.used&&atP(...W.ledger,2.5)},
   {obj:["The harbour police heard everything. Lose them","La polizia del porto ha sentito tutto. Seminali"],on(){R.want=Math.max(R.want,2);R.lost=0;SND.siren1()},done:()=>R.want<=0,fin(){say("don",["(on the phone) Good. Bring it to me tomorrow. Tonight, you celebrate.","(al telefono) Bene. Portamelo domani. Stasera festeggia."])}}]},
 {n:["The Informant","L'Informatore"],pay:[9000,150],sub:["Chase him down","Inseguilo"],start:"don",
  steps:[
   {obj:["Get to Club Rosso","Vai al Club Rosso"],on(){say("don",["The ledger says one of OUR waiters talks to Rossi. He's at Club Rosso right now. He will not be a waiter much longer.","Il registro dice che uno dei NOSTRI camerieri parla con Rossi. È al Club Rosso adesso. Non farà il cameriere ancora per molto."],6)},at:()=>[76,46],done:()=>atP(76,46,35)},
   {obj:["He's running! Stop his car","Scappa! Ferma la sua auto"],on(){const c=spawnFlee();R.misCar=c;say("snitch",["Not today, Dueck!","Non oggi, Dueck!"])},at:()=>R.misCar&&!R.misCar.dead&&[R.misCar.p[0],R.misCar.p[2]],
    done:()=>R.misCar.dead||!R.misCar.driver||R.misCar.hp<R.misCar.max*.3,tick(){const c=R.misCar;if(hyp(c.p[0]-posOf(P)[0],c.p[2]-posOf(P)[2])>260)fail(L("He got away","È scappato"))}},
   {obj:["He's on foot! Get him","È a piedi! Prendilo"],on(){const c=R.misCar,s=R.snitch;if(s.car){s.car=null;c.driver=null;const r=rgtC(c);s.p=[c.p[0]-r[0]*2,c.p[1],c.p[2]-r[1]*2];c.ai=null}s.flee=999;s.from=[posOf(P)[0],posOf(P)[2]]},
    at:()=>R.snitch&&!R.snitch.dead&&[R.snitch.p[0],R.snitch.p[2]],done:()=>R.snitch.dead,tick(){const s=R.snitch;s.from=[posOf(P)[0],posOf(P)[2]];s.flee=999;if(hyp(s.p[0]-posOf(P)[0],s.p[2]-posOf(P)[2])>200)fail(L("He got away","È scappato"))}}]},
 {n:["Casino Night","Notte al Casinò"],pay:[12000,200],sub:["A meeting goes wrong","Un incontro va storto"],start:"don",
  steps:[
   {obj:["Meet the manager in the casino's back office","Incontra il direttore nell'ufficio del casinò"],on(){say("don",["The Lucky Dueck makes us a fortune. The manager is nervous. Go and hold his hand.","Il Lucky Dueck ci fa guadagnare una fortuna. Il direttore è nervoso. Vai a tenergli la mano."],5);const m=spawnE("vinny",W.office[0],W.office[1]-.8,{mis:1});m.lc=["#2a2a32","#2a2a32","#e8c0a0","#d8b048","none"].map(hx);R.mgr=m},
    at:()=>W.office,use:1,done:()=>R.used&&atP(...W.office,2.6),fin(){say("mgr",["They called. The Rossi. They said tonight they take the casino. They said—","Hanno chiamato. I Rossi. Hanno detto che stanotte si prendono il casinò. Hanno detto—"]);say("vinny",["(radio) Cugino! Three cars outside the casino! Get ready!","(radio) Cugino! Tre auto fuori dal casinò! Preparati!"])}},
   {obj:["Hold the casino: wave 1","Difendi il casinò: ondata 1"],on(){R.noCops=1;for(let i=0;i<5;i++)gang(i%3===2?"rossiS":"rossi",80+rr(-10,10),-55+rr(-4,4))},done:()=>misAlive()===0},
   {obj:["Hold the casino: wave 2","Difendi il casinò: ondata 2"],on(){for(let i=0;i<7;i++)gang(i%3===2?"rossiS":"rossi",80+rr(-14,14),-52+rr(-4,4));give("ps",24);feed(L("Vinny left you a Pepper Shaker","Vinny ti ha lasciato uno Spargipepe"))},done:()=>misAlive()===0,fin(){R.noCops=0;if(R.mgr)R.mgr.gone=1}}]},
 {n:["The Heist","Il Colpo"],pay:[25000,400],sub:["Banca Dueck's vault","Il caveau della Banca Dueck"],start:"don",
  steps:[
   {obj:["Go into Banca Dueck","Entra nella Banca Dueck"],on(){say("don",["Rossi keeps his money in OUR bank, because he thinks we'd never rob ourselves. He is right. You will.","Rossi tiene i soldi nella NOSTRA banca, perché pensa che non ci derubiamo da soli. Ha ragione. Lo farai tu."],6);P.arm=100;feed(L("+ Armour from the Don","+ Giubbotto dal Don"));
     for(const[x,z]of[[57,-8],[57,8],[72,-12],[72,12]]){const e=gang("guard",x,z,{guard:1,hostile:0});e.home=[e.p[0],e.p[2]]}},at:()=>[47,0],done:()=>atP(...W.bankIn,6)},
   {obj:["Crack the vault: hold E","Apri il caveau: tieni premuto E"],at:()=>W.vault,hold:10,done:()=>R.holdDone,tick(){if(R.holdT>.3&&!R.alarm){R.alarm=1;for(const e of R.mis)e.hostile=1;R.want=Math.max(R.want,3);R.lost=0;SND.siren1();say("radio",["Alarm at Banca Dueck! All units!","Allarme alla Banca Dueck! Tutte le unità!"])}}},
   {obj:["Get to the getaway van outside","Sali sul furgone per la fuga"],on(){payOut(payOf(4000,60));feed(L("The vault is open!","Il caveau è aperto!"));R.misCar=newCar("van",43,-24,Math.PI,{col:"#e8e4dc",keep:1,mis:1})},at:()=>R.misCar&&[R.misCar.p[0],R.misCar.p[2]],done:()=>P.veh===R.misCar,tick(){if(R.misCar.dead)fail(L("The van was destroyed","Il furgone è distrutto"))}},
   {obj:["Get the van to the Carrozzeria for a new coat of paint","Porta il furgone in Carrozzeria per una nuova vernice"],at:()=>[-159,60],done:()=>P.veh===R.misCar&&atP(-159,60,5)&&Math.abs(R.misCar.spd)<3,tick(){if(R.misCar.dead)fail(L("The van was destroyed","Il furgone è distrutto"))},fin(){R.want=0;R.misCar.col=hexc("#2f8a4a");R.misCar.keep=0;R.misCar.mine=1;SND.spray()}}]},
 {n:["The Head of the Rossi","Il Capo dei Rossi"],pay:[40000,600],sub:["End the war","Finisci la guerra"],start:"don",
  steps:[
   {obj:["Go to Villa Rossi, on the east hill","Vai a Villa Rossi, sulla collina a est"],on(){say("don",["Rossi is in his villa with every man he has left. Go. And nephew... come back.","Rossi è nella sua villa con tutti gli uomini che gli restano. Vai. E nipote... torna."],5);give("tb",120);feed(L("+ Tomato Blaster","+ Lanciapomodori"))
     for(let i=0;i<12;i++){const e=gang(i%3===2?"rossiS":"rossi",rr(218,262),rr(-166,-104),{guard:1,hostile:0});e.home=[e.p[0],e.p[2]]}const b=gang("capo",W.rossiIn[0]+6,W.rossiIn[1],{guard:1,hostile:0});b.home=[b.p[0],b.p[2]];R.boss=b},
    at:()=>W.rossiGate,done:()=>atP(...W.rossiGate,26),fin(){for(const e of R.mis)e.hostile=1;R.noCops=1;say("capo",["DUECK! You send a BOY? Kill him!","DUECK! Mandi un RAGAZZO? Uccidetelo!"])}},
   {obj:["Kill Don Rossi","Uccidi Don Rossi"],at:()=>R.boss&&!R.boss.dead&&[R.boss.p[0],R.boss.p[2]],done:()=>R.boss.dead,tick(){if(R.boss.hp<R.boss.max*.5&&!R.bossHalf){R.bossHalf=1;R.boss.hold=0;for(let i=0;i<4;i++)gang("rossi",R.boss.p[0]+rr(-6,6),R.boss.p[2]+rr(-6,6))}}},
   {obj:["Go home to Villa Dueck","Torna a Villa Dueck"],on(){R.noCops=0;say("vinny",["It's over. It's really over. Come home, cugino.","È finita. È davvero finita. Torna a casa, cugino."])},at:()=>W.donSpot,use:"don",done:()=>R.used&&atP(...W.donSpot,2.4),
    fin(){talkDon([["don",["Porto Dueck has one family now. Ours. You did this.","Porto Dueck ha una sola famiglia adesso. La nostra. L'hai fatto tu."]],["don",["Sit. Eat. Tomorrow the city is yours to walk. Every street, every café... every slice.","Siediti. Mangia. Domani la città è tua. Ogni strada, ogni caffè... ogni fetta."]]])}}]}];
function give(w,am){if(!P.w.includes(w)){P.w.push(w);P.w.sort((a,b)=>GUNS.indexOf(a)-GUNS.indexOf(b))}P.am[w].res+=am;if(P.am[w].mag===0){const n=Math.min(WP[w].mag,P.am[w].res);P.am[w].mag=n;P.am[w].res-=n}saveAmmo();P.wi=P.w.indexOf(w)}
function spawnFlee(){const s=spawnE("snitch",76,45,{mis:1});R.snitch=s;R.mis.push(s);const c=newCar("sedan",80,40+LO,Math.PI/2,{col:"#c8a040",keep:1,mis:1});c.driver=s;s.car=c;c.ai={a:4,s:3,d:0,wps:[],cruise:20,mode:"traffic",flee:1};const E=entryPt(4,3,0);c.ai.wps.push([E[0],E[1],2]);c.hp=c.max=200;return c}
// the Don's office: the camera looks at him while he speaks
function talkDon(lines){let t=0;for(const[w,l]of lines){say(w,l);t+=Math.max(2.8,N(l).length*.055)}const d=W.don;R.cam={eye:[d[0]+2.2,Y0+1.9,d[1]+3.6],at:[d[0],Y0+1.55,d[1]],t,noMe:1};}
function startMission(i){const m=MIS[i];R.m=m;R.mi=i;R.si=-1;R.mis=[];R.misCar=null;R.boss=null;R.snitch=null;R.alarm=0;R.holdT=0;R.holdDone=0;R.bossHalf=0;R.noCops=0;R.misStart=R.T;nextStep();R.toast={text:N(m.n).toUpperCase(),t:3}}
function nextStep(){const m=R.m;if(!m)return;const prev=m.steps[R.si];if(prev&&prev.fin)prev.fin();R.si++;R.used=0;R.holdDone=0;R.holdT=0;
  if(R.si>=m.steps.length){missionDone();return}const s=m.steps[R.si];R.obj=N(s.obj);if(s.on)s.on();SND.pick()}
function stepMission(dt){if(!R.m)return;const s=R.m.steps[R.si];if(!s)return;const at=s.at&&s.at();R.marker=at||null;
  if(s.hold){const ok=atP(...s.at(),2.6)&&!P.veh&&K.e;if(ok){R.holdT+=dt;if(R.holdT>=s.hold)R.holdDone=1}R.holdP=R.holdT/s.hold}else R.holdP=0;
  if(s.tick)s.tick(dt);if(!R.m)return;if(s.done()){R.used=0;nextStep()}R.used=0}
function missionDone(){const i=R.mi,m=MIS[i],z=famS(),first=z.st<=i,pay=payOut(payOf(m.pay[0],m.pay[1])*(first?1:.35),true);if(first)z.st=i+1;z.done[i]=1;R.m=null;R.marker=null;R.obj="";R.mis.forEach(e=>{e.mis=0;e.keep=0});R.mis=[];R.noCops=0;
  if(typeof coinRain==="function")try{coinRain(20)}catch(e){}SND.win();R.big={t:5,a:L("MISSION PASSED","MISSIONE COMPIUTA"),b:"+"+fmt(pay)+" Duecks"};saveAmmo();if(typeof save==="function")save(true)}
function fail(why){if(!R.m)return;R.m=null;R.marker=null;R.obj="";for(const e of R.mis){e.mis=0;if(!e.dead&&e.team==="en"&&hyp(e.p[0]-posOf(P)[0],e.p[2]-posOf(P)[2])>40)e.gone=1}R.mis=[];R.noCops=0;R.cam=null;if(R.misCar)R.misCar.keep=0;R.big={t:4,a:L("MISSION FAILED","MISSIONE FALLITA"),b:why||"",bad:1};SND.hurt()}
// ---------- side jobs: pizza delivery ----------
const ADDR=()=>{const b=pick(W.pw),k=Math.floor(Math.random()*4),a=b.c[k],c=b.c[(k+1)%4],t=rr(.2,.8);return[lerp(a[0],c[0],t),lerp(a[1],c[1],t)]};
function startDelivery(){const c=newCar("small",-83,-44.4+0,-Math.PI/2,{col:"#e8c040",keep:1});c.p=[-83,0,-40+LO];c.yaw=Math.PI/2;R.job={k:"pizza",n:0,left:3,car:c,t:0};nextDrop();R.toast={text:L("Pizza delivery! Take the yellow Piccola outside","Consegna pizze! Prendi la Piccola gialla qui fuori"),t:3}}
function nextDrop(){const j=R.job;let p;for(let k=0;k<20;k++){p=ADDR();const d=hyp(p[0]-posOf(P)[0],p[1]-posOf(P)[2]);if(d>120&&d<330)break}j.to=p;j.t=25+hyp(p[0]-posOf(P)[0],p[1]-posOf(P)[2])/9;R.marker=p;R.markC=[1,.5,.15];R.obj=L(`Deliver the pizza (${3-j.left+1}/3)`,`Consegna la pizza (${3-j.left+1}/3)`)}
function stepJob(dt){const j=R.job;if(!j)return;if(j.k==="pizza"){j.t-=dt;R.marker=j.to;if(j.car.dead){endJob(L("The delivery car is wrecked","L'auto delle consegne è distrutta"));return}
  if(atP(j.to[0],j.to[1],5)&&Math.abs(P.veh?P.veh.spd:0)<4){const tip=Math.max(0,j.t),v=payOut(payOf(250,5)+Math.round(payOf(10,.2)*tip));feed("🍕 +"+fmt(v)+" Duecks");SND.coin();j.n++;j.left--;famS().deliv++;if(j.left<=0){payOut(payOf(500,8),true);endJob(null,1)}else nextDrop()}
  else if(j.t<=0)endJob(L("Too slow! The pizza went cold","Troppo lento! La pizza si è raffreddata"))}}
function endJob(why,win){const j=R.job;R.job=null;R.marker=null;R.markC=null;R.obj="";if(j&&j.car)j.car.keep=0;if(win){R.big={t:4,a:L("DELIVERIES DONE","CONSEGNE FATTE"),b:L("Nonna would be proud","La Nonna sarebbe fiera")};SND.win()}else{R.big={t:3.5,a:L("JOB OVER","LAVORO FINITO"),b:why||"",bad:1}}}
// ---------- the interact key: shops and places ----------
function spotNear(){const pp=posOf(P);let best=null,bd=1e9;for(const s of W.spots){const d=hyp(s.x-pp[0],s.z-pp[2]);if(d<s.r&&d<bd&&Math.abs(pp[1]-Y0)<2.5){if(s.car&&!P.veh)continue;if(!s.car&&P.veh)continue;bd=d;best=s}}return best}
function interact(){R.used=1;const s=spotNear();if(!s){const a=actNear();if(a){if(a.k==="race")startRace(a.r.i);else startRampage(a.r.i)}else xUse();return}const step=R.m&&R.m.steps[R.si];if(step&&(step.use||step.hold)&&step.at&&atP(...step.at(),3))return;
  if(s.k==="don"){if(R.m){R.toast={text:L("Finish what you're doing first","Prima finisci quello che stai facendo"),t:2};return}const z=famS();if(z.st>=MIS.length){talkDon([["don",["Nephew! Sit, eat. The city is quiet thanks to you.","Nipote! Siediti, mangia. La città è tranquilla grazie a te."]]]);return}
    if(z.st===0){startMission(0);R.si=1;nextStep();return}shopUI("don");return}
  shopUI(s.k,s)}
// ---------- more sounds: sirens, horns, crashes, the radio ----------
Object.assign(SND,{
  siren1(){for(let i=0;i<4;i++){tone(760,.28,"square",.05,i*.56,0);tone(1000,.28,"square",.05,i*.56+.28)}},
  horn(d=0){const v=.12/(1+d*.05);tone(392,.35,"square",v);tone(494,.35,"square",v*.8)},
  crash(v){noise(.4,800,.6,Math.min(.6,v*.03));tone(90,.3,"sine",Math.min(.5,v*.025),0,40)},skid(){if(Math.random()<.15)noise(.18,2600,3,.04,"bandpass")},
  thud(){noise(.15,500,1,.35);tone(120,.12,"sine",.3,0,60)},coin(){tone(1320,.07,"triangle",.12);tone(1760,.1,"triangle",.1,.06)},
  win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,"triangle",.14,i*.09))},alarm(){for(let i=0;i<6;i++)tone(i%2?900:700,.2,"square",.05,i*.2)},
  spray(){noise(1.2,4000,.5,.15,"highpass")},door(){noise(.12,400,1,.2)}});
// the car radio: two stations, made of notes
const STATIONS=[["Radio Nonna","Radio Nonna"],["Tarantella FM","Tarantella FM"],["Dueck Disco","Dueck Disco"]];
let radT=null,radI=0;
function radioOn(k){radioOff();if(!k||S.mute)return;R.radio=k;const a=ac();if(!a)return;let i=0;
  const SC=[0,2,4,5,7,9,11,12],tar=[[0,4,7,4],[2,5,9,5],[4,7,11,7],[0,4,7,12]],dis=[0,0,7,0,5,0,3,5];
  const go=()=>{if(R&&R.radio===k&&P&&P.veh){const b=k===1?SONG:null;
    if(k===1){const[n,bt]=SONG[i%SONG.length],f=440*Math.pow(2,(n-69)/12),d=bt*60/84;tone(f,Math.min(2,d*1.5),"sine",.05);tone(f/2,d,"triangle",.02);i++;radT=setTimeout(go,d*1000)}
    else if(k===2){const ch=tar[Math.floor(i/6)%4],n=57+ch[i%4],f=440*Math.pow(2,(n-69)/12);tone(f,.16,"triangle",.045);if(i%3===0)tone(f/2,.2,"sine",.05);if(i%6===0)noise(.05,3000,1,.04,"highpass");i++;radT=setTimeout(go,150)}
    else{const n=45+dis[i%8],f=440*Math.pow(2,(n-69)/12);tone(f,.18,"sawtooth",.035);if(i%2===0)tone(55,.12,"sine",.12,0,40);if(i%2===1)noise(.04,6000,1,.03,"highpass");if(i%8===4)tone(440*Math.pow(2,(64+SC[Math.floor(i/8)%8]-69)/12),.4,"square",.02);i++;radT=setTimeout(go,240)}}};go()}
function radioOff(){clearTimeout(radT);radT=null}
// ---------- shops and places (a panel over the game) ----------
const uiEl=()=>$("famui");
function ui(html){const e=uiEl();e.innerHTML=html;e.className="dcui on"+(st==="menu"||st==="load"?" poster":"")}
function hideUI(){const e=uiEl();e.className="dcui";e.innerHTML=""}
let shopK=null,shopS=null;
function shopUI(k,s){shopK=k;shopS=s;if(st==="play"){st="shop";K={};MB=[0,0];unlock()}const z=famS(),money=`<p class="fmcash">${L("You have","Hai")} <b>${fmt(S.d)}</b> Duecks</p>`,btn=(a,t,sub,dis)=>`<button data-sh="${a}" ${dis?"disabled":""}><b>${t}</b>${sub?`<small>${sub}</small>`:""}</button>`;
  let h=shopX(k,s,money,btn)||"";
  if(k==="don"){const next=z.st;h=`<h2>Don <i>Dueck</i></h2><p>${next<MIS.length?L("The family has work for you.","La famiglia ha del lavoro per te."):""}</p><div class="nsrlv codlv">${MIS.map((m,i)=>`<button data-mis="${i}" ${i>next?"disabled":""}${i===next?" data-go=1":""}><b>${i+1}. ${N(m.n)}${z.done[i]?" ✓":i>next?" 🔒":""}</b><small>${N(m.sub)}</small><em>${fmt(payOf(m.pay[0],m.pay[1])*(z.done[i]?.35:1))}</em></button>`).join("")}</div>`}
  else if(k==="guns"){h=`<h2>Armeria <i>Dueck</i></h2>${money}<div class="codguns">${GUNS.slice(1).map(w=>{const d=WP[w],own=P.w.includes(w),pr=priceOf(own?d.amc:d.cost);return`<button data-gun="${w}" ${S.d<pr?"disabled":""}><b>${N(d.n)}${own?" ✓":""}</b><small>${own?L(`Ammo +${d.mag*3}`,`Munizioni +${d.mag*3}`):L(`dmg ${d.d}${d.p>1?"×"+d.p:""} · ${d.rpm} rpm`,`danno ${d.d}${d.p>1?"×"+d.p:""} · ${d.rpm} rpm`)}${d.car?" · "+L("works from a car","anche dall'auto"):""}</small><em>${fmt(pr)}</em></button>`}).join("")}
    <button data-sh="arm" ${S.d<priceOf([400,30])||P.arm>=100?"disabled":""}><b>${L("Body armour","Giubbotto antiproiettile")}</b><small>${L("soaks up bullets","assorbe i proiettili")}</small><em>${fmt(priceOf([400,30]))}</em></button></div>`}
  else if(k==="tailor"||k==="ward"){const shop=k==="tailor";h=`<h2>${shop?"Sartoria <i>Elegante</i>":L("Your <i>wardrobe</i>","Il tuo <i>armadio</i>")}</h2>${shop?money:""}<div class="codguns">${FITS.map((f,i)=>{const own=z.fits.includes(i),pr=priceOf(f.cost);if(!shop&&!own)return"";return`<button data-fit="${i}" class="${z.fit===i?"on":""}" ${!own&&S.d<pr?"disabled":""}><b>${N(f.n)}</b><small>${own?(z.fit===i?L("wearing","indossato"):L("owned: put it on","tuo: indossalo")):fmt(pr)+" Duecks"}</small></button>`}).join("")}</div>`}
  else if(k==="pizza"){h=`<h2>Pizzeria <i>Da Dueck</i></h2>${money}<div class="dcbtns">${btn("eat",L("A slice","Un trancio"),L("back to full health","salute piena")+" · "+fmt(priceOf([20,1])),S.d<priceOf([20,1]))}${btn("deliv",L("Deliver pizzas","Consegna pizze"),R.job||R.m?L("finish what you're doing first","prima finisci quello che stai facendo"):L(`3 drops across town, paid per pizza · done ${z.deliv}`,`3 consegne in città, pagate a pizza · fatte ${z.deliv}`),!!(R.job||R.m))}</div>`}
  else if(k==="cafe"){const pr=priceOf([30,1.5]);h=`<h2>${s&&s.n?N(s.n):"Bar"}</h2>${money}<div class="dcbtns">${btn("esp",L("Espresso","Espresso"),L("run and drive faster for a minute","corri e guida più veloce per un minuto")+" · "+fmt(pr),S.d<pr)}</div>`}
  else if(k==="bed"){h=`<h2>${L("Your <i>bed</i>","Il tuo <i>letto</i>")}</h2><p>${L("Sleeping saves the game and heals you. Choose when to wake up:","Dormire salva la partita e ti cura. Scegli quando svegliarti:")}</p><div class="dcbtns">${[L("Morning","Mattina"),L("Sunset","Tramonto"),L("Night","Notte")].map((t,i)=>btn("tod"+i,t,i===z.tod?L("now","adesso"):"")).join("")}</div>`}
  else if(k==="locker"){const n=P.w.filter(w=>w!=="fist");h=`<h2>${L("Gun <i>locker</i>","Armadietto <i>armi</i>")}</h2><p>${n.length?L("Your guns, cleaned and loaded.","Le tue armi, pulite e cariche."):L("Empty. Buy guns at the Armeria Dueck.","Vuoto. Compra armi all'Armeria Dueck.")}</p><div class="dcbtns">${n.length?btn("refill",L("Top up every gun","Ricarica tutte le armi"),fmt(priceOf([200,15]))+" Duecks",S.d<priceOf([200,15])):""}</div>`}
  else if(k==="slots"){const bets=[priceOf([20,1]),priceOf([200,10]),priceOf([2000,100])];h=`<h2>${L("Slot <i>machine</i>","Slot <i>machine</i>")}</h2>${money}<div class="fmreels" id="fmReels">${(R.reels||["🍋","🍒","🍕"]).map(x=>`<span>${x}</span>`).join("")}</div><p class="fmres">${R.slotMsg||L("Three of a kind pays big. Two cherries pay back.","Tre uguali pagano tanto. Due ciliegie restituiscono.")}</p><div class="dcbtns">${bets.map((b,i)=>btn("spin"+i,L("Spin","Gira")+" "+fmt(b),"",S.d<b)).join("")}</div>`}
  else if(k==="roul"){const bets=[priceOf([50,2]),priceOf([500,25])];h=`<h2>${L("Roulette","Roulette")}</h2>${money}<p class="fmres">${R.rouMsg||L("Red or black pays double. Zero pays 36 times.","Rosso o nero paga il doppio. Lo zero paga 36 volte.")}</p><div class="dcbtns">${bets.map((b,i)=>btn("rr"+i,L("Red","Rosso")+" "+fmt(b),"",S.d<b)+btn("rb"+i,L("Black","Nero")+" "+fmt(b),"",S.d<b)+btn("rz"+i,"0 · "+fmt(b),"",S.d<b)).join("")}</div>`}
  else if(k==="cash"){h=`<h2>${L("Cashier","Cassa")}</h2><p>${L(`Casino tonight: ${(R.casNet||0)<0?"-":"+"}${fmt(Math.abs(R.casNet||0))} Duecks.`,`Casinò stasera: ${(R.casNet||0)<0?"-":"+"}${fmt(Math.abs(R.casNet||0))} Dueck.`)}</p>`}
  else if(k==="fine"){const pr=priceOf([500,40]),st_=Math.ceil(R.want);h=`<h2>Questura</h2>${money}<p>${st_?L("The sergeant looks at you, then at your wallet.","Il sergente guarda te, poi il tuo portafoglio."):L("Nothing to pay. You're clean, for now.","Niente da pagare. Sei pulito, per ora.")}</p><div class="dcbtns">${st_?btn("fine",L("Make the stars go away","Fai sparire le stelle"),fmt(pr*st_)+" Duecks",S.d<pr*st_||st_>2):""}</div>${st_>2?`<p class="dchint">${L("Too hot to fix with money. Lose them first.","Troppo caldo per i soldi. Prima seminali.")}</p>`:""}`}
  else if(k==="spray"){const pr=priceOf([300,20]);h=`<h2>Carrozzeria <i>Veloce</i></h2>${money}<p>${L("New paint, a fixed engine, and the police won't know the car.","Vernice nuova, motore sistemato, e la polizia non riconoscerà l'auto.")}</p><div class="dcbtns">${btn("spray",L("Respray and repair","Rivernicia e ripara"),fmt(pr)+" Duecks",S.d<pr)}</div>`}
  else if(k==="candle"){const pr=priceOf([10,.5]);h=`<h2>${L("San Dueck","San Dueck")}</h2><p>${L("A quiet church. Light a candle for Nonna.","Una chiesa silenziosa. Accendi una candela per la Nonna.")}</p><div class="dcbtns">${btn("candle",L("Light a candle","Accendi una candela"),L("heals you","ti cura")+" · "+fmt(pr),S.d<pr)}</div>`}
  else if(k==="dinner"){h=`<h2>${L("Family <i>dinner</i>","Cena di <i>famiglia</i>")}</h2><p>${L("Lasagne, roast lamb, too much wine and the Don's stories. Eat until you can't move.","Lasagne, agnello arrosto, troppo vino e le storie del Don. Mangia finché non ti muovi più.")}</p><div class="dcbtns">${btn("feast",L("Sit down and eat","Siediti e mangia"),L("full health and armour, free","salute e giubbotto al massimo, gratis"))}</div>`}
  else if(k==="nonna"){h=`<h2>${L("Nonna's <i>kitchen</i>","La cucina della <i>Nonna</i>")}</h2><p>${L("“You're too thin! Sit. Eat.”","«Sei troppo magro! Siediti. Mangia.»")}</p><div class="dcbtns">${btn("nonna",L("A plate of Nonna's meatballs","Un piatto di polpette della Nonna"),L("full health, free · run faster for a minute","salute piena, gratis · corri più veloce per un minuto"))}</div>`}
  else if(k==="piano"){h=`<h2>${L("The <i>piano</i>","Il <i>pianoforte</i>")}</h2><p>${L("A grand piano nobody in the family can really play.","Un pianoforte a coda che nessuno in famiglia sa suonare davvero.")}</p><div class="dcbtns">${btn("piano",L("Play a tune","Suona una melodia"),"")}</div>`}
  else if(k==="pool"||k==="arcade"){const pool=k==="pool",bets=pool?[0]:[priceOf([50,2]),priceOf([500,25])],g=R.mg;
    h=`<h2>${pool?L("Pool with <i>Vinny</i>","Biliardo con <i>Vinny</i>"):"Colpo <i>Grosso</i>"}</h2>${pool?"":money}<p>${pool?L("Stop the cue in the green to sink the black. Vinny pays if you win.","Ferma la stecca nel verde per mandare in buca la nera. Se vinci, Vinny paga."):L("Stop the needle in the middle. Bang in the centre pays 5×, green pays 2×, close gives your money back.","Ferma la lancetta al centro. Centro pieno paga 5×, verde paga 2×, vicino ti ridà i soldi.")}</p>
    ${mgHTML(R.mgMsg)}<div class="dcbtns">${g&&!g.done?`<button class="big" data-sh="mgstop" data-go=1><b>${L("STOP!","STOP!")}</b><small>${L("(or press Enter)","(o premi Invio)")}</small></button>`:bets.map((b,i)=>btn("mg"+i,pool?L("Break","Spacca"):L("Play","Gioca")+" "+fmt(b),"",S.d<b)).join("")}</div>`}
  else if(k==="gym"){const lv=z.gym||0,pr=priceOf([1500*(lv+1),120*(lv+1)]);h=`<h2>Palestra <i>Ercole</i></h2>${money}<p>${L(`Strength ${lv}/5: you take ${lv*6}% less damage and punch ${lv*25}% harder.`,`Forza ${lv}/5: subisci il ${lv*6}% di danni in meno e colpisci il ${lv*25}% più forte.`)}</p><div class="dcbtns">${lv<5?btn("train",L("Train with the coach","Allenati con l'istruttore"),L(`strength ${lv+1}/5 · `,`forza ${lv+1}/5 · `)+fmt(pr),S.d<pr):`<p>${L("You're as strong as the coach. Respect.","Sei forte quanto l'istruttore. Rispetto.")}</p>`}</div>`}
  else if(k==="barber"){h=`<h2>Barbiere <i>& Cappelli</i></h2>${money}<div class="codguns">${HATS.map((t,i)=>{const pr=priceOf(t[3]),on=(z.hat||null)===t[2];return`<button data-sh="hat${i}" class="${on?"on":""}" ${!on&&S.d<pr?"disabled":""}><b>${L(t[0],t[1])}</b><small>${on?L("now","adesso"):pr?fmt(pr)+" Duecks":L("free","gratis")}</small></button>`}).join("")}</div>`}
  else if(k==="alim"){const pr=priceOf([12,.6]),armed=!WP[curW()].melee,emp=R.rob&&R.rob[s&&s.i]>R.T;h=`<h2>Alimentari</h2>${money}<div class="dcbtns">${btn("panino",L("A panino","Un panino"),L("+50 health · ","+50 salute · ")+fmt(pr),S.d<pr||P.hp>=100)}${btn("rob",L("Rob the till","Rapina la cassa"),emp?L("it's empty, come back later","è vuota, torna più tardi"):armed?L("point your gun at the shopkeeper · 2 stars","punta l'arma al negoziante · 2 stelle"):L("you need a gun out","ti serve un'arma in mano"),!armed||emp||!!R.m)}</div>`}
  else if(k==="dealer"){h=`<h2>Concessionaria <i>Dueck</i></h2>${money}<p>${L("New cars, delivered outside. You can call the ones you own from your safehouse.","Auto nuove, consegnate fuori. Quelle che possiedi le chiami dal tuo rifugio.")}</p><div class="codguns">${CARSALE.map(([m,c])=>{const own=z.garage.includes(m),pr=own?priceOf([150,10]):priceOf(c),M=CM[m];return`<button data-sh="car_${m}" ${S.d<pr?"disabled":""}><b>${N(M.n)}${own?" ✓":""}</b><small>${own?L("yours: deliver another","tua: consegnane un'altra"):L(`top ${Math.round(M.top*3.6)} km/h`,`max ${Math.round(M.top*3.6)} km/h`)}</small><em>${fmt(pr)}</em></button>`}).join("")}</div>`}
  else if(k==="garage"){h=`<h2>${L("Your <i>cars</i>","Le tue <i>auto</i>")}</h2><p>${z.garage.length?L("Pick one and it'll be waiting at the kerb.","Scegline una e ti aspetterà sul marciapiede."):L("You don't own any cars yet. The Concessionaria Dueck sells them.","Non hai ancora auto. Le vende la Concessionaria Dueck.")}</p><div class="dcbtns">${z.garage.map(m=>btn("get_"+m,N(CM[m].n),"")).join("")}</div>`}
  else if(k==="agency"){let inc=0;for(const i of z.lots)inc+=payOf(LOTS[i].inc[0],LOTS[i].inc[1]);h=`<h2>Immobiliare <i>Dueck</i></h2>${money}<p>${L(`Buy a piece of the city. Your businesses pay you every minute you play: now ${fmt(inc)} a minute.`,`Compra un pezzo di città. Le tue attività ti pagano ogni minuto di gioco: ora ${fmt(inc)} al minuto.`)}</p><div class="codguns">${LOTS.map((t,i)=>{const own=z.lots.includes(i),pr=priceOf(t.cost);return`<button data-sh="lot${i}" ${own||S.d<pr?"disabled":""}><b>${N(t.n)}${own?" ✓":""}</b><small>+${fmt(payOf(t.inc[0],t.inc[1]))} ${L("a minute","al minuto")}</small><em>${own?L("yours","tua"):fmt(pr)}</em></button>`}).join("")}</div>`}
  ui(`<div class="dcp menu codp fmshop">${h}<div class="dcbtns"><button data-sh="close" data-go=1>← ${L("Back to the street","Torna in strada")} <small>(Esc)</small></button></div></div>`)}
function closeShop(){shopK=null;if(R){R.mg=null;R.mgMsg=""}hideUI();if(st==="shop"){st="play";lock();lastF=0}}
function shopAct(b){const z=famS(),a=b.dataset.sh;if(actX(a,b))return;
  if(b.dataset.mis!=null){closeShop();startMission(+b.dataset.mis);return}
  if(b.dataset.gun){const w=b.dataset.gun,d=WP[w],own=P.w.includes(w),pr=priceOf(own?d.amc:d.cost);if(!spend(pr))return;if(own){P.am[w].res+=d.mag*3}else give(w,d.mag*2);saveAmmo();SND.reload();shopUI(shopK,shopS);return}
  if(b.dataset.fit!=null){const i=+b.dataset.fit;if(!z.fits.includes(i)){if(!spend(priceOf(FITS[i].cost)))return;z.fits.push(i)}z.fit=i;SND.pick();shopUI(shopK,shopS);return}
  if(a==="close"){closeShop();return}
  if(a==="feast"){P.hp=100;P.arm=100;SND.pick();say("don",["Mangia, mangia! Family first.","Mangia, mangia! La famiglia prima di tutto."]);closeShop();return}
  if(a==="nonna"){P.hp=100;P.boost=Math.max(P.boost,60);SND.pick();say("nonna",["Good boy. Now take some for later.","Bravo ragazzo. Ora prendine un po' per dopo."]);closeShop();return}
  if(a==="piano"){playPiano();closeShop();R.toast={text:L("🎹 The family applauds. Politely.","🎹 La famiglia applaude. Educatamente."),t:3};return}
  if(a&&/^mg\d$/.test(a)){const pool=shopK==="pool",bet=pool?0:[priceOf([50,2]),priceOf([500,25])][+a[2]];if(bet&&!spend(bet))return;R.mgMsg="";mgStart(shopK,bet,pool?1.1:+a[2]?2.1:1.5);shopUI(shopK,shopS);return}
  if(a==="mgstop"){const r=mgStop();if(r==null)return;const g=R.mg;if(g.k==="pool"){if(r>=2&&!(R.poolT>R.T)){const v=payOut(payOf(150,8));R.poolT=R.T+45;R.mgMsg=L(`In! Vinny grumbles and pays you ${fmt(v)}.`,`Dentro! Vinny brontola e ti paga ${fmt(v)}.`);SND.win()}else R.mgMsg=r>=2?L("In! Vinny's out of money for now.","Dentro! Vinny per ora non ha più soldi."):L("Missed. Vinny laughs.","Mancata. Vinny ride.")}
    else{const win=Math.round(g.bet*[0,1,2,5][r]);if(win)earn(win);R.mgMsg=[L("Missed!","Mancato!"),L("Close: money back","Vicino: soldi restituiti"),L(`Green! You win ${fmt(win)}`,`Verde! Vinci ${fmt(win)}`),L(`BANG IN THE MIDDLE! You win ${fmt(win)}`,`CENTRO PIENO! Vinci ${fmt(win)}`)][r];if(r>=2){SND.win();z.wins++}else SND.click()}
    shopUI(shopK,shopS);return}
  if(a==="train"){const lv=z.gym||0,pr=priceOf([1500*(lv+1),120*(lv+1)]);if(lv<5&&spend(pr)){z.gym=lv+1;SND.win();R.big={t:3,a:L("Stronger!","Più forte!"),b:L(`Strength ${z.gym}/5`,`Forza ${z.gym}/5`)}}shopUI(shopK,shopS);return}
  if(a&&a.startsWith("hat")){const t=HATS[+a.slice(3)];if((z.hat||null)!==t[2]){if(!spend(priceOf(t[3])))return;z.hat=t[2];SND.pick()}shopUI(shopK,shopS);return}
  if(a==="panino"){if(spend(priceOf([12,.6]))){P.hp=Math.min(100,P.hp+50);SND.pick()}shopUI(shopK,shopS);return}
  if(a==="rob"){closeShop();robStore(shopS?shopS.i:0);return}
  if(a&&a.startsWith("car_")){const m=a.slice(4),own=z.garage.includes(m),pr=own?priceOf([150,10]):priceOf(CARSALE.find(c=>c[0]===m)[1]);if(!spend(pr))return;if(!own)z.garage.push(m);closeShop();spawnMine(m,-6,45.6,-Math.PI/2);SND.win();R.big={t:3,a:L("Enjoy your new car!","Goditi l'auto nuova!"),b:L("It's waiting outside","Ti aspetta fuori")};return}
  if(a&&a.startsWith("get_")){closeShop();spawnMine(a.slice(4),-125.6,-80,0);SND.click();R.toast={text:L("Your car is at the kerb","La tua auto è sul marciapiede"),t:2.5};return}
  if(a&&a.startsWith("lot")){const i=+a.slice(3);if(!z.lots.includes(i)&&spend(priceOf(LOTS[i].cost))){z.lots.push(i);SND.win();R.big={t:3.5,a:L("It's yours!","È tua!"),b:N(LOTS[i].n)+" · +"+fmt(payOf(LOTS[i].inc[0],LOTS[i].inc[1]))+" "+L("a minute","al minuto")}}shopUI(shopK,shopS);return}
  if(a==="arm"){if(spend(priceOf([400,30]))){P.arm=100;SND.pick()}shopUI(shopK,shopS);return}
  if(a==="eat"){if(spend(priceOf([20,1]))){P.hp=100;SND.pick()}shopUI(shopK,shopS);return}
  if(a==="deliv"){closeShop();startDelivery();return}
  if(a==="esp"){if(spend(priceOf([30,1.5]))){P.boost=60;feed("☕ "+L("Espresso! Faster for a minute","Espresso! Più veloce per un minuto"));SND.pick()}closeShop();return}
  if(a&&a.startsWith("tod")){const t=+a.slice(3);z.tod=t;P.hp=100;saveAmmo();if(typeof save==="function")save(true);closeShop();rebuild(true);R.toast={text:L("Game saved","Partita salvata"),t:2};return}
  if(a==="refill"){if(spend(priceOf([200,15]))){for(const w of P.w)if(w!=="fist"){P.am[w].mag=WP[w].mag;P.am[w].res=Math.max(P.am[w].res,WP[w].res)}saveAmmo();SND.reload()}shopUI(shopK,shopS);return}
  if(a&&a.startsWith("spin")){const bet=[priceOf([20,1]),priceOf([200,10]),priceOf([2000,100])][+a.slice(4)];if(!spend(bet))return;const sy=["🍒","🍋","🍕","🍝","🔔","💰","7️⃣"],w=[30,22,18,14,9,5,2],rl=()=>{let r=Math.random()*100;for(let i=0;i<sy.length;i++){if(r<w[i])return sy[i];r-=w[i]}return sy[0]};
    const r=[rl(),rl(),rl()];R.reels=r;const pay={"🍒":5,"🍋":8,"🍕":12,"🍝":20,"🔔":40,"💰":80,"7️⃣":250};let win=0;if(r[0]===r[1]&&r[1]===r[2])win=bet*pay[r[0]];else if(r.filter(x=>x==="🍒").length===2)win=bet;
    if(win){earn(win);R.slotMsg=L(`You win ${fmt(win)}!`,`Vinci ${fmt(win)}!`);SND.win();famS().wins++}else{R.slotMsg=L("Nothing this time.","Niente questa volta.");SND.click()}famS().slots++;R.casNet=(R.casNet||0)+win-bet;shopUI(shopK,shopS);return}
  if(a&&/^r[rbz]\d$/.test(a)){const bet=[priceOf([50,2]),priceOf([500,25])][+a[2]];if(!spend(bet))return;const n=Math.floor(Math.random()*37),red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(n),col=n===0?"0":red?"r":"b";
    let win=0;if(a[1]==="z"&&n===0)win=bet*36;else if(a[1]==="r"&&col==="r")win=bet*2;else if(a[1]==="b"&&col==="b")win=bet*2;if(win){earn(win);SND.win()}else SND.click();
    R.rouMsg=L(`The ball lands on ${n} ${n===0?"(green)":red?"(red)":"(black)"}. ${win?"You win "+fmt(win)+"!":"Unlucky."}`,`La pallina cade sul ${n} ${n===0?"(verde)":red?"(rosso)":"(nero)"}. ${win?"Vinci "+fmt(win)+"!":"Sfortuna."}`);R.casNet=(R.casNet||0)+win-bet;shopUI(shopK,shopS);return}
  if(a==="fine"){const pr=priceOf([500,40])*Math.ceil(R.want);if(spend(pr)){R.want=0;R.toast={text:L("The sergeant forgets your face","Il sergente dimentica la tua faccia"),t:2.5}}closeShop();return}
  if(a==="spray"){if(spend(priceOf([300,20]))&&P.veh){const c=P.veh;c.col=hexc(pick(CARC));c.hp=c.max;c.dead=0;c.burn=0;R.want=0;SND.spray();R.toast={text:L("Fresh paint. Nobody's looking for this car.","Vernice fresca. Nessuno cerca quest'auto."),t:2.5}}closeShop();return}
  if(a==="candle"){if(spend(priceOf([10,.5]))){P.hp=100;SND.pick();GL(posOf(P)[0],Y0+1.5,posOf(P)[2],.2,"#ffc060",2)}closeShop();return}}
// ---------- the HUD ----------
function proj2(p){if(!VPm)return null;const m=VPm,x=p[0],y=p[1],z=p[2],cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13],cw=m[3]*x+m[7]*y+m[11]*z+m[15];if(cw<.1)return null;return[(cx/cw*.5+.5)*hud.clientWidth,(1-(cy/cw*.5+.5))*hud.clientHeight]}
let MAPC=null;const MS=960;// the map, drawn once per city: 1 px = 1 m
function mapImg(){if(MAPC&&MAPC.w===W)return MAPC.c;const c=document.createElement("canvas");c.width=c.height=MS;const g=c.getContext("2d"),o=MS/2;
  g.fillStyle="#2c3a2a";g.fillRect(0,0,MS,MS);g.fillStyle="#3a5a6a";for(const[a,b,cc,d]of W.water)g.fillRect(a+o,b+o,cc-a,d-b);
  g.fillStyle="#505056";g.fillRect(AV[0]-RH+o,ST[0]-RH+o,AV[AV.length-1]-AV[0]+2*RH,ST[ST.length-1]-ST[0]+2*RH);
  for(const b of W.boxes){if(b.inv)continue;const h=b.y1;if(h<.3){g.fillStyle=b.m===20?"#4a6a34":b.m===13?"#c8b48a":b.m===19?"#5a5a5e":"#8c8578";g.fillRect(b.x0+o,b.z0+o,b.x1-b.x0,b.z1-b.z0)}}
  for(const b of W.boxes){if(b.inv||b.y1<2.2||b.hid)continue;const h=Math.min(1,b.y1/40);g.fillStyle=`rgb(${200-h*70|0},${186-h*60|0},${160-h*40|0})`;g.fillRect(b.x0+o,b.z0+o,b.x1-b.x0,b.z1-b.z0)}
  MAPC={w:W,c};return c}
const ICON={track:"🏟",spark:"🏎",fish:"🎣",lift:"🛗",vill:"🏘",carrier:"⚓",heli:"🚁",safe:"🏠",guns:"🔫",pizza:"🍕",cafe:"☕",tailor:"👔",casino:"🎰",police:"🚓",bank:"🏦",garage:"🔧",club:"🍸",base:"✈️",wh:"📦",don:"🎩",rossi:"💀",church:"⛪",hosp:"✚",lido:"🏖",stunt:"⤴",race:"🏁",ramp:"🔥"};
function minimap(g,x,y,s){const pp=posOf(P),z=P.veh?1.4:2.2,img=mapImg(),cx=x+s/2,cy=y+s/2;g.save();g.beginPath();g.arc(cx,cy,s/2,0,TAU);g.clip();g.fillStyle="#1a2420";g.fillRect(x,y,s,s);
  g.translate(cx,cy);g.rotate(-P.yaw);g.scale(z,z);g.drawImage(img,-pp[0]-MS/2,-pp[2]-MS/2);g.restore();g.save();g.beginPath();g.arc(cx,cy,s/2,0,TAU);g.clip();
  const toS=(wx,wz,clampR)=>{let dx=(wx-pp[0])*z,dz=(wz-pp[2])*z;const c=Math.cos(-P.yaw),sn=Math.sin(-P.yaw);let rx=dx*c-dz*sn,rz=dx*sn+dz*c;const l=hyp(rx,rz);if(clampR&&l>s/2-8){rx*=(s/2-8)/l;rz*=(s/2-8)/l}return[cx+rx,cy+rz,l<=s/2]};
  g.font="13px sans-serif";g.textAlign="center";g.textBaseline="middle";for(const ic of W.icons){if(ic.k==="rossi"&&famS().st<7)continue;const[a,b,inn]=toS(ic.x,ic.z,ic.k==="don"||ic.k==="safe");if(inn||ic.k==="don"||ic.k==="safe")g.fillText(ICON[ic.k]||"•",a,b)}
  for(const e of ENTS){if(e.dead||e.car)continue;const t=ET[e.k];const hostile=e.hostile&&(e.team!=="cop"||R.want>0);if(!hostile&&!e.mis&&!(t.cop&&R.want>0))continue;const[a,b,inn]=toS(e.p[0],e.p[2]);if(!inn)continue;g.fillStyle=t.cop?(Math.floor(T*4)%2?"#4a7aff":"#ff4a4a"):"#ff4a3a";g.beginPath();g.arc(a,b,t.boss?5:3,0,TAU);g.fill()}
  for(const c of CARS){if(!(c.cop&&c.siren)&&c!==R.misCar)continue;const[a,b,inn]=toS(c.p[0],c.p[2]);if(!inn)continue;g.fillStyle=c===R.misCar?"#ffd84a":Math.floor(T*4)%2?"#4a7aff":"#ff4a4a";g.fillRect(a-3,b-3,6,6)}
  if(R.marker){const[a,b]=toS(R.marker[0],R.marker[1],1);g.fillStyle=R.markC?"#ff8a2a":"#ffd84a";g.strokeStyle="#000";g.lineWidth=1.5;g.beginPath();g.arc(a,b,5,0,TAU);g.fill();g.stroke()}
  if(R.wp&&!R.marker){const[a,b]=toS(R.wp[0],R.wp[1],1);g.fillStyle="#d84aff";g.beginPath();g.arc(a,b,5,0,TAU);g.fill()}
  g.restore();g.fillStyle="#fff";g.beginPath();g.moveTo(cx,cy-7);g.lineTo(cx+5,cy+5);g.lineTo(cx-5,cy+5);g.fill();
  g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,s/2,0,TAU);g.stroke();const nx=cx+Math.sin(-P.yaw)*(s/2-2),ny=cy-Math.cos(-P.yaw)*(s/2-2);g.font="800 11px 'DM Sans',sans-serif";g.fillStyle="#fff";g.fillText("N",nx,ny)}
function hudDraw(dt){const g=hg,W_=hud.width,H_=hud.height,dpr=W_/Math.max(1,hud.clientWidth);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W_,H_);if(!R||!P||st==="menu")return;g.scale(dpr,dpr);const w=W_/dpr,h=H_/dpr,cx=w/2,cy=h/2;
  const font=(s,b=700)=>g.font=`${b} ${s}px 'DM Sans',sans-serif`,txt=(t,x,y,c="#fff",al="center")=>{g.textAlign=al;g.textBaseline="alphabetic";g.fillStyle="rgba(0,0,0,.6)";g.fillText(t,x+1,y+1);g.fillStyle=c;g.fillText(t,x,y)};
  if(R.cam){g.fillStyle="#000";g.fillRect(0,0,w,h*.1);g.fillRect(0,h*.9,w,h*.1)}
  const hurt=P.veh?0:Math.max(R.hurtFlash,(1-P.hp/100)*.9);if(hurt>.02){const v=g.createRadialGradient(cx,cy,h*.25,cx,cy,h*.8);v.addColorStop(0,"rgba(120,0,0,0)");v.addColorStop(1,`rgba(120,0,0,${Math.min(.8,hurt)})`);g.fillStyle=v;g.fillRect(0,0,w,h)}
  for(const d of R.dirs){d.t-=dt;g.save();g.translate(cx,cy);g.rotate(d.a);g.fillStyle=`rgba(255,40,30,${Math.min(.8,d.t)})`;g.beginPath();g.moveTo(-28,-118);g.lineTo(28,-118);g.lineTo(0,-140);g.fill();g.restore()}R.dirs=R.dirs.filter(d=>d.t>0);
  if(!R.cam){
  // racing: an arrow to the next checkpoint and the turn that comes after it
  if(R.race&&R.race.t>=0&&P.veh===R.race.me){const rc=R.race,n=rc.nodes,tg=n[rc.cp],me=rc.me,pv=n[rc.cp-1]||n[0],nx=n[rc.cp+1]||(rc.lap+1<RACES[rc.i].laps?n[1]:null);
    const rel=angD(camYaw,yawOf(tg[0]-me.p[0],tg[1]-me.p[2])),ax=cx,ay=Math.max(96,h*.16);
    g.save();g.translate(ax,ay);g.rotate(rel);g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.arc(0,0,34,0,TAU);g.fill();
    g.fillStyle="#ffe14a";g.strokeStyle="#000";g.lineWidth=2;g.beginPath();g.moveTo(0,-26);g.lineTo(20,-2);g.lineTo(8,-2);g.lineTo(8,22);g.lineTo(-8,22);g.lineTo(-8,-2);g.lineTo(-20,-2);g.closePath();g.fill();g.stroke();g.restore();
    let tt=L("Finish line","Traguardo"),tc="#9cff9c";if(nx){const t=angD(yawOf(tg[0]-pv[0],tg[1]-pv[1]),yawOf(nx[0]-tg[0],nx[1]-tg[1])),a=Math.abs(t);
      tt=a<.35?L("⬆ Then straight on","⬆ Poi dritto"):t>0?(a>1.2?L("↱ Then SHARP RIGHT","↱ Poi tutto a DESTRA"):L("↱ Then right","↱ Poi a destra")):(a>1.2?L("↰ Then SHARP LEFT","↰ Poi tutto a SINISTRA"):L("↰ Then left","↰ Poi a sinistra"));tc=a>1.2?"#ff8a5a":"#fff"}
    font(15,800);txt(tt,ax,ay+56,tc);}
  // the objective marker on screen
  if(R.marker){const[mx,mz]=R.marker,q=proj2([mx,floorAt(mx,mz,3)+3,mz]);const dd=Math.round(hyp(mx-posOf(P)[0],mz-posOf(P)[2]));if(q&&q[0]>0&&q[0]<w&&q[1]>0&&q[1]<h){font(12);g.fillStyle=R.markC?"#ff8a2a":"#ffd84a";g.beginPath();g.moveTo(q[0],q[1]-9);g.lineTo(q[0]+7,q[1]);g.lineTo(q[0],q[1]+9);g.lineTo(q[0]-7,q[1]);g.fill();txt(dd+" m",q[0],q[1]+22,"#ffe9a0")}}
  // shop and place names float over their doors
  font(13,800);for(const ic of W.icons){const d=hyp(ic.x-camP[0],ic.z-camP[2]);if(d>45||!ic.n)continue;const q=proj2([ic.x,Y0+3.9,ic.z]);if(!q)continue;g.globalAlpha=cl((45-d)/15,0,1);txt((ICON[ic.k]||"")+" "+N(ic.n),q[0],q[1],"#ffe9c0");g.globalAlpha=1}
  for(const lb of W.labels){const d=hyp(lb.x-camP[0],lb.z-camP[2]);if(d>90||d<15)continue}
  // what E (or F) will do here
  const sp=spotNear();let prompt=null;const stp=R.m&&R.m.steps[R.si];if(stp&&stp.hold&&atP(...stp.at(),2.6)&&!P.veh){prompt=L("Hold E","Tieni premuto E")+": "+R.obj;if(R.holdP>0){g.fillStyle="rgba(0,0,0,.5)";g.fillRect(cx-120,cy+96,240,12);g.fillStyle="#ffd84a";g.fillRect(cx-120,cy+96,240*Math.min(1,R.holdP),12)}}
  else if(stp&&stp.use&&stp.at&&atP(...stp.at(),2.6))prompt=L("Press E","Premi E")+": "+R.obj;else if(sp)prompt=L("Press E: ","Premi E: ")+N(sp.n);else if(actNear()){const a=actNear();prompt=L("Press E: ","Premi E: ")+(a.k==="race"?L("street race","gara")+" · "+N(RACES[a.r.i].n)+(famS().race[a.r.i]?" · "+L("best","record")+" "+tfmt(famS().race[a.r.i]):""):L("start a rampage","inizia una furia"))}else if(xPrompt())prompt=xPrompt();else if(!P.veh&&!P.dead&&!P.rag){const c=nearCar();if(c)prompt=L("Press F: ","Premi F: ")+(c.driver&&c.driver!==P?L("jack this car","ruba quest'auto"):L("get in","sali"))}
  if(prompt){font(16);txt(prompt,cx,cy+86,"#ffe9a0")}
  // the crosshair
  const d=WP[curW()];if(!P.dead&&!(P.veh&&!d.car)&&(P.veh?MB[1]||P.trig:true)){if(d.scope&&P.ads>.95&&FP()){g.fillStyle="#000";g.beginPath();g.rect(0,0,w,h);g.arc(cx,cy,h*.42,0,TAU,true);g.fill();g.strokeStyle="#000";g.lineWidth=1.5;g.beginPath();g.moveTo(cx-h*.42,cy);g.lineTo(cx+h*.42,cy);g.moveTo(cx,cy-h*.42);g.lineTo(cx,cy+h*.42);g.stroke()}
    else if(d.melee){g.fillStyle="rgba(255,255,255,.8)";g.beginPath();g.arc(cx,cy,2.5,0,TAU);g.fill()}
    else{const s=5+spread()*220;g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(cx+a*s,cy+b*s);g.lineTo(cx+a*(s+8),cy+b*(s+8))}g.stroke();g.fillStyle="#fff";g.fillRect(cx-1,cy-1,2,2)}}
  if(R.hm>0){R.hm-=dt;const k=R.hmK>0,c=k?"#ff3a2a":R.hmH>0?"#ffd84a":"#fff";g.strokeStyle=c;g.lineWidth=k?3:2;const a=8,b=16;g.beginPath();for(const[x,y]of[[1,1],[-1,1],[1,-1],[-1,-1]]){g.moveTo(cx+x*a,cy+y*a);g.lineTo(cx+x*b,cy+y*b)}g.stroke()}R.hmK=Math.max(0,R.hmK-dt);R.hmH=Math.max(0,R.hmH-dt);
  // top right: money and wanted stars
  font(26,800);txt(fmt(S.d),w-20,38,"#9ff0a0","right");font(11,700);txt("DUECKS",w-20,52,"#cfe3d4","right");
  const stars=Math.ceil(R.want),flash=R.lost>2&&Math.floor(T*3)%2;for(let i=0;i<5;i++){const x=w-28-i*26,y=74,on=i<stars;g.font="22px sans-serif";g.textAlign="center";g.fillStyle=on?(flash?"rgba(255,255,255,.35)":R.starFlash>0&&Math.floor(T*8)%2?"#fff":"#ffd84a"):"rgba(255,255,255,.18)";g.fillText("★",x,y)}
  // top left: the mission
  font(13,800);g.textAlign="left";if(R.m){txt(`${R.mi+1}. ${N(R.m.n).toUpperCase()}`,20,28,"#ffcf3a","left")}else if(R.job){txt(L("PIZZA DELIVERY","CONSEGNA PIZZE"),20,28,"#ff9a4a","left");font(14);txt("⏱ "+Math.max(0,Math.ceil(R.job.t))+"s",20,70,R.job.t<10?"#ff5a4a":"#fff","left")}
  if(R.obj){font(15,700);txt("◆ "+R.obj,20,50,"#fff","left")}
  else if(!R.m&&!R.job&&famS().st<MIS.length){font(13,600);txt(L("🎩 The Don has work for you at Villa Dueck (north)","🎩 Il Don ha del lavoro per te a Villa Dueck (nord)"),20,28,"#e8dcc0","left")}
  // bottom left: the map, health and armour
  const tch=TCH.active,ms=tch?Math.min(96,h*.28):Math.min(190,h*.26),hb=tch?96+ms+10:h-36;minimap(g,20,hb-10-ms,ms);g.fillStyle="rgba(0,0,0,.45)";g.fillRect(20,hb,ms,8);g.fillStyle=P.hp>35?"#5ad06a":"#ff5a4a";g.fillRect(20,hb,ms*P.hp/100,8);
  if(P.arm>0){g.fillStyle="rgba(0,0,0,.45)";g.fillRect(20,hb+12,ms,8);g.fillStyle=R.armFlash>0?"#ffffff":"#6aa8ff";g.fillRect(20,hb+12,ms*P.arm/100,8);font(11,800);txt("🛡 "+Math.ceil(P.arm),24+ms,hb+17,"#9ac8ff","left")}R.armFlash=Math.max(0,(R.armFlash||0)-dt);
  if(!tch){font(12,700);txt(N(DN[distAt(posOf(P)[0],posOf(P)[2])]||DN.old),20+ms/2,h-ms-54,"#e8dcc0")}
  if(tch){g.save();g.translate(0,84-h+(P.veh?168:88))}
  // bottom right: the gun, or the car
  if(P.veh){const v=P.veh,M=CM[v.m];g.fillStyle="rgba(0,0,0,.4)";g.fillRect(w-232,h-88,212,70);font(32,800);txt(`${Math.round(Math.abs(v.spd)*3.6)}`,w-90,h-44,"#fff","right");font(13);txt("km/h",w-84,h-44,"#d8cfbd","left");
    font(12);txt(N(M.n)+(R.radio?" · 📻 "+N(STATIONS[R.radio-1]):""),w-30,h-26,"#ffcf3a","right");g.fillStyle="#333";g.fillRect(w-222,h-80,6,52);g.fillStyle=v.hp/v.max>.35?"#5ad06a":"#ff5a4a";const hh=52*v.hp/v.max;g.fillRect(w-222,h-28-hh,6,hh)}
  if(!P.veh||WP[curW()].car){const a=P.am[curW()];const y0=P.veh?h-168:h-88;g.fillStyle="rgba(0,0,0,.4)";g.fillRect(w-232,y0,212,70);if(!d.melee){font(30,800);txt(`${a.mag}`,w-112,y0+46,a.mag<=d.mag*.25?"#ff5a4a":"#fff","right");font(15);txt(`/ ${a.res}`,w-106,y0+46,"#d8cfbd","left")}else{font(22,800);txt("👊",w-126,y0+46,"#fff")}
    font(13);txt(N(d.n),w-30,y0+64,"#ffcf3a","right");font(11);txt(`${P.wi+1}/${P.w.length} · ${L("wheel, Q or 1-0","rotella, Q o 1-0")}`,w-222,y0+16,"#a8a090","left");
    if(P.reloadT>0){font(14);txt(L("RELOADING","RICARICA"),cx,cy+54,"#ffe9a0")}}
  if(tch)g.restore();
  if(P.boost>0){font(12);txt("☕ "+Math.ceil(P.boost)+"s",20+ms+16,h-30,"#ffd8a0","left")}hudX(g,w,h,cx,cy,font,txt);
  }
  // feed, subtitles, toasts, big titles
  font(13);let fy=TCH.active?240:100;for(const f of R.feed){f.t-=dt;if(f.t>0){txt(f.txt,w-20,fy,`rgba(255,255,255,${Math.min(1,f.t)})`,"right");fy+=19}}R.feed=R.feed.filter(f=>f.t>0);
  const s0=R.subs[0];if(s0){s0.t-=dt;font(17,600);const who=s0.who&&WHO[s0.who]?N(WHO[s0.who])+": ":"";wrapTxt(g,who+s0.text,cx,h-(R.cam?h*.13:150),Math.min(760,w*.7),22,s0.who==="radio"?"#9ff0ff":"#ffe9a0");if(s0.t<=0)R.subs.shift()}
  if(R.toast){R.toast.t-=dt;font(18,800);txt(R.toast.text,cx,h*.22,"#ffcf3a");if(R.toast.t<=0)R.toast=null}
  driftHud(g,w,h,dt,font,txt);
  if(R.big){R.big.t-=dt;const a=Math.min(1,R.big.t,(5-R.big.t)*3);g.globalAlpha=Math.max(0,a);g.font="400 54px 'Abril Fatface',serif";txt(R.big.a,cx,h*.38,R.big.bad?"#ff5a4a":"#ffcf3a");font(20,700);txt(R.big.b,cx,h*.38+40,"#fff");g.globalAlpha=1;if(R.big.t<=0)R.big=null}
  if(R.district&&R.district.t>0){R.district.t-=dt;g.globalAlpha=Math.min(1,R.district.t);g.font="400 34px 'Abril Fatface',serif";txt(R.district.n,w-24,h-112-(P.veh?90:0),"#fff","right");g.globalAlpha=1}
  if(P.dead){g.fillStyle="rgba(0,0,0,.35)";g.fillRect(0,0,w,h);g.font="400 72px 'Abril Fatface',serif";txt(L("SPACCIATO","SPACCIATO"),cx,cy,"#c9252b");font(16);txt(L("You wake up at the Ospedale. You never lose Duecks.","Ti svegli all'Ospedale. Non perdi mai Dueck."),cx,cy+40,"#fff")}
  if(paused||st==="shop"){g.fillStyle="rgba(0,0,0,.35)";g.fillRect(0,0,w,h)}}
function wrapTxt(g,t,x,y,mw,lh,c){const words=t.split(" ");let line="",lines=[];for(const wd of words){const tt=line?line+" "+wd:wd;if(g.measureText(tt).width>mw&&line){lines.push(line);line=wd}else line=tt}lines.push(line);
  g.fillStyle="rgba(0,0,0,.55)";const bh=lines.length*lh+14;g.fillRect(x-mw/2-14,y-lh,mw+28,bh);g.textAlign="center";lines.forEach((l,i)=>{g.fillStyle=c;g.fillText(l,x,y+i*lh)})}
// the big map (M): click to drop a waypoint
function bigMap(){if(st==="play"){st="shop";K={};MB=[0,0];unlock()}shopK="map";const z=famS();
  ui(`<div class="dcp menu codp fmmap"><h2>Porto <i>Dueck</i></h2><canvas id="fmMap" width="760" height="760"></canvas><p class="dchint">${L("Click to set a waypoint. Golden cannoli found:","Clicca per mettere un segnalino. Cannoli d'oro trovati:")} ${z.can.length}/30</p><div class="dcbtns"><button data-sh="close" data-go=1>← ${L("Back","Indietro")} <small>(M)</small></button></div></div>`);
  const c=$("fmMap"),g=c.getContext("2d"),k=760/MS,img=mapImg();g.drawImage(img,0,0,760,760);g.font="18px sans-serif";g.textAlign="center";g.textBaseline="middle";const o=MS/2;
  for(const ic of W.icons){if(ic.k==="rossi"&&z.st<7)continue;g.fillText(ICON[ic.k]||"•",(ic.x+o)*k,(ic.z+o)*k)}
  g.font="700 12px 'DM Sans',sans-serif";g.fillStyle="rgba(255,255,255,.75)";for(const[key,x,zz]of[["old",-80,-150],["down",120,-20],["hills",-160,-170],["ind",-150,80],["port",0,180],["beach",-222,-30],["park",-80,-140],["villa",0,-230],["rossi",240,-80],["piazza",0,-80],["campagna",380,20],["monti",120,-400],["mare",60,300]])g.fillText(N(DN[key]),(x+o)*k,(zz+o)*k+14);
  const pp=posOf(P);g.save();g.translate((pp[0]+o)*k,(pp[2]+o)*k);g.rotate(P.yaw);g.fillStyle="#fff";g.strokeStyle="#000";g.beginPath();g.moveTo(0,-10);g.lineTo(7,7);g.lineTo(-7,7);g.closePath();g.fill();g.stroke();g.restore();
  if(R.marker){g.fillStyle="#ffd84a";g.beginPath();g.arc((R.marker[0]+o)*k,(R.marker[1]+o)*k,8,0,TAU);g.fill()}if(R.wp){g.fillStyle="#d84aff";g.beginPath();g.arc((R.wp[0]+o)*k,(R.wp[1]+o)*k,7,0,TAU);g.fill()}
  c.onclick=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*MS-o,zz=(e.clientY-r.top)/r.height*MS-o;R.wp=R.wp&&hyp(R.wp[0]-x,R.wp[1]-zz)<12?null:[x,zz];SND.click();bigMap()}}
// ---------- placing things so nothing ends up inside anything else ----------
// is this rectangle free of buildings, props, tree crowns, water, parking bays and kept spots?
// o.lo + o.lowH: for boxes lower than lowH use the smaller rectangle lo (a tree trunk can stand next to a garden wall)
// o.deco: also keep clear of things on the walls above head height (awnings, balconies, signs)
function vacant(x0,z0,x1,z1,o={}){const lo=o.lo||[x0,z0,x1,z1];
  for(const b of W.boxes){if(b.inv||b.y1<=Y0+.05||(o.y1!=null&&b.y0>=o.y1))continue;const r=b.y1<(o.lowH||0)?lo:[x0,z0,x1,z1];if(r[2]>b.x0&&r[0]<b.x1&&r[3]>b.z0&&r[1]<b.z1)return false}
  if(o.deco)for(const d of W.deco){if(d.y1<2.2||d.y0<1.8)continue;if(x1>d.x0&&x0<d.x1&&z1>d.z0&&z0<d.z1)return false}
  for(const[a,b,c,d]of W.water)if(x1>a&&x0<c&&z1>b&&z0<d)return false;
  for(const[x,z,r]of W.keep)if(x1>x-r&&x0<x+r&&z1>z-r&&z0<z+r)return false;
  for(const[x,z,r]of W.occ)if(x1>x-r&&x0<x+r&&z1>z-r&&z0<z+r)return false;
  if(o.park!==false)for(const p of W.park)if(x1>p.x-2.7&&x0<p.x+2.7&&z1>p.z-2.7&&z0<p.z+2.7)return false;
  for(const r of W.ramps)if(hyp(r.x-(x0+x1)/2,r.z-(z0+z1)/2)<r.len/2+3)return false;
  return true}
// plant a tree near (x,z) only where its crown has room
function rt(f,x,z,s=1,spr=3,deco){const cr=(f===ccyp?.9:f===cpalm?1.7:1.75)*s,tr=.6;
  for(let k=0;k<7;k++){const px=k?x+R_(-spr,spr):x,pz=k?z+R_(-spr,spr):z;
    if(vacant(px-cr,pz-cr,px+cr,pz+cr,{lo:[px-tr,pz-tr,px+tr,pz+tr],lowH:2.2,deco})){f(px,pz,s);return true}}return false}
// a shipping container (stacked sometimes), only where there's room
function cont(x,z,c,turn,spr=5){const hw=turn?1.3:3,hd=turn?3:1.3;
  for(let k=0;k<10;k++){const px=k?x+R_(-spr,spr):x,pz=k?z+R_(-spr,spr):z;if(!vacant(px-hw-.4,pz-hd-.4,px+hw+.4,pz+hd+.4))continue;
    const two=sr.r()<.4,c2=sp(["#a8402a","#2a6a8a","#c8a030","#3a7a4a"]);withM(4,()=>{B(px-hw,pz-hd,px+hw,pz+hd,2.6,c,Y0);if(two)B(px-hw,pz-hd,px+hw,pz+hd,2.6,c2,Y0+2.6)});
    // ribs down the long sides and the doors at one end
    for(let y=0;y<(two?2:1);y++){const cc=shade(hexc(y?c2:c),.78),y0=Y0+y*2.6;withM(4,()=>{if(turn){for(let u=pz-hd+.3;u<pz+hd-.2;u+=.55){D(px-hw-.04,u,px-hw,u+.12,2.5,cc,y0+.05);D(px+hw,u,px+hw+.04,u+.12,2.5,cc,y0+.05)}D(px-hw+.1,pz+hd,px+hw-.1,pz+hd+.05,2.4,cc,y0+.1)}
      else{for(let u=px-hw+.3;u<px+hw-.2;u+=.55){D(u,pz-hd-.04,u+.12,pz-hd,2.5,cc,y0+.05);D(u,pz+hd,u+.12,pz+hd+.04,2.5,cc,y0+.05)}D(px+hw,pz-hd+.1,px+hw+.05,pz+hd-.1,2.4,cc,y0+.1)}})}
    return true}return false}
// a stack of crates in a room, only where there's room
function crates(x,z,n,s=1.2){for(let k=0;k<12&&n>0;k++){const px=x+R_(-4,4),pz=z+R_(-4,4);if(!vacant(px-s/2-.15,pz-s/2-.15,px+s/2+.15,pz+s/2+.15,{park:false,y1:3}))continue;crate(px,pz,s,sp(["#9a6b3c","#8a5a2c","#a87a4c"]),Y0);if(sr.r()<.5)crate(px,pz,s,"#9a6b3c",Y0+s);n--}}
// ---------- props you can knock over: lamps, hydrants, bins, benches, meters, phone boxes, barrels, market stalls ----------
const PK={lamp:{r:.14,h:3.6,lie:.1},hyd:{r:.22,h:.8,lie:.2},bin:{r:.32,h:1,lie:.3},bench:{r:.9,d:.3,h:.9,lie:.3,wide:1},meter:{r:.1,h:1.3,lie:.1},
  phone:{r:.55,h:2.4,lie:.5},barrel:{r:.42,h:1.1,lie:.4},stall:{r:1.6,d:1.1,h:2.7,lie:.6,wide:1},cone:{r:.2,h:.7,lie:.15}};
function prop(k,x,z,yaw=0,o={}){const t=PK[k],w=t.wide?t.r:t.r,d=t.wide?t.d:t.r,ca=Math.abs(Math.cos(yaw)),sa=Math.abs(Math.sin(yaw)),hx=w*ca+d*sa,hz=w*sa+d*ca;
  const pr={k,x,z,yaw,y:o.y!=null?o.y:Y0,st:0,c:o.c,night:W.night,...o};pr.b=B(x-hx,z-hz,x+hx,z+hz,t.h,"#333",pr.y,0,{hid:1,prop:pr});W.props.push(pr);W.occ.push([x,z,Math.max(hx,hz)+.2]);
  if(k==="lamp"&&W.night){LT(x,3.4,z,10,"#ffd38a");pr.lt=W.lights[W.lights.length-1];GL(x,3.68,z,1.3,"#ffd38a",1.3);pr.gl=W.glows[W.glows.length-1]}
  if(k==="stall")pr.fruit=[0,1,2,3,4,5,6].map(i=>[i,R_(-.3,.3),sp(["#d8341e","#f2b632","#5aa83a","#8a3fa0","#f07a1a"])].map((v,j)=>j===2?hexc(v):v));
  return pr}
// a prop gets hit: by a car (v = the car's velocity), a blast, or a bullet
function knock(pr,v,how){if(pr.st)return;pr.st=1;pr.b.off=1;const t=PK[pr.k],sp=hyp(v[0],v[1]);
  if(pr.lt){const i=W.lights.indexOf(pr.lt);if(i>=0)W.lights.splice(i,1)}if(pr.gl){const i=W.glows.indexOf(pr.gl);if(i>=0)W.glows.splice(i,1)}
  const base=[pr.x,pr.y,pr.z];
  if(pr.k==="lamp"){pr.fy=Math.atan2(v[0],-v[1]);pr.th=0;pr.thv=Math.min(2.5,.4+sp*.08);for(let i=0;i<10;i++)part([pr.x,pr.y+3.5,pr.z],[rr(-3,3),rr(0,3),rr(-3,3)],rr(.3,.7),[1,.85,.4],.05,9,2.5,"spark");SND.crash(8);return}
  pr.d={p:[pr.x,pr.y+.02,pr.z],v:[v[0]*.85+rr(-1,1),Math.min(9,1.5+sp*.22)+(how==="boom"?4:0),v[1]*.85+rr(-1,1)],a:[pr.yaw,0,0],w:[rr(-3,3),rr(-7,7),rr(-7,7)],rest:0};
  if(pr.k==="bench"||pr.k==="stall")pr.d.v[1]*=.6;
  if(pr.k==="hyd"){pr.gey=22;pr.gx=pr.x;pr.gz=pr.z;SND.spray()}
  else if(pr.k==="meter"){for(let i=0;i<12;i++)part([pr.x,pr.y+1,pr.z],[rr(-2,2),rr(2,5),rr(-2,2)],rr(.6,1),[.95,.8,.3],.05,12,.6,"conf");PICK.push({k:"cash",v:payOf(8,.2),x:pr.x+rr(-.8,.8),z:pr.z+rr(-.8,.8),y:pr.y,t:0,life:30});SND.coin()}
  else if(pr.k==="bin"){for(let i=0;i<10;i++)part([pr.x,pr.y+.8,pr.z],[rr(-3,3),rr(2,5),rr(-3,3)],rr(.8,1.4),pick([[.9,.9,.85],[.5,.4,.3],[.3,.5,.3]]),.07,9,0,"conf")}
  else if(pr.k==="phone"){for(let i=0;i<16;i++)part([pr.x,pr.y+1.4,pr.z],[rr(-3,3),rr(1,4),rr(-3,3)],rr(.5,.9),[.75,.9,1],.05,12,.4,"debris")}
  else if(pr.k==="stall"){for(const f of pr.fruit)for(let i=0;i<3;i++)part([pr.x,pr.y+1.2,pr.z],[rr(-4,4)+v[0]*.4,rr(2,6),rr(-4,4)+v[1]*.4],rr(1,2),f[2],.11,12,0,"conf")}
  else if(pr.k==="barrel"&&how!=="push"){pr.fuse=how==="boom"?rr(.1,.4):rr(.6,1.2)}
  if(how!=="boom")SND.thud()}
function stepProps(dt){const ex=posOf(P);for(const pr of W.props){
  if(pr.k==="lamp"&&pr.st&&pr.th<Math.PI/2-.06){pr.thv+=Math.sin(pr.th+.05)*4.5*dt;pr.th=Math.min(Math.PI/2-.06,pr.th+pr.thv*dt);if(pr.th>=Math.PI/2-.06){shake(hyp(pr.x-ex[0],pr.z-ex[2])<20?.15:0);SND.thud();const tx=pr.x+Math.sin(pr.fy)*3.6,tz=pr.z-Math.cos(pr.fy)*3.6;for(let i=0;i<8;i++)part([tx,.3,tz],[rr(-2,2),rr(1,3),rr(-2,2)],.4,[1,.85,.4],.05,9,2.5,"spark")}}
  if(pr.gey>0){pr.gey-=dt;if(hyp(pr.gx-ex[0],pr.gz-ex[2])<120)for(let i=0;i<3;i++)part([pr.gx+rr(-.1,.1),pr.y+.4,pr.gz+rr(-.1,.1)],[rr(-.7,.7),rr(9,12),rr(-.7,.7)],rr(.9,1.4),[.82,.9,1],rr(.12,.22),9.8,0,"water");
    // a car parked over a burst hydrant goes up in the air
    for(const c of CARS)if(!c.air&&hyp(c.p[0]-pr.gx,c.p[2]-pr.gz)<1.6){c.air=1;c.vy=9;c.pv=rr(-1.5,1.5);c.rv=rr(-1.5,1.5)}
    for(const e of ENTS)if(!e.dead&&!e.car&&!e.rag&&!ET[e.k].air&&!ET[e.k].veh&&hyp(e.p[0]-pr.gx,e.p[2]-pr.gz)<.9)ragHit(e,[rr(-1,1),0,rr(-1,1)],6,1)}
  if(pr.fuse>0){pr.fuse-=dt;if(Math.random()<.5)part([pr.d?pr.d.p[0]:pr.x,(pr.d?pr.d.p[1]:pr.y)+1.1,pr.d?pr.d.p[2]:pr.z],[rr(-.5,.5),2,rr(-.5,.5)],.5,[1,.6,.2],.12,-1,2,"fire");
    if(pr.fuse<=0){pr.fuse=0;pr.gone=1;const p=pr.d?pr.d.p:[pr.x,pr.y,pr.z];boom([p[0],p[1]+.6,p[2]],6,140,"x",pr.by||"x");blaze(p[0],p[2],.8,p[1]);W.fires[W.fires.length-1].t=12}}
  const d=pr.d;if(!d||d.rest>1.2)continue;
  d.v[1]-=16*dt;for(let i=0;i<3;i++)d.p[i]+=d.v[i]*dt;for(let i=0;i<3;i++)d.a[i]+=d.w[i]*dt;
  const t=PK[pr.k],fy=floorAt(d.p[0],d.p[2],d.p[1]+.4,.1),sq=collideP(d.p,t.r*.7);
  if(sq){d.v[0]*=-.3;d.v[2]*=-.3}
  const lie=t.lie*Math.max(Math.abs(Math.sin(d.a[1])),Math.abs(Math.sin(d.a[2])));
  if(d.p[1]<fy+lie){d.p[1]=fy+lie;if(d.v[1]<-2.5)d.v[1]*=-.3;else d.v[1]=0;d.v[0]*=Math.max(0,1-5*dt);d.v[2]*=Math.max(0,1-5*dt);for(let i=0;i<3;i++)d.w[i]*=Math.max(0,1-6*dt);
    // settle flat on a side or upright
    for(const i of[1,2]){const tg=Math.round(d.a[i]/(Math.PI/2))*(Math.PI/2);d.a[i]+=(tg-d.a[i])*Math.min(1,dt*5)}
    if(hyp(d.v[0],d.v[1],d.v[2])<.3&&hyp(d.w[1],d.w[2])<.4)d.rest+=dt;else d.rest=0}}
  for(let i=W.fires.length-1;i>=0;i--){const f=W.fires[i];if(f.t!=null){f.t-=dt;if(f.t<=0)W.fires.splice(i,1)}}}
// push a point out of the boxes around it; true if it touched a wall
function collideP(p,r){let hit=false;for(const b of near(p[0],p[2],r+.5)){if(b.inv||b.prop||p[1]>b.y1-.05||p[1]<b.y0-.2)continue;if(p[0]>b.x0-r&&p[0]<b.x1+r&&p[2]>b.z0-r&&p[2]<b.z1+r){
  const l=p[0]-(b.x0-r),ri=b.x1+r-p[0],f=p[2]-(b.z0-r),bk=b.z1+r-p[2],m=Math.min(l,ri,f,bk);if(m===l)p[0]=b.x0-r;else if(m===ri)p[0]=b.x1+r;else if(m===f)p[2]=b.z0-r;else p[2]=b.z1+r;hit=true}}return hit}
// a car drives into props
function carProps(c){const sp=hyp(c.v[0],c.v[1]);if(sp<2.5)return;const[a,b,r]=circ(c);
  for(const q of[a,b])for(const bx_ of near(q[0],q[1],r+1)){const pr=bx_.prop;if(!pr||pr.st||c.p[1]+.3>bx_.y1)continue;const cx=cl(q[0],bx_.x0,bx_.x1),cz=cl(q[1],bx_.z0,bx_.z1);if(hyp(q[0]-cx,q[1]-cz)>r+.05)continue;
    if(pr.k==="barrel"&&sp<7){knock(pr,c.v,"push");pr.d.v[1]=1.5;continue}
    pr.by=c===P.veh?"pl":"x";knock(pr,c.v,"car");const slow=pr.k==="lamp"||pr.k==="phone"||pr.k==="stall"?.72:.93;c.v[0]*=slow;c.v[1]*=slow;const f=fwdC(c);c.spd=c.v[0]*f[0]+c.v[1]*f[1];if(c===P.veh)shake(pr.k==="lamp"?.35:.12);if(pr.k==="lamp"||pr.k==="phone")hurtCar(c,6,"x")}}
// a bullet hit a prop
function shotProp(pr,from){if(pr.st&&pr.k!=="barrel")return;pr.by="pl";if(pr.k==="barrel"){if(!pr.fuse&&!pr.gone){pr.fuse=rr(.05,.25);if(!pr.st){pr.st=1;pr.b.off=1;pr.d={p:[pr.x,pr.y,pr.z],v:[0,0,0],a:[pr.yaw,0,0],w:[0,0,0],rest:0}}}return}
  if(pr.k==="hyd"){if(!pr.gey){pr.gey=15;pr.gx=pr.x;pr.gz=pr.z;SND.spray()}return}
  if(pr.k==="bin"||pr.k==="meter"||pr.k==="cone"){const d=norm3([pr.x-from[0],0,pr.z-from[2]]);knock(pr,[d[0]*5,d[2]*5],"shot")}
  if(pr.k==="phone"&&!pr.glass){pr.glass=1;for(let i=0;i<14;i++)part([pr.x,pr.y+1.5,pr.z],[rr(-2,2),rr(1,3),rr(-2,2)],rr(.5,.9),[.75,.9,1],.05,12,.4,"debris")}}
function drawProp(pr){if(pr.gone)return;const k=pr.k,night=pr.night,d=pr.d;let F;
  if(k==="lamp")F=FR0(pr.x,pr.y,pr.z,pr.st?rot(pr.fy,-pr.th):ID);else F=d?FR0(d.p[0],d.p[1],d.p[2],rot(d.a[0],d.a[1],d.a[2])):FR0(pr.x,pr.y,pr.z,rot(pr.yaw));
  const dk=[.16,.16,.17];
  if(k==="lamp"){MT=4;cyl(F,0,1.8,0,.09,1.8,dk,0,8);cyl(F,0,.15,0,.2,.15,dk,0,8);bx(F,0,3.8,0,.28,.06,.28,dk);MT=7;const on=night&&!pr.st;bx(F,0,3.58,0,.2,.2,.2,on?[1,.83,.54]:[.85,.82,.72],on?1.4:0);MT=0;return}
  if(k==="hyd"){MT=17;cyl(F,0,.32,0,.16,.32,[.78,.12,.1],0,10);cyl(F,0,.68,0,.12,.06,[.78,.12,.1],0,10);bx(F,0,.45,0,.26,.05,.05,[.7,.1,.08]);MT=4;bx(F,0,.76,0,.04,.04,.04,[.6,.6,.62]);MT=0;return}
  if(k==="bin"){MT=17;cyl(F,0,.5,0,.3,.5,[.18,.42,.25],0,10);MT=4;cyl(F,0,1.02,0,.32,.03,[.12,.3,.18],0,10);MT=0;return}
  if(k==="bench"){MT=3;const c=[.48,.32,.2];bx(F,0,.45,0,.9,.04,.24,c);bx(F,0,.75,.22,.9,.18,.03,c);MT=4;for(const s of[-1,1]){bx(F,s*.75,.22,0,.04,.22,.22,dk);bx(F,s*.75,.6,.22,.04,.2,.03,dk)}MT=0;return}
  if(k==="meter"){MT=4;cyl(F,0,.55,0,.05,.55,[.3,.3,.32],0,6);MT=17;bx(F,0,1.18,0,.12,.14,.08,[.55,.56,.6]);MT=7;bx(F,0,1.22,-.081,.07,.05,.005,[.6,.8,.6],.2);MT=0;return}
  if(k==="phone"){MT=17;const r=[.78,.14,.12];bx(F,0,1.2,.5,.55,1.2,.04,r);bx(F,-.52,1.2,0,.03,1.2,.5,r);bx(F,.52,1.2,0,.03,1.2,.5,r);bx(F,0,2.36,0,.58,.06,.55,r);MT=7;bx(F,0,2.18,-.52,.5,.1,.02,[1,1,.95],night?1:.2);
    if(!pr.glass&&!pr.st)bx(F,0,1.1,-.5,.5,1,.01,[.65,.8,.9]);MT=4;bx(F,0,1.3,.4,.15,.2,.08,[.15,.15,.15]);MT=0;return}
  if(k==="barrel"){MT=17;cyl(F,0,.55,0,.4,.55,[.75,.12,.08],0,12);MT=4;cyl(F,0,.25,0,.42,.04,[.3,.3,.32],0,12);cyl(F,0,.85,0,.42,.04,[.3,.3,.32],0,12);MT=7;bx(F,0,.6,-.4,.16,.16,.01,[1,.85,.15],.3);MT=0;return}
  if(k==="cone"){MT=17;cyl(F,0,.35,0,.2,.35,[1,.45,.1],0,8,.04);MT=0;bx(F,0,.02,0,.24,.02,.24,[.15,.15,.15]);return}
  if(k==="stall"){MT=3;bx(F,0,.5,0,1.5,.5,1,[.54,.35,.19]);for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])bx(F,a*1.44,1.3,b*.94,.06,1.3,.06,[.35,.23,.13]);MT=12;for(let i=0;i<4;i++)bx(F,-1.2+i*.8,2.66,0,.4,.06,1.3,i%2?[.96,.94,.88]:hexc(pr.c||"#c9252b"));
    if(!pr.st){MT=8;for(const[i,dz,c]of pr.fruit)for(let q=0;q<3;q++)bx(F,-1.15+i*.4+(q-1)*.1,1.12,dz+(q%2)*.12,.1,.09,.1,c)}MT=0}}
// ---------- ramps and stunt jumps ----------
function ramp(x,z,yaw,len=7,w=3.4,h=2.3,stunt){const r={x,z,yaw,len,w,h,i:W.ramps.length,stunt};W.ramps.push(r);if(stunt)W.icons.push({k:"stunt",x,z,n:["Stunt jump","Salto acrobatico"]});
  const f=[Math.sin(yaw),-Math.cos(yaw)],rt_=[Math.cos(yaw),Math.sin(yaw)],P_=(u,l,y)=>[x+f[0]*u+rt_[0]*l,y,z+f[1]*u+rt_[1]*l],L2=len/2,W2=w/2,yb=0;
  SH(()=>{const n=norm3([-f[0]*h,len,-f[1]*h]),c1=[.86,.68,.16],c2=[.14,.14,.15];MT=4;
    const seg=8;for(let s=0;s<seg;s++){const u0=-L2+s*len/seg,u1=u0+len/seg,y0=yb+h*s/seg,y1=yb+h*(s+1)/seg;quad(P_(u0,-W2,y0),P_(u0,W2,y0),P_(u1,W2,y1),P_(u1,-W2,y1),n,s%2?c1:c2)}
    const sd=[rt_[0],0,rt_[1]],sn=[-rt_[0],0,-rt_[1]],bk=[f[0],0,f[1]],gc=[.32,.3,.28];
    vx(...P_(-L2,W2,yb),sd,gc);vx(...P_(L2,W2,yb),sd,gc);vx(...P_(L2,W2,yb+h),sd,gc);vx(...P_(-L2,-W2,yb),sn,gc);vx(...P_(L2,-W2,yb+h),sn,gc);vx(...P_(L2,-W2,yb),sn,gc);
    quad(P_(L2,W2,yb),P_(L2,-W2,yb),P_(L2,-W2,yb+h),P_(L2,W2,yb+h),bk,gc);MT=0});
  // a clear runway: no parked cars on it
  keep(x-f[0]*12,z-f[1]*12,4);keep(x,z,4)}
// the ground height of the ramps at (x,z); 0 when not on one
function rampAt(x,z,y){let best=0;for(const r of W.ramps){const dx=x-r.x,dz=z-r.z;if(Math.abs(dx)>r.len&&Math.abs(dz)>r.len)continue;const u=dx*Math.sin(r.yaw)-dz*Math.cos(r.yaw),l=dx*Math.cos(r.yaw)+dz*Math.sin(r.yaw);
  if(Math.abs(u)<r.len/2&&Math.abs(l)<r.w/2){const h=r.h*(u+r.len/2)/r.len;if(h<=y+.75&&h>best){best=h;rampHit=r}}}return best}
let rampHit=null;
// ---------- ragdolls: people go limp and tumble ----------
// 0 pelvis 1 neck 2 head 3 hipL 4 hipR 5 kneeL 6 kneeR 7 footL 8 footR 9 shL 10 shR 11 elbL 12 elbR 13 handL 14 handR
const RJ=[[0,3],[0,4],[3,4],[0,1],[1,9],[1,10],[9,10],[9,3],[10,4],[9,4],[10,3],[1,2],[2,0],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14],[2,9],[2,10],[5,6,.2],[7,8,.2]];
const RP=[[0,.9,0],[0,1.52,0],[0,1.78,0],[-.14,.88,0],[.14,.88,0],[-.14,.47,-.02],[.14,.47,-.02],[-.14,.08,0],[.14,.08,0],[-.33,1.5,0],[.33,1.5,0],[-.37,1.2,.02],[.37,1.2,.02],[-.38,.93,-.04],[.38,.93,-.04]];
const RAGS=[];
// a ragdoll from a standing pose at p facing yaw; v = launch velocity, sweep = extra speed for the legs (a car takes the legs first)
function newRag(p,yaw,s,v,sweep,spin){const rx=[Math.cos(yaw),0,Math.sin(yaw)],fw=[Math.sin(yaw),0,-Math.cos(yaw)],x=[],vv=[];
  for(let i=0;i<RP.length;i++){const[a,b,c]=RP[i];x.push([p[0]+(rx[0]*a-fw[0]*c)*s,p[1]+b*s,p[2]+(rx[2]*a-fw[2]*c)*s]);const lo=1-b/1.8;
    vv.push([v[0]+(sweep?sweep[0]*lo:0)+(spin||0)*rr(-1,1),v[1]+(sweep?sweep[1]*lo:0)+(spin||0)*rr(-.5,.5),v[2]+(sweep?sweep[2]*lo:0)+(spin||0)*rr(-1,1)])}
  const L_=RJ.map(([a,b,m])=>m!=null?-1:hyp(x[a][0]-x[b][0],x[a][1]-x[b][1],x[a][2]-x[b][2]));
  const r={x,v:vv,L:L_,t:0,rest:0,sleep:0,s};ragAdd(r);return r}
// only so many bodies move at once: the ones that have settled go to sleep first
function ragAdd(r){RAGS.push(r);if(RAGS.length>16){let i=RAGS.findIndex(o=>o!==r&&(o.sleep||o.rest>.15));if(i<0&&RAGS.length>28)i=0;if(i>=0){RAGS[i].sleep=1;RAGS.splice(i,1)}}}
function wakeRag(r){r.sleep=0;r.rest=0;if(!RAGS.includes(r))ragAdd(r)}
function stepRag(r,dt){if(r.sleep)return;r.t+=dt;const x=r.x,v=r.v,n=x.length,old=x.map(q=>[...q]),inW=W.water.some(([a,b,c,d])=>x[0][0]>a&&x[0][0]<c&&x[0][2]>b&&x[0][2]<d);
  for(let i=0;i<n;i++){v[i][1]-=(inW?3:15)*dt;if(inW){for(let k=0;k<3;k++)v[i][k]*=Math.max(0,1-2.5*dt)}x[i][0]+=v[i][0]*dt;x[i][1]+=v[i][1]*dt;x[i][2]+=v[i][2]*dt}
  const touch=new Array(n).fill(0);
  for(let it=0;it<5;it++){for(let j=0;j<RJ.length;j++){const[a,b,mn]=RJ[j],A=x[a],Bp=x[b],dx=Bp[0]-A[0],dy=Bp[1]-A[1],dz=Bp[2]-A[2],d=hyp(dx,dy,dz)||1e-4;
      let L_=r.L[j];if(L_<0){if(d>mn*r.s)continue;L_=mn*r.s}const k=(d-L_)/d*.5;A[0]+=dx*k;A[1]+=dy*k;A[2]+=dz*k;Bp[0]-=dx*k;Bp[1]-=dy*k;Bp[2]-=dz*k}
    for(let i=0;i<n;i++){const q=x[i],rad=i===2?.16:.09;if(collideP(q,rad))touch[i]=1;const fy=inW?-1.4:floorAt(q[0],q[2],q[1]+.35,.05);if(q[1]<fy+rad){q[1]=fy+rad;touch[i]=1}
      // on a car: ride on its roof and bonnet
      for(const c of CARS){if(Math.abs(c.p[0]-q[0])>3.5||Math.abs(c.p[2]-q[2])>3.5)continue;const M=CM[c.m],f=fwdC(c),rr_=rgtC(c),dx=q[0]-c.p[0],dz=q[2]-c.p[2],al=dx*f[0]+dz*f[1],la=dx*rr_[0]+dz*rr_[1];
        if(Math.abs(al)<M.L/2+rad&&Math.abs(la)<M.Wd/2+rad){const top=c.p[1]+(Math.abs(al)<M.L*.25?M.H:M.H*.62);if(q[1]<top+rad&&q[1]>c.p[1]+.15){
          // out the nearest way: up onto it if it came from above, otherwise off the side or the front, moving with the car
          const pu=top+rad-q[1],ps=M.Wd/2+rad-Math.abs(la),pf=M.L/2+rad-Math.abs(al);
          if(pu<.35&&pu<=ps&&pu<=pf){q[1]=top+rad;old[i][1]=Math.max(old[i][1],q[1]-.03);touch[i]=2;if(!r.car)r.car=c}
          else if(ps<pf){const s=la>=0?1:-1;q[0]+=rr_[0]*s*ps;q[2]+=rr_[1]*s*ps;old[i][0]=q[0]-c.v[0]*dt*.8;old[i][2]=q[2]-c.v[1]*dt*.8}
          else{const s=al>=0?1:-1;q[0]+=f[0]*s*pf;q[2]+=f[1]*s*pf;old[i][0]=q[0]-c.v[0]*dt*.8;old[i][2]=q[2]-c.v[1]*dt*.8}}}}}}
  let mx=0;for(let i=0;i<n;i++){const q=x[i],o=old[i];for(let k=0;k<3;k++)v[i][k]=(q[k]-o[k])/dt;if(v[i][1]>9)v[i][1]=9;const hv=hyp(v[i][0],v[i][2]);if(hv>26){v[i][0]*=26/hv;v[i][2]*=26/hv}if(touch[i]){const fr=Math.max(0,1-(touch[i]===2?3:9)*dt);v[i][0]*=fr;v[i][2]*=fr}mx=Math.max(mx,hyp(...v[i]))}
  r.car=null;if(mx<.35){r.rest+=dt;if(r.rest>.8){r.sleep=1;const i=RAGS.indexOf(r);if(i>=0)RAGS.splice(i,1)}}else r.rest=0}
// push a body (a car rolls into it, a bullet, a blast)
function pushRag(r,v,at,rad){wakeRag(r);for(let i=0;i<r.x.length;i++){if(at&&hyp(r.x[i][0]-at[0],r.x[i][1]-at[1],r.x[i][2]-at[2])>rad)continue;for(let k=0;k<3;k++)r.v[i][k]+=v[k]}}
function ragCenter(r){return r.x[0]}
// someone gets hit hard enough to go flying (by a car, a blast, a heavy hit); alive ones get up again after a while
function ragHit(e,v,sp,blast,sweep){if(e.car||ET[e.k].air||ET[e.k].veh||(ET[e.k].calm&&!ET[e.k].kill))return;if(e.rag){pushRag(e.rag,v);return}
  const up=blast?Math.min(9,3+sp*.4):Math.min(7,1.6+sp*.22);e.rag=newRag(e.p,e.yaw,e.sc||1,[v[0],v[1]+up,v[2]],sweep,blast?2:.6);e.fly=null;e.down=0;e.getUp=rr(1.2,2.2)}
function ragGetUp(e){const r=e.rag,pv=r.x[0];e.rag=null;const i=RAGS.indexOf(r);if(i>=0)RAGS.splice(i,1);const fp=freePt(pv[0],pv[2],.4,4);e.p=[fp[0],floorAt(fp[0],fp[1],pv[1]+.5),fp[1]];e.down=.7;e.yaw=Math.atan2(r.x[2][0]-r.x[0][0],-(r.x[2][2]-r.x[0][2]))||e.yaw}
// the player goes flying
function ragP(v,sweep,spin){if(P.rag)return pushRag(P.rag,v);if(P.veh)return;P.rag=newRag(P.p,P.by,1,v,sweep,spin||.6);P.getUp=rr(1.4,2)}
function stepRagP(dt){const r=P.rag;stepRag(r,dt);const pv=r.x[0];P.p=[pv[0],floorAt(pv[0],pv[2],pv[1]+.4),pv[2]];P.v=[0,0,0];
  if(!P.dead&&(r.sleep||r.rest>.3)&&r.t>P.getUp){P.rag=null;const i=RAGS.indexOf(r);if(i>=0)RAGS.splice(i,1);const fp=freePt(pv[0],pv[2],.4,4);P.p=[fp[0],floorAt(fp[0],fp[1],pv[1]+.5),fp[1]];P.inv=Math.max(P.inv,.6)}}
// draw a body from its points: boxes between the joints
function seg(a,b,side,hx,hz,c,ex=0){const y=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],l=hyp(...y)||1e-4;y[0]/=l;y[1]/=l;y[2]/=l;let x=side,dd=x[0]*y[0]+x[1]*y[1]+x[2]*y[2];x=[x[0]-y[0]*dd,x[1]-y[1]*dd,x[2]-y[2]*dd];const xl=hyp(...x);
  if(xl<1e-3)x=Math.abs(y[1])<.9?norm3([y[2],0,-y[0]]):[1,0,0];else x=[x[0]/xl,x[1]/xl,x[2]/xl];const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
  const F={o:[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],R:[x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]]};bx(F,0,0,0,hx,l/2+ex,hz,c);return F}
function drawRag(r,c,hit){const x=r.x,s=r.s,col=v=>hit?[Math.min(1,v[0]*1.6),v[1]*.8,v[2]*.8]:v,sd=[x[4][0]-x[3][0],x[4][1]-x[3][1],x[4][2]-x[3][2]],ss=[x[10][0]-x[9][0],x[10][1]-x[9][1],x[10][2]-x[9][2]];
  MT=12;seg(x[3],x[5],sd,.11*s,.12*s,col(c[1]),.03);seg(x[4],x[6],sd,.11*s,.12*s,col(c[1]),.03);seg(x[5],x[7],sd,.1*s,.11*s,col(c[1]));seg(x[6],x[8],sd,.1*s,.11*s,col(c[1]));
  MT=0;for(const i of[7,8])bx(FR0(x[i][0],x[i][1],x[i][2],ID),0,0,0,.1*s,.07*s,.1*s,BOOT);
  MT=12;const mid=[(x[3][0]+x[4][0])/2,(x[3][1]+x[4][1])/2,(x[3][2]+x[4][2])/2],T_=seg(x[1],mid,ss,.27*s,.17*s,col(c[0]),.06);MT=0;bx(T_,0,-hyp(x[1][0]-mid[0],x[1][1]-mid[1],x[1][2]-mid[2])/2+.04,0,.28*s,.045*s,.18*s,BELT);
  MT=12;seg(x[9],x[11],ss,.08*s,.09*s,col(c[0]),.03);seg(x[10],x[12],ss,.08*s,.09*s,col(c[0]),.03);seg(x[11],x[13],ss,.075*s,.085*s,col(c[0]));seg(x[12],x[14],ss,.075*s,.085*s,col(c[0]));
  MT=11;for(const i of[13,14])bx(FR0(x[i][0],x[i][1],x[i][2],ID),0,0,0,.07*s,.07*s,.07*s,col(c[2]));
  const H=seg(x[2],x[1],ss,.17*s,.17*s,col(c[2]),-.02);const H2={o:x[2],R:H.R};MT=0;bx(H2,-.07*s,.03*s,-.17*s,.025*s,.025*s,.01,[.08,.08,.08]);bx(H2,.07*s,.03*s,-.17*s,.025*s,.025*s,.01,[.08,.08,.08]);MT=12;if(!r.hatOff)hat(H2,c[4],c,s);MT=0}
// ---------- activities: races, rampages, street events ----------
const nodeXZ=([a,s])=>[AV[a],ST[s]];
const RACES=[
 {n:["Giro del Centro","Giro del Centro"],nodes:[[1,1],[2,1],[3,1],[3,2],[2,2],[2,3],[1,3],[0,3],[0,2],[0,1],[1,1]],laps:2,pay:[3000,250]},
 {n:["Sprint di Città Nuova","Sprint di Città Nuova"],nodes:[[2,0],[3,0],[4,0],[4,1],[4,2],[3,2],[3,3],[4,3],[5,3],[5,4],[4,4],[3,4],[2,4]],laps:1,pay:[2500,200]},
 {n:["Gran Premio di Porto Dueck","Gran Premio di Porto Dueck"],nodes:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[5,1],[5,2],[5,3],[5,4],[4,4],[3,4],[2,4],[1,4],[0,4],[0,3],[0,2],[0,1],[0,0]],laps:1,pay:[5000,400]}];
const RAMPS_=[{x:-172,z:-150,w:"sm",n:30},{x:150,z:160,w:"tb",n:30},{x:-60,z:160,w:"ps",n:25},{x:228,z:-60,w:"lm",n:40}];
function activitiesSetup(){W.races=RACES.map((r,i)=>{const a=rP(r)[0],b=rP(r)[1],d=norm3([b[0]-a[0],0,b[1]-a[1]]);const x=a[0]+d[0]*16,z=a[1]+d[2]*16;W.icons.push({k:"race",x,z,n:r.n});return{i,x,z,d}});
  W.ramp=RAMPS_.map((r,i)=>{const p=freePt(r.x,r.z,.5,10);W.icons.push({k:"ramp",x:p[0],z:p[1],n:["Rampage","Furia"]});return{...r,i,x:p[0],z:p[1]}})}
function actNear(){const pp=posOf(P);if(R.m||R.job||R.race||R.rampage)return null;for(const r of W.races)if(hyp(r.x-pp[0],r.z-pp[2])<6)return{k:"race",r};if(!P.veh)for(const r of W.ramp)if(hyp(r.x-pp[0],r.z-pp[2])<2.2)return{k:"ramp",r};return null}
function startRace(i){const Rc=RACES[i],st0=W.races[i],z=famS();if(P.veh)exitCar();const d=st0.d,yaw=yawOf(d[0],d[2]),rg=[Math.cos(yaw),Math.sin(yaw)];
  // clear the grid, line up four cars
  R.want=0;for(let k=CARS.length-1;k>=0;k--){const c=CARS[k];if(c.keep)continue;if(hyp(c.p[0]-st0.x,c.p[2]-st0.z)<30){if(c.driver&&c.driver!==P)c.driver.gone=1;CARS.splice(k,1)}}
  const slots=[[-2.4,0],[2.4,0],[-2.4,-7],[2.4,-7]],cols=["#c9252b","#e8c040","#2a5a9a","#2f8a4a"],me=Math.floor(Math.random()*2);const racers=[];
  slots.forEach(([l,b],k)=>{const x=st0.x+rg[0]*l+d[0]*b,zz=st0.z+rg[1]*l+d[2]*b,c=newCar(Rc.car||"sport",x,zz,yaw,{col:cols[k],keep:1,race:1});c.hp=c.max=240;if(k===me){enterCar(c);P.yaw=yaw}else{const dr=spawnE("civ",x,zz,{exact:1,keep:1});dr.car=c;c.driver=dr;c.ai={mode:"race",cp:1,lap:0,sk:rr(.88,.96),off:[-1.8,0,1.8][racers.length]};racers.push(c)}});
  R.race={i,me:P.veh,racers,cp:1,lap:0,t:-3.5,count:3,nodes:rP(Rc),done:[],last:z.race&&z.race[i]};R.toast=null;R.noCops=1;SND.click()}
function raceNext(rc,cp){const n=rc.nodes;return n[cp]}
function stepRace(dt){const rc=R.race;if(!rc)return;rc.t+=dt;const n=rc.nodes,last=n.length-1,Rd=RACES[rc.i];
  if(rc.t<0){const c=Math.ceil(-rc.t);if(c!==rc.count&&c<=3){rc.count=c;tone(660,.15,"square",.12);R.big={t:.9,a:String(c),b:""}}for(const c of[rc.me,...rc.racers]){c.v=[0,0];c.spd=0}    R.obj=L("Get ready…","Pronti…");R.marker=n[1];return}
  if(!rc.go){rc.go=1;tone(990,.4,"square",.14);R.big={t:1,a:L("GO!","VIA!"),b:""}}
  // the racers drive checkpoint to checkpoint, braking for corners
  for(const c of rc.racers){const ai=c.ai;if(!ai||ai.mode!=="race"||!c.driver||c.dead)continue;const pv=n[ai.cp-1]||n[0],t0=n[ai.cp],sd=norm3([t0[0]-pv[0],0,t0[1]-pv[1]]),tg=[t0[0]-sd[2]*ai.off,t0[1]+sd[0]*ai.off],dx=tg[0]-c.p[0],dz=tg[1]-c.p[2],dist=hyp(dx,dz);
    if(dist<11){ai.cp++;if(ai.cp>last){ai.lap++;if(ai.lap>=Rd.laps){ai.mode="park";c.ai=null;rc.done.push(c);continue}ai.cp=1}}
    const nx=n[Math.min(ai.cp+1,last)],turn=Math.abs(angD(yawOf(dx,dz),yawOf(nx[0]-tg[0],nx[1]-tg[1])));let tgt=CM[c.m].top*ai.sk;if(turn>.5&&dist<42)tgt=Math.min(tgt,13+dist*.35);
    // keep it close: a little help from behind, a little drag in front
    const myD=rc.cp*1000-hyp(n[rc.cp][0]-rc.me.p[0],n[rc.cp][1]-rc.me.p[2])+rc.lap*1e5,itsD=ai.cp*1000-dist+ai.lap*1e5;tgt*=itsD<myD-60?1.08:itsD>myD+80?.9:1;
    const err=angD(c.yaw,yawOf(dx,dz));let thr=cl((tgt-c.spd)*.5,-1,1),steer=cl(err*2.6,-1,1);
    if(ai.rev>0){ai.rev-=dt;thr=-1;steer=-ai.rs}else if(c.spd<1.5&&rc.t>3){ai.stuck=(ai.stuck||0)+dt;if(ai.stuck>1.2){ai.stuck=0;ai.rev=1;ai.rs=Math.sign(err)||1}}else ai.stuck=0;
    drive(c,thr,steer,Math.abs(err)>1&&c.spd>14?1:0,dt);carHits(c)}
  // you
  const me=rc.me,tg=n[rc.cp];R.marker=tg;R.markC=[1,1,1];
  if(P.veh===me&&hyp(tg[0]-me.p[0],tg[1]-me.p[2])<11){rc.cp++;SND.coin();if(rc.cp>last){rc.lap++;if(rc.lap>=Rd.laps){return raceEnd(true)}rc.cp=1;R.big={t:1.6,a:L("Final lap!","Ultimo giro!"),b:""}}}
  if(P.veh!==me){rc.off=(rc.off||0)+dt;if(rc.off>10||me.dead)return raceEnd(false,me.dead?L("Your car is wrecked","La tua auto è distrutta"):L("You left your car","Hai lasciato l'auto"))}else rc.off=0;
  const all=[me,...rc.racers.filter(c=>c.ai&&c.ai.mode==="race")],score=c=>{if(c===me)return rc.lap*1e5+rc.cp*1000-hyp(n[rc.cp][0]-c.p[0],n[rc.cp][1]-c.p[2]);const a=c.ai;return a.lap*1e5+a.cp*1000-hyp(n[a.cp][0]-c.p[0],n[a.cp][1]-c.p[2])};
  rc.pos=rc.done.length+1+all.filter(c=>c!==me&&score(c)>score(me)).length;
  const tot=(n.length-1)*Rd.laps,doneCp=rc.lap*(n.length-1)+rc.cp-1;R.obj=`🏁 ${N(Rd.n)} · ${ord(rc.pos)}/4 · ${L("Checkpoint","Checkpoint")} ${doneCp}/${tot} · ${tfmt(rc.t)}`}
const ord=n=>L(["1st","2nd","3rd","4th"][n-1]||n+"th",n+"°");
const tfmt=t=>{t=Math.max(0,t);const m=Math.floor(t/60),s=t-m*60;return m+":"+(s<10?"0":"")+s.toFixed(1)};
function raceEnd(win,why){const rc=R.race;if(!rc)return;R.race=null;R.marker=null;R.markC=null;R.obj="";R.noCops=0;const z=famS();
  for(const c of rc.racers){c.keep=0;if(c.ai&&c.ai.mode==="race"){c.ai={mode:"park"};c.parked=1}}rc.me.keep=0;
  if(!win){R.big={t:3,a:L("RACE OVER","GARA FINITA"),b:why||""};SND.empty&&SND.empty();return}
  const pos=rc.pos||1,Rd=RACES[rc.i];if(!z.race||typeof z.race!=="object"||Array.isArray(z.race))z.race={};const best=z.race[rc.i],rec=!best||rc.t<best;if(rec)z.race[rc.i]=Math.round(rc.t*10)/10;
  const v=payOut(payOf(Rd.pay[0],Rd.pay[1])*[1,.45,.25,.12][pos-1],pos===1);if(pos===1){z.wins++;SND.win()}else SND.coin();
  R.big={t:4.5,a:pos===1?L("YOU WIN!","HAI VINTO!"):L(`${ord(pos)} place`,`${ord(pos)} posto`),b:`${tfmt(rc.t)}${rec?" · "+L("new record!","nuovo record!"):""} · +${fmt(v)} Duecks`}}
function startRampage(i){const r=W.ramp[i],w=r.w;give(w,WP[w].mag*4);P.wi=P.w.indexOf(w);R.rampage={i,w,n:r.n,k:0,t:120,x:r.x,z:r.z,spawnT:0};R.noCops=1;R.want=0;
  R.big={t:3,a:L("RAMPAGE!","FURIA!"),b:L(`Take out ${r.n} Rossi soldiers in 2 minutes`,`Elimina ${r.n} soldati dei Rossi in 2 minuti`)};SND.alarm()}
function stepRampage(dt){const rp=R.rampage;if(!rp)return;rp.t-=dt;const pp=posOf(P);
  const alive_=ENTS.filter(e=>e.ramp&&!e.dead);rp.spawnT-=dt;if(alive_.length<7&&rp.spawnT<=0){rp.spawnT=.8;const a=rr(0,TAU),d=rr(22,40),e=spawnE(Math.random()<.2?"rossiS":"rossi",pp[0]+Math.cos(a)*d,pp[2]+Math.sin(a)*d,{hostile:1,ramp:1});e.tgt=P;e.react=rr(.6,1.2);e.onDie=()=>{if(R.rampage===rp){rp.k++;if(rp.k>=rp.n)rampEnd(true)}}}
  R.obj=`🔥 ${L("Rampage","Furia")}: ${rp.k}/${rp.n} · ${tfmt(rp.t)}`;if(rp.t<=0)rampEnd(false)}
function rampEnd(win){const rp=R.rampage;if(!rp)return;R.rampage=null;R.obj="";R.noCops=0;for(const e of ENTS)if(e.ramp&&!e.dead){e.ramp=0;e.hostile=0;e.flee=8;e.from=[posOf(P)[0],posOf(P)[2]];e.team="civ"}
  if(win){const z=famS();if(!Array.isArray(z.ramp))z.ramp=[];const first=!z.ramp.includes(rp.i);if(first)z.ramp.push(rp.i);const v=payOut(payOf(first?4000:1200,first?300:90),true);SND.win();R.big={t:4,a:L("RAMPAGE COMPLETE","FURIA COMPLETATA"),b:"+"+fmt(v)+" Duecks"}}
  else R.big={t:3,a:L("RAMPAGE FAILED","FURIA FALLITA"),b:L(`${rp.k} of ${rp.n}`,`${rp.k} su ${rp.n}`)}}
// random things that happen on the street: a bag snatcher, a cash van
function stepEvents(dt){if(R.m||R.race||R.rampage){return}const ev=R.ev,pp=posOf(P);
  if(!ev){R.evT=(R.evT==null?40:R.evT)-dt;if(R.evT>0||R.job)return;R.evT=rr(70,120);
    if(Math.random()<.55&&!P.veh){const p=sidewalkPt(25,45);if(!p)return;const v=spawnE("civ",p[0],p[1],{}),th=spawnE("snitch",p[0]+1.2,p[1],{thief:1});th.flee=999;th.from=[pp[0],pp[2]];th.hp=th.max=60;
      v.flee=0;v.hands=1;R.ev={k:"thief",e:th,v,t:60};say("radio",["Al ladro! Someone just grabbed a lady's bag. Stop him!","Al ladro! Hanno appena scippato una signora. Fermalo!"]);SND.alarm()}
    else{const c=spawnTraffic(pp[0],pp[2],60,140,"van","guard",{col:"#5a6a7a",cash:1});if(!c)return;c.hp=c.max=420;c.keep=1;R.ev={k:"van",c,t:120};say("radio",["A cash van is driving through town. It's full of Duecks…","Un furgone portavalori sta attraversando la città. È pieno di Duecks…"])}
    return}
  ev.t-=dt;
  if(ev.k==="thief"){const th=ev.e;R.marker=[th.p[0],th.p[2]];R.markC=[1,.3,.25];if(!th.dead){th.from=[pp[0],pp[2]];th.flee=999}
    if(th.dead&&!ev.dropped){ev.dropped=1;ev.bag=[th.p[0],th.p[2]];PICK.push({k:"bag",x:th.p[0],z:th.p[2],y:th.p[1],t:0,life:60})}if(ev.bag)R.marker=ev.bag;
    if(ev.dropped&&!PICK.some(k=>k.k==="bag")){R.ev=null;R.marker=null;R.markC=null;return}
    if(ev.t<=0||(!th.dead&&hyp(th.p[0]-pp[0],th.p[2]-pp[2])>130)){R.ev=null;R.marker=null;R.markC=null;R.toast={text:L("The bag snatcher got away","Lo scippatore è scappato"),t:2}}}
  else if(ev.k==="van"){const c=ev.c;R.marker=[c.p[0],c.p[2]];R.markC=[1,.3,.25];if((!c.driver||c.dead)&&!ev.open&&Math.abs(c.spd)<1){ev.open=1;for(let i=0;i<5;i++)PICK.push({k:"cash",v:payOf(400,25),x:c.p[0]+rr(-2,2),z:c.p[2]+rr(-2,2),y:c.p[1],t:0,life:60});c.keep=0;
      if(c.driver&&c.driver!==P){c.driver.car=null;c.driver.p=[c.p[0]+2,c.p[1],c.p[2]];c.driver.hostile=1;c.driver=null}R.big={t:3,a:L("The cash van is open!","Il furgone è aperto!"),b:L("Grab the money","Prendi i soldi")};R.ev=null;R.marker=null;R.markC=null;crime(2,c.p,1);return}
    if(ev.t<=0||hyp(c.p[0]-pp[0],c.p[2]-pp[2])>220){c.keep=0;R.ev=null;R.marker=null;R.markC=null}}}
// when the city is built: ramps, stunt jumps, street furniture, a last check that parking bays are clear
// stunt jumps on the middle of the road, aimed across a junction (and one on the beach)
function stuntRamps(){const SJ=[[-120,-59,Math.PI],[40,59,0],[101,-120,Math.PI/2],[-21,40,-Math.PI/2],[200,-21,0],[-101,120,-Math.PI/2],[-200,-101,0],[120,21,Math.PI]];
  SJ.forEach(([x,z,y])=>ramp(x,z,y,7,3,2.3,1));ramp(-222,-30,0,8,4,2.6,1)}
function streetLife(){
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const b=blkR(i,j),d=BD[j][i],trees=d==="old"||d==="hills"||d==="park"||d==="piazza",down=d==="down",ind=d==="ind"||d==="rossi";
    const sides=[[b.x0+.9,b.z0+.9,b.x1-.9,b.z0+.9,0],[b.x0+.9,b.z1-.9,b.x1-.9,b.z1-.9,1],[b.x0+.9,b.z0+.9,b.x0+.9,b.z1-.9,2],[b.x1-.9,b.z0+.9,b.x1-.9,b.z1-.9,3]];
    for(const[ax,az,bx_,bz,f]of sides){const L_=hyp(bx_-ax,bz-az),at=u=>[lerp(ax,bx_,u/L_),lerp(az,bz,u/L_)],inw=[[0,1.2],[0,-1.2],[1.2,0],[-1.2,0]][f],yaw=[0,Math.PI,-Math.PI/2,Math.PI/2][f];
      // lamps every 22 m
      for(let u=8;u<L_-6;u+=22){const[x,z]=at(u);if(vacant(x-.3,z-.3,x+.3,z+.3,{park:false}))prop("lamp",x,z)}
      if(trees)for(let u=19;u<L_-12;u+=22){if(sr.r()<.8){const[x,z]=at(u);const s=.7+sr.r()*.15,cr=1.75*s;if(vacant(x-cr+inw[0]*.4,z-cr+inw[1]*.4,x+cr,z+cr,{lo:[x-.5,z-.5,x+.5,z+.5],lowH:2.2,deco:1,park:false}))ctree(x,z,s)}}
      const put=(k,u,o,yw)=>{if(u<4||u>L_-4)return;const[x,z]=at(u),px=x+inw[0]*o,pz=z+inw[1]*o,r=PK[k].wide?PK[k].r+.2:PK[k].r+.25;if(vacant(px-r,pz-r,px+r,pz+r,{park:false,deco:k==="phone"}))prop(k,px,pz,yw==null?yaw:yw)};
      put("hyd",L_/2+3,-.2);put("bin",9.6,.2);if(L_>60)put("bin",L_-16,.2);
      if(trees&&sr.r()<.6)put("bench",30+sr.r()*10,.9);if(down)for(let u=14;u<L_-8;u+=22)put("meter",u,-.35);
      if((d==="old"||d==="piazza"||down)&&sr.r()<.35)put("phone",40,.9);if(ind&&sr.r()<.5)for(let k=0;k<3;k++)put("barrel",24+k*1.1,1.6)}}
  // more barrels where it's industrial, cones at a road job
  for(const[x,z]of[[-150,170],[-100,180],[60,170],[150,170],[200,178],[-160,100],[-60,96],[170,100],[230,150]])for(let k=0;k<3;k++){const px=x+R_(-3,3),pz=z+R_(-3,3);if(vacant(px-.6,pz-.6,px+.6,pz+.6))prop("barrel",px,pz)}
  for(let k=0;k<6;k++)if(vacant(-62.5+k*1.2-.3,-38.5,-62.5+k*1.2+.3,-37.9,{park:false}))prop("cone",-62.5+k*1.2,-38.2);
  // parking bays: drop any that ended up on something
  W.park=W.park.filter(p=>{if(p.show)return true;for(const b of W.boxes){if(b.inv||b.y1<=Y0+.05||b.y0>2)continue;if(p.x+2.5>b.x0&&p.x-2.5<b.x1&&p.z+2.5>b.z0&&p.z-2.5<b.z1)return false}for(const r of W.ramps)if(hyp(r.x-p.x,r.z-p.z)<r.len/2+4)return false;return true});
  activitiesSetup()}
// ---------- cars in the air: ramps, blasts, rolling over ----------
function groundCar(c,dt,fv,yr,thr,top){const[a,b]=circ(c),M=CM[c.m],fa=floorAt(a[0],a[1],c.p[1]+.6,.4),fb_=floorAt(b[0],b[1],c.p[1]+.6,.4),fy=Math.max(fa,fb_),rh=rampAt(c.p[0],c.p[2],c.p[1]+.6);
  if(rh>0)c.lastRamp=rampHit;
  if(fy<c.p[1]-.4&&Math.abs(fv)>4){c.air=1;c.airT=0;c.vy=Math.max(0,c.climb||0);c.pv=(c.pitch||0)>.05?-.25:0;c.rv=0;c.jump=c.lastRamp;c.jx=[c.p[0],c.p[2]];
    if(c===P.veh&&c.jump&&c.jump.stunt&&!famS().stunts.includes(c.jump.i)&&Math.abs(fv)>14)R.slow=.4;return}
  const ny=rh>0?fy:c.p[1]+(fy-c.p[1])*Math.min(1,dt*12);c.climb=dt>0?(ny-c.p[1])/dt:0;c.p[1]=ny;if(rh<=0&&fy<.5)c.lastRamp=null;
  const pt=Math.atan2(fa-fb_,Math.max(.5,M.L-M.Wd));
  if(c.m==="vespa")c.roll=lerp(c.roll||0,cl(-yr*Math.abs(fv)*.045,-.55,.55),dt*6);else c.roll=lerp(c.roll||0,cl(-c.slip*.02-yr*fv*.004,-.08,.08),dt*6);
  c.pitch=lerp(c.pitch||0,pt+cl((c.brake?-.035:0)+(thr>0&&fv<top*.5?.02:0),-.05,.05),dt*(rh>0?14:6))}
function airDrive(c,dt){const M=CM[c.m];
  if(c.flip){// on its roof: it slides to a stop, then it starts to burn
    c.v[0]*=Math.max(0,1-2.5*dt);c.v[1]*=Math.max(0,1-2.5*dt);c.spd=0;c.p[0]+=c.v[0]*dt;c.p[2]+=c.v[1]*dt;{const base=c.p[1]-(c.fl||0);c.fl=(M.H||1.4)*.95;c.p[1]=floorAt(c.p[0],c.p[2],base+.6,.8)+c.fl}c.roll=lerp(c.roll,Math.PI,dt*6);c.pitch=lerp(c.pitch,0,dt*6);
    c.flipT=(c.flipT||0)+dt;if(c.flipT>5&&!c.dead)hurtCar(c,999,c.lastHitBy||"x");if(Math.random()<.3)part([c.p[0],c.p[1]+.4,c.p[2]],[rr(-.3,.3),1.2,rr(-.3,.3)],1.2,[.5,.5,.5],.4,-.6,0,"smoke");
    if(c.driver&&c.driver!==P&&c.flipT>.8){const e=c.driver;e.car=null;c.driver=null;const r=rgtC(c);e.p=[c.p[0]+r[0]*1.8,c.p[1],c.p[2]+r[1]*1.8];if(ET[e.k].civ){e.flee=8;e.from=[c.p[0],c.p[2]]}else e.hostile=1;c.ai=null}
    if(c===P.veh&&R.flipC!==c){R.flipC=c;R.toast={text:L("Upside down! Get out (F)","Ribaltata! Scendi (F)"),t:2.5}}return}
  c.airT=(c.airT||0)+dt;c.vy-=17*dt;c.p[0]+=c.v[0]*dt;c.p[2]+=c.v[1]*dt;c.p[1]+=c.vy*dt;c.pitch+=(c.pv||0)*dt;c.roll+=(c.rv||0)*dt;c.yaw+=(c.yv||0)*dt;c.wheel+=(c.spd||0)*dt/.35;
  const[a,b,rad]=circ(c);for(const q of[a,b]){const s=[q[0],c.p[1],q[1]];collide(s,rad,1.5);const dx=s[0]-q[0],dz=s[2]-q[1];if(dx||dz){c.p[0]+=dx;c.p[2]+=dz;const l=hyp(dx,dz),nx=dx/l,nz=dz/l,vn=c.v[0]*nx+c.v[1]*nz;if(vn<0){c.v[0]-=nx*vn*1.3;c.v[1]-=nz*vn*1.3;if(-vn>6){hurtCar(c,(-vn-5)*3,"x");if(c===P.veh){SND.crash(-vn);shake(.5)}}}}}
  carProps(c);if(c.p[1]<-20){c.p[1]=0;c.air=0}
  const al=(M.H||1.4)*.95*Math.max(0,1-Math.cos(c.roll||0)*Math.cos(c.pitch||0))/2,fy=Math.max(floorAt(a[0],a[1],c.p[1]+.3,.4),floorAt(b[0],b[1],c.p[1]+.3,.4));if(c.p[1]-al<=fy&&c.vy<=0)land(c,fy)}
function land(c,fy){const imp=-c.vy,cr=Math.cos(c.roll||0),cp=Math.cos(c.pitch||0);c.p[1]=fy;c.vy=0;c.air=0;
  const up=cr>.35&&cp>.35;if(c===P.veh){shake(Math.min(1,imp/16));if(imp>5)SND.crash(imp*.8)}if(imp>9)hurtCar(c,(imp-9)*4.5,c.lastHitBy||"x");
  for(let i=0;i<6&&imp>5;i++)part([c.p[0]+rr(-1,1),c.p[1]+.2,c.p[2]+rr(-1,1)],[rr(-2,2),rr(.5,2),rr(-2,2)],rr(.6,1.1),[.7,.68,.64],rr(.4,.7),-.3,0,"smoke");
  if(!up){if(c.m==="vespa"&&c.driver)throwRider(c,imp+6);c.flip=1;c.flipT=0;c.roll=Math.PI;c.pitch=0;c.fl=(CM[c.m].H||1.4)*.95;c.p[1]=fy+c.fl;c.v[0]*=.5;c.v[1]*=.5;c.pv=c.rv=c.yv=0}
  else{c.roll=Math.atan2(Math.sin(c.roll),Math.cos(c.roll))*.4;c.pitch=Math.atan2(Math.sin(c.pitch),Math.cos(c.pitch))*.4;c.pv=c.rv=c.yv=0;if(imp>11&&!c.bounced){c.bounced=1;c.air=1;c.vy=imp*.2;c.airT=c.airT||0;return}}
  c.bounced=0;
  // a stunt jump?
  if(c===P.veh&&c.jump&&c.jump.stunt){const j=c.jump,dist=hyp(c.p[0]-c.jx[0],c.p[2]-c.jx[1]),z=famS();R.slow=0;
    if(up&&c.airT>.7&&dist>14){const first=!z.stunts.includes(j.i);if(first)z.stunts.push(j.i);const v=payOut(payOf(first?1500:150,first?120:10),first);SND.win();
      R.big={t:3.5,a:first?L("UNIQUE STUNT BONUS!","SALTO PERFETTO!"):L("Stunt!","Salto!"),b:`${Math.round(dist)} m · ${c.airT.toFixed(1)} s · +${fmt(v)} Duecks${first?" · "+z.stunts.length+"/"+W.ramps.filter(r=>r.stunt).length:""}`}}
    else if(!up)R.big={t:2.5,a:L("Stunt failed","Salto fallito"),b:L("Land on your wheels","Atterra sulle ruote")}}
  c.jump=null;if(c===P.veh)R.slow=0}
// a scooter rider comes off
function throwRider(c,imp){const v=[c.v[0]*.9,0,c.v[1]*.9],e=c.driver;c.driver=null;c.ai=null;
  if(e===P){P.veh=null;engine(null);radioOff();R.lastCar=c;P.p=[c.p[0],c.p[1]+.6,c.p[2]];P.by=c.yaw;ragP([v[0],2,v[2]],null,1.2);hurtP(Math.min(60,imp*1.6),null);R.toast={text:L("Ouch!","Ahia!"),t:1.2}}
  else if(e){e.car=null;e.p=[c.p[0],c.p[1]+.6,c.p[2]];e.yaw=c.yaw;ragHit(e,v,imp,0);hurtE(e,imp*2.5,c.lastHitBy==="pl"?"pl":"x",norm3([v[0],0,v[2]]))}}
// a blast throws cars about
function blastCar(c,p,r){if(c.flip)return;const d=hyp(c.p[0]-p[0],c.p[2]-p[2]),k=(r+1.5-d);if(k<=0)return;c.air=1;c.airT=0;c.vy=Math.max(c.vy||0,2+k*1.6);const n=Math.max(d,.5);c.v[0]+=(c.p[0]-p[0])/n*k*1.4;c.v[1]+=(c.p[2]-p[2])/n*k*1.4;c.rv=rr(-2.5,2.5)*Math.min(1,k/4);c.pv=rr(-1.5,1.5)*Math.min(1,k/4);c.yv=rr(-1,1);
  if(c.m==="vespa"&&c.driver)throwRider(c,k*3)}
// ---------- the scooter ----------
function drawVespa(c){const F0=FR0(c.p[0],c.p[1],c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),F=c.wh>.01?sub(sub(F0,0,0,.6,rot(0,c.wh)),0,0,-.6):F0,col=c.blown?[.13,.12,.11]:c.col,dk=[.08,.08,.09],ch=[.7,.7,.72];
  MT=17;bx(F,0,.55,.35,.22,.25,.45,col);bx(F,0,.5,-.45,.2,.42,.08,col);bx(F,0,.3,-.1,.16,.06,.45,col);MT=12;bx(F,0,.86,.3,.17,.06,.32,[.15,.12,.1]);
  MT=4;bx(F,0,1.0,-.52,.04,.32,.04,ch);bx(F,0,1.32,-.54,.32,.025,.025,ch);MT=7;bx(F,0,1.18,-.58,.09,.07,.03,[1,.96,.85],W.night&&!c.blown?1.8:.2);bx(F,0,.62,.82,.07,.05,.02,[.9,.08,.05],c.brake?2:W.night?.8:.2);
  MT=0;for(const fz of[-.62,.6]){const W_=sub(F,0,.24,fz,rot(fz<0?c.steer*.5:0));cyl(sub(W_,0,0,0,rot(0,0,Math.PI/2)),0,0,0,.24,.07,dk,0,10);MT=4;cyl(sub(W_,.07,0,0,rot(0,0,Math.PI/2)),0,0,0,.12,.01,ch,0,8);MT=0}
  const rider=c===P.veh?(FP()?null:myLook()):c.driver&&c.driver.lc;
  if(rider){MT=12;for(const s of[-1,1]){const T=sub(F,s*.14,.92,.2,rot(0,1.2));bx(T,0,-.22,0,.1,.24,.11,rider[1]);bx(sub(F,s*.15,.6,-.18,ID),0,-.05,0,.09,.25,.1,rider[1])}
    const Tz=sub(F,0,1,.22,rot(0,-.25));bx(Tz,0,.32,0,.25,.34,.16,rider[0]);for(const s of[-1,1]){const A=sub(Tz,s*.3,.58,0,rot(0,1.1,s*.15));bx(A,0,-.26,0,.08,.26,.09,rider[0]);MT=11;bx(A,0,-.55,0,.07,.07,.07,rider[2]);MT=12}
    const H=sub(Tz,0,.86,0);MT=11;bx(H,0,0,0,.17,.19,.17,rider[2]);MT=0;bx(H,-.07,.03,-.17,.025,.025,.01,[.08,.08,.08]);bx(H,.07,.03,-.17,.025,.025,.01,[.08,.08,.08]);MT=12;hat(H,rider[4],rider,1);MT=0}
  if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+.9,c.p[2],1,[1,.5,.15],1.2);MT=0}
// ---------- people who live and work inside the buildings ----------
// registered while the city is built, they appear when you come near
function npc(k,x,z,yaw,o={}){W.npcs.push({k,x,z,yaw,...o})}
function stepNpcs(){const pp=posOf(P);for(const n of W.npcs){if(hyp(n.x-pp[0],n.z-pp[2])>70)continue;if(n.e&&ENTS.includes(n.e)&&!n.e.dead)continue;
  const e=spawnE(n.k,n.x,n.z,{exact:1,py:n.py||Y0+.3});e.yaw=n.yaw;e.home=1;if(n.down){e.down=1e9;e.supine=n.supine}if(n.py)e.p[1]=n.py;if(n.look)e.lc=lookOf(n.look).map(hx);n.e=e}}
// a wall inside a building, the full height of the room
const iw=(x0,z0,x1,z1,h,c="#f2e6cc")=>withM(11,()=>B(x0,z0,x1,z1,h,c,Y0));
function doorFrame(x0,z0,x1,z1,h=3,c="#5a3a22"){withM(3,()=>{if(x1-x0<z1-z0){D(x0-.05,z0-.12,x1+.05,z0,h,c,Y0);D(x0-.05,z1,x1+.05,z1+.12,h,c,Y0);D(x0-.05,z0-.12,x1+.05,z1+.12,.14,c,Y0+h)}else{D(x0-.12,z0-.05,x0,z1+.05,h,c,Y0);D(x1,z0-.05,x1+.12,z1+.05,h,c,Y0);D(x0-.12,z0-.05,x1+.12,z1+.05,.14,c,Y0+h)}})}
function painting(x,z,f,w,h,y,c){// f: which way it faces, 0 +z,1 -z,2 +x,3 -x
  const fr="#b8902a",t=.04;withM(4,()=>{if(f<2){const s=f===0?1:-1;D(x-w/2-.08,z-(s<0?t:0),x+w/2+.08,z+(s>0?t:0),h+.16,fr,y-.08,.1);withM(12,()=>D(x-w/2,z-(s<0?t+.01:-.005),x+w/2,z+(s>0?t+.01:.005),h,c,y))}
    else{const s=f===2?1:-1;D(x-(s<0?t:0),z-w/2-.08,x+(s>0?t:0),z+w/2+.08,h+.16,fr,y-.08,.1);withM(12,()=>D(x-(s<0?t+.01:-.005),z-w/2,x+(s>0?t+.01:.005),z+w/2,h,c,y))}})}
function sofa(x,z,w,d,face,c="#6a1420"){withM(12,()=>{B(x-w/2,z-d/2,x+w/2,z+d/2,.45,c,Y0);const bk=.22;if(face===0)D(x-w/2,z+d/2-bk,x+w/2,z+d/2,.95,c,Y0);else if(face===1)D(x-w/2,z-d/2,x+w/2,z-d/2+bk,.95,c,Y0);else if(face===2)D(x+w/2-bk,z-d/2,x+w/2,z+d/2,.95,c,Y0);else D(x-w/2,z-d/2,x-w/2+bk,z+d/2,.95,c,Y0)})}
function chandelier(x,z,y){withM(4,()=>{D(x-.03,z-.03,x+.03,z+.03,.8,"#c8a040",y-.8);D(x-.9,z-.9,x+.9,z+.9,.06,"#c8a040",y-.85)});for(let k=0;k<8;k++){const a=k/8*TAU;GL(x+Math.cos(a)*.85,y-.7,z+Math.sin(a)*.85,.35,"#ffe0a0",1.6)}GL(x,y-1,z,1.3,"#fff0c8",.6);LT(x,y-1.2,z,12,"#ffe0b0")}
// ---------- Villa Dueck: a hall with a grand staircase, the Don's office, a dining room, a lounge and Nonna's kitchen ----------
function villaHouse(){const Rr={x0:-26,z0:-264,x1:26,z1:-240};const I=ib(Rr,{face:1,at:0,dw:3,dh:3.8,h:5.6,H:12,wall:"#f0d8b0",inner:"#f2e6cc",floor:"#e8dcc8",fm:21,k:"don",name:["Villa Dueck","Villa Dueck"],faces:[1],roof:"#a8472f",lc:"#ffd8a0",lr:11,win:true});
  for(const dx of[-6,-3,3,6])column(dx,Rr.z1+2.6,5.6,"#f4eedc",.34);withM(5,()=>{D(-7.5,Rr.z1,7.5,Rr.z1+3.8,.6,"#f0d8b0",Y0+5.6);D(-7,Rr.z1+.3,7,Rr.z1+3.8,.2,"#e0d0b0",Y0)});
  const H=5.6,hx=6.5,zm=-252;
  // inner walls with doors into the hall
  for(const s of[-1,1]){const x=s*hx;iw(x-.15,I.z0,x+.15,-259.2,H);iw(x-.15,-256.8,x+.15,-247.6,H);iw(x-.15,-245.2,x+.15,I.z1,H);withM(11,()=>{B(x-.15,-259.2,x+.15,-256.8,H-3,"#f2e6cc",Y0+3);B(x-.15,-247.6,x+.15,-245.2,H-3,"#f2e6cc",Y0+3)});
    doorFrame(x-.15,-259.2,x+.15,-256.8);doorFrame(x-.15,-247.6,x+.15,-245.2);if(s<0)iw(I.x0,zm-.15,-hx-.15,zm+.15,H);else iw(hx+.15,zm-.15,I.x1,zm+.15,H)}
  // the hall: a red carpet to a grand staircase, a landing with the family portrait, a chandelier
  withM(12,()=>D(-1.2,-255,1.2,I.z1-.02,.02,"#8a1820",Y0+.005));
  for(let k=0;k<11;k++){const z1=-255-k*.5,h=(k+1)*.25;withM(5,()=>B(-2.4,z1-.5,2.4,z1,h,"#efe8da",Y0));withM(12,()=>D(-1.2,z1-.5,1.2,z1,.02,"#8a1820",Y0+h))}
  withM(5,()=>B(-6.3,I.z0,6.3,-260.5,2.75,"#efe8da",Y0));withM(12,()=>D(-1.2,I.z0,1.2,-260.5,.02,"#8a1820",Y0+2.75));
  withM(4,()=>{for(const s of[-1,1]){for(let z=-255.2;z>-260.6;z-=.5)D(s*2.45-.03,z-.03,s*2.45+.03,z+.03,.9,"#c8a040",Y0+(-255-z)*.5+.25);D(Math.min(s*2.42,s*2.48),-260.5,Math.max(s*2.42,s*2.48),-255,.06,"#c8a040",Y0+.9+(2.75-.9)*.5);
    for(let x=2.6;x<6.3;x+=.4)D(s*x-.03,-260.53,s*x+.03,-260.47,.9,"#c8a040",Y0+2.75);D(Math.min(s*2.4,s*6.3),-260.56,Math.max(s*2.4,s*6.3),-260.44,.06,"#c8a040",Y0+3.65)}});
  painting(0,I.z0+.02,0,3.4,2,Y0+3.3,"#5a3a2a");withM(12,()=>{D(-1.2,I.z0+.07,-.4,I.z0+.08,1.3,"#2a2a32",Y0+3.5);D(.4,I.z0+.07,1.2,I.z0+.08,1.1,"#5a1420",Y0+3.5)});
  chandelier(0,-249,Y0+H);for(const s of[-1,1]){plant(s*5.4,I.z1-1.2,1.2);plant(s*5.4,-253.5,1)}
  withM(5,()=>B(-.6,-250.6,.6,-249.4,.8,"#efe8da",Y0));SH(()=>{MT=8;blob(0,Y0+1.15,-250,.5,.35,.5,[.85,.25,.35],0,3,.3,1);MT=0});
  // the office: the Don behind his desk, books, the map of the city, armchairs for guests
  withM(3,()=>{B(-19,-259.7,-13,-258.3,.85,"#4a2818",Y0);D(-19.1,-259.8,-12.9,-258.2,.05,"#2a1408",Y0+.85);D(-18.6,-259.4,-17.8,-258.9,.02,"#f4f0e8",Y0+.9);D(-14.3,-259.3,-13.8,-259,.12,"#1a1a1a",Y0+.9)});
  GL(-18.3,Y0+1.4,-259.4,.3,"#ffd890",1.4);withM(4,()=>D(-18.32,-259.42,-18.28,-259.38,.45,"#c8a040",Y0+.9));
  withM(12,()=>{D(-16.8,-262.9,-15.2,-262.3,.55,"#6a1420",Y0);D(-16.8,-263.3,-15.2,-262.9,1.9,"#6a1420",Y0)});
  shelf(-25.4,-263.6,-20.2,-263.1,3.8,"#4a2818",["#6a1420","#2a4a2a","#c8a040","#3a2418","#1a2a4a"]);shelf(-11.8,-263.6,-6.9,-263.1,3.8,"#4a2818",["#6a1420","#2a4a2a","#c8a040","#3a2418","#1a2a4a"]);
  painting(-16,I.z0+.02,0,4,2.2,Y0+2.6,"#c8b890");withM(12,()=>{for(let k=0;k<5;k++)D(-17.8+k*.8,I.z0+.07,-17.5+k*.8,I.z0+.08,.3+.3*(k%3),"#8a7a5a",Y0+2.9)});
  for(const x of[-18.6,-13.4]){sofa(x,-255.6,1.2,1.1,1,"#5a1420")}rug(-21,-261,-11,-253.5,"#6a1420","#c8a040");painting(I.x0+.02,-258,2,3,1.8,Y0+1.8,"#3a5a3a");
  withM(3,()=>B(-25.4,-255,-24.4,-253,1.1,"#3a2010",Y0));withM(7,()=>{for(let k=0;k<4;k++)D(-25.2,-254.8+k*.45,-24.95,-254.55+k*.45,.35,["#c8a040","#8a3a1a","#e8e4d8","#4a2a1a"][k],Y0+1.1,.1)});
  SH(()=>{MT=4;cyl(FR0(-9,Y0+.45,-262,ID),0,0,0,.05,.45,[.3,.2,.1],0,6);MT=17;blob(-9,Y0+1.15,-262,.32,.32,.32,[.3,.5,.75],0,4,.05,1);MT=0});
  W.don=[-16,-261];W.donSpot=[-16,-256.2];spot_("don",-16,-256.2,["Talk to Don Dueck","Parla con Don Dueck"],2);npc("don",-16,-261,Math.PI);
  // the dining room: a long table laid for the family
  withM(3,()=>B(-22,-247.4,-10.5,-245.2,.8,"#4a2818",Y0));withM(12,()=>D(-22.1,-247.5,-10.4,-245.1,.03,"#f4f0e8",Y0+.8));
  for(let k=0;k<6;k++){const x=-21+k*2;for(const s of[-1,1]){const z=s<0?-248.1:-244.5;withM(3,()=>{D(x-.25,z-.25,x+.25,z+.25,.06,"#6a1420",Y0+.45);D(x-.25,s<0?z-.28:z+.22,x+.25,s<0?z-.22:z+.28,1.05,"#4a2818",Y0);for(const a of[-1,1])D(x+a*.2-.03,z-.03,x+a*.2+.03,z+.03,.45,"#4a2818",Y0)});
    withM(11,()=>D(x-.2,(s<0?-247.1:-245.9),x+.2,(s<0?-246.7:-245.5),.02,"#f8f8f4",Y0+.84))}}
  for(const x of[-19,-13.5]){withM(4,()=>D(x-.04,-246.34,x+.04,-246.26,.45,"#c8a040",Y0+.83));GL(x,Y0+1.35,-246.3,.18,"#ffc060",2)}withM(7,()=>{D(-16.6,-246.4,-16.4,-246.2,.35,"#2a4a2a",Y0+.83);D(-15.4,-246.4,-15.2,-246.2,.35,"#6a1420",Y0+.83)});
  counter(-25.4,-250.5,-24.6,-242,"#4a2818","#c8b890");chandelier(-16,-246.3,Y0+H);painting(-16,-251.83,0,4.5,2,Y0+1.9,"#7a8a5a");painting(-16,I.z1-.02,1,3,1.6,Y0+2,"#8a5a3a");
  spot_("dinner",-16,-249.2,["Sit down to dinner with the family","Siediti a cena con la famiglia"],1.8);
  // the lounge: a fireplace, sofas, a pool table and the piano
  withM(5,()=>{B(13.2,-263.65,18.8,-262.6,1.3,"#d8ccb0",Y0);B(12.8,-263.65,13.6,-262.4,2.9,"#d8ccb0",Y0);B(18.4,-263.65,19.2,-262.4,2.9,"#d8ccb0",Y0);B(12.6,-263.65,19.4,-262.2,.25,"#e8dcc4",Y0+2.9);D(13.6,-263.6,18.4,-263.55,4,"#d8ccb0",Y0+1.3)});
  withM(5,()=>D(13.6,-262.62,18.4,-262.58,.05,"#1a1210",Y0+.1));blaze(16,-263,.7,Y0+.05);painting(16,I.z0+.02,0,3,1.6,Y0+3.6,"#2a2a32");
  sofa(16,-258.6,4.4,1.1,1,"#3a2a4a");sofa(11.7,-261,1.1,2.6,3,"#3a2a4a");rug(12,-261.5,20,-256.5,"#2a3a5a","#c8a040");
  withM(3,()=>B(9.4,-256.4,12.8,-254.6,.82,"#4a2818",Y0));withM(12,()=>D(9.5,-256.3,12.7,-254.7,.03,"#1a6a3a",Y0+.82));
  SH(()=>{MT=17;const bc=[[1,.85,.2],[.8,.1,.1],[.1,.2,.8],[.1,.1,.1],[.95,.95,.95],[.9,.4,.1]];bc.forEach((c,i)=>blob(10.4+i*.3,Y0+.9,-255.5+(i%2)*.15,.05,.05,.05,c,0,i,.01,1));MT=0});
  withM(4,()=>D(13,-256.4,13.05,-254.6,1.4,"#5a3a20",Y0+.4));
  withM(3,()=>{B(21.3,-261.6,24.8,-258.6,1,"#111114",Y0);D(21.3,-261.6,24.8,-261.5,1.2,"#111114",Y0+1);D(21.6,-258.7,24.5,-258.5,.12,"#f4f4f0",Y0+.9)});withM(12,()=>B(22.3,-257.9,23.8,-257.3,.48,"#3a2010",Y0));
  painting(I.x1-.02,-257.5,3,2.6,1.6,Y0+2,"#6a8aa8");chandelier(16,-257.5,Y0+H);
  spot_("pool",11.1,-253.6,["Play pool with Vinny","Gioca a biliardo con Vinny"],1.5);spot_("piano",23,-256.8,["Play the piano","Suona il pianoforte"],1.4);npc("vinny",8.6,-253.7,-Math.PI/2);
  // Nonna's kitchen
  counter(I.x1-.9,-251.5,I.x1-.3,-241,"#e8e0d0","#7a6a5a");counter(10,-251.6,13.9,-251,"#e8e0d0","#7a6a5a");counter(16.1,-251.6,20,-251,"#e8e0d0","#7a6a5a");withM(4,()=>{B(20.2,-251.6,22,-250.6,2.1,"#d8dce0",Y0);B(14,-251.6,16,-250.9,.95,"#3a3a3c",Y0);for(let k=0;k<4;k++)D(14.2+(k%2)*1,-251.4+(k>1?.4:0),14.6+(k%2)*1,-251+(k>1?.4:0),.02,"#1a1a1a",Y0+.95)});
  SH(()=>{MT=4;cyl(FR0(14.5,Y0+1.15,-251.2,ID),0,0,0,.25,.2,[.6,.6,.62],0,10);cyl(FR0(15.5,Y0+1.05,-250.8,ID),0,0,0,.22,.1,[.25,.25,.27],0,10);MT=0});
  for(let k=0;k<5;k++)withM(4,()=>D(10.5+k*.6,-251.98,10.8+k*.6,-251.9,.5,"#8a8a8e",Y0+1.8));
  table(15,-245.8,2.4,1.4,"#7a4a2a","#c9252b");chairs(15,-245.8,2.4,1.4);withM(8,()=>{for(let k=0;k<5;k++)D(10.3+k*.35,-251.4,10.55+k*.35,-251.15,.25,["#d8341e","#f2b632","#5aa83a","#e8e4d8","#d8341e"][k],Y0+1.05)});
  withM(12,()=>{for(let k=0;k<3;k++)D(I.x1-.33,-248+k*.7,I.x1-.3,-247.6+k*.7,.9,"#e8dcc0",Y0+1.6)});
  spot_("nonna",15,-249.6,["Nonna's cooking","La cucina della Nonna"],1.8);npc("nonna",15,-250.3,Math.PI);
  // family soldiers at the door and the gate
  npc("fam",-3.4,I.z1+1.2,Math.PI);npc("fam",3.4,I.z1+1.2,Math.PI);npc("fam",-6.5,-208,Math.PI);npc("fam",6.5,-208,Math.PI)}
// ---------- new places with insides ----------
function gym(){const I=ib({x0:-180,z0:-109.5,x1:-164,z1:-96.5},{face:0,wall:"#c9845a",inner:"#d8d4cc",floor:"#3a3a40",fm:19,sign:"#c9252b",signE:.8,awn:"#2a2a2a",k:"gym",name:["Palestra Ercole","Palestra Ercole"],faces:[0],roof:"#a8472f",H:11});
  rug(I.x0+.6,I.z0+5,I.x0+7,I.z1-.6,"#2a4a8a");withM(4,()=>{for(const z of[I.z1-2,I.z1-5]){B(I.x0+1,z-.25,I.x0+3,z+.25,.45,"#2a2a2e",Y0);D(I.x0+.7,z-.05,I.x0+3.3,z+.05,.04,"#9a9aa0",Y0+1.2);for(const s of[-1,1])D(I.x0+2+s*1.25-.06,z-.25,I.x0+2+s*1.25+.06,z+.25,.5,"#1a1a1a",Y0+.95)}});
  shelf(I.x1-.6,I.z0+1,I.x1-.2,I.z1-1,1.1,"#2a2a2e",["#1a1a1a","#3a3a3a","#c9252b"]);
  for(const x of[I.x0+9,I.x0+12]){withM(4,()=>D(x-.03,I.z1-3.03,x+.03,I.z1-2.97,1.3,"#5a5a5a",Y0+3.1));withM(12,()=>B(x-.28,I.z1-3.28,x+.28,I.z1-2.72,1.3,"#8a1818",Y0+1.8))}
  withM(4,()=>{B(I.x0+8,I.z0+.6,I.x1-.6,I.z0+.9,1,"#c8c8cc",Y0);for(let k=0;k<4;k++)D(I.x0+8.6+k*1.6,I.z0+.3,I.x0+8.8+k*1.6,I.z0+.6,1.6,"#2a2a2e",Y0+.2)});painting(I.x0+4,I.z0+.02,0,2.4,1.2,Y0+2.6,"#d8b048");
  spot_("gym",I.x0+10.5,I.z1-5,["Train with the coach","Allenati con l'istruttore"],1.8);npc("clerk",I.x0+10.5,I.z1-6.3,Math.PI,{look:"coach"})}
function barber(){const I=ib({x0:-109.5,z0:-85,x1:-96.5,z1:-71},{face:2,wall:"#efc7a8",inner:"#f4f0e8",floor:"#e8e4dc",fm:21,sign:"#2a5a8a",awn:"#c9252b",k:"barber",name:["Barbiere & Cappelli","Barbiere & Cappelli"],faces:[2],roof:"#b8553a",H:11});
  for(let k=0;k<3;k++){const z=I.z0+2.5+k*3.6;withM(12,()=>{B(I.x1-1.6,z-.4,I.x1-.8,z+.4,.5,"#8a1818",Y0);D(I.x1-.9,z-.4,I.x1-.75,z+.4,1.2,"#8a1818",Y0+.5)});withM(4,()=>D(I.x1-.95,z-.08,I.x1-.75,z+.08,.5,"#9a9aa0",Y0));withM(7,()=>D(I.x1-.04,z-.7,I.x1-.01,z+.7,1.4,"#d8eaf4",Y0+1,.25))}
  shelf(I.x0+3,I.z0+.1,I.x1-3,I.z0+.5,2.2,"#5a3a22",["#2a2a32","#5a3a2a","#c9252b","#e8e4d8","#3a5a2a"]);sofa(I.x0+3.5,I.z1-1.2,3,.9,1,"#2a3a5a");
  for(let k=0;k<5;k++)withM(12,()=>D(I.x0+3.4+k*.5,I.z0+.12,I.x0+3.75+k*.5,I.z0+.4,.14,["#2a2a32","#5a3a2a","#c9252b","#e8e4d8","#3a5a2a"][k],Y0+2.25));
  const px=Rr_(I).x0-.5,pz=(I.z0+I.z1)/2-2.4;SH(()=>{MT=7;for(let k=0;k<6;k++)cyl(FR0(px,Y0+2+k*.18,pz,ID),0,0,0,.12,.09,k%3===0?[.85,.1,.1]:k%3===1?[.95,.95,.95]:[.15,.3,.8],.4,10);MT=0});
  spot_("barber",I.x1-2.6,I.z0+6.1,["Haircut or a new hat","Taglio o un cappello nuovo"],1.8);npc("clerk",I.x1-2.4,I.z0+4.4,Math.PI/2,{look:"barber"})}
const Rr_=I=>({x0:I.x0-.35,z0:I.z0-.35,x1:I.x1+.35,z1:I.z1+.35});
// a grocery: food on shelves, a till you can buy from, or rob
function alimentari(Rr,face,i){const I=ib(Rr,{face,wall:sp(OLDC),inner:"#f4f0e4",floor:"#d8d0c0",fm:21,sign:"#2f8a4a",awn:"#2f8a4a",k:"alim",name:["Alimentari","Alimentari"],faces:[face],roof:sp(ROOFC),H:11});
  const items=["#d8341e","#f2b632","#5aa83a","#e8e4d8","#8a3fa0","#c87a2a","#2a5a9a"],ax=face<2;
  if(ax){for(let k=0;k<2;k++){const x=I.x0+3+k*4.5;shelf(x,I.z0+2,x+.5,I.z1-4,1.9,"#8a6a4a",items);shelf(x+.5,I.z0+2,x+1,I.z1-4,1.9,"#8a6a4a",items)}}
  else{for(let k=0;k<2;k++){const z=I.z0+3+k*4.5;shelf(I.x0+2,z,I.x1-4,z+.5,1.9,"#8a6a4a",items);shelf(I.x0+2,z+.5,I.x1-4,z+1,1.9,"#8a6a4a",items)}}
  // the till by the door
  const tx=face===0?I.x1-2:face===1?I.x1-2:face===2?I.x0+2:I.x1-2,tz=face===0?I.z0+2:face===1?I.z1-2:face===2?I.z1-2:I.z1-2;
  withM(3,()=>B(tx-.6,tz-.6,tx+.6,tz+.6,1,"#6a4a2a",Y0));withM(4,()=>D(tx-.2,tz-.2,tx+.2,tz+.2,.25,"#3a3a3c",Y0+1));withM(4,()=>B(I.x0+.3,I.z0+.3,I.x0+1.3,I.z0+2,1.9,"#e8ecf0",Y0));withM(7,()=>D(I.x0+1.3,I.z0+.4,I.x0+1.32,I.z0+1.9,1.4,"#a8d8f0",Y0+.3,.35));
  const off=face===0?[0,1.2]:face===1?[0,-1.2]:face===2?[1.2,0]:[-1.2,0],cyw=face===0?Math.PI:face===1?0:face===2?Math.PI/2:-Math.PI/2;
  spot_("alim",tx+off[0],tz+off[1],["The till","La cassa"],1.5,{i});npc("clerk",tx-off[0],tz-off[1],cyw,{look:"grocer",shop:i})}
function dealer(){const I=ib({x0:-14,z0:50.5,x1:14,z1:66},{face:0,h:5.5,H:9,dw:2.6,wall:"#e8e2d4",wm:5,inner:"#f4f4f0",floor:"#e8e8e4",fm:21,sign:"#c9252b",signE:1,k:"dealer",name:["Concessionaria Dueck","Concessionaria Dueck"],faces:[0],roof:"flat",win:true,shut:false,lc:"#f4f8ff",lr:12});
  [["sport",-8,58.5,.6,"#c9252b"],["limo",0,60.5,0,"#1a1a1e"],["vespa",7,57,-.8,"#7ac8d8"],["sedan",8,62,-.4,"#2a5a9a"]].forEach(([m,x,z,y,c])=>{W.park.push({x,z,yaw:y,show:m,col:c});withM(7,()=>D(x-2.4,z-2.8,x+2.4,z+2.8,.03,"#ffffff",Y0+.002,.15))});
  withM(3,()=>B(-12.8,64,-9,65.3,1,"#2a2a32",Y0));withM(4,()=>D(-12,64.2,-11.4,64.5,.35,"#1a1a1a",Y0+1));painting(4,I.z1-.02,1,6,1.2,Y0+3,"#c9252b");
  spot_("dealer",-10.9,62.9,["Buy a car","Compra un'auto"],1.6);npc("clerk",-10.9,64.6,Math.PI,{look:"suit"})}
const LOTS=[{n:["Bar Centrale","Bar Centrale"],cost:[8000,500],inc:[60,4]},{n:["Pizzeria Da Dueck","Pizzeria Da Dueck"],cost:[15000,900],inc:[110,7]},{n:["Lido Dueck","Lido Dueck"],cost:[20000,1200],inc:[150,9]},
  {n:["Carrozzeria Veloce","Carrozzeria Veloce"],cost:[30000,1800],inc:[220,13]},{n:["Club Rosso","Club Rosso"],cost:[50000,3000],inc:[380,22]},{n:["A share of the Casinò","Una quota del Casinò"],cost:[120000,7000],inc:[900,52]}];
function agency(){const I=ib({x0:-26.5,z0:-29.5,x1:-5,z1:-15},{face:0,h:4.6,H:20,wall:"#bfb8aa",wm:5,inner:"#eef0f2",floor:"#5a4a3a",fm:3,sign:"#1a3a6a",signE:.6,k:"agency",name:["Immobiliare Dueck","Immobiliare Dueck"],faces:[0,2],roof:"flat",shut:false,lc:"#f4f8ff"});
  for(let k=0;k<3;k++){const x=I.x0+4+k*6;withM(3,()=>B(x-1,I.z1-3.4,x+1,I.z1-2.4,.78,"#5a3a20",Y0));withM(4,()=>D(x-.3,I.z1-3.3,x+.3,I.z1-3,.4,"#2a2a2e",Y0+.78));withM(12,()=>B(x-.3,I.z1-1.9,x+.3,I.z1-1.3,1.1,"#2a2a32",Y0))}
  for(let k=0;k<4;k++)painting(I.x0+3+k*5,I.z1-.02,1,2.4,1.6,Y0+1.8,["#c8b890","#e8c099","#9ab0c0","#d8a070"][k]);sofa(I.x1-2,I.z0+5,1.1,3,2,"#2a3a5a");plant(I.x1-1,I.z0+1.5);plant(I.x0+1,I.z0+1.5);
  spot_("agency",I.x0+10,I.z1-4.6,["Buy businesses","Compra attività"],1.6);npc("clerk",I.x0+10,I.z1-1.9,0,{look:"suit"})}
function arcade(){const I=ib({x0:-6,z0:95.5,x1:8,z1:109.5},{face:1,h:4.6,H:9,wall:"#2a2a32",inner:"#1a1428",im:12,floor:"#2a1a3a",fm:21,sign:"#ff3a8a",signE:2,awn:"#3a8aff",k:"arcade",name:["Sala Giochi Luna","Sala Giochi Luna"],faces:[1],roof:"flat",win:false,shut:false,lc:"#c8a0ff",lr:10});
  for(let k=0;k<5;k++){const x=I.x0+1.5+k*2.6;withM(4,()=>{B(x-.6,I.z0+.3,x+.6,I.z0+1.2,1.9,sp(["#c9252b","#2a5a9a","#2f8a4a","#d8a030","#6a3a8a"]),Y0);D(x-.45,I.z0+1.2,x+.45,I.z0+1.22,.6,sp(["#4affc8","#ff4a8a","#ffd84a","#4a8aff"]),Y0+1.15,1.6);D(x-.5,I.z0+1.2,x+.5,I.z0+1.5,.06,"#1a1a1a",Y0+.95)})}
  for(let k=0;k<3;k++){const z=I.z0+4+k*2.5;withM(4,()=>{B(I.x1-1.2,z-.6,I.x1-.3,z+.6,1.9,"#3a2a5a",Y0);D(I.x1-1.22,z-.45,I.x1-1.2,z+.45,.6,"#4affc8",Y0+1.15,1.6)})}
  withM(7,()=>{for(let k=0;k<8;k++)D(I.x0+1+k*1.5,I.z1-.3,I.x0+1.6+k*1.5,I.z1-.25,.08,k%2?"#ff3a8a":"#3a8aff",Y0+4,2)});LT(I.x0+5,Y0+3,I.z0+5,9,"#ff4aa0");
  spot_("arcade",I.x0+4,I.z0+2,["Play Colpo Grosso","Gioca a Colpo Grosso"],1.6);spot_("arcade",I.x0+9.2,I.z0+2,["Play Colpo Grosso","Gioca a Colpo Grosso"],1.6);npc("clerk",I.x1-3,I.z1-2,Math.PI/2,{look:"barber"})}
// shopkeepers in the old shops too
function shopkeepers(){spot_("garage",-128.8,-76.4,["Your cars","Le tue auto"],1.4);for(const I of W.ints){const k=I.k;if(k==="guns")npc("clerk",I.x1-5.8,0,Math.PI/2,{look:"grocer"});else if(k==="pizza")npc("clerk",I.x0+4,I.z0+2.6,Math.PI,{look:"chef"});else if(k==="cafe")npc("clerk",(I.x0+I.x1)/2+1,I.z0+.8,Math.PI,{look:"barber"});
  else if(k==="tailor")npc("clerk",I.x1-2.3,I.z1-1.4,0,{look:"suit"});else if(k==="lido")npc("clerk",I.x0+.6,-5,Math.PI/2,{look:"grocer"});else if(k==="police")npc("clerk",I.x0+22,I.z1-8,Math.PI,{look:"cop"});
  else if(k==="bank")for(const z of[-8,0,8])npc("clerk",I.x0+14,z,-Math.PI/2,{look:"suit"});else if(k==="casino")npc("clerk",I.x1-3,I.z1-4.75,0,{look:"suit"})}}
// ---------- things to do in them ----------
const HATS=[["Your outfit's own","Quello dell'abito",null,[0,0]],["Short back and sides","Corto ai lati","none",[60,4]],["Long hair","Capelli lunghi","hair",[80,5]],["Top knot","Chignon","bun",[80,5]],
  ["Fedora","Fedora","fedora",[400,30]],["Flat cap","Coppola","flat",[250,18]],["Baseball cap","Cappellino","cap",[200,15]],["Chef's hat","Cappello da chef","toque",[300,22]]];
function myLook(){const z=famS(),c=FITS[z.fit].c.slice();if(z.hat)c[4]=z.hat;return c.map(hx)}
const CARSALE=[["vespa",[2000,150]],["small",[3000,200]],["sedan",[6000,400]],["van",[7000,500]],["sport",[18000,1200]],["limo",[25000,1800]],["tempesta",[45000,3800]],["fulmine",[60000,5000]],["diavolo",[90000,8000]]];
function spawnMine(m,x,z,yaw){for(let i=CARS.length-1;i>=0;i--){const c=CARS[i];if(c!==P.veh&&hyp(c.p[0]-x,c.p[2]-z)<5){if(c.driver&&c.driver!==P)c.driver.gone=1;CARS.splice(i,1)}}const c=newCar(m,x,z,yaw,{mine:1,keep:1});R.marker=[x,z];R.markC=[.4,1,.5];R.timers=R.timers||[];R.timers.push({t:12,fn:()=>{if(R.markC&&R.markC[1]===1){R.marker=null;R.markC=null}c.keep=0}});return c}
// a timing game: stop the needle in the middle
function mgStart(k,bet,spd){R.mg={k,bet,spd,t0:performance.now(),done:0};const loop=()=>{const el=document.getElementById("fmNeedle");if(!el||!R||!R.mg||R.mg.done)return;el.style.left=(mgPos()*100)+"%";requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function mgPos(){const g=R.mg,u=((performance.now()-g.t0)/1000*g.spd)%2;return u<1?u:2-u}
function mgHTML(msg){const g=R.mg;return`<div style="position:relative;height:34px;margin:14px 4px;border-radius:17px;background:linear-gradient(90deg,#5a1a2a,#8a6a1a 38%,#2f8a4a 46%,#9ff0a0 50%,#2f8a4a 54%,#8a6a1a 62%,#5a1a2a);box-shadow:inset 0 0 0 2px rgba(255,255,255,.15)">
  <div id="fmNeedle" style="position:absolute;top:-5px;bottom:-5px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 8px #fff;left:${g&&g.done?g.at*100:50}%"></div></div><p class="fmres">${msg||""}</p>`}
function mgStop(){const g=R.mg;if(!g||g.done)return null;g.done=1;g.at=mgPos();const d=Math.abs(g.at-.5);return d<.025?3:d<.06?2:d<.12?1:0}
// a little tune on the villa's piano
function playPiano(){const n=[67,72,76,79,77,76,74,72,71,72,74,67,72];n.forEach((m,i)=>tone(440*Math.pow(2,(m-69)/12),.5,"triangle",.12,i*.28))}
function incomeTick(dt){const z=famS();if(!z.lots.length)return;R.incT=(R.incT||0)+dt;if(R.incT<60)return;R.incT=0;let v=0;for(const i of z.lots)v+=payOf(LOTS[i].inc[0],LOTS[i].inc[1]);v=payOut(v);if(v){feed("💼 "+L(`+${fmt(v)} from your businesses`,`+${fmt(v)} dalle tue attività`));SND.coin()}}
function robStore(i){const z=famS();R.rob=R.rob||{};if(R.rob[i]>R.T){R.toast={text:L("The till is empty. Come back later.","La cassa è vuota. Torna più tardi."),t:2};return}
  R.rob[i]=R.T+300;const v=payOut(payOf(800,35));R.want=Math.max(R.want,2);R.lost=0;R.lastSeen=[posOf(P)[0],posOf(P)[2]];SND.alarm();R.starFlash=1.5;z.robs=(z.robs||0)+1;
  for(const e of ENTS)if(e.k==="clerk"&&hyp(e.p[0]-posOf(P)[0],e.p[2]-posOf(P)[2])<6)e.handsUntil=R.T+12;
  R.big={t:3,a:L("Hands up!","Mani in alto!"),b:"+"+fmt(v)+" Duecks · "+L("the alarm is ringing","l'allarme suona")}}
// ---------- Spiaggia d'Oro: a beach that runs down into the sea ----------
function beachLife(){
  // the sand slopes from the promenade into the water, wet and dark at the edge
  SH(()=>{MT=13;const dry=hexc("#e2cfa0"),wet=hexc("#b8a070"),uw=hexc("#8a7a58");for(let z=-207;z<200;z+=6.5){const z1=Math.min(200,z+6.5),n1=norm3([.06,1,0]),n2=norm3([.25,1,0]);
    quad([-238,Y0,z1],[-238,Y0,z],[-241.3,-.05,z],[-241.3,-.05,z1],n1,dry);quad([-241.3,-.05,z1],[-241.3,-.05,z],[-247,-1.4,z],[-247,-1.4,z1],n2,wet);quad([-247,-1.4,z1],[-247,-1.4,z],[-262,-3,z],[-262,-3,z1],[0,1,0],uw)}MT=0});
  // a wooden boardwalk along the top of the beach
  withM(3,()=>{D(-210.6,-200,-207,196,.06,"#a8805a",Y0);for(let z=-200;z<196;z+=8)D(-210.6,z,-207,z+.08,.07,"#7a5a3a",Y0)});
  // striped beach huts
  const hutC=["#2a7ac8","#c9252b","#2f8a4a","#e8a020","#7a3aa8"];for(const z0 of[-170,-140,62,92])for(let k=0;k<6;k++){const z=z0+k*2.6,c=hutC[(k+Math.abs(z0))%hutC.length],R_r={x0:-214.2,z0:z,x1:-212,z1:z+2.2};if(!vacant(R_r.x0-.2,R_r.z0,R_r.x1+.2,R_r.z1))continue;
    withM(3,()=>{B(R_r.x0,R_r.z0,R_r.x1,R_r.z1,2.3,"#f4f0e8",Y0);for(let s=0;s<5;s++)D(R_r.x1,R_r.z0+.1+s*.44,R_r.x1+.03,R_r.z0+.32+s*.44,2.2,c,Y0+.05);D(R_r.x1,R_r.z0+.6,R_r.x1+.05,R_r.z1-.6,1.9,"#3a2a1a",Y0)});gable(R_r,Y0+2.3,"#f4f0e8",c,.7)}
  // rows of sunbeds and umbrellas in front of the Lido
  const umb=[[.15,.45,.85],[.95,.95,.95]];for(const[z0,z1]of[[8,34],[-96,-78],[118,140]])for(let z=z0;z<z1;z+=4)for(let x=-233;x<-219;x+=4.2){if(!vacant(x-1.6,z-1.6,x+1.6,z+1.6))continue;W.occ.push([x,z,1.5]);const c=umb[(Math.round(x+z))%2&1];
    B(x-.08,z-.08,x+.08,z+.08,2.4,"#eee",Y0,0,{hid:1});withM(12,()=>{D(x+.6,z-.35,x+2.3,z+.35,.32,"#f4f4f0",Y0);D(x+.6,z-.35,x+1.1,z+.35,.65,"#f4f4f0",Y0+.15)});
    SH(()=>{MT=4;cyl(FR0(x,Y0+1.2,z,ID),0,0,0,.05,1.2,[.9,.9,.9],0,6);MT=12;cyl(FR0(x,Y0+2.4,z,ID),0,0,0,1.6,.3,c,0,12,.08);cyl(FR0(x,Y0+2.42,z,ID),0,0,0,1.62,.05,c===umb[0]?umb[1]:umb[0],0,12);MT=0})}
  // a lifeguard tower with a red flag
  {const x=-232,z=-118;withM(3,()=>{for(const a of[-1,1])for(const b of[-1,1])B(x+a*.8-.08,z+b*.8-.08,x+a*.8+.08,z+b*.8+.08,2.6,"#f4f0e8",Y0,0,{hid:1});D(x-1.1,z-1.1,x+1.1,z+1.1,.12,"#c9252b",Y0+2.6);D(x-.5,z-.4,x+.5,z+.4,.5,"#f4f0e8",Y0+2.72);D(x-.5,z+.3,x+.5,z+.4,1,"#c9252b",Y0+2.72)});
    withM(4,()=>D(x+1,z-1,x+1.05,z-.95,4.6,"#8a8a8a",Y0));withM(12,()=>D(x+1.05,z-1,x+1.06,z-.2,.5,"#e81a1a",Y0+4));SH(()=>{MT=12;cyl(FR0(x,Y0+4.3,z,ID),0,0,0,1.3,.2,[.9,.2,.15],0,10,.06);MT=0});npc("clerk",x,z,-Math.PI/2,{look:"guard",py:Y0+2.9})}
  // a volleyball court
  {const x=-224,z=48;for(const s of[-1,1])withM(4,()=>B(x-.06,z+s*4.6-.06,x+.06,z+s*4.6+.06,2.5,"#e8e8e8",Y0,0,{hid:1}));withM(12,()=>{D(x-.02,z-4.6,x+.02,z+4.6,.8,"#2a2a2e",Y0+1.6);D(x-.03,z-4.6,x+.03,z+4.6,.06,"#f4f4f0",Y0+2.4)});
    for(const[a,b,c,d]of[[x-8,z-4.5,x+8,z-4.4],[x-8,z+4.4,x+8,z+4.5],[x-8,z-4.5,x-7.9,z+4.5],[x+7.9,z-4.5,x+8,z+4.5]])FL(a,b,c,d,Y0+.004,"#2a5ab8")}
  // sunbathers on towels
  const tw=["#c9252b","#2a7ac8","#e8a020","#2f8a4a","#f4f4f0","#e85a9a"];for(let k=0;k<14;k++){const x=lerp(-236,-226,sr.r()),z=lerp(-190,190,sr.r());if(!vacant(x-1.2,z-1.2,x+1.2,z+1.2))continue;W.occ.push([x,z,1.1]);
    withM(12,()=>D(x-.45,z-1,x+.45,z+1,.02,sp(tw),Y0+.003));const su=sr.r()<.6;npc("sun",x,z+(su?.85:-.85),Math.PI,{down:1,supine:su})}
  // a sand castle and a beach ball
  SH(()=>{MT=13;const c=hexc("#d8c08a"),x=-235,z=-22;blob(x,Y0+.2,z,.9,.35,.9,c,0,1,.2,1);for(const[a,b]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])cyl(FR0(x+a,Y0+.6,z+b,ID),0,0,0,.18,.25,c,0,8);cyl(FR0(x,Y0+.8,z,ID),0,0,0,.3,.45,c,0,8,.05);MT=12;blob(x+2,Y0+.45,z+1,.3,.3,.3,[.95,.85,.2],0,3,0,1);MT=0});
  // rocks at both ends of the beach, out in the shallows
  SH(()=>{MT=5;const rc=hexc("#8a8478");for(const[x,z,s]of[[-243,-203,2.2],[-246,-199,1.6],[-249,-204,2.6],[-242,195,1.8],[-246,192,2.4],[-251,196,2]])blob(x,-.2,z,s,s*.55,s*.8,rc,0,x+z,.35,1);MT=0});
  // things out on the water: boats, buoys, gulls
  W.boats=[];for(let k=0;k<6;k++)W.boats.push({k:k%3===0?"yacht":"sail",cx:k<4?lerp(-420,-300,sr.r()):lerp(-200,200,sr.r()),cz:k<4?lerp(-180,180,sr.r()):lerp(300,420,sr.r()),r:lerp(25,60,sr.r()),a:sr.r()*TAU,sp:lerp(.015,.04,sr.r())*(sr.r()<.5?1:-1),c:sp([[.95,.95,.92],[.85,.2,.15],[.2,.4,.75]])});
  W.buoys=[];for(let z=-180;z<190;z+=22)W.buoys.push([-262,z]);W.gulls=[];for(let k=0;k<9;k++)W.gulls.push({cx:k<5?-235:lerp(-150,150,sr.r()),cz:k<5?lerp(-150,150,sr.r()):185,r:lerp(8,22,sr.r()),h:lerp(9,18,sr.r()),a:sr.r()*TAU,sp:lerp(.3,.6,sr.r())*(sr.r()<.5?1:-1)})}
function drawSea(){const ex=camP[0],ez=camP[2],t=T;
  for(const b of W.boats||[]){const a=b.a+t*b.sp,x=b.cx+Math.cos(a)*b.r,z=b.cz+Math.sin(a)*b.r;if(Math.abs(x-ex)>500||Math.abs(z-ez)>500)continue;const yaw=Math.atan2(-Math.sin(a)*Math.sign(b.sp),-Math.cos(a)*Math.sign(b.sp))+Math.PI/2*0,
    F=FR0(x,-.05+Math.sin(t*1.3+b.r)*.12,z,rot(Math.atan2(-Math.sin(a),Math.cos(a))*0+a+(b.sp>0?Math.PI:0),Math.sin(t*1.1+b.r)*.04,Math.sin(t*.9+b.cx)*.06));
    if(b.k==="yacht"){MT=17;bx(F,0,.4,0,1.6,.6,5.5,[.95,.95,.95]);bx(F,0,1.2,.8,1.3,.4,3,[.95,.95,.95]);MT=7;bx(F,0,1.25,-.6,1.32,.25,1.4,[.15,.2,.28]);MT=17;bx(F,0,1.8,1.2,1,.25,1.8,[.95,.95,.95]);MT=4;bx(F,0,.05,0,1.62,.08,5.52,b.c)}
    else{MT=17;bx(F,0,.3,0,1,.45,3.2,b.c);MT=3;bx(F,0,.78,0,.9,.04,3,[.6,.45,.3]);MT=4;bx(F,0,4.5,-.3,.05,4,.05,[.8,.8,.8]);MT=12;const S=sub(F,0,4.2,.4,rot(0,0,0));bx(S,0,0,0,.02,3.4,1.3,[.97,.96,.92]);bx(sub(F,0,3,-1.5),0,0,0,.02,2.2,.9,[.97,.96,.92])}MT=0;
    if(hyp(x-ex,z-ez)<160)for(let i=0;i<2;i++)part([x+rr(-1,1),0,z+rr(-1,1)],[rr(-.4,.4),.2,rr(-.4,.4)],1.2,[.9,.95,.95],.35,0,0,"water")}
  for(const[x,z]of W.buoys||[]){if(Math.abs(x-ex)>140||Math.abs(z-ez)>140)continue;const y=-.05+Math.sin(t*1.7+z)*.1;MT=17;cyl(FR0(x,y+.25,z,rot(0,Math.sin(t+z)*.12)),0,0,0,.35,.3,(z/22|0)%2?[.9,.2,.1]:[.95,.8,.15],0,10,.2);MT=0}
  for(const g of W.gulls||[]){const a=g.a+t*g.sp,x=g.cx+Math.cos(a)*g.r,z=g.cz+Math.sin(a)*g.r;if(Math.abs(x-ex)>150||Math.abs(z-ez)>150)continue;const y=g.h+Math.sin(t*.7+g.r)*1.5,fl=Math.sin(t*9+g.r)*.5,F=FR0(x,y,z,rot(a+(g.sp>0?0:Math.PI)));
    MT=12;bx(F,0,0,0,.08,.07,.25,[.95,.95,.95]);for(const s of[-1,1])bx(sub(F,s*.08,0,0,rot(0,0,s*fl)),s*.32,0,0,.32,.015,.12,[.9,.9,.92]);bx(F,0,0,-.27,.03,.03,.05,[1,.7,.1]);MT=0}}
// ---------- drifting: arcade style ----------
const SKID=[];
function skidMark(c){const M=CM[c.m],f=fwdC(c),r=rgtC(c);for(const s of[-1,1]){const x=c.p[0]-f[0]*M.L*.32+r[0]*s*(M.Wd/2-.25),z=c.p[2]-f[1]*M.L*.32+r[1]*s*(M.Wd/2-.25),k=c.id*2+(s>0);
  const last=c["sk"+s];if(last&&hyp(x-last[0],z-last[1])<4){if(hyp(x-last[0],z-last[1])>.35){SKID.push([last[0],last[1],x,z,c.p[1]+.012,.2]);if(SKID.length>700)SKID.shift();c["sk"+s]=[x,z]}}else c["sk"+s]=[x,z];
  if(Math.random()<.7)part([x,c.p[1]+.2,z],[rr(-.6,.6)-c.v[0]*.05,rr(.4,1.2),rr(-.6,.6)-c.v[1]*.05],rr(.8,1.6),[.82,.81,.8],rr(.4,.8),-.5,0,"smoke")}}
function drawSkids(){const ex=camP[0],ez=camP[2];MT=19;for(const[x0,z0,x1,z1,y,w]of SKID){if(Math.abs(x0-ex)>90||Math.abs(z0-ez)>90)continue;const dx=x1-x0,dz=z1-z0,l=hyp(dx,dz)||1,nx=-dz/l*w,nz=dx/l*w;
  quad([x0-nx,y,z0-nz],[x0+nx,y,z0+nz],[x1+nx,y,z1+nz],[x1-nx,y,z1-nz],[0,1,0],[.06,.06,.065])}MT=0}
// your own car: handbrake into a turn (or a hard turn at speed) and the back steps out.
// While drifting the car follows a curving path and the steering sets how far it's turned across it.
function driftCheck(c,thr,steer,hb,fv,lv,top){if(c.drift)return true;const sp=Math.abs(fv);
  if(fv>9&&Math.abs(steer)>.2&&(hb||(thr>0&&Math.abs(steer)>.9&&sp>top*.6))){c.drift=1;c.dScore=0;c.dT=0;const vy=Math.atan2(c.v[0],-c.v[1]);c.slipA=angD(vy,c.yaw)+steer*.18;SND.skid();return true}return false}
function driftStep(c,thr,steer,hb,dt,top){const M=CM[c.m];let spd=hyp(c.v[0],c.v[1]),vy=Math.atan2(c.v[0],-c.v[1]);c.dT+=dt;
  c.steer=lerp(c.steer,steer,Math.min(1,dt*6));const turn=c.steer*1.2*cl(spd/10,0,1);vy+=turn*dt;
  const tg=c.steer*.7;c.slipA+=(tg-c.slipA)*Math.min(1,dt*(Math.abs(tg)>Math.abs(c.slipA)?3.2:4.5));c.yaw=vy+c.slipA;
  if(thr>0)spd+=M.acc*.55*thr*Math.max(0,1-spd/top)*dt;else if(thr<0)spd-=14*-thr*dt;spd-=(1+Math.abs(c.slipA)*2)*dt;if(hb)spd-=2.5*dt;spd=Math.max(0,spd);
  c.v=[Math.sin(vy)*spd,-Math.cos(vy)*spd];const f=fwdC(c),r=rgtC(c),fv=c.v[0]*f[0]+c.v[1]*f[1];c.spd=fv;c.slip=c.v[0]*r[0]+c.v[1]*r[1];c.brake=hb||thr<0?1:0;
  const ang=Math.abs(c.slipA);if(ang>.2&&spd>8){c.dScore+=spd*ang*dt*5;R.drift={s:c.dScore,m:1+Math.min(4,Math.floor(c.dT/2.5)),t:1}}
  skidMark(c);if(Math.random()<.25)SND.skid();
  if(spd<6||(!hb&&Math.abs(steer)<.15&&ang<.12&&c.dT>.3))driftEnd(c,true);return[fv,turn]}
function driftEnd(c,ok){c.drift=0;c.slipA=null;if(c!==P.veh)return;const s=c.dScore||0,d=R.drift;c.dScore=0;if(!d)return;
  if(ok&&s>40){const m=d.m,v=payOut(payOf(Math.round(s*m*.35),s*m*.003));R.drift={s,m,t:2,done:"+"+fmt(v)+" Duecks"};const z=famS();z.drift=Math.max(z.drift||0,Math.round(s*m));SND.coin()}
  else if(!ok&&s>40){R.drift={s,m:d.m,t:1.6,fail:1}}else R.drift=null}
function driftHud(g,w,h,dt,font,txt){const d=R.drift;if(!d)return;if(!P.veh||!P.veh.drift)d.t-=dt;if(d.t<=0){R.drift=null;return}const a=Math.min(1,d.t*2);g.globalAlpha=a;
  g.font="400 38px 'Abril Fatface',serif";txt(d.fail?L("CRASHED!","SCHIANTO!"):`DRIFT ×${d.m}`,w/2,h*.2,d.fail?"#ff5a4a":"#ffcf3a");font(26,800);txt(fmt(Math.round(d.s*d.m)),w/2,h*.2+32,d.fail?"#ff9a8a":"#fff");
  if(d.done){font(16,700);txt(d.done,w/2,h*.2+56,"#9ff0a0")}g.globalAlpha=1}
// ---------- guns you can tell apart, held properly in both hands ----------
// a box stretched from a to b (world points), t = half thickness
const W0={o:[0,0,0],R:[1,0,0,0,1,0,0,0,1]};
function segB(a,b,t,c,tz){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.max(1e-4,hyp(d[0],d[1],d[2])),pi=Math.acos(cl(-d[1]/l,-1,1)),ya=Math.atan2(d[0],-d[2]);
  bx(sub(W0,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,rot(ya,pi)),0,0,0,t,l/2,tz||t,c)}
// shoulder S to hand H (world), two bones of length u, the elbow bends toward the hint direction
function armIK(S,H,u,hint){const d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],l=hyp(d[0],d[1],d[2])||1e-4,n=[d[0]/l,d[1]/l,d[2]/l],m=[(S[0]+H[0])/2,(S[1]+H[1])/2,(S[2]+H[2])/2];
  if(l>=2*u)return m;const k=hint[0]*n[0]+hint[1]*n[1]+hint[2]*n[2];let p=[hint[0]-n[0]*k,hint[1]-n[1]*k,hint[2]-n[2]*k];const pl=hyp(p[0],p[1],p[2])||1;p=p.map(v=>v/pl);
  const h=Math.sqrt(Math.max(0,u*u-l*l/4));return[m[0]+p[0]*h,m[1]+p[1]*h,m[2]+p[2]*h]}
const MET=[.16,.16,.18],DKG=[.08,.08,.09],WOOD=[.42,.26,.13],CHR=[.62,.62,.66];
// draws gun w in frame G (barrel along -z, origin at the trigger) and says where the hands go
function gunMesh(G,w,o={}){const d=WP[w]||WP.bp,a=d.col,mag=o.mag||((x,y,z,hx,hy,hz,c)=>bx(G,x,y,z,hx,hy,hz,c)),C=(x,y,z,r,h,c,s=8,r2)=>cyl(sub(G,x,y,z,rot(0,Math.PI/2)),0,0,0,r,h,c,0,s,r2);
  let grip=[0,-.07,.02],fore=[0,-.05,-.3],muz=[0,.01,-.6];MT=4;
  switch(w){
   case"bp":bx(G,0,.03,-.09,.026,.032,.15,[.85,.68,.38]);MT=12;for(let i=0;i<5;i++)bx(G,0,.064,-.0-i*.055,.027,.004,.01,[.95,.85,.6]);MT=4;bx(sub(G,0,-.05,.03,rot(0,-.25)),0,0,0,.022,.06,.028,DKG);bx(G,0,-.025,-.04,.012,.018,.03,DKG);mag(0,-.12,.05,.018,.012,.022,DKG);
     grip=[0,-.06,.035];fore=[0,-.1,.0];muz=[0,.03,-.25];break;
   case"rv":C(0,.035,-.13,.016,.1,CHR,8);bx(G,0,.058,-.13,.006,.012,.09,CHR);MT=17;bx(G,0,.03,-.01,.042,.042,.045,[.95,.85,.55]);for(const s of[-1,1])bx(G,0,.03+s*.046,-.01,.044,.006,.048,[.85,.72,.42]);MT=4;
     bx(G,0,.065,.04,.01,.015,.02,MET);MT=3;bx(sub(G,0,-.055,.06,rot(0,-.35)),0,0,0,.024,.065,.03,WOOD);MT=4;bx(G,0,-.02,0,.01,.02,.03,MET);
     grip=[0,-.06,.07];fore=[0,-.1,.03];muz=[0,.035,-.24];break;
   case"mp":bx(G,0,.02,-.06,.03,.045,.12,a);bx(G,0,.075,-.06,.022,.01,.1,MET);C(0,.025,-.21,.012,.04,DKG);mag(0,-.11,-.02,.02,.1,.024,DKG);bx(G,0,-.02,-.12,.024,.03,.03,MET);
     for(const s of[-1,1])bx(G,s*.028,.02,.1,.004,.004,.08,MET);bx(G,0,.02,.18,.03,.03,.006,MET);
     grip=[0,-.06,-.01];fore=[0,-.04,-.13];muz=[0,.025,-.26];break;
   case"sm":bx(G,0,0,-.15,.032,.048,.15,MET);C(0,.005,-.38,.022,.09,DKG);mag(0,-.14,-.19,.022,.1,.03,a);
     MT=17;for(let i=0;i<4;i++)C(0,-.05,-.06-i*.075,.04,.028,[.72,.3,.26],10);MT=4;bx(G,0,.06,-.16,.008,.016,.008,DKG);bx(G,0,-.075,-.01,.022,.06,.03,DKG);
     grip=[0,-.08,-.01];fore=[0,-.06,-.27];muz=[0,.005,-.47];break;
   case"ps":bx(G,0,0,-.15,.036,.05,.15,MET);C(0,.012,-.39,.024,.18,[.22,.22,.24],10);C(0,-.04,-.36,.032,.12,[.55,.55,.58],10);
     bx(G,0,-.04,-.37+Math.min(o.pump||0,1)*.08,.04,.035,.055,[.3,.24,.18]);MT=3;bx(G,0,-.03,.07,.032,.055,.11,[.3,.2,.12]);MT=4;C(0,.065,-.53,.025,.018,[.85,.85,.85]);
     grip=[0,-.07,.03];fore=[0,-.05,-.37+Math.min(o.pump||0,1)*.08];muz=[0,.012,-.58];break;
   case"db":for(const s of[-1,1])C(s*.023,.02,-.26,.022,.22,[.3,.3,.32],8);bx(G,0,.02,-.03,.045,.04,.06,CHR);MT=3;bx(G,0,-.015,-.2,.04,.03,.11,WOOD);bx(sub(G,0,-.04,.12,rot(0,.18)),0,0,0,.035,.06,.13,WOOD);
     MT=4;bx(G,0,-.035,.02,.012,.02,.02,DKG);grip=[0,-.06,.05];fore=[0,-.04,-.2];muz=[0,.02,-.48];break;
   case"tb":bx(G,0,0,-.2,.034,.05,.19,MET);bx(G,0,.005,-.42,.03,.035,.05,a);C(0,.01,-.56,.014,.09,DKG);bx(G,0,.065,-.19,.012,.018,.11,DKG);
     bx(G,0,.072,-.38,.006,.02,.006,DKG);mag(0,-.1,-.25,.024,.07,.035,a);bx(G,0,-.08,-.05,.026,.06,.03,DKG);MT=3;bx(G,0,-.025,.04,.028,.045,.06,[.32,.2,.1]);MT=4;
     C(0,.02,-.48,.035,.03,a,10);grip=[0,-.07,-.04];fore=[0,-.04,-.4];muz=[0,.01,-.66];break;
   case"ak":bx(G,0,.005,-.14,.03,.045,.16,[.12,.12,.13]);MT=3;bx(G,0,0,-.38,.034,.04,.1,WOOD);bx(sub(G,0,-.04,.15,rot(0,.12)),0,0,0,.03,.055,.13,WOOD);bx(sub(G,0,-.06,.0,rot(0,-.3)),0,0,0,.022,.06,.026,WOOD);
     MT=4;C(0,.015,-.6,.013,.14,DKG);C(0,.055,-.4,.012,.12,MET);bx(G,0,.065,-.5,.005,.022,.005,DKG);
     MT=17;for(let i=0;i<3;i++)bx(sub(G,0,-.08-i*.055,-.17+i*.025,rot(0,.35+i*.12)),0,0,0,.022,.03,.035,[.95,.55,.15]);MT=4;
     MT=17;blob(...mv3(G,0,.015,-.75),.03,.03,.03,[.9,.5,.12],0,2,.3);MT=4;
     grip=[0,-.07,.0];fore=[0,-.035,-.38];muz=[0,.015,-.78];break;
   case"os":bx(G,0,0,-.28,.03,.045,.28,a);C(0,.005,-.75,.016,.2,DKG);C(0,.085,-.31,.032,.19,DKG,12);
     MT=7;bx(G,0,.085,-.52,.026,.026,.004,[.2,.5,.3],.4);MT=4;C(0,.085,-.1,.036,.02,DKG,12);mag(0,-.085,-.3,.02,.045,.04,DKG);MT=3;bx(G,0,-.03,.1,.03,.06,.14,[.28,.35,.12]);
     MT=4;for(const s of[-1,1])bx(sub(G,s*.03,-.07,-.62,rot(0,0,s*.3)),0,0,0,.005,.07,.005,DKG);grip=[0,-.07,0];fore=[0,-.04,-.42];muz=[0,.005,-.96];break;
   case"lm":bx(G,0,0,-.24,.045,.055,.24,MET);C(0,.005,-.63,.024,.15,DKG);mag(.06,-.08,-.24,.055,.065,.085,[.85,.6,.25]);
     MT=12;bx(G,.055,-.02,-.24,.012,.03,.085,[.9,.8,.5]);MT=4;bx(G,0,.07,-.22,.05,.018,.18,[.75,.3,.12]);for(const s of[-1,1])bx(G,.03*s,-.07,-.64,.006,.06,.006,DKG);
     MT=3;bx(G,0,-.02,.08,.035,.05,.1,[.3,.2,.12]);MT=4;grip=[0,-.08,-.02];fore=[0,-.05,-.45];muz=[0,.005,-.79];break;
   case"mg":{const sp=o.spin||0;bx(G,0,.02,-.02,.07,.075,.12,[.25,.25,.27]);MT=17;bx(G,.09,-.02,.0,.04,.07,.09,[.75,.3,.15]);MT=4;
     for(let i=0;i<6;i++){const an=i/6*TAU+sp;C(Math.cos(an)*.04,.02+Math.sin(an)*.04,-.4,.011,.27,[.2,.2,.22],6)}C(0,.02,-.35,.06,.012,MET,10);C(0,.02,-.62,.06,.012,MET,10);
     bx(G,0,.13,-.1,.012,.03,.012,MET);bx(G,0,.16,-.15,.012,.012,.06,MET);bx(G,0,-.04,.14,.018,.05,.02,DKG);
     grip=[0,-.05,.14];fore=[0,.16,-.17];muz=[0,.02,-.69];break}
   case"fl":C(0,-.05,-.05,.055,.16,[.85,.65,.2],10);C(0,-.05,-.05,.057,.01,DKG,10);C(0,.04,-.25,.02,.25,MET);C(0,.04,-.52,.03,.03,DKG);
     MT=17;for(let i=0;i<3;i++)bx(sub(G,.03,-.0,-.1-i*.1,rot(0,0,.6)),0,0,0,.006,.05,.03,[.95,.85,.45]);MT=4;bx(G,0,-.07,.14,.02,.06,.025,DKG);bx(G,0,-.02,-.3,.02,.05,.025,DKG);
     glow(...mv3(G,0,.04,-.57),.04,[.4,.6,1],2.5);grip=[0,-.07,.14];fore=[0,-.04,-.3];muz=[0,.04,-.58];break;
   case"gl":C(0,0,-.05,.075,.07,[.3,.3,.32],12);MT=17;for(let i=0;i<6;i++){const an=i/6*TAU;C(Math.cos(an)*.05,Math.sin(an)*.05,-.12,.016,.005,[.95,.9,.7],6)}MT=4;
     C(0,.01,-.3,.045,.12,[.22,.22,.24],12);bx(G,0,-.08,.02,.022,.06,.03,DKG);bx(G,0,-.07,-.28,.02,.055,.025,DKG);MT=3;bx(G,0,-.01,.17,.03,.05,.1,a);MT=4;
     bx(G,0,.085,-.2,.008,.03,.008,DKG);grip=[0,-.07,.02];fore=[0,-.08,-.28];muz=[0,.01,-.43];break;
   case"mc":C(0,.02,-.36,.075,.34,[.38,.32,.28],12);C(0,.02,-.71,.09,.04,[.45,.28,.18],12);
     MT=17;if(!o.empty)blob(...mv3(G,0,.02,-.7),.06,.06,.06,[.45,.25,.15],0,3);MT=4;bx(G,0,-.1,-.05,.03,.07,.035,DKG);bx(G,0,-.1,-.4,.025,.06,.03,DKG);bx(G,0,.11,-.3,.015,.03,.05,DKG);
     grip=[0,-.08,-.04];fore=[0,-.08,-.4];muz=[0,.02,-.76];break;
   case"rk":C(0,.03,-.02,.034,.48,[.28,.32,.22],10);C(0,.03,.56,.034,.1,[.22,.25,.18],10,.078);MT=3;C(0,.03,-.08,.052,.13,WOOD,10);MT=4;
     bx(G,-.055,.09,-.04,.014,.03,.05,DKG);C(-.055,.09,.03,.012,.03,[.15,.3,.45],6);bx(sub(G,0,-.075,.03,rot(0,-.2)),0,0,0,.022,.06,.03,DKG);bx(G,0,-.035,-.03,.01,.02,.035,MET);MT=3;bx(sub(G,0,-.075,-.2,rot(0,-.1)),0,0,0,.02,.055,.028,WOOD);MT=4;
     if(!o.empty){MT=17;C(0,.03,-.56,.028,.07,[.3,.34,.24],8);C(0,.03,-.72,.085,.09,[.34,.38,.27],12);C(0,.03,-.92,.012,.11,[.34,.38,.27],12,.085);for(const r of[0,1,2,3])bx(sub(G,0,.03,-.52,rot(0,0,r*Math.PI/2)),0,.05,0,.004,.03,.03,[.25,.28,.2]);MT=4}
     grip=[0,-.1,.03];fore=[0,-.1,-.2];muz=[0,.03,-1.02];break}
  MT=0;return{grip,fore,muz}}
// the gun each kind of enemy carries
const EGUN={rossiS:"ak",capo:"db",swat:"tb",rossi:"sm",army:"ak",cop:"rv",guard:"mp",thug:"bp",sold:"ak"};
// a person holding gun w: torso frame Tz, size s, body colour, skin colour
function holdGun(Tz,s,w,aimP,armC,skin,pose){const big=["mg","rk","fl","lm"].includes(w),hand=["bp","rv"].includes(w);
  const Gn=sub(Tz,(hand?.0:.08)*s,(big?.5:.6)*s,(hand?-.52:-.36)*s,rot(0,aimP||0));const g=gunMesh(Gn,w,{});
  const H=[mv3(Gn,...g.grip),mv3(Gn,...g.fore)];
  for(const sd of[-1,1]){const S=mv3(Tz,.33*sd*s,.66*s,0),hd=sd>0?H[0]:H[1],hint=mv3(Tz,sd*.8,-1,.2),o=Tz.o,hn=[hint[0]-o[0],hint[1]-o[1],hint[2]-o[2]],E=armIK(S,hd,.3*s,hn);
    MT=12;segB(S,E,.075*s,armC);segB(E,hd,.068*s,armC);MT=11;bx({o:hd,R:Gn.R},0,0,0,.055*s,.055*s,.055*s,skin)}MT=0}
// ---------- no flickering: surfaces that sit exactly on top of each other get pulled a few millimetres apart ----------
// (runs once when the city is built; only moves what's drawn, not what you bump into)
function zfix(){const F=[],k=a=>Math.min(.004,a*.25);
  const add=(b,deco)=>{if(b.inv||b.hid||b.water)return;const ex=deco?k(b.x1-b.x0):0,ey=deco?k(b.y1-b.y0):0,ez=deco?k(b.z1-b.z0):0;b._z=[0,0,0,0,0,0];
    const x0=b.x0+ex,x1=b.x1-ex,y0=b.y0+ey,y1=b.y1-ey,z0=b.z0+ez,z1=b.z1-ez,id=JSON.stringify(b.c)+"|"+(b.m||0)+"|"+(b.e||0);
    F.push([0,x0,-1,z0,z1,y0,y1,b,0,id],[0,x1,1,z0,z1,y0,y1,b,1,id],[2,z0,-1,x0,x1,y0,y1,b,4,id],[2,z1,1,x0,x1,y0,y1,b,5,id],[1,y1,1,x0,x1,z0,z1,b,3,id])};
  for(const b of W.boxes)add(b,0);for(const b of W.deco)add(b,1);
  F.sort((a,b)=>a[0]-b[0]||a[2]-b[2]||a[1]-b[1]);let n=0;
  for(let i=0;i<F.length;){let j=i+1;while(j<F.length&&F[j][0]===F[i][0]&&F[j][2]===F[i][2]&&F[j][1]-F[j-1][1]<.006)j++;
    if(j-i>1){const C=F.slice(i,j).sort((a,b)=>(b[4]-b[3])*(b[6]-b[5])-(a[4]-a[3])*(a[6]-a[5]));const lv=new Array(C.length).fill(0);
      for(let q=1;q<C.length;q++){const a=C[q];let m=-1;for(let p=0;p<q;p++){const c=C[p];if(c[7]===a[7]||c[9]===a[9])continue;if(Math.min(a[4],c[4])-Math.max(a[3],c[3])>.01&&Math.min(a[6],c[6])-Math.max(a[5],c[5])>.01&&lv[p]>m)m=lv[p]}
        if(m>=0){lv[q]=m+1;a[7]._z[a[8]]=a[2]*.007*lv[q];n++}}}
    i=j}
  return n}
const zb=(b,i)=>b._z?b._z[i]:0;
// ---------- the flamethrower ----------
function flame(mz,f,d){const a=P.am[curW()];if(a.mag<=0){if(a.res>0)reload();else{SND.empty();P.fireCd=.25}return}a.mag--;P.fireCd=60/d.rpm;P.aimT=1.2;
  if(!P.veh)P.by=Math.atan2(f[0],-f[2]);if(Math.random()<.25)SND.shot(curW());const rg=Math.min(10,rayBoxes(mz,f,10).t);
  for(let i=0;i<2;i++){const s=rr(9,16);part(mz,[f[0]*s+rr(-1.2,1.2),f[1]*s+rr(-.4,1.4),f[2]*s+rr(-1.2,1.2)],rg/s*rr(.7,1),pick([[1,.55,.12],[1,.8,.25],[1,.35,.05]]),rr(.18,.4),-2.5,2.5,"fire")}
  if(Math.random()<.3)LTX.push({p:[mz[0]+f[0]*3,mz[1],mz[2]+f[2]*3],r:6,c:[2.4,1.2,.4],t:.06});crime(1,P.p,1);
  const pp=posOf(P);for(const e of ENTS){if(e.dead||e.team==="pl"||e.k==="don"||e.k==="vinny"||ET[e.k].air)continue;const dx=e.p[0]-pp[0],dy=e.p[1]+1-mz[1],dz=e.p[2]-pp[2],dd=hyp(dx,dy,dz);
    if(dd<rg+.6&&dd>.1&&(dx*f[0]+dy*f[1]+dz*f[2])/dd>.9){hurtE(e,d.d,"pl",[dx/dd,0,dz/dd],0);e.burnT=2.5;if(!e.dead&&ET[e.k].civ){e.flee=6;e.from=[pp[0],pp[2]]}}}
  for(const dg of DOGS){if(dg.dead)continue;const dx=dg.p[0]-pp[0],dy=dg.p[1]+.3-mz[1],dz=dg.p[2]-pp[2],dd=hyp(dx,dy,dz);if(dd<rg+.6&&dd>.1&&(dx*f[0]+dy*f[1]+dz*f[2])/dd>.9)hurtDog(dg,d.d,[dx/dd,0,dz/dd])}
  for(const c of CARS){if(c===P.veh)continue;const dx=c.p[0]-pp[0],dz=c.p[2]-pp[2],dd=hyp(dx,dz);if(dd<rg+1.5&&dd>.1&&(dx*f[0]+dz*f[2])/dd>.85)hurtCar(c,d.d*.5,"pl")}}
// ---------- a kick ----------
function kickMove(){if(P.kickT>0||P.meleeT>0||P.dead||P.rag||P.ent||!P.onG)return;P.kickT=.5;P.kickHit=0;P.fireCd=Math.max(P.fireCd,.45);const f=FP()?aimDir():[Math.sin(P.yaw),0,-Math.cos(P.yaw)];P.by=Math.atan2(f[0],-f[2]);P.aimT=.8;SND.melee()}
function doKick(){const f=[Math.sin(P.by),0,-Math.cos(P.by)],pp=P.p,pw=1+.25*(famS().gym||0);let hit=0;
  for(const e of ENTS){if(e.dead||ET[e.k].veh||ET[e.k].air||e.k==="don"||e.k==="vinny"||e.car)continue;const dx=e.p[0]-pp[0],dz=e.p[2]-pp[2],d=hyp(dx,dz);
    if(d<2.2&&d>.01&&Math.abs(e.p[1]-pp[1])<1.2&&(dx*f[0]+dz*f[2])/d>.35){hurtE(e,(ET[e.k].boss?30:42)*pw,"pl",[dx/d,0,dz/d],0);if(!e.dead&&!ET[e.k].boss)ragHit(e,[f[0]*7*pw,2.5,f[2]*7*pw],7,0,[f[0]*6,2,f[2]*6]);else if(!e.dead){e.p[0]+=f[0]*.6;e.p[2]+=f[2]*.6}
      if(!e.dead&&ET[e.k].civ){e.flee=8;e.from=[pp[0],pp[2]]}crime(1,e.p);hit=1}}
  for(const dg of DOGS){if(dg.dead)continue;const dx=dg.p[0]-pp[0],dz=dg.p[2]-pp[2],d=hyp(dx,dz);if(d<2.2&&d>.01&&Math.abs(dg.p[1]-pp[1])<1.2&&(dx*f[0]+dz*f[2])/d>.35){hurtDog(dg,42*pw,[dx/d,0,dz/d]);hit=1}}
  for(const pr of W.props){if(pr.st||pr.gone)continue;const d=hyp(pr.x-pp[0],pr.z-pp[2]);if(d<2&&((pr.x-pp[0])*f[0]+(pr.z-pp[2])*f[2])/Math.max(d,.01)>.3){pr.by="pl";knock(pr,[f[0]*7,f[2]*7],"kick");hit=1}}
  for(const c of CARS){if(c===P.veh||CM[c.m].heavy||CM[c.m].fly)continue;const[a,b,r]=circ(c);if(segD(pp[0]+f[0]*.9,pp[2]+f[2]*.9,a,b)<r+.3){c.v[0]+=f[0]*(c.m==="vespa"?5:1.6);c.v[1]+=f[2]*(c.m==="vespa"?5:1.6);c.parked=0;hurtCar(c,6,"pl");
    if(c.m==="vespa"&&c.driver&&c.driver!==P)throwRider(c,8);else if(!c.mine&&!c.cop&&Math.random()<.5){SND.alarm()}hit=1;break}}
  if(hit){SND.hit();shake(.25);hitMark(0)}}
function kickFP(){if(!(P.kickT>0))return;const k=Math.sin((.5-P.kickT)/.5*Math.PI),F=FR0(P.p[0],P.p[1]+eyeH(),P.p[2],rot(P.yaw,P.pitch)),c=myLook();
  const L_=sub(F,.08,-1.25+k*.55,-.25-k*.55,rot(0,1.1*k));MT=12;bx(L_,0,0,.0,.11,.4,.12,c[1]);MT=0;bx(L_,0,-.42,-.06,.12,.08,.2,BOOT)}
// ---------- every frame: the kick, the minigun, parachutes, doors, pilotless planes ----------
function stepX(dt){if(!P)return;clubStep(dt);mslHome(dt);armTick();dogStep(dt);airTick();fishTick(dt);if(P.kickT>0){P.kickT=Math.max(0,P.kickT-dt);if(!P.kickHit&&P.kickT<.3){P.kickHit=1;doKick()}}
  const d=WP[curW()];if(d&&d.spin){P.spin=cl((P.spin||0)+(MB[0]&&!P.veh&&P.reloadT<=0?dt*2.2:-dt*1.4),0,1);P.spinA=(P.spinA||0)+P.spin*dt*45;if(MB[0]&&P.spin<.8&&Math.random()<.3)tone(80+P.spin*200,.06,"sawtooth",.03)}else P.spin=0;
  for(const c of CARS){if(c.door>0&&!(P.ent&&P.ent.c===c&&P.ent.hold))c.door=Math.max(0,c.door-dt*3.5);
    if(CM[c.m].fly&&c!==P.veh&&c.fly){c.pitch=Math.max(-1.1,(c.pitch||0)-dt*.35);c.roll=(c.roll||0)+dt*.4;const f=fwdOf(c.yaw,c.pitch),s=c.spd||30;c.p[0]+=f[0]*s*dt;c.p[1]+=f[1]*s*dt;c.p[2]+=f[2]*s*dt;
      if(c.p[1]<=floorAt(c.p[0],c.p[2],c.p[1]+1)+.3||solidAt(c.p[0],c.p[1]+1,c.p[2])){c.fly=0;planeCrash(c)}}}
  if(P.chute&&(P.onG||P.veh||P.dead||P.rag))P.chute=0}
// ---------- getting in: walk to the door, open it, climb in ----------
function seatSide(c){const r=rgtC(c);return((P.p[0]-c.p[0])*r[0]+(P.p[2]-c.p[2])*r[1])>=0?1:-1}
function doorPt(c,ds){const M=CM[c.m],r=rgtC(c),f=fwdC(c),out=M.heavy?M.Wd/2+.5:M.fly?1.4:M.Wd/2+.55,fz=M.fly?1.8:M.heavy?0:c.m==="vespa"?0:M.L*.08;return[c.p[0]+r[0]*ds*out+f[0]*fz,c.p[2]+r[1]*ds*out+f[1]*fz]}
function jackOut(c){if(!c.driver||c.driver===P)return;const d=c.driver,r=rgtC(c),ds=P.ent?P.ent.ds:1;d.car=null;d.p=[c.p[0]+r[0]*ds*1.9,c.p[1],c.p[2]+r[1]*ds*1.9];const fp=freePt(d.p[0],d.p[2],.4,4);d.p[0]=fp[0];d.p[2]=fp[1];d.p[1]=floorAt(fp[0],fp[1],c.p[1]+.5);
  if(ET[d.k].cop){d.hostile=1;crime(2,c.p,1)}else if(ET[d.k].civ){d.flee=9;d.from=[P.p[0],P.p[2]];crime(1,c.p);ragHit(d,[r[0]*ds*3,1,r[1]*ds*3],3,0)}else d.hostile=1;c.driver=null;c.ai=null;R.toast={text:L("Car jacked!","Auto rubata!"),t:1.4}}
function startEnter(c){if(Math.abs(c.spd)>6&&c.driver){enterCar(c);milCheck(c);return}const ds=seatSide(c),M=CM[c.m],kind=c.m==="vespa"?"bike":M.heavy?"tank":M.fly?"plane":"car";
  P.ent={c,t:0,ds,kind,from:[...P.p],dur:kind==="bike"?.55:kind==="car"?1:1.25,hold:1};if(c.ai&&c.driver){c.ai.stop=3}c.brake=1;P.ads=0;P.crouch=0;SND.door&&kind==="car"&&setTimeout(()=>SND.door(),200)}
function startExit(){const c=P.veh;if(!c)return;const M=CM[c.m];
  if(M.fly&&c.fly){ejectPlane(c);return}if(Math.abs(c.spd)>8||c.flip||c.dead){exitCar();return}
  const ds=-1;P.ent={c,t:0,ds,kind:c.m==="vespa"?"bike":M.heavy?"tank":M.fly?"plane":"car",out:1,dur:.75,hold:1}}
function stepEnter(dt){const E=P.ent,c=E.c,M=CM[c.m];E.t+=dt;const u=E.t/E.dur,dp=doorPt(c,E.ds),seat=[c.p[0],c.p[2]];
  if(c.dead||c.blown||!CARS.includes(c)){P.ent=null;if(P.veh===c)exitCar();return}
  P.v=[0,0,0];P.walk=0;
  if(!E.out){// walk to the door, open it, get in
    if(u<.3){const k=u/.3;P.p[0]=lerp(E.from[0],dp[0],k);P.p[2]=lerp(E.from[2],dp[1],k);P.walk=2.5;P.by=Math.atan2(dp[0]-E.from[0],-(dp[1]-E.from[2]))||P.by}
    else{P.by=Math.atan2(c.p[0]-P.p[0],-(c.p[2]-P.p[2]));if(E.kind==="car"){c.door=Math.min(1,(u-.3)/.2);if(u>.42&&c.driver&&c.driver!==P)jackOut(c)}else if(u>.35&&c.driver&&c.driver!==P)jackOut(c)
      if(u>.5){const k=Math.min(1,(u-.5)/.45),up=E.kind==="tank"?2.4:E.kind==="plane"?1.6:E.kind==="bike"?.35:.2;P.p[0]=lerp(dp[0],seat[0],k*(E.kind==="car"?.6:1));P.p[2]=lerp(dp[1],seat[1],k*(E.kind==="car"?.6:1));P.p[1]=c.p[1]+Math.sin(k*Math.PI*.5)*up-(E.kind!=="bike"&&k>.85?(k-.85)*6:0);P.crouch=E.kind==="car"?1:0}}
    if(u>=1){P.ent=null;P.crouch=0;enterCar(c);milCheck(c);c.door=Math.max(c.door||0,.9)}return}
  // getting out: door opens, you climb out beside it
  if(u<.3){if(E.kind==="car")c.door=u/.3;P.p=[...c.p];return}
  if(P.veh===c){c.spd=0;c.v=[0,0];exitCar();const s2=doorPt(c,E.ds);E.to=[...P.p];P.p=[c.p[0],c.p[1]+(E.kind==="tank"?2.4:E.kind==="plane"?1.6:.2),c.p[2]];E.from=[...P.p];if(hyp(s2[0]-E.to[0],s2[1]-E.to[2])<1.5)E.to=[s2[0],E.to[1],s2[1]]}
  const k=Math.min(1,(u-.3)/.55);P.p[0]=lerp(E.from[0],E.to[0],k);P.p[2]=lerp(E.from[2],E.to[2],k);P.p[1]=lerp(E.from[1],E.to[1],k)+(E.kind!=="car"?Math.sin(k*Math.PI)*.4:0);P.walk=1.5;
  P.by=Math.atan2(E.to[0]-c.p[0],-(E.to[2]-c.p[2]));if(E.kind==="car")c.door=1;if(u>=1){P.ent=null;P.p=[...E.to];P.onG=1}}
// stealing from the army brings the army
function milCheck(c){if(!c.mil||c.milT)return;c.milT=1;crime(3,c.p,1);R.want=Math.max(R.want||0,3);R.toast={text:CM[c.m].fly?L("The air force wants its plane back! ★★★","L'aeronautica rivuole il suo aereo! ★★★"):L("The army wants its tank back! ★★★","L'esercito rivuole il suo carro! ★★★"),t:3}}
// a car door, hinged at the front, swung out by c.door (0..1)
function carDoor(c,F,by,lowH,chH,cz,cl_,W2,col){const ds=P.ent&&P.ent.c===c?P.ent.ds:-1,zh=cz-cl_*1.05,dl=cl_*1.25,y0=by-lowH+.08,y1=by+lowH+chH*.88,ym=(y0+y1)/2,hy=(y1-y0)/2;
  MT=0;bx(F,ds*(W2+.004),ym,zh+dl/2,.004,hy*.92,dl/2*.94,[.04,.04,.05]);const Fd=sub(F,ds*W2,0,zh,rot(-ds*c.door*1.15));MT=17;bx(Fd,ds*.04,y0+(by+lowH-y0)/2,dl/2,.04,(by+lowH-y0)/2,dl/2,col);
  MT=7;bx(Fd,ds*.04,by+lowH+chH*.44,dl/2,.025,chH*.42,dl/2*.92,[.18,.22,.27]);MT=4;bx(Fd,ds*.1,by+lowH-.05,dl*.8,.03,.02,.06,[.6,.6,.62]);MT=0}
// ---------- the Vespa: hold Shift to pull a wheelie ----------
function wheelie(c,dt){const on=K.shift&&(K.w||K.arrowup)&&c.spd>3&&!c.air&&!c.flip;c.wh=c.wh||0;
  if(on)c.wh+=(1.25-c.wh*.25)*dt;else c.wh=Math.max(0,c.wh-dt*2.4);
  if(c.wh>1.12){c.wh=0;throwRider(c,9);R.big={t:2.5,a:L("Looped out!","Ribaltato!"),b:L("Ease off Shift before it goes over","Molla Shift prima che si ribalti")};return true}
  if(c.wh>.22){R.whT=(R.whT||0)+dt;R.whD=(R.whD||0)+Math.abs(c.spd)*dt}
  else if(R.whT>0){const t=R.whT,dist=R.whD||0;R.whT=0;R.whD=0;if(t>1.5){const z=famS(),best=+z.whl||0,v=payOut(payOf(Math.round(t*40),Math.max(1,Math.round(t*2))));if(t>best)z.whl=Math.round(t*10)/10;
    SND.win();R.big={t:2.6,a:L("Wheelie!","Impennata!"),b:`${t.toFixed(1)} s · ${Math.round(dist)} m · +${fmt(v)} Duecks${t>best?" · "+L("new best","nuovo record"):""}`}}}
  return false}
// ---------- vehicles that don't drive like cars ----------
function vehStep(c,dt){const M=CM[c.m];if(M.hover&&!c.hov&&!c.dead){c.tank=Math.min(1,(c.tank??1)+dt*.2);if(K[" "]&&c===P.veh&&c.tank>.12&&!c.air)rdLaunch(c)}if(M.hover&&c.hov&&hoverStep(c,dt))return true;if(c.m==="vespa"){return wheelie(c,dt)}if(M.heavy){tankStep(c,dt);return true}if(M.heli){heliStep(c,dt);return true}if(M.fly){planeStep(c,dt);return true}return false}
function vehTail(c,dt){P.p=[c.p[0],c.p[1],c.p[2]];P.hurtT+=dt;P.fireCd-=dt;if(c.dead&&!c.blown&&c.burn<2.5&&!R.warnBurn){R.warnBurn=1;R.toast={text:L("Get out, it's going to blow! (F)","Scendi, sta per esplodere! (F)"),t:2}}}
function tankStep(c,dt){const thr=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),steer=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);
  drive(c,thr,steer,0,dt);engineSet(cl(Math.abs(c.spd)/CM.tank.top,0,1)*.7+(thr||steer?.3:.05));c.trk=(c.trk||0)+(c.spd+steer*2)*dt;
  if(c.tyaw==null)c.tyaw=c.yaw;c.tyaw+=cl(angD(c.tyaw,P.yaw),-1.5*dt,1.5*dt);c.tp=lerp(c.tp||0,cl(P.pitch+.16,-.08,.42),Math.min(1,dt*6));c.rl=Math.max(0,(c.rl||0)-dt);
  if(MB[0]&&c.rl<=0&&!c.dead){c.rl=1.6;const Tt=FR0(c.p[0],c.p[1]+1.95,c.p[2],rot(c.tyaw)),Bb=sub(Tt,0,.35,-.9,rot(0,c.tp)),mz=mv3(Bb,0,0,-3.9);
    let f=fwdOf(c.tyaw,c.tp);if(Math.abs(angD(c.tyaw,P.yaw))<.12){const ap=aimPoint(600),q=norm3([ap[0]-mz[0],ap[1]-mz[1],ap[2]-mz[2]]);if(q[0]*f[0]+q[1]*f[1]+q[2]*f[2]>.97)f=q}
    PROJ.push({p:mz,v:[f[0]*120,f[1]*120,f[2]*120],team:"pl",kind:"shell",dmg:340,r:7.5,life:4,g:3});SND.shot("mc");SND.boom(4);shake(.55);LTX.push({p:mz,r:14,c:[3,2,.8],t:.08});
    for(let i=0;i<14;i++)part(mz,[f[0]*rr(2,9)+rr(-1.5,1.5),f[1]*4+rr(0,2),f[2]*rr(2,9)+rr(-1.5,1.5)],rr(.8,1.8),[.7,.68,.64],rr(.4,.9),-.4,0,"smoke");
    for(let i=0;i<6;i++)part(mz,[f[0]*12+rr(-2,2),f[1]*12+rr(-1,1),f[2]*12+rr(-2,2)],.15,[1,.7,.25],.3,0,3,"fire");c.v[0]-=f[0]*1.5;c.v[1]-=f[2]*1.5;crime(2,c.p,1)}
  vehTail(c,dt)}
// a wall, a building, something solid at this point?
function solidAt(x,y,z){for(const b of near(x,z,.5))if(!b.inv&&!b.prop&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y>b.y0&&y<b.y1)return true;return false}
const inSea=(x,z)=>Math.abs(x)>481||Math.abs(z)>481?(x<-200||z>200):W.water.some(([a,b,cc,d])=>x>=a&&x<cc&&z>=b&&z<d);
function planeCrash(c){if(c.blown)return;const sea=inSea(c.p[0],c.p[2])&&c.p[1]<1.5;c.fly=0;c.spd=0;c.v=[0,0];
  if(sea){for(let i=0;i<30;i++)part([c.p[0]+rr(-3,3),.2,c.p[2]+rr(-3,3)],[rr(-4,4),rr(4,12),rr(-4,4)],rr(.8,1.6),[.85,.92,1],rr(.2,.5),9,0,"splash")}
  c.hp=0;c.dead=1;blowCar(c);if(sea){c.p[1]=-1.2}}
function planeStep(c,dt){const M=CM[c.m],thrIn=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),rud=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);
  if(c.dead){c.thr=0}else c.thr=cl((c.thr==null?0:c.thr)+thrIn*dt*.8,0,1);let spd=c.spd||0;c.pitch=c.pitch||0;c.roll=c.roll||0;
  spd+=(M.acc*c.thr*(1-spd/M.top)-spd*(c.fly?.006:.03)-Math.sin(c.pitch)*7)*dt;if(c.cat&&!c.fly&&thrIn>0&&onDeck(c.p[0],c.p[2])){spd+=34*dt;if(Math.random()<.5)part([c.p[0],c.p[1]+.2,c.p[2]],[rr(-1,1),rr(.5,1.5),rr(-1,1)],rr(.6,1.2),[.85,.85,.85],rr(.3,.6),-.4,0,"smoke")}if(c.fly)c.cat=0;if(!c.fly&&thrIn<0)spd-=9*dt;if(!c.fly&&c.p[1]>8&&inSea(c.p[0],c.p[2])&&c.thr<.5)spd-=16*dt;spd=Math.max(0,spd);
  if(!c.fly){c.roll=lerp(c.roll,0,Math.min(1,dt*5));c.yaw+=rud*dt*cl(spd/5,0,1)*(spd>35?.35:.9);
    c.pitch=lerp(c.pitch,spd>32?cl(Math.max(P.pitch+.12,.1),0,.32):0,Math.min(1,dt*2.5));const f=fwdOf(c.yaw,0);
    const nx=c.p[0]+f[0]*spd*dt,nz=c.p[2]+f[2]*spd*dt;if(solidAt(nx+f[0]*3.6,c.p[1]+1.2,nz+f[2]*3.6)||solidAt(nx+Math.cos(c.yaw)*5,c.p[1]+1.4,nz+Math.sin(c.yaw)*5)||solidAt(nx-Math.cos(c.yaw)*5,c.p[1]+1.4,nz-Math.sin(c.yaw)*5)){if(spd>14){planeCrash(c);vehTail(c,dt);return}spd=0}
    else{c.p[0]=nx;c.p[2]=nz}c.p[1]=floorAt(c.p[0],c.p[2],c.p[1]+1);if(c.p[1]<1&&inSea(c.p[0],c.p[2])){planeCrash(c);vehTail(c,dt);return}if(spd<4&&c.thr<.05){c.bombs=M.jet?8:6;if(M.jet)c.msl=6}
    if(spd>32&&c.pitch>.08){c.fly=1;c.sink=0;P.pitch=Math.max(P.pitch,.28);R.toast={text:L("Airborne! Steer with the mouse · Space drops a bomb","In volo! Sterza col mouse · Spazio sgancia una bomba"),t:3}}}
  else{const ey=angD(c.yaw,P.yaw),ep=P.pitch-c.pitch,sf=cl(spd/35,.3,1.2);c.roll=lerp(c.roll,cl(ey*1.8,-1.2,1.2)+rud*.75,Math.min(1,dt*2.8));
    c.yaw+=(Math.sin(c.roll)*1.05*sf+rud*.18)*dt;c.pitch=cl(c.pitch+cl(ep*2.2,-1.2,1.2)*sf*dt,-1.35,1.35);
    if(spd<26){c.sink=Math.min(25,(c.sink||0)+(26-spd)*.7*dt);c.pitch-=(26-spd)*.03*dt;if(!R.stallT||R.stallT<R.T){R.stallT=R.T+3;R.toast={text:L("Stalling! Throttle up (W) and dive","Stallo! Dai gas (W) e picchia"),t:2}}}else c.sink=Math.max(0,(c.sink||0)-dt*6);
    const f=fwdOf(c.yaw,c.pitch);c.p[0]+=f[0]*spd*dt;c.p[1]=Math.min(450,c.p[1]+f[1]*spd*dt-c.sink*dt);c.p[2]+=f[2]*spd*dt;
    if(Math.abs(c.p[0])>1100||Math.abs(c.p[2])>1100){P.yaw=Math.atan2(-c.p[0],c.p[2]);if(!R.edgeT||R.edgeT<R.T){R.edgeT=R.T+4;R.toast={text:L("Turning back to the city","Si torna verso la città"),t:2}}}
    const Fp=FR0(c.p[0],c.p[1]+1.3,c.p[2],rot(c.yaw,c.pitch,c.roll));for(const q of[[0,0,-3.7],[4.8,0,-.2],[-4.8,0,-.2],[0,.8,3.4]]){const w=mv3(Fp,...q);if(solidAt(w[0],w[1],w[2])){planeCrash(c);vehTail(c,dt);return}}
    const fl_=floorAt(c.p[0],c.p[2],c.p[1]+1),sea_=inSea(c.p[0],c.p[2])&&fl_<1,fy=sea_?-.05:fl_,vy=f[1]*spd-c.sink;
    if(c.p[1]<=fy+.02){if(!sea_&&c.pitch>-.25&&Math.abs(c.roll)<.4&&vy>-7.5){c.fly=0;c.p[1]=fy;c.pitch=Math.max(0,c.pitch)*.3;c.roll=0;c.sink=0;shake(.35);SND.thud();R.toast={text:L("Touchdown!","Atterrato!"),t:1.8}}else{planeCrash(c);vehTail(c,dt);return}}
    else if(c.p[1]<fy+14&&vy<-4&&(!R.pullT||R.pullT<R.T)){R.pullT=R.T+2;R.toast={text:L("PULL UP!","CABRA!"),t:1.2}}}
  c.spd=spd;const f0=fwdOf(c.yaw,0);c.v=[f0[0]*spd,f0[2]*spd];c.wheel=(c.wheel||0)+c.thr*dt*40;engineSet(.25+c.thr*.75);
  // twin guns in the wings, bombs from the belly
  c.gcd=Math.max(0,(c.gcd||0)-dt);if(MB[0]&&c.gcd<=0&&!c.dead){c.gcd=.07;c.gs=-(c.gs||1);const Fp=FR0(c.p[0],c.p[1]+1.3,c.p[2],rot(c.yaw,c.pitch,c.roll)),mz=mv3(Fp,c.gs*1.7,-.1,-1.4),ap=aimPoint(450),dir=norm3([ap[0]-mz[0],ap[1]-mz[1],ap[2]-mz[2]]),fw=fwdOf(c.yaw,c.pitch);
    const dd=dir[0]*fw[0]+dir[1]*fw[1]+dir[2]*fw[2]>.94?dir:fw;const hit=shoot(mz,dd,26,"pl",450);PROJ.push({p:[...mz],v:[dd[0]*300,dd[1]*300,dd[2]*300],team:"fx",kind:"tr",life:Math.min(.4,hit/300),c:[1,.85,.5]});SND.shot("sm");LTX.push({p:mz,r:5,c:[2.6,1.6,.6],t:.04});crime(1,c.p,1)}
  if(c.bombs==null)c.bombs=M.jet?8:6;if(K[" "]&&c.fly&&!c.bombK&&c.bombs>0&&!c.dead){c.bombs--;const f=fwdOf(c.yaw,c.pitch);PROJ.push({p:[c.p[0],c.p[1]+.4,c.p[2]],v:[f[0]*spd,f[1]*spd-2,f[2]*spd],team:"pl",kind:"shell",dmg:420,r:9,life:12,g:9.8,bomb:1});tone(300,.3,"sine",.08,0,120);R.toast={text:L(`Bomb away! ${c.bombs} left`,`Bomba sganciata! Ne restano ${c.bombs}`),t:1.2}}
  c.bombK=K[" "];if(M.jet)mslStep(c,dt);vehTail(c,dt)}
function ejectPlane(c){const f=fwdOf(c.yaw,c.pitch);P.veh=null;c.driver=null;engine(null);radioOff();R.lastCar=c;P.p=[c.p[0],c.p[1]+3,c.p[2]];P.v=[f[0]*c.spd*.3,4,f[2]*c.spd*.3];P.onG=0;P.chute=1;P.inv=1;
  R.toast={text:L("Ejected! The parachute opens","Eiettato! Si apre il paracadute"),t:2.2};SND.door()}
// ---------- drawing the new vehicles ----------
function drawTankC(c){drawTank(c.p,c.yaw,c.tyaw==null?c.yaw:c.tyaw,c.tp||0,c.blown?[.12,.12,.12]:c.col,c.blown,c.trk||0);
  if(P.ent&&P.ent.c===c){const F=FR0(c.p[0],c.p[1]+2.7,c.p[2],rot(c.tyaw==null?c.yaw:c.tyaw));MT=4;bx(sub(F,0,.05,.6,rot(0,-1.2)),0,0,.4,.38,.04,.4,shade(c.col,.9));MT=0}
  if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+2,c.p[2],2.5,[1,.5,.15],1.2)}
function drawPlaneC(c){const F=FR0(c.p[0],c.p[1]+1.3,c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),col=c.blown?[.12,.11,.1]:c.col,dk=[.1,.1,.11],me=c===P.veh;MT=17;
  cyl(sub(F,0,0,0,rot(0,Math.PI/2)),0,0,0,.58,2.6,col,0,12,.42);cyl(sub(F,0,.05,3.1,rot(0,Math.PI/2)),0,0,0,.4,.6,col,0,10,.12);cyl(sub(F,0,0,-2.85,rot(0,Math.PI/2)),0,0,0,.55,.3,shade(col,.8),0,12,.58);
  bx(F,0,-.15,-.2,4.9,.07,.85,col);for(const s of[-1,1])bx(F,s*4.95,-.15,-.2,.08,.09,.7,[.85,.15,.12]);bx(F,0,.08,3.4,1.8,.05,.42,col);bx(F,0,.75,3.4,.05,.7,.42,col);
  // tricolore on the tail and roundels on the wings
  MT=0;for(let k=0;k<3;k++)bx(F,.06,.75,3.13+k*.28,.004,.66,.14,[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]][k]);for(const s of[-1,1])for(let k=0;k<3;k++)bx(F,3.2*s,-.07+.002*k,-.2,(.55-k*.17),.005,(.55-k*.17),[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]][k]);
  const op=P.ent&&P.ent.c===c?.9:0;MT=7;bx(sub(F,0,.5,-.6,rot(0,op)),0,.05,.45,.36,.26,.6,[.3,.45,.6]);MT=0;
  if(me&&!FP()||op){const L_=myLook();MT=11;bx(F,0,.62,-.35,.15,.17,.15,L_[2]);MT=4;bx(F,0,.72,-.35,.17,.08,.17,[.35,.25,.15]);MT=0}
  MT=4;cyl(sub(F,0,0,-3.25,rot(0,Math.PI/2)),0,0,0,.22,.12,[.85,.15,.12],0,10,.05);const sp=(c.thr||0)>.02&&!c.blown?R.T*(20+c.thr*60):0;for(let k=0;k<3;k++)bx(sub(F,0,0,-3.35,rot(0,0,sp+k*TAU/3)),0,.6,0,.07,.62,.02,dk);
  if((c.thr||0)>.3&&!c.blown)disc(...mv3(F,0,0,-3.38),1.25,[.5,.5,.5],0,1);
  if(!c.fly||c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+1)<6){for(const s of[-1,1]){bx(F,s*1.3,-.65,-.6,.04,.5,.04,dk);cyl(sub(F,s*1.3,-1.08,-.6,rot(0,0,Math.PI/2)),0,0,0,.22,.08,dk,0,10)}bx(F,0,-.5,3,.03,.3,.03,dk);cyl(sub(F,0,-.82,3,rot(0,0,Math.PI/2)),0,0,0,.12,.05,dk,0,8)}
  MT=0;if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+1.5,c.p[2],2,[1,.5,.15],1.2)}
// supercars: low wedges, big wings, scissor doors, glowing strips
function drawSuper(c){const M=CM[c.m],F=FR0(c.p[0],c.p[1],c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),col=c.blown?[.13,.12,.11]:c.col,L2=M.L/2,W2=M.Wd/2,dk=[.06,.06,.07],cb=[.09,.09,.1],gl_=[.14,.17,.22],v=M.sup,nt=W.night&&!c.blown;
  MT=17;bx(F,0,.42,0,W2,.2,L2,col);bx(F,0,.27,0,W2+.02,.07,L2+.03,cb);
  // the nose slopes down, the tail is high and wide
  bx(sub(F,0,.6,-L2*.62,rot(0,-.12)),0,0,0,W2-.05,.07,L2*.38,col);bx(F,0,.66,L2*.55,W2-.02,.12,L2*.42,col);
  for(const s of[-1,1]){bx(F,s*(W2-.02),.48,L2*.2,.05,.13,.42,cb);bx(F,s*(W2+.03),.36,0,.03,.05,L2*.8,v===2?[.85,.7,.2]:cb)}
  // the cabin: a low glass bubble
  MT=7;bx(sub(F,0,.86,-.15,rot(0,.08)),0,0,0,W2-.2,.18,L2*.38,c.blown?dk:gl_);MT=17;bx(F,0,1.05,.05,W2-.28,.03,L2*.22,col);
  if(v===2){bx(F,0,.79,L2*.62,W2-.1,.04,L2*.3,col)}// the GT's long tail
  // the wing
  if(v!==2){const hw=v===3?.4:.3;for(const s of[-1,1])bx(F,s*.55,.8+hw/2,L2-.25,.04,hw/2,.06,cb);bx(F,0,.83+hw,L2-.22,W2-.02,.025,.22,v===3?col:cb);for(const s of[-1,1])bx(F,s*(W2-.02),.83+hw,L2-.22,.02,.12,.24,cb)}
  // lights: thin LED strips
  MT=7;bx(F,0,.52,-L2-.005,W2-.2,.022,.01,[.9,.95,1],nt?3:1.2);for(const s of[-1,1])bx(F,s*(W2-.25),.56,-L2+.02,.18,.03,.02,[.95,.97,1],nt?2.5:.6);
  bx(F,0,.72,L2+.005,W2-.08,.025,.01,[1,.08,.05],c.brake?3:nt?1.4:.5);MT=4;for(const s of[-1,1])cyl(sub(F,s*.25,.3,L2+.02,rot(0,Math.PI/2)),0,0,0,.06,.04,[.3,.3,.32],0,8);
  MT=4;bx(F,0,.2,-L2+.1,W2-.15,.03,.12,cb);
  // scissor doors swing up
  const dr=c.door||0;if(dr>.01){for(const s of[-1,1]){const Fd=sub(F,s*(W2-.02),.45,-L2*.2,rot(0,-dr*1.25));MT=17;bx(Fd,0,.2,L2*.24,.04,.22,L2*.24,col);MT=7;bx(Fd,0,.5,L2*.18,.03,.16,L2*.16,gl_)}}
  // wheels with coloured calipers
  MT=0;const wr=.36,wz=L2-.78;for(const[x,z,st]of[[-1,-wz,1],[1,-wz,1],[-1,wz+.05,0],[1,wz+.05,0]]){const Wf=sub(F,x*(W2-.12),wr,z,rot(st?c.steer*.5:0));cyl(sub(Wf,0,0,0,rot(0,-(c.wheel||0),Math.PI/2)),0,0,0,wr,.15,dk,0,12);MT=4;
    cyl(sub(Wf,x*.12,0,0,rot(0,0,Math.PI/2)),0,0,0,wr*.72,.02,v===3?[.85,.7,.2]:[.75,.76,.8],0,10);bx(Wf,x*.1,.12,0,.02,.07,.1,v===1?[.95,.8,.1]:[.85,.1,.1]);MT=0}
  // the driver
  const drv=c===P.veh?(FP()?null:myLook()):c.driver&&c.driver.lc;if(drv){MT=12;bx(F,-.3,.66,-.05,.18,.08,.1,drv[0]);MT=11;bx(F,-.3,.84,-.08,.095,.105,.095,drv[2]);MT=0}
  if(nt&&!c.dead){const e=1-cl((c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+.5))/1.5,0,1);if(e>.02)under(c,W2+.62,L2+.55,v===1?[1,.8,.1]:v===2?[.2,.6,1]:[1,.12,.2],.75*e);if(c.driver||c===P.veh)for(const s of[-1,1])glow(...mv3(F,s*(W2-.25),.56,-L2-.1),.28,[.95,.97,1],.8)}
  if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+.9,c.p[2],1.3,[1,.5,.15],1.2);MT=0}
// the parachute over your head
function drawX(){if(P&&P.chute&&!P.veh){const x=P.p[0],y=P.p[1]+3.6,z=P.p[2];MT=12;for(let i=0;i<8;i++){const a=i/8*TAU,F=FR0(x+Math.cos(a)*1.6,y-.2,z+Math.sin(a)*1.6,rot(-a+Math.PI/2,0,.5));bx(F,0,0,0,.65,.05,.25,i%2?[.95,.95,.95]:[.85,.15,.12])}
    bx(FR0(x,y+.25,z,ID),0,0,0,.9,.06,.9,[.18,.55,.3]);MT=0;for(let i=0;i<4;i++){const a=i/4*TAU+.4;streak([x+Math.cos(a)*1.6,y-.3,z+Math.sin(a)*1.6],[x,P.p[1]+1.4,z],[.8,.8,.8],.004,0)}}
  for(const q of PROJ)if(q.kind==="rocket"){const sp=hyp(...q.v),b=[q.p[0]-q.v[0]/sp*.8,q.p[1]-q.v[1]/sp*.8,q.p[2]-q.v[2]/sp*.8];streak(b,q.p,[.36,.4,.3],.05,0);MT=4;blob(...q.p,.1,.1,.1,[.34,.38,.27],0,1,.05);MT=0;glow(...b,.5,[1,.6,.2],3);if(Math.random()<.6)part(b,[rr(-.3,.3),rr(0,.5),rr(-.3,.3)],1.4,[.75,.75,.75],.5,-.3,0,"smoke")}
    else if(q.bomb){MT=4;blob(...q.p,.18,.18,.4,[.2,.22,.2],0,1,.05);MT=0}}
// ---------- Base Aerea Dueck: a runway, a hangar, a tower and the tank yard, east of the city ----------
function airbase(){const X0=209,X1=268,Z0=-96,Z1=126,lit_=W.night;
  // concrete apron, the runway with its markings and lights
  withM(5,()=>{D(X0,Z0,X1,Z1,.012,"#8e8c84",Y0)});
  withM(19,()=>{D(243,-93,259,123,.03,"#38383c",Y0);D(212,62,243,123,.025,"#5a5a5c",Y0);D(225,-10,243,0,.025,"#5a5a5c",Y0)});
  for(let z=-80;z<110;z+=12)FL(250.7,z,251.3,z+6,Y0+.03,"#f4f2ea");for(const z0 of[-91,117])for(let k=0;k<6;k++)FL(244.5+k*2.4,z0,245.6+k*2.4,z0+4,Y0+.03,"#f4f2ea");
  for(const[t,z]of[["N",-74],["S",104]])for(let k=0;k<2;k++)FL(248+k*4,z,249.6+k*4,z+5,Y0+.03,"#f4f2ea");
  FL(243.6,-93,243.9,123,Y0+.03,"#f4f2ea");FL(258.1,-93,258.4,123,Y0+.03,"#f4f2ea");
  withM(7,()=>{for(let z=-90;z<=120;z+=10)for(const x of[242.6,259.4])D(x-.15,z-.15,x+.15,z+.15,.25,z<-80||z>110?"#ff4a3a":"#ffe08a",Y0,lit_?2.5:.4)});
  for(const z of[-92,122])withM(7,()=>{for(let k=0;k<8;k++)D(244+k*2-.2,z-.2,244+k*2+.2,z+.2,.3,"#7aff8a",Y0,lit_?2.5:.4)});
  // the fence, with a gate on the avenue
  withM(4,()=>{const post=(x,z)=>D(x-.06,z-.06,x+.06,z+.06,2.6,"#6a6a6a",Y0);for(let z=Z0;z<Z1;z+=3){if(z>-12&&z<6)continue;post(X0,z)}
    B(X0-.03,Z0,X0+.03,-12,2.5,"#9a9a9a",Y0,0,{m:4});B(X0-.03,6,X0+.03,Z1,2.5,"#9a9a9a",Y0,0,{m:4});B(X0,Z0-.03,X1,Z0+.03,2.5,"#9a9a9a",Y0);B(X0,Z1-.03,X1,Z1+.03,2.5,"#9a9a9a",Y0);
    for(let x=X0;x<X1;x+=3){post(x,Z0);post(x,Z1)}D(X0-.3,-12.3,X0+.3,-11.7,3.2,"#c9252b",Y0);D(X0-.3,5.7,X0+.3,6.3,3.2,"#c9252b",Y0);
    for(let k=0;k<6;k++)D(X0+.6,-12+k*1.5,X0+.7,-11.2+k*1.5,.15,k%2?"#f4f4f0":"#c9252b",Y0+1.05)});
  withM(2,()=>{B(X0+1.2,-19,X0+4.2,-15,2.8,"#d8d0bc",Y0);D(X0+1,-19.2,X0+4.4,-14.8,.15,"#2f5a3a",Y0+2.8)});withM(7,()=>D(X0+1.15,-18.4,X0+1.2,-15.6,.9,"#a8c8d8",Y0+1.2,0,7));
  // the hangar: open towards the runway, a plane inside
  const hx0=213,hx1=238,hz0=92,hz1=122,hh=10;withM(4,()=>{B(hx0,hz0,hx0+.4,hz1,hh,"#7a8a7a",Y0);B(hx0,hz0,hx1,hz0+.4,hh,"#7a8a7a",Y0);B(hx0,hz1-.4,hx1,hz1,hh,"#7a8a7a",Y0);
    for(let k=0;k<6;k++){const y=hh+Math.sin((k+.5)/6*Math.PI)*3.2;B(hx0,hz0+k*(hz1-hz0)/6,hx1,hz0+(k+1)*(hz1-hz0)/6,.4,"#6a7a6a",Y0+y-.2)}
    for(let z=hz0+2;z<hz1-1;z+=4)D(hx1-.3,z-.15,hx1,z+.15,hh,"#5a6a5a",Y0);D(hx1-.4,hz0,hx1,hz1,.8,"#5a6a5a",Y0+hh-.8)});
  withM(0,()=>{for(let k=0;k<5;k++)D(hx0+.42,hz0+3+k*5.5,hx0+.5,hz0+5.5+k*5.5,2.6,"#c9252b",Y0+hh-4)});LT(225,Y0+8,107,16,"#ffe8c8");LT(225,Y0+8,97,12,"#ffe8c8");
  W.park.push({x:226,z:107,yaw:Math.PI/2,veh:"plane",col:"#2f6a4a",mil:1});
  for(const[x,z]of[[222,58],[238,58]]){withM(19,()=>D(x-6,z-6,x+6,z+6,.03,"#4a4a4e",Y0));withM(12,()=>{D(x-2.2,z-3,x-1.4,z+3,.012,"#f4f2ea",Y0+.03);D(x+1.4,z-3,x+2.2,z+3,.012,"#f4f2ea",Y0+.03);D(x-1.4,z-.4,x+1.4,z+.4,.012,"#f4f2ea",Y0+.03)});
    withM(7,()=>{for(let k=0;k<8;k++){const a=k/8*TAU;D(x+Math.cos(a)*5.6-.15,z+Math.sin(a)*5.6-.15,x+Math.cos(a)*5.6+.15,z+Math.sin(a)*5.6+.15,.2,"#ffd84a",Y0,lit_?2.5:.5)}});
    W.park.push({x,z,yaw:-Math.PI/2,veh:"heli",col:"#3e4a34",mil:1})}
  W.icons.push({x:230,z:58,k:"heli",n:["Helipads","Eliporto"]});W.park.push({x:230,z:76,yaw:Math.PI/2,veh:"plane",col:"#c8c4b8",mil:1});
  crates(218,96,3);for(let k=0;k<3;k++)withM(4,()=>{const x=216+k*3;B(x-1,hz1-3,x+1,hz1-1,1.6,"#3a4a3a",Y0)});
  // the control tower
  withM(5,()=>{B(214,38,222,46,13,"#d8d4c8",Y0);B(213,37,223,47,.4,"#bab4a4",Y0+13)});withM(7,()=>{D(213.3,37.3,222.7,46.7,2.6,"#6a9ab8",Y0+13.4,0,7)});
  withM(4,()=>{B(213,37,223,47,.4,"#bab4a4",Y0+16);D(217.9,41.9,218.1,42.1,3,"#9a9a9a",Y0+16.4);D(217.5,41.5,218.5,42.5,.2,"#ff3a2a",Y0+19.3,lit_?3:1)});
  LT(218,Y0+15,42,10,"#a8d0ff");spot_("tower",222.6,42,["Air traffic control","Torre di controllo"],1.8);
  // barracks
  withM(2,()=>{B(212,-48,236,-30,4.5,"#a8a48a",Y0);D(211.8,-48.2,236.2,-29.8,.3,"#6a6a58",Y0+4.5)});for(let x=214;x<235;x+=3.2)withM(7,()=>D(x,-30.02,x+1.6,-29.9,1.1,lit_?"#ffe2a8":"#3a4450",Y0+1.6,lit_?.6:0,7));
  withM(3,()=>D(223,-29.95,225,-29.85,2.3,"#5a4a3a",Y0));
  // the tank yard: sandbags, nets, three tanks
  withM(5,()=>D(212,-92,241,-56,.02,"#7a786c",Y0));
  for(const[x,z,a]of[[218,-82,Math.PI/2],[227,-82,Math.PI/2],[236,-82,Math.PI/2]])W.park.push({x,z,yaw:a,veh:"tank",col:"#4a5a3a",mil:1});
  withM(12,()=>{for(const[x0,x1]of[[213,240]]){D(x0,-71,x1,-67,.1,"#5a6a3a",Y0+3.4);for(const x of[x0,x1])for(const z of[-71,-67])D(x-.08,z-.08,x+.08,z+.08,3.4,"#5a4a3a",Y0)}});
  withM(12,()=>{for(let k=0;k<9;k++){const x=213+k*1.3;B(x-.6,-60,x+.6,-58.6,.4,"#b8a878",Y0);B(x,-60,x+1.2,-58.6,.4,"#b0a070",Y0+.4)}});
  for(let k=0;k<3;k++)withM(4,()=>{const x=232+k*2.8;B(x-1.1,-64,x+1.1,-58,2.2,"#5a6a4a",Y0);D(x-1.15,-64,x+1.15,-63.9,2.2,"#c8b040",Y0)});
  // a watchtower and the flag
  withM(3,()=>{for(const[dx,dz]of[[-1,-1],[1,-1],[-1,1],[1,1]])D(262+dx*1.2-.1,-90+dz*1.2-.1,262+dx*1.2+.1,-90+dz*1.2+.1,6,"#5a4a3a",Y0);D(260.5,-91.5,263.5,-88.5,.2,"#6a5a40",Y0+6);D(260.5,-91.5,263.5,-91.4,1,"#6a5a40",Y0+6.2);D(260.5,-88.6,263.5,-88.5,1,"#6a5a40",Y0+6.2);D(260.4,-91.6,263.6,-88.4,.15,"#4a4a3a",Y0+8.2)});
  withM(4,()=>D(229.9,-3.1,230.1,-2.9,9,"#c8c8c8",Y0));withM(12,()=>{for(let k=0;k<3;k++)D(230.1,-3+0,230.15,-2.9,1.2,["#2f8a4a","#f4f4f4","#c9252b"][k],Y0+7.6,0)});
  for(let k=0;k<3;k++)withM(12,()=>D(230.15+k*.6,-3.05,230.75+k*.6,-2.95,1.2,["#2f8a4a","#f4f4f4","#c9252b"][k],Y0+7.6));
  // soldiers standing guard (they don't bother you unless you start trouble)
  npc("guard",X0+5,-14,-Math.PI/2,{look:"army"});npc("guard",X0+5,2,-Math.PI/2,{look:"army"});npc("guard",224,-26,Math.PI,{look:"army"});npc("guard",240,90,-Math.PI/2,{look:"army"});
  spot_("hangar",236,99,["Flight school: how to fly","Scuola di volo: come si vola"],1.8);
  W.icons.push({x:X0+.5,z:-3,k:"base",n:["Base Aerea Dueck","Base Aerea Dueck"]});keep(X0+3,-3,6);
}
function superParks(){  const free=W.park.filter(q=>!q.show&&!q.veh&&!q.lot&&!q.cop),sup=["fulmine","tempesta","diavolo","fulmine"],cs=["#ffcc00","#2a6ad8","#c9252b","#f4f4f0"];
  for(let k=0;k<4&&free.length;k++){const q=free.splice(Math.floor(sr.r()*free.length),1)[0];q.veh=sup[k];q.col=cs[k]}}// ---------- Club Rosso, the full night out: a DJ, a crowd, a bar, a VIP lounge ----------
const CLUB={x0:60.35,z0:50.85,x1:91.65,z1:73.65,ball:[72.35,4.35,62.85]};
function clubMore(){const Y=Y0;
  // the stage at the south end with the DJ, the decks, two stacks of speakers and an LED wall
  withM(3,()=>B(66.5,70.2,79.5,73.65,.42,"#141418",Y));withM(7,()=>D(66.5,70.15,79.5,70.2,.42,"#ff2a6a",Y,1.4,7));
  withM(3,()=>B(70.4,71.1,75.6,71.85,1.02,"#0e0e12",Y+.42));withM(4,()=>{D(70.6,71.2,72.6,71.75,.05,"#2a2a30",Y+1.44);D(73.4,71.2,75.4,71.75,.05,"#2a2a30",Y+1.44);D(72.75,71.25,73.25,71.7,.08,"#3a3a40",Y+1.44)});
  withM(7,()=>{D(71.3,71.3,71.9,71.9,.02,"#3aff9a",Y+1.5,1.2,7);D(74.1,71.3,74.7,71.9,.02,"#3a8aff",Y+1.5,1.2,7)});
  for(const x of[67.2,78.8])withM(3,()=>{B(x-.8,71.4,x+.8,73.4,2.7,"#121216",Y+.42);for(const[y,r]of[[.7,.5],[1.7,.32],[2.35,.18]])D(x-r,71.36,x+r,71.4,r*2,"#2a2a32",Y+.42+y-r,0,4)});
  withM(7,()=>D(68.8,73.5,77.2,73.6,3.4,"#1a1030",Y+.9,.4,7));
  npc("dj",73,72.55,0,{look:"dj",py:Y+.42});
  // the crowd on the dance floor
  for(let k=0;k<9;k++){const x=69+(k%3)*2.6+sr.r()*1.2,z=59.6+Math.floor(k/3)*2.5+sr.r()*1.1;npc("dancer",x,z,Math.atan2(73-x,-(72-z))+rr(-.6,.6),{look:"dancer"})}
  for(const[x,z,a]of[[64.5,64.5,1.2],[80,56,-2],[81.5,66,-1.6],[64,69.4,.8]])npc("dancer",x,z,a,{look:"dancer"});
  // the mirror ball on its rod, and the lighting truss
  withM(4,()=>{D(72.3,62.8,72.4,62.9,.85,"#8a8a8a",Y+4.7);for(const z of[57,68.6])D(66,z-.12,80,z+.12,.24,"#3a3a3e",Y+4.95);for(const x of[66,80])D(x-.12,57,x+.12,68.6,.24,"#3a3a3e",Y+4.95)});
  withM(4,()=>{for(const z of[57,68.6])for(let k=0;k<5;k++){const x=67.5+k*2.8;D(x-.22,z-.22,x+.22,z+.22,.5,"#18181c",Y+4.45)}});
  // the bar: bottles on lit shelves, stools, a bartender
  withM(5,()=>{for(const y of[1.25,1.9,2.55])D(90.95,53,91.65,69.4,.05,"#2a1a12",Y+y)});withM(7,()=>D(91.6,53,91.65,69.4,2,"#ffb04a",Y+1.1,.6,7));
  withM(7,()=>{for(const y of[1.3,1.95,2.6])for(let z=53.3;z<69.2;z+=.42){const c=sp(["#2f8a4a","#c8a040","#8a1a2a","#e8e8e8","#4a2a8a","#c86a1a"]),hh=lerp(.32,.48,sr.r());D(91.1,z,91.35,z+.25,hh,c,Y+y,.35,7)}});
  for(let z=54;z<69;z+=1.9)withM(4,()=>{D(84.85,z-.04,84.95,z+.04,.72,"#8a8a8a",Y);D(84.62,z-.27,85.18,z+.27,.08,"#c8343a",Y+.72);D(84.7,z-.2,85.1,z+.2,.02,"#6a6a6a",Y+.02)});
  withM(7,()=>{for(let z=54.6;z<69;z+=3.3)D(85.8,z,85.98,z+.18,.24,sp(["#ff9a3a","#ff3a6a","#3affc8"]),Y+1.11,.5,7)});
  npc("clerk",88.6,61,-Math.PI/2,{look:"suit"});
  spot_("clubbar",84.2,61,["Bar: something to drink","Bar: qualcosa da bere"],2.2);
  // the VIP lounge in the north-west corner, behind a velvet rope and a bouncer
  withM(12,()=>D(60.4,50.9,67,58,.03,"#4a0a1e",Y+.01));
  withM(12,()=>{B(60.4,51,61.4,57.6,.48,"#2a0814",Y);D(60.4,51,60.7,57.6,1.15,"#2a0814",Y+.48);B(61.4,51,65.4,51.9,.48,"#2a0814",Y);D(61.4,51,65.4,51.25,1.1,"#2a0814",Y+.48)});
  withM(5,()=>{B(62.6,53.4,64.6,55.6,.42,"#0e0e10",Y);D(62.55,53.35,64.65,55.65,.04,"#d8b04a",Y+.42)});
  withM(4,()=>{D(63.3,54.2,63.7,54.6,.3,"#c8c8cc",Y+.46);D(63.42,54.32,63.58,54.48,.45,"#1a4a2a",Y+.6);D(63.9,54.7,64.05,54.85,.4,"#1a4a2a",Y+.46)});
  withM(4,()=>{for(const[x,z]of[[67,51.2],[67,53.4],[67,58],[64.6,58],[62.2,58]])D(x-.06,z-.06,x+.06,z+.06,.95,"#d8b04a",Y);
    D(66.98,51.2,67.02,53.4,.06,"#a8102a",Y+.78);D(62.2,57.98,67,58.02,.06,"#a8102a",Y+.78)});
  withM(7,()=>{D(60.45,51,60.5,57.6,.06,"#d8b04a",Y+2.6,1.2,7);D(60.45,53.2,60.5,55.4,1.1,"#2a0814",Y+2,0,7)});LT(63.5,Y+3.6,54.5,6,"#ffb05a");
  npc("bouncer",67.9,56.2,Math.PI/2,{look:"bouncer"});spot_("vip",67.8,54.4,["VIP lounge","Privé"],1.7);
  spot_("djbooth",73,69.3,["DJ booth: play a set","Consolle: suona un set"],1.6);spot_("dance",72.35,62.85,["Dance floor: dance","Pista: balla"],2.6);
  // cloakroom by the door and coloured light pools around the floor
  withM(3,()=>{B(78.5,51,84,52.2,1.1,"#1a1a1e",Y);D(78.5,51,84,51.05,2.4,"#2a2a30",Y+1.1)});withM(12,()=>{for(let k=0;k<7;k++)D(79+k*.7,51.06,79.4+k*.7,51.12,.9,sp(["#2a2a32","#5a1a2a","#3a3a40","#1a3a5a"]),Y+1.6)});
  LT(67.2,Y+3,72,7,"#9a3aff");LT(78.8,Y+3,72,7,"#3affc8");LT(73,Y+4,62.8,8,"#ffffff",1)}
// the show: beams, lasers, the spinning ball and a beat you can hear from the street
function inClub(p){return p[0]>CLUB.x0-.4&&p[0]<CLUB.x1+.4&&p[2]>CLUB.z0-.4&&p[2]<CLUB.z1+.4&&p[1]<Y0+6}
const CLUBC=[[1,.2,.55],[.2,.55,1],[.6,.25,1],[.2,1,.75],[1,.85,.25]];
function clubFX(){if(!R||!inClub(camP))return;const t=R.T,bt=t*124/60,beat=bt%1,bn=Math.floor(bt),pulse=Math.pow(1-beat,3),[bx_,by,bz]=CLUB.ball;
  // the dance floor lights up with the beat
  MT=7;for(let a=0;a<6;a++)for(let c=0;c<6;c++){const k=(a*7+c*3+bn)%5,on=((a+c+bn)%3===0),col=CLUBC[k];bx(FR0(60.35+6+a*2+1,Y0+.055,50.85+6+c*2+1,ID),0,0,0,.98,.01,.98,col,on?1.2+pulse*1.6:.25)}
  // the LED wall
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){const k=(i+j+bn)%5,v=.5+.5*Math.sin(t*3+i*.8+j);bx(FR0(69.3+i*1.05,Y0+1.5+j*1.05,73.48,ID),0,0,0,.48,.48,.02,CLUBC[k],.3+v*1.3+pulse*.6)}
  // the mirror ball: a silver lump with glints spinning round
  MT=4;blob(bx_,by,bz,.42,.42,.42,[.75,.75,.8],.25,3,.05);MT=0;
  for(let i=0;i<14;i++){const a=t*.9+i*2.4,el=Math.sin(i*1.7)*.9,x=bx_+Math.cos(a)*Math.cos(el)*.45,y=by+Math.sin(el)*.45,z=bz+Math.sin(a)*Math.cos(el)*.45;glow(x,y,z,.09,[1,1,1],2.2)}
  for(let i=0;i<22;i++){const a=t*.9+i*2.4,r=3+(i%5)*1.6,x=bx_+Math.cos(a)*r,z=bz+Math.sin(a)*r;if(x<CLUB.x0||x>CLUB.x1||z<CLUB.z0||z>CLUB.z1)continue;glow(x,Y0+.07,z,.22,[1,1,1],1.2)}
  // moving heads on the truss sweeping beams over the crowd
  for(const z0 of[57,68.6])for(let k=0;k<5;k++){const x=67.5+k*2.8,ph=t*(.9+k*.13)+k*1.3+(z0>60?2:0),tx=72.35+Math.sin(ph)*5,tz=62.85+Math.cos(ph*1.3)*4.5,col=CLUBC[(k+bn+(z0>60?2:0))%5];
    streak([x,Y0+4.35,z0],[tx,Y0+.05,tz],col,.09+pulse*.05,1.3);glow(tx,Y0+.08,tz,.9,col,.9+pulse);glow(x,Y0+4.3,z0,.25,col,2.5)}
  // lasers fanning from the stage on every other bar
  if(Math.floor(bt/8)%2===0)for(let i=0;i<9;i++){const a=-.9+i*.225+Math.sin(t*1.7)*.3,tx=73+Math.sin(a)*14,tz=72.3-Math.cos(a)*14;streak([73,Y0+3.3,72.9],[tx,Y0+1.7+Math.sin(t*2.3+i)*.8,tz],[.25,1,.4],.02,3)}
  // haze
  for(let i=0;i<6;i++){const x=66+(i*3.7+t*.4)%14,z=58+(i*2.3)%10;puff(x,Y0+.6+(i%3)*.5,z,2.4,[.6,.4,.8],.05)}}
let clubLast=-1;
function clubStep(dt){if(!R||!P)return;const pp=posOf(P),inside=inClub(pp)&&!P.veh,d=hyp(pp[0]-73,pp[2]-62);
  {const on=R.drunk>0;if(on!==drunkOn){drunkOn=on;for(const k in HK){if(K[HK[k]]){K[HK[k]]=false;HK[k]=drk(k);K[HK[k]]=true}else delete HK[k]}if(on)R.toast={text:L("Drunk! Your controls are backwards","Ubriaco! I comandi sono al contrario"),t:3};else R.toast={text:L("Sober. Controls are back to normal","Sobrio. I comandi tornano normali"),t:2}}}
  if(R.drunk>0){R.drunk=Math.max(0,R.drunk-dt);if(!P.veh)P.yaw+=Math.sin(R.T*1.1)*dt*.35*Math.min(1,R.drunk/15)}
  if(P.dance>0){P.dance-=dt;if(K.w||K.a||K.s||K.d||MB[0]||P.veh)P.dance=0}
  if(!S.mute&&d<42&&!(P.veh&&R.radio)){const bt=R.T*124/60,n=Math.floor(bt*2);if(n!==clubLast){clubLast=n;const v=inside?1:cl((42-d)/42,0,1)*.25,half=n%2,bar=Math.floor(n/2)%8;
      if(!half)tone(130,.16,"sine",.32*v,0,42);else noise(.05,8000,1,.05*v,"highpass");
      const BASS=[55,55,65.4,49];tone(BASS[Math.floor(bar/2)]*(half?2:1),.2,"sawtooth",.045*v);
      if(inside&&bar%4===3&&half)tone(440*Math.pow(2,[0,3,7,10][n%4]/12),.12,"square",.025)}}
  else clubLast=-1}
// ---------- the street, close up: roof clutter, drainpipes, washing lines, posters, air conditioners ----------
function cityDetail(){for(const b of W.bld||[]){const Rr=b.Rr,h=b.h,top=Y0+h,w=Rr.x1-Rr.x0,dd=Rr.z1-Rr.z0;
    for(const f of b.faces){const[s0,s1]=span(f,Rr),len=s1-s0;
      withM(4,()=>{fb(f,Rr,s0+.35,.14,0,.14,Y0,h,"#7a7470",0,4);if(sr.r()<.5)fb(f,Rr,s1-.35,.14,0,.14,Y0,h,"#7a7470",0,4)});
      if(b.t==="old"){const flh=3.25,nf=Math.max(1,Math.floor((h-1.2)/flh)),n=Math.max(1,Math.floor(len/3.4));
        // posters and a doorway between the ground-floor windows
        if(b.shop!==f)for(let k=0;k<n-1;k++)if(sr.r()<.35){const a=s0+(k+1)*len/n;fb(f,Rr,a,.72,0,.025,Y0+1.15,1.05,sp(["#e8d8b0","#c9252b","#2a5a8a","#f4f4f0","#ffd84a"]),0,12);fb(f,Rr,a,.6,.02,.03,Y0+1.65,.22,sp(["#1a1a1a","#c9252b","#2f8a4a"]),0,12)}
        for(let fl=1;fl<nf;fl++){const y=Y0+1.25+fl*flh;
          // window air conditioners
          for(let k=0;k<n;k+=2)if(sr.r()<.12){const a=s0+(k+.5)*len/n;withM(4,()=>{fb(f,Rr,a+.35,.7,0,.42,y-.72,.48,"#d8d8d4",0,4);fb(f,Rr,a+.35,.5,.42,.43,y-.66,.36,"#8a8a8a",0,4)})}
          // washing strung across the street side
          if(sr.r()<.12&&len>6){const a=lerp(s0+3,s1-3,sr.r()),ww=lerp(2.4,3.6,sr.r());withM(12,()=>{fb(f,Rr,a,ww,.62,.64,y+1.95,.02,"#e8e8e8",0,12);for(let q=0;q<5;q++)if(sr.r()<.8){const c=sp(["#f4f4f0","#c9252b","#2a5a8a","#ffd84a","#e85a9a","#3a7a4a"]),hh=lerp(.35,.7,sr.r());fb(f,Rr,a-ww/2+(q+.5)*ww/5,lerp(.25,.45,sr.r()),.6,.66,y+1.95-hh,hh,c,0,12)}})}}}
      else if(b.t==="mod"&&sr.r()<.5){const flh=3.6,nf=Math.max(1,Math.floor((h-.6)/flh));for(let fl=1;fl<nf;fl++)if(sr.r()<.2){const a=lerp(s0+1.5,s1-1.5,sr.r()),y=Y0+.9+fl*flh;withM(4,()=>fb(f,Rr,a,.8,0,.45,y+.05,.5,"#d8d8d4",0,4))}}}
    // on the roof
    if(b.flat){const n=1+Math.floor(sr.r()*2.2);for(let k=0;k<n;k++){const x=lerp(Rr.x0+2,Rr.x1-2,sr.r()),z=lerp(Rr.z0+2,Rr.z1-2,sr.r()),r=sr.r();
        if(r<.35){const c=sp([[.55,.55,.58],[.75,.72,.65],[.3,.4,.55]]);SH(()=>{MT=4;cyl(FR0(x,top+1.75,z,ID),0,0,0,.85,.75,c,0,10);for(const[a,q]of[[-1,-1],[1,-1],[-1,1],[1,1]])bx(FR0(x+a*.55,top+.5,z+q*.55,ID),0,0,0,.06,.5,.06,[.3,.3,.3]);MT=0})}
        else if(r<.6)withM(4,()=>{D(x-1,z-.7,x+1,z+.7,1.1,"#a8a8a6",top);D(x-.5,z-.5,x+.5,z+.5,.12,"#3a3a3a",top+1.1)});
        else if(r<.8)SH(()=>{MT=4;cyl(FR0(x,top+1,z,rot(sr.r()*TAU,.9)),0,0,0,.55,.04,[.88,.88,.86],0,10);bx(FR0(x,top+.45,z,ID),0,0,0,.05,.45,.05,[.4,.4,.4]);MT=0});
        else withM(4,()=>{D(x-.04,z-.04,x+.04,z+.04,3.2,"#8a8a8a",top);for(let q=0;q<3;q++)D(x-.6+q*.1,z-.03,x+.6-q*.1,z+.03,.04,"#8a8a8a",top+2+q*.45)})}}
    else if(b.t==="old"&&sr.r()<.75){const x=Rr.x0+lerp(1,w-1.8,sr.r()),z=Rr.z0+lerp(1,dd-1.8,sr.r()),ch=Math.min(4,Math.min(w,dd)*.28)+.9;
      withM(2,()=>{D(x,z,x+.8,z+.8,ch,"#a86a4a",top);D(x-.08,z-.08,x+.88,z+.88,.14,"#8a8a86",top+ch)});
      if(sr.r()<.6)withM(4,()=>{D(x+.36,z+.36,x+.44,z+.44,2.2,"#6a6a6a",top+ch);for(let q=0;q<3;q++)D(x+.4-(.7-q*.15),z+.37,x+.4+(.7-q*.15),z+.43,.04,"#6a6a6a",top+ch+1+q*.4)})}}}
// ---------- the shop windows for the new places ----------
function shopX(k,s,money,btn){const z=famS();
  if(k==="tower"){const pp=priceOf([600,45]),pt=priceOf([800,60]);return`<h2>${L("Air traffic <i>control</i>","Torre di <i>controllo</i>")}</h2>${money}<p>${L("The controller has a spare plane on the runway and a tank in the yard, for a price. Signed out to you, so nobody calls it theft.","Il controllore ha un aereo libero in pista e un carro armato nel piazzale, a pagamento. Firmati a tuo nome, così nessuno lo chiama furto.")}</p><div class="dcbtns">${btn("reqplane",L("A plane on the runway","Un aereo in pista"),fmt(pp)+" Duecks",S.d<pp)}${btn("reqtank",L("A tank at the gate","Un carro armato al cancello"),fmt(pt)+" Duecks",S.d<pt)}${btn("reqheli",L("An attack helicopter on the pad","Un elicottero d'attacco sulla piazzola"),fmt(priceOf([700,50]))+" Duecks",S.d<priceOf([700,50]))}${btn("reqjet",L("Fly me out to the carrier, with a jet","Portami sulla portaerei, con un jet"),fmt(priceOf([900,70]))+" Duecks",S.d<priceOf([900,70]))}</div><p class="dchint">${L("Or just steal one from the hangar or the tank yard. The army will come for you.","Oppure rubane uno dall'hangar o dal piazzale. L'esercito ti verrà a cercare.")}</p>`}
  if(k==="hangar")return`<h2>${L("Flight <i>school</i>","Scuola di <i>volo</i>")}</h2><p>${L("Get in with F. W opens the throttle, S closes it. Past 115 km/h pull the mouse back to take off. Steer with the mouse, A and D for the rudder. Left click fires the wing guns, Space drops a bomb (6, refilled when you stop on the ground). Land slow and level. F in the air jumps out with a parachute.","Sali con F. W apre il gas, S lo chiude. Oltre i 115 km/h tira indietro il mouse per decollare. Si guida col mouse, A e D per il timone. Clic sinistro spara con le mitragliatrici, Spazio sgancia una bomba (6, ricaricate quando ti fermi a terra). Atterra piano e in piano. F in volo: salti col paracadute.")}</p><p>${L("Tanks: W and S drive, A and D turn on the spot, the turret follows the mouse, left click fires the cannon.","Carri armati: W e S per guidare, A e D girano sul posto, la torretta segue il mouse, clic sinistro spara il cannone.")}</p>`;
  if(k==="clubbar"){const d=[[40,2],[60,3],[120,6]].map(priceOf);return`<h2>Club <i>Rosso</i> · Bar</h2>${money}<div class="dcbtns">${btn("drk0",L("Aperol spritz","Aperol spritz"),L("+30 health · ","+30 salute · ")+fmt(d[0]),S.d<d[0])}${btn("drk1",L("Negroni","Negroni"),L("+50 health, a bit wobbly · ","+50 salute, un po' brillo · ")+fmt(d[1]),S.d<d[1])}${btn("drk2",L("A round of grappa shots","Un giro di grappa"),L("faster for a minute, very wobbly · ","più veloce per un minuto, molto brillo · ")+fmt(d[2]),S.d<d[2])}${btn("water",L("A glass of water","Un bicchiere d'acqua"),L("sobers you up, free","ti fa passare la sbornia, gratis"))}</div>`}
  if(k==="vip"){if(!z.vip){const pr=priceOf([5000,350]);return`<h2>${L("The <i>VIP</i> lounge","Il <i>privé</i>")}</h2>${money}<p>${L("The bouncer looks you up and down. “Name's not on the list.”","Il buttafuori ti squadra. «Il tuo nome non è in lista.»")}</p><div class="dcbtns">${btn("vipbuy",L("Buy a VIP pass for life","Compra un pass VIP a vita"),fmt(pr)+" Duecks",S.d<pr)}</div>`}
    const pr=priceOf([800,60]);return`<h2>${L("The <i>VIP</i> lounge","Il <i>privé</i>")}</h2>${money}<p>${L("The bouncer lifts the rope. “Welcome back.”","Il buttafuori alza la corda. «Bentornato.»")}</p><div class="dcbtns">${btn("bottle",L("Bottle service","Servizio bottiglia"),L("full health, half armour, sparklers · ","salute piena, mezzo giubbotto, stelline · ")+fmt(pr),S.d<pr)}</div>`}
  if(k==="djbooth"){const g=R.mg;return`<h2>DJ <i>Dueckino</i></h2><p>${L("“Want a go? Drop the beat right on the one.” Hit the middle and the crowd throws you tips.","«Vuoi provare? Fai partire il beat sull'uno.» Prendi il centro e la folla ti lancia mance.")}</p>${mgHTML(R.mgMsg)}<div class="dcbtns">${g&&!g.done?`<button class="big" data-sh="djstop" data-go=1><b>${L("DROP IT!","VAI!")}</b><small>${L("(or press Enter)","(o premi Invio)")}</small></button>`:btn("djgo",L("Cue up a track","Prepara un pezzo"),"")}</div>`}
  if(k==="dance")return`<h2>${L("The dance <i>floor</i>","La <i>pista</i>")}</h2><p>${L("Show them what the family can do. Move to stop.","Fagli vedere cosa sa fare la famiglia. Muoviti per smettere.")}</p><div class="dcbtns">${btn("dance",L("Dance","Balla"),"",false)}</div>`;
  return null}
function actX(a,b){const z=famS(),done=(f,c)=>{feed(f);SND.pick();if(c!==false)closeShop();return true};
  if(a==="reqplane"){if(!spend(priceOf([600,45])))return true;closeShop();spawnMine("plane",251,108,0);return done("✈️ "+L("Plane fuelled at the south end of the runway","Aereo pronto in fondo alla pista"),false)}
  if(a==="reqheli"){if(!spend(priceOf([700,50])))return true;closeShop();spawnMine("heli",232,28,-Math.PI/2);return done("🚁 "+L("Helicopter waiting by the helipads","Elicottero pronto vicino alle piazzole"),false)}
  if(a==="reqjet"){if(!spend(priceOf([900,70])))return true;closeShop();const j=spawnMine("jet",CATX,CATZ,-Math.PI/2);j.p[1]=CARRIER.deck;j.cat=1;P.p=[CATX+6,CARRIER.deck,CATZ+6];P.v=[0,0,0];P.yaw=-Math.PI/2;P.by=P.yaw;camSm=null;return done("⚓ "+L("Welcome aboard the Dueck carrier. Your jet is on the deck: full throttle (W), then pull the mouse back","Benvenuto sulla portaerei Dueck. Il tuo jet è sul ponte: tutto gas (W), poi tira indietro il mouse"),false)}
  if(a==="reqtank"){if(!spend(priceOf([800,60])))return true;closeShop();spawnMine("tank",222,-8,-Math.PI/2);return done("🛡️ "+L("Tank waiting by the gate","Carro armato al cancello"),false)}
  if(a==="drk0"){if(!spend(priceOf([40,2])))return true;P.hp=Math.min(100,P.hp+30);R.drunk=Math.max(R.drunk||0,6);return done("🍹 "+L("Spritz. Salute!","Spritz. Salute!"))}
  if(a==="drk1"){if(!spend(priceOf([60,3])))return true;P.hp=Math.min(100,P.hp+50);R.drunk=(R.drunk||0)+20;return done("🥃 "+L("Negroni. Bitter, strong, perfect.","Negroni. Amaro, forte, perfetto."))}
  if(a==="drk2"){if(!spend(priceOf([120,6])))return true;P.boost=Math.max(P.boost,60);R.drunk=(R.drunk||0)+45;return done("🥂 "+L("Grappa! The room is spinning","Grappa! La stanza gira"))}
  if(a==="water"){R.drunk=0;return done("💧 "+L("Sober again","Di nuovo sobrio"))}
  if(a==="vipbuy"){if(!spend(priceOf([5000,350])))return true;z.vip=1;SND.win();shopUI(shopK,shopS);return true}
  if(a==="bottle"){if(!spend(priceOf([800,60])))return true;P.hp=100;P.arm=Math.max(P.arm,50);R.drunk=(R.drunk||0)+15;for(let i=0;i<30;i++)part([63.5,Y0+1.2,54.5],[rr(-2,2),rr(3,6),rr(-2,2)],1.2,[1,.85,.4],.12,-6,3);return done("🍾 "+L("Bottle service. You're somebody now.","Servizio bottiglia. Adesso sei qualcuno."))}
  if(a==="djgo"){R.mgMsg="";mgStart("dj",0,1.8);shopUI(shopK,shopS);return true}
  if(a==="djstop"){const r=mgStop();if(r==null)return true;if(r>=2&&!(R.djT>R.T)){const v=payOut(payOf(r>2?400:200,r>2?20:10));R.djT=R.T+40;R.mgMsg=L(`The crowd goes wild! ${fmt(v)} in tips.`,`La folla impazzisce! ${fmt(v)} di mance.`);SND.win()}
    else R.mgMsg=r>=2?L("Nice drop! The crowd's still tipped out, try again soon.","Bel drop! La folla ha già dato, riprova tra poco."):r?L("A bit early. Some people clap.","Un po' presto. Qualcuno applaude."):L("Train wreck. Somebody boos.","Disastro. Qualcuno fischia.");shopUI(shopK,shopS);return true}
  if(a==="dance"){P.dance=30;closeShop();return true}
  return false}
// ---------- the dashboard for planes, tanks and wheelies ----------
function hudX(g,w,h,cx,cy,font,txt){const c=P.veh;
  if(R.drunk>0){const k=Math.min(.45,R.drunk/60),v=g.createRadialGradient(cx,cy,h*.2,cx,cy,h*.75);v.addColorStop(0,"rgba(160,60,200,0)");v.addColorStop(1,`rgba(120,40,160,${k*(.7+.3*Math.sin(R.T*2))})`);g.fillStyle=v;g.fillRect(0,0,w,h);font(12);txt("🍸 "+Math.ceil(R.drunk)+"s",w-250,h-30,"#e0b0ff","right")}
  if(!c)return;const m=c.m;
  if(m==="heli")heliHud(g,w,h,cx,cy,font,txt,c);if(m==="roadster")rdHud(g,w,h,txt,c);if((m==="heli"||m==="jet")&&R.lock&&!c.dead){const o=R.lock.o,q=proj2([o.p[0],o.p[1]+R.lock.y,o.p[2]]);if(q){g.strokeStyle="#ff4a3a";g.lineWidth=2;g.beginPath();g.moveTo(q[0],q[1]-16);g.lineTo(q[0]+16,q[1]);g.lineTo(q[0],q[1]+16);g.lineTo(q[0]-16,q[1]);g.closePath();g.stroke();font(11,800);txt(L("LOCKED · right click / R","AGGANCIATO · destro / R"),q[0],q[1]-24,"#ff6a5a")}}
  if(m==="plane"||m==="jet"){const alt=Math.max(0,Math.round(c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+1))),x0=w-232,y0=h-176;g.fillStyle="rgba(0,0,0,.4)";g.fillRect(x0,y0,212,80);
    font(22,800);txt(alt+" m",x0+100,y0+30,alt<15&&c.fly?"#ff8a6a":"#fff","right");font(11);txt(L("ALT","ALT"),x0+106,y0+30,"#d8cfbd","left");
    font(11);txt(L("THROTTLE","GAS"),x0+12,y0+52,"#d8cfbd","left");g.fillStyle="#333";g.fillRect(x0+80,y0+43,118,9);g.fillStyle="#ffcf3a";g.fillRect(x0+80,y0+43,118*(c.thr||0),9);
    txt(m==="jet"?`💣 ×${c.bombs==null?8:c.bombs}   🚀 ×${c.msl==null?6:c.msl}`:"💣 ".repeat(c.bombs==null?6:c.bombs)||"—",x0+12,y0+72,"#fff","left");
    // horizon
    const hx=x0+170,hy=y0+20;g.save();g.translate(hx,hy);g.beginPath();g.arc(0,0,16,0,TAU);g.clip();g.rotate(-(c.roll||0));g.fillStyle="#3a7ac8";g.fillRect(-20,-20,40,40);g.fillStyle="#8a5a2a";g.fillRect(-20,(c.pitch||0)*30,40,40);g.restore();g.strokeStyle="#ffcf3a";g.lineWidth=2;g.beginPath();g.moveTo(hx-10,hy);g.lineTo(hx+10,hy);g.stroke();
    if(c.fly){const f=fwdOf(c.yaw,c.pitch),q=proj2([c.p[0]+f[0]*160,c.p[1]+f[1]*160,c.p[2]+f[2]*160]);if(q){g.strokeStyle="rgba(140,255,150,.9)";g.lineWidth=2;g.beginPath();g.arc(q[0],q[1],14,0,TAU);g.moveTo(q[0]-22,q[1]);g.lineTo(q[0]-8,q[1]);g.moveTo(q[0]+8,q[1]);g.lineTo(q[0]+22,q[1]);g.stroke();g.fillStyle="rgba(140,255,150,.9)";g.fillRect(q[0]-1.5,q[1]-1.5,3,3)}}
    else if(Math.abs(c.spd)<32){font(13);txt(L("W: throttle · past 115 km/h pull the mouse back","W: gas · oltre 115 km/h tira indietro il mouse"),cx,h-120,"#ffe9a0")}}
  if(m==="tank"){g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,18,0,TAU);for(const[a,b]of[[1,0],[-1,0],[0,1]]){g.moveTo(cx+a*24,cy+b*24);g.lineTo(cx+a*40,cy+b*40)}g.stroke();
    const k=1-Math.min(1,(c.rl||0)/1.6);g.strokeStyle=k>=1?"#5ad06a":"#ff9a3a";g.lineWidth=4;g.beginPath();g.arc(cx,cy,26,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke();font(12);txt(k>=1?L("READY","PRONTO"):L("LOADING","CARICA"),cx,cy+48,k>=1?"#9ff0a0":"#ffcf9a")}
  if(m==="vespa"&&(c.wh||0)>.05){const k=c.wh/1.12;g.fillStyle="rgba(0,0,0,.45)";g.fillRect(cx-110,h-130,220,12);g.fillStyle=k>.82?"#ff4a3a":k>.55?"#ffcf3a":"#5ad06a";g.fillRect(cx-110,h-130,220*Math.min(1,k),12);g.fillStyle="rgba(255,60,40,.5)";g.fillRect(cx-110+220*.82,h-130,220*.18,12);
    font(14,800);txt(L("WHEELIE ","IMPENNATA ")+(R.whT||0).toFixed(1)+"s",cx,h-138,"#fff")}}
// ---------- a session in the city ----------
function clearAll(){DOGS.length=0;RAGS.length=0;SKID.length=0;ENTS.length=0;PROJ.length=0;PART.length=0;DECAL.length=0;PICK.length=0;CARS.length=0;LTX=[]}
let builtTod=-1;
function ensureCity(){const z=famS();if(W&&builtTod===z.tod&&W.ints)return;city(z.tod);buildStatic();builtTod=z.tod;MAPC=null}
function newRun(){clearAll();ensureCity();R={T:0,mode:"free",subs:[],feed:[],dirs:[],want:0,lost:0,hurtFlash:0,kills:0,mis:[],hm:0,hmK:0,hmH:0,parkOn:new Set(),radio:1};
  P=newPlayer(W.start[0],W.start[1],Math.PI/2);P.yaw=Math.PI/2;P.by=P.yaw;popT=0;camSm=null;for(let i=0;i<6;i++)population(1);
  if(famS().st===0)startMission(0)}
// sleeping at a new time of day rebuilds the light (and the lit windows) around you
function rebuild(){const keep=P.veh,pos=[...P.p];const misOn=!!R.m;clearAll();city(famS().tod);buildStatic();builtTod=famS().tod;MAPC=null;R.parkOn=new Set();
  if(keep){CARS.push(keep)}P.p=pos;popT=0;for(let i=0;i<6;i++)population(1);if(misOn)fail(L("You slept through it","Hai dormito troppo"))}
function playerDown(){if(P.dead)return;P.dead=1;P.deadT=0;R.deadT=0;if(P.veh){const c=P.veh;P.veh=null;c.driver=null;engine(null);radioOff();P.p=[c.p[0],c.p[1]+.5,c.p[2]]}if(!P.rag)P.rag=newRag(P.p,P.by,1,[P.v[0]||0,.5,P.v[2]||0],null,.6);if(R.race)raceEnd(false,L("You were knocked out","Sei stato messo fuori combattimento"));if(R.rampage)rampEnd(false);if(R.m)fail(L("You were knocked out","Sei stato messo fuori combattimento"));if(R.job)endJob(L("You were knocked out","Sei stato messo fuori combattimento"));SND.hurt()}
function respawn(){const h=W.hosp;P.rag=null;R.slow=0;P.dead=0;P.hp=100;P.arm=0;P.p=[h[0],Y0,h[1]];P.v=[0,0,0];P.yaw=-Math.PI/2;P.by=P.yaw;P.inv=3;hospWake();R.want=0;R.lost=0;R.heat=0;R.copKills=0;R.cam=null;camSm=null;
  for(const e of ENTS)if(e.team==="cop"){e.hostile=0;e.tgt=null}for(let i=ENTS.length-1;i>=0;i--){const e=ENTS[i];if(e.k==="heli"||e.k==="tank"||(e.team==="en"&&!e.guard))ENTS.splice(i,1)}
  for(const c of CARS)if(c.cop&&c.ai&&c.ai.mode==="chase"){c.ai={mode:"park"};c.siren=0}}
function step(dt){R.T+=dt;for(let i=(R.timers||[]).length-1;i>=0;i--){const t=R.timers[i];t.t-=dt;if(t.t<=0){R.timers.splice(i,1);t.fn()}}
  if(P.dead){P.deadT+=dt;R.deadT+=dt;if(R.deadT>4)respawn()}
  stepP(dt);P.boost=Math.max(0,P.boost-dt);for(const e of ENTS)stepE(e,dt);
  for(let i=ENTS.length-1;i>=0;i--){const e=ENTS[i];if(e.gone||(e.dead&&!ET[e.k].air&&!ET[e.k].veh&&e.deadT>40)||(e.dead&&ET[e.k].air&&e.crashed&&e.deadT>8))ENTS.splice(i,1)}
  stepCars(dt);stepProj(dt);stepParts(dt);stepProps(dt);population(dt);stepWanted(dt);stepMission(dt);stepJob(dt);stepRace(dt);stepRampage(dt);stepEvents(dt);incomeTick(dt);
  if(R.cam){R.cam.t-=dt;if(R.cam.t<=0)R.cam=null}
  // golden cannoli
  const z=famS(),pp=posOf(P);for(const c of W.cannoli){if(z.can.includes(c.i))continue;if(hyp(c.x-pp[0],c.z-pp[2])<1.6&&Math.abs(c.y-pp[1])<2){z.can.push(c.i);z.coll=z.can.length;const v=payOut(payOf(300,8));SND.win();
    R.big={t:3.5,a:L(`Golden cannolo ${z.can.length}/30`,`Cannolo d'oro ${z.can.length}/30`),b:"+"+fmt(v)+" Duecks"};if(z.can.length===30){payOut(payOf(20000,400),true);R.big.b=L("All 30! The Don sends a fortune.","Tutti e 30! Il Don manda una fortuna.")}}}
  // the district name when you cross into one
  R.dT=(R.dT||0)-dt;if(R.dT<=0){R.dT=.5;const k=distAt(pp[0],pp[2]);if(k!==R.distK){if(R.distK)R.district={n:N(DN[k]),t:3};R.distK=k}}}
let HALT=0;function frame(now){raf=0;if(!isOpen)return;if(HALT){raf=requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;T+=dt;
  try{if(st==="play"&&!paused&&R){step(R.slow?dt*R.slow:dt);gqWatch(dt)}if(gl&&R&&W&&st!=="menu"&&st!=="load")render(dt);hudDraw(dt)}catch(err){console.error(err)}raf=requestAnimationFrame(frame)}
// ---------- body armour lying around: by the safehouse, the gun shop, the police, the base and the hospital ----------
function armSpots(){W.armSpots=W.icons.filter(ic=>["safe","guns","police","base","hosp"].includes(ic.k)).map(ic=>{const p=freePt(ic.x+1.5,ic.z+1.5,.4,10);return{x:p[0],z:p[1],t:0,on:null}})}
function armTick(){if(!W.armSpots||!R)return;const pp=posOf(P);for(const s of W.armSpots){if(s.on&&!PICK.includes(s.on)){s.t=s.on.got?R.T+90:0;s.on=null}
  if(s.on||R.T<s.t)continue;if(hyp(s.x-pp[0],s.z-pp[2])<90){s.on={k:"arm",x:s.x,z:s.z,y:floorAt(s.x,s.z,3),t:0,life:1e9};PICK.push(s.on)}}}
// ---------- missiles: right click (or R) from the attack helicopter and the jets; they home in on what's in your sights ----------
function mslTarget(c){const f=CAMF,o=camP;let best=null,bd=.968;const test=(obj,p,y)=>{const d=[p[0]-o[0],p[1]+y-o[1],p[2]-o[2]],l=hyp(...d);if(l<10||l>650)return;const k=(d[0]*f[0]+d[1]*f[1]+d[2]*f[2])/l;if(k>bd){bd=k;best={o:obj,y}}};
  for(const e of ENTS){if(e.dead||e.car)continue;const t=ET[e.k];if(!(t.air||t.veh||(e.hostile&&!t.calm)))continue;test(e,e.p,t.air?0:1)}
  for(const k of CARS){if(k===c||k.blown||k.dead)continue;test(k,k.p,1)}return best}
function mslStep(c,dt){const M=CM[c.m];if(c.msl==null)c.msl=M.jet?6:8;c.mcd=Math.max(0,(c.mcd||0)-dt);R.lock=c.dead?null:mslTarget(c);const want=MB[1]||K.r;
  if(want&&!c.mslK&&c.mcd<=0&&!c.dead){if(c.msl<=0){R.toast={text:M.jet?L("No missiles: land and stop to re-arm","Niente missili: atterra e fermati per ricaricare"):L("No missiles: land at the base or the carrier to re-arm","Niente missili: atterra alla base o sulla portaerei per ricaricare"),t:1.6};SND.click()}
    else{c.msl--;c.mcd=.3;c.ms=-(c.ms||1);const Fp=FR0(c.p[0],c.p[1]+(M.jet?1.3:1.6),c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),mz=mv3(Fp,c.ms*(M.jet?2.4:1.6),-.5,-1),ap=aimPoint(650),d=norm3([ap[0]-mz[0],ap[1]-mz[1],ap[2]-mz[2]]),sp=(M.jet?c.spd:hyp(c.v[0],c.v[1]))+60;
      PROJ.push({p:mz,v:d.map(v=>v*sp),team:"pl",kind:"shell",dmg:420,r:8,life:6,g:0,msl:1,sp,tgt:R.lock&&R.lock.o,ty:R.lock?R.lock.y:0});tone(520,.55,"sawtooth",.07,0,140);noise(.5,1400,1,.25);crime(1,c.p,1);
      R.toast={text:L(`Missile away! ${c.msl} left`,`Missile lanciato! Ne restano ${c.msl}`),t:1}}}
  c.mslK=want}
function mslHome(dt){for(const q of PROJ){if(!q.msl)continue;q.sp=Math.min(175,q.sp+dt*90);let d=norm3(q.v);const t=q.tgt,alive=t&&(t.blown===undefined?!t.dead:!t.blown&&!t.dead);
  if(alive){const w=[t.p[0]-q.p[0],t.p[1]+q.ty-q.p[1],t.p[2]-q.p[2]],l=hyp(...w);if(l<3.2)q.life=0;else{const n=w.map(v=>v/l),k=Math.min(1,dt*4.5);d=norm3([d[0]+(n[0]-d[0])*k,d[1]+(n[1]-d[1])*k,d[2]+(n[2]-d[2])*k])}}
  q.v=d.map(v=>v*q.sp);part(q.p,[-d[0]*5,-d[1]*5,-d[2]*5],.16,[1,.72,.3],.24,0,3,"fire")}}
// ---------- the attack helicopter: Space climbs, Shift or Ctrl comes down, W/A/S/D fly, the mouse turns; left click the gun, right click missiles ----------
function heliStep(c,dt){const M=CM[c.m],fw=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),sd=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),up=(K[" "]?1:0)-(K.shift||K.control?1:0);
  c.rot=cl((c.rot==null?0:c.rot)+(c.dead?-.35:1)*dt*.6,0,1);c.pitch=c.pitch||0;c.roll=c.roll||0;c.vy=c.vy||0;if(!c.hv)c.hv=[0,0];const lift=c.rot>=.95&&!c.dead;
  if(!c.dead&&lift)c.yaw+=cl(angD(c.yaw,P.yaw),-1.7*dt,1.7*dt);
  const f=fwdOf(c.yaw,0),r=[Math.cos(c.yaw),Math.sin(c.yaw)],air=c.fly&&lift,tv=air?[(f[0]*fw+r[0]*sd*.7)*M.top,(f[2]*fw+r[1]*sd*.7)*M.top]:[0,0],ac=Math.min(1,dt*(air?1.1:3));
  c.hv[0]=lerp(c.hv[0],tv[0],ac);c.hv[1]=lerp(c.hv[1],tv[1],ac);c.vy=lerp(c.vy,lift?up*12:(c.fly?-16:0),Math.min(1,dt*(lift?2.2:.8)));
  const lf=c.hv[0]*f[0]+c.hv[1]*f[2],ls=c.hv[0]*r[0]+c.hv[1]*r[1];c.pitch=lerp(c.pitch,-cl(lf/M.top,-1,1)*.3,Math.min(1,dt*3));c.roll=lerp(c.roll,-cl(ls/M.top,-1,1)*.32,Math.min(1,dt*3));
  const nx=c.p[0]+c.hv[0]*dt,nz=c.p[2]+c.hv[1]*dt,ny=c.p[1]+c.vy*dt;
  if(solidAt(nx,ny+1.6,nz)||solidAt(nx+f[0]*4.5,ny+1.4,nz+f[2]*4.5)||solidAt(nx-f[0]*6,ny+1.8,nz-f[2]*6)){const sp=hyp(c.hv[0],c.hv[1]);if(sp>16){hurtCar(c,sp*7,"x");shake(.5);SND.thud()}c.hv=[-c.hv[0]*.3,-c.hv[1]*.3]}
  else{c.p[0]=nx;c.p[2]=nz}
  const lim=1100;if(Math.abs(c.p[0])>lim||Math.abs(c.p[2])>lim){c.hv=[-c.p[0]*.05,-c.p[2]*.05];if(!R.edgeT||R.edgeT<R.T){R.edgeT=R.T+4;R.toast={text:L("Turning back to the city","Si torna verso la città"),t:2}}}
  const fl=floorAt(c.p[0],c.p[2],c.p[1]+1),sea=inSea(c.p[0],c.p[2])&&fl<1,fy=sea?-.05:fl;c.p[1]=Math.min(420,ny);
  if(c.p[1]<=fy){c.p[1]=fy;if(c.fly){if(c.vy<-10||sea||c.dead){planeCrash(c);vehTail(c,dt);return}c.fly=0;shake(.2);SND.thud()}c.vy=Math.max(0,c.vy);c.hv[0]*=1-Math.min(1,dt*5);c.hv[1]*=1-Math.min(1,dt*5)}
  else if(c.p[1]>fy+.5)c.fly=1;
  c.spd=hyp(c.hv[0],c.hv[1]);c.v=[c.hv[0],c.hv[1]];c.thr=c.rot;engineSet(.15+c.rot*.45+Math.abs(up)*.15+c.spd/M.top*.25);
  // re-arm on the ground at the base or on the carrier deck
  if(!c.fly&&c.spd<2&&((c.p[0]>205&&c.p[0]<270&&c.p[2]>-100&&c.p[2]<130)||(c.p[1]>8&&inSea(c.p[0],c.p[2])))&&c.msl!=null&&c.msl<8){c.msl=8;R.toast={text:L("Re-armed: 8 missiles","Ricaricato: 8 missili"),t:1.4}}
  // the chin gun follows where you look
  c.gcd=Math.max(0,(c.gcd||0)-dt);if(MB[0]&&c.gcd<=0&&!c.dead&&lift){c.gcd=.075;const Fp=FR0(c.p[0],c.p[1]+1.6,c.p[2],rot(c.yaw,c.pitch,c.roll)),mz=mv3(Fp,0,-1,-3.7),ap=aimPoint(450),dir=norm3([ap[0]-mz[0],ap[1]-mz[1],ap[2]-mz[2]]);
    const hit=shoot(mz,dir,24,"pl",450);PROJ.push({p:[...mz],v:dir.map(v=>v*300),team:"fx",kind:"tr",life:Math.min(.4,hit/300),c:[1,.85,.5]});SND.shot("sm");LTX.push({p:mz,r:5,c:[2.6,1.6,.6],t:.04});crime(1,c.p,1)}
  mslStep(c,dt);vehTail(c,dt)}
function heliHud(g,w,h,cx,cy,font,txt,c){const alt=Math.max(0,Math.round(c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+1))),x0=w-232,y0=h-176;g.fillStyle="rgba(0,0,0,.4)";g.fillRect(x0,y0,212,80);
  font(22,800);txt(alt+" m",x0+100,y0+30,"#fff","right");font(11);txt("ALT",x0+106,y0+30,"#d8cfbd","left");txt(L("ROTOR","ROTORE"),x0+12,y0+52,"#d8cfbd","left");g.fillStyle="#333";g.fillRect(x0+80,y0+43,118,9);
  g.fillStyle=(c.rot||0)>=.95?"#5ad06a":"#ffcf3a";g.fillRect(x0+80,y0+43,118*(c.rot||0),9);txt("🚀 ×"+(c.msl==null?8:c.msl),x0+12,y0+72,"#fff","left");
  g.strokeStyle="rgba(255,255,255,.85)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,10,0,TAU);g.moveTo(cx-22,cy);g.lineTo(cx-12,cy);g.moveTo(cx+12,cy);g.lineTo(cx+22,cy);g.stroke();
  font(13);if((c.rot||0)<.95)txt(L("Rotor spinning up…","Il rotore si avvia…"),cx,h-120,"#ffe9a0");else if(!c.fly)txt(L("Space: lift off · Shift/Ctrl: down · W/A/S/D: fly · mouse: turn · right click or R: missiles","Spazio: decolla · Shift/Ctrl: scendi · W/A/S/D: vola · mouse: gira · destro o R: missili"),cx,h-120,"#ffe9a0")}
function drawHeliC(c){const F=FR0(c.p[0],c.p[1]+1.6,c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),col=c.blown?[.12,.11,.1]:c.col,dk=[.12,.13,.12],gl=[.2,.28,.36],me=c===P.veh;MT=17;
  bx(F,0,0,-.4,.75,.8,2.1,col);bx(F,0,-.12,-2.85,.5,.55,.55,col);bx(F,0,.1,-3.55,.3,.3,.25,shade(col,.9));MT=7;bx(F,0,.38,-2.1,.58,.42,.75,gl);bx(F,0,.62,-.95,.56,.42,.55,gl);MT=17;
  cyl(sub(F,0,.25,3.4,rot(0,Math.PI/2)),0,0,0,.34,2.5,col,0,8,.17);bx(F,0,.95,5.7,.07,.85,.45,col);bx(F,0,.3,5.5,1.05,.05,.32,col);
  for(const s of[-1,1]){bx(F,s*1.3,-.1,-.3,.55,.07,.42,col);MT=4;const n=Math.min(4,Math.max(0,Math.ceil(((c.msl==null?8:c.msl)-(s>0?0:1))/2)));
    cyl(sub(F,s*1.65,-.38,-.3,rot(0,Math.PI/2)),0,0,0,.19,.65,dk,0,8);    for(let k=0;k<n;k++){const x=s*(.95+(k%2)*.3),y=-.33-Math.floor(k/2)*.2;MT=4;cyl(sub(F,x,y,-.35,rot(0,Math.PI/2)),0,0,0,.07,.75,[.85,.85,.82],0,6);MT=17;cyl(sub(F,x,y,-1.15,rot(0,Math.PI/2)),0,0,0,.002,.1,[.85,.2,.15],0,6,.07)}MT=17}
  MT=4;bx(F,0,-.85,-3.1,.13,.13,.2,dk);cyl(sub(F,0,-.9,-3.55,rot(0,Math.PI/2)),0,0,0,.045,.42,dk,0,6);
  for(const s of[-1,1]){bx(F,s*.8,-1.2,-.5,.05,.05,1.9,dk);for(const z of[-1.2,.5])bx(F,s*.8,-.98,z,.04,.22,.04,dk)}
  const a=(R?R.T:0)*32*(c.rot||0);bx(F,0,.95,-.4,.22,.18,.22,dk);if(!c.blown){for(const k of[0,1])bx(sub(F,0,1.18,-.4,rot(a+k*Math.PI/2)),0,0,0,.17,.025,6,dk);bx(sub(F,.13,.95,5.75,rot(0,a*1.4,Math.PI/2)),0,0,0,.05,.02,.85,dk)}
  MT=0;for(let k=0;k<3;k++)bx(F,.08,.95,5.45+k*.18,.004,.5,.09,[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]][k]);
  if(me&&!FP()){const L_=myLook();MT=11;bx(F,0,.55,-1.95,.14,.16,.14,L_[2]);MT=4;bx(F,0,.68,-1.95,.16,.08,.16,[.2,.24,.2]);MT=0}
  MT=7;const fl=Math.floor((R?R.T:0)*2)%2;bx(F,-.78,0,-.4,.05,.05,.05,[1,.15,.1],fl?2.5:.3);bx(F,.78,0,-.4,.05,.05,.05,[.2,1,.3],fl?.3:2.5);MT=0;
  if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+1.8,c.p[2],2.4,[1,.5,.15],1.2)}
// the jet: a delta wing, twin tails, missiles under the wings and an afterburner
function drawJet(c){const F=FR0(c.p[0],c.p[1]+1.3,c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),col=c.blown?[.12,.11,.1]:c.col,dk=[.12,.12,.13],me=c===P.veh,thr=c.thr||0;MT=17;
  cyl(sub(F,0,0,0,rot(0,Math.PI/2)),0,0,0,.72,4.8,col,0,12,.6);cyl(sub(F,0,0,-6.1,rot(0,Math.PI/2)),0,0,0,.04,1.35,col,0,12,.72);
  for(const s of[-1,1])bx(F,s*.95,-.12,-1.2,.32,.42,1.4,shade(col,.85));
  bx(F,0,-.12,1.9,4.7,.07,1.4,col);bx(F,0,-.12,.2,3.3,.07,.55,col);bx(F,0,-.12,-1,2,.07,.6,col);bx(F,0,-.12,-2.1,1.2,.07,.5,col);
  for(const s of[-1,1])bx(sub(F,s*1,1.05,3.9,rot(0,0,-s*.3)),0,0,0,.06,1.05,.85,col);bx(F,0,-.08,4.6,2.7,.05,.55,col);
  MT=7;bx(F,0,.68,-3.2,.42,.32,1.25,[.25,.35,.45]);MT=4;cyl(sub(F,0,0,4.95,rot(0,Math.PI/2)),0,0,0,.62,.3,dk,0,12,.55);
  MT=0;for(let k=0;k<3;k++)bx(sub(F,1,1.4,4.1,rot(0,0,-.3)),.065,0,-.25+k*.25,.004,.5,.12,[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]][k]);
  for(const s of[-1,1])for(let k=0;k<3;k++)bx(F,s*3,-.04+k*.002,1.8,.5-k*.15,.005,.5-k*.15,[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]][k]);
  // missiles left, three a side, and bombs on the belly
  const n=c.msl==null?6:c.msl;MT=4;for(let k=0;k<6;k++){if(k>=n)continue;const s=k%2?1:-1,x=s*(1.6+Math.floor(k/2)*1);cyl(sub(F,x,-.42,1.1,rot(0,Math.PI/2)),0,0,0,.09,1.15,[.88,.88,.86],0,6);MT=17;cyl(sub(F,x,-.42,-.15,rot(0,Math.PI/2)),0,0,0,.002,.12,[.85,.2,.15],0,6,.09);MT=4;bx(F,x,-.25,1.1,.02,.08,.5,dk)}
  const nb=c.bombs==null?8:c.bombs;for(let k=0;k<Math.min(2,nb);k++){MT=4;cyl(sub(F,(k?.45:-.45),-.85,.2,rot(0,Math.PI/2)),0,0,0,.2,.8,[.3,.32,.28],0,8)}
  if(!c.fly||c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+1)<6){MT=4;for(const s of[-1,1]){bx(F,s*1.4,-.75,.9,.04,.55,.04,dk);cyl(sub(F,s*1.4,-1.18,.9,rot(0,0,Math.PI/2)),0,0,0,.24,.1,dk,0,10)}bx(F,0,-.65,-4.2,.04,.5,.04,dk);cyl(sub(F,0,-1.12,-4.2,rot(0,0,Math.PI/2)),0,0,0,.18,.08,dk,0,8)}
  if(me&&!FP()){const L_=myLook();MT=11;bx(F,0,.78,-3.15,.14,.16,.14,L_[2]);MT=4;bx(F,0,.9,-3.15,.16,.08,.16,[.85,.85,.85]);MT=0}
  MT=0;if(thr>.05&&!c.blown){const e=mv3(F,0,0,5.3);glow(...e,.9+thr*1.2,[1,.55,.2],1.5+thr*2);if(thr>.6)glow(...mv3(F,0,0,6.6),.7+thr,[1,.8,.5],1.2)}
  if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+1.5,c.p[2],2,[1,.5,.15],1.2)}
// ---------- glowing pixel letters for signs ----------
const PXF={H:"101101111101101",P:"110101110100100",Z:"111001010100111",F:"111100110100100",G:"111100101101111",W:"101101111111101",X:"101101010101101",Y:"101101010010010",C:"111100100100111",L:"100100100100111",U:"101101101101111",B:"110101110101110",R:"110101110101101",O:"111101101101111",S:"111100111001111",A:"010101111101101",M:"101111111101101",E:"111100110100111",D:"110101101101110",K:"101101110101101",N:"110101101101101",V:"101101101101010",I:"111010010010111",T:"111010010010010"," ":"000000000000000"};
// along x, on a wall facing -z (f=0, read from outside to the north) or +z (f=1)
function neonText(str,xc,y0,z,f,px,col,e=2.2){const wid=str.length*4-1;withM(7,()=>{for(let i=0;i<str.length;i++){const g=PXF[str[i]]||PXF[" "];for(let r=0;r<5;r++)for(let k=0;k<3;k++){if(g[r*3+k]!=="1")continue;const col_=i*4+k,x=f===0?xc+wid*px/2-(col_+1)*px:xc-wid*px/2+col_*px,y=y0+(4-r)*px;
  D(x+px*.08,f===0?z-.12:z,x+px*.92,f===0?z:z+.12,px*.84,col,y,e,7)}}})}
// ---------- Club Rosso, now the best night out on the island ----------
function clubMore2(){const Y=Y0;
  // OUTSIDE: a canopy, the red carpet, a queue behind velvet ropes, bouncers, photographers and a crowd, supercars at the kerb
  neonText("CLUB ROSSO",76,Y+6.15,50.48,0,.42,"#ff2a5a",2.6);
  withM(4,()=>{D(72.4,47.3,79.6,50.48,.32,"#141418",Y+3.5);for(const x of[72.7,79.3])D(x-.07,47.45,x+.07,47.6,3.5,"#d8b04a",Y)});withM(7,()=>{D(72.4,47.25,79.6,47.35,.14,"#ffd84a",Y+3.55,1.6,7);D(72.4,47.3,72.5,50.48,.14,"#ffd84a",Y+3.55,1.6,7);D(79.5,47.3,79.6,50.48,.14,"#ffd84a",Y+3.55,1.6,7)});
  neonText("ROSSO",76,Y+3.95,47.3,0,.16,"#ffffff",2);
  for(let k=0;k<12;k++)GL(72.6+k*.62,Y+3.45,47.32,.18,"#ffe8a0",1.4);
  withM(12,()=>D(74.6,47.02,77.4,50.46,.012,"#a8102a",Y));withM(4,()=>{for(const x of[74.5,77.5])D(x-.03,47.05,x+.03,50.45,.03,"#d8b04a",Y)});
  withM(4,()=>{for(let x=62.4;x<=74.2;x+=1.7){D(x-.05,48.35,x+.05,48.45,.92,"#d8b04a",Y);D(x-.09,48.31,x+.09,48.49,.08,"#d8b04a",Y+.9)}});withM(12,()=>D(62.4,48.37,74.2,48.43,.07,"#a8102a",Y+.74));
  for(let k=0;k<10;k++){const x=63+k*1.15+sr.r()*.25;npc(k%4===2?"dancer2":"guest",x,49.4,Math.PI/2+rr(-.4,.4),{look:"dancer"})}
  npc("bouncer",73.6,49.7,0,{look:"bouncer"});npc("bouncer",78.4,49.7,0,{look:"bouncer"});
  for(const[x,z]of[[70.2,47.4],[71.4,47.2],[81.2,47.5]])npc("guest",x,z,Math.atan2(76-x,-(49-z)),{pap:1});
  for(const[x,z,k]of[[82.6,48.9,"dancer2"],[83.5,49.6,"guest"],[86.3,48.6,"guest"],[87.4,49.4,"dancer2"],[88.6,48.5,"guest"],[90.2,49.5,"dancer2"],[61.2,47.8,"guest"],[62,47.4,"guest"]])npc(k,x,z,rr(0,TAU),{look:"dancer"});
  for(const x of[84.9,91.2])cpalm(x,50,1);for(const x of[84.9,91.2])for(let k=0;k<8;k++)GL(x+Math.cos(k*.8)*.3,Y+.6+k*.5,50+Math.sin(k*.8)*.3,.14,k%2?"#ff6ab0":"#ffe8a0",1.6);
  withM(4,()=>{D(80.4,47.4,81,48,1.05,"#1a1a1e",Y);D(80.35,47.35,81.05,48.05,.05,"#d8b04a",Y+1.05)});
  LT(66,Y+1.2,48.2,9,"#ff3a8a");LT(86,Y+1.2,48.2,9,"#3a8aff");LT(76,Y+3,48.3,9,"#ffd8a0");
  W.park=W.park.filter(q=>!(q.z>43&&q.z<48&&q.x>58&&q.x<94));for(const[x,m,cc]of[[64,"tempesta","#ffcc00"],[70.6,"diavolo","#c9252b"],[83,"fulmine","#f4f4f0"],[89.6,"limo","#1a1a1e"]])W.park.push({x,z:45.6,yaw:Math.PI,veh:m,col:cc});
  // INSIDE: a dark starry ceiling, neon on the walls, go-go podiums, a packed dance floor, people at the bar, the booths and the VIP
  withM(12,()=>D(60.4,50.9,91.6,73.6,.04,"#0c0812",Y+5.28));
  withM(7,()=>{D(60.42,58.4,60.48,69.8,.07,"#ff2a8a",Y+3.6,2,7);D(60.42,58.4,60.48,69.8,.07,"#3a8aff",Y+2.9,2,7);D(68,50.88,78,50.94,.07,"#3affc8",Y+2.6,2,7);D(60.4,73.56,66.3,73.62,.07,"#9a3aff",Y+3.4,2,7);D(79.7,73.56,91.6,73.62,.07,"#9a3aff",Y+3.4,2,7)});
  neonText("AMORE",73,Y+3.1,50.94,1,.28,"#ff4a9a",2.4);
  for(const[x,z]of[[64.6,59.4],[81.3,62.5]]){withM(3,()=>B(x-.8,z-.8,x+.8,z+.8,.9,"#121216",Y));withM(7,()=>{D(x-.84,z-.84,x+.84,z+.84,.07,"#ff3a8a",Y+.88,2,7);D(x-.06,z-.06,x+.06,z+.06,4.4,"#c8c8cc",Y+.9,0,4)});npc("dancer",x,z,x<70?Math.PI/2:-Math.PI/2,{look:"dancer",py:Y+.9})}
  for(let a=0;a<6;a++)for(let b=0;b<5;b++){if(sr.r()<.15)continue;const x=67.2+a*2+sr.r()*.8,z=57.6+b*2.3+sr.r()*.8;npc((a+b)%2?"dancer2":"dancer",x,z,Math.atan2(73-x,-(72-z))+rr(-.7,.7),{look:"dancer"})}
  for(let k=0;k<6;k++)npc(k%3===1?"dancer2":"guest",83.8,54.6+k*2.7,Math.PI/2,{look:"dancer"});npc("clerk",88.6,56,-Math.PI/2,{look:"suit"});npc("clerk",88.6,66.5,-Math.PI/2,{look:"suit"});
  for(const[x,z,a,k]of[[61.95,54.5,Math.PI/2,"guest"],[65.3,54.5,-Math.PI/2,"dancer2"],[63.6,56.5,0,"guest"],[63.6,52.5,Math.PI,"dancer2"]])npc(k,x,z,a,{look:"dancer"});
  for(const z of[61.75,66.75,71.75])npc("guest",65.4,z,-Math.PI/2,{look:"dancer"});
  // a champagne tower on the VIP table
  withM(7,()=>{for(let t=0;t<3;t++){const r=.22-t*.07;D(63.6-r,54.5-r,63.6+r,54.5+r,.12,"#ffe08a",Y+.88+t*.12,.9,7)}});
}
const CLUBF=[];
function clubFX2(){if(!R||!inClub(camP))return;const t=R.T,bt=t*124/60,bn=Math.floor(bt),pulse=Math.pow(1-bt%1,3);
  // the starry ceiling
  for(let i=0;i<70;i++){const x=61+((i*37.3)%30),z=51.5+((i*23.7)%21.6),v=.5+.5*Math.sin(t*2.2+i*1.7);glow(x,Y0+5.22,z,.07+v*.05,i%4?[1,.95,.85]:CLUBC[i%5],.8+v*1.6)}
  // the podiums glow on the beat
  for(const[x,z]of[[64.6,59.4],[81.3,62.5]])glow(x,Y0+.95,z,1.3,CLUBC[bn%5],.5+pulse*1.2);
  // every 32 beats: the drop, with confetti, CO2 jets and sparklers on the stage
  const drop=Math.floor(bt/32);if(drop!==R.clubDrop){R.clubDrop=drop;if(bt%32<1){for(let i=0;i<140;i++)part([rr(66,79),Y0+5.1,rr(56.5,69)],[rr(-.6,.6),rr(-1.4,-.4),rr(-.6,.6)],rr(3,5),CLUBC[i%5].map(v=>Math.min(1,v+.15)),.05,.6,.6,"conf");R.co2=1.6}}
  if(R.co2>0){R.co2-=1/60;for(const x of[67.5,78.5])for(let k=0;k<2;k++)part([x,Y0+.5,70.6],[rr(-.4,.4),rr(7,10),rr(-.4,.4)],rr(.5,.8),[.92,.94,1],rr(.4,.7),-1,0,"smoke")}
  if(bt%16<4)for(const x of[66.8,79.2])for(let k=0;k<2;k++)part([x,Y0+.5,70.3],[rr(-.5,.5),rr(4,6),rr(-.5,.5)],.6,[1,.85,.4],.04,9,3,"spark");
  // sparklers in the champagne
  for(let k=0;k<3;k++)glow(63.6+rr(-.1,.1),Y0+1.4+rr(0,.4),54.5+rr(-.1,.1),.12,[1,.9,.6],3)}
function clubOutFX(){if(!R)return;const dc=hyp(camP[0]-76,camP[2]-50);if(dc>220||inClub(camP))return;const t=R.T,bt=t*124/60,bn=Math.floor(bt),pulse=Math.pow(1-bt%1,3);MT=7;
  // chasing neon strips up the front
  for(let k=0;k<12;k++){const x=61.4+k*2.75;if(x>72&&x<80)continue;bx(FR0(x,Y0+2.9,50.4,ID),0,0,0,.07,2.75,.05,CLUBC[(k+bn)%5],1.4+pulse*1.4)}
  // bulbs round the canopy chase too
  for(let k=0;k<12;k++)if((k+bn)%3===0)glow(72.6+k*.62,Y0+3.45,47.32,.35,[1,.85,.5],1.6);
  // searchlights from the roof
  const nt=W.night?1:.35;for(const[x,ph]of[[63,0],[89,2.1]]){const a=t*.45+ph,tx=x+Math.sin(a)*60,tz=10+Math.cos(a*.7)*60;streak([x,Y0+9.4,62],[tx,Y0+140,tz],[.9,.9,1],.5,.6*nt);glow(x,Y0+9.4,62,.8,[1,1,.95],1.5*nt)}
  if(W.night&&Math.floor(bt/4)%2)for(let i=0;i<5;i++){const a=-.8+i*.4+Math.sin(t)*.2;streak([76,Y0+9.4,62],[76+Math.sin(a)*90,Y0+120,62-Math.cos(a)*90],[.3,1,.4],.05,1.4)}
  // the photographers' flashes
  if(Math.random()<.04){const[x,z]=pick([[70.2,47.4],[71.4,47.2],[81.2,47.5]]);LTX.push({p:[x,Y0+1.7,z],r:6,c:[3,3,3],t:.06});glow(x,Y0+1.7,z,.9,[1,1,1],4)}
  MT=0}
// ---------- the bigger island: country roads, a village, vineyards, fields, a petrol station, forests and wind turbines ----------
function bigLand(){const lit_=W.night,rd=(x0,z0,x1,z1)=>{withM(19,()=>D(Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1),.02,"#38383c",Y0));
    const along=Math.abs(z1-z0)>Math.abs(x1-x0),a0=along?Math.min(z0,z1):Math.min(x0,x1),a1=along?Math.max(z0,z1):Math.max(x0,x1),m=along?(x0+x1)/2:(z0+z1)/2;for(let u=a0+2;u<a1-3;u+=8){if(along)FL(m-.09,u,m+.09,u+4,Y0+.025,"#e8e4d8");else FL(u,m-.09,u+4,m+.09,Y0+.025,"#e8e4d8")}};
  // the ring road: out east from the north street, down the east coast, back along the shore; and up into the mountains
  rd(207,-205,475,-195);rd(465,-335,475,185);rd(275,180,475,190);rd(-205,-335,475,-325);rd(-205,-335,-195,-207);
  for(const[x,z,y]of[[300,-196.6,Math.PI/2],[352,-203.4,-Math.PI/2],[466.6,-60,0],[473.4,120,Math.PI],[380,186.6,Math.PI/2],[100,-326.6,Math.PI/2],[-120,-333.4,-Math.PI/2],[466.6,-260,0]])W.park.push({x,z,yaw:y});
  // San Dueckino: a hill village round a piazza with a church
  const vx=395,vz=-80;withM(13,()=>D(vx-14,vz-12,vx+14,vz+12,.03,"#d8c8a0",Y0));withM(5,()=>{D(vx-1.6,vz-1.6,vx+1.6,vz+1.6,.6,"#c8c0b0",Y0);D(vx-.3,vz-.3,vx+.3,vz+.3,1.8,"#c8c0b0",Y0+.6)});
  withM(6,()=>D(vx-1.3,vz-1.3,vx+1.3,vz+1.3,.05,"#5a8aa8",Y0+.58));
  const HS=[[-30,-26,12,10],[-14,-28,10,9],[2,-27,11,10],[18,-26,10,9],[-32,-8,10,12],[24,-10,12,11],[-30,14,11,10],[-14,18,10,9],[4,17,11,10],[22,15,10,11],[-46,-20,9,10],[38,4,10,9],[-46,6,9,10],[40,-24,9,9]];
  for(const[dx,dz,w,d]of HS){const x=vx+dx,z=vz+dz;house(x,z,x+w,z+d,5+sr.r()*4,sp(OLDC),lit_,sp(ROOFC))}
  withM(2,()=>{B(vx+28,vz+26,vx+40,vz+44,9,"#e8dcc4",Y0);B(vx+29,vz+26,vx+33,vz+30,22,"#e8dcc4",Y0)});withM(14,()=>D(vx+28.6,vz+25.6,vx+33.4,vz+30.4,.4,"#b8553a",Y0+22));withM(4,()=>D(vx+30.6,vz+27.6,vx+31.4,vz+28.4,2.2,"#c8a040",Y0+22.4));
  withM(7,()=>D(vx+30,vz+25.9,vx+32,vz+26,1.6,lit_?"#ffd89a":"#3a4450",Y0+17,lit_?.8:0,7));
  for(let k=0;k<6;k++)npc("guest",vx+rr(-9,9),vz+rr(-8,8),rr(0,TAU));npc("nonna",vx+3,vz+2,1,{look:"nonna"});
  for(let k=0;k<14;k++){const a=k/14*TAU;cpalm(vx+Math.cos(a)*55,vz+Math.sin(a)*48,.9)}
  W.icons.push({x:vx,z:vz,k:"vill",n:["San Dueckino","San Dueckino"]});
  // vineyards on the slopes north of the village
  withM(20,()=>D(295,-318,455,-232,.02,"#7a8a4a",Y0));withM(8,()=>{for(let z=-315;z<-235;z+=3)D(298,z,452,z+.9,1.1,z%2?"#4f7a34":"#5a8a3a",Y0)});withM(3,()=>{for(let z=-315;z<-235;z+=3)for(let x=300;x<452;x+=12)D(x-.05,z+.4,x+.05,z+.5,1.4,"#6a4a2a",Y0)});
  // a farm with a barn and a silo, and wheat fields
  for(const[x0,z0,x1,z1,cc]of[[285,20,355,170,"#d8b85a"],[380,60,455,170,"#c8a84a"],[285,-180,350,-110,"#a8b860"],[300,-60,350,0,"#d8b85a"]])FL(x0,z0,x1,z1,Y0+.01,cc,20);
  house(360,10,374,22,6,"#e8d4b0",lit_,"#9b4a2c");withM(2,()=>{B(378,8,392,26,7,"#8a2a1e",Y0);D(377.6,7.6,392.4,26.4,.4,"#5a5a5a",Y0+7)});withM(4,()=>{B(395,10,399,14,14,"#c8c8cc",Y0);D(394.8,9.8,399.2,14.2,.6,"#a8a8b0",Y0+14)});
  for(let k=0;k<8;k++)crate(385+rr(-3,3),30+rr(0,4),1.1,"#d8c070",Y0);
  // a petrol station on the east road
  withM(4,()=>{D(318,-214,342,-206,.4,"#f4f4f0",Y0+5);for(const x of[320,330,340])D(x-.2,-210.2,x+.2,-209.8,5,"#c9252b",Y0)});withM(7,()=>D(318,-214.05,342,-213.95,.4,"#ffcf3a",Y0+5,1.2,7));
  withM(2,()=>{B(322,-226,338,-218,4,"#e8e4dc",Y0);D(321.8,-226.2,338.2,-217.8,.3,"#c9252b",Y0+4)});for(const x of[324,330,336])withM(4,()=>{B(x-.4,-210.6,x+.4,-209.4,1.6,"#2a5a9a",Y0)});
  // wind turbines along the east ridge
  for(let k=0;k<6;k++){const x=455,z=-160+k*55;withM(4,()=>{B(x-.6,z-.6,x+.6,z+.6,32,"#f2f2f0",Y0);D(x-1,z-1.6,x+1,z+1,2,"#f2f2f0",Y0+32)});W.turb=W.turb||[];W.turb.push([x,Y0+33,z-1.7,k])}
  // forests in the north and on the hills
  for(let k=0;k<160;k++){const x=lerp(-220,470,sr.r()),z=lerp(-470,-345,sr.r());if(x>-170&&x<225)continue;rt(sr.r()<.3?ccyp:ctree,x,z,1+sr.r()*.6,4)}
  for(let k=0;k<70;k++){const x=lerp(-230,460,sr.r()),z=lerp(-318,-280,sr.r());if(x>290&&x<460)continue;rt(sr.r()<.5?ccyp:ctree,x,z,1+sr.r()*.5,4)}
  for(let k=0;k<70;k++){const x=lerp(282,458,sr.r()),z=lerp(-190,175,sr.r());if(Math.abs(x-vx)<70&&Math.abs(z-vz)<62)continue;if(x>280&&x<360&&z>15&&z<175)continue;if(x>375&&x<460&&z>5&&z<175)continue;rt(ctree,x,z,1+sr.r()*.5,4)}
}
function turbFX(){if(!W.turb)return;MT=4;for(const[x,y,z,k]of W.turb){if(hyp(x-camP[0],z-camP[2])>500)continue;const a=(R?R.T:0)*1.2+k;for(let b=0;b<3;b++)bx(sub(FR0(x,y,z,ID),0,0,0,rot(0,0,a+b*TAU/3)),0,6.5,0,.35,6.5,.1,[.95,.95,.94])}MT=0}
// ---------- the Dueck aircraft carrier, out at sea south of the port ----------
const CARRIER={x0:-60,x1:200,z0:330,z1:372,deck:14};
const CATX=196,CATZ=351;function onDeck(x,z){const C=CARRIER;return x>C.x0-26&&x<C.x1+4&&z>C.z0&&z<C.z1}
function carrier(){const{x0,x1,z0,z1,deck}=CARRIER,zc=(z0+z1)/2,lit_=W.night;
  withM(4,()=>{B(x0,z0+2,x1,z1-2,deck-.4+1,"#5a6068",-1);B(x0-14,z0+7,x0,z1-7,deck-.4+1,"#5a6068",-1);B(x0-26,z0+13,x0-14,z1-13,deck-.4+1,"#5a6068",-1)});
  withM(19,()=>{B(x0-26,z0+13,x0-14,z1-13,.4,"#3a3c40",deck-.4);B(x0-14,z0+7,x0,z1-7,.4,"#3a3c40",deck-.4);B(x0,z0,x1+4,z1,.4,"#3a3c40",deck-.4)});
  // markings: the centre line, the landing area, catapults, arrestor wires
  FL(x0-20,zc-.15,x1,zc+.15,deck+.01,"#f4f2ea",0);for(let x=x0-18;x<x1;x+=10)FL(x,zc-6.15,x+5,zc-5.85,deck+.01,"#ffd84a",0);
  for(const z of[z0+6,z1-6])FL(60,z-.15,x1,z+.15,deck+.01,"#f4f2ea",0);for(let x=165;x<=190;x+=6)FL(x-.08,zc-10,x+.08,zc+10,deck+.015,"#8a8a8a",0);
  for(const z of[zc-6,zc+6])FL(x0-20,z-.4,x0+60,z+.4,deck+.012,"#58585c",0);
  // the island: bridge, mast, radar
  withM(4,()=>{B(110,z1-9,140,z1-1,10,"#6a7078",deck);B(115,z1-8,136,z1-2,5,"#6a7078",deck+10);D(124.6,z1-5.4,125.4,z1-4.6,10,"#8a8a8a",deck+15)});
  withM(7,()=>{D(114.9,z1-8.05,136.1,z1-7.95,1.4,lit_?"#ffe2a8":"#2a3a4a",deck+12.2,lit_?.7:0,7);D(109.9,z1-9.05,140.1,z1-8.95,1,lit_?"#ffe2a8":"#2a3a4a",deck+6,lit_?.5:0,7)});
  for(let x=x0;x<x1;x+=12)for(const z of[z0+.3,z1-.3])GL(x,deck+.2,z,.2,"#ffd84a",lit_?2:.5);
  LT(80,deck+8,zc,30,"#ffe8c8");LT(10,deck+8,zc,30,"#ffe8c8");LT(150,deck+8,zc,30,"#ffe8c8");
  // jets lined up at the stern facing the bow, a helicopter by the island, and the deck crew
  for(const[x,z]of[[180,z0+7],[160,z0+7],[140,z0+7],[180,z1-8]])W.park.push({x,z,yaw:-Math.PI/2,veh:"jet",col:"#8a929a",mil:1,py:deck});
  W.park.push({x:95,z:z1-8,yaw:-Math.PI/2,veh:"heli",col:"#5a6068",mil:1,py:deck});
  for(const[x,z]of[[170,z0+15],[150,zc+8],[100,z0+4],[40,zc+9],[0,zc-9],[120,z0+15],[196,zc+7],[60,z1-6]])npc("crew",x,z,rr(0,TAU),{look:"army",py:deck});
  W.icons.push({x:70,z:zc,k:"carrier",n:["Portaerei Dueck","Portaerei Dueck"]})}
function carrierFX(){turbFX();if(!R)return;const d=hyp(camP[0]-120,camP[2]-351);if(d>900)return;MT=4;const a=R.T*1.6,F=FR0(125,CARRIER.deck+25.2,367,rot(a));bx(F,0,0,0,2.2,.5,.12,[.75,.78,.8]);bx(F,0,-.3,0,.12,.3,.12,[.5,.5,.5]);MT=0;
  if(W.night||Math.floor(R.T*1.5)%2)glow(125,CARRIER.deck+25.8,367,.5,[1,.15,.1],2.5)}

// ---------- more kinds of people on the street, and dogs ----------
const LOOKX={busker:s=>["#8a2a2a","#2a2a2e",s,"#e8c040","fedora"],painter:s=>["#f0ece2","#3a3a40",s,"#c9252b","beret"],fisher:s=>["#3a5a3a","#3a3a40",s,"#e8c040","straw"],gelataio:s=>["#f4f4f4","#ff8ab8",s,"#ff8ab8","cap"]};
const ARCH=[["plain",28],["tourist",9],["jog",6],["biz",9],["elder",7],["kid",6],["priest",2],["student",7],["artist",3],["shop",7],["walker",11],["phone",5]],ARCHW=ARCH.reduce((a,b)=>a+b[1],0);
function civArch(e){let a=e.arch;if(!a){let r=Math.random()*ARCHW;for(const[k,w]of ARCH){r-=w;if(r<=0){a=k;break}}a=a||"plain"}e.arch=a;const s=pick(SKIN);
  const set=(top,leg,acc,hat)=>{e.lc=[top,leg,s,acc,hat].map(hx)};
  if(a==="tourist"){set(pick(["#ff6a3a","#2ac8c8","#ffd84a","#e85a9a","#7ad84a"]),pick(["#d8c8a0","#e8dcc0","#6a8ab8"]),"#c9252b","straw");e.prop="camera";e.spdM=.8}
  else if(a==="jog"){set(pick(["#ff3a6a","#3aa8ff","#f4f4f4","#2affa0","#ffb02a"]),pick(["#1a1a1e","#2a2a3a"]),pick(["#f4f4f4","#ff3a6a","#3aa8ff"]),pick(["band","cap","band"]));e.spdM=2.6}
  else if(a==="biz"){set(pick(["#2a2a32","#3a3e48","#1e2a44","#4a4038"]),"#2a2a32","#e8e8e8",pick(["hair","none","none"]));e.prop="case";e.spdM=1.25;e.tie=hx(pick(["#c9252b","#2a5aa8","#d8b040"]))}
  else if(a==="elder"){set(pick(["#6a5a4a","#4a4a52","#8a7a6a","#2a2a32"]),pick(["#3a3a40","#5a4a3a"]),"#d8d8d8",pick(["flat","bun","bald"]));e.prop="cane";e.spdM=.55}
  else if(a==="kid"){set(pick(["#ff3a3a","#3a8aff","#ffd84a","#3ac85a","#ff8ad8"]),pick(["#2a3a5a","#d8d0c0","#3a3a40"]),pick(["#ff3a3a","#3a8aff","#ffd84a"]),pick(["hair","cap","none"]));e.sc=.66;e.prop=Math.random()<.5?"gelato":"balloon";e.bcol=hx(pick(["#ff3a3a","#3a8aff","#ffd84a","#ff8ad8","#3ac85a"]));e.spdM=1.15}
  else if(a==="priest"){set("#141418","#141418","#f4f4f4","none");e.collar=1;e.prop="book";e.spdM=.8}
  else if(a==="student"){set(pick(["#4a6aa8","#c9252b","#3a7a4a","#e8e0d0","#6a3a8a"]),pick(["#2a3a5a","#3a3a40"]),pick(["#ffd84a","#c9252b","#2a5aa8"]),pick(["beanie","hair","cap"]));e.prop="pack";e.pcol=hx(pick(["#c9252b","#2a5aa8","#2a2a2e","#3a8a4a"]))}
  else if(a==="artist"){set(pick(["#2a2a2e","#e8e0d0","#5a3a6a"]),"#2a2a2e","#c9252b","beret");e.prop="scarf";e.spdM=.85}
  else if(a==="shop"){set(pick(["#e8c040","#c86a8a","#6a8ac8","#e8e0d0","#8ac86a"]),pick(["#3a3a40","#5a4a3a","#d8d0c0"]),"#f4f4f4",pick(["hair","bun","none"]));e.prop="bags";e.bcol=hx(pick(["#f4f0e8","#c9252b","#2a5a8a","#e8c040"]));e.spdM=.85}
  else if(a==="phone"){e.prop="phone";e.spdM=.75}
  else if(a==="walker"){e.spdM=.8;e.prop="leash";addDog(e.p[0]+.8,e.p[2]+.8,e)}}
// how a character holds their arms (right arm, left arm)
function civPose(e){e.armX=e.armL=null;if(e.dead||e.down>0||e.flee>0)return;const k=e.k,p=e.prop;
  if(k==="busker"){e.armX=e.armL=1.15}else if(k==="painter")e.armX=1.25+Math.sin(R.T*2.6+e.id)*.25;else if(k==="fisher"){e.armX=e.armL=1}
  else if(p==="phone")e.armX=1.7;else if(p==="camera"&&e.idle>0){e.armX=2;e.armL=1.9}else if(p==="gelato")e.armX=1.2;else if(p==="book")e.armX=1;else if(p==="balloon")e.armX=.8;else if(p==="cane")e.armX=.3;else if(p==="leash")e.armX=.45}
function manFrames(e,sd){const s=e.sc||1,sp=e.walk||0,run=sp>3.2,ph=e.anim*(run?11:7.5),walk=sp>.3?Math.sin(ph)*(run?.85:.55):0,bobY=sp>.3?Math.abs(Math.cos(ph))*(run?.06:.035):0;
  const F=FR0(e.p[0],e.p[1],e.p[2],rot(e.yaw,0)),Tz=sub(F,0,.86*s+bobY,0,rot(0,run?-.12:0));
  const hands=(ET[e.k].civ&&e.flee>0)||e.handsUntil>R.T;let ax=hands?-.5:sd>0?e.armX:e.armL;if(ax==null)ax=walk*-sd*.7;
  const A=sub(Tz,.33*sd*s,.66*s,0,rot(0,ax,0)),H=sub(A,0,-.58*s,0),hw=mv3(H,0,0,0);return{s,F,Tz,H,hw,Hb:FR0(hw[0],hw[1],hw[2],rot(e.yaw))}}
function rod(a,b,r,c){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=hyp(dx,dy,dz);if(l<.01)return;bx(FR0((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,rot(Math.atan2(dx,-dz),Math.atan2(dy,hyp(dx,dz)))),0,0,0,r,r,l/2,c)}
const DK=[.1,.1,.11],WH=[.95,.95,.93];
function drawCivX(e){if(e.dead||e.down>0||e.rag||e.fly)return;const{s,F,Tz,H,hw,Hb}=manFrames(e,1),p=e.prop,k=e.k;MT=12;
  if(e.tie)bx(Tz,0,.5*s,-.176*s,.035*s,.2*s,.008*s,e.tie);if(e.collar){bx(Tz,0,.73*s,-.176*s,.06*s,.03*s,.008*s,WH)}
  if(p==="pack")bx(Tz,0,.42*s,.24*s,.2*s,.25*s,.08*s,e.pcol);
  if(p==="scarf"){bx(Tz,0,.73*s,0,.2*s,.05*s,.19*s,e.lc[3]);bx(Tz,.1*s,.5*s,-.19*s,.045*s,.2*s,.01*s,e.lc[3])}
  if(p==="case"){MT=4;bx(H,0,-.17*s,0,.045*s,.13*s,.19*s,[.28,.17,.09])}
  if(p==="bags"){bx(H,0,-.2*s,0,.07*s,.16*s,.14*s,e.bcol);const L_=manFrames(e,-1);bx(L_.H,0,-.2*s,0,.07*s,.15*s,.13*s,[.92,.9,.85])}
  if(p==="cane"){MT=4;const f=fwdOf(e.yaw,0);rod(hw,[hw[0]+f[0]*.12,e.p[1],hw[2]+f[2]*.12],.018,[.3,.2,.12])}
  if(p==="camera"){MT=4;if(e.idle>0){bx(Hb,-.12*s,.03*s,-.05*s,.11*s,.07*s,.05*s,DK);bx(Hb,-.12*s,.03*s,-.12*s,.04*s,.04*s,.03*s,[.05,.05,.06]);if((R.T*.7+e.id*.37)%3<.06)glow(hw[0],hw[1],hw[2],1.6,[1,1,1],3)}
    else bx(Tz,0,.42*s,-.2*s,.09*s,.06*s,.04*s,DK)}
  if(p==="phone"){MT=4;bx(Hb,0,.06*s,0,.04*s,.075*s,.008*s,DK);MT=7;bx(Hb,0,.06*s,.009*s,.035*s,.065*s,.002,[.45,.65,1],W.night?1.5:.6)}
  if(p==="gelato"){MT=0;bx(Hb,0,.07*s,-.03*s,.03*s,.07*s,.03*s,[.85,.62,.32]);bx(Hb,0,.17*s,-.03*s,.05*s,.05*s,.05*s,e.bcol)}
  if(p==="book"){MT=0;bx(Hb,0,.04*s,-.06*s,.07*s,.09*s,.02*s,[.08,.06,.06]);bx(Hb,0,.06*s,-.083*s,.01*s,.04*s,.002,[.85,.7,.3])}
  if(p==="balloon"){const sw=Math.sin(R.T*1.3+e.id)*.15,top=[hw[0]+sw,hw[1]+1.05,hw[2]+sw*.5];MT=0;rod(hw,top,.004,[.9,.9,.9]);MT=17;bx(FR0(top[0],top[1]+.2,top[2],rot(e.yaw)),0,0,0,.17,.21,.17,e.bcol,.15)}
  if(p==="leash")e.handW=hw;
  if(k==="busker"){const pump=Math.sin(R.T*4)*.04;MT=17;bx(Tz,-(.2+pump)*s,.4*s,-.32*s,.06*s,.16*s,.1*s,[.75,.1,.12]);bx(Tz,(.2+pump)*s,.4*s,-.32*s,.06*s,.16*s,.1*s,[.75,.1,.12]);
    MT=12;bx(Tz,0,.4*s,-.32*s,(.14+pump)*s,.14*s,.09*s,[.12,.12,.14]);MT=0;bx(Tz,(.265+pump)*s,.42*s,-.32*s,.01,.13*s,.06*s,WH);
    MT=12;bx(F,.1,.05,-.85,.2,.05,.16,[.15,.12,.1]);MT=4;for(let i=0;i<4;i++)bx(F,.02+i*.06,.1,-.85+(i%2)*.06,.025,.008,.025,[.9,.75,.3],.3);
    if(Math.random()<.05)part([e.p[0]+rr(-.3,.3),e.p[1]+1.9,e.p[2]+rr(-.3,.3)],[rr(-.4,.4),.9,rr(-.4,.4)],1.6,[1,.85,.3],.07,0,2)}
  if(k==="painter"){MT=3;const W_=[.45,.32,.2];rod(mv3(F,-.28,0,-.95),mv3(F,0,1.7,-.88),.02,W_);rod(mv3(F,.28,0,-.95),mv3(F,0,1.7,-.88),.02,W_);rod(mv3(F,0,0,-.6),mv3(F,0,1.6,-.88),.02,W_);
    MT=0;bx(F,0,1.22,-.9,.36,.28,.02,WH);bx(F,0,1.32,-.878,.32,.12,.003,[1,.65,.55]);bx(F,0,1.1,-.878,.32,.1,.003,[.25,.5,.75]);bx(F,.15,1.36,-.876,.05,.05,.003,[1,.85,.3]);bx(F,-.12,1.18,-.876,.1,.015,.003,[.95,.95,.95]);
    bx(H,0,-.1,0,.012,.1,.012,[.4,.25,.15]);bx(H,0,-.21,0,.014,.02,.014,[.25,.5,.75])}
  if(k==="fisher"){const f=fwdOf(e.yaw,0),tip=[hw[0]+f[0]*3.2,hw[1]+1.7,hw[2]+f[2]*3.2],bob=Math.sin(R.T*1.7+e.id)*.05;MT=4;rod(hw,tip,.018,[.15,.12,.1]);MT=0;rod(tip,[tip[0],-.3+bob,tip[2]],.004,[.85,.85,.85]);bx(FR0(tip[0],-.3+bob,tip[2],ID),0,0,0,.05,.05,.05,[.9,.15,.1]);
    MT=4;bx(F,.55,.17,.1,.15,.16,.15,[.5,.52,.56])}
  if(k==="gelataio"){MT=17;bx(F,0,.78,-1.15,.85,.4,.45,[.96,.93,.86]);bx(F,0,.75,-1.61,.85,.1,.01,[1,.55,.7]);MT=0;const cs=[[1,.55,.7],[.55,.35,.2],[.98,.92,.7],[.5,.85,.45],[1,.8,.3]];for(let i=0;i<5;i++)bx(F,-.64+i*.32,1.2,-1.15,.13,.03,.2,cs[i]);
    MT=4;for(const sd of[-1,1])bx(F,sd*.75,.25,-1.15,.04,.25,.25,DK);rod(mv3(F,.6,1.2,-1.15),mv3(F,.6,2.5,-1.15),.03,[.85,.85,.85]);MT=12;cyl(FR0(...mv3(F,.6,2.5,-1.15),ID),0,0,0,1.3,.18,[1,.6,.75],0,10,.1)}
  MT=0}
// ---------- dogs ----------
const DOGS=[],DOGN=["Fido","Bruno","Luna","Pippo","Biscotto","Nina","Rocco","Stella","Tartufo","Polpetta","Gnocchi","Pepe","Lola","Zeus"];
const BREEDS=[{L:.36,H:.3,W:.13,c:"#d8a860",c2:"#c89850",ear:0},{L:.36,H:.3,W:.13,c:"#24201e",c2:"#1a1716",ear:0},{L:.34,H:.1,W:.09,c:"#7a3a1a",c2:"#5a2a12",ear:0},
  {L:.37,H:.33,W:.12,c:"#f2f0ea",c2:"#f2f0ea",ear:0,spots:1},{L:.4,H:.34,W:.14,c:"#b07a3a",c2:"#241c16",ear:1,saddle:1},{L:.24,H:.26,W:.12,c:"#f4f2ee",c2:"#e8e4dc",ear:0,fluff:1},
  {L:.15,H:.11,W:.07,c:"#e0b080",c2:"#c89868",ear:2},{L:.3,H:.1,W:.13,c:"#d88a3a",c2:"#f4f0ea",ear:1,belly:1}].map(b=>({...b,c:hx(b.c),c2:hx(b.c2)}));
function addDog(x,z,owner,o){const d={p:[x,0,z],yaw:rr(0,TAU),b:pick(BREEDS),anim:rr(0,9),spd:0,owner:owner||null,t:rr(1,4),tgt:null,sit:0,flee:0,wag:0,barkT:rr(3,9),id:nid++,name:pick(DOGN),...o};
  d.p[1]=floorAt(x,z,(owner?owner.p[1]:Y0)+.5);DOGS.push(d);return d}
function dogMove(d,tx,tz,spd,dt,stop=0){if(d.pen){tx=cl(tx,d.pen[0]+.7,d.pen[2]-.7);tz=cl(tz,d.pen[1]+.7,d.pen[3]-.7)}const dx=tx-d.p[0],dz=tz-d.p[2],l=hyp(dx,dz);if(l<=stop+.03){d.spd=lerp(d.spd,0,Math.min(1,dt*8));return l}
  const v=Math.min(spd,(l-stop)/dt);d.p[0]+=dx/l*v*dt;d.p[2]+=dz/l*v*dt;collide(d.p,.25,.6);
  for(const c of CARS){if(Math.abs(c.p[0]-d.p[0])>5||Math.abs(c.p[2]-d.p[2])>5)continue;const[a,b,r]=circ(c);for(const q of[a,b]){const ox=d.p[0]-q[0],oz=d.p[2]-q[1],od=hyp(ox,oz);if(od<r+.35&&od>.01){d.p[0]=q[0]+ox/od*(r+.35);d.p[2]=q[1]+oz/od*(r+.35)}}}
  d.p[1]=floorAt(d.p[0],d.p[2],d.p[1]+.35);d.yaw+=angD(d.yaw,Math.atan2(dx,-dz))*Math.min(1,dt*8);d.spd=lerp(d.spd,v,Math.min(1,dt*10));return l}
function bark(d,whine){const dist=hyp(d.p[0]-camP[0],d.p[2]-camP[2]);if(dist>45)return;const v=.07*(1-dist/45),f=d.b.H<.15&&d.b.L<.2?760:d.b.L>.35?300:450;
  if(whine){tone(f*1.6,.45,"sine",v*.5,0,f*1.1);return}tone(f,.07,"square",v,0,f*.6);tone(f*.95,.08,"square",v,.14,f*.55);d.barkV=.3}
function hurtDog(d,dmg,dir){if(d.dead||dmg<=0)return;d.hp=(d.hp==null?30:d.hp)-dmg;sauce([d.p[0],d.p[1]+.3,d.p[2]],4,dir);if(d.hp>0){d.flee=5;d.from=[P.p[0],P.p[2]];d.pet=0;bark(d,1);return}killDog(d,dir)}
// a sad, falling whimper: three drooping notes and a little sigh (small dogs squeak higher, big dogs go lower)
function whimper(d){const dist=hyp(d.p[0]-camP[0],d.p[2]-camP[2]);if(dist>45)return;const v=.1*(1-dist/45),f=d.b.H<.15&&d.b.L<.2?1100:d.b.L>.35?620:820;
  tone(f,.22,"sine",v,0,f*.62);tone(f*.92,.3,"sine",v*.9,.3,f*.5);tone(f*.8,.5,"triangle",v*.75,.7,f*.34);tone(f*.4,.55,"sine",v*.3,.7,f*.24)}
function killDog(d,dir){d.dead=1;if(d.fk){const z=famS();z.dogs=z.dogs.filter(x=>x.k!==d.fk)}d.deadAt=R?R.T:0;d.owner=null;d.pal=0;d.flee=0;d.wag=0;d.sit=0;d.spd=0;d.pet=0;d.barkV=0;d.sniff=0;d.tgt=null;if(d.spot)d.spot.killed=1;sauce([d.p[0],d.p[1]+.3,d.p[2]],16,dir,true);whimper(d);crime(1,d.p);feed(L(`🐶 You killed ${d.name}.`,`🐶 Hai ucciso ${d.name}.`))}
// a dog you pet (or bring home to the safehouse) joins la famiglia for good: you can have a whole pack, it's saved, and they follow you around
function adoptDog(d){const z=famS();if(z.dogs.length>=8){feed(L("🐶 Your pack is full (8 dogs).","🐶 Il tuo branco è al completo (8 cani)."));return false}
  d.mine=1;d.pal=1;d.fk="d"+Date.now().toString(36)+(nid++);if(d.spot)d.spot.killed=1;d.spot=null;d.home=null;d.pen=null;d.owner=null;d.flee=0;d.tgt=null;
  z.dogs.push({k:d.fk,n:d.name,b:BREEDS.indexOf(d.b)});feed(L(`🐶 ${d.name} is yours now. Welcome to la famiglia!`,`🐶 ${d.name} è tuo ora. Benvenuto nella famiglia!`));if(typeof save==="function")save(true);return true}
function dogNear(){if(!P||P.veh||P.dead||P.rag)return null;let best=null,bd=1.9;for(const d of DOGS){if(d.dead)continue;const dd=hyp(d.p[0]-P.p[0],d.p[2]-P.p[2]);if(dd<bd&&Math.abs(d.p[1]-P.p[1])<1.2){bd=dd;best=d}}return best}
function petDog(){const d=dogNear();if(!d)return false;d.pet=2.4;d.flee=0;d.wag=3;tone(880,.12,"sine",.05,0,1300);tone(1100,.15,"sine",.04,.15,1500);
  for(let i=0;i<7;i++)part([d.p[0],d.p[1]+d.b.H+.4,d.p[2]],[rr(-.6,.6),rr(1,2.2),rr(-.6,.6)],1.3,[1,.3,.45],.09,0,2.5);
  if(d.mine)feed(L(`🐶 You pet ${d.name}. Good dog!`,`🐶 Accarezzi ${d.name}. Bravo cane!`));
  else if(!d.owner||d.owner.dead)adoptDog(d);
  else feed(L(`🐶 You pet ${d.name}. Good dog!`,`🐶 Accarezzi ${d.name}. Bravo cane!`));return true}
let dogT=0,buskT=0,buskI=0;const BUSK=[392,440,494,587,494,440,392,330,392,440,392,294,330,392,440,494];
function dogStep(dt){if(!R||!P)return;const pp=posOf(P);
  if(!R.fd){R.fd=1;for(const e of famS().dogs){if(DOGS.some(x=>x.fk===e.k))continue;const a=rr(0,TAU),d=addDog(pp[0]+Math.cos(a)*2.5,pp[2]+Math.sin(a)*2.5,null,{b:BREEDS[e.b],name:e.n,mine:1,pal:1,fk:e.k});d.p[1]=pp[1]}}
  dogT-=dt;if(dogT<=0){dogT=1;for(const d of DOGS)if(!d.dead&&!d.mine&&!d.owner&&d.p[0]>-145.5&&d.p[0]<-129.5&&d.p[2]>-91&&d.p[2]<-69)adoptDog(d);
    for(let i=DOGS.length-1;i>=0;i--){const d=DOGS[i];if(d.owner&&!ENTS.includes(d.owner))d.owner=null;if(hyp(d.p[0]-pp[0],d.p[2]-pp[2])>(d.mine?1e9:d.pal?400:160)||(d.dead&&R.T-d.deadAt>120)){if(d.spot)d.spot.d=null;DOGS.splice(i,1)}}
    if(DOGS.filter(d=>!d.dead&&!d.owner&&!d.spot&&!d.pal).length<3&&Math.random()<.4&&!P.veh){const s=sidewalkPt(40,100);if(s)addDog(s[0],s[1])}
    for(const s of W.dogSpots||[]){if(s.killed||(s.d&&DOGS.includes(s.d)))continue;if(hyp(s.x-pp[0],s.z-pp[2])<90)s.d=addDog(s.x,s.z,null,{spot:s,home:[s.x,s.z],pen:s.pen})}}
  // the busker plays when you're near
  buskT-=dt;if(buskT<=0){buskT=.3;const b=ENTS.find(e=>e.k==="busker"&&!e.dead&&hyp(e.p[0]-camP[0],e.p[2]-camP[2])<20);if(b){const v=1-hyp(b.p[0]-camP[0],b.p[2]-camP[2])/20,f=BUSK[buskI++%BUSK.length];tone(f,.28,"square",.009*v);tone(f*1.006,.28,"sawtooth",.007*v);if(buskI%4===0)tone(f/2,.55,"triangle",.012*v)}}
  for(const d of DOGS){if(d.dead)continue;d.anim+=dt*(1+d.spd*2.2/(.25+d.b.H));d.wag=Math.max(0,d.wag-dt);d.pet=Math.max(0,(d.pet||0)-dt);d.barkV=Math.max(0,(d.barkV||0)-dt);
    const dp=hyp(d.p[0]-pp[0],d.p[2]-pp[2]);if(dp>130&&!d.pal)continue;d.sniff=0;
    for(const c of CARS){if(Math.abs(c.spd||0)<4||c.blown)continue;if(hyp(c.p[0]-d.p[0],c.p[2]-d.p[2])<CM[c.m].L*.5+3.5&&!(d.pal&&c===P.veh)){d.flee=Math.max(d.flee,1.5);d.from=[c.p[0],c.p[2]];break}}
    if(d.pet>0){d.spd=0;d.sit=1;d.yaw+=angD(d.yaw,Math.atan2(pp[0]-d.p[0],-(pp[2]-d.p[2])))*Math.min(1,dt*6);continue}
    if(d.flee>0){d.flee-=dt;const fx=d.p[0]-d.from[0],fz=d.p[2]-d.from[1],fl=hyp(fx,fz)||1;d.sit=0;dogMove(d,d.p[0]+fx/fl*5,d.p[2]+fz/fl*5,6.5,dt);d.barkT-=dt*3;if(d.barkT<=0){d.barkT=rr(.5,1.2);bark(d)}continue}
    d.barkT-=dt;const o=d.owner;
    if(o){if(o.dead){d.sit=1;d.spd=0;if(d.barkT<=0){d.barkT=rr(2.5,4);bark(d,1)}continue}
      const f=fwdOf(o.yaw,0),rx=Math.cos(o.yaw),rz=Math.sin(o.yaw),moving=(o.walk||0)>.3&&!(o.idle>0),tx=o.p[0]+f[0]*(moving?1.3:.6)+rx*.8,tz=o.p[2]+f[2]*(moving?1.3:.6)+rz*.8,l=hyp(tx-d.p[0],tz-d.p[2]);
      if(l>15){d.p=[tx,o.p[1],tz];continue}d.sit=!moving&&l<.6&&(d.id%2===0);if(!moving&&l<.6)d.sniff=d.id%2;dogMove(d,tx,tz,l>2.5?6:Math.max(.8,(o.walk||0)*1.15),dt,moving?0:.4);
      const ox=d.p[0]-o.p[0],oz=d.p[2]-o.p[2],od=hyp(ox,oz);if(od>2.4){d.p[0]=o.p[0]+ox/od*2.4;d.p[2]=o.p[2]+oz/od*2.4}
      if(d.barkT<=0){d.barkT=rr(6,14);if(dp<15)bark(d)}continue}
    if(d.pal){if(P.veh){d.sit=1;d.spd=0;continue}const rx=Math.cos(P.yaw),rz=Math.sin(P.yaw),f=fwdOf(P.yaw,0),tx=pp[0]-f[0]*(1.2+(d.id%3)*.55)+rx*(1+((d.id%4)-1.5)*.75),tz=pp[2]-f[2]*(1.2+(d.id%3)*.55)+rz*(1+((d.id%4)-1.5)*.75),l=hyp(tx-d.p[0],tz-d.p[2]);
      if(l>30){d.p=[tx,pp[1],tz];continue}const ps=hyp(P.v[0],P.v[2]);d.sit=ps<.3&&l<.8;dogMove(d,tx,tz,l>4?8.5:Math.max(1.2,ps*1.15),dt,ps<.3?.5:0);
      if(ps<.3&&l<1)d.yaw+=angD(d.yaw,Math.atan2(pp[0]-d.p[0],-(pp[2]-d.p[2])))*Math.min(1,dt*4);if(d.barkT<=0){d.barkT=rr(8,16);bark(d)}continue}
    // strays and dogs at home: wander, sit, sniff, come and say hello
    d.t-=dt;if(dp<7&&!P.veh&&d.t>0&&!d.hi&&Math.random()<dt*.25){d.hi=1;d.tgt=[pp[0],pp[2]];d.toP=1;d.t=4;d.sit=0}
    if(!d.tgt&&d.t<=0||d.t<=0){d.t=rr(2,6);d.toP=0;d.hi=0;if(Math.random()<.35){d.sit=1;d.tgt=null}else{d.sit=0;const c=d.home||[d.p[0],d.p[2]],a=rr(0,TAU),r=rr(2,d.home?7:10),fp=freePt(c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,.3,4);d.tgt=[fp[0],fp[1]];d.run=Math.random()<.2}}
    if(d.tgt){if(d.toP)d.tgt=[pp[0],pp[2]];const l=dogMove(d,d.tgt[0],d.tgt[1],d.toP?3:d.run?4.5:1.5,dt,d.toP?1.1:0);if(l<(d.toP?1.2:.3)){if(d.toP){d.wag=2.5;d.sit=1}d.tgt=null}}
    else{d.spd=lerp(d.spd,0,Math.min(1,dt*6));if(!d.sit)d.sniff=1}
    if(d.barkT<=0){d.barkT=rr(7,15);if(dp<20)bark(d)}}}
function drawDogs(){for(const d of DOGS){if(Math.abs(d.p[0]-camP[0])>80||Math.abs(d.p[2]-camP[2])>80)continue;drawDog(d)}}
function drawDog(d){const b=d.b,sit=d.sit&&d.spd<.3,moving=d.spd>.2,run=d.spd>2.5,ph=d.anim,leg=moving?Math.sin(ph)*(run?.9:.55):0,c=b.c,c2=b.c2,lw=Math.max(.025,b.W*.32),T_=R.T;
  const dead=d.dead,hipY=dead?b.W*.95:sit?b.H*.45+.03:b.H+(moving?Math.abs(Math.sin(ph))*.025:0),pit=sit?.55:0,F0=FR0(d.p[0],d.p[1],d.p[2],rot(d.yaw)),Bf=sub(F0,0,hipY,b.L*.8,rot(0,pit,dead?1.5:0));MT=12;
  bx(Bf,0,b.W*.3,-b.L*.8,b.W,b.W*.85,b.L,c);if(b.saddle)bx(Bf,0,b.W*.75,-b.L*.7,b.W*1.02,b.W*.45,b.L*.62,c2);if(b.belly)bx(Bf,0,-b.W*.2,-b.L*1.35,b.W*.92,b.W*.5,b.L*.45,c2);
  if(b.fluff){bx(Bf,0,b.W*.4,-b.L*1.5,b.W*1.35,b.W*1.15,b.L*.55,c2);bx(Bf,0,b.W*.4,-b.L*.05,b.W*1.1,b.W*1,b.L*.3,c2)}
  if(b.spots){MT=0;for(let k=0;k<10;k++){const sd=k%2?1:-1,u=((d.id*7+k*13)%17)/17,v=((d.id*3+k*29)%11)/11;bx(Bf,sd*(b.W+.004),b.W*(v-.2),-b.L*(.2+u*1.4),.003,.03,.035,[.06,.06,.06])}MT=12}
  // legs
  for(const sx of[-1,1])for(const front of[1,0]){const top=mv3(Bf,sx*b.W*.6,0,front?-b.L*1.6:0);
    if(!front&&sit){bx(F0,sx*b.W*.65,hipY*.5,b.L*.55,lw*1.4,hipY*.5,b.L*.35,c);bx(F0,sx*b.W*.65,.02,b.L*.2,lw*1.2,.02,lw*1.8,c2);continue}
    const len=Math.max(.04,top[1]-d.p[1]),sw=sit?0:leg*(front?sx:-sx),Lf=sub(FR0(top[0],top[1],top[2],rot(d.yaw)),0,0,0,rot(0,sw));
    bx(Lf,0,-len/2,0,lw,len/2,lw,c);bx(Lf,0,-len+.02,-.02,lw*1.25,.02,lw*1.5,b.fluff?c2:shade(c,.85))}
  // tail
  const wf=d.wag>0?22:5,wa=dead?0:d.wag>0?.75:.22,Tf=sub(Bf,0,b.W*.8,0,rot(Math.sin(T_*wf+d.id)*wa,sit?-.1:-.75));bx(Tf,0,0,b.L*.32,.022+b.W*.14,.022+b.W*.14,b.L*.32,c);if(b.fluff)bx(Tf,0,0,b.L*.66,b.W*.45,b.W*.45,b.W*.45,c2);
  // head: looks at you when you're close
  const pp=posOf(P),dp=hyp(pp[0]-d.p[0],pp[2]-d.p[2]),hy=dp<6&&!d.dead?cl(angD(d.yaw,Math.atan2(pp[0]-d.p[0],-(pp[2]-d.p[2]))),-.9,.9):0,hp=(d.sniff?-.7:0)-(sit?pit:0)+(d.barkV>0?.25:0);
  const hs=b.L<.2?b.W*1.25:Math.max(.07,b.W*.85),Hf=sub(Bf,0,b.W*.85,-b.L*1.75,rot(hy,hp));
  bx(Hf,0,hs*.6,-hs*.4,hs*.85,hs*.8,hs*.85,c);if(b.fluff)bx(Hf,0,hs*1.5,-hs*.3,hs*.75,hs*.45,hs*.75,c2);bx(Hf,0,hs*.32,-hs*1.45,hs*.45,hs*.38,hs*.55,b.saddle?c2:shade(c,.93));
  MT=0;bx(Hf,0,hs*.6,-hs*2,hs*.16,hs*.12,hs*.06,[.05,.04,.04]);for(const sx of[-1,1])bx(Hf,sx*hs*.42,hs*.85,-hs*1.26,hs*.1,hs*.1,.005,[.05,.04,.04]);
  if(run||d.pet>0||d.toP)bx(Hf,0,hs*.02,-hs*1.6,hs*.16,hs*.03,hs*.25,[.9,.4,.45]);MT=12;
  for(const sx of[-1,1]){if(b.ear===0)bx(Hf,sx*hs*.88,hs*.55,-hs*.25,hs*.1,hs*.5,hs*.35,c2);else if(b.ear===1)bx(sub(Hf,sx*hs*.5,hs*1.55,-hs*.15,rot(0,0,sx*-.2)),0,0,0,hs*.25,hs*.42,hs*.1,c===c2?shade(c,.8):c);
    else bx(sub(Hf,sx*hs*.8,hs*1.4,-hs*.2,rot(0,0,sx*-.6)),0,0,0,hs*.4,hs*.55,hs*.06,c)}
  // collar and the lead to the owner's hand
  MT=0;bx(Bf,0,b.W*.75,-b.L*1.68,b.W*.78,b.W*.2,b.W*.55,[.8,.15,.15]);const o=d.owner;
  if(o&&!o.dead&&o.handW&&d.flee<=0&&ENTS.includes(o)){const col=mv3(Bf,0,b.W*.9,-b.L*1.68),h=o.handW,m=[(col[0]+h[0])/2,(col[1]+h[1])/2-.12,(col[2]+h[2])/2];rod(h,m,.012,[.6,.1,.1]);rod(m,col,.012,[.6,.1,.1])}
  if(d.pal&&!P.veh)glow(d.p[0],d.p[1]+b.H+b.W*2.4+.35,d.p[2],.22,[1,.35,.5],.9);MT=0}
// the people who stand in one place: a busker, a painter, fishermen, gelato sellers; and where dogs live
function streetChars(){W.dogSpots=[];const face=(x,z,tx,tz)=>Math.atan2(tx-x,-(tz-z));
  {const b=blkR(2,1),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;npc("busker",cx-3,cz-19,face(cx-3,cz-19,cx,cz));npc("gelataio",cx+19,cz+2,face(cx+19,cz+2,cx,cz)+Math.PI);W.dogSpots.push({x:cx+18,z:cz-18})}
  {const b=blkR(1,0),cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2;W.dogSpots.push({x:cx-10,z:cz-6},{x:cx+4,z:cz-14},{x:cx-6,z:cz+12});npc("painter",cx-12,cz-14,face(cx-12,cz-14,cx,cz))}
  npc("painter",-212,-40,-Math.PI/2);npc("painter",-212,64,-Math.PI/2);W.dogSpots.push({x:-216,z:20},{x:-216,z:-130});
  for(const x of[-80,100]){npc("fisher",x-1.6,237,Math.PI,{py:.15});npc("fisher",x+1.6,236,Math.PI+.2,{py:.15})}
  npc("gelataio",404,-72,Math.PI*.75);npc("busker",386,-88,Math.PI*.25);W.dogSpots.push({x:398,z:-86},{x:388,z:-70},{x:410,z:-95});
  {const pen=dogParkRect(),gx=(pen[0]+pen[2])/2,gz=(pen[1]+pen[3])/2;for(const[dx,dz]of[[-4,-1],[3,-5],[-1,5.5],[5,3],[-6,6]])W.dogSpots.push({x:gx+dx,z:gz+dz,pen})}
  for(const s of W.dogSpots){const f=freePt(s.x,s.z,.4,8);s.x=f[0];s.z=f[1]}}

// ---------- races on any path: the street races use grid nodes, the new ones use points ----------
function rP(r){return r.pts||r.nodes.map(nodeXZ)}
// ---------- the Autodromo: a motor-racing circuit in the northern woods ----------
const TRK={x0:-90,x1:150,zs:-373,zn:-437,cz:-405,r:32,w:7};
function trackPts(){const p=[[0,-373],[60,-373],[120,-373]];for(let k=1;k<6;k++){const a=k*Math.PI/6;p.push([150+32*Math.sin(a),-405+32*Math.cos(a)])}
  p.push([150,-437],[90,-437],[30,-437],[-30,-437],[-90,-437]);for(let k=1;k<6;k++){const a=Math.PI+k*Math.PI/6;p.push([-90+32*Math.sin(a),-405+32*Math.cos(a)])}p.push([-90,-373],[-40,-373],[0,-373]);return p}
RACES.push({n:["Gran Premio dell'Autodromo","Gran Premio dell'Autodromo"],pts:trackPts(),laps:3,pay:[9000,700],car:"fulmine"},
  {n:["Rally della Campagna","Rally della Campagna"],pts:[[290,-200],[380,-200],[470,-200],[470,-110],[470,-20],[470,70],[470,150],[470,185],[400,185],[330,185],[285,185]],laps:1,pay:[6000,450],car:"tempesta"},
  {n:["Corsa dei Monti","Corsa dei Monti"],pts:[[-190,-330],[-110,-330],[-20,-330],[70,-330],[160,-330],[250,-330],[340,-330],[430,-330],[470,-300],[470,-215]],laps:1,pay:[5500,420],car:"diavolo"});
function autodromo(){const{x0,x1,zs,zn,cz,r,w}=TRK,lit_=W.night,asp="#3a3a3e",up=[0,1,0];
  // the tarmac: two straights, two hairpins with red and white kerbs
  withM(19,()=>{D(x0,zs-w,x1,zs+w,.03,asp,Y0);D(x0,zn-w,x1,zn+w,.03,asp,Y0)});
  for(const z of[zs-w+.4,zs+w-.4,zn-w+.4,zn+w-.4])FL(x0,z-.12,x1,z+.12,Y0+.035,"#f4f2ea");
  for(let x=x0+4;x<x1-4;x+=9){FL(x,zs-.12,x+4.5,zs+.12,Y0+.035,"#f4f2ea");FL(x,zn-.12,x+4.5,zn+.12,Y0+.035,"#f4f2ea")}
  SH(()=>{MT=19;const ac=hexc(asp),kr=hexc("#d8262a"),kw=hexc("#f4f2ea"),n=24;
    for(const[cx,a0]of[[x1,0],[x0,Math.PI]])for(let k=0;k<n;k++){const a=a0+k*Math.PI/n,b=a+Math.PI/n,P_=(rr_,t)=>[cx+rr_*Math.sin(t),Y0+.03,cz+rr_*Math.cos(t)];
      quad(P_(r-w,a),P_(r+w,a),P_(r+w,b),P_(r-w,b),up,ac);quad(P_(r-w,b),P_(r+w,b),P_(r+w,a),P_(r-w,a),up,ac);
      const kc=k%2?kr:kw,K=(r0,r1)=>{const A=[cx+r0*Math.sin(a),Y0+.05,cz+r0*Math.cos(a)],B_=[cx+r1*Math.sin(a),Y0+.05,cz+r1*Math.cos(a)],C=[cx+r1*Math.sin(b),Y0+.05,cz+r1*Math.cos(b)],D_=[cx+r0*Math.sin(b),Y0+.05,cz+r0*Math.cos(b)];quad(A,B_,C,D_,up,kc);quad(D_,C,B_,A,up,kc)};
      K(r-w-1.2,r-w);K(r+w,r+w+1.2)}
    // tyre walls on the outside of the hairpins
    MT=4;for(const[cx,a0]of[[x1,0],[x0,Math.PI]])for(let k=0;k<=30;k++){const a=a0+k*Math.PI/30,x=cx+(r+w+5)*Math.sin(a),z=cz+(r+w+5)*Math.cos(a);for(let s=0;s<3;s++)cyl(FR0(x,Y0+.2+s*.4,z,ID),0,0,0,.5,.2,s%2?[.85,.85,.85]:[.08,.08,.08],0,8,.3)}MT=0});
  // the start and finish: a chequered line, the grid and a gantry with the start lights
  for(let i=0;i<2;i++)for(let j=0;j<20;j++)FL(19+i*.7,zs-w+j*.7,19.7+i*.7,zs-w+(j+1)*.7,Y0+.04,(i+j)%2?"#111":"#f4f4f4");
  for(let k=0;k<4;k++){const x=16-k*7,z=k%2?zs+2.4:zs-2.4;FL(x-.1,z-1.3,x+.1,z+1.3,Y0+.04,"#f4f2ea");FL(x-.1,z-1.3,x+2,z-1.1,Y0+.04,"#f4f2ea");FL(x-.1,z+1.1,x+2,z+1.3,Y0+.04,"#f4f2ea")}
  withM(4,()=>{for(const z of[zs-w-1.5,zs+w+1.5])B(19.6,z-.4,20.4,z+.4,7.2,"#3a3a40",Y0);D(19.6,zs-w-1.5,20.4,zs+w+1.5,.9,"#1a1a1e",Y0+6.3)});
  for(let k=0;k<5;k++)GL(19.5,Y0+6.75,zs-3+k*1.5,.35,"#ff2a1a",1.8);
  // the grandstand along the main straight, full of fans
  withM(5,()=>{B(-60,zs+w+.5,100,zs+w+1,1.1,"#d8d8d8",Y0)});
  for(let k=0;k<7;k++)withM(5,()=>{B(-50,-364+k*1.8,90,-364+(k+1)*1.8,.8*(k+1),k%2?"#c9252b":"#e8e4dc",Y0)});
  withM(4,()=>{B(-50,-351.4,90,-351,9,"#5a5a60",Y0);D(-50,-366,90,-351,.35,"#f2f2f0",Y0+9.4);for(let x=-48;x<=90;x+=14)D(x-.2,-351.6,x+.2,-351.2,9.4,"#8a8a90",Y0)});
  neonText("AUTODROMO DUECK",20,Y0+10,-366.1,0,.5,"#ff3a3a",2.2);
  for(let k=0;k<30;k++){const row=k%7,x=-44+((k*37)%128);npc("dancer",x,-363.1+row*1.8,0,{look:"guest",py:Y0+.8*(row+1)})}
  // the pit garages and race control in the infield, the paddock behind
  withM(2,()=>{B(-40,-392,80,-384,4.6,"#e8e8ec",Y0);D(-40.2,-392.2,80.2,-383.8,.4,"#c9252b",Y0+4.6)});
  for(let k=0;k<10;k++){const x=-36+k*11.5;withM(4,()=>D(x,-383.95,x+8,-383.9,3.2,sp(["#c9252b","#e8c040","#2a5a9a","#2f8a4a","#f4f4f4"]),Y0))}
  neonText("BOX",20,Y0+3.5,-383.8,1,.35,"#f4f4f4",1.6);
  withM(2,()=>{B(84,-398,94,-388,12,"#e8e8ec",Y0)});withM(7,()=>D(83.8,-398.2,94.2,-387.8,2.2,lit_?"#ffe2a8":"#2a3a4a",Y0+9,lit_?.6:0,7));
  W.icons.push({x:89,z:-393,k:"track",n:["Autodromo Dueck","Autodromo Dueck"]});
  for(const[x,z,m,c]of[[-20,-400,"fulmine","#c9252b"],[-8,-400,"tempesta","#e8c040"],[4,-400,"diavolo","#2a5a9a"],[16,-400,"fulmine","#2f8a4a"],[40,-401,"roadster","#e8e8ec"]])W.park.push({x,z,yaw:0,veh:m,col:c});
  for(let k=0;k<6;k++)npc("crew",-30+k*12,-382,Math.PI,{look:"army"});
  // billboards along the back straight, floodlights, the road in from the mountain road
  const ads=[["PIZZA","#ff5a3a"],["DUECK","#ffd84a"],["VESPA","#3affc8"],["CAFFE","#ff8ad8"],["GELATO","#8ad8ff"]];
  ads.forEach(([t,c],k)=>{const x=-70+k*48;withM(4,()=>{B(x-9,zn-w-6,x+9,zn-w-5.6,4,"#1a1a1e",Y0+1);D(x-.2,zn-w-5.8,x+.2,zn-w-5.6,1,"#5a5a60",Y0)});neonText(t,x,Y0+2.2,zn-w-5.5,1,.5,c,1.8)});
  for(const[x,z]of[[-120,-360],[180,-360],[-120,-450],[180,-450],[30,-450]])withM(4,()=>{B(x-.4,z-.4,x+.4,z+.4,16,"#8a8a90",Y0);D(x-2,z-.6,x+2,z+.6,1.2,"#3a3a40",Y0+16);if(lit_){GL(x,Y0+16.2,z,1.6,"#ffffff",2);LT(x,Y0+15,z,45,"#fff4e0")}});
  withM(19,()=>D(106,-366,114,-335,.025,"#38383c",Y0));W.labels.push({x:20,z:-405,y:12,n:["Autodromo","Autodromo"]})}
// ---------- the stunt park: kickers and gap jumps in the east fields ----------
function stuntPark(){withM(19,()=>D(282,-186,353,-104,.022,"#4a4a52",Y0));
  ramp(296,-121,0,9,5,3);ramp(296,-151,Math.PI,9,5,3);ramp(318,-118,0,12,6,4.5);ramp(318,-160,Math.PI,12,6,4.5);
  for(let k=0;k<4;k++)ramp(340,-125-k*15,0,5,4,1.4);ramp(306,-178,Math.PI/2,8,5,2.6);
  withM(4,()=>{for(let x=284;x<352;x+=3)D(x,-186,x+1.5,-185.6,.5,(x/3)%2?"#c9252b":"#f4f4f4",Y0);for(let x=284;x<352;x+=3)D(x,-104.4,x+1.5,-104,.5,(x/3)%2?"#c9252b":"#f4f4f4",Y0)});
  withM(4,()=>{B(300,-104,301,-103,7,"#3a3a40",Y0);B(334,-104,335,-103,7,"#3a3a40",Y0);D(300,-103.9,335,-103.1,1.4,"#1a1a1e",Y0+6.6)});neonText("STUNT PARK",317.5,Y0+6.8,-103.0,1,.34,"#ffd84a",2);
  SH(()=>{MT=12;for(let k=0;k<14;k++){const x=286+(k*13)%62,z=-182+(k*29)%74;if(Math.abs(x-296)<4||Math.abs(x-318)<5||Math.abs(x-340)<4)continue;cyl(FR0(x,Y0+.45,z,ID),0,0,0,.6,.45,[.85,.75,.35],0,10)}MT=0});
  W.icons.push({x:317,z:-145,k:"spark",n:["Stunt Park","Stunt Park"]})}
// big air in a car pays a little, and says how long you were up there
function airTick(){const c=P.veh;if(!c||CM[c.m].fly||c.hov)return;if(c.air&&!c.flip){c._air=c.airT||0;return}
  if(c._air>1.1&&!c.dead&&!c.flip){const t=c._air,v=payOut(payOf(Math.round(40*t*t),Math.round(3*t*t)));R.toast={text:L(`Big air! ${t.toFixed(1)} s · +${fmt(v)} Duecks`,`Che salto! ${t.toFixed(1)} s · +${fmt(v)} Duecks`),t:2.2};SND.coin()}c._air=0}
// ---------- fishing off the end of the piers ----------
const FISH=[["Sardine","Sardina",.3,40,30],["Sea bream","Orata",1.2,120,22],["Sea bass","Spigola",2,200,16],["Octopus","Polpo",3,320,10],["Tuna","Tonno",9,800,5],["Swordfish","Pesce spada",14,1400,2],["Old boot","Scarpa vecchia",0,0,8],["Golden carp","Carpa d'oro",1,2500,1]];
function fishSpots(){W.fish=[[-80,239],[100,239]];for(const[x,z]of W.fish)W.icons.push({x,z,k:"fish",n:["Fishing","Pesca"]})}
function fishNear(){if(!P||P.veh||P.dead||!W.fish)return null;return W.fish.find(([x,z])=>hyp(x-P.p[0],z-P.p[2])<3)||null}
function fishUse(){const f=R.fish;if(f){if(f.bite>0){R.fish=null;let w=FISH.reduce((a,b)=>a+b[4],0)*Math.random(),k=FISH[0];for(const q of FISH){w-=q[4];if(w<=0){k=q;break}}
      if(!k[3]){feed(L("🎣 An old boot. Lovely.","🎣 Una scarpa vecchia. Bellissimo."));SND.empty&&SND.empty();return true}const kg=(k[2]*rr(.7,1.4)).toFixed(1),v=payOut(payOf(k[3],Math.round(k[3]/12)));
      R.big={t:3,a:"🐟 "+L(k[0],k[1]),b:`${kg} kg · +${fmt(v)} Duecks`};SND.win();z_fish(1);return true}
    R.fish=null;R.toast={text:L("You reel in the line","Riavvolgi la lenza"),t:1.2};return true}
  const s=fishNear();if(!s)return false;R.fish={x:s[0],z:s[1],t:rr(3,9),bite:0};R.toast={text:L("Fishing… wait for a bite, then press E!","Pesca… aspetta che abbocchi, poi premi E!"),t:2.5};tone(500,.1,"sine",.05,0,300);return true}
function z_fish(n){const z=famS();z.fish=(z.fish||0)+n}
function fishTick(dt){const f=R.fish;if(!f)return;if(P.veh||P.dead||hyp(f.x-P.p[0],f.z-P.p[2])>4){R.fish=null;return}
  if(f.bite>0){f.bite-=dt;if(f.bite<=0){f.t=rr(3,8);R.toast={text:L("It got away…","È scappato…"),t:1.6}}return}
  f.t-=dt;if(f.t<=0){f.bite=1.2;R.toast={text:L("🐟 A BITE! Press E!","🐟 ABBOCCA! Premi E!"),t:1.2};tone(880,.08,"square",.08);tone(660,.1,"square",.08,.1)}}
function drawFishing(){const f=R&&R.fish;if(!f||P.veh)return;const fw=fwdOf(P.by,0),rx=Math.cos(P.by),rz=Math.sin(P.by),h=[P.p[0]+rx*.35+fw[0]*.3,P.p[1]+1.25,P.p[2]+rz*.35+fw[2]*.3],tip=[h[0]+fw[0]*2.6,h[1]+1.4,h[2]+fw[2]*2.6],wy=-.3-(f.bite>0?.25+Math.sin(R.T*30)*.08:Math.sin(R.T*2)*.04);
  MT=4;rod(h,tip,.018,[.2,.15,.1]);MT=0;rod(tip,[tip[0]+fw[0]*1.5,wy,tip[2]+fw[2]*1.5],.004,[.9,.9,.9]);bx(FR0(tip[0]+fw[0]*1.5,wy,tip[2]+fw[2]*1.5,ID),0,0,0,.06,.06,.06,[.95,.15,.1],.3)}
// ---------- dents: cars crumple where they get hit ----------
let HITC=null,HITP=null;
function addDent(c,d){const M=CM[c.m];if(M.fly||M.heavy||c.m==="vespa"||c.m==="roadster"||d<3)return;let px,pz;
  if(HITC===c&&HITP){px=HITP[0];pz=HITP[2]}else{const sp=c.spd||0,f=fwdOf(c.yaw,0),s=Math.abs(sp)>2?Math.sign(sp):Math.random()<.5?1:-1;px=c.p[0]+f[0]*M.L*s+rr(-1,1);pz=c.p[2]+f[2]*M.L*s+rr(-1,1)}HITC=HITP=null;
  const f=fwdOf(c.yaw,0),rx=Math.cos(c.yaw),rz=Math.sin(c.yaw),dx=px-c.p[0],dz=pz-c.p[2];let u=dx*f[0]+dz*f[2],l=dx*rx+dz*rz;const L2=M.L/2,W2=M.Wd/2;u=cl(u,-L2,L2);l=cl(l,-W2,W2);
  if(Math.abs(u)/L2>Math.abs(l)/W2)u=Math.sign(u||1)*L2;else l=Math.sign(l||1)*W2;
  const s=Math.min(.5,.12+d*.012);c.dents=c.dents||[];if(c.dents.length>=16)c.dents.shift();c.dents.push({l,u,y:rr(.34,M.sup?.5:c.m==="sport"?.66:.78),s,a:rr(-.5,.5),b:rr(-.4,.4),sc:Math.random()<.5})}
function drawDents(c){const M=CM[c.m],F=FR0(c.p[0],c.p[1],c.p[2],rot(c.yaw,c.pitch||0,c.roll||0)),dk=shade(c.col,.5),lt=[.75,.75,.72];MT=17;
  for(const d of c.dents){const side=Math.abs(d.l)>=M.Wd/2-.01;const G=sub(F,d.l*.97,d.y,-d.u*.97,rot(side?Math.PI/2+d.a*.3:d.a*.3,d.b*.4,d.a*.25));bx(G,0,0,0,d.s,Math.min(d.s*.45,M.sup?.09:.17),.03,dk);bx(G,d.s*.3,.04,-.015,d.s*.5,.012,.02,shade(c.col,.35));
    if(d.sc){MT=4;bx(G,0,-.06,-.02,d.s*1.05,.008,.01,lt);MT=17}}
  const hp=c.hp/(c.max||CM[c.m].hp);if(hp<.45&&!c.dead){const f=fwdOf(c.yaw,0);if(Math.random()<.25)part([c.p[0]+f[0]*M.L*.38,c.p[1]+M.H*.8,c.p[2]+f[2]*M.L*.38],[rr(-.3,.3),1.4,rr(-.3,.3)],1.4,hp<.25?[.25,.24,.23]:[.7,.7,.7],.35,-.6,0,"smoke")}
  // a cracked windscreen once it's badly hurt
  if(hp<.5){MT=7;const sp=c.m==="sport",by=(sp?.6:.66)+(sp?.24:.3),ch=(M.H-by)*.36,cz=c.m==="van"?-M.L*.5+.05:sp?.25-M.L*.28:c.m==="small"?.1-M.L*.3:.1-M.L*.25,Wd=M.sup?sub(F,0,.86,-.16-M.L*.19,rot(0,.08)):sub(F,0,by+(M.H-by)*.45,cz-.01),hh=M.sup?.13:ch;for(const[x,y,a,l]of[[0,0,.35,1],[-.05,.02,-.5,.9],[.1,-.01,1.2,.8],[.02,0,-1.25,.8]]){const n=Math.min(M.Wd*.26*l,hh/Math.max(.2,Math.abs(Math.sin(a))));bx(sub(Wd,x-.2,y,-.006,rot(0,0,a)),0,0,0,n,.005,.004,[.9,.92,.95],.2)}}MT=0}
// ---------- the Volta: an electric roadster with cold-gas thrusters, like the 2026 one ----------
// no wings, no hover pads: compressed air blasts out of nozzles (4 at the back, 4 underneath, 2 in the nose) in white puffs.
// Space fires the lift thrusters (it hops and flies on thrust against gravity), W/S fire the rear/nose ones,
// and with Shift held W/S/A/D throw a front flip, backflip or barrel roll. Land on your wheels to cash the combo in.
// The air tank lasts about 7 s of lift and refills while you drive.
CM.roadster={n:["Volta Roadster (vola!)","Volta Roadster (vola!)"],L:4,Wd:1.9,H:1.1,top:74,acc:26,hp:180,grip:10.5,hover:1};
const RD_NZ={r:[[-.62,.5,2.02,0,0,1],[-.22,.5,2.02,0,0,1],[.22,.5,2.02,0,0,1],[.62,.5,2.02,0,0,1]],u:[[-.72,.14,-1.25,0,-1,0],[.72,.14,-1.25,0,-1,0],[-.72,.14,1.25,0,-1,0],[.72,.14,1.25,0,-1,0]],n:[[-.45,.42,-2.02,0,0,-1],[.45,.42,-2.02,0,0,-1]],
  sl:[[-.95,.4,-1.2,-1,0,0],[-.95,.4,1.2,-1,0,0]],sr:[[.95,.4,-1.2,1,0,0],[.95,.4,1.2,1,0,0]]};
const RD_TRICK={p1:["Backflip","Salto all'indietro"],"p-1":["Front flip","Salto in avanti"],"r1":["Barrel roll","Avvitamento"],"r-1":["Barrel roll","Avvitamento"]};
function rdFrame(c){return FR0(c.p[0],c.p[1],c.p[2],rot(c.yaw,c.pitch||0,c.roll||0))}
// white compressed-air puffs out of one set of nozzles
function rdPuff(c,set,n=1,pw=1){const F=rdFrame(c),cv=[(c.v||[0,0])[0],c.vy||0,(c.v||[0,0])[1]];for(const z of RD_NZ[set])for(let k=0;k<n;k++){if(Math.random()>.8*pw+.2)continue;const o=mv3(F,z[0],z[1],z[2]),d=mv(F.R,z[3],z[4],z[5]),sp=rr(10,16)*pw;
  part(o,[cv[0]*.7+d[0]*sp+rr(-1,1),cv[1]*.7+d[1]*sp+rr(-1,1),cv[2]*.7+d[2]*sp+rr(-1,1)],rr(.35,.6),[.97,.98,1],rr(.26,.42)*Math.sqrt(pw),-.6,0,"air")}}
function rdHiss(v=.05){if(!R.hissT||R.T-R.hissT>.09){R.hissT=R.T;noise(.16,3600,.6,v,"highpass")}}
function rdLaunch(c){c.hov=1;c.land=0;c.air=0;c.vy=Math.max(c.vy||0,8);c.tricks=[];c.trick=null;c.pitchB=0;c.rollB=0;c.airT=0;rdPuff(c,"u",4,1.4);noise(.35,2400,.5,.12,"highpass");shake(.15)}
function hoverStep(c,dt){const M=CM[c.m];if(c.dead){c.hov=0;c.trick=null;return false}
  const thr=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0),st=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0),mod=!!(K.shift||K.control),lift=!!K[" "];
  if(c.tank==null)c.tank=1;const gas=c.tank>0;const fire=c.fire={r:0,u:0,n:0,s:0};c.airT=(c.airT||0)+dt;
  let ay=-15,spd=c.spd||0;if(lift&&gas){ay+=30;fire.u=1}
  if(!mod){if(thr>0&&gas){spd+=M.acc*1.15*dt;fire.r=1}else if(thr<0&&gas){spd-=M.acc*1.15*dt;fire.n=1}c.yaw+=st*dt*1.5;if(st&&gas)fire.s=st}
  spd*=1-dt*.12;c.tank=Math.max(0,c.tank-dt*(fire.u*.14+(fire.r||fire.n)*.07+(fire.s?.03:0)));
  c.vy=cl((c.vy||0)+ay*dt,-45,16);
  // landing burn: coming down without holding Space, the belly thrusters light at the last moment they can still brake,
  // so it slows to a soft drop and settles onto its wheels (it's free: the tank keeps a little reserve for it)
  {const g0=floorAt(c.p[0],c.p[2],c.p[1]+1),alt=c.p[1]-(inSea(c.p[0],c.p[2])&&g0<1?-.1:g0);c.burn=0;
    if(!lift&&!c.trick&&c.vy<-2.5&&c.airT>.4){const vt=-Math.max(1.6,Math.sqrt(2*24*Math.max(0,alt-.25)));if(c.vy<vt+.5){if(c.vy<vt)c.vy=Math.min(vt,c.vy+46*dt);c.burn=1;fire.u=1}}}
  // tricks: Shift + W/S flips, Shift + A/D rolls. Each one is a full turn, driven by a hard blast of the thrusters
  if(mod&&!c.trick&&(thr||st)&&c.airT>.15){const ax=thr?"p":"r",dir=thr?(thr>0?-1:1):(st>0?-1:1);c.trick={ax,dir,t:0,dur:ax==="p"?.95:.7};c.vy=Math.max(c.vy,3);
    rdPuff(c,ax==="p"?(dir<0?"r":"n"):(dir<0?"sr":"sl"),3,1.3);rdPuff(c,"u",2,.9);noise(.3,2800,.5,.1,"highpass");c.tank=Math.max(0,c.tank-.04)}
  let tp=0,tr=0;if(c.trick){const T_=c.trick;T_.t+=dt;const k=Math.min(1,T_.t/T_.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=T_.dir*TAU*e;if(T_.ax==="p")tp=a;else tr=a;
    if(Math.random()<.6)rdPuff(c,T_.ax==="p"?(T_.dir<0?"r":"n"):(T_.dir<0?"sr":"sl"),1,.8);
    if(k>=1){c.tricks.push(T_.ax+T_.dir);c.trick=null;tp=tr=0;tone(880,.08,"square",.05);tone(1320,.1,"square",.04,.07)}}
  c.pitchB=lerp(c.pitchB||0,-thr*(mod?0:.1)+cl(c.vy*.012,-.18,.18),Math.min(1,dt*3));c.rollB=lerp(c.rollB||0,mod?0:-st*Math.min(1,Math.abs(spd)/20)*.3,Math.min(1,dt*3));
  c.pitch=c.pitchB+tp;c.roll=c.rollB+tr;
  const f=fwdOf(c.yaw,0),nx=c.p[0]+f[0]*spd*dt,nz=c.p[2]+f[2]*spd*dt;let ny=c.p[1]+c.vy*dt;
  if(solidAt(nx+f[0]*2.3,ny+.6,nz+f[2]*2.3)||solidAt(nx,ny+.6,nz)){if(Math.abs(spd)>15){hurtCar(c,(Math.abs(spd)-12)*3,"x");if(c===P.veh){SND.crash(Math.abs(spd));shake(.5)}}spd*=-.3}else{c.p[0]=nx;c.p[2]=nz}
  if(c.vy>0&&solidAt(c.p[0],ny+1.4,c.p[2])){c.vy=0;ny=c.p[1]}
  const fl=floorAt(c.p[0],c.p[2],Math.max(ny,c.p[1])+1),ground=inSea(c.p[0],c.p[2])&&fl<1?-.1:fl;
  c.spd=spd;c.v=[f[0]*spd,f[2]*spd];
  if(ny<=ground&&c.vy<=0){const hard=-c.vy;c.p[1]=ground;if(c.burn||hard<6){rdPuff(c,"u",4,1.1);const F=rdFrame(c);for(let k=0;k<14;k++){const a=k/14*TAU,o=mv3(F,0,.1,0);part([o[0]+Math.cos(a)*1.2,o[1]+.1,o[2]+Math.sin(a)*1.6],[Math.cos(a)*rr(6,10),rr(.3,1.2),Math.sin(a)*rr(6,10)],rr(.5,.8),[.96,.97,1],rr(.35,.55),-.3,0,"air")}noise(.45,2200,.5,.1,"highpass")}return rdLand(c,hard)}
  c.p[1]=Math.min(ny,380);
  if(fire.u)rdPuff(c,"u",1);if(fire.r)rdPuff(c,"r",1);if(fire.n)rdPuff(c,"n",1);if(fire.s)rdPuff(c,fire.s>0?"sl":"sr",1,.6);if(fire.u||fire.r||fire.n)rdHiss(.045);
  if(!gas&&(lift||thr)&&(!R.emptyT||R.T-R.emptyT>1.2)){R.emptyT=R.T;R.toast={text:L("Air tank empty: land and drive to refill","Serbatoio d'aria vuoto: atterra e guida per ricaricare"),t:1.6}}
  engineSet(.3+Math.min(.6,Math.abs(spd)/90));vehTail(c,dt);return true}
// back on the wheels: upright and done turning = the combo pays out; mid-flip or upside down = you bail
function rdLand(c,hard){const up=!c.trick&&Math.abs(c.rollB||0)<.5&&Math.cos(c.roll||0)>.6&&Math.cos(c.pitch||0)>.6,tr=c.tricks||[];
  c.hov=0;c.land=0;c.air=0;c.vy=0;c.pitch=0;c.roll=0;c.pitchB=0;c.rollB=0;c.trick=null;c.tricks=[];rdPuff(c,"u",2,.7);
  if(!up){hurtCar(c,55,"x");if(c===P.veh){SND.crash(30);shake(.7)}c.spd*=.3;R.big={t:2.5,a:L("Bailed!","Caduta!"),b:L("Land on your wheels to keep the tricks","Atterra sulle ruote per tenere i trick")};return true}
  if(hard>24){hurtCar(c,(hard-24)*4,"x");shake(.4)}else SND.thud();
  if(tr.length){const names=[];let last=null,cnt=0;const push=()=>{if(last){const nm=L(...RD_TRICK[last]);names.push(cnt>1?(cnt===2?L("Double ","Doppio "):cnt===3?L("Triple ","Triplo "):cnt+"x ")+nm.toLowerCase():nm)}};
    for(const t of tr){if(t===last)cnt++;else{push();last=t;cnt=1}}push();const n=tr.length,v=payOut(payOf(250*n*(n+1)/2,12*n*(n+1)/2),false);SND.win();
    R.big={t:3.2,a:names.join(" + "),b:`${n>1?n+L(" tricks · "," trick · "):""}+${fmt(v)} Duecks`}}
  return true}
function hoverToggle(){const c=P.veh;if(!c||!CM[c.m].hover||c.dead||c.hov)return;if((c.tank??1)>.12)rdLaunch(c);else R.toast={text:L("Air tank empty: drive to refill","Serbatoio vuoto: guida per ricaricare"),t:1.6}}
function drawRoadster(c){const F=rdFrame(c),col=c.blown?[.12,.11,.1]:c.col,dk=[.06,.06,.07],gl=[.12,.15,.2],nt=W.night&&!c.blown;MT=17;
  bx(F,0,.42,0,.93,.2,1.98,col);bx(sub(F,0,.55,-1.5,rot(0,-.13)),0,0,0,.9,.1,.55,col);bx(F,0,.66,1.25,.9,.1,.72,col);for(const s of[-1,1]){bx(F,s*.9,.62,-.1,.06,.12,1.1,col);bx(F,s*.95,.3,0,.03,.07,1.7,dk)}
  MT=7;bx(sub(F,0,.92,-.42,rot(0,.6)),0,0,0,.82,.26,.015,c.blown?dk:gl);MT=4;bx(sub(F,0,.92,-.42,rot(0,.6)),0,.27,0,.84,.02,.03,dk);
  MT=12;for(const s of[-1,1]){bx(F,s*.42,.6,.35,.3,.1,.3,[.13,.12,.12]);bx(F,s*.42,.9,.62,.3,.28,.07,[.13,.12,.12])}
  if(c===P.veh&&!FP()){const L_=myLook();MT=12;bx(F,-.42,.95,.38,.22,.24,.14,L_[0]);MT=11;bx(F,-.42,1.36,.38,.15,.17,.15,L_[2]);MT=0;bx(F,-.42,1.52,.42,.16,.05,.16,[.18,.12,.08])}
  MT=7;for(const s of[-1,1])bx(F,s*.6,.52,-1.99,.2,.05,.02,[1,1,.92],nt?2.2:.5);bx(F,0,.64,1.99,.82,.035,.02,[1,.08,.1],nt?1.6:.7);
  // the thruster nozzles: little dark ports with a steel rim, white-hot when they fire
  const fr=c.hov&&c.fire||{};MT=4;for(const set of["r","u","n","sl","sr"])for(const z of RD_NZ[set]){const Fz=sub(F,z[0]-z[3]*.03,z[1]-z[4]*.03,z[2]-z[5]*.03,z[4]?ID:z[3]?rot(0,0,Math.PI/2):rot(0,Math.PI/2));cyl(Fz,0,0,0,.075,.04,[.55,.56,.6],0,8);cyl(Fz,0,.005,0,.05,.045,[.02,.02,.03],0,8);
    const on=(set==="r"&&fr.r)||(set==="u"&&fr.u)||(set==="n"&&fr.n)||(set==="sl"&&fr.s>0)||(set==="sr"&&fr.s<0)||(c.trick&&set===(c.trick.ax==="p"?(c.trick.dir<0?"r":"n"):(c.trick.dir<0?"sr":"sl")));
    if(on&&!c.blown){const d=mv(F.R,z[3],z[4],z[5]),o=mv3(F,z[0],z[1],z[2]),fl=rr(.85,1.15);MT=0;glow(o[0]+d[0]*.15,o[1]+d[1]*.15,o[2]+d[2]*.15,.5,[1,1,1],.6);
      // the jet itself: a dense white cone of expanding gas, opaque at the nozzle and thinning out
      for(let k=0;k<10;k++){const t=(.1+k*.3)*fl;puff(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t,(.07+k*.1+k*k*.008)*fl,[.98,.99,1],Math.max(.12,1-k*.09))}MT=4}}
  MT=4;for(const[fx,fz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const R2=rot(fz<0?(c.steer||0)*.45:0,-(c.wheel||0),Math.PI/2),Wf=sub(F,fx*.95,.33,fz*1.3,R2);cyl(Wf,0,0,0,.33,.12,dk,0,12);cyl(Wf,0,0,0,.2,.13,[.75,.75,.78],0,10)}
  MT=0;if(c.dead&&!c.blown)glow(c.p[0],c.p[1]+1,c.p[2],2,[1,.5,.15],1.2)}
function rdHud(g,w,h,txt,c){const t=c.tank??1,alt=Math.max(0,Math.round(c.p[1]-floorAt(c.p[0],c.p[2],c.p[1]+1))),bw=180,x=w/2-bw/2,y=h-138;
  g.fillStyle="rgba(0,0,0,.45)";g.fillRect(x-2,y-2,bw+4,10);g.fillStyle=t<.2?"#ff7a5a":"#e8f4ff";g.fillRect(x,y,bw*t,6);
  g.font="700 10px 'DM Sans',sans-serif";txt(L("AIR","ARIA"),x-16,y+6,"#cfe3f4");
  g.font="700 13px 'DM Sans',sans-serif";txt(c.hov?L(`THRUSTERS · ${alt} m · Space lift · W/S thrust · Shift+W/S flip · Shift+A/D roll`,`PROPULSORI · ${alt} m · Spazio su · W/S spinta · Shift+W/S salto · Shift+A/D avvitamento`):L("Space: fire the thrusters","Spazio: accendi i propulsori"),w/2,y-10,c.hov?"#e8f4ff":"#ffffff")}
// ---------- waking up at the hospital ----------
LOOKX.medic=s=>["#f4f4f4","#8ac8d8",s,"#8ac8d8","none"];LOOKX.nurse=s=>["#8ac8d8","#8ac8d8",s,"#f4f4f4","bun"];
function hospLife(){const h=W.hosp;npc("clerk",h[0]+1.5,h[1]-2.6,-Math.PI/2,{look:"medic"});npc("clerk",h[0]+1.4,h[1]+2.8,-Math.PI/2,{look:"nurse"});W.park.push({x:h[0]-3,z:h[1]+8,yaw:0,veh:"van",col:"#f4f4f0"})}
function hospWake(){R.big={t:4,a:L("Ospedale","Ospedale"),b:L("The doctors patched you up. Back on your feet!","I medici ti hanno rimesso in sesto. Di nuovo in piedi!")};tone(660,.15,"sine",.06);tone(880,.2,"sine",.06,.15)}
// ---------- the club grows: eight more rooms and a rooftop ----------
const RT=Y0+9;
function room(x0,z0,x1,z1,o){const t=.35,h=o.h||5.5,dh=2.9,wc=o.wall||"#2a2a32",ic=o.inner||"#1a1420";
  const segs=(f,s0,s1)=>{const ds=(o.doors||[]).filter(d=>d[0]===f).sort((a,b)=>a[1]-b[1]),out=[];let u=s0;for(const d of ds){const w=d[2]||2.2;out.push([u,d[1]-w/2,0],[d[1]-w/2,d[1]+w/2,1]);u=d[1]+w/2}out.push([u,s1,0]);return out};
  const wall=(f,u0,u1,y,hh)=>{if(f===0)B(u0,z0,u1,z0+t,hh,wc,y);else if(f===1)B(u0,z1-t,u1,z1,hh,wc,y);else if(f===2)B(x0,u0,x0+t,u1,hh,wc,y);else B(x1-t,u0,x1,u1,hh,wc,y)};
  const ven=(f,u0,u1,y,hh)=>{const e=.025;if(f===0)D(u0,z0+t,u1,z0+t+e,hh,ic,y);else if(f===1)D(u0,z1-t-e,u1,z1-t,hh,ic,y);else if(f===2)D(x0+t,u0,x0+t+e,u1,hh,ic,y);else D(x1-t-e,u0,x1-t,u1,hh,ic,y)};
  withM(2,()=>{for(let f=0;f<4;f++){const[s0,s1]=f<2?[x0,x1]:[z0+t,z1-t];for(const[u0,u1,dr]of segs(f,s0,s1)){if(u1-u0<.01)continue;wall(f,u0,u1,dr?Y0+dh:Y0,dr?h-dh:h)}}if(o.roof!==false)B(x0,z0,x1,z1,9-h,wc,Y0+h)});
  withM(o.im||12,()=>{for(let f=0;f<4;f++){const[s0,s1]=f<2?[x0+t,x1-t]:[z0+t,z1-t];for(const[u0,u1,dr]of segs(f,s0,s1)){if(u1-u0<.01)continue;ven(f,u0,u1,dr?Y0+dh:Y0,dr?h-dh:h)}}});
  withM(o.fm||21,()=>D(x0+t,z0+t,x1-t,z1-t,.02,o.floor||"#1e1a22",Y0));if(o.roof!==false)withM(11,()=>D(x0+t,z0+t,x1-t,z1-t,.05,o.ceil||"#120e18",Y0+h-.05));
  if(o.lc)LT((x0+x1)/2,Y0+h-.9,(z0+z1)/2,Math.max(x1-x0,z1-z0)*.7,o.lc)}
function neonStrip(x0,z0,x1,z1,y,c){withM(7,()=>D(x0,z0,x1,z1,.07,c,y,1.6,7))}
function lsofa(x0,z0,x1,z1,c,back){withM(12,()=>{B(x0,z0,x1,z1,.45,c,Y0);if(back==="n")B(x0,z0,x1,z0+.3,1,c,Y0);if(back==="s")B(x0,z1-.3,x1,z1,1,c,Y0);if(back==="w")B(x0,z0,x0+.3,z1,1,c,Y0);if(back==="e")B(x1-.3,z0,x1,z1,1,c,Y0)})}
function clubRooms(){const Y=Y0;
  room(92,50.5,110,66,{doors:[[1,101]],lc:"#ff3a8a",floor:"#1a1224"});room(92,66,110,80,{doors:[[0,101],[2,71.6],[1,101]],lc:"#3affc8",floor:"#14201c"});
  room(92,80,110,96,{doors:[[0,101],[2,88],[1,101]],lc:"#ffcf6a",floor:"#3a0a12",inner:"#2a0a10"});room(60,74,92,96,{doors:[[0,82.5],[2,85],[3,88],[1,70],[1,83]],lc:"#3a8aff",floor:"#0e1424"});
  room(50.5,74,60,96,{doors:[[3,85]],lc:"#ff9a3a",floor:"#2a1a12",inner:"#24140e"});room(50.5,96,78,109.5,{roof:false,h:3.4,doors:[[0,70],[1,64,2.8]],floor:"#4a6a3a",fm:20,wall:"#e8dcc4",inner:"#e8dcc4",im:2});
  room(78,96,88,109.5,{doors:[[0,83]],lc:"#e8f4ff",floor:"#e8e8ec",fm:5,inner:"#d8dce4"});room(88,96,110,109.5,{doors:[[0,101],[1,99,2.6]],lc:"#ffd8a0",floor:"#2a2226"});
  withM(7,()=>D(98,109.5,100,109.6,.4,"#ff2a5a",Y+3.2,1.6,7));
  // karaoke: a stage, a big lyrics screen and a crowd singing along
  withM(3,()=>B(94,50.9,108,54.6,.4,"#141418",Y));withM(7,()=>D(95.5,50.9,106.5,51,3,"#101a3a",Y+1.3,.5,7));neonText("VOLARE OH OH",101,Y+3,51.02,1,.17,"#ffffff",2);neonText("KARAOKE",101,Y+4.2,51.02,1,.13,"#ff3a8a",2.4);
  withM(4,()=>D(100.95,53.2,101.05,53.3,1.4,"#8a8a8a",Y+.4));npc("dancer",101,53.9,Math.PI,{look:"dancer",py:Y+.4});
  for(const[x,z]of[[95,58],[99,60],[103,58],[107,60],[97,63],[105,63]])npc(Math.random()<.5?"dancer2":"guest",x,z,0,{look:"guest"});lsofa(93,64,99,65.3,"#6a1a4a","s");lsofa(103,64,109,65.3,"#6a1a4a","s");
  for(let z=52;z<65;z+=3)neonStrip(109.6,z,109.65,z+1.6,Y+2.6,"#ff3a8a");
  // the games room: pool tables, arcade cabinets, darts, table football
  for(const z of[69,75]){withM(3,()=>B(94.5,z,98.5,z+2,.8,"#4a2a1a",Y));withM(12,()=>D(94.7,z+.2,98.3,z+1.8,.03,"#1a6a3a",Y+.8));for(let k=0;k<5;k++)withM(4,()=>D(95.5+k*.5,z+.9,95.6+k*.5,z+1,.08,sp(["#f4f4f4","#c9252b","#e8c040","#2a5aa8","#111"]),Y+.83))}
  for(let z=67.5;z<79;z+=1.5)withM(3,()=>{B(108.6,z,109.6,z+1.1,1.9,"#18181c",Y)});withM(3,()=>B(101,73.2,104,74.4,.9,"#2a5a3a",Y));
  withM(4,()=>{D(103.4,79.58,104.6,79.62,1.2,"#1a1a1a",Y+1.3);D(103.7,79.55,104.3,79.6,.6,"#c9252b",Y+1.6)});for(const[x,z]of[[96.5,72.2],[97,78],[102.5,72],[102.5,75.6],[106.5,70]])npc("guest",x,z,rr(0,TAU));
  // the casino: roulette, cards, a wall of slot machines under a chandelier
  rug(93,81,109,95,"#5a0a14","#7a1420");withM(3,()=>B(95,83,99,86,.85,"#3a1a0a",Y));withM(12,()=>D(95.2,83.2,98.8,85.8,.03,"#1a6a3a",Y+.85));
  for(const[x,z]of[[103,84],[103,90]]){withM(3,()=>B(x-1.6,z-1,x+1.6,z+1,.8,"#3a1a0a",Y));withM(12,()=>D(x-1.45,z-.85,x+1.45,z+.85,.03,"#1a6a3a",Y+.8));npc("clerk",x,z-1.6,Math.PI,{look:"suit"});for(const s of[-1,1])npc("guest",x+s*1.1,z+1.6,0)}
  npc("clerk",97,82.3,Math.PI,{look:"suit"});for(const x of[95.6,97.8])npc("guest",x,86.9,0);
  for(let z=81.5;z<95;z+=1.3)withM(3,()=>B(108.7,z,109.6,z+1,1.8,"#3a2a10",Y));withM(4,()=>{D(100.6,87.6,101.4,88.4,.6,"#d8b04a",Y+4.3);D(99.8,86.8,102.2,89.2,.1,"#d8b04a",Y+4.2)});GL(101,Y+4,88,1,"#ffe8b0",1.6);
  // Sala Blu: a second dance floor, a DJ and lasers
  withM(3,()=>B(69,93,81,95.6,1.15,"#101018",Y));withM(7,()=>D(68,95.55,82,95.6,3.4,"#0a1a4a",Y+1.3,.6,7));npc("dj",75,94.6,0,{look:"dj",py:Y});
  for(let k=0;k<16;k++){const x=67+(k%4)*5.4+sr.r()*2,z=78+Math.floor(k/4)*3.2+sr.r()*1.5;npc(k%3?"dancer":"dancer2",x,z,Math.atan2(75-x,-(94-z))+rr(-.5,.5),{look:"dancer"})}
  neonText("SALA BLU",75,Y+4.5,95.5,0,.25,"#3a8aff",2.4);for(let x=61;x<91;x+=6)neonStrip(x,74.4,x+3,74.45,Y+3.2,"#3a8aff");
  // the cocktail lounge: a long bar, velvet sofas, candles, a piano
  counter(52.6,76,53.8,94);withM(5,()=>{for(const y of[1.3,2,2.7])D(50.9,76,51.6,94,.05,"#2a1a12",Y+y)});withM(7,()=>{D(50.86,76,50.9,94,2.2,"#ffb04a",Y+1.1,.6,7);for(let z=76.3;z<94;z+=.45)for(const y of[1.36,2.06])D(51.05,z,51.3,z+.24,.4,sp(["#2f8a4a","#c8a040","#8a1a2a","#e8e8e8","#4a2a8a"]),Y+y,.4,7)});
  npc("clerk",51.9,85,Math.PI/2,{look:"suit"});lsofa(57.6,77,59.6,82,"#5a0a2a","e");lsofa(57.6,87,59.6,92,"#5a0a2a","e");for(const z of[79.5,89.5]){table(56.2,z,1,1.2,"#1a1a1e");GL(56.2,Y+.95,z,.25,"#ffb04a",2)}
  withM(3,()=>B(55,93.2,57.6,95.4,1,"#0a0a0c",Y));for(const[x,z]of[[55.5,79],[55.6,88],[54.6,84],[56.5,84]])npc("guest",x,z,rr(0,TAU));
  // the garden courtyard: a fountain, palms with fairy lights, tables under the stars
  fountain(64,103);for(const[x,z]of[[53,98.5],[75.5,98.5],[53,107],[75.5,107]])cpalm(x,z,.75);for(const[x,z]of[[57,100],[71,100],[57,106.5],[71,106.5]]){table(x,z,1.1,1.1,"#e8e4dc");chairs(x,z,1.1,1.1)}
  for(let k=0;k<28;k++){const t=k/27;GL(lerp(51.5,77,t),Y+3.2-Math.sin(t*Math.PI*3)*.4,98,.18,"#ffe08a",W.night?2:.6);GL(lerp(51.5,77,t),Y+3.2-Math.sin(t*Math.PI*3)*.4,108,.18,"#ffe08a",W.night?2:.6)}
  for(const[x,z]of[[58,101],[70,101.5],[56,105.5],[72,105.6],[66,98.2],[62,108]])npc("guest",x,z,rr(0,TAU));
  // the restrooms: mirrors, sinks and a neon sign
  withM(5,()=>{for(let x=79;x<87;x+=2.2){B(x,96.4,x+1.4,97,.9,"#f4f4f4",Y)}});withM(7,()=>D(78.8,96.38,87.2,96.42,1.2,"#b8d8e8",Y+1.2,.3,7));neonText("WC",83,Y+3.2,96.42,1,.2,"#3affc8",2);
  withM(5,()=>{for(let x=79;x<87;x+=2.6)D(x,104,x+.08,109.1,2.2,"#c8ccd4",Y)});npc("guest",80.5,97.6,0);
  // the lobby with the lift up to the rooftop
  withM(4,()=>{D(109.55,101.6,109.62,104.4,2.9,"#d8b04a",Y);D(109.5,102.95,109.6,103.05,2.9,"#5a4a20",Y)});GL(109.4,Y+1.4,105,.18,"#ff3a3a",2);lsofa(89,104,94,106,"#3a2a4a","w");plant(90,98);plant(95,108.5);
  npc("bouncer",106.5,100.5,-Math.PI/2,{look:"bouncer"});W.lifts=[[107.6,103,Y,104,103,RT]];
  // up top: a pool, a bar, a DJ and the whole city lit up below
  const rail=(x0,z0,x1,z1)=>withM(4,()=>{B(x0,z0,x1,z1,1.1,"#c8c8cc",RT)});rail(60,50.4,110,50.6);rail(109.9,50.5,110.1,109.5);rail(78,109.4,110,109.6);rail(77.9,96,78.1,109.5);rail(50.5,95.9,78,96.1);rail(50.4,74,50.6,96);rail(50.5,73.9,60,74.1);rail(59.9,50.5,60.1,74);
  withM(4,()=>{B(105.6,100.5,109.6,105.5,3,"#2a2a32",RT);D(105.55,101.6,105.6,104.4,2.6,"#d8b04a",RT)});
  withM(5,()=>{B(64,78,86,78.4,.45,"#e8e8ec",RT);B(64,91.6,86,92,.45,"#e8e8ec",RT);B(64,78,64.4,92,.45,"#e8e8ec",RT);B(85.6,78,86,92,.45,"#e8e8ec",RT)});withM(6,()=>D(64.4,78.4,85.6,91.6,.05,"#2ab8e8",RT+.3,.5));
  for(let x=66;x<85;x+=4)GL(x,RT+.2,85,.5,"#6ae8ff",1.4);for(let x=65.5;x<85;x+=3.2){withM(12,()=>{D(x,92.6,x+1.2,94.6,.35,"#f4f4f4",RT);D(x,94.3,x+1.2,94.6,.7,"#f4f4f4",RT+.35)})}
  for(const x of[68,76,84])withM(12,()=>{D(x-.05,93,x+.05,93.1,2.4,"#c8c8cc",RT);D(x-1.4,92,x+1.4,94.2,.12,x===76?"#ff5a8a":"#f4f4f4",RT+2.4)});
  withM(3,()=>{B(95,84,108,85.2,1.05,"#1a1a1e",RT);D(94.9,83.9,108.1,85.3,.06,"#d8b04a",RT+1.05)});withM(7,()=>{for(let x=95.5;x<107.5;x+=.6)D(x,82.4,x+.25,82.65,.4,sp(["#2f8a4a","#c8a040","#8a1a2a","#e8e8e8","#ff8ad8"]),RT+1.2,.4,7)});
  npc("clerk",101.5,83.2,Math.PI,{look:"suit",py:RT});neonText("ROOF BAR",101.5,RT+2.3,82.2,1,.18,"#ff8ad8",2);
  withM(3,()=>B(72,51.8,80,53.6,1.15,"#101018",RT));npc("dj",76,52.4,Math.PI,{look:"dj",py:RT});for(const x of[71,81])withM(3,()=>B(x-.7,51.3,x+.7,52.6,2.2,"#121216",RT));
  for(let k=0;k<14;k++){const x=66+(k%5)*4.2+sr.r(),z=57+Math.floor(k/5)*4+sr.r()*1.5;npc(k%2?"dancer":"dancer2",x,z,Math.atan2(76-x,-(52.6-z)),{look:"dancer",py:RT})}
  for(const[x,z]of[[96,90],[100,90],[104,90],[98,94],[106,94],[96,60],[104,62],[100,70]])npc("guest",x,z,rr(0,TAU),{py:RT});
  for(const[x,z]of[[62,52],[62,72],[90,52],[90,72],[108,52],[108,78],[52,76],[52,94]])withM(5,()=>{B(x-.6,z-.6,x+.6,z+.6,.7,"#b86a4a",RT);D(x-.15,z-.15,x+.15,z+.15,3.4,"#7a5a3a",RT+.7);for(let k=0;k<5;k++){const a=k/5*TAU;D(x+Math.cos(a)*.7-.5,z+Math.sin(a)*.7-.5,x+Math.cos(a)*.7+.5,z+Math.sin(a)*.7+.5,.12,"#3f8a3a",RT+4)}});
  for(const[a,b]of[[[60.5,51],[109.5,51]],[[60.5,73],[109.5,73]],[[60.5,51],[60.5,73]],[[109.5,51],[109.5,95]]])for(let k=0;k<=30;k++){const t=k/30;GL(lerp(a[0],b[0],t),RT+3.4-Math.sin(t*Math.PI*6)*.25,lerp(a[1],b[1],t),.16,["#ffd84a","#ff5a8a","#3affc8"][k%3],W.night?2.2:.7)}
  neonText("ROSSO ROOFTOP",85,RT+1.25,50.35,0,.3,"#ff2a5a",2.6);LT(76,RT+4,62,22,"#ff5aa0");LT(75,RT+3,85,20,"#6ae8ff");
  W.icons.push({x:101,z:103,k:"lift",n:["Club lift to the rooftop","Ascensore per la terrazza"]})}
function liftNear(){if(!P||P.veh||P.dead||!W.lifts)return null;for(const l of W.lifts){if(hyp(l[0]-P.p[0],l[1]-P.p[2])<1.7&&Math.abs(P.p[1]-l[2])<1.5)return[l,0];if(hyp(l[3]-P.p[0],l[4]-P.p[2])<1.7&&Math.abs(P.p[1]-l[5])<1.5)return[l,1]}return null}
function liftUse(){const n=liftNear();if(!n)return false;const[l,top]=n;P.p=top?[l[0]-1.2,l[2],l[1]]:[l[3]-1.3,l[5],l[4]];P.v=[0,0,0];P.yaw=-Math.PI/2;P.by=P.yaw;camSm=null;tone(988,.12,"sine",.05);tone(1319,.18,"sine",.05,.14);
  R.toast={text:top?L("Down to the lobby","Giù nella hall"):L("Up to the rooftop!","Su in terrazza!"),t:1.6};return true}
function clubRoomsFX(){if(!R||hyp(camP[0]-85,camP[2]-80)>90)return;const T_=R.T,Y=Y0;
  // Sala Blu's floor: waves of blue light
  for(let i=0;i<8;i++)for(let j=0;j<5;j++){const v=.5+.5*Math.sin(T_*3+i*.7+j*.9),c=[.1+.3*v*v,.3+.5*v,1];bx(FR0(66.5+i*2.5,Y+.03,79+j*2.6,ID),0,0,0,1.15,.012,1.2,c,.3+1.2*v)}
  for(let k=0;k<6;k++){const a=Math.sin(T_*.9+k)*.9,c=[[.2,.6,1],[.3,1,.9],[.7,.3,1]][k%3];streak([71+k*1.6,Y+3,94.5],[75+Math.sin(a)*16,Y+.2+((k*7)%3),80+Math.cos(a)*3],c,.02,3)}
  // the roulette wheel turns; the slot machines and arcade screens flicker
  const Fw=FR0(97,Y+.9,84.5,ID);MT=4;cyl(Fw,0,0,0,.55,.03,[.35,.2,.1],0,14);for(let k=0;k<6;k++)bx(sub(Fw,0,.04,0,rot(T_*2.5+k*Math.PI/6)),0,0,0,.5,.01,.04,k%2?[.8,.1,.1]:[.08,.08,.08]);MT=0;
  for(let z=81.5,k=0;z<95;z+=1.3,k++){MT=7;bx(FR0(108.65,Y+1.3,z+.5,ID),0,0,0,.02,.3,.35,[1,.8,.3],Math.sin(T_*6+k*1.7)>.3?1.8:.4);bx(FR0(108.9,Y+1.95,z+.5,ID),0,0,0,.2,.08,.4,[1,.2,.3],(Math.floor(T_*4)+k)%3?.3:2)}
  for(let z=67.5,k=0;z<79;z+=1.5,k++){MT=7;bx(FR0(108.55,Y+1.35,z+.55,ID),0,0,0,.02,.35,.4,[[.3,1,.6],[1,.4,.8],[.4,.6,1]][k%3],.8+Math.random()*.6)}
  // the karaoke ball bounces along the words
  const u=(T_*.4)%1;glow(101+3.9-u*7.8,Y+3.35+Math.abs(Math.sin(T_*7))*.35,51.1,.22,[1,1,1],2.5);MT=0}

function xUse(){return liftUse()||fishUse()||petDog()}
function xPrompt(){const l=liftNear();if(l)return L("Press E: ","Premi E: ")+(l[1]?L("lift down to the lobby","ascensore giù nella hall"):L("lift up to the rooftop","ascensore per la terrazza"));
  if(R.fish)return R.fish.bite>0?L("Press E: strike!","Premi E: ferra!"):L("Fishing… (E to reel in)","Pesca… (E per riavvolgere)");if(fishNear())return L("Press E: fish","Premi E: pesca");const d=dogNear();if(d)return L("Press E: pet ","Premi E: accarezza ")+d.name;return null}

// ---------- menus ----------
function menu(){st="menu";paused=false;unlock();engine(null);radioOff();song(true,0);const z=famS();
  if(!PCOK){ui(`<div class="dcp menu codp"><h2>La <i>Famiglia</i></h2><p>${L("The 3D city needs a computer with a mouse and keyboard. On this device you can play the classic La Famiglia.","La città in 3D richiede un computer con mouse e tastiera. Su questo dispositivo puoi giocare a La Famiglia classica.")}</p><div class="dcbtns"><button class="big" data-act="classic" data-go=1>${L("Play the classic version","Gioca la versione classica")}</button><button data-act="back">← ${L("Back to the games","Torna ai giochi")}</button></div></div>`);return}
  ui(`<div class="dcp menu codp"><h2>La <i>Famiglia</i></h2><p class="codsub">Porto Dueck</p>
   <div class="dcbtns"><button class="big" data-act="play" data-go=1>${R?L("Back to the city","Torna in città"):z.st||z.earned?L("Continue","Continua"):L("Arrive in Porto Dueck","Arriva a Porto Dueck")} <small>${L("story","storia")} ${Math.min(z.st,MIS.length)}/${MIS.length}</small></button>
   <button data-act="set">${L("Settings","Impostazioni")}</button><button data-act="classic">${L("Classic top-down version","Versione classica dall'alto")}</button></div>
   <ul class="nskeys nsrk"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${L("walk or drive","cammina o guida")} · ${L("mouse: look","mouse: guarda")} · <kbd>Shift</kbd> ${L("run","corri")}</li><li><kbd>F</kbd> ${L("get in or out of a car (or take one)","sali o scendi dall'auto (o rubala)")} · <kbd>Space</kbd> ${L("handbrake / jump","freno a mano / salta")}</li>
   <li>${L("Left click: shoot or punch · right click: aim","Sinistro: spara o pugno · destro: mira")} · <kbd>R</kbd> ${L("reload","ricarica")} · <kbd>1</kbd>–<kbd>0</kbd> ${L("weapons","armi")} · <kbd>X</kbd> ${L("kick","calcio")}</li><li><kbd>E</kbd> ${L("use: shops, the Don, doors","usa: negozi, il Don")} · <kbd>M</kbd> ${L("map","mappa")} · <kbd>V</kbd> ${L("camera","visuale")} · <kbd>C</kbd> ${L("crouch","accovacciati")}</li><li><kbd>Shift</kbd> ${L("on a Vespa: wheelie","in Vespa: impennata")} · <kbd>N</kbd> ${L("car radio","radio")} · <kbd>H</kbd> ${L("horn","clacson")} · <kbd>Esc</kbd> ${L("pause","pausa")}</li><li>${L("On the map: 🏁 street races, 🔥 rampages, ⤴ stunt jumps","Sulla mappa: 🏁 gare, 🔥 furie, ⤴ salti acrobatici")}</li></ul>
   <div class="dcbtns"><button data-act="back">← ${L("Back to the games","Torna ai giochi")}</button></div><p class="dchint">${L(`Earned ${fmt(z.earned)} Duecks · ${z.jobs} jobs · ${z.can.length}/30 golden cannoli · ${z.stunts.length}/9 stunt jumps`,`Guadagnati ${fmt(z.earned)} Dueck · ${z.jobs} lavori · ${z.can.length}/30 cannoli d'oro · ${z.stunts.length}/9 salti`)}</p></div>`)}
function setMenu(){const z=famS(),sa=[L("Confetti (no sauce)","Coriandoli (niente sugo)"),L("Light sauce","Sugo leggero"),L("Full sauce","Sugo pieno")],td=[L("Morning","Mattina"),L("Sunset","Tramonto"),L("Night","Notte")];
  ui(`<div class="dcp menu codp"><h2>${L("Settings","Impostazioni")}</h2><h3>${L("Graphics","Grafica")}</h3><div class="dcbtns">${QN.map((t,i)=>`<button data-gq="${i}" class="${GQ()===i?"on":""}">${N(t)}</button>`).join("")}</div><p class="dchint">${L("Fast suits school laptops. Ultra adds sharp shadows and full resolution.","Veloce va bene per i portatili della scuola. Ultra aggiunge ombre nitide e piena risoluzione.")}</p>
  <h3>${L("Camera on foot","Visuale a piedi")}</h3><div class="dcbtns"><button data-cam="0" class="${z.cam===0?"on":""}">${L("Over the shoulder","Sopra la spalla")}</button><button data-cam="1" class="${z.cam===1?"on":""}">${L("First person","Prima persona")}</button></div>
  <h3>${L("Time of day","Ora del giorno")}</h3><div class="dcbtns">${td.map((t,i)=>`<button data-tod="${i}" class="${z.tod===i?"on":""}">${t}</button>`).join("")}</div>
  <h3>${L("Sauce","Sugo")}</h3><div class="dcbtns">${sa.map((t,i)=>`<button data-sauce="${i}" class="${z.sauce===i?"on":""}">${t}</button>`).join("")}</div>
  <h3>${L("Mouse speed","Velocità mouse")} <small>${z.sens.toFixed(1)}×</small></h3><div class="dcbtns"><button data-sens="-1">−</button><button data-sens="1">+</button></div><div class="dcbtns"><button data-act="${R?"pause":"menu"}" data-go=1>← ${L("Done","Fatto")}</button></div></div>`)}
function play(){if(!initGL()){menu();return}song(false);if(R){st="play";paused=false;hideUI();lock();lastF=0;return}
  st="load";ui(`<div class="dcp menu codp"><h2>Porto <i>Dueck</i></h2><p>${L("Building the city…","Costruisco la città…")}</p></div>`);setTimeout(()=>{try{newRun()}catch(e){console.error(e)}st="play";hideUI();lock();lastF=0},40)}
function pause(){if(st!=="play"||paused)return;paused=true;K={};MB=[0,0];unlock();radioOff();ui(`<div class="dcp menu codp"><h2>${L("Paused","Pausa")}</h2><p>${R.obj||""}</p>
  <div class="dcbtns"><button class="big" data-act="resume" data-go=1>${L("Resume","Riprendi")}</button><button data-act="map">${L("Map","Mappa")}</button><button data-act="set">${L("Settings","Impostazioni")}</button>${R.m?`<button data-act="abort">${L("Give up this mission","Abbandona la missione")}</button>`:""}<button class="red" data-act="quit">${L("Save and leave","Salva ed esci")}</button></div></div>`)}
function resume(){if(!paused)return;paused=false;hideUI();lock();lastF=0;if(P&&P.veh&&R.radio)radioOn(R.radio)}
// ---------- input ----------
let lockT=0;function lock(){try{const r=cv.requestPointerLock&&cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function unlock(){try{if(document.pointerLockElement===cv)document.exitPointerLock()}catch(e){}}
addEventListener("keydown",e=>{if(!isOpen||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.stopPropagation();const k=e.key.toLowerCase();
  if(st==="shop"){if(k==="escape"||(k==="m"&&shopK==="map")||(k==="e"&&shopK!=="map"&&!e.repeat&&false)){e.preventDefault();closeShop()}else if((k==="enter"||k===" ")&&!e.target.closest("button")){const b=uiEl().querySelector("[data-go]");if(b){e.preventDefault();b.click()}}return}
  if(k==="escape"){e.preventDefault();if(st==="play"){if(paused)resume();else pause()}else if(st==="menu")close(true);return}
  if(st!=="play"||paused){if((k==="enter"||k===" ")&&!e.target.closest("button")){const b=uiEl().querySelector("[data-go]");if(b){e.preventDefault();b.click()}}return}
  if([" ","tab","arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault();if(DRK[k]){if(!K[HK[k]]||HK[k]!==drk(k)){HK[k]=drk(k)}K[HK[k]]=true}else K[k]=true;K.shift=e.shiftKey;if(e.repeat||P.dead||P.rag)return;
  if(k==="f"){if(P.ent)return;if(P.veh)startExit();else{const c=nearCar();if(c)startEnter(c)}}
  else if(k==="e")interact();else if(k==="m"||k==="tab")bigMap();else if(k==="v"){famS().cam=famS().cam?0:1;camSm=null}
  else if(k==="n"&&P.veh){R.radio=((R.radio||0)+1)%(STATIONS.length+1);if(R.radio)radioOn(R.radio);else radioOff();R.toast={text:R.radio?"📻 "+N(STATIONS[R.radio-1]):L("Radio off","Radio spenta"),t:1.5}}
  else if(k==="h"&&P.veh){SND.horn(0);if(P.veh.cop)P.veh.siren=P.veh.siren?0:1;for(const o of ENTS)if(ET[o.k].civ&&!o.dead&&hyp(o.p[0]-P.p[0],o.p[2]-P.p[2])<8){o.flee=2;o.from=[P.p[0],P.p[2]]}}
  else if(k==="g"&&P.veh)hoverToggle();else if(k==="r")reload();else if(/^[0-9]$/.test(k))swapTo(k==="0"?9:+k-1);else if(k==="x"&&!P.veh)kickMove();else if(k==="q")swapTo(P.wi-1);else if((k==="c"||k==="control")&&!P.veh)P.crouch=P.crouch?0:1},true);
addEventListener("keyup",e=>{if(!isOpen)return;const k=e.key.toLowerCase();if(DRK[k]){K[HK[k]||k]=false;delete HK[k]}else K[k]=false;K.shift=e.shiftKey},true);
addEventListener("blur",()=>{K={};MB=[0,0];if(isOpen&&st==="play")pause()});
document.addEventListener("pointerlockchange",()=>{const was=locked;locked=document.pointerLockElement===cv;if(locked&&!was)lockT=performance.now();if(was&&!locked&&isOpen&&st==="play"&&!paused)pause()});
addEventListener("mousemove",e=>{if(!isOpen||st!=="play"||paused||!P)return;let mx=0,my=0;if(locked){if(performance.now()-lockT<150)return;mx=e.movementX;my=e.movementY;if(Math.abs(mx)>350||Math.abs(my)>350)return}else if(drag){mx=e.clientX-drag[0];my=e.clientY-drag[1];drag=[e.clientX,e.clientY]}else return;
  tlook(mx,my)});
function tlook(mx,my){if(!P)return;const d=WP[curW()],s=.0022*famS().sens*(P.veh?1:lerp(1,d.scope&&FP()?.25:.6,P.ads));P.yaw+=mx*s;const pf=P.veh&&CM[P.veh.m].fly;P.pitch=cl(P.pitch-my*s,P.veh?(pf?-1.3:-.6):-1.4,P.veh?(pf?1.3:.5):1.4);if(P.veh&&(mx||my))R.freeLook=1.6;if(FP()){swX=cl(swX+mx,-60,60);swY=cl(swY+my,-60,60)}}
function tcfg(){const ft=()=>P&&!P.veh,vh=()=>P&&!!P.veh;return{host:$("famw"),active:()=>isOpen&&st==="play"&&!paused&&!!P&&!P.dead,look:tlook,ls:1.5,btns:[
  {l:"<b>🔥</b>",big:1,r:26,b:40,hold:1,look:1,fn:v=>{MB[0]=v?1:0}},
  {l:"<b>◎</b><small>"+L("AIM","MIRA")+"</small>",tog:1,r:124,b:20,fn:v=>{MB[1]=v?1:0},show:ft},
  {l:()=>P&&P.veh?"<b>⤓</b><small>"+L("BRAKE","FRENO")+"</small>":"<b>⤒</b><small>"+L("JUMP","SALTA")+"</small>",k:" ",r:118,b:92},
  {l:()=>P&&P.veh?"<b>🚪</b><small>"+L("GET OUT","SCENDI")+"</small>":"<b>🚗</b><small>"+L("CAR","AUTO")+"</small>",k:"f",r:34,b:136},
  {l:"<b>↻</b>",sm:1,k:"r",r:110,b:164,show:ft},
  {l:"<b>⇩</b><small>"+L("CROUCH","GIÙ")+"</small>",k:"c",r:194,b:30,show:ft},
  {l:"<b>🦶</b>",k:"x",sm:1,r:196,b:104,show:ft},
  {l:"<b>⇄</b>",sm:1,r:160,b:150,fn:v=>{if(v&&P)swapTo(P.wi+1)}},
  {l:"<b>E</b>",sm:1,r:244,b:96,k:"e"},
  {l:"<b>📯</b>",sm:1,r:196,b:104,k:"h",show:()=>vh()&&!CM[P.veh.m].fly},{l:"<b>🚀</b>",sm:1,r:196,b:104,k:"r",show:()=>vh()&&(CM[P.veh.m].heli||CM[P.veh.m].jet)},{l:"<b>⬇</b>",sm:1,r:160,b:200,k:"control",show:()=>vh()&&(CM[P.veh.m].heli||P.veh.hov)},{l:"<b>📻</b>",sm:1,r:244,b:96,k:"n",show:vh},{l:"<b>🛸</b>",sm:1,r:244,b:150,k:"g",show:()=>vh()&&CM[P.veh.m].hover},
  {l:"<b>🗺</b>",sm:1,c:52,t:8,k:"m"},{l:"<b>🎥</b>",sm:1,c:-52,t:8,k:"v"},
  {l:"<b>❚❚</b>",sm:1,c:0,t:8,k:"escape"}]}}
function initInput(){if(initInput.done)return;initInput.done=1;
  cv.addEventListener("mousedown",e=>{if(st!=="play"||paused)return;if(!locked){lock();drag=[e.clientX,e.clientY]}MB[e.button===2?1:0]=1;e.preventDefault()});addEventListener("mouseup",e=>{if(!isOpen)return;MB[e.button===2?1:0]=0;drag=null});
  cv.addEventListener("contextmenu",e=>e.preventDefault());cv.addEventListener("wheel",e=>{if(st==="play"&&P&&!paused)swapTo(P.wi+(e.deltaY>0?1:-1))},{passive:true});
  uiEl().addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;SND.click();const z=famS();
    if(shopK&&st==="shop"&&(b.dataset.sh||b.dataset.gun||b.dataset.fit!=null||b.dataset.mis!=null)){shopAct(b);return}
    if(b.dataset.gq){z.gq=+b.dataset.gq;gqAuto=true;setMenu();return}if(b.dataset.cam){z.cam=+b.dataset.cam;camSm=null;setMenu();return}if(b.dataset.sauce){z.sauce=+b.dataset.sauce;setMenu();return}
    if(b.dataset.tod){const t=+b.dataset.tod;if(t!==z.tod){z.tod=t;if(R){ui(`<div class="dcp menu codp"><p>${L("Changing the light…","Cambio la luce…")}</p></div>`);setTimeout(()=>{rebuild();setMenu()},30);return}}setMenu();return}
    if(b.dataset.sens){z.sens=cl(z.sens+(+b.dataset.sens)*.1,.3,3);setMenu();return}
    const a=b.dataset.act;if(a==="back")close(true);else if(a==="play")play();else if(a==="set")setMenu();else if(a==="menu")menu();else if(a==="pause"){paused=false;pause()}
    else if(a==="resume")resume();else if(a==="map"){paused=false;st="play";bigMap()}else if(a==="abort"){fail(L("You walked away","Te ne sei andato"));resume()}
    else if(a==="quit"){saveAmmo();if(typeof save==="function")save(true);paused=false;R=null;P=null;clearAll();menu()}
    else if(a==="classic"){close(false);if(typeof MF!=="undefined")MF.open()}})}
function open(){closeAllWins();isOpen=true;$("famw").hidden=false;hideTip();cv=$("famgl");hud=$("famhud");hg=hud.getContext("2d");initInput();if(PCOK)initGL();menu();if(PCOK)TCH.attach(tcfg());lastF=0;if(!raf)raf=requestAnimationFrame(frame)}
function close(back){TCH.detach();unlock();engine(null);radioOff();song(false);if(P)saveAmmo();isOpen=false;paused=false;$("famw").hidden=true;hideUI();st="menu";R=null;P=null;clearAll();K={};MB=[0,0];shopK=null;if(typeof save==="function")save(true);if(back&&typeof openGames==="function")openGames()}
// ---------- the games room card ----------
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height,sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,"#2a3a7a");sk.addColorStop(.55,"#ff9a5a");sk.addColorStop(.75,"#ffcf8a");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#ffe0a0";g.beginPath();g.arc(w*.22,h*.6,26,0,TAU);g.fill();g.fillStyle="#2a4a6a";g.fillRect(0,h*.66,w,h*.34);g.fillStyle="rgba(255,220,160,.5)";for(let i=0;i<6;i++)g.fillRect(w*.12+i*6,h*.68+i*7,w*.2-i*8,2);
  const bl=[[.34,.42,"#3a2a3a"],[.42,.3,"#4a3040"],[.5,.36,"#3a2a3a"],[.58,.18,"#2a2030"],[.64,.26,"#4a3040"],[.72,.34,"#3a2a3a"],[.8,.22,"#2a2030"],[.88,.4,"#4a3040"],[.95,.3,"#3a2a3a"]];
  for(const[x,y,c]of bl){g.fillStyle=c;g.fillRect(w*x-16,h*y,34,h*.66-h*y);g.fillStyle="#ffcf7a";for(let k=0;k<6;k++)if((k*7+x*100)%3<1.6)g.fillRect(w*x-10+(k%2)*14,h*y+8+Math.floor(k/2)*14,6,7)}
  g.fillStyle="#b8a888";g.fillRect(0,h*.8,w,h*.2);g.fillStyle="#3a3a40";g.fillRect(0,h*.84,w,h*.16);g.fillStyle="#e8e4d8";for(let i=0;i<8;i++)g.fillRect(i*56+10,h*.92,26,3);
  g.fillStyle="#c9252b";g.beginPath();g.moveTo(w*.48,h*.92);g.lineTo(w*.5,h*.84);g.lineTo(w*.58,h*.82);g.lineTo(w*.66,h*.84);g.lineTo(w*.72,h*.86);g.lineTo(w*.72,h*.92);g.fill();g.fillStyle="#1a1a1e";for(const x of[.53,.68]){g.beginPath();g.arc(w*x,h*.925,7,0,TAU);g.fill()}
  g.fillStyle="#9ab0c0";g.fillRect(w*.54,h*.835,w*.08,h*.02);
  const man=(x,s)=>{g.fillStyle="#2a2a32";g.fillRect(x-9*s,h*.8-58*s,18*s,34*s);g.fillRect(x-7*s,h*.8-24*s,6*s,24*s);g.fillRect(x+1*s,h*.8-24*s,6*s,24*s);g.fillStyle="#f0c8a8";g.beginPath();g.arc(x,h*.8-66*s,8*s,0,TAU);g.fill();g.fillStyle="#1e1e22";g.fillRect(x-12*s,h*.8-73*s,24*s,3*s);g.fillRect(x-7*s,h*.8-80*s,14*s,8*s);g.fillStyle="#222";g.fillRect(x+6*s,h*.8-50*s,18*s,4*s)};man(w*.86,1.1);
  g.fillStyle="#ffd84a";g.font="20px sans-serif";g.textAlign="right";g.fillText("★★★☆☆",w-12,26);
  g.fillStyle="#fff";g.font="900 26px 'DM Sans',sans-serif";g.textAlign="left";g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.5)";g.strokeText("LA FAMIGLIA",14,34);g.fillText("LA FAMIGLIA",14,34)}
const stats=()=>famS();
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"fam",cv:()=>cv,ready:warmOK,
 pre(){$("famw").hidden=false;cv=$("famgl");hideUI();warm()},
 load(){hud=$("famhud");hg=hud.getContext("2d");if(!initGL())return false;const m=S.mute;S.mute=true;const z=famS();z.st=Math.max(z.st|0,3);z.tod=1;newRun();R.radio=0;R.subs=[];S.mute=m;st="play"},
 // the chase runs north up a long street; the cars are moved by hand, everything else is the live city
 shot(i){film.b=0;R.cam=null;R.want=0;for(const c of film.cs||[])c.gone=1;CARS.splice(0,CARS.length,...CARS.filter(c=>!(film.cs||[]).includes(c)));film.cs=[];P.veh=null;const X=-40,mk=(m,dx,dz,col)=>{const c=newCar(m,X+dx,118+dz,0,{...(col?{col}:{}),cop:m==="police"});if(!CARS.includes(c))CARS.push(c);c.fdx=dx;c.fdz=dz;c.ai=null;film.cs.push(c);return c};
  for(const c of CARS)if(Math.abs(c.p[0]-X)<6)c.p[0]+=400;if(i===1||i===0){mk("diavolo",i?1.6:1.6,0,"#d81e1e");mk("police",-1.6,9);mk("police",2.6,15);if(i)mk("police",-2.2,22)}
  if(i===2){P.p=[X+1,P.p[1],60];P.by=P.yaw=Math.PI;P.pitch=0;mk("limo",-2.6,-70);mk("police",2.8,-73);film.cs.forEach(c=>{c.fz=c.p[2]})}},
 run(dt,i,q){P.hp=100;P.inv=1;R.subs=[];R.big=null;R.want=0;const X=-40,z0=118-(i===1?46:34)*q*(film.d||3)*1;
  if(i<2){P.p=[X+30,P.p[1],z0+20];for(const c of film.cs){c.p[2]=z0+c.fdz-(c.cop?q*2.6:0);c.p[0]=X+c.fdx+Math.sin(T*1.7+c.fdz)*.9;c.yaw=Math.cos(T*1.7+c.fdz)*.07;c.v=[0,-40];c.spd=40;c.siren=c.cop?1:0;c.wheel=(c.wheel||0)+dt*60}}
  if(i===0)R.cam={t:9,noMe:1,eye:[X+lerp(-4.6,5.4,q),lerp(.75,1.5,q),z0-lerp(8,6.4,q)],at:[X+1,1,z0+5]};
  if(i===1)R.cam={t:9,noMe:1,eye:[X+lerp(5.6,-1,q),lerp(1,5.6,q),z0+lerp(3,31,q)],at:[X+lerp(1,0,q),1,z0-lerp(0,8,q)]};
  if(i===2){P.p[2]+=dt*1.5;P.walk=1;P.anim=(P.anim||0)+dt*5.4;P.by=P.yaw=Math.PI;P.v=[0,0,1.5];film.cs.forEach(c=>{c.p[2]=c.fz;c.spd=0;c.v=[0,0]});const z=P.p[2];R.cam={t:9,eye:[X+lerp(2.4,-.2,q),lerp(.7,1.15,q),z+lerp(6.2,4.3,q)],at:[X+1.1,1.55,z]};if(q>.3&&film.b<1){film.b=1;boom([X-2.6,.8,48],7,60,"x",null)}if(q>.55&&film.b<2){film.b=2;boom([X+2.8,.8,45],8,60,"x",null)}if(q>.3)for(let k=0;k<2;k++)part([X+rr(-4,4),rr(.4,3),46+rr(-2,2)],[rr(-2,2),rr(2,6),rr(-1,3)],rr(.6,1.3),[1,rr(.35,.6),.1],rr(.5,1.3),-1,3,"fire")}
  if(i===3){const a=-2.4+T*.05;P.p=[-60,P.p[1],150];R.cam={t:9,noMe:1,eye:[-150+q*18,34,190],at:[-30,14,20]}}
  const y=[P.p[0],P.p[1],P.p[2]];T+=dt;step(dt);if(i===2)P.p=y;P.by=i===2?Math.PI:P.by;if(R.cam)R.cam.t=9;for(const c of film.cs){if(i<2){c.p[1]=c.p[1]}}render(dt)},
 off(){builtTod=-1;film.cs=null;R=null;P=null;clearAll();K={};MB=[0,0];st="menu";engine(null);radioOff();song(false);$("famw").hidden=true}};
return{film,open,warm,close:()=>close(false),get isOpen(){return isOpen},mini,stats,pcok:PCOK,MIS,_dbg:()=>({get camArm(){return camArm},get FOV(){return FOV},camera,rayBoxes,DOGS,petDog,addDog,BREEDS,spawnE,hoverToggle,liftUse,fishUse,respawn,playerDown,newCar,RACES,startRace,get dynN(){return dynN},get R(){return R},get P(){return P},ENTS,CARS,PROJ,get W(){return W},get st(){return st},set st(v){st=v},K,MB,step,render,fire,startMission,nextStep,interact,boom,knock,startRace,startRampage,stepEvents,ragP,RAGS,famS,actNear,blowCar,hurtCar,enterCar,exitCar,nearCar,population,spawnE,newCar,crime,shopUI,closeShop,bigMap,rebuild,hurtE,ET,CM,play,X:()=>({startEnter,startExit,doKick,spawnMine,curW,GUNS,WP,give,shopAct:b=>shopAct(b)}),
  halt(v){HALT=v},snap(n=1){for(let i=0;i<n;i++){if(st==="play"&&R)step(1/60);render(1/60)}hudDraw(0);const c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;const g=c.getContext("2d");g.drawImage(cv,0,0);g.drawImage(hud,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.9)}})}})();