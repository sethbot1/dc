

// ===== Call of Dueck: a 3D shooter with a sad story, then France against Italy (PC only, WebGL2) =====
const COD=(()=>{
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const N=a=>L(a[0],a[1]),TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,rr=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot;
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),payOf=(a,m)=>Math.round(Math.max(a,base()*m));
// ---------- save ----------
const codS=()=>{if(!S.cod||typeof S.cod!=="object"||Array.isArray(S.cod))S.cod={};const z=S.cod;
  for(const k of["un","best","kills","deaths","earned","heads","waves"])z[k]=Math.max(0,Math.floor(+z[k]||0));z.un=cl(z.un||1,1,11);
  if(!z.done||typeof z.done!=="object"||Array.isArray(z.done))z.done={};z.sauce=[0,1,2].includes(z.sauce)?z.sauce:2;z.sens=cl(+z.sens||1,.3,3);
  if(!Array.isArray(z.load)||z.load.length!==2)z.load=["tb","bp"];if(!PRIM.includes(z.load[0]))z.load[0]="tb";if(!SEC.includes(z.load[1]))z.load[1]="bp";
  for(const k of["att","camo","gk"])if(!z[k]||typeof z[k]!=="object"||Array.isArray(z[k]))z[k]={};if(z.gq!=null)z.gq=[0,1,2,3].includes(z.gq)?z.gq:2;return z};
// ---------- weapons ----------
// dmg per bullet, rpm, mag, reserve, hip spread, aim spread, recoil, reload s, fov when aiming, pellets, auto, kind
const WP={
 tb:{n:["Tomato Blaster","Lanciapomodori"],d:28,rpm:620,mag:30,res:180,hs:.045,as:.008,rc:.018,rl:1.9,fov:52,p:1,auto:1,col:[.85,.15,.1],len:.62,snd:[900,.07,.5]},
 sm:{n:["Salami SMG","Mitra Salame"],d:20,rpm:900,mag:36,res:216,hs:.06,as:.018,rc:.012,rl:1.6,fov:58,p:1,auto:1,col:[.62,.22,.2],len:.46,snd:[1300,.05,.4]},
 ps:{n:["Pepper Shaker","Spargipepe"],d:15,rpm:75,mag:6,res:42,hs:.1,as:.075,rc:.09,rl:2.6,fov:60,p:9,auto:0,col:[.25,.22,.2],len:.6,snd:[380,.16,.9],pump:1},
 os:{n:["Olive Sniper","Cecchino d'Oliva"],d:120,rpm:52,mag:5,res:35,hs:.12,as:.0006,rc:.11,rl:2.8,fov:22,p:1,auto:0,col:[.3,.38,.12],len:.95,snd:[520,.22,1],scope:1},
 lm:{n:["Lasagna LMG","Mitragliatrice Lasagna"],d:25,rpm:720,mag:90,res:270,hs:.07,as:.02,rc:.014,rl:4,fov:55,p:1,auto:1,col:[.9,.6,.2],len:.75,snd:[700,.08,.6],slow:.85},
 bp:{n:["Breadstick Pistol","Pistola Grissino"],d:34,rpm:380,mag:12,res:96,hs:.03,as:.012,rc:.05,rl:1.3,fov:62,p:1,auto:0,col:[.85,.68,.38],len:.3,snd:[1100,.08,.55]},
 mc:{n:["Meatball Cannon","Cannone Polpetta"],d:260,rpm:50,mag:1,res:5,hs:.02,as:.01,rc:.2,rl:2.6,fov:55,p:1,auto:0,col:[.45,.3,.2],len:.8,snd:[200,.3,1],boom:1},
 rg:{n:["RPG-7","RPG-7"],d:380,rpm:40,mag:1,res:5,hs:.02,as:.006,rc:.25,rl:3,fov:52,p:1,auto:0,col:[.28,.32,.22],len:.95,snd:[180,.35,1],boom:1,rocket:1},
 br:{n:["Risotto Burst","Raffica Risotto"],d:31,rpm:840,mag:30,res:180,hs:.04,as:.006,rc:.014,rl:2,fov:50,p:1,auto:0,burst:3,bd:.26,col:[.93,.84,.58],len:.6,snd:[1000,.06,.5]},
 as:{n:["Gnocchi Auto-Shotgun","Fucile Gnocchi"],d:12,rpm:250,mag:10,res:60,hs:.09,as:.07,rc:.06,rl:2.5,fov:60,p:8,auto:1,col:[.92,.82,.55],len:.58,snd:[420,.12,.8]},
 dm:{n:["Espresso Marksman","Tiratore Espresso"],d:58,rpm:330,mag:15,res:90,hs:.07,as:.0025,rc:.045,rl:2.2,fov:38,p:1,auto:0,col:[.36,.22,.14],len:.78,snd:[700,.12,.75],range:1},
 lr:{n:["Linguine Lever-Action","Carabina Linguine"],d:88,rpm:95,mag:8,res:48,hs:.06,as:.003,rc:.07,rl:2.6,fov:42,p:1,auto:0,col:[.55,.35,.18],len:.82,snd:[600,.14,.85],range:1},
 mg:{n:["Parmesan Minigun","Minigun Parmigiano"],d:15,rpm:1500,mag:200,res:400,hs:.075,as:.04,rc:.006,rl:4.5,fov:60,p:1,auto:1,col:[.95,.85,.45],len:.72,snd:[1250,.04,.32],slow:.72,spin:1},
 rv:{n:["Ravioli Revolver","Revolver Raviolo"],d:66,rpm:170,mag:6,res:42,hs:.035,as:.008,rc:.09,rl:2.1,fov:58,p:1,auto:0,col:[.9,.78,.5],len:.34,snd:[650,.12,.75]},
 mp:{n:["Mozzarella Machine Pistol","Pistola Mozzarella"],d:16,rpm:1000,mag:24,res:144,hs:.05,as:.025,rc:.01,rl:1.4,fov:62,p:1,auto:1,col:[.96,.95,.9],len:.3,snd:[1400,.05,.35]}};
WP.os.range=1;
const PRIM=["tb","br","sm","as","ps","dm","lr","os","lm","mg"],SEC=["bp","rv","mp","mc","rg"];
// ---------- attachments and camos: unlocked by kills with that gun ----------
// each one changes the gun's numbers: d damage, rc recoil, hs hip spread, as aim spread, rl reload, mag, adsS aim speed, fov zoom, slow walk speed
const ATT={
 rd:{s:"o",u:0,n:["Red Dot","Punto Rosso"],ds:["Clean red dot when aiming","Punto rosso pulito quando miri"],m:{fov:.92}},
 ho:{s:"o",u:20,n:["Holo Sight","Mirino Olografico"],ds:["Ring sight, tighter aim, a bit more zoom","Mirino ad anello, mira più stretta, un po' più di zoom"],m:{as:.8,fov:.84}},
 sc:{s:"o",u:35,n:["Parmesan Scope","Ottica Parmigiano"],ds:["4× scope: far zoom, slower to aim","Ottica 4×: zoom lungo, mira più lenta"],m:{as:.45,adsS:.65}},
 co:{s:"m",u:0,n:["Compensator","Compensatore"],ds:["−28% recoil","−28% rinculo"],m:{rc:.72}},
 su:{s:"m",u:8,n:["Napkin Suppressor","Silenziatore Tovagliolo"],ds:["Quiet shots, no flash, −7% damage","Colpi silenziosi, niente vampa, −7% danno"],m:{d:.93,quiet:1}},
 lb:{s:"m",u:25,n:["Rolling-Pin Barrel","Canna Mattarello"],ds:["+12% damage, no long-range drop, slower to aim","+12% danno, nessun calo a distanza, mira più lenta"],m:{d:1.12,as:.85,adsS:.85,range:1}},
 vg:{s:"u",u:3,n:["Wooden Spoon Grip","Impugnatura Cucchiaio"],ds:["−22% recoil","−22% rinculo"],m:{rc:.78}},
 la:{s:"u",u:16,n:["Laser Pointer","Puntatore Laser"],ds:["−40% hip-fire spread","−40% dispersione dall'anca"],m:{hs:.6,laser:1}},
 ag:{s:"u",u:30,n:["Angled Grip","Impugnatura Angolata"],ds:["Aim 45% faster","Mira il 45% più veloce"],m:{adsS:1.45}},
 xm:{s:"g",u:5,n:["Family-Size Mag","Caricatore Famiglia"],ds:["+50% rounds, a bit slower reload","+50% colpi, ricarica un po' più lenta"],m:{mag:1.5,rl:1.12}},
 fm:{s:"g",u:12,n:["Quick Mag","Caricatore Rapido"],ds:["Reload 35% faster","Ricarica il 35% più veloce"],m:{rl:.65}},
 dr:{s:"g",u:45,n:["Pasta-Pot Drum","Tamburo Pentola"],ds:["Double rounds, slow reload, heavier","Colpi doppi, ricarica lenta, più pesante"],m:{mag:2,rl:1.45,slow:.93}}};
const SLOTS=[["o",["Optic","Ottica"]],["m",["Muzzle","Volata"]],["u",["Underbarrel","Sottocanna"]],["g",["Magazine","Caricatore"]]];
const CAMO=[[["Factory","Di fabbrica"],0,null,"linear-gradient(135deg,#2a2a2e,#6a6a70)"],[["Basil","Basilico"],10,[.22,.42,.16]],[["Tomato","Pomodoro"],25,[.72,.12,.08]],
 [["Mozzarella","Mozzarella"],40,[.93,.91,.84]],[["Midnight","Mezzanotte"],60,[.07,.08,.15]],[["Gold","Oro"],100,[1,.74,.16],"linear-gradient(135deg,#ffe27a,#c8901a,#ffe9a0)"],
 [["Diamond","Diamante"],200,[.72,.9,1],"linear-gradient(135deg,#e8fbff,#8fd0ff,#ffffff,#b8a8ff)"]];
const rgbOf=c=>`rgb(${c.map(v=>Math.round(v*255)).join(",")})`;
const gunKills=w=>codS().gk[w]||0;
// the attachments on a gun (only ones it has unlocked; launchers take none)
function attOf(w){const a=codS().att[w],o={};if(!a||WP[w].boom)return o;const n=gunKills(w);for(const[s]of SLOTS){const k=a[s];if(ATT[k]&&ATT[k].s===s&&n>=ATT[k].u)o[s]=k}return o}
// a gun's numbers with its attachments on
let WSC={};
function ws(w){if(WSC[w])return WSC[w];const b=WP[w],o=Object.assign({},b,{adsS:1,slow:b.slow||1}),at=attOf(w);
  for(const k of Object.values(at)){const m=ATT[k].m;for(const f in m){if(f==="quiet"||f==="range"||f==="laser")o[f]=1;else if(f==="mag")o.mag=Math.ceil(b.mag*m.mag);else o[f]*=m[f]}}
  if(o.mag!==b.mag)o.res=Math.ceil(b.res*o.mag/b.mag);
  if(at.o==="sc"){o.scope=1;o.fov=Math.min(30,b.fov*.7)}else if(at.o&&b.scope){o.scope=0;o.fov=at.o==="ho"?40:46;o.adsS*=1.3}
  o.optic=at.o||"";o.att=at;return WSC[w]=o}
function gunKill(w){const z=codS(),n=(z.gk[w]=(z.gk[w]||0)+1),un=[];if(!WP[w].boom)for(const k in ATT)if(ATT[k].u===n)un.push(N(ATT[k].n));for(const cm of CAMO)if(cm[1]===n)un.push(L("camo ","mimetica ")+N(cm[0]));
  if(un.length){say(null,L(`${N(WP[w].n)}: unlocked ${un.join(", ")} (Loadout → Customize)`,`${N(WP[w].n)}: sbloccato ${un.join(", ")} (Equipaggiamento → Personalizza)`),3.5,1);SND.pick()}}
// ---------- sound (all made here, nothing loaded) ----------
let AC=null,NB=null,MG=null;
function ac(){if(S.mute)return null;try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.55;MG.connect(AC.destination);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}}
function noise(dur,f,q,vol,type="lowpass",at=0,dest){const a=ac();if(!a)return;const t=a.currentTime+at,s=a.createBufferSource();s.buffer=NB;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest||MG);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function tone(f,dur,type,vol,at=0,f2,dest){const a=ac();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest||MG);o.start(t);o.stop(t+dur+.02)}
const SND={
  shot(w,dist=0){const q=WP[w]?ws(w):null,s=q?q.snd:[900,.07,.5],v=s[2]/(1+dist*.04);if(q&&q.quiet){noise(.08,s[0]*1.3,.9,.3*v,"bandpass");tone(s[0]*.1,.07,"sine",.18*v,0,40);return}noise(s[1]*1.6,s[0]*2.2,.7,.5*v,"lowpass");noise(s[1],s[0]*5,.5,.35*v,"bandpass");tone(s[0]*.18,s[1]*1.4,"sine",.5*v,0,40)},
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
 float px=length(fwidth(vP)),spec=.03,shin=12.,wrap=0.,h=0.,lod=clamp(1.-dd/70.,0.,1.)*clamp(1.5-px*28.,0.,1.),refl=0.,ao=1.;
 vec2 tp=abs(n.y)>.6?vP.xz:abs(n.x)>.6?vP.zy:vP.xy;   // the face's own flat coordinates
 if(m==1||m==9||m==10||m==13){ // ground: tiles, grass, snow, sand
   if(m==1){vec2 uv=vP.xz/uTile,c=floor(uv),f=fract(uv);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y)),r=h1(vec3(c,3.)),fw=fwidth(uv.x)+fwidth(uv.y),mo=mix(1.,smoothstep(.015,.055+fw*1.5,e),clamp(1.2-fw*5.,0.,1.));
     vec3 g2=uG2*uG2;al=mix(al,g2,step(.5,r))*(.86+.24*h1(vec3(c,9.)))*(.82+.32*fbm(vP*.32));al=mix(al*.5,al,mo);h=mo*.7*lod+fbm(vP*3.)*.15;spec=uGSpec*mix(1.,mo,lod);shin=40.;
     float pud=smoothstep(.55,.62,fbm(vP*.07+5.))*uWet;spec=mix(spec,.9,pud);shin=mix(shin,120.,pud);al*=1.-pud*.35;h*=1.-pud;}
   else if(m==9){vec3 g2=uG2*uG2;float a=fbm(vP*.09),b=vn(vP*7.)*lod;al=mix(al,g2,smoothstep(.35,.65,a))*(.78+.3*b+.2*fbm(vP*.6));al=mix(al,vec3(.32,.26,.16)*.45,smoothstep(.62,.72,fbm(vP*.05+3.))*.6);h=b*.6;}
   else if(m==10){float a=fbm(vP*.5);al=al*(.9+.12*a);h=a*.8;float sp=step(.99,h1(floor(vP*18.)))*lod*lod;spec=.2+sp*1.5;shin=60.+sp*200.;}
   else{float a=fbm(vP*.4);al*=.88+.22*a;float pb=smoothstep(.74,.8,vn(vP*5.))*lod;al=mix(al,al*.8,pb);h=a*.3+pb*.4;}}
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
   vec2 q=vP.xz;float t=uTime;vec3 wn=normalize(vec3(sin(q.x*.9+t*1.3)*.08+sin(q.x*2.7+q.y*1.3+t*2.)*.04+(vn(vec3(q*1.5,t*.6))-.5)*.16,1.,cos(q.y*1.1+t*1.1)*.08+sin(q.y*3.1-q.x+t*2.4)*.04+(vn(vec3(q*1.5+9.,t*.6))-.5)*.16));
   n=wn;float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);al=al*.55;refl=fr;spec=1.5;shin=300.;}
 else if(m==7){float fr=.1+.9*pow(1.-max(dot(n,V),0.),4.);refl=.45+fr*.4;spec=.9;shin=160.;al*=.4;}
 else if(m==8){float a=fbm(vP*1.6);al*=.55+.75*a;h=fbm(vP*5.)*1.2;wrap=.55;}
 else if(m==11){wrap=.45;spec=.05;shin=16.;al*=.96+.08*vn(vP*30.);}
 else if(m==14){ // roof tiles
   float r=mix(.5,sin(tp.x*20.)*.5+.5,lod),row=fract(tp.y*2.6),rw=smoothstep(0.,.12+fwidth(tp.y*2.6),row);rw=mix(1.,rw,lod);al*=(.72+.3*r)*(.85+.25*h1(vec3(floor(tp.x*3.18),floor(tp.y*2.6),2.)))*mix(.6,1.,rw);h=r*.6+rw*.3;}
 else if(m==17){spec=.9;shin=90.;refl=.12;}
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
 for(int i=0;i<12;i++){if(i>=uNL)break;vec3 q=uL[i].xyz-vP;float d=length(q);float a=clamp(1.-d/uL[i].w,0.,1.);a*=a;{float s=sqrt(a)*4.,f=(floor(s)+smoothstep(.4,.6,fract(s)))/4.;a=mix(a,f*f,.7);}vec3 l=q/max(d,.001);
   c+=al*uLC[i]*a*(max((dot(n,l)+wrap)/(1.+wrap),0.)*.8+.2);c+=uLC[i]*a*pow(max(dot(n,normalize(l+V)),0.),shin)*spec*(shin+8.)/70.;}
 c+=al*max(vE,0.)*2.4;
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
const VF=11,MAXV=200000,DB=new Float32Array(MAXV*VF);let dn=0;
// graphics quality: 0 fast, 1 good, 2 high, 3 ultra
const QN=[["Fast","Veloce"],["Good","Buona"],["High","Alta"],["Ultra","Ultra"]];
const QS=[{sh:0,post:0,ao:0,shaft:0,scale:.85,dpr:1},{sh:1024,post:1,ao:0,shaft:0,scale:1,dpr:1},{sh:2048,post:1,ao:1,shaft:1,scale:1,dpr:1.25},{sh:4096,post:1,ao:1,shaft:1,scale:1,dpr:2}];
let HDR=false,FBS=null,shFB=null,shTex=null,shSize=0;
// the shaders take seconds to build the first time: warm() hands them to the graphics driver while the intro plays, and initGL() picks them up
const WARM=new Map();let wg=null,wt=0;
function warmOK(){if(gl||!WARM.size)return true;const x=wg.getExtension("KHR_parallel_shader_compile");return x?[...WARM.values()].every(p=>wg.getProgramParameter(p,x.COMPLETION_STATUS_KHR)):performance.now()-wt>4000}
function warm(){if(gl||WARM.size||!PCOK)return;try{const g=$("codgl").getContext("webgl2",{antialias:false,alpha:false,depth:true,powerPreference:"high-performance"});if(!g)return;wg=g;wt=performance.now();g.getExtension("KHR_parallel_shader_compile");const q=[[VS,FS],[SVS,SFS],[PVS,PFS],[DVS,DFS],...[AOFS,BLURAO,MULFS,PREFS,DOWNFS,UPFS,SHMFS,SHBFS,INK.glsl(COMPFS,"novel"),FXFS].map(f=>[QVS,f])];
  for(const[v,f]of q){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.linkProgram(p);WARM.set(v+f,p)}g.flush()}catch(e){WARM.clear()}}
function initGL(){if(gl)return true;cv=$("codgl");hud=$("codhud");hg=hud.getContext("2d");gl=cv.getContext("webgl2",{antialias:false,alpha:false,depth:true,powerPreference:"high-performance"});if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x),s.slice(0,80));return x};
  const mk=(v,f,us)=>{let p=WARM.get(v+f);if(!p){p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p)}if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
    const U={};for(const u of us)U[u]=gl.getUniformLocation(p,u);return[p,U]};
  [prog,U_]=mk(VS,FS,["uVP","uSM","uNB","uEye","uSun","uSunC","uSky","uGnd","uFogC","uTop","uHor","uG2","uFog","uTime","uTile","uGSpec","uTone","uShOn","uWet","uL","uLC","uNL","uShadow","uShTx"]);
  [sprog,SU]=mk(SVS,SFS,["uR","uU","uF","uTop","uHor","uSun","uSunC","uTan","uStars","uTime","uTone","uCloud"]);
  [pprog,PU]=mk(PVS,PFS,["uVP","uEye","uMode","uFog","uFogC","uAmb","uTone"]);[dprog,DU]=mk(DVS,DFS,["uL"]);
  HDR=!!gl.getExtension("EXT_color_buffer_float");
  const post=(f,us)=>mk(QVS,f,us);
  PP.ao=post(AOFS,["uD","uTan","uPx","uN","uF","uRad"]);PP.blurao=post(BLURAO,["uT","uPx"]);PP.mul=post(MULFS,["uT","uK"]);PP.pre=post(PREFS,["uT","uPx","uTh"]);PP.down=post(DOWNFS,["uT","uPx"]);PP.up=post(UPFS,["uT","uPx"]);
  PP.shm=post(SHMFS,["uD","uSp","uAsp"]);PP.shb=post(SHBFS,["uT","uSp"]);PP.comp=post(INK.glsl(COMPFS,"novel"),["uDp","uIp","uIz","uS","uB","uSh","uExp","uBloom","uShaft","uHdr","uHurt","uTime","uSat","uAsp","uVig","uCon","uShC","uLift","uGain"]);PP.fx=post(FXFS,["uT","uPx"]);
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
// materials: 0 paint, 1 tiles, 2 plaster, 3 wood, 4 metal, 5 stone, 6 water, 7 glass, 8 leaves, 9 grass, 10 snow, 11 skin, 12 cloth, 13 sand, 14 roof tiles, 17 wet sauce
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
function rayBoxes(o,d,max){STAMP++;let best=max,hitB=null,hitN=null;const step=GC*.5;
  for(let t=0;t<=max+step;t+=step){const x=o[0]+d[0]*t,z=o[2]+d[2]*t,i=Math.floor(x/GC),j=Math.floor(z/GC);
    for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a=W.grid.get(gridKey(i+di,j+dj));if(!a)continue;for(const b of a){if(b.st===STAMP||!solid(b)||b.inv)continue;b.st=STAMP;
      const r=slab(o,d,b);if(r&&r[0]<best){best=r[0];hitB=b;hitN=r[1]}}}
    if(t>best)break}
  return{t:best,b:hitB,n:hitN}}
function slab(o,d,b){let tmin=-1e9,tmax=1e9,n=null;const lo=[b.x0,b.y0,b.z0],hi=[b.x1,b.y1,b.z1];
  for(let a=0;a<3;a++){if(Math.abs(d[a])<1e-9){if(o[a]<lo[a]||o[a]>hi[a])return null;continue}
    let t1=(lo[a]-o[a])/d[a],t2=(hi[a]-o[a])/d[a];if(t1>t2){const q=t1;t1=t2;t2=q}
    if(t1>tmin){tmin=t1;n=[0,0,0];n[a]=d[a]>0?-1:1}if(t2<tmax)tmax=t2;if(tmin>tmax)return null}
  if(tmax<0)return null;return[Math.max(0,tmin),n||[0,1,0]]}
function los(a,b){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d);if(l<.01)return true;const r=rayBoxes(a,[d[0]/l,d[1]/l,d[2]/l],l);return r.t>=l-.05}
// the floor under a point (box tops you can stand on)
function floorAt(x,z,y,r=.3){let f=0;for(const b of near(x,z,r+1))if(!b.inv&&x+r>b.x0&&x-r<b.x1&&z+r>b.z0&&z-r<b.z1&&b.y1<=y+.5&&b.y1>f)f=b.y1;return f}
// push a cylinder out of the boxes
function collide(p,r,h){for(const b of near(p[0],p[2],r+1)){if(b.y1<=p[1]+.45||b.y0>=p[1]+h)continue;
  const cx=cl(p[0],b.x0,b.x1),cz=cl(p[2],b.z0,b.z1),dx=p[0]-cx,dz=p[2]-cz,d=hyp(dx,dz);
  if(d<r){if(d>1e-4){p[0]=cx+dx/d*r;p[2]=cz+dz/d*r}else{const l=p[0]-b.x0,ri=b.x1-p[0],f=p[2]-b.z0,bk=b.z1-p[2],m=Math.min(l,ri,f,bk);if(m===l)p[0]=b.x0-r;else if(m===ri)p[0]=b.x1+r;else if(m===f)p[2]=b.z0-r;else p[2]=b.z1+r}}}
  const s=W.size-1;p[0]=cl(p[0],-s,s);p[2]=cl(p[2],-s,s)}
// is this patch of ground empty? (no box in the way, no water, inside the map, away from the spots people need)
function clear(x0,z0,x1,z1,y0=0,y1=2){const s=W.size-1.5;if(x0<-s||x1>s||z0<-s||z1>s)return false;
  for(const b of W.boxes)if(x1>b.x0&&x0<b.x1&&z1>b.z0&&z0<b.z1&&y1>b.y0&&y0<b.y1)return false;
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
// ---------- the maps ----------
// Spots people need (spawns, allies, objectives) are kept clear before anything random is placed.
let KEEP0=[];
function keepAll(){for(const[x,z,r]of KEEP0)keep(x,z,r);keep(W.start[0],W.start[1],1.6);for(const t in W.sp)for(const[x,z]of W.sp[t])keep(x,z,t==="et"?4:1.4)}
const MAPS={
 // 1. Nonna's pizzeria: a kitchen and dining room, then the robots break in through the back
 kitchen(){newWorld({size:22,ground:"#d6c4a0",ground2:"#a8685a",tile:1.2,gm:1,gspec:.4,top:"#e8c48a",hor:"#f2d6a0",fog:.012,fogC:"#e9cf9f",sky:[.6,.5,.42],gnd:[.4,.31,.24],sunC:[.05,.04,.03],start:[0,14,0],shadow:0,cloud:0,
   grade:{exp:1.05,sat:1.1,lift:[.01,.005,0],gain:[1.04,1,.94],con:.2,bloom:.7,shaft:0,vig:.6}});sr.seed(11);
  for(const[x,z]of[[0,-19],[-6,-19],[6,-19],[-12,-18],[12,-18]])SP("e",x,z);SP("a",-6,3);keepAll();
  // the pizza boards hang on the walls: [x, z, facing]
  W.targets=[[-18,-20.6,Math.PI],[8,-20.6,Math.PI],[-20.6,3,Math.PI/2],[20.6,-5,-Math.PI/2],[20.6,15,-Math.PI/2],[-10,20.6,0]];
  withM(2,()=>{B(-22,20.9,22,22,6,"#ecd8b0");B(-22,-22,-20.9,22,6,"#ecd8b0");B(20.9,-22,22,22,6,"#ecd8b0");B(-20.9,-22,-2.5,-20.9,6,"#ecd8b0");B(2.5,-22,20.9,-20.9,6,"#ecd8b0");B(-2.5,-22,2.5,-20.9,2.2,"#ecd8b0",3.8)});
  // the back door opens onto a dark alley
  withM(3,()=>{D(-2.9,-20.9,-2.5,-20.75,4.1,"#5a3a22",0);D(2.5,-20.9,2.9,-20.75,4.1,"#5a3a22",0);D(-2.9,-20.9,2.9,-20.75,.3,"#5a3a22",3.8)});withM(2,()=>{D(-8,-27,8,-26,9,"#6a5a4a",0);D(-8,-27,-7,-22,9,"#5a4a3a",0);D(7,-27,8,-22,9,"#5a4a3a",0)});withM(13,()=>D(-8,-27,8,-22,.01,"#4a4036",0));GL(4,3.5,-25.5,.8,"#ffd090",1);LT(4,3.3,-25,7,"#ffc070");
withM(3,()=>{B(-22,-22,22,22,.6,"#7a5232",6);for(let z=-20;z<=20;z+=4)D(-21,z-.25,21,z+.25,.35,"#5a3a22",5.65)});// wooden ceiling and beams
  withM(3,()=>{for(const[a,b,c,d]of[[-20.9,-20.9,-2.9,-20.8],[2.9,-20.9,20.9,-20.8],[-20.9,20.8,20.9,20.9],[-20.9,-20.8,-20.8,20.8],[20.8,-20.8,20.9,20.8]])D(a,b,c,d,1.1,"#7a4a2a",0)});// wood panels low on the walls
  withM(7,()=>{for(const x of[-14,-4,14])D(x-1.6,20.8,x+1.6,20.86,1.8,"#bfe2ff",2.2,.55);for(const z of[-12,8])D(-20.86,z-1.6,-20.8,z+1.6,1.8,"#bfe2ff",2.2,.55);for(const z of[6])D(20.8,z-1.6,20.86,z+1.6,1.8,"#bfe2ff",2.2,.55)});
  for(let x=-18;x<=18;x+=9)for(let z=-15;z<=15;z+=10){LT(x,4.6,z,11,"#ffcc88");GL(x,4.75,z,.9,"#ffd8a0",1.2);withM(4,()=>D(x-.4,z-.4,x+.4,z+.4,.25,"#6a4a2a",4.85));withM(4,()=>D(x-.03,z-.03,x+.03,z+.03,.8,"#222",5.1))}
  // counter and ovens across the middle
  withM(3,()=>B(-14,-2,6,0,1.1,"#8a4a2a"));withM(5,()=>D(-14.1,-2.1,6.1,.1,.1,"#ece6da",1.1));withM(17,()=>{for(let i=0;i<5;i++)D(-12+i*4-.35,-1.35,-12+i*4+.35,-.65,.04,"#d8a040",1.2)});
  for(const x of[-10,-4]){withM(5,()=>B(x-2,-12,x+2,-8,2.4,"#a8583a"));SH(()=>{MT=5;blob(x,2.4,-10,2.1,1.5,2.1,hexc("#b8684a"),0,x,.06);MT=4;cyl(FR0(x,4.3,-10.6,ID),0,0,0,.3,.6,[.2,.2,.22],0,8);MT=0});
    withM(5,()=>D(x-1,-8.06,x+1,-8,1.1,"#2a1208",.85,0));D(x-.9,-8.09,x+.9,-8.03,.25,"#ff7a1a",.9,2.2);blaze(x,-7.8,.35,.9);GL(x,1.4,-7.8,1.3,"#ff8a3a",1)}
  withM(4,()=>{B(10,-14,20,-12,1,"#8a8a90");B(10,-14,20,-13.6,3.2,"#7a7a80",1);for(let i=0;i<8;i++)D(10.6+i*1.2,-13.5,11.2+i*1.2,-13.2,.5,pick(["#c8343a","#e8c040","#5a8a3a","#f4f0e8"]),1.6+(i%2)*.9);B(-20,-14,-16,-4,2.6,"#d8dce0");D(-16.02,-12,-15.95,-11.6,1.2,"#9a9aa0",.9)});// shelves and fridge
  withM(4,()=>{D(-14.2,-20.9,-6.4,-20.8,.08,"#2a2a2a",3.6);for(let i=0;i<6;i++)SH(()=>{MT=4;cyl(FR0(-13.6+i*1.4,3.1,-20.72,rot(0,Math.PI/2)),0,0,0,.32+(i%3)*.06,.04,[.75,.42,.25],0,12);MT=0})});
  for(let i=0;i<6;i++){const x=-15+i*6;withM(3,()=>B(x-1.2,8,x+1.2,10,.9,"#7a4a2a"));withM(12,()=>D(x-1.3,7.9,x+1.3,10.1,.05,i%2?"#c9252b":"#f4f0e8",.9));GL(x,1.18,9,.25,"#ffc070",1.4);withM(0,()=>D(x-.05,8.95,x+.05,9.05,.18,"#f4f0e8",.95));
    withM(3,()=>{for(const dz of[-1,1]){const z=9+dz*1.7;D(x-.35,z-.3,x+.35,z+.3,.08,"#6a3a20",.5);D(x-.32,z+dz*.3-.04,x+.32,z+dz*.3+.04,.75,"#6a3a20",.52)}})}
  for(let i=0;i<5;i++)crate(14+i%2*1.2,4+i*1.3,1.1,"#9a6b3c");
  W.dyn.push({x0:-2.5,z0:-21.7,x1:2.5,z1:-21.15,y0:0,y1:3.8,c:hexc("#5a3a24"),e:0,m:3,door:1});// back door (it gets smashed)
  return W},
 // 2. the market square at midday (3. at night, burning)
 market(night){newWorld({size:42,ground:"#c9b48c",ground2:"#a8957a",tile:1.1,gm:1,start:[0,34,0],top:night?"#05060e":"#3a7ed8",hor:night?"#4a1c0c":"#f6e2c0",sun:night?[-.3,.25,.5]:[.45,.62,.35],
   sunC:night?[.25,.18,.2]:[1.6,1.38,1.08],sky:night?[.12,.1,.16]:[.42,.5,.66],gnd:night?[.12,.07,.05]:[.36,.3,.24],fog:night?.022:.006,fogC:night?"#2a140c":"#e2d6bc",stars:night?1:0,cloud:night?0:.75,wet:night?0:0,
   grade:night?{exp:1.1,sat:1.15,lift:[.02,.005,0],gain:[1.08,.96,.86],con:.25,bloom:1,shaft:0,vig:.75}:{exp:1,sat:1.12,lift:[0,0,.01],gain:[1.03,1,.96],con:.18,bloom:.5,shaft:.6,vig:.5}});sr.seed(22);
  for(const[x,z]of[[-30,-28],[-5.5,-37],[5.5,-37],[30,-28],[-36,-2],[36,-2],[-23,-36],[23,-36]])SP("e",x,z);for(const[x,z]of[[0,30],[-8,28],[8,28]])SP("a",x,z);keepAll();
  const hs=[[-40,-40,-24,-30],[-22,-40,-8,-32],[8,-40,22,-31],[24,-40,40,-30],[-40,-26,-32,-8],[32,-26,40,-6],[-40,4,-31,22],[31,2,40,24],[-40,28,-22,40],[-18,30,-6,40],[6,30,20,40],[24,28,40,40]];
  hs.forEach(([a,b,c,d],i)=>house(a,b,c,d,R_(7,13),pick(WALLC),night));
  withM(2,()=>B(-6,-42,6,-41,9,"#c97b4a"));fountain(0,0);
  const cols=["#c9252b","#2f7a4a","#e8a020","#3a6ab0","#8a3fa0"];for(let i=0;i<8;i++){const a=i/8*TAU+.3;stall(Math.cos(a)*15,Math.sin(a)*15,cols[i%5])}
  // washing lines across the streets
  for(const[x0,z0,x1,z1,y]of[[-24,-30,-22,-30,6],[22,-31,24,-30,6.5],[-32,-5,-32,4,5.5],[31,-6,32,2,6]]){withM(12,()=>{const n=7;for(let i=0;i<n;i++){const t=(i+.5)/n,x=lerp(x0,x1,t),z=lerp(z0,z1,t);D(x-.25,z-.25,x+.25,z+.25,.6,pick(["#f4f0e8","#c9252b","#3a6ab0","#ffd84a","#9ad0a0"]),y-.7-Math.sin(t*Math.PI)*.4)}})}
  for(let i=0;i<14;i++)crate(R_(-28,28),R_(-24,22),R_(.9,1.3));for(let i=0;i<8;i++)barrel(R_(-28,28),R_(-24,22));
  for(let i=0;i<10;i++){const a=i/10*TAU,r=R_(24,28);bush(Math.cos(a)*r,Math.sin(a)*r,R_(.8,1.1))}
  for(const[x,z]of[[-20,-20],[20,-20],[-20,20],[20,20],[0,-25],[0,25],[-27,0],[27,0]])lamp(x,z,night);
  if(night){for(let i=0;i<9;i++){const p=spot(R_(-30,30),R_(-28,20),1);if(p)blaze(p[0],p[1],R_(.8,1.4))}for(const h of W.boxes.slice(0,12))if(sr.r()<.5)blaze((h.x0+h.x1)/2,h.z1+.5,1.3)}
  return W},
 // 4. Venice: canals with bridges
 venice(){newWorld({size:46,ground:"#cbb89a",ground2:"#b09c7c",tile:.9,gm:1,start:[0,40,0],top:"#4a8ae0",hor:"#f6e6c8",sun:[.5,.55,-.3],sunC:[1.55,1.35,1.05],fog:.007,fogC:"#e2d6be",cloud:.8,
   grade:{exp:1,sat:1.15,lift:[0,0,.01],gain:[1.02,1,.97],con:.18,bloom:.55,shaft:.6,vig:.5}});sr.seed(44);
  for(const[x,z]of[[0,-42],[-4,-38],[4,-38],[-15,-20],[15,-20],[0,-2]])SP("e",x,z);SP("a",-2,38);keep(0,-12,2);keep(0,-40,2);keep(0,-42,2);keepAll();
  for(const cz of[-14,14]){W.water.push([-46,cz-4,46,cz+4]);withM(5,()=>{B(-46,cz-4.4,-4,cz-4,1,"#b8a888");B(4,cz-4.4,46,cz-4,1,"#b8a888");B(-46,cz+4,-4,cz+4.4,1,"#b8a888");B(4,cz+4,46,cz+4.4,1,"#b8a888");
    B(-4,cz-4,-3.6,cz+4,1,"#b8a888");B(3.6,cz-4,4,cz+4,1,"#b8a888");D(-4,cz-4,4,cz+4,.3,"#d8c8a8",-.3)});
    B(-46,cz-4,-4,cz+4,3,"#1e6a7a",-1,0,{inv:1});B(4,cz-4,46,cz+4,3,"#1e6a7a",-1,0,{inv:1});// you can't swim: the canal edges stop you
    for(let i=0;i<4;i++){const x=R_(-40,-8)*(i%2?1:-1),zz=cz+R_(-1.5,1.5);withM(3,()=>{D(x-3,zz-.7,x+3,zz+.7,.45,"#141414",-.95);D(x+2.6,zz-.25,x+3.5,zz+.25,1.3,"#141414",-.6);D(x-1,zz-.5,x+1,zz+.5,.12,"#8a2a2a",-.52)});withM(4,()=>D(x+3.3,zz-.06,x+3.5,zz+.06,.4,"#d8b040",.6))}
    for(let i=0;i<8;i++){const x=(i<4?-1:1)*(8+i%4*9),z=cz+(i%2?3.4:-3.4),c=i%3?"#1a3a8a":"#c9252b";SH(()=>{MT=3;cyl(FR0(x,.6,z,ID),0,0,0,.14,2.,hexc(i%2?"#f4f0e8":"#f4f0e8"),0,8);MT=0;for(let k=0;k<4;k++)cyl(FR0(x,-.8+k*.8,z,ID),0,0,0,.15,.2,hexc(c),0,8)})}}
  for(const[a,b,c,d]of[[-46,-46,-24,-20],[-20,-46,-6,-22],[6,-46,22,-22],[26,-46,46,-20],[-46,-8,-28,8],[-24,-8,-8,8],[8,-8,22,8],[26,-8,46,8],[-46,20,-26,46],[-22,22,-8,46],[8,22,22,46],[26,20,46,46]])house(a+1,b+1,c-1,d-1,R_(9,15),pick(WALLC));
  for(let i=0;i<10;i++)crate(R_(-5,5),R_(-40,40),1);for(const[x,z]of[[-12,-17],[12,11],[-30,17],[30,-17]])lamp(x,z,0);
  for(let i=0;i<6;i++)bush(R_(-4,4),-44+R_(0,4),.8,"#4a8a3a");
  return W},
 // 5. the vineyard at sunset, with the farmhouse to defend
 vineyard(){newWorld({size:60,ground:"#7a8a3a",ground2:"#9a8a46",tile:3,gm:9,start:[0,6,0],top:"#33508a",hor:"#ffb36a",sun:[-.6,.2,-.5],sunC:[2,1.15,.6],sky:[.45,.4,.52],gnd:[.36,.28,.18],fog:.0045,fogC:"#e8a878",cloud:.6,
   grade:{exp:1.05,sat:1.2,lift:[.02,.01,0],gain:[1.08,.98,.86],con:.22,bloom:.8,shaft:1,vig:.6}});sr.seed(55);
  for(let i=0;i<10;i++){const a=i/10*TAU+.15;SP("e",Math.cos(a)*48,Math.sin(a)*48)}SP("a",-3,7);SP("a",3,7);keep(0,5,1.6);keepAll();
  house(-6,-4,6,4,5,"#e3c08d",0);withM(3,()=>B(-2,4,2,5,.2,"#5a3a24"));
  for(let r=0;r<12;r++){const z=-50+r*8;if(Math.abs(z)<10)continue;for(const[a,b]of[[-44,-10],[10,44]]){const segs=[];for(let x=a;x<b;x+=8.5)segs.push([x,Math.min(b,x+7.5)]);
      for(const[s0,s1]of segs){if(W.sp.e.some(([px,pz])=>px>s0-1.5&&px<s1+1.5&&Math.abs(pz-z)<1.6))continue;
        B(s0,z-.4,s1,z+.4,1.3,"#3f6a26",0,0,{hid:1});SH(()=>{MT=8;for(let x=s0+.6;x<s1;x+=1.3)blob(x,.85,z,.75,.6,.55,hexc("#3f6a26"),0,x*3+z,.22,1);MT=3;for(let x=s0;x<=s1;x+=2.5)cyl(FR0(x,.8,z,ID),0,0,0,.05,.8,[.35,.25,.15],0,5);MT=17;for(let x=s0+.4;x<s1;x+=1.1)blob(x,.75,z+(Math.round(x)%2?.5:-.5),.12,.18,.12,hexc("#5a2a6a"),0,x,.15,1);MT=0})}}}
  for(let i=0;i<16;i++){const a=i/16*TAU;cypress(Math.cos(a)*55,Math.sin(a)*55,1.2)}for(let i=0;i<8;i++)barrel(R_(-9,9),R_(7,12));crate(8,0);crate(-8,1);crate(8,-3,1.2);
  mountains(60,10,"#6a6a8a",false);
  return W},
 // 6. the bridge over the river, and the bank below
 bridge(){newWorld({size:70,ground:"#6f7a5a",ground2:"#7a7a52",tile:3,gm:9,start:[0,62,0],top:"#6d7c90",hor:"#c8ccd0",sun:[.2,.6,.3],sunC:[.75,.78,.82],sky:[.55,.58,.64],gnd:[.3,.31,.3],fog:.011,fogC:"#b8bcc0",cloud:1,wet:1,
   grade:{exp:1,sat:.8,lift:[.01,.012,.02],gain:[.96,.99,1.04],con:.18,bloom:.4,shaft:.2,vig:.7}});sr.seed(66);
  for(const[x,z]of[[0,-40],[-14,-36],[14,-36],[-24,-26],[24,-26],[0,-30]])SP("e",x,z);for(const[x,z]of[[-30,24],[30,24],[0,30]])SP("e2",x,z);SP("a",2,58);keep(0,-24,2.5);keep(0,20,2);keepAll();
  W.water.push([-70,-14,70,14]);B(-70,-14,-4.5,14,3,"#2a4a5a",-1,0,{inv:1,sea:1});B(4.5,-14,70,14,3,"#2a4a5a",-1,0,{inv:1,sea:1});
  withM(5,()=>{B(-4,-16,4,16,.4,"#8a8070",0);D(-4,-16,4,16,3,"#6a6258",-3);B(-4.5,-16,-4,16,1.1,"#9a9080");B(4,-16,4.5,16,1.1,"#9a9080");
    for(let i=-3;i<=3;i++){D(-4.3,i*5-.6,-3.7,i*5+.6,4,"#7a7262",-3);D(3.7,i*5-.6,4.3,i*5+.6,4,"#7a7262",-3)}});
  for(let i=0;i<5;i++){crate(R_(-3,3),R_(-12,12),1.1)}withM(4,()=>{B(-1.5,-6,1.5,-5,1.2,"#3a3a3a");B(-2,6,1,7,1.2,"#3a3a3a")});
  for(const[a,b,c,d]of[[-60,-70,-30,-40],[-24,-66,-8,-46],[8,-68,26,-46],[32,-70,62,-40],[-62,30,-34,60],[34,32,60,62]])house(a,b,c,d,R_(8,12),pick(WALLC));
  for(let i=0;i<20;i++)tree(R_(-60,60),R_(20,66)*(i%2?1:-1),R_(.8,1.3));for(let i=0;i<10;i++)crate(R_(-30,30),R_(-40,-20));for(let i=0;i<16;i++)bush(R_(-60,60),R_(16,60)*(i%2?1:-1),R_(.7,1.2));
  for(let i=0;i<10;i++)rock(R_(-60,60),(i%2?1:-1)*R_(15,18),R_(.6,1.2));
  return W},
 // 8. the Colosseum
 colosseum(){newWorld({size:52,ground:"#d8c08a",ground2:"#c8a870",tile:3,gm:13,start:[0,36,0],top:"#3478d0",hor:"#f6dcae",sun:[.5,.8,.2],sunC:[1.7,1.45,1.1],fog:.007,fogC:"#e8d6b0",cloud:.5,
   grade:{exp:1,sat:1.1,lift:[.01,.005,0],gain:[1.05,1,.92],con:.22,bloom:.55,shaft:.5,vig:.55}});sr.seed(88);
  for(let i=0;i<12;i++){const a=i/12*TAU;SP("e",Math.cos(a)*40,Math.sin(a)*40)}SP("a",-3,34);keep(0,0,2);keep(0,-40,3);keep(0,40,2.5);keepAll();
  const gate=a=>Math.abs(a-Math.PI/2)<.12;ring(0,0,46,64,16,"#cdb48a",gate);ring(0,0,50,64,22,"#b89e74",gate);
  for(let i=0;i<64;i++){const a=i/64*TAU,x=Math.cos(a)*44,z=Math.sin(a)*44;if(gate(a))continue;if(i%2)withM(5,()=>{D(x-.6,z-.6,x+.6,z+.6,14,"#e0caa0");for(let r=0;r<3;r++)D(x-.75,z-.75,x+.75,z+.75,.35,"#c8b088",4.2+r*4.6)})}
  withM(5,()=>B(-6,-6,6,6,.4,"#b8a078"));// the arena floor's centre platform
  for(let i=0;i<10;i++){const a=i/10*TAU+.3;column(Math.cos(a)*24,Math.sin(a)*24,R_(3,7),"#e8dcc0",.8)}
  for(let i=0;i<12;i++){const a=R_(0,TAU),r=R_(8,36);crate(Math.cos(a)*r,Math.sin(a)*r,1.3,"#8a6a40")}
  for(let i=0;i<10;i++){const a=R_(0,TAU),r=R_(10,38);rock(Math.cos(a)*r,Math.sin(a)*r,R_(.6,1.3),"#c8b490")}
  // the gate out to the south: bars that drop later
  W.gateZ=46;for(let i=-4;i<=4;i++)W.dyn.push({x0:i*1.1-.12,z0:45.6,x1:i*1.1+.12,z1:46.4,y0:5,y1:10,c:hexc("#3a3430"),e:0,m:4,bar:1});
  withM(5,()=>{B(-7,46,-5,54,10,"#b89e74");B(5,46,7,54,10,"#b89e74");D(-7,46,7,47,1.5,"#b89e74",10)});
  for(let i=0;i<24;i++){const a=i/24*TAU;if(gate(a))continue;const x=Math.cos(a)*43.4,z=Math.sin(a)*43.4;withM(12,()=>D(x-.5,z-.5,x+.5,z+.5,2.5,i%2?"#a8201a":"#e8c040",12))}
  return W},
 // 9. Grigio's tower: a glass terrace at the top of the city, at night
 tower(){newWorld({size:40,ground:"#c8ccd4",ground2:"#9aa0aa",tile:2.5,gm:1,gspec:.7,start:[0,32,0],top:"#03040a",hor:"#1a2440",sun:[.2,.4,.3],sunC:[.32,.38,.55],sky:[.2,.23,.34],gnd:[.12,.12,.16],fog:.005,fogC:"#1a2238",stars:1,cloud:0,wet:1,
   grade:{exp:1.15,sat:1.05,lift:[0,.005,.02],gain:[.94,.98,1.08],con:.25,bloom:1,shaft:0,vig:.7}});sr.seed(99);
  for(const[x,z]of[[-30,-34],[30,-34],[0,-24],[-34,0],[34,0],[-20,-10],[20,-10]])SP("e",x,z);SP("a",0,30);keep(0,-28,3);keepAll();
  for(let i=-40;i<=40;i+=4)withM(7,()=>{D(i-.05,-40,i+.05,-39.9,6,"#9ad0ff",0,.5);D(i-.05,39.9,i+.05,40,6,"#9ad0ff",0,.5);D(-40,i-.05,-39.9,i+.05,6,"#9ad0ff",0,.5);D(39.9,i-.05,40,i+.05,6,"#9ad0ff",0,.5)});
  walls(40,1.2,"#9aa0ac");
  for(const[a,b,c,d]of[[-30,-30,-18,-22],[18,-30,30,-22],[-30,10,-20,18],[20,10,30,18],[-8,-12,8,-8]])withM(5,()=>B(a,b,c,d,R_(2.5,4),"#e8ecf2"));
  for(let i=0;i<14;i++)crate(R_(-30,30),R_(-30,26),1.2,"#5a6070");for(let i=0;i<10;i++){const p=spot(R_(-34,34),R_(-34,34),.6);if(!p)continue;const[x,z]=p;withM(4,()=>D(x-.3,z-.3,x+.3,z+.3,4,"#20242c"));withM(7,()=>D(x-.6,z-.6,x+.6,z+.6,.4,"#bfe4ff",4,1.6));LT(x,3.5,z,11,"#a8d4ff");GL(x,4.2,z,1.4,"#bfe4ff",1.1)}
  for(let i=0;i<8;i++){const p=spot(R_(-34,34),R_(-34,34),1);if(p){withM(5,()=>B(p[0]-.9,p[1]-.9,p[0]+.9,p[1]+.9,.7,"#3a3e48",0,0,{tag:"prop"}));SH(()=>{MT=8;blob(p[0],1.2,p[1],.9,.7,.9,hexc("#2f5a3a"),0,p[0]);MT=0})}}
  withM(4,()=>B(-10,-36,10,-32,6,"#2a2e38"));D(-3,-32.1,3,-32,4,"#ff3a2a",0,.9,7);skyline(70,40,30,160,1,"#2a2e3a");
  return W},
 // 10. home at Christmas: snow, warm windows, no enemies
 christmas(){newWorld({size:44,ground:"#e8eef4",ground2:"#d8e2ee",tile:2,gm:10,start:[0,38,0],snow:1,top:"#050812",hor:"#283456",sun:[-.2,.4,.4],sunC:[.4,.46,.7],sky:[.36,.42,.6],gnd:[.3,.32,.42],fog:.018,fogC:"#3a4466",stars:1,cloud:0,
   grade:{exp:1.1,sat:.95,lift:[0,.005,.02],gain:[.97,.99,1.06],con:.2,bloom:1.1,shaft:0,vig:.7}});sr.seed(10);
  SP("a",-1,36);keep(0,-27,2.5);keep(0,-29,2);for(let z=-26;z<36;z+=3)keep(0,z,2.2);keepAll();
  const hs=[[-40,-40,-26,-28],[-22,-40,-8,-30],[8,-40,22,-30],[26,-40,40,-28],[-40,-20,-30,-4],[30,-22,40,-6],[-40,6,-30,22],[30,4,40,22],[-40,28,-24,40],[24,28,40,40]];
  hs.forEach(([a,b,c,d])=>{house(a,b,c,d,R_(7,11),pick(WALLC),1,"#e8eef4")});
  house(-6,-40,6,-30,8,"#e8b878",1,"#e8eef4");W.home=[0,-29];D(-1,-30.05,1,-30,2.4,"#ffd080",0,1.4,3);LT(0,2,-28,10,"#ffc878");GL(0,1.4,-29.8,1.6,"#ffc878",.9);
  for(let i=0;i<12;i++){const x=R_(-28,28),z=R_(-24,30);tree(x,z,R_(.7,1),"#e8f0f4","#5a4030",1)}
  // the town tree, with its lights
  B(-1.7,-4.7,1.7,-1.3,6,"#5a4030",0,0,{hid:1});SH(()=>{MT=8;for(let k=0;k<4;k++)cyl(FR0(0,1.4+k*1.25,-3,ID),0,0,0,2.4-k*.55,.75,hexc(k%2?"#2f6a3a":"#2a5e34"),0,12,.3);MT=0});
  D(-.4,-3.4,.4,-2.6,.6,"#ffd84a",6.6,1.8);GL(0,6.9,-3,1.4,"#ffe080",1.4);
  for(let i=0;i<26;i++){const a=i*2.4,y=1+i*.2,r=2.3-(y-1)*.4;GL(Math.cos(a)*r,y,-3+Math.sin(a)*r,.28,pick(["#ff3a2a","#ffd84a","#4aa0ff","#5ae06a"]),1.6)}LT(0,4,-3,12,"#ffe0a0");
  for(const[x,z]of[[-16,-16],[16,-16],[-16,16],[16,16],[0,20]])lamp(x,z,1);
  return W},
 // 7. the town at dusk, with the phone box
 dusk(){const w=MAPS.market(false);Object.assign(W,{top:"#2a2a6a",hor:"#ff8a5a",sun:[.7,.12,-.3],sunC:[1.9,.85,.55],sky:[.4,.35,.55],gnd:[.3,.22,.22],fog:.012,fogC:"#c88070",cloud:.9,
   grade:{exp:1.05,sat:1.18,lift:[.015,.0,.02],gain:[1.08,.95,.9],con:.22,bloom:.9,shaft:1,vig:.65}});const l=hyp(...W.sun);W.sun=W.sun.map(v=>v/l);
  withM(4,()=>B(24,6,26,8,2.6,"#c9252b"));withM(7,()=>{D(24.1,7.95,25.9,8.02,1.6,"#ffd38a",.6,.5);D(24.1,6.1,25.9,7.9,.3,"#ffd38a",2.6,1)});GL(25,2.75,7,.8,"#ffd38a",1);W.phone=[25,9];
  withM(4,()=>{B(-3,-40,3,-35,2.8,"#f4f0e8");D(-3.05,-36,3.05,-35,1.2,"#c9252b",1);for(const x of[-3,3])for(const z of[-39,-36])SH(()=>{MT=0;cyl(FR0(x,.4,z,rot(0,0,Math.PI/2)),0,0,0,.4,.25,[.1,.1,.1],0,10);MT=0})});
  for(const b of W.deco)if(b.c[0]>.9&&b.c[1]>.7&&b.y0>1)b.e=.5;return w},
 // 11. France against Italy: the Alps, the vault, and lots of room for tanks and planes
 war(){newWorld({size:420,ground:"#6f8a3e",ground2:"#8a8a44",tile:7,gm:9,start:[0,138,0],top:"#3a78d4",hor:"#dfe8ee",sun:[.3,.75,.2],sunC:[1.6,1.45,1.2],sky:[.48,.56,.7],gnd:[.32,.34,.26],fog:.003,fogC:"#cfdbe4",cloud:.9,
   grade:{exp:1,sat:1.15,lift:[0,0,.01],gain:[1.02,1,.97],con:.2,bloom:.5,shaft:.7,vig:.5}});sr.seed(111);
  for(let i=-6;i<=6;i++)SP("e",i*14,45+Math.abs(i)*3);for(let i=-4;i<=4;i++)SP("et",i*30,-60);for(let i=-6;i<=6;i++)if(i)SP("a",i*5,141);keep(0,120,5);keepAll();
  // the Italian base: the vault with the Last Recipe, sandbags and flags
  withM(4,()=>{B(-10,150,10,170,7,"#8a8f80");D(-11,149,11,171,.6,"#6a6f62",7);D(-3,149.9,3,150,4,"#ffd84a",0,.7);D(-3.4,149.85,3.4,149.9,4.4,"#5a5f52",0)});W.vault=[0,149];
  for(let i=0;i<10;i++){const x=-36+i*8;withM(12,()=>{B(x-3,128,x+3,129.2,1.2,"#b8a878");for(let k=0;k<4;k++)D(x-3+k*1.5,127.95,x-1.6+k*1.5,129.25,.06,"#9a8a62",.58)})}
  for(const x of[-24,24]){withM(4,()=>B(x-.15,132,x+.15,132.3,9,"#e8e8e8"));withM(12,()=>{D(x+.15,132,x+3.2,132.3,1,"#2f8a4a",8);D(x+.15,132,x+3.2,132.3,1,"#f4f4f4",7);D(x+.15,132,x+3.2,132.3,1,"#d8341e",6)})}
  for(let i=0;i<12;i++)crate(R_(-30,30),R_(120,145),1.3,"#6a6a4a");for(let i=0;i<6;i++)house(-90+i*30,175,-70+i*30,195,R_(7,10),pick(WALLC));
  // the battlefield: trenches, ruins, trees
  for(let i=0;i<40;i++){const x=R_(-160,160),z=R_(-160,110),w=R_(2,6),d=R_(2,4);if(!clear(x-w-1,z-d-1,x+w+1,z+d+1,0,6))continue;if(sr.r()<.5)withM(13,()=>B(x-w,z-.6,x+w,z+.6,1.2,"#7a6a4a",0,0,{tag:"prop"}));else{withM(5,()=>{B(x-d,z-d,x+d,z+d,R_(2,5),"#a89a80",0,0,{tag:"prop"})})}}
  // the French side: their artillery, their tanks' depot and the airfield
  W.cannons=[[-70,-120],[-25,-140],[25,-140],[70,-120]];for(const[x,z]of W.cannons)withM(12,()=>{B(x-6,z-1,x+6,z+1,1.2,"#9a9078");B(x-6,z-6,x-5,z+6,1.2,"#9a9078");B(x+5,z-6,x+6,z+6,1.2,"#9a9078")});
  for(let i=0;i<5;i++)house(-80+i*40,-230,-60+i*40,-210,R_(7,10),"#e8e0d0","#3a4a6a");for(const x of[-40,40]){withM(4,()=>B(x-.15,-200,x+.15,-199.7,10,"#e8e8e8"));withM(12,()=>{D(x+.15,-200,x+3.2,-199.7,1,"#2a4aa8",9);D(x+.15,-200,x+3.2,-199.7,1,"#f4f4f4",8);D(x+.15,-200,x+3.2,-199.7,1,"#d8341e",7)})}
  for(let i=0;i<60;i++)tree(R_(-260,260),R_(-260,260),R_(1,1.8),pick(["#3f6a2a","#4a7a34","#2f5a26"]));for(let i=0;i<50;i++)bush(R_(-200,200),R_(-200,200),R_(.8,1.6));for(let i=0;i<30;i++)rock(R_(-220,220),R_(-220,220),R_(.8,2.2));
  mountains(380,16,"#7d8aa0",true);
  return W},
 // survival: the piazza at dusk, with more cover
 surv(){MAPS.market(false);W.sp.a=[];Object.assign(W,{top:"#3a3a7a",hor:"#ff9a6a",fogC:"#d8a088",sky:[.45,.4,.55],sun:[.6,.2,-.4],sunC:[1.8,.95,.6],grade:{exp:1.05,sat:1.15,lift:[.01,0,.02],gain:[1.06,.96,.92],con:.22,bloom:.8,shaft:.9,vig:.6}});
  const l=hyp(...W.sun);W.sun=W.sun.map(v=>v/l);for(let i=0;i<10;i++)crate(R_(-30,30),R_(-30,30),1.2,"#6a6a4a");buildGrid();return W}};
// ---------- who's who ----------
// hp, speed, damage per bullet, seconds between bullets, burst size, range, aim error, look
const ET={
 bot:{n:["Chef-Bot","Chef-Bot"],hp:90,spd:3.4,dmg:6,rate:.12,burst:[3,6],range:38,acc:.05,look:"bot",pts:100},
 heavy:{n:["Iron Chef","Chef di Ferro"],hp:280,spd:2.3,dmg:5,pel:5,rate:1,burst:[1,2],range:15,acc:.1,look:"heavy",pts:250},
 sniper:{n:["Laser Bot","Bot Laser"],hp:70,spd:2.4,dmg:34,rate:3,burst:[1,1],range:95,acc:.004,look:"sniper",laser:1,pts:150},
 rusher:{n:["Whisk-Bot","Frusta-Bot"],hp:60,spd:6.8,melee:20,look:"rusher",pts:120},
 suit:{n:["Grey Suit","Abito Grigio"],hp:110,spd:3.7,dmg:7,rate:.1,burst:[3,6],range:44,acc:.045,look:"suit",pts:120},
 fr:{n:["Soldat","Soldat"],hp:100,spd:3.7,dmg:7,rate:.1,burst:[3,6],range:44,acc:.045,look:"fr",pts:120},
 frg:{n:["Grenadier","Granatiere"],hp:120,spd:3.2,dmg:6,rate:.14,burst:[2,4],range:36,acc:.06,look:"frg",gren:1,pts:150},
 frs:{n:["Tireur","Tiratore"],hp:80,spd:2.6,dmg:32,rate:3,burst:[1,1],range:100,acc:.004,look:"frs",laser:1,pts:160},
 frh:{n:["Cuirassier","Corazziere"],hp:320,spd:2.3,dmg:5,pel:5,rate:1,burst:[1,2],range:15,acc:.1,look:"frh",pts:260},
 glad:{n:["Il Gladiatore","Il Gladiatore"],hp:3200,spd:2.4,dmg:5,rate:.06,burst:[18,30],range:55,acc:.07,look:"glad",sc:1.9,boss:1,stomp:1,pts:3000},
 mach:{n:["Il Macchinario","Il Macchinario"],hp:4200,spd:1.8,dmg:6,rate:.07,burst:[14,24],range:60,acc:.06,look:"mach",sc:2.5,boss:1,rockets:1,pts:5000},
 tank:{n:["French tank","Carro francese"],hp:700,spd:5,dmg:0,range:120,look:"tank",veh:1,pts:600},
 cannon:{n:["Artillery","Artiglieria"],hp:600,spd:0,range:0,look:"cannon",veh:1,stat:1,pts:500},
 plane:{n:["French fighter","Caccia francese"],hp:150,spd:62,range:220,look:"plane",air:1,pts:400},
 bomber:{n:["French bomber","Bombardiere francese"],hp:480,spd:30,range:0,look:"bomber",air:1,pts:700},
 engine:{n:["Engine","Motore"],hp:800,spd:0,look:"engine",air:1,part:1,pts:900},
 core:{n:["Le Grand Fromage","Le Grand Fromage"],hp:2400,spd:0,look:"core",air:1,part:1,boss:1,pts:5000},
 ita:{n:["Alpino","Alpino"],hp:100,spd:3.8,dmg:9,rate:.12,burst:[3,6],range:50,acc:.04,look:"ita"},
 luca:{n:["Luca","Luca"],hp:100,spd:4.2,dmg:12,rate:.1,burst:[3,6],range:50,acc:.035,look:"luca"},
 sofia:{n:["Sofia","Sofia"],hp:100,spd:4.2,dmg:14,rate:.11,burst:[3,6],range:55,acc:.03,look:"sofia"},
 nonna:{n:["Nonna","Nonna"],hp:100,spd:0,look:"nonna",calm:1},gia:{n:["Gia","Gia"],hp:100,spd:4,look:"gia",calm:1},nonno:{n:["Nonno","Nonno"],hp:100,spd:0,look:"nonno",calm:1}};
const LOOK={ // body, legs, skin/head, accent, hat, gun
 bot:["#a8adb6","#6a6e78","#d0d4dc","#ff3a2a","toque"],heavy:["#5a5e68","#3a3e48","#8a8e98","#ff7a1a","pot"],sniper:["#8a909c","#4a4e58","#c0c4cc","#ff2a2a","antenna"],rusher:["#c0c4cc","#5a5e68","#e0e4ea","#4ab0ff","whisk"],
 suit:["#5a5d66","#3a3c44","#e0b898","#c9c9c9","fedora"],fr:["#2a4aa8","#c03028","#f0c8a8","#f4f4f4","kepi"],frg:["#2a4aa8","#2a2a3a","#f0c8a8","#ffd84a","beret"],frs:["#3a5a3a","#2a3a2a","#f0c8a8","#2a4aa8","beret"],
 frh:["#c8ccd4","#2a4aa8","#f0c8a8","#d8341e","helm"],glad:["#b08a40","#7a5a2a","#c0c4cc","#ff3a2a","crest"],mach:["#4a4e58","#2a2e38","#7a7e88","#ff2a2a","pot"],
 ita:["#4a6a3a","#3a4a2a","#f0c8a8","#2f8a4a","alpino"],luca:["#3a8a4a","#2a3a5a","#f0c8a8","#ffd84a","cap"],sofia:["#6a3a8a","#2a2a3a","#f0c8a8","#c9a0e0","hair"],
 nonna:["#3a3a4a","#3a3a4a","#f0c8a8","#f4f0e8","bun"],gia:["#ffd84a","#ffd84a","#f0c8a8","#ff7aa0","pig"],nonno:["#6a5a4a","#3a3a3a","#f0c8a8","#e8e8e8","flat"]};
const LC={};for(const k in LOOK)LC[k]=LOOK[k].map(v=>v[0]==="#"?hexc(v):v);
// ---------- run state ----------
let R=null,P=null,st="menu",paused=false,K={},locked=false,MB=[0,0],drag=null;
const ENTS=[],PROJ=[],PART=[],DECAL=[],PICK=[];
let nid=1;
function saucePal(){const s=codS().sauce;return s===2?[[.52,.04,.03],[.7,.08,.04],[.42,.02,.02]]:s===1?[[.62,.12,.06],[.75,.2,.08]]:[[1,.85,.2],[.3,.7,1],[1,.4,.7],[.5,1,.5]]}
function spawnE(k,x,z,team,o){const t=ET[k],e={id:nid++,k,team:team||(t.look==="ita"||["luca","sofia","nonna","gia","nonno"].includes(k)?"al":"en"),p:[x,0,z],v:[0,0,0],yaw:0,hp:t.hp,max:t.hp,sc:t.sc||1,
  fireCd:rr(.5,1.5),burst:0,calm:t.calm?1:0,see:0,seeT:0,thinkT:rr(0,.3),str:Math.random()<.5?1:-1,strT:rr(1,2),tgt:null,dead:0,deadT:0,hitT:0,anim:rr(0,9),aimT:0,react:.5,...o};
  if(t.air){e.p[1]=o&&o.y!=null?o.y:rr(60,110);e.pitch=0;e.roll=0}else if(!t.stat&&!(t.part)){const f=freePt(x,z,k==="tank"?2.8:.45*e.sc);e.p[0]=f[0];e.p[2]=f[1];e.p[1]=floorAt(f[0],f[1],.5)}
  if(o&&o.py!=null)e.p[1]=o.py;if(k==="tank"){e.tyaw=0;e.p[1]=0}ENTS.push(e);return e}
const alive=team=>ENTS.filter(e=>!e.dead&&(!team||e.team===team));
// ---------- particles, decals ----------
function part(p,v,life,c,s,g=9.8,e=0,kind){if(PART.length>900)PART.shift();PART.push({p:[...p],v:[...v],life,max:life,c,s,g,e,kind})}
function sauce(p,n,dir,big){const pal=saucePal(),sa=codS().sauce;if(sa===1)n=Math.ceil(n*.5);for(let i=0;i<n;i++){const v=[rr(-2.5,2.5)+(dir?dir[0]*4:0),rr(1,5),rr(-2.5,2.5)+(dir?dir[2]*4:0)];part(p,v,rr(.5,1.1),pick(pal),rr(.05,.13)*(big?1.6:1),11,sa?0:.4,"sauce")}}
function decal(x,z,r,c,y=.02,grow){if(codS().sauce===0)return;if(DECAL.length>260)DECAL.shift();DECAL.push({x,z,y:y+DECAL.length*.0001,r,c,g:grow?0:1,seed:Math.random()*9,big:grow})}
function boom(p,r,dmg,team,src){SND.boom(hyp(p[0]-camP[0],p[1]-camP[1],p[2]-camP[2]));shake(cl(1.4-hyp(p[0]-P.p[0],p[2]-P.p[2])/(r*4),0,1.2));
  for(let i=0;i<26;i++)part(p,[rr(-8,8),rr(2,12),rr(-8,8)],rr(.4,.9),pick([[1,.6,.15],[1,.85,.3],[.9,.3,.05]]),rr(.25,.6),3,2,"fire");
  for(let i=0;i<14;i++)part(p,[rr(-3,3),rr(1,5),rr(-3,3)],rr(1.2,2.4),[.25,.24,.22],rr(.5,1.1),-.8,0,"smoke");
  for(let i=0;i<10;i++)part(p,[rr(-9,9),rr(4,12),rr(-9,9)],rr(.8,1.4),[.3,.25,.2],rr(.08,.16),14,0,"debris");
  if(p[1]<1.5)decal(p[0],p[2],r*.45,[.08,.07,.06],.015);LTX.push({p:[p[0],p[1]+1,p[2]],r:r*3,c:[3,1.6,.5],t:.25});
  for(const e of ENTS){if(e.dead||e.team===team||(e.inv&&!e.boss))continue;const d=hyp(e.p[0]-p[0],(e.p[1]+1)-p[1],e.p[2]-p[2]);if(d<r+(ET[e.k].air?6:ET[e.k].veh?2:0)){hurtE(e,dmg*(1-d/(r*1.6)),src,d<1.5?null:[(e.p[0]-p[0])/d,0,(e.p[2]-p[2])/d],0,1)}}
  if(team!=="pl"&&team!=="al"){const tgt=P.veh?P.veh.p:P.p,d=hyp(tgt[0]-p[0],tgt[1]+1-p[1],tgt[2]-p[2]);if(d<r)hurtP(dmg*(1-d/(r*1.5))*(P.veh?.6:.35),p)}}
let LTX=[];// short flashes of light (explosions, muzzle flashes)
// ---------- damage ----------
function hurtE(e,d,src,dir,head,expl){if(e.dead||d<=0)return;if(e.inv&&e.team==="al")return;if(e.team==="al"&&!e.mortal){e.hp=Math.max(e.max*.3,e.hp-d*.2);return}
  const t=ET[e.k];if(t.veh&&!expl&&src==="pl"&&!P.veh)d*=.08;if(e.shield){d*=.15}
  e.hp-=d;e.hitT=.12;if(!t.veh&&!t.air)sauce([e.p[0],e.p[1]+1.2*e.sc,e.p[2]],head?10:5,dir,head);else for(let i=0;i<6;i++)part([e.p[0],e.p[1]+1.5,e.p[2]],[rr(-6,6),rr(2,8),rr(-6,6)],.4,[1,.8,.3],.08,9,2,"spark");
  if(src==="pl"&&e.team==="en"&&!t.air)e.tgt=P;
  if(e.hp<=0)killE(e,src,dir,head,expl)}
function killE(e,src,dir,head,expl){e.dead=1;e.deadT=0;e.hp=0;const t=ET[e.k];if(e.k==="target"){for(let i=0;i<16;i++)part([e.p[0],e.p[1]+1.2,e.p[2]],[rr(-3,3),rr(1,5),rr(-3,3)],rr(.6,1),pick([[.95,.7,.3],[.85,.12,.08],[1,.95,.8]]),.08,9);if(src==="pl"){hitMark(1);SND.kill()}e.gone=1;return}e.fallDir=dir?Math.atan2(dir[0],-dir[2]):e.yaw;
  if(t.veh||t.air){boom([e.p[0],e.p[1]+1.5,e.p[2]],t.air?10:8,120,e.team,"x");if(t.air){e.fallV=[e.fv?e.fv[0]:0,-2,e.fv?e.fv[2]:0]}}
  else{sauce([e.p[0],e.p[1]+1.2*e.sc,e.p[2]],head?24:14,dir,true);e.pool=1;if(codS().sauce===0)for(let i=0;i<30;i++)part([e.p[0],e.p[1]+1.2,e.p[2]],[rr(-4,4),rr(3,8),rr(-4,4)],rr(.8,1.6),pick(saucePal()),.1,6,.5,"conf")}
  if(src==="pl"){if(P&&!P.veh&&(!expl||WP[curW()].boom))gunKill(curW());R.kills++;codS().kills++;if(head)codS().heads++;R.score+=t.pts||100;R.streak++;feed(N(t.n),head,expl);hitMark(1);SND.kill();checkStreak();if(R.mode==="surv")R.wavePts=(R.wavePts||0)+1}
  if(e.team==="en"&&!t.veh&&!t.air&&Math.random()<(R.mode==="surv"?.35:.22))dropPick(e.p[0],e.p[2])}
function hurtP(d,from){if(P.dead||P.inv>0||st!=="play")return;if(P.veh){P.veh.hp-=d;P.hurtT=0;if(from)dmgDir(from);if(P.veh.hp<=0)playerDown();return}
  d*=R.diff||1;P.hp-=d;P.hurtT=0;R.hurtFlash=Math.min(1,R.hurtFlash+d/40);if(from)dmgDir(from);if(Math.random()<.35)SND.hurt();R.streak=0;if(P.hp<=0)playerDown()}
// ---------- the player ----------
function newPlayer(x,z,yaw,load){const z_=codS();WSC={};[x,z]=freePt(x,z,.4);P={p:[x,floorAt(x,z,.3),z],v:[0,0,0],yaw:yaw||0,pitch:0,hp:100,hurtT:9,w:(load||z_.load).slice(),wi:0,am:{},fireCd:0,reloadT:0,ads:0,crouch:0,onG:1,gren:3,meleeT:0,kick:0,kickY:0,bob:0,veh:null,dead:0,inv:0,sw:0,pump:0,spr:0,dmgs:[],swap:0};
  for(const w of Object.keys(WP))P.am[w]={mag:ws(w).mag,res:ws(w).res};P.spin=0;P.spinA=0;P.burstN=0;return P}
const curW=()=>P.w[P.wi];
function reload(){const w=curW(),a=P.am[w],d=ws(w);if(P.reloadT>0||a.mag>=d.mag||a.res<=0)return;P.reloadT=d.rl;P.ads=Math.min(P.ads,.3);SND.reload();R.didReload=1}
function finishReload(){const w=curW(),a=P.am[w],d=ws(w),n=Math.min(d.mag-a.mag,a.res);a.mag+=n;a.res-=n}
function swapTo(i){if(i===P.wi||!P.w[i])return;P.wi=i;P.burstN=0;P.reloadT=0;P.swap=.35;SND.click()}
let camP=[0,0,0],shk=0;function shake(v){shk=Math.max(shk,v)}
function eyeH(){return P.crouch?1.15:1.62}
function aimDir(){return fwdOf(P.yaw,P.pitch)}
function spread(){const d=ws(curW()),mv=hyp(P.v[0],P.v[2]);let s=lerp(d.hs,d.as,P.ads);s*=1+mv*.06*(1-P.ads*.6);if(!P.onG)s*=2;if(P.crouch)s*=.7;return s+P.kick*.08}
// fire the current gun: hitscan against boxes and enemies; tracers are just for show
function fire(){const w=curW(),d=ws(w),a=P.am[w];if(P.swap>0||P.reloadT>0||P.fireCd>0||P.spr>.5||P.meleeT>0||(d.spin&&P.spin<1))return;
  if(a.mag<=0){if(a.res>0)reload();else{SND.empty();P.fireCd=.25;if(P.w[1-P.wi])swapTo(1-P.wi)}return}
  a.mag--;P.fireCd=60/d.rpm;R.shots=(R.shots||0)+1;SND.shot(w);P.kick=Math.min(1,P.kick+d.rc*3);P.pitch=cl(P.pitch+d.rc*(1-P.ads*.45)*rr(.7,1.1),-1.45,1.45);P.yaw+=d.rc*rr(-.3,.3);
  const eye=[P.p[0],P.p[1]+eyeH(),P.p[2]],f=aimDir(),r=[Math.cos(P.yaw),0,Math.sin(P.yaw)],u=[-Math.sin(P.pitch)*Math.sin(P.yaw),Math.cos(P.pitch),Math.sin(P.pitch)*Math.cos(P.yaw)];
  const mz=muzzle();if(!d.quiet)LTX.push({p:mz,r:7,c:[2.6,1.6,.6],t:.05});if(!d.boom&&d.p<2){const rr_=[Math.cos(P.yaw),0,Math.sin(P.yaw)];part([mz[0]-f[0]*.5+rr_[0]*.05,mz[1]-.05,mz[2]-f[2]*.5+rr_[2]*.05],[rr_[0]*rr(1.5,2.5)+P.v[0],rr(1.5,2.8),rr_[2]*rr(1.5,2.5)+P.v[2]],1.6,[.85,.65,.25],.012,9.8,0,"casing")}
  if(d.rocket){PROJ.push({p:mz,v:[f[0]*70,f[1]*70,f[2]*70],team:"pl",kind:"rocket",dmg:d.d,r:7,life:4,g:.4});return}
  if(d.boom){const v=[f[0]*45,f[1]*45+2,f[2]*45];PROJ.push({p:mz,v,team:"pl",kind:"meat",dmg:d.d,r:6,life:4,g:6});return}
  const sp=spread();for(let k=0;k<d.p;k++){const a1=rr(0,TAU),m=sp*Math.sqrt(Math.random()),dir=[f[0]+r[0]*Math.cos(a1)*m+u[0]*Math.sin(a1)*m,f[1]+r[1]*Math.cos(a1)*m+u[1]*Math.sin(a1)*m,f[2]+r[2]*Math.cos(a1)*m+u[2]*Math.sin(a1)*m],l=hyp(...dir);dir[0]/=l;dir[1]/=l;dir[2]/=l;
    const hit=shoot(eye,dir,d.d,"pl",250);if(k<3)PROJ.push({p:[...mz],v:[dir[0]*260,dir[1]*260,dir[2]*260],team:"fx",kind:"tr",life:Math.min(.25,hit/260),c:[1,.85,.5]})}}
// a bullet along a ray: walls stop it; the first body in the way takes the damage (2.2x for the head)
function shoot(o,d,dmg,team,max){const wall=rayBoxes(o,d,max);let best=wall.t,he=null,head=0;
  for(const e of ENTS){if(e.dead||e.team===team||(team==="pl"&&e.team==="al")||e.calm)continue;const h=hitTest(e,o,d,best);if(h&&h[0]<best){best=h[0];he=e;head=h[1]}}
  const hp=[o[0]+d[0]*best,o[1]+d[1]*best,o[2]+d[2]*best];
  if(he){let dm=dmg*(head?2.2:1)*(best>60&&team==="pl"&&!ws(curW()).range?.75:1);hurtE(he,dm,team,d,head);if(team==="pl"){hitMark(0,head);if(head)SND.head();else SND.hit();R.hits=(R.hits||0)+1}}
  else if(best<max){for(let i=0;i<4;i++)part(hp,[rr(-2,2)+wall.n[0]*3,rr(1,3),rr(-2,2)+wall.n[2]*3],.35,wall.b?shade(wall.b.c,.8):[.75,.7,.6],.04,9,0,"debris");part(hp,[wall.n[0]*.6,.4,wall.n[2]*.6],.5,[.6,.58,.55],.12,-.3,0,"smoke");if(team==="pl"&&Math.random()<.35)part(hp,[0,0,0],.06,[1,.8,.5],.08,0,2,"spark");if(wall.b&&wall.b.water)for(let i=0;i<5;i++)part(hp,[rr(-1,1),rr(3,6),rr(-1,1)],.6,[.7,.85,.95],.08,12)}
  return best}
// hit boxes: a body box and a head sphere (bigger shapes for vehicles and bosses)
function hitTest(e,o,d,max){const t=ET[e.k],s=e.sc;if(e.k==="target"){const h=sph(o,d,[e.p[0],e.p[1]+1.45,e.p[2]],.52);return h!=null&&h<max?[h,0]:null}
  if(t.air||t.veh){const c=[e.p[0],e.p[1]+(t.air?0:1.5),e.p[2]],r=t.look==="bomber"?7:t.look==="core"?9:t.look==="engine"?5:t.air?4.5:t.look==="cannon"?3.5:3.2;const h=sph(o,d,c,r);return h!=null&&h<max?[h,0]:null}
  const yb=e.p[1],hc=[e.p[0],yb+1.62*s,e.p[2]],hh=sph(o,d,hc,.24*s);
  const b={x0:e.p[0]-.36*s,x1:e.p[0]+.36*s,y0:yb,y1:yb+1.45*s,z0:e.p[2]-.36*s,z1:e.p[2]+.36*s},bb=slab(o,d,b);
  let best=null;if(hh!=null&&hh<max)best=[hh,1];if(bb&&bb[0]<max&&(!best||bb[0]<best[0]))best=[bb[0],0];return best}
function sph(o,d,c,r){const oc=[o[0]-c[0],o[1]-c[1],o[2]-c[2]],b=oc[0]*d[0]+oc[1]*d[1]+oc[2]*d[2],q=oc[0]**2+oc[1]**2+oc[2]**2-r*r,h=b*b-q;if(h<0)return null;const t=-b-Math.sqrt(h);return t>=0?t:null}
function muzzle(){const f=aimDir(),r=[Math.cos(P.yaw),0,Math.sin(P.yaw)],e=[P.p[0],P.p[1]+eyeH(),P.p[2]],a=1-P.ads;return[e[0]+f[0]*.9+r[0]*.22*a,e[1]+f[1]*.9-.14*a-.05,e[2]+f[2]*.9+r[2]*.22*a]}
function throwGren(){if(P.gren<=0||P.meleeT>0)return;P.gren--;const f=aimDir();PROJ.push({p:[P.p[0],P.p[1]+eyeH(),P.p[2]],v:[f[0]*17+P.v[0],f[1]*17+5,f[2]*17+P.v[2]],team:"pl",kind:"gren",dmg:220,r:7,life:2.2,g:14,bounce:1});SND.melee();R.didGren=1}
function melee(){if(P.meleeT>0)return;P.meleeT=.55;SND.melee();const eye=[P.p[0],P.p[1]+eyeH(),P.p[2]],f=aimDir();
  for(const e of ENTS){if(e.dead||e.team!=="en"||ET[e.k].veh||ET[e.k].air)continue;const d=hyp(e.p[0]-eye[0],e.p[2]-eye[2]);if(d<2.4){const dot=((e.p[0]-eye[0])*f[0]+(e.p[2]-eye[2])*f[2])/d;if(dot>.6){hurtE(e,ET[e.k].boss?220:300,"pl",f,0);hitMark(0);break}}}}
function dropPick(x,z){const r=Math.random(),k=r<.55?"ammo":r<.8?"gren":"gun";PICK.push({k,x,z,y:floorAt(x,z,2),t:0,gun:k==="gun"?pick(PRIM):null,life:30})}
// ---------- killstreaks ----------
const STK=[{k:"pig",at:3,n:["Pigeon Scout","Piccione Spia"],key:"4"},{k:"pz",at:5,n:["Pizza Drop","Pioggia di Pizza"],key:"5"},{k:"mm",at:8,n:["Mamma Mia Meatball","Polpetta Mamma Mia"],key:"6"}];
function checkStreak(){for(const s of STK)if(R.streak===s.at){R.rew[s.k]=(R.rew[s.k]||0)+1;SND.streak();say(null,L(`Killstreak: ${N(s.n)} ready, press ${s.key}`,`Serie: ${N(s.n)} pronta, premi ${s.key}`),2.5,1)}}
function useStreak(k){if(!R.rew[k])return;const eye=[P.p[0],P.p[1]+eyeH(),P.p[2]],f=aimDir(),hit=rayBoxes(eye,f,160),t=Math.min(hit.t,150),gp=[eye[0]+f[0]*t,0,eye[2]+f[2]*t];
  R.rew[k]--;SND.streak();if(k==="pig"){R.pig=30;say(null,L("The pigeons are watching. Enemies show on your map.","I piccioni sorvegliano. I nemici sono sulla mappa."),2.5,1)}
  else if(k==="pz"){for(let i=0;i<8;i++)R.timers.push({t:.5+i*.35,fn:()=>{const p=[gp[0]+rr(-9,9),30,gp[2]+rr(-9,9)];PROJ.push({p,v:[0,-28,0],team:"pl",kind:"pizza",dmg:260,r:7,life:3,g:4})}})}
  else if(k==="mm"){PROJ.push({p:[gp[0],70,gp[2]],v:[0,-35,0],team:"pl",kind:"bigmeat",dmg:900,r:22,life:5,g:6})}}
// ---------- projectiles ----------
function stepProj(dt){for(let i=PROJ.length-1;i>=0;i--){const q=PROJ[i];q.life-=dt;if(q.g)q.v[1]-=q.g*dt;const o=[...q.p],sp=hyp(...q.v),d=[q.v[0]/sp,q.v[1]/sp,q.v[2]/sp],step=sp*dt;
  if(q.kind==="tr"){q.p[0]+=q.v[0]*dt;q.p[1]+=q.v[1]*dt;q.p[2]+=q.v[2]*dt;if(q.life<=0)PROJ.splice(i,1);continue}
  let hitT=step,hitE=null;const wall=rayBoxes(o,d,step);if(wall.t<hitT)hitT=wall.t;
  const gy=q.kind==="bomb"||q.kind==="shell"||q.kind==="pbomb"?0:floorAt(q.p[0],q.p[2],q.p[1]);if(q.p[1]+q.v[1]*dt<gy){const tg=(q.p[1]-gy)/Math.max(.001,-q.v[1]*dt)*step;if(tg<hitT)hitT=Math.max(0,tg)}
  if(q.kind==="eb"||q.kind==="ab"||q.kind==="pb"||q.kind==="flak"){// bullets that can hit people
    for(const e of ENTS){if(e.dead||e.team===q.team||e.calm)continue;if(q.kind==="pb"&&!ET[e.k].air&&!ET[e.k].veh)continue;const h=hitTest(e,o,d,hitT);if(h&&h[0]<hitT){hitT=h[0];hitE=e}}
    if(q.team==="en"){const tp=P.veh?P.veh.p:P.p,c=[tp[0],tp[1]+(P.veh?(P.veh.kind==="plane"?0:1.4):P.crouch?.8:1.1),tp[2]],h=sph(o,d,c,P.veh?(P.veh.kind==="plane"?4.5:3):.5);
      if(h!=null&&h<hitT){q.life=0;hurtP(q.dmg,q.from||o);PROJ.splice(i,1);continue}
      // near misses whizz past your ear
      if(!q.wz&&!P.veh){const cx=c[0]-o[0],cy=c[1]-o[1],cz=c[2]-o[2],tt=cx*d[0]+cy*d[1]+cz*d[2];if(tt>0&&tt<step){const m=hyp(cx-d[0]*tt,cy-d[1]*tt,cz-d[2]*tt);if(m<2.5){q.wz=1;tone(rr(1800,2600),.08,"sine",.05,0,900)}}}}}
  if(hitE){if(q.team==="pl"&&q.kind==="pb"){hurtE(hitE,q.dmg,"pl",d,0,1);hitMark(0);SND.hit()}else hurtE(hitE,q.dmg,q.team,d,0);PROJ.splice(i,1);continue}
  q.p[0]+=d[0]*hitT;q.p[1]+=d[1]*hitT;q.p[2]+=d[2]*hitT;
  const ended=hitT<step-1e-4||q.life<=0;
  if(["meat","gren","shell","pizza","bigmeat","bomb","cheese","rocket","pbomb"].includes(q.kind)){
    if(q.kind==="gren"||q.kind==="cheese"){if(hitT<step-1e-4&&q.life>0){if(wall.t<=hitT+1e-3&&wall.n){const n=wall.n;const dv=q.v[0]*n[0]+q.v[1]*n[1]+q.v[2]*n[2];q.v=q.v.map((v,j)=>(v-2*dv*n[j])*.45)}else{q.v[1]=Math.abs(q.v[1])*.35;q.v[0]*=.6;q.v[2]*=.6}q.p[1]=Math.max(q.p[1],gy+.05)}
      if(q.life<=0){boom(q.p,q.r,q.dmg,q.team,q.team);PROJ.splice(i,1)}continue}
    // contact with an enemy blows it up too
    if(!ended){for(const e of ENTS){if(e.dead||e.team===q.team)continue;const t=ET[e.k],rad=t.air?6:t.veh?3:1.2*e.sc;if(hyp(e.p[0]-q.p[0],e.p[1]+(t.air?0:1)-q.p[1],e.p[2]-q.p[2])<rad){q.life=0;break}}
      if(q.team==="en"&&q.kind!=="bomb"){const tp=P.veh?P.veh.p:P.p;if(hyp(tp[0]-q.p[0],tp[1]+1-q.p[1],tp[2]-q.p[2])<(P.veh?3.5:1))q.life=0}}
    if(q.team==="pl"&&q.kind==="rocket"){for(const e of ENTS)if(!e.dead&&e.team!=="pl"&&!e.calm&&hyp(e.p[0]-q.p[0],e.p[1]+1-q.p[1],e.p[2]-q.p[2])<1.4*(e.sc||1))q.life=0}
    if(q.kind==="meat"||q.kind==="rocket"||q.kind==="shell")part(q.p,[rr(-.5,.5),rr(0,1),rr(-.5,.5)],.6,[.6,.6,.6],.25,-1,0,"smoke");
    if(ended||q.life<=0){if(q.kind==="bomb"&&R.vaultHp!=null&&hyp(q.p[0]-W.vault[0],q.p[2]-(W.vault[1]+10))<26)R.vaultHp-=q.dmg/40;boom(q.p,q.r,q.dmg,q.team,q.team);PROJ.splice(i,1)}continue}
  if(ended){if(hitT<step-1e-4&&q.kind!=="flak")for(let j=0;j<3;j++)part(q.p,[rr(-2,2),rr(1,3),rr(-2,2)],.3,[.8,.75,.6],.05);if(q.kind==="flak"&&q.life<=0)boomSmall(q.p);PROJ.splice(i,1)}}}
function boomSmall(p){for(let i=0;i<8;i++)part(p,[rr(-4,4),rr(-4,4),rr(-4,4)],rr(.5,1),[.2,.2,.2],rr(.6,1.2),0,0,"smoke");part(p,[0,0,0],.15,[1,.7,.3],1.2,0,3,"fire");
  if(P.veh&&P.veh.kind==="plane"&&hyp(P.veh.p[0]-p[0],P.veh.p[1]-p[1],P.veh.p[2]-p[2])<12)hurtP(14,p)}
// ---------- AI ----------
const posOf=t=>t===P?(P.veh?P.veh.p:P.p):t.p;
const chestOf=t=>{const p=posOf(t);if(t===P)return[p[0],p[1]+(P.veh?(P.veh.kind==="plane"?0:1.6):P.crouch?.9:1.25),p[2]];const k=ET[t.k];return[p[0],p[1]+(k.air?0:k.veh?1.4:1.2*t.sc),p[2]]};
function chooseTarget(e){let best=null,bd=1e9;const me=e.p;
  if(e.team==="en"){if(!P.dead){const tp=posOf(P),d=hyp(tp[0]-me[0],tp[2]-me[2])*.75;if(d<bd){bd=d;best=P}}
    for(const a of ENTS)if(!a.dead&&a.team==="al"&&!a.calm){const d=hyp(a.p[0]-me[0],a.p[2]-me[2]);if(d<bd){bd=d;best=a}}}
  else for(const a of ENTS)if(!a.dead&&a.team==="en"&&!ET[a.k].part){const d=hyp(a.p[0]-me[0],a.p[2]-me[2])+(ET[a.k].air?400:0);if(d<bd){bd=d;best=a}}
  return best}
function stepE(e,dt){const t=ET[e.k];e.anim+=dt;e.hitT=Math.max(0,e.hitT-dt);
  if(e.dead){e.deadT+=dt;if(t.air){e.fallV[1]-=12*dt;e.p[0]+=e.fallV[0]*dt;e.p[1]+=e.fallV[1]*dt;e.p[2]+=e.fallV[2]*dt;e.roll=(e.roll||0)+dt*2;if(Math.random()<.5)part(e.p,[0,1,0],1.5,[.2,.2,.2],1.2,-.5,0,"smoke");if(e.p[1]<1&&!e.crashed){e.crashed=1;boom([e.p[0],1,e.p[2]],9,80,"x","x")}}
    else if(t.veh){if(Math.random()<.2)part([e.p[0],e.p[1]+2.5,e.p[2]],[rr(-.4,.4),2,rr(-.4,.4)],2,[.15,.15,.15],1,-1,0,"smoke")}
    else if(e.pool&&e.deadT>.5){e.pool=0;decal(e.p[0],e.p[2],.9*e.sc,pick(saucePal()),e.p[1]+.02,1)}
    return}
  if(e.goto){mv2(e,e.goto,t.spd||4,dt);if(hyp(e.goto[0]-e.p[0],e.goto[1]-e.p[2])<.8){e.goto=null;if(e.onArrive)e.onArrive()}return}
  if(e.calm){if(e.follow){const d=hyp(P.p[0]-e.p[0],P.p[2]-e.p[2]);if(d>3.5)mv2(e,[P.p[0],P.p[2]],d>8?6:3.2,dt);else e.yaw+=angD(e.yaw,Math.atan2(P.p[0]-e.p[0],-(P.p[2]-e.p[2])))*dt*3}else e.yaw+=angD(e.yaw,Math.atan2(P.p[0]-e.p[0],-(P.p[2]-e.p[2])))*dt*2;return}
  if(t.air)return stepAir(e,t,dt);if(e.k==="tank")return stepTank(e,t,dt);if(e.k==="cannon")return stepCannon(e,dt);
  e.thinkT-=dt;if(e.thinkT<=0){e.thinkT=rr(.2,.35);e.tgt=chooseTarget(e);const was=e.see;e.see=e.tgt?los([e.p[0],e.p[1]+1.5*e.sc,e.p[2]],chestOf(e.tgt)):0;if(e.see&&!was)e.react=e.team==="al"?.3:rr(.35,.7)}
  const tg=e.tgt;if(!tg){if(e.team==="al")follow(e,dt);return}
  const tp=posOf(tg),dx=tp[0]-e.p[0],dz=tp[2]-e.p[2],dist=hyp(dx,dz),face=Math.atan2(dx,-dz);
  // moving
  if(e.hold){}else if(e.team==="al"&&!e.free&&hyp(P.p[0]-e.p[0],P.p[2]-e.p[2])>10&&!P.veh)follow(e,dt);
  else if(t.melee||!e.see||dist>(t.range||40)*.85)mv2(e,[tp[0],tp[2]],t.spd*(e.see?1:1.1),dt);
  else{e.strT-=dt;if(e.strT<=0){e.strT=rr(1,2.4);e.str=-e.str;if(Math.random()<.3)e.str=0}const pref=(t.range||40)*.45,fw=dist>pref+4?.6:dist<pref-4?-.5:0,
    sx=Math.cos(face)*e.str+Math.sin(face)*fw,sz=Math.sin(face)*e.str-Math.cos(face)*fw;if(sx||sz)mv2(e,[e.p[0]+sx*3,e.p[2]+sz*3],t.spd*.6,dt,1)}
  e.yaw+=angD(e.yaw,face)*Math.min(1,dt*8);
  // attacking
  if(t.melee){e.fireCd-=dt;if(dist<1.7&&e.fireCd<=0){e.fireCd=.8;if(tg===P)hurtP(t.melee,e.p);else hurtE(tg,t.melee,e.team);SND.melee()}return}
  if(e.noShoot)return;e.react-=dt;
  if(t.stomp){e.stompT=(e.stompT||3)-dt;if(dist<7&&e.stompT<=0){e.stompT=3.5;boom([e.p[0],.3,e.p[2]],8,45,"en","en");shake(1)}}
  if(t.rockets){e.rockT=(e.rockT||4)-dt;if(e.see&&e.rockT<=0){e.rockT=5.5;for(let i=0;i<3;i++)R.timers.push({t:i*.3,fn:()=>{if(e.dead)return;const o=[e.p[0],e.p[1]+3.6*e.sc*.5,e.p[2]],c=chestOf(P),d=norm([c[0]-o[0],c[1]-o[1]+2,c[2]-o[2]]);PROJ.push({p:o,v:d.map(v=>v*28),team:"en",kind:"rocket",dmg:55,r:5,life:5,home:1})}})}}
  if(t.gren){e.grT=(e.grT||rr(3,6))-dt;if(e.see&&dist<34&&e.grT<=0){e.grT=rr(6,9);const tt=dist/16,o=[e.p[0],e.p[1]+1.8,e.p[2]];PROJ.push({p:o,v:[dx/tt,4.5+14*tt*.5-1.2/tt,dz/tt],team:"en",kind:"cheese",dmg:90,r:5.5,life:tt+.6,g:14,bounce:1})}}
  if(t.laser){if(e.see&&dist<t.range&&e.react<=0){e.aimT+=dt;if(e.aimT>1.4){e.aimT=0;eShot(e,tg,dist,t)}}else e.aimT=0;return}
  e.fireCd-=dt;if(e.see&&dist<t.range&&e.react<=0&&e.fireCd<=0){if(e.burst<=0)e.burst=Math.floor(rr(t.burst[0],t.burst[1]+1));eShot(e,tg,dist,t);e.burst--;e.fireCd=e.burst>0?t.rate:rr(.8,1.8)*(e.team==="al"?.7:1)}}
const norm=v=>{const l=hyp(...v)||1;return v.map(x=>x/l)};
function eShot(e,tg,dist,t){const o=[e.p[0]+Math.sin(e.yaw)*.6*e.sc,e.p[1]+1.35*e.sc,e.p[2]-Math.cos(e.yaw)*.6*e.sc],c=chestOf(tg);
  let mvE=0;if(tg===P&&!P.veh)mvE=hyp(P.v[0],P.v[2])*.012;const err=(t.acc+mvE)*(1+(tg===P&&P.crouch?.3:0));
  for(let k=0;k<(t.pel||1);k++){const d=norm([c[0]-o[0]+rr(-1,1)*err*dist,c[1]-o[1]+rr(-.7,.7)*err*dist,c[2]-o[2]+rr(-1,1)*err*dist]),sp=t.laser?180:80;
    PROJ.push({p:[...o],v:d.map(v=>v*sp),team:e.team,kind:e.team==="al"?"ab":"eb",dmg:t.dmg*(e.team==="al"?1:1),life:t.range/sp+.3,from:o,c:e.team==="al"?[.5,1,.5]:[1,.45,.3]})}
  LTX.push({p:o,r:5,c:[2,1.3,.5],t:.04});part(o,[0,0,0],.05,[1,.7,.3],.22,0,3,"fire");if(e.team==="en"){const d=hyp(o[0]-camP[0],o[2]-camP[2]);if(d<70)SND.enemy(d);e.lastShot=T}}
function mv2(e,to,spd,dt,strafe){let dx=to[0]-e.p[0],dz=to[1]-e.p[2],d=hyp(dx,dz);if(d<.05)return;dx/=d;dz/=d;
  if(e.detT>0){e.detT-=dt;const a=e.detA,c=Math.cos(a),s=Math.sin(a);[dx,dz]=[dx*c-dz*s,dx*s+dz*c]}
  // keep a little space from friends
  for(const o of ENTS){if(o===e||o.dead||ET[o.k].air)continue;const ox=e.p[0]-o.p[0],oz=e.p[2]-o.p[2],od=hyp(ox,oz);if(od<1.3&&od>.01){dx+=ox/od*.6;dz+=oz/od*.6}}
  if(P&&!P.dead&&!P.veh){const ox=e.p[0]-P.p[0],oz=e.p[2]-P.p[2],od=hyp(ox,oz);if(od<1.2&&od>.01){dx+=ox/od*.8;dz+=oz/od*.8}}
  const l=hyp(dx,dz)||1,x0=e.p[0],z0=e.p[2];e.p[0]+=dx/l*spd*dt;e.p[2]+=dz/l*spd*dt;collide(e.p,.4*e.sc,1.8*e.sc);e.p[1]=floorAt(e.p[0],e.p[2],e.p[1]+.3);
  const moved=hyp(e.p[0]-x0,e.p[2]-z0);if(moved<spd*dt*.3){e.blk=(e.blk||0)+dt;if(e.blk>.35){e.blk=0;e.detT=rr(.8,1.6);e.detA=(Math.random()<.5?1:-1)*rr(1.1,1.8)}}else e.blk=0;
  if(!strafe)e.yaw+=angD(e.yaw,Math.atan2(dx,-dz))*Math.min(1,dt*6);e.walk=1}
function follow(e,dt){const d=hyp(P.p[0]-e.p[0],P.p[2]-e.p[2]);if(d>5)mv2(e,[P.p[0]+Math.sin(e.id)*3,P.p[2]+Math.cos(e.id)*3],d>12?6:3.6,dt)}
function stepTank(e,t,dt){e.thinkT-=dt;if(e.thinkT<=0){e.thinkT=.4;e.tgt=chooseTarget(e);e.see=e.tgt?los([e.p[0],e.p[1]+2.6,e.p[2]],chestOf(e.tgt)):0}
  const tg=e.tgt;if(!tg)return;const tp=posOf(tg),dx=tp[0]-e.p[0],dz=tp[2]-e.p[2],dist=hyp(dx,dz),face=Math.atan2(dx,-dz);
  if(dist>40||!e.see){e.yaw+=cl(angD(e.yaw,face),-dt*.9,dt*.9);const s=t.spd*dt;e.p[0]+=Math.sin(e.yaw)*s;e.p[2]-=Math.cos(e.yaw)*s;collide(e.p,2.4,2.5)}
  e.tyaw+=cl(angD(e.tyaw,face),-dt*1.2,dt*1.2);e.fireCd-=dt;
  if(e.see&&e.fireCd<=0&&Math.abs(angD(e.tyaw,face))<.08){e.fireCd=rr(3.2,4.8);const o=[e.p[0]+Math.sin(e.tyaw)*4,e.p[1]+2.5,e.p[2]-Math.cos(e.tyaw)*4],c=chestOf(tg),tt=dist/90;
    const d=norm([c[0]-o[0]+rr(-2,2),c[1]-o[1]+2*tt*tt+rr(-.5,.5),c[2]-o[2]+rr(-2,2)]);PROJ.push({p:o,v:d.map(v=>v*90),team:"en",kind:"shell",dmg:130,r:5,life:4,g:4});
    for(let i=0;i<8;i++)part(o,[rr(-2,2),rr(0,2),rr(-2,2)],.8,[.5,.5,.5],.6,-1,0,"smoke");SND.boom(dist*.6)}}
function stepCannon(e,dt){e.fireCd-=dt;if(e.fireCd<=0){e.fireCd=rr(5,8);const tx=rr(-40,40),tz=rr(100,150),o=[e.p[0],3,e.p[2]],tt=4,dx=tx-o[0],dz=tz-o[2];
  PROJ.push({p:o,v:[dx/tt,9.8*tt/2,dz/tt],team:"en",kind:"shell",dmg:60,r:7,life:tt+1,g:9.8});part(o,[0,6,0],1,[.6,.6,.6],1.5,-1,0,"smoke");e.yaw=Math.atan2(dx,-dz)}}
function stepAir(e,t,dt){if(t.part)return;// engines and the core ride on the airship
  if(!e.d)e.d=norm([Math.sin(e.yaw),0,-Math.cos(e.yaw)]);
  let des=e.d;if(e.k==="plane"){const tg=P.veh&&P.veh.kind==="plane"?P:null;e.fireCd-=dt;
    if(tg){const tp=P.veh.p,lead=[tp[0]+P.veh.d[0]*P.veh.spd*.8,tp[1]+P.veh.d[1]*P.veh.spd*.8,tp[2]+P.veh.d[2]*P.veh.spd*.8],to=[lead[0]-e.p[0],lead[1]-e.p[1],lead[2]-e.p[2]],dist=hyp(...to);
      e.brk=(e.brk||0)-dt;if(dist<45&&e.brk<=0)e.brk=rr(1.8,3);des=e.brk>0?norm([e.d[0]+rr(-.3,.3),.3,e.d[2]+rr(-.3,.3)]):norm(to);
      const dot=e.d[0]*to[0]/dist+e.d[1]*to[1]/dist+e.d[2]*to[2]/dist;if(dot>.985&&dist<240&&e.fireCd<=0&&e.brk<=0){e.fireCd=.09;const o=[e.p[0]+e.d[0]*5,e.p[1],e.p[2]+e.d[2]*5],dd=norm([to[0]+rr(-4,4),to[1]+rr(-4,4),to[2]+rr(-4,4)]);PROJ.push({p:o,v:dd.map(v=>v*280),team:"en",kind:"eb",dmg:5,life:1.2,c:[1,.5,.3]})}}
    else des=norm([-e.p[0],-e.p[1]*.02+.05,-e.p[2]]);
    if(e.p[1]<28)des=norm([des[0],.6,des[2]]);if(e.p[1]>230)des=norm([des[0],-.3,des[2]])}
  else if(e.k==="bomber"){const v=W.vault;e.bombCd=(e.bombCd||0)-dt;if(Math.abs(e.p[0]-v[0])<20&&Math.abs(e.p[2]-(v[1]+10))<24&&e.bombCd<=0){e.bombCd=.9;PROJ.push({p:[e.p[0],e.p[1]-3,e.p[2]],v:[e.d[0]*20,-4,e.d[2]*20],team:"en",kind:"bomb",dmg:300,r:10,life:8,g:9.8})}
    if(e.p[2]>260||e.p[2]<-320){e.turn=1}if(e.turn){des=norm([v[0]-e.p[0],0,v[1]-e.p[2]]);if(Math.abs(angD(Math.atan2(e.d[0],-e.d[2]),Math.atan2(des[0],-des[2])))<.1)e.turn=0}}
  const rate=(e.k==="plane"?1.15:.35)*dt;const nd=norm([e.d[0]+(des[0]-e.d[0])*rate*2,e.d[1]+(des[1]-e.d[1])*rate*2,e.d[2]+(des[2]-e.d[2])*rate*2]);
  const yawRate=angD(Math.atan2(e.d[0],-e.d[2]),Math.atan2(nd[0],-nd[2]))/Math.max(dt,1e-3);e.roll=lerp(e.roll||0,cl(-yawRate*.8,-1.1,1.1),dt*3);e.d=nd;
  e.p[0]+=e.d[0]*t.spd*dt;e.p[1]+=e.d[1]*t.spd*dt;e.p[2]+=e.d[2]*t.spd*dt;e.fv=e.d.map(v=>v*t.spd);e.yaw=Math.atan2(e.d[0],-e.d[2]);e.pitch=Math.asin(cl(e.d[1],-1,1))}
// the airship: a slow giant with four engines; the core is shielded until the engines are gone
function stepShip(dt){const s=R.ship;if(!s||s.done)return;const core=s.core;
  if(!core.dead){s.p[2]+=6*dt;if(s.p[2]>60)s.p[2]=60;s.flak-=dt;
    const eng=s.eng.filter(e=>!e.dead);core.shield=eng.length>0;
    if(P.veh&&P.veh.kind==="plane"&&s.flak<=0){s.flak=eng.length?.55:.35;const o=[s.p[0]+rr(-14,14),s.p[1]-6,s.p[2]+rr(-30,30)],tp=P.veh.p,lead=[tp[0]+P.veh.d[0]*P.veh.spd*.6,tp[1]+P.veh.d[1]*P.veh.spd*.6,tp[2]+P.veh.d[2]*P.veh.spd*.6];
      const to=[lead[0]-o[0]+rr(-10,10),lead[1]-o[1]+rr(-8,8),lead[2]-o[2]+rr(-10,10)],d=hyp(...to);PROJ.push({p:o,v:to.map(v=>v/d*160),team:"en",kind:"flak",dmg:8,life:d/160+rr(-.15,.1)})}}
  else{s.fall=(s.fall||0)+dt;s.p[1]-=s.fall*6*dt;s.tilt=(s.tilt||0)+dt*.15;if(Math.random()<.6)boomSmall([s.p[0]+rr(-20,20),s.p[1]+rr(-5,5),s.p[2]+rr(-40,40)]);if(s.p[1]<0&&!s.done){s.done=1;for(let i=0;i<5;i++)boom([s.p[0]+rr(-30,30),2,s.p[2]+rr(-40,40)],16,0,"x","x")}}
  const off=[[-16,-2,-28],[16,-2,-28],[-16,-2,24],[16,-2,24]];s.eng.forEach((e,i)=>{if(!e.dead){e.p=[s.p[0]+off[i][0],s.p[1]+off[i][1],s.p[2]+off[i][2]]}});core.p=[s.p[0],s.p[1]-9,s.p[2]]}
// ---------- the player, on foot ----------
function stepP(dt){if(P.dead)return;if(P.veh)return P.veh.kind==="tank"?stepTankP(dt):stepPlane(dt);
  const d=ws(curW()),fw=(K.w?1:0)-(K.s?1:0),sd=(K.d?1:0)-(K.a?1:0),cy=Math.cos(P.yaw),sy=Math.sin(P.yaw);
  let wx=sy*fw+cy*sd,wz=-cy*fw+sy*sd;const wl=hyp(wx,wz);if(wl>0){wx/=wl;wz/=wl}
  P.spr=lerp(P.spr,K.shift&&fw>0&&!MB[1]&&!K.q&&P.reloadT<=0?1:0,dt*8);if(P.spr>.5)P.crouch=0;
  P.ads=cl(P.ads+((MB[1]||K.q)&&P.spr<.5&&P.swap<=0?1:-1)*dt*(d.scope?5:7)*d.adsS,0,1);
  const spd=(P.crouch?2.7:lerp(5.2,8.2,P.spr))*lerp(1,.62,P.ads)*(d.slow||1);
  const acc=P.onG?14:3;P.v[0]=lerp(P.v[0],wx*spd,Math.min(1,acc*dt));P.v[2]=lerp(P.v[2],wz*spd,Math.min(1,acc*dt));
  if(K[" "]&&P.onG){P.v[1]=5.8;P.onG=0}P.v[1]-=16*dt;
  P.p[0]+=P.v[0]*dt;P.p[2]+=P.v[2]*dt;P.p[1]+=P.v[1]*dt;
  // people and tanks are solid too
  for(const e of ENTS){if(e.dead||ET[e.k].air||e.k==="target"||e.falling)continue;const r=(e.k==="tank"?2.6:e.k==="cannon"?2.2:.42*e.sc)+.36,dx=P.p[0]-e.p[0],dz=P.p[2]-e.p[2],dd=hyp(dx,dz);if(dd<r&&dd>.001&&Math.abs(P.p[1]-e.p[1])<1.6){P.p[0]=e.p[0]+dx/dd*r;P.p[2]=e.p[2]+dz/dd*r}}
  collide(P.p,.36,P.crouch?1.2:1.8);
  const fy=floorAt(P.p[0],P.p[2],P.p[1]);if(P.p[1]<=fy){if(!P.onG&&P.v[1]<-6)shake(.25);P.p[1]=fy;P.v[1]=0;P.onG=1}else if(P.p[1]>fy+.05)P.onG=0;
  const mv=hyp(P.v[0],P.v[2]);if(P.onG&&mv>.5){const ob=P.bob;P.bob+=dt*mv*1.35;if(Math.floor(ob/Math.PI)!==Math.floor(P.bob/Math.PI))SND.step()}
  P.fireCd-=dt;P.swap=Math.max(0,P.swap-dt);P.meleeT=Math.max(0,P.meleeT-dt);P.kick=Math.max(0,P.kick-dt*4);P.inv=Math.max(0,P.inv-dt);
  if(P.reloadT>0){P.reloadT-=dt;if(P.reloadT<=0){P.reloadT=0;finishReload()}}
  // the minigun spins up first; the burst rifle fires three at a time
  if(d.spin){const was=P.spin;P.spin=cl(P.spin+(MB[0]&&P.spr<.5&&P.reloadT<=0?1:-1.4)*dt*2.4,0,1);P.spinA+=P.spin*dt*40;if(MB[0]&&was===0&&P.spin>0)tone(160,.5,"sawtooth",.05,0,520)}else P.spin=0;
  if(d.burst){if(MB[0]&&!P.trig&&!P.burstN&&P.fireCd<=0)P.burstN=d.burst;if(P.burstN>0&&P.fireCd<=0){const a=P.am[curW()],m=a.mag;fire();if(a.mag===m)P.burstN=0;else if(--P.burstN===0)P.fireCd+=d.bd}}
  else if(MB[0]&&(d.auto||!P.trig))fire();P.trig=MB[0]?1:0;
  if(P.ads>.9)R.didAds=1;
  P.hurtT+=dt;if(P.hurtT>3.5)P.hp=Math.min(100,P.hp+32*dt);R.hurtFlash=Math.max(0,R.hurtFlash-dt*.7);
  // things on the ground
  R.near=null;for(let i=PICK.length-1;i>=0;i--){const k=PICK[i];k.t+=dt;k.life-=dt;if(k.life<=0){PICK.splice(i,1);continue}const dd=hyp(k.x-P.p[0],k.z-P.p[2]);
    if(dd<1.6){if(k.k==="ammo"){for(const w of P.w){const a=P.am[w];a.res=Math.min(ws(w).res*1.5,a.res+ws(w).mag*2)}say(null,L("+ Ammo","+ Munizioni"),1,1);SND.pick();PICK.splice(i,1)}
      else if(k.k==="gren"){if(P.gren<4){P.gren++;say(null,L("+ Garlic bomb","+ Bomba all'aglio"),1,1);SND.pick();PICK.splice(i,1)}}
      else if(k.k==="gun"&&!P.w.includes(k.gun))R.near=k}}}
function swapGun(k){const old=P.w[0];P.w[0]=k.gun;P.am[k.gun]={mag:ws(k.gun).mag,res:ws(k.gun).res};P.wi=0;P.swap=.4;k.gun=old;SND.pick()}
// ---------- tank ----------
function newTank(x,z,yaw){return{kind:"tank",p:[x,0,z],yaw,tyaw:yaw,tp:0,spd:0,hp:1400,max:1400,fireCd:0,mgCd:0,trk:0}}
function stepTankP(dt){const v=P.veh,fw=(K.w?1:0)-(K.s?1:0),tr=(K.d?1:0)-(K.a?1:0);v.spd=lerp(v.spd,fw*(fw>0?11:5),dt*1.6);v.yaw+=tr*dt*1.15*(fw<0?-1:1);
  v.p[0]+=Math.sin(v.yaw)*v.spd*dt;v.p[2]-=Math.cos(v.yaw)*v.spd*dt;collide(v.p,2.6,2.6);v.trk+=v.spd*dt;
  for(const e of ENTS)if(!e.dead&&e.team==="en"&&!ET[e.k].veh&&!ET[e.k].air&&Math.abs(v.spd)>3&&hyp(e.p[0]-v.p[0],e.p[2]-v.p[2])<2.8){hurtE(e,999,"pl",[Math.sin(v.yaw),0,-Math.cos(v.yaw)],0,1)}
  v.tyaw+=cl(angD(v.tyaw,P.yaw),-dt*1.7,dt*1.7);v.tp=cl(lerp(v.tp,P.pitch+.08,dt*5),-.12,.4);P.pitch=cl(P.pitch,-.5,.5);
  v.fireCd-=dt;v.mgCd-=dt;engineSet(Math.abs(v.spd)/11);
  if(MB[0]&&v.fireCd<=0){v.fireCd=1.5;const o=[v.p[0]+Math.sin(v.tyaw)*Math.cos(v.tp)*5,v.p[1]+2.55+Math.sin(v.tp)*5,v.p[2]-Math.cos(v.tyaw)*Math.cos(v.tp)*5],tp=aimPoint(),d=norm([tp[0]-o[0],tp[1]-o[1],tp[2]-o[2]]),dist=hyp(tp[0]-o[0],tp[2]-o[2]);
    {const tt=dist/130;d[1]+=2*tt*tt/Math.max(dist,1)}PROJ.push({p:o,v:norm(d).map(x=>x*130),team:"pl",kind:"shell",dmg:420,r:7.5,life:3,g:4});SND.boom(5);shake(.5);for(let i=0;i<14;i++)part(o,[d[0]*6+rr(-2,2),rr(0,2),d[2]*6+rr(-2,2)],.9,[.55,.55,.55],.7,-1,0,"smoke");LTX.push({p:o,r:10,c:[3,2,.8],t:.08})}
  if((MB[1]||K.q)&&v.mgCd<=0){v.mgCd=.08;const o=[v.p[0]+Math.sin(v.tyaw)*2.5,v.p[1]+2.4,v.p[2]-Math.cos(v.tyaw)*2.5],tp=aimPoint(),d=norm([tp[0]-o[0]+rr(-.5,.5),tp[1]-o[1]+rr(-.3,.3),tp[2]-o[2]+rr(-.5,.5)]);const h=shoot(o,d,18,"pl",200);PROJ.push({p:o,v:d.map(x=>x*240),team:"fx",kind:"tr",life:Math.min(.4,h/240),c:[1,.8,.4]});SND.shot("lm")}
  if(v.hp<v.max&&P.hurtT>5)v.hp=Math.min(v.max,v.hp+20*dt);P.hurtT+=dt}
function aimPoint(){const c=camP,f=CF,r=rayBoxes(c,f,400);let t=r.t;for(const e of ENTS){if(e.dead||e.team!=="en")continue;const h=hitTest(e,c,f,t);if(h)t=h[0]}if(f[1]<-1e-3){const tg=-c[1]/f[1];if(tg<t)t=tg}return[c[0]+f[0]*t,c[1]+f[1]*t,c[2]+f[2]*t]}
// ---------- plane ----------
function newPlane(x,y,z,yaw){return{kind:"plane",p:[x,y,z],yaw,pitch:0,roll:0,d:[Math.sin(yaw),0,-Math.cos(yaw)],spd:70,hp:700,max:700,fireCd:0,bombCd:0,side:0}}
function stepPlane(dt){const v=P.veh;if(K.w)v.spd=Math.min(115,v.spd+30*dt);if(K.s)v.spd=Math.max(38,v.spd-30*dt);
  P.pitch=cl(P.pitch,-1.2,1.2);const dy=angD(v.yaw,P.yaw);v.yaw+=cl(dy,-1.3*dt,1.3*dt);v.pitch+=cl(P.pitch-v.pitch,-1.5*dt,1.5*dt);v.roll=lerp(v.roll,cl(dy*1.6,-1.2,1.2)+((K.d?1:0)-(K.a?1:0))*.6,dt*4);
  if(K.a||K.d){const q=((K.d?1:0)-(K.a?1:0))*dt*.9;v.yaw+=q;P.yaw+=q}
  v.d=fwdOf(v.yaw,v.pitch);v.p[0]+=v.d[0]*v.spd*dt;v.p[1]+=v.d[1]*v.spd*dt;v.p[2]+=v.d[2]*v.spd*dt;engineSet((v.spd-38)/77);
  if(Math.abs(v.p[0])>W.size-20||Math.abs(v.p[2])>W.size-20){const a=Math.atan2(-v.p[0],v.p[2]);P.yaw+=angD(P.yaw,a)*dt*2}
  if(v.p[1]<6){v.p[1]=6;if(v.pitch<-.05){hurtP(120,v.p);shake(1);boom([v.p[0],1,v.p[2]],6,0,"x","x")}P.pitch=Math.max(P.pitch,.35);v.pitch=Math.max(v.pitch,.2)}if(v.p[1]>260){P.pitch=Math.min(P.pitch,-.1)}
  v.fireCd-=dt;v.bombCd-=dt;
  if(MB[0]&&v.fireCd<=0){v.fireCd=.055;v.side=1-v.side;const r=[Math.cos(v.yaw),0,Math.sin(v.yaw)],s=v.side?2.6:-2.6,o=[v.p[0]+r[0]*s+v.d[0]*2,v.p[1]-.3,v.p[2]+r[2]*s+v.d[2]*2],aim=norm([v.d[0]+rr(-.01,.01),v.d[1]+rr(-.01,.01),v.d[2]+rr(-.01,.01)]);
    PROJ.push({p:o,v:aim.map(x=>x*430+0),team:"pl",kind:"pb",dmg:24,life:1.1,c:[1,.9,.4]});SND.shot("sm",4)}
  if((K[" "]||MB[1]||K.q)&&v.bombCd<=0){v.bombCd=.7;PROJ.push({p:[v.p[0],v.p[1]-1.5,v.p[2]],v:[v.d[0]*v.spd*.9,v.d[1]*v.spd*.9-2,v.d[2]*v.spd*.9],team:"pl",kind:"pbomb",dmg:700,r:13,life:12,g:9.8});SND.click()}
  P.hurtT+=dt;if(v.hp<v.max&&P.hurtT>6)v.hp=Math.min(v.max,v.hp+25*dt)}
// ---------- drawing people (boxes, like toy soldiers, with real light on them) ----------
const BOOT=[.12,.1,.09],BELT=[.16,.12,.08];
// an arm bone between two points, and where the elbow goes
const W0c={o:[0,0,0],R:[1,0,0,0,1,0,0,0,1]};
function segC(a,b,t,col,tz){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.max(1e-4,hyp(d[0],d[1],d[2]));bx(sub(W0c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,rot(Math.atan2(d[0],-d[2]),Math.acos(cl(-d[1]/l,-1,1)))),0,0,0,t,l/2,tz||t,col)}
function ikC(S,H,u,hint){const d=[H[0]-S[0],H[1]-S[1],H[2]-S[2]],l=hyp(d[0],d[1],d[2])||1e-4,n=d.map(v=>v/l),m=[(S[0]+H[0])/2,(S[1]+H[1])/2,(S[2]+H[2])/2];if(l>=2*u)return m;
  const k=hint[0]*n[0]+hint[1]*n[1]+hint[2]*n[2];let p=[hint[0]-n[0]*k,hint[1]-n[1]*k,hint[2]-n[2]*k];const pl=hyp(p[0],p[1],p[2])||1;const h=Math.sqrt(Math.max(0,u*u-l*l/4));return m.map((v,j)=>v+p[j]/pl*h)}
function drawPerson(e){const t=ET[e.k],c=LC[t.look],s=e.sc,dead=e.dead;let fall=0;if(dead)fall=Math.min(1,e.deadT/.55);
  const hit=e.hitT>0?1.6:1,col=v=>e.hitT>0?[Math.min(1,v[0]*hit),v[1]*.8,v[2]*.8]:v;
  const yaw=dead?e.fallDir:e.yaw,pitch=-fall*Math.PI/2*.98,sink=dead&&e.deadT>12?(e.deadT-12)*.3:0;
  const F=FR0(e.p[0],e.p[1]+(dead?.22*fall*s:0)-sink,e.p[2],rot(yaw,pitch));
  const walk=e.walk&&!dead?Math.sin(e.anim*9)*.6:0,bobY=e.walk&&!dead?Math.abs(Math.cos(e.anim*9))*.04:0;e.walk=0;
  const robot=["bot","heavy","sniper","rusher","glad","mach"].includes(t.look),wide=t.look==="heavy"||t.look==="frh"||t.look==="mach"?1.25:1,kid=t.look==="gia"?.7:1,ss=s*kid;
  const cloth=robot?4:12;MT=cloth;
  // legs swing from the hip, with boots
  for(const sd of[-1,1]){const L_=sub(F,.14*sd*ss*wide,.86*ss+bobY,0,rot(0,walk*sd));bx(L_,0,-.4*ss,0,.11*ss*wide,.4*ss,.12*ss,col(c[1]));MT=robot?4:0;bx(L_,0,-.8*ss,-.03*ss,.12*ss*wide,.07*ss,.16*ss,robot?shade(c[1],.6):BOOT);MT=cloth}
  const Tz=sub(F,0,.86*ss+bobY,0);bx(Tz,0,.36*ss,0,.27*ss*wide,.38*ss,.17*ss,col(c[0]));
  if(robot){MT=4;bx(Tz,0,.42*ss,-.175*ss,.14*ss*wide,.1*ss,.01*ss,c[3],1.6);bx(Tz,0,.02*ss,0,.29*ss*wide,.04*ss,.19*ss,shade(c[0],.6));for(const sd of[-1,1])bx(Tz,.3*sd*ss*wide,.66*ss,0,.1*ss,.08*ss,.18*ss,shade(c[0],.8))}
  else{MT=0;bx(Tz,0,.02*ss,0,.28*ss*wide,.045*ss,.18*ss,BELT);bx(Tz,0,.02*ss,-.185*ss,.045*ss,.035*ss,.01*ss,[.75,.65,.3]);MT=cloth}
  if(t.look==="nonna"||t.look==="gia"){MT=12;bx(Tz,0,.05*ss,0,.32*ss,.25*ss,.2*ss,col(c[3]))}
  if(t.look==="fr"||t.look==="frg"){MT=12;bx(Tz,0,.3*ss,-.18*ss,.2*ss,.08*ss,.02*ss,c[3])}
  if(["fr","frg","frs","frh","ita","luca","suit"].includes(t.look)){MT=12;bx(Tz,0,.38*ss,.22*ss,.18*ss,.22*ss,.07*ss,shade(c[0],.7))}// backpack
  // the head
  const H=sub(Tz,0,.92*ss,0);if(robot){MT=4;bx(H,0,0,0,.2*ss,.18*ss,.19*ss,col(c[2]));bx(H,0,.02*ss,-.19*ss,.16*ss,.05*ss,.01*ss,c[3],2.2);bx(H,0,-.12*ss,-.19*ss,.1*ss,.02*ss,.01*ss,[.1,.1,.12])}
  else{MT=11;bx(H,0,0,0,.17*ss,.19*ss,.17*ss,col(c[2]));MT=0;bx(H,-.07*ss,.03*ss,-.17*ss,.025*ss,.025*ss,.01,[.08,.08,.08]);bx(H,.07*ss,.03*ss,-.17*ss,.025*ss,.025*ss,.01,[.08,.08,.08]);bx(H,0,-.09*ss,-.171*ss,.05*ss,.012*ss,.01,[.5,.25,.2])}
  MT=12;hat(H,t.look,c,ss);
  // arms hold the gun out front (or hang down for people who don't fight)
  const calm=t.calm||e.calm,armed=!calm&&!t.melee&&!dead;let Gn=null;
  if(armed){MT=4;Gn=sub(Tz,.06*ss,.6*ss,-.38*ss);bx(Gn,0,0,0,.05*ss,.07*ss,.3*ss,[.13,.13,.15]);bx(Gn,0,.02*ss,-.36*ss,.022*ss,.022*ss,.1*ss,[.08,.08,.08]);bx(Gn,0,-.12*ss,-.05*ss,.035*ss,.08*ss,.05*ss,[.1,.1,.1]);MT=3;bx(Gn,0,-.02*ss,.3*ss,.045*ss,.06*ss,.1*ss,[.35,.22,.12])}
  for(const sd of[-1,1]){if(armed){const S=mv3(Tz,.33*sd*ss*wide,.66*ss,0),H=mv3(Gn,0,sd>0?-.13*ss:-.1*ss,sd>0?-.04*ss:-.2*ss),hi=mv3(Tz,sd*.8,-1,.2),E=ikC(S,H,.35*ss,[hi[0]-Tz.o[0],hi[1]-Tz.o[1],hi[2]-Tz.o[2]]);
      MT=cloth;segC(S,E,.08*ss,col(c[0]));segC(E,H,.072*ss,col(c[0]));MT=robot?4:11;bx({o:H,R:Gn.R},0,0,0,.065*ss,.065*ss,.065*ss,robot?shade(c[2],.7):c[2]);continue}
    const A=sub(Tz,.33*sd*ss*wide,.66*ss,0,rot(0,calm?walk*-sd*.6:1.35+(sd<0?.1:0),sd*(calm?0:.25)));MT=cloth;bx(A,0,-.26*ss,0,.08*ss,.26*ss,.09*ss,col(c[0]));MT=robot?4:11;bx(A,0,-.58*ss,0,.07*ss,.07*ss,.07*ss,robot?shade(c[2],.7):c[2])}
  if(t.melee){MT=4;const A=sub(Tz,.38*ss,.4*ss,-.3*ss,rot(0,Math.sin(e.anim*14)*.8));bx(A,0,0,-.25*ss,.1*ss,.1*ss,.25*ss,[.85,.85,.9])}
  MT=0}
function hat(H,look,c,s){const a=c[3];switch(c[4]){
  case"toque":bx(H,0,.3*s,0,.17*s,.14*s,.17*s,[.96,.96,.96]);bx(H,0,.46*s,0,.21*s,.07*s,.21*s,[.96,.96,.96]);break;
  case"pot":MT=4;bx(H,0,.24*s,0,.22*s,.08*s,.22*s,[.25,.25,.28]);bx(H,.3*s,.24*s,0,.12*s,.02*s,.03*s,[.2,.2,.2]);break;
  case"antenna":MT=4;bx(H,0,.32*s,0,.015*s,.14*s,.015*s,[.3,.3,.3]);bx(H,0,.47*s,0,.04*s,.04*s,.04*s,a,2.5);break;
  case"whisk":MT=4;bx(H,0,.3*s,0,.09*s,.12*s,.09*s,[.8,.8,.85]);break;
  case"fedora":bx(H,0,.2*s,0,.24*s,.02*s,.24*s,[.22,.22,.25]);bx(H,0,.28*s,0,.16*s,.08*s,.16*s,[.22,.22,.25]);bx(H,0,.22*s,0,.165*s,.02*s,.165*s,[.1,.1,.1]);break;
  case"kepi":bx(H,0,.25*s,0,.16*s,.09*s,.16*s,[.16,.26,.6]);bx(H,0,.17*s,-.18*s,.15*s,.015*s,.06*s,[.1,.1,.1]);bx(H,0,.35*s,0,.17*s,.015*s,.17*s,[.75,.15,.12]);break;
  case"beret":bx(H,.03*s,.21*s,0,.2*s,.05*s,.19*s,look==="frs"?[.16,.26,.6]:[.12,.12,.14]);break;
  case"helm":MT=4;bx(H,0,.17*s,0,.2*s,.1*s,.2*s,[.82,.82,.86]);MT=12;bx(H,0,.32*s,.05*s,.03*s,.1*s,.15*s,[.75,.15,.12]);break;
  case"crest":MT=4;bx(H,0,.22*s,0,.21*s,.06*s,.21*s,[.8,.65,.3]);MT=12;bx(H,0,.38*s,0,.04*s,.14*s,.24*s,[.85,.15,.1]);break;
  case"alpino":bx(H,0,.2*s,0,.2*s,.05*s,.2*s,[.3,.35,.25]);bx(H,0,.28*s,0,.14*s,.07*s,.14*s,[.3,.35,.25]);bx(H,.1*s,.36*s,.1*s,.01*s,.14*s,.03*s,[.95,.95,.95]);break;
  case"cap":bx(H,0,.2*s,0,.18*s,.05*s,.18*s,[.2,.55,.3]);bx(H,0,.17*s,-.2*s,.15*s,.015*s,.08*s,[.2,.55,.3]);break;
  case"hair":bx(H,0,.12*s,.04*s,.19*s,.12*s,.2*s,[.25,.15,.1]);bx(H,0,-.12*s,.16*s,.17*s,.2*s,.05*s,[.25,.15,.1]);break;
  case"bun":bx(H,0,.17*s,.03*s,.18*s,.06*s,.18*s,[.82,.82,.84]);bx(H,0,.26*s,.08*s,.08*s,.07*s,.08*s,[.82,.82,.84]);break;
  case"pig":bx(H,0,.15*s,.03*s,.19*s,.07*s,.19*s,[.4,.25,.1]);bx(H,-.22*s,.02*s,0,.05*s,.12*s,.05*s,[.4,.25,.1]);bx(H,.22*s,.02*s,0,.05*s,.12*s,.05*s,[.4,.25,.1]);break;
  case"flat":bx(H,0,.2*s,-.02*s,.19*s,.05*s,.2*s,[.35,.3,.25]);break}}
function drawTank(p,yaw,tyaw,tp,col,dead,trk=0){const c=dead?[.1,.1,.1]:col,F=FR0(p[0],p[1],p[2],rot(yaw));MT=4;
  bx(F,0,1,0,1.7,.6,2.9,c);bx(F,0,1.55,.2,1.45,.25,2.2,shade(c,1.1));bx(F,0,1.2,-2.95,1.5,.35,.12,shade(c,.85));
  for(const sd of[-1,1]){MT=0;bx(F,1.85*sd,.65,0,.32,.62,3.1,[.12,.12,.12]);MT=4;for(let i=-3;i<=3;i++)bx(F,1.85*sd,.55,i*.85+(trk%.85),.34,.22,.08,[.26,.26,.26]);
    for(let i=-2;i<=2;i++)cyl(sub(F,1.85*sd+.34*sd,.55,i*1.1,rot(0,0,Math.PI/2)),0,0,0,.42,.05,[.2,.2,.2],0,10);bx(F,1.55*sd,1.65,1.6,.18,.12,.5,[.2,.2,.2])}
  bx(F,.8,1.85,2.5,.12,.2,.12,[.15,.15,.15]);
  const Tt=FR0(p[0],p[1]+1.95,p[2],rot(tyaw));bx(Tt,0,.25,.2,1.15,.42,1.4,shade(c,1.05));cyl(sub(Tt,0,.72,.6),0,0,0,.4,.06,shade(c,.9),0,10);bx(Tt,-.6,.6,1.3,.06,.25,.06,[.1,.1,.1]);
  const Bb=sub(Tt,0,.35,-.9,rot(0,tp));cyl(sub(Bb,0,0,-1.8,rot(0,Math.PI/2)),0,0,0,.13,1.9,shade(c,.8),0,8);cyl(sub(Bb,0,0,-3.6,rot(0,Math.PI/2)),0,0,0,.2,.22,[.1,.1,.1],0,8);MT=0}
function drawPlane(p,yaw,pitch,roll,col,big,dead,fr){const F=FR0(p[0],p[1],p[2],rot(yaw,pitch,roll)),c=dead?[.12,.12,.12]:col,s=big?2:1;MT=4;
  cyl(sub(F,0,0,0,rot(0,Math.PI/2)),0,0,0,.62*s,3.4*s,c,0,10,.35*s);bx(F,0,0,-.2*s,5*s,.09*s,1*s,shade(c,1.1));bx(F,0,.1*s,3*s,1.8*s,.07*s,.5*s,c);bx(F,0,.7*s,3*s,.07*s,.7*s,.45*s,c);
  MT=7;bx(F,0,.5*s,-1*s,.32*s,.25*s,.7*s,[.3,.45,.6]);MT=4;cyl(sub(F,0,0,-3.45*s,rot(0,Math.PI/2)),0,0,0,.35*s,.15*s,[.2,.2,.2],0,10);
  if(!dead){const sp=T*60;bx(sub(F,0,0,-3.65*s,rot(0,0,sp)),0,0,0,1.3*s,.07,.02,[.25,.25,.25])}
  // roundels on the wings: French blue-white-red, Italian green-white-red
  const ro=fr?[[.16,.26,.6],[.95,.95,.95],[.8,.15,.12]]:[[.18,.55,.3],[.95,.95,.95],[.8,.15,.12]];MT=0;
  for(const sd of[-1,1])for(let k=0;k<3;k++)bx(F,3.4*s*sd,.1*s+.002*k,-.2*s,(.6-k*.18)*s,.005,(.6-k*.18)*s,ro[k]);
  if(big){MT=4;for(const x of[-2.4,2.4])cyl(sub(F,x*s,-.3,-.6*s,rot(0,Math.PI/2)),0,0,0,.45,.9,shade(c,.8),0,8)}MT=0}
function drawShip(s){const F=FR0(s.p[0],s.p[1],s.p[2],rot(0,s.tilt||0,(s.tilt||0)*.5));const y=[.95,.8,.32];
  MT=12;blob(s.p[0],s.p[1],s.p[2],13,11.5,48,y,0,4,.04);MT=0;
  for(let i=0;i<22;i++){const a=i*2.4,z=-38+i*3.6,r=11.2+Math.sin(i)*.8,xx=Math.cos(a)*r*Math.sin((z+48)/96*Math.PI),yy=Math.sin(a)*r*.95*Math.sin((z+48)/96*Math.PI);blob(s.p[0]+xx,s.p[1]+yy,s.p[2]+z,1.6,1.6,1.6,[.75,.55,.15],0,i,.1)}
  MT=4;bx(F,0,-12,0,4,2.4,12,[.4,.42,.5]);MT=7;bx(F,0,-12,-12.1,3.2,1.2,.1,[.9,.8,.4],.8);MT=12;bx(F,0,11,-40,.6,6,4,[.16,.26,.6]);bx(F,0,11,-40,.65,2,4,[.95,.95,.95]);for(const sd of[-1,1])bx(F,sd*9,0,-40,6,.6,4,[.16,.26,.6]);MT=0}
function drawCannon(e){const F=FR0(e.p[0],0,e.p[2],rot(e.yaw)),c=e.dead?[.12,.12,.12]:[.35,.4,.3];MT=4;bx(F,0,.6,0,1.4,.5,1.8,c);for(const sd of[-1,1])cyl(sub(F,sd*1.5,.8,.3,rot(0,0,Math.PI/2)),0,0,0,.8,.15,[.3,.2,.1],0,12);
  cyl(sub(F,0,1.2,-.4,rot(0,-(Math.PI/2-.6))),0,2,0,.3,2.2,shade(c,.7),0,10,.24);MT=0}
function drawTarget(e){const F=FR0(e.p[0],e.p[1],e.p[2],rot(e.yaw));MT=3;if(!e.wall)bx(F,0,.6,0,.05,.6,.05,[.4,.28,.16]);
  cyl(sub(F,0,1.45,0,rot(0,Math.PI/2)),0,0,0,.5,.035,[.75,.5,.25],0,16);MT=17;cyl(sub(F,0,1.45,-.045,rot(0,Math.PI/2)),0,0,0,.42,.012,[.82,.16,.08],0,16);
  MT=12;for(let i=0;i<6;i++)cyl(sub(F,Math.sin(i*2.4)*.22,1.45+Math.cos(i*2.4)*.22,-.06,rot(0,Math.PI/2)),0,0,0,.07,.01,[.95,.9,.75],0,8);MT=4;cyl(sub(F,0,1.45,-.065,rot(0,Math.PI/2)),0,0,0,.05,.01,[.2,.2,.2],0,8);MT=0}
// ---------- the gun in your hands ----------
let swX=0,swY=0;
function drawView(dt){if(P.veh||P.dead)return;const w=curW(),d=ws(w),a=P.ads,bob=Math.sin(P.bob)*.018*(1-a*.8),bob2=Math.abs(Math.cos(P.bob))*.012*(1-a*.8),
  rlT=P.reloadT>0?Math.min(1,(d.rl-P.reloadT)/d.rl):0,rl=P.reloadT>0?Math.sin(rlT*Math.PI):0,sw=P.swap>0?P.swap/.4:0,ml=P.meleeT>0?Math.sin((.55-P.meleeT)/.55*Math.PI):0,spr=P.spr;
  swX=lerp(swX,0,Math.min(1,dt*9));swY=lerp(swY,0,Math.min(1,dt*9));
  const Rv=rot(P.yaw,P.pitch),e=[P.p[0],P.p[1]+eyeH(),P.p[2]],F=FR0(e[0],e[1],e[2],Rv);
  const kx=lerp(.17,0,a)+bob-spr*.05-swX*.0006*(1-a*.7),ky=lerp(-.175,-.1,a)-bob2-rl*.16-sw*.4+spr*-.04+swY*.0006*(1-a*.7),kz=lerp(-.46,-.36,a)+P.kick*.06;
  const G=sub(F,kx,ky,kz,rot(spr*.55+ml*.4+swX*.002,rl*.45-P.kick*.12-sw+swY*.0015,ml*.3+rl*.35));if(d.scope&&a>.95)return;const L=d.len;
  const cm=CAMO[codS().camo[w]|0],cc=cm&&cm[2],MET=cc?shade(cc,.85):[.16,.16,.18],DK=cc?shade(cc,.45):[.08,.08,.09],acc=cc||d.col;
  const mag=(x,y,z,hx,hy,hz,c)=>{const drop=P.reloadT>0?Math.max(0,Math.sin(Math.min(1,rlT*1.6)*Math.PI))*.25:0;bx(G,x,y-drop,z,hx,hy,hz,c)};
  MT=4;
  switch(w){
   case"tb": bx(G,0,0,-L*.32,.034,.05,L*.3,MET);bx(G,0,.005,-L*.68,.03,.035,L*.08,acc);cyl(sub(G,0,.01,-L*.9,rot(0,Math.PI/2)),0,0,0,.014,L*.14,DK,0,8);bx(G,0,.065,-L*.3,.012,.018,L*.18,DK);
     bx(G,0,.072,-L*.62,.006,.02,.006,DK);mag(0,-.1,-L*.4,.024,.07,.035,acc);bx(G,0,-.08,-L*.08,.026,.06,.03,DK);MT=3;bx(G,0,-.025,.04,.028,.045,.06,[.32,.2,.1]);MT=4;
     cyl(sub(G,0,.02,-L*.78),0,0,0,.035,.03,acc,0,10);break;
   case"sm": bx(G,0,0,-L*.3,.032,.048,L*.32,MET);cyl(sub(G,0,.005,-L*.82,rot(0,Math.PI/2)),0,0,0,.022,L*.2,DK,0,8);mag(0,-.14,-L*.42,.022,.1,.03,acc);
     MT=17;for(let i=0;i<4;i++)cyl(sub(G,0,-.05,-L*.12-i*.075,rot(0,Math.PI/2)),0,0,0,.04,.028,[.72,.3,.26],0,10);MT=4;bx(G,0,.06,-L*.35,.008,.016,.008,DK);bx(G,0,-.075,-.02,.022,.06,.03,DK);break;
   case"ps": bx(G,0,0,-L*.25,.036,.05,L*.25,MET);cyl(sub(G,0,.012,-L*.65,rot(0,Math.PI/2)),0,0,0,.024,L*.3,[.22,.22,.24],0,10);cyl(sub(G,0,-.04,-L*.6,rot(0,Math.PI/2)),0,0,0,.032,L*.2,[.55,.55,.58],0,10);
     bx(G,0,-.04,-L*.62+Math.min(P.pump,1)*.08,.04,.035,L*.09,[.3,.24,.18]);MT=3;bx(G,0,-.03,.07,.032,.055,.11,[.3,.2,.12]);MT=4;cyl(sub(G,0,.065,-L*.88),0,0,0,.025,.03,[.85,.85,.85],0,8);break;
   case"os": bx(G,0,0,-L*.3,.03,.045,L*.3,acc);cyl(sub(G,0,.005,-L*.8,rot(0,Math.PI/2)),0,0,0,.016,L*.22,DK,0,8);cyl(sub(G,0,.085,-L*.33,rot(0,Math.PI/2)),0,0,0,.032,L*.2,DK,0,12);
     MT=7;bx(G,0,.085,-L*.55,.026,.026,.004,[.2,.5,.3],.4);MT=4;cyl(sub(G,0,.085,-L*.1,rot(0,Math.PI/2)),0,0,0,.036,.02,DK,0,12);mag(0,-.085,-L*.32,.02,.045,.04,DK);MT=3;bx(G,0,-.03,.1,.03,.06,.14,[.28,.35,.12]);break;
   case"lm": bx(G,0,0,-L*.3,.045,.055,L*.32,MET);cyl(sub(G,0,.005,-L*.84,rot(0,Math.PI/2)),0,0,0,.024,L*.2,DK,0,8);mag(.06,-.08,-L*.32,.055,.065,.085,[.85,.6,.25]);
     MT=12;bx(G,.055,-.02,-L*.32,.012,.03,.085,[.9,.8,.5]);MT=4;bx(G,0,.07,-L*.3,.05,.018,L*.24,[.75,.3,.12]);for(const sd of[-1,1])bx(G,.03*sd,-.07,-L*.86,.006,.06,.006,DK);break;
   case"bp": bx(G,0,0,-L*.4,.03,.04,L*.45,acc);MT=12;for(let i=0;i<5;i++)bx(G,0,.042,-L*.1-i*.05,.031,.004,.012,[.95,.85,.6]);MT=4;bx(G,0,-.08,-.02,.026,.07,.032,DK);mag(0,-.15,-.02,.02,.02,.025,DK);break;
   case"mc": cyl(sub(G,0,.02,-L*.48,rot(0,Math.PI/2)),0,0,0,.075,L*.45,[.38,.32,.28],0,12);cyl(sub(G,0,.02,-L*.95,rot(0,Math.PI/2)),0,0,0,.09,.04,[.45,.28,.18],0,12);
     MT=17;if(P.am.mc.mag>0||P.reloadT>0)blob(...mv3(G,0,.02,-L*.93),.06,.06,.06,[.45,.25,.15],0,3);MT=4;bx(G,0,-.1,-.05,.03,.07,.035,DK);bx(G,0,.11,-L*.4,.015,.03,.05,DK);break;
   case"rg":{const C=(x,y,z,r,h,cc,sg=10,r2)=>cyl(sub(G,x,y,z,rot(0,Math.PI/2)),0,0,0,r,h,cc,0,sg,r2),OL=[.28,.32,.22];C(0,.03,-.02,.034,.48,OL);C(0,.03,.56,.034,.1,[.22,.25,.18],10,.078);MT=3;C(0,.03,-.08,.052,.13,[.42,.26,.13]);MT=4;
     bx(G,-.055,.09,-.04,.014,.03,.05,DK);bx(sub(G,0,-.075,.03,rot(0,-.2)),0,0,0,.022,.06,.03,DK);MT=3;bx(sub(G,0,-.075,-.2,rot(0,-.1)),0,0,0,.02,.055,.028,[.42,.26,.13]);MT=4;
     if(P.am.rg&&P.am.rg.mag>0&&P.reloadT<=0){MT=17;C(0,.03,-.56,.028,.07,OL,8);C(0,.03,-.72,.085,.09,[.34,.38,.27],12);C(0,.03,-.92,.012,.11,[.34,.38,.27],12,.085);MT=4}break}
   case"br": bx(G,0,0,-L*.3,.034,.05,L*.3,MET);bx(G,0,.005,-L*.7,.032,.04,L*.12,acc);cyl(sub(G,0,.01,-L*.92,rot(0,Math.PI/2)),0,0,0,.014,L*.1,DK,0,8);bx(G,0,.075,-L*.25,.008,.02,L*.12,DK);
     mag(0,-.1,-L*.38,.024,.065,.032,acc);bx(G,0,-.08,-L*.06,.024,.06,.03,DK);MT=3;bx(G,0,-.02,.06,.026,.042,.07,acc);MT=12;for(let i=0;i<4;i++)bx(G,.034,.005,-L*.62-i*.035,.003,.006,.006,[.98,.95,.85]);MT=4;break;
   case"as": bx(G,0,0,-L*.28,.04,.055,L*.3,MET);cyl(sub(G,0,.015,-L*.75,rot(0,Math.PI/2)),0,0,0,.026,L*.22,DK,0,10);bx(G,0,-.035,-L*.62,.036,.03,L*.1,acc);
     MT=12;cyl(sub(G,0,-.11,-L*.38,rot(0,0,Math.PI/2)),0,0,0,.075,.034,acc,0,14);for(let i=0;i<6;i++){const q=i/6*TAU;blob(...mv3(G,.036,-.11+Math.cos(q)*.045,-L*.38+Math.sin(q)*.045),.016,.016,.012,[.95,.88,.62],0,i,.2)}MT=4;
     bx(G,0,-.08,-L*.06,.026,.06,.03,DK);MT=3;bx(G,0,-.025,.07,.03,.05,.1,shade(acc,.7));MT=4;break;
   case"dm": bx(G,0,0,-L*.28,.03,.045,L*.28,acc);cyl(sub(G,0,.012,-L*.78,rot(0,Math.PI/2)),0,0,0,.016,L*.24,DK,0,8);cyl(sub(G,0,.012,-L*.98,rot(0,Math.PI/2)),0,0,0,.026,.025,MET,0,10,.018);
     mag(0,-.085,-L*.3,.022,.05,.035,DK);bx(G,0,-.075,-L*.05,.024,.055,.03,DK);bx(G,0,.06,-L*.12,.006,.015,.006,DK);MT=3;bx(G,0,-.03,.09,.028,.055,.12,[.25,.15,.08]);MT=4;break;
   case"lr": bx(G,0,0,-L*.2,.028,.04,L*.18,MET);cyl(sub(G,0,.012,-L*.62,rot(0,Math.PI/2)),0,0,0,.016,L*.4,DK,0,8);cyl(sub(G,0,-.022,-L*.6,rot(0,Math.PI/2)),0,0,0,.012,L*.32,DK,0,8);
     MT=3;bx(G,0,-.02,-L*.5,.026,.024,L*.12,acc);bx(G,0,-.035,.1,.026,.055,.13,acc);MT=4;bx(G,0,-.075,-.03,.006,.03,.045,DK);bx(G,0,.05,-L*.9,.004,.014,.004,DK);
     MT=12;for(let i=0;i<3;i++)bx(G,0,.044,-L*.3-i*.05,.012,.003,.022,[.95,.85,.45]);MT=4;break;
   case"mg":{bx(G,0,-.01,-L*.12,.05,.06,L*.18,MET);for(let i=0;i<6;i++){const q=i/6*TAU+P.spinA;cyl(sub(G,Math.cos(q)*.028,.01+Math.sin(q)*.028,-L*.62,rot(0,Math.PI/2)),0,0,0,.009,L*.36,DK,0,6)}
     for(const z of[-L*.4,-L*.9])cyl(sub(G,0,.01,z,rot(0,Math.PI/2)),0,0,0,.046,.012,MET,0,12);mag(.075,-.07,-L*.12,.04,.06,.07,acc);bx(G,0,.085,-L*.12,.01,.02,.1,DK);bx(G,0,-.09,-L*.05,.026,.05,.03,DK);
     MT=12;for(let i=0;i<5;i++)bx(G,.116,-.04-i*.022,-L*.12,.002,.006,.05,[.85,.7,.3]);MT=4;break}
   case"rv": bx(G,0,.005,-L*.2,.026,.04,L*.28,MET);MT=12;cyl(sub(G,0,.002,-L*.18,rot(0,Math.PI/2)),0,0,0,.042,.045,acc,0,8);MT=4;cyl(sub(G,0,.02,-L*.68,rot(0,Math.PI/2)),0,0,0,.014,L*.32,MET,0,8);
     bx(G,0,.05,-L*.95,.004,.012,.006,DK);MT=3;bx(sub(G,0,-.07,.02,rot(0,-.3)),0,0,0,.022,.06,.03,[.42,.26,.14]);MT=4;break;
   case"mp": bx(G,0,.008,-L*.45,.028,.035,L*.5,acc);bx(G,0,-.04,-L*.4,.026,.016,L*.42,MET);bx(G,0,-.08,-.02,.024,.065,.03,DK);mag(0,-.17,-.02,.02,.05,.024,DK);
     cyl(sub(G,0,.008,-L*.97,rot(0,Math.PI/2)),0,0,0,.012,.02,DK,0,8);bx(G,0,.05,-L*.85,.005,.01,.005,DK);break}
  // attachments: they sit where each gun has room for them
  if(!WP[w].boom){const at=d.att,T={tb:.085,br:.095,sm:.068,as:.058,ps:.07,dm:.062,lr:.05,lm:.092,mg:.106,bp:.045,rv:.062,mp:.046}[w]||.055,
    MZ={tb:[.01,-L*1.04],sm:[.005,-L*1.02],ps:[.012,-L*.95],os:[.005,-L*1.02],lm:[.005,-L*1.04],bp:[0,-L*.85],br:[.01,-L*1.02],dm:[.012,-L*1.04],as:[.015,-L*.97],mg:[.01,-L*.98],lr:[.012,-L*1.02],rv:[.02,-L*1.0],mp:[.008,-L*1.03]}[w]||[.01,-L],
    MP={tb:[0,-.1,-L*.4,.024,.07,.035],br:[0,-.1,-L*.38,.024,.065,.032],sm:[0,-.14,-L*.42,.022,.1,.03],os:[0,-.085,-L*.32,.02,.045,.04],dm:[0,-.085,-L*.3,.022,.05,.035],lm:[.06,-.08,-L*.32,.055,.065,.085],mg:[.075,-.07,-L*.12,.04,.06,.07],bp:[0,-.15,-.02,.02,.02,.025],mp:[0,-.17,-.02,.02,.05,.024]}[w],
    oz=-L*.3,CZ=(x,y,z,r,h,c,sg=10,r2)=>cyl(sub(G,x,y,z,rot(0,Math.PI/2)),0,0,0,r,h,c,0,sg,r2);
   if(w!=="os"){if(at.o==="rd"){bx(G,0,T+.006,oz,.016,.006,.03,DK);bx(G,0,T+.03,oz-.02,.018,.02,.004,DK);bx(G,0,T+.03,oz+.02,.018,.02,.004,DK);if(a<.9)glow(...mv3(G,0,T+.03,oz-.02),.006,[1,.15,.1],2.5)}
    else if(at.o==="ho"){bx(G,0,T+.008,oz,.02,.008,.042,DK);for(const sd of[-1,1])bx(G,sd*.02,T+.035,oz-.02,.004,.026,.02,DK);bx(G,0,T+.064,oz-.02,.024,.004,.02,DK);MT=7;bx(G,0,T+.036,oz-.035,.016,.022,.002,[.35,.55,.6],.25);MT=4}
    else if(at.o==="sc"){for(const z of[oz+.05,oz-.06])bx(G,0,T+.012,z,.01,.012,.01,DK);CZ(0,T+.04,oz,.022,L*.16+.02,DK,12);CZ(0,T+.04,oz-L*.16-.04,.032,.022,DK,12,.024);CZ(0,T+.04,oz+L*.16+.03,.028,.016,DK,12)}}
   const[my,mz]=MZ;if(at.m==="su")CZ(0,my,mz-.075,.024,.075,DK,12);else if(at.m==="co"){bx(G,0,my,mz-.028,.022,.022,.028,MET);for(const sd of[-1,1])bx(G,sd*.0225,my,mz-.03,.002,.012,.016,[.02,.02,.02])}
   else if(at.m==="lb"){MT=3;CZ(0,my,mz-.06,.018,.06,[.75,.55,.32],10);MT=4;CZ(0,my,mz-.122,.02,.008,DK,10)}
   if(at.u==="vg"){MT=3;bx(G,0,-.095,-L*.6,.014,.04,.016,[.62,.44,.24]);MT=4;bx(G,0,-.05,-L*.6,.016,.008,.03,DK)}
   else if(at.u==="la"){bx(G,.03,-.03,-L*.62,.012,.012,.035,DK);glow(...mv3(G,.03,-.03,-L*.62-.04),.008,[1,.1,.08],3)}
   else if(at.u==="ag"){bx(G,0,-.05,-L*.6,.016,.008,.035,DK);bx(sub(G,0,-.075,-L*.6,rot(0,.7)),0,0,0,.014,.032,.014,DK)}
   if(MP){const[x,y,z,hx,hy,hz]=MP,yb=y-hy;if(at.g==="xm")mag(x,yb-.03,z,hx*.96,.032,hz*.96,DK);else if(at.g==="fm"){mag(x+hx*2+.006,y,z,hx,hy,hz,DK);bx(G,x+hx+.003,y,z,hx+.004,.008,hz+.002,[.75,.15,.1])}
    else if(at.g==="dr"){const dr=P.reloadT>0?Math.max(0,Math.sin(Math.min(1,(d.rl-P.reloadT)/d.rl*1.6)*Math.PI))*.25:0;cyl(sub(G,x,yb-.04-dr,z,rot(0,0,Math.PI/2)),0,0,0,.065,hx*1.3+.01,DK,0,14)}}}
  // gloved hands on the grip and under the barrel, red sleeves running back to the elbows
  const pmp=Math.min(P.pump||0,1)*.08,HG={tb:[[0,-.1,-L*.08],[0,-.075,-L*.55]],sm:[[0,-.1,-.02],[0,-.1,-L*.5]],ps:[[0,-.075,.03],[0,-.08,-L*.62+pmp]],os:[[0,-.08,.03],[0,-.065,-L*.45]],lm:[[0,-.1,-.02],[0,-.085,-L*.55]],
    bp:[[0,-.1,-.02],[-.035,-.12,0]],rv:[[0,-.1,-.02],[-.035,-.12,0]],mp:[[0,-.1,-.02],[-.035,-.12,0]],br:[[0,-.1,-L*.06],[0,-.075,-L*.55]],as:[[0,-.1,-L*.06],[0,-.075,-L*.6]],
    dm:[[0,-.1,-L*.05],[0,-.065,-L*.45]],lr:[[0,-.1,-.03],[0,-.06,-L*.5]],mg:[[0,-.12,-L*.05],[0,-.09,-L*.4]],mc:[[0,-.12,-.05],[0,-.1,-L*.5]],rg:[[0,-.13,.03],[0,-.12,-.2]]}[w]||[[0,-.1,-.03],[0,-.075,-L*.5]];
  const GL=[.16,.14,.13],SL=[.42,.07,.06],rh=mv3(G,...HG[0]),lh=mv3(G,...HG[1]),re=mv3(G,.13,-.34,HG[0][2]+.3),le=mv3(G,-.2,-.34,HG[1][2]+.26);
  MT=12;segC(rh,re,.042,SL);segC(lh,le,.042,SL);segC(re,mv3(G,.2,-.62,HG[0][2]+.55),.05,SL);segC(le,mv3(G,-.3,-.62,HG[1][2]+.5),.05,SL);
  bx(sub(G,...HG[0]),0,0,0,.034,.045,.05,GL);bx(sub(G,...HG[1]),0,0,0,.04,.034,.06,GL);MT=0;
  if(P.fireCd>60/d.rpm-.05&&P.fireCd>0&&!d.boom&&!d.quiet){const m=muzzle(),s=.1+Math.random()*.06;glow(...m,s*1.6,[1,.75,.35],2.2,Math.random()*3);glow(...m,s*.8,[1,.95,.8],3)}}
const mv3=(F,x,y,z)=>{const p=mv(F.R,x,y,z);return[F.o[0]+p[0],F.o[1]+p[1],F.o[2]+p[2]]};
// ---------- graphics quality ----------
const GQ=()=>{const z=codS();return z.gq==null?(TCH.on?0:2):cl(z.gq,0,3)};let fpsT=0,fpsN=0,fpsAcc=0,gqAuto=false;
// if the game runs slowly, step the graphics down (one level at a time) until it's smooth; choosing a level in Settings stops this
function gqWatch(dt){if(gqAuto||st!=="play"||paused)return;fpsT+=dt;if(fpsT<1.5)return;fpsAcc+=dt;fpsN++;if(fpsT>5.5){const avg=fpsAcc/fpsN,z=codS();fpsT=0;fpsAcc=0;fpsN=0;
  if(avg>1/32&&GQ()>0){z.gq=GQ()-1;say(null,L(`Graphics set to ${N(QN[z.gq])} so the game runs smoothly (Settings to change)`,`Grafica impostata su ${N(QN[z.gq])} per andare fluido (Impostazioni per cambiare)`),4,1)}else gqAuto=true}}
// ---------- the frame ----------
let VPm=null,FOV=1.2,SMm=null;
const BIAS=[.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1];
function useT(u,t,unit){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,unit)}
function pass(p,fb,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,fb?fb.f:null);gl.viewport(0,0,fb?fb.w:w,fb?fb.h:h);gl.useProgram(p[0]);return p[1]}
function tri(){gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3)}
function render(dt){const q=QS[GQ()],w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(devicePixelRatio||1,q.dpr)*q.scale,CW=Math.max(2,Math.round(w*dpr)),CH=Math.max(2,Math.round(h*dpr)),post=q.post;
  if(cv.width!==CW||cv.height!==CH){cv.width=CW;cv.height=CH}const hd=Math.min(devicePixelRatio||1,2);if(hud.width!==Math.round(w*hd)||hud.height!==Math.round(h*hd)){hud.width=Math.round(w*hd);hud.height=Math.round(h*hd)}
  if(post&&(!FBS||FBS.w!==CW||FBS.h!==CH))makeTargets(CW,CH);
  // the camera
  let eye,ctr,up=[0,1,0];const sk=shk>0?[rr(-1,1)*shk*.08,rr(-1,1)*shk*.08,rr(-1,1)*shk*.08]:[0,0,0];shk=Math.max(0,shk-dt*2.5);
  if(R&&R.cut3){eye=R.cut3.eye;ctr=R.cut3.at}
  else if(P.veh&&P.veh.kind==="tank"){const v=P.veh,f=fwdOf(P.yaw,P.pitch);eye=[v.p[0]-f[0]*11,v.p[1]+5.2-f[1]*6,v.p[2]-f[2]*11];eye[1]=Math.max(eye[1],1.5);ctr=[eye[0]+f[0]*30,eye[1]+f[1]*30-1.5,eye[2]+f[2]*30]}
  else if(P.veh){const v=P.veh,f=fwdOf(P.yaw,P.pitch);eye=[v.p[0]-v.d[0]*17+0,v.p[1]+4.5-v.d[1]*12,v.p[2]-v.d[2]*17];ctr=[v.p[0]+f[0]*40,v.p[1]+f[1]*40,v.p[2]+f[2]*40];up=mv(rot(v.yaw,v.pitch,v.roll*.35),0,1,0)}
  else{const e=[P.p[0],P.p[1]+eyeH(),P.p[2]],f=fwdOf(P.yaw,P.pitch);eye=e;ctr=[e[0]+f[0],e[1]+f[1],e[2]+f[2]]}
  eye=[eye[0]+sk[0],eye[1]+sk[1],eye[2]+sk[2]];camP=eye;
  const fz=norm3([ctr[0]-eye[0],ctr[1]-eye[1],ctr[2]-eye[2]]);CF=fz;CR=norm3([fz[2]*up[1]-fz[1]*up[2],fz[0]*up[2]-fz[2]*up[0],fz[1]*up[0]-fz[0]*up[1]]).map(v=>-v);CU=[CR[1]*fz[2]-CR[2]*fz[1],CR[2]*fz[0]-CR[0]*fz[2],CR[0]*fz[1]-CR[1]*fz[0]];
  const d=P.veh||!P?null:ws(curW()),tfov=P.veh?(P.veh.kind==="plane"?1.25:1.1):d?lerp(1.25,d.fov*Math.PI/180,P.ads):1.2;FOV=lerp(FOV,tfov,Math.min(1,dt*14));
  const NEAR=.05,far=W.size>200?1800:500,asp=w/h,proj=persp(FOV,asp,NEAR,far),view=look(eye,ctr,up);VPm=mul(proj,view);
  // everything that moves, written once and used by every pass
  OUT=DB;on=0;SPG.n=0;SPA.n=0;MT=0;drawDyn(dt);const nDyn=on;
  gl.bindVertexArray(dvao);gl.bindBuffer(gl.ARRAY_BUFFER,dbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,DB,0,nDyn);
  // 1. the sun's shadow map, centred a little ahead of you and snapped to its pixels so edges don't crawl
  const shOn=!!(q.sh&&W.shadow&&W.sun[1]>.05);let shR=0;
  if(shOn){shadowTarget(q.sh);shR=P.veh&&P.veh.kind==="plane"?170:P.veh?80:W.size>200?70:Math.min(55,W.size);const tx=2*shR/q.sh,fw=norm3([fz[0],0,fz[2]]);
    let c=[eye[0]+fw[0]*shR*.45,0,eye[2]+fw[2]*shR*.45];const lu=Math.abs(W.sun[1])>.98?[0,0,1]:[0,1,0];let lv=look([c[0]+W.sun[0]*300,c[1]+W.sun[1]*300,c[2]+W.sun[2]*300],c,lu);
    const rx=[lv[0],lv[4],lv[8]],ry=[lv[1],lv[5],lv[9]],ax=c[0]*rx[0]+c[1]*rx[1]+c[2]*rx[2],ay=c[0]*ry[0]+c[1]*ry[1]+c[2]*ry[2],sx=Math.round(ax/tx)*tx-ax,sy=Math.round(ay/tx)*tx-ay;
    c=[c[0]+rx[0]*sx+ry[0]*sy,c[1]+rx[1]*sx+ry[1]*sy,c[2]+rx[2]*sx+ry[2]*sy];lv=look([c[0]+W.sun[0]*300,c[1]+W.sun[1]*300,c[2]+W.sun[2]*300],c,lu);
    const LM=mul(ortho(-shR,shR,-shR,shR,1,650),lv);SMm=mul(BIAS,LM);
    gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,q.sh,q.sh);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
    gl.useProgram(dprog);gl.uniformMatrix4fv(DU.uL,false,LM);gl.bindVertexArray(svao);gl.drawArrays(gl.TRIANGLES,0,nS);gl.bindVertexArray(dvao);gl.drawArrays(gl.TRIANGLES,0,nDyn/VF);gl.disable(gl.POLYGON_OFFSET_FILL)}
  // 2. the scene
  const G=W.grade,tone=post&&HDR?0:1;
  gl.bindFramebuffer(gl.FRAMEBUFFER,post?FBS.scene.f:null);gl.viewport(0,0,CW,CH);gl.clearColor(...hexc(W.fogC),1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(sprog);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.uniform3fv(SU.uR,CR);gl.uniform3fv(SU.uU,CU);gl.uniform3fv(SU.uF,fz);gl.uniform3fv(SU.uTop,hexc(W.top));gl.uniform3fv(SU.uHor,hexc(W.hor));gl.uniform3fv(SU.uSun,W.sun);gl.uniform3fv(SU.uSunC,W.sunC);
  const ty=Math.tan(FOV/2);gl.uniform2f(SU.uTan,ty*asp,ty);gl.uniform1f(SU.uStars,W.stars);gl.uniform1f(SU.uTime,T%1000);gl.uniform1f(SU.uTone,tone);gl.uniform1f(SU.uCloud,W.cloud||0);tri();
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  gl.useProgram(prog);gl.uniformMatrix4fv(U_.uVP,false,VPm);gl.uniform3fv(U_.uEye,eye);gl.uniform3fv(U_.uSun,W.sun);gl.uniform3fv(U_.uSunC,W.sunC);gl.uniform3fv(U_.uSky,W.sky);gl.uniform3fv(U_.uGnd,W.gnd);
  gl.uniform3fv(U_.uFogC,hexc(W.fogC));gl.uniform3fv(U_.uTop,hexc(W.top).map(v=>v*v));gl.uniform3fv(U_.uHor,hexc(W.hor).map(v=>v*v));gl.uniform3fv(U_.uG2,hexc(W.ground2||W.ground));
  gl.uniform1f(U_.uFog,P&&P.veh&&P.veh.kind==="plane"?W.fog*.5:W.fog);gl.uniform1f(U_.uTime,T%1000);gl.uniform1f(U_.uTile,W.tile);gl.uniform1f(U_.uGSpec,W.gspec||.08);gl.uniform1f(U_.uTone,tone);gl.uniform1f(U_.uWet,W.wet||0);
  gl.uniform1f(U_.uShOn,shOn?1:0);if(shOn){gl.uniformMatrix4fv(U_.uSM,false,SMm);gl.uniform1f(U_.uNB,2*shR/q.sh*1.5);gl.uniform2f(U_.uShTx,1/q.sh,1/q.sh);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(U_.uShadow,5)}
  else{gl.uniformMatrix4fv(U_.uSM,false,BIAS);gl.uniform1f(U_.uNB,0);gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,null);gl.uniform1i(U_.uShadow,5)}
  // the 12 nearest lights (fires flicker)
  const Ls=W.lights.concat(LTX.map(l=>({p:l.p,r:l.r,c:l.c,fl:0}))).map(l=>({l,d:hyp(l.p[0]-eye[0],l.p[1]-eye[1],l.p[2]-eye[2])-l.r})).sort((a,b)=>a.d-b.d).slice(0,12),LU=new Float32Array(48),LCc=new Float32Array(36);
  Ls.forEach(({l},i)=>{const f=l.fl?.75+.25*Math.sin(T*13+l.ph)*Math.sin(T*7.3+l.ph*2):1;LU.set([...l.p,l.r],i*4);LCc.set(l.c.map(v=>v*f),i*3)});gl.uniform4fv(U_.uL,LU);gl.uniform3fv(U_.uLC,LCc);gl.uniform1i(U_.uNL,Ls.length);
  gl.bindVertexArray(svao);gl.drawArrays(gl.TRIANGLES,0,nS);gl.bindVertexArray(dvao);gl.drawArrays(gl.TRIANGLES,0,nDyn/VF);
  const h2w=post?FBS.ao.w:0,h2h=post?FBS.ao.h:0;
  // 3. ambient occlusion, darkening corners and the ground under things
  if(post&&q.ao){gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);let u=pass(PP.ao,FBS.ao);useT(u.uD,FBS.scene.d,0);gl.uniform2f(u.uTan,ty*asp,ty);gl.uniform2f(u.uPx,1/h2w,1/h2h);gl.uniform1f(u.uN,NEAR);gl.uniform1f(u.uF,far);gl.uniform1f(u.uRad,.7);tri();
    u=pass(PP.blurao,FBS.ao2);useT(u.uT,FBS.ao.t,0);gl.uniform2f(u.uPx,1/h2w,1/h2h);tri();
    u=pass(PP.mul,FBS.scene);useT(u.uT,FBS.ao2.t,0);gl.uniform1f(u.uK,.85);gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);tri();gl.disable(gl.BLEND)}
  // 4. light shafts from the sun, worked out from where the sky shows
  let shaftK=0,sp=null;if(post&&q.shaft&&G.shaft>0&&W.sun[1]>0){const s=[eye[0]+W.sun[0]*1000,eye[1]+W.sun[1]*1000,eye[2]+W.sun[2]*1000],m=VPm,cx=m[0]*s[0]+m[4]*s[1]+m[8]*s[2]+m[12],cy=m[1]*s[0]+m[5]*s[1]+m[9]*s[2]+m[13],cw=m[3]*s[0]+m[7]*s[1]+m[11]*s[2]+m[15];
    if(cw>0){sp=[cx/cw*.5+.5,cy/cw*.5+.5];const face=Math.max(0,fz[0]*W.sun[0]+fz[1]*W.sun[1]+fz[2]*W.sun[2]);shaftK=G.shaft*Math.pow(face,2)*.5*cl(1.4-Math.max(Math.abs(sp[0]-.5),Math.abs(sp[1]-.5)),0,1)}}
  if(shaftK>.01){gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);let u=pass(PP.shm,FBS.sm);useT(u.uD,FBS.scene.d,0);gl.uniform2f(u.uSp,...sp);gl.uniform1f(u.uAsp,asp);tri();
    u=pass(PP.shb,FBS.sb);useT(u.uT,FBS.sm.t,0);gl.uniform2f(u.uSp,...sp);tri()}
  // 5. smoke and glow, soft and see-through
  gl.bindFramebuffer(gl.FRAMEBUFFER,post?FBS.scene.f:null);gl.viewport(0,0,CW,CH);gl.enable(gl.DEPTH_TEST);gl.depthMask(false);gl.enable(gl.BLEND);
  for(const g of W.glows)glow(g[0],g[1],g[2],g[3],g[4],g[5]);
  gl.useProgram(pprog);gl.uniformMatrix4fv(PU.uVP,false,VPm);gl.uniform3fv(PU.uEye,eye);gl.uniform1f(PU.uFog,W.fog);gl.uniform3fv(PU.uFogC,hexc(W.fogC));gl.uniform1f(PU.uTone,tone);
  gl.uniform3fv(PU.uAmb,[W.sky[0]*.8+W.sunC[0]*.45,W.sky[1]*.8+W.sunC[1]*.45,W.sky[2]*.8+W.sunC[2]*.45]);
  if(SPA.n){gl.uniform1f(PU.uMode,1);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(avao);gl.bindBuffer(gl.ARRAY_BUFFER,abuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPA.a,0,SPA.n);gl.drawArrays(gl.TRIANGLES,0,SPA.n/VF)}
  if(SPG.n){gl.uniform1f(PU.uMode,0);gl.blendFunc(gl.ONE,gl.ONE);gl.bindVertexArray(gvao);gl.bindBuffer(gl.ARRAY_BUFFER,gbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPG.a,0,SPG.n);gl.drawArrays(gl.TRIANGLES,0,SPG.n/VF)}
  gl.disable(gl.BLEND);gl.depthMask(true);
  // 6. the gun, drawn last with its own depth so it never pokes into walls
  if(!(R&&R.cut3)){on=0;SPG.n=0;MT=0;drawView(dt);if(on||SPG.n){gl.depthRange(0,.01);const GV=mul(persp(1.32,asp,.01,10),view);
    if(on){gl.useProgram(prog);gl.uniformMatrix4fv(U_.uVP,false,GV);gl.bindVertexArray(dvao);gl.bindBuffer(gl.ARRAY_BUFFER,dbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,DB,0,on);gl.drawArrays(gl.TRIANGLES,0,on/VF)}
    if(SPG.n){gl.useProgram(pprog);gl.uniformMatrix4fv(PU.uVP,false,GV);gl.uniform1f(PU.uMode,0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.bindVertexArray(gvao);gl.bindBuffer(gl.ARRAY_BUFFER,gbuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,SPG.a,0,SPG.n);gl.drawArrays(gl.TRIANGLES,0,SPG.n/VF);gl.disable(gl.BLEND);gl.depthMask(true)}gl.depthRange(0,1)}}
  gl.bindVertexArray(null);if(!post)return;
  // 7. bloom: the bright parts, blurred at smaller and smaller sizes and added back
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);const BL=FBS.bl;
  let u=pass(PP.pre,BL[0]);useT(u.uT,FBS.scene.t,0);gl.uniform2f(u.uPx,.5/CW,.5/CH);gl.uniform1f(u.uTh,tone?.82:1.05);tri();
  for(let i=1;i<BL.length;i++){u=pass(PP.down,BL[i]);useT(u.uT,BL[i-1].t,0);gl.uniform2f(u.uPx,1/BL[i-1].w,1/BL[i-1].h);tri()}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=BL.length-1;i>0;i--){u=pass(PP.up,BL[i-1]);useT(u.uT,BL[i].t,0);gl.uniform2f(u.uPx,.5/BL[i].w,.5/BL[i].h);tri()}gl.disable(gl.BLEND);
  // 8. tone, colour and a film look, then smooth the jagged edges
  u=pass(PP.comp,FBS.ldr);useT(u.uS,FBS.scene.t,0);useT(u.uB,BL[0].t,1);useT(u.uSh,shaftK>.01?FBS.sb.t:FBS.ao.t,2);useT(u.uDp,FBS.scene.d,3);INK.bind3(gl,u,NEAR,far,CW,CH);
  const hurt=P&&!P.veh?Math.max(R?R.hurtFlash:0,(1-P.hp/100)*.6):0;
  gl.uniform1f(u.uExp,G.exp*.82);gl.uniform1f(u.uBloom,G.bloom*.12);gl.uniform1f(u.uShaft,shaftK);gl.uniform3fv(u.uShC,W.sunC.map(v=>v*.5));gl.uniform1f(u.uHdr,tone?0:1);gl.uniform1f(u.uHurt,hurt);gl.uniform1f(u.uTime,T);
  gl.uniform1f(u.uSat,G.sat*1.06);gl.uniform1f(u.uAsp,asp);gl.uniform1f(u.uVig,G.vig);gl.uniform1f(u.uCon,G.con+.14);gl.uniform3fv(u.uLift,G.lift);gl.uniform3fv(u.uGain,G.gain);tri();
  u=pass(PP.fx,null,CW,CH);useT(u.uT,FBS.ldr.t,0);gl.uniform2f(u.uPx,1/CW,1/CH);tri();gl.enable(gl.DEPTH_TEST);gl.depthMask(true)}
function drawDyn(dt){for(const b of W.dyn)if(!b.off||b.bar){MT=b.m||0;abox(b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,b.c,b.e)}MT=0;
  for(const dc of DECAL){if(dc.g<1)dc.g=Math.min(1,dc.g+dt*.5);MT=dc.c[0]<.15&&dc.c[1]<.15?13:17;disc(dc.x,dc.y,dc.z,dc.r*(.3+.7*dc.g),dc.c,0,dc.seed)}MT=0;
  for(const f of W.fires){const n=7;for(let i=0;i<n;i++){const t=(T*1.3+i/n)%1,x=f.x+Math.sin(i*3.1+T*2)*.35*f.s*(1-t),z=f.z+Math.cos(i*2.3+T*1.7)*.35*f.s*(1-t);glow(x,f.y+t*2.2*f.s,z,((1-t)*.75+.2)*f.s,[1,lerp(.7,.22,t),.12],2.2*(1-t*.6),i+T)}
    glow(f.x,f.y+.5*f.s,f.z,1.4*f.s,[1,.5,.15],.7);if(Math.random()<.18)part([f.x,f.y+2*f.s,f.z],[rr(-.3,.3),1.5,rr(-.3,.3)],2.5,[.16,.14,.13],.8*f.s,-.4,0,"smoke");if(Math.random()<.2)part([f.x+rr(-.3,.3),f.y+.5,f.z+rr(-.3,.3)],[rr(-.5,.5),rr(2,4),rr(-.5,.5)],rr(.8,1.6),[1,.6,.2],.05,-.5,3,"spark")}
  if(W.fount)for(const[x,z]of W.fount)for(let i=0;i<16;i++){const a=i/16*TAU,t=(T*.8+i*.37)%1,r=t*1.1;puff(x+Math.cos(a)*r,2.9+t*1.2-t*t*2.5,z+Math.sin(a)*r,.07,[.75,.88,1],.55)}
  for(const e of ENTS){if(hyp(e.p[0]-camP[0],e.p[2]-camP[2])>(W.size>200?900:260))continue;const t=ET[e.k];
    if(t.look==="tank")drawTank(e.p,e.yaw,e.tyaw,0,[.28,.34,.5],e.dead,e.anim*3);else if(t.look==="cannon")drawCannon(e);else if(t.look==="plane")drawPlane(e.p,e.yaw,e.pitch,e.roll,[.22,.34,.68],0,e.dead,1);
    else if(t.look==="bomber")drawPlane(e.p,e.yaw,e.pitch,e.roll,[.5,.55,.65],1,e.dead,1);else if(t.look==="engine"){if(!e.dead){const F=FR0(...e.p,ID);MT=4;cyl(sub(F,0,0,0,rot(0,Math.PI/2)),0,0,0,2.4,4,[.4,.4,.45],0,12);bx(sub(F,0,0,-4.2,rot(0,0,T*20)),0,0,0,3.6,.18,.12,[.15,.15,.15]);MT=0;bx(F,0,0,0,2.5,.3,2,[.95,.3,.2],e.hitT>0?3:.8);glow(e.p[0],e.p[1],e.p[2]+4.2,2,[1,.5,.2],.5)}}
    else if(t.look==="core"){}else if(t.look==="target")drawTarget(e);else drawPerson(e);
    if(!e.dead&&ET[e.k].laser&&e.aimT>0){const hp=[e.p[0],e.p[1]+1.64*e.sc,e.p[2]];glow(...hp,.12+e.aimT*.15,[1,.15,.1],2)}
    if(!e.dead&&["bot","heavy","sniper","rusher","glad","mach"].includes(t.look)){const f=fwdOf(e.yaw,0),hp=[e.p[0]+f[0]*.2*e.sc,e.p[1]+1.66*e.sc,e.p[2]+f[2]*.2*e.sc];glow(...hp,.22*e.sc,LC[t.look][3],.6)}}
  if(R.ship)drawShip(R.ship);
  if(P.veh){const v=P.veh;if(v.kind==="tank")drawTank(v.p,v.yaw,v.tyaw,v.tp,[.26,.36,.22],0,v.trk);else{drawPlane(v.p,v.yaw,v.pitch,v.roll,[.2,.42,.24]);const b=[v.p[0]-v.d[0]*3.6,v.p[1]-v.d[1]*3.6,v.p[2]-v.d[2]*3.6];if(Math.random()<.5)part(b,[0,0,0],.6,[.5,.5,.5],.25,-.2,0,"smoke")}}
  for(const q of PROJ){if(q.kind==="tr"||q.kind==="eb"||q.kind==="ab"||q.kind==="pb"){const sp=hyp(...q.v),L_=q.kind==="pb"?6:q.kind==="tr"?4:2.6,b=[q.p[0]-q.v[0]/sp*L_,q.p[1]-q.v[1]/sp*L_,q.p[2]-q.v[2]/sp*L_];streak(b,q.p,q.c||[1,.8,.4],q.kind==="pb"?.06:.03,q.kind==="tr"?2:3)}
    else if(q.kind==="flak")glow(...q.p,.5,[1,.6,.2],2);
    else{const s=q.kind==="bigmeat"?3:q.kind==="pizza"?1:q.kind==="bomb"||q.kind==="pbomb"?.5:.28,c=q.kind==="gren"?[.95,.93,.85]:q.kind==="cheese"?[1,.85,.3]:q.kind==="pizza"?[.95,.7,.3]:q.kind==="shell"||q.kind==="bomb"||q.kind==="pbomb"?[.2,.2,.2]:q.kind==="rocket"?[.7,.7,.7]:[.45,.25,.15];
      if(q.kind==="meat"||q.kind==="bigmeat"||q.kind==="gren"||q.kind==="cheese"){MT=q.kind==="gren"?12:17;blob(...q.p,s,s,s,c,0,T*3,.2)}else{MT=4;bx(FR0(...q.p,rot(T*7,T*5)),0,0,0,s,q.kind==="pizza"?s*.15:s,s,c)}MT=0;
      if(q.kind==="rocket"||q.kind==="shell")glow(...q.p,q.kind==="rocket"?.8:.4,[1,.6,.2],2.5)}}
  for(const k of PICK){const y=k.y+.4+Math.sin(k.t*3)*.12,F=FR0(k.x,y,k.z,rot(k.t*1.5));MT=4;if(k.k==="ammo"){bx(F,0,0,0,.3,.2,.2,[.3,.4,.22]);bx(F,0,.21,0,.31,.02,.21,[.9,.75,.2],.6)}else if(k.k==="gren"){MT=12;blob(F.o[0],F.o[1],F.o[2],.18,.2,.18,[.95,.93,.85],.2,1,.15)}else{bx(F,0,0,0,.08,.08,.45,WP[k.gun].col);bx(F,0,-.1,.1,.05,.1,.05,[.2,.2,.2])}MT=0;
    glow(k.x,y,k.z,.7,k.k==="gun"?[1,.85,.3]:k.k==="ammo"?[.6,1,.4]:[1,1,.9],.35)}
  for(const p of PART){const k=p.kind;if(k==="sauce"||k==="conf"||k==="debris"||k==="casing"){MT=k==="sauce"?17:k==="casing"?4:k==="debris"?5:12;bx(FR0(...p.p,rot(p.life*9,p.life*7)),0,0,0,p.s,k==="casing"?p.s*.5:p.s,k==="casing"?p.s*1.6:p.s,p.c,p.e)}
    else if(k==="smoke"){const f=p.life/p.max;puff(...p.p,p.s*(1+(1-f)*1.6),p.c,.5*Math.min(1,f*1.6)*Math.min(1,(1-f)*8))}else glow(...p.p,p.s*(.4+.6*p.life/p.max)*2,p.c,(p.e||1.5)*Math.min(1,p.life/p.max*2))}MT=0;
  if(R.lasers)for(const e of ENTS)if(!e.dead&&ET[e.k].laser&&e.aimT>0){const o=[e.p[0],e.p[1]+1.4,e.p[2]],c=chestOf(e.tgt||P),L_=hyp(c[0]-o[0],c[1]-o[1],c[2]-o[2]),k=Math.max(0,(L_-4)/L_);streak(o,[lerp(o[0],c[0],k),lerp(o[1],c[1],k),lerp(o[2],c[2],k)],[1,.1,.1],.008+e.aimT*.004,2+e.aimT*2)}
  if(W.snow)for(let i=0;i<500;i++){const x=camP[0]+((i*37.7+T*.3*(i%5))%60)-30,z=camP[2]+((i*91.3+T*.2*(i%3))%60)-30,y=((i*13.1-T*(1.2+(i%4)*.3))%14+14)%14;puff(x,y,z,.05+(i%3)*.015,[1,1,1],.9)}
  if(R.marker&&!P.veh){const[mx,mz]=R.marker,y=floorAt(mx,mz,30)+2.6+Math.sin(T*3)*.2;MT=4;bx(FR0(mx,y,mz,rot(T*2)),0,0,0,.25,.25,.25,[1,.85,.2],2);MT=0;glow(mx,y,mz,1,[1,.85,.3],.6)}}
function stepParts(dt){for(let i=PART.length-1;i>=0;i--){const p=PART[i];p.life-=dt;if(p.life<=0){PART.splice(i,1);continue}p.v[1]-=p.g*dt;p.p[0]+=p.v[0]*dt;p.p[1]+=p.v[1]*dt;p.p[2]+=p.v[2]*dt;
  if((p.kind==="sauce"||p.kind==="debris"||p.kind==="conf"||p.kind==="casing")&&p.p[1]<.02&&p.v[1]<0){if(p.kind==="sauce"&&Math.random()<.25)decal(p.p[0],p.p[2],rr(.1,.28),p.c);p.p[1]=.02;p.v=[p.v[0]*.3,0,p.v[2]*.3];p.g=0;if(p.kind!=="conf"&&p.kind!=="casing")p.life=Math.min(p.life,.4)}}
  for(let i=LTX.length-1;i>=0;i--){LTX[i].t-=dt;if(LTX[i].t<=0)LTX.splice(i,1)}}
// ---------- the still scenery, built once per map ----------
function buildStatic(){const tmp=new Float32Array(4200000);OUT=tmp;on=0;const s=W.size,g1=hexc(W.ground);
  const inWater=(x,z)=>W.water.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d);
  const cell=s>200?10:2;MT=W.gm;for(let x=-s;x<s;x+=cell)for(let z=-s;z<s;z+=cell){if(inWater(x+cell/2,z+cell/2))continue;quad([x,0,z+cell],[x+cell,0,z+cell],[x+cell,0,z],[x,0,z],[0,1,0],g1,0)}
  if(s>200){const far=1700,c=g1;quad([-far,-.02,far],[far,-.02,far],[far,-.02,s],[-far,-.02,s],[0,1,0],c);quad([-far,-.02,-s],[far,-.02,-s],[far,-.02,-far],[-far,-.02,-far],[0,1,0],c);quad([-far,-.02,s],[-s,-.02,s],[-s,-.02,-s],[-far,-.02,-s],[0,1,0],c);quad([s,-.02,s],[far,-.02,s],[far,-.02,-s],[s,-.02,-s],[0,1,0],c)}
  for(const[a,b,c,d]of W.water){MT=6;quad([a,-.8,d],[c,-.8,d],[c,-.8,b],[a,-.8,b],[0,1,0],W.size>60?[.22,.36,.38]:[.14,.42,.46],0);MT=5;abox(a,-3,b-.3,c,0,b,[.45,.42,.36]);abox(a,-3,d,c,0,d+.3,[.45,.42,.36])}
  for(const b of W.boxes)if(!b.inv&&!b.water&&!b.hid){MT=b.m||0;abox(b.x0,b.y0,b.z0,b.x1,b.y1,b.z1,b.c,b.e,b.y0<=0)}
  // decoration sits a hair inside its own box, so it never shares a surface with what it touches (that flickers)
  for(const b of W.deco){MT=b.m||0;const k=a=>Math.min(.004,a*.25),ex=k(b.x1-b.x0),ey=k(b.y1-b.y0),ez=k(b.z1-b.z0);abox(b.x0+ex,b.y0+ey,b.z0+ez,b.x1-ex,b.y1-ey,b.z1-ez,b.c,b.e)}
  for(const f of W.sh){MT=0;f()}MT=0;
  uploadStatic(tmp.subarray(0,on));OUT=DB;on=0}
// ---------- the story: cutscenes ----------
// art: bg is the place, figs are the people in it, fx is weather and sauce. Lines: [who, english, italian]
const WHO={marco:["Marco","Marco"],nonna:["Nonna","Nonna"],luca:["Luca","Luca"],sofia:["Sofia","Sofia"],gia:["Gia","Gia"],nonno:["Nonno","Nonno"],grigio:["Signor Grigio","Signor Grigio"],
  radio:["Radio","Radio"],fromage:["Général Fromage","Generale Fromage"],narr:null};
const CUTS={
 intro:{art:{bg:"pizzeria",figs:[{w:"nonna",x:.42},{w:"marco",x:.58,s:.85}],fx:["glow"]},lines:[
  ["narr","A small town in Italy. A tiny pizzeria with one oven, four tables, and the best pizza in the world.","Un paesino in Italia. Una pizzeria minuscola, un forno, quattro tavoli e la pizza più buona del mondo."],
  ["narr","Every night after closing, Nonna teaches Marco one step of the family's secret: the Last Recipe. The one that makes sad people smile.","Ogni sera, dopo la chiusura, la Nonna insegna a Marco un passo del segreto di famiglia: l'Ultima Ricetta. Quella che fa sorridere chi è triste."],
  ["nonna","You look thin. Eat something. Then pick up your Nonno's old blaster. Tonight I teach you to throw tomatoes properly.","Sei troppo magro. Mangia qualcosa. Poi prendi il vecchio lanciatore del Nonno. Stasera ti insegno a tirare i pomodori come si deve."],
  ["narr","Down the road, a man in a grey suit is buying every restaurant in Italy, and replacing them with machines.","In fondo alla strada, un uomo in abito grigio sta comprando ogni ristorante d'Italia, per sostituirli con delle macchine."]]},
 m1post:{art:{bg:"pizzeria",figs:[{w:"nonna",x:.35},{w:"marco",x:.55},{w:"luca",x:.72}],fx:["sauce"]},lines:[
  ["luca","I heard the crash from the street! Robots? Actual robots? In Nonna's kitchen?","Ho sentito il botto dalla strada! Robot? Robot veri? Nella cucina della Nonna?"],
  ["nonna","Grigio's machines. He wants my pizzeria. He can't have it.","Le macchine di Grigio. Vuole la mia pizzeria. Non l'avrà."],
  ["nonna","Luca, you're staying for dinner. You look thin too.","Luca, resti a cena. Anche tu sei troppo magro."]]},
 m2post:{art:{bg:"square",figs:[{w:"luca",x:.45,pose:"sit"},{w:"gia",x:.52,pose:"sleep"},{w:"marco",x:.66},{w:"nonna",x:.3},{w:"nonno",x:.22}],fx:["glow","lights"]},lines:[
  ["narr","The town throws a party in the square. Somebody brings a guitar. Nonno dances with Nonna like they're twenty again.","Il paese fa festa in piazza. Qualcuno porta una chitarra. Il Nonno balla con la Nonna come se avessero vent'anni."],
  ["gia","Marco... I'm not sleepy...","Marco... non ho sonno..."],
  ["luca","She's asleep on my shoulder. I can't feel my arm. Worth it.","Si è addormentata sulla mia spalla. Non sento più il braccio. Ne vale la pena."],
  ["narr","It was perfect. It was the last time everything was perfect.","Era perfetto. Fu l'ultima volta che tutto fu perfetto."]]},
 m3post:{art:{bg:"fire",figs:[{w:"nonno",x:.5,pose:"down"},{w:"marco",x:.4,pose:"kneel"}],fx:["fire","sauce","embers"]},lines:[
  ["narr","The roof of the pizzeria comes down. Nonno ran back inside for the recipe box.","Il tetto della pizzeria crolla. Il Nonno era tornato dentro a prendere la scatola delle ricette."],
  ["marco","Nonno! Nonno, look at me. Stay with me!","Nonno! Nonno, guardami. Resta con me!"],
  ["nonno","Take it... the box. Don't let them have it. Marco... feed people.","Prendila... la scatola. Non lasciarla a loro. Marco... dai da mangiare alla gente."],
  ["narr","He doesn't say anything else. Somewhere behind the flames, Nonna screams.","Non dice altro. Da qualche parte dietro le fiamme, la Nonna urla."]]},
 m4pre:{art:{bg:"canal",figs:[{w:"marco",x:.42},{w:"luca",x:.58}],fx:[]},lines:[
  ["narr","Inside Nonno's box: five cards, in shaky handwriting. Five ingredients, from five places. Together, the Last Recipe.","Nella scatola del Nonno: cinque biglietti, scritti con mano tremante. Cinque ingredienti, da cinque posti. Insieme, l'Ultima Ricetta."],
  ["narr","Every card ends the same way. \"Feed people.\"","Ogni biglietto finisce allo stesso modo. \"Dai da mangiare alla gente.\""],
  ["luca","First card says Venice. Basil from a garden only a gondolier knows. Easy. Venice loves us.","Il primo dice Venezia. Basilico da un orto che conosce solo un gondoliere. Facile. Venezia ci adora."],
  ["radio","Grigio's bots are all over the canals. Venice does not love you today.","I bot di Grigio sono ovunque sui canali. Oggi Venezia non vi adora."]]},
 m5pre:{art:{bg:"vine",figs:[{w:"sofia",x:.55},{w:"marco",x:.35},{w:"luca",x:.25}],fx:["sunset"]},lines:[
  ["narr","Card two: olive oil from the old vineyard in Tuscany. Grigio burned half of it last spring.","Biglietto due: olio dalla vecchia vigna in Toscana. Grigio ne ha bruciata metà la primavera scorsa."],
  ["sofia","This was my family's land. You want my oil? Then help me keep what's left of it.","Questa era la terra della mia famiglia. Volete il mio olio? Allora aiutatemi a tenere quello che resta."],
  ["luca","She's terrifying. I like her.","Fa paura. Mi piace."]]},
 m5post:{art:{bg:"vine",figs:[{w:"sofia",x:.5,pose:"sit"},{w:"luca",x:.6,pose:"sit"},{w:"marco",x:.35}],fx:["sunset","glow"]},lines:[
  ["sofia","You fight like idiots. Brave idiots. Fine. I'm coming with you.","Combattete come degli idioti. Idioti coraggiosi. Va bene. Vengo con voi."],
  ["narr","That night, Sofia laughs at one of Luca's jokes. She looks surprised that she did.","Quella notte Sofia ride a una battuta di Luca. Sembra sorpresa di averlo fatto."]]},
 m6post:{art:{bg:"bridge",figs:[{w:"marco",x:.45,pose:"kneel"},{w:"luca",x:.6}],fx:["rain","scarf"]},lines:[
  ["narr","They search the river until dark. They only find her scarf, caught on a branch.","Cercano nel fiume fino al buio. Trovano solo la sua sciarpa, impigliata a un ramo."],
  ["luca","She was laughing. An hour ago she was laughing at me.","Stava ridendo. Un'ora fa rideva di me."],
  ["marco","We keep going. For her too.","Andiamo avanti. Anche per lei."]]},
 m7pre:{art:{bg:"dusk",figs:[{w:"marco",x:.5}],fx:["phone"]},lines:[
  ["narr","Card four: buffalo mozzarella, from a farm near the city. The phone box in the square still works. Marco calls home.","Biglietto quattro: mozzarella di bufala, da una fattoria vicino alla città. La cabina in piazza funziona ancora. Marco chiama casa."]]},
 m7call:{art:{bg:"dusk",figs:[{w:"marco",x:.5,pose:"phone"}],fx:["phone"]},lines:[
  ["nonna","Tesoro. Are you eating? You sound thin.","Tesoro. Stai mangiando? Hai la voce magra."],
  ["gia","Marco! When are you coming home? Nonna cries at night and pretends she doesn't.","Marco! Quando torni? La Nonna piange di notte e fa finta di niente."],
  ["marco","I'll be home by Christmas. I promise, Gia. I promise.","Sarò a casa per Natale. Te lo prometto, Gia. Promesso."],
  ["narr","He doesn't see Nonna, after she hangs up, sitting alone in a hospital waiting room, holding the last recipe card.","Lui non vede la Nonna, dopo che riattacca, seduta da sola nella sala d'attesa di un ospedale, con l'ultimo biglietto in mano."]]},
 m8pre:{art:{bg:"colos",figs:[{w:"marco",x:.4},{w:"luca",x:.55}],fx:[]},lines:[
  ["narr","Card five is in Rome. Grigio's army is waiting in the Colosseum, and so is the Gladiatore.","Il quinto biglietto è a Roma. L'esercito di Grigio aspetta nel Colosseo, e anche il Gladiatore."],
  ["luca","When this is over I'm opening a pizzeria next to yours. Better pizza. Lower prices. You'll be ruined.","Quando sarà finita apro una pizzeria accanto alla tua. Pizza migliore. Prezzi più bassi. Ti rovinerò."]]},
 m8post:{art:{bg:"colos",figs:[{w:"luca",x:.5,pose:"down"},{w:"marco",x:.3,pose:"bars"}],fx:["sauce","bars"]},lines:[
  ["luca","Go! The gate won't hold, go!","Vai! Il cancello non regge, vai!"],
  ["marco","Luca! LUCA!","Luca! LUCA!"],
  ["luca","Save me a slice. The big one.","Tienimi da parte una fetta. Quella grande."],
  ["narr","He's still smiling when he slides down the gate. Marco can't reach him through the bars.","Sta ancora sorridendo quando scivola giù lungo il cancello. Marco non riesce a raggiungerlo tra le sbarre."]]},
 m9pre:{art:{bg:"tower",figs:[{w:"sofia",x:.5},{w:"grigio",x:.7},{w:"marco",x:.28}],fx:["night"]},lines:[
  ["sofia","Marco.","Marco."],
  ["marco","Sofia? You're alive! You're... why are you standing next to him?","Sofia? Sei viva! Sei... perché sei accanto a lui?"],
  ["grigio","She's worked for me since the bridge. I promised her the vineyard back. She told me exactly where you'd be in Rome.","Lavora per me dal ponte. Le ho promesso di ridarle la vigna. Mi ha detto esattamente dove sareste stati a Roma."],
  ["sofia","I didn't know they'd... I didn't know about Luca. I'm sorry. I'm so sorry.","Non sapevo che avrebbero... non sapevo di Luca. Mi dispiace. Mi dispiace tanto."],
  ["grigio","Machine. Clean up.","Macchina. Pulisci."]]},
 m9post:{art:{bg:"tower",figs:[{w:"sofia",x:.45,pose:"down"},{w:"marco",x:.32,pose:"kneel"},{w:"grigio",x:.68,pose:"kneel"}],fx:["sauce","night"]},lines:[
  ["narr","The last robot fires at Marco. Sofia gets there first.","L'ultimo robot spara a Marco. Sofia arriva prima."],
  ["sofia","Tell Luca... I'm sorry.","Di' a Luca... che mi dispiace."],
  ["narr","Marco makes the Last Recipe right there, on the cold floor, with all five ingredients. Like Nonno said. Feed people. He hands the plate to Grigio.","Marco prepara l'Ultima Ricetta lì, sul pavimento freddo, con tutti e cinque gli ingredienti. Come diceva il Nonno. Dai da mangiare alla gente. Porge il piatto a Grigio."],
  ["grigio","Nobody ever cooked for me. Not once. Stop. Stop them all. STOP!","Nessuno ha mai cucinato per me. Mai. Fermi. Fermateli tutti. FERMI!"],
  ["narr","One machine doesn't hear the order. Grigio steps in front of it.","Una macchina non sente l'ordine. Grigio le si para davanti."],
  ["grigio","It tasted... like someone cared.","Sapeva... come se a qualcuno importasse."]]},
 m10pre:{art:{bg:"snow",figs:[{w:"marco",x:.5}],fx:["snow","night"]},lines:[
  ["narr","Christmas Eve. He made it home. The one promise he kept.","La vigilia di Natale. È arrivato a casa. L'unica promessa mantenuta."]]},
 m10post:{art:{bg:"room",figs:[{w:"nonna",x:.6,pose:"bed"},{w:"marco",x:.27,pose:"kneel"},{w:"gia",x:.72,s:.8}],fx:["glow","snowwin"]},lines:[
  ["narr","Nonna stopped eating after Nonno died. She's very small in the big bed.","La Nonna ha smesso di mangiare dopo la morte del Nonno. È piccolissima nel grande letto."],
  ["marco","I made it, Nonna. The Last Recipe. All of it.","L'ho fatta, Nonna. L'Ultima Ricetta. Tutta."],
  ["nonna","...Now you look thin, tesoro.","...Adesso sei tu quello magro, tesoro."],
  ["narr","She hums the first line of her song. She doesn't finish it.","Canticchia il primo verso della sua canzone. Non lo finisce."],
  ["narr","Gia climbs onto the bed, and finishes it for her.","Gia sale sul letto, e la finisce per lei."]]},
 epilogue:{art:{bg:"pizzeria",figs:[{w:"marco",x:.4},{w:"gia",x:.6,s:.95}],fx:["glow","chairs"]},lines:[
  ["narr","Years later. The pizzeria is open again. On the wall: Nonno's recipe box, Nonna's apron, Luca's lucky spatula, and a purple scarf.","Anni dopo. La pizzeria ha riaperto. Al muro: la scatola del Nonno, il grembiule della Nonna, la spatola portafortuna di Luca e una sciarpa viola."],
  ["narr","Four chairs by the window are always empty. Nobody sits in them. Nobody has to ask why.","Quattro sedie vicino alla finestra sono sempre vuote. Nessuno ci si siede. Nessuno deve chiedere perché."],
  ["marco","Eat something. You look thin.","Mangia qualcosa. Sei troppo magro."]]},
 m11pre:{art:{bg:"war",figs:[{w:"fromage",x:.7},{w:"marco",x:.3},{w:"gia",x:.42}],fx:["flags"]},lines:[
  ["narr","Two years later. Word of the Last Recipe has crossed the Alps.","Due anni dopo. La voce dell'Ultima Ricetta ha attraversato le Alpi."],
  ["fromage","A recipe that makes people smile? It belongs in Paris! France will have it, with tanks, planes and the Grand Fromage!","Una ricetta che fa sorridere la gente? Il suo posto è a Parigi! La Francia l'avrà, con carri, aerei e il Grand Fromage!"],
  ["gia","They're not taking Nonna's handwriting. Not the cards. Not ever.","Non si prenderanno la scrittura della Nonna. Né i biglietti. Mai."],
  ["radio","All units, the Italian army is with you. Defend the vault, then push them back over the mountains.","A tutte le unità, l'esercito italiano è con voi. Difendete la cassaforte, poi ricacciateli oltre le montagne."]]},
 m11post:{art:{bg:"war",figs:[{w:"fromage",x:.62,pose:"kneel"},{w:"marco",x:.4,pose:"plate"}],fx:["smoke"]},lines:[
  ["narr","The Grand Fromage comes down in the meadow. The French army goes home. Général Fromage waits to be arrested.","Il Grand Fromage precipita nel prato. L'esercito francese torna a casa. Il Generale Fromage aspetta di essere arrestato."],
  ["narr","Instead, Marco brings him a plate.","Invece, Marco gli porta un piatto."],
  ["fromage","C'est... it tastes like my grand-mère's kitchen.","C'est... sa di cucina di mia nonna."],
  ["marco","That's the secret. It was never the recipe. Feed people.","È quello il segreto. Non è mai stata la ricetta. Dai da mangiare alla gente."]]}};
// ---------- the missions ----------
// steps run one after another. t: what kind of step; text: the objective shown on screen
const MIS=[
 {n:["The Kitchen","La Cucina"],map:"kitchen",pre:"intro",post:"m1post",load:["tb","bp"],allies:[["nonna",-6,3,{calm:1,hold:1}]],steps:[
  {t:"talk",lines:[["nonna","Shoot the pizza boards on the walls. Left mouse to shoot, right mouse or hold Q to aim.","Spara alle tavole della pizza sui muri. Tasto sinistro per sparare, destro o tieni premuto Q per mirare."]]},
  {t:"targets",text:["Shoot the 6 pizza boards","Colpisci le 6 tavole della pizza"]},
  {t:"do",what:"reload",text:["Reload (R)","Ricarica (R)"]},
  {t:"do",what:"gren",text:["Throw a garlic bomb (G)","Lancia una bomba all'aglio (G)"]},
  {t:"talk",lines:[["nonna","Good. Your Nonno would be... what was that?","Bene. Il tuo Nonno sarebbe... cos'è stato?"],["narr","The back door explodes inward.","La porta sul retro esplode verso l'interno."]],fx:"door"},
  {t:"kill",text:["Protect Nonna's kitchen","Difendi la cucina della Nonna"],waves:[[["bot",4]],[["bot",4],["rusher",2]]]}]},
 {n:["The Market","Il Mercato"],map:"market",post:"m2post",allies:[["luca",-3,30]],steps:[
  {t:"talk",lines:[["luca","Grigio's bots are smashing the market stalls! Let's go, partner!","I bot di Grigio stanno distruggendo le bancarelle! Andiamo, socio!"]]},
  {t:"kill",text:["Drive the robots out of the market","Caccia i robot dal mercato"],waves:[[["bot",6]],[["bot",6],["rusher",3]],[["bot",5],["heavy",2]]]}]},
 {n:["The Fire","L'Incendio"],map:"market",night:1,post:"m3post",allies:[["luca",-3,30]],steps:[
  {t:"talk",lines:[["luca","The square's on fire! Where's Gia? GIA!","La piazza è in fiamme! Dov'è Gia? GIA!"]]},
  {t:"reach",at:[-22,-14],text:["Find Gia","Trova Gia"],waves:[[["bot",6],["rusher",3]]],gia:1},
  {t:"talk",lines:[["gia","Marco! I hid like Nonna taught me!","Marco! Mi sono nascosta come mi ha insegnato la Nonna!"],["luca","I've got her. Go, get to the pizzeria!","La prendo io. Vai, corri alla pizzeria!"]]},
  {t:"reach",at:[0,-36],text:["Get to the pizzeria","Raggiungi la pizzeria"],waves:[[["bot",7],["heavy",2],["sniper",2]]]}]},
 {n:["Venice","Venezia"],map:"venice",pre:"m4pre",allies:[["luca",-2,36]],steps:[
  {t:"reach",at:[0,-12],text:["Cross the first canal","Attraversa il primo canale"],waves:[[["bot",6],["sniper",2]]]},
  {t:"reach",at:[0,-40],text:["Reach the gondolier's garden","Raggiungi l'orto del gondoliere"],waves:[[["bot",6],["heavy",2],["sniper",2]]]},
  {t:"kill",text:["Clear the garden","Ripulisci l'orto"],waves:[[["bot",5],["rusher",4]]]},
  {t:"interact",at:[0,-42],text:["Pick the basil (E)","Raccogli il basilico (E)"],item:["Ingredient 1 of 5: basil","Ingrediente 1 di 5: basilico"]}]},
 {n:["The Vineyard","La Vigna"],map:"vineyard",pre:"m5pre",post:"m5post",allies:[["luca",-3,7],["sofia",3,7]],steps:[
  {t:"talk",lines:[["sofia","They come every evening. Hold the farmhouse until the sun's down.","Vengono ogni sera. Tenete la cascina finché non tramonta."]]},
  {t:"survive",time:150,text:["Hold the farmhouse","Difendi la cascina"],spawn:{rate:2.6,max:12,types:[["bot",6],["rusher",2],["heavy",1],["sniper",1]]}},
  {t:"kill",text:["Finish them off","Finiscili"],waves:[[["heavy",3],["bot",4]]]},
  {t:"interact",at:[0,5],text:["Take Sofia's olive oil (E)","Prendi l'olio di Sofia (E)"],item:["Ingredient 2 of 5: olive oil","Ingrediente 2 di 5: olio"]}]},
 {n:["The Bridge","Il Ponte"],map:"bridge",post:"m6post",allies:[["luca",-2,60],["sofia",2,60]],steps:[
  {t:"talk",lines:[["sofia","Flour, from the mill across the river. The bridge is the only way.","La farina, dal mulino dall'altra parte del fiume. Il ponte è l'unica strada."]]},
  {t:"reach",at:[0,20],text:["Get to the bridge","Raggiungi il ponte"],waves:[[["bot",5]]]},
  {t:"reach",at:[0,0],text:["Cross the bridge","Attraversa il ponte"],waves:[[["bot",4],["sniper",2]]],script:"sofiaFall"},
  {t:"kill",text:["AMBUSH! Fight your way across","IMBOSCATA! Fatti strada"],waves:[[["bot",6],["heavy",2]],[["bot",5],["sniper",2],["rusher",3]]],from:["e","e2"]},
  {t:"interact",at:[0,-24],text:["Take the flour (E)","Prendi la farina (E)"],item:["Ingredient 3 of 5: flour","Ingrediente 3 di 5: farina"]}]},
 {n:["The Phone Call","La Telefonata"],map:"dusk",pre:"m7pre",allies:[["luca",-3,30]],steps:[
  {t:"reach",at:[25,10],text:["Get to the phone box","Raggiungi la cabina"],waves:[[["suit",6],["bot",3]]]},
  {t:"interact",at:[25,9],text:["Call home (E)","Chiama casa (E)"],cut:"m7call"},
  {t:"survive",time:90,text:["They traced the call! Hold out","Hanno rintracciato la chiamata! Resisti"],spawn:{rate:2,max:12,types:[["suit",6],["bot",3],["heavy",1],["sniper",1]]}},
  {t:"interact",at:[0,-33.5],text:["Take the mozzarella from the truck (E)","Prendi la mozzarella dal furgone (E)"],item:["Ingredient 4 of 5: mozzarella","Ingrediente 4 di 5: mozzarella"]}]},
 {n:["The Colosseum","Il Colosseo"],map:"colosseum",pre:"m8pre",post:"m8post",allies:[["luca",-3,34]],steps:[
  {t:"kill",text:["Survive the arena","Sopravvivi all'arena"],waves:[[["bot",8]],[["bot",6],["heavy",3]],[["bot",5],["rusher",5],["sniper",2]]]},
  {t:"talk",lines:[["radio","Something big is coming through the north gate.","Qualcosa di grosso sta entrando dal cancello nord."]]},
  {t:"boss",k:"glad",at:[0,-40],text:["Defeat Il Gladiatore","Sconfiggi Il Gladiatore"],adds:{rate:6,max:4,types:[["bot",3],["rusher",1]]}},
  {t:"interact",at:[0,0],text:["Take the last card's sea salt (E)","Prendi il sale dell'ultimo biglietto (E)"],item:["Ingredient 5 of 5: sea salt","Ingrediente 5 di 5: sale"]},
  {t:"reach",at:[0,50],text:["Run! Get through the south gate!","Corri! Esci dal cancello sud!"],waves:[[["bot",8],["rusher",6]]],script:"lucaGate"}]},
 {n:["Grigio's Tower","La Torre di Grigio"],map:"tower",pre:"m9pre",post:"m9post",load:null,allies:[],steps:[
  {t:"kill",text:["Fight through Grigio's guards","Fatti strada tra le guardie di Grigio"],waves:[[["suit",7],["bot",3]],[["suit",6],["sniper",3],["heavy",2]]]},
  {t:"boss",k:"mach",at:[0,-28],text:["Destroy Il Macchinario","Distruggi Il Macchinario"],adds:{rate:5,max:5,types:[["suit",3],["rusher",1]]}}]},
 {n:["Christmas","Natale"],map:"christmas",pre:"m10pre",post:"m10post",post2:"epilogue",calm:1,allies:[["gia",-1,36,{calm:1,follow:1}]],steps:[
  {t:"talk",lines:[["gia","You came! You really came! Nonna's waiting. She's... she's very tired, Marco.","Sei venuto! Sei venuto davvero! La Nonna ti aspetta. È... è molto stanca, Marco."]]},
  {t:"reach",at:[0,-27],text:["Walk Gia home","Accompagna Gia a casa"]},
  {t:"interact",at:[0,-29],text:["Go inside (E)","Entra (E)"]}]},
 {n:["France vs Italy","Francia contro Italia"],map:"war",pre:"m11pre",post:"m11post",war:1,load:["tb","mc"],steps:[
  {t:"kill",text:["Defend the vault","Difendi la cassaforte"],waves:[[["fr",8],["frg",2]],[["fr",8],["frs",2],["frh",2]],[["fr",6],["frg",3],["frh",3],["tank",2]]],tankFrom:"et"},
  {t:"talk",lines:[["radio","Marco, there's a tank behind the vault. Get in it and take out their artillery!","Marco, c'è un carro dietro la cassaforte. Salici e distruggi la loro artiglieria!"]]},
  {t:"veh",kind:"tank",at:[0,120],text:["Destroy the 4 French artillery guns","Distruggi i 4 cannoni francesi"],targets:"cannons",waves:[[["tank",4],["fr",8],["frh",2]]]},
  {t:"talk",lines:[["radio","Their bombers are heading for the vault! Get to the airfield. You're flying now!","I loro bombardieri puntano alla cassaforte! All'aeroporto. Adesso voli tu!"]]},
  {t:"air",text:["Shoot down the fighters and bombers","Abbatti caccia e bombardieri"]},
  {t:"ship",text:["Bring down Le Grand Fromage: engines first","Abbatti Le Grand Fromage: prima i motori"]}]}];
// ---------- running a mission ----------
ET.target={n:["Pizza board","Tavola"],hp:1,spd:0,look:"target",stat:1,pts:0};
function clearAll(){ENTS.length=0;PROJ.length=0;PART.length=0;DECAL.length=0;PICK.length=0;LTX=[]}
function say(who,text,dur,quick){if(!R)return;const line={who,text,t:dur||Math.max(2.6,text.length*.055)};if(quick){R.toast=line;return}R.subs.push(line);if(who&&who!=="narr")SND.radio()}
function newRun(mode,mi){clearAll();const m=mode==="story"?MIS[mi]:null;
  R={mode,mi,m,si:-1,step:null,stepT:0,kills:0,score:0,streak:0,rew:{},subs:[],toast:null,timers:[],hurtFlash:0,feed:[],hm:0,hmK:0,hmH:0,dirs:[],pig:0,T:0,wave:0,waveT:0,diff:[.6,1,1.45][codS().diff==null?1:codS().diff]};
  KEEP0=m?[...(m.allies||[]).map(a=>[a[1],a[2],1.4]),...m.steps.filter(s=>s.at).map(s=>[s.at[0],s.at[1],s.t==="veh"?5:2])]:[];
  if(mode==="surv")MAPS.surv();else MAPS[m.map](m.night);
  buildGrid();buildStatic();const s=W.start;newPlayer(s[0],s[1],s[2],m&&m.load?m.load:null);
  if(m){for(const[k,x,z,o]of m.allies||[])spawnE(k,x,z,"al",Object.assign({},o||{}));if(m.war)for(const[x,z]of W.sp.a||[])spawnE("ita",x,z,"al");if(m.map==="kitchen")spawnTargets()}
  R.lasers=1;st="play";paused=false;nextStep()}
function spawnTargets(){for(const[x,z,yaw]of W.targets)spawnE("target",x,z,"en",{stat:1,yaw,wall:1,py:.8})}
function nextStep(){R.si++;const s=R.m?R.m.steps[R.si]:null;R.step=s;R.stepT=0;R.marker=null;R.obj=null;R.wave=0;R.waveT=0;R.didReload=0;R.didGren=0;R.scriptDone=0;R.fired=0;
  if(R.mode==="story"&&!s){missionDone();return}if(!s)return;
  R.cp={p:[...P.p],yaw:P.yaw,w:P.w.slice(),am:JSON.parse(JSON.stringify(P.am)),gren:P.gren,veh:P.veh?JSON.parse(JSON.stringify(P.veh)):null};
  if(s.text)R.obj=N(s.text);if(s.at)R.marker=s.at;
  if(s.t==="talk"){for(const[w,en,it]of s.lines)say(w,L(en,it));if(s.fx==="door"){const d=W.dyn.find(b=>b.door);if(d){d.off=1;boom([0,1.5,-21.5],4,0,"x","x")}}}
  if(s.t==="kill"||s.t==="reach")spawnWave(s,0);
  if(s.t==="boss"){const b=spawnE(s.k,s.at[0],s.at[1],"en");R.boss=b;b.react=1.5}
  if(s.t==="veh"){R.marker=null;P.veh=newTank(s.at[0],s.at[1],0);P.yaw=0;P.pitch=0;engine("tank");for(const[x,z]of W.cannons)spawnE("cannon",x,z,"en",{yaw:Math.PI});spawnWave(s,0)}
  if(s.t==="air"){for(const e of ENTS)if(e.team==="en"&&!e.dead)e.dead=1,e.deadT=99;P.veh=newPlane(0,90,110,0);P.yaw=0;P.pitch=0;engine("plane");R.vaultHp=100;
    for(let i=0;i<6;i++)spawnE("plane",rr(-120,120),rr(-320,-220),"en",{y:rr(80,140),yaw:0});for(let i=0;i<4;i++)spawnE("bomber",-60+i*40,-380-i*30,"en",{y:rr(65,80),yaw:Math.PI*0})}
  if(s.t==="ship"){const sh={p:[0,125,-260],flak:2,eng:[],core:null};for(let i=0;i<4;i++)sh.eng.push(spawnE("engine",0,0,"en",{y:0}));sh.core=spawnE("core",0,0,"en",{y:0,boss:1});R.ship=sh;R.boss=sh.core;
    for(let i=0;i<3;i++)spawnE("plane",rr(-100,100),-200,"en",{y:rr(90,140)})}
  if(s.gia&&!ENTS.some(e=>e.k==="gia"))R.giaAt=s.at}
function spawnPts(tag){const pts=(W.sp[tag]||W.sp.e||[[0,-W.size*.7]]).filter(p=>hyp(p[0]-P.p[0],p[1]-P.p[2])>14);return pts.length?pts:W.sp[tag]||W.sp.e}
function spawnWave(s,i){const w=s.waves&&s.waves[i];if(!w)return;R.wave=i;const tags=s.from||["e"];let n=0;
  for(const[k,c]of w)for(let j=0;j<c;j++){const tag=k==="tank"?(s.tankFrom||"et"):tags[n++%tags.length],pts=spawnPts(tag),p=pick(pts);spawnE(k,p[0]+rr(-3,3),p[1]+rr(-3,3),"en",k==="tank"?{yaw:Math.PI}:null)}}
const enemiesLeft=()=>ENTS.filter(e=>!e.dead&&e.team==="en"&&e.k!=="target"&&!ET[e.k].part).length;
function stepMission(dt){const s=R.step;if(!s)return;R.stepT+=dt;let done=false;
  if(s.script&&SCRIPTS[s.script]){const r=SCRIPTS[s.script](s,dt);if(r===true)done=true}
  switch(s.t){
   case"talk":done=R.subs.length===0&&R.stepT>.6;break;
   case"targets":done=!ENTS.some(e=>e.k==="target"&&!e.dead);break;
   case"do":done=s.what==="reload"?R.didReload:R.didGren;break;
   case"kill":if(enemiesLeft()===0){R.waveT+=dt;if(R.waveT>1.6){R.waveT=0;if(s.waves&&R.wave+1<s.waves.length)spawnWave(s,R.wave+1);else done=true}}break;
   case"reach":{const d=hyp(s.at[0]-P.p[0],s.at[1]-P.p[2]);if(enemiesLeft()<3&&s.waves&&R.wave+1<s.waves.length)spawnWave(s,R.wave+1);if(d<4&&!s.script)done=true;if(d<4&&s.script==="sofiaFall")done=true;break}
   case"survive":{const left=s.time-R.stepT;R.obj=N(s.text)+` · ${Math.max(0,Math.ceil(left))}s`;R.spT=(R.spT||0)-dt;if(left>0&&R.spT<=0&&enemiesLeft()<s.spawn.max){R.spT=s.spawn.rate;const[k]=pickW(s.spawn.types),p=pick(spawnPts("e"));spawnE(k,p[0],p[1],"en")}if(left<=0&&enemiesLeft()<3)done=true;break}
   case"boss":{R.spT=(R.spT||3)-dt;if(s.adds&&R.spT<=0&&enemiesLeft()<s.adds.max){R.spT=s.adds.rate;const[k]=pickW(s.adds.types),p=pick(spawnPts("e"));spawnE(k,p[0],p[1],"en")}
     if(R.boss&&R.boss.dead){R.waveT+=dt;if(R.waveT>.1&&!R.bossOut){R.bossOut=1;for(const e of ENTS)if(e.team==="en"&&!e.dead)killE(e,"x")}if(R.waveT>2.5){done=true;R.boss=null;R.bossOut=0}}break}
   case"interact":{const d=hyp(s.at[0]-P.p[0],s.at[1]-P.p[2]);R.canUse=d<3;if(R.used){R.used=0;if(d<3){if(s.item)say(null,"✓ "+N(s.item),3,1),SND.pick();if(s.cut){playCut(s.cut,()=>{st="play";lock()});}done=true}}break}
   case"veh":{if(R.stepT>.5&&!ENTS.some(e=>e.k==="cannon"&&!e.dead)){done=true;P.veh=null;engine(null);for(const e of ENTS)if(e.team==="en"&&!e.dead&&!ET[e.k].veh)killE(e,"x")}
     const left=ENTS.filter(e=>e.k==="cannon"&&!e.dead).length;R.obj=N(s.text)+` · ${4-left}/4`;if(enemiesLeft()-left<3&&R.stepT>8&&R.wave<4){R.wave++;spawnWave({waves:[[["tank",2],["fr",5]]],tankFrom:"et"},0)}break}
   case"air":{const left=ENTS.filter(e=>(e.k==="plane"||e.k==="bomber")&&!e.dead).length;R.obj=N(s.text)+` · ${left} ${L("left","rimasti")} · ${L("vault","cassaforte")} ${Math.max(0,Math.round(R.vaultHp))}%`;
     if(R.vaultHp<=0){failStep(L("The vault was bombed!","La cassaforte è stata bombardata!"));return}if(left===0)done=true;break}
   case"ship":{const eng=R.ship.eng.filter(e=>!e.dead).length;R.obj=N(s.text)+(eng?` · ${L("engines","motori")} ${4-eng}/4`:` · ${L("hit the gondola!","colpisci la gondola!")}`);
     if(R.ship.core.dead){R.waveT+=dt;if(R.waveT>5)done=true}break}}
  if(R.giaAt&&hyp(R.giaAt[0]-P.p[0],R.giaAt[1]-P.p[2])<5&&!ENTS.some(e=>e.k==="gia")){spawnE("gia",R.giaAt[0]-1,R.giaAt[1],"al",{calm:1,follow:1});R.giaAt=null}
  if(done)nextStep()}
function pickW(list){const tot=list.reduce((a,x)=>a+x[1],0);let r=Math.random()*tot;for(const x of list){r-=x[1];if(r<=0)return x}return list[0]}
const SCRIPTS={
 sofiaFall(s,dt){const so=ENTS.find(e=>e.k==="sofia"&&!e.dead);if(!so||R.fell)return;if(P.p[2]<9){R.fell=1;so.hold=1;so.noShoot=1;so.goto=null;
   say("sofia",L("Marco, the sniper on the-","Marco, il cecchino sul-"),1.4);R.timers.push({t:1.2,fn:()=>{SND.shot("os",10);sauce([so.p[0],so.p[1]+1.3,so.p[2]],22,[1,0,0],true);so.falling=1;so.fp=[...so.p];so.ft=0}});
   R.timers.push({t:2.2,fn:()=>{say("luca",L("SOFIA! NO!","SOFIA! NO!"),2)}});R.timers.push({t:4.5,fn:()=>say("marco",L("She went into the river... Keep moving! Ambush!","È caduta nel fiume... Avanti! Imboscata!"),3)})}},
 lucaGate(s,dt){const lu=ENTS.find(e=>e.k==="luca");if(!R.gate){if(P.p[2]>38&&lu&&!R.gate0){R.gate0=1;lu.goto=[0,40];lu.free=1;lu.onArrive=()=>{lu.hold=1;lu.yaw=Math.PI};say("luca",L("Go! I'll hold them off. GO!","Vai! Li trattengo io. VAI!"),3)}
     if(P.p[2]>47.5){R.gate=1;R.gateT=0;for(const b of W.dyn)if(b.bar){b.y0=0;b.y1=5}SND.boom(5);shake(.8);buildGrid();
       for(let i=0;i<12;i++){const a=rr(Math.PI*1.1,Math.PI*1.9),p=[Math.cos(a)*14,Math.sin(a)*14+40];spawnE(pick(["bot","rusher","bot"]),p[0],p[1],"en")}
       if(lu){lu.mortal=1;lu.inv=0;lu.hp=lu.max=650;lu.free=1}}return}
   R.gateT+=dt;if(lu&&!lu.dead&&R.gateT>7){hurtE(lu,999,"x",[0,0,1])}
   if(lu&&lu.dead&&!R.gateSaid){R.gateSaid=1;say("marco",L("LUCA!","LUCA!"),3)}if(R.gateT>11)return true}};
function failStep(msg){st="dead";P.dead=1;unlock();engine(null);codS().deaths++;deadScreen(msg)}
function playerDown(){if(P.dead)return;P.dead=1;P.hp=0;R.deadT=0;codS().deaths++;engine(null);
  if(R.mode==="surv"){setTimeout(()=>{if(isOpen&&R&&R.mode==="surv"){st="dead";unlock();survEnd()}},1600);return}
  setTimeout(()=>{if(isOpen&&P.dead){st="dead";unlock();deadScreen()}},1600)}
function retry(){// back to the start of the current step, with what you had then
  const c=R.cp;for(const e of ENTS)if(e.team==="en")e.dead=1,e.deadT=99;PROJ.length=0;R.subs=[];R.timers=[];
  for(let i=ENTS.length-1;i>=0;i--)if(ENTS[i].team==="en")ENTS.splice(i,1);
  P.p=[...c.p];P.v=[0,0,0];P.yaw=c.yaw;P.pitch=0;P.hp=100;P.dead=0;P.inv=2;P.w=c.w.slice();P.am=JSON.parse(JSON.stringify(c.am));for(const w of P.w)P.am[w].mag=Math.max(P.am[w].mag,ws(w).mag);P.gren=Math.max(c.gren,2);P.reloadT=0;
  P.veh=c.veh?JSON.parse(JSON.stringify(c.veh)):null;if(P.veh)P.veh.hp=P.veh.max;engine(P.veh?P.veh.kind:null);R.ship=null;R.boss=null;R.hurtFlash=0;R.streak=0;R.bossOut=0;
  if(R.m&&R.m.map==="kitchen"&&R.step&&R.step.t==="targets"){for(let i=ENTS.length-1;i>=0;i--)if(ENTS[i].k==="target")ENTS.splice(i,1);spawnTargets()}
  for(const e of ENTS)if(e.k==="luca"||e.k==="sofia"){e.hp=e.max}
  R.si--;st="play";hideUI();lock();nextStep()}
function missionDone(){const z=codS(),i=R.mi,first=!z.done[i],m=R.m;st="won";unlock();engine(null);
  const pay=Math.round(payOf(3000*(i+1),700*(i+1))*(first?1:.35)+R.kills*payOf(40,2));earn(pay);z.earned+=pay;z.done[i]=1;z.un=Math.max(z.un,Math.min(11,i+2));if(typeof save==="function")save(true);
  const show=()=>doneScreen(pay,first);if(m.post)playCut(m.post,()=>{if(m.post2)playCut(m.post2,show);else show()});else show()}
// ---------- survival ----------
function survStep(dt){if(R.mode!=="surv"||P.dead)return;const left=enemiesLeft();
  if(R.inWave){R.spT=(R.spT||0)-dt;if(R.toSpawn>0&&R.spT<=0&&left<Math.min(16,6+R.wave)){R.spT=Math.max(.5,2-R.wave*.08);R.toSpawn--;const w=R.wave,types=[["bot",6],["rusher",w>=3?3:0],["heavy",w>=4?2:0],["sniper",w>=5?2:0],["suit",w>=6?3:0]].filter(x=>x[1]>0);
      const[k]=pickW(types),p=pick(spawnPts("e"));const e=spawnE(k,p[0],p[1],"en");e.hp=e.max=e.max*(1+w*.06)}
    if(R.wave%5===0&&!R.bossSp&&R.toSpawn<=2){R.bossSp=1;const p=pick(spawnPts("e"));const b=spawnE("glad",p[0],p[1],"en");b.hp=b.max=1600+R.wave*120}
    if(R.toSpawn<=0&&left===0){R.inWave=0;R.waveT=9;const z=codS(),pay=payOf(400*R.wave,30*R.wave);earn(pay);z.earned+=pay;z.waves++;if(R.wave>z.best)z.best=R.wave;R.paid=(R.paid||0)+pay;
      say(null,L(`Wave ${R.wave} cleared! +${fmt(pay)} Duecks`,`Ondata ${R.wave} superata! +${fmt(pay)} Dueck`),3,1);for(const w of P.w)P.am[w].res=Math.max(P.am[w].res,ws(w).res);P.gren=Math.max(P.gren,2)}}
  else{R.waveT-=dt;R.obj=L(`Wave ${R.wave+1} in ${Math.ceil(R.waveT)}`,`Ondata ${R.wave+1} tra ${Math.ceil(R.waveT)}`);if(R.waveT<=0){R.wave++;R.inWave=1;R.toSpawn=5+R.wave*3;R.bossSp=0;R.obj=L(`Wave ${R.wave}`,`Ondata ${R.wave}`)}}}
function startSurv(){newRun("surv");R.wave=0;R.waveT=4;R.inWave=0;st="play";lock()}
// ---------- cutscenes ----------
let CUT=null;
function playCut(id,then){const c=CUTS[id];if(!c){then&&then();return}unlock();st="cut";CUT={c,id,i:0,ch:0,then,t:0,lt:0};song(true,1);const el=$("codcut");el.hidden=false;drawCutText()}
function cutNext(skipAll){if(!CUT)return;const line=CUT.c.lines[CUT.i];const txt=L(line[1],line[2]);if(!skipAll&&CUT.ch<txt.length){CUT.ch=txt.length;drawCutText();return}
  CUT.i++;CUT.ch=0;CUT.lt=0;if(skipAll||CUT.i>=CUT.c.lines.length){const th=CUT.then;CUT=null;$("codcut").hidden=true;song(false);th&&th();return}drawCutText()}
function drawCutText(){if(!CUT)return;const line=CUT.c.lines[CUT.i],who=line[0],txt=L(line[1],line[2]).slice(0,Math.floor(CUT.ch));
  $("codcutw").textContent=who&&WHO[who]?N(WHO[who]):"";$("codcutw").style.color=WHOC[who]||"#ffcf3a";$("codcutt").textContent=txt;$("codcutt").classList.toggle("narr",!WHO[who]);$("codcutn").textContent=`${CUT.i+1}/${CUT.c.lines.length}`}
function stepCut(dt){if(!CUT)return;CUT.t+=dt;CUT.lt=(CUT.lt||0)+dt;const line=CUT.c.lines[CUT.i],full=L(line[1],line[2]).length;if(CUT.ch<full){CUT.ch=Math.min(full,CUT.ch+dt*42);drawCutText()}
  const c=$("codcutc"),dpr=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr)}
  const g=c.getContext("2d");g.setTransform(1,0,0,1,0,0);g.save();g.scale(dpr,dpr);try{cutArt(g,w,h,CUT,dt)}catch(e){console.error(e)}g.restore()}
// ---------- cutscenes: painted, animated scenes ----------
// A slow film camera drifts and leans towards whoever is talking; the backdrop is in layers that slide at
// different speeds; people breathe, blink, gesture, and move their mouths while their line is written out.
const PAL={
 marco:{top:"#c9252b",bot:"#2a3a5a",skin:"#f2c9a5",hair:"#3a2414",shoe:"#2a1a12",hs:"messy",apron:"#efe9dc"},
 nonna:{top:"#4a3e52",bot:"#4a3e52",skin:"#f0c8a8",hair:"#e6e4ea",shoe:"#2a2020",hs:"bun",apron:"#f4f0e8",shawl:"#7a4a6a",glasses:1,dress:1,old:1},
 luca:{top:"#3a8a4a",bot:"#2a3a5a",skin:"#e8b890",hair:"#4a2a18",shoe:"#2a1a12",hs:"short",cap:"#2a6a3a"},
 sofia:{top:"#6a3a8a",bot:"#2a2a3a",skin:"#f0c8a8",hair:"#2a1408",shoe:"#1a1a1a",hs:"long",scarf:"#a86ad8"},
 gia:{top:"#ffd84a",bot:"#ffd84a",skin:"#f6d0b0",hair:"#5a3010",shoe:"#c9252b",hs:"pig",ribbon:"#ff7aa0",dress:1,kid:1},
 nonno:{top:"#6a5a4a",bot:"#3a3a3a",skin:"#eec4a0",hair:"#e8e8e8",shoe:"#2a2020",hs:"short",flat:"#5a4a3a",mous:"#ececec",old:1},
 grigio:{top:"#5a5d66",bot:"#3a3c44",skin:"#e0b898",hair:"#8a8a8a",shoe:"#111",hs:"short",fedora:"#2e3038",tie:"#8a1a1a",suit:1},
 fromage:{top:"#2a4aa8",bot:"#c03028",skin:"#f0c8a8",hair:"#1a1a1a",shoe:"#111",hs:"short",kepi:1,mous:"#1a1a1a",epau:"#ffd84a"}};
const WHOC={marco:"#ff8a6a",nonna:"#e8b8ff",luca:"#8ff0a0",sofia:"#d8a8ff",gia:"#ffe36a",nonno:"#f0d8b0",grigio:"#c8ccd8",fromage:"#9ab8ff",radio:"#9ff0ff"};
const SADC=new Set(["m3post","m6post","m8post","m9post","m10post","epilogue"]);
const hx=(c,k=1,a=1)=>{const v=hexc(c).map(x=>Math.round(cl(x*k,0,1)*255));return`rgba(${v[0]},${v[1]},${v[2]},${a})`};
const srnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function vgrad(g,y0,y1,stops){const q=g.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>q.addColorStop(i/(stops.length-1),c));return q}
function glowAt(g,x,y,r,c,a=1){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c.replace("A",a));q.addColorStop(1,c.replace("A",0));g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
// ---------- a person ----------
// local units: feet at 0, head centre at -99; facing right when dir is 1
function person(g,f,o){const C=PAL[f.w]||PAL.marco,pose=f.pose||"stand",t=o.t,tk=o.talk,sad=o.sad,dir=o.dir,ph=f.x*17;
  const OL="rgba(28,14,8,.6)";g.lineJoin="round";g.lineCap="round";g.lineWidth=1.5;
  const fill=(c,k=1)=>{g.fillStyle=hx(c,k);g.fill();g.strokeStyle=OL;g.stroke()};
  const lying=pose==="down"||pose==="bed",closed=lying||pose==="sleep";
  const breath=lying?Math.sin(t*1.3+ph)*.6*(pose==="down"&&sad?0:1):Math.sin(t*1.8+ph)*1.3;
  const low=pose==="sit"||pose==="sleep"?26:pose==="kneel"?20:0;
  g.save();
  if(lying){g.translate(-20,-14);g.rotate(Math.PI/2*(dir>0?-1:1)*-1);g.scale(1,1)}
  // legs
  const leg=(sx,fr)=>{g.save();g.translate(sx,-42+low);
    if(pose==="sit"||pose==="sleep"){g.beginPath();rrect(g,-5,-4,30,11,5);fill(C.bot);g.beginPath();rrect(g,18,0,10,24,4);fill(C.bot,.9);g.beginPath();rrect(g,16,20,17,7,3);fill(C.shoe)}
    else if(pose==="kneel"&&fr){g.beginPath();rrect(g,-5,-2,24,10,5);fill(C.bot);g.beginPath();rrect(g,14,2,10,20,4);fill(C.bot,.9);g.beginPath();rrect(g,13,18,16,6,3);fill(C.shoe)}
    else if(pose==="kneel"){g.beginPath();rrect(g,-5,-2,11,20,5);fill(C.bot,.85);g.beginPath();rrect(g,-24,12,26,9,4);fill(C.bot,.8);g.beginPath();rrect(g,-30,12,9,8,3);fill(C.shoe)}
    else{const sw=o.walk?Math.sin(t*6+fr*3)*4:0;g.rotate(sw*.02);g.beginPath();rrect(g,-5.5,-2,11,42,5);fill(C.bot,fr?1:.85);g.beginPath();rrect(g,-6,36,15,7,3);fill(C.shoe)}
    g.restore()};
  if(C.dress&&pose==="stand"){leg(-5,0);leg(5,1)}else{leg(-5,0);leg(5,1)}
  // body
  g.save();g.translate(0,low+breath*.3);
  g.beginPath();g.moveTo(-13,-82);g.quadraticCurveTo(-16,-60,-12,-40);g.lineTo(C.dress?-17:-12,C.dress?-24:-40);g.lineTo(C.dress?17:12,C.dress?-24:-40);g.lineTo(12,-40);g.quadraticCurveTo(16,-60,13,-82);g.quadraticCurveTo(0,-87,-13,-82);
  const bg=g.createLinearGradient(-16,0,16,0);bg.addColorStop(0,hx(C.top,1.12));bg.addColorStop(.6,hx(C.top));bg.addColorStop(1,hx(C.top,.7));g.fillStyle=bg;g.fill();g.strokeStyle=OL;g.stroke();
  if(C.apron){g.beginPath();g.moveTo(-9,-68);g.lineTo(9,-68);g.lineTo(11,C.dress?-26:-38);g.lineTo(-11,C.dress?-26:-38);g.closePath();fill(C.apron)}
  if(C.suit){g.beginPath();g.moveTo(-4,-84);g.lineTo(0,-66);g.lineTo(4,-84);g.closePath();fill("#f4f4f4");g.beginPath();g.moveTo(-1.6,-82);g.lineTo(1.6,-82);g.lineTo(2.2,-62);g.lineTo(0,-58);g.lineTo(-2.2,-62);g.closePath();fill(C.tie)}
  if(C.epau){for(const s of[-1,1]){g.beginPath();g.ellipse(s*12,-81,6,2.5,0,0,TAU);fill(C.epau)}for(let i=0;i<3;i++){g.beginPath();g.arc(0,-72+i*9,1.4,0,TAU);fill("#ffd84a")}}
  if(!C.dress&&!C.suit&&!C.epau){g.beginPath();rrect(g,-12.5,-44,25,4,2);fill("#3a2416")}
  if(C.shawl){g.beginPath();g.moveTo(-14,-84);g.quadraticCurveTo(0,-62,14,-84);g.quadraticCurveTo(0,-76,-14,-84);fill(C.shawl)}
  // arms: the one nearest us gestures when talking
  const arm=(sx,front)=>{let a1=.12*sx,a2=.1*sx;
    if(pose==="phone"&&front){a1=-2.5*dir;a2=-2.9*dir}else if(pose==="plate"){a1=-1.25*dir;a2=-1.55*dir}else if(pose==="bars"){a1=-2.7*dir;a2=-2.9*dir}
    else if(lying){a1=.05*sx;a2=.05*sx}else if(pose==="kneel"&&front&&sad){a1=-.9*dir;a2=-1.8*dir}
    else if(tk&&front){const k=Math.sin(o.lt*5+ph)*.35;a1=(-.7+k)*dir;a2=(-1.5+k*.6)*dir}else if(sad){a1=.06*sx;a2=.03*sx}
    else{a1+=Math.sin(t*1.8+ph)*.03;a2+=Math.sin(t*1.8+ph)*.04}
    g.save();g.translate(sx*12,-80);g.rotate(-a1);g.beginPath();rrect(g,-4.5,-2,9,22,4.5);fill(C.top,front?1:.8);g.translate(0,19);g.rotate(-(a2-a1));g.beginPath();rrect(g,-4,-2,8,20,4);fill(C.top,front?.95:.75);
    g.beginPath();g.arc(0,20,4.2,0,TAU);fill(C.skin);
    if(front&&pose==="phone"){g.beginPath();rrect(g,-2,14,5,12,1.5);fill("#2a2a2a")}
    if(front&&pose==="plate"){g.save();g.translate(4,22);g.rotate(a2);g.beginPath();g.ellipse(10*dir,-2,15,4,0,0,TAU);fill("#f4f0e8");g.beginPath();g.ellipse(10*dir,-4,11,3,0,0,TAU);fill("#e8a040");for(let i=0;i<3;i++){g.beginPath();g.arc(10*dir-5+i*5,-4.5,1.4,0,TAU);fill("#c9252b")}
      g.globalAlpha=.35;for(let i=0;i<3;i++){const st=(t*.6+i/3)%1;g.beginPath();g.ellipse(10*dir-4+i*4+Math.sin(st*6+i)*2,-10-st*18,2+st*3,4+st*3,0,0,TAU);g.fillStyle="#fff";g.fill()}g.globalAlpha=1;g.restore()}
    g.restore()};
  arm(-dir,0);
  // head
  const tilt=pose==="sleep"?.35:pose==="kneel"&&sad?.18*dir:pose==="bars"?-.1:Math.sin(t*.9+ph)*.03+(tk?Math.sin(o.lt*3.1)*.04:0);
  g.save();g.translate(0,-86);g.rotate(tilt);g.translate(0,-13);
  if(C.hs==="long"){g.beginPath();g.moveTo(-14,-4);g.quadraticCurveTo(-16,22,-10,26);g.lineTo(10,26);g.quadraticCurveTo(16,22,14,-4);g.closePath();fill(C.hair)}
  if(C.hs==="bun"){g.beginPath();g.arc(-4*dir,-15,7,0,TAU);fill(C.hair)}
  g.beginPath();rrect(g,-3.5,6,7,8,2);fill(C.skin,.85);
  g.beginPath();g.ellipse(0,0,12.5,14,0,0,TAU);const hg_=g.createRadialGradient(-4,-4,2,0,0,15);hg_.addColorStop(0,hx(C.skin,1.08));hg_.addColorStop(1,hx(C.skin,.86));g.fillStyle=hg_;g.fill();g.strokeStyle=OL;g.stroke();
  g.beginPath();g.ellipse(-12*dir,1,2.6,3.6,0,0,TAU);fill(C.skin,.9);
  // hair on top
  g.beginPath();if(C.hs==="messy"){g.moveTo(-13,-2);for(let i=0;i<=6;i++){const a=Math.PI+i/6*Math.PI;g.lineTo(Math.cos(a)*(14+(i%2)*3),Math.sin(a)*(15+(i%2)*3)-1)}g.lineTo(13,-2);g.quadraticCurveTo(4,-9,-13,-2)}
  else{g.moveTo(-13,0);g.quadraticCurveTo(-14,-16,0,-16);g.quadraticCurveTo(14,-16,13,0);g.quadraticCurveTo(6,-9-(C.hs==="long"?0:2),-13,0)}fill(C.hair);
  if(C.hs==="pig")for(const s of[-1,1]){g.beginPath();g.ellipse(s*15,4,4,8,s*.3+Math.sin(t*2)*.08,0,TAU);fill(C.hair);g.beginPath();g.arc(s*14,-3,2.4,0,TAU);fill(C.ribbon)}
  // face: eyes look the way the person faces; they blink
  const ex=dir*2.6,blink=closed||((t+ph)%4.3)<.12;
  for(const s of[-1,1]){const x=ex+s*4.8,y=-1;if(blink){g.beginPath();g.moveTo(x-2.6,y);g.quadraticCurveTo(x,y+(closed?1.8:.6),x+2.6,y);g.strokeStyle="rgba(40,20,10,.9)";g.lineWidth=1.3;g.stroke()}
    else{g.beginPath();g.ellipse(x,y,2.4,3,0,0,TAU);g.fillStyle="#fbf7f2";g.fill();g.beginPath();g.arc(x+dir*.8,y+.4,1.6,0,TAU);g.fillStyle="#2a1a12";g.fill();g.beginPath();g.arc(x+dir*.8-.5,y-.3,.5,0,TAU);g.fillStyle="#fff";g.fill()}
    // eyebrows: sad ones tilt up in the middle
    g.beginPath();const bi=sad?-2.2:0;g.moveTo(x-3,y-5.2+(s>0?bi:0));g.lineTo(x+3,y-5.2+(s<0?bi:0));g.strokeStyle=hx(C.hair==="#e6e4ea"||C.hair==="#e8e8e8"?"#9a9a9a":C.hair,.8);g.lineWidth=1.4;g.stroke()}
  g.lineWidth=1.5;g.beginPath();g.moveTo(ex+dir*1,-1);g.lineTo(ex+dir*2.6,4.5);g.lineTo(ex,5);g.strokeStyle="rgba(120,60,40,.6)";g.stroke();
  if(C.kid||C.old){g.fillStyle="rgba(255,120,120,.22)";for(const s of[-1,1]){g.beginPath();g.arc(ex+s*7,4.5,2.6,0,TAU);g.fill()}}
  if(C.mous){g.beginPath();g.moveTo(ex-6,7.2);g.quadraticCurveTo(ex,4.5,ex+6,7.2);g.quadraticCurveTo(ex,9,ex-6,7.2);fill(C.mous)}
  // the mouth moves with the words
  const mx=ex+dir*.5,my=9;if(tk){const op=Math.abs(Math.sin(o.lt*17+Math.sin(o.lt*7)*2))*2.8+.4;g.beginPath();g.ellipse(mx,my,2.8,op,0,0,TAU);g.fillStyle="#6a1a14";g.fill()}
  else{g.beginPath();g.moveTo(mx-3,my);g.quadraticCurveTo(mx,my+(sad||closed?-1.6:1.8),mx+3,my);g.strokeStyle="rgba(110,30,25,.85)";g.lineWidth=1.4;g.stroke()}
  if(C.glasses){g.strokeStyle="rgba(60,50,40,.9)";g.lineWidth=1.1;for(const s of[-1,1]){g.beginPath();g.arc(ex+s*4.8,-1,3.6,0,TAU);g.stroke()}g.beginPath();g.moveTo(ex-1.2,-1);g.lineTo(ex+1.2,-1);g.stroke()}
  // tears, in the sad scenes
  if(sad&&!closed&&(pose==="kneel"||tk||f.w==="gia")){for(let i=0;i<2;i++){const k=((t*.45+i*.5+ph)%1);if(k<.75){g.beginPath();g.ellipse(ex-dir*3.8+(i?9.6*dir:0)*0,1.5+k*13,1.1,1.7,0,0,TAU);g.fillStyle=`rgba(170,210,255,${.8-k})`;g.fill()}}}
  // hats
  if(C.cap){g.beginPath();g.ellipse(0,-11,13.5,6,0,Math.PI,0);g.lineTo(13.5,-11);fill(C.cap);g.beginPath();g.ellipse(dir*12,-10,9,2.2,0,0,TAU);fill(C.cap,.8)}
  if(C.flat){g.beginPath();g.ellipse(0,-10,14,5.5,-.08*dir,Math.PI,0);g.closePath();fill(C.flat);g.beginPath();g.ellipse(dir*10,-9,8,2,0,0,TAU);fill(C.flat,.8)}
  if(C.fedora){g.beginPath();g.ellipse(0,-10,19,3.4,0,0,TAU);fill(C.fedora);g.beginPath();rrect(g,-10,-22,20,13,4);fill(C.fedora);g.beginPath();rrect(g,-10,-13,20,3,1);fill("#111")}
  if(C.kepi){g.beginPath();rrect(g,-11,-24,22,14,3);fill("#2a4aa8");g.beginPath();rrect(g,-11.5,-14,23,4,1);fill("#c03028");g.beginPath();g.ellipse(dir*9,-9.5,8,2,0,0,TAU);fill("#111")}
  g.restore();
  arm(dir,1);
  if(C.scarf){g.beginPath();g.moveTo(-10,-86);g.quadraticCurveTo(0,-80,10,-86);g.lineTo(10,-82);g.quadraticCurveTo(0,-76,-10,-82);g.closePath();fill(C.scarf);
    g.beginPath();g.moveTo(-6*dir,-82);g.quadraticCurveTo(-12*dir+Math.sin(t*2.4)*3,-70,-9*dir+Math.sin(t*2.2)*4,-58);g.lineTo(-4*dir+Math.sin(t*2.2)*4,-59);g.quadraticCurveTo(-6*dir,-70,-2*dir,-81);g.closePath();fill(C.scarf,.9)}
  g.restore();g.restore();
  if(pose==="sleep"){g.fillStyle="rgba(255,255,255,.75)";g.font="700 11px sans-serif";for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;g.globalAlpha=1-k;g.fillText("z",14+k*14,-118-k*26+low);g.globalAlpha=1}}}
// ---------- the places ----------
function skyFill(g,w,h,cols){g.fillStyle=vgrad(g,0,h*.8,cols);g.fillRect(-w,-h,w*3,h*2.4)}
function stars(g,w,h,t,n=140,seed=7){const r=srnd(seed);for(let i=0;i<n;i++){const x=r()*w*1.6-w*.3,y=r()*h*.55,a=.35+.65*Math.abs(Math.sin(t*(.6+r()*1.8)+i));g.fillStyle=`rgba(255,250,235,${a})`;const s=r()<.1?2.2:1.2;g.fillRect(x,y,s,s)}}
function clouds(g,w,h,t,col,a,y0=.12,n=7,seed=3){const r=srnd(seed);for(let i=0;i<n;i++){const sp=4+r()*8,x=((r()*w*1.8+t*sp)%(w*1.8))-w*.4,y=h*(y0+r()*.18),s=.6+r()*.9;g.fillStyle=col.replace("A",a*(.5+r()*.5));
  for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*28*s-50*s,y+Math.sin(k*1.7)*6*s,(34+(k%2)*18)*s,(14+(k%3)*5)*s,0,0,TAU);g.fill()}}}
function hills(g,w,h,y,amp,col,seed,freq=1){g.beginPath();g.moveTo(-w*.5,h);for(let x=-w*.5;x<=w*1.5;x+=w/40){const k=x/w*freq;g.lineTo(x,h*y-amp*h*(.5+.3*Math.sin(k*6.1+seed)+.2*Math.sin(k*13.7+seed*2)))}g.lineTo(w*1.5,h);g.closePath();g.fillStyle=col;g.fill()}
function mountainsBG(g,w,h,y,col,snow,seed){const r=srnd(seed);for(let i=0;i<9;i++){const x=-w*.4+i*w*.24+r()*w*.1,mh=h*(.18+r()*.2),mw=w*(.14+r()*.1),top=h*y-mh;
  g.beginPath();g.moveTo(x-mw,h*y);g.lineTo(x-mw*.25,top+mh*.2);g.lineTo(x,top);g.lineTo(x+mw*.3,top+mh*.25);g.lineTo(x+mw,h*y);g.closePath();g.fillStyle=col;g.fill();
  g.beginPath();g.moveTo(x,top);g.lineTo(x+mw*.3,top+mh*.25);g.lineTo(x+mw,h*y);g.lineTo(x,h*y);g.closePath();g.fillStyle="rgba(0,0,0,.12)";g.fill();
  if(snow){g.beginPath();g.moveTo(x-mw*.25*.6,top+mh*.2*.6+mh*.06);g.lineTo(x,top);g.lineTo(x+mw*.3*.55,top+mh*.25*.55);g.lineTo(x+mw*.05,top+mh*.2);g.lineTo(x-mw*.08,top+mh*.26);g.closePath();g.fillStyle="#f2f5fa";g.fill()}}}
function townRow(g,w,h,base,o){const r=srnd(o.seed||5);let x=-w*.45;while(x<w*1.45){const bw=w*(.06+r()*.07),bh=h*(o.min+r()*(o.max-o.min)),c=o.cols[Math.floor(r()*o.cols.length)];
  g.fillStyle=c;g.fillRect(x,base-bh,bw+1,bh);if(o.roof){g.fillStyle=o.roof;g.fillRect(x-3,base-bh-5,bw+7,7)}
  if(o.snow){g.fillStyle="#eef3f8";g.beginPath();rrect(g,x-4,base-bh-9,bw+9,10,5);g.fill()}
  const cols=Math.max(1,Math.floor(bw/22)),rows=Math.max(1,Math.floor(bh/34));for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const lit=r()<o.lit,wx=x+bw*(i+.5)/cols-5,wy=base-bh+16+j*32;if(wy>base-14)continue;
    const fl=lit&&o.t!=null?.85+.15*Math.sin(o.t*(1+r()*3)+i*7+j):1;g.fillStyle=lit?`rgba(255,${200+Math.floor(r()*30)},120,${fl})`:o.win||"rgba(30,36,48,.75)";g.fillRect(wx,wy,10,14);
    if(o.shut&&!lit){g.fillStyle=o.shut;g.fillRect(wx-5,wy,4,14);g.fillRect(wx+11,wy,4,14)}}
  if(o.dark){g.fillStyle=o.dark;g.fillRect(x,base-bh,bw+1,bh)}x+=bw+(o.gap?r()*o.gap:0)}}
function flame(g,x,y,s,t,ph){for(let k=0;k<3;k++){const f=1-k*.28,hh=s*(1.6+.35*Math.sin(t*9+ph+k)+.2*Math.sin(t*15+ph*2)),sw=Math.sin(t*5+ph+k)*s*.15;
  g.beginPath();g.moveTo(x-s*.55*f,y);g.quadraticCurveTo(x-s*.6*f+sw,y-hh*.5,x+sw*1.6,y-hh*f);g.quadraticCurveTo(x+s*.6*f+sw,y-hh*.5,x+s*.55*f,y);g.closePath();g.fillStyle=["rgba(255,90,20,.85)","rgba(255,170,40,.9)","rgba(255,240,170,.95)"][k];g.fill()}}
function floorTiles(g,w,h,gy,c1,c2){g.fillStyle=c1;g.fillRect(-w,gy,w*3,h);const vx=w/2,rows=9;for(let j=0;j<rows;j++){const y0=gy+(h-gy)*Math.pow(j/rows,1.6),y1=gy+(h-gy)*Math.pow((j+1)/rows,1.6);
  for(let i=-12;i<12;i++){if((i+j)&1)continue;const k0=(y0-gy)/(h-gy)*3+.3,k1=(y1-gy)/(h-gy)*3+.3;g.beginPath();g.moveTo(vx+i*60*k0,y0);g.lineTo(vx+(i+1)*60*k0,y0);g.lineTo(vx+(i+1)*60*k1,y1);g.lineTo(vx+i*60*k1,y1);g.closePath();g.fillStyle=c2;g.fill()}}}
const BGP={
 pizzeria(g,w,h,t,L,fx){L(.5,()=>{g.fillStyle=vgrad(g,0,h,["#5a3420","#8a5030","#6a3a22"]);g.fillRect(-w,-h,w*3,h*2.4);
    for(let i=-4;i<10;i++){g.fillStyle="rgba(40,20,10,.35)";g.fillRect(i*w*.12,0,6,h*.07)}g.fillStyle="#4a2a16";g.fillRect(-w,h*.06,w*3,10);
    // the window: night outside, the moon
    g.fillStyle=vgrad(g,h*.2,h*.5,["#141c3a","#2a3a6a"]);g.fillRect(w*.06,h*.2,w*.2,h*.3);g.fillStyle="#f4f0d8";g.beginPath();g.arc(w*.2,h*.28,h*.03,0,TAU);g.fill();stars(g,w*.18,h*.4,t,10,4);
    g.fillStyle="#3a2010";g.fillRect(w*.06,h*.34,w*.2,6);g.fillRect(w*.157,h*.2,6,h*.3);g.lineWidth=8;g.strokeStyle="#3a2010";g.strokeRect(w*.06,h*.2,w*.2,h*.3);
    // shelves of jars
    for(const sy of[.28,.4]){g.fillStyle="#3a2010";g.fillRect(w*.38,h*sy,w*.2,6);const r=srnd(Math.round(sy*99));for(let i=0;i<7;i++){g.fillStyle=["#c9252b","#e8b040","#5a8a3a","#f4f0e8"][Math.floor(r()*4)];rrect(g,w*.39+i*w*.027,h*sy-h*.05,w*.018,h*.05,3);g.fill()}}
    // the oven, with a real fire inside
    const ox=w*.8,oy=h*.78;g.fillStyle="#a8583a";g.beginPath();g.moveTo(ox-w*.13,oy);g.lineTo(ox-w*.13,oy-h*.25);g.quadraticCurveTo(ox,oy-h*.5,ox+w*.13,oy-h*.25);g.lineTo(ox+w*.13,oy);g.closePath();g.fill();
    g.strokeStyle="rgba(60,20,10,.35)";g.lineWidth=2;for(let j=0;j<8;j++){g.beginPath();g.moveTo(ox-w*.13,oy-j*h*.035);g.lineTo(ox+w*.13,oy-j*h*.035);g.stroke()}
    g.fillStyle="#1a0804";g.beginPath();g.ellipse(ox,oy-h*.08,w*.06,h*.08,0,Math.PI,0);g.fill();g.fillRect(ox-w*.06,oy-h*.08,w*.12,h*.08);
    for(let i=0;i<5;i++)flame(g,ox-w*.04+i*w*.02,oy-h*.005,h*.03,t,i*1.7);glowAt(g,ox,oy-h*.06,h*.3,"rgba(255,140,50,A)",.35+.08*Math.sin(t*9));
    g.fillStyle="#3a2a20";g.fillRect(ox-w*.02,oy-h*.52,w*.04,h*.14);
    if(fx.includes("chairs")){// the wall of things they left behind
      g.fillStyle="#6a4020";g.fillRect(w*.42,h*.48,w*.06,h*.05);g.fillStyle="#f4f0e8";g.beginPath();g.moveTo(w*.52,h*.46);g.lineTo(w*.57,h*.46);g.lineTo(w*.58,h*.6);g.lineTo(w*.51,h*.6);g.closePath();g.fill();
      g.strokeStyle="#c0c0c8";g.lineWidth=4;g.beginPath();g.moveTo(w*.61,h*.47);g.lineTo(w*.61,h*.58);g.stroke();g.fillStyle="#c0c0c8";g.fillRect(w*.6,h*.44,w*.02,h*.035);
      g.fillStyle="#a86ad8";g.beginPath();g.moveTo(w*.64,h*.46);g.quadraticCurveTo(w*.66+Math.sin(t)*3,h*.53,w*.645,h*.6);g.lineTo(w*.655,h*.6);g.quadraticCurveTo(w*.67,h*.53,w*.655,h*.46);g.fill()}});
  L(1,()=>{floorTiles(g,w,h,h*.78,"#c9b08a","#8a3a2a");
    // hanging lamps sway
    for(const lx of[.28,.62]){const a=Math.sin(t*.9+lx*9)*.05;g.save();g.translate(w*lx,0);g.rotate(a);g.strokeStyle="#222";g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,h*.18);g.stroke();
      g.fillStyle="#6a4a2a";g.beginPath();g.moveTo(-22,h*.18);g.lineTo(22,h*.18);g.lineTo(12,h*.15);g.lineTo(-12,h*.15);g.closePath();g.fill();g.restore();glowAt(g,w*lx+Math.sin(a)*h*.18,h*.2,h*.32,"rgba(255,210,140,A)",.4)}
    if(fx.includes("chairs"))for(let i=0;i<4;i++){const x=w*.08+i*w*.065,y=h*.78;g.fillStyle="#5a3a24";g.fillRect(x,y-h*.17,7,h*.17);g.fillRect(x,y-h*.08,w*.04,7);g.fillRect(x+w*.04-7,y-h*.08,7,h*.08)}
    // a table with a checked cloth and a steaming pizza
    const tx=w*.5,ty=h*.86;g.fillStyle="#4a2a16";g.fillRect(tx-w*.12,ty-h*.02,10,h*.2);g.fillRect(tx+w*.12-10,ty-h*.02,10,h*.2);for(let i=0;i<10;i++){g.fillStyle=i%2?"#f4f0e8":"#c9252b";g.fillRect(tx-w*.14+i*w*.028,ty-h*.04,w*.028+1,h*.05)}})},
 room(g,w,h,t,L,fx){L(.5,()=>{g.fillStyle=vgrad(g,0,h,["#2a1c22","#4a2c28","#2a1a16"]);g.fillRect(-w,-h,w*3,h*2.4);
    g.fillStyle=vgrad(g,h*.18,h*.5,["#0a1024","#26305a"]);g.fillRect(w*.08,h*.18,w*.18,h*.32);g.fillStyle="#e8ecf4";g.beginPath();g.arc(w*.21,h*.25,h*.028,0,TAU);g.fill();
    for(let i=0;i<40;i++){const x=w*.08+((i*37.7+t*8*(1+i%3))%(w*.18)),y=h*.18+((i*53.1+t*24*(1+i%2*.4))%(h*.32));g.fillStyle="rgba(255,255,255,.8)";g.fillRect(x,y,2,2)}
    g.lineWidth=8;g.strokeStyle="#2a1810";g.strokeRect(w*.08,h*.18,w*.18,h*.32);g.fillRect(w*.08,h*.335,w*.18,6);
    for(const[x,y,c]of[[.42,.3,"#6a5a3a"],[.5,.26,"#5a4a6a"],[.58,.32,"#4a5a4a"]]){g.fillStyle="#2a1810";g.fillRect(w*x-4,h*y-4,w*.05+8,h*.08+8);g.fillStyle=c;g.fillRect(w*x,h*y,w*.05,h*.08)}});
  L(1,()=>{g.fillStyle="#3a2418";g.fillRect(-w,h*.78,w*3,h);g.fillStyle="rgba(0,0,0,.25)";for(let i=0;i<20;i++)g.fillRect(-w+i*w*.15,h*.78,3,h);
    // the nightstand and its candle
    const cx=w*.88,cy=h*.66;g.fillStyle="#4a2c1a";g.fillRect(cx-w*.05,cy,w*.1,h*.12);g.fillStyle="#f4ecd8";g.fillRect(cx-5,cy-h*.06,10,h*.06);flame(g,cx,cy-h*.06,7,t,1);glowAt(g,cx,cy-h*.08,h*.45,"rgba(255,190,110,A)",.32+.06*Math.sin(t*11)*Math.sin(t*7))})},
 square(g,w,h,t,L,fx){L(.15,()=>{skyFill(g,w,h,["#0c1030","#2a2050","#7a3a40"]);stars(g,w,h,t)});
  L(.45,()=>townRow(g,w,h,h*.72,{seed:21,min:.25,max:.42,cols:["#6a4a3a","#5a3a32","#7a5a42"],roof:"#3a2018",lit:.6,t,shut:"#2a3a2a",gap:6}));
  L(1,()=>{g.fillStyle=vgrad(g,h*.72,h,["#6a5040","#3a2a20"]);g.fillRect(-w,h*.72,w*3,h);
    // fountain
    g.fillStyle="#b8a888";g.beginPath();g.ellipse(w*.5,h*.74,w*.09,h*.025,0,0,TAU);g.fill();g.fillRect(w*.49,h*.62,w*.02,h*.12);g.fillStyle="rgba(150,200,255,.5)";for(let i=0;i<6;i++){const k=(t*.8+i/6)%1;g.fillRect(w*.5+(i-3)*k*12,h*.62-Math.sin(k*Math.PI)*h*.05+k*h*.1,2,3)}
    if(fx.includes("lights"))for(let r=0;r<2;r++){const y0=h*(.12+r*.1);g.strokeStyle="rgba(40,30,20,.8)";g.lineWidth=1.5;g.beginPath();for(let x=-w*.3;x<=w*1.3;x+=6){const y=y0+Math.sin((x/w)*Math.PI*3)*h*.035+h*.04;x===-w*.3?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();
      for(let i=0;i<34;i++){const x=-w*.3+i*w*.048,y=y0+Math.sin((x/w)*Math.PI*3)*h*.035+h*.04+5,c=["255,90,80","255,220,90","110,200,255","130,240,140"][i%4],a=.6+.4*Math.sin(t*3+i*1.3);glowAt(g,x,y,10,`rgba(${c},A)`,a*.8);g.fillStyle=`rgba(${c},1)`;g.beginPath();g.arc(x,y,2.6,0,TAU);g.fill()}}})},
 fire(g,w,h,t,L,fx){L(.15,()=>{skyFill(g,w,h,["#100404","#3a0c06","#a8340e"]);for(let i=0;i<6;i++){const x=(i*w*.27+t*10)%(w*1.6)-w*.3;g.fillStyle="rgba(20,10,8,.45)";g.beginPath();g.ellipse(x,h*.25+Math.sin(i)*h*.06,w*.2,h*.08,0,0,TAU);g.fill()}});
  L(.45,()=>{townRow(g,w,h,h*.74,{seed:31,min:.25,max:.45,cols:["#1c1210","#24160f"],lit:.25,t,win:"rgba(255,120,40,.55)"});const r=srnd(9);for(let i=0;i<9;i++){const x=-w*.3+r()*w*1.6,y=h*(.3+r()*.25);flame(g,x,y,h*.05*(1+r()),t,i);glowAt(g,x,y-h*.04,h*.16,"rgba(255,120,30,A)",.35)}});
  L(1,()=>{g.fillStyle=vgrad(g,h*.74,h,["#3a1a10","#1a0a06"]);g.fillRect(-w,h*.74,w*3,h);for(let i=0;i<4;i++)flame(g,w*(.08+i*.28),h*.8,h*.035,t,i*3)})},
 canal(g,w,h,t,L,fx){L(.15,()=>{skyFill(g,w,h,["#3a7ed8","#8ab8ec","#f4e2c0"]);clouds(g,w,h,t,"rgba(255,255,255,A)",.85)});
  L(.45,()=>townRow(g,w,h,h*.64,{seed:41,min:.22,max:.4,cols:["#e8b878","#d9a066","#efd2a1","#c97b4a","#e3c08d","#d4925e"],roof:"#9b4a2c",lit:0,shut:"#3f7a4a",gap:3}));
  L(.7,()=>{// a stone bridge
    g.fillStyle="#d8c8a8";g.beginPath();g.moveTo(w*.3,h*.64);g.quadraticCurveTo(w*.5,h*.52,w*.7,h*.64);g.lineTo(w*.7,h*.68);g.lineTo(w*.3,h*.68);g.closePath();g.fill();g.fillStyle="#2a5a6a";g.beginPath();g.ellipse(w*.5,h*.68,w*.13,h*.06,0,Math.PI,0);g.fill()});
  L(1,()=>{g.fillStyle=vgrad(g,h*.64,h,["#2a7a8a","#14505e"]);g.fillRect(-w,h*.64,w*3,h);
    for(let i=0;i<50;i++){const x=((i*97.3+t*12*(1+i%3))%(w*1.6))-w*.3,y=h*.66+((i*37)%30)/30*h*.3;g.fillStyle=`rgba(255,255,255,${.12+.1*Math.sin(t*2+i)})`;g.fillRect(x,y,14+i%3*8,2)}
    const gx=w*.18+Math.sin(t*.3)*w*.02,gy=h*.74+Math.sin(t*1.4)*3;g.fillStyle="#111";g.beginPath();g.moveTo(gx-w*.1,gy);g.quadraticCurveTo(gx,gy+h*.04,gx+w*.1,gy-h*.02);g.lineTo(gx+w*.11,gy-h*.06);g.lineTo(gx+w*.08,gy);g.closePath();g.fill();
    g.fillStyle="#c9252b";g.fillRect(gx-w*.03,gy-h*.015,w*.05,h*.012);g.fillStyle="#2a2a3a";g.fillRect(gx+w*.04,gy-h*.09,5,h*.09);g.fillStyle="#f4f0e8";g.fillRect(gx+w*.035,gy-h*.1,w*.016,h*.02)})},
 vine(g,w,h,t,L,fx){L(.1,()=>{skyFill(g,w,h,["#2a3a7a","#a85a7a","#ffb36a"]);glowAt(g,w*.5,h*.56,h*.55,"rgba(255,180,90,A)",.6);g.fillStyle="#ffdca0";g.beginPath();g.arc(w*.5,h*.58,h*.07,0,TAU);g.fill();clouds(g,w,h,t,"rgba(255,170,150,A)",.5,.1,5)});
  L(.3,()=>hills(g,w,h,.64,.12,"#6a4a6a",1));L(.5,()=>{hills(g,w,h,.7,.08,"#5a5a3a",4);for(let i=0;i<7;i++){const x=-w*.2+i*w*.22,y=h*.66;g.fillStyle="#2a3a22";g.beginPath();g.ellipse(x,y-h*.08,8,h*.09,0,0,TAU);g.fill()}
    g.fillStyle="#c9a06a";g.fillRect(w*.7,h*.6,w*.09,h*.07);g.fillStyle="#8a3a22";g.beginPath();g.moveTo(w*.69,h*.6);g.lineTo(w*.745,h*.56);g.lineTo(w*.8,h*.6);g.fill();g.fillStyle="rgba(255,200,110,.9)";g.fillRect(w*.72,h*.62,8,10)});
  L(1,()=>{g.fillStyle=vgrad(g,h*.72,h,["#6a6a30","#3a4018"]);g.fillRect(-w,h*.72,w*3,h);for(let r=0;r<7;r++){const y=h*.74+Math.pow(r/7,1.5)*h*.26;g.strokeStyle="#2f5a22";g.lineWidth=3+r*2.4;g.beginPath();g.moveTo(-w*.4,y);g.lineTo(w*1.4,y);g.stroke();
      for(let i=0;i<20;i++){g.fillStyle="#5a2a6a";g.beginPath();g.arc(-w*.4+i*w*.1+r*13,y+3+r,2+r*.6,0,TAU);g.fill()}}
    for(let i=0;i<5;i++){const k=(t*.05+i*.2)%1,x=-w*.2+k*w*1.4,y=h*(.2+i*.04)+Math.sin(t*3+i)*6;g.strokeStyle="#2a1a2a";g.lineWidth=2;g.beginPath();g.moveTo(x-7,y-3+Math.sin(t*10+i)*3);g.lineTo(x,y);g.lineTo(x+7,y-3+Math.sin(t*10+i)*3);g.stroke()}})},
 bridge(g,w,h,t,L,fx){L(.15,()=>{skyFill(g,w,h,["#4a525e","#7a828e","#a8aeb4"]);clouds(g,w,h,t,"rgba(70,76,86,A)",.7,.05,8)});
  L(.4,()=>{hills(g,w,h,.6,.06,"#4a564a",2);for(let i=0;i<12;i++){const x=-w*.3+i*w*.14,y=h*.6;g.fillStyle="#2f3a30";g.beginPath();g.ellipse(x,y-h*.05,w*.03,h*.06,0,0,TAU);g.fill();g.fillRect(x-2,y-h*.02,4,h*.03)}});
  L(.75,()=>{g.fillStyle="#6a6258";g.fillRect(-w,h*.5,w*3,h*.04);for(let i=-3;i<8;i++){g.fillStyle="#5a5248";g.beginPath();g.moveTo(i*w*.18,h*.54);g.lineTo(i*w*.18+w*.03,h*.54);g.lineTo(i*w*.18+w*.03,h*.66);g.lineTo(i*w*.18,h*.66);g.fill()}
    g.fillStyle="#7a7262";g.fillRect(-w,h*.47,w*3,h*.03)});
  L(1,()=>{g.fillStyle=vgrad(g,h*.64,h,["#3a4a50","#1e2a30"]);g.fillRect(-w,h*.64,w*3,h);for(let i=0;i<60;i++){const x=((i*71.3+t*40)%(w*1.8))-w*.4,y=h*.66+((i*29)%40)/40*h*.32;g.fillStyle="rgba(200,215,230,.18)";g.fillRect(x,y,22,2)}
    if(fx.includes("scarf")){g.strokeStyle="#3a2a1a";g.lineWidth=5;g.beginPath();g.moveTo(w*.86,h*.6);g.quadraticCurveTo(w*.8,h*.66,w*.74,h*.7);g.stroke();g.fillStyle="#a86ad8";g.save();g.translate(w*.77,h*.685);g.rotate(Math.sin(t*1.8)*.25);
      g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-20,10+Math.sin(t*3)*4,-46,16+Math.sin(t*2.6)*6);g.lineTo(-44,24+Math.sin(t*2.6)*6);g.quadraticCurveTo(-18,18,4,8);g.closePath();g.fill();g.restore()}
    g.fillStyle="#4a4438";g.fillRect(-w,h*.86,w*3,h)})},
 dusk(g,w,h,t,L,fx){L(.12,()=>{skyFill(g,w,h,["#262a6a","#8a4a7a","#ff8a5a"]);glowAt(g,w*.8,h*.62,h*.4,"rgba(255,140,90,A)",.5);clouds(g,w,h,t,"rgba(255,150,130,A)",.55,.12,6)});
  L(.45,()=>townRow(g,w,h,h*.72,{seed:71,min:.2,max:.38,cols:["#5a3a4a","#6a4252","#4a3242"],roof:"#2a1a22",lit:.45,t,gap:4}));
  L(1,()=>{g.fillStyle=vgrad(g,h*.72,h,["#5a3a40","#2a1a20"]);g.fillRect(-w,h*.72,w*3,h);
    if(fx.includes("phone")){const px=w*.68,py=h*.78;g.fillStyle="#b81e22";g.fillRect(px-w*.035,py-h*.36,w*.07,h*.36);g.fillStyle="#8a1416";g.fillRect(px-w*.04,py-h*.38,w*.08,h*.03);
      g.fillStyle=`rgba(255,220,150,${.75+.15*Math.sin(t*7)})`;g.fillRect(px-w*.025,py-h*.32,w*.05,h*.24);g.fillStyle="#b81e22";for(let j=0;j<4;j++)g.fillRect(px-w*.025,py-h*.32+j*h*.06,w*.05,3);g.fillRect(px-1.5,py-h*.32,3,h*.24);
      glowAt(g,px,py-h*.2,h*.3,"rgba(255,200,140,A)",.35);g.fillStyle="#fff";g.font=`700 ${Math.round(h*.018)}px sans-serif`;g.textAlign="center";g.fillText("TELEFONO",px,py-h*.355)}
    g.fillStyle="#1a1a1a";g.fillRect(w*.2,h*.42,5,h*.3);glowAt(g,w*.2+2,h*.42,h*.12,"rgba(255,210,140,A)",.7)})},
 colos(g,w,h,t,L,fx){L(.12,()=>{skyFill(g,w,h,["#2e6ec8","#7aaee8","#f6dcae"]);clouds(g,w,h,t,"rgba(255,255,255,A)",.8,.08,6)});
  L(.55,()=>{g.fillStyle="#cdb48a";g.fillRect(-w,h*.22,w*3,h*.52);for(let r=0;r<3;r++)for(let i=-8;i<26;i++){const x=i*w*.075+(r%2)*w*.0375,y=h*(.3+r*.14);g.fillStyle="#6a5236";g.beginPath();g.moveTo(x,y+h*.1);g.lineTo(x,y+h*.03);g.arc(x+w*.025,y+h*.03,w*.025,Math.PI,0);g.lineTo(x+w*.05,y+h*.1);g.fill();
      g.fillStyle="rgba(255,240,200,.25)";g.fillRect(x+w*.055,y-h*.01,w*.015,h*.12)}g.fillStyle="#b89e74";g.fillRect(-w,h*.22,w*3,h*.025);g.fillRect(-w,h*.66,w*3,h*.08)});
  L(1,()=>{g.fillStyle=vgrad(g,h*.74,h,["#e0c490","#b89a68"]);g.fillRect(-w,h*.74,w*3,h);for(let i=0;i<30;i++){const k=(t*.05+i*.033)%1;g.fillStyle=`rgba(255,240,210,${.25*Math.sin(k*Math.PI)})`;g.fillRect(((i*91)%w),h*.8-k*h*.4,2,2)}})},
 tower(g,w,h,t,L,fx){L(.1,()=>{skyFill(g,w,h,["#02030a","#0a1028","#1a2648"]);stars(g,w,h,t,120,11);g.fillStyle="#eef0f6";g.beginPath();g.arc(w*.82,h*.14,h*.04,0,TAU);g.fill();glowAt(g,w*.82,h*.14,h*.16,"rgba(200,210,255,A)",.25)});
  L(.3,()=>{for(let i=0;i<3;i++){const a=Math.sin(t*.35+i*2)*.5;g.save();g.translate(w*(.15+i*.35),h*.75);g.rotate(a);const q=g.createLinearGradient(0,0,0,-h);q.addColorStop(0,"rgba(180,210,255,.18)");q.addColorStop(1,"rgba(180,210,255,0)");g.fillStyle=q;g.beginPath();g.moveTo(-6,0);g.lineTo(-60,-h);g.lineTo(60,-h);g.lineTo(6,0);g.fill();g.restore()}
    townRow(g,w,h,h*.75,{seed:91,min:.35,max:.7,cols:["#141824","#1a1e2c","#10141e"],lit:.35,t,gap:8});for(let i=0;i<6;i++){g.fillStyle=`rgba(255,40,40,${Math.sin(t*2+i)>.6?1:.15})`;g.beginPath();g.arc(-w*.2+i*w*.27,h*(.15+(i%3)*.08),3,0,TAU);g.fill()}});
  L(1,()=>{g.fillStyle=vgrad(g,h*.75,h,["#3a4050","#1a1e28"]);g.fillRect(-w,h*.75,w*3,h);g.fillStyle="rgba(150,200,255,.25)";g.fillRect(-w,h*.68,w*3,h*.07);g.fillStyle="rgba(190,230,255,.6)";g.fillRect(-w,h*.68,w*3,3);for(let i=-8;i<30;i++)g.fillRect(i*w*.06,h*.68,2,h*.07)})},
 snow(g,w,h,t,L,fx){L(.12,()=>{skyFill(g,w,h,["#04060f","#121a38","#2a3456"]);stars(g,w,h,t,90,13)});
  L(.45,()=>townRow(g,w,h,h*.74,{seed:101,min:.22,max:.38,cols:["#3a3050","#4a3a52","#3a3448"],roof:"#2a2438",snow:1,lit:.7,t,gap:5}));
  L(1,()=>{g.fillStyle=vgrad(g,h*.74,h,["#dce4f0","#a8b4c8"]);g.fillRect(-w,h*.74,w*3,h);for(const lx of[.12,.88]){g.fillStyle="#1a1a22";g.fillRect(w*lx,h*.44,5,h*.3);glowAt(g,w*lx+2,h*.44,h*.14,"rgba(255,210,150,A)",.7)}
    const tx=w*.5,ty=h*.74;for(let k=0;k<4;k++){g.fillStyle=k%2?"#2f6a3a":"#285e32";g.beginPath();g.moveTo(tx-w*(.07-k*.014),ty-h*k*.07);g.lineTo(tx,ty-h*(k*.07+.12));g.lineTo(tx+w*(.07-k*.014),ty-h*k*.07);g.fill()}
    for(let i=0;i<16;i++){const a=i*2.3,y=ty-h*(.02+i*.016),x=tx+Math.cos(a)*w*(.06-i*.0032),c=["255,80,70","255,220,90","110,190,255"][i%3];glowAt(g,x,y,8,`rgba(${c},A)`,.6+.4*Math.sin(t*3+i));g.fillStyle=`rgb(${c})`;g.fillRect(x-1.5,y-1.5,3,3)}
    g.fillStyle="#ffd84a";g.beginPath();for(let i=0;i<10;i++){const a=i/10*TAU-Math.PI/2,r=i%2?5:11;g.lineTo(tx+Math.cos(a)*r,ty-h*.28+Math.sin(a)*r)}g.fill();glowAt(g,tx,ty-h*.28,30,"rgba(255,220,120,A)",.6)})},
 war(g,w,h,t,L,fx){L(.1,()=>{skyFill(g,w,h,["#2e6ac8","#8ab8e8","#e4ecf2"]);clouds(g,w,h,t,"rgba(255,255,255,A)",.9,.06,7)});L(.25,()=>mountainsBG(g,w,h,.62,"#7d8aa0",1,5));
  L(.4,()=>{for(let i=0;i<3;i++){const k=((t*.06+i*.33)%1),x=-w*.3+k*w*1.6,y=h*(.18+i*.06);g.fillStyle="#2a3a5a";g.fillRect(x-14,y-2,28,4);g.fillRect(x-4,y-8,6,16);g.fillRect(x+10,y-5,3,6)}
    hills(g,w,h,.68,.05,"#5a7a3a",3);if(fx.includes("smoke"))for(let i=0;i<4;i++){const x=w*(.1+i*.27);for(let k=0;k<8;k++){const s=(t*.08+k/8)%1;g.fillStyle=`rgba(60,58,56,${.35*(1-s)})`;g.beginPath();g.arc(x+Math.sin(s*5+i)*20+s*40,h*.66-s*h*.5,10+s*40,0,TAU);g.fill()}}});
  L(1,()=>{g.fillStyle=vgrad(g,h*.72,h,["#7a9a46","#4a6a2a"]);g.fillRect(-w,h*.72,w*3,h);
    if(fx.includes("flags"))for(const[x,c]of[[.1,["#2f8a4a","#f4f4f4","#d8341e"]],[.9,["#2a4aa8","#f4f4f4","#d8341e"]]]){g.fillStyle="#ddd";g.fillRect(w*x,h*.36,4,h*.38);for(let i=0;i<3;i++)for(let j=0;j<8;j++){const wv=Math.sin(t*4-j*.7)*4*(j/8);g.fillStyle=c[i];g.fillRect(w*x+4+i*w*.02+j*w*.0025*0,h*.36+wv+j*h*.009,w*.02+1,h*.009+1)}}})}};
// ---------- the frame ----------
function cutArt(g,w,h,cut,dt){const a=cut.c.art,t=cut.t,fx=a.fx||[],line=cut.c.lines[cut.i],who=line[0],full=L(line[1],line[2]).length,talking=cut.ch<full;
  const figs=a.figs||[],sp=figs.find(f=>f.w===who),cam=cut.cam||(cut.cam={x:.5,z:1.02});
  const tx=sp?lerp(.5,sp.x,.5):.5,tz=(sp?1.14:1.05)+Math.min(.06,t*.004);cam.x=lerp(cam.x,tx,Math.min(1,dt*1.1));cam.z=lerp(cam.z,tz,Math.min(1,dt*.8));
  const Lay=(k,fn)=>{g.save();const cx=w/2,cy=h*.66,z=1+(cam.z-1)*(.4+.6*k);g.translate(cx+(.5-cam.x)*w*k*.8+Math.sin(t*.21)*w*.006*k,cy+Math.sin(t*.17)*h*.004*k);g.scale(z,z);g.translate(-cx,-cy);fn();g.restore()};
  g.fillStyle="#000";g.fillRect(0,0,w,h);(BGP[a.bg]||BGP.square)(g,w,h,t,Lay,fx);
  const sad=SADC.has(cut.id),gy=h*.79;
  Lay(1,()=>{// the bed goes under whoever is in it
    for(const f of figs)if(f.pose==="bed"){const x=f.x*w;g.fillStyle="#5a3420";g.fillRect(x-w*.15,gy-h*.16,w*.3,h*.1);g.fillRect(x-w*.15,gy-h*.28,12,h*.28);g.fillRect(x+w*.15-12,gy-h*.22,12,h*.22);g.fillStyle="#f4f0e8";g.beginPath();g.ellipse(x-w*.1,gy-h*.18,w*.045,h*.03,0,0,TAU);g.fill()}
    if(fx.includes("sauce")&&codS().sauce){const s2=codS().sauce===2;g.fillStyle=s2?"#5a0806":"#8a2a10";g.beginPath();g.ellipse(w*.5,gy+h*.03,w*.15*Math.min(1,t*.3+.4),h*.025,0,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.15)";g.beginPath();g.ellipse(w*.47,gy+h*.025,w*.04,h*.006,0,0,TAU);g.fill()}
    // people, back to front, each fading and stepping in at the start
    const sorted=figs.slice().sort((p,q)=>(p.pose==="bed"?-1:0)-(q.pose==="bed"?-1:0));
    sorted.forEach((f,i)=>{const s=(f.s||1)*h*.0034*(f.w==="gia"?.72:1),inT=cl((t-i*.18)/.7,0,1),e=1-Math.pow(1-inT,3),dir=f.x>.5?-1:1;
      const x=f.x*w+(1-e)*dir*-30,y=gy+(f.pose==="down"?-h*.01:f.pose==="bed"?-h*.19:0);g.save();g.globalAlpha=e;
      g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.ellipse(x,gy+2,(f.pose==="down"?70:26)*s,5*s,0,0,TAU);if(f.pose!=="bed")g.fill();
      g.translate(x,y);g.scale(s*dir,s);person(g,f,{t,lt:cut.lt||0,talk:talking&&f===sp,sad,dir:1,walk:0});g.restore();
      if(f.pose==="bed"){g.fillStyle="#7a5a8a";g.beginPath();rrect(g,x-w*.1,gy-h*.24,w*.24,h*.1,12);g.fill();g.fillStyle="rgba(255,255,255,.12)";g.fillRect(x-w*.11,gy-h*.215,w*.25,4)}});
    if(fx.includes("bars"))for(let i=0;i<14;i++){const x=w*.18+i*w*.03;g.fillStyle="#2a2420";g.fillRect(x,gy-h*.62,7,h*.62);g.fillStyle="rgba(255,255,255,.12)";g.fillRect(x+1,gy-h*.62,2,h*.62)}g.fillStyle="#2a2420";if(fx.includes("bars"))g.fillRect(w*.17,gy-h*.62,w*.43,10)});
  // weather and light on top
  if(fx.includes("fire")||fx.includes("embers"))for(let i=0;i<70;i++){const x=(i*97.3+t*22*(i%3+1)+Math.sin(t+i)*20)%w,y=h-((i*53.1+t*70*(1+i%2*.5))%h);g.fillStyle=`rgba(255,${130+i%5*22},40,${.5+.5*Math.sin(t*6+i)})`;g.fillRect(x,y,2.5,2.5)}
  if(fx.includes("snow")||a.bg==="snow")for(let i=0;i<180;i++){const k=1+i%3*.5,x=((i*71.3+Math.sin(t*.8+i)*22*k)%w+w)%w,y=(i*37.7+t*26*k)%h;g.fillStyle=`rgba(255,255,255,${.4+.25*k})`;g.beginPath();g.arc(x,y,1+k*.7,0,TAU);g.fill()}
  if(fx.includes("rain")){g.strokeStyle="rgba(200,212,232,.32)";g.lineWidth=1.2;g.beginPath();for(let i=0;i<220;i++){const x=(i*61.7+t*90)%(w+40)-20,y=(i*43.1+t*700)%h;g.moveTo(x,y);g.lineTo(x-5,y+18)}g.stroke();
    for(let i=0;i<12;i++){const k=(t*1.5+i*.37)%1,x=(i*173)%w,y=h*.82+(i*31)%(h*.15);g.strokeStyle=`rgba(220,230,255,${.4*(1-k)})`;g.beginPath();g.ellipse(x,y,k*16,k*4,0,0,TAU);g.stroke()}}
  if(fx.includes("glow")){const r=g.createRadialGradient(w*.5,h*.55,10,w*.5,h*.55,w*.75);r.addColorStop(0,"rgba(255,200,120,.14)");r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,w,h)}
  if(fx.includes("sunset")){const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,"rgba(255,140,90,0)");r.addColorStop(1,"rgba(255,120,60,.15)");g.fillStyle=r;g.fillRect(0,0,w,h)}
  if(a.bg==="fire"){g.fillStyle=`rgba(255,80,20,${.08+.05*Math.sin(t*7)})`;g.fillRect(0,0,w,h)}
  if(sad){g.fillStyle="rgba(30,40,70,.16)";g.fillRect(0,0,w,h)}
  // film: vignette, letterbox, a fade from black at the start
  const v=g.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,h*.95);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(0,0,0,.6)");g.fillStyle=v;g.fillRect(0,0,w,h);
  g.fillStyle="#000";g.fillRect(0,0,w,h*.06);const lb=g.createLinearGradient(0,h*.8,0,h*.88);lb.addColorStop(0,"rgba(0,0,0,0)");lb.addColorStop(1,"#000");g.fillStyle=lb;g.fillRect(0,h*.8,w,h*.08);g.fillStyle="#000";g.fillRect(0,h*.88,w,h*.12);if(t<1.2){g.fillStyle=`rgba(0,0,0,${1-t/1.2})`;g.fillRect(0,0,w,h)}}
// ---------- HUD ----------
function feed(name,head,expl){R.feed.unshift({t:4,txt:(head?"🎯 ":expl?"💥 ":"")+name});R.feed.length=Math.min(5,R.feed.length)}
function hitMark(kill,head){R.hm=.22;if(kill)R.hmK=.4;if(head)R.hmH=.3}
function dmgDir(from){const a=Math.atan2(from[0]-P.p[0],-(from[2]-P.p[2]))-P.yaw;R.dirs.push({a,t:1.2})}
function proj2(p){if(!VPm)return null;const m=VPm,x=p[0],y=p[1],z=p[2],cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13],cw=m[3]*x+m[7]*y+m[11]*z+m[15];if(cw<.1)return null;return[(cx/cw*.5+.5)*hud.width,(1-(cy/cw*.5+.5))*hud.height]}
function hudDraw(dt){const g=hg,W_=hud.width,H_=hud.height,dpr=W_/Math.max(1,hud.clientWidth);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W_,H_);if(!R||st==="menu"||st==="cut")return;g.scale(dpr,dpr);const w=W_/dpr,h=H_/dpr,cx=w/2,cy=h/2;
  const font=(s,b=700)=>g.font=`${b} ${s}px 'DM Sans',sans-serif`,txt=(t,x,y,c="#fff",al="center")=>{g.textAlign=al;g.fillStyle="rgba(0,0,0,.55)";g.fillText(t,x+1,y+1);g.fillStyle=c;g.fillText(t,x,y)};
  // sauce on the screen when you're hurt
  const hurt=Math.max(R.hurtFlash,P.veh?0:(1-P.hp/100)*.9);if(hurt>.02){const sc=codS().sauce===0?"60,90,200":"120,0,0";const v=g.createRadialGradient(cx,cy,h*.25,cx,cy,h*.8);v.addColorStop(0,`rgba(${sc},0)`);v.addColorStop(1,`rgba(${sc},${Math.min(.85,hurt)})`);g.fillStyle=v;g.fillRect(0,0,w,h);
    if(P.hp<35&&!P.veh&&codS().sauce){g.fillStyle=`rgba(110,0,0,${(.35-P.hp/100)*1.4})`;for(let i=0;i<7;i++){g.beginPath();g.arc((i*173)%w,(i*97)%h*.3+(i%2?h*.8:0),40+i*9,0,TAU);g.fill()}}}
  // damage direction
  for(const d of R.dirs){d.t-=dt;g.save();g.translate(cx,cy);g.rotate(d.a);g.fillStyle=`rgba(255,40,30,${Math.min(.8,d.t)})`;g.beginPath();g.moveTo(-28,-118);g.lineTo(28,-118);g.lineTo(0,-140);g.fill();g.restore()}R.dirs=R.dirs.filter(d=>d.t>0);
  // markers: objective, named friends, the boss
  if(R.marker){const[mx,mz]=R.marker,q=proj2([mx,(P.veh&&P.veh.kind==="plane"?0:floorAt(mx,mz,30))+2,mz]);const d=Math.round(hyp(mx-P.p[0],mz-P.p[2]));if(q){font(12);g.fillStyle="#ffd84a";g.beginPath();g.moveTo(q[0],q[1]-9);g.lineTo(q[0]+7,q[1]);g.lineTo(q[0],q[1]+9);g.lineTo(q[0]-7,q[1]);g.fill();txt(d+" m",q[0],q[1]+22,"#ffe9a0")}}
  if(R.step&&R.step.t==="interact"&&R.canUse){font(16);txt(L("Press E: ","Premi E: ")+R.obj,cx,cy+80,"#ffe9a0")}
  if(R.near&&!P.veh){font(15);txt(L(`Press E to swap for the ${N(WP[R.near.gun].n)}`,`Premi E per prendere ${N(WP[R.near.gun].n)}`),cx,cy+80,"#ffe9a0")}
  for(const e of ENTS){if(e.dead)continue;const t=ET[e.k];if(e.team==="al"&&e.k!=="ita"){const q=proj2([e.p[0],e.p[1]+2.15*e.sc,e.p[2]]);if(q){font(12);txt(N(t.n),q[0],q[1],"#9ff0a0")}}
    if(P.veh&&e.team==="en"&&(t.air||t.veh)){const q=proj2([e.p[0],e.p[1]+(t.air?0:2),e.p[2]]);if(q){const s=t.look==="bomber"||t.look==="core"?22:14;g.strokeStyle=e.k==="engine"||e.k==="core"&&!e.shield?"#ffd84a":"#ff5a4a";g.lineWidth=2;g.strokeRect(q[0]-s,q[1]-s,s*2,s*2);
      if(t.air&&P.veh.kind==="plane"&&e.fv){const d=hyp(e.p[0]-P.veh.p[0],e.p[1]-P.veh.p[1],e.p[2]-P.veh.p[2]),tt=d/430,l=proj2([e.p[0]+e.fv[0]*tt,e.p[1]+e.fv[1]*tt,e.p[2]+e.fv[2]*tt]);if(l&&d<500){g.beginPath();g.arc(l[0],l[1],5,0,TAU);g.stroke()}}}}}
  // the boss bar
  const boss=R.boss&&!R.boss.dead?R.boss:null;if(boss){const bw=Math.min(520,w*.6),f=boss.hp/boss.max;g.fillStyle="rgba(0,0,0,.55)";g.fillRect(cx-bw/2,58,bw,12);g.fillStyle=boss.shield?"#7aa0ff":"#e8402a";g.fillRect(cx-bw/2,58,bw*f,12);font(13);txt(N(ET[boss.k].n)+(boss.shield?L(" · shielded","· scudo"):""),cx,52)}
  // objective
  font(13,800);g.textAlign="left";const ttl=R.mode==="surv"?L("SURVIVAL","SOPRAVVIVENZA"):`${R.mi+1}. ${N(R.m.n).toUpperCase()}`;txt(ttl,18,26,"#ffcf3a","left");if(R.obj){font(15,700);txt("◆ "+R.obj,18,48,"#fff","left")}
  if(R.mode==="surv"){font(13);txt(L(`Best wave ${codS().best}`,`Ondata record ${codS().best}`),18,68,"#d8cfbd","left")}
  // crosshair, or the vehicle's sights
  const d=ws(curW());if(P.veh){g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();g.arc(cx,cy,P.veh.kind==="plane"?14:18,0,TAU);g.stroke();g.beginPath();g.moveTo(cx-30,cy);g.lineTo(cx-20,cy);g.moveTo(cx+20,cy);g.lineTo(cx+30,cy);g.stroke();
    if(P.veh.kind==="plane"){const q=proj2([P.veh.p[0]+P.veh.d[0]*200,P.veh.p[1]+P.veh.d[1]*200,P.veh.p[2]+P.veh.d[2]*200]);if(q){g.strokeStyle="#9ff0a0";g.beginPath();g.moveTo(q[0]-12,q[1]);g.lineTo(q[0]+12,q[1]);g.moveTo(q[0],q[1]-12);g.lineTo(q[0],q[1]+12);g.stroke()}}}
  else if(!P.dead){if(d.scope&&P.ads>.95){g.fillStyle="#000";g.beginPath();g.rect(0,0,w,h);g.arc(cx,cy,h*.42,0,TAU,true);g.fill();g.strokeStyle="#000";g.lineWidth=1.5;g.beginPath();g.moveTo(cx-h*.42,cy);g.lineTo(cx+h*.42,cy);g.moveTo(cx,cy-h*.42);g.lineTo(cx,cy+h*.42);g.stroke();g.fillStyle="#d8341e";g.beginPath();g.arc(cx,cy,2,0,TAU);g.fill()}
    else if(P.ads<.6&&P.spr<.5){const s=6+spread()*260;g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=2;g.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(cx+a*s,cy+b*s);g.lineTo(cx+a*(s+9),cy+b*(s+9))}g.stroke();if(d.laser){g.fillStyle="#ff2a1a";g.beginPath();g.arc(cx,cy,2.2,0,TAU);g.fill()}}
    else if(P.ads>=.6){if(d.optic==="rd"){g.fillStyle="#ff2a1a";g.beginPath();g.arc(cx,cy,2.6,0,TAU);g.fill()}else if(d.optic==="ho"){g.strokeStyle="rgba(255,60,40,.95)";g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,11,0,TAU);g.stroke();g.fillStyle="#ff2a1a";g.fillRect(cx-1.5,cy-1.5,3,3)}else{g.fillStyle="#fff";g.fillRect(cx-1.5,cy-1.5,3,3)}}}
  if(R.hm>0){R.hm-=dt;const k=R.hmK>0,c=k?"#ff3a2a":R.hmH>0?"#ffd84a":"#fff";g.strokeStyle=c;g.lineWidth=k?3:2;const a=8,b=16;g.beginPath();for(const[x,y]of[[1,1],[-1,1],[1,-1],[-1,-1]]){g.moveTo(cx+x*a,cy+y*a);g.lineTo(cx+x*b,cy+y*b)}g.stroke()}R.hmK=Math.max(0,R.hmK-dt);R.hmH=Math.max(0,R.hmH-dt);
  // ammo and health
  const tch=TCH.active;if(tch){g.save();g.translate(0,150-h)}font(13);if(P.veh){const v=P.veh;g.fillStyle="rgba(0,0,0,.45)";g.fillRect(w-250,h-74,232,56);txt(v.kind==="tank"?L("TANK","CARRO"):L("FIGHTER","CACCIA"),w-30,h-54,"#ffcf3a","right");
    g.fillStyle="#333";g.fillRect(w-240,h-42,212,10);g.fillStyle=v.hp/v.max>.35?"#5ad06a":"#ff5a4a";g.fillRect(w-240,h-42,212*v.hp/v.max,10);
    font(12);txt(v.kind==="tank"?(v.fireCd>0?L("Loading…","Carico…"):L("Cannon ready (left click) · machine gun (right click or Q)","Cannone pronto (sinistro) · mitragliatrice (destro o Q)")):`${Math.round(v.spd*3.6)} km/h · ${Math.round(v.p[1])} m · ${L("bombs: space","bombe: spazio")}`,w-30,h-22,"#d8cfbd","right")}
  else{const a=P.am[curW()];g.fillStyle="rgba(0,0,0,.4)";g.fillRect(w-230,h-86,212,70);font(30,800);txt(`${a.mag}`,w-110,h-40,a.mag<=d.mag*.25?"#ff5a4a":"#fff","right");font(15);txt(`/ ${a.res}`,w-104,h-40,"#d8cfbd","left");
    font(13);txt(N(d.n),w-30,h-24,"#ffcf3a","right");const na=Object.keys(d.att).length;if(na){font(10);txt("⚙".repeat(na),w-30,h-72,"#c8bca8","right")}txt(`🧄 ×${P.gren}`,w-216,h-24,"#fff","left");if(P.reloadT>0){font(14);txt(L("RELOADING","RICARICA"),cx,cy+54,"#ffe9a0")}else if(a.mag===0&&a.res===0){font(14);txt(L("OUT OF AMMO","MUNIZIONI FINITE"),cx,cy+54,"#ff5a4a")}else if(a.mag<=d.mag*.25){font(14);txt(L("Reload (R)","Ricarica (R)"),cx,cy+54,"#ffe9a0")}
    g.fillStyle="rgba(0,0,0,.4)";g.fillRect(18,h-34,180,14);g.fillStyle=P.hp>40?"#e8e0d0":"#ff5a4a";g.fillRect(20,h-32,176*P.hp/100,10)}
  if(tch)g.restore();
  // killstreaks
  let sx=cx-STK.length*58/2;for(const s of STK){const n=R.rew[s.k]||0,ready=n>0;g.fillStyle=ready?"rgba(255,200,60,.85)":"rgba(0,0,0,.35)";g.fillRect(sx,h-56,52,40);font(11,800);txt(s.key+(n>1?` ×${n}`:""),sx+26,h-40,ready?"#2a1a00":"#aaa");font(9);txt(N(s.n).split(" ")[0],sx+26,h-24,ready?"#2a1a00":"#888");sx+=58}
  font(12);txt(L(`Streak ${R.streak}`,`Serie ${R.streak}`),cx,h-64,"#d8cfbd");
  // kill feed and score
  font(13);let fy=tch?160:26;for(const f of R.feed){f.t-=dt;if(f.t>0){txt(f.txt,w-18,fy,`rgba(255,255,255,${Math.min(1,f.t)})`,"right");fy+=19}}R.feed=R.feed.filter(f=>f.t>0);
  font(12);txt(L(`Kills ${R.kills} · Score ${R.score}`,`Uccisioni ${R.kills} · Punti ${R.score}`),w-18,tch?h-40:h-96,"#d8cfbd","right");
  // the minimap
  const mmy=tch?130:h-214,mms=tch?Math.min(120,h-250):170;if(!(P.veh&&P.veh.kind==="plane"))minimap(g,18,mmy,mms);else radar(g,18,mmy,mms);
  // subtitles and toasts
  const s0=R.subs[0];if(s0){s0.t-=dt;font(17,600);const who=s0.who&&WHO[s0.who]?N(WHO[s0.who])+": ":"",line=who+s0.text;wrapTxt(g,line,cx,h-150,Math.min(760,w*.7),22,s0.who==="radio"?"#9ff0ff":s0.who&&s0.who!=="narr"?"#ffe9a0":"#e8e0d0");if(s0.t<=0)R.subs.shift()}
  if(R.toast){R.toast.t-=dt;font(16,700);txt(R.toast.text,cx,cy-90,"#ffcf3a");if(R.toast.t<=0)R.toast=null}
  if(R.pig>0){R.pig-=dt;font(12);txt("🐦 "+Math.ceil(R.pig)+"s",112,h-226,"#fff")}
  if(paused){g.fillStyle="rgba(0,0,0,.3)";g.fillRect(0,0,w,h)}}
function wrapTxt(g,t,x,y,mw,lh,c){const words=t.split(" ");let line="",lines=[];for(const wd of words){const tt=line?line+" "+wd:wd;if(g.measureText(tt).width>mw&&line){lines.push(line);line=wd}else line=tt}lines.push(line);
  g.fillStyle="rgba(0,0,0,.5)";const bh=lines.length*lh+14;g.fillRect(x-mw/2-14,y-lh,mw+28,bh);g.textAlign="center";lines.forEach((l,i)=>{g.fillStyle=c;g.fillText(l,x,y+i*lh)})}
function minimap(g,x,y,s){const sc=s/70,cx=x+s/2,cy=y+s/2;g.save();g.beginPath();g.rect(x,y,s,s);g.clip();g.fillStyle="rgba(10,14,20,.6)";g.fillRect(x,y,s,s);g.translate(cx,cy);g.rotate(-P.yaw);
  const pp=P.veh?P.veh.p:P.p;g.fillStyle="rgba(200,190,170,.5)";for(const b of W.boxes){if(b.y1<1.2||b.inv)continue;const bx_=(b.x0-pp[0])*sc,bz=(b.z0-pp[2])*sc;if(Math.abs(bx_)>s||Math.abs(bz)>s)continue;g.fillRect(bx_,bz,(b.x1-b.x0)*sc,(b.z1-b.z0)*sc)}
  for(const e of ENTS){if(e.dead||e.calm&&e.k!=="gia")continue;const ex=(e.p[0]-pp[0])*sc,ez=(e.p[2]-pp[2])*sc;if(Math.abs(ex)>s||Math.abs(ez)>s)continue;
    if(e.team==="al"){g.fillStyle="#5ad06a";g.fillRect(ex-2.5,ez-2.5,5,5)}else if(R.pig>0||ET[e.k].boss||ET[e.k].veh||(e.lastShot&&T-e.lastShot<1.5)||hyp(e.p[0]-pp[0],e.p[2]-pp[2])<10||(e.k!=="target"&&enemiesLeft()<=3)){g.fillStyle="#ff4a3a";g.beginPath();g.arc(ex,ez,ET[e.k].boss?5:3,0,TAU);g.fill()}}
  if(R.marker){const mx=(R.marker[0]-pp[0])*sc,mz=(R.marker[1]-pp[2])*sc,l=hyp(mx,mz),k=l>s*.45?s*.45/l:1;g.fillStyle="#ffd84a";g.fillRect(mx*k-4,mz*k-4,8,8)}
  g.restore();g.fillStyle="#fff";g.beginPath();g.moveTo(cx,cy-6);g.lineTo(cx+4,cy+4);g.lineTo(cx-4,cy+4);g.fill();g.strokeStyle="rgba(255,255,255,.3)";g.strokeRect(x,y,s,s)}
function radar(g,x,y,s){const cx=x+s/2,cy=y+s/2,sc=s/900;g.save();g.fillStyle="rgba(10,30,20,.6)";g.beginPath();g.arc(cx,cy,s/2,0,TAU);g.fill();g.clip();g.translate(cx,cy);g.rotate(-P.veh.yaw);const pp=P.veh.p;
  for(const e of ENTS){if(e.dead||e.team!=="en")continue;const ex=(e.p[0]-pp[0])*sc,ez=(e.p[2]-pp[2])*sc;g.fillStyle=e.k==="bomber"?"#ffb03a":ET[e.k].part?"#ffd84a":"#ff4a3a";g.fillRect(ex-3,ez-3,6,6)}
  if(R.ship&&!R.ship.done){g.fillStyle="#ffd84a";g.fillRect((R.ship.p[0]-pp[0])*sc-6,(R.ship.p[2]-pp[2])*sc-12,12,24)}if(W.vault){g.fillStyle="#5ad06a";g.fillRect((W.vault[0]-pp[0])*sc-4,(W.vault[1]-pp[2])*sc-4,8,8)}
  g.restore();g.fillStyle="#9ff0a0";g.beginPath();g.moveTo(cx,cy-7);g.lineTo(cx+5,cy+5);g.lineTo(cx-5,cy+5);g.fill()}
// ---------- the loop ----------
function step(dt){R.T+=dt;T+=0;for(let i=R.timers.length-1;i>=0;i--){const t=R.timers[i];t.t-=dt;if(t.t<=0){R.timers.splice(i,1);try{t.fn()}catch(e){console.error(e)}}}
  stepP(dt);for(const e of ENTS){if(e.falling){e.ft+=dt;e.p[0]=lerp(e.fp[0],5.5,Math.min(1,e.ft/.6));e.p[1]=e.ft<.6?e.fp[1]+Math.sin(e.ft/.6*Math.PI)*.8:e.fp[1]-(e.ft-.6)*(e.ft-.6)*12;e.yaw+=dt*3;if(e.ft>2)e.gone=1;continue}
    if(e.k==="target")continue;stepE(e,dt)}
  for(let i=ENTS.length-1;i>=0;i--){const e=ENTS[i];if(e.gone||(e.dead&&!ET[e.k].veh&&!ET[e.k].air&&e.deadT>16)||(e.dead&&ET[e.k].air&&(e.crashed||e.p[1]<-5)&&e.deadT>6)||(ET[e.k].part&&e.dead&&e.deadT>3))ENTS.splice(i,1)}
  stepShip(dt);for(const q of PROJ)if(q.home&&!P.dead){const c=chestOf(P),d=norm([c[0]-q.p[0],c[1]-q.p[1],c[2]-q.p[2]]),sp=hyp(...q.v);q.v=norm([q.v[0]/sp+d[0]*dt*1.2,q.v[1]/sp+d[1]*dt*1.2,q.v[2]/sp+d[2]*dt*1.2]).map(v=>v*sp)}
  stepProj(dt);stepParts(dt);if(R.mode==="story")stepMission(dt);else survStep(dt)}
let HALT=0;function frame(now){raf=0;if(!isOpen)return;if(HALT){raf=requestAnimationFrame(frame);return}const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;T+=dt;
  try{if(st==="cut")stepCut(dt);else{if(st==="play"&&!paused&&R){step(dt);gqWatch(dt)}if(gl&&R&&W&&st!=="menu")render(dt);hudDraw(dt)}}catch(err){console.error(err)}raf=requestAnimationFrame(frame)}
// ---------- menus ----------
const uiEl=()=>$("codui");
function ui(html){const e=uiEl();e.innerHTML=html;e.className="dcui on"+(st==="menu"||st==="load"?" poster":"")}
function hideUI(){const e=uiEl();e.className="dcui";e.innerHTML=""}
function menu(){st="menu";R=null;P=null;clearAll();unlock();engine(null);song(true,0);const z=codS();
  if(!PCOK){ui(`<div class="dcp menu codp"><h2>Call of <i>Dueck</i></h2><p>${L("Call of Dueck is a full 3D shooter and needs a computer with a mouse and keyboard.","Call of Dueck è uno sparatutto 3D completo e serve un computer con mouse e tastiera.")}</p><div class="dcbtns"><button data-act="back">← ${L("Back to the games","Torna ai giochi")}</button></div></div>`);return}
  ui(`<div class="dcp menu codp"><h2>Call of <i>Dueck</i></h2><p class="codsub">${L("The Last Recipe","L'Ultima Ricetta")}</p>
   <div class="dcbtns"><button class="big" data-act="story" data-go=1>${L("Story","Storia")} <small>${Math.min(11,Object.keys(z.done).length)}/11</small></button><button data-act="surv">${L("Survival","Sopravvivenza")} · ${L("best wave","ondata record")} ${z.best}</button>
   <button data-act="load">${L("Loadout","Equipaggiamento")}</button><button data-act="set">${L("Settings","Impostazioni")}</button></div>
   <ul class="nskeys nsrk"><li><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> ${L("move","muoviti")} · ${L("mouse: look","mouse: guarda")}</li><li>${L("Left click: shoot · right click or hold Q: aim","Sinistro: spara · destro o tieni Q: mira")}</li><li><kbd>R</kbd> ${L("reload","ricarica")} · <kbd>1</kbd><kbd>2</kbd> ${L("guns","armi")} · <kbd>G</kbd> ${L("garlic bomb","bomba all'aglio")}</li><li><kbd>Shift</kbd> ${L("sprint","scatto")} · <kbd>C</kbd> ${L("crouch","accovacciati")} · <kbd>Space</kbd> ${L("jump","salta")}</li><li><kbd>V</kbd> ${L("melee","corpo a corpo")} · <kbd>E</kbd> ${L("use","usa")}</li><li><kbd>4</kbd><kbd>5</kbd><kbd>6</kbd> ${L("killstreaks","serie")} · <kbd>Esc</kbd> ${L("pause","pausa")}</li></ul>
   <div class="dcbtns"><button data-act="back">← ${L("Back to the games","Torna ai giochi")}</button></div><p class="dchint">${L(`Kills ${fmt(z.kills)} · headshots ${fmt(z.heads)} · earned ${fmt(z.earned)} Duecks`,`Uccisioni ${fmt(z.kills)} · colpi alla testa ${fmt(z.heads)} · guadagnati ${fmt(z.earned)} Dueck`)}</p></div>`)}
function storyMenu(){const z=codS();ui(`<div class="dcp menu codp wide2"><h2>${L("The Last Recipe","L'Ultima Ricetta")}</h2><div class="nsrlv codlv">${MIS.map((m,i)=>`<button data-mi="${i}" ${i+1>z.un?"disabled":""}${i+1===z.un?" data-go=1":""}><b>${i+1}. ${N(m.n)}${z.done[i]?" ✓":i+1>z.un?" 🔒":""}</b><small>${i===10?L("Tanks, planes and the whole French army","Carri, aerei e tutto l'esercito francese"):N(MIS_SUB[i])}</small><em>${fmt(payOf(3000*(i+1),700*(i+1))*(z.done[i]?.35:1))}</em></button>`).join("")}</div>
  <div class="dcbtns"><button data-act="menu">← ${L("Back","Indietro")}</button></div></div>`)}
const MIS_SUB=[["Nonna's lesson","La lezione della Nonna"],["Partners","Soci"],["Find Gia","Trova Gia"],["Basil and canals","Basilico e canali"],["Sofia","Sofia"],["The river","Il fiume"],["Calling home","Chiamare casa"],["The gate","Il cancello"],["The truth","La verità"],["The promise","La promessa"],[]];
function loadMenu(){const z=codS(),gun=(k,slot)=>{const d=WP[k],n=gunKills(k),na=Object.keys(attOf(k)).length;return`<button data-gun="${k}" data-slot="${slot}" class="${z.load[slot]===k?"on":""}"><b>${N(d.n)}</b><small>${L("dmg","danno")} ${d.d}${d.p>1?"×"+d.p:""} · ${d.rpm} rpm · ${d.mag}${d.burst?" · "+L("burst","raffica"):""}${d.spin?" · "+L("spins up","si avvia"):""}</small><small>${n} ${L("kills","uccisioni")}${na?" · ⚙ "+na:""}</small></button>`};
  ui(`<div class="dcp menu codp wide2"><h2>${L("Loadout","Equipaggiamento")}</h2><h3>${L("Main gun","Arma principale")}</h3><div class="codguns">${PRIM.map(k=>gun(k,0)).join("")}</div><h3>${L("Second gun","Arma secondaria")}</h3><div class="codguns">${SEC.map(k=>gun(k,1)).join("")}</div>
  <div class="dcbtns codcust">${z.load.map(k=>`<button data-cust="${k}">⚙ ${L("Customize","Personalizza")} ${N(WP[k].n)}</button>`).join("")}</div>
  <p class="dchint">${L("Kills with a gun unlock its attachments and camos. Enemies sometimes drop guns, ammo and garlic bombs. Some missions hand you their own gear.","Le uccisioni con un'arma sbloccano i suoi accessori e mimetiche. I nemici a volte lasciano armi, munizioni e bombe all'aglio. Alcune missioni ti danno il loro equipaggiamento.")}</p><div class="dcbtns"><button data-act="menu" data-go=1>← ${L("Done","Fatto")}</button></div></div>`)}
// the gunsmith: attachments and camo for one gun
let gunW="tb";
function gunMenu(w){gunW=w;WSC={};const z=codS(),b=WP[w],d=ws(w),n=gunKills(w),at=attOf(w),ci=z.camo[w]|0;
  const bar=(lab,v,v0)=>{v=cl(v,.03,1);v0=cl(v0,.03,1);return`<div class="codbar"><span>${lab}</span><i><b style="width:${Math.round(Math.min(v,v0)*100)}%"></b>${v>v0+.005?`<em class="up" style="left:${Math.round(v0*100)}%;width:${Math.round((v-v0)*100)}%"></em>`:v0>v+.005?`<em class="dn" style="left:${Math.round(v*100)}%;width:${Math.round((v0-v)*100)}%"></em>`:""}</i></div>`};
  const sc=q=>[q.d*q.p*(q.burst?1.3:1)/(b.boom?420:140),q.rpm/1500,1-Math.sqrt(q.as/.08),1-q.hs/.13,1-q.rc/.13,Math.min(1,.5*q.adsS*q.slow*(q.scope?.8:1))],s1=sc(d),s0=sc(Object.assign({},b,{adsS:1,slow:b.slow||1}));
  const LB=[L("Damage","Danno"),L("Fire rate","Cadenza"),L("Accuracy","Precisione"),L("Hip fire","Dall'anca"),L("Control","Controllo"),L("Handling","Maneggevolezza")];
  const slots=b.boom?`<p class="dchint">${L("Launchers can't take attachments, but they can wear a camo.","I lanciatori non prendono accessori, ma possono avere una mimetica.")}</p>`:SLOTS.map(([s,nm])=>`<h3>${N(nm)}</h3><div class="codguns codatt"><button data-att="${s}:" class="${!at[s]?"on":""}"><b>${L("None","Nessuno")}</b><small>${s==="o"&&b.scope?L("Its own sniper scope","Il suo mirino da cecchino"):L("Nothing on","Niente")}</small></button>${Object.keys(ATT).filter(k=>ATT[k].s===s).map(k=>{const A=ATT[k],lock=n<A.u;
    return`<button data-att="${s}:${k}" class="${at[s]===k?"on":""}" ${lock?"disabled":""}><b>${lock?"🔒 ":""}${N(A.n)}</b><small>${lock?L(`${A.u} kills with this gun (${n}/${A.u})`,`${A.u} uccisioni con quest'arma (${n}/${A.u})`):N(A.ds)}</small></button>`}).join("")}</div>`).join("");
  const camo=`<h3>${L("Camo","Mimetica")}</h3><div class="codcamo">${CAMO.map((cm,i)=>{const lock=n<cm[1];return`<button data-camo="${i}" class="${ci===i?"on":""}" ${lock?"disabled":""}><i style="background:${cm[3]||rgbOf(cm[2])}"></i><small>${lock?`🔒 ${cm[1]}`:N(cm[0])}</small></button>`}).join("")}</div>`;
  ui(`<div class="dcp menu codp wide2"><h2>${N(b.n)}</h2><p class="codsub">${L("Gunsmith","Armaiolo")} · ${n} ${L("kills","uccisioni")}</p><div class="codbars">${LB.map((l,i)=>bar(l,s1[i],s0[i])).join("")}</div>
  <p class="dchint">${d.mag} ${L("rounds","colpi")} · ${L("reload","ricarica")} ${d.rl.toFixed(1)}s · ${d.rpm} rpm${d.burst?` · ${L("3-round burst","raffica da 3")}`:""}${d.spin?` · ${L("spins up before it fires","si avvia prima di sparare")}`:""}${d.quiet?` · ${L("suppressed","silenziato")}`:""}</p>
  <div class="codlv">${slots}${camo}</div><div class="dcbtns"><button data-act="load">← ${L("Loadout","Equipaggiamento")}</button></div></div>`)}
function setMenu(){const z=codS(),sa=[L("Confetti (no sauce)","Coriandoli (niente sugo)"),L("Light sauce","Sugo leggero"),L("Full sauce","Sugo pieno")],df=[L("Recruit","Recluta"),L("Regular","Normale"),L("Veteran","Veterano")];
  ui(`<div class="dcp menu codp"><h2>${L("Settings","Impostazioni")}</h2><h3>${L("Sauce","Sugo")}</h3><div class="dcbtns">${sa.map((t,i)=>`<button data-sauce="${i}" class="${z.sauce===i?"on":""}">${t}</button>`).join("")}</div>
  <h3>${L("Difficulty","Difficoltà")}</h3><div class="dcbtns">${df.map((t,i)=>`<button data-diff="${i}" class="${(z.diff==null?1:z.diff)===i?"on":""}">${t}</button>`).join("")}</div>
  <h3>${L("Graphics","Grafica")}</h3><div class="dcbtns">${QN.map((t,i)=>`<button data-gq="${i}" class="${GQ()===i?"on":""}">${N(t)}</button>`).join("")}</div><p class="dchint">${L("Fast suits school laptops. Ultra adds sharper shadows and full resolution.","Veloce va bene per i portatili della scuola. Ultra aggiunge ombre più nitide e piena risoluzione.")}</p>
  <h3>${L("Mouse speed","Velocità mouse")} <small>${z.sens.toFixed(1)}×</small></h3><div class="dcbtns"><button data-sens="-1">−</button><button data-sens="1">+</button></div><div class="dcbtns"><button data-act="menu" data-go=1>← ${L("Done","Fatto")}</button></div></div>`)}
function startMission(i){if(!initGL()){menu();return}hideUI();song(false);const m=MIS[i];newRun("story",i);st="play";const go=()=>{st="play";lock()};if(m.pre){st="cut";playCut(m.pre,go)}else go()}
function pause(){if(st!=="play"||paused)return;paused=true;K={};MB=[0,0];unlock();ui(`<div class="dcp menu codp"><h2>${L("Paused","Pausa")}</h2><p>${R.obj||""}</p>
  <div class="dcbtns"><button class="big" data-act="resume" data-go=1>${L("Resume","Riprendi")}</button>${R.mode==="story"?`<button data-act="retry">${L("Restart checkpoint","Ricomincia dal checkpoint")}</button>`:""}<button class="red" data-act="quit">${L("Quit to the menu","Esci al menu")}</button></div></div>`)}
function resume(){if(!paused)return;paused=false;hideUI();lock();lastF=0}
function deadScreen(msg){ui(`<div class="dcp menu codp dead"><h2>${L("You went down","Sei a terra")}</h2><p>${msg||pick([L("Use cover. Crouching (C) makes you harder to hit.","Usa i ripari. Accovacciato (C) sei più difficile da colpire."),L("Your health comes back if you stay out of fire for a few seconds.","La salute torna se resti fuori dal fuoco per qualche secondo."),L("Headshots do more than double damage.","I colpi alla testa fanno più del doppio dei danni."),L("Garlic bombs (G) clear out groups behind cover.","Le bombe all'aglio (G) ripuliscono i gruppi dietro i ripari.")])}</p>
  <div class="dcbtns"><button class="big" data-act="retry" data-go=1>${L("Try again from the checkpoint","Riprova dal checkpoint")}</button><button data-act="quit">${L("Quit to the menu","Esci al menu")}</button></div></div>`)}
function doneScreen(pay,first){const i=R.mi,z=codS();st="won";if(typeof coinRain==="function")try{coinRain()}catch(e){}SND.streak();
  ui(`<div class="dcp menu codp"><h2>${L("Mission complete","Missione compiuta")}</h2><p>${i+1}. ${N(MIS[i].n)} · ${L(`${R.kills} kills`,`${R.kills} uccisioni`)}</p><div class="pzbig">+${fmt(pay)}<small>Duecks${first?"":" · "+L("replay","rigiocata")}</small></div>
  ${i===9&&first?`<p>${L("The story is over. But two years later, the French army comes over the Alps for the recipe...","La storia è finita. Ma due anni dopo, l'esercito francese scende dalle Alpi per la ricetta...")}</p>`:""}${i===10?`<p>${L("Thank you for playing Call of Dueck. Feed people.","Grazie per aver giocato a Call of Dueck. Dai da mangiare alla gente.")}</p>`:""}
  <div class="dcbtns">${i<10?`<button class="big" data-mi="${i+1}" data-go=1>${L("Next","Avanti")}: ${N(MIS[i+1].n)}</button>`:""}<button data-act="story">${L("All missions","Tutte le missioni")}</button><button data-act="menu">${L("Menu","Menu")}</button></div></div>`)}
function survEnd(){const z=codS();ui(`<div class="dcp menu codp dead"><h2>${L("Overrun","Sopraffatto")}</h2><p>${L(`You reached wave ${R.wave}.`,`Sei arrivato all'ondata ${R.wave}.`)} ${R.wave>=z.best&&R.wave>0?L("New best!","Nuovo record!"):L(`Best: wave ${z.best}`,`Record: ondata ${z.best}`)}</p><div class="pzbig">+${fmt(R.paid||0)}<small>Duecks</small></div>
  <div class="dcbtns"><button class="big" data-act="surv" data-go=1>${L("Play again","Gioca ancora")}</button><button data-act="menu">${L("Menu","Menu")}</button></div></div>`)}
// ---------- input ----------
let lockT=0;function lock(){try{const r=cv.requestPointerLock&&cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function unlock(){try{if(document.pointerLockElement===cv)document.exitPointerLock()}catch(e){}}
addEventListener("keydown",e=>{if(!isOpen||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.stopPropagation();const k=e.key.toLowerCase();
  if(st==="cut"){e.preventDefault();if(k==="escape")cutNext(true);else if(k===" "||k==="enter")cutNext();return}
  if(k==="escape"){e.preventDefault();if(st==="play"){if(paused)resume();else pause()}else if(st==="menu")close(true);return}
  if(st!=="play"||paused){if((k==="enter"||k===" ")&&!e.target.closest("button")){const b=uiEl().querySelector("[data-go]");if(b){e.preventDefault();b.click()}}return}
  if([" ","tab","arrowup","arrowdown"].includes(k))e.preventDefault();K[k]=true;K.shift=e.shiftKey;if(e.repeat)return;if(P.veh)return;
  if(k==="r")reload();else if(k==="1")swapTo(0);else if(k==="2")swapTo(1);else if(k==="g")throwGren();else if(k==="v")melee();else if(k==="c"||k==="control")P.crouch=P.crouch?0:1;
  else if(k==="e"){if(R.near)swapGun(R.near);else R.used=1}else if(k==="4")useStreak("pig");else if(k==="5")useStreak("pz");else if(k==="6")useStreak("mm");},true);
addEventListener("keyup",e=>{if(!isOpen)return;const k=e.key.toLowerCase();K[k]=false;K.shift=e.shiftKey},true);
addEventListener("blur",()=>{K={};MB=[0,0];if(isOpen&&st==="play")pause()});
document.addEventListener("pointerlockchange",()=>{const was=locked;locked=document.pointerLockElement===cv;if(locked&&!was)lockT=performance.now();if(was&&!locked&&isOpen&&st==="play")pause()});
addEventListener("mousemove",e=>{if(!isOpen||st!=="play"||paused||!P)return;let mx=0,my=0;if(locked){if(performance.now()-lockT<150)return;mx=e.movementX;my=e.movementY;if(Math.abs(mx)>350||Math.abs(my)>350)return}else if(drag){mx=e.clientX-drag[0];my=e.clientY-drag[1];drag=[e.clientX,e.clientY]}else return;
  tlook(mx,my)});
function tlook(mx,my){if(!P)return;const s=.0022*codS().sens*(P.veh?1:lerp(1,ws(curW()).scope?.25:.6,P.ads));P.yaw+=mx*s;P.pitch=cl(P.pitch-my*s,-1.45,1.45);swX=cl(swX+mx,-60,60);swY=cl(swY+my,-60,60)}
function tcfg(){const ok=()=>P&&!P.veh,rw=k=>()=>R&&R.rew&&R.rew[k]>0&&ok();return{host:$("codw"),active:()=>isOpen&&st==="play"&&!paused&&!!P,look:tlook,ls:1.5,btns:[
  {l:"<b>🔥</b>",big:1,r:26,b:40,hold:1,look:1,fn:v=>{MB[0]=v?1:0}},
  {l:"<b>◎</b><small>"+L("AIM","MIRA")+"</small>",tog:1,r:124,b:20,fn:v=>{MB[1]=v?1:0},show:ok},
  {l:"<b>⤒</b><small>"+L("JUMP","SALTA")+"</small>",k:" ",r:118,b:92},
  {l:"<b>↻</b><small>"+L("RELOAD","RICARICA")+"</small>",k:"r",r:34,b:136,show:ok},
  {l:"<b>⇩</b><small>"+L("CROUCH","GIÙ")+"</small>",k:"c",r:194,b:30,show:ok},
  {l:"<b>💣</b>",k:"g",sm:1,r:196,b:104,show:ok},
  {l:"<b>👊</b>",k:"v",sm:1,r:110,b:164,show:ok},
  {l:"<b>⇄</b>",sm:1,r:160,b:150,fn:v=>{if(v&&ok())swapTo(1-P.wi)},show:ok},
  {l:"<b>E</b>",sm:1,r:244,b:96,k:"e",show:ok},
  {l:"<b>4</b>",sm:1,c:-58,b:14,k:"4",show:rw("pig")},{l:"<b>5</b>",sm:1,c:0,b:14,k:"5",show:rw("pz")},{l:"<b>6</b>",sm:1,c:58,b:14,k:"6",show:rw("mm")},
  {l:"<b>❚❚</b>",sm:1,r:10,t:10,k:"escape"}]}}
function initInput(){if(initInput.done)return;initInput.done=1;
  cv.addEventListener("mousedown",e=>{if(st!=="play"||paused)return;if(!locked){lock();drag=[e.clientX,e.clientY]}MB[e.button===2?1:0]=1;e.preventDefault()});addEventListener("mouseup",e=>{if(!isOpen)return;MB[e.button===2?1:0]=0;drag=null});
  cv.addEventListener("contextmenu",e=>e.preventDefault());cv.addEventListener("wheel",e=>{if(st==="play"&&P&&!P.veh)swapTo(1-P.wi)},{passive:true});
  $("codcut").addEventListener("click",e=>{if(e.target.closest("[data-skip]"))cutNext(true);else cutNext()});
  uiEl().addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;SND.click();const z=codS();
    if(b.dataset.mi){startMission(+b.dataset.mi);return}if(b.dataset.gun){z.load[+b.dataset.slot]=b.dataset.gun;loadMenu();return}if(b.dataset.cust){gunMenu(b.dataset.cust);return}
    if(b.dataset.att!=null){const[s,k]=b.dataset.att.split(":"),a=z.att[gunW]=Object.assign({},z.att[gunW]);if(k)a[s]=k;else delete a[s];save();gunMenu(gunW);return}
    if(b.dataset.camo!=null){z.camo[gunW]=+b.dataset.camo;save();gunMenu(gunW);return}if(b.dataset.sauce){z.sauce=+b.dataset.sauce;setMenu();return}if(b.dataset.diff){z.diff=+b.dataset.diff;setMenu();return}if(b.dataset.gq){z.gq=+b.dataset.gq;gqAuto=true;setMenu();return}
    if(b.dataset.sens){z.sens=cl(z.sens+(+b.dataset.sens)*.1,.3,3);setMenu();return}
    const a=b.dataset.act;if(a==="back")close(true);else if(a==="story")storyMenu();else if(a==="surv"){if(initGL()){hideUI();song(false);startSurv()}}else if(a==="load")loadMenu();else if(a==="set")setMenu();else if(a==="menu")menu();
    else if(a==="resume")resume();else if(a==="retry")retry();else if(a==="quit"){paused=false;menu()}})}
let from="games";
function open(){closeAllWins();isOpen=true;$("codw").hidden=false;hideTip();cv=$("codgl");hud=$("codhud");hg=hud.getContext("2d");initInput();if(PCOK)initGL();menu();if(PCOK)TCH.attach(tcfg());lastF=0;if(!raf)raf=requestAnimationFrame(frame)}
function close(back){TCH.detach();unlock();engine(null);song(false);isOpen=false;paused=false;$("codw").hidden=true;$("codcut").hidden=true;CUT=null;hideUI();st="menu";R=null;P=null;clearAll();K={};MB=[0,0];if(typeof save==="function")save(true);if(back&&typeof openGames==="function")openGames()}
// ---------- the games room card ----------
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height,sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,"#2a2a6a");sk.addColorStop(.7,"#ff8a5a");sk.addColorStop(1,"#3a2418");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#1c1412";for(let i=0;i<8;i++){const hh=h*(.25+((i*37)%5)*.07);g.fillRect(i*w/7-10,h*.78-hh,w/7+6,hh)}g.fillStyle="#ffcf7a";for(let i=0;i<14;i++)g.fillRect((i*53)%w,h*.5+(i*29)%40,6,8);
  g.fillStyle="#2a1a12";g.fillRect(0,h*.78,w,h*.22);g.strokeStyle="rgba(255,200,90,.9)";g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.moveTo(w*.62,h*.56);g.lineTo(w*(.15+i*.08),h*(.35+i*.06));g.stroke()}
  const f=(x,s,c,hat)=>{g.fillStyle=c;g.fillRect(x-9*s,h*.78-80*s,18*s,44*s);g.fillRect(x-7*s,h*.78-36*s,6*s,36*s);g.fillRect(x+1*s,h*.78-36*s,6*s,36*s);g.fillStyle="#f0c8a8";g.beginPath();g.arc(x,h*.78-90*s,10*s,0,TAU);g.fill();g.fillStyle=hat;g.fillRect(x-11*s,h*.78-100*s,22*s,6*s);g.fillStyle="#222";g.fillRect(x-24*s,h*.78-66*s,26*s,5*s)};
  f(w*.66,1.2,"#c9252b","#c9252b");f(w*.8,1,"#3a8a4a","#2a5a30");g.fillStyle="#9a0806";g.beginPath();g.ellipse(w*.25,h*.86,40,7,0,0,TAU);g.fill();
  g.fillStyle="#fff";g.font="900 26px 'DM Sans',sans-serif";g.textAlign="left";g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.5)";g.strokeText("CALL OF DUECK",14,34);g.fillText("CALL OF DUECK",14,34)}
const stats=()=>codS();
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"cod",cv:()=>cv,ready:warmOK,
 pre(){$("codw").hidden=false;cv=$("codgl");hideUI();warm()},
 load(){hud=$("codhud");hg=hud.getContext("2d");if(!initGL())return false;const m=S.mute;S.mute=true;newRun("story",2);R.step={t:"none"};R.subs=[];R.marker=null;ENTS.length=0;const E=[["bot",-6,-9],["bot",3,-12],["heavy",-1,-14],["bot",8,-8],["rusher",-9,-13],["bot",0,-17],["heavy",7,-15],["bot",-12,-7],["bot",12,-12],["rusher",4,-19]];for(const[k,x,z]of E)spawnE(k,x,z,"en",{react:0});
  for(const[k,x,z]of[["luca",-4,7],["ita",4,8],["ita",-9,9],["ita",9,7],["ita",0,11]])spawnE(k,x,z,"al",{hp:9999,max:9999});P.p=[1.5,P.p[1],10];S.mute=m},
 shot(i){film.b=0;R.cut3=null;P.ads=0;MB[0]=false;for(const e of ENTS)if(e.team==="en"&&!e.dead){e.hp=e.max}let n=ENTS.filter(e=>e.team==="en"&&!e.dead).length;for(;n<9;n++)spawnE(n%3?"bot":"heavy",rr(-9,9),rr(-15,-7),"en",{react:0});P.wi=i===1?0:P.wi;P.p=i===1?[1.2,P.p[1],7.4]:[24,P.p[1],24]},
 run(dt,i,q){P.hp=100;P.inv=1;R.subs=[];R.dirs=[];R.hurtFlash=0;const en=ENTS.filter(e=>e.team==="en"&&!e.dead);
  if(i===0)R.cut3={eye:[lerp(-13,-3,q),lerp(.7,1.5,q),lerp(15,10.5,q)],at:[lerp(-2,1,q),1.6,-8]};
  if(i===1){const e=en.sort((a,b)=>hyp(a.p[0]-P.p[0],a.p[2]-P.p[2])-hyp(b.p[0]-P.p[0],b.p[2]-P.p[2]))[0];if(e){const c=[e.p[0],e.p[1]+1.25,e.p[2]],dx=c[0]-P.p[0],dy=c[1]-P.p[1]-eyeH(),dz=c[2]-P.p[2],y=Math.atan2(dx,-dz),pt=Math.atan2(dy,Math.hypot(dx,dz));P.yaw+=Math.atan2(Math.sin(y-P.yaw),Math.cos(y-P.yaw))*Math.min(1,dt*11);P.pitch+=(pt-P.pitch)*Math.min(1,dt*11);MB[0]=q>.08;P.ads=lerp(P.ads,.75,dt*6)}const w=curW();if(P.am[w]){for(const k in P.am[w])if(typeof P.am[w][k]==="number")P.am[w][k]=Math.max(P.am[w][k],30)}P.reloadT=0}
  if(i===2){const a=-.9+q*1.1;R.cut3={eye:[Math.sin(a)*11,lerp(.9,3.4,q),-9+Math.cos(a)*11],at:[0,1.4,-10]};if(q>.22&&film.b<1){film.b=1;boom([-3,.6,-10],6,60,"al",null)}if(q>.48&&film.b<2){film.b=2;boom([4,.6,-12],7,900,"al",null)}if(q>.7&&film.b<3){film.b=3;boom([0,.6,-15],8,900,"al",null)}}
  if(i===3){const a=T*.12;R.cut3={eye:[Math.sin(a)*17,4.2,Math.cos(a)*17],at:[0,3.2,-4]}}
  T+=dt;step(dt);render(dt)},
 off(){R=null;P=null;clearAll();K={};MB=[0,0];st="menu";engine(null);$("codw").hidden=true}};
return{film,open,warm,close:()=>close(false),get isOpen(){return isOpen},mini,stats,pcok:PCOK,_dbg:()=>({get R(){return R},get P(){return P},ENTS,PROJ,get W(){return W},get st(){return st},set st(v){st=v},startMission,startSurv,nextStep,missionDone,K,MB,step,render,fire,retry,MIS,get CUT(){return CUT},cutNext,hurtE,killE,unpause(){paused=false;hideUI()},halt(v){HALT=v},playCut,stepCut,los,rayBoxes,reload,throwGren,melee,useStreak,swapTo,ET,enemiesLeft,chestOf,floorAt,get PICK(){return PICK},snap(n=1){for(let i=0;i<n;i++){if(st==="play"&&R)step(1/60);render(1/60)}hudDraw(0);const c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;const g=c.getContext("2d");g.drawImage(cv,0,0);g.drawImage(hud,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.9)}})}})();