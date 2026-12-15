// ---------- Season 2 "Grand Reopening" (main game only; see the Season 2 design doc) ----------
// Everything here only runs for a save that has S.s2. Season 1 saves are untouched by it.
// Season 2 opens for everyone once the live show is over (S2_END), going by the web server's clock. Until then S.s2 is
// dropped when a save loads, and any Season 2 save found before the end is taken back off, so nobody can switch it on
// early by editing or importing a save, or by changing the computer's clock.
//
// The ladder: Le Stelle shops and 24 new ingredients (in 02-game.js) → Rebirth for Laurels (by digits of Duecks this run)
// → Blessings (×2 each) → Ascension for Crowns → Grand Tour for Passport Stamps (×30 each). Nonna's Pep Talk keeps anyone
// from being stuck, and Recipe Cards buy skills in Nonna's Cookbook (free respec).
// the live show starts 11:40 AM US Central on Monday 14 December 2026 (17:40 UTC) and runs 537.4 seconds (world/show.js)
const S2_END=Date.UTC(2026,11,14,17,40,0)+538e3;
let s2Open=false;   // set only from the web server's clock (s2Check below), never from this computer's clock
const S2_BACKUP=KEY+"-season1-before-s2";
const s2On=()=>!!S.s2;
const s2New=()=>({v:1,lau:0,lsp:0,bl:0,st:0,made:0,reb:0,asn:0,sk:{},np:{t:0,ref:0,b:0},clk:0});
const s2r=id=>(S.s2&&S.s2.sk[id])|0;
const S2CITY=[["Napoli","Napoli"],["Rome","Roma"],["Siena","Siena"],["Florence","Firenze"],["Genoa","Genova"],["Turin","Torino"],["Milan","Milano"],["Verona","Verona"],["Venice","Venezia"],["Bologna","Bologna"],["Bari","Bari"],["Palermo","Palermo"]];   // a road trip in this order, round and round
const s2City=k=>{const c=S2CITY[k%S2CITY.length];return L(c[0],c[1])+(k>=S2CITY.length?" "+ROM[Math.min(11,Math.floor(k/S2CITY.length))]:"")};

// keep the season's numbers sane whatever the save says
{const h0=hydrate;hydrate=function(o){h0(o);
  if(S.s2&&!s2Open)s2Soon();   // checked with the server right away, and taken off if the show isn't over
  if(S.s2){const d=s2New(),o2=S.s2&&typeof S.s2==="object"&&!Array.isArray(S.s2)?S.s2:{};S.s2=Object.assign(d,o2);
    ["lau","lsp","bl","st","made","reb","asn","clk"].forEach(k=>{const v=+S.s2[k];S.s2[k]=isFinite(v)&&v>=0?v:0});
    if(!S.s2.sk||typeof S.s2.sk!=="object"||Array.isArray(S.s2.sk))S.s2.sk={};{const q=S.s2.pq;S.s2.pq={};if(q&&typeof q==="object"&&!Array.isArray(q))for(const k in q){const v=+q[k];if(/^[0-9.e+-]+\|[0-9.e+-]+$/.test(k)&&isFinite(v)&&v>0)S.s2.pq[k]=v}}for(const k in S.s2.sk){const v=S.s2.sk[k]|0;if(v>0)S.s2.sk[k]=v;else delete S.s2.sk[k]}
    S.s2.np=Object.assign({t:0,ref:0,b:0},S.s2.np&&typeof S.s2.np==="object"?S.s2.np:{});
    delete S.s2.spd;delete S.s2.test;S.s2.lsp=Math.min(S.s2.lsp,S.s2.lau)}}}

// ---------- the numbers ----------
// Laurels per rebirth = ((digits − 7) ÷ 2)^3.5, digits = log10(Duecks made this run); you need 10^9
const s2LauFor=t=>t<1e9?0:Math.floor(Math.pow((Math.log10(t)-7)/2,3.5)*(1+.25*s2r("c1"))+1e-9);
const s2LauAt=n=>Math.pow(10,7+2*Math.pow(n/(1+.25*s2r("c1")),1/3.5));   // Duecks this run for n Laurels
const s2Soft=(x,k)=>x<=k?x:k*Math.sqrt(x/k);
const s2LauMul=()=>1+.04*s2Soft(S.s2.lau,40);                       // +4% each, softer past 40
const s2BlessCost=k=>5*Math.pow(10,k);                            // 5, 50, 500 … Laurels; each Blessing ×2
const s2CrFor=lau=>Math.floor(Math.sqrt(lau/400))*(s2r("c5")?2:1)*(crn("c12")?2:1);
const s2CrMul=c=>1+.5*s2Soft(c,25);                                 // +50% each, softer past 25
const s2TourNeed=()=>Math.ceil(50*Math.pow(2,S.s2.st)*(s2r("t2")?.8:1));
const s2NonnaExtra=()=>Math.max(0,Math.floor(S.s2.np.t/1800)-1);   // ×2 at 60 stuck minutes, ×4 at 90 …
const s2NonnaMul=()=>Math.pow(2,S.s2.np.b+s2NonnaExtra());
let s2LastClick=-1e9,s2Kiss=1,s2Non=1;
function s2Types(){let n=0;for(let i=0;i<B.length;i++)if(S.own[i]>0)n++;return n}
function s2Mult(){const s=S.s2;let m=s2LauMul()*Math.pow(2,s.bl)*s2CrMul(S.crown)*Math.pow(30,s.st);
  s2Non=s2NonnaMul();m*=s2Non;
  m*=Math.pow(1.25,s2r("k1"))*(1+.03*s2r("k4")*s2Types())*Math.pow(1.15,s2r("k7"));
  if(s2r("k6"))m*=Math.min(5,1+S.run/900);                       // The Eternal Ragù
  s2Kiss=s2r("h6")&&performance.now()-s2LastClick<1500?2:1;m*=s2Kiss;   // Chef's Kiss: while you're clicking
  return m}
function s2Disc(){return Math.pow(.95,s2r("k3"))}
function s2IngMul(){return 1+.5*s2r("k5")}
function s2ClickCps(){return .01*s2r("h2")}
function s2ClickMul(){return Math.pow(2,s2r("h1"))*Math.pow(1.25,s2r("h7"))}
function s2ComboPlus(){return 50*s2r("h3")}
function s2ClickHit(){s2LastClick=performance.now();S.s2.clk++;if(s2r("h4")&&S.s2.clk%100===0){toast("Mamma Mia!",L("That click was worth ×100.","Quel clic valeva ×100."),1500);return 100}return 1}
function s2GoldFreq(){return Math.pow(1.15,s2r("l1"))}
function s2GoldDur(){return 1+.2*s2r("l2")}
function s2Lucky(){return Math.pow(2,s2r("l3"))}
function s2GoldEffect(){return 1+.1*s2r("l7")}
function s2GoldPair(){return s2r("l6")>0&&Math.random()<.5}
function s2OffRate(){return .1+.15*s2r("k2")}
function s2OffCap(){return (s2r("t3")?14:7)*86400}

// ---------- Nonna's Cookbook (skill tree) ----------
const S2KB=[["k",L("La Cucina","La Cucina"),L("The Kitchen: idle production","Produzione automatica")],["h",L("Le Mani","Le Mani"),L("The Hands: clicking","Il clic")],["l",L("La Fortuna","La Fortuna"),L("Luck: golden Duecks","Dueck d'Oro")],
  ["c",L("La Corte","La Corte"),L("The Court: after your first Ascension","Dopo la prima Ascensione")],["t",L("Il Viaggio","Il Viaggio"),L("The Trip: after your first Grand Tour","Dopo il primo Gran Tour")]];
