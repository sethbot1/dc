// ===== INK: the shared art engine for the 2D games =====
// A game paints its scene as usual, then hands the picture to the graphics card, which draws it again in that game's own
// style: ink outlines, a warm and a cool rim light around the characters, brush strokes, halftone, bloom, paper, wet floors.
// The HUD is drawn afterwards, on top, so text always stays sharp.
//   const L=INK.layer(g)            a see-through canvas on top of the scene, for the characters (null when effects are off)
//   INK.show(g,"style",L,{t,floor}) puts scene + characters through the style and back onto g
// It switches itself off with the "no heavy effects" button, without WebGL 2, or step by step on a computer that can't keep up.
const INK=(()=>{
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// ink/rim: pixels at 1000px tall · edge: ink on the lines inside the picture · kuwa: brush size · steps: flat colour bands
const BASE={ink:2.6,inkC:"#0a0710",rim:3.4,rimA:"#ff9a3c",rimB:"#8a4dff",rimK:.95,dir:[.7,-.7],edge:.3,edgeBg:.12,kuwa:0,steps:0,tone:0,toneS:7,toneC:"#0a0710",shC:"#0a0a18",liC:"#ffffff",grade:0,bloom:.35,th:.72,sat:1.08,con:.15,vig:.35,grain:.03,paper:0,wet:0,vhs:0,shadow:0};
const ST={
  // Difesa Dueck: a night market lit by lanterns
  lantern:{ink:2.6,rimA:"#ffb347",rimB:"#4d6dff",edge:.35,edgeBg:.35,shC:"#0c1036",liC:"#ffd79a",grade:.42,bloom:.75,th:.62,con:.3,vig:.55,sat:1.15,shadow:.45},
  // La Pesca: a Japanese woodblock print
  ukiyo:{ink:1.5,inkC:"#14284a",rimA:"#ffe6b0",rimB:"#4a86c8",rimK:.25,edge:0,edgeBg:0,steps:0,shC:"#12305a",liC:"#fff0d2",grade:.08,bloom:.22,th:.85,con:.08,vig:.18,grain:0,paper:.1,sat:1.08},
  // La Discesa: a 1930s ski-resort poster
  poster:{ink:1.7,inkC:"#22335c",rimA:"#ffe0a0",rimB:"#5b82ff",rimK:.35,edge:0,edgeBg:0,steps:0,shC:"#1c3a6a",liC:"#fff2dc",grade:.1,bloom:.18,th:.9,con:.08,vig:.12,grain:0,paper:0,sat:1.1},
  // La Meta: a street match under floodlights
  rimlight:{ink:2.8,rim:3.6,rimA:"#ff8f2e",rimB:"#7b4dff",edge:.45,edgeBg:.1,shC:"#1a1450",liC:"#ffe2b0",grade:.18,bloom:.7,th:.7,con:.2,vig:.42,sat:1.25,shadow:.35},
  // Espresso Jet: neon Italy after dark
  neon:{ink:2.8,rim:3.6,rimA:"#ff7a3c",rimB:"#35e0ff",edge:.4,edgeBg:.16,shC:"#120a36",liC:"#ffd9c0",grade:.25,bloom:.95,th:.58,con:.28,vig:.45,sat:1.25,wet:.55},
  // Dueck's Pizzeria: a pop-art comic
  comic:{ink:4.4,rim:3.2,rimA:"#fff2b0",rimB:"#ff3d2e",rimK:.75,edge:.6,edgeBg:.3,tone:.5,toneS:8,toneC:"#1a0420",shC:"#22062e",liC:"#ffe9b8",grade:.3,bloom:.4,th:.72,con:.28,vig:.45,sat:1.25,shadow:.5},
  // Night Shift: a horror comic in solid blacks
  hellish:{ink:3.4,inkC:"#000000",rimA:"#ff4a2a",rimB:"#2f7d8a",edge:.85,edgeBg:.75,steps:0,shC:"#10182c",liC:"#ffe2b0",grade:.18,bloom:.7,th:.5,con:.12,vig:.35,grain:.035,sat:1.3},
  // Dueck Blast: jewels on a jeweller's table
  jewel:{ink:2.6,rim:2.6,rimA:"#ffd98a",rimB:"#7a5cff",rimK:.6,edge:.12,edgeBg:.1,bloom:.7,th:.68,con:.18,vig:.4,sat:1.18,shadow:.55},
  // La Famiglia on phones and old computers: noir from above
  noir:{ink:2.6,rimA:"#ff8a30",rimB:"#8a3cff",edge:.55,edgeBg:.5,shC:"#0c0826",liC:"#ffd9a0",grade:.38,bloom:.6,th:.66,con:.35,vig:.5,sat:1.12,shadow:.3},
  // the horses: a painted racetrack poster
  gouache:{ink:2.4,inkC:"#1a0f14",rimA:"#ffc46a",rimB:"#5a4dff",rimK:.7,edge:.35,edgeBg:.15,kuwa:3,shC:"#241030",liC:"#ffe2b0",grade:.26,bloom:.45,th:.75,con:.22,vig:.35,grain:.035,paper:.3,sat:1.2}};
const V=`#version 300 es
const vec2 P[3]=vec2[3](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 v;void main(){v=P[gl_VertexID]*.5+.5;gl_Position=vec4(P[gl_VertexID],0.,1.);}`;
// brush strokes: every pixel takes the calmest of the four patches around it (Kuwahara)
const F_KU=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a;uniform vec2 px;out vec4 o;
void q(vec2 s,inout float best,inout vec3 col){vec3 m=vec3(0.),n=vec3(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec3 c=texture(a,v+vec2(i,j)*s*px).rgb;m+=c;n+=c*c;}m/=16.;n=abs(n/16.-m*m);float d=n.r+n.g+n.b;if(d<best){best=d;col=m;}}
void main(){float b=1e9;vec3 c=vec3(0.);q(vec2(1,1),b,c);q(vec2(-1,1),b,c);q(vec2(1,-1),b,c);q(vec2(-1,-1),b,c);o=vec4(c,1.);}`;
const F_MIX=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a,f;uniform vec2 px;uniform float th;out vec4 o;
void main(){vec3 s=vec3(0.);for(int i=-1;i<2;i+=2)for(int j=-1;j<2;j+=2){vec2 u=v+vec2(i,j)*px;vec4 k=texture(f,u);vec3 c=texture(a,u).rgb*(1.-k.a)+k.rgb;s+=c;}s*=.25;float l=max(s.r,max(s.g,s.b));o=vec4(s*smoothstep(th,1.05,l),1.);}`;
const F_BL=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a;uniform vec2 px;out vec4 o;
void main(){vec3 c=texture(a,v).rgb*.227;c+=(texture(a,v+px*1.385).rgb+texture(a,v-px*1.385).rgb)*.316;c+=(texture(a,v+px*3.231).rgb+texture(a,v-px*3.231).rgb)*.0703;o=vec4(c,1.);}`;
const F_ALL=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a,f,b,b2;uniform vec2 px,dir,res;
uniform float ink,rim,rimK,edge,edgeBg,steps,tone,toneS,grade,bloom,sat,con,vig,grain,paper,wet,flr,vhs,shd,t,hf,u;
uniform vec3 inkC,rimA,rimB,toneC,shC,liC;out vec4 o;
float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(hh(i),hh(i+vec2(1,0)),k.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),k.x),k.y);}
vec3 bgAt(vec2 p){return texture(a,p).rgb;}
vec3 fgAt(vec2 p){vec4 k=texture(f,p);return k.a>.01?k.rgb/k.a:vec3(0.);}
float sob(vec2 p,float w,bool top){float m[8];int n=0;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){if(i==0&&j==0)continue;vec2 q=p+vec2(i,j)*px*w;m[n++]=L(top?fgAt(q):bgAt(q));}
 return length(vec2(m[2]+2.*m[4]+m[7]-m[0]-2.*m[3]-m[5],m[5]+2.*m[6]+m[7]-m[0]-2.*m[1]-m[2]));}
vec3 look(vec2 p,bool full){vec3 c=bgAt(p);float A=hf>.5?texture(f,p).a:0.;
 if(edgeBg>0.&&full)c=mix(c,inkC,smoothstep(.22,.75,sob(p,u,false))*edgeBg);
 if(hf>.5){
  // a soft contact shadow, then the ink line around the characters
  if(shd>0.&&full){float s=0.;for(int i=1;i<5;i++)s+=texture(f,p+vec2(-dir.x,-dir.y)*px*float(i)*u*2.6*vec2(-1.,1.)).a;c*=1.-s*.25*shd*(1.-A);}
  float mx=A;for(int i=0;i<12;i++){float an=float(i)*.5236;mx=max(mx,texture(f,p+vec2(cos(an),sin(an))*px*ink).a);}
  c=mix(c,inkC,smoothstep(.35,.75,mx)*(1.-smoothstep(.4,.9,A)));
  if(A>.01){vec4 K=texture(f,p);vec3 k=K.rgb/K.a;
   if(edge>0.&&full)k=mix(k,inkC,smoothstep(.3,.95,sob(p,u,true))*edge*A);
   if(rimK>0.){vec2 d=normalize(dir)*px;float r1=1.-texture(f,p+d*rim).a,r2=1.-texture(f,p-d*rim*.8).a;float ly=.45+.55*L(k);
    k=mix(k,rimA*1.12,smoothstep(.45,.9,r1)*rimK*A*(.55+.45*ly));k=mix(k,mix(k*.6,rimB,.75),smoothstep(.45,.9,r2)*rimK*.8*A*(1.-smoothstep(.45,.9,r1)));}
   c=c*(1.-A)+k*A;}}
 return c;}
void main(){vec2 p=v;
 if(vhs>0.){float ln=floor(v.y*res.y/3./u);p.x+=(hh(vec2(ln,floor(t*12.)))-.5)*.0016*vhs*4.+step(.985,hh(vec2(floor(v.y*22.),floor(t*5.))))*.006*vhs*3.;}
 vec3 c=look(p,true);
 if(vhs>0.){vec2 e=vec2(px.x*2.2*u*vhs*2.,0.);c.r=mix(c.r,look(p+e,false).r,.6);c.b=mix(c.b,look(p-e,false).b,.6);}
 // the wet street: everything above it, upside down, broken up by ripples
 if(wet>0.&&v.y<flr){float d=(flr-v.y)/max(flr,.001);float rp=(vn(vec2(v.x*res.x/u*.02,v.y*res.y/u*.22+t*.8))-.5);vec2 q=vec2(v.x+rp*.018*(.3+d),flr+(flr-v.y)*2.6+rp*.02);vec3 r=look(q,false)+texture(b,q).rgb*bloom;
  float pu=smoothstep(.3,.62,vn(vec2(v.x*res.x/u*.006+7.,v.y*res.y/u*.03)));c=mix(c*(1.-.35*wet),c*.35+r*.95,wet*(.35+.6*pu)*(1.-d*.45));}
 if(steps>0.){float l=L(c),q=(floor(l*steps+.5+(vn(gl_FragCoord.xy/u*.35)-.5)*.35))/steps;c*=mix(1.,(q+.02)/(l+.02),.8);}
 float l=L(c);
 if(grade>0.){vec3 g=mix(shC,liC,smoothstep(0.,1.,l));c=mix(c,mix(g*l*1.35+shC*.22,c*mix(vec3(1.),liC,.5),.35),grade);}
 if(tone>0.){float a1=.42;mat2 R=mat2(cos(a1),-sin(a1),sin(a1),cos(a1));vec2 g=R*gl_FragCoord.xy/(toneS*u);float d=length(fract(g)-.5),k=1.-smoothstep(.12,.62,l);float dt=smoothstep(k*.62,k*.62-.12,d)*step(.02,k);c=mix(c,mix(c,toneC,.55),dt*tone);}
 c+=(texture(b,p).rgb*.75+texture(b2,p).rgb*.85)*bloom;
 l=L(c);c=mix(vec3(l),c,sat);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),con);
 vec2 z=(v-.5)*vec2(res.x/res.y,1.);c*=1.-vig*smoothstep(.35,1.05,length(z)*.95);
 if(paper>0.){vec2 g=gl_FragCoord.xy/u;float w=vn(g*vec2(.06,.9))*.5+vn(g*vec2(.9,.05))*.3+vn(g*.45)*.35;c*=1.-paper*.17*(w-.45);c=mix(c,c*vec3(1.02,.985,.93)+vec3(.018,.012,0.),paper);}
 if(vhs>0.)c*=1.-vhs*.35*(.5+.5*sin(gl_FragCoord.y*2.1/u));
 c+=(hh(gl_FragCoord.xy+fract(t)*61.)-.5)*grain*(1.2-l*.6);o=vec4(c,1.);}`;
let gl=null,cv=null,P={},T={},FB={},dead=false,w=0,h=0,lay=null,lg=null,lvl=2,cur="",slow=0,n=0,last=0;
function init(){if(gl||dead)return!!gl;try{cv=document.createElement("canvas");gl=cv.getContext("webgl2",{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true,powerPreference:"high-performance"})}catch(e){}
  if(!gl){dead=true;return false}
  cv.addEventListener("webglcontextlost",()=>{dead=true;gl=null});
  const sh=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.error("INK",gl.getShaderInfoLog(x));dead=true}return x};
  const mk=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const U={},c=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<c;i++){const k=gl.getActiveUniform(p,i).name;U[k]=gl.getUniformLocation(p,k)}return{p,U}};
  P={ku:mk(F_KU),mix:mk(F_MIX),bl:mk(F_BL),all:mk(F_ALL)};if(dead){gl=null;return false}
  gl.bindVertexArray(gl.createVertexArray());for(const k of["bg","fg"])T[k]=tex();return true}
