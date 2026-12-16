// ===== Dueckillion: a rare-answer trivia dive =====
// Seven open prompts a dive, 25 seconds each: "Name something with stripes", "Name a fruit that is red",
// "Name something round and sweet", "Name a fictional character that can fly". Any right answer counts, but the rarer
// it is, the deeper you dive, from Shallows (100 m) to One in a Dueckillion (1,000 m).
// The prompts aren't written one by one: beta/js/dq-core.js builds them from a database of ~36,000 answers
// (data/dueckillion.txt: what things ARE, data/dueckillion-props.txt: what things are LIKE) by mixing kinds and tags,
// so there are hundreds of prompts and endless different dives: a Daily Dive (the same for everyone each day),
// 1,000 numbered dives, and Random dives. Wrong guesses cost nothing; typos are autocorrected.
// Each answer starts with a rarity from the database (most common first); when the Dueck server is reachable, it also
// counts what real players answered, and that crowd rarity takes over as more people play.
const KQ=(()=>{
const N=a=>L(a[0],a[1]),nf=n=>Math.round(n||0).toLocaleString(LANG==="it"?"it-IT":"en-US"),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,rr=(a,b)=>a+Math.random()*(b-a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const QN=7,TIME=25,GAMES=1000,PAGE=100,PAY=.02,RAND_PAY=.25,CROWD_MIN=20,VER=2;
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
// six tiers, a fixed depth each, like points
const TIERS=[{min:0,m:100,e:"🐟",n:["Shallows","Basso fondale"],c:"#8fd3f0",dc:"#2a7aa6"},{min:.2,m:250,e:"🐠",n:["Reef","Barriera"],c:"#7ee0b0",dc:"#1d8a5a"},
  {min:.4,m:400,e:"🐡",n:["Twilight","Crepuscolo"],c:"#b7a6ff",dc:"#5a46c2"},{min:.6,m:600,e:"🦑",n:["Rare","Rara"],c:"#ff9bd0",dc:"#c23a85"},
  {min:.8,m:800,e:"🦈",n:["Abyssal","Abissale"],c:"#ffb27a",dc:"#b85a10"},{min:.93,m:1000,e:"🐋",n:["One in a Dueckillion","Una su un Dueckillion"],c:"#ffd27a",dc:"#b07a10"}];
const TOP=TIERS.length-1;
const tierOf=r=>{let t=TIERS[0];for(const x of TIERS)if(r>=x.min)t=x;return t};
const ZONES=[[0,["Sunlit shallows","Acque soleggiate"]],[2000,["Twilight zone","Zona crepuscolare"]],[3500,["Midnight zone","Zona di mezzanotte"]],[5000,["The abyss","L'abisso"]],[6200,["The trench","La fossa"]]];
const zoneOf=m=>{let z=ZONES[0];for(const x of ZONES)if(m>=x[0])z=x;return N(z[1])};
// save: numbered dives in best, daily dives in daily (by date). Version 2 changed every prompt, so old bests are set aside.
const kS=()=>{if(!S.kq||typeof S.kq!=="object"||Array.isArray(S.kq))S.kq={};const z=S.kq;
  if(z.v!==VER){if(z.best&&typeof z.best==="object")z.best1=z.best;z.best={};z.daily={};z.v=VER}
  if(!z.best||typeof z.best!=="object"||Array.isArray(z.best))z.best={};if(!z.daily||typeof z.daily!=="object"||Array.isArray(z.daily))z.daily={};
  for(const k of["games","answers","ultra","earned","perfect","misses","fixes","rand","streak","bestStreak"])z[k]=Math.max(0,+z[k]||0);z.page=cl(z.page|0,0,GAMES/PAGE-1);return z};
const played=()=>Object.keys(kS().best).length;
const nextGame=()=>{const b=kS().best;for(let g=1;g<=GAMES;g++)if(b[g]==null)return g;return 1+(Math.random()*GAMES|0)};
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const dayNum=k=>Math.round(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10))/864e5);
const dayLabel=k=>new Date(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10))).toLocaleDateString(LANG==="it"?"it-IT":"en-US",{month:"short",day:"numeric",timeZone:"UTC"});

// ---------- the database ----------
let DB=null,loading=null,loadErr="";
function load(){if(DB)return Promise.resolve(DB);if(loading)return loading;loadErr="";
  const get=f=>fetch(f).then(r=>{if(!r.ok)throw new Error(f+" "+r.status);return r.text()});
  loading=Promise.all([get("data/dueckillion.txt?v=4"),get("data/dueckillion-props.txt?v=2")]).then(([a,b])=>{DB=DQC.build(a,b);loading=null;return DB})
    .catch(e=>{loading=null;loadErr=L("The questions couldn't load. Check your connection and try again.","Le domande non si sono caricate. Controlla la connessione e riprova.");throw e});
  return loading}
const SEED={num:g=>0xD0EC1+g*7919,daily:k=>0xDA11+dayNum(k)*104729};
const promptText=q=>L(q.en,q.it);
// the key part of the prompt in bold: "Name a fruit <b>that is red</b>"
const promptHTML=q=>{const t=promptText(q),m=/^(Name|Nomina)\s+(.*)$/.exec(t);return m?`${m[1]} <b>${esc(m[2])}</b>`:esc(t)};
const answers=q=>DQC.ordered(DB,q);

// ---------- checking an answer, with autocorrect ----------
// "the", "a", accents, spaces and punctuation don't matter; "St." is "Saint", "&" is "and"
const norm=s=>DQC.norm(s);
// optimal string alignment distance (typos, a missing or extra letter, two letters swapped), stops early past max
function osa(a,b,max){const n=a.length,m=b.length;if(Math.abs(n-m)>max)return max+1;let p2=null,p=Array.from({length:m+1},(_,j)=>j);
  for(let i=1;i<=n;i++){const c=[i];let lo=i;for(let j=1;j<=m;j++){const cost=a[i-1]===b[j-1]?0:1;let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+cost);
      if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v;if(v<lo)lo=v}
    if(lo>max)return max+1;p2=p;p=c}return p[m]}
