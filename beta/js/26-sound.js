// ===== Sound: the band that plays the game trailers, and the mountain in La Discesa =====
// Everything is made with Web Audio while it plays; there are no sound files. `a` is an audio context, so a test can render a tune offline.
const SOUND=(()=>{
const HZ=m=>440*2**((m-69)/12),cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const nz=new WeakMap();function noise(a){let b=nz.get(a);if(!b){b=a.createBuffer(1,a.sampleRate*3,a.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nz.set(a,b)}return b}
const rm=new WeakMap();function room(a){let b=rm.get(a);if(!b){const n=a.sampleRate*2.2|0;b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const k=i/n;l+=((Math.random()*2-1)-l)*(.75-.6*k);d[i]=l*(1-k)**3.2}}rm.set(a,b)}return b}
// a mixing desk: dry in, a room to send to, a compressor that glues it and keeps it under the ceiling
function desk(a,vol=1,wet=.28,to){const o={a,in:a.createGain(),send:a.createGain(),out:a.createGain()},c=a.createDynamicsCompressor(),v=a.createConvolver(),w=a.createGain();c.threshold.value=-16;c.knee.value=12;c.ratio.value=4;c.attack.value=.004;c.release.value=.16;v.buffer=room(a);w.gain.value=wet*2.4;o.in.connect(c);o.send.connect(v).connect(w).connect(c);c.connect(o.out).connect(to||a.destination);o.out.gain.value=vol;
  o.fade=(s=.4)=>{const t=a.currentTime;o.out.gain.cancelScheduledValues(t);o.out.gain.setTargetAtTime(0,t,s/3);setTimeout(()=>{try{o.out.disconnect()}catch(e){}},s*1000+400)};return o}
function env(g,t,v,at,d,hold=0){g.setValueAtTime(.0001,t);g.exponentialRampToValueAtTime(Math.max(v,.0002),t+at);if(hold)g.setValueAtTime(Math.max(v,.0002),t+at+hold);g.exponentialRampToValueAtTime(.0001,t+at+hold+d)}
// one voice: a list of [wave, ratio, level, cents] through a filter that opens and closes
function voice(k,t,m,d,v,o={}){const a=k.a,g=a.createGain(),f=a.createBiquadFilter(),fr=typeof m==="number"?HZ(m):m.hz;f.type=o.ft||"lowpass";const c=o.cut||4000;f.frequency.setValueAtTime(c*(o.open||1),t);f.frequency.exponentialRampToValueAtTime(Math.max(60,c*(o.close||.5)),t+(o.at||.005)+d*.8);f.Q.value=o.q||.8;env(g.gain,t,v,o.at||.005,d,o.hold||0);const end=t+(o.at||.005)+(o.hold||0)+d+.05;
  for(const[w,r,l,ct]of o.osc||[["triangle",1,1,0]]){const s=a.createOscillator(),q=a.createGain();s.type=w;s.frequency.setValueAtTime(fr*r*(o.from||1),t);if(o.from)s.frequency.exponentialRampToValueAtTime(fr*r,t+(o.glide||.06));if(o.to)s.frequency.exponentialRampToValueAtTime(fr*r*o.to,t+d);s.detune.value=ct||0;q.gain.value=l;if(o.vib){const L=a.createOscillator(),lg=a.createGain();L.frequency.value=o.vr||5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+.25);L.connect(lg).connect(s.detune);L.start(t);L.stop(end)}s.connect(q).connect(f);s.start(t);s.stop(end)}
  let n=f;if(o.pan&&a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=o.pan;f.connect(p);n=p}n.connect(g).connect(k.in);if(o.wet)k_send(k,g,o.wet)}
