
// ===== DueckCraft: a 3D block-building island (PC only, WebGL2) =====
const DC=(()=>{
const cl=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
const base=()=>Math.max(G.cps||0,(G.click||1)*3,1),payOf=(a,m)=>Math.round(Math.max(a,base()*m));
const nf=n=>Math.round(n).toLocaleString(LANG==="it"?"it-IT":"en-US"),N=a=>L(a[0],a[1]);
const PCOK=(()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch(e){return false}})();
const WK=(typeof KEY!=="undefined"?KEY:"dueck-beta")+"-dueckcraft";
// ---------- world size ----------
const WX=512,WZ=512,WY=128,SEA=30,CS=16,NSX=WX/CS,NSY=WY/CS,NSZ=WZ/CS;
const idx=(x,y,z)=>(z*WX+x)*WY+y;
const inW=(x,y,z)=>x>=0&&z>=0&&y>=0&&x<WX&&z<WZ&&y<WY;
let W=null,LT=null,HM=null; // blocks, light (sky<<4|block), heightmap
const VC=[382,236],VIL=[160,340],VIL2=[368,408],GOL=[236,18,96],ISC=[256,256],DS=[110,420],RU=[296,330];
// ---------- blocks ----------
// shape: 0 cube, 1 cross, 2 liquid, 3 torch, 4 slab, 5 door; draw: 0 opaque,1 cutout,2 translucent
const BD=[];
function blk(id,en,it,o){BD[id]=Object.assign({id,n:[en,it],tex:null,shape:0,draw:0,solid:1,light:0,hard:1,tool:0,tier:0,drop:id,sky:0},o)}
// tool kinds: 1 pick, 2 axe, 3 shovel
blk(0,"Air","Aria",{solid:0,draw:1,sky:1,drop:0});
blk(1,"Grass","Erba",{tex:["grass_top","dirt","grass_side"],hard:.6,tool:3,drop:2});
blk(2,"Dirt","Terra",{tex:"dirt",hard:.5,tool:3});
blk(3,"Stone","Pietra",{tex:"stone",hard:2,tool:1,tier:1,drop:4});
blk(4,"Cobblestone","Ciottoli",{tex:"cobble",hard:2.2,tool:1,tier:1});
blk(5,"Bedrock","Roccia madre",{tex:"bedrock",hard:-1});
blk(6,"Sand","Sabbia",{tex:"sand",hard:.5,tool:3,fall:1});
blk(7,"Water","Acqua",{tex:"water",shape:2,draw:2,solid:0,hard:-1,drop:0,sky:2});
blk(8,"Olive Log","Tronco d'ulivo",{tex:["olive_top","olive_top","olive_bark"],hard:2,tool:2});
blk(9,"Olive Leaves","Foglie d'ulivo",{tex:"olive_leaves",draw:1,hard:.2,tool:2,drop:-9,sky:2,wave:1});
blk(10,"Planks","Assi",{tex:"planks",hard:2,tool:2});
blk(11,"Marble","Marmo",{tex:"marble",hard:3,tool:1,tier:1});
blk(12,"Coal Ore","Carbone",{tex:"coal_ore",hard:3,tool:1,tier:1,drop:257});
blk(13,"Iron Ore","Ferro grezzo",{tex:"iron_ore",hard:3.2,tool:1,tier:2});
blk(14,"Gold Ore","Oro grezzo",{tex:"gold_ore",hard:3.4,tool:1,tier:3});
blk(15,"Dueck Ore","Minerale di Dueck",{tex:"dueck_ore",hard:4.5,tool:1,tier:3,drop:260,light:9});
blk(16,"Lava","Lava",{tex:"lava",shape:2,draw:0,solid:0,hard:-1,drop:0,light:15,sky:2});
blk(17,"Snow","Neve",{tex:"snow",hard:.4,tool:3});
blk(18,"Snowy Grass","Erba innevata",{tex:["snow","dirt","snow_side"],hard:.6,tool:3,drop:2});
blk(19,"Ice","Ghiaccio",{tex:"ice",hard:.6,tool:1,drop:0});
blk(20,"Glass","Vetro",{tex:"glass",draw:1,hard:.4,drop:0,sky:1});
blk(21,"Terracotta","Terracotta",{tex:"terracotta",hard:1.8,tool:1});
blk(22,"Plaster","Intonaco",{tex:"plaster",hard:1.5,tool:1});
blk(23,"Bricks","Mattoni",{tex:"bricks",hard:2.5,tool:1,tier:1});
blk(24,"Mozzarella","Mozzarella",{tex:"mozzarella",hard:.8,tool:3,drop:284});
blk(25,"Lemon Leaves","Foglie di limone",{tex:"lemon_leaves",draw:1,hard:.2,tool:2,drop:-25,sky:2,wave:1});
blk(26,"Cypress Leaves","Foglie di cipresso",{tex:"cypress_leaves",draw:1,hard:.2,tool:2,drop:-26,sky:2,wave:1});
blk(27,"Pine Needles","Aghi di pino",{tex:"pine_leaves",draw:1,hard:.2,tool:2,drop:-27,sky:2,wave:1});
blk(28,"Tall Grass","Erba alta",{tex:"tallgrass",shape:1,draw:1,solid:0,hard:0,drop:-28,sky:1,wave:2});
blk(29,"Poppy","Papavero",{tex:"poppy",shape:1,draw:1,solid:0,hard:0,sky:1,wave:2});
blk(30,"Sunflower","Girasole",{tex:"sunflower",shape:1,draw:1,solid:0,hard:0,sky:1,wave:2});
blk(31,"Grapevine","Vite",{tex:"grapevine",shape:1,draw:1,solid:0,hard:.1,drop:-31,sky:1,wave:2});
blk(32,"Torch","Torcia",{tex:"torch",shape:3,draw:1,solid:0,hard:0,light:14,sky:1});
blk(33,"Workbench","Banco da lavoro",{tex:["bench_top","planks","bench_side"],hard:2,tool:2,use:"bench"});
blk(34,"Furnace","Fornace",{tex:["furnace_top","furnace_top","furnace_front"],hard:3,tool:1,tier:1,use:"furnace"});
blk(35,"Pizza Oven","Forno a legna",{tex:["oven_top","bricks","oven_front"],hard:3,tool:1,tier:1,light:7,use:"oven"});
blk(36,"Espresso Machine","Macchina espresso",{tex:["espresso_top","iron_block","espresso_front"],hard:2,tool:1,use:"espresso"});
blk(37,"Chest","Cassa",{tex:["chest_top","chest_top","chest_side"],hard:2,tool:2,use:"chest"});
blk(38,"Bed","Letto",{tex:["bed_top","planks","bed_side"],shape:4,draw:1,hard:.4,sky:1,use:"bed"});
blk(39,"Door","Porta",{tex:"door_bot",shape:5,draw:1,hard:2,tool:2,use:"door",drop:39,sky:1});
blk(40,"Door","Porta",{tex:"door_bot",shape:5,draw:1,solid:0,hard:2,tool:2,use:"door",drop:39,sky:1});
blk(41,"Tomato Plant","Pianta di pomodoro",{tex:"tomato_ripe",shape:1,draw:1,solid:0,hard:0,drop:-41,sky:1,wave:2});
blk(42,"Basalt","Basalto",{tex:"basalt",hard:2.5,tool:1,tier:1});
blk(43,"Gravel","Ghiaia",{tex:"gravel",hard:.6,tool:3,fall:1});
blk(44,"Dueck Block","Blocco di Dueck",{tex:"dueck_block",hard:4,tool:1,light:12});
blk(45,"Lantern","Lanterna",{tex:"lantern",hard:.8,light:15,draw:1,sky:1});
blk(46,"Tablecloth","Tovaglia",{tex:"tablecloth",hard:.6});
blk(47,"Dark Planks","Assi scure",{tex:"dark_planks",hard:2,tool:2});
blk(48,"Marble Bricks","Mattoni di marmo",{tex:"marble_bricks",hard:3,tool:1,tier:1});
blk(49,"Gold Block","Blocco d'oro",{tex:"gold_block",hard:3,tool:1,tier:3});
blk(50,"Iron Block","Blocco di ferro",{tex:"iron_block",hard:3,tool:1,tier:2});
blk(51,"Prickly Pear","Fico d'India",{tex:"pricklypear",shape:1,draw:1,solid:0,hard:.2,sky:1});
for(let i=0;i<4;i++)blk(52+i,"Wheat","Grano",{tex:"wheat"+i,shape:1,draw:1,solid:0,hard:0,drop:-52-i,sky:1,wave:2,crop:i<3?53+i:0});
blk(56,"Tomato Plant","Pianta di pomodoro",{tex:"tomato_young",shape:1,draw:1,solid:0,hard:0,drop:283,sky:1,wave:2,crop:41});
blk(57,"Farmland","Campo arato",{tex:["farmland","dirt","dirt"],hard:.5,tool:3,drop:2});
blk(58,"Olive Sapling","Alberello d'ulivo",{tex:"sapling",shape:1,draw:1,solid:0,hard:0,sky:1,wave:2,crop:-1});
blk(59,"Door","Porta",{tex:"door_top",shape:5,draw:1,hard:2,tool:2,use:"door",drop:39,sky:1});
blk(60,"Door","Porta",{tex:"door_top",shape:5,draw:1,solid:0,hard:2,tool:2,use:"door",drop:39,sky:1});
blk(61,"Clay","Argilla",{tex:"clay",hard:.6,tool:3});
blk(62,"Pine Log","Tronco di pino",{tex:["pine_top","pine_top","pine_bark"],hard:2,tool:2});
blk(63,"Magma","Magma",{tex:"magma",hard:2.5,tool:1,tier:1,light:8});
blk(64,"Tufo","Tufo",{tex:["tufo_top","tufo_top","tufo"],hard:1.6,tool:1});
const NB=65,OPQ=new Uint8Array(256),SOL=new Uint8Array(256),EMI=new Uint8Array(256),SKY=new Uint8Array(256),CUT=new Uint8Array(256);
for(let i=0;i<NB;i++){const b=BD[i];OPQ[i]=b.shape===0&&b.draw===0?1:0;SOL[i]=b.solid;EMI[i]=b.light;SKY[i]=OPQ[i]?0:b.sky===2?2:1;CUT[i]=b.draw}
OPQ[0]=0;SOL[0]=0;SKY[0]=1;
// ---------- items ----------
const ID={};const IT_=[];
function itm(id,key,en,it,o){IT_[id]=Object.assign({id,n:[en,it],icon:key,stack:64},o||{});ID[key]=id}
itm(256,"stick","Stick","Bastone");itm(257,"coal","Coal","Carbone");itm(258,"iron","Iron Ingot","Lingotto di ferro");itm(259,"gold","Gold Ingot","Lingotto d'oro");
itm(260,"gem","Dueck Gem","Gemma di Dueck");
const TIERN=[["Wooden","di legno"],["Stone","di pietra"],["Iron","di ferro"],["Golden","d'oro"],["Dueck","di Dueck"]],KINDN=[["Pickaxe","Piccone"],["Axe","Ascia"],["Shovel","Pala"],["Sword","Spada"]];
const DUR=[60,132,250,500,2000],TSPD=[2,4,6,9,14],TDMG=[4,5,6,7,11];
for(let t=0;t<5;t++)for(let k=0;k<4;k++)itm(261+t*4+k,"tool"+t+k,TIERN[t][0]+" "+KINDN[k][0],KINDN[k][1]+" "+TIERN[t][1],{stack:1,tool:k+1,tier:t+1,dur:DUR[t],dmg:k===3?TDMG[t]:k===1?TDMG[t]-1:2+t*.5});
itm(281,"wheat","Wheat","Grano");itm(282,"dough","Dough","Impasto",{food:2});itm(283,"tomato","Tomato","Pomodoro",{food:2,plant:56});itm(284,"cheese","Mozzarella","Mozzarella",{food:3});
itm(285,"pizza","Pizza","Pizza",{food:10,heal:6});itm(286,"bread","Bread","Pane",{food:5});itm(287,"olives","Olives","Olive",{food:1});itm(288,"lemon","Lemon","Limone",{food:2});
itm(289,"grapes","Grapes","Uva",{food:2});itm(290,"seeds","Wheat Seeds","Semi di grano",{plant:52});itm(291,"beef","Raw Steak","Bistecca cruda",{food:2});itm(292,"steak","Florentine Steak","Bistecca alla fiorentina",{food:8,heal:2});
itm(293,"vespa","Vespa","Vespa",{stack:1});itm(294,"firework","Firework","Fuoco d'artificio");itm(295,"crown","Pineapple Crown","Corona d'Ananas",{stack:1});itm(296,"heart","Golem Heart","Cuore del Golem",{stack:1});
itm(297,"pine","Pineapple Slice","Fetta d'ananas",{food:3});itm(298,"feather","Feather","Piuma");itm(299,"powder","Gunpowder","Polvere da sparo");
const isB=id=>id>0&&id<256,DEF=id=>id<256?BD[id]:IT_[id];
const iname=id=>id<256?N(BD[id].n):N(IT_[id].n);
const maxStack=id=>id<256?64:IT_[id].stack;
// recipes: [out,count,[[in,n]...],station]
const RC=[];const rc=(o,c,ins,st)=>RC.push({o,c,ins,st:st||""});
rc(10,4,[[8,1]]);rc(47,4,[[62,1]]);rc(256,4,[[10,2]]);rc(256,4,[[47,2]]);rc(33,1,[[10,4]]);rc(32,4,[[257,1],[256,1]]);rc(282,1,[[281,3]]);rc(294,2,[[299,1],[298,1]]);
const TMAT=[10,4,258,259,260];
for(let t=0;t<5;t++){const m=TMAT[t];rc(261+t*4,1,[[m,3],[256,2]],"bench");rc(262+t*4,1,[[m,3],[256,2]],"bench");rc(263+t*4,1,[[m,1],[256,2]],"bench");rc(264+t*4,1,[[m,2],[256,1]],"bench")}
rc(34,1,[[4,8]],"bench");rc(35,1,[[23,6],[4,2]],"bench");rc(37,1,[[10,8]],"bench");rc(38,1,[[10,3],[281,3]],"bench");rc(39,1,[[10,6]],"bench");
rc(36,1,[[258,3],[257,1]],"bench");rc(45,1,[[258,1],[32,1]],"bench");rc(46,2,[[281,2],[283,1]],"bench");rc(22,2,[[6,1],[4,1]],"bench");rc(48,4,[[11,4]],"bench");
rc(23,4,[[21,4]],"bench");rc(44,1,[[260,4]],"bench");rc(49,1,[[259,4]],"bench");rc(50,1,[[258,4]],"bench");rc(293,1,[[258,4],[257,2],[259,1]],"bench");rc(58,1,[[287,2],[2,1]],"bench");
rc(3,1,[[4,1]],"furnace");rc(20,1,[[6,1]],"furnace");rc(258,1,[[13,1]],"furnace");rc(259,1,[[14,1]],"furnace");rc(21,1,[[61,1]],"furnace");rc(286,1,[[282,1]],"furnace");rc(292,1,[[291,1]],"furnace");rc(257,1,[[8,2]],"furnace");
rc(285,1,[[282,1],[283,1],[284,1]],"oven");rc(286,2,[[282,1]],"oven");rc(292,1,[[291,1]],"oven");
const STN={bench:["Workbench","Banco da lavoro"],furnace:["Furnace","Fornace"],oven:["Pizza Oven","Forno a legna"],"":["Hands","Mani"]};
// ---------- seeded noise ----------
let SEED=1;
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let PERM=new Uint8Array(512);
function seedNoise(s){const r=mulberry(s),p=[];for(let i=0;i<256;i++)p[i]=i;for(let i=255;i>0;i--){const j=Math.floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)PERM[i]=p[i&255]}
const fade=t=>t*t*t*(t*(t*6-15)+10);
function g2(h,x,y){switch(h&7){case 0:return x+y;case 1:return-x+y;case 2:return x-y;case 3:return-x-y;case 4:return x;case 5:return-x;case 6:return y;default:return-y}}
function n2(x,y){const X=Math.floor(x),Y=Math.floor(y),xf=x-X,yf=y-Y,xi=X&255,yi=Y&255,u=fade(xf),v=fade(yf),P=PERM;
  const a=P[P[xi]+yi],b=P[P[xi+1]+yi],c=P[P[xi]+yi+1],d=P[P[xi+1]+yi+1];
  return lerp(lerp(g2(a,xf,yf),g2(b,xf-1,yf),u),lerp(g2(c,xf,yf-1),g2(d,xf-1,yf-1),u),v)*.7}
function g3(h,x,y,z){const u=(h&15)<8?x:y,v=(h&15)<4?y:(h&15)===12||(h&15)===14?x:z;return((h&1)?-u:u)+((h&2)?-v:v)}
function n3(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);x-=X;y-=Y;z-=Z;const xi=X&255,yi=Y&255,zi=Z&255,u=fade(x),v=fade(y),w=fade(z),P=PERM;
  const A=P[xi]+yi,AA=P[A]+zi,AB=P[A+1]+zi,B=P[xi+1]+yi,BA=P[B]+zi,BB=P[B+1]+zi;
  return lerp(lerp(lerp(g3(P[AA],x,y,z),g3(P[BA],x-1,y,z),u),lerp(g3(P[AB],x,y-1,z),g3(P[BB],x-1,y-1,z),u),v),
    lerp(lerp(g3(P[AA+1],x,y,z-1),g3(P[BA+1],x-1,y,z-1),u),lerp(g3(P[AB+1],x,y-1,z-1),g3(P[BB+1],x-1,y-1,z-1),u),v),w)}
function fbm(x,y,o=4){let s=0,a=1,f=1,t=0;for(let i=0;i<o;i++){s+=n2(x*f+i*31.7,y*f-i*17.3)*a;t+=a;a*=.5;f*=2}return s/t}
function ridge(x,y){let s=0,a=1,f=1,t=0;for(let i=0;i<5;i++){let n=1-Math.abs(n2(x*f+i*11,y*f+i*7)*1.4);n*=n;s+=n*a;t+=a;a*=.5;f*=2.1}return s/t}
const hsh=(x,y,z)=>{let h=Math.imul(x|0,0x27d4eb2d)^Math.imul(y|0,0x165667b1)^Math.imul(z|0,0x9e3779b1)^Math.imul(SEED|0,0x85ebca6b);h=Math.imul(h^h>>>15,0x2c1b3c6d);h=Math.imul(h^h>>>12,0x297a2d39);return((h^h>>>15)>>>0)/4294967296};
// ---------- terrain ----------
const BIO=new Uint8Array(WX*WZ); // 0 ocean 1 beach 2 plains 3 alps 4 volcano 5 village 6 vineyard
function colH(x,z){
  const dc=Math.hypot(x-ISC[0],z-ISC[1]);let m=1-dc/226+fbm(x*.009,z*.009,3)*.42;
  let h=SEA+3+fbm(x*.011,z*.011,4)*11+fbm(x*.05,z*.05,2)*2.2;
  const af=sm((172-z+fbm(x*.018,z*.018,2)*44)/62);h+=af*(8+ridge(x*.013,z*.013)*58);
  const dv=Math.hypot(x-VC[0],z-VC[1]);let vh=0;if(dv<74){vh=56*Math.pow(1-dv/74,1.3);if(dv<10)vh-=(10-dv)*2}h+=vh;
  const dd=Math.hypot(x-DS[0],z-DS[1])+fbm(x*.03,z*.03,2)*30,df=sm(1-(dd-70)/40);h=lerp(h,SEA+4+fbm(x*.04,z*.04,2)*5+Math.max(0,fbm(x*.02+7,z*.02,2))*14,df*.8);
  let vf=0;for(const V of[VIL,VIL2]){const dl=Math.hypot(x-V[0],z-V[1]),f=sm(1-(dl-28)/16);if(f>vf)vf=f}h=lerp(h,SEA+5,vf);
  const dr=Math.hypot(x-RU[0],z-RU[1]),rf=sm(1-(dr-20)/14);h=lerp(h,SEA+6,rf);
  const t=sm(m/.12);h=lerp(SEA-5+Math.min(0,m)*40,h,t);
  let b=2;if(t<.5||h<SEA-1)b=0;else if(h<=SEA+1.6&&af<.3&&dv>46&&df<.5)b=1;else if(vf>.5)b=5;else if(dv<50)b=4;else if(af>.45)b=3;else if(df>.5)b=7;else if(fbm(x*.017+40,z*.017-30,2)>.2)b=8;
  if(b===2&&x>VIL[0]+32&&x<VIL[0]+74&&z>VIL[1]+4&&z<VIL[1]+40)b=6;
  return[Math.max(6,Math.round(h)),b,af,dv]}
function gen(prog){
  W=new Uint8Array(WX*WY*WZ);LT=new Uint8Array(WX*WY*WZ);HM=new Uint8Array(WX*WZ);
  seedNoise(SEED);const R=mulberry(SEED*7+3);
  const steps=[];
  // 1. columns
  steps.push(()=>{for(let z=0;z<WZ;z++)for(let x=0;x<WX;x++){const[h,b,af]=colH(x,z);BIO[z*WX+x]=b;HM[z*WX+x]=h;const o=(z*WX+x)*WY;
    const vol=b===4,snowL=58+Math.floor(hsh(x,0,z)*4);
    for(let y=0;y<=h;y++){let id=3;if(y===0)id=5;else if(y<3&&hsh(x,y,z)<.5)id=5;else if(vol&&y>h-8)id=42;
      else if(b===7&&y>h-9){id=y>h-3?6:64}else if(y>h-4){if(b===0||b===1)id=y>h-3?6:(hsh(x,y,z)<.3?61:6);else if(vol)id=42;else if(b===3&&h>snowL+4)id=3;else id=y===h?(b===3&&h>snowL?18:1):2}
      W[o+y]=id}
    if(vol&&hsh(x,1,z)<.04)W[o+h]=63;
    if(h<SEA)for(let y=h+1;y<=SEA;y++)W[o+y]=b===3&&y===SEA?19:7;
    if(b===3&&h>snowL+4&&h<WY-1)W[o+h]=17}});
  // 2. caves (noise on a 4x grid, interpolated)
  steps.push(()=>{const GX=WX/4+1,GY=WY/4+1,GZ=WZ/4+1,A=new Float32Array(GX*GY*GZ),B=new Float32Array(GX*GY*GZ),C=new Float32Array(GX*GY*GZ);
    for(let gz=0;gz<GZ;gz++)for(let gy=0;gy<GY;gy++)for(let gx=0;gx<GX;gx++){const i=(gz*GY+gy)*GX+gx,x=gx*4,y=gy*4,z=gz*4;
      A[i]=n3(x*.045,y*.07,z*.045);B[i]=n3(x*.045+50,y*.07+20,z*.045-40);C[i]=n3(x*.022+9,y*.05,z*.022+3)}
    const tri=(F,x,y,z)=>{const gx=x>>2,gy=y>>2,gz=z>>2,fx=(x&3)/4,fy=(y&3)/4,fz=(z&3)/4,i=(gz*GY+gy)*GX+gx,j=i+GY*GX;
      const a=lerp(lerp(F[i],F[i+1],fx),lerp(F[i+GX],F[i+GX+1],fx),fy),b=lerp(lerp(F[j],F[j+1],fx),lerp(F[j+GX],F[j+GX+1],fx),fy);return lerp(a,b,fz)};
    for(let z=1;z<WZ-1;z++)for(let x=1;x<WX-1;x++){const h=HM[z*WX+x],o=(z*WX+x)*WY,b=BIO[z*WX+x],wet=h<=SEA+2;
      for(let y=4;y<Math.min(h-(wet?6:1),WY-1);y++){const a=tri(A,x,y,z),bb=tri(B,x,y,z);let carve=a*a+bb*bb<.011;
        if(!carve&&y>8&&y<34){const c=tri(C,x,y,z);if(c>.36-(y<16?.04:0))carve=2}
        if(carve&&y>h-5&&(b===5||b===1))carve=false;
        if(carve){W[o+y]=y<=8?16:carve===2?255:0}}}
    // mozzarella linings
    for(let z=1;z<WZ-1;z++)for(let x=1;x<WX-1;x++){const o=(z*WX+x)*WY;for(let y=6;y<40;y++)if(W[o+y]===255){W[o+y]=0;
      for(const d of[1,-1,WY,-WY,WX*WY,-WX*WY]){const n=W[o+y+d];if(n===3||n===2)W[o+y+d]=hsh(x,y,z)<.988?24:15}}}});
  // 3. ores, marble, gravel, clay
  steps.push(()=>{const blob=(id,n,sz,y0,y1,rep)=>{for(let k=0;k<n*4;k++){let x=Math.floor(R()*WX),z=Math.floor(R()*WZ),y=y0+Math.floor(R()*(y1-y0));
      for(let s=0;s<sz;s++){if(inW(x,y,z)&&rep.includes(W[idx(x,y,z)]))W[idx(x,y,z)]=id;const r=R();if(r<.33)x+=R()<.5?1:-1;else if(r<.66)y+=R()<.5?1:-1;else z+=R()<.5?1:-1}}};
    blob(11,520,26,14,80,[3]);blob(12,2200,8,8,80,[3]);blob(13,1300,6,4,56,[3]);blob(14,420,5,4,32,[3]);blob(15,170,3,4,22,[3,24]);
    blob(43,380,14,10,70,[3]);blob(61,260,10,SEA-8,SEA+1,[6,2]);blob(63,300,5,4,40,[42,3])});
  // 4. golem chamber + volcano crater lava
  steps.push(()=>{const[cx,cy,cz]=GOL;for(let z=cz-18;z<=cz+18;z++)for(let x=cx-18;x<=cx+18;x++)for(let y=cy-10;y<=cy+12;y++){if(!inW(x,y,z))continue;
      const d=Math.hypot((x-cx)/16,(y-cy)/9,(z-cz)/16),i=idx(x,y,z);
      if(d<1){W[i]=y<=cy-6?(Math.hypot(x-cx,z-cz)>9&&Math.hypot(x-cx,z-cz)<12?16:42):0}
      else if(d<1.18&&W[i]!==0)W[i]=hsh(x,y,z)<.07?15:hsh(x,y,z)<.25?63:42}
    for(const[a,b]of[[cx-6,cz-6],[cx+6,cz-6],[cx-6,cz+6],[cx+6,cz+6]])for(let y=cy-5;y<cy+6;y++)W[idx(a,y,b)]=48;
    for(const[a,b]of[[cx-6,cz-6],[cx+6,cz-6],[cx-6,cz+6],[cx+6,cz+6]])W[idx(a,cy+6,b)]=45;
    let ty=0;for(let y=WY-1;y>0;y--)if(W[idx(VC[0],y,VC[1])]!==0){ty=y;break}
    for(let z=VC[1]-10;z<=VC[1]+10;z++)for(let x=VC[0]-10;x<=VC[0]+10;x++){const d=Math.hypot(x-VC[0],z-VC[1]);if(d>10)continue;const h=HM[z*WX+x];
      if(d<5.5)for(let y=h-2;y<=h;y++)W[idx(x,y,z)]=16;else if(d<7)W[idx(x,h,z)]=63}});
  // 5. trees and plants
  steps.push(()=>{const TOK=new Uint8Array(WX*WZ);const free=(x,z,rr)=>{for(let a=-rr;a<=rr;a++)for(let b=-rr;b<=rr;b++){const X=x+a,Z=z+b;if(X>=0&&Z>=0&&X<WX&&Z<WZ&&TOK[Z*WX+X])return false}return true};
    const take=(x,z)=>{TOK[z*WX+x]=1;return true};
    for(let z=3;z<WZ-3;z++)for(let x=3;x<WX-3;x++){const b=BIO[z*WX+x],h=HM[z*WX+x],top=W[idx(x,h,z)],r=hsh(x,7,z),r2=hsh(x,9,z);
      if(h>=WY-12||h<=SEA)continue;
      if(b===8){if(top!==1)continue;if(r<.022&&free(x,z,4)&&take(x,z)){if(r2<.45)umbrella(x,h+1,z);else if(r2<.75)olive(x,h+1,z);else cypress(x,h+1,z)}else if(r<.3)W[idx(x,h+1,z)]=28;else if(r<.32)W[idx(x,h+1,z)]=29;continue}
      if(b===7){if(top===6&&r<.012)W[idx(x,h+1,z)]=51;else if(top===6&&r<.0135&&free(x,z,8)&&take(x,z))umbrella(x,h+1,z);continue}
      if(b===2||b===5){if(top!==1)continue;if(b===5&&(Math.hypot(x-VIL[0],z-VIL[1])<36||Math.hypot(x-VIL2[0],z-VIL2[1])<36))continue;
        if(r<.009&&free(x,z,6)&&take(x,z))olive(x,h+1,z);else if(r>=.009&&r<.012&&free(x,z,4)&&take(x,z))cypress(x,h+1,z);else if(r>=.012&&r<.015&&fbm(x*.05,z*.05,1)>.1&&free(x,z,4)&&take(x,z))lemon(x,h+1,z);
        else if(r<.2)W[idx(x,h+1,z)]=28;else if(r<.225)W[idx(x,h+1,z)]=29;else if(r<.25&&fbm(x*.04+5,z*.04,2)>.15)W[idx(x,h+1,z)]=30}
      else if(b===6){if(top!==1)continue;if(x%4===0&&r<.8)W[idx(x,h+1,z)]=31;else if(r<.3)W[idx(x,h+1,z)]=28}
      else if(b===3){if(top===1||top===18){if(r<.03&&h<70&&free(x,z,3)&&take(x,z))pine(x,h+1,z);else if(r<.12&&top===1)W[idx(x,h+1,z)]=28}}
      else if(b===1){if(top===6&&r<.008)W[idx(x,h+1,z)]=51;else if(top===6&&r<.0115&&hsh(x,3,z)<.5&&free(x,z,6)&&take(x,z))umbrella(x,h+1,z)}
      else if(b===4){if(top===1&&r<.01)W[idx(x,h+1,z)]=51}}});
  // 6. village
  steps.push(()=>{village(R,VIL[0],VIL[1],0);village(R,VIL2[0],VIL2[1],1);colosseum(R)});
  // 7. lighting
  steps.push(()=>lightAll());
  let i=0;return{n:steps.length,step(){steps[i++]();prog&&prog(i/steps.length);return i>=steps.length}}}
const put=(x,y,z,id,only)=>{if(!inW(x,y,z))return;const i=idx(x,y,z);if(only&&W[i]!==0&&W[i]!==28&&W[i]!==29&&W[i]!==30)return;W[i]=id};
function olive(x,y,z){const th=2+Math.floor(hsh(x,1,z)*2);let tx=x,tz=z;for(let i=0;i<th;i++){put(tx,y+i,tz,8);if(i===1&&hsh(x,2,z)<.5)tx+=hsh(x,3,z)<.5?1:-1}
  const cy=y+th;for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++)for(let dy=-1;dy<=2;dy++){const d=dx*dx+dz*dz+dy*dy*2.5;if(d<9.5&&hsh(tx+dx,cy+dy,tz+dz)<.86)put(tx+dx,cy+dy,tz+dz,9,1)}put(tx,cy,tz,8)}
