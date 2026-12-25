// The screens over the 3D view: the title menu, the HUD while you run, pause, and the results with the world leaderboard.
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = n => Math.floor(n || 0).toLocaleString();

export function injectCSS() {
  if (document.getElementById('cr-css')) return;
  const s = document.createElement('style'); s.id = 'cr-css';
  s.textContent = `
.cr{position:absolute;inset:0;overflow:hidden;background:#6cc4ff;font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none}
.cr canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.cr button{font-family:inherit;cursor:pointer}
.cr-papel{position:absolute;left:0;right:0;top:0;height:46px;pointer-events:none;display:flex;justify-content:center;gap:4px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25));z-index:3}
.cr-papel i{display:block;width:34px;height:40px;flex:none;clip-path:polygon(0 0,100% 0,50% 100%)}
.cr-papel:before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:#fff8}
.cr-panel{position:absolute;z-index:4;background:linear-gradient(#2a6cf0f0,#1746b8f0);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:4px solid #fff;border-radius:28px;box-shadow:0 20px 60px rgba(0,0,0,.45);padding:22px 24px}
.cr-panel[hidden],.cr-hud[hidden]{display:none}
.cr-menu{left:4vw;bottom:6vh;width:min(430px,92vw)}
.cr-title{position:absolute;left:4vw;top:64px;z-index:4;pointer-events:none}
.cr-title[hidden]{display:none}
.cr-title h1{margin:0;font:900 clamp(40px,7vw,84px)/.92 "Lilita One","Arial Black","Trebuchet MS",sans-serif;letter-spacing:.01em;color:#ffd92e;-webkit-text-stroke:12px #12307a;paint-order:stroke fill;filter:drop-shadow(0 9px 0 #0c215a);transform:rotate(-4deg);transform-origin:left}
.cr-title h1 b{color:#fff;display:block;font-size:1.12em}
.cr-title p{margin:14px 0 0;max-width:min(430px,88vw);font-size:15px;line-height:1.45;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.8)}
.cr-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 16px}
.cr-stats div{background:rgba(255,255,255,.07);border-radius:12px;padding:8px 6px;text-align:center}
.cr-stats small{display:block;font-size:10.5px;text-transform:uppercase;letter-spacing:.08em;color:#cfe2ff}
.cr-stats b{font-size:17px;color:#ffd23f}
.cr-go{width:100%;border:0;border-radius:16px;padding:16px;font:900 24px "Lilita One","Arial Black","Trebuchet MS",sans-serif;color:#fff;-webkit-text-stroke:6px #0f6b34;paint-order:stroke fill;background:linear-gradient(#5fe07a,#1fb455);box-shadow:0 7px 0 #0f7a3a,0 12px 22px rgba(0,0,0,.3),inset 0 3px 0 #ffffff70;letter-spacing:.02em;transition:transform .08s}
.cr-go:hover{filter:brightness(1.06)}.cr-go:active{transform:translateY(4px);box-shadow:0 2px 0 #0f7a3a}
.cr-row{display:flex;gap:10px;margin-top:12px}
.cr-btn{flex:1;border:0;border-radius:12px;padding:11px 12px;font:700 14px inherit;color:#fff;background:rgba(255,255,255,.12)}
.cr-btn:hover{background:rgba(255,255,255,.2)}
.cr-keys{margin:14px 0 0;font-size:12.5px;line-height:1.6;color:#e6f0ff}
.cr-keys kbd{display:inline-block;min-width:20px;text-align:center;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.14);border-bottom:2px solid rgba(0,0,0,.35);font:700 11px inherit;color:#fff}
.cr-hud{position:absolute;inset:0;pointer-events:none;z-index:2}
.cr-score{position:absolute;right:18px;top:14px;text-align:right}
.cr-score .s{font:900 clamp(28px,4.6vw,44px)/1 "Lilita One","Arial Black","Trebuchet MS",sans-serif;color:#fff;-webkit-text-stroke:8px #12307a;paint-order:stroke fill;filter:drop-shadow(0 4px 0 #0c215a)}
.cr-score .x{display:inline-block;margin-right:8px;vertical-align:8px;padding:3px 9px;border-radius:10px;background:#ff8a1f;border:3px solid #fff;font:900 20px "Lilita One","Arial Black",sans-serif;box-shadow:0 4px 0 #0c215a}
.cr-score .x.two{background:#2e8b3a;box-shadow:0 3px 0 #1a5a24}
.cr-score .c{margin-top:6px;font:400 28px "Lilita One","Arial Black",sans-serif;color:#ffd92e;-webkit-text-stroke:6px #12307a;paint-order:stroke fill}
.cr-score .c i{display:inline-block;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6b0,#ffc928 45%,#c98a00);box-shadow:0 0 0 2px #a86e00 inset;vertical-align:-2px;margin-right:6px}
.cr-score .m{margin-top:4px;font:700 13px "Trebuchet MS",sans-serif;color:#fff;opacity:.8;text-shadow:0 1px 3px #000}
.cr-score .b{margin-top:2px;font:700 12px "Trebuchet MS",sans-serif;color:#ffd23f;opacity:.85;text-shadow:0 1px 3px #000}
.cr-tl{position:absolute;left:14px;top:14px;display:flex;gap:8px;pointer-events:auto;z-index:5}.cr.inmenu .cr-tl{top:auto;bottom:14px;left:auto;right:14px}
.cr-ic{width:44px;height:44px;border-radius:16px;border:3px solid #fff;background:#2a6cf0;box-shadow:0 4px 0 #0c215a;color:#fff;font-size:19px;backdrop-filter:blur(4px)}
.cr-ic:hover{background:#4a88ff}
.cr-pw{position:absolute;left:14px;top:70px;display:flex;flex-direction:column;gap:7px}
.cr-pw div{display:flex;align-items:center;gap:8px;background:#2a6cf0;border:3px solid #fff;box-shadow:0 4px 0 #0c215a;padding:5px 12px 5px 7px;border-radius:16px;font:700 12px "Trebuchet MS",sans-serif}
.cr-pw span{font-size:20px}
.cr-pw em{display:block;width:96px;height:11px;border-radius:6px;background:#12307a;overflow:hidden}
.cr-pw em b{display:block;height:100%;background:linear-gradient(#ffe95a,#ffb41f);border-radius:4px}
.cr-msg{position:absolute;left:50%;top:22%;transform:translateX(-50%);z-index:3;pointer-events:none;text-align:center;font:900 clamp(18px,3vw,30px)/1.2 "Lilita One","Arial Black","Trebuchet MS",sans-serif;color:#fff;-webkit-text-stroke:8px #12307a;paint-order:stroke fill;filter:drop-shadow(0 4px 0 #0c215a);transition:opacity .25s,transform .25s;max-width:90vw}
.cr-msg.off{opacity:0;transform:translateX(-50%) translateY(-10px)}
.cr-chase{position:absolute;left:0;right:0;bottom:0;height:22vh;pointer-events:none;background:linear-gradient(transparent,rgba(200,20,40,.35));opacity:0;transition:opacity .3s}
.cr-over{left:50%;top:50%;transform:translate(-50%,-50%);width:min(560px,94vw);max-height:92vh;overflow:auto}
.cr-over h2{margin:0 0 4px;font:900 34px/1 "Lilita One","Arial Black","Trebuchet MS",sans-serif;color:#fff;text-shadow:0 3px 0 #d81e1e}
.cr-over .sub{margin:0 0 14px;color:#e6f0ff;font-size:14px}
.cr-big{display:flex;align-items:flex-end;gap:12px;margin:0 0 12px}
.cr-big b{font:900 52px/1 "Lilita One","Arial Black","Trebuchet MS",sans-serif}
.cr-nb{display:inline-block;padding:5px 10px;border-radius:10px;background:#14874a;font:900 13px "Lilita One","Arial Black",sans-serif;box-shadow:0 3px 0 #0b4a28;animation:crp .9s ease-in-out infinite alternate}
@keyframes crp{to{transform:scale(1.08) rotate(-3deg)}}
.cr-lb{margin:14px 0 4px;background:rgba(255,255,255,.05);border-radius:14px;padding:10px 12px}
.cr-lb h3{margin:0 0 6px;font:800 13px "Trebuchet MS",sans-serif;text-transform:uppercase;letter-spacing:.08em;color:#cfe2ff}
.cr-lb table{width:100%;border-collapse:collapse;font-size:14px}
.cr-lb td{padding:4px 6px}.cr-lb td:first-child{width:34px;color:#cfe2ff}.cr-lb td:last-child{text-align:right;font-weight:800;color:#ffd23f}
.cr-lb tr.me td{background:rgba(255,210,63,.16)}.cr-lb tr.me td:first-child{border-radius:8px 0 0 8px}.cr-lb tr.me td:last-child{border-radius:0 8px 8px 0}
.cr-lb p{margin:4px 0;font-size:13px;color:#e6f0ff}
.cr-pause{left:50%;top:50%;transform:translate(-50%,-50%);width:min(340px,90vw);text-align:center}
.cr-pause h2{margin:0 0 16px;font:900 30px "Lilita One","Arial Black",sans-serif;color:#ffd23f}
.cr.shk{animation:crs .35s}.cr.shk2{animation:crs .6s}
@keyframes crs{20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,2px)}80%{transform:translate(3px,-2px)}}
@media (max-height:680px){.cr-title p{display:none}}
@media (max-width:640px){.cr-menu{left:3vw;right:3vw;width:auto;bottom:3vh;padding:16px}.cr-title{top:54px}.cr-title p{display:none}.cr-stats b{font-size:15px}.cr-keys{display:none}.cr.inmenu .cr-tl{top:52px;bottom:auto}}
`;
  document.head.appendChild(s);
}

