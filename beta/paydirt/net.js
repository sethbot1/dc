// The leaderboards. It uses the player's Dueck Clicker account, which lives in this browser's storage.
// A page opened from a home network address talks to a test server on the same machine, with a test account of its own.
const h=location.hostname,LOCAL=location.protocol==='http:'&&/^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)$/.test(h);
const API=LOCAL?`http://${h}:8790`:'https://seth-macmini51.tail9d6271.ts.net',KEY=LOCAL?'paydirt-test-account':'dueck-clicker-beta-online';
export const acct=()=>{try{const a=JSON.parse(localStorage[KEY]||'{}');return a&&a.token?a:null}catch{return null}};
async function call(method,path,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),9000),a=acct();try{const r=await fetch(API+path,{method,signal:c.signal,headers:{...(body?{'Content-Type':'application/json'}:{}),...(a?{Authorization:'Bearer '+a.token}:{})},body:body?JSON.stringify(body):undefined});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||'The server had a problem.'),{status:r.status});return j}catch(e){if(e.status)throw e;throw new Error("Can't reach the leaderboard right now.")}finally{clearTimeout(t)}}
export const board=n=>call('GET',`/api/paydirt?channel=beta&n=${n}`);
export const submit=(n,answers)=>call('POST','/api/paydirt',{channel:'beta',n,answers});
// endless: the server deals a run before it starts and checks it afterwards
export const deal=()=>call('GET','/api/paydirt/run');
export const best=()=>call('GET','/api/paydirt/endless?channel=beta');
export const submitRun=(run,log)=>call('POST','/api/paydirt/endless',{channel:'beta',run,log});
// a new account is made by the game itself, which also looks after the save; empty string means it worked
export async function signup(name){if(LOCAL){try{let v=localStorage['dueck-clicker-vid']||'';if(!/^[a-z0-9]{8,64}$/.test(v))v=Array.from(crypto.getRandomValues(new Uint8Array(11)),b=>b.toString(36).padStart(2,'0')).join('').slice(0,22);const r=await call('POST','/api/register',{name,vid:v});localStorage[KEY]=JSON.stringify(r);return''}catch(e){return e.message}}
 const f=window.PAYDIRT&&window.PAYDIRT.signup;return f?f(name):'Open Pay Dirt from the Dueck Clicker games screen to make an account.'}
