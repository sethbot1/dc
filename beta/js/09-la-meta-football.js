


// ===== La Meta: arcade American football =====
// You call every play and run the offence yourself: drag back from anywhere to aim a pass (or press 1-5), tap to
// tuck it and run, steer the ball carrier with the pointer or Up/Down, tap or Space to juke. The defence is played
// drive by drive from your call (blitz, balanced or prevent). A season is 7 league games and a playoff; touchdowns,
// wins and titles pay real Duecks, and Duecks train your players.
const FB=(()=>{
const N=a=>L(a[0],a[1]);const rr=(a,b)=>a+Math.random()*(b-a);const cl=(v,a,b)=>Math.max(a,Math.min(b,v));const lerp=(a,b,k)=>a+(b-a)*k;
const pick=a=>a[Math.random()*a.length|0],shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const gs=()=>{let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*Math.random())};
const dst=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);const priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
const nf=n=>Math.round(n).toLocaleString(LANG==="it"?"it-IT":"en-US");
const FW=53.33,MID=FW/2,SQ=.6,QLEN=300,ME="DUK",MAXLV=8;
const TEAMS={
 DUK:{n:["Duecktown Ducks","Paperi di Dueckville"],s:["Ducks","Paperi"],j:"#17306a",h:"#f2b632",o:0,d:0},
 NAP:{n:["Napoli Volcanoes","Vulcani di Napoli"],s:["Volcanoes","Vulcani"],j:"#c8321f",h:"#262626",o:2.5,d:2.1},
 TOR:{n:["Torino Bulls","Tori di Torino"],s:["Bulls","Tori"],j:"#7d1536",h:"#e9d9a8",o:1.9,d:2.7},
 VEN:{n:["Venezia Gondoliers","Gondolieri di Venezia"],s:["Gondoliers","Gondolieri"],j:"#137a71",h:"#f3ead0",o:2.2,d:1.7},
 FIR:{n:["Firenze Lilies","Gigli di Firenze"],s:["Lilies","Gigli"],j:"#6a2fa3",h:"#f5f0ff",o:2.8,d:2.3},
 PAL:{n:["Palermo Sharks","Squali di Palermo"],s:["Sharks","Squali"],j:"#2768b3",h:"#f3c53a",o:1.5,d:1.8},
 BOL:{n:["Bologna Towers","Torri di Bologna"],s:["Towers","Torri"],j:"#b8562a",h:"#2c2c2c",o:2.1,d:2.5},
 GEN:{n:["Genova Pirates","Pirati di Genova"],s:["Pirates","Pirati"],j:"#1f2733",h:"#e04646",o:3,d:2.9}};
const IDS=Object.keys(TEAMS);
const POS=[
 {k:"qb",n:["Quarterback","Quarterback"],p:["Marco Bianchi, #7","Marco Bianchi, n. 7"],d:["Arm range and accuracy","Gittata e precisione"]},
 {k:"wr",n:["Receivers","Ricevitori"],p:["The Ferrari brothers","I fratelli Ferrari"],d:["Speed and sure hands","Velocità e mani sicure"]},
 {k:"rb",n:["Running back","Running back"],p:["Luca Russo, #22","Luca Russo, n. 22"],d:["Speed and broken tackles","Velocità e placcaggi rotti"]},
 {k:"ol",n:["Offensive line","Linea d'attacco"],p:["Il Muro","Il Muro"],d:["More time to throw","Più tempo per lanciare"]},
 {k:"df",n:["Defence","Difesa"],p:["La Cortina di Ferro","La Cortina di Ferro"],d:["Stops rival drives","Ferma i drive avversari"]},
 {k:"k",n:["Kicker","Kicker"],p:["Gigi Esposito, #3","Gigi Esposito, n. 3"],d:["Range and a calmer kick meter","Gittata e mirino più calmo"]}];
const upCost=lv=>[Math.round(400*Math.pow(4,lv-2)),40*Math.pow(2.25,lv-2)];
const CALLS=[{k:"blitz",n:["Blitz","Blitz"],d:["More sacks and turnovers, but more big plays against you","Più sack e palle rubate, ma più giocate lunghe subite"]},
 {k:"bal",n:["Balanced","Equilibrata"],d:["Solid all round","Solida in ogni zona"]},
 {k:"prevent",n:["Prevent","Prevent"],d:["Gives up short gains, shuts down the long ball","Concede poco alla volta, chiude i lanci lunghi"]}];
// routes: waypoints [downfield, toward the middle] from where the receiver lines up; s: settle at the end
const RT={go:{w:[[32,0]]},slant:{w:[[2,0],[9,6]]},out:{w:[[7,0],[7.6,-7]]},dig:{w:[[11,0],[11.6,11]]},post:{w:[[11,0],[24,9]]},
 corner:{w:[[10,0],[21,-9]]},curl:{w:[[10,0],[8.5,1.2]],s:1},hitch:{w:[[6,0],[5,.4]],s:1},flat:{w:[[1,-4],[3,-10]]},seam:{w:[[28,0]]},
 drag:{w:[[2.5,1],[4.5,22]]},wheel:{w:[[1,-6],[24,-8]]},check:{w:[[1.5,3],[3.5,3.5]],s:1},screen:{w:[[-1.5,-5],[-1,-7.5]],s:1},
 comeback:{w:[[14,0],[12,-2.5]],s:1},flag:{w:[[6,0],[18,-9]]},sit:{w:[[5,.5]],s:1},angle:{w:[[1,-3.5],[5,3]]},pcorner:{w:[[9,0],[12,4],[21,-7]]},
 zin:{w:[[16,0],[16.6,13]]},fade:{w:[[30,-3.5]]},dout:{w:[[13,0],[13.6,-9]]},shallow:{w:[[1.5,1],[3,24]]},whip:{w:[[4,4],[4.5,-4]],s:1}};
const PLAYS=[
 {id:"verts",n:["Four verticals","Quattro verticali"],r:{w1:"go",sl:"seam",te:"seam",w2:"go",rb:"check"}},
 {id:"slants",n:["Double slants","Doppio slant"],r:{w1:"slant",sl:"hitch",te:"flat",w2:"slant",rb:"block"}},
 {id:"mesh",n:["Mesh","Incroci"],r:{w1:"post",sl:"drag",te:"curl",w2:"drag",rb:"flat"}},
 {id:"smash",n:["Smash","Smash"],r:{w1:"hitch",sl:"corner",te:"drag",w2:"out",rb:"wheel"}},
 {id:"deep",n:["Deep post","Post profondo"],r:{w1:"post",sl:"curl",te:"dig",w2:"go",rb:"block"}},
 {id:"curls",n:["Curl flats","Curl e flat"],r:{w1:"curl",sl:"out",te:"seam",w2:"curl",rb:"flat"}},
 {id:"screen",n:["HB screen","Screen al running back"],r:{w1:"go",sl:"hitch",te:"block",w2:"go",rb:"screen"}},
 {id:"corners",n:["Corners","Corner"],r:{w1:"corner",sl:"out",te:"drag",w2:"post",rb:"check"}},
 {id:"flood",n:["Flood","Flood"],r:{w1:"go",sl:"flag",te:"out",w2:"dig",rb:"flat"}},
 {id:"levels",n:["Levels","Livelli"],r:{w1:"zin",sl:"dig",te:"sit",w2:"slant",rb:"check"}},
 {id:"comebacks",n:["Comebacks","Comeback"],r:{w1:"comeback",sl:"seam",te:"flat",w2:"comeback",rb:"check"}},
 {id:"dpost",n:["Double post","Doppio post"],r:{w1:"post",sl:"curl",te:"drag",w2:"post",rb:"block"}},
 {id:"fades",n:["Fade and slant","Fade e slant"],r:{w1:"fade",sl:"slant",te:"seam",w2:"fade",rb:"flat"}},
 {id:"pcorner",n:["Post-corner","Post-corner"],r:{w1:"hitch",sl:"pcorner",te:"drag",w2:"pcorner",rb:"wheel"}},
 {id:"outs",n:["Quick outs","Out veloci"],r:{w1:"out",sl:"whip",te:"sit",w2:"out",rb:"angle"}},
 {id:"hail",n:["Hail Mary","Ave Maria"],r:{w1:"fade",sl:"go",te:"seam",w2:"fade",rb:"block"}},
 {id:"cross",n:["Shallow cross","Incrocio corto"],r:{w1:"dout",sl:"shallow",te:"dig",w2:"go",rb:"check"}},
 {id:"dive",run:1,n:["HB dive","Corsa centrale"]},
 {id:"toss",run:2,n:["Toss sweep","Corsa esterna"]},
 {id:"keep",run:3,n:["QB keeper","Corsa del QB"]},
 {id:"counter",run:4,n:["Counter","Counter"]},{id:"stretch",run:5,n:["Outside stretch","Stretch esterno"]},{id:"draw",run:6,n:["HB draw","Draw"]},{id:"jet",run:7,n:["Jet sweep","Jet sweep"]}];
// runs: handoff time, where the ball carrier meets the quarterback, and the cut he starts with
const RUNS={1:{t:.45,m:(x,y,s)=>[x-3.4,y+.5]},2:{t:.32,m:(x,y,s)=>[x-4,y+s*5.5],at:.75,au:.8},3:{t:.22,m:(x,y)=>[x-4.3,y]},
 4:{t:.55,m:(x,y,s)=>[x-3.6,y-s*1.4],at:.6,au:.9},5:{t:.4,m:(x,y,s)=>[x-3.6,y+s*3],at:.7,au:.6},6:{t:.95,m:(x,y)=>[x-5.6,y+.6]},7:{t:.55,m:(x,y)=>[x-2.4,y+.3],at:.6,au:.8}};
const ORD=n=>L(["1st","2nd","3rd","4th"][n-1]||"4th",["1°","2°","3°","4°"][n-1]||"4°");
// ---------- save ----------
const NUMK=["games","wins","loss","ties","titles","tds","earned","pass","rush","long","best"];
function okSea(s){return!!(s&&typeof s==="object"&&Array.isArray(s.rd)&&s.rd.length===7&&s.rd.every(r=>Array.isArray(r)&&r.length===4)&&s.tb&&IDS.every(i=>Array.isArray(s.tb[i])&&s.tb[i].length===5)&&s.j&&IDS.every(i=>Array.isArray(s.j[i])&&s.j[i].length===2)&&["reg","semi","final","over"].includes(s.ph)&&s.wk>=0&&s.wk<=7)}
function newSeason(yr){const ids=[ME,...shuf(IDS.filter(i=>i!==ME))],rd=[];let r=ids.slice(1);
  for(let w=0;w<7;w++){const a=[ids[0],...r],ps=[];for(let i=0;i<4;i++)ps.push([a[i],a[7-i]]);rd.push(ps);r=[r[6],...r.slice(0,6)]}
  const tb={},j={};IDS.forEach(i=>{tb[i]=[0,0,0,0,0];j[i]=i===ME?[0,0]:[+rr(-.35,.35).toFixed(2),+rr(-.35,.35).toFixed(2)]});return{yr,rd,tb,j,wk:0,ph:"reg",po:null,champ:"",log:[]}}
const fbS=()=>{if(!S.foot||typeof S.foot!=="object")S.foot={};const f=S.foot;if(!f.lv||typeof f.lv!=="object")f.lv={};
  for(const p of POS){const v=f.lv[p.k]|0;f.lv[p.k]=v>=1?Math.min(MAXLV,v):2}
  for(const k of NUMK)if(typeof f[k]!=="number"||!isFinite(f[k])||f[k]<0)f[k]=0;f.yr=Math.max(1,f.yr|0);
  if(!okSea(f.sea))f.sea=newSeason(f.yr);if(!Array.isArray(f.sea.log))f.sea.log=[];return f};
const rt=(id,k)=>{const f=fbS();if(id===ME){const l=f.lv;return k==="o"?(l.qb*1.3+l.rb*.8+l.wr*1.1+l.ol*.8)/4:l.df}const s=f.sea;return Math.max(.5,TEAMS[id][k]+(s.yr-1)*.5+s.j[id][k==="o"?0:1])};
// ---------- simulated drives (their offence against your defence, and the rest of the league) ----------
function drive(oid,did,start,call,remT,need,txt,boost=0){const e=(rt(oid,"o")-rt(did,"d"))*.6+boost,bl=call==="blitz",pv=call==="prevent",dn_=N(TEAMS[did].s);
  let p=start,dn=1,tg=10,t=0,res="";const lines=[],say=s=>{if(txt)lines.push(s)};
  for(let i=0;i<40&&!res;i++){
    if(remT!=null&&t>=remT){res="clock";say(L("The clock runs out.","Il tempo scade."));break}
    const dd=`${ORD(dn)} & ${p+tg>=100?"goal":tg}`;
    if(dn===4){const fd=117-p,goFor=(need>3&&p>35)||(tg<=1&&p>=50&&p<=66&&Math.random()<.5)||(p>=55&&fd>52);
      if(!goFor){if(fd<=52){t+=5;const ok=Math.random()<cl(1.1-(fd-18)*.02+rt(oid,"o")*.008,.12,.97);say(`${dd} · ${L(`Field goal from ${fd} yds`,`Calcio da ${fd} yd`)}… ${ok?L("good!","dentro!"):L("no good!","fuori!")}`);res=ok?"fg":"fgx";break}
        const pd=Math.round(rr(36,47));t+=7;say(`${dd} · ${L(`Punt, ${pd} yds`,`Punt da ${pd} yd`)}`);p=Math.min(p+pd,100);res="punt";break}}
    const pass=Math.random()<.56;let g=0,kind="";
    if(Math.random()<cl(.017-e*.004+(bl?.012:0)-(pv?.003:0),.005,.055)){res=pass?"int":"fum";t+=rr(5,12);say(`${dd} · ${pass?L(`Intercepted by the ${dn_}!`,`Intercettato dai ${dn_}!`):L(`Fumble! The ${dn_} recover`,`Fumble! Recuperano i ${dn_}`)}`);break}
    if(pass&&Math.random()<cl(.06-e*.01+(bl?.06:0)-(pv?.03:0),.01,.2)){g=-Math.round(rr(4,9));kind="sack"}
    else if(pass&&Math.random()<cl(.31-e*.04+(pv?.04:0)-(bl?.03:0),.12,.6))kind="inc";
    else if(Math.random()<cl(.09+e*.025+(bl?.05:0)-(pv?.05:0),.02,.28)){g=Math.round(rr(16,48));kind="big"}
    else g=Math.round(pass?rr(3.5,14)+e*1.1:rr(-.5,7)+e*.8+(pv?1.5:0));
    if(p+g>=100)g=100-p;t+=kind==="inc"?rr(5,8):rr(20,34);const num=pick(pass?[11,81,84,88,19,13]:[22,28,33]);
    say(`${dd} · `+(kind==="sack"?L(`Sacked by the ${dn_}! ${g} yds`,`Sack dei ${dn_}! ${g} yd`):kind==="inc"?L("Pass incomplete","Passaggio incompleto"):(kind==="big"?L("Big play! ","Grande giocata! "):"")+(pass?L(`Pass to #${num}, ${g} yds`,`Passaggio al n. ${num}, ${g} yd`):L(`Run by #${num}, ${g} yds`,`Corsa del n. ${num}, ${g} yd`))));
    p+=g;if(p>=100){res="td";say(L("TOUCHDOWN!","TOUCHDOWN!"));break}if(p<=0){res="safety";say(L("Safety!","Safety!"));break}
    if(kind==="inc")dn++;else{tg-=g;if(tg<=0){dn=1;tg=Math.min(10,100-p)}else dn++}
    if(dn>4){res="downs";say(L("Turnover on downs!","Palla persa sui down!"));break}}
  return{res:res||"punt",p:cl(p,0,100),t,lines}}
const pts=r=>r.res==="td"?(Math.random()<.95?7:6):r.res==="fg"?3:0;
function simGame(a,b){let sa=0,sb=0;for(let i=0;i<11;i++){const A=i%2?b:a,B=i%2?a:b,r=drive(A,B,Math.round(rr(18,32)),"bal");if(i%2){sb+=pts(r);if(r.res==="safety")sa+=2}else{sa+=pts(r);if(r.res==="safety")sb+=2}}
  while(sa===sb){if(Math.random()<.5)sa+=3;else sb+=3}return[sa,sb]}
