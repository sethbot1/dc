


// ===== La Famiglia: an open-world crime caper on a little Italian island =====
// Six districts, on foot or behind the wheel. Story missions for the Don in three acts, side jobs, a staged bank heist,
// a 5-star police system (roadblocks, a helicopter, then the army), properties that earn while you're away,
// a body shop to tune your cars, a tailor, a radio, day and night, rain, and golden cannoli hidden around town.
// Getting busted or wasted only fails the job: no Duecks are ever taken.
const MF=(()=>{
const T=64,BK=7,NBX=12,NBY=8,COLS=NBX*BK+1,ROWS=NBY*BK+1,MW=COLS*T,MH=ROWS*T,BS=6*T,LANE=15,TAU=Math.PI*2;
const N=a=>L(a[0],a[1]),rr=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.floor(Math.random()*a.length)];
const rrp=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
let sd=4242;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,RP=a=>a[Math.floor(R()*a.length)];
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]],nodeP=(i,j)=>({x:(i*BK+.5)*T,y:(j*BK+.5)*T}),near=(a,b)=>hyp(a.x-b.x,a.y-b.y);
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
// ---------- districts ----------
const DN={old:["Old Town","Centro storico"],down:["Downtown","Città nuova"],hills:["The Hills","Le Colline"],ind:["Industrial Zone","Zona industriale"],port:["The Port","Il Porto"],beach:["Spiaggia d'Oro","Spiaggia d'Oro"]};
const DCOL={old:"#b8553a",down:"#7d8794",hills:"#5d8a3a",ind:"#8a7a5a",port:"#4f6f86",beach:"#e8d49a"};
function district(bi,bj){if(bj>=6&&bi>=4&&bi<=8)return"port";if(bi>=9&&bj>=5)return"beach";if(bi>=8&&bj<=2)return"hills";if(bi<=3&&bj>=4)return"ind";if(bi>=4&&bi<=7&&bj>=2&&bj<=5)return"down";return"old"}
const TYPES={"10,1":"villa","6,3":"bank","2,1":"piazza","5,4":"piazza","1,2":"park","9,0":"park","10,4":"park","0,6":"army","3,4":"garage","8,3":"garage","4,1":"garage",
  "4,5":"casino","7,4":"club","7,2":"court","2,5":"wash","3,7":"rossi"};
const SHOPN=[["Butcher","Macelleria"],["Bakery","Panificio"],["Pastry shop","Pasticceria"],["Gelato bar","Gelateria"],["Fishmonger","Pescheria"],["Tobacconist","Tabaccheria"],["Barber","Barbiere"],["Wine bar","Enoteca"],["Trattoria","Trattoria"],["Grocer","Alimentari"],["Florist","Fioraio"],["Café","Caffè"],["Laundry","Lavanderia"],["Cheese shop","Formaggeria"],["Pharmacy","Farmacia"],["Hardware store","Ferramenta"]];
const ROOF=["#b8553a","#c46a45","#a8472f","#cf7b4f","#9e5a3c","#c2603e","#b04d34"],WALLC=["#e8c99a","#e7b07a","#f1dcb4","#d9a27a","#efc7a8","#e3d1a6","#f0d8c0"],SHUT=["#3f6b3a","#2f5a7a","#7a3a28","#55607a"];
const blocks=[],SHOPS=[],LAMPS=[],PALMS=[],CANNOLI=[];const bucket=Array.from({length:NBX*NBY},()=>[]);
const addS=(b,s)=>{bucket[b.bj*NBX+b.bi].push(s);return s};
const LOC={};const door=(b,side,k=.5)=>{const x=b.x,y=b.y,m=BS*k;return side===0?{x:x+m,y:y+9}:side===1?{x:x+BS-9,y:y+m}:side===2?{x:x+m,y:y+BS-9}:{x:x+9,y:y+m}};
const blk=(i,j)=>blocks[j*NBX+i];
// buildings: footprint x,y,w,h; wh = wall height shown on the south face
const bld=(b,x,y,w,h,o)=>{const s=Object.assign({x,y,w,h,wh:12,roof:RP(ROOF),wall:RP(WALLC),sh:RP(SHUT),k:"house",seed:R()},o);b.bl.push(s);return addS(b,s)};
for(let bj=0;bj<NBY;bj++)for(let bi=0;bi<NBX;bi++){const x=(bi*BK+1)*T,y=(bj*BK+1)*T,d=district(bi,bj);let t=TYPES[bi+","+bj];
  if(!t)t=d==="hills"?"villas":d==="down"?"towers":d==="ind"?"yard":d==="port"?"docks":d==="beach"?"beach":"houses";
  const b={bi,bj,x,y,t,d,bl:[],tr:[],dec:[]};blocks.push(b);const ix=x+26,iy=y+26,is=BS-52;
  for(const[lx,ly]of[[x+6,y+6],[x+BS-6,y+6],[x+6,y+BS-6],[x+BS-6,y+BS-6],[x+BS/2,y+6],[x+BS/2,y+BS-6],[x+6,y+BS/2],[x+BS-6,y+BS/2]])if(d!=="beach"||ly<y+20)LAMPS.push({x:lx,y:ly,d});
  if(t==="houses"){const sp=Math.floor(R()*4),g=16;let rs=[];
    if(sp===0){const h=(is-g)/2;rs=[[ix,iy,h,h],[ix+h+g,iy,h,h],[ix,iy+h+g,h,h],[ix+h+g,iy+h+g,h,h]]}
    else if(sp===1){const h=(is-g)/2;rs=[[ix,iy,is,h],[ix,iy+h+g,is,h]]}else if(sp===2){const h=(is-g)/2;rs=[[ix,iy,h,is],[ix+h+g,iy,h,is]]}
    else{const a=is*.58;rs=[[ix,iy,a,is],[ix+a+g,iy,is-a-g,(is-g)/2],[ix+a+g,iy+(is-g)/2+g,is-a-g,(is-g)/2]]}
    rs.forEach(([a,c,w,h])=>bld(b,a,c,w,h,{ch:R(),ter:R()<.3,ac:R()<.5,sol:R()<.2,bal:R()<.6}));
    const side=Math.floor(R()*4);SHOPS.push({...door(b,side),n:SHOPN[SHOPS.length%SHOPN.length],b,side});if(R()<.5){const s2=(side+2)%4;SHOPS.push({...door(b,s2,.3+R()*.4),n:SHOPN[(SHOPS.length+7)%SHOPN.length],b,side:s2})}}
  else if(t==="villas"){const two=R()<.6;const rs=two?[[ix+10,iy+14,is*.42,is*.4],[ix+is*.52,iy+is*.5,is*.44,is*.4]]:[[ix+is*.2,iy+is*.15,is*.6,is*.45]];
    rs.forEach(([a,c,w,h])=>bld(b,a,c,w,h,{k:"villa",wh:14,roof:RP(["#a8472f","#b8553a","#9e3b2a"]),wall:"#f3e6c8"}));
    b.dec.push({pool:1,x:two?ix+is*.55:ix+is*.25,y:two?iy+20:iy+is*.68,w:two?is*.38:is*.5,h:two?is*.3:is*.2});
    for(let k=0;k<6;k++){const s={x:ix+20+R()*(is-40),y:iy+20+R()*(is-40),r:11+R()*7,c:1,tree:1,cyp:R()<.5};if(b.bl.some(q=>s.x>q.x-14&&s.x<q.x+q.w+14&&s.y>q.y-14&&s.y<q.y+q.h+14))continue;if(b.dec.some(q=>q.pool&&s.x>q.x-14&&s.x<q.x+q.w+14&&s.y>q.y-14&&s.y<q.y+q.h+14))continue;b.tr.push(addS(b,s))}}
  else if(t==="towers"){const sp=Math.floor(R()*3);const rs=sp===0?[[ix+8,iy+8,is-16,is-16]]:sp===1?[[ix,iy,is*.48,is],[ix+is*.56,iy,is*.44,is*.6]]:[[ix,iy,is,is*.46],[ix,iy+is*.56,is*.6,is*.44]];
    rs.forEach(([a,c,w,h])=>bld(b,a,c,w,h,{k:"tower",wh:26,roof:RP(["#6f7680","#5f666e","#7c838c","#4f565e"]),wall:RP(["#c9cfd6","#b8c4cf","#d8d2c4","#a9b6c2"]),heli:R()<.25,glass:R()<.5}));
    if(sp>0)b.dec.push({plaza:1,x:sp===1?ix+is*.56:ix+is*.6+8,y:sp===1?iy+is*.66:iy+is*.56,w:sp===1?is*.44:is*.4-8,h:sp===1?is*.34:is*.44})}
  else if(t==="yard"){bld(b,ix+8,iy+8,is*.62,is*.5,{k:"shed",wh:16,roof:RP(["#7a8086","#8a7a66","#6d7a6a"]),wall:"#b8b2a4"});
    for(let k=0;k<3;k++)bld(b,ix+is*.72,iy+10+k*60,is*.24,46,{k:"cont",wh:8,roof:RP(["#c9252b","#2f6fc0","#1d7a4b","#e8a33d"]),wall:"#555"});
    b.dec.push({pal:1,x:ix+20,y:iy+is*.66,w:is*.5,h:is*.28})}
  else if(t==="docks"){for(let k=0;k<4;k++){const cx=ix+10+(k%2)*is*.52,cy=iy+12+Math.floor(k/2)*is*.5;bld(b,cx,cy,is*.4,is*.16,{k:"cont",wh:9,roof:RP(["#c9252b","#2f6fc0","#1d7a4b","#e8a33d","#8a3fc0"]),wall:"#555"});if(R()<.7)bld(b,cx,cy+is*.18,is*.4,is*.16,{k:"cont",wh:9,roof:RP(["#c9252b","#2f6fc0","#1d7a4b","#e8a33d"]),wall:"#555"})}
    b.dec.push({crane:1,x:ix+is*.5,y:iy+is*.5,a:R()*TAU})}
  else if(t==="beach"){for(let k=0;k<5;k++){const s={x:ix+20+R()*(is-40),y:iy+20+R()*(is-40),r:9,c:1,palm:1,a:R()*TAU};b.tr.push(addS(b,s));PALMS.push(s)}
    for(let k=0;k<9;k++)b.dec.push({um:1,x:ix+20+R()*(is-40),y:iy+20+R()*(is-40),col:RP(["#c9252b","#2f6fc0","#e8a33d","#1d7a4b","#f06fa0"])});b.dec.push({tower:1,x:ix+is*.5,y:iy+is*.5})}
  else if(t==="piazza"){const f={x:x+BS/2,y:y+BS/2,r:38,c:1,fount:1};b.dec.push(f);addS(b,f);for(let k=0;k<4;k++){const a=k*Math.PI/2+.78;b.dec.push({um:1,x:x+BS/2+Math.cos(a)*110,y:y+BS/2+Math.sin(a)*110,col:k%2?"#c9252b":"#1d7a4b"})}
    SHOPS.push({...door(b,0),n:["Café on the piazza","Caffè in piazza"],b,side:0});SHOPS.push({...door(b,2),n:["Gelato cart","Carretto dei gelati"],b,side:2})}
  else if(t==="park"){for(let k=0;k<10;k++){const tx=ix+30+R()*(is-60),ty=iy+30+R()*(is-60);if(hyp(tx-(x+BS/2),ty-(y+BS/2))<40)continue;b.tr.push(addS(b,{x:tx,y:ty,r:13+R()*8,c:1,tree:1,cyp:R()<.25}))}}
  else if(t==="villa"){bld(b,ix+60,iy+40,is-120,is-150,{k:"villa",wh:16,roof:"#9e3b2a",wall:"#f3e6c8",don:1});b.dec.push({pool:1,x:ix+20,y:iy+is-80,w:70,h:44});for(let k=0;k<5;k++)b.tr.push(addS(b,{x:ix+is-30,y:iy+30+k*52,r:10,c:1,tree:1,cyp:1}))}
  else if(t==="bank")bld(b,ix+20,iy+20,is-40,is-40,{k:"bank",wh:22,roof:"#d8d2c4",wall:"#f4f1ea"});
  else if(t==="court")bld(b,ix+24,iy+30,is-48,is-60,{k:"court",wh:22,roof:"#cfc6b2",wall:"#eee6d4"});
  else if(t==="casino")bld(b,ix+14,iy+14,is-28,is-70,{k:"casino",wh:24,roof:"#3a1a4a",wall:"#d4b36a"});
  else if(t==="club")bld(b,ix+18,iy+18,is-36,is-80,{k:"club",wh:22,roof:"#1d1d2a",wall:"#2a2a40"});
  else if(t==="wash"){bld(b,ix+40,iy+60,is-80,is*.38,{k:"wash",wh:14,roof:"#2f6fc0",wall:"#e8eef6"})}
  else if(t==="rossi"){bld(b,ix+14,iy+14,is*.55,is*.45,{k:"shed",wh:16,roof:"#3a3a3a",wall:"#8a8378"});bld(b,ix+is*.66,iy+14,is*.3,is*.3,{k:"house",wh:12,roof:"#5a2a20",wall:"#c9b8a0"});b.dec.push({fence:1})}
  else if(t==="army"){[[ix+10,iy+20,90,60],[ix+10,iy+110,90,60],[ix+is-100,iy+20,90,60]].forEach(([a,c,w,h])=>bld(b,a,c,w,h,{k:"tent",wh:6,roof:"#5d6b3a",wall:"#7d8a5a"}))}
  else if(t==="garage")bld(b,ix+20,iy+60,is-40,is-100,{k:"garage",wh:16,roof:"#6d7378",wall:"#c9ccd0"})}
// named places: doors you can walk or drive into
const P0=(id,b,side,k,o)=>LOC[id]=Object.assign({id,...door(b,side,k)},o);
const VILLA=P0("villa",blk(10,1),2,.5,{n:["The Don's villa","La villa del Don"],ic:"🎩",col:"#f0c040"});
const BANK=P0("bank",blk(6,3),2,.5,{n:["Banca Centrale","Banca Centrale"]});P0("bankb",blk(6,3),0,.5,{n:["The bank's back door","Il retro della banca"]});P0("bankc",blk(6,3),1,.5,{n:["The bank's loading bay","La rampa della banca"]});
const SAFE=P0("safe",blk(3,2),1,.5,{n:["Your safehouse","Il tuo rifugio"],ic:"🏠",col:"#ffffff"});
const GARAGES=[blk(3,4),blk(8,3),blk(4,1)].map((b,i)=>P0("gar"+i,b,0,.5,{n:["Body shop","Carrozzeria"],ic:"🔧",col:"#58b4cf"}));
P0("tailor",blk(4,2),2,.5,{n:["Sartoria Bellini (clothes)","Sartoria Bellini (vestiti)"],ic:"👔",col:"#c58aff"});
P0("casino",blk(4,5),0,.5,{n:["Casinò","Casinò"],ic:"🎰",col:"#c58aff"});
P0("court",blk(7,2),2,.5,{n:["The courthouse","Il tribunale"]});P0("taxi",blk(6,2),2,.5,{n:["Taxi rank","Posteggio taxi"]});P0("show",blk(5,2),1,.5,{n:["Car showroom","Concessionario"]});
P0("bakery",blk(2,0),2,.5,{n:["Panificio Russo","Panificio Russo"]});P0("dock",blk(5,7),2,.5,{n:["Pier 3","Molo 3"]});P0("wareh",blk(1,4),1,.5,{n:["The family warehouse","Il magazzino di famiglia"]});
P0("rossi",blk(3,7),0,.5,{n:["The Rossi yard","Il deposito dei Rossi"]});P0("piaz",blk(2,1),2,.5,{n:["Piazza Garibaldi","Piazza Garibaldi"]});
LOC.boat={id:"boat",x:nodeP(7,NBY).x+120,y:nodeP(7,NBY).y,n:["The getaway boat","Il motoscafo"]};
const ARMY=P0("army",blk(0,6),2,.5,{n:["Army depot","Caserma"]}),TANKSPOT={x:blk(0,6).x+BS/2+40,y:blk(0,6).y+BS/2+40},AIRSTRIP=P0("air",blk(0,6),1,.55,{n:["Airstrip","Pista"]}),JETSPOT={x:blk(0,6).x+BS-95,y:blk(0,6).y+BS/2+60};
// properties: buy once, they earn Duecks every minute, even while you're away (up to 8 hours)
const PROPS=[{id:"pizz",b:blk(1,0),side:2,n:["Pizzeria da Dueck","Pizzeria da Dueck"],cost:[20000,800],rate:3},{id:"wash",b:blk(2,5),side:0,n:["Lavaggio Lampo car wash","Autolavaggio Lampo"],cost:[60000,2000],rate:6},
  {id:"fish",b:blk(6,7),side:0,n:["Fish market stall","Banco al mercato del pesce"],cost:[150000,4500],rate:10},{id:"bar",b:blk(10,6),side:0,n:["Bagni Dueck beach bar","Chiosco Bagni Dueck"],cost:[400000,10000],rate:16},
  {id:"club",b:blk(7,4),side:2,n:["Nightclub Luna","Discoteca Luna"],cost:[1500000,30000],rate:26}];
PROPS.forEach(p=>Object.assign(p,door(p.b,p.side),{ic:"💰",col:"#5fd37a"}));
const DOORS=[VILLA,SAFE,...GARAGES,LOC.tailor,LOC.casino,...PROPS];
// golden cannoli hidden around the island
for(let k=0;CANNOLI.length<30&&k<500;k++){const b=RP(blocks);let p;const e=Math.floor(R()*4),f=.15+R()*.7;
  if(b.t==="park"||b.t==="beach"){p={x:b.x+40+R()*(BS-80),y:b.y+40+R()*(BS-80)};if(b.tr.some(s=>hyp(s.x-p.x,s.y-p.y)<s.r+16))continue}
  else p=e===0?{x:b.x+f*BS,y:b.y+12}:e===1?{x:b.x+BS-12,y:b.y+f*BS}:e===2?{x:b.x+f*BS,y:b.y+BS-12}:{x:b.x+12,y:b.y+f*BS};
  if(CANNOLI.some(c=>hyp(c.x-p.x,c.y-p.y)<500))continue;CANNOLI.push(p)}
// ---------- vehicles ----------
const VT={compact:{max:330,acc:430,grip:7,len:34,wid:19,hp:80},sedan:{max:410,acc:540,grip:8,len:40,wid:20,hp:100},sports:{max:530,acc:740,grip:9.5,len:40,wid:20,hp:85},
  van:{max:320,acc:380,grip:7,len:48,wid:23,hp:150},taxi:{max:420,acc:560,grip:8,len:40,wid:20,hp:100},pol:{max:480,acc:620,grip:9,len:42,wid:21,hp:130},limo:{max:560,acc:660,grip:9.5,len:52,wid:21,hp:140}};
const CARS=[{n:["Nonna's little car","La macchinina della nonna"],vt:"compact",c:"#e8c547",cost:[0,0]},{n:["The family sedan","La berlina di famiglia"],vt:"sedan",c:"#3f6e9e",cost:[2500,150]},
  {n:["The sports coupé","Il coupé sportivo"],vt:"sports",c:"#c9252b",cost:[40000,1500]},{n:["The Don's limousine","La limousine del Don"],vt:"limo",c:"#1c1c1e",cost:[500000,12000]}];
const PAINT=["#c9252b","#1c1c1e","#f0f0ea","#2f6fc0","#1d7a4b","#e8c547","#e86a1f","#8a3fc0","#7a8590","#d4951a"],WHEELS=[["Steel","Acciaio","#444"],["Chrome","Cromo","#d8dde2"],["Gold","Oro","#e2b13a"]];
const ENG=[1,1.08,1.16,1.25],ARM=[1,1.4,1.9,2.6];
const TANK={n:["The army tank","Il carro armato"],c:"#5f6b3a",max:230,acc:330,grip:14,len:54,wid:32},JET={n:["The attack jet","Il caccia"],c:"#7d8790",max:640,acc:300,grip:20,len:56,wid:46};
const RANKS=[[["Associate","Associato"],0],[["Soldier","Soldato"],5],[["Capo","Capo"],15],[["Underboss","Sottocapo"],35],[["Don","Don"],70]];
// the tailor: what you wear on foot
const FIT={s:{n:["Shirt","Camicia"],o:[["White","Bianca","#f0f0ea",0],["Red","Rossa","#c9252b",300],["Sky blue","Azzurra","#7fb8e8",300],["Hawaiian","Hawaiana","#f0a030",1200],["Black","Nera","#222",600]]},
  j:{n:["Jacket","Giacca"],o:[["None","Nessuna",null,0],["Leather","Pelle","#3a2418",2000],["Black suit","Completo nero","#1c1c22",5000],["White suit","Completo bianco","#ece6d8",12000],["Gold suit","Completo oro","#d4a72c",60000]]},
  h:{n:["Hat","Cappello"],o:[["None","Nessuno",null,0],["Flat cap","Coppola","#5a4632",800],["Fedora","Borsalino","#2a2a2e",3000],["Chef's hat","Cappello da chef","#ffffff",1500],["Crown","Corona","#f0c040",100000]]},
  g:{n:["Glasses","Occhiali"],o:[["None","Nessuno",null,0],["Sunglasses","Occhiali da sole","#111",1000],["Gold aviators","Aviator d'oro","#d4a72c",8000]]}};
// ---------- save ----------
const mfS=()=>{if(!S.mafia||typeof S.mafia!=="object"||Array.isArray(S.mafia))S.mafia={};const m=S.mafia;
  for(const k of["jobs","earned","rep","best","st","miss","heist","coll"])if(typeof m[k]!=="number"||!isFinite(m[k]))m[k]=0;
  if(typeof m.tod!=="number"||!isFinite(m.tod))m.tod=17*60;m.tod=((m.tod%1440)+1440)%1440;m.st=cl(m.st|0,0,MIS.length);m.car=cl(m.car|0,0,CARS.length-1);
  if(!Array.isArray(m.own))m.own=[];m.own=[...new Set(m.own.filter(i=>Number.isInteger(i)&&i>=0&&i<CARS.length))];if(!m.own.length)for(let i=0;i<=m.car;i++)m.own.push(i);if(!m.own.includes(0))m.own.unshift(0);if(!m.own.includes(m.car))m.car=0;
  if(!m.mods||typeof m.mods!=="object"||Array.isArray(m.mods))m.mods={};for(const k of Object.keys(m.mods)){const q=m.mods[k];if(!q||typeof q!=="object"){delete m.mods[k];continue}q.p=cl(q.p|0,-1,PAINT.length-1);q.w=cl(q.w|0,0,WHEELS.length-1);q.e=cl(q.e|0,0,ENG.length-1);q.a=cl(q.a|0,0,ARM.length-1)}
  if(!m.pr||typeof m.pr!=="object"||Array.isArray(m.pr))m.pr={};for(const k of Object.keys(m.pr)){if(!PROPS.some(p=>p.id===k)||!m.pr[k]||!isFinite(+m.pr[k].t))delete m.pr[k]}
  if(!m.fit||typeof m.fit!=="object"||Array.isArray(m.fit))m.fit={};for(const k in FIT)m.fit[k]=cl(m.fit[k]|0,0,FIT[k].o.length-1);
  if(!Array.isArray(m.fown))m.fown=[];m.fown=m.fown.filter(x=>typeof x==="string");if(!Array.isArray(m.cn))m.cn=[];m.cn=[...new Set(m.cn.filter(i=>Number.isInteger(i)&&i>=0&&i<CANNOLI.length))];return m};
const mods=i=>{const m=mfS();return m.mods[i]||(m.mods[i]={p:-1,w:0,e:0,a:0})};
const rankI=()=>{const r=mfS().rep;let k=0;RANKS.forEach(([,v],i)=>{if(r>=v)k=i});return k};
const owns=(k,i)=>!FIT[k].o[i][3]||mfS().fown.includes(k+i);
// ---------- state ----------
let open=false,raf=0,lastF=0,t=0,P=null,man=null,onFoot=true,cars=[],peds=[],runners=[],skids=[],fx=[],parts=[],scorch=[],shells=[],jets=[],bombs=[],heli=null;
let job=null,mis=null,wanted=0,lostT=0,bustT=0,hitCD=0,sirenT=0,callT=0,rbT=0,jetT=8,fiveT=0,shake=0,fireCD=0,tankHome=true,jetHome=true,offers=null,tod=1020,wx={rain:0,want:0,t:90},drops=[];
let cam={x:0,y:0,z:1},lay={W:0,H:0,dpr:1},msgT=0,uiT=0,keys={},sess={jobs:0,earned:0},bigMap=false,lastDist="",talkQ=null,downT=0;
const cv=$("mfcv");
const statsOf=c=>{if(c.tank)return TANK;if(c.jet)return JET;const v=VT[c.vt]||VT.sedan;if(c.own===undefined)return v;const q=mods(c.own);return{...v,max:v.max*ENG[q.e],acc:v.acc*ENG[q.e],hp:v.hp*ARM[q.a]}};
const CIVC=["#d9534a","#e8a33d","#f1d27a","#7fb3a8","#c9b7a0","#5d7fa8","#f0f0ea","#7a9a4a","#a3452c","#8a6fb0","#3a3a40","#9aa3ab"];
function mkCar(kind,vt,x,y,a,o={}){const v=VT[vt]||VT.sedan;const c=Object.assign({kind,vt,x,y,a,vx:0,vy:0,len:v.len,wid:v.wid,hp:v.hp,col:vt==="taxi"?"#f2c230":vt==="pol"?"#1d2c5a":vt==="limo"?"#1c1c1e":vt==="van"?pick(["#f0f0ea","#d9d4c4","#c9252b","#2f6fc0"]):pick(CIVC),
  sp:rr(120,175),stuck:0,unst:0,driver:kind==="civ"||kind==="pol"},o);c.r=(c.len+c.wid)/4;return c}
