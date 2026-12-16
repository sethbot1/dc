// Functions the game calls before the file that defines them has loaded. In the old single-file page
// the browser hoisted every top-level function, so order never mattered. They live here so each file can load in order.
// ---- from 03-casino.js
function kPay(stake,back){S.d+=back;const pl=back-stake;S.kas.net+=pl;S.kas.played+=stake;if(pl>0){S.total+=pl;S.all+=pl;S.ever+=pl;S.kas.best=Math.max(S.kas.best,pl)}return pl}
// ---- from 03-casino.js
function coinRain(n){if(PERF)n=Math.min(n,12);const box=$("coins");for(let i=0;i<n;i++){const c=document.createElement("i");c.className="coin";c.style.left=Math.random()*100+"vw";c.style.animationDuration=(1.4+Math.random()*1.6)+"s";c.style.animationDelay=Math.random()*.8+"s";box.appendChild(c);setTimeout(()=>c.remove(),4000)}}
// ---- from 03-casino.js
function slAutoBtns(){$("slAuto10").textContent=slAuto>0?L(`Stop (${slAuto})`,`Ferma (${slAuto})`):L("Auto ×10","Auto ×10");$("slAuto50").hidden=slAuto>0}
// ---- from 04-horse-racing.js
function renderRace(){if(!RC)return;if(rState==="run"&&rRace&&performance.now()-rRace.last>1500)raceKick();const R=RC,open=rState==="card";
  $("rTitle").innerHTML=`${L("Race","Corsa")} ${R.no}<small>${R.dist} m, ${L("going","terreno")}: ${R.going[0].toLowerCase()}</small>`;
  const has=(i,t)=>rBets.some(b=>b.i===i&&b.type===t)?" has":"";
  $("rcard").innerHTML=`<tr><th>#</th><th>${L("Horse","Cavallo")}</th><th class="hide-s">${L("Form","Forma")}</th><th>${L("Win","Vincente")}</th><th>${L("Place","Piazzato")}</th><th>${L("Show","Terzo")}</th></tr>`+
    R.hs.map((h,i)=>`<tr><td><span class="silk" style="background:linear-gradient(135deg,${h.silk[0]} 55%,${h.silk[1]} 55%)">${h.no}</span></td><td class="hn"><b>${h.nm}</b><small>${STY[h.sty]}</small></td><td class="hide-s" style="font-family:var(--fm);color:var(--mt)">${h.form}</td>`+
      [["w",h.ow],["p",h.op],["s",h.os]].map(([t,o])=>`<td><button class="ob${has(i,t)}" data-i="${i}" data-t="${t}"${open?"":" disabled"}>${oddsTxt(o)}×</button></td>`).join("")+`</tr>`).join("");
  const TN={w:L("Win","Vincente"),p:L("Place","Piazzato"),s:L("Show","Terzo")};
  const tot=rBets.reduce((a,b)=>a+b.amt,0);
  $("rslip").innerHTML=rBets.length?rBets.map((b,k)=>{const h=R.hs[b.i],o=b.type==="w"?h.ow:b.type==="p"?h.op:h.os;
      const res=b.won==null?(open?`<button class="x" data-k="${k}" aria-label="${L("Remove bet","Togli puntata")}">✕</button>`:`<span class="w">${L("pays","paga")} ${fmt(b.amt*o)}</span>`):`<span class="w ${b.won?"up":"dn"}">${b.won?"+"+fmt(b.amt*o):"-"+fmt(b.amt)}</span>`;
      return`<li><span class="silk" style="width:22px;height:22px;font-size:10px;background:${h.silk[0]}">${h.no}</span><span>${TN[b.type]} · ${fmt(b.amt)} <small style="color:var(--mt)">@ ${oddsTxt(o)}×</small></span>${res}</li>`}).join("")+`<li><b>${L("Total staked","Totale puntato")}</b><span class="w">${fmt(tot)}</span></li>`
    :`<li style="color:var(--mt)">${L("No bets yet. Press an odds button on the race card.","Nessuna puntata. Premi una quota sulla scheda della corsa.")}</li>`;
  $("rGo").hidden=!open;$("rGo").textContent=rBets.length?L("Start the race","Via alla corsa"):L("Watch without betting","Guarda senza puntare");
  $("rFast").hidden=rState!=="run";$("rFast").textContent=rFast?L("Normal speed","Velocità normale"):L("Fast-forward","Avanti veloce");$("rNext").hidden=rState!=="done"}
// ---- from 04-horse-racing.js
function rlBet(k){if(k[0]==="n")return{nums:[+k.slice(1)],x:36};
  const f={red:n=>RLRED.has(n),black:n=>!RLRED.has(n),odd:n=>n%2===1,even:n=>n%2===0,low:n=>n<=18,high:n=>n>18,
    d1:n=>n<=12,d2:n=>n>12&&n<=24,d3:n=>n>24,c1:n=>n%3===1,c2:n=>n%3===2,c3:n=>n%3===0}[k];
  const nums=[];for(let n=1;n<=36;n++)if(f(n))nums.push(n);return{nums,x:k[0]==="d"||k[0]==="c"?3:2}}
// ---- from 04-horse-racing.js
function rlRender(){document.querySelectorAll("#rlTab .rc").forEach(b=>{const v=RL.bets[b.dataset.k];let c=b.querySelector(".chp");
    if(v){if(!c){c=document.createElement("span");c.className="chp";b.appendChild(c)}c.textContent=fmt(v)}else if(c)c.remove()});
  $("rlTot").textContent=fmt(rlTot());const busy=RL.busy;
  $("rlSpin").disabled=busy||!rlTot();$("rlClear").disabled=busy||!rlTot();$("rlDbl").disabled=busy||!rlTot();
  $("rlRebet").disabled=busy||!RL.last||!!rlTot();
  $("rlSpin").textContent=busy?L("No more bets…","Rien ne va plus…"):L("Spin the wheel","Gira la ruota");
  const H=RL.hist;$("rlHist").innerHTML=H.length?H.slice(0,18).map(n=>`<i class="${rlCol(n)}">${n}</i>`).join(""):`<span class="rlhl">${L("No spins yet","Ancora nessun giro")}</span>`;
  const c={r:0,b:0,g:0};H.forEach(n=>c[rlCol(n)]++);const t=H.length||1;
  $("rlSplitL").textContent=H.length?L(`Last ${H.length}: ${c.r} red · ${c.b} black · ${c.g} zero`,`Ultimi ${H.length}: ${c.r} rossi · ${c.b} neri · ${c.g} zero`):"";
  $("rlBars").innerHTML=H.length?`<i class="r" style="width:${c.r/t*100}%"></i><i class="g" style="width:${c.g/t*100}%"></i><i class="b" style="width:${c.b/t*100}%"></i>`:"";
  $("rlBars").hidden=!H.length}
