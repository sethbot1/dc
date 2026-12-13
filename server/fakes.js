// Simulated fake players for the leaderboards, set up on the admin page (Fake players tab).
//
// Each one is an ordinary players row (fake = 0, no way to log in) plus a "persona" in fake_players.
// Nothing is stored about their progress: every number is worked out from the persona and the clock.
//   * When they play: most days a session in the afternoon or evening (longer at weekends), some days not at
//     all, the odd week off, and a bit less often the longer they've had the game. Their stats only move and
//     their "last seen" only changes while a session is going, so in a clan they show online only then.
//   * How good they are: each board is fitted to the real players on it (Duecks vs time played, on a log
//     scale), and a fake sits where a real player with its time played and skill would. With too few real
//     players on a board, built-in guesses are mixed in. Each fake plays only some of the mini-games.
//   * Stats agree with each other: clicks follow time played, casino wins stay below Duecks made, and so on.
// Real players, their saves, their clans and the anti-cheat notes are never touched by any of this.
"use strict";

const DAY = 86400e3;
const COUNT = new Set(["ach", "td", "mafia", "foot", "ns", "nsfr", "dc", "cod", "bb", "jet", "ski", "pz", "pzr"]);
// prior guesses, used when a board has few real players: log10(value) = a + b*log10(hours + 0.05), spread sd,
// share of players who play it, and slope limits for the fit
const PRIOR = {
  ever: [5.0, 4.0, 1.0, 1, 1, 8], best: [2.0, 3.6, 1.0, 1, 1, 8], clicks: [3.2, 0.9, 0.35, 1, 0.4, 1.6], ach: [0.95, 0.4, 0.15, 1, 0.05, 1],
  td: [1.0, 0.15, 0.2, 0.5], fish: [3.0, 3.6, 1.0, 0.5, 0.5, 8], mafia: [0.8, 0.4, 0.3, 0.35], ski: [3.0, 0.15, 0.3, 0.45], foot: [0.2, 0.3, 0.3, 0.25],
  pz: [1.9, 0.1, 0.25, 0.45], pzr: [2.0, 0.1, 0.25, 0.3], ns: [0.35, 0.15, 0.2, 0.35], nsfr: [0.2, 0.2, 0.3, 0.2], dc: [0.8, 0.25, 0.3, 0.3],
  cod: [1.0, 0.2, 0.25, 0.3], bb: [3.6, 0.2, 0.35, 0.35], jet: [3.0, 0.15, 0.3, 0.35], kas: [3.5, 3.6, 1.0, 0.5, 0.5, 8], dark: [2.0, 0.2, 0.35, 0.2],
};
// the boards (and groups of boards) the admin can switch on and off
const BOARD_LIST = [
  ["ever", "Duecks made (all time, 7 days, 30 days)"], ["best", "Per second"], ["clicks", "Clicks"], ["play", "Time played"], ["ach", "Trophies"],
  ["td", "Difesa Dueck"], ["fish", "Fishing"], ["mafia", "La Famiglia"], ["ski", "Ski"], ["foot", "Football"], ["pz", "Pizzeria Classic"], ["pzr", "Pizzeria Rush"],
  ["ns", "Night Shift"], ["nsfr", "Night Shift Free Roam"], ["dc", "DueckCraft"], ["cod", "Call of Dueck"], ["bb", "Dueck Blast"], ["jet", "Espresso Jet"],
  ["dark", "Helen Keller Simulator"], ["kas", "Casino (biggest win, won, lost)"], ["clans", "Clans"], ["bucks", "Predict: Most Bucks"],
];
const SKILLS = { beginner: -1.3, average: 0, good: 0.9, pro: 1.8 };
const ACTS = { rarely: [0.12, 15], sometimes: [0.35, 30], often: [0.65, 50], daily: [0.92, 90], nolife: [0.98, 200] };
const DEFAULTS = {
  on: true, count: 25, channels: ["main"], skill: 50, spread: 50, activity: 50, canLead: false, clans: 4, clanShare: 55,
  nameStyle: "mixed", names: [], boards: Object.fromEntries(BOARD_LIST.map(([k]) => [k, true])),
};

// ---------- names ----------
const FIRST = ["Liam", "Noah", "Oliver", "Elijah", "James", "Aiden", "Lucas", "Mason", "Ethan", "Logan", "Jackson", "Levi", "Sebastian", "Mateo", "Jack", "Owen",
  "Theo", "Wyatt", "Caleb", "Ryan", "Nathan", "Dylan", "Carter", "Luke", "Gavin", "Brody", "Cooper", "Hudson", "Colton", "Landon", "Tyler", "Evan", "Connor", "Jace",
  "Max", "Leo", "Isaac", "Eli", "Nolan", "Chase", "Blake", "Cole", "Grant", "Reid", "Tristan", "Asher", "Miles", "Ezra", "Declan", "Finn",
  "Olivia", "Emma", "Ava", "Sophia", "Isabella", "Mia", "Amelia", "Harper", "Evelyn", "Abigail", "Ella", "Avery", "Scarlett", "Grace", "Chloe", "Lily", "Aria",
  "Zoey", "Nora", "Hazel", "Madison", "Layla", "Riley", "Brooklyn", "Claire", "Addison", "Natalie", "Leah", "Audrey", "Savannah", "Paige", "Sadie", "Ruby", "Quinn"];
