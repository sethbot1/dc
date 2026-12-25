
// ===== /Call of Dueck =====

// ===== Dueck Blast: a block puzzle on Nonna's pizza board =====
// Drag the three tiles from the tray onto the 8×8 board. Fill a whole row or column and it clears. Clear lines move after move for a combo.
// When none of the three fits anywhere, the game is over. Every point pays Duecks; fancier tiles pay more.
const BB=(()=>{
const rr=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
const nf=n=>Math.round(n).toLocaleString(LANG==="it"?"it-IT":"en-US"),N=a=>L(a[0],a[1]);
const sr=(s,i)=>{const v=Math.sin(s*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
const GN=8,PAY=.04;
// tile colours: [face, light, dark]  tomato, basil, saffron, sea, aubergine, mint, orange
const COL=[["#e0412f","#ff8a6c","#8e1c10"],["#3f9a3c","#86d466","#1d5a20"],["#f2b632","#ffe68a","#a06a12"],["#2f86c8","#86caf4","#164c7c"],["#8a4ab8","#c896ec","#4a226c"],["#1fa595","#78e4cc","#0d5c52"],["#f07a2a","#ffb878","#9a400e"]];
const SKN=[
 {n:["Terracotta","Terracotta"],d:["Glazed clay tiles","Piastrelle smaltate"],m:1},
 {n:["Majolica","Maiolica"],d:["Hand-painted, from Deruta","Dipinte a mano, da Deruta"],m:1.5,cost:[2500,90]},
 {n:["Murano glass","Vetro di Murano"],d:["Blown on the island","Soffiato sull'isola"],m:2.2,cost:[25000,280]},
 {n:["Carrara marble","Marmo di Carrara"],d:["Cut from the mountain","Tagliato dalla montagna"],m:3.2,cost:[250000,900]},
 {n:["Gold leaf","Foglia d'oro"],d:["Gold and gemstones","Oro e pietre preziose"],m:5,cost:[2500000,2800]}];
const RRC=[[1800,70],[18000,220],[180000,750]]; // extra shuffles per game
const WORDS=[["",""],["Bene!","Bene!"],["Molto bene!","Molto bene!"],["Bellissimo!","Bellissimo!"],["Magnifico!","Magnifico!"],["Mamma mia!","Mamma mia!"],["Mamma mia!!","Mamma mia!!"]];
// ---------- shapes ----------
const BASE=[["#",1.6],["##",2.4],["###",2.6],["####",1.8],["#####",1],["##/##",2.6],["###/###/###",.9],["##/#.",2.6],["###/#../#..",1.6],["###/#..",1.4],["###/..#",1.4],["###/.#.",1.8],["##./.##",1.3],[".##/##.",1.3],["##/##/##",1.2],["#./.#",.7]];
const norm=c=>{const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-mx,y-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};
const SHAPES=[];for(const[p,w]of BASE){let c=[];p.split("/").forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==="#")c.push([x,y])}));c=norm(c);const seen=new Set(),os=[];
  for(let i=0;i<4;i++){const k=JSON.stringify(c);if(!seen.has(k)){seen.add(k);os.push(c)}c=norm(c.map(([x,y])=>[-y,x]))}
  for(const o of os)SHAPES.push({c:o,w:w/os.length,n:o.length,W:Math.max(...o.map(q=>q[0]))+1,H:Math.max(...o.map(q=>q[1]))+1})}
const bbS=()=>{if(!S.bb||typeof S.bb!=="object"||Array.isArray(S.bb))S.bb={};const z=S.bb;
  for(const k of["games","best","lines","earned","combo","sk","own","rr","clears","placed"])z[k]=Math.max(0,+z[k]||0);z.own=cl(z.own|0,0,SKN.length-1);z.sk=cl(z.sk|0,0,z.own);z.rr=cl(z.rr|0,0,RRC.length);return z};
let open=false,raf=0,lastF=0,lay={W:0,H:0,dpr:1},U=1,cv=null,st="menu",R=null,t=0,shake=0,uiT=0,msgT=0,bg=null;
let grid=[],tray=[],fx=[],parts=[],pops=[],drag=null,hover=null,tiles={key:"",c:[]};
const ov=()=>$("bbOv");
// ---------- rules ----------
const empty=()=>Array.from({length:GN},()=>Array(GN).fill(null));
const fits=(s,gx,gy)=>{for(const[x,y]of s.c){const X=gx+x,Y=gy+y;if(X<0||Y<0||X>=GN||Y>=GN||grid[Y][X])return false}return true};
const canPlace=s=>{for(let y=0;y<=GN-s.H;y++)for(let x=0;x<=GN-s.W;x++)if(fits(s,x,y))return true;return false};
function pickShape(){const big=cl(R?R.score/4000:0,0,1);let tot=0;const w=SHAPES.map(s=>{const v=s.w*(s.n>=5?1+big*.8:s.n<=2?1-big*.4:1);tot+=v;return v});let r=Math.random()*tot;for(let i=0;i<SHAPES.length;i++){r-=w[i];if(r<=0)return SHAPES[i]}return SHAPES[0]}
// lines a shape would finish if dropped at gx,gy
function wouldClear(s,gx,gy){const rows=new Set(),cols=new Set(),set=new Set(s.c.map(([x,y])=>(gy+y)*GN+gx+x));
  for(const[x,y]of s.c){const Y=gy+y,X=gx+x;let full=true;for(let i=0;i<GN;i++)if(!grid[Y][i]&&!set.has(Y*GN+i)){full=false;break}if(full)rows.add(Y);
    full=true;for(let i=0;i<GN;i++)if(!grid[i][X]&&!set.has(i*GN+X)){full=false;break}if(full)cols.add(X)}return{rows,cols}}
function helpful(s){for(let y=0;y<=GN-s.H;y++)for(let x=0;x<=GN-s.W;x++)if(fits(s,x,y)){const w=wouldClear(s,x,y);if(w.rows.size+w.cols.size)return true}return false}
// a fresh tray of three, picked to help: each candidate tray is tried on a copy of the board, and the one that can all go down
// (in some order) and finishes the most lines wins. A little randomness keeps it from feeling rigged.
const ORDS=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function snug(s,gx,gy){let n=0;for(const[x,y]of s.c)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=gx+x+dx,Y=gy+y+dy;if(X<0||Y<0||X>=GN||Y>=GN||grid[Y][X])n++}return n}
function simTray(tr){const real=grid;let best=-1;
  for(const ord of ORDS){grid=real.map(r=>r.slice());let lines=0,ok=true;
    for(const i of ord){const s=tr[i].s;let bp=null;for(let y=0;y<=GN-s.H;y++)for(let x=0;x<=GN-s.W;x++)if(fits(s,x,y)){const w=wouldClear(s,x,y),n=w.rows.size+w.cols.size,sc=n*20+snug(s,x,y);if(!bp||sc>bp.sc)bp={x,y,sc,w,n}}
      if(!bp){ok=false;break}for(const[x,y]of s.c)grid[bp.y+y][bp.x+x]=1;for(const y of bp.w.rows)for(let x=0;x<GN;x++)grid[y][x]=null;for(const x of bp.w.cols)for(let y=0;y<GN;y++)grid[y][x]=null;lines+=bp.n}
    if(ok){best=Math.max(best,lines);if(best>=3)break}}
  grid=real;return best}
