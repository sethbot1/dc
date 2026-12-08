// All the on-screen furniture for Dueck Drive: styles, HUD, menus. Menus are plain HTML with data-act buttons; main.js handles the clicks.
import { CARS, PAINTS, UPS, upMult } from './car.js';

const CSS = `
#drv{position:fixed;inset:0;z-index:2147483000;background:#05070d;color:#fff;font-family:"Segoe UI",system-ui,sans-serif;user-select:none;-webkit-user-select:none;overflow:hidden}
#drv canvas.main{position:absolute;inset:0;width:100%;height:100%;display:block}
#drv *{box-sizing:border-box}
#drv .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%);opacity:.35;transition:opacity .2s}
#drv .nitrofx{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(60,140,255,0) 45%,rgba(80,170,255,.38) 100%);opacity:0;transition:opacity .15s}
#drv .hud{position:absolute;inset:0;pointer-events:none}
#drv .hud.off{display:none}
#drv .speedo{position:absolute;right:22px;bottom:18px;width:300px;height:200px;filter:drop-shadow(0 2px 8px rgba(0,0,0,.6))}
#drv .mini{position:absolute;right:20px;top:18px;width:196px;height:196px;border-radius:50%;border:3px solid rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(0,0,0,.45),0 6px 24px rgba(0,0,0,.6);overflow:hidden;background:#0a1824}
#drv .mini canvas{width:100%;height:100%;display:block}
#drv .topl{position:absolute;left:20px;top:16px;display:flex;flex-direction:column;gap:8px}
#drv .chip{background:rgba(8,12,22,.66);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 14px;font-weight:700;font-size:15px;letter-spacing:.3px;min-width:150px}
#drv .chip small{display:block;font-size:11px;opacity:.65;font-weight:600;letter-spacing:1.2px;text-transform:uppercase}
#drv .chip b{font-size:26px;font-style:italic;font-weight:900;line-height:1.05}
#drv .chip .d{font-size:14px}
#drv .good{color:#6dffa0}#drv .bad{color:#ff7b7b}
#drv .center{position:absolute;left:0;right:0;top:20%;text-align:center;pointer-events:none}
#drv .big{font-size:96px;font-weight:900;font-style:italic;text-shadow:0 4px 24px rgba(0,0,0,.7);transform-origin:center;animation:drvpop .5s ease-out}
#drv .big.sm{font-size:44px}
#drv .sub{font-size:20px;font-weight:700;opacity:.92;text-shadow:0 2px 10px rgba(0,0,0,.8);margin-top:4px}
@keyframes drvpop{0%{transform:scale(1.8);opacity:0}30%{opacity:1}100%{transform:scale(1)}}
#drv .toasts{position:absolute;left:50%;transform:translateX(-50%);top:92px;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none}
#drv .tt{background:rgba(8,12,22,.78);border:1px solid rgba(255,255,255,.18);border-left:4px solid #ffcc33;border-radius:10px;padding:8px 16px;font-weight:700;font-size:15px;animation:drvin .25s ease-out;white-space:nowrap}
#drv .tt.gold{border-left-color:#ffd24a}#drv .tt.cyan{border-left-color:#5ae6ff}#drv .tt.red{border-left-color:#ff5a5a}
@keyframes drvin{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}
#drv .botl{position:absolute;left:20px;bottom:16px;font-size:12px;opacity:.78;line-height:1.7;text-shadow:0 1px 4px #000;transition:opacity 1s}
#drv .botl kbd{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-bottom-width:2px;border-radius:5px;padding:0 6px;font-family:inherit;font-weight:700;margin-right:4px}
#drv .top{position:absolute;left:50%;top:14px;transform:translateX(-50%);display:flex;gap:10px;pointer-events:none}
#drv .top .chip{min-width:0;padding:6px 14px}
#drv .menu{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:linear-gradient(180deg,rgba(4,8,16,.55),rgba(4,8,16,.8));backdrop-filter:blur(3px)}
#drv .menu.on{display:flex}
#drv .menu.clear{background:linear-gradient(90deg,rgba(4,8,16,.88) 0,rgba(4,8,16,.55) 38%,rgba(4,8,16,0) 70%);backdrop-filter:none;justify-content:flex-start}
#drv .panel{background:rgba(12,17,30,.88);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:22px 26px;max-width:min(1060px,94vw);max-height:92vh;overflow:auto;box-shadow:0 20px 70px rgba(0,0,0,.6)}
#drv h1{margin:0;font-size:60px;font-style:italic;font-weight:900;letter-spacing:1px;line-height:1;background:linear-gradient(180deg,#fff,#ffcc33 60%,#ff8a1f);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 14px rgba(0,0,0,.55))}
#drv h2{margin:0 0 4px;font-size:26px;font-style:italic;font-weight:900;letter-spacing:.5px}
#drv h3{margin:14px 0 6px;font-size:13px;letter-spacing:2px;text-transform:uppercase;opacity:.65}
#drv .tag{opacity:.7;font-size:13px;margin:6px 0 20px;letter-spacing:.5px}
#drv .btn{display:block;width:100%;text-align:left;border:0;cursor:pointer;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:12px 18px;font-size:18px;font-weight:800;font-style:italic;margin:0 0 9px;transition:all .12s;font-family:inherit}
#drv .btn:hover,#drv .btn:focus{background:#ffcc33;color:#111;transform:translateX(6px);outline:none}
#drv .btn.sm{display:inline-block;width:auto;font-size:14px;padding:8px 14px;margin:0 6px 6px 0;font-style:normal}
#drv .btn.sm:hover{transform:none}
#drv .btn.go{background:#ffcc33;color:#111}
#drv .btn.go:hover{background:#fff}
#drv .btn.off{opacity:.4;pointer-events:none}
#drv .btn.sel{border-color:#ffcc33;box-shadow:0 0 0 2px rgba(255,204,51,.4) inset}
#drv .home{padding:34px 40px;width:430px}
#drv .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
#drv .card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:14px 16px;position:relative;overflow:hidden}
#drv .card .t{font-weight:900;font-style:italic;font-size:19px}
#drv .card p{margin:4px 0 10px;font-size:13px;opacity:.78;line-height:1.4}
#drv .meta{display:flex;gap:12px;font-size:12px;opacity:.85;margin-bottom:8px;flex-wrap:wrap}
#drv .medal{display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:3px;vertical-align:-2px;border:2px solid rgba(255,255,255,.25)}
#drv .m1{background:#cd7f32}#drv .m2{background:#cfd6df}#drv .m3{background:#ffd24a}
#drv .bar{height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin:3px 0 7px}
#drv .bar i{display:block;height:100%;background:linear-gradient(90deg,#ffcc33,#ff8a1f)}
#drv .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#drv .sw{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;display:inline-block;margin:0 4px 4px 0}
#drv .sw.sel{border-color:#fff;box-shadow:0 0 0 2px #ffcc33}
#drv table{width:100%;border-collapse:collapse;font-size:15px}
#drv td,#drv th{padding:6px 10px;text-align:left;border-bottom:1px solid rgba(255,255,255,.08)}
#drv th{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:.6}
#drv tr.me td{background:rgba(255,204,51,.14);font-weight:800}
#drv tr.gh{cursor:pointer}#drv tr.gh:hover td{background:rgba(90,230,255,.14)}
#drv .x{position:absolute;right:14px;top:10px;font-size:26px;cursor:pointer;opacity:.7;background:none;border:0;color:#fff}
#drv label.opt{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:7px 0;font-size:15px;border-bottom:1px solid rgba(255,255,255,.07)}
#drv select,#drv input[type=range]{font-family:inherit;background:#1a2236;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:5px 8px}
#drv .load{position:absolute;inset:0;background:#05070d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;z-index:5}
#drv .load .lb{width:min(420px,70vw);height:8px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden}
#drv .load .lb i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffcc33,#ff8a1f);transition:width .15s}
#drv .tl{position:absolute;left:0;right:0;bottom:0;pointer-events:none}
#drv .fade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .35s}
#drv .bigmap{position:relative}
#drv .bigmap canvas{display:block;border-radius:12px;max-width:88vw;max-height:78vh;cursor:crosshair}
@media (max-width:900px){#drv .speedo{transform:scale(.7);transform-origin:right bottom}#drv .mini{width:130px;height:130px}#drv h1{font-size:40px}}
`;

