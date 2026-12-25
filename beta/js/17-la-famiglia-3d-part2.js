
// ===== /La Famiglia 3D =====
// ===== Helen Keller Simulator: a black screen. Time only counts while you're looking at it (tab visible and focused) =====
const LO=(()=>{let isOpen=false,raf=0,last=0,hideT=0,saveT=0;
const loS=()=>{if(!S.dark||typeof S.dark!=="object"||Array.isArray(S.dark))S.dark={};const z=S.dark;z.t=+z.t||0;if(!(z.t>=0)||!isFinite(z.t))z.t=0;return z};
const looking=()=>!document.hidden&&document.hasFocus();
function tick(now){raf=requestAnimationFrame(tick);const dt=last?Math.min(.5,(now-last)/1000):0;last=now;if(looking()&&!watching){loS().t+=dt;saveT+=dt;if(saveT>30){saveT=0;if(typeof save==="function")save(true)}}}
function peek(){const x=$("lox"),q=$("loq");if(!x)return;x.style.opacity=q.style.opacity=".35";clearTimeout(hideT);hideT=setTimeout(()=>{x.style.opacity=q.style.opacity="0"},1800)}
// Q: think, then a random documentary plays right here (20% each: the Jupiter 2011 Incident, Helen Keller, 9/11, Hitler, the Holocaust).
// Hand-picked videos from museums, broadcasters and history channels; all allow embedding. One that won't play is skipped.
const DOCS=[[20,"The Jupiter 2011 Incident",[["opHe7ElRcI8","The Jupiter 2011 Incident (AI Shenanigans)"]]],
  [20,"Helen Keller",[["aTJv0DoIgY8","The Extraordinary Life of Helen Keller (Smithsonian Channel)"],["oxiJ02-hpZY","Helen Keller: Mini Bio (Biography)"],["ERbcoJ5V8Ow","Helen Keller Was Really a Radical Activist (TIME)"],["OZfDV6-3qA4","Helen Keller: Beating Incredible Odds (Biographics)"],["mcOvFAYyMpE","How Anne Sullivan Taught Helen Keller to Communicate"],["XdTUSignq7Y","Helen Keller & Anne Sullivan, 1928 newsreel"],["0QODz_xciKY","Helen Keller in Her Story (1954), part 1"],["AC9U2FDG5Ls","Shining Soul: Helen Keller's Spiritual Life & Legacy"]]],
  [20,"9/11",[["ppUSZlntc7M","9/11: The Day That Changed the World (DW Documentary)"],["5Za31pEeM6Q","Minute-by-Minute: 9/11 As It Happened (Timeline)"],["yqAvSp9xC9c","Remembering 9/11: 25 Years Later (National Geographic)"],["6fXtYh_JBm0","9/11 Interview with George W. Bush (National Geographic)"],["TPhNgRdp5lc","Deadliest Day: The 9/11 Timeline (Absolute History)"]]],
  [20,"Adolf Hitler",[["tdS9s_Y_GdQ","5 Reasons Why Hitler Gained Absolute Power (DW History)"],["fDWYc8vTvEw","Hitler's Reich: Diaries of Supporters, Opponents and Victims (DW)"],["2QSXKDCFh7o","The Death of Adolf Hitler (DW Documentary)"],["oenHZd8H0XA","The Rise of Adolf Hitler: Germany's Fatal Attraction"],["vztzbUMpF0Q","The Rise and Fall of Adolf Hitler (Timeline)"]]],
  [20,"the Holocaust",[["1tT_LBlAsuc","Daniel's Story: A Boy's Life During the Holocaust (USHMM)"],["8gZN6JrAXQY","Three Survivors Remember Auschwitz, 80 Years Later (USHMM)"],["ciBQFItYc7E","A Holocaust Survivor Tells Her Story (DW Documentary)"],["W9Rp38NsnzU","Stories of Rescue (USHMM)"],["TmCOs0KrobI","Gerda Weissmann Klein on Surviving the Holocaust (USHMM)"],["Pm-iWzUNhik","Stories from the Holocaust (60 Minutes)"],["Q_sHed3k8gM","Auschwitz: The Forgotten Evidence"]]]];
let thinking=false,thinkT=0,watching=false,lastVid="",ytp=null,ytLoad=null,fails=0;
function pickDoc(){let r=Math.random()*100;for(const d of DOCS){if((r-=d[0])<0)return d}return DOCS[0]}
function pickVid(){const d=pickDoc();let l=d[2].filter(v=>v[0]!==lastVid);if(!l.length)l=d[2];const v=l[Math.floor(Math.random()*l.length)];lastVid=v[0];return[d,v]}
function ytApi(){if(window.YT&&YT.Player)return Promise.resolve(true);if(ytLoad)return ytLoad;
  ytLoad=new Promise(res=>{const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{if(typeof prev==="function")try{prev()}catch(e){}res(true)};
    const sc=document.createElement("script");sc.src="https://www.youtube.com/iframe_api";sc.onerror=()=>{ytLoad=null;res(false)};document.head.appendChild(sc);setTimeout(()=>res(!!(window.YT&&YT.Player)),8000)});return ytLoad}
function stopVid(){if(ytp){try{ytp.destroy()}catch(e){}ytp=null}const h=$("lovp");if(h)h.innerHTML=""}
async function play(){const[d,v]=pickVid(),box=$("lov");stopVid();watching=true;box.hidden=false;$("lot").style.opacity="0";
  $("lovt").textContent=d[1]+" · "+v[1];const h=$("lovp"),el=document.createElement("div");el.style.cssText="width:100%;height:100%";h.appendChild(el);
  const ok=await ytApi();if(!watching||!el.isConnected)return;
  if(ok){ytp=new YT.Player(el,{width:"100%",height:"100%",videoId:v[0],host:"https://www.youtube-nocookie.com",playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1},
      events:{onReady:e=>{fails=0;try{e.target.playVideo()}catch(x){}},onError:()=>{if(!watching)return;if(++fails<4)play();else{fails=0;$("lovt").textContent=L("That video won't play here. Press Q for another.","Questo video non parte qui. Premi Q per un altro.")}}}})}
  else{const f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+v[0]+"?autoplay=1&rel=0&playsinline=1";f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.style.cssText="border:0;width:100%;height:100%";el.replaceWith(f)}}
function endVid(){if(!watching)return;watching=false;stopVid();$("lov").hidden=true;last=0}
function think(){if(!isOpen||thinking)return;if(watching)endVid();thinking=true;const t=$("lot");t.textContent=L("thinking…","sto pensando…");t.style.opacity=".55";
  clearTimeout(thinkT);thinkT=setTimeout(()=>{thinking=false;if(isOpen)play()},2200)}
function key(e){if(!isOpen)return;if(e.key==="Escape"){e.preventDefault();e.stopPropagation();if(watching||thinking){thinking=false;clearTimeout(thinkT);$("lot").style.opacity="0";endVid()}else close(true)}else if((e.key==="q"||e.key==="Q")&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();e.stopPropagation();think()}}
function open(){closeAllWins();hideTip();loS();isOpen=true;const w=$("low");w.hidden=false;last=0;saveT=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
  w.onmousemove=peek;w.ontouchstart=peek;$("lox").onclick=e=>{e.stopPropagation();close(true)};$("loq").onclick=e=>{e.stopPropagation();think()};$("lovn").onclick=e=>{e.stopPropagation();think()};$("lovx").onclick=e=>{e.stopPropagation();endVid()};addEventListener("keydown",key,true);peek()}
function close(back){if(!isOpen)return;isOpen=false;thinking=false;clearTimeout(thinkT);endVid();$("lot").style.opacity="0";cancelAnimationFrame(raf);raf=0;$("low").hidden=true;removeEventListener("keydown",key,true);if(typeof save==="function")save(true);if(back&&typeof openGames==="function")openGames()}
function mini(c){const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,c.width,c.height)}
return{open,close:()=>close(false),get isOpen(){return isOpen},mini,stats:loS}})();
// ===== /Helen Keller Simulator =====

// ===== Il Salto: Dueck's 2.5D platformer (WebGL2) =====
// A side-scroller drawn in real 3D: the levels, Dueck and everything in them are 3D models, but you only ever move left, right, up and down.
// The Pineapple King stole Nonna's recipe book to put pineapple on every pizza in Italy. Run, jump, stomp and wall-jump through six places to get it back.
// Espresso makes Dueck big, a whole pizza lets him throw slices, the golden moka makes him unstoppable for a while. Three golden pizza slices hide in every level.
const SL=(()=>{
const GLOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const TOUCH=(()=>{try{return matchMedia("(pointer:coarse)").matches}catch(e){return false}})();
const N=a=>L(a[0],a[1]),TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,rr=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.floor(Math.random()*a.length)];
const sgn=v=>v<0?-1:v>0?1:0,app=(v,t,d)=>v<t?Math.min(t,v+d):Math.max(t,v-d);
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),payOf=(a,m)=>Math.round(Math.max(a,base()*m));
const nf=n=>Math.round(n).toLocaleString(LANG==="it"?"it-IT":"en-US");
const hsh=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
// ---------- save ----------
const slS=()=>{if(!S.salto||typeof S.salto!=="object"||Array.isArray(S.salto))S.salto={};const z=S.salto;
  for(const k of["un","earned","coins","stomps","clears","deaths","pz"])z[k]=Math.max(0,Math.floor(+z[k]||0));z.un=cl(z.un||1,1,6);
  if(!z.lv||typeof z.lv!=="object"||Array.isArray(z.lv))z.lv={};
  for(const k in z.lv){const v=z.lv[k];if(!v||typeof v!=="object"){delete z.lv[k];continue}v.t=Math.max(0,+v.t||0);v.p=Array.isArray(v.p)?v.p.slice(0,3).map(x=>x?1:0):[0,0,0];while(v.p.length<3)v.p.push(0);v.c=Math.max(0,v.c|0)}
  z.q=[0,1,2].includes(z.q)?z.q:(TOUCH?0:2);return z};
const pzCount=()=>{const z=slS();let n=0;for(const k in z.lv)n+=z.lv[k].p.reduce((a,b)=>a+b,0);return n};
// ---------- sound: everything synthesised here ----------
let AC=null,MG=null,MU=null,NB=null;
function ac(){if(S.mute)return null;try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=.5;MG.connect(AC.destination);MU=AC.createGain();MU.gain.value=.32;MU.connect(MG);
  NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}}
function tone(f,dur,type,vol,at=0,f2,dest){const a=ac();if(!a)return;const t=a.currentTime+at,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(dest||MG);o.start(t);o.stop(t+dur+.03)}
function noise(dur,f,q,vol,type="lowpass",at=0,dest){const a=ac();if(!a)return;const t=a.currentTime+at,s=a.createBufferSource();s.buffer=NB;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=a.createGain();
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl);fl.connect(g);g.connect(dest||MG);s.start(t,Math.random()*.5);s.stop(t+dur+.03)}
const SND={
  jump(n=1){tone(260+n*60,.16,"square",.07,0,620+n*140);tone(520+n*120,.12,"triangle",.05,0,1100)},
  coin(){tone(988,.07,"square",.06);tone(1319,.28,"square",.06,.06)},
  stomp(){tone(320,.12,"square",.09,0,90);noise(.08,1400,1,.12,"bandpass")},
  bump(){tone(140,.1,"triangle",.18,0,70);noise(.05,500,1,.12)},
  brk(){noise(.3,1800,.6,.3,"bandpass");noise(.4,500,.7,.25);tone(90,.2,"triangle",.2,0,40)},
  sprout(){[0,1,2,3,4,5].forEach(i=>tone(330+i*70,.07,"square",.04,i*.05))},
  power(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.1,"square",.05,i*.06));tone(262,.5,"triangle",.1)},
  shrink(){[784,659,523,392,330].forEach((f,i)=>tone(f,.1,"square",.05,i*.07))},
  up(){[659,784,1319,1047,1175,1568].forEach((f,i)=>tone(f,.12,"square",.055,i*.09))},
  throw(){tone(700,.08,"square",.05,0,300);noise(.06,3000,1,.06,"highpass")},
  kick(){tone(180,.1,"square",.12,0,90);noise(.06,900,1,.15)},
  pound(){noise(.4,300,.7,.5);tone(70,.4,"sine",.5,0,30)},
  spring(){tone(200,.25,"triangle",.15,0,900)},
  hurt(){tone(400,.4,"square",.07,0,120)},
  wall(){noise(.05,2500,1,.08,"highpass")},
  slide(){noise(.06,3500,1,.04,"highpass")},
  fire(){noise(.2,900,1,.1,"bandpass")},
  pizza(){[784,988,1175,1568,1976].forEach((f,i)=>tone(f,.25,"triangle",.07,i*.07));tone(2637,.5,"sine",.04,.35)},
  check(){[523,659,784,1047].forEach((f,i)=>tone(f,.16,"triangle",.08,i*.08))},
  boss(){tone(110,.5,"sawtooth",.12,0,55);noise(.5,300,.8,.3)},
  quake(){noise(.6,160,.6,.5);tone(50,.6,"sine",.5,0,30)},
  pause(){tone(660,.06,"square",.05);tone(880,.06,"square",.05,.07)},
  die(){[494,466,440,0,392,370,349,330].forEach((f,i)=>f&&tone(f,.16,"square",.07,.3+i*.13))},
  flag(){for(let i=0;i<10;i++)tone(400+i*90,.08,"square",.045,i*.06)},
  clear(){[[523,0],[659,.12],[784,.24],[1047,.36],[988,.6],[1047,.72],[1175,.84],[1568,1]].forEach(([f,t])=>{tone(f,.3,"square",.06,t);tone(f/2,.3,"triangle",.08,t)})}};
// ---------- music: little loops, written for this game ----------
// notes as semitones from A4 (0 = A4), null = rest; each step is one eighth (or a sixteenth for fast songs)
const SONGS={
 // a tarantella for the hills: 6/8 feel, A minor
 hills:{bpm:150,div:3,lead:[12,null,7,8,null,10,12,null,15,14,null,12,10,null,8,7,null,5,3,null,5,7,null,8,10,null,null,null,null,null,12,null,7,8,null,10,12,null,15,17,null,15,14,null,12,10,null,8,7,null,5,8,null,7,5,null,null,null,null,null],
   bass:[-24,-12,-12,-17,-5,-5,-24,-12,-12,-17,-5,-5,-26,-14,-14,-19,-7,-7,-28,-16,-16,-21,-9,-9,-24,-12,-12,-17,-5,-5,-24,-12,-12,-17,-5,-5,-26,-14,-14,-19,-7,-7,-28,-16,-16,-21,-9,-9],w:"square"},
 cave:{bpm:110,div:2,lead:[0,null,3,null,7,null,3,null,2,null,null,-2,0,null,null,null,-5,null,-2,null,2,null,-2,null,0,null,null,-4,-5,null,null,null],
   bass:[-24,null,-24,null,-17,null,-24,null,-26,null,-26,null,-19,null,-26,null,-29,null,-29,null,-22,null,-29,null,-28,null,-28,null,-21,null,-28,null],w:"triangle"},
 sky:{bpm:128,div:2,lead:[7,null,12,null,14,16,null,14,12,null,9,null,7,null,null,null,5,null,9,null,12,14,null,12,9,null,7,null,4,null,null,null],
   bass:[-17,-5,-12,-5,-17,-5,-12,-5,-19,-7,-14,-7,-19,-7,-14,-7,-20,-8,-15,-8,-20,-8,-15,-8,-22,-10,-17,-10,-22,-10,-17,-10],w:"triangle"},
 school:{bpm:132,div:2,lead:[3,null,5,7,null,7,8,7,5,null,3,null,0,null,null,null,3,null,5,7,null,10,8,7,5,null,7,null,3,null,null,null],
   bass:[-21,null,-9,null,-14,null,-9,null,-16,null,-4,null,-9,null,-4,null,-21,null,-9,null,-14,null,-9,null,-16,null,-4,null,-21,null,-9,null],w:"square"},
 night:{bpm:96,div:3,lead:[7,null,null,8,7,null,5,null,null,3,null,null,2,null,3,5,null,null,7,null,null,null,null,null,10,null,null,8,7,null,5,null,null,3,null,2,0,null,null,null,null,null,null,null,null,null,null,null],
   bass:[-24,-17,-12,-24,-17,-12,-26,-19,-14,-26,-19,-14,-27,-20,-15,-27,-20,-15,-29,-22,-17,-29,-22,-17,-24,-17,-12,-24,-17,-12,-26,-19,-14,-26,-19,-14,-28,-21,-16,-28,-21,-16,-24,-17,-12,-24,-17,-12],w:"triangle"},
 castle:{bpm:140,div:4,lead:[0,1,0,null,6,null,5,null,0,1,0,null,7,null,6,null,0,1,0,null,6,null,5,null,3,2,3,null,1,null,0,null],
   bass:[-24,-24,-23,-23,-24,-24,-22,-22,-24,-24,-23,-23,-24,-24,-21,-21,-24,-24,-23,-23,-24,-24,-22,-22,-27,-27,-26,-26,-25,-25,-24,-24],w:"sawtooth"},
 star:{bpm:180,div:2,lead:[12,12,null,12,null,10,12,null,15,null,null,null,3,null,null,null,12,12,null,12,null,10,12,null,17,null,null,null,5,null,null,null],
   bass:[-12,0,-12,0,-12,0,-12,0,-14,-2,-14,-2,-14,-2,-14,-2,-12,0,-12,0,-12,0,-12,0,-10,2,-10,2,-10,2,-10,2],w:"square"},
 boss:{bpm:160,div:2,lead:[0,null,0,3,null,0,6,null,5,null,3,null,0,null,null,null,0,null,0,3,null,0,8,null,7,null,6,null,5,null,null,null],
   bass:[-24,-12,-24,-12,-24,-12,-24,-12,-23,-11,-23,-11,-23,-11,-23,-11,-24,-12,-24,-12,-24,-12,-24,-12,-21,-9,-22,-10,-23,-11,-23,-11],w:"sawtooth"}};
let song=null,songStep=0,songNext=0,songTimer=0;
const hz=s=>440*Math.pow(2,s/12);
function playSong(name){if(song&&song.name===name)return;song=name?{name,...SONGS[name]}:null;songStep=0;const a=ac();songNext=a?a.currentTime+.08:0}
function songTick(){if(!song)return;const a=ac();if(!a)return;const sp=60/song.bpm/song.div;
  if(songNext<a.currentTime-.3)songNext=a.currentTime+.02;
  while(songNext<a.currentTime+.18){const i=songStep,ln=song.lead[i%song.lead.length],bs=song.bass[i%song.bass.length];
    if(ln!=null){tone(hz(ln),sp*1.6,song.w,.11,songNext-a.currentTime,null,MU);tone(hz(ln+12),sp*.9,"sine",.03,songNext-a.currentTime,null,MU)}
    if(bs!=null)tone(hz(bs),sp*.9,"triangle",.22,songNext-a.currentTime,null,MU);
    if(i%song.div===0)noise(.04,i%(song.div*2)===0?200:6000,1,i%(song.div*2)===0?.18:.05,i%(song.div*2)===0?"lowpass":"highpass",songNext-a.currentTime,MU);
    songStep++;songNext+=sp}}
// ---------- maths ----------
const v3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}};
const M4={id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
 mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 persp(f,asp,n,fr){const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/asp;o[5]=t;o[10]=(fr+n)/(n-fr);o[11]=-1;o[14]=2*fr*n/(n-fr);return o},
 ortho(l,r,b,t,n,f){const o=M4.id();o[0]=2/(r-l);o[5]=2/(t-b);o[10]=-2/(f-n);o[12]=-(r+l)/(r-l);o[13]=-(t+b)/(t-b);o[14]=-(f+n)/(f-n);return o},
 look(e,c,u){const z=v3.norm(v3.sub(e,c)),x=v3.norm(v3.cross(u,z)),y=v3.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-v3.dot(x,e),-v3.dot(y,e),-v3.dot(z,e),1])},
 xf(m,p){const x=p[0],y=p[1],z=p[2],w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w,(m[1]*x+m[5]*y+m[9]*z+m[13])/w,(m[2]*x+m[6]*y+m[10]*z+m[14])/w]}};
// the model matrix and its stack: tr/rx/ry/rz/sc all apply in the local frame
let MM=M4.id();const MSTK=[];
const push=()=>MSTK.push(MM.slice()),pop=()=>{MM=MSTK.pop()},reset=()=>{MM=M4.id();MSTK.length=0};
function tr(x,y,z){const m=MM;for(let i=0;i<4;i++)m[12+i]+=m[i]*x+m[4+i]*y+m[8+i]*z}
function sc(x,y=x,z=x){const m=MM;for(let i=0;i<4;i++){m[i]*=x;m[4+i]*=y;m[8+i]*=z}}
function rx(a){const c=Math.cos(a),s=Math.sin(a),m=MM;for(let i=0;i<4;i++){const p=m[4+i],q=m[8+i];m[4+i]=c*p+s*q;m[8+i]=-s*p+c*q}}
function ry(a){const c=Math.cos(a),s=Math.sin(a),m=MM;for(let i=0;i<4;i++){const p=m[i],q=m[8+i];m[i]=c*p-s*q;m[8+i]=s*p+c*q}}
function rz(a){const c=Math.cos(a),s=Math.sin(a),m=MM;for(let i=0;i<4;i++){const p=m[i],q=m[4+i];m[i]=c*p+s*q;m[4+i]=-s*p+c*q}}
// ---------- mesh building: pos3 nrm3 col3 uv2 mat1 ----------
// mat = atlas cell (0..63) + 64 × glow level
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
const C=h=>typeof h==="string"?hex(h):h;
function MB(){return{v:[],i:[],n:0}}
function vt(m,x,y,z,nx,ny,nz,c,u,v,mt){m.v.push(x,y,z,nx,ny,nz,c[0],c[1],c[2],u,v,mt);return m.n++}
function quad(m,a,b,c_,d,n,col,mt,uv){col=C(col);const i=m.n;uv=uv||[[0,1],[1,1],[1,0],[0,0]];
  vt(m,...a,...n,col,...uv[0],mt);vt(m,...b,...n,col,...uv[1],mt);vt(m,...c_,...n,col,...uv[2],mt);vt(m,...d,...n,col,...uv[3],mt);m.i.push(i,i+1,i+2,i,i+2,i+3)}
// box with per-face cells [px,nx,py,ny,pz,nz] (or one cell); skip = bitmask of faces to leave out; s = uv scale (world units per tile)
function box(m,x0,y0,z0,x1,y1,z1,col,cells=0,skip=0,s=1,cols){const ce=Array.isArray(cells)?cells:[cells,cells,cells,cells,cells,cells],cc=cols||[col,col,col,col,col,col];
  const W=(x1-x0)*s,H=(y1-y0)*s,D=(z1-z0)*s;
  if(!(skip&1))quad(m,[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],cc[0],ce[0],[[0,H],[D,H],[D,0],[0,0]]);
  if(!(skip&2))quad(m,[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],cc[1],ce[1],[[0,H],[D,H],[D,0],[0,0]]);
  if(!(skip&4))quad(m,[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],cc[2],ce[2],[[0,D],[W,D],[W,0],[0,0]]);
  if(!(skip&8))quad(m,[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],cc[3],ce[3],[[0,0],[W,0],[W,D],[0,D]]);
  if(!(skip&16))quad(m,[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],cc[4],ce[4],[[0,H],[W,H],[W,0],[0,0]]);
  if(!(skip&32))quad(m,[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],cc[5],ce[5],[[0,H],[W,H],[W,0],[0,0]])}
// ellipsoid; uvf(x,y,z) optional for projected textures
function sph(m,cx,cy,cz,rx_,ry_,rz_,col,mt=0,sg=16,rg=12,uvf,ph0=0,ph1=Math.PI){col=C(col);const st=m.n;
  for(let j=0;j<=rg;j++){const ph=ph0+(ph1-ph0)*j/rg,sy=Math.cos(ph),sr=Math.sin(ph);
    for(let i=0;i<=sg;i++){const th=i/sg*TAU,x=Math.sin(th)*sr,z=Math.cos(th)*sr;const uv=uvf?uvf(x,sy,z):[i/sg*2,j/rg];
      vt(m,cx+x*rx_,cy+sy*ry_,cz+z*rz_,x/rx_,sy/ry_,z/rz_,col,uv[0],uv[1],mt)}}
  for(let j=0;j<rg;j++)for(let i=0;i<sg;i++){const a=st+j*(sg+1)+i,b=a+sg+1;m.i.push(a,b,a+1,a+1,b,b+1)}}
// lathe a profile [[r,y],...] around the y axis
function lathe(m,cx,cy,cz,pts,col,mt=0,sg=16,us=1,sxz=[1,1]){col=C(col);const st=m.n;let len=0;const L_=[0];for(let k=1;k<pts.length;k++){len+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);L_.push(len)}
  for(let k=0;k<pts.length;k++){const[r,y]=pts[k],p=pts[Math.max(0,k-1)],q=pts[Math.min(pts.length-1,k+1)];const dy=q[1]-p[1],dr=q[0]-p[0];let nr=dy,ny=-dr;const l=Math.hypot(nr,ny)||1;nr/=l;ny/=l;
    for(let i=0;i<=sg;i++){const th=i/sg*TAU,s=Math.sin(th),c=Math.cos(th);vt(m,cx+s*r*sxz[0],cy+y,cz+c*r*sxz[1],s*nr,ny,c*nr,col,i/sg*us,L_[k]/(len||1),mt)}}
  for(let k=0;k<pts.length-1;k++)for(let i=0;i<sg;i++){const a=st+k*(sg+1)+i,b=a+sg+1;m.i.push(a,b,a+1,a+1,b,b+1)}}
const cyl=(m,cx,cy,cz,r,h,col,mt=0,sg=16,capMt)=>{lathe(m,cx,cy,cz,[[0,0],[r,0],[r,0],[r,h],[r,h],[0,h]],col,mt,sg,Math.max(1,Math.round(r*TAU)));if(capMt!=null){disc(m,cx,cy+h,cz,r,col,capMt,sg,1);disc(m,cx,cy,cz,r,col,capMt,sg,-1)}};
function disc(m,cx,cy,cz,r,col,mt,sg=16,dir=1){col=C(col);const c0=vt(m,cx,cy+dir*.001,cz,0,dir,0,col,.5,.5,mt);for(let i=0;i<=sg;i++){const th=i/sg*TAU;vt(m,cx+Math.sin(th)*r,cy+dir*.001,cz+Math.cos(th)*r,0,dir,0,col,.5+Math.sin(th)*.5,.5-Math.cos(th)*.5*dir,mt)}for(let i=0;i<sg;i++)m.i.push(c0,c0+1+i,c0+2+i)}
// a disc standing up facing +z (coins, signs)
function discZ(m,cx,cy,cz,r,col,mt,sg=20,dir=1){col=C(col);const c0=vt(m,cx,cy,cz,0,0,dir,col,.5,.5,mt);for(let i=0;i<=sg;i++){const th=i/sg*TAU;vt(m,cx+Math.sin(th)*r,cy+Math.cos(th)*r,cz,0,0,dir,col,.5+Math.sin(th)*.5*dir,.5-Math.cos(th)*.5,mt)}for(let i=0;i<sg;i++)m.i.push(c0,c0+1+i,c0+2+i)}
// a triangular prism (roofs): along x from x0 to x1, ridge at height h over a base of depth d
function roof(m,x0,x1,y,z,d,h,col,mt=14,ov=.25){const a=[x0-ov,y,z+d/2+ov],b=[x1+ov,y,z+d/2+ov],c_=[x1+ov,y+h,z],dd=[x0-ov,y+h,z],e=[x0-ov,y,z-d/2-ov],f=[x1+ov,y,z-d/2-ov];
  const s=Math.hypot(d/2+ov,h);quad(m,a,b,c_,dd,v3.norm([0,d/2,h]),col,mt,[[0,s],[x1-x0+2*ov,s],[x1-x0+2*ov,0],[0,0]]);quad(m,f,e,dd,c_,v3.norm([0,d/2,-h]),col,mt,[[0,s],[x1-x0+2*ov,s],[x1-x0+2*ov,0],[0,0]]);
  const sh=C(col).map(v=>v*.85);for(const[p,q,r_,n]of[[a,dd,e,[-1,0,0]],[b,f,c_,[1,0,0]]]){const i=m.n;vt(m,...p,...n,sh,0,1,0);vt(m,...q,...n,sh,.5,0,0);vt(m,...r_,...n,sh,1,1,0);m.i.push(i,i+1,i+2)}}
// ---------- GL ----------
let gl=null,cv=null,hud=null,hg=null,PR={},MESH={},TEX=null,FB_={},Q=null,EXTF=false,ANISO=null;
function sh_(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s)+src.slice(0,200));return s}
function prog(vs,fs){const p=gl.createProgram();gl.attachShader(p,sh_(gl.VERTEX_SHADER,vs));gl.attachShader(p,sh_(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,"aP");gl.bindAttribLocation(p,1,"aN");gl.bindAttribLocation(p,2,"aC");gl.bindAttribLocation(p,3,"aU");gl.bindAttribLocation(p,4,"aM");
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),nm=a.name.replace(/\[0\]$/,"");u[nm]=gl.getUniformLocation(p,a.name)}return{p,u}}
function upload(mb){if(!mb.n)return null;const vao=gl.createVertexArray();gl.bindVertexArray(vao);const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mb.v),gl.STATIC_DRAW);
  const st=48;gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,st,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,st,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,st,24);
  gl.enableVertexAttribArray(3);gl.vertexAttribPointer(3,2,gl.FLOAT,false,st,36);gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,1,gl.FLOAT,false,st,44);
  const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(mb.i),gl.STATIC_DRAW);gl.bindVertexArray(null);return{vao,vb,ib,n:mb.i.length}}
