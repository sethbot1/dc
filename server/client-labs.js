// ---------- beta labs: grouped tabs (with a switch back to the normal tabs), Christmas theme, and buttons ----------
// Copied into both pages by server/inject-client.py: grouped tabs, Christmas theme, clans, casino board and feedback.
// Only the beta gets the yellow BETA VIEW bar to compare looks; the main game is Christmassy in season.
(()=>{
  const BETA=ONLINE_CFG.ch==="beta",FULL=!!ONLINE_CFG.labs; // FULL: clans, casino board, feedback, shared market
  const K=BETA?"dueck-clicker-beta-labs":"dueck-clicker-look";let o={};try{o=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  const keep=()=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  if(o.grouped===undefined||!BETA)o.grouped=true;
  // the main game is Christmassy from 20 November to 6 January, unless you turn it off
  const d=new Date(),SEASON=(d.getMonth()===10&&d.getDate()>=20)||d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=6);
  o.xmas=SEASON; // always Christmassy in season; there is no switch (the top-bar button picks a theme instead)
  const tabs=$("tabs"),T=t=>tabs.querySelector(`.tab[data-t="${t}"]`);
  // groups: a group button shows a little row of its tabs underneath
  const GROUPS={prog:{name:L("Progress","Progressi"),members:["ach","asc","stat"]}};
  const PM=!!T("pm"); // the beta's Predict window
  if(FULL){GROUPS.multi={name:L("Multiplayer","Multigiocatore"),members:["lb","clan"]};document.documentElement.classList.add("gmulti")}
  const NAMES={ach:L("Trophies","Trofei"),asc:L("Rebirth","Rinascita"),stat:L("Stats","Statistiche"),lb:L("Leaderboard","Classifica"),clan:L("Clans","Clan")};
  const last={prog:"ach",multi:"lb"};
  const mk=(attrs,html)=>{const b=document.createElement("button");b.className="tab grp";for(const k in attrs)b.dataset[k]=attrs[k];b.innerHTML=html;return b};
  const gProg=mk({g:"prog"},`<span>${GROUPS.prog.name}</span>`),gPlay=mk({t:"play"},`<span>${L("Play","Gioca")}</span>`),gMulti=FULL?mk({g:"multi"},`<span>${GROUPS.multi.name}</span>`):null;
  const gBtns=[gProg,gMulti].filter(Boolean);
  T("upg").after(...gBtns.slice(0,1),gPlay,...gBtns.slice(1));
  const sub=document.createElement("div");sub.className="subnav";sub.id="subnav";sub.hidden=true;tabs.after(sub);
  const groupOf=t=>Object.keys(GROUPS).find(g=>GROUPS[g].members.includes(t));
  function sync(){
    document.documentElement.classList.toggle("grouped",o.grouped);
    const g=o.grouped?groupOf(tab):null;
    gBtns.forEach(b=>b.classList.toggle("on",o.grouped&&b.dataset.g===g));
    if(g){last[g]=tab;sub.hidden=false;sub.innerHTML=GROUPS[g].members.map(t=>`<button class="${t===tab?"on":""}" data-sub="${t}">${NAMES[t]}</button>`).join("")}else sub.hidden=true;
    if(BETA){tb.textContent=o.grouped?L("Tabs: grouped","Schede: raggruppate"):L("Tabs: normal","Schede: normali");tb.classList.toggle("on",o.grouped)}
    if(xb){xb.classList.toggle("on",!!o.xmas);if(!BETA)xb.title=o.xmas?L("Turn off the Christmas look","Spegni il look natalizio"):L("Turn on the Christmas look","Accendi il look natalizio")}}
  // a group button opens the tab you last used in that group
  tabs.addEventListener("click",e=>{const b=e.target.closest(".tab[data-g]");if(!b)return;e.stopPropagation();T(last[b.dataset.g]).click()},true);
  document.addEventListener("click",e=>{if(e.target.closest("#tabs .tab"))setTimeout(sync,0)});
  sub.onclick=e=>{const b=e.target.closest("[data-sub]");if(b)T(b.dataset.sub).click()};
  // the Play page: big cards for the things that open their own window
  $("p-play").innerHTML=`<h3>${L("Play","Gioca")}</h3><div class="playgrid">
    <button class="playcard" data-open="games"><span>🎮</span><b>${L("Games room","Sala giochi")}</b><small>${L("Mini-games, each with its own leaderboard","Minigiochi, ognuno con la sua classifica")}</small></button>
    <button class="playcard" data-open="kas"><span>🎰</span><b>${L("Casino","Casinò")}</b><small>${L("Slots, blackjack, horses, roulette","Slot, blackjack, cavalli, roulette")}</small></button>
    <button class="playcard" data-open="mkt"><span>📈</span><b>${L("Markets","Mercati")}</b><small>${FULL?L("Stocks and crypto, now moved by other players","Azioni e cripto, ora mosse dagli altri giocatori"):L("Stocks and crypto","Azioni e cripto")}</small></button>${PM?`
    <button class="playcard" data-open="pm"><span>🔮</span><b>${L("Predict","Pronostici")}</b><small>${L("Bet Dueck Bucks on what happens next","Punta Dueck Bucks su cosa succederà")}</small></button>`:""}</div>`;
  $("p-play").onclick=e=>{const c=e.target.closest("[data-open]");if(c)T(c.dataset.open).click()};
  // Credits: a tab after Multiplayer with the people behind the game
  {const CRED=[["🎯","Benjimen Natenyahu",L("Marketing","Marketing")],["😎","Dueck",L("The face of it all","Il volto di tutto")],["🎨","Puff",L("Graphic design","Grafica")],
      ["🕹️","Theobold",L("Playtester","Collaudatore")],["🤝","Thauli",L("Main endorser","Testimonial principale")],["📈","Economy",L("The stock market guy","Il tizio della borsa")],
      ["🙏","Father Aric",L("Blessed it once","L'ha benedetto una volta")],["🍪","Walstrom",L("Bakes the cookies","Sforna i biscotti")],["😤","Kannel",L("D1 hater","Hater numero uno")]];
    const st=document.createElement("style");st.textContent=".credgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}.credcard{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;align-items:center;padding:14px 16px;border-radius:14px;border:1px solid var(--line);background:var(--card)}.credcard span{grid-row:span 2;font-size:30px}.credcard b{font-family:var(--fd);font-weight:400;font-size:21px;color:var(--ink);overflow-wrap:anywhere}.credcard small{color:var(--mute);font-size:13px}.credcard.star{border-color:var(--oro);border-width:2px}.credfoot{color:var(--mute);font-size:13px;text-align:center;margin:16px 0 4px}";document.head.appendChild(st);
    const cp=document.createElement("div");cp.className="pane";cp.id="p-cred";cp.hidden=true;
    cp.innerHTML=`<h3>${L("Credits","Riconoscimenti")}</h3><div class="credgrid">${CRED.map(([i,n,r])=>`<div class="credcard${n==="Dueck"?" star":""}"><span>${i}</span><b>${n}</b><small>${r}</small></div>`).join("")}</div><p class="credfoot">${L("Grazie a tutti. Made with love and too much espresso.","Grazie a tutti. Fatto con amore e troppo espresso.")}</p>`;
    $("p-play").after(cp);
    const cb=document.createElement("button");cb.className="tab";cb.dataset.t="cred";cb.innerHTML=`<span>${L("Credits","Riconoscimenti")}</span>`;tabs.appendChild(cb);
    tabs.addEventListener("click",e=>{if(e.target.closest(".tab[data-t]"))cp.hidden=tab!=="cred"})}
  // ???: a beta-only tab after Credits, a Fortnite-style event countdown to 11:40 AM on 11 December 2026 (player's own time)
  if(BETA){const END=new Date(2026,11,11,11,40,0).getTime();
    const st=document.createElement("style");st.textContent=".qqbox{container-type:inline-size;border-radius:6px;padding:28px 14px 24px;text-align:center;color:#fff;background:linear-gradient(180deg,#2a8cff 0%,#1a5fe0 45%,#123a9e 100%);font-family:'Burbank Big Condensed','Bebas Neue',Oswald,Impact,'Arial Narrow',sans-serif;text-transform:uppercase}"
      +".qqtop{font-size:clamp(13px,4cqi,20px);letter-spacing:.08em;color:#ffe14d}"
      +".qqh{margin:2px 0 14px;font-family:inherit;font-weight:400;font-size:clamp(56px,22cqi,128px);line-height:.95;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.25)}.qqh::before{content:none!important}"
      +".qqclock{display:flex;justify-content:center;align-items:flex-start;gap:clamp(2px,1.2cqi,10px)}"
      +".qqu b{display:block;font-weight:400;font-size:clamp(34px,13cqi,84px);line-height:1;font-variant-numeric:tabular-nums;text-shadow:0 3px 0 rgba(0,0,0,.25)}"
      +".qqu small{display:block;margin-top:4px;font-size:clamp(10px,3cqi,15px);letter-spacing:.1em;color:#cfe2ff}"
      +".qqc{font-size:clamp(30px,11cqi,72px);line-height:1;opacity:.8}"
      +".qqwhen{margin-top:16px;font-size:clamp(13px,4cqi,19px);letter-spacing:.08em;color:#cfe2ff}";
    document.head.appendChild(st);
    const U=[["d",L("Days","Giorni")],["h",L("Hours","Ore")],["m",L("Minutes","Minuti")],["s",L("Seconds","Secondi")]];
    const qp=document.createElement("div");qp.className="pane";qp.id="p-qq";qp.hidden=true;
    qp.innerHTML=`<div class="qqbox" id="qqBox"><div class="qqtop" id="qqTop">${L("Event starts in","L'evento inizia tra")}</div><h2 class="qqh">???</h2>
      <div class="qqclock">${U.map(([k,n])=>`<div class="qqu" data-u="${k}"><b>00</b><small>${n}</small></div>`).join(`<span class="qqc">:</span>`)}</div>
      <div class="qqwhen">${L("December 11 · 11:40 AM","11 dicembre · 11:40")}</div></div>`;
    ($("p-cred")||$("p-play")).after(qp);
    const qb=document.createElement("button");qb.className="tab";qb.dataset.t="qq";qb.innerHTML=`<span>???</span>`;tabs.appendChild(qb);
    const els={};qp.querySelectorAll(".qqu").forEach(e=>els[e.dataset.u]=e.firstChild);
    const pad=n=>String(n).padStart(2,"0");let done=false;
    function qtick(){if(qp.hidden||done)return;const s=Math.max(0,Math.floor((END-Date.now())/1000));
      const v={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};
      for(const k in v)els[k].textContent=pad(v[k]);
      if(s===0){done=true;$("qqTop").textContent=L("Event is live","L'evento è iniziato")}}
    setInterval(qtick,250);
    tabs.addEventListener("click",e=>{if(e.target.closest(".tab[data-t]")){qp.hidden=tab!=="qq";qtick()}})}
  // casino leaderboard button
  const kc=$("kClose");if(kc&&FULL){const kb=document.createElement("button");kb.className="mclose klb";kb.innerHTML=`🏆 <span>${L("Leaderboard","Classifica")}</span>`;kb.onclick=()=>ONLINE.casinoBoard();kc.before(kb)}
  // feedback button in the top bar
  if(FULL){const fb=document.createElement("button");fb.className="mute";fb.id="fbBtn";fb.innerHTML=`💬<span class="fbl"> ${L("Feedback","Feedback")}</span>`;fb.onclick=()=>ONLINE.feedback();$("langBtn").before(fb)}
  let tb=null,xb=null;
  if(BETA){// the beta's own view switches, in a little yellow bar like the beta tag
    const bar=document.createElement("div");bar.className="labbar";bar.innerHTML=`<b>${L("BETA VIEW","VISTA BETA")}</b>`;
    tb=document.createElement("button");
    tb.onclick=()=>{o.grouped=!o.grouped;keep();if(!o.grouped&&tab==="play")T("upg").click();sync()};
    bar.append(tb);document.body.appendChild(bar)}

  // ---- Christmas theme ----
  let snow=null,flakes=[],raf=0;
  const XNEWS=L(["Nonna knits a Christmas jumper for every Pinched Finger.","Panettone sales hit record high, Dueck blamed.","Santa spotted ordering a cappuccino after 11. Forgiven, because Christmas.","The Leaning Tower gets fairy lights. Still leaning.","Elves unionise, demand espresso breaks.","Reindeer refuse pineapple pizza. Respect."],
    ["La nonna sferruzza un maglione di Natale per ogni Mano a Pigna.","Vendite record di panettone, colpa di Dueck.","Babbo Natale ordina un cappuccino dopo le 11. Perdonato, è Natale.","La Torre Pendente si riempie di lucine. Pende ancora.","Gli elfi chiedono la pausa caffè.","Le renne rifiutano la pizza all'ananas. Rispetto."]);
  function xmas(on){document.documentElement.classList.toggle("xmas",on);
    if(on&&!snow){const stage=$("stage");snow=document.createElement("canvas");snow.className="xsnow";stage.appendChild(snow);
      const n=Math.min(80,Math.round(stage.clientWidth/8));flakes=Array.from({length:n},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2.6,s:.15+Math.random()*.45,w:Math.random()*6}));
      const g=snow.getContext("2d");let lt=performance.now();
      const step=t=>{const dt=Math.min(.05,(t-lt)/1000);lt=t;const W=snow.width=stage.clientWidth,H=snow.height=stage.clientHeight;g.clearRect(0,0,W,H);
        if(!(typeof PERF!=="undefined"&&PERF)){g.fillStyle="rgba(255,255,255,.85)";for(const f of flakes){f.y+=f.s*dt*.35;f.w+=dt;if(f.y>1.02){f.y=-.02;f.x=Math.random()}g.beginPath();g.arc((f.x+Math.sin(f.w)*.008)*W,f.y*H,f.r,0,7);g.fill()}}
        raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);
      if(typeof NEWS!=="undefined")XNEWS.forEach(t=>NEWS.push(()=>t))}
    if(!on&&snow){cancelAnimationFrame(raf);snow.remove();snow=null;if(typeof NEWS!=="undefined")for(let i=NEWS.length-1;i>=0;i--)if(XNEWS.includes(NEWS[i]()))NEWS.splice(i,1)}}
  xmas(!!o.xmas);sync();
})();
