

// ===== Espresso Jet: Dueck straps on a jetpack and flies across Italy =====
// Hold to fly, let go to fall. The jetpack burns espresso: grab cups to top it up, and it refills slowly while you run.
// Dodge the zappers, the pineapple rockets and the oven beams. Turbo (Shift or the ⚡ button) is a burst of speed you can smash through things with.
// Better jetpacks hold more espresso and push harder, so they fly farther. Distance and coins pay Duecks.
const JT=(()=>{
const rr=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0],TAU=Math.PI*2,lerp=(a,b,k)=>a+(b-a)*k;
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
const nf=n=>Math.round(n).toLocaleString(LANG==="it"?"it-IT":"en-US"),N=a=>L(a[0],a[1]);
const sr=(s,i)=>{const v=Math.sin(s*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
const VH=12,TOP=10.2,PH=1.5,PR=.42,GRAV=31,PAYM=.05,PAYC=.12;
// the jetpacks: tank = seconds of thrust, th = push, m = pay multiplier
const PK=[
 {n:["Moka pot","Moka"],d:["Nonna's stovetop, strapped to your back","La caffettiera della Nonna, legata alla schiena"],tank:5,th:1,m:1,fl:["#ffe9a0","#ff9a2a","#e0401a"]},
 {n:["Vespa engine","Motore Vespa"],d:["Two-stroke, mint green, very loud","Due tempi, verde menta, rumorosissimo"],tank:7.5,th:1.07,m:1.4,fl:["#fff6c0","#ffc23a","#ff6a1a"],cost:[3500,110]},
 {n:["Espresso machine","Macchina espresso"],d:["Chrome, a pressure gauge, and steam","Cromata, con manometro e vapore"],tank:10.5,th:1.14,m:2,fl:["#ffffff","#9ae0ff","#3a7aff"],cost:[35000,340]},
 {n:["Ferrari V12","Ferrari V12"],d:["Twin exhausts. Rosso corsa.","Doppio scarico. Rosso corsa."],tank:14.5,th:1.22,m:2.8,fl:["#fff2d0","#ff7a2a","#d0101a"],cost:[350000,1050]},
 {n:["Golden rocket","Razzo d'oro"],d:["Solid gold. It sparkles when it burns.","Oro massiccio. Brilla quando brucia."],tank:20,th:1.32,m:4,fl:["#ffffff","#ffd84a","#ff5ab0"],cost:[3500000,3300]}];
const UPG={
 tb:{n:["Turbo charges","Cariche turbo"],d:["Bursts of speed you can smash through things with","Scatti di velocità che sfondano gli ostacoli"],max:4,cost:i=>[2000*6**i,70*3.3**i]},
 mag:{n:["Coin magnet","Calamita"],d:["Pulls in Dueck coins from farther away","Attira le monete Dueck da più lontano"],max:4,cost:i=>[1500*6**i,55*3.3**i]},
 hel:{n:["Helmet","Casco"],d:["Start with a shield that takes one hit","Parti con uno scudo che regge un colpo"],max:2,cost:i=>[12000*12**i,300*5**i]}};
const MAG=[1.1,2.4,3.6,5,7];
// the places you fly through, by distance
const BIO=[
 {at:0,n:["The old town","Il centro storico"],sky:["#1d1840","#7a3a6a","#f07a4a","#ffc27a"],sun:"#ffd9a0",night:0,fog:"rgba(255,170,120,.10)"},
 {at:900,n:["The harbour","Il porto"],sky:["#060c24","#14244e","#2a4a7a","#4a6a8e"],sun:"#f4f2e0",night:1,fog:"rgba(120,160,220,.08)"},
 {at:2200,n:["The vineyards","I vigneti"],sky:["#0e0a26","#2a1c4a","#6a3a5a","#c86a4a"],sun:"#ffe6b0",night:.6,fog:"rgba(200,140,120,.08)"},
 {at:3800,n:["The Alps","Le Alpi"],sky:["#0a1c3a","#2a5a8a","#7ab0d8","#d8ecf8"],sun:"#ffffff",night:0,fog:"rgba(230,240,255,.14)"},
 {at:6000,n:["Above the clouds","Sopra le nuvole"],sky:["#02020a","#0a0a2a","#2a1a5a","#6a3a8a"],sun:"#e8e4ff",night:1,fog:"rgba(160,140,255,.06)"}];
const bioAt=x=>{let i=0;for(let k=0;k<BIO.length;k++)if(x>=BIO[k].at)i=k;return i};
const jtS=()=>{if(!S.jet||typeof S.jet!=="object"||Array.isArray(S.jet))S.jet={};const z=S.jet;
  for(const k of["runs","best","coins","earned","pk","own","tb","mag","hel","far","zaps","bio"])z[k]=Math.max(0,+z[k]||0);z.own=cl(z.own|0,0,PK.length-1);z.pk=cl(z.pk|0,0,z.own);
  for(const k in UPG)z[k]=cl(z[k]|0,0,UPG[k].max);return z};
let open=false,raf=0,lastF=0,lay={W:0,H:0,dpr:1,ppm:40,gy:0},U=1,cv=null,st="menu",R=null,t=0,shake=0,flash=0,uiT=0,msgT=0,paused=false,hold=false,keyHold=false;
let coins=[],zaps=[],cups=[],rings=[],bubbles=[],miss=[],lasers=[],parts=[],pops=[],layers={};
const ov=()=>$("jtOv");
// ---------- the run ----------
function newRun(){const z=jtS(),p=PK[z.pk];R={dist:0,v:10,y:0,vy:0,fuel:p.tank,tank:p.tank,th:p.th,coins:0,tb:1+z.tb,tbMax:1+z.tb,turbo:0,ring:0,boost:0,sh:z.hel,inv:0,ground:1,run:0,nextX:45,cupAt:60,ringAt:260,bubAt:700,misT:6,lasAt:900,calm:0,dead:0,end:0,spin:0,tv:0,bio:0,paid:0,zaps:0,coinTb:0,sput:0,best:z.best,beat:0,thrust:0};
  coins=[];zaps=[];cups=[];rings=[];bubbles=[];miss=[];lasers=[];parts=[];pops=[];st="play";paused=false;ov().innerHTML="";t=0;SFX.chip();
  msg(L("Hold to fly · Shift or ⚡ for turbo","Tieni premuto per volare · Shift o ⚡ per il turbo"),2.6)}
const cam=()=>R.dist-lay.W*.22/lay.ppm,viewW=()=>lay.W/lay.ppm;
// ---------- building the course ----------
function coinPat(x,len){const k=Math.random(),y0=rr(1.5,8.5),out=[];
  if(k<.3){const n=Math.round(len/.9);for(let i=0;i<n;i++)out.push([x+i*.9,y0])}
  else if(k<.55){const n=Math.round(len/.8);for(let i=0;i<n;i++)out.push([x+i*.8,cl(y0+Math.sin(i/n*Math.PI)*2.6-1,.8,9.6)])}
  else if(k<.8){const n=Math.round(len/.8),a=rr(1.2,2.2);for(let i=0;i<n;i++)out.push([x+i*.8,cl(5+Math.sin(i*.55)*a*1.6+(y0-5)*.4,.8,9.6)])}
  else{const n=Math.round(len/.9);for(let r=0;r<3;r++)for(let i=0;i<n;i++)out.push([x+i*.9,cl(y0,1.6,8.4)+(r-1)*.85])}
  for(const[a,b]of out)coins.push({x:a,y:b,got:0});return len}
function zap(x,y,len,ang,spin=0){zaps.push({x,y,len,ang,spin,hit:0,seed:Math.random()*99})}
function chunk(){const x=R.nextX,d=R.dist,df=cl(d/4500,0,1);let len;
  if(x>=R.cupAt){cups.push({x,y:rr(2,8.5),got:0});R.cupAt=x+rr(70,100)+d*.02}
  if(x>=R.ringAt){rings.push({x:x+rr(2,6),y:rr(3,7.5),got:0});R.ringAt=x+rr(260,420)}
  if(x>=R.bubAt){bubbles.push({x:x+3,y:rr(2.5,8),got:0});R.bubAt=x+rr(700,1100)}
  if(x<R.calm){len=coinPat(x,rr(8,14))}
  else{const k=Math.random();
    if(k<.28-df*.12)len=coinPat(x,rr(8,16));
    else if(k<.5){const v=Math.random()<.6,l=v?rr(2.2,3.4+df*.6):rr(2.6,4.2);if(v){const y=rr(l/2+.1,TOP-l/2);zap(x+1,y,l,Math.PI/2);if(Math.random()<.6)coinPat(x+4,6)}else{zap(x+l/2,rr(.5,9.4),l,0);coinPat(x,l+2)}len=l+3}
    else if(k<.66){const l=rr(2.6,3.8);zap(x+1,rr(2.4,8),l,pick([.79,-.79]));len=5}
    else if(k<.8){const l=rr(2.6,3.6);zap(x+1,TOP-l/2,l,Math.PI/2);zap(x+rr(9,12),l/2,l,Math.PI/2);coinPat(x+2,7);len=13}
    else if(k<.92||d<1400){const gap=rr(4.4,5.2)-df*.5,c=rr(gap/2+1,TOP-gap/2-1);zap(x+1,(c-gap/2)/2,c-gap/2,Math.PI/2);zap(x+1,(TOP+c+gap/2)/2,TOP-(c+gap/2),Math.PI/2);for(let i=0;i<5;i++)coins.push({x:x-1+i*.8,y:c,got:0});len=6}
    else{zap(x+2.5,rr(3.2,7.2),rr(2.8,3.4),rr(0,3),rr(1,1.6)*(Math.random()<.5?-1:1));len=7}}
  R.nextX=x+len+rr(14,24)*(1-df*.3)}
function hazards(dt){const d=R.dist,df=cl(d/4500,0,1),z=jtS();
  // pineapple rockets: a warning tracks your height at the edge, then locks, then it comes
  if(d>160){R.misT-=dt;if(R.misT<=0){const n=d>2500&&Math.random()<.3?(d>4500&&Math.random()<.4?3:2):1;for(let i=0;i<n;i++)miss.push({y:cl(R.y+.8+(i?rr(-3,3):0),.6,TOP),warn:1.25+i*.35,lock:.45,x:0,st:"warn",trk:!i});R.misT=rr(6.5,11)*(1-df*.35)}}
  // oven beams: the course goes quiet, two ovens open at the edges and blast a line across
  if(d>R.lasAt&&!lasers.length){const n=d>4500?pick([1,2,2,3]):pick([1,1,2]),ys=[];const slots=[1.2,3.2,5.2,7.2,9.2];while(ys.length<n){const y=pick(slots);if(!ys.includes(y))ys.push(y)}
    for(const y of ys)lasers.push({y,warn:2,fire:1.3,st:"warn"});R.calm=R.nextX+R.v*4.5;R.lasAt=d+rr(300,520)}
  for(const m of miss){if(m.st==="warn"){if(m.trk)m.y=lerp(m.y,cl(R.y+.8,.6,TOP),cl(dt*3,0,1));m.warn-=dt;if(m.warn<=0){m.st="lock"}}
    else if(m.st==="lock"){m.lock-=dt;if(m.lock<=0){m.st="fly";m.x=cam()+viewW()+1.5;SFX.hiss(.6,700,.8,.12,0,"lowpass");SFX.tone(140,.5,"sawtooth",.04,0,70)}}
    else{m.x-=(17+df*6)*dt;if(Math.random()<.7)parts.push({x:m.x+.6,y:m.y+rr(-.1,.1),vx:rr(2,5),vy:rr(-.5,.5),r:rr(.12,.3),c:pick(["#ffb347","#ff7a2a","#fff2a0"]),life:rr(.2,.45),glow:1});if(Math.random()<.4)parts.push({x:m.x+.9,y:m.y,vx:rr(1,3),vy:rr(.3,1),r:rr(.2,.45),c:"rgba(120,110,100,.5)",life:rr(.5,1),smoke:1})}}
  miss=miss.filter(m=>m.st!=="fly"||m.x>cam()-4);
  for(const l of lasers){if(l.st==="warn"){l.warn-=dt;if(l.warn<=0){l.st="fire";shake=Math.max(shake,.2);SFX.hiss(1.2,500,.5,.16,0,"lowpass");SFX.tone(90,1.1,"sawtooth",.05)}}else if(l.st==="fire"){l.fire-=dt;if(l.fire<=0)l.st="off"}}
  lasers=lasers.filter(l=>l.st!=="off")}
// ---------- the step ----------
function hit(why){if(R.inv>0||R.turbo>0)return false;if(R.sh>0){R.sh--;R.inv=1.3;shake=.35;flash=.5;SFX.tone(220,.3,"square",.05,0,90);SFX.hiss(.3,2400,.6,.15);pops.push({x:R.dist,y:R.y+2,txt:L("Shield!","Scudo!"),c:"#bfe8ff",life:1});return false}
  st="dead";R.why=why;R.vy=Math.max(R.vy,7);R.spin=rr(6,10);shake=.6;flash=.8;SFX.hiss(.5,900,.6,.3);SFX.tone(110,.6,"sawtooth",.08,0,40);hold=false;
  for(let i=0;i<26;i++){const a=rr(0,TAU),v=rr(2,9);parts.push({x:R.dist,y:R.y+.8,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rr(.06,.18),c:pick(["#fff2a0","#9ae0ff","#ffffff","#ffb347"]),life:rr(.3,.8),glow:1})}return true}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy,q=l2?cl(((px-ax)*dx+(py-ay)*dy)/l2,0,1):0;return Math.hypot(px-ax-dx*q,py-ay-dy*q)}
function step(dt){t+=dt;shake=Math.max(0,shake-dt*1.8);flash=Math.max(0,flash-dt*2.5);for(const p of pops){p.life-=dt;p.y+=dt*1.2}pops=pops.filter(p=>p.life>0);
  if(msgT>0){msgT-=dt;if(msgT<=0)$("jtMsg").classList.add("fade")}
  if(!R||paused)return;const z=jtS(),pk=PK[z.pk],df=cl(R.dist/4500,0,1);
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.smoke){p.r+=dt*.6;p.vy+=dt*.6}else if(!p.glow)p.vy-=12*dt}parts=parts.filter(p=>p.life>0);
  if(st==="dead"){R.v=Math.max(0,R.v-(R.ground?14:4)*dt);R.dist+=R.v*dt;R.vy-=GRAV*dt;R.y+=R.vy*dt;R.tv+=R.spin*dt;
    if(R.y<=0){R.y=0;if(R.vy<-3){R.vy=-R.vy*.38;R.spin*=.6;SFX.tone(90,.12,"sine",.08,0,50);for(let i=0;i<6;i++)parts.push({x:R.dist,y:.1,vx:rr(-1,3),vy:rr(1,3),r:rr(.1,.25),c:"rgba(200,180,150,.6)",life:.6,smoke:1})}else{R.vy=0;R.ground=1;R.spin*=.9;R.tv=lerp(R.tv,Math.round(R.tv/Math.PI)*Math.PI+Math.PI/2,dt*6)}}
    if(R.v<.3&&R.y<=0){R.end+=dt;if(R.end>1.1)finish()}return}
  if(st!=="play")return;
  // speed: creeps up with distance; turbo and rings push on top
  const want=cl(10+R.dist*.0026,10,19.5)+(R.turbo>0?14:0)+(R.ring>0?7:0);R.boost=lerp(R.boost,want,cl(dt*(want>R.boost?5:2),0,1));R.v=R.boost;R.dist+=R.v*dt;
  R.turbo=Math.max(0,R.turbo-dt);R.ring=Math.max(0,R.ring-dt);R.inv=Math.max(0,R.inv-dt);
  const thr=(hold||keyHold)&&R.fuel>0;R.thrust=thr;
  if(thr){R.vy+=(58*R.th-GRAV)*dt;R.fuel=Math.max(0,R.fuel-dt);if(R.fuel===0){SFX.tone(160,.25,"square",.04,0,80);msg(L("Out of espresso! Run and it refills slowly","Espresso finito! Corri e si ricarica piano"),2)}
    if(Math.random()<(PERF?.5:1)){const f=pk.fl;for(let i=0;i<2;i++)parts.push({x:R.dist-.42+rr(-.05,.05),y:R.y+.55,vx:-R.v*.15+rr(-.6,.6),vy:rr(-9,-5),r:rr(.1,.22)*(R.turbo>0?1.5:1),c:pick(f),life:rr(.12,.26),glow:1});
      if(Math.random()<.35)parts.push({x:R.dist-.45,y:R.y+.3,vx:-R.v*.4,vy:rr(-3,-1),r:rr(.15,.3),c:"rgba(200,190,180,.35)",life:rr(.5,.9),smoke:1})}}
  else{R.vy-=GRAV*dt;if((hold||keyHold)&&R.fuel<=0&&Math.random()<.15)parts.push({x:R.dist-.42,y:R.y+.55,vx:-2,vy:-2,r:.12,c:"rgba(150,140,130,.6)",life:.4,smoke:1})}
  R.vy=cl(R.vy,-17,11.5*R.th);R.y+=R.vy*dt;
  if(R.y<=0){if(!R.ground&&R.vy<-8){SFX.tone(110,.08,"sine",.07,0,60);for(let i=0;i<4;i++)parts.push({x:R.dist,y:.05,vx:rr(-3,1),vy:rr(.5,2),r:rr(.12,.25),c:"rgba(220,200,170,.5)",life:.5,smoke:1})}R.y=0;R.vy=Math.max(0,R.vy);R.ground=1}else R.ground=0;
  if(R.y>TOP-PH){R.y=TOP-PH;R.vy=Math.min(0,R.vy)}
  if(R.ground){R.run+=dt*R.v*.45;R.fuel=Math.min(R.tank,R.fuel+dt*.4)}
  // course
  while(R.nextX<R.dist+viewW()+12)chunk();hazards(dt);
  const c0=cam()-3;coins=coins.filter(c=>c.x>c0&&!c.got);zaps=zaps.filter(q=>q.x+q.len>c0);cups=cups.filter(c=>c.x>c0&&!c.got);rings=rings.filter(c=>c.x>c0);bubbles=bubbles.filter(c=>c.x>c0&&!c.got);
  const px=R.dist,py=R.y+.8,mag=R.turbo>0?Math.max(MAG[z.mag],4):MAG[z.mag];
  for(const c of coins){const dx=px-c.x,dy=py-c.y,d=Math.hypot(dx,dy);if(d<mag&&d>.05){const k=Math.min(1,dt*(18+R.v)/d);c.x+=dx*k;c.y+=dy*k}
    if(d<.75){c.got=1;R.coins++;R.coinTb++;SFX.tone(1568+((R.coins%5)*90),.05,"square",.02);if(R.coinTb>=60&&R.tb<R.tbMax){R.coinTb=0;R.tb++;pops.push({x:px,y:py+1.4,txt:L("+1 turbo","+1 turbo"),c:"#9ae0ff",life:1})}
      for(let i=0;i<3;i++)parts.push({x:c.x,y:c.y,vx:rr(-2,2),vy:rr(-2,2),r:rr(.05,.1),c:"#fff2a0",life:.3,glow:1})}}
  for(const c of cups)if(Math.hypot(px-c.x,py-c.y)<1){c.got=1;const add=R.tank*.45;R.fuel=Math.min(R.tank,R.fuel+add);SFX.tone(880,.08,"triangle",.06);SFX.tone(1320,.14,"triangle",.05,.07);SFX.hiss(.3,3000,.5,.06);pops.push({x:c.x,y:c.y+1,txt:L("Espresso!","Espresso!"),c:"#ffe0b0",life:1})}
  for(const c of rings)if(!c.got&&Math.abs(px-c.x)<.6&&Math.abs(py-c.y)<1.35){c.got=1;R.ring=1.8;R.fuel=Math.min(R.tank,R.fuel+R.tank*.15);SFX.tone(660,.1,"sine",.06);SFX.tone(990,.2,"sine",.06,.08);SFX.hiss(.5,1500,.4,.1);pops.push({x:c.x,y:c.y+1.6,txt:L("Boost!","Spinta!"),c:"#9affe0",life:1})}
  for(const c of bubbles)if(Math.hypot(px-c.x,py-c.y)<1.1){c.got=1;R.sh=Math.min(3,R.sh+1);SFX.tone(740,.12,"sine",.06);SFX.tone(1110,.2,"sine",.05,.1);pops.push({x:c.x,y:c.y+1,txt:L("Shield!","Scudo!"),c:"#bfe8ff",life:1})}
  // hazards
  for(const q of zaps){q.ang+=q.spin*dt;if(q.hit)continue;const hx=Math.cos(q.ang)*q.len/2,hy=Math.sin(q.ang)*q.len/2;
    if(segDist(px,py,q.x-hx,q.y-hy,q.x+hx,q.y+hy)<PR+.14){if(R.turbo>0){q.hit=1;R.zaps++;SFX.hiss(.3,2200,.6,.15);SFX.tone(300,.15,"square",.04,0,60);shake=.25;
        for(let i=0;i<18;i++){const a=rr(0,TAU),v=rr(2,8);parts.push({x:q.x+rr(-hx,hx),y:q.y+rr(-hy,hy),vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rr(.05,.14),c:pick(["#ffffff","#9ae0ff","#5ab0ff"]),life:rr(.2,.5),glow:1})}pops.push({x:q.x,y:q.y+1,txt:L("Smashed!","Distrutto!"),c:"#9ae0ff",life:.8})}
      else if(hit(L("Zapped by the wires.","Fulminato dai fili."))){q.hit=1;return}}}
  for(const m of miss)if(m.st==="fly"&&Math.hypot(px-m.x,py-m.y)<PR+.28){if(R.turbo>0){m.x=-1e9;SFX.hiss(.3,800,.5,.15);continue}if(hit(L("Hit by a pineapple rocket.","Colpito da un razzo ananas."))){m.x=-1e9;return}}
  for(const l of lasers)if(l.st==="fire"&&Math.abs(py-l.y)<.38+PR*.8){if(hit(L("Toasted by the oven beam.","Cotto dal raggio del forno.")))return}
  // a new place
  const b=bioAt(R.dist);if(b!==R.bio){R.bio=b;msg("📍 "+N(BIO[b].n),2.4);SFX.bell();z.bio=Math.max(z.bio,b)}
  if(!R.beat&&R.best>50&&R.dist>R.best){R.beat=1;msg(L("New record! Keep going!","Nuovo record! Continua!"),2);SFX.win()}}