const S2K=[
 ["k1","Low and Slow","Cottura Lenta","Production ×1.25 per rank.","Produzione ×1,25 per livello.",5,1],
 ["k2","Nonna Never Sleeps","La Nonna Non Dorme Mai","Offline earnings +15% per rank.","Guadagni offline +15% per livello.",5,1],
 ["k3","Bulk Flour Discount","Farina all'Ingrosso","Shops cost 5% less per rank.","Negozi -5% di costo per livello.",5,2],
 ["k4","Sous-Chef Synergy","Sintonia del Sous-Chef","+3% production per shop type you own, per rank.","+3% di produzione per tipo di negozio, per livello.",5,2],
 ["k5","Overflowing Pantry","Dispensa Traboccante","Ingredient upgrades 50% stronger per rank.","Ingredienti più forti del 50% per livello.",3,3],
 ["k6","The Eternal Ragù","Il Ragù Eterno","Production ×1 more for every 15 minutes of this run, up to ×5.","Produzione ×1 in più ogni 15 minuti di partita, fino a ×5.",1,20,"cap"],
 ["k7","More Sauce","Più Sugo","Production ×1.15 per rank. No limit.","Produzione ×1,15 per livello. Senza limite.",Infinity,0,"end"],
 ["h1","Strong Pinch","Pizzico Forte","Clicks ×2 per rank.","Clic ×2 per livello.",3,1],
 ["h2","Spaghetti Fingers","Dita di Spaghetti","Each click adds 1% of your production per second, per rank.","Ogni clic aggiunge l'1% della produzione al secondo, per livello.",5,1],
 ["h3","Combo Pasta","Combo di Pasta","Combo cap +50 per rank.","Limite della combo +50 per livello.",2,2],
 ["h4","Mamma Mia Moment","Momento Mamma Mia","Every 100th click is worth ×100.","Ogni centesimo clic vale ×100.",1,3],
 ["h5","Robo-Nonno","Robo-Nonno","+3 automatic clicks a second per rank.","+3 clic automatici al secondo per livello.",5,2],
 ["h6","Chef's Kiss","Bacio dello Chef","Production ×2 while you're clicking.","Produzione ×2 mentre clicchi.",1,20,"cap"],
 ["h7","Forearm Day","Giornata degli Avambracci","Clicks ×1.25 per rank. No limit.","Clic ×1,25 per livello. Senza limite.",Infinity,0,"end"],
 ["l1","Four-Leaf Basil","Basilico a Quattro Foglie","Golden Duecks appear 15% more often per rank.","Dueck d'Oro più frequenti del 15% per livello.",5,1],
 ["l2","Long Espresso","Espresso Lungo","Golden buffs last 20% longer per rank.","Gli effetti d'oro durano il 20% in più per livello.",5,1],
 ["l3","Rich Uncle Vito","Zio Vito il Ricco","Lucky payouts ×2.","Vincite Fortuna ×2.",1,3],
 ["l4","Arcade Nonna","Nonna della Sala Giochi","Mini-game payouts +25% (not casino bets).","Vincite dei minigiochi +25% (non le scommesse del casinò).",1,2],
 ["l5","Insider Cousin","Cugino Informato","Better market prices: trades cost no fee.","Prezzi migliori in borsa: nessuna commissione.",1,2],
 ["l6","Midas Meatball","Polpetta di Mida","Golden Duecks often come in pairs.","I Dueck d'Oro arrivano spesso in coppia.",1,20,"cap"],
 ["l7","Lucky Streak","Serie Fortunata","Golden effects +10% per rank. No limit.","Effetti d'oro +10% per livello. Senza limite.",Infinity,0,"end"],
 ["c1","Laurel Harvest","Raccolto d'Alloro","+25% Laurels per rank.","+25% di Allori per livello.",5,5],
 ["c2","Head Start","Partenza Lanciata","Start each run with 10, 25, then 50 of each of the first 10 shops.","Inizia ogni partita con 10, 25, poi 50 dei primi 10 negozi.",3,15],
 ["c3","Keep the Recipes","Conserva le Ricette","Keep tier-up upgrades I, II, then III through rebirth.","Conservi i potenziamenti I, II, poi III dopo la rinascita.",3,25],
 ["c4","Personal Shopper","Personal Shopper","Buys the best-value shop for you.","Compra per te il negozio più conveniente.",1,40],
 ["c5","Two Crowns","Due Corone","Crowns ×2 on Ascension.","Corone ×2 all'Ascensione.",1,60],
 ["t1","Souvenirs","Souvenir","+1 Recipe Card per city visited, per rank.","+1 Ricetta per città visitata, per livello.",3,50],
 ["t2","Frequent Flyer","Viaggiatore Frequente","Grand Tours need 20% fewer Crowns.","I Gran Tour richiedono il 20% di Corone in meno.",1,100],
 ["t3","Jet Lag","Jet Lag","Offline earnings cap goes from 7 to 14 days.","Il limite offline passa da 7 a 14 giorni.",1,150],
].map(([id,en,it,den,dit,max,base,kind])=>({id,br:id[0],name:L(en,it),desc:L(den,dit),max,base,kind:kind||"",soon:max===0}));
// Arcade Nonna: mini-games pay out through this. The extra 25% never pushes one payout past 100,000 seconds of
// production, the server's burst limit, so a big win can't look like cheating. Casino bets don't use it.
function mgEarn(v){if(S.s2&&s2r("l4")&&v>0)v+=Math.max(0,Math.min(v*.25,Math.max(G.base,1)*1e5-v));earn(v)}
const S2KM=Object.fromEntries(S2K.map(n=>[n.id,n]));
const s2NodeCost=(n,r)=>n.kind==="end"?10+3*r:n.kind==="cap"?n.base:n.base+r;
function s2Spent(){let t=0;for(const id in S.s2.sk){const n=S2KM[id];if(!n)continue;for(let r=0;r<S.s2.sk[id];r++)t+=s2NodeCost(n,r)}return t}
function s2Cards(){const s=S.s2;return 3*Math.floor(Math.log10(Math.max(1,s.made)))+Math.min(30,s.reb)+3*s.asn+10*s.st+s2r("t1")*s.st}
function s2BranchRanks(br){let t=0;for(const n of S2K)if(n.br===br&&n.kind==="")t+=s2r(n.id);return t}
function s2Why(n){   // why a node can't be bought yet (empty if it can be)
  if(n.soon)return L("Coming later","In arrivo");
  if(s2r(n.id)>=n.max)return L("Max","Max");
  if(n.br==="c"&&S.s2.asn<1)return L("After your first Ascension","Dopo la prima Ascensione");
  if(n.br==="t"&&S.s2.st<1)return L("After your first Grand Tour","Dopo il primo Gran Tour");
  if(n.kind==="cap"&&s2BranchRanks(n.br)<8)return L("Needs 8 ranks in this branch","Servono 8 livelli in questo ramo");
  if(n.kind==="end"&&!s2r(n.br+"6"))return L("Needs the capstone","Serve il nodo finale");
  return""}
function s2Buy(id){const n=S2KM[id];if(!n||s2Why(n))return;const c=s2NodeCost(n,s2r(id));if(s2Cards()-s2Spent()<c)return;
  S.s2.sk[id]=s2r(id)+1;recalc();blip(760,.08,"sine",.1);s2Key=""}

// ---------- resets ----------
// what every Season 2 reset keeps (the same things a Season 1 rebirth keeps, plus the season itself)
const S2_KEEP=["all","ach","gold","play","clicks","brand","mute","asc","ascn","trades","profit","best","rp","crown","cspent","cv","ever","divs","combo","kas","td","fish","mafia","ski","foot","pz","ns","dc","ctr","cprof","ac","s2","tm","perf"];
function s2NewRun(){const keep={};S2_KEEP.forEach(k=>{if(k in S)keep[k]=S[k]});const kr=s2r("c3");
  const kept=kr?[...S.up].filter(id=>UM[id]&&UM[id].kind==="b"&&UM[id].t<kr):[];
  S=Object.assign(fresh(),keep);kept.forEach(id=>S.up.add(id));
  const hs=[0,10,25,50][s2r("c2")];for(let k=0;k<10&&hs;k++)S.own[k]=Math.max(S.own[k],hs);
  if(crn("c0"))S.d=1e9;if(crn("c10"))S.d=Math.max(S.d,1e15);
  lastUKey="";s2Key="";recalc()}
function s2Rebirth(quiet){const g=s2LauFor(S.total);if(g<1)return 0;S.s2.lau+=g;S.s2.reb++;S.asc++;s2NewRun();
  if(!quiet){save(true);toast(L("Reborn!","Rinascita!"),L(`+${fmt(g)} Laurels.`,`+${fmt(g)} Allori.`));blip(220,.4,"sine",.15)}return g}
function s2Ascend(){const g=s2CrFor(S.s2.lau);if(g<1)return;S.crown+=g;S.s2.asn++;S.ascn++;S.s2.lau=Math.floor(Math.sqrt(S.s2.lau));S.s2.bl=0;S.s2.lsp=0;s2NewRun();save(true);
  toast(L("Ascended!","Asceso!"),L(`+${fmt(g)} Crowns. You kept ${fmt(S.s2.lau)} Laurels.`,`+${fmt(g)} Corone. Hai tenuto ${fmt(S.s2.lau)} Allori.`),6000);blip(160,.6,"sine",.18)}
function s2Tour(){const need=s2TourNeed();if(S.crown<need)return;const city=s2City(S.s2.st);S.s2.st++;S.crown=Math.floor(Math.sqrt(S.crown));S.cspent=0;
  S.s2.lau=Math.floor(Math.sqrt(S.s2.lau));S.s2.bl=0;S.s2.lsp=0;s2NewRun();save(true);
  toast(L("Grand Tour!","Gran Tour!"),L(`A Passport Stamp from ${city}: production ×30 forever. You kept your Royal perks.`,`Un timbro da ${city}: produzione ×30 per sempre. Hai tenuto i privilegi reali.`),7000);blip(130,.7,"sine",.18)}
function s2BuyBlessing(){const c=s2BlessCost(S.s2.bl);if(S.s2.lau<c||S.s2.lau-S.s2.lsp<c)return;S.s2.lsp+=c;S.s2.bl++;recalc();blip(880,.2,"sine",.1);s2Key=""}

// "Rebirth all the way": keeps rebirthing while each rebirth at least doubles your Laurels. Between rebirths it plays the
// run for you (clicks 10 times a second, buys the best shops and every upgrade it can afford) in real time, and stops after 15 seconds without a doubling.
let s2Chain=null;
function s2AutoBuy(){let n=0;avail().forEach(u=>{if(S.d>=u.cost){S.d-=u.cost;S.up.add(u.id);n++}});if(n){lastUKey="";recalc()}
  for(let k=0;k<200;k++){let best=-1,bv=0;for(let i=0;i<B.length;i++){if(!isOpen(i))continue;const c=costOf(i,1);if(c>S.d)continue;const v=(B[i].per||0)/c;if(v>bv){bv=v;best=i}}
    if(best<0)break;S.d-=costOf(best,1);S.own[best]++;recalc()}}
function s2ChainTick(){if(!s2Chain)return;const now=performance.now();
  if(!s2Chain.stop&&S.s2.lau>0&&s2LauFor(S.total)>=S.s2.lau){s2Rebirth(true);s2Chain.n++;s2Chain.last=now;return}
  if(s2Chain.stop||now-s2Chain.last>15000){const c=s2Chain;s2Chain=null;save(true);s2Key="";
    toast(L("Rebirth all the way","Rinascita fino in fondo"),L(`${c.n} rebirth${c.n===1?"":"s"}, ${fmt(c.from)} → ${fmt(S.s2.lau)} Laurels.`,`${c.n} rinascit${c.n===1?"a":"e"}, ${fmt(c.from)} → ${fmt(S.s2.lau)} Allori.`),7000);blip(330,.3,"sine",.12);return}
  {const v=G.click*1;earn(v);S.hand+=v}   // it also clicks 10 times a second, like a player would
  s2AutoBuy()}