function deal(){let best=null,bs=-1e9;const fill=grid.flat().filter(Boolean).length/64;
  for(let k=0;k<(PERF?14:26);k++){const tr=[0,1,2].map(()=>({s:pickShape(),c:Math.random()*COL.length|0,used:0,pop:0})),sim=simTray(tr);
    const sc=(sim>=0?100:tr.some(p=>canPlace(p.s))?0:-500)+Math.max(0,sim)*(8+fill*14)+Math.random()*10;if(sc>bs){bs=sc;best=tr}}
  if(!best||bs<-100)best=[0,1,2].map(()=>({s:SHAPES[0],c:Math.random()*COL.length|0,used:0,pop:0}));
  tray=best;tray.forEach((p,i)=>p.pop=.25+i*.07);SFX.card()}
function newGame(){const z=bbS();grid=empty();R={score:0,shown:0,lines:0,combo:0,since:0,best:0,moves:0,clears:0,rr:1+z.rr,paid:0,end:0,why:""};
  fx=[];parts=[];pops=[];drag=null;hover=null;st="play";ov().innerHTML="";deal();snap();SFX.chip();msg(L("Drag a piece onto the board · fill a row or column","Trascina un pezzo sulla tavola · riempi una riga o una colonna"),2.6)}
// the game in progress is kept in the save, so leaving (closing the window, the tab or the page) never loses it
function snap(){if(st!=="play"||!R)return;const z=bbS();
  z.run={g:grid.map(r=>r.map(c=>c?c.c:-1)),tr:tray.map(p=>[SHAPES.indexOf(p.s),p.c,p.used?1:0]),r:["score","lines","combo","since","best","moves","clears","rr","paid"].map(k=>R[k]|0)}}
function resume(){const z=bbS(),v=z.run;try{
    if(!v||!Array.isArray(v.g)||v.g.length!==GN||!Array.isArray(v.tr)||v.tr.length!==3||!Array.isArray(v.r))throw 0;
    const g=v.g.map(r=>{if(!Array.isArray(r)||r.length!==GN)throw 0;return r.map(c=>c>=0&&c<COL.length?{c:c|0,t:0}:null)});
    const tr=v.tr.map(([i,c,u])=>{if(!SHAPES[i])throw 0;return{s:SHAPES[i],c:cl(c|0,0,COL.length-1),used:u?1:0,pop:0}});
    const R0={shown:0,end:0,why:""};["score","lines","combo","since","best","moves","clears","rr","paid"].forEach((k,j)=>R0[k]=Math.max(0,+v.r[j]||0));
    grid=g;tray=tr;R=R0;R.shown=R.score;fx=[];parts=[];pops=[];drag=null;hover=null;st="play";ov().innerHTML="";
    if(tray.every(q=>q.used))deal();checkStuck();msg(L("Welcome back! Your game was saved","Bentornato! La partita era salvata"),2.4);return true}
  catch(e){delete z.run;return false}}
function place(i,gx,gy){const p=tray[i];if(!p||p.used||!fits(p.s,gx,gy))return false;p.used=1;R.moves++;const z=bbS();z.placed++;
  for(const[x,y]of p.s.c)grid[gy+y][gx+x]={c:p.c,t};
  let pts=p.s.n;const rows=[],cols=[];for(let y=0;y<GN;y++)if(grid[y].every(Boolean))rows.push(y);for(let x=0;x<GN;x++)if(grid.every(r=>r[x]))cols.push(x);
  const n=rows.length+cols.length,{cs,bx,by}=lay,cx=bx+(gx+p.s.W/2)*cs,cy=by+(gy+p.s.H/2)*cs;
  SFX.tone(150+p.s.n*14,.09,"triangle",.09,0,95);SFX.hiss(.05,1500,1.2,.08);
  if(n){R.combo++;R.since=0;R.lines+=n;R.clears++;const gain=10*n*(n+1)/2*R.combo;pts+=gain;R.best=Math.max(R.best,R.combo);
    const kill=new Set();rows.forEach(y=>{for(let x=0;x<GN;x++)kill.add(y*GN+x)});cols.forEach(x=>{for(let y=0;y<GN;y++)kill.add(y*GN+x)});
    for(const id of kill){const x=id%GN,y=id/GN|0,c=grid[y][x],d=Math.hypot(x+.5-gx-p.s.W/2,y+.5-gy-p.s.H/2);fx.push({x,y,c:c.c,d:.03*d,life:.5});grid[y][x]=null}
    for(const y of rows)fx.push({row:y,life:.55});for(const x of cols)fx.push({col:x,life:.55});
    const w=WORDS[Math.min(WORDS.length-1,n+(R.combo>2?1:0))];
    pops.push({x:cx,y:cy,txt:N(w),sub:(R.combo>1?L("Combo ×","Combo ×")+R.combo+" · ":"")+"+"+nf(gain),c:"#fff3c4",life:1.6,big:1});
    shake=Math.min(.6,.12+n*.1+R.combo*.03);
    [523,659,784,1047,1319,1568].slice(0,2+n).forEach((f,j)=>SFX.tone(f*(1+Math.min(R.combo-1,6)*.06),.16,"triangle",.06,j*.05));SFX.hiss(.35,3200,.6,.08,.02);
    if(grid.every(r=>r.every(c=>!c))){pts+=300;pops.push({x:bx+cs*GN/2,y:by+cs*GN*.3,txt:L("Clean board!","Tavola pulita!"),sub:"+300",c:"#ffd84a",life:2.2,big:1});SFX.big()}}
  else{R.since++;if(R.since>=3&&R.combo){R.combo=0;pops.push({x:cx,y:cy-cs,txt:L("Combo over","Combo finita"),c:"#e9d6b8",life:.9,sm:1})}}
  R.score+=pts;
  if(tray.every(q=>q.used))deal();
  checkStuck();snap();return true}
function checkStuck(){if(st!=="play")return;const left=tray.filter(q=>!q.used);if(left.some(q=>canPlace(q.s)))return;
  if(R.rr>0){msg(L("No room! Tap 🔀 to shuffle the tray","Niente spazio! Tocca 🔀 per rimescolare"),3);R.stuck=1;return}
  endGame(L("No piece fits anywhere. The board is full!","Nessun pezzo entra. La tavola è piena!"))}
function shuffle(){if(st!=="play"||R.rr<=0)return;R.rr--;R.stuck=0;const used=tray.map(q=>q.used);deal();tray.forEach((q,i)=>{if(used[i]&&tray.some(p=>!p.used))q.used=0});SFX.shuffle();checkStuck();snap()}
function endGame(why){if(st!=="play")return;st="end";R.why=why;R.end=1.5;drag=null;SFX.lose()}
function payOut(v){if(!(v>0))return;earn(v);bbS().earned+=v;R.paid+=v}
function finish(){const z=bbS();delete z.run;const v=Math.round(R.score*base()*PAY*SKN[z.sk].m);payOut(v);z.games++;z.lines+=R.lines;z.clears+=R.clears;z.combo=Math.max(z.combo,R.best);
  const nb=R.score>z.best&&R.score>0;z.best=Math.max(z.best,R.score);if(nb){SFX.big();coinRain(24)}else if(v>0){SFX.win();coinRain(10)}st="over";R.nb=nb;card();ui(true);if(typeof save==="function")save(true)}