function table(){const s=fbS().sea;return IDS.slice().sort((a,b)=>{const A=s.tb[a],B=s.tb[b];return(B[0]+B[2]*.5)-(A[0]+A[2]*.5)||(B[3]-B[4])-(A[3]-A[4])||B[3]-A[3]})}
function nextOpp(){const s=fbS().sea;if(s.ph==="reg"){const p=s.rd[s.wk].find(x=>x.includes(ME));return p[0]===ME?p[1]:p[0]}if(s.ph==="semi")return s.po.semi;if(s.ph==="final")return s.po.fin;return null}
const stage=()=>{const s=fbS().sea;return s.ph==="reg"?L(`Week ${s.wk+1} of 7`,`Giornata ${s.wk+1} di 7`):s.ph==="semi"?L("Semi-final","Semifinale"):s.ph==="final"?L("The Golden Dueck Bowl","Il Golden Dueck Bowl"):L("Season over","Stagione finita")};
// ---------- state ----------
const cv=$("fbcv");
let dust=[],lastArr=null,SPD=1,open=false,raf=0,lastF=0,lay={},t=0,uiT=0,msgT=0,st="idle",Gm=null;
let pl=[],ball=null,car=null,qb=null,PLY=null,pt=0,stT=0,thrown=false,pops=[],parts=[],ptr=null,keys={},kick=null,cheer=0,shake=0,res=null,offer=[],bench=[],tok=0;
let cam={x:25,y:MID,s:20};
function mk(team,role,x,y,num,sp,ac){return{team,role,x,y,sx:x,sy:y,vx:0,vy:0,dvx:0,dvy:0,sp,ac:ac||18,num,eng:0,stun:0,jk:0,jcd:0,bcd:0,ph:Math.random()*6,face:team?-1:1,key:0,id:"",rt:null,man:null,blk:null,down:0,sh:false,shT:9,dbl:0,blitz:false,blocker:false,zone:0}}
const OFF=()=>pl.filter(p=>!p.team),DEF=()=>pl.filter(p=>p.team);
function newGame(opp){Gm={opp,us:0,th:0,q:1,clk:QLEN,los:25,down:1,togo:10,fdl:35,by:MID,ot:0,xp:false,flag:"",pay:0,hint:3,sim:false,stt:{pass:0,rush:0,comp:0,att:0,td:0,int:0,sk:0,long:0}};snap_()}
function snap_(){if(!Gm)return;const f=fbS();f.live={o:Gm.opp,us:Gm.us,th:Gm.th,q:Gm.q,clk:Math.round(Gm.clk),ph:f.sea.ph,wk:f.sea.wk,yr:f.sea.yr}}
// ---------- formation ----------
function setup(){const g=Gm,x0=g.los,bY=g.by,l=fbS().lv,dR=rt(g.opp,"d");pl=[];ball=null;car=null;thrown=false;ptr=null;res=null;
  const A=(tm,role,x,y,num,sp,ac)=>{const p=mk(tm,role,x,y,num,sp,ac);pl.push(p);return p};
  const sW=6.85+l.wr*.2,sR=6.6+l.rb*.22,sQ=5.8+l.qb*.13,sO=5.1+l.ol*.1;
  [-2,-1,0,1,2].forEach((i,k)=>A(0,"ol",x0-.8-Math.abs(i)*.12,bY+i*1.55,[74,66,60,64,77][k],sO,14));
  qb=A(0,"qb",x0-4.3,bY,7,sQ,20);
  const w1=A(0,"wr",x0-.6,cl(bY-15.5,3,FW-3),11,sW,19),sl=A(0,"wr",x0-1.3,cl(bY-8,3,FW-3),84,sW-.1,20),te=A(0,"te",x0-1,bY+4.4,88,sW-.75,17),
    w2=A(0,"wr",x0-.6,cl(bY+15,3,FW-3),81,sW,19),rb=A(0,"rb",x0-4.8,bY+1.9,22,sR,21);
  [[w1,"w1"],[sl,"sl"],[te,"te"],[w2,"w2"],[rb,"rb"]].forEach(([p,id],i)=>{p.id=id;p.key=i+1});
  const sD=5.3+dR*.14,sL=6.05+dR*.15,sB=6.55+dR*.17,aD=12+dR*.6,aB=12.5+dR*.7;
  [-2.4,-.8,.8,2.4].forEach((o,k)=>A(1,"dl",x0+1,bY+o,[93,97,90,99][k],sD,aD));
  const l1=A(1,"lb",x0+4.8,bY+3.6,54,sL,aB),l2=A(1,"lb",x0+4.8,bY-3.4,52,sL,aB);
  const c1=A(1,"cb",x0+6,w1.y+1,24,sB,aB),c2=A(1,"cb",x0+6,w2.y-1,21,sB,aB),nb=A(1,"cb",x0+4.5,sl.y+.8,31,sB-.1,aB);
  const s1=A(1,"s",Math.min(x0+13,108),bY-9,29,sB-.05,aB),s2=A(1,"s",Math.min(x0+13,108),bY+9,20,sB-.05,aB);
  c1.man=w1;c2.man=w2;nb.man=sl;l1.man=te;l2.man=rb;s1.zone=-1;s2.zone=1;
  for(const p of pl){p.sx=p.x;p.sy=p.y}}
// kick and punt formation: a line, a holder, the kicker and a rush
function setupKick(kx,punt){const g=Gm,x0=g.los;pl=[];ball=null;car=null;thrown=true;ptr=null;
  const A=(tm,role,x,y,num,sp,ac)=>{const p=mk(tm,role,x,y,num,sp,ac);pl.push(p);return p};
  for(let i=-3;i<=3;i++)A(0,"ol",x0-.8,MID+i*1.5,[71,75,62,60,66,79,85][i+3],5,12);
  if(!punt)A(0,"hold",kx,MID+.6,12,0,1);const k=A(0,"kick",kx-2.6,MID-1.4,3,5,14);k.key=0;
  for(let i=-3;i<=3;i++)A(1,"dl",x0+1,MID+i*1.6+.5,90+i,5.5,12);A(1,"s",Math.min(x0+18,109),MID-6,29,6,12);A(1,"s",Math.min(x0+18,109),MID+6,20,6,12);return k}
// ---------- moving bodies ----------
function seek(p,tx,ty,m=1,arrive=true){const dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy)||1e-6;let sp=p.sp*m*(p.stun>0?.3:1);if(arrive&&d<1.2)sp*=d/1.2;p.dvx=dx/d*sp;p.dvy=dy/d*sp}
function pursue(d,c){const T=cl(dst(d,c)/d.sp,0,1.1)*.7;seek(d,c.x+c.vx*T,c.y+c.vy*T,1,false)}
function integrate(dt){for(const p of pl){let ax=p.dvx-p.vx,ay=p.dvy-p.vy;const a=Math.hypot(ax,ay),mx=p.ac*dt;if(a>mx){ax*=mx/a;ay*=mx/a}p.vx+=ax;p.vy+=ay;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.x>109.2){p.x=109.2;p.vx=Math.min(0,p.vx)}if(p.x<-9.2){p.x=-9.2;p.vx=Math.max(0,p.vx)}if(p.y<-2.5){p.y=-2.5;p.vy=Math.max(0,p.vy)}if(p.y>FW+2.5){p.y=FW+2.5;p.vy=Math.min(0,p.vy)}
    const sp=Math.hypot(p.vx,p.vy);p.ph+=sp*dt*2.3;if(Math.abs(p.vx)>.5)p.face=p.vx>0?1:-1}
  for(let i=0;i<pl.length;i++)for(let j=i+1;j<pl.length;j++){const a=pl[i],b=pl[j];if((a===car&&b.team)||(b===car&&a.team))continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
    if(d<.72&&d>1e-4){const k=(.72-d)/d*.5;a.x-=dx*k;a.y-=dy*k;b.x+=dx*k;b.y+=dy*k}}}
function blockOn(p,d){if(dst(p,d)<1.05&&d.eng<=0&&p.bcd<=0){const l=fbS().lv;d.eng=rr(.6,1.2)+(p.role==="ol"?l.ol*.09:l.wr*.04);p.bcd=d.eng+.6;p.blk=d}
  seek(p,d.x+(car?(car.x-d.x)*.08:0),d.y,1,false)}
function blockNearest(p,c,range){let b=null,bd=range;for(const d of pl)if(d.team&&d.stun<=0){const dd=dst(p,d)+(d.eng>0&&p.blk!==d?3:0);if(dd<bd&&dst(d,c)<dst(p,c)+4){bd=dd;b=d}}
  if(b)blockOn(p,b);else if(c)seek(p,c.x+4,c.y+(p.y>c.y?2:-2),.8)}
// ---------- the snap ----------
function snap(){const g=Gm,l=fbS().lv,dR=rt(g.opp,"d"),x0=g.los,bY=g.by;st="live";pt=0;SFX.tone(1700,.06,"square",.03);
  const D=DEF(),O=OFF(),OL=O.filter(p=>p.role==="ol"),DL=D.filter(p=>p.role==="dl");
  g.blitz=!PLY.run&&Math.random()<.22+dR*.01;
  DL.forEach(d=>{d.shT=rr(.85,1.5)+1.6+l.ol*.3-dR*.12;if(PLY.run)d.shT*=1.2;d.sh=false;d.dbl=0});
  if(PLY.run){const free=OL.slice();for(const d of DL){let b=null,bd=1e9;for(const o of free){const dd=dst(o,d);if(dd<bd){bd=dd;b=o}}free.splice(free.indexOf(b),1);b.blk=d;d.dbl=1}
    for(const o of free){let b=null,bd=1e9;for(const d of D)if(d.role==="lb"&&!OL.some(q=>q.blk===d)){const dd=dst(o,d);if(dd<bd){bd=dd;b=d}}o.blk=b}}
  else OL.forEach(o=>{let b=null,bd=1e9;for(const d of DL){const dd=dst(o,d)+d.dbl*2.6;if(dd<bd){bd=dd;b=d}}o.blk=b;b.dbl++});
  DL.forEach(d=>{if(d.dbl>1)d.shT*=1.45});
  const l2=D.find(p=>p.man&&p.man.id==="rb");if(g.blitz&&l2){l2.blitz=true;l2.man=null}
  if(!PLY.run){for(const p of O){if(!p.id)continue;const R=RT[PLY.r[p.id]];if(!R){p.blocker=true;continue}const inn=p.sy<bY-.1?1:-1;
      p.rt={w:R.w.map(([dx,dy])=>[Math.min(p.sx+dx,107.5),cl(p.sy+dy*inn,1,FW-1)]),s:!!R.s,i:0}}}
  else{const sl=O.find(p=>p.id==="sl");g.hand=PLY.run===3?qb:PLY.run===7?sl:O.find(p=>p.id==="rb");g.side=PLY.run===7?(sl.sy<bY?1:-1):[2,4,5].includes(PLY.run)?(bY>MID?-1:1):0;O.forEach(p=>{if(p.id&&p!==g.hand)p.blocker=true})}}
function lagPos(r,lag){const h=r.hist;if(!h||!h.length)return r;const tt=pt-lag;for(let i=h.length-1;i>=0;i--)if(h[i][0]<=tt)return{x:h[i][1],y:h[i][2]};return{x:h[0][1],y:h[0][2]}}
function routeStep(p){const r=p.rt;if(!r){seek(p,p.x,p.y);return}
  if(p.x>105.5&&(r.i>=r.w.length||r.w[r.i][0]>105)){r.i=r.w.length;seek(p,Math.min(p.x,107),cl(p.y+(p.y<MID?2:-2),2,FW-2),.5);return}
  if(r.i<r.w.length){const [tx,ty]=r.w[r.i];seek(p,tx,ty,1,false);if(Math.hypot(tx-p.x,ty-p.y)<.7)r.i++;return}
  if(r.s){seek(p,p.x+(qb.x>p.x?-.2:0),p.y,.4);return}
  const a=r.w.length>1?r.w[r.w.length-2]:[p.sx,p.sy],b=r.w[r.w.length-1],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
  let ty=p.y+dy/d*10;if(ty<1.5||ty>FW-1.5)ty=cl(ty,1.5,FW-1.5);seek(p,p.x+dx/d*10,ty,1,false)}
function stepLive(dt){pt+=dt;if(!Gm.ot&&!Gm.xp&&!Gm.flag)Gm.clk=Math.max(0,Gm.clk-dt*1.4);const g=Gm,l=fbS().lv,dR=rt(g.opp,"d"),x0=g.los,bY=g.by,O=OFF(),D=DEF();
  for(const p of pl){p.dvx=0;p.dvy=0;for(const k of["stun","eng","jk","jcd","bcd"])if(p[k]>0)p[k]-=dt}
  if(PLY.run&&!car&&g.hand){const R=RUNS[PLY.run],[mx,my]=R.m(x0,bY,g.side);if(pt>=R.t&&(Math.hypot(g.hand.x-mx,g.hand.y-my)<1.8||pt>R.t+.6)){car=g.hand;car.auto=g.side*(R.au||0);car.autoT=R.at||0;if(car!==qb)SFX.hiss(.05,900,1,.08)}}
  const foe=car||qb;
  for(const p of O){
    if(p===car){runCarrier(p,dt);continue}
    if(p.role==="ol"){const d=p.blk;if(d&&d.role!=="dl"){if(d.eng>0&&p.blk===d||dst(p,d)<5)blockOn(p,d);else blockNearest(p,foe,7);continue}
      if(d&&!d.sh&&d.stun<=0&&!(car&&car.x>x0+2)){if(PLY.run&&!(PLY.run===6&&!car))seek(p,d.x-.6,d.y,.9,false);else{const dd=Math.hypot(qb.x-d.x,qb.y-d.y)||1;seek(p,d.x+(qb.x-d.x)/dd*.95,d.y+(qb.y-d.y)/dd*.95)}}
      else blockNearest(p,foe,7);continue}
    if(p===qb){if(!PLY.run&&!thrown){if(pt<1.1)seek(p,x0-6.6,bY,.85);else{let near=null,nd=5;for(const d of D)if((d.sh||d.blitz)&&dst(d,p)<nd){nd=dst(d,p);near=d}if(near)seek(p,p.x-.4,p.y+(p.y>near.y?1:-1)*2,.55);else seek(p,p.x,p.y)}}
      else if(PLY.run===6&&!car)seek(p,x0-5.2,bY,.85);else if(PLY.run)seek(p,p.x-1,p.y+(g.side?-g.side*3:2),.45);continue}
    if(PLY.run){if(p===g.hand&&!car){const [mx,my]=RUNS[PLY.run].m(x0,bY,g.side);seek(p,mx,my,1,false)}else blockNearest(p,foe,10);continue}
    if(car){blockNearest(p,car,12);continue}
    if(ball&&!ball.done&&p===ball.tg&&Math.hypot(p.x-ball.lx,p.y-ball.ly)<11){seek(p,ball.lx,ball.ly,1,false);continue}
    if(p.blocker){const b=D.find(d=>d.blitz&&d.eng<=0&&d.stun<=0);if(b&&dst(p,b)<9)blockOn(p,b);else seek(p,x0-4.5,p.sy,.6);continue}
    routeStep(p)}
  for(const d of D){
    if(d.stun>0){seek(d,d.x,d.y);continue}
    if(d.role==="dl"){if(!d.sh&&pt>=d.shT){d.sh=true;const b=pl.find(o=>o.blk===d&&o.role==="ol");if(b)b.stun=.5}
      const tg=car||qb;if(!d.sh){const b=pl.find(o=>o.blk===d&&dst(o,d)<1.7);seek(d,tg.x,tg.y,b?.1:1,false)}else pursue(d,tg);continue}
    if(d.eng>0){seek(d,foe.x,foe.y,.12,false);continue}
    if(car){if(PLY.run&&pt<.38){seek(d,d.x+.3,d.y,.3);continue}pursue(d,car);continue}
    if(ball&&!ball.done){const fl=ball.k*ball.T,ld=Math.hypot(d.x-ball.lx,d.y-ball.ly);if(fl>.35+(5-dR)*.06&&ld<13){seek(d,ball.lx,ball.ly,.85,false);continue}}
    if(d.blitz){if(pt>.15)pursue(d,qb);continue}
    if(d.man){const r=d.man;if(pt<.15){seek(d,d.x+.2,d.y,.3);continue}
      if(r.blocker&&!r.rt){seek(d,x0+5,lerp(d.y,qb.y,.3),.5);continue}
      const lp=lagPos(r,.4-dR*.03),inn=r.y<MID?1:-1;seek(d,Math.min(108.5,lp.x+1.1),lp.y+inn*.5);continue}
    if(d.zone){let deep=null;for(const r of O)if(r.key&&(d.zone<0?r.y<bY+3:r.y>bY-3)&&(!deep||r.x>deep.x))deep=r;
      seek(d,Math.min(108,Math.max(x0+11,(deep?deep.x:x0)+5)),deep?lerp(MID+d.zone*10,deep.y,.4):MID+d.zone*10,.8);continue}
    seek(d,x0+5,lerp(d.y,qb.y,.2),.5)}
  integrate(dt);for(const p of O)if(p.key){(p.hist=p.hist||[]).push([pt,p.x,p.y]);if(p.hist.length>90)p.hist.shift()}
  // the ball
  if(ball&&!ball.done){ball.k+=dt/ball.T;const k=Math.min(1,ball.k);ball.x=lerp(ball.sx,ball.lx,k);ball.y=lerp(ball.sy,ball.ly,k);ball.z=lerp(2.1,1.1,k)+4*ball.h*k*(1-k);if(ball.k>=1)arrive()}
  if(st!=="live")return;
  // sacks
  if(!PLY.run&&!thrown&&!car){for(const d of D)if((d.sh||d.blitz)&&d.stun<=0&&dst(d,qb)<.85){g.stt.sk++;shake=.3;end("sack",{x:qb.x});return}}
  if(car){
    if(car.x>=100){end("td");return}
    if(car.y<0||car.y>FW){end("oob");return}
    for(const d of D){if(d.eng>0||d.stun>0||dst(d,car)>.85)continue;if(d.role==="dl"&&!d.sh&&pl.some(o=>o.blk===d&&dst(o,d)<1.7))continue;
      if(car.jk>0){d.stun=.9;pop(car.x,car.y,L("Juked!","Finta!"),"#9fe6ff");continue}
      const pb=(car.role==="rb"?.07+l.rb*.045:car.role==="qb"?.04+l.qb*.02:.05+l.wr*.028)-dR*.012;
      if(Math.random()<pb){d.stun=1.1;car.vx*=.55;pop(car.x,car.y,L("Broken tackle!","Placcaggio rotto!"),"#ffe08a");SFX.hoof(1.2);continue}
      shake=.25;SFX.hoof(1.6);d.down=1;d.fallT=0;d.fdir=car.vx>=0?1:-1;dustAt(car.x,car.y,10);if(Math.random()<.012){end("fum",{x:car.x});return}end(car.x<=x0&&!thrown&&!PLY.run?"sack":"tackle");return}}}
