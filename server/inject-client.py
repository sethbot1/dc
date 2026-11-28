#!/usr/bin/env python3
"""Copies server/client-online.js into the main game and the beta, and adds the Leaderboard tab where it's missing.
Safe to run again after changing client-online.js:  python3 server/inject-client.py"""
import os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://seth-macmini51.tail9d6271.ts.net"
PAGES = [
    # page, settings for that page. The main game's server address is locked: no settings box, no ?api= override.
    ("index.html", '{ch:"main",api:"%s",lock:true,saveKey:KEY,acct:"dueck-clicker-online"}' % API),
    ("beta/index.html", '{ch:"beta",api:"%s",lock:false,saveKey:SAVEKEY,acct:"dueck-clicker-beta-online"}' % API),
]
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
    # tab switching knows about the pane
    s = re.sub(r'\["store","upg","ach","asc","stat"(,"lb")?((?:,"dev")?)\]\.forEach\(t=>\$\("p-"\+t\)\.hidden=t!==tab\);hideTip\(\);(if\(tab==="lb"\)ONLINE\.open\(\);)?',
               r'["store","upg","ach","asc","stat","lb"\2].forEach(t=>$("p-"+t).hidden=t!==tab);hideTip();if(tab==="lb")ONLINE.open();', s)
    assert 'if(tab==="lb")ONLINE.open();' in s, rel
    # styles: replace the old leaderboard styles or add them after .btnrow
    s = re.sub(r"\n?/\*lb\*/[^\n]*", "", s)
    s = re.sub(r"\n\.lbsub\{[^\n]*\n\.lbt\{[^\n]*\n#p-lb input\{max-width:100%\}", "", s)
    a = re.search(r"\.btnrow\{[^}]*\}", s)
    s = s[:a.end()] + "\n/*lb*/" + CSS + s[a.end():]
    open(p, "w", encoding="utf-8").write(s)
    print("updated", rel)