// ---- from 04-horse-racing.js
function rlClearHits(){document.querySelectorAll("#rlTab .rc").forEach(b=>b.classList.remove("hit","dim"))}
// ---- from 04-horse-racing.js
function rlRand(){try{const a=new Uint32Array(1);let x;do{crypto.getRandomValues(a);x=a[0]}while(x>=4294967296-4294967296%37);return x%37}catch(e){return Math.floor(Math.random()*37)}}
// ---- from 04-horse-racing.js
async function rlSpin(){if(RL.busy)return;const tot=rlTot();if(!tot){toast(L("No bets","Nessuna puntata"),L("Put a chip on the table first.","Metti prima una fiche sul tavolo."));return}
  RL.busy=true;RL.last={...RL.bets};rlClearHits();rlRender();
  const n=RLO[rlRand()],idx=RLO.indexOf(n);
  $("rlNum").className="rn q";$("rlNum").textContent="?";$("rlMsg").innerHTML=L("The ball is rolling…","La pallina gira…");
  const T=PERF?3200:7000,w0=RL.wA,W=(2.2+Math.random()*.8)*Math.PI*2;
  // the ball runs the other way round; it must end at the drawn pocket on the wheel
  const rel0=RL.rel,rEnd=idx*RLSEG+(Math.random()-.5)*RLSEG*.35;
  let D=((rel0-rEnd)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);D+=Math.PI*2*(PERF?4:7);
  const t0=performance.now();let lastTick=0,bounces=[.6,.66,.71,.75];
  RL.show=true;SFX.hiss(T*.5/1000,700,.6,.05);
  await new Promise(res=>{function fr(now){const t=Math.min(1,(now-t0)/T);
    RL.wA=w0+W*rlEase(t);
    const tb=Math.min(1,t/.8),eb=1-Math.pow(1-tb,2.4);let rel=rel0-D*eb;
    // the drop: the ball leaves the track and bounces over the frets before it settles
    let r=0;if(t>.55){const s=Math.min(1,(t-.55)/.25);r=s;const bo=Math.abs(Math.sin(s*Math.PI*3.5))*(1-s)*.35;r=Math.max(0,s-bo);rel+=Math.sin(s*20)*(1-s)*RLSEG*.8}
    RL.rel=rel;RL.bR=r;
    if(bounces.length&&t>=bounces[0]){bounces.shift();SFX.tone(1900+Math.random()*500,.03,"square",.03)}
    if(t<.8&&now-lastTick>Math.max(35,240*eb)){lastTick=now;if(t>.5)SFX.tick()}
    rlDraw();if(t<1)requestAnimationFrame(fr);else res()}requestAnimationFrame(fr)});
  RL.rel=rEnd;RL.bR=1;rlDraw();
  // settle the bets
  let back=0;const won=[];
  for(const[k,v]of Object.entries(RL.bets)){const b=rlBet(k);if(b.nums.includes(n)){back+=v*b.x;won.push(k)}else if(n===0&&RLEVEN.has(k))back+=v/2}
  const pl=kPay(tot,back);S.kas.rl=(S.kas.rl||0)+1;RL.hist.unshift(n);if(RL.hist.length>100)RL.hist.length=100;
  const col={r:L("Red","Rosso"),b:L("Black","Nero"),g:L("Zero","Zero")}[rlCol(n)];
  $("rlNum").className="rn "+rlCol(n);$("rlNum").textContent=n;
  const desc=n?`${col} · ${n%2?L("odd","dispari"):L("even","pari")} · ${n<=18?"1–18":"19–36"}`:L("Zero. Even-money bets get half back.","Zero. Le puntate semplici riprendono metà.");
  $("rlMsg").innerHTML=(pl>0?`<span class="up">${L("You win","Vinci")} +${fmt(pl)}</span>`:pl===0?L("Even. You got your stake back.","Pari. Riprendi la puntata."):back>0?`<span class="dn">${L("Lost","Perso")} ${fmt(-pl)}</span> <span style="color:#cfe3d4">(${fmt(back)} ${L("back","indietro")})</span>`:`<span class="dn">${L("Lost","Perso")} ${fmt(tot)}</span>`)+`<small>${desc}</small>`;
  document.querySelectorAll("#rlTab .rc").forEach(b=>{const k=b.dataset.k;const covers=k[0]==="n"?+k.slice(1)===n:n!==0&&rlBet(k).nums.includes(n);b.classList.toggle("hit",covers);b.classList.toggle("dim",!covers)});
  setTimeout(()=>{if(!RL.busy&&!rlTot())document.querySelectorAll("#rlTab .rc.dim").forEach(b=>b.classList.remove("dim"))},2500);
  if(pl>0){if(pl>=tot*10){SFX.big();coinRain(40)}else{SFX.win(pl>=tot*2?2:1);if(pl>=tot*2)coinRain(14)}}else if(pl<0)SFX.lose(back>0);else SFX.push();
  RL.bets={};RL.busy=false;rlRender();kHead()}
