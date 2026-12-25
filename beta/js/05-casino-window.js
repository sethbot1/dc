

// ===== casino window =====
let kOpen=false,kg="slots";
function setKg(g){kg=g;[...$("kgames").children].forEach(b=>b.classList.toggle("on",b.dataset.g===g));["slots","bj","race","rl"].forEach(x=>$("g-"+x).hidden=x!==g);if(g==="rl")rlShow();
  if(g==="slots")slShow();if(g==="bj")bjRender();if(g==="race"){if(!RC)newRace();else drawTrack(rRace?RC.hs.map((_,i)=>posAt(rRace.t,i)):null)}}
$("kgames").onclick=e=>{const b=e.target.closest("button");if(b){SFX.chip();setKg(b.dataset.g)}};
function openKas(){closeAllWins();kOpen=true;$("kwin").hidden=false;hideTip();syncBets();setKg(kg);kHead()}
/* closeKas: see 01-hoisted.js */
/* kHead: see 01-hoisted.js */
$("kClose").onclick=closeKas;
setInterval(()=>{if(kOpen){kHead();syncBets()}},250);
addEventListener("resize",()=>{if(kOpen&&kg==="race"&&rState!=="run")drawTrack(rRace?RC.hs.map((_,i)=>posAt(rRace.t,i)):null);if(cOpen)renderCx(true)});
/* closeAllWins: see 01-hoisted.js */
addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(kOpen)closeKas();if(cOpen)closeCx();if(GM.open)closeGames()});

// crypto tab badge: how many coins you hold
// markets tab badge: stocks you hold or short, plus coins you hold
setInterval(()=>{const n=STK.filter(s2=>(S.pf[s2.k]&&S.pf[s2.k].sh>0)||S.shs[s2.k]).length+CX.filter(c=>S.cx[c.sy]&&S.cx[c.sy].q>0).length,b=$("mbadge");b.hidden=!n;b.textContent=n},1000);
let lastX="mkt";
document.querySelectorAll(".xsw").forEach(el=>el.onclick=e=>{const b=e.target.closest("button");if(!b||b.classList.contains("on"))return;if(b.dataset.x==="cx")openCx();else openMkt()});

// ===== Difesa Dueck: a tower defense game =====
// Pests march across the piazza to the trattoria door. Towers cost gold (earned by kills, separate from Duecks);
// every wave you clear pays real Duecks into the till, scaled by your production and the difficulty.
const TD=(()=>{
const COLS=20,ROWS=12,ROUNDS=30;
const MAPS=[
  {n:["The Kitchen Road","La Via della Cucina"],d:["One winding road to the door. A good first night.","Una strada sola fino alla porta. Buona per cominciare."],
   p:[[[-1,2],[4,2],[4,8],[9,8],[9,3],[14,3],[14,9],[20,9]]],th:"piazza",seed:3,
   deco:[["fountain",7,5.5],["umbrella",11.5,6],["umbrella",2,10.5,"#1d7a4b"],["umbrella",8,10.6],["umbrella",17,5.6,"#1d7a4b"],["tree",1,.8],["tree",16.6,1.2,.7],["tree",.8,6.4],["tree",12.4,10.7,.55],
     ["lemon",3.2,.7],["lemon",10.5,1],["lemon",18.6,7.6],["lemon",19.2,2.6],["planter",.6,4.2],["planter",5.2,11.5],["planter",16.2,11.5],["vespa",11.4,8.8,.4,"#c9252b"],["vespa",18.3,10.7,-.2],
     ["lamp",2.5,1.3],["lamp",8.4,2.4],["lamp",13,2.3],["lamp",15.5,8],["lamp",5.4,9.6],["lamp",10.6,9.5],["lamp",19.4,11.3],["lamp",19,4.5]]},
  {n:["The Market","Il Mercato"],d:["A long serpentine through the stalls: more road, but the pests come thicker.","Un lungo serpente tra le bancarelle: più strada, ma più parassiti."],
   p:[[[-1,1],[17,1],[17,4],[2,4],[2,7],[17,7],[17,10],[20,10]]],hp:1.15,th:"market",seed:11,
   deco:[["stall",4.5,2.9,2.4,"#c9252b"],["stall",9.5,2.9,2,"#1d7a4b"],["stall",14,2.9,2.4,"#d4951a"],["stall",7,5.9,2.4,"#2f6fc0"],["stall",12.5,5.9,2,"#c9252b"],["stall",17,5.9,2.2,"#1d7a4b"],["stall",5.5,8.9,2.4,"#d4951a"],["stall",11,8.9,2.4,"#8a2446"],
     ["crate",.7,2.6],["crate",1.3,3.3,"#f5d33a"],["crate",18.6,2.2,"#f08a24"],["crate",19.2,3,"#6a2b6e"],["crate",.6,8.8,"#3f8a2c"],["crate",15.6,8.6,"#f5d33a"],["crate",3.2,10.6],["crate",8.2,10.5,"#f08a24"],["crate",13.4,11.1,"#6a2b6e"],["crate",14.1,10.6],
     ["tree",1,11,.6],["tree",18.6,11.2,.55],["tree",19,.8,.55],["planter",9,.45],["planter",4,11.5],["vespa",15.8,11.2,.1,"#f0c040"],
     ["lamp",.6,.5],["lamp",6,.4],["lamp",12.5,.4],["lamp",18.6,8.6],["lamp",.6,6],["lamp",9.5,10.4],["lamp",19.2,4.6],["lamp",16.4,10.5]]},
  {n:["The Harbour","Il Porto"],d:["Two roads up from the docks meet in the middle. Hard.","Due strade dal molo si incontrano a metà. Difficile."],
   p:[[[-1,3],[6,3],[6,6],[13,6],[13,10],[17,10],[17,2],[20,2]],[[-1,9],[6,9],[6,6],[13,6],[13,10],[17,10],[17,2],[20,2]]],hp:1.1,th:"harbour",seed:5,
   deco:[["bollard",2,.75],["bollard",6,.75],["bollard",10,.75],["bollard",14,.75],["bollard",18,.75],["barrel",1,1.5],["barrel",1.7,1.75],["barrel",8.4,11.1],["barrel",19,8],["barrel",19.3,8.7],
     ["rope",3.2,5],["rope",10.3,4.6],["rope",15.6,1.5],["net",9.6,8],["net",15.2,8.3],["net",3,11],["crate",3,7.6,"#c0d4dc"],["crate",11.6,1.6,"#c0d4dc"],["crate",18.6,5.2,"#e2a33a"],["crate",4,7.9,"#c0d4dc"],
     ["lamp",2.5,2.2],["lamp",9,2.4],["lamp",15,4.6],["lamp",3,10.4],["lamp",10,10.4],["lamp",18.6,10.6],["lamp",19.3,3.4],["lamp",9.8,5]]}];
const DIFF=[{n:["Easy","Facile"],s:["more gold, weaker pests","più oro, parassiti deboli"],hp:.6,g:320,lv:30,r:.6},
  {n:["Normal","Normale"],s:["the way it's meant","come si deve"],hp:.85,g:260,lv:20,r:1},
  {n:["Hard","Difficile"],s:["for the bravest chef","per lo chef più coraggioso"],hp:1.15,g:220,lv:10,r:1.8}];
// pests. hp, speed (tiles/s), gold, lives taken, size, armor (flat damage cut)
const EN={
  mouse:{e:"🐭",n:["Mouse","Topo"],hp:26,sp:1.6,g:3,lv:1,sz:.5},
  rat:{e:"🐀",n:["Rat","Ratto"],hp:70,sp:1.1,g:5,lv:1,sz:.62},
  roach:{e:"🪳",n:["Cockroach","Scarafaggio"],hp:13,sp:2.4,g:1,lv:1,sz:.42},
  pigeon:{e:"🐦",n:["Pigeon (flies)","Piccione (vola)"],hp:42,sp:1.45,g:5,lv:1,sz:.55,fly:1},
  critic:{e:"🧐",n:["Food critic (armored)","Critico (corazzato)"],hp:160,sp:.85,g:12,lv:2,sz:.62,ar:4},
  insp:{e:"🕵️",n:["Health inspector (heals)","Ispettore (cura)"],hp:220,sp:.9,g:16,lv:2,sz:.62,heal:1},
  tax:{e:"💼",n:["Tax collector (splits)","Esattore (si divide)"],hp:620,sp:.6,g:30,lv:4,sz:.7,ar:8,split:"roach"},
  boss:{e:"🐀",n:["The Rat King","Il Re dei Ratti"],hp:2600,sp:.42,g:250,lv:20,sz:1.15,ar:6,boss:1,spawn:"rat"}};
// towers. rng in tiles, rate in shots/s, ps projectile speed
const TW={
  olive:{e:"🫒",c:"#7d9a3a",n:["Olive Slinger","Fionda d'Olive"],cost:50,rng:2.5,dmg:14,rate:1.5,ps:9,air:1,
    d:["Cheap, steady shots. Hits flyers.","Colpi economici e costanti. Colpisce chi vola."],p4:["Level 4: fires at two pests at once.","Livello 4: spara a due parassiti insieme."]},
  esp:{e:"☕",c:"#8a5432",n:["Espresso Gun","Cannone Espresso"],cost:110,rng:2.2,dmg:5.5,rate:6,ps:13,air:1,
    d:["Very fast, weak hits. Hits flyers. Bad against armor.","Velocissimo ma debole. Colpisce chi vola. Male contro le corazze."],p4:["Level 4: every hit strips armor.","Livello 4: ogni colpo toglie corazza."]},
  oven:{e:"🍕",c:"#c2512a",n:["Pizza Oven","Forno a Legna"],cost:180,rng:2.8,dmg:36,rate:.6,ps:5,spl:1.05,lob:1,
    d:["Lobs pizzas that splash a crowd. Can't hit flyers.","Lancia pizze che colpiscono un gruppo. Non colpisce chi vola."],p4:["Level 4: much bigger splash.","Livello 4: esplosione molto più grande."]},
  parm:{e:"🧀",c:"#d9aa2c",n:["Parmesan Grater","Grattugia"],cost:140,rng:1.9,dmg:5,rate:2,aura:1,slow:.35,
    d:["Grates everything around it and slows it down.","Gratta tutto intorno e lo rallenta."],p4:["Level 4: slows harder and reaches flyers.","Livello 4: rallenta di più e prende chi vola."]},
  knife:{e:"🔪",c:"#56606b",n:["Chef's Knives","Coltelli dello Chef"],cost:280,rng:5.2,dmg:110,rate:.45,hit:1,air:1,
    d:["Long range, huge hits that ignore armor.","Lungo raggio, colpi enormi che ignorano la corazza."],p4:["Level 4: every third throw is a 2.5× crit.","Livello 4: ogni terzo lancio fa 2,5×."]},
  vino:{e:"🍷",c:"#8a2446",n:["Wine Cellar","Cantina"],cost:220,rng:1.6,buff:[.2,.3,.4,.6],
    d:["Towers nearby deal more damage and reach further.","Le torri vicine fanno più danno e arrivano più lontano."],p4:["Level 4: +60% damage nearby.","Livello 4: +60% di danno vicino."]},
  till:{e:"💰",c:"#b48a26",n:["The Till","La Cassa"],cost:200,inc:[30,55,90,150],
    d:["Pays gold at the end of every wave.","Paga oro alla fine di ogni ondata."],p4:["Level 4: 150 gold a wave.","Livello 4: 150 oro a ondata."]}};
const TK=Object.keys(TW);
const LV=[{dm:1,rg:0,rt:1},{dm:1.6,rg:.3,rt:1.12},{dm:2.5,rg:.55,rt:1.25},{dm:4,rg:.9,rt:1.4}],UPC=[.75,1.3,2.2];
const MODES=[["first",L("First","Primo")],["last",L("Last","Ultimo")],["strong",L("Strong","Forte")],["close",L("Close","Vicino")]];
const N=a=>L(a[0],a[1]);
let st=null,open=false,raf=0,lastF=0,acc=0,speed=1,cfg={m:0,d:1},place=null,hover=null,sel=null,bg=null,lay={ts:30,ox:0,oy:0,w:0,h:0},msgT=0,uiT=0,selKey="";
const tdS=()=>{if(!S.td||typeof S.td!=="object")S.td={waves:0,earned:0,wins:0};if(!Array.isArray(S.td.best))S.td.best=[0,0,0];return S.td};let totEarned=0;
const cv=$("tdcv");
// ---------- paths ----------
function mkPath(pts){pts=pts.map(([c,r])=>[c+.5,r+.5]);const segs=[];let len=0;for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],l=Math.hypot(x1-x0,y1-y0);segs.push({x0,y0,x1,y1,l,s:len});len+=l}return{pts,segs,len}}
function posOn(P,d){for(const s of P.segs)if(d<=s.s+s.l){const k=(d-s.s)/s.l;return[s.x0+(s.x1-s.x0)*k,s.y0+(s.y1-s.y0)*k,s.x1-s.x0]}const s=P.segs[P.segs.length-1];return[s.x1,s.y1,1]}
function blockedOf(m){const b=new Set();m.p.forEach(pts=>{for(let i=1;i<pts.length;i++){const[c0,r0]=pts[i-1],[c1,r1]=pts[i];
  for(let c=Math.min(c0,c1);c<=Math.max(c0,c1);c++)for(let r=Math.min(r0,r1);r<=Math.max(r0,r1);r++)if(c>=0&&c<COLS&&r>=0&&r<ROWS)b.add(c+","+r)}});return b}
