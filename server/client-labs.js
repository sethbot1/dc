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
  if(!BETA)o.xmas=SEASON&&!o.noXmas;
  const tabs=$("tabs"),T=t=>tabs.querySelector(`.tab[data-t="${t}"]`);
  // groups: a group button shows a little row of its tabs underneath
  const GROUPS={prog:{name:L("Progress","Progressi"),members:["ach","asc","stat"]}};
  const PM=!!T("pm"); // the beta's Predict tab
  if(FULL){GROUPS.multi={name:L("Multiplayer","Multigiocatore"),members:PM?["lb","clan","pm"]:["lb","clan"]};document.documentElement.classList.add("gmulti")}
  const NAMES={ach:L("Trophies","Trofei"),asc:L("Rebirth","Rinascita"),stat:L("Stats","Statistiche"),lb:L("Leaderboard","Classifica"),clan:L("Clans","Clan"),pm:L("Predict","Pronostici")};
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
  // casino leaderboard button
  const kc=$("kClose");if(kc&&FULL){const kb=document.createElement("button");kb.className="mclose klb";kb.innerHTML=`🏆 <span>${L("Leaderboard","Classifica")}</span>`;kb.onclick=()=>ONLINE.casinoBoard();kc.before(kb)}
  // feedback button in the top bar
  if(FULL){const fb=document.createElement("button");fb.className="mute";fb.id="fbBtn";fb.innerHTML=`💬<span class="fbl"> ${L("Feedback","Feedback")}</span>`;fb.onclick=()=>ONLINE.feedback();$("langBtn").before(fb)}
  let tb=null,xb=null;
  if(BETA){// the beta's own view switches, in a little yellow bar like the beta tag
    const bar=document.createElement("div");bar.className="labbar";bar.innerHTML=`<b>${L("BETA VIEW","VISTA BETA")}</b>`;
    tb=document.createElement("button");xb=document.createElement("button");xb.textContent=L("🎄 Christmas","🎄 Natale");
    tb.onclick=()=>{o.grouped=!o.grouped;keep();if(!o.grouped&&tab==="play")T("upg").click();sync()};
    xb.onclick=()=>{o.xmas=!o.xmas;keep();xmas(o.xmas);sync()};
    bar.append(tb,xb);document.body.appendChild(bar)}
  else if(SEASON){// main game: a little tree button up top turns the Christmas look on and off
    xb=document.createElement("button");xb.className="mute xbtn";xb.id="xmasBtn";xb.textContent="🎄";xb.setAttribute("aria-label",L("Christmas look","Look natalizio"));
    xb.onclick=()=>{o.noXmas=!!o.xmas;o.xmas=!o.xmas;keep();xmas(o.xmas);sync()};$("langBtn").before(xb)}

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