function runCarrier(c,dt){let s=0;if(keys.ArrowUp||keys.w||keys.W)s-=1;if(keys.ArrowDown||keys.s||keys.S)s+=1;
  if(ptr&&ptr.held>.08){const fy=cam.y+(ptr.cy-lay.H/2)/(cam.s*SQ),dy=fy-c.y;s=Math.abs(dy)<.7?0:Math.sign(dy)}
  if(c.autoT>0){c.autoT-=dt;if(!s)s=c.auto}
  const slow=keys.ArrowLeft||keys.a||keys.A?.55:1,ang=s*1.2,sp=c.sp*slow*(c.jk>0?1.1:1)*(c.catchT>0?.85:1);if(c.catchT>0)c.catchT-=dt;
  c.dvx=Math.cos(ang)*sp;c.dvy=Math.sin(ang)*sp*1.25;if(c.jk>0){c.dvy=c.jdir*sp*1.15;c.dvx=sp*.75}c.ac=70;
  if(s&&s!==c.steer)dustAt(c.x,c.y,4);c.steer=s}
function juke(){const c=car;if(!c||st!=="live"||c.jcd>0)return;let near=null,nd=6;for(const d of pl)if(d.team&&dst(d,c)<nd){nd=dst(d,c);near=d}
  const dir=Math.sign(c.steer||0)||(near?(near.y<c.y?1:-1):1);c.jk=.36;c.jcd=.7;c.jdir=dir;c.vy=dir*c.sp*1.15;c.gh=[];dustAt(c.x,c.y,7);SFX.hiss(.12,2600,.8,.1);SFX.tone(520,.08,"triangle",.03,0,900)}
function dustAt(x,y,n){for(let i=0;i<n;i++)dust.push({x:x+rr(-.3,.3),y:y+rr(-.3,.3),vx:rr(-1.5,1.5),vy:rr(-1.5,1.5),r:rr(.15,.35),life:rr(.35,.7),max:.7})}
// ---------- passing ----------
const arm=()=>26+fbS().lv.qb*4;
function throwTo(tx,ty){if(thrown||st!=="live"||qb.x>Gm.los||(car&&car!==qb)||PLY.run)return;const l=fbS().lv;let dx=tx-qb.x,dy=ty-qb.y,d=Math.hypot(dx,dy);const A=arm();
  if(d<2)return;if(d>A){tx=qb.x+dx/d*A;ty=qb.y+dy/d*A;d=A}tx=Math.min(tx,107.8);ty=cl(ty,1.2,FW-1.2);
  let pr=1;for(const p of pl)if(p.team&&(p.sh||p.blitz)&&dst(p,qb)<2.6)pr=1.9;
  const sg=(.042-l.qb*.0038)*d*pr;tx+=gs()*sg;ty+=gs()*sg*.8;
  const v=16+l.qb*1.1,T=.25+d/v+Math.max(0,d-22)*.012;
  ball={sx:qb.x+.3,sy:qb.y,lx:Math.min(tx,108.6),ly:cl(ty,-1.5,FW+1.5),T,k:0,h:.45+d*.085,x:qb.x,y:qb.y,z:2.1,done:false,tg:null};
  let best=null,bd=1e9;for(const p of pl)if(!p.team&&p.key&&p!==qb){const fx=p.x+p.vx*T,fy=p.y+p.vy*T,dd=Math.hypot(fx-tx,fy-ty);if(dd<bd){bd=dd;best=p}}ball.tg=bd<9?best:null;
  thrown=true;car=null;qb.thT=.3;Gm.stt.att++;ptr=null;SFX.hiss(.16,1600,.7,.12);if(Gm.hint>0)Gm.hint--}
function leadTo(p){if(!p||!p.key||p===qb)return;const v=16+fbS().lv.qb*1.1;let tx=p.x,ty=p.y;for(let i=0;i<3;i++){const d=Math.hypot(tx-qb.x,ty-qb.y),T=.25+d/v+Math.max(0,d-22)*.012;tx=Math.min(p.x+p.vx*T+p.vx*.06,107.5);ty=cl(p.y+p.vy*T,1.5,FW-1.5)}throwTo(tx,ty)}
function aimPt(){if(!ptr)return null;const px=ptr.sx-ptr.cx,py=ptr.sy-ptr.cy;let tx=qb.x+px*3.4/cam.s,ty=qb.y+py*3.4/(cam.s*SQ);const dx=tx-qb.x,dy=ty-qb.y,d=Math.hypot(dx,dy),A=arm();if(d>A){tx=qb.x+dx/d*A;ty=qb.y+dy/d*A}return{x:tx,y:ty,d:Math.min(d,A)}}
function arrive(){const l=fbS().lv,dR=rt(Gm.opp,"d");let r=null,rd=1e9,d=null,dd=1e9;
  for(const p of pl){if(p===qb)continue;const q=Math.hypot(p.x-ball.lx,p.y-ball.ly);if(!p.team&&p.key){if(q<rd){rd=q;r=p}}else if(p.team&&p.role!=="dl"&&p.stun<=0){if(q<dd){dd=q;d=p}}}
  const cr=1.35+l.wr*.07,dr=.7+dR*.025;ball.done=true;lastArr={rd:+rd.toFixed(2),dd:+dd.toFixed(2),cr,tg:ball.tg&&ball.tg.key,r:r&&r.key};
  if(d&&dd<dr&&(!r||dd<rd-.1)){if(Math.random()<.2+dR*.035){pop(d.x,d.y,L("INTERCEPTED!","INTERCETTATO!"),"#ff6b5a");Gm.stt.int++;SFX.lose();end("int",{x:d.x,y:d.y});return}
    return miss(L("Broken up!","Respinto!"))}
  if(r&&rd<cr){const con=d&&dd<1.2,p=.95+l.wr*.006-(con?.33-l.wr*.025:0);if(Math.random()<p)return caught(r,con,false);return miss(L("Dropped!","Perso!"))}
  if(r&&rd<cr*1.8&&Math.random()<.35+l.wr*.045)return caught(r,false,true);
  miss("")}
function miss(txt){ball.drop={vx:(ball.lx-ball.sx)/ball.T*.25,vy:(ball.ly-ball.sy)/ball.T*.25,vz:2,z:1.1,t:0};if(txt)pop(ball.lx,ball.ly,txt,"#ffffff");end("inc",{x:Gm.los})}
function caught(r,con,dive){car=r;r.caught=1;r.catchT=.25;Gm.stt.comp++;SFX.chip();if(con||dive){SFX.crowd(1.2,.07);cheer=Math.max(cheer,1)}
  pop(r.x,r.y,dive?L("Diving catch!","Presa in tuffo!"):con?L("Contested catch!","Presa contesa!"):L("Caught!","Presa!"),"#b8f5a0");
  if(r.x>=100){end("td");return}if(dive){r.down=1;r.fallT=0;r.fdir=1;dustAt(r.x,r.y,8);end("tackle",{x:r.x})}}
// ---------- the end of a play ----------
function end(k,o={}){if(st!=="live")return;st="dead";const g=Gm,c=car;let spot=o.x!=null?o.x:c?c.x+(c.vx>0&&k==="tackle"?.5:0):qb.x;
  if((k==="tackle"||k==="sack"||k==="oob")&&spot<=0)k="safety";
  const gain=k==="inc"?0:Math.round(spot-g.los);res={k,spot,y:o.y!=null?o.y:c?cl(c.y,0,FW):g.by,gain};if(c){if(!c.down&&(k==="tackle"||k==="sack"||k==="safety")){c.down=1;c.fallT=0;c.fdir=c.vx>=0?1:-1}}
  stT=k==="td"?2.6:k==="int"?1.8:1.3;SFX.tone(2600,.16,"sine",.05);SFX.tone(2900,.16,"sine",.03,.03);
  const isP=!!(c&&c.caught);
  if(k!=="inc"&&k!=="int"&&k!=="fum"&&k!=="safety"){const gn=Math.round((k==="td"?100:spot)-g.los);if(isP){g.stt.pass+=gn;g.stt.long=Math.max(g.stt.long,gn)}else if(k!=="sack")g.stt.rush+=gn}
  if(k==="td"){g.stt.td++;cheer=3.2;shake=.4;SFX.crowd(3,.15);SFX.win(2);confetti();msg(L("TOUCHDOWN!","TOUCHDOWN!"),2.6)}
  else if(k==="sack")msg(L(`Sacked! ${gain} yds`,`Sack! ${gain} yd`),1.6);
  else if(k==="inc")msg(L("Incomplete","Incompleto"),1.4);
  else if(k==="int")msg(L("Intercepted!","Intercettato!"),1.8);
  else if(k==="fum"){msg(L("Fumble! They recover","Fumble! Recuperano loro"),1.8);SFX.lose()}
  else if(k==="safety")msg(L("Safety! 2 points to them","Safety! 2 punti a loro"),1.8);
  else{const txt=gain>0?L(`Gain of ${gain}`,`Guadagno di ${gain}`):gain<0?L(`Loss of ${-gain}`,`Perdita di ${-gain}`):L("No gain","Nessun guadagno");msg(k==="oob"?L("Out of bounds · ","Fuori · ")+txt:txt,1.3);if(gain>=20){SFX.crowd(1.6,.09);cheer=Math.max(cheer,1.6)}}}
const late=()=>Gm&&(Gm.q===2||Gm.q===4)&&Gm.clk<=120;
function tick(sec){const g=Gm;if(g.ot||g.xp||g.flag)return;g.clk-=sec;if(g.clk<=0){if(g.q===2||g.q===4){g.clk=0;g.flag=g.q===2?"half":"end"}else{g.q++;g.clk+=QLEN;msg(L(`End of the ${g.q===2?"first":"third"} quarter`,`Fine del ${g.q===2?"primo":"terzo"} quarto`),2)}}}
function resolve(r){const g=Gm;
  if(g.xp){g.xp=false;if(r.k==="td"){g.us+=2;msg(L("Two-point conversion is good!","Trasformazione da due riuscita!"),2)}else msg(L("The two-point try fails.","La trasformazione da due fallisce."),2);return afterScore()}
  tick((r.k==="inc"||r.k==="oob"?1.5:late()?rr(5,9):rr(15,24)));
  if(r.k==="td"){g.us+=6;const v=Math.round(base()*10);payOut(v);pop(cam.x,MID-6,"+"+fmt(v),"#ffe08a",3);snap_();return showPAT()}
  if(r.k==="safety"){g.th+=2;snap_();return endOurDrive(Math.round(rr(32,45)))}
  if(r.k==="int"||r.k==="fum")return endOurDrive(r.spot>=100?20:cl(Math.round(100-r.spot),1,99));
  const ns=r.k==="inc"?g.los:cl(r.spot,1,99.4);
  if(ns>=g.fdl){g.down=1;g.los=ns;g.togo=Math.min(10,100-ns);g.fdl=g.los+g.togo;if(!res||res.k!=="td")setTimeout(()=>{if(open)SFX.tick()},10)}
  else{g.down++;g.togo=g.fdl-ns;g.los=ns;if(g.down>4){msg(L("Turnover on downs","Palla persa sui down"),2);return endOurDrive(cl(Math.round(100-ns),1,99))}}
  if(g.flag)return endOurDrive(25);
  if(r.k!=="inc")g.by=cl(r.y,23.6,29.7);snap_();toPre()}
function payOut(v){earn(v);const f=fbS();f.earned+=v;Gm.pay+=v}
function newDrive(start){const g=Gm;g.los=cl(start,1,99);g.down=1;g.togo=Math.min(10,100-g.los);g.fdl=g.los+g.togo;g.by=MID;g.xp=false;snap_();toPre()}
function afterScore(){snap_();endOurDrive(Math.round(rr(20,30)))}
function endOurDrive(theirStart){const g=Gm;snap_();if(g.ot)return oppDrive(75,L("Overtime","Supplementari"));if(g.flag==="half")return halftime();if(g.flag==="end")return regEnd();oppDrive(theirStart,"")}
// ---------- picking a play ----------
function toPre(){st="pre";setup();const g=Gm,f=fbS(),passes=shuf(PLAYS.filter(p=>!p.run)),runs=shuf(PLAYS.filter(p=>p.run));
  offer=g.togo<=2&&!g.xp?[passes[0],runs[0],runs[1],runs[2]]:g.xp?[passes[0],passes[1],passes[2],runs[0]]:[passes[0],passes[1],runs[0],Math.random()<.5?passes[2]:runs[1]];
  const fd=Math.round(117-g.los),canFG=!g.xp&&(g.down===4||g.ot&&g.down>=3||((g.q===2||g.q===4)&&g.clk<=40))&&fd<=f.lv.k*4.5+44;
  if(g.down===4&&!g.ot&&!g.xp)offer.push({id:"punt",sp:1,n:["Punt","Punt"]});if(canFG)offer.push({id:"fg",sp:1,n:[`Field goal · ${fd} yds`,`Calcio · ${fd} yd`]});
  const box=$("fbPlays");box.innerHTML=offer.map((p,i)=>{const tg=p.id==="punt"?["Give it away, far","Calcia lontano","k"]:p.id==="fg"?["3 points","3 punti","k"]:p.run?["Run","Corsa","r"]:["verts","deep","corners","dpost","fades","pcorner","hail","comebacks"].includes(p.id)?["Long passes","Passaggi lunghi","d"]:["Short passes","Passaggi corti","s"];return`<button class="fbplay${p.sp?" sp":""}" data-i="${i}">${p.sp?`<span class="fbico">${p.id==="punt"?"⤴":"⊓"}</span>`:diagram(p)}<b>${N(p.n)}</b><em class="fbt ${tg[2]}">${L(tg[0],tg[1])}</em><kbd>${i+1}</kbd></button>`}).join("");box.hidden=false;
  cam.tx=g.los+9}