export function injectCSS() { if (document.getElementById('drvcss')) return; const s = document.createElement('style'); s.id = 'drvcss'; s.textContent = CSS; document.head.appendChild(s); }

export function buildDOM(root) {
  root.innerHTML = `<canvas class="main"></canvas><div class="vig"></div><div class="nitrofx"></div>
  <div class="hud off"><div class="topl"></div><div class="top"></div><div class="mini"><canvas width="392" height="392"></canvas></div><canvas class="speedo" width="600" height="400"></canvas>
  <div class="center"></div><div class="toasts"></div><div class="botl"></div></div>
  <div class="menu"></div><div class="fade"></div><div class="load"><h1>DUECK DRIVE</h1><div class="lb"><i></i></div><div class="lt" style="opacity:.7;font-size:14px">Warming up the island…</div></div>`;
  const q = s => root.querySelector(s);
  return { canvas: q('canvas.main'), vig: q('.vig'), nfx: q('.nitrofx'), hud: q('.hud'), topl: q('.topl'), top: q('.top'), mini: q('.mini canvas'), speedo: q('.speedo'), center: q('.center'), toasts: q('.toasts'), botl: q('.botl'), menu: q('.menu'), fade: q('.fade'), load: q('.load'), lb: q('.load .lb i'), lt: q('.load .lt') };
}

