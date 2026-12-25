// Which seven prompts make up a day. The page and the server both use this file, so they always agree.
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const shuffle=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
export const DAY0=Date.UTC(2026,11,21);
// seven a day, a different corner of the world each; nothing comes back until its pile runs out
// one prompt from every list before any list comes back, so a list with a thousand versions doesn't own the week
const piles=(L,r)=>{const M=new Map();for(const p of shuffle(L,r)){let a=M.get(p.c);a||M.set(p.c,a=[]);a.push(p)}const A=[...M.values()],O=[];for(let j=0;O.length<L.length;j++)for(const a of A)if(a[j])O.push(a[j]);return O};
const SLOT=[['everyday','food'],['geo'],['nature','science'],['screen','games'],['words'],['music','sports','people'],['culture','brands','food','everyday']];
export function daily(ALL,n){const out=[];SLOT.forEach((P,k)=>{const L=piles(ALL.filter(p=>P.includes(p.p)&&p.l<(k<5?2:3)),rng(k*131+7));let i=n-1;let p;do p=L[i++%L.length];while(out.includes(p));out.push(p)});return shuffle(out,rng(n*17+3))}
// An endless run: the server hands out the seed, so it knows which prompts came up and in what order.
export function dealer(ALL,seed){const r=rng(seed),used=new Set;let j=0;const one=a=>a[r()*a.length|0];return()=>{const lv=j<4?1:j<12?2:3;j++;let L=ALL.filter(p=>p.l<=lv&&!used.has(p.i));if(!L.length){used.clear();L=ALL}
 // spread over the topics and lists first, so one with fifty versions doesn't crowd out the rest
 const pk=one([...new Set(L.map(p=>p.p))]),A=L.filter(p=>p.p===pk),c=one([...new Set(A.map(p=>p.c))]),p=one(A.filter(p=>p.c===c));used.add(p.i);return p}}
export const LAMPS=3,SWAPS=3,fuse=k=>Math.max(12,25-Math.floor(k/4));
