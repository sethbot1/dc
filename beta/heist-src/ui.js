// The screens over the 3D view: loading, the title menu, the HUD (crosshair, ammo, health, objective, markers), pause and results.
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function injectCSS() {
  if (!document.getElementById('gh-font')) { const l = document.createElement('link'); l.id = 'gh-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Abril+Fatface&family=DM+Sans:wght@400;500;700;800&display=swap'; document.head.appendChild(l); }
  if (document.getElementById('gh-css')) return;
  const s = document.createElement('style'); s.id = 'gh-css';
  s.textContent = `
.gh{position:absolute;inset:0;overflow:hidden;background:#0d0f12;color:#fff;font-family:"DM Sans",system-ui,sans-serif;user-select:none;-webkit-user-select:none}
.gh canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.gh.play{cursor:none}
.gh button{font-family:inherit;cursor:pointer}
.gh [hidden]{display:none!important}
.gh-d{font-family:"Abril Fatface",Georgia,serif;letter-spacing:.02em}
.gh-load{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle at 50% 40%,#2a2414,#0b0b0d 70%)}
.gh-load b{font:34px "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 0 24px rgba(255,197,46,.4)}
.gh-load i{display:block;width:240px;height:4px;border-radius:2px;background:#ffffff1a;overflow:hidden}.gh-load i:after{content:"";display:block;height:100%;width:40%;background:#ffc52e;animation:ghl 1s ease-in-out infinite}
@keyframes ghl{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
.gh-title{position:absolute;left:5vw;top:7vh;z-index:5;pointer-events:none}
.gh-title h1{margin:0;font:clamp(44px,7.4vw,96px)/.88 "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 3px 0 #7a5200,0 10px 30px rgba(0,0,0,.6);letter-spacing:.01em}
.gh-title h1 small{display:block;font-size:.42em;color:#fff;letter-spacing:.35em;text-shadow:0 2px 0 #000a,0 8px 20px #0009;margin-bottom:6px}
.gh-title p{margin:16px 0 0;max-width:min(470px,88vw);font-size:17px;line-height:1.4;font-weight:500;text-shadow:0 2px 8px #000}
.gh-panel{position:absolute;z-index:6;background:linear-gradient(180deg,rgba(18,20,24,.9),rgba(10,11,14,.92));border:1px solid rgba(255,255,255,.1);border-left:3px solid #ffc52e;box-shadow:0 20px 60px rgba(0,0,0,.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:22px}
.gh-menu{left:5vw;bottom:6vh;width:min(440px,90vw)}
.gh-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}
.gh-stats div{background:rgba(255,255,255,.05);padding:8px 6px;text-align:center;border-top:2px solid rgba(255,197,46,.35)}
.gh-stats small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#a9a9a9}
.gh-stats b{font:20px "DM Sans",sans-serif;font-weight:800;color:#ffc52e}
.gh-go{width:100%;border:0;padding:15px;font:26px "DM Sans",sans-serif;font-weight:800;letter-spacing:.06em;color:#1a1200;background:linear-gradient(#ffd75a,#f0a800);clip-path:polygon(0 0,100% 0,100% 70%,96% 100%,0 100%);transition:filter .15s}
.gh-go:hover{filter:brightness(1.1)}
.gh-row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.gh-btn{flex:1;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#eee;padding:10px 12px;font:700 15px "DM Sans",sans-serif;letter-spacing:.06em;text-transform:uppercase}
.gh-btn:hover{background:rgba(255,255,255,.14)}
.gh-btn.on{border-color:#ffc52e;color:#ffc52e}
.gh-set{display:flex;align-items:center;gap:10px;margin-top:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;color:#bbb}
.gh-set input{flex:1;accent-color:#ffc52e}
.gh-keys{margin-top:14px;font-size:14px;line-height:1.75;color:#c9c9c9}
.gh-keys kbd{display:inline-block;min-width:18px;text-align:center;padding:0 6px;margin-right:2px;border:1px solid #fff4;border-bottom-width:2px;border-radius:4px;font:700 12px "DM Sans",sans-serif;color:#fff;background:#ffffff12}
.gh-hud{position:absolute;inset:0;z-index:3;pointer-events:none}
.gh-ch{position:absolute;left:50%;top:50%;width:0;height:0}
.gh-ch i{position:absolute;background:#fff;box-shadow:0 0 2px #000,0 0 1px #000}
.gh-ch i:nth-child(1),.gh-ch i:nth-child(2){width:2px;height:9px;left:-1px}
.gh-ch i:nth-child(3),.gh-ch i:nth-child(4){height:2px;width:9px;top:-1px}
.gh-ch b{position:absolute;left:-1.5px;top:-1.5px;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 2px #000}
.gh-hm{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;opacity:0;transition:opacity .15s}
.gh-hm:before,.gh-hm:after{content:"";position:absolute;left:12px;top:0;width:2px;height:26px;background:linear-gradient(#fff 0 35%,transparent 35% 65%,#fff 65%);transform:rotate(45deg)}
.gh-hm:after{transform:rotate(-45deg)}
.gh-hm.k:before,.gh-hm.k:after{background:linear-gradient(#ff3030 0 35%,transparent 35% 65%,#ff3030 65%)}
.gh-obj{position:absolute;left:24px;top:22px;max-width:380px;padding:10px 14px 10px 16px;border-left:3px solid #ffc52e;background:linear-gradient(90deg,rgba(0,0,0,.55),transparent)}
.gh-obj small{display:block;font:700 12px "DM Sans",sans-serif;letter-spacing:.22em;color:#ffc52e}
.gh-obj span{font:700 19px/1.25 "DM Sans",sans-serif;text-shadow:0 1px 3px #000}
.gh-obj em{display:block;font-style:normal;font-size:14px;color:#ddd;font-weight:500;margin-top:2px}
.gh-top{position:absolute;left:50%;top:16px;transform:translateX(-50%);text-align:center}
.gh-time{font:24px "DM Sans",sans-serif;font-weight:800;text-shadow:0 2px 6px #000}
.gh-alarm{margin-top:6px;padding:4px 16px;font:18px "DM Sans",sans-serif;font-weight:800;letter-spacing:.12em;color:#fff;background:#c4141480;border:1px solid #ff5050;animation:gha .8s steps(2) infinite}
@keyframes gha{50%{background:#ff1a1acc}}
.gh-ammo{position:absolute;right:30px;bottom:26px;text-align:right}
.gh-ammo .n{font:52px/1 "DM Sans",sans-serif;font-weight:800;text-shadow:0 2px 8px #000}.gh-ammo .n small{font-size:.45em;color:#bbb;margin-left:6px}
.gh-ammo .w{font:700 15px "DM Sans",sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ddd}
.gh-ammo .r{font:700 16px "DM Sans",sans-serif;color:#ffc52e;letter-spacing:.12em;height:20px}
.gh-ammo .n.low{color:#ff5a4a}
.gh-hp{position:absolute;left:28px;bottom:30px;width:260px}
.gh-hp small{font:700 12px "DM Sans",sans-serif;letter-spacing:.22em;color:#ddd}
.gh-hp i{display:block;height:8px;margin-top:4px;background:rgba(255,255,255,.15);clip-path:polygon(0 0,100% 0,97% 100%,0 100%)}
.gh-hp i b{display:block;height:100%;background:linear-gradient(90deg,#e8e8e8,#fff);transition:width .15s}
.gh-hp i b.low{background:linear-gradient(90deg,#c41414,#ff5a4a)}
.gh-carry{margin-top:10px;display:inline-flex;align-items:center;gap:8px;padding:4px 10px;font:16px "DM Sans",sans-serif;font-weight:800;color:#ffc52e;background:rgba(0,0,0,.5);border:1px solid #ffc52e80}
.gh-prompt{position:absolute;left:50%;top:62%;transform:translateX(-50%);text-align:center;font:700 19px "DM Sans",sans-serif;text-shadow:0 1px 4px #000}
.gh-prompt kbd{display:inline-block;padding:0 8px;margin-right:6px;border:1px solid #fff;border-radius:4px;background:#0008;font:700 16px "DM Sans",sans-serif}
.gh-prompt i{display:block;width:220px;height:5px;margin:8px auto 0;background:#fff3}.gh-prompt i b{display:block;height:100%;width:0;background:#ffc52e}
.gh-feed{position:absolute;left:50%;top:58%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px}
.gh-feed div{font:20px "DM Sans",sans-serif;font-weight:800;color:#fff;text-shadow:0 2px 4px #000;animation:ghf 1.4s forwards}
.gh-feed div.h{color:#ffc52e}
@keyframes ghf{0%{transform:scale(1.4);opacity:0}12%{transform:scale(1);opacity:1}75%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
.gh-vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(160,0,0,.75) 100%);opacity:0}
.gh-flash{position:absolute;inset:0;background:#ff0000;opacity:0}
.gh-dirs,.gh-dets{position:absolute;left:50%;top:50%;width:0;height:0}
.gh-dirs i{position:absolute;left:-70px;top:-150px;width:140px;height:40px;border-top:5px solid rgba(255,40,40,.95);border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:70px 150px;filter:drop-shadow(0 0 6px #f00)}
.gh-dets i{position:absolute;left:-22px;top:-120px;width:44px;height:14px;border-top:4px solid #fff;border-radius:50% 50% 0 0/100% 100% 0 0;transform-origin:22px 120px;filter:drop-shadow(0 0 3px #000)}
.gh-wp{position:absolute;left:0;top:0;transform:translate(-50%,-50%);text-align:center;font:700 14px "DM Sans",sans-serif;color:#ffc52e;text-shadow:0 1px 3px #000;white-space:nowrap}
.gh-wp:before{content:"";display:block;width:16px;height:16px;margin:0 auto 2px;border:2px solid #ffc52e;transform:rotate(45deg);box-shadow:0 0 8px #ffc52e80;background:#ffc52e30}
.gh-msg{position:absolute;left:0;right:0;top:28%;text-align:center;pointer-events:none}
.gh-msg b{display:block;font:clamp(28px,4.4vw,54px) "DM Sans",sans-serif;font-weight:800;color:#ffc52e;text-shadow:0 3px 0 #6a4600,0 10px 30px #000}
.gh-msg span{font:700 20px "DM Sans",sans-serif;text-shadow:0 2px 6px #000}
.gh-msg.show{animation:ghm 3.4s forwards}
@keyframes ghm{0%{opacity:0;transform:scale(1.15)}8%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.gh-pause{left:50%;top:50%;transform:translate(-50%,-50%);width:min(380px,90vw);text-align:center}
.gh-pause h2,.gh-over h2{margin:0 0 14px;font:38px "DM Sans",sans-serif;font-weight:800;color:#ffc52e}
.gh-over{left:50%;top:50%;transform:translate(-50%,-50%);width:min(520px,92vw);text-align:center}
.gh-over h2.bad{color:#ff5a4a}
.gh-over .sub{margin:-6px 0 16px;color:#ccc;font-size:17px}
.gh-over .gh-stats{grid-template-columns:repeat(3,1fr)}
.gh-pay{margin:4px 0 16px;font:22px "DM Sans",sans-serif;font-weight:800;color:#9cff7a}
.gh-x{position:absolute;right:14px;top:12px;z-index:9;width:40px;height:40px;border:1px solid #fff3;background:#0007;color:#fff;font-size:20px}
.gh-x:hover{background:#c41414}
.gh-lock{position:absolute;left:50%;bottom:14%;transform:translateX(-50%);z-index:7;padding:10px 18px;background:#000b;border:1px solid #ffc52e;font:700 18px "DM Sans",sans-serif;letter-spacing:.06em}

/* ---- Call of Dueck look ---- */
.gh-load b{font:400 40px "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10}.gh-load b i{font-style:normal;color:#ffcf3a}
.gh-title{left:50%;top:6vh;transform:translateX(-50%);text-align:center}
.gh-title h1{font:400 clamp(44px,6.4vw,78px)/1 "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10,0 10px 30px rgba(0,0,0,.6)}
.gh-title h1 i{font-style:normal;color:#ffcf3a}
.gh-title h1 small{font:800 13px "DM Sans",sans-serif;color:#ffcf3a;letter-spacing:.2em;text-transform:uppercase;margin:12px 0 0;text-shadow:0 2px 6px #000;order:2}
.gh-title p{margin:12px auto 0;color:#e8e0d0;font-size:15px}
.gh-panel{border:0;border-radius:18px;background:linear-gradient(180deg,rgba(38,34,30,.96),rgba(24,22,20,.97));box-shadow:0 0 0 1px rgba(255,220,140,.18),0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06);padding:22px 24px}
.gh-menu{left:50%;top:auto;bottom:5vh;transform:translateX(-50%);width:min(520px,92vw)}
.gh-stats div{border:0;border-radius:10px;background:rgba(255,255,255,.07)}
.gh-stats small{color:#b8ad98;letter-spacing:.06em}
.gh-stats b{font:800 20px "DM Sans",sans-serif;color:#ffcf3a}
.gh-go{border-radius:12px;clip-path:none;padding:15px;font:700 17px "DM Sans",sans-serif;letter-spacing:0;color:#fff;background:linear-gradient(180deg,#3fae5a,#2a8a44);box-shadow:inset 0 -4px 0 rgba(0,0,0,.25),0 6px 20px rgba(60,180,90,.3)}
.gh-btn{border:0;border-radius:12px;background:rgba(255,255,255,.08);box-shadow:inset 0 -3px 0 rgba(0,0,0,.3);font:700 14px "DM Sans",sans-serif;text-transform:none;letter-spacing:0;color:#fff}
.gh-btn.on{background:linear-gradient(180deg,#d88a2a,#a8601a);color:#fff}
.gh-set{font:700 13px "DM Sans",sans-serif;text-transform:none;letter-spacing:0;color:#d8cfbd}.gh-set input{accent-color:#ffcf3a}
.gh-keys{font-size:12.5px;color:#d8cfbd;text-align:center}
.gh-keys kbd{font:600 11px "DM Sans",sans-serif;background:#eee8da;color:#2a1a12;border:0;border-radius:4px;box-shadow:inset 0 -1px 0 rgba(0,0,0,.2)}
.gh-pause h2,.gh-over h2{font:400 46px/1 "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10}
.gh-over h2 i,.gh-pause h2 i{font-style:normal;color:#ffcf3a}.gh-over h2.bad{color:#fff}.gh-over h2.bad i{color:#ff5a4a}
.gh-over .sub{color:#d8cfbd}
.gh-pay{font:700 18px "DM Sans",sans-serif;color:#9ff0a0}
.gh-x{border-radius:10px}
/* HUD */
.gh-obj{left:18px;top:12px;padding:0;border:0;background:none}
.gh-obj small{font:800 13px "DM Sans",sans-serif;letter-spacing:0;color:#ffcf3a;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-obj span{font:700 15px/1.4 "DM Sans",sans-serif;text-shadow:1px 1px 0 rgba(0,0,0,.55)}.gh-obj span:before{content:"◆ "}
.gh-obj em{font-size:13px;color:#d8cfbd;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-time{font:700 16px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-alarm{font:800 13px "DM Sans",sans-serif;border-radius:8px}
.gh-ammo{right:18px;bottom:16px;width:212px;height:70px;padding:8px 14px 0 0;box-sizing:border-box;background:rgba(0,0,0,.4)}
.gh-ammo .n{font:800 30px/1 "DM Sans",sans-serif;text-shadow:1px 1px 0 rgba(0,0,0,.55)}.gh-ammo .n small{font:500 15px "DM Sans",sans-serif;color:#d8cfbd;margin-left:6px}.gh-ammo .n small:before{content:"/ "}
.gh-ammo .w{margin-top:6px;font:700 13px "DM Sans",sans-serif;letter-spacing:0;text-transform:none;color:#ffcf3a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gh-ammo .r{position:fixed;left:50%;top:calc(50% + 46px);transform:translateX(-50%);height:auto;font:700 14px "DM Sans",sans-serif;letter-spacing:0;color:#ffe9a0;text-shadow:1px 1px 0 rgba(0,0,0,.6)}
.gh-hp{left:18px;bottom:20px;width:180px}
.gh-hp small{display:none}
.gh-hp i{height:14px;padding:2px;box-sizing:border-box;background:rgba(0,0,0,.4);clip-path:none}
.gh-hp i b{background:#e8e0d0}.gh-hp i b.low{background:#ff5a4a}
.gh-carry{position:absolute;left:0;bottom:24px;margin:0;border:0;border-radius:8px;font:800 13px "DM Sans",sans-serif;color:#2a1a00;background:#ffcf3a;white-space:nowrap}
.gh canvas.gh-mm{position:absolute;inset:auto;left:18px;bottom:44px;width:170px;height:170px;outline:1px solid rgba(255,255,255,.3)}
.gh-score{position:absolute;right:18px;bottom:96px;font:700 12px "DM Sans",sans-serif;color:#d8cfbd;text-shadow:1px 1px 0 rgba(0,0,0,.55)}
.gh-feed{left:auto;right:18px;top:14px;transform:none;align-items:flex-end;gap:3px}
.gh-feed div{font:700 13px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 rgba(0,0,0,.55);animation:ghk 3s forwards}
.gh-feed div.h{color:#ffcf3a}
@keyframes ghk{0%{opacity:0;transform:translateX(10px)}6%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0}}
.gh-ch b{display:none}.gh-ch i{background:rgba(255,255,255,.9);box-shadow:none}
.gh-hm.h:before,.gh-hm.h:after{background:linear-gradient(#ffd84a 0 35%,transparent 35% 65%,#ffd84a 65%)}
.gh-msg b{font:400 clamp(30px,4.4vw,52px) "Abril Fatface",Georgia,serif;color:#fff;text-shadow:0 3px 0 #7a3a10,0 10px 30px #000}
.gh-msg span{font:700 17px "DM Sans",sans-serif;color:#ffcf3a}
.gh-prompt{font:700 16px "DM Sans",sans-serif;color:#ffe9a0;text-shadow:1px 1px 0 rgba(0,0,0,.6)}.gh-prompt kbd{color:#fff}
.gh-wp{font:700 12px "DM Sans",sans-serif;color:#ffe9a0}.gh-wp:before{width:12px;height:12px;border:0;background:#ffd84a;box-shadow:none}
.gh-vig{background:radial-gradient(ellipse at center,transparent 30%,rgba(120,0,0,.85) 100%)}
.gh-dirs i{border-top:0;border-radius:0;width:0;height:0;left:-28px;top:-140px;border-left:28px solid transparent;border-right:28px solid transparent;border-bottom:22px solid rgba(255,40,30,.8);transform-origin:28px 140px;filter:none}
.gh-lock{border-radius:12px;border:0;font:700 16px "DM Sans",sans-serif;box-shadow:0 0 0 1px rgba(255,220,140,.25)}

/* tactical gear */
.gh-gear{position:absolute;right:18px;bottom:118px;display:flex;gap:6px}
.gh-gear div{position:relative;width:50px;height:54px;border-radius:8px;background:rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 11px "DM Sans",sans-serif;color:#fff}
.gh-gear div svg{width:24px;height:24px}
.gh-gear div kbd{position:absolute;left:4px;top:3px;font:800 10px "DM Sans",sans-serif;color:#ffcf3a;background:none;border:0;padding:0}
.gh-gear div b{position:absolute;right:5px;top:3px;font:800 12px "DM Sans",sans-serif}
.gh-gear div.none{opacity:.35}.gh-gear div.on{outline:2px solid #ffcf3a}
.gh-white{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}
.gh-marks{position:absolute;inset:0;pointer-events:none}
.gh-marks i{position:absolute;width:0;height:0;border-left:9px solid transparent;border-right:9px solid transparent;border-top:13px solid #ff3a2a;margin:-13px 0 0 -9px;filter:drop-shadow(0 0 3px #000)}
.gh-marks i.c{border-top-color:#ffb02a}
.gh-marks u{position:absolute;margin:0 0 0 -20px;width:40px;text-align:center;font:700 11px "DM Sans",sans-serif;color:#fff;text-decoration:none;text-shadow:1px 1px 0 #000}
.gh-drone{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.7) 100%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
.gh-drone .dl{position:absolute;left:50%;top:58px;transform:translateX(-50%);font:800 16px "DM Sans",sans-serif;color:#ff4a3a;letter-spacing:.1em;animation:ghblink 1s steps(2) infinite}
.gh-drone .db{position:absolute;right:26px;top:24px;width:70px;height:14px;border:2px solid #fff;border-radius:3px}.gh-drone .db i{display:block;height:100%;background:#7ef07a}
.gh-drone .dr{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;border:2px solid rgba(255,255,255,.7);border-radius:50%}
.gh-drone .dh{position:absolute;left:50%;bottom:110px;transform:translateX(-50%);font:600 14px "DM Sans",sans-serif;color:#fff;text-shadow:1px 1px 0 #000;white-space:nowrap}
.gh-drone .dh kbd,.gh-gear kbd{font-family:"DM Sans",sans-serif}
@keyframes ghblink{50%{opacity:.3}}
.gh.drone .gh-ch,.gh.drone .gh-ammo,.gh.drone .gh-hp,.gh.drone .gh-gear{display:none}
`;
  document.head.appendChild(s);
}