// ---------- tiles: drawn once per colour and per skin, then stamped ----------
function rrect(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function paintTile(g,s,ci,sk){const[c0,c1,c2]=COL[ci],r=s*.16,m=s*.04;g.save();
  if(sk===0){rrect(g,m,m,s-2*m,s-2*m,r);g.fillStyle=c2;g.fill();rrect(g,m,m,s-2*m,s-2*m-s*.06,r);let gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,c1);gr.addColorStop(.45,c0);gr.addColorStop(1,c0);g.fillStyle=gr;g.fill();
    // a table-cut stone: four bevels round a bright flat top
    {const a=s*.09,b=s*.27,e=s-a,f=s-b,h2=s*.84,q=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()};g.save();rrect(g,m,m,s-2*m,s-2*m-s*.06,r);g.clip();q([[a,a],[e,a],[f,b],[b,b]],"rgba(255,255,255,.42)");q([[a,a],[b,b],[b,h2-s*.13],[a,h2]],"rgba(255,255,255,.16)");q([[e,a],[e,h2],[f,h2-s*.13],[f,b]],"rgba(0,0,20,.18)");q([[a,h2],[b,h2-s*.13],[f,h2-s*.13],[e,h2]],"rgba(0,0,20,.34)");g.restore();
    rrect(g,b,b,f-b,h2-s*.13-b,s*.03);gr=g.createLinearGradient(b,b,f,h2);gr.addColorStop(0,c1);gr.addColorStop(.5,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.fill()}
    g.fillStyle="rgba(255,255,255,.42)";g.beginPath();g.ellipse(s*.34,s*.24,s*.16,s*.06,-.35,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.7)";g.beginPath();g.arc(s*.22,s*.2,s*.035,0,TAU);g.fill()}
  else if(sk===1){rrect(g,m,m,s-2*m,s-2*m,r*.6);g.fillStyle="#f6ecd6";g.fill();g.lineWidth=s*.07;g.strokeStyle=c0;rrect(g,m+s*.06,m+s*.06,s-2*m-s*.12,s-2*m-s*.12,r*.4);g.stroke();
    g.fillStyle=c0;for(let i=0;i<4;i++){g.save();g.translate(s/2,s/2);g.rotate(i*TAU/4+TAU/8);g.beginPath();g.ellipse(0,-s*.16,s*.08,s*.15,0,0,TAU);g.fill();g.restore()}
    g.fillStyle=c1;for(let i=0;i<4;i++){g.save();g.translate(s/2,s/2);g.rotate(i*TAU/4);g.beginPath();g.ellipse(0,-s*.14,s*.045,s*.1,0,0,TAU);g.fill();g.restore()}
    g.fillStyle="#2a4f9a";g.beginPath();g.arc(s/2,s/2,s*.08,0,TAU);g.fill();g.fillStyle="#f2c24a";g.beginPath();g.arc(s/2,s/2,s*.04,0,TAU);g.fill();
    for(const[x,y]of[[.17,.17],[.83,.17],[.17,.83],[.83,.83]]){g.fillStyle=c2;g.beginPath();g.arc(s*x,s*y,s*.04,0,TAU);g.fill()}
    let gr=g.createLinearGradient(0,0,0,s);gr.addColorStop(0,"rgba(255,255,255,.35)");gr.addColorStop(.4,"rgba(255,255,255,0)");gr.addColorStop(1,"rgba(60,30,10,.18)");rrect(g,m,m,s-2*m,s-2*m,r*.6);g.fillStyle=gr;g.fill()}
  else if(sk===2){rrect(g,m,m,s-2*m,s-2*m,r*1.2);let gr=g.createRadialGradient(s*.35,s*.3,s*.05,s*.5,s*.5,s*.75);gr.addColorStop(0,c1);gr.addColorStop(.55,c0);gr.addColorStop(1,c2);g.fillStyle=gr;g.fill();
    g.save();rrect(g,m,m,s-2*m,s-2*m,r*1.2);g.clip();g.strokeStyle=c1+"aa";g.lineWidth=s*.06;g.beginPath();for(let a=0;a<9;a+=.25){const rad=s*(.04+a*.045);g.lineTo(s*.5+Math.cos(a*1.6)*rad,s*.52+Math.sin(a*1.6)*rad)}g.stroke();
    g.fillStyle="rgba(255,255,255,.55)";for(let i=0;i<5;i++){g.beginPath();g.arc(s*(.25+sr(ci,i)*.55),s*(.3+sr(ci,i+5)*.5),s*(.015+sr(ci,i+9)*.02),0,TAU);g.fill()}g.restore();
    g.fillStyle="rgba(255,255,255,.6)";g.beginPath();g.ellipse(s*.32,s*.22,s*.2,s*.07,-.45,0,TAU);g.fill();g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=s*.03;rrect(g,m*1.6,m*1.6,s-3.2*m,s-3.2*m,r);g.stroke()}
  else if(sk===3){rrect(g,m,m,s-2*m,s-2*m,r*.5);let gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,c1);gr.addColorStop(1,c0);g.fillStyle=gr;g.fill();
    g.save();rrect(g,m,m,s-2*m,s-2*m,r*.5);g.clip();for(let i=0;i<4;i++){g.strokeStyle=i%2?"rgba(255,255,255,.55)":c2+"88";g.lineWidth=s*(.012+sr(ci,i)*.02);g.beginPath();let x=-s*.1,y=s*sr(ci*3,i);g.moveTo(x,y);
      for(let k=0;k<6;k++){x+=s*.24;y+=s*(sr(i,k+ci)-.5)*.35+s*.06;g.lineTo(x,y)}g.stroke()}g.restore();
    g.fillStyle="rgba(255,255,255,.35)";g.fillRect(m*2,m*2,s-4*m,s*.05);g.fillStyle="rgba(0,0,0,.18)";g.fillRect(m*2,s-m*2-s*.05,s-4*m,s*.05)}
  else{rrect(g,m,m,s-2*m,s-2*m,r*.6);let gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,"#fff3b0");gr.addColorStop(.35,"#e8b830");gr.addColorStop(.7,"#b8820e");gr.addColorStop(1,"#ffe27a");g.fillStyle=gr;g.fill();
    const p=s*.22;g.beginPath();g.moveTo(s/2,p);g.lineTo(s-p,s/2);g.lineTo(s/2,s-p);g.lineTo(p,s/2);g.closePath();gr=g.createLinearGradient(p,p,s-p,s-p);gr.addColorStop(0,c1);gr.addColorStop(.5,c0);gr.addColorStop(1,c2);g.fillStyle=gr;g.fill();
    g.fillStyle="rgba(255,255,255,.45)";g.beginPath();g.moveTo(s/2,p);g.lineTo(s-p,s/2);g.lineTo(s/2,s/2);g.closePath();g.fill();g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.moveTo(p,s/2);g.lineTo(s/2,s-p);g.lineTo(s/2,s/2);g.closePath();g.fill();
    g.fillStyle="#fffbe0";for(const[x,y]of[[.17,.17],[.83,.17],[.17,.83],[.83,.83]]){g.beginPath();g.arc(s*x,s*y,s*.035,0,TAU);g.fill()}}
  g.restore()}
function tileCache(){const s=Math.max(8,Math.round(lay.cs*lay.dpr)),sk=bbS().sk,k=s+"|"+sk;if(tiles.key===k)return tiles.c;tiles.key=k;
  tiles.c=COL.map((_,i)=>{const c=document.createElement("canvas");c.width=c.height=s;paintTile(c.getContext("2d"),s,i,sk);return c});
  const gy=document.createElement("canvas");gy.width=gy.height=s;const gg=gy.getContext("2d");gg.filter="grayscale(1) brightness(.75)";gg.drawImage(tiles.c[0],0,0);tiles.c.gray=gy;return tiles.c}