function lemon(x,y,z){put(x,y,z,8);put(x,y+1,z,8);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=1;dy<=3;dy++){if(dx*dx+dz*dz+(dy-2)*(dy-2)<5.2)put(x+dx,y+dy,z+dz,25,1)}}
function cypress(x,y,z){const th=8+Math.floor(hsh(x,4,z)*4);put(x,y,z,8);for(let i=1;i<th;i++){const r=i<th*.25?1:i>th*.8?0:1;put(x,y+i,z,26,1);if(r&&i<th-1)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(hsh(x+a,y+i,z+b)<.8)put(x+a,y+i,z+b,26,1)}put(x,y+th,z,26,1)}
function pine(x,y,z){const th=7+Math.floor(hsh(x,5,z)*5);for(let i=0;i<th;i++)put(x,y+i,z,62);for(let i=2;i<=th;i++){const r=Math.max(0,Math.round((th-i)*.38+((th-i)%2)));for(let dx=-r;dx<=r;dx++)for(let dz=-r;dz<=r;dz++)if(dx*dx+dz*dz<=r*r+.5)put(x+dx,y+i,z+dz,27,1)}put(x,y+th,z,27,1);put(x,y+th+1,z,27,1)}
function umbrella(x,y,z){const th=7+Math.floor(hsh(x,6,z)*3);let tx=x;for(let i=0;i<th;i++){put(tx,y+i,z,62);if(i===3)tx+=1}
  for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){const d=dx*dx+dz*dz;if(d<=11)put(tx+dx,y+th,z+dz,27,1);if(d<=4)put(tx+dx,y+th+1,z+dz,27,1)}}
// ---------- village ----------
const VILL=[],GENCH={};
function colosseum(R){const[cx,cz]=RU,gy=SEA+6;for(let z=cz-20;z<=cz+20;z++)for(let x=cx-20;x<=cx+20;x++){const d=Math.hypot((x-cx)/1.25,z-cz);if(d>16)continue;put(x,gy,z,d<9?6:48);for(let y=gy+1;y<gy+16;y++)put(x,y,z,0);
    if(d>=12.5&&d<16){const ang=Math.atan2(z-cz,x-cx),seg=Math.floor((ang+Math.PI)/(TAU/28)),broke=hsh(seg,1,7)<.35;const top=broke?gy+3+Math.floor(hsh(seg,2,7)*5):gy+12;
      for(let y=gy+1;y<=top;y++){const arch=d<14&&(y-gy)%5>=1&&(y-gy)%5<=3&&seg%2===0;put(x,y,z,arch?0:(y-gy)%5===0?11:hsh(x,y,z)<.15?4:48)}}}
  put(cx,gy+1,cz,37);GENCH[idx(cx,gy+1,cz)]=[[260,3],[258,8],[259,5],[294,8],[285,3],[45,4],[293,1]];
  for(const[a,b]of[[-4,0],[4,0],[0,-3],[0,3]]){put(cx+a,gy+1,cz+b,11);put(cx+a,gy+2,cz+b,11);if(hsh(a,b,3)<.6)put(cx+a,gy+3,cz+b,48)}}
function village(R,vx,vz,vi){const gy=SEA+5;
  const ground=(x,z)=>{for(let y=gy-3;y<=gy;y++)put(x,y,z,y===gy?1:2);for(let y=gy+1;y<gy+14;y++)put(x,y,z,0)};
  for(let z=vz-30;z<=vz+30;z++)for(let x=vx-30;x<=vx+30;x++)if(Math.hypot(x-vx,z-vz)<29)ground(x,z);
  // piazza + fountain + statue
  for(let z=vz-7;z<=vz+7;z++)for(let x=vx-7;x<=vx+7;x++)if(Math.hypot(x-vx,z-vz)<7.6)put(x,gy,z,(x+z)&1?48:11);
  for(let z=vz-3;z<=vz+3;z++)for(let x=vx-3;x<=vx+3;x++){const d=Math.max(Math.abs(x-vx),Math.abs(z-vz));if(d===3)put(x,gy+1,z,48);else{put(x,gy,z,7);put(x,gy-1,z,48)}}
  put(vx,gy,vz,48);put(vx,gy+1,vz,48);put(vx,gy+2,vz,11);put(vx,gy+3,vz,44);
  for(const[a,b]of[[-6,-6],[6,-6],[-6,6],[6,6]]){put(vx+a,gy+1,vz+b,47);put(vx+a,gy+2,vz+b,47);put(vx+a,gy+3,vz+b,45)}
  // roads
  const road=(x0,z0,x1,z1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(z1-z0));for(let i=0;i<=n;i++){const x=Math.round(lerp(x0,x1,i/n)),z=Math.round(lerp(z0,z1,i/n));for(const[a,b]of[[0,0],[1,0],[0,1]])if(W[idx(x+a,gy,z+b)]===1)put(x+a,gy,z+b,43)}};
  // houses: [x,z,w,d,door side]
  const H=[[vx-20,vz-17,8,7,"s"],[vx+11,vz-18,9,7,"s"],[vx-21,vz+6,7,8,"e"],[vx+13,vz+8,10,8,"w"],[vx-6,vz+15,8,7,"n"],[vx-4,vz-23,7,6,"s"]];
  H.forEach((h,k)=>{const[x0,z0,w,d,side]=h,pz=k===3;house(x0,z0,w,d,side,gy,pz,R);const cx=x0+(w>>1),cz=z0+(d>>1);
    const dp=side==="s"?[cx,z0+d+1]:side==="n"?[cx,z0-2]:side==="e"?[x0+w+1,cz]:[x0-2,cz];road(dp[0],dp[1],vx,vz);VILL.push({x:dp[0]+.5,y:gy+1,z:dp[1]+.5,k:vi?(k+3)%6:k,pz,vi})});
  // church tower
  const tx=vx+18,tz=vz-4;for(let y=gy+1;y<gy+17;y++)for(let a=0;a<4;a++)for(let b=0;b<4;b++){const e=a===0||a===3||b===0||b===3;put(tx+a,y,tz+b,e?(y%5===0?48:23):0);if(e&&y>gy+12&&(a===1||a===2||b===1||b===2))put(tx+a,y,tz+b,0)}
  for(let a=0;a<4;a++)for(let b=0;b<4;b++)put(tx+a,gy+17,tz+b,21);put(tx+1,gy+18,tz+1,21);put(tx+2,gy+18,tz+2,21);put(tx+1,gy+18,tz+2,21);put(tx+2,gy+18,tz+1,21);put(tx+1,gy+14,tz+1,45);
  put(tx,gy+1,tz+1,40);put(tx,gy+2,tz+1,60);
  // wheat & tomato fields
  for(let z=vz+20;z<vz+27;z++)for(let x=vx-14;x<vx+2;x++){put(x,gy,z,x%5===0?7:57);if(x%5)put(x,gy+1,z,x<vx-6?55:41)}}
function house(x0,z0,w,d,side,gy,pz,R){const hh=pz?5:4;
  for(let x=x0;x<x0+w;x++)for(let z=z0;z<z0+d;z++){put(x,gy,z,pz?46:10);const e=x===x0||x===x0+w-1||z===z0||z===z0+d-1,c=(x===x0||x===x0+w-1)&&(z===z0||z===z0+d-1);
    for(let y=gy+1;y<=gy+hh;y++){let id=0;if(e)id=c?47:y===gy+2&&((x-x0)%3===1||(z-z0)%3===1)&&!c?20:22;put(x,y,z,id)}}
  // roof
  for(let k=0;k<=Math.ceil(Math.min(w,d)/2);k++)for(let x=x0-1+k;x<=x0+w-k;x++)for(let z=z0-1+k;z<=z0+d-k;z++){const e=x===x0-1+k||x===x0+w-k||z===z0-1+k||z===z0+d-k;if(e||k===Math.ceil(Math.min(w,d)/2))put(x,gy+hh+1+k,z,21)}
  const cx=x0+(w>>1),cz=z0+(d>>1);let dx,dz;if(side==="s"){dx=cx;dz=z0+d-1}else if(side==="n"){dx=cx;dz=z0}else if(side==="e"){dx=x0+w-1;dz=cz}else{dx=x0;dz=cz}
  put(dx,gy+1,dz,39);put(dx,gy+2,dz,59);put(dx,gy+3,dz,22);
  put(x0+1,gy+1,z0+1,38);put(x0+w-2,gy+1,z0+1,37);put(x0+1,gy+hh,z0+d-2,45);
  if(pz){put(x0+w-2,gy+1,z0+d-2,35);put(x0+w-3,gy+1,z0+d-2,36);put(x0+2,gy+1,z0+d-3,46);put(cx,gy+1,cz,33)}else put(x0+w-2,gy+1,z0+d-2,33)}
// ---------- lighting ----------
const CT=new Int16Array(WX*WZ);const QN=1<<23,Q=new Int32Array(QN);let qh=0,qt=0;
const qpush=i=>{Q[qt]=i;qt=(qt+1)&(QN-1)};
function skyCol(x,z){const o=(z*WX+x)*WY;let s=15,top=-1;for(let y=WY-1;y>=0;y--){const b=W[o+y];if(OPQ[b])s=0;else if(SKY[b]===2&&s>0)s=Math.max(0,s-2);if(s<15&&top<0)top=y;LT[o+y]=(s<<4)|(LT[o+y]&15)}CT[z*WX+x]=top}
const NOFF=[1,-1,WY,-WY,WX*WY,-WX*WY];
function nbr(i,k){const y=i%WY,t=(i/WY)|0,x=t%WX,z=(t/WX)|0;
  switch(k){case 0:return y<WY-1?i+1:-1;case 1:return y>0?i-1:-1;case 2:return x<WX-1?i+WY:-1;case 3:return x>0?i-WY:-1;case 4:return z<WZ-1?i+WX*WY:-1;default:return z>0?i-WX*WY:-1}}
function bfsSky(){while(qh!==qt){const i=Q[qh];qh=(qh+1)&(QN-1);const v=LT[i]>>4;if(v<=1)continue;
  for(let k=0;k<6;k++){const j=nbr(i,k);if(j<0)continue;const b=W[j];if(OPQ[b])continue;const nv=v-(SKY[b]===2?2:1);if(nv>(LT[j]>>4)){LT[j]=(nv<<4)|(LT[j]&15);qpush(j)}}}}
function bfsBlk(){while(qh!==qt){const i=Q[qh];qh=(qh+1)&(QN-1);const v=LT[i]&15;if(v<=1)continue;
  for(let k=0;k<6;k++){const j=nbr(i,k);if(j<0)continue;const b=W[j];if(OPQ[b])continue;const nv=v-1;if(nv>(LT[j]&15)){LT[j]=(LT[j]&240)|nv;qpush(j)}}}}
function seedSky(x0,x1,z0,z1){for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const o=(z*WX+x)*WY,c=z*WX+x;let ym=CT[c];if(x>0)ym=Math.max(ym,CT[c-1]);if(x<WX-1)ym=Math.max(ym,CT[c+1]);if(z>0)ym=Math.max(ym,CT[c-WX]);if(z<WZ-1)ym=Math.max(ym,CT[c+WX]);ym=Math.min(WY-1,ym+1);for(let y=0;y<=ym;y++){const v=LT[o+y]>>4;if(v<2)continue;
  for(let k=0;k<6;k++){const j=nbr(o+y,k);if(j<0||OPQ[W[j]])continue;if((LT[j]>>4)<v-1){qpush(o+y);break}}}}}
function lightAll(){LT.fill(0);for(let z=0;z<WZ;z++)for(let x=0;x<WX;x++)skyCol(x,z);qh=qt=0;seedSky(0,WX-1,0,WZ-1);bfsSky();
  qh=qt=0;for(let i=0;i<W.length;i++){const e=EMI[W[i]];if(e){LT[i]=(LT[i]&240)|e;qpush(i)}}bfsBlk()}
let OLDL=new Uint8Array(40*40*WY);
function relight(cx,cz){const x0=Math.max(0,cx-15),x1=Math.min(WX-1,cx+15),z0=Math.max(0,cz-15),z1=Math.min(WZ-1,cz+15),nx=x1-x0+1;
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const o=(z*WX+x)*WY,p=((z-z0)*nx+(x-x0))*WY;for(let y=0;y<WY;y++){OLDL[p+y]=LT[o+y];LT[o+y]=EMI[W[o+y]]}skyCol(x,z)}
  qh=qt=0;seedSky(x0,x1,z0,z1);
  const edge=(x,z)=>{if(x<0||z<0||x>=WX||z>=WZ)return;const o=(z*WX+x)*WY;for(let y=0;y<WY;y++)if((LT[o+y]>>4)>1)qpush(o+y)};
  for(let x=x0;x<=x1;x++){edge(x,z0-1);edge(x,z1+1)}for(let z=z0;z<=z1;z++){edge(x0-1,z);edge(x1+1,z)}bfsSky();
  qh=qt=0;for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const o=(z*WX+x)*WY;for(let y=0;y<WY;y++)if(EMI[W[o+y]])qpush(o+y)}
  const edgeB=(x,z)=>{if(x<0||z<0||x>=WX||z>=WZ)return;const o=(z*WX+x)*WY;for(let y=0;y<WY;y++)if((LT[o+y]&15)>1)qpush(o+y)};
  for(let x=x0;x<=x1;x++){edgeB(x,z0-1);edgeB(x,z1+1)}for(let z=z0;z<=z1;z++){edgeB(x0-1,z);edgeB(x1+1,z)}bfsBlk();
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const o=(z*WX+x)*WY,p=((z-z0)*nx+(x-x0))*WY;for(let y=0;y<WY;y++)if(OLDL[p+y]!==LT[o+y]){markDirty(x,y,z);y|=15}}}
// ---------- textures (16px pixel art, painted in code) ----------
const TL={},TNAMES=[];let TEXDATA=null;
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
function painter(seed){const d=new Uint8ClampedArray(16*16*4),r=mulberry(seed);
  const P={d,r,set(x,y,c,a=255){if(x<0||y<0||x>15||y>15)return;const i=(y*16+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=a},
    get(x,y){const i=(y*16+x)*4;return[d[i],d[i+1],d[i+2],d[i+3]]},
    fill(c,v=12,a=255){const SH=[-1,-.5,0,.45,.9];for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=SH[Math.floor(r()*5)]*v*1.5;P.set(x,y,[c[0]+k,c[1]+k*.95,c[2]+k*.85],a)}},
    shade(x,y,f){const c=P.get(x,y);P.set(x,y,[c[0]*f,c[1]*f,c[2]*f],c[3])},
    dots(c,n,v=10){for(let i=0;i<n;i++){const k=(r()<.5?-.5:.5)*v;P.set(Math.floor(r()*16),Math.floor(r()*16),[c[0]+k,c[1]+k,c[2]+k])}},
    blob(c,cx,cy,rr){for(let y=-rr;y<=rr;y++)for(let x=-rr;x<=rr;x++)if(x*x+y*y<=rr*rr+.5)P.set(cx+x,cy+y,c)},
    clear(){d.fill(0)}};return P}
const TP={};const tp=(n,f)=>TP[n]=f;
const C=h=>hex(h);
tp("dirt",P=>{P.fill(C("#87603f"),12);for(let i=0;i<14;i++){const x=Math.floor(P.r()*16),y=Math.floor(P.r()*16);P.set(x,y,C("#5f402a"));if(P.r()<.6)P.set(x+1,y,C("#6b4830"))}P.dots(C("#a07756"),16);P.dots(C("#77746e"),5)});
tp("grass_top",P=>{P.fill(C("#62a83a"),14);P.dots(C("#4b8a2c"),46);P.dots(C("#7fc04c"),30);P.dots(C("#3f7a26"),12)});
tp("grass_side",P=>{TP.dirt(P);const G=[C("#62a83a"),C("#4b8a2c"),C("#7fc04c")];for(let x=0;x<16;x++){const h=3+Math.floor(P.r()*2)+(P.r()<.25?2:0);for(let y=0;y<h;y++)P.set(x,y,G[Math.floor(P.r()*3)]);if(P.r()<.5)P.set(x,h,C("#4b8a2c"))}for(let x=0;x<16;x++){const c=P.get(x,4);if(c[3]===0)P.set(x,4,C("#87603f"))}});
tp("stone",P=>{P.fill(C("#7f7f7f"),9);for(let i=0;i<9;i++){const x=Math.floor(P.r()*14),y=Math.floor(P.r()*16),l=2+Math.floor(P.r()*4);for(let k=0;k<l;k++){P.set(x+k,y,C("#686868"));if(P.r()<.4)P.set(x+k,y+1,C("#727272"))}}P.dots(C("#9a9a9a"),22);P.dots(C("#8e8e8e"),20)});
tp("cobble",P=>{P.fill(C("#7a7a7a"),8);const st=[[0,0,6,5],[6,0,5,4],[11,0,5,6],[0,5,4,6],[4,4,7,6],[11,6,5,5],[0,11,7,5],[7,10,5,6],[12,11,4,5]];
  for(const[x,y,w,h]of st){const k=(P.r()-.5)*36;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const e=i===0||j===0;const v=e?-38:k+(P.r()-.5)*10;P.set(x+i,y+j,[128+v,128+v,128+v])}}});
tp("bedrock",P=>{P.fill(C("#4a4a4a"),30);P.dots(C("#222222"),50);P.dots(C("#777777"),20)});
tp("sand",P=>{P.fill(C("#dccf9c"),9);P.dots(C("#c9b882"),36);P.dots(C("#efe4bc"),20)});
tp("water",P=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const w=Math.sin((x+y*.5)*.8)*.5+Math.sin((x*.6-y)*.9)*.5;P.set(x,y,[48+w*14,118+w*18,196+w*14],255)}});
tp("lava",P=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const w=Math.sin(x*.9+Math.sin(y*.7)*2)*.5+Math.sin(y*.8+x*.3)*.5+(P.r()-.5)*.4;P.set(x,y,[240,110+w*70,20+Math.max(0,w)*40])}});
tp("olive_bark",P=>{P.fill(C("#6b5a45"),10);for(let x=0;x<16;x+=3+Math.floor(P.r()*2))for(let y=0;y<16;y++)if(P.r()<.8)P.set(x,y,C("#4f4132"));P.dots(C("#8a7a62"),20)});
tp("olive_top",P=>{P.fill(C("#b49a70"),8);for(let r=1;r<8;r+=2)for(let a=0;a<40;a++){const t=a/40*TAU;P.set(Math.round(7.5+Math.cos(t)*r),Math.round(7.5+Math.sin(t)*r),C("#8f7650"))}for(let i=0;i<16;i++){P.set(i,0,C("#6b5a45"));P.set(i,15,C("#6b5a45"));P.set(0,i,C("#6b5a45"));P.set(15,i,C("#6b5a45"))}});
tp("pine_bark",P=>{P.fill(C("#5a3e28"),10);for(let y=0;y<16;y+=2+Math.floor(P.r()*2))for(let x=0;x<16;x++)if(P.r()<.7)P.set(x,y,C("#432d1c"));P.dots(C("#7a5638"),18)});
tp("pine_top",P=>{TP.olive_top(P);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const c=P.get(x,y);P.set(x,y,[c[0]*.85,c[1]*.75,c[2]*.65])}});
const leaves=(c1,c2,c3,hole=.12)=>P=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const r=P.r();if(r<hole)P.set(x,y,[0,0,0],0);else{const c=r<.45?c1:r<.8?c2:c3,k=(P.r()-.5)*14;P.set(x,y,[c[0]+k,c[1]+k,c[2]+k])}}};
tp("olive_leaves",leaves(C("#7f9a6a"),C("#a3b893"),C("#5e7a4c")));
tp("lemon_leaves",P=>{leaves(C("#3f7d34"),C("#2f6a2a"),C("#58994a"))(P);for(let i=0;i<4;i++){const x=1+Math.floor(P.r()*13),y=1+Math.floor(P.r()*13);P.set(x,y,C("#f4dc3a"));P.set(x+1,y,C("#f4dc3a"));P.set(x,y+1,C("#e0c22a"));P.set(x+1,y+1,C("#f9ea7a"))}});
tp("cypress_leaves",leaves(C("#264a2c"),C("#1d3d24"),C("#36603b"),.06));
tp("pine_leaves",leaves(C("#2f5a44"),C("#244a37"),C("#3d6e55"),.08));
const cross=(f)=>P=>{P.clear();f(P)};
tp("tallgrass",cross(P=>{for(let i=0;i<9;i++){let x=1+Math.floor(P.r()*14);const h=6+Math.floor(P.r()*9);for(let y=15;y>15-h;y--){const k=(P.r()-.5)*20;P.set(x,y,[90+k+(15-y)*3,160+k,55+k]);if(P.r()<.2)x+=P.r()<.5?1:-1}}}));
const stem=(P,x,h,c=C("#4e8a32"))=>{for(let y=15;y>15-h;y--)P.set(x,y,c)};
tp("poppy",cross(P=>{stem(P,7,9);P.set(6,11,C("#4e8a32"));P.set(5,10,C("#5b9a3c"));const r=C("#d8262b");for(const[x,y]of[[6,4],[7,4],[8,4],[6,5],[7,5],[8,5],[5,5],[9,5],[6,6],[7,6],[8,6],[7,3]])P.set(x,y,r);P.set(7,5,C("#2a1a12"));P.set(8,4,C("#f05055"))}));
tp("sunflower",cross(P=>{stem(P,7,11);P.set(8,10,C("#4e8a32"));P.set(9,9,C("#5b9a3c"));P.set(6,12,C("#5b9a3c"));const y=C("#f6c21a");for(let a=0;a<12;a++){const t=a/12*TAU;P.set(Math.round(7+Math.cos(t)*3.4),Math.round(4+Math.sin(t)*3.4),y)}P.blob(C("#5a3416"),7,4,2);P.set(6,3,C("#7a4a22"))}));
tp("grapevine",cross(P=>{for(let y=0;y<16;y++)P.set(7,y,C("#6b4a2a"));for(let i=0;i<14;i++){const x=2+Math.floor(P.r()*12),y=Math.floor(P.r()*13);P.set(x,y,C("#4f8a34"));P.set(x+1,y,C("#3f7a2a"))}
  for(const[cx,cy]of[[4,8],[10,6],[9,12]])for(let j=0;j<4;j++)for(let i=-1+(j>>1);i<=1-(j>>1)+0;i++)P.set(cx+i,cy+j,(i+j)&1?C("#5b2a6e"):C("#7b3a8e"))}));
tp("torch",cross(P=>{for(let y=6;y<16;y++){P.set(7,y,C("#9a7040"));P.set(8,y,C("#6b4a28"))}P.set(7,6,C("#fff0a8"));P.set(8,6,C("#ffd040"));P.set(7,7,C("#ffb030"));P.set(8,7,C("#ff8a20"));P.set(7,5,C("#ffe070"),200);P.set(8,5,C("#ffb030"),200);P.set(7,4,C("#ffd040"),140)}));
tp("planks",P=>{P.fill(C("#b88a55"),8);for(let y=0;y<16;y+=4){for(let x=0;x<16;x++)P.set(x,y,C("#8c6438"));const s=Math.floor(P.r()*16);for(let j=1;j<4;j++)P.set((s+(y>>2)*5)%16,y+j,C("#8c6438"))}for(let i=0;i<14;i++)P.set(Math.floor(P.r()*16),Math.floor(P.r()*16),C("#a57a48"))});
tp("dark_planks",P=>{TP.planks(P);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const c=P.get(x,y);P.set(x,y,[c[0]*.55,c[1]*.5,c[2]*.45])}});
tp("marble",P=>{P.fill(C("#eeeae4"),5);let x=0,y=Math.floor(P.r()*16);for(let i=0;i<40;i++){P.set(x,y,C("#b9b6b8"));x++;if(P.r()<.5)y+=P.r()<.5?1:-1;if(x>15){x=0;y=Math.floor(P.r()*16)}}P.dots(C("#d8d4d0"),20)});
tp("marble_bricks",P=>{P.fill(C("#f2eee8"),4);for(let x=0;x<16;x++){P.set(x,7,C("#c8c3bd"));P.set(x,15,C("#c8c3bd"))}for(let y=0;y<7;y++){P.set(0,y,C("#c8c3bd"));P.set(8,y+8,C("#c8c3bd"))}for(let x=0;x<16;x++){P.set(x,0,C("#fbf9f6"));P.set(x,8,C("#fbf9f6"))}});
const ore=(c1,c2)=>P=>{TP.stone(P);for(let i=0;i<5;i++){const x=1+Math.floor(P.r()*13),y=1+Math.floor(P.r()*13);P.set(x,y,c1);P.set(x+1,y,c2);P.set(x,y+1,c2);if(P.r()<.6)P.set(x+1,y+1,c1)}};
tp("coal_ore",ore(C("#2a2a2a"),C("#3d3d3d")));tp("iron_ore",ore(C("#d8a882"),C("#b98a66")));tp("gold_ore",ore(C("#f8d54a"),C("#e0b42a")));
tp("snow",P=>{P.fill(C("#f4f8fc"),5);P.dots(C("#dfe8f2"),20)});
tp("snow_side",P=>{TP.dirt(P);for(let x=0;x<16;x++){const h=3+Math.floor(P.r()*3);for(let y=0;y<h;y++)P.set(x,y,C("#f2f6fa"))}});
tp("ice",P=>{P.fill(C("#9cc8f0"),8);for(let i=0;i<5;i++){let x=Math.floor(P.r()*16),y=Math.floor(P.r()*16);for(let k=0;k<5;k++){P.set(x,y,C("#d6ecff"));x++;y--}}});
tp("glass",P=>{P.clear();for(let i=0;i<16;i++){P.set(i,0,C("#e8f4ff"),220);P.set(i,15,C("#b8d0e4"),220);P.set(0,i,C("#e8f4ff"),220);P.set(15,i,C("#b8d0e4"),220)}for(let k=0;k<4;k++){P.set(3+k,4-k+2,C("#ffffff"),170);P.set(9+k,12-k,C("#ffffff"),130)}});
tp("terracotta",P=>{P.fill(C("#c45a32"),8);for(let y=0;y<16;y+=4)for(let x=0;x<16;x++){P.set(x,y,C("#9a3f22"));P.set(x,y+1,C("#d8724a"))}for(let y=0;y<16;y+=4)for(let x=(y&4)?0:4;x<16;x+=8)for(let j=0;j<4;j++)P.set(x,y+j,C("#a8472a"))});
tp("plaster",P=>{P.fill(C("#efe0bf"),7);P.dots(C("#e2cfa6"),30);P.dots(C("#f8eed6"),18)});
tp("bricks",P=>{P.fill(C("#a8523c"),12);for(let y=0;y<16;y+=4){for(let x=0;x<16;x++)P.set(x,y+3,C("#c9b9a6"));for(let x=(y&4)?2:6;x<16;x+=8)for(let j=0;j<3;j++)P.set(x,y+j,C("#c9b9a6"))}});
tp("mozzarella",P=>{P.fill(C("#f7f2df"),6);for(let i=0;i<6;i++)P.blob(C("#e8dfc0"),Math.floor(P.r()*16),Math.floor(P.r()*16),1);P.dots(C("#fffdf3"),24)});
tp("basalt",P=>{P.fill(C("#3b3638"),10);for(let x=0;x<16;x+=4)for(let y=0;y<16;y++)P.set(x,y,C("#2a2628"));P.dots(C("#55494a"),14)});
tp("magma",P=>{TP.basalt(P);for(let i=0;i<20;i++){const x=Math.floor(P.r()*16),y=Math.floor(P.r()*16);P.set(x,y,C("#ff7a1a"));if(P.r()<.5)P.set(x+1,y,C("#ffb040"))}});
tp("gravel",P=>{P.fill(C("#8a8380"),20);for(let i=0;i<24;i++){const k=(P.r()-.5)*60;P.blob([140+k,132+k,128+k],Math.floor(P.r()*16),Math.floor(P.r()*16),P.r()<.4?1:0)}});
tp("tufo",P=>{P.fill(C("#d8b86a"),9);for(let y=3;y<16;y+=5)for(let x=0;x<16;x++)P.set(x,y,C("#bf9c52"));P.dots(C("#e8cc84"),20);P.dots(C("#a88644"),10)});
tp("tufo_top",P=>{P.fill(C("#dcbd72"),8);P.dots(C("#c4a25a"),26)});
tp("clay",P=>{P.fill(C("#a3a8b6"),8);P.dots(C("#8e93a3"),24)});
tp("farmland",P=>{P.fill(C("#5e3c22"),10);for(let y=1;y<16;y+=3)for(let x=0;x<16;x++)P.set(x,y,C("#4a2e18"))});
tp("tablecloth",P=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const r=((x>>2)+(y>>2))&1,k=(P.r()-.5)*10;P.set(x,y,r?[200+k,40,45]:[244+k,240+k,232+k])}});
tp("gold_block",P=>{P.fill(C("#f2c636"),8);for(let i=0;i<16;i++){P.set(i,0,C("#fff09a"));P.set(0,i,C("#fff09a"));P.set(i,15,C("#c4931a"));P.set(15,i,C("#c4931a"))}});
tp("iron_block",P=>{P.fill(C("#d8d8d8"),6);for(let i=0;i<16;i++){P.set(i,0,C("#f4f4f4"));P.set(0,i,C("#f4f4f4"));P.set(i,15,C("#a0a0a0"));P.set(15,i,C("#a0a0a0"))}for(let y=4;y<16;y+=5)for(let x=1;x<15;x++)P.set(x,y,C("#c4c4c4"))});
tp("bench_top",P=>{TP.planks(P);for(let i=0;i<16;i++){P.set(i,0,C("#5a3e22"));P.set(i,15,C("#5a3e22"));P.set(0,i,C("#5a3e22"));P.set(15,i,C("#5a3e22"))}for(let i=3;i<13;i++){P.set(i,7,C("#5a3e22"));P.set(7,i,C("#5a3e22"))}});
tp("bench_side",P=>{TP.planks(P);for(let x=2;x<6;x++)for(let y=2;y<7;y++)P.set(x,y,C("#9a9a9a"));for(let x=9;x<14;x++){P.set(x,3,C("#6b4a28"));P.set(x,4,C("#6b4a28"))}P.set(13,2,C("#bbbbbb"));P.set(13,5,C("#bbbbbb"))});
tp("furnace_top",P=>{TP.cobble(P)});
tp("furnace_front",P=>{TP.cobble(P);for(let x=4;x<12;x++)for(let y=8;y<14;y++)P.set(x,y,y>11?C("#ff8a20"):C("#1a1a1a"));for(let x=4;x<12;x++)P.set(x,7,C("#555555"))});
tp("oven_top",P=>{TP.bricks(P);P.blob(C("#555"),7,7,2);P.blob(C("#222"),7,7,1)});
tp("oven_front",P=>{TP.bricks(P);for(let y=6;y<16;y++)for(let x=2;x<14;x++){const dx=(x-7.5)/6,dy=(y-15)/9;if(dx*dx+dy*dy<1)P.set(x,y,y>12?C("#ff9a2a"):y>10?C("#c8401a"):C("#1c120e"))}for(let x=3;x<13;x++)P.set(x,5,C("#e8d8b8"))});
tp("espresso_top",P=>{P.fill(C("#c0c0c4"),6);P.blob(C("#3a2418"),5,5,2);P.blob(C("#3a2418"),11,10,2)});
tp("espresso_front",P=>{P.fill(C("#b0b2b8"),6);for(let x=0;x<16;x++){P.set(x,0,C("#d0141e"));P.set(x,1,C("#d0141e"))}for(let x=5;x<11;x++)for(let y=3;y<6;y++)P.set(x,y,C("#333"));P.set(7,6,C("#333"));P.set(8,6,C("#333"));
  for(let x=5;x<11;x++)for(let y=10;y<14;y++)P.set(x,y,C("#f8f4ec"));for(let x=6;x<10;x++)P.set(x,10,C("#5a3418"));P.set(11,11,C("#f8f4ec"));P.set(11,12,C("#f8f4ec"));for(let x=3;x<13;x++)P.set(x,14,C("#555"))});
