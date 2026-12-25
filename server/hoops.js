// Il Campetto online: rooms where people pick teams, a ranked queue with Elo, and the matches themselves.
// The matches run in their own thread (hoops-sim.js, built from hoop-src/net/sim.js), so a heavy one can't slow down saves.
"use strict";
const path = require("node:path");
const { Worker } = require("node:worker_threads");
const { accept, refuse } = require("./ws.js");

const START = 1000, MAX_ROOM = 8, MAX_CONN = 400, PER_IP = 30, MAPS = 32, GRACE = 20e3, CAP = 8 * 60;
// everyone online plays with the same number of skill points: only the build's shape is theirs
const BUILDS = [[72, 72, 72, 72, 72], [88, 58, 74, 62, 82], [60, 92, 74, 64, 68], [68, 74, 92, 60, 68], [62, 64, 64, 92, 80], [82, 52, 52, 86, 86]];
const HEIGHT = [1, 1.01, 1, 0.98, 1.02, 1.06];
const SIDES = [{ name: "Rossi", color: "#c9252b" }, { name: "Azzurri", color: "#2f7dff" }];
const LOOK = { skin: 6, hair: 8, hairc: 9, num: 100, vest: 4, pat: 8, shoe: 8, sock: 3, sleeve: 4, bands: 4, chain: 2, headband: 2, tights: 4, beard: 3, paint: 2 };
const RULES = 3, SAYS = 8; // rules: normal, big heads, turbo
const BOTS = ["Tonno", "Vespa", "Grappa", "Moka", "Ragù", "Lupo", "Zucca", "Fumo", "Neve", "Turbo"];

// ---------- rating ----------
const expect = (a, b) => 1 / (1 + 10 ** ((b - a) / 400));
const kOf = games => (games < 10 ? 48 : games < 30 ? 32 : 24);
// how far from your own rating the queue will look, growing the longer you wait; after ten seconds anybody will do (few players: a game now beats a perfect one later)
const reach = s => (s >= 10 ? Infinity : 100 + 20 * s);
const fits = (a, b, t) => { const x = reach((t - a.since) / 1000), y = reach((t - b.since) / 1000); return Math.abs(a.elo - b.elo) <= (x + y) / 2; };
// split 2n people into the two most even teams
function split(L) {
  const n = L.length / 2, sum = L.reduce((s, p) => s + p.elo, 0); let best = null, bd = Infinity;
  for (let m = 0; m < 1 << L.length; m++) { if (!(m & 1)) continue; let c = 0, s = 0; for (let i = 0; i < L.length; i++) if (m >> i & 1) { c++; s += L[i].elo; } if (c !== n) continue; const d = Math.abs(sum - 2 * s); if (d < bd) { bd = d; best = m; } }
  return [L.filter((_, i) => best >> i & 1), L.filter((_, i) => !(best >> i & 1))];
}
// who plays now? queue: [{id, vid, elo, since, sizes:Set}] → {n, teams} or null. The one waiting longest goes first.
function findMatch(queue, t) {
  const Q = [...queue].sort((a, b) => a.since - b.since);
  for (const a of Q) {
    const wait = (t - a.since) / 1000, big = Math.max(...a.sizes);
    for (const n of [3, 2, 1]) {
      if (!a.sizes.has(n) || wait < (big - n) * 3) continue; // hoping for a bigger game? settle for a smaller one after a while
      const pick = [a], vids = new Set([a.vid]);
      for (const b of Q.filter(b => b !== a && b.sizes.has(n) && fits(a, b, t)).sort((x, y) => Math.abs(x.elo - a.elo) - Math.abs(y.elo - a.elo))) { if (pick.length === n * 2) break; if (b.vid && vids.has(b.vid)) continue; vids.add(b.vid); pick.push(b); }
      if (pick.length === n * 2) return { n, teams: split(pick) };
    }
  }
  return null;
}