// ---------- waves ----------
function waveDef(w){const n=Math.round(6+w*1.35),g=[];
  if(w%10===0){g.push({t:"boss",n:Math.max(1,Math.floor(w/10)-(w>=30?1:0))||1,gap:4});g.push({t:"rat",n:Math.round(n*.6),gap:.55});if(w>=20)g.push({t:"critic",n:Math.round(w/5),gap:1.4});return g}
  g.push({t:"mouse",n:Math.round(n*(w<4?1:.5)),gap:.7});
  if(w>=3)g.push({t:"rat",n:Math.round(n*.45),gap:.85});
  if(w>=4&&w%3===1)g.push({t:"roach",n:Math.round(n*1.1),gap:.22});
  if(w>=5&&w%2===1)g.push({t:"pigeon",n:Math.round(n*.35),gap:.8});
  if(w>=7)g.push({t:"critic",n:Math.round(1+w/5),gap:1.5});
  if(w>=9&&w%3===0)g.push({t:"insp",n:Math.max(1,Math.round(w/7)),gap:2.4});
  if(w>=12&&w%4===0)g.push({t:"tax",n:Math.max(1,Math.round(w/8)),gap:3});
  if(w>30)g.push({t:["critic","tax","pigeon","insp"][w%4],n:Math.round((w-30)/2)+2,gap:1.2});
  return g}
const hpMul=w=>Math.pow(1.095,w-1)*(w>30?Math.pow(1.05,w-30):1)*st.D.hp*(st.M.hp||1);
const goldOf=(T,w)=>Math.round(T.g*1.6*(1+.025*(w-1)));
function duecksFor(w){const cps=Math.max(G.cps||0,(G.click||1)*3,1);return Math.max(30*w,cps*(8+w*1.5))*st.D.r}
// ---------- save slots: 3 games, saved between waves (beta: in their own storage spot, never the real save) ----------
const SLK="dueckClickerBeta.tdSlots";let slot=0,slotPick=0,delArm=-1;
function slotsGet(){let a=null;try{a=JSON.parse(localStorage.getItem(SLK))}catch(e){}if(!Array.isArray(a))a=[];return[0,1,2].map(i=>a[i]&&typeof a[i]==="object"&&Array.isArray(a[i].towers)?a[i]:null)}
function slotsPut(a){try{localStorage.setItem(SLK,JSON.stringify(a));return true}catch(e){return false}}
const canSave=()=>!!st&&!st.over&&!st.q.length&&!st.en.length;
function snap(){return{v:1,m:st.mi,d:st.di,gold:st.gold,lives:st.lives,wave:st.wave,cleared:st.cleared,kills:st.kills,leaks:st.leaks,earned:st.earned,won:st.won,endless:st.endless,
  towers:st.towers.map(t=>({k:t.k,c:t.c,r:t.r,lv:t.lv,mode:t.mode,kills:t.kills,dmgDone:Math.round(t.dmgDone),paid:t.paid})),at:Date.now()}}
function autosave(){if(DEMO||!canSave())return false;const a=slotsGet();a[slot]=snap();if(!slotsPut(a))return false;st.savedW=st.cleared;st.savedAt=Date.now();return true}
function loadSlot(i){const s=slotsGet()[i];if(!s)return;slot=i;cfg.m=Math.min(MAPS.length-1,Math.max(0,s.m|0));cfg.d=Math.min(2,Math.max(0,s.d|0));newGame(true);
  Object.assign(st,{gold:Math.max(0,+s.gold||0),lives:Math.max(1,s.lives|0),wave:s.wave|0,cleared:s.wave|0,kills:s.kills|0,leaks:s.leaks|0,earned:+s.earned||0,won:!!s.won,endless:!!s.won||!!s.endless,savedW:s.wave|0,savedAt:s.at||Date.now()});
  for(const o of s.towers){if(!o||!TW[o.k]||!canPlace(o.c,o.r))continue;st.towers.push({k:o.k,T:TW[o.k],c:o.c,r:o.r,x:o.c+.5,y:o.r+.5,lv:Math.min(3,Math.max(0,o.lv|0)),cd:0,ang:-Math.PI/2,
    mode:MODES.some(m=>m[0]===o.mode)?o.mode:"first",kills:o.kills|0,dmgDone:+o.dmgDone||0,paid:+o.paid||TW[o.k].cost,shots:0,fire:0,id:++st.eid})}
  rebuff();msg(L(`Welcome back. Wave ${st.wave+1} is next.`,`Bentornato. Prossima: ondata ${st.wave+1}.`),3)}
function clearSlot(i){const a=slotsGet();a[i]=null;slotsPut(a)}
function ago(t){const m=Math.round((Date.now()-t)/60000);return m<1?L("just now","adesso"):m<60?L(`${m} min ago`,`${m} min fa`):m<1440?L(`${Math.round(m/60)} h ago`,`${Math.round(m/60)} h fa`):L(`${Math.round(m/1440)} days ago`,`${Math.round(m/1440)} giorni fa`)}
// ---------- game ----------
function newGame(loading){const M=MAPS[cfg.m],D=DIFF[cfg.d];const paths=M.p.map(mkPath);const a=paths[0].pts[0],b=paths[0].pts[paths[0].pts.length-1];
  st={M,D,mi:cfg.m,di:cfg.d,savedW:0,savedAt:0,paths,fp:mkPath([[a[0]-.5,a[1]-.5],[b[0]-.5,b[1]-.5]]),blocked:blockedOf(M),towers:[],en:[],pr:[],fx:[],q:[],gold:D.g,lives:D.lv,wave:0,cleared:0,t:0,
    eid:0,kills:0,leaks:0,earned:0,won:false,over:false,endless:false,auto:$("tdAuto").checked,spent:0,shake:0};
  place=null;sel=null;selKey="";bg=null;$("tdOv").innerHTML="";speed=1;syncSpd();layout();if(!loading)msg(L("Build some towers, then start the first wave.","Costruisci qualche torre, poi avvia la prima ondata."),4)}
function callWave(){if(!st||st.over||(st.won&&!st.endless))return;const early=st.en.length||st.q.length;st.wave++;const w=st.wave;
  if(early&&w>1){const b=8+w*2;st.gold+=b;msg(L(`Wave ${w} sent early: +${b} gold`,`Ondata ${w} in anticipo: +${b} oro`),2)}else msg(L(`Wave ${w}`,`Ondata ${w}`)+(w%10===0?" · "+N(EN.boss.n)+"!":""),2);
  let off=st.t+.6;waveDef(w).forEach((g,gi)=>{for(let i=0;i<g.n;i++)st.q.push({t:off+gi*1.4+i*g.gap,type:g.t,pi:(i+gi)%st.paths.length,w})});st.q.sort((a,b)=>a.t-b.t);
  if(w%10===0)SFX.trumpet();else SFX.bell&&SFX.tone(660,.15,"triangle",.05)}
function spawn(type,pi,d,w){const T=EN[type],h=T.hp*hpMul(w);const P=T.fly?st.fp:st.paths[pi%st.paths.length];
  const e={type,T,P,pi,d:Math.max(0,d||0),hp:h,max:h,ar:(T.ar||0)*(1+w*.03),slow:0,slowT:0,x:0,y:0,dir:1,id:++st.eid,w,cd:T.spawn?3:1,hitT:0};
  const p=posOn(P,e.d);e.x=p[0];e.y=p[1];st.en.push(e);return e}
function hurt(e,dmg,src,pierce){if(e.dead)return;const d=pierce?dmg:Math.max(dmg*.2,dmg-e.ar);const dealt=Math.min(d,e.hp);e.hp-=d;e.hitT=.08;if(src)src.dmgDone+=dealt;if(e.hp<=0)kill(e,src)}
function kill(e,src){e.dead=1;const g=goldOf(e.T,e.w);st.gold+=g;st.kills++;if(src)src.kills++;fxText(e.x,e.y-.3,"+"+g,"#ffd27a");fxPuff(e.x,e.y,e.T.boss?18:7,e.T.boss);
  if(e.T.split)for(let k=0;k<4;k++)spawn(e.T.split,e.pi,e.d-k*.22,e.w);
  if(e.T.boss){SFX.big();st.shake=.5;fxBoom(e.x,e.y,2,"#ffd27a")}else snd("pop")}
function towerAt(c,r){return st.towers.find(t=>t.c===c&&t.r===r)}
function canPlace(c,r){return c>=0&&r>=0&&c<COLS&&r<ROWS&&!st.blocked.has(c+","+r)&&!towerAt(c,r)}
function build(k,c,r){const T=TW[k];if(!canPlace(c,r))return false;if(st.gold<T.cost){msg(L("Not enough gold","Oro insufficiente"),1.5);SFX.lose(1);return false}
  st.gold-=T.cost;const t={k,T,c,r,x:c+.5,y:r+.5,lv:0,cd:0,ang:-Math.PI/2,mode:"first",kills:0,dmgDone:0,paid:T.cost,shots:0,fire:0,id:++st.eid};st.towers.push(t);rebuff();SFX.chip();fxBoom(t.x,t.y,.6,"#fff6d6");autosave();return t}