const LAST = ["Smith", "Johnson", "Miller", "Davis", "Wilson", "Anderson", "Taylor", "Thomas", "Moore", "Martin", "Jackson", "White", "Harris", "Clark", "Lewis",
  "Walker", "Hall", "Allen", "Young", "King", "Wright", "Scott", "Green", "Baker", "Adams", "Nelson", "Hill", "Campbell", "Mitchell", "Roberts", "Carter", "Phillips",
  "Evans", "Turner", "Parker", "Collins", "Edwards", "Stewart", "Morris", "Murphy", "Cook", "Rogers", "Morgan", "Cooper", "Peterson", "Reed", "Bailey", "Kelly",
  "Howard", "Ward", "Cox", "Brooks", "Bennett", "Wood", "Barnes", "Ross", "Henderson", "Coleman", "Jenkins", "Perry", "Powell", "Long", "Patterson", "Hughes",
  "Flores", "Butler", "Simmons", "Foster", "Bryant", "Russell", "Griffin", "Hayes", "Myers", "Ford", "Hamilton", "Graham", "Sullivan", "Wallace", "Woods", "Cole",
  "West", "Jordan", "Owens", "Reynolds", "Fisher", "Ellis", "Harrison", "Gibson", "McDonald", "Marshall", "Murray", "Ferguson", "Novak", "Rossi", "Ricci", "Moretti"];
const ADJ = ["Sneaky", "Turbo", "Mega", "Crispy", "Salty", "Frosty", "Golden", "Silent", "Lucky", "Hyper", "Spicy", "Cosmic", "Rapid", "Tiny", "Mighty", "Shadow",
  "Clutch", "Sleepy", "Wild", "Epic", "Pixel", "Atomic", "Royal", "Iron", "Neon", "Chill", "Saucy", "Noble", "Brave", "Fuzzy"];
const NOUN = ["Panda", "Taco", "Dueck", "Pizza", "Falcon", "Noodle", "Ninja", "Wizard", "Tiger", "Gamer", "Meatball", "Wolf", "Goose", "Espresso", "Cannoli",
  "Rocket", "Penguin", "Pickle", "Shark", "Waffle", "Dragon", "Biscuit", "Clicker", "Gnocchi", "Raptor", "Otter", "Mango", "Comet", "Llama", "Moose"];
const HANDLE = ["pizzaboi", "duecklord", "clickgod", "noobmaster", "espressoking", "gnocchigang", "mozzarellaman", "bigtoe", "idlechamp", "theclicker", "kingdueck",
  "lasagnalover", "notabot", "pastaman", "cheesecurd", "afkfarmer", "minimeatball", "breadstick", "sirclicks", "capocollo", "tortellini", "zesty", "ravioli",
  "sauceboss", "zoomer", "pepperoni", "nugget", "burrito", "gelatoguy", "risotto"];

// ---------- clan names ----------
const CLAN_NAMES = ["Pizza Gang", "Dueck Squad", "Espresso Bros", "Night Owls", "Golden Duecks", "The Clickers", "Mozzarella Mob", "Sauce Bosses",
  "Pasta Party", "Team Gelato", "Click Club", "Idle Kings", "Meatball Crew", "Cannoli Clan", "The Famiglia", "Turbo Tacos", "Lasagna Legion",
  "Duecktopia", "No Lifers", "Big Brain Gang", "Cheese Wheels", "Rigatoni Raid", "Moon Duecks", "Chill Zone", "The Grind", "Ravioli Rebels"];
const MOTTOS = ["we click so you dont have to", "pizza first, questions later", "never stop clicking", "", "join or else", "top 10 or bust",
  "no slackers", "be nice and click hard", "just vibes", "", "grinding since day one", "duecks over everything", "we dont sleep", "family first",
  "", "the sauce is real", "gg", "chill clan, everyone welcome", "click click click", ""];