function choose(i){const p=offer[i];if(!p||st!=="pre")return;$("fbPlays").hidden=true;SFX.chip();
  if(p.id==="punt")return doPunt();if(p.id==="fg")return startKick("fg");PLY=p;st="set";stT=.5;msg(L("Hut!","Hut!"),.8)}
function diagram(p){const X=x=>((x+7)*2.85).toFixed(1),Y=y=>(30+(y-MID)*1.05).toFixed(1);const bY=MID;let s=`<svg viewBox="0 0 100 60" aria-hidden="true"><line x1="${X(0)}" y1="4" x2="${X(0)}" y2="56" class="los"/>`;
  for(let i=-2;i<=2;i++)s+=`<rect x="${(+X(-.8))-1.6}" y="${(+Y(bY+i*1.55))-1.6}" width="3.2" height="3.2" class="ol"/>`;
  const pos={w1:[-.6,bY-15.5],sl:[-1.3,bY-8],te:[-1,bY+4.4],w2:[-.6,bY+15],rb:[-4.8,bY+1.9]};s+=`<circle cx="${X(-4.3)}" cy="${Y(bY)}" r="2" class="qb"/>`;
  const path=pts=>`<polyline points="${pts.map(q=>X(q[0])+","+Y(q[1])).join(" ")}" class="rt"/>`;
  if(p.run){const rb=pos.rb;s+=`<circle cx="${X(rb[0])}" cy="${Y(rb[1])}" r="2" class="rc"/>`;
    const RP={1:[rb,[-3.4,bY+.5],[9,bY+.5]],2:[rb,[-4,bY+6.5],[2,bY+11],[11,bY+13]],3:[[-4.3,bY],[1,bY-2],[10,bY-3]],4:[rb,[-3.6,bY-1.4],[-1.5,bY+3],[10,bY+7]],5:[rb,[-3.6,bY+3.5],[3,bY+9.5],[11,bY+11.5]],6:[rb,[-5.6,bY+.6],[9,bY+.6]],7:[[-1.3,bY-8],[-2.4,bY+.3],[3,bY+10],[11,bY+13]]};s+=path(RP[p.run]);
    for(const k of["w1","sl","te","w2"])s+=`<circle cx="${X(pos[k][0])}" cy="${Y(pos[k][1])}" r="1.8" class="rc dim"/>`}
  else for(const k of["w1","sl","te","w2","rb"]){const [x,y]=pos[k],R=RT[p.r[k]];s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="1.9" class="rc"/>`;if(!R)continue;const inn=y<bY-.1?1:-1;
    const w=R.w.map(([dx,dy])=>[x+dx,cl(y+dy*inn,1,FW-1)]);if(!R.s){const a=w.length>1?w[w.length-2]:[x,y],b=w[w.length-1],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;w.push([Math.min(b[0]+dx/d*5,26),cl(b[1]+dy/d*5,-2,FW+2)])}
    s+=path([[x,y],...w])}
  return s+"</svg>"}
// ---------- kicks ----------
function startKick(kind){const g=Gm,l=fbS().lv,d=kind==="pat"?32:Math.round(117-g.los);if(kind==="pat")g.los=85;
  kick={kind,d,kx:g.los-7,ph:Math.random()*6,spd:2.3+d*.032-l.k*.11,w:cl(.3+l.k*.025-(d-30)*.0065,.06,.5),wind:+rr(-.28,.28).toFixed(2),rng:37+l.k*4.5,state:"aim",n:0,k:0};
  kick.kicker=setupKick(kick.kx,false);st="kick";cam.tx=g.los+6;msg(kind==="pat"?L("Extra point: tap or Space when the needle is in the green","Trasformazione: tocca o Spazio quando l'ago è nel verde"):L(`Field goal from ${d} yds: tap or Space in the green`,`Calcio da ${d} yd: tocca o Spazio nel verde`),3)}
function kickNow(){if(st!=="kick"||kick.state!=="aim")return;const off=(kick.n-kick.wind)/kick.w,short=kick.d>kick.rng*rr(.95,1.04);
  kick.good=Math.abs(off)<1&&!short;kick.short=short;kick.off=off;kick.state="fly";kick.k=0;kick.T=1.25+kick.d*.008;
  ball={sx:kick.kx,sy:MID+.6,lx:short?kick.kx+kick.rng:113,ly:cl(MID+.6+off*3.1*(116-kick.kx)/(110-kick.kx),MID-14,MID+14),z:0,x:kick.kx,y:MID,done:false,kick:1,h:short?5:8+kick.d*.11};
  st="kfly";SFX.hoof(1.5);SFX.tone(110,.1,"sine",.12,0,60)}
function doPunt(){const g=Gm,l=fbS().lv,dist=Math.round(rr(37,47)+l.k*1.2),land=g.los+dist;tick(7);setupKick(0,true);const k=pl.find(p=>p.role==="kick");k.x=g.los-13;k.y=MID;
  kick={kind:"punt",state:"fly",k:0,T:2.1,theirs:land>=100?20:cl(Math.round(100-land+rr(0,9)),5,80),dist};
  ball={sx:k.x+.5,sy:MID,lx:Math.min(land,108),ly:MID+rr(-8,8),z:0,x:k.x,y:MID,done:false,kick:1,h:15};st="kfly";SFX.hoof(1.4);msg(L(`Punt, ${dist} yards`,`Punt da ${dist} yard`),2)}
function stepKick(dt){for(const p of pl){p.dvx=0;p.dvy=0}
  if(st==="kick"){kick.ph+=dt*kick.spd;kick.n=Math.sin(kick.ph);integrate(dt);return}
  kick.k+=dt/kick.T;const k=Math.min(1,kick.k);ball.x=lerp(ball.sx,ball.lx,k);ball.y=lerp(ball.sy,ball.ly,k);ball.z=4*ball.h*k*(1-k)+(kick.short?0:k*2);
  for(const p of pl)if(p.team)seek(p,p.x-3,lerp(p.y,MID,.2),.6);integrate(dt);
  if(kick.k>=1&&!kick.done){kick.done=true;stT=1.1;const g=Gm;
    if(kick.kind==="punt"){msg(L("Punt downed","Punt fermato"),1.2)}
    else if(kick.good){msg(L("It's good!","Dentro!"),1.6);SFX.crowd(1.6,.1);cheer=1.6;SFX.win()}
    else{msg(kick.short?L("Short!","Corto!"):kick.off<0?L("Wide left!","Fuori a sinistra!"):L("Wide right!","Fuori a destra!"),1.6);SFX.lose(1)}}
  if(kick.done){stT-=dt;if(stT<=0)kickDone()}}
function kickDone(){const g=Gm,kk=kick;kick=null;ball=null;
  if(kk.kind==="punt")return endOurDrive(kk.theirs);
  if(kk.kind==="pat"){if(kk.good)g.us+=1;return afterScore()}
  tick(5);if(kk.good){g.us+=3;const v=Math.round(base()*4);payOut(v);snap_();return endOurDrive(Math.round(rr(20,30)))}
  endOurDrive(Math.max(20,Math.round(100-(g.los-7))))}
// ---------- the cards between your drives ----------
const ov=()=>$("fbOv");
const spotTxt=(p,their)=>{const v=Math.round(p);if(v===50)return L("at midfield","a centrocampo");return v<50?(their?L(`on their own ${v}`,`sulle loro ${v} yard`):L(`on your own ${v}`,`sulle tue ${v} yard`)):(their?L(`on your ${100-v}`,`sulle tue ${100-v} yard`):L(`on their ${100-v}`,`sulle loro ${100-v} yard`))};
const clockTxt=()=>Gm.ot?L("Overtime","Supplementari"):`Q${Gm.q} · ${Math.floor(Gm.clk/60)}:${String(Math.floor(Gm.clk%60)).padStart(2,"0")}`;
const scoreLine=()=>`<div class="fbscore"><span style="--c:${TEAMS[ME].j}">${ME} <b>${Gm.us}</b></span><i>${clockTxt()}</i><span style="--c:${TEAMS[Gm.opp].j}"><b>${Gm.th}</b> ${Gm.opp}</span></div>`;
function card(html){st="card";$("fbPlays").hidden=true;ov().innerHTML=`<div class="tdcard fbcard">${html}</div>`}
function showPAT(){card(`<span class="fbtag" style="--c:#c99a1c">${L("Touchdown!","Touchdown!")}</span>${scoreLine()}<h2>${L("Go for one or two?","Uno o due punti?")}</h2>
  <div class="fbcalls two"><button class="fbcall" data-pat="1"><b>${L("Kick the extra point","Calcia la trasformazione")}</b><small>${L("1 point, a 32-yard kick","1 punto, calcio da 32 yard")}</small><kbd>1</kbd></button><button class="fbcall" data-pat="2"><b>${L("Go for two","Tenta da due")}</b><small>${L("2 points, one play from the 3","2 punti, un'azione dalle 3 yard")}</small><kbd>2</kbd></button></div>`)}
function pat(n){if(st!=="card"||!Gm)return;ov().innerHTML="";SFX.chip();if(n===1)return startKick("pat");const g=Gm;g.xp=true;g.los=97;g.down=1;g.togo=3;g.fdl=100;g.by=MID;msg(L("Two-point try from the 3","Trasformazione da due dalle 3 yard"),2);toPre()}
function oppDrive(start,why){const g=Gm,T=TEAMS[g.opp];
  card(`<span class="fbtag" style="--c:${T.j}">${why||L("Defence","Difesa")}</span>${scoreLine()}<h2>${L(`The ${N(T.s)} have the ball`,`Palla ai ${N(T.s)}`)}</h2><p class="fbsub">${spotTxt(start,1)}${g.ot?" · "+L("one possession each","un possesso a testa"):""}</p>
  <p class="fbq">${L("Call your defence:","Scegli la difesa:")}</p><div class="fbcalls">${CALLS.map((c,i)=>`<button class="fbcall" data-call="${c.k}"><b>${N(c.n)}</b><small>${N(c.d)}</small><kbd>${i+1}</kbd></button>`).join("")}</div>`);
  g.pend={start}}
function callD(k){const g=Gm;if(st!=="card"||!g||!g.pend)return;const start=g.pend.start;g.pend=null;SFX.chip();
  const remT=g.ot?null:g.clk+(g.q===1||g.q===3?QLEN:0),need=g.ot?g.us-g.th:0,r=drive(g.opp,ME,start,k,remT,need,true,.45+cl((g.us-g.th)/10,0,2)*.5),T=TEAMS[g.opp],my=++tok;
  let pts_=0,pay=0,head="",ours=0;
  if(r.res==="td"){pts_=Math.random()<.95?7:6;r.lines.push(pts_===7?L("Extra point good.","Trasformazione riuscita."):L("Extra point missed!","Trasformazione sbagliata!"))}
  else if(r.res==="fg")pts_=3;else if(r.res==="safety")ours=2;
  if(r.res==="int"||r.res==="fum"){pay=Math.round(base()*4)}
  head=r.res==="td"?L(`${N(T.s)} touchdown`,`Touchdown dei ${N(T.s)}`):r.res==="fg"?L(`${N(T.s)} field goal`,`Calcio dei ${N(T.s)}`):r.res==="int"||r.res==="fum"?L("Turnover! Your ball","Palla rubata! Tocca a te"):r.res==="downs"?L("Stopped on downs!","Fermati sui down!"):r.res==="safety"?L("Safety! 2 points to you","Safety! 2 punti a te"):r.res==="clock"?L("Time runs out","Il tempo scade"):r.res==="fgx"?L("Field goal missed!","Calcio sbagliato!"):L("Forced a punt","Costretti al punt");
  const good=!pts_;
  ov().querySelector(".fbcard").innerHTML=`<span class="fbtag" style="--c:${T.j}">${N(CALLS.find(c=>c.k===k).n)}</span>${scoreLine()}<ol class="fblog" id="fbLog"></ol><div id="fbEnd"></div>`;
  let i=0;const lg=$("fbLog");const step=()=>{if(my!==tok||!open)return;if(i<r.lines.length){const li=document.createElement("li");li.textContent=r.lines[i++];lg.appendChild(li);lg.scrollTop=lg.scrollHeight;SFX.tick();setTimeout(step,i===r.lines.length?420:300);return}
    g.th+=pts_;g.us+=ours;if(pay)payOut(pay);if(!g.ot){const rem=g.clk+(g.q===1||g.q===3?QLEN:0);if(r.t>=rem){g.clk=0;g.flag=g.q<=2?"half":"end"}else{g.clk-=r.t;while(g.clk<=0){g.q++;g.clk+=QLEN}}}
    if(good)SFX.win();else SFX.lose(1);snap_();
    const ourStart=r.res==="td"||r.res==="fg"?Math.round(rr(20,30)):r.res==="punt"?(r.p>=100?20:cl(Math.round(100-r.p),4,60)):r.res==="fgx"?Math.max(20,Math.round(100-(r.p-7))):r.res==="safety"?Math.round(rr(30,42)):r.res==="clock"?25:cl(Math.round(100-r.p),1,99);
    g.next=ourStart;const nx=g.ot?(g.us!==g.th?L("See the result","Vedi il risultato"):L("Next overtime round","Prossimo supplementare")):g.flag==="half"?L("Halftime","Intervallo"):g.flag==="end"?L("Final whistle","Fischio finale"):L(`Your ball ${spotTxt(ourStart,0)}`,`Palla a te ${spotTxt(ourStart,0)}`);
    $("fbEnd").innerHTML=`<h3 class="fbhead ${good?"ok":"bad"}">${head}${pay?` <small>+${fmt(pay)}</small>`:""}</h3>${scoreLine()}<button class="tdbig" id="fbGo">${nx} <small>(${L("Space","Spazio")})</small></button>`;$("fbGo").onclick=afterOpp};
  setTimeout(step,250)}
function afterOpp(){const g=Gm;if(!g||st!=="card")return;ov().innerHTML="";
  if(g.ot){if(g.us!==g.th||(g.ot>=3&&fbS().sea.ph==="reg"))return finishGame();g.ot++;return card(`<span class="fbtag" style="--c:#8a5cf0">${L(`Overtime, round ${g.ot}`,`Supplementari, turno ${g.ot}`)}</span>${scoreLine()}<h2>${L("Still level!","Ancora pari!")}</h2><p class="fbsub">${L("You start on their 25 again.","Ripartite dalle loro 25 yard.")}</p><button class="tdbig" id="fbGo">${L("Play on","Si continua")} <small>(${L("Space","Spazio")})</small></button>`),$("fbGo").onclick=()=>{ov().innerHTML="";newDrive(75)}}
  if(g.flag==="half")return halftime();if(g.flag==="end")return regEnd();newDrive(g.next)}
function halftime(){const g=Gm;card(`<span class="fbtag" style="--c:#3b6fd6">${L("Halftime","Intervallo")}</span>${scoreLine()}<h2>${g.us>g.th?L("Leading at the break","In vantaggio all'intervallo"):g.us<g.th?L("Work to do","C'è da lavorare"):L("All square","Tutto pari")}</h2>
  <dl class="tdres"><dt>${L("Passing","Passaggi")}</dt><dd>${g.stt.comp}/${g.stt.att} · ${g.stt.pass} yds</dd><dt>${L("Rushing","Corse")}</dt><dd>${g.stt.rush} yds</dd><dt>${L("Duecks so far","Dueck finora")}</dt><dd>+${fmt(g.pay)}</dd></dl>
  <p class="fbsub">${L(`The ${N(TEAMS[g.opp].s)} get the ball to start the second half.`,`I ${N(TEAMS[g.opp].s)} ricevono a inizio ripresa.`)}</p><button class="tdbig" id="fbGo">${L("Second half","Secondo tempo")} <small>(${L("Space","Spazio")})</small></button>`);
  $("fbGo").onclick=()=>{ov().innerHTML="";g.q=3;g.clk=QLEN;g.flag="";snap_();oppDrive(Math.round(rr(20,30)),L("Second half","Secondo tempo"))}}
function regEnd(){const g=Gm;g.flag="";if(g.us!==g.th)return finishGame();g.ot=1;g.q=5;snap_();
  card(`<span class="fbtag" style="--c:#8a5cf0">${L("Overtime","Supplementari")}</span>${scoreLine()}<h2>${L("Tied at the end of regulation!","Pari a fine partita!")}</h2><p class="fbsub">${L("One possession each from the 25. You go first.","Un possesso a testa dalle 25 yard. Inizi tu.")}</p><button class="tdbig" id="fbGo">${L("To overtime","Ai supplementari")} <small>(${L("Space","Spazio")})</small></button>`);
  $("fbGo").onclick=()=>{ov().innerHTML="";newDrive(75)}}
// ---------- games, the league and the season ----------
function simRest(){const g=Gm;let rem=g.ot?0:g.clk+(4-g.q)*QLEN,who=1;
  while(rem>30){const A=who?g.opp:ME,B=who?ME:g.opp,r=drive(A,B,Math.round(rr(18,32)),"bal",rem);if(who){g.th+=pts(r);if(r.res==="safety")g.us+=2}else{g.us+=pts(r);if(r.res==="safety")g.th+=2}rem-=Math.max(r.t,40);who^=1}
  while(g.us===g.th){if(Math.random()<.5)g.us+=3;else g.th+=3}g.sim=true}
function finishGame(){const g=Gm,f=fbS(),s=f.sea,w=g.us>g.th,tie=g.us===g.th,ph=s.ph,mult=ph==="semi"?2:ph==="final"?3:1;
  let pay=Math.round(base()*(w?(60+12*(s.yr-1))*mult:tie?25:12)*(g.sim?.5:1)),title=0;
  f.games++;if(w)f.wins++;else if(tie)f.ties++;else f.loss++;if(w)f.best=Math.max(f.best,g.us-g.th);f.tds+=g.stt.td;f.pass+=g.stt.pass;f.rush+=g.stt.rush;f.long=Math.max(f.long,g.stt.long);
  const rec=(a,b,sa,sb)=>{const A=s.tb[a],B=s.tb[b];A[3]+=sa;A[4]+=sb;B[3]+=sb;B[4]+=sa;if(sa>sb){A[0]++;B[1]++}else if(sb>sa){B[0]++;A[1]++}else{A[2]++;B[2]++}};
  s.log.push({o:g.opp,u:g.us,t:g.th,ph,wk:s.wk});if(s.log.length>12)s.log.shift();
  if(ph==="reg"){rec(ME,g.opp,g.us,g.th);for(const [a,b] of s.rd[s.wk])if(a!==ME&&b!==ME){const [x,y]=simGame(a,b);rec(a,b,x,y)}s.wk++;if(s.wk>=7)toPlayoffs()}
  else if(ph==="semi"){const [a,b]=s.po.oth,[x,y]=simGame(a,b),ow=x>y?a:b;s.po.res=[`${a} ${x} – ${y} ${b}`];if(w){s.po.fin=ow;s.ph="final"}else{const [p,q]=simGame(g.opp,ow);s.champ=p>q?g.opp:ow;s.po.res.push(`${g.opp} ${p} – ${q} ${ow}`);s.ph="over"}}
  else if(ph==="final"){s.ph="over";s.champ=w?ME:g.opp;if(w){f.titles++;title=Math.round(base()*250*s.yr)}}
  pay+=title;payOut(pay);f.live=null;const G_=g;Gm=null;st="idle";pl=[];ball=null;car=null;
  if(w){SFX.big();coinRain(title?40:18);cheer=3}else SFX.lose(tie);
  if(!open)return toast(L("La Meta","La Meta"),L(`Simulated: Ducks ${G_.us} – ${G_.th} ${N(TEAMS[G_.opp].s)}. +${fmt(G_.pay)} Duecks.`,`Simulata: Paperi ${G_.us} – ${G_.th} ${N(TEAMS[G_.opp].s)}. +${fmt(G_.pay)} Dueck.`));
  const T=TEAMS[G_.opp];card(`<span class="fbtag" style="--c:${w?"#2f8f4e":tie?"#777":"#8a1f24"}">${title?L("Champions!","Campioni!"):w?L("Victory","Vittoria"):tie?L("A tie","Pareggio"):L("Defeat","Sconfitta")}</span>${G_.sim?`<span class="fbtag" style="--c:#555">${L("simulated","simulata")}</span>`:""}
    <div class="fbscore big"><span style="--c:${TEAMS[ME].j}">${ME} <b>${G_.us}</b></span><i>${L("Final","Finale")}</i><span style="--c:${T.j}"><b>${G_.th}</b> ${G_.opp}</span></div>
    ${title?`<h2>${L("The Golden Dueck Bowl is yours!","Il Golden Dueck Bowl è tuo!")}</h2>`:""}
    <dl class="tdres"><dt>${L("Passing","Passaggi")}</dt><dd>${G_.stt.comp}/${G_.stt.att} · ${G_.stt.pass} yds</dd><dt>${L("Rushing","Corse")}</dt><dd>${G_.stt.rush} yds</dd><dt>${L("Touchdowns","Touchdown")}</dt><dd>${G_.stt.td}</dd><dt>${L("Interceptions thrown","Intercetti subiti")}</dt><dd>${G_.stt.int}</dd>
    ${title?`<dt>${L("Title bonus","Premio titolo")}</dt><dd>+${fmt(title)}</dd>`:""}<dt><b>${L("Duecks earned","Dueck guadagnati")}</b></dt><dd><b>+${fmt(G_.pay)}</b></dd></dl>
    <button class="tdbig" id="fbGo">${L("Continue","Continua")} <small>(${L("Space","Spazio")})</small></button>`);$("fbGo").onclick=()=>matchCard();ui(true)}
function toPlayoffs(){const s=fbS().sea,tb=table(),top=tb.slice(0,4),i=top.indexOf(ME);
  if(i>=0){s.po={semi:top[3-i],oth:top.filter((x,j)=>j!==i&&j!==3-i),seed:i+1,res:[]};s.ph="semi"}
  else{const [a,b]=simGame(top[0],top[3]),[c,d]=simGame(top[1],top[2]),f1=a>b?top[0]:top[3],f2=c>d?top[1]:top[2],[x,y]=simGame(f1,f2);s.champ=x>y?f1:f2;s.po={res:[`${top[0]} ${a} – ${b} ${top[3]}`,`${top[1]} ${c} – ${d} ${top[2]}`,`${f1} ${x} – ${y} ${f2}`]};s.ph="over"}}
function stars(v){const n=Math.round(v);return"★".repeat(Math.min(n,MAXLV))+`<i>${"★".repeat(Math.max(0,MAXLV-n))}</i>`}
function bar(a,b){const p=cl(50+(a-b)*12,8,92);return`<i class="fbbar" style="--p:${p}%"></i>`}
function matchCard(){const f=fbS(),s=f.sea;ov().innerHTML="";Gm=null;
  if(s.ph==="over"){const champ=s.champ,me=champ===ME;card(`<span class="fbtag" style="--c:${me?"#c99a1c":"#555"}">${L(`Season ${s.yr} is over`,`Stagione ${s.yr} finita`)}</span>
    <h2>${me?L("Champions of the league!","Campioni del campionato!"):L(`The ${N(TEAMS[champ].s)} won the title`,`Il titolo va ai ${N(TEAMS[champ].s)}`)}</h2>
    <p class="fbsub">${L(`You finished ${s.tb[ME][0]}–${s.tb[ME][1]} in the league.`,`Hai chiuso il campionato ${s.tb[ME][0]}–${s.tb[ME][1]}.`)}</p>${(s.po&&s.po.res||[]).map(x=>`<p class="fbsub">${x}</p>`).join("")}
    <p class="fbsub">${L("Next season every rival gets stronger. Train your players in the Roster panel.","La prossima stagione ogni rivale sarà più forte. Allena i giocatori nel pannello Rosa.")}</p>
    <button class="tdbig" id="fbGo">${L(`Start season ${s.yr+1}`,`Inizia la stagione ${s.yr+1}`)} <small>(${L("Space","Spazio")})</small></button>`);
    $("fbGo").onclick=()=>{f.yr=s.yr+1;f.sea=newSeason(f.yr);SFX.chip();matchCard();ui(true)};return}
  const o=nextOpp(),T=TEAMS[o],r=s.tb[o],m=s.tb[ME];
  card(`<span class="fbtag" style="--c:${s.ph==="reg"?"#3b6fd6":"#c99a1c"}">${stage()} · ${L(`Season ${s.yr}`,`Stagione ${s.yr}`)}</span>
    <div class="fbvs"><div><i class="fbhelm" style="--j:${TEAMS[ME].j};--h:${TEAMS[ME].h}"></i><b>${N(TEAMS[ME].n)}</b><small>${m[0]}–${m[1]}${m[2]?"–"+m[2]:""}</small></div><em>vs</em><div><i class="fbhelm" style="--j:${T.j};--h:${T.h}"></i><b>${N(T.n)}</b><small>${r[0]}–${r[1]}${r[2]?"–"+r[2]:""}</small></div></div>
    <dl class="fbmatch"><dt>${L("Your offence vs their defence","Il tuo attacco contro la loro difesa")}</dt><dd>${bar(rt(ME,"o"),rt(o,"d"))}</dd><dt>${L("Your defence vs their offence","La tua difesa contro il loro attacco")}</dt><dd>${bar(rt(ME,"d"),rt(o,"o"))}</dd></dl>
    <p class="fbsub">${L(`A win pays about ${fmt(Math.round(base()*(60+12*(s.yr-1))*(s.ph==="semi"?2:s.ph==="final"?3:1)))} Duecks, plus ${fmt(Math.round(base()*10))} a touchdown.`,`Una vittoria paga circa ${fmt(Math.round(base()*(60+12*(s.yr-1))*(s.ph==="semi"?2:s.ph==="final"?3:1)))} Dueck, più ${fmt(Math.round(base()*10))} a touchdown.`)}</p>
    <button class="tdbig" id="fbGo">${L("Kick off","Calcio d'inizio")} <small>(${L("Space","Spazio")})</small></button><button class="fblink" id="fbHow">${L("How to play","Come si gioca")}</button><button class="fblink" id="fbSim">${L("Simulate this game (half pay)","Simula la partita (metà premio)")}</button>`);
  $("fbGo").onclick=()=>f.tut?kickoff():howTo(1);$("fbHow").onclick=()=>howTo(0);$("fbSim").onclick=()=>{newGame(o);simRest();finishGame()};ui(true)}
function howTo(go){const f=fbS();card(`<span class="fbtag" style="--c:#3b6fd6">${L("How to play","Come si gioca")}</span><h2>${L("Score touchdowns","Fai touchdown")}</h2>
  <ol class="fbhow"><li><b>${L("Pick a play","Scegli uno schema")}</b>${L("Three cards appear at the bottom. Short passes are safe, long passes go big, runs keep the ball on the ground.","In basso compaiono tre carte. I passaggi corti sono sicuri, quelli lunghi rendono di più, le corse tengono palla a terra.")}</li>
  <li><b>${L("Tap a receiver to throw","Tocca un ricevitore per lanciare")}</b>${L("Numbers float over your receivers. Green means open: tap him and the ball goes his way. Waiting too long gets you sacked.","Sopra i ricevitori ci sono dei numeri. Verde vuol dire libero: toccalo e la palla va a lui. Se aspetti troppo ti placcano.")}</li>
  <li><b>${L("Run to the end zone","Corri verso la meta")}</b>${L("Whoever has the ball runs right by himself. Hold above or below him to steer around tacklers, tap quickly to dodge.","Chi ha la palla corre da solo verso destra. Tieni premuto sopra o sotto di lui per evitare i placcaggi, tocca rapido per schivare.")}</li>
  <li><b>${L("Gain 10 yards in 4 tries","Guadagna 10 yard in 4 tentativi")}</b>${L("Get past the yellow line and you get 4 fresh tries. Out of tries on 4th down? Kick it: tap when the needle is in the green.","Supera la linea gialla e hai altri 4 tentativi. Al 4° tentativo puoi calciare: tocca quando l'ago è nel verde.")}</li>
  <li><b>${L("Their turn","Il loro turno")}</b>${L("When they have the ball, just pick a defence and watch. Score more than them to win.","Quando la palla è a loro scegli una difesa e guarda. Segna più di loro per vincere.")}</li></ol>
  <button class="tdbig" id="fbGo">${go?L("Kick off","Calcio d'inizio"):L("Got it","Capito")} <small>(${L("Space","Spazio")})</small></button>`);
  $("fbGo").onclick=()=>{f.tut=1;go?kickoff():matchCard()}}
function kickoff(){const o=nextOpp();if(!o)return;ov().innerHTML="";newGame(o);SFX.crowd(2,.1);cheer=1.5;msg(L(`Kick-off against the ${N(TEAMS[o].s)}!`,`Calcio d'inizio contro i ${N(TEAMS[o].s)}!`),2.2);newDrive(Math.round(rr(20,30)))}
// a game left half-played (window closed, page reloaded) is finished by simulation
function settleLive(){const f=fbS(),lv=f.live;if(!lv||Gm)return;f.live=null;const s=f.sea;if(lv.yr!==s.yr||lv.ph!==s.ph||lv.wk!==s.wk||lv.o!==nextOpp())return;
  newGame(lv.o);Object.assign(Gm,{us:lv.us|0,th:lv.th|0,q:cl(lv.q|0,1,5),clk:cl(+lv.clk||0,0,QLEN)});if(Gm.q>4){Gm.q=4;Gm.clk=0}simRest();finishGame()}
// ---------- fx ----------
function pop(x,y,txt,c,life=1.4){pops.push({x,y,z:2.6,txt,c,life,max:life})}
function confetti(){const W=lay.W||800;for(let i=0;i<(PERF?40:110);i++)parts.push({x:rr(0,W),y:rr(-60,-5),vx:rr(-40,40),vy:rr(60,180),r:rr(2,5),a:rr(0,6),va:rr(-8,8),c:pick(["#f2b632","#ffffff","#17306a","#ff6b5a","#4ade80"]),life:rr(2,3.4)})}
// ---------- the loop ----------
function step(dt){t+=dt;for(const p of pl){if(p.down&&p.fallT<1)p.fallT=Math.min(1,p.fallT+dt/.3);if(p.thT>0)p.thT-=dt;if(p.jk>0&&p.gh){p.gh.push([0,0,p.x,p.y]);if(p.gh.length>4)p.gh.shift()}}
  for(const q of dust){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=dt*.6}dust=dust.filter(q=>q.life>0);if(car&&st==="live"&&Math.random()<dt*8)dustAt(car.x-.3,car.y,1);if(cheer>0)cheer=Math.max(0,cheer-dt);if(shake>0)shake=Math.max(0,shake-dt);if(ptr)ptr.held+=dt;
  if(st==="set"){stT-=dt;if(stT<=0)snap()}
  else if(st==="live")stepLive(dt);
  else if(st==="dead"){for(const p of pl){p.dvx=0;p.dvy=0;p.ac=Math.max(p.ac,24)}integrate(dt);if(ball&&ball.drop){const b=ball.drop;b.t+=dt;ball.lx+=b.vx*dt;ball.ly+=b.vy*dt;b.vz-=12*dt;b.z=Math.max(0,b.z+b.vz*dt);if(b.z===0){b.vz=Math.abs(b.vz)*.45;b.vx*=.6;b.vy*=.6}}stT-=dt;if(stT<=0)resolve(res)}
  else if(st==="kick"||st==="kfly")stepKick(dt);
  for(const p of pops){p.life-=dt;p.z+=dt*1.6}pops=pops.filter(p=>p.life>0);
  for(const q of parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt;q.vx*=.99}parts=parts.filter(q=>q.life>0&&q.y<(lay.H||600)+10);
  camStep(dt)}
function camStep(dt,snapTo){let fx,fy=MID;
  if(st==="kfly"&&ball){fx=ball.x+2;fy=ball.y}else if(st==="kick")fx=Gm.los+4;
  else if(ball&&!ball.done){fx=ball.x+3;fy=ball.y}else if(car){fx=car.x+6;fy=car.y}
  else if(Gm&&(st==="live"||st==="dead"))fx=(res&&res.spot!=null&&st==="dead"?res.spot:Gm.los)+(PLY&&!PLY.run?8:7),fy=lerp(MID,qb?qb.y:MID,.3);
  else if(Gm)fx=Gm.los+9,fy=Gm.by;else fx=50;
  const k=snapTo?1:1-Math.exp(-dt*3);cam.x=lerp(cam.x,fx,k);cam.y=lerp(cam.y,lerp(MID,fy,.45),snapTo?1:1-Math.exp(-dt*2.4));
  const hh=(lay.H||400)/2/(cam.s*SQ);cam.y=cl(cam.y,Math.min(MID,hh-7),Math.max(MID,FW+7-hh));const hw=(lay.W||800)/2/cam.s;cam.x=hw>60?50:cl(cam.x,-11.5+hw,111.5-hw)}
// ---------- drawing ----------
const CROWD=["#e8c9a0","#c98b5a","#8a5a3a","#f1d6b8","#5a3b28","#d9a877"],SHIRT=["#f2b632","#17306a","#ffffff","#c8321f","#2768b3","#f2b632","#17306a","#3b3b3b","#e04646","#4ade80"];
// the crowd at night: purple in the shade, orange along the edge that faces the floodlights
const tintN=(c,k,to)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),a=p(c),b=p(to);return"#"+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,"0")).join("")};
const SHIRT_N=[0,1,2].map(k=>SHIRT.map(c=>tintN(c,.42+k*.16,"#1a1140"))),CROWD_N=[0,1,2].map(k=>CROWD.map(c=>tintN(c,.3+k*.17,"#24123f")));
function fans(g,PX,xa,xb,y,rowH,r,seed,s,dim){const sp=.75,i0=Math.floor(xa/sp),i1=Math.ceil(xb/sp),S_=SHIRT_N[dim],C_=CROWD_N[dim],q=Math.min(1,cheer);
  for(let i=i0;i<=i1;i++){const h=hsh(i,r+seed);if(h%9===0)continue;const x=PX(i*sp+(r%2)*.37),bob=cheer>0?-Math.abs(Math.sin(t*11+h%7))*q*rowH*.35:Math.sin(t*1.6+h%9)*rowH*.03,w=rowH*(.34+(h>>>12)%5*.012),hw=rowH*.21,yy=y+bob;
    g.fillStyle=S_[(h>>>4)%S_.length];g.fillRect(x-w,yy+rowH*.44,w*2,rowH*.62);
    if(cheer>0&&h%3===0||h%17===3){g.fillRect(x-w-rowH*.05,yy-rowH*.12,rowH*.15,rowH*.6);g.fillRect(x+w-rowH*.1,yy-rowH*.12,rowH*.15,rowH*.6)}
    g.fillStyle=C_[(h>>>8)%C_.length];g.fillRect(x-hw,yy+rowH*.05,hw*2,rowH*.42);
    g.fillStyle=(h>>>16)%4?"#1a0f1e":"#c8321f";g.fillRect(x-hw,yy,hw*2,rowH*.15);
    g.fillStyle=dim<2?"#ff9a3c":"#a8562c";g.fillRect(x+hw-rowH*.06,yy+rowH*.05,rowH*.07,rowH*.38);g.fillRect(x+w-rowH*.07,yy+rowH*.46,rowH*.08,rowH*.5);
    // phone cameras going off
    if((h+Math.floor(t*7))%(cheer>0?170:900)===0){g.fillStyle="#fff";g.fillRect(x-rowH*.16,yy-rowH*.02,rowH*.32,rowH*.32);g.fillStyle="rgba(255,255,255,.35)";g.fillRect(x-rowH*.5,yy-rowH*.36,rowH,rowH)}}}
