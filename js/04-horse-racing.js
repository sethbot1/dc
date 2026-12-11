

// ===== horse racing =====
// Every horse has a hidden rating, stamina and running style. The odds come from running the same race
// 1,500 times in the background, then taking a 15% track cut, like a real tote board. The real race is
// a fresh run of the same model, so the favourite usually but not always wins.
const HNAMES=["Marinara Express","Prosciutto Prince","Nonna's Pride","Vespa Rocket","Al Dente","Gelato Gallop","Mamma Mia","Lasagna Lightning","Cream Puff","Pinched Fingers","Espresso Shot","Golden Dueck","Tiramisù Tornado","Bella Notte","Signore Swift","Risotto Runner","Cannoli Comet","Gondola Glide","Pesto Presto","Limoncello Lady","Burrata Blitz","Ciao Bella","Fettuccine Flash","Vino Veloce"];
const SILKS=[["#c9252b","#fff"],["#1d7a4b","#ffd27a"],["#1f4fa8","#fff"],["#f2c14e","#2a1205"],["#7a2bb5","#fff"],["#111","#ff4d8d"],["#ff7a1a","#111"],["#36b7e2","#1f2a6a"],["#fff","#c9252b"],["#5a3a1a","#f2c14e"]];
const COATS=["#7a4a2a","#9a5530","#4a2c1a","#8f8f8f","#2a2220","#c8a060","#6a3a22"];
const STY=[L("Front-runner","Fuggitivo"),L("Stalker","Inseguitore"),L("Closer","Finisseur")];
const GOING=[[L("Firm","Secco"),1.01,.8],[L("Good","Buono"),1,1],[L("Soft","Pesante"),.97,1.35]];
const TAKE=.15,RDT=.2;
function mul32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const gauss=r=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(6.2832*v)};
let RC=null,rState="card",rBets=[],rRace=null,rNo=0,rFast=false;
function newRace(){rNo++;const pool=[...HNAMES];const n=8,hs=[];const silks=[...SILKS].sort(()=>Math.random()-.5);
  for(let i=0;i<n;i++){const nm=pool.splice(rint(pool.length),1)[0];const q=1+gauss(Math.random)*.01;
    hs.push({no:i+1,nm,q,sta:.85+Math.random()*.3,sty:rint(3),silk:silks[i%silks.length],coat:COATS[rint(COATS.length)],kick:0})}
  const dist=[1000,1200,1400,1600,2000][rint(5)],going=GOING[rint(3)];
  RC={hs,dist,going,no:rNo};
  // odds: simulate the race many times
  const W=new Array(n).fill(0),P=new Array(n).fill(0),Sh=new Array(n).fill(0),N=1500;
  for(let k=0;k<N;k++){const ord=simRace(RC,mul32(rint(4294967295))).order;W[ord[0]]++;P[ord[0]]++;P[ord[1]]++;Sh[ord[0]]++;Sh[ord[1]]++;Sh[ord[2]]++}
  hs.forEach((h,i)=>{const pw=(W[i]+.5)/(N+4),pp=(P[i]+.5)/(N+4),ps=(Sh[i]+.5)/(N+4);
    h.pw=pw;h.ow=Math.max(1.2,Math.min(150,(1-TAKE)/pw));h.op=Math.max(1.05,Math.min(60,(1-TAKE)/pp));h.os=Math.max(1.03,Math.min(30,(1-TAKE)/ps));
    // recent form: past finishes, better horses tend to have better form
    h.form=Array.from({length:5},()=>Math.max(1,Math.min(9,Math.round(1+(1-pw)*4+gauss(Math.random)*1.8)))).join("-")});
  rBets=[];rState="card";rRace=null;rFast=false;renderRace();drawTrack()}
// one horse, one step of the race model
function hStep(h,s,x,dt,R,rng){const d=R.dist/1600;let v=16.6*h.q*R.going[1];
  if(h.sty===0)v*=x<.45?1.03:1-(x-.45)*.05;else if(h.sty===1)v*=x<.3?1:x<.75?1.015:1.01;else v*=x<.6?.975:1.035;
  if(x>.45)v*=1-(x-.45)*.1*Math.max(0,1.15-h.sta)*d*R.going[2];
  if(x>.78)v*=1+s.kick;
  s.e=s.e*.96+gauss(rng)*.016;v*=1+s.e;
  if(x<.02)v*=.55+x/.02*.45;// break from the gate
  return v*dt}
