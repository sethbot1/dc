// ===== Pay Dirt: name one thing, the rarer the deeper (its own page in paydirt/, opened in a window here) =====
// It keeps its own save (localStorage "paydirt1") and pays no Duecks, so nothing in it can touch the clicker's numbers.
const PDIRT=(()=>{
let isOpen=false,fr=null,api=null,busy=null;
const src=()=>"paydirt/index.html?h="+Math.floor(Date.now()/36e5);
const mk=()=>busy||(busy=new Promise((ok,no)=>{fr=document.createElement("iframe");fr.title="Pay Dirt";fr.allow="clipboard-write; web-share";fr.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147483000;background:#2d3a78";
  const lim=setTimeout(()=>no(new Error("Pay Dirt took too long")),15000);fr.onload=()=>{clearTimeout(lim);api=fr&&fr.contentWindow&&fr.contentWindow.PAYDIRT||null;if(api)api.signup=n=>typeof ONLINE!=="undefined"?ONLINE.signup(n):"";api?ok(api):no(new Error("Pay Dirt didn't start"))};fr.src=src();document.body.appendChild(fr)}));
function teardown(){isOpen=false;film.kept=0;film.ok=false;busy=null;api=null;if(fr){fr.remove();fr=null}}
function close(){if(!isOpen&&!fr)return;teardown();if(typeof openGames==="function")openGames()}
// the intro films the real mine, then open() hands over the same window
const film={k:"paydirt",ok:false,ready:()=>film.ok,cv:()=>api.canvas,
  pre(){film.ok=false;film.dead=0;if(fr)return;mk().then(()=>{film.ok=true;if(film.dead)film.off()}).catch(e=>{console.error(e);teardown()})},
  load(){api.film(1)},shot(i){api.shot(i)},run(dt,i,q){api.run(dt,i,q)},off(){film.dead=1;if(api){api.film(0);film.kept=1}}};
async function open(){if(isOpen)return;closeAllWins();hideTip();isOpen=true;
  try{await mk();if(!isOpen)return teardown();film.kept=0;fr.contentWindow.focus()}catch(e){console.error(e);teardown();try{toastAlways("Pay Dirt",L("Couldn't start the game. Try again.","Impossibile avviare il gioco. Riprova."))}catch(_){}}}
addEventListener("message",e=>{if(fr&&e.source===fr.contentWindow&&e.origin===location.origin&&e.data==="paydirt:close")close()});
function stats(){let s={};try{s=JSON.parse(localStorage.getItem("paydirt1")||"{}")||{}}catch(e){}const n=v=>Number.isFinite(+v)?+v:0;return{best:n((s.best||{}).endless),dug:n(s.dug),days:Object.keys(s.days||{}).length}}
// the card's drawn picture, shown until the real one has loaded
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height;["#8a5a34","#b4552e","#b8925a","#3a3440","#5a3a8a"].forEach((q,i)=>{g.fillStyle=q;g.fillRect(0,h*(.2+i*.16),w,h*.17)});g.fillStyle="#ff9a76";g.fillRect(0,0,w,h*.2);
  g.fillStyle="#1c1016";g.fillRect(w/2-26,h*.2,52,h*.42);g.fillStyle="#ff6a2a";g.beginPath();g.roundRect(w/2-28,h*.45,56,60,22);g.fill();g.fillStyle="#ffe27a";g.beginPath();g.arc(w/2,h*.56,16,0,7);g.fill();g.fillStyle="#c9ced8";g.beginPath();g.moveTo(w/2-24,h*.7);g.lineTo(w/2+24,h*.7);g.lineTo(w/2,h*.9);g.fill()}
return{film,open,close,get isOpen(){return isOpen},mini,stats}})();
// ===== /Pay Dirt =====