tp("chest_top",P=>{P.fill(C("#a8743c"),8);for(let i=0;i<16;i++){P.set(i,0,C("#5a3a1a"));P.set(i,15,C("#5a3a1a"));P.set(0,i,C("#5a3a1a"));P.set(15,i,C("#5a3a1a"))}});
tp("chest_side",P=>{TP.chest_top(P);for(let x=1;x<15;x++)P.set(x,6,C("#5a3a1a"));for(let y=5;y<9;y++){P.set(7,y,C("#d8d0b0"));P.set(8,y,C("#c8c0a0"))}});
tp("bed_top",P=>{P.fill(C("#c8262e"),8);for(let x=1;x<15;x++)for(let y=1;y<6;y++)P.set(x,y,C("#f4f0e8"));for(let x=0;x<16;x++)P.set(x,6,C("#9a1a20"))});
tp("bed_side",P=>{TP.planks(P);for(let x=0;x<16;x++)for(let y=0;y<9;y++)P.set(x,y,y<2?C("#f4f0e8"):C("#c8262e"))});
tp("door_bot",P=>{TP.dark_planks(P);for(let i=0;i<16;i++){P.set(0,i,C("#2a1a10"));P.set(15,i,C("#2a1a10"))}for(let x=3;x<13;x++){P.set(x,3,C("#3a2618"));P.set(x,12,C("#3a2618"))}P.set(12,1,C("#e8c84a"));P.set(12,2,C("#c8a82a"))});
tp("door_top",P=>{TP.dark_planks(P);for(let i=0;i<16;i++){P.set(0,i,C("#2a1a10"));P.set(15,i,C("#2a1a10"));P.set(i,0,C("#2a1a10"))}for(let x=3;x<13;x++)for(let y=3;y<11;y++)P.set(x,y,(x===7||x===8||y===6||y===7)?C("#3a2618"):C("#a8cce8"))});
tp("lantern",P=>{P.clear();for(let y=2;y<15;y++)for(let x=3;x<13;x++){const e=x===3||x===12||y===2||y===14;P.set(x,y,e?C("#3a3a40"):y<5?C("#ffe39a"):C("#ffcc4a"),255)}for(let x=5;x<11;x++)P.set(x,1,C("#3a3a40"));P.set(7,0,C("#3a3a40"));P.set(8,0,C("#3a3a40"));for(let y=5;y<13;y++)P.set(7,y,C("#fff6d0"))});
tp("pricklypear",cross(P=>{const g=C("#4f8f45");P.blob(g,7,11,3);P.blob(g,4,6,2);P.blob(g,10,5,2);P.set(4,3,C("#e0405a"));P.set(10,2,C("#e0405a"));P.set(11,2,C("#f0b030"));for(let i=0;i<10;i++)P.set(3+Math.floor(P.r()*10),3+Math.floor(P.r()*11),C("#e8e8b0"))}));
for(let i=0;i<4;i++)tp("wheat"+i,cross(P=>{const h=4+i*3;for(let k=0;k<6;k++){const x=1+k*2+Math.floor(P.r()*2);for(let y=15;y>15-h;y--)P.set(x,y,i<3?C("#6fae3e"):C("#c9a84a"));if(i>1)for(let y=16-h;y<19-h;y++)P.set(x+1,y,i===3?C("#e8c860"):C("#9ac04a"))}}));
tp("tomato_young",cross(P=>{stem(P,7,8);stem(P,9,6);for(let i=0;i<10;i++)P.set(5+Math.floor(P.r()*6),7+Math.floor(P.r()*8),C("#4f9a34"))}));
tp("tomato_ripe",cross(P=>{TP.tomato_young(P);stem(P,6,11);for(const[x,y]of[[5,6],[9,8],[6,11],[10,12]]){P.blob(C("#e02a1c"),x,y,1);P.set(x-1,y-1,C("#ff6a50"))}}));
tp("sapling",cross(P=>{stem(P,7,8,C("#6b5a45"));P.blob(C("#8fa87a"),7,6,3);P.blob(C("#a8bc96"),6,5,1)}));
tp("crack",P=>{P.clear()});
// Dueck's face, pixelated into a block
let FACEIMG=null;
function facePx(P,x0,y0,s){if(!FACEIMG)return;const c=document.createElement("canvas");c.width=c.height=s;const g=c.getContext("2d");g.drawImage(FACEIMG,48,36,104,104,0,0,s,s);const d=g.getImageData(0,0,s,s).data;
  for(let y=0;y<s;y++)for(let x=0;x<s;x++){const i=(y*s+x)*4;P.set(x0+x,y0+y,[d[i],d[i+1],d[i+2]])}}
tp("dueck_ore",P=>{TP.stone(P);for(let y=3;y<13;y++)for(let x=3;x<13;x++)P.set(x,y,C("#ffd84a"));facePx(P,4,4,8);for(let i=0;i<6;i++)P.set(Math.floor(P.r()*16),Math.floor(P.r()*16),C("#ffe98a"))});
tp("dueck_block",P=>{P.fill(C("#ffcf3a"),6);facePx(P,2,2,12);for(let i=0;i<16;i++){P.set(i,0,C("#fff0a0"));P.set(0,i,C("#fff0a0"));P.set(i,15,C("#c89418"));P.set(15,i,C("#c89418"))}});
// item icons
const ii=(n,f)=>tp("i_"+n,cross(f));
const line=(P,pts,c)=>{for(const[x,y]of pts)P.set(x,y,c)};
const diag=(P,x0,y0,l,c,c2)=>{for(let k=0;k<l;k++){P.set(x0+k,y0-k,c);if(c2)P.set(x0+k+1,y0-k,c2)}};
ii("stick",P=>{for(let k=0;k<11;k++){P.set(2+k,13-k,C("#9a7040"));P.set(3+k,13-k,C("#6b4a28"))}});
ii("coal",P=>{P.blob(C("#2a2a2a"),8,8,4);P.dots(C("#4a4a4a"),0);P.set(6,6,C("#5a5a5a"));P.set(7,5,C("#555"))});
const ingot=c=>P=>{for(let y=6;y<11;y++)for(let x=3+(10-y)*0;x<13;x++)P.set(x-(y-6),y,y===6?c[0]:y===10?c[2]:c[1])};
ii("iron",ingot([C("#f4f4f4"),C("#cfcfcf"),C("#8a8a8a")]));ii("gold",ingot([C("#fff3a0"),C("#f2c636"),C("#b88a10")]));
ii("gem",P=>{for(let y=3;y<14;y++){const w=y<7?y-2:13-y;for(let x=8-w;x<8+w;x++)P.set(x,y,(x+y)&1?C("#ffe05a"):C("#ffc81a"))}P.set(7,5,C("#fff"));P.set(6,6,C("#fff8c8"))});
const TC=[[C("#b88a55"),C("#8c6438")],[C("#9a9a9a"),C("#6e6e6e")],[C("#eeeeee"),C("#b0b0b0")],[C("#ffd84a"),C("#d8a820")],[C("#ffcf3a"),C("#e0401a")]];
const HND=(P)=>{for(let k=0;k<10;k++){P.set(1+k,14-k,C("#9a7040"));P.set(2+k,14-k,C("#6b4a28"))}};
for(let t=0;t<5;t++){const[a,b]=TC[t];
  ii("tool"+t+"0",P=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5,dy=y-15.5,r=Math.hypot(dx,dy),an=Math.atan2(dy,dx)*180/Math.PI;if(r>11.6&&r<14.6&&an>-84&&an<-6)P.set(x,y,r>13.2?a:b)}HND(P);for(let k=7;k<10;k++){P.set(1+k,14-k,C("#9a7040"))}});
  ii("tool"+t+"1",P=>{HND(P);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-8.2,y-4.2);if(d<3.9&&x+y<=12&&x+y>=7)P.set(x,y,x+y<=8?a:x+y<=10?a:b)}});
  ii("tool"+t+"2",P=>{for(let k=0;k<8;k++){P.set(1+k,14-k,C("#9a7040"));P.set(2+k,14-k,C("#6b4a28"))}for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x-11.5,dy=y-3.5;if(Math.abs(dx)+Math.abs(dy)<4.6&&Math.hypot(dx,dy)<3.6)P.set(x,y,dx-dy>1?a:b)}});
  ii("tool"+t+"3",P=>{for(let x=5;x<15;x++){P.set(x,15-x,a);P.set(x+1,15-x,b)}P.set(14,0,a);for(const[x,y]of[[3,9],[4,10],[5,11],[6,12],[7,13]])P.set(x,y,t===3?C("#c8262e"):b);P.set(4,11,C("#9a7040"));P.set(3,12,C("#6b4a28"));P.set(2,13,C("#9a7040"));P.set(1,14,t===4?C("#ffcf3a"):C("#6b4a28"))})}
ii("wheat",P=>{for(let k=0;k<4;k++)diag(P,3+k,14,9,C("#d8b850"));P.blob(C("#e8c860"),11,4,2)});
ii("dough",P=>{P.blob(C("#f2e2c0"),8,9,5);P.blob(C("#fff2da"),7,8,2)});
ii("tomato",P=>{P.blob(C("#e02a1c"),8,9,5);P.set(6,6,C("#ff8a70"));P.set(7,6,C("#ff6a50"));line(P,[[7,3],[8,3],[9,4],[6,4],[8,4]],C("#3f8a2a"))});
ii("cheese",P=>{P.blob(C("#fbf6e6"),8,9,5);P.blob(C("#ffffff"),6,7,2);line(P,[[7,3],[8,3],[8,4]],C("#4f9a34"))});
ii("pizza",P=>{for(let y=2;y<15;y++)for(let x=1;x<15;x++){const dx=x-7.5,dy=y-8;const d=dx*dx+dy*dy;if(d<42)P.set(x,y,d>30?C("#c98a3a"):C("#e8432a"))}for(const[x,y]of[[5,6],[9,5],[10,10],[6,11],[8,8]])P.blob(C("#fff6dc"),x,y,1);for(const[x,y]of[[7,5],[4,9],[11,7]])P.set(x,y,C("#3f8a2a"))});
ii("bread",P=>{for(let y=6;y<12;y++)for(let x=2;x<14;x++)if(Math.abs(x-8)<6-(y===6||y===11?1:0))P.set(x,y,y<8?C("#d89a4a"):C("#b8782a"));for(const x of[5,8,11])P.set(x,7,C("#f0c070"))});
ii("olives",P=>{for(const[x,y]of[[5,8],[9,6],[10,11]]){P.blob(C("#4a5a1a"),x,y,2);P.set(x-1,y-1,C("#8a9a4a"))}line(P,[[7,3],[8,4],[9,3]],C("#6b5a45"))});
ii("lemon",P=>{for(let y=4;y<13;y++)for(let x=2;x<15;x++){const dx=(x-8)/6,dy=(y-8)/4;if(dx*dx+dy*dy<1)P.set(x,y,C("#f4dc3a"))}P.set(6,6,C("#fff6a0"));P.set(1,8,C("#d8b82a"));P.set(14,8,C("#d8b82a"))});
ii("grapes",P=>{for(let j=0;j<5;j++)for(let i=0;i<5-j;i++)P.blob(j&1?C("#6b2a7e"):C("#8a3a9e"),4+i*2+j,5+j*2,1);line(P,[[8,1],[8,2],[9,3]],C("#6b4a2a"));P.set(10,2,C("#4f8a34"))});
ii("seeds",P=>{for(let i=0;i<7;i++){const x=3+Math.floor(P.r()*10),y=4+Math.floor(P.r()*9);P.set(x,y,C("#8aa83a"));P.set(x+1,y,C("#6a882a"))}});
ii("beef",P=>{P.blob(C("#d0404a"),8,8,5);P.blob(C("#f08a90"),6,7,2);for(let x=4;x<12;x++)P.set(x,12,C("#f4e8d8"))});
ii("steak",P=>{P.blob(C("#7a3a1e"),8,8,5);for(let k=3;k<13;k+=3)diag(P,k,12,5,C("#3a1a0a"));P.set(8,8,C("#f0e0c8"));P.set(8,9,C("#f0e0c8"))});
ii("vespa",P=>{for(let y=5;y<11;y++)for(let x=4;x<13;x++)if(!(y<7&&x<8))P.set(x,y,C("#d8262b"));P.blob(C("#222"),4,12,2);P.blob(C("#222"),12,12,2);P.set(4,12,C("#888"));P.set(12,12,C("#888"));line(P,[[3,3],[3,4],[4,4],[4,5],[2,3]],C("#444"));for(let x=7;x<11;x++)P.set(x,4,C("#3a2a1a"))});
ii("firework",P=>{for(let y=5;y<14;y++)for(let x=6;x<10;x++)P.set(x,y,(y>>1)&1?C("#d8262b"):C("#f4f0e8"));for(let x=5;x<11;x++)P.set(x,5,C("#2f8f4e"));line(P,[[8,4],[8,3],[9,2]],C("#888"));P.set(10,1,C("#ffd040"))});
ii("crown",P=>{for(let y=8;y<14;y++)for(let x=2;x<14;x++)P.set(x,y,C("#f2c636"));for(const x of[2,5,8,11,13])for(let y=3;y<8;y++)if(y>=3+Math.abs(x-8)%3)P.set(x,y,C("#3f9a3a"));P.set(5,10,C("#d8262b"));P.set(10,10,C("#2a6ad8"));for(let x=2;x<14;x++)P.set(x,13,C("#b88a10"))});
ii("heart",P=>{for(let y=3;y<14;y++)for(let x=1;x<15;x++){const a=Math.hypot(x-5,y-6)<3.3,b=Math.hypot(x-10,y-6)<3.3,c=y>6&&Math.abs(x-7.5)<(14-y)*.95;if(a||b||c)P.set(x,y,(x+y)%3?C("#e8432a"):C("#ffb030"))}P.set(5,5,C("#fff0a0"))});
ii("pine",P=>{for(let y=3;y<14;y++)for(let x=2;x<14;x++){const d=Math.hypot(x-8,y-8);if(d<5.5&&d>2)P.set(x,y,d>4.6?C("#d8a020"):C("#f8e060"))}P.blob(C("#e8c840"),8,8,1)});
ii("feather",P=>{diag(P,3,13,10,C("#e8e8e8"));for(let k=0;k<8;k++){P.set(5+k,9-k,C("#b8bcc8"));P.set(4+k,10-k,C("#9aa0b0"));P.set(6+k,10-k,C("#c8ccd8"))}});
ii("powder",P=>{for(let y=7;y<14;y++)for(let x=3;x<14;x++)if(Math.abs(x-8)<(y-5)*.9)P.set(x,y,P.r()<.5?C("#5a5a5a"):C("#3a3a3a"))});
function buildTextures(){const names=Object.keys(TP);TNAMES.length=0;names.forEach((n,i)=>{TL[n]=i;TNAMES.push(n)});
  TEXDATA=new Uint8Array(16*16*4*names.length);names.forEach((n,i)=>{const P=painter(1000+i*77);P.fill([128,128,128],0);TP[n](P);
    if(n.startsWith("i_")){const d=P.d,o=new Uint8ClampedArray(d);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=(y*16+x)*4;if(d[k+3]>100)continue;let nb=-1;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>15||Y>15)continue;const j=(Y*16+X)*4;if(d[j+3]>100){nb=j;break}}
      if(nb>=0){o[k]=d[nb]*.28;o[k+1]=d[nb+1]*.28;o[k+2]=d[nb+2]*.28;o[k+3]=255}}P.d.set(o)}
    TEXDATA.set(P.d,i*1024)});
  for(let i=0;i<NB;i++){const b=BD[i];if(!b||!b.tex||b.draw!==0||b.shape!==0)continue;const t=Array.isArray(b.tex)?b.tex:[b.tex];for(const n of t){const o=TL[n]*1024;for(let k=3;k<1024;k+=4)TEXDATA[o+k]=255}}
  for(let i=0;i<NB;i++){const b=BD[i];if(!b.tex)continue;const t=Array.isArray(b.tex)?b.tex:[b.tex,b.tex,b.tex];b.tl=[TL[t[0]],TL[t[1]],TL[t[2]]]}}
const texOf=id=>id<256?BD[id].tl?BD[id].tl[2]:0:TL["i_"+IT_[id].icon];
for(let k=0;k<8;k++)tp("crack"+k,P=>{P.clear();const r=mulberry(99);for(let i=0;i<(k+1)*5;i++){let x=Math.floor(r()*16),y=Math.floor(r()*16);const l=2+Math.floor(r()*3);for(let j=0;j<l;j++){P.set(x,y,[30,24,20],200);if(r()<.5)x+=r()<.5?1:-1;else y+=r()<.5?1:-1}}});
// ---------- WebGL ----------
let gl=null,cv=null,progT,progS,progE,progL,TEX=null,ETEX=null,EBO=null;
const VS_T=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 t;layout(location=2)in vec4 l;
uniform mat4 vp;uniform float time;uniform vec3 cam;
out vec3 vt;out vec4 vl;out vec3 vw;
void main(){vec3 q=p;float f=floor(l.w*255.+.5);
 if(f==1.){q.x+=sin(time*1.7+p.z*.7+p.y)*.035;q.z+=cos(time*1.3+p.x*.6+p.y)*.035;}
 else if(f==2.){q.x+=sin(time*2.1+p.x*.9+p.z*.4)*.08;q.z+=cos(time*1.8+p.z*.8)*.06;}
 else if(f==4.){q.y+=sin(time*1.4+p.x*.8)*.035+cos(time*1.15+p.z*.7)*.035;}
 vt=t;if(f==5.||f==6.){vt.xy+=vec2(time*.03,time*.05);}if(f==3.||f==4.){vt.xy+=vec2(time*.04,time*.02);}
 vl=l;vw=q;gl_Position=vp*vec4(q,1.);}`;
const FS_T=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform sampler2DArray tex;uniform float day,fogd,alpha,under,time,flat_;uniform vec3 fogc,skyc,cam,sund;
in vec3 vt;in vec4 vl;in vec3 vw;out vec4 o;
void main(){vec4 c=texture(tex,vt);float f=floor(vl.w*255.+.5);
 if(alpha>.99&&c.a<.5)discard;
 float s=pow(.8,(1.-vl.x)*15.),b=pow(.86,(1.-vl.y)*15.);
 // warm sunlight on the sides that face it, cool violet on the rest, and slow cloud shadows
 vec3 N=normalize(cross(dFdx(vw),dFdy(vw)));float su=max(dot(N,sund),0.),cs=.5+.5*sin(vw.x*.035+time*.05+sin(vw.z*.028+time*.03)*2.2);
 vec3 sl=mix(vec3(.74,.78,1.04),vec3(1.16,1.05,.86),smoothstep(.12,.3,su)*mix(.55,1.,smoothstep(.25,.45,cs)));
 vec3 li=skyc*s*day*mix(vec3(1.),sl,smoothstep(.55,.95,s)*min(day*1.4,1.))+vec3(1.,.7,.38)*b*1.4;
 if(f==5.||f==6.)li=vec3(1.25);
 li=max(li,vec3(.03,.035,.05));li=min(li,vec3(1.35));
 if(flat_>.5)li=vec3(flat_-.5);
 vec3 col=c.rgb*li*vl.z;
 float a=1.;
 if(f==3.||f==4.){vec3 v=normalize(cam-vw);float fr=pow(1.-abs(v.y),3.);
   vec3 wn=normalize(vec3(sin(vw.x*1.3+time*1.1)*.06+sin(vw.x*3.1+vw.z*2.3+time*1.9)*.035,1.,cos(vw.z*1.5+time)*.06+sin(vw.z*3.7-vw.x*1.7+time*2.2)*.035));vec3 h=normalize(v+sund);float sp=smoothstep(.35,.6,pow(max(dot(h,wn),0.),160.))*day*s*1.3;col=mix(col,vec3(.08,.42,.5)*(.25+.75*day)*s,.35);
   col=mix(col,fogc*.9*s,fr*.6)+vec3(1.,.95,.85)*sp;a=mix(.6,.92,fr);}
 if(alpha<.99&&f!=3.&&f!=4.)a=c.a*alpha;
 float d=length(vw-cam);float fg=1.-exp(-pow(d/fogd,2.));
 col=mix(col,fogc,clamp(fg,0.,1.));
 o=vec4(col,a);}`;
const VS_S=`#version 300 es
layout(location=0)in vec2 p;out vec2 vp_;void main(){vp_=p;gl_Position=vec4(p,.9999,1.);}`;
const FS_S=`#version 300 es
precision highp float;
uniform vec3 fw,rt,up,sund,zen,hor,cam,sunc;uniform float th,asp,day,time,rain,under;
in vec2 vp_;out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=vn(p)*a;p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){vec3 d=normalize(fw+vp_.x*th*asp*rt+vp_.y*th*up);
 float h=d.y;vec3 col=mix(hor,zen,pow(clamp(h,0.,1.),.55));
 if(h<0.)col=mix(hor,vec3(.07,.2,.34)*(.25+.75*day),clamp(-h*5.,0.,1.));
 float sd=dot(d,sund);float low=1.-clamp(abs(sund.y)*2.5,0.,1.);
 col+=vec3(1.,.45,.15)*pow(max(sd,0.),6.)*low*.65*clamp(1.-h*1.6,0.,1.);
 col+=sunc*(smoothstep(.9985,.9992,sd)*3.+pow(max(sd,0.),300.)*1.2+pow(max(sd,0.),24.)*.18)*(1.-rain);
 float md=dot(d,-sund);col+=vec3(.85,.9,1.)*smoothstep(.9993,.9996,md)*(1.-day)*1.4+vec3(.3,.35,.5)*pow(max(md,0.),60.)*(1.-day)*.4;
 if(h>0.){vec2 sp=floor(d.xz/(h+.4)*420.);float st=h2(sp);if(st>.9975)col+=vec3(.9,.92,1.)*(1.-day)*(.6+.4*sin(time*3.+st*90.))*smoothstep(0.,.2,h)*(1.-rain);}
 if(h>.01){float t=(170.-cam.y)/h;vec2 cp=cam.xz+d.xz*t;float n=fb(cp*.0065+vec2(time*.004,time*.0015));
   float cc=smoothstep(.5-rain*.25,.78-rain*.2,n);float fade=clamp(1.-t/2600.,0.,1.);
   vec3 ccol=mix(vec3(.12,.13,.18),vec3(1.,.99,.96),day);ccol=mix(ccol,vec3(1.,.62,.4),low*.5*day+low*.2);ccol*=1.-rain*.45;
   col=mix(col,ccol*(.85+.15*n),cc*fade*.92);}
 if(under>.5)col=vec3(.05,.2,.38);
 o=vec4(col,1.);}`;