function myCar(x,y,a){const m=mfS(),i=m.car,C=CARS[i],q=mods(i);const c=mkCar("me",C.vt,x,y,a,{own:i,col:q.p>=0?PAINT[q.p]:C.c,wheel:WHEELS[q.w][2],driver:false});c.hp=statsOf(c).hp;return c}
const randVT=()=>{const r=Math.random();return r<.3?"compact":r<.64?"sedan":r<.76?"van":r<.88?"taxi":r<.97?"sports":"limo"};
function spawnOnRoad(far,ref){ref=ref||me();for(let k=0;k<40;k++){const i=Math.floor(Math.random()*(NBX+1)),j=Math.floor(Math.random()*(NBY+1)),d=Math.floor(Math.random()*4),ni=i+DIRS[d][0],nj=j+DIRS[d][1];if(ni<0||nj<0||ni>NBX||nj>NBY)continue;
  const a=nodeP(i,j),b=nodeP(ni,nj),f=rr(.2,.8),rg=[-DIRS[d][1],DIRS[d][0]],x=a.x+(b.x-a.x)*f+rg[0]*LANE,y=a.y+(b.y-a.y)*f+rg[1]*LANE;
  if(ref&&far&&(hyp(x-ref.x,y-ref.y)<far[0]||hyp(x-ref.x,y-ref.y)>far[1]))continue;return{x,y,a:Math.atan2(DIRS[d][1],DIRS[d][0]),ti:ni,tj:nj,dir:d}}return null}
// a spot on the road just outside a door, for parked mission cars
function curbOf(p){const n={x:p.x,y:p.y};const bi=Math.floor(p.x/(BK*T)),bj=Math.floor(p.y/(BK*T)),b=blk(cl(bi,0,NBX-1),cl(bj,0,NBY-1));
  if(!b)return{x:p.x,y:p.y,a:0};if(p.y<b.y+20)return{x:p.x,y:b.y-T/2+LANE*.2,a:0};if(p.y>b.y+BS-20)return{x:p.x,y:b.y+BS+T/2-LANE*.2,a:Math.PI};if(p.x<b.x+20)return{x:b.x-T/2,y:p.y,a:-Math.PI/2};return{x:b.x+BS+T/2,y:p.y,a:Math.PI/2}}
const me=()=>onFoot?man:P;
function reset(){const m=mfS();tod=m.tod;onFoot=true;man={x:SAFE.x+30,y:SAFE.y,a:0,vx:0,vy:0,r:7,walk:0,down:0};const cb=curbOf(SAFE);P=null;
  cars=[];const mine=myCar(cb.x,cb.y+30,Math.PI/2);mine.kind="park";mine.mine=1;cars.push(mine);
  for(let k=0;k<(PERF?18:30);k++){const s=spawnOnRoad([300,2200]);if(s){const vt=randVT();cars.push(mkCar("civ",vt,s.x,s.y,s.a,{ti:s.ti,tj:s.tj,dir:s.dir}))}}
  peds=[];for(let k=0;k<(PERF?30:60);k++){const b=blocks[Math.floor(Math.random()*blocks.length)];peds.push(mkPed(b))}
  wanted=0;skids=[];fx=[];runners=[];heli=null;cam.x=man.x;cam.y=man.y;cam.z=1.6}
function mkPed(b){return{b,p:Math.random()*BS*4,s:rr(18,34)*(Math.random()<.5?-1:1),ox:0,oy:0,vx:0,vy:0,c:pick(["#c9252b","#2f6fc0","#1d7a4b","#e8a33d","#8a3fc0","#333","#f0f0ea","#e86aa0","#7a5a3a"]),hair:pick(["#2a1a10","#5a3a1a","#c9a050","#888","#111"]),pan:0,um:pick(["#c9252b","#2f6fc0","#222","#e8a33d"])}}
// ---------- physics ----------
function collideWorld(o){let hit=0;const r=o.r;
  if(o.x<r){o.x=r;if(o.vx<0){hit=Math.max(hit,-o.vx);o.vx*=-.3}}if(o.y<r){o.y=r;if(o.vy<0){hit=Math.max(hit,-o.vy);o.vy*=-.3}}
  if(o.x>MW-r){o.x=MW-r;if(o.vx>0){hit=Math.max(hit,o.vx);o.vx*=-.3}}if(o.y>MH-r){o.y=MH-r;if(o.vy>0){hit=Math.max(hit,o.vy);o.vy*=-.3}}
  const bi=Math.floor(o.x/(BK*T)),bj=Math.floor(o.y/(BK*T));
  for(let j=bj-1;j<=bj+1;j++)for(let i=bi-1;i<=bi+1;i++){if(i<0||j<0||i>=NBX||j>=NBY)continue;for(const s of bucket[j*NBX+i]){
    if(s.c){const dx=o.x-s.x,dy=o.y-s.y,d=hyp(dx,dy),sr=s.palm?6:s.r*.6+(s.fount?s.r*.4:0);if(d>=sr+r||d===0)continue;const nx=dx/d,ny=dy/d;o.x=s.x+nx*(sr+r);o.y=s.y+ny*(sr+r);const vn=o.vx*nx+o.vy*ny;if(vn<0){hit=Math.max(hit,-vn);o.vx-=1.35*vn*nx;o.vy-=1.35*vn*ny}continue}
    let px=cl(o.x,s.x,s.x+s.w),py=cl(o.y,s.y,s.y+s.h),dx=o.x-px,dy=o.y-py,d=hyp(dx,dy);if(d>=r)continue;let nx,ny;
    if(d===0){const l=o.x-s.x,rt=s.x+s.w-o.x,tp=o.y-s.y,bt=s.y+s.h-o.y,m=Math.min(l,rt,tp,bt);[nx,ny]=m===l?[-1,0]:m===rt?[1,0]:m===tp?[0,-1]:[0,1];px=m===l?s.x:m===rt?s.x+s.w:o.x;py=m===tp?s.y:m===bt?s.y+s.h:o.y}else{nx=dx/d;ny=dy/d}
    o.x=px+nx*r;o.y=py+ny*r;const vn=o.vx*nx+o.vy*ny;if(vn<0){hit=Math.max(hit,-vn);o.vx-=1.35*vn*nx;o.vy-=1.35*vn*ny}}}
  return hit}
const massOf=o=>o.tank||o.kind==="tank"?7:o.vt==="van"||o.vt==="limo"?1.8:o.kind==="pol"?1.6:o.kind==="me"?1.3:1;
function collideCars(all){for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){const a=all[i],b=all[j],dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)>50||Math.abs(dy)>50)continue;const d=hyp(dx,dy),m=a.r+b.r;if(d>=m||d===0)continue;
  const nx=dx/d,ny=dy/d,ov=(m-d)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;const rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv>=0)continue;
  const ma=massOf(a),mb=massOf(b),jj=-1.4*rv/(1/ma+1/mb);a.vx-=jj*nx/ma;a.vy-=jj*ny/ma;b.vx+=jj*nx/mb;b.vy+=jj*ny/mb;
  if(a.kind==="me"||b.kind==="me"){const o=a.kind==="me"?b:a;crash(o,-rv)}else if(-rv>120){SFX.hiss(.08,700,1,.04);for(const c of[a,b])damage(c,(-rv-120)*.08)}}}
function damage(c,v){if(!(v>0)||c.burnt!==undefined||c.wreck>0||c.tank||c.kind==="tank"||c.jet)return;c.hp-=v;if(c.hp<=0){if(c===P){if(!(P.fire>0)){P.fire=4;msg(L("Your car is on fire! Get out (E)!","L'auto va a fuoco! Scendi (E)!"),3)}}else{c.wreck=rr(.8,1.6);if(c.kind==="riv"||c.kind==="att")fxT(c.x,c.y-20,L("Wrecked!","Distrutta!"),"#ffb347")}}}
function crash(o,v){if(v<60)return;const dmg=(v-90)*.09;if(P&&dmg>0){damage(P,dmg/(statsOf(P).hp/100));if(mis&&mis.pass)mis.mood=Math.max(0,mis.mood-dmg*.9)}if(o.kind)damage(o,dmg*1.2);
  SFX.hiss(.14,500+Math.random()*300,1,Math.min(.14,v/1600));SFX.tone(110,.08,"sine",Math.min(.1,v/2500));if(v>160&&o.kind==="civ")fxT(o.x,o.y-20,pick(["Hey!","Mamma mia!","Ma dai!","Oh!","Ma sei pazzo?!"]),"#fff");
  if(o.kind==="pol"&&hitCD<=0){hitCD=2;addWanted(1,L("You hit a police car!","Hai colpito la polizia!"))}
  else if(o.kind==="civ"&&v>230&&cops().some(c=>near(c,me())<520)&&hitCD<=0){hitCD=2;addWanted(1,L("The police saw that.","La polizia ha visto tutto."))}}
function drive(c,dt,thr,steer,hand,C){const fx=Math.cos(c.a),fy=Math.sin(c.a),rx=-fy,ry=fx;let vf=c.vx*fx+c.vy*fy,vs=c.vx*rx+c.vy*ry;const grip=C.grip*(wx.rain>.3?.72:1);
  if(thr>0)vf+=C.acc*thr*dt*(vf<0?2:1);else if(thr<0)vf+=(vf>20?-C.acc*1.6:-C.acc*.6)*-thr*dt;else vf*=1-Math.min(1,.9*dt);
  vf=cl(vf,-C.max*.35,C.max);if(hand)vf*=1-1.2*dt;
  const sf=Math.min(1,Math.abs(vf)/110)*Math.sign(vf||1);c.a+=steer*(hand?3.4:2.7)*sf*dt*(1-Math.min(.35,Math.abs(vf)/C.max*.35));
  vs*=Math.exp(-(hand?1.4:grip)*dt);const nfx=Math.cos(c.a),nfy=Math.sin(c.a);c.vx=nfx*vf+(-nfy)*vs;c.vy=nfy*vf+nfx*vs;c.slide=Math.abs(vs)}
function walk(dt){const ax=(keys.rt?1:0)-(keys.lt?1:0),ay=(keys.dn?1:0)-(keys.up?1:0),run=!!keys.hb||!!keys.run,l=hyp(ax,ay),sp=run?200:110,k=Math.min(1,dt*10);
  if(man.down>0){man.down-=dt;man.vx*=1-k;man.vy*=1-k}else if(l&&!talkOpen()){man.vx+=(ax/l*sp-man.vx)*k;man.vy+=(ay/l*sp-man.vy)*k;man.a=Math.atan2(ay,ax);man.walk+=dt*(run?15:10)}else{man.vx*=1-k;man.vy*=1-k}
  man.x+=man.vx*dt;man.y+=man.vy*dt;collideWorld(man);
  for(const c of cars){const d=near(c,man),v=hyp(c.vx,c.vy);if(d<c.r+man.r&&d>0){const nx=(man.x-c.x)/d,ny=(man.y-c.y)/d;man.x=c.x+nx*(c.r+man.r);man.y=c.y+ny*(c.r+man.r);if(v>140&&man.down<=0){man.down=1;man.vx=nx*v*.8;man.vy=ny*v*.8;fxT(man.x,man.y-16,L("Ouch!","Ahia!"),"#fff");SFX.hiss(.1,600,1,.1)}}}}
// AI: follow the road grid, lane-keeping, pick a turn at each crossing
function nextDir(c,goal){const opts=[];for(let d=0;d<4;d++){const ni=c.ti+DIRS[d][0],nj=c.tj+DIRS[d][1];if(ni<0||nj<0||ni>NBX||nj>NBY)continue;if(!goal&&d===(c.dir+2)%4)continue;opts.push(d)}
  if(!opts.length)return(c.dir+2)%4;if(goal){const away=c.flee;let best=opts[0],bd=away?-1e9:1e9;for(const d of opts){const n=nodeP(c.ti+DIRS[d][0],c.tj+DIRS[d][1]),dd=hyp(n.x-goal.x,n.y-goal.y)+(d===(c.dir+2)%4?(away?-300:200):0)+(away?Math.random()*250:0);if(away?dd>bd:dd<bd){bd=dd;best=d}}return best}
  return opts[Math.floor(Math.random()*opts.length)]}
function closestNode(o){let best={i:0,j:0},bd=1e9;for(let i=0;i<=NBX;i++)for(let j=0;j<=NBY;j++){const n=nodeP(i,j),d=hyp(n.x-o.x,n.y-o.y);if(d<bd){bd=d;best={i,j}}}return best}
function aiStep(c,dt,maxSp,goal,direct){let tx,ty;if(c.ti===undefined){const n=closestNode(c);c.ti=n.i;c.tj=n.j;c.dir=0}
  if(direct&&goal){tx=goal.x;ty=goal.y}else{const n=nodeP(c.ti,c.tj),d=DIRS[c.dir],rg=[-d[1],d[0]];tx=n.x+rg[0]*LANE;ty=n.y+rg[1]*LANE;
    if(hyp(tx-c.x,ty-c.y)<26){const nd=nextDir(c,goal);c.dir=nd;c.ti+=DIRS[nd][0];c.tj+=DIRS[nd][1];const n2=nodeP(c.ti,c.tj),d2=DIRS[nd],r2=[-d2[1],d2[0]];tx=n2.x+r2[0]*LANE;ty=n2.y+r2[1]*LANE}}
  const want=Math.atan2(ty-c.y,tx-c.x);let da=((want-c.a+Math.PI*3)%TAU)-Math.PI;let sp=maxSp*(Math.abs(da)>.6?.55:1);
  if(c.kind==="civ"){const fx=Math.cos(c.a),fy=Math.sin(c.a),o2=me();for(const o of[o2,...cars]){if(o===c||!o)continue;const dx=o.x-c.x,dy=o.y-c.y,ah=dx*fx+dy*fy,s2=Math.abs(-dx*fy+dy*fx);if(ah>0&&ah<62&&s2<18){sp=Math.min(sp,ah<34?0:60);if(o===P&&ah<50&&Math.random()<dt*.5)SFX.tone(380,.18,"square",.02)}}}
  if(c.unst>0){c.unst-=dt;const fx=Math.cos(c.a),fy=Math.sin(c.a);c.vx+=(-fx*120-c.vx)*Math.min(1,dt*4);c.vy+=(-fy*120-c.vy)*Math.min(1,dt*4);return}
  c.a+=cl(da,-1,1)*Math.min(1,dt*4.5);const fx=Math.cos(c.a),fy=Math.sin(c.a);c.vx+=(fx*sp-c.vx)*Math.min(1,dt*2.5);c.vy+=(fy*sp-c.vy)*Math.min(1,dt*2.5);
  if(sp>60&&hyp(c.vx,c.vy)<25){c.stuck+=dt;if(c.stuck>1.3){c.stuck=0;c.unst=.7}}else c.stuck=0}
const cops=()=>cars.filter(c=>c.kind==="pol"&&!(c.wreck>0)&&c.burnt===undefined&&c.driver);
const heliSees=()=>heli&&near(heli,me())<170;
function addWanted(n,why){const w=Math.min(5,wanted+n);if(w>wanted){wanted=w;lostT=0;SFX.tone(700,.12,"square",.04);SFX.tone(950,.12,"square",.04,.13);if(why)msg(why+" "+"★".repeat(wanted),2.5)}}
// ---------- getting in and out ----------
function nearestCar(){let best=null,bd=46;for(const c of cars){if(c.wreck>0||c.burnt!==undefined||c.kind==="tank")continue;const d=near(c,man)-c.len*.3;if(d<bd){bd=d;best=c}}return best}
function enterCar(c){cars=cars.filter(x=>x!==c);const seen=cops().some(q=>near(q,c)<420);
  if(c.driver&&c.kind!=="pol"){const a=c.a+Math.PI/2;runners.push({x:c.x+Math.cos(a)*24,y:c.y+Math.sin(a)*24,vx:Math.cos(a)*170,vy:Math.sin(a)*170,t:5,c:pick(["#c9252b","#2f6fc0","#e8a33d","#333"])});fxT(c.x,c.y-24,pick([L("My car!","La mia macchina!"),L("Thief!","Ladro!"),L("Help! Police!","Aiuto! Polizia!")]),"#ffe9a0");SFX.hiss(.3,1500,1,.1);
    if(seen)addWanted(1,L("Carjacking, right in front of the police!","Furto d'auto, davanti alla polizia!"));else if(!wanted&&Math.random()<.25)callT=4}
  if(c.kind==="pol"){c.driver=false;addWanted(2,L("You stole a police car!","Hai rubato un'auto della polizia!"))}
  c.kind="me";c.driver=false;c.vx*=.2;c.vy*=.2;P=c;onFoot=false;SFX.tone(240,.08,"square",.04);SFX.tone(160,.1,"square",.03,.1);radioOn();ui(true)}
function exitCar(){if(!P||P.jet)return;if(P.tank){fromTank();return}const a=P.a-Math.PI/2;man.x=P.x+Math.cos(a)*(P.wid/2+10);man.y=P.y+Math.sin(a)*(P.wid/2+10);man.vx=man.vy=0;man.down=0;collideWorld(man);
  P.kind="park";P.driver=false;if(P.own!==undefined)P.mine=1;cars.push(P);P=null;onFoot=true;SFX.tone(160,.1,"square",.03);radioOff();ui(true)}
function toTank(){const k=onFoot?man:P;if(P){P.kind="park";if(P.own!==undefined)P.mine=1;cars.push(P)}P=Object.assign(mkCar("me","van",k.x,k.y,P?P.a:-Math.PI/2),{tank:1,len:TANK.len,wid:TANK.wid,col:TANK.c,r:22,tur:0,armyLock:1,hp:999});onFoot=false;tankHome=false;addWanted(3,L("You stole a tank from the army!","Hai rubato un carro armato all'esercito!"));SFX.trumpet();ui(true)}
function fromTank(){man.x=P.x;man.y=P.y+50;onFoot=true;P=null;tankHome=true;man.armyLock=1;msg(L("Tank returned. Nobody saw anything.","Carro restituito. Nessuno ha visto niente."),2.5);SFX.chip();ui(true)}
function toJet(){const k=onFoot?man:P;if(P&&!P.tank){P.kind="park";if(P.own!==undefined)P.mine=1;cars.push(P)}if(P&&P.tank)tankHome=true;P=Object.assign(mkCar("me","van",k.x,k.y,-Math.PI/2),{jet:1,len:56,wid:46,col:JET.c,r:20,spd:300,jetLock:1,hp:999});onFoot=false;jetHome=false;addWanted(5,L("You took a fighter jet! The whole army is coming.","Hai preso un caccia! Arriva tutto l'esercito."));SFX.hiss(1.2,900,.4,.15);SFX.trumpet();ui(true)}
function fromJet(){man.x=P.x;man.y=P.y+70;onFoot=true;P=null;jetHome=true;man.jetLock=1;msg(L("Jet back on the airstrip. What jet?","Caccia di nuovo in pista. Quale caccia?"),2.5);SFX.chip();ui(true)}
// ---------- story missions ----------
// steps: car · go · wait · steal · deliver · heat · lose · chase · wreck · ambush · pickup · plan · say
const D=(who,en,it)=>[who,en,it];
const MIS=[
 {act:1,n:["Nonna's Cannoli","I cannoli della nonna"],pay:45,rep:3,talk:[D("Don Dueck","Ah, the new one. Sit. My mother wants cannoli from Panificio Russo. Only Russo. The others put lemon in, it's a disgrace.","Ah, il nuovo. Siediti. Mia madre vuole i cannoli del Panificio Russo. Solo Russo. Gli altri ci mettono il limone, una vergogna."),D("Don Dueck","You have no car? Then take one. Walk up to any car and press E. Nobody will mind. Much.","Non hai una macchina? Prendine una. Avvicinati a un'auto e premi E. Nessuno se la prenderà. Troppo.")],
  steps:[{t:"car"},{t:"go",to:"bakery"},{t:"wait",at:"bakery",sec:2.5,line:["Wrapping up the cannoli…","Incartano i cannoli…"]},{t:"go",to:"villa"}]},
 {act:1,n:["The Rossi Collector","L'esattore dei Rossi"],pay:70,rep:4,talk:[D("Don Dueck","The Rossi family is collecting money from OUR shops. On OUR street. Their man was seen near Piazza Garibaldi.","La famiglia Rossi riscuote soldi dai NOSTRI negozi. Nella NOSTRA strada. Il loro uomo è stato visto vicino a Piazza Garibaldi."),D("Don Dueck","Find his car and ram it until it stops. Then bring me the envelope.","Trova la sua macchina e speronala finché non si ferma. Poi portami la busta.")],
  steps:[{t:"car"},{t:"go",to:"piaz"},{t:"chase",vt:"sedan"},{t:"go",to:"drop"},{t:"go",to:"villa"}]},
 {act:1,n:["Hot Wheels","Ruote che scottano"],pay:100,rep:5,talk:[D("Don Dueck","Young Rossi just bought a brand new sports car. It's parked in their yard in the Industrial Zone.","Il giovane Rossi si è appena comprato un'auto sportiva nuova. È parcheggiata nel loro deposito nella zona industriale."),D("Don Dueck","Take it. The police will notice, so lose them, then bring it to our body shop in the Industrial Zone.","Prendila. La polizia se ne accorgerà: seminala, poi portala alla nostra carrozzeria nella zona industriale.")],
  steps:[{t:"steal",vt:"sports",at:"rossi",col:"#e86a1f"},{t:"heat",n:2},{t:"lose"},{t:"deliver",to:"gar0"}]},
 {act:2,n:["Fresh Fish","Pesce fresco"],pay:140,rep:6,talk:[D("Don Dueck","War, then. The Rossis started it. A boat brought us a crate of… fish. To Pier 3, at the port.","Guerra, allora. L'hanno cominciata i Rossi. Una barca ci ha portato una cassa di… pesce. Al Molo 3, al porto."),D("Don Dueck","Take it to our warehouse in the Industrial Zone. Expect company.","Portala al nostro magazzino nella zona industriale. Aspettati compagnia.")],
  steps:[{t:"car"},{t:"go",to:"dock"},{t:"wait",at:"dock",sec:3,line:["Loading the crate…","Caricano la cassa…"]},{t:"ambush",n:2},{t:"go",to:"wareh",time:100}]},
 {act:2,n:["The Judge","Il giudice"],pay:160,rep:6,talk:[D("Don Dueck","Judge Bianchi decides the Rossi case next week. He needs a lift to dinner. A comfortable lift.","Il giudice Bianchi decide il caso Rossi la settimana prossima. Ha bisogno di un passaggio per cena. Un passaggio comodo."),D("Don Dueck","Take a taxi from the rank downtown, pick him up at the courthouse and drive him here. Gently. If he gets scared, he gets out.","Prendi un taxi dal posteggio in centro, prendilo al tribunale e portalo qui. Con dolcezza. Se si spaventa, scende.")],
  steps:[{t:"steal",vt:"taxi",at:"taxi"},{t:"go",to:"court"},{t:"pickup",at:"court",sec:2},{t:"go",to:"villa",time:150}]},
 {act:2,n:["Rossi Trucks","I furgoni dei Rossi"],pay:220,rep:8,talk:[D("Don Dueck","Three Rossi vans are driving around the Industrial Zone. Their whole business is in those vans.","Tre furgoni dei Rossi girano per la zona industriale. Tutti i loro affari sono in quei furgoni."),D("Don Dueck","Wreck them. All three. I hear the army depot over there leaves its tank unlocked…","Distruggili. Tutti e tre. Ho sentito che la caserma lì vicino lascia il carro armato aperto…")],
  steps:[{t:"car"},{t:"wreck",n:3,at:"rossi"},{t:"lose"},{t:"go",to:"villa"}]},
 {act:3,n:["Casing the Bank","Il sopralluogo"],pay:200,rep:8,talk:[D("Don Dueck","The Rossis are finished. Now we think big. Banca Centrale, downtown.","I Rossi sono finiti. Ora pensiamo in grande. Banca Centrale, in centro."),D("Don Dueck","Drive past the front, the back door and the loading bay. Stop at each one and take photos. Don't draw attention.","Passa davanti all'ingresso, al retro e alla rampa. Fermati a ognuno e scatta le foto. Non dare nell'occhio.")],
  steps:[{t:"car"},{t:"wait",at:"bank",sec:3,line:["Taking photos of the front…","Foto dell'ingresso…"]},{t:"wait",at:"bankb",sec:3,line:["Photos of the back door…","Foto del retro…"]},{t:"wait",at:"bankc",sec:3,line:["Photos of the loading bay…","Foto della rampa…"]},{t:"go",to:"villa"}]},
 {act:3,n:["The Getaway Car","L'auto per la fuga"],pay:220,rep:8,talk:[D("Don Dueck","Every job needs a fast car nobody knows. There's one in the showroom downtown.","Ogni colpo ha bisogno di un'auto veloce che nessuno conosce. Ce n'è una al concessionario in centro."),D("Don Dueck","Take it, get it resprayed at a body shop, and leave it at your safehouse.","Prendila, falla riverniciare in carrozzeria e lasciala al tuo rifugio.")],
  steps:[{t:"steal",vt:"sports",at:"show",col:"#f0f0ea"},{t:"heat",n:1},{t:"deliver",to:"anygar"},{t:"deliver",to:"safe"}]},
 {act:3,n:["Il Grande Colpo","Il Grande Colpo"],pay:900,rep:30,heist:1,talk:[D("Don Dueck","This is it. Banca Centrale. Pick your crew, then park outside the bank while they go in.","Ci siamo. Banca Centrale. Scegli la squadra, poi parcheggia davanti alla banca mentre entrano."),D("Don Dueck","Then the boat at the port. Get to the boat and nobody can touch you. Make me proud.","Poi il motoscafo al porto. Arriva alla barca e nessuno potrà toccarti. Rendimi orgoglioso.")],
  steps:[{t:"plan"},{t:"car"},{t:"wait",at:"bank",sec:8,heist:1,line:["The crew is inside… hold it!","La squadra è dentro… tieni duro!"]},{t:"go",to:"boat"}]}];
const CREW=[{k:"drv",n:["Driver","Autista"],o:[{n:["Cousin Tony","Cugino Tony"],d:["Tunes the engine: +15% speed tonight.","Ritocca il motore: +15% di velocità stanotte."],cut:.12},{n:["Nonna Pina","Nonna Pina"],d:["The police are scared of her: harder to bust you.","La polizia ha paura di lei: è più difficile arrestarti."],cut:.06}]},
 {k:"hack",n:["Safe-cracker","Scassinatore"],o:[{n:["Luigi the Kid","Luigi il Ragazzo"],d:["Opens the vault in 5 seconds instead of 8.","Apre il caveau in 5 secondi invece di 8."],cut:.12},{n:["Old Sal","Il vecchio Sal"],d:["Slow but cheap: 8 seconds.","Lento ma economico: 8 secondi."],cut:.05}]},
 {k:"mus",n:["Muscle","Gorilla"],o:[{n:["Big Paulie","Paulie il Grosso"],d:["Slows the alarm: you leave with 4 stars, not 5.","Rallenta l'allarme: esci con 4 stelle, non 5."],cut:.1},{n:["The Twins","I Gemelli"],d:["Cut the alarm and block the roads: 3 stars and no roadblocks.","Tagliano l'allarme e bloccano le strade: 3 stelle e niente posti di blocco."],cut:.16}]}];
