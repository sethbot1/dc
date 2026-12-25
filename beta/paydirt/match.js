// Answers: load a list, understand what was typed, decide how rare it is.
import{NICK}from'./nick.js?v=1797975057';
const cache=new Map();
const RN={ii:2,iii:3,iv:4,v:5,vi:6,vii:7,viii:8,ix:9,x:10,xi:11,xii:12,xiii:13,xiv:14,xv:15,xvi:16};
export const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ł/g,'l').replace(/đ/g,'d').replace(/ß/g,'ss').replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/ı/g,'i').replace(/(?<=[a-z])[+#]+/g,m=>[...m].map(c=>c==='+'?' plus':' sharp').join('')+' ').replace(/&/g,' and ').replace(/['’‘ʻ`´.]/g,'').replace(/[^a-z0-9\u0370-\uffff]+/g,' ').trim().replace(/^(the|a|an) (?=.)/,'').replace(/ ([ivx]+)$/,(m,r)=>RN[r]?' '+RN[r]:m);
// how it sounds, so "elefant" finds the elephant
const phon=s=>s.replace(/ph/g,'f').replace(/ck|q(?!u)/g,'k').replace(/sch|sh/g,'x').replace(/[ts]ion/g,'xn').replace(/(.)\1+/g,'$1').replace(/ie|ei|ea|ee/g,'i').replace(/y/g,'i').replace(/c(?=[aou])/g,'k').replace(/c(?=[ei])/g,'s').replace(/z/g,'s').replace(/ /g,'');
const singular=s=>s.length>4?s.replace(/(ch|sh|ss|x|z)es$/,'$1').replace(/ies$/,'y').replace(/([^s])s$/,'$1'):s;
// where the lists come from; the server reads them from its own disk
let read=async c=>{const r=await fetch(`data/${c}.txt?v=${window.PDV||1}`);if(!r.ok)throw 0;return r.text()};export const readWith=f=>read=f;
export async function load(c){if(cache.has(c))return cache.get(c);const p=(async()=>{for(let a=0;;a++)try{const L=(await read(c)).split('\n');if(!L.at(-1))L.pop();return c==='words'?L.map((n,i)=>({n,i})):L.map((l,i)=>{const[n,al,g,f]=l.split('\t');return{n,i,al:al?al.split('|'):[],g:g?g.split(',').map(Number):[],f:f||''}})}catch(e){if(a>2)throw e;await new Promise(r=>setTimeout(r,600*(a+1)))}})();cache.set(c,p);p.catch(()=>cache.delete(c));if(cache.size>14)cache.delete(cache.keys().next().value);return p}
const FL={last:(n,x)=>n.split(' ').at(-1).startsWith(x),start:(n,x)=>n.startsWith(x),end:(n,x)=>n.replace(/ /g,'').endsWith(x),has:(n,x)=>n.replace(/ /g,'').includes(x),len:(n,x)=>n.replace(/ /g,'').length===+x,words:(n,x)=>n.split(' ').length===+x,re:(n,x)=>new RegExp(x).test(n)};
// p: {c: list, g: group number, f:[kind,value]}
export async function open(p){const own=await load(p.c),all=/^h_country_/.test(p.c)?await load('h_country'):own,W=p.c==='words';let L=own;if(p.g!=null){const G=[].concat(p.g);L=L.filter(e=>G.every(g=>e.g.includes(g)))}if(p.f){const[k,x]=p.f,f=FL[k];L=L.filter(e=>f(W?e.n:norm(e.n),x))}const N=L.length,A={p,L,N,W,all,ix:new Map(),sq:new Map(),last:new Map(),first:new Map()};
 // a name always belongs to the answer that really has it; other names for things only fill the gaps
 if(!W)L.forEach((e,r)=>{const k=norm(e.n);if(k&&!A.ix.has(k))A.ix.set(k,r)});
 L.forEach((e,r)=>{for(const raw of W?[e.n]:[e.n,...e.al]){const k=W?raw:norm(raw);if(!k)continue;if(!A.ix.has(k))A.ix.set(k,r);if(W)continue;const s=singular(k),q=k.replace(/ /g,'');if(!A.ix.has(s))A.ix.set(s,r);if(!A.sq.has(q))A.sq.set(q,r)}if(p.h){const w=norm(e.n).split(' ');if(w.length>1){const l=w.at(-1);if(l.length>2&&!/^(jr|sr|\d+)$/.test(l)&&!A.last.has(l))A.last.set(l,r);if(w.length>2){const m=w.slice(-2).join('');if(!A.last.has(m))A.last.set(m,r)}if(r<Math.max(40,N*.03)&&w[0].length>3&&!A.first.has(w[0]))A.first.set(w[0],r)}}});return A}
// how rare is the answer in place r of N, most obvious first? 0 dirt … 5 motherlode
const CUT=[.45,.55,.76,.885,.965];
export const tierOf=(r,N)=>{const x=Math.log(r+1.0001)/Math.log(N);for(let i=0;i<5;i++)if(x<CUT[i])return i;return 5};
export const band=(t,N)=>[t?Math.max(0,Math.ceil(N**CUT[t-1])-1):0,t<5?Math.ceil(N**CUT[t])-1:N];
// how far apart two spellings are, as a typist would see it: a swapped pair, a doubled letter, a neighbouring key or a wrong vowel is a small slip
const ROWS=['qwertyuiop','asdfghjkl','zxcvbnm'],XY={};ROWS.forEach((r,y)=>[...r].forEach((c,x)=>XY[c]=[x+y*.5,y]));
const SUB=new Map(),V='aeiouy',SND=['ck','cs','sz','kq','gj','fv','td','mn','iy','bp','cq','xz'];
const sub=(a,b)=>{if(a===b)return 0;const k=a<b?a+b:b+a;let v=SUB.get(k);if(v==null){const p=XY[a],q=XY[b];v=!p||!q?1.2:V.includes(a)&&V.includes(b)?.6:SND.some(s=>s.includes(a)&&s.includes(b))?.65:Math.hypot(p[0]-q[0],p[1]-q[1])<1.3?.75:1;SUB.set(k,v)}return v};
function slip(a,b,mx){const n=a.length,m=b.length;if(Math.abs(n-m)*.45>mx)return 9;const gap=(s,i)=>s[i]===s[i-1]||s[i]===s[i+1]?.45:s[i]==='h'||s[i]==='e'?.7:.85;let o=[],p=[],q=[0];for(let j=1;j<=m;j++)q[j]=q[j-1]+gap(b,j-1);
 for(let i=1;i<=n;i++){o=p;p=q;q=[p[0]+gap(a,i-1)];let lo=q[0];const da=gap(a,i-1);for(let j=1;j<=m;j++){let v=Math.min(p[j]+da,q[j-1]+gap(b,j-1),p[j-1]+sub(a[i-1],b[j-1])+(i===1&&j===1&&a[0]!==b[0]?.3:0));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]&&a[i-1]!==a[i-2])v=Math.min(v,o[j-2]+.7);q[j]=v;if(v<lo)lo=v}if(lo>mx)return 9}return q[m]}
