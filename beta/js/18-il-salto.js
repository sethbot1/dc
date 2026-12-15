
// ===== /Il Salto =====
// ---------- games room: pick a game ----------
const GM={open:false};
/* openGames: see 01-hoisted.js */
/* closeGames: see 01-hoisted.js */
/* renderGames: see 01-hoisted.js */
$("gmGrid").onclick=e=>{const c=e.target.closest("[data-game]");if(!c)return;SFX.chip();if(c.dataset.game==="gh")GDH.open();else if(c.dataset.game==="cr")MTO.open();else if(c.dataset.game==="kq")KQ.open();else if(c.dataset.game==="sl")SL.open();else if(c.dataset.game==="td")TD.open();else if(c.dataset.game==="fs")FS.open();else if(c.dataset.game==="mf")(FAM.pcok?FAM:MF).open();else if(c.dataset.game==="sk")SK.open();else if(c.dataset.game==="fb")FB.open();else if(c.dataset.game==="pz")PZ.open();else if(c.dataset.game==="ns")NS.open();else if(c.dataset.game==="nsfr")NS.fr().open("games");else if(c.dataset.game==="dc")DC.open();else if(c.dataset.game==="cod")COD.open();else if(c.dataset.game==="bb")BB.open();else if(c.dataset.game==="jt")JT.open();else if(c.dataset.game==="lo")LO.open();else if(c.dataset.game==="drv")DRV.open();};
$("gmClose").onclick=closeGames;

