// A small countdown in the tab bar, to the right of the Multiplayer tab. Counts down to Monday 14 December, 11:40 am (the player's own clock) and then removes itself.
(function(){
  const tabs=document.getElementById("tabs");if(!tabs)return;
  const T=new Date(2026,11,14,11,40,0).getTime();if(Date.now()>=T)return;
  const st=document.createElement("style");
  st.textContent=".tabs .tab{padding-left:9px;padding-right:9px}.cdw{display:flex;flex-direction:column;justify-content:center;gap:1px;padding:4px 8px 7px 10px;margin-left:4px;font-size:12px;line-height:1.15;font-weight:800;white-space:nowrap;color:var(--mute);font-variant-numeric:tabular-nums;user-select:none;cursor:default}.cdw b{color:var(--ink);font-weight:800}.cdw i{font-style:normal;font-size:10px;margin:0 5px 0 1px;color:var(--mute)}";
  document.head.appendChild(st);
  const el=document.createElement("div");el.className="cdw";el.id="cdw";el.setAttribute("aria-label","Countdown");
  const anchor=tabs.querySelector('.tab[data-g="multi"]')||tabs.querySelector('.tab[data-t="clan"]');
  if(anchor)anchor.after(el);else tabs.appendChild(el);
  const p=n=>String(n).padStart(2,"0");
  function tick(){const s=Math.floor((T-Date.now())/1000);if(s<=0){el.remove();clearInterval(iv);return}
    el.innerHTML=`<span><b>${Math.floor(s/86400)}</b><i>d</i><b>${p(Math.floor(s%86400/3600))}</b><i>h</i></span><span><b>${p(Math.floor(s%3600/60))}</b><i>m</i><b>${p(s%60)}</b><i>s</i></span>`}
  const iv=setInterval(tick,1000);tick();
})();