const slack=n=>n<=4?0:n<=7?1:n<=11?2:3;
// every key of the prompt's own answers, for autocorrect (built once per prompt)
function qKeys(q){if(q.keys)return q.keys;const ks=[];for(const[k,a]of DB.K)for(const i of a)if(q.set.has(i)){ks.push([k,i]);break}return q.keys=ks}
function check(q,input){const k=norm(input);if(!k)return{blank:1};
  const pick=a=>{if(!a||!a.length)return null;for(const i of a)if(q.set.has(i))return{i,ok:1};return{i:a[0],ok:0}};
  let hit=pick(DB.K.get(k)),fix=false;
  if(!hit||!hit.ok)for(const v of[k.replace(/es$/,""),k.replace(/s$/,""),k+"s",k+"es"]){if(v.length<2||v===k)continue;const h=pick(DB.K.get(v));if(h&&(h.ok||!hit)){hit=h;if(h.ok)break}}
  // one distinctive word of a longer answer ("Vader", "Einstein")
  if(!hit||!hit.ok){const h=pick(DB.toks.get(k));if(h&&(h.ok||!hit))hit=h}
  // a word that's already a real answer somewhere ("banana") is never "corrected" into another one ("bandana")
  if(hit&&!hit.ok)return{off:DB.E[hit.i]};
  // the start of a long answer ("tyrannosaur") when only one of this prompt's answers starts that way
  if(!hit&&k.length>=6){let one=null;for(const[key,i]of qKeys(q))if(key.startsWith(k)){if(one!=null&&one!==i){one=-1;break}one=i}if(one!=null&&one>=0)hit={i:one,ok:1}}
  // a typo of one of this prompt's answers; a bigger fix must start with the same letter ("banana" isn't "Canada")
  if(!hit){const lim=slack(k.length);if(lim){let best=lim+1,bi=null;
      for(const[key,i]of qKeys(q)){const mx=Math.min(lim,slack(key.length));if(!mx||Math.abs(key.length-k.length)>mx)continue;const d=osa(k,key,mx);if(d>mx||(d>=2&&key[0]!==k[0]))continue;if(d<best){best=d;bi=i}}
      if(bi!=null){hit={i:bi,ok:1};fix=true}}}
  if(!hit)return{miss:1};const it=DB.E[hit.i];return hit.ok?{item:it,fix}:{off:it}}
// how rare an answer is, 0 (everyone says it) to 1 (nobody does): from its place in the database, and from real players once enough have answered
function rarity(q,it,crowd){const l=answers(q),n=l.length,pos=q.rank.get(it.i);let r=n<=1?.5:Math.pow((pos||0)/(n-1),.6);
  if(crowd&&crowd.total>=CROWD_MIN){const p=cl(crowd.n/crowd.total,0,1),rc=1-Math.log(1+p*100)/Math.log(101),w=Math.min(.85,crowd.total/150);r=w*rc+(1-w)*r}
  return cl(r,0,1)}

// ---------- the crowd (Dueck server) ----------
function crowd(q,it){if(typeof ONLINE==="undefined"||!ONLINE.call||typeof ONLINE_CFG==="undefined")return Promise.resolve(null);
  return Promise.race([ONLINE.call("POST","/api/dq/answer",{channel:ONLINE_CFG.ch,q:q.id,a:it.k0.slice(0,40)},{ms:1600,anon:true}).catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),1700))])
    .then(j=>j&&j.total>0?{n:+j.n||0,total:+j.total||0,top:Array.isArray(j.top)?j.top:[]}:null)}

// ---------- state ----------
let open=false,raf=0,lastF=0,st="menu",R=null,t=0,cv=null,lay={W:0,H:0,dpr:1},depthV=0,flash=0;
const ui=()=>$("kqUI"),ov=()=>$("kqOv");
// mode: "num" (game 1-1000), "daily" (today's date), "rand" (anything goes, not saved)
function newGame(mode,g){const z=kS();let seed,first;
  if(mode==="daily"){g=today();seed=SEED.daily(g);first=z.daily[g]==null}
  else if(mode==="rand"){g=0;seed=(Math.random()*2**31)>>>0;first=true}
  else{mode="num";g=cl(g|0,1,GAMES);seed=SEED.num(g);first=z.best[g]==null}
  R={mode,g,qs:DQC.deal(DB,seed,QN).map(i=>DB.qs[i]),i:0,res:[],depth:0,left:TIME,first,paid:0,tries:0};
  st="q";ov().innerHTML="";SFX.tone(220,.5,"sine",.06,0,110);SFX.hiss(.6,700,.6,.05);startQ()}
const gameName=()=>R.mode==="daily"?L("Daily Dive","Immersione del giorno")+" · "+dayLabel(R.g):R.mode==="rand"?L("Random dive","Immersione a caso"):L("Dive","Immersione")+" #"+R.g;
// the clock runs on real time, so it keeps going while you're on another tab (the page stops drawing there, the timer doesn't)
function startQ(){R.left=TIME;R.end=Date.now()+TIME*1000;const me=R,qi=R.i;clearTimeout(R.tmr);R.tmr=setTimeout(()=>{if(R===me&&R.i===qi&&st==="q")timeUp()},TIME*1000+30);R.tries=0;R.fb="";st="q";drawQ();SFX.tone(520,.08,"triangle",.05);setTimeout(()=>{const i=$("kqIn");if(i&&open)i.focus()},40)}
function submit(){if(st!=="q")return;const inp=$("kqIn");if(!inp)return;const v=inp.value;const m=check(R.qs[R.i],v);
  if(m.blank){nudge();return}
  if(m.item){accept(m.item,m.fix?v:"");return}
  R.tries++;
  if(m.off)fb(L(`${esc(m.off.d)} doesn't fit this one · try another`,`${esc(m.off.d)} non va bene qui · provane un'altra`));
  else fb(L("Not in the database · try another","Non è nel database · provane un'altra"));
  inp.select();nudge();SFX.tone(200,.12,"square",.035,0,140)}