// ---------- The Phoenix: a newspaper blows across the table now and then ----------
// Catch it for ×14 production, and The Phoenix (the Holy Family student paper) opens in a new tab.
const PHX="https://hfphoenix.com/";let nextPaper=Date.now()+rnd(150,300)*1000;
function spawnPaper(){if(document.querySelector(".paper"))return;const p=document.createElement("button");p.className="paper";
  p.title=L("Catch it: ×14 production for 60s, and read The Phoenix","Prendilo: produzione ×14 per 60s, e leggi The Phoenix");
  p.setAttribute("aria-label",L("The Phoenix newspaper. Catch it for ×14 production. Opens hfphoenix.com in a new tab.","Il giornale The Phoenix. Prendilo per produzione ×14. Apre hfphoenix.com in una nuova scheda."));
  p.innerHTML=`<span class="pp"><span class="mh">The Phoenix</span><span class="hl">EXTRA! EXTRA!</span><span class="sb">${L("×14 PRODUCTION","×14 PRODUZIONE")}</span></span>`;
  document.body.appendChild(p);
  const ltr=Math.random()<.5,W=innerWidth,H=innerHeight,y0=H*(.18+Math.random()*.5),dur=(PERF?11:15)*1000,amp=24+Math.random()*26,ph=Math.random()*6;
  let t0=performance.now(),slow=0,el=0,last=t0,flipUp=null;p.onmouseenter=()=>slow=1;p.onmouseleave=()=>slow=0;
  (function fly(now){if(!p.isConnected)return;const dt=now-last;last=now;el+=slow?dt*.15:dt;const k=el/dur;if(k>=1){p.remove();return}
    const x=ltr?-100+(W+200)*k:W+100-(W+200)*k;let y=y0+Math.sin(k*9+ph)*amp+Math.sin(k*23)*6,rot=Math.sin(k*12+ph)*12;
    // never cross the Dueck face: arc around it and do a backflip on the way past
    const f=$("face"),fr=f&&f.offsetParent?f.getBoundingClientRect():null;
    if(fr&&fr.width){const fx=fr.left+fr.width/2,fy=fr.top+fr.height/2,R=Math.max(fr.width,fr.height)/2+64,dx=x+42-fx;
      if(Math.abs(dx)<R){const h=Math.sqrt(R*R-dx*dx),cy=y+28;
        if(flipUp==null&&Math.abs(cy-fy)<R)flipUp=cy<=fy;
        if(flipUp!=null){if(flipUp?cy>fy-h:cy<fy+h)y=(flipUp?fy-h:fy+h)-28;
          const t=(ltr?dx+R:R-dx)/(2*R),e=t*t*(3-2*t);rot+=(ltr?-360:360)*Math.min(1,Math.max(0,e))}}
      else flipUp=null}
    p.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg)`;requestAnimationFrame(fly)})(t0);
  p.onclick=()=>{p.remove();recalc();const s=Math.round(60*durMult());addBuff(L("Hot off the press","Fresco di stampa"),60,{cm:14});
    const w=window.open(PHX,"_blank","noopener");
    toast(L("Hot off the press!","Fresco di stampa!"),L(`Production ×14 for ${s} seconds.`,`Produzione ×14 per ${s} secondi.`)+` <a href="${PHX}" target="_blank" rel="noopener">${w===null?L("Read The Phoenix ↗","Leggi The Phoenix ↗"):L("The Phoenix opened in a new tab ↗","The Phoenix aperto in una nuova scheda ↗")}</a>`,6000);
    blip(660,.08,"triangle",.1);blip(990,.12,"triangle",.08)}}
setInterval(()=>{if(document.hidden)return;if(Date.now()>nextPaper){spawnPaper();nextPaper=Date.now()+rnd(240,480)*1000}},2000);

// ---------- beta tools ----------
function devAmt(){const v=Number($("devAmt").value.trim().replace(/,/g,""));if(!isFinite(v)||v<0){toast("Beta",L("Type a number like 1e15 or 5000000.","Scrivi un numero come 1e15 o 5000000."));return null}return v}
$("devSet").onclick=()=>{const v=devAmt();if(v==null)return;S.cheat=1;S.d=v;if(S.total<v)S.total=v;if(S.all<v)S.all=v};
$("devAdd").onclick=()=>{const v=devAmt();if(v!=null){S.cheat=1;earn(v)}};
$("p-dev").addEventListener("click",e=>{const b=e.target.closest("[data-dev]");if(!b)return;recalc();const k=b.dataset.dev;if(k!=="reset"&&k!=="tip")S.cheat=1;
  if(k==="x10")earn(S.d*9+10);if(k==="m1")earn(G.base*60);if(k==="h1")earn(G.base*3600);if(k==="d1")earn(G.base*86400);
  if(k==="shops")B.forEach((_,i)=>S.own[i]+=10);
  if(k==="upg")U.forEach(u=>S.up.add(u.id));
  if(k==="gold")spawnGold();if(k==="paper")spawnPaper();
  if(k==="l100")S.halo+=100;if(k==="l10k")S.halo+=1e4;if(k==="l1m")S.halo+=1e6;if(k==="cr10")S.crown+=10;if(k==="rp")addRP(1000);if(k==="tip")maybeTip(true);
  if(k==="bless")H.forEach(h=>S.hv.add(h[0]));
  if(k==="ach")A.forEach((_,i)=>S.ach.add(i));
  if(k==="reset"){if(b.dataset.arm&&Date.now()-b.dataset.arm<3000){LOADFAIL=true;try{localStorage.removeItem(SAVEKEY);localStorage.removeItem(SVMIRROR)}catch(e){}location.reload();return}b.dataset.arm=Date.now();b.textContent=L("Click again to restart","Clicca ancora");setTimeout(()=>{b.textContent=L("Restart beta","Ricomincia beta")},3000);return}
  lastUKey="";recalc();toast("Beta",b.textContent,1500)});

// ---------- stats / save ----------
/* renderStats: see 01-hoisted.js */

$("saveBtn").onclick=()=>save();
$("expBtn").onclick=()=>{const t=btoa(unescape(encodeURIComponent(ser())));$("saveTxt").value=t;$("saveTxt").select();
  navigator.clipboard?.writeText(t).then(()=>toastAlways(L("Exported","Esportato"),L("Save copied to clipboard.","Salvataggio copiato negli appunti.")),()=>toastAlways(L("Exported","Esportato"),L("Copy the text in the box.","Copia il testo nel riquadro.")))};
$("impBtn").onclick=()=>{try{hydrate(JSON.parse(decodeURIComponent(escape(atob($("saveTxt").value.trim())))));LOADFAIL=false;lastUKey="";recalc();save(true);toastAlways(L("Imported","Importato"),L("Save loaded.","Salvataggio caricato."))}catch(e){toastAlways(L("Import failed","Importazione fallita"),L("That text isn't a Dueck Clicker save.","Quel testo non è un salvataggio di Dueck Clicker."))}};
const WIPE=L("Wipe save","Cancella tutto");$("wipeBtn").textContent=WIPE;
let wipeArm=0;$("wipeBtn").onclick=()=>{if(Date.now()-wipeArm>3000){wipeArm=Date.now();$("wipeBtn").textContent=L("Click again to wipe everything","Clicca ancora per cancellare tutto");setTimeout(()=>$("wipeBtn").textContent=WIPE,3000);return}
  wipeArm=0;const mute=S.mute;S=fresh();S.mute=mute;lastUKey="";recalc();save(true);toastAlways(L("Wiped","Cancellato"),L("Fresh start.","Si ricomincia."))};

// ---------- tabs / layout ----------
let tab="upg";
$("tabs").onclick=e=>{const b=e.target.closest(".tab");if(!b)return;if(b.dataset.t==="mkt"){if(lastX==="cx")openCx();else openMkt();return}if(b.dataset.t==="kas"){openKas();return}if(b.dataset.t==="games"){openGames();return}tab=b.dataset.t;[...$("tabs").children].forEach(x=>x.classList.toggle("on",x===b));
  ["store","upg","ach","asc","stat","lb","clan","play","dev"].forEach(t=>$("p-"+t).hidden=t!==tab);hideTip();if(tab==="lb")ONLINE.open();if(tab==="clan")ONLINE.openClan();
  if(tab==="ach")renderAch();if(tab==="asc")renderAsc();if(tab==="stat")renderStats()};
const mq=matchMedia("(max-width:900px)");
/* place: see 01-hoisted.js */
mq.addEventListener("change",place);

// ---------- tooltip ----------
const tip=$("tip");let tipFn=null;
/* tipOn: see 01-hoisted.js */
/* posTip: see 01-hoisted.js */
/* hideTip: see 01-hoisted.js */
/* toast: see 01-hoisted.js */

// ---------- news ----------
const NEWS=LANG==="it"?[()=>"Benvenuti! La faccia oggi è freschissima.",()=>"La nonna insiste che Dueck è troppo magro e serve il terzo piatto.",()=>`Economisti perplessi: la produzione di Dueck tocca ${fmt(S.total)}.`,
 ()=>"Turista ordina un cappuccino alle tre. Perdonato grazie alla faccia.",()=>"Il sindacato delle Mani a Pigna chiede una pausa pranzo più lunga.",()=>"Uomo mette l'ananas sulla pizza. Avvisate le autorità.",()=>"Uomo clicca una faccia, dice 'mamma mia', clicca ancora.",
 ()=>"La flotta di Vespe segnala zero incidenti e zero regole rispettate.",()=>"I gondolieri aggiungono una terza strofa su Dueck.",()=>"Il pubblico dell'opera chiede l'undicesimo bis.",()=>"Ultim'ora: nessuno ha mai visto Dueck senza sorriso.",
 ()=>`${fmt(G.nb)} negozi ormai dedicati a una sola faccia.`,()=>"La Torre pende di un altro grado verso i Dueck.",()=>"Archeologi scoprono un antico affresco. È Dueck.",()=>"Pasta dichiarata al dente all'unanimità.",()=>"Gusto di gelato del mese: Dueck."]
:[()=>"Welcome! The face is fresh today.",()=>"Nonna insists Dueck is too thin, serves third helping.",()=>`Economists baffled as Dueck supply hits ${fmt(S.total)}.`,
 ()=>"Tourist orders cappuccino at 3pm, is forgiven because of the face.",()=>"Pinched Fingers union demands longer lunch.",()=>"Man puts pineapple on pizza. Authorities notified.",()=>"Local man clicks face, says 'mamma mia', clicks again.",
 ()=>"Vespa fleet reports zero accidents and zero rules followed.",()=>"Gondoliers add third verse about Dueck.",()=>"Opera audience demands eleventh encore.",()=>"Breaking: nobody has ever seen Dueck not smiling.",
 ()=>`${fmt(G.nb)} shops now dedicated to a single face.`,()=>"Leaning Tower leans another degree toward the Duecks.",()=>"Archaeologists find ancient fresco. It's Dueck.",()=>"Pasta declared al dente by unanimous vote.",()=>"Gelato flavour of the month: Dueck."];
function news(first){const s=$("news");s.textContent=NEWS[first?0:Math.floor(Math.random()*NEWS.length)]();s.style.animation="none";void s.offsetWidth;s.style.animation=""}
setInterval(news,18000);

// ---------- smooth mode ----------
/* setPerf: see 01-hoisted.js */
$("perfBtn").onclick=()=>{fpsDone=true;setPerf(!PERF);toast(PERF?L("Smooth mode on","Modalità fluida attiva"):L("Smooth mode off","Modalità fluida spenta"),PERF?L("Heavy effects are off for a lag-free game.","Effetti pesanti spenti per un gioco senza scatti."):L("All effects are back.","Tutti gli effetti sono tornati."),2500)};

// ---------- misc ----------
$("brand").onclick=()=>{S.brand++};
tipOn($("seal"),()=>"<b>Signore Approved</b>");$("seal").onclick=()=>toast("✓","Signore Approved",2000);
const muteTxt=()=>S.mute?L("Sound off","Audio spento"):L("Sound on","Audio acceso");
$("muteBtn").onclick=()=>{S.mute=!S.mute;$("muteBtn").textContent=muteTxt()};
const notifTxt=()=>notifOff()?L("Pop-ups off","Avvisi spenti"):L("Pop-ups on","Avvisi accesi");
function syncNotifBtn(){const b=$("notifBtn");if(!b)return;b.textContent=notifTxt();b.setAttribute("aria-pressed",notifOff()?"true":"false");b.title=notifOff()?L("Pop-ups are off. Warnings and errors still show. Click to turn them back on.","Avvisi spenti. Avvertenze ed errori si vedono ancora. Clicca per riaccenderli."):L("Turns the pop-up messages in the bottom right corner off","Spegne i messaggi in basso a destra")}
if($("notifBtn"))$("notifBtn").onclick=()=>{NOTIF_OFF=!notifOff();try{localStorage.setItem("dueck-notifs",NOTIF_OFF?"off":"on")}catch(e){}if(NOTIF_OFF)$("toasts").replaceChildren();syncNotifBtn();toastAlways(NOTIF_OFF?L("Pop-ups off","Avvisi spenti"):L("Pop-ups on","Avvisi accesi"),NOTIF_OFF?L("You'll only see warnings and errors here now.","Ora qui vedrai solo avvertenze ed errori."):L("Pop-ups will show here again.","I messaggi torneranno a comparire qui."),2500)};
let langArm=0;$("langBtn").onclick=()=>{if(Date.now()-langArm>3000){langArm=Date.now();toast(L("Switch language?","Cambiare lingua?"),L("Click again to switch. Your game is saved first.","Clicca ancora per cambiare. Prima salviamo la partita."));return}
  save(true);location.search=LANG==="it"?"":"?lang=it"};

// ---------- loop ----------
const PS=L(" per second"," al secondo");
let last=performance.now(),ui=0,lastBuffs="";
/* step: see 01-hoisted.js */
setInterval(step,50);


setInterval(()=>save(true),15000);
// ---------- "you're an update behind": every 10 minutes the page checks itself for a newer version ----------
(()=>{const EVERY=10*60*1000;let base=null,shown=false,lastC=0;
  const hash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)+":"+t.length};
  const url=()=>location.origin+location.pathname+"?upd="+Date.now();
  async function get(){try{const r=await fetch(url(),{cache:"no-store"});if(!r.ok)return null;return hash(await r.text())}catch(e){return null}}
  function show(){if(shown)return;shown=true;const st=document.createElement("style");st.textContent=`#updPop{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:flex;align-items:center;gap:12px;max-width:min(360px,calc(100vw - 32px));padding:12px 14px;border-radius:14px;background:rgba(22,18,28,.96);color:#fff;font:600 14px var(--fb,system-ui);box-shadow:0 0 0 1px rgba(255,210,90,.35),0 14px 40px rgba(0,0,0,.45);animation:updIn .35s ease-out}
#updPop b{display:block;font-weight:800;color:#ffd84a}#updPop span{display:block;color:#d6cfc2;font-weight:500;font-size:13px;margin-top:2px}
#updPop button{flex:none;border:0;cursor:pointer;font:800 14px var(--fb,system-ui)}#updPop .go{padding:9px 14px;border-radius:10px;background:linear-gradient(180deg,#3fae5a,#2a8a44);color:#fff}#updPop .x{background:none;color:#9a90a8;font-size:18px;padding:4px}
@keyframes updIn{from{transform:translateY(20px);opacity:0}to{transform:none;opacity:1}}`;document.head.appendChild(st);
    const d=document.createElement("div");d.id="updPop";d.setAttribute("role","status");
    d.innerHTML=`<div style="font-size:24px">🔄</div><div style="flex:1;min-width:0"><b>${L("New update!","Nuovo aggiornamento!")}</b><span>${L("You're a version behind. Refresh to get it.","Sei una versione indietro. Ricarica per averla.")}</span></div><button class="go">${L("Refresh","Ricarica")}</button><button class="x" aria-label="${L("Later","Più tardi")}">✕</button>`;
    d.querySelector(".go").onclick=()=>{try{save(true)}catch(e){}setTimeout(()=>location.reload(),150)};
    d.querySelector(".x").onclick=()=>{d.remove();shown=false;base=cur};document.body.appendChild(d)}
  let cur=null;
  async function check(){lastC=Date.now();const h=await get();if(!h)return;if(!base){base=h;return}cur=h;if(h!==base)show()}
  setTimeout(check,3000);setInterval(()=>{if(!document.hidden)check()},EVERY);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-lastC>EVERY)check()});
  window._updCheck=check})();
addEventListener("visibilitychange",()=>{if(document.hidden)save(true)});
addEventListener("pagehide",()=>save(true));

// ---------- boot ----------
load();
$("muteBtn").textContent=muteTxt();syncNotifBtn();
recalc();
// offline farming: shops keep earning while you're away, worked out here in the browser
{const away=(Date.now()-(S.last||Date.now()))/1000;if(away>60&&G.base>0){const rate=hv("h5")?.75:hv("h0")?.3:.1;const v=G.base*Math.min(away,7*86400)*rate;earn(v);
  setTimeout(()=>toast(L("Welcome back!","Bentornato!"),L(`You were away ${time(away)}. Your shops made ${fmt(v)} Duecks.`,`Sei stato via ${time(away)}. I tuoi negozi hanno prodotto ${fmt(v)} Dueck.`),6000),400)}}
if(LOADFAIL)setTimeout(()=>save(),600);
else setTimeout(()=>toast("Beta",L("Welcome to the beta! It saves in its own slot, and your real save is safe and untouched.","Benvenuto nella beta! Salva in uno slot tutto suo e il tuo vero salvataggio è al sicuro."),7000),400);
place();resize();setPerf(PERF);draw();news(true);
