#!/usr/bin/env python3
"""Copies server/client-online.js into the main game and the beta, and adds the Leaderboard tab where it's missing.
Safe to run again after changing client-online.js:  python3 server/inject-client.py"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://seth-macmini51.tail9d6271.ts.net"
PAGES = [
    # page, settings for that page. The main game's server address is locked: no settings box, no ?api= override.
    ("index.html", '{ch:"main",api:"%s",lock:true,labs:true,look:true,saveKey:KEY,acct:"dueck-clicker-online"}' % API),
    ("beta/index.html", '{ch:"beta",api:"%s",lock:false,labs:true,predict:true,saveKey:SAVEKEY,acct:"dueck-clicker-beta-online"}' % API),
]
LABS_SRC = open(os.path.join(ROOT, "server", "client-labs.js"), encoding="utf-8").read().strip()
INP = "#p-lb input,#p-lb select,#p-clan input,#pmwin input"
PM_SRC = open(os.path.join(ROOT, "server", "client-predict.js"), encoding="utf-8").read().strip()
PM_MARK = "// ---------- predictions: "
PM_CSS = (
    "html.grouped #tabs .tab[data-t=pm]{display:none}"
    # the full-screen window
    ".pmwin{position:fixed;inset:6px;z-index:75;display:flex}.pmwin[hidden]{display:none}"
    ".pmx{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--paper);color:var(--ink);border-radius:10px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.55)}"
    ".pmbar{display:flex;align-items:center;gap:10px 16px;padding:10px 18px;min-height:58px;background:var(--verde-d);color:var(--crema);flex-wrap:wrap}"
    ".pmlogo{font-family:var(--fd);font-weight:400;font-size:26px;color:var(--oro)}"
    ".pmcash{margin-left:auto;display:flex;align-items:center;gap:12px}.pmcash small{display:block;font-size:11px;opacity:.8}.pmcash b{font:700 20px var(--fm);color:var(--oro)}.pmcash .btn{padding:8px 12px}"
    ".pmbar .mclose{font:500 13px var(--fb);letter-spacing:0;text-transform:none;color:var(--crema);border:1px solid rgba(255,248,234,.35)!important;background:transparent;padding:8px 14px;border-radius:8px;cursor:pointer}"
    ".pmscroll{flex:1;min-height:0;overflow-y:auto}"
    ".pmbody{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:22px;max-width:1320px;margin:0 auto;padding:18px}"
    ".pmside{position:sticky;top:18px;align-self:start}.pmhow{margin-bottom:14px}.pmhow .lbsub{margin-bottom:0}"
    "#pmList{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:10px;align-items:start}#pmList>.pmday,#pmList>.pmmore,#pmList>p{grid-column:1/-1}#pmList .pmc{margin:0}"
    "@media(max-width:900px){.pmwin{inset:0}.pmx{border-radius:0}.pmbar{padding:26px 12px 10px}.pmlogo{font-size:21px}.pmbody{grid-template-columns:minmax(0,1fr);padding:14px}.pmside{position:static}#pmList{grid-template-columns:minmax(0,1fr)}}"
    "@media(max-width:520px){.pmcash{order:5;width:100%;margin-left:0;justify-content:space-between}.pmbar .mclose{margin-left:auto}}"
    ".pmc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin-bottom:10px}.pmc.pmdone{opacity:.92}"
    ".pmtop{display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:6px}.pmtop small{color:var(--mute);font-size:12px}"
    ".pmcat{font:700 10px var(--fb);letter-spacing:.08em;text-transform:uppercase;background:var(--paper2);border:1px solid var(--line);border-radius:99px;padding:2px 8px;color:var(--mute)}"
    ".pmq{display:block;font-size:16px;line-height:1.3;margin-bottom:10px;overflow-wrap:anywhere}.pmq small{display:block;font-size:12px;color:var(--mute);font-weight:500;margin-top:3px}"
    ".pmchartw{flex:none;text-align:center}.pmchartw small{display:block;font-size:9px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);margin-bottom:2px}.pmopts{display:grid;gap:6px}"
    ".pmo{position:relative;display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:600 14px var(--fb);cursor:pointer;overflow:hidden}"
    ".pmo .pmfill{position:absolute;left:0;top:0;bottom:0;opacity:.13;transition:width .4s ease}.pmo>span,.pmo>b{position:relative;min-width:0;overflow-wrap:anywhere}.pmo>span{flex:1}"
    ".pmo .pmyou{display:block;font-size:11px;color:var(--verde);font-weight:700}.pmo>b{font:700 15px var(--fm);color:var(--verde-d);text-align:right}.pmo>b small{display:block;font:500 11px var(--fb);color:var(--mute);white-space:nowrap}"
    ".pmbadge{position:relative;flex:none;font:800 10px var(--fm);font-style:normal;border-radius:6px;padding:4px 0;width:38px;text-align:center}"
    ".pmrk{color:var(--mute);font-weight:700}.pmrec{color:var(--mute);font-weight:500;font-size:11px}"
    ".pmhead{display:flex;gap:10px;align-items:flex-start;margin-bottom:10px}.pmhead .pmq{flex:1;margin:0}.pmchart{flex:none;width:96px;height:34px;background:var(--paper);border:1px solid var(--line);border-radius:8px}"
    ".pmchart .pmmid{stroke:var(--line);stroke-dasharray:2 2;vector-effect:non-scaling-stroke}"
    ".pmscore{display:flex;align-items:center;gap:10px;margin:-2px 0 10px;font:700 20px var(--fm)}.pmscore span{display:flex;align-items:center;gap:6px}.pmscore i{font:800 10px var(--fm);font-style:normal;border-radius:6px;padding:3px 6px}.pmscore em{color:var(--mute);font-style:normal}"
    ".pmlivetag{color:var(--rosso);animation:pmblink 1.4s ease-in-out infinite}@keyframes pmblink{50%{opacity:.35}}"
    ".pmday{margin:16px 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)}.pmday:empty{display:none}"
    "#pmwin input.pmsearch{width:100%;max-width:none;box-sizing:border-box;margin-bottom:4px;font:500 14px var(--fb);padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)}"
    ".pmmore{width:100%;margin:4px 0 8px}#pmLg{margin-top:2px}"
    ".pmo:not(:disabled):hover{border-color:var(--verde)}.pmo.on{border-color:var(--verde);box-shadow:0 0 0 2px var(--verde) inset}.pmo:disabled{cursor:default}"
    ".pmo.win{border-color:var(--oro);box-shadow:0 0 0 2px var(--oro) inset}.pmo.win i{background:rgba(212,149,26,.25)}"
    ".pmbuy{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}.pmbuy .lbrow input{max-width:120px}.pmbuy .btn{padding:8px 12px}.pmbuy .btn.hot{width:100%;padding:12px}"
    ".pmmine{margin-top:10px;display:grid;gap:6px;font-size:13px}.pmmine>div{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:8px 10px}"
    ".pmmine span{display:flex;gap:6px;margin-top:6px}.pmmine .btn{padding:6px 10px;font-size:11px}.pmup{color:var(--verde);font-weight:700}.pmdn{color:var(--rosso);font-weight:700}"
    ".pmfoot{display:block;margin-top:8px;color:var(--mute);font-size:12px}.pmgift{margin-top:16px}.pmside .pmgift{margin-top:0}#pmwin .pmgift #pmTo{flex:1 1 100%;max-width:none}#pmwin .pmgift #pmGa{flex:1;max-width:none!important}"
    "#pmwin .lbseg button{font-size:11px;padding:8px 2px}"
)
LABS_CSS = (
    # grouped tabs: hide the tabs that live inside a group, or hide the group buttons in normal mode
    "html.grouped #tabs .tab[data-t=ach],html.grouped #tabs .tab[data-t=asc],html.grouped #tabs .tab[data-t=stat],html.grouped.gmulti #tabs .tab[data-t=lb],html.grouped #tabs .tab[data-t=clan],"
    "html.grouped #tabs .tab[data-t=mkt],html.grouped #tabs .tab[data-t=kas],html.grouped #tabs .tab[data-t=games]{display:none}html:not(.grouped) #tabs .tab.grp{display:none}"
    ".subnav{display:flex;gap:6px;padding:10px 14px 0;overflow-x:auto;scrollbar-width:none}.subnav[hidden]{display:none}"
    ".subnav button{white-space:nowrap;padding:7px 12px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);cursor:pointer}"
    ".subnav button.on{background:var(--verde);border-color:var(--verde);color:#fff}"
    ".playgrid{display:grid;gap:10px}.playcard{display:grid;grid-template-columns:auto 1fr;gap:2px 14px;align-items:center;text-align:left;padding:16px;border-radius:14px;border:1px solid var(--line);background:var(--card);cursor:pointer;transition:transform .15s,border-color .15s}"
    ".playcard span{grid-row:span 2;font-size:34px}.playcard b{font-family:var(--fd);font-weight:400;font-size:22px;color:var(--verde-d)}.playcard small{color:var(--mute);font-size:13px}.playcard:hover{border-color:var(--oro);transform:translateY(-1px)}"
    ".labbar{position:fixed;left:12px;bottom:12px;z-index:9500;display:flex;gap:6px;align-items:center;background:#ffd21f;color:#1b1b1b;border:2px solid #1b1b1b;border-radius:999px;padding:4px 5px 4px 12px;font:800 11px var(--fb);letter-spacing:.08em;box-shadow:0 4px 14px rgba(0,0,0,.3)}"
    ".labbar button{font:700 11px var(--fb);border:1.5px solid #1b1b1b;border-radius:999px;padding:5px 10px;background:#fff8d0;color:#1b1b1b;cursor:pointer}.labbar button.on{background:#1b1b1b;color:#ffd21f}"
    "@media(max-width:900px){#fbBtn .fbl{display:none}.labbar{left:8px;bottom:8px}}"
    # clans and chat
    ".clhead{display:flex;align-items:center;gap:12px;background:var(--verde-d);color:var(--crema);border-radius:14px;padding:12px 14px;margin-bottom:12px}.clhead div{flex:1;min-width:0}"
    ".clhead b{font-family:var(--fd);font-weight:400;font-size:22px;display:block;line-height:1.1}.clhead div small{display:block;opacity:.85;font-size:12px;margin-top:2px}"
    ".clhead em{font-style:normal;text-align:right;font-family:var(--fd);font-size:22px;color:var(--oro)}.clhead em small{display:block;font-family:var(--fm);font-size:12px;color:var(--crema)}"
    ".cltag{font:800 13px var(--fm);background:var(--oro);color:#2a1a08;border-radius:8px;padding:6px 8px}.cltag.sm{font-size:10px;padding:2px 5px}"
    ".clgrid{display:grid;gap:14px}.clgrid h4{margin:4px 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)}"
    ".clchat{height:260px;overflow-y:auto;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px}"
    ".clmsg{max-width:85%;background:var(--paper);border:1px solid var(--line);border-radius:12px 12px 12px 4px;padding:6px 10px;font-size:14px;align-self:flex-start;overflow-wrap:anywhere}"
    ".clmsg.me{align-self:flex-end;background:#e4f2e9;border-radius:12px 12px 4px 12px}.clmsg b{display:block;font-size:11px;color:var(--verde)}.clmsg small{display:block;font-size:10px;color:var(--mute);text-align:right}"
    ".clsay{margin:8px 0 4px}.cldot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--dim);margin-right:6px;vertical-align:middle}.cldot.on{background:#2ecc71}"
    ".clkick.btn{padding:4px 10px!important;font-size:11px;margin-top:4px}.clhead em small.clhr{font-size:10px;opacity:.75;letter-spacing:.06em;text-transform:uppercase}"
    ".clbh{margin:18px 0 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--mute)}"
    ".clview{border:0;background:none;padding:2px 0;color:var(--verde);font-weight:700;font-size:12px;cursor:pointer}.clview:hover{text-decoration:underline}"
    ".clpeek>td{background:var(--paper);padding:6px 8px 10px!important}.clpeek .lbt{margin:0}#p-clan .lbt td:last-child .btn{padding:6px 10px;margin-top:4px}"
    ".crowd{font-size:11px;font-weight:700;margin-left:6px}"
    # Christmas
    "html.xmas .top{background:linear-gradient(#0d3b24,#08301c)}"
    "html.xmas .top::after{bottom:-10px;height:16px;background:radial-gradient(circle at 50% 70%,#ff3b3b 0 3.5px,transparent 4.5px) 0 0/60px 16px,radial-gradient(circle at 50% 70%,#ffd84a 0 3.5px,transparent 4.5px) 20px 0/60px 16px,"
    "radial-gradient(circle at 50% 70%,#55d0ff 0 3.5px,transparent 4.5px) 40px 0/60px 16px,linear-gradient(transparent 6px,#173b22 6px 7.5px,transparent 7.5px);animation:xblink 1.4s steps(2) infinite}"
    "html.xmas .gmbar::after{height:6px;background:repeating-linear-gradient(90deg,#d6202a 0 14px,#fff 14px 20px,#1d7a4b 20px 34px,#fff 34px 40px)}"
    "@keyframes xblink{50%{filter:brightness(1.7) saturate(1.4)}}"
    "html.xmas .brand::after{content:' 🎄';font-size:.8em}"
    "html.xmas .stage{background-color:#f3faf5;background-image:linear-gradient(90deg,rgba(29,122,75,.42) 50%,transparent 50%),linear-gradient(rgba(201,37,43,.38) 50%,transparent 50%)}"
    "html.xmas .count{background:#a3161c;box-shadow:0 0 0 3px #fff,0 0 0 5px #a3161c,0 12px 30px rgba(0,0,0,.35)}"
    "html.xmas .count::before{content:'';position:absolute;left:-5px;right:-5px;top:-11px;height:20px;border-radius:12px 12px 0 0;background:radial-gradient(circle at 11px 11px,#fff 10px,transparent 11px) 0 0/22px 20px repeat-x;filter:drop-shadow(0 2px 1px rgba(0,0,0,.15))}"
    "html.xmas .count .l{color:#fff}html.xmas .count .ps{color:#ffd6d6}"
    "html.xmas .plate{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 7px #1d7a4b,inset 0 0 0 10px #d6202a,inset 0 -10px 24px rgba(120,90,40,.18),0 18px 40px rgba(50,10,10,.45)}"
    "html.xmas .facewrap::after{content:'';position:absolute;z-index:4;pointer-events:none;width:64%;aspect-ratio:100/80;left:21%;top:-31%;transform:rotate(-14deg);background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 80'%3E%3Cpath d='M10 64C20 30 48 4 80 12C70 26 74 44 90 64Z' fill='%23d6202a'/%3E%3Cpath d='M80 12C90 16 95 26 93 36' stroke='%23d6202a' stroke-width='9' fill='none' stroke-linecap='round'/%3E%3Ccircle cx='92' cy='40' r='8' fill='%23fff'/%3E%3Crect x='3' y='58' width='94' height='19' rx='9.5' fill='%23fff'/%3E%3C/svg%3E\") center/contain no-repeat;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}"
    "html.xmas .goal{border-color:#a3161c}html.xmas .goal .gb i{background:repeating-linear-gradient(-45deg,#d6202a 0 7px,#fff 7px 14px)}"
    "html.xmas .tab.on{border-bottom-color:transparent;background:repeating-linear-gradient(90deg,#d6202a 0 10px,#fff 10px 14px,#1d7a4b 14px 24px,#fff 24px 28px) bottom/100% 3px no-repeat}"
    "html.xmas .bld{border-left:4px solid #1d7a4b}html.xmas .bld:nth-child(even){border-left-color:#d6202a}"
    "html.xmas .pane h3::before{content:'❄ ';color:#5fb6dc}"
    "html.xmas .toast{background:#8f1218;border-top:4px solid #fff;box-shadow:0 -4px 0 #1d7a4b inset,0 8px 24px rgba(0,0,0,.3)}"
    "html.xmas .btn.hot{background-image:repeating-linear-gradient(-45deg,rgba(255,255,255,.2) 0 6px,transparent 6px 12px)}"
    "html.xmas .lbme,html.xmas .clhead{background:#8f1218}html.xmas .subnav button.on,html.xmas .lbseg i{background:#1d7a4b}"
    "html.xmas .playcard span{filter:drop-shadow(0 0 6px rgba(255,216,74,.6))}"
    ".xsnow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.xbtn{font-size:15px;padding-left:10px;padding-right:10px}.xbtn:not(.on){filter:grayscale(1);opacity:.6}"
)
CSS = (".lbsub{font-size:13px;color:var(--mute);margin:0 0 12px;line-height:1.45}"
       ".lbmore{margin:14px 0;font-size:13px}.lbmore summary{cursor:pointer;color:var(--mute);margin-bottom:10px}"
       ".lbnote{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--oro);border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.45;margin-bottom:12px}"
       ".lbnote.lbann{border-left-color:var(--rosso)}.lbnote.lbev{border-left-color:var(--verde)}"
       ".lbrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}"
       "#p-lb input,#p-lb select{font:500 13px var(--fm);padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);min-width:0;flex:1;max-width:280px}"
       "#p-lb select{font-family:var(--fb);font-weight:700;max-width:100%;width:100%;cursor:pointer}.lbpick{margin:6px 0 12px}"
       ".lbt{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:10px}.lbt td{padding:7px 6px;border-bottom:1px solid var(--line)}"
       ".lbt td:first-child{width:36px;color:var(--mute);font-variant-numeric:tabular-nums}.lbt td:last-child{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}"
       ".lbt tr.me td{background:rgba(255,210,122,.25)}.lbtag{color:var(--rosso);font-size:12px;font-weight:700}"
       ".lbt tr.lbtop td{font-size:15px}.lbt tr.lbtop td:first-child{font-size:18px}"
       ".lbjoin{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:14px}.lbjoin>b{font-family:var(--fd);font-size:20px;font-weight:400;color:var(--verde-d,#0f4a2c)}.lbjoin .lbsub{margin:4px 0 10px}"
       ".lbme{display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px;background:var(--verde-d,#0f4a2c);color:var(--crema);border-radius:14px;padding:12px 14px;margin-bottom:14px}"
       ".lbme span{font-weight:700}.lbme b{font-family:var(--fd);font-weight:400;font-size:24px;color:var(--oro);grid-row:span 2}.lbme small{font-family:var(--fm);font-size:12px;opacity:.85}"
       ".lbpills{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:6px;scrollbar-width:none}"
       ".lbpill{white-space:nowrap;padding:8px 13px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--mute);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}"
       ".lbpill.on{background:var(--rosso);border-color:var(--rosso);color:#fff}"
       ".lbseg{position:relative;display:grid;grid-template-columns:repeat(3,1fr);background:var(--paper);border:1px solid var(--line);border-radius:999px;padding:3px;margin-bottom:12px}"
       ".lbseg i{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/3);background:var(--verde);border-radius:999px;transform:translateX(calc(var(--i,0)*100%));transition:transform .22s ease}"
       ".lbseg button{position:relative;z-index:1;border:0;background:none;padding:8px 4px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);cursor:pointer;transition:color .2s}.lbseg button.on{color:#fff}"
       "#p-lb select.lbsel{margin-bottom:12px}"
       ".lbsheet-bg{position:fixed;inset:0;z-index:9999;background:rgba(30,15,8,.55);display:flex;align-items:center;justify-content:center;padding:16px;animation:tin .2s ease-out}"
       ".lbsheet{background:var(--paper);color:var(--ink);border-radius:18px;border:1px solid var(--line);box-shadow:0 20px 50px rgba(0,0,0,.35);width:100%;max-width:420px;max-height:90vh;overflow:auto;padding:20px}"
       ".lbsheet h2{font-family:var(--fd);font-weight:400;font-size:28px;margin:0 0 2px;color:var(--rosso)}.lbsheet-list{margin:10px 0}"
       ".lbsheet-btns{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:12px}.lbsheet-btns .btn{padding:13px}")
SRC = open(os.path.join(ROOT, "server", "client-online.js"), encoding="utf-8").read().strip()
MARK = "// ---------- online: "

for rel, cfg in PAGES:
    p = os.path.join(ROOT, rel)
    s = open(p, encoding="utf-8").read()
    block = "<script>\nconst ONLINE_CFG=" + cfg + ";\n" + SRC + "\n</script>"
    # replace an existing online script, or add one before </html>
    m = re.search(r"<script>\n(?:const ONLINE_CFG=[^\n]*\n)?" + re.escape(MARK) + r".*?</script>", s, re.S)
    if m: s = s[:m.start()] + block + s[m.end():]
    else:
        i = s.rstrip().rfind("</html>")
        s = s[:i].rstrip() + "\n" + block + "\n</html>\n"
    # prediction market script, right after the online script (before the labs script, which groups its tab)
    if "predict:true" in cfg:
        pblock = "<script>\n" + PM_SRC + "\n</script>"
        m3 = re.search(r"<script>\n" + re.escape(PM_MARK) + r".*?</script>", s, re.S)
        if m3: s = s[:m3.start()] + pblock + s[m3.end():]
        else:
            m = re.search(r"<script>\n(?:const ONLINE_CFG=[^\n]*\n)?" + re.escape(MARK) + r".*?</script>", s, re.S)
            s = s[:m.end()] + "\n" + pblock + s[m.end():]
    # Leaderboard tab button and pane
    if 'data-t="lb"' not in s:
        a = '<button class="tab" data-t="stat"><span data-i="tStat">Stats</span></button>'
        assert s.count(a) == 1, rel
        s = s.replace(a, '<button class="tab" data-t="lb"><span data-i="tLb">Leaderboard</span></button>\n      ' + a)
    if 'id="p-lb"' not in s:
        a = '<div class="pane" id="p-stat" hidden>'
        assert s.count(a) == 1, rel
        s = s.replace(a, '<div class="pane" id="p-lb" hidden></div>\n      ' + a)
    if 'tLb:"Classifica"' not in s:
        s = s.replace('tStat:"Il Conto"', 'tStat:"Il Conto",tLb:"Classifica"', 1)
    if "labs:true" in cfg:
        if 'data-t="clan"' not in s:
            a = '<button class="tab" data-t="lb"><span data-i="tLb">Leaderboard</span></button>'
            s = s.replace(a, a + '\n      <button class="tab" data-t="clan"><span data-i="tClan">Clans</span></button>')
        if 'id="p-clan"' not in s:
            s = s.replace('<div class="pane" id="p-lb" hidden></div>', '<div class="pane" id="p-lb" hidden></div>\n      <div class="pane" id="p-clan" hidden></div>')
        if 'tClan:"Clan"' not in s:
            s = s.replace('tLb:"Classifica"', 'tLb:"Classifica",tClan:"Clan"', 1)
    if "labs:true" in cfg or "look:true" in cfg:
        if 'id="p-play"' not in s:
            s = s.replace('<div class="pane" id="p-lb" hidden></div>', '<div class="pane" id="p-lb" hidden></div>\n      <div class="pane" id="p-play" hidden></div>')
        lb = '<script>\n' + LABS_SRC + '\n</script>'
        m2 = re.search(r"<script>\n// ---------- beta labs: .*?</script>", s, re.S)
        if m2: s = s[:m2.start()] + lb + s[m2.end():]
        else:
            i = s.rstrip().rfind("</html>")
            s = s[:i].rstrip() + "\n" + lb + "\n</html>\n"
    # tab switching knows about the pane
    extra = ',"clan","play"' if "labs:true" in cfg else ',"play"' if "look:true" in cfg else ""
    s = re.sub(r'\["store","upg","ach","asc","stat"(?:,"lb")?(?:,"clan")?(?:,"play")?((?:,"dev")?)\]\.forEach\(t=>\$\("p-"\+t\)\.hidden=t!==tab\);hideTip\(\);(?:if\(tab==="lb"\)ONLINE\.open\(\);)?(?:if\(tab==="clan"\)ONLINE\.openClan\(\);)?',
               lambda m: '["store","upg","ach","asc","stat","lb"' + extra + m.group(1) + '].forEach(t=>$("p-"+t).hidden=t!==tab);hideTip();if(tab==="lb")ONLINE.open();' + ('if(tab==="clan")ONLINE.openClan();' if "clan" in extra else ''), s)
    assert 'if(tab==="lb")ONLINE.open();' in s, rel
    # styles: replace the old leaderboard styles or add them after .btnrow
    s = re.sub(r"\n?/\*lb\*/[^\n]*", "", s)
    s = re.sub(r"\n\.lbsub\{[^\n]*\n\.lbt\{[^\n]*\n#p-lb input\{max-width:100%\}", "", s)
    a = re.search(r"\.btnrow\{[^}]*\}", s)
    css = CSS + (LABS_CSS if "labs:true" in cfg or "look:true" in cfg else "") + (PM_CSS if "predict:true" in cfg else "")
    css = css.replace("#p-lb input,#p-lb select{", INP + "{")
    s = s[:a.end()] + "\n/*lb*/" + css + s[a.end():]
    open(p, "w", encoding="utf-8").write(s)
    print("updated", rel)
