// ===== Il Campetto: 3D streetball (WebGL, loaded on demand) =====
// The game itself lives in hoop-src/ and is built into js/hoop.bundle.js, fetched only when the game or its intro opens.
// This file is the small bit that sits in the page: the card's preview, the save (S.hoop) and the bridge to money.
const HC=(()=>{
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const VER="3";
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
function hcS(){if(!S.hoop||typeof S.hoop!=="object"||Array.isArray(S.hoop))S.hoop={};return S.hoop}
const host={data:hcS,fmt:n=>fmt(n),get it(){return LANG==="it"},
  pay:m=>{m=+m;const v=Math.round(Math.max(1,base()*Math.max(0,isFinite(m)?m:0)));earn(v);const h=hcS();h.earned=(+h.earned||0)+v;return v},
  // online play uses the player's leaderboard account. A page opened from a home network address talks to a test server on the same machine instead.
  net(){const h=location.hostname;if(location.protocol==="http:"&&/^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(h)){let v="";try{v=localStorage.getItem("hc-guest")||"";if(!v)localStorage.setItem("hc-guest",v=Math.random().toString(36).slice(2,8))}catch(e){}return{url:"ws://"+h+":8790/ws/hoops",guest:(hcS().name||"Dueck").replace(/[^\w .-]/g,"").slice(0,11).padEnd(2,"_")+" "+v.slice(0,3),vid:v,ch:"beta"}}
    const c=typeof ONLINE!=="undefined"&&ONLINE.cred?ONLINE.cred():null;return c&&c.api?{url:c.api.replace(/^http/,"ws")+"/ws/hoops",token:c.token,ch:c.ch}:null},
  signup:n=>ONLINE.signup(n),
  save:()=>{if(typeof save==="function")save(true)},close:()=>close()};
const src=()=>new URL("js/hoop.bundle.js?v="+VER,document.baseURI).href;
let isOpen=false,root=null,inst=null,busy=false;
// a browser remembers a failed download, so a second try needs a new address
const get=()=>import(src()).catch(()=>new Promise(r=>setTimeout(r,500)).then(()=>import(src()+"&r="+Date.now())));
const mk=()=>{root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#0d0716";document.body.appendChild(root);return get().then(m=>m.boot(host,root)).then(i=>{inst=i;busy=false;return i})};
// the intro films the real game: it boots it early, and open() then takes over the same running copy
const film={k:"hoop",ok:false,ready:()=>film.ok,cv:()=>inst.film.canvas,
  pre(){film.ok=false;film.dead=0;if(!PCOK||inst||busy)return;busy=true;mk().then(()=>{film.ok=true;if(film.dead)film.off()}).catch(e=>{console.error(e);busy=false;teardown()})},
  load(){inst.film.begin()},shot(i){inst.film.shot(i)},run(dt,i,q){inst.film.run(dt,i,q)},off(){film.dead=1;if(inst){inst.film.end();film.kept=1}}};
const sorry=(a,b)=>{try{toastAlways("Il Campetto",L(a,b))}catch(e){}};
async function open(){
  if(film.kept&&inst&&!isOpen){film.kept=0;closeAllWins();hideTip();isOpen=true;inst.unlock();return}
  if(isOpen)return;if(!PCOK){sorry("This game needs WebGL 2, which this browser doesn't have.","Questo gioco richiede WebGL 2, che questo browser non ha.");return}
  closeAllWins();hideTip();isOpen=true;if(busy)return;busy=true;
  try{await mk();film.kept=0;if(!isOpen)teardown()}catch(e){console.error(e);busy=false;sorry("Couldn't start the game. Try again.","Impossibile avviare il gioco.");teardown()}}
function teardown(){isOpen=false;film.kept=0;film.ok=false;if(inst){try{inst.destroy()}catch(e){console.error(e)}inst=null}if(root){root.remove();root=null}}
function close(){if(!isOpen&&!inst)return;teardown();if(typeof save==="function")save(true);if(typeof openGames==="function")openGames()}
// the card's drawn picture, shown until the real one has loaded
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height,s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#0a0824");s.addColorStop(.6,"#3a1a52");s.addColorStop(1,"#1a1430");g.fillStyle=s;g.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){g.fillStyle="#1c1236";g.fillRect(i*48-8,40+(i*37)%46,44,150);g.fillStyle="#ffc870";for(let k=0;k<7;k++)if((i*5+k*3)%4)g.fillRect(i*48+(k%2)*17,54+(i*37)%46+k*13,8,8)}
  g.fillStyle="#22305a";g.fillRect(0,h*.68,w,h*.32);g.fillStyle="#17827c";g.beginPath();g.moveTo(w*.34,h*.7);g.lineTo(w*.66,h*.7);g.lineTo(w*.8,h);g.lineTo(w*.2,h);g.fill();
  g.fillStyle="#f4ecdf";g.fillRect(w*.37,h*.14,w*.26,h*.27);g.strokeStyle="#c9252b";g.lineWidth=6;g.strokeRect(w*.37,h*.14,w*.26,h*.27);g.lineWidth=4;g.strokeRect(w*.45,h*.25,w*.1,h*.12);
  g.strokeStyle="#ff5a1a";g.lineWidth=6;g.beginPath();g.ellipse(w*.5,h*.44,24,7,0,0,7);g.stroke();g.strokeStyle="#fff8ea";g.lineWidth=2;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(w*.5+i*7.5,h*.46);g.lineTo(w*.5+i*4,h*.6);g.stroke()}
  g.fillStyle="#e8762a";g.strokeStyle="#120a1a";g.lineWidth=4;g.beginPath();g.arc(w*.67,h*.2,19,0,7);g.fill();g.stroke()}
function stats(){const h=hcS(),s=h.st&&typeof h.st==="object"?h.st:{};return{w:+s.w||0,best:+s.best||0,lit:Array.isArray(h.lit)?h.lit.length:0,earned:+h.earned||0}}
return{film,open,close,get isOpen(){return isOpen},mini,stats,pcok:PCOK,get inst(){return inst}}})();
// ===== /Il Campetto =====