// ---- from 04-horse-racing.js
function rlDraw(){const cv=$("rlcv");if(!cv||!cv.offsetWidth)return;const dpr=Math.min(2,devicePixelRatio||1),S2=cv.offsetWidth;
  if(cv.width!==Math.round(S2*dpr)){cv.width=cv.height=Math.round(S2*dpr)}
  const g=cv.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);const c=S2/2,R=S2/2-2;g.clearRect(0,0,S2,S2);
  const at=(a,r)=>[c+Math.sin(a)*r,c-Math.cos(a)*r];
  // bowl
  let gr=g.createRadialGradient(c,c,R*.6,c,c,R);gr.addColorStop(0,"#6b3518");gr.addColorStop(.7,"#4a220e");gr.addColorStop(1,"#2a1206");
  g.fillStyle=gr;g.beginPath();g.arc(c,c,R,0,7);g.fill();
  g.strokeStyle="#d4a64a";g.lineWidth=R*.025;g.beginPath();g.arc(c,c,R*.985,0,7);g.stroke();
  // ball track
  gr=g.createRadialGradient(c,c,R*.82,c,c,R*.96);gr.addColorStop(0,"#3a1a0b");gr.addColorStop(.5,"#8a4f2a");gr.addColorStop(1,"#5a2d12");
  g.fillStyle=gr;g.beginPath();g.arc(c,c,R*.955,0,7);g.arc(c,c,R*.82,0,7,true);g.fill();
  g.strokeStyle="rgba(255,230,170,.35)";g.lineWidth=1;g.beginPath();g.arc(c,c,R*.82,0,7);g.stroke();
  // pockets (rotate with the wheel)
  const ro=R*.81,ri=R*.6,rp=R*.52;
  for(let i=0;i<37;i++){const a0=RL.wA+(i-.5)*RLSEG,a1=a0+RLSEG,n=RLO[i];
    g.fillStyle=n===0?"#1f8a4a":RLRED.has(n)?"#b3242b":"#1a1412";
    g.beginPath();g.arc(c,c,ro,a0-Math.PI/2,a1-Math.PI/2);g.arc(c,c,ri,a1-Math.PI/2,a0-Math.PI/2,true);g.fill();
    g.fillStyle=n===0?"#156536":RLRED.has(n)?"#7e161b":"#0c0908";
    g.beginPath();g.arc(c,c,ri,a0-Math.PI/2,a1-Math.PI/2);g.arc(c,c,rp,a1-Math.PI/2,a0-Math.PI/2,true);g.fill()}
  g.strokeStyle="#d9b25e";g.lineWidth=Math.max(1,R*.008);
  for(let i=0;i<37;i++){const a=RL.wA+(i-.5)*RLSEG,[x0,y0]=at(a,rp),[x1,y1]=at(a,ro);g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
  g.beginPath();g.arc(c,c,ro,0,7);g.stroke();g.beginPath();g.arc(c,c,ri,0,7);g.stroke();g.beginPath();g.arc(c,c,rp,0,7);g.stroke();
  g.fillStyle="#fff";g.font=`600 ${Math.max(8,R*.068)}px 'DM Mono',ui-monospace,monospace`;g.textAlign="center";g.textBaseline="middle";
  for(let i=0;i<37;i++){const a=RL.wA+i*RLSEG,[x,y]=at(a,(ro+ri)/2);g.save();g.translate(x,y);g.rotate(a);g.fillText(RLO[i],0,0);g.restore()}
  // cone and turret
  gr=g.createRadialGradient(c-R*.1,c-R*.12,R*.05,c,c,rp);gr.addColorStop(0,"#b0703c");gr.addColorStop(.6,"#7a4320");gr.addColorStop(1,"#4b250f");
  g.fillStyle=gr;g.beginPath();g.arc(c,c,rp*.97,0,7);g.fill();
  g.strokeStyle="rgba(255,220,150,.25)";g.lineWidth=1;for(const k of[.7,.45])g.beginPath(),g.arc(c,c,rp*k,0,7),g.stroke();
  g.save();g.translate(c,c);g.rotate(RL.wA);gr=g.createLinearGradient(-R*.3,0,R*.3,0);gr.addColorStop(0,"#8d6a24");gr.addColorStop(.5,"#ffe39a");gr.addColorStop(1,"#8d6a24");g.fillStyle=gr;
  for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(-R*.025,0);g.lineTo(R*.025,0);g.lineTo(R*.012,-R*.3);g.arc(0,-R*.3,R*.03,0,7);g.lineTo(-R*.012,-R*.3);g.closePath();g.fill()}
  g.beginPath();g.arc(0,0,R*.07,0,7);g.fill();g.restore();
  // diamonds on the track
  g.fillStyle="#e9d6a6";for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8,[x,y]=at(a,R*.885);g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-R*.03);g.lineTo(R*.012,0);g.lineTo(0,R*.03);g.lineTo(-R*.012,0);g.fill();g.restore()}
  // the ball
  if(RL.show){const br=R*.905+(R*.565-R*.905)*RL.bR,[x,y]=at(RL.wA+RL.rel,br),bs=R*.035;
    g.fillStyle="rgba(0,0,0,.35)";g.beginPath();g.arc(x+bs*.3,y+bs*.4,bs,0,7);g.fill();
    gr=g.createRadialGradient(x-bs*.35,y-bs*.35,bs*.1,x,y,bs);gr.addColorStop(0,"#fff");gr.addColorStop(1,"#c9c4b8");g.fillStyle=gr;g.beginPath();g.arc(x,y,bs,0,7);g.fill()}}