export function buildDOM(mount, T) {
  const root = document.createElement('div'); root.className = 'cr'; mount.appendChild(root);
  const cols = ['#2e8b3a', '#ffffff', '#d81e1e'];
  root.innerHTML = `<canvas></canvas>
  <div class="cr-papel">${Array.from({ length: 45 }, (_, i) => `<i style="background:${cols[i % cols.length]}"></i>`).join('')}</div>
  <div class="cr-chase"></div>
  <div class="cr-hud" hidden>
    <div class="cr-score"><div><span class="x">×1</span><span class="s">0</span></div><div class="c"><i></i><span>0</span></div><div class="m">0 m</div><div class="b"></div></div>
    <div class="cr-pw"></div>
  </div>
  <div class="cr-tl"><button class="cr-ic" data-a="pause" title="${T('Pause (P)', 'Pausa (P)')}" hidden>⏸</button><button class="cr-ic" data-a="mute" title="${T('Sound (M)', 'Audio (M)')}">🔊</button><button class="cr-ic" data-a="quit" title="${T('Back to the games', 'Torna ai giochi')}">✕</button></div>
  <div class="cr-msg off"></div>
  <div class="cr-title"><h1>Corri,<b>Dueck!</b></h1><p>${T('Dueck grabbed the last cannolo off the trattoria counter and ran without paying. The waiter in the black vest wants it back. Run through the old town, the market, the piazza at night and the Tuscan hills, for as long as your legs last.', 'Dueck ha preso l\'ultimo cannolo dal banco della trattoria ed è scappato senza pagare. Il cameriere col gilet nero lo rivuole. Corri per il centro storico, il mercato, la piazza di notte e le colline toscane, finché le gambe reggono.')}</p></div>
  <div class="cr-panel cr-menu"></div>
  <div class="cr-panel cr-over" hidden></div>
  <div class="cr-panel cr-pause" hidden><h2>${T('Paused', 'In pausa')}</h2><button class="cr-go" data-a="resume">${T('Keep running', 'Continua')}</button><div class="cr-row"><button class="cr-btn" data-a="quit">${T('Back to the games', 'Torna ai giochi')}</button></div></div>`;
  const $ = s => root.querySelector(s);
  const hud = $('.cr-hud'), menu = $('.cr-menu'), over = $('.cr-over'), pause = $('.cr-pause'), title = $('.cr-title'), papel = $('.cr-papel'), msgEl = $('.cr-msg'), chase = $('.cr-chase');
  const sEl = $('.cr-score .s'), xEl = $('.cr-score .x'), cEl = $('.cr-score .c span'), mEl = $('.cr-score .m'), bEl = $('.cr-score .b'), pwEl = $('.cr-pw'), pauseBtn = $('[data-a=pause]'), muteBtn = $('[data-a=mute]');
  let shakeT = 0, shakeA = 0, lastPw = '';
  const U = {
    root, canvas: $('canvas'),
    onPlay: null, onQuit: null, onMute: null, onPause: null, onResume: null,
    hud(v) { hud.hidden = !v; pauseBtn.hidden = !v; if (!v) chase.style.opacity = 0; },
    hideAll() { root.classList.remove('inmenu'); menu.hidden = true; over.hidden = true; pause.hidden = true; title.hidden = true; papel.style.display = 'none'; },
    msg(s) { if (!s) { msgEl.classList.add('off'); return; } msgEl.textContent = s; msgEl.classList.remove('off'); },
    pause(v) { pause.hidden = !v; },
    mute(m) { muteBtn.textContent = m ? '🔇' : '🔊'; },
    shake(big) { shakeT = big ? 0.6 : 0.3; shakeA = big ? 0.5 : 0.25; root.classList.remove('shk', 'shk2'); void root.offsetWidth; root.classList.add(big ? 'shk2' : 'shk'); },
    shakeAmt() { if (shakeT <= 0) return 0; shakeT -= 1 / 60; return shakeA * Math.max(0, shakeT); },
    hudUpdate(R, T, ICON, DUR, best) {
      sEl.textContent = nf(R.score); cEl.textContent = nf(R.coins); mEl.textContent = nf(R.dist) + ' m';
      const two = R.pw.pizza > 0; xEl.textContent = '×' + R.mult * (two ? 2 : 1); xEl.classList.toggle('two', two);
      bEl.textContent = best > 0 ? (R.score > best ? T('New best!', 'Nuovo record!') : T('Best ', 'Record ') + nf(best)) : '';
      let h = ''; for (const k in R.pw) if (R.pw[k] > 0) h += `<div><span>${ICON[k]}</span><em><b style="width:${Math.round(R.pw[k] / DUR[k] * 100)}%"></b></em></div>`;
      if (h !== lastPw) { pwEl.innerHTML = h; lastPw = h; }
      chase.style.opacity = R._alert > 0 ? 1 : 0;
    },
    menu(d) {
      root.classList.add('inmenu'); title.hidden = false; papel.style.display = ''; menu.hidden = false; over.hidden = true; U.hud(false);
      menu.innerHTML = `<div class="cr-stats"><div><small>${T('Best', 'Record')}</small><b>${nf(d.best)}</b></div><div><small>${T('Farthest', 'Più lontano')}</small><b>${nf(d.far)} m</b></div><div><small>${T('Coins', 'Monete')}</small><b>${nf(d.coins)}</b></div><div><small>${T('Runs', 'Corse')}</small><b>${nf(d.runs)}</b></div></div>
        <button class="cr-go" data-a="play">${T('Via! · Run', 'Via! · Corri')}</button>
        <p class="cr-keys"><kbd>←</kbd><kbd>→</kbd> ${T('change lanes', 'cambia corsia')} · <kbd>↑</kbd> ${T('jump', 'salta')} · <kbd>↓</kbd> ${T('roll', 'rotola')} · <kbd>P</kbd> ${T('pause', 'pausa')}<br>${T('On a phone, swipe. Ramps take you onto the tram roofs. Bump into something twice and the waiter gets his cannolo back.', 'Sul telefono, scorri. Le rampe ti portano sui tetti dei tram. Sbatti due volte e il cameriere si riprende il cannolo.')}<br>☕ ${T('smash through everything', 'sfonda tutto')} · 🧲 ${T('coin magnet', 'calamita')} · 👟 ${T('super jump', 'super salto')} · 🍕 ${T('double score', 'punti doppi')}</p>`;
    },
    results(d) {
      U.hud(false); over.hidden = false; title.hidden = true;
      const head = d.caught ? T('Preso! The waiter caught you.', 'Preso! Il cameriere ti ha preso.') : T('Mamma mia! You crashed.', 'Mamma mia! Ti sei schiantato.');
      over.innerHTML = `<h2>${head}</h2><p class="sub">${T('You made it to', 'Sei arrivato a')} ${esc(d.biome)} · ${nf(d.dist)} m</p>
        <div class="cr-big"><b>${nf(d.score)}</b>${d.newBest ? `<span class="cr-nb">${T('NEW BEST!', 'NUOVO RECORD!')}</span>` : ''}</div>
        <div class="cr-stats"><div><small>${T('Coins', 'Monete')}</small><b>${nf(d.coins)}</b></div><div><small>${T('Distance', 'Distanza')}</small><b>${nf(d.dist)} m</b></div><div><small>${T('Best', 'Record')}</small><b>${nf(d.best)}</b></div><div><small>Duecks</small><b>+${esc(d.pay)}</b></div></div>
        <div class="cr-lb"><h3>${T('World leaderboard', 'Classifica mondiale')}</h3><div class="cr-lbb">${d.net ? `<p>${T('Loading…', 'Caricamento…')}</p>` : `<p>${T('Join the leaderboard (Leaderboard tab) to put your best on the world board.', 'Entra in classifica (scheda Classifica) per mettere il tuo record sulla classifica mondiale.')}</p>`}</div></div>
        <button class="cr-go" data-a="play">${T('Run again', 'Corri ancora')}</button>
        <div class="cr-row"><button class="cr-btn" data-a="quit">${T('Back to the games', 'Torna ai giochi')}</button></div>`;
    },
    board(b, score) {
      const el = over.querySelector('.cr-lbb'); if (!el) return;
      if (b.state === 'err') { el.innerHTML = `<p>${T('Couldn\'t reach the leaderboard right now.', 'Classifica non raggiungibile adesso.')}</p>`; return; }
      const me = b.me, med = ['🥇', '🥈', '🥉'];
      let h = b.rows.length ? `<table>${b.rows.map(r => `<tr class="${me && r.name === me.name ? 'me' : ''}"><td>${med[r.rank - 1] || r.rank}</td><td>${esc(r.name)}</td><td>${nf(r.v)}</td></tr>`).join('')}</table>` : `<p>${T('Nobody on the board yet. Be the first!', 'Ancora nessuno. Sii il primo!')}</p>`;
      if (me && me.rank && me.rank > b.rows.length) h += `<table><tr class="me"><td>${me.rank}</td><td>${esc(me.name)}</td><td>${nf(me.v)}</td></tr></table>`;
      if (!me || (me.v || 0) < score) h += `<p>${T('Your new best reaches the board when your game next saves to the server (within a minute or so).', 'Il tuo nuovo record arriva in classifica al prossimo salvataggio sul server (circa un minuto).')}</p>`;
      el.innerHTML = h;
    },
  };
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
    if (a === 'play' && U.onPlay) U.onPlay(); if (a === 'quit' && U.onQuit) U.onQuit(); if (a === 'mute' && U.onMute) U.onMute();
    if (a === 'pause' && U.onPause) U.onPause(); if (a === 'resume' && U.onResume) U.onResume();
  });
  return U;
}