function turbo(){if(st!=="play"||paused||R.tb<=0||R.turbo>0)return;R.tb--;R.turbo=2.4;shake=.2;SFX.hiss(.9,1200,.5,.18,0,"bandpass",.02);SFX.tone(220,.6,"sawtooth",.05,0,660);msg(L("TURBO!","TURBO!"),1)}
function payOut(v){if(!(v>0))return;earn(v);jtS().earned+=v;R.paid+=v}
function finish(){if(st==="over")return;const z=jtS(),m=PK[z.pk].m,d=Math.floor(R.dist),v=Math.round((d*PAYM+R.coins*PAYC)*base()*m);payOut(v);z.runs++;z.coins+=R.coins;z.far+=d;z.zaps+=R.zaps;
  const nb=d>z.best&&d>0;z.best=Math.max(z.best,d);st="over";R.d=d;R.nb=nb;if(nb){SFX.big();coinRain(24)}else if(v>0){SFX.win();coinRain(10)}else SFX.lose(1);card();ui(true);if(typeof save==="function")save(true)}
// ---------- scenery: each place is three painted strips that scroll at different speeds ----------
function strip(bi,li){const{W,H,ppm,gy}=lay,k=bi+"|"+li+"|"+W+"|"+H;if(layers[k])return layers[k];
  for(const q in layers)if(Math.abs(+q.split("|")[0]-bi)>1)delete layers[q];
  const TW=Math.max(900,Math.round(W*1.3)),sc=Math.min(1.25,lay.dpr),c=document.createElement("canvas");c.width=Math.round(TW*sc);c.height=Math.round(H*sc);const g=c.getContext("2d");g.scale(sc,sc);
  paintStrip(g,bi,li,TW,H,gy,ppm);return layers[k]={c,TW}}
