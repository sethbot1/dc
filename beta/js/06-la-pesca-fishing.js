



// ===== La Pesca: a fishing game off the harbour wall =====
// Hold to cast, hold to reel the lure in (let go and it sinks). Wait for the "!" and click to hook,
// then keep the fish inside the green bar until it's landed. Further out and deeper means rarer fish.
// Every catch is sold on the spot for real Duecks, scaled by your production.
const FS=(()=>{
// La Pesca: cast off the harbour wall and drop your line into the deep. The camera follows the lure down
// through five zones, from sunlit shallows to the abyss. Your rod sets how deep the line can go.
const WW=1000,XR=1320,WH=600,SURF=200,PIER=180,TIPX=PIER+64,TIPY=SURF-118,DAY=300,PXM=2,FLOOR=1500;
const N=a=>L(a[0],a[1]);const rr=(a,b)=>a+Math.random()*(b-a);const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const dep=y=>Math.max(0,(y-SURF)/PXM),yOf=m=>SURF+m*PXM;
// the seafloor: a shallow shelf by the pier, a coral wall, a ledge with a wreck, more drops, then the abyssal plain
const PROF=[[-400,9],[PIER,9],[470,29],[545,244],[590,330],[725,348],[780,700],[870,760],[935,1430],[1020,1488],[1400,1500],[1700,1505]];
const nz=x=>Math.sin(x*.031)*3+Math.sin(x*.077+1)*1.6+Math.sin(x*.17)*.8;
function profM(x){let i=0;while(i<PROF.length-2&&x>PROF[i+1][0])i++;const[a,ma]=PROF[i],[b,mb]=PROF[i+1];let k=cl((x-a)/(b-a),0,1);
  if(i===2){k=Math.floor(k*6)/6*.6+k*.4}else k=k*k*(3-2*k);const m=ma+(mb-ma)*k;return m+nz(x)*(x>990?1.3:.6+Math.min(m,400)/90)}
const SB=new Float32Array(600);for(let i=0;i<600;i++)SB[i]=yOf(Math.max(4,profM(i*4-400)));
const seabed=x=>{const f=(x+400)/4,i=cl(Math.floor(f),0,598),k=cl(f-i,0,1);return SB[i]+(SB[i+1]-SB[i])*k};
const FLOORY=yOf(FLOOR+20);
const ZONES=[[0,["Sunlit shallows","Acque basse"],"#5fc8e8"],[60,["The reef wall","La parete di corallo"],"#3a9ac0"],[250,["Twilight zone","Zona crepuscolare"],"#2a5a9a"],[700,["Midnight zone","Zona di mezzanotte"],"#3a3a7a"],[1150,["The abyss","L'abisso"],"#5a2a6a"]];
const zoneOf=m=>{let z=0;for(let i=0;i<ZONES.length;i++)if(m>=ZONES[i][0])z=i;return z};
// species. d depth band in metres, bot lives on the bottom, w kg, v value, df fight, r how common, tm when it bites
// (d day, s sunset, n night, a dawn), glow means it makes its own light in the dark
const SP=[
 {id:"acc",n:["Anchovy","Acciuga"],c:["#3f6a80","#d5e2e8"],st:"#7fa6bd",len:20,h:.24,d:[0,25],w:[.02,.06],v:3,df:.7,r:12,school:1},
 {id:"sar",n:["Sardine","Sardina"],c:["#4f7896","#e3ecf2"],st:"#2f5674",len:26,h:.28,d:[0,35],w:[.05,.15],v:4,df:.9,r:24},
 {id:"ora",n:["Gilt-head bream","Orata"],c:["#8b9aa4","#eef1f2"],st:"#e2b23a",len:40,h:.46,d:[4,45],w:[.3,1.6],v:12,df:1.8,r:14},
 {id:"tri",n:["Red mullet","Triglia"],c:["#c4524a","#f8d7bd"],st:"#efbd3c",len:30,h:.3,d:[8,60],bot:1,w:[.1,.5],v:15,df:1.7,r:12,tm:"dsa"},
 {id:"bra",n:["Sea bass","Branzino"],c:["#66798a","#e4eaee"],len:52,h:.3,d:[3,55],w:[.8,4],v:22,df:2.5,r:10},
 {id:"pol",n:["Octopus","Polpo"],emo:"🐙",len:38,d:[8,90],bot:1,w:[.5,3],v:34,df:3,r:6},
 {id:"cal",n:["Squid","Calamaro"],emo:"🦑",len:38,d:[10,120],w:[.2,1.2],v:38,df:3.2,r:9,tm:"sn"},
 {id:"mur",n:["Moray eel","Murena"],c:["#4a3c22","#b89a5a"],st:"#e8d890",len:92,h:.12,d:[25,220],bot:1,shape:"eel",w:[1,8],v:48,df:3.4,r:5},
 {id:"cer",n:["Dusky grouper","Cernia"],c:["#5c4636","#c8a888"],st:"#e8d0a8",len:74,h:.38,d:[40,230],w:[5,30],v:64,df:3.8,r:6,spots:1},
 {id:"ara",n:["Spiny lobster","Aragosta"],emo:"🦞",len:40,d:[30,260],bot:1,w:[.6,3],v:90,df:3.4,r:4},
 {id:"ric",n:["Amberjack","Ricciola"],c:["#6c7c86","#eceee0"],st:"#d8c03a",len:72,h:.28,d:[40,190],w:[4,18],v:70,df:4,r:5},
 {id:"ton",n:["Bluefin tuna","Tonno rosso"],c:["#1f3550","#ccd5de"],st:"#e6c34a",len:112,h:.34,d:[50,270],w:[40,220],v:170,df:5,r:2,shape:"tuna"},
 {id:"spa",n:["Swordfish","Pesce spada"],c:["#3c4c6a","#cbd2de"],len:120,h:.2,d:[80,420],w:[30,180],v:340,df:6,r:1.2,tm:"sn",shape:"sword"},
 {id:"oro",n:["The Golden Dueck","Il Dueck d'Oro"],c:["#e8b52c","#fff2b4"],st:"#c98b10",len:46,h:.38,d:[0,150],w:[1,3],v:1200,df:7,r:.16,gold:1},
 {id:"lan",n:["Lanternfish","Pesce lanterna"],c:["#2a3440","#8a9aaa"],len:18,h:.26,d:[200,750],w:[.01,.04],v:18,df:1.2,r:14,school:1,glow:"#7fe8ff"},
 {id:"asc",n:["Hatchetfish","Pesce ascia"],c:["#8a96a8","#eef2f8"],len:22,h:.62,d:[250,800],w:[.02,.08],v:26,df:1.5,r:10,glow:"#a8f0ff"},
 {id:"lun",n:["Ocean sunfish","Pesce luna"],c:["#6f808c","#d8dee2"],len:96,h:.9,d:[150,600],w:[200,1000],v:280,df:5.5,r:1.4,shape:"moon"},
 {id:"gam",n:["Red deep-sea prawn","Gambero rosso"],emo:"🦐",len:28,d:[300,900],bot:1,w:[.05,.2],v:42,df:2,r:7},
 {id:"reg",n:["Oarfish","Re di aringhe"],c:["#b8c4d0","#eef2f6"],st:"#e2303a",len:170,h:.09,d:[300,1000],shape:"oar",w:[20,150],v:650,df:6.5,r:.6},
 {id:"vip",n:["Viperfish","Pesce vipera"],c:["#1a2a3a","#3a5468"],len:42,h:.2,d:[600,1300],w:[.05,.3],v:240,df:5,r:5,glow:"#80b0ff",shape:"fang"},
 {id:"rana",n:["Anglerfish","Pesce pescatore"],c:["#2e2620","#4e3e32"],len:46,h:.78,d:[700,1500],w:[.5,8],v:420,df:5.5,r:4,glow:"#9ff8ff",shape:"angler"},
 {id:"ing",n:["Gulper eel","Anguilla pellicano"],c:["#1c1c26","#30303e"],len:110,h:.1,d:[800,1500],w:[.5,2],v:520,df:6,r:2.5,glow:"#ff70c0",shape:"gulper"},
 {id:"cag",n:["Giant squid","Calamaro gigante"],emo:"🦑",len:120,d:[800,1500],w:[50,275],v:1600,df:8,r:.5},
 {id:"chi",n:["Ghost shark","Chimera"],c:["#8a8aa0","#d0d0de"],len:84,h:.22,d:[900,1500],w:[1,5],v:900,df:6.5,r:2,shape:"chim"},
 {id:"gra",n:["Deep-sea crab","Granchio degli abissi"],emo:"🦀",len:34,d:[900,1500],bot:1,w:[1,6],v:260,df:4,r:4},
 {id:"cel",n:["Coelacanth","Celacanto"],c:["#2a3a5a","#6a7a9a"],len:110,h:.3,d:[1050,1500],bot:1,w:[40,90],v:2600,df:8,r:.45,spots:1},
 {id:"cri",n:["The Crystal Dueck","Il Dueck di Cristallo"],c:["#8ae0ff","#f0feff"],st:"#5ac8ff",len:50,h:.4,d:[1250,1500],w:[2,5],v:6000,df:9,r:.12,gold:1,crystal:1,glow:"#b8f4ff"},
 // more fish, added later (appended so saves keep working)
 {id:"gob",n:["Goby","Ghiozzo"],c:["#8a7a5a","#d8caa0"],len:14,h:.22,d:[0,20],bot:1,w:[.01,.04],v:3,df:.6,r:11},
 {id:"sgo",n:["Mackerel","Sgombro"],c:["#2f6a7a","#e4eef0"],st:"#1c4a5a",len:34,h:.24,d:[2,60],w:[.2,.9],v:9,df:1.4,r:15,school:1},
 {id:"sal",n:["Salema","Salpa"],c:["#8a9aa4","#eef1f2"],st:"#e8c23a",len:30,h:.3,d:[2,40],w:[.2,.7],v:7,df:1.2,r:13,school:1},
 {id:"dent",n:["Common dentex","Dentice"],c:["#7a8a9a","#e4a8a0"],len:56,h:.36,d:[10,120],w:[1,8],v:36,df:3,r:6},
 {id:"cef",n:["Mullet","Cefalo"],c:["#7a8890","#e8eef0"],len:42,h:.28,d:[0,30],w:[.4,2],v:11,df:1.6,r:12},
 {id:"scr",n:["Scorpionfish","Scorfano"],c:["#8a3a2a","#d8a888"],st:"#e8c8a0",len:34,h:.34,d:[10,160],bot:1,w:[.3,1.4],v:40,df:2.4,r:6,spots:1},
 {id:"raz",n:["Stingray","Razza"],c:["#6a5a4a","#d8c8b0"],len:70,h:.2,d:[10,150],bot:1,shape:"moon",w:[3,40],v:80,df:4.2,r:3},
 {id:"seppia",n:["Cuttlefish","Seppia"],c:["#8a7658","#ecdfc2"],len:36,h:.32,shape:"squid",cuttle:1,d:[5,100],w:[.3,2],v:28,df:2.6,r:8,tm:"sn"},
 {id:"cav",n:["Seahorse","Cavalluccio marino"],c:["#e8a83a","#f8e0a0"],st:"#c8782a",len:20,h:.5,shape:"sea",d:[0,25],w:[.005,.03],v:60,df:1,r:1.5},
 {id:"aro",n:["Little tunny","Tonnetto"],c:["#2a4a6a","#cfd8de"],st:"#3a5a7a",len:60,h:.3,d:[10,180],w:[2,10],v:55,df:3.8,r:5,shape:"tuna"},
 {id:"den",n:["Dolphinfish","Lampuga"],c:["#2aa87a","#f0d84a"],st:"#e8d040",len:96,h:.32,d:[0,110],w:[5,25],v:110,df:4.6,r:2.4},
 {id:"squ",n:["Angel shark","Squadro"],c:["#7a6a58","#d8ccb8"],len:100,h:.18,d:[30,260],bot:1,w:[10,60],v:150,df:5,r:1.6,shape:"sword"},
 {id:"lam",n:["Opah","Pesce re"],c:["#c8484a","#8ab8d8"],st:"#e8484a",len:90,h:.62,d:[200,700],w:[40,100],v:420,df:5.5,r:1.2,shape:"moon",spots:1},
 {id:"fri",n:["Frilled shark","Squalo ciabattino"],c:["#4a4036","#8a7a68"],len:130,h:.1,d:[600,1300],w:[10,60],v:700,df:6.5,r:1.4,shape:"eel"},
 {id:"bar",n:["Barreleye","Pesce occhi a botte"],c:["#aab4c0","#e8f0f6"],len:20,h:.3,d:[500,1100],w:[.02,.1],v:180,df:2.4,r:6,glow:"#b8ffd8"},
 {id:"fan",n:["Fangtooth","Pesce zanna"],c:["#1a1a22","#3a3a48"],len:24,h:.34,d:[700,1500],w:[.05,.3],v:300,df:4.4,r:5,glow:"#ff9060",shape:"fang"},
 {id:"vam",n:["Vampire squid","Calamaro vampiro"],c:["#5a1426","#b03650"],len:30,h:.36,shape:"squid",cape:1,d:[800,1500],w:[.05,.3],v:480,df:4,r:3},
 {id:"hag",n:["Hagfish","Missina"],c:["#6a5a62","#b8a8b0"],len:60,h:.1,d:[900,1500],bot:1,shape:"eel",w:[.2,1],v:210,df:2.6,r:5},
 {id:"abp",n:["Dumbo octopus","Polpo dumbo"],c:["#e69ab4","#f8cddb"],len:28,h:.34,shape:"octo",d:[1000,1500],bot:1,w:[.1,.8],v:520,df:3.6,r:2.6},
 {id:"meg",n:["Megamouth shark","Squalo bocca grande"],c:["#3a4252","#aab4c0"],len:150,h:.24,d:[1000,1500],w:[400,1200],v:3800,df:8.5,r:.3,shape:"sword"}];
const SPI=Object.fromEntries(SP.map(s=>[s.id,s]));
// things on the seabed: rest the lure on one, then click to snag it
const JK={boot:{e:"👢",n:["Old boot","Scarpa vecchia"],v:.5,df:.5,r:10,d:[5,300]},can:{e:"🥫",n:["Tin of tomatoes","Barattolo di pelati"],v:.7,df:.5,r:10,d:[5,300]},
  radio:{e:"📻",n:["Old radio","Vecchia radio"],v:1,df:.8,r:5,d:[20,700]},
  amph:{e:"🏺",n:["Roman amphora","Anfora romana"],v:50,df:1.6,r:3,tr:1,d:[10,140]},anc:{e:"⚓",n:["Ancient anchor","Ancora antica"],v:120,df:2,r:2,tr:1,d:[60,500]},
  comp:{e:"🧭",n:["Captain's compass","Bussola del capitano"],v:180,df:2,r:1.6,tr:1,d:[320,600]},chest:{e:"🧰",n:["Sunken chest","Forziere sommerso"],v:260,df:2.4,r:1.4,tr:1,d:[320,700]},
  crown:{e:"👑",n:["Lost crown","Corona perduta"],v:1500,df:4,r:.6,tr:1,d:[1000,1500]}};
const TOTAL=SP.length+Object.values(JK).filter(k=>k.tr).length;
const RODS=[{n:["Bamboo pole","Canna di bambù"],dep:35,z:.34,rl:1,cs:.6,c:[0,0]},
 {n:["Carbon rod","Canna in carbonio"],dep:100,z:.38,rl:1.2,cs:.75,c:[300,60]},
 {n:["Deep-sea rod","Canna da altura"],dep:260,z:.42,rl:1.4,cs:.86,c:[4000,400]},
 {n:["Trawler rig","Canna da traina"],dep:620,z:.46,rl:1.6,cs:.94,c:[40000,1500]},
 {n:["Abyss reel","Mulinello degli abissi"],dep:1150,z:.5,rl:1.85,cs:1,c:[400000,6000]},
 {n:["The Golden Rod","La Canna d'Oro"],dep:1500,z:.56,rl:2.1,cs:1,c:[3000000,20000]}];
const BAIT=[{n:["Worms","Lombrichi"],b:1,ra:1,col:"#d9737c",lamp:120,c:[0,0]},{n:["Shrimp","Gamberetti"],b:1.4,ra:1.6,col:"#f29a6b",lamp:130,c:[200,40]},
  {n:["Baby squid","Calamaretti"],b:1.8,ra:2.4,col:"#efe2d6",lamp:140,c:[3000,300]},{n:["Glow lure","Esca luminosa"],b:2.05,ra:3,col:"#7fe8ff",lamp:210,glow:1,c:[30000,1200]},
  {n:["Golden lure","Esca d'oro"],b:2.4,ra:3.8,col:"#ffd54a",lamp:230,glow:1,c:[300000,5000]}];
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1);
const priceOf=c=>Math.round(Math.max(c[0],base()*c[1]));
const valOf=(v,wk)=>Math.max(v*6,base()*v)*(.8+.5*wk);
const RAR=v=>v<10?[L("Common","Comune"),"#7b8a95"]:v<30?[L("Uncommon","Non comune"),"#2f8a57"]:v<100?[L("Rare","Raro"),"#2f6fc0"]:v<500?[L("Epic","Epico"),"#8a3fc0"]:v<2000?[L("Legendary","Leggendario"),"#d08a00"]:[L("Mythic","Mitico"),"#c0306a"];
// saves from before the deep sea had 4 rods and 4 baits: the top ones map onto the new ladder
const fsS=()=>{if(!S.fish||typeof S.fish!=="object")S.fish={n:0,earned:0,sp:{},rod:0,bait:0,best:0,v:2};const f=S.fish;if(!f.sp||typeof f.sp!=="object")f.sp={};
  if(f.v!==2){f.v=2;f.rod=[0,1,2,4][f.rod|0]??0;f.bait=[0,1,2,4][f.bait|0]??0}f.rod=cl(f.rod|0,0,RODS.length-1);f.bait=cl(f.bait|0,0,BAIT.length-1);return f};
const rod=()=>RODS[fsS().rod],bait=()=>BAIT[fsS().bait];
let open=false,raf=0,lastF=0,mode="ready",hold=false,charge=0,chDir=1,lure={x:TIPX,y:TIPY,tw:0},fish=[],eng=null,F=null,junk=[],parts=[],tod=.08,t=0,
  lay={s:1,ox:0,oy:0,W:0,H:0,dpr:1},biteT=0,reelT=0,msgT=0,uiT=0,sess={n:0,earned:0,deep:0},fid=0,hint=0,camY=0,camX=WW/2,camZ=1,keys={},zoneSeen=0,atLimit=false,spawnT=0;
const cv=$("fscv");
// ---------- the sky clock ----------
const KF=[[0,"#3f93c4","#ffe9c2","#2a8fae","#0b3550","#7f9ea8"],[.42,"#3f93c4","#ffe9c2","#2a8fae","#0b3550","#7f9ea8"],[.5,"#40508f","#f7a26a","#3a6f95","#0b2a45","#6d5878"],
  [.6,"#0b1430","#27335d","#163a5a","#04111f","#1d2340"],[.88,"#0b1430","#27335d","#163a5a","#04111f","#1d2340"],[.95,"#4a6fa8","#f3c7a0","#2f7096","#082a42","#6f7d98"],[1,"#3f93c4","#ffe9c2","#2a8fae","#0b3550","#7f9ea8"]];
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,k)=>{const A=hx(a),B=hx(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*cl(k,0,1)).toString(16).padStart(2,"0")).join("")};
function pal(){let i=0;while(i<KF.length-2&&tod>KF[i+1][0])i++;const a=KF[i],b=KF[i+1],k=cl((tod-a[0])/((b[0]-a[0])||1),0,1);const r=[];for(let j=1;j<6;j++)r.push(mix(a[j],b[j],k));return r}
const night=()=>tod<.5?0:tod<.6?(tod-.5)/.1:tod<.88?1:tod<.95?1-(tod-.88)/.07:0;
const phase=()=>tod<.45?"d":tod<.6?"s":tod<.9?"n":"a";
const PHN={d:["☀️",["Day","Giorno"]],s:["🌅",["Sunset","Tramonto"]],n:["🌙",["Night","Notte"]],a:["🌄",["Dawn","Alba"]]};
// water colour by depth: the surface follows the sky, then it's the same deep blue to black, day or night
function waterAt(m,sea,deep,nf){if(m<50)return mix(mix(sea,deep,m/50),"#03101e",nf*.35*(m/50));const S2=[[50,mix(deep,"#03101e",nf*.35)],[220,"#062a44"],[600,"#04162c"],[1100,"#020a18"],[1600,"#01040a"]];
  for(let i=0;i<S2.length-1;i++)if(m<S2[i+1][0])return mix(S2[i][1],S2[i+1][1],(m-S2[i][0])/(S2[i+1][0]-S2[i][0]));return"#01040a"}