function k_send(k,n,w){const s=k.a.createGain();s.gain.value=w;n.connect(s).connect(k.send)}
function hiss(k,t,d,f0,v,o={}){const a=k.a,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=noise(a);s.loop=true;f.type=o.ft||"bandpass";f.Q.value=o.q??.8;f.frequency.setValueAtTime(f0,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+(o.at||.002)+d);env(g.gain,t,v,o.at||.002,d);s.connect(f).connect(g).connect(k.in);if(o.wet)k_send(k,g,o.wet);s.start(t,Math.random()*2);s.stop(t+(o.at||.002)+d+.05)}
const I={
  kick(k,t,v=1){voice(k,t,{hz:52},.26,.85*v,{osc:[["sine",1,1]],from:3.4,glide:.07,cut:9000,close:1});voice(k,t,{hz:104},.09,.3*v,{osc:[["triangle",1,1]],from:3,glide:.03,cut:9000,close:1});hiss(k,t,.018,3200,.28*v,{q:.5})},
  tom(k,t,v=1,m=43){voice(k,t,m,.42,.6*v,{osc:[["sine",1,1],["triangle",2,.25]],from:1.7,glide:.09,cut:5000,close:.4,wet:.4});hiss(k,t,.05,900,.25*v)},
  snare(k,t,v=1){hiss(k,t,.17,2400,.55*v,{q:.35,ft:"highpass",wet:.25});voice(k,t,{hz:196},.1,.32*v,{osc:[["triangle",1,1]],from:1.7,glide:.03})},
  clap(k,t,v=1){for(const o of[0,.012,.026])hiss(k,t+o,o?.13:.02,1500,.5*v,{q:.9,wet:.35})},
  hat(k,t,v=1){hiss(k,t,.045,8200,.2*v,{ft:"highpass",q:.6})},
  open(k,t,v=1){hiss(k,t,.22,7600,.17*v,{ft:"highpass",q:.6})},
  shaker(k,t,v=1){hiss(k,t,.06,5600,.14*v,{q:1.4,at:.02})},
  crash(k,t,v=1){hiss(k,t,1.5,5200,.26*v,{ft:"highpass",q:.4,wet:.4});hiss(k,t,.5,2800,.12*v)},
  impact(k,t,v=1){voice(k,t,{hz:41},1.1,.9*v,{osc:[["sine",1,1],["triangle",2,.55]],from:3.6,glide:.16,cut:3000,close:.2,wet:.4});hiss(k,t,.55,1300,.6*v,{to:200,q:.4,wet:.6});I.crash(k,t,.75*v)},
  whoosh(k,t,v=1){hiss(k,t-.18<0?t:t-.18,.3,500,.4*v,{to:3800,q:1.1,at:.18,wet:.4})},
  riser(k,t,d,v=1){hiss(k,t,.08,300,.3*v,{to:5200,q:1.6,at:d,wet:.4});const a=k.a,s=a.createOscillator(),g=a.createGain(),f=a.createBiquadFilter();s.type="sawtooth";s.frequency.setValueAtTime(110,t);s.frequency.exponentialRampToValueAtTime(440,t+d);f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(3800,t+d);env(g.gain,t,.09*v,d,.06);s.connect(f).connect(g).connect(k.in);s.start(t);s.stop(t+d+.1)},
  // tuned
  bass:(k,t,m,d,v)=>voice(k,t,m,d,.42*v,{osc:[["sawtooth",1,.6],["square",.5,.35],["sine",1,.7]],cut:900,open:1.6,close:.35,q:3}),
  upright:(k,t,m,d,v)=>voice(k,t,m,d,.62*v,{osc:[["triangle",1,1],["sine",1,.6],["sine",2,.2]],cut:1500,close:.25,from:1.04,glide:.03}),
  chip:(k,t,m,d,v)=>voice(k,t,m,d*.8,.13*v,{osc:[["square",1,1]],cut:7000,close:.9}),
  chipb:(k,t,m,d,v)=>voice(k,t,m,d*.8,.36*v,{osc:[["triangle",1,1],["square",1,.2]],cut:4000,close:.8}),
  saw:(k,t,m,d,v)=>voice(k,t,m,d,.11*v,{osc:[["sawtooth",1,1,-11],["sawtooth",1,1,9],["sawtooth",2,.35,3]],cut:4200,open:1.3,close:.45,q:1.2,wet:.45}),
  keys:(k,t,m,d,v)=>voice(k,t,m,d*1.5,.17*v,{osc:[["sine",1,1],["sine",2,.32],["triangle",1,.4],["sine",7,.05]],cut:3200,close:.4,wet:.35}),
  piano:(k,t,m,d,v)=>voice(k,t,m,d*2+.4,.26*v,{osc:[["triangle",1,1],["sine",2,.4],["sine",3.01,.14],["sine",4.02,.07]],cut:3400,close:.25,at:.003,wet:.6}),
  mallet:(k,t,m,d,v)=>voice(k,t,m,.5,.3*v,{osc:[["sine",1,1],["sine",4,.22],["sine",9.2,.05]],cut:9000,close:.4,at:.002,wet:.5}),
  pluck:(k,t,m,d,v)=>voice(k,t,m,.34,.24*v,{osc:[["sawtooth",1,.7,-4],["triangle",1,.8,4],["sawtooth",2,.2]],cut:3600,open:1.5,close:.15,q:1.5,at:.002,wet:.35}),
  mando(k,t,m,d,v){for(let x=0;x<d-.02;x+=.068)I.pluck(k,t+x,m,.1,v*(x?.55:.9))},
  accord:(k,t,m,d,v)=>voice(k,t,m,.07,.12*v,{osc:[["sawtooth",1,.8,-8],["square",1,.4,8],["sawtooth",2,.3,3]],cut:2600,close:.9,at:.025,hold:d*.8,vib:9,wet:.25}),
  brass:(k,t,m,d,v)=>voice(k,t,m,.16,.15*v,{osc:[["sawtooth",1,1,-6],["sawtooth",1,1,6],["square",1,.25]],cut:2300,open:.7,close:1.1,at:.035,hold:d*.8,vib:8,wet:.5}),
  trumpet:(k,t,m,d,v)=>voice(k,t,m,.12,.16*v,{osc:[["sawtooth",1,1],["square",1,.3]],ft:"bandpass",cut:1700,close:1,q:.7,at:.03,hold:d*.85,vib:22,wet:.55}),
  strings:(k,t,m,d,v)=>voice(k,t,m,.5,.075*v,{osc:[["sawtooth",1,1,-9],["sawtooth",1,1,8],["sawtooth",2,.3,-3]],cut:2400,close:.9,at:.12,hold:d,vib:7,wet:.8}),
  stab:(k,t,m,d,v)=>voice(k,t,m,.3,.12*v,{osc:[["sawtooth",1,1,-20],["sawtooth",1.06,1,14],["sawtooth",2.03,.6]],cut:5200,close:.5,at:.004,wet:.8}),
  pad:(k,t,m,d,v)=>voice(k,t,m,.9,.07*v,{osc:[["triangle",1,1,-7],["sawtooth",1,.35,7],["sine",2,.4]],cut:1500,close:.9,at:Math.min(.5,d*.4),hold:d*.7,wet:.9}),
  guitar:(k,t,m,d,v)=>voice(k,t,m,d,.12*v,{osc:[["sawtooth",1,1,-7],["square",1,.7,7],["sawtooth",1.5,.7],["square",2,.35]],cut:2300,close:.55,q:1.4,at:.004,wet:.25}),
};
// ---------- the tunes ----------
// o: the first cut, e: the title. Patterns are sixteen steps a bar. ch: one chord a bar (or half bar), as semitones from the root.
// dr: kick, snare, hats. b: bass steps (0 root, 5 fifth, 8 octave). c: chord steps. m: melody, [step, semitone from the root, steps long].
const M=[0,4,7],m=[0,3,7],M7=[0,4,7,11],m7=[0,3,7,10],ad=[0,7,14,16],P5=[0,7,12],dm=[0,3,6,9];const at=(r,q)=>q.map(x=>x+r);
const TUNE={
 hc:{o:1.15,e:5.05,bpm:94,root:45,sw:.16,ch:[at(0,m7),at(5,m7)],dr:["x.....x..x......","....x.......x...","x.x.x.x.x.x.x.xo"],sn:"snare",bi:"upright",b:"0..0..5.0...8.5.",ci:"keys",c:"x..x......x.....",mi:"trumpet",m:[[2,12,2],[5,15,1],[6,17,4],[18,15,2],[21,12,1],[22,10,4],[32,12,2],[35,15,1],[36,19,6]],end:at(0,m7)},
 sb:{o:1.3,e:6.1,bpm:154,root:41,ch:[at(0,m),at(-4,M),at(3,M),at(-2,M)],dr:["x...x...x...x...","....x.......x...","..o...o...o...o."],sn:"clap",bi:"bass",b:"..0.0.8...0.0.8.",ci:"saw",c:"x..x..x...x..x..",mi:"saw",mv:1.5,m:[[0,24,3],[3,26,3],[6,27,4],[10,31,4],[14,29,2],[16,27,3],[19,26,3],[22,24,4],[26,20,4],[32,27,3],[35,29,3],[38,31,4],[42,34,4],[48,29,3],[51,31,3],[54,29,4],[58,26,5]],end:at(0,m)},
 cr:{o:1.25,e:5.2,bpm:138,root:48,ch:[at(0,M),at(5,M),at(7,M),at(0,M)],dr:["x...x...x...x...","..............x.","..x...x...x...x."],sn:"snare",bi:"upright",b:"0.......5.......",ci:"pluck",c:"....x.......x...",mi:"accord",m:[[0,12,2],[2,16,2],[4,19,3],[8,21,2],[10,19,2],[12,16,3],[16,17,2],[18,21,2],[20,24,4],[26,21,2],[28,17,3],[32,19,2],[34,23,2],[36,26,3],[40,24,2],[42,23,2],[44,21,3]],end:at(0,M)},
 sl:{o:1,e:5,bpm:150,root:48,ch:[at(0,M),at(9,m),at(5,M),at(7,M)],dr:["x.......x.......","....x.......x...","x.x.x.x.x.x.x.x."],sn:"snare",bi:"chipb",b:"0...8...0...8.5.",ci:"chip",cv:.6,c:"..x...x...x...x.",mi:"chip",mv:1.3,m:[[0,24,1],[2,24,1],[5,24,1],[7,28,2],[10,31,3],[16,28,2],[19,24,2],[22,21,3],[26,24,2],[32,29,2],[34,28,2],[36,26,2],[38,24,3],[42,26,3],[46,31,2]],end:at(0,M)},
 td:{o:1.6,e:5.3,bpm:112,root:43,ch:[at(0,m),at(-4,M),at(-2,M),at(0,m)],dr:["x...x...x...x...","x..xx.x.x..xxxxx","................"],sn:"snare",sv:.55,bi:"brass",bv:.9,b:"0...5...0...5...",ci:"strings",c:"x...............",mi:"brass",mv:1.2,m:[[0,12,3],[3,12,1],[4,15,4],[8,19,6],[16,20,3],[19,19,1],[20,15,4],[24,12,6]],end:at(0,M)},
 fs:{o:.35,e:5.5,bpm:92,root:50,ch:[at(0,M7),at(5,M7)],dr:["................","................","x.xxx.xxx.xxx.xx"],sn:"clap",hi:"shaker",bi:"upright",bv:.7,b:"0.....5.0.......",ci:"pad",cv:1.6,c:"x...............",mi:"mallet",m:[[0,12,2],[3,16,2],[6,19,2],[10,23,3],[14,21,2],[17,19,2],[20,16,2],[24,14,4]],end:at(0,M7),calm:1},
 mf:{o:1.7,e:5.6,bpm:118,root:45,ch:[at(0,m),at(5,m),at(7,M),at(0,m)],dr:["x.......x.......","....x.......x...","x..xx..xx..xx..x"],sn:"clap",bi:"upright",b:"0...3...5...8...",ci:"pluck",c:"..x...x...x...x.",mi:"trumpet",m:[[0,24,6],[6,23,1],[7,24,1],[8,27,5],[14,24,2],[16,29,6],[23,27,1],[24,24,6]],end:at(0,m)},
 sk:{o:1.1,e:5.6,bpm:100,root:50,ch:[at(0,ad),at(-3,[0,7,12,15]),at(5,ad)],dr:["x.....x.x.......","....x.......x...","..x...x...x..xx."],sn:"clap",sv:.7,bi:"bass",bv:.8,b:"0.....0.0...8...",ci:"pad",cv:2,c:"x.......x.......",mi:"mallet",m:[[0,24,2],[2,28,2],[4,31,2],[6,28,2],[8,33,3],[12,31,2],[16,28,2],[18,31,2],[20,36,3],[24,35,2],[26,31,3],[32,29,2]],end:at(0,ad)},
 fb:{o:1.3,e:5.4,bpm:126,root:46,ch:[at(0,M),at(-2,M),at(5,M),at(0,M)],dr:["x...x..xx...x...","....x.......x...","x.x.x.x.x.x.x.x."],sn:"clap",bi:"bass",b:"0.0.0.0.0.0.5.5.",ci:"brass",c:"x..x....x..x....",mi:"trumpet",m:[[0,24,3],[4,24,1],[6,28,2],[8,31,6],[16,29,3],[20,29,1],[22,26,2],[24,22,6]],end:at(0,M),crowd:1},
 pz:{o:.9,e:5.4,bpm:146,root:45,ch:[at(0,m),at(7,M),at(0,m),at(5,m)],dr:["x.....x.....x...","...x.x...x.x...x","x.xx.xx.xx.xx.xx"],sn:"clap",sv:.5,hi:"shaker",bi:"upright",b:"0.....5.....0...",ci:"pluck",c:"..x..x..x..x..x.",mi:"mando",m:[[0,24,3],[3,27,3],[6,31,4],[10,29,2],[12,27,3],[16,26,3],[19,23,3],[22,26,4],[26,28,4],[32,27,3],[35,24,3],[38,27,4]],end:at(0,M)},
 ns:{o:.7,e:5.3,bpm:74,root:36,ch:[dm],dr:["x..x............","................","................"],sn:"snare",bi:"strings",bv:2.6,b:"0...............",ci:"strings",cv:.8,c:"........x.......",mi:"piano",m:[[0,36,2],[4,39,2],[8,42,2],[12,41,3]],end:dm,scare:1},
 nsfr:{o:1.1,e:5.2,bpm:112,root:34,ch:[dm,at(1,dm)],dr:["x...x...x...x.xx","........x.......","x.......x......."],sn:"clap",bi:"bass",b:"0.0.0.1.0.0.1.3.",ci:"stab",c:"x.....x.........",mi:"piano",m:[[0,36,1],[2,37,1],[4,36,1],[6,42,2],[10,41,2],[16,36,1],[18,37,1],[20,43,3]],end:dm,scare:1},
 dc:{o:2.2,e:5.35,bpm:84,root:53,ch:[at(0,M7),at(-3,m7)],dr:["................","................","................"],sn:"clap",bi:"pad",bv:3,b:"0...............",ci:"piano",cv:.7,c:"x.....x...x.....",mi:"piano",m:[[0,19,3],[4,23,2],[6,24,4],[12,19,3],[16,16,4]],end:at(0,M7),calm:1},
 cod:{o:1.6,e:5.7,bpm:120,root:38,ch:[at(0,m),at(-4,M),at(-2,M)],dr:["x..x..x.x..x..x.","....x.......x..x","................"],sn:"snare",tom:1,bi:"brass",bv:1.3,b:"0.0.0.0.0.0.0.0.",ci:"strings",cv:1.5,c:"x...............",mi:"brass",mv:1.3,m:[[0,24,6],[8,27,4],[12,26,4],[16,24,8],[24,31,8]],end:at(0,m)},
 bb:{o:.75,e:5.1,bpm:128,root:48,ch:[at(0,M),at(5,M),at(-3,m),at(7,M)],dr:["x...x...x...x...","....x.......x...","..x...x...x...x."],sn:"clap",bi:"chipb",b:"0..0..8.0..0..5.",ci:"mallet",c:"..x...x...x...x.",mi:"chip",mv:1.1,m:[[0,24,2],[3,28,2],[6,31,3],[10,28,2],[12,33,3],[16,29,2],[19,33,2],[22,36,3],[28,33,3],[32,28,2],[35,24,3]],end:at(0,M)},
 jt:{o:1.2,e:5.3,bpm:150,root:40,ch:[at(0,P5),at(3,P5),at(-2,P5),at(5,P5)],dr:["x..x..x.x..x..x.","....x.......x...","x.x.x.x.x.x.x.xo"],sn:"snare",bi:"bass",b:"0.0.0.0.0.0.0.0.",ci:"guitar",c:"x..x..x...x.x...",mi:"saw",mv:1.4,m:[[0,24,4],[4,27,2],[6,29,2],[8,31,6],[16,34,4],[20,31,2],[22,29,6],[32,26,4],[36,29,2],[38,34,6]],end:at(0,P5)},
 pd:{o:.95,e:5.2,bpm:108,root:43,sw:.12,ch:[at(0,m7),at(5,[0,4,7,10])],dr:["x..x....x.x.....","....x..x....x...","x.xxx.xxx.xxx.xo"],sn:"snare",bi:"bass",b:"0..8..0.3.5...8.",ci:"keys",c:"..x..x....x..x..",mi:"mallet",m:[[0,24,2],[3,27,1],[4,29,2],[8,31,2],[11,29,1],[12,27,2],[16,34,3],[20,31,2],[24,29,4]],end:at(0,m7)},
};
// before the drop: a held chord, something rising, and a pulse that can wait as long as the game needs to load
function lead(T,k,t,first){for(const n of T.ch[0].slice(0,3))voice(k,t,T.root+n+(T.root<44?12:0),.5,.055,{osc:[["sawtooth",1,1,-9],["triangle",1,1,9]],cut:420,close:first?4:2.4,at:first?T.o*.8:.4,hold:first?.4:.9,wet:.7});
  if(first){if(!T.calm&&T.o>.8)I.riser(k,t,T.o-.08,1.3)}else{const v=T.calm?.3:.7;I.tom(k,t,v,40);I.tom(k,t+.3,v*.6,40);hiss(k,t+.75,.04,5200,.12,{ft:"highpass"})}}