const hsh=(i,r)=>{let h=(i*73856093)^(r*19349663);h=(h^(h>>>13))*1274126177;return(h^(h>>>16))>>>0};
function scene(g,W,H,dpr,hud){const s=cam.s,sx=shake>0?(Math.random()-.5)*shake*14:0,sy=shake>0?(Math.random()-.5)*shake*10:0,X0=W/2-cam.x*s+sx,Y0=H/2-cam.y*s*SQ+sy;
  const PX=x=>X0+x*s,PY=(y,z=0)=>Y0+(y*SQ-z*.85)*s,opp=Gm?Gm.opp:"NAP";
  g.setTransform(dpr,0,0,dpr,0,0);const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#0a0720");sky.addColorStop(1,"#1a1036");g.fillStyle=sky;g.fillRect(0,0,W,H);
  const xa=cam.x-W/2/s-3,xb=cam.x+W/2/s+3;
  // far stands, rising away from the field
  const yb=PY(-5.2),rowH=Math.max(3,s*.62);g.fillStyle="#120c28";g.fillRect(0,0,W,yb);
  for(let r=0;r<30;r++){const y=yb-(r+1)*rowH;if(y<-rowH)break;g.fillStyle=r%2?"#150e2e":"#1a1238";g.fillRect(0,y,W,rowH);fans(g,PX,xa,xb,y,rowH,r,0,s,r<3?0:r<7?1:2)}
  // stadium lights glow
  for(let i=Math.floor(xa/40);i<=Math.ceil(xb/40);i++){const x=PX(i*40+5),gr=g.createRadialGradient(x,-10,0,x,-10,s*14);gr.addColorStop(0,"rgba(255,214,140,.75)");gr.addColorStop(.35,"rgba(255,150,60,.25)");gr.addColorStop(1,"rgba(255,120,40,0)");g.fillStyle=gr;g.fillRect(x-s*14,-10,s*28,s*14)}
  // near stands
  const yn=PY(FW+6.5);if(yn<H){g.fillStyle="#0e0922";g.fillRect(0,yn,W,H-yn);for(let r=0;r<20;r++){const y=yn+r*rowH*1.1+rowH*.3;if(y>H)break;fans(g,PX,xa,xb,y,rowH,r,50,s,Math.min(2,r))}}
  // the field, drawn in yards
  g.setTransform(dpr*s,0,0,dpr*s*SQ,dpr*X0,dpr*Y0);
  g.fillStyle="#1b5a48";g.fillRect(xa,-5.2,xb-xa,FW+11.7);
  for(let x=Math.floor(Math.max(xa,0)/5)*5;x<Math.min(xb,100);x+=5){g.fillStyle=(x/5)%2?"#33975c":"#288250";g.fillRect(x,0,5,FW)}
  for(let x=Math.floor(xa);x<xb;x++){if(x<0||x>=100)continue;g.fillStyle=(x%2)?"rgba(255,255,255,.018)":"rgba(0,0,0,.025)";g.fillRect(x,0,1,FW)}
  const ez=(x0,c)=>{g.fillStyle=c;g.fillRect(x0,0,10,FW);g.fillStyle="rgba(255,255,255,.06)";for(let y=0;y<FW;y+=4)g.fillRect(x0,y,10,2)};ez(-10,TEAMS[ME].j);ez(100,TEAMS[opp].j);
  g.strokeStyle="rgba(255,255,255,.92)";g.lineWidth=.22;g.beginPath();for(let x=Math.ceil(Math.max(xa,0)/5)*5;x<=Math.min(xb,100);x+=5){g.moveTo(x,0);g.lineTo(x,FW)}g.stroke();
  g.lineWidth=.12;g.beginPath();for(let x=Math.ceil(Math.max(xa,1));x<Math.min(xb,100);x++){if(x%5===0)continue;for(const y of[.4,FW-1.1,23.36,29.36]){g.moveTo(x,y);g.lineTo(x,y+.7)}}g.stroke();
  g.lineWidth=.6;g.strokeRect(-10,0,120,FW);g.lineWidth=.35;g.beginPath();g.moveTo(0,0);g.lineTo(0,FW);g.moveTo(100,0);g.lineTo(100,FW);g.stroke();
  g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.ellipse(50,MID,6.5,6.5,0,0,Math.PI*2);g.fill();g.strokeStyle="rgba(242,182,50,.7)";g.lineWidth=.3;g.stroke();
  if(Gm&&(st==="pre"||st==="set"||st==="live"||st==="dead")){g.fillStyle="rgba(90,170,255,.85)";g.fillRect(Gm.los-.15,0,.3,FW);if(Gm.fdl<100&&!Gm.xp){g.fillStyle="rgba(255,214,64,.9)";g.fillRect(Gm.fdl-.15,0,.3,FW)}}
  // painted words
  const wt=(txt,x,y,size,rot,col,font="900")=>{g.setTransform(dpr*s/10,0,0,dpr*s*SQ/10,dpr*PX(x),dpr*PY(y));if(rot)g.rotate(rot);g.fillStyle=col;g.font=`${font} ${Math.round(size*10)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(txt,0,0)};
  for(let x=10;x<=90;x+=10){if(x<xa-3||x>xb+3)continue;const n=String(x<=50?x:100-x);wt(n,x,8,2.3,0,"rgba(255,255,255,.85)");wt(n,x,FW-8,2.3,Math.PI,"rgba(255,255,255,.85)")}
  if(xa<0)wt(N(TEAMS[ME].s).toUpperCase(),-5,MID,5,-Math.PI/2,TEAMS[ME].h);if(xb>100)wt(N(TEAMS[opp].s).toUpperCase(),105,MID,5,Math.PI/2,TEAMS[opp].h);
  if(xa<56&&xb>44){wt("LA META",50,MID-.4,2.4,0,"rgba(242,182,50,.85)");wt("DUECK LEAGUE",50,MID+2.2,1,0,"rgba(255,255,255,.7)","700")}
  g.setTransform(dpr,0,0,dpr,0,0);
  // ad boards along the far sideline
  const bt=PY(-4.6,1.1),bb=PY(-4.6);g.fillStyle="#080514";g.fillRect(0,bt,W,bb-bt);
  for(let i=Math.floor(xa/12);i<=Math.ceil(xb/12);i++){const x=PX(i*12),w=12*s-4;g.fillStyle=i%3===0?"#17306a":i%3===1?"#1d2a44":"#7a1f24";g.fillRect(x+2,bt+2,w,bb-bt-4);g.fillStyle=i%3===2?"#ffe08a":"#f2b632";g.font=`800 ${Math.max(8,Math.round((bb-bt)*.5))}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(i%3===0?"DUECK CLICKER":i%3===1?"LA META":"CASINÒ",x+2+w/2,(bt+bb)/2)}
  // floodlights: warm pools on the turf, violet shade between them, a sheen where the grass is wet
  {const y0=PY(-4.6),y1=PY(FW+6.5);g.save();g.globalCompositeOperation="multiply";g.fillStyle="#a295dc";g.fillRect(0,y0,W,y1-y0);g.globalCompositeOperation="lighter";
    for(let i=Math.floor(xa/40)-1;i<=Math.ceil(xb/40);i++)for(const[k,yy,c]of[[5,FW*.2,"255,170,80"],[25,FW*.78,"255,130,50"]]){const x=PX(i*40+k),y=PY(yy),r=s*22;g.save();g.translate(x,y);g.scale(1,.55);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${c},.42)`);q.addColorStop(.5,`rgba(${c},.16)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(-r,-r,r*2,r*2);g.restore()}
    // light standing in the air under each tower
    for(let i=Math.floor(xa/40)-1;i<=Math.ceil(xb/40);i++){const x=PX(i*40+5),q=g.createLinearGradient(0,0,0,PY(FW*.45));q.addColorStop(0,"rgba(255,200,120,.2)");q.addColorStop(1,"rgba(255,160,80,0)");g.fillStyle=q;g.beginPath();g.moveTo(x-s*1.5,-4);g.lineTo(x+s*1.5,-4);g.lineTo(x+s*13,PY(FW*.45));g.lineTo(x-s*13,PY(FW*.45));g.fill()}
    g.restore()}
  // the players' long shadows, one from each tower
  for(const p of pl){const X=PX(p.x),Y=PY(p.y);g.fillStyle="rgba(8,4,30,.42)";for(const[dx,dy]of[[-1.5,.5],[.9,.42]]){g.beginPath();g.moveTo(X-s*.3,Y);g.lineTo(X+s*.3,Y);g.lineTo(X+dx*s+s*.16,Y+dy*s);g.lineTo(X+dx*s-s*.16,Y+dy*s);g.fill()}}
  for(const q of dust){g.globalAlpha=Math.min(1,q.life/q.max)*.5;g.fillStyle="#d9caa0";g.beginPath();g.ellipse(PX(q.x),PY(q.y),q.r*s,q.r*s*SQ,0,0,Math.PI*2);g.fill()}g.globalAlpha=1;
  const g0=g,ik=INK.layer(g);if(ik)g=ik;
  // things that stand up, sorted by depth
  const L_=[];for(const p of pl)L_.push([p.y,()=>drawP(g,p,PX(p.x),PY(p.y),s)]);for(const p of bench)if(p.x>xa&&p.x<xb)L_.push([p.y,()=>drawP(g,p,PX(p.x),PY(p.y),s)]);
  for(const [px,py] of[[0,0],[0,FW],[100,0],[100,FW],[-10,0],[-10,FW],[110,0],[110,FW]])if(px>xa-2&&px<xb+2)L_.push([py,()=>{const x=PX(px),y=PY(py);g.fillStyle="#ff7a1a";g.fillRect(x-s*.13,y-s*.75,s*.26,s*.75);g.fillStyle="rgba(255,255,255,.35)";g.fillRect(x-s*.13,y-s*.75,s*.08,s*.75)}]);
  for(const gx of[-10.3,110.3])if(gx>xa-4&&gx<xb+4)L_.push([MID,()=>posts(g,PX,PY,s,gx)]);
  if(ball&&!(car&&ball.done&&!ball.drop))L_.push([ball.drop?ball.ly:ball.y,()=>drawBall(g,PX,PY,s)]);
  L_.sort((a,b)=>a[0]-b[0]);for(const q of L_)q[1]();
  if(ik){g=g0;INK.show(g,"rimlight",ik,{t,still:!hud})}
  // routes before and just after the snap
  if(Gm&&PLY&&!PLY.run&&(st==="set"||st==="live"&&pt<1.2&&!thrown)){const a=st==="set"?.55:.55*(1-pt/1.2);g.setLineDash([s*.5,s*.4]);g.lineWidth=Math.max(1.5,s*.12);g.strokeStyle=`rgba(255,240,180,${a})`;
    for(const p of pl){if(!p.key||!PLY.r[p.id]||!RT[PLY.r[p.id]])continue;const R=RT[PLY.r[p.id]],inn=p.sy<Gm.by-.1?1:-1;g.beginPath();g.moveTo(PX(p.sx),PY(p.sy));for(const [dx,dy] of R.w)g.lineTo(PX(p.sx+dx),PY(cl(p.sy+dy*inn,1,FW-1)));g.stroke()}g.setLineDash([])}
  // badges over receivers while you can throw
  if(st==="live"&&!thrown&&!PLY.run&&(!car||car===qb&&qb.x<Gm.los)){for(const p of pl){if(!p.key)continue;let sep=99;for(const d of pl)if(d.team&&d.role!=="dl")sep=Math.min(sep,dst(d,p));
    const x=PX(p.x),y=PY(p.y,2.6),r=Math.max(10,s*.44);if(sep>2.4){g.font=`900 ${Math.round(r*.9)}px 'DM Sans',sans-serif`;g.textAlign="center";g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(L("OPEN","LIBERO"),x,y-r*1.7);g.fillStyle="#7dffa6";g.fillText(L("OPEN","LIBERO"),x,y-r*1.7)}g.fillStyle=sep>2.4?"#3ccf6e":sep>1.2?"#f0c040":"#ef5a4a";g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.lineWidth=2;g.strokeStyle="rgba(0,0,0,.45)";g.stroke();
    g.fillStyle="#101820";g.font=`800 ${Math.round(r*1.25)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(p.key,x,y+1)}}
  // aiming
  if(st==="live"&&ptr&&ptr.mode==="aim"&&ptr.moved){const a=aimPt();if(a){const h=.45+a.d*.085;g.fillStyle="rgba(255,255,255,.85)";for(let i=1;i<=22;i++){const k=i/22,z=lerp(2.1,1.1,k)+4*h*k*(1-k);g.beginPath();g.arc(PX(lerp(qb.x,a.x,k)),PY(lerp(qb.y,a.y,k),z),Math.max(1.5,s*.07),0,Math.PI*2);g.fill()}
    g.strokeStyle="#ffe08a";g.lineWidth=2.5;g.beginPath();g.ellipse(PX(a.x),PY(a.y),s*1.3,s*1.3*SQ,0,0,Math.PI*2);g.stroke();g.beginPath();g.ellipse(PX(a.x),PY(a.y),s*.35,s*.35*SQ,0,0,Math.PI*2);g.fillStyle="#ffe08a";g.fill()}}
  // floating words
  g.textAlign="center";g.textBaseline="middle";for(const p of pops){const a=Math.min(1,p.life/.4),sz=Math.max(12,Math.round(s*.85));g.globalAlpha=a;g.font=`900 ${sz}px 'DM Sans',sans-serif`;g.lineWidth=4;g.strokeStyle="rgba(8,12,24,.75)";const x=PX(p.x),y=PY(p.y,p.z);g.strokeText(p.txt,x,y);g.fillStyle=p.c;g.fillText(p.txt,x,y)}g.globalAlpha=1;
  for(const q of parts){g.save();g.translate(q.x,q.y);g.rotate(q.a);g.fillStyle=q.c;g.fillRect(-q.r,-q.r*.4,q.r*2,q.r*.8);g.restore()}
  if(hud)drawHud(g,W,H)}
const SKIN=["#f1c9a5","#c98e62","#8d5a3b","#e0ac7e","#5c3a24","#b97a50"];
function shade(c,k){const n=parseInt(c.slice(1),16);let r=n>>16,g_=n>>8&255,b=n&255;const f=v=>Math.round(k>0?v+(255-v)*k:v*(1+k));return`rgb(${f(r)},${f(g_)},${f(b)})`}
function drawP(g,p,X,Y,u){const T=p.team?TEAMS[Gm?Gm.opp:p.tm||"NAP"]:TEAMS[ME],jer=T.j,hel=T.h,sp=Math.hypot(p.vx,p.vy),f=p.face||1,big=p.role==="ol"||p.role==="dl",w=big?1.16:1;
  const pant=p.team?"#ece6d8":hel,sock=jer,skin=SKIN[(p.num*7)%SKIN.length],line=Math.max(1,u*.05);
  const fall=p.down?(p.fallT==null?1:p.fallT):0,runk=fall?0:cl(sp/5.5,0,1),cel=st==="dead"&&res&&res.k==="td"&&p===car;
  g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(X+fall*u*.5*(p.fdir||f),Y,u*(.42+fall*.5)*w,u*.17,0,0,Math.PI*2);g.fill();
  if(p===car&&!p.down&&st==="live"){g.strokeStyle="rgba(255,224,138,.95)";g.lineWidth=Math.max(1.5,u*.08);g.beginPath();g.ellipse(X,Y,u*.66,u*.27,0,0,Math.PI*2);g.stroke()}
  // ghosts trailing a juke
  if(p.jk>0&&p.gh)for(let i=0;i<p.gh.length;i++){const q=p.gh[i];g.globalAlpha=.2*(i+1)/p.gh.length;body(X+(q[2]-p.x)*u,Y+(q[3]-p.y)*u*SQ,0);}g.globalAlpha=1;
  body(X,Y,1);
  function body(X,Y,full){g.save();g.translate(X,Y);
    let rot=0;if(fall)rot=fall*Math.PI/2*(p.fdir||f);else if(p.jk>0)rot=Math.sin(p.jk/.36*Math.PI)*.32*(p.jdir||1)*-f*f;else if(p.team&&p.stun>0)rot=Math.sin(t*22)*.14;else rot=runk*.2*f;
    g.rotate(rot);if(fall)g.translate(0,-u*.18*fall);
    const by=cel?-Math.abs(Math.sin(t*8))*u*.55:-Math.abs(Math.sin(p.ph))*u*.07*runk+(big&&(st==="pre"||st==="set")?u*.14:0)+(p.role==="hold"?u*.3:0);
    // legs: the far one first, a bit darker
    for(const i of[1,0]){const a=p.ph+i*Math.PI,hx=(i?-.08:.08)*u*w,hy=-u*.62+by,th=-Math.sin(a)*(Math.sin(a)<0?.95:.6)*runk,kn=Math.max(0,-Math.cos(a))*1.6*runk+(big&&(st==="pre"||st==="set")?.5:0);
      const kx=hx+Math.sin(th)*u*.31*f,ky=hy+Math.cos(th)*u*.31,sx=kx+Math.sin(th-kn)*u*.31*f,sy=Math.min(ky+Math.cos(th-kn)*u*.31,0);
      g.lineCap="round";g.lineWidth=u*.21*w;g.strokeStyle=i?shade(pant,-.25):pant;g.beginPath();g.moveTo(hx,hy);g.lineTo(kx,ky);g.stroke();
      g.lineWidth=u*.15*w;g.strokeStyle=i?shade(sock,-.3):sock;g.beginPath();g.moveTo(kx,ky);g.lineTo(sx,sy);g.stroke();
      g.fillStyle="#141414";g.beginPath();g.ellipse(sx+u*.07*f,sy,u*.13,u*.07,0,0,Math.PI*2);g.fill()}
    // arms: pump while running, reach up for a catch, cradle the ball, throw
    const catching=ball&&!ball.done&&p===ball.tg&&ball.k>.5,throwing=p.thT>0;
    const arm=(side,a1,a2,back)=>{const sx=side*u*.12*w,sy=-u*1.12+by,ex=sx+Math.sin(a1)*u*.3*f,ey=sy+Math.cos(a1)*u*.3,hx=ex+Math.sin(a2)*u*.27*f,hy=ey+Math.cos(a2)*u*.27;
      g.lineCap="round";g.lineWidth=u*.15*w;g.strokeStyle=back?shade(jer,-.3):jer;g.beginPath();g.moveTo(sx,sy);g.lineTo(ex,ey);g.stroke();g.lineWidth=u*.12;g.strokeStyle=back?shade(skin,-.2):skin;g.beginPath();g.moveTo(ex,ey);g.lineTo(hx,hy);g.stroke();return[hx,hy]};
    const sw=-Math.sin(p.ph)*runk;let hand=null;
    if(cel){arm(-f,Math.PI*.95,Math.PI*1.05,1);arm(f,-Math.PI*.95+Math.PI*2,Math.PI*.95,0)}
    else if(catching){arm(-f,Math.PI*.85,Math.PI*.9,1);hand=arm(f,Math.PI*.8,Math.PI*.85,0)}
    else if(throwing){const k=1-p.thT/.3;arm(-f,.6,1.2,1);arm(f,Math.PI*(1.1-k*.8),Math.PI*(1.2-k*.9),0)}
    else{arm(-f,sw*1.1,sw*1.1+1.4*runk+.25,1);if(p===car&&!fall)hand=arm(f,-.25,2.1,0);else arm(f,-sw*1.1,-sw*1.1+1.4*runk+.25,0)}
    // torso with pads
    const tw=u*.31*w,top=-u*1.3+by,wa=-u*.6+by;const gr=g.createLinearGradient(0,top,0,wa);gr.addColorStop(0,shade(jer,.18));gr.addColorStop(1,shade(jer,-.15));
    g.fillStyle=gr;g.beginPath();g.moveTo(-tw*.95*f,top+u*.04);g.quadraticCurveTo(tw*.2*f,top-u*.1,tw*1.15*f,top+u*.08);g.quadraticCurveTo(tw*1.05*f,(top+wa)/2,tw*.7*f,wa);g.lineTo(-tw*.75*f,wa);g.quadraticCurveTo(-tw*.95*f,(top+wa)/2,-tw*.95*f,top+u*.04);g.closePath();g.fill();
    if(full){g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=line;g.stroke()}
    g.fillStyle=hel;g.fillRect(-tw*.75,wa-u*.06,tw*1.45,u*.06);
    if(u>9&&full&&!fall){g.fillStyle=p.team?"#fff":hel;g.font=`800 ${Math.round(u*.3)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(p.num,tw*.12*f,(top+wa)/2+u*.03)}
    // the ball, tucked or in a raised hand
    if((p===car&&!(st==="dead"&&res&&res.k==="td"&&false))||(p===qb&&!thrown&&!car&&st!=="pre"&&PLY&&!PLY.run)){const bx=p===car&&hand?hand[0]-u*.05*f:u*.28*f,by2=p===car&&hand?hand[1]-u*.04:-u*1.25+by;
      g.fillStyle="#7a4320";g.beginPath();g.ellipse(bx,by2,u*.2,u*.12,-.45*f,0,Math.PI*2);g.fill();g.strokeStyle="#fff";g.lineWidth=Math.max(1,u*.03);g.beginPath();g.moveTo(bx-u*.06*f,by2-u*.02);g.lineTo(bx+u*.06*f,by2+u*.01);g.stroke()}
    // helmet
    const hx=u*.04*f,hy=-u*1.5+by,hr=u*.29;const hg=g.createRadialGradient(hx-hr*.35*f,hy-hr*.4,hr*.1,hx,hy,hr);hg.addColorStop(0,shade(hel,.45));hg.addColorStop(.6,hel);hg.addColorStop(1,shade(hel,-.3));
    g.fillStyle=hg;g.beginPath();g.arc(hx,hy,hr,0,Math.PI*2);g.fill();if(full){g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=line;g.stroke()}
    g.strokeStyle=jer;g.lineWidth=u*.07;g.beginPath();g.arc(hx,hy,hr*.78,-Math.PI*.95,-Math.PI*.05);g.stroke();
    g.fillStyle=skin;g.beginPath();g.ellipse(hx+hr*.55*f,hy+hr*.15,hr*.32,hr*.42,0,0,Math.PI*2);g.fill();
    g.strokeStyle="#9aa3ab";g.lineWidth=Math.max(1,u*.05);g.beginPath();g.moveTo(hx+hr*.55*f,hy-hr*.1);g.lineTo(hx+hr*1.12*f,hy-hr*.05);g.moveTo(hx+hr*.5*f,hy+hr*.35);g.lineTo(hx+hr*1.08*f,hy+hr*.38);g.moveTo(hx+hr*1.1*f,hy-hr*.1);g.lineTo(hx+hr*1.06*f,hy+hr*.45);g.stroke();
    g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.arc(hx-hr*.05*f,hy+hr*.12,hr*.12,0,Math.PI*2);g.fill();
    g.restore()}}