function s2ChainStart(){if(s2Chain)return;const from=S.s2.lau;if(s2Rebirth(true)<1)return;s2Chain={n:1,from,last:performance.now(),stop:false};s2Key=""}

// ---------- ticking: Nonna's Pep Talk, Robo-Nonno, Personal Shopper ----------
let s2NT=performance.now(),s2Rob=0,s2RobT=performance.now(),s2ShopT=0;
setInterval(()=>{const now=performance.now(),dt=Math.min(5,(now-s2NT)/1000);s2NT=now;if(!S.s2||document.hidden)return;
  // production without Nonna and Chef's Kiss: when it doubles, Nonna's boost stops growing and you keep it
  const np=S.s2.np,p=G.base/(s2Non*s2Kiss);if(!(p>0))return;
  if(np.ref<=0)np.ref=p;else if(p>=2*np.ref){np.b+=s2NonnaExtra();np.ref=p;np.t=0}else np.t+=dt},1000);
setInterval(()=>{const now=performance.now(),dt=Math.min(2,(now-s2RobT)/1000);s2RobT=now;if(!S.s2)return;
  const r=s2r("h5");if(r){s2Rob+=3*r*dt;const n=Math.floor(s2Rob);if(n>0){s2Rob-=n;const v=G.click*n;earn(v);S.hand+=v}}
  if(s2r("c4")&&!s2Chain&&now-s2ShopT>500){s2ShopT=now;for(let k=0;k<20;k++){let best=-1,bv=0;for(let i=0;i<B.length;i++){if(!isOpen(i))continue;const c=costOf(i,1);if(c>S.d)continue;const v=(B[i].per||0)/c;if(v>bv){bv=v;best=i}}
    if(best<0)break;S.d-=costOf(best,1);S.own[best]++;recalc()}}
  s2ChainTick()},100);

// ---------- the Grand Tour: a road trip around a real map of Italy ----------
// A chunky, bright map: the boot with Sicily and Sardinia, cities where they really are, a winding road between them
// (and a glowing sea bridge from Palermo back to Napoli), hills, snowy Alps, volcanoes and a few landmarks.
// The Dueck drives a glossy kart; each Tour is lights, a drive with dust and a boost flame, and a Passport Stamp.
// All drawn here, in the game's own style.
const S2T_N=S2CITY.length;
const s2tXY=([lo,la])=>[20+(lo-6.4)*46.5,20+(47.2-la)*61.5];   // longitude/latitude -> map (viewBox 600 x 700)
const s2tF=v=>v.toFixed(1);
// smooth curve through points (Catmull-Rom as cubic Béziers); closed for coastlines
function s2tCurve(pts,closed){const P=pts.map(s2tXY),n=P.length;if(n<2)return"";const g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];
  let d=`M${s2tF(P[0][0])} ${s2tF(P[0][1])}`;const m=closed?n:n-1;
  for(let i=0;i<m;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);
    d+=` C${s2tF(p1[0]+(p2[0]-p0[0])/6)} ${s2tF(p1[1]+(p2[1]-p0[1])/6)} ${s2tF(p2[0]-(p3[0]-p1[0])/6)} ${s2tF(p2[1]-(p3[1]-p1[1])/6)} ${s2tF(p2[0])} ${s2tF(p2[1])}`}
  return d+(closed?"Z":"")}
