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
const DQ = require("./dueckillion.js");

// ---------- config (set these in the .env file next to this script) ----------
loadEnv(process.env.ENV_FILE || path.join(__dirname, ".env"));
const PORT = +(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1"; // only the tunnel talks to us, never the open internet
const DB_PATH = process.env.DB_PATH || path.join(__dirname, "data", "dueck.db");
const BACKUP_DIR = process.env.BACKUP_DIR || path.join(__dirname, "data", "backups");
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
// Only the real game site may use the server. Copies of the game run from someone's own computer (localhost, 127.0.0.1,
// a file opened from Downloads, which says "null") are refused, even if an older .env still lists them.
// For testing a copy on this computer, set ALLOW_LOCAL_COPIES=1 in the .env file.
const isLocalOrigin = o => o === "null" || /^https?:\/\/(localhost|127\.\d+\.\d+\.\d+|\[::1\]|0\.0\.0\.0)(:\d+)?$/i.test(o);
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://sethbot1.github.io").split(",").map(s => s.trim()).filter(Boolean)
  .filter(o => process.env.ALLOW_LOCAL_COPIES === "1" || !isLocalOrigin(o));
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
// Cheater: set by the admin. Left off every leaderboard and out of clan totals.
const CHEAT = "Cheater", notCheat = "COALESCE(p.tag,'')<>'Cheater'";
function clanMembers(ch, c, me) {
  const rows = q(`SELECT p.id, p.name, p.tag, p.banned, p.hidden, s.cheat, COALESCE(s.ever,0) AS ever, s.updated, COALESCE(a.g,0) AS d7, COALESCE(b.g,0) AS d30
    FROM clan_members m JOIN players p ON p.id=m.player_id LEFT JOIN scores s ON s.player_id=m.player_id AND s.channel=?
    LEFT JOIN ${gainSql} a ON a.pid=m.player_id LEFT JOIN ${gainSql} b ON b.pid=m.player_id
    WHERE m.clan_id=? ORDER BY ever DESC, m.joined ASC`).all(ch, ...gainArgs(ch, 7), ...gainArgs(ch, 30), c.id);
  return rows.map(x => {
    const off = !!(x.cheat || x.banned || x.hidden || x.tag === CHEAT); // they don't count towards the clan total, same as the leaderboard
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
const BOARDS = ["kaswon", "kaslost", "ever", "d7", "d30", "week", "month", "best", "clicks", "play", "ach", "td", "fish", "mafia", "ski", "foot", "pz", "pzr", "ns", "nsfr", "dc", "cod", "bb", "jet", "kas", "dark", "drive", "run"];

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
const MINI = ["td", "fish", "mafia", "ski", "foot", "pz", "pzr", "ns", "nsfr", "dc", "cod", "bb", "jet", "kas", "dark", "drive", "run"];
function addCol(table, col, def) { if (!db.prepare(`PRAGMA table_info(${table})`).all().some(c => c.name === col)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} ${def}`); }
addCol("players", "tag", "TEXT");
addCol("players", "can_rename", "INTEGER NOT NULL DEFAULT 0");
addCol("players", "vid", "TEXT");
addCol("players", "play_from", "REAL"); // set when an admin resets their save: play time counts from here // the anonymous device id it was made on: up to 3 accounts per device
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
// ---------- seasons ----------
// Season 2 starts on the main channel right after the live show (11:40 AM Central on 14 Dec 2026, about 9 minutes long;
// same moment as S2_END in js/19-season2.js). Each scores row says which season its numbers are from. Season 1's
// final numbers are kept in season_scores, so they can still be shown after the reset.
const S1_END = Date.UTC(2026, 11, 14, 17, 40, 0) + 538e3, SEASON_CH = new Set(["main"]);
const L_S2_SOON = "Season 2 is starting. Your game will be saved in a moment.";
const L_S2_ON = "Season 2 has started, so this Season 1 game can't replace your Season 2 game. Reload the page to play Season 2.";
const curSeason = ch => SEASON_CH.has(ch) && now() >= S1_END ? 2 : 1;
addCol("scores", "season", "INTEGER NOT NULL DEFAULT 1");
db.exec(`CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY, value TEXT NOT NULL);`);
// the same columns as scores, plus the season they were kept for
const SCORE_COLS = db.prepare("PRAGMA table_info(scores)").all().map(c => c.name).filter(c => c !== "season");
// each player's last Season 1 cloud save, kept for good (save history only keeps the newest 48 copies)
db.exec(`CREATE TABLE IF NOT EXISTS season_saves(player_id INTEGER NOT NULL, channel TEXT NOT NULL, season INTEGER NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(player_id, channel, season));`);
db.exec(`CREATE TABLE IF NOT EXISTS season_scores(season INTEGER NOT NULL, ${SCORE_COLS.map(c => `${c} ${["player_id", "updated", "asc", "ach", "cheat"].includes(c) ? "INTEGER" : c === "channel" ? "TEXT" : "REAL"} NOT NULL DEFAULT 0`).join(", ")},
  PRIMARY KEY(season, player_id, channel));`);
for (const c of SCORE_COLS) addCol("season_scores", c, c === "channel" ? "TEXT NOT NULL DEFAULT ''" : "REAL NOT NULL DEFAULT 0");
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

// Alden Heinz's save was edited too (1.00e+100 Duecks), marked once here.
if (!q("SELECT 1 FROM live WHERE key='cheaterAlden'").get()) {
  q("UPDATE players SET tag='Cheater', trusted=0 WHERE name='Alden Heinz' COLLATE NOCASE AND fake IS NULL").run();
  q("INSERT INTO live(key,value) VALUES('cheaterAlden','true')").run();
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
const LIMITS = { pm: [60, 60e3], save: [30, 60e3], load: [30, 60e3], chat: [20, 60e3], clan: [30, 60e3], clanpw: [10, 3600e3], mkt: [60, 60e3], feedback: [5, 3600e3], driveup: [20, 60e3], event: [3000, 60e3], board: [1500, 60e3], adminFail: [10, 900e3], register: [500, 3600e3], dq: [240, 60e3] };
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

// ---------- Dueck Drive: one ghost (the fastest time trial run) per player per track ----------
// ---------- Dueckillion: how many players gave each answer to each prompt (the crowd rarity) ----------
db.exec(`CREATE TABLE IF NOT EXISTS dq_answers(channel TEXT NOT NULL, q TEXT NOT NULL, a TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(channel, q, a))`);
db.exec(`CREATE TABLE IF NOT EXISTS dq_totals(channel TEXT NOT NULL, q TEXT NOT NULL, total INTEGER NOT NULL, PRIMARY KEY(channel, q))`);
db.exec(`CREATE TABLE IF NOT EXISTS drive_ghosts(channel TEXT NOT NULL, track TEXT NOT NULL, player_id INTEGER NOT NULL, ms INTEGER NOT NULL, car TEXT NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(channel, track, player_id))`);
db.exec("CREATE INDEX IF NOT EXISTS drive_ghosts_t ON drive_ghosts(channel, track, ms)");
// where each route starts and the least ground a real run covers (metres); a ghost that doesn't fit is turned away
const DRIVE = { auto: [680, -688, 4600], coast: [-886, 677, 2000], town: [162, 386, 5200], pass: [-885, -570, 2600], rally: [-261, -150, 2700], grand: [93, 1186, 6700] };
// the autodromo was redrawn (shorter, new start line): drop ghosts recorded on the old layout, once
db.exec("CREATE TABLE IF NOT EXISTS drive_mig(id TEXT PRIMARY KEY)");
if (!db.prepare("SELECT 1 FROM drive_mig WHERE id='auto2'").get()) { db.exec("DELETE FROM drive_ghosts WHERE track='auto'"); db.prepare("INSERT INTO drive_mig(id) VALUES('auto2')").run(); }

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
    pz: num(o(save.pz).bc), pzr: num(o(save.pz).br), ns: num(o(save.ns).wins), nsfr: num(o(o(save.ns).fr).esc), dc: num(o(save.dc).days), cod: num(o(save.cod).best), bb: num(o(save.bb).best), jet: num(o(save.jet).best), drive: num(o(save.drv).pts), run: Math.max(num(o(save.crd).best), num(o(save.run).best)), kas: num(o(save.kas).best), dark: num(o(save.dark).t),
    kasnet: typeof o(save.kas).net === "number" && isFinite(save.kas.net) ? save.kas.net : 0,
    season: save.s2 && typeof save.s2 === "object" && !Array.isArray(save.s2) ? 2 : 1,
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
  mafia: "Mafia jobs", ski: "skiing", foot: "football titles", pz: "Pizzeria Classic", pzr: "Pizzeria Rush", ns: "Night Shift", nsfr: "Night Shift free roam", dc: "Dueckcraft days", cod: "Call of Dueck survival wave", bb: "Dueck Blast", jet: "Espresso Jet", drive: "Dueck Drive", run: "Corri Dueck", kas: "casino biggest win", dark: "Helen Keller Simulator time", kasnet: "casino winnings", "-kasnet": "casino losses" };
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
    const others = q("SELECT COUNT(*) AS n FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.player_id<>? AND p.fake IS NULL").get(ch, pid).n; // fake players don't count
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
// Season 1's final numbers: every row once when Season 1 ends (keepSeason1All), and each player's own row again
// right before their first Season 2 save replaces it, so progress made in the last minutes still counts.
function keepSeason1(pid, ch, replace) {
  q(`INSERT OR ${replace ? "REPLACE" : "IGNORE"} INTO season_saves(player_id, channel, season, data, updated)
     SELECT v.player_id, v.channel, 1, v.data, v.updated FROM saves v JOIN scores s ON s.player_id=v.player_id AND s.channel=v.channel
     WHERE v.player_id=? AND v.channel=? AND s.season=1`).run(pid, ch);
  q(`INSERT OR ${replace ? "REPLACE" : "IGNORE"} INTO season_scores(season, ${SCORE_COLS.join(",")})
     SELECT 1, ${SCORE_COLS.join(",")} FROM scores WHERE player_id=? AND channel=? AND season=1`).run(pid, ch);
}
function keepSeason1All() {
  if (now() < S1_END || q("SELECT 1 FROM meta WHERE key='season1_kept'").get()) return;
  db.exec("BEGIN");
  try {
    const ch = [...SEASON_CH].map(c => `'${c}'`).join(",");
    const n = q(`INSERT OR IGNORE INTO season_scores(season, ${SCORE_COLS.join(",")}) SELECT 1, ${SCORE_COLS.join(",")} FROM scores WHERE season=1 AND channel IN (${ch})`).run().changes;
    q(`INSERT OR IGNORE INTO season_saves(player_id, channel, season, data, updated) SELECT v.player_id, v.channel, 1, v.data, v.updated
       FROM saves v JOIN scores s ON s.player_id=v.player_id AND s.channel=v.channel WHERE s.season=1 AND v.channel IN (${ch})`).run();
    q("INSERT INTO meta(key,value) VALUES('season1_kept',?)").run(String(now()));
    db.exec("COMMIT");
    console.log(`Season 1 leaderboard kept: ${n} rows.`);
  } catch (e) { db.exec("ROLLBACK"); throw e; }
}
function writeScores(pid, ch, st, t) {
  const cols = ["ever", "best", "clicks", "play", "asc", "crown", "ach", "cheat", ...MINI, "kasnet", "season"];
  st = { ...st, season: st.season === 2 ? 2 : 1 };
  q(`INSERT INTO scores(player_id,channel,${cols.join(",")},updated) VALUES(?,?,${cols.map(() => "?").join(",")},?)
     ON CONFLICT(player_id,channel) DO UPDATE SET ${cols.map(c => `${c}=excluded.${c}`).join(",")},updated=excluded.updated`)
    .run(pid, ch, ...cols.map(c => st[c]), t);
}
function getLive(ch) {
  const r = k => { const v = q("SELECT value FROM live WHERE key=?").get(k + ":" + ch); return v ? JSON.parse(v.value) : null; };
  const ev = r("event");
  return { announce: r("announce"), refresh: r("refresh"), event: ev && ev.ends > now() ? ev : null, cheaters: [], low: LOW_USAGE, gz: true };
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
const seasonSql = ch => curSeason(ch) > 1 ? `s.season=${curSeason(ch)} AND ` : "";   // after a reset, only this season's rows
const realTop = ch => q(`SELECT COALESCE(MAX(s.ever),0) AS v FROM scores s JOIN players p ON p.id=s.player_id
  WHERE ${seasonSql(ch)}s.channel=? AND p.fake IS NULL AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`).get(ch).v;
function fakeScores() {
  const tops = {};
  keepSeason1All();   // a reset keeps their Season 1 numbers first, then they move to this season
  for (const f of q("SELECT p.id, p.fake, s.channel, s.ever, s.season FROM players p JOIN scores s ON s.player_id=p.id WHERE p.fake IS NOT NULL AND p.fake<>0").all()) { // (fake = 0 are the simulated ones in fakes.js)
    const v = f.fake > 0 ? Math.round((tops[f.channel] ??= realTop(f.channel)) * f.fake) : -f.fake;
    const sn = curSeason(f.channel);
    if (v !== f.ever || sn !== f.season) q("UPDATE scores SET ever=?, season=? WHERE player_id=? AND channel=?").run(v, sn, f.id, f.channel);
  }
}
function addFake(name, chs, fake) {
  const c = cleanName(name); if (c.err && !/^[A-Za-z0-9 _.-]{3,16}$/.test(String(name).trim())) return c.err;
  const nm = c.name || String(name).trim();
  if (q("SELECT 1 FROM players WHERE name=?").get(nm)) return "That name is taken.";
  const r = q("INSERT INTO players(name,token_hash,created,last_seen,fake) VALUES(?,?,?,?,?)").run(nm, sha(crypto.randomBytes(32).toString("hex")), now(), now(), fake);
  for (const ch of chs) writeScores(r.lastInsertRowid, ch, { season: curSeason(ch), ever: 0, best: 0, clicks: 0, play: 0, asc: 0, crown: 0, ach: 0, cheat: 0, ...Object.fromEntries(MINI.map(m => [m, 0])), kasnet: 0 }, now());
  fakeScores();
  return null;
}
const delFake = id => fakes.remove(id);
// simulated fake players on every board (settings on the admin page); see fakes.js
const fakes = require("./fakes.js")({ db, q, now, day, sha, crypto, cleanName, cleanText, writeScores, MINI, CHANNELS, notCheat, leaveClan,
  curSeason, seasonStart: ch => curSeason(ch) > 1 ? S1_END : 0, keepSeason1All });
setTimeout(() => { try { fakes.sync(); } catch (e) { console.error("fake players:", e.message); } }, 2e3).unref();
setInterval(() => { try { fakes.tick(); } catch (e) { console.error("fake players:", e.message); } }, 60e3).unref();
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
    // a Season 2 save before Season 2 has started here (a few seconds of clock difference): the game tries again soon
    if (st.season > curSeason(ch)) return [425, { error: L_S2_SOON }];
    // once Season 2 has started, a Season 1 save (an old tab, another device) never replaces a Season 2 game; the game
    // shows the message, and a Season 2 copy of the game loads the Season 2 save instead
    if (st.season === 1 && curSeason(ch) === 2 && (q("SELECT season FROM scores WHERE player_id=? AND channel=?").get(p.id, ch) || {}).season === 2)
      return [410, { error: L_S2_ON, season: 2 }];
    // Play time only counts while the game is open, so a Season 2 save can't have more of it than time has passed since
    // Season 2 began (or since an admin reset this player). A save that does is an old Season 1 save sent as Season 2, or
    // a reset player's old game: the game is told to load the save on the server instead, and the admin page gets a note.
    if (st.season === 2 && curSeason(ch) === 2) {
      const pf = (q("SELECT play_from FROM players WHERE id=?").get(p.id) || {}).play_from || 0;
      const allowed = (t - Math.max(S1_END, pf)) / 1000 + 300;
      if (st.play > allowed) {
        addFlag(p.id, ch, "too much play time", `Their save says ${dur(st.play)} played and ${big(st.ever)} Duecks made, but Season 2${pf > S1_END ? " (or their reset)" : ""} only started ${dur(allowed - 300)} ago. The save was turned away and their game was told to load the save on the server.`);
        return [409, { error: "Your save was restored. Loading it now.", restored: true }];
      }
    }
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
      // first Season 2 save: keep this player's last Season 1 numbers and save before they're replaced
      if (prev && st.season === 2 && (prev.season || 1) === 1) keepSeason1(p.id, ch, true);
      q("INSERT INTO saves(player_id,channel,data,updated,ver,usid) VALUES(?,?,?,?,1,?) ON CONFLICT(player_id,channel) DO UPDATE SET data=excluded.data, updated=excluded.updated, ver=ver+1, usid=excluded.usid").run(p.id, ch, b.save, t, isId(b.usid) ? b.usid : null);
      writeScores(p.id, ch, st, t);
      trackPeriods(p.id, ch, st.ever);
      // Season 2 starts from zero, so its first save counts in full on the 7- and 30-day boards
      if (prev && st.season === 2 && (prev.season || 1) === 1) q("UPDATE periods SET start=0 WHERE player_id=? AND channel=? AND period=?").run(p.id, ch, "d" + day(t));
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

  // ---------- Dueck Drive: time trial ghosts ----------
  async "POST /api/drive/ghost"(req) {
    const p = auth(req); if (!p) return [401, { error: "Sign in first." }];
    if (p.banned || limited("driveup", p.id)) return [204, null];
    const b = await readBody(req, 70000), ch = CHANNELS.has(b.channel) ? b.channel : null, tr = String(b.track || ""), ms = Math.round(num(b.ms)), d = b.data;
    if (!ch || !DRIVE[tr] || !(ms >= 15000 && ms <= 1500000) || !d || !Array.isArray(d.p)) return [400, { error: "Bad ghost." }];
    const a = d.p, hz = num(d.hz) || 8, n = a.length / 3;
    // speed limits, in metres a second: the fastest car fully upgraded tops out near 170 with nitro, so 220 at any moment and
    // 160 on average leave room for jumps and downhills; anything faster is a faked run
    if (hz !== 8 || a.length < 30 || a.length > 24000 || a.length % 3 || Math.abs(n / hz - ms / 1000) > 3.5) return [400, { error: "Bad ghost." }];
    let len = 0;
    for (let i = 0; i < a.length; i++) if (!Number.isInteger(a[i]) || Math.abs(a[i]) > 40000) return [400, { error: "Bad ghost." }];
    for (let i = 1; i < n; i++) { const dd = Math.hypot(a[i * 3] - a[i * 3 - 3], a[i * 3 + 1] - a[i * 3 - 2]) / 10; len += dd; if (dd * hz > 220) return [400, { error: "That run isn't possible." }]; }
    const [sx, sz, minLen] = DRIVE[tr];
    if (len < minLen || len / (ms / 1000) > 160 || Math.hypot(a[0] / 10 - sx, a[1] / 10 - sz) > 200) return [400, { error: "That run doesn't fit the route." }];
    const car = String(b.car || "").replace(/[^A-Za-z0-9 ]/g, "").slice(0, 16) || "Car", old = q("SELECT ms FROM drive_ghosts WHERE channel=? AND track=? AND player_id=?").get(ch, tr, p.id);
    const vis = `FROM drive_ghosts g JOIN players p ON p.id=g.player_id LEFT JOIN scores s ON s.player_id=g.player_id AND s.channel=g.channel WHERE g.channel=? AND g.track=? AND COALESCE(s.cheat,0)=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`;
    let improved = false;
    if (!old || ms < old.ms) { q("INSERT INTO drive_ghosts(channel,track,player_id,ms,car,data,at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(channel,track,player_id) DO UPDATE SET ms=excluded.ms, car=excluded.car, data=excluded.data, at=excluded.at").run(ch, tr, p.id, ms, car, JSON.stringify({ v: 1, hz: 8, ms, car: Math.max(0, Math.min(9, num(d.car) | 0)), color: String(d.color || "").slice(0, 9), p: a }), now()); improved = true; }
    const best = improved ? ms : old.ms, rank = q(`SELECT COUNT(*) AS n ${vis} AND g.ms<?`).get(ch, tr, best).n + 1;
    return { ok: true, improved, rank };
  },
  // Dueckillion: the game sends the answer it matched (only on a player's first try of a game); a real answer to
  // that prompt is counted, and the reply says how many players gave it, out of how many, plus the top three.
  async "POST /api/dq/answer"(req) {
    const d = await readBody(req, 1024);
    const ch = d.channel, qid = String(d.q || ""), a = String(d.a || "");
    if (!CHANNELS.has(ch) || !/^([a-z0-9_]{1,24}(:[a-z]|:n\d{1,2})?|[ckpux](\.[a-z0-9_]{1,24}){1,2})$/.test(qid) || !/^[a-z0-9]{1,40}$/.test(a)) return [400, { error: "Bad answer." }];
    if (limited("dq", clientIp(req))) return [429, { error: "Slow down." }];
    if (!DQ.valid(ch, qid, a)) return [404, { error: "Not on the list." }];
    q("INSERT INTO dq_answers(channel,q,a,n) VALUES(?,?,?,1) ON CONFLICT(channel,q,a) DO UPDATE SET n=n+1").run(ch, qid, a);
    q("INSERT INTO dq_totals(channel,q,total) VALUES(?,?,1) ON CONFLICT(channel,q) DO UPDATE SET total=total+1").run(ch, qid);
    const n = q("SELECT n FROM dq_answers WHERE channel=? AND q=? AND a=?").get(ch, qid, a).n;
    const total = q("SELECT total FROM dq_totals WHERE channel=? AND q=?").get(ch, qid).total;
    const top = q("SELECT a, n FROM dq_answers WHERE channel=? AND q=? ORDER BY n DESC, a ASC LIMIT 3").all(ch, qid).map(r => [r.a, r.n]);
    return { n, total, top };
  },
  "GET /api/drive/board"(req, url) {
    const ch = url.searchParams.get("channel"), tr = url.searchParams.get("track");
    if (!CHANNELS.has(ch) || !DRIVE[tr]) return [400, { error: "Bad track." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const me = auth(req);
    const rows = q(`SELECT g.rowid AS pid, g.player_id AS own, p.name, g.car, g.ms FROM drive_ghosts g JOIN players p ON p.id=g.player_id LEFT JOIN scores s ON s.player_id=g.player_id AND s.channel=g.channel WHERE g.channel=? AND g.track=? AND COALESCE(s.cheat,0)=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat} ORDER BY g.ms ASC, g.at ASC LIMIT 20`).all(ch, tr);
    return { rows: rows.map(r => ({ pid: r.pid, name: r.name, car: r.car, ms: r.ms, me: !!(me && me.id === r.own) })) };
  },
  "GET /api/drive/ghost"(req, url) {
    const ch = url.searchParams.get("channel"), tr = url.searchParams.get("track"), pid = Math.floor(+url.searchParams.get("pid") || 0);
    if (!CHANNELS.has(ch) || !DRIVE[tr] || !(pid > 0)) return [400, { error: "Bad ghost." }];
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const r = q(`SELECT g.data FROM drive_ghosts g JOIN players p ON p.id=g.player_id LEFT JOIN scores s ON s.player_id=g.player_id AND s.channel=g.channel WHERE g.rowid=? AND g.channel=? AND g.track=? AND COALESCE(s.cheat,0)=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`).get(pid, ch, tr);
    if (!r) return [404, { error: "No such ghost." }];
    return { data: JSON.parse(r.data) };
  },

  "GET /api/leaderboard"(req, url) {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const ch = url.searchParams.get("channel"), board = url.searchParams.get("board") || "ever";
    if (!CHANNELS.has(ch) || !BOARDS.includes(board)) return [400, { error: "Bad board." }];
    const cur = curSeason(ch), season = url.searchParams.has("season") ? Math.floor(+url.searchParams.get("season")) : cur;
    if (!(season >= 1 && season <= cur)) return [400, { error: "Bad season." }];
    const past = season < cur;   // a season that's over: its final numbers, from season_scores
    const limit = Math.min(LOW_USAGE ? 25 : 100, Math.max(1, +url.searchParams.get("limit") || 50));
    // "week" and "month" were the old names of the 7- and 30-day boards
    const days = { d7: 7, week: 7, d30: 30, month: 30 }[board];
    if (days && past) return [400, { error: "Past seasons only have all-time boards." }];
    const tbl = past ? "season_scores" : "scores";
    const sw = past ? `season=${season} AND ` : cur > 1 ? `season=${cur} AND ` : "";   // after a reset, only this season's rows
    // src gives one number (v) per player for this board
    const from0 = days ? Math.max(now() - (days - 1) * 86400e3, cur > 1 ? S1_END : 0) : 0;   // the 7/30-day boards start at the reset
    const src = days
      ? `(SELECT player_id AS pid, MAX(cur)-MIN(start) AS v FROM periods WHERE channel=? AND period LIKE 'd%' AND period>=? GROUP BY player_id)`
      : `(SELECT player_id AS pid, ${{ kaswon: "kasnet", kaslost: "-kasnet" }[board] || board} AS v FROM ${tbl} WHERE ${sw}channel=?)`;
    const sargs = days ? [ch, "d" + day(from0)] : [ch];
    const from = `FROM ${src} x JOIN ${tbl} s ON s.player_id=x.pid AND s.channel=?${sw ? ` AND s.${sw.slice(0, -5)}` : ""} JOIN players p ON p.id=x.pid`;
    const ok = `s.cheat=0 AND p.banned=0 AND p.hidden=0 AND x.v>0 AND ${notCheat}`;
    const rows = q(`SELECT p.name, p.tag, x.v ${from} WHERE ${ok} ORDER BY x.v DESC, s.updated ASC LIMIT ?`).all(...sargs, ch, limit);
    // cheaters are left off the boards entirely
    let me = null;
    const p = auth(req);
    if (p) {
      const m = q(`SELECT x.v, s.cheat ${from} WHERE x.pid=?`).get(...sargs, ch, p.id);
      if (m) {
        const off = m.cheat || p.banned || p.hidden;
        const isC = p.tag === CHEAT;
        const rank = off || isC ? null : !(m.v > 0) ? null : q(`SELECT COUNT(*) AS n ${from} WHERE ${ok} AND x.v>?`).get(...sargs, ch, m.v).n + 1;
        me = { name: p.name, tag: pubTag(p.tag), v: m.v, rank, off: off || isC ? (m.cheat ? "cheat" : "hidden") : null };
      }
    }
    const prev = null, ends = null;
    const list = rows.map((r, i) => ({ rank: i + 1, name: r.name, tag: pubTag(r.tag), v: r.v }));
    return { board, season, seasons: cur, rows: list, me, prev, ends, time: now() };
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
        COALESCE(SUM(CASE WHEN s.cheat=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat} THEN ${days ? "x.g" : "s.ever"} END),0) AS total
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
// One page with tabs (Overview, Players, Anti-cheat, Fake players, Community, Predict, Usage). Every button is a
// plain form POST to /admin/<action>, which redirects back here; the page remembers which tab and where you were.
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
const when = t => new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const ago = t => { const s = (now() - t) / 1000; return s < 90 ? "just now" : s < 5400 ? Math.round(s / 60) + " min ago" : s < 129600 ? Math.round(s / 3600) + " h ago" : Math.round(s / 86400) + " days ago"; };
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// small building blocks, so every tab looks the same
const ui = {
  btn: (ch, act, id, label, cls = "", confirmText = "", extra = "") => `<form method="post" action="/admin/${act}?channel=${ch}"${confirmText ? ` onsubmit="return confirm('${esc(confirmText).replace(/&#39;/g, "\\'")}')"` : ""}>${id != null ? `<input type="hidden" name="id" value="${id}">` : ""}${extra}<button class="btn ${cls}">${label}</button></form>`,
  card: (title, body, hint = "", cls = "") => `<div class="card ${cls}">${title ? `<h3>${title}</h3>` : ""}${body}${hint ? `<p class="hint">${hint}</p>` : ""}</div>`,
  stat: (v, label, id = "", cls = "") => `<div class="stat ${cls}"><b${id ? ` id="${id}"` : ""}>${v}</b><span>${label}</span></div>`,
  tag: (t, cls = "") => `<span class="tag ${cls}">${t}</span>`,
  head: (title, sub = "") => `<div class="phead"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>`,
  table: (cols, rows, empty) => `<div class="tw"><table><thead><tr>${cols.map(c => `<th${c.startsWith("#") ? ' class="num"' : ""}>${esc(c.replace(/^#/, ""))}</th>`).join("")}</tr></thead><tbody>${rows.join("") || `<tr><td colspan="${cols.length}" class="empty">${empty}</td></tr>`}</tbody></table></div>`,
  chart: (keys, val, label, tip, fmt = v => v || "") => { const max = Math.max(1, ...keys.map(val));
    return `<div class="chart">${keys.map(k => { const v = val(k); return `<div class="bar" title="${esc(tip(k))}: ${esc(String(fmt(v) || 0))}"><i style="height:${Math.max(v ? 3 : 0, Math.round(v / max * 100))}%"></i><b>${fmt(v)}</b><span>${label(k)}</span></div>`; }).join("")}</div>`; },
};
const chSel = ch => `<select name="ch"><option value="${ch}">${ch} only</option><option value="both">beta and main</option></select>`;

// ---------- Overview ----------
function overviewHtml(ch, n) {
  const L = getLive(ch), t = now(), other = ch === "beta" ? "main" : "beta", on = onlineNow(ch), who = playingNow(ch);
  const midnight = new Date(t); midnight.setHours(0, 0, 0, 0);
  const peak = q("SELECT n, at FROM online_log WHERE channel=? AND at>=? ORDER BY n DESC, at ASC LIMIT 1").get(ch, +midnight);
  const hours = []; for (let i = 23; i >= 0; i--) { const h0 = new Date(t - i * 3600e3); h0.setMinutes(0, 0, 0); hours.push(+h0); }
  const perH = new Map(q("SELECT (at/3600000)*3600000 AS h, MAX(n) AS n FROM online_log WHERE channel=? AND at>=? GROUP BY at/3600000").all(ch, hours[0]).map(r => [r.h, r.n]));
  const days = []; for (let i = 13; i >= 0; i--) days.push(day(t - i * 86400e3));
  const per = new Map(q(`SELECT day, COUNT(DISTINCT vid) AS people, COUNT(*) AS visits, AVG(secs) AS avg FROM events WHERE channel=? AND type='view' AND day>=? GROUP BY day`).all(ch, days[0]).map(r => [r.day, r]));
  const tot = q(`SELECT COUNT(DISTINCT vid) AS people, COUNT(*) AS visits, AVG(secs) AS avg FROM events WHERE channel=? AND type='view' AND day>=?`).get(ch, days[7]);
  const players = q("SELECT COUNT(*) AS n FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND p.fake IS NULL").get(ch).n;
  const active = q("SELECT COUNT(*) AS n FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.updated>? AND p.fake IS NULL").get(ch, t - 86400e3).n;
  const todo = (count, label, tab, good) => `<a class="todo ${count ? "hot" : ""}" href="#${tab}" data-go="${tab}"><b>${count}</b><span>${count ? label : good}</span></a>`;
  const whoTxt = who.length ? who.map(w => esc(w.name) + (w.tag ? " " + ui.tag(esc(w.tag), "bad") : "")).join(", ") : "No signed-in players playing right now.";
  const evMins = [[15, "15 minutes"], [30, "30 minutes"], [60, "1 hour"], [180, "3 hours"], [720, "12 hours"], [1440, "24 hours"]];
  return `${ui.head("Overview", `What's happening on <b>${ch}</b> right now, and what needs you.`)}
<div class="todos">${todo(n.flags, plural(n.flags, "anti-cheat note") + " to review", "anticheat", "No anti-cheat notes")}${todo(n.fb, plural(n.fb, "new feedback message").replace("messages", "messages"), "community", "No new feedback")}${todo(n.pm, plural(n.pm, "Predict question") + " waiting for a result", "predict", "No Predict results to pick")}</div>
<div class="stats">${ui.stat(on, `on ${ch} now · live`, "onNow", "accent")}${ui.stat(onlineNow(other), `on ${other} now`, "onOther")}${ui.stat(who.length, "signed-in players playing", "onPlay")}${ui.stat(peak ? peak.n : on, `most at once today${peak && peak.n ? ", at " + new Date(peak.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : ""}`)}</div>
<p class="hint" id="onWho">${whoTxt}</p>
<div class="grid2">
${ui.card("📣 Announcement", `${L.announce ? `<div class="now"><span class="dot"></span>Showing now: <i>${esc(L.announce.text)}</i>${ui.btn(ch, "announce", null, "Take it down", "small", "", `<input type="hidden" name="clear" value="1"><input type="hidden" name="ch" value="${ch}">`)}</div>` : `<div class="now off">Nothing showing.</div>`}
<form method="post" action="/admin/announce?channel=${ch}" class="col"><textarea name="text" maxlength="200" rows="2" placeholder="e.g. New update! Try Free Roam in Night Shift." required></textarea><div class="row">${chSel(ch)}<button class="btn primary">Show to everyone</button></div></form>`, "Pops up once for each player, and runs in the news ticker.")}
${ui.card("⚡ Global event", `${L.event ? `<div class="now"><span class="dot"></span>Running: <b>${esc(L.event.name)}</b>, ${dur((L.event.ends - t) / 1000)} left${ui.btn(ch, "event", null, "Stop it", "small", "", `<input type="hidden" name="stop" value="1"><input type="hidden" name="ch" value="${ch}">`)}</div>` : `<div class="now off">No event running.</div>`}
<form method="post" action="/admin/event?channel=${ch}" class="col"><div class="row"><select name="kind">${Object.entries(EVENTS).map(([k, e]) => `<option value="${k}">${e.name}</option>`).join("")}</select><select name="mins">${evMins.map(([m, s]) => `<option value="${m}"${m === 60 ? " selected" : ""}>${s}</option>`).join("")}</select></div>
<div class="row"><input name="label" maxlength="40" placeholder="Name (optional), e.g. Golden Hour">${chSel(ch)}<button class="btn primary">Start for everyone</button></div></form>`, "Everyone playing gets the boost until it ends. It doesn't count toward offline earnings.")}
</div>
<div class="grid2">
${ui.card("🔄 Force a refresh", `${L.refresh ? `<div class="now"><span class="dot"></span>Last sent ${dur((t - L.refresh.at) / 1000)} ago.</div>` : `<div class="now off">Never sent.</div>`}
<form method="post" action="/admin/refresh?channel=${ch}" class="row" onsubmit="return confirm('Make everyone playing right now reload the game? It saves their progress first and gives them a few seconds of warning.')">${chSel(ch)}<button class="btn danger">Refresh everyone now</button></form>`, "For an important update. Players who have the game open get a warning, their save is sent, then the page reloads. Only pages that already have this feature can be refreshed this way; older open tabs reload on their own next visit.")}
${ui.card("🔎 Find a player", `<form method="get" action="/admin" class="row" data-tab-to="players"><input type="hidden" name="channel" value="${ch}"><input name="q" placeholder="Part of their name" required><button class="btn">Search</button></form>`, "Opens the Players tab with everyone whose name matches, real and fake.")}
${ui.card("🔑 Lost login code", `<form method="post" action="/admin/newcode?channel=${ch}" class="row" onsubmit="return confirm('Make a new login code for this player? Their old code stops working right away.')"><input name="name" maxlength="32" placeholder="Exact player name, e.g. dihlong" required><button class="btn">Make a new code</button></form>`, "They get a new code (shown once on the next page) and the old one stops working. Their game is kept.")}
</div>
<h3 class="sec">Most at once, last 24 hours</h3>${ui.chart(hours, h => perH.get(h) || 0, h => new Date(h).getHours(), h => new Date(h).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + ", up to")}
<h3 class="sec">Last 7 days</h3><div class="stats">${ui.stat(tot.people, "people")}${ui.stat(tot.visits, "visits")}${ui.stat(dur(tot.avg), "average visit")}${ui.stat(players, "real players on the leaderboard")}${ui.stat(active, "played in the last 24h")}</div>
<h3 class="sec">People per day, last 14 days</h3>${ui.chart(days, d => (per.get(d) || {}).people || 0, d => d.slice(8), d => d + ", people")}
<script>setInterval(async()=>{try{const j=await (await fetch("/admin/online?channel=${ch}",{cache:"no-store"})).json();
const s=(i,v)=>{const e=document.getElementById(i);if(e)e.textContent=v};s("onNow",j.n);s("onOther",j.other);s("onPlay",j.who.length);s("hdrOn",j.n);
const e=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const w=document.getElementById("onWho");if(w)w.innerHTML=j.who.length?j.who.map(x=>e(x.name)+(x.tag?' <span class="tag bad">'+e(x.tag)+'</span>':"")).join(", "):"No signed-in players playing right now."}catch(err){}},20000)</script>`;
}

// ---------- Players ----------
function playersHtml(ch, url) {
  const search = String(url.searchParams.get("q") || "").trim().slice(0, 32);
  const rows = search
    ? q(`SELECT p.id, p.name, p.tag, p.hidden, p.banned, p.trusted, p.fake, p.vid, s.* FROM players p LEFT JOIN scores s ON s.player_id=p.id AND s.channel=? WHERE p.name LIKE ? ESCAPE '\\' ORDER BY COALESCE(s.ever,0) DESC LIMIT 100`).all(ch, "%" + search.replace(/[\\%_]/g, c => "\\" + c) + "%")
    : q(`SELECT p.id, p.name, p.tag, p.hidden, p.banned, p.trusted, p.fake, p.vid, s.* FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND p.fake IS NULL ORDER BY s.ever DESC LIMIT 100`).all(ch);
  const b = (act, id, label, cls, c) => ui.btn(ch, act, id, label, "small " + (cls || ""), c);
  const tr = r => {
    const kind = r.tag === CHEAT ? "cheater" : r.tag ? "tagged" : r.hidden ? "hidden" : r.banned ? "banned" : r.fake != null ? "fake" : "ok";
    const tags = (r.tag === CHEAT ? ui.tag("🚨 Cheater", "bad solid") : r.tag ? ui.tag(esc(r.tag), "bad") : "") + (r.cheat ? ui.tag("beta tools") : "") + (r.trusted ? ui.tag("trusted", "ok") : "") +
      (r.fake != null ? ui.tag("fake", "fake") : "") + (r.hidden ? ui.tag("hidden") : "") + (r.banned ? ui.tag("banned", "bad") : "");
    const nm = esc(r.name).replace(/'/g, "");
    // other accounts made on the same device (same browser id). For the admin's eyes only: nothing happens to anyone because of it.
    const alts = r.vid && r.fake == null ? q("SELECT name, banned, tag FROM players WHERE vid=? AND id<>? AND fake IS NULL ORDER BY id").all(r.vid, r.id) : [];
    const altNote = alts.length ? `<div class="muted" title="Accounts made on the same device. Nothing is done automatically.">👥 Same device: ${alts.map(a => `<a href="/admin?channel=${ch}&q=${encodeURIComponent(a.name)}#players">${esc(a.name)}</a>${a.banned ? " (banned)" : a.tag === CHEAT ? " (cheater)" : ""}`).join(", ")}</div>` : "";
    const more = r.fake != null ? `<a class="btn small" href="#fakes" data-go="fakes">Fake players tab</a>` : `<details class="menu"><summary class="btn small">More ▾</summary><div class="pop">
${b("rename", r.id, "Reset name (they pick a new one)", "", `Reset ${nm}'s name to Player${r.id}? They can pick a new one in the game.`)}
${r.trusted ? b("untrust", r.id, "Untrust") : b("trust", r.id, "Trust (stop score-jump notes)")}
${r.tag && r.tag !== CHEAT ? b("untag", r.id, "Remove " + esc(r.tag) + " tag") : ""}
${r.hidden ? b("unhide", r.id, "Show on boards") : b("hide", r.id, "Hide from boards")}
${r.banned ? b("unban", r.id, "Unban") : b("ban", r.id, "Ban", "danger", `Ban ${nm}? They can't save or chat any more.`)}
${ui.btn(ch, "newcode", r.id, "New login code", "small", `Make a new login code for ${nm}? Their old code stops working right away.`)}</div></details>`;
    return `<tr data-kind="${kind}" data-alts="${alts.length ? 1 : 0}" data-name="${esc(r.name.toLowerCase())}"><td><b>${esc(r.name)}</b> ${tags}${altNote}</td><td class="num">${big(r.ever)}</td><td class="num">${big(r.best)}</td><td class="num">${big(r.clicks)}</td><td class="num">${dur(r.play)}</td><td class="muted">${r.updated ? ago(r.updated) : "–"}</td>
<td class="acts">${r.fake == null ? `<a class="btn small" href="/admin/history?id=${r.id}&channel=${ch}">Saves</a> ${r.tag === CHEAT ? b("uncheater", r.id, "Not a cheater") : b("cheater", r.id, "Cheater", "danger", `Mark ${nm} as a cheater? They're taken off every leaderboard and clan total.`)}` : ""} ${more}</td></tr>`;
  };
  const chips = [["all", "All"], ["cheater", "Cheaters"], ["tagged", "Tagged"], ["hidden", "Hidden"], ["banned", "Banned"], ["alts", "Has alts"]];
  return `${ui.head("Players", search ? `Everyone whose name has “<b>${esc(search)}</b>” in it, real and fake. <a href="/admin?channel=${ch}#players">Show the top 100 again</a>` : `The top 100 real players on <b>${ch}</b> by Duecks made. Fake players are in their own tab.`)}
<div class="toolbar"><form method="get" action="/admin" class="row" data-tab-to="players"><input type="hidden" name="channel" value="${ch}"><input name="q" value="${esc(search)}" placeholder="Search all players by name"><button class="btn">Search</button></form>
<input id="pfilter" class="grow" placeholder="Filter this list as you type…" oninput="pf()"><div class="chips">${chips.map(([k, n], i) => `<button type="button" class="chip${i ? "" : " on"}" data-k="${k}" onclick="pk(this)">${n}</button>`).join("")}</div></div>
${ui.table(["Name", "#Duecks made", "#Best /sec", "#Clicks", "#Played", "Last save", ""], rows.map(tr), search ? "Nobody has that in their name." : "No players yet.")}
<p class="hint"><b>Cheater</b> takes them off every board and out of clan totals, and shows a 🚨 tag. <b>Hide</b> only takes them off the boards, quietly. <b>Ban</b> stops saving and chat. <b>👥 Same device</b> lists other accounts made on the same browser. It\'s only a hint (shared computers show up too) and nothing happens automatically. Everything can be undone.</p>
<script>let pkind="all";function pk(b){document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("on",c===b));pkind=b.dataset.k;pf()}
function pf(){const s=(document.getElementById("pfilter").value||"").toLowerCase();document.querySelectorAll("#t-players tbody tr[data-name]").forEach(r=>{r.style.display=(!s||r.dataset.name.includes(s))&&(pkind==="all"||r.dataset.kind===pkind||(pkind==="alts"&&r.dataset.alts==="1"))?"":"none"})}</script>`;
}

// ---------- Anti-cheat ----------
function antiCheatHtml(ch) {
  const flags = q(`SELECT f.*, p.name, p.tag, p.hidden, p.banned, p.trusted FROM flags f JOIN players p ON p.id=f.player_id WHERE f.channel=? AND f.reviewed=0 ORDER BY f.at DESC LIMIT 100`).all(ch);
  const cheaters = q(`SELECT p.id, p.name FROM players p WHERE p.tag=? ORDER BY p.name`).all(CHEAT);
  const b = (act, id, label, cls) => ui.btn(ch, act, id, label, "small " + (cls || ""));
  const shown = showAutoTag();
  return `${ui.head("Anti-cheat", "Notes the server wrote about suspicious saves. Nothing happens to anyone unless you press a button.")}
<div class="grid2">
${ui.card("AutoClicker tags", `<form method="post" action="/admin/autotag?channel=${ch}" class="row"${shown ? "" : ` onsubmit="return confirm('Show the AutoClicker tag next to tagged players\\' names for EVERY player, on the leaderboards and in clans?')"`}><div class="grow">${shown ? `<b class="red">Every player can see AutoClicker tags right now.</b>` : `<b>Only you can see AutoClicker tags.</b>`}</div><input type="hidden" name="on" value="${shown ? "" : "1"}"><button class="btn${shown ? " primary" : ""}">${shown ? "Hide them from players" : "Show them to all players"}</button></form>`, "Players are tagged automatically at 30+ clicks a second, averaged over 20 seconds or more.")}
${ui.card(`Marked as cheaters (${cheaters.length})`, cheaters.length ? `<div class="pills">${cheaters.map(c => `<span class="pill">${esc(c.name)} ${ui.btn(ch, "uncheater", c.id, "×", "x", `Take the cheater mark off ${esc(c.name).replace(/'/g, "")}?`)}</span>`).join("")}</div>` : `<p class="muted">Nobody.</p>`, "Left off every leaderboard and out of clan totals, on main and beta.")}
</div>
<div class="phead sub"><h3>Notes to review (${flags.length})</h3><p><b>Looks fine</b> clears one note. <b>Trust</b> means "I checked, they're fine": the score-jump notes stop for that player for good (Untrust on the Players tab undoes it).${NEW_RULES.has(ch) ? "" : " The score-jump checks are only switched on for: " + ([...NEW_RULES].join(", ") || "nothing") + "."}</p></div>
${flags.length ? `<div class="notes">${flags.map(f => `<div class="note"><div class="nh"><b>${esc(f.name)}</b>${f.tag ? ui.tag(esc(f.tag), "bad") : ""}${f.hidden ? ui.tag("hidden") : ""}${f.banned ? ui.tag("banned", "bad") : ""}<span class="muted">${when(f.at)}</span></div>
<div class="nr">${esc(f.reason)}</div><p>${esc(f.detail)}</p><div class="row">${b("dismiss", f.id, "Looks fine")}${JUMP_REASONS.includes(f.reason) && !f.trusted ? b("trust", f.player_id, "Trust") : ""}${f.tag && f.tag !== CHEAT ? b("untag", f.player_id, "Remove tag") : ""}${f.tag === CHEAT ? "" : b("cheater", f.player_id, "Cheater", "danger")}${f.hidden ? "" : b("hide", f.player_id, "Hide from boards")}<a class="btn small" href="/admin/history?id=${f.player_id}&channel=${ch}">Saves</a></div></div>`).join("")}</div>` : `<div class="card empty">✅ Nothing to review.</div>`}`;
}

// ---------- Graph: every real player's play time against Duecks made, and the weird jumps ----------
// Uses the scores table (where each player is now) and save_history (one older save kept about every hour),
// so each player has a path. Nothing here changes anyone: it only shows things for a person to look at.
const GRAPH = { minEver: 1e4, minJump: 10, faster: 5, aboveBin: 3, spreads: 5, paths: 400 };
function graphData(ch) {
  const pl = q(`SELECT p.id, p.name, p.tag, p.trusted, s.ever, s.play, s.updated FROM scores s JOIN players p ON p.id=s.player_id
    WHERE s.channel=? AND p.fake IS NULL AND s.ever>0 AND s.play>0`).all(ch);
  const byId = new Map(pl.map(p => [p.id, { ...p, path: [] }]));
  for (const h of q("SELECT player_id AS pid, updated, ever, play FROM save_history WHERE channel=? ORDER BY player_id, updated").all(ch)) {
    const p = byId.get(h.pid); if (p && h.ever > 0) p.path.push([h.updated, h.play, h.ever]);
  }
  for (const p of byId.values()) { p.path.push([p.updated, p.play, p.ever]); p.path.sort((a, b) => a[0] - b[0]); }
  // how fast a typical player grows: orders of magnitude (x10s) of Duecks made per hour of play.
  // The game is exponential, so growth is measured in x10s, not in Duecks.
  const steps = [];
  for (const p of byId.values()) for (let i = 1; i < p.path.length; i++) {
    const [t0, pl0, e0] = p.path[i - 1], [t1, pl1, e1] = p.path[i];
    if (e0 < GRAPH.minEver || e1 <= e0) continue;
    steps.push({ p, t0, t1, e0, e1, dplay: Math.max(0, pl1 - pl0), g: Math.log10(e1 / e0) });
  }
  const rates = steps.filter(s => s.dplay >= 900).map(s => s.g / (s.dplay / 3600)).sort((a, b) => a - b);
  const typical = rates.length >= 5 ? rates[Math.floor(rates.length / 2)] : 1;
  const jumps = [];
  for (const s of steps) {
    const h = Math.max(s.dplay, 60) / 3600, expect = typical * h;
    if (s.e1 / s.e0 >= GRAPH.minJump && s.g >= GRAPH.faster * expect && s.g - expect >= 1)
      jumps.push({ id: s.p.id, name: s.p.name, tag: s.p.tag, trusted: s.p.trusted, t0: s.t0, t1: s.t1, e0: s.e0, e1: s.e1, dplay: s.dplay, excess: s.g - expect, faster: s.g / expect });
  }
  jumps.sort((a, b) => b.excess - a.excess);
  // far above everyone with about the same play time: players grouped by play time (half a x10 of hours per group)
  const bins = new Map(), bin = p => Math.floor(Math.log10(Math.max(p.play, 60) / 3600) * 2);
  for (const p of byId.values()) { const k = bin(p); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(Math.log10(p.ever)); }
  // the middle of each group, and how spread out it normally is (the middle distance from that middle), so a group
  // where honest players are naturally far apart doesn't fill the list
  const mid = v => v[Math.floor(v.length / 2)], med = new Map(), spread = new Map();
  for (const [k, v] of bins) if (v.length >= 5) { v.sort((a, b) => a - b); const m = mid(v); med.set(k, m); spread.set(k, mid(v.map(x => Math.abs(x - m)).sort((a, b) => a - b))); }
  const above = [];
  for (const p of byId.values()) { const k = bin(p), m = med.get(k); if (m == null) continue; const over = Math.log10(p.ever) - m;
    if (over >= Math.max(GRAPH.aboveBin, GRAPH.spreads * spread.get(k))) above.push({ ...p, over }); }
  above.sort((a, b) => b.over - a.over);
  return { players: [...byId.values()], jumps, above, typical, med };
}
function graphHtml(ch) {
  const d = graphData(ch);
  const weird = new Set([...d.jumps.map(j => j.id), ...d.above.map(a => a.id)]);
  // paths are sent for the weird players and the biggest ones, so the page stays small
  const withPath = new Set([...weird, ...d.players.slice().sort((a, b) => b.ever - a.ever).slice(0, GRAPH.paths).map(p => p.id)]);
  const data = {
    ch, typical: d.typical,
    pts: d.players.map(p => [p.id, p.name, p.play, p.ever, weird.has(p.id) ? 1 : 0, p.tag || "", withPath.has(p.id) ? p.path.map(x => [x[1], x[2], x[0]]) : null]),
    jumps: d.jumps.slice(0, 200).map(j => [j.id, j.e0, j.e1, j.t0, j.t1]),
    med: [...d.med].sort((a, b) => a[0] - b[0]),
  };
  const who = (id, name, tag, trusted) => `<a href="#" class="gp" data-pid="${id}"><b>${esc(name)}</b></a>${tag ? ui.tag(esc(tag), "bad") : ""}${trusted ? ui.tag("trusted", "ok") : ""}`;
  const jumpRows = d.jumps.slice(0, 50).map(j => `<tr><td>${who(j.id, j.name, j.tag, j.trusted)}</td><td class="num">${big(j.e0)} → <b>${big(j.e1)}</b></td><td class="num"><b>×${big(j.e1 / j.e0)}</b></td>
<td class="num">${dur(j.dplay)}</td><td class="num">${dur((j.t1 - j.t0) / 1000)}</td><td class="num">${j.faster >= 1000 ? "1,000+" : Math.round(j.faster)}×</td><td class="muted">${when(j.t1)}</td>
<td class="acts"><a class="btn small" href="/admin/history?id=${j.id}&channel=${ch}">Saves</a></td></tr>`);
  const aboveRows = d.above.slice(0, 30).map(a => `<tr><td>${who(a.id, a.name, a.tag, a.trusted)}</td><td class="num"><b>${big(a.ever)}</b></td><td class="num">${dur(a.play)}</td>
<td class="num">${big(10 ** d.med.get(Math.floor(Math.log10(Math.max(a.play, 60) / 3600) * 2)))}</td><td class="num"><b>×${big(10 ** a.over)}</b></td><td class="acts"><a class="btn small" href="/admin/history?id=${a.id}&channel=${ch}">Saves</a></td></tr>`);
  return `${ui.head("Graph", `Every real player on <b>${ch}</b>: time played across, Duecks made up. Both go up in steps of ×10, because the game grows that way. <b class="red">Red</b> dots had a weird jump or are far above everyone with the same play time. Click a dot (or a name below) to draw that player's path from their saved history.`)}
<div class="card gwrap"><div class="row gbar"><input id="gq" class="grow" placeholder="Find a player on the graph…" list="gnames"><datalist id="gnames"></datalist>
<label class="cb"><input type="checkbox" id="gonly"> Only red dots</label><label class="cb"><input type="checkbox" id="gmed" checked> Typical line</label><span class="muted" id="gsel"></span></div>
<div id="gbox"><svg id="gsvg" role="img" aria-label="Scatter of play time against Duecks made"></svg><div id="gtip" class="gtip"></div></div>
<div class="gleg"><span><i class="d"></i>player</span><span><i class="d r"></i>weird (see lists below)</span><span><i class="l"></i>typical for that play time</span><span><i class="l r"></i>selected player's path, weird steps thick</span></div></div>
<div class="stats">${ui.stat(d.players.length, "real players with a save")}${ui.stat(d.jumps.length, "weird jumps found", "", d.jumps.length ? "accent" : "")}${ui.stat(d.above.length, "far above their play time", "", d.above.length ? "accent" : "")}${ui.stat(`×${big(10 ** d.typical)}`, "a typical player's growth per hour of play")}</div>
<h3 class="sec">Weird jumps (${d.jumps.length}${d.jumps.length > 50 ? ", the 50 biggest shown" : ""})</h3>
${ui.table(["Player", "#Duecks made", "#Jump", "#Played in between", "#Real time", "#Faster than typical", "When", ""], jumpRows, "✅ No weird jumps in anyone's saved history.")}
<p class="hint">A jump is listed when Duecks made went up at least ×${GRAPH.minJump} between two saves, at least ${GRAPH.faster}× faster than a typical player grows in that much play time, and at least ×10 more than expected. <b>Innocent reasons:</b> offline earnings (they count while the game is closed, so play time hardly moves; look for a long real time next to a short play time), a big casino win, playing on another device, or loading an old save. Saves are only kept about once an hour, so a jump can hide a few hours of play.</p>
<h3 class="sec">Far above everyone with the same play time (${d.above.length})</h3>
${ui.table(["Player", "#Duecks made", "#Played", "#Typical for that", "#Times more", ""], aboveRows, "✅ Nobody is more than ×1,000 above the typical player with their play time.")}
<p class="hint">Players are grouped by play time; anyone with over ×1,000 the middle player of their group, and far outside how spread out that group normally is, is listed (only groups of 5 or more). A save imported from before they joined, or a lot of offline time, can explain it.</p>
<script>window.GDATA=${JSON.stringify(data).replace(/</g, "\\u003c")};</script><script>${GRAPH_JS}</script>`;
}
const GRAPH_JS = `(function(){const D=window.GDATA,svg=document.getElementById("gsvg"),tip=document.getElementById("gtip"),box=document.getElementById("gbox");if(!svg)return;
const NS="http://www.w3.org/2000/svg",L=Math.log10,S=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc"];
const big=n=>{if(n<1e3)return String(Math.floor(n));const e=Math.floor(L(n)/3);return e<S.length?(+(n/10**(e*3)).toFixed(n/10**(e*3)<10?1:0))+S[e]:"1e"+Math.floor(L(n))};
const dur=s=>s>=86400?Math.round(s/3600)+"h":s>=3600?Math.floor(s/3600)+"h "+Math.floor(s%3600/60)+"m":Math.max(1,Math.round(s/60))+"m";
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=D.pts.map(p=>({id:p[0],name:p[1],play:Math.max(p[2],60),ever:p[3],red:p[4],tag:p[5],path:p[6]}));
const byId=new Map(P.map(p=>[p.id,p]));const J=new Map();for(const j of D.jumps){if(!J.has(j[0]))J.set(j[0],[]);J.get(j[0]).push(j)}
document.getElementById("gnames").innerHTML=P.slice(0,3000).map(p=>'<option value="'+esc(p.name)+'">').join("");
let sel=null;const el=(t,a,par)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(par||svg).appendChild(e);return e};
function draw(){const W=box.clientWidth,H=Math.max(320,Math.min(560,W*.55)),m={l:64,r:16,t:14,b:40};svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("width",W);svg.setAttribute("height",H);svg.innerHTML="";
if(!P.length){el("text",{x:W/2,y:H/2,"text-anchor":"middle",class:"gax"}).textContent="No players yet.";return}
const all=P.flatMap(p=>[[p.play,p.ever],...(p.path||[])]);const xs=all.map(a=>L(Math.max(a[0],60))),ys=all.map(a=>L(Math.max(a[1],1)));
const x0=Math.floor(Math.min(...xs)),x1=Math.ceil(Math.max(...xs)),y0=Math.floor(Math.min(...ys)),y1=Math.ceil(Math.max(...ys))||1;
const X=v=>m.l+(L(Math.max(v,60))-x0)/Math.max(1,x1-x0)*(W-m.l-m.r),Y=v=>H-m.b-(L(Math.max(v,1))-y0)/Math.max(1,y1-y0)*(H-m.t-m.b);
const ys_=Math.max(1,Math.ceil((y1-y0)/8));for(let e=y0;e<=y1;e+=ys_){const y=Y(10**e);el("line",{x1:m.l,x2:W-m.r,y1:y,y2:y,class:"ggrid"});el("text",{x:m.l-8,y:y+4,"text-anchor":"end",class:"gax"}).textContent=big(10**e)}
const xt=[[60,"1m"],[600,"10m"],[3600,"1h"],[36000,"10h"],[360000,"100h"],[3600000,"1,000h"],[36000000,"10,000h"]];for(const[v,t]of xt){if(L(v)<x0||L(v)>x1)continue;const x=X(v);el("line",{x1:x,x2:x,y1:m.t,y2:H-m.b,class:"ggrid"});el("text",{x:x,y:H-m.b+16,"text-anchor":"middle",class:"gax"}).textContent=t}
el("text",{x:(W+m.l)/2,y:H-6,"text-anchor":"middle",class:"gax"}).textContent="Time played →";const yl=el("text",{x:14,y:(H-m.b+m.t)/2,"text-anchor":"middle",class:"gax",transform:"rotate(-90 14 "+((H-m.b+m.t)/2)+")"});yl.textContent="Duecks made →";
if(document.getElementById("gmed").checked&&D.med.length>1)el("polyline",{points:D.med.map(([k,v])=>X(3600*10**((k+.5)/2))+","+Y(10**v)).join(" "),class:"gmed"});
const only=document.getElementById("gonly").checked;const g=el("g",{});
for(const p of P.filter(p=>!p.red&&!only))el("circle",{cx:X(p.play),cy:Y(p.ever),r:4,class:"gd","data-id":p.id},g);
for(const p of P.filter(p=>p.red))el("circle",{cx:X(p.play),cy:Y(p.ever),r:5,class:"gd r","data-id":p.id},g);
const s=sel&&byId.get(sel);if(s){const path=s.path||[[s.play,s.ever]];
el("polyline",{points:path.map(a=>X(a[0])+","+Y(a[1])).join(" "),class:"gpath"});
for(const j of J.get(s.id)||[]){const a=path.find(q=>q[2]===j[3]),b=path.find(q=>q[2]===j[4]);if(a&&b)el("line",{x1:X(a[0]),y1:Y(a[1]),x2:X(b[0]),y2:Y(b[1]),class:"gpath w"})}
for(const a of path)el("circle",{cx:X(a[0]),cy:Y(a[1]),r:3,class:"gpd"});el("circle",{cx:X(s.play),cy:Y(s.ever),r:7,class:"gd r sel","data-id":s.id});
document.getElementById("gsel").innerHTML="<b>"+esc(s.name)+"</b> · "+path.length+" saves"+(s.path?"":" (no history kept)")+' · <a href="/admin/history?id='+s.id+'&channel='+D.ch+'">Saves</a> · <a href="#" id="gclr">clear</a>'}
else document.getElementById("gsel").textContent=""}
function pick(id){sel=sel===id?null:id;draw();if(sel)box.scrollIntoView({behavior:"smooth",block:"center"})}
svg.addEventListener("mousemove",e=>{const c=e.target.closest("circle[data-id]");if(!c){tip.style.display="none";return}const p=byId.get(+c.dataset.id),r=box.getBoundingClientRect();
const js=J.get(p.id)||[];tip.innerHTML="<b>"+esc(p.name)+"</b>"+(p.tag?" · "+esc(p.tag):"")+"<br>"+big(p.ever)+" Duecks made<br>"+dur(p.play)+" played"+(js.length?'<br><span class="red">'+js.length+" weird jump"+(js.length>1?"s":"")+"</span>":p.red?'<br><span class="red">far above their play time</span>':"");
tip.style.display="block";const x=e.clientX-r.left,y=e.clientY-r.top;tip.style.left=Math.min(x+14,r.width-tip.offsetWidth-4)+"px";tip.style.top=Math.max(0,y-tip.offsetHeight-10)+"px"});
svg.addEventListener("mouseleave",()=>tip.style.display="none");
svg.addEventListener("click",e=>{const c=e.target.closest("circle[data-id]");if(c)pick(+c.dataset.id)});
document.addEventListener("click",e=>{const a=e.target.closest(".gp");if(a){e.preventDefault();sel=null;pick(+a.dataset.pid)}if(e.target.id==="gclr"){e.preventDefault();sel=null;draw()}});
document.getElementById("gq").addEventListener("change",e=>{const v=e.target.value.toLowerCase();const p=P.find(p=>p.name.toLowerCase()===v)||P.find(p=>p.name.toLowerCase().includes(v));if(p){sel=null;pick(p.id)}});
document.getElementById("gonly").onchange=draw;document.getElementById("gmed").onchange=draw;
let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(draw,100)});
new MutationObserver(()=>{if(document.getElementById("t-graph").classList.contains("on"))draw()}).observe(document.getElementById("t-graph"),{attributes:true});draw()})();`;

// ---------- Fake players ----------
// where the fakes land on each board right now (same rules as the real leaderboard)
function fakeRanks(ch) {
  const out = [];
  for (const [board, name] of [["ever", "Duecks, all time"], ["d7", "Duecks, 7 days"], ["d30", "Duecks, 30 days"], ["best", "Per second"], ["clicks", "Clicks"], ["play", "Time played"], ["ach", "Trophies"],
    ["td", "Difesa Dueck"], ["fish", "Fishing"], ["mafia", "La Famiglia"], ["ski", "Ski"], ["foot", "Football"], ["pz", "Pizzeria Classic"], ["pzr", "Pizzeria Rush"], ["ns", "Night Shift"], ["nsfr", "NS Free Roam"],
    ["dc", "DueckCraft"], ["cod", "Call of Dueck"], ["bb", "Dueck Blast"], ["jet", "Espresso Jet"], ["drive", "Dueck Drive"], ["run", "Corri Dueck"], ["dark", "Helen Keller Sim"], ["kas", "Casino biggest win"], ["kaswon", "Casino won"], ["kaslost", "Casino lost"]]) {
    const days = { d7: 7, d30: 30 }[board];
    const src = days ? `(SELECT player_id AS pid, MAX(cur)-MIN(start) AS v FROM periods WHERE channel=? AND period LIKE 'd%' AND period>=? GROUP BY player_id)`
      : `(SELECT player_id AS pid, ${{ kaswon: "kasnet", kaslost: "-kasnet" }[board] || board} AS v FROM scores WHERE channel=?)`;
    const rows = q(`SELECT p.fake FROM ${src} x JOIN scores s ON s.player_id=x.pid AND s.channel=? JOIN players p ON p.id=x.pid WHERE s.cheat=0 AND p.banned=0 AND p.hidden=0 AND x.v>0 AND ${notCheat} ORDER BY x.v DESC, s.updated ASC LIMIT 50`)
      .all(...(days ? [ch, "d" + day(now() - (days - 1) * 86400e3)] : [ch]), ch);
    const f = rows.map(r => r.fake != null), first = f.indexOf(true);
    out.push({ board, name, total: rows.length, fakes: f.filter(Boolean).length, real: f.filter(x => !x).length, first: first + 1, top: f[0], old: rows.length && rows[0].fake ? true : false });
  }
  const c = q(`SELECT c.id, (SELECT COUNT(*) FROM clan_members m JOIN players p ON p.id=m.player_id WHERE m.clan_id=c.id AND p.fake IS NOT NULL) AS f FROM clans c WHERE c.channel=?`).all(ch);
  out.push({ board: "clans", name: "Clans", total: c.length, fakes: c.filter(x => x.f).length, real: c.filter(x => !x.f).length, first: 0 });
  return out;
}
function fakesHtml(ch) {
  const cfg = fakes.getCfg(), list = fakes.view(ch), ranks = fakeRanks(ch), legacy = q(`SELECT p.id, p.name, p.fake, s.ever FROM players p LEFT JOIN scores s ON s.player_id=p.id AND s.channel=? WHERE p.fake IS NOT NULL AND p.fake<>0`).all(ch);
  const cal = fakes.calib(ch), here = cfg.channels.includes(ch);
  const slider = (name, val, lo, hi) => `<div class="slider"><span>${lo}</span><input type="range" name="${name}" min="0" max="100" value="${val}"><span>${hi}</span></div>`;
  const skillName = v => v < 20 ? "mostly beginners" : v < 40 ? "a bit below average" : v <= 60 ? "like your real players" : v <= 80 ? "a bit better" : "mostly pros";
  const sk = Object.keys(fakes.SKILLS), ac = Object.keys(fakes.ACTS), actName = { rarely: "Rarely", sometimes: "Sometimes", often: "Often", daily: "Every day", nolife: "All the time" };
  const settings = `<form method="post" action="/admin/fakecfg?channel=${ch}" class="fcfg">
<div class="frow"><label class="switch"><input type="checkbox" name="on" value="1"${cfg.on ? " checked" : ""}><span></span> Fake players are <b>${cfg.on ? "on" : "off"}</b></label>
<label>How many <input type="number" name="count" min="0" max="300" value="${cfg.count}" style="width:80px"></label>
<label class="cb"><input type="checkbox" name="ch_main" value="1"${cfg.channels.includes("main") ? " checked" : ""}> main</label><label class="cb"><input type="checkbox" name="ch_beta" value="1"${cfg.channels.includes("beta") ? " checked" : ""}> beta</label></div>
<div class="fgrid">
<div><b>Skill</b> <span class="muted">(now: ${skillName(cfg.skill)})</span>${slider("skill", cfg.skill, "Beginners", "Pros")}</div>
<div><b>Variety</b> <span class="muted">how different they are from each other</span>${slider("spread", cfg.spread, "All alike", "All over")}</div>
<div><b>How much they play</b>${slider("activity", cfg.activity, "Now and then", "Every day")}</div>
<div><b>Clans</b><div class="row"><label>Fake clans <input type="number" name="clans" min="0" max="12" value="${cfg.clans}" style="width:64px"></label><label>% in a clan <input type="number" name="clanShare" min="0" max="100" value="${cfg.clanShare}" style="width:64px"></label></div></div>
</div>
<div class="frow"><label class="cb"><input type="checkbox" name="canLead" value="1"${cfg.canLead ? " checked" : ""}> Let fake players beat the real #1 on a board</label>
<label>Names <select name="nameStyle">${[["mixed", "Mixed (real names and gamer tags)"], ["real", "Real-looking names (First Last)"], ["gamer", "Gamer tags"]].map(([k, n]) => `<option value="${k}"${cfg.nameStyle === k ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
<details class="sub"${cfg.names.length ? " open" : ""}><summary>Your own names (${cfg.names.length})</summary><textarea name="names" rows="4" placeholder="One name per line. These are used first; the rest are made up.">${esc(cfg.names.join("\n"))}</textarea></details>
<details class="sub"><summary>Which boards they show up on (${fakes.BOARD_LIST.filter(([k]) => cfg.boards[k] !== false).length} of ${fakes.BOARD_LIST.length})</summary><div class="boards">${fakes.BOARD_LIST.map(([k, n]) => `<label class="cb"><input type="checkbox" name="b_${k}" value="1"${cfg.boards[k] !== false ? " checked" : ""}> ${esc(n)}</label>`).join("")}</div></details>
<div class="row end"><button class="btn primary">Save and apply</button></div></form>`;
  const rankRows = ranks.map(r => `<div class="rk${r.top ? " warn" : ""}"><span>${esc(r.name)}</span><b>${r.board === "clans" ? (r.fakes ? `${r.fakes} fake clan${r.fakes === 1 ? "" : "s"}` : "none") : !r.fakes ? `<span class="muted">none in top 50</span>` : r.top ? (r.old ? "old-style fake #1" : "a fake is #1") : `best #${r.first}`}</b><small>${r.real} real · ${r.fakes} fake</small></div>`).join("");
  const lv = r => `<tr><td><span class="odot${r.online ? " on" : ""}" title="${r.online ? "playing right now" : "not playing right now"}"></span><b>${esc(r.name)}</b>${r.clan ? ` <span class="muted">[${esc(r.clan.tag)}]</span>` : ""}${r.p.auto ? "" : ui.tag("your name")}</td>
<td class="muted">${Math.max(0, Math.round((now() - r.p.joined) / 86400e3))} days ago</td><td class="muted">${r.p.skill ? esc(r.p.skill) : "auto"} · ${r.p.act ? esc(actName[r.p.act]) : "auto"}</td>
<td class="num">${r.s ? big(r.s.ever) : "–"}</td><td class="num">${r.s ? dur(r.s.play) : "–"}</td><td class="num">${r.games}</td><td class="muted">${r.s ? ago(r.s.updated) : "not started"}</td>
<td class="acts"><details class="menu"><summary class="btn small">Edit ▾</summary><div class="pop wide"><form method="post" action="/admin/fakeedit?channel=${ch}" class="col"><input type="hidden" name="id" value="${r.id}">
<label>Name <input name="name" value="${esc(r.name)}" maxlength="16"></label><label>Skill <select name="skill"><option value="">Auto (from the settings)</option>${sk.map(k => `<option value="${k}"${r.p.skill === k ? " selected" : ""}>${k[0].toUpperCase() + k.slice(1)}</option>`).join("")}</select></label>
<label>Plays <select name="act"><option value="">Auto (from the settings)</option>${ac.map(k => `<option value="${k}"${r.p.act === k ? " selected" : ""}>${actName[k]}</option>`).join("")}</select></label><button class="btn primary small">Save</button></form>
<div class="row">${ui.btn(ch, "fakereroll", r.id, "New life (new stats)", "small")}${ui.btn(ch, "fakedel", r.id, "Remove", "small danger", `Remove ${esc(r.name).replace(/'/g, "")}?`)}</div></div></details></td></tr>`;
  return `${ui.head("Fake players", `Made-up players that fill out every leaderboard and the clan board. Each one has its own schedule (mostly after school and evenings, more at weekends, the odd week off), plays only some of the mini-games, and climbs while it's "playing". Their numbers are matched to your ${cal.n} real active players on <b>${ch}</b>.`)}
${here ? "" : `<div class="card warn">Fake players are switched off for <b>${ch}</b>. Tick ${ch} below to add them here.</div>`}
${ui.card("Settings", settings, `Saving rebuilds everyone's numbers from these settings. Turning them off (or 0) removes them, with their clans.`)}
${ui.card("Where they rank on " + ch, `<div class="rks">${rankRows}</div>`, "Top 50 of each board right now, the same list players see. Orange means a fake is #1 there.")}
<div>
<div>${ui.head(`On ${ch} now (${list.length})`, `${list.filter(r => r.online).length} playing right now. <span class="odot on"></span> = playing.`)}
<div class="row" style="margin-bottom:10px">${ui.btn(ch, "fakenames", null, "New made-up names", "small", "Give every made-up name a new one? Names you typed stay.")}${ui.btn(ch, "fakerebuild", null, "Start over with new people", "small danger", "Remove every fake player and make new ones from scratch?")}</div>
${ui.table(["Name", "Started", "Skill · plays", "#Duecks", "#Played", "#Games", "Last played", ""], here ? list.map(lv) : [], here ? "None yet. Set a number above and save." : `Not on ${ch}.`)}</div></div>
${ui.card("Old-style fake players", `${legacy.length ? ui.table(["Name", "How", "#Duecks", ""], legacy.map(r => `<tr><td><b>${esc(r.name)}</b></td><td class="muted">${r.fake > 0 ? `${r.fake}× the real #1` : "fixed score"}</td><td class="num">${r.ever != null ? big(r.ever) : "–"}</td><td class="acts">${ui.btn(ch, "fakeconvert", r.id, "Make realistic", "small primary")} ${ui.btn(ch, "fakedel", r.id, "Remove", "small danger", "Remove " + esc(r.name).replace(/'/g, "") + "?")}</td></tr>`), "") : `<p class="muted">None.</p>`}
<details class="sub"><summary>Add one with a pinned score</summary><form method="post" action="/admin/fakeadd?channel=${ch}" class="row"><input name="name" maxlength="16" placeholder="Name" required><select name="how"><option value="x">times the real #1</option><option value="n">exact Duecks</option></select><input name="amt" value="20" placeholder="20, or e.g. 5e15" style="width:120px">${chSel(ch)}<button class="btn">Add</button></form></details>`,
    legacy.some(r => r.fake > 0) ? "These only show on the all-time Duecks board, with nothing anywhere else. One far ahead of everyone (like 20× the real #1) is the giveaway that it's fake. <b>Make realistic</b> keeps the name and turns it into a normal simulated player." : "")}`;
}

// ---------- Community ----------
function communityHtml(ch) {
  const fb = q(`SELECT f.*, p.name FROM feedback f LEFT JOIN players p ON p.id=f.player_id WHERE f.channel=? AND f.done=0 ORDER BY f.id DESC LIMIT 50`).all(ch);
  const clans = q(`SELECT c.id, c.name, c.tag, c.motto, p.name AS boss, p.fake AS bossFake, (SELECT COUNT(*) FROM clan_members m WHERE m.clan_id=c.id) AS n FROM clans c LEFT JOIN players p ON p.id=c.owner WHERE c.channel=? ORDER BY (p.fake IS NOT NULL), n DESC LIMIT 100`).all(ch);
  const msgs = q(`SELECT x.id, x.text, x.at, p.name, c.name AS clan FROM clan_msgs x JOIN clans c ON c.id=x.clan_id JOIN players p ON p.id=x.player_id WHERE c.channel=? ORDER BY x.id DESC LIMIT 40`).all(ch);
  const kind = { bug: ["🐞 Bug", "bad"], idea: ["💡 Idea", "ok"], other: ["💬 Other", ""] };
  return `${ui.head("Community", "Feedback from players, clans and clan chat.")}
<h3 class="sec">Feedback (${fb.length} new)</h3>
${fb.length ? `<div class="notes">${fb.map(f => `<div class="note"><div class="nh">${ui.tag((kind[f.kind] || [f.kind])[0], (kind[f.kind] || [])[1] || "")}<b>${f.name ? esc(f.name) : '<span class="muted">not joined</span>'}</b><span class="muted">${when(f.at)}</span></div><p>${esc(f.text)}</p><div class="row">${ui.btn(ch, "fbdone", f.id, "Done", "small")}</div></div>`).join("")}</div>` : `<div class="card empty">📭 No new feedback.</div>`}
<div class="grid2">
<div><h3 class="sec">Clans (${clans.filter(c => c.bossFake == null).length} real, ${clans.filter(c => c.bossFake != null).length} fake)</h3>
${ui.table(["Clan", "Boss", "#Members", ""], clans.map(c => `<tr><td><b>[${esc(c.tag)}] ${esc(c.name)}</b>${c.bossFake != null ? ui.tag("fake", "fake") : ""}${c.motto ? `<br><span class="muted">${esc(c.motto)}</span>` : ""}</td><td>${esc(c.boss || "?")}</td><td class="num">${c.n}</td><td class="acts">${c.bossFake != null ? "" : ui.btn(ch, "clandel", c.id, "Delete", "small danger", `Delete the clan ${esc(c.name).replace(/'/g, "")}? Its members and chat go too.`)}</td></tr>`), "No clans yet.")}</div>
<div><h3 class="sec">Recent clan chat</h3>
${ui.table(["Who", "Message", ""], msgs.map(m => `<tr><td><b>${esc(m.name)}</b><br><span class="muted">${esc(m.clan)} · ${when(m.at)}</span></td><td class="wrap">${esc(m.text)}</td><td class="acts">${ui.btn(ch, "msgdel", m.id, "Delete", "small")}</td></tr>`), "No messages yet.")}</div></div>`;
}

// ---------- Predict ----------
function pmHtml(ch) {
  const t = now(), ms = q(`SELECT * FROM pm_markets WHERE channel=? AND ((src IS NULL AND (status='open' OR settled>?)) OR (src IS NOT NULL AND status='open' AND starts<?))
    ORDER BY CASE WHEN status='open' THEN 0 ELSE 1 END, closes ASC LIMIT 80`).all(ch, t - 7 * 86400e3, t - 8 * 3600e3);
  const auto = q("SELECT COUNT(*) AS n, SUM(closes>?) AS o FROM pm_markets WHERE channel=? AND src IS NOT NULL AND status='open'").get(t, ch), on = pmLeagues();
  const gifts = q(`SELECT g.amt, g.at, a.name AS fromn, b.name AS ton FROM pm_gifts g JOIN players a ON a.id=g.from_id JOIN players b ON b.id=g.to_id WHERE g.channel=? ORDER BY g.id DESC LIMIT 15`).all(ch);
  const rich = q(`SELECT p.name, p.fake, w.bal FROM pm_wallets w JOIN players p ON p.id=w.player_id WHERE w.channel=? ORDER BY w.bal DESC LIMIT 8`).all(ch);
  const form = (act, id, extra, label, cls = "small") => `<form method="post" action="/admin/${act}?channel=${ch}"><input type="hidden" name="id" value="${id}">${extra}<button class="btn ${cls}">${label}</button></form>`;
  const row = m => {
    const v = pmView(m, 0);
    const state = v.state === "open" ? `closes ${when(m.closes)}` : v.state === "wait" ? ui.tag("pick the result", "warn") : v.state === "done" ? `result: <b>${esc(v.opts[m.winner].name)}</b>` : "cancelled, refunded";
    const acts = v.state === "open" || v.state === "wait"
      ? `<div class="row">${v.opts.map((o, i) => form("pmresolve", m.id, `<input type="hidden" name="win" value="${i}">`, `✅ ${esc(o.name)} won`)).join("")}${v.state === "open" ? form("pmclose", m.id, "", "Close betting now") : ""}${form("pmvoid", m.id, "", "Cancel + refund", "small danger")}</div>` : "";
    return `<tr><td class="wrap">${ui.tag(esc(m.cat))} <b>${esc(m.question)}</b><br><span class="muted">${v.opts.map(o => `${esc(o.name)} ${Math.round(o.p * 100)}%`).join(" · ")}</span>${acts}</td><td>${state}</td><td class="num">${big(v.vol)}</td><td class="num">${v.traders}</td></tr>`;
  };
  return `${ui.head("Predict", `The prediction market on <b>${ch}</b>. Bucks are play money, separate from Duecks, so saves are never touched.`)}
<div class="grid2">
${ui.card("New question", `<form method="post" action="/admin/pmnew?channel=${ch}" class="col"><textarea name="question" maxlength="140" rows="2" placeholder="e.g. Will the Chiefs beat the Bills on Sunday?" required></textarea>
<textarea name="opts" rows="3" placeholder="Answers, one per line (2 to 6), optionally with a starting chance: Pizza Gang | 50. Leave empty for Yes / No."></textarea>
<div class="row"><label>Starting chance of Yes <input name="yes" type="number" min="3" max="97" value="50" style="width:70px">%</label><select name="cat">${PM.cats.map(c => `<option>${c}</option>`).join("")}</select></div>
<div class="row"><select name="hours">${[[1, "1 hour"], [3, "3 hours"], [6, "6 hours"], [12, "12 hours"], [24, "1 day"], [48, "2 days"], [72, "3 days"], [168, "1 week"], [336, "2 weeks"], [720, "30 days"]].map(([h, n]) => `<option value="${h}"${h === 24 ? " selected" : ""}>Betting closes in ${n}</option>`).join("")}</select>
<label>or at <input type="datetime-local" name="at"></label></div>
<div class="row"><select name="liq"><option value="mid">Prices move: normal</option><option value="low">Prices move: a lot (few players)</option><option value="high">Prices move: slowly (lots of players)</option></select><button class="btn primary">Open it for betting</button></div></form>`,
    `Everyone starts with ${PM.start} Bucks and can claim ${PM.daily} free a day. Each share of the right answer pays 1 Buck. Bets are capped at ${PM.maxBuy} at a time and ${PM.maxIn} per question per player. Gifts are capped at ${PM.giftDay} a day.`)}
${ui.card("Automatic sports", `<p>${auto.o || 0} open for betting, ${(auto.n || 0) - (auto.o || 0)} being played. Last check: ${sportsLast.at ? new Date(sportsLast.at).toLocaleTimeString() + `, ${sportsLast.games} games seen` : "not yet"}${sportsLast.err ? " " + ui.tag(esc(sportsLast.err), "bad") : ""}.</p>
<form method="post" action="/admin/pmleagues?channel=${ch}" class="col"><div class="boards">${Object.entries(LEAGUES).map(([k, L]) => `<label class="cb"><input type="checkbox" name="lg_${k}" value="1"${on.includes(k) ? " checked" : ""}> ${L.name}</label>`).join("")}</div><div class="row"><button class="btn">Save leagues</button></div></form>
${ui.btn(ch, "pmsync", null, "Check for games now", "small")}`, "Games from ESPN appear by themselves with the bookmakers' odds, close at kick-off and pay out when they're final. Turning a league off stops new games; ones already listed still finish. Games stuck 8+ hours after they started show below so you can settle them by hand.")}
</div>
<h3 class="sec">Questions</h3>${ui.table(["Question", "Status", "#Bucks traded", "#Players"], ms.map(row), "No questions yet. Make one above.")}
<p class="hint">When you pick the result, everyone holding the right answer gets 1 Buck per share straight away. Cancel gives everyone back what they put in.</p>
<div class="grid2">${ui.card("Most Bucks", rich.length ? `<ol class="list">${rich.map(r => `<li>${esc(r.name)}${r.fake != null ? " " + ui.tag("fake", "fake") : ""}<b>${big(r.bal)}</b></li>`).join("")}</ol>` : `<p class="muted">Nobody has Bucks yet.</p>`)}
${ui.card("Recent gifts", gifts.length ? `<ol class="list">${gifts.map(g => `<li>${esc(g.fromn)} → ${esc(g.ton)} <span class="muted">${when(g.at)}</span><b>${big(g.amt)}</b></li>`).join("")}</ol>` : `<p class="muted">No gifts yet.</p>`)}</div>`;
}

// ---------- Usage ----------
function usageHtml(ch) {
  flushUse();
  const t = now(), hr = Math.floor(t / 3600e3) * 3600e3;
  const sum = since => q("SELECT COALESCE(SUM(n),0) AS n, COALESCE(SUM(bin),0) AS i, COALESCE(SUM(bout),0) AS o FROM usage WHERE hour>=?").get(since);
  const midnight = new Date(t); midnight.setHours(0, 0, 0, 0);
  const tiles = [["this hour", hr], ["today", +midnight], ["last 7 days", hr - 7 * 86400e3 + 3600e3], ["last 30 days", hr - 30 * 86400e3 + 3600e3]].map(([n, since]) => {
    const u = sum(since); return ui.stat(mb(u.i + u.o), `${n} · ${mb(u.o)} out, ${mb(u.i)} in · ${u.n.toLocaleString()} requests`); }).join("");
  const hours = []; for (let i = 23; i >= 0; i--) hours.push(hr - i * 3600e3);
  const perH = new Map(q("SELECT hour, SUM(bin+bout) AS v FROM usage WHERE hour>=? GROUP BY hour").all(hours[0]).map(r => [r.hour, r.v]));
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(+midnight); d.setDate(d.getDate() - i); days.push(+d); }
  const perD = new Map(); for (const r of q("SELECT hour, SUM(bin+bout) AS v FROM usage WHERE hour>=? GROUP BY hour").all(days[0])) { const d = new Date(r.hour); d.setHours(0, 0, 0, 0); perD.set(+d, (perD.get(+d) || 0) + r.v); }
  const routes = q("SELECT route, SUM(n) AS n, SUM(bin) AS i, SUM(bout) AS o FROM usage WHERE hour>=? GROUP BY route ORDER BY SUM(bin+bout) DESC").all(hr - 23 * 3600e3);
  const tot = routes.reduce((a, r) => a + r.i + r.o, 0) || 1;
  const opens = q(`SELECT name, COUNT(*) AS n, COUNT(DISTINCT vid) AS people FROM events WHERE channel=? AND type='open' AND day>=? GROUP BY name ORDER BY n DESC LIMIT 25`).all(ch, day(t - 7 * 86400e3));
  const short = v => v ? mb(v).replace(" ", "") : "";
  return `${ui.head("Usage", "How much internet the Mac mini uses (main and beta together), and what people open in the game.")}
${ui.card("Too much play time", `<a class="btn" href="/admin/overplay?channel=${ch}">See who and reset them</a>`, "Season 2 saves with more play time than is possible since Season 2 began.")}
${ui.card("Export everything", `<a class="btn primary" href="/admin/export" download>Download everything (.db file)</a>`, "Every player, save, score, season table, flag and setting in one SQLite file, the same as the server's own database. Login codes are left out, so the file can't be used to sign in as anyone. It can be large, and it's private: share it only with people you trust.")}
${ui.card("", `<form method="post" action="/admin/lowusage?channel=${ch}" class="row"><div class="grow"><b class="lg">Low usage mode is ${LOW_USAGE ? '<span class="red">ON</span>' : "off"}</b></div><input type="hidden" name="on" value="${LOW_USAGE ? "" : "1"}"><button class="btn${LOW_USAGE ? "" : " primary"}">${LOW_USAGE ? "Turn it off" : "Turn low usage mode on"}</button></form>`,
    "When it's on, open games check the server about 3 to 4 times less often: saves every 3 minutes instead of every minute, leaderboards, the stock market and clans every 2 minutes, clan chat every 15 seconds, Predict every minute. Leaderboards show the top 25 and price charts have fewer points. Sports scores are downloaded half as often. Nothing is lost; things just update more slowly. Games pick it up within 2 minutes.", LOW_USAGE ? "hot" : "")}
<div class="stats">${tiles}</div>
<h3 class="sec">Last 24 hours</h3>${ui.chart(hours, h => perH.get(h) || 0, h => new Date(h).getHours(), h => new Date(h).toLocaleString([], { weekday: "short", hour: "numeric" }), short)}
<h3 class="sec">Last 14 days</h3>${ui.chart(days, d => perD.get(d) || 0, d => new Date(d).getDate(), d => new Date(d).toLocaleDateString(), short)}
<div class="grid2"><div><h3 class="sec">What used it (last 24 hours)</h3>
${ui.table(["Kind of request", "#Requests", "#Total", "#Share"], routes.map(r => `<tr><td>${esc(r.route)}<br><span class="muted">${mb(r.i)} in · ${mb(r.o)} out · ${mb((r.i + r.o) / Math.max(1, r.n))} each</span></td><td class="num">${r.n.toLocaleString()}</td><td class="num"><b>${mb(r.i + r.o)}</b></td><td class="num">${Math.round((r.i + r.o) / tot * 100)}%</td></tr>`), "Nothing counted yet.")}</div>
<div><h3 class="sec">What people open on ${ch} (7 days)</h3>${ui.table(["Thing opened", "#Times", "#People"], opens.map(o => `<tr><td>${esc(o.name || "?")}</td><td class="num">${o.n}</td><td class="num">${o.people}</td></tr>`), "Nothing yet.")}</div></div>
<p class="hint">Counted on the Mac mini, headers included. The Tailscale tunnel adds a little on top (roughly 5 to 10%). The game page itself comes from GitHub, so loading the game doesn't use the Mac mini's internet. "In" = sent to the server (mostly saves), "out" = sent by the server.</p>`;
}

// ---------- the page shell ----------
const ADMIN_CSS = `
:root{--bg:#f5f3f0;--card:#fff;--ink:#1f1b18;--mute:#746b63;--line:#e6e0d8;--soft:#f0ece6;--acc:#cf2a30;--acc2:#a81f24;--ok:#1d7a4b;--warn:#b26a00;--fake:#6b4fd8;--shadow:0 1px 2px rgba(40,30,20,.06),0 2px 8px rgba(40,30,20,.04)}
@media(prefers-color-scheme:dark){:root{--bg:#161311;--card:#211c19;--ink:#f3ece5;--mute:#a59a90;--line:#352e29;--soft:#2a2420;--acc:#ff5a5f;--acc2:#e0474c;--ok:#4cc38a;--warn:#f0a83a;--fake:#a28bff;--shadow:none}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14.5px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--acc)}b.red,.red{color:var(--acc)}.muted{color:var(--mute)}.lg{font-size:16px}
header.top{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.hbar{max-width:1180px;margin:0 auto;padding:12px 20px 0;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.brand{white-space:nowrap;flex:none;font-weight:800;font-size:17px;letter-spacing:-.01em;display:flex;align-items:center;gap:8px}.brand i{font-style:normal;background:var(--acc);color:#fff;border-radius:8px;width:28px;height:28px;display:grid;place-items:center;font-size:16px}.brand span{color:var(--mute);font-weight:600}
.seg{display:inline-flex;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:3px}.seg a{padding:4px 14px;border-radius:7px;color:var(--mute);text-decoration:none;font-weight:600;font-size:13px}.seg a.on{background:var(--card);color:var(--ink);box-shadow:var(--shadow)}
.live{white-space:nowrap;margin-left:auto;color:var(--mute);font-size:13px;display:flex;align-items:center;gap:6px}.live b{color:var(--ink)}
.dot,.odot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 20%,transparent);flex:none}.odot{background:var(--line);box-shadow:none;margin-right:7px;vertical-align:1px}.odot.on{background:var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 20%,transparent)}
nav.tabs{max-width:1180px;margin:0 auto;padding:8px 14px 0;display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}
nav.tabs a{padding:8px 12px 10px;color:var(--mute);text-decoration:none;font-weight:600;white-space:nowrap;border-bottom:2px solid transparent;display:flex;align-items:center;gap:6px}nav.tabs a:hover{color:var(--ink)}nav.tabs a.on{color:var(--ink);border-bottom-color:var(--acc)}
.badge{background:var(--acc);color:#fff;border-radius:99px;font-size:11px;padding:0 7px;line-height:18px;font-weight:700}
main{max-width:1180px;margin:0 auto;padding:22px 20px 80px}.pane{display:none}.pane.on{display:block;animation:fade .15s ease}@keyframes fade{from{opacity:.4}to{opacity:1}}
.phead{margin:0 0 16px}.phead h2{margin:0;font-size:22px;letter-spacing:-.02em}.phead p{margin:4px 0 0;color:var(--mute);max-width:820px}.phead.sub{margin-top:26px}.phead h3{margin:0;font-size:16px}
h3.sec{font-size:15px;margin:26px 0 10px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:var(--shadow);margin-bottom:14px}.card h3{margin:0 0 10px;font-size:15px}.card.empty{text-align:center;color:var(--mute);padding:26px}.card.warn{border-color:var(--warn);color:var(--warn)}.card.hot{border-color:var(--acc)}
.hint{color:var(--mute);font-size:13px;margin:10px 0 0}.card>.hint:last-child{margin-bottom:0}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:14px;align-items:start}.grid2>.card{margin-bottom:0}.grid2+.grid2,.grid2+h3,.stats+.grid2{margin-top:14px}.grid2.wide-left{grid-template-columns:minmax(0,1.9fr) minmax(300px,1fr);margin-top:8px}
@media(max-width:900px){.grid2.wide-left{grid-template-columns:1fr}.grid2{grid-template-columns:1fr}}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:14px}.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;box-shadow:var(--shadow)}.stat b{display:block;font-size:26px;letter-spacing:-.02em;line-height:1.2}.stat span{color:var(--mute);font-size:12.5px}.stat.accent b{color:var(--acc)}
.todos{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:14px}.todo{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px;text-decoration:none;color:var(--mute);box-shadow:var(--shadow)}.todo b{font-size:22px;color:var(--ok)}.todo.hot{border-color:var(--acc);color:var(--ink)}.todo.hot b{color:var(--acc)}.todo:hover{border-color:var(--ink)}
.now{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:var(--soft);border-radius:10px;padding:8px 12px;margin-bottom:10px}.now.off{color:var(--mute)}.now form{margin-left:auto}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.row.end{justify-content:flex-end}.col{display:flex;flex-direction:column;gap:8px}.grow{flex:1;min-width:160px}form{margin:0;display:inline}form.col,form.row,form.fcfg{display:flex}form.fcfg{flex-direction:column;gap:14px}
.btn{font:inherit;font-size:13.5px;font-weight:600;padding:6px 13px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;line-height:1.35}.btn:hover{border-color:var(--mute)}
.btn.primary{background:var(--acc);border-color:var(--acc);color:#fff}.btn.primary:hover{background:var(--acc2)}.btn.danger{color:var(--acc)}.btn.danger:hover{border-color:var(--acc)}.btn.small{font-size:12.5px;padding:3px 10px;border-radius:8px}.btn.x{padding:0 6px;border:0;background:none;color:var(--mute)}
input,select,textarea{font:inherit;font-size:14px;padding:6px 10px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink)}input:focus,select:focus,textarea:focus{outline:2px solid color-mix(in srgb,var(--acc) 35%,transparent);border-color:var(--acc)}textarea{width:100%;resize:vertical}label{display:inline-flex;align-items:center;gap:6px}label.cb{gap:6px;cursor:pointer}
.tag{display:inline-block;font-size:11.5px;font-weight:600;padding:0 8px;line-height:19px;border-radius:99px;border:1px solid var(--line);color:var(--mute);margin-left:4px;vertical-align:1px}.tag.bad{color:var(--acc);border-color:color-mix(in srgb,var(--acc) 45%,transparent)}.tag.bad.solid{background:var(--acc);color:#fff}.tag.ok{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,transparent)}.tag.warn{color:var(--warn);border-color:var(--warn)}.tag.fake{color:var(--fake);border-color:color-mix(in srgb,var(--fake) 45%,transparent)}
.tw{background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:auto;box-shadow:var(--shadow)}table{border-collapse:collapse;width:100%}th,td{padding:9px 12px;text-align:left;border-bottom:1px solid var(--line);white-space:nowrap;vertical-align:top}thead th{position:sticky;top:0;background:var(--soft);color:var(--mute);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}tbody tr:last-child td{border-bottom:0}tbody tr:hover{background:color-mix(in srgb,var(--soft) 60%,transparent)}
td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}td.wrap{white-space:normal;min-width:260px}td.acts{text-align:right}td.acts form,td.acts>a{margin-left:4px}td.empty{text-align:center;color:var(--mute);padding:22px}
.toolbar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:12px}.chips{display:flex;gap:6px;flex-wrap:wrap}.chip{font:inherit;font-size:12.5px;font-weight:600;padding:4px 12px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mute);cursor:pointer}.chip.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
details.menu{display:inline-block;position:relative}details.menu summary{list-style:none}details.menu summary::-webkit-details-marker{display:none}.pop{position:absolute;right:0;top:calc(100% + 6px);z-index:10;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.15);padding:8px;display:flex;flex-direction:column;gap:4px;min-width:220px;text-align:left}.pop.wide{min-width:280px;padding:12px;gap:10px}.pop form{display:flex}.pop form .btn{width:100%;justify-content:flex-start}.pop form.col .btn{justify-content:center}.pop label{justify-content:space-between}.pop .row form{flex:1}
details.sub summary{cursor:pointer;font-weight:600;color:var(--mute);padding:2px 0}details.sub[open] summary{margin-bottom:8px}
.notes{display:grid;gap:10px}.note{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 16px;box-shadow:var(--shadow)}.nh{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.nh .muted{margin-left:auto;font-size:12.5px}.nr{font-weight:700;color:var(--acc);margin-top:2px}.note p{margin:4px 0 10px;color:var(--mute)}
.pills{display:flex;flex-wrap:wrap;gap:6px}.pill{display:inline-flex;align-items:center;background:var(--soft);border-radius:99px;padding:2px 4px 2px 12px;font-weight:600;font-size:13px}
.chart{display:flex;gap:4px;align-items:flex-end;height:150px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 12px 28px;box-shadow:var(--shadow)}
.bar{flex:1;height:100%;position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.bar i{width:100%;max-width:34px;background:linear-gradient(var(--acc),color-mix(in srgb,var(--acc) 70%,var(--card)));border-radius:5px 5px 2px 2px}.bar b{font-size:10.5px;color:var(--mute);position:absolute;top:-18px}.bar span{position:absolute;bottom:-21px;font-size:10.5px;color:var(--mute)}
.fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px 24px}.frow{display:flex;gap:18px;flex-wrap:wrap;align-items:center}
.slider{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mute);margin-top:4px}.slider input{flex:1;accent-color:var(--acc);padding:0}
.switch{gap:10px;cursor:pointer;font-size:15px}.switch input{display:none}.switch span{width:40px;height:22px;border-radius:99px;background:var(--line);position:relative;transition:.15s}.switch span:after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.15s;box-shadow:0 1px 2px rgba(0,0,0,.3)}.switch input:checked+span{background:var(--ok)}.switch input:checked+span:after{left:21px}
.boards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px 14px}
ol.list{margin:0;padding:0;list-style:none}ol.list li{display:flex;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid var(--line)}ol.list li:last-child{border:0}ol.list li b{margin-left:auto;font-variant-numeric:tabular-nums}
.rks{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}.rk{background:var(--soft);border-radius:10px;padding:8px 12px;display:grid;grid-template-columns:1fr auto;gap:0 8px}.rk span{font-weight:600}.rk b{font-size:13px;color:var(--ok)}.rk small{grid-column:1/3;color:var(--mute);font-size:12px}.rk.warn{outline:1px solid var(--warn)}.rk.warn b{color:var(--warn)}
.gwrap{padding:12px 14px}.gbar{margin-bottom:8px}#gbox{position:relative}#gsvg{display:block;width:100%}
.ggrid{stroke:var(--line);stroke-width:1}.gax{fill:var(--mute);font-size:11px}.gmed{fill:none;stroke:var(--mute);stroke-width:2;stroke-dasharray:5 4;opacity:.8}
.gd{fill:color-mix(in srgb,var(--ink) 35%,var(--card));stroke:var(--card);stroke-width:2;cursor:pointer}.gd.r{fill:var(--acc)}.gd.sel{stroke:var(--ink)}.gd:hover{stroke:var(--ink)}
.gpath{fill:none;stroke:var(--acc);stroke-width:2;stroke-linejoin:round}.gpath.w{stroke-width:5;stroke-linecap:round}.gpd{fill:var(--card);stroke:var(--acc);stroke-width:2;pointer-events:none}
.gtip{display:none;position:absolute;pointer-events:none;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:6px 10px;font-size:12.5px;box-shadow:0 6px 20px rgba(0,0,0,.15);white-space:nowrap;z-index:5}
.gleg{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--mute);margin-top:6px}.gleg span{display:inline-flex;align-items:center;gap:6px}.gleg i{display:inline-block}.gleg i.d{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--ink) 35%,var(--card))}.gleg i.d.r{background:var(--acc)}.gleg i.l{width:18px;border-top:2px dashed var(--mute)}.gleg i.l.r{border-top:2px solid var(--acc)}
.back{display:inline-block;margin-bottom:14px;font-weight:600;text-decoration:none}`;
const TABS = [["overview", "Overview"], ["players", "Players"], ["anticheat", "Anti-cheat"], ["graph", "Graph"], ["fakes", "Fake players"], ["community", "Community"], ["predict", "Predict"], ["usage", "Usage"]];
function page(title, inner, o = {}) {
  const ch = o.ch || "beta";
  const nav = o.tabs ? `<nav class="tabs">${TABS.map(([k, n]) => `<a href="#${k}" data-go="${k}">${n}${o.badges && o.badges[k] ? `<span class="badge">${o.badges[k]}</span>` : ""}</a>`).join("")}</nav>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Dueck Admin</title><style>${ADMIN_CSS}</style></head><body>
<header class="top"><div class="hbar"><div class="brand"><i>D</i>Dueck Clicker <span>admin</span></div>
<div class="seg">${[...CHANNELS].sort().map(c => `<a href="/admin?channel=${c}" class="${c === ch ? "on" : ""}" data-keep-tab>${c}</a>`).join("")}</div>
${o.tabs ? `<div class="live"><span class="dot"></span><b id="hdrOn">${onlineNow(ch)}</b> on ${ch} now</div>` : ""}</div>${nav}</header>
<main>${inner}</main>
<script>
(function(){const panes=[...document.querySelectorAll(".pane")];if(!panes.length)return;
const names=panes.map(p=>p.id.slice(2));
function show(k,push){if(!names.includes(k))k=names[0];panes.forEach(p=>p.classList.toggle("on",p.id==="t-"+k));document.querySelectorAll("nav.tabs a").forEach(a=>a.classList.toggle("on",a.dataset.go===k));
sessionStorage.setItem("dcTab",k);if(push&&location.hash!=="#"+k)history.replaceState(null,"","#"+k)}
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(a){e.preventDefault();show(a.dataset.go,true);scrollTo(0,0)}
const s=e.target.closest("[data-keep-tab]");if(s){e.preventDefault();location.href=s.getAttribute("href")+"#"+(sessionStorage.getItem("dcTab")||"overview")}
if(!e.target.closest("details.menu"))document.querySelectorAll("details.menu[open]").forEach(d=>d.open=false)});
// after pressing a button the page comes back on the same tab, at the same spot
document.addEventListener("submit",e=>{const t=e.target.dataset.tabTo;if(t){sessionStorage.setItem("dcTab",t);return}sessionStorage.setItem("dcY",String(scrollY));sessionStorage.setItem("dcYTab",sessionStorage.getItem("dcTab"))});
window.addEventListener("hashchange",()=>show(location.hash.slice(1)));
// menus float over the page (tables scroll sideways, which would cut them off)
document.addEventListener("toggle",e=>{const d=e.target;if(!d.matches||!d.matches("details.menu")||!d.open)return;
document.querySelectorAll("details.menu[open]").forEach(o=>{if(o!==d)o.open=false});
const p=d.querySelector(".pop"),r=d.querySelector("summary").getBoundingClientRect();p.style.position="fixed";p.style.right=Math.max(8,innerWidth-r.right)+"px";p.style.top=(r.bottom+6)+"px";
const h=p.offsetHeight;if(r.bottom+6+h>innerHeight-8)p.style.top=Math.max(8,r.top-6-h)+"px"},true);
addEventListener("scroll",()=>document.querySelectorAll("details.menu[open]").forEach(d=>d.open=false),{passive:true});
const want=location.hash.slice(1)||sessionStorage.getItem("dcTab")||"overview";show(want,true);
const y=sessionStorage.getItem("dcY");if(y!=null&&sessionStorage.getItem("dcYTab")===want)scrollTo(0,+y);sessionStorage.removeItem("dcY")})();
</script></body></html>`;
}
function historyPage(url) {
  const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  const id = +url.searchParams.get("id");
  const p = q("SELECT * FROM players WHERE id=?").get(id);
  if (!p) return page("No such player", `<a class="back" href="/admin?channel=${ch}" data-keep-tab>← Back to admin</a><div class="card empty">No such player.</div>`, { ch });
  const cur = q("SELECT updated FROM saves WHERE player_id=? AND channel=?").get(id, ch);
  const sc = q("SELECT ever, play FROM scores WHERE player_id=? AND channel=?").get(id, ch);
  const rows = q("SELECT id, updated, ever, play FROM save_history WHERE player_id=? AND channel=? ORDER BY id DESC").all(id, ch);
  return page(`Saves for ${p.name}`, `<a class="back" href="/admin?channel=${ch}" data-keep-tab>← Back to admin</a>
${ui.head(`Saves for ${esc(p.name)}`, `On <b>${ch}</b>. Current save: ${sc && cur ? `${big(sc.ever)} Duecks made, ${dur(sc.play)} played, saved ${when(cur.updated)}` : "none"}.`)}
${ui.card("Reset to 0", `Replaces ${esc(p.name)}'s save on <b>${ch}</b> with a brand-new game: 0 Duecks, no shops, no trophies, no mini-game scores. The current save goes into the list below first, so "Restore this" undoes it. If they have the game open, it loads the new save within a minute.${ui.btn(ch, "reset", id, "Reset this save to 0", "danger", `Reset ${p.name}'s save on ${ch} to 0? You can undo it from this page.`, `<input type="hidden" name="ch" value="${ch}">`)}`)}
${ui.card("", `Restoring swaps in an older save. The current one is kept in this list too, so a restore can be undone. If the player has the game open, it loads the restored save within a minute.`, "", "")}
${ui.table(["Saved", "#Duecks made", "#Played", ""], rows.map(r => `<tr><td>${when(r.updated)} <span class="muted">(${ago(r.updated)})</span></td><td class="num">${big(r.ever)}</td><td class="num">${dur(r.play)}</td><td class="acts">${ui.btn(ch, "restore", r.id, "Restore this", "small primary", "Restore this older save? The current one is kept in the list.")}</td></tr>`), "No older saves yet. One is kept each hour.")}`, { ch });
}
// Reset a real player's save on one channel to a brand-new game (0 on everything). The old save goes into their save
// history first, so "Restore this" on the Saves page undoes it. Returns false for a fake or unknown player.
function resetSave(id, rch) {
  if (!q("SELECT id FROM players WHERE id=? AND fake IS NULL").get(id)) return false;
  const cur = q("SELECT data, updated FROM saves WHERE player_id=? AND channel=?").get(id, rch);
  const sc = q("SELECT ever, play FROM scores WHERE player_id=? AND channel=?").get(id, rch) || { ever: 0, play: 0 };
  const blank = curSeason(rch) === 2 ? '{"s2":{}}' : "{}", t = now();
  db.exec("BEGIN");
  try {
    if (cur) q("INSERT INTO save_history(player_id,channel,data,updated,ever,play) VALUES(?,?,?,?,?,?)").run(id, rch, cur.data, cur.updated, sc.ever, sc.play);
    if (cur) q("UPDATE saves SET data=?, updated=?, rev=rev+1, ver=ver+1, usid=NULL WHERE player_id=? AND channel=?").run(blank, t, id, rch);
    else q("INSERT INTO saves(player_id,channel,data,updated,ver,rev) VALUES(?,?,?,?,1,1)").run(id, rch, blank, t);
    writeScores(id, rch, stats(JSON.parse(blank)), t);
    trackPeriods(id, rch, 0);
    q("UPDATE players SET play_from=? WHERE id=?").run(t, id);
    db.exec("COMMIT");
  } catch (e) { db.exec("ROLLBACK"); throw e; }
  return true;
}
// Real players whose Season 2 save on the server says more play time than can have passed since Season 2 began (or
// since their own reset), with the same 5 minutes to spare as the save check. Play time only counts while the game is
// open, so an honest save is never on this list.
function overPlay(ch) {
  if (curSeason(ch) !== 2) return [];
  const t = now(), out = [];
  for (const r of q("SELECT s.player_id id, s.data, s.updated, p.name, p.play_from FROM saves s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND p.fake IS NULL").all(ch)) {
    let st; try { st = stats(JSON.parse(r.data)); } catch { continue; }
    if (st.season !== 2) continue;
    const allowed = (t - Math.max(S1_END, r.play_from || 0)) / 1000 + 300;
    if (st.play > allowed) out.push({ id: r.id, name: r.name, play: st.play, allowed: allowed - 300, ever: st.ever, updated: r.updated });
  }
  return out.sort((a, b) => b.ever - a.ever);
}
function overPage(url) {
  const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "main";
  const rows = overPlay(ch), done = url.searchParams.get("done");
  return page("Too much play time", `<a class="back" href="/admin?channel=${ch}" data-keep-tab>← Back to admin</a>
${ui.head("Too much play time", `Players on <b>${ch}</b> whose Season 2 save has more play time than is possible since Season 2 began (or since their reset). Play time only counts while the game is open, so honest players never show up here.${done != null ? ` <b>Just reset ${+done || 0}.</b>` : ""}`)}
${rows.length ? ui.card(`Reset all ${rows.length}`, `Each save goes into that player's save history first, so "Restore this" on their Saves page undoes it. Fake players are never included.${ui.btn(ch, "resetover", null, `Reset all ${rows.length} to 0`, "danger", `Reset all ${rows.length} of these players to 0 on ${ch}? Each one can be undone from their Saves page.`)}`) : ui.card("", "Nobody on this channel has more play time than is possible.", "", "")}
${ui.table(["Player", "#Duecks made", "#Played", "#Possible", ""], rows.map(r => `<tr><td>${esc(r.name)}</td><td class="num">${big(r.ever)}</td><td class="num">${dur(r.play)}</td><td class="num">${dur(r.allowed)}</td><td class="acts"><a class="btn small" href="/admin/history?id=${r.id}&channel=${ch}">Saves</a></td></tr>`))}`, { ch });
}
// One file with everything the server has: a copy of the database, made with VACUUM INTO so it's consistent while the
// server keeps running. Login code hashes and clan password hashes are blanked in the copy, so the file can't be used to sign in as anyone.
function exportDb(res) {
  const tmp = path.join(path.dirname(DB_PATH), `export-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.db`);
  try {
    db.exec(`VACUUM INTO '${tmp.replace(/'/g, "''")}'`);
    const c = new DatabaseSync(tmp);
    c.exec("UPDATE players SET token_hash='removed-' || id; UPDATE clans SET pass_hash='removed' WHERE pass_hash IS NOT NULL; UPDATE saves SET usid=NULL");
    c.exec("VACUUM");
    c.close();
    const size = fs.statSync(tmp).size, name = `dueck-export-${new Date(now()).toISOString().slice(0, 16).replace(/[:T]/g, "-")}.db`;
    res.writeHead(200, { "Content-Type": "application/vnd.sqlite3", "Content-Length": size, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" });
    const rs = fs.createReadStream(tmp);
    const done = () => fs.rm(tmp, { force: true }, () => {});
    rs.on("close", done); rs.on("error", done); res.on("close", () => { rs.destroy(); });
    rs.pipe(res);
  } catch (e) {
    fs.rm(tmp, { force: true }, () => {});
    throw e;
  }
}
function adminPage(url) {
  const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  const n = {
    flags: q("SELECT COUNT(*) AS n FROM flags WHERE channel=? AND reviewed=0").get(ch).n,
    fb: q("SELECT COUNT(*) AS n FROM feedback WHERE channel=? AND done=0").get(ch).n,
    pm: q("SELECT COUNT(*) AS n FROM pm_markets WHERE channel=? AND status='open' AND closes<=?").get(ch, now()).n,
  };
  const pane = (k, html) => `<section class="pane" id="t-${k}">${html}</section>`;
  const safe = (k, f) => { try { return f(); } catch (e) { console.error("admin " + k + ":", e); return `<div class="card warn">This part of the page failed to load: ${esc(e.message)}</div>`; } };
  return page("Dueck Clicker admin", [
    pane("overview", safe("overview", () => overviewHtml(ch, n))), pane("players", safe("players", () => playersHtml(ch, url))), pane("anticheat", safe("anticheat", () => antiCheatHtml(ch))), pane("graph", safe("graph", () => graphHtml(ch))),
    pane("fakes", safe("fakes", () => fakesHtml(ch))), pane("community", safe("community", () => communityHtml(ch))), pane("predict", safe("predict", () => pmHtml(ch))), pane("usage", safe("usage", () => usageHtml(ch))),
  ].join("\n"), { ch, tabs: true, badges: { anticheat: n.flags, community: n.fb, predict: n.pm } });
}
async function adminAction(req, res, url, act) {
  const body = await new Promise(ok => { let s = ""; req.on("data", c => { if (s.length < 20000) s += c; }); req.on("end", () => ok(s)); });
  const f = new URLSearchParams(body), id = +f.get("id");
  const chs = f.get("ch") === "both" ? ["beta", "main"] : CHANNELS.has(f.get("ch")) ? [f.get("ch")] : [];
  const setLive = (k, v) => { for (const c of chs) { if (v) q("INSERT INTO live(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(k + ":" + c, JSON.stringify(v)); else q("DELETE FROM live WHERE key=?").run(k + ":" + c); } };
  const pch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta";
  if (act === "fakeadd") {
    const amt = parseFloat(String(f.get("amt") || "").replace(/,/g, ""));
    if (amt > 0 && isFinite(amt) && chs.length) addFake(String(f.get("name") || ""), chs, f.get("how") === "n" ? -amt : amt);
  }
  // ---- fake players (simulated) ----
  if (act === "fakecfg") {
    const c = fakes.getCfg(), n = (k, lo, hi, d) => { const v = Math.round(+f.get(k)); return isFinite(v) && f.get(k) !== null && f.get(k) !== "" ? Math.min(hi, Math.max(lo, v)) : d; };
    const names = [], seen = new Set();
    for (const raw of String(f.get("names") || "").split(/\r?\n/)) { const cn = cleanName(raw); if (raw.trim() && !cn.err && !seen.has(cn.name.toLowerCase()) && names.length < 300) { seen.add(cn.name.toLowerCase()); names.push(cn.name); } }
    fakes.setCfg({ ...c, on: !!f.get("on"), count: n("count", 0, 300, c.count), channels: [...CHANNELS].filter(x => f.get("ch_" + x)), skill: n("skill", 0, 100, c.skill), spread: n("spread", 0, 100, c.spread),
      activity: n("activity", 0, 100, c.activity), canLead: !!f.get("canLead"), clans: n("clans", 0, 12, c.clans), clanShare: n("clanShare", 0, 100, c.clanShare),
      nameStyle: ["mixed", "real", "gamer"].includes(f.get("nameStyle")) ? f.get("nameStyle") : c.nameStyle, names, boards: Object.fromEntries(fakes.BOARD_LIST.map(([k]) => [k, !!f.get("b_" + k)])) });
    fakes.sync();
  }
  if (act === "fakenames") fakes.sync({ renameAuto: true });
  if (act === "fakerebuild") fakes.sync({ rebuild: true });
  if (act === "fakeedit" && id > 0) {
    const nm = String(f.get("name") || "").trim(), cur = q("SELECT name FROM players WHERE id=?").get(id);
    if (cur && nm && nm !== cur.name) fakes.rename(id, nm);
    fakes.setPersona(id, { skill: fakes.SKILLS[f.get("skill")] != null ? f.get("skill") : null, act: fakes.ACTS[f.get("act")] ? f.get("act") : null });
    fakes.sync();
  }
  if (act === "fakereroll" && id > 0) { fakes.reroll(id); fakes.sync(); }
  if (act === "fakeconvert" && id > 0) { const c = fakes.getCfg(); fakes.convert(id); fakes.setCfg({ ...c, count: Math.min(300, c.count + 1) }); fakes.sync(); }
  if (act === "fakedel" && id > 0) {
    const sim = q("SELECT 1 FROM fake_players WHERE player_id=?").get(id);
    delFake(id);
    if (sim) { const c = fakes.getCfg(); fakes.setCfg({ ...c, count: Math.max(0, c.count - 1) }); } // so it stays gone
  }
  if (act === "lowusage") { LOW_USAGE = !!f.get("on"); q("INSERT INTO live(key,value) VALUES('lowUsage',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(LOW_USAGE ? "true" : "false"); }
  if (act === "autotag") q("INSERT INTO live(key,value) VALUES('showAutoTag',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(f.get("on") ? "true" : "false");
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
  if (act === "pmleagues" || act === "pmsync") syncSports(true).catch(() => {});
  if (act === "pmclose" && id > 0) q("UPDATE pm_markets SET closes=MIN(closes,?) WHERE id=? AND status='open'").run(now(), id);
  if (act === "pmresolve" && id > 0 && f.get("win") !== null) pmSettle(id, Math.floor(+f.get("win")));
  if (act === "pmvoid" && id > 0) pmSettle(id, null);
  if (act === "refresh") setLive("refresh", { id: crypto.randomBytes(6).toString("hex"), at: now() });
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
        // a restored save keeps the play time it had, so the play-time check goes back to counting from Season 2's start
        q("UPDATE players SET play_from=NULL WHERE id=?").run(h.player_id);
        db.exec("COMMIT");
      } catch (e) { db.exec("ROLLBACK"); throw e; }
      res.writeHead(303, { Location: `/admin/history?id=${h.player_id}&channel=${h.channel}` });
      return res.end();
    }
  }
  // reset a player's save on one channel to a brand-new game (0 on everything); the old save goes into their save
  // history first, so "Restore this" on the Saves page undoes it
  if (act === "reset" && id > 0) {
    const rch = CHANNELS.has(f.get("ch")) ? f.get("ch") : pch;
    if (resetSave(id, rch)) {
      res.writeHead(303, { Location: `/admin/history?id=${id}&channel=${rch}` });
      return res.end();
    }
  }
  // reset everyone the Over-limit page lists; the list is worked out again here, so it's the same rule at this moment
  if (act === "resetover") {
    const n = overPlay(pch).filter(r => resetSave(r.id, pch)).length;
    res.writeHead(303, { Location: `/admin/overplay?channel=${pch}&done=${n}` });
    return res.end();
  }
  // a lost login code: make a new one (only its hash is stored, like every code) and show it once
  if (act === "newcode") {
    const nm = String(f.get("name") || "").trim();
    const p = id > 0 ? q("SELECT id, name FROM players WHERE id=? AND fake IS NULL").get(id) : nm ? q("SELECT id, name FROM players WHERE name=? COLLATE NOCASE AND fake IS NULL ORDER BY id LIMIT 1").get(nm) : null;
    if (!p) return send(res, 404, page("No such player", `<a class="back" href="/admin?channel=${pch}" data-keep-tab>← Back to admin</a><div class="card empty">Nobody is called <b>${esc(nm)}</b>. Check the spelling on the leaderboard.</div>`, { ch: pch }));
    const token = crypto.randomBytes(32).toString("base64url");
    q("UPDATE players SET token_hash=? WHERE id=?").run(sha(token), p.id);
    return send(res, 200, page(`New login code for ${p.name}`, `<a class="back" href="/admin?channel=${pch}" data-keep-tab>← Back to admin</a>
${ui.card(`New login code for ${esc(p.name)}`, `<p>Their old code no longer works. This code is only shown now, so copy it before leaving this page.</p>
<textarea readonly rows="2" style="font:600 15px ui-monospace,monospace" onclick="this.select()">${token}</textarea>`, `Give it to the player privately. In the game: Leaderboard tab, "Already joined on another device? Sign in", paste the code. Anyone with this code can play as them.`)}`, { ch: pch }), { "Cache-Control": "no-store" });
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
  res.writeHead(303, { Location: "/admin?channel=" + pch });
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
      if (url.pathname === "/admin/export") return exportDb(res);
      if (url.pathname === "/admin/overplay") return send(res, 200, overPage(url));
      if (url.pathname === "/admin/online") { const ch = CHANNELS.has(url.searchParams.get("channel")) ? url.searchParams.get("channel") : "beta"; return send(res, 200, { n: onlineNow(ch), other: onlineNow(ch === "beta" ? "main" : "beta"), who: playingNow(ch) }); }
      return send(res, 200, adminPage(url));
    }
    // A browser always says which site a request came from, and a page can't fake it. Anything from another site
    // (like a changed copy of the game) is turned away here, before it can sign in, save or reach a leaderboard.
    // Requests that name no site at all aren't from a web page's code; the save checks further down still apply to them.
    if (origin && !ORIGINS.includes(origin)) return send(res, 403, { error: "Only the real Dueck Clicker site can use this server." });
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
const playingNow = ch => q(`SELECT p.name, p.tag FROM scores s JOIN players p ON p.id=s.player_id WHERE s.channel=? AND s.updated>? AND p.banned=0 AND p.fake IS NULL ORDER BY s.updated DESC LIMIT 100`).all(ch, now() - 3 * 60e3);
// one reading a minute, so the admin page can show today's peak and a 24-hour chart
setInterval(() => { try { const t = now(); for (const ch of CHANNELS) q("INSERT INTO online_log(at,channel,n) VALUES(?,?,?)").run(t, ch, onlineNow(ch)); } catch (e) {} }, 60e3).unref();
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
const season1Check = () => { try { keepSeason1All(); } catch (e) { console.error("keeping Season 1 scores failed:", e.message); } };
season1Check(); setInterval(season1Check, 15e3).unref();

server.listen(PORT, HOST, () => console.log(`Dueck server listening on http://${HOST}:${PORT}  (allowed sites: ${ORIGINS.join(", ")})`));
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { server.close(); try { flushUse(); } catch {} db.close(); process.exit(0); });