function hillLine(g,TW,base,amp,per,seed,col){g.fillStyle=col;g.beginPath();g.moveTo(0,lay.H);for(let x=0;x<=TW;x+=8){let y=base;for(let i=1;i<=3;i++)y-=Math.sin(x/TW*TAU*per*i+seed*i)*amp/i;g.lineTo(x,y)}g.lineTo(TW,lay.H);g.closePath();g.fill()}
function paintStrip(g,bi,li,TW,H,gy,ppm){const u=ppm/40,R_=(i,j)=>sr(bi*13+li*7+i,j);
  const win=(x,y,w,h,lit)=>{g.fillStyle=lit?"#ffd27a":"#2a2030";g.fillRect(x,y,w,h);if(lit){g.fillStyle="rgba(255,210,120,.18)";g.fillRect(x-w*.4,y-h*.3,w*1.8,h*1.6)}};
  if(bi===0){ // the old town at sunset
    if(li===0){hillLine(g,TW,gy-H*.18,H*.04,2,1,"#5a3a6a");for(let i=0;i<4;i++){const x=TW*(.1+i*.24)+R_(i,1)*60;g.fillStyle="#4a2e58";if(i%2){g.fillRect(x,gy-H*.42,22*u,H*.3);g.beginPath();g.moveTo(x-4*u,gy-H*.42);g.lineTo(x+11*u,gy-H*.48);g.lineTo(x+26*u,gy-H*.42);g.fill()}
        else{g.beginPath();g.arc(x+30*u,gy-H*.3,30*u,Math.PI,0);g.fill();g.fillRect(x,gy-H*.3,60*u,H*.14);g.fillRect(x+27*u,gy-H*.3-42*u,6*u,14*u)}}hillLine(g,TW,gy-H*.1,H*.03,3,4,"#6a3a5a")}
    else if(li===1){let x=8;const pal=["#7a3a5c","#8a4a58","#5c2f68","#9a5a52","#4a2c6a","#83405e"],SG=[["BAR","#ff4d6a"],["ESPRESSO","#ffb03a"],["PIZZA","#ff5a3a"],["GELATO","#4de8ff"],["HOTEL","#c07aff"],["VINO","#ff4db0"],["TABACCHI","#5affb0"]];let sn=bi;while(x<TW-150){const w=(90+R_(x,1)*90)*u,h=H*(.28+R_(x,2)*.22),y=gy-h,col=pal[(R_(x,3)*pal.length)|0];
        g.fillStyle=col;g.fillRect(x,y,w,h);g.fillStyle="rgba(0,0,0,.12)";g.fillRect(x+w-8*u,y,8*u,h);{const lg=g.createLinearGradient(0,gy-h*.55,0,gy);lg.addColorStop(0,"rgba(255,140,70,0)");lg.addColorStop(1,"rgba(255,140,70,.42)");g.fillStyle=lg;g.fillRect(x,y,w,h)}g.fillStyle="#ff9a4a";g.fillRect(x+w-3*u,y,3*u,h);g.fillStyle="#3a1a3e";g.beginPath();g.moveTo(x-6*u,y);g.lineTo(x+w/2,y-h*.12);g.lineTo(x+w+6*u,y);g.closePath();g.fill();
        g.fillStyle="#24102e";for(let i=0;i<w;i+=8*u)g.fillRect(x+i,y-2*u,4*u,3*u);
        const cols=Math.max(2,Math.floor(w/(28*u))),rows=Math.max(2,Math.floor(h/(40*u)));for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const wx=x+(c+.5)*w/cols-6*u,wy=y+18*u+r*(h-30*u)/rows;if(wy>gy-26*u)continue;const lit=R_(x+r,c)<.55;win(wx,wy,12*u,18*u,lit);
          g.fillStyle="#1d3f4a";g.fillRect(wx-6*u,wy,5*u,18*u);g.fillRect(wx+13*u,wy,5*u,18*u);if(r===1&&c%2===0){g.fillStyle="#3a2a20";g.fillRect(wx-8*u,wy+18*u,28*u,3*u);g.fillStyle="#d03a3a";for(let f=0;f<4;f++){g.beginPath();g.arc(wx-4*u+f*7*u,wy+16*u,2.4*u,0,TAU);g.fill()}}}
        g.fillStyle="#ffcf7a";g.fillRect(x+w/2-10*u,gy-30*u,20*u,30*u);g.fillStyle="#2a1230";g.fillRect(x+w/2-1*u,gy-30*u,2*u,30*u);
        // a neon sign over the door
        {const[tx,nc]=SG[sn++%SG.length],fs=Math.min(17*u,w*.8/tx.length*1.5),sx=x+w/2,sy=gy-44*u;g.font=`900 ${fs}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";const tw=g.measureText(tx).width+14*u;g.fillStyle="#120820";g.beginPath();g.roundRect(sx-tw/2,sy-fs*.75,tw,fs*1.5,4*u);g.fill();
          g.save();g.shadowColor=nc;g.shadowBlur=16*u;g.strokeStyle=nc;g.lineWidth=2*u;g.stroke();g.fillStyle=nc;g.fillText(tx,sx,sy+1);g.fillText(tx,sx,sy+1);g.restore();g.fillStyle="#fff3ea";g.font=`700 ${fs}px 'DM Sans',sans-serif`;g.globalAlpha=.65;g.fillText(tx,sx,sy+1);g.globalAlpha=1;
          const gl=g.createRadialGradient(sx,sy,0,sx,sy,70*u);gl.addColorStop(0,nc+"55");gl.addColorStop(1,nc+"00");g.fillStyle=gl;g.fillRect(sx-70*u,sy-70*u,140*u,140*u)}x+=w+(4+R_(x,9)*30)*u}}
    else{for(let x=120;x<TW-120;x+=300*u){g.fillStyle="#1a1418";g.fillRect(x,gy-H*.36,4*u,H*.36);g.beginPath();g.arc(x+2*u,gy-H*.36,10*u,Math.PI,0);g.fill();
        const gl=g.createRadialGradient(x+2*u,gy-H*.355,0,x+2*u,gy-H*.355,60*u);gl.addColorStop(0,"rgba(255,220,140,.55)");gl.addColorStop(1,"rgba(255,220,140,0)");g.fillStyle=gl;g.fillRect(x-60*u,gy-H*.36-60*u,124*u,120*u);g.fillStyle="#ffe6a0";g.beginPath();g.arc(x+2*u,gy-H*.35,5*u,0,TAU);g.fill();
        if(x+300*u<TW-120){const fl=["#1f8a4c","#f6efdc","#c9252b"],y0=gy-H*.34,span=300*u;g.strokeStyle="#2a1a10";g.lineWidth=1.2*u;g.beginPath();for(let i=0;i<=20;i++){const xx=x+span*i/20,yy=y0+Math.sin(Math.PI*i/20)*22*u;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke();
          for(let i=1;i<14;i++){const xx=x+span*i/14,yy=y0+Math.sin(Math.PI*i/14)*22*u;g.fillStyle=fl[i%3];g.beginPath();g.moveTo(xx-6*u,yy);g.lineTo(xx+6*u,yy);g.lineTo(xx,yy+12*u);g.closePath();g.fill()}}}
      for(let x=260*u;x<TW-100;x+=300*u){g.fillStyle="#7a3a20";g.fillRect(x,gy-16*u,26*u,16*u);g.fillStyle="#3a7a2a";g.beginPath();g.arc(x+13*u,gy-20*u,14*u,0,TAU);g.fill();g.fillStyle="#d03a3a";g.beginPath();g.arc(x+8*u,gy-24*u,3*u,0,TAU);g.arc(x+18*u,gy-20*u,3*u,0,TAU);g.fill()}}}
  else if(bi===1){ // the harbour at night
    if(li===0){g.fillStyle="#0a1a34";g.fillRect(0,gy-H*.3,TW,H*.3);hillLine(g,TW,gy-H*.3,H*.05,2,2,"#101c34");for(let i=0;i<40;i++){g.fillStyle=`rgba(255,220,150,${.4+R_(i,1)*.5})`;g.fillRect(R_(i,2)*TW,gy-H*.3-R_(i,3)*H*.05,2*u,2*u)}
        const lx=TW*.6;g.fillStyle="#e8e0d0";g.beginPath();g.moveTo(lx-10*u,gy-H*.3);g.lineTo(lx-6*u,gy-H*.3-70*u);g.lineTo(lx+6*u,gy-H*.3-70*u);g.lineTo(lx+10*u,gy-H*.3);g.fill();g.fillStyle="#c03030";g.fillRect(lx-8*u,gy-H*.3-40*u,16*u,10*u);g.fillStyle="#fff6c0";g.fillRect(lx-5*u,gy-H*.3-80*u,10*u,10*u);
        const bm=g.createLinearGradient(lx,0,lx+200*u,0);bm.addColorStop(0,"rgba(255,250,200,.35)");bm.addColorStop(1,"rgba(255,250,200,0)");g.fillStyle=bm;g.beginPath();g.moveTo(lx,gy-H*.3-75*u);g.lineTo(lx+220*u,gy-H*.3-100*u);g.lineTo(lx+220*u,gy-H*.3-50*u);g.fill();
        for(let i=0;i<120;i++){g.fillStyle=`rgba(180,210,255,${R_(i,5)*.25})`;g.fillRect(R_(i,6)*TW,gy-H*.28+R_(i,7)*H*.27,(6+R_(i,8)*20)*u,1.2*u)}}
    else if(li===1){for(let x=60;x<TW-140;x+=(160+R_(x,1)*120)*u){const w=(70+R_(x,2)*50)*u,y=gy-H*.06,col=pick(["#2a6ab0","#c03a2a","#e8c040","#2a9a7a","#f0f0e8"]);g.fillStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w-12*u,y+16*u);g.lineTo(x+12*u,y+16*u);g.closePath();g.fill();
        g.fillStyle="rgba(255,255,255,.7)";g.fillRect(x+6*u,y+3*u,w-12*u,2*u);g.fillStyle="#3a2a20";g.fillRect(x+w*.45,y-H*.22,2.5*u,H*.22);g.fillStyle="rgba(240,235,220,.85)";g.beginPath();g.moveTo(x+w*.45+3*u,y-H*.21);g.lineTo(x+w*.45+3*u,y-6*u);g.lineTo(x+w*.9,y-6*u);g.closePath();g.fill();
        g.fillStyle="#ffd27a";g.beginPath();g.arc(x+w*.45,y-H*.22,2.5*u,0,TAU);g.fill();g.fillStyle="rgba(255,210,120,.12)";g.fillRect(x+w*.3,y+18*u,w*.3,H*.06)}}
    else{for(let x=80;x<TW-80;x+=(120+R_(x,1)*80)*u){g.fillStyle="#1a1a20";g.fillRect(x,gy-26*u,16*u,26*u);g.beginPath();g.ellipse(x+8*u,gy-26*u,10*u,5*u,0,0,TAU);g.fill();
        if(R_(x,2)<.5){g.fillStyle="#6a4a2a";g.fillRect(x+40*u,gy-30*u,34*u,30*u);g.strokeStyle="#4a2a10";g.lineWidth=2*u;g.strokeRect(x+40*u,gy-30*u,34*u,30*u);g.beginPath();g.moveTo(x+40*u,gy-30*u);g.lineTo(x+74*u,gy);g.stroke()}}
      g.strokeStyle="#c8b080";g.lineWidth=3*u;g.beginPath();for(let x=80;x<TW-80;x+=8){g.lineTo(x,gy-18*u+Math.sin(x/(60*u)*Math.PI)*6*u)}g.stroke()}}
  else if(bi===2){ // the vineyards under the moon
    if(li===0){hillLine(g,TW,gy-H*.24,H*.06,2,3,"#3a2a4a");const cx=TW*.4;g.fillStyle="#2a1e3a";g.fillRect(cx,gy-H*.38,50*u,H*.16);for(let i=0;i<5;i++)g.fillRect(cx+i*11*u,gy-H*.38-8*u,7*u,8*u);g.fillRect(cx+40*u,gy-H*.46,16*u,H*.1);
        g.fillStyle="#ffd27a";g.fillRect(cx+14*u,gy-H*.33,4*u,7*u);g.fillRect(cx+30*u,gy-H*.33,4*u,7*u);hillLine(g,TW,gy-H*.15,H*.05,3,6,"#2e3a3a")}
    else if(li===1){hillLine(g,TW,gy-H*.08,H*.03,2,8,"#24402e");g.strokeStyle="rgba(90,140,70,.5)";g.lineWidth=2*u;for(let r=0;r<5;r++){g.beginPath();for(let x=0;x<=TW;x+=10)g.lineTo(x,gy-H*.07+r*H*.016+Math.sin(x/TW*TAU*2+8)*H*.03*(1-r*.15));g.stroke()}
        for(let x=50;x<TW-60;x+=(70+R_(x,1)*140)*u){const h=(70+R_(x,2)*60)*u;g.fillStyle="#13261a";g.beginPath();g.ellipse(x,gy-H*.06-h/2,h*.13,h/2,0,0,TAU);g.fill();g.fillStyle="#1e3a26";g.beginPath();g.ellipse(x-h*.03,gy-H*.06-h/2,h*.07,h*.45,0,0,TAU);g.fill()}}
    else{g.strokeStyle="#5a3a22";g.lineWidth=3*u;for(let y of[gy-30*u,gy-16*u]){g.beginPath();g.moveTo(40,y);g.lineTo(TW-40,y);g.stroke()}for(let x=40;x<TW-40;x+=60*u){g.fillStyle="#4a2e1a";g.fillRect(x,gy-38*u,6*u,38*u);if(R_(x,1)<.5){g.fillStyle="#5a2a6a";for(let i=0;i<7;i++){g.beginPath();g.arc(x+18*u+(i%3)*5*u,gy-28*u+(i/3|0)*5*u,3*u,0,TAU);g.fill()}g.fillStyle="#3a7a2a";g.beginPath();g.ellipse(x+22*u,gy-34*u,8*u,4*u,.3,0,TAU);g.fill()}}
      for(let x=200*u;x<TW-100;x+=420*u){g.fillStyle="#6a3a1a";g.beginPath();g.ellipse(x,gy-18*u,20*u,18*u,0,0,TAU);g.fill();g.strokeStyle="#3a2a1a";g.lineWidth=2.5*u;for(const d of[-10,10]){g.beginPath();g.ellipse(x+d*u,gy-18*u,4*u,18*u,0,0,TAU);g.stroke()}}}}
  else if(bi===3){ // the Alps in daylight
    if(li===0){for(const[b,a,c,s]of[[gy-H*.42,H*.14,"#8aa0c0",1],[gy-H*.3,H*.12,"#6a80a8",5]]){const P=new Path2D();P.moveTo(0,H);for(let x=0;x<=TW;x+=TW/120){const pk=x/TW*TAU*3;P.lineTo(x,b-Math.abs(Math.sin(pk+s))*a-Math.abs(Math.sin(pk*2.7+s))*a*.35)}P.lineTo(TW,H);P.closePath();
        g.fillStyle=c;g.fill(P);g.save();g.clip(P);const sg=g.createLinearGradient(0,b-a*1.4,0,b-a*.35);sg.addColorStop(0,"#ffffff");sg.addColorStop(.75,"rgba(245,250,255,.95)");sg.addColorStop(1,"rgba(245,250,255,0)");g.fillStyle=sg;g.fillRect(0,b-a*1.5,TW,a*1.2);
        g.fillStyle="rgba(60,80,120,.18)";for(let x=0;x<TW;x+=TW/36){g.beginPath();g.moveTo(x,b-a*1.4);g.lineTo(x+TW/72,b);g.lineTo(x+TW/60,b);g.closePath();g.fill()}g.restore()}}
    else if(li===1){hillLine(g,TW,gy-H*.08,H*.03,2,3,"#e8f0f8");for(let x=40;x<TW-60;x+=(40+R_(x,1)*80)*u){const h=(50+R_(x,2)*50)*u,y=gy-H*.06;g.fillStyle="#1e4a3a";g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h*.32,y);g.lineTo(x-h*.32,y);g.closePath();g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(x,y-h);g.lineTo(x+h*.12,y-h*.62);g.lineTo(x-h*.12,y-h*.62);g.closePath();g.fill()}
        const cx=TW*.55;g.fillStyle="#7a4a2a";g.fillRect(cx,gy-H*.06-50*u,70*u,50*u);g.fillStyle="#fff";g.beginPath();g.moveTo(cx-10*u,gy-H*.06-50*u);g.lineTo(cx+35*u,gy-H*.06-80*u);g.lineTo(cx+80*u,gy-H*.06-50*u);g.fill();g.fillStyle="#ffd27a";g.fillRect(cx+12*u,gy-H*.06-36*u,12*u,12*u);g.fillRect(cx+44*u,gy-H*.06-36*u,12*u,12*u)}
    else{g.fillStyle="#f4f8ff";for(let x=60;x<TW-80;x+=(140+R_(x,1)*120)*u){g.beginPath();g.ellipse(x,gy,50*u,16*u,0,Math.PI,0);g.fill()}for(let x=300*u;x<TW-100;x+=500*u){g.fillStyle="#5a3a22";g.fillRect(x,gy-44*u,5*u,44*u);g.fillStyle="#c03a2a";g.fillRect(x-20*u,gy-44*u,44*u,14*u);g.fillStyle="#fff";g.font=`800 ${9*u}px 'DM Sans',sans-serif`;g.textAlign="center";g.fillText("PASSO",x+2*u,gy-34*u)}}}
  else{ // above the clouds
    if(li===0){for(let i=0;i<220;i++){g.fillStyle=`rgba(255,255,255,${.25+R_(i,1)*.7})`;const s=(R_(i,2)<.92?1:2.2)*u;g.fillRect(R_(i,3)*TW,R_(i,4)*gy*.95,s,s)}
        const px=TW*.7,py=H*.22,pr=34*u;let gr=g.createRadialGradient(px-pr*.4,py-pr*.4,pr*.1,px,py,pr);gr.addColorStop(0,"#ffb0d0");gr.addColorStop(1,"#6a2a8a");g.fillStyle=gr;g.beginPath();g.arc(px,py,pr,0,TAU);g.fill();g.strokeStyle="rgba(255,210,240,.6)";g.lineWidth=3*u;g.beginPath();g.ellipse(px,py,pr*1.7,pr*.35,-.3,0,TAU);g.stroke()}
    else{const n=li===1?9:6,col=li===1?"rgba(170,150,230,.55)":"rgba(230,220,255,.85)";for(let i=0;i<n;i++){const x=(i+.5)*TW/n+R_(i,1)*30,y=gy-(li===1?H*.12:10*u),s=(li===1?60:44)*u;g.fillStyle=col;for(let k=0;k<5;k++){g.beginPath();g.arc(x+(k-2)*s*.55,y-Math.sin(k/4*Math.PI)*s*.45,s*(.45+.2*Math.sin(k*2+i)),0,TAU);g.fill()}}}}}
// ---------- drawing ----------
let COIN=null;function coinSprite(){if(COIN&&COIN.s===Math.round(lay.ppm*.9*lay.dpr))return COIN;const s=Math.max(16,Math.round(lay.ppm*.9*lay.dpr)),c=document.createElement("canvas");c.width=c.height=s;const g=c.getContext("2d"),r=s/2;
  let gr=g.createRadialGradient(r*.7,r*.6,r*.1,r,r,r);gr.addColorStop(0,"#fff4b0");gr.addColorStop(.6,"#f2c232");gr.addColorStop(1,"#b07c10");g.fillStyle=gr;g.beginPath();g.arc(r,r,r*.96,0,TAU);g.fill();g.strokeStyle="#8a5a08";g.lineWidth=s*.05;g.beginPath();g.arc(r,r,r*.78,0,TAU);g.stroke();
  if(typeof faceImg!=="undefined"&&faceImg.complete&&faceImg.naturalWidth){g.save();g.beginPath();g.arc(r,r,r*.7,0,TAU);g.clip();g.globalAlpha=.9;g.drawImage(faceImg,48,36,104,104,r*.3,r*.3,r*1.4,r*1.4);g.globalCompositeOperation="multiply";g.fillStyle="#f2c232";g.fillRect(0,0,s,s);g.restore()}
  else{g.fillStyle="#8a5a08";g.font=`900 ${s*.5}px Georgia,serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("D",r,r*1.05)}
  g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse(r*.65,r*.45,r*.3,r*.12,-.6,0,TAU);g.fill();return COIN={c,s:Math.round(lay.ppm*.9*lay.dpr)}}
function drawPack(g,tier,s){g.save();
  if(tier===0){g.fillStyle="#b8bcc4";g.beginPath();g.moveTo(-.18*s,-.42*s);g.lineTo(.12*s,-.42*s);g.lineTo(.16*s,-.1*s);g.lineTo(.12*s,.32*s);g.lineTo(-.18*s,.32*s);g.lineTo(-.22*s,-.1*s);g.closePath();g.fill();g.fillStyle="#e8ecf2";g.fillRect(-.12*s,-.38*s,.06*s,.66*s);g.fillStyle="#2a2a2a";g.fillRect(-.24*s,-.5*s,.36*s,.08*s);g.beginPath();g.arc(-.03*s,-.54*s,.04*s,0,TAU);g.fill();g.fillStyle="#555";g.fillRect(-.1*s,.32*s,.12*s,.08*s)}
  else if(tier===1){g.fillStyle="#8ad8c0";g.beginPath();g.ellipse(-.04*s,-.06*s,.2*s,.38*s,0,0,TAU);g.fill();g.fillStyle="#c8f2e4";g.beginPath();g.ellipse(-.1*s,-.16*s,.06*s,.2*s,0,0,TAU);g.fill();g.strokeStyle="#dfe4ea";g.lineWidth=.04*s;g.beginPath();g.ellipse(-.04*s,-.06*s,.2*s,.38*s,0,0,TAU);g.stroke();g.fillStyle="#3a3a3a";g.fillRect(-.12*s,.28*s,.14*s,.12*s)}
  else if(tier===2){g.fillStyle="#d8dce4";g.fillRect(-.22*s,-.44*s,.38*s,.76*s);g.fillStyle="#c03030";g.fillRect(-.24*s,-.5*s,.42*s,.1*s);g.fillStyle="#fff";g.beginPath();g.arc(-.03*s,-.18*s,.1*s,0,TAU);g.fill();g.strokeStyle="#222";g.lineWidth=.02*s;g.stroke();g.beginPath();g.moveTo(-.03*s,-.18*s);g.lineTo(.03*s,-.24*s);g.stroke();g.fillStyle="rgba(255,255,255,.6)";g.fillRect(-.18*s,-.4*s,.04*s,.68*s);g.fillStyle="#333";g.fillRect(-.14*s,.32*s,.08*s,.1*s);g.fillRect(.0*s,.32*s,.08*s,.1*s)}
  else if(tier===3){g.fillStyle="#d0101a";g.beginPath();g.roundRect(-.22*s,-.46*s,.4*s,.78*s,.1*s);g.fill();g.fillStyle="#ff4a4a";g.fillRect(-.18*s,-.42*s,.05*s,.68*s);g.fillStyle="#ffd800";g.beginPath();g.moveTo(-.08*s,-.26*s);g.lineTo(.06*s,-.26*s);g.lineTo(.06*s,-.1*s);g.lineTo(-.01*s,-.04*s);g.lineTo(-.08*s,-.1*s);g.closePath();g.fill();g.fillStyle="#111";g.beginPath();g.arc(-.01*s,-.16*s,.025*s,0,TAU);g.fill();g.fillStyle="#9aa0a8";g.fillRect(-.18*s,.32*s,.1*s,.12*s);g.fillRect(.02*s,.32*s,.1*s,.12*s)}
  else{let gr=g.createLinearGradient(-.2*s,0,.2*s,0);gr.addColorStop(0,"#b8820e");gr.addColorStop(.4,"#fff0a0");gr.addColorStop(1,"#c8920e");g.fillStyle=gr;g.beginPath();g.moveTo(-.18*s,.32*s);g.lineTo(-.18*s,-.3*s);g.quadraticCurveTo(-.02*s,-.7*s,.14*s,-.3*s);g.lineTo(.14*s,.32*s);g.closePath();g.fill();
    g.fillStyle="#c03030";g.beginPath();g.moveTo(-.18*s,.1*s);g.lineTo(-.3*s,.38*s);g.lineTo(-.18*s,.3*s);g.fill();g.beginPath();g.moveTo(.14*s,.1*s);g.lineTo(.26*s,.38*s);g.lineTo(.14*s,.3*s);g.fill();g.fillStyle="#9ae0ff";g.beginPath();g.arc(-.02*s,-.18*s,.06*s,0,TAU);g.fill()}
  g.restore()}
// Dueck: Dueck's face on a little body in a red scarf, the jetpack on his back
function drawDueck(g,x,y,s,o){const ground=o.ground,run=o.run||0,tier=o.tier||0;g.save();g.translate(x,y);if(o.rot){g.translate(0,-.8*s);g.rotate(o.rot);g.translate(0,.8*s)}
  const lg=ground?Math.sin(run*TAU):Math.sin(t*3)*.15,ar=ground?-lg:.2+Math.sin(t*4)*.05;
  g.save();g.translate(-.18*s,-1.0*s);drawPack(g,tier,s);g.restore();
  // legs
  g.lineCap="round";g.strokeStyle="#2a2a3a";g.lineWidth=.17*s;for(const k of[1,-1]){const a=(ground?lg*.7*k:.25+lg*k)+(ground?0:.15);g.beginPath();g.moveTo(0,-.62*s);const kx=Math.sin(a)*.3*s,ky=-.62*s+Math.cos(a)*.3*s;g.lineTo(kx,ky);g.lineTo(kx+Math.sin(a+(ground?Math.max(0,-lg*k)*1.2:.6))*.3*s,ky+Math.cos(a+(ground?Math.max(0,-lg*k)*1.2:.6))*.3*s);g.stroke()}
  g.fillStyle="#3a2418";for(const k of[1,-1]){const a=(ground?lg*.7*k:.25+lg*k)+(ground?0:.15),kx=Math.sin(a)*.3*s,ky=-.62*s+Math.cos(a)*.3*s,b=a+(ground?Math.max(0,-lg*k)*1.2:.6),fx=kx+Math.sin(b)*.3*s,fy=ky+Math.cos(b)*.3*s;g.beginPath();g.ellipse(fx+.06*s,fy,.11*s,.06*s,0,0,TAU);g.fill()}
  // body
  g.fillStyle="#f4f0e8";g.beginPath();g.roundRect(-.2*s,-1.12*s,.4*s,.56*s,.12*s);g.fill();g.fillStyle="#d8d2c4";g.fillRect(-.2*s,-.7*s,.4*s,.08*s);g.fillStyle="#2a2a3a";g.fillRect(-.2*s,-.66*s,.4*s,.08*s);
  g.strokeStyle="#5a3a22";g.lineWidth=.05*s;g.beginPath();g.moveTo(-.16*s,-1.08*s);g.lineTo(-.1*s,-.66*s);g.stroke();
  // arm forward, holding the throttle
  g.strokeStyle="#f4f0e8";g.lineWidth=.13*s;g.beginPath();g.moveTo(.05*s,-1.02*s);g.lineTo(.05*s+Math.sin(ar+1)*.26*s,-1.02*s+Math.cos(ar+1)*.26*s);g.lineTo(.05*s+Math.sin(ar+1)*.26*s+.22*s,-1.02*s+Math.cos(ar+1)*.26*s-.04*s);g.stroke();
  g.fillStyle="#f0c8a8";g.beginPath();g.arc(.05*s+Math.sin(ar+1)*.26*s+.24*s,-1.02*s+Math.cos(ar+1)*.26*s-.04*s,.07*s,0,TAU);g.fill();
  // scarf, flapping behind
  const fl=Math.sin(t*14)*.06*s;g.fillStyle="#c9252b";g.beginPath();g.moveTo(-.16*s,-1.14*s);g.lineTo(.16*s,-1.14*s);g.lineTo(.12*s,-1.04*s);g.lineTo(-.14*s,-1.04*s);g.fill();g.beginPath();g.moveTo(-.12*s,-1.12*s);g.quadraticCurveTo(-.4*s,-1.1*s+fl,-.62*s,-1.02*s-fl);g.lineTo(-.6*s,-.94*s-fl);g.quadraticCurveTo(-.38*s,-1.0*s+fl,-.1*s,-1.04*s);g.fill();
  // head: Dueck's face
  const hr=.3*s,hy=-1.42*s;g.fillStyle="#f0c8a8";g.beginPath();g.arc(.02*s,hy,hr,0,TAU);g.fill();
  if(typeof faceImg!=="undefined"&&faceImg.complete&&faceImg.naturalWidth){g.save();g.beginPath();g.arc(.02*s,hy,hr,0,TAU);g.clip();g.drawImage(faceImg,48,36,104,104,.02*s-hr*1.05,hy-hr*1.05,hr*2.1,hr*2.1);g.restore()}
  g.strokeStyle="rgba(40,20,10,.5)";g.lineWidth=.025*s;g.beginPath();g.arc(.02*s,hy,hr,0,TAU);g.stroke();
  // goggles strap and goggles pushed up on the forehead
  g.fillStyle="#3a2a20";g.fillRect(-.26*s,hy-hr*.72,.56*s,.06*s);g.fillStyle="#9ae0ff";g.strokeStyle="#6a4a2a";g.lineWidth=.03*s;for(const dx of[-.06,.12]){g.beginPath();g.arc(dx*s,hy-hr*.7,.07*s,0,TAU);g.fill();g.stroke()}
  g.restore()}
function pineapple(g,x,y,s){g.save();g.translate(x,y);g.fillStyle="#2e7a26";for(let i=-2;i<=2;i++){g.save();g.translate(s*.42,0);g.rotate(Math.PI/2+i*.35);g.beginPath();g.moveTo(-s*.06,0);g.lineTo(0,-s*(.36-.05*Math.abs(i)));g.lineTo(s*.06,0);g.fill();g.restore()}
  g.beginPath();g.ellipse(0,0,s*.46,s*.3,0,0,TAU);g.fillStyle="#d18f22";g.fill();g.save();g.clip();g.strokeStyle="#8a5512";g.lineWidth=s*.035;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*s*.16-s*.5,s*.4);g.lineTo(i*s*.16+s*.5,-s*.4);g.stroke();g.beginPath();g.moveTo(i*s*.16+s*.5,s*.4);g.lineTo(i*s*.16-s*.5,-s*.4);g.stroke()}g.restore();
  g.fillStyle="rgba(255,240,160,.35)";g.beginPath();g.ellipse(-s*.1,-s*.14,s*.22,s*.07,0,0,TAU);g.fill();g.fillStyle="#555";g.fillRect(-s*.6,-s*.12,s*.16,s*.24);g.restore()}