// every run of up to three words in every name, so "revuleto" meets "revuelto" and not the whole of "lamborghini revuelto"
const echo=(A,k)=>` ${norm(A.p.t||'')} `.includes(` ${k} `);
const STOP=/^(and|for|new|one|two|man|big|not|you|all|his|her|with|from|that|this|saint|john|love|king|day|war|the|of|de|la|le|el|van|von|san|santa|great|grand|north|south|east|west|black|white|little|river|lake|mount|island|city)$/;
function pieces(A){if(A.pc)return A.pc;const M=new Map(),put=(x,r,whole)=>{const o=M.get(x);if(!o)M.set(x,[r,whole]);else if(whole&&!o[1]||whole===o[1]&&r<o[0])M.set(x,[r,whole])};
 for(const[n,r]of A.ix){put(n.replace(/ /g,''),r,1);if(A.W)continue;const w=n.split(' ');if(w.length>1)for(let i=0;i<w.length;i++)for(let l=1;l<4&&i+l<=w.length;l++){if(l===w.length)continue;const x=w.slice(i,i+l),j=x.join('');if(j.length<5||l===1&&STOP.test(j)||echo(A,x.join(' ')))continue;put(j,r,0)}}
 for(const[n,r]of A.last)put(n,r,1);
 const B=[];for(const[x,[r,w]]of M)(B[x.length]||=[]).push([x,r,w,bag(x),0]);return A.pc=B}