function tex(){const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);for(const[k,q]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,q);return x}
function size(W,H){if(w===W&&h===H)return;w=W;h=H;cv.width=W;cv.height=H;
  const mk=(k,a,b)=>{if(FB[k]){gl.deleteFramebuffer(FB[k].f);gl.deleteTexture(FB[k].t)}const x=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,a,b,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x,0);FB[k]={f,t:x,w:a,h:b}};
  const q=k=>[Math.max(1,W>>k),Math.max(1,H>>k)];mk("ku",W,H);mk("b0",...q(2));mk("b1",...q(2));mk("c0",...q(4));mk("c1",...q(4))}
const on=()=>!PERF&&lvl>0&&!dead&&init();
// characters go on their own see-through canvas, drawn with the same scale and position as the scene
function layer(g){if(!on())return null;const c=g.canvas;if(!lay){lay=document.createElement("canvas");lg=lay.getContext("2d")}
  if(lay.width!==c.width||lay.height!==c.height){lay.width=c.width;lay.height=c.height}else{lg.setTransform(1,0,0,1,0,0);lg.globalAlpha=1;lg.globalCompositeOperation="source-over";lg.shadowBlur=0;lg.filter="none";lg.clearRect(0,0,lay.width,lay.height)}
  lg.setTransform(g.getTransform());return lg}