// ---------- layout ----------
function layout(F){const f=F&&F.film?F:$("bbField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  U=cl(Math.min(W,H)/560,.6,1.4);const land=W/H>1.12;let cs,bx,by,slots=[];
  if(land){cs=Math.floor(Math.min(H*.84,W*.6)/GN);bx=Math.round(W*.05+Math.max(0,(W*.62-cs*GN)/2));by=Math.round((H-cs*GN)/2+H*.02);const tx=bx+cs*GN+W*.04,tw=W-tx-W*.03,top=by+cs*1.1,th=(by+cs*GN-top)/3;
    for(let i=0;i<3;i++)slots.push({x:tx,y:top+i*th,w:tw,h:th})}
  else{const hud=Math.max(44*U,H*.09),trayH=Math.max(H*.2,112*U);cs=Math.floor(Math.min((W-24*U)/GN,(H-hud-trayH-18*U)/GN));bx=Math.round((W-cs*GN)/2);by=Math.round(hud+6*U);const top=by+cs*GN+12*U,th=H-top-6*U,sw=(W-16*U)/3;for(let i=0;i<3;i++)slots.push({x:8*U+i*sw,y:top,w:sw,h:th})}
  lay={W,H,dpr,cs,bx,by,slots,land};tiles.key="";buildBg()}
function buildBg(){const{W,H,dpr}=lay;bg=document.createElement("canvas");bg.width=Math.round(W*dpr);bg.height=Math.round(H*dpr);const g=bg.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);paintRoom(g,W,H)}
// the table: a jeweller's night. Dark marble with gold veins, art-deco fans in the corners, a lacquered board trimmed in gold
function paintRoom(g,W,H){const{cs,bx,by,slots}=lay,u=U;let gr=g.createRadialGradient(W*.42,H*.4,Math.min(W,H)*.1,W*.5,H*.5,Math.max(W,H)*.75);gr.addColorStop(0,"#14584c");gr.addColorStop(.5,"#0b3238");gr.addColorStop(1,"#070d22");g.fillStyle=gr;g.fillRect(0,0,W,H);
  // clouds and veins in the stone
  for(let i=0;i<14;i++){const x=sr(i,2)*W,y=sr(i,3)*H,r=(80+sr(i,4)*180)*u;gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,i%2?"rgba(120,230,200,.07)":"rgba(6,8,30,.28)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
  for(let i=0;i<11;i++){let x=sr(i,11)*W*1.2-W*.1,y=-10,a=1.1+sr(i,12)*.9;g.lineJoin="round";const p=[[x,y]];while(y<H+20&&p.length<60){a+=(sr(i,p.length+20)-.5)*.7;a=cl(a,.5,2.5);x+=Math.cos(a)*34*u;y+=Math.sin(a)*34*u;p.push([x,y])}
    for(const[w,c]of[[5,"rgba(230,180,80,.05)"],[1.3,i%3?"rgba(236,196,110,.3)":"rgba(210,250,235,.2)"]]){g.strokeStyle=c;g.lineWidth=w*u;g.beginPath();p.forEach(([X,Y],k)=>k?g.lineTo(X,Y):g.moveTo(X,Y));g.stroke()}}
  // fans in the corners
  for(const[cx,cy,sx,sy]of[[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]]){g.save();g.translate(cx,cy);g.scale(sx,sy);for(let k=0;k<4;k++){g.strokeStyle=`rgba(232,186,92,${.55-k*.09})`;g.lineWidth=(2.6-k*.45)*u;g.beginPath();g.arc(0,0,(26+k*17)*u,0,TAU/4);g.stroke()}g.lineWidth=1.2*u;g.strokeStyle="rgba(232,186,92,.4)";for(let k=1;k<7;k++){const a=k*TAU/28;g.beginPath();g.moveTo(Math.cos(a)*26*u,Math.sin(a)*26*u);g.lineTo(Math.cos(a)*77*u,Math.sin(a)*77*u);g.stroke()}g.restore()}
  // loose cut stones on the table
  const gem=(x,y,s,c,a)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle="rgba(0,0,10,.45)";g.beginPath();g.ellipse(3*u,5*u,s*1.05,s*.9,0,0,TAU);g.fill();const n=8,P=(k,r)=>[Math.cos(k/n*TAU+TAU/16)*r,Math.sin(k/n*TAU+TAU/16)*r];
    for(let k=0;k<n;k++){const p=P(k,s),q=P(k+1,s),p2=P(k,s*.55),q2=P(k+1,s*.55);g.fillStyle=c[k%3];g.beginPath();g.moveTo(...p);g.lineTo(...q);g.lineTo(...q2);g.lineTo(...p2);g.fill()}g.fillStyle=c[1];g.beginPath();for(let k=0;k<n;k++)g.lineTo(...P(k,s*.56));g.fill();g.fillStyle="rgba(255,255,255,.75)";g.beginPath();g.moveTo(-s*.35,-s*.25);g.lineTo(-s*.05,-s*.42);g.lineTo(-s*.12,-s*.1);g.fill();g.restore()};
  const spots=[[.035,.32],[.955,.3],[.03,.7],[.97,.72],[.5,.03],[.62,.965],[.3,.97]],cc=[["#e0304a","#ff6a7a","#8a1028"],["#3a8aff","#8ac4ff","#1a3a9a"],["#ffb02a","#ffe08a","#a8600a"],["#38c878","#a0f0c0","#107a44"],["#b04aff","#dca0ff","#5a1a9a"]];
  spots.forEach(([x,y],i)=>{const X=x*W,Y=y*H;if(X>bx-40*u&&X<bx+cs*GN+40*u&&Y>by-40*u&&Y<by+cs*GN+40*u)return;gem(X,Y,(9+sr(i,5)*6)*u,cc[i%5],sr(i,7)*6)});
  // the board: midnight lacquer inside a stepped gold frame
  const pad=cs*.32,X0=bx-pad,Y0=by-pad,S=cs*GN+pad*2;g.save();g.shadowColor="rgba(0,0,10,.75)";g.shadowBlur=34*u;g.shadowOffsetY=12*u;gr=g.createLinearGradient(X0,Y0,X0+S,Y0+S);gr.addColorStop(0,"#ffe9a8");gr.addColorStop(.25,"#c98a24");gr.addColorStop(.5,"#f6d070");gr.addColorStop(.75,"#8f5a12");gr.addColorStop(1,"#f0c25a");g.fillStyle=gr;rrect(g,X0,Y0,S,S,cs*.3);g.fill();g.restore();
  g.fillStyle="#2a1606";rrect(g,X0+pad*.3,Y0+pad*.3,S-pad*.6,S-pad*.6,cs*.24);g.fill();g.fillStyle=gr;rrect(g,X0+pad*.42,Y0+pad*.42,S-pad*.84,S-pad*.84,cs*.22);g.fill();gr=g.createLinearGradient(0,Y0,0,Y0+S);gr.addColorStop(0,"#171c46");gr.addColorStop(1,"#0b0d28");g.fillStyle=gr;rrect(g,X0+pad*.6,Y0+pad*.6,S-pad*1.2,S-pad*1.2,cs*.18);g.fill();
  // the cells: velvet-lined settings
  for(let y=0;y<GN;y++)for(let x=0;x<GN;x++){const cx=bx+x*cs,cy=by+y*cs,m=cs*.05;g.fillStyle="#05061a";rrect(g,cx+m,cy+m,cs-2*m,cs-2*m,cs*.14);g.fill();gr=g.createLinearGradient(cx,cy,cx+cs,cy+cs);gr.addColorStop(0,"#10143a");gr.addColorStop(1,"#28306e");g.fillStyle=gr;rrect(g,cx+m*1.7,cy+m*2.2,cs-3.4*m,cs-3.6*m,cs*.12);g.fill();
    g.fillStyle="rgba(150,170,255,.10)";g.beginPath();g.moveTo(cx+cs*.5,cy+cs*.36);g.lineTo(cx+cs*.64,cy+cs*.5);g.lineTo(cx+cs*.5,cy+cs*.64);g.lineTo(cx+cs*.36,cy+cs*.5);g.fill()}
  // the tray: three velvet cases
  for(const s of slots){g.fillStyle="rgba(8,8,34,.62)";rrect(g,s.x+4*u,s.y+4*u,s.w-8*u,s.h-8*u,12*u);g.fill();g.strokeStyle="rgba(236,192,100,.75)";g.lineWidth=2*u;g.stroke();g.strokeStyle="rgba(236,192,100,.28)";g.lineWidth=1*u;rrect(g,s.x+9*u,s.y+9*u,s.w-18*u,s.h-18*u,9*u);g.stroke()}}