// the same curve as a list of points, for the kart to drive along
function s2tSample(pts){const P=pts.map(s2tXY),n=P.length,g=i=>P[Math.max(0,Math.min(n-1,i))],out=[];
  for(let i=0;i<n-1;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let k=0;k<16;k++){const t=k/16,t2=t*t,t3=t2*t;
    out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
  out.push(P[n-1]);let L=0;const cum=[0];for(let i=1;i<out.length;i++){L+=Math.hypot(out[i][0]-out[i-1][0],out[i][1]-out[i-1][1]);cum.push(L)}
  return{pts:out,cum,len:L}}
function s2tAt(s,f){const want=s.len*Math.max(0,Math.min(1,f));let i=1;while(i<s.cum.length-1&&s.cum[i]<want)i++;
  const a=s.pts[i-1],b=s.pts[i],u=(want-s.cum[i-1])/Math.max(1e-6,s.cum[i]-s.cum[i-1]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]}
// coastlines (longitude, latitude), simplified
const S2T_IT=[[7.53,43.79],[8.0,43.88],[8.45,44.2],[8.93,44.41],[9.5,44.22],[9.85,44.07],[10.2,43.9],[10.3,43.55],[10.5,43.3],[10.55,42.95],[11.1,42.55],[11.6,42.3],[12.1,41.95],[12.6,41.45],[13.05,41.25],[13.7,41.25],[14.0,40.9],[14.3,40.78],[14.45,40.62],[14.95,40.6],[15.0,40.25],[15.65,40.05],[15.75,39.6],[16.05,39.1],[16.2,38.8],[15.9,38.45],[15.65,38.0],[16.05,37.93],[16.6,38.45],[17.15,38.9],[17.1,39.4],[16.6,39.65],[16.5,40.05],[16.9,40.45],[17.5,40.3],[18.0,40.1],[18.5,40.15],[18.35,40.6],[17.9,40.75],[17.2,41.05],[16.6,41.25],[15.9,41.55],[16.15,41.9],[15.4,41.92],[14.8,42.1],[14.2,42.45],[13.75,42.9],[13.6,43.55],[12.6,44.0],[12.3,44.5],[12.45,45.2],[13.1,45.65],[13.75,45.65],[13.6,46.0],[13.7,46.5],[12.7,46.65],[12.2,47.05],[11.2,46.95],[10.45,46.55],[10.15,46.25],[9.3,46.5],[8.9,45.95],[8.45,46.45],[7.9,45.95],[7.05,45.9],[6.8,45.7],[7.15,45.25],[6.65,44.9],[6.95,44.4]];
const S2T_SI=[[12.43,37.8],[12.75,38.15],[13.35,38.2],[14.0,38.02],[14.75,38.12],[15.55,38.28],[15.25,37.75],[15.1,37.3],[15.3,37.0],[15.1,36.65],[14.5,36.75],[14.0,37.05],[13.2,37.45],[12.5,37.6]];
const S2T_SA=[[9.2,41.25],[9.75,40.95],[9.65,40.3],[9.7,39.5],[9.55,39.15],[9.0,39.1],[8.6,38.9],[8.4,39.2],[8.5,39.7],[8.4,40.4],[8.15,40.6],[8.3,40.9],[8.75,40.92]];
const S2T_CO=[[9.4,43.0],[9.55,42.6],[9.55,42.1],[9.4,41.6],[9.2,41.37],[8.75,41.6],[8.6,41.95],[8.65,42.35],[9.0,42.65],[9.3,42.75]];
const S2T_NB=[[5.9,47.8],[19.8,47.8],[19.8,41.0],[19.4,41.4],[19.0,41.9],[18.5,42.45],[17.5,43.0],[16.5,43.5],[15.7,43.9],[15.0,44.6],[14.5,45.2],[13.9,44.85],[13.5,45.3],[13.75,45.65],[13.6,46.0],[13.7,46.5],[12.7,46.65],[12.2,47.05],[11.2,46.95],[10.45,46.55],[10.15,46.25],[9.3,46.5],[8.9,45.95],[8.45,46.45],[7.9,45.95],[7.05,45.9],[6.8,45.7],[7.15,45.25],[6.65,44.9],[6.95,44.4],[7.53,43.79],[7.0,43.55],[6.4,43.1],[5.9,43.1]];
// cities (same order as S2CITY), label offset and side
const S2T_C=[[14.27,40.85,-14,18,"end"],[12.5,41.9,-14,5,"end"],[11.33,43.32,-14,8,"end"],[11.25,43.77,14,7,"start"],[8.93,44.41,0,26,"middle"],[7.69,45.07,0,26,"middle"],[9.19,45.46,0,-17,"middle"],[10.99,45.44,0,-17,"middle"],[12.33,45.44,14,-6,"start"],[11.34,44.49,14,-6,"start"],[16.87,41.12,12,-12,"start"],[13.36,38.12,0,26,"middle"]];
const S2T_P=S2T_C.map(c=>s2tXY(c));
// the road from each city to the next (the last leg is the sea bridge back to Napoli)
const S2T_W=[[[14.27,40.85],[13.7,41.2],[12.95,41.55],[12.5,41.9]],[[12.5,41.9],[12.05,42.4],[11.7,42.9],[11.33,43.32]],[[11.33,43.32],[11.15,43.55],[11.25,43.77]],
 [[11.25,43.77],[10.8,43.82],[10.3,43.85],[9.95,44.1],[9.45,44.3],[8.93,44.41]],[[8.93,44.41],[8.6,44.62],[8.15,44.8],[7.69,45.07]],[[7.69,45.07],[8.4,45.32],[9.19,45.46]],
 [[9.19,45.46],[9.7,45.62],[10.3,45.52],[10.99,45.44]],[[10.99,45.44],[11.6,45.55],[12.33,45.44]],[[12.33,45.44],[12.05,45.0],[11.6,44.72],[11.34,44.49]],
 [[11.34,44.49],[12.2,44.1],[13.2,43.55],[13.95,42.8],[14.6,42.12],[15.45,41.62],[16.2,41.32],[16.87,41.12]],
 [[16.87,41.12],[16.55,40.6],[16.25,39.95],[16.15,39.25],[15.95,38.6],[15.6,38.2],[15.0,38.07],[14.2,38.02],[13.36,38.12]],
 [[13.36,38.12],[13.55,38.9],[13.85,39.7],[14.15,40.4],[14.27,40.85]]];
const S2T_S=S2T_W.map(s2tSample);
const s2tStart=()=>s2tAt(S2T_S[S2T_N-1],.55);   // start line: on the sea bridge, just before Napoli
const s2tKart=`<g class="s2kart"><g class="s2kb">
 <ellipse cx="0" cy="6" rx="20" ry="4.5" fill="rgba(0,0,0,.3)"/>
 <path d="M-21 -4 h-9 l3 3 h-8 l3 3 h-7" class="s2spd s2flame"/>
 <path d="M-19 -1 Q-20 -10 -12 -12 L6 -12 Q12 -12 17 -6 L20 -2 Q21 2 17 3 L-16 3 Q-19 3 -19 -1Z" fill="url(#s2kg)" style="stroke:var(--rosso-d)" stroke-width="1.6"/>
 <path d="M-14 -9 L8 -9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><path d="M-10 -6 h20" style="stroke:var(--verde)" stroke-width="2.2" stroke-linecap="round"/>
 <path d="M-20 -14 h7 v6 h-7z" style="fill:var(--ink)"/><path d="M-21 -15 h9" style="stroke:var(--ink)" stroke-width="3" stroke-linecap="round"/>
 <circle cx="-11" cy="3" r="6" fill="#1a1a22" stroke="#000" stroke-width="1"/><circle cx="-11" cy="3" r="2.4" style="fill:var(--oro)"/><circle cx="12" cy="3.5" r="5" fill="#1a1a22" stroke="#000" stroke-width="1"/><circle cx="12" cy="3.5" r="2" style="fill:var(--oro)"/>
 <circle cx="-1" cy="-21" r="10.5" fill="#fff" style="stroke:var(--ink)" stroke-width="2"/><image href="${FACE}" x="-10" y="-30" width="18" height="18" clip-path="circle(9px at 9px 9px)"/>
 <path d="M-10 -26 Q-1 -34 9 -26" fill="none" style="stroke:var(--verde)" stroke-width="3" stroke-linecap="round"/>
 <path d="M-26 -12 h-9 M-27 -6 h-12 M-26 0 h-8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" class="s2spd"/></g></g>`;
const S2T_MC=[["#7d8aa6","#5d6886"],["#8f86a8","#6d6488"],["#7a95a0","#5a7380"],["#9a8f86","#786d64"]];
const s2tMnt=(x,y,s,snow,k=0)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)}) scale(${s})"><path d="M-14 0 L-3 -20 L1 -14 L5 -19 L15 0Z" fill="${S2T_MC[k%4][0]}"/><path d="M-3 -20 L1 -14 L5 -19 L15 0 H4Z" fill="${S2T_MC[k%4][1]}"/>${snow?`<path d="M-3 -20 L-7.5 -12 L-4 -13 L-1 -10 L1 -14Z M5 -19 L1.5 -13.5 L4 -14 L6.5 -12 L8.5 -13Z" fill="#fff"/>`:""}</g>`;
const S2T_HC=[["#3fae4a","#2f9640","#9ff07c"],["#5cc85a","#45a845","#c8f59a"],["#2e9a52","#227a40","#7fe0a0"],["#8cc94f","#6ea83a","#e4f7a8"],["#4fb87a","#3a9660","#a8f0c8"]];
const s2tHill=(x,y,s,k=0,w=1)=>{const c=S2T_HC[k%S2T_HC.length];return`<g transform="translate(${s2tF(x)} ${s2tF(y)}) scale(${s*w} ${s})"><path d="M-16 0 Q-14 -15 0 -16 Q14 -15 16 0Z" fill="${c[0]}"/><path d="M-6 -15 Q4 -16 12 -8" stroke="${c[2]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M0 -16 Q14 -15 16 0 H6Z" fill="${c[1]}" opacity=".7"/></g>`};
// a row of cypress trees, a vineyard patch, an olive grove, a field of sunflowers: drawn small so the regions look different
const s2tCyp=(x,y,n)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)})">${Array.from({length:n},(_,i)=>`<ellipse cx="${i*7}" cy="${-9-(i%2)*2}" rx="2.6" ry="${9+(i%2)*2}" fill="#1f6b3a"/><path d="M${i*7} 0 v2" stroke="#6b4a2a" stroke-width="1.4"/>`).join("")}</g>`;
const s2tVine=(x,y,r)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)}) rotate(${r})"><rect x="-15" y="-9" width="30" height="18" rx="5" fill="#c9b56a" opacity=".85"/>${[-6,0,6].map(v=>`<path d="M-12 ${v} h24" stroke="#5b2a6e" stroke-width="2.6" stroke-dasharray="2.6 2" stroke-linecap="round"/>`).join("")}</g>`;
const s2tOlive=(x,y)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)})">${[[0,0],[9,3],[18,-1],[4,8],[13,10]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3.6" fill="#8ea86a"/><circle cx="${a-1}" cy="${b-1}" r="1.3" fill="#c8d9a0"/>`).join("")}</g>`;
const s2tSun=(x,y)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)})"><rect x="-14" y="-8" width="28" height="16" rx="5" fill="#9fc25a"/>${[[-8,-3],[0,-3],[8,-3],[-4,3],[4,3]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="2.8" fill="#ffd23f"/><circle cx="${a}" cy="${b}" r="1" fill="#6b4a2a"/>`).join("")}</g>`;
const s2tE=(lo,la,e,sz,cls)=>{const[x,y]=s2tXY([lo,la]);return`<text class="s2e${cls?" "+cls:""}" x="${s2tF(x)}" y="${s2tF(y)}" font-size="${s2tF(sz*1.35)}" text-anchor="middle">${e}</text>`};
const s2tVolc=(x,y,s)=>`<g transform="translate(${s2tF(x)} ${s2tF(y)}) scale(${s})"><g class="s2smoke"><circle cx="1" cy="-26" r="5" fill="#fff" opacity=".85"/><circle cx="6" cy="-33" r="6" fill="#fff" opacity=".7"/><circle cx="-2" cy="-39" r="5" fill="#fff" opacity=".55"/></g><path d="M-18 0 L-5 -20 H6 L18 0Z" fill="#8a5a3c"/><path d="M0 -20 H6 L18 0 H6Z" fill="#6e452d"/><path d="M-5 -20 H6 L4 -16 L1 -18 L-2 -15Z" fill="#ff6a1f"/></g>`;
function s2tMap(){
  const it=s2tCurve(S2T_IT,1),si=s2tCurve(S2T_SI,1),sa=s2tCurve(S2T_SA,1),co=s2tCurve(S2T_CO,1),nb=s2tCurve(S2T_NB,1),land=`${it} ${si} ${sa}`;
  const roads=S2T_W.slice(0,S2T_N-1).map(w=>s2tCurve(w)).join(" "),sea=s2tCurve(S2T_W[S2T_N-1]),[sx,sy,sa0]=s2tStart(),P=S2T_P;
  const at=(lo,la)=>s2tXY([lo,la]);
  const alps=[[7.15,45.55,.9],[7.6,45.85,1.35],[8.2,46.1,.8],[8.9,46.25,1.2],[9.7,46.35,.95],[10.4,46.45,1.45],[11.2,46.7,1],[12.0,46.75,1.3],[12.8,46.5,.85]].map(([lo,la,s],k)=>{const[x,y]=at(lo,la);return s2tMnt(x,y,s,k%3!==2,k)}).join("");
  const nbm=[[6.4,46.4,1.3],[7.4,46.6,.9],[8.7,46.9,1.4],[10.0,47.1,1],[11.6,47.4,1.2],[13.2,47.2,.8],[14.6,46.4,1.1],[15.8,45.6,.8],[17.0,44.6,.95],[18.2,43.6,.7]].map(([lo,la,s],k)=>{const[x,y]=at(lo,la);return s2tMnt(x,y,s,k%2===0,k+1)}).join("");
  const hills=[[9.9,44.35,.7,0,1.3],[10.7,44.15,1.1,2],[11.6,43.95,.85,1,1.2],[12.4,43.35,1.25,0],[12.95,42.75,.75,4,1.4],[13.55,42.25,1.15,2],[14.25,41.75,.9,3,1.3],[15.05,41.1,1.05,0],[15.6,40.45,.7,2,1.5],[16.0,39.65,.95,4],[12.3,42.35,.65,3,1.2],[14.2,37.35,.8,3,1.4],[13.6,37.7,.6,1],[9.05,40.15,1,4,1.2],[9.25,39.55,.7,0],[8.75,40.55,.8,2,1.3],[7.6,44.55,.9,1,1.2],[10.9,42.95,.6,1,1.4]].map(([lo,la,s,k,w])=>{const[x,y]=at(lo,la);return s2tHill(x,y,s,k,w||1)}).join("")
    +[[11.0,43.05,3,0],[11.9,43.55,4,0],[12.55,42.75,3,0]].map(([lo,la,n])=>{const[x,y]=at(lo,la);return s2tCyp(x,y,n)}).join("")
    +[[11.55,43.45,-8],[10.75,45.65,6],[7.95,44.75,-4]].map(([lo,la,r])=>{const[x,y]=at(lo,la);return s2tVine(x,y,r)}).join("")
    +[[16.55,40.95],[17.6,40.55],[15.2,38.35]].map(([lo,la])=>{const[x,y]=at(lo,la);return s2tOlive(x,y)}).join("")
    +[[12.75,43.0],[10.3,45.25]].map(([lo,la])=>{const[x,y]=at(lo,la);return s2tSun(x,y)}).join("");
  // one small picture for each place: food, sights and things it's known for
  const em=[[15.6,41.05,"🍕",20],[15.2,40.25,"🍋",17],[13.15,41.75,"🛵",16],[11.65,44.0,"⛪",18],[11.85,43.15,"🍷",17],[8.6,44.05,"⚓",16],[7.35,45.35,"🏎️",17],[9.6,45.2,"👗",16],[10.85,45.85,"🍇",16],[12.5,45.95,"🎭",17],[11.75,44.2,"🍝",18],[17.75,40.3,"🫒",16],[16.65,39.05,"🌶️",16],[13.55,37.5,"🍊",17],[11.9,38.5,"🐟",15],[9.85,39.9,"🐑",16],[8.85,39.35,"🏖️",17],[9.2,46.0,"🐐",15],[11.4,46.25,"⛷️",17],[13.2,46.35,"🧀",15],[12.6,42.3,"🍦",15]].map(([lo,la,e,z])=>s2tE(lo,la,e,z)).join("")
    +[[15.3,43.0,"🐬",18,"s2bob"],[10.6,39.3,"🐢",16,"s2bob"],[10.9,41.1,"🐙",16,"s2bob"],[17.9,39.4,"🐳",18,"s2bob"],[15.9,39.0,"🦈",0,""],[12.0,36.9,"🚢",20,"s2bob"],[9.4,43.75,"⛵",17,"s2bob"],[13.4,44.6,"🚤",16,"s2bob"],[18.3,41.6,"🛳️",18,"s2bob"],[13.4,40.7,"🛶",15,"s2bob"],[7.6,42.8,"🐠",15,"s2bob"]].filter(a=>a[3]).map(([lo,la,e,z,c])=>s2tE(lo,la,e,z,c)).join("");
  const [vx,vy]=at(14.85,40.62),[ex,ey]=at(14.85,37.45),[cx,cy]=at(12.95,42.15),[tx,ty]=at(10.55,43.5),[gx,gy]=at(12.85,45.15),[lx,ly]=at(8.75,44.12);
  const lm=`<g transform="translate(${s2tF(cx)} ${s2tF(cy)})"><ellipse cx="0" cy="0" rx="15" ry="5" fill="#b8865a"/><path d="M-15 0 V-13 Q0 -19 15 -13 V0" fill="#e9c38f" stroke="#9c6a3c" stroke-width="1.4"/>${[-10,-5,0,5,10].map(x=>`<rect x="${x-1.6}" y="-11" width="3.2" height="4.5" rx="1.6" fill="#9c6a3c"/><rect x="${x-1.6}" y="-5" width="3.2" height="4" rx="1.6" fill="#9c6a3c"/>`).join("")}</g>`
   +`<g transform="translate(${s2tF(tx)} ${s2tF(ty)}) rotate(9)"><rect x="-4.5" y="-26" width="9" height="26" rx="2" fill="#fff6e0" stroke="#b9a37a" stroke-width="1.2"/>${[-21,-15,-9,-3].map(y=>`<path d="M-4.5 ${y}h9" stroke="#b9a37a" stroke-width="1"/>`).join("")}<rect x="-3" y="-30" width="6" height="4" fill="#fff6e0" stroke="#b9a37a"/></g>`
   +`<g transform="translate(${s2tF(gx)} ${s2tF(gy)})"><g class="s2bob"><path d="M-16 0 Q0 6 16 0 Q18 -4 15 -6 Q0 0 -13 -4 Q-17 -3 -16 0Z" fill="#1d1d28"/><path d="M8 -12 L8 -2" stroke="#7a4a20" stroke-width="2"/><path d="M-14 -3 Q-20 -8 -17 -11" stroke="#1d1d28" stroke-width="2" fill="none"/><rect x="5" y="-14" width="6" height="3" fill="#e8343a"/></g></g>`
   +`<g transform="translate(${s2tF(lx)} ${s2tF(ly)})"><path d="M-4 0 L-3 -22 H3 L4 0Z" fill="#fff"/><path d="M-3.4 -9 h6.8 M-3.2 -16 h6.4" stroke="#e8343a" stroke-width="3"/><rect x="-4" y="-27" width="8" height="5" fill="#ffe36b" stroke="#2a1a12" stroke-width="1"/><path d="M-4 -27 L0 -31 L4 -27Z" fill="#e8343a"/></g>`
      +s2tVolc(vx,vy,.85)+s2tVolc(ex,ey,1.05);
  const boats=[[10.9,41.5],[16.8,37.6]].map(([lo,la],k)=>{const[x,y]=at(lo,la);return`<g transform="translate(${s2tF(x)} ${s2tF(y)})"><g class="s2bob" style="animation-delay:${k*.4}s"><path d="M-22 4 Q-10 1 -2 4" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/><path d="M-8 0 H8 L5 5 H-5Z" fill="#fff" stroke="#2a1a12" stroke-width="1.2"/><path d="M0 0 V-12 L7 -2Z" fill="${["#ff2d78","#ffd23f","#3dd6ff","#ff8a1f","#7cff6b"][k]}" stroke="#2a1a12" stroke-width="1"/></g></g>`}).join("");
  const waves=Array.from({length:26},(_,k)=>{const x=(k*97+40)%600,y=(k*151+60)%690;return`<path d="M${x} ${y} q5 -4 10 0 t10 0" class="s2wave" style="animation-delay:${(k%6)*.5}s"/>`}).join("");
  const pins=P.map(([x,y],i)=>{const c=S2T_C[i],nm=L(S2CITY[i][0],S2CITY[i][1]);
    return`<g class="s2pin" data-i="${i}" transform="translate(${s2tF(x)} ${s2tF(y)})"><ellipse cx="0" cy="5" rx="11" ry="4" fill="rgba(0,0,0,.3)"/><circle class="s2pb" cy="2.5" r="11"/><circle r="11"/><text class="s2pn" y="4" text-anchor="middle">${i+1}</text><text class="s2pl" x="${c[2]}" y="${c[3]}" text-anchor="${c[4]}">${nm}</text></g>`}).join("");
  return`<svg viewBox="0 0 600 700" class="s2map" role="img" aria-label="${L("Grand Tour map of Italy","Mappa del Gran Tour in Italia")}">
  <defs><linearGradient id="s2sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2bb5ff"/><stop offset="1" stop-color="#0a74e0"/></linearGradient>
   <linearGradient id="s2land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9df06a"/><stop offset=".55" stop-color="#5fd04f"/><stop offset="1" stop-color="#3fb84a"/></linearGradient>
   <linearGradient id="s2kg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:#ff7a70"/><stop offset=".45" style="stop-color:var(--rosso)"/><stop offset="1" style="stop-color:var(--rosso-d)"/></linearGradient>
   <linearGradient id="s2glow" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:var(--oro)"/><stop offset="1" stop-color="#fff3c4"/></linearGradient></defs>
  <rect width="600" height="700" fill="url(#s2sea)"/><g class="s2waves">${waves}</g>
  <path d="${nb} ${co}" class="s2nb" stroke-width="2"/><path d="${nb} ${co}" fill="none" stroke="#e8f7ff" stroke-width="6" opacity=".35" transform="translate(0 6)"/>${nbm}
  <path d="${land}" fill="#6fe0ff" opacity=".55" stroke="#6fe0ff" stroke-width="22" stroke-linejoin="round"/>
  <path d="${land}" fill="#8a5a2b" transform="translate(0 9)"/><path d="${land}" fill="#b5793d" transform="translate(0 5)"/>
  <path d="${land}" fill="url(#s2land)" class="s2rim" stroke-width="3.5" stroke-linejoin="round"/>
  ${hills}${alps}${lm}${boats}${em}
  <path d="${sea}" fill="none" stroke="#2a1a12" stroke-width="19" stroke-linecap="round" opacity=".35" transform="translate(0 5)"/>
  <path d="${sea}" fill="none" stroke="url(#s2glow)" stroke-width="15" stroke-linecap="round" class="s2bridge"/><path d="${sea}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" class="s2lane"/>
  <path d="${roads}" fill="none" stroke="#2a1a12" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(0 5)"/>
  <path d="${roads}" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="${roads}" fill="none" class="s2kr" stroke-width="16" stroke-dasharray="6 12" stroke-linejoin="round"/><path d="${roads}" fill="none" class="s2kv" stroke-width="16" stroke-dasharray="6 12" stroke-dashoffset="-12" stroke-linejoin="round"/>
  <path d="${roads}" fill="none" stroke="#3b3850" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="${roads}" fill="none" stroke-width="1.6" stroke-dasharray="6 6" class="s2lane s2lo"/>
  <g transform="translate(${s2tF(sx)} ${s2tF(sy)}) rotate(${s2tF(sa0*180/Math.PI+90)})"><rect x="-11" y="-3.5" width="22" height="7" fill="#fff" stroke="#2a1a12" stroke-width="1"/>${[0,1,2,3,4,5].map(k=>`<rect x="${-11+k*3.67}" y="${k%2?0:-3.5}" width="3.67" height="3.5" fill="#111"/>`).join("")}<path d="M-14 -3 V-20 M14 -3 V-20" class="s2pole" stroke-width="2.5"/><rect x="-15" y="-27" width="30" height="8" rx="2" class="s2gate" stroke-width="1.5"/><text y="-20.5" text-anchor="middle" class="s2go0">START</text></g>
  ${pins}<g class="s2dust"></g>${s2tKart}</svg>`}
