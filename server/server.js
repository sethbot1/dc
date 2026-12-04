// Dueck Clicker server: accounts, cloud saves, leaderboards, analytics and an admin page.
// No npm packages needed. Runs on Node.js 22.13 or newer (it uses the built-in node:sqlite).
"use strict";
const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { DatabaseSync } = require("node:sqlite");
const { isBadName, cleanText, hideLinks, noTags } = require("./names.js");

// ---------- config (set these in the .env file next to this script) ----------
loadEnv(process.env.ENV_FILE || path.join(__dirname, ".env"));
const PORT = +(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1"; // only the tunnel talks to us, never the open internet
const DB_PATH = process.env.DB_PATH || path.join(__dirname, "data", "dueck.db");
const BACKUP_DIR = process.env.BACKUP_DIR || path.join(__dirname, "data", "backups");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://sethbot1.github.io,http://localhost:8000,http://127.0.0.1:8000").split(",").map(s => s.trim()).filter(Boolean);
const CHANNELS = new Set(["main", "beta"]);
// Channels with the newer anti-cheat and anti-sock-account rules (both, now). A new rule can be tried on
// the beta first by setting NEW_RULES=beta in the .env file.
const NEW_RULES = new Set((process.env.NEW_RULES || "beta,main").split(",").map(s => s.trim()).filter(c => CHANNELS.has(c)));
const newRules = ch => NEW_RULES.has(ch);
const MAX_SAVE = 4 * 1024 * 1024;
const AUTOCLICK_CPS = 30;
const CLAN_MAX = 25;
const clanPass = (id, pw) => sha(id + ":" + String(pw));
const okPass = pw => typeof pw === "string" && pw.length >= 3 && pw.length <= 32;
// shared market: each trade nudges a stock by up to 3% (scaled by how much of your cash it was), one player
// can push a stock at most 5%, everyone together at most about ±40%, and the push fades by half every 45 minutes
const SYMS = new Set(["DUEK", "NONA", "ESPR", "FORN", "RAPD", "GOND", "TRUF", "VINO", "LUNA", "DIDX", "MOZZ", "CANN", "TOGA"]);
const MKT_STEP = 0.03, MKT_CAP = 0.05, MKT_MAX = 0.35, MKT_HALF = 45 * 60e3;
const fade = dt => Math.pow(0.5, Math.max(0, dt) / MKT_HALF);
const CLAN_RANGES = { ever: 0, d7: 7, d30: 30 };
// what each player made over the last N days, from the daily rows (same as the 7- and 30-day leaderboards)
const gainSql = `(SELECT player_id AS pid, MAX(cur)-MIN(start) AS g FROM periods WHERE channel=? AND period LIKE 'd%' AND period>=? GROUP BY player_id)`;
const gainArgs = (ch, days) => [ch, "d" + day(now() - (days - 1) * 86400e3)];
// The AutoClicker tag is only shown to players if the admin turns it on (off by default). Admins always see it.
const showAutoTag = () => { const r = q("SELECT value FROM live WHERE key='showAutoTag'").get(); return !!r && r.value === "true"; };
const pubTag = t => (!t ? null : t === "AutoClicker" && !showAutoTag() ? null : t);
// Cheater: set by the admin. Shown to everyone, sorted to the bottom of every board, and announced in the game.
const CHEAT = "Cheater", notCheat = "COALESCE(p.tag,'')<>'Cheater'";
const cheaterNames = ch => q(`SELECT p.name FROM players p JOIN scores s ON s.player_id=p.id AND s.channel=? WHERE p.tag=? AND p.banned=0 ORDER BY p.name`).all(ch, CHEAT).map(r => r.name);
function clanMembers(ch, c, me) {
  const rows = q(`SELECT p.id, p.name, p.tag, p.banned, p.hidden, s.cheat, COALESCE(s.ever,0) AS ever, s.updated, COALESCE(a.g,0) AS d7, COALESCE(b.g,0) AS d30
    FROM clan_members m JOIN players p ON p.id=m.player_id LEFT JOIN scores s ON s.player_id=m.player_id AND s.channel=?
    LEFT JOIN ${gainSql} a ON a.pid=m.player_id LEFT JOIN ${gainSql} b ON b.pid=m.player_id
    WHERE m.clan_id=? ORDER BY ever DESC, m.joined ASC`).all(ch, ...gainArgs(ch, 7), ...gainArgs(ch, 30), c.id);
  return rows.map(x => {
    const off = !!(x.cheat || x.banned || x.hidden); // they don't count towards the clan total, same as the leaderboard
    return { name: x.name, tag: pubTag(x.tag), ever: off ? 0 : x.ever, d7: off ? 0 : x.d7, d30: off ? 0 : x.d30, off, boss: x.id === c.owner, online: x.updated > now() - 3 * 60e3, me: x.id === me };
  });
}
function leaveClan(pid, ch, clanId) {
  q("DELETE FROM clan_members WHERE player_id=? AND channel=?").run(pid, ch);
  const c = q("SELECT owner FROM clans WHERE id=?").get(clanId);
  const left = q("SELECT player_id FROM clan_members WHERE clan_id=? ORDER BY joined LIMIT 1").get(clanId);
  if (!left) { q("DELETE FROM clans WHERE id=?").run(clanId); q("DELETE FROM clan_msgs WHERE clan_id=?").run(clanId); }
  else if (c && c.owner === pid) q("UPDATE clans SET owner=? WHERE id=?").run(left.player_id, clanId); // the longest member becomes boss
}
const BOARDS = ["kaswon", "kaslost", "ever", "d7", "d30", "week", "month", "best", "clicks", "play", "ach", "td", "fish", "mafia", "ski", "foot", "pz", "pzr", "ns", "nsfr", "dc", "cod", "bb", "jet", "kas", "dark"];

function loadEnv(f) {
  try {
    for (const line of fs.readFileSync(f, "utf8").split("\n")) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {}
}
if (!ADMIN_PASSWORD) console.warn("ADMIN_PASSWORD is not set, so the /admin page is turned off.");

// ---------- database ----------
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
fs.mkdirSync(BACKUP_DIR, { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(`
PRAGMA journal_mode=WAL;
PRAGMA busy_timeout=5000;
CREATE TABLE IF NOT EXISTS players(
  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE, token_hash TEXT NOT NULL UNIQUE,
  created INTEGER NOT NULL, last_seen INTEGER NOT NULL, banned INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS saves(
  player_id INTEGER NOT NULL, channel TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL,
  PRIMARY KEY(player_id, channel));
CREATE TABLE IF NOT EXISTS scores(
  player_id INTEGER NOT NULL, channel TEXT NOT NULL, ever REAL NOT NULL DEFAULT 0, best REAL NOT NULL DEFAULT 0,
  clicks REAL NOT NULL DEFAULT 0, play REAL NOT NULL DEFAULT 0, asc INTEGER NOT NULL DEFAULT 0, crown REAL NOT NULL DEFAULT 0,
  ach INTEGER NOT NULL DEFAULT 0, cheat INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL,
  PRIMARY KEY(player_id, channel));
CREATE INDEX IF NOT EXISTS scores_ever ON scores(channel, ever DESC);
CREATE INDEX IF NOT EXISTS scores_best ON scores(channel, best DESC);
CREATE INDEX IF NOT EXISTS scores_clicks ON scores(channel, clicks DESC);
CREATE INDEX IF NOT EXISTS scores_play ON scores(channel, play DESC);
CREATE TABLE IF NOT EXISTS flags(
  id INTEGER PRIMARY KEY, player_id INTEGER NOT NULL, channel TEXT NOT NULL, at INTEGER NOT NULL,
  reason TEXT NOT NULL, detail TEXT NOT NULL, reviewed INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS events(
  id INTEGER PRIMARY KEY, at INTEGER NOT NULL, day TEXT NOT NULL, channel TEXT NOT NULL,
  vid TEXT NOT NULL, sid TEXT NOT NULL, type TEXT NOT NULL, name TEXT, secs INTEGER);
CREATE INDEX IF NOT EXISTS events_day ON events(day, channel);
CREATE INDEX IF NOT EXISTS events_sid ON events(sid);
CREATE INDEX IF NOT EXISTS events_at ON events(at);
CREATE TABLE IF NOT EXISTS online_log(at INTEGER NOT NULL, channel TEXT NOT NULL, n INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS online_log_c ON online_log(channel, at);
`);
// newer columns and tables, added to older databases on start (never removes or changes existing data)
const MINI = ["td", "fish", "mafia", "ski", "foot", "pz", "pzr", "ns", "nsfr", "dc", "cod", "bb", "jet", "kas", "dark"];
function addCol(table, col, def) { if (!db.prepare(`PRAGMA table_info(${table})`).all().some(c => c.name === col)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`); }
addCol("players", "tag", "TEXT");
addCol("players", "can_rename", "INTEGER NOT NULL DEFAULT 0");
addCol("players", "vid", "TEXT"); // the anonymous device id it was made on: up to 3 accounts per device
addCol("players", "name_changed", "INTEGER NOT NULL DEFAULT 0"); // when the player last changed their own name
addCol("saves", "rev", "INTEGER NOT NULL DEFAULT 0"); // goes up when a moderator restores a save
addCol("saves", "ver", "INTEGER NOT NULL DEFAULT 0"); // goes up on every save
addCol("saves", "usid", "TEXT"); // random id the device gave its last upload, so it can tell its own upload apart
for (const m of MINI) addCol("scores", m, "REAL NOT NULL DEFAULT 0");
db.exec(`
CREATE TABLE IF NOT EXISTS save_history(
  id INTEGER PRIMARY KEY, player_id INTEGER NOT NULL, channel TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL,
  ever REAL NOT NULL DEFAULT 0, play REAL NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS save_history_p ON save_history(player_id, channel, id);
CREATE TABLE IF NOT EXISTS periods(
  player_id INTEGER NOT NULL, channel TEXT NOT NULL, period TEXT NOT NULL, start REAL NOT NULL, cur REAL NOT NULL,
  PRIMARY KEY(player_id, channel, period));
CREATE INDEX IF NOT EXISTS periods_c ON periods(channel, period);
CREATE TABLE IF NOT EXISTS live(key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS feedback(
  id INTEGER PRIMARY KEY, at INTEGER NOT NULL, channel TEXT NOT NULL, player_id INTEGER, vid TEXT NOT NULL,
  kind TEXT NOT NULL, text TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS clans(
  id INTEGER PRIMARY KEY, channel TEXT NOT NULL, name TEXT NOT NULL COLLATE NOCASE, tag TEXT NOT NULL, motto TEXT NOT NULL DEFAULT '',
  owner INTEGER NOT NULL, created INTEGER NOT NULL, UNIQUE(channel, name));
CREATE TABLE IF NOT EXISTS clan_members(
  player_id INTEGER NOT NULL, channel TEXT NOT NULL, clan_id INTEGER NOT NULL, joined INTEGER NOT NULL,
  PRIMARY KEY(player_id, channel));
CREATE INDEX IF NOT EXISTS clan_members_c ON clan_members(clan_id);
CREATE TABLE IF NOT EXISTS clan_msgs(id INTEGER PRIMARY KEY, clan_id INTEGER NOT NULL, player_id INTEGER NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS clan_msgs_c ON clan_msgs(clan_id, id);
CREATE TABLE IF NOT EXISTS mkt(
  channel TEXT NOT NULL, player_id INTEGER NOT NULL, sym TEXT NOT NULL, imp REAL NOT NULL, at INTEGER NOT NULL,
  PRIMARY KEY(channel, player_id, sym));
`);
addCol("scores", "kasnet", "REAL NOT NULL DEFAULT 0");
addCol("clans", "pass_hash", "TEXT"); // joining a clan needs its password; clans without one can't take new members
// prediction market: play-money Dueck Bucks live here on the server, never in a save, so betting can't touch game progress
db.exec(`
CREATE TABLE IF NOT EXISTS pm_wallets(
  player_id INTEGER NOT NULL, channel TEXT NOT NULL, bal REAL NOT NULL, daily TEXT NOT NULL DEFAULT '',
  gift_day TEXT NOT NULL DEFAULT '', gift_out REAL NOT NULL DEFAULT 0, created INTEGER NOT NULL, PRIMARY KEY(player_id, channel));
CREATE TABLE IF NOT EXISTS pm_markets(
  id INTEGER PRIMARY KEY, channel TEXT NOT NULL, question TEXT NOT NULL, cat TEXT NOT NULL, opts TEXT NOT NULL, qty TEXT NOT NULL,
  b REAL NOT NULL, closes INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'open', winner INTEGER, created INTEGER NOT NULL, settled INTEGER);
CREATE INDEX IF NOT EXISTS pm_markets_c ON pm_markets(channel, status);
CREATE TABLE IF NOT EXISTS pm_pos(
  market_id INTEGER NOT NULL, player_id INTEGER NOT NULL, opt INTEGER NOT NULL, shares REAL NOT NULL, spent REAL NOT NULL,
  PRIMARY KEY(market_id, player_id, opt));
CREATE TABLE IF NOT EXISTS pm_trades(id INTEGER PRIMARY KEY, market_id INTEGER NOT NULL, player_id INTEGER NOT NULL, opt INTEGER NOT NULL, shares REAL NOT NULL, bucks REAL NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS pm_trades_m ON pm_trades(market_id);
CREATE TABLE IF NOT EXISTS pm_gifts(id INTEGER PRIMARY KEY, channel TEXT NOT NULL, from_id INTEGER NOT NULL, to_id INTEGER NOT NULL, amt REAL NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS pm_gifts_to ON pm_gifts(to_id, channel, id);
CREATE TABLE IF NOT EXISTS pm_hist(market_id INTEGER NOT NULL, at INTEGER NOT NULL, p TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS pm_hist_m ON pm_hist(market_id, at);
`);
addCol("players", "trusted", "INTEGER NOT NULL DEFAULT 0");
addCol("players", "fake", "REAL"); // fake players made on the admin page: NULL = real, >0 = stays that many times the real #1, <0 = a fixed score of -fake // an admin checked them: the "impossible jump" notes stop
addCol("pm_wallets", "gift_in_day", "TEXT NOT NULL DEFAULT ''"); // Bucks received as gifts today, so many sock accounts can't pile Bucks onto one
addCol("pm_wallets", "gift_in", "REAL NOT NULL DEFAULT 0");
addCol("pm_markets", "src", "TEXT"); // where an automatic market came from, e.g. espn:nfl:401873087
addCol("pm_markets", "meta", "TEXT"); // teams, live score, the bookmakers' odds, and where players last left the price
addCol("pm_markets", "starts", "INTEGER");
db.exec("CREATE TABLE IF NOT EXISTS usage(hour INTEGER NOT NULL, route TEXT NOT NULL, n INTEGER NOT NULL, bin REAL NOT NULL, bout REAL NOT NULL, PRIMARY KEY(hour, route))");
db.exec("CREATE UNIQUE INDEX IF NOT EXISTS pm_markets_src ON pm_markets(src) WHERE src IS NOT NULL");
const q = sql => db.prepare(sql);
// Pizzeria used to be one board (the higher of Classic and Rush). It's two now, so every stored save fills
// in its Classic (pz) and Rush (pzr) scores once, here, instead of waiting for each player's next save.
if (!q("SELECT 1 FROM live WHERE key='pzSplit'").get()) {
  const up = q("UPDATE scores SET pz=?, pzr=? WHERE player_id=? AND channel=?");
  const n = v => (typeof v === "number" && isFinite(v) && v > 0 ? v : 0);
  for (const r of q("SELECT player_id, channel, data FROM saves").all()) {
    try { const z = JSON.parse(r.data).pz || {}; up.run(n(z.bc), n(z.br), r.player_id, r.channel); } catch {}
  }
  q("INSERT INTO live(key,value) VALUES('pzSplit','true')").run();
}
// AutoClicker tags got switched to "shown to everyone" without the admin meaning to, so they're hidden again once here.
// After this, only the admin page's clearly labelled button shows them to players.
if (!q("SELECT 1 FROM live WHERE key='autoTagReset'").get()) {
  q("INSERT INTO live(key,value) VALUES('showAutoTag','false') ON CONFLICT(key) DO UPDATE SET value='false'").run();
  q("INSERT INTO live(key,value) VALUES('autoTagReset','true')").run();
}

// Bennett Treacy's save was edited (casino losses of 8e297 against 6e128 ever made), so he's marked once here.
if (!q("SELECT 1 FROM live WHERE key='cheaterBennett'").get()) {
  q("UPDATE players SET tag='Cheater', trusted=0 WHERE name='Bennett Treacy' COLLATE NOCASE AND fake IS NULL").run();
  q("INSERT INTO live(key,value) VALUES('cheaterBennett','true')").run();
}
// Aiden Segna's save was edited too (41 to 9.75e223 Duecks in 42s, casino winnings with nothing ever made).
if (!q("SELECT 1 FROM live WHERE key='cheaterAiden'").get()) {
  q("UPDATE players SET tag='Cheater', trusted=0 WHERE name='Aiden Segna' COLLATE NOCASE AND fake IS NULL").run();
  q("INSERT INTO live(key,value) VALUES('cheaterAiden','true')").run();
}

// ---------- helpers ----------
const now = () => Date.now();
const day = t => new Date(t).toISOString().slice(0, 10);
const sha = s => crypto.createHash("sha256").update(s).digest("hex");
const num = v => (typeof v === "number" && isFinite(v) ? v : 0);
const isId = s => typeof s === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(s);

function send(res, code, body, headers = {}) {
  const isStr = typeof body === "string";
  let out = Buffer.from(isStr ? body : JSON.stringify(body));
  const h = { "Content-Type": isStr ? "text/html; charset=utf-8" : "application/json", "Cache-Control": "no-store", ...headers };
  // squeeze anything bigger than 1 KB (every browser can unsqueeze it); leaderboards and markets shrink to about a fifth
  if (out.length > 1024 && /\bgzip\b/.test(String(res.req && res.req.headers["accept-encoding"] || ""))) { out = zlib.gzipSync(out, { level: 6 }); h["Content-Encoding"] = "gzip"; h.Vary = h.Vary ? h.Vary + ", Accept-Encoding" : "Accept-Encoding"; }
  res.writeHead(code, h);
  res.end(out);
}

// ---------- data usage: every byte in and out of the server, counted per hour and per kind of request ----------
// Counted from the connection itself, so headers are included, not just the data. "In" is what reached the
// Mac mini (players' uploads), "out" is what it sent (players' downloads). Kept for 90 days.
const useMem = new Map();
function addUse(route, bin, bout) {
  if (!(bin > 0) && !(bout > 0)) return;
  const hour = Math.floor(now() / 3600e3) * 3600e3, k = hour + "|" + route;
  let u = useMem.get(k); if (!u) useMem.set(k, u = { hour, route, n: 0, bin: 0, bout: 0 });
  u.n++; u.bin += bin || 0; u.bout += bout || 0;
}
function meter(req, res, route) {
  const s = req.socket; let done = false;
  const fin = () => { if (done) return; done = true;
    const r = s.bytesRead, w = s.bytesWritten, dr = r - (s._useR || 0), dw = w - (s._useW || 0); s._useR = r; s._useW = w;
    addUse(route, dr, dw); };
  res.on("finish", fin); res.on("close", fin);
}
function flushUse() {
  if (!useMem.size) return;
  const st = q(`INSERT INTO usage(hour,route,n,bin,bout) VALUES(?,?,?,?,?) ON CONFLICT(hour,route) DO UPDATE SET n=n+excluded.n, bin=bin+excluded.bin, bout=bout+excluded.bout`);
  db.exec("BEGIN");
  try { for (const u of useMem.values()) st.run(u.hour, u.route, u.n, u.bin, u.bout); db.exec("COMMIT"); useMem.clear(); }
  catch (e) { db.exec("ROLLBACK"); console.error("usage save failed:", e.message); }
}
setInterval(flushUse, 60e3).unref();
// low usage mode, switched on and off from the admin page: the game checks the server less often and gets smaller answers
let LOW_USAGE = (() => { try { const r = db.prepare("SELECT value FROM live WHERE key='lowUsage'").get(); return !!r && r.value === "true"; } catch { return false; } })();
function clientIp(req) {
  // the tunnel adds the real visitor address; it is only used for rate limits and is never stored
  return String(req.headers["cf-connecting-ip"] || (req.headers["x-forwarded-for"] || "").split(",")[0] || req.socket.remoteAddress || "").trim();
}
function readBody(req, limit) {
  return new Promise((ok, bad) => {
    let size = 0; const parts = [], gz = String(req.headers["content-encoding"] || "").toLowerCase() === "gzip";
    req.on("data", c => { size += c.length; if (size > limit) { bad(Object.assign(new Error("too big"), { code: 413 })); req.destroy(); } else parts.push(c); });
    req.on("end", () => {
      let buf = Buffer.concat(parts);
      // squeezed uploads (saves) are unsqueezed here, with the same size limit on what comes out
      if (gz && buf.length) { try { buf = zlib.gunzipSync(buf, { maxOutputLength: limit }); } catch (e) { return bad(Object.assign(new Error("bad gzip"), { code: e.code === "ERR_BUFFER_TOO_LARGE" || e instanceof RangeError ? 413 : 400 })); } }
      try { ok(buf.length ? JSON.parse(buf.toString("utf8")) : {}); } catch { bad(Object.assign(new Error("bad json"), { code: 400 })); } });
    req.on("error", bad);
  });
}

// simple in-memory rate limits: [max requests, per this many ms]
// per player: save, load. Per internet address (a whole house or school shares one): event, board, adminFail, set high on purpose.
const LIMITS = { pm: [60, 60e3], save: [30, 60e3], load: [30, 60e3], chat: [20, 60e3], clan: [30, 60e3], clanpw: [10, 3600e3], mkt: [60, 60e3], feedback: [5, 3600e3], event: [3000, 60e3], board: [1500, 60e3], adminFail: [10, 900e3], register: [500, 3600e3] };
const hits = new Map();
function limited(kind, key) {
  // if the tunnel didn't pass the visitor's address, everyone looks the same; skip the limit rather than block real players
  if (key === "" || key === "127.0.0.1" || key === "::1" || key === "::ffff:127.0.0.1") return false;
  const [max, win] = LIMITS[kind], k = kind + "|" + key, t = now();
  let h = hits.get(k);
  if (!h || t - h.start > win) { h = { start: t, n: 0 }; hits.set(k, h); }
  return ++h.n > max;
}
setInterval(() => { const t = now(); for (const [k, h] of hits) if (t - h.start > 3600e3) hits.delete(k); }, 600e3).unref();

function auth(req) {
  const m = String(req.headers.authorization || "").match(/^Bearer ([A-Za-z0-9_-]{20,100})$/);
  if (!m) return null;
  const p = q("SELECT * FROM players WHERE token_hash=?").get(sha(m[1]));
  if (p) q("UPDATE players SET last_seen=? WHERE id=?").run(now(), p.id);
  return p || null;
}

// ---------- names ----------
function cleanName(n) {
  n = String(n || "").normalize("NFKC").replace(/\s+/g, " ").trim();
  if (!/^[A-Za-z0-9 _.-]{3,16}$/.test(n)) return { err: "Names are 3 to 16 letters, numbers, spaces, dots, dashes or underscores." };
  if (isBadName(n)) return { err: "That name isn't allowed. Please pick a different one." };
  return { name: n };
}

// ---------- anti-cheat ----------
// Nothing here ever bans, hides or changes anyone by itself, so it can't punish an innocent player.
// It only writes a note on the admin page, with the innocent explanations next to it, and a person decides.
function stats(save) {
  return {
    ever: num(save.ever != null ? save.ever : save.all), best: num(save.best), clicks: num(save.clicks), play: num(save.play),
    asc: Math.floor(num(save.asc)), crown: num(save.crown), ach: Array.isArray(save.ach) ? save.ach.length : 0, cheat: save.cheat ? 1 : 0,
    // mini-game records, read from the save the same way the game shows them
    td: Math.max(0, ...(Array.isArray(o(save.td).best) ? o(save.td).best.map(num) : [0])),
    fish: num(o(save.fish).best), mafia: num(o(save.mafia).jobs), ski: num(o(save.ski).best), foot: num(o(save.foot).titles),
    pz: num(o(save.pz).bc), pzr: num(o(save.pz).br), ns: num(o(save.ns).wins), nsfr: num(o(o(save.ns).fr).esc), dc: num(o(save.dc).days), cod: num(o(save.cod).best), bb: num(o(save.bb).best), jet: num(o(save.jet).best), kas: num(o(save.kas).best), dark: num(o(save.dark).t),
    kasnet: typeof o(save.kas).net === "number" && isFinite(save.kas.net) ? save.kas.net : 0,
  };
}
const o = v => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
function addFlag(pid, ch, reason, detail) {
  if (q("SELECT 1 FROM flags WHERE player_id=? AND channel=? AND reason=? AND reviewed=0").get(pid, ch, reason)) return;
  q("INSERT INTO flags(player_id,channel,at,reason,detail) VALUES(?,?,?,?,?)").run(pid, ch, now(), reason, detail);
}
function checkSave(pid, ch, save, st, prev, player) {
  const broken = ["d", "total", "all", "ever", "best", "clicks", "play"].filter(k => save[k] != null && (typeof save[k] !== "number" || !isFinite(save[k]) || save[k] < 0));
  if (broken.length) addFlag(pid, ch, "broken numbers", `These numbers are not normal positive numbers: ${broken.join(", ")}. Could be save editing, or a game bug.`);
  if (newRules(ch) && player && !player.trusted && !st.cheat) checkJumps(pid, ch, st, prev);
  if (!prev) return;
  const dt = (now() - prev.updated) / 1000, dplay = st.play - prev.play, dclicks = st.clicks - prev.clicks;
  // play time only grows while the game is open, at most one second per real second
  if (dt > 0 && dplay > dt + 300) { addFlag(pid, ch, "time travel", `Play time went up ${Math.round(dplay)}s in ${Math.round(dt)}s of real time. Innocent if they imported a save or played on two devices.`); return; }
  // AutoClicker tag. Only taps on the face count as clicks (holding a key doesn't), and the speed is
  // averaged over at least 20 seconds using whichever is LONGER, play time or real time, so it can only
  // come out lower than the truth. Fast humans manage about 15 a second in short bursts; this needs 30+.
  if (dplay >= 20 && dplay <= dt + 60 && dclicks > 0) {
    const cps = dclicks / Math.max(dplay, dt);
    if (cps >= AUTOCLICK_CPS) {
      const p = q("SELECT tag FROM players WHERE id=?").get(pid);
      if (!p.tag) {
        q("UPDATE players SET tag='AutoClicker' WHERE id=?").run(pid);
        addFlag(pid, ch, "AutoClicker tag", `Tagged automatically: ${Math.round(cps)} clicks per second averaged over ${Math.round(Math.max(dplay, dt))}s. Remove the tag here if it's wrong.`);
      }
    }
  }
}

// "Impossible jump" notes. Like everything above, these only write a note for the admin page: the player
// stays on the boards and nothing in their save changes. Pressing Trust on the admin page stops them for that player.
// The game has no fixed top speed (Laurels and Crowns keep multiplying production), so instead of one
// "max Duecks per second" for everyone, each save is compared with the SAME player's last save on the server:
//   casino:     one bet can pay at most 500x its stake (a jackpot on all 5 slot lines), and you can't bet more
//               than you have, so a lucky bet can multiply what you'd made by about 500. Allowed: 1,000x.
//   production: golden Duecks (x7 production, x777 clicks), admin events (up to x7), combos (up to x3) and
//               mini-game prizes (the biggest is about 30,000 seconds of production for a hard tower-defence win).
//               Allowed: 100,000 seconds of the player's best Duecks-per-second for every real second.
//   offline:    the game pays at most 7 days at 75% of production. Allowed: 7 full days at their best.
// Honest play can't get near that. Playing offline (or on another device) for a long time without the server
// seeing it, or loading an old save from a file, can, and the note says so.
const JUMP = { casino: 1000, burst: 1e5, offline: 7 * 86400, floor: 1e9, ahead: 10 };
const JUMP_REASONS = ["impossible jump", "numbers don't add up", "new account, straight into the top 10", "far ahead of everyone"];
// every leaderboard number, and how to read it from a scores row (kaslost is the casino loss, so it's -kasnet)
const BOARD_COLS = { ever: "Duecks made", best: "best per second", clicks: "clicks", play: "play time", ach: "trophies", td: "Tower Defense", fish: "fishing",
  mafia: "Mafia jobs", ski: "skiing", foot: "football titles", pz: "Pizzeria Classic", pzr: "Pizzeria Rush", ns: "Night Shift", nsfr: "Night Shift free roam", dc: "Dueckcraft days", cod: "Call of Dueck survival wave", bb: "Dueck Blast", jet: "Espresso Jet", kas: "casino biggest win", dark: "Helen Keller Simulator time", kasnet: "casino winnings", "-kasnet": "casino losses" };
const colVal = (row, c) => c === "-kasnet" ? -(row.kasnet || 0) : row[c] || 0;
function checkJumps(pid, ch, st, prev) {
  const f = n => big(n);
  // casino winnings are counted into Duecks made, and you can't lose Duecks you never had
  const bad = [];
  if (Math.abs(st.kasnet) > st.ever + 1) bad.push(`casino ${st.kasnet > 0 ? "winnings" : "losses"} ${f(Math.abs(st.kasnet))} are more than all the Duecks they've ever made (${f(st.ever)})`);
  if (st.kas > st.ever + 1) bad.push(`their biggest casino win ${f(st.kas)} is more than all the Duecks they've ever made (${f(st.ever)})`);
  if (bad.length) addFlag(pid, ch, "numbers don't add up", `In their save, ${bad.join("; ")}. A real game can't do that, so the save was probably edited.`);
  if (prev) {
    const dt = Math.max(0, (now() - prev.updated) / 1000);
    const ceiling = prev.ever * JUMP.casino + prev.best * (JUMP.burst * dt + JUMP.offline) + JUMP.floor;
    if (st.ever > ceiling) addFlag(pid, ch, "impossible jump", `Duecks made went from ${f(prev.ever)} to ${f(st.ever)} in ${dur(dt)}. Their best was ${f(prev.best)}/sec, so even the luckiest play tops out around ${f(ceiling)}. ` +
      `Innocent if they played for a long time offline or on another device, or loaded an old save. Press Trust if it looks fine.`);
  } else {
    // a brand-new account's first save: importing a game played before joining is normal, so only the very top is noted
    const others = q("SELECT COUNT(*) AS n FROM scores WHERE channel=? AND player_id<>?").get(ch, pid).n;
    const above = q("SELECT COUNT(*) AS n FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.player_id<>? AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND p.fake IS NULL AND s.ever>=?").get(ch, pid, st.ever).n;
    if (others >= 20 && above < 10 && st.ever > JUMP.floor) addFlag(pid, ch, "new account, straight into the top 10", `Their very first save already has ${f(st.ever)} Duecks made (#${above + 1}). ` +
      `Often a real game played before joining the leaderboard. Press Trust if it looks fine.`);
  }
  // far ahead of everyone else on any board, however they got there
  const cols = Object.keys(BOARD_COLS).filter(c => colVal(st, c) > 0 && (!prev || colVal(st, c) > colVal(prev, c)));
  if (cols.length) {
    const top = q(`SELECT ${Object.keys(BOARD_COLS).filter(c => c !== "-kasnet").map(c => `MAX(s.${c}) AS ${c}`).join(",")}, -MIN(s.kasnet) AS neg
      FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.player_id<>? AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND p.fake IS NULL AND ${notCheat}`).get(ch, pid);
    const best = c => c === "-kasnet" ? top.neg || 0 : top[c] || 0;
    const far = cols.filter(c => best(c) > 0 && colVal(st, c) > best(c) * JUMP.ahead);
    if (far.length) addFlag(pid, ch, "far ahead of everyone", `More than ${JUMP.ahead}x the next player on: ${far.map(c => `${BOARD_COLS[c]} (${c === "play" ? dur(colVal(st, c)) : f(colVal(st, c))} vs ${c === "play" ? dur(best(c)) : f(best(c))})`).join(", ")}. ` +
      `Could just be a very good player. Press Trust if it looks fine.`);
  }
}

// ---------- 7- and 30-day boards: each day keeps where a player started and ended ----------
function trackPeriods(pid, ch, ever) {
  // one row per player per day; the 7- and 30-day boards add up the days in their window
  for (const per of ["d" + day(now())]) {
    // the first save in a period sets the starting point; if a save is wiped, the start moves down with it
    q(`INSERT INTO periods(player_id,channel,period,start,cur) VALUES(?,?,?,?,?)
       ON CONFLICT(player_id,channel,period) DO UPDATE SET cur=excluded.cur, start=MIN(start, excluded.cur)`).run(pid, ch, per, ever, ever);
  }
}

// ---------- save history: so no progress is ever lost for good ----------
// Before a save is replaced, the old one is kept if the last kept copy is over an hour old, or if the new
// save has less progress than the old one. The newest 48 copies per player are kept.
function keepHistory(pid, ch, old, oldStats) {
  const last = q("SELECT updated FROM save_history WHERE player_id=? AND channel=? ORDER BY id DESC LIMIT 1").get(pid, ch);
  return { pid, ch, old, oldStats, due: !last || now() - last.updated > 3600e3 };
}
function writeHistory(h, newEver) {
  if (!h.old || !(h.due || newEver < h.oldStats.ever)) return;
  q("INSERT INTO save_history(player_id,channel,data,updated,ever,play) VALUES(?,?,?,?,?,?)").run(h.pid, h.ch, h.old.data, h.old.updated, h.oldStats.ever, h.oldStats.play);
  q(`DELETE FROM save_history WHERE player_id=? AND channel=? AND id NOT IN
     (SELECT id FROM save_history WHERE player_id=? AND channel=? ORDER BY id DESC LIMIT 48)`).run(h.pid, h.ch, h.pid, h.ch);
}
function writeScores(pid, ch, st, t) {
  const cols = ["ever", "best", "clicks", "play", "asc", "crown", "ach", "cheat", ...MINI, "kasnet"];
  q(`INSERT INTO scores(player_id,channel,${cols.join(",")},updated) VALUES(?,?,${cols.map(() => "?").join(",")},?)
     ON CONFLICT(player_id,channel) DO UPDATE SET ${cols.map(c => `${c}=excluded.${c}`).join(",")},updated=excluded.updated`)
    .run(pid, ch, ...cols.map(c => st[c]), t);
}
function getLive(ch) {
  const r = k => { const v = q("SELECT value FROM live WHERE key=?").get(k + ":" + ch); return v ? JSON.parse(v.value) : null; };
  const ev = r("event");
  return { announce: r("announce"), event: ev && ev.ends > now() ? ev : null, cheaters: cheaterNames(ch), low: LOW_USAGE, gz: true };
}

// ---------- prediction market ----------
// Prices come from a standard market maker (LMSR): buying an answer makes it dearer, and each share of the
// winning answer pays 1 Buck. b is how much Bucks it takes to move the price; bigger b moves slower.
const PM = { start: 500, daily: 100, giftDay: 200, maxIn: 1000, maxBuy: 500, liq: { low: 150, mid: 400, high: 1000 }, cats: ["General", "Sports", "Dueck", "Clans", "School"] };
const lmsr = {
  prices(qty, b) { const m = Math.max(...qty), e = qty.map(x => Math.exp((x - m) / b)), s = e.reduce((a, c) => a + c, 0); return e.map(x => x / s); },
  buy(qty, b, i, bucks) { const pr = lmsr.prices(qty, b)[i]; return b * Math.log(1 + (Math.exp(bucks / b) - 1) / pr); }, // shares you get
  sell(qty, b, i, sh) { const pr = lmsr.prices(qty, b)[i]; return -b * Math.log(1 - pr + pr * Math.exp(-sh / b)); }, // Bucks you get back
};
function pmWallet(pid, ch) {
  let w = q("SELECT * FROM pm_wallets WHERE player_id=? AND channel=?").get(pid, ch);
  if (!w) { q("INSERT INTO pm_wallets(player_id,channel,bal,created) VALUES(?,?,?,?)").run(pid, ch, PM.start, now()); w = q("SELECT * FROM pm_wallets WHERE player_id=? AND channel=?").get(pid, ch); }
  return w;
}
const pmState = m => m.status === "open" ? (m.closes > now() ? "open" : "wait") : m.status === "void" ? "void" : "done";
function pmView(m, pid, long) {
  const opts = JSON.parse(m.opts), qty = JSON.parse(m.qty), pr = lmsr.prices(qty, m.b), st = pmState(m);
  const v = q("SELECT COALESCE(SUM(ABS(bucks)),0) AS vol, COUNT(DISTINCT player_id) AS n FROM pm_trades WHERE market_id=?").get(m.id);
  const mine = pid ? q("SELECT opt, shares, spent FROM pm_pos WHERE market_id=? AND player_id=?").all(m.id, pid).map(x => ({
    opt: x.opt, shares: x.shares, spent: x.spent, worth: st === "open" ? lmsr.sell(qty, m.b, x.opt, x.shares) : st === "done" ? (x.opt === m.winner ? x.shares : 0) : x.spent })) : [];
  const meta = m.meta ? JSON.parse(m.meta) : {};
  // price history for the charts (24 points on cards, 200 on a market's own page), ending with the price now
  const N = long ? (LOW_USAGE ? 80 : 200) : (LOW_USAGE ? 8 : 24);
  let rows = q("SELECT at, p FROM pm_hist WHERE market_id=? ORDER BY at").all(m.id);
  if (rows.length > N - 1) { const k = (rows.length - 1) / (N - 2); rows = Array.from({ length: N - 1 }, (_, j) => rows[Math.round(j * k)]); }
  const hist = rows.map(r => JSON.parse(r.p)), histT = rows.map(r => r.at);
  if (st === "open" || st === "wait") { hist.push(pr.map(x => Math.round(x * 1000) / 1000)); histT.push(now()); }
  const sport = m.src ? { league: meta.league, teams: meta.teams, live: meta.state, detail: meta.detail, starts: m.starts } : null;
  return { id: m.id, q: m.question, cat: m.cat, opts: opts.map((name, i) => ({ name, p: pr[i] })), qty, b: m.b, closes: m.closes, state: st, winner: m.winner, vol: v.vol, traders: v.n, mine, sport, hist, histT: long ? histT : undefined, created: m.created };
}
// after a player trades, that's where the price "should" be: the house's made-up bets wobble around it
function pmAnchor(m, qty) { const meta = m.meta ? JSON.parse(m.meta) : {}; meta.anchor = lmsr.prices(qty, m.b); return JSON.stringify(meta); }
function pmHist(id, pr, force) {
  const last = q("SELECT at FROM pm_hist WHERE market_id=? ORDER BY at DESC LIMIT 1").get(id);
  if (force || !last || now() - last.at > 15 * 60e3) q("INSERT INTO pm_hist(market_id,at,p) VALUES(?,?,?)").run(id, now(), JSON.stringify(pr.map(x => Math.round(x * 1000) / 1000)));
}
const seedQty = (fair, b) => fair.map(x => b * Math.log(x)); // makes the opening prices equal these chances
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
// The house makes small made-up bets every few minutes so prices are never flat, even before anyone bets.
// They only move the price (never anyone's Bucks), nudge it toward where players last left it, and for
// sports a quarter of the way toward the bookmakers' odds. They don't count as volume or as a player.
function houseTick() {
  const t = now();
  for (const m of q("SELECT * FROM pm_markets WHERE status='open' AND closes>?").all(t)) {
    try {
      const qty = JSON.parse(m.qty), meta = m.meta ? JSON.parse(m.meta) : {}, p = lmsr.prices(qty, m.b), n = p.length;
      const anchor = meta.anchor && meta.anchor.length === n ? meta.anchor : p, fair = meta.fair && meta.fair.length === n ? meta.fair : anchor;
      const i = crypto.randomInt(n), goal = .75 * anchor[i] + .25 * fair[i];
      let target = p[i] + (goal - p[i]) * .35 + gauss() * .012;
      target = Math.min(.97, Math.max(.03, Math.min(p[i] + .03, Math.max(p[i] - .03, target))));
      qty[i] += m.b * Math.log(target * (1 - p[i]) / (p[i] * (1 - target)));
      q("UPDATE pm_markets SET qty=? WHERE id=?").run(JSON.stringify(qty), m.id);
      pmHist(m.id, lmsr.prices(qty, m.b));
    } catch (e) { console.error("house bet failed:", e.message); }
  }
}

// ---------- automatic sports markets, from ESPN's free scoreboard feed (US leagues only) ----------
// Only games that haven't started get a market. Betting closes at kick-off, and the market pays out by
// itself when the game is final (a tie, postponement or cancellation refunds everyone).
const SPORTS_BASE = process.env.SPORTS_BASE || "https://site.api.espn.com/apis/site/v2/sports";
const SPORTS_CHS = ["main", "beta"], SPORT_B = 300; // each game gets its own market in the main game and in the beta
const LEAGUES = {
  nfl: { name: "NFL", path: "football/nfl", days: 7 },
  nba: { name: "NBA", path: "basketball/nba", days: 2 },
  nhl: { name: "NHL", path: "hockey/nhl", days: 2 },
  mlb: { name: "MLB", path: "baseball/mlb", days: 2 },
  ncaaf: { name: "College Football", path: "football/college-football", days: 7, ranked: true }, // only games with a top-25 team
  ncaam: { name: "College Basketball", path: "basketball/mens-college-basketball", days: 2, ranked: true },
};
const pmLeagues = () => { const r = q("SELECT value FROM live WHERE key='pmLeagues'").get(); return r ? JSON.parse(r.value) : Object.keys(LEAGUES); };
const ymd = t => new Date(t - 5 * 3600e3).toISOString().slice(0, 10).replace(/-/g, ""); // ESPN's days are US Eastern
const mlProb = v => { v = String(v == null ? "" : v).toUpperCase(); if (v === "EVEN") return .5; const x = parseFloat(v); return !isFinite(x) || x === 0 ? null : x < 0 ? -x / (-x + 100) : 100 / (x + 100); };
const recPct = c => { const r = (c.records || []).find(x => x.type === "total") || (c.records || [])[0], mm = r && String(r.summary).match(/(\d+)-(\d+)(?:-(\d+))?/);
  return mm ? (+mm[1] + (+mm[3] || 0) / 2 + 2) / (+mm[1] + +mm[2] + (+mm[3] || 0) + 4) : .5; };
function fairOdds(comp, draw) {
  const home = comp.competitors.find(c => c.homeAway === "home"), away = comp.competitors.find(c => c.homeAway === "away");
  const o = (comp.odds || [])[0] || {}, ml = o.moneyline || {};
  const line = side => mlProb(ml[side] && (ml[side].close || ml[side].open || {}).odds) ?? mlProb(o[side + "TeamOdds"] && o[side + "TeamOdds"].moneyLine);
  let a = line("away"), h = line("home"), d = draw ? (mlProb(ml.draw && (ml.draw.close || ml.draw.open || {}).odds) ?? mlProb(o.drawOdds && o.drawOdds.moneyLine)) : 0;
  if (a == null || h == null || d == null) {
    // no betting line yet: guess from the teams' records, with a little home advantage
    const pa = recPct(away), ph = recPct(home), x = ph * (1 - pa), y = pa * (1 - ph);
    h = Math.min(.88, Math.max(.12, (x + y ? x / (x + y) : .5) + (comp.neutralSite ? 0 : .04))); a = 1 - h; d = 0;
    if (draw) { d = .26; h *= .74; a *= .74; }
  }
  const sum = a + h + d; // bookmakers' chances add up to a bit over 100%, so scale them back
  return (draw ? [h, d, a] : [a, h]).map(x => Math.min(.95, Math.max(.05, x / sum)));
}
function sportsEvent(k, L, e) { for (const ch of SPORTS_CHS) sportsEventIn(ch, k, L, e); }
function sportsEventIn(ch, k, L, e) {
  const comp = e.competitions && e.competitions[0];
  if (!comp || !comp.competitors || comp.competitors.length !== 2) return;
  const home = comp.competitors.find(c => c.homeAway === "home"), away = comp.competitors.find(c => c.homeAway === "away");
  if (!home || !away) return;
  const src = ch === "beta" ? `espn:${k}:${e.id}` : `espn:${k}:${e.id}:${ch}`, st = e.status.type, start = Date.parse(e.date), t = now();
  const team = c => ({ name: c.team.shortDisplayName || c.team.name || c.team.displayName, full: c.team.displayName || c.team.name, abbr: c.team.abbreviation || "",
    color: /^[0-9a-f]{6}$/i.test(c.team.color || "") ? c.team.color : "555555", rec: (((c.records || []).find(x => x.type === "total") || (c.records || [])[0]) || {}).summary || "",
    rank: c.curatedRank && c.curatedRank.current <= 25 ? c.curatedRank.current : 0, score: st.state === "pre" || c.score == null ? null : +c.score || 0 });
  const teams = L.draw ? [team(home), team(away)] : [team(away), team(home)];
  const m = q("SELECT * FROM pm_markets WHERE src=?").get(src);
  const dead = ["STATUS_POSTPONED", "STATUS_CANCELED", "STATUS_FORFEIT"].includes(st.name);
  if (!m) {
    if (st.state !== "pre" || dead || !(start > t + 5 * 60e3)) return; // only games that haven't started
    if (L.ranked && !teams.some(x => x.rank)) return;
    const fair = fairOdds(comp, L.draw);
    const opts = L.draw ? [teams[0].name, "Draw", teams[1].name] : [teams[0].name, teams[1].name];
    if (new Set(opts).size !== opts.length) return;
    const meta = { league: k, teams, state: st.state, detail: st.shortDetail || "", fair, anchor: fair };
    const r = q("INSERT INTO pm_markets(channel,question,cat,opts,qty,b,closes,created,src,meta,starts) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
      .run(ch, L.draw ? `${teams[0].full} vs ${teams[1].full}` : `${teams[0].full} at ${teams[1].full}`, L.name, JSON.stringify(opts), JSON.stringify(seedQty(fair, SPORT_B)), SPORT_B, start, t, src, JSON.stringify(meta), start);
    pmHist(r.lastInsertRowid, fair, true);
    return;
  }
  if (m.status !== "open") return;
  const meta = JSON.parse(m.meta || "{}");
  Object.assign(meta, { teams, state: st.state, detail: st.shortDetail || st.detail || "" });
  if (dead) { q("UPDATE pm_markets SET meta=? WHERE id=?").run(JSON.stringify(meta), m.id); return pmSettle(m.id, null); }
  if (st.state === "pre") {
    if (comp.odds) meta.fair = fairOdds(comp, L.draw); // the bookmakers' odds move before the game
    const closes = m.closes < m.starts ? m.closes : start; // keep it closed if the admin closed it early
    q("UPDATE pm_markets SET meta=?, closes=?, starts=? WHERE id=?").run(JSON.stringify(meta), closes, start, m.id);
    return;
  }
  q("UPDATE pm_markets SET meta=?, closes=MIN(closes,?) WHERE id=?").run(JSON.stringify(meta), Math.max(start, t - 1), m.id);
  if (st.completed) {
    const hs = +home.score || 0, as = +away.score || 0;
    const win = L.draw ? (hs > as ? 0 : hs < as ? 2 : 1) : hs === as ? null : hs > as ? 1 : 0;
    pmSettle(m.id, win);
  }
}
let sportsBusy = false, sportsLast = { at: 0, games: 0, err: "", fetched: 0 };
const sportsAt = new Map(); // "league|day" -> when that scoreboard was last downloaded
// Downloads one ESPN scoreboard, squeezed, and counts the bytes that actually came over the internet.
function espnGet(url) {
  return new Promise((ok, bad) => {
    const mod = url.startsWith("https:") ? require("node:https") : require("node:http");
    const req = mod.get(url, { headers: { "Accept-Encoding": "gzip, br", "User-Agent": "dueck-server" }, timeout: 15e3 }, res => {
      const parts = []; let wire = 0;
      res.on("data", c => { wire += c.length; parts.push(c); });
      res.on("end", () => {
        addUse("ESPN sports scores (the server downloading)", 300, wire + 500);
        try {
          let buf = Buffer.concat(parts), enc = String(res.headers["content-encoding"] || "");
          if (enc.includes("br")) buf = zlib.brotliDecompressSync(buf); else if (enc.includes("gzip")) buf = zlib.gunzipSync(buf);
          ok({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, text: buf.toString("utf8") });
        } catch (e) { bad(e); }
      });
      res.on("error", bad);
    });
    req.on("timeout", () => req.destroy(new Error("timed out")));
    req.on("error", bad);
  });
}
// How often each scoreboard is downloaded (each is about 5 to 15 KB):
//   a day with a game being played: every 10 minutes (20 in low usage mode), for live scores and payouts.
//     Betting closes at kick-off by the clock, so that needs no download.
//   today and tomorrow: every hour (3 hours in low usage mode), for new games and the bookmakers' odds
//   further ahead (football is listed a week ahead): every 3 hours (6 in low usage mode)
// Nothing else, so quiet days cost almost nothing.
const SPORT_EVERY = () => LOW_USAGE ? { live: 20 * 60e3, near: 3 * 3600e3, far: 6 * 3600e3 } : { live: 10 * 60e3, near: 3600e3, far: 3 * 3600e3 };
async function syncSports(force) {
  if (sportsBusy) return;
  sportsBusy = true;
  const t = now();
  let games = 0, err = "", fetched = 0;
  try {
    const live = new Set(), E = SPORT_EVERY();
    for (const m of q("SELECT src, starts FROM pm_markets WHERE status='open' AND src LIKE 'espn:%' AND starts<=?").all(t + 15 * 60e3))
      live.add(m.src.split(":")[1] + "|" + ymd(m.starts));
    for (const k of pmLeagues()) {
      const L = LEAGUES[k]; if (!L) continue;
      const days = new Map(); // day -> how often (ms)
      for (let i = 0; i <= L.days; i++) days.set(ymd(t + i * 86400e3), i <= 1 ? E.near : E.far);
      for (const x of live) if (x.startsWith(k + "|")) days.set(x.slice(k.length + 1), E.live);
      for (const [d, every] of days) {
        const key = k + "|" + d;
        if (!force && t - (sportsAt.get(key) || 0) < every - 30e3) continue; // (30 s slack so a 10-minute check doesn't slip to 12)
        sportsAt.set(key, t); fetched++;
        let j;
        try {
          const r = await espnGet(`${SPORTS_BASE}/${L.path}/scoreboard?dates=${d}&limit=200`);
          if (!r.ok) { err = `${L.name}: error ${r.status}`; continue; }
          j = JSON.parse(r.text);
        } catch (e) { err = `${L.name}: ${e.message}`; continue; }
        for (const e of j.events || []) { games++; try { sportsEvent(k, L, e); } catch (x) { console.error("sports game failed:", x.message); } }
      }
    }
    for (const [key, at] of sportsAt) if (t - at > 2 * 86400e3) sportsAt.delete(key);
    // games from a league that's no longer offered (e.g. the Premier League) are cancelled and refunded
    for (const m of q("SELECT id, src FROM pm_markets WHERE src LIKE 'espn:%' AND status='open'").all()) if (!LEAGUES[m.src.split(":")[1]]) pmSettle(m.id, null);
    // games the feed lost track of: everyone gets refunded 3 days after the start time
    for (const m of q("SELECT id FROM pm_markets WHERE src IS NOT NULL AND status='open' AND starts<?").all(t - 3 * 86400e3)) pmSettle(m.id, null);
  } finally { sportsBusy = false; if (fetched || force) sportsLast = { at: t, games, err, fetched }; }
}
function pmSettle(id, win) {
  const m = q("SELECT * FROM pm_markets WHERE id=?").get(id);
  if (!m || m.status !== "open") return;
  const n = JSON.parse(m.opts).length, t = now();
  db.exec("BEGIN");
  try {
    for (const x of q("SELECT * FROM pm_pos WHERE market_id=?").all(id)) {
      const pay = win === null ? x.spent : x.opt === win ? x.shares : 0; // void: everyone gets back what they put in
      if (pay > 0) { pmWallet(x.player_id, m.channel); q("UPDATE pm_wallets SET bal=bal+? WHERE player_id=? AND channel=?").run(pay, x.player_id, m.channel); }
    }
    if (win === null) q("UPDATE pm_markets SET status='void', settled=?, closes=MIN(closes,?) WHERE id=?").run(t, t, id);
    else if (win >= 0 && win < n) q("UPDATE pm_markets SET status='resolved', winner=?, settled=?, closes=MIN(closes,?) WHERE id=?").run(win, t, t, id);
    else throw new Error("bad answer");
    db.exec("COMMIT");
  } catch (e) { db.exec("ROLLBACK"); if (e.message !== "bad answer") throw e; }
}

// ---------- fake players (made on the admin page) ----------
// They're ordinary leaderboard rows with no way to log in (their login code is random and thrown away).
// One can have a fixed Duecks score, or stay a set multiple of the best real player (checked every minute).
const realTop = ch => q(`SELECT COALESCE(MAX(s.ever),0) AS v FROM scores s JOIN players p ON p.id=s.player_id
  WHERE s.channel=? AND p.fake IS NULL AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`).get(ch).v;
function fakeScores() {
  const tops = {};
  for (const f of q("SELECT p.id, p.fake, s.channel, s.ever FROM players p JOIN scores s ON s.player_id=p.id WHERE p.fake IS NOT NULL").all()) {
    const v = f.fake > 0 ? Math.round((tops[f.channel] ??= realTop(f.channel)) * f.fake) : -f.fake;
    if (v !== f.ever) q("UPDATE scores SET ever=? WHERE player_id=? AND channel=?").run(v, f.id, f.channel);
  }
}
function addFake(name, chs, fake) {
  const c = cleanName(name); if (c.err && !/^[A-Za-z0-9 _.-]{3,16}$/.test(String(name).trim())) return c.err;
  const nm = c.name || String(name).trim();
  if (q("SELECT 1 FROM players WHERE name=?").get(nm)) return "That name is taken.";
  const r = q("INSERT INTO players(name,token_hash,created,last_seen,fake) VALUES(?,?,?,?,?)").run(nm, sha(crypto.randomBytes(32).toString("hex")), now(), now(), fake);
  for (const ch of chs) writeScores(r.lastInsertRowid, ch, { ever: 0, best: 0, clicks: 0, play: 0, asc: 0, crown: 0, ach: 0, cheat: 0, ...Object.fromEntries(MINI.map(m => [m, 0])), kasnet: 0 }, now());
  fakeScores();
  return null;
}
function delFake(id) {
  if (!q("SELECT 1 FROM players WHERE id=? AND fake IS NOT NULL").get(id)) return;
  for (const t of ["scores", "periods", "clan_members", "flags", "saves", "save_history"]) q(`DELETE FROM ${t} WHERE player_id=?`).run(id);
  q("DELETE FROM players WHERE id=?").run(id);
}
// "daddy puff" on the main game, 20 times the top real player (made once; remove it on the admin page)
if (!q("SELECT 1 FROM live WHERE key='fakeDaddyPuff'").get()) {
  q("INSERT INTO live(key,value) VALUES('fakeDaddyPuff','true')").run();
  if (!q("SELECT 1 FROM players WHERE name='daddy puff'").get()) setTimeout(() => { try { addFake("daddy puff", ["main"], 20); } catch (e) { console.error(e); } }, 0);
}
setInterval(() => { try { fakeScores(); } catch (e) { console.error("fake players:", e.message); } }, 60e3).unref();

// ---------- routes ----------
const routes = {
  "GET /api/health": () => ({ ok: true, time: now() }),
  "GET /api/time": () => ({ time: now() }),

  async "POST /api/register"(req) {
    // 500 new accounts an hour from one internet address: a whole school can sign up at once, but a script making thousands is stopped
    if (limited("register", clientIp(req))) return [429, { error: "Too many new accounts from your network right now. Please try again later." }];
    const b = await readBody(req, 4096);
    const c = cleanName(b.name);
    if (c.err) return [400, { error: c.err }];
    // up to 3 accounts per device
    const vid = isId(b.vid) ? b.vid : null;
    if (!vid) return [400, { error: "Please reload the page and try again." }];
    const had = q("SELECT name FROM players WHERE vid=? ORDER BY id").all(vid);
    if (had.length >= 3) return [409, { error: `This device already has 3 accounts: ${had.map(h => h.name).join(", ")}. Sign in to one of them with its login code instead.` }];
    if (q("SELECT 1 FROM players WHERE name=?").get(c.name)) return [409, { error: "That name is taken." }];
    const token = crypto.randomBytes(32).toString("base64url");
    q("INSERT INTO players(name,token_hash,created,last_seen,vid) VALUES(?,?,?,?,?)").run(c.name, sha(token), now(), now(), vid);
    return { name: c.name, token };
  },

  "GET /api/me"(req) {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    return { name: p.name, tag: pubTag(p.tag), banned: !!p.banned, canRename: !!p.can_rename, renameAt: 0 }; // names can be changed any time
  },

  // anyone can change their name as often as they like
  async "POST /api/rename"(req) {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    const b = await readBody(req, 4096);
    const c = cleanName(b.name);
    if (c.err) return [400, { error: c.err }];
    if (q("SELECT 1 FROM players WHERE name=? AND id<>?").get(c.name, p.id)) return [409, { error: "That name is taken." }];
    q("UPDATE players SET name=?, can_rename=0, name_changed=? WHERE id=?").run(c.name, now(), p.id);
    return { name: c.name, renameAt: 0 };
  },

  "GET /api/live"(req, url) {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    return { time: now(), ...getLive(ch) };
  },

  async "PUT /api/save"(req) {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("save", p.id)) return [429, { error: "Saving too often." }];
    const b = await readBody(req, MAX_SAVE);
    const ch = CHANNELS.has(b.channel) ? b.channel : null;
    if (!ch || typeof b.save !== "string") return [400, { error: "Missing save." }];
    let save;
    try { save = JSON.parse(b.save); } catch { return [400, { error: "That save isn't readable." }]; }
    if (!save || typeof save !== "object" || Array.isArray(save)) return [400, { error: "That save isn't readable." }];
    const st = stats(save), t = now();
    const old = q("SELECT data, updated, rev, ver FROM saves WHERE player_id=? AND channel=?").get(p.id, ch);
    // Never let a device save over a newer save it hasn't seen (from another device, or a moderator's restore).
    // It's told to load the newer one first, and the player picks if both have new progress.
    // (the real game always sends ver; on the new-rules channels a save without one is treated as a conflict too)
    if (old && (b.ver != null ? old.ver !== +b.ver : newRules(ch))) {
      if (b.rev != null && old.rev > +b.rev) return [409, { error: "Your save was restored. Loading it now.", restored: true }];
      return [409, { error: "This game was saved from another device.", conflict: true }];
    }
    const prev = q("SELECT * FROM scores WHERE player_id=? AND channel=?").get(p.id, ch);
    const hist = keepHistory(p.id, ch, old, prev || { ever: 0, play: 0 });
    checkSave(p.id, ch, save, st, prev, p);
    db.exec("BEGIN");
    try {
      writeHistory(hist, st.ever);
      q("INSERT INTO saves(player_id,channel,data,updated,ver,usid) VALUES(?,?,?,?,1,?) ON CONFLICT(player_id,channel) DO UPDATE SET data=excluded.data, updated=excluded.updated, ver=ver+1, usid=excluded.usid").run(p.id, ch, b.save, t, isId(b.usid) ? b.usid : null);
      writeScores(p.id, ch, st, t);
      trackPeriods(p.id, ch, st.ever);
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return { ok: true, savedAt: t, cheat: !!st.cheat, rev: old ? old.rev : 0, ver: old ? old.ver + 1 : 1 };
  },

  "GET /api/save"(req, url) {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    if (limited("load", p.id)) return [429, { error: "Loading too often." }];
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    const r = q("SELECT data, updated, rev, ver, usid FROM saves WHERE player_id=? AND channel=?").get(p.id, ch);
    return { save: r ? r.data : null, savedAt: r ? r.updated : null, rev: r ? r.rev : 0, ver: r ? r.ver : 0, usid: r ? r.usid : null, time: now() };
  },

  "GET /api/leaderboard"(req, url) {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const ch = url.searchParams.get("channel"), board = url.searchParams.get("board") || "ever";
    if (!CHANNELS.has(ch) || !BOARDS.includes(board)) return [400, { error: "Bad board." }];
    const limit = Math.min(LOW_USAGE ? 25 : 100, Math.max(1, +url.searchParams.get("limit") || 50));
    // "week" and "month" were the old names of the 7- and 30-day boards
    const days = { d7: 7, week: 7, d30: 30, month: 30 }[board];
    // src gives one number (v) per player for this board
    const src = days
      ? `(SELECT player_id AS pid, MAX(cur)-MIN(start) AS v FROM periods WHERE channel=? AND period LIKE 'd%' AND period>=? GROUP BY player_id)`
      : `(SELECT player_id AS pid, ${{ kaswon: "kasnet", kaslost: "-kasnet" }[board] || board} AS v FROM scores WHERE channel=?)`;
    const sargs = days ? [ch, "d" + day(now() - (days - 1) * 86400e3)] : [ch];
    const from = `FROM ${src} x JOIN scores s ON s.player_id=x.pid AND s.channel=? JOIN players p ON p.id=x.pid`;
    const ok = `s.cheat=0 AND p.banned=0 AND p.hidden=0 AND x.v>0 AND ${notCheat}`, okC = `s.cheat=0 AND p.banned=0 AND p.hidden=0 AND p.tag='${CHEAT}'`;
    const rows = q(`SELECT p.name, p.tag, x.v ${from} WHERE ${ok} ORDER BY x.v DESC, s.updated ASC LIMIT ?`).all(...sargs, ch, limit);
    // cheaters always show, below everyone else, however short the list is
    const honest = q(`SELECT COUNT(*) AS n ${from} WHERE ${ok}`).get(...sargs, ch).n;
    const cheats = q(`SELECT p.name, p.tag, x.v ${from} WHERE ${okC} ORDER BY x.v DESC LIMIT 20`).all(...sargs, ch);
    let me = null;
    const p = auth(req);
    if (p) {
      const m = q(`SELECT x.v, s.cheat ${from} WHERE x.pid=?`).get(...sargs, ch, p.id);
      if (m) {
        const off = m.cheat || p.banned || p.hidden;
        const isC = p.tag === CHEAT, ci = cheats.findIndex(c => c.name === p.name);
        const rank = off ? null : isC ? honest + (ci < 0 ? cheats.length : ci) + 1 : !(m.v > 0) ? null : q(`SELECT COUNT(*) AS n ${from} WHERE ${ok} AND x.v>?`).get(...sargs, ch, m.v).n + 1;
        me = { name: p.name, tag: pubTag(p.tag), v: m.v, rank, off: off ? (m.cheat ? "cheat" : "hidden") : null };
      }
    }
    const prev = null, ends = null;
    const list = rows.map((r, i) => ({ rank: i + 1, name: r.name, tag: pubTag(r.tag), v: r.v })).concat(cheats.map((r, i) => ({ rank: honest + i + 1, name: r.name, tag: CHEAT, v: r.v, cheater: true })));
    return { board, rows: list, me, prev, ends, time: now() };
  },

  // ---------- feedback ----------
  async "POST /api/feedback"(req) {
    const b = await readBody(req, 8192);
    const ch = CHANNELS.has(b.channel) ? b.channel : null, vid = isId(b.vid) ? b.vid : null;
    const text = String(b.text || "").replace(/\s+/g, " ").trim().slice(0, 1000), kind = ["bug", "idea", "other"].includes(b.kind) ? b.kind : "other";
    if (!ch || !vid || text.length < 3) return [400, { error: "Please write a little more." }];
    if (limited("feedback", vid) || q("SELECT COUNT(*) AS n FROM feedback WHERE vid=? AND at>?").get(vid, now() - 86400e3).n >= 10) return [429, { error: "Thanks! That's plenty of feedback for today." }];
    const p = auth(req);
    q("INSERT INTO feedback(at,channel,player_id,vid,kind,text) VALUES(?,?,?,?,?,?)").run(now(), ch, p ? p.id : null, vid, kind, text);
    return { ok: true };
  },

  // ---------- clans ----------
  "GET /api/clans"(req, url) {
    const ch = url.searchParams.get("channel"), range = CLAN_RANGES[url.searchParams.get("range")] ? url.searchParams.get("range") : "ever";
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const days = CLAN_RANGES[range];
    // a clan's total is its current members' Duecks added up (all time), or what they made over the last 7 or 30 days
    const rows = q(`SELECT c.id, c.name, c.tag, c.motto, c.pass_hash IS NOT NULL AS locked, COUNT(m.player_id) AS members,
        COALESCE(SUM(CASE WHEN s.cheat=0 AND p.banned=0 AND p.hidden=0 THEN ${days ? "x.g" : "s.ever"} END),0) AS total
      FROM clans c LEFT JOIN clan_members m ON m.clan_id=c.id LEFT JOIN players p ON p.id=m.player_id
      LEFT JOIN scores s ON s.player_id=m.player_id AND s.channel=c.channel
      ${days ? "LEFT JOIN " + gainSql + " x ON x.pid=m.player_id" : ""}
      WHERE c.channel=? GROUP BY c.id ORDER BY total DESC, c.created ASC LIMIT 100`).all(...(days ? gainArgs(ch, days) : []), ch);
    const p = auth(req);
    const mine = p ? q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch) : null;
    return { range, clans: rows.map((r, i) => ({ rank: i + 1, ...r, locked: !!r.locked })), mine: mine ? mine.clan_id : null, max: CLAN_MAX };
  },
  // anyone can look inside a clan: who's in it and what they've made (never the chat or the password)
  "GET /api/clans/view"(req, url) {
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const c = q("SELECT * FROM clans WHERE id=? AND channel=?").get(+url.searchParams.get("id"), ch);
    if (!c) return [404, { error: "That clan doesn't exist any more." }];
    const p = auth(req);
    return { clan: { id: c.id, name: c.name, tag: c.tag, motto: c.motto, created: c.created, locked: !!c.pass_hash }, members: clanMembers(ch, c, p ? p.id : 0) };
  },
  "GET /api/clans/mine"(req, url) {
    const p = auth(req), ch = url.searchParams.get("channel");
    if (!p) return [401, { error: "Not signed in." }];
    const m = q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch);
    if (!m) return { clan: null };
    const c = q("SELECT * FROM clans WHERE id=?").get(m.clan_id);
    const members = clanMembers(ch, c, p.id);
    return { clan: { id: c.id, name: c.name, tag: c.tag, motto: c.motto, boss: c.owner === p.id, hasPass: !!c.pass_hash, bossName: (members.find(x => x.boss) || {}).name || "" }, members };
  },
  async "POST /api/clans/create"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (limited("clan", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    if (!ch) return [400, { error: "Bad channel." }];
    if (q("SELECT 1 FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch)) return [409, { error: "Leave your clan first." }];
    const n = cleanName(b.name); if (n.err) return [400, { error: "Clan name: " + n.err }];
    const tag = String(b.tag || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
    if (tag.length < 2 || isBadName(tag)) return [400, { error: "The tag is 2 to 4 letters or numbers." }];
    let motto = String(b.motto || "").replace(/\s+/g, " ").trim().slice(0, 60);
    if (newRules(ch)) motto = noTags(motto);
    if (motto && cleanText(motto) !== motto) return [400, { error: "Please pick a friendlier motto." }];
    if (!okPass(b.password)) return [400, { error: "Pick a clan password, 3 to 32 characters." }];
    if (q("SELECT 1 FROM clans WHERE channel=? AND name=?").get(ch, n.name)) return [409, { error: "That clan name is taken." }];
    db.exec("BEGIN");
    try {
      const r = q("INSERT INTO clans(channel,name,tag,motto,owner,created) VALUES(?,?,?,?,?,?)").run(ch, n.name, tag, motto, p.id, now());
      q("UPDATE clans SET pass_hash=? WHERE id=?").run(clanPass(r.lastInsertRowid, b.password), r.lastInsertRowid);
      q("INSERT INTO clan_members(player_id,channel,clan_id,joined) VALUES(?,?,?,?)").run(p.id, ch, r.lastInsertRowid, now());
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return { ok: true };
  },
  async "POST /api/clans/join"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (limited("clan", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const c = q("SELECT * FROM clans WHERE id=? AND channel=?").get(+b.id, ch);
    if (!c) return [404, { error: "That clan doesn't exist any more." }];
    if (q("SELECT 1 FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch)) return [409, { error: "Leave your clan first." }];
    if (q("SELECT COUNT(*) AS n FROM clan_members WHERE clan_id=?").get(c.id).n >= CLAN_MAX) return [409, { error: "That clan is full." }];
    if (!c.pass_hash) return [403, { error: "That clan's boss hasn't set a password yet, so it can't take new members." }];
    if (limited("clanpw", p.id)) return [429, { error: "Too many wrong passwords. Try again in an hour." }];
    const a = Buffer.from(clanPass(c.id, b.password || "")), e = Buffer.from(c.pass_hash);
    if (!crypto.timingSafeEqual(a, e)) return [403, { error: "Wrong clan password." }];
    q("INSERT INTO clan_members(player_id,channel,clan_id,joined) VALUES(?,?,?,?)").run(p.id, ch, c.id, now());
    return { ok: true };
  },
  async "POST /api/clans/leave"(req) {
    const p = auth(req); if (!p) return [401, { error: "Not signed in." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const m = q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch);
    if (!m) return { ok: true };
    leaveClan(p.id, ch, m.clan_id);
    return { ok: true };
  },
  async "POST /api/clans/password"(req) {
    const p = auth(req); if (!p) return [401, { error: "Not signed in." }];
    if (limited("clan", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const c = q("SELECT c.* FROM clans c JOIN clan_members m ON m.clan_id=c.id WHERE m.player_id=? AND m.channel=?").get(p.id, ch);
    if (!c || c.owner !== p.id) return [403, { error: "Only the boss can do that." }];
    if (!okPass(b.password)) return [400, { error: "The password is 3 to 32 characters." }];
    q("UPDATE clans SET pass_hash=? WHERE id=?").run(clanPass(c.id, b.password), c.id);
    return { ok: true };
  },
  async "POST /api/clans/kick"(req) {
    const p = auth(req); if (!p) return [401, { error: "Not signed in." }];
    if (limited("clan", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const c = q("SELECT c.* FROM clans c JOIN clan_members m ON m.clan_id=c.id WHERE m.player_id=? AND m.channel=?").get(p.id, ch);
    if (!c || c.owner !== p.id) return [403, { error: "Only the boss can do that." }];
    const t = q("SELECT p.id FROM players p JOIN clan_members m ON m.player_id=p.id WHERE p.name=? AND m.clan_id=?").get(String(b.name || ""), c.id);
    if (!t) return [404, { error: "They're not in your clan any more." }];
    if (t.id === p.id) return [400, { error: "You can't kick yourself. Leave the clan instead." }];
    q("DELETE FROM clan_members WHERE player_id=? AND channel=?").run(t.id, ch);
    return { ok: true };
  },
  "GET /api/clans/chat"(req, url) {
    const p = auth(req), ch = url.searchParams.get("channel");
    if (!p) return [401, { error: "Not signed in." }];
    if (limited("load", "chat" + p.id)) return [429, { error: "Slow down." }];
    const m = q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch);
    if (!m) return { msgs: [] };
    const after = Math.max(0, +url.searchParams.get("after") || 0);
    const rows = q(`SELECT * FROM (SELECT x.id, x.text, x.at, p.name, p.id AS pid FROM clan_msgs x JOIN players p ON p.id=x.player_id
      WHERE x.clan_id=? AND x.id>? AND p.banned=0 ORDER BY x.id DESC LIMIT 60) ORDER BY id`).all(m.clan_id, after);
    return { msgs: rows.map(r => ({ id: r.id, text: r.text, at: r.at, name: r.name, me: r.pid === p.id })), time: now() };
  },
  async "POST /api/clans/chat"(req) {
    const p = auth(req); if (!p) return [401, { error: "Not signed in." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("chat", p.id)) return [429, { error: "You're sending messages too fast." }];
    const b = await readBody(req, 4096), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const m = q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").get(p.id, ch);
    if (!m) return [403, { error: "Join a clan to chat." }];
    let raw = String(b.text || "").replace(/\s+/g, " ").trim().slice(0, 200);
    if (newRules(ch)) raw = noTags(raw); // < and > become look-alikes, so stored chat can never be HTML ("<3" still reads fine)
    if (!raw) return [400, { error: "Type a message first." }];
    const text = hideLinks(raw); // no word filter in clan chat (names, clan names and mottos are still filtered)
    q("INSERT INTO clan_msgs(clan_id,player_id,text,at) VALUES(?,?,?,?)").run(m.clan_id, p.id, text, now());
    q("DELETE FROM clan_msgs WHERE clan_id=? AND id NOT IN (SELECT id FROM clan_msgs WHERE clan_id=? ORDER BY id DESC LIMIT 500)").run(m.clan_id, m.clan_id);
    return { ok: true, filtered: text !== raw };
  },

  // ---------- shared stock market ----------
  async "POST /api/market/trade"(req) {
    const p = auth(req); if (!p) return [401, { error: "Not signed in." }];
    if (p.banned || limited("mkt", p.id)) return [204, null];
    const b = await readBody(req, 2048), ch = CHANNELS.has(b.channel) ? b.channel : null;
    if (!ch || !SYMS.has(b.sym) || ![1, -1].includes(b.side)) return [400, { error: "Bad trade." }];
    const sc = q("SELECT cheat FROM scores WHERE player_id=? AND channel=?").get(p.id, ch);
    if (sc && sc.cheat) return [204, null]; // Beta Tools saves don't move the shared market
    const w = Math.min(1, Math.max(0, num(b.w))), t = now();
    const r = q("SELECT imp, at FROM mkt WHERE channel=? AND player_id=? AND sym=?").get(ch, p.id, b.sym);
    const imp = Math.max(-MKT_CAP, Math.min(MKT_CAP, (r ? r.imp * fade(t - r.at) : 0) + b.side * MKT_STEP * w));
    q("INSERT INTO mkt(channel,player_id,sym,imp,at) VALUES(?,?,?,?,?) ON CONFLICT(channel,player_id,sym) DO UPDATE SET imp=excluded.imp, at=excluded.at").run(ch, p.id, b.sym, imp, t);
    return [204, null];
  },
  "GET /api/market"(req, url) {
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const p = auth(req), t = now(), sum = {}, traders = {};
    // everyone else's buying and selling; your own trades never move the price you see
    for (const r of q("SELECT player_id, sym, imp, at FROM mkt WHERE channel=? AND at>?").all(ch, t - 8 * MKT_HALF)) {
      if (p && r.player_id === p.id) continue;
      const v = r.imp * fade(t - r.at);
      if (Math.abs(v) < 1e-5) continue;
      sum[r.sym] = (sum[r.sym] || 0) + v; traders[r.sym] = (traders[r.sym] || 0) + 1;
    }
    const m = {};
    for (const k in sum) m[k] = { m: Math.exp(Math.max(-MKT_MAX, Math.min(MKT_MAX, sum[k]))), n: traders[k] };
    return { m, time: t };
  },

  // ---------- prediction market ----------
  "GET /api/pm"(req, url) {
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const p = auth(req), t = now();
    // open and live ones, plus what was settled lately (sports for 2 days, unless you had a bet on it)
    const ms = q(`SELECT * FROM pm_markets WHERE channel=? AND (status='open' OR settled>? OR (settled>? AND (src IS NULL OR id IN (SELECT market_id FROM pm_pos WHERE player_id=?))))
      ORDER BY closes ASC LIMIT 400`).all(ch, t - 2 * 86400e3, t - 14 * 86400e3, p ? p.id : 0);
    // new-rules channels: a wallet only shows on Most Bucks once it's a day old or has made a bet, so the free
    // starting Bucks of freshly made accounts don't fill the board
    const fresh = newRules(ch) ? `AND (w.created<? OR EXISTS (SELECT 1 FROM pm_trades t JOIN pm_markets k ON k.id=t.market_id WHERE t.player_id=w.player_id AND k.channel=w.channel))` : "";
    const top = q(`SELECT p.name, w.bal FROM pm_wallets w JOIN players p ON p.id=w.player_id WHERE w.channel=? AND p.banned=0 AND p.hidden=0 ${fresh} ORDER BY w.bal DESC LIMIT 10`).all(ch, ...(fresh ? [t - 86400e3] : []));
    let wallet = null, gifts = [];
    if (p) {
      const w = pmWallet(p.id, ch);
      wallet = { bal: w.bal, daily: w.daily !== day(t), giftLeft: PM.giftDay - (w.gift_day === day(t) ? w.gift_out : 0), nextDaily: Date.parse(day(t + 86400e3)) };
      gifts = q(`SELECT g.id, g.amt, g.at, p.name FROM pm_gifts g JOIN players p ON p.id=g.from_id WHERE g.to_id=? AND g.channel=? ORDER BY g.id DESC LIMIT 5`).all(p.id, ch);
    }
    const on = pmLeagues();
    return { markets: ms.map(m => pmView(m, p ? p.id : 0)), leagues: Object.keys(LEAGUES).filter(k => on.includes(k)).map(k => ({ k, name: LEAGUES[k].name })), wallet, gifts, top: top.map(r => ({ name: r.name, bal: r.bal, me: !!p && r.name === p.name })), rules: { daily: PM.daily, giftDay: PM.giftDay, maxIn: PM.maxIn, maxBuy: PM.maxBuy }, time: t };
  },
  // one market's own page: the full chart and who bet what lately (the house's made-up bets aren't listed)
  "GET /api/pm/market"(req, url) {
    const ch = url.searchParams.get("channel");
    if (!CHANNELS.has(ch)) return [400, { error: "Bad channel." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const m = q("SELECT * FROM pm_markets WHERE id=? AND channel=?").get(+url.searchParams.get("id"), ch);
    if (!m) return [404, { error: "That question is gone." }];
    const p = auth(req);
    const activity = q(`SELECT t.opt, t.shares, t.bucks, t.at, p.name FROM pm_trades t JOIN players p ON p.id=t.player_id
      WHERE t.market_id=? AND p.banned=0 AND p.hidden=0 ORDER BY t.id DESC LIMIT 15`).all(m.id);
    return { market: pmView(m, p ? p.id : 0, true), activity, time: now() };
  },
  async "POST /api/pm/daily"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    const b = await readBody(req, 2048), ch = CHANNELS.has(b.channel) ? b.channel : null;
    if (!ch) return [400, { error: "Bad channel." }];
    const w = pmWallet(p.id, ch), d = day(now());
    if (w.daily === d) return [409, { error: "You already got today's Bucks. Come back tomorrow!" }];
    q("UPDATE pm_wallets SET bal=bal+?, daily=? WHERE player_id=? AND channel=?").run(PM.daily, d, p.id, ch);
    return { ok: true, got: PM.daily };
  },
  async "POST /api/pm/buy"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("pm", p.id)) return [429, { error: "Slow down a little." }];
    const b = await readBody(req, 2048), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const m = ch && q("SELECT * FROM pm_markets WHERE id=? AND channel=?").get(+b.id, ch);
    if (!m) return [404, { error: "That question is gone." }];
    if (m.status !== "open" || m.closes <= now()) return [409, { error: "Betting on this one has closed." }];
    const opts = JSON.parse(m.opts), qty = JSON.parse(m.qty), i = +b.opt, amt = Math.floor(num(b.amount));
    if (!Number.isInteger(i) || i < 0 || i >= opts.length) return [400, { error: "Pick an answer." }];
    if (amt < 1) return [400, { error: "Bet at least 1 Buck." }];
    if (amt > PM.maxBuy) return [400, { error: `You can bet up to ${PM.maxBuy} Bucks at a time.` }];
    const w = pmWallet(p.id, ch);
    if (w.bal < amt) return [400, { error: "You don't have that many Bucks." }];
    const inIt = q("SELECT COALESCE(SUM(spent),0) AS s FROM pm_pos WHERE market_id=? AND player_id=?").get(m.id, p.id).s;
    if (inIt + amt > PM.maxIn + 1e-9) return [400, { error: `You can have at most ${PM.maxIn} Bucks in one question (you have ${Math.round(inIt)} in already).` }];
    const sh = lmsr.buy(qty, m.b, i, amt);
    qty[i] += sh;
    db.exec("BEGIN");
    try {
      q("UPDATE pm_markets SET qty=?, meta=? WHERE id=?").run(JSON.stringify(qty), pmAnchor(m, qty), m.id);
      q("UPDATE pm_wallets SET bal=bal-? WHERE player_id=? AND channel=?").run(amt, p.id, ch);
      q(`INSERT INTO pm_pos(market_id,player_id,opt,shares,spent) VALUES(?,?,?,?,?)
         ON CONFLICT(market_id,player_id,opt) DO UPDATE SET shares=shares+excluded.shares, spent=spent+excluded.spent`).run(m.id, p.id, i, sh, amt);
      q("INSERT INTO pm_trades(market_id,player_id,opt,shares,bucks,at) VALUES(?,?,?,?,?,?)").run(m.id, p.id, i, sh, amt, now());
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return { ok: true, shares: sh };
  },
  async "POST /api/pm/sell"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("pm", p.id)) return [429, { error: "Slow down a little." }];
    const b = await readBody(req, 2048), ch = CHANNELS.has(b.channel) ? b.channel : null;
    const m = ch && q("SELECT * FROM pm_markets WHERE id=? AND channel=?").get(+b.id, ch);
    if (!m) return [404, { error: "That question is gone." }];
    if (m.status !== "open" || m.closes <= now()) return [409, { error: "Trading on this one has closed. Wait for the result." }];
    const i = +b.opt, pos = q("SELECT * FROM pm_pos WHERE market_id=? AND player_id=? AND opt=?").get(m.id, p.id, i);
    if (!pos || pos.shares <= 1e-9) return [400, { error: "You don't have any of those shares." }];
    const part = Math.min(1, Math.max(0, num(b.part) || 1)), sh = pos.shares * part, qty = JSON.parse(m.qty);
    const back = lmsr.sell(qty, m.b, i, sh);
    qty[i] -= sh;
    db.exec("BEGIN");
    try {
      q("UPDATE pm_markets SET qty=?, meta=? WHERE id=?").run(JSON.stringify(qty), pmAnchor(m, qty), m.id);
      q("UPDATE pm_wallets SET bal=bal+? WHERE player_id=? AND channel=?").run(back, p.id, ch);
      if (part >= 1) q("DELETE FROM pm_pos WHERE market_id=? AND player_id=? AND opt=?").run(m.id, p.id, i);
      else q("UPDATE pm_pos SET shares=?, spent=? WHERE market_id=? AND player_id=? AND opt=?").run(pos.shares - sh, pos.spent * (1 - part), m.id, p.id, i);
      q("INSERT INTO pm_trades(market_id,player_id,opt,shares,bucks,at) VALUES(?,?,?,?,?,?)").run(m.id, p.id, i, -sh, -back, now());
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return { ok: true, got: back };
  },
  // gifting Bucks to another player: up to PM.giftDay a day, so nobody can pile one account up from others
  async "POST /api/pm/gift"(req) {
    const p = auth(req); if (!p) return [401, { error: "Join the leaderboard first." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("pm", p.id)) return [429, { error: "Slow down a little." }];
    const b = await readBody(req, 2048), ch = CHANNELS.has(b.channel) ? b.channel : null;
    if (!ch) return [400, { error: "Bad channel." }];
    const amt = Math.floor(num(b.amount));
    if (amt < 1) return [400, { error: "Send at least 1 Buck." }];
    const to = q("SELECT id, name, banned FROM players WHERE name=?").get(String(b.to || "").trim());
    if (!to || to.banned) return [404, { error: "There's no player with that name." }];
    if (to.id === p.id) return [400, { error: "You can't send Bucks to yourself." }];
    const w = pmWallet(p.id, ch), d = day(now()), out = w.gift_day === d ? w.gift_out : 0;
    if (out + amt > PM.giftDay) return [400, { error: out >= PM.giftDay ? `You've sent your ${PM.giftDay} Bucks for today.` : `You can send ${PM.giftDay - out} more Bucks today.` }];
    if (w.bal < amt) return [400, { error: "You don't have that many Bucks." }];
    // a player can also only RECEIVE PM.giftDay a day in total (new-rules channels), so lots of sock accounts
    // can't each send their 200 to one account. The Bucks just stay with the sender.
    // (No await between these reads and the writes below, so two gifts at once can't both slip through.)
    const tw = pmWallet(to.id, ch), got = tw.gift_in_day === d ? tw.gift_in : 0;
    if (newRules(ch) && got + amt > PM.giftDay) return [400, { error: got >= PM.giftDay ? `${to.name} has already been sent ${PM.giftDay} Bucks today. Try again tomorrow.` : `${to.name} can only get ${PM.giftDay - got} more Bucks in gifts today.` }];
    db.exec("BEGIN");
    try {
      q("UPDATE pm_wallets SET bal=bal-?, gift_day=?, gift_out=? WHERE player_id=? AND channel=?").run(amt, d, out + amt, p.id, ch);
      q("UPDATE pm_wallets SET bal=bal+?, gift_in_day=?, gift_in=? WHERE player_id=? AND channel=?").run(amt, d, got + amt, to.id, ch);
      q("INSERT INTO pm_gifts(channel,from_id,to_id,amt,at) VALUES(?,?,?,?,?)").run(ch, p.id, to.id, amt, now());
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return { ok: true, to: to.name, left: PM.giftDay - out - amt };
  },

  async "POST /api/event"(req) {
    if (limited("event", clientIp(req))) return [204, null];
    const b = await readBody(req, 4096);
    const ch = CHANNELS.has(b.channel) ? b.channel : null;
    const type = String(b.type || "");
    if (!ch || !isId(b.vid) || !isId(b.sid) || !["view", "beat", "open"].includes(type)) return [204, null];
    const name = b.name == null ? null : String(b.name).replace(/[^A-Za-z0-9 _.:-]/g, "").slice(0, 40);
    const t = now();
    if (type === "beat") {
      // a heartbeat while the tab is open; we keep one row per visit and update how long it lasted
      const secs = Math.min(86400, Math.max(0, Math.floor(num(b.secs))));
      const r = q("UPDATE events SET secs=MAX(COALESCE(secs,0),?), at=? WHERE sid=? AND type='view'").run(secs, t, b.sid);
      if (r.changes) return [204, null];
    }
    q("INSERT INTO events(at,day,channel,vid,sid,type,name,secs) VALUES(?,?,?,?,?,?,?,?)").run(t, day(t), ch, b.vid, b.sid, type === "beat" ? "view" : type, name, type === "beat" ? Math.floor(num(b.secs)) : null);
    return [204, null];
  },
};

// ---------- admin ----------
const EVENTS = {
  p2: { name: "Production ×2", cm: 2 }, p3: { name: "Production ×3", cm: 3 }, p7: { name: "Production ×7", cm: 7 },
  c2: { name: "Clicks ×2", km: 2 }, c5: { name: "Clicks ×5", km: 5 }, both: { name: "Everything ×2", cm: 2, km: 2 },
};
function adminOk(req) {
  if (!ADMIN_PASSWORD) return false;
  const m = String(req.headers.authorization || "").match(/^Basic (.+)$/);
  if (!m) return false;
  const pass = Buffer.from(m[1], "base64").toString("utf8").split(":").slice(1).join(":");
  const a = Buffer.from(sha(pass)), b = Buffer.from(sha(ADMIN_PASSWORD));
  return crypto.timingSafeEqual(a, b);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const big = n => { n = +n || 0; if (n < 1e6) return Math.floor(n).toLocaleString("en-US"); const s = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"]; const e = Math.floor(Math.log10(n) / 3); return e < s.length ? (n / 10 ** (e * 3)).toFixed(2) + " " + s[e] : n.toExponential(2); };
const dur = s => { s = Math.round(s || 0); return s >= 3600 ? Math.floor(s / 3600) + "h " + Math.floor(s % 3600 / 60) + "m" : s >= 60 ? Math.floor(s / 60) + "m " + (s % 60) + "s" : s + "s"; };

const mb = b => { b = +b || 0; return b >= 1e9 ? (b / 1e9).toFixed(2) + " GB" : b >= 1e6 ? (b / 1e6).toFixed(1) + " MB" : (b / 1e3).toFixed(0) + " KB"; };
function usageHtml(ch) {
  flushUse();
  const t = now(), hr = Math.floor(t / 3600e3) * 3600e3;
  const sum = since => q("SELECT COALESCE(SUM(n),0) AS n, COALESCE(SUM(bin),0) AS i, COALESCE(SUM(bout),0) AS o FROM usage WHERE hour>=?").get(since);
  const midnight = new Date(t); midnight.setHours(0, 0, 0, 0);
  const tiles = [["this hour", hr], ["today", +midnight], ["last 7 days", hr - 7 * 86400e3 + 3600e3], ["last 30 days", hr - 30 * 86400e3 + 3600e3]].map(([n, since]) => {
    const u = sum(since); return `<div class="tile"><b>${mb(u.i + u.o)}</b><span>${n} · ${mb(u.o)} out, ${mb(u.i)} in · ${u.n.toLocaleString()} requests</span></div>`; }).join("");
  const chart = (rows, keys, label, tip) => { const max = Math.max(1, ...keys.map(k => rows.get(k) || 0));
    return `<div class="chart">${keys.map(k => { const v = rows.get(k) || 0; return `<div class="bar" title="${tip(k)}: ${mb(v)}"><i style="height:${Math.round(v / max * 100)}%"></i><b style="font-size:9px">${v ? mb(v).replace(" ", "") : ""}</b><span>${label(k)}</span></div>`; }).join("")}</div>`; };
  const hours = []; for (let i = 23; i >= 0; i--) hours.push(hr - i * 3600e3);
  const perH = new Map(q("SELECT hour, SUM(bin+bout) AS v FROM usage WHERE hour>=? GROUP BY hour").all(hours[0]).map(r => [r.hour, r.v]));
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(+midnight); d.setDate(d.getDate() - i); days.push(+d); }
  const perD = new Map(); for (const r of q("SELECT hour, SUM(bin+bout) AS v FROM usage WHERE hour>=? GROUP BY hour").all(days[0])) { const d = new Date(r.hour); d.setHours(0, 0, 0, 0); perD.set(+d, (perD.get(+d) || 0) + r.v); }
  const routes = q("SELECT route, SUM(n) AS n, SUM(bin) AS i, SUM(bout) AS o FROM usage WHERE hour>=? GROUP BY route ORDER BY SUM(bin+bout) DESC").all(hr - 23 * 3600e3);
  const tot = routes.reduce((a, r) => a + r.i + r.o, 0) || 1;
  return `<h2>Data usage (the whole server, main and beta together)</h2>
<form method="post" action="/admin/lowusage?channel=${ch}" class="tile" style="margin-bottom:10px;${LOW_USAGE ? "border-color:var(--acc)" : ""}"><b style="font-size:16px">Low usage mode is ${LOW_USAGE ? '<span style="color:var(--acc)">ON</span>' : "off"}</b>
<input type="hidden" name="on" value="${LOW_USAGE ? "" : "1"}"> <button>${LOW_USAGE ? "Turn it off" : "Turn low usage mode on"}</button>
<p class="sub" style="margin:6px 0 0">When it's on, open games check the server about 3 to 4 times less often: saves every 3 minutes instead of every minute, leaderboards, the stock market and clans every 2 minutes, clan chat every 15 seconds, Predict every minute. Leaderboards show the top 25 and price charts have fewer points. Sports scores are downloaded half as often. Nothing is lost; things just update more slowly. Games pick it up within 2 minutes.</p></form>
<div class="tiles">${tiles}</div>
<h2 style="font-size:15px">Last 24 hours</h2>${chart(perH, hours, h => new Date(h).getHours(), h => new Date(h).toLocaleString([], { weekday: "short", hour: "numeric" }))}
<h2 style="font-size:15px">Last 14 days</h2>${chart(perD, days, d => new Date(d).getDate(), d => new Date(d).toLocaleDateString())}
<h2 style="font-size:15px">What used it (last 24 hours)</h2><div class="wrap"><table><tr><th>Kind of request</th><th class="num">Requests</th><th class="num">In</th><th class="num">Out</th><th class="num">Total</th><th class="num">Share</th><th class="num">Per request</th></tr>
${routes.map(r => `<tr><td>${esc(r.route)}</td><td class="num">${r.n.toLocaleString()}</td><td class="num">${mb(r.i)}</td><td class="num">${mb(r.o)}</td><td class="num"><b>${mb(r.i + r.o)}</b></td><td class="num">${Math.round((r.i + r.o) / tot * 100)}%</td><td class="num">${mb((r.i + r.o) / Math.max(1, r.n))}</td></tr>`).join("") || `<tr><td colspan="7" class="sub">Nothing counted yet.</td></tr>`}</table></div>
<p class="sub">Counted on the Mac mini, headers included. The Tailscale tunnel adds a little on top (encryption, roughly 5 to 10%). The game page itself comes from GitHub, so loading the game doesn't use the Mac mini's internet. "In" = sent to the server (mostly saves), "out" = sent by the server.</p>`;
}
function liveHtml(ch) {
  const L = getLive(ch), t = now();
  const chSel = `<select name="ch"><option value="${ch}">${ch} only</option><option value="both">beta and main</option></select>`;
  return `<h2>Live in the game (${ch})</h2><div class="cards">
<div class="tile"><b style="font-size:16px">Announcement</b>
${L.announce ? `<p>Showing now: <i>${esc(L.announce.text)}</i></p><form method="post" action="/admin/announce?channel=${ch}"><input type="hidden" name="clear" value="1">${chSel} <button>Take it down</button></form>` : `<p class="sub">Nothing showing.</p>`}
<form method="post" action="/admin/announce?channel=${ch}" class="stack"><textarea name="text" maxlength="200" rows="2" placeholder="e.g. New update! Try Free Roam in Night Shift." required></textarea>${chSel} <button>Show to everyone</button></form>
<p class="sub">Pops up once for each player, and runs in the news ticker.</p></div>
<div class="tile"><b style="font-size:16px">Global event</b>
${L.event ? `<p>Running: <strong>${esc(L.event.name)}</strong>, ${dur((L.event.ends - t) / 1000)} left</p><form method="post" action="/admin/event?channel=${ch}"><input type="hidden" name="stop" value="1">${chSel} <button>Stop it</button></form>` : `<p class="sub">No event running.</p>`}
<form method="post" action="/admin/event?channel=${ch}" class="stack"><select name="kind">${Object.entries(EVENTS).map(([k, e]) => `<option value="${k}">${e.name}</option>`).join("")}</select>
<select name="mins"><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="60" selected>1 hour</option><option value="180">3 hours</option><option value="720">12 hours</option><option value="1440">24 hours</option></select>
<input name="label" maxlength="40" placeholder="Name (optional), e.g. Golden Hour">${chSel} <button>Start for everyone</button></form>
<p class="sub">Everyone playing gets the boost until it ends. It doesn't count toward offline earnings.</p></div></div>`;
}
function pmHtml(ch) {
  const t = now(), ms = q(`SELECT * FROM pm_markets WHERE channel=? AND ((src IS NULL AND (status='open' OR settled>?)) OR (src IS NOT NULL AND status='open' AND starts<?))
    ORDER BY CASE WHEN status='open' THEN 0 ELSE 1 END, closes ASC LIMIT 80`).all(ch, t - 7 * 86400e3, t - 8 * 3600e3);
  const auto = q("SELECT COUNT(*) AS n, SUM(closes>?) AS o FROM pm_markets WHERE channel=? AND src IS NOT NULL AND status='open'").get(t, ch), on = pmLeagues();
  const gifts = q(`SELECT g.amt, g.at, a.name AS fromn, b.name AS ton FROM pm_gifts g JOIN players a ON a.id=g.from_id JOIN players b ON b.id=g.to_id WHERE g.channel=? ORDER BY g.id DESC LIMIT 15`).all(ch);
  const rich = q(`SELECT p.name, w.bal FROM pm_wallets w JOIN players p ON p.id=w.player_id WHERE w.channel=? ORDER BY w.bal DESC LIMIT 5`).all(ch);
  const form = (act, id, extra, label) => `<form method="post" action="/admin/${act}?channel=${ch}"><input type="hidden" name="id" value="${id}">${extra}<button>${label}</button></form>`;
  const row = m => {
    const v = pmView(m, 0);
    const state = v.state === "open" ? `closes ${new Date(m.closes).toLocaleString()}` : v.state === "wait" ? "<b>betting closed, pick the result</b>" : v.state === "done" ? `result: <b>${esc(v.opts[m.winner].name)}</b>` : "cancelled, everyone refunded";
    const acts = v.state === "open" || v.state === "wait"
      ? `<div class="stack">${v.opts.map((o, i) => form("pmresolve", m.id, `<input type="hidden" name="win" value="${i}">`, `✅ ${esc(o.name)} won`)).join(" ")} ${v.state === "open" ? form("pmclose", m.id, "", "Close betting now") : ""} ${form("pmvoid", m.id, "", "Cancel + refund")}</div>` : "";
    return `<tr><td class="wrapok"><span class="tag">${esc(m.cat)}</span> <b>${esc(m.question)}</b><br><span class="sub">${v.opts.map(o => `${esc(o.name)} ${Math.round(o.p * 100)}%`).join(" · ")}</span>${acts}</td><td class="sub">${state}</td><td class="num">${big(v.vol)}</td><td class="num">${v.traders}</td></tr>`;
  };
  return `<h2>Prediction market (${ch})</h2><div class="cards"><div class="tile"><b style="font-size:16px">New question</b>
<form method="post" action="/admin/pmnew?channel=${ch}" class="stack"><textarea name="question" maxlength="140" rows="2" placeholder="e.g. Will the Chiefs beat the Bills on Sunday?" required></textarea>
<textarea name="opts" rows="3" placeholder="Answers, one per line (2 to 6), optionally with a starting chance: Pizza Gang | 50. Leave empty for Yes / No."></textarea>
<label class="sub">Starting chance of Yes <input name="yes" type="number" min="3" max="97" value="50" style="width:70px">%</label>
<select name="cat">${PM.cats.map(c => `<option>${c}</option>`).join("")}</select>
<select name="hours">${[[1, "1 hour"], [3, "3 hours"], [6, "6 hours"], [12, "12 hours"], [24, "1 day"], [48, "2 days"], [72, "3 days"], [168, "1 week"], [336, "2 weeks"], [720, "30 days"]].map(([h, n]) => `<option value="${h}"${h === 24 ? " selected" : ""}>Betting closes in ${n}</option>`).join("")}</select>
<label class="sub">or at exactly <input type="datetime-local" name="at"></label>
<select name="liq"><option value="mid">Prices move: normal</option><option value="low">Prices move: a lot (few players)</option><option value="high">Prices move: slowly (lots of players)</option></select>
<button>Open it for betting</button></form>
<p class="sub">Everyone starts with ${PM.start} Bucks and can claim ${PM.daily} free a day. Each share of the right answer pays 1 Buck. Bets are capped at ${PM.maxBuy} at a time and ${PM.maxIn} per question per player. Gifts are capped at ${PM.giftDay} a day. Bucks are separate from Duecks, so saves are never touched.</p></div>
<div class="tile"><b style="font-size:16px">Automatic sports</b>
<p class="sub">Games from ESPN appear by themselves with the bookmakers' odds, close at kick-off and pay out when they're final. Scores are downloaded every 10 minutes while a game is on, otherwise every hour or few. ${auto.o || 0} open for betting, ${(auto.n || 0) - (auto.o || 0)} being played. Last check: ${sportsLast.at ? new Date(sportsLast.at).toLocaleTimeString() + `, ${sportsLast.games} games seen` : "not yet"}${sportsLast.err ? ` <span class="tag bad">${esc(sportsLast.err)}</span>` : ""}.</p>
<form method="post" action="/admin/pmleagues?channel=${ch}" class="stack">${Object.entries(LEAGUES).map(([k, L]) => `<label><input type="checkbox" name="lg_${k}" value="1"${on.includes(k) ? " checked" : ""}> ${L.name}</label>`).join(" ")}<button>Save leagues</button></form>
<form method="post" action="/admin/pmsync?channel=${ch}" style="display:block;margin-top:6px"><button>Check for games now</button></form>
<p class="sub">Turning a league off stops new games; ones already listed still finish. Sports games stuck 8+ hours after they started show in the table below so you can settle them by hand.</p>
<b style="font-size:16px">Recent gifts</b>${gifts.length ? `<p>${gifts.map(g => `${esc(g.fromn)} → ${esc(g.ton)}: <b>${big(g.amt)}</b> <span class="sub">${new Date(g.at).toLocaleString()}</span>`).join("<br>")}</p>` : `<p class="sub">No gifts yet.</p>`}
<b style="font-size:16px">Most Bucks</b>${rich.length ? `<p>${rich.map(r => `${esc(r.name)}: <b>${big(r.bal)}</b>`).join("<br>")}</p>` : `<p class="sub">Nobody has Bucks yet.</p>`}</div></div>
<div class="wrap" style="margin-top:10px"><table><tr><th>Question</th><th>Status</th><th class="num">Bucks traded</th><th class="num">Players</th></tr>
${ms.map(row).join("") || `<tr><td colspan="4" class="sub">No questions yet. Make one above.</td></tr>`}</table></div>
<p class="sub">When you pick the result, everyone holding the right answer gets 1 Buck per share straight away. Cancel gives everyone back what they put in.</p>`;
}
function page(title, inner) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dueck Admin</title><style>
:root{--bg:#faf6ee;--card:#fff;--ink:#2a2420;--mute:#7a6f66;--line:#e6dccd;--acc:#c9252b;--ok:#1d7a4b}
@media(prefers-color-scheme:dark){:root{--bg:#1b1715;--card:#26201d;--ink:#f2ebe3;--mute:#a69a8f;--line:#3a322d}}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.45 system-ui,sans-serif}main{max-width:1100px;margin:0 auto;padding:20px 16px 60px}
h1{margin:0 0 4px}h2{margin:28px 0 10px;font-size:18px}.sub{color:var(--mute)}a{color:var(--acc)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.tile{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}.tile b{display:block;font-size:24px}.tile span{color:var(--mute);font-size:13px}
.chart{display:flex;gap:4px;align-items:flex-end;height:160px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 10px 26px}
.bar{flex:1;height:100%;position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.bar i{width:100%;background:var(--acc);border-radius:4px 4px 0 0;min-height:2px}.bar b{font-size:11px;position:absolute;top:-2px}.bar span{position:absolute;bottom:-20px;font-size:10px;color:var(--mute)}
.wrap{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:12px}table{border-collapse:collapse;width:100%;font-size:14px}td,th{padding:8px 10px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}th{color:var(--mute);font-weight:600}tr:last-child td{border-bottom:0}
td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}form{display:inline}button{font:inherit;font-size:13px;padding:3px 9px;border-radius:7px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.tag{font-size:12px;padding:1px 7px;border-radius:99px;border:1px solid var(--line);color:var(--mute)}.tag.bad{color:var(--acc);border-color:var(--acc)}.wrapok{white-space:normal;min-width:260px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:10px}.tile p{margin:8px 0}.stack{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
textarea,select,input{font:inherit;font-size:14px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}textarea{width:100%;box-sizing:border-box}</style></head><body><main><h1>${esc(title)}</h1>
${inner}</main></body></html>`;
}
function fakeHtml(ch) {
  const rows = q(`SELECT p.id, p.name, p.fake, s.ever FROM players p JOIN scores s ON s.player_id=p.id AND s.channel=? WHERE p.fake IS NOT NULL ORDER BY s.ever DESC`).all(ch);
  const top = realTop(ch);
  return `<h2>Fake players (${ch})</h2><div class="cards"><div class="tile"><b style="font-size:16px">Add a fake player</b>
<form method="post" action="/admin/fakeadd?channel=${ch}" class="stack"><input name="name" maxlength="16" placeholder="Name, e.g. daddy puff" required>
<select name="how"><option value="x">times the real #1</option><option value="n">exact Duecks</option></select>
<input name="amt" value="20" placeholder="20, or e.g. 5e15" style="width:120px">
<select name="ch"><option value="${ch}">${ch} only</option><option value="both">beta and main</option></select> <button>Add</button></form>
<p class="sub">Shows on the all-time Duecks board like a real player, but nobody can log in as it. "Times the real #1" keeps it that far ahead as the real top player grows (checked every minute). The real #1 on ${ch} has ${big(top)} right now.</p></div>
<div class="tile"><b style="font-size:16px">Fake players on ${ch}</b>${rows.length ? `<table>${rows.map(r => `<tr><td><b>${esc(r.name)}</b><br><span class="sub">${r.fake > 0 ? `${r.fake}× the real #1` : "fixed score"}</span></td><td class="num">${big(r.ever)}</td><td><form method="post" action="/admin/fakedel?channel=${ch}"><input type="hidden" name="id" value="${r.id}"><button>Remove</button></form></td></tr>`).join("")}</table>` : `<p class="sub">None.</p>`}</div></div>`;
}
function communityHtml(ch) {
  const fb = q(`SELECT f.*, p.name FROM feedback f LEFT JOIN players p ON p.id=f.player_id WHERE f.channel=? AND f.done=0 ORDER BY f.id DESC LIMIT 50`).all(ch);
  const clans = q(`SELECT c.id, c.name, c.tag, c.motto, p.name AS boss, (SELECT COUNT(*) FROM clan_members m WHERE m.clan_id=c.id) AS n FROM clans c LEFT JOIN players p ON p.id=c.owner WHERE c.channel=? ORDER BY n DESC LIMIT 100`).all(ch);
  const msgs = q(`SELECT x.id, x.text, x.at, p.name, c.name AS clan FROM clan_msgs x JOIN clans c ON c.id=x.clan_id JOIN players p ON p.id=x.player_id WHERE c.channel=? ORDER BY x.id DESC LIMIT 40`).all(ch);
  const b = (act, id, label) => `<form method="post" action="/admin/${act}?channel=${ch}"><input type="hidden" name="id" value="${id}"><button>${label}</button></form>`;
  const kind = { bug: "🐞 Bug", idea: "💡 Idea", other: "💬 Other" };
  return `<h2>Feedback (${fb.length} new)</h2><div class="wrap"><table><tr><th>What</th><th>From</th><th>When</th><th></th></tr>
${fb.map(f => `<tr><td class="wrapok"><b>${kind[f.kind] || f.kind}</b><br>${esc(f.text)}</td><td>${f.name ? esc(f.name) : '<span class="sub">not joined</span>'}</td><td>${new Date(f.at).toLocaleString()}</td><td>${b("fbdone", f.id, "Done")}</td></tr>`).join("") || `<tr><td colspan="4" class="sub">No new feedback.</td></tr>`}</table></div>
<h2>Clans (${clans.length})</h2><div class="wrap"><table><tr><th>Clan</th><th>Boss</th><th class="num">Members</th><th></th></tr>
${clans.map(c => `<tr><td>[${esc(c.tag)}] <b>${esc(c.name)}</b>${c.motto ? `<br><span class="sub">${esc(c.motto)}</span>` : ""}</td><td>${esc(c.boss || "?")}</td><td class="num">${c.n}</td><td>${b("clandel", c.id, "Delete clan")}</td></tr>`).join("") || `<tr><td colspan="4" class="sub">No clans yet.</td></tr>`}</table></div>
<h2>Recent clan chat</h2><div class="wrap"><table><tr><th>Clan</th><th>Player</th><th>Message</th><th>When</th><th></th></tr>
${msgs.map(m => `<tr><td>${esc(m.clan)}</td><td>${esc(m.name)}</td><td class="wrapok">${esc(m.text)}</td><td>${new Date(m.at).toLocaleString()}</td><td>${b("msgdel", m.id, "Delete")}</td></tr>`).join("") || `<tr><td colspan="5" class="sub">No messages yet.</td></tr>`}</table></div>`;
}
function historyPage(url) {
  const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  const id = +url.searchParams.get("id");
  const p = q("SELECT * FROM players WHERE id=?").get(id);
  if (!p) return "No such player.";
  const cur = q("SELECT updated FROM saves WHERE player_id=? AND channel=?").get(id, ch);
  const sc = q("SELECT ever, play FROM scores WHERE player_id=? AND channel=?").get(id, ch);
  const rows = q("SELECT id, updated, ever, play FROM save_history WHERE player_id=? AND channel=? ORDER BY id DESC").all(id, ch);
  return page(`Saves for ${p.name}`, `<div class="sub"><a href="/admin?channel=${ch}">← back</a></div>
<p>Current save: ${sc ? `${big(sc.ever)} Duecks made, ${dur(sc.play)} played, saved ${new Date(cur.updated).toLocaleString()}` : "none"}</p>
<p class="sub">Restoring swaps in an older save. The current one is kept here too, so a restore can be undone. If the player has the game open, it loads the restored save within a minute.</p>
<div class="wrap"><table><tr><th>Saved</th><th class="num">Duecks made</th><th class="num">Played</th><th></th></tr>
${rows.map(r => `<tr><td>${new Date(r.updated).toLocaleString()}</td><td class="num">${big(r.ever)}</td><td class="num">${dur(r.play)}</td><td><form method="post" action="/admin/restore?channel=${ch}"><input type="hidden" name="id" value="${r.id}"><button>Restore this</button></form></td></tr>`).join("") || `<tr><td colspan="4" class="sub">No older saves yet. One is kept each hour.</td></tr>`}</table></div>`);
}
function adminPage(url) {
  const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  const t = now(), days = [];
  for (let i = 13; i >= 0; i--) days.push(day(t - i * 86400e3));
  const per = new Map(q(`SELECT day, COUNT(DISTINCT vid) AS people, COUNT(*) AS visits, AVG(secs) AS avg FROM events WHERE channel=? AND type='view' AND day>=? GROUP BY day`).all(ch, days[0]).map(r => [r.day, r]));
  const opens = q(`SELECT name, COUNT(*) AS n, COUNT(DISTINCT vid) AS people FROM events WHERE channel=? AND type='open' AND day>=? GROUP BY name ORDER BY n DESC LIMIT 25`).all(ch, days[7]);
  const tot = q(`SELECT COUNT(DISTINCT vid) AS people, COUNT(*) AS visits, AVG(secs) AS avg FROM events WHERE channel=? AND type='view' AND day>=?`).get(ch, days[7]);
  const players = q("SELECT COUNT(*) AS n FROM scores WHERE channel=?").get(ch).n;
  const active = q("SELECT COUNT(*) AS n FROM scores WHERE channel=? AND updated>?").get(ch, t - 86400e3).n;
  const flags = q(`SELECT f.*, p.name, p.tag, p.hidden, p.banned, p.trusted FROM flags f JOIN players p ON p.id=f.player_id WHERE f.channel=? AND f.reviewed=0 ORDER BY f.at DESC LIMIT 100`).all(ch);
  const top = q(`SELECT p.id, p.name, p.tag, p.hidden, p.banned, p.trusted, p.fake, s.* FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? ORDER BY s.ever DESC LIMIT 100`).all(ch);
  const maxP = Math.max(1, ...days.map(d => per.get(d)?.people || 0));
  const bars = days.map(d => { const r = per.get(d) || { people: 0, visits: 0, avg: 0 }; return `<div class="bar" title="${d}: ${r.people} people, ${r.visits} visits, avg ${dur(r.avg)}"><i style="height:${Math.round(r.people / maxP * 100)}%"></i><b>${r.people}</b><span>${d.slice(5)}</span></div>`; }).join("");
  const btn = (act, id, label) => `<form method="post" action="/admin/${act}?channel=${ch}"><input type="hidden" name="id" value="${id}"><button>${label}</button></form>`;
  return page("Dueck Clicker admin", `<div class="sub">Showing <b>${ch}</b> · switch to <a href="?channel=${ch === "beta" ? "main" : "beta"}">${ch === "beta" ? "main" : "beta"}</a></div>
${onlineHtml(ch)}
${usageHtml(ch)}
${liveHtml(ch)}
${pmHtml(ch)}
${fakeHtml(ch)}
${communityHtml(ch)}
<h2>Last 7 days</h2><div class="tiles">
<div class="tile"><b>${tot.people}</b><span>people</span></div><div class="tile"><b>${tot.visits}</b><span>visits</span></div>
<div class="tile"><b>${dur(tot.avg)}</b><span>average visit</span></div><div class="tile"><b>${players}</b><span>players on the leaderboard</span></div><div class="tile"><b>${active}</b><span>played in the last 24h</span></div></div>
<h2>People per day</h2><div class="chart">${bars}</div>
<h2>What people open (7 days)</h2><div class="wrap"><table><tr><th>Thing opened</th><th class="num">Times</th><th class="num">People</th></tr>
${opens.map(o => `<tr><td>${esc(o.name || "?")}</td><td class="num">${o.n}</td><td class="num">${o.people}</td></tr>`).join("") || `<tr><td colspan="3" class="sub">Nothing yet.</td></tr>`}</table></div>
<h2>Anti-cheat notes to review (${flags.length})</h2><div class="sub" style="margin-bottom:8px">Nothing happens to these players unless you press a button. They stay on the boards until you press Hide.
<b>Trust</b> means "I checked, they're fine": the score-jump notes stop for that player for good (Untrust in the players table undoes it).${NEW_RULES.has(ch) ? "" : " The score-jump checks are only switched on for: " + ([...NEW_RULES].join(", ") || "nothing") + "."}</div>
<form method="post" action="/admin/autotag?channel=${ch}" class="sub" style="margin-bottom:10px"${showAutoTag() ? "" : ` onsubmit="return confirm('Show the AutoClicker tag next to tagged players\\' names for EVERY player, on the leaderboards and in clans?')"`}>
${showAutoTag() ? `<b style="color:var(--acc)">Every player can see AutoClicker tags right now.</b>` : `<b>Only you can see AutoClicker tags.</b> Players are tagged automatically, but the tag only shows here on the admin page.`}
<input type="hidden" name="on" value="${showAutoTag() ? "" : "1"}"> <button>${showAutoTag() ? "Hide tags from players again" : "Show tags to all players"}</button></form>
<div class="wrap"><table><tr><th>Player</th><th>Why</th><th>When</th><th></th></tr>
${flags.map(f => `<tr><td>${esc(f.name)}${f.hidden ? ' <span class="tag">hidden</span>' : ""}${f.banned ? ' <span class="tag bad">banned</span>' : ""}</td><td class="wrapok"><b>${esc(f.reason)}</b><br><span class="sub">${esc(f.detail)}</span></td><td>${new Date(f.at).toLocaleString()}</td><td>${btn("dismiss", f.id, "Looks fine")} ${JUMP_REASONS.includes(f.reason) && !f.trusted ? btn("trust", f.player_id, "Trust") + " " : ""}${f.tag && f.tag !== CHEAT ? btn("untag", f.player_id, "Remove tag") + " " : ""}${f.tag === CHEAT ? "" : btn("cheater", f.player_id, "Cheater") + " "}${f.hidden ? "" : btn("hide", f.player_id, "Hide from board")}</td></tr>`).join("") || `<tr><td colspan="4" class="sub">Nothing to review.</td></tr>`}</table></div>
<h2>Lost login code</h2><form method="post" action="/admin/newcode?channel=${ch}" class="tile stack" onsubmit="return confirm('Make a new login code for this player? Their old code stops working right away.')"><span class="sub">Type the player's name exactly. They get a new login code (shown once on the next page) and their old code stops working. Their game on the server is kept.</span><input name="name" maxlength="32" placeholder="Player name, e.g. dihlong" required><button>Make a new login code</button></form>
<h2>Players (top 100 by Duecks made)</h2><div class="wrap"><table><tr><th>Name</th><th class="num">Duecks made</th><th class="num">Best /sec</th><th class="num">Clicks</th><th class="num">Played</th><th>Last save</th><th></th></tr>
${top.map(r => `<tr><td>${esc(r.name)}${r.tag ? ' <span class="tag bad">' + esc(r.tag) + "</span>" : ""}${r.cheat ? ' <span class="tag">beta tools</span>' : ""}${r.trusted ? ' <span class="tag">trusted</span>' : ""}${r.fake != null ? ' <span class="tag">fake</span>' : ""}${r.hidden ? ' <span class="tag">hidden</span>' : ""}${r.banned ? ' <span class="tag bad">banned</span>' : ""}</td><td class="num">${big(r.ever)}</td><td class="num">${big(r.best)}</td><td class="num">${big(r.clicks)}</td><td class="num">${dur(r.play)}</td><td>${new Date(r.updated).toLocaleString()}</td>
<td><a href="/admin/history?id=${r.id}&channel=${ch}">Saves</a> ${btn("rename", r.id, "Rename")} ${r.tag === CHEAT ? btn("uncheater", r.id, "Not a cheater") : btn("cheater", r.id, "Cheater")} ${r.tag && r.tag !== CHEAT ? btn("untag", r.id, "Remove tag") + " " : ""}${r.trusted ? btn("untrust", r.id, "Untrust") : btn("trust", r.id, "Trust")} ${r.hidden ? btn("unhide", r.id, "Show") : btn("hide", r.id, "Hide")} ${r.banned ? btn("unban", r.id, "Unban") : btn("ban", r.id, "Ban")} ${r.fake == null ? `<form method="post" action="/admin/newcode?channel=${ch}" onsubmit="return confirm('Make a new login code for ${esc(r.name).replace(/'/g, "")}? Their old code stops working right away.')"><input type="hidden" name="id" value="${r.id}"><button>New login code</button></form>` : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="sub">No players yet.</td></tr>`}</table></div>
`);
}
async function adminAction(req, res, url, act) {
  const body = await new Promise(ok => { let s = ""; req.on("data", c => { if (s.length < 5000) s += c; }); req.on("end", () => ok(s)); });
  const f = new URLSearchParams(body), id = +f.get("id");
  const chs = f.get("ch") === "both" ? ["beta", "main"] : CHANNELS.has(f.get("ch")) ? [f.get("ch")] : [];
  const setLive = (k, v) => { for (const c of chs) { if (v) q("INSERT INTO live(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(k + ":" + c, JSON.stringify(v)); else q("DELETE FROM live WHERE key=?").run(k + ":" + c); } };
  if (act === "fakeadd") {
    const amt = parseFloat(String(f.get("amt") || "").replace(/,/g, ""));
    if (amt > 0 && isFinite(amt) && chs.length) addFake(String(f.get("name") || ""), chs, f.get("how") === "n" ? -amt : amt);
  }
  if (act === "fakedel" && id > 0) delFake(id);
  if (act === "lowusage") { LOW_USAGE = !!f.get("on"); q("INSERT INTO live(key,value) VALUES('lowUsage',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(LOW_USAGE ? "true" : "false"); }
  if (act === "autotag") q("INSERT INTO live(key,value) VALUES('showAutoTag',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(f.get("on") ? "true" : "false");
  const pch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  if (act === "pmnew") {
    const question = String(f.get("question") || "").replace(/\s+/g, " ").trim().slice(0, 140);
    // answers, one per line, each optionally with a starting chance: "Pizza Gang | 50"
    const seen = new Set(), lines = [];
    for (const raw of String(f.get("opts") || "").split("\n")) {
      const [nm, pct] = raw.split("|"), name = nm.replace(/\s+/g, " ").trim().slice(0, 40);
      if (name && !seen.has(name.toLowerCase()) && lines.length < 6) { seen.add(name.toLowerCase()); lines.push({ name, pct: parseFloat(pct) }); }
    }
    if (!lines.length) { const y = parseFloat(f.get("yes")); lines.push({ name: "Yes", pct: y }, { name: "No", pct: 100 - y }); }
    const opts = lines.map(x => x.name), given = lines.filter(x => x.pct > 0 && x.pct < 100), rest = Math.max(0, 100 - given.reduce((a, x) => a + x.pct, 0));
    let fair = lines.map(x => x.pct > 0 && x.pct < 100 ? x.pct : (given.length < lines.length ? rest / (lines.length - given.length) : 0) || 1);
    const tot = fair.reduce((a, x) => a + x, 0); fair = fair.map(x => Math.min(.95, Math.max(.03, x / tot)));
    const at = f.get("at") ? new Date(f.get("at")).getTime() : NaN;
    const closes = isFinite(at) && at > now() ? at : now() + Math.min(720, Math.max(1, +f.get("hours") || 24)) * 3600e3;
    const cat = PM.cats.includes(f.get("cat")) ? f.get("cat") : "General";
    const b = PM.liq[f.get("liq")] || PM.liq.mid;
    if (question && opts.length >= 2) { const r = q("INSERT INTO pm_markets(channel,question,cat,opts,qty,b,closes,created,meta) VALUES(?,?,?,?,?,?,?,?,?)").run(pch, question, cat, JSON.stringify(opts), JSON.stringify(seedQty(fair, b)), b, closes, now(), JSON.stringify({ anchor: fair })); pmHist(r.lastInsertRowid, lmsr.prices(seedQty(fair, b), b), true); }
  }
  if (act === "pmleagues") q("INSERT INTO live(key,value) VALUES('pmLeagues',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(JSON.stringify(Object.keys(LEAGUES).filter(k => f.get("lg_" + k))));
  if (act === "pmleagues" || act === "pmsync") { syncSports(true).catch(() => {}); 
  }
  if (act === "pmclose" && id > 0) q("UPDATE pm_markets SET closes=MIN(closes,?) WHERE id=? AND status='open'").run(now(), id);
  if (act === "pmresolve" && id > 0 && f.get("win") !== null) pmSettle(id, Math.floor(+f.get("win")));
  if (act === "pmvoid" && id > 0) pmSettle(id, null);
  if (act === "announce") {
    const text = String(f.get("text") || "").replace(/\s+/g, " ").trim().slice(0, 200);
    setLive("announce", f.get("clear") || !text ? null : { id: crypto.randomBytes(6).toString("hex"), text, at: now() });
  }
  if (act === "event") {
    const e = EVENTS[f.get("kind")], mins = Math.min(1440, Math.max(5, +f.get("mins") || 60));
    const label = String(f.get("label") || "").replace(/[^\p{L}\p{N} ×x!'.,:-]/gu, "").trim().slice(0, 40);
    setLive("event", f.get("stop") || !e ? null : { id: crypto.randomBytes(6).toString("hex"), name: label ? `${label} (${e.name})` : e.name, cm: e.cm || 1, km: e.km || 1, ends: now() + mins * 60e3 });
  }
  if (act === "restore" && id > 0) {
    const h = q("SELECT * FROM save_history WHERE id=?").get(id);
    if (h) {
      const cur = q("SELECT data, updated FROM saves WHERE player_id=? AND channel=?").get(h.player_id, h.channel);
      const sc = q("SELECT ever, play FROM scores WHERE player_id=? AND channel=?").get(h.player_id, h.channel) || { ever: 0, play: 0 };
      db.exec("BEGIN");
      try {
        if (cur) q("INSERT INTO save_history(player_id,channel,data,updated,ever,play) VALUES(?,?,?,?,?,?)").run(h.player_id, h.channel, cur.data, cur.updated, sc.ever, sc.play);
        q("UPDATE saves SET data=?, updated=?, rev=rev+1, ver=ver+1, usid=NULL WHERE player_id=? AND channel=?").run(h.data, now(), h.player_id, h.channel);
        let st = null; try { st = stats(JSON.parse(h.data)); } catch {}
        if (st) writeScores(h.player_id, h.channel, st, now());
        db.exec("COMMIT");
      } catch (e) { db.exec("ROLLBACK"); throw e; }
      res.writeHead(303, { Location: `/admin/history?id=${h.player_id}&channel=${h.channel}` });
      return res.end();
    }
  }
  // a lost login code: make a new one (only its hash is stored, like every code) and show it once
  if (act === "newcode") {
    const nm = String(f.get("name") || "").trim();
    const p = id > 0 ? q("SELECT id, name FROM players WHERE id=?").get(id) : nm ? q("SELECT id, name FROM players WHERE name=? COLLATE NOCASE ORDER BY id LIMIT 1").get(nm) : null;
    if (!p) return send(res, 404, page("No such player", `<div class="sub"><a href="/admin?channel=${pch}">← back</a></div><p>Nobody is called <b>${esc(nm)}</b>. Check the spelling on the leaderboard.</p>`));
    const token = crypto.randomBytes(32).toString("base64url");
    q("UPDATE players SET token_hash=? WHERE id=?").run(sha(token), p.id);
    return send(res, 200, page(`New login code for ${p.name}`, `<div class="sub"><a href="/admin?channel=${pch}">← back</a></div>
<div class="tile"><p>New login code for <b>${esc(p.name)}</b>. Their old code no longer works. This code is only shown now, so copy it before leaving this page.</p>
<textarea readonly rows="2" style="width:100%;font:600 15px monospace" onclick="this.select()">${token}</textarea>
<p class="sub">Give it to the player privately. In the game: Leaderboard tab, "Already joined on another device? Sign in", paste the code. Anyone with this code can play as them.</p></div>`), { "Cache-Control": "no-store" });
  }
  if (id > 0) {
    if (act === "fbdone") q("UPDATE feedback SET done=1 WHERE id=?").run(id);
    if (act === "msgdel") q("DELETE FROM clan_msgs WHERE id=?").run(id);
    if (act === "clandel") { q("DELETE FROM clan_members WHERE clan_id=?").run(id); q("DELETE FROM clan_msgs WHERE clan_id=?").run(id); q("DELETE FROM clans WHERE id=?").run(id); }
    if (act === "dismiss") q("UPDATE flags SET reviewed=1 WHERE id=?").run(id);
    if (act === "rename") { let n = "Player" + id; while (q("SELECT 1 FROM players WHERE name=? AND id<>?").get(n, id)) n = "Player" + id + "_" + crypto.randomInt(1000); q("UPDATE players SET name=?, can_rename=1 WHERE id=?").run(n, id); }
    if (act === "cheater") { q("UPDATE players SET tag=?, trusted=0 WHERE id=?").run(CHEAT, id); q("UPDATE flags SET reviewed=1 WHERE player_id=?").run(id); }
    if (act === "uncheater") q("UPDATE players SET tag=NULL WHERE id=? AND tag=?").run(id, CHEAT);
    if (act === "untag") { q("UPDATE players SET tag=NULL WHERE id=?").run(id); q("UPDATE flags SET reviewed=1 WHERE player_id=? AND reason='AutoClicker tag'").run(id); }
    if (act === "trust") { q("UPDATE players SET trusted=1 WHERE id=?").run(id); q(`UPDATE flags SET reviewed=1 WHERE player_id=? AND reason IN (${JUMP_REASONS.map(() => "?").join(",")})`).run(id, ...JUMP_REASONS); }
    if (act === "untrust") q("UPDATE players SET trusted=0 WHERE id=?").run(id);
    if (act === "hide" || act === "unhide") q("UPDATE players SET hidden=? WHERE id=?").run(act === "hide" ? 1 : 0, id);
    if (act === "ban" || act === "unban") q("UPDATE players SET banned=? WHERE id=?").run(act === "ban" ? 1 : 0, id);
    if (act === "hide" || act === "ban") q("UPDATE flags SET reviewed=1 WHERE player_id=?").run(id);
  }
  res.writeHead(303, { Location: "/admin?channel=" + (CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta") });
  res.end();
}

// ---------- server ----------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const isAdmin = url.pathname === "/admin" || url.pathname.startsWith("/admin/");
  meter(req, res, isAdmin ? "Admin page (you)" : req.method === "OPTIONS" ? "Browser pre-checks (OPTIONS)" : routes[req.method + " " + url.pathname] ? req.method + " " + url.pathname : "Unknown addresses (bots, typos)");
  const origin = req.headers.origin;
  const cors = origin && ORIGINS.includes(origin) ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {};
  try {
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      if (!adminOk(req)) {
        if (limited("adminFail", clientIp(req))) return send(res, 429, "Too many wrong passwords. Wait 15 minutes.");
        return send(res, 401, ADMIN_PASSWORD ? "Password needed." : "Set ADMIN_PASSWORD in the .env file to turn this page on.", { "WWW-Authenticate": 'Basic realm="Dueck admin"' });
      }
      if (req.method === "POST" && url.pathname.startsWith("/admin/")) return adminAction(req, res, url, url.pathname.slice(7));
      if (url.pathname === "/admin/history") return send(res, 200, historyPage(url));
      if (url.pathname === "/admin/online") { const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta"; return send(res, 200, { n: onlineNow(ch), other: onlineNow(ch === "beta" ? "main" : "beta"), who: playingNow(ch) }); }
      return send(res, 200, adminPage(url));
    }
    if (req.method === "OPTIONS") {
      return send(res, 204, "", { ...cors, "Access-Control-Allow-Methods": "GET,POST,PUT", "Access-Control-Allow-Headers": "Content-Type,Authorization,Content-Encoding", "Access-Control-Max-Age": "86400" });
    }
    const h = routes[req.method + " " + url.pathname];
    if (!h) return send(res, 404, { error: "Not found." }, cors);
    let out = await h(req, url);
    let code = 200;
    if (Array.isArray(out)) [code, out] = out;
    if (code === 204) { res.writeHead(204, cors); return res.end(); }
    send(res, code, out, cors);
  } catch (e) {
    if (e.code === 413 || e.code === 400) return send(res, e.code, { error: e.code === 413 ? "Too big." : "Bad request." }, cors);
    console.error(e);
    send(res, 500, { error: "Server error." }, cors);
  }
});

// ---------- upkeep: nightly backup, and drop analytics older than 400 days ----------
// ---------- who's on the site right now ----------
// An open, visible tab sends a heartbeat every minute, so anyone heard from in the last 2.5 minutes counts as here.
const HERE_MS = 150e3;
// (in low usage mode the open tabs only check in every 3 minutes, so the window is longer)
const onlineNow = ch => q("SELECT COUNT(DISTINCT vid) AS n FROM events WHERE type='view' AND at>? AND channel=?").get(now() - (LOW_USAGE ? 400e3 : HERE_MS), ch).n;
const playingNow = ch => q(`SELECT p.name, p.tag FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.updated>? AND p.banned=0 ORDER BY s.updated DESC LIMIT 100`).all(ch, now() - 3 * 60e3);
// one reading a minute, so the admin page can show today's peak and a 24-hour chart
setInterval(() => { try { const t = now(); for (const ch of CHANNELS) q("INSERT INTO online_log(at,channel,n) VALUES(?,?,?)").run(t, ch, onlineNow(ch)); } catch (e) {} }, 60e3).unref();
function onlineHtml(ch) {
  const t = now(), other = ch === "beta" ? "main" : "beta", n = onlineNow(ch), who = playingNow(ch);
  const midnight = new Date(t); midnight.setHours(0, 0, 0, 0);
  const peak = q("SELECT n, at FROM online_log WHERE channel=? AND at>=? ORDER BY n DESC, at ASC LIMIT 1").get(ch, +midnight);
  const hours = [];
  for (let i = 23; i >= 0; i--) { const h0 = new Date(t - i * 3600e3); h0.setMinutes(0, 0, 0); hours.push(+h0); }
  const per = new Map(q("SELECT (at/3600000)*3600000 AS h, MAX(n) AS n FROM online_log WHERE channel=? AND at>=? GROUP BY at/3600000").all(ch, hours[0]).map(r => [r.h, r.n]));
  const maxH = Math.max(1, ...hours.map(h => per.get(h) || 0));
  const hm = x => new Date(x).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const bars = hours.map(h => { const v = per.get(h) || 0; return `<div class="bar" title="${hm(h)}: up to ${v} at once"><i style="height:${Math.round(v / maxH * 100)}%"></i><b>${v || ""}</b><span>${new Date(h).getHours()}</span></div>`; }).join("");
  return `<h2>On the site right now</h2><div class="tiles">
<div class="tile"><b id="onNow">${n}</b><span>${n === 1 ? "person" : "people"} on ${ch} now · updates by itself</span></div>
<div class="tile"><b id="onOther">${onlineNow(other)}</b><span>on ${other} now</span></div>
<div class="tile"><b id="onPlay">${who.length}</b><span>signed-in players playing</span></div>
<div class="tile"><b>${peak ? peak.n : n}</b><span>most at once today${peak && peak.n ? ", at " + hm(peak.at) : ""}</span></div></div>
<p class="sub" id="onWho">${who.length ? "Playing: " + who.map(w => esc(w.name) + (w.tag ? ` <span class="tag">${esc(w.tag)}</span>` : "")).join(", ") : "No signed-in players playing right now."} People who haven't joined the leaderboard count above but have no name.</p>
<h2>Most at once, last 24 hours</h2><div class="chart">${bars}</div>
<script>setInterval(async()=>{try{const j=await (await fetch("/admin/online?channel=${ch}",{cache:"no-store"})).json();
document.getElementById("onNow").textContent=j.n;document.getElementById("onOther").textContent=j.other;document.getElementById("onPlay").textContent=j.who.length;
const e=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById("onWho").innerHTML=(j.who.length?"Playing: "+j.who.map(w=>e(w.name)+(w.tag?' <span class="tag">'+e(w.tag)+'</span>':"")).join(", "):"No signed-in players playing right now.")+" People who haven't joined the leaderboard count above but have no name."}catch(err){}},20000)</script>`;
}
function upkeep() {
  try {
    const f = path.join(BACKUP_DIR, `dueck-${day(now())}.db`);
    if (!fs.existsSync(f)) db.exec(`VACUUM INTO '${f.replace(/'/g, "''")}'`);
    const old = fs.readdirSync(BACKUP_DIR).filter(n => /^dueck-\d{4}-\d\d-\d\d\.db$/.test(n)).sort();
    for (const n of old.slice(0, Math.max(0, old.length - 14))) fs.unlinkSync(path.join(BACKUP_DIR, n));
    q("DELETE FROM events WHERE at<?").run(now() - 400 * 86400e3);
    q("DELETE FROM periods WHERE period LIKE 'd%' AND period<?").run("d" + day(now() - 40 * 86400e3));
    q("DELETE FROM mkt WHERE at<?").run(now() - 86400e3);
    q("DELETE FROM online_log WHERE at<?").run(now() - 30 * 86400e3);
    q("DELETE FROM pm_hist WHERE at<?").run(now() - 30 * 86400e3);
    q("DELETE FROM usage WHERE hour<?").run(now() - 90 * 86400e3);
  } catch (e) { console.error("upkeep failed:", e.message); }
}
setTimeout(upkeep, 10e3).unref();
// sports games and the house's made-up bets, every 3 minutes
setTimeout(() => syncSports().catch(e => console.error("sports sync failed:", e.message)), 15e3).unref();
setInterval(() => { syncSports().catch(e => console.error("sports sync failed:", e.message)); try { houseTick(); } catch (e) { console.error(e); } }, +process.env.PM_TICK_MS || 3 * 60e3).unref();
setInterval(upkeep, 6 * 3600e3).unref();

server.listen(PORT, HOST, () => console.log(`Dueck server listening on http://${HOST}:${PORT}  (allowed sites: ${ORIGINS.join(", ")})`));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { server.close(); try { flushUse(); } catch {} db.close(); process.exit(0); });