const VS_E=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 t;layout(location=2)in vec4 l;
uniform mat4 vp;out vec3 vt;out vec4 vl;out vec3 vw;
void main(){vt=t;vl=l;vw=p;gl_Position=vp*vec4(p,1.);}`;
const FS_E=`#version 300 es
precision highp float;precision highp sampler2DArray;
uniform sampler2DArray tex;uniform float day,fogd;uniform vec3 fogc,skyc,cam;
in vec3 vt;in vec4 vl;in vec3 vw;out vec4 o;
void main(){vec4 c=texture(tex,vt);if(c.a<.5)discard;
 float s=pow(.8,(1.-vl.x)*15.),b=pow(.86,(1.-vl.y)*15.);vec3 li=skyc*s*day+vec3(1.,.76,.48)*b*1.3;li=max(li,vec3(.05,.055,.08));
 vec3 col=c.rgb*li*vl.z;col=mix(col,vec3(1.,.15,.1),vl.w*.6);
 float d=length(vw-cam);col=mix(col,fogc,clamp(1.-exp(-pow(d/fogd,2.)),0.,1.));o=vec4(col,1.);}`;
const VS_L=`#version 300 es
layout(location=0)in vec3 p;uniform mat4 vp;void main(){gl_Position=vp*vec4(p,1.);}`;
const FS_L=`#version 300 es
precision mediump float;uniform vec4 col;out vec4 o;void main(){o=col;}`;
function mkProg(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return{p,u}}
function initGL(){cv=$("dcgl");gl=cv.getContext("webgl2",{antialias:true,alpha:false,preserveDrawingBuffer:false,powerPreference:"high-performance"});if(!gl)return false;
  progT=mkProg(VS_T,FS_T);progS=mkProg(VS_S,FS_S);progE=mkProg(VS_E,FS_E);progL=mkProg(VS_L,FS_L);
  // block texture array with mipmaps
  TEX=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,TEX);const n=TNAMES.length;gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,16,16,n,0,gl.RGBA,gl.UNSIGNED_BYTE,TEXDATA);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_NEAREST);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAX_LEVEL,4);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  
  ETEX=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,ETEX);gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RGBA8,64,64,ESK.n,0,gl.RGBA,gl.UNSIGNED_BYTE,ESK.data);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  const NQ=1<<17,ix=new Uint32Array(NQ*6);for(let q=0;q<NQ;q++){const v=q*4,o=q*6;ix[o]=v;ix[o+1]=v+1;ix[o+2]=v+2;ix[o+3]=v;ix[o+4]=v+2;ix[o+5]=v+3}
  EBO=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,EBO);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  SKYV=gl.createVertexArray();gl.bindVertexArray(SKYV);const sb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,sb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  LINV=gl.createVertexArray();gl.bindVertexArray(LINV);LINB=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,LINB);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
  for(const d of[DYN,ENT,VM,OCN])d.vao=mkVao(d.vbo=gl.createBuffer());
  OCN.n=0;const R=2600,y=SEA+.88;for(const[x0,z0,x1,z1]of[[-R,-R,WX+R,0],[-R,WZ,WX+R,WZ+R],[-R,0,0,WZ],[WX,0,WX+R,WZ]])for(const[x,z]of[[x0,z1],[x1,z1],[x1,z0],[x0,z0]])OCN.v(x,y,z,x/2,z/2,TL.water,255,0,255,4);
  gl.bindBuffer(gl.ARRAY_BUFFER,OCN.vbo);gl.bufferData(gl.ARRAY_BUFFER,OCN.u.subarray(0,OCN.n*28),gl.STATIC_DRAW);
  gl.bindVertexArray(null);return true}
let SKYV,LINV,LINB;
function mkVao(buf){const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,EBO);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,12);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,28,24);gl.bindVertexArray(null);return v}
// ---------- geometry builders ----------
function builder(){const B={ab:new ArrayBuffer(1<<16),n:0};B.f=new Float32Array(B.ab);B.u=new Uint8Array(B.ab);
  B.grow=k=>{if((B.n+k)*28<=B.ab.byteLength)return;let s=B.ab.byteLength*2;while((B.n+k)*28>s)s*=2;const nb=new ArrayBuffer(s);new Uint8Array(nb).set(B.u);B.ab=nb;B.f=new Float32Array(nb);B.u=new Uint8Array(nb)};
  B.v=(x,y,z,u,v,l,s,b,sh,fl)=>{const o=B.n*7,f=B.f;f[o]=x;f[o+1]=y;f[o+2]=z;f[o+3]=u;f[o+4]=v;f[o+5]=l;const ob=o*4+24,U=B.u;U[ob]=s;U[ob+1]=b;U[ob+2]=sh;U[ob+3]=fl;B.n++};return B}
const BO=builder(),BW=builder(),DYN=builder(),ENT=builder(),VM=builder(),OCN=builder();
const gB=(x,y,z)=>y<0?5:(x<0||z<0||x>=WX||z>=WZ||y>=WY)?0:W[(z*WX+x)*WY+y];
const gL=(x,y,z)=>(x<0||z<0||x>=WX||z>=WZ||y>=WY)?240:y<0?0:LT[(z*WX+x)*WY+y];
// faces: normal, corners (BL,BR,TR,TL), uv per corner
const FN=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const FC=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]];
const FUV=[[0,1],[1,1],[1,0],[0,0]],FSH=[.8,.8,1,.55,.9,.9],AOV=[.42,.62,.82,1];
// per face per corner: side offsets
const FSIDE=FC.map((cs,f)=>{const n=FN[f],a=n[0]?0:n[1]?1:2,t=[0,1,2].filter(k=>k!==a);return cs.map(c=>{const s1=[0,0,0],s2=[0,0,0];s1[t[0]]=c[t[0]]?1:-1;s2[t[1]]=c[t[1]]?1:-1;return[s1,s2]})});
function showFace(id,nb){if(OPQ[nb])return false;if(id===7)return nb!==7&&nb!==16;if(id===16)return nb!==16;if(CUT[id]===1&&id!==9&&id!==25&&id!==26&&id!==27)return nb!==id;return true}
function cube(B,x,y,z,id,d){const tl=d.tl,liq=d.shape===2;let top=1;if(liq&&gB(x,y+1,z)!==id)top=.88;
  for(let f=0;f<6;f++){const n=FN[f],nb=gB(x+n[0],y+n[1],z+n[2]);if(!showFace(id,nb))continue;
    const tex=f===2?tl[0]:f===3?tl[1]:tl[2],cs=FC[f],sd=FSIDE[f],ax=x+n[0],ay=y+n[1],az=z+n[2];const ao=[0,0,0,0],ls=[0,0,0,0],lb=[0,0,0,0];
    for(let c=0;c<4;c++){const[s1,s2]=sd[c];const o1=OPQ[gB(ax+s1[0],ay+s1[1],az+s1[2])],o2=OPQ[gB(ax+s2[0],ay+s2[1],az+s2[2])],oc=OPQ[gB(ax+s1[0]+s2[0],ay+s1[1]+s2[1],az+s1[2]+s2[2])];
      ao[c]=o1&&o2?0:3-o1-o2-oc;let l0=gL(ax,ay,az),S=l0>>4,Bk=l0&15,k=1;
      if(!o1){const q=gL(ax+s1[0],ay+s1[1],az+s1[2]);S+=q>>4;Bk+=q&15;k++}if(!o2){const q=gL(ax+s2[0],ay+s2[1],az+s2[2]);S+=q>>4;Bk+=q&15;k++}
      if(!oc&&!(o1&&o2)){const q=gL(ax+s1[0]+s2[0],ay+s1[1]+s2[1],az+s1[2]+s2[2]);S+=q>>4;Bk+=q&15;k++}ls[c]=S/k;lb[c]=Bk/k}
    const fl=id===7?(f===2&&top<1?4:3):id===16?6:d.wave===1?1:0,sh=FSH[f];
    const flip=ao[0]+ao[2]<ao[1]+ao[3];B.grow(4);
    for(let k=0;k<4;k++){const c=flip?(k+1)&3:k,p=cs[c];const py=p[1]?(liq?top:1):0;
      const uv=FUV[c];let v=uv[1];if(liq&&f!==2&&f!==3&&p[1])v=1-top;
      B.v(x+p[0],y+py,z+p[2],uv[0],v,tex,ls[c]*17,lb[c]*17,Math.min(255,AOV[ao[c]]*sh*255),fl)}}}
function cell(x,y,z){const l=gL(x,y,z);return[(l>>4)*17,(l&15)*17]}
function crossQ(B,x,y,z,tex,wave,lt){const[s,b]=lt||cell(x,y,z),o=.15,e=.85,sh=235;B.grow(16);
  const q=(ax,az,bx,bz)=>{for(const[p,u]of[[[ax,0,az],[0,1]],[[bx,0,bz],[1,1]],[[bx,1,bz],[1,0]],[[ax,1,az],[0,0]]])B.v(x+p[0],y+p[1],z+p[2],u[0],u[1],tex,s,b,sh,p[1]&&wave?2:0)};
  q(o,o,e,e);q(e,e,o,o);q(o,e,e,o);q(e,o,o,e)}
// generic box with uv from bounds; tx=[top,bottom,side]
function box(B,x0,y0,z0,x1,y1,z1,tx,s,b,shm=1,fl=0){B.grow(24);
  for(let f=0;f<6;f++){const cs=FC[f],tex=f===2?tx[0]:f===3?tx[1]:tx[2],sh=Math.min(255,FSH[f]*255*shm);
    for(let c=0;c<4;c++){const p=cs[c],X=p[0]?x1:x0,Y=p[1]?y1:y0,Z=p[2]?z1:z0;let u,v;
      if(f<2){u=Z-Math.floor(z0);v=1-(Y-Math.floor(y0));if(f===0)u=1-u}else if(f<4){u=X-Math.floor(x0);v=Z-Math.floor(z0)}else{u=X-Math.floor(x0);v=1-(Y-Math.floor(y0));if(f===5)u=1-u}
      B.v(X,Y,Z,u,v,tex,s,b,sh,fl)}}}
function special(B,x,y,z,id,d){const[s,b]=cell(x,y,z),tl=d.tl;
  if(d.shape===3){box(B,x+7/16,y,z+7/16,x+9/16,y+10/16,z+9/16,[TL.torch,TL.torch,TL.torch],s,Math.max(b,200),1.1);return}
  if(d.shape===4){box(B,x,y,z,x+1,y+9/16,z+1,tl,s,b);return}
  if(d.shape===5){const open=id===40||id===60,T=[TL.dark_planks,TL.dark_planks,tl[2]],th=3/16;
    const wx=OPQ[gB(x-1,y,z)]||OPQ[gB(x+1,y,z)]||SOL[gB(x-1,y,z)]||SOL[gB(x+1,y,z)];
    if(wx){if(!open)box(B,x,y,z+6.5/16,x+1,y+1,z+9.5/16,T,s,b);else{const hx=SOL[gB(x-1,y,z)]?x:x+1-th;box(B,hx,y,z,hx+th,y+1,z+1,T,s,b)}}
    else{if(!open)box(B,x+6.5/16,y,z,x+9.5/16,y+1,z+1,T,s,b);else{const hz=SOL[gB(x,y,z-1)]?z:z+1-th;box(B,x,y,hz,x+1,y+1,hz+th,T,s,b)}}return}}
// ---------- sections ----------
const SEC=[];let dirtyN=0;
function secAt(sx,sy,sz){return SEC[(sz*NSY+sy)*NSX+sx]}
function initSections(){SEC.length=0;for(let sz=0;sz<NSZ;sz++)for(let sy=0;sy<NSY;sy++)for(let sx=0;sx<NSX;sx++)SEC.push({sx,sy,sz,n:0,wn:0,vao:null,buf:null,wvao:null,wbuf:null,dirty:1});dirtyN=SEC.length}
function markDirty(x,y,z){const sx=x>>4,sy=y>>4,sz=z>>4;const m=(a,b,c)=>{if(a<0||b<0||c<0||a>=NSX||b>=NSY||c>=NSZ)return;const s=secAt(a,b,c);if(!s.dirty){s.dirty=1;dirtyN++}};
  m(sx,sy,sz);const lx=x&15,ly=y&15,lz=z&15;if(lx===0)m(sx-1,sy,sz);if(lx===15)m(sx+1,sy,sz);if(ly===0)m(sx,sy-1,sz);if(ly===15)m(sx,sy+1,sz);if(lz===0)m(sx,sy,sz-1);if(lz===15)m(sx,sy,sz+1)}
function meshSec(s){BO.n=0;BW.n=0;const x0=s.sx*16,y0=s.sy*16,z0=s.sz*16,fx=s.fx=[];
  for(let z=z0;z<z0+16;z++)for(let x=x0;x<x0+16;x++){const o=(z*WX+x)*WY;for(let y=y0;y<y0+16;y++){const id=W[o+y];if(!id)continue;const d=BD[id];if(!d||!d.tl)continue;if(id===32||id===35||(id===16&&W[o+y+1]===0))fx.push(x,y,z,id);
    if(d.shape===0||d.shape===2)cube(id===7?BW:BO,x,y,z,id,d);else if(d.shape===1)crossQ(BO,x,y,z,d.tl[0],d.wave===2);else special(BO,x,y,z,id,d)}}
  const up=(B,k)=>{if(!B.n){if(s[k+"n"]!==undefined)s[k+"n"]=0;return}if(!s[k+"vao"]){s[k+"buf"]=gl.createBuffer();s[k+"vao"]=mkVao(s[k+"buf"])}gl.bindBuffer(gl.ARRAY_BUFFER,s[k+"buf"]);gl.bufferData(gl.ARRAY_BUFFER,B.u.subarray(0,B.n*28),gl.STATIC_DRAW);s[k+"n"]=B.n/4*6};
  up(BO,"");up(BW,"w");if(!BO.n)s.n=0;if(!BW.n)s.wn=0;if(s.dirty){s.dirty=0;dirtyN--}}
let unT=0;function unload(px,pz,far){for(const s of SEC){if(!s.vao&&!s.wvao)continue;const dx=s.sx*16+8-px,dz=s.sz*16+8-pz;if(dx*dx+dz*dz<far*far)continue;
  for(const k of["","w"]){if(s[k+"vao"]){gl.deleteVertexArray(s[k+"vao"]);gl.deleteBuffer(s[k+"buf"]);s[k+"vao"]=null;s[k+"buf"]=null}}s.n=s.wn=0;if(!s.dirty){s.dirty=1;dirtyN++}}}
let meshR=200;function remesh(budget,px,py,pz,force){if(!dirtyN)return;const L=[],mr=meshR*meshR;for(const s of SEC)if(s.dirty){const dx=s.sx*16+8-px,dy=s.sy*16+8-py,dz=s.sz*16+8-pz;if(dx*dx+dz*dz>mr)continue;s.dd=dx*dx+dy*dy*.5+dz*dz;L.push(s)}
  L.sort((a,b)=>a.dd-b.dd);const t0=performance.now();for(const s of L){if(!(force&&s.dd<force)&&performance.now()-t0>budget)break;meshSec(s)}}
// ---------- matrices ----------
function persp(f,a,n,fa){const t=1/Math.tan(f/2),m=new Float32Array(16);m[0]=t/a;m[5]=t;m[10]=(fa+n)/(n-fa);m[11]=-1;m[14]=2*fa*n/(n-fa);return m}
function mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
function view(e,f,r,u){const m=new Float32Array(16);m[0]=r[0];m[4]=r[1];m[8]=r[2];m[1]=u[0];m[5]=u[1];m[9]=u[2];m[2]=-f[0];m[6]=-f[1];m[10]=-f[2];
  m[12]=-(r[0]*e[0]+r[1]*e[1]+r[2]*e[2]);m[13]=-(u[0]*e[0]+u[1]*e[1]+u[2]*e[2]);m[14]=f[0]*e[0]+f[1]*e[1]+f[2]*e[2];m[15]=1;return m}
const camBasis=(yaw,pit)=>{const f=[-Math.sin(yaw)*Math.cos(pit),Math.sin(pit),-Math.cos(yaw)*Math.cos(pit)],r=[Math.cos(yaw),0,-Math.sin(yaw)],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];return{f,r,u}};
for(const[n,c]of[["spark_r","#ff4a3a"],["spark_g","#3aff6a"],["spark_b","#4a9aff"],["spark_y","#ffe04a"],["spark_w","#ffffff"],["spark_o","#ff9a2a"],["smoke","#5a5a5a"],["rain","#9ab8e0"],["snowf","#ffffff"]])
  tp(n,P=>{P.clear();const col=hex(c);if(n==="rain"){for(let y=0;y<16;y++)P.set(8,y,col,180);return}for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-7.5,y-7.5);if(d<7)P.set(x,y,d<3.5?[255,255,255].map((v,i)=>n==="smoke"||n==="snowf"?col[i]:(v+col[i])/2):col,255)}});
// ---------- entity skins (64px) ----------
const ESK={n:0,data:null,L:{}};
function buildSkins(imgs){const list=[];const sk=(name,f)=>list.push([name,f]);
  const px=(g,c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x*4,y*4,w*4,h*4)};
  const noise=(g,c,v,r)=>{const[R,G_,B]=hex(c);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const k=(r()-.5)*v*2;px(g,`rgb(${R+k|0},${G_+k|0},${B+k|0})`,x,y)}};
  const photo=(img,sx,sy,sw)=>g=>{if(img)g.drawImage(img,sx,sy,sw,sw,0,0,64,64);else noise(g,"#e0b090",10,mulberry(1))};
  sk("dueck",photo(imgs.dueck,48,30,110));sk("pet",photo(imgs.pet,0,0,64));sk("cowf",photo(imgs.cow,0,0,64));sk("zomf",g=>{photo(imgs.zom,0,0,64)(g);g.globalCompositeOperation="multiply";g.fillStyle="rgba(120,200,110,.85)";g.fillRect(0,0,64,64);g.globalCompositeOperation="source-over";
    g.fillStyle="rgba(40,60,30,.35)";for(let i=0;i<9;i++)g.fillRect((i*23)%60,(i*37)%60,4,4)});
  sk("skin",(g,r)=>noise(g,"#e8b48e",6,r));sk("hair",(g,r)=>{noise(g,"#5a3a22",10,r)});
  sk("hairside",(g,r)=>{noise(g,"#e8b48e",6,r);for(let x=0;x<16;x++)for(let y=0;y<5+(x%3);y++)px(g,"#5a3a22",x,y)});
  sk("shirt",(g,r)=>{noise(g,"#c8262e",8,r);for(let x=0;x<16;x++)px(g,"#f4f0e8",x,0)});sk("pants",(g,r)=>noise(g,"#2a3a5a",8,r));
  sk("chef",(g,r)=>{noise(g,"#f6f4ee",5,r);for(let y=3;y<16;y+=4)px(g,"#c8c4bc",7,y)});sk("apron",(g,r)=>{noise(g,"#f6f4ee",5,r);for(let x=3;x<13;x++)for(let y=4;y<16;y++)px(g,(x+y)%4<2?"#d8262b":"#f4f0ea",x,y)});
  sk("hat",(g,r)=>{noise(g,"#ffffff",4,r);for(let x=0;x<16;x++)px(g,"#e0ddd6",x,12+(x%3?0:1))});
  sk("zskin",(g,r)=>noise(g,"#6aa25a",10,r));sk("zshirt",(g,r)=>{noise(g,"#2f8a8a",10,r);for(let i=0;i<10;i++)px(g,"#6aa25a",Math.floor(r()*16),Math.floor(r()*16))});sk("zpants",(g,r)=>{noise(g,"#3a3a8a",10,r);for(let x=0;x<16;x++)if(r()<.5)px(g,"#6aa25a",x,15)});
  sk("cowhide",(g,r)=>{noise(g,"#f4f2ec",6,r);for(let i=0;i<5;i++){const x=Math.floor(r()*14),y=Math.floor(r()*14);px(g,"#2a2420",x,y,3,2);px(g,"#2a2420",x+1,y+2,2,1)}});
  sk("cowleg",(g,r)=>{noise(g,"#f4f2ec",6,r);for(let x=0;x<16;x++)for(let y=12;y<16;y++)px(g,"#3a2a20",x,y)});sk("horn",(g,r)=>noise(g,"#e8e0c8",6,r));sk("nose",(g,r)=>{noise(g,"#e8a0a0",6,r);px(g,"#5a2a2a",4,6,2,3);px(g,"#5a2a2a",10,6,2,3)});
  sk("petbody",(g,r)=>{for(let y=0;y<16;y++){const c=Math.floor(y/4)%2?"#2f8f4e":"#d8262b";for(let x=0;x<16;x++){const k=(r()-.5)*16;const[R,G_,B]=hex(c);px(g,`rgb(${R+k|0},${G_+k|0},${B+k|0})`,x,y)}}for(let x=0;x<16;x++){px(g,"#f2c636",x,0);px(g,"#f2c636",x,15)}});
  sk("petleg",(g,r)=>noise(g,"#2a2a2a",8,r));sk("fuse",(g,r)=>{noise(g,"#6a5a4a",8,r);px(g,"#ffd040",6,0,4,3);px(g,"#ff7a1a",7,1,2,2)});
  sk("pine",(g,r)=>{noise(g,"#e8b828",10,r);for(let y=0;y<16;y+=3)for(let x=(y%2)*2;x<16;x+=4){px(g,"#a8781a",x,y);px(g,"#fff08a",x+1,y+1)}});
  sk("pineface",(g,r)=>{ESKF.pine(g,r);px(g,"#1a1a1a",3,5,3,2);px(g,"#1a1a1a",10,5,3,2);px(g,"#ff2020",4,5);px(g,"#ff2020",11,5);px(g,"#1a1a1a",2,3,4,1);px(g,"#1a1a1a",10,3,4,1);px(g,"#3a0a0a",5,10,6,2);px(g,"#ffffff",5,10,1,1);px(g,"#ffffff",10,10,1,1)});
  sk("crown",(g,r)=>{noise(g,"#3f9a3a",14,r);for(let x=0;x<16;x+=3)for(let y=0;y<6;y++)px(g,"#2f7a2a",x,y)});
  sk("gold",(g,r)=>{noise(g,"#f2c636",8,r);for(let x=0;x<16;x+=4)px(g,"#d8262b",x+1,8,2,2);for(let x=0;x<16;x++)px(g,"#fff09a",x,0)});
  sk("pigeon",(g,r)=>{noise(g,"#8a8e9a",10,r);for(let x=0;x<16;x++)px(g,"#6a6e7a",x,12+(x%2))});sk("pighead",(g,r)=>{noise(g,"#6a6e7a",8,r);for(let x=0;x<16;x++)px(g,"#4a9a7a",x,12,1,4);px(g,"#ff8a1a",3,6,2,2);px(g,"#ff8a1a",11,6,2,2);px(g,"#111",4,6);px(g,"#111",12,6)});
  sk("beak",(g,r)=>noise(g,"#e8a040",8,r));
  sk("stone",(g,r)=>{noise(g,"#7a7470",14,r);for(let i=0;i<8;i++)px(g,"#5a5450",Math.floor(r()*16),Math.floor(r()*16),2,1)});
  sk("golemface",(g,r)=>{ESKF.stone(g,r);for(let y=8;y<15;y++)for(let x=2;x<14;x++){const dx=(x-7.5)/6,dy=(y-14.5)/6.5;if(dx*dx+dy*dy<1)px(g,y>11?"#ff9a2a":"#c8401a",x,y)}px(g,"#ffdd40",3,4,3,2);px(g,"#ffdd40",10,4,3,2);px(g,"#fff6c0",4,4);px(g,"#fff6c0",11,4)});
  sk("pizza",(g,r)=>{noise(g,"#e8432a",10,r);for(let i=0;i<9;i++)px(g,"#fff6dc",Math.floor(r()*15),Math.floor(r()*15),2,2);for(let x=0;x<16;x++){px(g,"#c98a3a",x,0);px(g,"#c98a3a",x,15)}});
  sk("vred",(g,r)=>{noise(g,"#d8262b",5,r);for(let x=0;x<16;x++)px(g,"#f05a5a",x,1)});sk("tire",(g,r)=>{noise(g,"#1e1e1e",6,r);px(g,"#aaaaaa",6,6,4,4)});sk("chrome",(g,r)=>noise(g,"#d8dce0",8,r));sk("seat",(g,r)=>noise(g,"#5a3a22",8,r));
  sk("lamp",(g,r)=>{noise(g,"#d8dce0",6,r);px(g,"#fff6c0",4,4,8,8)});
  const ESKF={};for(const[n,f]of list)ESKF[n]=f;
  const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");ESK.n=list.length;ESK.data=new Uint8Array(64*64*4*list.length);
  list.forEach(([n,f],i)=>{g.clearRect(0,0,64,64);g.imageSmoothingEnabled=true;f(g,mulberry(500+i*13));ESK.data.set(g.getImageData(0,0,64,64).data,i*16384);ESK.L[n]=i})}
// ---------- models: parts [px,py,pz, w,h,d, skins{t,b,s,f,k}, anim] (in 1/16 block, pivot at top for limbs) ----------
const S6=(t,b,s,f,k)=>({t,b:b||t,s:s||t,f:f||s||t,k:k||s||t});
const MOD={
  zombie:{w:.3,h:1.9,parts:[[0,24,0,8,8,8,S6("hair","skin","hairside","zomf","hair"),"head"],[0,24,0,8,12,4,S6("zshirt"),"body"],[-6,22,0,4,12,4,S6("zskin","zskin","zshirt"),"armZL"],[6,22,0,4,12,4,S6("zskin","zskin","zshirt"),"armZR"],[-2,12,0,4,12,4,S6("zpants"),"legL"],[2,12,0,4,12,4,S6("zpants"),"legR"]]},
  vill:{w:.3,h:1.9,parts:[[0,24,0,8,8,8,S6("hair","skin","hairside","dueck","hair"),"head"],[0,32,0,7,5,7,S6("hat"),"hat"],[0,24,0,8,12,4,S6("chef","chef","chef","apron","chef"),"body"],[-6,24,0,4,12,4,S6("chef","skin","chef"),"armL"],[6,24,0,4,12,4,S6("chef","skin","chef"),"armR"],[-2,12,0,4,12,4,S6("pants"),"legL"],[2,12,0,4,12,4,S6("pants"),"legR"]]},
  player:{w:.3,h:1.8,parts:[[0,24,0,8,8,8,S6("hair","skin","hairside","dueck","hair"),"head"],[0,24,0,8,12,4,S6("shirt"),"body"],[-6,24,0,4,12,4,S6("shirt","skin","shirt"),"armL"],[6,24,0,4,12,4,S6("shirt","skin","shirt"),"armR"],[-2,12,0,4,12,4,S6("pants"),"legL"],[2,12,0,4,12,4,S6("pants"),"legR"]]},
  cow:{w:.45,h:1.6,parts:[[0,16,-11,8,8,7,S6("cowhide","cowhide","cowhide","cowf","cowhide"),"head"],[-5,23,-12,2,3,2,S6("horn"),"head"],[5,23,-12,2,3,2,S6("horn"),"head"],[0,22,1,12,10,18,S6("cowhide"),"body"],[-4,12,-6,4,12,4,S6("cowleg"),"legL"],[4,12,-6,4,12,4,S6("cowleg"),"legR"],[-4,12,8,4,12,4,S6("cowleg"),"legR"],[4,12,8,4,12,4,S6("cowleg"),"legL"]]},
  pet:{w:.32,h:2,parts:[[0,20,0,8,8,8,S6("fuse","petbody","petbody","pet","petbody"),"head"],[0,28,0,2,4,2,S6("fuse"),"fuse"],[0,20,0,10,14,10,S6("petbody"),"body"],[-3,6,-3,4,6,4,S6("petleg"),"legL"],[3,6,-3,4,6,4,S6("petleg"),"legR"],[-3,6,3,4,6,4,S6("petleg"),"legR"],[3,6,3,4,6,4,S6("petleg"),"legL"]]},
  pineapple:{w:.38,h:1.3,parts:[[0,16,0,11,13,11,S6("pine","pine","pine","pineface","pine"),"body"],[0,21,0,7,6,7,S6("crown"),"crown"],[-3,3,0,3,3,3,S6("petleg"),"legL"],[3,3,0,3,3,3,S6("petleg"),"legR"]]},
  pigeon:{w:.2,h:.5,parts:[[0,9,-4,4,4,4,S6("pighead","pighead","pighead","pighead","pighead"),"head"],[0,8.5,-6.5,1.5,1.5,2,S6("beak"),"head"],[0,7,1,5,5,8,S6("pigeon"),"body"],[-3,6,1,1,4,7,S6("pigeon"),"wingL"],[3,6,1,1,4,7,S6("pigeon"),"wingR"]]},
  golem:{w:.8,h:4,parts:[[0,26,0,10,10,10,S6("stone","stone","stone","golemface","stone"),"head"],[0,26,0,16,14,9,S6("stone","stone","stone","pizza","stone"),"body"],[-11,26,0,6,18,6,S6("stone"),"armL"],[11,26,0,6,18,6,S6("stone"),"armR"],[-4,12,0,6,12,6,S6("stone"),"legL"],[4,12,0,6,12,6,S6("stone"),"legR"]]},
  vespa:{w:.45,h:1.1,parts:[[0,7,4,8,7,10,S6("vred"),"none"],[0,11,5,6,2,7,S6("seat"),"none"],[0,9,-6,5,9,3,S6("vred"),"none"],[0,18,-7,10,1.5,1.5,S6("chrome"),"none"],[0,13.5,-7.5,2,9,2,S6("chrome"),"none"],[0,15,-8.7,3,3,1,S6("lamp"),"none"],[0,3,-8,2,6,6,S6("tire"),"none"],[0,3,8,2,6,6,S6("tire"),"none"],[0,4.5,-1,6,2,7,S6("vred"),"none"]]}};
MOD.king={w:1.1,h:4.2,sc:3.2,parts:MOD.pineapple.parts.concat([[0,20,0,8,3,8,S6("gold"),"crown"]])};
MOD.golem.sc=1.7;
// ---------- game state ----------
const P={x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pit:0,onG:false,hp:20,food:20,air:10,inW:false,eyeW:false,fallY:0,sneak:false,sprint:false,hurt:0,ride:null,speedT:0,swing:0,bob:0,dead:false,spawn:null,third:false,invul:0};
let INV=[],SEL=0,MOBS=[],ITEMS=[],PART=[],PROJ=[],VESPAS=[],CHESTS={},ED=new Map(),ST={},Q_=0,TOD=.04,DAYN=0,RAIN=0,RAINT=200,T=0,BOSS=null,msgs=[];
const keys={};let mouseL=false,mouseR=false,locked=false,ui=null,mine=null,useCD=0,lastHit=0;
const PW=.3,PH=1.8,EYE=1.62;
// ---------- block edits ----------
function setB(x,y,z,id,silent){if(!inW(x,y,z))return;const i=idx(x,y,z),old=W[i];if(old===id)return;W[i]=id;ED.set(i,id);
  const lc=OPQ[old]!==OPQ[id]||EMI[old]!==EMI[id]||SKY[old]!==SKY[id];if(lc)relight(x,z);markDirty(x,y,z);
  if(!silent){const up=W[idx(x,y+1,z)];if(id===0&&y+1<WY){const ud=BD[up];if(ud&&(ud.shape===1||ud.shape===3)&&up!==31)breakAt(x,y+1,z,true);if(ud&&ud.fall)fallCol(x,y+1,z)}
    if(old===37&&id!==37){const k=String(i);if(CHESTS[k]){for(const s of CHESTS[k])if(s)dropItem(x+.5,y+.5,z+.5,s.id,s.c,s.d);delete CHESTS[k]}}}}
function fallCol(x,y,z){let yy=y;while(yy<WY&&BD[W[idx(x,yy,z)]].fall){let t=yy;while(t>1){const q=W[idx(x,t-1,z)];if(q===0||q===7||q===28)t--;else break}if(t===yy)break;const id=W[idx(x,yy,z)];setB(x,yy,z,0,true);setB(x,t,z,id,true);yy++}}
// ---------- inventory ----------
function addItem(id,c,d){const ms=maxStack(id);for(let i=0;i<36&&c>0;i++){const s=INV[i];if(s&&s.id===id&&s.c<ms&&ms>1){const k=Math.min(c,ms-s.c);s.c+=k;c-=k}}
  for(let i=0;i<36&&c>0;i++)if(!INV[i]){const k=Math.min(c,ms);INV[i]={id,c:k,d:d!=null?d:IT_[id]&&IT_[id].dur?IT_[id].dur:0};c-=k}return c}
const countOf=id=>INV.reduce((a,s)=>a+(s&&s.id===id?s.c:0),0);
function takeItem(id,c){for(let i=35;i>=0&&c>0;i--){const s=INV[i];if(s&&s.id===id){const k=Math.min(c,s.c);s.c-=k;c-=k;if(!s.c)INV[i]=null}}}
const held=()=>INV[SEL];
function giveOrDrop(id,c,d){const left=addItem(id,c,d);if(left>0)dropItem(P.x,P.y+1,P.z,id,left,d);hudDirty=1}
function dropItem(x,y,z,id,c,d){if(id<=0||c<=0)return;ITEMS.push({x,y,z,vx:(Math.random()-.5)*3,vy:3.5,vz:(Math.random()-.5)*3,id,c,d:d||0,age:0})}
// ---------- collision ----------
function solidAt(x,y,z){const id=gB(x,y,z);return SOL[id]===1}
function boxHit(x0,y0,z0,x1,y1,z1){for(let x=Math.floor(x0);x<=Math.floor(x1);x++)for(let y=Math.floor(y0);y<=Math.floor(y1);y++)for(let z=Math.floor(z0);z<=Math.floor(z1);z++)if(solidAt(x,y,z))return true;return false}
const eHit=(e,w,h)=>boxHit(e.x-w,e.y,e.z-w,e.x+w,e.y+h-.001,e.z+w);
function moveE(e,dt,w,h,step){e.onG=false;let hitX=false,hitZ=false;
  for(const ax of["y","x","z"]){let d=e["v"+ax]*dt;const n=Math.ceil(Math.abs(d)/.3);if(!n)continue;const sd=d/n;
    for(let i=0;i<n;i++){e[ax]+=sd;if(eHit(e,w,h)){
      if(step&&ax!=="y"&&e.onG2){e.y+=1.01;if(!eHit(e,w,h)){e.stepped=1;continue}e.y-=1.01}
      if(ax==="y"){if(sd<0){e.y=Math.floor(e.y)+1;e.onG=true}else e.y=Math.floor(e.y+h)-h-.001;e.vy=0}
      else if(ax==="x"){e.x=sd>0?Math.floor(e.x+w)-w-.001:Math.floor(e.x-w)+1+w+.001;e.vx=0;hitX=true}
      else{e.z=sd>0?Math.floor(e.z+w)-w-.001:Math.floor(e.z-w)+1+w+.001;e.vz=0;hitZ=true}break}}}
  e.onG2=e.onG;e.x=cl(e.x,.5,WX-.5);e.z=cl(e.z,.5,WZ-.5);return hitX||hitZ}
// ---------- raycast ----------
function ray(ox,oy,oz,dx,dy,dz,max){let x=Math.floor(ox),y=Math.floor(oy),z=Math.floor(oz);const sx=Math.sign(dx),sy=Math.sign(dy),sz=Math.sign(dz);
  const tdx=Math.abs(1/dx),tdy=Math.abs(1/dy),tdz=Math.abs(1/dz);let tx=dx>0?(x+1-ox)*tdx:(ox-x)*tdx,ty=dy>0?(y+1-oy)*tdy:(oy-y)*tdy,tz=dz>0?(z+1-oz)*tdz:(oz-z)*tdz;let nx=0,ny=0,nz=0,t=0;
  for(let i=0;i<64;i++){const id=gB(x,y,z);if(id&&id!==7&&id!==16)return{x,y,z,nx,ny,nz,id,t};
    if(tx<ty&&tx<tz){x+=sx;t=tx;tx+=tdx;nx=-sx;ny=0;nz=0}else if(ty<tz){y+=sy;t=ty;ty+=tdy;nx=0;ny=-sy;nz=0}else{z+=sz;t=tz;tz+=tdz;nx=0;ny=0;nz=-sz}if(t>max)return null}return null}
function rayMob(ox,oy,oz,dx,dy,dz,max){let best=null,bt=max;for(const m of MOBS.concat(VESPAS)){const M=MOD[m.t],sc=M.sc||1,w=M.w*(m.t==="king"?1:1)+.1,h=M.h;
  const x0=m.x-w,x1=m.x+w,y0=m.y,y1=m.y+h,z0=m.z-w,z1=m.z+w;let tmin=0,tmax=bt;
  for(const[o,d,a,b]of[[ox,dx,x0,x1],[oy,dy,y0,y1],[oz,dz,z0,z1]]){if(Math.abs(d)<1e-9){if(o<a||o>b){tmin=1e9;break}continue}let t1=(a-o)/d,t2=(b-o)/d;if(t1>t2)[t1,t2]=[t2,t1];tmin=Math.max(tmin,t1);tmax=Math.min(tmax,t2);if(tmin>tmax)break}
  if(tmin<=tmax&&tmin<bt){bt=tmin;best=m}}return best?{m:best,t:bt}:null}
// ---------- sound ----------
const snd={dig(id){const d=BD[id]||BD[3];const f=d.tool===3?500:d.tool===2?320:d.tool===1?900:1400;SFX.hiss(.08,f,1.2,.05)},
  brk(id){const d=BD[id]||BD[3];const f=d.tool===3?420:d.tool===2?260:900;SFX.hiss(.18,f,.8,.09);SFX.tone(f/4,.08,"triangle",.04)},
  place(){SFX.hiss(.07,600,1,.07);SFX.tone(180,.06,"triangle",.05)},pop(){SFX.tone(700,.06,"sine",.05,0,1300)},
  hurt(){SFX.tone(260,.18,"sawtooth",.06,0,120)},hit(){SFX.hiss(.06,1800,1,.07);SFX.tone(160,.08,"square",.04,0,90)},
  step(){SFX.hiss(.05,P.inW?300:400+Math.random()*200,1.4,.025)},eat(){for(let i=0;i<3;i++)SFX.hiss(.05,900,2,.05,i*.09)},
  boom(){SFX.hiss(.9,180,.5,.25,0,"lowpass",.01);SFX.tone(70,.6,"sine",.16,0,30)},fuse(){SFX.hiss(.4,3200,.6,.05)},
  fire(){SFX.tone(400,.4,"sine",.05,0,1800);SFX.hiss(.3,2400,.8,.04)},
  pew(){const c=[523,659,784,1046];c.forEach((f,i)=>SFX.tone(f,.12,"triangle",.05,i*.05))},
  roar(){SFX.tone(90,.9,"sawtooth",.1,0,50);SFX.hiss(.8,300,.8,.08)},vroom(){SFX.tone(70,.25,"sawtooth",.03,0,110)},
  moo(){SFX.tone(180,.6,"sawtooth",.05,0,130)},coo(){SFX.tone(600,.12,"sine",.04,0,420);SFX.tone(560,.12,"sine",.04,.15,400)},
  groan(){SFX.tone(110,.7,"sawtooth",.05,0,80)},boing(){SFX.tone(220,.18,"sine",.06,0,520)}};
// ---------- messages ----------
function say(s,t=3.5){msgs.push({s,t});if(msgs.length>4)msgs.shift()}
// ---------- mining & building ----------
function breakTime(id){const d=BD[id];if(d.hard<0)return Infinity;if(d.hard===0||P.creative)return 0;const h=held(),it=h&&IT_[h.id],tk=it&&it.tool;let t=d.hard*1.5;
  if(tk&&tk===d.tool)t/=TSPD[it.tier-1];if(d.tier&&(!tk||tk!==1||it.tier<d.tier)&&d.tool===1)t*=3.3;return t}
function canDrop(id){const d=BD[id];if(!d.tier||d.tool!==1)return true;const h=held(),it=h&&IT_[h.id];return!!(it&&it.tool===1&&it.tier>=d.tier)}
function wearTool(n=1){const h=held();if(P.creative||!h||!IT_[h.id]||!IT_[h.id].dur)return;h.d-=n;if(h.d<=0){INV[SEL]=null;say(L("Your tool broke!","Il tuo attrezzo si è rotto!"));SFX.tone(300,.2,"square",.06,0,90)}hudDirty=1}
function dropsOf(id){const r=Math.random();switch(BD[id].drop){
  case-9:return r<.08?[[58,1]]:r<.2?[[287,1]]:[];case-25:return r<.18?[[288,1]]:r<.24?[[58,1]]:[];case-26:case-27:return r<.06?[[256,1]]:[];
  case-28:return r<.14?[[290,1]]:[];case-31:return[[289,1+(r<.5?1:0)]];case-41:return[[283,3]];case-52:case-53:case-54:return[[290,1]];case-55:return[[281,1+(r<.5?1:0)],[290,1+(r<.6?1:0)]];
  default:return BD[id].drop?[[BD[id].drop,1]]:[]}}
function breakAt(x,y,z,quiet){const id=gB(x,y,z);if(!id||id===5)return;const ok=canDrop(id);
  if(id===39||id===40)setB(x,y+1,z,0,true);if(id===59||id===60)setB(x,y-1,z,0,true);
  setB(x,y,z,0);if(ok&&!P.creative)for(const[d,c]of dropsOf(id))dropItem(x+.5,y+.4,z+.5,d,c);
  for(let i=0;i<(quiet?5:14);i++)PART.push({x:x+.5+(Math.random()-.5)*.8,y:y+.5+(Math.random()-.5)*.8,z:z+.5+(Math.random()-.5)*.8,vx:(Math.random()-.5)*4,vy:Math.random()*4,vz:(Math.random()-.5)*4,life:.5+Math.random()*.5,tex:BD[id].tl?BD[id].tl[2]:0,u:Math.random()*.75,v:Math.random()*.75,sz:.12,g:16});
  if(!quiet){snd.brk(id);ST.mined[id]=(ST.mined[id]||0)+1;if(id===15&&!P.creative){const p=payOf(120,15);earn(p);dcS().earned+=p;say("⛏ "+L("Dueck Ore! +","Minerale di Dueck! +")+fmt(p)+" Duecks")}}}
function tryPlace(t){const h=held();if(!h)return false;let id=h.id;const it=IT_[id];if(it&&it.plant)id=it.plant;if(id>=256)return false;
  const x=t.x+t.nx,y=t.y+t.ny,z=t.z+t.nz,cur=gB(x,y,z);if(!inW(x,y,z)||!(cur===0||cur===7||cur===28))return false;const d=BD[id];
  const below=gB(x,y-1,z);
  if(d.shape===1){if(id>=52&&id<=56){if(below!==57)return say(L("Plant it on farmland (use a shovel on dirt).","Piantalo nel campo arato (usa una pala sulla terra).")),false}else if(![1,2,57,6].includes(below))return false}
  if(d.shape===3&&!OPQ[below])return false;
  if(id===39){if(gB(x,y+1,z)!==0)return false}
  if(SOL[id]){const bx=x,by=y,bz=z;if(P.x+PW>bx&&P.x-PW<bx+1&&P.z+PW>bz&&P.z-PW<bz+1&&P.y+PH>by&&P.y<by+1)return false;
    for(const m of MOBS){const w=MOD[m.t].w;if(m.x+w>bx&&m.x-w<bx+1&&m.z+w>bz&&m.z-w<bz+1&&m.y+MOD[m.t].h>by&&m.y<by+1)return false}}
  setB(x,y,z,id);if(id===39)setB(x,y+1,z,59);if(!P.creative){h.c--;if(!h.c)INV[SEL]=null}snd.place();P.swing=1;ST.placed=(ST.placed||0)+1;hudDirty=1;return true}
// ---------- use / interact ----------
function useBlock(t){const id=t.id,d=BD[id];
  if(id===41){setB(t.x,t.y,t.z,56);giveOrDrop(283,2);snd.pop();return true}
  if(id===55){setB(t.x,t.y,t.z,52);giveOrDrop(281,2);snd.pop();return true}
  if(!d.use)return false;
  if(d.use==="door"){const top=id===59||id===60,by=top?t.y-1:t.y,open=id===39||id===59;setB(t.x,by,t.z,open?40:39,true);setB(t.x,by+1,t.z,open?60:59,true);SFX.tone(open?220:160,.1,"triangle",.06);return true}
  if(d.use==="bed"){P.spawn=[t.x+.5,t.y+1,t.z+.5];const sy=sunDir()[1];if(sy>.05){say(L("Spawn point set. You can only sleep at night.","Punto di rinascita salvato. Puoi dormire solo di notte."));return true}
    if(MOBS.some(m=>HOST[m.t]&&Math.hypot(m.x-P.x,m.z-P.z)<10)){say(L("You can't sleep, monsters are nearby!","Non puoi dormire, ci sono mostri vicino!"));return true}
    sleepT=2.2;ST.slept=1;return true}
  if(d.use==="espresso"){P.speedT=75;say("☕ "+L("Espresso! You feel fast.","Espresso! Ti senti veloce."));SFX.hiss(.6,2000,.6,.06);SFX.tone(880,.1,"sine",.05,.6);return true}
  if(d.use==="chest"){openUI("chest",idx(t.x,t.y,t.z));return true}
  openUI(d.use);return true}
let sleepT=0;
function useItem(){const h=held();if(!h)return false;const it=IT_[h.id];if(!it)return false;
  if(it.food&&(P.food<20||it.heal&&P.hp<20)){P.food=Math.min(20,P.food+it.food);if(it.heal)P.hp=Math.min(20,P.hp+it.heal);h.c--;if(!h.c)INV[SEL]=null;snd.eat();say("😋 "+iname(h.id));hudDirty=1;return true}
  if(h.id===294){const f=camBasis(P.yaw,P.pit).f;PROJ.push({k:"fw",x:P.x,y:P.y+EYE,z:P.z,vx:f[0]*4,vy:14,vz:f[2]*4,t:1.2});h.c--;if(!h.c)INV[SEL]=null;snd.fire();ST.fw=(ST.fw||0)+1;return true}
  return false}
function useTool(t){const h=held(),it=h&&IT_[h.id];if(it&&it.tool===3&&(t.id===1||t.id===2)&&gB(t.x,t.y+1,t.z)===0){setB(t.x,t.y,t.z,57);wearTool();snd.dig(2);return true}
  if(h&&h.id===293){const x=t.x+t.nx+.5,z=t.z+t.nz+.5,y=t.y+t.ny;VESPAS.push({t:"vespa",x,y,z,yaw:P.yaw,vx:0,vy:0,vz:0,hp:1});INV[SEL]=null;snd.place();return true}return false}
const HOST={zombie:1,pineapple:1,pet:1,golem:1,king:1};
// ---------- mobs ----------
const HP={zombie:20,pineapple:10,pet:16,cow:10,pigeon:4,vill:20,golem:500,king:400};
const VNAME=[["Nonno Dueck","Nonno Dueck"],["Miner Dueck","Dueck il minatore"],["Builder Dueck","Dueck il muratore"],["Chef Dueck","Chef Dueck"],["Mechanic Dueck","Dueck il meccanico"],["Zia Dueck","Zia Dueck"]];
const OFF=[[["s",281,8,40,8],["s",289,6,40,8],["s",287,8,30,6],["s",291,3,40,8],["b",290,8,30,5],["b",58,2,60,10],["b",286,4,50,8]],
 [["s",257,8,50,10],["s",258,4,120,25],["s",259,2,200,40],["s",260,1,600,120],["b",32,16,60,10],["b",269,1,400,80],["b",45,4,120,20]],
 [["s",4,32,60,10],["s",8,16,50,8],["b",20,16,90,15],["b",21,16,90,15],["b",48,16,120,20],["b",23,16,90,15],["b",22,16,60,10]],
 [["s",285,1,150,30],["s",284,4,80,15],["s",283,6,60,10],["b",285,2,200,40],["b",292,2,120,20],["b",286,4,50,8]],
 [["s",258,6,180,35],["s",257,12,70,14],["b",293,1,1500,300],["b",294,4,200,40]],
 [["s",288,6,60,10],["s",299,4,120,20],["s",295,1,5000,800],["s",296,1,6000,900],["b",294,8,300,60],["b",285,3,300,50]]];
function spawnMob(t,x,y,z,o){const m=Object.assign({t,x,y,z,vx:0,vy:0,vz:0,yaw:Math.random()*TAU,hp:HP[t],hurt:0,cd:1,ph:0,wt:0,tx:x,tz:z,fuse:0,jt:1+Math.random()},o||{});MOBS.push(m);return m}
function topY(x,z){x=Math.floor(x);z=Math.floor(z);for(let y=WY-2;y>0;y--){const b=gB(x,y,z);if(SOL[b]||b===7||b===16)return b===7||b===16?-1:y+1}return-1}
function hurtP(d,sx,sz,kb=6){if(P.invul>0||P.dead||P.creative)return;P.hp-=d;P.invul=.55;P.hurt=.45;snd.hurt();if(sx!=null){const dx=P.x-sx,dz=P.z-sz,l=Math.hypot(dx,dz)||1;P.vx+=dx/l*kb;P.vz+=dz/l*kb;P.vy=Math.max(P.vy,4.5)}
  if(P.hp<=0){P.hp=0;P.dead=true;P.ride=null;document.exitPointerLock&&document.exitPointerLock();openUI("dead")}hudDirty=1}
function hitMob(m,d){if(m.t==="vill"){say(N(VNAME[m.k||0])+": "+L("Ehi! What was that for?","Ehi! Ma che fai?"));return}
  m.hp-=d;m.hurt=.3;const dx=m.x-P.x,dz=m.z-P.z,l=Math.hypot(dx,dz)||1,kb=m.t==="king"||m.t==="golem"?1.2:7;m.vx+=dx/l*kb;m.vz+=dz/l*kb;if(m.onG)m.vy=4.5;snd.hit();
  if(m.t==="cow")m.flee=4;if(m.hp<=0)killMob(m)}
function killMob(m){MOBS.splice(MOBS.indexOf(m),1);const x=m.x,y=m.y+.5,z=m.z,r=Math.random();ST.kills[m.t]=(ST.kills[m.t]||0)+1;
  for(let i=0;i<16;i++)PART.push({x:x+(Math.random()-.5),y:y+Math.random(),z:z+(Math.random()-.5),vx:(Math.random()-.5)*3,vy:Math.random()*3,vz:(Math.random()-.5)*3,life:.6,tex:TL.smoke,u:0,v:0,sz:.25,g:-1,full:1});SFX.tone(200,.25,"triangle",.06,0,80);
  if(m.t==="zombie"){if(r<.5)dropItem(x,y,z,257,1);if(r<.08)dropItem(x,y,z,258,1)}
  if(m.t==="pineapple")dropItem(x,y,z,297,1+(r<.4?1:0));if(m.t==="pet")dropItem(x,y,z,299,1+(r<.5?1:0));if(m.t==="cow"){dropItem(x,y,z,291,1+Math.floor(r*3))}
  if(m.t==="pigeon"){dropItem(x,y,z,298,1+(r<.5?1:0));for(const s of m.stole||[])dropItem(x,y,z,s.id,s.c,s.d);if(m.stole&&m.stole.length)say(L("You got your stuff back!","Hai ripreso la tua roba!"))}
  if(m.t==="king"||m.t==="golem"){const k=m.t==="king",first=k?!ST.king:!ST.golem;if(k)ST.king=(ST.king||0)+1;else ST.golem=(ST.golem||0)+1;dropItem(x,y,z,k?295:296,1);dropItem(x,y,z,260,k?4:6);
    const p=P.creative?0:payOf(first?(k?6000:8000):(k?1500:2000),first?(k?900:1200):(k?200:260));earn(p);dcS().earned+=p;typeof coinRain==="function"&&coinRain(30);BOSS=null;say("👑 "+(k?L("Il Re Ananas is defeated!","Il Re Ananas è sconfitto!"):L("The Pizza Golem crumbles!","Il Golem della Pizza crolla!"))+" +"+fmt(p)+" Duecks",6);SFX.trumpet&&SFX.trumpet();for(let i=0;i<60;i++)sparks(x,y+2,z)}}
function sparks(x,y,z,col){const C_=["spark_r","spark_g","spark_b","spark_y","spark_w","spark_o"],t=TL[col||C_[Math.floor(Math.random()*6)]];const a=Math.random()*TAU,b=Math.random()*2-1,s=4+Math.random()*6,q=Math.sqrt(1-b*b);
  PART.push({x,y,z,vx:Math.cos(a)*q*s,vy:b*s,vz:Math.sin(a)*q*s,life:1+Math.random()*.8,tex:t,u:0,v:0,sz:.14,g:3,full:1,glow:1,drag:1.6})}
function explode(x,y,z,r,dmg,grief){snd.boom();for(let i=0;i<40;i++)PART.push({x:x+(Math.random()-.5)*r,y:y+(Math.random()-.5)*r,z:z+(Math.random()-.5)*r,vx:(Math.random()-.5)*6,vy:Math.random()*5,vz:(Math.random()-.5)*6,life:.8+Math.random(),tex:Math.random()<.5?TL.smoke:TL.spark_o,u:0,v:0,sz:.4,g:-2,full:1,glow:1});
  if(grief&&Math.hypot(x-VIL[0],z-VIL[1])>34&&Math.hypot(x-VIL2[0],z-VIL2[1])>34)for(let dx=-3;dx<=3;dx++)for(let dy=-3;dy<=3;dy++)for(let dz=-3;dz<=3;dz++){if(dx*dx+dy*dy+dz*dz>r*r)continue;const bx=Math.floor(x)+dx,by=Math.floor(y)+dy,bz=Math.floor(z)+dz,id=gB(bx,by,bz);
    if(!id||id===5||id===7||id===16||BD[id].hard<0||id===37)continue;if(Math.random()<.3&&BD[id].drop>0)dropItem(bx+.5,by+.5,bz+.5,BD[id].drop,1);breakAt(bx,by,bz,true)}
  const d=Math.hypot(P.x-x,P.y+1-y,P.z-z);if(d<r*2)hurtP(Math.round(dmg*(1-d/(r*2))),x,z,10);
  for(const m of MOBS.slice()){const e=Math.hypot(m.x-x,m.y-y,m.z-z);if(e<r*1.6&&m.t!=="vill")hitMob(m,Math.round(dmg*.6*(1-e/(r*1.6))))}}
function updMobs(dt,dayL){for(const m of MOBS.slice()){const M=MOD[m.t],w=M.w,h=M.h,dx=P.x-m.x,dz=P.z-m.z,dy=P.y-m.y,d=Math.hypot(dx,dz);
  m.hurt=Math.max(0,m.hurt-dt);m.cd-=dt;let want=0,spd=0,dir=m.yaw;const lt=gL(Math.floor(m.x),Math.floor(m.y+.5),Math.floor(m.z)),sunlit=(lt>>4)>=13&&dayL>.75;
  const chase=(s,r)=>{if(d<r&&!P.dead&&!P.creative){dir=Math.atan2(-dx,-dz);want=1;spd=s}};
  const wander=(s)=>{m.wt-=dt;if(m.wt<=0){m.wt=2+Math.random()*5;m.wd=Math.random()<.45?null:Math.random()*TAU}if(m.wd!=null){dir=m.wd;want=1;spd=s}};
  switch(m.t){
   case"zombie":chase(2.5,26);if(!want)wander(.8);if(sunlit){m.burn=(m.burn||0)+dt;if(m.burn>1){m.burn=0;hitMob(m,2);PART.push({x:m.x,y:m.y+1.8,z:m.z,vx:0,vy:1,vz:0,life:.8,tex:TL.smoke,u:0,v:0,sz:.3,g:-2,full:1})}}
     if(Math.random()<dt*.08&&d<16)snd.groan();break;
   case"pet":if(m.fuse>0){m.fuse+=dt;want=0;if(d>5.5)m.fuse=0;else if(m.fuse>1.6){MOBS.splice(MOBS.indexOf(m),1);explode(m.x,m.y+1,m.z,2.8,15,true);ST.kills.pet=(ST.kills.pet||0);continue}}
     else{chase(2.3,22);if(!want)wander(.7);if(d<2.4&&Math.abs(dy)<2.5){m.fuse=.01;snd.fuse()}}break;
   case"pineapple":if(m.onG){m.jt-=dt;if(m.jt<=0&&(d<24||Math.random()<.3)){m.jt=.8+Math.random()*.8;if(d<24){dir=Math.atan2(-dx,-dz);m.yaw=dir;m.vx=-Math.sin(dir)*4.6;m.vz=-Math.cos(dir)*4.6}else{const a=Math.random()*TAU;m.vx=Math.sin(a)*2;m.vz=Math.cos(a)*2}m.vy=7.2;if(d<14)snd.boing()}else{m.vx*=.8;m.vz*=.8}}
     if(sunlit){m.burn=(m.burn||0)+dt;if(m.burn>1.2){m.burn=0;hitMob(m,1)}}break;
   case"cow":if(m.flee>0){m.flee-=dt;dir=Math.atan2(dx,dz);want=1;spd=3.6}else wander(1);if(Math.random()<dt*.04&&d<16)snd.moo();break;
   case"vill":if(d<4){dir=Math.atan2(-dx,-dz);m.yaw=dir}else{wander(1.1);const hx=m.hx,hz=m.hz;if(Math.hypot(m.x-hx,m.z-hz)>16){dir=Math.atan2(m.x-hx,m.z-hz);want=1;spd=1.2}}break;
   case"pigeon":{m.ph+=dt*14;const gy=topY(m.x,m.z);const tgtY=(gy<0?SEA+1:gy)+(m.st?14:4+Math.sin(T*.7+m.x)*2);
     if(!m.st&&!P.creative&&d<12&&INV.some(s=>s&&!IT_[s.id]?.tool)&&!P.dead){const a=Math.atan2(-dx,-dz);m.yaw=a;m.vx=-Math.sin(a)*6;m.vz=-Math.cos(a)*6;m.vy=(P.y+1.4-m.y)*3;
       if(Math.hypot(dx,P.y+1-m.y,dz)<1.3){const c=INV.map((s,i)=>s&&!IT_[s.id]?.tool?i:-1).filter(i=>i>=0);if(c.length){const i=c[Math.floor(Math.random()*c.length)],s=INV[i],k=Math.min(s.c,4);(m.stole=m.stole||[]).push({id:s.id,c:k,d:s.d});s.c-=k;if(!s.c)INV[i]=null;hudDirty=1;say("🐦 "+L("A pigeon stole your ","Un piccione ti ha rubato: ")+iname(s.id)+" ×"+k+"!");snd.coo()}m.st=1}}
     else{m.wt-=dt;if(m.wt<=0){m.wt=2+Math.random()*3;m.wd=Math.random()*TAU}m.yaw=m.wd||0;const s=m.st?7:3;m.vx=-Math.sin(m.yaw)*s;m.vz=-Math.cos(m.yaw)*s;m.vy=(tgtY-m.y)*1.5}
     moveE(m,dt,w,h);if(m.hurt<=0&&Math.hypot(dx,dz)>100)MOBS.splice(MOBS.indexOf(m),1);continue}
   case"king":{if(d<34&&!P.dead){BOSS=m;m.awake=1}if(!m.awake)break;m.yaw=Math.atan2(-dx,-dz);if(m.onG){if(m.wasAir){m.wasAir=0;snd.boom();for(let i=0;i<30;i++)PART.push({x:m.x+(Math.random()-.5)*6,y:m.y+.3,z:m.z+(Math.random()-.5)*6,vx:(Math.random()-.5)*8,vy:Math.random()*3,vz:(Math.random()-.5)*8,life:.7,tex:TL.basalt,u:Math.random()*.75,v:Math.random()*.75,sz:.2,g:14});
         if(d<6.5&&P.onG&&Math.abs(dy)<3)hurtP(6,m.x,m.z,12)}
       m.jt-=dt;m.vx*=.85;m.vz*=.85;if(m.jt<=0){m.jt=1.6+Math.random();m.vy=11;const s=Math.min(8,d*.9);m.vx=-Math.sin(m.yaw)*s;m.vz=-Math.cos(m.yaw)*s;snd.boing()}}else m.wasAir=1;
     m.sum=(m.sum||6)-dt;if(m.sum<=0){m.sum=10;snd.roar();say("🍍 "+L("Il Re Ananas calls his army!","Il Re Ananas chiama il suo esercito!"));for(let i=0;i<2;i++)spawnMob("pineapple",m.x+(Math.random()-.5)*6,m.y+2,m.z+(Math.random()-.5)*6)}
     if(d<3.6&&Math.abs(dy)<4&&m.cd<=0){m.cd=1;hurtP(5,m.x,m.z,9)}moveE(m,dt,w,h);if(m.y<SEA-20)m.y=topY(m.x,m.z);continue}
   case"golem":{if(d<24&&!P.dead){BOSS=m;if(!m.awake){m.awake=1;snd.roar();say("🍕 "+L("The Pizza Golem awakens!","Il Golem della Pizza si sveglia!"),5)}}if(!m.awake)break;chase(1.7,60);
     m.th=(m.th||3)-dt;if(m.th<=0&&d<30){m.th=2.6;const tx=P.x-m.x,tz=P.z-m.z,tt=Math.max(.6,d/14);PROJ.push({k:"mb",x:m.x,y:m.y+3.4,z:m.z,vx:tx/tt,vy:(P.y+1-(m.y+3.4))/tt+13*tt*.5,vz:tz/tt,t:6});snd.fire()}
     m.pd=(m.pd||7)-dt;if(m.pd<=0&&d<7){m.pd=7;snd.boom();if(P.onG)hurtP(8,m.x,m.z,14);for(let i=0;i<24;i++)PART.push({x:m.x+(Math.random()-.5)*5,y:m.y+.2,z:m.z+(Math.random()-.5)*5,vx:(Math.random()-.5)*6,vy:Math.random()*4,vz:(Math.random()-.5)*6,life:.7,tex:TL.basalt,u:.2,v:.2,sz:.2,g:14})}
     if(d<2.6&&Math.abs(dy)<4&&m.cd<=0){m.cd=1.2;hurtP(7,m.x,m.z,10)}break}}
  if(m.t!=="pineapple"&&m.t!=="king"){if(want){m.yaw=dir;const tv=spd;m.vx=lerp(m.vx,-Math.sin(dir)*tv,Math.min(1,dt*8));m.vz=lerp(m.vz,-Math.cos(dir)*tv,Math.min(1,dt*8))}else{m.vx*=Math.max(0,1-dt*8);m.vz*=Math.max(0,1-dt*8)}}
  const inWt=gB(Math.floor(m.x),Math.floor(m.y+.4),Math.floor(m.z));if(inWt===7){m.vy=Math.min(m.vy+dt*30,2.2)}else m.vy-=26*dt;if(inWt===16&&m.t!=="golem"&&m.t!=="king"&&m.cd<=0){m.cd=.5;hitMob(m,3)}
  m.vy=Math.max(m.vy,-40);const blocked=moveE(m,dt,w,h);if(blocked&&m.onG&&want)m.vy=8.2;
  m.ph+=Math.hypot(m.vx,m.vz)*dt*2.2;
  if(HOST[m.t]&&m.t!=="king"&&m.t!=="golem"&&m.t!=="pet"&&d<w+.85&&Math.abs(dy+.2)<1.7&&m.cd<=0&&!P.dead){m.cd=1;hurtP(m.t==="zombie"?3:2,m.x,m.z)}
  if(m.t!=="vill"&&m.t!=="king"&&m.t!=="golem"&&(d>96||(m.t==="zombie"||m.t==="pet")&&dayL>.8&&d>40&&(lt>>4)>12))MOBS.splice(MOBS.indexOf(m),1);
  if(m.y<-10)MOBS.splice(MOBS.indexOf(m),1)}}
let spawnT=0;
function spawning(dt,dayL){spawnT-=dt;if(spawnT>0)return;spawnT=1.2;const cnt=t=>MOBS.filter(m=>m.t===t).length,host=MOBS.filter(m=>HOST[m.t]).length;
  if(host<12){const night=dayL<.35;const a=Math.random()*TAU,r=20+Math.random()*24,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;
    let y=-1;if(night&&Math.random()<.7){y=topY(x,z)}else{const yy=Math.floor(P.y+(Math.random()-.5)*16);const xi=Math.floor(P.x+Math.cos(a)*(12+Math.random()*12)),zi=Math.floor(P.z+Math.sin(a)*(12+Math.random()*12));
      if(gB(xi,yy,zi)===0&&gB(xi,yy+1,zi)===0&&SOL[gB(xi,yy-1,zi)]&&(gL(xi,yy,zi)>>4)<6&&(gL(xi,yy,zi)&15)<7){y=yy;spawnMob(Math.random()<.45?"zombie":Math.random()<.5?"pineapple":"pet",xi+.5,y,zi+.5);y=-2}}
    if(y>0&&inW(Math.floor(x),y,Math.floor(z))){const l=gL(Math.floor(x),y,Math.floor(z));if((l&15)<7&&Math.hypot(x-VIL[0],z-VIL[1])>30&&Math.hypot(x-VIL2[0],z-VIL2[1])>30){const r2=Math.random();spawnMob(r2<.45?"zombie":r2<.8?"pineapple":"pet",x,y,z)}}}
  if(cnt("cow")<6&&Math.random()<.3){const a=Math.random()*TAU,r=24+Math.random()*30,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;const b=BIO[Math.floor(z)*WX+Math.floor(x)];if(b===2||b===6){const y=topY(x,z);if(y>0&&gB(Math.floor(x),y-1,Math.floor(z))===1)for(let i=0;i<2;i++)spawnMob("cow",x+i,y,z)}}
  if(dayL>.6&&cnt("pigeon")<2&&Math.random()<.06){const a=Math.random()*TAU,x=P.x+Math.cos(a)*40,z=P.z+Math.sin(a)*40;if(x>2&&z>2&&x<WX-2&&z<WZ-2){const y=topY(x,z);if(y>0)spawnMob("pigeon",x,y+8,z)}}
  for(const vi of[0,1]){const V=vi?VIL2:VIL;if(Math.hypot(P.x-V[0],P.z-V[1])<120&&!MOBS.some(m=>m.t==="vill"&&m.vi===vi))VILL.filter(v=>v.vi===vi).forEach(v=>spawnMob("vill",v.x,v.y,v.z,{k:v.k,vi,hx:v.x,hz:v.z}))}
  if(!MOBS.some(m=>m.t==="king")&&Math.hypot(P.x-VC[0],P.z-VC[1])<60){const y=topY(VC[0]+7.5,VC[1]+.5);spawnMob("king",VC[0]+7.5,Math.max(y,SEA)+1,VC[1]+.5,{awake:0})}
  if(!MOBS.some(m=>m.t==="golem")&&Math.hypot(P.x-GOL[0],P.z-GOL[2])<40&&P.y<GOL[1]+20){spawnMob("golem",GOL[0]+.5,GOL[1]-5,GOL[2]+.5,{awake:0})}}
// ---------- items, particles, projectiles ----------
function updItems(dt){for(let i=ITEMS.length-1;i>=0;i--){const it=ITEMS[i];it.age+=dt;const dx=P.x-it.x,dy=P.y+.8-it.y,dz=P.z-it.z,d=Math.hypot(dx,dy,dz);
  if(it.age>.6&&d<2.2&&!P.dead){it.vx=dx*8;it.vy=dy*8;it.vz=dz*8;if(d<.6){const left=addItem(it.id,it.c,it.d);if(left<it.c){snd.pop();hudDirty=1}if(left<=0){ITEMS.splice(i,1);continue}it.c=left}it.x+=it.vx*dt;it.y+=it.vy*dt;it.z+=it.vz*dt;continue}
  it.vy-=18*dt;it.vx*=.96;it.vz*=.96;moveE(it,dt,.12,.24);if(it.onG){it.vx*=.7;it.vz*=.7}if(it.age>300)ITEMS.splice(i,1)}
  if(ITEMS.length>200)ITEMS.splice(0,ITEMS.length-200)}
function updPart(dt){for(let i=PART.length-1;i>=0;i--){const p=PART[i];p.life-=dt;if(p.life<=0){PART.splice(i,1);continue}p.vy-=p.g*dt;if(p.drag){p.vx*=1-dt*p.drag;p.vy*=1-dt*p.drag;p.vz*=1-dt*p.drag}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  if(!p.full&&solidAt(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z))){p.vx=p.vz=0;p.vy=0;p.y=Math.floor(p.y)+1.01}}if(PART.length>1500)PART.splice(0,PART.length-1500)}
function updProj(dt){for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];p.t-=dt;p.vy-=(p.k==="fw"?2:13)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;
  if(p.k==="fw"){PART.push({x:p.x,y:p.y,z:p.z,vx:0,vy:-1,vz:0,life:.4,tex:TL.spark_o,u:0,v:0,sz:.1,g:0,full:1,glow:1});
    if(p.t<=0||solidAt(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z))){PROJ.splice(i,1);snd.pew();const c=["spark_r","spark_g","spark_b","spark_y","spark_w","spark_o"][Math.floor(Math.random()*6)];for(let k=0;k<70;k++)sparks(p.x,p.y,p.z,Math.random()<.7?c:null);
      for(const m of MOBS.slice())if(m.t!=="vill"&&Math.hypot(m.x-p.x,m.y+1-p.y,m.z-p.z)<4)hitMob(m,8)}continue}
  PART.push({x:p.x,y:p.y,z:p.z,vx:(Math.random()-.5),vy:.5,vz:(Math.random()-.5),life:.5,tex:Math.random()<.5?TL.spark_o:TL.smoke,u:0,v:0,sz:.22,g:-1,full:1,glow:1});
  const hp=Math.hypot(P.x-p.x,P.y+1-p.y,P.z-p.z)<1.3;if(hp||p.t<=0||solidAt(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z))){PROJ.splice(i,1);if(hp)hurtP(6,p.x,p.z,8);snd.boom();for(let k=0;k<20;k++)sparks(p.x,p.y,p.z,"spark_o")}}}
// ---------- time ----------
function sunDir(){const a=TOD<.62?TOD/.62*Math.PI:Math.PI+(TOD-.62)/.38*Math.PI;return[Math.cos(a)*.92,Math.sin(a),.38]}
function env(){const s=sunDir(),sy=s[1],dayf=sm((sy+.12)/.34),low=1-cl(Math.abs(sy)*3,0,1);const rr=RAIN;
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  let zen=mix([.015,.02,.06],[.2,.45,.92],dayf),hor=mix([.04,.06,.13],[.62,.8,.98],dayf);hor=mix(hor,[1,.55,.32],low*.55*Math.max(dayf,.35));zen=mix(zen,[.3,.33,.55],low*.25);
  let skyc=mix([.38,.48,.85],[1,.98,.94],dayf);skyc=mix(skyc,[1,.72,.5],low*.45*dayf);
  zen=mix(zen,[.32,.35,.4].map(v=>v*Math.max(.15,dayf)),rr*.8);hor=mix(hor,[.45,.48,.52].map(v=>v*Math.max(.12,dayf)),rr*.8);skyc=mix(skyc,[.7,.72,.78],rr*.6);
  const day=(.16+.84*dayf)*(1-rr*.3);const sunc=mix([1,.6,.3],[1,.95,.85],dayf);return{s,day,dayf,zen,hor,skyc,sunc,low}}
// ---------- player ----------
let stepD=0,peak=0,wasAir=false,fallStart=0,hudDirty=1,regenT=0,hungerT=0,airT=0,lavaT=0;
function updPlayer(dt){if(P.dead)return;const f=Math.sin(P.yaw),c=Math.cos(P.yaw);let fx=0,fz=0;if(!ui){if(keys.KeyW){fx-=f;fz-=c}if(keys.KeyS){fx+=f;fz+=c}if(keys.KeyA){fx-=c;fz+=f}if(keys.KeyD){fx+=c;fz-=f}}
  const l=Math.hypot(fx,fz);if(l){fx/=l;fz/=l}P.sneak=!ui&&!!keys.ShiftLeft&&!P.ride&&!P.flying;P.sprint=!ui&&(keys.ControlLeft||P.sprintLatch)&&keys.KeyW&&!P.sneak&&P.food>4;
  const feet=gB(Math.floor(P.x),Math.floor(P.y+.3),Math.floor(P.z));P.inW=feet===7;P.eyeW=gB(Math.floor(P.x),Math.floor(P.y+EYE),Math.floor(P.z))===7;const inL=feet===16||gB(Math.floor(P.x),Math.floor(P.y+1),Math.floor(P.z))===16;
  if(P.ride){const v=P.ride;if(!VESPAS.includes(v)){P.ride=null}else{const fw=keys.KeyW?1:keys.KeyS?-.5:0;v.yaw=P.yaw;const sp=11*fw;v.vx=lerp(v.vx,-f*sp,Math.min(1,dt*3));v.vz=lerp(v.vz,-c*sp,Math.min(1,dt*3));v.vy-=26*dt;
      const wasG=v.onG;moveE(v,dt,.45,1.1,true);P.x=v.x;P.y=v.y+.35;P.z=v.z;P.vx=v.vx;P.vz=v.vz;P.vy=0;P.onG=true;if(fw&&Math.random()<dt*8)snd.vroom();if(keys.ShiftLeft){P.ride=null;P.y=v.y+1.2;keys.ShiftLeft=false}ST.rode=1;return}}
  if(P.flying){if(!P.creative)P.flying=false;else{const sp2=(keys.ControlLeft||P.sprintLatch)?20:11;const k2=1-Math.exp(-dt*8);P.vx=lerp(P.vx,fx*sp2,k2);P.vz=lerp(P.vz,fz*sp2,k2);P.vy=lerp(P.vy,((keys.Space&&!ui)?9:0)-((keys.ShiftLeft&&!ui)?9:0),k2);moveE(P,dt,PW,PH,false);if(P.onG&&keys.ShiftLeft)P.flying=false;peak=P.y;P.bob+=l?dt*6:0;return}}
  let sp=P.sneak?1.35:P.sprint?5.9:4.3;if(P.creative)sp*=1.15;if(P.speedT>0)sp*=1.45;if(P.inW)sp*=.6;if(inL)sp*=.4;
  const k=1-Math.exp(-dt*(P.onG?16:P.inW?5:2.6));P.vx=lerp(P.vx,fx*sp,k);P.vz=lerp(P.vz,fz*sp,k);
  if(P.inW){P.vy-=9*dt;P.vy*=Math.pow(.25,dt);if(keys.Space&&!ui)P.vy=Math.min(P.vy+28*dt,3.4)}else if(inL){P.vy-=10*dt;P.vy*=Math.pow(.2,dt);if(keys.Space&&!ui)P.vy=Math.min(P.vy+20*dt,2.2)}
  else{P.vy-=28*dt;if(keys.Space&&!ui&&P.onG)P.vy=8.4}P.vy=Math.max(P.vy,-42);
  // sneaking keeps you on edges
  const ox=P.x,oz=P.z,wasG=P.onG;moveE(P,dt,PW,PH,false);
  if(P.sneak&&wasG&&!P.inW){if(!boxHit(P.x-PW+.05,P.y-.6,P.z-PW+.05,P.x+PW-.05,P.y-.01,P.z+PW-.05)){P.x=ox;P.z=oz;P.vx=P.vz=0;P.onG=true}}
  if(P.onG||P.inW||inL){if(wasAir&&!P.inW&&!inL){const dd=peak-P.y;if(dd>3.6)hurtP(Math.floor(dd-3))}peak=P.y;wasAir=false}else{if(!wasAir){peak=P.y}peak=Math.max(peak,P.y);wasAir=true}
  if(P.onG&&l){stepD+=Math.hypot(P.x-ox,P.z-oz);if(stepD>(P.sprint?2:1.7)){stepD=0;snd.step()}}P.bob+=P.onG&&l?dt*sp*1.8:0;
  if(P.eyeW){airT+=dt;if(airT>1){airT=0;if(P.air>0)P.air--;else hurtP(2);hudDirty=1}}else if(P.air<10){airT+=dt;if(airT>.25){airT=0;P.air++;hudDirty=1}}
  if(inL){lavaT-=dt;if(lavaT<=0){lavaT=.5;P.invul=0;hurtP(3)}}
  if(P.creative){P.hp=20;P.food=20;P.air=10}hungerT+=dt*(P.sprint?2:1);if(hungerT>45){hungerT=0;if(P.food>0)P.food--;hudDirty=1}
  regenT+=dt;if(regenT>3){regenT=0;if(P.food>=16&&P.hp<20){P.hp++;hudDirty=1}else if(P.food===0&&P.hp>1){P.hp--;P.hurt=.3;hudDirty=1}}
  P.speedT=Math.max(0,P.speedT-dt);P.invul=Math.max(0,P.invul-dt);P.hurt=Math.max(0,P.hurt-dt);P.swing=Math.max(0,P.swing-dt*4);
  ST.minY=Math.min(ST.minY==null?99:ST.minY,Math.floor(P.y));if(Math.hypot(P.x-VIL[0],P.z-VIL[1])<26||Math.hypot(P.x-VIL2[0],P.z-VIL2[1])<26)ST.vis=1;
  if(P.y<-20){P.y=topY(P.x,P.z)+1;P.vy=0}}
// ---------- mining / attacking ----------
let tgt=null,mineAcc=0,digSnd=0,placeRep=0;
function updInteract(dt){tgt=null;if(P.dead||ui)return;const e=eyePos(),b=camBasis(P.yaw,P.pit).f;tgt=ray(e[0],e[1],e[2],b[0],b[1],b[2],5.2);
  const mh=rayMob(e[0],e[1],e[2],b[0],b[1],b[2],3.6);if(mh&&tgt&&mh.t<tgt.t)tgt=null;tgtMob=mh&&(!tgt||mh.t<tgt.t)?mh.m:null;
  if(mouseL&&tgt&&!tgtMob){const k=tgt.x+","+tgt.y+","+tgt.z;if(!mine||mine.k!==k)mine={k,p:0,x:tgt.x,y:tgt.y,z:tgt.z,id:tgt.id};const bt=breakTime(tgt.id);
    if(bt===Infinity){mine.p=0}else{mine.p+=bt?dt/bt:1;P.swing=Math.max(P.swing,.6);digSnd-=dt;if(digSnd<=0){digSnd=.24;snd.dig(tgt.id);PART.push({x:tgt.x+.5+tgt.nx*.52+(Math.random()-.5)*.6,y:tgt.y+.5+tgt.ny*.52+(Math.random()-.5)*.6,z:tgt.z+.5+tgt.nz*.52+(Math.random()-.5)*.6,vx:(Math.random()-.5)*2,vy:2,vz:(Math.random()-.5)*2,life:.4,tex:BD[tgt.id].tl[2],u:Math.random()*.75,v:Math.random()*.75,sz:.08,g:14})}
      if(mine.p>=1){const id=tgt.id;breakAt(tgt.x,tgt.y,tgt.z);const it=held()&&IT_[held().id];if(it&&it.tool&&BD[id].hard>0)wearTool();mine=null}}}else mine=null;
  if(mouseR){placeRep-=dt;if(placeRep<=0){placeRep=.22;rightAct()}}else placeRep=0}
let tgtMob=null;
function leftClick(){if(P.dead||ui)return;if(tgtMob&&tgtMob.t==="vespa"){if(P.ride===tgtMob)return;VESPAS.splice(VESPAS.indexOf(tgtMob),1);giveOrDrop(293,1);snd.pop();return}if(tgtMob){const h=held(),it=h&&IT_[h.id];hitMob(tgtMob,it&&it.dmg?it.dmg:2);P.swing=1;if(it&&it.tool)wearTool()}else P.swing=1}
function rightAct(){if(P.dead||ui)return;P.swing=Math.max(P.swing,.5);
  if(tgtMob){if(tgtMob.t==="vill"){openUI("trade",tgtMob);mouseR=false;return}if(tgtMob.t==="vespa"&&!P.ride){P.ride=tgtMob;say("🛵 "+L("Vroom! Shift to get off.","Brum! Shift per scendere."));mouseR=false;return}}
  if(tgt&&!P.sneak&&(BD[tgt.id].use||tgt.id===41||tgt.id===55)){mouseR=false;useBlock(tgt);return}
  if(useItem()){placeRep=.35;return}if(tgt&&useTool(tgt))return;if(tgt)tryPlace(tgt)}
function eyePos(){return[P.x,P.y+(P.sneak?EYE-.15:EYE),P.z]}
// ---------- quests ----------
const MN=id=>ST.mined[id]||0,CR=id=>ST.crafted[id]||0;
const QD=[
 {n:["Gather wood","Raccogli legna"],d:["Hold left click on a tree trunk to chop 4 logs.","Tieni premuto il tasto sinistro su un tronco per prendere 4 tronchi."],v:()=>MN(8)+MN(62),g:4,p:[80,20]},
 {n:["Craft a workbench","Costruisci un banco"],d:["Press E, turn logs into planks, then craft a Workbench.","Premi E, trasforma i tronchi in assi, poi crea un Banco da lavoro."],v:()=>CR(33),g:1,p:[80,20]},
 {n:["Wooden pickaxe","Piccone di legno"],d:["Place the workbench, right-click it, make sticks and a Wooden Pickaxe.","Piazza il banco, cliccalo col destro, fai bastoni e un Piccone di legno."],v:()=>CR(261),g:1,p:[100,25]},
 {n:["Break some stone","Spacca la pietra"],d:["Dig down to grey stone and mine 10 cobblestone.","Scava fino alla pietra grigia e prendi 10 ciottoli."],v:()=>MN(3)+MN(4),g:10,p:[120,30]},
 {n:["Stone pickaxe","Piccone di pietra"],d:["Craft a Stone Pickaxe at the workbench. It can mine iron.","Crea un Piccone di pietra al banco. Può scavare il ferro."],v:()=>CR(265),g:1,p:[150,40]},
 {n:["Light the dark","Fai luce"],d:["Find coal in the rock and craft 8 torches.","Trova il carbone nella roccia e crea 8 torce."],v:()=>CR(32),g:8,p:[150,40]},
 {n:["Visit the village","Visita il paese"],d:["Follow the arrow to the village of Dueck lookalikes. Right-click villagers to trade.","Segui la freccia fino al paese dei sosia di Dueck. Clicca col destro per commerciare."],v:()=>ST.vis?1:0,g:1,p:[200,50],at:()=>[VIL[0],SEA+6,VIL[1]]},
 {n:["Survive a night","Sopravvivi a una notte"],d:["Zombies, pineapples and Petardi come out after dark. Make it to sunrise.","Dopo il tramonto escono zombi, ananas e Petardi. Arriva all'alba."],v:()=>ST.nights||0,g:1,p:[250,60]},
 {n:["Bake a pizza","Inforna una pizza"],d:["Dough + tomato + mozzarella in a Pizza Oven (there's one in the pizzeria).","Impasto + pomodoro + mozzarella nel Forno a legna (ce n'è uno in pizzeria)."],v:()=>CR(285),g:1,p:[300,70],at:()=>VILL[3]?[VILL[3].x,VILL[3].y,VILL[3].z]:null},
 {n:["Find marble","Trova il marmo"],d:["White marble hides in the rock, mostly under hills. Mine one.","Il marmo bianco si nasconde nella roccia, sotto le colline. Prendine uno."],v:()=>MN(11),g:1,p:[300,70]},
 {n:["Smelt iron","Fondi il ferro"],d:["Mine iron ore with a stone pickaxe, then smelt 3 ingots in a Furnace.","Scava il ferro col piccone di pietra e fondi 3 lingotti nella Fornace."],v:()=>CR(258),g:3,p:[350,80]},
 {n:["Sleep in a bed","Dormi in un letto"],d:["Right-click a bed at night to skip to morning. It also sets where you wake up.","Clicca col destro un letto di notte per saltare al mattino. Diventa anche il tuo punto di rinascita."],v:()=>ST.slept?1:0,g:1,p:[300,70]},
 {n:["The mozzarella caves","Le grotte di mozzarella"],d:["Deep caverns are lined with mozzarella. Find them and dig some out.","Grandi caverne profonde sono rivestite di mozzarella. Trovale e scavane un po'."],v:()=>MN(24),g:1,p:[400,90]},
 {n:["Reach the lava layer","Raggiungi la lava"],d:["Dig all the way down to Y 10, where the lava lakes glow.","Scava fino a Y 10, dove brillano i laghi di lava."],v:()=>ST.minY<=10?1:0,g:1,p:[450,100]},
 {n:["Ride a Vespa","Guida una Vespa"],d:["Craft a Vespa (or buy one from the mechanic), place it and right-click to ride.","Crea una Vespa (o comprala dal meccanico), piazzala e cliccala col destro per salire."],v:()=>ST.rode?1:0,g:1,p:[500,110]},
 {n:["Mine a Dueck Ore","Scava un minerale di Dueck"],d:["The rarest ore, deep down. You need an iron pickaxe or better.","Il minerale più raro, molto in profondità. Serve un piccone di ferro o migliore."],v:()=>MN(15),g:1,p:[800,180]},
 {n:["The Dueck Pickaxe","Il Piccone di Dueck"],d:["Craft the best pickaxe on the island from 3 Dueck Gems.","Crea il miglior piccone dell'isola con 3 Gemme di Dueck."],v:()=>CR(277),g:1,p:[1000,220]},
 {n:["Defeat Il Re Ananas","Sconfiggi Il Re Ananas"],d:["The Pineapple King waits in the volcano's crater. Bring food and a good sword.","Il Re Ananas aspetta nel cratere del vulcano. Porta cibo e una buona spada."],v:()=>ST.king?1:0,g:1,p:[3000,600],at:()=>[VC[0],60,VC[1]]},
 {n:["Defeat the Pizza Golem","Sconfiggi il Golem della Pizza"],d:["Something sleeps in a buried hall under the Alps. Dig down to it.","Qualcosa dorme in una sala sepolta sotto le Alpi. Scava fino a lì."],v:()=>ST.golem?1:0,g:1,p:[4000,800],at:()=>GOL},
 {n:["Celebrate!","Festeggia!"],d:["Launch 3 fireworks over your island. Right-click while holding them.","Lancia 3 fuochi d'artificio sopra la tua isola. Clic destro tenendoli in mano."],v:()=>ST.fw||0,g:3,p:[1500,300]}];
let qT=0;
function quests(dt){qT-=dt;if(qT>0||P.creative)return;qT=.5;const q=QD[Q_];if(!q)return;if(q.v()>=q.g){const p=payOf(q.p[0],q.p[1]);earn(p);const z=dcS();z.earned+=p;z.q=Math.max(z.q,Q_+1);Q_++;
  say("✅ "+L("Quest done: ","Missione compiuta: ")+N(q.n)+"  +"+fmt(p)+" Duecks",5);SFX.win&&SFX.win();typeof coinRain==="function"&&coinRain(14);hudDirty=1;if(!QD[Q_]){say("🏆 "+L("Every quest done. The island is yours!","Tutte le missioni fatte. L'isola è tua!"),7)}}}
// ---------- geometry for entities, items, particles ----------
function emitBox(B,pt,lay,s,b,fl,shm=1){B.grow(24);for(let f=0;f<6;f++){const cs=FC[f],L_=lay(f),sh=Math.min(255,FSH[f]*255*shm);for(let c=0;c<4;c++){const p=cs[c],q=pt(p[0],p[1],p[2]);B.v(q[0],q[1],q[2],FUV[c][0],FUV[c][1],L_,s,b,sh,fl)}}}
const UPA={head:1,hat:1,crown:1,fuse:1};
function drawModel(B,t,x,y,z,yaw,m,lit){const M=MOD[t],sc=(M.sc||1)/16,cy=Math.cos(yaw),sy=Math.sin(yaw);const l=lit!=null?lit:gL(Math.floor(x),Math.floor(y+Math.min(1.2,M.h*.5)),Math.floor(z));let s=(l>>4)*17,b=(l&15)*17;
  const walk=m?Math.min(1,Math.hypot(m.vx||0,m.vz||0)/2.2):0,ph=m?m.ph||0:0;let hurt=m&&m.hurt>0?255:0;if(m&&m.fuse>0&&Math.floor(m.fuse*(4+m.fuse*6))%2)hurt=200;
  const sw=m&&m.swing?Math.sin(m.swing*Math.PI):0,swell=m&&m.fuse>0?1+m.fuse*.12:1;
  for(const pr of M.parts){const[px,py,pz,w,h,d,sk,an]=pr;let ax=0,az=0;
    if(an==="legL")ax=Math.sin(ph)*.8*walk;else if(an==="legR")ax=-Math.sin(ph)*.8*walk;else if(an==="armL")ax=-Math.sin(ph)*.6*walk;else if(an==="armR")ax=Math.sin(ph)*.6*walk+sw*1.4;
    else if(an==="armZL"||an==="armZR")ax=1.45+Math.sin(T*2.2+(an==="armZL"?0:1))*.08;else if(an==="wingL")az=Math.sin(ph)*.9;else if(an==="wingR")az=-Math.sin(ph)*.9;
    const y0=UPA[an]?0:an==="none"?-h/2:-h,y1=UPA[an]?h:an==="none"?h/2:0,ca=Math.cos(ax),sa=Math.sin(ax),cz=Math.cos(az),sz=Math.sin(az);
    const pt=(cx,cyy,czz)=>{let lx=(cx?w/2:-w/2)*swell,ly=(cyy?y1:y0)*swell,lz=(czz?d/2:-d/2)*swell;let Y=ly*ca-lz*sa,Z=ly*sa+lz*ca,X=lx;const X2=X*cz-Y*sz,Y2=X*sz+Y*cz;X=X2;Y=Y2;
      X=(X+px)*sc;Y=(Y+py)*sc;Z=(Z+pz)*sc;return[x+X*cy+Z*sy,y+Y,z-X*sy+Z*cy]};
    emitBox(B,pt,f=>ESK.L[f<2?sk.s:f===2?sk.t:f===3?sk.b:f===4?sk.k:sk.f],s,b,hurt)}}
function cubeR(B,x,y,z,r,ang,tl,s,b,shm){const c=Math.cos(ang),sn=Math.sin(ang);emitBox(B,(cx,cyy,czz)=>{const lx=cx?r:-r,lz=czz?r:-r;return[x+lx*c+lz*sn,y+(cyy?r:-r),z-lx*sn+lz*c]},f=>f===2?tl[0]:f===3?tl[1]:tl[2],s,b,0,shm)}
let CR_=[1,0,0],CU_=[0,1,0];
function bb(B,x,y,z,sz,tex,u0,v0,u1,v1,s,b){B.grow(4);const R=CR_,U=CU_;const p=(a,c)=>[x+(R[0]*a+U[0]*c)*sz,y+(R[1]*a+U[1]*c)*sz,z+(R[2]*a+U[2]*c)*sz];
  for(const[a,c,u,v]of[[-1,-1,u0,v1],[1,-1,u1,v1],[1,1,u1,v0],[-1,1,u0,v0]]){const q=p(a,c);B.v(q[0],q[1],q[2],u,v,tex,s,b,240,0)}}
function buildDyn(){DYN.n=0;ENT.n=0;
  for(const it of ITEMS){const l=gL(Math.floor(it.x),Math.floor(it.y+.2),Math.floor(it.z)),s=(l>>4)*17,b=(l&15)*17,yy=it.y+.25+Math.sin(T*2.5+it.x)*.06;
    if(it.id<256&&BD[it.id].shape===0)cubeR(DYN,it.x,yy,it.z,.13,T*1.6+it.x,BD[it.id].tl,s,b);else bb(DYN,it.x,yy,it.z,.2,texOf(it.id),0,0,1,1,s,b)}
  for(const p of PART){let s=255,b=p.glow?255:0;if(!p.glow){const l=gL(Math.floor(p.x),Math.floor(p.y),Math.floor(p.z));s=(l>>4)*17;b=(l&15)*17}
    const sz=p.sz*(p.full?Math.min(1,p.life*2):1);if(p.full)bb(DYN,p.x,p.y,p.z,sz,p.tex,0,0,1,1,s,b);else bb(DYN,p.x,p.y,p.z,sz,p.tex,p.u,p.v,p.u+.25,p.v+.25,s,b)}
  for(const p of PROJ)if(p.k==="mb")cubeR(DYN,p.x,p.y,p.z,.3,T*5,[TL.magma,TL.magma,TL.magma],255,255);
  if(mine&&mine.p>0){const k=Math.min(7,Math.floor(mine.p*8)),e=.003,x=mine.x,y=mine.y,z=mine.z,l=gL(x,y+1,z);box(DYN,x-e,y-e,z-e,x+1+e,y+1+e,z+1+e,[TL["crack"+k],TL["crack"+k],TL["crack"+k]],(l>>4)*17,(l&15)*17)}
  for(const m of MOBS)drawModel(ENT,m.t,m.x,m.y,m.z,m.yaw,m);
  for(const v of VESPAS)drawModel(ENT,"vespa",v.x,v.y,v.z,v.yaw,null);
  if(P.third&&!P.dead)drawModel(ENT,"player",P.x,P.y-(P.ride?.2:0),P.z,P.yaw,{vx:P.vx,vz:P.vz,ph:P.bob*1.3,hurt:P.hurt,swing:P.swing})}
function buildVM(lit){VM.n=0;const h=held(),s=(lit>>4)*17,b=(lit&15)*17,sw=Math.sin(P.swing*Math.PI),bx=Math.sin(P.bob)*.025,by=-Math.abs(Math.cos(P.bob))*.025;
  if(!h)return null;const ox=.52+bx-sw*.18,oy=-.42+by-sw*.15,oz=-.8-sw*.1;
  if(h.id<256&&BD[h.id].shape===0){const c=Math.cos(.75+sw*.6),sn=Math.sin(.75+sw*.6),r=.17;emitBox(VM,(cx,cyy,czz)=>{const lx=cx?r:-r,lz=czz?r:-r,ly=cyy?r:-r;const X=lx*c+lz*sn,Z=-lx*sn+lz*c;const a=-.25-sw*.5,Y2=ly*Math.cos(a)-Z*Math.sin(a),Z2=ly*Math.sin(a)+Z*Math.cos(a);return[ox+X,oy+Y2,oz+Z2]},f=>f===2?BD[h.id].tl[0]:f===3?BD[h.id].tl[1]:BD[h.id].tl[2],s,b,0)}
  else{const t=texOf(h.id),r=.16,a=-.35-sw*.9,ca=Math.cos(a),sa=Math.sin(a);VM.grow(8);const pts=[[-r,-r],[r,-r],[r,r],[-r,r]],uv=[[0,1],[1,1],[1,0],[0,0]];
    for(const side of[1,-1])for(let k=0;k<4;k++){const kk=side>0?k:3-k,[px,py]=pts[kk];const X=px*Math.cos(.5),Z=-px*Math.sin(.5);const Y2=py*ca-Z*sa,Z2=py*sa+Z*ca;VM.v(ox+X,oy+.05+Y2,oz+Z2,uv[kk][0],uv[kk][1],t,s,b,side>0?250:190,0)}}return true}
// ---------- frame ----------
let fov=1.25,rdist=TCH.on?90:150,sens=.0024,EV=null,dbg=false,tgtLine=null;
function setU(pr,u){for(const k in u){const loc=pr.u[k];if(loc==null)continue;const v=u[k];if(v.length===16)gl.uniformMatrix4fv(loc,false,v);else if(v.length===3)gl.uniform3fv(loc,v);else if(v.length===4)gl.uniform4fv(loc,v);else gl.uniform1f(loc,v)}}
let STG=null;
function render(){const W_=cv.width,H_=cv.height;if(!STG)STG=INK.stage(gl,"story");STG.begin(W_,H_);gl.viewport(0,0,W_,H_);const asp=W_/H_;const e=env();EV=e;
  let eye=FCAM?FCAM.eye.slice():eyePos();if(!FCAM)eye[1]+=Math.abs(Math.sin(P.bob))*.04;const bs=FCAM?camBasis(FCAM.yaw,FCAM.pit):camBasis(P.yaw,P.pit);
  if(P.third&&!FCAM){const r=ray(eye[0],eye[1],eye[2],-bs.f[0],-bs.f[1],-bs.f[2],4.2),dd=r?Math.max(.4,r.t-.25):4;eye=[eye[0]-bs.f[0]*dd,eye[1]-bs.f[1]*dd,eye[2]-bs.f[2]*dd]}
  const camW=gB(Math.floor(eye[0]),Math.floor(eye[1]),Math.floor(eye[2]))===7,camL=gB(Math.floor(eye[0]),Math.floor(eye[1]),Math.floor(eye[2]))===16;
  const proj=persp(fov+(P.sprint?.08:0)+(P.ride?.12:0),asp,.06,700),V=view(eye,bs.f,bs.r,bs.u),VP=mul(proj,V);CR_=bs.r;CU_=bs.u;
  let fogc=e.hor,fogd=rdist*.78*(1-RAIN*.3);if(camW){fogc=[.05,.2,.38].map(v=>v*Math.max(.25,e.day));fogd=14}if(camL){fogc=[.9,.35,.05];fogd=2.5}
  const tanH=Math.tan(fov/2);
  gl.disable(gl.DEPTH_TEST);gl.depthMask(false);gl.disable(gl.BLEND);gl.useProgram(progS.p);
  setU(progS,{fw:bs.f,rt:bs.r,up:bs.u,sund:e.s.map((v,i)=>i===1?v:v).map(v=>v/Math.hypot(...e.s)),zen:e.zen,hor:fogc===e.hor?e.hor:fogc,cam:eye,sunc:e.sunc,th:tanH,asp,day:e.dayf,time:T,rain:RAIN,under:camW||camL?1:0});
  gl.bindVertexArray(SKYV);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
  gl.useProgram(progT.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,TEX);gl.uniform1i(progT.u.tex,0);
  const sn=Math.hypot(...e.s),sund=e.s.map(v=>v/sn);
  setU(progT,{vp:VP,time:T,cam:eye,day:e.day,fogd,alpha:1,under:camW?1:0,flat_:0,fogc,skyc:e.skyc,sund});
  const vis=[],tw=tanH*asp,secH=1/Math.cos(Math.atan(tanH)),secW=1/Math.cos(Math.atan(tw));
  for(const s of SEC){if(!s.n&&!s.wn)continue;const cx=s.sx*16+8-eye[0],cy=s.sy*16+8-eye[1],cz=s.sz*16+8-eye[2];const dd=cx*cx+cz*cz;if(dd>(rdist+14)*(rdist+14))continue;
    const zz=cx*bs.f[0]+cy*bs.f[1]+cz*bs.f[2];if(zz<-14)continue;const xx=cx*bs.r[0]+cy*bs.r[1]+cz*bs.r[2],yy=cx*bs.u[0]+cy*bs.u[1]+cz*bs.u[2];
    if(Math.abs(xx)>zz*tw+14*secW||Math.abs(yy)>zz*tanH+14*secH)continue;s.dd=dd+cy*cy;vis.push(s)}
  vis.sort((a,b)=>a.dd-b.dd);for(const s of vis)if(s.n){gl.bindVertexArray(s.vao);gl.drawElements(gl.TRIANGLES,s.n,gl.UNSIGNED_INT,0)}
  buildDyn();if(DYN.n){gl.disable(gl.CULL_FACE);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-1,-1);gl.bindBuffer(gl.ARRAY_BUFFER,DYN.vbo);gl.bufferData(gl.ARRAY_BUFFER,DYN.u.subarray(0,DYN.n*28),gl.STREAM_DRAW);gl.bindVertexArray(DYN.vao);gl.drawElements(gl.TRIANGLES,DYN.n/4*6,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);gl.enable(gl.CULL_FACE)}
  if(ENT.n){gl.useProgram(progE.p);gl.bindTexture(gl.TEXTURE_2D_ARRAY,ETEX);gl.uniform1i(progE.u.tex,0);setU(progE,{vp:VP,cam:eye,day:e.day,fogd,fogc,skyc:e.skyc});gl.bindBuffer(gl.ARRAY_BUFFER,ENT.vbo);gl.bufferData(gl.ARRAY_BUFFER,ENT.u.subarray(0,ENT.n*28),gl.STREAM_DRAW);gl.bindVertexArray(ENT.vao);gl.drawElements(gl.TRIANGLES,ENT.n/4*6,gl.UNSIGNED_INT,0)}
  if(tgt&&!P.third){const x=tgt.x,y=tgt.y,z=tgt.z,d=BD[tgt.id],e2=.004;let y1=y+1;if(d.shape===4)y1=y+9/16;if(d.shape===1||d.shape===3){}const a=[x-e2,y-e2,z-e2],b=[x+1+e2,y1+e2,z+1+e2];const L_=[];
    const c=(i,j,k)=>[i?b[0]:a[0],j?b[1]:a[1],k?b[2]:a[2]];for(const[p,q]of[[[0,0,0],[1,0,0]],[[0,0,0],[0,1,0]],[[0,0,0],[0,0,1]],[[1,1,1],[0,1,1]],[[1,1,1],[1,0,1]],[[1,1,1],[1,1,0]],[[1,0,0],[1,1,0]],[[1,0,0],[1,0,1]],[[0,1,0],[1,1,0]],[[0,1,0],[0,1,1]],[[0,0,1],[1,0,1]],[[0,0,1],[0,1,1]]])L_.push(...c(...p),...c(...q));
    gl.useProgram(progL.p);setU(progL,{vp:VP,col:[0,0,0,.55]});gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(LINV);gl.bindBuffer(gl.ARRAY_BUFFER,LINB);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(L_),gl.STREAM_DRAW);gl.drawArrays(gl.LINES,0,24)}
  // water
  gl.useProgram(progT.p);gl.bindTexture(gl.TEXTURE_2D_ARRAY,TEX);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.disable(gl.CULL_FACE);setU(progT,{alpha:.8});
  gl.bindVertexArray(OCN.vao);gl.drawElements(gl.TRIANGLES,OCN.n/4*6,gl.UNSIGNED_INT,0);
  for(let i=vis.length-1;i>=0;i--){const s=vis[i];if(s.wn){gl.bindVertexArray(s.wvao);gl.drawElements(gl.TRIANGLES,s.wn,gl.UNSIGNED_INT,0)}}
  gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);
  // held item
  if(!FCAM&&!P.third&&!P.dead){const lit=gL(Math.floor(P.x),Math.floor(P.y+1.5),Math.floor(P.z));if(buildVM(lit)){gl.depthRange(0,.01);const pj=persp(1.2,asp,.01,10);gl.disable(gl.CULL_FACE);setU(progT,{vp:pj,cam:[0,0,0],alpha:1,fogd:999});
    gl.bindBuffer(gl.ARRAY_BUFFER,VM.vbo);gl.bufferData(gl.ARRAY_BUFFER,VM.u.subarray(0,VM.n*28),gl.STREAM_DRAW);gl.bindVertexArray(VM.vao);gl.drawElements(gl.TRIANGLES,VM.n/4*6,gl.UNSIGNED_INT,0);gl.enable(gl.CULL_FACE);gl.depthRange(0,1)}}
  gl.bindVertexArray(null);
  // the sun's place on the screen, for the light shafts
  {const f=sund[0]*bs.f[0]+sund[1]*bs.f[1]+sund[2]*bs.f[2],x=(sund[0]*bs.r[0]+sund[1]*bs.r[1]+sund[2]*bs.r[2])/(f*tw),y=(sund[0]*bs.u[0]+sund[1]*bs.u[1]+sund[2]*bs.u[2])/(f*tanH);STG.end(.06,700,[x*.5+.5,y*.5+.5,asp,f>.1&&!camW&&!camL?Math.min(1,(f-.1)*2)*e.dayf*(1-RAIN)*(sund[1]>-.05?1:0):0],fogd)}
  return{camW,camL}}
// ---------- icons ----------
let ICON=null,ICONPOS={},ICONURL="";
function buildIcons(){const ids=[];for(let i=1;i<NB;i++)if(BD[i]&&BD[i].tl&&![40,59,60,7,16,5].includes(i)&&!(i>=52&&i<=55)&&i!==56&&i!==41)ids.push(i);for(const k in IT_)ids.push(+k);
  const cols=16,rows=Math.ceil(ids.length/cols);ICON=document.createElement("canvas");ICON.width=cols*32;ICON.height=rows*32;const g=ICON.getContext("2d");g.imageSmoothingEnabled=false;
  const tc=document.createElement("canvas");tc.width=tc.height=16;const tg=tc.getContext("2d");
  const lay=n=>{tg.putImageData(new ImageData(new Uint8ClampedArray(TEXDATA.buffer.slice(n*1024,n*1024+1024)),16,16),0,0);return tc};
  ids.forEach((id,k)=>{const x=(k%cols)*32,y=Math.floor(k/cols)*32;ICONPOS[id]=[x,y];g.save();g.translate(x,y);
    if(id<256&&BD[id].shape===0){const tl=BD[id].tl;g.setTransform(14/16,-7/16,14/16,7/16,x+2,y+9);g.drawImage(lay(tl[0]),0,0);
      g.setTransform(14/16,7/16,0,15/16,x+2,y+9);g.drawImage(lay(tl[2]),0,0);g.fillStyle="rgba(0,0,0,.22)";g.globalCompositeOperation="source-atop";g.fillRect(0,0,16,16);g.globalCompositeOperation="source-over";
      g.setTransform(14/16,-7/16,0,15/16,x+16,y+16);g.drawImage(lay(tl[2]),0,0);g.fillStyle="rgba(0,0,0,.4)";g.globalCompositeOperation="source-atop";g.fillRect(0,0,16,16);g.globalCompositeOperation="source-over";g.setTransform(1,0,0,1,0,0)}
    else{const t=id<256?(id===39?TL.door_bot:id===38?TL.bed_top:BD[id].tl[2]):TL["i_"+IT_[id].icon];g.drawImage(lay(t),2,2,28,28)}g.restore()});
  ICONURL=ICON.toDataURL()}
const icoHTML=id=>{const p=ICONPOS[id]||[0,0];return`<i class="dci" style="background-image:url(${ICONURL});background-position:-${p[0]}px -${p[1]}px;background-size:${ICON.width}px ${ICON.height}px"></i>`};
// ---------- HUD ----------
let hud=null,hg=null,heldName={s:"",t:0},lastSel=-1;
function drawHUD(st,dt){const D=Math.min(2,devicePixelRatio||1),w=hud.width/D,h=hud.height/D,g=hg;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,w,h);g.imageSmoothingEnabled=false;
  if(st.camW){g.fillStyle="rgba(20,70,140,.28)";g.fillRect(0,0,w,h)}if(st.camL){g.fillStyle="rgba(255,90,10,.55)";g.fillRect(0,0,w,h)}
  if(P.hurt>0){const gr=g.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,h*.85);gr.addColorStop(0,"rgba(200,0,0,0)");gr.addColorStop(1,`rgba(200,0,0,${P.hurt*.9})`);g.fillStyle=gr;g.fillRect(0,0,w,h)}
  const vg=g.createRadialGradient(w/2,h/2,h*.45,w/2,h/2,h*.95);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.28)");g.fillStyle=vg;g.fillRect(0,0,w,h);
  if(!ui&&!P.dead&&!P.third){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(w/2-9,h/2-1,18,2);g.fillRect(w/2-1,h/2-9,2,18);g.globalCompositeOperation="source-over";if(tgtMob&&tgtMob.t!=="vespa"){g.strokeStyle=tgtMob.t==="vill"?"#7cf":"#f66";g.lineWidth=2;g.beginPath();g.arc(w/2,h/2,13,0,TAU);g.stroke()}}
  // hotbar
  const S_=Math.round(Math.min(52,Math.max(38,w/22))),hx=w/2-S_*4.5,hy=h-S_-10;
  g.fillStyle="rgba(10,12,18,.55)";rr(g,hx-6,hy-6,S_*9+12,S_+12,12);g.fill();
  for(let i=0;i<9;i++){const x=hx+i*S_,s=INV[i];g.fillStyle=i===SEL?"rgba(255,226,120,.25)":"rgba(255,255,255,.06)";rr(g,x+2,hy+2,S_-4,S_-4,8);g.fill();if(i===SEL){g.strokeStyle="#ffe27a";g.lineWidth=2.5;rr(g,x+1,hy+1,S_-2,S_-2,9);g.stroke()}
    if(s){const p=ICONPOS[s.id];if(p)g.drawImage(ICON,p[0],p[1],32,32,x+(S_-32*S_/44)/2,hy+(S_-32*S_/44)/2,32*S_/44,32*S_/44);
      if(s.c>1){g.font=`800 ${Math.round(S_*.3)}px 'DM Sans',sans-serif`;g.textAlign="right";g.fillStyle="#000";g.fillText(s.c,x+S_-4,hy+S_-4);g.fillStyle="#fff";g.fillText(s.c,x+S_-5,hy+S_-5)}
      const it=IT_[s.id];if(it&&it.dur&&s.d<it.dur){const f=s.d/it.dur;g.fillStyle="#000";g.fillRect(x+6,hy+S_-8,S_-12,3);g.fillStyle=`hsl(${f*120},90%,50%)`;g.fillRect(x+6,hy+S_-8,(S_-12)*f,3)}}
    g.font="600 9px 'DM Mono',monospace";g.textAlign="left";g.fillStyle="rgba(255,255,255,.35)";g.fillText(i+1,x+5,hy+12)}
  // hearts, food, air
  const hy2=hy-22;if(!P.creative)for(let i=0;i<10;i++){const v=P.hp-i*2,x=hx+i*17+2;heart(g,x,hy2,"rgba(0,0,0,.45)",1);if(v>=2)heart(g,x,hy2,P.invul>0&&Math.floor(T*12)%2?"#fff":"#e8322b",1);else if(v===1)heart(g,x,hy2,"#e8322b",.5)}
  if(!P.creative)for(let i=0;i<10;i++){const v=P.food-i*2,x=hx+S_*9-17*(i+1)+2;slice(g,x,hy2,"rgba(0,0,0,.45)",1);if(v>=2)slice(g,x,hy2,null,1);else if(v===1)slice(g,x,hy2,null,.5)}
  if(P.eyeW||P.air<10)for(let i=0;i<P.air;i++){const x=hx+S_*9-17*(i+1)+9,y=hy2-16;g.fillStyle="rgba(170,220,255,.9)";g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.fillStyle="#fff";g.fillRect(x-3,y-3,2,2)}
  if(INV[SEL]&&SEL!==lastSel||INV[SEL]&&heldName.id!==INV[SEL].id){heldName={s:iname(INV[SEL].id),t:2,id:INV[SEL].id};lastSel=SEL}if(!INV[SEL])lastSel=-1;
  if(heldName.t>0){heldName.t-=dt;g.globalAlpha=Math.min(1,heldName.t);g.font="700 15px 'DM Sans',sans-serif";g.textAlign="center";stroke(g,heldName.s,w/2,hy2-14,"#fff");g.globalAlpha=1}
  // messages
  let my=hy2-40;for(let i=msgs.length-1;i>=0;i--){const m=msgs[i];m.t-=dt;if(m.t<=0){msgs.splice(i,1);continue}g.globalAlpha=Math.min(1,m.t);g.font="700 15px 'DM Sans',sans-serif";const tw=g.measureText(m.s).width+28;
    g.fillStyle="rgba(10,12,18,.66)";rr(g,w/2-tw/2,my-20,tw,28,14);g.fill();g.fillStyle="#fff";g.textAlign="center";g.fillText(m.s,w/2,my-1);my-=34;g.globalAlpha=1}
  // quest tracker
  const q=QD[Q_];g.textAlign="left";if(q){const v=Math.min(q.g,q.v());g.font="600 12.5px 'DM Sans',sans-serif";const lines=wrap(g,N(q.d),262);const ph=58+lines.length*16;
    g.fillStyle="rgba(10,12,18,.6)";rr(g,14,14,290,ph,12);g.fill();g.fillStyle="#ffd84a";g.font="800 10.5px 'DM Sans',sans-serif";g.fillText(L("QUEST ","MISSIONE ")+(Q_+1)+"/"+QD.length,28,34);
    g.fillStyle="#fff";g.font="700 16px 'DM Sans',sans-serif";g.fillText(N(q.n),28,54);g.font="500 12.5px 'DM Sans',sans-serif";g.fillStyle="rgba(255,255,255,.82)";lines.forEach((ln,i)=>g.fillText(ln,28,72+i*16));
    if(q.g>1){g.fillStyle="rgba(255,255,255,.15)";g.fillRect(28,ph+2,240,5);g.fillStyle="#7cdc8a";g.fillRect(28,ph+2,240*v/q.g,5);g.font="700 10px 'DM Mono',monospace";g.fillStyle="#fff";g.fillText(v+"/"+q.g,272,ph+8)}
    const at=q.at&&q.at();if(at){const dx=at[0]-P.x,dz=at[2]-P.z,dd=Math.hypot(dx,dz),ang=Math.atan2(-dx,-dz)-P.yaw;const cx=w/2,cy=34;g.save();g.translate(cx,cy);g.rotate(-ang);g.fillStyle="#ffd84a";g.strokeStyle="rgba(0,0,0,.6)";g.lineWidth=2;g.beginPath();g.moveTo(0,-15);g.lineTo(10,9);g.lineTo(0,4);g.lineTo(-10,9);g.closePath();g.stroke();g.fill();g.restore();
      g.textAlign="center";g.font="800 12px 'DM Sans',sans-serif";stroke(g,Math.round(dd)+" m"+(at[1]<P.y-12?" ↓":""),cx,cy+28,"#ffd84a")}}
  // clock
  const sy=EV.s[1];g.textAlign="right";g.font="700 13px 'DM Sans',sans-serif";const clock=(P.creative?"🎨 "+L("Creative","Creativa")+(P.flying?" ✈":"")+"   ":"")+(sy>0?"☀️ ":"🌙 ")+L("Day ","Giorno ")+(DAYN+1)+(RAIN>.5?"  🌧":"")+(P.speedT>0?"  ☕ "+Math.ceil(P.speedT)+"s":"");stroke(g,clock,w-16,28,"#fff");
  if(dbg){g.font="600 11px 'DM Mono',monospace";stroke(g,`XYZ ${P.x.toFixed(1)} ${P.y.toFixed(1)} ${P.z.toFixed(1)}  ${fps.toFixed(0)} fps  mobs ${MOBS.length}`,w-16,46,"#cfe")}
  else{g.font="600 11px 'DM Mono',monospace";stroke(g,"Y "+Math.floor(P.y),w-16,46,"rgba(255,255,255,.7)")}
  // boss bar
  if(BOSS&&MOBS.includes(BOSS)&&BOSS.awake){const k=BOSS.t==="king",bw=Math.min(520,w*.5),x=w/2-bw/2,y=q&&q.at&&q.at()?66:22;g.font="800 14px 'DM Sans',sans-serif";g.textAlign="center";stroke(g,k?"🍍 Il Re Ananas":"🍕 "+L("The Pizza Golem","Il Golem della Pizza"),w/2,y,"#fff");
    g.fillStyle="rgba(0,0,0,.6)";rr(g,x,y+6,bw,10,5);g.fill();g.fillStyle=k?"#f2c636":"#e8432a";rr(g,x+1,y+7,(bw-2)*Math.max(0,BOSS.hp/HP[BOSS.t]),8,4);g.fill()}
  if(sleepT>0){g.fillStyle=`rgba(0,0,0,${Math.min(1,(2.2-sleepT)*1.5)})`;g.fillRect(0,0,w,h)}
  if(!locked&&!ui&&!P.dead&&running){g.fillStyle="rgba(8,10,16,.5)";g.fillRect(0,0,w,h);g.font="800 22px 'DM Sans',sans-serif";g.textAlign="center";stroke(g,L("Click to play","Clicca per giocare"),w/2,h/2,"#fff")}}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function stroke(g,s,x,y,c){g.lineWidth=3.5;g.strokeStyle="rgba(0,0,0,.6)";g.lineJoin="round";g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function wrap(g,s,mw){const o=[];let l="";for(const w_ of s.split(" ")){const t=l?l+" "+w_:w_;if(g.measureText(t).width>mw&&l){o.push(l);l=w_}else l=t}if(l)o.push(l);return o}
function heart(g,x,y,c,f){g.save();g.beginPath();g.rect(x-1,y-8,15*f+1,16);g.clip();g.fillStyle=c;g.beginPath();g.moveTo(x+7,y+6);g.bezierCurveTo(x-3,y-1,x+1,y-9,x+7,y-4);g.bezierCurveTo(x+13,y-9,x+17,y-1,x+7,y+6);g.fill();g.restore()}
function slice(g,x,y,c,f){g.save();g.beginPath();g.rect(x-1,y-9,15*f+1,18);g.clip();g.beginPath();g.moveTo(x,y-6);g.lineTo(x+14,y-6);g.lineTo(x+7,y+7);g.closePath();g.fillStyle=c||"#e8432a";g.fill();if(!c){g.fillStyle="#d89a4a";g.fillRect(x-.5,y-8,15,3);g.fillStyle="#fff6dc";g.fillRect(x+4,y-3,2,2);g.fillRect(x+8,y-1,2,2)}g.restore()}
// ---------- menus ----------
let CUR=null;
const uiEl=()=>$("dcui");
function slotHTML(s,key){if(!s)return`<div class="dcs" data-s="${key}"></div>`;const it=IT_[s.id],dur=it&&it.dur&&s.d<it.dur?`<u style="width:${Math.round(s.d/it.dur*100)}%;background:hsl(${s.d/it.dur*120},85%,48%)"></u>`:"";
  return`<div class="dcs" data-s="${key}" title="${iname(s.id)}">${icoHTML(s.id)}${s.c>1?`<b>${s.c}</b>`:""}${dur}</div>`}
function invGrid(){let h=`<div class="dcgrid">`;for(let i=9;i<36;i++)h+=slotHTML(INV[i],"i"+i);h+=`</div><div class="dcgrid hot">`;for(let i=0;i<9;i++)h+=slotHTML(INV[i],"i"+i);return h+`</div>`}
const canCraft=r=>r.ins.every(([id,n])=>countOf(id)>=n);
function recipesFor(st){return RC.map((r,i)=>[r,i]).filter(([r])=>r.st===st||st==="bench"&&r.st==="")}
function craftHTML(st){const L_=recipesFor(st).sort((a,b)=>canCraft(b[0])-canCraft(a[0]));
  return`<div class="dcrl">${L_.map(([r,i])=>{const ok=canCraft(r);return`<button class="dcr${ok?" ok":""}" data-r="${i}" ${ok?"":"aria-disabled=true"}><span class="dcro">${icoHTML(r.o)}${r.c>1?`<b>${r.c}</b>`:""}</span><span class="dcrn">${iname(r.o)}<small>${r.ins.map(([id,n])=>`<em class="${countOf(id)>=n?"":"no"}">${icoHTML(id)}${n}</em>`).join("")}</small></span></button>`}).join("")}</div>`}
const TITLE={inv:["Inventory","Inventario"],bench:["Workbench","Banco da lavoro"],furnace:["Furnace","Fornace"],oven:["Pizza Oven","Forno a legna"],chest:["Chest","Cassa"]};
function openUI(mode,arg){ui={mode,arg};if(TCH.on)locked=false;if(document.pointerLockElement)document.exitPointerLock();mouseL=mouseR=false;for(const k in keys)keys[k]=false;drawUI()}
function closeUI(){if(!ui)return;if(CUR){giveOrDrop(CUR.id,CUR.c,CUR.d);CUR=null}const m=ui.mode;ui=null;uiEl().innerHTML="";uiEl().className="dcui";$("dccur").innerHTML="";if(m!=="dead"&&running)lock()}
function drawUI(){if(!ui)return;const m=ui.mode,el=uiEl();el.className="dcui on";let h="";
  if(m==="inv"||m==="bench"||m==="furnace"||m==="oven"){const st=m==="inv"?"":m;h=`<div class="dcp wide"><div class="dcpl"><h3>${N(TITLE[m])}</h3>${invGrid()}<p class="dchint">${L("Click to pick up and drop. Right-click: half or one. Shift-click: move. Drag items out of the window to throw them.","Clic per prendere e posare. Destro: metà o uno. Shift-clic: sposta. Trascina fuori per buttare.")}</p></div>
    ${P.creative&&m==="inv"?`<div class="dcpr"><h3>${L("Every block","Tutti i blocchi")} <small>${L("click to take a stack · shift-click straight to your bag","clic per prendere · shift-clic nella borsa")}</small></h3><div class="dcpal">${Object.keys(ICONPOS).map(id=>`<div class="dcs" data-pal="${id}" title="${iname(+id)}">${icoHTML(+id)}</div>`).join("")}</div><div class="dcbtns"><button data-a="clearinv">${L("Empty my bag","Svuota la borsa")}</button></div></div>`:`<div class="dcpr"><h3>${L("Crafting","Creazione")} <small>${N(STN[st])}${m==="inv"?" · "+L("use a Workbench for tools","usa un Banco per gli attrezzi"):""}</small></h3>${craftHTML(st)}</div>`}<button class="dcx" data-a="close">✕</button></div>`}
  else if(m==="chest"){const c=CHESTS[ui.arg]||(CHESTS[ui.arg]=Array(27).fill(null));let g=`<div class="dcgrid">`;for(let i=0;i<27;i++)g+=slotHTML(c[i],"c"+i);g+="</div>";h=`<div class="dcp"><h3>${N(TITLE.chest)}</h3>${g}<h3>${N(TITLE.inv)}</h3>${invGrid()}<button class="dcx" data-a="close">✕</button></div>`}
  else if(m==="trade"){const v=ui.arg,k=v.k||0;h=`<div class="dcp trade"><div class="dctv"><canvas id="dcface" width="96" height="96"></canvas><div><h3>${N(VNAME[k])}</h3><p>${L("Sell me your goods for real Duecks, or spend your Duecks on mine.","Vendimi la tua roba per Dueck veri, o spendi i tuoi Dueck per la mia.")}</p><p class="dcbal">${L("Your Duecks","I tuoi Dueck")}: <b>${fmt(S.d)}</b></p></div></div>
    <div class="dcoff">${OFF[k].map((o,i)=>{const[t,id,n,a,mm]=o,p=payOf(a,mm),have=countOf(id),ok=t==="s"?have>=n:S.d>=p;return`<button class="dco ${t}${ok?" ok":""}" data-o="${i}"><span class="dctag">${t==="s"?L("SELL","VENDI"):L("BUY","COMPRA")}</span>${icoHTML(id)}<span class="dcon">${iname(id)} ×${n}${t==="s"?`<small>${L("you have","ne hai")} ${have}</small>`:""}</span><b>${t==="s"?"+":"−"}${fmt(p)}</b></button>`}).join("")}</div><button class="dcx" data-a="close">✕</button></div>`}
  else if(m==="pause"){const z=dcS();h=`<div class="dcp menu"><h2>Dueck<i>Craft</i></h2><div class="dcqs">${QD.map((q,i)=>`<div class="${i<Q_?"done":i===Q_?"now":""}">${i<Q_?"✓":i+1}. ${N(q.n)}</div>`).join("")}</div>
    ${P.creative?`<p class="dchint" style="margin:10px auto 0!important;text-align:center">${L("Creative mode: fly by tapping Space twice, every block is free in your bag (E), nothing can hurt you. Quests, ores and trades pay no Duecks while it is on.","Modalità creativa: vola premendo due volte Spazio, ogni blocco è gratis nella borsa (E), niente ti fa male. Missioni, minerali e scambi non pagano Dueck finché è attiva.")}</p>`:""}<div class="dcbtns"><button data-a="resume" class="big">${L("Back to the island","Torna sull'isola")}</button><button data-a="map">🗺 ${L("Map","Mappa")} (M)</button><button data-a="creative">${P.creative?"🎨 "+L("Creative: ON","Creativa: ON"):"⚔️ "+L("Survival","Sopravvivenza")}</button><button data-a="third">${P.third?L("First person","Prima persona"):L("Third person","Terza persona")} (V)</button><button data-a="quit">${L("Save & back to the shop","Salva e torna al negozio")}</button></div>
    <label class="dcset">${L("Mouse speed","Velocità mouse")}<input type="range" min="8" max="60" value="${Math.round(sens*10000)}" data-set="sens"></label><label class="dcset">${L("View distance","Distanza visiva")}<input type="range" min="60" max="220" value="${rdist}" data-set="rdist"></label>
    <p class="dchint">${L("WASD move · Space jump · Shift sneak · Ctrl sprint · Left click mine/attack · Right click place/use · E inventory · Q drop · 1-9 or wheel pick · M map · V camera · F3 info","WASD muoviti · Spazio salta · Shift accovacciati · Ctrl corri · Sinistro scava/attacca · Destro piazza/usa · E inventario · Q butta · 1-9 o rotella · M mappa · V camera · F3 info")}</p>
    <p class="dcst">${L("Duecks earned here","Dueck guadagnati qui")}: <b>${fmt(z.earned)}</b> · ${L("Day","Giorno")} ${DAYN+1} · <button data-a="newworld" class="lnk">${L("New island…","Nuova isola…")}</button></p></div>`}
  else if(m==="dead"){h=`<div class="dcp menu dead"><h2>${L("You fainted!","Sei svenuto!")}</h2><p>${L("Don't worry: you keep everything you were carrying.","Tranquillo: tieni tutto quello che avevi.")}</p><div class="dcbtns"><button data-a="respawn" class="big">${L("Wake up","Svegliati")}</button><button data-a="quit">${L("Back to the shop","Torna al negozio")}</button></div></div>`}
  else if(m==="map"){h=`<div class="dcp map"><h3>${L("Isola di Dueck","Isola di Dueck")}</h3><canvas id="dcmap" width="512" height="512"></canvas><button class="dcx" data-a="close">✕</button></div>`}
  else if(m==="confirm"){h=`<div class="dcp menu"><h2>${L("A brand new island?","Un'isola nuova?")}</h2><p>${L("This world and everything you built on it will be gone. Your quests and Duecks earned are kept.","Questo mondo e tutto quello che ci hai costruito sparirà. Missioni e Dueck guadagnati restano.")}</p><div class="dcbtns"><button data-a="pause">${L("Keep this one","Tieni questa")}</button><button data-a="doNew" class="big red">${L("New island","Nuova isola")}</button></div></div>`}
  el.innerHTML=h;
  if(m==="trade"){const c=$("dcface").getContext("2d");if(IMG.dueck)c.drawImage(IMG.dueck,48,30,110,110,0,0,96,96)}if(m==="map")drawMap()}
let MAPC=null;
function drawMap(){const c=$("dcmap"),g=c.getContext("2d");if(!MAPC){MAPC=document.createElement("canvas");MAPC.width=WX;MAPC.height=WZ;}const mg=MAPC.getContext("2d"),im=mg.createImageData(WX,WZ);const col={};
  const avg=t=>{if(col[t])return col[t];let r=0,gg=0,b=0,n=0;for(let i=0;i<256;i++){const a=TEXDATA[t*1024+i*4+3];if(a<128)continue;r+=TEXDATA[t*1024+i*4];gg+=TEXDATA[t*1024+i*4+1];b+=TEXDATA[t*1024+i*4+2];n++}return col[t]=n?[r/n,gg/n,b/n]:[0,0,0]};
  for(let z=0;z<WZ;z++)for(let x=0;x<WX;x++){let y=WY-1,id=0;for(;y>0;y--){id=W[idx(x,y,z)];if(id&&id!==28)break}const d=BD[id];let c_=d&&d.tl?avg(d.tl[0]):[0,0,0];if(id===7){const dd=SEA-HM[z*WX+x];c_=[40-dd*2,110-dd*3,190-dd*2]}
    let yw=y;if(x>0){let y2=WY-1;for(;y2>0;y2--){const q=W[idx(x-1,y2,z)];if(q&&q!==28)break}yw=y2}const sh=id===7?1:1+(y-yw)*.08+(y-40)*.006;const o=(z*WX+x)*4;im.data[o]=c_[0]*sh;im.data[o+1]=c_[1]*sh;im.data[o+2]=c_[2]*sh;im.data[o+3]=255}
  mg.putImageData(im,0,0);g.imageSmoothingEnabled=false;g.drawImage(MAPC,0,0,512,512);const K=512/WX;
  const pin=(x,z,t,c)=>{g.fillStyle=c;g.beginPath();g.arc(x*K,z*K,6,0,TAU);g.fill();g.font="700 13px 'DM Sans',sans-serif";g.textAlign="center";g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.7)";g.strokeText(t,x*K,z*K-11);g.fillStyle="#fff";g.fillText(t,x*K,z*K-11)};
  pin(VIL[0],VIL[1],L("Village","Paese"),"#ffd84a");pin(VIL2[0],VIL2[1],L("Fishing village","Borgo marinaro"),"#ffd84a");pin(RU[0],RU[1],L("Ruins","Rovine"),"#e8e0d0");pin(VC[0],VC[1],L("Volcano","Vulcano"),"#ff6a2a");if(Q_>=18)pin(GOL[0],GOL[2],L("Buried hall","Sala sepolta"),"#c070ff");if(P.spawn)pin(P.spawn[0],P.spawn[2],L("Bed","Letto"),"#7cf");
  for(const v of VESPAS)pin(v.x,v.z,"🛵","#d8262b");
  g.save();g.translate(P.x*K,P.z*K);g.rotate(-P.yaw);g.fillStyle="#fff";g.strokeStyle="#000";g.lineWidth=2;g.beginPath();g.moveTo(0,-10);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.stroke();g.fill();g.restore()}
function slotRef(k){if(k[0]==="i")return[INV,+k.slice(1)];const c=CHESTS[ui.arg];return[c,+k.slice(1)]}
function clickSlot(k,right,shift){const[A,i]=slotRef(k);let s=A[i];
  if(shift&&s){A[i]=null;if(ui.mode==="chest"){if(k[0]==="i"){const c=CHESTS[ui.arg];let left=s.c;const ms=maxStack(s.id);for(let j=0;j<27&&left;j++)if(c[j]&&c[j].id===s.id&&c[j].c<ms&&ms>1){const t=Math.min(left,ms-c[j].c);c[j].c+=t;left-=t}for(let j=0;j<27&&left;j++)if(!c[j]){c[j]={id:s.id,c:left,d:s.d};left=0}if(left)A[i]={id:s.id,c:left,d:s.d}}else{const left=addItem(s.id,s.c,s.d);if(left)A[i]={id:s.id,c:left,d:s.d}}}
    else{const hot=i<9,rng=hot?[9,36]:[0,9];let left=s.c;const ms=maxStack(s.id);for(let j=rng[0];j<rng[1]&&left;j++)if(INV[j]&&INV[j].id===s.id&&INV[j].c<ms&&ms>1){const t=Math.min(left,ms-INV[j].c);INV[j].c+=t;left-=t}for(let j=rng[0];j<rng[1]&&left;j++)if(!INV[j]){INV[j]={id:s.id,c:left,d:s.d};left=0}if(left)A[i]={id:s.id,c:left,d:s.d}}
    SFX.chip&&SFX.chip();drawUI();return}
  if(!CUR){if(!s)return;if(right&&s.c>1){const h=Math.ceil(s.c/2);CUR={id:s.id,c:h,d:s.d};s.c-=h}else{CUR=s;A[i]=null}}
  else if(!s){if(right){A[i]={id:CUR.id,c:1,d:CUR.d};CUR.c--;if(!CUR.c)CUR=null}else{A[i]=CUR;CUR=null}}
  else if(s.id===CUR.id&&maxStack(s.id)>1){const ms=maxStack(s.id);if(right){if(s.c<ms){s.c++;CUR.c--;if(!CUR.c)CUR=null}}else{const t=Math.min(CUR.c,ms-s.c);s.c+=t;CUR.c-=t;if(!CUR.c)CUR=null}}
  else{A[i]=CUR;CUR=s}SFX.chip&&SFX.chip();drawUI();drawCur()}
function drawCur(){$("dccur").innerHTML=CUR?icoHTML(CUR.id)+(CUR.c>1?`<b>${CUR.c}</b>`:""):""}
function craft(ri,many){const r=RC[ri];let n=0;while(canCraft(r)&&n<(many?16:1)){for(const[id,c]of r.ins)takeItem(id,c);giveOrDrop(r.o,r.c);ST.crafted[r.o]=(ST.crafted[r.o]||0)+r.c;n++}
  if(n){SFX.tone(520,.08,"triangle",.06);SFX.tone(780,.1,"triangle",.05,.06);if(r.o===285)say("🍕 "+L("Fresh from the oven!","Appena sfornata!"))}drawUI()}
function trade(oi){if(P.creative){say(L("Villagers don't trade in creative mode.","I paesani non commerciano in modalità creativa."));return}const v=ui.arg,o=OFF[v.k||0][oi],[t,id,n,a,mm]=o,p=payOf(a,mm);
  if(t==="s"){if(countOf(id)<n)return;takeItem(id,n);earn(p);dcS().earned+=p;SFX.coin&&SFX.coin();say("💰 +"+fmt(p)+" Duecks")}
  else{if(S.d<p){SFX.lose&&SFX.lose();return}S.d-=p;S.spent=(S.spent||0)+p;giveOrDrop(id,n);SFX.coin&&SFX.coin()}drawUI()}
// ---------- save / load ----------
const dcS=()=>{if(!S.dc||typeof S.dc!=="object"||Array.isArray(S.dc))S.dc={};const z=S.dc;for(const k of["earned","q","days","king","golem"])z[k]=Math.max(0,Math.floor(+z[k]||0));return z};
function saveWorld(){if(!W||!running&&!loaded)return;try{const ed=[];for(const[i,id]of ED)ed.push(i.toString(36)+":"+id.toString(36));
  const o={v:2,cr:P.creative?1:0,fl:P.flying?1:0,seed:SEED,ed:ed.join(","),inv:INV.map(s=>s?[s.id,s.c,s.d|0]:0),p:[+P.x.toFixed(2),+P.y.toFixed(2),+P.z.toFixed(2),+P.yaw.toFixed(3),+P.pit.toFixed(3)],hp:P.hp,food:P.food,sp:P.spawn,tod:TOD,dn:DAYN,q:Q_,st:ST,
    ch:Object.fromEntries(Object.entries(CHESTS).map(([k,c])=>[k,c.map(s=>s?[s.id,s.c,s.d|0]:0)])),vs:VESPAS.map(v=>[v.x,v.y,v.z,v.yaw]),th:P.third?1:0,sens,rdist};
  localStorage.setItem(WK,JSON.stringify(o));const z=dcS();z.q=Math.max(z.q,Q_);z.days=Math.max(z.days,DAYN);z.king=ST.king||0;z.golem=ST.golem||0}catch(e){say(L("Couldn't save the world: browser storage is full.","Impossibile salvare: memoria del browser piena."))}}
function loadSave(){try{const o=JSON.parse(localStorage.getItem(WK));if(o&&o.v===2&&o.seed)return o}catch(e){}return null}
const sl=a=>Array.isArray(a)&&a[0]>0&&(a[0]<NB||IT_[a[0]])&&a[1]>0?{id:a[0],c:Math.min(a[1],maxStack(a[0])),d:a[2]||0}:null;
// ---------- loop ----------
let running=false,loaded=false,raf=0,lastT=0,fps=60,saveT=0,IMG={},openState="",nightSeen=false,musicT=40,amb=0;
function frame(now){if(!running)return;raf=requestAnimationFrame(frame);let dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;fps=lerp(fps,1/Math.max(dt,.001),.05);
  const sim=!ui||ui.mode==="trade"||ui.mode==="inv"||ui.mode==="bench"||ui.mode==="chest"||ui.mode==="furnace"||ui.mode==="oven";
  const paused=(!locked&&!ui)||(ui&&(ui.mode==="pause"||ui.mode==="map"||ui.mode==="confirm"));
  if(!paused&&sim||ui&&ui.mode==="dead"){T+=dt;const e=env();
    const prevSun=sunDir()[1];TOD+=dt/900;if(TOD>=1){TOD-=1;DAYN++}const sy=sunDir()[1];if(sy<-.05)nightSeen=true;if(prevSun<=0&&sy>0&&nightSeen){nightSeen=false;ST.nights=(ST.nights||0)+1;if(!P.dead)say("🌅 "+L("Good morning! You made it through the night.","Buongiorno! Hai superato la notte."))}
    RAINT-=dt;if(RAINT<=0){RAINT=120+Math.random()*300;rainOn=!rainOn&&Math.random()<.6}RAIN=lerp(RAIN,rainOn?1:0,dt*.25);
    if(sleepT>0){sleepT-=dt;if(sleepT<=0){TOD=.01;DAYN++;nightSeen=false;ST.nights=(ST.nights||0)+1;say("🌅 "+L("Rise and shine!","Buongiorno!"));for(const m of MOBS.slice())if(HOST[m.t]&&m.t!=="king"&&m.t!=="golem")MOBS.splice(MOBS.indexOf(m),1)}}
    else{updPlayer(dt);updInteract(dt)}updMobs(dt,e.day);spawning(dt,e.day);updItems(dt);updPart(dt);updProj(dt);quests(dt);weather(dt,e);ambience(dt,e);
    if(Math.random()<dt*3)tickBlocks();fxTick(dt);for(const v of VESPAS){if(P.ride!==v){v.vy-=26*dt;v.vx*=.9;v.vz*=.9;moveE(v,dt,.45,1.1)}}
    saveT+=dt;if(saveT>45){saveT=0;saveWorld()}}
  unT+=dt;if(unT>2){unT=0;meshR=rdist+24;unload(P.x,P.z,rdist+80)}remesh(6,P.x,P.y,P.z,40*40);const st=render();drawHUD(st,dt)}
let rainOn=false;
function fxTick(dt){const sx0=Math.max(0,(P.x>>4)-2),sx1=Math.min(NSX-1,(P.x>>4)+2),sz0=Math.max(0,(P.z>>4)-2),sz1=Math.min(NSZ-1,(P.z>>4)+2),sy0=Math.max(0,(P.y>>4)-1),sy1=Math.min(NSY-1,(P.y>>4)+1);
  for(let a=sx0;a<=sx1;a++)for(let c=sz0;c<=sz1;c++)for(let b=sy0;b<=sy1;b++){const f=secAt(a,b,c).fx;if(!f)continue;for(let i=0;i<f.length;i+=4){const x=f[i],y=f[i+1],z=f[i+2],id=f[i+3];
    if(id===32){if(Math.random()<dt*6)PART.push({x:x+.5+(Math.random()-.5)*.06,y:y+.7,z:z+.5+(Math.random()-.5)*.06,vx:0,vy:.35+Math.random()*.3,vz:0,life:.35+Math.random()*.25,tex:Math.random()<.5?TL.spark_y:TL.spark_o,u:0,v:0,sz:.05,g:0,full:1,glow:1});
      if(Math.random()<dt*1.5)PART.push({x:x+.5,y:y+.85,z:z+.5,vx:(Math.random()-.5)*.1,vy:.6,vz:(Math.random()-.5)*.1,life:1.2,tex:TL.smoke,u:0,v:0,sz:.07,g:0,full:1})}
    else if(id===35){if(Math.random()<dt*.8)PART.push({x:x+.5,y:y+1.1,z:z+.5,vx:(Math.random()-.5)*.2,vy:.8,vz:(Math.random()-.5)*.2,life:1.6,tex:TL.smoke,u:0,v:0,sz:.12,g:0,full:1})}
    else if(Math.random()<dt*.05){for(let k=0;k<4;k++)PART.push({x:x+Math.random(),y:y+.95,z:z+Math.random(),vx:(Math.random()-.5)*2,vy:3+Math.random()*2,vz:(Math.random()-.5)*2,life:.9,tex:TL.spark_o,u:0,v:0,sz:.06,g:9,full:1,glow:1})}}}}
function weather(dt,e){if(RAIN<.2)return;const b=BIO[cl(Math.floor(P.z),0,WZ-1)*WX+cl(Math.floor(P.x),0,WX-1)],snow=b===3,n=Math.floor(RAIN*(snow?40:90)*dt*6);
  for(let i=0;i<n;i++){const x=P.x+(Math.random()-.5)*36,z=P.z+(Math.random()-.5)*36,ty=topY(x,z);if(ty<0||ty>P.y+20)continue;const y=Math.max(ty,P.y)+8+Math.random()*10;
    PART.push(snow?{x,y,z,vx:(Math.random()-.5),vy:-2,vz:(Math.random()-.5),life:4,tex:TL.snowf,u:0,v:0,sz:.06,g:0,full:1,glow:0}:{x,y,z,vx:0,vy:-24,vz:0,life:.7,tex:TL.rain,u:0,v:0,sz:.16,g:0,full:1})}
  amb-=dt;if(amb<=0&&!snow){amb=.3;SFX.hiss(.4,3000+Math.random()*2000,.4,.012*RAIN)}}
function ambience(dt,e){musicT-=dt;if(musicT<=0){musicT=70+Math.random()*90;const sc=[392,440,494,523,587,659,698,784],root=[0,3,4,0][Math.floor(Math.random()*4)];
    for(let i=0;i<12;i++){const f=sc[(root+[0,2,4,7,4,2][i%6]+(i>5?1:0))%8]*(e.dayf<.3?.5:1);SFX.tone(f,.5,"triangle",.022,i*.32);if(i%3===0)SFX.tone(f/2,.9,"sine",.02,i*.32)}}
  if(e.dayf<.25&&Math.random()<dt*.5){SFX.tone(4200+Math.random()*600,.04,"sine",.006);SFX.tone(4300,.04,"sine",.006,.08)}}
function tickBlocks(){for(let k=0;k<40;k++){const x=Math.floor(P.x+(Math.random()-.5)*64),z=Math.floor(P.z+(Math.random()-.5)*64),y=Math.floor(P.y+(Math.random()-.5)*32);if(!inW(x,y,z))continue;const id=W[idx(x,y,z)],d=BD[id];if(!d||!d.crop)continue;
  if(d.crop>0){if(Math.random()<.35)setB(x,y,z,d.crop,true)}else if(d.crop===-1&&Math.random()<.25){setB(x,y,z,0,true);olive(x,y,z);for(let a=-4;a<=4;a++)for(let b=-1;b<=8;b++)for(let c=-4;c<=4;c++){const i=idx(x+a,y+b,z+c);if(inW(x+a,y+b,z+c)&&W[i])ED.set(i,W[i])}relight(x,z);for(let a=-4;a<=4;a+=4)for(let c=-4;c<=4;c+=4)for(let b=0;b<=8;b+=4)markDirty(x+a,y+b,z+c)}}}
// ---------- input ----------
function lock(){if(TCH.on){if(!P.dead&&!ui)locked=true;return}if(!P.dead&&!ui){try{const p=cv.requestPointerLock({unadjustedMovement:true});if(p&&p.catch)p.catch(()=>{try{cv.requestPointerLock()}catch(e){}})}catch(e){try{cv.requestPointerLock()}catch(e2){}}}}
let lostT=0;
function onLockChange(){locked=document.pointerLockElement===cv;if(!locked){lostT=performance.now();mouseL=mouseR=false;for(const k in keys)keys[k]=false;if(!ui&&running&&!P.dead)openUI("pause")}}
function onKey(e){if(!running)return;if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=="range")return;const c=e.code;e.stopPropagation();
  if(e.type==="keyup"){keys[c]=false;if(c==="KeyW")P.sprintLatch=false;return}
  if(c==="Escape"){e.preventDefault();if(ui&&ui.mode==="pause"){if(performance.now()-lostT>600)closeUI();return}if(ui&&ui.mode!=="dead"){if(ui.mode==="map"||ui.mode==="confirm")openUI("pause");else closeUI()}return}
  if(ui){if(c==="KeyE"&&/inv|bench|furnace|oven|chest|trade/.test(ui.mode)){e.preventDefault();closeUI()}else if(c==="KeyM"&&ui.mode==="map"){closeUI()}return}
  if(!locked)return;e.preventDefault();if(keys[c]&&!e.repeat)return;
  if(c==="Space"&&!e.repeat&&P.creative){if(T-(P.lastSp||-9)<.3){P.flying=!P.flying;P.vy=0;say(P.flying?L("Flying! Space up, Shift down.","Voli! Spazio su, Shift giù."):L("Landed.","Atterrato."),2)}P.lastSp=T}
  if(c==="KeyW"&&!e.repeat){if(T-(P.lastW||-9)<.28)P.sprintLatch=true;P.lastW=T}
  keys[c]=true;
  if(/^Digit[1-9]$/.test(c)){SEL=+c.slice(5)-1;hudDirty=1}
  else if(c==="KeyE")openUI(nearStation()||"inv");else if(c==="KeyM")openUI("map");else if(c==="KeyV"||c==="F5"){P.third=!P.third}else if(c==="F3")dbg=!dbg;
  else if(c==="KeyQ"){const h=held();if(h){const f=camBasis(P.yaw,P.pit).f,n=e.ctrlKey?h.c:1;ITEMS.push({x:P.x+f[0]*.6,y:P.y+1.4,z:P.z+f[2]*.6,vx:f[0]*5,vy:f[1]*5+2,vz:f[2]*5,id:h.id,c:n,d:h.d,age:-.8});h.c-=n;if(!h.c)INV[SEL]=null}}}
function nearStation(){return null}
function tcfg(){const lk=(x,y)=>{P.yaw-=x*sens;P.pit=cl(P.pit-y*sens,-1.55,1.55)};return{host:$("dcw"),active:()=>running&&!ui&&locked&&!P.dead,look:lk,ls:1.3,sprint:v=>{if(v)P.sprintLatch=true},btns:[
  {l:"<b>⛏</b>",big:1,r:26,b:40,hold:1,look:1,fn:v=>{if(v){mouseL=true;leftClick()}else mouseL=false}},
  {l:"<b>▣</b><small>"+L("PLACE","METTI")+"</small>",r:124,b:20,hold:1,look:1,fn:v=>{if(v){mouseR=true;placeRep=0}else mouseR=false}},
  {l:"<b>⤒</b><small>"+L("JUMP","SALTA")+"</small>",k:" ",r:118,b:92},
  {l:"<b>🎒</b>",r:34,b:136,k:"e"},
  {l:"<b>⇩</b><small>"+L("SNEAK","ACCOVACCIATI")+"</small>",r:194,b:30,k:"shift"},
  {l:"<b>‹</b>",sm:1,r:196,b:104,fn:v=>{if(v){SEL=(SEL+8)%9;hudDirty=1}}},{l:"<b>›</b>",sm:1,r:244,b:96,fn:v=>{if(v){SEL=(SEL+1)%9;hudDirty=1}}},
  {l:"<b>⇣</b>",sm:1,r:110,b:164,k:"q"},
  {l:"<b>🗺</b>",sm:1,c:52,t:8,k:"m"},{l:"<b>🎥</b>",sm:1,c:-52,t:8,k:"v"},
  {l:"<b>❚❚</b>",sm:1,c:0,t:8,fn:v=>{if(v)openUI("pause")}}]}}
function onMouse(e){if(!running)return;if(e.type==="mousedown"){if(ui){return}if(!locked){if(e.target===cv||e.target===hud)lock();return}e.preventDefault();if(e.button===0){mouseL=true;leftClick()}else if(e.button===2){mouseR=true;placeRep=0}}
  else if(e.type==="mouseup"){if(e.button===0)mouseL=false;else if(e.button===2)mouseR=false}
  else if(e.type==="mousemove"){if(locked&&!ui){P.yaw-=e.movementX*sens;P.pit=cl(P.pit-e.movementY*sens,-1.55,1.55)}if(CUR){const c=$("dccur");c.style.left=e.clientX+"px";c.style.top=e.clientY+"px"}}}
function onWheel(e){if(!running||ui||!locked)return;e.preventDefault();SEL=(SEL+(e.deltaY>0?1:-1)+9)%9}
function onUIClick(e){const right=e.button===2;const s=e.target.closest("[data-s]");if(s){e.preventDefault();clickSlot(s.dataset.s,right,e.shiftKey);return}
  const pl=e.target.closest("[data-pal]");if(pl){if(e.type!=="click")return;const id=+pl.dataset.pal;if(e.shiftKey)addItem(id,maxStack(id));else CUR={id,c:maxStack(id),d:IT_[id]&&IT_[id].dur||0};drawUI();drawCur();return}
  if(e.type!=="click")return;const r=e.target.closest("[data-r]");if(r){craft(+r.dataset.r,e.shiftKey);return}const o=e.target.closest("[data-o]");if(o){trade(+o.dataset.o);return}
  const a=e.target.closest("[data-a]");if(!a)return;const k=a.dataset.a;SFX.chip&&SFX.chip();
  if(k==="close"||k==="resume")closeUI();else if(k==="map")openUI("map");else if(k==="third"){P.third=!P.third;drawUI()}else if(k==="quit")closeDC();else if(k==="newworld")openUI("confirm");else if(k==="clearinv"){INV.fill(null);CUR=null;drawUI();drawCur()}else if(k==="creative"){P.creative=!P.creative;if(!P.creative)P.flying=false;drawUI()}else if(k==="pause")openUI("pause");
  else if(k==="doNew"){try{localStorage.removeItem(WK)}catch(_){}closeUI();running=false;cancelAnimationFrame(raf);startWorld(null)}
  else if(k==="respawn"){P.dead=false;P.hp=20;P.food=Math.max(P.food,14);P.air=10;const s=P.spawn&&gB(Math.floor(P.spawn[0]),Math.floor(P.spawn[1])-1,Math.floor(P.spawn[2]))===38?P.spawn:START;P.x=s[0];P.y=s[1];P.z=s[2];P.vx=P.vy=P.vz=0;
    for(const m of MOBS.slice())if(HOST[m.t]&&m.t!=="king"&&m.t!=="golem"&&Math.hypot(m.x-P.x,m.z-P.z)<30)MOBS.splice(MOBS.indexOf(m),1);if(BOSS){BOSS.awake=0;BOSS.hp=HP[BOSS.t];BOSS=null}closeUI()}}
// ---------- start / open / close ----------
let START=[0,0,0];
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function loading(p,t){uiEl().className="dcui on";uiEl().innerHTML=`<div class="dcload"><h2>Dueck<i>Craft</i></h2><div class="dcbar"><span style="width:${Math.round(p*100)}%"></span></div><p>${t}</p></div>`}
const tick=()=>new Promise(r=>setTimeout(r,0));
async function startWorld(o){loaded=false;running=false;ui=null;
  SEED=o?o.seed:(Math.floor(Math.random()*1e9)+1);ED=new Map();VILL.length=0;MOBS=[];ITEMS=[];PART=[];PROJ=[];VESPAS=[];CHESTS={};BOSS=null;msgs=[];
  if(o&&o.ed)for(const p of o.ed.split(",")){if(!p)continue;const[a,b]=p.split(":");const i=parseInt(a,36),id=parseInt(b,36);if(i>=0&&i<WX*WY*WZ&&id>=0&&id<NB)ED.set(i,id)}
  const G_=gen(p=>{});const lbl=[L("Raising the island…","Sollevo l'isola…"),L("Carving caves and mozzarella caverns…","Scavo grotte e caverne di mozzarella…"),L("Hiding ores and marble…","Nascondo minerali e marmo…"),L("Lighting the volcano…","Accendo il vulcano…"),L("Planting olive trees and vineyards…","Pianto ulivi e vigneti…"),L("Building the village…","Costruisco il paese…"),L("Letting the sun in…","Faccio entrare il sole…")];
  for(let i=0;i<G_.n;i++){loading(i/(G_.n+2),lbl[i]||"…");await tick();if(i===G_.n-1)for(const[k,id]of ED)W[k]=id;G_.step()}
  // start point: a hill east of the village, looking at it
  const sx=VIL[0]+40,sz=VIL[1]-6;START=[sx+.5,Math.max(SEA+1,topY(sx,sz)),sz+.5];
  P.x=START[0];P.y=START[1];P.z=START[2];P.yaw=Math.atan2(-(VIL[0]-sx),-(VIL[1]-sz));P.pit=-.12;P.hp=20;P.food=20;P.air=10;P.dead=false;P.spawn=null;P.ride=null;P.vx=P.vy=P.vz=0;
  P.creative=false;P.flying=false;INV=Array(36).fill(null);TOD=.04;DAYN=0;Q_=Math.min(dcS().q,QD.length);ST={mined:{},crafted:{},kills:{},placed:0};
  if(o){if(Array.isArray(o.p)&&o.p.every(isFinite)){[P.x,P.y,P.z,P.yaw,P.pit]=o.p}P.hp=cl(+o.hp||20,1,20);P.food=cl(+o.food||20,0,20);if(Array.isArray(o.sp))P.spawn=o.sp;TOD=cl(+o.tod||0,0,.999);DAYN=Math.max(0,o.dn|0);Q_=cl(o.q|0,0,QD.length);
    if(o.st&&typeof o.st==="object")ST=Object.assign(ST,o.st);for(const k of["mined","crafted","kills"])if(!ST[k]||typeof ST[k]!=="object")ST[k]={};
    if(Array.isArray(o.inv))for(let i=0;i<36;i++)INV[i]=sl(o.inv[i]);if(o.ch&&typeof o.ch==="object")for(const k in o.ch)if(Array.isArray(o.ch[k]))CHESTS[k]=Array.from({length:27},(_,i)=>sl(o.ch[k][i]));
    if(Array.isArray(o.vs))for(const v of o.vs)if(Array.isArray(v)&&v.every(isFinite))VESPAS.push({t:"vespa",x:v[0],y:v[1],z:v[2],yaw:v[3],vx:0,vy:0,vz:0,hp:1});P.third=!!o.th;P.creative=!!o.cr;P.flying=!!o.fl;if(o.sens)sens=cl(+o.sens,.0008,.006);if(o.rdist)rdist=cl(+o.rdist,60,220)}
  else{INV[0]={id:285,c:3,d:0};INV[1]={id:32,c:8,d:0};for(const k in GENCH){const c=Array(27).fill(null);GENCH[k].forEach(([id,n],i)=>c[i*3]={id,c:n,d:IT_[id]&&IT_[id].dur||0});CHESTS[k]=c}}
  for(const s of SEC){for(const k of["","w"])if(s[k+"vao"]){gl.deleteVertexArray(s[k+"vao"]);gl.deleteBuffer(s[k+"buf"])}}
  initSections();meshR=rdist+24;const all=SEC.length;let k=0;
  for(;;){const before=dirtyN;remesh(30,P.x,P.y,P.z,0);k++;loading((G_.n+(1-dirtyN/all))/(G_.n+2),L("Building the view…","Preparo la vista…"));await tick();if(!dirtyN||before===dirtyN||k>400)break;let near=0;for(const s of SEC)if(s.dirty&&Math.hypot(s.sx*16+8-P.x,s.sz*16+8-P.z)<rdist)near++;if(!near)break}
  loaded=true;running=true;uiEl().innerHTML="";uiEl().className="dcui";openUI("pause");
  if(!o)say(L("Welcome to Isola di Dueck! Follow the quest at the top left.","Benvenuto sull'Isola di Dueck! Segui la missione in alto a sinistra."),8);
  lastT=performance.now();raf=requestAnimationFrame(frame)}
function resize(){if(!cv)return;const D=TCH.on?1:Math.min(1.5,devicePixelRatio||1),D2=Math.min(2,devicePixelRatio||1);cv.width=Math.round(innerWidth*D);cv.height=Math.round(innerHeight*D);hud.width=Math.round(innerWidth*D2);hud.height=Math.round(innerHeight*D2)}
let ready=false,isOpen=false;
async function openDC(){closeAllWins();hideTip&&hideTip();isOpen=true;$("dcw").hidden=false;document.documentElement.classList.add("dcon");
  if(!PCOK){uiEl().className="dcui on";uiEl().innerHTML=`<div class="dcp menu"><h2>Dueck<i>Craft</i></h2><p>${L("DueckCraft is a full 3D world and needs a computer with a mouse and keyboard. Open the game on a PC to play it.","DueckCraft è un mondo 3D completo e serve un computer con mouse e tastiera. Apri il gioco su un PC per giocarci.")}</p><div class="dcbtns"><button data-a="quit" class="big">${L("Back to the shop","Torna al negozio")}</button></div></div>`;return}
  hud=$("dchud");hg=hud.getContext("2d");
  if(!ready){loading(0,L("Loading…","Carico…"));const[a,b,c,d]=await Promise.all([loadImg(FACE),loadImg(DCF.PET),loadImg(DCF.COW),loadImg(DCF.ZOM)]);IMG={dueck:a,pet:b,cow:c,zom:d};FACEIMG=a;
    buildTextures();buildSkins(IMG);try{if(!initGL())throw new Error("no webgl2")}catch(e){uiEl().innerHTML=`<div class="dcp menu"><h2>Dueck<i>Craft</i></h2><p>${L("Your browser couldn't start 3D graphics. Try Chrome, Edge or Firefox with hardware acceleration on.","Il browser non riesce ad avviare la grafica 3D. Prova Chrome, Edge o Firefox con l'accelerazione hardware.")}</p><div class="dcbtns"><button data-a="quit" class="big">OK</button></div></div>`;return}
    buildIcons();ready=true}
  if(TCH.on)TCH.attach(tcfg());resize();if(loaded){running=true;openUI("pause");lastT=performance.now();raf=requestAnimationFrame(frame)}else await startWorld(loadSave())}
function closeDC(){TCH.detach();if(loaded)saveWorld();running=false;cancelAnimationFrame(raf);if(CUR){giveOrDrop(CUR.id,CUR.c,CUR.d);CUR=null}ui=null;if(document.pointerLockElement)document.exitPointerLock();
  isOpen=false;$("dcw").hidden=true;document.documentElement.classList.remove("dcon");uiEl().innerHTML="";typeof renderGames==="function"&&typeof GM!=="undefined"&&GM.open&&renderGames()}
addEventListener("keydown",onKey,true);addEventListener("keyup",onKey,true);
document.addEventListener("pointerlockchange",onLockChange);
addEventListener("mousedown",e=>{if(isOpen)onMouse(e)});addEventListener("mouseup",e=>{if(isOpen)onMouse(e)});addEventListener("mousemove",e=>{if(isOpen)onMouse(e)});
addEventListener("resize",()=>{if(isOpen)resize()});
addEventListener("wheel",e=>{if(isOpen)onWheel(e)},{passive:false});
addEventListener("contextmenu",e=>{if(isOpen)e.preventDefault()});
addEventListener("beforeunload",()=>{if(isOpen&&loaded)saveWorld()});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&isOpen&&loaded)saveWorld()});
setTimeout(()=>{const u=$("dcui");if(!u)return;u.addEventListener("mousedown",e=>{if(e.target.closest("[data-s]"))onUIClick(e)});u.addEventListener("click",onUIClick);
  u.addEventListener("input",e=>{const k=e.target.dataset.set;if(k==="sens")sens=+e.target.value/10000;if(k==="rdist")rdist=+e.target.value})},0);
// ---------- games room card art ----------
function mini(c){const g=c.getContext("2d"),w=c.width,h=c.height;const sk=g.createLinearGradient(0,0,0,h);sk.addColorStop(0,"#5aa0e8");sk.addColorStop(.6,"#bfe0f4");sk.addColorStop(1,"#f3d9a8");g.fillStyle=sk;g.fillRect(0,0,w,h);
  g.fillStyle="#fff4c8";g.beginPath();g.arc(w*.82,h*.2,18,0,TAU);g.fill();g.fillStyle="rgba(255,255,255,.85)";for(const[x,y,s]of[[60,40,1],[180,28,.8],[300,60,.7]]){g.fillRect(x,y,60*s,10*s);g.fillRect(x+10*s,y-8*s,36*s,10*s)}
  g.fillStyle="#6d6a7a";g.beginPath();g.moveTo(w*.55,h*.62);g.lineTo(w*.72,h*.22);g.lineTo(w*.78,h*.22);g.lineTo(w*.98,h*.62);g.fill();g.fillStyle="#ff7a1a";g.fillRect(w*.715,h*.2,w*.07,5);
  const S_=22,ox=w*.42,oy=h*.48;const cub=(i,j,k,top,side,side2)=>{const x=ox+(i-j)*S_,y=oy+(i+j)*S_*.5-k*S_;g.fillStyle=top;g.beginPath();g.moveTo(x,y-S_*.5);g.lineTo(x+S_,y);g.lineTo(x,y+S_*.5);g.lineTo(x-S_,y);g.fill();
    g.fillStyle=side;g.beginPath();g.moveTo(x-S_,y);g.lineTo(x,y+S_*.5);g.lineTo(x,y+S_*1.5);g.lineTo(x-S_,y+S_);g.fill();g.fillStyle=side2;g.beginPath();g.moveTo(x+S_,y);g.lineTo(x,y+S_*.5);g.lineTo(x,y+S_*1.5);g.lineTo(x+S_,y+S_);g.fill()};
  const hgt=(i,j)=>i===2&&j===1?2:i<2&&j<2?1:0;
  for(let s=0;s<10;s++)for(let i=0;i<=s;i++){const j=s-i;if(i>5||j>5)continue;const hh=hgt(i,j);for(let k=-1;k<=hh;k++){const top=k===hh;cub(i,j,k,top?(i+j)%5===0?"#e3d29a":"#6fae3e":"#8a5d3b",top?"#7a5236":"#6e4528",top?"#5e3c22":"#5a3a20")}}
  cub(4,4,1,"#ffd84a","#e0b42a","#c89418");if(FACEIMG){const x=ox,y=oy+8*S_*.5-S_;g.save();g.beginPath();g.moveTo(x-S_,y);g.lineTo(x,y+S_*.5);g.lineTo(x,y+S_*1.5);g.lineTo(x-S_,y+S_);g.clip();g.drawImage(FACEIMG,48,36,104,104,x-S_,y,S_,S_*1.5);g.restore()}
  for(let k=1;k<4;k++)cub(0,3,k,"#b49a70","#6b5a45","#4f4132");for(const[i,j,k]of[[0,3,4],[-1,3,4],[0,2,4],[1,3,4],[0,4,4],[0,3,5]])cub(i,j,k,"#a3b893","#7f9a6a","#5e7a4c");
  g.fillStyle="#fff";g.font="900 30px 'DM Sans',sans-serif";g.textAlign="left";g.lineWidth=5;g.strokeStyle="rgba(0,0,0,.45)";g.strokeText("3D",14,h-16);g.fillText("3D",14,h-16)}
const stats=()=>{const z=dcS();return z};
// the intro's camera crew: real game, scripted shots, on a copy of the save (see js/22-intros.js)
let FCAM=null;
const film={k:"dc",cv:()=>cv,ok:false,ready:()=>film.ok,
 // the world loads behind the opening titles; open() then picks it up where it stands
 pre(){film.ok=false;film.on=1;film.p=openDC().then(()=>{if(!film.on||!loaded)return;cancelAnimationFrame(raf);running=false;uiEl().innerHTML="";uiEl().className="dcui";film.ok=true}).catch(e=>console.error(e))},
 load(){film.sv=[TOD,P.third,P.x,P.y,P.z,RAIN];RAIN=0},
 shot(i){TOD=[.16,.2,.565,.565][i]??.3;film.a=0},
 run(dt,i,q){T+=dt;const V=VIL,gy=(x,z)=>Math.max(SEA+1,topY(x,z)),L_=(e,a)=>{const d=[a[0]-e[0],a[1]-e[1],a[2]-e[2]];FCAM={eye:e,yaw:Math.atan2(-d[0],-d[2]),pit:Math.atan2(d[1],Math.hypot(d[0],d[2]))}};const vx=V[0],vz=V[1],h=gy(vx,vz);
  if(i===0){const x=vx+46-q*34,z=vz+16-q*12;L_([x,gy(x,z)+lerp(3,7,q),z],[vx-6,h+5,vz])}
  if(i===1){const a=.4+q*1.1;L_([vx+Math.cos(a)*26,h+lerp(20,13,q),vz+Math.sin(a)*26],[vx,h+3,vz])}
  if(i>1){const s=sunDir(),l=Math.hypot(s[0],s[2]),x=START[0]-s[0]/l*14,z=START[2]-s[2]/l*14;L_([x,gy(x,z)+6+q*3,z],[x+s[0]*60,gy(x,z)+9+s[1]*46,z+s[2]*60])}
  updMobs(dt,1);updPart(dt);fxTick(dt);meshR=rdist+24;remesh(8,FCAM.eye[0],FCAM.eye[1],FCAM.eye[2],48*48);render()},
 off(){film.on=0;FCAM=null;if(film.sv){[TOD,P.third]=film.sv;RAIN=film.sv[5];film.sv=null}}},
 openAfter=()=>{const p=film.p,held=film.ok;film.p=null;film.ok=false;if(!p)return openDC();if(!held)return p;running=true;openUI("pause");lastT=performance.now();raf=requestAnimationFrame(frame)};
return{film,open:openAfter,close:closeDC,get isOpen(){return isOpen},mini,stats,pcok:PCOK,_dbg:()=>({P,get W(){return W},get MOBS(){return MOBS},get INV(){return INV},get ui(){return ui},get Q(){return Q_},set Q(v){Q_=v},set TOD(v){TOD=v},get TOD(){return TOD},setB,spawnMob,giveOrDrop,openUI,closeUI,breakAt,get SEC(){return SEC},get dirtyN(){return dirtyN},get ST(){return ST},get tgt(){return tgt},keys,saveWorld,VIL,VC,GOL,get fps(){return fps},sunDir,useBlock,rightAct,leftClick,set locked(v){locked=v},get locked(){return locked},get mouseL(){return mouseL},set mouseL(v){mouseL=v},topY,get VESPAS(){return VESPAS},set rain(v){rainOn=v},get TEX(){return{TEXDATA,TNAMES,ICON}},step(n){const e=env();for(let i=0;i<n;i++){T+=.05;updPlayer(.05);updInteract(.05);updMobs(.05,e.day);updItems(.05);updPart(.05);updProj(.05);quests(.05)}},get mine(){return mine}})}})();