function zapDraw(g,q,toS,ppm){const hx=Math.cos(q.ang)*q.len/2,hy=Math.sin(q.ang)*q.len/2,[ax,ay]=toS(q.x-hx,q.y-hy),[bx,by]=toS(q.x+hx,q.y+hy),dx=bx-ax,dy=by-ay,n=Math.max(6,Math.round(Math.hypot(dx,dy)/(ppm*.25)));
  if(!q.hit){g.globalCompositeOperation="lighter";for(const[w,c,j]of[[ppm*.55,"rgba(70,140,255,.18)",.0],[ppm*.22,"rgba(120,190,255,.5)",.12],[ppm*.07,"rgba(240,250,255,.95)",.16]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap="round";g.lineJoin="round";g.beginPath();g.moveTo(ax,ay);
      for(let i=1;i<n;i++){const k=i/n,o=(Math.random()-.5)*ppm*j*2;g.lineTo(ax+dx*k-dy/Math.hypot(dx,dy)*o,ay+dy*k+dx/Math.hypot(dx,dy)*o)}g.lineTo(bx,by);g.stroke()}g.globalCompositeOperation="source-over"}
  for(const[x,y]of[[ax,ay],[bx,by]]){const r=ppm*.32;let gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,"#ffe2a0");gr.addColorStop(.6,"#c07a2a");gr.addColorStop(1,"#6a3a10");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
    g.fillStyle=q.hit?"#333":"#bfe8ff";g.beginPath();g.arc(x,y,r*.42,0,TAU);g.fill();if(!q.hit){g.globalCompositeOperation="lighter";g.fillStyle="rgba(120,190,255,.35)";g.beginPath();g.arc(x,y,r*1.4,0,TAU);g.fill();g.globalCompositeOperation="source-over"}}}