export function buildDOM(mount, T) {
  const root = document.createElement('div'); root.className = 'gh'; mount.appendChild(root);
  root.innerHTML = `<canvas></canvas>
  <div class="gh-hud" hidden>
    <div class="gh-marks"></div><div class="gh-vig"></div><div class="gh-flash"></div><div class="gh-white"></div>
    <div class="gh-drone" hidden><div class="dl">● ${T('DRONE CAM', 'DRONE')}</div><div class="db"><i></i></div><div class="dr"></div><div class="dh">${T('<kbd>WASD</kbd> drive · <kbd>Space</kbd> hop · <kbd>click</kbd> ping guard · <kbd>X</kbd> back', '<kbd>WASD</kbd> guida · <kbd>Spazio</kbd> salta · <kbd>click</kbd> segnala · <kbd>X</kbd> esci')}</div></div>
    <div class="gh-dirs"></div><div class="gh-dets"></div><div class="gh-wps"></div>
    <div class="gh-ch"><i></i><i></i><i></i><i></i><b></b></div><div class="gh-hm"></div>
    <div class="gh-obj"><small>${T('GOLDEN DUECK HEIST', 'IL COLPO DEL DUECK')}</small><span></span><em></em></div>
    <div class="gh-top"><div class="gh-time">0:00</div><div class="gh-alarm" hidden>${T('ALARM · GET TO THE VAN', 'ALLARME · AL FURGONE')}</div></div>
    <div class="gh-hp"><small>${T('HEALTH', 'SALUTE')}</small><i><b></b></i><div class="gh-carry" hidden>🦆 ${T('GOLDEN DUECK', 'DUECK D\'ORO')}</div></div>
    <div class="gh-ammo"><div class="r"></div><div class="n">30<small>/120</small></div><div class="w"></div></div>
    <div class="gh-gear"></div>
    <div class="gh-prompt" hidden><span></span><i><b></b></i></div>
    <div class="gh-feed"></div><canvas class="gh-mm" width="340" height="340"></canvas><div class="gh-score"></div>
    <div class="gh-msg"><b></b><span></span></div>
  </div>
  <div class="gh-title" hidden><h1>${T('Golden <i>Dueck</i> Heist', 'Il Colpo del <i>Dueck</i>')}<small>${T('The House Job', 'Il Colpo in Villa')}</small></h1><p>${T('A quiet street, a nice house with a porch, and upstairs in the bonus room, the Golden Dueck. Private security is guarding it. Get in, take the duck, get back to the van.', 'Una via tranquilla, una bella casa col portico e, di sopra, il Dueck d\'Oro. La sicurezza privata lo sorveglia. Entra, prendi il papero, torna al furgone.')}</p></div>
  <div class="gh-panel gh-menu" hidden></div>
  <div class="gh-panel gh-pause" hidden></div>
  <div class="gh-panel gh-over" hidden></div>
  <div class="gh-lock" hidden>${T('Click to play', 'Clicca per giocare')}</div>
  <button class="gh-x" title="${T('Back to the games', 'Torna ai giochi')}">✕</button>
  <div class="gh-load"><b>Golden <i>Dueck</i> Heist</b><i></i><span>${T('Building the house…', 'Costruisco la casa…')}</span></div>`;
  const $ = s => root.querySelector(s);
  return {
    root, canvas: $('canvas'), hud: $('.gh-hud'), title: $('.gh-title'), menu: $('.gh-menu'), pause: $('.gh-pause'), over: $('.gh-over'), load: $('.gh-load'), lock: $('.gh-lock'), x: $('.gh-x'),
    vig: $('.gh-vig'), flash: $('.gh-flash'), dirs: $('.gh-dirs'), dets: $('.gh-dets'), wps: $('.gh-wps'), ch: $('.gh-ch'), hm: $('.gh-hm'),
    obj: $('.gh-obj span'), objSub: $('.gh-obj em'), time: $('.gh-time'), alarm: $('.gh-alarm'), hp: $('.gh-hp i b'), carry: $('.gh-carry'),
    ammoN: $('.gh-ammo .n'), ammoW: $('.gh-ammo .w'), ammoR: $('.gh-ammo .r'), prompt: $('.gh-prompt'), promptT: $('.gh-prompt span'), promptB: $('.gh-prompt i b'), promptBar: $('.gh-prompt i'),
    feed: $('.gh-feed'), msg: $('.gh-msg'), mm: $('.gh-mm'), score: $('.gh-score'),
    marks: $('.gh-marks'), white: $('.gh-white'), drone: $('.gh-drone'), droneBat: $('.gh-drone .db i'), droneR: $('.gh-drone .dr'), gear: $('.gh-gear'),
  };
}