// step i of the groove at time t. The tune goes round again if the film runs long
function beat(T,k,i,t){const q=60/T.bpm/4,s=i%16,b=Math.floor(i/16),ch=T.ch[b%T.ch.length],top=T.root+12;t+=i%2?(T.sw||0)*q:0;const span=p=>{let l=1;while(s+l<16&&p[s+l]===".")l++;return l};
  if(T.dr[0][s]==="x")T.tom?I.tom(k,t,1,s%6?45:40):I.kick(k,t,T.calm?.6:1);if(T.dr[1][s]==="x")I[T.sn](k,t,T.sv||.85);const h=T.dr[2][s];if(h==="x")I[T.hi||"hat"](k,t,s%4?.7:1);if(h==="o")I.open(k,t);
  const bs=T.b[s];if(bs!==".")I[T.bi](k,t,T.root+ch[0]+({0:0,1:1,3:3,5:7,8:12}[bs])-(T.root>47?12:0),Math.min(span(T.b),6)*q,T.bv||1);
  if(T.c[s]==="x")for(const x of ch)I[T.ci](k,t,top+x,Math.min(span(T.c),8)*q,(T.cv||1)*(ch.length>3?.8:1));
  const len=16*Math.ceil((T.m[T.m.length-1][0]+1)/16);for(const[p,x,l]of T.m)if(p===i%len)I[T.mi](k,t,T.root+x,l*q,T.mv||1.15)}