// where the kart sits: on the city it last visited, or on the start line before the first Tour
function s2tWhere(st){if(st<=0){const[x,y]=s2tAt(S2T_S[S2T_N-1],.42);return[x,y]}return S2T_P[(st-1)%S2T_N]}
function s2tPlace(k,x,y,ang,park){const left=Math.cos(ang)<0;let dx=0,dy=-8;
  if(park){const c=S2T_C[park-1];if(c[4]==="middle")dy=c[3]>0?-16:30;else{dx=c[2]>0?-30:30;dy=-4}}   // parked: beside the city, away from its name
  k.setAttribute("transform",`translate(${s2tF(x+dx)} ${s2tF(y+dy)}) scale(${(dx>0||(!dx&&left))?-1.15:1.15} 1.15)`)}
function s2tPaint(root,st){const lapCity=st%S2T_N,lap=Math.floor(st/S2T_N);
  root.querySelectorAll(".s2pin").forEach(g=>{const i=+g.dataset.i;g.classList.toggle("done",i<lapCity||(lap>0&&i>=lapCity));g.classList.toggle("next",i===lapCity);g.querySelector(".s2pn").textContent=(i<lapCity)?"✓":i+1});
  const [x,y]=s2tWhere(st);const k=root.querySelector(".s2kart");if(k){const s=S2T_S[(st+S2T_N-1)%S2T_N],a=st<=0?s2tStart()[2]:s2tAt(s,1)[2];s2tPlace(k,x,y,a,st>0?(st-1)%S2T_N+1:0)}}
{const css=document.createElement("style");css.textContent=
  ".s2tour{margin:14px 0 6px;border-radius:14px;overflow:hidden;background:var(--card);border:1px solid var(--line);position:relative}"
  +".s2tour .s2th{display:flex;align-items:center;gap:10px;padding:12px 14px 8px;color:var(--ink);font:400 22px var(--fd)}"
  +".s2tour .s2th i{flex:1;height:6px;border-radius:99px;background:var(--stripe)}"
  +".s2tour .s2lap{font:700 12px var(--fb);background:var(--oro);color:#fff;border-radius:99px;padding:3px 10px;letter-spacing:.04em}"
  +".s2how{margin:0 14px 10px;color:var(--mute);font:500 14px/1.4 var(--fb)}"
  +"@media(max-width:560px){.s2map .s2pl{font-size:21px;stroke-width:5px}.s2map .s2pn{font-size:13px}.s2tour .s2th{font-size:20px}}"
  +".s2mapw{margin:0 14px;border-radius:12px;overflow:hidden;border:1px solid var(--line);perspective:1400px;background:#5fb2e0}"
  +".s2map{display:block;width:100%;height:auto;max-height:620px;margin:0 auto;transform:rotateX(8deg) scale(1.02);transform-origin:50% 100%}"
  +".s2map .s2nb{fill:var(--paper2);stroke:var(--line)}.s2map .s2rim{stroke:var(--paper);stroke-width:3.5;stroke-linejoin:round}"
  +".s2map .s2kr{stroke:var(--rosso)}.s2map .s2kv{stroke:var(--verde)}.s2map .s2lo{stroke:var(--oro)}.s2map .s2gate{fill:var(--rosso);stroke:var(--ink)}.s2map .s2pole{stroke:var(--ink)}"
  +".s2map .s2go0{font:800 6px var(--fb);fill:#fff;letter-spacing:.08em}.s2map .s2wave{transform-box:fill-box;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;opacity:.45;animation:s2wave 3s ease-in-out infinite}@keyframes s2wave{50%{opacity:.1;transform:translateX(4px)}}"
  +".s2map .s2pin circle{fill:var(--card);stroke:var(--ink);stroke-width:2.5}.s2map .s2pin .s2pb{fill:var(--ink)}.s2map .s2pn{font:800 11px var(--fb);fill:var(--ink)}"
  +".s2map .s2pl{font:400 15px var(--fd);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}"
  +".s2map .s2pin.done circle:not(.s2pb){fill:var(--oro)}.s2map .s2pin.next circle:not(.s2pb){fill:var(--rosso);animation:s2pulse 1s infinite}.s2map .s2pin.next .s2pn{fill:#fff}"
  +"@keyframes s2pulse{50%{stroke-width:5;stroke:var(--rosso)}}.s2lane{animation:s2lane 1.2s linear infinite}@keyframes s2lane{to{stroke-dashoffset:-24}}.s2bridge{animation:s2glow 1.6s ease-in-out infinite}@keyframes s2glow{50%{opacity:.7}}"
  +".s2e{font-family:\"Apple Color Emoji\",\"Segoe UI Emoji\",\"Noto Color Emoji\",sans-serif;filter:drop-shadow(0 2px 0 rgba(42,26,18,.25))}.s2bob{animation:s2bob2 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 80%}@keyframes s2bob2{to{transform:translateY(-3px) rotate(2deg)}}.s2smoke{animation:s2smoke 3s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes s2smoke{50%{transform:translate(3px,-3px);opacity:.6}}"
  +".s2kb{animation:s2bob .3s ease-in-out infinite alternate}@keyframes s2bob{to{transform:translateY(-1.5px)}}.s2spd{opacity:0}.s2go .s2spd{opacity:1}.s2flame{fill:var(--oro);stroke:var(--rosso);stroke-width:1}"
  +".s2dust circle{fill:#fff;opacity:.8;animation:s2dust .7s ease-out forwards}@keyframes s2dust{to{opacity:0;transform:scale(2.4)}}.s2dust circle{transform-box:fill-box;transform-origin:center}"
  +".s2fuel{display:flex;align-items:center;gap:10px;padding:10px 14px 12px;color:var(--mute);font:700 13px var(--fb)}.s2fuel .bar{flex:1;height:12px;border-radius:99px;border:1px solid var(--line);background:var(--paper2);overflow:hidden;position:relative}"
  +".s2fuel .bar b{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,var(--verde),var(--oro),var(--rosso));border-radius:99px}"
  +".s2tour .btnrow{padding:0 14px 14px;margin:0}"
  +"#s2trip{position:fixed;inset:0;z-index:2147481500;background:var(--paper);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;padding:10px}"
  +"#s2trip .s2mapw{margin:0;width:auto}#s2trip .s2map{height:min(72vh,700px,calc(94vw*7/6));width:auto;max-width:94vw;max-height:none}#s2trip h2{margin:0 0 8px;font:400 clamp(26px,6vw,56px) var(--fd);color:var(--ink);text-align:center}"
  +"#s2trip .s2lights{display:flex;gap:12px;background:var(--board);padding:10px 14px;border-radius:14px;margin-bottom:10px}#s2trip .s2lights i{width:30px;height:30px;border-radius:50%;background:var(--panel2)}#s2trip .s2lights i.r{background:var(--rosso);box-shadow:0 0 18px var(--rosso)}#s2trip .s2lights i.g{background:var(--rise);box-shadow:0 0 18px var(--rise)}"
  +"#s2trip .s2stamp{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg) scale(3);opacity:0;border:6px double var(--rosso);color:var(--rosso);border-radius:18px;padding:14px 26px;font:400 clamp(26px,6vw,54px) var(--fd);text-align:center;background:var(--crema);box-shadow:0 10px 30px rgba(0,0,0,.25);transition:transform .25s cubic-bezier(.3,1.6,.5,1),opacity .2s}"
  +"#s2trip .s2stamp small{display:block;font:700 .3em var(--fb);letter-spacing:.14em}#s2trip .s2stamp.on{transform:translate(-50%,-50%) rotate(-12deg) scale(1);opacity:1}";
  document.head.appendChild(css)}