function freeMesh(o){if(!o)return;gl.deleteVertexArray(o.vao);gl.deleteBuffer(o.vb);gl.deleteBuffer(o.ib)}
const VS=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aC;layout(location=3)in vec2 aU;layout(location=4)in float aM;
uniform mat4 uVP,uM,uL;uniform vec3 uTint;uniform float uCell;
out vec3 vW,vN,vC;out vec2 vU;flat out float vM;out vec4 vL;
void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=mat3(uM)*aN;vC=aC*uTint;vU=aU;vM=uCell>=0.?uCell:aM;vL=uL*w;gl_Position=uVP*w;}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;
in vec3 vW,vN,vC;in vec2 vU;flat in float vM;in vec4 vL;
uniform sampler2D uT;uniform sampler2DShadow uS;
uniform vec3 uSun,uSunC,uSky,uGnd,uFog,uEye,uPC[8];uniform vec4 uPL[8];uniform int uNP;
uniform float uFogN,uFogF,uTime,uShad,uEm,uSm,uAlpha;
out vec4 o;
void main(){float cell=mod(vM+.5,64.)-.5,em=floor((vM+.5)/64.)*.75+uEm;vec3 b=vC;
 if(cell>.5){vec2 u=vU;if(abs(cell-20.)<.5)u+=vec2(uTime*.06+sin(uTime*.7+vW.x*.3)*.05,sin(uTime*1.3+vW.x*.8)*.04);if(abs(cell-21.)<.5)u+=vec2(uTime*.03,uTime*.05+sin(vW.x*.5+uTime)*.05);
  vec2 cxy=vec2(mod(cell,8.),floor(cell/8.)),f=fract(u),uv=(cxy+.035+f*.93)/8.;b*=textureGrad(uT,uv,dFdx(u)*.93/8.,dFdy(u)*.93/8.).rgb;}
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 float s=1.;if(uShad>0.){vec3 lp=vL.xyz/vL.w*.5+.5;if(lp.z<.999&&lp.x>.001&&lp.x<.999&&lp.y>.001&&lp.y<.999){s=0.;float bb=.0012;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uS,vec3(lp.xy+vec2(i,j)*uShad,lp.z-bb));s/=9.;}}
 float d=max(dot(n,uSun),0.);d=mix(d,smoothstep(.02,.07,d)*.5+smoothstep(.45,.5,d)*.45,.85);vec3 V=normalize(uEye-vW),H=normalize(uSun+V);
 float sp=smoothstep(.35,.5,pow(max(dot(n,H),0.),uSm))*(uSm>40.?.9:.16)*s;
 vec3 amb=mix(uGnd,uSky,n.y*.5+.5);float rim=pow(1.-max(dot(n,V),0.),3.);
 vec3 c=b*(amb+uSunC*d*s)+uSunC*sp*(.3+.7*dot(b,vec3(.33)))+rim*mix(b,uSky,.4)*.22;
 for(int i=0;i<8;i++){if(i>=uNP)break;vec3 Lv=uPL[i].xyz-vW;float dd=length(Lv);float a=max(0.,1.-dd/uPL[i].w);a*=a;c+=b*uPC[i]*a*(max(dot(n,Lv/dd),0.)*.85+.15);}
 c=mix(c,b*1.25,clamp(em,0.,1.));c+=b*max(em-1.,0.)*1.5;
 float fd=length(uEye-vW),fg=clamp((fd-uFogN)/(uFogF-uFogN),0.,1.);c=mix(c,uFog,fg*.94);
 o=vec4(c,uAlpha);}`;
const VSD=`#version 300 es
layout(location=0)in vec3 aP;uniform mat4 uL,uM;void main(){gl_Position=uL*uM*vec4(aP,1.);}`;
const FSD=`#version 300 es
precision mediump float;out vec4 o;void main(){o=vec4(1.);}`;
const VSQ=`#version 300 es
layout(location=0)in vec2 aP;out vec2 vU;void main(){vU=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`;
const FSSKY=`#version 300 es
precision highp float;in vec2 vU;uniform vec3 uA,uB,uCc,uSunCol;uniform vec2 uSunP;uniform float uStars,uAsp,uTime;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){float y=vU.y;vec3 c=y>.5?mix(uB,uA,(y-.5)*2.):mix(uCc,uB,y*2.);
 vec2 d=(vU-uSunP)*vec2(uAsp,1.);float r=length(d);c+=uSunCol*(exp(-r*7.)*.55+smoothstep(.06,.045,r)*1.6+exp(-r*2.)*.18);
 if(uStars>0.){vec2 g=floor(vU*vec2(uAsp,1.)*90.);float s=h(g);if(s>.985){vec2 f=fract(vU*vec2(uAsp,1.)*90.)-.5;c+=uStars*(1.-smoothstep(0.,.18,length(f)))*(.5+.5*sin(uTime*2.+s*90.))*vec3(1.,.95,.85)*1.4;}}
 o=vec4(c,1.);}`;
const FSBR=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uT;uniform float uThr;out vec4 o;
void main(){vec2 p=1./vec2(textureSize(uT,0));vec3 c=(texture(uT,vU+p*vec2(-1,-1)).rgb+texture(uT,vU+p*vec2(1,-1)).rgb+texture(uT,vU+p*vec2(-1,1)).rgb+texture(uT,vU+p).rgb)*.25;
 float l=max(c.r,max(c.g,c.b));o=vec4(c*max(l-uThr,0.)/max(l,.001),1.);}`;