function cup(g,x,y,s){g.save();g.translate(x,y);g.globalCompositeOperation="lighter";g.fillStyle=`rgba(255,200,120,${.18+.08*Math.sin(t*6)})`;g.beginPath();g.arc(0,0,s*.75,0,TAU);g.fill();g.globalCompositeOperation="source-over";
  g.fillStyle="#f4f0e8";g.beginPath();g.ellipse(0,s*.26,s*.42,s*.08,0,0,TAU);g.fill();g.fillStyle="#fff";g.beginPath();g.moveTo(-s*.26,-s*.1);g.lineTo(s*.26,-s*.1);g.lineTo(s*.2,s*.22);g.lineTo(-s*.2,s*.22);g.closePath();g.fill();
  g.strokeStyle="#fff";g.lineWidth=s*.06;g.beginPath();g.arc(s*.3,s*.04,s*.1,-1.4,1.4);g.stroke();g.fillStyle="#5a3018";g.beginPath();g.ellipse(0,-s*.1,s*.26,s*.06,0,0,TAU);g.fill();g.fillStyle="#c98a4a";g.beginPath();g.ellipse(-s*.05,-s*.11,s*.12,s*.03,0,0,TAU);g.fill();
  g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=s*.04;for(let i=0;i<2;i++){g.beginPath();const ox=(i-.5)*s*.16;for(let k=0;k<6;k++)g.lineTo(ox+Math.sin(t*5+k+i)*s*.05,-s*.18-k*s*.08);g.stroke()}g.restore()}