// ---------- render ----------
function tileAt(g,x,y,s,ci,al=1,gray){const T=tileCache(),im=gray?T.gray:T[ci];g.globalAlpha=al;g.drawImage(im,x,y,s,s);g.globalAlpha=1}
function pieceGeom(i){const p=tray[i],sl=lay.slots[i],ts=Math.min(lay.cs*.62,sl.w*.8/Math.max(p.s.W,3),sl.h*.8/Math.max(p.s.H,3));return{ts,x:sl.x+sl.w/2-p.s.W*ts/2,y:sl.y+sl.h/2-p.s.H*ts/2}}
function dropSpot(){if(!drag)return null;const p=tray[drag.i],{cs,bx,by}=lay,x=drag.x-p.s.W*cs/2,y=drag.y-drag.lift-p.s.H*cs/2,gx=Math.round((x-bx)/cs),gy=Math.round((y-by)/cs);return fits(p.s,gx,gy)?{gx,gy}:null}
function scene(g,W,H,dpr,live){g.setTransform(dpr,0,0,dpr,0,0);const sx=shake>0?rr(-1,1)*shake*12*U:0,sy=shake>0?rr(-1,1)*shake*12*U:0;g.translate(sx,sy);
  if(bg&&live)g.drawImage(bg,0,0,W,H);else paintRoom(g,W,H);const{cs,bx,by}=lay,gray=st==="end"||st==="over";
  // ghost and the lines it would finish
  const sp=st==="play"?dropSpot():null;
  if(sp){const p=tray[drag.i],w=wouldClear(p.s,sp.gx,sp.gy),pul=.5+.5*Math.sin(t*10);g.fillStyle=`rgba(255,236,170,${.16+.12*pul})`;
    for(const y of w.rows)g.fillRect(bx,by+y*cs,cs*GN,cs);for(const x of w.cols)g.fillRect(bx+x*cs,by,cs,cs*GN)}
  const g0=g,ik=INK.layer(g);if(ik)g=ik;
  const gt=R&&st==="end"?1-R.end/1.5:st==="over"?1:0;
  for(let y=0;y<GN;y++)for(let x=0;x<GN;x++){const c=grid[y]&&grid[y][x];if(!c)continue;const age=t-c.t,sc=age<.2?1+Math.sin(age/.2*Math.PI)*.12:1,s=cs*sc,off=(cs-s)/2;
    let hl=0;if(sp){const p=tray[drag.i],w=wouldClear(p.s,sp.gx,sp.gy);hl=w.rows.has(y)||w.cols.has(x)}
    const gr=gt>0&&(y/GN)<gt*1.1;tileAt(g,bx+x*cs+off,by+y*cs+off,s,c.c,1,gr);if(hl){g.fillStyle=`rgba(255,250,220,${.25+.2*Math.sin(t*12)})`;rrect(g,bx+x*cs+cs*.05,by+y*cs+cs*.05,cs*.9,cs*.9,cs*.16);g.fill()}}
  if(sp){const p=tray[drag.i];for(const[x,y]of p.s.c)tileAt(g,bx+(sp.gx+x)*cs,by+(sp.gy+y)*cs,cs,p.c,.38)}
  // clearing: tiles flash, swell and burst; a sweep of light runs along each line
  for(const f of fx){if(f.row!=null||f.col!=null){const k=f.life/.55,a=Math.sin(k*Math.PI);g.globalCompositeOperation="lighter";const gr2=f.row!=null?g.createLinearGradient(bx,0,bx+cs*GN,0):g.createLinearGradient(0,by,0,by+cs*GN);
      const p0=1-k;gr2.addColorStop(0,"rgba(255,240,200,0)");gr2.addColorStop(cl(p0-.15,0,1),"rgba(255,240,200,0)");gr2.addColorStop(cl(p0,0,1),`rgba(255,250,220,${.8*a})`);gr2.addColorStop(cl(p0+.15,0,1),"rgba(255,240,200,0)");gr2.addColorStop(1,"rgba(255,240,200,0)");
      g.fillStyle=gr2;if(f.row!=null)g.fillRect(bx,by+f.row*cs-cs*.1,cs*GN,cs*1.2);else g.fillRect(bx+f.col*cs-cs*.1,by,cs*1.2,cs*GN);g.globalCompositeOperation="source-over";continue}
    if(f.d>0){tileAt(g,bx+f.x*cs,by+f.y*cs,cs,f.c);continue}const k=1-f.life/.5,s=cs*(1+k*.35)*(1-k*k),off=(cs-s)/2;tileAt(g,bx+f.x*cs+off,by+f.y*cs+off,s,f.c,1-k*.5);g.globalCompositeOperation="lighter";g.fillStyle=`rgba(255,250,230,${(1-k)*.7})`;rrect(g,bx+f.x*cs+off,by+f.y*cs+off,s,s,s*.16);g.fill();g.globalCompositeOperation="source-over"}
  for(const p of parts){g.globalAlpha=cl(p.life*2,0,1);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r,-p.r,p.r*2,p.r*2);g.restore()}g.globalAlpha=1;
  // the tray
  if(tray.length)for(let i=0;i<3;i++){const p=tray[i];if(!p||p.used||(drag&&drag.i===i))continue;const{ts,x,y}=pieceGeom(i),pop=p.pop>0?1-p.pop/.25:1,sc=pop<1?Math.max(0,Math.sin(pop*Math.PI*.5)*1.08):1,fit=st!=="play"||canPlace(p.s);
    const hov=hover===i&&st==="play";g.save();const cx=x+p.s.W*ts/2,cy=y+p.s.H*ts/2;g.translate(cx,cy);g.scale(sc*(hov?1.06:1),sc*(hov?1.06:1));g.translate(-cx,-cy);
    for(const[a,b]of p.s.c){g.fillStyle="rgba(0,0,0,.3)";rrect(g,x+a*ts+ts*.08,y+b*ts+ts*.14,ts*.92,ts*.92,ts*.16);g.fill()}
    for(const[a,b]of p.s.c)tileAt(g,x+a*ts,y+b*ts,ts,p.c,fit?1:.45,!fit);g.restore()}
  if(drag){const p=tray[drag.i],{cs}=lay,x=drag.x-p.s.W*cs/2,y=drag.y-drag.lift-p.s.H*cs/2;for(const[a,b]of p.s.c){g.fillStyle="rgba(0,0,0,.28)";rrect(g,x+a*cs+cs*.12,y+b*cs+cs*.22,cs*.9,cs*.9,cs*.16);g.fill()}
    for(const[a,b]of p.s.c)tileAt(g,x+a*cs-cs*.03,y+b*cs-cs*.03,cs*1.06,p.c)}
  if(ik){g=g0;INK.show(g,"jewel",ik,{t,still:!live})}
  g.setTransform(dpr,0,0,dpr,0,0);
  for(const p of pops){const k=p.life,a=cl(k*2,0,1),s=p.big?1+Math.max(0,(1.6-k)<.2?(.2-(1.6-k))*2:0):1;g.globalAlpha=a;g.textAlign="center";g.textBaseline="middle";
    g.font=`900 ${Math.round((p.big?34:p.sm?15:18)*U*s)}px 'DM Sans',sans-serif`;g.lineWidth=6*U;g.strokeStyle="rgba(60,12,6,.8)";g.lineJoin="round";g.strokeText(p.txt,p.x,p.y);g.fillStyle=p.c;g.fillText(p.txt,p.x,p.y);
    if(p.sub){g.font=`800 ${Math.round(15*U)}px 'DM Sans',sans-serif`;g.lineWidth=4*U;g.strokeText(p.sub,p.x,p.y+26*U);g.fillStyle="#ffe08a";g.fillText(p.sub,p.x,p.y+26*U)}}g.globalAlpha=1;
  if(R&&live)hud(g,W,H)}