function posts(g,PX,PY,s,x){g.strokeStyle="#ffd43b";g.lineCap="round";g.lineWidth=Math.max(2,s*.22);const y=MID;g.beginPath();g.moveTo(PX(x),PY(y,0));g.lineTo(PX(x),PY(y,3.33));g.moveTo(PX(x),PY(y-3.08,3.33));g.lineTo(PX(x),PY(y+3.08,3.33));
  g.moveTo(PX(x),PY(y-3.08,3.33));g.lineTo(PX(x),PY(y-3.08,11));g.moveTo(PX(x),PY(y+3.08,3.33));g.lineTo(PX(x),PY(y+3.08,11));g.stroke();g.lineCap="butt";g.fillStyle="#c62828";g.fillRect(PX(x)-s*.08,PY(y-3.08,11)-s*.6,s*.16,s*.6);g.fillRect(PX(x)-s*.08,PY(y+3.08,11)-s*.6,s*.16,s*.6)}
function drawBall(g,PX,PY,s){const b=ball,bx=b.drop?b.lx:b.x,by=b.drop?b.ly:b.y,bz=b.drop?b.drop.z:b.z;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(PX(bx),PY(by),s*.22,s*.09,0,0,Math.PI*2);g.fill();
  const X=PX(bx),Y=PY(by,bz),ang=b.drop?t*9:Math.atan2((b.ly-b.sy)*SQ,b.lx-b.sx),spin=.55+.45*Math.abs(Math.sin(t*(b.kick?14:22)));g.save();g.translate(X,Y);g.rotate(ang);g.fillStyle="#7a4320";g.beginPath();g.ellipse(0,0,s*.26,s*.15*spin,0,0,Math.PI*2);g.fill();
  g.strokeStyle="#fff";g.lineWidth=Math.max(1,s*.035);g.beginPath();g.moveTo(-s*.08,0);g.lineTo(s*.08,0);g.stroke();g.restore()}