function upCost(t){return t.lv>=3?0:Math.round(t.T.cost*UPC[t.lv])}
function upgrade(t){if(!t||t.lv>=3)return;const c=upCost(t);if(st.gold<c){msg(L("Not enough gold","Oro insufficiente"),1.5);return}st.gold-=c;t.paid+=c;t.lv++;rebuff();SFX.win(1);fxBoom(t.x,t.y,.8,"#ffd27a");selKey="";autosave()}
function sell(t){if(!t)return;const v=Math.round(t.paid*.7);st.gold+=v;st.towers=st.towers.filter(x=>x!==t);if(sel===t)sel=null;rebuff();SFX.coin();fxText(t.x,t.y,"+"+v,"#ffd27a");selKey="";autosave()}
function rebuff(){for(const t of st.towers){t.buff=0;for(const v of st.towers)if(v.T.buff&&v!==t&&!t.T.buff&&!t.T.inc&&Math.hypot(v.x-t.x,v.y-t.y)<=v.T.rng+LV[v.lv].rg*.5+.01)t.buff=Math.max(t.buff,v.T.buff[v.lv])}}
function stat(t){const T=t.T,l=LV[t.lv],b=t.buff||0;return{dmg:(T.dmg||0)*l.dm*(1+b),rng:(T.rng||0)+l.rg+(b?.3:0),rate:(T.rate||0)*l.rt,spl:T.spl?(t.lv>=3?1.7:T.spl+t.lv*.1):0,slow:T.slow?(t.lv>=3?.6:T.slow+t.lv*.06):0}}
function pick(t,rng,air,not){let best=null,bv=-Infinity;for(const e of st.en){if(e.dead||e===not||(e.T.fly&&!air))continue;const dd=Math.hypot(e.x-t.x,e.y-t.y);if(dd>rng)continue;
  const v=t.mode==="first"?e.d/e.P.len:t.mode==="last"?-e.d/e.P.len:t.mode==="strong"?e.hp:-dd;if(v>bv){bv=v;best=e}}return best}
function tickTower(t,dt){const T=t.T;if(T.inc||T.buff)return;t.fire=Math.max(0,t.fire-dt);t.cd-=dt;if(t.cd>0)return;const s=stat(t);
  if(T.aura){let any=0;for(const e of st.en)if(!e.dead&&(!e.T.fly||t.lv>=3)&&Math.hypot(e.x-t.x,e.y-t.y)<=s.rng){any=1;e.slow=Math.max(e.slow,s.slow);e.slowT=.9;hurt(e,s.dmg,t)}
    if(any){t.cd=1/s.rate;t.fire=.35;snd("grate")}else t.cd=.1;return}
  const tg=pick(t,s.rng,T.air);if(!tg){t.cd=.06;return}t.cd=1/s.rate;t.ang=Math.atan2(tg.y-t.y,tg.x-t.x);t.fire=.12;t.shots++;
  if(T.hit){const crit=t.lv>=3&&t.shots%3===0;hurt(tg,s.dmg*(crit?2.5:1),t,true);st.fx.push({k:"line",x:t.x,y:t.y,x2:tg.x,y2:tg.y,t:.18,m:.18,c:crit?"#ffd27a":"#e8eef5"});if(crit)fxText(tg.x,tg.y-.4,L("CRIT","CRITICO"),"#ffd27a");snd("knife");return}
  shoot(t,tg,s);if(t.k==="olive"&&t.lv>=3){const t2=pick(t,s.rng,T.air,tg);if(t2)shoot(t,t2,s)}snd(t.k)}
function shoot(t,tg,s){st.pr.push({x:t.x+Math.cos(t.ang)*.3,y:t.y+Math.sin(t.ang)*.3,sx:t.x,sy:t.y,tg,tx:tg.x,ty:tg.y,sp:t.T.ps,dmg:s.dmg,spl:s.spl,src:t,k:t.k,lob:t.T.lob,shred:t.k==="esp"&&t.lv>=3,trav:0})}
function step(dt){st.t+=dt;if(st.shake>0)st.shake-=dt;
  while(st.q.length&&st.q[0].t<=st.t){const s=st.q.shift();spawn(s.type,s.pi,0,s.w)}
  const n=st.en.length;
  for(let i=0;i<n;i++){const e=st.en[i];if(e.dead)continue;if(e.slowT>0)e.slowT-=dt;else e.slow=0;if(e.hitT>0)e.hitT-=dt;
    e.d+=e.T.sp*(1-e.slow)*dt;const p=posOn(e.P,e.d);if(Math.abs(p[2])>.01)e.dir=p[2]>0?1:-1;e.x=p[0];e.y=p[1];
    if(e.T.heal){e.cd-=dt;if(e.cd<=0){e.cd=1;let h=0;for(const o of st.en)if(o!==e&&!o.dead&&o.hp<o.max&&Math.hypot(o.x-e.x,o.y-e.y)<1.6){o.hp=Math.min(o.max,o.hp+o.max*.05);h=1}if(h)st.fx.push({k:"ring",x:e.x,y:e.y,r:1.6,t:.5,m:.5,c:"#7be08f"})}}
    if(e.T.spawn){e.cd-=dt;if(e.cd<=0){e.cd=4;for(let k=1;k<=2;k++)spawn(e.T.spawn,e.pi,e.d-k*.35,e.w);snd("squeak")}}
    if(e.d>=e.P.len){e.dead=1;e.esc=1;st.lives-=e.T.lv;st.leaks+=e.T.lv;st.shake=.25;SFX.lose(1);fxText(e.x-.6,e.y,"-"+e.T.lv+" ❤️","#ff8f86");
      if(st.lives<=0){st.lives=0;gameOver();return}}}
  for(const t of st.towers)tickTower(t,dt);
  for(const p of st.pr){if(p.done)continue;if(p.tg&&!p.tg.dead){p.tx=p.tg.x;p.ty=p.tg.y}
    const dx=p.tx-p.x,dy=p.ty-p.y,dd=Math.hypot(dx,dy),mv=p.sp*dt;
    if(dd<=mv+.05){p.done=1;if(p.spl){for(const e of st.en)if(!e.dead&&!e.T.fly&&Math.hypot(e.x-p.tx,e.y-p.ty)<=p.spl)hurt(e,p.dmg,p.src);fxBoom(p.tx,p.ty,p.spl,"#ffb24a");snd("boom")}
      else if(p.tg&&!p.tg.dead){if(p.shred)p.tg.ar=Math.max(0,p.tg.ar-.6);hurt(p.tg,p.dmg,p.src)}}
    else{p.x+=dx/dd*mv;p.y+=dy/dd*mv;p.trav+=mv;p.rem=dd}}
  st.pr=st.pr.filter(p=>!p.done);st.en=st.en.filter(e=>!e.dead);
  for(const f of st.fx)f.t-=dt;st.fx=st.fx.filter(f=>f.t>0);
  if(!st.q.length&&!st.en.length&&st.cleared<st.wave){for(let w=st.cleared+1;w<=st.wave;w++)waveDone(w);st.cleared=st.wave;
    if(st.wave>=ROUNDS&&!st.won){win();autosave();return}autosave();if(st.auto&&!st.over)setTimeout(()=>{if(st&&st.auto&&!st.q.length&&!st.en.length&&!st.over&&!(st.won&&!st.endless))callWave()},1200)}}
function waveDone(w){let g=25+w*5;for(const t of st.towers)if(t.T.inc)g+=t.T.inc[t.lv];st.gold+=g;const dk=duecksFor(w);earn(dk);st.earned+=dk;totEarned+=dk;
  tdS().best[st.mi]=Math.max(tdS().best[st.mi],w);tdS();S.td.waves++;S.td.earned+=dk;
  msg(L(`Wave ${w} cleared · +${g} gold · +${fmt(dk)} Duecks`,`Ondata ${w} superata · +${g} oro · +${fmt(dk)} Dueck`),3);SFX.coin()}
function win(){st.won=true;const dk=Math.max(5000,Math.max(G.cps||0,1)*1800)*st.D.r*(st.M.hp||1);earn(dk);st.earned+=dk;totEarned+=dk;tdS();S.td.wins++;
  SFX.big();coinRain(50);showEnd(true,dk)}
function gameOver(){st.over=true;clearSlot(slot);SFX.lose();showEnd(false)}
// ---------- effects ----------
function fxText(x,y,s,c){if(PERF&&st.fx.length>40)return;st.fx.push({k:"txt",x,y,s,c,t:.9,m:.9})}
function fxPuff(x,y,n,boss){if(PERF&&st.fx.length>30)return;const p=[];for(let i=0;i<n;i++){const an=Math.random()*7,d=.25+Math.random()*.45;p.push({dx:Math.cos(an)*d,dy:Math.sin(an)*d,r:.05+Math.random()*.06,c:i%3?"rgba(245,235,215,1)":boss?"#ffd27a":"#c9b89a"})}st.fx.push({k:"puff",x,y,p,t:.45,m:.45})}
const rrp=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const lite=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.round(v+(255-v)*k);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
function fxBoom(x,y,r,c){st.fx.push({k:"boom",x,y,r,c,t:.35,m:.35})}
let sndT={};function snd(k){const now=performance.now();if(now-(sndT[k]||0)<(k==="pop"?50:90))return;sndT[k]=now;
  if(k==="olive")SFX.tone(520,.05,"triangle",.025);else if(k==="esp")SFX.tone(900,.025,"square",.012);else if(k==="oven")SFX.tone(160,.12,"sine",.07,0,90);
  else if(k==="boom")SFX.hiss(.18,500,.8,.08);else if(k==="knife")SFX.hiss(.07,4200,1.5,.09);else if(k==="grate")SFX.hiss(.06,3000,2,.03);
  else if(k==="pop")SFX.tone(760+Math.random()*300,.04,"sine",.035);else if(k==="squeak")SFX.tone(1800,.08,"sine",.04,0,2600)}
