// ---------- online: leaderboards, cloud save, events and visit stats (talks to the Dueck server) ----------
// Shared by the main game and the beta; server/inject-client.py copies it into both pages.
// The page sets ONLINE_CFG first: {ch, api, lock, saveKey, acct}.
// Offline farming stays here in the browser. The server keeps accounts, saves, leaderboards and visit counts.
// Progress safety: before a server save ever replaces this browser's save, the browser's save is backed up,
// and this browser never uploads until it has checked the server first, so an old save can't overwrite a newer one.
const ONLINE=(()=>{
  const C=ONLINE_CFG,CH=C.ch,K=C.acct,SK=C.saveKey;
  const rid=()=>{const a=new Uint8Array(16);crypto.getRandomValues(a);return[...a].map(b=>b.toString(36).padStart(2,"0")).join("").slice(0,22)};
  let st={};try{st=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  const keep=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
  if(!C.lock){const qa=new URLSearchParams(location.search).get("api");if(qa){st.api=qa;keep()}}
  if(!st.vid){st.vid=rid();keep()}
  const sid=rid(),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const api=()=>String((C.lock?"":st.api)||C.api||"").replace(/\/+$/,"");
  // what this browser had saved before the game started (before offline earnings were added)
  let hadLocal=false,localLast=0,localEver=0;try{const r=localStorage.getItem(SK);if(r){const o=JSON.parse(r);hadLocal=true;localLast=+o.last||0;localEver=+(o.ever!=null?o.ever:o.all)||0}}catch(e){}
  let outArm=0,formErr="",status="",lastSync=0,board="ever",boardData=null,busy=false,showCode=false,synced=false,rev=null,ver=null,choice=null,me=null,live=null;

  async function call(method,p,body,opt={}){
    if(!api())throw new Error(L("No server address set yet.","Nessun indirizzo del server."));
    const h={};if(body!=null)h["Content-Type"]="application/json";if(st.token&&!opt.anon)h.Authorization="Bearer "+st.token;
    const ac=new AbortController(),to=setTimeout(()=>ac.abort(),opt.ms||10000);
    try{const r=await fetch(api()+p,{method,headers:h,body:body==null?undefined:JSON.stringify(body),signal:ac.signal,keepalive:!!opt.keepalive});
      if(r.status===204)return{};const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||("Error "+r.status)),{status:r.status,body:j});return j}
    catch(e){if(e.name==="AbortError")throw new Error(L("The server didn't answer.","Il server non risponde."));if(e instanceof TypeError)throw new Error(L("Can't reach the server.","Server non raggiungibile."));throw e}
    finally{clearTimeout(to)}}

  // ---- visit stats: anonymous ids, no names, no IP addresses kept ----
  let seen=0,lastT=performance.now();
  function ev(type,extra){if(!api())return;call("POST","/api/event",{channel:CH,vid:st.vid,sid,type,...extra},{keepalive:true,ms:6000,anon:true}).catch(()=>{})}
  setInterval(()=>{const t=performance.now();if(!document.hidden)seen+=(t-lastT)/1000;lastT=t},1000);
  setInterval(()=>{if(!document.hidden)ev("beat",{secs:Math.round(seen)})},60000);
  addEventListener("visibilitychange",()=>{if(document.hidden)ev("beat",{secs:Math.round(seen)})});
  document.addEventListener("click",e=>{const t=e.target.closest("#tabs .tab[data-t]");if(t){ev("open",{name:"tab:"+t.dataset.t});return}
    const g=e.target.closest("#gmGrid [data-game]");if(g)ev("open",{name:"game:"+g.dataset.game})},true);
  ev("view");

  // ---- announcements and global events ----
  async function pollLive(){if(!api())return;let j;try{j=await call("GET","/api/live?channel="+CH,null,{anon:true})}catch(e){return}live=j;
    const a=j.announce;if(a&&a.id!==st.seenAnn){st.seenAnn=a.id;keep();toast(L("Announcement","Annuncio"),esc(a.text),12000);const n=$("news");if(n){n.textContent=a.text;n.style.animation="none";void n.offsetWidth;n.style.animation=""}}
    const e=j.event;S.buffs=S.buffs.filter(b=>!b.ev||(e&&b.ev===e.id));
    if(e&&e.ends>j.time&&!S.buffs.some(b=>b.ev===e.id)){
      // the end time comes from the server's clock, so every player's event ends together
      S.buffs.push({name:e.name,end:Date.now()+(e.ends-j.time),ev:e.id,cm:e.cm||1,km:e.km||1});
      if(e.id!==st.seenEv){st.seenEv=e.id;keep();toast(L("Event!","Evento!"),L(`<b>${esc(e.name)}</b> for everyone, for ${time((e.ends-j.time)/1000)}.`,`<b>${esc(e.name)}</b> per tutti, per ${time((e.ends-j.time)/1000)}.`),8000)}}
    if(tab==="lb")render()}
  setInterval(()=>{if(!document.hidden)pollLive()},120000);
  addEventListener("visibilitychange",()=>{if(!document.hidden)pollLive()});

  // ---- cloud save ----
  function offline(away){recalc();if(away>60&&G.base>0){const rate=hv("h5")?.75:hv("h0")?.3:.1;const v=G.base*Math.min(away,7*86400)*rate;earn(v);
    toast(L("Welcome back!","Bentornato!"),L(`You were away ${time(away)}. Your shops made ${fmt(v)} Duecks.`,`Sei stato via ${time(away)}. I tuoi negozi hanno prodotto ${fmt(v)} Dueck.`),6000)}}
  const everOf=raw=>{try{const o=JSON.parse(raw);return+(o.ever!=null?o.ever:o.all)||0}catch(e){return 0}};
  // st.sync remembers the server version this browser last matched, and how far along the game was then.
  // st.pending is the same for an upload sent while the page was closing (its answer can't be read).
  const synced_=(v)=>{ver=v;st.sync={ver:v,ever:S.ever||0};st.pending=null;keep()};
  function adopt(j){
    // keep a copy of this browser's save first, so loading from the server can always be undone
    try{const cur=localStorage.getItem(SK);if(cur)localStorage.setItem(SK+"-backup-before-server-load",cur)}catch(e){}
    hydrate(JSON.parse(j.save));LOADFAIL=false;lastUKey="";rev=j.rev||0;
    // time away is measured with the server's clock, so changing the computer's clock doesn't change it
    offline(Math.max(0,(j.time-j.savedAt)/1000));recalc();save(true);synced=true;choice=null;synced_(j.ver||0)}
  function ask(j){choice=j;synced=false;rev=j.rev||0;
    toast(L("Pick a save","Scegli un salvataggio"),L("This device and the server have different games. Choose which to keep in the Leaderboard tab.","Questo dispositivo e il server hanno partite diverse. Scegli quale tenere nella scheda Classifica."),9000);if(tab==="lb")render()}
  const loaded=()=>toast(L("Loaded from server","Caricato dal server"),L("Your saved game came from the server.","La partita salvata arriva dal server."));
  async function pull(mode){
    const j=await call("GET","/api/save?channel="+CH);rev=j.rev||0;
    if(!j.save){synced=true;ver=0;return"none"}
    if(mode==="force"){adopt(j);return"loaded"}
    const ce=everOf(j.save);
    if(mode==="signin"){if((S.ever||0)<=ce*1.0001||(S.ever||0)<1000){adopt(j);loaded();return"loaded"}ask(j);return"choice"}
    if(mode==="conflict"){ask(j);return"choice"}
    // boot
    if(!hadLocal){adopt(j);loaded();return"loaded"}
    const sy=st.sync,pe=st.pending;
    if(pe&&j.usid&&j.usid===pe.usid){synced=true;synced_(j.ver);return"kept"} // our last upload made it: nothing new on the server
    if(sy&&j.ver===sy.ver){synced=true;ver=j.ver;return"kept"}                // server unchanged since we last matched it
    // only the server has new progress: load it, unless it somehow has LESS than this device (then ask)
    if(sy&&localEver<=Math.max(sy.ever,pe?pe.ever:0)*1.0001+1&&ce>=localEver*0.9999){adopt(j);loaded();return"loaded"}
    if(!sy){                                                                  // first time on this version: compare the two
      const cloudAt=j.savedAt-(j.time-Date.now());
      if(cloudAt>localLast+5000&&ce>=localEver*0.9999){adopt(j);loaded();return"loaded"}
      if(cloudAt<=localLast+5000&&localEver>=ce*0.9999){synced=true;ver=j.ver;return"kept"}}
    ask(j);return"choice"}                                                    // both have new progress: the player picks
  let pushing=false;
  async function push(keepalive){
    if(!st.token||!api()||LOADFAIL||pushing||!synced)return;
    const data=ser();if(keepalive&&data.length>60000)return;
    const usid=rid();if(keepalive){st.pending={usid,ever:S.ever||0};keep()}
    pushing=true;
    try{const j=await call("PUT","/api/save",{channel:CH,save:data,rev,ver,usid},{keepalive});lastSync=Date.now();status=j.cheat?"cheat":"";rev=j.rev;synced_(j.ver)}
    catch(e){pushing=false;
      if(e.status===409&&e.body&&e.body.restored){try{await pull("force");toast(L("Save restored","Salvataggio ripristinato"),L("A moderator restored your save, so it was loaded.","Un moderatore ha ripristinato il tuo salvataggio, ed è stato caricato."),8000)}catch(_){}}
      else if(e.status===409){try{await pull("conflict")}catch(_){}}
      else if(e.status===401){status=L("Your login code stopped working. Sign in again.","Il codice di accesso non funziona più. Accedi di nuovo.");st.token=null;st.name=null;keep()}else status=e.message}
    finally{pushing=false;if(tab==="lb")render()}}
  setInterval(()=>{if(!document.hidden)push()},60000);
  addEventListener("visibilitychange",()=>{if(document.hidden)push(true)});
  addEventListener("pagehide",()=>push(true));

  async function refreshMe(){me=await call("GET","/api/me");if(me.name!==st.name){st.name=me.name;keep()}
    if(me.canRename&&!st.toldRename){st.toldRename=1;keep();toast(L("Name changed","Nome cambiato"),L("A moderator changed your name. You can pick a new one in the Leaderboard tab.","Un moderatore ha cambiato il tuo nome. Puoi sceglierne uno nuovo nella scheda Classifica."),9000)}}
  async function start(){
    pollLive();
    if(!st.token||!api())return;
    try{await refreshMe();await pull("boot");await push()}
    catch(e){if(e.status===401){st.token=null;st.name=null;keep()}status=e.message}
    if(tab==="lb")render()}

  // ---- account ----
  async function join(name){busy=true;formErr="";render();
    try{const j=await call("POST","/api/register",{name,vid:st.vid});st.token=j.token;st.name=j.name;st.toldRename=0;st.sync=null;st.pending=null;keep();status="";synced=true;rev=0;ver=0;await push();me={name:j.name};
      toast(L("You're on the board!","Sei in classifica!"),L(`Playing as ${esc(j.name)}. Your game now saves to the server too.`,`Giochi come ${esc(j.name)}. Ora la partita si salva anche sul server.`))}
    catch(e){formErr=e.message}busy=false;loadBoard()}
  async function useCode(code){busy=true;formErr="";render();const old=st.token,oldSync=st.sync;st.token=code.trim();st.sync=null;st.pending=null;
    try{await refreshMe();status="";const r=await pull("signin");if(r==="none")await push();
      toast(L("Signed in","Accesso fatto"),L(`Playing as ${esc(st.name)} on this device.`,`Giochi come ${esc(st.name)} su questo dispositivo.`))}
    catch(e){st.token=old;st.sync=oldSync;formErr=e.status===401?L("That login code doesn't work.","Quel codice di accesso non funziona."):e.message}busy=false;loadBoard()}
  async function rename(name){busy=true;formErr="";render();
    try{const j=await call("POST","/api/rename",{name});st.name=j.name;keep();me.canRename=false;status="";toast(L("Name changed","Nome cambiato"),L(`You're now ${esc(j.name)}.`,`Ora sei ${esc(j.name)}.`))}
    catch(e){formErr=e.message}busy=false;loadBoard()}
  function signOut(){push().finally(()=>{st.token=null;st.name=null;st.sync=null;st.pending=null;showCode=false;synced=false;choice=null;me=null;keep();loadBoard()})}

  // ---- leaderboard pane ----
  const METRICS=[["duecks",L("Duecks","Dueck")],["best",L("Per second","Al secondo")],["clicks",L("Clicks","Clic")],["play",L("Time played","Tempo")],["ach",L("Trophies","Trofei")],["games",L("Games","Giochi")]];
  const RANGES=[["ever",L("All time","Sempre")],["d7",L("7 days","7 giorni")],["d30",L("30 days","30 giorni")]];
  // game card in the Games menu -> its leaderboard, how the game counts it, and how to read your own best from the save
  const GAMES={td:["td",L("Difesa Dueck","Difesa Dueck"),L("Best wave","Ondata migliore"),()=>Math.max(0,...((S.td||{}).best||[0]))],
    fs:["fish",L("Fishing","Pesca"),L("Best single catch","Pesca migliore"),()=>(S.fish||{}).best||0],
    mf:["mafia",L("La Famiglia","La Famiglia"),L("Jobs done","Lavori fatti"),()=>(S.mafia||{}).jobs||0],
    sk:["ski",L("Ski","Sci"),L("Best score","Record"),()=>(S.ski||{}).best||0],
    fb:["foot",L("Football","Football"),L("Titles won","Titoli vinti"),()=>(S.foot||{}).titles||0],
    pz:["pz",L("Pizzeria","Pizzeria"),L("Best score","Record"),()=>Math.max((S.pz||{}).bc||0,(S.pz||{}).br||0)],
    ns:["ns",L("Night Shift","Turno di Notte"),L("Nights survived","Notti superate"),()=>(S.ns||{}).wins||0],
    dc:["dc",L("DueckCraft","DueckCraft"),L("Days survived","Giorni superati"),()=>(S.dc||{}).days||0]};
  const GBOARD=Object.fromEntries(Object.values(GAMES).map(g=>[g[0],g]));
  GBOARD.kas=["kas",L("Casino","Casinò"),L("Biggest win","Vincita più grande"),()=>(S.kas||{}).best||0];
  let metric="duecks",range="ever",gameB="td";
  const boardKey=()=>metric==="duecks"?range:metric==="games"?gameB:metric;
  const COUNT=new Set(["ach","td","mafia","foot","ns","dc","pz","ski"]);
  const fmtB=(b,v)=>b==="play"?time(v):COUNT.has(b)?Math.floor(v).toLocaleString():fmt(v);
  const tg=t=>t?` <span class="lbtag">(${esc(t)})</span>`:"";
  const MED=["🥇","🥈","🥉"];
  const rowsHtml=(d,b)=>{const m=d.me;let h=d.rows.length?`<table class="lbt"><tbody>${d.rows.map(r=>`<tr class="${r.rank<=3?"lbtop":""}${m&&r.name===m.name?" me":""}"><td>${MED[r.rank-1]||r.rank}</td><td>${esc(r.name)}${tg(r.tag)}</td><td>${fmtB(b,r.v)}</td></tr>`).join("")}</tbody></table>`:`<p class="lbsub">${L("Nobody here yet. Be the first!","Ancora nessuno. Sii il primo!")}</p>`;
    if(m&&m.rank&&m.rank>d.rows.length)h+=`<table class="lbt"><tbody><tr class="me"><td>${m.rank}</td><td>${esc(m.name)}${tg(m.tag)}</td><td>${fmtB(b,m.v)}</td></tr></tbody></table>`;return h};
  async function loadBoard(){if(!api()){render();return}
    const b=boardKey();try{const d=await call("GET",`/api/leaderboard?channel=${CH}&board=${b}&limit=50`);if(b!==boardKey())return;boardData=d;if(status&&!st.token)status=""}catch(e){boardData=null;status=e.message}render()}
  function render(){const p=$("p-lb");if(!p)return;
    // keep whatever is half-typed in the boxes when the pane redraws
    const kept={},fid=document.activeElement&&document.activeElement.id;["lbName","lbCode","lbApi","lbNew"].forEach(id=>{const e=$(id);if(e)kept[id]=e.value});
    const acctOpen=$("lbAcct")?$("lbAcct").open:false;
    const ago=lastSync?Math.round((Date.now()-lastSync)/1000):null,b=boardKey();
    const notes=[];
    if(live&&live.announce)notes.push(`<div class="lbnote lbann">📣 ${esc(live.announce.text)}</div>`);
    if(live&&live.event&&live.event.ends>live.time)notes.push(`<div class="lbnote lbev">✨ <b>${esc(live.event.name)}</b> · ${L("live for everyone","attivo per tutti")}</div>`);
    if(status&&status!=="cheat")notes.push(`<div class="lbnote lbann">${esc(status)}</div>`);
    if(formErr)notes.push(`<div class="lbnote lbann">${esc(formErr)}</div>`);
    let top="",acct="";
    if(!api())top=`<div class="lbnote">${L("Not connected to a server yet.","Non ancora collegato a un server.")}</div>`;
    else if(!st.token)top=`<div class="lbjoin"><b>${L("Join the leaderboard","Entra in classifica")}</b><p class="lbsub">${L("Just pick a name. Your game also saves to the server, so you can play on other devices.","Scegli solo un nome. La partita si salva anche sul server, così puoi giocare su altri dispositivi.")}</p>
      <div class="lbrow"><input id="lbName" maxlength="16" placeholder="${L("Your name","Il tuo nome")}" aria-label="${L("Your name","Il tuo nome")}"><button class="btn hot" id="lbJoin" ${busy?"disabled":""}>${L("Join","Entra")}</button></div>
      <details class="lbmore"><summary>${L("Already joined on another device? Sign in","Già iscritto su un altro dispositivo? Accedi")}</summary><div class="lbrow"><input id="lbCode" placeholder="${L("Login code","Codice di accesso")}" aria-label="${L("Login code","Codice di accesso")}"><button class="btn" id="lbUse" ${busy?"disabled":""}>${L("Sign in","Accedi")}</button></div></details></div>`;
    else{const m=boardData&&boardData.me;
      top=`<div class="lbme"><span>${esc(st.name)}${tg(m&&m.tag)}</span><b>${m&&m.rank?"#"+m.rank.toLocaleString():m&&m.off?L("not ranked","fuori classifica"):"–"}</b><small>${m&&m.rank?fmtB(b,m.v):""}</small></div>`;
      if(choice)notes.push(`<div class="lbnote"><b>${L("Which game do you want to keep?","Quale partita vuoi tenere?")}</b><br>${L("On this device","Su questo dispositivo")}: ${fmt(S.ever||0)} ${L("Duecks made","Dueck prodotti")} · ${L("On the server","Sul server")}: ${fmt(everOf(choice.save))}<br>${L("The other one is kept as a backup, so nothing is lost.","L'altra resta come copia di sicurezza, quindi non si perde niente.")}
        <div class="lbrow" style="margin:10px 0 0"><button class="btn hot" id="lbKeepHere">${L("Keep this device's game","Tieni quella di questo dispositivo")}</button><button class="btn" id="lbTakeCloud">${L("Load the server's game","Carica quella del server")}</button></div></div>`);
      if(me&&me.canRename)notes.push(`<div class="lbnote">${L("A moderator changed your name. Pick a new one:","Un moderatore ha cambiato il tuo nome. Scegline uno nuovo:")}<div class="lbrow" style="margin:10px 0 0"><input id="lbNew" maxlength="16" placeholder="${L("New name","Nuovo nome")}" aria-label="${L("New name","Nuovo nome")}"><button class="btn hot" id="lbRename" ${busy?"disabled":""}>${L("Change name","Cambia nome")}</button></div></div>`);
      if(status==="cheat")notes.push(`<div class="lbnote">${L("This save used <b>Beta Tools</b>, so it isn't shown on the leaderboard. Wipe your save in Stats to get back on.","Questo salvataggio ha usato gli <b>Strumenti Beta</b>, quindi non appare in classifica. Cancella il salvataggio in Statistiche per tornarci.")}</div>`);
      acct=`<details class="lbmore" id="lbAcct"${acctOpen||outArm||showCode?" open":""}><summary>${L("Your account","Il tuo account")}${ago!=null?` · ${L("saved","salvato")} ${ago<5?L("just now","ora"):time(ago)+L(" ago"," fa")}`:""}</summary>
        <div class="btnrow"><button class="btn" id="lbSync">${L("Save to server now","Salva sul server ora")}</button><button class="btn" id="lbShow">${showCode?L("Hide login code","Nascondi codice"):L("Show login code","Mostra codice di accesso")}</button><button class="btn${outArm?" hot":""}" id="lbOut">${outArm?L("Click again to sign out","Clicca ancora per uscire"):L("Sign out","Esci")}</button></div>
        ${outArm?`<div class="lbnote lbann">${L("<b>Sure?</b> To get back in you need your login code, so copy it first with <b>Show login code</b>. Your game stays on this device either way.","<b>Sicuro?</b> Per rientrare ti serve il codice di accesso, quindi copialo prima con <b>Mostra codice di accesso</b>. La partita resta comunque su questo dispositivo.")}</div>`:""}
        ${showCode?`<p class="lbsub">${L("Use this code to play on another device. Keep it secret: anyone with it can play as you.","Usa questo codice per giocare su un altro dispositivo. Tienilo segreto: chi lo ha può giocare al posto tuo.")}</p><textarea readonly id="lbCodeOut" aria-label="${L("Login code","Codice di accesso")}">${esc(st.token)}</textarea>`:""}</details>`}
    let board="";
    if(api()){const ri=RANGES.findIndex(r=>r[0]===range);
      board=`<div class="lbpills" role="tablist">${METRICS.map(([k,n])=>`<button class="lbpill${k===metric?" on":""}" data-m="${k}" role="tab" aria-selected="${k===metric}">${n}</button>`).join("")}</div>`;
      if(metric==="duecks")board+=`<div class="lbseg" id="lbSeg" style="--i:${ri}"><i></i>${RANGES.map(([k,n])=>`<button class="${k===range?"on":""}" data-r="${k}">${n}</button>`).join("")}</div>`;
      if(metric==="games")board+=`<select id="lbGame" class="lbsel" aria-label="${L("Game","Gioco")}">${Object.values(GBOARD).map(g=>`<option value="${g[0]}"${g[0]===gameB?" selected":""}>${esc(g[1])}: ${esc(g[2])}</option>`).join("")}</select>`;
      board+=boardData&&boardData.board===b?rowsHtml(boardData,b):`<p class="lbsub">${L("Loading…","Caricamento…")}</p>`;
      if(metric==="duecks"&&range!=="ever")board+=`<p class="lbsub">${range==="d7"?L("Duecks made over the last 7 days.","Dueck prodotti negli ultimi 7 giorni."):L("Duecks made over the last 30 days.","Dueck prodotti negli ultimi 30 giorni.")}</p>`}
    p.innerHTML=`<h3>${L("Leaderboard","Classifica")}</h3>${top}${notes.join("")}${board}${acct}
      ${C.lock?"":`<details class="lbmore"><summary>${L("Server settings","Impostazioni server")}</summary><div class="lbrow"><input id="lbApi" value="${esc(st.api||"")}" placeholder="${esc(C.api||"https://…")}" aria-label="${L("Server address","Indirizzo del server")}"><button class="btn" id="lbApiSet">${L("Use","Usa")}</button></div></details>`}`;
    Object.entries(kept).forEach(([id,v])=>{const e=$(id);if(e)e.value=v});if(fid&&$(fid))$(fid).focus();
    const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
    on("lbJoin",()=>{const n=$("lbName").value;if(n.trim())join(n)});
    on("lbUse",()=>{const c=$("lbCode").value;if(c.trim())useCode(c)});
    on("lbRename",()=>{const n=$("lbNew").value;if(n.trim())rename(n)});
    on("lbKeepHere",()=>{ver=choice.ver||0;rev=choice.rev||0;choice=null;synced=true;push().then(()=>toast(L("Kept","Tenuta"),L("This device's game is now saved on the server too.","La partita di questo dispositivo ora è salvata anche sul server.")));render()});
    on("lbTakeCloud",()=>{const j=choice;if(!j)return;adopt(j);toast(L("Loaded from server","Caricato dal server"),L("This device's old game is kept as a backup in this browser.","La vecchia partita di questo dispositivo resta come copia in questo browser."));render()});
    on("lbSync",()=>{if(!synced){toast(L("Not yet","Non ancora"),L("Choose which game to keep first.","Prima scegli quale partita tenere."));return}push().then(()=>{if(!status||status==="cheat")toast(L("Saved","Salvato"),L("Your game is saved on the server.","La partita è salvata sul server."))});loadBoard()});
    on("lbShow",()=>{showCode=!showCode;render()});
    on("lbOut",()=>{if(outArm&&Date.now()-outArm<5000){outArm=0;signOut();return}outArm=Date.now();render();setTimeout(()=>{if(outArm&&Date.now()-outArm>=5000){outArm=0;render()}},5100)});
    on("lbApiSet",()=>{st.api=$("lbApi").value.trim();keep();status="";boardData=null;synced=false;ev("view");start().then(loadBoard)});
    p.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>{metric=x.dataset.m;loadBoard();render()});
    const seg=$("lbSeg");if(seg)seg.querySelectorAll("[data-r]").forEach((x,i)=>x.onclick=()=>{if(range===x.dataset.r)return;range=x.dataset.r;
      // slide the highlight first, then load the new board
      seg.style.setProperty("--i",i);seg.querySelectorAll("button").forEach(y=>y.classList.toggle("on",y===x));setTimeout(loadBoard,180)});
    const gs=$("lbGame");if(gs)gs.onchange=()=>{gameB=gs.value;loadBoard();render()};
  }
  setInterval(()=>{if(tab==="lb"&&!document.hidden)loadBoard()},30000);

  // ---- a game's leaderboard, shown right before you play it ----
  let bypass=false;
  function gameSheet(card){const g=GAMES[card.dataset.game];if(!g)return false;
    const [bk,name,what,mine]=g;
    const bg=document.createElement("div");bg.className="lbsheet-bg";
    bg.innerHTML=`<div class="lbsheet" role="dialog" aria-modal="true" aria-label="${esc(name)}"><h2>${esc(name)}</h2><p class="lbsub">${esc(what)} · ${L("your best","il tuo record")}: <b>${fmtB(bk,mine())}</b></p>
      <div class="lbsheet-list"><p class="lbsub">${L("Loading the leaderboard…","Caricamento della classifica…")}</p></div>
      ${st.token?"":`<p class="lbsub">${L("Join in the Leaderboard tab to get on this board.","Entra nella scheda Classifica per comparire qui.")}</p>`}
      <div class="lbsheet-btns"><button class="btn" data-x="back">${L("Back","Indietro")}</button><button class="btn hot" data-x="play">${L("Play","Gioca")}</button></div></div>`;
    document.body.appendChild(bg);
    const close=()=>{bg.remove();removeEventListener("keydown",key,true)};
    const play=()=>{close();bypass=true;try{card.click()}finally{bypass=false}};
    const key=e=>{if(e.key==="Escape"){e.stopPropagation();close()}else if(e.key==="Enter"){e.preventDefault();e.stopPropagation();play()}};
    addEventListener("keydown",key,true);
    bg.onclick=e=>{const x=e.target.closest("[data-x]");if(x)x.dataset.x==="play"?play():close();else if(e.target===bg)close()};
    bg.querySelector('[data-x="play"]').focus();
    call("GET",`/api/leaderboard?channel=${CH}&board=${bk}&limit=10`,null,{ms:5000}).then(d=>{const l=bg.querySelector(".lbsheet-list");if(l)l.innerHTML=rowsHtml(d,bk)})
      .catch(()=>{const l=bg.querySelector(".lbsheet-list");if(l)l.innerHTML=`<p class="lbsub">${L("Leaderboard unavailable right now.","Classifica non disponibile adesso.")}</p>`});
    return true}
  document.addEventListener("click",e=>{if(bypass||!api())return;const c=e.target.closest("#gmGrid [data-game]");if(!c||!GAMES[c.dataset.game])return;
    if(gameSheet(c)){e.stopPropagation();e.preventDefault()}},true);

  setTimeout(start,1500);
  return{open:()=>{render();loadBoard()},push};
})();