function rockAt(m,nf){const S2=[[0,"#c9b27a"],[30,"#b49a66"],[45,"#6a5a4c"],[250,"#3e3a3c"],[700,"#24232a"],[1500,"#121218"]];let c="#121218";for(let i=0;i<S2.length-1;i++)if(m<S2[i+1][0]){c=mix(S2[i][1],S2[i+1][1],(m-S2[i][0])/(S2[i+1][0]-S2[i][0]));break}return m<80?mix(c,"#06121e",nf*.45):c}
// ---------- fixed scenery, built once ----------
const R0=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);const RR=(a,b)=>a+R0()*(b-a);
const STARS=Array.from({length:80},()=>[R0()*WW,R0()*(SURF-30),R0()*1.4+.4,R0()*6]);
const HILL1=Array.from({length:41},(_,i)=>[i*25,SURF-40-Math.sin(i*.45)*22-Math.sin(i*1.3)*9-R0()*6]);
const CLOUDS=Array.from({length:6},()=>({x:R0()*1200,y:RR(30,110),w:RR(60,130),sp:RR(3,7)}));
const cliffY=x=>SURF-(x<560?0:Math.min(1,(x-560)/90)*(70+Math.sin(x*.02)*12));
const HOUSES=[];{let x=575;const cols=["#e8a33d","#d9534a","#f1d27a","#e88a5f","#c9b7a0","#f0b9a2","#7fb3a8","#e6c98f","#d97b5c"];while(x<990){const w=RR(16,28),h=RR(20,44);HOUSES.push({x,w,h,c:cols[Math.floor(R0()*cols.length)],y:cliffY(x+w/2),win:Array.from({length:4},()=>R0()<.6)});x+=w*.82}}
// sea life on the bottom: seagrass and urchins on the shelf, red coral and sea fans on the wall, sponges deeper, tube worms by the vents
const surfAt=m=>{let a=470,b=1100;for(let i=0;i<30;i++){const c=(a+b)/2;if(dep(seabed(c))<m)a=c;else b=c}return a};
const GRASS=[],DEC=[];
for(let x=PIER-380;x<466;x+=RR(5,11))GRASS.push({x,h:RR(14,40),ph:R0()*6,c:R0()<.5?"#2f6b3c":"#4a7a2a"});
for(let i=0;i<14;i++)DEC.push({k:"urchin",x:RR(PIER+20,460),s:RR(.7,1.2)});for(let i=0;i<7;i++)DEC.push({k:"star",x:RR(PIER+10,460),s:RR(.8,1.2),a:R0()*6});
for(let i=0;i<12;i++)DEC.push({k:"stone",x:RR(PIER-100,465),s:RR(6,16)});
DEC.push({k:"column",x:395},{k:"column2",x:430});
for(let m=40;m<250;m+=RR(7,14)){const x=surfAt(m);DEC.push({k:R0()<.55?"coral":R0()<.6?"fan":"sponge",x,y:seabed(x),s:RR(.7,1.3),c:R0()})}
for(let m=250;m<1400;m+=RR(25,50)){const x=surfAt(m);DEC.push({k:R0()<.5?"glass":"whip",x,y:seabed(x),s:RR(.7,1.2)})}
for(let x=598;x<720;x+=RR(18,30))if(x<615||x>705)DEC.push({k:"glass",x,y:seabed(x),s:RR(.6,1)});
DEC.push({k:"wreck",x:660});
for(let x=1035;x<1150;x+=RR(9,16))DEC.push({k:"worm",x,s:RR(.7,1.3)});DEC.push({k:"vent",x:1070,s:1.2},{k:"vent",x:1112,s:.85},{k:"sub",x:1235});
for(let i=0;i<10;i++)DEC.push({k:R0()<.5?"cuke":"brittle",x:RR(1000,1310),s:RR(.8,1.2),a:R0()*6});
for(let m=32;m<1400;m+=RR(14,26)){const x=surfAt(m);if(R0()<.6)DEC.push({k:m<120?"algae":"anem",x,y:seabed(x),s:RR(.7,1.2),c:R0()})}
for(let x=770;x<850;x+=RR(20,35))DEC.push({k:"pen",x,s:RR(.8,1.2)});
DEC.forEach(d=>{if(d.y==null)d.y=seabed(d.x)});
const JELLY=Array.from({length:18},(_,i)=>{const deepJ=i>3;return{x:deepJ?RR(560,1290):RR(PIER+40,460),m:deepJ?RR(120,1350):RR(4,22),s:RR(.7,1.3),ph:R0()*6,c:deepJ?(R0()<.5?"#ff7ad9":"#7fe8ff"):"#e8d0ff"}});
let snow=[];
// ---------- fish ----------
function canBite(S){return !S.tm||S.tm.includes(phase())}
function spawn(){const cy=camY+WH/2,vw=(lay.W&&lay.s?lay.W/lay.s:WW)/camZ,x=cl(camX+rr(-vw*.6,vw*.6),PIER+24,XR-16),bed=seabed(x);let y,bot=false;
  if(Math.random()<.32){y=bed-rr(6,18);bot=true}else{const lo=Math.max(SURF+12,cy-WH*.75),hi=Math.min(bed-14,cy+WH*.75);if(hi<=lo)return;y=rr(lo,hi)}
  if(Math.abs(y-cy)>WH*.8)return;const m=dep(y),ra=bait().ra;
  const pool=SP.filter(S=>canBite(S)&&m>=S.d[0]-4&&m<=S.d[1]+4&&(S.bot?bot:true)).map(S=>[S,S.r*(S.v>=50?ra:1)]);if(!pool.length)return;
  let tot=pool.reduce((a,b)=>a+b[1],0),r=Math.random()*tot,S=pool[0][0];for(const[s,w]of pool)if((r-=w)<=0){S=s;break}
  const n=S.school?4:1,dir=Math.random()<.5?-1:1;
  for(let i=0;i<n;i++){const fx=x+rr(-24,24),fy=Math.min(y+rr(-14,14),seabed(fx)-8);fish.push({id:++fid,S,x:fx,y:fy,ty:fy,dir,sp:rr(14,26)*(S.len>80?1.4:1),len:S.len*rr(.85,1.15),ph:Math.random()*6,a:0,life:rr(25,60),st:"swim",tt:0,bot})}}
function junkSpawn(){if(junk.length>=5)return;const vw=(lay.W&&lay.s?lay.W/lay.s:WW)/camZ,x=cl(camX+rr(-vw*.6,vw*.6),PIER+30,XR-20),y=seabed(x)-6,m=dep(y);if(Math.abs(y-(camY+WH/2))>WH)return;
  const ks=Object.keys(JK).filter(k=>m>=JK[k].d[0]&&m<=JK[k].d[1]);if(!ks.length)return;const tot=ks.reduce((a,k)=>a+JK[k].r,0);let r=Math.random()*tot,k=ks[0];for(const q of ks)if((r-=JK[q].r)<=0){k=q;break}
  junk.push({k,x,y,a:0})}
function puff(x,y,n,col,up){for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-60,60),vy:up?rr(-160,-40):rr(-30,30),t:rr(.4,.9),m:.9,c:col,r:rr(1.5,3.5),g:up?420:0})}
function bubble(x,y){parts.push({x,y,vx:rr(-6,6),vy:rr(-40,-25),t:rr(1,2.2),m:2.2,c:"bub",r:rr(1.5,3.2),g:0})}
// ---------- input ----------
function press(){if(!open||$("fsOv").innerHTML&&mode!=="catch")return;hold=true;
  if(mode==="catch"){closeCard();hold=false;return}
  if(mode==="ready"){mode="charge";charge=0;chDir=1;return}
  if(mode==="water"){
    if(eng&&eng.st==="bite"){hook(eng);return}
    if(eng&&(eng.st==="nib"||eng.st==="app")){hold=false;msg(L("Something's nibbling… wait for the !","Qualcosa rosicchia… aspetta il !"),1.6);return}
    const j=junk.find(o=>o.a>.8&&Math.hypot(o.x-lure.x,o.y-lure.y)<26&&lure.y>=seabed(lure.x)-14);if(j){snag(j);return}}}
function release(){hold=false;if(mode==="charge")cast(charge)}
function cast(p){mode="fly";const dist=40+p*(XR-PIER-130)*(.5+.5*rod().cs),tx=Math.min(XR-40,TIPX+dist),T=.6+p*.75,g=900;
  lure={x:TIPX,y:TIPY,vx:(tx-TIPX)/T,vy:(SURF-TIPY-.5*g*T*T)/T,tw:0,g};zoneSeen=0;SFX.hiss(.3,1600,.6,.09);SFX.hiss(.2,3200,1,.04,.05)}
function hook(f){f.st="hooked";mode="fight";F={f,mk:.45,tgt:.5,mt:0,z:.25,zv:0,pr:.4,sx:lure.x,sy:lure.y};
  SFX.tone(880,.07,"square",.04);SFX.tone(1320,.12,"square",.035,.06);puff(lure.x,lure.y,8,"#e8f6ff",0);
  if(!hint){hint=1;msg(L("Hooked! Hold to lift the green bar, let go to drop it. Keep the fish inside.","Preso! Tieni premuto per alzare la barra verde, lascia per abbassarla. Tieni dentro il pesce."),4)}}
