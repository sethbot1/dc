// A "???" tab to the right of Multiplayer that opens a countdown to Monday 14 December, 11:40 am US Central (CST, 17:40 UTC), then removes itself.
// Everyone counts to the same instant, and the clock is taken from the web server's time (not the player's device), so every screen shows the same time left.
(function(){
  const tabs=document.getElementById("tabs"),after=document.getElementById("p-play");if(!tabs||!after)return;
  const T=Date.UTC(2026,11,14,17,40,0);let off=0;const now=()=>Date.now()+off;if(now()>=T)return;
  const st=document.createElement("style");
  st.textContent=".cdbig{display:flex;gap:26px;justify-content:center;padding:56px 12px;font-variant-numeric:tabular-nums;text-align:center}.cdbig b{display:block;font-size:54px;line-height:1;font-weight:800;color:var(--ink)}.cdbig small{display:block;margin-top:8px;font-size:13px;font-weight:800;letter-spacing:.14em;color:var(--mute)}.cdlive{display:inline-flex;align-items:center;gap:5px;margin-left:6px;padding:2px 7px;border-radius:999px;background:#d62828;color:#fff;font-size:10px;font-weight:800;letter-spacing:.08em;font-style:normal;vertical-align:middle;white-space:nowrap}.cdlive:before{content:\"\";width:6px;height:6px;border-radius:50%;background:#fff;animation:cdblink 1.2s infinite}@keyframes cdblink{50%{opacity:.25}}.cdhead{text-align:center;padding-top:40px}.cdhead .cdlive{font-size:15px;padding:5px 14px;margin:0}.cdhead+.cdbig{padding-top:24px}";
  document.head.appendChild(st);
  const tab=document.createElement("button");tab.className="tab";tab.dataset.t="cd";tab.innerHTML='<span>???</span><i class="cdlive">LIVE EVENT</i>';
  const pane=document.createElement("div");pane.className="pane";pane.id="p-cd";pane.hidden=true;pane.innerHTML='<div class="cdhead"><i class="cdlive">LIVE EVENT</i></div><div class="cdbig"></div>';after.after(pane);
  const anchor=tabs.querySelector('.tab[data-g="multi"]')||tabs.querySelector('.tab[data-t="clan"]');
  if(anchor)anchor.after(tab);else tabs.appendChild(tab);
  const big=pane.querySelector(".cdbig"),p=n=>String(n).padStart(2,"0");
  // 3 minutes before the end: if a newer build of the site is up, save and reload so everyone is on it in time.
  // It only compares the page's list of game files with the one on the server; it holds no event code.
  let rq=0;const el=document.querySelector("script[data-files]"),cur=el?el.getAttribute("data-files"):"";
  function check(){if(T-now()<=0)return;fetch(location.pathname+"?rv="+Date.now(),{cache:"no-store"}).then(r=>r.text()).then(h=>{const m=h.match(/<script[^>]*\sdata-files="([^"]*)"/);
    if(m&&cur&&m[1]!==cur){let ok=1;try{ok=!(+sessionStorage.cdrl>Date.now()-60000);sessionStorage.cdrl=Date.now()}catch(e){}if(ok){try{if(typeof save==="function")save(true)}catch(e){}location.reload();return}}setTimeout(check,15000)}).catch(()=>setTimeout(check,15000))}
  function tick(){const s=Math.floor((T-now())/1000);if(s<=180&&!rq){rq=1;check()}if(s<=0){tab.remove();pane.remove();clearInterval(iv);return}
    const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60;
        big.innerHTML=[[d,"DAYS"],[p(h),"HRS"],[p(m),"MINS"],[p(c),"SECS"]].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join("")}
  // sync to the server's clock (same-origin request, the Date header), and again every 10 minutes
  const sync=()=>{const t0=Date.now();fetch(location.pathname+"?cd="+t0,{method:"HEAD",cache:"no-store"}).then(r=>{const d=r.headers.get("Date");if(d){const t1=Date.now();off=new Date(d).getTime()+(t1-t0)/2-t1;tick()}}).catch(()=>{})};
  const iv=setInterval(tick,1000);tick();sync();setInterval(sync,600000);
  // show the pane only while this tab is the open one (the other panes are hidden by the main tab handler)
  tabs.addEventListener("click",e=>{const b=e.target.closest(".tab[data-t]");if(b)pane.hidden=b.dataset.t!=="cd"});
})();
