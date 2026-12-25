// ===== Corri, Dueck!: an endless 3D runner through an Italian town (WebGL, loaded on demand) =====
// The game itself lives in run-src/ and is built into js/run.bundle.js (only fetched when you open the game).
// This file is the small bit that sits in the page: the card's preview, the save, and the bridge to money and the online server.
// The best score is S.crd.best (S.run is the clicker's own play-time counter: never store anything there); the server reads it from the save for the "run" leaderboard.
const MTO=(()=>{
const PCOK=(()=>{try{const c=document.createElement("canvas");return!!(c.getContext("webgl2")||c.getContext("webgl"))}catch(e){return false}})();
const VER="8";
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
const num=(v,d=0)=>{v=+v;return isFinite(v)?v:d};
// ---------- save: kept tidy so a bad or old save can't break the game ----------
function crS(){if(!S.crd||typeof S.crd!=="object"||Array.isArray(S.crd))S.crd={};const z=S.crd;
  for(const k of["best","runs","coins","earned","far","smashed"])z[k]=Math.max(0,Math.floor(num(z[k])));
  z.mute=!!z.mute;return z}
const host={data:crS,ink:INK,fmt:n=>fmt(n),it:typeof LANG!=="undefined"&&LANG==="it",
  pay:m=>{const v=Math.round(Math.max(1,base()*Math.max(0,num(m))));earn(v);return v},
  save:()=>{crS();if(typeof save==="function")save(true)},
  net:{ready:()=>typeof ONLINE!=="undefined"&&ONLINE.signedIn(),call:(m,p,b)=>{const ch=ONLINE_CFG.ch;if(m==="GET")return ONLINE.call("GET",p+(p.includes("?")?"&":"?")+"channel="+ch);return ONLINE.call(m,p,Object.assign({channel:ch},b))}},
  close:()=>close()};
const src=()=>new URL("js/run.bundle.js?v="+VER,document.baseURI).href,warm=()=>{if(PCOK)import(src()).catch(()=>0)};   // fetched during the intro
let isOpen=false,root=null,inst=null,busy=false;
// the intro runs the real game too: it boots it early, films it, and leaves it on its menu ready for open()
const film={k:"crd",ok:false,ready:()=>film.ok,cv:()=>inst.film.canvas,
 pre(){film.ok=false;if(!PCOK||inst||busy)return;busy=true;root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000";document.body.appendChild(root);import(src()).then(m=>m.boot(host,root)).then(i=>{inst=i;busy=false;film.ok=true;if(film.dead)film.off()}).catch(e=>{console.error(e);busy=false;teardown()});film.dead=0},
 load(){inst.film.begin()},shot(i){inst.film.shot(i)},run(dt,i,q){inst.film.run(dt,i,q)},off(){film.dead=1;if(inst){inst.film.end();film.kept=1}}};
async function open(){if(film.kept&&inst&&!isOpen){film.kept=0;closeAllWins();hideTip();isOpen=true;crS();return}if(busy||isOpen)return;if(!PCOK){try{toastAlways("Corri, Dueck!",L("This game needs WebGL, which this browser doesn't have.","Questo gioco richiede WebGL, che questo browser non ha."))}catch(e){}return}
  closeAllWins();hideTip();crS();isOpen=true;busy=true;
  root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000";document.body.appendChild(root);
  try{const m=await import(src());if(!isOpen)return;inst=await m.boot(host,root)}
  catch(e){console.error(e);try{toastAlways("Corri, Dueck!",L("Couldn't start the game. Try again.","Impossibile avviare il gioco."))}catch(x){}teardown()}
  finally{busy=false}}
function teardown(){isOpen=false;if(inst){try{inst.destroy()}catch(e){}inst=null}if(root){root.remove();root=null}}
function close(){if(!isOpen&&!inst)return;teardown();if(typeof save==="function")save(true);if(typeof openGames==="function")openGames()}
// the card's picture: an old-town street with washing lines and tricolour flags, Dueck running and the waiter behind him
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height;
  const sk=g.createLinearGradient(0,0,0,h*.55);sk.addColorStop(0,"#2f7fe0");sk.addColorStop(1,"#c8e4ff");g.fillStyle=sk;g.fillRect(0,0,w,h);
  const vx=w*.5,vy=h*.42;
  const cols=["#d9a05b","#c8643c","#e8c27a","#b5523a","#efd9a7","#d98a5f","#c9a86a"];
  for(let s of[-1,1])for(let i=5;i>=0;i--){const f0=i/6,f1=(i+1)/6,x0=vx+s*(w*.08+f0*f0*w*.5),x1=vx+s*(w*.08+f1*f1*w*.5),top0=vy-(16+f0*f0*120),top1=vy-(16+f1*f1*120),b0=vy+f0*f0*h*.6,b1=vy+f1*f1*h*.6;
    g.fillStyle=cols[(i+(s>0?3:0))%cols.length];g.beginPath();g.moveTo(x0,top0);g.lineTo(x1,top1);g.lineTo(x1,b1);g.lineTo(x0,b0);g.fill();
    g.fillStyle="#b5482a";g.beginPath();g.moveTo(x0,top0);g.lineTo(x1,top1);g.lineTo(x1,top1+4+f1*8);g.lineTo(x0,top0+4+f0*8);g.fill();
    const wx=(x0+x1)/2,wy=(top0+top1)/2+(b1-top1)*.3,ws=(f1-f0)*f1*60+3;g.fillStyle="rgba(20,30,40,.6)";g.fillRect(wx-ws/2,wy,ws,ws*1.4);g.fillStyle="#2e6b3a";g.fillRect(wx-ws/2-ws*.35,wy,ws*.3,ws*1.4);g.fillRect(wx+ws/2+ws*.05,wy,ws*.3,ws*1.4)}
  g.fillStyle="#8d857e";g.beginPath();g.moveTo(vx-w*.08,vy);g.lineTo(vx+w*.08,vy);g.lineTo(w*1.05,h);g.lineTo(-w*.05,h);g.fill();
  g.strokeStyle="#c8bfb2";g.lineWidth=3;for(const k of[-1,1]){g.beginPath();g.moveTo(vx+k*w*.027,vy);g.lineTo(vx+k*w*.37,h);g.stroke()}
  // a washing line and a string of little flags
  g.strokeStyle="#eee";g.lineWidth=1.5;g.beginPath();g.moveTo(0,40);g.quadraticCurveTo(w/2,62,w,40);g.stroke();
  const wash=["#fff","#9ec8e8","#f7b6c8","#d81e1e","#f5d020","#fff"];for(let i=0;i<6;i++){const x=30+i*62,y=40+Math.sin((x/w)*Math.PI)*11;g.fillStyle=wash[i];g.fillRect(x,y,i%2?22:30,i%2?30:22)}
  const fl=["#2e8b3a","#fff","#d81e1e"];for(let i=0;i<16;i++){const x=w*(i+.5)/16,y=88+Math.sin(i/15*Math.PI)*12;g.fillStyle=fl[i%3];g.beginPath();g.moveTo(x-9,y);g.lineTo(x+9,y);g.lineTo(x,y+18);g.fill()}
  for(let i=0;i<5;i++){const f=.15+i*.12,x=vx+w*.05*f*3,y=vy+f*f*h*.55,r=2+f*6;g.fillStyle="#ffc928";g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  // Dueck from behind: brown hair, grey tee, dark trousers, white trainers
  const mx=w*.5,my=h*.9;g.fillStyle="#1c1c20";g.fillRect(mx-16,my-40,12,40);g.fillRect(mx+4,my-48,12,36);g.fillStyle="#f2f2f2";g.fillRect(mx-17,my-6,14,6);g.fillRect(mx+3,my-14,14,6);
  g.fillStyle="#6c6e62";g.fillRect(mx-20,my-88,40,48);g.fillStyle="#fff";g.font="900 11px Arial Black,Arial";g.textAlign="center";g.fillText("DUECK",mx,my-66);
  g.fillStyle="#e2b496";g.fillRect(mx-30,my-84,10,30);g.fillRect(mx+20,my-92,10,28);g.beginPath();g.arc(mx,my-100,13,0,7);g.fill();
  g.fillStyle="#7a5636";g.beginPath();g.arc(mx,my-104,14,Math.PI*1.02,Math.PI*1.98);g.fill();for(const[dx,dy]of[[-8,-114],[0,-117],[8,-114]]){g.beginPath();g.arc(mx+dx,my+dy,6,0,7);g.fill()}
  // the waiter, closer and bigger: white shirt, black vest
  const cx=w*.2,cy=h*1.02;g.fillStyle="#1a1a1e";g.fillRect(cx-20,cy-50,16,50);g.fillRect(cx+4,cy-50,16,50);
  g.fillStyle="#f4f4f4";g.fillRect(cx-28,cy-110,56,62);g.fillStyle="#111";g.fillRect(cx-30,cy-110,22,62);g.fillRect(cx+8,cy-110,22,62);
  g.fillStyle="#d9a07a";g.beginPath();g.arc(cx,cy-124,16,0,7);g.fill();g.fillRect(cx+26,cy-140,11,34);
  g.fillStyle="#24201c";g.fillRect(cx-10,cy-117,20,4)}
function stats(){return crS()}
return{film,open,close,warm,get isOpen(){return isOpen},mini,stats,pcok:PCOK}})();
// ===== /Corri, Dueck! =====