// ---- from 05-casino-window.js
function closeKas(){if(rState==="run"){rFast=true;renderRace()}kOpen=false;$("kwin").hidden=true;slAuto=0;slAutoBtns()}
// ---- from 05-casino-window.js
function kHead(){$("kCash").textContent=fmt(S.d);$("slCred").textContent=fmt(S.d);const n=S.kas.net;$("kNet").innerHTML=S.kas.played?`${L("Casino","Casinò")}: <span class="${n>=0?"up":"dn"}">${n>=0?"+":"-"}${fmt(Math.abs(n))}</span>`:""}
// ---- from 05-casino-window.js
function closeAllWins(){if(typeof mOpen!=="undefined"&&mOpen)closeMkt();if(cOpen)closeCx();if(kOpen)closeKas();if(typeof TD!=="undefined"&&TD.isOpen)TD.close();if(typeof FS!=="undefined"&&FS.isOpen)FS.close();if(typeof MF!=="undefined"&&MF.isOpen)MF.close();if(typeof SK!=="undefined"&&SK.isOpen)SK.close();if(typeof FB!=="undefined"&&FB.isOpen)FB.close();if(typeof PZ!=="undefined"&&PZ.isOpen)PZ.close();if(typeof NS!=="undefined"&&NS.isOpen)NS.close();if(typeof DC!=="undefined"&&DC.isOpen)DC.close();if(typeof COD!=="undefined"&&COD.isOpen)COD.close();if(typeof FAM!=="undefined"&&FAM.isOpen)FAM.close();if(typeof BB!=="undefined"&&BB.isOpen)BB.close();if(typeof JT!=="undefined"&&JT.isOpen)JT.close();if(typeof LO!=="undefined"&&LO.isOpen)LO.close();if(typeof SL!=="undefined"&&SL.isOpen)SL.close();if(typeof KQ!=="undefined"&&KQ.isOpen)KQ.close();if(typeof MTO!=="undefined"&&MTO.isOpen)MTO.close();if(typeof GDH!=="undefined"&&GDH.isOpen)GDH.close();if(typeof GM!=="undefined"&&GM.open)closeGames()}
// ---- from 18-il-salto.js
function openGames(){closeAllWins();GM.open=true;$("gmw").hidden=false;hideTip();renderGames()}
// ---- from 18-il-salto.js
function closeGames(){GM.open=false;$("gmw").hidden=true}
// ---- from 18-il-salto.js
function renderGames(){const bbs=BB.stats(),jts=JT.stats(),nf_=n=>Math.round(n||0).toLocaleString(LANG==="it"?"it-IT":"en-US"),sl=TD.slots().filter(Boolean),td=S.td||{},fs=FS.stats(),mf=MF.stats(),sk=SK.stats(),fb=FB.stats(),pz=PZ.stats(),ns=NS.stats(),nf=(NS.stats().fr&&typeof NS.stats().fr==="object")?NS.stats().fr:{},dc=DC.stats(),sls=SL.stats();
  $("gmGrid").innerHTML=`<button class="gmcard" data-game="gh"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag ghtag">${L("Shooter · 3D · PC","Sparatutto · 3D · PC")}</span><b>Golden Dueck Heist</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("The Golden Dueck sits in a glass case in the bonus room of a real house, and a crew of private security in black suits guards it. Pick the front lock, shoot out the back slider or sneak in through the open garage, take out the guards with a rifle, a silenced pistol or a knife, grab the duck and get back to the van before the backup SUV arrives.","Il Dueck d'Oro è in una teca nella stanza giochi di una vera casa, sorvegliato da guardie private in completo nero. Scassina la porta, spara alla vetrata sul retro o entra dal garage aperto, elimina le guardie con fucile, pistola silenziata o coltello, prendi il papero e torna al furgone prima che arrivino i rinforzi.")}</p>
    <div class="gmst"><span>${L("Heists","Colpi")} <b>${nf_(GDH.stats().wins)}</b></span><span>${L("Best time","Record")} <b>${GDH.stats().best?Math.floor(GDH.stats().best/60)+":"+String(GDH.stats().best%60).padStart(2,"0"):"—"}</b></span><span>${L("Takedowns","Eliminati")} <b>${nf_(GDH.stats().kills)}</b></span></div>
    <span class="gmplay">${GDH.pcok?L("Break in!","Entra!"):L("Needs a PC","Serve un PC")}</span></div></button>
    <button class="gmcard" data-game="cr"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag crtag">${L("Endless runner · 3D","Corsa infinita · 3D")}</span><b>Corri, Dueck!</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("Dueck grabbed the last cannolo off the trattoria counter and ran without paying, and the waiter in the black vest wants it back. Run forever through the old town, the market, the piazza at night and the Tuscan hills: dodge gelato carts and buses, roll under signs, ride the bus roofs, and grab espresso, magnets, sneakers and golden pizza. Your best score goes on the world leaderboard.","Dueck ha preso l'ultimo cannolo dal banco della trattoria ed è scappato senza pagare, e il cameriere col gilet nero lo rivuole. Corri all'infinito per il centro storico, il mercato, la piazza di notte e le colline toscane: schiva carretti dei gelati e autobus, rotola sotto le insegne, corri sui tetti degli autobus e prendi espresso, calamite, scarpe e pizza d'oro. Il tuo record va nella classifica mondiale.")}</p>
    <div class="gmst"><span>${L("Best","Record")} <b>${nf_(MTO.stats().best)}</b></span><span>${L("Farthest","Più lontano")} <b>${nf_(MTO.stats().far)} m</b></span><span>${L("Coins","Monete")} <b>${nf_(MTO.stats().coins)}</b></span></div>
    <span class="gmplay">${MTO.pcok?L("Run!","Via!"):L("Needs WebGL","Serve WebGL")}</span></div></button>
    <button class="gmcard" data-game="kq"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag kqtag">${L("Trivia · rare answers","Quiz · risposte rare")}</span><b>Dueckillion</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("Seven open prompts, 25 seconds each: name something with stripes, a fruit that is red, something round and sweet. Any right answer counts, but the rarer it is, the deeper you dive into the ocean. A Daily Dive that's the same for everyone, 1,000 numbered dives and endless random ones, made from 36,000 answers, with rarity that comes from what real players said.","Sette domande aperte, 25 secondi ciascuna: una cosa a strisce, un frutto rosso, una cosa rotonda e dolce. Ogni risposta giusta vale, ma più è rara, più scendi nell'oceano. Un'immersione del giorno uguale per tutti, 1.000 immersioni numerate e infinite a caso, con 36.000 risposte e una rarità basata su quello che rispondono i giocatori veri.")}</p>
    <div class="gmst"><span>${L("Dives","Immersioni")} <b>${KQ.stats().played}/1000</b></span><span>🔥 <b>${KQ.stats().streak}</b></span><span>${L("Deepest","Più profonda")} <b>${nf_(KQ.stats().best)} m</b></span></div>
    <span class="gmplay">${L("Dive in","Tuffati")}</span></div></button>
    <button class="gmcard" data-game="sl"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag plat">${L("Platformer · 2.5D","Piattaforme · 2.5D")}</span><b>Il Salto</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("Dueck himself runs, jumps and wall-jumps through 20 levels in real 3D: Tuscan hills, the wine cellar, his own classroom, Venice at night, Nonna's kitchen, the Alps and the Pineapple King's castles. Stomp pineapples, kick snail shells, throw pizza and find the golden slices. Works on phones too.","Dueck in persona corre, salta e rimbalza sui muri in 20 livelli in vero 3D: colline toscane, la cantina, la sua aula, Venezia di notte, la cucina della Nonna, le Alpi e i castelli del Re Ananas. Schiaccia ananas, calcia gusci di lumaca, lancia pizza e trova i tranci d'oro. Funziona anche sul telefono.")}</p>
    <div class="gmst"><span>${L("Levels","Livelli")} <b>${sls.lv}/20</b></span><span>${L("Golden slices","Tranci d'oro")} <b>${sls.pz}/60</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(sls.earned)}</b></span></div>
    <span class="gmplay">${SL.glok?L("Play","Gioca"):L("Needs WebGL 2","Serve WebGL 2")}</span></div></button>
    <button class="gmcard" data-game="td"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag">${L("Tower defense","Tower defense")}</span><b>Difesa Dueck</b>
    <p>${L("Mice, pigeons, food critics and the tax man are marching on the trattoria. Build towers, survive 30 waves, and earn Duecks for every wave you clear.","Topi, piccioni, critici e l'esattore marciano sulla trattoria. Costruisci torri, resisti a 30 ondate e guadagna Dueck per ogni ondata superata.")}</p>
    <div class="gmst"><span>${L("Saved games","Partite salvate")} <b>${sl.length}/3</b></span>${sl.length?`<span>${L("Furthest","Più lontano")} <b>${L("wave","ondata")} ${Math.max(...sl.map(x=>x.wave))}</b></span>`:""}<span>${L("Wins","Vittorie")} <b>${td.wins||0}</b></span></div>
    <span class="gmplay">${sl.length?L("Play · continue or start new","Gioca · continua o nuova"):L("Play","Gioca")}</span></div></button>
    <button class="gmcard" data-game="fs"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag sea">${L("Fishing","Pesca")}</span><b>La Pesca</b>
    <p>${L("Drop your line off the harbour wall and follow it down: sardines in the shallows, red coral and lobsters on the reef wall, a sunken galleon, glowing anglerfish in the dark, and the Crystal Dueck at the bottom of the abyss. Better rods go deeper.","Cala la lenza dal molo e seguila giù: sardine in superficie, corallo rosso e aragoste sulla parete, un galeone affondato, pesci pescatori luminosi nel buio e il Dueck di Cristallo in fondo all'abisso. Le canne migliori scendono più giù.")}</p>
    <div class="gmst"><span>${L("Caught","Pescati")} <b>${fmt(fs.n||0)}</b></span><span>${L("Journal","Diario")} <b>${Object.keys(fs.sp||{}).length}/${FS.total}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(fs.earned||0)}</b></span></div>
    <span class="gmplay">${L("Go fishing","Vai a pescare")}</span></div></button>
    <button class="gmcard" data-game="mf"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag mob">${FAM.pcok?L("Open world · 3D","Mondo aperto · 3D"):L("Crime caper","Crimine")}</span><span class="gmupd">${L("UPDATE!","NOVITÀ!")}</span><b>La Famiglia</b>
    <p>${FAM.pcok?L("A whole Italian harbour city in 3D. Walk into the gun shop, the pizzeria, the bank, the casino and the church, steal any car, shoot it out with the Rossi family in an 8-mission story, and outrun the police, the helicopter and the army.","Un'intera città di mare italiana in 3D. Entra nell'armeria, nella pizzeria, in banca, al casinò e in chiesa, ruba qualsiasi auto, affronta la famiglia Rossi in una storia di 8 missioni e semina polizia, elicottero ed esercito."):L("A whole Italian island to run: walk the streets, steal any car, rise through the family in a 9-mission story ending in a bank heist, buy properties, tune your cars and outrun the police, the helicopter and the army.","Un'intera isola italiana da conquistare: cammina per le strade, ruba qualsiasi auto, scala la famiglia in una storia di 9 missioni che finisce con un colpo in banca, compra proprietà, elabora le tue auto e semina polizia, elicottero ed esercito.")}</p>
    <div class="gmst"><span>${L("Rank","Grado")} <b>${MF.rank()}</b></span><span>${L("Jobs","Lavori")} <b>${fmt(mf.jobs)}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(mf.earned)}</b></span></div>
    <span class="gmplay">${L("Join the family","Entra in famiglia")}</span></div></button>
    <button class="gmcard" data-game="sk"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag snow">${L("Ski tricks","Trucchi sugli sci")}</span><b>La Discesa</b>
    <p>${L("Race down the Dolomites from dawn to dark: backflips off kickers, grabs over cliffs, rail grinds and snowman smashing, with an avalanche on your heels. Every run pays Duecks.","Scendi dalle Dolomiti dall'alba alla notte: salti mortali dai trampolini, prese sopra le rocce, binari e pupazzi di neve, con una valanga alle calcagna. Ogni discesa paga Dueck.")}</p>
    <div class="gmst"><span>${L("Best","Record")} <b>${Math.round(sk.best||0).toLocaleString(LANG==="it"?"it-IT":"en-US")}</b></span><span>${L("Furthest","Più lontano")} <b>${Math.round(sk.far||0)} m</b></span><span>${L("Goals","Obiettivi")} <b>${(sk.gd||[]).length}/18</b></span></div>
    <span class="gmplay">${L("Hit the slopes","Sulle piste")}</span></div></button>
    <button class="gmcard" data-game="fb"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag turf">${L("Football","Football")}</span><b>La Meta</b>
    <p>${L("Arcade American football under the lights: call the play, throw the deep ball, juke the safety. Take the Ducks through a season and win the Golden Dueck Bowl. Touchdowns and wins pay Duecks.","Football americano arcade sotto i riflettori: scegli lo schema, lancia lungo, salta il safety con una finta. Porta i Paperi in fondo alla stagione e vinci il Golden Dueck Bowl. Touchdown e vittorie pagano Dueck.")}</p>
    <div class="gmst"><span>${L("Season","Stagione")} <b>${fb.yr}</b></span><span>${L("Record","Bilancio")} <b>${fb.wins}–${fb.loss}</b></span><span>${L("Titles","Titoli")} <b>${fb.titles}</b></span></div>
    <span class="gmplay">${L("Kick off","Calcio d'inizio")}</span></div></button>
    <button class="gmcard" data-game="pz"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag pza">${L("Slicing","Affettare")}</span><b>Dueck's Pizzeria</b>
    <p>${L("The oven is roaring and the orders are flying across the kitchen. Swipe to slice pizzas, tomatoes, mushrooms and cheese in mid-air, chain combos, and never, ever slice the pineapple. Every point pays Duecks.","Il forno è al massimo e gli ordini volano per la cucina. Trascina per tagliare al volo pizze, pomodori, funghi e formaggio, concatena combo e mai, mai tagliare l'ananas. Ogni punto paga Dueck.")}</p>
    <div class="gmst"><span>${L("Best","Record")} <b>${Math.max(pz.bc,pz.br).toLocaleString(LANG==="it"?"it-IT":"en-US")}</b></span><span>${L("Sliced","Tagliati")} <b>${fmt(pz.sliced)}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(pz.earned)}</b></span></div>
    <span class="gmplay">${L("Start slicing","Inizia a tagliare")}</span></div></button>
    <button class="gmcard" data-game="ns"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag fear">${L("Horror · 2D","Horror · 2D")}</span><b>Night Shift at Dueck's</b>
    <p>${L("Take the night guard job at the pizzeria. After closing, the animatronics, all wearing Dueck's face, roam the halls. Watch the cameras, shut the doors, save your power and survive until 6 AM. Every night survived pays Duecks.","Fai la guardia notturna in pizzeria. Dopo la chiusura gli animatronici, tutti con la faccia di Dueck, girano per i corridoi. Guarda le telecamere, chiudi le porte, risparmia energia e resisti fino alle 6. Ogni notte superata paga Dueck.")}</p>
    <div class="gmst"><span>${L("Best night","Notte migliore")} <b>${ns.best||"–"}</b></span><span>${L("Survived","Superate")} <b>${fmt(ns.wins)}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(ns.earned)}</b></span></div>
    <span class="gmplay">${L("Clock in","Inizia il turno")}</span></div></button>
    <button class="gmcard" data-game="nsfr"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag dcpc">${L("Horror · 3D","Horror · 3D")}</span><b>Night Shift: Free Roam</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("No office this time. The power's out and you're on foot with a flashlight. Find the five breakers, keep Nonna's tape playing, and get out through the front doors while the animatronics hunt you through the whole pizzeria in 3D.","Niente ufficio stavolta. È saltata la corrente e sei a piedi con una torcia. Trova i cinque interruttori, tieni andare la cassetta della Nonna ed esci dalle porte d'ingresso mentre gli animatronici ti danno la caccia per tutta la pizzeria in 3D.")}</p>
    <div class="gmst"><span>${L("Escapes","Fughe")} <b>${fmt(nf.esc||0)}</b></span><span>${L("Best night","Notte migliore")} <b>${nf.best?nf.best+"/3":"–"}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(nf.earned||0)}</b></span></div>
    <span class="gmplay">${NS.fr().pc?L("Clock in","Inizia il turno"):L("Needs a PC","Serve un PC")}</span></div></button>
    <button class="gmcard" data-game="dc"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag dcpc">${L("3D · Sandbox","3D · Sandbox")}</span><b>DueckCraft</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("A whole 3D island to explore and build on. Chop olive trees, dig to the mozzarella caves and the lava, craft tools up to the Dueck Pickaxe, bake pizza, ride a Vespa, trade with a village of Duecks, and survive nights of zombies, angry pineapples and the exploding Petardo. Two bosses wait at the end.","Un'intera isola 3D da esplorare e costruire. Taglia ulivi, scava fino alle grotte di mozzarella e alla lava, crea attrezzi fino al Piccone di Dueck, inforna pizze, guida una Vespa, commercia con un paese di Dueck e sopravvivi a notti di zombi, ananas arrabbiati e il Petardo che esplode. Alla fine ti aspettano due boss.")}</p>
    <div class="gmst"><span>${L("Quests","Missioni")} <b>${dc.q}/20</b></span><span>${L("Bosses","Boss")} <b>${(dc.king?1:0)+(dc.golem?1:0)}/2</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(dc.earned)}</b></span></div>
    <span class="gmplay">${DC.pcok?L("Play","Gioca"):L("Needs a PC","Serve un PC")}</span></div></button>
    <button class="gmcard" data-game="cod"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag dcpc">${L("Shooter · 3D","Sparatutto · 3D")}</span><b>Call of Dueck</b><span class="gmupd">${L("NEW!","NUOVO!")}</span><p>${L("A 3D shooter with a sad story. Fight Grigio's robot army across Italy in 10 missions to save the Last Recipe, then go to war with France: on foot, in a tank and in a fighter plane. Plus endless Survival waves. Fifteen guns with attachments and camos, killstreaks, and sauce instead of blood.","Uno sparatutto 3D con una storia triste. Combatti l'esercito di robot di Grigio in tutta Italia in 10 missioni per salvare l'Ultima Ricetta, poi vai in guerra con la Francia: a piedi, in carro armato e in aereo. Più ondate infinite in Sopravvivenza. Quindici armi con accessori e mimetiche, serie di uccisioni e sugo al posto del sangue.")}</p><div class="gmst"><span>${L("Story","Storia")} <b>${Object.keys(COD.stats().done).length}/11</b></span><span>${L("Best wave","Ondata record")} <b>${COD.stats().best||"–"}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(COD.stats().earned||0)}</b></span></div><span class="gmplay">${COD.pcok?L("Deploy","Schierati"):L("Needs a PC","Serve un PC")}</span></div></button>
    <button class="gmcard" data-game="bb"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag blast">${L("Block puzzle","Puzzle a blocchi")}</span><b>Dueck Blast</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("Tidy Nonna's pizza board. Drag tiles onto the 8×8 board and fill whole rows and columns to blast them away. Chain clears for combos, and keep going until nothing fits. Every point pays Duecks, and Murano glass, marble and gold-leaf tiles pay more.","Metti in ordine la tavola della Nonna. Trascina le piastrelle sulla tavola 8×8 e riempi righe e colonne intere per farle saltare. Concatena le eliminazioni per le combo, e vai avanti finché non entra più niente. Ogni punto paga Dueck, e le piastrelle di Murano, marmo e foglia d'oro pagano di più.")}</p>
    <div class="gmst"><span>${L("Best","Record")} <b>${nf_(bbs.best)}</b></span><span>${L("Lines","Linee")} <b>${fmt(bbs.lines)}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(bbs.earned)}</b></span></div>
    <span class="gmplay">${L("Play","Gioca")}</span></div></button>
    <button class="gmcard" data-game="jt"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag jet">${L("Jetpack runner","Corsa col jetpack")}</span><b>Espresso Jet</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("Dueck straps Nonna's moka pot to his back and takes off. Fly over the old town, the harbour, the vineyards and the Alps, dodging zappers, oven beams and pineapple rockets. Upgrade to a Vespa engine, a Ferrari V12 or a golden rocket to fly farther, with turbo boosts to smash through it all.","Dueck si lega la moka della Nonna alla schiena e decolla. Vola sopra il centro storico, il porto, i vigneti e le Alpi, schivando fili elettrici, raggi del forno e razzi ananas. Passa a un motore Vespa, una Ferrari V12 o un razzo d'oro per volare più lontano, con il turbo per sfondare tutto.")}</p>
    <div class="gmst"><span>${L("Farthest","Più lontano")} <b>${nf_(jts.best)} m</b></span><span>${L("Coins","Monete")} <b>${fmt(jts.coins)}</b></span><span>${L("Earned","Guadagnati")} <b>${fmt(jts.earned)}</b></span></div>
    <span class="gmplay">${L("Take off","Decolla")}</span></div></button>
    <button class="gmcard" data-game="lo"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag" style="background:#000;color:#fff">${L("Black screen","Schermo nero")}</span><b>Helen Keller Simulator</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("A black screen. That's it. Your time only goes up while you're looking at it, and the most time tops the leaderboard. Press Q to think and watch a documentary. Esc to leave.","Uno schermo nero. Tutto qui. Il tempo sale solo mentre lo guardi, e chi resta più a lungo vince la classifica. Premi Q per pensare e guardare un documentario. Esc per uscire.")}</p>
    <div class="gmst"><span>${L("In the dark","Al buio")} <b>${time((S.dark||{}).t||0)}</b></span></div>
    <span class="gmplay">${L("Turn off the lights","Spegni la luce")}</span></div></button>
    <button class="gmcard" data-game="drv"><canvas width="400" height="240"></canvas><div class="gmc"><span class="gmtag dcpc">${L("Racing · 3D","Corse · 3D")}</span><b>Dueck Drive</b><span class="gmupd">${L("NEW!","NUOVO!")}</span>
    <p>${L("An open-world racing game on Isola Dueck. Cruise the coast road, climb the mountain pass, drift round the old town, then race six events against bots or chase the clock in time trials with ghosts, including the fastest players in the world. Collect coins, find landmarks, hit the speed traps, send it off the jumps, and spend your winnings on five cars with upgrades.","Un gioco di corse a mondo aperto sull'Isola Dueck. Percorri la costiera, sali sul passo di montagna, fai derapare nel centro storico, poi corri sei eventi contro i bot o sfida il cronometro con i fantasmi, anche dei piu veloci del mondo. Raccogli monete, trova i monumenti, passa gli autovelox, salta dalle rampe e spendi le vincite in cinque auto con potenziamenti.")}</p>
    <div class="gmst"><span>${L("Medals","Medaglie")} <b>${Object.values((S.drv||{}).medals||{}).reduce((a,b)=>a+b,0)}/18</b></span><span>${L("Coins","Monete")} <b>${((S.drv||{}).coins||[]).length}/36</b></span><span>${L("Points","Punti")} <b>${(S.drv||{}).pts||0}</b></span></div>
    <span class="gmplay">${DRV.pcok?L("Drive","Guida"):L("Needs a PC","Serve un PC")}</span></div></button>
    <div class="gmcard soon"><div class="gmq">?</div><div class="gmc"><b>${L("Coming soon","In arrivo")}</b><p>${L("More games are on the way. The kitchen is busy cooking them up.","Altri giochi in arrivo. La cucina li sta preparando.")}</p></div></div>`;
  const cvs=[...$("gmGrid").querySelectorAll("canvas")];GDH.mini(cvs.shift());MTO.mini(cvs.shift());KQ.mini(cvs.shift());SL.mini(cvs.shift());TD.mini(cvs[0],0);FS.mini(cvs[1]);(FAM.pcok?FAM:MF).mini(cvs[2]);SK.mini(cvs[3]);FB.mini(cvs[4]);PZ.mini(cvs[5]);NS.mini(cvs[6]);NS.mini(cvs[7]);cvs[7].style.filter="brightness(.45) contrast(1.2)";DC.mini(cvs[8]);COD.mini(cvs[9]);BB.mini(cvs[10]);JT.mini(cvs[11]);LO.mini(cvs[12]);DRV.mini(cvs[13])}