function pass(p,dst,tx,set){gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:w,dst?dst.h:h);let i=0;for(const k in tx){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx[k]);gl.uniform1i(p.U[k],i++)}set(p.U);gl.drawArrays(gl.TRIANGLES,0,3)}
// slower than about 30 frames a second for a while: drop the brush strokes and glow first, then everything
function watch(name){const now=performance.now(),d=now-last;last=now;if(cur!==name){cur=name;slow=n=0;return}if(d>250||document.hidden)return;n++;if(d>34)slow++;if(n>=150){if(slow>95)lvl--;slow=n=0}}
function show(g,name,L_,o={}){if(!on()){return false}const S_=ST[name]||BASE,s=k=>S_[k]===undefined?BASE[k]:S_[k],c=g.canvas,W=c.width,H=c.height;if(!W||!H)return false;if(!o.still)watch(name);
  size(W,H);const u=Math.max(.6,H/1000);
  gl.disable(gl.BLEND);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D,T.bg);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.bindTexture(gl.TEXTURE_2D,T.fg);
  if(L_)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,L_.canvas);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  let bg=T.bg;const k=s("kuwa");if(k&&lvl>1){pass(P.ku,FB.ku,{a:bg},U=>gl.uniform2f(U.px,k*u*.45/W,k*u*.45/H));bg=FB.ku.t}
  const B=lvl>1?s("bloom"):0;if(B){pass(P.mix,FB.b0,{a:bg,f:T.fg},U=>{gl.uniform2f(U.px,1.5/W,1.5/H);gl.uniform1f(U.th,s("th"))});
    for(const[a,b,src]of[["b0","b1","b0"],["c0","c1","b0"]]){pass(P.bl,FB[b],{a:FB[src].t},U=>gl.uniform2f(U.px,1.2/FB[b].w,0));pass(P.bl,FB[a],{a:FB[b].t},U=>gl.uniform2f(U.px,0,1.2/FB[b].h));pass(P.bl,FB[b],{a:FB[a].t},U=>gl.uniform2f(U.px,1.9/FB[b].w,0));pass(P.bl,FB[a],{a:FB[b].t},U=>gl.uniform2f(U.px,0,1.9/FB[b].h))}}
  pass(P.all,null,{a:bg,f:T.fg,b:FB.b0.t,b2:FB.c0.t},U=>{gl.uniform2f(U.px,1/W,1/H);gl.uniform2f(U.res,W,H);const d=o.dir||s("dir");gl.uniform2f(U.dir,d[0],-d[1]);
    const f=(k,v)=>U[k]&&gl.uniform1f(U[k],v),r=o.ink||1;f("ink",s("ink")*u*r);f("rim",s("rim")*u*r);f("u",u);f("t",(o.t||0)%1000);f("hf",L_?1:0);f("bloom",B);f("flr",o.floor==null?0:1-o.floor);f("wet",o.floor==null?0:s("wet"));f("shd",s("shadow"));
    for(const k of["rimK","edge","edgeBg","steps","tone","toneS","grade","sat","con","vig","grain","paper","vhs"])f(k,o[k]===undefined?s(k):o[k]);
    for(const k of["inkC","rimA","rimB","toneC","shC","liC"])U[k]&&gl.uniform3fv(U[k],hex(o[k]||s(k)))});
  g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="copy";g.drawImage(cv,0,0);g.restore();return true}