const FSBL=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uT;uniform vec2 uD;out vec4 o;
void main(){vec3 c=texture(uT,vU).rgb*.227;c+=(texture(uT,vU+uD*1.385).rgb+texture(uT,vU-uD*1.385).rgb)*.316;c+=(texture(uT,vU+uD*3.23).rgb+texture(uT,vU-uD*3.23).rgb)*.07;o=vec4(c,1.);}`;
const FSCMP=`#version 300 es
precision highp float;in vec2 vU;uniform sampler2D uT,uB1,uB2;uniform float uBl,uVig,uSat,uExp,uFade,uHurt,uAsp;uniform vec3 uTintG;out vec4 o;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(uT,vU).rgb;vec3 bl=texture(uB1,vU).rgb*.6+texture(uB2,vU).rgb*.8;c+=bl*uBl;
 c=aces(c*uExp);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,uSat);c*=uTintG;
 vec2 d=(vU-.5)*vec2(uAsp,1.);c*=1.-uVig*dot(d,d)*1.1;c=mix(c,vec3(.6,0.,0.),uHurt*smoothstep(.2,.9,length(vU-.5)*1.4));
 c=ink3(clamp(pow(max(c,0.),vec3(1./1.05)),0.,1.),vU);o=vec4(c*(1.-uFade),1.);}`;
const VSPT=`#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec4 aC;layout(location=2)in float aS;uniform mat4 uVP;uniform float uH;out vec4 vC;
void main(){gl_Position=uVP*vec4(aP,1.);gl_PointSize=clamp(aS*uH/gl_Position.w,1.,96.);vC=aC;}`;
const FSPT=`#version 300 es
precision mediump float;in vec4 vC;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float a=smoothstep(.5,.0,d);o=vec4(vC.rgb*a*vC.a,a*vC.a);}`;
// ---------- the texture atlas: 8×8 cells of 128px, painted here ----------
function paintAtlas(){const S_=128,c=document.createElement("canvas");c.width=c.height=S_*8;const g=c.getContext("2d");
  const cell=(i,f)=>{g.save();g.translate((i%8)*S_,Math.floor(i/8)*S_);g.beginPath();g.rect(0,0,S_,S_);g.clip();f(g,S_);g.restore()};
  const R=(a,b)=>a+Math.random()*(b-a);
  const speck=(g,n,cols,r0,r1)=>{for(let i=0;i<n;i++){g.fillStyle=pick(cols);g.beginPath();g.arc(R(0,S_),R(0,S_),R(r0,r1),0,TAU);g.fill()}};
  g.fillStyle="#fff";g.fillRect(0,0,S_,S_);
  // 1 Dueck's face, with his glasses
  cell(1,(g,s)=>{g.fillStyle="#e3b597";g.fillRect(0,0,s,s);
    if(typeof faceImg!=="undefined"&&faceImg.complete&&faceImg.naturalWidth){const o=document.createElement("canvas");o.width=o.height=s;const q=o.getContext("2d");
      const sx=38,sy=30,sw=124,sh=140;q.drawImage(faceImg,sx,sy,sw,sh,0,0,s,s);
      // glasses: eyes sit at about (88,95) and (146,96) in the photo
      const X=x=>(x-sx)/sw*s,Y=y=>(y-sy)/sh*s;q.strokeStyle="#151515";q.lineWidth=3.2;q.lineJoin="round";
      for(const ex of[88,146]){q.beginPath();q.roundRect?q.roundRect(X(ex-19),Y(84),X(ex+19)-X(ex-19),Y(108)-Y(84),4):q.rect(X(ex-19),Y(84),X(ex+19)-X(ex-19),Y(108)-Y(84));q.stroke();q.fillStyle="rgba(200,230,255,.12)";q.fill()}
      q.beginPath();q.moveTo(X(107),Y(92));q.quadraticCurveTo(X(117),Y(88),X(127),Y(92));q.stroke();q.beginPath();q.moveTo(X(69),Y(92));q.lineTo(X(40),Y(90));q.moveTo(X(165),Y(92));q.lineTo(X(192),Y(90));q.stroke();
      q.globalCompositeOperation="destination-in";const gr=q.createRadialGradient(s/2,s*.52,s*.3,s/2,s*.52,s*.52);gr.addColorStop(0,"#000");gr.addColorStop(1,"rgba(0,0,0,0)");q.fillStyle=gr;q.fillRect(0,0,s,s);
      g.drawImage(o,0,0)}});
  // 2 brick (terracotta)
  cell(2,(g,s)=>{g.fillStyle="#6a2c1a";g.fillRect(0,0,s,s);const bh=s/4;for(let r=0;r<4;r++)for(let k=-1;k<2;k++){const x=k*s/2+(r%2?s/4:0)+3,y=r*bh+3;const gr=g.createLinearGradient(0,y,0,y+bh-6);gr.addColorStop(0,"#d86a3e");gr.addColorStop(1,"#a8442a");g.fillStyle=gr;g.fillRect(x,y,s/2-6,bh-6);g.fillStyle="rgba(255,220,180,.25)";g.fillRect(x,y,s/2-6,3)}speck(g,60,["rgba(0,0,0,.15)","rgba(255,200,150,.15)"],1,2.5)});
  // 3 the Dueck block: gold, rivets and a big D
  cell(3,(g,s)=>{const gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,"#ffe07a");gr.addColorStop(.5,"#f6b21e");gr.addColorStop(1,"#c97a0e");g.fillStyle=gr;g.fillRect(0,0,s,s);g.strokeStyle="#8a4a06";g.lineWidth=6;g.strokeRect(3,3,s-6,s-6);
    g.fillStyle="#8a4a06";for(const[x,y]of[[14,14],[s-14,14],[14,s-14],[s-14,s-14]]){g.beginPath();g.arc(x,y,5,0,TAU);g.fill()}
    g.font="900 78px Georgia,serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#8a4a06";g.fillText("D",s/2+3,s/2+6);g.fillStyle="#fff6d0";g.fillText("D",s/2,s/2+2)});
  // 4 used block
  cell(4,(g,s)=>{g.fillStyle="#9a6a3a";g.fillRect(0,0,s,s);g.strokeStyle="#5a3a1a";g.lineWidth=6;g.strokeRect(3,3,s-6,s-6);g.fillStyle="#5a3a1a";for(const[x,y]of[[14,14],[s-14,14],[14,s-14],[s-14,s-14]]){g.beginPath();g.arc(x,y,5,0,TAU);g.fill()}speck(g,40,["rgba(0,0,0,.12)"],1,3)});
  // 5 castle stone
  cell(5,(g,s)=>{g.fillStyle="#2a2a30";g.fillRect(0,0,s,s);for(let r=0;r<2;r++)for(let k=-1;k<2;k++){const x=k*s/2+(r?s/4:0)+3,y=r*s/2+3,v=R(70,110)|0;g.fillStyle=`rgb(${v},${v-4},${v+6})`;g.fillRect(x,y,s/2-6,s/2-6)}speck(g,120,["rgba(0,0,0,.25)","rgba(255,255,255,.08)"],1,3)});
  // 6 dirt with pebbles
  cell(6,(g,s)=>{g.fillStyle="#8a5a32";g.fillRect(0,0,s,s);speck(g,140,["#7a4a28","#9a6a3a","#6a3e22"],2,6);speck(g,14,["#c8b090","#a89878"],3,7)});
  // 7 a Dueck coin face
  cell(7,(g,s)=>{const gr=g.createRadialGradient(s*.4,s*.35,4,s/2,s/2,s/2);gr.addColorStop(0,"#fff3a0");gr.addColorStop(.6,"#ffc61a");gr.addColorStop(1,"#c88a08");g.fillStyle=gr;g.fillRect(0,0,s,s);
    g.strokeStyle="#a86a06";g.lineWidth=7;g.beginPath();g.arc(s/2,s/2,s*.4,0,TAU);g.stroke();
    if(typeof faceImg!=="undefined"&&faceImg.complete&&faceImg.naturalWidth){g.save();g.beginPath();g.arc(s/2,s/2,s*.34,0,TAU);g.clip();g.globalAlpha=.85;g.drawImage(faceImg,48,36,104,104,s*.16,s*.16,s*.68,s*.68);g.globalCompositeOperation="multiply";g.globalAlpha=1;g.fillStyle="#ffc21a";g.fillRect(0,0,s,s);g.restore()}});
  // 8 wood planks
  cell(8,(g,s)=>{for(let k=0;k<4;k++){const v=R(-12,12);g.fillStyle=`rgb(${150+v},${100+v},${58+v})`;g.fillRect(0,k*s/4,s,s/4);g.fillStyle="rgba(60,30,10,.5)";g.fillRect(0,k*s/4,s,2);for(let i=0;i<5;i++){g.fillStyle="rgba(80,45,15,.25)";g.fillRect(R(0,s),k*s/4+R(4,s/4-4),R(20,60),1.5)}g.fillStyle="#3a2410";g.beginPath();g.arc(8,k*s/4+s/8,2.5,0,TAU);g.arc(s-8,k*s/4+s/8,2.5,0,TAU);g.fill()}});
  // 9 the Italian flag
  cell(9,(g,s)=>{g.fillStyle="#0a8a3a";g.fillRect(0,0,s/3,s);g.fillStyle="#f6f2e8";g.fillRect(s/3,0,s/3,s);g.fillStyle="#d01e2a";g.fillRect(s*2/3,0,s/3+1,s)});
  // 10 the whiteboard, like in Dueck's classroom
  cell(10,(g,s)=>{g.fillStyle="#f4f6f4";g.fillRect(0,0,s,s);g.textBaseline="top";const ln=[["#1a3ad0","“il primo giorno”"],["#1a3ad0","la poesia"],["#1a3ad0","il maestro"],["#1a3ad0","suonare 8"],["#2a8ad0","la campanella"],["#1a3ad0","il bidello"],["#c81a2a","venire: vengo"],["#c81a2a","  vieni, viene"],["#1a3ad0","aprire"]];
    g.font="italic 600 12px 'Comic Sans MS','Chalkboard SE',cursive";ln.forEach(([c_,t],i)=>{g.fillStyle=c_;g.fillText(t,7,5+i*13.4)});g.strokeStyle="#9aa0a0";g.lineWidth=3;g.strokeRect(1,1,s-2,s-2)});
  // 11 classroom floor tiles
  cell(11,(g,s)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?"#c8c2b0":"#e8e2d0";g.fillRect(i*s/4,j*s/4,s/4,s/4)}speck(g,80,["rgba(0,0,0,.06)"],1,3)});
  // 12 golden pizza slice
  cell(12,(g,s)=>{g.fillStyle="#ffcf3a";g.fillRect(0,0,s,s);g.fillStyle="#e8a020";g.beginPath();g.moveTo(s/2,s*.95);g.lineTo(s*.05,s*.1);g.quadraticCurveTo(s/2,-s*.05,s*.95,s*.1);g.closePath();g.fill();
    g.fillStyle="#ffe680";g.beginPath();g.moveTo(s/2,s*.88);g.lineTo(s*.14,s*.2);g.quadraticCurveTo(s/2,s*.08,s*.86,s*.2);g.closePath();g.fill();
    g.fillStyle="#d8901a";for(const[x,y]of[[.4,.35],[.6,.32],[.5,.55],[.45,.72]]){g.beginPath();g.arc(x*s,y*s,s*.07,0,TAU);g.fill()}});
  // 13 pineapple skin
  cell(13,(g,s)=>{g.fillStyle="#d88a1a";g.fillRect(0,0,s,s);g.strokeStyle="#7a4a0a";g.lineWidth=3;for(let i=-4;i<8;i++){g.beginPath();g.moveTo(i*s/4,0);g.lineTo(i*s/4+s,s);g.stroke();g.beginPath();g.moveTo(i*s/4+s,0);g.lineTo(i*s/4,s);g.stroke()}
    for(let i=0;i<5;i++)for(let j=0;j<5;j++){g.fillStyle="rgba(255,220,90,.5)";g.beginPath();g.arc(i*s/4,j*s/4+s/8,4,0,TAU);g.fill()}});
  // 14 terracotta roof tiles
  cell(14,(g,s)=>{g.fillStyle="#8a3a1e";g.fillRect(0,0,s,s);for(let r=0;r<4;r++)for(let k=0;k<5;k++){const x=k*s/4+(r%2?s/8:0)-s/8,y=r*s/4;const gr=g.createLinearGradient(x,0,x+s/4,0);gr.addColorStop(0,"#a84a26");gr.addColorStop(.5,"#e2784a");gr.addColorStop(1,"#a84a26");g.fillStyle=gr;g.beginPath();g.ellipse(x+s/8,y+s/8,s/9,s/7,0,0,TAU);g.fill()}});
  // 15 a lit window facade
  cell(15,(g,s)=>{g.fillStyle="#d8a868";g.fillRect(0,0,s,s);speck(g,60,["rgba(120,70,30,.12)"],2,6);g.fillStyle="#4a2a18";g.fillRect(s*.28,s*.18,s*.44,s*.62);const gr=g.createLinearGradient(0,s*.2,0,s*.78);gr.addColorStop(0,"#ffe6a0");gr.addColorStop(1,"#ffb050");g.fillStyle=gr;g.fillRect(s*.32,s*.22,s*.36,s*.54);
    g.fillStyle="#4a2a18";g.fillRect(s*.49,s*.22,3,s*.54);g.fillRect(s*.32,s*.47,s*.36,3);g.fillStyle="#2a6a3a";g.fillRect(s*.12,s*.18,s*.14,s*.62);g.fillRect(s*.74,s*.18,s*.14,s*.62);g.fillStyle="#e8e0d0";g.fillRect(s*.24,s*.8,s*.52,s*.05)});
  // 16 grass top
  cell(16,(g,s)=>{g.fillStyle="#5aa838";g.fillRect(0,0,s,s);speck(g,240,["#4a9a2a","#6ac048","#78d050","#3e8a24"],1.5,4);speck(g,10,["#ffe24a","#ffffff","#ff7aa0"],2,3)});
  // 17 cellar rock
  cell(17,(g,s)=>{g.fillStyle="#4a3a34";g.fillRect(0,0,s,s);for(let i=0;i<14;i++){const v=R(60,100)|0;g.fillStyle=`rgb(${v},${v*.8|0},${v*.7|0})`;g.beginPath();g.ellipse(R(0,s),R(0,s),R(12,30),R(10,22),R(0,3),0,TAU);g.fill()}speck(g,120,["rgba(0,0,0,.3)","rgba(255,230,200,.07)"],1,3)});
  // 18 parquet
  cell(18,(g,s)=>{for(let i=0;i<8;i++)for(let j=0;j<2;j++){const v=R(-15,15);g.fillStyle=`rgb(${170+v},${118+v},${70+v})`;const x=i*s/8,y=j*s/2+(i%2?s/4:0);g.fillRect(x,y-s/2,s/8-1,s/2-1);g.fillRect(x,y,s/8-1,s/2-1);g.fillRect(x,y+s/2,s/8-1,s/2-1)}});
  // 19 marble
  cell(19,(g,s)=>{g.fillStyle="#e8e2da";g.fillRect(0,0,s,s);g.strokeStyle="rgba(120,110,120,.35)";g.lineWidth=1.5;for(let i=0;i<7;i++){g.beginPath();let x=R(0,s),y=0;g.moveTo(x,y);while(y<s){x+=R(-10,10);y+=R(6,14);g.lineTo(x,y)}g.stroke()}});
  // 20 water
  cell(20,(g,s)=>{const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,"#3ab0c8");gr.addColorStop(1,"#1a6a90");g.fillStyle=gr;g.fillRect(0,0,s,s);g.strokeStyle="rgba(220,250,255,.5)";g.lineWidth=2;for(let i=0;i<14;i++){const x=R(0,s),y=R(0,s);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y-4,x+16,y);g.stroke()}});
  // 21 lava
  cell(21,(g,s)=>{g.fillStyle="#d82a06";g.fillRect(0,0,s,s);for(let i=0;i<30;i++){const gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,"#ffe060");gr.addColorStop(1,"rgba(255,120,0,0)");g.save();g.translate(R(0,s),R(0,s));g.scale(R(8,22),R(6,14));g.fillStyle=gr;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();g.restore()}speck(g,30,["rgba(60,0,0,.5)"],2,6)});
  // 22 leaves
  cell(22,(g,s)=>{g.fillStyle="#3a7a2a";g.fillRect(0,0,s,s);for(let i=0;i<120;i++){g.fillStyle=pick(["#4a9a34","#2e6a22","#5aae3e","#6ab848"]);g.save();g.translate(R(0,s),R(0,s));g.rotate(R(0,TAU));g.beginPath();g.ellipse(0,0,7,3,0,0,TAU);g.fill();g.restore()}});
  // 23 bark
  cell(23,(g,s)=>{g.fillStyle="#6a4a30";g.fillRect(0,0,s,s);g.strokeStyle="rgba(40,25,15,.6)";g.lineWidth=2;for(let i=0;i<18;i++){g.beginPath();let x=R(0,s);g.moveTo(x,0);for(let y=0;y<=s;y+=16){x+=R(-4,4);g.lineTo(x,y)}g.stroke()}});
  // 24 barrel
  cell(24,(g,s)=>{for(let i=0;i<8;i++){const v=R(-14,14);g.fillStyle=`rgb(${120+v},${66+v},${34+v})`;g.fillRect(i*s/8,0,s/8,s);g.fillStyle="rgba(0,0,0,.3)";g.fillRect(i*s/8,0,1.5,s)}g.fillStyle="#3a3a3e";for(const y of[.14,.82]){g.fillRect(0,y*s,s,9)}g.fillStyle="rgba(255,255,255,.2)";for(const y of[.14,.82])g.fillRect(0,y*s,s,2)});
  // 25 bookshelf
  cell(25,(g,s)=>{g.fillStyle="#5a3a20";g.fillRect(0,0,s,s);for(let r=0;r<3;r++){let x=4;while(x<s-8){const w=R(6,13),h=R(26,38);g.fillStyle=pick(["#c83a2a","#2a5aa8","#2a8a4a","#e8b02a","#6a2a8a","#e8e0d0","#1a1a1a"]);g.fillRect(x,r*s/3+s/3-4-h,w,h);g.fillStyle="rgba(255,255,255,.3)";g.fillRect(x+1,r*s/3+s/3-h,w-2,2);x+=w+1}g.fillStyle="#3a2410";g.fillRect(0,r*s/3+s/3-4,s,6)}});
  // 26 classroom window with sky
  cell(26,(g,s)=>{const gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,"#7ac0f0");gr.addColorStop(1,"#d8f0ff");g.fillStyle=gr;g.fillRect(0,0,s,s);g.fillStyle="#fff";for(const[x,y]of[[30,40],[90,70]]){g.beginPath();g.arc(x,y,12,0,TAU);g.arc(x+14,y-4,14,0,TAU);g.arc(x+28,y,11,0,TAU);g.fill()}
    g.fillStyle="#5a9a4a";g.beginPath();g.moveTo(0,s);g.quadraticCurveTo(s*.3,s*.6,s*.6,s*.85);g.quadraticCurveTo(s*.8,s*.7,s,s*.8);g.lineTo(s,s);g.fill();g.strokeStyle="#e8e4dc";g.lineWidth=8;g.strokeRect(4,4,s-8,s-8);g.beginPath();g.moveTo(s/2,0);g.lineTo(s/2,s);g.moveTo(0,s/2);g.lineTo(s,s/2);g.stroke()});
  // 27 map of Italy poster
  cell(27,(g,s)=>{g.fillStyle="#f2e8d0";g.fillRect(0,0,s,s);g.fillStyle="#9ac8e8";g.fillRect(8,8,s-16,s-16);g.fillStyle="#6aa84a";g.beginPath();const P=[[40,20],[70,18],[82,30],[70,40],[72,52],[86,70],[98,84],[104,96],[96,100],[88,92],[78,90],[80,104],[72,108],[70,96],[60,80],[48,62],[40,48],[32,34]];g.moveTo(P[0][0],P[0][1]);for(const p of P)g.lineTo(p[0],p[1]);g.fill();
    g.beginPath();g.ellipse(58,106,10,6,0,0,TAU);g.fill();g.beginPath();g.ellipse(26,78,6,12,0,0,TAU);g.fill();g.fillStyle="#c81a2a";g.font="700 12px Georgia";g.fillText("ITALIA",s-56,s-14)});
  // 28 the Pineapple King's banner
  cell(28,(g,s)=>{g.fillStyle="#5a0a2a";g.fillRect(0,0,s,s);g.strokeStyle="#ffcf3a";g.lineWidth=4;g.strokeRect(6,6,s-12,s-12);g.fillStyle="#ffb020";g.beginPath();g.ellipse(s/2,s*.6,s*.18,s*.24,0,0,TAU);g.fill();g.fillStyle="#3aa84a";for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(s/2,s*.38);g.lineTo(s/2+i*10,s*.14);g.lineTo(s/2+i*4,s*.38);g.fill()}
    g.strokeStyle="#7a4a0a";g.lineWidth=2;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(s/2+i*10-15,s*.4);g.lineTo(s/2+i*10+15,s*.82);g.stroke()}});
  // 29 cheese/pizza top
  cell(29,(g,s)=>{g.fillStyle="#c8301a";g.fillRect(0,0,s,s);speck(g,40,["#ffe8a0","#fff2c0","#ffd870"],5,11);speck(g,9,["#a81a12"],8,10);speck(g,14,["#3a8a2a"],2,4)});
  // 30 eye (white, pupil, angry lid on top)
  cell(30,(g,s)=>{g.fillStyle="#fff";g.fillRect(0,0,s,s);g.fillStyle="#111";g.beginPath();g.arc(s*.5,s*.55,s*.2,0,TAU);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(s*.44,s*.48,s*.06,0,TAU);g.fill()});
  // 31 stone path / cobbles
  cell(31,(g,s)=>{g.fillStyle="#6a6260";g.fillRect(0,0,s,s);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=R(120,160)|0;g.fillStyle=`rgb(${v},${v-8},${v-16})`;g.beginPath();g.ellipse(i*s/4+s/8+R(-3,3),j*s/4+s/8+R(-3,3),s/9,s/10,R(0,1),0,TAU);g.fill()}});
  // 32 vines rows
  cell(32,(g,s)=>{g.fillStyle="#6a8a3a";g.fillRect(0,0,s,s);for(let r=0;r<6;r++){g.fillStyle=r%2?"#3a6a2a":"#8a6a3a";g.fillRect(0,r*s/6,s,s/12)}speck(g,30,["#5a2a6a"],2,3)});
  // 33 sunflower field
  cell(33,(g,s)=>{g.fillStyle="#3a7a2a";g.fillRect(0,0,s,s);for(let i=0;i<40;i++){const x=R(0,s),y=R(0,s);g.fillStyle="#ffd020";g.beginPath();g.arc(x,y,5,0,TAU);g.fill();g.fillStyle="#5a3a10";g.beginPath();g.arc(x,y,2,0,TAU);g.fill()}});
  // 34 snow top, 36 mountain rock, 37 kitchen wall tiles
  cell(34,(g,s)=>{g.fillStyle="#f4f8ff";g.fillRect(0,0,s,s);speck(g,140,["#e0eaf8","#ffffff","#d0dcf0"],1.5,4);speck(g,20,["#bcd8f8"],1,2)});
  cell(35,(g,s)=>{g.fillStyle="#a8d8f0";g.fillRect(0,0,s,s);g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=1.5;for(let i=0;i<10;i++){g.beginPath();g.moveTo(R(0,s),R(0,s));g.lineTo(R(0,s),R(0,s));g.stroke()}});
  cell(36,(g,s)=>{g.fillStyle="#6a6a74";g.fillRect(0,0,s,s);for(let i=0;i<16;i++){const v=R(80,130)|0;g.fillStyle=`rgb(${v},${v},${v+8})`;g.beginPath();g.ellipse(R(0,s),R(0,s),R(10,26),R(8,18),R(0,3),0,TAU);g.fill()}speck(g,60,["rgba(0,0,0,.25)","rgba(255,255,255,.1)"],1,3)});
  cell(37,(g,s)=>{g.fillStyle="#c8c0b0";g.fillRect(0,0,s,s);for(let r=0;r<4;r++)for(let k=-1;k<3;k++){const x=k*s/2+(r%2?s/4:0)+2,y=r*s/4+2;g.fillStyle="#f4f0e8";g.fillRect(x,y,s/2-4,s/4-4);g.fillStyle="rgba(255,255,255,.7)";g.fillRect(x+2,y+2,s/2-10,3)}});
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  if(ANISO)gl.texParameterf(gl.TEXTURE_2D,ANISO.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
// ---------- the shared models ----------
function buildMeshes(){const M={};const mk=(n,f)=>{const m=MB();f(m);M[n]=upload(m)};
  mk("box",m=>box(m,-.5,-.5,-.5,.5,.5,.5,"#ffffff",0));
  for(const[n,c]of[["brick",2],["dblk",3],["used",4],["wood",8],["stone",5],["flag",9],["pine",13],["barrel",24]])mk("box_"+n,m=>box(m,-.5,-.5,-.5,.5,.5,.5,"#ffffff",c));
  mk("sph",m=>sph(m,0,0,0,1,1,1,"#ffffff",0,18,12));
  mk("sphL",m=>sph(m,0,0,0,1,1,1,"#ffffff",0,10,7));
  mk("pine",m=>sph(m,0,0,0,1,1,1,"#ffffff",13,18,12,(x,y,z)=>[Math.atan2(x,z)/TAU*3+1.5,(1-y)*1.2]));
  mk("eye",m=>sph(m,0,0,0,1,1,1,"#ffffff",30,12,8,(x,y,z)=>[.5+x*.5,.5-y*.5]));
  mk("cyl",m=>cyl(m,0,0,0,1,1,"#ffffff",0,16,0));
  mk("cylL",m=>cyl(m,0,0,0,1,1,"#ffffff",0,8,0));
  mk("cone",m=>lathe(m,0,0,0,[[0,0],[1,0],[1,0],[0,1]],"#ffffff",0,12));
  mk("cap",m=>{lathe(m,0,0,0,[[0,0],[.38,-.03],[.5,-.12],[.5,-.88],[.38,-.97],[0,-1]],"#ffffff",0,12)});
  // Dueck's head: the face photo projected on the front, skin behind
  mk("head",m=>{sph(m,0,0,0,1,1,1,"#ffffff",1,24,16,(x,y,z)=>z>-.05?[.5+x*.62,.52-y*.6]:[x>0?.97:.03,.6],0,Math.PI);});
  mk("hair",m=>{sph(m,0,0,0,1,1,1,"#ffffff",0,20,8,null,0,Math.PI*.5)});
  mk("coin",m=>{const s0=m.n;lathe(m,0,0,0,[[0,-.07],[.42,-.07],[.46,-.05],[.46,.05],[.42,.07],[0,.07]],"#ffffff",0,22);for(let i=s0;i<m.n;i++){const o=i*12;for(const k of[0,3]){const y=m.v[o+k+1],z=m.v[o+k+2];m.v[o+k+1]=-z;m.v[o+k+2]=y}}discZ(m,0,0,.071,.4,"#ffffff",7);discZ(m,0,0,-.071,.4,"#ffffff",7,20,-1)});
  mk("slice",m=>{const p=[[0,-.62],[-.5,.42],[.5,.42]],z=.1;const i0=m.n;for(const[x,y]of p)vt(m,x,y,z,0,0,1,[1,1,1],.5+x,.5-y*.85,12);m.i.push(i0,i0+1,i0+2);const i1=m.n;for(const[x,y]of p)vt(m,x,y,-z,0,0,-1,[1,1,1],.5+x,.5-y*.85,12);m.i.push(i1,i1+2,i1+1);
    for(let k=0;k<3;k++){const a=p[k],b=p[(k+1)%3],n=v3.norm([b[1]-a[1],-(b[0]-a[0]),0]);quad(m,[a[0],a[1],-z],[b[0],b[1],-z],[b[0],b[1],z],[a[0],a[1],z],n,k===1?"#e8a030":"#ffcf3a",0)}
    lathe(m,0,.42,0,[[0,-.0],[.12,0],[.12,0],[0,0]],"#fff",0,4)});
  mk("plane",m=>{const W="#fafaf6";const T=(a,b,c_,col)=>{const n=v3.norm(v3.cross(v3.sub(b,a),v3.sub(c_,a))),i=m.n;vt(m,...a,...n,C(col),0,0,0);vt(m,...b,...n,C(col),1,0,0);vt(m,...c_,...n,C(col),0,1,0);m.i.push(i,i+1,i+2)};
    T([.6,0,0],[-.5,0,.5],[-.5,-.05,0],W);T([.6,0,0],[-.5,-.05,0],[-.5,0,-.5],W);T([.6,0,0],[-.5,-.05,0],[-.5,-.22,0],"#e8e4dc");T([-.2,.01,.2],[-.5,.01,.5],[-.5,.01,.3],"#d0302a")});
  mk("spike",m=>{sph(m,0,0,0,.62,.62,.62,"#ffffff",0,14,10);for(let i=0;i<26;i++){const y=1-2*(i+.5)/26,r=Math.sqrt(1-y*y),th=i*2.4;const d=[Math.cos(th)*r,y,Math.sin(th)*r];
    const t1=v3.norm(v3.cross(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),t2=v3.cross(d,t1),tip=d.map(v=>v*1.08),b=.6,w=.14;const ps=[0,1,2,3].map(k=>{const a=k/4*TAU;return d.map((v,j)=>v*b+(t1[j]*Math.cos(a)+t2[j]*Math.sin(a))*w)});
    for(let k=0;k<4;k++){const a=ps[k],c_=ps[(k+1)%4],n=v3.norm(v3.cross(v3.sub(c_,a),v3.sub(tip,a))),i=m.n;vt(m,...a,...n,[.95,.9,.8],0,0,0);vt(m,...c_,...n,[.95,.9,.8],0,0,0);vt(m,...tip,...n,[1,1,.95],0,0,0);m.i.push(i,i+1,i+2)}}});
  mk("leaf",m=>{const i=m.n;vt(m,0,0,0,0,0,1,[1,1,1],0,0,0);vt(m,-.12,.5,0,0,0,1,[1,1,1],0,0,0);vt(m,0,1,0,0,0,1,[1,1,1],0,0,0);vt(m,.12,.5,0,0,0,1,[1,1,1],0,0,0);m.i.push(i,i+1,i+2,i,i+2,i+3)});
  mk("pipe",m=>{cyl(m,0,0,0,.82,1,"#ffffff",0,20)});
  mk("pipeTop",m=>{lathe(m,0,0,0,[[.6,.98],[.6,0],[.98,0],[1,.05],[1,.95],[.98,1],[.6,1]],"#ffffff",0,22)});
  mk("cup",m=>{lathe(m,0,0,0,[[0,0],[.26,0],[.3,.05],[.36,.42],[.38,.48],[.34,.48],[.3,.1],[0,.12]],"#ffffff",0,18);disc(m,0,.4,0,.33,"#3a1a08",0,16,1);
    lathe(m,0,-.04,0,[[0,0],[.55,0],[.6,.04],[.5,.06],[0,.04]],"#ffffff",0,20)});
  mk("handle",m=>{for(let i=0;i<10;i++){const a=i/9*Math.PI;sph(m,.36+Math.sin(a)*.12,.26+Math.cos(a)*.12,0,.04,.04,.04,"#ffffff",0,6,4)}});
  mk("pizza",m=>{cyl(m,0,0,0,.55,.08,"#e2a860",0,24);disc(m,0,.081,0,.48,"#ffffff",29,24,1);lathe(m,0,.06,0,[[.48,0],[.55,.03],[.56,.06],[.5,.07],[.48,.03]],"#d89050",0,24)});
  mk("moka",m=>{lathe(m,0,0,0,[[0,0],[.3,0],[.34,.04],[.28,.36],[.22,.42],[.3,.48],[.36,.86],[.3,.92],[.16,.98],[.06,1.04],[0,1.06]],"#ffffff",0,8)});
  mk("cannolo",m=>{lathe(m,0,0,0,[[0,-.55],[.16,-.55],[.2,-.45],[.2,.45],[.16,.55],[0,.55]],"#d89a4a",0,14);sph(m,0,-.58,0,.15,.08,.15,"#fff6e0",0,10,6);sph(m,0,.58,0,.15,.08,.15,"#fff6e0",0,10,6)});
  mk("hat",m=>{lathe(m,0,0,0,[[0,0],[.22,0],[.24,.02],[.24,.22],[.3,.3],[.32,.4],[.26,.48],[.14,.52],[0,.53]],"#ffffff",0,16)});
  mk("glow",m=>sph(m,0,0,0,1,1,1,"#ffffff",64*2,12,8));
  mk("pole",m=>cyl(m,0,0,0,1,1,"#ffffff",0,10));
  mk("flagc",m=>{for(let i=0;i<8;i++){const x0=i/8,x1=(i+1)/8;quad(m,[x0,0,0],[x1,0,0],[x1,1,0],[x0,1,0],[0,0,1],"#ffffff",9,[[x0,1],[x1,1],[x1,0],[x0,0]])}});
  mk("crown",m=>{lathe(m,0,0,0,[[.5,0],[.55,.25],[.5,.26],[.45,.02]],"#ffd23a",0,16);for(let i=0;i<6;i++){const a=i/6*TAU;lathe(m,Math.sin(a)*.5,.2,Math.cos(a)*.5,[[0,0],[.12,0],[0,.3]],"#ffd23a",0,4);sph(m,Math.sin(a)*.5,.52,Math.cos(a)*.5,.06,.06,.06,"#ff3a5a",64,6,4)}});
  return M}
// ---------- renderer ----------
let QL=2,SHN=2048,VW=0,VH=0,DPR=1,quadVAO=null,ptVAO=null,ptBuf=null,PTS=[],LIGHTS=[],pass="main",VP=null,LVP=null,EYE=[0,0,20],TIME=0;
function initGL(){if(gl)return true;cv=$("slgl");hud=$("slhud");hg=hud.getContext("2d");
  try{gl=cv.getContext("webgl2",{antialias:false,alpha:false,depth:true,powerPreference:"high-performance",preserveDrawingBuffer:false})}catch(e){gl=null}if(!gl)return false;
  EXTF=!!gl.getExtension("EXT_color_buffer_float");ANISO=gl.getExtension("EXT_texture_filter_anisotropic");
  PR.m=prog(VS,FS);PR.d=prog(VSD,FSD);PR.sky=prog(VSQ,FSSKY);PR.br=prog(VSQ,FSBR);PR.bl=prog(VSQ,FSBL);PR.cmp=prog(VSQ,INK.glsl(FSCMP,"toon"));PR.pt=prog(VSPT,FSPT);
  TEX=paintAtlas();MESH=buildMeshes();
  quadVAO=gl.createVertexArray();gl.bindVertexArray(quadVAO);const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  ptVAO=gl.createVertexArray();gl.bindVertexArray(ptVAO);ptBuf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ptBuf);gl.bufferData(gl.ARRAY_BUFFER,4*8*3000,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,32,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,32,28);gl.bindVertexArray(null);
  return true}
function mkTex(w,h,fl,filt=gl.LINEAR){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,fl?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,fl?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,filt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,filt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function mkFB(t){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return f}
function freeFBs(){for(const k in FB_){const o=FB_[k];if(o instanceof WebGLTexture)gl.deleteTexture(o);else if(o instanceof WebGLFramebuffer)gl.deleteFramebuffer(o);else if(o instanceof WebGLRenderbuffer)gl.deleteRenderbuffer(o)}FB_={}}
function resize(){const q=slS().q;QL=q;const dm=q===2?Math.min(devicePixelRatio||1,2):q===1?Math.min(devicePixelRatio||1,1.5):Math.min(devicePixelRatio||1,1)*.85;
  const w=Math.max(2,Math.round(cv.clientWidth*dm)),h=Math.max(2,Math.round(cv.clientHeight*dm));const hw=Math.round(hud.clientWidth*Math.min(devicePixelRatio||1,2)),hh=Math.round(hud.clientHeight*Math.min(devicePixelRatio||1,2));
  if(hud.width!==hw||hud.height!==hh){hud.width=hw;hud.height=hh}
  if(w===VW&&h===VH&&FB_.q===q)return;VW=w;VH=h;DPR=dm;cv.width=w;cv.height=h;freeFBs();FB_.q=q;
  const fl=EXTF;FB_.sceneT=mkTex(w,h,fl);FB_.scene=mkFB(FB_.sceneT);
  FB_.sD=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,FB_.sD);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.scene);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,FB_.sD,0);
  if(q===2){FB_.ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.ms);const ns=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));
    FB_.msC=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FB_.msC);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ns,fl?gl.RGBA16F:gl.RGBA8,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,FB_.msC);
    FB_.msD=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,FB_.msD);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ns,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,FB_.msD);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){gl.deleteFramebuffer(FB_.ms);delete FB_.ms}}
  const bw=Math.max(1,w>>1),bh=Math.max(1,h>>1),cw=Math.max(1,w>>3),ch=Math.max(1,h>>3);FB_.bw=bw;FB_.bh=bh;FB_.cw=cw;FB_.ch=ch;
  FB_.aT=mkTex(bw,bh,fl);FB_.a=mkFB(FB_.aT);FB_.bT=mkTex(bw,bh,fl);FB_.b=mkFB(FB_.bT);FB_.cT=mkTex(cw,ch,fl);FB_.c=mkFB(FB_.cT);FB_.dT=mkTex(cw,ch,fl);FB_.d=mkFB(FB_.dT);
  if(q>0){SHN=q===2?2048:1024;FB_.shT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,FB_.shT);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SHN,SHN,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    FB_.sh=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.sh);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,FB_.shT,0)}
  else{FB_.shT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,FB_.shT);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1,1,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
// one draw: the current model matrix, a tint, and optional glow / fixed atlas cell / shininess
function draw(me,col,em=0,cell=-1,shin=24,alpha=1){if(typeof me==="string")me=MESH[me];if(!me)return;
  if(pass==="depth"){gl.uniformMatrix4fv(PR.d.u.uM,false,MM)}else{const u=PR.m.u;gl.uniformMatrix4fv(u.uM,false,MM);const c=col?C(col):[1,1,1];gl.uniform3f(u.uTint,c[0],c[1],c[2]);gl.uniform1f(u.uEm,em);gl.uniform1f(u.uCell,cell);gl.uniform1f(u.uSm,shin);gl.uniform1f(u.uAlpha,alpha)}
  gl.bindVertexArray(me.vao);gl.drawElements(gl.TRIANGLES,me.n,gl.UNSIGNED_INT,0)}
// shorthand: draw mesh at a spot with a scale
function put(me,x,y,z,sx,sy,sz,col,em,cell,shin){push();tr(x,y,z);sc(sx,sy==null?sx:sy,sz==null?sx:sz);draw(me,col,em,cell,shin);pop()}
function pt(x,y,z,c,a,s){if(PTS.length<3000*8)PTS.push(x,y,z,c[0],c[1],c[2],a,s)}
function quadDraw(){gl.bindVertexArray(quadVAO);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
// the whole frame: shadow map, sky, world, particles, bloom, grade
function renderFrame(cam,env,drawWorld,post){if(!gl)return;resize();TIME=performance.now()/1000;
  const asp=VW/VH,fov=cam.fov||.62;const P_=M4.persp(fov,asp,.5,260);const V_=M4.look(cam.eye,cam.at,[0,1,0]);VP=M4.mul(P_,V_);EYE=cam.eye;
  const sd=v3.norm(env.sun);const c0=cam.at;const le=[c0[0]+sd[0]*60,c0[1]+sd[1]*60,c0[2]+sd[2]*60];const LV=M4.look(le,c0,[0,1,0]);const ext=cam.shadowExt||26;LVP=M4.mul(M4.ortho(-ext,ext,-ext*.8,ext*.8,1,140),LV);
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
  if(QL>0&&FB_.sh){pass="depth";gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.sh);gl.viewport(0,0,SHN,SHN);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(PR.d.p);gl.uniformMatrix4fv(PR.d.u.uL,false,LVP);
    gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(2,4);reset();drawWorld(true);gl.disable(gl.POLYGON_OFFSET_FILL)}
  pass="main";gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.ms||FB_.scene);gl.viewport(0,0,VW,VH);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  // sky
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.useProgram(PR.sky.p);const sk=env.sky;const su=PR.sky.u;gl.uniform3fv(su.uA,C(sk[0]));gl.uniform3fv(su.uB,C(sk[1]));gl.uniform3fv(su.uCc,C(sk[2]));gl.uniform3fv(su.uSunCol,C(env.sunGlow||"#000000"));
  const sp=env.sunP||[2,2];gl.uniform2f(su.uSunP,sp[0],sp[1]);gl.uniform1f(su.uStars,env.stars||0);gl.uniform1f(su.uAsp,asp);gl.uniform1f(su.uTime,TIME);quadDraw();
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  // world
  const p=PR.m,u=p.u;gl.useProgram(p.p);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uL,false,LVP);gl.uniform3fv(u.uSun,sd);gl.uniform3fv(u.uSunC,C(env.sunC));gl.uniform3fv(u.uSky,C(env.amb[0]));gl.uniform3fv(u.uGnd,C(env.amb[1]));
  gl.uniform3fv(u.uFog,C(env.fog));gl.uniform3fv(u.uEye,cam.eye);gl.uniform1f(u.uFogN,env.fogN);gl.uniform1f(u.uFogF,env.fogF);gl.uniform1f(u.uTime,TIME);gl.uniform1f(u.uShad,QL>0?1.2/SHN:0);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,TEX);gl.uniform1i(u.uT,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,FB_.shT);gl.uniform1i(u.uS,1);gl.activeTexture(gl.TEXTURE0);
  // the eight nearest lamps
  const ls=LIGHTS.map(l=>[l,Math.abs(l.x-c0[0])+Math.abs(l.y-c0[1])*.5]).filter(a=>a[1]<l_max(a[0])).sort((a,b)=>a[1]-b[1]).slice(0,8).map(a=>a[0]);
  const pl=new Float32Array(32),pc=new Float32Array(24);ls.forEach((l,i)=>{pl.set([l.x,l.y,l.z,l.r],i*4);const c=C(l.c),k=l.k==null?1:l.k;pc.set([c[0]*k,c[1]*k,c[2]*k],i*3)});gl.uniform4fv(u.uPL,pl);gl.uniform3fv(u.uPC,pc);gl.uniform1i(u.uNP,ls.length);
  reset();drawWorld(false);
  // particles (added light)
  if(PTS.length){gl.useProgram(PR.pt.p);gl.uniformMatrix4fv(PR.pt.u.uVP,false,VP);gl.uniform1f(PR.pt.u.uH,VH/(2*Math.tan(fov/2)));gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
    gl.bindVertexArray(ptVAO);gl.bindBuffer(gl.ARRAY_BUFFER,ptBuf);gl.bufferSubData(gl.ARRAY_BUFFER,0,new Float32Array(PTS));gl.drawArrays(gl.POINTS,0,PTS.length/8);gl.depthMask(true);gl.disable(gl.BLEND)}
  PTS.length=0;
  // resolve, bloom, grade
  gl.disable(gl.DEPTH_TEST);
  if(FB_.ms){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,FB_.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,FB_.scene);gl.blitFramebuffer(0,0,VW,VH,0,0,VW,VH,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
  const bl=QL>0;
  if(bl){gl.useProgram(PR.br.p);gl.bindFramebuffer(gl.FRAMEBUFFER,FB_.a);gl.viewport(0,0,FB_.bw,FB_.bh);gl.bindTexture(gl.TEXTURE_2D,FB_.sceneT);gl.uniform1i(PR.br.u.uT,0);gl.uniform1f(PR.br.u.uThr,EXTF?env.bloomT||.95:.86);quadDraw();
    gl.useProgram(PR.bl.p);const blur=(src,dst,w,h,dx,dy)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst);gl.viewport(0,0,w,h);gl.bindTexture(gl.TEXTURE_2D,src);gl.uniform1i(PR.bl.u.uT,0);gl.uniform2f(PR.bl.u.uD,dx/w,dy/h);quadDraw()};
    blur(FB_.aT,FB_.b,FB_.bw,FB_.bh,1,0);blur(FB_.bT,FB_.a,FB_.bw,FB_.bh,0,1);
    blur(FB_.aT,FB_.d,FB_.cw,FB_.ch,1.5,0);blur(FB_.dT,FB_.c,FB_.cw,FB_.ch,0,1.5);blur(FB_.cT,FB_.d,FB_.cw,FB_.ch,2.5,0);blur(FB_.dT,FB_.c,FB_.cw,FB_.ch,0,2.5)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,VW,VH);gl.useProgram(PR.cmp.p);const cu=PR.cmp.u;
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,FB_.sceneT);gl.uniform1i(cu.uT,0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,FB_.aT);gl.uniform1i(cu.uB1,1);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,FB_.cT);gl.uniform1i(cu.uB2,2);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,FB_.sD);gl.uniform1i(cu.uDp,3);INK.bind3(gl,cu,.5,260,VW,VH);gl.activeTexture(gl.TEXTURE0);
  gl.uniform1f(cu.uBl,bl?(env.bloom||.8)*(EXTF?1:.6):0);gl.uniform1f(cu.uVig,env.vig||.14);gl.uniform1f(cu.uSat,env.sat||1.15);gl.uniform1f(cu.uExp,env.exp||.95);gl.uniform1f(cu.uFade,post.fade||0);gl.uniform1f(cu.uHurt,post.hurt||0);gl.uniform1f(cu.uAsp,asp);gl.uniform3fv(cu.uTintG,C(env.grade||"#ffffff"));quadDraw();
  gl.bindVertexArray(null)}
const l_max=l=>l.r+24;
// ---------- the levels ----------
// tiles: 0 air, 1 ground, 2 brick, 3 Dueck block, 4 hard block, 5 one-way platform, 6 pipe, 7 spikes
const TH={
 hills:{n:["Tuscan Hills","Colline Toscane"],sky:["#2a7ae0","#86c4f6","#eaf6ff"],sun:[-.45,.8,.55],sunP:[.8,.82],sunGlow:"#fff0c0",sunC:[1.08,1.0,.86],amb:["#7a98c0","#3a4428"],fog:"#b8d4ee",fogN:90,fogF:380,top:16,side:6,song:"hills",grade:"#fff8ee"},
 cellar:{n:["The Wine Cellar","La Cantina"],sky:["#050304","#0e0808","#1a0e0a"],sun:[-.3,.9,.35],sunP:[2,2],sunC:[.55,.46,.38],amb:["#8a6c5c","#3e2a20"],fog:"#1a0e0a",fogN:26,fogF:70,top:17,side:17,song:"cave",ceil:1,grade:"#fff0e0",bloom:1.1},
 sky:{n:["Above the Vineyards","Sopra i Vigneti"],sky:["#2a2470","#e8706a","#ffd0a0"],sun:[.5,.45,.6],sunP:[.25,.42],sunGlow:"#ffb070",sunC:[1.5,1.05,.75],amb:["#b090c0","#7a4a40"],fog:"#f0a890",fogN:40,fogF:180,top:16,side:6,song:"sky",grade:"#fff0e4"},
 school:{n:["Dueck's Classroom","L'Aula di Dueck"],sky:["#e8e4dc","#e8e4dc","#e8e4dc"],sun:[-.35,.8,.6],sunP:[2,2],sunC:[.85,.82,.76],amb:["#8e8a82","#4e463c"],fog:"#d6cfc0",fogN:50,fogF:160,top:11,side:18,song:"school",grade:"#ffffff"},
 venice:{n:["Venice by Night","Venezia di Notte"],sky:["#03050f","#0c1638","#2a2a5e"],sun:[.4,.75,.5],sunP:[.22,.8],sunGlow:"#c8d8ff",stars:1,sunC:[.5,.56,.8],amb:["#4a5a8a","#1a1a2a"],fog:"#121a38",fogN:35,fogF:150,top:31,side:19,song:"night",liquid:20,grade:"#f0f2ff",bloom:1.1},
 castle:{n:["The Pineapple King's Castle","Il Castello dell'Ananas"],sky:["#0a0204","#2a0606","#601206"],sun:[-.3,.85,.4],sunP:[2,2],sunC:[.62,.42,.36],amb:["#8a5048","#4a1a10"],fog:"#2a0806",fogN:30,fogF:90,top:5,side:5,song:"castle",liquid:21,ceil:1,grade:"#fff0e8",bloom:1.2}};
function LB(w,th,H=24){b={w,h:H,T:new Uint8Array(w*H),cont:{},ents:[],coins:[],pipes:[],deco:[],pzs:[],th,cp:null,goal:null,start:[3,3],boss:null};
  b.set=(x,y,v)=>{if(x>=0&&x<w&&y>=0&&y<H)b.T[y*w+x]=v};
  b.gnd=(x0,x1,h)=>{for(let x=x0;x<x1;x++)for(let y=0;y<h;y++)b.set(x,y,1)};
  b.ceil=(x0,x1,h)=>{for(let x=x0;x<x1;x++)for(let y=H-h;y<H;y++)b.set(x,y,1)};
  b.fill=(x0,y0,x1,y1,v=1)=>{for(let x=x0;x<x1;x++)for(let y=y0;y<y1;y++)b.set(x,y,v)};
  b.blk=(x,y,s)=>{[...s].forEach((c,i)=>{const X=x+i;if(c==="B")b.set(X,y,2);else if(c==="M"){b.set(X,y,2);b.cont[X+","+y]="multi"}else if(c==="?"){b.set(X,y,3);b.cont[X+","+y]="coin"}else if(c==="P"){b.set(X,y,3);b.cont[X+","+y]="power"}
    else if(c==="r")b.set(X,y,8);else if(c==="b")b.set(X,y,9);else if(c==="!")b.set(X,y,10);else if(c===">")b.set(X,y,11);else if(c==="<")b.set(X,y,12);
    else if(c==="U"){b.set(X,y,3);b.cont[X+","+y]="up"}else if(c==="S"){b.set(X,y,3);b.cont[X+","+y]="star"}else if(c==="H")b.set(X,y,4);else if(c==="=")b.set(X,y,5);else if(c==="^")b.set(X,y,7);else if(c==="o")b.coins.push([X+.5,y+.5])})};
  b.co=(x,y,n,dy=0)=>{for(let i=0;i<n;i++)b.coins.push([x+i+.5,y+.5+(dy?Math.sin(i/(n-1||1)*Math.PI)*dy:0)])};
  b.top=x=>{if(x<0||x>=b.w)return 0;let y=0;while(y<b.h){const t=b.T[y*b.w+x];if(t===1||t===4||t===6||t===11||t===12)y++;else break}return y};
  b.pipe=(x,h)=>{const y0=b.top(x);b.fill(x,y0,x+2,y0+h,6);b.pipes.push({x,y0,h})};
  b.stairs=(x,n,d=1)=>{const y0=b.top(x);for(let i=0;i<n;i++){const hh=d>0?i+1:n-i;b.fill(x+i,y0,x+i+1,y0+hh,4)}};
  b.plat=(x0,x1,y)=>{for(let x=x0;x<x1;x++)b.set(x,y,5)};
  b.e=(t,x,y,o={})=>b.ents.push({t,x,y:y==null?b.top(Math.floor(x)):y,...o});
  b.mov=(x,y,w_,dx,dy,per,o={})=>b.ents.push({t:"mov",x,y,w:w_,dx,dy,per,...o});
  b.fallp=(x,y,w_)=>b.ents.push({t:"fall",x,y,w:w_});
  b.spring=x=>b.ents.push({t:"spr",x:x+.5,y:b.top(x)});
  b.fbar=(x,y,n,sp=1.6)=>{b.set(x,y,4);b.ents.push({t:"fbar",x:x+.5,y:y+.5,n,sp})};
  b.pz=(x,y)=>b.pzs.push([x,y]);b.cpAt=x=>b.cp=[x,b.top(x)];b.goalAt=x=>b.goal=[x,b.top(x)];
  b.tower=(x0,x1,y0,n,wd=5)=>{const out=[];let x=x0+1,d=1;for(let k=0;k<n;k++){const y=y0+k*3;out.push([x,y]);b.blk(x,y,"=".repeat(wd));let nx=x+d*(wd+2);if(nx<x0||nx+wd>x1){d=-d;nx=x+d*(wd+2);if(nx<x0||nx+wd>x1)nx=x}x=nx}return out};
  b.can=(x,h=2)=>{const y0=b.top(x);b.fill(x,y0,x+1,y0+h,4);b.ents.push({t:"can",x:x+.5,y:y0+h-.5})};
  b.belt=(x0,x1,y,d)=>{for(let x=x0;x<x1;x++)b.set(x,y,d>0?11:12)};
  b.arena=(x,hp)=>{const y=b.top(x-1)||4;b.gnd(x,x+34,4);b.fill(x,0,x+2,Math.max(y,9),4);b.fill(x+34,4,x+36,b.h,4);b.boss={x:x+24,y:4,x0:x+3,x1:x+33,hp};b.goal=null};
  return b}
TH.alps={n:["The Dolomites","Le Dolomiti"],sky:["#1a5ad0","#7ab8f0","#f0f8ff"],sun:[-.4,.8,.5],sunP:[.78,.84],sunGlow:"#ffffff",sunC:[1.35,1.3,1.25],amb:["#b8d0f0","#7a8aa0"],fog:"#e0ecf8",fogN:80,fogF:330,top:34,side:36,song:"sky",ice:1,snow:1,grade:"#f4f8ff"};
TH.alpsN={...TH.alps,n:["Moon over the Alps","Luna sulle Alpi"],sky:["#02040c","#0a1a40","#2a3a6a"],sunP:[.24,.8],sunGlow:"#d8e4ff",stars:1,sunC:[.55,.62,.85],amb:["#4a5a8a","#2a2a3a"],fog:"#16204a",song:"night",bloom:1.1};
TH.kitchen={n:["Nonna's Kitchen","La Cucina della Nonna"],sky:["#f2e6d0","#f2e6d0","#f2e6d0"],sun:[-.35,.8,.6],sunP:[2,2],sunC:[.88,.82,.72],amb:["#948878","#504236"],fog:"#dccfb4",fogN:50,fogF:160,top:11,side:37,song:"school",grade:"#fff6ea"};
const WORLDS=[["Tuscany","Toscana"],["The City","La Città"],["Kitchen and Alps","Cucina e Alpi"],["The King","Il Re"]];
const LVL=[
 // ===== World 1: Tuscany =====
 {n:["Tuscan Hills","Colline Toscane"],th:"hills",f:b=>{b.gnd(0,46,3);b.blk(9,6,"?");b.blk(13,6,"B?BPB");b.blk(15,10,"?");b.e("pin",20);b.pipe(23,2);b.pipe(30,3);b.e("pin",27);b.e("pin",36);b.blk(36,7,"BMB");b.pz(30.5,10.4);b.co(5,5,3);
   b.gnd(49,56,3);b.gnd(58,82,3);b.stairs(52,4,1);b.stairs(58,4,-1);b.co(55,9,3,1.2);b.blk(64,6,"BBB?BB");b.blk(66,10,"B?B");b.e("pin",66);b.e("pin",68);b.e("pin",73);
   b.spring(76);b.co(74,12,5);b.pz(77,15);b.cpAt(84);b.gnd(82,100,3);b.blk(88,6,"?B?");b.e("pin",92);b.e("pin",95);b.gnd(100,112,5);b.co(102,8,4,1);
   b.gnd(112,116,5);b.gnd(119,124,5);b.pz(117.5,9.5);b.co(113,8,3);b.gnd(124,164,4);b.pipe(128,2);b.e("pin",133);b.blk(134,8,"BBPBB");b.e("pin",140);b.e("pin",146);b.e("pin",148);b.blk(146,8,"BUB");
   b.stairs(156,8,1);b.gnd(166,212,4);b.goalAt(172)}},
 {n:["The Wine Cellar","La Cantina"],th:"cellar",mech:["Snail shells","Gusci di lumaca"],f:b=>{b.gnd(0,30,2);b.ceil(0,214,3);b.blk(6,6,"?P?");b.e("sna",14);b.e("pin",22);b.e("pin",24);b.co(10,4,5);b.fill(26,2,28,5,4);b.e("pin",29);
   b.gnd(33,48,2);b.blk(34,6,"BBBBBB");b.blk(36,10,"=====");b.pz(38,12.6);b.e("chs",40);b.e("sna",45);b.fill(50,0,52,6,4);b.gnd(52,72,2);b.blk(55,6,"BMB");b.e("pin",58);b.e("pin",60);b.e("chs",66);b.e("sna",69);
   b.fill(64,8,70,9,2);b.co(64,9,6);b.gnd(75,80,2);b.gnd(83,90,2);b.gnd(93,110,2);b.cpAt(96);b.blk(100,6,"?B?B?");b.e("mbl",106);b.e("sna",104);
   b.gnd(110,140,4);b.blk(114,8,"HHHHHHHH");b.e("chs",118,9);b.e("chs",120,9);b.co(115,9.5,6);b.pz(117,5.2);b.blk(126,8,"BPB");b.e("pin",130);b.e("pin",134);b.e("mbl",138);
   b.gnd(144,150,4);b.gnd(154,160,6);b.gnd(164,172,4);b.blk(146,9,"U");b.mov(173,5,2,0,5,3.6);b.gnd(178,214,4);b.e("chs",184);b.e("sna",188);b.pz(176,13);b.co(173,11,3);b.stairs(192,6,1);b.goalAt(204)}},
 {n:["Olive Grove Cliffs","Scogliere degli Ulivi"],th:"hills",mech:["Wall jumps","Rimbalzi sui muri"],f:b=>{b.gnd(0,20,3);b.blk(8,6,"?P?");b.e("pin",15);b.gnd(20,24,9);b.gnd(26,30,13);b.co(26,15,4);b.spring(18);b.gnd(30,52,3);b.pz(28,16.2);
   b.e("pin",36);b.e("pin",40);b.fill(46,6,47,14,1);b.gnd(50,52,14);b.co(47,8,3);b.co(47,11,3);b.gnd(52,90,3);b.e("pin",56);b.blk(57,6,"BMB");
   b.fill(64,6,65,15,1);b.gnd(68,70,15);b.pz(66.5,13);b.cpAt(74);b.e("pin",80);b.e("pin",82);b.e("pig",86,9);b.blk(82,7,"B?B?B");
   b.gnd(90,104,6);b.spring(94);b.fill(98,9,99,19,1);b.gnd(102,104,19);b.pz(100.5,17);b.gnd(104,124,4);b.e("chs",110);b.e("pin",116);b.blk(114,8,"U");
   b.gnd(124,128,8);b.gnd(130,134,12);b.gnd(136,140,8);b.co(130,14,4);b.gnd(140,190,4);b.e("pin",146);b.e("sna",150);b.e("pin",154);b.stairs(160,7,1);b.goalAt(174)}},
 {n:["Above the Vineyards","Sopra i Vigneti"],th:"sky",mech:["Moving platforms","Piattaforme mobili"],f:b=>{b.gnd(0,14,3);b.gnd(18,24,5);b.co(14,8,4,1);b.gnd(28,34,4);b.blk(29,8,"?P?");b.e("pin",31);b.mov(36,5,3,6,0,3.6);b.co(37,8,6);b.gnd(46,52,6);b.e("pig",50,11);
   b.fallp(55,6,2);b.fallp(59,7,2);b.fallp(63,8,2);b.pz(64,11.3);b.gnd(68,80,5);b.cpAt(72);b.e("pin",76);b.e("sna",78);b.blk(73,9,"BMB");b.mov(82,6,3,0,6,4);b.e("pig",88,13);b.gnd(88,94,10);b.co(89,12,4);
   b.mov(97,9,3,8,0,4.4);b.e("pig",104,12);b.gnd(110,116,7);b.blk(111,11,"U");b.spring(114);b.pz(114.5,18.5);b.co(113,15,3);b.fallp(119,7,2);b.fallp(123,8,2);b.fallp(127,9,2);b.fallp(131,8,2);b.e("pig",128,13);
   b.gnd(135,150,5);b.e("pin",140);b.e("pin",143);b.blk(139,9,"B?B");b.mov(152,5,3,6,3,3.8);b.gnd(162,170,7);b.pz(166,11.8);b.blk(165,11,"H");b.e("pig",172,12);b.mov(172,7,3,7,0,3.6);b.gnd(184,214,5);b.stairs(188,6,1);b.goalAt(200)}},
 {n:["The Castle Gate","La Porta del Castello"],th:"castle",mech:["Fire bars and the King","Barre di fuoco e il Re"],f:b=>{b.gnd(0,20,5);b.ceil(0,200,3);b.blk(8,9,"?P?");b.fbar(14,9,5,1.5);b.gnd(23,28,5);b.e("pod",21.5,0);b.gnd(31,40,6);b.fbar(35,6,5,-1.8);b.e("chs",38);b.e("pod",29.5,0);
   b.gnd(43,48,5);b.gnd(51,56,7);b.e("pod",49.5,0);b.co(44,9,4);b.fill(58,14,72,21,1);b.gnd(58,72,4);b.e("pin",62);b.e("pin",64);b.e("chs",68);b.pz(65,6.4);b.fbar(70,8,4,1.3);
   b.cpAt(74);b.gnd(72,80,4);b.mov(81,4,3,7,0,3.6);b.e("pod",86,0);b.gnd(92,100,5);b.blk(94,9,"?S?");b.fbar(97,5,6,1.6);b.fallp(102,6,2);b.fallp(106,7,2);b.fallp(110,6,2);b.pz(108,11.4);b.e("pod",104.5,0);
   b.gnd(114,124,5);b.fbar(118,9,5,-1.5);b.blk(115,9,"U");b.mov(126,5,2,0,6,3.4);b.gnd(130,140,10);b.pz(135,13.4);b.arena(140,2);b.blk(146,8,"P")}},
 // ===== World 2: the City =====
 {n:["Dueck's Classroom","L'Aula di Dueck"],th:"school",mech:["Paper planes","Aeroplanini di carta"],f:b=>{b.gnd(0,214,2);const desk=(x,y,w_)=>{b.plat(x,x+w_,y);b.deco.push({k:"desk",x,y,w:w_})};desk(8,5,4);desk(15,7,4);b.blk(16,11,"?P?");b.e("pin",22);b.e("pap",30,9);
   b.fill(26,2,28,8,4);b.deco.push({k:"shelf",x:26,y:2,w:2,h:6});b.e("pin",33);b.e("sna",36);desk(38,5,5);desk(45,8,4);b.co(45,9,4);b.pz(47,12.5);b.e("pap",50,8);b.fill(52,2,58,4,4);b.deco.push({k:"shelf",x:52,y:2,w:6,h:2});
   b.fill(56,4,58,8,4);b.deco.push({k:"shelf",x:56,y:4,w:2,h:4});b.e("pin",62);b.e("pin",64);b.blk(62,6,"BBMBB");b.cpAt(70);b.e("pap",76,10);b.e("pap",82,6);desk(78,5,4);desk(84,8,3);desk(89,11,3);b.pz(90.5,14);b.co(84,9,3);
   b.e("chs",94);b.e("pin",98);b.fill(100,2,102,6,4);b.deco.push({k:"shelf",x:100,y:2,w:2,h:4});b.fill(104,2,106,9,4);b.deco.push({k:"shelf",x:104,y:2,w:2,h:7});b.co(102,8,2);b.blk(108,7,"B?BUB");b.e("sna",112);
   for(let i=0;i<6;i++)b.set(118+i*3,2,7);b.co(118,5,17);b.e("pap",126,7);b.e("pap",134,9);desk(138,5,4);b.e("pin",146);b.e("pin",148);b.e("chs",152);b.pz(153.5,3.6);b.fill(150,4,151,7,4);b.fill(156,2,157,7,4);b.fill(150,7,157,8,4);
   b.spring(160);b.co(159,9,3);b.stairs(170,7,1);b.goalAt(188)}},
 {n:["Venice by Night","Venezia di Notte"],th:"venice",mech:["Gondolas","Gondole"],f:b=>{b.gnd(0,18,4);b.blk(8,8,"?P?");b.e("pin",14);b.mov(20,2,4,8,0,4.4,{k:"gondola"});b.gnd(34,46,5);b.e("pin",38);b.e("sna",42);b.gnd(46,52,8);b.co(46,10,6);
   b.mov(54,3,4,8,0,4,{k:"gondola"});b.e("pig",60,11);b.gnd(68,74,6);b.pz(71,12.5);b.blk(70,10,"H");b.gnd(76,90,4);b.cpAt(80);b.e("pin",84);b.e("chs",87);b.blk(84,8,"BMB");
   b.gnd(92,96,7);b.gnd(98,102,9);b.gnd(104,108,7);b.co(96,12,8);b.e("pig",100,14);b.mov(110,2,4,9,0,4.6,{k:"gondola"});b.pz(116,7);b.gnd(124,150,4);b.e("pin",128);b.e("pin",130);b.e("mbl",140);b.blk(132,8,"?U?");
   b.e("pig",146,10);b.fallp(152,6,2);b.fallp(156,7,2);b.fallp(160,6,2);b.pz(158,10.5);b.gnd(165,214,4);b.e("sna",170);b.stairs(176,6,1);b.goalAt(190)}},
 {n:["Detention","In Punizione"],th:"school",mech:["Switch blocks","Blocchi interruttore"],f:b=>{b.gnd(0,30,2);b.blk(5,5,"?P?");b.blk(11,5,"!");b.blk(14,6,"bbb");b.blk(18,9,"bbb");b.pz(19.5,12.4);b.fill(26,2,28,9,8);b.e("pin",22);
   b.blk(29,5,"!");for(let x=30;x<46;x++)b.set(x,1,8);b.co(32,4,12);b.e("pap",42,8);b.gnd(46,60,2);b.e("pin",50);b.e("pin",54);b.blk(51,6,"B?B");
   b.blk(57,5,"!");b.blk(60,1,"bbbbbb");b.gnd(66,100,2);b.cpAt(68);b.fill(76,2,78,10,4);b.deco.push({k:"shelf",x:76,y:2,w:2,h:8});b.blk(69,4,"bb");b.blk(72,7,"bbbb");b.co(72,8,4);
   b.e("chs",84);b.e("sna",88);b.blk(90,6,"rrrrr");b.blk(90,10,"bbbbb");b.blk(92,14,"!");b.pz(95,15);b.blk(86,6,"B?B");b.e("pap",96,10);
   b.blk(97,5,"!");b.blk(100,1,"bbbbbbbbbbbb");b.gnd(112,140,2);b.blk(118,6,"BUB");b.e("pin",124);b.e("pin",126);b.e("pap",130,8);
   b.blk(136,5,"!");b.blk(140,1,"rrrrrrrrrrrr");b.co(141,4,10);b.gnd(152,200,2);b.pz(146,5);b.stairs(160,7,1);b.goalAt(176)}},
 {n:["Rooftops of Venice","Tetti di Venezia"],th:"venice",mech:["Meatball cannons","Cannoni a polpette"],f:b=>{b.gnd(0,20,6);b.blk(8,10,"?P?");b.can(16);b.gnd(23,30,8);b.co(20,11,3);b.gnd(33,44,7);b.can(40,2);b.e("pin",36);
   b.gnd(47,52,9);b.pz(49.5,14);b.gnd(55,68,6);b.can(62,3);b.e("pin",58);b.blk(58,10,"BMB");b.cpAt(66);b.mov(70,4,3,7,0,3.8,{k:"gondola"});b.gnd(82,96,5);b.can(88);b.can(94,3);b.e("chs",85);
   b.gnd(99,104,8);b.gnd(107,112,10);b.co(104,12,3);b.pz(112.5,14.5);b.gnd(115,130,6);b.can(122,2);b.can(128,4);b.blk(118,10,"?U?");b.e("pig",120,13);
   b.fallp(132,6,2);b.fallp(136,7,2);b.gnd(140,190,5);b.can(146,2);b.e("pin",150);b.e("sna",153);b.pz(146.5,10.5);b.stairs(160,6,1);b.goalAt(174)}},
 {n:["Tower of Pineapples","La Torre degli Ananas"],th:"castle",mech:["The King again","Di nuovo il Re"],f:b=>{b.gnd(0,18,5);b.ceil(0,190,3);b.blk(7,9,"?P?");b.blk(13,9,"!");b.blk(18,4,"rrrr");b.gnd(22,30,5);b.e("pod",20,0);b.fbar(26,9,5,1.6);
   b.blk(30,4,"bbbbb");b.blk(34,8,"!");b.gnd(35,44,5);b.can(42,2);b.pz(32,7.4);b.e("chs",38);b.gnd(48,54,6);b.e("pod",46,0);b.fbar(51,10,5,-1.7);b.gnd(57,70,5);b.cpAt(60);b.e("pin",64);b.e("pin",66);b.blk(64,9,"B?B");
   b.mov(72,4,3,8,0,3.8);b.e("pod",76,0);b.gnd(86,96,6);b.fbar(91,6,6,1.4);b.pz(91,12.2);b.gnd(99,104,7);b.gnd(107,112,8);b.e("pod",97.5,0);b.e("pod",105.5,0);b.blk(108,12,"U");b.gnd(112,118,8);b.arena(118,3);b.blk(124,8,"P");b.pz(136,9)}},
 // ===== World 3: kitchen and Alps =====
 {n:["Nonna's Kitchen","La Cucina della Nonna"],th:"kitchen",mech:["Conveyor belts","Nastri trasportatori"],f:b=>{b.gnd(0,24,2);b.blk(6,5,"?P?");b.belt(12,20,2,1);b.e("pin",18);b.gnd(24,28,2);b.belt(28,40,1,-1);b.gnd(28,40,1);b.co(30,4,8);b.e("pin",34);
   b.gnd(40,52,2);b.blk(42,5,"<<<<<<");b.blk(46,9,">>>>>");b.pz(50,11.5);b.e("chs",48);b.e("pin",44,6);b.gnd(52,56,4);b.belt(56,70,3,1);b.gnd(56,70,3);b.e("pin",62);b.e("pin",66);b.blk(60,7,"BMB");
   b.gnd(70,90,3);b.cpAt(74);b.blk(78,6,"<<<<");b.blk(83,9,"<<<<");b.blk(88,12,"<<<<");b.pz(90,15);b.co(78,7,4);b.e("sna",84);b.gnd(90,94,3);b.belt(94,108,2,-1);b.gnd(94,108,2);b.e("mbl",104);b.e("mbl",107);
   b.gnd(108,140,2);b.blk(114,6,"?U?");b.gnd(140,190,2);b.e("pin",118);b.e("chs",122);for(let i=0;i<4;i++)b.set(126+i*2,2,7);b.belt(125,134,5,1);b.pz(132,7.5);b.e("pin",136);b.stairs(146,7,1);b.goalAt(164)}},
 {n:["The Dolomites","Le Dolomiti"],th:"alps",mech:["Slippery ice","Ghiaccio scivoloso"],f:b=>{b.gnd(0,30,4);b.blk(10,8,"?P?");b.e("pin",18);b.e("pin",22);b.gnd(33,38,5);b.gnd(41,46,6);b.gnd(49,62,5);b.co(38,9,3);b.e("sna",55);b.pz(46,10.5);
   b.gnd(65,68,7);b.gnd(71,74,9);b.gnd(77,80,7);b.co(71,11,3);b.gnd(80,100,5);b.cpAt(84);b.e("chs",90);b.e("pin",95);b.blk(90,9,"BMB");b.gnd(103,106,5);b.gnd(109,112,5);b.gnd(115,118,5);b.pz(112.5,9.5);
   b.gnd(118,140,5);b.e("pin",124);b.e("pin",127);b.blk(126,9,"?U?");b.e("pig",132,11);b.gnd(144,148,8);b.gnd(152,156,11);b.pz(154,15);b.gnd(156,200,5);b.e("sna",162);b.stairs(168,6,1);b.goalAt(182)}},
 {n:["The Pizza Oven","Il Forno a Legna"],th:"kitchen",mech:["Belts and fire","Nastri e fuoco"],f:b=>{b.gnd(0,20,2);b.blk(7,5,"?P?");b.gnd(20,24,2);b.belt(24,44,2,1);b.gnd(24,44,2);b.fbar(32,7,5,1.6);b.e("pin",40);b.co(26,5,6);
   b.gnd(44,48,2);b.blk(48,4,"<<<<<<<<");b.e("pod",50,0);b.e("pod",54,0);b.fbar(52,8,4,-1.4);b.pz(52,10.5);b.gnd(56,70,2);b.cpAt(58);b.blk(62,5,"BMB");b.e("chs",66);
   b.belt(70,82,4,-1);b.fill(70,0,82,4,1);b.blk(74,8,"!");b.blk(84,4,"rrrr");b.blk(84,8,"bbbb");b.gnd(88,104,2);b.pz(86,10.5);b.fbar(96,6,6,1.2);b.e("pin",100);b.blk(92,6,"U");
   b.belt(104,120,2,1);b.gnd(104,120,2);for(let i=0;i<3;i++)b.set(108+i*4,2,7);b.e("mbl",118);b.gnd(120,190,2);b.pz(130,6);b.blk(128,5,"H");b.e("pin",136);b.stairs(144,7,1);b.goalAt(160)}},
 {n:["Moon over the Alps","Luna sulle Alpi"],th:"alpsN",mech:["Low gravity","Gravità bassa"],lowG:1,f:b=>{b.gnd(0,20,4);b.blk(8,9,"?P?");b.gnd(26,30,6);b.gnd(36,40,9);b.gnd(46,50,12);b.co(30,12,6);b.e("pig",42,15);b.pz(44,18);
   b.gnd(56,72,4);b.e("pin",62);b.e("pin",66);b.gnd(78,82,8);b.gnd(88,90,13);b.gnd(96,110,5);b.cpAt(100);b.pz(89,19);b.e("pig",84,15);b.blk(104,9,"BUB");
   b.gnd(118,121,7);b.gnd(128,131,10);b.gnd(138,141,7);b.e("pig",124,13);b.e("pig",134,15);b.gnd(148,190,4);b.pz(134.5,17.4);b.e("chs",156);b.stairs(162,6,1);b.goalAt(176)}},
 {n:["The Frozen Fortress","La Fortezza Gelata"],th:"castle",mech:["The King, angrier","Il Re, più arrabbiato"],ice:1,f:b=>{b.gnd(0,16,5);b.ceil(0,190,3);b.blk(6,9,"?P?");b.belt(16,28,5,1);b.fill(16,0,28,5,1);b.fbar(22,10,4,1.8);b.gnd(31,38,6);b.e("pod",29.5,0);b.can(36,2);
   b.blk(40,5,"rrrr");b.blk(41,9,"!");b.blk(44,9,"bbbb");b.gnd(48,60,5);b.pz(46,12);b.cpAt(52);b.e("chs",56);b.fbar(58,9,5,-1.6);b.mov(62,5,3,6,0,3.4);b.e("pod",66,0);
   b.gnd(72,80,6);b.belt(80,90,6,-1);b.fill(80,0,90,6,1);b.e("pin",86);b.pz(85,9.5);b.fbar(88,10,4,1.6);b.gnd(93,100,7);b.e("pod",91.5,0);b.blk(96,11,"U");b.gnd(100,104,7);b.arena(104,3);b.blk(110,8,"P");b.pz(112,10)}},
 // ===== World 4: the King =====
 {n:["The Storm","La Tempesta"],th:"sky",mech:["Auto-scrolling","Scorrimento automatico"],auto:3.2,f:b=>{b.gnd(0,18,4);b.blk(8,8,"?P?");b.gnd(22,26,5);b.gnd(30,34,7);b.e("pig",30,11);b.gnd(38,42,5);b.mov(44,5,3,0,5,3);b.gnd(50,58,8);b.pz(54,12.5);
   b.fallp(61,7,2);b.fallp(65,6,2);b.fallp(69,7,2);b.e("pig",66,11);b.gnd(73,86,5);b.cpAt(76);b.e("pin",82);b.blk(80,9,"BUB");b.gnd(90,94,8);b.gnd(98,102,11);b.pz(100,15);b.gnd(106,110,8);b.e("pig",104,14);
   b.mov(112,6,3,7,0,3);b.gnd(124,130,5);b.e("pin",127);b.gnd(134,138,7);b.fallp(141,7,2);b.fallp(145,8,2);b.pz(146,12);b.gnd(150,190,5);b.stairs(156,6,1);b.goalAt(170)}},
 {n:["The Flooded Cellar","La Cantina Allagata"],th:"cellar",mech:["Rising water","L'acqua sale"],H:70,rise:.62,liq:20,f:b=>{const W=34;b.gnd(0,W,2);b.fill(0,0,2,70,4);b.fill(W-2,0,W,70,4);b.blk(8,6,"?P?");b.start=[5,2];
   const r=b.tower(2,32,4,19);b.blk(r[6][0]+1,r[6][1]+4,"BMB");b.e("pin",r[3][0]+2,r[3][1]+1);b.e("pin",r[8][0]+2,r[8][1]+1);b.e("pin",r[13][0]+2,r[13][1]+1);b.e("pig",16,33);b.e("pig",12,48);
   b.pz(r[5][0]+2.5,r[5][1]+3.4);b.pz(r[11][0]+2.5,r[11][1]+3.4);b.pz(r[16][0]+2.5,r[16][1]+3.4);b.blk(r[9][0]+2,r[9][1]+4,"U");b.co(r[2][0],r[2][1]+2,4);b.co(r[12][0],r[12][1]+2,4);
   const top=r[18][1];b.fill(2,top+3,32,top+4,4);for(let x=2;x<32;x++)if(Math.abs(x-(r[18][0]+2))<3)b.set(x,top+3,0);b.goal=[22,top+4];b.cp=null}},
 {n:["Cannon Peak","Il Picco dei Cannoni"],th:"alps",mech:["Everything at once","Tutto insieme"],f:b=>{b.gnd(0,20,4);b.blk(8,8,"?P?");b.can(16,2);b.gnd(23,40,5);b.can(30,3);b.can(37,2);b.e("pin",26);b.blk(32,10,"!");b.blk(34,7,"rrr");b.blk(26,10,"bbb");b.pz(27,12.5);
   b.gnd(43,46,6);b.gnd(49,52,8);b.gnd(55,70,6);b.cpAt(58);b.can(64,2);b.e("chs",61);b.e("sna",67);b.blk(62,10,"BMB");b.gnd(73,76,8);b.mov(78,8,3,6,0,3.4);b.gnd(90,100,9);b.can(97,2);b.pz(94,13.5);
   b.gnd(103,106,7);b.gnd(109,112,5);b.gnd(115,140,5);b.can(122,3);b.can(132,2);b.e("pin",126);b.e("pin",128);b.blk(126,9,"?U?");b.e("pig",136,11);b.gnd(144,148,8);b.pz(146,12);b.gnd(152,196,5);b.can(160,2);b.stairs(166,6,1);b.goalAt(180)}},
 {n:["The Grand Gauntlet","La Grande Sfida"],th:"kitchen",mech:["The last test","L'ultima prova"],auto:3.4,f:b=>{b.gnd(0,20,2);b.blk(8,5,"?P?");b.belt(20,32,2,1);b.gnd(20,32,2);b.fbar(26,7,4,1.6);b.gnd(32,36,2);b.blk(38,4,"<<<<<<");b.e("pod",37,0);b.e("pod",43,0);b.pz(41,8);
   b.gnd(46,60,2);b.blk(50,5,"!");b.blk(54,2,"rrrr");b.blk(56,6,"bbbb");b.can(58,2);b.gnd(60,64,2);b.cpAt(62);for(let i=0;i<3;i++)b.set(66+i*3,2,7);b.gnd(64,76,2);b.belt(64,76,5,-1);b.co(66,8,8);
   b.gnd(80,84,4);b.gnd(88,92,6);b.gnd(96,100,4);b.e("pod",86,0);b.e("pod",94,0);b.pz(94,10);b.gnd(100,126,2);b.blk(104,5,"?U?");b.can(110,2);b.e("chs",116);b.e("mbl",120);b.fbar(122,6,5,-1.5);b.pz(118,9.5);
   b.gnd(126,170,2);b.stairs(134,7,1);b.goalAt(150)}},
 {n:["The Pineapple Throne","Il Trono dell'Ananas"],th:"castle",mech:["Rising lava, then the King","Lava che sale, poi il Re"],H:64,rise:.6,liq:21,riseMax:46,f:b=>{b.gnd(0,30,5);b.fill(0,0,2,64,4);b.fill(28,8,30,48,4);b.blk(8,9,"?P?");b.start=[5,5];
   const r=b.tower(2,28,8,14);b.fbar(r[5][0]+2,r[5][1]+5,4,1.6);b.fbar(r[10][0]+2,r[10][1]+5,4,-1.6);b.e("pin",r[4][0]+2,r[4][1]+1);b.e("pin",r[8][0]+2,r[8][1]+1);b.pz(r[7][0]+2.5,r[7][1]+3.4);b.pz(r[12][0]+2.5,r[12][1]+3.4);b.blk(r[11][0]+2,r[11][1]+4,"U");
   const top=r[13][1];b.fill(r[13][0]>14?2:16,top+3,r[13][0]>14?14:28,top+4,4);b.fill(28,top+3,70,top+4,4);b.fill(30,0,32,top+3,4);b.boss={x:56,y:top+4,x0:34,x1:68,hp:4};b.fill(68,top+4,70,64,4);b.pz(40,top+8);b.blk(36,top+8,"P");b.goal=null}}];
// ---------- turning a level into 3D ----------
const ZF=1.5,ZB=-2.6;
let LV=null;
const srnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function tAt(x,y){if(!LV)return 0;x=Math.floor(x);y=Math.floor(y);if(x<0||x>=LV.w)return 4;if(y<0||y>=LV.h)return 0;return LV.T[y*LV.w+x]}
let SW=0;const solidT=t=>t===1||t===2||t===3||t===4||t===6||t===10||t===11||t===12||(t===8&&!SW)||(t===9&&SW);
function cypress(m,x,y,z,h,r){cyl(m,x,y,z,.08*r,.4,"#5a3a20",0,6);sph(m,x,y+.4+h/2,z,.5*r,h/2,.5*r,"#2a5a2a",22,10,8)}
function olive(m,x,y,z,s,R_){lathe(m,x,y,z,[[.16*s,0],[.12*s,.5*s],[.14*s,1*s],[.06*s,1.4*s]],"#7a6a50",23,8);for(let i=0;i<6;i++)sph(m,x+(R_()-.5)*1.6*s,y+1.4*s+R_()*.8*s,z+(R_()-.5)*1.2*s,.6*s,.45*s,.6*s,"#8aa878",22,10,7)}
function house(m,x,y,z,w,h,d,col){box(m,x,y,z-d/2,x+w,y+h,z+d/2,col,[0,0,0,0,15,0],8,.5);roof(m,x,x+w,y+h,z,d,h*.35,"#c8603a",14,.3)}
function cloud(m,x,y,z,s,R_,col="#ffffff"){for(let i=0;i<6;i++)sph(m,x+(i-2.5)*s*.7,y+Math.sin(i/5*Math.PI)*s*.4+R_()*s*.2,z+R_()*s*.4,s*(.7+R_()*.4),s*(.55+R_()*.3),s*.6,col,64,10,7)}
// a checkpoint must stand on something solid with headroom, or a respawn falls straight back into the pit
function safeSpot(b,x0,y0){const at=(x,y)=>x<0||x>=b.w||y<0||y>=b.h?0:b.T[y*b.w+x],stand=t=>[1,2,3,4,5,6,11,12].includes(t);let best=null,bd=1e9;
  for(let dx=0;dx<=10;dx++)for(const x of dx?[x0+dx,x0-dx]:[x0])for(let y=1;y<b.h-2;y++){if(!stand(at(x,y-1))||at(x,y)||at(x,y+1)||at(x,y+2))continue;const d=dx*3+Math.abs(y-y0);if(d<bd){bd=d;best=[x,y]}}
  return best||[x0,y0]}
function buildLevel(i){const D=LVL[i],b=LB(240,D.th,D.H||24);D.f(b);const th=TH[b.th];SW=0;
  {let mx=0;for(let y=0;y<b.h;y++)for(let x=0;x<b.w;x++)if(b.T[y*b.w+x]&&!(th.ceil&&y>=b.h-3))mx=Math.max(mx,x);if(b.goal)mx=Math.max(mx,b.goal[0]+20);if(b.boss)mx=Math.max(mx,b.boss.x1+4);
   const W2=Math.min(b.w,mx+2);if(W2<b.w){const T2=new Uint8Array(W2*b.h);for(let y=0;y<b.h;y++)for(let x=0;x<W2;x++)T2[y*W2+x]=b.T[y*b.w+x];b.T=T2;b.w=W2}}
  if(b.cp)b.cp=safeSpot(b,b.cp[0],b.cp[1]);
  LV={i,D,ice:!!(th.ice||D.ice),lowG:!!D.lowG,auto:D.auto||0,rise:D.rise||0,riseMax:D.riseMax||999,w:b.w,h:b.h,T:b.T,cont:b.cont,th:b.th,TH:th,pipes:b.pipes,deco:b.deco,start:b.start,cp:b.cp,goal:b.goal,boss:b.boss,fires:[],bump:{},b};LIGHTS=[];
  // the playfield
  const m=MB(),far=MB(),R_=srnd(i*977+13),grassy=th.top===16;
  const top=x=>{x=Math.max(0,Math.min(b.w-1,x));let y=0;while(y<b.h&&b.T[y*b.w+x]===1)y++;return y};   // solid ground only: pipes and crates are thin, so scenery behind them must not stand on their tops
  for(let y=0;y<b.h;y++)for(let x=0;x<b.w;x++){const t=b.T[y*b.w+x];if(!t)continue;
    const up=y+1<b.h?b.T[(y+1)*b.w+x]:0,dn=y>0?b.T[(y-1)*b.w+x]:1,lf=x>0?b.T[y*b.w+x-1]:1,rt=x+1<b.w?b.T[y*b.w+x+1]:1;
    if(t===1){const ceilTile=y>=b.h-4&&th.ceil,exposed=up!==1&&!ceilTile;let sk=32|(lf===1?2:0)|(rt===1?1:0)|(up===1?4:0)|(dn===1||y===0?8:0);
      const sc_=th.side,shade=exposed?"#ffffff":"#e6e2dc";
      if(exposed&&grassy){box(m,x,y,ZB,x+1,y+.72,ZF,shade,sc_,sk|4);box(m,x,y+.72,ZB,x+1,y+1,ZF+.12,"#ffffff",16,(lf===1&&b.top(x-1)===y+1?2:0)|(rt===1&&b.top(x+1)===y+1?1:0)|8|32);
        if(R_()<.35)for(let k=0;k<5;k++){const gx=x+R_(),gz=ZF-R_()*.4;quad(m,[gx-.06,y+1,gz],[gx+.06,y+1,gz],[gx,y+1+.12+R_()*.14,gz],[gx,y+1+.12,gz],[0,0,1],"#5ab83a",0)}}
      else box(m,x,y,ZB,x+1,y+1,ZF,shade,[sc_,sc_,th.top,sc_,sc_,sc_],sk)}
    else if(t===4){const sk=(lf===4?2:0)|(rt===4?1:0)|(up===4?4:0)|(dn===4?8:0);box(m,x+.01,y+.01,-.5,x+.99,y+.99,.5,"#ffffff",b.th==="castle"?5:4,sk)}
    else if(t===5&&!b.deco.some(d=>d.k==="desk"&&x>=d.x&&x<d.x+d.w&&y===d.y)){box(m,x,y+.7,-1.1,x+1,y+1,1.1,"#ffffff",8);if(lf!==5)box(m,x+.1,y-.6,-.9,x+.3,y+.7,-.7,"#6a4a2a",0);if(rt!==5)box(m,x+.7,y-.6,-.9,x+.9,y+.7,-.7,"#6a4a2a",0)}
    else if(t===7){box(m,x,y,-.6,x+1,y+.2,.6,"#5a5a60",0);for(let k=0;k<2;k++)for(let j=0;j<2;j++)lathe(m,x+.25+k*.5,y+.2,-.25+j*.5,[[0,0],[.2,0],[.2,0],[0,.62]],"#c8ccd8",0,8)}}
  for(const ex of[0,b.w-1]){const hh=top(ex);if(hh&&!th.ceil||hh&&th.ceil)box(m,ex?b.w:-30,0,ZB,ex?b.w+30:0,hh,ZF,"#ffffff",[th.side,th.side,th.top,th.side,th.side,th.side],0)}
  if(th.ceil)box(m,-30,b.h-3,ZB,0,b.h,ZF,"#ffffff",th.side,0);
  for(const p of b.pipes){const x=p.x+1,y=p.y0;lathe(m,x,y,0,[[.82,0],[.82,p.h-.42]],"#c8642e",0,22,4);lathe(m,x,y+p.h-.42,0,[[.6,.4],[.6,.42],[.98,.42],[1,.38],[1,.02],[.95,0],[.82,0]],"#d8743a",0,22,4);disc(m,x,y+p.h-.01,0,.6,"#2a1208",0,22,1)
    for(let k=0;k<3;k++)lathe(m,x,y+.3+k*(p.h-.8)/3,0,[[.83,0],[.86,.04],[.86,.12],[.83,.16]],"#a84a1e",0,22)}
  for(const d of b.deco){if(d.k==="desk"){box(m,d.x-.05,d.y+.72,-1.1,d.x+d.w+.05,d.y+1,1.1,"#ffffff",8);for(const lx of[d.x+.15,d.x+d.w-.25])for(const lz of[-.9,.8]){const gy=top(Math.floor(lx));box(m,lx,gy,lz,lx+.1,d.y+.72,lz+.1,"#8a8a90",0)}
      box(m,d.x+.2,d.y+.4,-1,d.x+d.w-.2,d.y+.72,-.95,"#7a7a80",0);if(d.w>=4){box(m,d.x+.6,d.y+1,-.2,d.x+1.4,d.y+1.12,.4,"#e8e0d0",0);box(m,d.x+.6,d.y+1.12,-.2,d.x+1.3,d.y+1.14,.38,"#ffffff",0)}}
    if(d.k==="shelf")box(m,d.x-.02,d.y,-.56,d.x+d.w+.02,d.y+d.h,.56,"#ffffff",[8,8,8,8,25,8],0,1)}
  // goal: flag pole and the trattoria at the end
  if(b.goal){const[gx,gy]=b.goal;box(m,gx-.1,gy,-.5,gx+1.1,gy+1,.5,"#ffffff",4);const hx=gx+8;house(m,hx,gy,-1.4,7,5,4,"#e8c890");box(m,hx+2.8,gy,.62,hx+4.2,gy+2.4,.66,"#4a2a18",0);
    box(m,hx+.8,gy+3,.62,hx+2.2,gy+4.2,.66,"#ffffff",15);box(m,hx+4.8,gy+3,.62,hx+6.2,gy+4.2,.66,"#ffffff",15);box(m,hx+1,gy+2.5,.6,hx+6,gy+2.9,1.4,"#d0302a",0);
    for(let k=0;k<5;k++)box(m,hx+1+k,gy+2.5,1.39,hx+1.5+k,gy+2.9,1.42,"#ffffff",0);LIGHTS.push({x:hx+3.5,y:gy+2.6,z:1.2,r:7,c:"#ffb060",k:1.4})}
  // the world around the level, by theme
  const W=b.w;
  const HL=[],onHill=(x,z,y0)=>{let y=y0;for(const[hx,hy,hz,rx,ry,rz]of HL){const q=1-((x-hx)/rx)**2-((z-hz)/rz)**2;if(q>0)y=Math.max(y,hy+ry*Math.sqrt(q))}return y};
  if(b.th==="hills"||b.th==="sky"){const lo=b.th==="sky"?-14:0,gy=lo+1.97;
    if(b.th==="hills")for(let x=-60;x<W+60;x+=12){quad(far,[x,gy,ZB-.2],[x+12,gy,ZB-.2],[x+12,gy,-34],[x,gy,-34],[0,1,0],"#4a9a30",0);quad(far,[x,gy,-34],[x+12,gy,-34],[x+12,gy,-110],[x,gy,-110],[0,1,0],"#64a848",0)}
    for(let k=0;k<26;k++){const x=k*W/24+R_()*6-10,z=-28-R_()*30,r=12+R_()*14,ry=5+R_()*6+(b.th==="sky"?4:0);HL.push([x,lo-2,z,r,ry,r*.6]);sph(far,x,lo-2,z,r,ry,r*.6,pick(["#6aa848","#7ab850","#5a9a40","#8ab858"]),R_()<.45?33:32,16,8,null,0,Math.PI/2)}
    for(let k=0;k<14;k++){const x=k*W/12+R_()*8-10,z=-70-R_()*30,r=26+R_()*18;sph(far,x,lo-4,z,r,10+R_()*10,r*.5,b.th==="sky"?"#a87890":"#7aa0b8",0,14,7,null,0,Math.PI/2)}
    for(let k=0;k<60;k++){const x=R_()*W,z=-10-R_()*38;cypress(far,x,onHill(x,z,gy)-.15,z,2.4+R_()*2,1.1)}
    for(let k=0;k<7;k++){const x=R_()*W,z=-14-R_()*6;house(far,x,gy-.1,z,3+R_()*2,2.4+R_()*1.4,3,pick(["#e8c890","#f0d8a8","#d8a878"]))}
    if(b.th==="hills"){const bx=W*.6;box(far,bx,0,-92,bx+3,22,-89,"#e0c8a0",0);roof(far,bx,bx+3,22,-90.5,3,3,"#b85a32");for(let k=0;k<10;k++)house(far,bx-14+k*3,gy-.1,-95+R_()*3,3,3+R_()*3,3,"#e8d0a8")}
    for(let k=0;k<22;k++)cloud(far,R_()*W*1.1-10,14+R_()*12,-50-R_()*40,1.6+R_()*1.6,R_,b.th==="sky"?"#ffd8c8":"#ffffff");
    if(b.th==="sky")for(let k=0;k<40;k++)cloud(far,R_()*W,-3-R_()*4,-4-R_()*20,1.6+R_()*2,R_,"#ffe0d0");
    if(b.th==="hills")for(let x=0;x<W;x+=1){const t_=top(x);if(!t_)continue;if(R_()<.12)olive(m,x+R_(),t_,-1.9-R_()*.5,.7+R_()*.3,R_);else if(R_()<.18)for(let k=0;k<3;k++)sph(m,x+R_(),t_+.14,-2.1-R_()*.3,.45+R_()*.2,.42,.4,"#5cb040",22,12,8);
      if(Math.sin(x*.37+i)>.25){box(m,x,t_,-1.9,x+.14,t_+.95,-1.76,"#c89a62",0);if(top(x+1)===t_&&x+1<W&&Math.sin((x+1)*.37+i)>.25)for(const ry of[.34,.68])box(m,x+.14,t_+ry,-1.87,x+1,t_+ry+.13,-1.79,"#dcb27a",0)}if(R_()<.1){const fx=x+R_();cyl(m,fx,t_,-1,.03,.9,"#4a8a2a",0,5);sph(m,fx,t_+.95,-.98,.18,.18,.06,"#ffd020",64,10,6)}}
    if(b.th==="sky")for(let x=0;x<W;x++){const t_=top(x);if(!t_)continue;if(R_()<.2)for(let k=0;k<2;k++){lathe(m,x+R_(),t_,-1.6-R_()*.4,[[.05,0],[.04,1]],"#6a4a2a",0,5);sph(m,x+R_(),t_+1.1,-1.7,.5,.35,.3,"#4a8a30",22,8,6);for(let j=0;j<3;j++)sph(m,x+R_(),t_+.8,-1.4,.07,.07,.07,"#5a2a7a",0,6,4)}
      const y0=t_;let yb=y0;while(yb>0&&b.T[(yb-1)*W+x]===1)yb--;if(yb>0||y0>0){const d=yb>0?0:1;lathe(m,x+.5,yb-1.6-R_(),-.6,[[0,0],[.6,1.6],[.7,1.6]],"#8a5a32",6,6)}}}
  if(b.th==="cellar"||b.th==="castle"){const cs=b.th==="castle";quad(m,[0,-4,ZB-.4],[W,-4,ZB-.4],[W,b.h,ZB-.4],[0,b.h,ZB-.4],[0,0,1],cs?"#8a7a80":"#a08070",cs?5:17,[[0,b.h+4],[W,b.h+4],[W,0],[0,0]]);
    for(let x=4;x<W;x+=cs?9:11){const t_=top(x)||4;const arch=(ax)=>{box(m,ax-.4,0,ZB-.3,ax+.4,b.h,ZB+.2,cs?"#5a5058":"#6a5040",cs?5:17)};arch(x);
      if(cs){if(x%18===4){box(m,x+3,t_+3,ZB-.2,x+5.4,t_+7,ZB-.1,"#ffffff",28,0,.42);}LIGHTS.push({x:x+.9,y:t_+3.2,z:ZB+.9,r:7,c:"#ff7a30",k:1.6});LV.fires.push([x+.9,t_+3.3,ZB+.9]);box(m,x+.7,t_+2.4,ZB+.2,x+1.1,t_+3,ZB+1,"#3a3a3a",0)}
      else{LIGHTS.push({x:x+1.2,y:t_+3,z:ZB+.9,r:8,c:"#ffa050",k:1.5});LV.fires.push([x+1.2,t_+3.1,ZB+.9]);box(m,x+1,t_+2.2,ZB+.2,x+1.4,t_+2.9,ZB+1,"#3a2a1a",0)}}
    if(!cs)for(let x=2;x<W;x+=3+Math.floor(R_()*4)){const t_=top(x);if(!t_||t_>12)continue;const n=1+Math.floor(R_()*3);for(let k=0;k<n;k++){push();const by=t_+.8+k*1.45;
        lathe(m,x+k*.2,by-.8,ZB+.9,[[.5,0],[.62,.3],[.66,.72],[.62,1.14],[.5,1.44]],"#ffffff",24,14)
        ;pop()}if(R_()<.4){box(m,x+1.6,t_,ZB+.1,x+3.6,t_+3,ZB+.6,"#5a3a20",0);for(let r=0;r<4;r++)for(let c=0;c<4;c++)sph(m,x+1.85+c*.5,t_+.4+r*.7,ZB+.55,.1,.1,.18,pick(["#1a3a1a","#3a1a2a","#2a2a1a"]),0,6,4)}}}
  if(b.th==="school"){quad(m,[0,0,ZB-.4],[W,0,ZB-.4],[W,b.h,ZB-.4],[0,b.h,ZB-.4],[0,0,1],"#efe4cc",0);box(m,0,0,ZB-.4,W,1.2,ZB-.3,"#7a5a3a",0);
    for(let x=6;x<W;x+=24){box(m,x,4,ZB-.35,x+10,9,ZB-.3,"#ffffff",10,0,.2);box(m,x-.2,3.8,ZB-.38,x+10.2,4.1,ZB-.1,"#a0a4a8",0);box(m,x+2,3.95,ZB-.2,x+2.5,4.1,ZB-.1,"#ffffff",0);box(m,x+3,3.95,ZB-.2,x+3.6,4.1,ZB-.1,"#2a5aa8",0)}
    for(let x=18;x<W;x+=24){for(let k=0;k<2;k++)box(m,x+k*3.2,5,ZB-.35,x+k*3.2+2.8,10,ZB-.3,"#ffffff",26,0,.36)}
    for(let x=0;x<W;x+=48){box(m,x+14,9.6,ZB-.34,x+17,11.6,ZB-.3,"#ffffff",9,0,.34);sph(m,x+30,12,ZB-.3,.9,.9,.1,"#ffffff",0,20,6);box(m,x+40,5,ZB-.34,x+43,8,ZB-.3,"#ffffff",27,0,.34)}
    for(let x=10;x<W;x+=20)LIGHTS.push({x,y:13,z:2,r:14,c:"#fff4e0",k:.25})}
  if(b.th==="venice"){for(let x=-6;x<W+6;){const w_=4+Math.floor(R_()*4),h=8+R_()*9,z=-6-R_()*4,col=pick(["#d8905a","#e8b878","#c86a4a","#e8d0a0","#b8584a"]);
      box(far,x,-3,z-3,x+w_,h,z,col,[0,0,0,0,15,0],0,.5);roof(far,x,x+w_,h,z-1.5,3,1.2,"#9a4a2a",14,.2);if(R_()<.4)LIGHTS.push({x:x+w_/2,y:h*.6,z:z+1,r:6,c:"#ffb060",k:.8});
      if(R_()<.5){box(far,x+.6,h*.5,z,x+w_-.6,h*.5+.15,z+.6,"#e8e0d0",0)}x+=w_+(R_()<.3?3:0)}
    for(let k=0;k<6;k++){const x=R_()*W;sph(far,x,16,-40,5,5,5,"#a8b0c0",0,16,8,null,0,Math.PI/2);box(far,x-5,0,-45,x+5,16,-35,"#c8b8a0",0)}
    for(let k=0;k<4;k++){const x=k*W/4+20;box(far,x,0,-30,x+2.5,26,-27.5,"#c86a4a",0);roof(far,x,x+2.5,26,-28.75,2.5,4,"#4a7a5a")}
    for(let x=6;x<W;x+=10){const t_=top(x);if(!t_)continue;box(m,x,t_,-.9,x+.08,t_+2.2,-.82,"#2a2a2a",0);box(m,x-.12,t_+2.2,-.98,x+.2,t_+2.6,-.74,"#ffd890",64*2);LIGHTS.push({x:x+.04,y:t_+2.4,z:-.5,r:6,c:"#ffc070",k:1.3})}
    for(let k=0;k<b.w;k+=20)for(let j=0;j<2;j++)lathe(far,k+5+j*4,-.6,-3.6,[[0,0],[2.4,.3],[2.6,.6]],"#1a1a22",0,12,1,[1,.25])}
  if(b.th==="alps"||b.th==="alpsN"){const nt=b.th==="alpsN";for(let x=-60;x<W+60;x+=12)quad(far,[x,1.97,ZB-.2],[x+12,1.97,ZB-.2],[x+12,1.97,-120],[x,1.97,-120],[0,1,0],nt?"#8fa2d0":"#cfdff2",0);for(let k=0;k<18;k++){const x=k*W/16+R_()*10-10,z=-60-R_()*50,h=26+R_()*22,r=12+R_()*10;lathe(far,x,-4,z,[[r,0],[r*.55,h*.55],[r*.2,h*.9],[0,h]],nt?"#4a5470":"#8a94a8",0,7);lathe(far,x,-4+h*.55,z,[[r*.56,0],[r*.2,h*.35],[0,h*.45]],nt?"#c8d4f0":"#ffffff",0,7)}
    for(let k=0;k<70;k++){const x=R_()*W,z=-8-R_()*30,y=1.9,h=2+R_()*3;for(let j=0;j<3;j++)lathe(far,x,y+j*h*.28,z,[[h*.32*(1-j*.22),0],[0,h*.5]],nt?"#1a3a2a":"#2a5a3a",0,8);lathe(far,x,y+.84*h,z,[[h*.12,0],[0,h*.22]],"#ffffff",0,8)}
    for(let k=0;k<5;k++){const x=R_()*W;house(far,x,1.9,-14-R_()*6,4,3,3.5,"#a8784a")}
    for(let x=0;x<W;x++){const t_=top(x);if(!t_)continue;if(R_()<.12){const h=1.6+R_();for(let j=0;j<3;j++)lathe(m,x+.5,t_+j*h*.28,-1.9,[[h*.3*(1-j*.22),0],[0,h*.5]],"#2a5a3a",0,8);lathe(m,x+.5,t_+.84*h,-1.9,[[h*.11,0],[0,h*.2]],"#ffffff",0,8)}if(R_()<.15)sph(m,x+R_(),t_,-1.2,.5,.3,.4,"#f4f8ff",0,8,5,null,0,Math.PI/2)}
    if(nt)for(let k=0;k<20;k++)cloud(far,R_()*W,18+R_()*10,-70-R_()*30,2,R_,"#3a4a7a");else for(let k=0;k<16;k++)cloud(far,R_()*W,16+R_()*10,-60-R_()*30,2,R_)}
  if(b.th==="kitchen"){quad(m,[0,0,ZB-.4],[W,0,ZB-.4],[W,b.h,ZB-.4],[0,b.h,ZB-.4],[0,0,1],"#ffffff",37,[[0,b.h],[W,b.h],[W,0],[0,0]]);
    for(let x=8;x<W;x+=26){box(m,x,0,ZB-.3,x+6,6,ZB+.5,"#8a3a20",[14,14,14,14,2,14],0,.6);box(m,x+1.6,1.6,ZB+.49,x+4.4,3.8,ZB+.52,"#ff8a30",21+64*2,0,.4);LIGHTS.push({x:x+3,y:2.8,z:ZB+1.5,r:9,c:"#ff7a20",k:1.8});LV.fires.push([x+3,2,ZB+.9]);sph(m,x+3,6,ZB+.1,3,2,.8,"#9a4a2a",14,12,6,null,0,Math.PI/2)}
    for(let x=20;x<W;x+=26){box(m,x,8,ZB-.3,x+8,8.2,ZB+.3,"#7a5030",8);for(let k=0;k<6;k++){const jx=x+.6+k*1.25;lathe(m,jx,8.2,ZB,[[.3,0],[.34,.6],[.22,.8],[.24,.95]],pick(["#d8302a","#f0c040","#5a9a3a","#e8e0d0"]),0,10)}
      for(let k=0;k<3;k++){put_dummy();lathe(m,x+1.5+k*2.5,11,ZB+.2,[[0,0],[.7,0],[.75,.08],[.72,.3]],"#4a4a52",0,14)}box(m,x+3,5.2,ZB-.35,x+6,7.4,ZB-.3,"#ffffff",26,0,.34)}
    for(let x=0;x<W;x+=14){box(m,x,12.6,ZB-.35,x+.1,b.h,ZB-.25,"#5a3a20",0);sph(m,x+.05,12.4,ZB-.2,.2,.3,.2,"#f0e8c0",0,8,6)}
    for(let x=10;x<W;x+=20)LIGHTS.push({x,y:12,z:2,r:14,c:"#fff0d0",k:.4})}
  // liquid at the bottom
  if(D.rise){LV.liqC=D.liq;LV.liq0=-1;LV.liq=-1}
  else if(th.liquid){const lv=th.liquid===21?1.1:1.3;box(m,-20,-3,ZB-.3,W+20,lv,ZF+1.2,th.liquid===21?"#ffffff":"#c8e8ff",th.liquid===21?th.liquid+64*2:th.liquid,0,.25);LV.liq=lv;
    if(th.liquid===21)for(let x=0;x<W;x+=6)if(!top(x))LIGHTS.push({x,y:1.5,z:.5,r:6,c:"#ff5010",k:1.4})}
  LV.mesh=upload(m);LV.far=upload(far);return LV}
function freeLevel(){if(!LV)return;freeMesh(LV.mesh);freeMesh(LV.far);LV=null}
function put_dummy(){}
// ---------- the game ----------
let st="menu",R=null,P=null,ENTS=[],ITEMS=[],SHOTS=[],PARTS=[],CHUNKS=[],POPS=[],DYN=[],CAM={x:10,y:7,lx:0},SHAKE=0,LIVES=5,HITSTOP=0,FLASH=0;
const IN={l:0,r:0,u:0,d:0,run:0,jp:0,dp:0,rp:0};
// moving a box through the tiles: x first, then y
function moveBody(o,dt,semi=true){const r={wall:0,land:0,head:null,landT:0};o.x+=o.vx*dt;const y0=o.y+.03,y1=o.y+o.h-.03;
  if(o.vx>0){const tx=Math.floor(o.x+o.w/2);for(let ty=Math.floor(y0);ty<=Math.floor(y1);ty++)if(solidT(tAt(tx,ty))){o.x=tx-o.w/2-.0005;o.vx=0;r.wall=1;break}}
  else if(o.vx<0){const tx=Math.floor(o.x-o.w/2);for(let ty=Math.floor(y0);ty<=Math.floor(y1);ty++)if(solidT(tAt(tx,ty))){o.x=tx+1+o.w/2+.0005;o.vx=0;r.wall=-1;break}}
  const pb=o.y;o.y+=o.vy*dt;const x0=o.x-o.w/2+.04,x1=o.x+o.w/2-.04;
  if(o.vy<=0){const ty=Math.floor(o.y-.001);for(let tx=Math.floor(x0);tx<=Math.floor(x1);tx++){const t=tAt(tx,ty);if(solidT(t)||t===7||(semi&&t===5&&pb>=ty+1-.06)){o.y=ty+1;o.vy=0;r.land=1;r.landT=t;r.lx=tx;r.ly=ty;break}}}
  else{const ty=Math.floor(o.y+o.h);let best=null,bd=9;for(let tx=Math.floor(x0);tx<=Math.floor(x1);tx++){const t=tAt(tx,ty);if(solidT(t)||t===7){const d=Math.abs(tx+.5-o.x);if(d<bd){bd=d;best=[tx,ty]}}}if(best){o.y=ty-o.h-.0005;o.vy=Math.min(0,-o.vy*.05);r.head=best}}
  return r}
const over=(a,b)=>Math.abs(a.x-b.x)<(a.w+b.w)/2&&a.y<b.y+b.h&&b.y<a.y+a.h;
// ---------- starting a level ----------
function startLevel(i,fromCp){freeLevel();buildLevel(i);const z=slS(),prev=z.lv[i]||{p:[0,0,0]};
  R={i,time:300,coins:R&&R.i===i&&fromCp?R.coins:0,score:R&&R.i===i&&fromCp?R.score:0,pz:R&&R.i===i&&fromCp?R.pz:[0,0,0],cpHit:!!fromCp,stomps:0,paid:0,banner:3,end:0,prevPz:prev.p.slice()};
  const sx=fromCp&&LV.cp?LV.cp[0]:LV.start[0],sy=fromCp&&LV.cp?LV.cp[1]:LV.start[1];
  P={x:sx+.5,y:sy,vx:0,vy:0,w:.66,h:1,form:R.form!=null?R.form:(P&&P.keep?P.form:0),face:1,yaw:1.15,ground:0,coy:0,jbuf:0,jt:0,jn:0,landT:0,wall:0,slide:0,wallT:0,wallDir:0,wjLock:0,pound:0,pt:0,crouch:0,inv:0,star:0,dead:0,dt:0,ph:0,flip:0,grow:0,cd:0,plat:null,flag:0,spin:0,sq:0,blink:2,stun:0};
  if(R.formKeep!=null)P.form=R.formKeep;
  ENTS=[];ITEMS=[];SHOTS=[];PARTS=[];CHUNKS=[];POPS=[];
  for(const e of LV.b.ents)ENTS.push(mkEnt(e));
  for(const[x,y]of LV.b.coins)ITEMS.push({k:"coin",x,y,w:.6,h:.7,fixed:1,yb:y});
  LV.b.pzs.forEach(([x,y],k)=>{if(!R.pz[k])ITEMS.push({k:"pz",x,y,w:1,h:1.1,fixed:1,id:k,yb:y,had:R.prevPz[k]})});
  if(LV.cp&&!fromCp)ITEMS.push({k:"cp",x:LV.cp[0]+.5,y:LV.cp[1],w:.6,h:3,fixed:1});
  if(LV.boss)ENTS.push(mkEnt({t:"boss",x:LV.boss.x,y:LV.boss.y}));
  if(fromCp){ENTS=ENTS.filter(e=>["mov","fall","boss","can"].includes(e.t)||Math.abs(e.x-P.x)>8);P.inv=1.5}
  DYN=[];for(let y=0;y<LV.h;y++)for(let x=0;x<LV.w;x++){const t=LV.T[y*LV.w+x];if(t===2||t===3||(t>=8&&t<=12))DYN.push({x,y,b:0,hits:0})}
  CAM={x:P.x+3,y:Math.max(6.5,P.y+3),lx:2};st="play";paused=false;R.banner=fromCp?1.2:3;playSong(LV.TH.song);hideUI()}
function mkEnt(e){const o={...e,vx:0,vy:0,dir:-1,alive:1,dead:0,act:0,t0:Math.random()*9,st:0,hp:1};
  const sz={bul:[.8,.7],pin:[.8,1.05],sna:[.85,.95],chs:[.9,.9],pig:[.9,.7],mbl:[.85,.85],pap:[1,.4],pod:[.7,.7],boss:[2.4,3],spr:[.9,.7]}[e.t]||[1,1];o.w=sz[0];o.h=sz[1];
  if(e.t==="mov"||e.t==="fall"){o.w=e.w;o.h=.5;o.x0=e.x;o.y0=e.y;o.ph=0;o.ox=e.x;o.oy=e.y}
  if(e.t==="pig"||e.t==="pap"){o.x0=e.x;o.y0=e.y}
  if(e.t==="pod"){o.y0=-1;o.y=-2;o.wait=Math.random()*2}
  if(e.t==="boss"){o.hp=o.max=(LV&&LV.boss&&LV.boss.hp)||3;o.inv=0;o.jt=2.5;o.mt=5}
  if(e.t==="can"){o.w=1;o.h=1;o.cd=1.5}
  return o}
// ---------- input ----------
const K={};let TB={};
function readPad(){let o={l:0,r:0,u:0,d:0,run:0};try{const g=navigator.getGamepads&&[...navigator.getGamepads()].find(x=>x);if(g){const ax=g.axes[0]||0;o.l=ax<-.35||g.buttons[14]&&g.buttons[14].pressed;o.r=ax>.35||g.buttons[15]&&g.buttons[15].pressed;o.d=(g.axes[1]||0)>.5||g.buttons[13]&&g.buttons[13].pressed;
  o.u=g.buttons[0]&&g.buttons[0].pressed||g.buttons[1]&&g.buttons[1].pressed;o.run=g.buttons[2]&&g.buttons[2].pressed||g.buttons[3]&&g.buttons[3].pressed||g.buttons[7]&&g.buttons[7].pressed;o.st=g.buttons[9]&&g.buttons[9].pressed}}catch(e){}return o}
let padPrev={};
function readInput(){const gp=readPad();const l=K.ArrowLeft||K.KeyA||TB.l||gp.l,r=K.ArrowRight||K.KeyD||TB.r||gp.r,u=K.Space||K.ArrowUp||K.KeyW||K.KeyK||K.KeyZ||TB.u||gp.u,d=K.ArrowDown||K.KeyS||TB.d||gp.d,run=K.ShiftLeft||K.ShiftRight||K.KeyJ||K.KeyX||TB.run||gp.run;
  IN.jp=u&&!IN.u;IN.dp=d&&!IN.d;IN.rp=run&&!IN.run;IN.l=!!l;IN.r=!!r;IN.u=!!u;IN.d=!!d;IN.run=!!run;if(gp.st&&!padPrev.st&&st==="play")togglePause();padPrev=gp}
// ---------- effects ----------
function burst(x,y,z,n,cols,sp=5,life=.6,s=.25,g=-6,add=1){for(let i=0;i<n;i++){const a=rr(0,TAU),b=rr(-1,1),v=rr(sp*.3,sp);PARTS.push({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:b*v*.5,life:rr(life*.6,life),max:life,c:C(pick(cols)),s:s*rr(.6,1.3),g})}}
function dust(x,y,n=4){for(let i=0;i<n;i++)PARTS.push({x:x+rr(-.3,.3),y:y+.1,z:rr(-.3,.3),vx:rr(-1.5,1.5),vy:rr(.5,1.8),vz:rr(-.5,.5),life:.45,max:.45,c:[.7,.65,.6],s:.45,g:1,soft:1})}
function popT(x,y,txt,c="#ffffff"){POPS.push({x,y,txt,c,t:1})}
function addCoin(x,y,silent){R.coins++;S_add("coins",1);R.score+=200;if(!silent)SND.coin();const pay=payOf(6,.08);earn(pay);R.paid+=pay;slS().earned+=pay;
  burst(x,y,.4,6,["#fff6a0","#ffd84a"],3.5,.4,.22,0);if(R.coins%100===0){LIVES++;SND.up();popT(x,y+1,"1UP","#7aff8a")}}
function S_add(k,v){const z=slS();z[k]=(z[k]||0)+v}
// ---------- blocks ----------
function dynAt(x,y){return DYN.find(d=>d.x===x&&d.y===y)}
function hitBlock(tx,ty,big,from){const t=tAt(tx,ty),d=dynAt(tx,ty);
  if(t===10){if(d)d.b=.2;if(R.swT>0)return;R.swT=.35;SW^=1;SND.check();FLASH=.15;SHAKE=.15;for(const q of DYN){const k=tAt(q.x,q.y);if(k===8||k===9)q.b=.2}
    for(let k=0;k<20&&solidT(tAt(P.x,P.y+.5))||k<20&&solidT(tAt(P.x,P.y+P.h-.3))&&solidT(tAt(P.x,P.y+.1));k++)P.y+=.25;return}
  if(t!==2&&t!==3){if(t)SND.bump();return}
  const key=tx+","+ty,ct=LV.cont[key];if(d)d.b=.2;
  // knock out anything standing on it
  for(const e of ENTS)if(e.alive&&!e.dead&&Math.abs(e.x-(tx+.5))<.9&&Math.abs(e.y-(ty+1))<.25&&e.t!=="mov"&&e.t!=="fall"&&e.t!=="spr"&&e.t!=="boss")killEnt(e,"flip");
  for(const it of ITEMS)if(it.k==="coin"&&!it.fixed&&0);
  if(t===2&&!ct){if(big){LV.T[ty*LV.w+tx]=0;SND.brk();R.score+=50;for(let k=0;k<4;k++)CHUNKS.push({x:tx+.5,y:ty+.5,z:0,vx:(k%2?1:-1)*rr(2,4),vy:rr(9,14)-(k>1?3:0),vz:rr(-1,1),r:0,vr:rr(-9,9),life:2});burst(tx+.5,ty+.5,0,8,["#e8784a","#a8442a"],5,.6,.3,-14,0);if(d)DYN.splice(DYN.indexOf(d),1)}else SND.bump();return}
  if(ct==="multi"){d.hits++;coinPop(tx,ty);if(d.hits>=8){LV.T[ty*LV.w+tx]=4;delete LV.cont[key]}return}
  LV.T[ty*LV.w+tx]=4;delete LV.cont[key];
  if(ct==="coin"||!ct){coinPop(tx,ty);return}
  const k=ct==="power"?(P.form===0?"esp":"pizza"):ct==="up"?"up":"star";SND.sprout();
  ITEMS.push({k,x:tx+.5,y:ty+(from==="above"?-1:0),w:.7,h:.8,emerge:from==="above"?0:.6,ty:ty+1,vx:0,vy:0,dir:P.x<tx+.5?1:1,born:0,down:from==="above"})}
function coinPop(tx,ty){ITEMS.push({k:"cpop",x:tx+.5,y:ty+1,vy:13,t:0,w:.5,h:.5});addCoin(tx+.5,ty+1.5)}
// ---------- damage ----------
function hurt(){if(P.inv>0||P.star>0||P.dead||st!=="play")return;if(P.form>0){P.form=P.form===2?1:0;P.inv=2.2;P.grow=-.7;SND.shrink();HITSTOP=.25;return}die()}
function die(){if(P.dead)return;P.dead=1;P.dt=0;P.vx=0;P.vy=0;playSong(null);SND.die();S_add("deaths",1)}
function stompScore(e){R.stomps++;S_add("stomps",1);P.chain=(P.chain||0)+1;const sc=[100,200,400,800,1000,2000,4000,8000][Math.min(7,P.chain-1)];if(P.chain>8){LIVES++;SND.up();popT(e.x,e.y+e.h+.5,"1UP","#7aff8a")}else{R.score+=sc;popT(e.x,e.y+e.h+.4,String(sc))}}
function killEnt(e,how){if(!e.alive||e.dead)return;if(e.t==="boss")return;e.dead=how==="stomp"?1:2;e.dt=0;if(how!=="stomp"){e.vy=11;e.vx=sgn(e.x-P.x||1)*3;SND.kick();R.score+=100;popT(e.x,e.y+e.h+.3,"100")}
  burst(e.x,e.y+e.h/2,0,6,["#ffffff","#ffe08a"],4,.35,.25,0)}
// ---------- the player ----------
function stepPlayer(dt,first){const p=P;
  if(p.dead){p.dt+=dt;if(p.dt>.55){if(!p.pp){p.pp=1;p.vy=15}p.vy-=40*dt;p.y+=p.vy*dt}if(p.dt>3.2)afterDeath();return}
  if(p.flag){stepFlag(dt);return}
  if(p.grow){p.grow=app(p.grow,0,dt);if(p.grow!==0)return}
  if(p.stun>0){p.stun-=dt;p.vx=app(p.vx,0,30*dt)}
  const ctl=p.stun<=0;let dir=ctl?(IN.r?1:0)-(IN.l?1:0):0;const run=IN.run;
  p.inv=Math.max(0,p.inv-dt);if(p.star>0){p.star-=dt;if(p.star<=0)playSong(LV.TH.song);if(Math.random()<.5)PARTS.push({x:p.x+rr(-.4,.4),y:p.y+rr(0,p.h),z:rr(-.3,.4),vx:0,vy:rr(.5,2),vz:0,life:.5,max:.5,c:C(pick(["#ffe04a","#ff7ab0","#7ae0ff","#ffffff"])),s:.3,g:0})}
  p.cd=Math.max(0,p.cd-dt);p.wjLock=Math.max(0,p.wjLock-dt);p.jbuf=Math.max(0,p.jbuf-dt);p.wallT=Math.max(0,p.wallT-dt);p.landT+=dt;p.jt+=dt;
  if(first&&IN.jp&&ctl)p.jbuf=.13;
  // crouching (big Dueck gets shorter)
  const wantC=ctl&&IN.d&&p.ground&&!p.pound;if(wantC!==!!p.crouch){if(!wantC&&p.form>0){const hh=1.72;let ok=true;for(let tx=Math.floor(p.x-p.w/2+.05);tx<=Math.floor(p.x+p.w/2-.05);tx++)if(solidT(tAt(tx,Math.floor(p.y+hh-.05))))ok=false;if(ok)p.crouch=0}else p.crouch=wantC?1:0}
  p.h=p.form>0&&!p.crouch?1.72:p.form>0?1.05:.98;
  if(p.crouch&&p.ground)dir=0;
  // ground pound
  if(p.pound){p.pt+=dt;p.vx=0;if(p.pound===1){p.vy=0;if(p.pt>.24){p.pound=2;p.vy=-30}}else{p.vy=-30}
    const r=moveBody(p,dt);platCheck(dt);if(r.land||p.ground&&p.pound===2){poundHit(r);p.pound=0;p.pt=0}return}
  // running and skidding
  const ice=LV.ice&&p.ground,gm=LV.lowG?.5:1,max=run?10.2:6.2,acc=(p.ground?(run?30:26):19)*(ice?.32:1);
  if(dir&&p.wjLock<=0){if(p.ground&&sgn(p.vx)===-dir&&Math.abs(p.vx)>3.5){p.vx+=dir*44*dt*(ice?.3:1);p.skid=.12;if(first&&Math.random()<.5)dust(p.x,p.y,1);if(first&&Math.random()<.15)SND.slide()}
    else if(Math.abs(p.vx)<=max||sgn(p.vx)!==dir)p.vx=app(p.vx,dir*max,acc*dt);else p.vx=app(p.vx,dir*max,9*dt);p.face=dir}
  else if(p.ground)p.vx=app(p.vx,0,(p.crouch?14:24)*dt*(ice?.12:1));else p.vx=app(p.vx,0,3*dt);
  p.skid=Math.max(0,(p.skid||0)-dt);
  // jumps: a second and third quick jump go higher; the third is a flip
  if(p.ground)p.coy=.1;else p.coy=Math.max(0,p.coy-dt);
  if(p.jbuf>0&&p.coy>0){if(p.landT<.2&&Math.abs(p.vx)>4.5&&p.jn<3)p.jn++;else p.jn=1;const v=[0,16.2,18.3,20.4][p.jn]+Math.abs(p.vx)*.1;p.vy=v;p.ground=0;p.coy=0;p.jbuf=0;p.jt=0;p.plat=null;SND.jump(p.jn);if(p.jn===3)p.flip=.001;if(p.crouch&&p.form)p.cj=1;else p.cj=0}
  // wall slide and wall jump
  if(!p.ground&&p.wall&&dir===p.wall&&p.vy<1&&!p.crouch){if(!p.slide){p.vy=Math.min(p.vy,0)}p.slide=p.wall;p.wallDir=p.wall;p.wallT=.12;p.vy=Math.max(p.vy,-3.6);if(first&&Math.random()<.3){PARTS.push({x:p.x+p.wall*.35,y:p.y+p.h*.8,z:.2,vx:-p.wall,vy:1,vz:0,life:.3,max:.3,c:[.8,.75,.7],s:.3,g:0,soft:1});if(Math.random()<.2)SND.wall()}}else p.slide=0;
  if(!p.ground&&p.jbuf>0&&(p.slide||p.wallT>0)&&p.jt>.08){p.vy=16.5;p.vx=-p.wallDir*8.6;p.face=-p.wallDir;p.wjLock=.17;p.jbuf=0;p.jt=0;p.slide=0;p.wallT=0;SND.jump(2);p.jn=1;dust(p.x+p.wallDir*.3,p.y+p.h*.5,3)}
  if(first&&IN.dp&&!p.ground&&!p.slide&&ctl){p.pound=1;p.pt=0;p.vy=0;p.flip=0;SND.throw();return}
  // pizza slices
  if(first&&IN.rp&&p.form===2&&SHOTS.length<2&&!p.crouch){SHOTS.push({x:p.x+p.face*.45,y:p.y+p.h*.62,vx:p.face*12,vy:-2,w:.45,h:.45,r:0,life:3});SND.throw();p.throwT=.2}
  p.throwT=Math.max(0,(p.throwT||0)-dt);
  // gravity: hold jump to go higher
  const g=(p.vy>0&&IN.u&&p.jt<.42?33:p.vy>0?88:72)*gm;p.vy-=g*dt;p.vy=Math.max(p.vy,p.slide?-3.6:LV.lowG?-14:-24);
  if(p.flip>0){p.flip+=dt*2.6;if(p.flip>=1||p.ground)p.flip=0}
  const was=p.ground;const r=moveBody(p,dt);p.wall=r.wall;
  if(r.head){hitBlock(r.head[0],r.head[1],p.form>0,"below");HITSTOP=Math.max(HITSTOP,.03)}
  p.ground=r.land?1:0;platCheck(dt);if(p.ground&&(r.landT===11||r.landT===12)){const bx=p.vx;p.vx=r.landT===11?3.2:-3.2;const y_=p.y,vy_=p.vy;p.vy=0;moveBody(p,dt);p.y=y_;p.vy=vy_;p.vx=bx;p.belt=r.landT===11?1:-1}else p.belt=0;
  if(p.ground&&!was){p.landT=0;p.chain=0;if(p.vyLand<-14)dust(p.x,p.y,5)}
  if(p.ground&&r.landT===7)hurt();
  p.vyLand=p.vy<0?p.vy:p.vyLand;if(p.ground)p.vyLand=0;
  // walk animation
  p.ph+=Math.abs(p.vx)*dt*1.35;
  if(first&&p.ground&&Math.abs(p.vx)>8&&Math.random()<.15)dust(p.x-p.face*.2,p.y,1);
  // falling out of the world, or into lava/water
  if(p.y<-3||(LV.liq&&p.y<LV.liq-.6))die();
  // the edges of the level
  if(p.x<.4){p.x=.4;p.vx=Math.max(0,p.vx)}if(p.x>LV.w-1){p.x=LV.w-1}
  // the flag
  if(LV.goal&&!p.flag&&p.x>LV.goal[0]+.2&&p.x<LV.goal[0]+1.2&&p.y<LV.goal[1]+10&&p.y>=LV.goal[1]-.5){grabFlag()}}
function platCheck(dt){const p=P;
  for(const e of ENTS){if((e.t!=="mov"&&e.t!=="fall")||!e.alive)continue;const top=e.y+.5;
    if(Math.abs(p.x-(e.x+e.w/2))<e.w/2+p.w/2-.05&&p.vy<=0&&p.y<=top+.02&&p.y>=top-.45&&(p.prevY==null||p.prevY>=top-.1)){p.y=top;p.vy=0;p.ground=1;p.plat=e;if(e.t==="fall"&&!e.trig)e.trig=.45;if(p.pound===2){poundHit({});p.pound=0}}}
  p.prevY=p.y}
function poundHit(r){const p=P;SND.pound();SHAKE=.35;dust(p.x,p.y,10);HITSTOP=.08;
  const tx=Math.floor(p.x),ty=Math.floor(p.y-.5);for(const x of[Math.floor(p.x-p.w/2+.1),Math.floor(p.x+p.w/2-.1)]){const t=tAt(x,ty);if(t===2||t===3)hitBlock(x,ty,p.form>0,"above")}
  for(const e of ENTS)if(e.alive&&!e.dead&&Math.abs(e.x-p.x)<1.6&&Math.abs(e.y-p.y)<1.2&&!["mov","fall","spr","boss","pod"].includes(e.t)){if(e.t==="chs"&&p.star<=0){hurt();continue}killEnt(e,"flip")}
  p.vy=4;p.ground=0}
// the flag pole and walking off to the trattoria
function grabFlag(){const p=P;p.flag=1;p.fx=LV.goal[0]+.5;p.vx=0;p.vy=0;p.x=p.fx-.3;playSong(null);SND.flag();const hgt=cl(p.y-LV.goal[1],0,9);const sc=[100,400,800,2000,4000,5000,8000,8000,8000,10000][Math.floor(hgt)];R.score+=sc;popT(p.fx,p.y+2,String(sc),"#ffe04a");R.flagY=LV.goal[1]+9.5}
function stepFlag(dt){const p=P;R.flagY=Math.max(LV.goal[1]+1.6,R.flagY-9*dt);
  if(p.flag===1){p.y=Math.max(LV.goal[1]+1,p.y-9*dt);p.face=1;if(p.y<=LV.goal[1]+1.01&&R.flagY<=LV.goal[1]+1.7){p.flag=2;p.ft=0;p.x=p.fx+.5;p.vy=8}}
  else if(p.flag===2){p.ft+=dt;p.vy-=40*dt;const r=moveBody(p,dt);if(r.land){p.vy=0;p.ground=1}if(p.ft>.35){p.flag=3;SND.clear()}}
  else if(p.flag===3){p.vx=5;p.face=1;const r=moveBody(p,dt);p.vy-=40*dt;p.ground=r.land?1:0;if(r.land)p.vy=0;p.ph+=5*dt*1.35;if(p.x>LV.goal[0]+11.5){p.flag=4;p.ft=0;p.vx=0}}
  else if(p.flag===4){p.ft+=dt;if(R.time>0){const n=Math.min(R.time,Math.ceil(dt*120));R.time-=n;R.score+=n*50;if(Math.random()<.3)SND.coin()}else if(p.ft>1.2&&!R.end){finish(true)}}}
// ---------- enemies, items, projectiles ----------
function stepEnts(dt){const cx=CAM.x;
  for(const e of ENTS){if(!e.alive)continue;
    if(!e.act){if(Math.abs(e.x-cx)<18||e.t==="mov"||e.t==="fall"||e.t==="fbar")e.act=1;else continue}
    e.t0+=dt;
    if(e.dead){e.dt+=dt;if(e.dead===2){e.vy-=40*dt;e.x+=e.vx*dt;e.y+=e.vy*dt}if(e.dt>(e.dead===1?.6:2.2))e.alive=0;continue}
    switch(e.t){
     case"pin":case"chs":case"mbl":{const sp=e.t==="mbl"?4.6:e.t==="chs"?1.6:2;if(!e.vx)e.vx=e.dir*sp;e.vy-=40*dt;const r=moveBody(e,dt);if(r.wall)e.vx=-r.wall*sp;if(r.land&&e.t==="pin"&&e.t!=="mbl"){const ah=Math.floor(e.x+sgn(e.vx)*.5),bel=tAt(ah,Math.floor(e.y-.5));if(0&&!solidT(bel))e.vx=-e.vx}if(e.y<-4)e.alive=0;e.dir=sgn(e.vx)||e.dir;break}
     case"sna":{if(e.st===0){if(!e.vx)e.vx=-1.4;e.vy-=40*dt;const r=moveBody(e,dt);if(r.wall)e.vx=-r.wall*1.4;if(r.land){const ah=Math.floor(e.x+sgn(e.vx)*.55);if(!solidT(tAt(ah,Math.floor(e.y-.5)))&&tAt(ah,Math.floor(e.y-.5))!==5)e.vx=-e.vx}}
        else if(e.st===1){e.vx=0;e.vy-=40*dt;moveBody(e,dt);e.wake=(e.wake||0)+dt;if(e.wake>7){e.st=0;e.vx=-1.4;e.h=.95}}
        else{e.vy-=40*dt;const r=moveBody(e,dt);if(r.wall){e.vx=-r.wall*13;SND.bump();const tx=r.wall>0?Math.floor(e.x+e.w/2+.1):Math.floor(e.x-e.w/2-.1);const t=tAt(tx,Math.floor(e.y+.4));if(t===2||t===3)hitBlock(tx,Math.floor(e.y+.4),true,"side")}
          e.kt=(e.kt||0)+dt;for(const o of ENTS)if(o!==e&&o.alive&&!o.dead&&over(e,o)&&!["mov","fall","spr","boss","fbar","pod"].includes(o.t)){killEnt(o,"flip");stompScore(o)}}
        if(e.y<-4)e.alive=0;break}
     case"pig":{e.x=e.x0+Math.sin(e.t0*.8)*3.2;e.y=e.y0+Math.sin(e.t0*2.2)*.8;e.dir=Math.cos(e.t0*.8)>0?1:-1;break}
     case"pap":{if(e.st===0&&Math.abs(e.x-P.x)<14)e.st=1;if(e.st){e.dir=e.dir||(P.x<e.x?-1:1);e.x+=e.dir*3.6*dt;e.y=e.y0+Math.sin(e.t0*1.6)*1.2;if(Math.abs(e.x-P.x)>16){e.dir=-e.dir}}break}
     case"pod":{if(e.st===0){e.wait-=dt;e.y=-3;if(e.wait<=0){e.st=1;e.vy=17.5;e.y=-.5;burst(e.x,1,0,6,["#ffb040","#ff6010"],4,.5,.3,-10)}}else{e.vy-=32*dt;e.y+=e.vy*dt;if(Math.random()<.5)PARTS.push({x:e.x+rr(-.2,.2),y:e.y+.3,z:rr(-.2,.2),vx:0,vy:rr(-1,0),vz:0,life:.4,max:.4,c:[1,.55,.1],s:.45,g:0});if(e.y<-3){e.st=0;e.wait=2.2}}break}
     case"mov":{e.ph+=dt;const k=(1-Math.cos(e.ph/e.per*TAU))/2;const nx=e.x0+e.dx*k,ny=e.y0+e.dy*k;e.vx=(nx-e.x)/dt;e.vy=(ny-e.y)/dt;if(P.plat===e&&P.ground){P.x+=nx-e.x;if(ny>e.y||Math.abs(ny-e.y)>0)P.y=ny+.5}e.x=nx;e.y=ny;break}
     case"fall":{if(e.trig){e.trig-=dt;e.shake=Math.sin(e.t0*60)*.06;if(e.trig<=0){e.trig=0;e.falling=1;e.vy=0}}if(e.falling){e.vy-=20*dt;e.y+=e.vy*dt;if(P.plat===e&&P.ground)P.y=e.y+.5;if(e.y<-6){e.falling=0;e.respawn=3}}
        if(e.respawn){e.respawn-=dt;e.y=-20;if(e.respawn<=0){e.respawn=0;e.y=e.y0;e.vy=0}}break}
     case"spr":{e.sq=Math.max(0,(e.sq||0)-dt*4);break}
     case"fbar":{e.a=(e.a||0)+e.sp*dt;if(Math.random()<.3){const k=e.n-1;PARTS.push({x:e.x+Math.cos(e.a)*k*.5,y:e.y+Math.sin(e.a)*k*.5,z:0,vx:0,vy:.5,vz:0,life:.25,max:.25,c:[1,.6,.15],s:.5,g:0})}
        for(let k=0;k<e.n;k++){const fx=e.x+Math.cos(e.a)*k*.5,fy=e.y+Math.sin(e.a)*k*.5,nx=cl(fx,P.x-P.w/2,P.x+P.w/2),ny=cl(fy,P.y,P.y+P.h);if(Math.hypot(fx-nx,fy-ny)<.22)hurt()}break}
     case"can":{e.cd-=dt;const dx=P.x-e.x;if(e.cd<=0&&Math.abs(dx)<17&&Math.abs(dx)>2.5){e.cd=rr(2.6,3.6);const d=sgn(dx)||-1;const bl=mkEnt({t:"bul",x:e.x+d*.7,y:e.y-.35});bl.dir=d;bl.act=1;ENTS.push(bl);SND.boom?0:0;tone(90,.25,"square",.15,0,40);noise(.25,600,.8,.3);SHAKE=Math.max(SHAKE,.1);burst(e.x+d*.7,e.y,0,8,["#d8d0c8","#a8a098"],3,.5,.4,1)}break}
     case"bul":{e.x+=e.dir*6.4*dt;if(Math.abs(e.x-P.x)>30)e.alive=0;if(Math.random()<.3)PARTS.push({x:e.x-e.dir*.4,y:e.y+.35,z:0,vx:-e.dir,vy:.3,vz:0,life:.4,max:.4,c:[.7,.68,.66],s:.4,g:0,soft:1});break}
     case"boss":stepBoss(e,dt);break}
    // touching Dueck
    if(P.dead||P.flag||["mov","fall","fbar","boss","can"].includes(e.t)||e.dead)continue;
    if(e.t==="spr"){if(over(P,{x:e.x,y:e.y,w:e.w,h:e.h})&&P.vy<=0&&P.y>e.y+.2){P.y=e.y+e.h;P.vy=IN.u?29:23;P.ground=0;P.jt=0;P.jn=1;P.flip=.001;e.sq=1;SND.spring();P.pound=0}continue}
    if(!over(P,e))continue;
    if(P.star>0&&e.t!=="pod"){killEnt(e,"flip");stompScore(e);continue}
    const stomp=P.vy<0&&P.y>e.y+e.h*.45;
    if(e.t==="sna"&&e.st===1){if(stomp){e.st=2;e.vx=(P.x<e.x?1:-1)*13;e.kt=0;P.vy=12;stompScore(e);SND.kick()}else{e.st=2;e.vx=(P.x<e.x?1:-1)*13;e.kt=0;SND.kick();P.kickT=.25}continue}
    if(e.t==="sna"&&e.st===2){if(stomp){e.st=1;e.vx=0;e.wake=0;P.vy=12;SND.stomp();stompScore(e)}else if(e.kt>.3)hurt();continue}
    if(stomp&&e.t!=="chs"&&e.t!=="pod"){P.vy=IN.u?16.5:11.5;P.jt=0;P.y=e.y+e.h;SND.stomp();stompScore(e);HITSTOP=.04;
      if(e.t==="sna"){e.st=1;e.h=.7;e.vx=0;e.wake=0}else{killEnt(e,"stomp");if(P.pound){P.pound=0}}}
    else hurt()}
  ENTS=ENTS.filter(e=>e.alive)}
function stepBoss(e,dt){if(e.dead){return}const act=P.x>LV.boss.x0+1;if(!act&&!e.awake)return;if(!e.awake){e.awake=1;playSong("boss");SND.boss();R.bossBar=1}
  e.inv=Math.max(0,e.inv-dt);const sp=[0,3.4,2.6,1.9][e.hp]||2;e.jt-=dt;e.mt-=dt;
  if(e.st===0){e.dir=P.x<e.x?-1:1;e.vx=e.dir*(5-e.hp)*.9;if(e.jt<=0&&e.ground){e.vy=17;e.st=1;e.jt=sp;e.ground=0}}
  e.vy-=34*dt;const r=moveBody(e,dt);if(r.wall)e.vx=-e.vx;const wasG=e.ground;e.ground=r.land?1:0;
  if(e.ground&&!wasG&&e.st===1){e.st=0;SHAKE=.5;SND.quake();dust(e.x-1,e.y,6);dust(e.x+1,e.y,6);if(P.ground&&!P.dead){P.stun=.7;P.vy=6;P.ground=0}}
  if(e.mt<=0){e.mt=5.5;const m=mkEnt({t:"pin",x:e.x,y:e.y+e.h});m.act=1;m.vy=8;m.vx=-e.dir*2;m.dir=-e.dir;ENTS.push(m)}
  if(!P.dead&&over(P,e)){if(P.vy<0&&P.y>e.y+e.h*.55&&e.inv<=0){e.hp--;e.inv=1.3;P.vy=17;P.jt=0;SND.boss();SHAKE=.4;HITSTOP=.12;burst(e.x,e.y+e.h,0,20,["#ffe04a","#ffffff","#3aa84a"],8,.7,.35,-8);R.score+=5000;popT(e.x,e.y+e.h+1,"5000","#ffe04a");
      if(e.hp<=0){e.dead=1;e.dt=0;e.vy=14;playSong(null);SND.clear();R.score+=20000;ITEMS.push({k:"book",x:e.x,y:e.y+3,w:1,h:1,vy:8,vx:0})}}
    else if(e.inv<=0||P.y<=e.y+e.h*.55)hurt()}}
function stepItems(dt){for(const it of ITEMS){if(it.gone)continue;it.t=(it.t||0)+dt;
  switch(it.k){
   case"coin":case"pz":if(over(P,it)&&!P.dead){it.gone=1;if(it.k==="coin")addCoin(it.x,it.y);else{R.pz[it.id]=1;SND.pizza();FLASH=.4;popT(it.x,it.y+1.4,["1","2","3"][it.id]+" / 3","#ffe04a");R.score+=4000;burst(it.x,it.y,.5,30,["#ffe04a","#ffffff","#ffb020"],7,.9,.35,-2)}}break;
   case"cp":if(!R.cpHit&&P.x>it.x){R.cpHit=1;SND.check();it.wave=1;burst(it.x,it.y+3,0,24,["#0a8a3a","#ffffff","#d01e2a"],6,1,.35,-6);popT(it.x,it.y+3.6,L("Checkpoint!","Checkpoint!"),"#9fffb0");R.formKeep=null}break;
   case"cpop":it.vy-=40*dt;it.y+=it.vy*dt;if(it.t>.5)it.gone=1;break;
   case"book":it.vy-=24*dt;it.y+=it.vy*dt;if(it.y<LV.boss.y){it.y=LV.boss.y;it.vy=0}if(over(P,it)&&!R.end){it.gone=1;FLASH=.6;SND.pizza();finish(true)}break;
   default:{if(it.emerge>0){it.emerge-=dt;it.y=it.ty-.8*(it.emerge/.6)-(it.emerge>0?0:0);if(it.emerge<=0){it.y=it.ty;it.vx=it.k==="pizza"?0:3.4*(it.dir||1);if(it.k==="star")it.vy=10}break}
     if(it.down&&!it.dn){it.dn=1;it.vx=it.k==="pizza"?0:3.4}
     it.vy=(it.vy||0)-30*dt;const r=moveBody(it,dt);if(r.wall)it.vx=-r.wall*Math.abs(it.vx||3.4);if(r.land&&it.k==="star")it.vy=13;if(it.y<-4)it.gone=1;
     if(over(P,it)&&!P.dead){it.gone=1;powerUp(it.k,it)}}}}
  ITEMS=ITEMS.filter(i=>!i.gone)}
function powerUp(k,it){R.score+=1000;popT(it.x,it.y+1,"1000");
  if(k==="esp"){if(P.form===0){P.form=1;P.grow=.7;SND.power()}else SND.coin()}
  else if(k==="pizza"){if(P.form!==2){P.form=2;P.grow=.7;SND.power()}else SND.coin()}
  else if(k==="up"){LIVES++;SND.up();popT(it.x,it.y+1.6,"1UP","#7aff8a")}
  else if(k==="star"){P.star=9;playSong("star");SND.power()}
  burst(it.x,it.y+.4,.3,16,["#ffffff","#ffe04a","#ff9a3a"],5,.6,.3,0)}
function stepShots(dt){for(const s of SHOTS){s.life-=dt;s.r+=dt*14*sgn(s.vx);s.vy-=34*dt;const vx0=s.vx;const r=moveBody(s,dt);if(r.land)s.vy=8.5;if(r.wall){s.life=0;burst(s.x,s.y,0,6,["#ffb040","#ffffff"],3,.3,.25,0);SND.bump()}
  for(const e of ENTS)if(e.alive&&!e.dead&&over(s,e)&&!["mov","fall","spr","fbar"].includes(e.t)){if(e.t==="boss")continue;if(e.t==="pod"){s.life=0;continue}killEnt(e,"flip");stompScore(e);s.life=0;break}
  if(s.y<-3)s.life=0}SHOTS=SHOTS.filter(s=>s.life>0)}
function stepFx(dt){for(const p of PARTS){p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt}PARTS=PARTS.filter(p=>p.life>0);if(PARTS.length>1400)PARTS.splice(0,PARTS.length-1400);
  for(const c of CHUNKS){c.life-=dt;c.vy-=40*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.vr*dt}CHUNKS=CHUNKS.filter(c=>c.life>0&&c.y>-5);
  for(const p of POPS){p.t-=dt*.8;p.y+=dt*1.2}POPS=POPS.filter(p=>p.t>0);for(const d of DYN)d.b=Math.max(0,d.b-dt);
  // torches and lava sparks
  if(LV)for(const f of LV.fires)if(Math.abs(f[0]-CAM.x)<22){if(Math.random()<.7)PARTS.push({x:f[0]+rr(-.08,.08),y:f[1],z:f[2],vx:rr(-.2,.2),vy:rr(1,2.2),vz:0,life:rr(.3,.6),max:.5,c:[1,rr(.45,.7),.12],s:rr(.3,.55),g:0})}
  if(LV&&LV.TH.snow)for(let k=0;k<2;k++)PARTS.push({x:CAM.x+rr(-16,16),y:CAM.y+9,z:rr(-4,3),vx:rr(-.6,.2),vy:rr(-1.6,-.8),vz:0,life:9,max:2,c:[1,1,1],s:rr(.1,.2),g:0,soft:0});
  if(LV&&LV.th==="castle"&&Math.random()<.6)PARTS.push({x:CAM.x+rr(-14,14),y:LV.liq||1,z:rr(-2,1.5),vx:rr(-.3,.3),vy:rr(1,3),vz:0,life:rr(1,2.5),max:2,c:[1,rr(.3,.6),.05],s:rr(.12,.25),g:.2})}
function step(dt){if(HITSTOP>0){HITSTOP-=dt;stepFx(dt*.3);return}R.swT=Math.max(0,(R.swT||0)-dt);
  if(LV.rise&&R.banner<=0&&!P.dead&&!R.end){const sp=LV.rise*(P.y-LV.liq>12?1.8:1);LV.liq=Math.min(LV.riseMax,LV.liq+sp*dt)}
  if(LV.auto&&R.banner<=0&&!P.dead&&!P.flag){R.ax=Math.min((LV.goal?LV.goal[0]-4:LV.w-11),(R.ax||10.5)+LV.auto*dt);const lx=R.ax-12;if(P.x<lx+.4){const nx=lx+.4;let blk=false;for(let ty=Math.floor(P.y+.05);ty<=Math.floor(P.y+P.h-.05);ty++)if(solidT(tAt(nx+P.w/2,ty)))blk=true;if(blk)die();else P.x=nx}}
  if(!P.dead&&!P.flag&&R.banner<=0&&!R.end){R.time-=dt;if(R.time<=0){R.time=0;die()}}R.banner=Math.max(0,R.banner-dt);
  const n=2,h=dt/n;for(let k=0;k<n;k++){stepPlayer(h,k===0);if(!P.dead)stepEnts(h);stepItems(h);stepShots(h)}stepFx(dt);
  SHAKE=Math.max(0,SHAKE-dt);FLASH=Math.max(0,FLASH-dt);
  // camera: lead ahead of where Dueck faces, follow up when he climbs, never below the floor
  const lead=P.flag?2:P.face*2.6+P.vx*.25;CAM.lx=lerp(CAM.lx,lead,cl(dt*1.6,0,1));const tx=P.x+CAM.lx;CAM.x=LV.auto&&R.ax&&!P.flag?R.ax:lerp(CAM.x,tx,cl(dt*5,0,1));
  const gy=P.ground||P.slide?P.y+2.6:P.y<CAM.y-4?P.y+3.5:P.y>CAM.y+1.5?P.y-1.2:CAM.y;let ty=P.dead?CAM.y:gy;ty=cl(ty,6,LV.h-(LV.TH.ceil?6.6:4.5));CAM.y=lerp(CAM.y,ty,cl(dt*(P.ground?3.5:2.2),0,1));
  CAM.x=cl(CAM.x,10,LV.w-10)}
function afterDeath(){LIVES--;if(LIVES<=0){LIVES=5;R=null;P=null;st="over";gameOverUI();return}const cp=R.cpHit;startLevel(R.i,cp)}
function finish(win){if(R.end)return;R.end=1;const z=slS(),i=R.i,first=!z.lv[i];const prev=z.lv[i]||{t:0,p:[0,0,0],c:0};
  const tUsed=300-R.time,pay=Math.round(payOf(2200*(i+1),260*(i+1))*(first?1:.35)),pzPay=R.pz.reduce((a,b,k)=>a+(b&&!prev.p[k]?payOf(1500,120):0),0);
  earn(pay+pzPay);R.paid+=pay+pzPay;z.earned+=pay+pzPay;z.clears++;
  z.lv[i]={t:prev.t?Math.min(prev.t,R.tUsed||tUsed):(R.tUsed||tUsed),p:prev.p.map((v,k)=>v||R.pz[k]?1:0),c:Math.max(prev.c,R.coins)};z.un=Math.max(z.un,Math.min(6,i+2));
  R.formKeep=P.form;if(typeof save==="function")save(true);
  setTimeout(()=>{if(st==="play"&&R&&R.end)clearUI(pay,pzPay,first)},i===5?2200:400)}
// ---------- drawing Dueck ----------
const SKIN="#e2b496",TEE="#6c6e62",PANTS="#1c1c20",HAIR="#7a5636";
function limb(len,r,col){push();sc(r*2,len,r*2);draw("cap",col);pop()}
function drawDueck(p,t){if(p.inv>0&&!p.dead&&Math.floor(t*20)%2)return;
  const big=p.grow?(Math.floor(t*14)%2?p.form>0:p.form===0?true:false):p.form>0;const pizza=p.form===2,s=big?1:.62;
  const sp=Math.abs(p.vx),air=!p.ground&&!p.flag&&!p.dead,run=p.ground&&sp>.3;
  const star=p.star>0?(.5+.5*Math.sin(t*20)):0,tint=star?["#ffe04a","#ff7ab0","#7ae0ff","#ffffff"][Math.floor(t*12)%4]:null;
  // where he faces: mostly sideways, turned a little to the camera
  const tgt=p.dead?0:p.flag===1?-1.2:p.flag===4?0:p.slide?-p.slide*1.2:(run||air?.9:.45)*p.face;p.yaw=lerp(p.yaw,tgt,.25);
  push();tr(p.x,p.y,0);
  if(p.flip>0){tr(0,.85*s,0);rz(-p.face*p.flip*TAU);tr(0,-.85*s,0)}
  if(p.pound===1){tr(0,.85*s,0);rz(-p.face*Math.min(1,p.pt/.22)*TAU);tr(0,-.85*s,0)}
  ry(p.yaw);sc(s);
  if(!big){/* small Dueck: a bigger head */}
  let lean=run?Math.min(sp/10,1)*.22:0;if(p.skid)lean=-.3;if(p.slide)lean=.1;
  const cr=p.crouch?1:0,low=cr?.42:p.pound===2?.25:0;
  // legs
  const amp=Math.min(1,sp/6)*.72,ph=p.ph*2.1;let L1=0,L2=0,K1=0,K2=0;
  if(run){L1=Math.sin(ph)*amp;L2=-L1;K1=Math.max(0,-Math.cos(ph))*amp*1.5+.1;K2=Math.max(0,Math.cos(ph))*amp*1.5+.1}
  else if(air){if(p.vy>0){L1=-1.1;K1=1.5;L2=.35;K2=.7}else{L1=-.5;K1=.9;L2=.1;K2=.4}}
  if(p.slide){L1=-.6;K1=1;L2=.2;K2=.5}
  if(cr||p.pound===2){L1=L2=-1.5;K1=K2=2.2}
  if(p.flag===1){L1=-.4;L2=-.1;K1=.7;K2=.4}
  if(p.dead){L1=-.3;L2=.3;K1=K2=.3}
  const hipY=.86-low;
  for(const[sd,a,k]of[[-1,L1,K1],[1,L2,K2]]){push();tr(sd*.1,hipY,0);rx(a);limb(.44,.1,PANTS);tr(0,-.42,0);rx(k);limb(.42,.088,PANTS);tr(0,-.4,0);rx(-k-a);put("box",0,-.02,.07,.17,.11,.32,"#141416");put("box",0,-.07,.08,.18,.03,.33,"#e8e8e8");pop()}
  // body
  push();tr(0,hipY,0);rx(lean+(cr?.35:0));
  put("box",0,.04,0,.38,.18,.25,PANTS);put("box",0,.13,.0,.39,.04,.26,"#3a2a1a");put("box",0,.13,.13,.07,.05,.02,"#c8b080");
  push();tr(0,.62,0);sc(.48,.58,.3);draw("cap",tint||(pizza?"#f4f2ec":TEE),star*.5);pop();
  if(pizza){push();tr(0,.36,.13);sc(.36,.4,.04);draw("box","#c8202a");pop();put("box",0,.6,.135,.4,.04,.02,"#c8202a")}
  // neck & head
  put("cyl",0,.58,0,.075,.12,.075,SKIN);
  push();tr(0,.83,.0);const hs=big?1:1.28;sc(hs);if(p.dead)rx(-.2);else rx(air&&p.vy<0?-.15:run?.08:0);
  push();sc(.205,.235,.215);draw("head",SKIN,star*.4);pop();
  push();tr(0,.03,-.015);rx(-.5);sc(.215,.2,.23);draw("hair",HAIR);pop();
  put("sph",0,.13,.03,.19,.07,.17,HAIR);
  put("sph",-.2,0,-.01,.035,.06,.04,SKIN);put("sph",.2,0,-.01,.035,.06,.04,SKIN);
  if(pizza){push();tr(0,.12,-.02);rx(-.2);sc(.85);draw("hat","#ffffff");pop()}
  pop();
  // arms
  let A1=run?-L1*.9:0,A2=run?-L2*.9:0,E1=run?-.9:-.25,E2=run?-.9:-.25,O1=.12,O2=.12;
  if(air){A1=p.vy>0?-2.7:-1.6;E1=-.2;A2=p.vy>0?.6:-.9;E2=-.5;O1=.3;O2=.5}
  if(p.slide){A1=-2.4;E1=-.3;O1=.4}
  if(p.throwT>0){A2=-1.6;E2=-.1}
  if(p.skid){A1=A2=-1.1;E1=E2=-.4}
  if(p.flag===1){A1=A2=-2.9;E1=E2=-.2;O1=O2=.05}
  if(p.flag===4||R&&R.end&&!p.dead){A1=-2.9;E1=-.4;A2=.3;E2=-1.3;O1=.3}
  if(p.dead){A1=A2=-2.8;E1=E2=-.6;O1=O2=.5}
  if(p.pound===2){A1=A2=-.8;E1=E2=-1.6}
  if(!run&&!air&&!p.dead&&!p.flag){const br=Math.sin(t*2.2)*.04;A1+=br;A2-=br}
  for(const[sd,a,e,o]of[[-1,A1,E1,O1],[1,A2,E2,O2]]){push();tr(sd*.25,.55,0);rz(sd*o);rx(a);push();tr(0,.02,0);limb(.22,.1,tint||(pizza?"#f4f2ec":TEE));pop();tr(0,-.16,0);limb(.18,.065,SKIN);tr(0,-.16,0);rx(e);limb(.27,.06,SKIN);tr(0,-.26,0);
    if(sd<0){push();tr(0,.06,0);sc(.15,.05,.15);draw("cyl","#151515");pop();put("box",0,.085,.065,.06,.04,.02,"#2a2a30")}
    put("sph",0,-.03,0,.07,.075,.06,SKIN);pop()}
  pop();pop()}
// ---------- drawing everything else ----------
function eyes(x,y,z,s,angry,dir=0){for(const sd of[-1,1]){push();tr(x+sd*s*1.1,y,z);ry(dir*.3);sc(s,s*1.2,s*.6);draw("eye","#ffffff");pop();
  if(angry){push();tr(x+sd*s*1.1,y+s*1.15,z+s*.4);rz(sd*.45);sc(s*1.4,s*.35,s*.3);draw("box","#1a1208");pop()}}}
function drawEnt(e,t){const D=e.dir||-1;
  switch(e.t){
   case"pin":{push();tr(e.x,e.y,0);ry(D*.7);if(e.dead===1)sc(1.15,.28,1.15);if(e.dead===2){tr(0,.5,0);rz(e.dt*8);tr(0,-.5,0)}
     const w=Math.sin(e.t0*10)*.12;put("sph",-.16,.08+Math.max(0,w),0,.13,.09,.16,"#3a2a1a");put("sph",.16,.08+Math.max(0,-w),0,.13,.09,.16,"#3a2a1a");
     push();tr(0,.52,0);sc(.42,.46,.42);draw("pine","#ffffff");pop();for(let k=0;k<7;k++){push();tr(0,.9,0);ry(k/7*TAU);rx(-.35-(k%2)*.25);sc(.7,.62,.7);draw("leaf","#3a9a3a");pop()}
     eyes(0,.62,.34,.085,1);put("box",0,.4,.4,.16,.03,.02,"#3a1a08");pop();break}
   case"chs":{push();tr(e.x,e.y+.45,0);if(e.dead===2)rz(e.dt*8);rz(-e.x*1.2);put("spike",0,0,0,.5,.5,.5,"#8a5a2e");pop();push();tr(e.x,e.y+.45,0);ry(D*.6);eyes(0,.06,.34,.08,1);pop();break}
   case"sna":{push();tr(e.x,e.y,0);if(e.dead===2){tr(0,.4,0);rz(e.dt*8);tr(0,-.4,0)}
     if(e.st===0){ry(D>0?1.2:-1.2);push();tr(0,.16,.1);sc(.32,.25,.62);draw("sph","#f0d8a8");pop();put("sph",0,.36,.56,.16,.16,.16,"#f0d8a8");for(const sd of[-1,1]){put("cyl",sd*.07,.45,.6,.025,.22,.025,"#f0d8a8");push();tr(sd*.07,.7,.62);sc(.06);draw("eye","#ffffff");pop()}}
     push();tr(0,.45,-.05);if(e.st===2)ry(t*20);rz(e.st?0:.2);sc(.44,.42,.36);draw("sph","#c8502a",0,-1,60);pop();push();tr(0,.45,.24);sc(.26,.26,.14);draw("sph","#e8783a");pop();put("sph",0,.45,.34,.1,.1,.06,"#a83a1a");pop();break}
   case"pig":{push();tr(e.x,e.y,0);ry(D*1.2);if(e.dead===1)sc(1,.4,1);if(e.dead===2)rz(e.dt*7);const f=Math.sin(e.t0*16)*.9;
     put("sph",0,0,0,.3,.26,.42,"#8a8a96");put("sph",0,.22,.32,.19,.19,.19,"#6a6a78");put("cone",0,.2,.5,.06,.15,.06,"#e8a030");push();tr(0,.2,.5);rx(1.57);sc(.06,.15,.06);draw("cone","#e8a030");pop();
     put("sph",0,.04,.22,.2,.12,.08,"#5a8a7a",.1);for(const sd of[-1,1]){push();tr(sd*.26,.08,0);rz(sd*f);sc(.5*sd,.04,.32);tr(.5,0,0);draw("box","#9a9aa6");pop();push();tr(sd*.09,.28,.45);sc(.06);draw("eye","#ffffff");pop()}pop();break}
   case"mbl":{push();tr(e.x,e.y+.42,0);rz(-e.x/.42);if(e.dead===1)sc(1.2,.3,1.2);put("sphL",0,0,0,.44,.42,.42,"#7a3a1e");put("sph",0,.25,0,.3,.2,.3,"#c82a12",.1);pop();push();tr(e.x,e.y+.42,0);ry(D*.5);eyes(0,.04,.36,.07,1);pop();break}
   case"pap":{push();tr(e.x,e.y,0);ry(e.dir>0?0:Math.PI);rz(Math.cos(e.t0*1.6)*.25);if(e.dead===1)sc(1,.2,1);if(e.dead===2)rx(e.dt*9);sc(1.1);draw("plane","#ffffff");pop();break}
   case"pod":{if(e.st===0)break;push();tr(e.x,e.y+.35,0);sc(.34);draw("glow","#ffa030",.5);pop();push();tr(e.x,e.y+.35,0);rz(e.vy<0?Math.PI:0);eyes(0,.05,.3,.07,1);pop();break}
   case"mov":{const k=e.k;if(k==="gondola"){push();tr(e.x+e.w/2,e.y-.1,0);sc(e.w/2+.3,.5,.75);draw("box","#1a1a20");pop();put("box",e.x+e.w/2,e.y+.42,0,e.w+.4,.12,1.5,"#2a2a30");lathe_dummy();push();tr(e.x+e.w+.4,e.y+.5,0);rz(-.3);sc(.12,1,.12);draw("box","#c8b070");pop();put("box",e.x+e.w/2,e.y+.5,.4,e.w*.6,.05,.3,"#c82a2a")}
     else{const cs=LV.th==="castle";put(cs?"box_stone":"box_wood",e.x+e.w/2,e.y+.25,0,e.w,.5,1.6,cs?"#c8c0c8":"#ffffff");for(const sd of[0,1])put("box",e.x+.15+sd*(e.w-.3),e.y-.2,0,.08,.5,.08,"#5a5a60")}break}
   case"fall":{if(e.respawn)break;push();tr(e.x+e.w/2+(e.shake||0),e.y+.25,0);sc(e.w,.5,1.4);draw("box_wood",e.trig||e.falling?"#ff8a7a":"#ffb0a0");pop();break}
   case"spr":{const q=e.sq||0;push();tr(e.x,e.y,0);put("box",0,.06,0,.9,.12,.9,"#3a3a40");for(let k=0;k<4;k++){push();tr(0,.15+k*(.12-q*.06),0);sc(.32,.04,.32);draw("cyl","#c8ccd8",0,-1,80);pop()}put("cyl",0,.62-q*.25,0,.42,.1,.42,"#d0302a");pop();break}
   case"fbar":{for(let k=0;k<e.n;k++){push();tr(e.x+Math.cos(e.a)*k*.5,e.y+Math.sin(e.a)*k*.5,.2);sc(.24);draw("glow","#ff8a20",.9);pop()}break}
   case"can":{put("box",e.x,e.y-.5,0,1,2,1,"#2a2a30",0,-1,60);put("box",e.x,e.y+.05,0,1.08,.18,1.08,"#c8a040",.1);const d=sgn(P.x-e.x)||-1;push();tr(e.x,e.y-.1,0);rz(d>0?-Math.PI/2:Math.PI/2);sc(.38,.7,.38);draw("cyl","#1a1a1e",0,-1,60);pop();
     put("sph",e.x,e.y-.1,.5,.2,.2,.04,"#ffffff",.2);break}
   case"bul":{push();tr(e.x,e.y+.35,0);if(e.dead===2)rz(e.dt*8);if(e.dead===1)sc(1,.3,1);put("sphL",0,0,0,.42,.38,.38,"#7a3a1e");put("sph",0,.22,0,.26,.16,.26,"#c82a12",.1);push();ry(e.dir>0?.6:-.6);eyes(0,.05,.32,.07,1);pop();pop();break}
   case"boss":{push();tr(e.x,e.y,0);if(e.dead){tr(0,1.5,0);rz(e.dt*4);tr(0,-1.5,0);e.y+=0}if(e.inv>0&&Math.floor(t*16)%2){pop();break}const D2=P.x<e.x?-1:1;ry(D2*.6);const w=Math.sin(e.t0*8)*.15;
     put("sph",-.5,.2+Math.max(0,w),0,.35,.24,.45,"#3a2a1a");put("sph",.5,.2+Math.max(0,-w),0,.35,.24,.45,"#3a2a1a");push();tr(0,1.4,-.1);sc(1.6,1.4,.3);draw("box","#8a0a2a");pop();
     push();tr(0,1.45,0);sc(1.15,1.3,1.1);draw("pine","#ffffff",e.hp===1?.15+.15*Math.sin(t*12):0);pop();for(let k=0;k<9;k++){push();tr(0,2.5,0);ry(k/9*TAU);rx(-.3-(k%2)*.3);sc(1.8,1.6,1.8);draw("leaf","#2a8a3a");pop()}
     push();tr(0,2.75,0);sc(.9);draw("crown","#ffffff",.2,-1,90);pop();eyes(0,1.75,.98,.2,1);put("box",0,1.2,1.05,.5,.07,.04,"#3a1a08");put("sph",0,.9,1.0,.18,.08,.08,"#3a1a08");pop();break}}}
function lathe_dummy(){}
function drawItem(it,t){switch(it.k){
  case"coin":push();tr(it.x,it.y+Math.sin(t*2+it.x)*.04,0);ry(t*2.6+it.x*.3);sc(1.05);draw("coin","#ffd23a",.35,-1,90);pop();break;
  case"cpop":push();tr(it.x,it.y,0);ry(t*20);draw("coin","#ffd23a",.5,-1,90);pop();break;
  case"pz":{push();tr(it.x,it.y+Math.sin(t*2.4)*.12,0);ry(Math.sin(t*1.6)*.6);sc(1.1);draw("slice",it.had?"#9ab8ff":"#ffd84a",it.had?.2:.55,-1,90);pop();if(Math.random()<.2)pt(it.x+rr(-.5,.5),it.y+rr(-.5,.5),rr(-.2,.4),[1,.9,.5],.8,rr(.2,.4));break}
  case"cp":{const up=R.cpHit;put("pole",it.x,it.y,0,.05,3.2,.05,"#e8e8ea",0,-1,80);put("sph",it.x,it.y+3.25,0,.12,.12,.12,"#ffd23a",.4);push();tr(it.x+.05,up?it.y+2.2:it.y+.4,0);ry(Math.sin(t*3)*.15);sc(1.2,.9,1);draw("flagc",up?"#ffffff":"#8a8a8a");pop();break}
  case"esp":{push();tr(it.x,it.y,0);ry(t*1.5);sc(.9);draw("cup","#ffffff",.05,-1,80);draw("handle","#ffffff");pop();if(Math.random()<.2)PARTS.push({x:it.x,y:it.y+.6,z:0,vx:rr(-.2,.2),vy:.8,vz:0,life:.8,max:.8,c:[.8,.8,.8],s:.35,g:0,soft:1});break}
  case"pizza":{push();tr(it.x,it.y+.2,0);rx(.7);ry(t);sc(.9);draw("pizza","#ffffff",.08);pop();break}
  case"up":{push();tr(it.x,it.y+.4,0);rz(1.3);ry(t*2);draw("cannolo","#ffffff",.1);pop();break}
  case"star":{push();tr(it.x,it.y,0);ry(t*5);sc(.75);draw("moka","#ffd23a",.7,-1,90);pop();if(Math.random()<.4)pt(it.x+rr(-.4,.4),it.y+rr(0,.8),.3,[1,.9,.4],1,.3);break}
  case"book":{push();tr(it.x,it.y+.5+Math.sin(t*3)*.1,0);ry(t*1.4);put("box",0,0,0,.9,1.1,.25,"#7a1a1a",.1);put("box",.02,0,0,.82,1.02,.27,"#f4ecd8");put("box",0,.2,.14,.5,.12,.02,"#ffd23a",.4);pop();pt(it.x,it.y+.5,.5,[1,.8,.4],.5,2.4);break}}}
function drawWorld(sh){const t=TIME;if(!LV)return;
  if(LV.mesh){reset();draw(LV.mesh,"#ffffff",0,-1,20)}
  if(!sh&&LV.far){reset();draw(LV.far,"#ffffff",0,-1,8)}
  const cx=CAM.x,inV=x=>Math.abs(x-cx)<24;
  // blocks that can be hit
  for(const d of DYN){if(!inV(d.x))continue;const ty=tAt(d.x,d.y);if(!ty)continue;const bo=d.b>0?Math.sin((1-d.b/.2)*Math.PI)*.35:0;
    if(ty>=8&&ty<=10){const on=ty===10||(ty===8&&!SW)||(ty===9&&SW),col=ty===8?"#ff4a3a":ty===9?"#3a8aff":(SW?"#3a8aff":"#ff4a3a");
      if(on){push();tr(d.x+.5,d.y+.5+bo,0);sc(.98);draw("box",col,ty===10?.35:.12,-1,70);pop();if(ty===10){put("box",d.x+.5,d.y+.5+bo,.5,.5,.14,.02,"#ffffff",.8);put("box",d.x+.5,d.y+.5+bo,.5,.14,.5,.02,"#ffffff",.8)}}
      else for(const[a,b_,c_,e_]of[[0,.47,1,.06],[0,-.47,1,.06],[.47,0,.06,1],[-.47,0,.06,1]])put("box",d.x+.5+a,d.y+.5+b_,.46,c_,e_,.06,col,.6);continue}
    if(ty===11||ty===12){const dir=ty===11?1:-1;put("box",d.x+.5,d.y+.5,0,1,.9,1.1,"#3a3a42");for(let k=0;k<2;k++){const ox=((t*3.2*dir/1+k*.5)%1+1)%1;put("box",d.x+ox,d.y+.97,0,.18,.06,1.12,"#ffd23a",.2)}push();tr(d.x+.5,d.y+.5,.56);rz(-t*8*dir);sc(.4,.4,.04);draw("cyl","#9a9aa8",0,-1,80);pop();continue}
    const nm=ty===2?"box_brick":ty===3?"box_dblk":"box_used";push();tr(d.x+.5,d.y+.5+bo,0);sc(.98);draw(MESH[nm]?nm:"box_brick",ty===4?"#ffffff":"#ffffff",ty===3?.12+.08*Math.sin(t*4):0,-1,ty===3?70:20);pop()}
  // the goal
  if(LV.goal){const[gx,gy]=LV.goal;put("pole",gx+.5,gy+1,0,.07,9.6,.07,"#e8eaec",0,-1,90);put("sph",gx+.5,gy+10.7,0,.2,.2,.2,"#ffd23a",.4,-1,90);
    const fy=R&&R.flagY!=null?R.flagY:gy+9.5;push();tr(gx+.5-1.6,fy,0);ry(Math.sin(t*2.5)*.08);sc(1.55,1.05,1);draw("flagc","#ffffff");pop()}
  if(LV.rise&&LV.liq>-3){const lq=LV.liq,lava=LV.liqC===21;push();tr(LV.w/2,lq-6,0);sc(LV.w+40,12,8);draw("box",lava?"#ffffff":"#c8e8ff",lava?1.2:0,lava?21:20,60);pop();
    if(!sh&&Math.random()<.8)PARTS.push({x:CAM.x+rr(-12,12),y:lq,z:rr(-1,1.5),vx:0,vy:rr(.5,2),vz:0,life:rr(.4,1),max:1,c:lava?[1,.5,.1]:[.8,.95,1],s:rr(.15,.3),g:lava?0:-3});
    if(lava)LIGHTS.length&&0}
  for(const e of ENTS)if(inV(e.x)||e.t==="boss")drawEnt(e,t);
  for(const it of ITEMS)if(inV(it.x))drawItem(it,t);
  for(const s of SHOTS){push();tr(s.x,s.y+.2,0);rz(s.r);sc(.42);draw("slice","#ffcf7a",.2);pop();if(!sh)pt(s.x,s.y+.2,0,[1,.6,.2],.6,.5)}
  for(const c of CHUNKS){push();tr(c.x,c.y,c.z);rz(c.r);rx(c.r*.7);sc(.42);draw("box_brick","#ffffff");pop()}
  if(P&&st!=="menu"||P&&st==="menu")drawDueck(P,t);
  if(!sh){for(const p of PARTS){const a=Math.min(1,p.life/(p.max*.5));pt(p.x,p.y,p.z,p.c,p.soft?a*.35:a,p.s)}
    if(P&&P.star>0)pt(P.x,P.y+.9,0,[1,.85,.4],.35,4)}}
// ---------- HUD ----------
let paused=false,isOpen=false,raf=0,lastF=0,FONT="'DM Sans',system-ui,sans-serif";
const btnR=()=>{const w=hud.width,h=hud.height,u=Math.min(w,h)/100;return{u,l:[u*13,h-u*15,u*10],r:[u*36,h-u*15,u*10],d:[u*24.5,h-u*5,u*6.5],a:[w-u*13,h-u*17,u*11],b:[w-u*36,h-u*11,u*9],p:[w-u*7,u*7,u*5]}};
function txt(g,s,x,y,sz,col="#fff",al="left",w=900){g.font=`${w} ${sz}px ${FONT}`;g.textAlign=al;g.textBaseline="middle";g.lineWidth=Math.max(3,sz*.16);g.strokeStyle="rgba(20,12,6,.75)";g.lineJoin="round";g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)}
function hudDraw(){const g=hg,w=hud.width,h=hud.height;g.clearRect(0,0,w,h);if(st!=="play"||!R||!P)return;const u=Math.min(w,h)/100,z=Math.max(14,u*4.6);
  // lives, coins, score
  const fr=z*.9;if(typeof faceImg!=="undefined"&&faceImg.complete){g.save();g.beginPath();g.arc(u*4+fr,u*4+fr,fr,0,TAU);g.fillStyle="#fff";g.fill();g.clip();g.drawImage(faceImg,48,36,104,104,u*4,u*4,fr*2,fr*2);g.restore();g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.arc(u*4+fr,u*4+fr,fr,0,TAU);g.stroke()}
  txt(g,"×"+LIVES,u*4+fr*2+u*1.4,u*4+fr,z);
  const cx0=u*4+fr*2+u*1.4+z*2.6;g.fillStyle="#ffd23a";g.beginPath();g.ellipse(cx0+z*.35,u*4+fr,z*.32,z*.42,0,0,TAU);g.fill();g.strokeStyle="#a86a06";g.lineWidth=2.5;g.stroke();txt(g,"×"+R.coins,cx0+z*.85,u*4+fr,z);
  txt(g,String(R.score).padStart(8,"0"),u*4,u*4+fr*2+z*.8,z*.72,"#ffe9b0","left",800);
  // golden slices
  const sx=w/2-z*1.9;for(let k=0;k<3;k++){const got=R.pz[k],had=R.prevPz[k];g.save();g.translate(sx+k*z*1.9,u*4+fr);g.beginPath();g.moveTo(0,z*.6);g.lineTo(-z*.55,-z*.45);g.quadraticCurveTo(0,-z*.75,z*.55,-z*.45);g.closePath();
    g.fillStyle=got?"#ffd23a":had?"rgba(150,180,255,.55)":"rgba(0,0,0,.35)";g.fill();g.strokeStyle=got?"#fff6c0":"rgba(255,255,255,.6)";g.lineWidth=2.5;g.stroke();if(got){g.fillStyle="#d8901a";g.beginPath();g.arc(-z*.1,-z*.15,z*.1,0,TAU);g.arc(z*.15,z*.05,z*.09,0,TAU);g.fill()}g.restore()}
  // time
  const tm=Math.ceil(R.time);txt(g,"⏱ "+tm,w-u*(TOUCH?14:4),u*4+fr,z,tm<60&&Math.floor(TIME*3)%2?"#ff6a5a":"#fff","right");
  // world-level banner
  if(R.banner>0){const a=Math.min(1,R.banner*1.5),lv=R.i;g.globalAlpha=a;g.fillStyle="rgba(10,6,4,.5)";g.fillRect(0,h*.36,w,h*.2);
    txt(g,`${L("World","Mondo")} ${Math.floor(lv/5)+1}-${lv%5+1}`,w/2,h*.41,z*.9,"#ffcf3a","center",800);txt(g,N(LVL[lv].n),w/2,h*.49,z*1.6,"#fff","center",900);g.globalAlpha=1}
  // floating points
  if(VP)for(const p of POPS){const q=M4.xf(VP,[p.x,p.y,.5]);if(q[2]>1)continue;const X=(q[0]*.5+.5)*w,Y=(1-(q[1]*.5+.5))*h;g.globalAlpha=Math.min(1,p.t*2);txt(g,p.txt,X,Y,z*.8,p.c,"center");g.globalAlpha=1}
  // the king's health
  const bo=ENTS.find(e=>e.t==="boss");if(bo&&bo.awake&&!bo.dead){txt(g,L("The Pineapple King","Il Re Ananas"),w/2,h-u*(TOUCH?30:9),z*.8,"#ffcf3a","center");for(let k=0;k<bo.max;k++){g.fillStyle=k<bo.hp?"#ff4a3a":"rgba(255,255,255,.25)";g.beginPath();g.arc(w/2+(k-(bo.max-1)/2)*z*1.1,h-u*(TOUCH?30:9)+z*.9,z*.35,0,TAU);g.fill()}}
  if(paused)txt(g,L("Paused","Pausa"),w/2,h/2,z*2,"#fff","center");
  // touch buttons
  if(TOUCH){const b=btnR();const bt=(c,lab,on)=>{g.beginPath();g.arc(c[0],c[1],c[2],0,TAU);g.fillStyle=on?"rgba(255,220,120,.45)":"rgba(255,255,255,.16)";g.fill();g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=3;g.stroke();txt(g,lab,c[0],c[1]+1,c[2]*.8,"#fff","center")};
    bt(b.l,"◀",TB.l);bt(b.r,"▶",TB.r);bt(b.d,"▼",TB.d);bt(b.a,"⤒",TB.u);bt(b.b,P.form===2?"🍕":"»",TB.run);bt(b.p,"II",0)}
  else{g.globalAlpha=.6;txt(g,"Esc",w-u*4,h-u*4,z*.5,"#fff","right",600);g.globalAlpha=1}}
// ---------- menus ----------
const uiEl=()=>$("slui");
function ui(html){const e=uiEl();e.innerHTML=html;e.className="dcui on"}
function hideUI(){const e=uiEl();e.className="dcui";e.innerHTML=""}
function menu(){st="menu";paused=false;R=null;demo();playSong("hills");const z=slS(),pzN=pzCount();
  ui(`<div class="dcp menu slp"><h2>Il <i>Salto</i></h2><p>${L("The Pineapple King has stolen Nonna's recipe book and wants pineapple on every pizza in Italy. Run, jump, stomp and wall-jump through 20 levels in 4 worlds to get it back.","Il Re Ananas ha rubato il ricettario della Nonna e vuole l'ananas su ogni pizza d'Italia. Corri, salta, schiaccia e rimbalza sui muri in 20 livelli e 4 mondi per riprenderlo.")}</p>
   <div class="slstat"><span>${L("Levels","Livelli")} <b>${Object.keys(z.lv).length}/20</b></span><span>${L("Golden slices","Tranci d'oro")} <b>${pzN}/60</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(z.earned)}</b></span></div>
   <div class="dcbtns"><button class="big" data-a="map">${L("Play","Gioca")}</button><button data-a="help">${L("How to play","Come si gioca")}</button><button data-a="q">${L("Graphics","Grafica")}: <b>${[L("Fast","Veloce"),L("Good","Buona"),L("Insane","Pazzesca")][z.q]}</b></button><button data-a="back">${L("Back to games","Torna ai giochi")}</button></div></div>`)}
function mapUI(){st="menu";const z=slS();let h="";
  for(let w_=0;w_<4;w_++){h+=`<h3>${L("World","Mondo")} ${w_+1} · ${N(WORLDS[w_])}</h3><div class="slmap">`;for(let k=0;k<5;k++){const i=w_*5+k,lv=LVL[i],d=z.lv[i],lock=i+1>z.un;
      h+=`<button data-a="lv" data-i="${i}" ${lock?"disabled":""} class="${d?"done":""}"><em>${w_+1}-${k+1}${k===4?" 👑":""}</em><b>${lock?"🔒":N(lv.n)}</b><small>${lock?"":[0,1,2].map(j=>d&&d.p[j]?"🍕":"·").join(" ")}${d&&d.t?" · "+Math.round(d.t)+"s":""}</small>${lv.mech&&!lock?`<i>${N(lv.mech)}</i>`:""}</button>`}h+="</div>"}
  ui(`<div class="dcp slp slmapp"><h2>Il <i>Salto</i></h2>${h}<div class="dcbtns"><button data-a="menu">${L("Back","Indietro")}</button></div></div>`)}
function helpUI(){ui(`<div class="dcp slp"><h3>${L("How to play","Come si gioca")}</h3><ul class="slhelp">
  <li><b>${TOUCH?"◀ ▶":"A D / ← →"}</b> ${L("walk","cammina")} · <b>${TOUCH?"»":"Shift / J"}</b> ${L("run (hold)","corri (tieni premuto)")}</li>
  <li><b>${TOUCH?"⤒":"Space / W / ↑"}</b> ${L("jump. Hold it to go higher. Jump again right as you land, while running, for a higher double and a triple flip.","salta. Tieni premuto per andare più in alto. Risalta appena atterri, correndo, per un doppio salto e un triplo salto mortale.")}</li>
  <li>${L("Jump toward a wall in the air to slide, then jump again to wall-jump.","Salta verso un muro per scivolare, poi salta di nuovo per rimbalzare.")}</li>
  <li><b>${TOUCH?"▼":"S / ↓"}</b> ${L("in the air: ground pound. It breaks bricks and squashes everything below. On the ground: crouch.","in aria: schianto a terra. Rompe i mattoni e schiaccia tutto sotto. A terra: abbassati.")}</li>
  <li>☕ ${L("Espresso makes Dueck big. A big Dueck breaks bricks and survives a hit.","L'espresso fa diventare Dueck grande. Grande rompe i mattoni e regge un colpo.")}</li>
  <li>🍕 ${L("A whole pizza lets him throw slices with the run button.","Una pizza intera gli fa lanciare tranci col tasto corsa.")}</li>
  <li>✨ ${L("The golden moka makes him unstoppable for a few seconds.","La moka d'oro lo rende invincibile per qualche secondo.")}</li>
  <li>${L("Stomp pineapples. Don't stomp the spiky chestnuts. Kick snail shells into everything.","Schiaccia gli ananas. Non schiacciare le castagne spinose. Calcia i gusci di lumaca contro tutto.")}</li>
  <li>${L("Find the 3 golden pizza slices in every level. Clearing levels, coins and slices pay Duecks.","Trova i 3 tranci d'oro in ogni livello. Livelli, monete e tranci pagano Dueck.")}</li></ul>
  <div class="dcbtns"><button data-a="menu">${L("Back","Indietro")}</button></div></div>`)}
function pauseUI(){ui(`<div class="dcp slp"><h2>${L("Paused","Pausa")}</h2><div class="dcbtns"><button class="big" data-a="resume">${L("Keep going","Continua")}</button><button data-a="restart">${L("Restart level","Ricomincia")}</button><button data-a="map">${L("Level map","Mappa")}</button><button data-a="q">${L("Graphics","Grafica")}: <b>${[L("Fast","Veloce"),L("Good","Buona"),L("Insane","Pazzesca")][slS().q]}</b></button></div></div>`)}
function togglePause(){if(st!=="play"||!R||R.end||P.dead)return;paused=!paused;SND.pause();if(paused)pauseUI();else hideUI()}
function clearUI(pay,pzPay,first){const i=R.i,last=i===19,nx=i+1;playSong(null);
  ui(`<div class="dcp slp"><h2>${last?L("Nonna's book is back!","Il ricettario è tornato!"):i%5===4?L(`World ${i/5+.8|0} complete!`,`Mondo ${i/5+.8|0} completato!`):L("Level clear!","Livello completato!")}</h2>
  ${last?`<p>${L("The Pineapple King is beaten and the recipe book is safe. No pineapple on any pizza in Italy, ever. Nonna is very proud.","Il Re Ananas è sconfitto e il ricettario è salvo. Niente ananas su nessuna pizza d'Italia, mai. La Nonna è orgogliosissima.")}</p>`:""}
  <div class="slstat"><span>${L("Coins","Monete")} <b>${R.coins}</b></span><span>${L("Slices","Tranci")} <b>${R.pz.map(v=>v?"🍕":"·").join(" ")}</b></span><span>${L("Score","Punti")} <b>${nf(R.score)}</b></span></div>
  <p class="slpay">+${fmt(pay+pzPay)} Duecks${first?` · ${L("first clear","primo completamento")}`:""}</p>
  <div class="dcbtns">${last?"":`<button class="big" data-a="lv" data-i="${nx}">${L("Next level","Prossimo livello")} →</button>`}<button data-a="lv" data-i="${i}">${L("Play again","Rigioca")}</button><button data-a="map">${L("Level map","Mappa")}</button></div></div>`)}
function gameOverUI(){playSong(null);ui(`<div class="dcp slp"><h2>${L("Game over","Game over")}</h2><p>${L("Dueck is out of lives. He's back to 5. Try again!","Dueck ha finito le vite. Ne ha di nuovo 5. Riprova!")}</p><div class="dcbtns"><button class="big" data-a="lv" data-i="${LASTI}">${L("Try again","Riprova")}</button><button data-a="map">${L("Level map","Mappa")}</button></div></div>`)}
let LASTI=0,CAMO=null;
function uiClick(e){const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;ac();SND.pause();
  if(a==="map")mapUI();else if(a==="menu")menu();else if(a==="help")helpUI();else if(a==="back")close(true);
  else if(a==="q"){const z=slS();z.q=(z.q+1)%3;VW=0;if(st==="play")pauseUI();else menu()}
  else if(a==="lv"){const i=+b.dataset.i;LASTI=i;R=null;P=null;startLevel(i,false)}
  else if(a==="resume"){paused=false;hideUI()}else if(a==="restart"){const i=R.i;R=null;P=null;LIVES=Math.max(1,LIVES);startLevel(i,false)}}
// the title screen: Dueck in the first level, the camera drifting
function demo(){if(!LV||LV.i!==0)buildLevel(0);ENTS=[];ITEMS=[];SHOTS=[];DYN=[];for(let y=0;y<LV.h;y++)for(let x=0;x<LV.w;x++){const t=LV.T[y*LV.w+x];if(t===2||t===3||(t>=8&&t<=12))DYN.push({x,y,b:0})}
  for(const[x,y]of LV.b.coins)ITEMS.push({k:"coin",x,y,w:.6,h:.7});for(const e of LV.b.ents)ENTS.push(mkEnt(e));
  P={x:8.5,y:3,vx:0,vy:0,w:.66,h:1.72,form:1,face:1,yaw:.6,ground:1,ph:0,inv:0,star:0,dead:0,flag:0,pound:0,crouch:0,flip:0,grow:0,slide:0};CAM={x:12,y:6.6,lx:0}}
// ---------- the loop ----------
function frame(now){raf=0;if(!isOpen)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,lastF?(now-lastF)/1000:.016);lastF=now;songTick();readInput();
  if(st==="play"&&!paused&&R&&P)step(dt);
  else if(st==="menu"&&P){CAM.x=12+Math.sin(now/5000)*3;CAM.y=6.6;P.ph+=0;stepFx(dt);for(const e of ENTS)e.t0+=dt}
  const env=LV?{...LV.TH}:TH.hills;const shx=SHAKE>0?(Math.random()-.5)*SHAKE*.8:0,shy=SHAKE>0?(Math.random()-.5)*SHAKE*.8:0;
  let at=[CAM.x+shx,CAM.y+shy,0],eye=[CAM.x+shx,CAM.y+1.2+shy,18.5];if(CAMO){at=CAMO.at;eye=CAMO.eye}
  try{renderFrame({eye,at,fov:.6,shadowExt:24},env,drawWorld,{fade:0,hurt:P&&P.dead?.22:0})}catch(err){console.error(err)}
  if(FLASH>0){}hudDraw()}
// ---------- input ----------
let inited=false;
function initInput(){if(inited)return;inited=true;
  addEventListener("keydown",e=>{if(!isOpen)return;if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space"].includes(e.code))e.preventDefault();if(e.repeat)return;K[e.code]=1;if(e.code==="Escape"||e.code==="KeyP"){e.preventDefault();if(st==="play")togglePause()}ac()});
  addEventListener("keyup",e=>{K[e.code]=0});addEventListener("blur",()=>{for(const k in K)K[k]=0;if(st==="play"&&!paused&&isOpen)togglePause()});
  uiEl().addEventListener("click",uiClick);
  const ptr={};const upd=()=>{const b=btnR(),o={};for(const id in ptr){const[x,y]=ptr[id];for(const k of["l","r","d","a","b"]){const c=b[k];if(Math.hypot(x-c[0],y-c[1])<c[2]*1.35)o[k==="a"?"u":k==="b"?"run":k]=1}}TB=o};
  const pos=e=>{const r=hud.getBoundingClientRect();return[(e.clientX-r.left)*hud.width/r.width,(e.clientY-r.top)*hud.height/r.height]};
  hud.addEventListener("pointerdown",e=>{if(st!=="play")return;ac();const p=pos(e),b=btnR();if(Math.hypot(p[0]-b.p[0],p[1]-b.p[1])<b.p[2]*1.6){togglePause();return}if(!TOUCH&&e.pointerType==="mouse")return;e.preventDefault();ptr[e.pointerId]=p;try{hud.setPointerCapture(e.pointerId)}catch(_){}upd()});
  hud.addEventListener("pointermove",e=>{if(ptr[e.pointerId]){ptr[e.pointerId]=pos(e);upd()}});
  const end=e=>{delete ptr[e.pointerId];upd()};hud.addEventListener("pointerup",end);hud.addEventListener("pointercancel",end);
  addEventListener("resize",()=>{VW=0})}
function open(){closeAllWins();isOpen=true;$("slw").hidden=false;hideTip();cv=$("slgl");hud=$("slhud");hg=hud.getContext("2d");
  FONT=(getComputedStyle(document.body).getPropertyValue("--fb")||"").trim()||FONT;
  if(!GLOK||!initGL()){ui(`<div class="dcp slp"><h2>Il <i>Salto</i></h2><p>${L("This game needs WebGL 2, which this browser doesn't have. Try Chrome, Edge, Safari 15+ or Firefox.","Questo gioco richiede WebGL 2, che questo browser non ha. Prova Chrome, Edge, Safari 15+ o Firefox.")}</p><div class="dcbtns"><button data-a="back">${L("Back to games","Torna ai giochi")}</button></div></div>`);uiEl().onclick=uiClick;return}
  initInput();VW=0;LIVES=5;menu();lastF=0;if(!raf)raf=requestAnimationFrame(frame);try{if(TOUCH&&screen.orientation&&screen.orientation.lock)screen.orientation.lock("landscape").catch(()=>{})}catch(e){}}
function close(back){isOpen=false;paused=false;playSong(null);$("slw").hidden=true;hideUI();st="menu";R=null;P=null;for(const k in K)K[k]=0;TB={};if(raf){cancelAnimationFrame(raf);raf=0}if(typeof save==="function")save(true);if(back&&typeof openGames==="function")openGames()}
// ---------- the games room card ----------
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height,sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,"#2a7ae0");sk.addColorStop(1,"#cfeaff");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#7aa0b8";g.beginPath();g.ellipse(w*.3,h*.8,w*.4,h*.35,0,0,TAU);g.ellipse(w*.85,h*.82,w*.35,h*.3,0,0,TAU);g.fill();g.fillStyle="#2a5a2a";for(let i=0;i<9;i++){g.beginPath();g.ellipse(w*(.05+i*.11),h*.66,5,16,0,0,TAU);g.fill()}
  g.fillStyle="#8a5a32";g.fillRect(0,h*.78,w,h*.22);g.fillStyle="#5aa838";g.fillRect(0,h*.76,w,h*.05);
  const bl=(x,y,c)=>{g.fillStyle=c;g.fillRect(x,y,26,26);g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=2;g.strokeRect(x+1,y+1,24,24)};bl(w*.42,h*.34,"#d86a3e");bl(w*.42+26,h*.34,"#f6b21e");bl(w*.42+52,h*.34,"#d86a3e");
  g.fillStyle="#7a3a1a";g.font="900 18px Georgia";g.textAlign="center";g.fillText("D",w*.42+39,h*.34+20);
  const px=w*.28,py=h*.76;g.fillStyle="#1c1c20";g.fillRect(px-8,py-30,7,30);g.fillRect(px+2,py-26,7,24);g.fillStyle="#6c6e62";g.beginPath();g.roundRect?g.roundRect(px-11,py-56,22,28,6):g.rect(px-11,py-56,22,28);g.fill();
  g.fillStyle="#e2b496";g.fillRect(px+9,py-70,6,18);g.fillRect(px-15,py-52,6,16);
  if(typeof faceImg!=="undefined"&&faceImg.complete&&faceImg.naturalWidth){g.save();g.beginPath();g.arc(px,py-68,12,0,TAU);g.clip();g.drawImage(faceImg,48,36,104,104,px-12,py-80,24,24);g.restore()}
  g.fillStyle="#ffd23a";for(let i=0;i<4;i++){g.beginPath();g.ellipse(w*.62+i*22,h*.55,6,8,0,0,TAU);g.fill()}
  g.fillStyle="#fff";g.font="900 26px 'DM Sans',sans-serif";g.textAlign="left";g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.45)";g.strokeText("IL SALTO",14,34);g.fillText("IL SALTO",14,34)}
// a test bot: from every place Dueck can stand, try lots of jumps and see where he lands
function reach(i,form=0,dbg){startLevel(i,false);const L=LV;L.rise=0;L.auto=0;L.liq=undefined;
  for(const e of ENTS)if(e.t==="mov"||e.t==="fall"){const x0=Math.floor(Math.min(e.x0,e.x0+(e.dx||0))),x1=Math.ceil(Math.max(e.x0,e.x0+(e.dx||0))+e.w),ys=[e.y0,e.y0+(e.dy||0)];for(const yy of ys)for(let x=x0;x<x1;x++)if(!L.T[Math.floor(yy)*L.w+x])L.T[Math.floor(yy)*L.w+x]=5}
  ENTS=ENTS.filter(e=>e.t==="spr");ITEMS=[];const pzs=L.b.pzs.map(()=>0);let win=false,maxX=0;const seen=new Set(),Qu=[[L.start[0]+.5,L.start[1],0]];seen.add(Math.floor(Qu[0][0])+","+Qu[0][1]+",0");
  const goalX=L.goal?null:L.boss?L.boss.x0+3:null;let n=0;
  while(Qu.length&&n<3000){const[sx,sy,sw0]=Qu.shift();n++;
    for(const d of[-1,1])for(const v0 of[0,6.2,10])for(const jh of[-1,0,.12,.25,.5])for(const pol of[0,1,2]){
      SW=sw0;R.swT=0;PARTS.length=0;POPS.length=0;CHUNKS.length=0;P={...P,x:sx,y:sy,vx:d*v0,vy:0,form,ground:1,coy:.1,jbuf:0,jt:0,jn:0,landT:9,wall:0,slide:0,wallT:0,wjLock:0,pound:0,crouch:0,inv:0,star:0,dead:0,flag:0,grow:0,stun:0,plat:null,flip:0,cd:1};
      let left=false,t=0,wj=0;for(let k=0;k<600;k++){t+=1/120;const jumping=jh>=0&&t<jh+.02;IN.l=0;IN.r=0;let dd=d;if(pol===1&&t>.3)dd=0;if(pol===2&&wj%2===1)dd=-d;if(dd>0)IN.r=1;if(dd<0)IN.l=1;IN.run=v0>8?1:0;
        let jp=k===0&&jh>=0;if(pol===2&&P.slide&&!P.ground){jp=true;wj++}IN.u=jumping||jp?1:(pol===2&&P.jt<.3&&wj>0?1:0);IN.jp=jp?1:0;IN.d=0;IN.dp=0;IN.rp=0;
        stepPlayer(1/120,true);for(const e of ENTS)if(e.t==="spr"&&over(P,e)&&P.vy<=0&&P.y>e.y+.2){P.y=e.y+e.h;P.vy=23;P.ground=0;P.jt=0}
        if(P.dead)break;if(P.flag){win=true;break}if(goalX&&P.x>goalX)win=true;maxX=Math.max(maxX,P.x);
        L.b.pzs.forEach(([px,py],q)=>{if(Math.abs(P.x-px)<.8&&P.y<py+.55&&P.y+P.h>py-.55)pzs[q]=1});
        if(!P.ground)left=true;if(left&&P.ground&&P.vy<=0){if(dbg&&Math.floor(sx)===dbg[0]&&sy===dbg[1])console.log('SIM',d,v0,jh,pol,P.x.toFixed(2),P.y.toFixed(2));const key=Math.floor(P.x)+","+Math.round(P.y)+","+SW;if(!seen.has(key)){seen.add(key);Qu.push([Math.floor(P.x)+.5,Math.round(P.y),SW])}break}}}}
  return{win,maxX:Math.round(maxX),nodes:seen.size,pzs,w:L.w}}
const stats=()=>{const z=slS();return{lv:Object.keys(z.lv).length,pz:pzCount(),earned:z.earned}};
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"salto",cv:()=>cv,
 load(){$("slw").hidden=false;cv=$("slgl");hud=$("slhud");hg=hud.getContext("2d");hideUI();if(!GLOK||!initGL())return false;VW=0},
 // a run through each world: Dueck follows the ground and jumps whatever is in the way
 shot(i){const lv=[0,6,11,3][i]??0;R=null;startLevel(lv);st="film";playSong(null);R.banner=0;P.x=[22,14,12,10][i];P.form=1;P.h=1.72;P.inv=0;film.j=0;film.vy=0;P.y=film.g(P.x)},
 names:()=>[0,6,11,3].map(i=>N(LVL[i].n)),
 g(x){x=Math.max(0,Math.min(LV.w-1,Math.floor(x)));for(let y=LV.h-2;y>=0;y--){if(tAt(x,y)&&!tAt(x,y+1)&&!tAt(x,y+2)&&y<12)return y+1}return-9},
 run(dt,i,q){const sp=8.6;P.x+=sp*dt;P.vx=sp;P.face=1;P.ph+=dt*sp*1.15;const a=film.g(P.x+.2),b=film.g(P.x+2.3),c=film.g(P.x+1.2);if(P.ground&&(b>P.y+.4||c<P.y-1.5||Math.sin(P.x*.42)>.985)){film.vy=17.5;P.ground=0}
  if(!P.ground){film.vy-=44*dt;P.y+=film.vy*dt;P.vy=film.vy;P.flip=film.vy>-6?(P.flip||0)+dt*0:0;if(film.vy<0&&a>-5&&P.y<=a){P.y=a;P.ground=1;P.vy=0;P.landT=0}if(P.y<-2)film.vy=22}else if(a<P.y-.1){P.ground=0;film.vy=0}else P.y=a>-5?a:P.y;
  for(const e of ENTS)e.t0=(e.t0||0)+dt;stepFx(dt);for(const it of ITEMS)if(!it.got&&Math.hypot((it.x||0)-P.x,(it.y||0)-P.y-1)<1.1)it.got=1;
  const x=P.x,z=[10.5,10,11,10.5][i],s=[1,-1,1,-1][i];CAMO={at:[x+2,Math.max(2.9,P.y+1.5),0],eye:[x-5*s+q*10*s,lerp(2.6,5,q)+Math.max(0,P.y*.5),z]};CAM.x=x+2;CAM.y=6;
  renderFrame({eye:CAMO.eye,at:CAMO.at,fov:.78,shadowExt:24},{...LV.TH},drawWorld,{fade:0,hurt:0})},
 off(){CAMO=null;R=null;P=null;st="menu";playSong(null);$("slw").hidden=true}};
return{film,open,close:()=>close(false),get isOpen(){return isOpen},mini,stats,glok:GLOK,_dbg:()=>({get P(){return P},get R(){return R},get LV(){return LV},get ENTS(){return ENTS},get ITEMS(){return ITEMS},get st(){return st},set camo(v){CAMO=v},reach,IN,K,TB,step,startLevel,set lives(v){LIVES=v},CAM,hurt,powerUp,finish,tAt,moveBody,LVL,frame:(n=1)=>{for(let i=0;i<n;i++)step(1/60)}})}})();