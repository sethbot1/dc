// ---------- predictions: a Polymarket-style market with play-money Dueck Bucks ----------
// Copied into the beta by server/inject-client.py, right after the online script.
// Bucks live on the server, never in the save, so betting can never touch anyone's game progress.
// Sports games appear by themselves (from ESPN) with the bookmakers' odds; the admin adds the rest.
(()=>{
  if(typeof ONLINE==="undefined"||!ONLINE.call)return;
  const CH=ONLINE_CFG.ch,call=ONLINE.call,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const n0=v=>Math.floor(v+1e-9).toLocaleString(),pc=p=>Math.max(1,Math.min(99,Math.round(p*100)));
  // the same market maker as the server, for the "you'd get" preview
  const prices=(qty,b)=>{const m=Math.max(...qty),e=qty.map(x=>Math.exp((x-m)/b)),s=e.reduce((a,c)=>a+c,0);return e.map(x=>x/s)};
  const buyShares=(qty,b,i,A)=>b*Math.log(1+(Math.exp(A/b)-1)/prices(qty,b)[i]);
  const left=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.ceil(ms%36e5/6e4);return d?`${d}d ${h}h`:h?`${h}h ${m}m`:`${m}m`};
  const LOC=LANG==="it"?"it-IT":undefined;
  const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
  const dayName=t=>{const n=new Date(),k=dayKey(t);if(k===dayKey(n))return L("Today","Oggi");if(k===dayKey(+n+864e5))return L("Tomorrow","Domani");if(k===dayKey(+n-864e5))return L("Yesterday","Ieri");
    return new Date(t).toLocaleDateString(LOC,{weekday:"long",month:"short",day:"numeric"})};
  const hm=t=>new Date(t).toLocaleTimeString(LOC,{hour:"numeric",minute:"2-digit"});
  const COLORS=["#1d7a4b","#c9252b","#d4951a","#2f6fb0","#7a3fa0","#6b6b6b"];
  // team badges: dark text on light team colours so the letters stay readable
  const badge=c=>{const n=parseInt(c,16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;return `background:#${c};color:${l>.62?"#1b1b1b":"#fff"};text-shadow:${l>.62?"none":"0 1px 1px rgba(0,0,0,.4)"}`};

  // its own full-screen window, like the casino: opened from the Play page (or its tab, with normal tabs)
  const tb=document.createElement("button");tb.className="tab";tb.dataset.t="pm";tb.innerHTML=`<span>${L("Predict","Pronostici")}</span>`;
  document.querySelector('#tabs .tab[data-t="games"]').after(tb);
  const win=document.createElement("div");win.className="pmwin";win.id="pmwin";win.hidden=true;win.setAttribute("role","dialog");win.setAttribute("aria-modal","true");win.setAttribute("aria-label",L("Predict","Pronostici"));
  win.innerHTML=`<div class="pmx"><header class="pmbar"><b class="pmlogo">🔮 ${L("Predict","Pronostici")}</b><div class="pmcash" id="pmCash"></div>
    <button class="mclose" id="pmClose" aria-label="${L("Close Predict","Chiudi Pronostici")}">${L("Back to the shop","Torna al negozio")} ✕</button></header><div class="pmscroll"><div class="pmbody" id="pmBody"></div></div></div>`;
  document.body.appendChild(win);
  const pane=$("pmBody"),isOpen=()=>!win.hidden;
  function openPm(){if(typeof closeAllWins==="function")closeAllWins();win.hidden=false;if(typeof hideTip==="function")hideTip();render();load()}
  function closePm(){win.hidden=true;pick=null}
  // opening another window (casino, games…) closes this one
  if(typeof closeAllWins==="function"){const orig=closeAllWins;closeAllWins=function(){orig.apply(this,arguments);closePm()}}
  $("tabs").addEventListener("click",e=>{if(e.target.closest('.tab[data-t="pm"]')){e.stopPropagation();openPm()}},true);
  $("pmClose").onclick=closePm;
  addEventListener("keydown",e=>{if(e.key==="Escape"&&isOpen()&&!(pick&&e.target.tagName==="INPUT"))closePm()});

  let data=null,err="",busy=false,filter="open",lg="all",search="",shown=25,pick=null,amt=50,giftTo="",giftAmt=50;
  let seenGift=0;try{seenGift=+localStorage.getItem("dueck-pm-gift-"+CH)||0}catch(e){}
  async function load(){try{data=await call("GET","/api/pm?channel="+CH);err="";
      const g=(data.gifts||[]).filter(x=>x.id>seenGift);
      if(g.length){if(seenGift)g.reverse().forEach(x=>toast(L("🎁 Gift!","🎁 Regalo!"),`${esc(x.name)} ${L("sent you","ti ha mandato")} ${n0(x.amt)} Bucks`,6000));
        seenGift=data.gifts[0].id;try{localStorage.setItem("dueck-pm-gift-"+CH,seenGift)}catch(e){}}}
    catch(e){err=e.message}
    // don't redraw under someone who is typing
    if(isOpen()&&!(document.activeElement&&pane.contains(document.activeElement)&&document.activeElement.tagName==="INPUT"))render()}
  async function act(path,body,ok){busy=true;err="";render();
    try{const r=await call("POST",path,{channel:CH,...body});if(ok)ok(r)}catch(e){err=e.message}
    busy=false;await load()}
  setInterval(()=>{if(isOpen()&&!document.hidden)load()},20000);
  // gifts can arrive while you're on another tab too
  setInterval(()=>{if(!isOpen()&&!document.hidden&&ONLINE.signedIn())load()},120000);setTimeout(()=>{if(ONLINE.signedIn())load()},4000);

  // little price chart: one line per answer
  function chart(m,cols){const H=m.hist||[];if(H.length<2)return"";const W=100,h=30,n=H.length;
    const lines=m.opts.map((o,i)=>`<polyline fill="none" stroke="${cols[i]}" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="${H.map((p,j)=>`${(j/(n-1)*W).toFixed(1)},${(h-(p[i]||0)*h).toFixed(1)}`).join(" ")}"/>`).join("");
    return `<div class="pmchartw"><small>${L("Chances over time","Probabilità nel tempo")}</small><svg class="pmchart" viewBox="0 0 ${W} ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${W}" y1="${h/2}" y2="${h/2}" class="pmmid"/>${lines}</svg></div>`}

  function card(m){const W=data.wallet,open=m.state==="open",mine={},S=m.sport;m.mine.forEach(x=>mine[x.opt]=x);
    // which team (if any) each answer is; soccer has a Draw in the middle
    const teamOf=i=>!S||!S.teams?null:m.opts.length===3?(i===0?S.teams[0]:i===2?S.teams[1]:null):S.teams[i];
    const cols=m.opts.map((o,i)=>{const t=teamOf(i);return t?"#"+t.color:COLORS[i%COLORS.length]});
    let status;
    if(open)status=S?`${hm(S.starts)} · ${L("closes in","chiude tra")} ${left(m.closes-data.time)}`:`⏳ ${L("Closes in","Chiude tra")} ${left(m.closes-data.time)}`;
    else if(m.state==="wait")status=S&&S.live==="in"?`<b class="pmlivetag">● LIVE</b> ${esc(S.detail)}`:S?`🔒 ${esc(S.detail||L("Waiting for the result","In attesa del risultato"))}`:`🔒 ${L("Betting closed, result coming","Scommesse chiuse, risultato in arrivo")}`;
    else if(m.state==="void")status=`↩️ ${L("Cancelled, everyone got their Bucks back","Annullata, Bucks restituiti a tutti")}`;
    else status=`✅ ${L("Result","Risultato")}: <b>${esc(m.opts[m.winner].name)}</b>`;
    const score=S&&S.teams&&S.teams[0].score!=null?`<div class="pmscore">${S.teams.map(t=>`<span><i style="${badge(t.color)}">${esc(t.abbr)}</i> <b>${t.score}</b></span>`).join(`<em>–</em>`)}</div>`:"";
    let h=`<div class="pmc${m.state==="done"||m.state==="void"?" pmdone":""}"><div class="pmtop"><span class="pmcat">${esc(m.cat)}</span><small>${status}</small></div>
      <div class="pmhead"><div class="pmq"><b>${esc(m.q)}</b>${open?`<small>${S?L("Who wins? Tap a team to bet.","Chi vince? Tocca una squadra per puntare."):L("Tap an answer to bet.","Tocca una risposta per puntare.")}</small>`:""}</div>${chart(m,cols)}</div>${score}<div class="pmopts">`;
    m.opts.forEach((o,i)=>{const sel=pick&&pick.id===m.id&&pick.opt===i,win=m.state==="done"&&m.winner===i,mx=mine[i],t=teamOf(i);
      const label=t?`<i class="pmbadge" style="${badge(t.color)}">${esc(t.abbr)}</i><span>${t.rank?`<small class="pmrk">#${t.rank}</small> `:""}${esc(o.name)}${t.rec?` <small class="pmrec">${esc(t.rec)}</small>`:""}`:`<span>${esc(o.name)}`;
      h+=`<button class="pmo${sel?" on":""}${win?" win":""}" data-m="${m.id}" data-o="${i}" ${open&&W?"":"disabled"}><i class="pmfill" style="width:${pc(o.p)}%;background:${cols[i]}"></i>${label}${mx?`<small class="pmyou">${L("You","Tu")}: ${n0(mx.shares)} ${L("shares","quote")}</small>`:""}</span>
        <b>${pc(o.p)}%<small>${open?`${L("Bet","Punta")} 10 → ${L("win","vinci")} ${Math.round(10/o.p)}`:L("chance","prob.")}</small></b></button>`});
    h+=`</div>`;
    if(pick&&pick.id===m.id&&open&&W){const o=m.opts[pick.opt],a=Math.max(0,Math.floor(amt)||0),sh=a>0?buyShares(m.qty,m.b,pick.opt,a):0;
      const inIt=m.mine.reduce((s,x)=>s+x.spent,0),cap=Math.max(0,Math.min(data.rules.maxBuy,data.rules.maxIn-inIt,W.bal));
      h+=`<div class="pmbuy"><div class="lbrow"><input id="pmAmt" type="number" min="1" max="${Math.floor(cap)}" value="${a||""}" inputmode="numeric" aria-label="${L("Bucks to bet","Bucks da puntare")}">
        ${[10,50,100].map(v=>`<button class="btn" data-amt="${v}">${v}</button>`).join("")}<button class="btn" data-amt="${Math.floor(cap)}">${L("Max","Max")}</button></div>
        <p class="lbsub" id="pmPrev">${prev(m,a)}</p>
        <button class="btn hot" id="pmGo" ${busy||a<1||a>cap?"disabled":""}>${L("Buy","Compra")} “${esc(o.name)}” ${L("for","per")} ${n0(a)} Bucks</button>
        ${a>cap?`<p class="lbsub">${cap<1?L("You can't put more into this one.","Non puoi puntare di più su questa."):L("The most you can bet here right now is","Il massimo che puoi puntare qui ora è")+" "+n0(cap)+"."}</p>`:""}</div>`}
    if(m.mine.length){h+=`<div class="pmmine">${m.mine.map(x=>{const o=m.opts[x.opt].name;
      if(open)return `<div>${L("You hold","Hai")} <b>${n0(x.shares)}</b> “${esc(o)}” · ${L("put in","puntati")} ${n0(x.spent)} · ${L("worth","valgono")} <b>${n0(x.worth)}</b> ${L("now","ora")}
        <span><button class="btn" data-sell="${m.id}" data-o="${x.opt}" data-part=".5" ${busy?"disabled":""}>${L("Sell half","Vendi metà")}</button><button class="btn" data-sell="${m.id}" data-o="${x.opt}" data-part="1" ${busy?"disabled":""}>${L("Sell all","Vendi tutto")}</button></span></div>`;
      if(m.state==="wait")return `<div>${L("You hold","Hai")} <b>${n0(x.shares)}</b> “${esc(o)}”. ${L("If it wins you get","Se vince ricevi")} <b>${n0(x.shares)}</b> Bucks.</div>`;
      const gain=x.worth-x.spent;return `<div>“${esc(o)}”: ${L("put in","puntati")} ${n0(x.spent)}, ${L("got back","ricevuti")} <b>${n0(x.worth)}</b> <span class="${gain>=0?"pmup":"pmdn"}">${gain>=0?"+":"−"}${n0(Math.abs(gain))}</span></div>`}).join("")}</div>`}
    if(m.vol>0)h+=`<small class="pmfoot">${n0(m.vol)} Bucks ${L("bet by","puntati da")} ${m.traders} ${m.traders===1?L("player","giocatore"):L("players","giocatori")}</small>`;
    return h+`</div>`}
  function prev(m,a){if(!(a>0))return L("How many Bucks?","Quanti Bucks?");const o=m.opts[pick.opt],sh=buyShares(m.qty,m.b,pick.opt,a);
    return `${L("You get","Ricevi")} <b>${n0(sh)}</b> ${L("shares of","quote di")} “${esc(o.name)}” . ${L("If it wins you get","Se vince ricevi")} <b>${n0(sh)}</b> Bucks (<span class="pmup">+${n0(sh-a)}</span>).`}

  // what the filters let through, newest games first in date order
  function visible(){if(!data)return[];const want=filter==="open"?["open"]:filter==="wait"?["wait"]:["done","void"],s=search.trim().toLowerCase();
    let list=data.markets.filter(m=>want.includes(m.state)&&(lg==="all"||(lg==="custom"?!m.sport:m.sport&&m.sport.league===lg)));
    if(s)list=list.filter(m=>(m.q+" "+m.cat+" "+m.opts.map(o=>o.name).join(" ")+" "+(m.sport&&m.sport.teams?m.sport.teams.map(t=>t.abbr+" "+t.full).join(" "):"")).toLowerCase().includes(s));
    const when=m=>m.sport?m.sport.starts:m.closes;
    return list.sort((a,b)=>filter==="done"?when(b)-when(a):when(a)-when(b))}
  function renderList(){const box=$("pmList");if(!box)return;const list=visible();
    if(!list.length){box.innerHTML=`<p class="lbsub">${search?L("Nothing matches that search.","Nessun risultato."):filter==="open"?L("Nothing open here right now. Check back soon!","Niente di aperto qui ora. Torna presto!"):filter==="wait"?L("Nothing being played or waiting for a result.","Niente in corso o in attesa di risultato."):L("Nothing settled lately.","Niente concluso di recente.")}</p>`;return}
    let h="",lastDay="";
    for(const m of list.slice(0,shown)){const t=m.sport?m.sport.starts:m.closes,d=filter==="wait"?"":dayName(t);
      if(d!==lastDay){h+=`<h4 class="pmday">${d}</h4>`;lastDay=d}h+=card(m)}
    if(list.length>shown)h+=`<button class="btn pmmore" id="pmMore">${L("Show more","Mostra altro")} (${list.length-shown})</button>`;
    box.innerHTML=h;wireList()}

  function render(){if(!isOpen())return;
    const cash=$("pmCash");
    if(!data){cash.innerHTML="";pane.innerHTML=`<div class="pmmain">${err?`<div class="lbnote lbann">${esc(err)}</div>`:""}<p class="lbsub">${L("Loading…","Caricamento…")}</p></div>`;return}
    const W=data.wallet;
    cash.innerHTML=W?`<div><small>${L("Your Bucks","I tuoi Bucks")}</small><b>💵 ${n0(W.bal)}</b></div>${W.daily?`<button class="btn hot" id="pmDaily" ${busy?"disabled":""}>+${data.rules.daily} ${L("free","gratis")}</button>`:`<small>${L("More free in","Altri gratis tra")} ${left(W.nextDaily-data.time)}</small>`}`:"";
    let h=`<div class="pmmain">`;
    if(err)h+=`<div class="lbnote lbann">${esc(err)}</div>`;
    if(!W)h+=`<div class="lbjoin"><b>${L("Join the leaderboard to play","Entra in classifica per giocare")}</b><p class="lbsub">${L("You'll get","Riceverai")} 500 Bucks ${L("to start, and","per iniziare, e")} ${data.rules.daily} ${L("free every day.","gratis ogni giorno.")}</p><button class="btn hot" id="pmJoin">${L("Go to the leaderboard","Vai alla classifica")}</button></div>`;
    const cnt=k=>data.markets.filter(m=>k==="open"?m.state==="open":k==="wait"?m.state==="wait":m.state==="done"||m.state==="void").length;
    const F=[["open",L("Open","Aperte")],["wait",L("Live","In corso")],["done",L("Settled","Concluse")]],fi=F.findIndex(f=>f[0]===filter);
    h+=`<div class="lbseg" id="pmSeg" style="--i:${fi}"><i></i>${F.map(([k,n])=>`<button class="${k===filter?"on":""}" data-f="${k}">${n}${cnt(k)?` (${cnt(k)})`:""}</button>`).join("")}</div>`;
    // league chips: only the ones that have something in them
    const has=new Set(data.markets.map(m=>m.sport?m.sport.league:"custom")),names={};data.leagues.forEach(x=>names[x.k]=x.name); // only leagues still offered get a chip
    const chips=[["all",L("All","Tutto")],...Object.keys(names).filter(k=>has.has(k)).map(k=>[k,names[k]]),...(has.has("custom")?[["custom",L("Specials","Speciali")]]:[])];
    if(!chips.some(c=>c[0]===lg))lg="all";
    h+=`<div class="lbpills" id="pmLg">${chips.map(([k,n])=>`<button class="lbpill${k===lg?" on":""}" data-lg="${k}">${esc(n)}</button>`).join("")}</div>
      <input id="pmSearch" class="pmsearch" type="search" placeholder="${L("Search teams or questions","Cerca squadre o domande")}" aria-label="${L("Search","Cerca")}" value="${esc(search)}"><div id="pmList"></div></div><aside class="pmside">
      <div class="lbjoin pmhow"><b>${L("How it works","Come funziona")}</b><p class="lbsub">${L("Each answer shows its chance of happening, set by what players bet: 71% means people think it's likely. Pick one and bet Bucks. If you're right you win more than you bet, and long shots pay the most (Bet 10 → win 35). You can sell before betting closes. Bucks are play money, separate from your Duecks.","Ogni risposta mostra la sua probabilità, decisa da cosa puntano i giocatori: 71% vuol dire che si pensa sia probabile. Scegline una e punta Bucks. Se hai ragione vinci più di quanto hai puntato, e le sorprese pagano di più (Punta 10 → vinci 35). Puoi vendere prima che chiudano le scommesse. I Bucks sono finti, separati dai tuoi Dueck.")}</p></div>`;
    if(W)h+=`<div class="lbjoin pmgift"><b>${L("Gift Bucks","Regala Bucks")} 🎁</b><p class="lbsub">${L("Send Bucks to a friend. You can send up to","Manda Bucks a un amico. Puoi mandarne fino a")} ${data.rules.giftDay} ${L("a day","al giorno")} (${n0(Math.max(0,W.giftLeft))} ${L("left today","rimasti oggi")}).</p>
      <div class="lbrow"><input id="pmTo" maxlength="16" placeholder="${L("Player name","Nome del giocatore")}" aria-label="${L("Player name","Nome del giocatore")}" value="${esc(giftTo)}"><input id="pmGa" type="number" min="1" max="${Math.floor(Math.min(W.giftLeft,W.bal))}" value="${giftAmt}" inputmode="numeric" aria-label="${L("Bucks to send","Bucks da mandare")}" style="max-width:110px"><button class="btn" id="pmSend" ${busy||W.giftLeft<1?"disabled":""}>${L("Send","Manda")}</button></div></div>`;
    if(data.top.length)h+=`<h4 class="clbh">${L("Most Bucks","Più Bucks")}</h4><table class="lbt"><tbody>${data.top.map((r,i)=>`<tr class="${i<3?"lbtop":""}${r.me?" me":""}"><td>${["🥇","🥈","🥉"][i]||i+1}</td><td>${esc(r.name)}</td><td>${n0(r.bal)}</td></tr>`).join("")}</tbody></table>`;
    pane.innerHTML=h+`</aside>`;wire();renderList()}

  function wire(){const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("pmJoin",()=>{closePm();document.querySelector('#tabs .tab[data-t="lb"]').click()});
    on("pmDaily",()=>act("/api/pm/daily",{},r=>toast("💵 +"+r.got,L("Free Bucks! Come back tomorrow for more.","Bucks gratis! Torna domani per altri."))));
    const seg=$("pmSeg");seg.querySelectorAll("[data-f]").forEach((b,i)=>b.onclick=()=>{filter=b.dataset.f;pick=null;shown=25;seg.style.setProperty("--i",i);setTimeout(render,180)});
    $("pmLg").querySelectorAll("[data-lg]").forEach(b=>b.onclick=()=>{lg=b.dataset.lg;pick=null;shown=25;render()});
    const si=$("pmSearch");si.oninput=()=>{search=si.value;shown=25;renderList()};
    const ti=$("pmTo"),gi=$("pmGa");if(ti){ti.oninput=()=>giftTo=ti.value;gi.oninput=()=>giftAmt=+gi.value||0}
    on("pmSend",()=>{const to=ti.value.trim(),a=Math.floor(+gi.value||0);if(!to||a<1)return;
      act("/api/pm/gift",{to,amount:a},r=>{toast(L("Gift sent 🎁","Regalo mandato 🎁"),`${n0(a)} Bucks → ${esc(r.to)}`);giftTo=""})})}
  function wireList(){const box=$("pmList"),on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("pmMore",()=>{shown+=25;renderList()});
    box.querySelectorAll(".pmo[data-m]").forEach(b=>b.onclick=()=>{const id=+b.dataset.m,o=+b.dataset.o;pick=pick&&pick.id===id&&pick.opt===o?null:{id,opt:o};renderList();const i=$("pmAmt");if(i)i.focus({preventScroll:true})});
    const ai=$("pmAmt");if(ai){ai.oninput=()=>{amt=+ai.value||0;const m=data.markets.find(x=>x.id===pick.id),o=m.opts[pick.opt],a=Math.floor(amt),go=$("pmGo");
        $("pmPrev").innerHTML=prev(m,a);go.disabled=busy||a<1||a>+ai.max;go.textContent=`${L("Buy","Compra")} “${o.name}” ${L("for","per")} ${n0(Math.max(0,a))} Bucks`};
      ai.onkeydown=e=>{if(e.key==="Enter")$("pmGo").click()}}
    box.querySelectorAll("[data-amt]").forEach(b=>b.onclick=()=>{amt=+b.dataset.amt;renderList()});
    on("pmGo",()=>{const m=data.markets.find(x=>x.id===pick.id),o=m.opts[pick.opt].name,a=Math.floor(amt);
      act("/api/pm/buy",{id:pick.id,opt:pick.opt,amount:a},r=>{toast(L("Bet placed","Puntata fatta"),`${n0(r.shares)} ${L("shares of","quote di")} “${esc(o)}”`);pick=null})});
    box.querySelectorAll("[data-sell]").forEach(b=>b.onclick=()=>act("/api/pm/sell",{id:+b.dataset.sell,opt:+b.dataset.o,part:+b.dataset.part},r=>toast(L("Sold","Venduto"),`+${n0(r.got)} Bucks`)))}
})();