// ---------- the same idea for the 3D games ----------
// ink3() draws the outlines from the depth picture: 1/distance is a straight line across any flat wall, so wherever it bends
// there is an edge. Then flat colour bands, hatching in the shadows, and a warm and a cool rim on whatever stands in front.
const S3={
  // La Famiglia: a street comic at night, orange rim light against violet
  rim:{ink:1.45,inkC:"#120826",k:.8,far:200,rimA:"#ff9238",rimB:"#7a45ff",rimK:.95,rim:6.5,steps:0,shC:"#1c0f4a",liC:"#ffdcae",grade:.3,hatch:0,sat:1.22,con:.3,black:.02},
  // Call of Dueck: a war comic, heavy ink and hatching
  novel:{ink:1,inkC:"#1c1210",k:.42,far:90,rimA:"#ffe2a6",rimB:"#3f6a8c",rimK:.28,rim:3,steps:0,shC:"#15202e",liC:"#ffe9c4",grade:.26,hatch:0,sat:1.14,con:.2,black:.01},
  // DueckCraft: an illustrated storybook
  story:{ink:1.1,inkC:"#2a1a34",k:.7,far:120,rimA:"#ffe9b0",rimB:"#7a8cff",rimK:.3,rim:3,steps:0,shC:"#2c2460",liC:"#fff0cc",grade:.2,hatch:0,sat:1.02,con:.14,black:0,bloom:.5,th:.72,rays:.55},
  // Free Roam: a horror comic in solid blacks
  horror:{ink:1.8,inkC:"#000000",k:.85,rimA:"#ff5a30",rimB:"#2c7c88",rimK:.4,rim:3,steps:0,shC:"#0a1a26",liC:"#ffe0b0",grade:.25,hatch:.35,sat:1.25,con:.12,black:0,bloom:.45,th:.55,rays:0},
  // Il Salto: a Saturday-morning cartoon
  toon:{ink:1.35,inkC:"#3a2140",k:.62,far:46,rimA:"#fff0b8",rimB:"#5a6cff",rimK:.6,rim:3.6,steps:0,shC:"#2a1a5a",liC:"#fff2d0",grade:.12,hatch:0,sat:1.14,con:.1,black:0},
  // Corri, Dueck!: a Riviera travel poster
  riviera:{ink:1.9,inkC:"#23163a",crease:.6,rimA:"#ffd27a",rimB:"#4a62ff",rimK:.5,rim:3.4,steps:9,shC:"#24306e",liC:"#ffeabf",grade:.2,hatch:0,sat:1.25,con:.16,black:0,bloom:.35,th:.78,rays:0}};
