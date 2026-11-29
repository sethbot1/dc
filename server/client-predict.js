// ---------- predictions: a Polymarket-style market with play-money Dueck Bucks ----------
// Copied into the beta by server/inject-client.py, right after the online script.
// Bucks live on the server, never in the save, so betting can never touch anyone's game progress.
(()=>{
  if(typeof ONLINE==="undefined"||!ONLINE.call)return;
  const CH=ONLINE_CFG.ch,call=ONLINE.call,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const n0=v=>Math.floor(v+1e-9).toLocaleString(),pc=p=>Math.max(1,Math.min(99,Math.round(p*100)));
  // the same market maker as the server, for the "you'd get" preview
  const prices=(qty,b)=>{const m=Math.max(...qty),e=qty.map(x=>Math.exp((x-m)/b)),s=e.reduce((a,c)=>a+c,0);return e.map(x=>x/s)};
  const buyShares=(qty,b,i,A)=>b*Math.log(1+(Math.exp(A/b)-1)/prices(qty,b)[i]);
  const left=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.ceil(ms%36e5/6e4);return d?`${d}d ${h}h`:h?`${h}h ${m}m`:`${m}m`};

  // the tab and its page, next to Clans
  const tb=document.createElement("button");tb.className="tab";tb.dataset.t="pm";tb.innerHTML=`<span>${L("Predict","Pronostici")}</span>`;
  document.querySelector('#tabs .tab[data-t="clan"]').after(tb);
  const pane=document.createElement("div");pane.className="pane";pane.id="p-pm";pane.hidden=true;$("p-clan").after(pane);
  $("tabs").addEventListener("click",()=>setTimeout(()=>{const on=tab==="pm";if(on===!pane.hidden)return;pane.hidden=!on;if(on){render();load()}},0));

  let data=null,err="",busy=false,filter="open",pick=null,amt=50,giftTo="",giftAmt=50;
  let seenGift=0;try{seenGift=+localStorage.getItem("dueck-pm-gift-"+CH)||0}catch(e){}
  async function load(){try{data=await call("GET","/api/pm?channel="+CH);err="";
      const g=(data.gifts||[]).filter(x=>x.id>seenGift);
      if(g.length){if(seenGift)g.reverse().forEach(x=>toast(L("🎁 Gift!","🎁 Regalo!"),`${esc(x.name)} ${L("sent you","ti ha mandato")} ${n0(x.amt)} Bucks`,6000));
        seenGift=data.gifts[0].id;try{localStorage.setItem("dueck-pm-gift-"+CH,seenGift)}catch(e){}}}
    catch(e){err=e.message}
    // don't redraw under someone who is typing
    if(!pane.hidden&&!(document.activeElement&&pane.contains(document.activeElement)&&document.activeElement.tagName==="INPUT"))render()}
  async function act(path,body,ok){busy=true;err="";render();
    try{const r=await call("POST",path,{channel:CH,...body});if(ok)ok(r)}catch(e){err=e.message}
    busy=false;await load()}
  setInterval(()=>{if(tab==="pm"&&!document.hidden)load()},15000);
  // gifts can arrive while you're on another tab too
  setInterval(()=>{if(tab!=="pm"&&!document.hidden&&ONLINE.signedIn())load()},120000);setTimeout(()=>{if(ONLINE.signedIn())load()},4000);

  function card(m){const W=data.wallet,open=m.state==="open",mine={};m.mine.forEach(x=>mine[x.opt]=x);
    const status=open?`⏳ ${L("Closes in","Chiude tra")} ${left(m.closes-data.time)}`:m.state==="wait"?`🔒 ${L("Betting closed, result coming","Scommesse chiuse, risultato in arrivo")}`
      :m.state==="void"?`↩️ ${L("Cancelled, everyone got their Bucks back","Annullata, Bucks restituiti a tutti")}`:`✅ ${L("Result","Risultato")}: <b>${esc(m.opts[m.winner].name)}</b>`;
    let h=`<div class="pmc${m.state==="done"||m.state==="void"?" pmdone":""}"><div class="pmtop"><span class="pmcat">${esc(m.cat)}</span><small>${status}</small></div><b class="pmq">${esc(m.q)}</b><div class="pmopts">`;
    m.opts.forEach((o,i)=>{const sel=pick&&pick.id===m.id&&pick.opt===i,win=m.state==="done"&&m.winner===i,mx=mine[i];
      h+=`<button class="pmo${sel?" on":""}${win?" win":""}" data-m="${m.id}" data-o="${i}" ${open&&W?"":"disabled"}><i style="width:${pc(o.p)}%"></i><span>${esc(o.name)}${mx?`<small>${L("You","Tu")}: ${n0(mx.shares)} ${L("shares","quote")}</small>`:""}</span><b>${pc(o.p)}¢</b></button>`});
    h+=`</div>`;
    if(pick&&pick.id===m.id&&open&&W){const o=m.opts[pick.opt],a=Math.max(0,Math.floor(amt)||0),sh=a>0?buyShares(m.qty,m.b,pick.opt,a):0;
      const inIt=m.mine.reduce((s,x)=>s+x.spent,0),cap=Math.max(0,Math.min(data.rules.maxBuy,data.rules.maxIn-inIt,W.bal));
      h+=`<div class="pmbuy"><div class="lbrow"><input id="pmAmt" type="number" min="1" max="${Math.floor(cap)}" value="${a||""}" inputmode="numeric" aria-label="${L("Bucks to bet","Bucks da puntare")}">
        ${[10,50,100].map(v=>`<button class="btn" data-amt="${v}">${v}</button>`).join("")}<button class="btn" data-amt="${Math.floor(cap)}">${L("Max","Max")}</button></div>
        <p class="lbsub" id="pmPrev">${a>0?`${L("You get","Ricevi")} <b>${n0(sh)}</b> ${L("shares of","quote di")} “${esc(o.name)}”. ${L("If it wins you get","Se vince ricevi")} <b>${n0(sh)}</b> Bucks (${sh>=a?"+":""}${n0(sh-a)}).`:L("How many Bucks?","Quanti Bucks?")}</p>
        <button class="btn hot" id="pmGo" ${busy||a<1||a>cap?"disabled":""}>${L("Buy","Compra")} “${esc(o.name)}” ${L("for","per")} ${n0(a)} Bucks</button>
        ${a>cap?`<p class="lbsub">${cap<1?L("You can't put more into this one.","Non puoi puntare di più su questa."):L("The most you can bet here right now is","Il massimo che puoi puntare qui ora è")+" "+n0(cap)+"."}</p>`:""}</div>`}
    if(m.mine.length){h+=`<div class="pmmine">${m.mine.map(x=>{const o=m.opts[x.opt].name;
      if(open)return `<div>${L("You hold","Hai")} <b>${n0(x.shares)}</b> “${esc(o)}” · ${L("put in","puntati")} ${n0(x.spent)} · ${L("worth","valgono")} <b>${n0(x.worth)}</b> ${L("now","ora")}
        <span><button class="btn" data-sell="${m.id}" data-o="${x.opt}" data-part=".5" ${busy?"disabled":""}>${L("Sell half","Vendi metà")}</button><button class="btn" data-sell="${m.id}" data-o="${x.opt}" data-part="1" ${busy?"disabled":""}>${L("Sell all","Vendi tutto")}</button></span></div>`;
      if(m.state==="wait")return `<div>${L("You hold","Hai")} <b>${n0(x.shares)}</b> “${esc(o)}”. ${L("If it wins you get","Se vince ricevi")} <b>${n0(x.shares)}</b> Bucks.</div>`;
      const gain=x.worth-x.spent;return `<div>“${esc(o)}”: ${L("put in","puntati")} ${n0(x.spent)}, ${L("got back","ricevuti")} <b>${n0(x.worth)}</b> <span class="${gain>=0?"pmup":"pmdn"}">${gain>=0?"+":"−"}${n0(Math.abs(gain))}</span></div>`}).join("")}</div>`}
    h+=`<small class="pmfoot">${n0(m.vol)} Bucks ${L("traded","scambiati")} · ${m.traders} ${m.traders===1?L("player","giocatore"):L("players","giocatori")}</small></div>`;
    return h}

  function render(){if(pane.hidden)return;
    let h=`<h3>${L("Predict","Pronostici")} 🔮</h3><p class="hint">${L("Bet Dueck Bucks on what happens next. Prices move as people buy: 63¢ means people think it's about 63% likely. Every share of the right answer pays 1 Buck. Bucks are play money, separate from your Duecks, so your game is never at risk.","Punta Dueck Bucks su cosa succederà. I prezzi cambiano quando la gente compra: 63¢ vuol dire che si pensa sia probabile al 63%. Ogni quota della risposta giusta paga 1 Buck. I Bucks sono finti e separati dai tuoi Dueck, quindi la tua partita non rischia mai niente.")}</p>`;
    if(err)h+=`<div class="lbnote lbann">${esc(err)}</div>`;
    if(!data){pane.innerHTML=h+`<p class="lbsub">${L("Loading…","Caricamento…")}</p>`;return}
    const W=data.wallet;
    if(!W)h+=`<div class="lbjoin"><b>${L("Join the leaderboard to play","Entra in classifica per giocare")}</b><p class="lbsub">${L("You'll get","Riceverai")} 500 Bucks ${L("to start, and","per iniziare, e")} ${data.rules.daily} ${L("free every day.","gratis ogni giorno.")}</p><button class="btn hot" id="pmJoin">${L("Go to the leaderboard","Vai alla classifica")}</button></div>`;
    else h+=`<div class="pmw"><div><small>${L("Your Dueck Bucks","I tuoi Dueck Bucks")}</small><b>💵 ${n0(W.bal)}</b></div>${W.daily?`<button class="btn hot" id="pmDaily" ${busy?"disabled":""}>${L("Get","Prendi")} ${data.rules.daily} ${L("free","gratis")}</button>`:`<small>${L("More free Bucks in","Altri Bucks gratis tra")} ${left(W.nextDaily-data.time)}</small>`}</div>`;
    const groups={open:data.markets.filter(m=>m.state==="open"),wait:data.markets.filter(m=>m.state==="wait"),done:data.markets.filter(m=>m.state==="done"||m.state==="void")};
    const F=[["open",L("Open","Aperte")],["wait",L("Waiting","In attesa")],["done",L("Settled","Concluse")]],fi=F.findIndex(f=>f[0]===filter);
    h+=`<div class="lbseg" id="pmSeg" style="--i:${fi}"><i></i>${F.map(([k,n])=>`<button class="${k===filter?"on":""}" data-f="${k}">${n} ${groups[k].length?`(${groups[k].length})`:""}</button>`).join("")}</div>`;
    const list=groups[filter];
    h+=list.length?list.map(card).join(""):`<p class="lbsub">${filter==="open"?L("No questions open right now. Check back soon!","Nessuna domanda aperta ora. Torna presto!"):filter==="wait"?L("Nothing waiting for a result.","Niente in attesa di risultato."):L("Nothing settled in the last 2 weeks.","Niente concluso nelle ultime 2 settimane.")}</p>`;
    if(W)h+=`<div class="lbjoin pmgift"><b>${L("Gift Bucks","Regala Bucks")} 🎁</b><p class="lbsub">${L("Send Bucks to a friend. You can send up to","Manda Bucks a un amico. Puoi mandarne fino a")} ${data.rules.giftDay} ${L("a day","al giorno")} (${n0(Math.max(0,W.giftLeft))} ${L("left today","rimasti oggi")}).</p>
      <div class="lbrow"><input id="pmTo" maxlength="16" placeholder="${L("Player name","Nome del giocatore")}" aria-label="${L("Player name","Nome del giocatore")}" value="${esc(giftTo)}"><input id="pmGa" type="number" min="1" max="${Math.floor(Math.min(W.giftLeft,W.bal))}" value="${giftAmt}" inputmode="numeric" aria-label="${L("Bucks to send","Bucks da mandare")}" style="max-width:110px"><button class="btn" id="pmSend" ${busy||W.giftLeft<1?"disabled":""}>${L("Send","Manda")}</button></div></div>`;
    if(data.top.length)h+=`<h4 class="clbh">${L("Most Bucks","Più Bucks")}</h4><table class="lbt"><tbody>${data.top.map((r,i)=>`<tr class="${i<3?"lbtop":""}${r.me?" me":""}"><td>${["🥇","🥈","🥉"][i]||i+1}</td><td>${esc(r.name)}</td><td>${n0(r.bal)}</td></tr>`).join("")}</tbody></table>`;
    pane.innerHTML=h;wire()}

  function wire(){const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("pmJoin",()=>document.querySelector('#tabs .tab[data-t="lb"]').click());
    on("pmDaily",()=>act("/api/pm/daily",{},r=>toast("💵 +"+r.got,L("Free Bucks! Come back tomorrow for more.","Bucks gratis! Torna domani per altri."))));
    const seg=$("pmSeg");seg.querySelectorAll("[data-f]").forEach((b,i)=>b.onclick=()=>{filter=b.dataset.f;pick=null;seg.style.setProperty("--i",i);setTimeout(render,180)});
    pane.querySelectorAll(".pmo[data-m]").forEach(b=>b.onclick=()=>{const id=+b.dataset.m,o=+b.dataset.o;pick=pick&&pick.id===id&&pick.opt===o?null:{id,opt:o};render();const i=$("pmAmt");if(i)i.focus()});
    const ai=$("pmAmt");if(ai){ai.oninput=()=>{amt=+ai.value||0;const m=data.markets.find(x=>x.id===pick.id),o=m.opts[pick.opt],a=Math.floor(amt),sh=a>0?buyShares(m.qty,m.b,pick.opt,a):0,go=$("pmGo");
        $("pmPrev").innerHTML=a>0?`${L("You get","Ricevi")} <b>${n0(sh)}</b> ${L("shares of","quote di")} “${esc(o.name)}”. ${L("If it wins you get","Se vince ricevi")} <b>${n0(sh)}</b> Bucks (+${n0(sh-a)}).`:L("How many Bucks?","Quanti Bucks?");
        go.disabled=busy||a<1||a>+ai.max;go.textContent=`${L("Buy","Compra")} “${o.name}” ${L("for","per")} ${n0(Math.max(0,a))} Bucks`};
      ai.onkeydown=e=>{if(e.key==="Enter")$("pmGo").click()}}
    pane.querySelectorAll("[data-amt]").forEach(b=>b.onclick=()=>{amt=+b.dataset.amt;render()});
    on("pmGo",()=>{const m=data.markets.find(x=>x.id===pick.id),o=m.opts[pick.opt].name,a=Math.floor(amt);
      act("/api/pm/buy",{id:pick.id,opt:pick.opt,amount:a},r=>{toast(L("Bet placed","Puntata fatta"),`${n0(r.shares)} ${L("shares of","quote di")} “${esc(o)}”`);pick=null})});
    pane.querySelectorAll("[data-sell]").forEach(b=>b.onclick=()=>act("/api/pm/sell",{id:+b.dataset.sell,opt:+b.dataset.o,part:+b.dataset.part},r=>toast(L("Sold","Venduto"),`+${n0(r.got)} Bucks`)));
    const ti=$("pmTo"),gi=$("pmGa");if(ti){ti.oninput=()=>giftTo=ti.value;gi.oninput=()=>giftAmt=+gi.value||0}
    on("pmSend",()=>{const to=ti.value.trim(),a=Math.floor(+gi.value||0);if(!to||a<1)return;
      act("/api/pm/gift",{to,amount:a},r=>{toast(L("Gift sent 🎁","Regalo mandato 🎁"),`${n0(a)} Bucks → ${esc(r.to)}`);giftTo=""})})}
})();