// ----- formatting helpers -----
export const fmtT = (ms) => { if (ms == null || !isFinite(ms)) return '--:--.---'; ms = Math.max(0, Math.round(ms)); const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, t = ms % 1000; return m + ':' + String(s).padStart(2, '0') + '.' + String(t).padStart(3, '0'); };
export const fmtD = (ms) => (ms >= 0 ? '+' : '−') + (Math.abs(ms) / 1000).toFixed(2);
export const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const medalHTML = (n) => [1, 2, 3].map(i => `<span class="medal ${i <= n ? 'm' + i : ''}" style="${i <= n ? '' : 'opacity:.25'}"></span>`).join('');

// ----- the speedometer -----
export function drawSpeedo(cv, o) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
  const cx = W - 200, cy = H - 190, r = 170, a0 = Math.PI * 0.78, a1 = Math.PI * 2.22, rp = Math.min(1, o.rpm / 1.05);
  g.lineCap = 'round';
  g.lineWidth = 22; g.strokeStyle = 'rgba(8,12,22,.7)'; g.beginPath(); g.arc(cx, cy, r, a0, a1); g.stroke();
  const grd = g.createLinearGradient(cx - r, cy, cx + r, cy); grd.addColorStop(0, '#ffcc33'); grd.addColorStop(0.7, '#ff8a1f'); grd.addColorStop(1, '#ff3b3b');
  g.strokeStyle = o.boost ? '#5ae6ff' : grd; g.beginPath(); g.arc(cx, cy, r, a0, a0 + (a1 - a0) * rp); g.stroke();
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i <= 20; i++) { const a = a0 + (a1 - a0) * i / 20; g.beginPath(); g.moveTo(cx + Math.cos(a) * (r - 20), cy + Math.sin(a) * (r - 20)); g.lineTo(cx + Math.cos(a) * (r - (i % 5 ? 27 : 34)), cy + Math.sin(a) * (r - (i % 5 ? 27 : 34))); g.stroke(); }
  // nitro ring inside
  g.lineWidth = 10; g.strokeStyle = 'rgba(8,12,22,.7)'; g.beginPath(); g.arc(cx, cy, r - 50, a0, a1); g.stroke();
  g.strokeStyle = o.boost ? '#fff' : '#3aa0ff'; g.beginPath(); g.arc(cx, cy, r - 50, a0, a0 + (a1 - a0) * Math.max(0.001, o.nitro)); g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = 'italic 900 112px "Segoe UI",system-ui,sans-serif'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 12; g.fillText(Math.round(o.speed), cx, cy + 22);
  g.shadowBlur = 0; g.font = '700 26px "Segoe UI",system-ui,sans-serif'; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillText(o.unit, cx, cy + 56);
  g.font = 'italic 900 52px "Segoe UI",system-ui,sans-serif'; g.fillStyle = o.gear === 'R' ? '#ff7b7b' : '#ffcc33'; g.fillText(o.gear, cx, cy - 76);
  if (o.drift) { g.font = 'italic 900 34px "Segoe UI"'; g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText(o.drift, W - 20, 50); g.font = '700 16px "Segoe UI"'; g.fillStyle = '#ffcc33'; g.fillText('DRIFT', W - 20, 72); }
}