// ---- from 18-il-salto.js
function renderStats(){const rows=[[L("Duecks in the till","Dueck in cassa"),fmt(S.d)],[L("Made this run","Prodotti in questa partita"),fmt(S.total)],[L("Made all time","Prodotti in totale"),fmt(S.all)],[L("Per second","Al secondo"),fmt(G.cps)],[L("Per click","Per clic"),fmt(G.click)],[L("Face clicks","Clic sulla faccia"),fmt(S.clicks)],[L("Made by clicking","Prodotti cliccando"),fmt(S.hand)],[L("Shops","Negozi"),fmt(G.nb)],[L("Upgrades","Ingredienti"),S.up.size+" / "+U.length],[L("Trophies","Trofei"),S.ach.size+" / "+A.length],[L("Golden Duecks","Dueck d'Oro"),S.gold],[L("Rebirths","Rinascite"),S.asc],[L("Market trades","Operazioni in borsa"),fmt(S.trades)],[L("Market profit","Guadagno in borsa"),(S.profit<0?"-":"")+fmt(Math.abs(S.profit))],[L("Trader rank","Grado"),rkName(rankOf())],[L("Dividends earned","Dividendi"),fmt(S.divs)],[L("Best click combo","Miglior combo"),fmt(S.combo)],[L("Crypto profit","Guadagno cripto"),(S.cprof<0?"-":"")+fmt(Math.abs(S.cprof))],[L("Roulette spins","Giri di roulette"),fmt(S.kas.rl||0)],[L("Defense waves cleared","Ondate di difesa superate"),fmt(S.td.waves)],[L("Defense Duecks earned","Dueck dalla difesa"),fmt(S.td.earned)],[L("Defense wins","Vittorie in difesa"),S.td.wins],[L("Fish caught","Pesci pescati"),fmt(FS.stats().n)],[L("Fishing Duecks earned","Dueck dalla pesca"),fmt(FS.stats().earned)],[L("Family jobs done","Lavori per la famiglia"),fmt(MF.stats().jobs)],[L("Family Duecks earned","Dueck dalla famiglia"),fmt(MF.stats().earned)],[L("Best ski score","Record sugli sci"),fmt(SK.stats().best)],[L("Ski Duecks earned","Dueck dagli sci"),fmt(SK.stats().earned)],[L("Football titles","Titoli di football"),fmt(FB.stats().titles)],[L("Football Duecks earned","Dueck dal football"),fmt(FB.stats().earned)],[L("Pizzeria best score","Record in pizzeria"),fmt(Math.max(PZ.stats().bc,PZ.stats().br))],[L("Pizzeria Duecks earned","Dueck dalla pizzeria"),fmt(PZ.stats().earned)],[L("Night shifts survived","Turni di notte superati"),fmt(NS.stats().wins)],[L("Night shift Duecks earned","Dueck dai turni di notte"),fmt(NS.stats().earned)],[L("DueckCraft quests done","Missioni DueckCraft"),fmt(DC.stats().q)],[L("DueckCraft Duecks earned","Dueck da DueckCraft"),fmt(DC.stats().earned)],[L("Casino net","Saldo casinò"),(S.kas.net<0?"-":"")+fmt(Math.abs(S.kas.net))],[L("Biggest casino win","Vincita più grande"),fmt(S.kas.best)],[L("Spins, hands, races","Giri, mani, corse"),`${fmt(S.kas.spins)} · ${fmt(S.kas.hands)} · ${fmt(S.kas.races)}`],[L("Crowns","Corone"),fmt(S.crown)],[L("Ascensions","Ascensioni"),S.ascn],[L("Production multiplier","Moltiplicatore"),"×"+G.mult.toFixed(2)],[L("This run","Questa partita"),time(S.run)],[L("Total play time","Tempo di gioco"),time(S.play)]];
  $("stats").innerHTML=rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}