// ---------- mission runtime ----------
const storyPay=M=>Math.round(Math.max(M.pay*60,base()*M.pay)*(1+rankI()*.25));
const tgtOf=id=>id==="drop"?mis&&mis.drop:id==="anygar"?GARAGES.reduce((a,g)=>near(g,me())<near(a,me())?g:a,GARAGES[0]):LOC[id];
const curStep=()=>mis&&mis.M.steps[mis.k];
function startMis(i,skipTalk){const M=MIS[i];clearJob();mis={i,M,k:-1,crew:null,mood:100,pass:0,car:null,foes:[],tgt:null,drop:null,tl:0,wait:0,far:0};offers=null;$("mfOv").innerHTML="";SFX.bell();
  if(skipTalk)nextStep();else talk(M.talk,()=>nextStep())}
function nextStep(){mis.k++;mis.wait=0;const s=curStep();if(!s){misDone();return}mis.tl=s.time||0;
  if(s.t==="steal"){const cb=curbOf(LOC[s.at]);const c=mkCar("park",s.vt,cb.x,cb.y,cb.a,{driver:false});if(s.col)c.col=s.col;c.mis=1;cars.push(c);mis.car=c}
  else if(s.t==="heat"){addWanted(s.n,L("They saw you take it!","Ti hanno visto prenderla!"));return nextStep()}
  else if(s.t==="chase"){const sp=spawnOnRoad([180,420])||spawnOnRoad([0,900]);const c=mkCar("riv",s.vt,sp.x,sp.y,sp.a,{ti:sp.ti,tj:sp.tj,dir:sp.dir,flee:1,col:"#121212",hp:120,driver:true});cars.push(c);mis.tgt=c;mis.far=0;msg(L("There he is, the black sedan! Ram it!","Eccolo, la berlina nera! Speronala!"),3)}
  else if(s.t==="wreck"){const p=LOC[s.at];mis.foes=[];for(let k=0;k<s.n;k++){const sp=spawnOnRoad([0,700],p)||spawnOnRoad([0,1400],p);if(!sp)continue;const c=mkCar("riv","van",sp.x,sp.y,sp.a,{ti:sp.ti,tj:sp.tj,dir:sp.dir,loop:1,col:"#3a3a3a",hp:160,driver:true,home:p});cars.push(c);mis.foes.push(c)}}
  else if(s.t==="ambush"){for(let k=0;k<s.n;k++){const sp=spawnOnRoad([450,900]);if(sp){const c=mkCar("att","sedan",sp.x,sp.y,sp.a,{ti:sp.ti,tj:sp.tj,dir:sp.dir,col:"#121212",hp:110,driver:true});cars.push(c);mis.foes.push(c)}}msg(L("Rossi cars! They're coming for the crate!","Le auto dei Rossi! Vogliono la cassa!"),3);SFX.trumpet();return nextStep()}
  else if(s.t==="plan")showPlan();
  ui(true)}
function stepLine(){const s=curStep();if(!s)return"";const n=p=>p?N(p.n):"";
  switch(s.t){case"car":return onFoot?L("Get a car: walk up to one and press E","Prendi un'auto: avvicinati e premi E"):L("Good. Now drive.","Bene. Ora guida.");
    case"go":return mis.pass&&P!==mis.car?L("Get back in the taxi!","Torna nel taxi!"):L(`Go to ${n(tgtOf(s.to))}`,`Vai a ${n(tgtOf(s.to))}`);
    case"wait":return near(me(),LOC[s.at])<60&&!onFoot?N(s.line):L(`Stop at ${n(LOC[s.at])}`,`Fermati a ${n(LOC[s.at])}`);
    case"steal":return s.vt==="taxi"?L("Take a taxi from the rank (marked)","Prendi un taxi dal posteggio (segnato)"):L(`Steal the car at ${n(LOC[s.at])}`,`Ruba l'auto a ${n(LOC[s.at])}`);
    case"deliver":return P!==mis.car?L("Get back in the car you stole!","Torna nell'auto rubata!"):s.to==="anygar"?(wanted?L("Lose the police, then get to a body shop","Semina la polizia, poi vai in carrozzeria"):L("Get it resprayed at a body shop","Falla riverniciare in carrozzeria")):L(`Deliver it to ${n(LOC[s.to])}`,`Consegnala a ${n(LOC[s.to])}`);
    case"lose":return L("Lose the police","Semina la polizia");case"chase":return L("Ram the Rossi collector's car until it stops","Sperona l'auto dell'esattore finché non si ferma");
    case"wreck":{const k=mis.foes.filter(c=>!(c.wreck>0)&&c.burnt===undefined).length;return L(`Wreck the Rossi vans: ${k} left`,`Distruggi i furgoni dei Rossi: ne mancano ${k}`)}
    case"pickup":return P!==mis.car?L("Get back in the taxi!","Torna nel taxi!"):L("Stop outside the courthouse to pick up the judge","Fermati davanti al tribunale per prendere il giudice");case"plan":return L("Pick your crew","Scegli la squadra")}return""}
function misStep(dt,spd){const s=curStep();if(!s||s.t==="plan")return;if(s.time){mis.tl-=dt;if(mis.tl<=0)return misFail(L("Too late. The Don is disappointed.","Troppo tardi. Il Don è deluso."))}
  if(mis.car&&(mis.car.wreck>0||mis.car.burnt!==undefined||mis.car.fire>0)&&mis.M.steps.slice(mis.k).some(q=>q.t==="deliver"||q.t==="pickup"))return misFail(L("The car got wrecked.","L'auto è distrutta."));
  if(mis.pass&&mis.mood<=0)return misFail(L("Judge Bianchi got out at a red light and walked. Too bumpy.","Il giudice Bianchi è sceso a un semaforo ed è andato a piedi. Troppi scossoni."));
  const m=me(),slowCar=!onFoot&&spd<60;
  switch(s.t){case"car":if(!onFoot)nextStep();break;
    case"go":{const p=tgtOf(s.to);if(mis.pass&&P!==mis.car)break;if(p&&near(m,p)<(s.to==="boat"?70:50)&&spd<260)nextStep();break}
    case"wait":case"pickup":{const p=LOC[s.at];if(s.t==="pickup"&&P!==mis.car)break;const need=s.heist?(mis.crew&&mis.crew.hack===0?5:8):s.sec;
      if(slowCar&&near(m,p)<60){mis.wait+=dt;if(s.heist&&!mis.in){mis.in=1;SFX.tone(1200,.3,"square",.03);msg(L("The crew is going in. Hold still!","La squadra entra. Fermo lì!"),2.5)}
        if(mis.wait>=need){if(s.heist){const mus=mis.crew?mis.crew.mus:0;wanted=0;addWanted(mis.crew&&mis.crew.mus===1?3:4,L("The alarm! Drive to the boat at the port!","L'allarme! Vai al motoscafo al porto!"));SFX.trumpet();mis.loot=1;void mus}
          if(s.t==="pickup"){mis.pass=1;mis.mood=100;fxT(m.x,m.y-26,L("Buonasera.","Buonasera."),"#ffe9a0")}nextStep()}}else mis.wait=Math.max(0,mis.wait-dt*.6);break}
    case"steal":if(P===mis.car)nextStep();break;
    case"deliver":{const p=tgtOf(s.to);if(P===mis.car&&near(P,p)<56&&spd<220){if(s.to==="anygar"){if(cops().some(c=>near(c,P)<360)||heliSees()){if(Math.random()<dt*2)msg(L("Too hot! Shake the police first.","Troppa polizia! Seminala prima."),1.5);break}wanted=0;P.col=pick(["#2a2a30","#1d3a5a","#5a1d1d","#2f4a2a"]);SFX.coin();msg(L("Fresh paint, new plates.","Vernice nuova, targa nuova."),2)}nextStep()}break}
    case"lose":if(!wanted)nextStep();break;
    case"chase":{const c=mis.tgt;if(c.wreck>0||c.burnt!==undefined){mis.drop={x:c.x+20,y:c.y,n:["The envelope","La busta"]};msg(L("He's done. Grab the envelope!","È finito. Prendi la busta!"),2.5);nextStep()}else if(near(c,m)>1500){mis.far+=dt;if(mis.far>10)misFail(L("He got away.","È scappato."))}else mis.far=0;break}
    case"wreck":if(!mis.foes.some(c=>!(c.wreck>0)&&c.burnt===undefined))nextStep();break}}
function clearMisCars(){if(!mis)return;cars=cars.filter(c=>!(mis.foes.includes(c)||c===mis.tgt||(c===mis.car&&c!==P)));}
function misDone(){const m=mfS(),M=mis.M,r0=rankI();let pay=storyPay(M),cut=0;if(M.heist&&mis.crew){CREW.forEach(q=>cut+=q.o[mis.crew[q.k]].cut);pay=Math.round(pay*(1-cut));m.heist=Math.max(m.heist,pay);if(m.rep<70)m.rep=70}
  m.st=Math.max(m.st,mis.i+1);m.miss++;m.rep+=M.rep;m.earned+=pay;m.best=Math.max(m.best,pay);earn(pay);sess.jobs++;sess.earned+=pay;clearMisCars();const done=mis;mis=null;
  if(M.heist){wanted=0;cars=cars.filter(c=>c.kind!=="pol");heli=null;if(P){P.vx=P.vy=0}}
  SFX.win(2);coinRain(PERF?8:30);const r1=rankI(),last=done.i===MIS.length-1;
  card(`<h2>${last?L("The new <i>Don</i>","Il nuovo <i>Don</i>"):L("Mission <i>passed</i>","Missione <i>compiuta</i>")}</h2><p>${N(M.n)}${last?" · "+L("You got away by sea with the whole vault. The island is yours.","Sei scappato via mare con tutto il caveau. L'isola è tua."):""}</p>
    <dl class="tdres"><dt>${L("The Don pays","Il Don paga")}</dt><dd>+${fmt(pay)}</dd>${cut?`<dt>${L("Crew's cut","Parte della squadra")}</dt><dd>${Math.round(cut*100)}%</dd>`:""}<dt>${L("Respect","Rispetto")}</dt><dd>+${M.rep}</dd><dt>${L("Rank","Grado")}</dt><dd>${N(RANKS[r1][0])}</dd></dl>
    ${r1>r0?`<p class="mfup">${L(`Promoted to ${N(RANKS[r1][0])}!`,`Promosso a ${N(RANKS[r1][0])}!`)}</p>`:""}${MIS[done.i+1]&&MIS[done.i+1].act>M.act?`<p class="mfup">${L(`Act ${M.act+1} begins. The Don will call for you.`,`Inizia l'atto ${M.act+1}. Il Don ti chiamerà.`)}</p>`:""}
    <button class="tdbig" data-x>${L("Back to the streets","Torna in strada")}</button>`);if(r1>r0)SFX.big();ui(true)}
function misFail(why){const i=mis.i;clearMisCars();mis=null;SFX.lose();card(`<h2>${L("Mission <i>failed</i>","Missione <i>fallita</i>")}</h2><p>${why}</p><div class="mfrow"><button class="tdbig" data-retry="${i}">${L("Try again","Riprova")}</button><button class="tdbig alt" data-x>${L("Later","Più tardi")}</button></div>`);ui(true)}
function showPlan(){mis.pick={drv:0,hack:0,mus:0};const draw=()=>{card(`<h2>${L("Plan <i>the heist</i>","Prepara <i>il colpo</i>")}</h2><p>${L("Each crew member takes a cut of the take. Pick one for each job.","Ogni membro della squadra prende una parte del bottino. Scegline uno per ogni ruolo.")}</p>
  ${CREW.map(q=>`<div class="mfcrew"><b>${N(q.n)}</b><div>${q.o.map((o,i)=>`<button class="mfoff${mis.pick[q.k]===i?" on":""}" data-crew="${q.k}" data-ci="${i}"><b>${N(o.n)}</b><small>${N(o.d)}</small><span>${L("cut","parte")} ${Math.round(o.cut*100)}%</span></button>`).join("")}</div></div>`).join("")}
  <p class="mfnote">${L("Expected take","Bottino previsto")}: <b>${fmt(Math.round(storyPay(mis.M)*(1-CREW.reduce((a,q)=>a+q.o[mis.pick[q.k]].cut,0))))}</b> Duecks</p><button class="tdbig" data-go>${L("Go! Get a car and park outside the bank","Via! Prendi un'auto e parcheggia davanti alla banca")}</button>`,true)};
  mis.redraw=draw;draw()}
// ---------- side jobs (the Don's favours) ----------
const JOBN={del:["Special delivery","Consegna speciale"],col:["Collection round","Il giro delle buste"],get:["The bank job","Il colpo in banca"],race:["Street race","Corsa clandestina"],taxi:["Taxi shift","Turno in taxi"],exp:["Car export","Esportazione auto"]};
const VTN={sports:["sports car","auto sportiva"],van:["van","furgone"],limo:["limousine","limousine"],pol:["police car","auto della polizia"],taxi:["taxi","taxi"]};
function makeOffers(){const r=rankI(),types=["del","col","taxi"];if(r>=1)types.push("get","exp");if(r>=2)types.push("race");const out=[],used=new Set();let g=0;
  while(out.length<3&&g++<50){const ty=pick(types);if(used.has(ty))continue;used.add(ty);out.push(mkJob(ty,r))}return out}
function pickS(arr,f){const c=arr.filter(f);return c.length?pick(c):pick(arr)}
function mkJob(ty,r){const mul={del:18,col:30,get:60,race:42,taxi:36,exp:50}[ty],rep={del:1,col:2,get:4,race:3,taxi:2,exp:3}[ty];let pts=[],time=0;
  if(ty==="del"){const a=pickS(SHOPS,s=>near(s,VILLA)>500),b=pickS(SHOPS,s=>near(s,a)>1300);pts=[a,b];time=(near(VILLA,a)+near(a,b))/190+18}
  else if(ty==="col"){const a=pick(SHOPS);const rest=SHOPS.filter(s=>s!==a&&near(s,a)<1500&&near(s,a)>300).sort(()=>Math.random()-.5).slice(0,2);pts=[a,...rest];let l=near(VILLA,a);rest.forEach((s,i)=>l+=near(i?rest[i-1]:a,s));time=l/170+24}
  else if(ty==="get"){const g=GARAGES.slice().sort((x,y)=>near(y,BANK)-near(x,BANK))[0];pts=[BANK,g];time=200}
  else if(ty==="race")pts=[pickS(SHOPS,s=>near(s,VILLA)>1800)];
  else if(ty==="exp"){const vt=pick(["sports","van","limo","pol"]);return{ty,pts:[LOC.dock],time:0,pay:Math.round(Math.max(mul*40,base()*mul)*(1+r*.3)*(vt==="pol"?1.5:1)),rep,vt,stage:0,tl:0}}
  const pay=Math.round(Math.max(mul*40,base()*mul)*(1+r*.3));return{ty,pts,time,pay,rep,left:ty==="col"?[...pts]:null,stage:0,wait:0,tl:time,fares:0}}
function startJob(j){clearJob();job=j;offers=null;$("mfOv").innerHTML="";SFX.bell();
  if(j.ty==="race"){const cb=curbOf(VILLA);const rv=mkCar("riv","sports",cb.x+50,cb.y,cb.a,{race:1,sp:statsOf(P||{vt:"sedan"}).max*.9,col:"#121212",driver:true});cars.push(rv);job.riv=rv;job.cd=3;msg(L("The Rossi boy wants a race. Get in a car! First to the finish wins.","Il figlio dei Rossi vuole correre. Sali in macchina! Vince chi arriva primo."),3)}
  else if(j.ty==="taxi"){const cb=curbOf(VILLA);const c=mkCar("park","taxi",cb.x-60,cb.y,cb.a,{driver:false,mis:1});cars.push(c);job.car=c;newFare()}
  else if(j.ty==="exp"){const sp=spawnOnRoad([600,1000]);if(sp){const c=mkCar(j.vt==="pol"?"pol":"civ",j.vt,sp.x,sp.y,sp.a,{ti:sp.ti,tj:sp.tj,dir:sp.dir,tgt:1});cars.push(c);job.tgt=c}msg(L(`A buyer wants a ${N(VTN[j.vt])}. Find one (marked on the map) and bring it to Pier 3.`,`Un compratore vuole un'${N(VTN[j.vt])}. Trovane una (segnata sulla mappa) e portala al Molo 3.`),4)}
  else msg(L(`Job accepted: ${N(JOBN[j.ty])}`,`Lavoro accettato: ${N(JOBN[j.ty])}`),2.5);ui(true)}
function newFare(){const a=pickS(SHOPS,s=>near(s,me())>400&&near(s,me())<1400),b=pickS(SHOPS,s=>near(s,a)>900&&near(s,a)<2200);job.from=a;job.to=b;job.stage=0;job.wait=0;job.tl=(near(me(),a)+near(a,b))/200+20}
function clearJob(){if(!job)return;cars=cars.filter(c=>!(c===job.riv||(c===job.car&&c!==P)));if(job.tgt)job.tgt.tgt=0;job=null}
function target(){if(mis){const s=curStep();if(!s)return null;if(s.t==="steal"||(s.t==="deliver"||s.t==="pickup"||s.t==="go"&&mis.pass)&&P!==mis.car)return mis.car;if(s.t==="chase")return mis.tgt;if(s.t==="wreck")return mis.foes.filter(c=>!(c.wreck>0)&&c.burnt===undefined).reduce((a,c)=>!a||near(c,me())<near(a,me())?c:a,null);
    if(s.t==="car"||s.t==="lose"||s.t==="plan")return null;return tgtOf(s.to||s.at)}
  if(!job)return VILLA;if(job.ty==="col")return job.left.reduce((a,s)=>!a||near(me(),s)<near(me(),a)?s:a,null);if(job.ty==="race")return job.pts[0];if(job.ty==="taxi")return P!==job.car?job.car:job.stage?job.to:job.from;
  if(job.ty==="exp")return P&&P.vt===job.vt&&!P.tank?LOC.dock:job.tgt&&!(job.tgt.wreck>0)&&job.tgt.burnt===undefined?job.tgt:null;return job.pts[job.stage]}
function failJob(why){clearJob();msg(why,3.5);SFX.lose();ui(true)}
function doneJob(){const m=mfS(),j=job;let pay=j.pay;if(j.ty==="taxi")pay=Math.round(j.pay*(j.fares/3));earn(pay);m.jobs++;m.earned+=pay;m.best=Math.max(m.best,pay);const r0=rankI();m.rep+=j.rep;sess.jobs++;sess.earned+=pay;clearJob();
  SFX.win(2);coinRain(PERF?8:24);const r1=rankI();card(`<h2>${L("Bravo! <i>Job done</i>","Bravo! <i>Lavoro fatto</i>")}</h2><p>${N(JOBN[j.ty])}</p>
    <dl class="tdres"><dt>${L("The Don pays","Il Don paga")}</dt><dd>+${fmt(pay)}</dd><dt>${L("Respect","Rispetto")}</dt><dd>+${j.rep}</dd><dt>${L("Rank","Grado")}</dt><dd>${N(RANKS[r1][0])}</dd></dl>
    ${r1>r0?`<p class="mfup">${L(`Promoted to ${N(RANKS[r1][0])}!`,`Promosso a ${N(RANKS[r1][0])}!`)}</p>`:""}<button class="tdbig" data-x>${L("Back to the streets","Torna in strada")}</button>`);if(r1>r0)SFX.big();ui(true)}
function jobDesc(o){const n=s=>N(s.n);return o.ty==="del"?L(`Pick up a box of "cannoli" at the ${n(o.pts[0])}, take it to the ${n(o.pts[1])}. Don't ask what's inside.`,`Ritira una scatola di "cannoli" da ${n(o.pts[0])}, portala a ${n(o.pts[1])}. Non chiedere cosa c'è dentro.`)
  :o.ty==="col"?L(`Visit ${o.pts.map(n).join(", ")} and pick up the Don's envelopes, in any order.`,`Passa da ${o.pts.map(n).join(", ")} e ritira le buste del Don, in qualsiasi ordine.`)
  :o.ty==="get"?L("Wait outside the bank while the boys go in. Then lose the police and hide the car at a body shop.","Aspetta fuori dalla banca mentre i ragazzi entrano. Poi semina la polizia e nascondi l'auto in carrozzeria.")
  :o.ty==="taxi"?L("A cab is waiting outside. Pick up three fares around town and drop them off before the meter runs out.","Un taxi ti aspetta fuori. Prendi tre clienti in giro per la città e portali a destinazione prima che scada il tempo.")
  :o.ty==="exp"?L(`A buyer overseas wants a ${N(VTN[o.vt])}. Steal one and deliver it to Pier 3.`,`Un compratore all'estero vuole un'${N(VTN[o.vt])}. Rubane una e consegnala al Molo 3.`)
  :L(`Race the Rossi family's driver to the ${n(o.pts[0])}. Winner takes the pot.`,`Sfida l'autista dei Rossi fino a ${n(o.pts[0])}. Chi vince prende tutto.`)}
function jobLine(){if(mis)return stepLine();if(!job)return L(`Go to the Don's villa (🎩) for work · ${N(DN[lastDist||"old"])}`,`Vai alla villa del Don (🎩) per lavorare · ${N(DN[lastDist||"old"])}`);const j=job,n=s=>N(s.n);
  if(j.ty==="del")return j.stage?L(`Deliver the box to the ${n(j.pts[1])}`,`Consegna la scatola a ${n(j.pts[1])}`):L(`Pick up the box at the ${n(j.pts[0])}`,`Ritira la scatola da ${n(j.pts[0])}`);
  if(j.ty==="col")return L(`Envelopes left: ${j.left.length}`,`Buste rimaste: ${j.left.length}`);
  if(j.ty==="get")return j.stage?(wanted?L("Lose the police, then reach a body shop","Semina la polizia, poi vai in carrozzeria"):L("Get to the body shop","Vai in carrozzeria")):j.wait>0?L("Hold still… the boys are inside","Fermo… i ragazzi sono dentro"):L("Pull up outside the bank","Fermati davanti alla banca");
  if(j.ty==="taxi")return P!==j.car?L("Get in your taxi","Sali sul tuo taxi"):j.stage?L(`Fare ${j.fares+1}/3: drive to the ${n(j.to)}`,`Cliente ${j.fares+1}/3: vai a ${n(j.to)}`):L(`Fare ${j.fares+1}/3: pick up at the ${n(j.from)}`,`Cliente ${j.fares+1}/3: prendilo a ${n(j.from)}`);
  if(j.ty==="exp")return P&&P.vt===j.vt?L("Deliver it to Pier 3","Consegnala al Molo 3"):L(`Steal a ${N(VTN[j.vt])}`,`Ruba un'${N(VTN[j.vt])}`);
  return onFoot&&j.cd>0?L("Get in a car to start the race","Sali in macchina per iniziare la corsa"):L(`Beat the Rossi driver to the ${n(j.pts[0])}`,`Batti l'autista dei Rossi fino a ${n(j.pts[0])}`)}
function jobStep(dt,spd){const j=job,m=me();if(j.time&&!(j.ty==="race")&&!(j.ty==="taxi"&&P!==j.car)){j.tl-=dt;if(j.tl<=0)return j.ty==="taxi"&&j.fares?doneJob():failJob(L("Too late. The Don is disappointed.","Troppo tardi. Il Don è deluso."))}
  if(j.ty==="del"){if(near(m,j.pts[j.stage])<46&&spd<200){if(j.stage===0){j.stage=1;SFX.coin();msg(L("Got the box. Drive carefully…","Preso la scatola. Guida con calma…"),2)}else doneJob()}}
  else if(j.ty==="col"){for(const s of j.left)if(near(m,s)<46&&spd<200){j.left=j.left.filter(x=>x!==s);SFX.coin();fxT(m.x,m.y-24,"+✉️","#ffe08a");
      if(!j.left.length){doneJob();return}if(j.left.length===1&&Math.random()<.4)addWanted(1,L("The shopkeeper called the police!","Il negoziante ha chiamato la polizia!"));else msg(L(`Envelope! ${j.left.length} to go.`,`Busta! Ne mancano ${j.left.length}.`),1.8);break}}
  else if(j.ty==="get"){if(j.stage===0){if(!onFoot&&near(P,BANK)<56&&spd<50){j.wait+=dt;if(j.wait>3){j.stage=1;addWanted(3,L("The boys are in! Go, go, go!","I ragazzi sono saliti! Vai, vai, vai!"));SFX.trumpet()}}else j.wait=Math.max(0,j.wait-dt)}
    else if(near(m,j.pts[1])<46&&wanted===0)doneJob()}
  else if(j.ty==="taxi"){if(j.car.wreck>0||j.car.burnt!==undefined||j.car.fire>0)return failJob(L("You wrecked the taxi.","Hai distrutto il taxi."));if(P!==j.car)return;
    if(j.stage===0){if(near(P,j.from)<56&&spd<60){j.wait+=dt;if(j.wait>1.2){j.stage=1;SFX.coin();fxT(P.x,P.y-24,pick([L("To the "+N(j.to.n)+", please","A "+N(j.to.n)+", per favore"),"Ciao!",L("Step on it!","Corri!")]),"#ffe9a0")}}}
    else if(near(P,j.to)<56&&spd<80){j.fares++;SFX.coin();fxT(P.x,P.y-24,L("Grazie! Keep the change","Grazie! Tenga il resto"),"#ffe08a");if(j.fares>=3)doneJob();else newFare()}}
  else if(j.ty==="exp"){if(P&&P.vt===j.vt&&!P.tank&&near(P,LOC.dock)<60&&spd<120){const c=P;exitCar();cars=cars.filter(x=>x!==c);doneJob()}}
  else if(j.ty==="race"){if(j.cd>0){if(onFoot)return;const c0=Math.ceil(j.cd);j.cd-=dt;const c1=Math.ceil(j.cd);if(c1!==c0){msg(c1>0?c1+"…":L("GO!","VIA!"),1);SFX.tone(c1>0?600:1200,.15,"square",.04)}return}
    if(near(m,j.pts[0])<50)doneJob();else if(j.riv&&near(j.riv,j.pts[0])<60)failJob(L("The Rossi driver got there first. Humiliating.","L'autista dei Rossi è arrivato prima. Che figura."))}}