// the trip itself: lights, a drive along the road to the next city with dust and a boost flame, then the Stamp. Click to skip.
function s2Trip(done){const st=S.s2.st,next=st%S2T_N,city=s2City(st);
  const ov=document.createElement("div");ov.id="s2trip";ov.innerHTML=`<h2>${L("Grand Tour","Gran Tour")} · ${city}</h2><div class="s2lights"><i></i><i></i><i></i></div><div class="s2mapw">${s2tMap()}</div><div class="s2stamp">${city}<small>${L("PASSPORT STAMP · ×30 FOREVER","TIMBRO · ×30 PER SEMPRE")}</small></div>`;
  document.body.appendChild(ov);s2tPaint(ov,st);const kart=ov.querySelector(".s2kart"),dust=ov.querySelector(".s2dust"),lights=[...ov.querySelectorAll(".s2lights i")];
  let ended=false;const end=()=>{if(ended)return;ended=true;ov.remove();done()};
  const timers=[];const at=(ms,f)=>timers.push(setTimeout(()=>{if(!ended)f()},ms));
  ov.onclick=()=>{timers.forEach(clearTimeout);end()};
  [0,1,2].forEach(k=>at(300+k*450,()=>{lights[k].classList.add("r");blip(440,.12,"square",.06)}));
  at(1650,()=>{lights.forEach(l=>{l.classList.remove("r");l.classList.add("g")});blip(880,.25,"square",.08);ov.querySelector(".s2map").classList.add("s2go");
    // drive the leg that ends at the next city (before the first Tour, from the start line on the sea bridge)
    const seg=S2T_S[(next+S2T_N-1)%S2T_N],t0=performance.now(),dur=2300,from=st===0?.42:0;let lastPuff=0;
    const go=now=>{if(ended)return;const u=Math.min(1,(now-t0)/dur),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,[x,y,a]=s2tAt(seg,from+(1-from)*e);s2tPlace(kart,x,y,a);
      if(now-lastPuff>70&&u<.97){lastPuff=now;const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("cx",s2tF(x-Math.cos(a)*16));c.setAttribute("cy",s2tF(y-Math.sin(a)*16+2));c.setAttribute("r","3");dust.appendChild(c);setTimeout(()=>c.remove(),720)}
      if(u<1)requestAnimationFrame(go)};requestAnimationFrame(go)});
  at(4100,()=>{ov.querySelector(".s2stamp").classList.add("on");blip(150,.4,"sine",.2);const p=ov.querySelector(`.s2pin[data-i="${next}"]`);if(p){p.classList.remove("next");p.classList.add("done")}
    try{const r=ov.getBoundingClientRect();burst(r.width/2,r.height/2,30)}catch(e){}});
  at(5700,end)}