// ---- from 18-il-salto.js
function place(){if(mq.matches){$("p-store").appendChild($("store"));$("store").style.display="flex"}else{$("app").appendChild($("store"));$("store").style.display="";if(tab==="store")document.querySelector('.tab[data-t="upg"]').click()}setTimeout(resize,0)}
// ---- from 18-il-salto.js
function tipOn(el,fn){el.addEventListener("pointerenter",e=>{if(e.pointerType!=="mouse")return;tipFn=fn;tip.innerHTML=fn();tip.hidden=false;posTip(e)});
  el.addEventListener("pointermove",posTip);el.addEventListener("pointerleave",hideTip)}
// ---- from 18-il-salto.js
function posTip(e){if(tip.hidden)return;const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+16,y=e.clientY+16;if(x+w>innerWidth-8)x=e.clientX-w-16;if(y+h>innerHeight-8)y=innerHeight-h-8;tip.style.left=Math.max(8,x)+"px";tip.style.top=y+"px"}
// ---- from 18-il-salto.js
function hideTip(){tip.hidden=true;tipFn=null}
// ---- from 18-il-salto.js
// Players can turn the corner pop-ups off (a device setting kept in this browser). Warnings, errors and the Save buttons still show.
let NOTIF_OFF=null;function notifOff(){if(NOTIF_OFF===null){try{NOTIF_OFF=localStorage.getItem("dueck-notifs")==="off"}catch(e){NOTIF_OFF=false}}return NOTIF_OFF}
function toastAlways(t,m,ms=3500){toast(t,m,ms,true)}
// ---- from 18-il-salto.js
function toast(t,m,ms=3500,must){if(!must&&notifOff())return;const e=document.createElement("div");e.className="toast";e.innerHTML=`<b>${t}</b>${m}`;$("toasts").appendChild(e);setTimeout(()=>e.remove(),ms);while($("toasts").children.length>4)$("toasts").firstChild.remove()}
// ---- from 18-il-salto.js
function setPerf(on){PERF=on;document.body.classList.toggle("perf",on);$("perfBtn").classList.toggle("on",on);$("perfBtn").textContent=on?L("Smooth: on","Fluida: sì"):L("Smooth mode","Modalità fluida");chartCache=null;if(mOpen)renderMkt(true)}
// ---- from 18-il-salto.js
function step(){const now=performance.now();let dt=Math.min(1,(now-last)/1000);last=now;
  S.buffs=S.buffs.filter(b=>b.end>Date.now());recalc();earn(G.cps*dt);S.play+=dt;S.run+=dt;
  if(Date.now()>nextGold){spawnGold();nextGold=Date.now()+rnd(120,360)*1000/goldFreq()}
  ui+=dt;if(combo&&performance.now()-lastClickT>900){combo=0;$("combo").hidden=true}
  if(ui>(PERF?.25:.1)&&document.hidden){ui=0;checkAch();cpsBest()}
  else if(ui>(PERF?.25:.1)){ui=0;
    setT($("cnt"),fmt(S.d));setT($("cps"),fmt(G.cps)+PS);const ti=fmt(S.d)+" Duecks | Dueck Clicker BETA";if(document.title!==ti)document.title=ti;
    {const bh=S.buffs.map(b=>`<div class="buff">${b.name} · ${Math.ceil((b.end-Date.now())/1000)}s</div>`).join("");if(bh!==lastBuffs){lastBuffs=bh;$("buffs").innerHTML=bh}}
    const av=avail();renderStore();renderUpg(av);renderGoal(av);checkAch();
    if(tab==="ach")renderAch();if(tab==="asc")renderAsc();if(tab==="stat")renderStats();cpsBest();
    if(tipFn&&!tip.hidden)tip.innerHTML=tipFn();}
}
