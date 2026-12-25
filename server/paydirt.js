// Pay Dirt: the Daily Dig and endless leaderboards. A player sends the seven answers, never a score: the server picks the day's prompts
// with the page's own code (../beta/paydirt/daily.js and match.js), looks every answer up and works out the metres itself.
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs"), path = require("node:path"), { pathToFileURL } = require("node:url");
const DIR = path.join(__dirname, "..", "beta", "paydirt"), PTS = [10, 15, 30, 60, 85, 100];

exports.attach = ({ db, q, auth, limited, readBody, clientIp, now, channels, pubTag, notCheat, routes }) => {
  db.exec(`CREATE TABLE IF NOT EXISTS pd_scores(channel TEXT NOT NULL, day INTEGER NOT NULL, player_id INTEGER NOT NULL, m INTEGER NOT NULL, finds TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(channel, day, player_id)) WITHOUT ROWID;
    CREATE INDEX IF NOT EXISTS pd_rank ON pd_scores(channel, day, m DESC, at);
    CREATE TABLE IF NOT EXISTS pd_best(channel TEXT NOT NULL, player_id INTEGER NOT NULL, m INTEGER NOT NULL, finds INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(channel, player_id)) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS pd_used(run TEXT PRIMARY KEY, player_id INTEGER NOT NULL, at INTEGER NOT NULL) WITHOUT ROWID;
    CREATE TABLE IF NOT EXISTS pd_key(k TEXT NOT NULL)`);
  if (!q("SELECT k FROM pd_key").get()) q("INSERT INTO pd_key(k) VALUES(?)").run(crypto.randomBytes(32).toString("hex"));
  const KEY = q("SELECT k FROM pd_key").get().k, sign = (seed, at) => crypto.createHmac("sha256", KEY).update(seed + "." + at).digest("base64url").slice(0, 32);
  const RUN_MS = 3 * 864e5; // a finished run can wait this long for its player to pick a name
  // the lists can be updated without a server restart, so a newer prompts file means loading everything afresh
  let cur = null;
  function game() {
    const at = fs.statSync(path.join(DIR, "data", "prompts.json")).mtimeMs;
    if (cur && cur.at === at) return cur.p;
    const p = (async () => {
      const u = f => pathToFileURL(path.join(DIR, f)).href + "?at=" + at;
      const [M, D] = await Promise.all([import(u("match.js")), import(u("daily.js"))]);
      M.readWith(c => fs.promises.readFile(path.join(DIR, "data", path.basename(c) + ".txt"), "utf8"));
      return { M, D, all: JSON.parse(await fs.promises.readFile(path.join(DIR, "data", "prompts.json"), "utf8")), days: new Map() };
    })();
    cur = { at, p }; p.catch(() => { cur = null; });
    return p;
  }
  const dayOf = (D, t) => Math.floor((t - D.DAY0) / 864e5) + 1;
  async function mark(n, answers) {
    const g = await game();
    if (!g.days.has(n)) { g.days.set(n, Promise.all(g.D.daily(g.all, n).map(p => g.M.open(p)))); g.days.get(n).catch(() => g.days.delete(n)); if (g.days.size > 3) g.days.delete(g.days.keys().next().value); }
    const lists = await g.days.get(n), used = new Set();
    const finds = lists.map((A, i) => {
      const a = answers[i]; if (typeof a !== "string" || !a) return -1;
      const r = g.M.find(A, a.slice(0, 120), 1); if (r < 0) return -1;
      const key = A.p.c + ":" + A.L[r].n; if (used.has(key)) return -1; used.add(key);
      return g.M.tierOf(r, A.N);
    });
    return { finds, m: finds.reduce((s, t) => s + (t < 0 ? 0 : PTS[t] * 10), 0) };
  }
  // plays an endless run again from its seed. log: one entry per prompt dealt, in order: the answer, "" for a burnt fuse, null for a swap
  let busy = Promise.resolve();
  const replay = (seed, log, took) => { const p = busy.then(() => replay1(seed, log, took)); busy = p.catch(() => {}); return p; };
  async function replay1(seed, log, took) {
    const g = await game(), next = g.D.dealer(g.all, seed), used = new Set();
    // a fuse can't burn faster than it burns, and every find has a drill ride: checked first, because it costs nothing
    let need = 0, k = 0; for (const a of log) { if (a === null) continue; need += a === "" ? g.D.fuse(k) : 0.4; k++; }
    if (took < need - 3) return { bad: "too fast" };
    let lamps = g.D.LAMPS, swaps = g.D.SWAPS, streak = 0, m = 0, finds = 0;
    for (const a of log) {
      if (lamps < 1) return { bad: "went on after the last lamp" };
      const p = next();
      if (a === null) { if (--swaps < 0) return { bad: "too many swaps" }; continue; }
      if (a === "") { lamps--; streak = 0; continue; }
      const A = await g.M.open(p), r = g.M.find(A, a, 1); if (r < 0) return { bad: "wrong answer" };
      const key = p.c + ":" + A.L[r].n; if (used.has(key)) return { bad: "same answer twice" }; used.add(key);
      const t = g.M.tierOf(r, A.N); m += PTS[t] * 10; finds++;
      streak = t > 2 ? streak + 1 : 0; if (streak === 3) { streak = 0; if (lamps < g.D.LAMPS) lamps++; }
      await new Promise(setImmediate); // let other players' requests through
    }
    return lamps ? { bad: "not finished" } : { m, finds };
  }
  const from = "FROM pd_scores x JOIN players p ON p.id=x.player_id LEFT JOIN scores s ON s.player_id=x.player_id AND s.channel=x.channel";
  const ok = `COALESCE(s.cheat,0)=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`;
  function board(ch, n, p) {
    const row = r => ({ rank: q(`SELECT COUNT(*) AS n ${from} WHERE x.channel=? AND x.day=? AND ${ok} AND x.m>?`).get(ch, n, r.m).n + 1, name: r.name, tag: pubTag(r.tag), m: r.m, finds: JSON.parse(r.finds) });
    const rows = q(`SELECT p.id, p.name, p.tag, x.m, x.finds ${from} WHERE x.channel=? AND x.day=? AND ${ok} ORDER BY x.m DESC, x.at LIMIT 50`).all(ch, n);
    let k = 0, last = null;
    const list = rows.map((r, i) => { if (r.m !== last) { k = i + 1; last = r.m; } return { rank: k, name: r.name, tag: pubTag(r.tag), m: r.m, finds: JSON.parse(r.finds), ...(p && r.id === p.id ? { me: 1 } : {}) }; });
    let me = null;
    if (p) { const r = q(`SELECT p.name, p.tag, x.m, x.finds, (${ok}) AS shown ${from} WHERE x.channel=? AND x.day=? AND x.player_id=?`).get(ch, n, p.id); if (r) { me = row(r); if (!r.shown) me.rank = null; } }
    return { n, rows: list, me, total: q(`SELECT COUNT(*) AS n ${from} WHERE x.channel=? AND x.day=? AND ${ok}`).get(ch, n).n };
  }
  const bfrom = from.replace("pd_scores", "pd_best");
  function best(ch, p) {
    const rows = q(`SELECT p.id, p.name, p.tag, x.m, x.finds ${bfrom} WHERE x.channel=? AND ${ok} AND x.m>0 ORDER BY x.m DESC, x.at LIMIT 50`).all(ch);
    let k = 0, last = null, me = null;
    const list = rows.map((r, i) => { if (r.m !== last) { k = i + 1; last = r.m; } return { rank: k, name: r.name, tag: pubTag(r.tag), m: r.m, finds: r.finds, ...(p && r.id === p.id ? { me: 1 } : {}) }; });
    if (p) { const r = q(`SELECT p.name, p.tag, x.m, x.finds, (${ok}) AS shown ${bfrom} WHERE x.channel=? AND x.player_id=?`).get(ch, p.id); if (r) me = { rank: r.shown ? q(`SELECT COUNT(*) AS n ${bfrom} WHERE x.channel=? AND ${ok} AND x.m>?`).get(ch, r.m).n + 1 : null, name: r.name, tag: pubTag(r.tag), m: r.m, finds: r.finds }; }
    return { rows: list, me, total: q(`SELECT COUNT(*) AS n ${bfrom} WHERE x.channel=? AND ${ok} AND x.m>0`).get(ch).n };
  }
  routes["GET /api/paydirt/endless"] = (req, url) => {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const ch = url.searchParams.get("channel");
    return channels.has(ch) ? best(ch, auth(req)) : [400, { error: "Bad channel." }];
  };
  // anyone can start a run; an account is only needed to put it on the board
  routes["GET /api/paydirt/run"] = req => {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const seed = crypto.randomInt(1, 2 ** 31 - 1), at = now();
    return { seed, at, sig: sign(seed, at) };
  };
  routes["POST /api/paydirt/endless"] = async req => {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("paydirtrun", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 131072), r = b.run || {}, t = now(), log = b.log;
    if (!channels.has(b.channel) || !Number.isInteger(r.seed) || !Number.isInteger(r.at) || typeof r.sig !== "string" || r.sig !== sign(r.seed, r.at)) return [400, { error: "Bad run." }];
    if (!Array.isArray(log) || !log.length || log.length > 1500 || log.some(a => a !== null && (typeof a !== "string" || a.length > 120))) return [400, { error: "Bad run." }];
    if (t - r.at > RUN_MS) return [409, { error: "That run is too old for the leaderboard." }];
    const id = r.seed + "." + r.at, was = q("SELECT player_id FROM pd_used WHERE run=?").get(id);
    if (was) return was.player_id === p.id ? best(b.channel, p) : [409, { error: "That run is already on the leaderboard." }];
    const x = await replay(r.seed, log, (t - r.at) / 1000);
    if (x.bad) return [409, { error: "The server couldn't check that run, so it isn't on the leaderboard. Reload the page in case it is out of date.", why: x.bad }];
    q("DELETE FROM pd_used WHERE at<?").run(t - RUN_MS - 864e5);
    if (q("INSERT OR IGNORE INTO pd_used(run,player_id,at) VALUES(?,?,?)").run(id, p.id, t).changes)
      q(`INSERT INTO pd_best(channel,player_id,m,finds,at) VALUES(?,?,?,?,?) ON CONFLICT(channel,player_id) DO UPDATE SET m=excluded.m, finds=excluded.finds, at=excluded.at WHERE excluded.m>pd_best.m`).run(b.channel, p.id, x.m, x.finds, t);
    return best(b.channel, p);
  };
  routes["GET /api/paydirt"] = (req, url) => {
    if (limited("board", clientIp(req))) return [429, { error: "Slow down." }];
    const ch = url.searchParams.get("channel"), n = +url.searchParams.get("n");
    if (!channels.has(ch) || !Number.isInteger(n) || n < 1 || n > 1e5) return [400, { error: "Bad day." }];
    return board(ch, n, auth(req));
  };
  routes["POST /api/paydirt"] = async req => {
    const p = auth(req);
    if (!p) return [401, { error: "Not signed in." }];
    if (p.banned) return [403, { error: "This account is banned." }];
    if (limited("paydirt", p.id)) return [429, { error: "Slow down." }];
    const b = await readBody(req, 8192), n = b.n;
    if (!channels.has(b.channel) || !Number.isInteger(n) || !Array.isArray(b.answers) || b.answers.length !== 7) return [400, { error: "Bad dig." }];
    const { D } = await game(), t = now();
    // it is "today" somewhere from UTC-12 to UTC+14, plus an hour for a dig that was finished just after midnight
    if (n < 1 || n < dayOf(D, t - 13 * 3600e3) || n > dayOf(D, t + 14 * 3600e3)) return [409, { error: "That day's board is closed." }];
    // the first dig of the day is the one that counts
    if (!q("SELECT 1 FROM pd_scores WHERE channel=? AND day=? AND player_id=?").get(b.channel, n, p.id)) {
      const r = await mark(n, b.answers);
      q("INSERT OR IGNORE INTO pd_scores(channel,day,player_id,m,finds,at) VALUES(?,?,?,?,?,?)").run(b.channel, n, p.id, r.m, JSON.stringify(r.finds), t);
    }
    return board(b.channel, n, p);
  };
};
