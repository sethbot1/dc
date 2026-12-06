
// ---------- predictions: a prediction market with play-money Dueck Bucks ----------
// Copied into the beta by server/inject-client.py, right after the online script.
// Bucks live on the server, never in the save, so betting can never touch anyone's game progress.
// Sports games appear by themselves (from ESPN) with the bookmakers' odds; the admin adds the rest.
// Opens as its own full-screen window: a grid of markets, and a page per market with a chart and a bet slip.
(()=>{
  if(typeof ONLINE==="undefined"||!ONLINE.call)return;
  const CH=ONLINE_CFG.ch,call=ONLINE.call,esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const n0=v=>Math.floor(v+1e-9).toLocaleString(),pc=p=>Math.max(1,Math.min(99,Math.round(p*100)));
  // the same market maker as the server, for the bet slip's numbers
  const prices=(qty,b)=>{const m=Math.max(...qty),e=qty.map(x=>Math.exp((x-m)/b)),s=e.reduce((a,c)=>a+c,0);return e.map(x=>x/s)};
  const buyShares=(qty,b,i,A)=>b*Math.log(1+(Math.exp(A/b)-1)/prices(qty,b)[i]);
  const left=ms=>{ms=Math.max(0,ms);const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.ceil(ms%36e5/6e4);return d?`${d}d ${h}h`:h?`${h}h ${m}m`:`${m}m`};
  const LOC=LANG==="it"?"it-IT":undefined;
  const dayKey=t=>{const d=new Date(t);return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate()};
  const dayName=t=>{const n=new Date(),k=dayKey(t);if(k===dayKey(n))return L("Today","Oggi");if(k===dayKey(+n+864e5))return L("Tomorrow","Domani");if(k===dayKey(+n-864e5))return L("Yesterday","Ieri");
    return new Date(t).toLocaleDateString(LOC,{weekday:"short",month:"short",day:"numeric"})};
  const hm=t=>new Date(t).toLocaleTimeString(LOC,{hour:"numeric",minute:"2-digit"});
  const COLORS=["#2d9cdb","#e5484d","#f2a33a","#3ecf8e","#a77bf3","#8a9bb0"],YESNO=["#3ecf8e","#e5484d"];
  const ICON={General:"❓",Sports:"🏆",Dueck:"😎",Clans:"⚔️",School:"🏫"};
  // team badges: dark letters on light team colours so they stay readable
  // dark team colours (navy, black) disappear on the dark background, so lines, text and buttons use a lighter shade
  const lift=c=>{const n=parseInt(c,16),r=n>>16,g=n>>8&255,b=n&255,l=(.299*r+.587*g+.114*b)/255;if(l>=.38)return"#"+c;const k=Math.min(.6,(.38-l)/.38+.25),f=x=>Math.round(x+(255-x)*k);return `rgb(${f(r)},${f(g)},${f(b)})`};
  const badge=c=>{const n=parseInt(c,16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;return `background:#${c};color:${l>.62?"#111":"#fff"}`};

  // ---- the window ----
  const tb=document.createElement("button");tb.className="tab";tb.dataset.t="pm";tb.innerHTML=`<span>${L("Predict","Pronostici")}</span>`;
  document.querySelector('#tabs .tab[data-t="games"]').after(tb);
  const win=document.createElement("div");win.className="pmwin";win.id="pmwin";win.hidden=true;win.setAttribute("role","dialog");win.setAttribute("aria-modal","true");win.setAttribute("aria-label",L("Predict","Pronostici"));
  win.innerHTML=`<div class="pmx"><header class="pmbar"><button class="pmlogo" id="pmHome">🔮 ${L("Predict","Pronostici")}</button>
    <input id="pmSearch" class="pmsearch" type="search" placeholder="${L("Search markets and teams","Cerca mercati e squadre")}" aria-label="${L("Search","Cerca")}">
    <div class="pmcash" id="pmCash"></div><button class="pmclose" id="pmClose" aria-label="${L("Close Predict","Chiudi Pronostici")}">✕</button></header>
    <nav class="pmnav" id="pmNav"></nav><div class="pmscroll" id="pmScroll"><div class="pmbody" id="pmBody"></div></div></div>`;
  document.body.appendChild(win);
  const body=$("pmBody"),isOpen=()=>!win.hidden;
  let data=null,detail=null,err="",busy=false,view="all",search="",shown=24,openId=0,side="buy",pick=0,amt=10,giftTo="",giftAmt=50;
  function openPm(){if(typeof closeAllWins==="function")closeAllWins();win.hidden=false;if(typeof hideTip==="function")hideTip();render();load()}
  function closePm(){win.hidden=true}
  if(typeof closeAllWins==="function"){const orig=closeAllWins;closeAllWins=function(){orig.apply(this,arguments);closePm()}}
  $("tabs").addEventListener("click",e=>{if(e.target.closest('.tab[data-t="pm"]')){e.stopPropagation();openPm()}},true);
  $("pmClose").onclick=closePm;
  $("pmHome").onclick=()=>{openId=0;view="all";render();$("pmScroll").scrollTop=0};
  const si=$("pmSearch");si.oninput=()=>{search=si.value;shown=24;if(openId){openId=0;render()}else renderBody()};
  addEventListener("keydown",e=>{if(e.key!=="Escape"||!isOpen())return;if(openId){openId=0;render()}else closePm()});

  // ---- talking to the server ----
  let seenGift=0;try{seenGift=+localStorage.getItem("dueck-pm-gift-"+CH)||0}catch(e){}
  async function load(){try{data=await call("GET","/api/pm?channel="+CH);
      if(openId)detail=await call("GET",`/api/pm/market?channel=${CH}&id=${openId}`);err="";
      const g=(data.gifts||[]).filter(x=>x.id>seenGift);
      if(g.length){if(seenGift)g.reverse().forEach(x=>toast(L("🎁 Gift!","🎁 Regalo!"),`${esc(x.name)} ${L("sent you","ti ha mandato")} ${n0(x.amt)} Bucks`,6000));
        seenGift=data.gifts[0].id;try{localStorage.setItem("dueck-pm-gift-"+CH,seenGift)}catch(e){}}}
    catch(e){err=e.message}
    // don't redraw under someone who is typing
    if(isOpen()&&!(document.activeElement&&win.contains(document.activeElement)&&document.activeElement.tagName==="INPUT"))render()}
  async function act(path,b,ok){busy=true;err="";render();
    try{const r=await call("POST",path,{channel:CH,...b});if(ok)ok(r)}catch(e){err=e.message}
    busy=false;await load()}
  async function openMarket(id,opt){openId=id;pick=opt||0;side="buy";detail=null;render();$("pmScroll").scrollTop=0;
    try{detail=await call("GET",`/api/pm/market?channel=${CH}&id=${id}`)}catch(e){err=e.message}render()}
  const every=ONLINE.every||((ms,_,f)=>setInterval(f,ms)); // checks less often in low usage mode
  every(20000,60000,()=>{if(isOpen()&&!document.hidden)load()});
  every(120000,600000,()=>{if(!isOpen()&&!document.hidden&&ONLINE.signedIn())load()});setTimeout(()=>{if(ONLINE.signedIn())load()},4000);

  // ---- bits shared by cards and market pages ----
  const teamOf=(m,i)=>!m.sport||!m.sport.teams?null:m.opts.length===3?(i===0?m.sport.teams[0]:i===2?m.sport.teams[1]:null):m.sport.teams[i];
  const yesNo=m=>!m.sport&&m.opts.length===2&&m.opts[0].name==="Yes"&&m.opts[1].name==="No";
  const rgb=c=>{const n=parseInt(c,16);return[n>>16,n>>8&255,n&255]},near=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])<90};
  // two teams in nearly the same colour (two navies): the second one gets orange so the lines can be told apart
  const colors=m=>yesNo(m)?YESNO:m.opts.map((o,i)=>{const t=teamOf(m,i),t0=teamOf(m,0);return !t?COLORS[i%COLORS.length]:i>0&&t0&&t!==t0&&near(t.color,t0.color)?"#f2a33a":lift(t.color)});
  const when=m=>m.sport?m.sport.starts:m.closes;
  function status(m){
    if(m.state==="open")return m.sport?`${dayName(m.sport.starts)} ${hm(m.sport.starts)}`:`${L("Ends in","Finisce tra")} ${left(m.closes-data.time)}`;
    if(m.state==="wait")return m.sport&&m.sport.live==="in"?`<b class="pmlive">● LIVE</b> ${esc(m.sport.detail)}`:m.sport?esc(m.sport.detail||L("Waiting for the result","In attesa del risultato")):L("Waiting for the result","In attesa del risultato");
    if(m.state==="void")return L("Cancelled · refunded","Annullata · rimborsata");
    return `${L("Resolved","Risolta")}: <b>${esc(m.opts[m.winner].name)}</b>`}
  const icon=m=>m.sport?`<span class="pmico pmicoS">${m.sport.teams.map(t=>`<i style="${badge(t.color)}">${esc(t.abbr.slice(0,3))}</i>`).join("")}</span>`:`<span class="pmico">${ICON[m.cat]||"❓"}</span>`;
  const label=(m,i)=>{const t=teamOf(m,i),o=m.opts[i];return t?`<i class="pmbadge" style="${badge(t.color)}">${esc(t.abbr)}</i><span class="pmname">${t.rank?`<small>#${t.rank}</small> `:""}${esc(o.name)}${t.rec?` <small>${esc(t.rec)}</small>`:""}</span>`:`<span class="pmname">${esc(o.name)}</span>`};
  const score=m=>m.sport&&m.sport.teams&&m.sport.teams[0].score!=null?`<div class="pmscore">${m.sport.teams.map(t=>`<span><i style="${badge(t.color)}">${esc(t.abbr)}</i><b>${t.score}</b></span>`).join("")}</div>`:"";
  const vol=m=>`💵 ${n0(m.vol)} ${L("Vol.","Vol.")}`;
  // half-circle "chance" gauge, like the big number on a yes/no market
  const gauge=p=>`<div class="pmgauge"><svg viewBox="0 0 80 44"><path d="M6 40a34 34 0 0 1 68 0" class="g0" pathLength="100"/><path d="M6 40a34 34 0 0 1 68 0" class="g1" pathLength="100" stroke-dasharray="${pc(p)} 100" style="stroke:${p>=.5?"var(--rise)":"var(--fall)"}"/></svg><b>${pc(p)}%</b><small>${L("chance","prob.")}</small></div>`;

  function card(m){const cols=colors(m),open=m.state==="open",S=m.sport;
    let h=`<div class="pmcard${open?"":" pmshut"}" data-open="${m.id}">`;
    if(S){h+=`<div class="pmch"><span>${esc(m.cat)}</span><span>${status(m)}</span></div>${score(m)}<div class="pmrows">`;
      m.opts.forEach((o,i)=>{const mine=m.mine.find(x=>x.opt===i);h+=`<div class="pmrow${m.state==="done"&&m.winner===i?" win":""}">${label(m,i)}${mine?`<em class="pmheld">${n0(mine.shares)}</em>`:""}<b>${pc(o.p)}%</b>
        ${open?`<button class="pmpill" data-bet="${m.id}" data-o="${i}" style="--c:${cols[i]}">${esc(teamOf(m,i)?teamOf(m,i).abbr:o.name)} ${pc(o.p)}¢</button>`:""}</div>`});
      h+=`</div>`}
    else{h+=`<div class="pmtop">${icon(m)}<b class="pmtitle">${esc(m.q)}</b>${yesNo(m)?gauge(m.opts[0].p):""}</div>`;
      if(yesNo(m))h+=open?`<div class="pmyn"><button class="pmyes" data-bet="${m.id}" data-o="0">${L("Buy Yes","Compra Sì")} ↑</button><button class="pmno" data-bet="${m.id}" data-o="1">${L("Buy No","Compra No")} ↓</button></div>`:`<div class="pmres">${status(m)}</div>`;
      else{h+=`<div class="pmrows">`;const order=m.opts.map((o,i)=>i).sort((a,b)=>m.opts[b].p-m.opts[a].p);
        order.slice(0,3).forEach(i=>{const o=m.opts[i];h+=`<div class="pmrow${m.state==="done"&&m.winner===i?" win":""}"><span class="pmname">${esc(o.name)}</span><b>${pc(o.p)}%</b>${open?`<button class="pmmini" data-bet="${m.id}" data-o="${i}">${L("Buy","Compra")}</button>`:""}</div>`});
        if(m.opts.length>3)h+=`<small class="pmmore">+${m.opts.length-3} ${L("more","altre")}</small>`;h+=`</div>`}}
    h+=`<div class="pmcf"><span>${vol(m)}</span>${S?"":`<span>${status(m)}</span>`}${m.mine.length?`<span class="pmyou">${L("You're in","Hai puntato")}</span>`:""}</div></div>`;
    return h}

  // ---- the list ----
  const NAVS=()=>{const has=new Set(data.markets.filter(m=>m.state==="open").map(m=>m.sport?m.sport.league:"custom"));
    const live=data.markets.filter(m=>m.state==="wait").length,mine=data.markets.filter(m=>m.mine.length).length;
    return [["all",L("All","Tutti")],...(live?[["live",`<span class="pmdot"></span>${L("Live","Live")} ${live}`]]:[]),...data.leagues.filter(x=>has.has(x.k)).map(x=>[x.k,esc(x.name)]),
      ...(has.has("custom")?[["custom",L("Specials","Speciali")]]:[]),...(mine?[["mine",L("My bets","Le mie")+` ${mine}`]]:[]),["settled",L("Settled","Concluse")]]};
  function visible(){const s=search.trim().toLowerCase();
    let list=data.markets.filter(m=>view==="live"?m.state==="wait":view==="settled"?m.state==="done"||m.state==="void":view==="mine"?m.mine.length:
      m.state==="open"&&(view==="all"||(view==="custom"?!m.sport:m.sport&&m.sport.league===view)));
    if(s)list=list.filter(m=>(m.q+" "+m.cat+" "+m.opts.map(o=>o.name).join(" ")+" "+(m.sport&&m.sport.teams?m.sport.teams.map(t=>t.abbr+" "+t.full).join(" "):"")).toLowerCase().includes(s));
    const rank={open:0,wait:1,done:2,void:2};
    return list.sort((a,b)=>view==="settled"?when(b)-when(a):view==="mine"?rank[a.state]-rank[b.state]||when(a)-when(b):when(a)-when(b))}
  function renderNav(){const n=$("pmNav");if(!data){n.innerHTML="";return}const navs=NAVS();if(!navs.some(x=>x[0]===view))view="all";
    n.innerHTML=navs.map(([k,t])=>`<button class="${k===view&&!openId?"on":""}" data-v="${k}">${t}</button>`).join("");
    n.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{view=b.dataset.v;openId=0;shown=24;render();$("pmScroll").scrollTop=0})}
  function renderCash(){const c=$("pmCash"),W=data&&data.wallet;
    c.innerHTML=!data?"":W?`<div class="pmbal"><small>${L("Bucks","Bucks")}</small><b>💵 ${n0(W.bal)}</b></div>${W.daily?`<button class="pmfree" id="pmDaily" ${busy?"disabled":""}>+${data.rules.daily} ${L("free","gratis")}</button>`:`<small class="pmnext">${L("Free Bucks in","Bucks gratis tra")} ${left(W.nextDaily-data.time)}</small>`}`
      :`<button class="pmfree" id="pmJoin2">${L("Sign up to bet","Iscriviti per puntare")}</button>`;
    const d=$("pmDaily");if(d)d.onclick=()=>act("/api/pm/daily",{},r=>toast("💵 +"+r.got,L("Free Bucks! Come back tomorrow for more.","Bucks gratis! Torna domani per altri.")));
    const j=$("pmJoin2");if(j)j.onclick=join}
  function join(){closePm();document.querySelector('#tabs .tab[data-t="lb"]').click()}
  function render(){if(!isOpen())return;renderCash();renderNav();renderBody()}
  function renderBody(){
    if(!data){body.innerHTML=`<p class="pmempty">${err?esc(err):L("Loading…","Caricamento…")}</p>`;return}
    body.classList.remove("pmmkt");if(openId)return renderMarket();
    const list=visible(),W=data.wallet;
    let h=`<div class="pmmain">${err?`<div class="pmerr">${esc(err)}</div>`:""}`;
    if(!W)h+=`<div class="pmjoin"><b>${L("Get 500 free Bucks to start","Ricevi 500 Bucks gratis per iniziare")}</b><span>${L("Join the leaderboard (it only takes a name) and you can bet on every market here.","Entra in classifica (serve solo un nome) e potrai puntare su tutti i mercati.")}</span><button class="pmblue" id="pmJoin">${L("Join","Entra")}</button></div>`;
    if(!list.length)h+=`<p class="pmempty">${search?L("No markets match that search.","Nessun mercato trovato."):view==="live"?L("Nothing being played right now.","Niente in corso ora."):view==="settled"?L("Nothing settled lately.","Niente concluso di recente."):L("No markets open here right now. Check back soon!","Nessun mercato aperto ora. Torna presto!")}</p>`;
    else{let last=null,g="";for(const m of list.slice(0,shown)){const d=view==="live"||view==="mine"?"":dayName(when(m));if(d!==last){if(g)h+=g+"</div>";h+=d?`<h4 class="pmday">${d}</h4>`:"";g=`<div class="pmgrid">`;last=d}g+=card(m)}
      h+=g+"</div>";if(list.length>shown)h+=`<button class="pmshowmore" id="pmMore">${L("Show more","Mostra altro")} (${list.length-shown})</button>`}
    h+=`</div><aside class="pmside">`;
    if(W)h+=`<div class="pmbox"><b>${L("Gift Bucks","Regala Bucks")} 🎁</b><small>${L("Up to","Fino a")} ${data.rules.giftDay} ${L("a day","al giorno")} · ${n0(Math.max(0,W.giftLeft))} ${L("left today","rimasti oggi")}</small>
      <input id="pmTo" maxlength="16" placeholder="${L("Player name","Nome del giocatore")}" aria-label="${L("Player name","Nome del giocatore")}" value="${esc(giftTo)}"><div class="pmgiftrow"><input id="pmGa" type="number" min="1" max="${Math.floor(Math.min(W.giftLeft,W.bal))}" value="${giftAmt}" inputmode="numeric" aria-label="${L("Bucks to send","Bucks da mandare")}"><button class="pmblue" id="pmSend" ${busy||W.giftLeft<1?"disabled":""}>${L("Send","Manda")}</button></div></div>`;
    if(data.top.length)h+=`<div class="pmbox"><b>${L("Leaderboard","Classifica")}</b><small>${L("Most Bucks","Più Bucks")}</small><ol class="pmtop10">${data.top.map((r,i)=>`<li class="${r.me?"me":""}"><span>${i+1}</span>${esc(r.name)}<b>💵 ${n0(r.bal)}</b></li>`).join("")}</ol></div>`;
    h+=`<div class="pmbox"><b>${L("How it works","Come funziona")}</b><small class="pmhow">${L("Every market shows the chance of each answer, set by what players bet. Buy an answer: if it happens, each share pays 1 Buck, so buying at 25¢ pays 4× your bet. Sports games open at the bookmakers' odds, close at kick-off and pay out on the final score. Bucks are play money, separate from your Duecks.","Ogni mercato mostra la probabilità di ogni risposta, decisa da cosa puntano i giocatori. Compra una risposta: se succede, ogni quota paga 1 Buck, quindi comprando a 25¢ ricevi 4 volte la puntata. Le partite aprono con le quote dei bookmaker, chiudono al calcio d'inizio e pagano sul risultato finale. I Bucks sono finti, separati dai tuoi Dueck.")}</small></div></aside>`;
    body.innerHTML=h;
    const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("pmJoin",join);on("pmMore",()=>{shown+=24;renderBody()});
    body.querySelectorAll("[data-open]").forEach(c=>c.onclick=e=>{const b=e.target.closest("[data-bet]");openMarket(+c.dataset.open,b?+b.dataset.o:0)});
    const ti=$("pmTo"),gi=$("pmGa");if(ti){ti.oninput=()=>giftTo=ti.value;gi.oninput=()=>giftAmt=+gi.value||0}
    on("pmSend",()=>{const to=ti.value.trim(),a=Math.floor(+gi.value||0);if(!to||a<1)return;
      act("/api/pm/gift",{to,amount:a},r=>{toast(L("Gift sent 🎁","Regalo mandato 🎁"),`${n0(a)} Bucks → ${esc(r.to)}`);giftTo=""})})}

  // ---- one market's page ----
  function bigChart(m){const H=m.hist||[],T=m.histT||[],cols=colors(m);if(H.length<2)return`<div class="pmbig pmbig0">${L("The chart fills in as the price moves.","Il grafico si riempie man mano che il prezzo cambia.")}</div>`;
    const W=600,h=220,n=H.length,x=j=>(T.length===n&&T[n-1]>T[0]?(T[j]-T[0])/(T[n-1]-T[0]):j/(n-1))*W;
    const lines=(yesNo(m)?[0]:m.opts.map((o,i)=>i)).map(i=>`<polyline fill="none" stroke="${cols[i]}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round" points="${H.map((p,j)=>`${x(j).toFixed(1)},${(h-(p[i]||0)*h).toFixed(1)}`).join(" ")}"/>`).join("");
    const grid=[.25,.5,.75].map(g=>`<line x1="0" x2="${W}" y1="${h-g*h}" y2="${h-g*h}" class="pmgl"/>`).join("");
    return `<div class="pmbig"><svg viewBox="0 0 ${W} ${h}" preserveAspectRatio="none">${grid}${lines}</svg>${[.25,.5,.75].map(g=>`<span class="pmyl" style="bottom:${g*100}%">${g*100}%</span>`).join("")}
      <span class="pmxl" style="left:0">${T[0]?dayName(T[0])+" "+hm(T[0]):""}</span><span class="pmxl" style="right:0">${m.state==="open"||m.state==="wait"?L("Now","Ora"):""}</span></div>`}
  function renderMarket(){const m=(detail&&detail.market&&detail.market.id===openId)?detail.market:data.markets.find(x=>x.id===openId);
    if(!m){body.innerHTML=`<p class="pmempty">${L("Loading…","Caricamento…")}</p>`;return}
    const cols=colors(m),open=m.state==="open",W=data.wallet,S=m.sport;if(pick>=m.opts.length)pick=0;
    const lead=yesNo(m)?0:m.opts.reduce((b,o,i)=>o.p>m.opts[b].p?i:b,0);
    let h=`<div class="pmmain pmA"><button class="pmback" id="pmBack">← ${L("All markets","Tutti i mercati")}</button>${err?`<div class="pmerr">${esc(err)}</div>`:""}
      <div class="pmdh">${icon(m)}<div><small>${esc(m.cat)} · ${status(m)}</small><h2>${esc(m.q)}</h2></div></div>${score(m)}
      <div class="pmlegend">${(yesNo(m)?[0]:m.opts.map((o,i)=>i)).map(i=>`<span><i style="background:${cols[i]}"></i>${esc(m.opts[i].name)} <b>${pc(m.opts[i].p)}%</b></span>`).join("")}</div>
      <div class="pmbighead"><b style="color:${cols[lead]}">${pc(m.opts[lead].p)}% ${L("chance","prob.")}</b><small>${yesNo(m)?"":esc(m.opts[lead].name)}</small></div>${bigChart(m)}
      <div class="pmstats"><span>${vol(m)}</span><span>👥 ${m.traders} ${m.traders===1?L("player","giocatore"):L("players","giocatori")}</span><span>🕑 ${open?`${L("Betting closes","Chiude")} ${dayName(m.closes)} ${hm(m.closes)}`:status(m)}</span></div>
      <div class="pmoutcomes"><div class="pmoh"><span>${L("Outcome","Esito")}</span><span>${L("Chance","Prob.")}</span><span></span></div>`;
    m.opts.forEach((o,i)=>{h+=`<div class="pmorow${m.state==="done"&&m.winner===i?" win":""}">${label(m,i)}<b>${pc(o.p)}%</b>${open&&W?`<button class="pmpill${pick===i&&side==="buy"?" on":""}" data-pick="${i}" style="--c:${cols[i]}">${L("Buy","Compra")} ${pc(o.p)}¢</button>`:m.state==="done"&&m.winner===i?`<span class="pmwon">✓ ${L("Won","Vinto")}</span>`:"<span></span>"}</div>`});
    h+=`</div></div><div class="pmmain pmB">`;
    if(m.mine.length)h+=`<h3 class="pmh3">${L("Your position","La tua posizione")}</h3><div class="pmpos">${m.mine.map(x=>{const g=x.worth-x.spent;return `<div><span>${label(m,x.opt)}</span><span>${n0(x.shares)} ${L("shares","quote")}</span><span>${L("Bet","Puntati")} ${n0(x.spent)}</span><span>${m.state==="open"?L("Worth","Valore"):m.state==="wait"?L("Pays if right","Paga se vince"):L("Got back","Ricevuti")} <b>${n0(m.state==="wait"?x.shares:x.worth)}</b>${m.state==="wait"?"":` <em class="${g>=0?"pmup":"pmdn"}">${g>=0?"+":"−"}${n0(Math.abs(g))}</em>`}</span></div>`}).join("")}</div>`;
    const A=detail&&detail.market&&detail.market.id===openId?detail.activity:[];
    if(A.length)h+=`<h3 class="pmh3">${L("Activity","Attività")}</h3><div class="pmact">${A.map(a=>`<div><b>${esc(a.name)}</b> ${a.shares>0?`<span class="pmup">${L("bought","ha comprato")}</span>`:`<span class="pmdn">${L("sold","ha venduto")}</span>`} ${n0(Math.abs(a.shares))} <b style="color:${cols[a.opt]}">${esc(m.opts[a.opt].name)}</b> ${L("for","per")} 💵 ${n0(Math.abs(a.bucks))}<small>${dayName(a.at)} ${hm(a.at)}</small></div>`).join("")}</div>`;
    h+=`<h3 class="pmh3">${L("Rules","Regole")}</h3><p class="pmrules">${S?L("Resolves to the team that wins, using the final score from ESPN. Betting closes when the game starts. If it ends in a tie, is postponed or cancelled, everyone gets their Bucks back.","Si risolve con la squadra che vince, secondo il risultato finale di ESPN. Le puntate chiudono all'inizio della partita. Se finisce in pareggio, viene rinviata o annullata, tutti riavranno i loro Bucks."):L("The admin picks the right answer once it's decided. Betting closes at the time shown. If the market is cancelled, everyone gets their Bucks back.","L'admin sceglie la risposta giusta quando è deciso. Le puntate chiudono all'ora indicata. Se il mercato viene annullato, tutti riavranno i loro Bucks.")}</p></div>`;
    // the bet slip
    h+=`<aside class="pmside pmS"><div class="pmslip">`;
    if(!W)h+=`<b class="pmslipt">${L("Sign up to bet","Iscriviti per puntare")}</b><p class="pmhow">${L("Join the leaderboard and get 500 free Bucks.","Entra in classifica e ricevi 500 Bucks gratis.")}</p><button class="pmblue pmwide" id="pmJoin">${L("Join","Entra")}</button>`;
    else if(!open)h+=`<b class="pmslipt">${m.state==="wait"?L("Betting closed","Puntate chiuse"):L("This market is over","Mercato concluso")}</b><p class="pmhow">${m.state==="wait"?L("It pays out when the result is in.","Paga quando arriva il risultato."):status(m)}</p>`;
    else{const held=m.mine;
      h+=`<div class="pmtabs"><button class="${side==="buy"?"on":""}" data-side="buy">${L("Buy","Compra")}</button><button class="${side==="sell"?"on":""}" data-side="sell" ${held.length?"":"disabled"}>${L("Sell","Vendi")}</button></div>`;
      if(side==="buy"){const inIt=held.reduce((s,x)=>s+x.spent,0),cap=Math.max(0,Math.min(data.rules.maxBuy,data.rules.maxIn-inIt,W.bal));
        h+=`<div class="pmpick${m.opts.length>2?" pmpick3":""}">${m.opts.map((o,i)=>`<button class="${pick===i?"on":""}" data-pick="${i}" style="--c:${cols[i]}">${esc(teamOf(m,i)?teamOf(m,i).abbr:o.name)} ${pc(o.p)}¢</button>`).join("")}</div>
          <label class="pmamt"><span>${L("Amount","Importo")}</span><input id="pmAmt" type="number" min="1" max="${Math.floor(cap)}" value="${amt||""}" inputmode="numeric"><em>Bucks</em></label>
          <div class="pmchips">${[1,10,50,100].map(v=>`<button data-add="${v}">+${v}</button>`).join("")}<button data-add="max">${L("Max","Max")}</button></div>
          <div id="pmCalc"></div><button class="pmblue pmwide" id="pmGo"></button>
          <small class="pmfine">${L("Balance","Saldo")} 💵 ${n0(W.bal)} · ${L("max","max")} ${data.rules.maxBuy} ${L("per bet","a puntata")}, ${data.rules.maxIn} ${L("per market","per mercato")}${inIt?` (${n0(inIt)} ${L("in","dentro")})`:""}</small>`}
      else h+=held.map(x=>`<div class="pmsell">${label(m,x.opt)}<small>${n0(x.shares)} ${L("shares","quote")} · ${L("worth","valgono")} <b>💵 ${n0(x.worth)}</b></small><div><button data-sell="${x.opt}" data-part=".5" ${busy?"disabled":""}>${L("Sell half","Vendi metà")}</button><button class="pmred" data-sell="${x.opt}" data-part="1" ${busy?"disabled":""}>${L("Sell all","Vendi tutto")}</button></div></div>`).join("")}
    h+=`</div></aside>`;
    body.innerHTML=h;body.classList.add("pmmkt");wireMarket(m)}
  function calc(m){const a=Math.max(0,Math.floor(amt)||0),ai=$("pmAmt"),cap=ai?+ai.max:0,o=m.opts[pick],go=$("pmGo"),box=$("pmCalc");if(!box)return;
    const sh=a>0?buyShares(m.qty,m.b,pick,a):0;
    box.innerHTML=`<div class="pmline"><span>${L("Avg price","Prezzo medio")}</span><b>${a>0?pc(a/sh)+"¢":"–"}</b></div><div class="pmline"><span>${L("Shares","Quote")}</span><b>${a>0?n0(sh):"–"}</b></div>
      <div class="pmline pmwin2"><span>${L("To win","Per vincere")} 💵</span><b>${a>0?n0(sh):"0"}${a>0?` <small>(+${Math.round((sh/a-1)*100)}%)</small>`:""}</b></div>${a>cap?`<p class="pmwarn">${cap<1?L("You can't put more into this one.","Non puoi puntare di più su questa."):L("The most you can bet here is","Il massimo che puoi puntare qui è")+" "+n0(cap)+"."}</p>`:""}`;
    go.textContent=`${L("Buy","Compra")} ${o.name}`;go.disabled=busy||a<1||a>cap}
  function wireMarket(m){const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("pmBack",()=>{openId=0;render()});on("pmJoin",join);
    body.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{pick=+b.dataset.pick;side="buy";renderMarket()});
    body.querySelectorAll("[data-side]").forEach(b=>b.onclick=()=>{side=b.dataset.side;renderMarket()});
    const ai=$("pmAmt");if(ai){ai.oninput=()=>{amt=+ai.value||0;calc(m)};ai.onkeydown=e=>{if(e.key==="Enter")$("pmGo").click()};calc(m)}
    body.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{const cap=+ai.max;amt=b.dataset.add==="max"?cap:Math.min(cap,(Math.floor(amt)||0)+ +b.dataset.add);ai.value=amt;calc(m)});
    on("pmGo",()=>{const o=m.opts[pick].name,a=Math.floor(amt);act("/api/pm/buy",{id:m.id,opt:pick,amount:a},r=>toast(L("Bet placed","Puntata fatta"),`${n0(r.shares)} ${L("shares of","quote di")} “${esc(o)}” · ${L("pays","paga")} 💵 ${n0(r.shares)} ${L("if right","se vince")}`))});
    body.querySelectorAll("[data-sell]").forEach(b=>b.onclick=()=>act("/api/pm/sell",{id:m.id,opt:+b.dataset.sell,part:+b.dataset.part},r=>{toast(L("Sold","Venduto"),`+${n0(r.got)} Bucks`);side="buy"}))}
})();