// ---------- the Rebirth tab in Season 2 ----------
{const css=document.createElement("style");css.textContent=".s2off{display:none!important}"
  +".s2tree{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin-top:8px}.s2br h4{margin:0 0 2px;font-size:15px}.s2br>small{display:block;color:var(--mute);font-size:12px;margin-bottom:6px}"
  +".s2br .hu{width:100%;margin-bottom:6px;cursor:pointer;flex-wrap:wrap;gap:4px 10px;align-items:flex-start}.s2br .hu .t{flex:1 1 100%}.s2br .hu .c{flex:1 1 100%;white-space:normal;line-height:1.3}.s2br .hu[disabled]{cursor:default}.s2br .hu.cap{border-color:#d4951a}.s2br .hu.end{border-style:dashed}"
    +".s2nonna{font-size:13px;color:var(--mute);margin:-6px 0 12px}";document.head.appendChild(css)}
const s2Pane=$("p-asc"),s2PerkH=s2Pane.querySelector('[data-i="perkH"]');
const s2S1=[...s2Pane.children].slice(0,[...s2Pane.children].indexOf(s2PerkH));   // the Season 1 rebirth, blessings and ascension
const s2Box=document.createElement("div");s2Box.id="s2box";s2Box.className="s2off";
s2Box.innerHTML=`<h3>${L("Season 2: Grand Reopening","Stagione 2: Grande Riapertura")}</h3>
<p class="hint">${L("Rebirth gives Laurels for the digits of Duecks you made this run (10^9 gives 1, 10^15 gives 128). Each Laurel is +4% production, softer past 40. Ascend for Crowns (+50% each), then take a Grand Tour for a Passport Stamp: ×30 production forever.","La rinascita dà Allori in base alle cifre di Dueck prodotti in questa partita (10^9 dà 1, 10^15 dà 128). Ogni Alloro dà +4% di produzione, meno oltre 40. Ascendi per le Corone (+50% ciascuna), poi fai un Gran Tour per un timbro: produzione ×30 per sempre.")}</p>
<dl class="stats" style="margin-bottom:8px">
 <dt>${L("Laurels","Allori")}</dt><dd id="s2Lau">0</dd><dt>${L("Unspent","Liberi")}</dt><dd id="s2LauF">0</dd>
 <dt>${L("Laurels on rebirth","Allori alla rinascita")}</dt><dd id="s2LauN">0</dd><dt>${L("Next Laurel at","Prossimo Alloro a")}</dt><dd id="s2LauAt">0</dd>
 <dt>${L("Laurel bonus","Bonus Allori")}</dt><dd id="s2LauB">×1</dd><dt>${L("Blessings","Benedizioni")}</dt><dd id="s2Bl">0</dd>
 <dt>${L("Crowns","Corone")}</dt><dd id="s2Cr">0</dd><dt>${L("Crown bonus","Bonus Corone")}</dt><dd id="s2CrB">×1</dd>
 <dt>${L("Passport Stamps","Timbri")}</dt><dd id="s2St">0</dd><dt>${L("Nonna's boost","Spinta della Nonna")}</dt><dd id="s2Np">×1</dd>
</dl>
<p class="s2nonna" id="s2NpT"></p>
<div class="btnrow"><button class="btn hot" id="s2Reb">Rebirth</button><button class="btn hot" id="s2All" hidden>Rebirth all the way</button></div>
<div class="btnrow"><button class="btn hot crownbtn" id="s2Asc">Ascend</button></div>
<div class="s2tour"><div class="s2th">${L("Grand Tour","Gran Tour")}<i></i><span class="s2lap" id="s2Lap"></span></div><p class="s2how">${L("Fill the Crowns bar, then drive to the next city. Every city stamps your passport: ×30 production forever.","Riempi la barra delle Corone, poi guida fino alla prossima città. Ogni città ti dà un timbro: produzione ×30 per sempre.")}</p><div class="s2mapw" id="s2MapBox"></div>
<div class="s2fuel"><span>${L("Crowns","Corone")}</span><div class="bar"><b id="s2Fuel"></b></div><span id="s2FuelT"></span></div>
<div class="btnrow"><button class="btn hot" id="s2Tour">Grand Tour</button></div></div>
<h3>${L("Blessings","Benedizioni")}</h3><div class="hlist"><button class="hu" id="s2Bless"><div class="t"><b></b><small>${L("Each Blessing doubles production. Spending Laurels doesn't lower your Laurel bonus. Lost on Ascension.","Ogni Benedizione raddoppia la produzione. Spendere Allori non abbassa il bonus. Si perdono con l'Ascensione.")}</small></div><div class="c"></div></button></div>
<h3>${L("Nonna's Cookbook","Il Ricettario della Nonna")}</h3>
<p class="hint">${L("Recipe Cards: 3 for every ×10 Duecks made this season, +1 per rebirth (first 30), +3 per Ascension, +10 per Grand Tour. Changed your mind? Reset your skills any time to get every card back, free.","Ricette: 3 ogni ×10 Dueck prodotti nella stagione, +1 per rinascita (prime 30), +3 per Ascensione, +10 per Gran Tour. Hai cambiato idea? Azzera le abilità quando vuoi e ti tornano tutte le ricette, gratis.")}</p>
<div class="btnrow"><span id="s2Cards" style="align-self:center;font-weight:700"></span><button class="btn" id="s2Respec">${L("↺ Reset skills","↺ Azzera abilità")}</button></div>
<div class="s2tree">${S2KB.map(([br,name,sub])=>`<div class="s2br"><h4>${name}</h4><small>${sub}</small>${S2K.filter(n=>n.br===br).map(n=>`<button class="hu ${n.kind}" data-sk="${n.id}"><div class="t"><b>${n.name}</b><small>${n.desc}</small></div><div class="c"></div></button>`).join("")}</div>`).join("")}</div>`;
s2Pane.insertBefore(s2Box,s2PerkH);
let s2Key="",s2RebArm=0,s2AscArm=0,s2TourArm=0,s2ResArm=0;
$("s2MapBox").innerHTML=s2tMap();let s2tSt=-1;
const s2Arm=(btn,armT,set,text)=>{if(Date.now()-armT>3000){set(Date.now());btn.textContent=text;setTimeout(()=>set(0),3000);return false}set(0);return true};
$("s2Reb").onclick=()=>{const g=s2LauFor(S.total);if(g<1||s2Chain)return;if(!s2Arm($("s2Reb"),s2RebArm,v=>s2RebArm=v,L(`Sure? Start over for +${fmt(g)} Laurels`,`Sicuro? Ricomincia per +${fmt(g)} Allori`)))return;s2Rebirth()};
$("s2All").onclick=()=>{if(s2Chain){s2Chain.stop=true;return}s2ChainStart()};
$("s2Asc").onclick=()=>{const g=s2CrFor(S.s2.lau);if(g<1||s2Chain)return;if(!s2Arm($("s2Asc"),s2AscArm,v=>s2AscArm=v,L(`Sure? Lose Laurels (keep √) and Blessings for +${fmt(g)} Crowns`,`Sicuro? Perdi Allori (tieni √) e Benedizioni per +${fmt(g)} Corone`)))return;s2Ascend()};
$("s2Tour").onclick=()=>{if(S.crown<s2TourNeed()||s2Chain)return;if(!s2Arm($("s2Tour"),s2TourArm,v=>s2TourArm=v,L("Sure? Crowns and Laurels go to √ for a Passport Stamp","Sicuro? Corone e Allori scendono a √ per un timbro")))return;s2Trip(s2Tour)};
$("s2Bless").onclick=s2BuyBlessing;
$("s2Respec").onclick=()=>{const n=s2Spent();if(n<1)return;if(!s2Arm($("s2Respec"),s2ResArm,v=>s2ResArm=v,L(`Sure? Clear every skill and get ${fmt(n)} cards back`,`Sicuro? Azzeri tutte le abilità e ti tornano ${fmt(n)} ricette`)))return;
  S.s2.sk={};recalc();s2Key="";blip(440,.1,"sine",.08);toast(L("Skills reset","Abilità azzerate"),L(`${fmt(n)} Recipe Cards are back. Spend them however you like.`,`${fmt(n)} ricette sono tornate. Spendile come vuoi.`))};
s2Box.querySelectorAll("[data-sk]").forEach(el=>el.onclick=()=>s2Buy(el.dataset.sk));


// Season 2 starts fresh: keep a sealed copy of the Season 1 save in this browser (the one with the most progress, if
// this happens more than once), then a brand new save. Everything resets (trophies, stats, Crowns, the lot) except the
// mini-game scores and your settings. The server also keeps the old cloud save in the player's save history.
// s2KeepOld seals this browser's Season 1 save as that copy; it is also used when a Season 2 cloud save is loaded over it
function s2KeepOld(){if(S.s2)return true;
  try{let old=null;try{const p=SVZ.open(localStorage.getItem(S2_BACKUP));old=p&&JSON.parse(p)}catch(_){}
    if(!old||(+old.ever||0)<=(S.ever||0))localStorage.setItem(S2_BACKUP,SVZ.seal(ser()));return true}catch(e){return false}}