function fb(h,ok){R.fb=h;const e=$("kqFb");if(e){e.innerHTML=h;e.className="kqfb"+(ok?" ok":"")}}
function nudge(){const c=ui().querySelector(".kqcard");if(!c)return;c.classList.remove("kqshake");void c.offsetWidth;c.classList.add("kqshake")}
function accept(it,typed){st="wait";const q=R.qs[R.i];
  fb(typed?L(`✨ Autocorrected to <b>${esc(it.d)}</b>`,`✨ Corretto in <b>${esc(it.d)}</b>`):L("✔ That counts! Diving…","✔ Vale! Si scende…"),1);
  const inp=$("kqIn");if(inp)inp.disabled=true;SFX.tone(660,.1,"triangle",.06);SFX.tone(990,.14,"triangle",.05,.08);
  (R.first&&R.mode!=="rand"?crowd(q,it):Promise.resolve(null)).then(cw=>{if(!R||st!=="wait")return;const r=rarity(q,it,cw),tr=tierOf(r);
    R.res.push({q,it,typed,r,m:tr.m,tier:tr,crowd:cw});R.depth+=tr.m;reveal()})}
function timeUp(){if(st!=="q")return;const inp=$("kqIn"),v=inp?inp.value:"";const m=v.trim()?check(R.qs[R.i],v):{blank:1};
  if(m.item){accept(m.item,m.fix?v:"");return}
  st="rev";R.res.push({q:R.qs[R.i],it:null,typed:v.trim(),r:0,m:0,tier:null,blank:!v.trim()});SFX.tone(300,.3,"sawtooth",.04,0,90);reveal()}
function next(){if(st!=="rev")return;R.i++;if(R.i>=QN)finish();else startQ()}
function finish(){const z=kS(),tot=R.depth;st="end";let old=null;
  if(R.mode==="daily"){old=z.daily[R.g];const y=new Date(Date.UTC(+R.g.slice(0,4),+R.g.slice(5,7)-1,+R.g.slice(8,10))-864e5).toISOString().slice(0,10);
    if(old==null){z.streak=z.daily[y]!=null?z.streak+1:1;z.bestStreak=Math.max(z.bestStreak,z.streak)}}
  else if(R.mode==="num")old=z.best[R.g];
  const gain=R.mode==="rand"?tot*RAND_PAY:old==null?tot:Math.max(0,tot-old);
  const pay=Math.round(gain*base()*PAY*(R.mode==="daily"?2:1));if(pay>0){earn(pay);z.earned+=pay;R.paid=pay}
  R.nb=R.mode!=="rand"&&(old==null||tot>old);if(R.nb){if(R.mode==="daily")z.daily[R.g]=tot;else z.best[R.g]=tot}
  z.games++;if(R.mode==="rand")z.rand++;
  for(const x of R.res){if(x.it){z.answers++;if(x.tier===TIERS[TOP])z.ultra++;if(x.typed)z.fixes++}else z.misses++}
  if(R.res.every(x=>x.it))z.perfect++;
  if(typeof save==="function")save(true);SFX.win&&SFX.win();endCard()}

// ---------- the playing card (glass panel over the sea) ----------
function pips(){return`<div class="kqpips">${Array.from({length:QN},(_,i)=>{const x=R.res[i];return`<span class="${i===R.i&&st!=="end"?"on":""}${x?x.it?" ok":" no":""}">${x?x.it?x.tier.e:x.blank?"⬛":"❌":i+1}</span>`}).join("")}</div>`}
function drawQ(){const q=R.qs[R.i];
  ui().innerHTML=`<div class="kqcard"><div class="kqhd"><span>${esc(gameName())} · ${L("Prompt","Domanda")} ${R.i+1}/${QN}</span><span id="kqDep">${nf(R.depth)} m</span></div>
    <div class="kqq">${promptHTML(q)}</div>
    <div class="kqtime" id="kqTime"><i></i><em id="kqSec">${TIME}</em></div>
    <form class="kqin" id="kqForm" autocomplete="off"><input id="kqIn" maxlength="60" spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="${L("Type a rare answer…","Scrivi una risposta rara…")}" aria-label="${L("Your answer","La tua risposta")}"><button class="kqgo" type="submit">${L("Answer","Rispondi")} ⏎</button></form>
    <div class="kqfb" id="kqFb">${R.fb||L(`${nf(q.all.length)} answers count · the rarer, the deeper`,`${nf(q.all.length)} risposte valgono · più è rara, più scendi`)}</div>${pips()}</div>`;
  $("kqForm").onsubmit=e=>{e.preventDefault();submit()}}