function simRace(R,rng,keep){const n=R.hs.length,st=R.hs.map(h=>({p:0,e:0,kick:gauss(rng)*.038,fin:0,pp:0})),order=[];let t=0;const frames=keep?[]:null;
  while(order.length<n&&t<400){t+=RDT;R.hs.forEach((h,i)=>{const s=st[i];if(s.fin&&!keep)return;s.pp=s.p;const x=Math.min(1,s.p/R.dist);s.p+=s.fin?hStep(h,s,1,RDT,R,rng)*.6*Math.exp(-(t-s.fin)/2.2):hStep(h,s,x,RDT,R,rng);
    if(!s.fin&&s.p>=R.dist){s.fin=t-RDT+(R.dist-s.pp)/(s.p-s.pp)*RDT;order.push(i)}});
    if(keep)frames.push(st.map(s=>s.p))}
  if(keep){for(let k=0;k<20;k++){t+=RDT;R.hs.forEach((h,i)=>{st[i].p+=hStep(h,st[i],1,RDT,R,rng)*.6*Math.exp(-(t-st[i].fin)/2.2)});frames.push(st.map(s=>s.p))}}
  order.sort((a,b)=>st[a].fin-st[b].fin);return{order,st,frames}}
const oddsTxt=v=>v>=10?v.toFixed(0):v.toFixed(2);
function placeBet(i,type){if(rState!=="card")return;const amt=betOf("race");if(!kTake(amt))return;SFX.chip();
  const ex=rBets.find(b=>b.i===i&&b.type===type);if(ex)ex.amt+=amt;else rBets.push({i,type,amt});renderRace()}
/* renderRace: see 01-hoisted.js */
$("rcard").onclick=e=>{const b=e.target.closest(".ob");if(b)placeBet(+b.dataset.i,b.dataset.t)};
$("rslip").onclick=e=>{const b=e.target.closest(".x");if(!b||rState!=="card")return;const x=rBets.splice(+b.dataset.k,1)[0];if(x)S.d+=x.amt;SFX.chip();renderRace()};
$("rGo").onclick=startRace;$("rFast").onclick=()=>{rFast=!rFast;renderRace()};$("rNext").onclick=()=>{$("rres").hidden=true;newRace()};
// rRaf: the one animation loop a race runs on (raceKick restarts it if it ever stopped, so a race can't get stuck)
let rRaf=0;
function raceKick(){if(rState!=="run"||!rRace)return;cancelAnimationFrame(rRaf);rRace.last=performance.now();rRaf=requestAnimationFrame(raceFrame)}
function startRace(){if(rState==="run"){raceKick();return}if(rState!=="card")return;rState="run";const sim=simRace(RC,mul32(rint(4294967295)),true);
  rRace={sim,t:0,last:performance.now(),ph:RC.hs.map(()=>Math.random()*6),cam:0,ppm:0,lead:-1,com:"",comT:0,hoofT:0,cheer:0,fin:[],done:false};
  $("rres").hidden=true;SFX.bell();setTimeout(()=>SFX.trumpet(),300);comm(L("And they're off!","Partiti!"));renderRace();cancelAnimationFrame(rRaf);rRaf=requestAnimationFrame(raceFrame)}
function comm(t){if(rRace){rRace.com=t;$("rcom").textContent=t}}
function posAt(fr,i){const F=rRace.sim.frames,a=Math.max(0,Math.min(F.length-1,Math.floor(fr))),b=Math.min(F.length-1,a+1),k=fr-Math.floor(fr);return F[a][i]*(1-k)+F[b][i]*k}
function raceFrame(now){const R=rRace;if(!R||rState!=="run")return;rRaf=requestAnimationFrame(raceFrame);
  try{raceStep(R,now)}catch(e){console.error(e);R.t=R.sim.frames.length-1;cancelAnimationFrame(rRaf);try{finishRace()}catch(x){console.error(x);rState="done";renderRace()}}}