function scene(g,W,H,dpr,live){const{ppm,gy}=lay;g.setTransform(dpr,0,0,dpr,0,0);const sh=shake>0?rr(-1,1)*shake*10*U:0,sv=shake>0?rr(-1,1)*shake*10*U:0;g.translate(sh,sv);
  const dist=R?R.dist:0,c0=R?cam():0,bi=bioAt(dist),nx=BIO[bi+1],mix=nx?cl((dist-(nx.at-140))/140,0,1):0;
  const toS=(wx,wy)=>[(wx-c0)*ppm,gy-wy*ppm];
  // sky
  const sky=(b,al)=>{const s=BIO[b].sky,gr=g.createLinearGradient(0,0,0,gy);gr.addColorStop(0,s[0]);gr.addColorStop(.4,s[1]);gr.addColorStop(.75,s[2]);gr.addColorStop(1,s[3]);g.globalAlpha=al;g.fillStyle=gr;g.fillRect(-20,-20,W+40,gy+40);
    const sx=W*.78,sy=H*(BIO[b].night?.18:.3),r=(BIO[b].night?22:40)*U,gl=g.createRadialGradient(sx,sy,0,sx,sy,r*4);gl.addColorStop(0,BIO[b].sun);gl.addColorStop(.25,BIO[b].sun+"55");gl.addColorStop(1,BIO[b].sun+"00");g.fillStyle=gl;g.fillRect(sx-r*4,sy-r*4,r*8,r*8);g.fillStyle=BIO[b].sun;g.beginPath();g.arc(sx,sy,r,0,TAU);g.fill();
    if(BIO[b].night){g.fillStyle="rgba(0,0,0,.12)";g.beginPath();g.arc(sx+r*.3,sy-r*.2,r*.8,0,TAU);g.fill();for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${(.3+sr(i,b)*.6)*(.7+.3*Math.sin(t*2+i))})`;g.fillRect(sr(i,1)*W,sr(i,2)*gy*.6,1.5,1.5)}}g.globalAlpha=1};
  sky(bi,1);if(mix>0)sky(bi+1,mix);
  // the three strips
  for(let li=0;li<3;li++){const par=[.08,.3,.62][li];for(const[b,al]of mix>0?[[bi,1],[bi+1,mix]]:[[bi,1]]){const s=strip(b,li),off=((dist*ppm*par)%s.TW+s.TW)%s.TW;g.globalAlpha=al;for(let x=-off;x<W;x+=s.TW)g.drawImage(s.c,x,0,s.TW,H);g.globalAlpha=1}
    if(li===0){g.fillStyle=BIO[mix>.5&&nx?bi+1:bi].fog;g.fillRect(0,0,W,gy)}}
  // the ground, piece by piece, matching the place it's in
  const k0=Math.floor(c0),k1=Math.ceil(c0+W/ppm)+1;for(let k=k0;k<=k1;k++){const b=bioAt(k),[x]=toS(k,0),w=ppm+1;
    if(b===0){g.fillStyle="#5a4a3e";g.fillRect(x,gy,w,H-gy);for(let r=0;r<3;r++)for(let c=0;c<2;c++){g.fillStyle=sr(k*3+r,c)<.5?"#7a6656":"#6a5848";g.beginPath();g.roundRect(x+c*w/2+(r%2)*w/4+2,gy+4+r*(H-gy)/3,w/2-4,(H-gy)/3-5,4);g.fill()}}
    else if(b===1){g.fillStyle="#6a4a2a";g.fillRect(x,gy,w,H-gy);g.fillStyle="#7a5a36";g.fillRect(x+2,gy+3,w-4,(H-gy)*.4);g.fillStyle="#3a2414";g.fillRect(x+w-2,gy,2,H-gy);g.fillStyle="#2a1a0e";g.beginPath();g.arc(x+w*.2,gy+8,2,0,TAU);g.arc(x+w*.8,gy+8,2,0,TAU);g.fill()}
    else if(b===2){g.fillStyle="#7a5a3a";g.fillRect(x,gy,w,H-gy);g.fillStyle="#8a6a46";for(let i=0;i<3;i++){g.beginPath();g.arc(x+sr(k,i)*w,gy+6+sr(k,i+3)*(H-gy-10),2+sr(k,i+6)*3,0,TAU);g.fill()}g.fillStyle="#3a6a2a";g.fillRect(x,gy-3,w,5)}
    else if(b===3){g.fillStyle="#e8f0fa";g.fillRect(x,gy,w,H-gy);g.fillStyle="#fff";g.beginPath();g.ellipse(x+w/2,gy+2,w*.6,6,0,Math.PI,0);g.fill();g.fillStyle="rgba(120,150,200,.25)";g.fillRect(x,gy+(H-gy)*.5,w,2)}
    else{g.fillStyle="#d8d0f4";g.fillRect(x,gy,w,H-gy);g.fillStyle="#f4f0ff";for(let i=0;i<2;i++){g.beginPath();g.arc(x+i*w/2+w/4,gy+4+sr(k,i)*4,w*.34,0,TAU);g.fill()}}}
  g.fillStyle="rgba(0,0,0,.18)";g.fillRect(0,gy,W,4);
  const g0=g,ik=INK.layer(g),lk=mix>.5&&nx?bi+1:bi,ink=()=>{if(!ik)return;g=g0;INK.show(g,"neon",ik,{t,still:!live,floor:lk<2?gy/H:undefined,...(lk===3?{grade:.1,bloom:.5,vig:.3,sat:1.12}:{})})};if(ik)g=ik;
  if(!R){drawDueck(g,W*.3,gy-ppm*4,ppm,{tier:jtS().pk});ink();return}
  // best-distance flag
  if(R.best>30){const[bx]=toS(R.best,0);if(bx>-20&&bx<W+20){g.strokeStyle="rgba(255,216,74,.7)";g.setLineDash([6,6]);g.lineWidth=2;g.beginPath();g.moveTo(bx,gy);g.lineTo(bx,0);g.stroke();g.setLineDash([]);g.fillStyle="#ffd84a";g.beginPath();g.moveTo(bx,gy-ppm*3);g.lineTo(bx+ppm*1.2,gy-ppm*2.7);g.lineTo(bx,gy-ppm*2.4);g.fill();
    g.fillStyle="#2a1a0a";g.font=`900 ${Math.round(11*U)}px 'DM Sans',sans-serif`;g.textAlign="left";g.fillText(L("BEST","RECORD"),bx+3,gy-ppm*2.62)}}
  // pickups
  const cs=coinSprite(),csz=ppm*.9;for(const c of coins){const[x,y]=toS(c.x,c.y);if(x<-csz||x>W+csz)continue;const sx=Math.abs(Math.cos(t*4+c.x*.7));g.drawImage(cs.c,x-csz*sx/2,y-csz/2,csz*Math.max(.15,sx),csz)}
  for(const c of cups){const[x,y]=toS(c.x,c.y);cup(g,x,y+Math.sin(t*3+c.x)*ppm*.12,ppm)}
  for(const c of rings){const[x,y]=toS(c.x,c.y);g.save();g.translate(x,y);g.globalAlpha=c.got?.25:1;g.globalCompositeOperation="lighter";g.lineWidth=ppm*.22;g.strokeStyle=`rgba(90,255,200,${.5+.3*Math.sin(t*8)})`;g.beginPath();g.ellipse(0,0,ppm*.45,ppm*1.4,0,0,TAU);g.stroke();
    g.lineWidth=ppm*.07;g.strokeStyle="#eafff6";g.stroke();g.fillStyle="rgba(120,255,210,.5)";g.font=`900 ${Math.round(ppm*.8)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("»",0,0);g.restore()}
  for(const c of bubbles){const[x,y]=toS(c.x,c.y+Math.sin(t*2.5)*.15),r=ppm*.55;let gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,"#ffffff");gr.addColorStop(.7,"rgba(220,240,255,.8)");gr.addColorStop(1,"rgba(150,200,255,.5)");g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.font=`${Math.round(r)}px sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("🛡️",x,y+1)}
  // hazards
  for(const q of zaps){const[x]=toS(q.x,0);if(x<-q.len*ppm||x>W+q.len*ppm)continue;zapDraw(g,q,toS,ppm)}
  for(const l of lasers){const[,y]=toS(0,l.y),oven=(x,f)=>{g.save();g.translate(x,y);g.scale(f,1);g.fillStyle="#7a3a22";g.beginPath();g.roundRect(-ppm*.1,-ppm*.6,ppm*1.1,ppm*1.2,ppm*.3);g.fill();g.fillStyle=l.st==="fire"?"#ffe08a":"#2a0a04";g.beginPath();g.arc(ppm*.5,0,ppm*.32,0,TAU);g.fill();
      if(l.st==="warn"){g.fillStyle=`rgba(255,120,40,${.4+.4*Math.sin(t*20)})`;g.beginPath();g.arc(ppm*.5,0,ppm*.2,0,TAU);g.fill()}g.restore()};
    if(l.st==="warn"){g.strokeStyle=`rgba(255,90,40,${.35+.3*Math.sin(t*18)})`;g.lineWidth=2;g.setLineDash([10,8]);g.beginPath();g.moveTo(ppm,y);g.lineTo(W-ppm,y);g.stroke();g.setLineDash([])}
    else{g.globalCompositeOperation="lighter";const f=.85+.15*Math.sin(t*40);for(const[w,c]of[[ppm*1.1,"rgba(255,90,20,.25)"],[ppm*.6,"rgba(255,160,60,.55)"],[ppm*.22,"rgba(255,250,220,.95)"]]){g.fillStyle=c;g.fillRect(ppm*.6,y-w*f/2,W-ppm*1.2,w*f)}g.globalCompositeOperation="source-over"}
    oven(0,1);oven(W,-1)}
  for(const m of miss){if(m.st==="fly"){const[x,y]=toS(m.x,m.y);pineapple(g,x,y,ppm*1.1)}else{const[,y]=toS(0,m.y),x=W-ppm*.9,p=m.st==="lock"?.5+.5*Math.sin(t*40):.5+.5*Math.sin(t*12);
      g.fillStyle=`rgba(220,30,20,${.6+.4*p})`;g.beginPath();g.arc(x,y,ppm*.5,0,TAU);g.fill();g.fillStyle="#fff";g.font=`900 ${Math.round(ppm*.7)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText("!",x,y+1);if(m.st==="lock"){g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.arc(x,y,ppm*.68,0,TAU);g.stroke()}}}
  // particles
  for(const p of parts){const[x,y]=toS(p.x,p.y),r=p.r*ppm;if(p.glow){g.globalCompositeOperation="lighter";g.globalAlpha=cl(p.life*4,0,1);g.fillStyle=p.c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalCompositeOperation="source-over"}else{g.globalAlpha=cl(p.life*1.5,0,1)*(p.smoke?.8:1);g.fillStyle=p.c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}g.globalAlpha=1;
  // Dueck
  const[px,py]=toS(R.dist,R.y),z=jtS();if(R.turbo>0){g.globalCompositeOperation="lighter";for(let i=1;i<6;i++){g.globalAlpha=.12*(6-i)/5;drawDueck(g,px-i*ppm*.5,py,ppm,{tier:z.pk,ground:R.ground,run:R.run})}g.globalAlpha=1;g.globalCompositeOperation="source-over"}
  if(R.thrust&&st==="play"){const f=PK[z.pk].fl,fx=px-.18*ppm-.04*ppm,fy=py-.55*ppm,len=ppm*(R.turbo>0?1.6:1)*(.9+Math.random()*.3);g.globalCompositeOperation="lighter";const gr=g.createLinearGradient(fx,fy,fx-len*.3,fy+len);gr.addColorStop(0,f[0]);gr.addColorStop(.35,f[1]);gr.addColorStop(1,f[2]+"00");
    g.fillStyle=gr;g.beginPath();g.moveTo(fx-ppm*.12,fy);g.quadraticCurveTo(fx-len*.25,fy+len*.6,fx-len*.3,fy+len);g.quadraticCurveTo(fx+ppm*.05,fy+len*.5,fx+ppm*.1,fy);g.fill();const gl=g.createRadialGradient(fx,fy+ppm*.2,0,fx,fy+ppm*.2,ppm*1.4);gl.addColorStop(0,f[1]+"66");gl.addColorStop(1,f[1]+"00");g.fillStyle=gl;g.fillRect(fx-ppm*1.4,fy-ppm*1.2,ppm*2.8,ppm*2.8);g.globalCompositeOperation="source-over"}
  if(!(R.inv>0&&Math.sin(t*40)>0))drawDueck(g,px,py,ppm,{tier:z.pk,ground:R.ground&&st==="play",run:R.run,rot:st==="dead"?R.tv:0});
  if(R.sh>0&&st==="play"){g.strokeStyle=`rgba(180,230,255,${.5+.2*Math.sin(t*6)})`;g.lineWidth=3;g.fillStyle="rgba(180,230,255,.12)";g.beginPath();g.arc(px,py-.8*ppm,ppm*1.05,0,TAU);g.fill();g.stroke();if(R.sh>1){g.lineWidth=1.5;g.beginPath();g.arc(px,py-.8*ppm,ppm*1.2,0,TAU);g.stroke()}}
  ink();g.setTransform(dpr,0,0,dpr,0,0);
  if(R.turbo>0){g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=2;for(let i=0;i<14;i++){const y=sr(i,Math.floor(t*20))*H,x=sr(i+9,Math.floor(t*20))*W;g.beginPath();g.moveTo(x,y);g.lineTo(x-120*U,y);g.stroke()}}
  for(const p of pops){const[x,y]=toS(p.x,p.y);g.globalAlpha=cl(p.life*2,0,1);g.font=`900 ${Math.round(18*U)}px 'DM Sans',sans-serif`;g.textAlign="center";g.textBaseline="middle";g.lineWidth=4*U;g.strokeStyle="rgba(10,10,30,.7)";g.strokeText(p.txt,x+sh,y+sv);g.fillStyle=p.c;g.fillText(p.txt,x+sh,y+sv)}g.globalAlpha=1;
  if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*.6})`;g.fillRect(0,0,W,H)}
  if(live)hud(g,W,H)}
function tbBtn(){const{W,H}=lay,r=30*U;return{x:W-r-16*U,y:H-r-28*U,r}}
function hud(g,W,H){if(DEMO)return;const u=U,out=(s,x,y,f,c,al="left")=>{g.font=f;g.textAlign=al;g.textBaseline="top";g.lineWidth=5*u;g.lineJoin="round";g.strokeStyle="rgba(10,8,24,.7)";g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
  out(nf(R.dist)+" m",16*u,12*u,`900 ${Math.round(36*u)}px 'DM Sans',sans-serif`,"#fff6e0");out(L("Best ","Record ")+nf(Math.max(R.best,R.dist|0))+" m",18*u,54*u,`700 ${Math.round(13*u)}px 'DM Sans',sans-serif`,"#ffd84a");
  const cs=coinSprite();g.drawImage(cs.c,16*u,76*u,20*u,20*u);out(nf(R.coins),42*u,77*u,`800 ${Math.round(17*u)}px 'DM Sans',sans-serif`,"#fff2a0");
  // espresso gauge
  const gw=Math.min(220*u,W*.32),gx=W-gw-16*u,gy_=16*u,gh=16*u,k=R.fuel/R.tank;out(L("ESPRESSO","ESPRESSO"),gx,gy_-1,`800 ${Math.round(10*u)}px 'DM Sans',sans-serif`,"#ffe0b0");
  g.fillStyle="rgba(20,10,6,.65)";g.beginPath();g.roundRect(gx,gy_+13*u,gw,gh,8*u);g.fill();const gr=g.createLinearGradient(gx,0,gx+gw,0);gr.addColorStop(0,"#6a3018");gr.addColorStop(1,"#c98a4a");g.fillStyle=k<.2&&Math.sin(t*10)>0?"#e0402a":gr;g.beginPath();g.roundRect(gx+2*u,gy_+15*u,Math.max(0,(gw-4*u)*k),gh-4*u,6*u);g.fill();
  g.fillStyle="rgba(255,240,220,.35)";g.fillRect(gx+6*u,gy_+16*u,Math.max(0,(gw-12*u)*k),2*u);
  // turbo charges and shields
  let x=gx;for(let i=0;i<R.tbMax;i++){out("⚡",x,gy_+34*u,`${Math.round(16*u)}px sans-serif`,i<R.tb?"#9ae0ff":"rgba(255,255,255,.25)");if(i>=R.tb){g.fillStyle="rgba(20,10,6,.55)";g.fillRect(x,gy_+34*u,18*u,20*u)}x+=20*u}
  if(R.sh>0)out("🛡️×"+R.sh,x+6*u,gy_+34*u,`700 ${Math.round(15*u)}px sans-serif`,"#bfe8ff");
  if(st==="play"){const b=tbBtn(),on=R.tb>0&&R.turbo<=0;g.globalAlpha=on?1:.45;g.fillStyle=R.turbo>0?"rgba(90,200,255,.85)":"rgba(20,30,60,.6)";g.beginPath();g.arc(b.x,b.y,b.r,0,TAU);g.fill();g.strokeStyle="rgba(180,230,255,.8)";g.lineWidth=2.5*u;g.stroke();
    g.font=`${Math.round(26*u)}px sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.fillText("⚡",b.x,b.y+1);g.font=`900 ${Math.round(11*u)}px 'DM Sans',sans-serif`;g.fillText("Shift",b.x,b.y+b.r+10*u);g.globalAlpha=1}
  if(st==="play"&&jtS().runs<2&&R.dist<60){g.globalAlpha=.8+Math.sin(t*5)*.2;out(L("HOLD the mouse, finger or Space to fly · let go to fall","TIENI PREMUTO mouse, dito o Spazio per volare · lascia per scendere"),W/2,H*.62,`900 ${Math.round(15*u)}px 'DM Sans',sans-serif`,"#ffffff","center");g.globalAlpha=1}
  if(paused){g.fillStyle="rgba(10,8,24,.55)";g.fillRect(0,0,W,H);out(L("Paused","In pausa"),W/2,H*.4,`900 ${Math.round(40*u)}px 'DM Sans',sans-serif`,"#fff","center");out(L("Click or press Space to carry on","Clicca o premi Spazio per continuare"),W/2,H*.4+50*u,`700 ${Math.round(15*u)}px 'DM Sans',sans-serif`,"#ffe0b0","center")}}