// ---------- explosions, the army ----------
function fire(src,ang){const ox=Math.cos(ang),oy=Math.sin(ang);shells.push({x:src.x+ox*34,y:src.y+oy*34,vx:ox*720+src.vx,vy:oy*720+src.vy,t:1,own:src});SFX.tone(90,.25,"sawtooth",.08,0,45);SFX.hiss(.2,600,.6,.12);
  src.vx-=ox*40;src.vy-=oy*40;for(let k=0;k<5;k++)fx.push({x:src.x+ox*40,y:src.y+oy*40,s:"",c:"#ddd",t:.35,puff:1,vx:ox*120+rr(-40,40),vy:oy*120+rr(-40,40)})}
function boom(x,y,own,big){const K=big?1.5:1;shake=Math.min(1.4,shake+.75*K);SFX.hiss(.7*K,260,.5,.2);SFX.hiss(.3,1200,.8,.08,.02);SFX.tone(55,.55,"sine",.14,0,26);SFX.tone(110,.25,"square",.03,0,40);
  const lim=PERF?40:260;if(parts.length<lim){parts.push({k:"flash",x,y,t:.18,m:.18,r:70*K});parts.push({k:"ring",x,y,t:.45,m:.45,r:120*K});
    for(let i=0;i<(PERF?10:26)*K;i++){const a=Math.random()*7,v=rr(40,260)*K;parts.push({k:"fire",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rr(.35,.8),m:.8,r:rr(8,18)*K,c:["#fff3b0","#ffd34d","#ff9a2e","#ff5a1f"][i%4]})}
    for(let i=0;i<(PERF?6:16)*K;i++){const a=Math.random()*7,v=rr(250,520);parts.push({k:"spark",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rr(.3,.6),m:.6})}
    for(let i=0;i<(PERF?4:12)*K;i++){const a=Math.random()*7,v=rr(10,70);parts.push({k:"smoke",x:x+rr(-15,15),y:y+rr(-15,15),vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,t:rr(1.2,2.4),m:2.4,r:rr(12,22)*K})}}
  scorch.push({x,y,r:rr(26,40)*K,t:25});if(scorch.length>40)scorch.shift();
  for(const c of cars){if(c.wreck>0||c.burnt!==undefined||c.kind==="tank"||c===own)continue;if(hyp(c.x-x,c.y-y)<75*K)c.wreck=rr(.6,1.4)}
  for(const c of[P,...cars]){if(!c)continue;const dx=c.x-x,dy=c.y-y,d=hyp(dx,dy);if(d>95||c===own)continue;const hv=c.tank||c.kind==="tank",f=(1-d/95)*(hv?120:420),nx=dx/(d||1),ny=dy/(d||1);c.vx+=nx*f;c.vy+=ny*f;c.a+=rr(-1.2,1.2)*(1-d/95)*(hv?.1:1);
    if(c===P)damage(P,45*(1-d/95));if(c.kind==="pol"){c.stun=2.5;if(own===P&&hitCD<=0){hitCD=1.5;addWanted(1,L("You shelled a police car!","Hai colpito la polizia col cannone!"))}}}
  if(onFoot){const d=near(man,{x,y});if(d<110){man.down=1.2;man.vx=(man.x-x)/(d||1)*300;man.vy=(man.y-y)/(d||1)*300}}
  for(const p of peds){const q=pedPos(p),dx=q.x+p.ox-x,dy=q.y+p.oy-y,d=hyp(dx,dy);if(d<160){p.pan=1;p.vx=dx/(d||1)*220;p.vy=dy/(d||1)*220}}}
function jetRun(){const r=me(),a=Math.random()*TAU,tx=r.x+r.vx*.8,ty=r.y+r.vy*.8;jets.push({x:tx-Math.cos(a)*1300,y:ty-Math.sin(a)*1300,a,vx:Math.cos(a)*760,vy:Math.sin(a)*760,t:3.6,dr:0,tx,ty});SFX.hiss(2.2,1400,.3,.12);SFX.tone(220,1.6,"sawtooth",.02,.3,90)}
function makeRoadblock(){const r=me(),v=hyp(r.vx,r.vy);if(v<80)return;const ux=r.vx/v,uy=r.vy/v;let best=null,bd=1e9;
  for(let i=0;i<=NBX;i++)for(let j=0;j<=NBY;j++){const n=nodeP(i,j),dx=n.x-r.x,dy=n.y-r.y,ah=dx*ux+dy*uy;if(ah<450||ah>1000)continue;const sd2=Math.abs(-dx*uy+dy*ux);if(sd2<bd){bd=sd2;best=n}}
  if(!best||bd>220)return;const ax=Math.abs(ux)>Math.abs(uy)?[Math.sign(ux),0]:[0,Math.sign(uy)],pp=[-ax[1],ax[0]];
  for(const s of[-1,1]){const c=mkCar("pol","pol",best.x+pp[0]*20*s,best.y+pp[1]*20*s,Math.atan2(pp[1],pp[0])+(s>0?Math.PI:0),{rb:1,rbT:40});cars.push(c)}msg(L("Roadblock ahead!","Posto di blocco più avanti!"),2)}
// ---------- the loop ----------
let doorLock=null;
function step(dt){t+=dt;hitCD-=dt;fireCD-=dt;shake=Math.max(0,shake-dt*2);const ov=!!$("mfOv").innerHTML||bigMap,m=mfS();
  tod=(tod+dt*2)%1440;m.tod=tod;wx.t-=dt;if(wx.t<=0){wx.want=Math.random()<.3?1:0;wx.t=rr(70,160)}wx.rain+=(wx.want-wx.rain)*Math.min(1,dt*.12);
  // you
  if(onFoot){if(!ov)walk(dt);else{man.vx*=.8;man.vy*=.8}}
  else{const C=statsOf(P),boost=mis&&mis.crew&&mis.crew.drv===0&&mis.loot?1.15:1,C2=boost>1?{...C,max:C.max*boost,acc:C.acc*boost}:C;const up=keys.up?1:0,dn=keys.dn?1:0,stv=(keys.rt?1:0)-(keys.lt?1:0);
    if(P.jet){if(!ov){P.spd=cl(P.spd+(up-dn)*260*dt,260,JET.max);P.a+=stv*2.3*dt}P.vx=Math.cos(P.a)*P.spd*(ov?0:1);P.vy=Math.sin(P.a)*P.spd*(ov?0:1);
      if(keys.fire&&fireCD<=0&&!ov){fireCD=.22;for(const o of[-12,12]){fire({x:P.x-Math.sin(P.a)*o,y:P.y+Math.cos(P.a)*o,vx:P.vx,vy:P.vy},P.a);const sh=shells[shells.length-1];sh.own=P;sh.air=1;sh.t=.45}}}
    else if(!ov)drive(P,dt,P.fire>0?0:up-dn,stv,!!keys.hb,C2);else{P.vx*=.9;P.vy*=.9}
    if(P.tank){P.tur=P.a;if(keys.fire&&fireCD<=0&&!ov){fireCD=.7;fire(P,P.a)}}
    if(keys.horn&&!P.horn){SFX.tone(415,.3,"square",.03);SFX.tone(523,.3,"square",.025);P.horn=1;for(const p of peds){const q=pedPos(p);if(near(q,P)<140&&Math.random()<.5){p.pan=.5;p.vx=(q.x-P.x)*.8;p.vy=(q.y-P.y)*.8}}}else if(!keys.horn)P.horn=0;
    if(P.fire>0){P.fire-=dt;if(Math.random()<dt*20&&parts.length<260)parts.push({k:"smoke",x:P.x+rr(-8,8),y:P.y+rr(-8,8),vx:rr(-15,15),vy:rr(-40,-15),t:1.4,m:1.4,r:rr(8,14)});if(P.fire<=0){const x=P.x,y=P.y;P.burnt=8;P.kind="park";cars.push(P);P=null;onFoot=true;man.x=x;man.y=y;boom(x,y,null);wasted();return}}}
  const ref=me(),spd=hyp(ref.vx,ref.vy);
  // traffic and everyone else on the road
  for(const c of cars){if(c.wreck>0){c.wreck-=dt;c.vx*=1-Math.min(1,dt*3);c.vy*=1-Math.min(1,dt*3);c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c);if(Math.random()<dt*14&&parts.length<260)parts.push({k:"smoke",x:c.x+rr(-8,8),y:c.y+rr(-8,8),vx:rr(-15,15),vy:rr(-40,-15),t:1.4,m:1.4,r:rr(8,14)});
      if(c.wreck<=0){c.burnt=8;boom(c.x,c.y,c)}continue}
    if(c.burnt!==undefined){c.burnt-=dt;c.vx*=1-Math.min(1,dt*4);c.vy*=1-Math.min(1,dt*4);c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c);if(Math.random()<dt*3&&parts.length<260)parts.push({k:"smoke",x:c.x,y:c.y,vx:rr(-8,8),vy:-20,t:1.6,m:1.6,r:rr(8,12)});continue}
    if(c.stun>0){c.stun-=dt;c.vx*=1-Math.min(1,dt*2);c.vy*=1-Math.min(1,dt*2);c.a+=dt*2*Math.sign(c.vx||1);c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c);continue}
    if(c.kind==="park"||c.rb||!c.driver&&c.kind!=="tank"){c.vx*=1-Math.min(1,dt*2.5);c.vy*=1-Math.min(1,dt*2.5);if(c.rb)c.rbT-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c);continue}
    if(c.kind==="tank"){const d=near(ref,c);if(wanted>=4){aiStep(c,dt,175,{x:ref.x,y:ref.y},d<260);const want=Math.atan2(ref.y-c.y,ref.x-c.x);let da=((want-c.tur+Math.PI*3)%TAU)-Math.PI;c.tur+=cl(da,-1.6*dt,1.6*dt);c.fcd-=dt;
        if(c.fcd<=0&&d<480&&Math.abs(da)<.2){c.fcd=rr(1.8,2.8);fire(c,c.tur+rr(-.08,.08))}}else{c.leave=(c.leave||0)+dt;aiStep(c,dt,150,null,false);c.tur=c.a}c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c);continue}
    if(c.kind==="civ")aiStep(c,dt,c.sp*(wx.rain>.5?.85:1),null,false);
    else if(c.kind==="pol"){if(wanted>0){const d=near(ref,c);aiStep(c,dt,260+wanted*45,{x:ref.x+ref.vx*.3,y:ref.y+ref.vy*.3},d<240)}else{c.leave=(c.leave||0)+dt;aiStep(c,dt,200,null,false)}}
    else if(c.kind==="att"){const d=near(ref,c);aiStep(c,dt,430,{x:ref.x+ref.vx*.25,y:ref.y+ref.vy*.25},d<280)}
    else if(c.kind==="riv"){if(c.race){if(job&&job.cd>0){c.vx=c.vy=0;continue}const g=job?job.pts[0]:VILLA,d=near(g,c);aiStep(c,dt,c.sp*(1+Math.sin(t*.3)*.05),g,d<200)}
      else if(c.flee)aiStep(c,dt,near(c,ref)<500?370:260,ref,false);else aiStep(c,dt,c.home&&near(c,c.home)>900?260:210,c.home&&near(c,c.home)>900?c.home:null,false)}
    c.x+=c.vx*dt;c.y+=c.vy*dt;collideWorld(c)}
  if(P){P.x+=P.vx*dt;P.y+=P.vy*dt;if(P.jet){P.x=cl(P.x,-250,MW+250);P.y=cl(P.y,-250,MH+250);if(P.x<=-250||P.x>=MW+250||P.y<=-250||P.y>=MH+250)P.a+=Math.PI*dt*1.5}else{const hw=collideWorld(P);if(hw>90)crash({x:P.x,y:P.y},hw)}}
  collideCars(P&&!P.jet?[P,...cars]:cars);
  // keep traffic around you, and send the police home when you're clean
  cars=cars.filter(c=>!(c.burnt!==undefined&&c.burnt<=0&&!(c.wreck>0)));
  {const civ=cars.filter(c=>c.kind==="civ").length,want=PERF?18:30;if(civ<want&&Math.random()<dt*2){const sp=spawnOnRoad([700,1200]);if(sp)cars.push(mkCar("civ",randVT(),sp.x,sp.y,sp.a,{ti:sp.ti,tj:sp.tj,dir:sp.dir}))}}
  for(const c of cars)if(c.kind==="civ"&&!c.tgt&&c.burnt===undefined&&!(c.wreck>0)&&near(c,ref)>1600){const s=spawnOnRoad([700,1200]);if(s){const vt=randVT(),v=VT[vt];Object.assign(c,{x:s.x,y:s.y,a:s.a,ti:s.ti,tj:s.tj,dir:s.dir,vx:0,vy:0,vt,len:v.len,wid:v.wid,r:(v.len+v.wid)/4,hp:v.hp,col:vt==="taxi"?"#f2c230":vt==="limo"?"#1c1c1e":pick(CIVC)})}}
  cars=cars.filter(c=>!(c.kind==="park"&&!c.mine&&!c.mis&&near(c,ref)>2000));
  cars=cars.filter(c=>!(c.kind==="tank"&&wanted<4&&(c.leave>5||near(c,ref)>1300)));
  cars=cars.filter(c=>!(c.kind==="pol"&&!c.tgt&&(c.rb?(wanted===0&&near(c,ref)>700)||c.rbT<=0&&near(c,ref)>900:wanted===0&&(c.leave>4||near(c,ref)>1300))));
  policeStep(dt,ref,spd,ov);
  for(const j of jets){j.t-=dt;j.x+=j.vx*dt;j.y+=j.vy*dt;j.dr-=dt;if(hyp(j.x-j.tx,j.y-j.ty)<340&&j.dr<=0){j.dr=.06;bombs.push({x:j.x+rr(-10,10),y:j.y+rr(-10,10),t:.6})}}jets=jets.filter(j=>j.t>0);
  for(const bm of bombs){bm.t-=dt;if(bm.t<=0)boom(bm.x,bm.y,null)}bombs=bombs.filter(b=>b.t>0);
  for(const sh of shells){sh.t-=dt;sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;const probe={x:sh.x,y:sh.y,vx:0,vy:0,r:4};let hit=!sh.air&&(collideWorld(probe)>0||probe.x!==sh.x||probe.y!==sh.y);
    for(const c of[P,...cars])if(c&&c!==sh.own&&hyp(c.x-sh.x,c.y-sh.y)<c.r+6)hit=true;if(hit||sh.t<=0){sh.t=0;boom(sh.x,sh.y,sh.own)}}shells=shells.filter(s=>s.t>0);
  for(const q of parts){q.t-=dt;if(q.vx!==undefined){q.x+=q.vx*dt;q.y+=q.vy*dt;const f=q.k==="spark"?2:q.k==="smoke"?.8:3.2;q.vx*=1-Math.min(1,dt*f);q.vy*=1-Math.min(1,dt*f)}}parts=parts.filter(q=>q.t>0);for(const sc of scorch)sc.t-=dt;scorch=scorch.filter(q=>q.t>0);
  // people on the pavements get out of the way
  for(const p of peds){p.p+=p.s*dt*(p.pan>0?0:1);const q=pedPos(p);p.pan=Math.max(0,p.pan-dt);const dx=q.x+p.ox-ref.x,dy=q.y+p.oy-ref.y,d=hyp(dx,dy);
    if(!onFoot&&d<80&&spd>60&&p.pan<=0){p.pan=.8;const k=200/(d||1);p.vx=dx*k;p.vy=dy*k;if(Math.random()<.3)fxT(q.x,q.y-14,pick(["Mamma mia!","Attenzione!","Aiuto!","Ehi!","Piano!"]),"#ffe9a0")}
    if(onFoot&&d<14){p.ox+=dx/(d||1)*2;p.oy+=dy/(d||1)*2}
    p.ox+=p.vx*dt;p.oy+=p.vy*dt;p.vx*=1-Math.min(1,dt*4);p.vy*=1-Math.min(1,dt*4);if(p.pan<=0){p.ox*=1-Math.min(1,dt*.8);p.oy*=1-Math.min(1,dt*.8)}}
  for(const r of runners){r.t-=dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.vx*=.995;r.vy*=.995;collideWorld(Object.assign(r,{r:5}))}runners=runners.filter(r=>r.t>0);
  if(P&&!P.jet&&(P.slide>110||keys.hb&&spd>120)&&!PERF){const fx2=Math.cos(P.a),fy2=Math.sin(P.a);for(const sg of[-1,1])skids.push({x:P.x-fx2*P.len*.35-fy2*sg*P.wid*.4,y:P.y-fy2*P.len*.35+fx2*sg*P.wid*.4,t:6})}
  for(const s of skids)s.t-=dt;if(skids.length>500)skids.splice(0,skids.length-500);skids=skids.filter(s=>s.t>0);for(const f of fx)f.t-=dt;fx=fx.filter(f=>f.t>0);
  // which district are you in
  {const bi=cl(Math.floor(ref.x/(BK*T)),0,NBX-1),bj=cl(Math.floor(ref.y/(BK*T)),0,NBY-1),d=district(bi,bj);if(d!==lastDist){if(lastDist)showDist(d);lastDist=d}}
  if(ov)return;
  // the army depot and the airstrip
  if(AIRSTRIP&&near(ref,AIRSTRIP)<(P&&P.jet?80:40)&&!(ref.jetLock)&&(!P||P.jet||spd<140)){if(P&&P.jet)fromJet();else toJet()}else if(near(ref,AIRSTRIP)>120)ref.jetLock=0;
  if(!(P&&P.jet)&&near(ref,ARMY)<40&&spd<140&&!ref.armyLock){ref.armyLock=1;if(P&&P.tank)fromTank();else toTank()}else if(near(ref,ARMY)>80)ref.armyLock=0;
  // doors
  const slow=onFoot||spd<90;let at=null;for(const d of DOORS)if(near(ref,d)<(onFoot?30:46)){at=d;break}
  if(at&&slow&&doorLock!==at.id&&!(P&&(P.tank||P.jet))){doorLock=at.id;openDoor(at)}else if(!at)doorLock=null;
  // golden cannoli
  for(let i=0;i<CANNOLI.length;i++){if(m.cn.includes(i))continue;const c=CANNOLI[i];if(near(ref,c)<28){m.cn.push(i);const v=Math.round(Math.max(500,base()*20));earn(v);m.earned+=v;SFX.coin();SFX.tone(1320,.2,"triangle",.05,.1);
    fxT(c.x,c.y-20,`+${fmt(v)}`,"#ffd34d");if(m.cn.length===CANNOLI.length){const b=Math.round(Math.max(100000,base()*2000));earn(b);m.earned+=b;SFX.big();msg(L(`All 30 golden cannoli! +${fmt(b)} Duecks`,`Tutti i 30 cannoli d'oro! +${fmt(b)} Dueck`),5)}else msg(L(`Golden cannolo ${m.cn.length}/30`,`Cannolo d'oro ${m.cn.length}/30`),2)}}
  if(mis)misStep(dt,spd);else if(job)jobStep(dt,spd)}
function policeStep(dt,ref,spd,ov){
  if(callT>0){callT-=dt;if(callT<=0&&!wanted)addWanted(1,L("Someone called the police!","Qualcuno ha chiamato la polizia!"))}
  const pc=cops().filter(c=>!c.rb).length,target=[0,1,2,4,5,6][wanted];if(wanted>0&&pc<target&&Math.random()<dt*1.2){const s=spawnOnRoad([650,1100]);if(s)cars.push(mkCar("pol","pol",s.x,s.y,s.a,{ti:s.ti,tj:s.tj,dir:s.dir}))}
  const tk=cars.filter(c=>c.kind==="tank").length;if(wanted>=5&&tk<2&&Math.random()<dt*.35){const s=spawnOnRoad([700,1100]);if(s)cars.push(mkCar("tank","van",s.x,s.y,s.a,{ti:s.ti,tj:s.tj,dir:s.dir,len:54,wid:32,r:22,col:"#4f5a2e",tur:s.a,fcd:3,driver:true}))}
  const noRB=mis&&mis.crew&&mis.crew.mus===1;if(wanted>=3&&!noRB&&!(P&&P.jet)){rbT-=dt;if(rbT<=0){rbT=rr(11,16);if(cars.filter(c=>c.rb).length<4)makeRoadblock()}}else rbT=Math.min(rbT,5);
  if(wanted>=4){if(!heli){heli={x:ref.x+rr(-900,900),y:ref.y-1000,vx:0,vy:0,a:0,snd:0};msg(L("Police helicopter! Stay out of its spotlight.","Elicottero della polizia! Stai fuori dal faro."),2.5)}
    const dx=ref.x+ref.vx*.5-heli.x,dy=ref.y+ref.vy*.5-heli.y,d=hyp(dx,dy)||1,mx=wanted>=5?400:340;heli.vx+=(dx/d*Math.min(mx,d*2)-heli.vx)*Math.min(1,dt*1.1);heli.vy+=(dy/d*Math.min(mx,d*2)-heli.vy)*Math.min(1,dt*1.1);heli.x+=heli.vx*dt;heli.y+=heli.vy*dt;heli.a+=dt*30;
    heli.snd-=dt;if(heli.snd<=0&&near(heli,ref)<900){heli.snd=.11;SFX.hiss(.05,180,1,.05)}}
  else if(heli){heli.y-=420*dt;heli.lv=(heli.lv||0)+dt;if(heli.lv>4)heli=null}
  if(wanted>=5){fiveT+=dt;if(fiveT>15){jetT-=dt;if(jetT<=0){jetT=rr(8,12);jetRun();msg(L("Incoming jet! Watch for the bomb shadows!","Arriva un caccia! Occhio alle ombre delle bombe!"),2.2)}}}else{fiveT=0;jetT=Math.min(jetT,3)}
  if(wanted>0){const seen=cops().some(c=>near(c,ref)<480)||heliSees();if(seen)lostT=0;else{lostT+=dt;if(lostT>6){wanted--;lostT=0;msg(wanted?L("They're losing you… ","Ti stanno perdendo… ")+"★".repeat(wanted):L("You lost them.","Li hai seminati."),2);SFX.chip()}}
    sirenT-=dt;if(sirenT<0&&seen){sirenT=.55;SFX.tone(Math.floor(t*1.8)%2?960:720,.5,"triangle",.018)}
    if(!ov&&!(P&&(P.tank||P.jet))){const close=cops().find(c=>near(c,ref)<(onFoot?54:46));const nonna=mis&&mis.crew&&mis.crew.drv===1?1.6:1,arm=P&&P.own!==undefined?ARM[mods(P.own).a]*.6+.4:1;
      if(close&&spd<70){bustT+=dt/(arm*nonna)*(onFoot?1.4:1);if(bustT>1.6)busted()}else bustT=Math.max(0,bustT-dt*1.5)}}else bustT=0}
function respawn(){if(P&&(P.jet||P.tank)){P=null}if(P&&!P.tank){P.kind="park";if(P.own!==undefined)P.mine=1;cars.push(P);P=null}onFoot=true;bustT=0;wanted=0;heli=null;cars=cars.filter(c=>c.kind!=="pol"&&c.kind!=="att");tankHome=jetHome=true;radioOff();
  const had=!!(job||mis);clearJob();if(mis){clearMisCars();mis=null}man.x=VILLA.x;man.y=VILLA.y+60;man.vx=man.vy=0;man.down=0;doorLock="villa";return had}
function busted(){const had=respawn();card(`<h2>${L("Busted! <i>But not for long</i>","Arrestato! <i>Ma per poco</i>")}</h2><p>${L("The family lawyer had you out before lunch. You keep every Dueck you had","L'avvocato di famiglia ti ha fatto uscire prima di pranzo. Tieni tutti i tuoi Dueck")}${had?L(", but the job is off.",", ma il lavoro salta."):"."}</p><button class="tdbig" data-x>${L("Back to the villa","Torna alla villa")}</button>`);SFX.lose();ui(true)}
function wasted(){const had=respawn();card(`<h2>${L("Wasted! <i>Almost</i>","Spacciato! <i>Quasi</i>")}</h2><p>${L("The family doctor patched you up on the Don's kitchen table. No Duecks lost","Il medico di famiglia ti ha ricucito sul tavolo della cucina del Don. Nessun Dueck perso")}${had?L(", but the job is off.",", ma il lavoro salta."):"."}</p><button class="tdbig" data-x>${L("Back to the villa","Torna alla villa")}</button>`);SFX.lose();ui(true)}
function pedPos(p){const b=p.b,per=BS*4,q=((p.p%per)+per)%per,i=9,s=BS-18;if(q<BS)return{x:b.x+i+q/BS*s,y:b.y+i};if(q<BS*2)return{x:b.x+BS-i,y:b.y+i+(q-BS)/BS*s};if(q<BS*3)return{x:b.x+BS-i-(q-BS*2)/BS*s,y:b.y+BS-i};return{x:b.x+i,y:b.y+BS-i-(q-BS*3)/BS*s}}
function fxT(x,y,s,c){if(fx.length<60)fx.push({x,y,s,c,t:1.1})}
// ---------- drawing the city (cached in chunks) ----------
const hsh=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v)};
const shade=(c,k)=>{const A=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return"#"+A.map(v=>Math.round(cl(k<0?v*(1+k):v+(255-v)*k,0,255)).toString(16).padStart(2,"0")).join("")};
function drawCity(g,x0,y0,x1,y1){
  g.fillStyle="#2f86a6";g.fillRect(x0,y0,x1-x0,y1-y0);g.strokeStyle="rgba(255,255,255,.18)";g.lineWidth=2;
  for(let y=Math.floor(y0/40)*40;y<y1;y+=40)for(let x=Math.floor(x0/90)*90+((y/40)%2)*45;x<x1;x+=90){if(x>-20&&x<MW+20&&y>-20&&y<MH+20)continue;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+12,y-6,x+24,y);g.stroke()}
  // moored boats along the port quay, and the getaway boat
  for(let i=0;i<8;i++){const bx=nodeP(4,NBY).x+i*150+40,by=MH+38;if(bx<x0-80||bx>x1+80||by>y1+60)continue;drawBoat(g,bx,by,i===5?"#c9252b":["#f0f0ea","#2f6fc0","#e8a33d"][i%3],i===5)}
  g.fillStyle="#cfc6b2";g.fillRect(-14,-14,MW+28,MH+28);g.fillStyle="#a89f8c";for(let i=-14;i<MW+14;i+=18){g.fillRect(i,-14,1.5,14);g.fillRect(i,MH,1.5,14)}
  g.fillStyle="#46474c";g.fillRect(0,0,MW,MH);
  // asphalt texture
  for(let y=Math.floor(Math.max(0,y0)/24)*24;y<Math.min(MH,y1);y+=24)for(let x=Math.floor(Math.max(0,x0)/24)*24;x<Math.min(MW,x1);x+=24){const h=hsh(x,y);g.fillStyle=h<.5?"rgba(0,0,0,.08)":"rgba(255,255,255,.035)";g.fillRect(x+h*18,y+hsh(y,x)*18,3+h*5,2+h*3);if(h>.985){g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(x+8,y+8,9,5,h*6,0,TAU);g.fill()}}
  g.strokeStyle="#e9e1c4";g.lineWidth=2.5;g.setLineDash([22,20]);
  for(let i=0;i<=NBX;i++){const x=(i*BK+.5)*T;g.beginPath();g.moveTo(x,0);g.lineTo(x,MH);g.stroke()}for(let j=0;j<=NBY;j++){const y=(j*BK+.5)*T;g.beginPath();g.moveTo(0,y);g.lineTo(MW,y);g.stroke()}g.setLineDash([]);
  for(let i=0;i<=NBX;i++)for(let j=0;j<=NBY;j++){const n=nodeP(i,j);if(n.x<x0-T||n.x>x1+T||n.y<y0-T||n.y>y1+T)continue;g.fillStyle="#46474c";g.fillRect(n.x-T/2,n.y-T/2,T,T);g.fillStyle="rgba(240,236,220,.85)";
    for(let k=0;k<5;k++){const o=-T/2+6+k*11;g.fillRect(n.x+o,n.y-T/2-14,6,12);g.fillRect(n.x+o,n.y+T/2+2,6,12);g.fillRect(n.x-T/2-14,n.y+o,12,6);g.fillRect(n.x+T/2+2,n.y+o,12,6)}
    if(hsh(i,j)>.6){g.fillStyle="#3a3a3e";g.beginPath();g.arc(n.x+14,n.y-12,6,0,TAU);g.fill();g.strokeStyle="#55565b";g.lineWidth=1;g.stroke()}}
  for(const b of blocks){if(b.x>x1+60||b.y>y1+60||b.x+BS<x0-60||b.y+BS<y0-60)continue;drawBlock(g,b)}
  for(const l of LAMPS){if(l.x<x0-10||l.x>x1+10||l.y<y0-10||l.y>y1+10)continue;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.arc(l.x+3,l.y+4,4,0,TAU);g.fill();g.fillStyle="#2a2a2e";g.beginPath();g.arc(l.x,l.y,3.5,0,TAU);g.fill();g.fillStyle="#f4e8b8";g.beginPath();g.arc(l.x,l.y,2,0,TAU);g.fill()}}