function attach(server, X) {
  const { db, q, auth, sha, now, clientIp, origins, channels, addUse, cleanText, guests } = X;
  db.exec(`CREATE TABLE IF NOT EXISTS hoop_elo(player_id INTEGER NOT NULL, channel TEXT NOT NULL, elo REAL NOT NULL, peak REAL NOT NULL, games INTEGER NOT NULL DEFAULT 0, w INTEGER NOT NULL DEFAULT 0, l INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL, PRIMARY KEY(player_id, channel));
    CREATE INDEX IF NOT EXISTS hoop_elo_top ON hoop_elo(channel, elo DESC);
    CREATE TABLE IF NOT EXISTS hoop_games(id INTEGER PRIMARY KEY, at INTEGER NOT NULL, channel TEXT NOT NULL, ranked INTEGER NOT NULL, size INTEGER NOT NULL, secs INTEGER NOT NULL, a INTEGER NOT NULL, b INTEGER NOT NULL, who TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS hoop_games_at ON hoop_games(at);`);
  const conns = new Set(), users = new Map(), rooms = new Map(), queue = new Map(), games = new Map(), ips = new Map(), lost = new Map(); let ids = 0, stopping = false;

  // ---------- the match thread ----------
  let W = null; const sim = (o, t) => { try { W.postMessage(o, t); } catch (e) { console.error(e); } };
  function boot() {
    W = new Worker(path.join(__dirname, "hoops-sim.js"));
    W.on("message", o => {
      const g = games.get(o.id); if (!g) return;
      if (o.k === "snap") { const b = Buffer.from(o.b); for (const u of g.viewers) if (u.c) { if (o.e) u.c.text(o.e); u.c.bin(b); } }
      else if (o.k === "sync") { const u = users.get(o.to); if (u) say(u, { t: "sync", at: o.at, st: o.st, stats: o.stats }); }
      else if (o.k === "end") ended(g, o); else if (o.k === "stop") closeGame(g); else if (o.k === "fail") voided(g);
    });
    W.on("error", e => console.error("hoops thread:", e)); W.on("exit", () => { for (const g of [...games.values()]) voided(g); if (!stopping) setTimeout(boot, 1000).unref(); }); W.unref();
  }
  boot();

  // ---------- people ----------
  const say = (u, o) => u.c && u.c.text(typeof o === "string" ? o : JSON.stringify(o));
  const rating = (id, ch) => q("SELECT * FROM hoop_elo WHERE player_id=? AND channel=?").get(id, ch) || { elo: START, peak: START, games: 0, w: 0, l: 0 };
  const card = u => ({ id: u.id, name: u.name, elo: Math.round(u.elo), look: u.look, build: u.build });
  const mine = u => { const r = u.pid > 0 ? rating(u.pid, u.ch) : { elo: u.elo, peak: u.elo, games: u.games || 0, w: u.w || 0, l: u.l || 0 }; u.elo = r.elo; u.games = r.games; return { t: "me", id: u.id, name: u.name, elo: Math.round(r.elo), peak: Math.round(r.peak), games: r.games, w: r.w, l: r.l }; };
  function cleanLook(o) { const l = {}; o = o && typeof o === "object" ? o : {}; for (const k in LOOK) { const v = Math.floor(+o[k]); l[k] = v >= 0 && v < LOOK[k] ? v : 0; } return l; }
  function hello(c, b) {
    let p = null; const ch = channels.has(b.ch) ? b.ch : "main";
    if (typeof b.token === "string") p = auth({ headers: { authorization: "Bearer " + b.token } });
    if (p && p.banned) { c.text('{"t":"bye","why":"banned"}'); return c.close(1008); }
    // guests exist only on a test server (HOOPS_GUESTS=1): the real one needs a leaderboard name
    if (!p && guests && typeof b.guest === "string" && /^[\w .-]{2,16}$/.test(b.guest)) p = { id: -1 - parseInt(sha("guest" + b.guest + (b.vid || "")).slice(0, 8), 16), name: b.guest, vid: String(b.vid || b.guest) };
    if (!p) { c.text('{"t":"bye","why":"login"}'); return c.close(1008); }
    const id = ch + p.id; let u = users.get(id);
    if (u && u.c && u.c !== c) { const old = u.c; u.c = null; old.u = null; old.text('{"t":"bye","why":"elsewhere"}'); old.close(1000); }
    if (!u) { u = { id, n: ++ids, pid: p.id, ch, elo: START, room: null, game: null, bench: 0 }; users.set(id, u); }
    clearTimeout(u.gone); u.c = c; c.u = u; u.name = p.name; u.vid = p.vid || null; u.look = cleanLook(b.look); u.build = [0, 1, 2, 3, 4, 5].includes(b.build) ? b.build : 0; say(u, mine(u));
    if (u.game) rejoin(u); if (u.room) { roomOut(u.room); } if (queue.has(u.id)) say(u, { t: "queued", sizes: [...queue.get(u.id).sizes], wait: now() - queue.get(u.id).since }); touch(ch); say(u, lobby(ch));
  }
  function gone(c) {
    conns.delete(c); addUse("Il Campetto online", c.in, c.out); const n = (ips.get(c.ip) || 1) - 1; n ? ips.set(c.ip, n) : ips.delete(c.ip); const u = c.u; if (!u || u.c !== c) return; u.c = null; if (queue.delete(u.id)) touch(u.ch);
    if (u.game && u.seat != null) { sim({ k: "seat", id: u.game.id, i: u.seat, on: false }); note(u.game, "left", u.name); }
    // a phone going through a tunnel gets some time to come back
    u.gone = setTimeout(() => drop(u), GRACE); u.gone.unref(); if (u.room) roomOut(u.room);
  }
  function drop(u) { if (u.c) return; if (u.game) quit(u); if (u.room) leave(u); users.delete(u.id); touch(u.ch); }

  // ---------- the lobby: open rooms, the queue, who is around ----------
  const dirty = new Set(); const touch = ch => dirty.add(ch);
  const inCh = ch => [...users.values()].filter(u => u.ch === ch && u.c);
  function lobby(ch) {
    const t = now(); return { t: "lobby", on: inCh(ch).length, playing: [...games.values()].filter(g => g.ch === ch).reduce((s, g) => s + g.seats.filter(Boolean).length, 0),
      rooms: [...rooms.values()].filter(r => r.ch === ch).sort((a, b) => a.priv - b.priv).slice(0, 60).map(r => ({ id: r.id, priv: r.priv, name: r.name, size: r.size, n: [r.teams[0].length, r.teams[1].length], ppl: count(r), mood: r.mood, to: r.to, rule: r.rule, bots: r.bots, play: !!r.game })),
      queue: [...queue.values()].filter(e => e.u.ch === ch).sort((a, b) => a.since - b.since).slice(0, 60).map(e => ({ id: e.id, name: e.u.name, elo: Math.round(e.elo), sizes: [...e.sizes], wait: Math.round((t - e.since) / 1000) })) };
  }
  setInterval(() => { for (const ch of dirty) { const s = JSON.stringify(lobby(ch)); for (const u of inCh(ch)) if (!u.game) say(u, s); } dirty.clear(); }, 400).unref();

  // ---------- rooms ----------
  const count = r => r.teams[0].length + r.teams[1].length + r.bench.length, everyone = r => [...r.teams[0], ...r.teams[1], ...r.bench];
  const view = r => ({ t: "room", id: r.id, code: r.code, name: r.name, host: r.host.id, size: r.size, mood: r.mood, to: r.to, rule: r.rule, bots: r.bots, priv: r.priv, play: !!r.game, teams: r.teams.map(T => T.map(u => ({ ...card(u), ready: !!u.ready, away: !u.c }))), bench: r.bench.map(u => ({ ...card(u), away: !u.c })) });
  function roomOut(r) { const s = JSON.stringify(view(r)); for (const u of everyone(r)) if (!u.game) say(u, s); touch(r.ch); }
  const int = (v, lo, hi, d) => { v = Math.floor(+v); return v >= lo && v <= hi ? v : d; };
  function tune(r, b) { r.size = int(b.size, 1, 3, r.size); r.mood = int(b.mood, 0, MAPS, r.mood); r.to = [7, 11, 15, 21].includes(b.to) ? b.to : r.to; r.rule = int(b.rule, 0, RULES - 1, r.rule); if (typeof b.bots === "boolean") r.bots = b.bots; if (typeof b.priv === "boolean") r.priv = b.priv; for (const T of r.teams) while (T.length > r.size) r.bench.push(T.pop()); for (const T of r.teams) for (const u of T) u.ready = u === r.host; }
  function seat(r, u, t) { for (const L of [...r.teams, r.bench]) { const i = L.indexOf(u); if (i >= 0) L.splice(i, 1); } u.ready = u === r.host; if ((t === 0 || t === 1) && r.teams[t].length < r.size) r.teams[t].push(u); else r.bench.push(u); }
  function enter(r, u) { if (u.room === r) return; if (count(r) >= MAX_ROOM) return say(u, { t: "err", why: "full" }); if (u.room) leave(u); queue.delete(u.id); u.room = r; const t = r.teams[0].length <= r.teams[1].length ? 0 : 1; seat(r, u, r.teams[t].length < r.size ? t : r.teams[1 - t].length < r.size ? 1 - t : 2); roomOut(r); if (r.game) watch(r.game, u); }
  function make(u, b) { let code; do code = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random() * 23 | 0]).join(""); while ([...rooms.values()].some(r => r.code === code)); const r = { id: ++ids, code, ch: u.ch, name: cleanText(u.name), host: u, size: 2, mood: 0, to: 11, rule: 0, bots: true, priv: false, teams: [[], []], bench: [], game: null }; tune(r, b); rooms.set(r.id, r); enter(r, u); }
  function leave(u) { const r = u.room; if (!r) return; u.room = null; for (const L of [...r.teams, r.bench]) { const i = L.indexOf(u); if (i >= 0) L.splice(i, 1); } if (!count(r)) rooms.delete(r.id); else { if (r.host === u) { r.host = everyone(r).find(x => x.c) || everyone(r)[0]; r.host.ready = true; r.name = cleanText(r.host.name); } roomOut(r); } say(u, { t: "out" }); touch(r.ch); }
  function begin(r) {
    if (r.game) return; const [A, B] = r.teams, who = r.host; if (!A.length && !B.length) return say(who, { t: "err", why: "empty" }); if (!r.bots && (!A.length || !B.length)) return say(who, { t: "err", why: "sides" });
    if ([...A, ...B].some(u => !u.ready && u.c)) return say(who, { t: "err", why: "ready" });
    const n = r.bots ? r.size : 0; r.game = play({ ch: r.ch, room: r, ranked: 0, size: Math.max(A.length, B.length, n), teams: r.teams.map(T => [...T]), fill: n, to: r.to, rule: r.rule, mood: r.mood, watch: r.bench }); roomOut(r);
  }

  // ---------- matches ----------
  function play(o) {
    const g = { id: ++ids, ch: o.ch, room: o.room, ranked: o.ranked, size: o.size, viewers: new Set(), seats: [], left: new Set(), at: now() }; let bot = Math.random() * 10 | 0;
    const teams = o.teams.map((T, i) => { const L = T.map(u => { const s = g.seats.length; g.seats.push(u); u.game = g; u.seat = s; queue.delete(u.id); return { ...card(u), human: true, attr: BUILDS[u.build], h: HEIGHT[u.build] }; }); for (let k = L.length; k < (o.fill || 0); k++) { g.seats.push(null); bot++; L.push({ name: BOTS[bot % 10], cast: bot % 10, attr: BUILDS[0].map(v => v - 6), h: 1 }); } return { ...SIDES[i], players: L }; });
    g.start = { t: "start", id: g.id, ranked: o.ranked, size: o.size, to: o.to, rule: o.rule || 0, mood: o.mood, teams, cap: CAP }; g.teams = o.teams.map(T => T.map(u => u)); g.elo = o.teams.map(T => T.reduce((s, u) => s + u.elo, 0) / (T.length || 1)); games.set(g.id, g);
    sim({ k: "start", id: g.id, hold: o.ranked ? 5.5 : 3, game: { teams: teams.map(T => ({ lv: 0.5, players: T.players.map(p => ({ name: p.name, attr: p.attr, human: !!p.human, look: { h: p.h } })) })), to: o.to, pts: [1, 2], clock: 14, cap: CAP, speed: o.rule === 2 ? 1.25 : 1 } });
    for (const u of g.seats) if (u) { g.viewers.add(u); say(u, { ...g.start, you: u.seat }); if (!u.c) sim({ k: "seat", id: g.id, i: u.seat, on: false }); } for (const u of o.watch || []) watch(g, u); touch(g.ch); return g;
  }
  function watch(g, u) { u.game = g; u.seat = null; g.viewers.add(u); say(u, { ...g.start, you: -1 }); sim({ k: "sync", id: g.id, to: u.id }); }
  function rejoin(u) { const g = u.game; g.viewers.add(u); say(u, { ...g.start, you: u.seat ?? -1, again: 1 }); if (u.seat != null && !g.left.has(u)) sim({ k: "seat", id: g.id, i: u.seat, on: true }); sim({ k: "sync", id: g.id, to: u.id }); }
  const note = (g, k, name) => { const s = JSON.stringify({ t: "note", k, name }); for (const u of g.viewers) say(u, s); };
  // walking out: a computer takes the seat. In ranked that counts as a loss, whatever the team does.
  function quit(u) {
    const g = u.game; if (!g) return; g.viewers.delete(u); u.game = null; const s = u.seat; u.seat = null;
    if (s != null) { g.left.add(u); sim({ k: "seat", id: g.id, i: s, on: false }); if (u.c) note(g, "left", u.name); if (!g.over && g.ranked) { const side = g.teams.findIndex(T => T.includes(u)); if (g.teams[side].every(x => g.left.has(x))) { ended(g, { win: 1 - side, score: null, stats: null, secs: Math.round((now() - g.at) / 1000), forfeit: 1 }); sim({ k: "stop", id: g.id }); closeGame(g); return say(u, mine(u)); } } }
    if (!g.seats.some(x => x && !g.left.has(x)) || !g.viewers.size && ![...g.seats].some(x => x && x.game === g)) { sim({ k: "stop", id: g.id }); closeGame(g); } else if (u.room && u.c) say(u, view(u.room));
  }
  function closeGame(g) { if (!games.delete(g.id)) return; for (const u of new Set([...g.viewers, ...g.seats.filter(Boolean)])) if (u.game === g) { u.game = null; u.seat = null; u.ready = u.room && u.room.host === u; } if (g.room) { g.room.game = null; for (const u of everyone(g.room)) u.ready = u === g.room.host; roomOut(g.room); } touch(g.ch); for (const u of g.viewers) say(u, { t: "closed" }); for (const u of g.viewers) if (!u.room) say(u, lobby(g.ch)); }
  function voided(g) { for (const u of g.viewers) say(u, { t: "void" }); closeGame(g); }
  // meeting the same people again and again moves ratings less each time, so two friends can't pump each other up
  const seen = new Map(); const again = (a, b) => { const k = a < b ? a + "|" + b : b + "|" + a, d = now() - 86400e3, L = (seen.get(k) || []).filter(t => t > d); const n = L.length; L.push(now()); seen.set(k, L); return n; };
  setInterval(() => { const d = now() - 86400e3; for (const [k, L] of seen) if (L[L.length - 1] < d) seen.delete(k); }, 3600e3).unref();
  function ended(g, o) {
    if (g.over) return; g.over = true; const T = now(), res = {};
    if (g.ranked) {
      let rep = 0, pairs = 0; for (const a of g.teams[0]) for (const b of g.teams[1]) { rep += again(a.id, b.id); pairs++; } const damp = 0.6 ** Math.max(0, rep / pairs - 2);
      g.teams.forEach((L, i) => { const e = expect(g.elo[i], g.elo[1 - i]); for (const u of L) { const walked = g.left.has(u), r = u.pid > 0 ? rating(u.pid, g.ch) : { elo: u.elo, peak: u.elo, games: u.games || 0, w: u.w || 0, l: u.l || 0 }; const win = i === o.win && !walked; let d = kOf(r.games) * ((win ? 1 : 0) - e) * damp; if (walked && d > -8) d = -8; else if (!win && L.some(x => x !== u && g.left.has(x))) d *= 0.5; d = Math.round(d) || (win ? 1 : -1); const elo = Math.max(100, r.elo + d); res[u.id] = { was: Math.round(r.elo), elo: Math.round(elo), d: Math.round(elo - r.elo) }; u.elo = elo; u.games = r.games + 1; u.w = r.w + (win ? 1 : 0); u.l = r.l + (win ? 0 : 1);
        if (u.pid > 0) q("INSERT INTO hoop_elo(player_id,channel,elo,peak,games,w,l,updated) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(player_id,channel) DO UPDATE SET elo=excluded.elo,peak=MAX(peak,excluded.elo),games=excluded.games,w=excluded.w,l=excluded.l,updated=excluded.updated").run(u.pid, g.ch, elo, Math.max(r.peak, elo), u.games, u.w, u.l, T); } });
    }
    const pid = g.teams.map(L => L.map(u => u.pid)); if (pid.flat().every(x => x > 0)) q("INSERT INTO hoop_games(at,channel,ranked,size,secs,a,b,who) VALUES(?,?,?,?,?,?,?,?)").run(T, g.ch, g.ranked, g.size, o.secs, o.score ? o.score[0] : 0, o.score ? o.score[1] : 0, JSON.stringify(pid));
    for (const u of g.viewers) say(u, { t: "end", win: o.win, score: o.score, stats: o.stats, forfeit: !!o.forfeit, ranked: g.ranked, elo: res, me: mine(u) });
  }

  // ---------- the ranked queue ----------
  function enqueue(u, b) { if (u.game) return; const sizes = new Set((Array.isArray(b.sizes) ? b.sizes : []).filter(n => n === 1 || n === 2 || n === 3)); if (!sizes.size) return; if (u.room) leave(u); const old = queue.get(u.id); mine(u); queue.set(u.id, { id: u.id, vid: guests ? u.id : u.vid, u, elo: u.elo, since: old ? old.since : now(), sizes }); say(u, { t: "queued", sizes: [...sizes], wait: old ? now() - old.since : 0 }); touch(u.ch); }
  setInterval(() => { for (const ch of channels) for (let k = 0; k < 20; k++) { const L = [...queue.values()].filter(e => e.u.ch === ch && e.u.c); if (L.length < 2) break; const f = findMatch(L, now()); if (!f) break; play({ ch, ranked: 1, size: f.n, teams: f.teams.map(T => T.map(e => e.u)), to: 11, mood: Math.floor(Math.random() * 1e6), room: null }); } }, 1000).unref();
  const top = ch => q("SELECT p.name, e.elo, e.w, e.l FROM hoop_elo e JOIN players p ON p.id=e.player_id WHERE e.channel=? AND e.games>0 AND p.banned=0 AND p.hidden=0 ORDER BY e.elo DESC LIMIT 50").all(ch).map(r => ({ name: r.name, elo: Math.round(r.elo), w: r.w, l: r.l }));

  // ---------- messages ----------
  const act = {
    ping: (u, b) => say(u, { t: "pong", n: b.n }),
    make: (u, b) => { if (!u.game) make(u, b); }, join: (u, b) => { // everyone sees every room, but a private one only opens with its code; ten wrong codes a minute at most
      if (u.game) return; const no = why => say(u, { t: "err", why }), code = typeof b.code === "string" ? b.code.trim().toUpperCase() : "", t = Date.now();
      if (code) { u.miss = (u.miss || []).filter(x => t - x < 60e3); if (u.miss.length >= 10) return no("slow"); }
      const r = b.id != null ? rooms.get(+b.id) : [...rooms.values()].find(r => r.ch === u.ch && r.code === code); if (!r || r.ch !== u.ch) { if (code) u.miss.push(t); return no(b.id != null ? "noroom" : "nocode"); }
      if (r.priv && u.room !== r && r.code !== code) { if (code) u.miss.push(t); return no("code"); } enter(r, u); },
    // straight into a game: the fullest open room with a free spot, or a new one
    quick: u => { if (u.game || u.room) return; const r = [...rooms.values()].filter(r => r.ch === u.ch && !r.priv && count(r) < MAX_ROOM && everyone(r).some(x => x.c) && r.teams.some(T => T.length < r.size)).sort((a, b) => (!!a.game - !!b.game) || count(b) - count(a))[0]; r ? enter(r, u) : make(u, { size: 2 }); },
    leave: u => { if (u.game) quit(u); leave(u); }, quit: u => quit(u), team: (u, b) => { const r = u.room; if (r && !r.game) { seat(r, u, b.v); roomOut(r); } }, ready: u => { const r = u.room; if (r && u !== r.host) { u.ready = !u.ready; roomOut(r); } },
    set: (u, b) => { const r = u.room; if (r && r.host === u && !r.game) { tune(r, b); roomOut(r); } }, mix: u => { const r = u.room; if (!r || r.host !== u || r.game) return; const L = [...r.teams[0], ...r.teams[1]].sort(() => Math.random() - 0.5); r.teams = [[], []]; L.forEach((x, i) => r.teams[i % 2].push(x)); roomOut(r); },
    move: (u, b) => { const r = u.room; if (!r || r.host !== u || r.game) return; const x = everyone(r).find(x => x.id === b.id); if (x) { seat(r, x, b.v); roomOut(r); } }, kick: (u, b) => { const r = u.room; if (!r || r.host !== u) return; const x = everyone(r).find(x => x.id === b.id); if (x && x !== u) { if (x.game) quit(x); leave(x); say(x, { t: "err", why: "kicked" }); } },
    start: u => { const r = u.room; if (r && r.host === u) begin(r); }, queue: enqueue, unqueue: u => { if (queue.delete(u.id)) touch(u.ch); say(u, { t: "unqueued" }); }, top: u => say(u, { t: "top", rows: top(u.ch) }),
    say: (u, b) => { const n = int(b.n, 0, SAYS - 1, -1); if (n < 0) return; const s = JSON.stringify({ t: "bub", id: u.id, seat: u.seat ?? -1, n }); if (u.game) for (const x of u.game.viewers) say(x, s); else if (u.room) for (const x of everyone(u.room)) say(x, s); },
    look: (u, b) => { u.look = cleanLook(b.look); if ([0, 1, 2, 3, 4, 5].includes(b.build)) u.build = b.build; if (u.room && !u.game) roomOut(u.room); },
  };
  server.on("upgrade", (req, socket, head) => {
    const p = String(req.url).split("?")[0]; if (p === "/ws/drift") return; socket.on("error", () => socket.destroy()); if (p !== "/ws/hoops") return refuse(socket, 400); const o = req.headers.origin;
    if (!origins.includes(o) && !(guests && /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?$/.test(o || ""))) return refuse(socket, 403); const ip = clientIp(req); if (conns.size >= MAX_CONN || (ips.get(ip) || 0) >= PER_IP) return refuse(socket, 503);
    const c = accept(req, socket, head); if (!c) return; c.ip = ip; c.n = 0; c.t = now(); conns.add(c); ips.set(ip, (ips.get(ip) || 0) + 1); const late = setTimeout(() => { if (!c.u) c.close(1008); }, 8000); late.unref();
    c.onclose = () => { clearTimeout(late); gone(c); };
    c.onmsg = m => {
      const t = now(); if (t - c.t > 1000) { c.t = t; c.n = 0; } if (++c.n > 150) return c.close(1008); const u = c.u;
      if (typeof m !== "string") { if (u && u.game && u.seat != null && m.length === 9) { const b = new Uint8Array(9); b.set(m); sim({ k: "in", id: u.game.id, i: u.seat, u: b }); } return; }
      let b; try { b = JSON.parse(m); } catch { return c.close(1007); } if (!b || typeof b !== "object") return; if (!u) { if (b.t === "hi") hello(c, b); return; } if (typeof b.t === "string" && Object.hasOwn(act, b.t)) try { act[b.t](u, b); } catch (e) { console.error("hoops:", b.t, e); }
    };
  });
  // a line that went quiet is dead: browsers ping every 2 seconds
  setInterval(() => { const t = Date.now(); for (const c of conns) if (t - c.seen > 25e3) c.kill(); }, 5000).unref();
  return { close() { stopping = true; for (const c of [...conns]) { c.text('{"t":"bye","why":"restart"}'); c.close(1012); } W.terminate(); }, info: () => ({ on: users.size, games: games.size, rooms: rooms.size, queue: queue.size }), top };
}
module.exports = { attach, findMatch, split, expect, reach };