function msg(s,sec){const m=$("tdMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
// ---------- drawing ----------
const FLIP=new Set(["🐀","🐦","🪳"]);const sprC={};function spr(e,px){px=Math.max(8,Math.round(px));const k=e+px;if(sprC[k])return sprC[k];const c=document.createElement("canvas"),s=Math.ceil(px*1.4);c.width=c.height=s;const g=c.getContext("2d");
  g.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(e,s/2,s/2+px*.06);return sprC[k]=c}
function layout(F){const f=F&&F.film?F:$("tdField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const ts=Math.floor(Math.min(W/COLS,H/ROWS));lay={ts,ox:Math.floor((W-ts*COLS)/2),oy:Math.floor((H-ts*ROWS)/2),w:W,h:H,dpr};bg=null}
// the board: each map has its own ground, a cobbled road with a stone curb, props, and evening light
function drawBoard(g,M,ts,blocked,mini){const th=M.th||"piazza",W=COLS*ts,H=ROWS*ts;let sd=(M.seed||7)*7919;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const free=(x,y)=>!blocked.has(Math.floor(x)+","+Math.floor(y));
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  // ----- ground -----
  if(th==="piazza"){g.fillStyle="#a8916b";g.fillRect(0,0,W,H);const ph=ts/2,pw=ts*.8;
    for(let r=0;r*ph<H;r++){const off=(r%2)*pw/2;for(let x=-off;x<W;x+=pw){const v=R();g.fillStyle=`hsl(${34+v*10},${34+R()*12}%,${70+R()*9}%)`;g.fillRect(x+.8,r*ph+.8,pw-1.6,ph-1.6);
      if(!mini){g.fillStyle="rgba(255,255,255,.14)";g.fillRect(x+.8,r*ph+.8,pw-1.6,1);g.fillStyle="rgba(80,50,20,.08)";g.fillRect(x+.8,r*ph+ph-2,pw-1.6,1.2)}}}
    // a travertine rosette under the fountain
    const f=(M.deco||[]).find(d=>d[0]==="fountain");if(f){const[,cx,cy]=f;for(let i=0;i<16;i++){g.fillStyle=i%2?"#efe3c6":"#c9a77a";g.beginPath();g.moveTo(cx*ts,cy*ts);g.arc(cx*ts,cy*ts,ts*1.75,i/16*Math.PI*2,(i+1)/16*Math.PI*2);g.fill()}
      g.strokeStyle="#9c7f57";g.lineWidth=ts*.06;g.beginPath();g.arc(cx*ts,cy*ts,ts*1.75,0,7);g.stroke()}}
  else if(th==="market"){g.fillStyle="#7a4a33";g.fillRect(0,0,W,H);const b=ts/4;
    for(let cy=0;cy<H;cy+=b*2)for(let cx=0;cx<W;cx+=b*2){const hor=((cx+cy)/(b*2))%2<1;for(let k=0;k<2;k++){const v=R();g.fillStyle=`hsl(${12+v*12},${44+R()*14}%,${44+R()*12}%)`;
      if(hor)g.fillRect(cx+.7,cy+k*b+.7,b*2-1.4,b-1.4);else g.fillRect(cx+k*b+.7,cy+.7,b-1.4,b*2-1.4)}}
    if(!mini){g.fillStyle="rgba(255,230,200,.06)";for(let i=0;i<120;i++)g.fillRect(R()*W,R()*H,ts*.08,ts*.08)}}
  else{// harbour: weathered boardwalk to the left, grey quay stones to the right, the sea along the top
    g.fillStyle="#6e767c";g.fillRect(0,0,W,H);const qh=ts/2,qw=ts;for(let r=0;r*qh<H;r++){const off=(r%2)*qw/2;for(let x=-off;x<W;x+=qw){const v=R();g.fillStyle=`hsl(${200+v*20},${7+R()*6}%,${56+R()*12}%)`;g.fillRect(x+1,r*qh+1,qw-2,qh-2)}}
    const bw=ts*6.5;const ph=ts/3;for(let y=0;y<H;y+=ph){let x=0;while(x<bw){const l=ts*(1.2+R()*2);g.fillStyle=`hsl(${26+R()*8},${30+R()*12}%,${33+R()*12}%)`;g.fillRect(x+.6,y+.6,Math.min(l,bw-x)-1.2,ph-1.2);
      if(!mini){g.fillStyle="rgba(0,0,0,.35)";g.fillRect(x+ts*.12,y+ph/2-.8,1.6,1.6);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(x+.6,y+.6,Math.min(l,bw-x)-1.2,1)}x+=l}}
    g.fillStyle="rgba(0,0,0,.25)";g.fillRect(bw,0,ts*.08,H);
    // the sea and the quay edge along the top
    const sg=g.createLinearGradient(0,0,0,ts*.42);sg.addColorStop(0,"#16506a");sg.addColorStop(1,"#2a7a8f");g.fillStyle=sg;g.fillRect(0,0,W,ts*.42);
    g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=Math.max(1,ts*.03);for(let i=0;i<14;i++){const x=R()*W,y=ts*(.08+R()*.24);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+ts*.15,y-ts*.05,x+ts*.3,y);g.stroke()}
    g.fillStyle="#c9c3b5";g.fillRect(0,ts*.42,W,ts*.14);g.fillStyle="rgba(0,0,0,.25)";g.fillRect(0,ts*.56,W,ts*.04);for(let x=0;x<W;x+=ts*.7){g.fillStyle="rgba(0,0,0,.18)";g.fillRect(x,ts*.42,1,ts*.14)}}
  // ----- the road: dark outline, a light stone curb, then sampietrini cobbles -----
  const P=M.p.map(pts=>pts.map(([c,r])=>[(c+.5)*ts,(r+.5)*ts]));
  const path=(c,w,col)=>{c.lineCap="butt";c.lineJoin="round";c.strokeStyle=col;c.lineWidth=w;P.forEach(pp=>{c.beginPath();pp.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()})};
  if(!mini){g.save();g.translate(ts*.06,ts*.1);path(g,ts*1.16,"rgba(0,0,0,.28)");g.restore()}
  path(g,ts*1.14,th==="harbour"?"#4d5257":"#6d5a44");path(g,ts*1.04,th==="market"?"#d9c6a5":th==="harbour"?"#b9b4a8":"#e6dcc6");
  const rc=document.createElement("canvas");rc.width=g.canvas.width;rc.height=g.canvas.height;const r=rc.getContext("2d");r.setTransform(g.getTransform());
  path(r,ts*.86,"#000");r.globalCompositeOperation="source-in";r.fillStyle=th==="harbour"?"#2e2f31":"#3a342e";r.fillRect(0,0,W,H);r.globalCompositeOperation="source-atop";
  const cs=Math.max(3,ts*.2);for(let y=0,row=0;y<H;y+=cs,row++)for(let x=(row%2)*-cs/2;x<W;x+=cs){if(blocked.has(Math.floor((x+cs/2)/ts)+","+Math.floor((y+cs/2)/ts))||mini){
    const v=R(),base=th==="harbour"?[205,6,34]:th==="market"?[25,10,40]:[30,8,40];r.fillStyle=`hsl(${base[0]+v*14},${base[1]+R()*6}%,${base[2]+R()*14}%)`;
    const s=cs-1.4,rad=s*.3;r.beginPath();r.roundRect?r.roundRect(x+.7,y+.7,s,s,rad):r.rect(x+.7,y+.7,s,s);r.fill();
    if(!mini){r.fillStyle="rgba(255,255,255,.13)";r.fillRect(x+1.4,y+1.1,s-2,Math.max(1,s*.18))}}}
  // wear down the middle of the road
  r.globalAlpha=.12;path(r,ts*.32,"#e8d8b8");r.globalAlpha=1;
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(rc,0,0);g.restore();
  // ----- props -----
  for(const d of M.deco||[]){const[k,x,y,a,b]=d;if(k!=="lamp"&&k!=="stall"&&k!=="fountain"&&!free(x,y))continue;prop(g,k,x*ts,y*ts,ts,a,b,mini,R)}
  // the drain the pests climb out of, and the trattoria they want in
  M.p.forEach(pts=>{const[c,rw]=pts[0];const x=(Math.max(0,c)+.3)*ts,y=(rw+.5)*ts;g.fillStyle="#222";g.beginPath();g.arc(x,y,ts*.36,0,7);g.fill();g.strokeStyle="#5c5c5c";g.lineWidth=ts*.06;g.stroke();
    g.strokeStyle="#444";g.lineWidth=Math.max(1,ts*.04);for(let k=-2;k<=2;k++){g.beginPath();g.moveTo(x+k*ts*.12,y-ts*.3);g.lineTo(x+k*ts*.12,y+ts*.3);g.stroke()}
    if(!mini){const gl=g.createRadialGradient(x,y,1,x,y,ts*.7);gl.addColorStop(0,"rgba(120,220,90,.35)");gl.addColorStop(1,"rgba(120,220,90,0)");g.fillStyle=gl;g.beginPath();g.arc(x,y,ts*.7,0,7);g.fill()}});
  {const e=M.p[0][M.p[0].length-1],ey=(e[1]+.5)*ts,x0=W-ts*.42;
    // terracotta roof
    g.fillStyle="#9c4a2c";g.fillRect(x0,ey-ts*1.6,ts*.42,ts*3.2);g.fillStyle="#b85a34";for(let yy=ey-ts*1.6;yy<ey+ts*1.6;yy+=ts*.2){g.beginPath();for(let xx=x0;xx<W;xx+=ts*.14)g.arc(xx+ts*.07,yy+ts*.18,ts*.07,Math.PI,0);g.fill()}
    g.fillStyle="rgba(0,0,0,.3)";g.fillRect(x0-ts*.06,ey-ts*1.6,ts*.06,ts*3.2);
    // tricolore awning over the door
    const cols=["#1d7a4b","#f6f1e4","#c9252b"];for(let i=0;i<6;i++){g.fillStyle=cols[i%3];g.fillRect(x0-ts*.34,ey-ts*.75+i*ts*.25,ts*.34,ts*.25)}
    g.fillStyle="rgba(0,0,0,.18)";for(let i=0;i<6;i++){g.beginPath();g.arc(x0-ts*.34,ey-ts*.625+i*ts*.25,ts*.125,Math.PI/2,Math.PI*1.5);g.fill()}
    if(!mini){const gl=g.createRadialGradient(x0,ey,2,x0,ey,ts*1.8);gl.addColorStop(0,"rgba(255,200,110,.45)");gl.addColorStop(1,"rgba(255,200,110,0)");g.fillStyle=gl;g.beginPath();g.arc(x0,ey,ts*1.8,0,7);g.fill()}}
  // ----- evening light: a cool wash, warm pools under the lamps, darker corners -----
  // night over the market: everything sinks into blue, then the lanterns push it back
  g.globalCompositeOperation="multiply";g.fillStyle=th==="harbour"?"#6f86c0":th==="market"?"#8a76b4":"#7c74b8";g.fillRect(0,0,W,H);
  g.globalCompositeOperation="lighter";for(const d of M.deco||[])if(d[0]==="lamp"){const x=d[1]*ts,y=d[2]*ts,rad=ts*2.6,gl=g.createRadialGradient(x,y,1,x,y,rad);gl.addColorStop(0,"rgba(255,176,84,.4)");gl.addColorStop(.3,"rgba(255,140,60,.2)");gl.addColorStop(1,"rgba(255,120,50,0)");g.fillStyle=gl;g.beginPath();g.arc(x,y,rad,0,7);g.fill()}
  {const e=M.p[0][M.p[0].length-1],ex=W-ts*.5,ey=(e[1]+.5)*ts,gl=g.createRadialGradient(ex,ey,2,ex,ey,ts*3.4);gl.addColorStop(0,"rgba(255,170,80,.7)");gl.addColorStop(.4,"rgba(255,110,50,.22)");gl.addColorStop(1,"rgba(255,110,50,0)");g.fillStyle=gl;g.fillRect(0,0,W,H)}
  g.globalCompositeOperation="source-over";
  // strings of paper lanterns between the lamp posts, with their light on the stones below
  {const la=(M.deco||[]).filter(d=>d[0]==="lamp"),done=new Set(),cc=["#ff7a3a","#ffd25a","#ff4d5a","#7ad0ff","#ffb04a"];la.forEach((a,i)=>{const near=la.map((b,j)=>[j,Math.hypot(a[1]-b[1],a[2]-b[2])]).filter(q=>q[0]!==i&&q[1]<9).sort((p,q)=>p[1]-q[1]).slice(0,1);
    for(const[j,d]of near){const k=Math.min(i,j)+"|"+Math.max(i,j);if(done.has(k))continue;done.add(k);const b=la[j],x0=a[1]*ts,y0=a[2]*ts,x1=b[1]*ts,y1=b[2]*ts,sag=ts*.1*d,at=q=>[x0+(x1-x0)*q,y0+(y1-y0)*q+Math.sin(q*Math.PI)*sag];
      g.strokeStyle="rgba(10,6,24,.4)";g.lineWidth=Math.max(1,ts*.03);g.beginPath();for(let q=0;q<=14;q++){const[x,y]=at(q/14);q?g.lineTo(x+ts*.1,y+ts*.22):g.moveTo(x+ts*.1,y+ts*.22)}g.stroke();
      g.strokeStyle="#171028";g.lineWidth=Math.max(1,ts*.035);g.beginPath();for(let q=0;q<=14;q++){const[x,y]=at(q/14);q?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
      const n=Math.max(2,Math.round(d*1.15));for(let q=1;q<n;q++){const[x,y]=at(q/n),c=cc[(q+i)%5],r=ts*.105;g.globalCompositeOperation="lighter";const gl=g.createRadialGradient(x,y,0,x,y,ts*.62);gl.addColorStop(0,c+"3c");gl.addColorStop(1,c+"00");g.fillStyle=gl;g.fillRect(x-ts*.62,y-ts*.62,ts*1.24,ts*1.24);g.globalCompositeOperation="source-over";
        g.fillStyle="#171028";g.beginPath();g.ellipse(x,y,r*1.28,r*1.5,0,0,7);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*1.2,0,0,7);g.fill();g.fillStyle="#fff3cc";g.beginPath();g.ellipse(x,y,r*.45,r*.7,0,0,7);g.fill()}}})}
  const vg=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.72);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(10,5,20,.38)");g.fillStyle=vg;g.fillRect(0,0,W,H);
  g.restore()}
function prop(g,k,x,y,ts,a,b,mini,R){const sh=(rx,ry,ox=.08,oy=.12)=>{g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(x+ts*ox,y+ts*oy,rx,ry,0,0,7);g.fill()};
  if(k==="tree"){const s=ts*(a||.62);sh(s,s*.9,.14,.2);[[0,0,1,"#3f6b2c"],[-.35,-.2,.62,"#4f7f34"],[.3,-.28,.55,"#5a8a3a"],[.1,.3,.6,"#3b6428"],[-.15,-.05,.45,"#6b9a44"]].forEach(([dx,dy,r,c])=>{g.fillStyle=c;g.beginPath();g.arc(x+dx*s,y+dy*s,r*s*.62,0,7);g.fill()});
    if(!mini){g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.arc(x-s*.25,y-s*.3,s*.25,0,7);g.fill()}}
  else if(k==="lemon"){const s=ts*.42;sh(s,s*.9);g.fillStyle="#b5603a";g.beginPath();g.arc(x,y,s*.85,0,7);g.fill();g.fillStyle="#d9824f";g.beginPath();g.arc(x,y,s*.7,0,7);g.fill();g.fillStyle="#4c7d33";g.beginPath();g.arc(x,y,s*.78,0,7);g.fill();g.fillStyle="#5f9440";g.beginPath();g.arc(x-s*.15,y-s*.15,s*.5,0,7);g.fill();
    g.fillStyle="#f5d33a";for(let i=0;i<6;i++){const an=i*1.1+.3;g.beginPath();g.arc(x+Math.cos(an)*s*.5,y+Math.sin(an)*s*.5,s*.12,0,7);g.fill()}}
  else if(k==="umbrella"){const s=ts*.78,col=a||"#c9252b";sh(s,s*.85,.18,.22);g.fillStyle="#6b4a2a";[[-1,0],[1,0],[0,-1],[0,1]].forEach(([dx,dy])=>{g.fillRect(x+dx*s*1.02-ts*.1,y+dy*s*1.02-ts*.1,ts*.2,ts*.2)});
    for(let i=0;i<8;i++){g.fillStyle=i%2?"#f6f1e4":col;g.beginPath();g.moveTo(x,y);g.arc(x,y,s,i/8*Math.PI*2,(i+1)/8*Math.PI*2);g.fill()}
    g.strokeStyle="rgba(0,0,0,.18)";g.lineWidth=1;g.beginPath();g.arc(x,y,s,0,7);g.stroke();g.fillStyle="#5a3a1e";g.beginPath();g.arc(x,y,ts*.06,0,7);g.fill()}
  else if(k==="fountain"){const s=ts*1.05;sh(s,s*.9,.06,.1);g.fillStyle="#d8ccb4";g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle="#b3a68c";g.beginPath();g.arc(x,y,s*.86,0,7);g.fill();
    const wg=g.createRadialGradient(x-s*.2,y-s*.2,2,x,y,s*.8);wg.addColorStop(0,"#7fd0e0");wg.addColorStop(1,"#2f8aa6");g.fillStyle=wg;g.beginPath();g.arc(x,y,s*.8,0,7);g.fill();
    g.fillStyle="#d8ccb4";g.beginPath();g.arc(x,y,s*.3,0,7);g.fill();g.fillStyle="#9cd9e6";g.beginPath();g.arc(x,y,s*.18,0,7);g.fill();g.fillStyle="#efe6d0";g.beginPath();g.arc(x,y,s*.08,0,7);g.fill()}
  else if(k==="lamp"){const s=ts*.16;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.arc(x+ts*.06,y+ts*.1,s*1.2,0,7);g.fill();g.fillStyle="#262626";g.beginPath();g.arc(x,y,s*1.15,0,7);g.fill();g.fillStyle="#ffe2a0";g.beginPath();g.arc(x,y,s*.65,0,7);g.fill()}
  else if(k==="planter"){const w=ts*.8,h=ts*.34;sh(w*.55,h*.7);g.fillStyle="#6b4526";g.fillRect(x-w/2,y-h/2,w,h);g.fillStyle="#3f6b2c";g.fillRect(x-w/2+2,y-h/2+2,w-4,h-4);
    const fc=["#e2445a","#f7f1e8","#f29ac0","#e2445a"];for(let i=0;i<7;i++){g.fillStyle=fc[i%4];g.beginPath();g.arc(x-w/2+w*(i+.5)/7,y+(i%2?-1:1)*h*.12,ts*.06,0,7);g.fill()}}
  else if(k==="crate"){const s=ts*.4,c=a||"#d23a2a";sh(s*.8,s*.6);g.fillStyle="#9a6b3e";g.fillRect(x-s/2,y-s/2,s,s);g.fillStyle="#7a5230";g.fillRect(x-s/2,y-s/2,s,s*.12);g.fillRect(x-s/2,y+s*.38,s,s*.12);
    g.fillStyle=c;for(let i=0;i<4;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(x-s*.32+i*s*.21,y-s*.24+j*s*.24,s*.11,0,7);g.fill()}if(!mini){g.fillStyle="rgba(255,255,255,.35)";g.fillRect(x-s*.36,y-s*.3,s*.06,s*.06)}}
  else if(k==="stall"){const w=ts*(a||2),h=ts*1.1,col=b||"#c9252b";g.fillStyle="rgba(0,0,0,.3)";g.fillRect(x-w/2+ts*.1,y-h/2+ts*.16,w,h);
    const n=Math.round(w/(ts*.25));for(let i=0;i<n;i++){g.fillStyle=i%2?"#f6f1e4":col;g.fillRect(x-w/2+i*w/n,y-h/2,w/n+.5,h)}
    g.fillStyle="rgba(0,0,0,.12)";g.fillRect(x-w/2,y-1,w,2);for(let i=0;i<n;i++){g.fillStyle=i%2?"#f6f1e4":col;g.beginPath();g.arc(x-w/2+(i+.5)*w/n,y+h/2,w/n/2,0,Math.PI);g.fill()}}
  else if(k==="barrel"){const s=ts*.3;sh(s,s*.85);g.fillStyle="#7a4a24";g.beginPath();g.arc(x,y,s,0,7);g.fill();g.strokeStyle="#3a3a3a";g.lineWidth=Math.max(1,ts*.04);g.beginPath();g.arc(x,y,s*.92,0,7);g.stroke();g.beginPath();g.arc(x,y,s*.6,0,7);g.stroke();g.fillStyle="#8e5c30";g.beginPath();g.arc(x,y,s*.5,0,7);g.fill()}
  else if(k==="rope"){const s=ts*.3;sh(s,s*.8);g.strokeStyle="#cdb98a";g.lineWidth=Math.max(1.2,ts*.05);for(let i=1;i<=4;i++){g.beginPath();g.arc(x,y,s*i/4,0,7);g.stroke()}}
  else if(k==="bollard"){const s=ts*.14;g.fillStyle="#1e1e1e";g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle="#3a3a3a";g.beginPath();g.arc(x-s*.25,y-s*.25,s*.5,0,7);g.fill()}
  else if(k==="net"){const s=ts*.55;g.strokeStyle="rgba(230,215,170,.55)";g.lineWidth=1;g.save();g.beginPath();g.ellipse(x,y,s,s*.7,.3,0,7);g.clip();for(let i=-6;i<=6;i++){g.beginPath();g.moveTo(x+i*s*.18-s,y-s);g.lineTo(x+i*s*.18+s,y+s);g.stroke();g.beginPath();g.moveTo(x+i*s*.18+s,y-s);g.lineTo(x+i*s*.18-s,y+s);g.stroke()}g.restore();
    g.fillStyle="#e2a33a";g.beginPath();g.arc(x+s*.5,y-s*.2,ts*.06,0,7);g.fill();g.beginPath();g.arc(x-s*.4,y+s*.3,ts*.06,0,7);g.fill()}
  else if(k==="vespa"){g.save();g.translate(x,y);g.rotate(a||0);const s=ts*.5;g.fillStyle="rgba(0,0,0,.25)";g.fillRect(-s*.45+ts*.05,-s*.18+ts*.08,s*.9,s*.36);g.fillStyle=b||"#3f9bb0";g.beginPath();g.ellipse(0,0,s*.45,s*.18,0,0,7);g.fill();
    g.fillStyle="#222";g.fillRect(s*.32,-s*.28,s*.06,s*.56);g.fillStyle="#6b4a2a";g.beginPath();g.ellipse(-s*.1,0,s*.18,s*.1,0,0,7);g.fill();g.fillStyle="#fff7d0";g.beginPath();g.arc(s*.46,0,s*.05,0,7);g.fill();g.restore()}}
function render(){const{ts,ox,oy,dpr}=lay;let g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle="#0b1f14";g.fillRect(0,0,lay.w,lay.h);if(!st)return;
  if(!bg){bg=document.createElement("canvas");bg.width=Math.round(ts*COLS*dpr);bg.height=Math.round(ts*ROWS*dpr);const b=bg.getContext("2d");b.scale(dpr,dpr);drawBoard(b,st.M,ts,st.blocked)}
  let sx=0,sy=0;if(st.shake>0&&!PERF){sx=(Math.random()-.5)*6*st.shake;sy=(Math.random()-.5)*6*st.shake}
  if(!PERF){const fg=g.createRadialGradient(lay.w/2,lay.h/2,0,lay.w/2,lay.h/2,Math.max(lay.w,lay.h)*.7);fg.addColorStop(0,"#163a28");fg.addColorStop(1,"#081610");g.fillStyle=fg;g.fillRect(0,0,lay.w,lay.h);
    g.save();g.shadowColor="rgba(0,0,0,.6)";g.shadowBlur=28;g.fillStyle="#000";g.fillRect(ox,oy,ts*COLS,ts*ROWS);g.restore()}
  g.save();g.translate(ox+sx,oy+sy);g.drawImage(bg,0,0,ts*COLS,ts*ROWS);const X=v=>v*ts;
  if(!PERF)for(const d of st.M.deco||[]){if(d[0]==="fountain"){for(let i=0;i<3;i++){const k=(st.t*.5+i/3)%1;g.strokeStyle=`rgba(255,255,255,${.45*(1-k)})`;g.lineWidth=1.2;g.beginPath();g.arc(X(d[1]),X(d[2]),ts*(.3+k*.5),0,7);g.stroke()}}
    else if(d[0]==="lamp"){const fl=.06+Math.sin(st.t*7+d[1]*3)*.03;g.fillStyle=`rgba(255,200,110,${fl})`;g.beginPath();g.arc(X(d[1]),X(d[2]),ts*.5,0,7);g.fill()}}
  if(st.M.th==="harbour"&&!PERF){g.strokeStyle="rgba(255,255,255,.25)";g.lineWidth=1;for(let i=0;i<8;i++){const x=((st.t*12+i*157)%(COLS*ts+60))-30,y=ts*(.12+.06*(i%4));g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+ts*.15,y-ts*.05,x+ts*.3,y);g.stroke()}}
  if(place){g.strokeStyle="rgba(255,255,255,.13)";g.lineWidth=1;for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++)if(!st.blocked.has(c+","+r)&&!towerAt(c,r))g.strokeRect(X(c)+2.5,X(r)+2.5,ts-5,ts-5)}
  // hovering: show where a tower would go
  if(place&&hover){const ok=canPlace(hover.c,hover.r)&&st.gold>=TW[place].cost,T=TW[place];g.fillStyle=ok?"rgba(40,160,90,.28)":"rgba(200,40,40,.3)";g.fillRect(X(hover.c),X(hover.r),ts,ts);
    const rg=T.buff?T.rng:T.rng||0;if(rg){g.strokeStyle=ok?"rgba(255,255,255,.7)":"rgba(255,120,120,.7)";g.fillStyle="rgba(255,255,255,.08)";g.lineWidth=1.5;g.beginPath();g.arc(X(hover.c+.5),X(hover.r+.5),X(rg),0,7);g.fill();g.stroke()}
    g.globalAlpha=.6;drawTower(g,{T,x:hover.c+.5,y:hover.r+.5,lv:0,ang:-Math.PI/2,fire:0,k:place},ts);g.globalAlpha=1}
  if(sel&&st.towers.includes(sel)){const s=stat(sel),rg=sel.T.buff?sel.T.rng+LV[sel.lv].rg*.5:s.rng;if(rg){g.strokeStyle="rgba(255,255,255,.85)";g.fillStyle="rgba(255,255,255,.1)";g.lineWidth=1.5;g.beginPath();g.arc(X(sel.x),X(sel.y),X(rg),0,7);g.fill();g.stroke()}}
  const g0=g,ik=INK.layer(g),bars=[];if(ik)g=ik;
  for(const t of st.towers)drawTower(g,t,ts);
  // pests: ground first, flyers on top
  for(const pass of[0,1])for(const e of st.en){if(!!e.T.fly!==!!pass)continue;const s=e.T.sz*ts,x=X(e.x),y=X(e.y)+(e.T.fly?-ts*.25:0),bob=PERF?0:Math.sin(st.t*12+e.id)*ts*.03;
    g.fillStyle=e.T.fly?"rgba(0,0,0,.18)":"rgba(0,0,0,.3)";g.beginPath();g.ellipse(x,X(e.y)+(e.T.fly?ts*.2:s*.32),s*.36,s*.13,0,0,7);g.fill();
    if(e.slow){g.fillStyle="rgba(255,220,120,.35)";g.beginPath();g.arc(x,y,s*.55,0,7);g.fill()}
    const im=spr(e.T.e,s);g.save();g.translate(x,y+bob);if(e.dir>0&&FLIP.has(e.T.e))g.scale(-1,1);
    g.drawImage(im,-im.width/2,-im.height/2);g.restore();if(e.hitT>0&&!PERF){g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.arc(x,y,s*.4,0,7);g.fill()}
    if(e.T.boss)g.drawImage(spr("👑",s*.45),x-s*.3,y-s*.85);
    if(e.hp<e.max)bars.push(()=>{const bw=Math.max(ts*.6,s*.9),bh=Math.max(4,ts*.1),by=y-s*.62-bh;g.fillStyle="rgba(20,10,5,.75)";rrp(g,x-bw/2-1.5,by-1.5,bw+3,bh+3,bh);g.fill();g.fillStyle=e.hp/e.max>.5?"#5fd37a":e.hp/e.max>.25?"#f0c040":"#ff6a5a";rrp(g,x-bw/2,by,Math.max(bh,bw*Math.max(0,e.hp/e.max)),bh,bh/2);g.fill();g.fillStyle="rgba(255,255,255,.3)";g.fillRect(x-bw/2+bh/2,by+.5,Math.max(0,bw*Math.max(0,e.hp/e.max)-bh),bh*.3)});
    if(e.ar>.5&&!PERF){g.fillStyle="#cfd8e3";g.font=`700 ${Math.max(9,ts*.22)}px var(--fm),monospace`;g.textAlign="center";g.fillText("⛨",x+s*.45,y-s*.3)}}
  for(const p of st.pr){const x=X(p.x),y=X(p.y);
    if(p.k==="oven"){const tot=p.trav+(p.rem||0)||1,h=Math.sin(Math.PI*Math.min(1,p.trav/tot))*ts*.7;g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.arc(x,y,ts*.12,0,7);g.fill();g.drawImage(spr("🍕",ts*.38),x-ts*.27,y-h-ts*.27)}
    else{if(!PERF){g.fillStyle=p.k==="esp"?"rgba(255,220,170,.25)":"rgba(220,255,160,.25)";g.beginPath();g.arc(x,y,ts*.15,0,7);g.fill()}g.fillStyle=p.k==="esp"?"#3a1f10":"#4f6b1d";g.beginPath();g.arc(x,y,p.k==="esp"?ts*.055:ts*.09,0,7);g.fill();if(p.k==="olive"){g.fillStyle="rgba(255,255,255,.5)";g.beginPath();g.arc(x-ts*.03,y-ts*.03,ts*.03,0,7);g.fill()}}}
  if(ik){g=g0;INK.show(g,"lantern",ik,{t:st.t})}for(const b of bars)b();
  for(const f of st.fx){const a=f.t/f.m;
    if(f.k==="txt"){g.globalAlpha=Math.min(1,a*1.6);g.fillStyle=f.c;g.font=`700 ${Math.max(11,ts*.32)}px 'DM Sans',sans-serif`;g.textAlign="center";g.strokeStyle="rgba(0,0,0,.55)";g.lineWidth=3;const y=X(f.y)-(1-a)*ts*.6;g.strokeText(f.s,X(f.x),y);g.fillText(f.s,X(f.x),y);g.globalAlpha=1}
    else if(f.k==="boom"){g.globalAlpha=a*.7;g.fillStyle=f.c;g.beginPath();g.arc(X(f.x),X(f.y),X(f.r)*(1.15-a*.4),0,7);g.fill();g.globalAlpha=1}
    else if(f.k==="puff"){for(const q of f.p){const k=1-a;g.globalAlpha=a*.8;g.fillStyle=q.c;g.beginPath();g.arc(X(f.x+q.dx*k),X(f.y+q.dy*k)-k*ts*.2,ts*q.r*(1+k),0,7);g.fill()}g.globalAlpha=1}
    else if(f.k==="ring"){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.arc(X(f.x),X(f.y),X(f.r)*(1-a*.5),0,7);g.stroke();g.globalAlpha=1}
    else if(f.k==="line"){g.globalAlpha=a;g.strokeStyle=f.c;g.lineWidth=Math.max(1.5,ts*.06);g.beginPath();g.moveTo(X(f.x),X(f.y));g.lineTo(X(f.x2),X(f.y2));g.stroke();g.globalAlpha=1}}
  g.restore()}