function drawBoat(g,x,y,col,big){const l=big?70:54,w=big?24:20;g.save();g.translate(x,y);g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.ellipse(4,6,l/2,w/2,0,0,TAU);g.fill();
  g.fillStyle=col;g.beginPath();g.moveTo(-l/2,-w/2);g.lineTo(l/2-10,-w/2);g.quadraticCurveTo(l/2+6,0,l/2-10,w/2);g.lineTo(-l/2,w/2);g.closePath();g.fill();g.fillStyle="#f6f1e4";rrp(g,-l/2+4,-w/2+4,l*.55,w-8,3);g.fill();g.fillStyle="#2a3a4a";rrp(g,-l*.05,-w/2+5,l*.18,w-10,2);g.fill();
  if(big){g.fillStyle="#fff";g.font="700 9px 'DM Sans',sans-serif";g.textAlign="center";g.fillText("VELOCE",-l*.2,3)}g.restore()}
function face(g,s){const{x,y,w,h,wh}=s,ry=y+h-wh;g.fillStyle=s.wall;g.fillRect(x,ry,w,wh);g.fillStyle="rgba(0,0,0,.18)";g.fillRect(x,ry,w,2);g.fillStyle="rgba(0,0,0,.1)";g.fillRect(x+w-3,ry,3,wh);
  if(s.k==="tower"){for(let r=ry+4;r<y+h-3;r+=7)for(let c=x+4;c<x+w-6;c+=8){g.fillStyle=s.glass?"#5f86a8":"#3d4f62";g.fillRect(c,r,6,4);g.fillStyle="rgba(255,255,255,.25)";g.fillRect(c,r,2,4)}return}
  if(s.k==="shed"||s.k==="garage"||s.k==="wash"){for(let c=x+8;c<x+w-30;c+=44){g.fillStyle="#7c8086";g.fillRect(c,ry+3,30,wh-3);g.fillStyle="rgba(0,0,0,.25)";for(let r=ry+5;r<y+h;r+=3)g.fillRect(c,r,30,1)}return}
  if(s.k==="cont"){g.fillStyle=shade(s.roof,-.3);g.fillRect(x,ry,w,wh);g.fillStyle="rgba(0,0,0,.25)";for(let c=x+3;c<x+w;c+=5)g.fillRect(c,ry,1.5,wh);return}
  if(s.k==="bank"||s.k==="court"){for(let c=x+10;c<x+w-8;c+=16){g.fillStyle="#fbf8f0";g.fillRect(c,ry+2,6,wh-2);g.fillStyle="rgba(0,0,0,.12)";g.fillRect(c+4,ry+2,2,wh-2)}g.fillStyle="#7a6a4a";g.fillRect(x+w/2-10,ry+wh-12,20,12);return}
  if(s.k==="casino"){for(let c=x+6;c<x+w;c+=10){g.fillStyle=(c/10|0)%2?"#ffe27a":"#ff7ac8";g.beginPath();g.arc(c,ry+4,2,0,TAU);g.fill()}g.fillStyle="#3a1a4a";g.fillRect(x+w/2-14,ry+8,28,wh-8);return}
  if(s.k==="club"){g.fillStyle="#ff4fd8";g.fillRect(x,ry+wh-3,w,2);g.fillStyle="#111";g.fillRect(x+w/2-10,ry+6,20,wh-6);return}
  if(s.k==="tent")return;
  // houses and villas: windows with shutters, a door, balconies with flowers
  const step=s.k==="villa"?22:18;for(let c=x+8;c<x+w-12;c+=step){const dr=hsh(c,ry)>.82;g.fillStyle=dr?"#5a3a22":"#2c3442";const ww=s.k==="villa"?8:6;g.fillRect(c,ry+(dr?3:3),ww,dr?wh-3:wh*.5);
    if(!dr){g.fillStyle=s.sh;g.fillRect(c-3,ry+3,2.5,wh*.5);g.fillRect(c+ww+.5,ry+3,2.5,wh*.5)}if(s.bal&&!dr&&hsh(ry,c)>.5){g.fillStyle="#333";g.fillRect(c-4,ry+wh*.5+3,ww+8,1.5);g.fillStyle=hsh(c,1)>.5?"#d23a6a":"#e85a2a";g.fillRect(c-3,ry+wh*.5+1,3,2);g.fillStyle="#3f7a2a";g.fillRect(c+ww-1,ry+wh*.5+1,3,2)}}}
function roof(g,s){const{x,y,w,h,wh}=s,rh=h-wh;
  g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+wh*.8,y+wh*.6);g.lineTo(x+w+wh*.8,y+h+wh*.6);g.lineTo(x+wh*.8,y+h+wh*.6);g.lineTo(x,y+h);g.closePath();g.fill();
  face(g,s);
  if(s.k==="tent"){g.fillStyle=s.roof;g.fillRect(x,y,w,h);g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=1.5;g.beginPath();g.moveTo(x,y+h/2);g.lineTo(x+w,y+h/2);g.stroke();return}
  if(s.k==="villa"){const cx=x+w/2,cy=y+rh/2,ins=Math.min(w,rh)*.32;g.fillStyle=shade(s.roof,.04);g.fillRect(x,y,w,rh);g.fillStyle=shade(s.roof,.12);g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w-ins,y+ins);g.lineTo(x+ins,y+ins);g.closePath();g.fill();
    g.fillStyle=shade(s.roof,-.18);g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w,y+rh);g.lineTo(x+w-ins,y+rh-ins);g.lineTo(x+w-ins,y+ins);g.closePath();g.fill();g.fillStyle=s.roof;g.beginPath();g.moveTo(x,y+rh);g.lineTo(x+w,y+rh);g.lineTo(x+w-ins,y+rh-ins);g.lineTo(x+ins,y+rh-ins);g.closePath();g.fill();
    g.fillStyle=shade(s.roof,.05);g.beginPath();g.moveTo(x,y);g.lineTo(x+ins,y+ins);g.lineTo(x+ins,y+rh-ins);g.lineTo(x,y+rh);g.closePath();g.fill();g.fillStyle=shade(s.roof,.25);g.fillRect(x+ins,cy-1,w-ins*2,2);
    g.strokeStyle="rgba(0,0,0,.1)";g.lineWidth=1;for(let k=4;k<ins;k+=5){g.beginPath();g.moveTo(x+k,y+k);g.lineTo(x+w-k,y+k);g.lineTo(x+w-k,y+rh-k);g.lineTo(x+k,y+rh-k);g.closePath();g.stroke()}
    if(s.don){g.fillStyle="#d4951a";g.font="700 22px 'Abril Fatface',serif";g.textAlign="center";g.textBaseline="middle";g.fillText("D",cx,cy+1);g.textBaseline="alphabetic"}return}
  g.fillStyle=s.roof;g.fillRect(x,y,w,rh);
  if(s.k==="house"){const hor=w>rh;g.strokeStyle="rgba(0,0,0,.13)";g.lineWidth=1;if(hor)for(let yy=y+4;yy<y+rh;yy+=5){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke()}else for(let xx=x+4;xx<x+w;xx+=5){g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+rh);g.stroke()}
    g.fillStyle="rgba(0,0,0,.08)";for(let k=0;k<w*rh/160;k++){const a=hsh(x+k,y),b2=hsh(y,x+k);g.fillRect(x+a*(w-6),y+b2*(rh-4),5,4)}
    g.fillStyle="rgba(255,255,255,.22)";if(hor)g.fillRect(x+4,y+rh/2-1.5,w-8,3);else g.fillRect(x+w/2-1.5,y+4,3,rh-8);g.fillStyle="rgba(0,0,0,.12)";if(hor)g.fillRect(x,y+rh/2+1.5,w,rh/2-1.5);else g.fillRect(x+w/2+1.5,y,w/2-1.5,rh);
    if(s.ch>.3){g.fillStyle="#7a3a28";g.fillRect(x+w*.2,y+rh*.25,9,9);g.fillStyle="#3a2018";g.fillRect(x+w*.2+2,y+rh*.25+2,5,5)}
    if(s.ac){g.fillStyle="#c9ccd0";g.fillRect(x+w*.62,y+rh*.55,14,10);g.fillStyle="#888";g.beginPath();g.arc(x+w*.62+7,y+rh*.55+5,3.5,0,TAU);g.fill()}
    if(s.sol){g.fillStyle="#24365a";g.fillRect(x+w*.1,y+rh*.62,22,14);g.strokeStyle="#8aa0c0";g.lineWidth=.6;for(let k=1;k<4;k++){g.beginPath();g.moveTo(x+w*.1+k*5.5,y+rh*.62);g.lineTo(x+w*.1+k*5.5,y+rh*.62+14);g.stroke()}}
    if(s.ter){const tw=Math.min(60,w*.4),th=Math.min(46,rh*.4);g.fillStyle="#e9dfc9";g.fillRect(x+w*.5,y+6,tw,th);g.strokeStyle="#b8a888";g.lineWidth=1.5;g.strokeRect(x+w*.5,y+6,tw,th);g.fillStyle="#4f8a3a";for(let k=0;k<3;k++){g.beginPath();g.arc(x+w*.5+8+k*16,y+14,5,0,TAU);g.fill();g.fillStyle=k%2?"#4f8a3a":"#e85a8a";g.beginPath();g.arc(x+w*.5+10+k*16,y+12,2,0,TAU);g.fill();g.fillStyle="#4f8a3a"}
      g.fillStyle="#f6f1e4";g.fillRect(x+w*.5+tw-16,y+th-8,12,8)}return}
  if(s.k==="tower"){g.fillStyle=shade(s.roof,.18);g.fillRect(x,y,w,3);g.fillRect(x,y,3,rh);g.fillStyle=shade(s.roof,-.2);g.fillRect(x+w-3,y,3,rh);g.fillRect(x,y+rh-3,w,3);
    for(let k=0;k<3;k++){const bx=x+10+hsh(x,k)*(w-50),by=y+10+hsh(k,y)*(rh-40);g.fillStyle="rgba(0,0,0,.25)";g.fillRect(bx+3,by+3,26,18);g.fillStyle="#a9b0b8";g.fillRect(bx,by,26,18);g.fillStyle="#6a7078";g.beginPath();g.arc(bx+13,by+9,6,0,TAU);g.fill();g.strokeStyle="#4a5058";g.lineWidth=1;g.beginPath();g.moveTo(bx+7,by+9);g.lineTo(bx+19,by+9);g.moveTo(bx+13,by+3);g.lineTo(bx+13,by+15);g.stroke()}
    if(s.heli&&w>110&&rh>110){const cx=x+w/2,cy=y+rh/2;g.fillStyle="#3a4048";g.beginPath();g.arc(cx,cy,34,0,TAU);g.fill();g.strokeStyle="#f0f0ea";g.lineWidth=3;g.beginPath();g.arc(cx,cy,28,0,TAU);g.stroke();g.fillStyle="#f0f0ea";g.font="900 30px 'DM Sans',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText("H",cx,cy+1);g.textBaseline="alphabetic"}
    else{g.fillStyle="#7a8a96";g.beginPath();g.arc(x+w-24,y+24,12,0,TAU);g.fill();g.strokeStyle="#5a6670";g.lineWidth=2;g.stroke()}return}
  if(s.k==="shed"||s.k==="garage"||s.k==="wash"){g.strokeStyle="rgba(0,0,0,.15)";g.lineWidth=1;for(let xx=x+3;xx<x+w;xx+=4){g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+rh);g.stroke()}g.fillStyle="rgba(200,230,255,.35)";for(let k=0;k<3;k++)g.fillRect(x+w*(.15+k*.3),y+rh*.3,w*.12,rh*.4);
    const lab=s.k==="garage"?L("BODY SHOP","CARROZZERIA"):s.k==="wash"?L("CAR WASH","AUTOLAVAGGIO"):"";if(lab){g.fillStyle="rgba(0,0,0,.35)";g.fillRect(x+w/2-70,y+rh/2-13,140,26);g.fillStyle="#f0c040";g.font="800 16px 'DM Sans',sans-serif";g.textAlign="center";g.fillText(lab,x+w/2,y+rh/2+6)}return}
  if(s.k==="cont"){g.fillStyle="rgba(0,0,0,.18)";for(let xx=x+3;xx<x+w;xx+=5)g.fillRect(xx,y,1.5,rh);g.fillStyle="rgba(255,255,255,.18)";g.fillRect(x,y,w,2);return}
  if(s.k==="bank"||s.k==="court"){g.fillStyle=shade(s.roof,-.08);g.fillRect(x+10,y+10,w-20,rh-20);g.fillStyle=shade(s.roof,.1);g.beginPath();g.arc(x+w/2,y+rh/2,Math.min(w,rh)*.2,0,TAU);g.fill();g.strokeStyle="rgba(0,0,0,.15)";g.lineWidth=1.5;g.stroke();
    g.fillStyle="#7a6a4a";g.font="700 22px 'Abril Fatface',serif";g.textAlign="center";g.fillText(s.k==="bank"?"BANCA":L("COURTHOUSE","TRIBUNALE"),x+w/2,y+rh-18);if(s.k==="court"){g.fillStyle="#1d7a4b";g.fillRect(x+w/2-12,y+14,8,12);g.fillStyle="#fff";g.fillRect(x+w/2-4,y+14,8,12);g.fillStyle="#c9252b";g.fillRect(x+w/2+4,y+14,8,12)}return}
  if(s.k==="casino"){g.strokeStyle="#f0c040";g.lineWidth=4;g.strokeRect(x+6,y+6,w-12,rh-12);g.fillStyle="#f0c040";g.font="900 34px 'Abril Fatface',serif";g.textAlign="center";g.fillText("CASINÒ",x+w/2,y+rh/2+12);for(let k=0;k<4;k++){g.fillStyle=["#c9252b","#111","#c9252b","#111"][k];g.beginPath();g.arc(x+30+k*((w-60)/3),y+rh-26,10,0,TAU);g.fill()}return}
  if(s.k==="club"){g.fillStyle="#ff4fd8";g.font="900 38px 'Abril Fatface',serif";g.textAlign="center";g.fillText("LUNA",x+w/2,y+rh/2+14);g.fillStyle="#ffe27a";g.beginPath();g.arc(x+w/2+70,y+rh/2-6,16,0,TAU);g.fill();g.fillStyle=s.roof;g.beginPath();g.arc(x+w/2+78,y+rh/2-10,14,0,TAU);g.fill();return}}
function tree(g,s){if(s.palm){g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.arc(s.x+10,s.y+12,16,0,TAU);g.fill();g.save();g.translate(s.x,s.y);g.rotate(s.a);for(let k=0;k<7;k++){g.rotate(TAU/7);g.fillStyle=k%2?"#3f7a2a":"#5a9a3a";g.beginPath();g.ellipse(11,0,13,4.5,0,0,TAU);g.fill()}g.restore();g.fillStyle="#8a6a3a";g.beginPath();g.arc(s.x,s.y,4,0,TAU);g.fill();return}
  g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(s.x+7,s.y+8,s.cyp?s.r*.55:s.r,s.cyp?s.r*.55:s.r,0,0,TAU);g.fill();
  if(s.cyp){g.fillStyle="#2a4a22";g.beginPath();g.arc(s.x,s.y,s.r*.55,0,TAU);g.fill();g.fillStyle="#3a6a2c";g.beginPath();g.arc(s.x-2,s.y-2,s.r*.32,0,TAU);g.fill();return}
  g.fillStyle="#3f6b2c";g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.fill();for(let k=0;k<5;k++){const a=k*1.3+s.x;g.fillStyle=k%2?"#4c7d33":"#5a8a3a";g.beginPath();g.arc(s.x+Math.cos(a)*s.r*.45,s.y+Math.sin(a)*s.r*.45,s.r*.45,0,TAU);g.fill()}
  g.fillStyle="rgba(255,255,255,.1)";g.beginPath();g.arc(s.x-s.r*.3,s.y-s.r*.3,s.r*.35,0,TAU);g.fill()}
function umbrella(g,d,r=22){g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.arc(d.x+5,d.y+6,r,0,TAU);g.fill();for(let k=0;k<8;k++){g.fillStyle=k%2?"#f6f1e4":d.col;g.beginPath();g.moveTo(d.x,d.y);g.arc(d.x,d.y,r,k*Math.PI/4,(k+1)*Math.PI/4);g.fill()}}
function drawBlock(g,b){const{x,y}=b;const sw=b.d==="beach"?"#e8d8a8":b.d==="ind"||b.d==="port"?"#bdb8ac":b.d==="hills"?"#d8ceb8":"#d3c9b3";g.fillStyle=sw;g.fillRect(x,y,BS,BS);g.strokeStyle="#8f8676";g.lineWidth=3;g.strokeRect(x+1.5,y+1.5,BS-3,BS-3);
  g.strokeStyle="rgba(0,0,0,.07)";g.lineWidth=1;for(let k=18;k<BS;k+=18){g.beginPath();g.moveTo(x+k,y);g.lineTo(x+k,y+20);g.moveTo(x+k,y+BS-20);g.lineTo(x+k,y+BS);g.moveTo(x,y+k);g.lineTo(x+20,y+k);g.moveTo(x+BS-20,y+k);g.lineTo(x+BS,y+k);g.stroke()}
  const ix=x+22,iy=y+22,is=BS-44;
  // street benches and bins on the pavement
  if(b.d!=="beach")for(let k=0;k<2;k++){const f=hsh(b.bi+k,b.bj),e=Math.floor(hsh(b.bj,b.bi+k)*4),p=e===0?[x+40+f*(BS-80),y+15]:e===1?[x+BS-15,y+40+f*(BS-80)]:e===2?[x+40+f*(BS-80),y+BS-15]:[x+15,y+40+f*(BS-80)];
    g.fillStyle=k?"#5a6a4a":"#7a5a3a";if(k)g.fillRect(p[0]-4,p[1]-4,8,8);else{const hz=e%2===0;g.fillRect(p[0]-(hz?12:3),p[1]-(hz?3:12),hz?24:6,hz?6:24)}}
  if(b.t==="houses"){g.fillStyle="#b9a888";g.fillRect(ix,iy,is,is);g.fillStyle="rgba(0,0,0,.05)";for(let k=0;k<30;k++)g.fillRect(ix+hsh(k,b.bi)*is,iy+hsh(b.bj,k)*is,6,3);
    for(const s of b.bl)roof(g,s);g.strokeStyle="rgba(60,60,60,.5)";g.lineWidth=1;const cy=iy+is/2;g.beginPath();g.moveTo(ix+20,cy-4);g.lineTo(ix+is-20,cy+4);g.stroke();["#f0f0ea","#c9252b","#2f6fc0","#f1d27a","#fff"].forEach((c,k)=>{g.fillStyle=c;g.fillRect(ix+40+k*48,cy-4+k*1.6,10,8)})}
  else if(b.t==="villas"||b.t==="villa"){g.fillStyle="#6f9a4a";g.fillRect(ix,iy,is,is);g.fillStyle="rgba(255,255,255,.05)";for(let k=0;k<is;k+=24)g.fillRect(ix+k,iy,12,is);
    g.strokeStyle="#2f5a22";g.lineWidth=9;g.strokeRect(ix+4,iy+4,is-8,is-8);g.fillStyle="#e2d6b8";g.fillRect(x+BS/2-16,iy+is-60,32,60);
    for(const d of b.dec)if(d.pool){g.fillStyle="#e8e2d0";g.fillRect(d.x-6,d.y-6,d.w+12,d.h+12);const gr=g.createLinearGradient(d.x,d.y,d.x+d.w,d.y+d.h);gr.addColorStop(0,"#5fc8e8");gr.addColorStop(1,"#2f9ac0");g.fillStyle=gr;g.fillRect(d.x,d.y,d.w,d.h);g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1.5;for(let k=0;k<3;k++){g.beginPath();g.moveTo(d.x+8+k*d.w/3,d.y+8);g.quadraticCurveTo(d.x+18+k*d.w/3,d.y+4,d.x+28+k*d.w/3,d.y+8);g.stroke()}
      for(let k=0;k<2;k++){g.fillStyle="#f6f1e4";g.fillRect(d.x+d.w+10,d.y+6+k*18,22,9);g.fillStyle=k?"#2f6fc0":"#c9252b";g.fillRect(d.x+d.w+10,d.y+6+k*18,6,9)}}
    for(const s of b.bl)roof(g,s);for(const s of b.tr)tree(g,s)}
  else if(b.t==="towers"){g.fillStyle="#a8a49a";g.fillRect(ix,iy,is,is);g.strokeStyle="rgba(255,255,255,.25)";g.lineWidth=1;for(let k=0;k<is;k+=16){g.beginPath();g.moveTo(ix+k,iy);g.lineTo(ix+k,iy+is);g.stroke()}
    for(const d of b.dec)if(d.plaza){g.fillStyle="#c9c3b4";g.fillRect(d.x,d.y,d.w,d.h);for(let k=0;k<3;k++){const px=d.x+d.w*(.2+k*.3),py=d.y+d.h/2;g.fillStyle="#8a7a5a";g.fillRect(px-10,py-10,20,20);tree(g,{x:px,y:py,r:9})}}
    for(const s of b.bl)roof(g,s)}
  else if(b.t==="yard"||b.t==="rossi"||b.t==="wash"){g.fillStyle="#9a958a";g.fillRect(ix,iy,is,is);for(let k=0;k<8;k++){g.fillStyle="rgba(30,25,20,.12)";g.beginPath();g.ellipse(ix+hsh(k,b.bi)*is,iy+hsh(b.bj,k)*is,14,8,k,0,TAU);g.fill()}
    g.strokeStyle="#e8c547";g.lineWidth=2;for(let k=0;k<5;k++){g.beginPath();g.moveTo(ix+is*.08+k*28,iy+is-50);g.lineTo(ix+is*.08+k*28,iy+is-12);g.stroke()}
    for(const d of b.dec)if(d.pal){for(let k=0;k<6;k++){const px=d.x+(k%3)*40,py=d.y+Math.floor(k/3)*36;g.fillStyle="#b88a4a";g.fillRect(px,py,28,24);g.strokeStyle="#8a6a3a";g.lineWidth=1;for(let q=0;q<4;q++){g.beginPath();g.moveTo(px,py+q*6+3);g.lineTo(px+28,py+q*6+3);g.stroke()}}}
    else if(d.fence){g.strokeStyle="#55585e";g.lineWidth=2;g.setLineDash([4,3]);g.strokeRect(ix+4,iy+4,is-8,is-8);g.setLineDash([]);g.fillStyle="#c9252b";g.font="800 14px 'DM Sans',sans-serif";g.textAlign="center";g.fillText("ROSSI & FIGLI",x+BS/2,iy+is-20)}
    for(const s of b.bl)roof(g,s)}
  else if(b.t==="docks"){g.fillStyle="#9fa3a6";g.fillRect(ix,iy,is,is);g.strokeStyle="#e8c547";g.lineWidth=3;g.strokeRect(ix+6,iy+6,is-12,is-12);
    for(const s of b.bl)roof(g,s);for(const d of b.dec)if(d.crane){g.strokeStyle="#e8a33d";g.lineWidth=6;g.beginPath();g.moveTo(d.x-20,d.y-20);g.lineTo(d.x+20,d.y+20);g.moveTo(d.x+20,d.y-20);g.lineTo(d.x-20,d.y+20);g.stroke();
      g.fillStyle="rgba(0,0,0,.25)";g.save();g.translate(d.x+18,d.y+26);g.rotate(d.a);g.fillRect(-20,-6,170,12);g.restore();g.save();g.translate(d.x,d.y);g.rotate(d.a);g.fillStyle="#e8a33d";g.fillRect(-30,-6,180,12);g.strokeStyle="#a86a1d";g.lineWidth=1.5;for(let k=-28;k<150;k+=10){g.beginPath();g.moveTo(k,-6);g.lineTo(k+10,6);g.stroke()}
      g.fillStyle="#555";g.fillRect(-40,-10,22,20);g.fillStyle="#2a3a4a";g.fillRect(6,-9,14,18);g.restore()}}
  else if(b.t==="beach"){g.fillStyle="#ecd9a0";g.fillRect(ix,iy,is,is);g.fillStyle="rgba(180,150,90,.25)";for(let k=0;k<80;k++)g.fillRect(ix+hsh(k,b.bi*3)*is,iy+hsh(b.bj*5,k)*is,2,2);
    for(const d of b.dec){if(d.um){g.fillStyle=hsh(d.x,d.y)>.5?"#f06fa0":"#5fb8e8";g.fillRect(d.x+12,d.y-6,10,20);umbrella(g,d,16)}else if(d.tower){g.fillStyle="rgba(0,0,0,.2)";g.fillRect(d.x-8,d.y-6,26,26);g.fillStyle="#c9252b";g.fillRect(d.x-12,d.y-12,24,24);g.fillStyle="#fff";g.fillRect(d.x-12,d.y-2,24,4);g.fillStyle="#fff";g.font="800 8px 'DM Sans'";g.textAlign="center";g.fillText("SOS",d.x,d.y-4)}}
    for(const s of b.tr)tree(g,s)}
  else if(b.t==="piazza"){g.fillStyle="#bdb4a2";g.fillRect(ix,iy,is,is);g.fillStyle="rgba(0,0,0,.05)";for(let yy=iy;yy<iy+is;yy+=12)for(let xx=ix+((yy/12)%2)*6;xx<ix+is;xx+=12)g.fillRect(xx,yy,10,10);
    for(const d of b.dec){if(d.fount){g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.arc(d.x+5,d.y+6,d.r,0,TAU);g.fill();g.fillStyle="#e8e0cc";g.beginPath();g.arc(d.x,d.y,d.r,0,TAU);g.fill();g.fillStyle="#58b4cf";g.beginPath();g.arc(d.x,d.y,d.r-7,0,TAU);g.fill();g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1.5;for(const r of[16,23]){g.beginPath();g.arc(d.x,d.y,r,0,TAU);g.stroke()}g.fillStyle="#e8e0cc";g.beginPath();g.arc(d.x,d.y,10,0,TAU);g.fill()}
      else if(d.um){umbrella(g,d);for(let k=0;k<3;k++){g.fillStyle="#6a4a2a";g.beginPath();g.arc(d.x+Math.cos(k*2.1)*28,d.y+Math.sin(k*2.1)*28,4,0,TAU);g.fill()}}}}
  else if(b.t==="park"){g.fillStyle="#6f9a4a";g.fillRect(ix,iy,is,is);g.fillStyle="rgba(255,255,255,.04)";for(let k=0;k<is;k+=20)g.fillRect(ix,iy+k,is,10);g.strokeStyle="#d9c9a0";g.lineWidth=12;g.beginPath();g.moveTo(ix,iy);g.lineTo(ix+is,iy+is);g.moveTo(ix+is,iy);g.lineTo(ix,iy+is);g.stroke();
    g.fillStyle="#e8d8a8";g.beginPath();g.arc(x+BS/2,y+BS/2,26,0,TAU);g.fill();g.fillStyle="#c9a050";g.beginPath();g.arc(x+BS/2,y+BS/2,8,0,TAU);g.fill();for(const s of b.tr)tree(g,s)}
  else if(b.t==="bank"||b.t==="court"||b.t==="casino"||b.t==="club"){g.fillStyle=b.t==="club"||b.t==="casino"?"#8a8478":"#cfc6b2";g.fillRect(ix,iy,is,is);if(b.t!=="bank"&&b.t!=="court"){g.strokeStyle="rgba(255,255,255,.4)";g.lineWidth=2;for(let k=0;k<7;k++)g.strokeRect(ix+12+k*42,iy+is-50,34,44)}for(const s of b.bl)roof(g,s);
    if(b.t==="casino"||b.t==="club"){g.fillStyle="#c9252b";g.fillRect(x+BS/2-14,y+BS-24,28,24)}}
  else if(b.t==="army"){g.fillStyle="#9a9a8a";g.fillRect(ix,iy,is,is);g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=2;for(let k=0;k<4;k++)g.strokeRect(ix+150+k*40,iy+220,30,60);
    g.fillStyle="#3a3a3a";g.fillRect(ix+is-60,iy+90,50,is-100);g.strokeStyle="#f0f0ea";g.setLineDash([12,10]);g.beginPath();g.moveTo(ix+is-35,iy+95);g.lineTo(ix+is-35,iy+is-12);g.stroke();g.setLineDash([]);
    for(const s of b.bl)roof(g,s);g.fillStyle="#c9b88a";for(let k=0;k<10;k++){g.beginPath();g.ellipse(ix+130+k*16,iy+is-16,9,6,0,0,TAU);g.fill()}g.fillStyle="#f0c040";g.font="700 16px 'DM Sans',sans-serif";g.textAlign="center";g.fillText(L("ARMY","ESERCITO"),x+BS/2,iy+is-36)}
  else if(b.t==="garage"){g.fillStyle="#9a9a96";g.fillRect(ix,iy,is,is);for(const s of b.bl)roof(g,s);g.fillStyle="#333";g.fillRect(x+BS/2-40,iy,80,40);g.strokeStyle="#e8c547";g.lineWidth=2;g.strokeRect(x+BS/2-40,iy,80,40)}}