function drawHud(g,W,H){const sc=cl(W/900,.62,1.15);g.setTransform(lay.dpr||1,0,0,lay.dpr||1,0,0);
  const out=(txt,x,y,font,col)=>{g.font=font;g.lineWidth=4;g.strokeStyle="rgba(8,12,24,.7)";g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y)};
  if(Gm){const bw=340*sc,bh=40*sc,bx=W/2-bw/2,by=10*sc;g.fillStyle="rgba(8,12,22,.86)";g.beginPath();g.roundRect(bx,by,bw,bh,8*sc);g.fill();
    const chip=(x,id,sc_,right)=>{const T=TEAMS[id];g.fillStyle=T.j;g.beginPath();g.roundRect(x,by+5*sc,74*sc,bh-10*sc,5*sc);g.fill();g.fillStyle=T.h;g.fillRect(right?x+70*sc:x,by+5*sc,4*sc,bh-10*sc);
      g.fillStyle="#fff";g.font=`800 ${Math.round(14*sc)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(id,x+37*sc,by+bh/2+1);g.font=`800 ${Math.round(22*sc)}px 'DM Sans',sans-serif`;g.fillText(sc_,right?x-24*sc:x+100*sc,by+bh/2+1)};
    chip(bx+6*sc,ME,Gm.us,0);chip(bx+bw-80*sc,Gm.opp,Gm.th,1);g.fillStyle="#ffe08a";g.font=`700 ${Math.round(14*sc)}px 'DM Sans',sans-serif`;g.textAlign="center";g.fillText(clockTxt(),W/2,by+bh/2+1);
    if(st==="pre"||st==="set"||st==="live"||st==="dead"){const g_=Gm,dd=g_.xp?L("Two-point try","Trasformazione da due"):`${ORD(g_.down)} & ${g_.fdl>=100?"goal":Math.max(1,Math.round(g_.togo))} · ${spotTxt(g_.los,0)}`;g.font=`700 ${Math.round(13*sc)}px 'DM Sans',sans-serif`;
      const tw=g.measureText(dd).width+20*sc;g.fillStyle="rgba(8,12,22,.75)";g.beginPath();g.roundRect(W/2-tw/2,by+bh+5*sc,tw,22*sc,6*sc);g.fill();g.fillStyle="#fff";g.fillText(dd,W/2,by+bh+16.5*sc)}}
  g.textBaseline="alphabetic";
  if(st==="live"&&!thrown&&PLY&&!PLY.run&&!car&&Gm&&fbS().games<3){g.textAlign="center";g.globalAlpha=.8+Math.sin(t*5)*.2;out(L("TAP A RECEIVER TO THROW · green = open, red = covered","TOCCA UN RICEVITORE PER LANCIARE · verde = libero, rosso = marcato"),W/2,H-62*sc,`900 ${Math.round(17*sc)}px 'DM Sans',sans-serif`,"#ffffff");out(L("or tap anywhere else to run with the quarterback","o tocca altrove per correre col quarterback"),W/2,H-40*sc,`700 ${Math.round(13*sc)}px 'DM Sans',sans-serif`,"#e8f0ff");g.globalAlpha=1}
  if(st==="live"&&car&&fbS().games<3){g.textAlign="center";out(L("RUN! Hold above or below the runner to steer","CORRI! Tieni premuto sopra o sotto per sterzare"),W/2,H-62*sc,`900 ${Math.round(17*sc)}px 'DM Sans',sans-serif`,"#ffffff");out(L("quick tap (or Space) to dodge a tackler","tocco rapido (o Spazio) per schivare"),W/2,H-40*sc,`700 ${Math.round(13*sc)}px 'DM Sans',sans-serif`,"#e8f0ff")}
  if(st==="kick"&&kick){const bw=Math.min(W*.7,380*sc),bx=W/2-bw/2,by=H-70*sc,bh=18*sc,X=v=>bx+(v+1)/2*bw;g.fillStyle="rgba(8,12,22,.85)";g.beginPath();g.roundRect(bx-8,by-30*sc,bw+16,bh+44*sc,8);g.fill();
    g.fillStyle="#7a1f24";g.fillRect(bx,by,bw,bh);g.fillStyle="#3ccf6e";g.fillRect(X(kick.wind-kick.w),by,X(kick.wind+kick.w)-X(kick.wind-kick.w),bh);g.fillStyle="rgba(255,255,255,.7)";g.fillRect(X(kick.wind)-1,by,2,bh);
    g.fillStyle="#fff";g.fillRect(X(kick.n)-2.5,by-6*sc,5,bh+12*sc);g.textAlign="center";g.font=`700 ${Math.round(13*sc)}px 'DM Sans',sans-serif`;g.fillStyle="#fff";
    const wtxt=Math.abs(kick.wind)<.05?L("No wind","Niente vento"):(kick.wind<0?"← ":"")+L(`Wind ${Math.round(Math.abs(kick.wind)*30)} km/h`,`Vento ${Math.round(Math.abs(kick.wind)*30)} km/h`)+(kick.wind>0?" →":"");
    g.fillText(`${kick.d} yds · ${L("range","gittata")} ${Math.round(kick.rng)} · ${wtxt}`,W/2,by-12*sc);if(kick.d>kick.rng){g.fillStyle="#ffb4a8";g.fillText(L("Out of range: it will likely fall short","Troppo lontano: probabilmente corto"),W/2,by+bh+14*sc)}}}
function render(){const g=cv.getContext("2d"),{W,H,dpr}=lay;if(!W)return;scene(g,W,H,dpr,1)}
function layout(F){const f=F&&F.film?F:$("fbField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);lay={W,H,dpr};
  cam.s=Math.min(Math.max(W/(W<600?36:47),H/(FW*SQ+16)),H/(30*SQ))}
function frame(now){raf=0;if(!open)return;const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;for(let i=0;i<SPD;i++)step(dt);
  if(msgT>0){msgT-=dt;if(msgT<=0)$("fbMsg").classList.add("fade")}render();uiT-=dt;if(uiT<=0){uiT=.3;ui()}raf=requestAnimationFrame(frame)}
function msg(s,sec){const m=$("fbMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
// ---------- side panel ----------
let shopKey="";
function ui(force){const f=fbS(),s=f.sea;$("fbCash").textContent=fmt(S.d);$("fbTitles").textContent=nf(f.titles);$("fbWL").textContent=`${s.tb[ME][0]}–${s.tb[ME][1]}`;
  $("fbGame").innerHTML=Gm?`<dt>${L("Score","Punteggio")}</dt><dd>${Gm.us} – ${Gm.th}</dd><dt>${L("Passing","Passaggi")}</dt><dd>${Gm.stt.comp}/${Gm.stt.att} · ${Gm.stt.pass} yds</dd><dt>${L("Rushing","Corse")}</dt><dd>${Gm.stt.rush} yds</dd><dt>${L("Touchdowns","Touchdown")}</dt><dd>${Gm.stt.td}</dd><dt>${L("Duecks this game","Dueck in partita")}</dt><dd>+${fmt(Gm.pay)}</dd>`:`<dt>${stage()}</dt><dd>${nextOpp()||"—"}</dd>`;
  const tb=table(),k2=[tb.join(),IDS.map(i=>s.tb[i].join()).join(),s.ph,LANG].join("|");
  if(k2!==ui.k2||force){ui.k2=k2;$("fbSeaS").textContent=stage();$("fbTab").innerHTML=`<tr><th></th><th>${L("Team","Squadra")}</th><th>W</th><th>L</th><th>+/−</th></tr>`+tb.map((i,n)=>{const r=s.tb[i];return`<tr class="${i===ME?"me":""}${n===3?" cut":""}"><td>${n+1}</td><td><i style="--c:${TEAMS[i].j}"></i>${N(TEAMS[i].s)}</td><td>${r[0]}</td><td>${r[1]}</td><td>${r[3]-r[4]>0?"+":""}${r[3]-r[4]}</td></tr>`}).join("")}
  const k=[POS.map(p=>f.lv[p.k]).join(),POS.map(p=>f.lv[p.k]<MAXLV&&S.d>=priceOf(upCost(f.lv[p.k]))?1:0).join(),Math.round(Math.log10(base())*20),LANG].join("|");
  if(k!==shopKey||force){shopKey=k;$("fbRoster").innerHTML=POS.map(p=>{const lv=f.lv[p.k],c=lv<MAXLV?priceOf(upCost(lv)):0;return`<div class="fsrow"><div><small>${N(p.n)}</small><b>${N(p.p)}</b><span class="fbst">${stars(lv)}</span><span>${N(p.d)}</span></div>${lv<MAXLV?`<button class="tdbtn" data-up="${p.k}" ${S.d<c?"disabled":""}>${L("Train","Allena")}<br><small>${fmt(c)} Dueck</small></button>`:`<em>${L("Maxed","Al massimo")}</em>`}</div>`}).join("")}
  $("fbRec").innerHTML=`<dt>${L("Titles","Titoli")}</dt><dd>${nf(f.titles)}</dd><dt>${L("Record","Bilancio")}</dt><dd>${nf(f.wins)}–${nf(f.loss)}${f.ties?"–"+nf(f.ties):""}</dd><dt>${L("Touchdowns","Touchdown")}</dt><dd>${nf(f.tds)}</dd><dt>${L("Passing yards","Yard su passaggio")}</dt><dd>${nf(f.pass)}</dd><dt>${L("Rushing yards","Yard su corsa")}</dt><dd>${nf(f.rush)}</dd><dt>${L("Longest play","Azione più lunga")}</dt><dd>${nf(f.long)} yds</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>${fmt(f.earned)}</dd>`}
$("fbRoster").addEventListener("click",e=>{const b=e.target.closest("[data-up]");if(!b)return;const f=fbS(),k=b.dataset.up,lv=f.lv[k];if(lv>=MAXLV)return;const c=priceOf(upCost(lv));if(S.d<c)return;S.d-=c;f.lv[k]=lv+1;SFX.coin();
  const p=POS.find(q=>q.k===k);msg(L(`${N(p.n)} trained to ${lv+1} stars`,`${N(p.n)} allenato a ${lv+1} stelle`),2.2);ui(true)});
// ---------- window and input ----------
function openFB(){closeAllWins();open=true;$("fbw").hidden=false;hideTip();keys={};ptr=null;settleLive();
  if(!bench.length)for(let x=34;x<=66;x+=1.5)bench.push(Object.assign(mk(0,"wr",x+rr(-.3,.3),FW+2.6+rr(-.4,.4),[2,5,9,14,17,23,26,30,33,41,44,50,55,58,62,70,73,80,83,86,91,95][(x*7|0)%22],0),{face:Math.random()<.5?1:-1}));
  if(!Gm)matchCard();requestAnimationFrame(()=>{layout();camStep(0,1);lastF=0;if(!raf)raf=requestAnimationFrame(frame)});ui(true)}
function closeFB(){if(Gm){tok++;simRest();open=false;finishGame()}open=false;$("fbw").hidden=true;keys={};ptr=null;ov().innerHTML="";$("fbPlays").hidden=true;st="idle"}
const fld=$("fbField"),rel=e=>{const r=fld.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
fld.addEventListener("pointerdown",e=>{if(e.target.closest(".tdcard")||e.target.closest("#fbPlays"))return;if(e.button>0)return;e.preventDefault();const [x,y]=rel(e);
  if(st==="kick"){kickNow();return}
  if(st!=="live")return;
  const canThrow=!thrown&&!PLY.run&&(!car||car===qb&&qb.x<Gm.los);
  if(canThrow){let best=null,bd=Math.max(46,cam.s*2.6);for(const p of pl){if(!p.key||p===qb)continue;const X=lay.W/2+(p.x-cam.x)*cam.s,Y=lay.H/2+((p.y-cam.y)*SQ-.9)*cam.s,d=Math.hypot(X-x,Y-y);if(d<bd){bd=d;best=p}}
    if(best){leadTo(best);return}if(!car){car=qb;qb.caught=0;SFX.hiss(.06,800,1,.08);msg(L("The quarterback runs it!","Corre il quarterback!"),1.2)}}
  ptr={sx:x,sy:y,cx:x,cy:y,t0:performance.now(),held:0,moved:false,mode:"steer",id:e.pointerId,fresh:canThrow};try{fld.setPointerCapture(e.pointerId)}catch(_){}});
fld.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&e.target.closest(".tdcard")){ptr=null;return}if(!ptr){if(e.pointerType!=="mouse")return;const[x,y]=rel(e);ptr={x,y,id:e.pointerId};trail=[{x,y,t}];return}if(e.pointerId!==ptr.id)return;const [x,y]=rel(e);ptr.cx=x;ptr.cy=y;if(Math.hypot(x-ptr.sx,y-ptr.sy)>14)ptr.moved=true});
const up=e=>{if(!ptr||e.pointerId!==ptr.id)return;const p=ptr,quick=performance.now()-p.t0<260&&!p.moved;ptr=null;if(st!=="live")return;
  if(quick&&!p.fresh)juke()};
fld.addEventListener("pointerup",up);fld.addEventListener("pointercancel",e=>{if(ptr&&e.pointerId===ptr.id)ptr=null});fld.addEventListener("contextmenu",e=>e.preventDefault());
$("fbPlays").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b)choose(+b.dataset.i)});
ov().addEventListener("click",e=>{const c=e.target.closest("[data-call]");if(c)return callD(c.dataset.call);const p=e.target.closest("[data-pat]");if(p)pat(+p.dataset.pat)});
addEventListener("keydown",e=>{if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.stopPropagation();const k=e.key;
  if(k==="Escape"){closeFB();return}
  if(k===" "||k==="Enter"||k.startsWith("Arrow"))e.preventDefault();if(e.repeat&&(k===" "||k==="Enter"||/^[1-9]$/.test(k)))return;
  if(st==="card"||st==="idle"){const go=$("fbGo");if((k===" "||k==="Enter")&&go){go.click();return}if(/^[1-3]$/.test(k)){const c=ov().querySelectorAll("[data-call],[data-pat]")[+k-1];if(c)c.click()}return}
  if(st==="pre"&&/^[1-9]$/.test(k)){choose(+k-1);return}
  if(st==="kick"&&(k===" "||k==="Enter")){kickNow();return}
  if(st==="live"){if(/^[1-5]$/.test(k)&&!thrown&&!PLY.run&&(!car||car===qb)){leadTo(pl.find(p=>p.key===+k));return}
    if(k===" "){if(!car&&!thrown&&!PLY.run){car=qb;msg(L("Tuck and run!","Si corre!"),1)}else juke();return}}
  keys[k]=true},true);
addEventListener("keyup",e=>{if(!open)return;keys[e.key]=false;if(e.key.length===1)keys[e.key.toLowerCase()]=keys[e.key.toUpperCase()]=false});
addEventListener("blur",()=>{if(open){keys={};ptr=null}});
addEventListener("resize",()=>{if(open)layout()});
$("fbClose").onclick=closeFB;
// a still for the games room card: a deep ball in the air under the lights
function mini(c){if(open)return;const sv={Gm,pl,ball,car,qb,PLY,cam:{...cam},st,thrown,pt,lay};
  Gm={opp:"NAP",us:21,th:17,q:4,clk:44,los:38,down:2,togo:6,fdl:44,by:MID,stt:{},hint:0};PLY=PLAYS[0];setup();st="live";pt=2;thrown=true;
  const pos={w1:[60,MID-14],sl:[55,MID-6],te:[50,MID+5],w2:[58,MID+13],rb:[40,MID+6]};for(const p of pl){if(p.id&&pos[p.id]){[p.x,p.y]=pos[p.id];p.vx=6;p.ph=Math.random()*6}else if(p.team&&p.man){p.x=p.man.x+1.3;p.y=p.man.y+.8;p.vx=5}else if(p.role==="dl"){p.x+=-1.2;p.sh=true}else if(p.role==="s"){p.x=63}}
  qb.x=32.5;ball={sx:33,sy:MID,lx:60,ly:MID-14,T:1,k:.55,h:3,x:47,y:MID-7,z:5.5,done:false};car=null;
  const W=c.width,H=c.height;lay={W,H,dpr:1};cam={x:47,y:MID-3,s:W/26};scene(c.getContext("2d"),W,H,1,0);
  ({Gm,pl,ball,car,qb,PLY,st,thrown,pt,lay}=sv);cam=sv.cam}
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"foot",cv:()=>cv,
 load(F){film.F=F;film.sv=[Gm,st,pl,ball,car,qb,PLY];layout(F)},
 shot(i){pops=[];parts=[];dust=[];if(i<2){newGame("NAP");Gm.los=i?66:38;Gm.down=3;Gm.clk=60;PLY=PLAYS.find(p=>i?p.run:p.id==="verts")||PLAYS[0];setup();st="set";stT=i?0:.55;cam.s=Math.max(lay.H/(i?15:21)/SQ,lay.W/(i?34:42));film.th=0;if(!i){for(let k=0;k<200&&!(st==="live"&&pt>.75);k++)step(1/60)}camStep(0,1)}
  if(i===1){snap();const c=pl.find(p=>p.id==="w1");car=c;ball=null;thrown=true;c.x=74;c.y=MID-3;c.vx=7;c.sp=7.6;pl.filter(p=>p.team).forEach((p,k)=>{p.x=c.x-1.6-k*1.15+(k<3?7+k*4:0);p.y=c.y+(k%2?1:-1)*(1.6+k*.75);p.sp=k<3?4.4:7.1;p.eng=0;p.stun=0});pl.filter(p=>!p.team&&p!==c).forEach((p,k)=>{p.x=c.x-3-k*1.8;p.y=c.y+(k%2?-1:1)*(3+k*.8)});camStep(0,1)}},
 run(dt,i,q){const s0=st;if(i===0){if(st==="live"&&!film.th&&pt>1.05){film.th=1;const p=pl.find(p=>p.id==="w1");leadTo(p)}step(dt);if(st==="dead"){stT=9}}
  else{const c=car;t+=dt;if(c){for(const p of pl){if(p===c){p.dvx=c.x<106?p.sp:0;p.dvy=Math.sin(t*3.4)*2.7}else if(p.team)seek(p,c.x-.9,c.y+(p.y>c.y?1.1:-1.1),1,false);else seek(p,c.x-3,p.y,.95,false)}integrate(dt);for(const p of pl)if(p.team&&!p.down&&Math.hypot(p.x-c.x,p.y-c.y)<1.15){p.down=1;p.fallT=0;p.fdir=1;p.dvx=p.dvy=0;p.sp=0;dustAt(p.x,p.y,7)}
    for(const p of pl)if(p.down&&p.fallT<1)p.fallT=Math.min(1,p.fallT+dt/.3);if(Math.random()<dt*20)dustAt(c.x-.3,c.y,1);for(const q of dust){q.life-=dt;q.r+=dt*.6}dust=dust.filter(q=>q.life>0);if(c.x>100&&cheer<2){cheer=5;confetti();confetti();SFX.crowd(2,.14)}for(const q of parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.a+=q.va*dt}camStep(dt)}}
  pops=[];const g=cv.getContext("2d");scene(g,lay.W,lay.H,lay.dpr,0)},
 off(){[Gm,st,pl,ball,car,qb,PLY]=film.sv;pops=[];parts=[];dust=[];cheer=0;shake=0;$("fbPlays").hidden=true;ov().innerHTML="";ptr=null}};
return{film,open:openFB,close:closeFB,get isOpen(){return open},mini,stats:fbS,_dbg:()=>({get Gm(){return Gm},get st(){return st},get pl(){return pl},get car(){return car},get qb(){return qb},get ball(){return ball},get kick(){return kick},get offer(){return offer},get PLY(){return PLY},get pt(){return pt},get res(){return res},get lastArr(){return lastArr},get cam(){return cam},get lay(){return lay},get thrown(){return thrown},set spd(v){SPD=v},
  choose,throwTo,leadTo,juke,kickNow,callD,pat,kickoff,matchCard,keys,set car(v){car=v},drive,simGame,table,rt,step})}})();