function drawTower(g,t,ts){const x=t.x*ts,y=t.y*ts,T=t.T,s=ts*.42;
  if(T.aura&&t.fire>0){g.strokeStyle=`rgba(255,220,120,${t.fire*2})`;g.lineWidth=2;g.beginPath();g.arc(x,y,stat(t).rng*ts*(1-t.fire),0,7);g.stroke()}
  if(T.buff&&!PERF){g.strokeStyle="rgba(200,60,100,.4)";g.setLineDash([4,4]);g.lineWidth=1.5;g.beginPath();g.arc(x,y,(T.rng+LV[t.lv].rg*.5)*ts,0,7);g.stroke();g.setLineDash([])}
  // shadow, then a carved stone plinth (gold-trimmed at max level)
  g.fillStyle="rgba(0,0,0,.35)";rrp(g,x-s+ts*.07,y-s+ts*.11,s*2,s*2,s*.4);g.fill();
  const pg=g.createLinearGradient(x-s,y-s,x+s,y+s);pg.addColorStop(0,"#f6eedc");pg.addColorStop(.5,"#d9cbb0");pg.addColorStop(1,"#9c8a6c");g.fillStyle=pg;rrp(g,x-s,y-s,s*2,s*2,s*.4);g.fill();
  g.strokeStyle=t.lv>=3?"#e3b54f":"rgba(70,50,30,.6)";g.lineWidth=t.lv>=3?Math.max(2,ts*.07):1.2;g.stroke();
  if(!PERF){g.fillStyle="rgba(255,255,255,.35)";rrp(g,x-s+2,y-s+2,s*2-4,s*.35,s*.3);g.fill()}
  // the coloured cap
  const cg=g.createRadialGradient(x-s*.3,y-s*.35,s*.05,x,y,s*.85);cg.addColorStop(0,lite(T.c,.45));cg.addColorStop(1,T.c);g.fillStyle=cg;g.beginPath();g.arc(x,y,s*.8,0,7);g.fill();
  g.strokeStyle="rgba(0,0,0,.3)";g.lineWidth=1;g.stroke();
  if(T.dmg&&!T.aura){const k=t.fire>0?.8:1,bl=ts*.36*k;g.save();g.translate(x,y);g.rotate(t.ang);const mg=g.createLinearGradient(0,-ts*.07,0,ts*.07);mg.addColorStop(0,"#6a6a6a");mg.addColorStop(.45,"#2b2b2b");mg.addColorStop(1,"#0e0e0e");
    g.fillStyle=mg;rrp(g,ts*.1,-ts*.07,bl,ts*.14,ts*.04);g.fill();g.fillStyle="#141414";g.fillRect(ts*.1+bl-ts*.05,-ts*.085,ts*.06,ts*.17);
    if(t.fire>.06&&!PERF){g.fillStyle=`rgba(255,220,120,${Math.min(1,t.fire*4)})`;g.beginPath();g.arc(ts*.12+bl,0,ts*.08,0,7);g.fill()}g.restore()}
  g.drawImage(spr(T.e,ts*.46),x-ts*.32,y-ts*.34);
  for(let i=0;i<t.lv;i++){const cx=x-ts*.18+i*ts*.18,cy=y+s*.92,r=ts*.075;g.fillStyle="#ffd27a";g.strokeStyle="#6b4a10";g.lineWidth=1;g.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}g.closePath();g.fill();g.stroke()}
  if(t.buff){g.drawImage(spr("🍷",ts*.22),x+ts*.18,y-ts*.5)}
  if(t===sel){const pl=PERF?0:Math.sin(performance.now()/180)*1.5;g.strokeStyle="#fff";g.lineWidth=2;rrp(g,x-s-3-pl,y-s-3-pl,s*2+6+pl*2,s*2+6+pl*2,s*.5);g.stroke()}}