// which letters a name has, as bits: names that differ in too many letters can be skipped without comparing them
function bag(x){let b=0;for(let i=0;i<x.length;i++){const c=x.charCodeAt(i)-97;if(c>=0&&c<26)b|=1<<c}return b}
const bits=v=>{v-=v>>>1&0x55555555;v=(v&0x33333333)+(v>>>2&0x33333333);return((v+(v>>>4)&0xf0f0f0f)*0x1010101)>>>24};
// real answers that belong to the list but not to this prompt: "Austria" must never be turned into "Australia"
function elsewhere(A,k){if(A.all.length===A.N)return false;if(!A.ex){A.ex=new Set();for(const e of A.all)for(const x of A.W?[e.n]:[e.n,...e.al])A.ex.add(A.W?x:norm(x).replace(/ /g,''))}return A.ex.has(k.replace(/ /g,''))||A.ex.has(singular(k).replace(/ /g,''))}
// the closest answer to a misspelling: {r, d how far, sure}. Not sure means: ask first.
export function near(A,text){const k=A.W?text.trim().toLowerCase().replace(/[^a-z]/g,''):norm(text),q=k.replace(/ /g,''),L=q.length;if(L<4||elsewhere(A,k)||echo(A,k)||A.p.t&&k===norm(A.p.t))return null;
 const mx=L<5?.75:L<7?1.35:L<9?2:L<13?2.6:3.3,ok=L<5?0:L<6?.6:L<7?.86:L<9?1.35:L<13?1.9:2.5,B=pieces(A),f=phon(q),me=bag(q);let best=null,two=9;
 const snd=e=>e[4]||(e[4]=phon(e[0]));
 for(const l of[0,1,-1,2,-2,3,-3,4,-4].map(d=>L+d))for(const e of B[l]||[]){const[x,r,w,g]=e;const lim=Math.min(mx,(best?best.d:9)+.45);if(bits(me&~g)*.45>lim||bits(g&~me)*.45>lim||bits(me^g)*.3>lim){if(!(L>5&&x[0]===q[0]&&snd(e)===f))continue}let d=slip(q,x,Math.min(mx,(best?best.d:9)+.45));if(d>8&&!(L>5&&snd(e)===f))continue;if(L>5&&d>.8&&snd(e)===f)d=.8;d+=w?0:.12;const s=d+Math.log2(r+2)*.012; // the better-known one wins a close call
  if(!best||s<best.s){if(best&&best.r!==r)two=best.d;best={r,d,s}}else if(r!==best.r&&d<two)two=d}
 if(!best||best.d>mx)return null;return{r:best.r,d:best.d,sure:best.d<=ok&&(best.d<=.8||two-best.d>=.25)}}
// do the slow preparation while the player is still reading
export const ready=A=>{if(!A.pc)near(A,'qzxwvk')};
export function find(A,text,strict){if(A.W){const w=text.trim().toLowerCase().replace(/[^a-z]/g,'');if(A.ix.has(w))return A.ix.get(w);const c=strict?null:near(A,w);return c&&c.sure?c.r:-1}
 const k=norm(text);if(!k)return-1;const get=k=>A.ix.get(k)??A.ix.get(singular(k))??A.sq.get(k.replace(/ /g,''));let r=get(k);if(r!=null)return r;
 for(const x of NICK.get(k)||[])if((r=get(norm(x)))!=null)return r;
 for(const x of[`mount ${k}`,`lake ${k}`,`${k} river`,`${k} island`])if((r=A.ix.get(x))!=null)return r;
 const cut=k.replace(/^(mount|mt|lake|river|isle of|saint|st|city of|university of|castle of) /,'').replace(/ (river|lake|island|islands|mountains?|desert|city|castle|bridge|museum|airport|national park|falls|cheese|dog|cat|horse|sauce|soup|fc|cf|language|beer|car|bird|fish|flower|tree|movie|film|show|game|band|song)$/,'');if(cut!==k&&cut.length>2&&(r=get(cut))!=null)return r;
 if(k===norm(A.p.t))return-1; // "bird" is no answer to "a bird"
 if((r=A.last.get(k)??A.last.get(k.replace(/ /g,''))??A.first.get(k))!=null)return r;if(strict)return-1;
 // a game series typed by its short name ("animal crossing", "mario kart 8") means the one that fits, unless what's left is just a number
 if(A.p.c==='videogame'&&(k.length>5||k.includes(' '))&&!echo(A,k)){let b=1e9;for(const[n,i]of A.ix)if(i<b&&n.startsWith(k+' ')&&!/^\d+$/.test(n.slice(k.length+1)))b=i;if(b<1e9)return b}
 if(echo(A,k)||elsewhere(A,k))return-1; // part of the prompt itself, or a real thing that doesn't fit it
 // the start of a longer name ("star wars" for the first film)
 if(k.length>5||k.includes(' ')){let b=1e9;for(const[n,i]of A.ix)if(i<b&&n.startsWith(k+' '))b=i;if(b<1e9)return b}
 // part of a longer name ("mustang", "zelda"): the best-known one that has it
 if(k.length>2&&!/^(and|for|new|one|two|man|big|not|you|all|his|her|with|from|that|this|saint|john|love|king|day|war)$/.test(k)){let c=1e9;const q=` ${k} `;for(const[n,i]of A.ix)if(i<c&&n.length>k.length&&` ${n} `.includes(q))c=i;if(c<1e9)return c}
 const c=near(A,text);return c&&c.sure?c.r:-1}
// a real answer from each level, one people would recognise
export function samples(A,skip,rnd=Math.random){const O=[];for(let t=0;t<6;t++){const[a,b]=band(t,A.N);const S=[];for(let i=a;i<Math.min(b,a+(t===5?14:t<2?5:9))&&i<A.N;i++)if(i!==skip&&A.L[i].n.length<34&&(!A.W||A.L[i].n.length>4||A.N<60))S.push(i);O.push(S.length?S[rnd()*S.length|0]:-1)}return O}
