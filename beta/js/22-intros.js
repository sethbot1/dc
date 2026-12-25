// ===== Game intros: a live trailer of about 8 seconds for every game in the games room =====
// INTRO.play(key, open) covers the page, runs the real game on a throwaway copy of its save, films it from scripted
// angles, cuts that together with titles, then opens the game underneath and wipes away. There are no pictures or videos here.
// Each game's camera crew is its own `film` object: pre() load, load() set the stage, shot(i) set up a shot, run(dt,i,q) play and draw it, off() put everything back.
const INTRO=(()=>{
const D=8.3,TAU=Math.PI*2;let g,W,H,u,t=0,on=null,P; // g: canvas, u: size unit, P: portrait
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,pr=(a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,R=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7+1.3)*43758.5453;return s-Math.floor(s)};
const o3=k=>1-(1-k)**3,o5=k=>1-(1-k)**5,i3=k=>k*k*k,io=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,bk=k=>1+2.7*(k-1)**3+1.7*(k-1)**2,el=k=>k<=0?0:k>=1?1:2**(-9*k)*Math.sin((k*9-.75)*TAU/3)+1,bo=k=>{const n=7.5625,d=2.75;return k<1/d?n*k*k:k<2/d?n*(k-=1.5/d)*k+.75:k<2.5/d?n*(k-=2.25/d)*k+.9375:n*(k-=2.625/d)*k+.984375};
const T=(en,it)=>L(en,it);
// ---------- drawing helpers ----------
const fill=(c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1};
const grad=(...s)=>{const q=g.createLinearGradient(0,0,0,H);s.forEach((c,i)=>q.addColorStop(i/(s.length-1),c));g.fillStyle=q;g.fillRect(0,0,W,H)};
const poly=(pts,fn)=>{g.save();g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();fn();g.restore()};
const shape=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
const disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()};
const rr=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);g.fill()};
const line=(x0,y0,x1,y1,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
const glow=(x,y,r,c,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,Math.max(1,r));q.addColorStop(0,c);q.addColorStop(1,"transparent");g.globalAlpha=cl(a);g.globalCompositeOperation="lighter";g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.globalCompositeOperation="source-over";g.globalAlpha=1};
const vig=(a=.6,c="0,0,0")=>{const q=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.hypot(W,H)*.56);q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${a})`);g.fillStyle=q;g.fillRect(0,0,W,H)};
const flash=(at,d=.35,c="#fff",a=1)=>{if(t>=at&&t<at+d)fill(c,a*(1-(t-at)/d)**2)};
const bars=(k,c="#000")=>{const h=H*.11*k;g.fillStyle=c;g.fillRect(0,0,W,h);g.fillRect(0,H-h,W,h)};
const shake=(at,p=14,d=.5)=>{const k=t<at||t>at+d?0:(1-(t-at)/d)**2*p*u;return[Math.sin(t*91)*k,Math.cos(t*77)*k]};
function rays(x,y,n,c1,c2,rot){fill(c1);g.fillStyle=c2;const r=Math.hypot(W,H);for(let i=0;i<n;i++){const a=rot+i*TAU/n;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a+TAU/n/2)*r,y+Math.sin(a+TAU/n/2)*r);g.fill()}}
const font=(f,s)=>{g.font=(/^\d/.test(f)?f.replace(" "," "+s+"px "):s+"px "+f)};
// one line of text. o: c fill, s outline, sw outline width, ex extrusion colour, ed its depth, gl glow, al align, a alpha, ls letter spacing
function text(s,x,y,size,f,o={}){if(!s||size<1||(o.a??1)<=0)return;g.save();font(f,size);g.textAlign=o.al||"center";g.textBaseline="middle";g.lineJoin="round";if("letterSpacing"in g)g.letterSpacing=(o.ls||0)*size+"px";g.globalAlpha=cl(o.a??1);
  if(o.max){const w=g.measureText(s).width;if(w>o.max)font(f,size*o.max/w)}
  if(o.ex)for(let i=Math.round((o.ed||.08)*size);i>0;i-=2){g.fillStyle=o.ex;if(o.sw){g.strokeStyle=o.ex;g.lineWidth=o.sw*size;g.strokeText(s,x+i*(o.dx||0),y+i)}g.fillText(s,x+i*(o.dx||0),y+i)}
  if(o.gl){g.shadowColor=o.gl;g.shadowBlur=size*.35}
  if(o.sw){g.strokeStyle=o.s;g.lineWidth=o.sw*size;g.strokeText(s,x,y)}if(o.c!=="none"){g.fillStyle=o.c||"#fff";g.fillText(s,x,y)}g.restore()}
// a title on one or more lines, drawn letter by letter. fn(i,n) gives each letter's move: x,y,r turn,k size,a alpha
function title(lines,cy,big,f,o,fn){if(P&&lines.length===1&&lines[0].includes(" "))lines=lines[0].split(" ");font(f,100);const wd=Math.max(...lines.map(s=>g.measureText(s).width)),sz=Math.min(W*(P?.88:.8)/wd*100,H*big/lines.length),lh=sz*(o.lh||1),n=lines.join("").length;let j=0;
  lines.forEach((s,li)=>{font(f,sz);const tw=g.measureText(s).width;let x=W/2-tw/2;const y=cy+(li-(lines.length-1)/2)*lh;for(let c=0;c<s.length;c++){const pre=g.measureText(s.slice(0,c)).width,w=g.measureText(s[c]).width,q=fn?fn(j,n):{};j++;if(s[c]===" "||(q.a??1)<=0)continue;
    g.save();g.translate(x+pre+w/2+(q.x||0)*sz,y+(q.y||0)*sz);g.rotate(q.r||0);g.scale(q.kx??q.k??1,q.ky??q.k??1);text(s[c],0,0,sz,f,{...o,c:q.c||o.c,a:q.a});g.restore();font(f,sz)}});return sz}
// the loading bar: every game dresses its own
const load=()=>{const k=t/D;return cl(k<.3?k*1.15:k<.55?.345+(k-.3)*.7:k<.8?.52+(k-.55)*1.3:.845+(k-.8)*.9)};
function bar(o={}){const p=load(),w=Math.min(W*.62,460*Math.max(u,.8)),h=(o.h||12)*Math.max(u,.7),x=(W-w)/2,y=H-(o.y||54)*Math.max(u,.75),r=o.r??h/2,m=o.m??3;rr(x-m,y-m,w+m*2,h+m*2,r+m,o.bg||"rgba(0,0,0,.45)");if(o.tr)rr(x,y,w,h,r,o.tr);
  if(o.seg){const n=o.seg,s=w/n;for(let i=0;i<n*p-.2;i++)rr(x+i*s+1,y,s-3,h,r,o.c||"#fff")}else rr(x,y,Math.max(h,w*p),h,r,o.c||"#fff");
  if(o.tip)o.tip(x+w*p,y+h/2,h,x,w);const s=o.lb||T("Loading","Caricamento");text(s+(o.dots===0?"":".".repeat(1+(t*2.5|0)%3).padEnd(3)),W/2,y-22*Math.max(u,.75),18*Math.max(u,.8),o.f||"700 DM Sans",{c:o.lc||o.c||"#fff",ls:.14,a:.9})}
let Q=1;
const many=(n,fn)=>{n=Math.round(n*Q);for(let i=0;i<n;i++)fn(i,n)};
const coin=(x,y,r,a)=>{const k=Math.abs(Math.cos(a));g.save();g.translate(x,y);g.scale(Math.max(.12,k),1);disc(0,0,r,"#c97a00");disc(0,0,r*.92,"#ffc61e");disc(0,0,r*.7,"#ffdf5a");text("D",0,r*.06,r*1.1,"Lilita One",{c:"#c97a00"});g.restore()};
const type=(s,a,cps=22)=>s.slice(0,Math.max(0,Math.floor((t-a)*cps)));
function wave(y,amp,len,sp,c){g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+20;x+=16)g.lineTo(x,y+Math.sin(x/len+t*sp)*amp+Math.sin(x/len*2.3-t*sp*1.4)*amp*.4);g.lineTo(W,H);g.fill()}
function fish(x,y,s,c,k=1){g.save();g.translate(x,y);g.scale(s*k,s);g.fillStyle=c;g.beginPath();g.moveTo(50,0);g.quadraticCurveTo(10,-26,-34,0);g.quadraticCurveTo(10,26,50,0);g.moveTo(-14,0);g.lineTo(-58,-20+Math.sin(t*9+x)*5);g.lineTo(-48,0);g.lineTo(-58,20+Math.sin(t*9+x)*5);g.fill();g.restore()}
const S_=SFX,N=(f,d,ty,v,f2)=>()=>S_.tone(f,d,ty,v,0,f2),Z=(d,f,q,v,ty,at)=>()=>S_.hiss(d,f,q,v,0,ty,at),all=(...a)=>()=>a.forEach(f=>f());
const boom=(v=.2)=>all(N(110,.7,"sine",v,36),Z(.35,260,.6,v*.9,"lowpass")),whoosh=(v=.12,d=.45)=>Z(d,900,.6,v,"bandpass",d*.6),chord=(fs,d=1.2,ty="triangle",v=.05)=>()=>fs.forEach((f,i)=>S_.tone(f,d,ty,v,i*.03)),run=(fs,gap,d,ty,v)=>()=>fs.forEach((f,i)=>S_.tone(f,d,ty,v,i*gap));
// a drum hit on every beat of the cut: the trailer's pulse
// (the beat itself now comes from the band in 26-sound.js)
const pulse=()=>[];
// ---------- cutting live footage ----------
let F=null,FK="",live=false,cut=-1,prev=null,pg=null,hold=null,cutAt=0,SAVE={},frz=null;
// run a piece of the game with a copy of its save in place; nothing it does can reach the real one
function crew(fn,quiet){const k=FK,had=k in S,real=S[k],m=S.mute;S[k]=SAVE[k]||(SAVE[k]=real&&typeof real==="object"?JSON.parse(JSON.stringify(real)):{});DEMO=true;if(quiet)S.mute=true;try{return fn()}finally{DEMO=false;S.mute=m;if(had)S[k]=real;else delete S[k]}}
const put=(m,z=1,ox=0,oy=0,ro=0,a=1)=>{const k=Math.max(W/m.width,H/m.height)*z,w=m.width*k,h=m.height*k;g.save();g.globalAlpha=a;g.translate(W/2+ox*W,H/2+oy*H);if(ro)g.rotate(ro);g.drawImage(m,-w/2,-h/2,w,h);g.restore()};
const snap=c=>{const s=document.createElement("canvas");s.width=c.width;s.height=c.height;s.getContext("2d").drawImage(c,0,0);return s};
// play shot s: {i shot, a..b seconds, sp speed or function of 0..1, z zoom or function, tr way in, x,y,ro moves}
function shot(s,dt){const q=cl((t-s.a)/(s.b-s.a)),fresh=cut!==s;
  if(fresh){if(cut!==-1&&g.canvas.width){if(!prev){prev=document.createElement("canvas");pg=prev.getContext("2d")}if(prev.width!==g.canvas.width||prev.height!==g.canvas.height){prev.width=g.canvas.width;prev.height=g.canvas.height}pg.drawImage(last_,0,0)}cut=s;cutAt=t;if(live)crew(()=>F.shot(s.i),true)}
  const sp=typeof s.sp==="function"?s.sp(q):s.sp??1,v=(x,d)=>typeof x==="function"?x(q):x??d;
  if(live)crew(()=>{let d=Math.min(.05,dt)*sp;F.run(Math.max(d,.0004),s.i,q)},sp<.6);
  const c=live&&F?F.cv():null,k=cl((t-s.a)/(s.td||.32)),e=o5(k),draw=(z=1,x=0,y=0,a=1)=>c&&c.width?put(c,v(s.z,1)*z,v(s.x,0)+x,v(s.y,0)+y,v(s.ro,0),a):(s.alt||plain)();
  const was=(z,x,y,a)=>{if(prev&&prev.width)put(prev,z,x,y,0,a)},tr=t-s.a<(s.td||.32)&&prev&&prev.width?s.tr:null;
  if(tr==="whip"||tr==="whipL"||tr==="up"||tr==="down"){const X=tr==="whip"?-1:tr==="whipL"?1:0,Y=tr==="up"?1:tr==="down"?-1:0,m=io(k),bl=Math.sin(k*Math.PI)*.055;for(let n=0;n<4;n++){const o=(n-1.5)*bl;was(1,X*(m+o),Y*(m+o),n?.4:1);draw(1,X*(m-1+o),Y*(m-1+o),n?.4:1)}}
  else if(tr==="punch"){draw();for(let n=0;n<4;n++)was(1+e*1.4+n*.12*e,0,0,(1-k)*(n?.35:.9))}
  else if(tr==="slash"){draw();const x=mix(-W*.5,W*1.4,o3(k));poly([[x+W*.22,0],[W*2,0],[W*2,H],[x-W*.22,H]],()=>was(1,0,0,1));shape([[x+W*.22,0],[x+W*.22+(s.w||70)*u*(1-k*.4),0],[x-W*.22+(s.w||70)*u*(1-k*.4),H],[x-W*.22,H]],s.c||"#fff")}
  else if(tr==="glitch"){draw();const n=13;for(let j=0;j<n;j++)if(R(j,Math.floor(t*30))>k){g.save();g.beginPath();g.rect(0,j*H/n,W,H/n+1);g.clip();was(1.04,(R(j,t*30|0)-.5)*.2,0,1);g.restore()}}
  else if(tr==="halves"){draw();const m=i3(k)*1.1,A=[[0,0],[W,0],[W,H*.34],[0,H*.66]],B=[[0,H*.66],[W,H*.34],[W,H],[0,H]];g.save();g.translate(m*W*.12,-m*H*.75);g.rotate(-m*.12);poly(A,()=>was(1,0,0,1));line(0,H*.66,W,H*.34,"#fff",6*u);g.restore();g.save();g.translate(-m*W*.12,m*H*.75);g.rotate(m*.1);poly(B,()=>was(1,0,0,1));line(0,H*.66,W,H*.34,"#fff",6*u);g.restore()}
  else if(tr==="blocks"){draw();const n=P?8:16,z=W/n;for(let y=0;y*z<H;y++)for(let x=0;x<n;x++){const p=cl(k*2.2-R(x*3+1,y)*1.2);if(p>=1)continue;g.save();g.beginPath();g.rect(x*z,y*z+i3(p)*H*.6,z+1,z+1);g.clip();g.translate(0,i3(p)*H*.6);was(1,0,0,1);g.restore()}}
  else if(tr==="iris"){draw();was(1,0,0,1-k)}
  else draw();
  return{q,n:t-s.a}}
const tint=(c,a,op="multiply")=>{g.save();g.globalCompositeOperation=op;g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,W,H);g.restore()};
const lines_=(n,c,a,cx=.5,cy=.45)=>{g.save();g.globalAlpha=a;g.fillStyle=c;const R0=Math.hypot(W,H)*.62;for(let i=0;i<n;i++){const b=R(i,Math.floor(t*16))*TAU,r=R0*(.62+R(i,9)*.3),w=.006+R(i,3)*.012;g.beginPath();g.moveTo(W*cx+Math.cos(b)*r,H*cy+Math.sin(b)*r);g.lineTo(W*cx+Math.cos(b-w)*R0*1.6,H*cy+Math.sin(b-w)*R0*1.6);g.lineTo(W*cx+Math.cos(b+w)*R0*1.6,H*cy+Math.sin(b+w)*R0*1.6);g.fill()}g.restore()};
const scan=(a=.14,p=4)=>{if(Q<1)return;g.fillStyle=`rgba(0,0,0,${a})`;for(let y=0;y<H;y+=p)g.fillRect(0,y,W,p/2)};
// one word that slams in, holds and snaps away. o.r tilt, o.from start size
function slam(s,a,b,x,y,size,f,o={}){const n=t-a;if(n<0||t>b)return;const k=o5(cl(n/.22)),z=mix(o.from||2.6,1,k)*(1+n*.035),q=i3(cl((t-(b-.14))/.14)),sh=n<.3?Math.sin(n*90)*(1-n/.3)*9*u:0;g.save();g.translate(x+sh+(o.ox||0)*q*W,y);g.rotate(o.r||0);g.scale(z*(1+q*.3),z*(1-q*.9));text(s,0,0,size,f,{max:W*.9/1.08,...o,a:cl(n/.07)*(1-q)});g.restore()}
// a strip of repeating words sliding across
function tape(s,y,h,f,c,bg,sp=160,r=0){g.save();g.translate(W/2,y);g.rotate(r);g.fillStyle=bg;g.fillRect(-W,-h/2,W*2,h);font(f,h*.66);const w=g.measureText(s).width+h*.7;let x=-W-(((t*sp*u)%w)+w)%w;for(;x<W;x+=w)text(s,x,h*.03,h*.66,f,{c,al:"left"});g.restore()}
const inout=(a,b,d=.25)=>cl((t-a)/d)*cl((b-t)/d);

const last_=document.createElement("canvas"),lg_=last_.getContext("2d");
const G={
// ---------- Il Campetto: the block at night, cut to the beat ----------
hc:{f:()=>HC.film,exit:"slats",xc:"#120a1a",o:1.15,wait:7,
 snd:[...[0,1,2,3].map(i=>[.08+i*.25,all(N(150,.12,"sine",.2,60),Z(.04,900,.8,.1))]),[1.15,all(boom(.2),()=>S_.crowd(2,.06))],...pulse(1.15,6.1,94,.11),[2.15,whoosh(.16)],[2.55,Z(.12,2400,1.4,.09)],[3.3,whoosh(.14)],[4.25,Z(.3,5200,.8,.12)],[4.4,whoosh(.18)],[5.05,all(boom(.3),()=>S_.crowd(3,.14))],[5.85,all(boom(.24),()=>S_.crowd(3,.1))],[5.9,chord([110,165,220,262,330],2.2,"sawtooth",.022)]],
 cuts:[{i:0,a:1.15,b:2.15,tr:"punch",alt:dark},{i:1,a:2.15,b:3.3,tr:"slash",c:"#c9252b",w:120,alt:dark,sp:q=>q>.3&&q<.8?.5:1.1},{i:2,a:3.3,b:4.4,tr:"slash",c:"#ffb03a",w:120,alt:dark,sp:1.85},{i:3,a:4.4,b:5.85,tr:"whip",alt:dark,sp:q=>q>.45&&q<.85?.45:1.05},{i:5,a:5.85,b:9,tr:"punch",alt:dark,sp:.8,z:q=>1.02+q*.05}],
 open(){fill("#0b0614");const k=Math.floor(t/.25),q=(t%.25)/.25;glow(W/2,H*.5,H*(.34+.14*(1-q)),"#ff8a2a",.5*(1-q)+.12);const wd=[T("TEN","DIECI"),T("BLOCKS","ISOLATI"),T("WENT","SONO AL"),T("DARK.","BUIO.")][Math.min(3,k)],z=mix(1.35,1,o5(cl(q*2.4)));g.save();g.translate(W/2,H*.5);g.rotate((k%2?1:-1)*.025);g.scale(z,z);text(wd,0,0,H*.4,"Anton",{c:k>2?"#ff9a3a":"#fff8ea",max:W*.86});g.restore()},
 over(){const F="Anton",o={c:"#fff8ea",s:"#120a1a",sw:.12,ex:"#e0671a",ed:.06};if(t<5.85){vig(.5,"10,4,20");slam(T("CROSS THEM.","INCROCIA."),2.3,3.25,W*(P?.5:.3),H*.17,130*u,F,{...o,r:-.05});slam(T("LET IT GO GREEN.","LASCIA SUL VERDE."),3.45,4.35,W*(P?.5:.29),H*.7,104*u,F,{...o,c:"#5aff9a",ex:"#0a4a2a",r:.03});slam(T("AND FLY.","E VOLA."),4.6,5.8,W*(P?.5:.76),H*.2,170*u,F,{...o,c:"#ffc83a",ex:"#c9252b",r:.05})}
  else{tint("#120a1a",.45*pr(5.85,6.2));title(["IL","CAMPETTO"],H*.44,.72,F,{c:"#fff8ea",s:"#120a1a",sw:.1,ex:"#e0671a",ed:.1,lh:1.02},i=>{const k=pr(5.9+i*.035,6.25+i*.035);return{y:(1-o5(k))*1.4,a:cl(k*4),c:i<2?"#ff9a3a":"#fff8ea",k:1+.02*Math.sin(t*6+i)}})}
  bar({c:"#ffb03a",f:F,lc:"#fff8ea",h:12,bg:"#120a1acc",lb:T("Lights on","Si accendono le luci")});flash(1.15,.25,"#ffe2b0");flash(5.05,.16);flash(5.85,.3,"#ffe2b0")}},
// ---------- La Sbandata: a dark street, a starter motor, then four corners taken sideways ----------
sb:{f:()=>SBAN.film,light:1,exit:"slats",xc:"#07060e",o:1.3,wait:7,
 snd:[[.05,Z(.05,700,.8,.12)],[.3,Z(.05,700,.8,.12)],[.55,boom(.3)],[.6,chord([55,82,110],.8,"sawtooth",.05)],[1.3,all(boom(.24),whoosh(.18))],...pulse(1.3,6.1,132,.12),[2.55,all(whoosh(.2),Z(.7,2600,2,.07))],[3.75,all(whoosh(.18),Z(.8,2400,2,.07))],[4.95,all(whoosh(.2),Z(.9,2700,2,.08))],[6.1,boom(.3)],[6.15,chord([82,123,165,247],2.2,"sawtooth",.022)]],
 cuts:[{i:0,a:1.3,b:2.55,tr:"punch",alt:dark},{i:1,a:2.55,b:3.75,tr:"slash",c:"#ff5a4a",w:120,alt:dark,sp:q=>q>.35&&q<.75?.5:1.15},{i:2,a:3.75,b:4.95,tr:"whipL",alt:dark,sp:1.1},{i:3,a:4.95,b:6.1,tr:"slash",c:"#38b8ff",w:120,alt:dark,sp:q=>q>.4&&q<.8?.42:1.1},{i:3,a:6.1,b:9,tr:"punch",alt:dark,sp:.5,z:q=>1.03+q*.05}],
 open(){fill("#07060e");const on=t>.55,k=on?1:t>.3&&t<.4||t>.05&&t<.14?.35:0;if(k){const a=on?.8+.2*Math.sin(t*70)*Math.max(0,1-(t-.55)*2):.35;for(const s of[-1,1]){const x=W*(.5+s*(P?.2:.13));glow(x,H*.56,H*.5,"#ffe2b0",.3*a);glow(x,H*.56,H*.13,"#fff6e2",.95*a);disc(x,H*.56,H*.03,"#fff")}}
  const w=t<.62?"":T("SIDEWAYS.","DI TRAVERSO.");if(w){const z=mix(1.6,1,o5(cl((t-.62)/.3)));g.save();g.translate(W/2,H*.27);g.rotate(-.04);g.scale(z,z);text(w,0,0,H*.2,"Anton",{c:"#fff8ea",s:"#07060e",sw:.12,ex:"#c9252b",ed:.08,max:W*.86});g.restore()}},
 over(){const F="Anton",o={c:"#fff8ea",s:"#07060e",sw:.12,ex:"#c9252b",ed:.06};if(t<6.1){vig(.45,"7,6,14");slam(T("HANDBRAKE.","FRENO A MANO."),1.5,2.5,W*(P?.5:.27),H*.18,130*u,F,{...o,r:-.05});slam(T("KISS THE RAIL.","BACIA IL GUARDRAIL."),2.75,3.7,W*(P?.5:.7),H*.2,112*u,F,{...o,c:"#ffc83a",r:.03});slam(T("HOLD IT.","TIENILA."),3.95,4.9,W*(P?.5:.27),H*.2,140*u,F,{...o,c:"#ff9ad0",ex:"#5a1a5a",r:-.03});slam(T("HOLD IT!","TIENILA!"),5.1,6.05,W*(P?.5:.72),H*.2,176*u,F,{...o,c:"#7fd4ff",ex:"#123a7a",r:.05})}
  else{tint("#07060e",.42*pr(6.1,6.4));title(["LA","SBANDATA"],H*.44,.74,F,{c:"#fff8ea",s:"#07060e",sw:.1,ex:"#c9252b",ed:.1,lh:1.02},i=>{const k=pr(6.12+i*.035,6.46+i*.035);return{y:0,x:(1-o5(k))*2.2,r:(1-o5(k))*-.3,a:cl(k*4),c:i<2?"#ff5a4a":"#fff8ea",k:1+.02*Math.sin(t*6+i)}})}
  bar({c:"#ff5a4a",f:F,lc:"#fff8ea",h:12,bg:"#07060ecc",lb:T("Warming the tyres","Scaldo le gomme")});flash(1.3,.25,"#ffe2b0");flash(6.1,.3,"#ffd0c0")}},
// ---------- Corri, Dueck!: comic pages that are still moving ----------
cr:{f:()=>MTO.film,exit:"slats",xc:"#ffd92e",o:1.25,wait:6,
 snd:[[.05,whoosh()],[.3,boom(.16)],[.75,boom(.12)],...pulse(1.25,5.2,132,.1),[1.25,whoosh(.16)],[2.6,whoosh(.16)],[3.9,whoosh(.16)],[5.2,run([392,523,659,784,1047,1319],.07,.22,"square",.04)],[5.25,boom(.24)],[6.2,()=>S_.coin()],[6.5,()=>S_.coin()]],
 cuts:[{i:0,a:1.25,b:2.6,alt:burst,z:q=>1.12-q*.1,tr:"slash",c:"#e8323f",w:130},{i:1,alt:burst,a:2.6,b:3.9,tr:"slash",c:"#ffd92e",w:130,z:q=>1.02+q*.1},{i:2,alt:burst,a:3.9,b:5.2,tr:"whip",sp:q=>q>.35&&q<.75?.28:1.25,ro:q=>-.05+q*.08,z:1.14},{i:3,alt:burst,a:5.2,b:9,tr:"punch",sp:.42,z:1.03}],
 open(){const bl="#12307a";rays(W/2,H/2,20,"#ffd92e","#ffbf12",t*.5);const k=bk(pr(.04,.3)),k2=bk(pr(.7,.95));g.save();g.translate(W/2,H*.4);g.rotate(-.05);g.scale(k,k);text(T("He stole","Ha rubato"),0,0,128*u,"Lilita One",{c:"#fff",s:bl,sw:.2,ex:bl,ed:.12,max:W*.9});g.restore();g.save();g.translate(W/2,H*.62);g.rotate(.035);g.scale(k2,k2);text(T("the last cannolo.","l'ultimo cannolo."),0,0,104*u,"Lilita One",{c:"#e8323f",s:"#fff",sw:.2,ex:bl,ed:.14,max:W*.9});g.restore()},
 over(c){const bl="#12307a",cap=(s,a,b,x,y,r)=>{if(t<a||t>b)return;const k=bk(cl((t-a)/.24))*(1-i3(cl((t-b+.12)/.12)));g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);font("Lilita One",46*u);const w=g.measureText(s).width+52*u;rr(-w/2-6*u,-38*u,w+12*u,78*u,15*u,bl);rr(-w/2,-32*u,w,66*u,10*u,"#fff");text(s,0,2*u,46*u,"Lilita One",{c:"#e8323f"});g.restore()};
  if(t<5.2){lines_(26,"#fff",.34,.5,.4);g.strokeStyle="#fff";g.lineWidth=22*u;g.strokeRect(0,0,W,H);g.strokeStyle=bl;g.lineWidth=5*u;g.strokeRect(13*u,13*u,W-26*u,H-26*u);cap(T("RUN!","CORRI!"),1.5,2.55,W*.2,H*.2,-.1);cap(T("Left! No, the other left!","Sinistra! No, l'altra!"),2.8,3.85,W*.68,H*.8,.04);cap(T("Do NOT look down.","NON guardare giù."),4.15,5.15,W*.33,H*.16,-.04)}
  else{tint("#0c215a",.26*pr(5.2,5.6));title(["Corri,","Dueck!"],H*.42,.66,"Lilita One",{c:"#fff",s:bl,sw:.2,ex:"#0c215a",ed:.12,lh:.95},i=>{const k=pr(5.2+i*.04,5.72+i*.04);return{y:(1-bo(k))*-3,r:Math.sin(t*3+i)*.045,ky:k<1?1.15-.15*k:1,c:i<6?"#ffd92e":"#fff",a:k>0?1:0}});many(14,i=>{const q=(t*.35+R(i))%1;coin(R(i,4)*W,-60*u+q*(H+120*u),(12+R(i,5)*18)*u,t*5+i)})}
  bar({h:18,c:"#ffd92e",bg:"#fff",tr:"#12307a",m:4,f:"Lilita One",lc:"#fff",lb:T("Next tram","Prossimo tram"),tip:(x,y,h)=>{rr(x-30*u,y-20*u,60*u,34*u,9*u,"#e8323f");rr(x-24*u,y-15*u,48*u,14*u,5*u,"#a8dcff");disc(x-14*u,y+14*u,6*u,"#222");disc(x+14*u,y+14*u,6*u,"#222")}});flash(1.25,.18);flash(5.2,.28)}},
// ---------- Il Salto: one run straight through all four worlds ----------
sl:{f:()=>SL.film,exit:"iris",xc:"#1a0f2e",o:1.0,
 snd:[[.05,run([262,330,392,523],.09,.14,"square",.035)],...pulse(1,5,150,.08),[1.0,()=>S_.coin()],[2.0,N(180,.3,"square",.06,60)],[3.0,N(180,.3,"square",.06,60)],[4.0,N(180,.3,"square",.06,60)],[5.0,run([523,659,784,1047,1319],.08,.2,"square",.04)],[5.3,boom(.14)],[5.42,boom(.12)],[5.54,boom(.12)],[6.6,()=>S_.coin()]],
 cuts:[{i:0,a:1,b:2,sp:1.15,tr:"iris"},{i:1,a:2,b:3,sp:1.2,tr:"down",td:.26},{i:2,a:3,b:4,sp:1.2,tr:"whip",td:.26},{i:3,a:4,b:5,sp:1.2,tr:"down",td:.26},{i:0,a:5,b:9,sp:.5,tr:"blocks",td:.6,z:1.08}],
 open(){grad("#1a0f2e","#3a1a6a");many(40,i=>{const x=((R(i)-t*.35*(.4+R(i,2)))%1+1)%1;g.fillStyle="#ffe9a0";g.globalAlpha=.3+R(i,4)*.6;g.fillRect(x*W,R(i,3)*H,4*u,4*u);g.globalAlpha=1});const k=bk(pr(.05,.3));g.save();g.translate(W/2,H*.44);g.scale(k,k);text(T("20 LEVELS","20 LIVELLI"),0,0,130*u,"Lilita One",{c:"#ffd23f",ex:"#8a4a00",ed:.1,max:W*.9});g.restore();const k2=bk(pr(.4,.62));g.save();g.translate(W/2,H*.62);g.scale(k2,k2);text(T("ONE STOLEN RECIPE BOOK","UN RICETTARIO RUBATO"),0,0,52*u,"Lilita One",{c:"#fff",max:W*.88});g.restore()},
 over(){const nm=this.nm||(this.nm=SL.film.names()),w=["#1f9a3c","#5a3ab8","#3a78d8","#c8501f"].map((c,i)=>[nm[i],c]);
  if(t<5){const n=Math.min(3,Math.floor(t-1)),t0=1+n,s=bk(pr(t0+.12,t0+.36)),bw=460*u,bh=92*u,x=W*.5;g.save();g.translate(x,H*.16);g.rotate((n%2?1:-1)*.025);g.scale(s,s);rr(-bw/2,-bh/2+9*u,bw,bh,18*u,"#00000066");rr(-bw/2,-bh/2,bw,bh,18*u,"#fff");rr(-bw/2+6*u,-bh/2+6*u,bw-12*u,bh-12*u,13*u,w[n][1]);text((n+1)+"  "+w[n][0],0,2*u,44*u,"Lilita One",{c:"#fff",max:bw-40*u});g.restore();
    if(t<1.4){const q=pr(1,1.4),r=Math.hypot(W,H)*io(q);g.fillStyle="#1a0f2e";g.beginPath();g.rect(0,0,W,H);g.arc(W*.45,H*.6,r+20*u,0,TAU,true);g.fill("evenodd")}}
  else{tint("#1a3a8a",.3*pr(5,5.4));const L1=["IL","SALTO"],s=Math.min(W*.86/(P?5:7.6),H*.24),row=P?L1:["IL SALTO"];let j=0;row.forEach((r,ri)=>{const x0=W/2-r.length*s*1.04/2;[...r].forEach((c,i)=>{if(c===" ")return;const k=pr(5.05+j*.08,5.6+j*.08),y=H*.42+(ri-(row.length-1)/2)*s*1.12,hop=t>6.3?Math.abs(Math.sin(cl((t-6.3-j*.08)/.5)*Math.PI))*s*.35:0;j++;if(k<=0)return;g.save();g.translate(x0+(i+.5+(P?0:i<2?.25:-.25))*s*1.04,mix(-s,y,bo(k))-hop);const b=s*.96;rr(-b/2,-b/2+s*.09,b,b,s*.14,"#8a4a00");rr(-b/2,-b/2,b,b,s*.14,"#ffc21a");rr(-b/2+s*.05,-b/2+s*.05,b-s*.1,b*.45,s*.1,"#ffe06a");for(const[a,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])disc(a*b*.38,d*b*.38,s*.04,"#a86400");text(c,0,s*.04,s*.74,"Lilita One",{c:"#fff",s:"#8a4a00",sw:.16});g.restore()})})}
  bar({h:18,seg:12,c:"#ffd23f",bg:"#1a0f2ecc",r:4,f:"Lilita One",lc:"#fff",lb:T("Get ready to jump","Preparati a saltare")})}},
// ---------- Difesa Dueck: the piazza after dark ----------
td:{f:()=>TD.film,exit:"fade",o:1.6,
 snd:[[.1,N(90,1.6,"sine",.07,70)],...[0,1,2,3,4,5].map(i=>[.2+i*.16,all(N(1800+i*120,.05,"square",.02),N(330+i*36,.35,"triangle",.035))]),[1.6,boom(.2)],...pulse(1.6,5.3,112,.09),[3.4,whoosh(.16)],[5.3,boom(.28)],[5.35,chord([196,247,294,392],1.8,"sawtooth",.025)]],
 cuts:[{i:0,a:1.6,b:3.4,sp:1.5,z:q=>1.02+q*.12,tr:"punch"},{i:1,a:3.4,b:5.3,sp:q=>q>.55?.4:1.6,z:q=>1.05+q*.25,tr:"whip"},{i:2,a:5.3,b:9,sp:.7,z:q=>1.18-q*.08,tr:"punch",td:.5}],
 open(){fill("#0a0816");for(let i=0;i<26;i++){const x=(i+.5)/26,y=.2+Math.abs(Math.sin(x*Math.PI*3))*.16,lit=t>.15+(i%7)*.14,c=["#ffd27a","#ff7a6a","#7ae0a0","#7ac0ff"][i%4];if(lit)glow(x*W,y*H,120*u,c,.75);disc(x*W,y*H,7*u,lit?"#fff6dc":"#2a2430")}
  text(type(T("Thirty waves. One front door.","Trenta ondate. Una sola porta."),.3,30),W/2,H*.62,60*u,"Abril Fatface",{c:"#ffe9c0",max:W*.9})},
 over(){if(t<5.3){tint("#ffb45a",.16,"overlay");vig(.8,"8,5,20");bars(o5(pr(1.6,2)),"#0a0816");slam(T("BUILD.","COSTRUISCI."),1.85,3.3,W*.5,H*.8,110*u,"Abril Fatface",{c:"#fff3d8",ex:"#7a1810",ed:.06});slam(T("OR LOSE THE KITCHEN.","O ADDIO CUCINA."),3.8,5.25,W*.5,H*.8,92*u,"Abril Fatface",{c:"#ffcf6a",ex:"#7a1810",ed:.06})}
  else{tint("#120a24",.62*pr(5.3,5.7));vig(.75,"8,5,20");glow(W/2,H*.42,W*.42,"#c9252b",.35*pr(5.3,5.8));title(["Difesa Dueck"],H*.42,.42,"Abril Fatface",{c:"#fff3d8",ex:"#c9252b",ed:.06},i=>{const k=pr(5.3+i*.03,5.75+i*.03);return{y:(1-bk(k))*.5,k:mix(.4,1,bk(k)),a:k}});const w=Math.min(W*.6,620*u)*o5(pr(5.7,6.3));for(const[c,j]of[["#1d7a4b",-1],["#fff8ea",0],["#c9252b",1]]){g.fillStyle=c;g.fillRect(W/2+(j-.5)*w/3,H*.58,w/3+1,7*u)}}
  bar({c:"#ffcf6a",f:"Abril Fatface",lb:T("Barricading the piazza","Barricate in piazza")});flash(1.6,.2,"#ffe9c0",.8);flash(5.3,.25,"#ffe9c0",.8)}},
// ---------- La Pesca: follow the hook all the way down ----------
fs:{f:()=>FS.film,exit:"wave",xc:"#0d4a73",o:.01,
 snd:[[.1,Z(1,500,.5,.05,"lowpass",.5)],[.75,whoosh(.12)],[1.75,all(Z(.4,1400,.6,.16),N(300,.3,"sine",.06,90))],[2,N(220,2.2,"sine",.05,60)],[4.2,N(55,1.5,"sine",.14,38)],...[4.4,4.75,5.0,5.2].map(a=>[a,N(62,.16,"sine",.18,40)]),[5.5,all(Z(.8,1800,.5,.24),boom(.2))],[5.6,chord([262,330,392,523],1.8,"triangle",.05)]],
 cuts:[{i:0,a:.01,b:1.9,z:q=>1+q*.16,sp:1.1},{i:1,a:1.9,b:4.1,tr:"down",td:.4},{i:2,a:4.1,b:5.5,z:q=>1+i3(q)*1.2,tr:"punch"},{i:3,a:5.5,b:9,sp:.55,tr:"iris",td:.2,z:1.04}],
 over(c){const sh=(o)=>({c:"#fff8ea",ex:"#0b2c48",ed:.05,...o});
  if(t<1.9){slam(T("Nice, quiet evening.","Che bella serata."),.35,1.75,W*.5,H*.2,76*u,"Abril Fatface",sh({from:1.3}))}
  else if(t<5.5){const m=t<4.1?16*Math.pow(38,(q=>q*q*(3-2*q))(pr(1.9,4.1))):900+pr(4.1,5.5)*140,x=W-120*u,k=o5(pr(1.95,2.3));g.save();g.globalAlpha=k;for(let i=-8;i<=8;i++){const y=H*.5+i*44*u-((m/10)%1)*44*u;line(x+(i%5?46:26)*u,y,x+80*u,y,"rgba(255,255,255,.5)",3*u)}g.restore();text(Math.round(m)+" m",x+8*u,H*.5,64*u,"Anton",{c:"#fff",al:"right",a:k,gl:"#0b2c48"});
    if(t>4.1){vig(.9,"2,6,16");bars(o5(pr(4.1,4.4)),"#02060e");slam(T("Something's looking back.","Qualcosa ti guarda."),4.3,5.45,W*.5,H*.84,66*u,"Abril Fatface",{c:"#bfe6ff",from:1.2});fill("#02060e",i3(pr(5.2,5.5)))}}
  else{tint("#0b2c5a",.28);g.globalAlpha=.9;wave(H*.8,16*u,150*u,1.8,"rgba(20,90,140,.55)");wave(H*.86,14*u,110*u,-2.3,"rgba(12,60,104,.7)");g.globalAlpha=1;title(["La Pesca"],H*.4,.46,"Abril Fatface",{c:"#fff8ea",ex:"#0b2c48",ed:.07},i=>{const k=pr(5.5+i*.05,6.1+i*.05);return{y:(1-bk(k))*2.2+Math.sin(t*2.2+i*.7)*.035,r:Math.sin(t*1.8+i)*.03,a:cl(k*4)}});many(24,i=>{const q=pr(5.5,6.7);if(q<1){const a=-Math.PI*R(i),v=(300+R(i,2)*620)*u;disc(W/2+Math.cos(a)*v*q*1.4,H*.72+Math.sin(a)*v*q*1.5+900*u*q*q,(5+R(i,3)*12)*u,"#dff4ff")}})}
  bar({c:"#ffd9a0",f:"Abril Fatface",lb:T("Baiting the hook","Esca all'amo"),tip:(x,y,h)=>{disc(x,y,h*1.1,"#e8323f");disc(x,y-h*.35,h*.75,"#fff")}});flash(5.5,.3,"#eafaff")}},
// ---------- La Famiglia: neon titles, a chase, and a man who doesn't look at explosions ----------
mf:{f:()=>(FAM.pcok?FAM:{film:null}).film,exit:"fade",o:1.7,wait:6,
 snd:[[.05,N(55,3,"sawtooth",.05,55)],...pulse(.1,5.6,118,.1),[1.7,all(boom(.22),chord([110,165,220,262],2.2,"sawtooth",.022))],[3.0,whoosh(.18)],[4.2,boom(.22)],[5.6,all(boom(.26),chord([110,131,165,220],2.6,"sawtooth",.03))]],
 cuts:[{i:0,a:1.7,b:3.0,sp:1.1,tr:"slash",c:"#ff2f7d",w:200,alt:()=>synth()},{i:1,a:3.0,b:4.2,sp:1.1,tr:"whip",z:1.05,alt:()=>synth()},{i:2,a:4.2,b:5.6,sp:.42,tr:"punch",z:q=>1.02+q*.06,alt:()=>synth()},{i:3,a:5.6,b:9,sp:1,tr:"slash",c:"#35d6ff",w:200,alt:()=>synth()}],
 open(){fill("#08040f");synth(.8);const sz=H*.34,k=o5(pr(.05,.5));g.save();g.translate((1-k)*-W,0);text("PORTO",W*.5,H*.33,sz,"Anton",{c:"#ff2f7d",max:W*.88});g.restore();g.save();g.translate((1-o5(pr(.25,.7)))*W,0);text("DUECK",W*.5,H*.66,sz,"Anton",{c:"none",s:"#35d6ff",sw:.018,max:W*.88});g.restore();scan(.18)},
 over(c){const nb="#ff2f7d",cy="#35d6ff";if(t<5.6){tint(nb,.07,"screen");bars(1,"#08040f");
    if(t<4.2)lines_(16,"#fff",.16,.5,.5);slam(T("STEAL IT","RUBALA"),1.95,2.95,W*.26,H*.76,150*u,"Anton",{c:"#fff",ex:nb,ed:.05,dx:1,max:W*.5});slam(T("DRIVE IT","GUIDALA"),3.2,4.15,W*.74,H*.26,150*u,"Anton",{c:"#fff",ex:cy,ed:.05,dx:-1,max:W*.5});slam(T("BLOW IT UP","FALLA SALTARE"),4.75,5.55,W*.5,H*.77,170*u,"Anton",{c:"#fff",ex:"#ff7a1a",ed:.05,dx:1})}
  else{const k=pr(5.6,6);tint("#1a0630",.42*k);tint(nb,.1*k,"screen");title(["LA FAMIGLIA"],H*.42,.46,"Anton",{c:"#fff",ex:nb,ed:.05,dx:1,gl:nb},i=>{const k=pr(5.6+i*.025,5.9+i*.025),fl=t<6.9&&R(i,Math.floor(t*22))>.86;return{x:(1-o5(k))*(i%2?3:-3),a:fl?.25:k}});text(T("Nobody retires from the family.","Dalla famiglia non si va in pensione."),W/2,H*.62,34*u,"700 DM Sans",{c:cy,a:pr(6.2,6.6),max:W*.86,ls:.06})}
  vig(.6);scan(.1);bar({c:cy,h:8,f:"Anton",lc:"#fff",lb:T("Starting the engine","Accendo il motore")});flash(1.7,.2);flash(5.6,.25,nb)}},
// ---------- La Discesa: a ski film ----------
sk:{f:()=>SK.film,exit:"wave",xc:"#f4faff",o:1.1,
 snd:[[.05,Z(1.6,700,.4,.05,"bandpass",.8)],[1.1,Z(1.2,3600,.8,.09,"bandpass",.3)],[2.6,Z(1,3000,.8,.08,"bandpass",.3)],[2.6,run([392,494,587],.1,.5,"triangle",.05)],[4.0,Z(1.7,420,.4,.26,"lowpass",.5)],[4.0,N(48,1.7,"sine",.14,40)],[5.6,chord([294,370,440,587],2.2,"triangle",.05)],[5.6,boom(.18)]],
 cuts:[{i:0,a:1.1,b:2.6,sp:q=>q>.3&&q<.8?.55:1.1,tr:"slash",c:"#c8202f",w:150,z:q=>1+q*.1},{i:1,a:2.6,b:4,sp:1,tr:"whip",z:1.04},{i:2,a:4,b:5.6,sp:1.05,tr:"punch",z:q=>1+q*.2},{i:0,a:5.6,b:9,sp:.3,tr:"iris",z:1.02}],
 open(){grad("#17336a","#7fa4d8","#f6e6d0");shape([[0,H],[0,H*.62],[W*.22,H*.38],[W*.4,H*.6],[W*.62,H*.24],[W*.86,H*.58],[W,H*.46],[W,H]],"#f4f8ff");shape([[W*.62,H*.24],[W*.86,H*.58],[W*.74,H*.62],[W*.68,H*.5]],"#9db6e0");shape([[W*.22,H*.38],[W*.4,H*.6],[W*.3,H*.62]],"#9db6e0");snowy(50,1);const k=o5(pr(.05,.4));text("3 200 m",W/2,H*.3-(1-k)*60*u,150*u,"Limelight",{c:"#fff",ex:"#17336a",ed:.05,a:k,max:W*.8});text(T("There is no lift down.","Non c'è funivia per scendere."),W/2,H*.8,46*u,"Limelight",{c:"#17336a",a:pr(.45,.7),max:W*.88})},
 over(){if(t<5.6){snowy(40,2.6);slam(T("BACKFLIP","SALTO MORTALE"),1.75,2.55,W*.5,H*.76,110*u,"Limelight",{c:"#fff",ex:"#c8202f",ed:.06,r:-.05,max:W*.55});slam(T("RAIL","BINARIO"),2.95,3.95,W*.6,H*.76,110*u,"Limelight",{c:"#ffe9b0",ex:"#17336a",ed:.06,r:.04,max:W*.55});if(t>4){g.save();const s=(Math.random()-.5)*8*u;g.translate(s,s);g.restore();vig(.55,"10,20,50");slam(T("DON'T LOOK BACK","NON VOLTARTI"),4.35,5.55,W*.5,H*.76,120*u,"Limelight",{c:"#fff",ex:"#c8202f",ed:.06});fill("#fff",i3(pr(5.35,5.6)))}}
  else{tint("#17336a",.3*pr(5.6,6));title(["La Discesa"],H*.4,.44,"Limelight",{c:"#fff",ex:"#c8202f",ed:.06},i=>{const k=pr(5.65+i*.04,6.15+i*.04);return{x:(1-o5(k))*2.5,y:(1-o5(k))*-1.2,r:(1-o5(k))*.6,a:cl(k*3)}});const w=560*u*o5(pr(6.2,6.8));line(W/2-w/2,H*.545,W/2+w/2,H*.545,"#fff",4*u);line(W/2-w/2*.8,H*.56,W/2+w/2*.8,H*.56,"#c8202f",4*u);snowy(50,1)}
  bar({c:"#c8202f",bg:"#ffffffcc",tr:"#c9d9ee",f:"Limelight",lc:"#fff",lb:T("Waxing the skis","Sciolina sugli sci")});flash(5.6,.4)}},
// ---------- La Meta: the broadcast ----------
fb:{f:()=>FB.film,exit:"slats",xc:"#0c2a1c",o:1.3,
 snd:[[.05,boom(.18)],[.35,boom(.18)],[.65,boom(.2)],[.9,()=>S_.crowd(3,.06)],[1.3,whoosh(.16)],[1.9,Z(.1,2400,1.5,.12)],[3.6,whoosh(.18)],...[0,1,2,3,4,5].map(i=>[3.7+i*.2,Z(.07,2400,1.5,.08)]),[5.4,all(boom(.3),()=>S_.crowd(3,.14))],[5.5,()=>S_.trumpet()]],
 cuts:[{i:0,a:1.3,b:3.6,sp:q=>q>.55?.6:1.05,z:q=>1+q*.1,tr:"slash",c:"#d9a520",w:220},{i:1,a:3.6,b:5.4,sp:q=>q<.6?1:.5,z:q=>1.05+q*.2,tr:"whip"},{i:1,a:5.4,b:9,sp:q=>q<.02?1:.4,tr:"punch",z:1.1}],
 open(){fill("#0a1f16");const f="Anton";[T("4TH QUARTER","4° QUARTO"),T("DOWN BY 4","SOTTO DI 4"),T("ONE DRIVE","UN DRIVE")].forEach((s,i)=>{const k=o5(pr(.04+i*.3,.24+i*.3));if(k<=0)return;const y=H*(.24+i*.26),x=(i%2?1:-1)*(1-k)*W;g.fillStyle=["#c9252b","#fff8ea","#d9a520"][i];g.save();g.translate(x,0);g.transform(1,0,-.18,1,y*.18,0);g.fillRect(-W*.2,y-H*.12,W*1.4,H*.24);text(s,W/2,y+4*u,H*.2,f,{c:["#fff","#0a1f16","#0a1f16"][i],max:W*.86});g.restore()})},
 over(){const go="#d9a520",f="Anton";if(t<5.4){const k=o5(pr(1.6,1.95))*(1-i3(pr(5.1,5.4))),x=60*u-(1-k)*W*.6,y=H-190*u;g.save();g.transform(1,0,-.18,1,y*.18,0);rr(x,y,430*u,64*u,0,"#0a1f16");rr(x,y,12*u,64*u,0,"#c9252b");text("NAP 20",x+110*u,y+34*u,40*u,f,{c:"#fff"});text("ROM 24",x+245*u,y+34*u,40*u,f,{c:"#fff"});rr(x+330*u,y,100*u,64*u,0,go);text("0:"+String(Math.max(0,Math.ceil(9-(t-1.3)*1.7))).padStart(2,"0"),x+380*u,y+34*u,38*u,f,{c:"#0a1f16"});g.restore();
    slam(T("DEEP BALL","LANCIO LUNGO"),2.5,3.5,W*.5,H*.2,130*u,f,{c:"#fff",ex:"#c9252b",ed:.05,dx:1});slam(T("NOBODY HOME","NESSUNO LO FERMA"),4.0,5.2,W*.68,H*.24,130*u,f,{max:W*.56,c:go,ex:"#0a1f16",ed:.05,dx:1});if(t>3.6)lines_(18,"#fff",.2)}
  else{tint("#0a1f16",.48*pr(5.4,5.7));tape("LA META  ★  TOUCHDOWN  ★",H*.1,60*u,f,"#0a1f16",go,260,-.03);tape("★  "+T("SIX POINTS","SEI PUNTI")+"  ★  LA META",H*.74,60*u,f,"#fff","#c9252b",-260,.02);title(["LA META"],H*.42,.5,f,{c:"#fff",ex:"#c9252b",ed:.06,dx:1},i=>{const k=pr(5.4+i*.045,5.62+i*.045);return{k:mix(4,1,o5(k)),a:k}});many(50,i=>{const q=(t*.3+R(i))%1;g.save();g.translate(R(i,2)*W+Math.sin(t*2+i)*30*u,q*H*1.1);g.rotate(t*4+i);g.fillStyle=["#c9252b","#fff8ea","#1d7a4b",go][i%4];g.fillRect(-6*u,-4*u,12*u,8*u);g.restore()})}
  bar({c:go,h:10,r:0,f,lb:T("Kickoff in a moment","Calcio d'inizio tra poco")});flash(1.3,.2);flash(5.4,.3)}},
// ---------- Dueck's Pizzeria: the screen itself gets sliced ----------
pz:{f:()=>PZ.film,exit:"slats",xc:"#7a1810",o:.9,
 snd:[[.05,Z(.5,900,.6,.08)],[.4,N(180,.2,"sine",.14,80)],...pulse(.9,5,140,.08),[.9,Z(.14,6000,1.2,.2)],[2.6,Z(.14,6600,1.2,.2)],[4.2,Z(.14,7200,1.2,.2)],[5.4,all(Z(.3,2000,.6,.24),boom(.24))],[5.5,run([392,494,587,784],.1,.6,"triangle",.06)]],
 cuts:[{i:0,a:.9,b:2.6,tr:"halves",td:.4,sp:1.05},{i:1,a:2.6,b:4.2,tr:"halves",td:.4,sp:1.1,z:q=>1.02+q*.08},{i:2,a:4.2,b:5.4,tr:"halves",td:.4,sp:.5,z:q=>1.05+q*q*.8},{i:1,a:5.4,b:9,sp:.45,tr:"punch",z:1.06}],
 open(){fill("#7a1810");rays(W/2,H/2,16,"#8a1c12","#a3241a",t*.4);const k=bk(pr(.05,.32));g.save();g.translate(W/2,H/2);g.scale(k,k);g.rotate(-.04);text(T("ORDER UP!","È PRONTO!"),0,0,210*u,"Abril Fatface",{c:"#ffe9c0",ex:"#3a0a06",ed:.07,max:W*.9});g.restore()},
 over(){if(t<5.4){slam(T("SLICE!","TAGLIA!"),1.35,2.5,W*.2,H*.22,120*u,"Abril Fatface",{c:"#ffe9c0",ex:"#7a1810",ed:.07,r:-.08,max:W*.4});slam(T("FASTER!","PIÙ VELOCE!"),3.05,4.1,W*.8,H*.22,120*u,"Abril Fatface",{c:"#ffd23f",ex:"#7a1810",ed:.07,r:.07,max:W*.4});if(t>4.2){vig(.8,"30,0,0");slam(T("NOT THE PINEAPPLE","L'ANANAS NO"),4.55,5.35,W*.5,H*.84,110*u,"Abril Fatface",{c:"#fff",ex:"#c9252b",ed:.07})}}
  else{tint("#3a0a06",.5*pr(5.4,5.7));vig(.5);const c=pr(6.7,6.95),dr=()=>title(["Dueck's Pizzeria"],H*.42,.42,"Abril Fatface",{c:"#fff3d8",ex:"#c9252b",ed:.07},i=>{const k=pr(5.45+i*.03,5.85+i*.03);return{k:bk(k),r:(1-k)*(i%2?1:-1),a:cl(k*3)}});
    if(!c)dr();else{const o=o5(c)*13*u,a=[[0,0],[W,0],[W,H*.38],[0,H*.46]],b=[[0,H*.46],[W,H*.38],[W,H],[0,H]];g.save();g.translate(o,-o*.5);poly(a,dr);g.restore();g.save();g.translate(-o,o*.5);poly(b,dr);g.restore();if(c<1||t<7.15)line(W*(c<1?0:pr(6.95,7.15)),mix(H*.46,H*.38,c<1?0:pr(6.95,7.15)),W*c,mix(H*.46,H*.38,c),"#fff",7*u)}}
  bar({c:"#ff8a2a",f:"Abril Fatface",lc:"#ffe9c0",lb:T("Heating the oven","Scaldo il forno")});flash(5.4,.3,"#ffe9c0")}},
// ---------- Night Shift at Dueck's: security tape ----------
ns:{f:()=>NS.film,exit:"static",o:.7,
 snd:[[0,Z(.7,2400,.3,.08)],[.2,N(60,7,"sine",.05,58)],[2.1,Z(.15,3000,.4,.14)],[3.5,Z(.15,3000,.4,.14)],[2.9,N(196,.5,"triangle",.05,185)],[4.7,all(Z(.6,2600,.3,.3),N(740,.6,"sawtooth",.1,300),N(523,.6,"sawtooth",.08,180))],[5.3,all(boom(.24),Z(.5,2000,.3,.1))],[6.5,run([330,262,294,196],.35,.6,"sine",.045)]],
 cuts:[{i:1,a:.7,b:2.1,tr:"glitch",z:1.02},{i:2,a:2.1,b:3.5,tr:"glitch",z:q=>1+q*.25},{i:0,a:3.5,b:4.7,tr:"glitch",z:q=>1+q*.08},{i:3,a:4.7,b:5.35,tr:"glitch",td:.12,z:q=>1.1+q*.5,x:q=>(R(t*60|0)-.5)*.03}],
 open(){fill("#02060a");noise(.8);text(T("TAPE 04","CASSETTA 04"),W/2,H*.47,90*u,"DM Mono",{c:"#c8ffd8"})},
 over(){const w="DM Mono",cc="#c8ffd8";if(t<5.35){tint("#7affb0",.14,"overlay");if(t<4.7){const m=40*u;g.strokeStyle="rgba(200,255,216,.75)";g.lineWidth=3*u;for(const[x,y,a,b]of[[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){g.beginPath();g.moveTo(x+a*60*u,y);g.lineTo(x,y);g.lineTo(x,y+b*60*u);g.stroke()}if(t%1<.6)disc(m+34*u,m+36*u,10*u,"#ff3030");text("REC  03:"+String(12+Math.floor(t*9)).padStart(2,"0")+":"+String(Math.floor(t*37)%60).padStart(2,"0"),m+58*u,m+38*u,30*u,w,{c:cc,al:"left"});
     text([T("CAM 1A · SHOW STAGE","CAM 1A · PALCO"),T("CAM 2A · LEFT HALL","CAM 2A · CORRIDOIO"),T("OFFICE","UFFICIO")][t<2.1?0:t<3.5?1:2],W-m-24*u,m+38*u,30*u,w,{c:cc,al:"right"});
     slam(T("one of them moved.","uno si è mosso."),1.55,2.05,W/2,H*.8,56*u,w,{c:cc,from:1.05});slam(T("check the door.","controlla la porta."),2.6,3.45,W/2,H*.8,56*u,w,{c:cc,from:1.05})}
    noise(t-cutAt<.12?.8:.12)}
  else{fill("#000");const k=pr(5.35,5.5),fl=R(Math.floor(t*18))>.88&&t<7?.35:1;glow(W/2,H*.4,W*.4,"#7a0f0f",.6*k*fl);title(["NIGHT SHIFT","AT DUECK'S"],H*.36,.5,"Creepster",{c:"#e8f2ea",ex:"#8a1010",ed:.06},i=>({x:(R(i,Math.floor(t*14))-.5)*.03,y:(R(i+9,Math.floor(t*14))-.5)*.03,a:k*fl*(R(i,Math.floor(t*9))>.95?.3:1)}));text(T("Six nights. You are not alone.","Sei notti. Non sei solo."),W/2,H*.68,34*u,w,{c:"#9affb0",a:pr(6.2,6.7),max:W*.88});noise(.1)}
  scan(.26,6);const ry=(t*.35%1)*H*1.3-H*.15;g.fillStyle="rgba(200,255,220,.06)";g.fillRect(0,ry,W,H*.12);vig(.8);bar({c:"#9affb0",h:10,r:0,seg:20,f:w,lb:T("Rewinding tape","Riavvolgo il nastro")})}},
// ---------- Free roam: you, a torch and the hallway ----------
nsfr:{f:()=>NS.fr().film,exit:"fade",o:1.1,
 snd:[[.5,Z(.04,3000,3,.2)],[.6,N(50,7,"sine",.06,46)],...[1.2,2.2,3.1,3.8,4.3,4.7,5.0].flatMap(a=>[[a,N(58,.18,"sine",.2,40)],[a+.2,N(52,.18,"sine",.14,38)]]),[2.4,Z(.9,700,2,.05,"bandpass",.5)],[5.2,all(Z(.7,2600,.3,.3),N(760,.7,"sawtooth",.1,260))],[5.85,all(boom(.24),Z(1.5,300,.5,.1,"lowpass"))]],
 cuts:[{i:0,a:1.1,b:2.5,alt:dark},{i:1,a:2.5,b:3.9,tr:"glitch",td:.15,alt:dark},{i:2,a:3.9,b:5.2,tr:"glitch",td:.15,z:q=>1+q*.15,alt:dark},{i:3,a:5.2,b:5.85,sp:1,tr:"glitch",td:.1,alt:dark}],
 open(){fill("#000");text(type(T("the power's out.","è saltata la luce."),.15,26),W/2,H*.47,60*u,"DM Mono",{c:"#cfc4ae",max:W*.9})},
 over(){const w="DM Mono";if(t<5.2){vig(.85);slam(T("walk.","cammina."),1.5,2.45,W/2,H*.8,58*u,w,{c:"#cfc4ae",from:1.05});slam(T("don't wake them.","non svegliarli."),2.8,3.85,W/2,H*.8,58*u,w,{c:"#cfc4ae",from:1.05});slam(T("RUN.","CORRI."),4.1,5.15,W/2,H*.78,190*u,"Creepster",{c:"#e81e1e"})}
  else if(t>=5.85){fill("#000");const k=pr(5.85,6),fl=R(Math.floor(t*16))>.94?.5:1;glow(W/2,H*.4,W*.45,"#8a0c0c",.6*fl*k);title(P?["NIGHT","SHIFT"]:["NIGHT SHIFT"],H*.38,.4,"Creepster",{c:"#f2ece0",ex:"#8a0c0c",ed:.07},i=>({r:(R(i,Math.floor(t*12))-.5)*.03,a:k*fl}));text(T("FREE ROAM","A PIEDE LIBERO"),W/2,H*.56,58*u,"Creepster",{c:"#e81e1e",a:pr(6.4,6.8),ls:.2,max:W*.88})}
  bar({c:"#d81e1e",h:5,f:w,lc:"#b8a890",lb:T("Finding a torch","Cerco una torcia")})}},
// ---------- DueckCraft: blocks fall away and the island is behind them ----------
dc:{f:()=>DC.film,exit:"blocks",o:2.2,wait:7,
 snd:[...Array.from({length:12},(_,i)=>[.1+i*.16,all(N(150+R(i)*140,.07,"square",.035,90),Z(.05,900+R(i)*900,1,.09))]),[2.2,run([392,494,587,740],.18,1.4,"sine",.05)],[3.8,whoosh(.08)],[5.3,run([294,370,440,587],.12,1.6,"triangle",.05)],...[0,1,2,3,4,5,6,7,8].map(i=>[5.35+i*.07,N(200,.06,"square",.04,110)])],
 cuts:[{i:0,a:2.2,b:3.8,tr:"blocks",td:.8,alt:sky},{i:1,a:3.8,b:5.3,tr:"blocks",td:.5,alt:sky},{i:2,a:5.3,b:9,tr:"blocks",td:.6,alt:sky}],
 open(){wall();const s=W/(P?6:12),bx=(x,y,k)=>{if(k<=0)return;const e=1-bk(k);tile(x,y-e*H*.7,s,R(x*3,y)>.5?0:1)};
  const n=T("BUILD ANYTHING","COSTRUISCI TUTTO"),k=bk(pr(.35,.6));g.save();g.translate(W/2,H*.42);g.scale(k,k);text(n,0,0,120*u,"Lilita One",{c:"#fff",s:"#000",sw:.16,ex:"#222",ed:.09,max:W*.9});g.restore();const k2=bk(pr(1.1,1.35));g.save();g.translate(W/2,H*.58);g.scale(k2,k2);text(T("on an island with a volcano","su un'isola con un vulcano"),0,0,50*u,"Lilita One",{c:"#ffe04a",s:"#000",sw:.16,max:W*.9});g.restore()},
 over(){if(t<5.3){slam(T("MINE","SCAVA"),2.7,3.7,W*.2,H*.18,120*u,"Lilita One",{c:"#fff",s:"#000",sw:.16,ex:"#222",ed:.08,max:W*.36});slam(T("BUILD","COSTRUISCI"),4.1,5.2,W*.8,H*.18,120*u,"Lilita One",{c:"#8af05a",s:"#000",sw:.16,ex:"#222",ed:.08,max:W*.36})}
  else{title(["DueckCraft"],H*.38,.42,"Lilita One",{c:"#fff",s:"#000",sw:.14,ex:"#3a3a3a",ed:.14},i=>{const k=pr(5.35+i*.06,5.75+i*.06);return{y:(1-bo(k))*-2.4,c:i<5?"#8af05a":"#fff",a:cl(k*5)}})}
  bar({c:"#7fd04a",h:16,r:0,bg:"#000",tr:"#5a5a5a",f:"Lilita One",lc:"#fff",lb:T("Placing blocks","Metto i blocchi")})}},
// ---------- Call of Dueck ----------
cod:{f:()=>COD.film,exit:"slats",xc:"#1c0d0a",o:1.6,
 snd:[...Array.from({length:12},(_,i)=>[.1+i*.08,N(1500+R(i)*300,.02,"square",.015)]),[.05,N(70,3,"sawtooth",.04,70)],[1.1,run([880,880],.12,.07,"square",.04)],[1.6,all(boom(.26),Z(.3,1500,.4,.14))],[2.8,all(boom(.2),Z(.3,1500,.4,.1))],[4.2,Z(.5,400,.5,.12,"lowpass",.4)],[5.7,all(boom(.32),Z(.6,900,.4,.2))],[5.8,chord([98,147,196,233],2.4,"sawtooth",.03)]],
 cuts:[{i:0,a:1.6,b:2.8,tr:"glitch",td:.2,z:q=>1.1-q*.08,alt:embers},{i:1,a:2.8,b:4.2,tr:"punch",td:.2,alt:embers},{i:2,a:4.2,b:5.7,tr:"glitch",td:.2,sp:q=>q>.2?.55:1,z:q=>1+q*.08,alt:embers},{i:3,a:5.7,b:9,tr:"punch",sp:.6,alt:embers}],
 open(){fill("#0c0706");g.strokeStyle="rgba(255,90,50,.16)";g.lineWidth=1;for(let i=0;i<30;i++){line(i*W/30,0,i*W/30,H,"rgba(255,90,50,.1)",1);line(0,i*W/30,W,i*W/30,"rgba(255,90,50,.1)",1)}const f="DM Mono",x=W*.08;text(type(T("OPERATION: SUGO","OPERAZIONE: SUGO"),.05,40),x,H*.4,70*u,"Anton",{c:"#ff4a2a",al:"left",max:W*.8});text(type(T("02:14 · NIGHT MARKET, NAPLES","02:14 · MERCATO NOTTURNO, NAPOLI"),.4,44),x,H*.5,34*u,f,{c:"#ffd9b0",al:"left",max:W*.84});text(type(T("> the chef-bots have the recipe","> i chef-bot hanno la ricetta"),.9,50),x,H*.57,34*u,f,{c:"#b89a86",al:"left",max:W*.84});scan(.2)},
 over(){const re="#ff4a2a",f="Anton";if(t<5.7){tint("#ff6a2a",.1,"overlay");bars(1,"#0c0706");slam(T("THEY COOK.","LORO CUCINANO."),1.85,2.75,W*.5,H*.76,130*u,f,{c:"#fff",ex:"#7a1206",ed:.05});slam(T("WE SERVE.","NOI SERVIAMO."),4.55,5.6,W*.5,H*.76,150*u,f,{c:re,ex:"#200504",ed:.05})}
  else{tint("#1c0806",.55*pr(5.7,6));title(["CALL OF DUECK"],H*.42,.44,f,{c:"#fff",ex:re,ed:.04,lh:1.05},i=>{const k=pr(5.7+i*.02,5.95+i*.02);return{k:mix(3,1,o5(k)),a:k}});g.fillStyle=re;const w=Math.min(W*.7,760*u)*o5(pr(6.1,6.6));g.fillRect(W/2-w/2,H*.565,w,5*u)}
  many(26,i=>{const q=(t*.2*(1+R(i))+R(i,2))%1;disc(R(i,3)*W+Math.sin(t+i)*30*u,H*(1-q),(1+R(i,4)*2.5)*u,`rgba(255,${120+R(i)*100|0},60,${1-q})`)});vig(.6);bar({c:re,h:8,r:0,seg:26,f,lc:"#fff",lb:T("Loading sauce","Carico il sugo")});flash(1.6,.18);flash(5.7,.3,"#ffd0b0")}},
// ---------- Dueck Blast: every cut lands on a clear ----------
bb:{f:()=>BB.film,exit:"blocks",o:.75,
 snd:[...Array.from({length:4},(_,i)=>[.1+i*.14,N(220*2**(([0,4,7,12][i])/12),.16,"triangle",.07)]),...pulse(.75,5.1,128,.08),[.75,whoosh(.1)],[2.2,whoosh(.1)],[3.65,whoosh(.1)],[5.1,all(run([523,659,784,1047,1319,1568],.06,.35,"triangle",.06),boom(.2))],[6.4,()=>S_.coin()]],
 cuts:[{i:0,a:.75,b:2.2,tr:"blocks",td:.4,z:q=>1.35+q*.1,y:P?0:.08,sp:1},{i:1,a:2.2,b:3.65,tr:"up",z:q=>1.5+q*.1,y:.08,ro:-.04},{i:2,a:3.65,b:5.1,tr:"whip",z:q=>1.65+q*.15,y:.08,ro:.04},{i:1,a:5.1,b:9,tr:"blocks",td:.5,sp:.6,z:1.15}],
 open(){grad("#101a5a","#2a1a7a");const C=["#ff4a6a","#ffb52a","#3ad66a","#35b8ff"];for(let i=0;i<4;i++){const k=bo(pr(.05+i*.12,.4+i*.12)),s=Math.min(W,H)*.2,x=W/2+(i-1.5)*s*1.06,y=mix(-s,H/2,k);rr(x-s/2,y-s/2+s*.08,s,s,s*.12,"#00000055");rr(x-s/2,y-s/2,s,s,s*.12,C[i]);rr(x-s*.42,y-s*.42,s*.84,s*.3,s*.1,"rgba(255,255,255,.35)")}},
 over(){const C=["#ff4a6a","#ffb52a","#3ad66a","#35b8ff"];if(t<5.1){vig(.45,"8,10,50");[["×2",1.1,2.15,.2,.24],["×4",2.55,3.6,.8,.24],["×8",4.0,5.05,.2,.28]].forEach(([s,a,b,x,y],i)=>slam(s,a,b,W*(P?.5:x),H*(P?.14:y),(170+i*50)*u,"Lilita One",{c:C[(i+1)%4],s:"#fff",sw:.12,ex:"#0a1440",ed:.09,r:(i%2?1:-1)*.1}))}
  else{tint("#0a1440",.62*pr(5.1,5.4));title(["DUECK","BLAST"],H*.42,.6,"Lilita One",{c:"#fff",s:"#0a1440",sw:.18,ex:"#0a1440",ed:.12,lh:.98},i=>{const k=pr(5.15+i*.05,5.6+i*.05);return{y:(1-bo(k))*-3,c:["#ff5a78","#ffbe3a","#4ade78","#45c2ff","#c07aff"][i%5],a:cl(k*5),k:1+.05*Math.sin(t*5+i)}})}
  bar({c:"#ffe04a",h:20,seg:8,r:6,bg:"#0a1440",f:"Lilita One",lc:"#fff",lb:T("Stacking","Impilo")});flash(5.1,.25)}},
// ---------- Espresso Jet: speed ramps up the mountain ----------
jt:{f:()=>JT.film,exit:"wave",xc:"#3a1a0c",o:1.2,
 snd:[[.05,Z(1.1,900,.5,.06,"lowpass",.8)],...[0,1,2,3,4,5].map(i=>[.2+i*.14,N(300+i*50,.06,"sine",.05,500+i*60)]),[1.2,all(Z(1.6,500,.4,.26,"lowpass",.2),N(80,1.4,"sawtooth",.07,320))],...pulse(1.3,5.3,150,.08),[2.7,whoosh(.18)],[4.0,whoosh(.18)],[5.3,all(boom(.24),chord([330,415,494,659],2,"sawtooth",.022))],[5.7,()=>S_.coin()]],
 cuts:[{i:0,a:1.2,b:2.7,sp:q=>.7+q*q*1.6,tr:"punch",z:q=>1.12-q*.1},{i:1,a:2.7,b:4,sp:1,tr:"whip",td:.22,z:1.03},{i:2,a:4,b:5.3,sp:q=>q>.6?.35:1.1,tr:"whip",td:.22,z:q=>1.03+q*.14},{i:1,a:5.3,b:9,sp:.3,tr:"punch",z:1.06}],
 open(){grad("#1c0c06","#5a2a12");glow(W/2,H*.95,W*.5,"#ff7a1a",.5+pr(0,1.2)*.5);const n=3-Math.min(2,Math.floor(t/.4)),q=(t%.4)/.4;if(t<1.2){g.save();g.translate(W/2,H*.46);const z=mix(1.7,1,o5(cl(q*2)));g.scale(z,z);text(String(n),0,0,H*.5,"Lilita One",{c:"#ffe9c0",ex:"#b8481a",ed:.05,a:1-i3(q)*.6});g.restore()}},
 over(){if(t<5.3){if(t>2.7&&t<4)tint("#7aa8e0",.5);lines_(24,"#fff",.24,.35,.5);const d=t<2.7?30+pr(1.2,2.7)*280:t<4?3900+pr(2.7,4)*420:6100+pr(4,5.3)*380,k=o5(pr(1.3,1.7));text(Math.round(d).toLocaleString()+" m",W-50*u,H*.13,100*u,"Lilita One",{c:"#ffe04a",s:"#3a1a0c",sw:.16,al:"right",a:k});slam(T("ONE CUP.","UNA TAZZA."),1.7,2.65,W*.36,H*.22,100*u,"Lilita One",{c:"#fff",s:"#3a1a0c",sw:.16,r:-.05,max:W*.45});slam(T("TWO CUPS.","DUE TAZZE."),3.0,3.95,W*.36,H*.22,110*u,"Lilita One",{c:"#fff",s:"#3a1a0c",sw:.16,r:.04,max:W*.45});slam(T("TOO MANY CUPS.","TROPPE TAZZE."),4.3,5.25,W*.34,H*.24,110*u,"Lilita One",{c:"#ff9a3a",s:"#3a1a0c",sw:.16,r:-.04,max:W*.6})}
  else{tint("#3a1a0c",.62*pr(5.3,5.6));title(["ESPRESSO","JET"],H*.41,.58,"Lilita One",{c:"#fff3d8",s:"#3a1a0c",sw:.18,ex:"#b8481a",ed:.13,lh:1},i=>{const k=pr(5.3+i*.03,5.7+i*.03);return{x:(1-o5(k))*-5,r:-.03,c:i<8?"#fff3d8":"#ffb03a",a:cl(k*4)}})}
  bar({c:"#ffb03a",f:"Lilita One",lc:"#ffe9c0",h:14,lb:T("Brewing","La moka borbotta"),tip:(x,y,h)=>{glow(x,y,h*3,"#ff8a2a",.8)}});flash(1.2,.3,"#ffe9c0");flash(5.3,.3)}},
// ---------- Pay Dirt: one drop through the ground, straight past the obvious ----------
pd:{f:()=>PDIRT.film,light:1,exit:"iris",xc:"#1c1016",o:.95,
 snd:[[.05,Z(.85,5200,.8,.07,"highpass",.6)],[.95,all(boom(.24),Z(1.5,420,.5,.24,"lowpass",.3))],...pulse(1,5.2,132,.07),[2.4,all(whoosh(.16),Z(1.3,380,.5,.2,"lowpass",.1))],[3.8,all(whoosh(.16),Z(1.3,420,.5,.2,"lowpass",.1))],[4.55,run([523,659,784,1047,1319],.06,.4,"triangle",.06)],[5.2,all(boom(.26),chord([262,330,392,523],2,"triangle",.05))]],
 cuts:[{i:0,a:.95,b:2.4,tr:"punch",z:q=>1.75-q*.35,y:-.12},{i:1,a:2.4,b:3.8,tr:"up",td:.26,z:1.25,y:-.04,ro:.03},{i:2,a:3.8,b:5.2,tr:"up",td:.26,z:q=>1.2+q*.45,y:q=>-.04-q*.07,ro:-.03},{i:3,a:5.2,b:9,tr:"punch",z:1.02}],
 open(){fill("#150b10");const k=pr(.05,.9),x=mix(W*.12,W*.88,k),y=H/2;g.setLineDash([16*u,7*u]);line(x,y,W*.88,y,"#e9cf9a",9*u);g.setLineDash([]);glow(x,y,170*u,"#ff9a2a",1);disc(x,y,9*u,"#fff6dc");many(18,i=>{const a=R(i,Math.floor(t*40))*TAU,r=(20+R(i,Math.floor(t*40)+9)*70)*u;line(x+Math.cos(a)*r*.4,y+Math.sin(a)*r*.4,x+Math.cos(a)*r,y+Math.sin(a)*r,i%2?"#ffe27a":"#ff8a2a",3*u)})},
 over(){const f="Bowlby One",o={c:"#fff6e2",s:"#241722",sw:.14,ex:"#d8491a",ed:.08};
  if(t<5.2){const d=live?PDIRT.film.cv().dataset.m|0:0;text(d.toLocaleString("en-US")+" m",W-46*u,H*.12,72*u,f,{...o,al:"right",a:o5(pr(1,1.3))});
   const X=P?.5:.27,m=W*(P?.86:.4);slam(T("NAME ONE THING.","DI' UNA COSA."),1.25,2.35,W*X,H*.25,86*u,f,{...o,r:-.04,max:m});slam(T("NOT THAT ONE.","NON QUELLA."),2.65,3.75,W*X,H*.25,86*u,f,{...o,r:.03,max:m});slam(T("RARER.","PIÙ RARA."),4.05,5.15,W*X,H*.25,124*u,f,{...o,c:"#7df0ff",r:-.04,max:m})}
  else{tint("#1c1016",.5*pr(5.2,5.5));title(["PAY DIRT"],H*(P?.3:.33),.34,f,{c:"#fff6e2",s:"#241722",sw:.12,ex:"#ff7a35",ed:.13,lh:1.02},i=>{const k=pr(5.2+i*.05,5.6+i*.05);return{y:(1-bo(k))*-2.6,a:cl(k*5)}});text(T("The rarer your answer, the deeper you dig.","Più rara la risposta, più a fondo scavi."),W/2,H*(P?.49:.53),30*u,"700 DM Sans",{c:"#ffe9c8",a:pr(6,6.5),max:W*.88})}
  bar({c:"#ffb52a",bg:"#241722",h:14,f,lc:"#fff6e2",lb:T("Drilling","Si scava"),tip:(x,y,h)=>glow(x,y,h*3,"#ff8a2a",.9)});flash(.95,.25,"#ffe9b0");flash(5.2,.3,"#fff1d0")}},
// ---------- the black card, on purpose ----------
lo:{exit:"fade",snd:[],draw(){fill("#000");text("Helen Keller Simulator",W/2,H*.47,54*u,"Abril Fatface",{c:"#fff",a:pr(.8,2)*(1-pr(3.6,4.4)),max:W*.88});text(T("Best played with the lights off.","Meglio a luci spente."),W/2,H*.5,26*u,"700 DM Sans",{c:"#8a8a8a",a:pr(4.6,5.4)*(1-pr(6.6,7.4)),max:W*.88});const w=Math.min(W*.4,260);g.fillStyle="#1c1c1c";g.fillRect((W-w)/2,H-52,w,2);g.fillStyle="#5a5a5a";g.fillRect((W-w)/2,H-52,w*load(),2)}}
};
// ---------- backdrops, for the seconds before a game can be filmed and for machines that can't ----------
function synth(a=1){grad("#0d0420","#3a0a4a","#ff4a7a");const h=H*.6;disc(W/2,h,H*.3,"#ffb84a");for(let i=0;i<7;i++){g.fillStyle="#7a1a5a";g.fillRect(0,h-H*.02-i*H*.04,W,(7-i)*2.2*u)}g.fillStyle="#0d0420";g.fillRect(0,h,W,H-h);for(let i=-14;i<=14;i++)line(W/2+i*30*u,h,W/2+i*W*.16,H,"rgba(255,47,125,.7)",2*u);for(let i=0;i<9;i++){const q=((i+t*2.4)%9)/9;line(0,h+(H-h)*q*q,W,h+(H-h)*q*q,"rgba(255,47,125,.7)",2*u)}if(a<1)fill("#08040f",1-a*.5)}
function dark(){fill("#020203");const x=W*(.5+Math.sin(t*1.1)*.2),y=H*(.5+Math.sin(t*1.7)*.08);glow(x,y,H*.5,"#c8b890",.2)}
function plain(){grad("#1a1420","#4a2a3a")}
function burst(){rays(W/2,H/2,20,"#ffd92e","#ffbf12",t*.5)}
function sky(){grad("#4a9af0","#a8dcff");for(let i=0;i<9;i++){const x=((R(i)+t*.03)%1.2-.1)*W,y=R(i,2)*H*.4;g.fillStyle="#ffffffcc";g.fillRect(x,y,160*u,40*u);g.fillRect(x+40*u,y-28*u,90*u,40*u)}const s=W/16;for(let i=0;i<16;i++){const y=H*.7+Math.sin(i*.9)*s*.8;for(let j=0;j<7;j++)tile((i+.5)*s,y+(j+.5)*s,s,j?1:0)}}
function embers(){grad("#120806","#5a1c0a");glow(W/2,H,W*.6,"#ff5a1a",.6)}
function tile(x,y,s,k){const c=k?["#8a5a36","#7a4e2e","#94643e"]:["#6ab83e","#5aa432","#7ac84e"],p=s/8;for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=c[Math.floor(R(i+j*8,x>0?k:2)*3)];g.fillRect(x-s/2+i*p,y-s/2+j*p,p+.6,p+.6)}}
let WALL=null;function wall(){const n=P?6:12,s=W/n;if(!WALL||WALL.w!==W){const c=document.createElement("canvas");c.width=Math.ceil(W);c.height=Math.ceil(H);const G0=g;g=c.getContext("2d");for(let y=0;y*s<H;y++)for(let x=0;x<n;x++)tile((x+.5)*s,(y+.5)*s,s,y?1:0);g=G0;WALL={c,w:W}}fill("#2a1a10");const k=t<.6?o5(pr(0,.6)):1;g.drawImage(WALL.c,0,(1-k)*H,W,H);fill("#000",.25)}
const snowy=(n,sp)=>many(n,i=>{const q=((t*.16*(1+R(i))*sp+R(i,2))%1);disc(((R(i,3)-q*.3*sp)%1+1)%1*W,q*H,(1.5+R(i,4)*4)*u,"rgba(255,255,255,.85)")});
const noise=a=>many(500*a+40,i=>{g.fillStyle=R(i,Math.floor(t*40))>.5?`rgba(230,240,235,${a})`:`rgba(0,0,0,${a})`;g.fillRect(R(i,(t*40|0)+.3)*W,R(i+3,(t*40|0)+.7)*H,46*u*R(i,t*40|0),4*u)});
// ---------- the way each intro gives way to the game: k 0..1, the last frame is painted in `f` ----------
function leave(kind,k,f,c){const fr=()=>g.drawImage(f,0,0,W,H);g.clearRect(0,0,W,H);
  if(kind==="iris"){const r=Math.hypot(W,H)*.55;g.save();g.beginPath();g.rect(0,0,W,H);g.arc(W/2,H/2,r*i3(k),0,TAU,true);g.clip("evenodd");fr();fill(c,cl(k*3));g.restore()}
  else if(kind==="slats"){const n=9,sl=W*.22;for(let i=0;i<n;i++){const q=io(cl(k*1.7-i*.075)),y=i*H/n;g.save();g.beginPath();g.rect(0,y,W,H/n+1);g.clip();g.translate(q*(W+sl)*(i%2?-1:1),0);fr();fill(c,cl(k*2.2)*.9);g.restore()}}
  else if(kind==="blocks"){const n=W<H?8:16,s=W/n;for(let y=0;y*s<H;y++)for(let x=0;x<n;x++){const q=cl(k*2-R(x*13+y*7));if(q>=1)continue;g.save();g.translate((x+.5)*s,(y+.5)*s+i3(q)*H*.35);g.scale(1-q,1-q);g.beginPath();g.rect(-s/2,-s/2,s+1,s+1);g.clip();g.drawImage(f,-(x+.5)*s,-(y+.5)*s,W,H);g.restore()}}
  else if(kind==="wave"){const y=mix(H*1.15,-H*1.2,io(k)),pt=o=>{g.beginPath();g.moveTo(0,o);for(let x=0;x<=W+20;x+=20)g.lineTo(x,o+Math.sin(x/(120*u)+k*9)*26*u)};
    g.save();pt(y+H*1.15);g.lineTo(W,-H);g.lineTo(0,-H);g.clip();fr();g.fillStyle=c;pt(y);g.lineTo(W,H*3);g.lineTo(0,H*3);g.fill();g.restore()}
  else if(kind==="static"){if(k<.45){fr();for(let i=0;i<700;i++){g.fillStyle=R(i,k*90)>.5?"rgba(230,240,235,.7)":"rgba(0,0,0,.7)";g.fillRect(R(i,k*51)*W,R(i+3,k*43)*H,40*u*R(i,k),5*u)}}else{const q=(k-.45)/.55;g.fillStyle="#fff";const h=H*(1-o5(q))*.5;g.globalAlpha=1-q;g.fillRect(0,H/2-h*.1,W,h*.2);g.globalAlpha=1}}
  else{g.globalAlpha=1-k;fr();g.globalAlpha=1}}
// ---------- the player ----------
function play(key,open){const s=G[key];if(on)return;if(!s)return open();
  const box=document.createElement("div"),cv=document.createElement("canvas"),sk=document.createElement("button");box.id="intro";box.setAttribute("role","dialog");box.setAttribute("aria-label",T("Loading","Caricamento"));box.style.cssText="position:fixed;inset:0;z-index:2147483600;background:#000;cursor:default;touch-action:none;opacity:0;transition:opacity .16s";cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";
  sk.textContent=T("Skip","Salta")+" ›";sk.style.cssText="position:absolute;right:max(18px,env(safe-area-inset-right));top:max(16px,env(safe-area-inset-top));padding:9px 16px;border-radius:999px;border:1px solid #ffffff55;background:#0000008c;color:#fff;font:700 13px 'DM Sans',sans-serif;cursor:pointer;opacity:0;transition:opacity .4s";
  box.append(cv,sk);document.body.appendChild(box);requestAnimationFrame(()=>box.style.opacity=1);setTimeout(()=>sk.style.opacity=.85,1200);
  g=cv.getContext("2d");Q=PERF?.35:1;const quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
  F=null;FK="";live=false;cut=-1;SAVE={};try{F=s.f&&(!PERF||s.light)?s.f():null}catch(e){console.error("intro",key,e)}if(F)FK=F.k;
  let now0=0,raf=0,done=0,si=0,end=0,fr=null,gone=false,bnd=null,loaded=0,late=0,was_=0;t=0;const snd=[...s.snd].sort((a,b)=>a[0]-b[0]);
  const size=()=>{const d=Math.min(devicePixelRatio||1,PERF?1:2);W=innerWidth;H=innerHeight;P=H>W*1.05;u=Math.min(W/(P?620:1200),H/720);cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0)};size();addEventListener("resize",size);
  const key_=e=>{e.stopPropagation();e.preventDefault();if(e.type==="keydown"&&(e.key==="Escape"||e.key==="Enter")&&!e.repeat)skip()};addEventListener("keydown",key_,true);addEventListener("keyup",key_,true);
  const stopKeys=()=>{removeEventListener("keydown",key_,true);removeEventListener("keyup",key_,true)};
  const skip=()=>{if(!done)finish()};sk.onclick=e=>{e.stopPropagation();skip()};box.onclick=e=>e.stopPropagation();
  // put the game back exactly as it was before the cameras came
  function wrap(){if(!F)return;const f=F;F=null;live=false;if(loaded||f.pre)try{FK=f.k;crew(()=>f.off(),true)}catch(e){console.error("intro",key,e)}SAVE={}}
  // the game opens under the last frame, which stays up until the game has drawn itself
  function finish(){done=1;if(bnd){bnd.stop(t>=D?1.4:.3);bnd=null}sk.remove();fr=snap(cv);setTimeout(async()=>{stopKeys();wrap();const lim=new Promise(r=>setTimeout(r,6000));try{await Promise.race([open(),lim])}catch(e){console.error(e)}setTimeout(()=>{end=performance.now();box.style.background="none";box.style.pointerEvents="none"},key==="cr"||key==="mf"||key==="cod"||key==="dc"?350:120)},30)}
  function clean(){if(gone)return;gone=true;if(bnd){bnd.stop(.2);bnd=null}wrap();cancelAnimationFrame(raf);removeEventListener("resize",size);stopKeys();box.remove();on=null;cut=-1}
  function frame(now){if(gone)return;raf=requestAnimationFrame(frame);const dt=now0?Math.min(.1,(now-now0)/1000):0;now0=now;
    if(!done){
      // the opening card stays up while a heavy game is still building its shaders, for a few seconds at most
      if(F&&!loaded&&t>(s.o||0)-.12-(s.o>.5?.3:0)&&(!F.ready||F.ready())){loaded=1;try{const ok=crew(()=>F.load({film:1,clientWidth:W,clientHeight:H}),true);live=ok!==false}catch(e){console.error("intro",key,e);live=false}now0=performance.now()}
      if(F&&!loaded&&t+dt>=s.o){late+=dt;if(late<(s.wait||4))t=Math.min(t,s.o-.001);else t+=dt}else t+=dt*(quiet&&t>5.8?.25:1);
      if(!bnd&&!S.mute)try{bnd=SOUND.band(key,(s.cuts||[]).map(c=>c.a));if(bnd&&t>.3)bnd.skip(t)}catch(e){console.error("intro sound",e)}if(bnd)try{bnd.tick(t)}catch(e){console.error("intro sound",e);bnd.stop(.1);bnd={tick(){},stop(){},skip(){}}}
      while(si<snd.length&&snd[si][0]<=t){const q=snd[si++];if(t-q[0]<.5)try{q[1]()}catch(e){}}
      g.save();g.clearRect(0,0,W,H);try{
        if(s.draw)s.draw();else{if(t<s.o&&s.open){s.open();cut=0}else{if(live&&!was_){was_=1;cut=0}const c=s.cuts.find(c=>t<c.b);if(c&&t>=c.a)shot(c,dt)}if(t>=s.o)s.over()}
      }catch(e){if(!s.err)console.error("intro",key,e);s.err=1}g.restore();
      if(s.cuts&&s.cuts.some(c=>t<c.a+.0&&t+.06>=c.a)){if(last_.width!==cv.width||last_.height!==cv.height){last_.width=cv.width;last_.height=cv.height}lg_.drawImage(cv,0,0)}
      if(t>=D)finish();return}
    if(end){const k=(now-end)/750;if(k>=1)return clean();g.save();leave(s.exit,cl(k),fr,s.xc||"#000");g.restore()}}
  // wait a moment for the title fonts, so the first card is right
  const go=()=>{if(!raf&&!gone)raf=requestAnimationFrame(frame)};Promise.race([document.fonts?Promise.all(["Lilita One","Abril Fatface","Anton","Limelight","Creepster","Bowlby One","DM Mono"].map(f=>document.fonts.load("40px '"+f+"'").catch(()=>0))):0,new Promise(r=>setTimeout(r,900))]).then(go);
  if(F&&F.pre)try{F.pre()}catch(e){console.error("intro",key,e);F=null}
  on={at:v=>{t=v;si=snd.length;if(bnd)bnd.skip(v)},skip,clean,get t(){return t},get live(){return live},get done(){return done}}}
return{play,G,crew,get on(){return on},D}})();
// ===== /Game intros =====