function raceStep(R,now){const dt=Math.max(0,Math.min(.1,(now-R.last)/1000));R.last=now;
  const speed=rFast?14:4.2;R.t+=dt*speed/RDT;const F=R.sim.frames;if(R.t>=F.length-1){R.t=F.length-1}
  const ps=RC.hs.map((_,i)=>posAt(R.t,i));const D=RC.dist;
  RC.hs.forEach((h,i)=>{const sp=posAt(R.t+1,i)-ps[i];R.ph[i]+=dt*(rFast?20:14)*Math.min(1.3,sp/(16.6*RDT))});
  // commentary
  const ord=ps.map((p,i)=>i).sort((a,b)=>ps[b]-ps[a]);const lead=ord[0];
  if(ps[lead]<D){if(lead!==R.lead&&ps[lead]>40&&now-R.comT>1400){R.lead=lead;R.comT=now;comm(`${RC.hs[lead].nm} ${L("takes the lead!","passa in testa!")}`)}
    else if(D-ps[lead]<250&&!R.f2){R.f2=1;const a=RC.hs[ord[0]].nm,b=RC.hs[ord[1]].nm;comm(L(`Into the final stretch: ${a} and ${b}!`,`Ultima curva: ${a} e ${b}!`));SFX.crowd(3.5,.09)}
    else if(D-ps[lead]<D*.5&&!R.f1){R.f1=1;comm(L(`Halfway: ${RC.hs[ord[0]].nm} leads from ${RC.hs[ord[1]].nm}`,`A metà: ${RC.hs[ord[0]].nm} davanti a ${RC.hs[ord[1]].nm}`))}}
  if(!R.won&&ps[lead]>=D){R.won=1;const w=R.sim.order[0],r2=R.sim.order[1],gap=(R.sim.st[r2].fin-R.sim.st[w].fin)*16.6;
    const by=gap<.25?L("a nose","un naso"):gap<.6?L("a head","una testa"):gap<1?L("a neck","un collo"):gap<1.8?L("half a length","mezza lunghezza"):Math.round(gap/2.4)<=1?L("a length","una lunghezza"):Math.round(gap/2.4)+L(" lengths"," lunghezze");
    comm(`${RC.hs[w].nm} ${L("wins by","vince di")} ${by}!`);SFX.crowd(2.5,.12)}
  // hoofbeats
  if(!PERF&&ps[lead]<D+20&&now-R.hoofT>(rFast?90:150)){R.hoofT=now;SFX.hoof(.6+Math.random()*.4)}
  // running order
  if(now-(R.ordT||0)>300){R.ordT=now;$("rord").innerHTML=ord.slice(0,innerWidth<560?3:5).map((i,k)=>`${k+1}. <span style="background:${RC.hs[i].silk[0]}"></span>${RC.hs[i].no} ${RC.hs[i].nm}`).join("<br>");
    $("rinfo").innerHTML=ps[lead]<D?`${Math.max(0,Math.round(D-ps[lead]))} m ${L("to go","alla fine")}`:L("Finished","Arrivati")}
  drawTrack(ps);
  if(R.t>=F.length-1){cancelAnimationFrame(rRaf);return finishRace()}}