const CH=512,chunks=new Map();
function chunk(cx,cy){const k=cx+","+cy;let c=chunks.get(k);if(c){chunks.delete(k);chunks.set(k,c);return c}const sc=PERF?1:Math.min(2,lay.dpr*1.6),B=2;c=document.createElement("canvas");c.width=c.height=Math.ceil((CH+B*2)*sc);const g=c.getContext("2d");g.scale(sc,sc);g.translate(-cx*CH+B,-cy*CH+B);g.beginPath();g.rect(cx*CH-B,cy*CH-B,CH+B*2,CH+B*2);g.clip();drawCity(g,cx*CH-B,cy*CH-B,cx*CH+CH+B,cy*CH+CH+B);
  chunks.set(k,c);if(chunks.size>(PERF?20:30))chunks.delete(chunks.keys().next().value);return c}
// ---------- cars, people, the helicopter ----------
function drawTank(g,c){g.save();g.translate(c.x,c.y);g.rotate(c.a);const l=c.len,w=c.wid,tr=(t*hyp(c.vx,c.vy)*.08)%6;g.fillStyle="rgba(0,0,0,.3)";g.fillRect(-l/2+5,-w/2+6,l,w);
  g.fillStyle="#2a2a24";g.fillRect(-l/2,-w/2,l,8);g.fillRect(-l/2,w/2-8,l,8);g.fillStyle="#4a4a40";for(let x=-l/2+tr;x<l/2;x+=6){g.fillRect(x,-w/2,2,8);g.fillRect(x,w/2-8,2,8)}
  g.fillStyle=c.col;rrp(g,-l/2+3,-w/2+6,l-6,w-12,3);g.fill();g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=1;g.stroke();g.restore();
  g.save();g.translate(c.x,c.y);g.rotate(c.tur??c.a);g.fillStyle="#1f1f1a";g.fillRect(8,-3,30,6);g.fillStyle="#3a3f22";g.beginPath();g.arc(0,0,11,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.15)";g.beginPath();g.arc(-3,-3,5,0,TAU);g.fill();
  if(c.kind==="tank"){g.fillStyle="#fff";g.fillRect(-3,-1,6,2);g.fillRect(-1,-3,2,6)}g.restore()}
function drawCar(g,c){if(c.tank||c.kind==="tank")return drawTank(g,c);if(c.burnt!==undefined||c.wreck>0){const keep=c.col;c.col=c.burnt!==undefined?"#2a2522":mix2(keep,"#3a2a20",.5);drawCarBody(g,c,1);c.col=keep;
    if(c.wreck>0||c.burnt>5){const fl=1+Math.sin(t*30+c.x)*.15;g.globalCompositeOperation="lighter";g.fillStyle="rgba(255,140,40,.55)";g.beginPath();g.arc(c.x,c.y,13*fl,0,TAU);g.fill();g.fillStyle="rgba(255,230,120,.6)";g.beginPath();g.arc(c.x+Math.sin(t*20)*3,c.y,7*fl,0,TAU);g.fill();g.globalCompositeOperation="source-over"}return}
  drawCarBody(g,c,0);if(c.fire>0){const fl=1+Math.sin(t*30)*.2;g.globalCompositeOperation="lighter";g.fillStyle="rgba(255,140,40,.6)";g.beginPath();g.arc(c.x+Math.cos(c.a)*c.len*.3,c.y+Math.sin(c.a)*c.len*.3,10*fl,0,TAU);g.fill();g.globalCompositeOperation="source-over"}}
const mix2=(a,b,k)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,"0")).join("")};
function drawCarBody(g,c,dead){g.save();g.translate(c.x,c.y);g.rotate(c.a);const l=c.len,w=c.wid,vt=c.kind==="pol"&&c.vt!=="pol"?c.vt:c.vt;g.fillStyle="rgba(0,0,0,.32)";rrp(g,-l/2+4,-w/2+5,l,w,6);g.fill();
  // wheels
  g.fillStyle="#141414";for(const sx of[-l*.3,l*.28])for(const sy of[-1,1]){g.fillRect(sx-5,sy*w/2-(sy>0?3:1),10,4)}if(c.wheel){g.fillStyle=c.wheel;for(const sx of[-l*.3,l*.28])for(const sy of[-1,1])g.fillRect(sx-2,sy*w/2-(sy>0?2.5:.5),4,3)}
  const gr=g.createLinearGradient(0,-w/2,0,w/2);gr.addColorStop(0,shade(c.col,.18));gr.addColorStop(.5,c.col);gr.addColorStop(1,shade(c.col,-.25));g.fillStyle=gr;rrp(g,-l/2,-w/2,l,w,vt==="van"?3:6);g.fill();g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=1;g.stroke();
  if(vt==="van"){g.fillStyle=shade(c.col,-.08);g.fillRect(-l/2+2,-w/2+2,l*.62,w-4);g.strokeStyle="rgba(0,0,0,.15)";for(let k=-l/2+6;k<l*.12;k+=5){g.beginPath();g.moveTo(k,-w/2+3);g.lineTo(k,w/2-3);g.stroke()}g.fillStyle="#1d2733";g.fillRect(l*.22,-w/2+3,l*.12,w-6)}
  else{g.fillStyle="#1d2733";g.beginPath();g.moveTo(l*(vt==="sports"?.12:.18),-w/2+3);g.lineTo(l*.34,-w/2+4.5);g.lineTo(l*.34,w/2-4.5);g.lineTo(l*(vt==="sports"?.12:.18),w/2-3);g.closePath();g.fill();
    g.fillStyle="rgba(140,190,230,.35)";g.beginPath();g.moveTo(l*.2,-w/2+4);g.lineTo(l*.3,-w/2+5);g.lineTo(l*.3,-w/2+8);g.lineTo(l*.2,-w/2+7);g.fill();
    g.fillStyle="#1d2733";g.fillRect(-l*.38,-w/2+4,l*.1,w-8);g.fillStyle=shade(c.col,.08);rrp(g,-l*.27,-w/2+3,l*.44,w-6,3);g.fill();
    g.fillStyle="rgba(29,39,51,.85)";g.fillRect(-l*.24,-w/2+1.5,l*.4,1.8);g.fillRect(-l*.24,w/2-3.3,l*.4,1.8);if(vt==="limo"){g.fillRect(-l*.24,-w/2+1.5,l*.4,1.8)}}
  if(vt==="sports"&&!dead){g.fillStyle="rgba(255,255,255,.75)";g.fillRect(-l/2+2,-2.5,l-4,1.6);g.fillRect(-l/2+2,1,l-4,1.6)}
  if(vt==="taxi"&&!dead){g.fillStyle="#222";rrp(g,-5,-5,10,10,2);g.fill();g.fillStyle="#fff7c0";g.fillRect(-3.5,-3.5,7,7);g.fillStyle="#111";for(let k=0;k<4;k++)g.fillRect(-l/2+3+k*4,w/2-3,2,2)}
  if(c.vt==="pol"||c.kind==="pol"&&c.vt==="pol"){g.fillStyle="#f0f0ea";g.fillRect(-l*.12,-w/2+3,l*.3,w-6);if(!dead&&c.driver!==false||c.rb){const on=Math.floor(t*8)%2;g.fillStyle=on?"#ff3a3a":"#3a7bff";g.fillRect(-l*.02,-w/2+2,6,w/2-2);g.fillStyle=on?"#3a7bff":"#ff3a3a";g.fillRect(-l*.02,0,6,w/2-2)}g.fillStyle="#c9252b";g.fillRect(-l/2+2,-1.5,l*.25,3)}
  if(c.kind==="riv"||c.kind==="att"){g.strokeStyle="#d4951a";g.lineWidth=1.5;g.strokeRect(-l/2+3,-w/2+3,l-6,w-6)}
  g.fillStyle="#fff6c8";g.fillRect(l/2-3,-w/2+2,3,4);g.fillRect(l/2-3,w/2-6,3,4);const brk=c===P&&keys.dn;g.fillStyle=brk?"#ff3a2a":"#b8231c";g.fillRect(-l/2,-w/2+2,2.5,4);g.fillRect(-l/2,w/2-6,2.5,4);
  g.fillStyle=shade(c.col,-.3);g.fillRect(l*.12,-w/2-2,3,2.5);g.fillRect(l*.12,w/2-.5,3,2.5);
  if(!dead&&c.hp<(VT[c.vt]?VT[c.vt].hp:100)*.35&&Math.random()<.3&&parts.length<260)parts.push({k:"smoke",x:c.x+Math.cos(c.a)*l*.35,y:c.y+Math.sin(c.a)*l*.35,vx:rr(-8,8),vy:-25,t:1,m:1,r:6});
  g.restore();
  if((c.kind==="pol"&&c.vt==="pol"&&(c.driver||c.rb))&&!PERF&&!dead){const on=Math.floor(t*8)%2,gr2=g.createRadialGradient(c.x,c.y,2,c.x,c.y,60);gr2.addColorStop(0,on?"rgba(255,60,60,.25)":"rgba(60,120,255,.25)");gr2.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr2;g.beginPath();g.arc(c.x,c.y,60,0,TAU);g.fill()}}
function person(g,x,y,a,ph,o){const sw=Math.sin(ph)*3.2;g.save();g.translate(x,y);g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(2,3,8,6,0,0,TAU);g.fill();g.rotate(a);
  if(o.down){g.fillStyle=o.body;g.fillRect(-9,-4,14,8);g.fillStyle="#e8b48c";g.beginPath();g.arc(7,0,4,0,TAU);g.fill();g.restore();return}
  g.fillStyle=o.legs||"#2a2a34";g.beginPath();g.ellipse(sw,-2.6,3.2,1.9,0,0,TAU);g.fill();g.beginPath();g.ellipse(-sw,2.6,3.2,1.9,0,0,TAU);g.fill();
  g.fillStyle=o.body;g.beginPath();g.ellipse(0,0,4.4,7.2,0,0,TAU);g.fill();if(o.shirt){g.fillStyle=o.shirt;g.fillRect(.5,-1.6,3.6,3.2)}
  g.fillStyle=o.arms||o.body;g.beginPath();g.ellipse(-sw*.7,-7,2.8,1.8,0,0,TAU);g.fill();g.beginPath();g.ellipse(sw*.7,7,2.8,1.8,0,0,TAU);g.fill();
  g.fillStyle="#e8b48c";g.beginPath();g.arc(.6,0,3.9,0,TAU);g.fill();g.fillStyle=o.hair||"#2a1a10";g.beginPath();g.arc(-.6,0,3.6,Math.PI*.5,Math.PI*1.5);g.fill();
  if(o.hat==="cap"){g.fillStyle=o.hc;g.beginPath();g.arc(0,0,4.1,0,TAU);g.fill();g.fillRect(2,-3,3.5,6)}else if(o.hat==="fedora"){g.fillStyle=shade(o.hc,.2);g.beginPath();g.arc(0,0,6.2,0,TAU);g.fill();g.fillStyle=o.hc;g.beginPath();g.arc(0,0,3.8,0,TAU);g.fill();g.fillStyle="#c9252b";g.beginPath();g.arc(0,0,4,0,TAU);g.lineWidth=.9;g.strokeStyle="#c9252b";g.stroke()}
  else if(o.hat==="chef"){g.fillStyle="#fff";g.beginPath();g.arc(-.5,0,5,0,TAU);g.fill();g.strokeStyle="#ddd";g.lineWidth=.6;g.stroke()}else if(o.hat==="crown"){g.fillStyle=o.hc;for(let k=0;k<5;k++){const q=k*TAU/5;g.beginPath();g.arc(Math.cos(q)*3.3,Math.sin(q)*3.3,1.6,0,TAU);g.fill()}g.strokeStyle=o.hc;g.lineWidth=1.4;g.beginPath();g.arc(0,0,3.3,0,TAU);g.stroke()}
  if(o.glass){g.fillStyle=o.glass;g.fillRect(3,-2.8,1.6,5.6)}if(o.um){g.fillStyle=o.um;g.globalAlpha=.92;g.beginPath();g.arc(0,0,9,0,TAU);g.fill();g.globalAlpha=1;g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=.7;for(let k=0;k<6;k++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(k*1.05)*9,Math.sin(k*1.05)*9);g.stroke()}}
  g.restore()}
function manLook(){const f=mfS().fit,O=k=>FIT[k].o[f[k]];const j=O("j")[2],h=O("h");return{body:j||O("s")[2],shirt:j?O("s")[2]:null,arms:j||O("s")[2],legs:j==="#ece6d8"?"#ece6d8":"#2a2a34",hair:"#5a3a1a",hat:[null,"cap","fedora","chef","crown"][f.h],hc:h[2],glass:O("g")[2]}}
function drawHeli(g,h){const sx=h.x+60,sy=h.y+80;g.fillStyle="rgba(0,0,0,.22)";g.beginPath();g.ellipse(sx,sy,26,11,Math.atan2(h.vy,h.vx),0,TAU);g.fill();
  g.save();g.translate(h.x,h.y);g.rotate(Math.atan2(h.vy,h.vx));g.fillStyle="#1d2c5a";g.beginPath();g.ellipse(0,0,24,11,0,0,TAU);g.fill();g.fillRect(-46,-3,30,6);g.fillRect(-50,-9,6,18);g.fillStyle="#f0f0ea";g.fillRect(-12,-11,10,22);g.fillStyle="rgba(150,200,240,.7)";g.beginPath();g.ellipse(12,0,9,8,0,0,TAU);g.fill();
  g.restore();g.save();g.translate(h.x,h.y);g.rotate(h.a);g.fillStyle="rgba(30,30,40,.55)";g.fillRect(-46,-2.5,92,5);g.fillRect(-2.5,-46,5,92);g.restore();g.fillStyle="rgba(30,30,40,.12)";g.beginPath();g.arc(h.x,h.y,46,0,TAU);g.fill();
  const on=Math.floor(t*6)%2;g.fillStyle=on?"#ff3a3a":"#3a7bff";g.beginPath();g.arc(h.x,h.y,3,0,TAU);g.fill()}
function drawJet(g,x,y,a,col,shadowOnly,h){const sh=h??1;g.save();g.translate(x+40*sh,y+55*sh);g.rotate(a);g.fillStyle="rgba(0,0,0,.25)";jetPath(g,.8);g.fill();g.restore();if(shadowOnly)return;
  g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;jetPath(g,1);g.fill();g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=1;g.stroke();g.fillStyle="#2b3a4a";g.beginPath();g.ellipse(12,0,7,3.5,0,0,TAU);g.fill();
  g.fillStyle="rgba(255,170,60,.9)";g.beginPath();g.moveTo(-26,-4);g.lineTo(-36-Math.random()*8,0);g.lineTo(-26,4);g.fill();g.fillStyle="#c9252b";g.fillRect(-20,-17,6,4);g.fillStyle="#1d7a4b";g.fillRect(-20,13,6,4);g.restore()}
function jetPath(g,k){g.beginPath();g.moveTo(28*k,0);g.lineTo(6*k,-5*k);g.lineTo(-6*k,-23*k);g.lineTo(-14*k,-23*k);g.lineTo(-10*k,-5*k);g.lineTo(-22*k,-6*k);g.lineTo(-28*k,-13*k);g.lineTo(-30*k,-13*k);g.lineTo(-27*k,0);g.lineTo(-30*k,13*k);g.lineTo(-28*k,13*k);g.lineTo(-22*k,6*k);g.lineTo(-10*k,5*k);g.lineTo(-14*k,23*k);g.lineTo(-6*k,23*k);g.lineTo(6*k,5*k);g.closePath()}
function ring(g,p,col,label,pulse,r0=40){const r=r0+Math.sin(t*4)*3*pulse;g.strokeStyle=col;g.lineWidth=5;g.globalAlpha=.9;g.beginPath();g.arc(p.x,p.y,r,0,TAU);g.stroke();g.globalAlpha=.18;g.fillStyle=col;g.fill();g.globalAlpha=1;
  if(label)tag(g,label,p.x,p.y-r-8)}