function reveal(){st="rev";const x=R.res[R.res.length-1],q=x.q,l=answers(q),L3=l.slice(0,3).map(i=>esc(DB.E[i].d)),R3=l.slice(-3).reverse().map(i=>esc(DB.E[i].d));
  flash=x.it?1:0;if(x.it)spawnCreature(x.tier);
  const pct=x.crowd&&x.crowd.total>=CROWD_MIN?Math.max(.1,x.crowd.n/x.crowd.total*100):null;
  const top=x.crowd&&x.crowd.total>=CROWD_MIN&&x.crowd.top.length?x.crowd.top.slice(0,3).map(([k,n])=>{const a=DB.K.get(k);const i=a&&a.find(j=>q.set.has(j));return i==null?null:`${esc(DB.E[i].d)} <small>${Math.round(n/x.crowd.total*100)}%</small>`}).filter(Boolean):null;
  const pos=x.it?q.rank.get(x.it.i)+1:0;
  ui().innerHTML=`<div class="kqcard kqrev"><div class="kqhd"><span>${L("Prompt","Domanda")} ${R.i+1}/${QN}</span><span>${nf(R.depth)} m</span></div>
    <div class="kqq sm">${promptHTML(q)}</div>
    ${x.it?`<div class="kqhit" style="--tc:${x.tier.c}"><span class="kqemo">${x.tier.e}</span><div><b>${esc(x.it.d)}</b><small>${N(x.tier.n)} · ${pct!=null?L(`${pct<1?pct.toFixed(1):Math.round(pct)}% of players said this`,`l'ha detto il ${pct<1?pct.toFixed(1):Math.round(pct)}% dei giocatori`):L(`#${nf(pos)} most common of ${nf(l.length)}`,`#${nf(pos)} più comune su ${nf(l.length)}`)}${x.typed?` · ${L("you typed","hai scritto")} “${esc(x.typed)}”`:""}</small></div><em>+${nf(x.m)} m</em></div>`
      :`<div class="kqhit miss"><span class="kqemo">${x.blank?"⏱️":"❌"}</span><div><b>${x.blank?L("Time's up","Tempo scaduto"):L("No answer that counts","Nessuna risposta valida")}</b><small>${x.typed?`“${esc(x.typed)}”`:L("No answer","Nessuna risposta")}</small></div><em>+0 m</em></div>`}
    <div class="kqlists"><div><h6>${top?L("Players said most","I più detti"):L("Most common","Le più comuni")}</h6><p>${(top||L3).join(" · ")}</p></div><div><h6>${L("Deepest cuts","Le più rare")}</h6><p>${R3.join(" · ")}</p></div></div>
    <button class="kqgo wide" id="kqNext">${R.i+1>=QN?L("See your dive","Vedi la tua discesa"):L("Next prompt","Prossima domanda")} ⏎</button>${pips()}</div>`;
  $("kqNext").onclick=next;setTimeout(()=>{const b=$("kqNext");if(b&&open)b.focus()},30);
  if(x.it){const m=x.m;SFX.tone(392,.12,"sine",.05);SFX.tone(523,.12,"sine",.05,.1);if(m>=600)SFX.tone(784,.2,"sine",.06,.2);if(m>=1000){SFX.tone(1047,.3,"triangle",.05,.32);SFX.hiss(.8,1800,.4,.04,.1)}}}