function finishRace(){rState="done";const o=rRace.sim.order;let stake=0,back=0;
  rBets.forEach(b=>{stake+=b.amt;const p=o.indexOf(b.i),h=RC.hs[b.i],od=b.type==="w"?h.ow:b.type==="p"?h.op:h.os;b.won=b.type==="w"?p===0:b.type==="p"?p<=1:p<=2;if(b.won)back+=b.amt*od});
  let pl=0;if(rBets.length){pl=kPay(stake,back);if(pl>0){SFX.win(2);coinRain(back>stake*5?40:16)}else if(back>0)SFX.coin();else SFX.lose();
    toast(pl>0?L("Winner!","Vincente!"):pl<0?L("Better luck next race","Andrà meglio la prossima"):L("Even","In pari"),(pl>=0?"+":"-")+fmt(Math.abs(pl)),3000)}
  S.kas.races++;
  const st=rRace.sim.st,t0=st[o[0]].fin;
  $("rres").innerHTML=`<h4>${L("Result","Risultato")}</h4><ul>${o.map((i,k)=>{const h=RC.hs[i],g=(st[i].fin-t0)*16.6;return`<li><span class="rp">${k+1}</span><span class="silk" style="width:22px;height:22px;font-size:10px;background:${h.silk[0]}">${h.no}</span><b>${h.nm}</b><span class="mg">${k?"+"+(g/2.4).toFixed(1)+" "+L("len","lungh."):st[i].fin.toFixed(2)+"s"}</span></li>`}).join("")}</ul>`+
    (rBets.length?`<p class="kfine">${L("You staked","Hai puntato")} <b>${fmt(stake)}</b>, ${L("got back","ripreso")} <b>${fmt(back)}</b>: <b class="${pl>=0?"up":"dn"}">${pl>=0?"+":"-"}${fmt(Math.abs(pl))}</b></p>`:"");
  $("rres").hidden=false;renderRace()}