function tag(g,s,x,y,c="#fff",sz=14){g.font=`700 ${sz}px 'DM Sans',sans-serif`;g.textAlign="center";g.lineWidth=4;g.strokeStyle="rgba(0,0,0,.65)";g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function marker(g,d,z){const pul=1+Math.sin(t*3+d.x)*.08,r=13*pul;g.fillStyle="rgba(0,0,0,.35)";g.beginPath();g.arc(d.x+2,d.y+3,r,0,TAU);g.fill();g.fillStyle=d.col;g.beginPath();g.arc(d.x,d.y,r,0,TAU);g.fill();g.fillStyle="rgba(20,20,26,.9)";g.beginPath();g.arc(d.x,d.y,r-2.5,0,TAU);g.fill();
  g.font="13px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(d.ic,d.x,d.y+1);g.textBaseline="alphabetic";const rf=me();if(rf&&near(d,rf)<200)tag(g,N(d.n),d.x,d.y-r-6,"#fff",12)}
function cannolo(g,c){const b=Math.sin(t*3+c.x)*2;g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(c.x+2,c.y+5,8,3,0,0,TAU);g.fill();g.save();g.translate(c.x,c.y+b);g.rotate(-.5);
  g.globalCompositeOperation="lighter";const gr=g.createRadialGradient(0,0,1,0,0,18);gr.addColorStop(0,"rgba(255,220,120,.5)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(-18,-18,36,36);g.globalCompositeOperation="source-over";
  g.fillStyle="#d9a030";rrp(g,-10,-4,20,8,4);g.fill();g.fillStyle="#fff6e0";g.beginPath();g.ellipse(-10,0,2.5,4,0,0,TAU);g.fill();g.beginPath();g.ellipse(10,0,2.5,4,0,0,TAU);g.fill();g.fillStyle="#ffe27a";g.fillRect(-6,-3,2,6);g.fillRect(0,-3,2,6);g.restore()}
// ---------- day, night and rain ----------
function darkness(){const h=tod/60;if(h>=21||h<5)return .66;if(h>=18.5)return(h-18.5)/2.5*.66;if(h<7.5)return(7.5-h)/2.5*.66;return 0}
const nc=document.createElement("canvas");
function nightLayer(g,W,H,z,vx0,vy0,vx1,vy1){const d=darkness();const h=tod/60;if(h>17&&h<20||h>5&&h<7.5){g.fillStyle=`rgba(255,120,40,${.07*(1-Math.abs((h>12?18.5:6.2)-h))})`;g.fillRect(0,0,W,H)}if(d<.02)return;
  if(nc.width!==W||nc.height!==H){nc.width=W;nc.height=H}const n=nc.getContext("2d");n.globalCompositeOperation="source-over";n.clearRect(0,0,W,H);n.fillStyle=`rgba(6,10,32,${d})`;n.fillRect(0,0,W,H);n.globalCompositeOperation="destination-out";
  const S2=(x,y)=>[(x-vx0)*z,(y-vy0)*z],light=(x,y,r,a=1)=>{const[sx,sy]=S2(x,y),rz=r*z;if(sx<-rz||sy<-rz||sx>W+rz||sy>H+rz)return;const q=n.createRadialGradient(sx,sy,0,sx,sy,rz);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(1,"rgba(0,0,0,0)");n.fillStyle=q;n.fillRect(sx-rz,sy-rz,rz*2,rz*2)};
  for(const l of LAMPS)if(l.x>vx0-100&&l.x<vx1+100&&l.y>vy0-100&&l.y<vy1+100)light(l.x,l.y,95,.85);
  const beams=c=>{if(c.burnt!==undefined||c.wreck>0||c.kind==="park"||c.jet)return;const fx=Math.cos(c.a),fy=Math.sin(c.a);for(let k=1;k<=3;k++)light(c.x+fx*(c.len*.5+k*28),c.y+fy*(c.len*.5+k*28),26+k*12,.55)};
  for(const c of cars)if(c.x>vx0-150&&c.x<vx1+150&&c.y>vy0-150&&c.y<vy1+150)beams(c);if(P)beams(P);if(onFoot)light(man.x,man.y,45,.6);if(heli)light(heli.x,heli.y,120,1);
  for(const p of PROPS)if(mfS().pr[p.id])light(p.x,p.y,70,.7);light(VILLA.x,VILLA.y,90,.8);
  n.globalCompositeOperation="source-over";g.drawImage(nc,0,0,W,H);
  g.globalCompositeOperation="lighter";for(const l of LAMPS){if(l.x<vx0-40||l.x>vx1+40||l.y<vy0-40||l.y>vy1+40)continue;const[sx,sy]=S2(l.x,l.y),q=g.createRadialGradient(sx,sy,0,sx,sy,30*z);q.addColorStop(0,`rgba(255,210,140,${.35*d})`);q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(sx-30*z,sy-30*z,60*z,60*z)}
  if(heli){const[sx,sy]=S2(heli.x,heli.y),q=g.createRadialGradient(sx,sy,0,sx,sy,120*z);q.addColorStop(0,`rgba(230,240,255,${.25*d})`);q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(sx-120*z,sy-120*z,240*z,240*z)}g.globalCompositeOperation="source-over"}
function rainLayer(g,W,H){const r=wx.rain;if(r<.05)return;g.fillStyle=`rgba(50,60,80,${.16*r})`;g.fillRect(0,0,W,H);g.strokeStyle=`rgba(200,215,235,${.45*r})`;g.lineWidth=1.2;g.beginPath();const n=Math.round((PERF?50:140)*r);
  for(let i=0;i<n;i++){const x=((i*137.5+t*-160)%W+W)%W,y=((i*71.3+t*920)%(H+40))-20;g.moveTo(x,y);g.lineTo(x-4,y+16)}g.stroke();g.strokeStyle=`rgba(220,230,245,${.35*r})`;
  for(let i=0;i<Math.round(14*r);i++){const k=(t*2+i*.37)%1,x=hsh(i,Math.floor(t*2+i*.37))*W,y=hsh(Math.floor(t*2+i*.37),i)*H;g.beginPath();g.ellipse(x,y,k*9,k*4,0,0,TAU);g.stroke()}}
// ---------- render ----------
let dToast={s:"",t:0},rTxt={s:"",t:0};function showDist(d){dToast={s:N(DN[d]),t:3}}
const isCar=o=>o&&o.vt!==undefined;
function render(dt){const g=cv.getContext("2d"),{W,H,dpr}=lay;if(!W)return;const big=bigMap;const ref=me(),spd=hyp(ref.vx,ref.vy);
  const b0=cl(Math.min(W,H)/560,.7,1.6),tz=onFoot?b0*1.5:P.jet?b0*.62:b0*1.1*(1-Math.min(.25,spd/statsOf(P).max*.25));cam.z+=(tz-cam.z)*.06;
  const lx=ref.x+ref.vx*(onFoot?.12:.35),ly=ref.y+ref.vy*(onFoot?.12:.35);cam.x+=(lx-cam.x)*.12;cam.y+=(ly-cam.y)*.12;
  const z=cam.z,vx0=cam.x-W/2/z,vy0=cam.y-H/2/z,vx1=cam.x+W/2/z,vy1=cam.y+H/2/z,inV=(o,m=60)=>o.x>vx0-m&&o.x<vx1+m&&o.y>vy0-m&&o.y<vy1+m;
  const shx=shake>0&&!PERF?(Math.random()-.5)*14*shake:0,shy=shake>0&&!PERF?(Math.random()-.5)*14*shake:0;g.setTransform(dpr*z,0,0,dpr*z,dpr*(W/2-cam.x*z+shx),dpr*(H/2-cam.y*z+shy));
  for(let cy=Math.floor(vy0/CH);cy<=Math.floor(vy1/CH);cy++)for(let cx=Math.floor(vx0/CH);cx<=Math.floor(vx1/CH);cx++)g.drawImage(chunk(cx,cy),cx*CH-2,cy*CH-2,CH+4,CH+4);
  if(wx.rain>.3){g.fillStyle=`rgba(120,150,190,${.08*wx.rain})`;g.fillRect(vx0,vy0,vx1-vx0,vy1-vy0)}
  for(const sc of scorch){const a=Math.min(1,sc.t/5),gr=g.createRadialGradient(sc.x,sc.y,2,sc.x,sc.y,sc.r);gr.addColorStop(0,`rgba(15,10,8,${.7*a})`);gr.addColorStop(.7,`rgba(30,20,15,${.35*a})`);gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.beginPath();g.arc(sc.x,sc.y,sc.r,0,TAU);g.fill()}
  g.fillStyle="rgba(20,20,20,.35)";for(const s of skids){g.globalAlpha=Math.min(1,s.t/2)*.6;g.fillRect(s.x-2,s.y-2,4,4)}g.globalAlpha=1;
  const m=mfS();for(let i=0;i<CANNOLI.length;i++)if(!m.cn.includes(i)&&inV(CANNOLI[i]))cannolo(g,CANNOLI[i]);
  ring(g,ARMY,"#9bb35a",near(ARMY,ref)<300?(P&&P.tank?L("Return the tank","Restituisci il carro"):L("Army depot: take the tank","Caserma: prendi il carro")):"",0,30);if(tankHome)drawTank(g,{x:TANKSPOT.x,y:TANKSPOT.y,a:-Math.PI/2,tur:-Math.PI/2,len:54,wid:32,col:"#5f6b3a",vx:0,vy:0});
  ring(g,AIRSTRIP,"#9bb35a",near(AIRSTRIP,ref)<300?(P&&P.jet?L("Land the jet","Atterra col caccia"):L("Airstrip: take the jet","Pista: prendi il caccia")):"",0,30);
  if(mis||job){const tg=target();if(job&&job.ty==="col")job.left.forEach(s=>ring(g,s,"#5fd37a",N(s.n),1));else if(tg){if(isCar(tg))ring(g,tg,"#5fd37a","",1,tg.len*.75);else ring(g,tg,job&&job.ty==="race"?"#ff6a5a":"#5fd37a",N(tg.n),1)}
    if(mis&&mis.M.steps[mis.k]&&mis.wait>0){const s=curStep(),p=LOC[s.at],need=s.heist?(mis.crew&&mis.crew.hack===0?5:8):s.sec;if(p){g.fillStyle="rgba(0,0,0,.6)";g.fillRect(p.x-32,p.y+50,64,9);g.fillStyle="#f0c040";g.fillRect(p.x-31,p.y+51,62*Math.min(1,mis.wait/need),7)}}
    if(job&&job.ty==="get"&&job.stage===0&&job.wait>0){g.fillStyle="rgba(0,0,0,.6)";g.fillRect(BANK.x-30,BANK.y+48,60,8);g.fillStyle="#f0c040";g.fillRect(BANK.x-29,BANK.y+49,58*Math.min(1,job.wait/3),6)}
    if(job&&job.ty==="taxi"&&job.stage===0&&job.wait>0){g.fillStyle="#f0c040";g.fillRect(job.from.x-29,job.from.y+49,58*Math.min(1,job.wait/1.2),6)}}
  else ring(g,VILLA,"#f0c040","",1,34);
  for(const d of DOORS)if(inV(d))marker(g,d,z);
  for(const p of peds){const q=pedPos(p),x=q.x+p.ox,y=q.y+p.oy;if(!inV({x,y},20))continue;const q2=pedPos({b:p.b,p:p.p+p.s*.05});person(g,x,y,p.pan>0?Math.atan2(p.vy,p.vx):Math.atan2(q2.y-q.y,q2.x-q.x),p.p*.35,{body:p.c,hair:p.hair,um:wx.rain>.4?p.um:null})}
  for(const r of runners)person(g,r.x,r.y,Math.atan2(r.vy,r.vx),t*16,{body:r.c});
  for(const c of cars)if(inV(c))drawCar(g,c);if(P&&!P.jet){g.strokeStyle=`rgba(255,255,255,${.35+Math.sin(t*5)*.15})`;g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,P.len*.72,0,TAU);g.stroke();drawCar(g,P)}
  if(onFoot){g.strokeStyle=`rgba(255,255,255,${.4+Math.sin(t*5)*.15})`;g.lineWidth=1.6;g.beginPath();g.arc(man.x,man.y,13,0,TAU);g.stroke();person(g,man.x,man.y,man.a,man.walk,{...manLook(),down:man.down>0});const nc2=nearestCar();if(nc2&&!$("mfOv").innerHTML)tag(g,L("E: get in","E: sali"),nc2.x,nc2.y-nc2.len*.6,"#ffe9a0",12)}
  if(bustT>0){g.fillStyle="rgba(0,0,0,.6)";g.fillRect(ref.x-26,ref.y-34,52,7);g.fillStyle="#ff6a5a";g.fillRect(ref.x-25,ref.y-33,50*Math.min(1,bustT/1.6),5)}
  if(jetHome)drawJet(g,JETSPOT.x,JETSPOT.y,-Math.PI/2,JET.c,false,.08);
  for(const bm of bombs){const k=1-bm.t/.6;g.fillStyle=`rgba(0,0,0,${.15+k*.35})`;g.beginPath();g.arc(bm.x,bm.y,4+k*9,0,TAU);g.fill();g.strokeStyle=`rgba(255,80,60,${.4+k*.5})`;g.lineWidth=2;g.beginPath();g.arc(bm.x,bm.y,40,0,TAU);g.stroke()}
  for(const sh of shells){g.fillStyle="#222";g.beginPath();g.arc(sh.x,sh.y,4,0,TAU);g.fill()}
  for(const q of parts){const a=q.t/q.m;if(q.k==="smoke"){g.globalAlpha=Math.min(.55,a*.7);g.fillStyle="#5a5552";g.beginPath();g.arc(q.x,q.y,q.r*(1.8-a),0,TAU);g.fill()}}g.globalAlpha=1;
  g.globalCompositeOperation="lighter";for(const q of parts){const a=q.t/q.m;if(q.k==="fire"){g.globalAlpha=Math.min(1,a*1.6);g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r*(.5+a*.7),0,TAU);g.fill()}
    else if(q.k==="flash"){const gr=g.createRadialGradient(q.x,q.y,1,q.x,q.y,q.r);gr.addColorStop(0,`rgba(255,255,230,${a})`);gr.addColorStop(1,"rgba(255,200,120,0)");g.globalAlpha=1;g.fillStyle=gr;g.beginPath();g.arc(q.x,q.y,q.r,0,TAU);g.fill()}
    else if(q.k==="spark"){g.globalAlpha=a;g.strokeStyle="#ffd34d";g.lineWidth=2;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.03,q.y-q.vy*.03);g.stroke()}}g.globalCompositeOperation="source-over";g.globalAlpha=1;
  for(const q of parts)if(q.k==="ring"){const a=q.t/q.m;g.globalAlpha=a;g.strokeStyle="rgba(255,240,210,.9)";g.lineWidth=4*a+1;g.beginPath();g.arc(q.x,q.y,q.r*(1-a)+10,0,TAU);g.stroke()}g.globalAlpha=1;
  for(const f of fx)if(f.puff){f.x+=f.vx*.016;f.y+=f.vy*.016;g.globalAlpha=Math.min(1,f.t*2)*.8;g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,6+(1-f.t)*14,0,TAU);g.fill()}g.globalAlpha=1;
  for(const f of fx){if(f.puff)continue;g.globalAlpha=Math.min(1,f.t*2);tag(g,f.s,f.x,f.y-(1.1-f.t)*30,f.c,15)}g.globalAlpha=1;
  if(P&&P.jet){drawJet(g,P.x,P.y,P.a,JET.c,false,1)}for(const j of jets)drawJet(g,j.x,j.y,j.a,"#4a5560",false,1);if(heli)drawHeli(g,heli);
  // screen space
  g.setTransform(dpr,0,0,dpr,0,0);nightLayer(g,W,H,z,vx0,vy0,vx1,vy1);if(!big)INK.show(g,"noir",null,{t});rainLayer(g,W,H);hud(g,W,H,z,ref,spd,dt)}
function hud(g,W,H,z,ref,spd,dt){const tg=mis||job?target():VILLA;
  if(tg){const sx=(tg.x-cam.x)*z+W/2,sy=(tg.y-cam.y)*z+H/2;if(sx<20||sy<20||sx>W-20||sy>H-20){const a=Math.atan2(sy-H/2,sx-W/2),mm=Math.min((W/2-34)/Math.abs(Math.cos(a)||1e-9),(H/2-34)/Math.abs(Math.sin(a)||1e-9)),ax=W/2+Math.cos(a)*mm,ay=H/2+Math.sin(a)*mm;
    g.save();g.translate(ax,ay);g.rotate(a);g.fillStyle=mis||job?"#5fd37a":"#f0c040";g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=2;g.beginPath();g.moveTo(16,0);g.lineTo(-10,-11);g.lineTo(-5,0);g.lineTo(-10,11);g.closePath();g.fill();g.stroke();g.restore()}}
  const line=jobLine(),tm=mis&&curStep()&&curStep().time?mis.tl:job&&job.time&&job.ty!=="race"?job.tl:0;g.font="700 14px 'DM Sans',sans-serif";const tw=Math.min(W-24,g.measureText(line).width+(tm?70:0)+28);g.fillStyle="rgba(10,10,14,.74)";rrp(g,W/2-tw/2,10,tw,32,16);g.fill();g.fillStyle="#fff";g.textAlign="left";g.fillText(line,W/2-tw/2+14,31,tw-28-(tm?60:0));
  if(tm){const s=Math.max(0,Math.ceil(tm));g.fillStyle=s<15?"#ff8a7a":"#f0c040";g.textAlign="right";g.fillText(`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`,W/2+tw/2-14,31)}
  if(mis&&mis.pass){g.fillStyle="rgba(10,10,14,.74)";rrp(g,W/2-90,48,180,22,11);g.fill();g.fillStyle="#fff";g.font="700 12px 'DM Sans',sans-serif";g.textAlign="left";g.fillText(L("Judge's mood","Umore del giudice"),W/2-80,63);g.fillStyle="rgba(255,255,255,.2)";g.fillRect(W/2+8,55,72,8);g.fillStyle=mis.mood>50?"#5fd37a":mis.mood>25?"#f0c040":"#ff6a5a";g.fillRect(W/2+8,55,72*mis.mood/100,8)}
  g.textAlign="right";g.font="900 24px 'DM Sans',sans-serif";for(let i=0;i<5;i++){const on=i<wanted,fl=on&&lostT>0&&Math.floor(t*4)%2;g.fillStyle=on?(fl?"#fff":"#f0c040"):"rgba(255,255,255,.22)";g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=3;g.strokeText("★",W-14-i*26,72);g.fillText("★",W-14-i*26,72)}
  const hh=Math.floor(tod/60),mi=Math.floor(tod%60),clk=`${String(hh).padStart(2,"0")}:${String(mi).padStart(2,"0")} ${darkness()>.3?"🌙":"☀️"}${wx.rain>.4?" 🌧":""}`;g.font="800 15px 'DM Mono',monospace";g.lineWidth=4;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(clk,W-14,96);g.fillStyle="#fff";g.fillText(clk,W-14,96);
  if(P&&radio.on&&!P.jet){const s="📻 "+STA[radio.i].n;g.font="700 12px 'DM Sans',sans-serif";g.strokeText(s,W-14,116);g.fillStyle="#ffe9a0";g.fillText(s,W-14,116)}
  if(dToast.t>0){dToast.t-=dt;g.globalAlpha=Math.min(1,dToast.t);const dy=W<600?H*.42:82;g.textAlign=W<600?"center":"left";g.font=`400 ${W<600?24:30}px 'Abril Fatface',serif`;g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.55)";const dx=W<600?W/2:16;g.strokeText(dToast.s,dx,dy);g.fillStyle="#fff6dc";g.fillText(dToast.s,dx,dy);g.globalAlpha=1}
  if(rTxt.t>0){rTxt.t-=dt;g.globalAlpha=Math.min(1,rTxt.t);g.font="600 12.5px 'DM Sans',sans-serif";const w2=Math.min(W*.6,g.measureText(rTxt.s).width+24);g.fillStyle="rgba(10,10,14,.7)";rrp(g,W-w2-12,124,w2,26,13);g.fill();g.fillStyle="#ffe9a0";g.textAlign="right";g.fillText(rTxt.s,W-24,141,w2-24);g.globalAlpha=1}
  // speed and health, or the on-foot hint
  g.textAlign="right";if(P){g.font="800 22px 'DM Mono',monospace";g.fillStyle="#fff";g.strokeStyle="rgba(0,0,0,.6)";g.lineWidth=4;const kmh=Math.round(spd*.36);g.strokeText(kmh+" km/h",W-16,H-30);g.fillText(kmh+" km/h",W-16,H-30);
    if(!P.tank&&!P.jet){const mx=statsOf(P).hp,k=cl(P.hp/mx,0,1);g.fillStyle="rgba(0,0,0,.5)";g.fillRect(W-126,H-22,110,8);g.fillStyle=k>.5?"#5fd37a":k>.25?"#f0c040":"#ff5a4a";g.fillRect(W-125,H-21,108*k,6)}}
  const hint=onFoot?L("WASD walk · Shift run · E get in a car · M map","WASD cammina · Shift corri · E sali in auto · M mappa"):P.jet?L("Up/Down throttle · F fire","Su/Giù gas · F spara"):L("E get out · R radio · H horn · M map","E scendi · R radio · H clacson · M mappa");
    if(!COARSE){g.font="600 12px 'DM Sans',sans-serif";g.textAlign="center";g.fillStyle="rgba(255,255,255,.75)";g.strokeStyle="rgba(0,0,0,.6)";g.lineWidth=3;g.strokeText(hint,W/2,H-12);g.fillText(hint,W/2,H-12)}
  if(W<600)minimapAt(g,10,52,Math.min(150,W*.36));else minimap(g,12,H,Math.min(230,W*.3),false);if(bigMap)fullMap(g,W,H)}
function mapDraw(g,mx,my,mw,mh,big){const k=mw/MW;g.fillStyle="#2f86a6";g.fillRect(mx-6,my-6,mw+12,mh+12);g.fillStyle="#56575c";g.fillRect(mx,my,mw,mh);
  for(const b of blocks){const sp={villa:"#d4951a",bank:"#e8e2d4",garage:"#58b4cf",park:"#6f9a4a",piazza:"#bdb4a2",army:"#7d8a5a",casino:"#c58aff",club:"#c58aff"}[b.t];g.fillStyle=sp||DCOL[b.d];g.fillRect(mx+b.x*k,my+b.y*k,BS*k,BS*k)}
  const dot=(p,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(mx+p.x*k,my+p.y*k,r,0,TAU);g.fill()};
  if(big){g.textAlign="center";for(const[d,[bi,bj]]of Object.entries({old:[1.5,1],down:[5.5,3.5],hills:[10,1],ind:[1.5,5.5],port:[6.5,6.6],beach:[10.5,5.6]})){const cx=(bi*BK+1)*T+BS/2,cy=(bj*BK+1)*T+BS/2;g.font=`400 ${Math.round(mw/40)}px 'Abril Fatface',serif`;g.lineWidth=4;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(N(DN[d]),mx+cx*k,my+cy*k);g.fillStyle="#fff";g.fillText(N(DN[d]),mx+cx*k,my+cy*k)}
    g.font="16px sans-serif";g.textBaseline="middle";for(const d of DOORS){dot(d,"rgba(10,10,14,.8)",11);g.fillText(d.ic,mx+d.x*k,my+d.y*k+1)}g.textBaseline="alphabetic"}else for(const d of DOORS)dot(d,d.col,2.6);
  const tg=mis||job?target():VILLA;if(job&&job.ty==="col")job.left.forEach(s=>dot(s,"#5fd37a",big?7:4));else if(tg)dot(tg,mis||job?"#5fd37a":"#f0c040",big?8:4.5);
  for(const c of cars)if(c.kind==="tank")dot(c,"#9bb35a",big?6:4);else if(c.kind==="pol"&&c.driver!==false)dot(c,Math.floor(t*6)%2?"#ff3a3a":"#3a7bff",big?5:3);else if(c.kind==="riv"||c.kind==="att"||c.tgt)dot(c,"#ff9a2a",big?5:3.5);else if(c.mine)dot(c,"#fff",big?4:2.5);
  if(heli)dot(heli,"#3a7bff",big?7:4);for(const j of jets)dot(j,"#ff3a3a",4);const r=me();g.save();g.translate(mx+r.x*k,my+r.y*k);g.rotate(onFoot?man.a:P.a);g.fillStyle="#fff";g.strokeStyle="#000";g.lineWidth=1;const s=big?9:6;g.beginPath();g.moveTo(s,0);g.lineTo(-s*.7,-s*.7);g.lineTo(-s*.7,s*.7);g.closePath();g.fill();g.stroke();g.restore()}
const COARSE=matchMedia("(pointer:coarse)").matches;
function minimapAt(g,mx,my,mw){const mh=mw*MH/MW;g.save();g.beginPath();rrp(g,mx-4,my-4,mw+8,mh+8,8);g.clip();mapDraw(g,mx,my,mw,mh,false);g.restore();g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=2;rrp(g,mx-4,my-4,mw+8,mh+8,8);g.stroke()}
function minimap(g,mx,H,mw){const mh=mw*MH/MW,my=H-mh-26;g.save();g.beginPath();rrp(g,mx-4,my-4,mw+8,mh+8,8);g.clip();mapDraw(g,mx,my,mw,mh,false);g.restore();g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=2;rrp(g,mx-4,my-4,mw+8,mh+8,8);g.stroke()}
function fullMap(g,W,H){g.fillStyle="rgba(8,10,16,.82)";g.fillRect(0,0,W,H);const pad=30,mw=Math.min(W-pad*2,(H-pad*2-30)*MW/MH),mh=mw*MH/MW,mx=(W-mw)/2,my=(H-mh)/2+10;mapDraw(g,mx,my,mw,mh,true);
  tag(g,L("Map of the island · M to close","Mappa dell'isola · M per chiudere"),W/2,my-14,"#fff",15)}
// ---------- the radio ----------
const STA=[{n:"Radio Vesuvio",dj:[["Radio Vesuvio! A tarantella so fast your nonna will dance.","Radio Vesuvio! Una tarantella così veloce che balla anche la nonna."],["Traffic: the Old Town is jammed. As always. Since 1450.","Traffico: il centro storico è bloccato. Come sempre. Dal 1450."],["Dedication from the Don, to whoever keeps stealing his cannoli.","Dedica del Don, per chi continua a rubargli i cannoli."]]},
  {n:"Dueck FM",dj:[["Dueck FM: all hits, no misses. Except the Rossis.","Dueck FM: solo successi. Tranne i Rossi."],["News: a tank was seen downtown. The army says it's 'fine'.","Notizie: un carro armato in centro. L'esercito dice che 'va tutto bene'."],["Weather: sun, maybe rain, maybe both. It's an island.","Meteo: sole, forse pioggia, forse tutti e due. È un'isola."]]},
  {n:"Lounge Mafioso",dj:[["Lounge Mafioso. Smooth music for people who don't ask questions.","Lounge Mafioso. Musica morbida per chi non fa domande."],["Ladies and gentlemen, the band would like to remind you: they saw nothing.","Signore e signori, la band ricorda: non hanno visto niente."]]},
  {n:"",off:1}];
STA[3].n=L("Radio off","Radio spenta");
const radio={i:Math.floor(Math.random()*3),on:false,next:0,step:0,djT:30};
const NT=n=>440*Math.pow(2,(n-69)/12);
function radioOn(){if(P&&!P.jet&&!P.tank){radio.on=true;radio.next=0;if(!STA[radio.i].off)rTxt={s:"📻 "+pick(STA[radio.i].dj).map(x=>x)[LANG==="it"?1:0],t:4}}}
function radioOff(){radio.on=false}
function cycleRadio(){if(!P||P.jet||P.tank)return;radio.i=(radio.i+1)%STA.length;radio.on=true;radio.next=0;radio.step=0;SFX.hiss(.12,3000,.6,.04);STA[3].n=L("Radio off","Radio spenta");rTxt={s:STA[radio.i].off?"📻 "+STA[3].n:"📻 "+STA[radio.i].n+": "+pick(STA[radio.i].dj)[LANG==="it"?1:0],t:4}}
function radioTick(dt){if(!radio.on||!open||S.mute||STA[radio.i].off||!P||$("mfOv").innerHTML)return;radio.djT-=dt;if(radio.djT<=0){radio.djT=rr(40,70);rTxt={s:"📻 "+pick(STA[radio.i].dj)[LANG==="it"?1:0],t:4}}
  const now=performance.now()/1000;if(!radio.next||radio.next<now-.2)radio.next=now+.05;let guard=0;while(radio.next<now+.3&&guard++<16){const d=playStep(radio.i,radio.step,Math.max(0,radio.next-now));radio.step++;radio.next+=d}}
function playStep(st,i,w){const v=.9;
  if(st===0){const dur=.17,bar=Math.floor(i/6)%4,b=i%6,ch=[[57,60,64],[52,56,59],[57,60,64],[50,53,57]][bar];const root=ch[0]-12;
    if(b===0||b===3)SFX.tone(NT(root-12),.16,"sine",.05*v,w);const n=ch[[0,1,2,1,2,1][b]]+12;SFX.tone(NT(n),.12,"triangle",.022*v,w);if(b%2===0)SFX.tone(NT(n),.05,"triangle",.012*v,w+.085);if(b===2||b===5)SFX.hiss(.03,5000,1,.02*v,w);return dur}
  if(st===1){const dur=.127,bar=Math.floor(i/16)%4,b=i%16,ch=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]][bar];
    if(b===0||b===8)SFX.tone(70,.12,"sine",.08*v,w,40);if(b===4||b===12)SFX.hiss(.08,1800,.8,.05*v,w);if(b%2===0)SFX.hiss(.02,8000,1,.018*v,w);
    if([0,6,8,14].includes(b))SFX.tone(NT(ch[0]-24),.11,"square",.02*v,w);if(b===4||b===12)for(const n of ch)SFX.tone(NT(n),.09,"triangle",.012*v,w);
    const mel=[0,2,3,6,8,10,11,14];if(mel.includes(b)){const k=mel.indexOf(b);SFX.tone(NT(ch[(k+bar)%3]+12+(k===5?2:0)),.11,"square",.012*v,w)}return dur}
  const dur=.375,bar=Math.floor(i/8)%4,b=i%8,ch=[[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,61,64,67]][bar],sw=b%2?.08:0;
  if(b%2===0)SFX.tone(NT(ch[[0,2,1,3][b/2]]-12),.34,"sine",.06*v,w);if(b===0||b===5)for(const n of ch)SFX.tone(NT(n),1.1,"triangle",.009*v,w+sw);SFX.hiss(.06,4200,.6,.012*v,w+sw);
  if(b===3||b===6)SFX.tone(NT(ch[3]+12+(b===6?2:0)),.3,"sine",.014*v,w+sw);return dur+(b%2?-.06:.06)}
