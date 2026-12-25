// Runs the matches on the server, in a thread of their own. The same engine as in the browser, without anything to look at.
// Nobody's browser decides anything here: players only send buttons, so an edited game can't make shots go in.
import { parentPort } from 'node:worker_threads';
import { Match } from '../engine/match.js';
import { pack, packState, unpackInput, BTN } from './wire.js';
const STEP = 1 / 60, rooms = new Map(), post = (o, t) => parentPort.postMessage(o, t), r2 = v => Math.round(v * 100) / 100;
class Room {
  constructor(o) {
    this.id = o.id; this.ev = []; this.t = 0; this.n = 0; this.cut = 0; this.hold = o.hold ?? 2.4; const E = {}, ev = (...a) => this.ev.push(a), v3 = p => [r2(p.x), r2(p.y), r2(p.z)];
    Object.assign(E, { L: a => a, input: { pads: [] }, stage: { actors: { add() {} }, court: { shakeRim: v => ev('rim', r2(v)), net: { kick: v => ev('net', r2(v)) } }, set shake(v) { ev('shake', v); }, get shake() { return 0; } },
      audio: { play: (n, q) => { if (n !== 'dribble') ev('sfx', n, r2(q?.x || 0), q?.v == null ? null : r2(q.v)); }, cheer: v => ev('cheer', v) },
      fx: { burst: (p, c, z) => ev('burst', v3(p), c, z), spark: (x, y, z, c, n, v) => ev('spark', r2(x), r2(y), r2(z), c, n, v), comet: (on, c) => ev('comet', on, c), confetti: n => ev('confetti', n), dust: (x, z, n) => ev('dust', r2(x), r2(z), n), ring() {}, land: {} },
      hud: { call: (t, k, p) => ev('say', t, k, p ? p.i : -1), result: (p, k, t, c) => ev('res', p.i, k, t, r2(c)), plus: (tm, v, t) => ev('plus', tm, v, t || ''), wipe: f => { ev('wipe'); this.later = { t: 0.3, f: () => { f(); this.cut++; } }; } } });
    const m = this.m = new Match(E, { ...o.game, bare: true, lock: true, humans: [], grace: 0.25, on: (k, d) => this.on(k, d) }); m.held = (p, s) => { const a = p.at; return a != null && Math.abs(a - s.t) < 0.3 ? a : s.t; };
    for (const p of m.P) { p.sn = 0; p.was = null; p.quiet = 0; if (p.human) p.pad = { x: 0, z: 0, d: {}, p: {}, r: {}, held: 0, next: 0 }; } m.check(Math.random() < 0.5 ? 0 : 1);
  }
  on(k, d) { if (k === 'score' || k === 'over') this.ev.push(['stats', this.m.P.map(p => p.stats)]); if (k === 'call') this.ev.push(['bub', d.i, -1]); if (k === 'end') post({ k: 'end', id: this.id, win: d, score: this.m.score.slice(), stats: this.m.P.map(p => p.stats), secs: Math.round(this.m.t) }); if (k === 'over') this.ev.push(['over', d]); }
  input(i, u) { const p = this.m.P[i], q = p?.pad && unpackInput(u); if (!q) return; const d = p.pad; if (q.x || q.z || q.held || q.pressed) p.quiet = 0; if (p.afk && !p.gone && (q.x || q.z || q.held || q.pressed)) p.afk = false; d.x = q.x; d.z = q.z; d.held = q.held; d.next |= q.pressed; if (q.at != null) p.at = q.at; p.ack = q.seq; }
  seat(i, on) { const p = this.m.P[i]; if (!p?.pad) return; p.gone = !on; p.afk = !on; p.quiet = 0; Object.assign(p.pad, { x: 0, z: 0, held: 0, next: 0 }); p.wish = { x: 0, z: 0, sprint: false, stance: false }; }
  states() { return this.m.P.map(p => [p.sn, packState(this.m, p.st)]); }
  tick() {
    const m = this.m; this.t += STEP * 1000; if (this.hold > 0) { this.hold -= STEP; if (this.n++ % 2 === 0) this.send(); return; } const t0 = m.t;
    for (const p of m.P) if (p.pad) { const d = p.pad; BTN.forEach((k, i) => { const v = d.held >> i & 1, w = d.next >> i & 1; d.r[k] = (d.d[k] && !v) || (w && !v); d.p[k] = w; d.d[k] = v; }); if (d.p.shoot) p.at0 = 1; d.next = 0; if (m.flow === 'live') { p.quiet += STEP; if (p.quiet > 25 && !p.afk) p.afk = true; } }
    m.update(STEP); if (this.later && (this.later.t -= STEP) <= 0) { const f = this.later.f; this.later = null; f(); }
    for (const p of m.P) { if (p.st !== p.was) { p.was = p.st; if (p.st) { p.sn = p.sn % 250 + 1; this.ev.push(['st', p.i, p.sn, packState(m, p.st)]); if (['shoot', 'layup', 'dunk'].includes(p.st.k)) p.at = null; } else p.sn = 0; } }
    this.rate = (m.t - t0) / STEP; if (this.n++ % 2 === 0) this.send(); if (m.flow === 'over') { this.end = (this.end || 0) + STEP; if (this.end > 9) this.stop(); }
  }
  send() { const t = Math.round(this.t); let e = null; if (this.ev.length) { e = JSON.stringify({ t: 'e', at: t, e: this.ev }); this.ev = []; } const b = pack(this.m, t, this.rate ?? 1, this.cut); post({ k: 'snap', id: this.id, e, b }, [b]); }
  stop() { if (!rooms.delete(this.id)) return; try { this.m.dispose(); } catch { /* nothing left to free */ } post({ k: 'stop', id: this.id }); }
}
parentPort.on('message', o => {
  try {
    const r = rooms.get(o.id); if (o.k === 'start') rooms.set(o.id, new Room(o)); else if (!r) return; else if (o.k === 'in') r.input(o.i, o.u); else if (o.k === 'seat') r.seat(o.i, o.on); else if (o.k === 'stop') r.stop(); else if (o.k === 'sync') post({ k: 'sync', id: o.id, to: o.to, at: Math.round(r.t), st: r.states(), stats: r.m.P.map(p => p.stats) });
  } catch (e) { fail(o.id, e); }
});
const fail = (id, e) => { console.error('hoops match failed:', e); rooms.delete(id); post({ k: 'fail', id }); };
let last = performance.now(), acc = 0;
const loop = () => { const n = performance.now(); acc = Math.min(acc + (n - last) / 1000, 0.25); last = n; while (acc >= STEP) { acc -= STEP; for (const [id, r] of [...rooms]) try { r.tick(); } catch (e) { fail(id, e); } } setTimeout(loop, rooms.size ? 5 : 40); };
loop();
