// La Sbandata online: rooms of up to four drivers. Every car is driven in its own player's browser; this passes
// positions around, starts everyone together, and puts the finishing table in order. Nothing here counts for a leaderboard.
"use strict";
const { accept, refuse } = require("./ws.js");
const MAX_ROOM = 4, MAX_CONN = 400, PER_IP = 30, GRACE = 20e3, AFTER = 25e3, LONG = 12 * 60e3, MAPS = 11;
const CARS = ["moka", "sfoglia", "diavoletto", "bisonte", "shogun", "fulmine"];
const SUM = { total: 2e7, combo: 2e7, mult: 10, ang: 80, avg: 400, clips: 999, tan: 9999 };

function attach(server, X) {
  const { auth, sha, now, clientIp, origins, channels, addUse, cleanText, guests } = X;
  const conns = new Set(), users = new Map(), rooms = new Map(), ips = new Map(); let ids = 0;
  const say = (u, o) => u.c && u.c.text(typeof o === "string" ? o : JSON.stringify(o));
  const int = (v, lo, hi, d) => { v = Math.floor(+v); return v >= lo && v <= hi ? v : d; };
  const num = (v, hi) => { v = +v; return Number.isFinite(v) ? Math.max(0, Math.min(hi, v)) : 0; };
  const looks = o => { const l = {}; if (o && typeof o === "object") for (const k of Object.keys(o).slice(0, 24)) if (/^[a-z]{2,8}$/.test(k)) l[k] = int(o[k], 0, 40, 0); return l; };
  const card = u => ({ id: u.id, name: u.name, car: u.car, look: u.look });

  // ---------- people ----------
  function hello(c, b) {
    let p = null; const ch = channels.has(b.ch) ? b.ch : "main";
    if (typeof b.token === "string") p = auth({ headers: { authorization: "Bearer " + b.token } });
    if (p && p.banned) { c.text('{"t":"bye","why":"banned"}'); return c.close(1008); }
    // guests exist only on a test server (HOOPS_GUESTS=1): the real one needs a leaderboard name
    if (!p && guests && typeof b.guest === "string" && /^[\w .-]{2,16}$/.test(b.guest)) p = { id: -1 - parseInt(sha("guest" + b.guest + (b.vid || "")).slice(0, 8), 16), name: b.guest };
    if (!p) { c.text('{"t":"bye","why":"login"}'); return c.close(1008); }
    const key = ch + p.id; let u = users.get(key);
    if (u && u.c && u.c !== c) { const old = u.c; u.c = null; old.u = null; old.text('{"t":"bye","why":"elsewhere"}'); old.close(1000); if (u.race) quit(u); }
    if (!u) { u = { key, id: ++ids, ch, room: null, race: null, miss: [] }; users.set(key, u); }
    clearTimeout(u.gone); u.c = c; c.u = u; u.name = p.name; drive(u, b); say(u, { t: "me", id: u.id, name: u.name }); if (u.room) roomOut(u.room); touch(ch); say(u, lobby(ch));
  }
  function drive(u, b) { u.car = CARS.includes(b.car) ? b.car : "moka"; u.look = looks(b.look); }
  function gone(c) {
    conns.delete(c); addUse("La Sbandata online", c.in, c.out); const n = (ips.get(c.ip) || 1) - 1; n ? ips.set(c.ip, n) : ips.delete(c.ip); const u = c.u; if (!u || u.c !== c) return; u.c = null; if (u.race) quit(u); u.ready = false;
    u.gone = setTimeout(() => { if (u.c) return; if (u.room) leave(u); users.delete(u.key); touch(u.ch); }, GRACE); u.gone.unref(); if (u.room) roomOut(u.room); touch(u.ch);
  }

  // ---------- the list everybody sees ----------
  const dirty = new Set(), touch = ch => dirty.add(ch), inCh = ch => [...users.values()].filter(u => u.ch === ch && u.c);
  const lobby = ch => ({ t: "lobby", on: inCh(ch).length, rooms: [...rooms.values()].filter(r => r.ch === ch).sort((a, b) => a.priv - b.priv).slice(0, 60).map(r => ({ id: r.id, name: r.name, priv: r.priv, n: r.ppl.length, map: r.map, play: !!r.race })) });
  setInterval(() => { for (const ch of dirty) { const s = JSON.stringify(lobby(ch)); for (const u of inCh(ch)) if (!u.race) say(u, s); } dirty.clear(); }, 400).unref();

  // ---------- rooms ----------
  const roomOut = r => { const s = JSON.stringify({ t: "room", id: r.id, code: r.code, name: r.name, host: r.host.id, map: r.map, time: r.time, len: r.len, priv: r.priv, play: !!r.race, ppl: r.ppl.map(u => ({ ...card(u), ready: u === r.host || !!u.ready, away: !u.c })) }); for (const u of r.ppl) say(u, s); touch(r.ch); };
  function tune(r, b) { r.map = int(b.map, 0, MAPS - 1, r.map); r.time = int(b.time, 0, 2, r.time); r.len = int(b.len, 0, 2, r.len); }
  function enter(r, u) { if (u.room === r) return; if (r.ppl.length >= MAX_ROOM) return say(u, { t: "err", why: "full" }); if (u.room) leave(u); u.room = r; u.ready = false; r.ppl.push(u); roomOut(r); }
  function make(u, b) { let code; do code = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random() * 23 | 0]).join(""); while ([...rooms.values()].some(r => r.code === code)); const r = { id: ++ids, code, ch: u.ch, name: cleanText(u.name), host: u, map: 0, time: 0, len: 1, priv: b.priv === true, ppl: [], race: null }; tune(r, b); rooms.set(r.id, r); enter(r, u); }
  function leave(u) { const r = u.room; if (!r) return; if (u.race) quit(u); u.room = null; u.ready = false; r.ppl = r.ppl.filter(x => x !== u); if (!r.ppl.length) rooms.delete(r.id); else { if (r.host === u) { r.host = r.ppl.find(x => x.c) || r.ppl[0]; r.name = cleanText(r.host.name); } roomOut(r); } say(u, { t: "out" }); touch(r.ch); }

  // ---------- races ----------
  function begin(r) {
    if (r.race) return; const L = r.ppl.filter(u => u.c), no = why => say(r.host, { t: "err", why }); if (L.length < 2) return no("alone"); if (L.some(u => u !== r.host && !u.ready)) return no("ready");
    const g = r.race = { r, seats: L, at: now(), last: L.map(() => 0), sums: L.map(() => null), out: new Set() }; L.forEach((u, i) => { u.race = g; u.seat = i; u.ready = false; }); const s = JSON.stringify({ t: "start", map: r.map, time: r.time, len: r.len, seats: L.map(card) }); for (const u of L) say(u, s); g.long = setTimeout(() => over(g), LONG); g.long.unref(); roomOut(r);
  }
  const active = g => g.seats.filter((u, i) => u.race === g && !g.out.has(i));
  function quit(u) { const g = u.race; if (!g) return; g.out.add(u.seat); u.race = null; for (const q of active(g)) say(q, { t: "left", id: u.id }); check(g); }
  function check(g) { const A = active(g); if (!A.length || A.every(u => g.sums[u.seat])) return over(g); if (!g.late && g.sums.some(Boolean)) { g.late = setTimeout(() => over(g), AFTER); g.late.unref(); } }
  function over(g) {
    if (g.done) return; g.done = 1; clearTimeout(g.late); clearTimeout(g.long); const A = active(g), rows = g.seats.map((u, i) => ({ seat: i, name: u.name, sum: g.sums[i] || { total: g.last[i], combo: 0, mult: 1, ang: 0, avg: 0, clips: 0, tan: 0 } })).filter(q => !g.out.has(q.seat) || g.sums[q.seat]).sort((a, b) => b.sum.total - a.sum.total);
    const s = JSON.stringify({ t: "end", rows }); for (const u of A) { u.race = null; say(u, s); } g.r.race = null; if (rooms.has(g.r.id)) roomOut(g.r);
  }

  // ---------- what people can ask for ----------
  const act = {
    ping: (u, b) => say(u, { t: "pong", n: num(b.n, 1e9) }), car: (u, b) => { drive(u, b); if (u.room) roomOut(u.room); },
    quick: (u, b) => { if (u.race || u.room) return; const r = [...rooms.values()].filter(r => r.ch === u.ch && !r.priv && r.ppl.length < MAX_ROOM && r.ppl.some(x => x.c)).sort((a, b) => !!a.race - !!b.race || b.ppl.length - a.ppl.length)[0]; r ? enter(r, u) : make(u, { map: Math.random() * MAPS | 0, time: Math.random() * 3 | 0 }); },
    make: (u, b) => { if (!u.race) make(u, b); },
    join: (u, b) => { // everyone sees every room, but a private one only opens with its code; ten wrong codes a minute at most
      if (u.race) return; const no = why => say(u, { t: "err", why }), code = typeof b.code === "string" ? b.code.trim().toUpperCase() : "", t = Date.now(); if (code) { u.miss = u.miss.filter(x => t - x < 60e3); if (u.miss.length >= 10) return no("slow"); }
      const r = b.id != null ? rooms.get(+b.id) : [...rooms.values()].find(r => r.ch === u.ch && r.code === code); if (!r || r.ch !== u.ch) { if (code) u.miss.push(t); return no(b.id != null ? "noroom" : "nocode"); } if (r.priv && u.room !== r && r.code !== code) { if (code) u.miss.push(t); return no("code"); } enter(r, u);
    },
    leave: u => leave(u), ready: u => { if (u.room && !u.race) { u.ready = !u.ready; roomOut(u.room); } },
    set: (u, b) => { const r = u.room; if (r && r.host === u && !r.race) { tune(r, b); roomOut(r); } },
    kick: (u, b) => { const r = u.room, q = r && r.host === u && r.ppl.find(x => x.id === +b.id); if (q && q !== u) { leave(q); say(q, { t: "err", why: "kicked" }); } },
    start: u => { if (u.room && u.room.host === u) begin(u.room); }, quit: u => quit(u),
    fin: (u, b) => { const g = u.race; if (!g || g.sums[u.seat]) return; const o = b.sum && typeof b.sum === "object" ? b.sum : {}, s = {}; for (const k in SUM) s[k] = num(o[k], SUM[k]); g.sums[u.seat] = s; check(g); },
  };
  // a position: nine numbers, passed on with the seat in front
  function moved(u, m) { const g = u.race; if (!g || g.sums[u.seat] || m.length !== 36) return; const v = new Float32Array(9); Buffer.from(v.buffer).set(m); for (const x of v) if (!Number.isFinite(x) || Math.abs(x) > 1e8) return; g.last[u.seat] = Math.max(0, Math.round(v[8])); const o = Buffer.allocUnsafe(40); o.writeUInt32LE(u.seat, 0); o.set(m, 4); for (const q of active(g)) if (q !== u && q.c) q.c.bin(o); }

  server.on("upgrade", (req, socket, head) => {
    if (String(req.url).split("?")[0] !== "/ws/drift") return; socket.on("error", () => socket.destroy()); const o = req.headers.origin;
    if (!origins.includes(o) && !(guests && /^http:\/\/(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?$/.test(o || ""))) return refuse(socket, 403); const ip = clientIp(req); if (conns.size >= MAX_CONN || (ips.get(ip) || 0) >= PER_IP) return refuse(socket, 503);
    const c = accept(req, socket, head); if (!c) return; c.ip = ip; c.n = 0; c.t = now(); conns.add(c); ips.set(ip, (ips.get(ip) || 0) + 1); const late = setTimeout(() => { if (!c.u) c.close(1008); }, 8000); late.unref();
    c.onclose = () => { clearTimeout(late); gone(c); };
    c.onmsg = m => {
      const t = now(); if (t - c.t > 1000) { c.t = t; c.n = 0; } if (++c.n > 90) return c.close(1008); const u = c.u; if (typeof m !== "string") { if (u) moved(u, m); return; }
      let b; try { b = JSON.parse(m); } catch { return c.close(1007); } if (!b || typeof b !== "object") return; if (!u) { if (b.t === "hi") hello(c, b); return; } if (typeof b.t === "string" && Object.hasOwn(act, b.t)) try { act[b.t](u, b); } catch (e) { console.error("drift:", b.t, e); }
    };
  });
  setInterval(() => { const t = Date.now(); for (const c of conns) if (t - c.seen > 25e3) c.kill(); }, 5000).unref();
  return { close() { for (const c of [...conns]) { c.text('{"t":"bye","why":"restart"}'); c.close(1012); } }, info: () => ({ on: users.size, rooms: rooms.size }) };
}
module.exports = { attach };