// ---------- menu and end cards (paper, like every other game) ----------
function share(){const lines=R.res.map(x=>x.it?x.tier.e:x.blank?"⬛":"❌").join("");return`Dueckillion · ${gameName()} · ${nf(R.depth)} m\n${lines}`}
function endCard(){const z=kS();ui().innerHTML="";
  const best=R.mode==="daily"?z.daily[R.g]:R.mode==="num"?z.best[R.g]:null;
  const nextBtn=R.mode==="num"?`<button class="tdbtn go" data-go="${R.g<GAMES?R.g+1:1}">${L(`Next: dive #${R.g<GAMES?R.g+1:1}`,`Avanti: immersione #${R.g<GAMES?R.g+1:1}`)} ⏎</button>`
    :`<button class="tdbtn go" data-rand>${L("Random dive","Immersione a caso")} ⏎</button>`;
  ov().innerHTML=`<div class="tdcard kqcardp"><h2>${R.nb&&!R.first?L("New best dive!","Nuovo record!"):L("Dive complete","Discesa completata")}</h2><p>${esc(gameName())} · ${zoneOf(R.depth)}</p>
    <div class="pzbig">${nf(R.depth)}<small>${L("metres deep","metri di profondità")}</small></div><div class="kqrow">${R.res.map(x=>x.it?x.tier.e:x.blank?"⬛":"❌").join("")}</div>
    <ol class="kqsum">${R.res.map(x=>`<li><span>${esc(promptText(x.q))}</span><b>${x.it?esc(x.it.d):x.blank?"—":`<s>${esc(x.typed)}</s>`}</b><em style="color:${x.it?x.tier.dc:"#c9252b"}">${x.it?"+"+nf(x.m)+" m":"0"}</em></li>`).join("")}</ol>
    <dl class="pzres">${best!=null?`<dt>${L("Best on this dive","Record in questa immersione")}</dt><dd>${nf(best)} m</dd>`:""}<dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>+${fmt(R.paid)}${!R.first&&!R.paid?` <small>(${L("replays pay only for beating your best","le rivincite pagano solo se batti il record")})</small>`:""}</dd>${R.mode==="daily"?`<dt>${L("Daily streak","Serie giornaliera")}</dt><dd>${nf(z.streak)} 🔥</dd>`:`<dt>${L("Dives done","Immersioni fatte")}</dt><dd>${nf(played())} / ${nf(GAMES)}</dd>`}</dl>
    <div class="pzmodes kqbtns">${nextBtn}<button class="tdbtn alt" data-share>📋 ${L("Copy result","Copia risultato")}</button><button class="tdbtn alt" data-menu>${L("All dives","Tutte le immersioni")}</button></div></div>`;
  setTimeout(()=>{const b=ov().querySelector("[data-go],[data-rand]");if(b&&open)b.focus()},30)}
function tileCls(m){if(m==null)return"";return m>=4500?" t3":m>=3200?" t2":m>=2000?" t1":" t0"}
function menuCard(){const z=kS();st="menu";ui().innerHTML="";const ng=nextGame(),p=z.page,b=z.best,td=today(),dd=z.daily[td];
  if(!DB){ov().innerHTML=`<div class="tdcard kqcardp"><h2>Dueck<i>illion</i></h2><p>${loadErr||L("Filling the ocean with answers…","Riempiamo l'oceano di risposte…")}</p>${loadErr?`<div class="pzmodes kqbtns"><button class="tdbtn go" data-retry>${L("Try again","Riprova")}</button></div>`:`<div class="kqload"><i></i><i></i><i></i></div>`}</div>`;return}
  let tiles="";for(let g=p*PAGE+1;g<=(p+1)*PAGE;g++)tiles+=`<button class="kqt${tileCls(b[g])}${g===ng?" nx":""}" data-go="${g}" title="${b[g]!=null?nf(b[g])+" m":L("Not played yet","Non ancora giocata")}">${g}</button>`;
  ov().innerHTML=`<div class="tdcard kqcardp"><h2>Dueck<i>illion</i></h2>
    <p>${L(`Seven open prompts, 25 seconds each: <i>name something with stripes</i>, <i>a fruit that is red</i>, <i>something round and sweet</i>. Any right answer counts, but <b>the rarer your answer, the deeper you dive</b>: everyone says “zebra”, almost nobody says “numbat”. Wrong guesses cost nothing, typos get fixed, and ${nf(DB.E.length)} answers across ${nf(DB.qs.length)} prompts are in the ocean.`,`Sette domande aperte, 25 secondi ciascuna: <i>una cosa a strisce</i>, <i>un frutto rosso</i>, <i>una cosa rotonda e dolce</i>. Ogni risposta giusta vale, ma <b>più è rara, più scendi in profondità</b>: tutti dicono “zebra”, quasi nessuno dice “numbat”. Gli errori non costano nulla, i refusi vengono corretti, e nell'oceano ci sono ${nf(DB.E.length)} risposte per ${nf(DB.qs.length)} domande.`)}</p>
    <div class="pzmodes kqbtns kqmodes"><button class="pzmode" data-daily><b>${L("Daily Dive","Immersione del giorno")} · ${esc(dayLabel(td))}</b><small>${dd!=null?L(`Done: ${nf(dd)} m · replay to beat it`,`Fatta: ${nf(dd)} m · rigioca per batterla`):L("Same seven prompts for everyone today · double Duecks","Le stesse sette domande per tutti oggi · Dueck doppi")}</small><em>${z.streak?`🔥 ${nf(z.streak)}`:"📅"}</em></button>
      <button class="pzmode" data-go="${ng}"><b>${L(`Dive #${ng}`,`Immersione #${ng}`)}</b><small>${played()?L(`${nf(played())} of 1,000 numbered dives done`,`${nf(played())} immersioni numerate su 1.000`):L("1,000 numbered dives, all different","1.000 immersioni numerate, tutte diverse")}</small><em>🐟 🐠 🐡 🦑 🦈 🐋</em></button>
      <button class="pzmode" data-rand><b>${L("Random dive","Immersione a caso")}</b><small>${L("Fresh prompts every time, never the same twice","Domande nuove ogni volta, mai uguali")}</small><em>🎲</em></button></div>
    <h5>${L("Pick a numbered dive","Scegli un'immersione numerata")}</h5><div class="kqpages">${Array.from({length:GAMES/PAGE},(_,i)=>`<button class="${i===p?"on":""}" data-page="${i}">${i*PAGE+1}–${(i+1)*PAGE}</button>`).join("")}</div>
    <div class="kqtiles">${tiles}</div><p class="kqkey"><span class="kqt t0">·</span>${L("under","sotto")} 2,000 m <span class="kqt t1">·</span>2,000+ <span class="kqt t2">·</span>3,200+ <span class="kqt t3">·</span>4,500+</p></div>`}
ov().addEventListener("click",e=>{const g=e.target.closest("[data-go]"),pg=e.target.closest("[data-page]");
  if(e.target.closest("[data-retry]")){menuCard();load().then(()=>{if(open&&st==="menu")menuCard()}).catch(()=>{if(open)menuCard()});return}
  if(pg){kS().page=+pg.dataset.page;SFX.chip();menuCard();return}
  if(DB&&e.target.closest("[data-daily]")){newGame("daily");return}
  if(DB&&e.target.closest("[data-rand]")){newGame("rand");return}
  if(g&&DB){newGame("num",+g.dataset.go);return}
  if(e.target.closest("[data-menu]")){SFX.chip();menuCard();return}
  if(e.target.closest("[data-share]")){const txt=share(),b=e.target.closest("[data-share]");const done=()=>{b.textContent="✔ "+L("Copied","Copiato")};
    try{navigator.clipboard.writeText(txt).then(done,()=>prompt("",txt))}catch(_){prompt("",txt)}}});

// ---------- side panel ----------
function side(){const z=kS(),pl=played(),bs=[...Object.values(z.best),...Object.values(z.daily)],best=bs.length?Math.max(...bs):0,sum=bs.reduce((a,b)=>a+b,0);
  $("kqCash").textContent=fmt(S.d);$("kqBest").textContent=nf(best);
  $("kqRound").innerHTML=R&&(st==="q"||st==="rev"||st==="wait")?`<dt>${L("Dive","Immersione")}</dt><dd>${esc(gameName())}</dd><dt>${L("Prompt","Domanda")}</dt><dd>${R.i+1} / ${QN}</dd><dt>${L("Depth","Profondità")}</dt><dd>${nf(R.depth)} m</dd><dt>${L("Zone","Zona")}</dt><dd>${zoneOf(R.depth)}</dd><dt>${L("Duecks at the end","Dueck alla fine")}</dt><dd>${R.mode==="rand"?"+"+fmt(Math.round(R.depth*RAND_PAY*base()*PAY)):R.first?"+"+fmt(Math.round(R.depth*base()*PAY*(R.mode==="daily"?2:1))):L("beat your best","batti il record")}</dd>`
    :`<dt>${L("Pay","Paga")}</dt><dd>${fmt(Math.round(base()*PAY*1000))} / 1,000 m</dd><dt>${L("Per prompt","Per domanda")}</dt><dd>100 – 1,000 m</dd><dt>${L("Perfect dive","Discesa perfetta")}</dt><dd>7,000 m</dd><dt>${L("Daily Dive","Immersione del giorno")}</dt><dd>×2</dd>`;
  $("kqRec").innerHTML=`<dt>${L("Numbered dives","Immersioni numerate")}</dt><dd>${nf(pl)} / 1,000</dd><dt>${L("Daily dives","Immersioni del giorno")}</dt><dd>${nf(Object.keys(z.daily).length)}</dd><dt>${L("Daily streak","Serie giornaliera")}</dt><dd>${nf(z.streak)} (${L("best","record")} ${nf(z.bestStreak)})</dd><dt>${L("Deepest dive","Discesa più profonda")}</dt><dd>${nf(best)} m</dd><dt>${L("Total depth","Profondità totale")}</dt><dd>${nf(sum)} m</dd><dt>${L("Right answers","Risposte giuste")}</dt><dd>${nf(z.answers)}</dd><dt>🐋 ${L("One in a Dueckillion","Una su un Dueckillion")}</dt><dd>${nf(z.ultra)}</dd><dt>${L("Perfect dives","Discese perfette")}</dt><dd>${nf(z.perfect)}</dd><dt>${L("Duecks earned","Dueck guadagnati")}</dt><dd>${fmt(z.earned)}</dd>`}
function labels(){$("kqRoundH").textContent=L("This dive","Questa discesa");$("kqRecH").textContent=L("Records","Record");
  $("kqTiers").innerHTML=TIERS.map(x=>`<div class="kqtier" style="--tc:${x.c}"><span>${x.e}</span><b>${N(x.n)}</b><small>${nf(x.m)} m</small></div>`).join("");
  $("kqHelp").innerHTML=L("Type an answer and press <b>Enter</b>. If it fits the prompt you dive; if not, nothing is lost, so try again until the <b>25 seconds</b> run out. Close spellings are <b>autocorrected</b>. Rarity starts from the answer database (most common first) and, once enough players have answered a prompt, comes from <b>what real players said</b>. The Daily Dive is the same for everyone and pays double; your first try at each dive pays Duecks, replays only for beating your best.","Scrivi una risposta e premi <b>Invio</b>. Se va bene per la domanda scendi; se no non perdi niente, quindi riprova finché non finiscono i <b>25 secondi</b>. Le parole quasi giuste vengono <b>corrette</b>. La rarità parte dal database delle risposte (dalla più comune) e, quando abbastanza giocatori hanno risposto, viene da <b>quello che hanno detto i giocatori veri</b>. L'immersione del giorno è uguale per tutti e paga il doppio; il primo tentativo di ogni immersione paga Dueck, le rivincite solo se batti il record.")}

// ---------- the sea ----------
const snow=[],bubbles=[],krill=[],glows=[],fish=[];let swarm={x:.65,y:.55},beasts=[];
function seed(){snow.length=bubbles.length=krill.length=glows.length=fish.length=0;
  for(let i=0;i<(PERF?60:140);i++)snow.push({x:Math.random(),y:Math.random(),z:rr(.3,1),r:rr(.5,1.8)});
  for(let i=0;i<(PERF?18:36);i++)krill.push({ox:rr(-1,1),oy:rr(-1,1),ph:rr(0,TAU),sp:rr(.6,1.4),x:.6,y:.5,a:0,s:rr(.7,1.2)});
  for(let i=0;i<(PERF?14:30);i++)glows.push({x:Math.random(),y:Math.random(),ph:rr(0,TAU),c:Math.random()<.5?"120,255,230":"170,150,255"});
  for(let i=0;i<4;i++)fish.push({x:Math.random(),y:rr(.2,.85),v:rr(.015,.04)*(Math.random()<.5?-1:1),s:rr(.6,1.3),d:rr(.2,.8)})}
function spawnCreature(tr){const big=tr.m>=800?1.9:tr.m>=400?1.45:1.1,dir=Math.random()<.5?1:-1;beasts.push({e:tr.e,x:dir>0?-.15:1.15,y:rr(.25,.7),v:dir*rr(.16,.22),s:big,t:0});
  for(let i=0;i<(PERF?10:26);i++)bubbles.push({x:rr(.3,.7),y:rr(.55,.8),r:rr(2,7),v:rr(.08,.22),w:rr(0,TAU)})}
const mix=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
const SEA=[[[38,170,220],[10,96,150]],[[14,92,140],[5,40,80]],[[6,40,78],[2,14,34]],[[3,14,32],[1,4,12]],[[2,6,16],[0,1,4]]];
function seaCols(m){const k=cl(m/7000,0,1)*(SEA.length-1),i=Math.min(SEA.length-2,k|0),f=k-i;return[mix(SEA[i][0],SEA[i+1][0],f),mix(SEA[i][1],SEA[i+1][1],f)]}
function scene(g,W,H,dpr,live){g.setTransform(dpr,0,0,dpr,0,0);const D=depthV,k=cl(D/7000,0,1),[c1,c2]=seaCols(D);
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,`rgb(${c1})`);bg.addColorStop(1,`rgb(${c2})`);g.fillStyle=bg;g.fillRect(0,0,W,H);
  // sun rays near the surface
  const ray=1-cl(D/2500,0,1);if(ray>0){g.save();g.globalCompositeOperation="lighter";for(let i=0;i<6;i++){const x=W*(.1+i*.17)+Math.sin(t*.3+i*2)*W*.03,w=W*(.05+.03*Math.sin(i*1.7+t*.2));
      const gr=g.createLinearGradient(0,0,0,H*.9);gr.addColorStop(0,`rgba(200,240,255,${.16*ray})`);gr.addColorStop(1,"rgba(200,240,255,0)");g.fillStyle=gr;g.beginPath();g.moveTo(x-w*.3,0);g.lineTo(x+w*.3,0);g.lineTo(x+w*1.6,H*.9);g.lineTo(x-w*.2,H*.9);g.closePath();g.fill()}g.restore()}
  // distant fish silhouettes in the shallows, glowing specks in the deep
  if(k<.6){g.fillStyle=`rgba(0,20,40,${.25*(1-k/.6)})`;for(const f of fish){const x=((f.x%1.3)+1.3)%1.3*W-.15*W,y=f.y*H,s=18*f.s;g.save();g.translate(x,y);g.scale(f.v>0?1:-1,1);g.beginPath();g.ellipse(0,0,s,s*.38,0,0,TAU);g.moveTo(-s*.8,0);g.lineTo(-s*1.5,-s*.45);g.lineTo(-s*1.5,s*.45);g.fill();g.restore()}}
  if(k>.3){const a=(k-.3)/.7;for(const p of glows){const y=((p.y-D/9000)%1+1)%1,b=.5+.5*Math.sin(t*1.7+p.ph);g.fillStyle=`rgba(${p.c},${a*b*.85})`;g.beginPath();g.arc(p.x*W,y*H,1.6+b*1.6,0,TAU);g.fill();g.fillStyle=`rgba(${p.c},${a*b*.12})`;g.beginPath();g.arc(p.x*W,y*H,9,0,TAU);g.fill()}}
  // marine snow drifts up past you as you sink
  g.fillStyle=`rgba(220,240,255,${.35+.2*k})`;for(const p of snow){const y=((p.y-D/1500*p.z)%1+1)%1;g.globalAlpha=p.z*.7;g.beginPath();g.arc(p.x*W+Math.sin(t*.5+p.y*9)*4,y*H,p.r,0,TAU);g.fill()}g.globalAlpha=1;
  // the krill swarm
  for(const q of krill){const x=q.x*W,y=q.y*H,s=7*q.s*Math.min(1.4,W/700+.3);g.save();g.translate(x,y);g.rotate(q.a);
    const glow=k>.45;if(glow){g.fillStyle=`rgba(255,120,170,${.15*k})`;g.beginPath();g.arc(0,0,s*1.8,0,TAU);g.fill()}
    g.fillStyle=glow?"#ff8fb8":"#ff7a8a";g.beginPath();g.ellipse(0,0,s,s*.34,0,0,TAU);g.fill();
    g.strokeStyle=glow?"#ffc0d8":"#ffb0a0";g.lineWidth=1;g.beginPath();g.moveTo(-s*.9,0);g.lineTo(-s*1.5,-s*.35+Math.sin(t*12+q.ph)*s*.15);g.moveTo(-s*.9,0);g.lineTo(-s*1.5,s*.35);
    for(let j=0;j<3;j++){const lx=-s*.3+j*s*.35;g.moveTo(lx,s*.25);g.lineTo(lx-s*.12,s*.6+Math.sin(t*18+q.ph+j)*s*.12)}g.moveTo(s*.9,-s*.1);g.lineTo(s*1.7,-s*.55);g.moveTo(s*.9,0);g.lineTo(s*1.8,-s*.2);g.stroke();
    g.fillStyle="#2a0c16";g.beginPath();g.arc(s*.7,-s*.08,s*.12,0,TAU);g.fill();g.restore()}
  // bubbles and the creature you earned
  g.strokeStyle="rgba(220,245,255,.65)";g.lineWidth=1.2;for(const b of bubbles){g.beginPath();g.arc(b.x*W+Math.sin(t*3+b.w)*5,b.y*H,b.r,0,TAU);g.stroke()}
  g.textAlign="center";g.textBaseline="middle";for(const b of beasts){g.save();g.translate(b.x*W,b.y*H+Math.sin(b.t*3)*8);g.scale(b.v>0?-1:1,1);g.font=`${Math.round(54*b.s*Math.min(1.3,W/800+.4))}px sans-serif`;g.fillText(b.e,0,0);g.restore()}
  // flash on a right answer
  if(flash>0){g.fillStyle=`rgba(160,230,255,${flash*.18})`;g.fillRect(0,0,W,H)}
  // depth gauge
  const gx=live?18:12,top=40,bot=H-30;g.fillStyle="rgba(0,10,25,.35)";g.beginPath();g.roundRect(gx-8,top-14,44,bot-top+28,10);g.fill();
  g.strokeStyle="rgba(180,230,255,.5)";g.fillStyle="rgba(200,235,255,.75)";g.font="600 9px 'DM Sans',sans-serif";g.textAlign="left";const sc=(bot-top)/1400;
  for(let m=Math.floor((D-700)/100)*100;m<=D+700;m+=100){if(m<0)continue;const y=(top+bot)/2+(m-D)*sc;if(y<top||y>bot)continue;const maj=m%500===0;g.beginPath();g.moveTo(gx,y);g.lineTo(gx+(maj?12:6),y);g.stroke();if(maj)g.fillText(m>=1000?(m/1000)+"k":m,gx+14,y+3)}
  const my=(top+bot)/2;g.fillStyle="#ffd27a";g.beginPath();g.moveTo(gx-6,my);g.lineTo(gx+4,my-5);g.lineTo(gx+4,my+5);g.fill()}
function step(dt){t+=dt;const tgt=R&&st!=="menu"?R.depth:0;depthV+=(tgt-depthV)*Math.min(1,dt*1.6);flash=Math.max(0,flash-dt*1.5);
  swarm.x=.62+Math.sin(t*.23)*.2+Math.sin(t*.07)*.06;swarm.y=.55+Math.sin(t*.31+1)*.18;
  for(const q of krill){const tx=swarm.x+q.ox*.09+Math.sin(t*q.sp+q.ph)*.035,ty=swarm.y+q.oy*.08+Math.cos(t*q.sp*1.3+q.ph)*.03,dx=tx-q.x,dy=ty-q.y;
    q.x+=dx*dt*1.6;q.y+=dy*dt*1.6;const ta=Math.atan2(dy*.6,dx);let da=ta-q.a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;if(Math.hypot(dx,dy)>.004)q.a+=da*Math.min(1,dt*4)}
  for(const f of fish)f.x+=f.v*dt;
  for(const b of bubbles){b.y-=b.v*dt;b.x+=Math.sin(t*2+b.w)*.0006}for(let i=bubbles.length-1;i>=0;i--)if(bubbles[i].y<-.05)bubbles.splice(i,1);
  if(Math.random()<dt*(PERF?.6:1.4))bubbles.push({x:rr(.05,.95),y:1.05,r:rr(1.5,4),v:rr(.05,.12),w:rr(0,TAU)});
  for(const b of beasts){b.x+=b.v*dt;b.t+=dt}beasts=beasts.filter(b=>b.x>-.3&&b.x<1.3);
  if(st==="q"&&open){R.left=(R.end-Date.now())/1000;const e=$("kqTime"),s=$("kqSec");if(e){e.firstChild.style.width=cl(R.left/TIME*100,0,100)+"%";e.classList.toggle("low",R.left<6)}
    if(s){const v=Math.max(0,Math.ceil(R.left));if(s.textContent!==String(v)){s.textContent=v;if(v<=5&&v>0)SFX.tick?SFX.tick():SFX.tone(880,.04,"square",.03)}}
    if(R.left<=0)timeUp()}}
function layout(){const f=$("kqField"),r=f.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);lay={W:r.width,H:r.height,dpr};cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
function frame(now){raf=0;if(!open)return;const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;step(dt);const g=cv.getContext("2d");if(lay.W)scene(g,lay.W,lay.H,lay.dpr,1);
  if((t*4|0)!==((t-dt)*4|0))side();raf=requestAnimationFrame(frame)}

// ---------- window ----------
function openKQ(){closeAllWins();open=true;$("kqw").hidden=false;hideTip();cv=$("kqcv");labels();if(!snow.length)seed();R=null;st="menu";depthV=0;menuCard();side();
  if(!DB)load().then(()=>{if(open&&st==="menu")menuCard()}).catch(()=>{if(open&&st==="menu")menuCard()});
  requestAnimationFrame(()=>{layout();lastF=0;if(!raf)raf=requestAnimationFrame(frame)})}
function closeKQ(){open=false;$("kqw").hidden=true;ui().innerHTML="";ov().innerHTML="";st="menu";R=null;beasts=[];if(typeof save==="function")save(true)}
$("kqClose").onclick=closeKQ;
addEventListener("keydown",e=>{if(!open)return;e.stopPropagation();if(e.key==="Escape"){if(st==="q"||st==="rev"||st==="wait"){if(confirm(L("Leave this dive? It won't be saved.","Lasciare questa discesa? Non verrà salvata."))){R=null;menuCard()}}else closeKQ();return}
  if(e.key==="Enter"&&st==="rev"&&e.target.tagName!=="BUTTON"){e.preventDefault();next();return}
  if(e.key==="Enter"&&st==="menu"&&!/BUTTON|INPUT/.test(e.target.tagName)&&DB){e.preventDefault();newGame("num",nextGame())}},true);
addEventListener("resize",()=>{if(open)layout()});
// a still for the games room card
function mini(c){const g=c.getContext("2d"),W=c.width,H=c.height,sv={t,depthV,flash,beasts};if(!snow.length)seed();t=7;depthV=1800;flash=0;beasts=[{e:"🐋",x:.24,y:.4,v:-1,s:1.25,t:0},{e:"🦑",x:.12,y:.75,v:1,s:.7,t:1}];
  const ks=krill.map(q=>({...q}));swarm={x:.7,y:.55};for(const q of krill){q.x=swarm.x+q.ox*.12;q.y=swarm.y+q.oy*.12;q.a=-.3+q.ox*.2}
  scene(g,W,H,1,0);g.font="400 34px 'Abril Fatface',Georgia,serif";g.textAlign="left";g.textBaseline="alphabetic";g.lineWidth=5;g.strokeStyle="rgba(0,15,35,.7)";g.strokeText("Dueckillion",62,H-22);g.fillStyle="#fff3d6";g.fillText("Dueckillion",62,H-22);
  g.font="600 13px 'DM Sans',sans-serif";g.fillStyle="#ffd27a";g.fillText(L("the rarer, the deeper","più rara, più profonda"),64,H-58);
  ks.forEach((q,i)=>Object.assign(krill[i],q));({t,depthV,flash,beasts}=sv)}
const stats=()=>{const z=kS(),bs=[...Object.values(z.best),...Object.values(z.daily)];return{played:Object.keys(z.best).length,daily:Object.keys(z.daily).length,streak:z.streak,best:bs.length?Math.max(...bs):0,ultra:z.ultra,earned:z.earned}};
return{open:openKQ,close:closeKQ,get isOpen(){return open},mini,stats,_dbg:{load,check,rarity,get DB(){return DB},get R(){return R},get st(){return st},newGame,submit,timeUp,next,norm}}})();