// ---------- loop ----------
function frame(now){raf=0;if(!open)return;let dt=Math.min(.1,(now-(lastF||now))/1000);lastF=now;
  if(st&&!st.over&&!(st.won&&!st.endless&&$("tdOv").innerHTML)&&speed>0){acc+=dt*speed;let n=0;while(acc>=1/60&&n<12){step(1/60);acc-=1/60;n++;if(st.over)break}if(n>=12)acc=0}
  if(msgT>0){msgT-=dt;if(msgT<=0)$("tdMsg").classList.add("fade")}
  render();uiT-=dt;if(uiT<=0){uiT=.12;ui()}raf=requestAnimationFrame(frame)}
// ---------- side panel ----------
function buildBtns(){$("tdBuild").innerHTML=TK.map((k,i)=>{const T=TW[k];return`<button class="tdb" data-k="${k}" style="--c:${T.c}" title="${N(T.d)}"><kbd>${i+1}</kbd><span class="ic">${T.e}</span><b>${N(T.n)}</b><small>🪙${T.cost}</small></button>`}).join("")}
function ui(){$("tdCash").textContent=fmt(S.d);if(!st){$("tdLives").textContent="–";$("tdGold").textContent="–";$("tdWave").textContent="–";if(selKey!=="pre"){selKey="pre";$("tdSel").innerHTML=`<h4>${L("Your towers","Le tue torri")}</h4><p class="tdnf" style="margin:0">${L("Continue a saved game or start a new one.","Continua una partita salvata o iniziane una nuova.")}</p>`;$("tdNextH").textContent=L("Next wave","Prossima ondata");$("tdGo").disabled=true;$("tdGo").textContent=L("Start a game first","Inizia prima una partita");$("tdSave").disabled=true;$("tdSlotL").textContent=L("3 save slots. Games save after every wave.","3 slot. Le partite si salvano dopo ogni ondata.")}return}
  $("tdLives").textContent=st.lives;$("tdGold").textContent=Math.floor(st.gold);$("tdWave").textContent=st.wave+(st.endless?"":" / "+ROUNDS);
  document.querySelectorAll("#tdBuild .tdb").forEach(b=>{b.classList.toggle("poor",st.gold<TW[b.dataset.k].cost);b.classList.toggle("on",place===b.dataset.k)});
  // selected tower: the structure only changes when the selection, level or mode does; numbers update in place
  const sk=sel?sel.id+":"+sel.lv+":"+sel.mode+":"+(sel.buff||0):"none";if(sk!==selKey){selKey=sk;renderSel()}
  if(sel){const u=$("tdUp"),c=upCost(sel);if(u){u.disabled=sel.lv>=3||st.gold<c}const k=$("tdKills");if(k)k.textContent=fmt(sel.kills);const dd=$("tdDmg");if(dd)dd.textContent=fmt(sel.dmgDone)}
  const nw=st.wave+1,busy=st.q.length||st.en.length,done=st.over||(st.won&&!st.endless);
  $("tdNextH").textContent=L("Next: wave ","Prossima: ondata ")+nw;
  const nk="n"+nw;if($("tdNext").dataset.k!==nk){$("tdNext").dataset.k=nk;const cnt={};waveDef(nw).forEach(g=>cnt[g.t]=(cnt[g.t]||0)+g.n);
    $("tdNext").innerHTML=Object.entries(cnt).map(([t,n])=>`<span class="${EN[t].fly?"air":""}${EN[t].boss?" bs":""}" title="${N(EN[t].n)}">${EN[t].boss?"👑":""}${EN[t].e} ${n}</span>`).join("");
    const sp=Object.keys(cnt).filter(t=>EN[t].fly||EN[t].ar||EN[t].heal||EN[t].split||EN[t].boss).map(t=>N(EN[t].n));$("tdNextF").textContent=sp.length?L("Watch for: ","Attenzione: ")+sp.join(", "):L("Plain pests.","Parassiti normali.")}
  const go=$("tdGo");go.disabled=done;go.textContent=done?L("Game over","Partita finita"):busy?L(`Send wave ${nw} early (+${8+nw*2} gold)`,`Manda l'ondata ${nw} prima (+${8+nw*2} oro)`):L(`Start wave ${nw}`,`Avvia l'ondata ${nw}`);
  $("tdSlotL").textContent=L(`Slot ${slot+1} · `,`Slot ${slot+1} · `)+(st.savedAt?L(`saved after wave ${st.savedW}`,`salvato dopo l'ondata ${st.savedW}`):L("not saved yet","non ancora salvato"))+(canSave()?"":L(" · saves when the wave ends"," · salva a fine ondata"));$("tdSave").disabled=!canSave();
  $("tdRw").innerHTML=`<dt>${L("This game","Questa partita")}</dt><dd>${fmt(st.earned)}</dd><dt>${L("Next wave pays","La prossima paga")}</dt><dd>${fmt(duecksFor(nw))}</dd><dt>${L("Kills","Uccisioni")}</dt><dd>${fmt(st.kills)}</dd><dt>${L("Best wave here","Miglior ondata qui")}</dt><dd>${tdS().best[st.mi]}</dd>`}