function render(){if(!cv)return;const g=cv.getContext("2d"),{W,H,dpr}=lay;if(!W)return;scene(g,W,H,dpr,1)}
function layout(F){const f=F&&F.film?F:$("jtField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const ppm=H/VH;lay={W,H,dpr,ppm,gy:H-ppm*1.1};U=cl(Math.min(W,H)/560,.62,1.4);layers={};COIN=null}
function frame(now){raf=0;if(!open)return;let dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;
  // small steps so nothing is skipped at speed
  const n=Math.ceil(dt/.017);for(let i=0;i<n;i++)step(dt/n);render();uiT-=dt;if(uiT<=0){uiT=.3;ui()}raf=requestAnimationFrame(frame)}
function msg(s,sec){const m=$("jtMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
// ---------- cards and side panel ----------
function card(){const z=jtS(),o=ov();
  if(st==="over"){o.innerHTML=`<div class="tdcard pzcard jtcard"><h2>${R.nb?L("New record!","Nuovo record!"):L("Crash landing","Atterraggio di fortuna")}</h2><p>${R.why||""}</p>
    <div class="pzbig">${nf(R.d)} m<small>${L("flown","di volo")}</small></div>
    <dl class="pzres"><dt>${L("Dueck coins","Monete Dueck")}</dt><dd>${nf(R.coins)}</dd><dt>${L("Got as far as","Arrivato a")}</dt><dd>${N(BIO[bioAt(R.d)].n)}</dd><dt>${L("Best","Record")}</dt><dd>${nf(z.best)} m</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>+${fmt(R.paid)}</dd></dl>
    <div class="pzmodes bbone"><button class="tdbtn go" data-go id="jtGo">${L("Fly again","Vola ancora")}</button></div></div>`;return}
  const nextB=BIO.find(b=>b.at>z.best);
  o.innerHTML=`<div class="tdcard pzcard jtcard"><h2>Espresso <i>Jet</i></h2><p>${L("Dueck has strapped Nonna's moka pot to his back and filled it with espresso. Fly him out of the old town, past the harbour, over the vineyards and the Alps. Hold to fly, let go to fall, and grab every cup of espresso you can: when the tank runs dry you're on foot.","Dueck si è legato la moka della Nonna alla schiena e l'ha riempita di espresso. Fallo volare fuori dal centro storico, oltre il porto, sopra i vigneti e le Alpi. Tieni premuto per volare, lascia per scendere, e prendi ogni tazzina che puoi: quando il serbatoio è vuoto vai a piedi.")}</p>
    <ul class="pzlegend jtleg"><li><b>☕</b><span><b>${L("Espresso","Espresso")}</b>${L("Fills the tank. It also refills slowly while you run.","Riempie il serbatoio. Si ricarica piano anche correndo.")}</span></li><li><b>⚡</b><span><b>Turbo</b>${L("Shift or the button: a burst of speed that smashes through anything","Shift o il pulsante: uno scatto che sfonda tutto")}</span></li>
    <li><b>🍍</b><span><b>${L("Pineapple rockets","Razzi ananas")}</b>${L("Watch the right edge for the warning","Guarda l'avviso sul bordo destro")}</span></li><li><b>»</b><span><b>${L("Boost rings","Anelli di spinta")}</b>${L("Fly through for speed and espresso","Attraversali per velocità ed espresso")}</span></li></ul>
    <div class="pzmodes bbone"><button class="pzmode" data-go id="jtGo"><b>${L("Fly","Vola")}</b><small>${N(PK[z.pk].n)} · ${L("tank","serbatoio")} ${PK[z.pk].tank}s${nextB?" · "+L("next stop: ","prossima tappa: ")+N(nextB.n)+" ("+nf(nextB.at)+" m)":""}</small><em>${L("Best","Record")} ${nf(z.best)} m</em></button></div></div>`}
let shopKey="";
function ui(force){const z=jtS();$("jtCash").textContent=fmt(S.d);$("jtBest").textContent=nf(z.best)+" m";const m=PK[z.pk].m;
  $("jtRound").innerHTML=R&&(st==="play"||st==="dead")?`<dt>${L("Distance","Distanza")}</dt><dd>${nf(R.dist)} m</dd><dt>${L("Coins","Monete")}</dt><dd>${nf(R.coins)}</dd><dt>${L("Place","Luogo")}</dt><dd>${N(BIO[bioAt(R.dist)].n)}</dd><dt>${L("Duecks at the end","Dueck alla fine")}</dt><dd>+${fmt(Math.round(((R.dist|0)*PAYM+R.coins*PAYC)*base()*m))}</dd>`
    :`<dt>${L("Pay","Paga")}</dt><dd>${fmt(Math.round(100*PAYM*base()*m))} / 100 m</dd><dt>${L("Coins","Monete")}</dt><dd>${fmt(Math.round(10*PAYC*base()*m))} / 10</dd><dt>${L("Jetpack","Jetpack")}</dt><dd>${N(PK[z.pk].n)}</dd>`;
  const aff=[...PK.map((q,i)=>q.cost&&i===z.own+1&&S.d>=priceOf(q.cost)?1:0),...Object.keys(UPG).map(k=>z[k]<UPG[k].max&&S.d>=priceOf(UPG[k].cost(z[k]))?1:0)].join("");
  const k=[z.pk,z.own,z.tb,z.mag,z.hel,aff,Math.round(Math.log10(base())*20),LANG].join("|");
  if(k!==shopKey||force){shopKey=k;$("jtShop").innerHTML=PK.map((q,i)=>{const own=i<=z.own,c=q.cost?priceOf(q.cost):0;
    return`<div class="fsrow"><div><b><i class="pzsw" style="--a:${q.fl[1]};--b:${q.fl[2]}"></i>${N(q.n)}</b><span>${L("Tank","Serbatoio")} ${q.tank}s · ${L("push","spinta")} ${Math.round(q.th*100)}% · ${L("pays","paga")} ×${q.m}</span></div>${i===z.pk?`<button class="tdbtn alt" disabled>${L("Strapped on","Indossato")}</button>`:own?`<button class="tdbtn alt" data-use="${i}">${L("Use","Usa")}</button>`:i===z.own+1?`<button class="tdbtn" data-buy="${i}" ${S.d<c?"disabled":""}>${L("Buy","Compra")}<br><small>${fmt(c)} Dueck</small></button>`:`<button class="tdbtn" disabled>🔒</button>`}</div>`}).join("");
    $("jtUpg").innerHTML=Object.entries(UPG).map(([k,q])=>{const lv=z[k],c=lv<q.max?priceOf(q.cost(lv)):0;return`<div class="fsrow"><div><b>${N(q.n)} ${lv}/${q.max}</b><span>${N(q.d)}</span></div>${lv<q.max?`<button class="tdbtn" data-up="${k}" ${S.d<c?"disabled":""}>${L("Buy","Compra")}<br><small>${fmt(c)} Dueck</small></button>`:`<button class="tdbtn alt" disabled>${L("Maxed","Al massimo")}</button>`}</div>`}).join("")}
  $("jtRec").innerHTML=`<dt>${L("Farthest","Più lontano")}</dt><dd>${nf(z.best)} m</dd><dt>${L("Flights","Voli")}</dt><dd>${nf(z.runs)}</dd><dt>${L("Total distance","Distanza totale")}</dt><dd>${nf(z.far)} m</dd><dt>${L("Coins collected","Monete raccolte")}</dt><dd>${nf(z.coins)}</dd><dt>${L("Zappers smashed","Fili distrutti")}</dt><dd>${nf(z.zaps)}</dd><dt>${L("Farthest place","Luogo più lontano")}</dt><dd>${N(BIO[z.bio].n)}</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>${fmt(z.earned)}</dd>`}
function labels(){$("jtRoundH").textContent=L("This flight","Questo volo");$("jtShopH").textContent=L("Jetpacks","Jetpack");$("jtUpgH").textContent=L("Upgrades","Potenziamenti");$("jtRecH").textContent=L("Records","Record");
  $("jtHelp").innerHTML=L("<b>Hold</b> the mouse button, your finger or <b>Space</b> to fly; let go to fall. Flying burns <b>espresso</b>: grab the cups to top up, and the tank refills slowly while you run along the ground. Dodge the <b>zappers</b>, the <b>pineapple rockets</b> (a warning shows on the right first) and the <b>oven beams</b>. <b>Shift</b>, <b>→</b> or the <b>⚡</b> button fires a turbo that smashes through anything; every 60 coins earns one back. Bigger jetpacks hold more espresso and push harder, so you fly farther. Distance and coins pay Duecks. <b>P</b> pauses.","<b>Tieni premuto</b> il mouse, il dito o <b>Spazio</b> per volare; lascia per scendere. Volare consuma <b>espresso</b>: prendi le tazzine, e il serbatoio si ricarica piano mentre corri a terra. Schiva i <b>fili elettrici</b>, i <b>razzi ananas</b> (prima appare un avviso a destra) e i <b>raggi del forno</b>. <b>Shift</b>, <b>→</b> o il pulsante <b>⚡</b> lancia un turbo che sfonda tutto; ogni 60 monete ne riguadagni uno. I jetpack più grandi tengono più espresso e spingono di più, così voli più lontano. Distanza e monete pagano Dueck. <b>P</b> mette in pausa.")}
$("jtShop").addEventListener("click",e=>{const z=jtS(),b=e.target.closest("[data-buy],[data-use]");if(!b)return;
  if(b.dataset.use!=null){z.pk=cl(+b.dataset.use,0,z.own);SFX.chip();ui(true);if(st!=="play"&&st!=="dead")card();return}
  const i=+b.dataset.buy;if(i!==z.own+1)return;const c=priceOf(PK[i].cost);if(S.d<c)return;S.d-=c;z.own=i;z.pk=i;SFX.coin();msg(L(`New jetpack: ${N(PK[i].n)}`,`Nuovo jetpack: ${N(PK[i].n)}`),2);ui(true);if(st!=="play"&&st!=="dead")card()});
$("jtUpg").addEventListener("click",e=>{const z=jtS(),b=e.target.closest("[data-up]");if(!b)return;const k=b.dataset.up,q=UPG[k];if(!q||z[k]>=q.max)return;const c=priceOf(q.cost(z[k]));if(S.d<c)return;S.d-=c;z[k]++;SFX.coin();ui(true)});
// ---------- window and input ----------
function openJT(){closeAllWins();open=true;$("jtw").hidden=false;hideTip();cv=$("jtcv");hold=keyHold=false;paused=false;labels();if(st!=="play"&&st!=="dead"){st="menu";R=null;card()}
  requestAnimationFrame(()=>{layout();lastF=0;if(!raf)raf=requestAnimationFrame(frame)});ui(true)}
function closeJT(){if(R&&(st==="play"||st==="dead")){R.why="";finish()}open=false;$("jtw").hidden=true;hold=keyHold=false;ov().innerHTML="";st="menu";R=null;coins=[];zaps=[];miss=[];lasers=[];parts=[];layers={}}
const fld=$("jtField"),rel=e=>{const r=fld.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let ptrs=new Set();
fld.addEventListener("pointerdown",e=>{if(e.target.closest(".tdcard"))return;if(st!=="play")return;e.preventDefault();if(paused){paused=false;return}
  if(e.button===2){turbo();return}const[x,y]=rel(e),b=tbBtn();if(Math.hypot(x-b.x,y-b.y)<b.r+8*U){turbo();return}if(e.button>0)return;ptrs.add(e.pointerId);hold=true;try{fld.setPointerCapture(e.pointerId)}catch(_){}});
const up=e=>{ptrs.delete(e.pointerId);if(!ptrs.size)hold=false};fld.addEventListener("pointerup",up);fld.addEventListener("pointercancel",up);fld.addEventListener("contextmenu",e=>e.preventDefault());
ov().addEventListener("click",e=>{if(e.target.closest("[data-go]"))newRun()});
addEventListener("keydown",e=>{if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.stopPropagation();const k=e.key;if(k==="Escape"){closeJT();return}
  if((k===" "||k==="Enter")&&(st==="menu"||st==="over")){e.preventDefault();const go=$("jtGo");if(go)go.click();return}
  if(st!=="play")return;if(k===" "||k==="ArrowUp"||k==="w"||k==="W"){e.preventDefault();if(paused){paused=false;return}keyHold=true}
  if(k==="Shift"||k==="ArrowRight"||k==="e"||k==="E"||k==="b"||k==="B"||k==="d"||k==="D"){e.preventDefault();turbo()}if(k==="p"||k==="P")paused=!paused},true);
addEventListener("keyup",e=>{if(!open)return;const k=e.key;if(k===" "||k==="ArrowUp"||k==="w"||k==="W")keyHold=false},true);
addEventListener("blur",()=>{if(!open)return;hold=keyHold=false;ptrs.clear();if(st==="play")paused=true});
document.addEventListener("visibilitychange",()=>{if(open&&document.hidden&&st==="play")paused=true});
addEventListener("resize",()=>{if(open)layout()});
$("jtClose").onclick=closeJT;
// a still for the games room card
function mini(c){if(open)return;const sv={lay,U,t,st,R,coins,zaps,cups,rings,bubbles,miss,lasers,parts,pops,layers,COIN};const W=c.width,H=c.height,ppm=H/VH;lay={W,H,dpr:1,ppm,gy:H-ppm*1.1};U=.62;t=2;st="play";layers={};COIN=null;
  R={dist:120,v:12,y:4.6,vy:3,fuel:4,tank:5,th:1,coins:37,tb:1,tbMax:2,turbo:0,ring:0,sh:0,inv:0,ground:0,run:0,best:0,thrust:true,tv:0};const c0=cam();
  coins=[];for(let i=0;i<9;i++)coins.push({x:c0+W*.55/ppm+i*.9,y:6.4+Math.sin(i*.6)*1.2,got:0});zaps=[{x:c0+W*.88/ppm,y:3.2,len:3.6,ang:Math.PI/2,spin:0,hit:0}];cups=[{x:c0+W*.48/ppm,y:2.4}];rings=[];bubbles=[];miss=[{st:"fly",x:c0+W*.75/ppm,y:9}];lasers=[];pops=[];parts=[];
  for(let i=0;i<14;i++)parts.push({x:R.dist-.45-i*.05,y:R.y+.5-i*.12,vx:0,vy:0,r:.2-i*.008,c:pick(PK[0].fl),life:1,glow:1});
  const g=c.getContext("2d");scene(g,W,H,1,0);g.font="900 26px 'DM Sans',sans-serif";g.textAlign="left";g.textBaseline="alphabetic";g.lineWidth=5;g.strokeStyle="rgba(10,8,24,.7)";g.strokeText("ESPRESSO JET",14,34);g.fillStyle="#fff6e0";g.fillText("ESPRESSO JET",14,34);
  ({lay,U,t,st,R,coins,zaps,cups,rings,bubbles,miss,lasers,parts,pops,layers,COIN}=sv)}
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"jet",cv:()=>cv,
 load(F){cv=$("jtcv");const z=jtS();z.own=z.pk=PK.length-1;z.mag=UPG.mag.max;layout(F);newRun()},
 shot(i){newRun();R.dist=[30,3900,6100][i];R.nextX=R.dist+6;R.cupAt=R.ringAt=R.bubAt=R.lasAt=1e9;R.y=[1,5,4][i];R.boost=[14,24,30][i];film.h=6;for(let k=0;k<5;k++)chunk();if(i)for(let k=0;k<3;k++)miss.push({y:2+k*3,warn:.1+k*.35,lock:.1,x:0,st:"warn",trk:0})},
 run(dt,i,q){if(i){R.turbo=2}else{R.turbo=q>.62?2:0;R.inv=0}R.fuel=R.tank;R.tb=3;const T_=5+Math.sin(t*(i?3.1:2.4)+i)*3.4;hold=R.y+R.vy*.22<T_;if(!i&&!R.turbo)for(const z of zaps)if(Math.abs(z.x-R.dist)<9)z.x-=99;const n=Math.ceil(dt/.017);for(let k=0;k<n;k++)step(dt/n);st="play";if(i){R.lasAt=1e9;if(Math.random()<dt*2.4)miss.push({y:rr(1,9.4),warn:.05,lock:.05,x:0,st:"warn",trk:0})}pops=[];msgT=9;$("jtMsg").textContent="";render()},
 off(){hold=false;R=null;st="menu";coins=[];zaps=[];miss=[];lasers=[];parts=[];pops=[];cups=[];rings=[];bubbles=[];shake=flash=0}};
return{film,open:openJT,close:closeJT,get isOpen(){return open},mini,stats:jtS,_dbg:()=>({get R(){return R},get st(){return st},set hold(v){hold=v},get zaps(){return zaps},get miss(){return miss},get lasers(){return lasers},get coins(){return coins},newRun,step,render,turbo,finish,get paused(){return paused},set paused(v){paused=v},BIO})}})();