// ---- track drawing (side view, camera follows the pack) ----
function drawTrack(ps){const cv=$("rcv"),r=cv.getBoundingClientRect();if(!r.width||!RC)return;const dpr=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(r.width*dpr)||cv.height!==Math.round(r.height*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
  const g=cv.getContext("2d"),W=r.width,H=r.height;g.setTransform(dpr,0,0,dpr,0,0);
  const n=RC.hs.length,D=RC.dist;ps=ps||RC.hs.map(()=>0);
  const R=rRace||{cam:0,ppm:0};const mx=Math.max(...ps),mn=Math.min(...ps);
  // the camera keeps every horse in shot: it zooms out as the field spreads and never lets anyone run off the edge
  const span=Math.max(12,mx-mn+10),want=Math.min(W/22,Math.max(W/260,W*.66/span));R.ppm=R.ppm?R.ppm+(want-R.ppm)*.08:want;
  const camT=(mx*.55+mn*.45);R.cam=R.cam||camT;R.cam+=(camT-R.cam)*.14;if(!rRace)R.cam=0;
  const lm=W*.1,rm=W*.12;if(rRace){R.ppm=Math.min(R.ppm,(W-lm-rm)/Math.max(1,mx-mn));const lo=mx-(W*.5-rm)/R.ppm,hi=mn+(W*.5-lm)/R.ppm;R.cam=Math.max(lo,Math.min(hi,R.cam))}
  const ppm=R.ppm,X=m=>(m-R.cam)*ppm+W*.5;
  const skyH=H*.2,standH=H*.12,ty=skyH+standH,th=H-ty-H*.06,lane=th/(n+.6);
  // sky + hills
  let gr=g.createLinearGradient(0,0,0,skyH);gr.addColorStop(0,"#6fb6ff");gr.addColorStop(1,"#cfe9ff");g.fillStyle=gr;g.fillRect(0,0,W,skyH);
  g.fillStyle="#7fae6a";g.beginPath();g.moveTo(0,skyH);for(let x=0;x<=W;x+=20){g.lineTo(x,skyH-10-8*Math.sin((x+R.cam*ppm*.08)/90))}g.lineTo(W,skyH);g.fill();
  // grandstand with crowd (parallax)
  g.fillStyle="#3a2a2a";g.fillRect(0,skyH,W,standH);g.fillStyle="#5a1a1a";g.fillRect(0,skyH,W,4);
  const cs=7,off=(R.cam*ppm*.5)%cs;for(let y=skyH+7;y<ty-4;y+=cs)for(let x=-cs;x<W+cs;x+=cs){const k=Math.floor((x+R.cam*ppm*.5)/cs);g.fillStyle=["#f2c14e","#fff","#c9252b","#1d7a4b","#7fb6ff","#ff9a6a"][Math.floor(hh(k,y|0,5)*6)];g.fillRect(x-off,y,3,3)}
  // track
  g.fillStyle=RC.going[0]===GOING[2][0]?"#7a5a3a":"#a07850";g.fillRect(0,ty,W,th);
  g.fillStyle="#3f8a3a";g.fillRect(0,ty+th,W,H-ty-th);
  for(let i=1;i<n;i++){g.strokeStyle="rgba(255,255,255,.07)";g.beginPath();g.moveTo(0,ty+lane*(i+.3));g.lineTo(W,ty+lane*(i+.3));g.stroke()}
  // rails + distance poles
  g.fillStyle="#fff";g.fillRect(0,ty-3,W,3);g.fillRect(0,ty+th,W,3);
  const pst=ppm*10<16?(ppm*25<16?100:25):10,m0=Math.floor((R.cam-W*.6/ppm)/pst)*pst,m1=R.cam+W*.6/ppm;
  for(let m=m0;m<=m1;m+=pst){const x=X(m);g.fillStyle="#fff";g.fillRect(x,ty-12,2,10);g.fillRect(x,ty+th,2,8)}
  for(let m=Math.ceil(m0/200)*200;m<=m1;m+=200){if(m<=0||m>=D)continue;const x=X(m);g.fillStyle="#c9252b";g.fillRect(x-1,ty-34,3,32);g.fillStyle="#fff";g.font="bold 11px DM Mono, monospace";g.fillText(`${D-m}`,x+5,ty-24)}
  // start gate
  {const x=X(0);if(x>-50&&x<W+50){g.fillStyle="rgba(40,40,60,.8)";g.fillRect(x-8,ty-18,10,th+18)}}
  // finish line
  {const x=X(D);if(x>-60&&x<W+60){g.fillStyle="#fff";g.fillRect(x-2,ty,4,th);for(let y=0;y<6;y++)for(let k=0;k<2;k++){g.fillStyle=(y+k)%2?"#111":"#fff";g.fillRect(x-12+k*12,ty-48+y*6,12,6)}
    g.fillStyle="#c9252b";g.fillRect(x-1,ty-50,3,50);g.fillStyle="#fff";g.font="bold 11px DM Sans, sans-serif";g.fillText(L("FINISH","ARRIVO"),x+8,ty-38)}}
  // horses, back lane first
  const sc=Math.min(lane*2.4,ppm*3.6,100);
  RC.hs.forEach((h,i)=>{const x=X(ps[i]),y=ty+lane*(i+1);if(x<-80||x>W+80)return;
    g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(x-sc*.05,y,sc*.42,sc*.06,0,0,7);g.fill();
    drawHorse(g,x,y,sc,rRace?rRace.ph[i]:0,h,rState==="run"||rState==="done")});
  if(!rRace){g.fillStyle="rgba(10,5,5,.55)";g.fillRect(0,H/2-26,W,52);g.fillStyle="#fff6d6";g.font="400 22px Abril Fatface, serif";g.textAlign="center";
    g.fillText(L(`Race ${RC.no}, ${D} m. Place your bets`,`Corsa ${RC.no}, ${D} m. Fate le vostre puntate`),W/2,H/2+8);g.textAlign="left"}}
function drawHorse(g,x,y,s,ph,h,run){g.save();g.translate(x,y);g.scale(s/100,s/100);const coat=h.coat,dark="rgba(0,0,0,.35)";
  const a=run?1:0,bob=run?Math.sin(ph*2)*2:0;
  const leg=(hx,o,far)=>{const A=Math.sin(ph+o)*.75*a,K=Math.max(0,Math.cos(ph+o))*1.1*a;g.strokeStyle=far?shade(coat,-.25):coat;g.lineWidth=6;g.lineCap="round";
    const kx=hx+Math.sin(A)*20,ky=-38+bob+Math.cos(A)*20,fx=kx+Math.sin(A-K)*20,fy=ky+Math.cos(A-K)*20;g.beginPath();g.moveTo(hx,-40+bob);g.lineTo(kx,ky);g.lineTo(fx,Math.min(0,fy));g.stroke();
    g.fillStyle="#222";g.beginPath();g.arc(fx,Math.min(0,fy),3.2,0,7);g.fill()};
  leg(-24,Math.PI+.5,1);leg(22,.5,1);
  // tail
  g.strokeStyle=shade(coat,-.45);g.lineWidth=5;g.beginPath();g.moveTo(-32,-50+bob);g.quadraticCurveTo(-46,-48+bob,-52,-36+Math.sin(ph*2)*4*a+bob);g.stroke();
  // body, neck, head
  g.fillStyle=coat;g.beginPath();g.ellipse(-2,-46+bob,33,13,0,0,7);g.fill();
  g.beginPath();g.moveTo(18,-54+bob);g.lineTo(38,-76+bob);g.lineTo(47,-71+bob);g.lineTo(32,-42+bob);g.closePath();g.fill();
  g.save();g.translate(50,-70+bob);g.rotate(.55);g.beginPath();g.ellipse(0,0,12,6,0,0,7);g.fill();g.restore();
  g.beginPath();g.moveTo(40,-79+bob);g.lineTo(43,-86+bob);g.lineTo(45,-77+bob);g.fill();
  g.strokeStyle=shade(coat,-.45);g.lineWidth=3;g.beginPath();g.moveTo(20,-56+bob);g.lineTo(38,-78+bob);g.stroke();
  g.fillStyle="#111";g.beginPath();g.arc(46,-73+bob,1.6,0,7);g.fill();
  leg(-20,Math.PI,0);leg(26,0,0);
  // saddle cloth with number
  g.fillStyle="#fff";g.fillRect(-12,-58+bob,20,15);g.fillStyle="#111";g.font="bold 11px DM Mono, monospace";g.textAlign="center";g.fillText(h.no,-2,-46+bob);g.textAlign="left";
  // jockey
  const jb=run?Math.sin(ph*2+1)*1.5:0;
  g.fillStyle=h.silk[0];g.save();g.translate(6,-66+bob+jb);g.rotate(-.35);g.beginPath();g.ellipse(0,0,12,7,0,0,7);g.fill();g.fillStyle=h.silk[1];g.fillRect(-3,-7,5,14);g.restore();
  g.strokeStyle=h.silk[0];g.lineWidth=4;g.beginPath();g.moveTo(12,-68+bob+jb);g.lineTo(28,-62+bob);g.stroke();
  g.strokeStyle="#eee";g.beginPath();g.moveTo(2,-62+bob+jb);g.lineTo(10,-56+bob);g.lineTo(6,-50+bob);g.stroke();
  g.fillStyle="#f0c8a0";g.beginPath();g.arc(19,-75+bob+jb,4.5,0,7);g.fill();g.fillStyle=h.silk[1];g.beginPath();g.arc(19,-77+bob+jb,5,Math.PI,0);g.fill();
  g.restore()}
function shade(hex,k){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*(1+k))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}