function snag(j){mode="fight";F={j,f:{S:{df:JK[j.k].df,len:20}},mk:.45,tgt:.5,mt:0,z:.25,zv:0,pr:.4,sx:lure.x,sy:lure.y};junk=junk.filter(o=>o!==j);SFX.tone(240,.12,"triangle",.06);msg(L("Snagged something on the bottom…","Hai agganciato qualcosa sul fondo…"),2)}
function lost(){const f=F.f;if(!F.j){f.st="flee";f.x=lure.x;f.y=lure.y}F=null;eng=null;mode="water";hold=false;SFX.lose(1);msg(L("Snap! It got away. Your lure sinks again.","Snap! È scappato. L'esca torna giù."),2.5)}
function land(){const f=F.f,J=F.j,s=fsS();let rec;const fromM=Math.round(dep(F.sy));
  if(J){const k=JK[J.k],v=valOf(k.v,Math.random());rec={junk:J.k,name:N(k.n),e:k.e,v,tr:k.tr};if(k.tr){s.sp[J.k]=s.sp[J.k]||{n:0,b:0};s.sp[J.k].n++;rec.isNew=s.sp[J.k].n===1}}
  else{const S=f.S,wk=Math.pow(Math.random(),1.6),kg=S.w[0]+(S.w[1]-S.w[0])*wk,v=valOf(S.v,wk),e=s.sp[S.id]||(s.sp[S.id]={n:0,b:0});e.n++;
    rec={S,name:N(S.n),kg,v,isNew:e.n===1,isRec:e.n>1&&kg>e.b};e.b=Math.max(e.b,kg);fish=fish.filter(x=>x!==f)}
  rec.m=fromM;earn(rec.v);s.n++;s.earned+=rec.v;s.best=Math.max(s.best||0,rec.v);s.deep=Math.max(s.deep||0,fromM);sess.n++;sess.earned+=rec.v;F=null;eng=null;mode="catch";showCard(rec);
  if(rec.S&&rec.S.gold){SFX.big();coinRain(40)}else if(rec.isNew){SFX.bell()}else if(rec.v>base()*30)SFX.win(2);else SFX.coin();ui(true)}
// ---------- the loop ----------
function step(dt){t+=dt;tod=(tod+dt/DAY)%1;
  spawnT-=dt;if(spawnT<0){spawnT=.12;if(fish.length<(PERF?9:15))spawn()}if(Math.random()<dt*.08)junkSpawn();
  const cy=camY+WH/2;junk=junk.filter(j=>Math.abs(j.y-cy)<WH*1.6||mode==="fight"&&F&&F.j===j);
  for(const j of junk)j.a=Math.min(1,j.a+dt);
  for(const f of fish){f.ph+=dt;const bot=seabed(f.x)-8;
    if(f.st==="swim"){f.a=Math.min(1,f.a+dt*.8);f.life-=dt;const nx=f.x+f.dir*f.sp*dt,ahead=seabed(nx+f.dir*f.len*.5);
      if(nx<PIER+14&&f.dir<0||nx>XR-12&&f.dir>0||ahead<f.y+6)f.dir*=-1;else f.x=nx;
      if(Math.random()<dt*.2){f.ty=f.bot?seabed(f.x)-rr(6,16):cl(f.y+rr(-30,30),yOf(Math.max(0,f.S.d[0]-4))+6,Math.min(yOf(f.S.d[1]+4),seabed(f.x)-10))}
      f.y+=(f.ty-f.y)*dt*.6+Math.sin(f.ph*2)*dt*4;if(f.life<0||Math.abs(f.y-cy)>WH*1.4)f.st="leave";if(!canBite(f.S))f.life=Math.min(f.life,2)}
    else if(f.st==="leave"||f.st==="flee"){f.a-=dt*(f.st==="flee"?1.3:.6);f.x+=f.dir*f.sp*(f.st==="flee"?3.5:1)*dt;if(f.st==="flee"&&lure)f.dir=f.x<lure.x?-1:1}
    else if(f.st==="app"){const dir=lure.x>f.x?1:-1;f.dir=dir;const tx=lure.x-dir*f.len*.48,ty=cl(lure.y,SURF+8,seabed(tx)-8),dx=tx-f.x,dy=ty-f.y,d=Math.hypot(dx,dy),mv=(f.sp*3+60)*dt;
      f.at=(f.at||0)+dt;if(f.at>6){f.st="swim";f.at=0;f.life=Math.min(f.life,3);if(eng===f)eng=null;continue}
      if(d<=mv+3){f.at=0;f.x=tx;f.y=ty;f.st="nib";f.nb=Math.floor(Math.random()*2);f.tt=rr(.3,.6)}else{f.x+=dx/d*mv;f.y+=dy/d*mv}}
    else if(f.st==="nib"||f.st==="bite"){f.x=lure.x-f.dir*f.len*.48;f.y=lure.y;f.tt-=dt;
      if(f.st==="nib"&&f.tt<0){if(f.nb>0){f.nb--;f.tt=rr(.35,.6);lure.tw=.16;SFX.tone(620,.05,"sine",.045);bubble(lure.x,lure.y)}else{f.st="bite";f.tt=1.5+fsS().rod*.1;lure.tw=.5;SFX.tone(1040,.06,"square",.04);SFX.tone(1560,.09,"square",.035,.07);puff(lure.x,lure.y,6,"#e8f6ff",0)}}
      else if(f.st==="bite"&&f.tt<0){f.st="flee";eng=null;msg(L("Too slow! It stole the bait.","Troppo lento! Ha rubato l'esca."),2.2);SFX.lose(1)}}
    if(f.st!=="hooked")f.y=cl(f.y,SURF+8,bot)}
  fish=fish.filter(f=>f.a>0||f.st==="swim"||f.st==="hooked");
  if(mode==="charge"){charge+=chDir*dt*1.15;if(charge>=1){charge=1;chDir=-1}if(charge<=0){charge=0;chDir=1}}
  else if(mode==="fly"){lure.vy+=lure.g*dt;lure.x+=lure.vx*dt;lure.y+=lure.vy*dt;if(lure.y>=SURF){lure.y=SURF+2;mode="water";puff(lure.x,SURF,14,"#e8f6ff",1);SFX.hiss(.3,900,.5,.16);SFX.tone(180,.12,"sine",.08,0,90);for(let i=0;i<5;i++)bubble(lure.x+rr(-6,6),SURF+rr(4,16))}}
  else if(mode==="water"){lure.tw=Math.max(0,lure.tw-dt);const bot=seabed(lure.x)-5,lim=yOf(rod().dep),busy=eng&&(eng.st==="nib"||eng.st==="bite");
    if(hold&&!busy){const tx=PIER+8,ty=SURF+4,dx=tx-lure.x,dy=ty-lure.y,d=Math.hypot(dx,dy),mv=(175+Math.max(0,lure.y-SURF)*.32)*rod().rl*dt;
      if(d<16){mode="ready";if(eng){eng.st="swim";eng=null}}else{lure.x+=dx/d*mv;lure.y+=dy/d*mv*1.1;lure.y=Math.min(lure.y,bot)}
      reelT-=dt;if(reelT<0){reelT=.08;SFX.tick()}}
    else if(!busy){const fast=keys.ArrowDown||keys.s||keys.S,stop=keys.ArrowUp||keys.w||keys.W;if(!stop)lure.y+=(70+Math.min(160,(lure.y-SURF)*.06))*(fast?2.6:1)*dt;
      const sx=(keys.ArrowRight||keys.d||keys.D?1:0)-(keys.ArrowLeft||keys.a||keys.A?1:0);if(sx){const nx=cl(lure.x+sx*120*dt,PIER+12,XR-12);if(seabed(nx)>lure.y+4)lure.x=nx}}
    atLimit=lure.y>=lim-1&&bot>lim+4;lure.y=Math.min(lure.y,bot,lim);
    const z=zoneOf(dep(lure.y));if(z>zoneSeen){zoneSeen=z;msg(`${N(ZONES[z][1])} · ${ZONES[z][0]} m`,2.4);SFX.tone(330+z*90,.3,"sine",.05);SFX.tone(495+z*90,.4,"sine",.03,.12)}
    if(Math.random()<dt*.6)bubble(lure.x,lure.y);
    biteT-=dt;if(biteT<0&&!eng&&mode==="water"){biteT=.3;for(const f of fish){if(f.st!=="swim"||f.a<.8)continue;const d=Math.hypot(f.x-lure.x,f.y-lure.y);
      if(d<170&&Math.random()<.35*bait().b*(f.S.v>=50?.75:1)*(hold?.6:1)){eng=f;f.st="app";break}}}}
  else if(mode==="fight"){const df=F.f.S.df,r=rod();F.mt-=dt;if(F.mt<0){F.tgt=cl(F.mk+rr(-.5,.5)*(.4+df*.08),0,1);F.mt=rr(.6,1.8)/(1+df*.08)}
    const spd=(.12+Math.min(df,7.5)*.06)*dt;F.mk=cl(F.mk+cl(F.tgt-F.mk,-spd,spd)+Math.sin(t*(4+df))*.003*df,0,1);
    F.zv+=((hold?1.15:-1.05)-F.zv)*Math.min(1,dt*12);F.z+=F.zv*dt;if(F.z<0){F.z=0;F.zv=-F.zv*.3}if(F.z>1-r.z){F.z=1-r.z;F.zv=Math.min(0,F.zv)}
    const inZ=F.mk>=F.z-.01&&F.mk<=F.z+r.z+.01;F.in=inZ;F.pr+=inZ?.42*r.rl/(1+df*.06)*dt:-(.08+df*.016)*dt;
    const k=cl((F.pr-.4)/.6,0,1),kk=k*k;lure.x=F.sx+(PIER+16-F.sx)*kk+Math.sin(t*17)*(inZ?1:4);lure.y=F.sy+(SURF+18-F.sy)*kk+Math.cos(t*13)*(inZ?1:3);
    if(F.f.st==="hooked"){F.f.x=lure.x+F.f.dir*F.f.len*.45;F.f.y=lure.y;F.f.dir=lure.x>PIER+40?1:-1}
    reelT-=dt;if(reelT<0){reelT=inZ?.07:.16;SFX.tone(inZ?2300:900,.02,"square",.016)}if(Math.random()<dt*4)bubble(lure.x,lure.y);
    if(F.pr>=1)land();else if(F.pr<=0)lost()}
  // the camera follows the lure under water and comes back up for the cast
  camStep(dt,lure&&(mode==="water"||mode==="fight"));
  for(const p of parts){p.t-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.c==="bub"&&p.y<SURF+2)p.t=0;if(p.g&&p.y>SURF+4)p.t=0}
  parts=parts.filter(p=>p.t>0);if(PERF&&parts.length>60)parts.splice(0,parts.length-60);
  // marine snow drifts in the view
  if(!snow.length)snow=Array.from({length:PERF?30:70},()=>({x:rr(0,WW),y:rr(0,WH),z:rr(.4,1)}));
  for(const p of snow){p.y+=(6+p.z*8)*dt;p.x+=Math.sin(t*.5+p.y*.02)*3*dt;if(p.y>WH)p.y-=WH}}
// the camera: whole harbour at the top, then it zooms in and follows the lure as it goes deep
function camStep(dt,dive){let tz=1,tx=WW/2,ty=0;if(dive){const m=dep(lure.y);tz=1+.6*cl((m-12)/90,0,1);tx=lure.x;ty=lure.y-WH/2+20}
  const k=Math.min(1,dt*(mode==="fight"?5:3));camZ+=(tz-camZ)*k;const vw=(lay.W&&lay.s?lay.W/lay.s:WW)/camZ,vh=(lay.H&&lay.s?lay.H/lay.s:WH)/camZ,lo=vw/2-30,hi=(camZ>1.15||lure.x>WW-80?XR+30:WW+40)-vw/2;
  tx=lo<hi?cl(tx,lo,hi):WW/2;const cyT=cl(ty+WH/2,Math.min(WH/2,vh/2),FLOORY+30-vh/2);camX+=(tx-camX)*k;camY+=(cyT-WH/2-camY)*k}