// the title: everything lands on one chord, then it rings
function title(T,k,t){const top=T.root+12,q=60/T.bpm/4;I.impact(k,t,T.calm?.45:1.1);voice(k,t,T.root-(T.root>47?12:0),2.2,.4,{osc:[["triangle",1,1],["sawtooth",1,.3],["sine",2,.4]],cut:900,close:.4,wet:.3});for(const x of T.end){I[T.ci==="pad"?"strings":T.ci](k,t,top+x,.9,1.5);I.strings(k,t,top+x,1.5,1.2)}if(T.scare){for(const x of[25,26,31,37])I.stab(k,t,T.root+x,1.2,2);I.piano(k,t+1.3,T.root+42,1,1)}else T.end.concat(T.end[0]+12).forEach((x,i)=>I[T.mi](k,t+.55+i*Math.max(.11,q),top+12+x,.3,.85));if(T.crowd)hiss(k,t,1.9,1200,.32,{q:.4,at:.3,wet:.5})}
// The groove runs on the sound card's clock, well ahead, so a frame that takes a second to load is never heard. The drop, the cuts and the title follow the picture.
function band(key,cuts){const T=TUNE[key];if(!T)return null;const a=SFX.ctx();if(!a)return null;const k=desk(a,.72);SFX.out=k.fx=a.createGain();k.fx.gain.value=1.7;k.fx.connect(k.in);
  const sub=()=>{const g={a,in:a.createGain(),send:a.createGain()};g.in.connect(k.in);g.send.connect(k.send);g.cut=t=>{for(const n of[g.in,g.send]){n.gain.setValueAtTime(1,t);n.gain.linearRampToValueAtTime(0,t+.03)}};return g},pre=sub(),grv=sub(),q=60/T.bpm/4,C=cuts.filter(c=>c>T.o+.3&&c<T.e-.2);let st=0,nx=0,i=0,wh=0;
  return{tick(t){if(S.mute){k.out.gain.value=0;return}const n=a.currentTime+.01;
    if(st===0){st=1;lead(T,pre,n,true);nx=n+T.o+.15}
    if(st===1){if(t>=T.o){st=2;pre.cut(n);T.calm?I.mallet(k,n,T.root+24,1,1):I.impact(k,n,.8);nx=n;i=0}else while(nx<n+1.2){lead(T,pre,nx,false);nx+=1.2}}
    if(st===2){while(C.length&&C[0]<=t+.02){C.shift();I.whoosh(k,n,T.calm?.55:1);if(!T.calm)I.crash(k,n+.12,.6)}if(!wh&&t>=T.e-.3){wh=1;I.whoosh(k,n+.18,T.calm?.6:1.1)}
      if(t>=T.e){st=3;grv.cut(n);title(T,k,n)}else while(nx<n+1.3){beat(T,grv,i++,nx);nx+=q}}},
    skip(){},stop(s){if(SFX.out===k.fx)SFX.out=null;k.fade(s)}}}