// ===== roulette =====
// A single-zero wheel: 37 pockets in the real wheel order. The pocket is drawn the moment you spin,
// then the wheel and the ball are animated so the ball really drops into that pocket.
const RLO=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26];
const RLRED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const rlCol=n=>n===0?"g":RLRED.has(n)?"r":"b";
const RLSEG=Math.PI*2/37;
const RL={bets:{},last:null,hist:[],busy:false,wA:0,rel:0,bR:0,show:false,hitT:0,raf:0,lastF:0};
const RLEVEN=new Set(["red","black","odd","even","low","high"]);
// what a bet covers, and what it returns per Dueck staked (stake included)
/* rlBet: see 01-hoisted.js */
const rlTot=()=>Object.values(RL.bets).reduce((a,b)=>a+b,0);
function rlName(k){if(k[0]==="n")return L("Number ","Numero ")+k.slice(1);
  return{red:L("Red","Rosso"),black:L("Black","Nero"),odd:L("Odd","Dispari"),even:L("Even","Pari"),low:"1–18",high:"19–36",
    d1:L("1st dozen","1ª dozzina"),d2:L("2nd dozen","2ª dozzina"),d3:L("3rd dozen","3ª dozzina"),c1:L("Column 1","Colonna 1"),c2:L("Column 2","Colonna 2"),c3:L("Column 3","Colonna 3")}[k]}