const F=v=>{const s=String(+v);return s.includes(".")||s.includes("e")?s:s+"."},V3=h=>`vec3(${hex(h).map(v=>F(v.toFixed(4))).join(",")})`;
const chunk=n=>{const q=S3[n];return`
uniform highp sampler2D uDp;uniform vec2 uIp;uniform vec4 uIz;uniform float uFo; // depth, 1/size, (near, far, on, height/1000)
float iw(vec2 p){float d=texture(uDp,p).r;vec2 k=uIz.xy;if(d<.01){d*=100.;k=vec2(.01,10.);}return(k.y-d*(k.y-k.x))/(k.y*k.x);}
vec3 ink3(vec3 c,vec2 p){if(uIz.z<.5)return c;float u=max(uIz.w,.6),w0=iw(p),z=1./w0;
 float l=dot(c,vec3(.299,.587,.114));
 ${q.steps?`{float s=${F(q.steps)},x=l*s,q=(floor(x)+smoothstep(.35,.65,fract(x)))/s;c*=mix(1.,(q+.015)/(l+.015),.75);l=dot(c,vec3(.299,.587,.114));}`:""}
 c=mix(c,mix(${V3(q.shC)}*(.35+l),c*mix(vec3(1.),${V3(q.liC)},.7),smoothstep(0.,.55,l)),${F(q.grade)});
 ${q.hatch?`{vec2 g=gl_FragCoord.xy/u;float a=abs(fract((g.x+g.y)/8.)-.5)*2.,b=abs(fract((g.x-g.y)/8.)-.5)*2.,h1=clamp((.34-l)*2.6,0.,.62),h2=clamp((.17-l)*4.,0.,.55);float h=max(smoothstep(1.-h1,1.-h1+.22,a)*step(.01,h1),smoothstep(1.-h2,1.-h2+.22,b)*step(.01,h2));c=mix(c,${V3(q.inkC)},h*${F(q.hatch)}*smoothstep(.0,.05,l+.03));}`:""}
 c=max(c-${F(q.black)},0.)*${F(1/(1-q.black))};l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,${F(q.sat)});c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),${F(q.con)});
 if(z<60.){vec2 d=normalize(vec2(.8,.65))*uIp*u*${F(q.rim)}*clamp(9./z,.45,1.5);float th=.08+z*.007,a=smoothstep(th,th+.16,1.-iw(p+d)*z),b=smoothstep(th,th+.16,1.-iw(p-d)*z)*(1.-a),f=smoothstep(60.,25.,z)*${F(q.rimK)};
  c=mix(c,${V3(q.rimA)}*(.5+.75*l),a*f);c=mix(c,${V3(q.rimB)}*(.3+.6*l),b*f*.75);}
 vec2 e=uIp*u*${F(q.ink)}*mix(1.,.55,smoothstep(6.,60.,z));
 float k=(abs(iw(p+vec2(e.x,0.))+iw(p-vec2(e.x,0.))-2.*w0)+abs(iw(p+vec2(0.,e.y))+iw(p-vec2(0.,e.y))-2.*w0))*z;
 float si=smoothstep(.05,.14,k)*smoothstep(${F(q.far||420)},${F((q.far||420)*.3)},z);
 float fo=uFo>0.?exp(-pow(z/uFo,2.)*1.6):1.;return mix(c,${V3(q.inkC)},si*${F(q.k||.9)}*fo);}
`};
// into a finished tone shader: the chunk goes in after its output line, and the last clamp calls it
const glsl=(src,n)=>src.replace("out vec4 o;","out vec4 o;"+chunk(n));
const bind3=(g,U,near,far,W,H)=>{g.uniform2f(U.uIp,1/W,1/H);g.uniform4f(U.uIz,near,far,PERF?0:1,H/1000)};
// for the games that draw straight to the screen: begin() gives them a picture to draw into, end() inks it onto the screen
function stage(g,name){const q=S3[name];let W=0,H=0,ms,mc,md,fb,ct,dt,b=[],P={},bad=false,vao=null;
  const mk=f=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS)){console.error("INK3",g.getShaderInfoLog(x));bad=true}g.attachShader(p,x)}g.linkProgram(p);const U={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const k=g.getActiveUniform(p,i).name;U[k]=g.getUniformLocation(p,k)}return{p,U}};
  const tx=(w,h,dep)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);if(dep)g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,w,h,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
    const f=dep?g.NEAREST:g.LINEAR;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,f);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,f);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t};
  const F_BR=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a;uniform vec2 px;out vec4 o;void main(){vec3 s=vec3(0.);for(int i=-1;i<2;i+=2)for(int j=-1;j<2;j+=2)s+=texture(a,v+vec2(i,j)*px).rgb;s*=.25;o=vec4(s*smoothstep(${F(q.th)},1.05,max(s.r,max(s.g,s.b))),1.);}`;
  const F_END=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a,b0;uniform vec4 sun;out vec4 o;${chunk(name)}
void main(){vec3 c=ink3(texture(a,v).rgb,v);c+=texture(b0,v).rgb*${F(q.bloom)}*uIz.z;
 ${q.rays?`if(sun.w>.01&&uIz.z>.5){vec2 d=(sun.xy-v)/20.*.8,p=v;float s=0.,w=1.;for(int i=0;i<20;i++){p+=d;s+=step(.99999,texture(uDp,p).r)*w;w*=.93;}c+=vec3(1.,.84,.55)*s/11.*sun.w*${F(q.rays)}*pow(max(1.-length((v-sun.xy)*vec2(sun.z,1.))*.75,0.),2.);}`:""}
 vec2 z=(v-.5)*1.15;c*=1.-.32*smoothstep(.35,1.,length(z))*uIz.z;o=vec4(c,1.);}`;
  function size(w,h){if(!vao){vao=g.createVertexArray();P={br:mk(F_BR),bl:mk(F_BL),end:mk(F_END)}}if(w===W&&h===H)return;W=w;H=h;for(const x of[ms,fb,...b.map(k=>k.f)])x&&g.deleteFramebuffer(x);for(const x of[ct,dt,...b.map(k=>k.t)])x&&g.deleteTexture(x);for(const x of[mc,md])x&&g.deleteRenderbuffer(x);
    const n=Math.min(4,g.getParameter(g.MAX_SAMPLES));ms=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,ms);
    mc=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,mc);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,g.RGBA8,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,mc);
    md=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,md);g.renderbufferStorageMultisample(g.RENDERBUFFER,n,g.DEPTH_COMPONENT24,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,md);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)bad=true;
    ct=tx(w,h);dt=tx(w,h,1);fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,ct,0);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,dt,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)bad=true;
    b=[0,1].map(()=>{const W2=Math.max(1,w>>2),H2=Math.max(1,h>>2),t=tx(W2,H2),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{f,t,w:W2,h:H2}})}
  const T2=(u,t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u,i)};
  return{get ok(){return!bad&&!PERF},
    begin(w,h,keep){if(bad||PERF)return null;const t=g.getParameter(g.TEXTURE_BINDING_2D);size(w,h);g.bindTexture(g.TEXTURE_2D,t);if(bad){g.bindFramebuffer(g.FRAMEBUFFER,null);return null}g.bindFramebuffer(g.FRAMEBUFFER,ms);if(!keep){g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)}return ms},
    end(near,far,sun=[0,0,1,0],fog=0){if(bad||PERF)return;g.bindFramebuffer(g.READ_FRAMEBUFFER,ms);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,fb);g.blitFramebuffer(0,0,W,H,0,0,W,H,g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT,g.NEAREST);
      g.disable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.disable(g.BLEND);g.disable(g.SCISSOR_TEST);g.depthMask(false);g.colorMask(true,true,true,true);g.bindVertexArray(vao);
      const go=(p,d,src,set)=>{g.useProgram(p.p);g.bindFramebuffer(g.FRAMEBUFFER,d?d.f:null);g.viewport(0,0,d?d.w:W,d?d.h:H);T2(p.U.a,src,0);set(p.U);g.drawArrays(g.TRIANGLES,0,3)};
      go(P.br,b[0],ct,U=>g.uniform2f(U.px,1/W,1/H));for(const k of[1.2,2.6]){go(P.bl,b[1],b[0].t,U=>g.uniform2f(U.px,k/b[0].w,0));go(P.bl,b[0],b[1].t,U=>g.uniform2f(U.px,0,k/b[0].h))}
      go(P.end,null,ct,U=>{T2(U.b0,b[0].t,1);T2(U.uDp,dt,2);U.sun&&g.uniform4f(U.sun,...sun);bind3(g,U,near,far,W,H);g.uniform1f(U.uFo,fog)});g.activeTexture(g.TEXTURE0);g.bindVertexArray(null);g.enable(g.DEPTH_TEST);g.depthMask(true)}}}