// ---------- La Discesa ----------
// Four loops that never stop, only swell: wind, snow under the skis, steel on steel, and the avalanche. A quiet tune plays over them.
let K=null;const PENT=[0,2,4,7,9],SKCH=[[50,57,62,66],[47,54,62,66],[43,55,59,66],[45,57,61,64]];
function loop(k,parts){const g=k.a.createGain();g.gain.value=0;const s=k.a.createBufferSource();s.buffer=noise(k.a);s.loop=true;const F=parts.map(([ty,f,q,v])=>{const b=k.a.createBiquadFilter(),w=k.a.createGain();b.type=ty;b.frequency.value=f;b.Q.value=q;w.gain.value=v;s.connect(b).connect(w).connect(g);return b});g.connect(k.in);s.start(0,Math.random()*2);return{g,F,s}}
function kit(){const a=SFX.ctx();if(!a)return null;if(K&&K.a===a)return K;K=desk(a,0,.3);K.wind=loop(K,[["bandpass",420,.6,1],["bandpass",1100,1.6,.35]]);K.snow=loop(K,[["bandpass",1500,.5,.8],["highpass",4200,.5,.28]]);K.rail=loop(K,[["bandpass",1870,16,2.6],["bandpass",2790,18,2.2],["bandpass",4630,14,1.6],["bandpass",900,2,.25]]);K.av=loop(K,[["lowpass",150,.7,2.4],["bandpass",380,.8,.9],["bandpass",900,.7,.25]]);K.st=0;K.nx=0;return K}
const ski={
  // called every frame: v speed, gr on snow, rail, tuck 0..1, gap to the avalanche, air height
  set(o){const k=kit();if(!k)return;const a=k.a,t=a.currentTime,to=(p,v,c=.07)=>p.setTargetAtTime(v,t,c),s=cl(o.v/1300);const m=k.out.gain;m.cancelScheduledValues(t);if(S.mute){m.value=0;return}m.setTargetAtTime(.95,t,.08);m.setTargetAtTime(0,t+.4,.12); // if the frames stop, so does the sound
    const gust=.8+.2*Math.sin(t*.9)+.14*Math.sin(t*2.3+1);to(k.wind.g.gain,o.live?(.03+.34*s**1.4)*gust*(o.gr?1:1.35):.05*gust,.16);to(k.wind.F[0].frequency,280+760*s+(o.gr?0:160),.2);to(k.wind.F[1].frequency,800+1500*s,.2);
    to(k.snow.g.gain,o.live&&o.gr?(.05+.24*s)*(1-.3*o.tuck)*(.9+.1*Math.sin(t*7)):0,o.gr?.04:.025);to(k.snow.F[0].frequency,900+1500*s-300*o.tuck,.1);to(k.rail.g.gain,o.rail?.14+.12*s:0,.02);for(let i=0;i<3;i++)to(k.rail.F[i].frequency,[1870,2790,4630][i]*(.86+.3*s),.1);
    const n=o.gap==null?0:cl(1-o.gap/1500);to(k.av.g.gain,n*n*.75,.15);to(k.av.F[1].frequency,260+260*n,.2);
    // the tune: soft picking that fills in with speed
    if(!k.nx||k.nx<t-.5)k.nx=t+.1;while(k.nx<t+.15){const i=k.st++,b=i%16,c=SKCH[(i>>4)%4];if(b===0){for(const x of c.slice(1))I.pad(k,k.nx,x,2.4,.75);I.upright(k,k.nx,c[0]-12,1.1,.35)}if(b===8)I.upright(k,k.nx,c[0]-5,.6,.22);const P=[0,2,3,1,2,3,1,2,0,3,2,1,3,2,1,3];if(b%4===0||(o.live&&(b%2===0||s>.6)))I.mallet(k,k.nx,c[P[b]]+12+(b%8===6?12:0),.3,(b%4?.17:.26)*(.8+Math.random()*.3));if(o.live&&s>.35){if(b%8===0)I.kick(k,k.nx,.28);if(b%4===2)I.shaker(k,k.nx,.6)}k.nx+=60/96/4*(b%2?.92:1.08)}},
  hit(n,p=0){if(S.mute||DEMO)return;const k=kit();if(!k)return;const t=k.a.currentTime+.004,N=i=>74+12*Math.floor(i/5)+PENT[i%5];
    if(n==="go"){[0,2,4].forEach((x,i)=>I.mallet(k,t+i*.09,N(x),.3,.9));hiss(k,t,.3,700,.3,{to:2400,q:.8,at:.06})}
    if(n==="jump"){hiss(k,t,.22,600,.34,{to:2600,q:.9,at:.03});hiss(k,t,.07,2600,.2,{q:.5})}
    if(n==="flip")hiss(k,t,.2,700,.3,{to:2200+p*200,q:2.4,at:.09,wet:.2});
    if(n==="land"){hiss(k,t,.16+p*.16,900,.35+p*.45,{to:260,q:.4});hiss(k,t,.28,3200,.1+p*.16,{to:1400,q:.5,at:.012});voice(k,t,{hz:78},.16,.25+p*.45,{osc:[["sine",1,1],["triangle",2,.4]],from:1.9,glide:.05,cut:1200})}
    if(n==="trick"){const i=Math.min(p,12);I.mallet(k,t,N(i),.4,.95);I.mallet(k,t+.075,N(i+2),.4,.65)}
    if(n==="perfect"){[0,2,4,5].forEach((x,i)=>I.mallet(k,t+.12+i*.055,N(x+5),.4,.6));hiss(k,t+.1,.5,6500,.08,{ft:"highpass",at:.1,wet:.5})}
    if(n==="coin"){I.mallet(k,t,N(5+p%5),.2,.6);I.mallet(k,t+.05,N(7+p%5),.2,.4)}
    if(n==="bank")[0,2,4,7].forEach((x,i)=>I.mallet(k,t+i*.06,N(x+2),.4,.8));
    if(n==="goal")[0,2,4,5,7,9].forEach((x,i)=>{I.mallet(k,t+i*.08,N(x),.5,.9);if(i>3)I.strings(k,t+i*.08,N(x)-12,.5,.6)});
    if(n==="rail"){voice(k,t,{hz:1310},.35,.16,{osc:[["sine",1,1],["sine",2.76,.6],["sine",5.4,.35]],cut:9000,close:.6,wet:.4});hiss(k,t,.06,3800,.35,{q:1.2})}
    if(n==="snowman"){hiss(k,t,.26,1300,.6,{to:350,q:.45});voice(k,t,{hz:170},.13,.35,{from:1.8,glide:.06})}
    if(n==="crash"){for(let i=0;i<5;i++){const w=t+i*(.13+i*.035),v=1-i*.17;hiss(k,w,.22,1000,.6*v,{to:260,q:.4});voice(k,w,{hz:84-i*4},.17,.5*v,{osc:[["sine",1,1],["triangle",2,.5]],from:2,glide:.05,cut:1100});if(i<4)voice(k,w+.05,{hz:620+i*170},.07,.12*v,{osc:[["triangle",1,1],["square",2.7,.3]],wet:.3})}[7,4,2,0].forEach((x,i)=>I.mallet(k,t+.75+i*.16,N(x)-12,.5,.6))}
    if(n==="best")[0,2,4,5,7,9,10].forEach((x,i)=>I.mallet(k,t+i*.075,N(x),.5,.9))},
  off(){if(K){const t=K.a.currentTime;K.out.gain.cancelScheduledValues(t);K.out.gain.setTargetAtTime(0,t,.08)}}};
return{band,ski,desk,TUNE,I,lead,beat,title}})();
// ===== /Sound =====
