// The ??? tab: a Fortnite-style countdown to the live show, shared by the main game and the beta.
// At zero every player is taken into the 3D world at the same moment (world/world.js), and sees the same point of the show.
//
// When: 11:40 AM US Central (CST, UTC-6) on Monday 14 December 2026 = 17:40 UTC. One fixed instant, so it hits zero at the
// same time for everyone, whatever their time zone. The time comes from the web server's own clock (then counted on with the
// browser's steady timer), so changing the computer's clock can't open it early, and on the real site it never goes live
// until the server's time has been read. world/world.js checks the server's time again before the show starts.
//
// At zero nothing starts by itself: players press the Enter button. Ten seconds before, everyone who is on another tab
// or app gets a browser notification to come and watch (the game asks for permission on the first click).
//
// After the show the tab becomes "Live Event" with a replay anyone can watch on their own time, and the
// page fires a `dc-show-ended` event. The main game (js/19-season2.js) then checks the server's clock itself and moves the
// save into Season 2 once the show is over.
(() => {
  // the game's loader (js/loader.js) runs this file, so there's no script tag of its own to read the address from
  const SRC = (document.currentScript && /countdown\.js/.test(document.currentScript.src)) ? document.currentScript.src : new URL('js/countdown.js', document.baseURI).href;
  const SHOW_AT = Date.UTC(2026, 11, 14, 17, 40, 0);       // keep the same as SHOW_AT in world/world.js
  const T0 = SHOW_AT;
  let LEN = 600;                                            // seconds; the real number comes from world/show.js below
  const ENDED_KEY = 'dc-show-ended';                        // = String(T0) once this browser has seen the show end (or skipped it)

  // ----- the shared clock -----
  // server time at the last check, counted on with performance.now() (which the computer's clock setting doesn't change)
  let base = 0, baseP = 0, synced = false;
  const now = () => synced ? base + (performance.now() - baseP) : Date.now();
  function syncClock() {
    const p0 = performance.now();
    fetch(location.pathname + '?_=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then(r => {
      const h = r.headers.get('date'), t = h ? new Date(h).getTime() : NaN; if (isNaN(t)) return;
      const p1 = performance.now();
      base = t + 500 + (p1 - p0) / 2; baseP = p1; synced = true;   // the Date header only has whole seconds, so +0.5 s on average
      armNotify();
    }).catch(() => {});
  }
  const syncT = setInterval(() => { if (!document.hidden && !isOver()) syncClock(); }, 120000);
  setInterval(() => { if (!synced) syncClock(); }, 10000);      // keep trying until the first check works
  document.addEventListener('visibilitychange', () => { if (!document.hidden) syncClock(); armNotify(); });

  // ----- the tab and its pane -----
  const U = [['d', 'DAY'], ['h', 'HRS'], ['m', 'MIN'], ['s', 'SEC']];
  const css = document.createElement('style');
  css.textContent = ".qqbox{container-type:inline-size;border-radius:4px;padding:clamp(28px,9cqi,64px) 10px;display:flex;justify-content:center;align-items:flex-start;gap:clamp(4px,2cqi,16px);color:#fff;background:radial-gradient(42% 60% at 50% 48%,rgba(10,40,90,.85) 0%,rgba(20,70,130,.55) 45%,rgba(60,150,200,0) 100%),linear-gradient(180deg,#5fc4ea 0%,#4bb3e0 55%,#3a9fd0 100%);font-family:'Burbank Big Condensed','Bebas Neue',Oswald,Impact,'Arial Narrow',sans-serif}"
    + ".qqu{text-align:center}.qqu b{display:block;font-weight:400;font-size:clamp(40px,16cqi,110px);line-height:1;letter-spacing:.02em;font-variant-numeric:tabular-nums}"
    + ".qqu small{display:block;margin-top:2px;font-size:clamp(10px,3.6cqi,22px);font-weight:400;letter-spacing:.04em}"
    + ".qqc{display:flex;flex-direction:column;justify-content:center;gap:clamp(5px,1.8cqi,12px);height:clamp(40px,16cqi,110px)}.qqc i{display:block;width:clamp(6px,2.2cqi,14px);height:clamp(6px,2.2cqi,14px);border-radius:2px;background:#fff}"
    + "#dccd{position:fixed;inset:0;z-index:2147482000;display:none;align-items:center;justify-content:center;flex-direction:column;background:rgba(5,10,40,.78);backdrop-filter:blur(6px)}#dccd.on{display:flex}"
    + "#dccd .qqbox{width:min(92vw,900px);border-radius:14px;box-shadow:0 20px 80px rgba(0,0,0,.5)}#dccd h2{margin:0 0 14px;font:900 clamp(22px,5vw,46px)/1 'Arial Black',Impact,sans-serif;letter-spacing:.06em;color:#fff;text-shadow:0 3px 18px #000}"
    + "#dccd button.x{position:absolute;right:16px;top:14px;background:rgba(255,255,255,.15);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:10px;padding:8px 14px;font:700 15px inherit;cursor:pointer}"
    + ".qqlive{display:none;text-align:center;padding:28px 10px}.qqlive.on{display:block}.qqlive button{font:900 clamp(18px,3.4vw,30px) 'Arial Black',Impact,sans-serif;letter-spacing:.05em;border:0;border-radius:14px;padding:18px 30px;color:#fff;background:linear-gradient(90deg,#ff2d78,#7a3cff);cursor:pointer;box-shadow:0 8px 30px rgba(255,45,120,.5);animation:qqpulse 1.1s infinite}"
    + "@keyframes qqpulse{50%{transform:scale(1.05)}}"
    + "#dcpill{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147481999;display:none;background:linear-gradient(90deg,#ff2d78,#7a3cff);color:#fff;border:0;border-radius:99px;padding:9px 18px;font:900 14px 'Arial Black',Impact,sans-serif;letter-spacing:.06em;cursor:pointer;box-shadow:0 6px 24px rgba(255,45,120,.55);animation:qqpulse 1.1s infinite}#dcpill.on{display:block}";
  css.textContent += ".qqbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin-top:10px}.qqbar button{font:700 14px inherit;padding:8px 14px;border-radius:10px;border:1px solid rgba(0,0,0,.2);cursor:pointer}.qqbar button[disabled]{opacity:.6;cursor:default}.qqwait{font-size:13px;opacity:.8}"
    + "#dccd .qqlive{padding:10px}"
    + ".qqend{display:none;container-type:inline-size;text-align:center;border-radius:4px;padding:clamp(22px,6cqi,48px) 14px;color:#fff;background:radial-gradient(42% 60% at 50% 48%,rgba(10,40,90,.85) 0%,rgba(20,70,130,.55) 45%,rgba(60,150,200,0) 100%),linear-gradient(180deg,#5fc4ea 0%,#4bb3e0 55%,#3a9fd0 100%)}.qqend.on{display:block}"
    + ".qqend h3{margin:0 0 6px;color:#fff;font:900 clamp(20px,10cqi,52px)/1 'Arial Black',Impact,sans-serif;letter-spacing:.06em;text-shadow:0 3px 14px rgba(0,0,0,.35)}.qqend p{margin:0 auto 16px;max-width:34em;font:600 clamp(13px,3.6cqi,16px)/1.4 inherit;opacity:.95}"
    + ".qqend button{font:900 clamp(14px,4.6cqi,24px) 'Arial Black',Impact,sans-serif;letter-spacing:.05em;border:0;border-radius:14px;padding:12px 22px;color:#fff;background:linear-gradient(90deg,#ff2d78,#7a3cff);cursor:pointer;box-shadow:0 8px 30px rgba(255,45,120,.45);max-width:100%;white-space:nowrap}"
    + ".qqbar button{max-width:100%;white-space:normal}"
    + ".qqhead{text-align:center;padding:0 0 10px}.qqhead[hidden]{display:none}.qqtag{display:inline-flex;align-items:center;gap:7px;padding:6px 16px;border-radius:999px;background:#d62828;color:#fff;font:900 15px/1 'Arial Black',Impact,sans-serif;letter-spacing:.08em;font-style:normal;white-space:nowrap}.qqtag:before{content:'';width:8px;height:8px;border-radius:50%;background:#fff;animation:qqblink 1.2s infinite}@keyframes qqblink{50%{opacity:.25}}";
  document.head.appendChild(css);

  const boxHTML = () => `<div class="qqbox">${U.map(([k, n]) => `<div class="qqu" data-u="${k}"><b>00</b><small>${n}</small></div>`).join('<span class="qqc"><i></i><i></i></span>')}</div>`;
  const pane = document.createElement('div'); pane.className = 'pane'; pane.id = 'p-qq'; pane.hidden = true;
  pane.innerHTML = '<div class="qqhead"><i class="qqtag">LIVE EVENT</i></div>' + boxHTML() + `<div class="qqlive"><button type="button">🔴 LIVE NOW · ENTER THE WORLD</button></div>`
    + `<div class="qqend"><h3>ASTRO-DUECK</h3><p>The live event is over. Watch the whole show again whenever you like.</p><button type="button">▶ WATCH THE REPLAY</button></div>`
    + `<div class="qqbar"><button type="button" class="qqnote">🔔 Notify me 10 seconds before</button><span class="qqwait"></span></div>`;
  (document.getElementById('p-cred') || document.getElementById('p-play') || document.querySelector('.pane:last-of-type')).after(pane);
  const tabBtn = document.createElement('button'); tabBtn.className = 'tab'; tabBtn.dataset.t = 'qq'; tabBtn.innerHTML = '<span>???</span>';
  { const at = tabs.querySelector('.tab[data-g="multi"]') || tabs.querySelector('.tab[data-t="clan"]'); if (at) at.after(tabBtn); else tabs.appendChild(tabBtn); }
  tabs.addEventListener('click', e => { const b = e.target.closest('.tab[data-t]'); if (b) { pane.hidden = b.dataset.t !== 'qq'; tick(); } });

  // the last-minute takeover, so nobody misses it wherever they are in the game
  const over = document.createElement('div'); over.id = 'dccd';
  over.innerHTML = `<button class="x" type="button">✕</button><h2>THE SHOW STARTS IN</h2>${boxHTML()}<div class="qqlive"><button type="button">🔴 ENTER THE LIVE EVENT</button></div>`;
  document.body.appendChild(over);
  const pill = document.createElement('button'); pill.id = 'dcpill'; pill.type = 'button'; pill.textContent = '🔴 LIVE · ENTER THE WORLD';
  document.body.appendChild(pill);
  const els = [pane, over].map(root => { const o = {}; root.querySelectorAll('.qqu').forEach(e => o[e.dataset.u] = e.firstChild); return o; });
  const headEl = pane.querySelector('.qqhead');
  const endBox = pane.querySelector('.qqend'), noteBar = pane.querySelector('.qqbar'),
    liveBox = pane.querySelector('.qqlive'), overLive = over.querySelector('.qqlive'), overH = over.querySelector('h2'), pad = n => String(n).padStart(2, '0');
  let dismissed = false, world = null, launching = false, preloaded = null, sawCountdown = false, endFired = false;
  import(new URL('../world/show.js', SRC).href).then(m => { if (m.SHOW_LEN > 0) LEN = m.SHOW_LEN; tick(); }).catch(() => {});
  const seenEnd = () => { try { return localStorage.getItem(ENDED_KEY) === String(T0); } catch (e) { return false; } };
  const markEnded = () => { try { localStorage.setItem(ENDED_KEY, String(T0)); } catch (e) { /* private mode */ } };
  // over once the whole show has played on the shared clock (or this browser watched it to the end / skipped it)
  const isOver = () => (synced && now() >= T0 + LEN * 1000) || seenEnd();

  over.querySelector('.x').onclick = () => { dismissed = true; over.classList.remove('on'); tick(); };
  const enter = () => launch();
  liveBox.querySelector('button').onclick = enter; overLive.querySelector('button').onclick = enter; pill.onclick = enter;
  endBox.querySelector('button').onclick = () => launch(true);

  // ----- "Notify me": a browser notification 10 seconds before, if you're on another tab or app -----
  const noteBtn = pane.querySelector('.qqnote'), waitEl = pane.querySelector('.qqwait');
  const canNote = 'Notification' in window;
  let noteTimer = 0, notified = false;
  function noteLabel() {
    if (!canNote) { noteBtn.hidden = true; return; }
    const p = Notification.permission;
    noteBtn.disabled = p !== 'default';
    noteBtn.textContent = p === 'granted' ? '🔔 You\'ll get a notification 10 seconds before' : p === 'denied' ? '🔕 Notifications are blocked in this browser' : '🔔 Notify me 10 seconds before';
  }
  noteBtn.onclick = () => { if (canNote) Notification.requestPermission().then(() => { noteLabel(); armNotify(); }); };
  function fireNotify() {
    if (notified || world) return;
    const left = T0 - now();
    if (left > 12000 || left < -60000) { armNotify(); return; }
    notified = true;
    if (!canNote || Notification.permission !== 'granted' || (!document.hidden && document.hasFocus())) return;   // you're already watching
    try {
      const n = new Notification(left > 0 ? 'ASTRO-DUECK starts in ' + Math.max(1, Math.round(left / 1000)) + ' seconds!' : 'ASTRO-DUECK is live!',
        { body: 'Click to come back and watch the live event.', tag: 'dc-show', requireInteraction: true });
      n.onclick = () => { window.focus(); n.close(); };
    } catch (e) { /* some phones only allow notifications from an installed app */ }
  }
  // one timer aimed at 10 s before, set again whenever the clock or the time changes (a single timer isn't slowed down
  // the way repeating timers are in a tab that's been in the background for a while)
  function armNotify() {
    clearTimeout(noteTimer);
    if (notified || !canNote || Notification.permission !== 'granted') return;
    const d = T0 - now() - 10000;
    if (d > 2147000000 || d < -70000) return;
    noteTimer = setTimeout(fireNotify, Math.max(0, d));
  }
  // Everyone gets the notification, not only people who press the button: the browser only lets a page ask for
  // permission after a click, so the game asks once, on your first click anywhere (while the show hasn't started yet).
  if (canNote && Notification.permission === 'default') {
    const ask = () => {
      removeEventListener('pointerdown', ask, true);
      if (Notification.permission === 'default' && T0 - now() > 0) Notification.requestPermission().then(() => { noteLabel(); armNotify(); }).catch(() => {});
    };
    addEventListener('pointerdown', ask, true);
  }
  noteLabel(); syncClock();


  const load = () => preloaded || (preloaded = import(new URL('../world/world.js?v=s1214h', SRC).href));
  async function launch(replay = false) {
    if (world || launching) return;
    launching = true; over.classList.remove('on'); pill.classList.remove('on');
    try { if (typeof closeAllWins === 'function') closeAllWins(); if (typeof closeGames === 'function') closeGames(); document.exitPointerLock && document.exitPointerLock(); } catch (e) { /* best effort */ }
    try {
      const mod = await load();
      world = await mod.startWorld({ now, T0: replay ? now() : T0, replay, onExit: ended => { world = null; dismissed = true; if (ended && !replay) markEnded(); tick(); } });
    } catch (err) {
      console.error('Could not start the world', err); preloaded = null;
      alert(/replay opens/.test(err && err.message) ? 'The replay opens once the live show is over.' : 'The world failed to load. Check your connection and try again.');
    }
    launching = false;
  }

  function tick() {
    if (isOver()) {
      headEl.hidden = true;
      pane.querySelector('.qqbox').style.display = 'none'; liveBox.classList.remove('on'); endBox.classList.add('on'); noteBar.hidden = true; waitEl.textContent = '';
      tabBtn.firstChild.textContent = 'Live Event'; over.classList.remove('on'); pill.classList.remove('on');
      if (!endFired) { endFired = true; dispatchEvent(new CustomEvent('dc-show-ended', { detail: { key: String(T0) } })); }
      return;
    }
    endBox.classList.remove('on'); noteBar.hidden = false; headEl.hidden = false;
    const ms = T0 - now(), s = Math.max(0, Math.floor(ms / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
    for (const o of els) for (const k in v) o[k].textContent = pad(v[k]);
    // on the real site it only goes live once the server's clock has been read (a changed computer clock can't do it)
    const live = ms <= 0 && synced;
    waitEl.textContent = ms <= 0 && !live ? 'Checking the time with the server…' : '';
    pane.querySelector('.qqbox').style.display = live ? 'none' : '';
    over.querySelector('.qqbox').style.display = live ? 'none' : '';
    liveBox.classList.toggle('on', live); overLive.classList.toggle('on', live);
    overH.textContent = live ? "IT'S LIVE!" : 'THE SHOW STARTS IN';
    tabBtn.firstChild.textContent = live ? '🔴 LIVE' : '???';
    if (!live && ms < 45000 && !preloaded) load().catch(() => { preloaded = null; });      // warm up the 3D files
    // the last minute takes over the screen, and at zero it shows the Enter button (nothing starts by itself)
    if (!live) sawCountdown = true;
    const big = !world && !launching && !dismissed && s <= 60 && (!live || sawCountdown);   // late arrivals just get the pill
    over.classList.toggle('on', big);
    pill.classList.toggle('on', live && !world && !launching && !big);
    if (!notified && ms <= 10500 && ms > -60000 && !document.hidden && document.hasFocus()) notified = true;   // you're watching already
    if (!notified && ms <= 10000 && ms > -60000) fireNotify();
  }
  const tickT = setInterval(() => { tick(); if (endFired) clearInterval(tickT); }, 250); tick();
})();