function s2Begin(){if(S.s2||LOADFAIL)return false;
  if(!s2KeepOld()){toastAlways(L("Can't start","Impossibile"),L("This browser blocked storage, so your Season 1 save couldn't be kept.","Questo browser ha bloccato il salvataggio, quindi la Stagione 1 non può essere conservata."));return false}
  const keep={mute:S.mute,perf:S.perf,kas:S.kas,td:S.td,fish:S.fish,mafia:S.mafia,ski:S.ski,foot:S.foot,pz:S.pz,ns:S.ns,dc:S.dc};
  s2Chain=null;S=Object.assign(fresh(),keep);S.s2=s2New();lastUKey="";s2Key="";recalc();save(true);return true}

// Right after the live show every save moves into Season 2 with a reset. It goes by the web server's clock (the Date
// header of a request to this site), not by the countdown's dc-show-ended event or this computer's clock, so nobody can
// start Season 2 early. A save that comes back without Season 2 after that (another device, a cloud save) moves over too.
var s2Busy=false,s2T=0;
function s2Soon(d){clearTimeout(s2T);s2T=setTimeout(s2Check,d||0)}
function s2Check(){if(s2Busy||s2Open)return;s2Busy=true;
  fetch(location.pathname+"?s2="+Date.now(),{method:"HEAD",cache:"no-store"}).then(r=>{s2Busy=false;
    const t=Date.parse(r.headers.get("date")||"");if(isNaN(t)){s2Soon(15000);return}
    if(t>=S2_END){s2Open=true;s2Move();return}
    if(S.s2)s2Undo();
    s2Soon(Math.max(5000,Math.min(60000,S2_END-t)))}).catch(()=>{s2Busy=false;s2Soon(15000)})}
// a Season 2 save before the show is over: take Season 2 and everything only Season 2 can give back off it
function s2Undo(){delete S.s2;s2Chain=null;for(let i=S2_SHOP0;i<B.length;i++)S.own[i]=0;
  [...S.up].forEach(id=>{if(/^s2/.test(id))S.up.delete(id)});A.forEach((a,i)=>{if(a.s2)S.ach.delete(i)});
  lastUKey="";s2Key="";recalc();save(true)}
function s2Move(){if(!s2Open||S.s2||LOADFAIL||!s2Begin())return;
  toast(L("Season 2: Grand Reopening","Stagione 2: Grande Riapertura"),L("The show's over and a new season begins! Everything starts fresh: only your mini-game scores come with you. Open Rebirth to see what's new.","Lo spettacolo è finito e inizia una nuova stagione! Si riparte da zero: restano solo i punteggi dei minigiochi. Apri Rinascita per le novità."),12000);
  try{blip(523,.25,"sine",.12);setTimeout(()=>blip(784,.35,"sine",.12),180)}catch(_){}}
s2Check();setInterval(s2Move,5000);
addEventListener("dc-show-ended",()=>{if(!s2Open)s2Check()});   // the countdown says it's over: ask the server right away

{const r0=renderAsc;renderAsc=function(){const on=!!S.s2;
  s2S1.forEach(el=>el.classList.toggle("s2off",on));s2Box.classList.toggle("s2off",!on);
  if(!on){r0();return}
  s2Render();renderCrowns();
  // in Season 2, Crowns no longer multiply Laurels, and Season 1 Blessings are gone
  CR.forEach(([id],k)=>{if(id==="c5"||id==="c6"||id==="c9"){const el=crows[k];el.disabled=true;el.style.opacity=.45;el.querySelector(".c").textContent=L("Season 1 only","Solo Stagione 1")}})}}
{const st0=renderStats;renderStats=function(){st0();const r=$("s2StartRow");if(r)r.hidden=!!S.s2}}

function s2Render(){const s=S.s2,free=s.lau-s.lsp,g=s2LauFor(S.total);
  $("s2Lau").textContent=fmt(s.lau);$("s2LauF").textContent=fmt(free);$("s2LauN").textContent="+"+fmt(g);
  $("s2LauAt").textContent=fmt(s2LauAt(g+1))+L(" this run"," in questa partita");
  $("s2LauB").textContent="×"+fmt(s2LauMul());$("s2Bl").textContent=s.bl+" (×"+fmt(Math.pow(2,s.bl))+")";
  $("s2Cr").textContent=fmt(S.crown);$("s2CrB").textContent="×"+fmt(s2CrMul(S.crown));$("s2St").textContent=s.st+(s.st?" (×"+fmt(Math.pow(30,s.st))+")":"");
  $("s2Np").textContent="×"+fmt(s2NonnaMul());
  const left=Math.max(0,1800-s.np.t),ex=s2NonnaExtra();
  $("s2NpT").textContent=s.np.t<1800?L(`Nonna's Pep Talk: if your production hasn't doubled in ${time(left)} of play, Nonna steps in.`,`La spinta della Nonna: se la produzione non raddoppia in ${time(left)} di gioco, arriva la Nonna.`)
    :L(`Nonna is cheering you on: her boost doubles every 30 minutes until your production doubles${ex?` (+×${fmt(Math.pow(2,ex))} so far)`:""}.`,`La Nonna fa il tifo: la sua spinta raddoppia ogni 30 minuti finché la produzione non raddoppia${ex?` (+×${fmt(Math.pow(2,ex))} finora)`:""}.`);
  if(!s2RebArm)$("s2Reb").textContent=g>0?L(`Rebirth for +${fmt(g)} Laurels`,`Rinascita per +${fmt(g)} Allori`):L(`Rebirth (need ${fmt(1e9)} Duecks this run)`,`Rinascita (servono ${fmt(1e9)} Dueck in questa partita)`);
  $("s2Reb").disabled=g<1||!!s2Chain;
  const all=$("s2All");all.hidden=!s2Chain&&!(s.lau>0&&g>=s.lau);all.textContent=s2Chain?L(`Rebirthing all the way… ${s2Chain.n} so far (stop)`,`Rinascita fino in fondo… ${s2Chain.n} finora (ferma)`):L(`Rebirth all the way (each rebirth at least ×2 Laurels)`,`Rinascita fino in fondo (ogni rinascita almeno ×2 Allori)`);
  const cg=s2CrFor(s.lau),x2=cg>0&&s2CrMul(S.crown+cg)>=2*s2CrMul(S.crown);
  if(!s2AscArm)$("s2Asc").textContent=cg>0?L(`Ascend for +${fmt(cg)} Crowns${x2?" · you'll be 2× stronger":""}`,`Ascendi per +${fmt(cg)} Corone${x2?" · sarai 2× più forte":""}`):L(`Ascend (need ${fmt(400)} Laurels)`,`Ascendi (servono ${fmt(400)} Allori)`);
  $("s2Asc").disabled=cg<1||!!s2Chain;
  const need=s2TourNeed();if(!s2TourArm)$("s2Tour").textContent=S.crown>=need?L(`Start your engines: ${s2City(s.st)}`,`Accendi i motori: ${s2City(s.st)}`):L(`Next stop: ${s2City(s.st)}`,`Prossima tappa: ${s2City(s.st)}`);
  if(s2tSt!==s.st){s2tSt=s.st;s2tPaint($("s2MapBox"),s.st)}$("s2Lap").textContent=L("Lap ","Giro ")+ROM[Math.min(11,Math.floor(s.st/S2T_N))]+" · "+(s.st%S2T_N)+"/"+S2T_N;
  $("s2Fuel").style.width=Math.min(100,S.crown/need*100)+"%";$("s2FuelT").textContent=fmt(Math.min(S.crown,need))+" / "+fmt(need);$("s2Tour").disabled=S.crown<need||!!s2Chain;
  const bc=s2BlessCost(s.bl),bOk=s.lau>=bc&&free>=bc,be=$("s2Bless");be.querySelector("b").textContent=L(`Blessing ${s.bl+1}: production ×2`,`Benedizione ${s.bl+1}: produzione ×2`);
  be.querySelector(".c").textContent=fmt(bc)+" "+L("laurels","allori");be.disabled=!bOk;be.style.opacity=bOk?1:.55;
  const cards=s2Cards(),spent=s2Spent();$("s2Cards").textContent=L(`Recipe Cards: ${fmt(cards-spent)} free of ${fmt(cards)}`,`Ricette: ${fmt(cards-spent)} libere su ${fmt(cards)}`);
  {const rb=$("s2Respec");rb.disabled=spent<1;rb.title=L("Clears every skill in the Cookbook and gives all your Recipe Cards back. Free, any time.","Azzera tutte le abilità del Ricettario e ti ridà tutte le ricette. Gratis, quando vuoi.");
   if(!s2ResArm)rb.textContent=spent>0?L(`↺ Reset skills (+${fmt(spent)} cards back)`,`↺ Azzera abilità (+${fmt(spent)} ricette)`):L("↺ Reset skills (nothing to reset yet)","↺ Azzera abilità (niente da azzerare)")}
  s2Box.querySelectorAll("[data-sk]").forEach(el=>{const n=S2KM[el.dataset.sk],r=s2r(n.id),why=s2Why(n),c=s2NodeCost(n,r),ok=!why&&cards-spent>=c;
    el.querySelector(".c").textContent=(n.max===Infinity?(r?L("rank ","liv ")+r+" · ":""):n.max>1?r+"/"+n.max+" · ":"")+(why||c+" "+L(c===1?"card":"cards",c===1?"ricetta":"ricette"));
    el.classList.toggle("own",r>0&&(r>=n.max));el.disabled=!ok;el.style.opacity=ok||r>0?1:.55});}