function renderSel(){const el=$("tdSel");if(!sel){el.innerHTML=`<h4>${L("Your towers","Le tue torri")}<small>${st&&st.towers.length?st.towers.length:""}</small></h4><p class="tdnf" style="margin:0">${L("Click a tower on the piazza to upgrade it, sell it or change what it aims at.","Clicca una torre sulla piazza per migliorarla, venderla o cambiare il bersaglio.")}</p>`;return}
  const t=sel,T=t.T,s=stat(t),nx=t.lv<3?stat({...t,lv:t.lv+1}):null,c=upCost(t);
  const row=(a,v,n)=>`<dt>${a}</dt><dd>${v}${n!=null&&n!==v?` <span class="nx">→ ${n}</span>`:""}</dd>`;const f1=v=>(Math.round(v*10)/10).toString();
  let rows="";
  if(T.inc)rows+=row(L("Gold per wave","Oro a ondata"),T.inc[t.lv],t.lv<3?T.inc[t.lv+1]:null);
  else if(T.buff)rows+=row(L("Damage boost","Bonus danno"),"+"+Math.round(T.buff[t.lv]*100)+"%",t.lv<3?"+"+Math.round(T.buff[t.lv+1]*100)+"%":null)+row(L("Reach","Raggio"),f1(T.rng+LV[t.lv].rg*.5),t.lv<3?f1(T.rng+LV[t.lv+1].rg*.5):null);
  else{rows+=row(L("Damage","Danno"),f1(s.dmg),nx&&f1(nx.dmg))+row(L("Per second","Al secondo"),f1(s.rate),nx&&f1(nx.rate))+row(L("Range","Raggio"),f1(s.rng),nx&&f1(nx.rng));
    if(s.spl)rows+=row(L("Splash","Esplosione"),f1(s.spl),nx&&f1(nx.spl));if(s.slow)rows+=row(L("Slow","Rallenta"),Math.round(s.slow*100)+"%",nx&&Math.round(nx.slow*100)+"%");
    rows+=`<dt>${L("Kills","Uccisioni")}</dt><dd id="tdKills">${fmt(t.kills)}</dd><dt>${L("Damage dealt","Danno fatto")}</dt><dd id="tdDmg">${fmt(t.dmgDone)}</dd>`}
  if(t.buff)rows+=`<dt>${L("Cellar boost","Bonus cantina")}</dt><dd>+${Math.round(t.buff*100)}%</dd>`;
  const aims=T.dmg&&!T.aura;
  el.innerHTML=`<div class="tdtop"><span class="ic" style="--c:${T.c}">${T.e}</span><div class="nm"><b>${N(T.n)}</b><small>${L("Level","Livello")} ${t.lv+1}</small><div class="pips">${[0,1,2,3].map(i=>`<i class="${i<=t.lv?"on":""}"></i>`).join("")}</div></div></div>
    <dl>${rows}</dl><p class="perk">${N(T.d)} ${t.lv<3?`<br><b>${N(T.p4)}</b>`:`<br><b>${L("Fully upgraded.","Al massimo.")}</b>`}</p>
    ${aims?`<div class="tdtg"><small>${L("Aim at","Mira a")}</small><div class="tdseg" id="tdMode">${MODES.map(([k,n])=>`<button data-m="${k}" class="${t.mode===k?"on":""}">${n}</button>`).join("")}</div></div>`:""}
    <div class="tdacts"><button class="tdbtn" id="tdUp" ${t.lv>=3?"disabled":""}>${t.lv>=3?L("Maxed","Massimo"):L("Upgrade","Migliora")+" 🪙"+c}</button><button class="tdbtn sell" id="tdSell">${L("Sell","Vendi")} 🪙${Math.round(t.paid*.7)}</button></div>`}
$("tdSel").addEventListener("click",e=>{if(!sel||!st)return;const b=e.target.closest("button");if(!b)return;if(b.id==="tdUp")upgrade(sel);else if(b.id==="tdSell")sell(sel);else if(b.dataset.m){sel.mode=b.dataset.m;SFX.chip()}ui()});
$("tdBuild").addEventListener("click",e=>{const b=e.target.closest(".tdb");if(!b||!st||st.over)return;place=place===b.dataset.k?null:b.dataset.k;sel=null;SFX.chip();ui()});
$("tdGo").onclick=()=>{callWave();ui()};
$("tdAuto").onchange=()=>{if(st)st.auto=$("tdAuto").checked};
$("tdSpd").onclick=e=>{const b=e.target.closest("button");if(!b)return;speed=+b.dataset.s;syncSpd()};
function syncSpd(){[...$("tdSpd").children].forEach(b=>b.classList.toggle("on",+b.dataset.s===speed))}
$("tdNew").onclick=()=>showStart();$("tdSave").onclick=()=>{if(autosave()){SFX.coin();msg(L(`Saved to slot ${slot+1}`,`Salvato nello slot ${slot+1}`),2)}ui()};$("tdRestart").onclick=()=>{if(st){cfg.m=st.mi;cfg.d=st.di;newGame();autosave()}};
// ---------- the piazza: placing and picking towers ----------
function tileAt(ev){const r=cv.getBoundingClientRect(),x=ev.clientX-r.left-lay.ox,y=ev.clientY-r.top-lay.oy;const c=Math.floor(x/lay.ts),rr=Math.floor(y/lay.ts);return c>=0&&rr>=0&&c<COLS&&rr<ROWS?{c,r:rr}:null}
cv.addEventListener("pointermove",ev=>{hover=tileAt(ev)});cv.addEventListener("pointerleave",()=>{if(!place)hover=null});
cv.addEventListener("pointerdown",ev=>{if(!st||st.over)return;const h=tileAt(ev);hover=h;if(ev.button===2){place=null;sel=null;return}if(!h)return;
  if(place){if(towerAt(h.c,h.r)){sel=towerAt(h.c,h.r);place=null}else if(build(place,h.c,h.r)&&!ev.shiftKey&&st.gold<TW[place].cost)place=null;ui();return}
  sel=towerAt(h.c,h.r)||null;if(sel)SFX.chip();ui()});