// ---------- cards: talk, buildings, shops ----------
function card(html,wide){$("mfOv").innerHTML=`<div class="tdcard mfcard${wide?" wide":""}">${html}</div>`}
function closeCard(){$("mfOv").innerHTML="";talkQ=null}
const talkOpen=()=>!!talkQ;
function talk(lines,cb){talkQ={lines,i:0,cb};drawTalk()}
function drawTalk(){const q=talkQ,l=q.lines[q.i];card(`<div class="mftalk"><div class="mfwho">${l[0]==="Don Dueck"?`<span class="mfdon" style="background-image:url(${FACE})"></span>`:""}<b>${l[0]}</b></div><p>“${LANG==="it"?l[2]:l[1]}”</p></div><button class="tdbig" data-talk>${q.i<q.lines.length-1?L("Next ▸","Avanti ▸"):L("Let's go","Andiamo")}</button>`)}
function openDoor(d){const m=mfS();if(P){P.vx*=.2;P.vy*=.2}else{man.vx=man.vy=0}
  if(d===VILLA)return showVilla();if(d===SAFE)return showSafe();if(GARAGES.includes(d))return showGarage();if(d===LOC.tailor)return showTailor();
  if(d===LOC.casino)return card(`<h2>${L("The <i>Casinò</i>","Il <i>Casinò</i>")}</h2><p>${L("Roulette, blackjack, slots and the horses. Going in takes you to the casino (you'll leave the island for now).","Roulette, blackjack, slot e cavalli. Entrando vai al casinò (lasci l'isola per ora).")}</p><div class="mfrow"><button class="tdbig" data-casino>${L("Go in","Entra")}</button><button class="tdbig alt" data-x>${L("Not now","Non ora")}</button></div>`);
  const p=PROPS.find(q=>q===d);if(p)return showProp(p)}
function showVilla(){const m=mfS(),next=MIS[m.st];offers=offers||makeOffers();const r=rankI();
  card(`<h2>${L("The Don <i>has work</i>","Il Don <i>ha del lavoro</i>")}</h2><p>${L("\"Sit, sit. Have a cannolo.\"","\"Siediti, siediti. Prendi un cannolo.\"")}</p>
    ${job||mis?`<p class="mfnote">${L("Finish (or abandon) your current job first.","Finisci (o abbandona) prima il lavoro in corso.")}</p>`:`
    <div class="mfoffers">${next?`<button class="mfoff story" data-mis="${m.st}"><em>${L(`Story · Act ${next.act} · mission ${m.st+1} of ${MIS.length}`,`Storia · Atto ${next.act} · missione ${m.st+1} di ${MIS.length}`)}</em><b>${N(next.n)}</b><span>+${fmt(storyPay(next))}${next.heist?" "+L("(before the crew's cut)","(prima della parte della squadra)"):""} · ${L("respect","rispetto")} +${next.rep}</span></button>`
      :`<button class="mfoff story" data-mis="${MIS.length-1}"><em>${L("You are the Don now","Ora il Don sei tu")}</em><b>${L("Plan another heist","Prepara un altro colpo")}</b><span>${L("Best take","Bottino migliore")}: ${fmt(m.heist)}</span></button>`}
    ${offers.map((o,i)=>`<button class="mfoff" data-job="${i}"><b>${N(JOBN[o.ty])}</b><small>${jobDesc(o)}</small><span>+${fmt(o.pay)} · ${L("respect","rispetto")} +${o.rep}${o.time?` · ${Math.round(o.time)}s`:""}</span></button>`).join("")}</div>
    <p class="mfnote">${r<1?L("Reach Soldier for bank jobs and car exports, Capo for street races.","Diventa Soldato per i colpi in banca e le esportazioni, Capo per le corse."):r<2?L("Reach Capo for street races.","Diventa Capo per le corse."):""}</p>`}
    <button class="tdbig alt" data-x>${L("Not now, Don","Non ora, Don")}</button>`,true)}
function showSafe(){const m=mfS(),dk=darkness()>.3;
  card(`<h2>${L("Your <i>safehouse</i>","Il tuo <i>rifugio</i>")}</h2><p>${L("A small flat above the laundry. It smells of basil and engine oil.","Un piccolo appartamento sopra la lavanderia. Profuma di basilico e olio motore.")}</p>
    <div class="mfgrid"><button class="mfoff" data-sleep><b>${dk?L("Sleep until morning","Dormi fino al mattino"):L("Sleep until night","Dormi fino a sera")}</b><small>${L("Skip to","Salta alle")} ${dk?"08:00":"21:00"}</small></button>
    <button class="mfoff" data-mycar><b>${L("Bring my car round","Porta fuori la mia auto")}</b><small>${N(CARS[m.car].n)}</small></button></div>
    <h3>${L("Your garage","Il tuo garage")}</h3><div class="mfgrid">${m.own.map(i=>`<button class="mfoff${i===m.car?" on":""}" data-usecar="${i}"><b>${N(CARS[i].n)}</b><small>${i===m.car?L("Selected","Selezionata"):L("Use this one","Usa questa")}</small></button>`).join("")}</div>
    <button class="tdbig alt" data-x>${L("Head out","Esci")}</button>`,true)}
function carValue(c){return Math.round(Math.max(200,base()*({compact:5,sedan:8,van:7,taxi:7,sports:18,limo:26,pol:12}[c.vt]||6))*cl(c.hp/(VT[c.vt]?VT[c.vt].hp:100),.3,1))}
function showGarage(tab){const m=mfS();tab=tab||"shop";const inOwn=P&&P.own!==undefined,q=inOwn?mods(P.own):null,stolen=P&&P.own===undefined&&!P.tank&&!P.jet&&!P.mis&&P!==(job&&job.car);
  const rs=priceOf([300,10]),seen=cops().some(c=>near(c,me())<360)||heliSees();let body="";
  if(tab==="shop"){body=`<div class="mfgrid">${wanted?`<button class="mfoff" data-respray ${seen?"disabled":""}><b>${L("Respray and new plates","Riverniciatura e targa nuova")}</b><small>${seen?L("Too hot: lose the police first","Troppa polizia: seminala prima"):L("Clears your wanted level","Azzera il livello di ricercato")}</small><span>${fmt(rs)}</span></button>`:""}
    ${P&&!P.tank&&!P.jet?`<button class="mfoff" data-fix><b>${L("Repair","Ripara")}</b><small>${Math.round(cl(P.hp/statsOf(P).hp,0,1)*100)}% ${L("health","integrità")}</small><span>${fmt(priceOf([150,4]))}</span></button>`:""}
    ${stolen?`<button class="mfoff" data-sell><b>${L("Sell this car","Vendi quest'auto")}</b><small>${L("No questions asked","Senza fare domande")}</small><span>+${fmt(carValue(P))}</span></button>`:""}</div>
    ${inOwn?`<h3>${L("Tune your","Elabora la tua")} ${N(CARS[P.own].n)}</h3><div class="mfsw">${PAINT.map((c,i)=>`<button class="mfpaint${q.p===i?" on":""}" style="background:${c}" data-paint="${i}" aria-label="Paint ${i+1}"></button>`).join("")}<small>${fmt(priceOf([500,15]))} ${L("per coat","a mano")}</small></div>
      <div class="mfgrid">${WHEELS.map((w,i)=>`<button class="mfoff${q.w===i?" on":""}" data-wheel="${i}"><b>${L(w[0],w[1])} ${L("wheels","cerchi")}</b><span>${q.w===i?L("Fitted","Montati"):i?fmt(priceOf([2000*i,60*i])):L("Free","Gratis")}</span></button>`).join("")}
      <button class="mfoff" data-eng ${q.e>=ENG.length-1?"disabled":""}><b>${L("Engine","Motore")} ${q.e}/${ENG.length-1}</b><small>${L("More speed and acceleration","Più velocità e accelerazione")}</small><span>${q.e<ENG.length-1?fmt(priceOf([6000*(q.e+1)**2,250*(q.e+1)**2])):L("Maxed","Al massimo")}</span></button>
      <button class="mfoff" data-arm ${q.a>=ARM.length-1?"disabled":""}><b>${L("Armour","Blindatura")} ${q.a}/${ARM.length-1}</b><small>${L("Takes more hits, harder to bust","Regge più colpi, più difficile da arrestare")}</small><span>${q.a<ARM.length-1?fmt(priceOf([5000*(q.a+1)**2,200*(q.a+1)**2])):L("Maxed","Al massimo")}</span></button></div>`
      :`<p class="mfnote">${L("Drive in with one of your own cars to paint and tune it.","Entra con una delle tue auto per verniciarla ed elaborarla.")}</p>`}`}
  else body=`<div class="mfgrid">${CARS.map((c,i)=>{const own=m.own.includes(i),p=priceOf(c.cost),v=VT[c.vt];return`<button class="mfoff${i===m.car?" on":""}" ${own?`data-usecar="${i}"`:`data-buycar="${i}" ${S.d<p?"disabled":""}`}><b>${N(c.n)}</b><small>${L("Top speed","Velocità")} ${Math.round(v.max*.36)} km/h</small><span>${own?(i===m.car?L("Selected","Selezionata"):L("Owned · use","Tua · usa")):fmt(p)}</span></button>`}).join("")}</div><p class="mfnote">${L("New cars are delivered to your safehouse.","Le auto nuove vengono consegnate al tuo rifugio.")}</p>`;
  card(`<h2>${L("Body <i>shop</i>","La <i>carrozzeria</i>")}</h2><div class="mftabs"><button class="${tab==="shop"?"on":""}" data-gtab="shop">${L("Workshop","Officina")}</button><button class="${tab==="cars"?"on":""}" data-gtab="cars">${L("Showroom","Concessionario")}</button></div>${body}<button class="tdbig alt" data-x>${L("Drive out","Esci")}</button>`,true);garTab=tab}
let garTab="shop";
function showTailor(){const m=mfS();card(`<h2>${L("Sartoria <i>Bellini</i>","Sartoria <i>Bellini</i>")}</h2><p>${L("\"A man is judged by his jacket, signore.\"","\"Un uomo si giudica dalla giacca, signore.\"")}</p>
  ${Object.entries(FIT).map(([k,c])=>`<h3>${N(c.n)}</h3><div class="mfgrid">${c.o.map((o,i)=>{const own=owns(k,i),p=priceOf([o[3],o[3]/30]);return`<button class="mfoff${m.fit[k]===i?" on":""}" data-fit="${k}" data-fi="${i}" ${!own&&S.d<p?"disabled":""}>${o[2]?`<i class="mfsw1" style="background:${o[2]}"></i>`:""}<b>${L(o[0],o[1])}</b><span>${m.fit[k]===i?L("Wearing","Indossato"):own?L("Wear","Indossa"):fmt(p)}</span></button>`}).join("")}</div>`).join("")}
  <button class="tdbig alt" data-x>${L("Back outside","Torna fuori")}</button>`,true)}
const propAcc=p=>{const r=mfS().pr[p.id];if(!r)return 0;return Math.floor(Math.min(480,Math.max(0,(Date.now()-r.t)/60000))*p.rate*base())};
function showProp(p){const m=mfS(),own=m.pr[p.id],c=priceOf(p.cost),acc=propAcc(p);
  card(`<h2>${N(p.n)}</h2><p>${own?L(`Yours. It earns about ${fmt(p.rate*base())} Duecks a minute, even while you're away (it holds up to 8 hours).`,`È tua. Guadagna circa ${fmt(p.rate*base())} Dueck al minuto, anche quando non ci sei (fino a 8 ore).`):L(`For sale. It would earn about ${fmt(p.rate*base())} Duecks a minute, even while you're away.`,`In vendita. Guadagnerebbe circa ${fmt(p.rate*base())} Dueck al minuto, anche quando non ci sei.`)}</p>
    ${own?`<div class="pzbig">${fmt(acc)}<small>${L("waiting in the till","in cassa")}</small></div><div class="mfrow"><button class="tdbig" data-collect="${p.id}" ${acc<=0?"disabled":""}>${L("Collect","Ritira")}</button><button class="tdbig alt" data-x>${L("Leave","Esci")}</button></div>`
    :`<div class="mfrow"><button class="tdbig" data-buyprop="${p.id}" ${S.d<c?"disabled":""}>${L("Buy for","Compra per")} ${fmt(c)}</button><button class="tdbig alt" data-x>${L("Leave","Esci")}</button></div>`}`)}
function stepAway(){const r=me();const d=DOORS.find(q=>near(q,r)<60);if(d){const a=Math.atan2(r.y-d.y,r.x-d.x)||Math.PI/2;if(onFoot){man.x=d.x+Math.cos(a)*48;man.y=d.y+Math.sin(a)*48;collideWorld(man)}}}
$("mfOv").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;const m=mfS(),D=b.dataset;SFX.chip();
  if(D.talk!==undefined){talkQ.i++;if(talkQ.i>=talkQ.lines.length){const cb=talkQ.cb;closeCard();cb&&cb()}else drawTalk();return}
  if(D.x!==undefined){closeCard();stepAway();return}if(D.retry!==undefined){closeCard();startMis(+D.retry,true);return}
  if(D.mis!==undefined){closeCard();startMis(+D.mis);return}if(D.job!==undefined){startJob(offers[+D.job]);return}
  if(D.crew){mis.pick[D.crew]=+D.ci;mis.redraw();return}if(D.go!==undefined){mis.crew=mis.pick;closeCard();nextStep();return}
  if(D.casino!==undefined){closeMF();openKas();return}
  if(D.sleep!==undefined){tod=darkness()>.3?8*60:21*60;m.tod=tod;closeCard();msg(L("You wake up feeling like a new person.","Ti svegli come nuovo."),2.5);return}
  if(D.mycar!==undefined){cars=cars.filter(c=>!(c.mine&&c!==P));const cb=curbOf(SAFE),c=myCar(cb.x,cb.y+30,Math.PI/2);c.kind="park";c.mine=1;cars.push(c);closeCard();stepAway();msg(L("Your car is parked outside.","La tua auto è parcheggiata fuori."),2.5);return}
  if(D.usecar!==undefined){m.car=+D.usecar;if(GARAGES.some(g=>near(g,me())<60))showGarage("cars");else showSafe();ui(true);return}
  if(D.buycar!==undefined){const i=+D.buycar,p=priceOf(CARS[i].cost);if(S.d<p||m.own.includes(i))return;S.d-=p;m.own.push(i);m.car=i;SFX.coin();cars=cars.filter(c=>!(c.mine&&c!==P));const cb=curbOf(SAFE),c=myCar(cb.x,cb.y+30,Math.PI/2);c.kind="park";c.mine=1;cars.push(c);msg(L(`${N(CARS[i].n)} is waiting at your safehouse.`,`${N(CARS[i].n)} ti aspetta al rifugio.`),3);showGarage("cars");ui(true);return}
  if(D.gtab){showGarage(D.gtab);return}
  if(D.respray!==undefined){const p=priceOf([300,10]);if(S.d<p)return;S.d-=p;wanted=0;lostT=0;if(P&&!P.tank&&P.own===undefined)P.col=pick(CIVC);SFX.coin();msg(L("Fresh paint, new plates. You're clean.","Vernice nuova, targa nuova. Sei pulito."),2.5);showGarage();return}
  if(D.fix!==undefined){const p=priceOf([150,4]);if(S.d<p||!P)return;S.d-=p;P.hp=statsOf(P).hp;P.fire=0;SFX.coin();showGarage();return}
  if(D.sell!==undefined){if(!P||P.own!==undefined)return;const v=carValue(P),c=P;exitCar();cars=cars.filter(x=>x!==c);earn(v);m.earned+=v;SFX.coin();msg(L(`Sold for ${fmt(v)} Duecks. The car is already in pieces.`,`Venduta per ${fmt(v)} Dueck. L'auto è già a pezzi.`),3);closeCard();stepAway();return}
  if(D.paint!==undefined&&P&&P.own!==undefined){const p=priceOf([500,15]);if(S.d<p)return;S.d-=p;mods(P.own).p=+D.paint;P.col=PAINT[+D.paint];SFX.coin();showGarage();return}
  if(D.wheel!==undefined&&P&&P.own!==undefined){const i=+D.wheel,q=mods(P.own);if(q.w===i)return;const p=i?priceOf([2000*i,60*i]):0;if(S.d<p)return;S.d-=p;q.w=i;P.wheel=WHEELS[i][2];SFX.coin();showGarage();return}
  if(D.eng!==undefined&&P&&P.own!==undefined){const q=mods(P.own),p=priceOf([6000*(q.e+1)**2,250*(q.e+1)**2]);if(S.d<p||q.e>=ENG.length-1)return;S.d-=p;q.e++;SFX.coin();showGarage();return}
  if(D.arm!==undefined&&P&&P.own!==undefined){const q=mods(P.own),p=priceOf([5000*(q.a+1)**2,200*(q.a+1)**2]);if(S.d<p||q.a>=ARM.length-1)return;S.d-=p;q.a++;P.hp=statsOf(P).hp;SFX.coin();showGarage();return}
  if(D.fit){const k=D.fit,i=+D.fi,o=FIT[k].o[i];if(!owns(k,i)){const p=priceOf([o[3],o[3]/30]);if(S.d<p)return;S.d-=p;m.fown.push(k+i);SFX.coin()}m.fit[k]=i;showTailor();return}
  if(D.collect){const p=PROPS.find(q=>q.id===D.collect),v=propAcc(p);if(v>0){earn(v);m.earned+=v;m.pr[p.id].t=Date.now();SFX.coin();coinRain(PERF?6:16)}showProp(p);ui(true);return}
  if(D.buyprop){const p=PROPS.find(q=>q.id===D.buyprop),c=priceOf(p.cost);if(S.d<c||m.pr[p.id])return;S.d-=c;m.pr[p.id]={t:Date.now()};SFX.big();msg(L(`You own ${N(p.n)} now.`,`Ora ${N(p.n)} è tua.`),3);showProp(p);ui(true);return}});
// ---------- side panel ----------
let gk="";
function ui(force){const m=mfS(),r=rankI();$("mfCash").textContent=fmt(S.d);$("mfStars").textContent=wanted?"★".repeat(wanted):"–";$("mfRank").textContent=N(RANKS[r][0]);
  const nx=RANKS[r+1],act=MIS[Math.min(m.st,MIS.length-1)].act,inc=PROPS.reduce((a,p)=>a+(m.pr[p.id]?p.rate:0),0)*base();
  $("mfFam").innerHTML=`<dt>${L("Rank","Grado")}</dt><dd>${N(RANKS[r][0])}</dd><dt>${L("Respect","Rispetto")}</dt><dd>${m.rep}${nx?` / ${nx[1]}`:""}</dd><dt>${L("Story","Storia")}</dt><dd>${m.st>=MIS.length?L("Complete","Completata"):`${L("Act","Atto")} ${act} · ${m.st}/${MIS.length}`}</dd><dt>${L("Jobs done","Lavori fatti")}</dt><dd>${fmt(m.jobs+m.miss)}</dd><dt>${L("Golden cannoli","Cannoli d'oro")}</dt><dd>${m.cn.length}/30</dd><dt>${L("Property income","Rendita immobili")}</dt><dd>${inc?fmt(inc)+"/min":"–"}</dd><dt>${L("All-time earnings","Guadagno totale")}</dt><dd>${fmt(m.earned)}</dd>`;
  $("mfRep").style.width=(nx?Math.min(100,(m.rep-RANKS[r][1])/(nx[1]-RANKS[r][1])*100):100)+"%";
  const cur=mis?`<b>${N(mis.M.n)}</b><p>${stepLine()}</p><p class="mfpay">${L("Pays","Paga")} +${fmt(storyPay(mis.M))}</p>`:job?`<b>${N(JOBN[job.ty])}</b><p>${jobLine()}</p><p class="mfpay">${L("Pays","Paga")} +${fmt(job.pay)}</p>`:`<p>${jobLine()}</p>`;
  $("mfJob").innerHTML=cur+(mis||job?`<button class="tdbtn sell" id="mfQuit">${L("Abandon","Abbandona")}</button>`:"");const q=$("mfQuit");if(q)q.onclick=()=>{if(mis){clearMisCars();mis=null;msg(L("You walked away from the mission.","Hai mollato la missione."),3);ui(true)}else failJob(L("You walked away from the job.","Hai mollato il lavoro."))};
  const veh=onFoot?L("On foot","A piedi"):P.tank?N(TANK.n):P.jet?N(JET.n):P.own!==undefined?N(CARS[P.own].n):L(`A stolen ${P.vt}`,`Un'auto rubata (${P.vt})`);
  $("mfGarage").innerHTML=`<div class="fsrow"><div><small>${L("Right now","Adesso")}</small><b>${veh}</b><span>${L("Your car","La tua auto")}: ${N(CARS[m.car].n)} · ${L("owned","possedute")} ${m.own.length}/${CARS.length}</span></div></div>`;
  $("mfProps").innerHTML=PROPS.map(p=>`<div class="mfprop${m.pr[p.id]?" own":""}"><b>${N(p.n)}</b><span>${m.pr[p.id]?`${fmt(propAcc(p))} ${L("waiting","in cassa")}`:fmt(priceOf(p.cost))}</span></div>`).join("")}
// ---------- input ----------
const KM={f:"fire",ArrowUp:"up",w:"up",ArrowDown:"dn",s:"dn",ArrowLeft:"lt",a:"lt",ArrowRight:"rt",d:"rt"," ":"hb",h:"horn",Shift:"run"};
addEventListener("keydown",e=>{if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k==="Escape"){e.stopPropagation();if(bigMap)bigMap=false;else if($("mfOv").innerHTML){if(talkQ||mis&&curStep()&&curStep().t==="plan")return;closeCard();stepAway()}else closeMF();return}
  if(k==="m"){bigMap=!bigMap;e.preventDefault();e.stopPropagation();return}
  if($("mfOv").innerHTML){if((k==="Enter"||k===" ")&&talkQ){e.preventDefault();const b=$("mfOv").querySelector("[data-talk]");if(b)b.click()}e.stopPropagation();return}
  if(k==="e"&&!e.repeat){e.preventDefault();e.stopPropagation();useKey();return}if(k==="r"&&!e.repeat){e.stopPropagation();cycleRadio();return}
  const q=KM[k];if(q){keys[q]=true;e.preventDefault();e.stopPropagation()}},true);
addEventListener("keyup",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key,q=KM[k];if(q)keys[q]=false});
addEventListener("blur",()=>{keys={}});
function useKey(){if(onFoot){const c=nearestCar();if(c)enterCar(c)}else if(P&&hyp(P.vx,P.vy)<90){if(P.fire>0){P.wreck=P.fire;P.fire=0}exitCar()}else msg(L("Slow down to get out.","Rallenta per scendere."),1.2)}
$("mfTouch").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-k]");if(!b)return;e.preventDefault();const k=b.dataset.k;if(k==="use")return useKey();if(k==="radio")return cycleRadio();if(k==="map"){bigMap=!bigMap;return}keys[k]=true;b.setPointerCapture(e.pointerId)});
["pointerup","pointercancel","lostpointercapture"].forEach(ev=>$("mfTouch").addEventListener(ev,e=>{const b=e.target.closest("[data-k]");if(b)keys[b.dataset.k]=false}));
addEventListener("resize",()=>{if(open)layout()});
// ---------- window ----------
function layout(){const f=$("mfField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);if(lay.dpr!==dpr)chunks.clear();lay={W,H,dpr}}
function frame(now){raf=0;if(!open)return;const dt=Math.min(.05,(now-(lastF||now))/1000);lastF=now;step(dt/2);step(dt/2);radioTick(dt);
  if(msgT>0){msgT-=dt;if(msgT<=0)$("mfMsg").classList.add("fade")}render(dt);uiT-=dt;if(uiT<=0){uiT=.4;ui()}raf=requestAnimationFrame(frame)}
function msg(s,sec){const m=$("mfMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
function openMF(){closeAllWins();open=true;$("mfw").hidden=false;hideTip();const first=!man;if(first)reset();keys={};sess={jobs:0,earned:0};requestAnimationFrame(()=>{layout();lastF=0;if(!raf)raf=requestAnimationFrame(frame)});ui(true);if(P)radioOn();
  const m=mfS(),acc=PROPS.reduce((a,p)=>a+propAcc(p),0);msg(first?L("WASD to walk, E to get in a car. The Don is waiting at his villa (🎩) in the Hills. Press M for the map.","WASD per camminare, E per salire in auto. Il Don ti aspetta alla villa (🎩) sulle Colline. M per la mappa."):acc>0?L(`Your properties have ${fmt(acc)} Duecks waiting. Visit them to collect.`,`Le tue proprietà hanno ${fmt(acc)} Dueck in cassa. Passa a ritirarli.`):L("Welcome back.","Bentornato."),6);void m}
function closeMF(){open=false;$("mfw").hidden=true;keys={};bigMap=false;radioOff()}
$("mfClose").onclick=closeMF;
// a still for the games room card
function mini(c){const g=c.getContext("2d"),W=c.width,H=c.height,sc=.55,cx=VILLA.x-40,cy=VILLA.y+40;g.save();g.translate(W/2-cx*sc,H/2-cy*sc);g.scale(sc,sc);drawCity(g,cx-W/2/sc,cy-H/2/sc,cx+W/2/sc,cy+H/2/sc);
  const keep=t;t=.3;const cb=curbOf(VILLA);[mkCar("me","sports",cb.x-70,cb.y,0,{col:"#c9252b",wheel:"#e2b13a"}),mkCar("pol","pol",cb.x+90,cb.y+10,Math.PI),mkCar("civ","taxi",cb.x-210,cb.y-24,Math.PI)].forEach(d=>drawCar(g,d));
  person(g,VILLA.x-10,VILLA.y+20,1.2,1,{body:"#1c1c22",shirt:"#f0f0ea",hat:"fedora",hc:"#2a2a2e",glass:"#111"});marker(g,VILLA,1);t=keep;g.restore();
  g.fillStyle="rgba(255,120,40,.12)";g.fillRect(0,0,W,H)}
return{open:openMF,close:closeMF,get isOpen(){return open},mini,stats:mfS,rank:()=>N(RANKS[rankI()][0]),
  _dbg:()=>({get P(){return P},get man(){return man},get onFoot(){return onFoot},get job(){return job},get mis(){return mis},get wanted(){return wanted},set wanted(v){wanted=v},get heli(){return heli},keys,cars:()=>cars,boom:(x,y)=>boom(x,y,null),startJob,startMis,makeOffers,nextStep,
    enter:()=>{const c=nearestCar();if(c)enterCar(c);return!!c},exit:exitCar,tp:(x,y)=>{const o=me();o.x=x;o.y=y;cam.x=x;cam.y=y},set tod(v){tod=v},get tod(){return tod},wx,LOC,VILLA,BANK,SHOPS,GARAGES,PROPS,DOORS,CANNOLI,get offers(){return offers},openDoor,card,get bigMap(){return bigMap},set bigMap(v){bigMap=v},get chunks(){return chunks.size},radio})}})();