// ---------- drawing ----------
const eC={};function emo(e,px){px=Math.max(8,Math.round(px));const k=e+px;if(eC[k])return eC[k];const c=document.createElement("canvas"),s=Math.ceil(px*1.4);c.width=c.height=s;const g=c.getContext("2d");
  g.font=`${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillText(e,s/2,s/2+px*.06);return eC[k]=c}
function ribbon(g,pts,w0,w1,col){for(let i=0;i<pts.length-1;i++){g.strokeStyle=col;g.lineWidth=w0+(w1-w0)*i/(pts.length-1);g.beginPath();g.moveTo(pts[i][0],pts[i][1]);g.lineTo(pts[i+1][0],pts[i+1][1]);g.stroke()}}
function drawFish(g,S,x,y,len,dir,tt,a,dark){g.save();g.translate(x,y);g.scale(dir,1);g.globalAlpha=a;
  if(S.emo){const im=emo(S.emo,len*1.05);if(S.id==="cal"||S.id==="cag")g.rotate(-Math.PI/2*.9);if(S.id==="cag"&&!dark)g.filter="hue-rotate(-25deg) saturate(1.4)";g.translate(0,Math.sin(tt*3)*2);if(dark)g.filter="brightness(0) opacity(.35)";g.drawImage(im,-im.width/2,-im.height/2);g.filter="none";g.restore();return}
  const h=len*S.h,w=len/2,wag=Math.sin(tt*9+x*.05)*.2,c0=dark?"#10202c":S.c[0],c1=dark?"#1b3242":S.c[1];g.lineCap="round";g.lineJoin="round";
  if(S.shape==="sea"){const L=len*.78,P=[[.08,-.42],[.02,-.34],[-.04,-.22],[-.07,-.08],[-.05,.06],[0,.18],[.06,.26],[.1,.34],[.07,.4],[.02,.38],[0,.33]].map(([px,py])=>[px*L,py*L+Math.sin(tt*3)*L*.01]);
    if(!dark){g.fillStyle=mix(c0,"#ffffff",.25);g.globalAlpha=a*.8;g.beginPath();g.ellipse(-L*.12,-L*.06+Math.sin(tt*14)*L*.01,L*.05,L*.12,0,0,7);g.fill();g.globalAlpha=a}
    ribbon(g,P,L*.2,L*.05,c0);if(!dark){g.globalAlpha=a*.6;ribbon(g,P.slice(1,8).map(([px,py])=>[px+L*.03,py]),L*.09,L*.05,c1);g.globalAlpha=a;g.strokeStyle=S.st||c0;g.lineWidth=Math.max(1,L*.02);for(let i=2;i<9;i++){g.beginPath();g.moveTo(P[i][0]-L*.09,P[i][1]);g.lineTo(P[i][0]+L*.07,P[i][1]);g.stroke()}}
    ribbon(g,[[.08*L,-.42*L],[.22*L,-.4*L]],L*.06,L*.04,c0);
    if(!dark){g.fillStyle="#fff";g.beginPath();g.arc(.1*L,-.45*L,Math.max(1.5,L*.04),0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(.11*L,-.45*L,Math.max(.8,L*.022),0,7);g.fill()}
    g.restore();return}
  if(S.shape==="squid"){const ar=S.cape?10:8,mr=h*.55,fin=Math.sin(tt*6)*.15;
    if(!dark){g.fillStyle=mix(c0,"#ffffff",.16);g.beginPath();g.ellipse(-w*.35,0,w*.5,mr*(S.cuttle?1.3:1.4)*(1+fin),0,0,7);g.fill()}
    g.strokeStyle=mix(c0,"#000000",.12);g.lineWidth=Math.max(1.6,h*.1);for(let i=0;i<ar;i++){const o=(i-(ar-1)/2)/ar*h*.8,Ln=w*(.5+(i%3?0:.18));g.beginPath();g.moveTo(w*.45,o);for(let k=1;k<=6;k++){const u=k/6;g.lineTo(w*.45+Ln*u,o*(1+u*.5)+Math.sin(tt*5+i+u*5)*h*.12*u)}g.stroke()}
    g.fillStyle=c0;g.beginPath();g.ellipse(-w*.2,0,w*.72,mr,0,0,7);g.fill();
    if(!dark){g.globalAlpha=a*.55;g.fillStyle=c1;g.beginPath();g.ellipse(-w*.2,mr*.35,w*.62,mr*.5,0,0,7);g.fill();g.globalAlpha=a;
      if(S.cuttle){g.fillStyle=mix(c0,"#000000",.38);for(let i=0;i<5;i++){g.beginPath();g.ellipse(-w*.7+i*w*.28,-mr*.35,w*.09,mr*.12,0,0,7);g.fill()}}}
    g.fillStyle=mix(c0,"#000000",.08);g.beginPath();g.ellipse(w*.48,0,w*.22,mr*.8,0,0,7);g.fill();
    if(!dark){const er=Math.max(2,mr*.38);g.fillStyle=S.cape?"#5aa8ff":"#fff";g.beginPath();g.arc(w*.5,-mr*.15,er,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(w*.5+er*.2,-mr*.15,er*.55,0,7);g.fill()}
    g.restore();return}
  if(S.shape==="octo"){const mr=h*.5,fl=Math.sin(tt*5)*.45;
    g.strokeStyle=mix(c0,"#000000",.08);g.lineWidth=Math.max(1.6,h*.13);for(let i=0;i<8;i++){const o=(i-3.5)/8*h*1.1;g.beginPath();g.moveTo(w*.05,o*.5);for(let k=1;k<=6;k++){const u=k/6;g.lineTo(w*.05+w*.85*u,o*(.5+u*.9)+Math.sin(tt*4+i*.8+u*4)*h*.1*u)}g.stroke()}
    g.fillStyle=c0;g.beginPath();g.ellipse(-w*.2,-mr*.05,w*.55,mr,0,0,7);g.fill();
    g.fillStyle=c1;for(const k of[-1,1]){g.save();g.translate(-w*.02,-mr*.85);g.rotate(k*.4+fl*k);g.beginPath();g.ellipse(k*w*.1,-mr*.45,w*.17,mr*.6,0,0,7);g.fill();g.restore()}
    if(!dark){const er=Math.max(2,mr*.3);g.fillStyle="#fff";g.beginPath();g.arc(w*.14,-mr*.15,er,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(w*.14+er*.2,-mr*.15,er*.55,0,7);g.fill()}
    g.restore();return}
  if(S.shape==="eel"||S.shape==="oar"||S.shape==="gulper"){const n=16,pts=[];for(let i=0;i<=n;i++){const k=i/n;pts.push([w-k*len,Math.sin(tt*4-k*7)*len*.06*k])}
    if(S.shape==="oar"&&!dark){g.strokeStyle=S.st;g.lineWidth=h*.7;g.beginPath();pts.forEach(([px,py],i)=>i?g.lineTo(px,py-h*.75):g.moveTo(px,py-h*.75));g.stroke();g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(w-i*5,-h*.6);g.lineTo(w-6-i*6,-h*2.6-i*2);g.stroke()}}
    ribbon(g,pts,h*1.6,h*.25,c0);if(!dark){g.globalAlpha=a*.6;ribbon(g,pts.map(([px,py])=>[px,py+h*.3]),h*.55,h*.1,c1);g.globalAlpha=a;if(S.st&&S.shape==="eel"){g.fillStyle=S.st;for(let i=1;i<n;i+=2)g.fillRect(pts[i][0]-1,pts[i][1]-h*.3,2.5,2.5)}}
    if(S.shape==="gulper"){g.fillStyle=c0;g.beginPath();g.moveTo(w-2,0);g.lineTo(w+len*.2,-h*2.4);g.lineTo(w+len*.22,h*2.2);g.closePath();g.fill();if(!dark){g.fillStyle="#3a1828";g.beginPath();g.moveTo(w+2,0);g.lineTo(w+len*.18,-h*1.9);g.lineTo(w+len*.19,h*1.7);g.closePath();g.fill()}}
    if(!dark){const er=Math.max(1.4,h*.35);g.fillStyle="#fff";g.beginPath();g.arc(w-h*.6,-h*.25,er,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(w-h*.5,-h*.25,er*.55,0,7);g.fill()}
    g.restore();return}
  if(S.shape==="moon"){const rx=w*.8,ry=h*.42,fl=Math.sin(tt*2.2)*.25;g.fillStyle=dark?c0:mix(c0,"#000000",.12);
    g.beginPath();g.moveTo(-rx*.2,-ry*.8);g.quadraticCurveTo(-rx*.1+fl*rx,-ry*2.2,-rx*.55+fl*rx,-ry*2.1);g.lineTo(-rx*.6,-ry*.5);g.fill();g.beginPath();g.moveTo(-rx*.2,ry*.8);g.quadraticCurveTo(-rx*.1-fl*rx,ry*2.2,-rx*.55-fl*rx,ry*2.1);g.lineTo(-rx*.6,ry*.5);g.fill();
    g.beginPath();g.ellipse(-rx*.95,0,rx*.16,ry*.95,0,0,7);g.fill();const gr=g.createLinearGradient(0,-ry,0,ry);gr.addColorStop(0,c0);gr.addColorStop(1,c1);g.fillStyle=gr;g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.fill();
    if(!dark){g.fillStyle="rgba(255,255,255,.15)";for(let i=0;i<6;i++){g.beginPath();g.arc(-rx*.4+i*rx*.18,(i%2?-1:1)*ry*.3,ry*.12,0,7);g.fill()}g.fillStyle="#fff";g.beginPath();g.arc(rx*.62,-ry*.15,ry*.12,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(rx*.65,-ry*.15,ry*.07,0,7);g.fill()}
    g.restore();return}
  if(S.shape==="angler"){const r=h*.5;g.fillStyle=dark?c0:mix(c0,"#000000",.2);g.beginPath();g.moveTo(-r*.8,0);g.lineTo(-r*1.7,-r*.6+wag*r);g.lineTo(-r*1.7,r*.6+wag*r);g.fill();
    const gr=g.createRadialGradient(-r*.2,-r*.3,1,0,0,r);gr.addColorStop(0,c1);gr.addColorStop(1,c0);g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,7);g.fill();
    g.fillStyle="#120c0a";g.beginPath();g.moveTo(r*.2,r*.05);g.quadraticCurveTo(r*1.2,-r*.1,r*1.15,r*.55);g.quadraticCurveTo(r*.6,r*.6,r*.2,r*.05);g.fill();
    if(!dark){g.fillStyle="#e8e8d8";for(let i=0;i<5;i++){const tx=r*.35+i*r*.16;g.beginPath();g.moveTo(tx,r*.1+i*r*.07);g.lineTo(tx+r*.05,r*.28+i*r*.07);g.lineTo(tx+r*.1,r*.1+i*r*.07);g.fill()}
      g.fillStyle="#d8f0ff";g.beginPath();g.arc(r*.45,-r*.35,r*.12,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(r*.47,-r*.35,r*.06,0,7);g.fill()}
    g.strokeStyle=c1;g.lineWidth=1.4;g.beginPath();g.moveTo(r*.2,-r*.9);g.quadraticCurveTo(r*.9,-r*2.1+Math.sin(tt*2)*3,r*1.5,-r*1.4+Math.sin(tt*2)*3);g.stroke();
    g.restore();return}
  if(S.gold&&!dark&&!PERF){g.shadowColor=S.crystal?"#a8f0ff":"#ffd84a";g.shadowBlur=16}
  const tailL=S.shape==="chim"?1.9:1.28;
  g.fillStyle=dark?c0:mix(S.c[0],"#000000",.15);g.beginPath();g.moveTo(-w*.78,0);g.lineTo(-w*tailL,-h*(S.shape==="chim"?.15:.6)+wag*h);g.quadraticCurveTo(-w*1.08,wag*h*.4,-w*tailL,h*(S.shape==="chim"?.15:.6)+wag*h);g.closePath();g.fill();
  g.beginPath();g.moveTo(-w*.35,-h*.4);g.quadraticCurveTo(-w*.05,-h*.95,w*.25,-h*.42);g.fill();
  g.beginPath();g.moveTo(-w*.2,h*.4);g.quadraticCurveTo(0,h*.75,w*.15,h*.4);g.fill();
  if(S.shape==="chim"){g.beginPath();g.moveTo(w*.1,h*.3);g.lineTo(-w*.1,h*1.3+wag*h);g.lineTo(-w*.25,h*.35);g.fill()}
  const gr=g.createLinearGradient(0,-h/2,0,h/2);gr.addColorStop(0,c0);gr.addColorStop(.55,mix(c0,c1,.55));gr.addColorStop(1,c1);g.fillStyle=gr;
  g.beginPath();g.moveTo(w,h*.02);g.bezierCurveTo(w*.62,-h*.66,-w*.5,-h*.62,-w*.86,0);g.bezierCurveTo(-w*.5,h*.6,w*.62,h*.62,w,h*.02);g.fill();g.shadowBlur=0;
  if(dark){g.restore();return}
  if(S.st){g.strokeStyle=S.st;g.lineWidth=Math.max(1,h*.09);g.beginPath();g.moveTo(-w*.6,-h*.04);g.quadraticCurveTo(0,-h*.12,w*.55,-h*.06);g.stroke()}
  if(S.spots){g.fillStyle="rgba(255,255,255,.28)";for(let i=0;i<9;i++){g.beginPath();g.arc(-w*.5+(i*37%10)/10*w*1.1,-h*.25+(i*53%10)/10*h*.5,h*.06,0,7);g.fill()}}
  if(S.crystal){g.strokeStyle="rgba(255,255,255,.7)";g.lineWidth=1;g.beginPath();g.moveTo(-w*.6,0);g.lineTo(-w*.1,-h*.4);g.lineTo(w*.4,0);g.lineTo(-w*.1,h*.4);g.closePath();g.moveTo(-w*.1,-h*.4);g.lineTo(-w*.1,h*.4);g.stroke()}
  if(S.shape==="sword"){g.strokeStyle=mix(S.c[0],"#000000",.2);g.lineWidth=Math.max(1.5,h*.14);g.beginPath();g.moveTo(w*.92,-h*.06);g.lineTo(w+len*.42,-h*.12);g.stroke()}
  if(S.shape==="tuna"){g.fillStyle=S.st;for(let i=0;i<5;i++){const fx=-w*.72+i*w*.09;g.beginPath();g.moveTo(fx,-h*.2);g.lineTo(fx+w*.04,-h*.32);g.lineTo(fx+w*.08,-h*.17);g.fill();g.beginPath();g.moveTo(fx,h*.2);g.lineTo(fx+w*.04,h*.32);g.lineTo(fx+w*.08,h*.17);g.fill()}}
  if(S.shape==="fang"){g.fillStyle="#e8f0f8";for(let i=0;i<3;i++){g.beginPath();g.moveTo(w*.8-i*w*.1,-h*.05);g.lineTo(w*.85-i*w*.1,h*.55);g.lineTo(w*.9-i*w*.1,-h*.05);g.fill()}}
  g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=Math.max(.8,h*.04);g.beginPath();g.arc(w*.42,0,h*.32,-1.1,1.1);g.stroke();
  const er=Math.max(1.6,h*.12)*(S.d[0]>200?1.5:1);g.fillStyle="#fff";g.beginPath();g.arc(w*.66,-h*.1,er,0,7);g.fill();g.fillStyle="#111";g.beginPath();g.arc(w*.68,-h*.1,er*.55,0,7);g.fill();
  if(S.gold){g.fillStyle="rgba(255,255,255,.9)";for(let i=0;i<3;i++){const sx=Math.sin(tt*3+i*2.1)*w*.6,sy=Math.cos(tt*2.3+i)*h*.4,s=1.5+Math.sin(tt*6+i)*1.2;if(s>.5){g.fillRect(sx-s*2,sy-.5,s*4,1);g.fillRect(sx-.5,sy-s*2,1,s*4)}}}
  g.restore()}
// light that deep-sea fish make for themselves, drawn on top of the darkness
function glowDot(g,x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,"rgba(0,0,0,0)");g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1}
function fishGlow(g,f,k){const S=f.S;if(!S.glow)return;const d=f.dir,len=f.len,h=len*S.h,w=len/2,a=cl(f.a,0,1)*k,tw=.7+.3*Math.sin(t*3+f.ph);
  if(S.shape==="angler"){const r=h*.5;glowDot(g,f.x+d*r*1.5,f.y-r*1.4+Math.sin(t*2+f.ph)*3,18,S.glow,a*tw);g.globalAlpha=a;g.fillStyle="#fff";g.beginPath();g.arc(f.x+d*r*1.5,f.y-r*1.4+Math.sin(t*2+f.ph)*3,2.4,0,7);g.fill();g.globalAlpha=1;return}
  if(S.shape==="gulper"){const tx=f.x-d*w*1.0,ty=f.y+Math.sin(t*4-7)*len*.06;glowDot(g,tx,ty,12,S.glow,a*tw);return}
  if(S.crystal){glowDot(g,f.x,f.y,len*.9,S.glow,a*.5*tw);return}
  g.globalAlpha=a*tw;g.fillStyle=S.glow;for(let i=0;i<5;i++){const px=f.x+d*(-w*.55+i*w*.26),py=f.y+h*.32;g.beginPath();g.arc(px,py,1.3,0,7);g.fill()}g.globalAlpha=1;glowDot(g,f.x,f.y+h*.2,len*.5,S.glow,a*.22*tw)}
// ---------- scenery pieces ----------
function coral(g,d,dk){const x=d.x,y=d.y,s=d.s;g.lineCap="round";const col=mix(d.c<.6?"#d8343a":"#e85a4a","#060a14",dk);
  const br=(x0,y0,a,l,w,n)=>{if(n<0||l<2)return;const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();br(x1,y1,a-.5+Math.sin(x0)*.1,l*.72,w*.7,n-1);br(x1,y1,a+.45,l*.68,w*.7,n-1)};
  br(x,y,-.6-d.c*.5,11*s,3*s,3)}
function fan(g,d,dk){const x=d.x,y=d.y,s=d.s,col=mix(d.c<.5?"#e8b030":"#c050a0","#060a14",dk);g.strokeStyle=col;g.lineWidth=1.1;g.lineCap="round";const sw=Math.sin(t*.8+x)*.06;
  for(let i=0;i<9;i++){const a=-1.25+i*.2+sw;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*14*s,y+Math.sin(a)*14*s-4,x+Math.cos(a)*26*s,y+Math.sin(a)*26*s);g.stroke()}g.lineWidth=.6;g.beginPath();g.arc(x,y,20*s,-1.3+sw,.5+sw);g.stroke()}
function sponge(g,d,dk){const x=d.x,y=d.y,s=d.s;g.fillStyle=mix("#e8a040","#060a14",dk);for(let i=0;i<3;i++){g.beginPath();g.ellipse(x+3+i*5*s,y-4*s-i*2,3*s,7*s,.6,0,7);g.fill()}}
function glass(g,d){const x=d.x,y=d.y,s=d.s;g.strokeStyle="rgba(200,230,255,.35)";g.lineWidth=1;g.beginPath();g.moveTo(x-3*s,y);g.quadraticCurveTo(x-6*s,y-16*s,x-2*s,y-28*s);g.lineTo(x+4*s,y-28*s);g.quadraticCurveTo(x+8*s,y-16*s,x+3*s,y);g.stroke();for(let i=1;i<5;i++){g.beginPath();g.moveTo(x-5*s,y-i*6*s);g.lineTo(x+6*s,y-i*6*s);g.stroke()}}
function whip(g,d){g.strokeStyle="rgba(240,200,170,.35)";g.lineWidth=1.2;const sw=Math.sin(t*.6+d.x)*6;g.beginPath();g.moveTo(d.x,d.y);g.quadraticCurveTo(d.x+8+sw*.5,d.y-20*d.s,d.x+14+sw,d.y-40*d.s);g.stroke()}
function urchin(g,d,dk){const y=seabed(d.x)-2,s=d.s;g.strokeStyle=mix("#2a1830","#060a14",dk);g.lineWidth=1;for(let i=0;i<10;i++){const a=Math.PI+i/9*Math.PI;g.beginPath();g.moveTo(d.x,y);g.lineTo(d.x+Math.cos(a)*7*s,y+Math.sin(a)*7*s);g.stroke()}g.fillStyle=mix("#3a2040","#060a14",dk);g.beginPath();g.arc(d.x,y,3.5*s,Math.PI,0);g.fill()}
function star(g,d,dk){const y=seabed(d.x)-1.5,s=d.s;g.fillStyle=mix("#e8702a","#060a14",dk);g.beginPath();for(let i=0;i<10;i++){const r=i%2?2*s:6*s,a=d.a+i*Math.PI/5;g.lineTo(d.x+Math.cos(a)*r,y+Math.sin(a)*r*.45)}g.fill()}
function column(g,d,dk,fallen){const y=seabed(d.x)+2,c=mix("#e8e0cc","#2a4050",.25+dk);g.fillStyle=c;if(fallen){g.save();g.translate(d.x,y-6);g.rotate(-.08);g.fillRect(-34,-7,68,13);g.fillStyle=mix(c,"#000000",.15);for(let i=-30;i<34;i+=7)g.fillRect(i,-7,1.5,13);g.restore();return}
  g.fillRect(d.x-7,y-52,14,52);g.fillStyle=mix(c,"#000000",.15);for(let i=-5;i<7;i+=4)g.fillRect(d.x+i,y-50,1.4,48);g.fillStyle=c;g.fillRect(d.x-11,y-58,22,7);g.fillRect(d.x-10,y-4,20,5);g.fillStyle=mix("#3f6b34","#06121e",dk);g.fillRect(d.x-11,y-60,9,3)}
function wreck(g,d){const x=d.x,y=seabed(x)+4;g.save();g.translate(x,y);g.rotate(.12);
  g.fillStyle="#2a2018";g.beginPath();g.moveTo(-58,-6);g.lineTo(52,-10);g.quadraticCurveTo(66,-30,58,-44);g.lineTo(-50,-38);g.quadraticCurveTo(-64,-24,-58,-6);g.fill();
  g.strokeStyle="#3e2e20";g.lineWidth=1.4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-56,-12-i*6);g.lineTo(56,-16-i*6);g.stroke()}
  g.fillStyle="#08080c";for(let i=0;i<4;i++){g.beginPath();g.arc(-30+i*20,-26,3,0,7);g.fill()}g.beginPath();g.moveTo(-10,-38);g.lineTo(4,-38);g.lineTo(-2,-20);g.fill();
  g.strokeStyle="#2e2218";g.lineWidth=3;g.beginPath();g.moveTo(4,-40);g.lineTo(-14,-112);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(-6,-80);g.lineTo(-30,-84);g.stroke();
  g.fillStyle="rgba(200,190,160,.18)";g.beginPath();g.moveTo(-12,-104);g.quadraticCurveTo(10,-96+Math.sin(t*.7)*3,8,-74);g.lineTo(-7,-78);g.fill();
  g.fillStyle="rgba(60,90,70,.5)";for(let i=0;i<6;i++){g.beginPath();g.arc(-50+i*20,-40+Math.sin(i)*3,4,0,7);g.fill()}g.restore()}
function vent(g,d){const x=d.x,y=seabed(x)+3,s=d.s;g.fillStyle="#1a1414";g.beginPath();g.moveTo(x-12*s,y);g.lineTo(x-5*s,y-50*s);g.lineTo(x+5*s,y-52*s);g.lineTo(x+12*s,y);g.fill();
  glowDot(g,x,y-52*s,26*s,"rgba(255,120,40,.9)",.5+.2*Math.sin(t*3+x));if(!PERF)for(let i=0;i<5;i++){const k=((t*.25+i/5)%1);g.fillStyle=`rgba(40,36,40,${.55*(1-k)})`;g.beginPath();g.arc(x+Math.sin(k*6+i)*8*k,y-52*s-k*110*s,(5+k*16)*s,0,7);g.fill()}}
function worm(g,d){const y=seabed(d.x),s=d.s,sw=Math.sin(t*1.5+d.x)*2;g.strokeStyle="#e8e0d0";g.lineWidth=2.4*s;g.beginPath();g.moveTo(d.x,y);g.lineTo(d.x+sw*.3,y-18*s);g.stroke();g.fillStyle="#e2303a";g.beginPath();g.ellipse(d.x+sw*.4,y-20*s,3.2*s,4*s,0,0,7);g.fill()}
function pen(g,d){const y=seabed(d.x),s=d.s;g.strokeStyle="rgba(255,190,140,.5)";g.lineWidth=1.6;g.beginPath();g.moveTo(d.x,y);g.lineTo(d.x+3,y-24*s);g.stroke();g.fillStyle="rgba(255,190,140,.4)";for(let i=0;i<5;i++){g.beginPath();g.ellipse(d.x+3,y-8*s-i*4*s,5*s,1.4,-.3,0,7);g.fill()}}
function sub(g,d){const x=d.x,y=seabed(x)+2;g.save();g.translate(x,y);g.rotate(-.04);g.fillStyle="#1e2226";g.beginPath();g.ellipse(0,-14,64,13,0,0,7);g.fill();g.fillRect(-14,-40,30,20);g.fillRect(-4,-54,3,16);
  g.fillStyle="#2a3036";g.fillRect(-16,-42,34,4);g.fillStyle="#3a1a14";g.fillRect(-62,-16,124,3);g.fillStyle="#0a0c0e";for(let i=0;i<5;i++){g.beginPath();g.arc(-40+i*18,-16,2.2,0,7);g.fill()}
  g.fillStyle="#b8b0a0";g.font="700 8px 'DM Sans',sans-serif";g.textAlign="center";g.fillText("S-47",1,-29);g.strokeStyle="#262a2e";g.lineWidth=2;g.beginPath();g.moveTo(62,-14);g.lineTo(72,-24);g.moveTo(62,-14);g.lineTo(72,-4);g.stroke();g.restore()}
function cuke(g,d){const y=seabed(d.x)-3,s=d.s;g.fillStyle="#c86a8a";g.beginPath();g.ellipse(d.x,y,10*s,3.6*s,Math.sin(t*.3+d.a)*.08,0,7);g.fill();g.fillStyle="#f0a0c0";for(let i=0;i<4;i++){g.beginPath();g.arc(d.x-7*s+i*4.5*s,y-3*s,1*s,0,7);g.fill()}}
function brittle(g,d){const y=seabed(d.x)-1.5,s=d.s;g.strokeStyle="#c8b8a0";g.lineWidth=1.3;g.lineCap="round";for(let i=0;i<5;i++){const a=d.a+i*1.256,w=Math.sin(t+i+d.a)*.4;g.beginPath();g.moveTo(d.x,y);g.quadraticCurveTo(d.x+Math.cos(a)*6*s,y+Math.sin(a)*2*s,d.x+Math.cos(a+w)*11*s,y+Math.sin(a+w)*3.5*s);g.stroke()}g.fillStyle="#d8c8b0";g.beginPath();g.arc(d.x,y,2.2*s,0,7);g.fill()}
function algae(g,d,dk){const s=d.s,sw=Math.sin(t*1.1+d.x)*.15;g.fillStyle=mix(d.c<.5?"#5a8a3a":"#8a6a2a","#060a14",dk);for(let i=0;i<4;i++){const a=-.9+i*.35+sw;g.beginPath();g.ellipse(d.x+Math.cos(a)*7*s,d.y+Math.sin(a)*7*s,6*s,2.2*s,a,0,7);g.fill()}}
function anem(g,d,dk){const s=d.s,col=mix(d.c<.4?"#e86a9a":d.c<.7?"#f0c060":"#e8e0f0","#060a14",dk*.7);g.strokeStyle=col;g.lineWidth=1.2;g.lineCap="round";for(let i=0;i<7;i++){const a=-1.3+i*.22+Math.sin(t*1.5+d.x+i)*.08;g.beginPath();g.moveTo(d.x+2,d.y-1);g.lineTo(d.x+2+Math.cos(a)*8*s,d.y-1+Math.sin(a)*8*s);g.stroke()}g.fillStyle=col;g.beginPath();g.arc(d.x+2,d.y-1,2.4*s,0,7);g.fill()}
function jelly(g,j,dk){const y=yOf(j.m)+Math.sin(t*.4+j.ph)*16,x=j.x+Math.sin(t*.2+j.ph)*10,s=j.s,p=1+Math.sin(t*2+j.ph)*.12,deepJ=j.m>100;
  g.globalAlpha=deepJ?.85:.6;g.fillStyle=j.c;g.beginPath();g.ellipse(x,y,9*s*p,7*s/p,0,Math.PI,0);g.fill();g.strokeStyle=j.c;g.lineWidth=1;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*3*s,y);g.quadraticCurveTo(x+i*3*s+Math.sin(t*2+i)*3,y+10*s,x+i*2*s,y+20*s);g.stroke()}g.globalAlpha=1;
  if(deepJ)glowDot(g,x,y,24*s,j.c,.35)}
// ---------- the sky above the water, cached ----------
let BG=null;
function skyScene(g,W,H,s,ox,oy,dpr,skT,skB,hill,nf){g.setTransform(dpr,0,0,dpr,0,0);const sy=oy+SURF*s;let gr=g.createLinearGradient(0,0,0,sy);gr.addColorStop(0,skT);gr.addColorStop(1,skB);g.fillStyle=gr;g.fillRect(0,0,W,sy+2);
  g.setTransform(dpr*s,0,0,dpr*s,dpr*ox,dpr*oy);const L0=-ox/s-2,R1=(W-ox)/s+2;
  if(nf>0){for(const[x,y,r,p]of STARS){g.globalAlpha=nf*(.5+.5*Math.sin(p));g.fillStyle="#fff";g.fillRect(x,y,r,r)}g.globalAlpha=1}
  const sunK=tod<.6?tod/.6:tod>.9?(tod-1)/.6:null;
  // woodblock sky: a band of dark ink rubbed along the top edge, then a flat red sun
  gr=g.createLinearGradient(0,-oy/s,0,-oy/s+(SURF+oy/s)*.55);gr.addColorStop(0,`rgba(16,38,92,${.75-nf*.3})`);gr.addColorStop(1,"rgba(16,38,92,0)");g.fillStyle=gr;g.fillRect(L0,-oy/s-2,R1-L0,(SURF+oy/s)*.55+2);
  if(sunK!=null){const x=80+840*sunK,y=SURF-Math.sin(Math.PI*cl(sunK,0,1))*120+(sunK<0?-sunK*200:0)+12;g.fillStyle="rgba(255,226,170,.35)";g.beginPath();g.arc(x,y,50,0,7);g.fill();g.fillStyle=tod>.42&&tod<.6||tod>.9?"#e2442c":"#ef6a3a";g.beginPath();g.arc(x,y,34,0,7);g.fill()}
  // long flat mist clouds with rounded ends, the way printmakers cut them
  for(const[x,y,w,a]of[[40,46,210,.5],[250,70,150,.42],[470,38,240,.5],[760,62,190,.42],[930,30,220,.5],[150,104,170,.32],[620,96,130,.3]]){g.fillStyle=mix("#fdf3dc",skT,.1+nf*.75);g.globalAlpha=a;g.beginPath();g.roundRect(x,y,w,9,5);g.roundRect(x+w*.2,y-9,w*.5,11,5);g.roundRect(x-w*.12,y+8,w*.6,7,4);g.fill()}g.globalAlpha=1;
  if(tod>.55&&tod<.97){const k=(tod-.55)/.42,x=900-780*k,y=SURF-Math.sin(Math.PI*k)*150+14;g.globalAlpha=Math.min(1,nf*1.3);gr=g.createRadialGradient(x,y,3,x,y,50);gr.addColorStop(0,"rgba(220,230,255,.5)");gr.addColorStop(1,"rgba(220,230,255,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,50,0,7);g.fill();
    g.fillStyle="#f1f1e6";g.beginPath();g.arc(x,y,15,0,7);g.fill();g.fillStyle=skT;g.beginPath();g.arc(x+6,y-4,13,0,7);g.fill();g.globalAlpha=1}
  // a distant volcano with a wisp of smoke, then hills
  // Vesuvius, the way Hokusai would have drawn Fuji: long sweeping sides, a white cap running down in fingers
  {const V_=k=>{g.beginPath();g.moveTo(60,SURF);g.bezierCurveTo(200,SURF-26,268,SURF-98,304,SURF-146);g.lineTo(316,SURF-141);g.lineTo(330,SURF-147);g.lineTo(346,SURF-142);g.bezierCurveTo(384,SURF-92,452,SURF-26,600,SURF);g.closePath()};
    V_();gr=g.createLinearGradient(0,SURF-146,0,SURF);gr.addColorStop(0,mix("#2c5b8c",hill,nf*.6));gr.addColorStop(.62,mix("#6d8fae",hill,nf*.6));gr.addColorStop(1,mix("#d9cfae",hill,.1+nf*.6));g.fillStyle=gr;g.fill();g.save();g.clip();
    g.fillStyle=mix("#fbf6e6",hill,nf*.5);g.beginPath();g.moveTo(290,SURF-160);g.lineTo(362,SURF-160);let q=0;for(let x=372;x>=268;x-=8){g.lineTo(x,SURF-(q%2?104+((q*7)%11):78+((q*13)%17)));q++}g.fill();
    g.fillStyle="rgba(14,34,80,.24)";g.beginPath();g.moveTo(334,SURF-148);g.lineTo(610,SURF-148);g.lineTo(610,SURF);g.lineTo(404,SURF);g.lineTo(372,SURF-52);g.lineTo(350,SURF-70);g.lineTo(346,SURF-108);g.fill();g.restore()}
  g.fillStyle=`rgba(230,230,235,${.25*(1-nf*.7)})`;for(let i=0;i<4;i++){g.beginPath();g.ellipse(336+i*17,SURF-154-i*7,11+i*6,4+i*2,-.2,0,7);g.fill()}
  g.fillStyle=mix(mix(hill,"#4f8f8a",.6*(1-nf)),skB,.25);g.beginPath();g.moveTo(L0,SURF);HILL1.forEach(([x,y])=>g.lineTo(x,y+8));g.lineTo(R1,SURF-30);g.lineTo(R1,SURF);g.fill();
  g.fillStyle=mix(hill,"#5d8a4a",.75*(1-nf));g.beginPath();g.moveTo(540,SURF);for(let x=540;x<=R1;x+=10)g.lineTo(x,cliffY(x)+2);g.lineTo(R1,SURF);g.fill();
  // cypress trees on the cliff
  g.fillStyle=mix("#2a4a2a",hill,.3+nf*.4);for(const cx of[566,612,700,812,904]){const cy=cliffY(cx);g.beginPath();g.ellipse(cx,cy-12,3.5,13,0,0,7);g.fill()}
  for(const h of HOUSES){const y=h.y-h.h;g.fillStyle=mix(h.c,hill,.25+nf*.45);g.fillRect(h.x,y,h.w,h.h+3);g.fillStyle=mix("#a3452c",hill,.3+nf*.4);g.fillRect(h.x-1,y-3,h.w+2,4);
    for(let i=0;i<4;i++)if(h.win[i]&&h.h>(i>1?30:16)){const wx=h.x+(i%2?h.w*.6:h.w*.2),wy=y+6+(i>1?14:0);g.fillStyle=nf>.3?`rgba(255,${200+((i*37)%40)},120,${nf})`:"rgba(40,40,60,.45)";g.fillRect(wx,wy,h.w*.2,5)}}
  {const lx=955,ly=cliffY(955);g.fillStyle=mix("#f2ece0",hill,nf*.5);g.beginPath();g.moveTo(lx-6,ly);g.lineTo(lx-4,ly-56);g.lineTo(lx+4,ly-56);g.lineTo(lx+6,ly);g.fill();g.fillStyle=mix("#c9252b",hill,nf*.4);g.fillRect(lx-5,ly-40,10,7);g.fillRect(lx-5,ly-22,10,7);
    g.fillStyle="#333";g.fillRect(lx-6,ly-64,12,8);g.fillStyle=nf>.2?"#ffe9a0":"#d9d2b8";g.fillRect(lx-4,ly-63,8,6)}}
function scene(g,W,H,s,dpr,simple){const[skT,skB,sea,deep,hill]=pal(),nf=night();let gr;const ox=(W-WW*s)/2,oy=(H-WH*s)/2;
  const sc=s*camZ,cy=camY+WH/2,X0=W/2-camX*sc,Y0=H/2-cy*sc,L0=-X0/sc-2,R1=(W-X0)/sc+2,T0=-Y0/sc-2,B1=(H-Y0)/sc+2;
  // sky: cached, then slid up as the camera dives
  const skyBottom=Y0+SURF*sc;
  if(skyBottom>0){if(simple){skyScene(g,W,H,sc,X0+(WW/2-WW/2),Y0,dpr,skT,skB,hill,nf)}else{const k=W+"x"+H+"x"+dpr;if(!BG||BG.k!==k||Math.abs(BG.tod-tod)>.004){const c=BG&&BG.k===k?BG.c:document.createElement("canvas");const ext=Math.ceil((XR+60-WW)*s);c.width=Math.round((W+ext)*dpr);c.height=Math.round(H*dpr);
      skyScene(c.getContext("2d"),W+ext,H,s,ox,oy,dpr,skT,skB,hill,nf);BG={c,k,tod}}g.setTransform(camZ,0,0,camZ,dpr*(W/2*(1-camZ)+camZ*s*(WW/2-camX)),dpr*(H/2*(1-camZ)+camZ*s*(WH/2-cy)));g.drawImage(BG.c,0,0)}}
  g.setTransform(dpr*sc,0,0,dpr*sc,dpr*X0,dpr*Y0);
  // the water column, coloured by depth
  const wt=Math.max(SURF,T0);if(B1>wt){gr=g.createLinearGradient(0,wt,0,B1);for(let i=0;i<=6;i++){const y=wt+(B1-wt)*i/6;gr.addColorStop(i/6,waterAt(dep(y),sea,deep,nf))}g.fillStyle=gr;g.fillRect(L0,wt,R1-L0,B1-wt)}
  const camM=dep(cy);
  // seigaiha: the old fish-scale wave pattern, printed faintly into the water
  if(T0<yOf(46)){g.save();g.beginPath();g.rect(L0,SURF+4,R1-L0,B1-SURF);g.clip();g.strokeStyle=nf>.5?"#9fb4e8":"#dff0ee";g.lineWidth=1.1;for(let j=0,y=SURF+26;y<Math.min(B1+30,yOf(46));y+=17,j++){g.globalAlpha=.13*(1-(y-SURF)/(yOf(46)-SURF));if(g.globalAlpha<.008)break;g.beginPath();for(let x=Math.floor(L0/68)*68+(j%2)*34;x<R1+34;x+=68)for(const r of[32,22,12]){g.moveTo(x-r,y);g.arc(x,y,r,Math.PI,0)}g.stroke()}g.restore()}
  // sunlight shafts near the surface
  if(nf<.7&&T0<SURF+500&&!simple){g.save();g.globalAlpha=(1-nf)*.09;g.fillStyle="#ffffff";for(let i=0;i<7;i++){const x=PIER+40+i*140+Math.sin(t*.4+i)*30;g.beginPath();g.moveTo(x,SURF);g.lineTo(x+44,SURF);g.lineTo(x-80,SURF+520);g.lineTo(x-170,SURF+520);g.fill()}g.restore()}
  // a whale passing in the twilight, far behind everything
  if(camM>120&&camM<800){const wx=((t*16)%2600)-800,wy=yOf(420)+Math.sin(t*.1)*30;g.save();g.globalAlpha=.16;g.fillStyle="#02060c";g.translate(wx,wy);g.beginPath();g.moveTo(190,0);g.bezierCurveTo(150,-48,-80,-52,-160,-10);g.lineTo(-230,-40+Math.sin(t)*8);g.lineTo(-215,0);g.lineTo(-230,40+Math.sin(t)*8);g.lineTo(-160,10);g.bezierCurveTo(-80,52,150,48,190,0);g.fill();g.beginPath();g.moveTo(40,30);g.lineTo(-10,80);g.lineTo(10,30);g.fill();g.restore()}
  // jellyfish drifting at many depths
  for(const j of JELLY){const y=yOf(j.m);if(y>T0-40&&y<B1+40)jelly(g,j,0)}
  // the seafloor
  const sbT=Math.max(T0,yOf(8));g.beginPath();g.moveTo(L0,B1+10);for(let x=Math.floor(L0/4)*4;x<=R1+4;x+=4)g.lineTo(x,seabed(x));g.lineTo(R1+4,B1+10);g.closePath();
  gr=g.createLinearGradient(0,sbT,0,B1);for(let i=0;i<=6;i++){const y=sbT+(B1-sbT)*i/6;gr.addColorStop(i/6,rockAt(dep(y),nf))}g.fillStyle=gr;g.fill();
  g.save();g.clip();
  {const edge=()=>{g.beginPath();for(let x=Math.floor(L0/4)*4;x<=R1+4;x+=4){const y=seabed(x);x===Math.floor(L0/4)*4?g.moveTo(x,y):g.lineTo(x,y)}};
    const grd=k=>{const q=g.createLinearGradient(0,sbT,0,B1);for(let i=0;i<=6;i++){const y=sbT+(B1-sbT)*i/6,c=rockAt(dep(y),nf);q.addColorStop(i/6,k<0?mix(c,"#000000",-k):mix(c,"#ffffff",k))}return q};
    g.lineJoin="round";g.lineCap="round";edge();g.strokeStyle=grd(-.45);g.lineWidth=420;g.stroke();g.strokeStyle=grd(-.22);g.lineWidth=200;g.stroke();g.strokeStyle=grd(0);g.lineWidth=80;g.stroke();
    for(let y=Math.floor(T0/22)*22;y<B1+22;y+=22){if(y<yOf(32))continue;const m=dep(y),sx=surfAt(m),base=rockAt(m,nf);for(let i=0;i<3;i++){const h1=((y*7919+i*104729)>>>0)%997/997,h2=((y*104729+i*7919)>>>0)%991/991;
      const cx=sx-10-i*26-h1*14,cyy=y+h2*20,r=9+h1*10;g.fillStyle=mix(base,h2<.5?"#ffffff":"#000000",h2<.5?.1:.25);g.beginPath();for(let k=0;k<6;k++){const a=k/6*Math.PI*2+h1,rr2=r*(.7+((k*31+i*7+y)%10)/25);g.lineTo(cx+Math.cos(a)*rr2*1.3,cyy+Math.sin(a)*rr2*.8)}g.closePath();g.fill();
      g.strokeStyle="rgba(0,0,0,.28)";g.lineWidth=1.2;g.stroke()}}
    edge();g.strokeStyle=grd(.14);g.lineWidth=22;g.stroke();g.strokeStyle=grd(.28);g.lineWidth=6;g.stroke()}
  // ripples of sunlight on the sand
  if(nf<.7&&T0<yOf(40)){g.strokeStyle=`rgba(255,250,220,${.18*(1-nf)})`;g.lineWidth=1.2;for(let x=PIER-200;x<470;x+=22){const y=seabed(x);g.beginPath();g.moveTo(x,y+3+Math.sin(t*1.5+x)*1.5);g.quadraticCurveTo(x+8,y+1,x+16,y+4+Math.sin(t*1.3+x*.7)*1.5);g.stroke()}}
  g.restore();
  const dk=k=>cl(k,0,.85);
  if(T0<yOf(40)){g.lineCap="round";for(const w of GRASS){if(w.x<L0-20||w.x>R1+20)continue;const by=seabed(w.x)+2;g.strokeStyle=mix(w.c,"#06121e",.15+nf*.45);g.lineWidth=2.6;const sw=Math.sin(t*1.2+w.ph)*7;g.beginPath();g.moveTo(w.x,by);g.quadraticCurveTo(w.x+sw,by-w.h*.6,w.x+sw*1.6,by-w.h);g.stroke()}}
  for(const d of DEC){const y=d.y??seabed(d.x);if(y<T0-130||y>B1+60||d.x<L0-80||d.x>R1+80)continue;const m=dep(y),dkk=dk((m-40)/400+nf*.3);
    if(d.k==="coral")coral(g,d,dkk);else if(d.k==="fan")fan(g,d,dkk);else if(d.k==="sponge")sponge(g,d,dkk);else if(d.k==="glass")glass(g,d);else if(d.k==="whip")whip(g,d);else if(d.k==="urchin")urchin(g,d,nf*.4);else if(d.k==="star")star(g,d,nf*.4);
    else if(d.k==="stone"){g.fillStyle=mix("#5d5a52","#06121e",.3+nf*.4);g.beginPath();g.ellipse(d.x,seabed(d.x)+2,d.s*1.3,d.s*.7,0,Math.PI,0);g.fill()}else if(d.k==="column")column(g,d,nf*.4);else if(d.k==="column2")column(g,d,nf*.4,1);
    else if(d.k==="wreck")wreck(g,d);else if(d.k==="sub")sub(g,d);else if(d.k==="cuke")cuke(g,d);else if(d.k==="brittle")brittle(g,d);else if(d.k==="algae")algae(g,d,dkk);else if(d.k==="anem")anem(g,d,dkk);else if(d.k==="vent")vent(g,d);else if(d.k==="worm")worm(g,d);else if(d.k==="pen")pen(g,d)}
  // pier legs down to the sand
  {const wood="#6b4526",woodD="#4a2e18";for(const px of[-120,-40,40,110,PIER-8]){gr=g.createLinearGradient(px-6,0,px+6,0);gr.addColorStop(0,woodD);gr.addColorStop(.5,mix(wood,deep,nf*.3));gr.addColorStop(1,woodD);g.fillStyle=gr;g.fillRect(px-6,SURF-34,12,seabed(px)-SURF+40);g.fillStyle=mix("#3f6b34",deep,.3);g.fillRect(px-6,SURF+6,12,8)}}
  // treasures and fish
  for(const j of junk){if(j.y<T0-30||j.y>B1+30)continue;g.globalAlpha=j.a;const im=emo(JK[j.k].e,22);g.drawImage(im,j.x-im.width/2,j.y-im.height/2-4);if(JK[j.k].tr&&!simple){const s2=2+Math.sin(t*4+j.x)*2;if(s2>1){g.fillStyle="rgba(255,250,210,.9)";g.fillRect(j.x+6-s2*2,j.y-12,s2*4,1.2);g.fillRect(j.x+6-.6,j.y-12-s2*2,1.2,s2*4)}}g.globalAlpha=1}
  const g0=g,ik=INK.layer(g);if(ik)g=ik;
  for(const f of fish){if(f.y<T0-80||f.y>B1+80)continue;drawFish(g,f.S,f.x,f.y,f.len,f.dir,t+f.ph,cl(f.a,0,1),false)}
  if(ik)g=g0;
  // marine snow
  if(camM>60){g.fillStyle="rgba(220,230,240,.55)";const a=cl((camM-60)/200,0,1);for(const p of snow){g.globalAlpha=a*p.z*.8;g.fillRect(p.x,T0+p.y*(B1-T0)/WH,1.4*p.z,1.4*p.z)}g.globalAlpha=1}
  // particles
  for(const p of parts){g.globalAlpha=cl(p.t/p.m*1.5,0,1);if(p.c==="bub"){g.strokeStyle="rgba(230,245,255,.8)";g.lineWidth=1;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke()}else{g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}}g.globalAlpha=1;
  // line and lure
  const px=PIER-34,fy=SURF-36,bend=mode==="fight"?(F&&F.in?.6:1):eng&&eng.st==="bite"?.5:0,hx2=px+14,hy=fy-48;
  let tipX=TIPX,tipY=TIPY;if(mode==="charge"){tipX=TIPX-50*charge;tipY=TIPY-10+20*charge}if(bend){tipX+=(lure.x-TIPX)*.05*bend;tipY+=30*bend}
  if(mode!=="ready"&&mode!=="charge"&&mode!=="catch"){g.strokeStyle="rgba(250,250,250,.75)";g.lineWidth=1;g.beginPath();g.moveTo(tipX,tipY);
    const tight=mode==="fight"||eng&&eng.st==="bite"||lure.y>SURF+200;const mx=(tipX+lure.x)/2,my=Math.max(tipY,Math.min(lure.y,SURF))+(tight?0:40);g.quadraticCurveTo(mx,my,lure.x,lure.y);g.stroke()}
  else{lure.x=tipX;lure.y=tipY+26}
  const ly2=lure.y+(lure.tw>0?Math.sin(t*60)*3:0);
  if(!(mode==="fight"&&F&&!F.j)){g.fillStyle="#9aa3ab";g.beginPath();g.arc(lure.x,ly2-3,2,0,7);g.fill();g.fillStyle=bait().col;g.beginPath();g.ellipse(lure.x,ly2+2,3,5,0,0,7);g.fill()}
  if(mode==="fight"&&F&&F.j){const im=emo(JK[F.j.k].e,22);g.drawImage(im,lure.x-im.width/2,lure.y-im.height/2)}
  // the dark of the deep, with a pool of light around the lure
  const lm=dep(lure.y),cm=Math.max(camM,lm),dark=cl((cm-35)/450,0,.84)+(cm<200?nf*.2*(1-cm/200):0);
  if(dark>.02&&!simple){const sx=lure.x,sy=lure.y,R=bait().lamp*(1+(lm>200?.15:0)),top=Math.max(T0,SURF);gr=g.createRadialGradient(sx,sy,R*.32,sx,sy,R*1.15);gr.addColorStop(0,"rgba(1,4,10,0)");gr.addColorStop(1,`rgba(1,4,10,${cl(dark,0,.95)})`);g.fillStyle=gr;g.fillRect(L0,top,R1-L0,B1-top)}
  // things that make their own light
  if(cm>150){const k=cl((cm-150)/300,0,1);for(const f of fish)if(f.S.glow&&f.y>T0-50&&f.y<B1+50)fishGlow(g,f,k);for(const j of JELLY){const y=yOf(j.m);if(j.m>100&&y>T0&&y<B1){const x=j.x+Math.sin(t*.2+j.ph)*10;glowDot(g,x,y+Math.sin(t*.4+j.ph)*16,22*j.s,j.c,.5*k)}}
    for(const d of DEC)if(d.k==="vent"&&d.y>T0&&d.y<B1+80)glowDot(g,d.x,seabed(d.x)-50*d.s,34*d.s,"rgba(255,120,40,1)",.4*k);
    if(lm>60){glowDot(g,lure.x,lure.y,bait().glow?28:16,bait().glow?bait().col:"rgba(255,240,200,1)",.6*k);g.fillStyle="#fff";g.beginPath();g.arc(lure.x,lure.y+2,1.8,0,7);g.fill()}}
  // bite marker over the lure
  if(eng&&eng.st==="bite"){g.fillStyle="#fff";g.strokeStyle="#c9252b";g.lineWidth=3;g.font="900 34px 'DM Sans',sans-serif";g.textAlign="center";const by=lure.y-26+Math.sin(t*20)*2;g.strokeText("!",lure.x,by);g.fillText("!",lure.x,by)}
  // the surface, the pier and the fisherman
  if(T0<SURF+40){const sunK=tod<.6?tod/.6:tod>.9?(tod-1)/.6:null,woodD="#4a2e18";
    {const lx=955,ly=cliffY(955);if(nf>.2&&!simple){const sw=Math.sin(t*.5),len=420*Math.abs(sw)+60,ex=lx-Math.sign(sw||1)*len,bg2=g.createLinearGradient(lx,0,ex,0);bg2.addColorStop(0,`rgba(255,242,192,${nf*.3})`);bg2.addColorStop(1,"rgba(255,242,192,0)");g.fillStyle=bg2;g.beginPath();g.moveTo(lx,ly-60);g.lineTo(ex,ly-60-len*.05);g.lineTo(ex,ly-60+len*.05);g.fill()}}
    {const bx=((t*6+300)%1400)-200,by=SURF;g.fillStyle=mix("#7a4a2a",hill,nf*.5);g.beginPath();g.moveTo(bx-14,by-4);g.lineTo(bx+14,by-4);g.lineTo(bx+9,by+1);g.lineTo(bx-9,by+1);g.fill();g.fillStyle=mix("#fdf6e6",hill,nf*.55);g.beginPath();g.moveTo(bx,by-30);g.lineTo(bx,by-6);g.lineTo(bx+12,by-6);g.fill();g.fillStyle=mix("#c9252b",hill,nf*.4);g.beginPath();g.moveTo(bx-1,by-26);g.lineTo(bx-1,by-6);g.lineTo(bx-11,by-6);g.fill()}
    if(nf<.6&&!simple){g.strokeStyle=`rgba(40,50,60,${.7-nf})`;g.lineWidth=1.6;for(let i=0;i<3;i++){const gx=((t*(18+i*5)+i*330)%1300)-150,gy=60+i*28+Math.sin(t+i)*8,f=Math.sin(t*6+i)*4;g.beginPath();g.moveTo(gx-8,gy+f*.5);g.quadraticCurveTo(gx-4,gy-5-f,gx,gy);g.quadraticCurveTo(gx+4,gy-5-f,gx+8,gy+f*.5);g.stroke()}}
    g.globalAlpha=.35;g.fillStyle=nf>.5?"#dfe6ff":"#fff2c8";const rx=sunK!=null?80+840*cl(sunK,0,1):900-780*cl((tod-.55)/.42,0,1);for(let i=0;i<7;i++){const w=30-i*3;g.fillRect(rx-w/2+Math.sin(t*2+i)*4,SURF+4+i*7,w,2)}g.globalAlpha=1;
    // the waves: two rows of curling crests with claws of foam, after the Great Wave
    for(const[W_,A,sp,col,foam,yo]of[[74,9,-7,mix("#7fb0c4",sea,.35+nf*.4),mix("#fbf6e6",sea,.25+nf*.45),-1],[58,12,11,mix("#1f4f86",sea,.2+nf*.4),mix("#fdfaf0",sea,nf*.45),5]]){
      const sh_=((t*sp)%W_+W_)%W_,a0=Math.floor((L0-W_)/W_);for(let i=a0;i*W_+sh_<R1+W_;i++){const x=i*W_+sh_,id=i-Math.floor(t*sp/W_),big=.62+.38*Math.sin(id*2.4+t*.7),hA=A*big,y=SURF+yo;
        g.fillStyle=col;g.beginPath();g.moveTo(x-W_*.62,y+4);g.quadraticCurveTo(x-W_*.2,y+2,x-W_*.02,y-hA);g.quadraticCurveTo(x+W_*.16,y-hA*1.25,x+W_*.22,y-hA*.3);g.quadraticCurveTo(x+W_*.1,y-hA*.72,x+W_*.07,y-hA*.1);g.quadraticCurveTo(x+W_*.14,y+3,x+W_*.44,y+4);g.lineTo(x+W_*.44,y+8);g.lineTo(x-W_*.62,y+8);g.fill();
        g.strokeStyle="rgba(240,248,240,.5)";g.lineWidth=.8;for(let q=1;q<3;q++){g.beginPath();g.moveTo(x-W_*(.4-q*.06),y+4);g.quadraticCurveTo(x-W_*.12,y+1,x-W_*.0+q*1.2,y-hA*(1-q*.28));g.stroke()}
        g.fillStyle=foam;for(let q=0;q<6;q++){const k=q/5,fx=x-W_*.03+k*W_*.25,fy2=y-hA*(1.06+.12*Math.sin(k*3.1))+k*k*hA*.75;g.beginPath();g.arc(fx,fy2,1.5+(q%2)*.7,0,7);g.fill()}
        g.beginPath();g.arc(x+W_*.27,y-hA*.2+Math.sin(t*3+id)*1.5,.9,0,7);g.arc(x+W_*.2,y-hA*1.5+Math.cos(t*2.4+id)*1.5,.8,0,7);g.fill()}}
    if(ik)g=ik;
    gr=g.createLinearGradient(0,SURF-36,0,SURF-20);gr.addColorStop(0,mix("#a0703f",skT,nf*.35));gr.addColorStop(1,mix("#704823",skT,nf*.35));g.fillStyle=gr;g.fillRect(L0,SURF-36,PIER+4-L0,14);
    g.fillStyle="rgba(0,0,0,.25)";for(let x=Math.floor(L0/22)*22;x<PIER;x+=22)g.fillRect(x,SURF-36,1.5,14);g.fillStyle=woodD;g.fillRect(L0,SURF-23,PIER+4-L0,3);
    g.fillStyle="#8a5a32";g.fillRect(PIER-120,SURF-62,30,26);g.strokeStyle="#5a3a1e";g.lineWidth=2;g.strokeRect(PIER-120,SURF-62,30,26);g.beginPath();g.moveTo(PIER-120,SURF-62);g.lineTo(PIER-90,SURF-36);g.stroke();
    g.fillStyle="#7d8a92";g.beginPath();g.moveTo(PIER-80,SURF-56);g.lineTo(PIER-58,SURF-56);g.lineTo(PIER-61,SURF-36);g.lineTo(PIER-77,SURF-36);g.fill();if(sess.n){const im=emo("🐟",14);g.drawImage(im,PIER-77,SURF-68)}
    g.fillStyle="#3b2a1a";g.fillRect(PIER-150,SURF-96,4,60);g.fillStyle="#222";g.fillRect(PIER-155,SURF-104,14,12);g.fillStyle=nf>.15?"#ffd977":"#e9dcae";g.fillRect(PIER-153,SURF-102,10,8);
    if(nf>.15){gr=g.createRadialGradient(PIER-148,SURF-98,2,PIER-148,SURF-98,90);gr.addColorStop(0,`rgba(255,210,120,${.35*nf})`);gr.addColorStop(1,"rgba(255,210,120,0)");g.fillStyle=gr;g.beginPath();g.arc(PIER-148,SURF-98,90,0,7);g.fill()}
    g.fillStyle="#2b3550";g.fillRect(px-7,fy-30,6,30);g.fillRect(px+2,fy-30,6,30);g.fillStyle="#3a2414";g.fillRect(px-9,fy-3,9,3);g.fillRect(px+1,fy-3,9,3);
    g.fillStyle="#f4f0e6";g.fillRect(px-11,fy-62,22,34);g.fillStyle="#24406e";for(let i=0;i<5;i++)g.fillRect(px-11,fy-60+i*7,22,3);
    g.fillStyle="#c9252b";g.beginPath();g.moveTo(px-7,fy-62);g.lineTo(px+7,fy-62);g.lineTo(px,fy-54);g.fill();
    g.fillStyle="#e8b48c";g.beginPath();g.arc(px,fy-72,9,0,7);g.fill();g.fillStyle="#3a2414";g.fillRect(px+2,fy-70,6,2);
    g.fillStyle="#e9cf7a";g.beginPath();g.ellipse(px,fy-79,15,3.5,0,0,7);g.fill();g.fillRect(px-8,fy-90,16,11);g.fillStyle="#c9252b";g.fillRect(px-8,fy-83,16,3);
    g.strokeStyle="#e8b48c";g.lineWidth=5;g.lineCap="round";g.beginPath();g.moveTo(px+6,fy-58);g.lineTo(hx2,hy);g.stroke();
    g.strokeStyle="#3d2614";g.lineWidth=3.5;g.beginPath();g.moveTo(hx2-12,hy+10);g.quadraticCurveTo(hx2+30,hy-30-bend*-20,tipX,tipY);g.stroke();
    g.strokeStyle="#1d1d1d";g.lineWidth=2;g.beginPath();g.arc(hx2-4,hy+4,4,0,7);g.stroke();
    if(mode==="ready"||mode==="charge"){g.strokeStyle="rgba(250,250,250,.75)";g.lineWidth=1;g.beginPath();g.moveTo(tipX,tipY);g.lineTo(tipX,tipY+26);g.stroke()}}
  if(ik){g=g0;INK.show(g,"ukiyo",ik,{t,still:!!simple})}
  if(mode==="charge"){const bx=px-40,by=fy-130;g.fillStyle="rgba(0,0,0,.55)";g.fillRect(bx,by,80,12);gr=g.createLinearGradient(bx,0,bx+80,0);gr.addColorStop(0,"#5fd37a");gr.addColorStop(.7,"#f0c040");gr.addColorStop(1,"#ff6a5a");g.fillStyle=gr;g.fillRect(bx+2,by+2,76*charge,8);
      g.fillStyle="#fff";g.font="700 11px 'DM Sans',sans-serif";g.textAlign="center";g.fillText(L("POWER","FORZA"),px,by-4)}
  if(simple||DEMO)return;
  // ---- fixed on screen: depth gauge and the fight bar ----
  g.setTransform(dpr*s,0,0,dpr*s,dpr*ox,dpr*oy);
  if(mode==="water"||mode==="fight"||camY>20){const gx=22,gy=40,gh=WH-90,mx=rod().dep,toY=m=>gy+gh*Math.min(1,m/FLOOR);
    g.fillStyle="rgba(4,12,24,.55)";g.beginPath();g.roundRect?g.roundRect(gx-12,gy-26,60,gh+44,8):g.rect(gx-12,gy-26,60,gh+44);g.fill();
    for(let i=0;i<ZONES.length;i++){const a=toY(ZONES[i][0]),b=toY(i<ZONES.length-1?ZONES[i+1][0]:FLOOR);g.fillStyle=ZONES[i][2];g.fillRect(gx,a,8,b-a)}
    g.fillStyle="rgba(0,0,0,.55)";g.fillRect(gx,toY(mx),8,gy+gh-toY(mx));g.strokeStyle="#ff6a5a";g.lineWidth=2;g.beginPath();g.moveTo(gx-4,toY(mx));g.lineTo(gx+12,toY(mx));g.stroke();
    const lmm=mode==="water"||mode==="fight"?dep(lure.y):0,ly=toY(lmm);g.fillStyle="#fff";g.beginPath();g.moveTo(gx+10,ly);g.lineTo(gx+18,ly-5);g.lineTo(gx+18,ly+5);g.fill();
    g.font="700 11px 'DM Sans',sans-serif";g.textAlign="left";g.fillText(Math.round(lmm)+" m",gx+20,ly+4);if(Math.abs(ly-toY(mx))>18){g.fillStyle="#ffb0a0";g.font="600 9px 'DM Sans',sans-serif";g.fillText(L("max","max")+" "+mx,gx+14,toY(mx)-4)}
    g.fillStyle="#cfe6f5";g.font="700 10px 'DM Sans',sans-serif";g.textAlign="center";g.fillText(L("DEPTH","PROF."),gx+18,gy-12);
    if(atLimit&&mode==="water"){g.fillStyle="rgba(4,12,24,.7)";g.font="700 13px 'DM Sans',sans-serif";const tx=L("Line all the way out. A better rod goes deeper.","Lenza tutta fuori. Una canna migliore va più giù."),tw=g.measureText(tx).width;g.textAlign="center";g.fillRect(WW/2-tw/2-12,WH-44,tw+24,26);g.fillStyle="#ffe08a";g.fillText(tx,WW/2,WH-26)}}
  if(mode==="fight"&&F){const r=rod(),bx=905,by=225,bh=330,bw=34;g.fillStyle="rgba(10,20,30,.7)";g.beginPath();g.roundRect?g.roundRect(bx-10,by-30,bw+44,bh+44,10):g.rect(bx-10,by-30,bw+44,bh+44);g.fill();
    g.fillStyle="#1d3b52";g.fillRect(bx,by,bw,bh);const zy=by+bh-(F.z+r.z)*bh;gr=g.createLinearGradient(bx,0,bx+bw,0);gr.addColorStop(0,F.in?"#6be38a":"#3fae5f");gr.addColorStop(1,F.in?"#3fbf66":"#2b8a48");g.fillStyle=gr;g.fillRect(bx+2,zy,bw-4,r.z*bh);
    const fy2=by+bh-F.mk*bh,ic=F.j?emo(JK[F.j.k].e,22):null;if(ic)g.drawImage(ic,bx+bw/2-ic.width/2,fy2-ic.height/2);else drawFish(g,F.f.S.emo?F.f.S:{...F.f.S,len:28},bx+bw/2,fy2,28,1,t*2,1);
    g.fillStyle="#0b1620";g.fillRect(bx+bw+6,by,10,bh);gr=g.createLinearGradient(0,by+bh,0,by);gr.addColorStop(0,"#ff6a5a");gr.addColorStop(.5,"#f0c040");gr.addColorStop(1,"#5fd37a");g.fillStyle=gr;const ph=cl(F.pr,0,1)*bh;g.fillRect(bx+bw+6,by+bh-ph,10,ph);
    g.fillStyle="#fff";g.font="700 11px 'DM Sans',sans-serif";g.textAlign="center";g.fillText(L("REEL!","TIRA!"),bx+bw/2+8,by-12)}}
function render(){const g=cv.getContext("2d"),{W,H,s,dpr}=lay;if(!W)return;scene(g,W,H,s,dpr)}
function layout(F){const f=F&&F.film?F:$("fsField"),dpr=Math.min(2,devicePixelRatio||1),W=f.clientWidth,H=f.clientHeight;if(!W||!H)return;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  const s=Math.min(W/WW,H/WH);lay={W,H,dpr,s,ox:(W-WW*s)/2,oy:(H-WH*s)/2}}
function frame(now){raf=0;if(!open)return;const dt=Math.min(.1,(now-(lastF||now))/1000);lastF=now;if(!(mode==="catch"))step(dt);else{t+=dt;tod=(tod+dt/DAY)%1;camStep(dt,false)}
  if(msgT>0){msgT-=dt;if(msgT<=0)$("fsMsg").classList.add("fade")}
  render();uiT-=dt;if(uiT<=0){uiT=.25;ui()}raf=requestAnimationFrame(frame)}
function msg(s,sec){const m=$("fsMsg");m.textContent=s;m.classList.remove("fade");msgT=sec}
// ---------- cards: a catch, the journal ----------
function fishPic(S,w,h,dark){const c=document.createElement("canvas"),dpr=Math.min(2,devicePixelRatio||1);c.width=w*dpr;c.height=h*dpr;c.style.width=w+"px";c.style.height=h+"px";const g=c.getContext("2d");g.scale(dpr,dpr);
  if(S.emo||S.e){const im=emo(S.emo||S.e,h*.75);if(dark)g.filter="brightness(0) opacity(.35)";g.drawImage(im,w/2-im.width/2,h/2-im.height/2)}
  else{const long=S.shape==="sword"||S.shape==="eel"||S.shape==="oar"||S.shape==="gulper"||S.shape==="chim";const len=Math.min(w*.62,long?w*.5:w*.7),k=S.shape==="sword"?-len*.18:0;drawFish(g,S,w/2+k,h/2,len,1,1,1,dark)}return c}
function showCard(r){const ov=$("fsOv"),[rn,rc]=r.S?RAR(r.S.v):[r.tr?L("Treasure","Tesoro"):L("Junk","Rottame"),r.tr?"#d08a00":"#8a7a6a"];
  ov.innerHTML=`<div class="tdcard fscard"><div class="fspic"></div><span class="fsrar" style="--rc:${rc}">${rn}</span>${r.isNew?`<span class="fsnew">${L("New in your journal!","Nuovo nel diario!")}</span>`:""}${r.isRec?`<span class="fsnew">${L("New record!","Nuovo record!")}</span>`:""}
    <h2>${r.name}</h2><dl class="tdres">${r.kg!=null?`<dt>${L("Weight","Peso")}</dt><dd>${r.kg<1?Math.round(r.kg*1000)+" g":r.kg.toFixed(1)+" kg"}</dd>`:""}<dt>${L("Caught at","Preso a")}</dt><dd>${r.m} m</dd><dt>${L("Sold for","Venduto a")}</dt><dd>+${fmt(r.v)}</dd><dt>${L("This trip","Questa uscita")}</dt><dd>${sess.n} · +${fmt(sess.earned)}</dd></dl>
    <button class="tdbig" id="fsAgain">${L("Cast again","Lancia ancora")}</button></div>`;
  ov.querySelector(".fspic").appendChild(fishPic(r.S||{e:r.e},260,120));$("fsAgain").onclick=e=>{e.stopPropagation();closeCard()}}
function closeCard(){$("fsOv").innerHTML="";mode="ready";SFX.chip()}
const where=S=>{const m0=S.d[0],m1=S.d[1],z=zoneOf((m0+m1)/2),need=RODS.findIndex(r=>r.dep>=m0);return`${N(ZONES[z][1])}, ${m0}–${m1} m${S.bot?" · "+L("on the bottom","sul fondo"):""}${S.tm?" · "+[...S.tm].map(p=>N(PHN[p][1]).toLowerCase()).join("/"):""}${need>0?" · "+L("needs","serve")+" "+N(RODS[need].n):""}`};
function journal(){if(mode==="fight")return;const ov=$("fsOv"),s=fsS(),list=[...SP,...Object.entries(JK).filter(([,k])=>k.tr).map(([id,k])=>({id,n:k.n,e:k.e,v:k.v,d:k.d,trs:1}))];
  ov.innerHTML=`<div class="tdcard fsjr"><h2>${L("Fishing <i>journal</i>","Diario di <i>pesca</i>")}</h2><p>${L(`You've found ${list.filter(x=>s.sp[x.id]).length} of ${list.length}. Hover a card for where it lives. Deepest catch: ${s.deep||0} m.`,`Ne hai trovati ${list.filter(x=>s.sp[x.id]).length} su ${list.length}. Passa sopra una carta per sapere dove vive. Pesca più profonda: ${s.deep||0} m.`)}</p>
    <div class="fsjg">${list.map(x=>{const e=s.sp[x.id],[rn,rc]=x.trs?[L("Treasure","Tesoro"),"#d08a00"]:RAR(x.v);return`<div class="fsj${e?"":" no"}" data-id="${x.id}" title="${x.trs?L(`Lies on the bottom at ${x.d[0]}–${x.d[1]} m. Rest the lure on it, then click.`,`Sul fondo a ${x.d[0]}–${x.d[1]} m. Appoggia l'esca sopra, poi clicca.`):where(x)}"><div class="fsjp"></div><b>${e?N(x.n):"???"}</b><small style="color:${rc}">${rn}</small><small>${e?`× ${e.n}${e.b?` · ${L("best","record")} ${e.b<1?Math.round(e.b*1000)+" g":e.b.toFixed(1)+" kg"}`:""}`:x.trs?`${x.d[0]}–${x.d[1]} m`:`${x.d[0]}–${x.d[1]} m`}</small></div>`}).join("")}</div>
    <button class="tdbig" id="fsJClose">${L("Back to the water","Torna in acqua")}</button></div>`;
  ov.querySelectorAll(".fsj").forEach(el=>{const x=list.find(q=>q.id===el.dataset.id);el.querySelector(".fsjp").appendChild(fishPic(x.trs?{e:x.e}:x,120,56,!s.sp[x.id]))});
  $("fsJClose").onclick=e=>{e.stopPropagation();ov.innerHTML="";SFX.chip()};SFX.chip()}
// ---------- side panel ----------
let shopKey="";
function ui(force){const s=fsS();$("fsCash").textContent=fmt(S.d);$("fsCaught").textContent=fmt(s.n);$("fsSp").textContent=Object.keys(s.sp).length+"/"+TOTAL;
  const p=PHN[phase()];$("fsTod").innerHTML=`${p[0]} <b>${N(p[1])}</b>`;
  $("fsTrip").innerHTML=`<dt>${L("Caught this trip","Pescati in questa uscita")}</dt><dd>${sess.n}</dd><dt>${L("Earned this trip","Guadagnati in questa uscita")}</dt><dd>+${fmt(sess.earned)}</dd><dt>${L("Deepest catch","Pesca più profonda")}</dt><dd>${s.deep||0} m</dd><dt>${L("All-time catch","Pescato in totale")}</dt><dd>${fmt(s.n)}</dd><dt>${L("All-time earnings","Guadagno totale")}</dt><dd>${fmt(s.earned)}</dd><dt>${L("Best single catch","Pesca migliore")}</dt><dd>${fmt(s.best||0)}</dd>`;
  const nr=RODS[s.rod+1],nb=BAIT[s.bait+1],k=[s.rod,s.bait,nr?priceOf(nr.c):0,nb?priceOf(nb.c):0,LANG].join();
  if(k!==shopKey||force){shopKey=k;const row=(kind,cur,nx,desc,id)=>`<div class="fsrow"><div><small>${kind}</small><b>${N(cur.n)}</b><span>${desc(cur)}</span></div>${nx?`<button class="tdbtn" data-buy="${id}">${L("Upgrade to","Passa a")} ${N(nx.n)}<br><small>${desc(nx).split(" · ")[0]} · ${fmt(priceOf(nx.c))} Dueck</small></button>`:`<em>${L("Best there is","Il migliore")}</em>`}</div>`;
    $("fsShop").innerHTML=row(L("Rod","Canna"),rod(),nr,r=>L(`Line to ${r.dep} m · reel bar ${Math.round(r.z*100)}%`,`Lenza fino a ${r.dep} m · barra ${Math.round(r.z*100)}%`),"rod")+row(L("Bait","Esca"),bait(),nb,b=>L(`Bites ×${b.b} · rare ×${b.ra}${b.glow?" · lights the dark":""}`,`Abboccate ×${b.b} · rari ×${b.ra}${b.glow?" · illumina il buio":""}`),"bait")}
  $("fsShop").querySelectorAll("[data-buy]").forEach(b=>{const nx=b.dataset.buy==="rod"?nr:nb;b.disabled=!nx||S.d<priceOf(nx.c)})}
$("fsShop").addEventListener("click",e=>{const b=e.target.closest("[data-buy]");if(!b)return;const s=fsS(),isR=b.dataset.buy==="rod",nx=isR?RODS[s.rod+1]:BAIT[s.bait+1];if(!nx)return;const c=priceOf(nx.c);if(S.d<c)return;
  S.d-=c;if(isR)s.rod++;else s.bait++;SFX.coin();msg(isR?L(`Bought: ${N(nx.n)}. Your line now reaches ${nx.dep} m.`,`Comprato: ${N(nx.n)}. Ora la lenza arriva a ${nx.dep} m.`):L(`Bought: ${N(nx.n)}`,`Comprato: ${N(nx.n)}`),3);ui(true)});
$("fsJBtn").onclick=journal;
// ---------- window ----------
function openFS(){closeAllWins();open=true;$("fsw").hidden=false;hideTip();keys={};camY=0;camX=WW/2;camZ=1;requestAnimationFrame(()=>{layout();lastF=0;if(!raf)raf=requestAnimationFrame(frame)});
  sess={n:0,earned:0};ui(true);msg(L("Hold to charge your cast, let go to throw. Your lure sinks: follow it down!","Tieni premuto per caricare il lancio, lascia per lanciare. L'esca affonda: seguila giù!"),5)}
function closeFS(){open=false;$("fsw").hidden=true;hold=false;keys={};if(mode!=="catch"){mode="ready";F=null;if(eng){eng.st="swim";eng=null}}else closeCard();fish=[];parts=[];junk=[];camY=0;camX=WW/2;camZ=1}
const fld=$("fsField");fld.addEventListener("pointerdown",e=>{if(e.target.closest(".tdcard"))return;if(e.button>0)return;e.preventDefault();press()});
addEventListener("pointerup",()=>{if(open)release()});addEventListener("pointercancel",()=>{if(open)release()});fld.addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("keydown",e=>{if(!open||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if(e.key==="Escape"){if($("fsOv").innerHTML&&mode!=="catch"){$("fsOv").innerHTML=""}else closeFS();e.stopPropagation();return}
  if(e.key===" "){e.preventDefault();e.stopPropagation();if(!e.repeat)press();return}if(e.key==="j"||e.key==="J"){e.stopPropagation();if($("fsOv").innerHTML&&mode!=="catch")$("fsOv").innerHTML="";else journal();return}
  if(/^(Arrow(Left|Right|Down|Up)|[aAdDsSwW])$/.test(e.key)){e.preventDefault();e.stopPropagation();keys[e.key]=true}},true);
addEventListener("keyup",e=>{if(!open)return;if(e.key===" "){e.preventDefault();release()}keys[e.key]=false});
addEventListener("blur",()=>{keys={}});
addEventListener("resize",()=>{if(open)layout()});
$("fsClose").onclick=closeFS;
// a still for the games room card: the reef wall at sunset, with the surface above
function mini(c){const g=c.getContext("2d"),W=c.width,H=c.height,s=Math.min(W/WW,H/WH),keep=[tod,fish,t,mode,camY,camX,camZ];tod=.47;t=40;mode="ready";camY=40;camX=560;camZ=1.3;
  fish=[];[["ora",380,250],["sar",330,236],["sar",350,246],["cer",600,330],["tri",420,252],["ton",720,300],["mur",520,390],["ric",660,270]].forEach(([id,x,y],i)=>fish.push({S:SPI[id],x,y,dir:i%2?-1:1,len:SPI[id].len,a:1,ph:i,st:"swim"}));
  lure={x:560,y:330,tw:0};mode="water";scene(g,W,H,s,1,true);[tod,fish,t,mode,camY,camX,camZ]=keep;lure={x:TIPX,y:TIPY,tw:0}}
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
const film={k:"fish",cv:()=>cv,
 load(F){film.sv=[tod,mode];const s=fsS();s.rod=RODS.length-1;s.bait=BAIT.length-1;layout(F);BG=null;const W=lay.W,H=lay.H;lay.s=Math.max(W/WW,H/WH);lay.ox=(W-WW*lay.s)/2;lay.oy=(H-WH*lay.s)/2;tod=.72;mode="ready";fish=[];parts=[];junk=[];eng=null;F_=null;camY=0;camX=WW/2;camZ=1},
 shot(i){film.i=i;parts=[];if(i===0){mode="ready";lure={x:TIPX,y:TIPY,tw:0};tod=.72;camX=WW*.42;camY=0;camZ=1.12;film.c=0}
  else{eng=null;F=null;mode="water";const m=i===1?16:i===2?900:3;const x=i===3?PIER+120:surfAt(Math.max(m,40))+(i===2?18:60);lure={x,y:yOf(m),vx:0,vy:0,tw:0,g:900};fish=[];camX=x;camY=lure.y-WH/2+20;camZ=i===2?1.7:1.5;for(let k=0;k<26;k++)spawn();
   const big=(i===2?SP.filter(q=>q.d[1]>700):SP.filter(q=>q.d[0]<30)).sort((a,b)=>b.len-a.len)[0];film.big={id:++fid,S:big,x:x+(i===2?330:60),y:lure.y+(i===2?70:0),ty:lure.y,dir:-1,sp:22,len:Math.max(big.len*1.5,i===2?190:110),ph:0,a:1,life:99,st:"hooked",tt:0,bot:false};if(i===2)fish.push(film.big);fish.forEach(f=>f.a=1)}},
 run(dt,i,q){const k0=lure&&{x:lure.x,y:lure.y};if(i===0&&!film.c&&q>.28){film.c=1;charge=.75;cast(.75)}
  step(dt);hold=false;fish.forEach(f=>{if(f!==film.big&&(f.st==="app"||f.st==="nib"||f.st==="bite"))f.st="swim"});eng=null;msgT=9;$("fsMsg").textContent="";
  if(i===1){const m=16*Math.pow(38,q*q*(3-2*q)*.98);const x=surfAt(Math.max(42,m))+46;lure.x+=(x-lure.x)*Math.min(1,dt*5);lure.y=yOf(m);mode="water";camX=lure.x;camY=lure.y-WH/2+20;camZ=1.5;if(Math.random()<.5)bubble(lure.x+rr(-9,9),lure.y-8)}
  if(i===2){lure.x=k0.x;lure.y=k0.y+Math.sin(t*3)*.6;const b=film.big,e=q*q;b.x=lure.x+mixN(330,b.len*.42,Math.min(1,e*1.35));b.y=lure.y+mixN(70,2,Math.min(1,e*1.35))+Math.sin(t*4)*3;b.dir=-1;camZ=1.7+q*.75;camX=lure.x+70;camY=lure.y-WH/2+6}
  if(i===3){const b=film.big;mode="ready";const h=Math.sin(Math.min(1,q*1.15)*Math.PI);b.x=WW*.46+q*150;b.y=SURF+26-h*190;b.dir=1;b.S=film.big.S;b.st="hooked";b.a=1;if(!fish.includes(b))fish.push(b);lure={x:b.x+b.len*.45,y:b.y,tw:0,g:0,vx:0,vy:0};camX=WW*.5+q*40;camY=-10;camZ=1.12;if(q<.12||(q>.8&&q<.9))puff(b.x,SURF,9,"#e8f6ff",1);if(Math.random()<.8)puff(b.x-20,b.y+10,2,"#e8f6ff",1)}
  render()},
 off(){[tod,mode]=film.sv;mode="ready";fish=[];parts=[];junk=[];eng=null;F=null;lure={x:TIPX,y:TIPY,tw:0};camY=0;camX=WW/2;camZ=1;BG=null}};
const mixN=(a,b,k)=>a+(b-a)*k;let F_=null;
return{film,open:openFS,close:closeFS,get isOpen(){return open},mini,stats:fsS,total:TOTAL,_dbg:()=>({get mode(){return mode},get F(){return F},get eng(){return eng},get lure(){return lure},get camY(){return camY},get fish(){return fish},keys,set tod(v){tod=v},press,release,spawn,land:()=>land(),seabed,dep})}})();