// ----- menu pages (return html) -----
export function homePage(d) {
  return `<div class="panel home"><h1>DUECK<br>DRIVE</h1><div class="tag">Open-world racing · Isola Dueck</div>
  <button class="btn go" data-act="roam">▶ Free Roam</button><button class="btn" data-act="events">🏁 Events &amp; Races</button><button class="btn" data-act="garage">🔧 Garage</button><button class="btn" data-act="progress">⭐ Progress &amp; Stats</button><button class="btn" data-act="settings">⚙ Settings</button><button class="btn" data-act="quit">⮌ Back to the Games Room</button>
  <div style="font-size:12px;opacity:.6;margin-top:10px">${esc(d.line)}</div></div>`;
}
export function eventsPage(list, cfg) {
  const cards = list.map(e => `<div class="card"><div class="t">${esc(e.name)}</div><div class="meta"><span>${e.km.toFixed(1)} km${e.laps > 1 ? ' · ' + e.laps + ' laps' : ''}</span><span>${e.type === 'circuit' ? 'Circuit' : 'Sprint'}</span><span>${medalHTML(e.medal)}</span><span>Best ${fmtT(e.best)}</span></div><p>${esc(e.blurb)}</p>
    <div class="row"><button class="btn sm go" data-act="race" data-id="${e.id}">🏁 Race ${cfg.diffName}</button><button class="btn sm" data-act="tt" data-id="${e.id}">⏱ Time Trial</button><button class="btn sm" data-act="travel" data-id="${e.id}">📍 Go to start</button></div></div>`).join('');
  return `<div class="panel" style="width:1000px"><button class="x" data-act="back">✕</button><h2>Events</h2><div class="tag">Pick a race against the bots, or chase the clock in a time trial with ghosts from you and the world.</div>
  <div class="row" style="margin-bottom:12px"><span style="opacity:.7;font-size:13px;letter-spacing:1px">BOT DIFFICULTY</span>${cfg.diffs.map(d => `<button class="btn sm ${d.id === cfg.diff ? 'sel' : ''}" data-act="diff" data-id="${d.id}">${d.name}</button>`).join('')}<span style="margin-left:auto;font-size:13px;opacity:.8">Your car: <b>${esc(cfg.carName)}</b></span></div>
  <div class="grid">${cards}</div></div>`;
}
export function ttPage(e, board, cfg) {
  const rows = (board.rows || []).map((r, i) => `<tr class="gh ${r.me ? 'me' : ''}" data-act="ghost" data-pid="${r.pid}"><td>${i + 1}</td><td>${esc(r.name)}</td><td>${esc(r.car)}</td><td>${fmtT(r.ms)}</td><td style="opacity:.6">👻 race</td></tr>`).join('');
  return `<div class="panel" style="width:780px"><button class="x" data-act="events">✕</button><h2>${esc(e.name)} — Time Trial</h2>
  <div class="tag">Medals: <span class="medal m3"></span>${fmtT(e.par.gold)} &nbsp; <span class="medal m2"></span>${fmtT(e.par.silver)} &nbsp; <span class="medal m1"></span>${fmtT(e.par.bronze)}</div>
  <h3>Ghost to race</h3><div class="row"><button class="btn sm ${cfg.ghost === 'none' ? 'sel' : ''}" data-act="ghostsel" data-id="none">No ghost</button><button class="btn sm ${cfg.ghost === 'mine' ? 'sel' : ''} ${e.hasLocal ? '' : 'off'}" data-act="ghostsel" data-id="mine">My best (${fmtT(e.best)})</button><button class="btn sm ${cfg.ghost === 'world' ? 'sel' : ''} ${board.rows && board.rows.length ? '' : 'off'}" data-act="ghostsel" data-id="world">World #1 ${board.rows && board.rows[0] ? '(' + fmtT(board.rows[0].ms) + ')' : ''}</button></div>
  <h3>World leaderboard ${board.state === 'load' ? '· loading…' : board.state === 'off' ? '· sign in to the online games to see it' : board.state === 'err' ? '· couldn\'t reach the server' : ''}</h3>
  <table><tr><th>#</th><th>Driver</th><th>Car</th><th>Time</th><th></th></tr>${rows || '<tr><td colspan="5" style="opacity:.6">No times yet — set the first one!</td></tr>'}</table>
  <div style="margin-top:16px" class="row"><button class="btn go sm" data-act="ttgo" data-id="${e.id}">▶ Start time trial</button><button class="btn sm" data-act="events">Back</button></div></div>`;
}
export function garagePage(g) {
  const cars = CARS.map((c, i) => {
    const own = g.owned[c.id], sel = g.car === c.id, bar = (v, mx) => `<div class="bar"><i style="width:${Math.round(100 * v / mx)}%"></i></div>`;
    return `<div class="card" style="${sel ? 'border-color:#ffcc33' : ''}"><div class="t">${esc(c.name)} <span style="font-size:12px;opacity:.6;font-weight:600">${esc(c.kind)}</span></div>
      <div style="font-size:11px;letter-spacing:1px;opacity:.6;margin-top:6px">SPEED</div>${bar(c.speed, 80)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">ACCEL</div>${bar(c.acc, 32)}<div style="font-size:11px;letter-spacing:1px;opacity:.6">GRIP</div>${bar(c.grip, 1.3)}
      ${own ? (sel ? '<button class="btn sm sel">✔ Driving</button>' : `<button class="btn sm go" data-act="drive" data-id="${c.id}">Drive</button>`) : `<button class="btn sm ${g.money >= g.prices[i] ? 'go' : 'off'}" data-act="buy" data-id="${c.id}">Buy · ${g.fmt(g.prices[i])}</button>`}</div>`;
  }).join('');
  const cur = CARS.find(c => c.id === g.car), lv = g.lv;
  const ups = UPS.map((u, k) => `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div><b>${u.name}</b> <span style="opacity:.6;font-size:12px">${u.desc}</span><br>${[0, 1, 2].map(i => `<span class="medal ${i < lv[k] ? 'm3' : ''}" style="${i < lv[k] ? '' : 'opacity:.25'}"></span>`).join('')}</div>${lv[k] >= 3 ? '<span style="opacity:.6">MAX</span>' : `<button class="btn sm ${g.money >= g.upPrice[k] ? 'go' : 'off'}" data-act="upgrade" data-id="${k}">${g.fmt(g.upPrice[k])}</button>`}</div>`).join('');
  const paints = PAINTS.map(c => `<span class="sw ${g.color === c ? 'sel' : ''}" style="background:${c}" data-act="paint" data-id="${c}"></span>`).join('');
  return `<div class="panel" style="width:1060px"><button class="x" data-act="back">✕</button><h2>Garage</h2><div class="tag">Cash: <b>${g.fmt(g.money)}</b> · Earn it racing, drifting, jumping and finding things.</div>
  <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">${cars}</div>
  <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px"><div class="card"><h3 style="margin-top:0">Upgrades · ${esc(cur.name)}</h3>${ups}</div><div class="card"><h3 style="margin-top:0">Paint</h3>${paints}<div style="font-size:12px;opacity:.6;margin-top:8px">Paint is free. Your car is shown behind this menu.</div></div></div></div>`;
}
export function settingsPage(s, st) {
  const sel = (k, opts) => `<select data-set="${k}">${opts.map(([v, n]) => `<option value="${v}" ${String(s[k]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
  return `<div class="panel" style="width:560px"><button class="x" data-act="back">✕</button><h2>Settings</h2>
  <label class="opt">Graphics quality ${sel('q', [['auto', 'Auto'], ['low', 'Low'], ['med', 'Medium'], ['high', 'High']])}</label>
  <label class="opt">Time of day ${sel('tod', [['auto', 'Cycle'], ['6.5', 'Sunrise'], ['12', 'Midday'], ['17.5', 'Golden hour'], ['21.5', 'Night']])}</label>
  <label class="opt">Weather ${sel('weather', [['auto', 'Changing'], ['0', 'Always clear'], ['1', 'Always raining']])}</label>
  <label class="opt">Speed units ${sel('units', [['kmh', 'km/h'], ['mph', 'mph']])}</label>
  <label class="opt">Camera shake ${sel('shake', [['1', 'On'], ['0', 'Off']])}</label>
  <label class="opt">Steering assist ${sel('assist', [['1', 'On (smoother)'], ['0', 'Off']])}</label>
  <label class="opt">Music volume <input type="range" min="0" max="1" step="0.05" value="${s.music}" data-set="music"></label>
  <label class="opt">Effects volume <input type="range" min="0" max="1" step="0.05" value="${s.sfx}" data-set="sfx"></label>
  <label class="opt">Radio station ${sel('station', [['-1', 'Off'], ['0', 'Radio Dueck FM'], ['1', 'Costa Chill'], ['2', 'Nitro Night 99']])}</label>
  <div style="margin-top:14px;font-size:12px;opacity:.7;line-height:1.7"><b>Controls</b><br><kbd>W</kbd><kbd>↑</kbd> gas · <kbd>S</kbd><kbd>↓</kbd> brake/reverse · <kbd>A</kbd><kbd>D</kbd> steer · <kbd>Space</kbd> handbrake · <kbd>Shift</kbd> nitro · <kbd>R</kbd> reset car · <kbd>C</kbd> camera · <kbd>M</kbd> map · <kbd>H</kbd> hide HUD · <kbd>P</kbd> photo mode · <kbd>N</kbd> radio · <kbd>Esc</kbd> pause<br>Gamepads work too.</div>
  <div class="row" style="margin-top:14px"><button class="btn sm go" data-act="back">Done</button></div></div>`;
}
export function pausePage(inEvent) {
  return `<div class="panel home"><h2>Paused</h2><div class="tag"> </div><button class="btn go" data-act="resume">▶ Resume</button>${inEvent ? '<button class="btn" data-act="restart">↺ Restart event</button><button class="btn" data-act="abandon">✕ Abandon event</button>' : '<button class="btn" data-act="events">🏁 Events</button><button class="btn" data-act="garage">🔧 Garage</button>'}<button class="btn" data-act="map">🗺 Map</button><button class="btn" data-act="settings">⚙ Settings</button><button class="btn" data-act="quit">⮌ Back to the Games Room</button></div>`;
}
export function resultsPage(r) {
  const rows = r.rows ? r.rows.map((x, i) => `<tr class="${x.me ? 'me' : ''}"><td>${i + 1}</td><td>${esc(x.name)}</td><td>${x.ms == null ? 'DNF' : fmtT(x.ms)}</td></tr>`).join('') : '';
  return `<div class="panel" style="width:640px"><h2>${esc(r.title)}</h2><div class="tag">${esc(r.sub)}</div>
  <div style="font-size:54px;font-weight:900;font-style:italic;line-height:1.05">${r.big}</div><div style="font-size:15px;margin:6px 0 12px;opacity:.9">${r.lines.map(esc).join('<br>')}</div>
  ${rows ? `<table><tr><th>#</th><th>Driver</th><th>Time</th></tr>${rows}</table>` : ''}
  <div class="row" style="margin-top:16px"><button class="btn go sm" data-act="retry">↺ Again</button>${r.next ? `<button class="btn sm" data-act="${r.next}">Next</button>` : ''}<button class="btn sm" data-act="events">Events</button><button class="btn sm" data-act="roam">Free roam</button></div></div>`;
}
export function progressPage(p) {
  return `<div class="panel" style="width:720px"><button class="x" data-act="back">✕</button><h2>Progress</h2><div class="tag">${p.total} of ${p.max} things done</div><div class="grid" style="grid-template-columns:1fr 1fr">${p.items.map(i => `<div class="card"><div class="t" style="font-size:16px">${esc(i.name)}</div><div class="bar"><i style="width:${Math.round(100 * i.n / i.of)}%"></i></div><div style="font-size:13px;opacity:.8">${i.n} / ${i.of}${i.note ? ' · ' + esc(i.note) : ''}</div></div>`).join('')}</div></div>`;
}
