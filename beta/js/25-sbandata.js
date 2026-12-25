// ===== La Sbandata: 3D drifting (WebGL, loaded on demand) =====
// The game itself lives in drift-src/ and is built into js/drift.bundle.js, fetched only when the game or its intro opens.
// This file is the small bit that sits in the page: the card's preview, the save (S.sband) and the bridge to money.
const SBAN=(()=>{
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const VER="18";
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
function sbS(){if(!S.sband||typeof S.sband!=="object"||Array.isArray(S.sband))S.sband={};return S.sband}
const LOCAL=location.protocol==="http:"&&/^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(location.hostname);
const host={data:sbS,lend:LOCAL,fmt:n=>fmt(n),get it(){return LANG==="it"},
  pay:m=>{m=+m;const v=Math.round(Math.max(1,base()*Math.max(0,isFinite(m)?m:0)));earn(v);const h=sbS();h.earned=(+h.earned||0)+v;return v},
  // online play uses the player's leaderboard account. A page opened from a home network address talks to a test server on the same machine instead.
  net(){const h=location.hostname;if(LOCAL){let v="";try{v=localStorage.getItem("hc-guest")||"";if(!v)localStorage.setItem("hc-guest",v=Math.random().toString(36).slice(2,8))}catch(e){}return{url:"ws://"+h+":8790/ws/drift",guest:(sbS().name||"Dueck").replace(/[^\w .-]/g,"").slice(0,11).padEnd(2,"_")+" "+v.slice(0,3),vid:v,ch:"beta"}}
    const c=typeof ONLINE!=="undefined"&&ONLINE.cred?ONLINE.cred():null;return c&&c.api?{url:c.api.replace(/^http/,"ws")+"/ws/drift",token:c.token,ch:c.ch}:null},
  signup:n=>ONLINE.signup(n),
  save:()=>{if(typeof save==="function")save(true)},close:()=>close()};
const src=()=>new URL("js/drift.bundle.js?v="+VER,document.baseURI).href;
let isOpen=false,root=null,inst=null,busy=false;
// a browser remembers a failed download, so a second try needs a new address
const get=()=>import(src()).catch(()=>new Promise(r=>setTimeout(r,500)).then(()=>import(src()+"&r="+Date.now())));
const mk=()=>{root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#07060e";document.body.appendChild(root);return get().then(m=>m.boot(host,root)).then(i=>{inst=i;busy=false;return i})};
// the intro films the real game: it boots it early, and open() then takes over the same running copy
const film={k:"sband",ok:false,ready:()=>film.ok,cv:()=>inst.film.canvas,
  pre(){film.ok=false;film.dead=0;if(!PCOK||inst||busy)return;busy=true;mk().then(()=>{film.ok=true;if(film.dead)film.off()}).catch(e=>{console.error(e);busy=false;teardown()})},
  load(){inst.film.begin()},shot(i){inst.film.shot(i)},run(dt,i,q){inst.film.run(dt,i,q)},off(){film.dead=1;if(inst){inst.film.end();film.kept=1}}};
const sorry=(a,b)=>{try{toastAlways("La Sbandata",L(a,b))}catch(e){}};
async function open(){
  if(film.kept&&inst&&!isOpen){film.kept=0;closeAllWins();hideTip();isOpen=true;inst.unlock();return}
  if(isOpen)return;if(!PCOK){sorry("This game needs WebGL 2, which this browser doesn't have.","Questo gioco richiede WebGL 2, che questo browser non ha.");return}
  closeAllWins();hideTip();isOpen=true;if(busy)return;busy=true;
  try{await mk();film.kept=0;if(!isOpen)teardown()}catch(e){console.error(e);busy=false;sorry("Couldn't start the game. Try again.","Impossibile avviare il gioco.");teardown()}}
function teardown(){isOpen=false;film.kept=0;film.ok=false;if(inst){try{inst.destroy()}catch(e){console.error(e)}inst=null}if(root){root.remove();root=null}}
function close(){if(!isOpen&&!inst)return;teardown();if(typeof save==="function")save(true);if(typeof openGames==="function")openGames()}
// the card's drawn picture, shown until the real one has loaded
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height,H=h*.62,s=g.createLinearGradient(0,0,0,H);[[0,"#2c3d78"],[.4,"#7a68a8"],[.7,"#c97ca8"],[.88,"#f58f7c"],[1,"#ffad78"]].forEach(q=>s.addColorStop(...q));g.fillStyle=s;g.fillRect(0,0,w,H);
  g.fillStyle="#fff0cc";g.beginPath();g.arc(w*.78,H*.84,h*.045,0,7);g.fill();
  for(let i=0;i<12;i++){g.fillStyle=i%2?"#c58aa8":"#b993b2";const t=h*(.12+(i*37%10)*.017);g.fillRect(w*.3+i*w*.06,H-t,w*.052,t)}
  for(const[x,b,t,k]of[[0,.2,.5,"#f4dcc0"],[.17,.14,.38,"#e8b9a8"],[.29,.1,.29,"#d9c4d2"]]){g.fillStyle=k;g.fillRect(x*w,H-t*h,b*w,t*h);g.fillRect((x+b*.3)*w,H-(t+.05)*h,b*w*.4,h*.06);g.fillStyle="#5a4a6e";for(let y=.07;y<t-.05;y+=.09)g.fillRect((x+.015)*w,H-(t-y)*h,(b-.03)*w,h*.035)}
  const r=g.createLinearGradient(0,H,0,h);r.addColorStop(0,"#c79aa8");r.addColorStop(1,"#7d6a90");g.fillStyle=r;g.fillRect(0,H,w,h-H);g.fillStyle="#54497e66";for(let i=0;i<4;i++){g.beginPath();g.moveTo(w*(.2+i*.26),H);g.lineTo(w*(.24+i*.26),H);g.lineTo(w*(i*.26-.02),h);g.lineTo(w*(i*.26-.12),h);g.fill()}
  for(const[x,k]of[[.5,.8],[.64,.62],[.92,1.05]]){const X=x*w,Y=H-h*.5*k;g.strokeStyle="#3b2440";g.lineCap="round";g.lineWidth=h*.016*k;g.beginPath();g.moveTo(X,H+h*.02);g.quadraticCurveTo(X+w*.012,H-h*.2*k,X,Y);g.stroke();g.lineWidth=h*.02*k;for(let i=0;i<9;i++){const a=-2.95+i*.35,R=h*.15*k;g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+Math.cos(a)*R*.7,Y+Math.sin(a)*R*.7,X+Math.cos(a)*R*1.15,Y+Math.sin(a)*R*.55+R*.45);g.stroke()}}
  for(let i=0;i<9;i++){g.fillStyle=`rgba(250,226,222,${.34-i*.03})`;g.beginPath();g.arc(w*.62+i*17,h*.84-i*3,20+i*6,0,7);g.fill()}
  g.save();g.translate(w*.45,h*.76);g.rotate(-.12);g.fillStyle="#c9252b";g.beginPath();g.moveTo(-88,20);g.lineTo(-84,-6);g.lineTo(-40,-12);g.lineTo(-16,-36);g.lineTo(38,-36);g.lineTo(66,-12);g.lineTo(86,-8);g.lineTo(88,20);g.fill();g.fillStyle="#2a2038";g.beginPath();g.moveTo(-30,-12);g.lineTo(-10,-31);g.lineTo(34,-31);g.lineTo(54,-12);g.fill();for(const x of[-54,54]){g.fillStyle="#15101c";g.beginPath();g.arc(x,20,17,0,7);g.fill();g.fillStyle="#d8d4e4";g.beginPath();g.arc(x,20,9,0,7);g.fill()}g.fillStyle="#fff3c8";g.fillRect(-90,-3,9,8);g.restore()}
function stats(){const h=sbS(),s=h.st&&typeof h.st==="object"?h.st:{};return{best:+s.best||0,ang:+s.ang||0,stage:Math.min(30,+h.stage||0),earned:+h.earned||0}}
return{film,open,close,get isOpen(){return isOpen},mini,stats,pcok:PCOK,get inst(){return inst}}})();
// ===== /La Sbandata =====