module.exports = function makeFakes(ctx) {
  const { db, q, now, day, sha, crypto, cleanName, cleanText, writeScores, MINI, CHANNELS, notCheat, leaveClan } = ctx;
  // seasons: after a reset each fake starts fresh, as if it began playing when the new season began, and is measured
  // against this season's real players only (on a server without seasons these do nothing)
  const curSeason = ctx.curSeason || (() => 1), seasonStart = ctx.seasonStart || (() => 0), keepSeason1All = ctx.keepSeason1All || (() => {});
  const sw = ch => curSeason(ch) > 1 ? `s.season=${curSeason(ch)} AND ` : "";
  const began = (f, ch) => Math.max(f.p.joined, seasonStart(ch));
  db.exec("CREATE TABLE IF NOT EXISTS fake_players(player_id INTEGER PRIMARY KEY, persona TEXT NOT NULL)");

  // ---------- deterministic randomness: the same persona always gives the same life ----------
  function h01(...parts) {
    const s = parts.join("|"); let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  const gaussH = (...p) => Math.sqrt(-2 * Math.log(1 - h01(...p, "g1") * 0.999999)) * Math.cos(2 * Math.PI * h01(...p, "g2"));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pick = (arr, u) => arr[Math.floor(u * arr.length) % arr.length];

  // ---------- settings ----------
  function getCfg() {
    let c = {}; try { const r = q("SELECT value FROM live WHERE key='fakeCfg'").get(); if (r) c = JSON.parse(r.value); } catch {}
    const cfg = { ...DEFAULTS, ...c, boards: { ...DEFAULTS.boards, ...(c.boards || {}) } };
    cfg.channels = (cfg.channels || []).filter(ch => CHANNELS.has(ch));
    cfg.names = (cfg.names || []).filter(Boolean);
    return cfg;
  }
  function setCfg(c) { q("INSERT INTO live(key,value) VALUES('fakeCfg',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(JSON.stringify(c)); calCache.clear(); }

  // ---------- who they are ----------
  const simList = () => q("SELECT p.id, p.name, p.created, f.persona FROM players p JOIN fake_players f ON f.player_id=p.id WHERE p.fake=0 ORDER BY p.id").all()
    .map(r => ({ id: r.id, name: r.name, created: r.created, p: JSON.parse(r.persona) }));
  function makeName(seed, style, taken) {
    for (let i = 0; i < 60; i++) {
      const u = k => h01(seed, "name", i, k);
      const f = pick(FIRST, u("f")), l = pick(LAST, u("l")), yr = 2008 + Math.floor(u("y") * 9), n2 = Math.floor(u("n") * 99) + 1;
      const s = style === "real" ? 0 : style === "gamer" ? 0.45 + u("s") * 0.55 : u("s");
      let n;
      if (s < 0.42) n = u("c") < 0.82 ? `${f} ${l}` : `${f.toLowerCase()} ${l.toLowerCase()}`;
      else if (s < 0.55) n = u("c") < 0.5 ? `${f.toLowerCase()}${l[0].toLowerCase()}` : `${f.toLowerCase()}.${l.toLowerCase().slice(0, 1 + Math.floor(u("k") * 4))}`;
      else if (s < 0.7) n = `${pick(ADJ, u("a"))}${pick(NOUN, u("o"))}${u("d") < 0.35 ? n2 : ""}`;
      else if (s < 0.82) n = `${pick(HANDLE, u("h"))}${u("d") < 0.5 ? n2 : ""}`;
      else n = u("c") < 0.5 ? `${f.toLowerCase()}${yr}` : `${f}_${String(n2).padStart(2, "0")}`;
      const c = cleanName(n);
      if (c.err || c.name.length > 16) continue;
      if (taken.has(c.name.toLowerCase()) || q("SELECT 1 FROM players WHERE name=?").get(c.name)) continue;
      return c.name;
    }
    return null;
  }
  function newPersona(seed) {
    const r = k => h01(seed, "new", k);
    const ageDays = 2 + Math.pow(r("age"), 1.7) * 88; // most started the game in the last few weeks, a few months ago
    const evening = r("odd") > 0.15;
    return { seed, joined: Math.round(now() - ageDays * DAY - r("j") * DAY), gz: gaussH(seed, "z"), ga: gaussH(seed, "a"), gm: gaussH(seed, "m"),
      hour: evening ? 14.5 + r("h") * 7.5 : 7 + r("h") * 6, auto: true, skill: null, act: null };
  }
  function create(cfg, name, taken) {
    const seed = crypto.randomInt(1, 2 ** 31);
    const nm = name || makeName(seed, cfg.nameStyle, taken);
    if (!nm) return null;
    taken.add(nm.toLowerCase());
    const p = newPersona(seed); if (name) p.auto = false;
    const r = q("INSERT INTO players(name,token_hash,created,last_seen,fake) VALUES(?,?,?,?,0)").run(nm, sha(crypto.randomBytes(32).toString("hex")), p.joined, p.joined);
    q("INSERT INTO fake_players(player_id,persona) VALUES(?,?)").run(r.lastInsertRowid, JSON.stringify(p));
    return r.lastInsertRowid;
  }
  // only ever removes a simulated or old-style fake player
  function remove(id) {
    if (!q("SELECT 1 FROM players WHERE id=? AND fake IS NOT NULL").get(id)) return;
    for (const m of q("SELECT channel, clan_id FROM clan_members WHERE player_id=?").all(id)) leaveClan(id, m.channel, m.clan_id);
    for (const t of ["scores", "periods", "clan_members", "flags", "saves", "save_history", "pm_wallets", "mkt"]) q(`DELETE FROM ${t} WHERE player_id=?`).run(id);
    q("DELETE FROM fake_players WHERE player_id=?").run(id);
    q("DELETE FROM players WHERE id=?").run(id);
  }

  // ---------- how good the real players are, per board (fitted every 10 minutes) ----------
  const calCache = new Map();
  function calib(ch) {
    const c = calCache.get(ch); if (c && now() - c.at < (c.real ? 600e3 : 60e3)) return c;
    const rows = q(`SELECT s.* FROM scores s JOIN players p ON p.id=s.player_id WHERE ${sw(ch)}s.channel=? AND p.fake IS NULL AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`).all(ch);
    const act = rows.filter(r => r.play >= 120), out = { at: now(), n: act.length, real: rows.length, b: {} };
    const xOf = r => Math.log10(r.play / 3600 + 0.05);
    for (const k of Object.keys(PRIOR)) {
      const [pa, pb, psd, ppart, blo = -0.2, bhi = 1] = PRIOR[k];
      const pts = act.filter(r => r[k] > 0).map(r => [xOf(r), Math.log10(r[k])]);
      let a = pa, b = pb, sd = psd;
      if (pts.length >= 4) {
        const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
        const sxx = pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0), sxy = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0);
        const fb = clamp(sxx > 1e-6 ? sxy / sxx : pb, blo, bhi), fa = my - fb * mx;
        const fsd = clamp(Math.sqrt(pts.reduce((s, p) => s + (p[1] - fa - fb * p[0]) ** 2, 0) / Math.max(1, n - 2)), 0.08, 1.6);
        const w = n / (n + 8); a = w * fa + (1 - w) * pa; b = w * fb + (1 - w) * pb; sd = w * fsd + (1 - w) * psd;
      }
      const has = rows.filter(r => r[k] > 0).length;
      // a game nobody real has a score in (with enough players around) probably isn't in this version of the game
      const part = rows.length >= 15 && !has ? 0 : rows.length >= 10 ? clamp(has / rows.length, 0.05, 1) * 0.7 + ppart * 0.3 : ppart;
      out.b[k] = { a, b, sd, part, max: rows.reduce((m, r) => Math.max(m, r[k] || 0), 0), n: pts.length };
    }
    out.b.play = { max: rows.reduce((m, r) => Math.max(m, r.play || 0), 0) };
    const kn = rows.filter(r => r.kasnet);
    // casino totals as a share of Duecks made (log10), from the real players who've played it
    const kr = kn.filter(r => r.ever > 0).map(r => Math.log10(Math.abs(r.kasnet) / r.ever)), km = kr.length ? kr.reduce((a, b) => a + b, 0) / kr.length : -1.4;
    const ksd = kr.length > 1 ? Math.sqrt(kr.reduce((a, b) => a + (b - km) ** 2, 0) / (kr.length - 1)) : 0.5, kw = kr.length / (kr.length + 8);
    out.kasR = { m: kw * km + (1 - kw) * -1.4, sd: clamp(kw * ksd + (1 - kw) * 0.5, 0.2, 1.2) };
    out.kasNeg = kn.length >= 6 ? clamp(kn.filter(r => r.kasnet < 0).length / kn.length, 0.2, 0.85) : 0.55;
    out.kasMax = { won: rows.reduce((m, r) => Math.max(m, r.kasnet || 0), 0), lost: rows.reduce((m, r) => Math.max(m, -(r.kasnet || 0)), 0) };
    // the most a real player made over the last 7 and 30 days, so fakes stay under it on those boards too
    const gain = days => q(`SELECT COALESCE(MAX(y.g),0) AS m FROM (SELECT player_id, MAX(cur)-MIN(start) AS g FROM periods WHERE channel=? AND period LIKE 'd%' AND period>=? GROUP BY player_id) y
      JOIN players p ON p.id=y.player_id JOIN scores s ON s.player_id=p.id AND s.channel=? WHERE ${sw(ch)}p.fake IS NULL AND s.cheat=0 AND p.banned=0 AND p.hidden=0 AND ${notCheat}`).get(ch, "d" + day(now() - (days - 1) * DAY), ch).m;
    out.g7 = gain(7); out.g30 = gain(30);
    calCache.set(ch, out);
    return out;
  }

  // ---------- when they play ----------
  const tzOff = () => new Date().getTimezoneOffset() * 60e3; // local midnight, so "after school" means after school on the Mac mini's clock
  function life(f, ch, cfg, t, whole) {   // whole: since they first joined (their Dueck Bucks don't reset with a season)
    const P = f.p, A = cfg.activity / 100, ov = P.act && ACTS[P.act];
    const pDay = ov ? ov[0] : clamp((0.12 + 0.68 * A) * Math.exp(0.45 * P.ga), 0.03, 0.97);
    const mins = ov ? ov[1] : (8 + 80 * A) * Math.exp(0.5 * P.gm);
    const J = whole ? P.joined : began(f, ch), off = tzOff(), k0 = Math.floor((J - off) / DAY), k1 = Math.floor((t - off) / DAY);
    let play = 0, online = false, last = J, bucks = 500, days = 0;
    for (let k = k0; k <= k1; k++) {
      const age = k - k0, wd = ((k % 7) + 11) % 7, wk = wd === 0 || wd === 6; // 0 = Sunday
      const brk = age > 3 && h01(P.seed, ch, "brk", Math.floor(k / 9)) < 0.12; // a week or so off now and then
      const p = age === 0 ? 1 : brk ? 0 : pDay * (0.55 + 0.45 * Math.exp(-age / 45)) * (wk ? 1.25 : 1);
      if (h01(P.seed, ch, "d", k) >= p) continue;
      const len = clamp(mins * Math.exp(0.6 * gaussH(P.seed, ch, "m", k)) * (wk ? 1.4 : 1), 3, 360) * 60e3;
      let st = k * DAY + off + (P.hour + (wk ? -3 : 0) + (h01(P.seed, ch, "h", k) - 0.5) * 3) * 3600e3;
      if (age === 0) st = Math.max(st, J);
      if (st >= t) break;
      const done = Math.min(len, t - st);
      play += done / 1000; days++;
      if (done < len) online = true;
      last = st + done;
      if (h01(P.seed, ch, "claim", k) < 0.7) bucks += 100;
      bucks = Math.max(0, bucks + gaussH(P.seed, ch, "bet", k) * 70 + 8 * P.gz);
    }
    return { play, online, last: Math.round(last), bucks: Math.round(bucks), days };
  }

  // ---------- their numbers at time t ----------
  function statsAt(f, ch, cfg, cal, t) {
    const L = life(f, ch, cfg, t), P = f.p, H = L.play / 3600, x = Math.log10(H + 0.05);
    const z = P.skill && SKILLS[P.skill] != null ? SKILLS[P.skill] + 0.25 * P.gz : (cfg.skill - 50) / 50 * 1.2 + (0.25 + cfg.spread / 100 * 1.1) * P.gz;
    const st = { ever: 0, best: 0, clicks: 0, play: 0, asc: 0, crown: 0, ach: 0, cheat: 0, kasnet: 0 };
    for (const m of MINI) st[m] = 0;
    if (L.play < 30) return { st, L };
    const on = k => cfg.boards[k] !== false;
    const cap = (k, v, max) => {
      if (!(max > 0)) return v;
      if (cfg.canLead) return Math.min(v, COUNT.has(k) && max < 60 ? max : max * 1.6);
      // stays below the real #1: above its own ceiling (35-90% of the #1) it is squeezed smoothly toward the #1
      // and never reaches it. Smooth and always rising, so a fake's numbers never go backwards as it plays.
      const s = (0.35 + 0.55 * h01(P.seed, ch, "cap", k)) * max, top = max * 0.98;
      if (v <= s) return v;
      const C = Math.log10(s), M = Math.log10(top), L = Math.log10(v);
      return Math.pow(10, C + (M - C) * (1 - Math.exp(-(L - C) / Math.max(2.5, M - C)))); // (spread over the band, not piled up under the #1)
    };
    // whole-number boards: rounding up must not tie the real #1 (a tie would list the fake first)
    const whole = (v, max) => Math.max(1, Math.min(Math.round(v), !cfg.canLead && max > 1 ? max - 1 : Infinity));
    const val = k => { const c = cal.b[k], zb = 0.8 * z + 0.6 * gaussH(P.seed, "b", k); return Math.pow(10, c.a + c.b * x + zb * c.sd); };
    st.play = Math.round(cap("play", L.play, cal.b.play.max));
    st.ever = cap("ever", Math.max(L.play * 2, val("ever")), cal.b.ever.max);
    st.best = Math.min(cap("best", val("best"), cal.b.best.max), st.ever / 90);
    st.clicks = Math.round(cap("clicks", clamp(val("clicks"), L.play * 0.05, L.play * 5), cal.b.clicks.max));
    st.ach = whole(cap("ach", val("ach"), cal.b.ach.max), cal.b.ach.max);
    st.asc = Math.max(0, Math.floor((Math.log10(st.ever) - 9) / 3));
    for (const k of [...MINI]) {
      const c = cal.b[k]; if (!c || !on(k)) continue;
      if (h01(P.seed, "part", k) >= c.part * Math.min(1, 0.35 + H / 6)) continue; // doesn't play that one (yet)
      let v = cap(k, val(k), c.max);
      if (k === "kas" || k === "fish") v = Math.min(v, st.ever * (k === "kas" ? 0.3 : 0.05));
      st[k] = COUNT.has(k) ? whole(v, c.max) : k === "dark" ? Math.round(v) : v;
    }
    if (st.kas > 0) { // they've been to the casino: up or down overall
      const neg = h01(P.seed, "kneg") < cal.kasNeg, mag = st.ever * Math.pow(10, Math.min(-0.35, cal.kasR.m + cal.kasR.sd * gaussH(P.seed, ch, "kn")));
      const lim = neg ? cal.kasMax.lost : cal.kasMax.won;
      st.kasnet = (neg ? -1 : 1) * cap(neg ? "kaslost" : "kaswon", Math.min(st.ever * 0.5, neg ? mag : Math.max(mag, st.kas * 0.6)), lim); // winners won at least most of their best win
    }
    for (const k of ["ever", "best", "clicks", "play", "ach"]) if (!on(k)) st[k] = 0;
    if (!on("kas")) { st.kas = 0; st.kasnet = 0; }
    return { st, L };
  }

  // ---------- writing them to the boards ----------
  const NUMS = ["ever", "best", "clicks", "play", "ach", ...MINI];
  function apply(f, ch, cfg, t, fresh) {
    const cal = calib(ch), { st, L } = statsAt(f, ch, cfg, cal, t);
    st.season = curSeason(ch);
    const old = q("SELECT * FROM scores WHERE player_id=? AND channel=?").get(f.id, ch);
    if (!fresh && old && (old.season || 1) === st.season) for (const k of NUMS) if (st[k] > 0 && old[k] > st[k] && old[k] < st[k] * 1.25) st[k] = old[k]; // records never go down (small wobbles from refitting)
    // a new season with no real player on its boards yet: they wait, so they never lead an empty board
    if (L.play < 30 || (curSeason(ch) > 1 && !cal.real)) { if (old) q("DELETE FROM scores WHERE player_id=? AND channel=?").run(f.id, ch); return null; } // hasn't started yet
    writeScores(f.id, ch, st, L.online ? t : L.last);
    q("UPDATE players SET last_seen=MAX(last_seen,?) WHERE id=?").run(L.online ? t : L.last, f.id);
    // the 7- and 30-day boards: today's row (and, when fresh, the last 30 days)
    if (cfg.boards.ever !== false) {
      for (let i = fresh ? 30 : 0; i >= 0; i--) {
        const d0 = Date.parse(day(t - i * DAY)); // the boards' days start at midnight UTC
        const start = d0 <= began(f, ch) ? 0 : statsAt(f, ch, cfg, cal, d0).st.ever, cur = i === 0 ? st.ever : statsAt(f, ch, cfg, cal, Math.min(t, d0 + DAY)).st.ever;
        if (cur > start) q(`INSERT INTO periods(player_id,channel,period,start,cur) VALUES(?,?,?,?,?) ON CONFLICT(player_id,channel,period) DO UPDATE SET cur=excluded.cur, start=excluded.start`).run(f.id, ch, "d" + day(d0), start, cur);
      }
      // the boards count MAX(cur) - MIN(start) over the window, so raising the starts keeps a fake's 7- and 30-day total under the real best
      if (!cfg.canLead) for (const [days, g] of [[30, cal.g30], [7, cal.g7]]) if (g > 0)
        q("UPDATE periods SET start=MAX(start, ?) WHERE player_id=? AND channel=? AND period>=?").run(st.ever - g * (0.5 + 0.45 * h01(f.p.seed, ch, "g", days)), f.id, ch, "d" + day(t - (days - 1) * DAY));
    }
    if (cfg.boards.bucks !== false && t - f.p.joined > DAY) {
      q(`INSERT INTO pm_wallets(player_id,channel,bal,created) VALUES(?,?,?,?) ON CONFLICT(player_id,channel) DO UPDATE SET bal=excluded.bal`).run(f.id, ch, began(f, ch) > f.p.joined ? life(f, ch, cfg, t, true).bucks : L.bucks, f.p.joined);
    } else q("DELETE FROM pm_wallets WHERE player_id=? AND channel=?").run(f.id, ch);
    return { st, L };
  }

  // ---------- fake clans: owned and filled only by fake players, locked so real players can't join ----------
  function syncClans(ch, cfg, list) {
    const key = "fakeClans:" + ch;
    let ids = []; try { const r = q("SELECT value FROM live WHERE key=?").get(key); if (r) ids = JSON.parse(r.value); } catch {}
    const isFakeClan = id => { const c = q("SELECT owner FROM clans WHERE id=? AND channel=?").get(id, ch); return c && q("SELECT 1 FROM players WHERE id=? AND fake IS NOT NULL").get(c.owner); };
    ids = ids.filter(isFakeClan);
    const want = cfg.on && cfg.boards.clans !== false && cfg.channels.includes(ch) ? Math.max(0, Math.min(12, cfg.clans | 0)) : 0;
    const fakeIds = new Set(list.map(f => f.id));
    // take every simulated fake out of fake clans first (real clans never have fakes in them)
    for (const id of ids) q(`DELETE FROM clan_members WHERE clan_id=? AND player_id IN (SELECT player_id FROM fake_players)`).run(id);
    const members = list.filter(f => q("SELECT 1 FROM scores WHERE player_id=? AND channel=?").get(f.id, ch) && h01(f.p.seed, "clan", ch) < cfg.clanShare / 100)
      .sort((a, b) => h01(a.p.seed, "co", ch) - h01(b.p.seed, "co", ch));
    const n = Math.min(want, Math.floor(members.length / 2));
    for (const id of ids.slice(n)) { q("DELETE FROM clan_members WHERE clan_id=?").run(id); q("DELETE FROM clan_msgs WHERE clan_id=?").run(id); q("DELETE FROM clans WHERE id=?").run(id); }
    ids = ids.slice(0, n);
    if (!n) { q("INSERT INTO live(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(key, JSON.stringify(ids)); return; }
    const groups = Array.from({ length: n }, () => []);
    const w = groups.map((_, i) => 1 / Math.pow(i + 1, 0.8)), wsum = w.reduce((a, b) => a + b, 0);
    members.forEach((f, j) => {
      let g = j < n * 2 ? j % n : 0;
      if (j >= n * 2) { let u = h01(f.p.seed, "which", ch) * wsum; while (g < n - 1 && u > w[g]) { u -= w[g]; g++; } }
      while (groups[g].length >= 25 && g < n - 1) g++;
      if (groups[g].length < 25) groups[g].push(f);
    });
    groups.forEach((g, i) => {
      g.sort((a, b) => a.p.joined - b.p.joined);
      const owner = g[0], created = owner.p.joined + Math.round(h01(owner.p.seed, "cc") * 2 * DAY);
      let id = ids[i];
      if (!id) {
        let name = null;
        for (let k = 0; k < 40 && !name; k++) {
          const base = pick(CLAN_NAMES, h01(owner.p.seed, "cn", ch, k)), nm = k < 20 ? base : base.slice(0, 13) + " " + (k - 18);
          const c = cleanName(nm); if (!c.err && !q("SELECT 1 FROM clans WHERE channel=? AND name=?").get(ch, c.name)) name = c.name;
        }
        if (!name) return;
        const words = name.split(" ").filter(Boolean), tag = (words.length > 1 ? words.map(x => x[0]).join("") : name.slice(0, 3)).toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4).padEnd(2, "X");
        let motto = pick(MOTTOS, h01(owner.p.seed, "mo", ch)); if (cleanText(motto) !== motto) motto = "";
        id = q("INSERT INTO clans(channel,name,tag,motto,owner,created,pass_hash) VALUES(?,?,?,?,?,?,?)").run(ch, name, tag, motto, owner.id, created, sha(crypto.randomBytes(24).toString("hex"))).lastInsertRowid;
        ids[i] = id;
      } else q("UPDATE clans SET owner=? WHERE id=?").run(owner.id, id);
      for (const f of g) {
        const joined = Math.max(created, f.p.joined) + Math.round(h01(f.p.seed, "cj", ch) * 5 * DAY);
        q("INSERT INTO clan_members(player_id,channel,clan_id,joined) VALUES(?,?,?,?) ON CONFLICT(player_id,channel) DO NOTHING").run(f.id, ch, id, Math.min(joined, now()));
      }
    });
    q("INSERT INTO live(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(key, JSON.stringify(ids));
  }

  // ---------- keeping everything in line with the settings ----------
  function sync(opts = {}) {
    const cfg = getCfg();
    keepSeason1All();   // at a reset, their Season 1 numbers are kept before they start fresh
    db.exec("BEGIN");
    try {
      let list = simList();
      const want = cfg.on ? clamp(cfg.count | 0, 0, 300) : 0;
      if (opts.rebuild) { for (const f of list) remove(f.id); list = []; }
      // too many: the newest go first, but names from the admin's own list stay
      if (list.length > want) {
        const keep = new Set(cfg.names.map(n => n.toLowerCase()));
        const order = [...list].sort((a, b) => (keep.has(a.name.toLowerCase()) - keep.has(b.name.toLowerCase())) || b.id - a.id);
        for (const f of order.slice(0, list.length - want)) remove(f.id);
        list = simList();
      }
      // the admin's own names: give them to auto-named fakes first, then make new ones
      const taken = new Set(list.map(f => f.name.toLowerCase()));
      const todo = cfg.names.filter(n => !taken.has(n.toLowerCase()) && !q("SELECT 1 FROM players WHERE name=?").get(n));
      for (const f of list) {
        if (!todo.length) break;
        if (!f.p.auto || cfg.names.some(n => n.toLowerCase() === f.name.toLowerCase())) continue;
        const nm = todo.shift(); f.p.auto = false;
        q("UPDATE players SET name=? WHERE id=?").run(nm, f.id); q("UPDATE fake_players SET persona=? WHERE player_id=?").run(JSON.stringify(f.p), f.id);
        taken.add(nm.toLowerCase());
      }
      while (list.length + 0 < want) { const nm = todo.shift(); if (!create(cfg, nm, taken)) break; list = simList(); }
      if (opts.renameAuto) for (const f of list) if (f.p.auto) {
        taken.delete(f.name.toLowerCase());
        const nm = makeName(crypto.randomInt(1, 2 ** 31), cfg.nameStyle, taken);
        if (nm) { q("UPDATE players SET name=? WHERE id=?").run(nm, f.id); taken.add(nm.toLowerCase()); }
      }
      list = simList();
      // channels that are switched off lose their fakes; the rest are rebuilt from scratch with the new settings
      const t = now();
      for (const ch of CHANNELS) {
        for (const f of list) {
          if (!cfg.channels.includes(ch)) { for (const m of q("SELECT clan_id FROM clan_members WHERE player_id=? AND channel=?").all(f.id, ch)) leaveClan(f.id, ch, m.clan_id); for (const tb of ["scores", "periods", "pm_wallets"]) q(`DELETE FROM ${tb} WHERE player_id=? AND channel=?`).run(f.id, ch); continue; }
          q("DELETE FROM periods WHERE player_id=? AND channel=?").run(f.id, ch);
          apply(f, ch, cfg, t, true);
        }
        syncClans(ch, cfg, list);
      }
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
  }
  // every minute: whoever is "playing" right now moves up
  function tick() {
    const cfg = getCfg(); if (!cfg.on) return;
    keepSeason1All();
    const list = simList(), t = now();
    db.exec("BEGIN");
    try { for (const f of list) for (const ch of cfg.channels) apply(f, ch, cfg, t, false); db.exec("COMMIT"); }
    catch (e) { db.exec("ROLLBACK"); throw e; }
  }
  function setPersona(id, patch) {
    const r = q("SELECT persona FROM fake_players WHERE player_id=?").get(id); if (!r) return;
    const p = { ...JSON.parse(r.persona), ...patch };
    q("UPDATE fake_players SET persona=? WHERE player_id=?").run(JSON.stringify(p), id);
  }
  function rename(id, name) {
    const c = cleanName(name); if (c.err) return c.err;
    if (q("SELECT 1 FROM players WHERE name=? AND id<>?").get(c.name, id)) return "That name is taken.";
    if (!q("SELECT 1 FROM players WHERE id=? AND fake IS NOT NULL").get(id)) return "Not a fake player.";
    q("UPDATE players SET name=? WHERE id=?").run(c.name, id);
    setPersona(id, { auto: false });
    return null;
  }
  // a new life for one fake: new skill, schedule and start date (and a new name unless it was picked by hand)
  function reroll(id) {
    const r = q("SELECT p.name, f.persona FROM players p JOIN fake_players f ON f.player_id=p.id WHERE p.id=?").get(id); if (!r) return;
    const old = JSON.parse(r.persona), p = { ...newPersona(crypto.randomInt(1, 2 ** 31)), auto: old.auto, skill: old.skill, act: old.act };
    q("UPDATE fake_players SET persona=? WHERE player_id=?").run(JSON.stringify(p), id);
    q("UPDATE players SET created=?, last_seen=? WHERE id=?").run(p.joined, p.joined, id);
    if (old.auto) { const nm = makeName(p.seed, getCfg().nameStyle, new Set()); if (nm) q("UPDATE players SET name=? WHERE id=?").run(nm, id); }
  }
  // turn an old pinned-score fake into a simulated one (keeps its name)
  function convert(id) {
    const r = q("SELECT id FROM players WHERE id=? AND fake IS NOT NULL AND fake<>0").get(id); if (!r) return;
    const p = { ...newPersona(crypto.randomInt(1, 2 ** 31)), auto: false };
    q("UPDATE players SET fake=0, created=?, last_seen=? WHERE id=?").run(p.joined, p.joined, id);
    q("INSERT INTO fake_players(player_id,persona) VALUES(?,?) ON CONFLICT(player_id) DO UPDATE SET persona=excluded.persona").run(id, JSON.stringify(p));
    q("DELETE FROM scores WHERE player_id=?").run(id);
  }
  // what the admin page shows for each simulated fake on a channel
  function view(ch) {
    const cfg = getCfg(), t = now();
    return simList().map(f => {
      const s = q("SELECT * FROM scores WHERE player_id=? AND channel=?").get(f.id, ch);
      const L = life(f, ch, cfg, t);
      const clan = q("SELECT c.name, c.tag FROM clan_members m JOIN clans c ON c.id=m.clan_id WHERE m.player_id=? AND m.channel=?").get(f.id, ch);
      const games = s ? MINI.filter(m => s[m] > 0).length : 0;
      return { id: f.id, name: f.name, p: f.p, s, online: L.online, days: L.days, clan, games, bucks: L.bucks };
    });
  }
  return { getCfg, setCfg, sync, tick, view, remove, rename, reroll, convert, setPersona, calib, BOARD_LIST, SKILLS, ACTS, DEFAULTS };
};