function rlBuild(){let h=`<button class="rc g" data-k="n0" style="grid-row:1/4;grid-column:1">0</button>`;
  for(let c=0;c<12;c++)for(let r=0;r<3;r++){const n=c*3+(3-r);h+=`<button class="rc ${rlCol(n)}" data-k="n${n}" style="grid-row:${r+1};grid-column:${c+2}">${n}</button>`}
  for(let r=0;r<3;r++)h+=`<button class="rc o" data-k="c${3-r}" style="grid-row:${r+1};grid-column:14" title="${rlName("c"+(3-r))}">2:1</button>`;
  [["d1","1st 12","1ª 12"],["d2","2nd 12","2ª 12"],["d3","3rd 12","3ª 12"]].forEach(([k,e,i],j)=>h+=`<button class="rc o" data-k="${k}" style="grid-row:4;grid-column:${2+j*4}/span 4">${L(e,i)}</button>`);
  [["low","1–18","1–18"],["even","Even","Pari"],["red"],["black"],["odd","Odd","Dispari"],["high","19–36","19–36"]].forEach(([k,e,i],j)=>
    h+=`<button class="rc o${k==="red"?" rd":k==="black"?" bk":""}" data-k="${k}" style="grid-row:5;grid-column:${2+j*2}/span 2" aria-label="${rlName(k)}">${e?L(e,i):'<i class="dia"></i>'}</button>`);
  $("rlTab").innerHTML=h;
  $("rlPay").innerHTML=[[L("Single number","Numero secco"),"35 : 1"],[L("Dozen or column","Dozzina o colonna"),"2 : 1"],[L("Red, black, odd, even, 1–18, 19–36","Rosso, nero, pari, dispari, 1–18, 19–36"),"1 : 1"]]
    .map(([a,b])=>`<tr><td>${a}</td><td style="text-align:right;white-space:nowrap"><b>${b}</b></td></tr>`).join("")}
/* rlRender: see 01-hoisted.js */
function rlPlace(k,v){if(RL.busy)return;if(!kTake(v))return;RL.bets[k]=(RL.bets[k]||0)+v;SFX.chip();rlClearHits();rlRender()}
function rlTakeBack(k){if(RL.busy||!RL.bets[k])return;S.d+=RL.bets[k];delete RL.bets[k];SFX.chip();rlRender()}
/* rlClearHits: see 01-hoisted.js */
$("rlTab").addEventListener("click",e=>{const b=e.target.closest(".rc");if(!b)return;if(e.shiftKey||e.altKey)rlTakeBack(b.dataset.k);else rlPlace(b.dataset.k,betOf("rl"))});
$("rlTab").addEventListener("contextmenu",e=>{const b=e.target.closest(".rc");if(!b)return;e.preventDefault();rlTakeBack(b.dataset.k)});
$("rlClear").onclick=()=>{if(RL.busy)return;S.d+=rlTot();RL.bets={};SFX.chip();rlRender()};
$("rlDbl").onclick=()=>{if(RL.busy)return;const t=rlTot();if(!kTake(t))return;for(const k in RL.bets)RL.bets[k]*=2;SFX.chip();rlRender()};
$("rlRebet").onclick=()=>{if(RL.busy||!RL.last)return;const t=Object.values(RL.last).reduce((a,b)=>a+b,0);if(!kTake(t))return;RL.bets={...RL.last};SFX.chip();rlClearHits();rlRender()};
$("rlSpin").onclick=()=>rlSpin();
/* rlRand: see 01-hoisted.js */
const rlEase=t=>1-Math.pow(1-t,3);
/* rlSpin: see 01-hoisted.js */
// the wheel, drawn by hand: wooden bowl, ball track, coloured pockets with brass frets, the cone and turret
/* rlDraw: see 01-hoisted.js */
// the wheel keeps turning slowly while you place bets
function rlIdle(now){RL.raf=0;if(!kOpen||kg!=="rl")return;const dt=Math.min(.1,(now-(RL.lastF||now))/1000);RL.lastF=now;if(!RL.busy){if(!PERF)RL.wA+=dt*.35;rlDraw()}RL.raf=requestAnimationFrame(rlIdle)}
function rlShow(){rlRender();RL.lastF=0;if(!RL.raf)RL.raf=requestAnimationFrame(rlIdle);rlDraw()}
rlBuild();