function shufBtn(){const{land,slots,bx,by,cs,W}=lay,r=22*U;if(land){const s=slots[0];return{x:s.x+s.w-r-4*U,y:by+cs*.5,r}}return{x:W-r-12*U,y:by-r-10*U,r}}
function hud(g,W,H){if(DEMO)return;const{land,slots,bx,by,cs}=lay,u=U,out=(s,x,y,f,c,al="left")=>{g.font=f;g.textAlign=al;g.textBaseline="middle";g.lineWidth=5*u;g.lineJoin="round";g.strokeStyle="rgba(50,10,6,.75)";g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
  const z=bbS(),sc=nf(R.shown),cx=land?slots[0].x+slots[0].w/2:W/2,cy=land?by+cs*.3:by*.5-4*u;
  if(st==="play"||st==="end"){out(sc,land?slots[0].x+8*u:cx,cy,`900 ${Math.round(38*u)}px 'DM Sans',sans-serif`,"#fff3d6",land?"left":"center");
    out("👑 "+nf(Math.max(z.best,R.score)),land?slots[0].x+10*u:14*u,land?cy+32*u:cy,`800 ${Math.round(14*u)}px 'DM Sans',sans-serif`,"#ffd84a","left");
    if(R.combo>1){const pul=1+.06*Math.sin(t*8);g.save();const x=land?slots[0].x+slots[0].w*.55:cx,y=land?cy+32*u:cy+30*u;g.translate(x,y);g.scale(pul,pul);out(L("Combo ×","Combo ×")+R.combo,0,0,`900 ${Math.round(15*u)}px 'DM Sans',sans-serif`,"#ff9a5a","center");g.restore()}
    const b=shufBtn(),on=R.rr>0&&st==="play";g.globalAlpha=on?1:.4;g.fillStyle=R.stuck&&on?`rgba(255,${180+60*Math.sin(t*8)|0},80,.95)`:"rgba(40,12,6,.7)";g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill();g.strokeStyle="rgba(255,230,190,.6)";g.lineWidth=2*u;g.stroke();
    g.font=`${Math.round(20*u)}px sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.fillText("🔀",b.x,b.y+1);g.font=`900 ${Math.round(12*u)}px 'DM Sans',sans-serif`;g.fillStyle="#2a0c06";g.beginPath();g.arc(b.x+b.r*.75,b.y+b.r*.75,9*u,0,TAU);g.fillStyle="#ffd84a";g.fill();g.fillStyle="#2a0c06";g.fillText(R.rr,b.x+b.r*.75,b.y+b.r*.78);g.globalAlpha=1;
    if(bbS().games<2&&R.moves<2&&st==="play"){g.globalAlpha=.8+Math.sin(t*5)*.2;const s=slots[1];out(land?L("drag a piece onto the board ←","trascina un pezzo sulla tavola ←"):L("drag a piece onto the board ↑","trascina un pezzo sulla tavola ↑"),land?s.x+s.w/2:W/2,land?s.y-4*u:s.y-2*u,`800 ${Math.round(13*u)}px 'DM Sans',sans-serif`,"#fff","center");g.globalAlpha=1}}
  if(st==="end"){g.fillStyle=`rgba(20,4,2,${.4*(1-R.end/1.5)})`;g.fillRect(0,0,W,H);out(L("No more room!","Niente più spazio!"),bx+cs*GN/2,by+cs*GN/2,`900 ${Math.round(34*u)}px 'DM Sans',sans-serif`,"#ffe9b8","center")}}
function step(dt){t+=dt;shake=Math.max(0,shake-dt*1.6);
  if(R){const d=R.score-R.shown;R.shown=d<1?R.score:R.shown+Math.max(1,d*dt*8)}
  if(st==="end"){R.end-=dt;if(R.end<=0)finish()}
  for(const p of tray)if(p.pop>0)p.pop=Math.max(0,p.pop-dt);
  const{cs,bx,by}=lay;for(const f of fx){if(f.d>0){f.d-=dt;continue}f.life-=dt;
    if(f.x!=null&&!f.burst&&f.life<.3){f.burst=1;const c=COL[f.c],x=bx+(f.x+.5)*cs,y=by+(f.y+.5)*cs;for(let i=0;i<(PERF?3:7);i++){const a=rr(0,TAU),v=rr(80,300)*U;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120*U,r:rr(2,cs*.09),c:i%3?c[0]:c[1],a:rr(0,6),va:rr(-9,9),life:rr(.5,1)})}}}
  fx=fx.filter(f=>f.life>0);for(const p of parts){p.vy+=900*U*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;p.life-=dt}parts=parts.filter(p=>p.life>0);
  for(const p of pops){p.life-=dt;p.y-=(p.big?14:34)*dt*U}pops=pops.filter(p=>p.life>0);
  if(msgT>0){msgT-=dt;if(msgT<=0)$("bbMsg").classList.add("fade")}}
function render(){if(!cv)return;const g=cv.getContext("2d"),{W,H,dpr}=lay;if(!W)return;scene(g,W,H,dpr,1)}
function frame(now){raf=0;if(!open)return;const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;step(dt);render();uiT-=dt;if(uiT<=0){uiT=.3;ui()}raf=requestAnimationFrame(frame)}
function msg(s,sec){const m=$("bbMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
// ---------- cards and side panel ----------
function card(){const z=bbS(),o=ov();
  if(st==="over"){o.innerHTML=`<div class="tdcard pzcard bbcard"><h2>${R.nb?L("New record!","Nuovo record!"):L("Board full","Tavola piena")}</h2><p>${R.why}</p>
    <div class="pzbig">${nf(R.score)}<small>${L("points","punti")}</small></div>
    <dl class="pzres"><dt>${L("Lines cleared","Linee eliminate")}</dt><dd>${nf(R.lines)}</dd><dt>${L("Best combo","Combo migliore")}</dt><dd>${R.best>1?"×"+R.best:"–"}</dd><dt>${L("Best","Record")}</dt><dd>${nf(z.best)}</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>+${fmt(R.paid)}</dd></dl>
    <div class="pzmodes bbone"><button class="tdbtn go" data-go id="bbGo">${L("Play again","Gioca ancora")}</button></div></div>`;return}
  o.innerHTML=`<div class="tdcard pzcard bbcard"><h2>Dueck <i>Blast</i></h2><p>${L("Nonna's pizza board needs tidying. Drag the three tiles from the tray onto the board. Fill a whole row or column and it clears with a bang. Clear on move after move to build a combo, and keep going until nothing fits.","La tavola della Nonna va messa in ordine. Trascina le tre piastrelle sulla tavola. Riempi una riga o una colonna intera e sparisce con un botto. Elimina linee mossa dopo mossa per fare una combo, e vai avanti finché non entra più niente.")}</p>
    <div class="bbdemo"><canvas width="560" height="200"></canvas></div>
    <div class="pzmodes bbone"><button class="pzmode" data-go id="bbGo"><b>${L("Play","Gioca")}</b><small>${L("Two lines at once score triple. A clean board is worth 300.","Due linee insieme valgono il triplo. Una tavola pulita vale 300.")}</small><em>${L("Best","Record")} ${nf(z.best)}</em></button></div></div>`;
  const c=o.querySelector(".bbdemo canvas");if(c)demo(c)}
function demo(c){const g=c.getContext("2d"),s=36,sk=bbS().sk,stamp=(x,y,ci)=>{const k=document.createElement("canvas");k.width=k.height=s*2;paintTile(k.getContext("2d"),s*2,ci,sk);g.drawImage(k,x,y,s,s)};g.clearRect(0,0,c.width,c.height);
  g.fillStyle="#a86e38";g.beginPath();g.roundRect(20,24,s*8+16,s*4+16,16);g.fill();for(let y=0;y<4;y++)for(let x=0;x<8;x++){g.fillStyle="rgba(60,28,8,.4)";g.beginPath();g.roundRect(28+x*s+2,32+y*s+2,s-4,s-4,6);g.fill()}
  const fill=[[0,0,1],[1,0,1],[2,0,1],[0,1,3],[3,1,0],[4,1,0],[5,1,2],[6,1,2],[7,1,6],[1,2,4],[0,3,5],[1,3,5]];for(const[x,y,ci]of fill)stamp(28+x*s,32+y*s,ci);
  g.fillStyle="rgba(255,240,180,.35)";g.fillRect(28,32+s,s*8,s);for(const[x]of[[1],[2]]){g.globalAlpha=.4;stamp(28+x*s,32+s,0);g.globalAlpha=1}
  stamp(28+s*9+40,32+s*1.2,0);stamp(28+s*10+40,32+s*1.2,0);g.font="900 34px 'DM Sans',sans-serif";g.fillStyle="#c9341f";g.textAlign="center";g.fillText("←",28+s*9+20,32+s*1.85);
  g.font="900 22px 'DM Sans',sans-serif";g.fillStyle="#2a120a";g.fillText(L("Bellissimo!","Bellissimo!"),28+s*10+30,32+s*3.4)}
let shopKey="";
function ui(force){const z=bbS();$("bbCash").textContent=fmt(S.d);$("bbBest").textContent=nf(z.best);const m=SKN[z.sk].m;
  $("bbRound").innerHTML=R&&(st==="play"||st==="end")?`<dt>${L("Points","Punti")}</dt><dd>${nf(R.score)}</dd><dt>${L("Lines","Linee")}</dt><dd>${nf(R.lines)}</dd><dt>${L("Combo","Combo")}</dt><dd>${R.combo>1?"×"+R.combo:"–"}</dd><dt>${L("Shuffles left","Rimescolate")}</dt><dd>${R.rr}</dd><dt>${L("Duecks at the end","Dueck alla fine")}</dt><dd>+${fmt(Math.round(R.score*base()*PAY*m))}</dd>`
    :`<dt>${L("Pay","Paga")}</dt><dd>${fmt(Math.round(base()*PAY*m*100))} / 100 ${L("points","punti")}</dd><dt>${L("Tiles","Piastrelle")}</dt><dd>${N(SKN[z.sk].n)}</dd><dt>${L("Shuffles a game","Rimescolate a partita")}</dt><dd>${1+z.rr}</dd>`;
  const k=[z.sk,z.own,z.rr,SKN.map((q,i)=>q.cost&&i>z.own&&S.d>=priceOf(q.cost)?1:0).join(),z.rr<RRC.length&&S.d>=priceOf(RRC[z.rr])?1:0,Math.round(Math.log10(base())*20),LANG].join("|");
  if(k!==shopKey||force){shopKey=k;$("bbShop").innerHTML=SKN.map((q,i)=>{const own=i<=z.own,c=q.cost?priceOf(q.cost):0;
    return`<div class="fsrow"><div><b><i class="bbsw" data-sk="${i}"></i>${N(q.n)}</b><span>${N(q.d)} · ${L("pays","paga")} ×${q.m}</span></div>${i===z.sk?`<button class="tdbtn alt" disabled>${L("On the board","In uso")}</button>`:own?`<button class="tdbtn alt" data-use="${i}">${L("Use","Usa")}</button>`:i===z.own+1?`<button class="tdbtn" data-buy="${i}" ${S.d<c?"disabled":""}>${L("Buy","Compra")}<br><small>${fmt(c)} Dueck</small></button>`:`<button class="tdbtn" disabled>🔒</button>`}</div>`}).join("")+
    `<div class="fsrow"><div><b>🔀 ${L("Extra shuffle","Rimescolata extra")} ${z.rr}/${RRC.length}</b><span>${L("Swap the tray for three new pieces when you're stuck","Cambia i tre pezzi quando sei bloccato")}</span></div>${z.rr<RRC.length?`<button class="tdbtn" data-rr ${S.d<priceOf(RRC[z.rr])?"disabled":""}>${L("Buy","Compra")}<br><small>${fmt(priceOf(RRC[z.rr]))} Dueck</small></button>`:`<button class="tdbtn alt" disabled>${L("Maxed","Al massimo")}</button>`}</div>`;
    $("bbShop").querySelectorAll(".bbsw").forEach(b=>{const c=document.createElement("canvas");c.width=c.height=40;paintTile(c.getContext("2d"),40,(+b.dataset.sk*2)%COL.length,+b.dataset.sk);b.appendChild(c)})}
  $("bbRec").innerHTML=`<dt>${L("Best score","Record")}</dt><dd>${nf(z.best)}</dd><dt>${L("Games","Partite")}</dt><dd>${nf(z.games)}</dd><dt>${L("Lines cleared","Linee eliminate")}</dt><dd>${nf(z.lines)}</dd><dt>${L("Biggest combo","Combo più grande")}</dt><dd>${z.combo>1?"×"+z.combo:"–"}</dd><dt>${L("Pieces placed","Pezzi piazzati")}</dt><dd>${nf(z.placed)}</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>${fmt(z.earned)}</dd>`}
function labels(){$("bbRoundH").textContent=L("This game","Questa partita");$("bbShopH").textContent=L("Tiles","Piastrelle");$("bbRecH").textContent=L("Records","Record");
  $("bbHelp").innerHTML=L("<b>Drag</b> a piece from the tray onto the board (mouse or finger). Fill a whole <b>row or column</b> to clear it. Clearing several lines at once scores much more, and clearing on move after move builds a <b>combo</b> that multiplies your points (it ends after three moves with no clear). Pieces can't be turned. When none of the three fits, use a <b>🔀 shuffle</b>, or the game ends. Every point pays Duecks, and fancier tiles pay more.","<b>Trascina</b> un pezzo dal vassoio sulla tavola (mouse o dito). Riempi una <b>riga o colonna</b> intera per eliminarla. Più linee insieme valgono molto di più, ed eliminare mossa dopo mossa fa una <b>combo</b> che moltiplica i punti (finisce dopo tre mosse senza eliminare). I pezzi non si girano. Quando nessuno dei tre entra, usa una <b>🔀 rimescolata</b>, o la partita finisce. Ogni punto paga Dueck, e le piastrelle più belle pagano di più.")}
$("bbShop").addEventListener("click",e=>{const z=bbS(),b=e.target.closest("[data-buy],[data-use],[data-rr]");if(!b)return;
  if(b.dataset.use!=null){z.sk=cl(+b.dataset.use,0,z.own);tiles.key="";SFX.chip();ui(true);if(st!=="play")card();return}
  if(b.hasAttribute("data-rr")){if(z.rr>=RRC.length)return;const c=priceOf(RRC[z.rr]);if(S.d<c)return;S.d-=c;z.rr++;if(R&&st==="play")R.rr++;SFX.coin();ui(true);return}
  const i=+b.dataset.buy;if(i!==z.own+1)return;const c=priceOf(SKN[i].cost);if(S.d<c)return;S.d-=c;z.own=i;z.sk=i;tiles.key="";SFX.coin();msg(L(`New tiles: ${N(SKN[i].n)}`,`Nuove piastrelle: ${N(SKN[i].n)}`),2);ui(true);if(st!=="play")card()});
// ---------- window and input ----------
function openBB(){closeAllWins();open=true;$("bbw").hidden=false;hideTip();cv=$("bbcv");drag=null;labels();if(st!=="play"&&st!=="end"&&!resume()){st="menu";grid=empty();tray=[];card()}
  requestAnimationFrame(()=>{layout();lastF=0;if(!raf)raf=requestAnimationFrame(frame)});ui(true)}
function closeBB(){if(st==="play"){snap();if(typeof save==="function")save(true)}else if(st==="end"){R.why="";finish()}open=false;$("bbw").hidden=true;drag=null;ov().innerHTML="";st="menu";R=null;tray=[];fx=[];parts=[];pops=[]}
const fld=$("bbField"),rel=e=>{const r=fld.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function trayAt(x,y){for(let i=0;i<3;i++){const p=tray[i];if(!p||p.used)continue;const s=lay.slots[i];if(x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h)return i}return -1}
fld.addEventListener("pointerdown",e=>{if(e.target.closest(".tdcard"))return;if(e.button>0||st!=="play")return;e.preventDefault();const[x,y]=rel(e),b=shufBtn();
  if(Math.hypot(x-b.x,y-b.y)<b.r+6*U){shuffle();return}const i=trayAt(x,y);if(i<0)return;
  drag={i,x,y,id:e.pointerId,lift:e.pointerType==="mouse"?0:lay.cs*1.5};SFX.tone(660,.04,"sine",.04);try{fld.setPointerCapture(e.pointerId)}catch(_){}});
fld.addEventListener("pointermove",e=>{const[x,y]=rel(e);if(!drag){hover=st==="play"?trayAt(x,y):-1;fld.style.cursor=hover>=0?"grab":"default";return}if(e.pointerId!==drag.id)return;drag.x=x;drag.y=y;fld.style.cursor="grabbing"});
const up=e=>{if(!drag||e.pointerId!==drag.id)return;const sp=dropSpot(),i=drag.i;drag=null;fld.style.cursor="default";if(sp&&st==="play")place(i,sp.gx,sp.gy);else if(st==="play")SFX.tone(240,.06,"triangle",.04,0,180)};
fld.addEventListener("pointerup",up);fld.addEventListener("pointercancel",e=>{if(drag&&e.pointerId===drag.id)drag=null});fld.addEventListener("contextmenu",e=>e.preventDefault());
ov().addEventListener("click",e=>{if(e.target.closest("[data-go]"))newGame()});
addEventListener("keydown",e=>{if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.stopPropagation();const k=e.key;if(k==="Escape"){closeBB();return}
  if((k===" "||k==="Enter")&&(st==="menu"||st==="over")){e.preventDefault();const go=$("bbGo");if(go)go.click()}if((k==="r"||k==="R")&&st==="play")shuffle()},true);
addEventListener("resize",()=>{if(open)layout()});
$("bbClose").onclick=closeBB;
addEventListener("pagehide",snap);document.addEventListener("visibilitychange",()=>{if(document.hidden)snap()});
// a still for the games room card
function mini(c){if(open)return;const sv={grid,tray,fx,parts,pops,drag,R,lay,U,t,st,bg};const W=c.width,H=c.height;U=.62;t=9;R=null;st="menu";fx=[];parts=[];pops=[];drag=null;
  const cs=24;lay={W,H,dpr:1,cs,bx:24,by:(H-cs*GN)/2,slots:[{x:24+cs*GN+20,y:24,w:W-24-cs*GN-36,h:60},{x:24+cs*GN+20,y:88,w:W-24-cs*GN-36,h:60},{x:24+cs*GN+20,y:152,w:W-24-cs*GN-36,h:60}],land:1};tiles.key="";bg=null;
  grid=empty();const pat=["..66....","2.66.11.","22..3111","5555.3..","44.66663","4..0.663","000.0.33","0.002222"];pat.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch!==".")grid[y][x]={c:+ch,t:-9}}));
  tray=[{s:SHAPES.find(s=>s.n===4&&s.W===2&&s.H===2),c:2,used:0,pop:0},{s:SHAPES.find(s=>s.n===3&&s.W===3&&s.H===1),c:5,used:0,pop:0},{s:SHAPES.find(s=>s.n===4&&s.W===3&&s.H===2),c:4,used:0,pop:0}];
  const g=c.getContext("2d");scene(g,W,H,1,0);g.fillStyle="rgba(255,240,200,.32)";g.fillRect(24,lay.by+cs*3,cs*GN,cs);
  g.font="900 26px 'DM Sans',sans-serif";g.textAlign="left";g.textBaseline="alphabetic";g.lineWidth=5;g.strokeStyle="rgba(60,10,6,.7)";g.strokeText("DUECK BLAST",lay.slots[0].x-4,H-14);g.fillStyle="#fff3d6";g.fillText("DUECK BLAST",lay.slots[0].x-4,H-14);
  tiles.key="";({grid,tray,fx,parts,pops,drag,R,lay,U,t,st,bg}=sv)}
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"bb",cv:()=>cv,
 load(F){cv=$("bbcv");layout(F);newGame();$("bbMsg").textContent=""},
 shot(i){const z=bbS();z.sk=[0,2,4][i]??0;layout(film.F||(film.F={film:1,clientWidth:lay.W,clientHeight:lay.H}));fx=[];pops=[];parts=[];R.combo=i*2;film.nx=.12;film.fill()},
 fill(){grid=empty();const gx=2+Math.random()*4|0,gy=2+Math.random()*4|0;for(let y=0;y<GN;y++)for(let x=0;x<GN;x++){const hole=(y===gy||y===gy+1)&&(x===gx||x===gx+1);if(!hole&&(y>=gy-1&&y<=gy+2||x===gx||x===gx+1)&&!(x===(y*3)%GN&&y!==gy&&y!==gy+1&&x!==gx&&x!==gx+1))grid[y][x]={c:(x+y+(Math.random()*2|0))%COL.length,t:t-1}}film.g=[gx,gy];const sq=SHAPES.find(s=>s.n===4&&s.W===2&&s.H===2);tray=[0,1,2].map(k=>({s:k===1?sq:pickShape(),c:Math.random()*COL.length|0,used:0,pop:0}));film.t0=t},
 run(dt,i,q){const T0=.34,k=(t-film.t0)/T0;const{slots,bx,by,cs}=lay,s=slots[1];if(tray[1]&&!tray[1].used){const e=Math.max(0,Math.min(1,(k-.12)/.8)),z=e*e*(3-2*e),tx=bx+(film.g[0]+1)*cs,ty=by+(film.g[1]+1)*cs,x=s.x+s.w/2+(tx-s.x-s.w/2)*z,y=s.y+s.h/2+(ty-s.y-s.h/2)*z-Math.sin(z*Math.PI)*cs*1.2;drag={i:1,x,y,id:0,lift:0};if(k>=1){drag=null;place(1,film.g[0],film.g[1]);st="play";shake=Math.max(shake,.5)}}
  if(t-film.t0>T0+.3){film.fill()}step(dt);R.stuck=0;msgT=9;$("bbMsg").textContent="";render()},
 off(){drag=null;st="menu";R=null;grid=empty();tray=[];fx=[];parts=[];pops=[];film.F=null;bg=null}};
return{film,open:openBB,close:closeBB,get isOpen(){return open},mini,stats:bbS,_dbg:()=>({get R(){return R},get grid(){return grid},get tray(){return tray},get st(){return st},get lay(){return lay},place,fits,canPlace,newGame,step,render,shuffle,SHAPES})}})();