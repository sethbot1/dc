// ===== Golden Dueck Heist: a first-person shooter in a 3D model of a real suburban house (WebGL2, loaded on demand) =====
// The game itself lives in heist-src/ and is built into js/heist.bundle.js (only fetched when you open the game).
// This file is the small bit that sits in the page: the card's preview, the save, and the bridge to money.
// Everything the game keeps is in S.gdh (never S.run: that is the clicker's play-time counter).
const GDH=(()=>{
const PCOK=(()=>{try{if(matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches)return false;const c=document.createElement("canvas");return!!c.getContext("webgl2")}catch(e){return false}})();
const VER="5";
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
const num=(v,d=0)=>{v=+v;return isFinite(v)?v:d};
// ---------- save: kept tidy so a bad or old save can't break the game ----------
function ghS(){if(!S.gdh||typeof S.gdh!=="object"||Array.isArray(S.gdh))S.gdh={};const z=S.gdh;
  for(const k of["wins","runs","best","kills","heads","earned","ghosts"])z[k]=Math.max(0,Math.floor(num(z[k])));
  z.mute=!!z.mute;z.sens=Math.min(3,Math.max(.3,num(z.sens,1)));z.gfx=z.gfx==="lo"?"lo":"hi";return z}
const host={data:ghS,fmt:n=>fmt(n),it:typeof LANG!=="undefined"&&LANG==="it",
  pay:m=>{const v=Math.round(Math.max(1,base()*Math.max(0,num(m))));earn(v);return v},
  save:()=>{ghS();if(typeof save==="function")save(true)},
  close:()=>close()};
let isOpen=false,root=null,inst=null,busy=false;
async function open(){if(busy||isOpen)return;if(!PCOK){try{toast("Golden Dueck Heist",L("This game needs a computer with a mouse and WebGL2.","Questo gioco richiede un computer con mouse e WebGL2."))}catch(e){}return}
  closeAllWins();hideTip();ghS();isOpen=true;busy=true;
  root=document.createElement("div");root.style.cssText="position:fixed;inset:0;z-index:2147483000;background:#0d0f12";document.body.appendChild(root);
  try{const url=new URL("js/heist.bundle.js?v="+VER,document.baseURI).href,m=await import(url);if(!isOpen)return;inst=await m.boot(host,root)}
  catch(e){console.error(e);try{toast("Golden Dueck Heist",L("Couldn't start the game. Try again.","Impossibile avviare il gioco."))}catch(x){}teardown()}
  finally{busy=false}}
function teardown(){isOpen=false;if(inst){try{inst.destroy()}catch(e){}inst=null}if(root){root.remove();root=null}}
function close(){if(!isOpen&&!inst)return;teardown();if(typeof save==="function")save(true);if(typeof openGames==="function")openGames()}
// the card's picture: the greige colonial at dusk, burgundy shutters, porch lights, the willow, and the golden duck in the upstairs window
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height;
  const sk=g.createLinearGradient(0,0,0,h*.7);sk.addColorStop(0,"#1b2440");sk.addColorStop(.6,"#6a5a78");sk.addColorStop(1,"#e8a46a");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#2f4a2a";g.fillRect(0,h*.72,w,h*.28);
  g.fillStyle="#17181b";g.beginPath();g.moveTo(w*.47,h*.74);g.lineTo(w*.55,h*.74);g.lineTo(w*.75,h);g.lineTo(w*.32,h);g.fill();
  const sid="#8d826c",roof="#4a3a30",sh="#4a1f22";
  // left wing (front gable), centre, garage wing
  g.fillStyle=sid;g.fillRect(w*.2,h*.4,w*.16,h*.34);g.fillStyle=roof;g.beginPath();g.moveTo(w*.185,h*.41);g.lineTo(w*.28,h*.24);g.lineTo(w*.375,h*.41);g.fill();
  g.fillStyle=sid;g.fillRect(w*.36,h*.47,w*.2,h*.27);g.fillStyle=roof;g.beginPath();g.moveTo(w*.35,h*.48);g.lineTo(w*.39,h*.33);g.lineTo(w*.56,h*.33);g.lineTo(w*.57,h*.48);g.fill();
  g.fillStyle=sid;g.fillRect(w*.56,h*.5,w*.2,h*.24);g.fillStyle=roof;g.beginPath();g.moveTo(w*.55,h*.51);g.lineTo(w*.66,h*.36);g.lineTo(w*.77,h*.51);g.fill();
  // dormers, one with the duck glowing in it
  for(const[x,gold]of[[.42,1],[.5,0]]){g.fillStyle=sid;g.fillRect(w*x-9,h*.36,18,16);g.fillStyle=roof;g.beginPath();g.moveTo(w*x-12,h*.37);g.lineTo(w*x,h*.31);g.lineTo(w*x+12,h*.37);g.fill();
    g.fillStyle=gold?"#ffd34a":"#2a2c38";g.fillRect(w*x-5,h*.38,10,10);if(gold){const gl=g.createRadialGradient(w*x,h*.43,1,w*x,h*.43,30);gl.addColorStop(0,"rgba(255,210,80,.55)");gl.addColorStop(1,"rgba(255,210,80,0)");g.fillStyle=gl;g.fillRect(w*x-30,h*.43-30,60,60)}}
  // windows with shutters
  const win=(x,y,lit)=>{g.fillStyle=sh;g.fillRect(x-11,y,5,18);g.fillRect(x+6,y,5,18);g.fillStyle=lit?"#f5c77a":"#2a2c38";g.fillRect(x-6,y,12,18)};
  win(w*.28,h*.47,1);win(w*.28,h*.62,0);win(w*.62,h*.58,1);win(w*.7,h*.58,0);
  // porch with white columns and the door
  g.fillStyle="#3a2e28";g.fillRect(w*.35,h*.56,w*.22,5);g.fillStyle="#f2efe6";for(let i=0;i<5;i++)g.fillRect(w*.36+i*w*.05,h*.57,3,h*.17);
  g.fillStyle="#5a3424";g.fillRect(w*.43,h*.62,10,h*.12);g.fillStyle="#ffdca0";g.fillRect(w*.41,h*.6,3,3);
  // the willow on the left
  g.fillStyle="#3a2c20";g.fillRect(w*.08,h*.5,6,h*.24);g.fillStyle="#3f6a2a";g.beginPath();g.ellipse(w*.09,h*.44,w*.08,h*.12,0,0,7);g.fill();
  g.strokeStyle="#5a8a34";g.lineWidth=2;for(let i=0;i<14;i++){const x=w*.02+i*w*.011;g.beginPath();g.moveTo(x,h*.45);g.quadraticCurveTo(x+3,h*.6,x-2,h*.72);g.stroke()}
  // a guard on the lawn, the player's rifle in the corner, and a red-dot crosshair
  const gx=w*.62,gy=h*.84;g.fillStyle="#0e0f12";g.fillRect(gx-6,gy-34,12,22);g.fillRect(gx-6,gy-12,5,12);g.fillRect(gx+1,gy-12,5,12);g.fillStyle="#d9a688";g.beginPath();g.arc(gx,gy-40,6,0,7);g.fill();g.fillStyle="#000";g.fillRect(gx-5,gy-42,10,3);g.fillStyle="#222";g.fillRect(gx-14,gy-28,16,3);
  g.fillStyle="#2a3346";g.beginPath();g.moveTo(w*.78,h);g.lineTo(w*.9,h*.74);g.lineTo(w*.95,h*.76);g.lineTo(w*.92,h);g.fill();g.fillStyle="#c9a45a";g.fillRect(w*.86,h*.86,10,3);
  g.strokeStyle="rgba(255,80,60,.9)";g.lineWidth=2;g.beginPath();g.arc(gx,gy-30,10,0,7);g.stroke();g.fillStyle="#ff4a3a";g.fillRect(gx-1,gy-31,2,2)}
function stats(){return ghS()}
return{open,close,get isOpen(){return isOpen},mini,stats,pcok:PCOK}})();
// ===== /Golden Dueck Heist =====
