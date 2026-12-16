// ===== Dueckillion core: the answer database and the prompt maker =====
// Shared by the game (beta/js/20-dueckillion.js) and the crowd server (server/dueckillion.js), so both agree on
// which prompts exist and which answers count. Pure functions, no browser or game globals.
//
// Two data files:
//   data/dueckillion.txt        THINGS: ~190 lists ("#fruit|Name a fruit|..."), most common answer first
//   data/dueckillion-props.txt  TAGS:   what things are like ("@red", "@stripes", "@canfly"...), split by kind
//                               ("fruit: Apple;Cherry", "animals: Ladybug;Cardinal"), plus umbrella kinds
//                               ("%food|a food|un cibo|fruit,vegetable,...")
// Every answer is one entity in a single database, so "Apple" the fruit, the red thing and the round thing are the
// same answer. Prompts are made by mixing: a kind ("Name a fruit"), a tag ("Name something with stripes"), a kind
// with a tag ("Name an animal with stripes"), or two tags ("Name something red and round").
(function(root){
"use strict";
function norm(s){s=String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/&/g," and ").replace(/\bst\b\.?/g,"saint").replace(/\bmt\b\.?/g,"mount").trim();
  s=s.replace(/^(the|a|an)\s+/,"");return s.replace(/[^a-z0-9]/g,"")}
const STOPW=new Set("the and of in on a an to for with from de da di del la le el los las van von der mr mrs ms dr st saint sir lady lord king queen prince princess captain great big little old new north south east west san santa mount lake river city island cape fort jr sr ii iii".split(" "));
const words=d=>{const ws=String(d).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>=4&&!STOPW.has(w));return ws.length>1||(ws.length===1&&norm(d)!==ws[0])?ws:[]};
const MIN=6; // a prompt needs at least this many right answers
// lists that read well inside an umbrella tag prompt ("Name a bird that is red", "Name a Pokemon that is yellow")
const SUB=new Set("bird sea insect reptile shark primate dino superhero disney cartoon pokemon mario nintendo marvel villain simpsons candy dessert cheese fruit vegetable soda flower tree sport instrument".split(" "));
// colours don't pair with colours, flying doesn't pair with wings
// Italian: "qualcosa di dolce", but "qualcosa che può volare"; feminine kinds take feminine adjectives ("una bevanda aspra")
const itRel=t=>/^(che|con|di|d'|a |fatt|in |su |dove|senza|per)/.test(t)?t:"di "+t;
const fem=t=>/^(che|con|di |d'|a |in |su |dove|senza|per)/.test(t)?t:t.replace(/^(\S+?)o\b/,"$1a");
// kind + tag pairs that say the same thing twice
const SKIP=new Set(["water:sea","wings:bird","eggs:bird","fly:bird","water:shark","notlegs:sea"]);
const GROUP={red:"c",orange:"c",yellow:"c",green:"c",blue:"c",purple:"c",pink:"c",white:"c",black:"c",brown:"c",fly:"air",wings:"air",stripes:"pat",spots:"pat",checkered:"pat"};
function rng(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

function build(bankTxt,propsTxt){
  const umb=new Map(),props=new Map();
  function inKind(e,k){if(e.kinds.has(k))return true;const u=umb.get(k);if(!u)return false;for(const x of e.kinds)if(u.members.has(x))return true;return false}
  const E=[],K=new Map(),K0=new Map(); // entities; answer key -> [entity indexes]; main spelling -> entity
  // one answer ("Zucchini/Courgette") into the database: the same entity when one of its spellings is another
  // answer's main spelling ("Hockey" and "Ice hockey/Hockey"). A shared nickname alone doesn't merge two answers
  // ("Walnut" the nut stays apart from "Walnut soup/Walnut"); typing it finds whichever one fits the prompt.
  // A tag line under a kind ("chars: Daisy") only joins an answer of that kind: Princess Daisy isn't the flower.
  function add(al,list,pct,kind,prop,strict){const ks=[...new Set(al.map(norm).filter(Boolean))];if(!ks.length)return -1;
    // same main spelling: the same thing (Apple the fruit, Apple the red thing). Through a nickname only within one kind.
    const fits=j=>!kind||!E[j].kinds.size||inKind(E[j],kind);
    let ei=K0.has(ks[0])?K0.get(ks[0]):null;
    if(ei==null)for(const k of ks.slice(1))if(K0.has(k)&&fits(K0.get(k))){ei=K0.get(k);break}
    if(ei!=null&&strict&&!fits(ei)){ei=null;for(const k of ks)for(const j of K.get(k)||[])if(ei==null&&inKind(E[j],kind))ei=j}
    if(ei==null){ei=E.length;E.push({i:ei,d:al[0],k0:ks[0],pos:new Map(),kinds:new Set(),props:new Map(),best:1});if(!K0.has(ks[0]))K0.set(ks[0],ei)}
    const e=E[ei];for(const k of ks){const a=K.get(k);if(!a)K.set(k,[ei]);else if(!a.includes(ei))a.push(ei)}
    const o=e.pos.get(list);if(o==null||pct<o)e.pos.set(list,pct);if(pct<e.best)e.best=pct;
    if(kind)e.kinds.add(kind);if(prop){const ps=e.props.get(prop);if(ps)ps.add(kind||"");else e.props.set(prop,new Set([kind||""]))}return ei}
  const split=line=>line.split(";").map(p=>p.split("/").map(x=>x.trim()).filter(Boolean)).filter(a=>a.length);
  // ---- things ----
  const cats=[],catById=new Map();let cur=null;
  for(const raw of bankTxt.split("\n")){const line=raw.trim();if(!line)continue;
    if(/^#[a-z0-9_]+\|/.test(line)){const[id,en,it]=line.slice(1).split("|");cur={id,en,it:it||en,rows:[]};cats.push(cur);catById.set(id,cur);continue}
    if(line[0]==="#"||!cur)continue;cur.rows.push(...split(line))}
  // "Name something that is red" lists are tags, not kinds
  for(const c of cats){c.tag=/^Name something\b/i.test(c.en);const n=c.rows.length;
    c.rows.forEach((al,i)=>add(al,"c:"+c.id,n<=1?0:i/(n-1),c.tag?"":c.id,c.tag?c.id:"",0))}
  // ---- tags and umbrella kinds ----
  let P=null;
  for(const raw of String(propsTxt||"").split("\n")){const line=raw.trim();if(!line||line.startsWith("//"))continue;
    if(line[0]==="%"){const[id,en,it,mem]=line.slice(1).split("|");umb.set(id,{id,en,it,members:new Set(mem.split(",").map(x=>x.trim()).filter(Boolean))});P=null;continue}
    if(line[0]==="@"){const[id,en,it,adj,adjIt,fl]=line.slice(1).split("|").map(x=>(x||"").trim());P={id,en,it:it||en,adj:adj||"",adjIt:adjIt||"",solo:/solo/.test(fl||""),only:/kind/.test(fl||""),secs:[]};props.set(id,P);continue}
    if(!P)continue;const m=/^([a-z0-9_]*)\s*:\s*(.*)$/.exec(line);if(!m)continue;
    const rows=split(m[2]);let s=P.secs.find(x=>x.kind===m[1]);if(!s){s={kind:m[1],rows:[]};P.secs.push(s)}s.rows.push(...rows)}
  for(const p of props.values())for(const s of p.secs){const n=s.rows.length;
    s.rows.forEach((al,i)=>add(al,"p:"+p.id+":"+s.kind,n<=1?0:i/(n-1),s.kind,p.id,1))}
  // tag-category lists ("#red") and tag files ("@red") are the same tag
  for(const c of cats)if(c.tag&&!props.has(c.id))props.set(c.id,{id:c.id,en:"",it:"",adj:"",adjIt:"",secs:[],cat:c});else if(c.tag)props.get(c.id).cat=c;
  // ---- who belongs where ----
  const kindName=k=>{const u=umb.get(k);if(u)return{en:u.en,it:u.it};const c=catById.get(k);if(c&&!c.tag)return{en:c.en.replace(/^Name\s+/i,""),it:c.it.replace(/^Nomina\s+/i,"")};return null};
  const kindLists=k=>{const u=umb.get(k);return u?[...u.members].map(x=>"c:"+x):["c:"+k]};
  const byProp=new Map();for(const e of E)for(const p of e.props.keys())(byProp.get(p)||byProp.set(p,[]).get(p)).push(e.i);
  const qs=[];const seen=new Set();
  const push=(q,set)=>{if(set.length<MIN)return;const sig=set.length+":"+set.slice(0,4).join(",")+":"+set.slice(-3).join(",");if(seen.has(sig)||seen.has(q.en))return;seen.add(sig);seen.add(q.en);q.all=set;qs.push(q)};
  const plists=p=>[...(p.cat?["c:"+p.cat.id]:[]),...p.secs.map(s=>"p:"+p.id+":"+s.kind)];
  // 1. plain kinds: "Name a fruit", and the umbrellas: "Name a food"
  for(const c of cats)if(!c.tag){const set=E.filter(e=>e.kinds.has(c.id)).map(e=>e.i);push({id:"c."+c.id,cls:"cat",en:c.en,it:c.it,ctx:["c:"+c.id],kinds:[c.id],tags:[]},set)}
  for(const u of umb.values()){const set=E.filter(e=>inKind(e,u.id)).map(e=>e.i);push({id:"u."+u.id,cls:"umb",en:"Name "+u.en,it:"Nomina "+u.it,ctx:[...kindLists(u.id),...[...props.values()].flatMap(p=>p.secs.filter(s=>s.kind===u.id).map(s=>"p:"+p.id+":"+s.kind))],kinds:[u.id,...u.members],tags:[]},set)}
  // 2. tags: "Name something with stripes"
  for(const p of props.values()){const set=byProp.get(p.id)||[];
    if(p.only)continue;const en=p.cat?p.cat.en:"Name something "+p.en,it=p.cat?p.cat.it:"Nomina qualcosa "+itRel(p.it);push({id:"p."+p.id,cls:"tag",en,it,ctx:plists(p),kinds:[],tags:[p.id]},set)}
  // 3. a kind with a tag: "Name an animal with stripes", "Name a food that is red". Only kinds the tag file speaks
  // about (a section), and umbrellas over them, so every one of these was checked by a person.
  for(const p of props.values()){if(!p.en||p.solo)continue;const base=byProp.get(p.id)||[];const ks=new Set(),sub=new Set();
    for(const s of p.secs)if(s.kind){ks.add(s.kind);for(const u of umb.values())if(u.members.has(s.kind))ks.add(u.id);
      // under an umbrella section ("animals:"), its own lists too: "Name a bird that is red", "Name an insect that can fly"
      const u=umb.get(s.kind);if(u)for(const m of u.members)if(catById.has(m)&&SUB.has(m))sub.add(m)}
    // the tag has to come from a line about this kind: Princess Daisy is orange, the daisy flower isn't
    const NAMEY=new Set(["brand","car","fastfood","app","band"]);for(const u of["people","chars","shows","games"])if(umb.has(u)){NAMEY.add(u);for(const m of umb.get(u).members)NAMEY.add(m)}
    const namey=k=>NAMEY.has(k);
    const rel=(sk,k)=>sk===""||sk===k||(umb.has(k)&&umb.get(k).members.has(sk))||(umb.has(sk)&&umb.get(sk).members.has(k));
    for(const k of[...ks,...sub]){const kn=kindName(k);if(!kn)continue;const set=base.filter(i=>{if(!inKind(E[i],k))return false;const sks=E[i].props.get(p.id);
        // a line with no kind counts only for answers no kind line speaks about (Ladybug is red as an animal, not as a hero)
        // and never for a name (a brand, a person, a character) when the same word is also a thing: the green apple isn't a green brand
        return[...sks].some(sk=>sk?rel(sk,k):sks.size===1&&!(namey(k)&&[...E[i].kinds].some(x=>!namey(x))))});if(set.length===base.length)continue;
      if(sub.has(k)&&!ks.has(k)&&set.length<MIN+4)continue;
      if(SKIP.has(p.id+":"+k))continue;
      push({id:"k."+p.id+"."+k,cls:"kt",en:"Name "+kn.en+" "+p.en,it:"Nomina "+kn.it+" "+(/^un[a']/.test(kn.it)?fem(p.it):p.it),ctx:["p:"+p.id+":"+k,...kindLists(k),...plists(p)],kinds:[k],tags:[p.id]},set)}}
  // 4. two tags: an adjective and another tag, "Name something red that can fly", "Name something round with a hole in the middle"
  const adj=[...props.values()].filter(p=>p.adj&&p.adjIt),rest=[...props.values()].filter(p=>p.en&&!p.only&&!p.solo);
  for(const A of adj)for(const B of rest){if(A===B||(GROUP[A.id]&&GROUP[A.id]===GROUP[B.id]))continue;const sb=new Set(byProp.get(B.id)||[]);
    const set=(byProp.get(A.id)||[]).filter(i=>sb.has(i));if(set.length<MIN+4)continue;
    const bi=B.adj&&B.adjIt&&!GROUP[B.id]?null:B;
    push({id:"x."+A.id+"."+B.id,cls:"two",en:bi?`Name something ${A.adj} ${B.en}`:`Name something ${A.adj} and ${B.adj}`,it:bi?`Nomina una cosa ${A.adjIt} ${fem(B.it)}`:`Nomina una cosa ${A.adjIt} e ${B.adjIt}`,ctx:[...plists(A),...plists(B)],kinds:[],tags:[A.id,B.id]},set)}
  const qById=new Map(qs.map(q=>[q.id,q]));for(const q of qs)q.set=new Set(q.all);
  // ---- typo help: one distinctive word of a longer answer ("Vader", "Einstein") ----
  const toks=new Map();for(const e of E)for(const w of words(e.d))if(!K.has(w)){const a=toks.get(w);if(!a)toks.set(w,[e.i]);else if(a.length<40)a.push(e.i)}
  return{E,K,toks,qs,qById,umb,props,cats}}

// answers to a prompt, most common first. Common = near the top of the lists this prompt is about.
function ordered(db,q){if(q.list)return q.list;const sc=e=>{let b=9;for(const l of q.ctx){const v=e.pos.get(l);if(v!=null&&v<b)b=v}return b<9?b:.5+e.best/2};
  const E=db.E;q.list=q.all.map(i=>[i,sc(E[i]),E[i].best]).sort((x,y)=>x[1]-y[1]||x[2]-y[2]||x[0]-y[0]).map(x=>x[0]);
  q.rank=new Map(q.list.map((i,r)=>[i,r]));return q.list}

// a game: seven prompts from a seed. A mix like the real thing: mostly descriptive prompts, a kind or two.
const PLAN=["kt","tag","kt","two","umb","kt","tag","cat","kt","tag"];
function deal(db,seed,n){n=n||7;const r=rng(seed>>>0),pools={};for(let i=0;i<db.qs.length;i++)(pools[db.qs[i].cls]=pools[db.qs[i].cls]||[]).push(i);
  const plan=PLAN.slice();for(let i=plan.length-1;i>0;i--){const j=r()*(i+1)|0;[plan[i],plan[j]]=[plan[j],plan[i]]}
  const usedK=new Set(),usedT=new Set(),pick=[];
  const ok=q=>!q.kinds.some(k=>usedK.has(k))&&!q.tags.some(t=>usedT.has(t));
  for(const cls of plan){if(pick.length>=n)break;const pool=pools[cls];if(!pool||!pool.length)continue;
    for(let tries=0;tries<60;tries++){const qi=pool[r()*pool.length|0],q=db.qs[qi];if(pick.includes(qi)||!ok(q))continue;
      pick.push(qi);q.kinds.forEach(k=>usedK.add(k));q.tags.forEach(t=>usedT.add(t));break}}
  for(let g=0;pick.length<n&&g<500;g++){const qi=r()*db.qs.length|0;if(!pick.includes(qi)&&ok(db.qs[qi]))pick.push(qi)}
  return pick}

const API={norm,words,build,ordered,deal,rng,MIN};
if(typeof module!=="undefined"&&module.exports)module.exports=API;else root.DQC=API;
})(typeof globalThis!=="undefined"?globalThis:this);
