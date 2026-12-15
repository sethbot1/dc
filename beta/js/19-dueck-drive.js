// ===== Dueck Drive: an open-world 3D racing game (WebGL2, loaded on demand) =====
// The game itself lives in drive-src/ and is built into js/drive.bundle.js (only fetched when you open the game).
// This file is the small bit that sits in the page: the card's preview, the save, and the bridge to money and the online server.
const DRV=(()=>{
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")&&!matchMedia("(pointer:coarse)").matches}catch(e){return false}})();
const VER="15";
const cl=(v,a,b)=>v<a?a:v>b?b:v,base=()=>Math.max(G.cps||0,(G.click||1)*3,1),payOf=(a,m)=>Math.round(Math.max(a,base()*m)),priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
const num=(v,d=0)=>{v=+v;return isFinite(v)?v:d},obj=v=>v&&typeof v==="object"&&!Array.isArray(v)?v:{};
const CARS=["pico","vento","drago","fulmine","spettro"];
// ---------- save: kept tidy so a bad or old save can't break the game ----------
function drvS(){if(!S.drv||typeof S.drv!=="object"||Array.isArray(S.drv))S.drv={};const z=S.drv;
  const cars={};for(const id of CARS){const c=obj(z.cars)[id];if(c){const lv=Array.isArray(c.lv)?c.lv.slice(0,3).map(x=>cl(Math.floor(num(x)),0,3)):[0,0,0];while(lv.length<3)lv.push(0);cars[id]={lv,color:/^#[0-9a-f]{6}$/i.test(c.color)?c.color:"#f2c230"}}}
  if(!cars.pico)cars.pico={lv:[0,0,0],color:"#f2c230"};z.cars=cars;z.car=cars[z.car]?z.car:"pico";
  const nums=o=>{const r={};for(const k in obj(o)){if(/^[a-z0-9:]{1,16}$/.test(k)&&isFinite(+o[k])&&+o[k]>=0)r[k]=+o[k]}return r};
  z.best=nums(z.best);z.medals=nums(z.medals);for(const k in z.medals)z.medals[k]=cl(Math.floor(z.medals[k]),0,3);z.wins=nums(z.wins);z.traps=nums(z.traps);z.zones=nums(z.zones);z.jumps=nums(z.jumps);
  z.coins=(Array.isArray(z.coins)?z.coins:[]).map(x=>Math.floor(num(x,-1))).filter((x,i,a)=>x>=0&&x<64&&a.indexOf(x)===i);
  z.found=(Array.isArray(z.found)?z.found:[]).filter(x=>typeof x==="string"&&x.length<20).slice(0,20);
  z.odo=Math.max(0,num(z.odo));z.races=Math.max(0,Math.floor(num(z.races)));z.driftBest=Math.max(0,num(z.driftBest));
  z.set=obj(z.set);
  const med=Object.values(z.medals).reduce((a,b)=>a+b,0),w=Object.values(z.wins).reduce((a,b)=>a+b,0);
  z.pts=Math.floor(med*10+w*5+z.coins.length+z.found.length*3+Object.keys(z.traps).length*2+Object.keys(z.zones).length*3+Object.keys(z.jumps).length*2+Object.keys(z.cars).length*5);
  return z}
const host={data:drvS,fmt:n=>fmt(n),toast:(t)=>{try{toast("Dueck Drive",t)}catch(e){}},
  pay:m=>{const v=payOf(0,m);earn(v);return v},price:c=>priceOf(c),money:()=>S.d,spend:c=>{c=Math.round(c);if(!(c>=0)||S.d<c)return false;S.d-=c;return true},
  save:()=>{drvS();if(typeof save==="function")save(true)},
  net:{ready:()=>typeof ONLINE!=="undefined"&&ONLINE.signedIn(),call:(m,p,b)=>{const ch=ONLINE_CFG.ch;if(m==="GET")return ONLINE.call("GET",p+(p.includes("?")?"&":"?")+"channel="+ch);return ONLINE.call(m,p,Object.assign({channel:ch},b))}},
  close:()=>close()};
let isOpen=false,root=null,inst=null,busy=false;
async function open(){if(busy||isOpen)return;if(!PCOK){try{toastAlways("Dueck Drive",L("Needs a PC with WebGL2.","Serve un PC con WebGL2."))}catch(e){}return}
  closeAllWins();hideTip();drvS();isOpen=true;busy=true;
  root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000";document.body.appendChild(root);
  try{const url=new URL("js/drive.bundle.js?v="+VER,document.baseURI).href,m=await import(url);if(!isOpen)return;inst=await m.boot(host,root)}
  catch(e){console.error(e);try{toastAlways("Dueck Drive",L("Couldn't start the game. Try again.","Impossibile avviare il gioco."))}catch(x){}teardown()}
  finally{busy=false}}
function teardown(){isOpen=false;if(inst){try{inst.destroy()}catch(e){}inst=null}if(root){root.remove();root=null}}
function close(){if(!isOpen&&!inst)return;teardown();if(typeof save==="function")save(true);if(typeof openGames==="function")openGames()}
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height;
  const sk=g.createLinearGradient(0,0,0,h*.62);sk.addColorStop(0,"#ff7a3d");sk.addColorStop(.55,"#ffc27a");sk.addColorStop(1,"#ffe6b8");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#fff3c8";g.beginPath();g.arc(w*.7,h*.46,h*.1,0,7);g.fill();
  g.fillStyle="#3a4a66";g.beginPath();g.moveTo(0,h*.62);g.lineTo(w*.2,h*.42);g.lineTo(w*.38,h*.58);g.lineTo(w*.55,h*.36);g.lineTo(w*.78,h*.6);g.lineTo(w,h*.5);g.lineTo(w,h*.64);g.lineTo(0,h*.64);g.fill();
  g.fillStyle="#2a8fb0";g.fillRect(0,h*.6,w,h*.06);
  g.fillStyle="#2d3340";g.beginPath();g.moveTo(w*.46,h*.64);g.lineTo(w*.54,h*.64);g.lineTo(w*.98,h);g.lineTo(w*.02,h);g.fill();
  g.strokeStyle="#fff";g.lineWidth=3;g.setLineDash([14,12]);g.beginPath();g.moveTo(w*.5,h*.66);g.lineTo(w*.5,h);g.stroke();g.setLineDash([]);
  g.fillStyle="#e8461e";g.beginPath();g.roundRect?g.roundRect(w*.4,h*.74,w*.2,h*.12,8):g.rect(w*.4,h*.74,w*.2,h*.12);g.fill();
  g.fillStyle="#1a2230";g.fillRect(w*.43,h*.71,w*.14,h*.05);g.fillStyle="#ff3a2a";g.fillRect(w*.42,h*.8,w*.05,h*.025);g.fillRect(w*.53,h*.8,w*.05,h*.025);
  g.fillStyle="#111";g.fillRect(w*.39,h*.84,w*.05,h*.05);g.fillRect(w*.56,h*.84,w*.05,h*.05)}
function stats(){return drvS()}
return{open,close,get isOpen(){return isOpen},mini,stats,pcok:PCOK}})();
// ===== /Dueck Drive =====