cv.addEventListener("contextmenu",e=>e.preventDefault());
// ---------- start and end screens ----------
function miniMap(c,i){const g=c.getContext("2d"),ts=c.width/COLS;drawBoard(g,MAPS[i],ts,blockedOf(MAPS[i]),true)}
function slotsHTML(){const a=slotsGet();return a.map((s,i)=>`<div class="tdslot${slotPick===i?" on":""}" data-s="${i}"><b>${i+1}</b><span>${s?`${N(MAPS[s.m]?MAPS[s.m].n:MAPS[0].n)} · ${N(DIFF[s.d]?DIFF[s.d].n:DIFF[1].n)} · ${L("wave","ondata")} ${s.wave}${s.won?" 🏆":""} · ❤️ ${s.lives}<small>${L("Saved","Salvato")} ${ago(s.at)}</small>`:`<i>${L("Empty slot","Slot vuoto")}</i>`}</span>${s?`<button class="tdbtn" data-load="1">${L("Continue","Continua")}</button><button class="tdbtn sell" data-del="1">${L("Delete","Elimina")}</button>`:""}</div>`).join("")}
function showStart(){const ov=$("tdOv");if(st&&!st.over)autosave();const fe=slotsGet().findIndex(x=>!x);slotPick=st&&!st.over?slot:fe>=0?fe:0;ov.innerHTML=`<div class="tdcard"><h2>Difesa <i>Dueck</i></h2><p>${L("Mice, rats, pigeons, food critics and the tax man are marching on the trattoria. Build towers along the road and keep them out of the kitchen. Survive <b>30 waves</b> to win; every wave you clear pays real Duecks.","Topi, ratti, piccioni, critici e l'esattore marciano sulla trattoria. Costruisci torri lungo la strada e tienili fuori dalla cucina. Resisti a <b>30 ondate</b> per vincere; ogni ondata superata paga Dueck veri.")}</p>
    <h5>${L("Saved games","Partite salvate")}</h5><div class="tdslots" id="tdSlots">${slotsHTML()}</div><h5>${L("New game","Nuova partita")} · ${L("Map","Mappa")}</h5><div class="tdmaps">${MAPS.map((m,i)=>`<button class="tdmap${cfg.m===i?" on":""}" data-m="${i}"><canvas width="200" height="120"></canvas><div><b>${N(m.n)}</b><small>${N(m.d)}</small>${tdS().best[i]?`<small class="rec">${L("Best: wave ","Record: ondata ")}${tdS().best[i]}</small>`:""}</div></button>`).join("")}</div>
    <h5>${L("Difficulty","Difficoltà")}</h5><div class="tdseg" id="tdDiff">${DIFF.map((d,i)=>`<button data-d="${i}" class="${cfg.d===i?"on":""}">${N(d.n)}<small>${N(d.s)} · ${d.lv} ❤️ · ×${d.r} ${L("Duecks","Dueck")}</small></button>`).join("")}</div>
    <button class="tdbig" id="tdStart"></button>${st&&!st.over&&!st.won?`<button class="tdbig alt" id="tdBack">${L("Back to my game","Torna alla partita")}</button>`:""}</div>`;
  ov.querySelectorAll(".tdmap canvas").forEach((c,i)=>miniMap(c,i));
  ov.querySelectorAll(".tdmap").forEach(b=>b.onclick=()=>{cfg.m=+b.dataset.m;ov.querySelectorAll(".tdmap").forEach(x=>x.classList.toggle("on",x===b));SFX.chip()});
  ov.querySelector("#tdDiff").onclick=e=>{const b=e.target.closest("button");if(!b)return;cfg.d=+b.dataset.d;[...b.parentNode.children].forEach(x=>x.classList.toggle("on",x===b));SFX.chip()};
  const syncStart=()=>{const full=slotsGet()[slotPick];$("tdStart").textContent=L(`Open the trattoria · slot ${slotPick+1}`,`Apri la trattoria · slot ${slotPick+1}`)+(full?L(" (replaces it)"," (lo sostituisce)"):"")};syncStart();
  ov.querySelector("#tdSlots").onclick=e=>{const b=e.target.closest("button"),row=e.target.closest(".tdslot");if(!row)return;const i=+row.dataset.s;
    if(b&&b.dataset.load!=null){SFX.chip();loadSlot(i);return}
    if(b&&b.dataset.del!=null){if(delArm!==i){delArm=i;b.textContent=L("Sure?","Sicuro?");setTimeout(()=>{if(delArm===i){delArm=-1;b.textContent=L("Delete","Elimina")}},2500);return}delArm=-1;clearSlot(i);SFX.lose(1);ov.querySelector("#tdSlots").innerHTML=slotsHTML();syncStart();return}
    slotPick=i;ov.querySelectorAll(".tdslot").forEach(r=>r.classList.toggle("on",+r.dataset.s===i));SFX.chip();syncStart()};
  $("tdStart").onclick=()=>{SFX.chip();slot=slotPick;newGame();autosave()};const bk=$("tdBack");if(bk)bk.onclick=()=>{ov.innerHTML=""}}
function showEnd(won,bonus){const ov=$("tdOv");
  ov.innerHTML=`<div class="tdcard"><h2>${won?L("Vittoria! <i>The trattoria is safe</i>","Vittoria! <i>La trattoria è salva</i>"):L("The pests <i>got in</i>","I parassiti <i>sono entrati</i>")}</h2>
    <p>${won?L(`You held ${N(st.M.n)} for all ${ROUNDS} waves on ${N(st.D.n)}.`,`Hai difeso ${N(st.M.n)} per tutte le ${ROUNDS} ondate a ${N(st.D.n)}.`):L(`They overran ${N(st.M.n)} on wave ${st.wave}.`,`Hanno invaso ${N(st.M.n)} all'ondata ${st.wave}.`)}</p>
    <dl class="tdres"><dt>${L("Waves cleared","Ondate superate")}</dt><dd>${st.cleared}</dd><dt>${L("Pests stopped","Parassiti fermati")}</dt><dd>${fmt(st.kills)}</dd><dt>${L("Towers built","Torri costruite")}</dt><dd>${st.towers.length}</dd>
    ${won?`<dt>${L("Victory bonus","Premio vittoria")}</dt><dd>+${fmt(bonus)}</dd>`:""}<dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>+${fmt(st.earned)}</dd></dl>
    ${won?`<button class="tdbig" id="tdEndless">${L("Keep going (endless waves)","Continua (ondate infinite)")}</button>`:`<button class="tdbig" id="tdRetry">${L("Try this map again","Riprova questa mappa")}</button>`}<button class="tdbig alt" id="tdMenu">${L("Choose another map","Scegli un'altra mappa")}</button></div>`;
  const en=$("tdEndless");if(en)en.onclick=()=>{st.endless=true;autosave();ov.innerHTML="";msg(L("Endless mode. How long can you last?","Modalità infinita. Quanto resisti?"),3)};
  const rt=$("tdRetry");if(rt)rt.onclick=()=>{cfg.m=st.mi;cfg.d=st.di;newGame();autosave()};$("tdMenu").onclick=showStart}
// ---------- window ----------
function openTD(){closeAllWins();open=true;$("tdw").hidden=false;hideTip();requestAnimationFrame(()=>{layout();if(!st&&!$("tdOv").innerHTML)showStart();lastF=0;if(!raf)raf=requestAnimationFrame(frame)});ui()}
function closeTD(){if(st)autosave();open=false;$("tdw").hidden=true;place=null}
function key(e){if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return false;if(e.key==="Escape"){if(place||sel){place=null;sel=null;ui()}else closeTD();return true}
  if(!st||$("tdOv").innerHTML)return false;const i="1234567".indexOf(e.key);if(i>=0){place=place===TK[i]?null:TK[i];sel=null;ui();return true}
  if(e.key===" "){e.preventDefault();callWave();ui();return true}if((e.key==="u"||e.key==="U")&&sel){upgrade(sel);ui();return true}if((e.key==="s"||e.key==="S")&&sel){sell(sel);ui();return true}
  if(e.key==="p"||e.key==="P"){speed=speed?0:1;syncSpd();return true}return false}
addEventListener("keydown",e=>{if(open&&key(e))e.stopPropagation()});
addEventListener("resize",()=>{if(open)layout()});
$("tdClose").onclick=closeTD;buildBtns();
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
let fk=null,fm=0;
const film={k:"td",cv:()=>cv,
 load(F){fk=[st,{...cfg},speed,sel,place,slot];cfg.m=0;cfg.d=1;newGame(true);film.F=F;st.auto=false;st.lives=1e6;
  const P=st.paths[0],near=(c,r)=>{let b=9;for(let d=0;d<P.len;d+=.4){const q=posOn(P,d);b=Math.min(b,Math.hypot(q[0]-c-.5,q[1]-r-.5))}return b};let i=0;const ks=["oven","esp","olive","knife","oven","parm","esp","olive"];
  for(let r=1;r<ROWS-1;r++)for(let c=1;c<COLS-1;c++){const d=near(c,r);if(d<1.7&&(c*7+r*5)%3!==0&&canPlace(c,r)){const k=ks[i++%ks.length];st.towers.push({k,T:TW[k],c,r,x:c+.5,y:r+.5,lv:i%3?2:3,cd:Math.random(),ang:0,mode:"first",kills:0,dmgDone:0,paid:0,shots:0,fire:0,id:++st.eid})}}
  rebuff();const ty=Object.keys(EN).filter(k=>k!=="boss");for(let k=0;k<150;k++)st.q.push({t:k*.17,type:k%31===20?"boss":ty[(k*7)%ty.length],pi:0,w:k%31===20?24:13});for(let k=0;k<150;k++)step(.04)},
 shot(i){fm=i;bg=null;const F=film.F,W=F.clientWidth,H=F.clientHeight,dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);const ts=Math.ceil(i===2?Math.max(W/COLS,H/ROWS):Math.max(H/(i?5.2:6.4),W/13));lay={ts,ox:0,oy:0,w:W,h:H,dpr};film.x=film.y=null},
 run(dt,i,q){step(dt);st.fx=st.fx.filter(f=>f.k!=="boom"||f.soft||!(f.soft=1)||(f.r*=.55,1));let x=COLS/2,y=ROWS/2;const{ts,w,h}=lay;if(i<2){const L_=st.en.filter(e=>!e.dead&&e.d<e.P.len*.86).sort((a,b)=>(i?!!b.T.boss-!!a.T.boss:0)||b.d-a.d),e=L_[0];if(e){x=e.x;y=e.y}film.x=film.x==null?x:film.x+(x-film.x)*Math.min(1,dt*3);film.y=film.y==null?y:film.y+(y-film.y)*Math.min(1,dt*3);x=film.x;y=film.y}
  const cx=(v,n,s)=>n*ts<=s?(s-n*ts)/2:Math.min(0,Math.max(s-n*ts,s/2-v*ts));lay.ox=Math.round(cx(x,COLS,w));lay.oy=Math.round(cx(y,ROWS,h));render()},
 off(){[st,cfg,speed,sel,place,slot]=fk;bg=null}};
return{film,open:openTD,close:closeTD,get isOpen(){return open},slots:slotsGet,mini:miniMap,_dbg:()=>({st,cfg,build,callWave,step,newGame,set speed(v){speed=v}})}})();