// for a renderer we don't own (three.js): send its screen drawing into the stage, and put every setting back afterwards
function wrap(g,name){const s=stage(g,name),ob=g.bindFramebuffer.bind(g);let into=null;g.bindFramebuffer=(t,f)=>ob(t,f||into);
  return{draw(fn,near,far){const C=g.canvas;into=null;const ab=g.getParameter(g.ACTIVE_TEXTURE),rb=g.getParameter(g.RENDERBUFFER_BINDING);g.activeTexture(ab);const m=s.begin(C.width,C.height,true);g.bindRenderbuffer(g.RENDERBUFFER,rb);if(!m){ob(g.FRAMEBUFFER,null);fn();return}into=m;fn();into=null;
    const st={p:g.getParameter(g.CURRENT_PROGRAM),v:g.getParameter(g.VERTEX_ARRAY_BINDING),a:g.getParameter(g.ACTIVE_TEXTURE),vp:g.getParameter(g.VIEWPORT),d:g.getParameter(g.DEPTH_WRITEMASK),cm:g.getParameter(g.COLOR_WRITEMASK),en:[g.DEPTH_TEST,g.CULL_FACE,g.BLEND,g.SCISSOR_TEST].map(k=>[k,g.isEnabled(k)]),t:[0,1,2].map(i=>{g.activeTexture(g.TEXTURE0+i);return[g.getParameter(g.TEXTURE_BINDING_2D),g.getParameter(g.SAMPLER_BINDING)]})};
    for(let i=0;i<3;i++)g.bindSampler(i,null);s.end(near,far);
    st.t.forEach(([t,sm],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.bindSampler(i,sm)});g.activeTexture(st.a);g.useProgram(st.p);g.bindVertexArray(st.v);g.viewport(...st.vp);g.depthMask(st.d);g.colorMask(...st.cm);for(const[k,x]of st.en)x?g.enable(k):g.disable(k)}}}
return{on,layer,show,glsl,bind3,stage,wrap,get lvl(){return lvl},set lvl(v){lvl=v}}})();
// ===== /INK =====
