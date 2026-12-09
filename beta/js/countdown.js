// A "countdown" tab to the right of Multiplayer. Counts down to Monday 14 December, 11:40 am (the player's own clock), then removes itself.
(function(){
  const tabs=document.getElementById("tabs"),after=document.getElementById("p-play");if(!tabs||!after)return;
  const T=new Date(2026,11,14,11,40,0).getTime();if(Date.now()>=T)return;
  const st=document.createElement("style");
  st.textContent=".cdbig{display:flex;gap:26px;justify-content:center;padding:56px 12px;font-variant-numeric:tabular-nums;text-align:center}.cdbig b{display:block;font-size:54px;line-height:1;font-weight:800;color:var(--ink)}.cdbig small{display:block;margin-top:8px;font-size:13px;font-weight:800;letter-spacing:.14em;color:var(--mute)}";
  document.head.appendChild(st);
  const tab=document.createElement("button");tab.className="tab";tab.dataset.t="cd";tab.innerHTML="<span>???</span>";
  const pane=document.createElement("div");pane.className="pane";pane.id="p-cd";pane.hidden=true;pane.innerHTML='<div class="cdbig"></div>';after.after(pane);
  const anchor=tabs.querySelector('.tab[data-g="multi"]')||tabs.querySelector('.tab[data-t="clan"]');
  if(anchor)anchor.after(tab);else tabs.appendChild(tab);
  const big=pane.firstChild,p=n=>String(n).padStart(2,"0");
  function tick(){const s=Math.floor((T-Date.now())/1000);if(s<=0){tab.remove();pane.remove();clearInterval(iv);return}
    const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60;
        big.innerHTML=[[d,"DAYS"],[p(h),"HRS"],[p(m),"MINS"],[p(c),"SECS"]].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join("")}
  const iv=setInterval(tick,1000);tick();
  // show the pane only while this tab is the open one (the other panes are hidden by the main tab handler)
  tabs.addEventListener("click",e=>{const b=e.target.closest(".tab[data-t]");if(b)pane.hidden=b.dataset.t!=="cd"});
})();
