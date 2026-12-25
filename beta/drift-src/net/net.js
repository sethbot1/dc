// The line to the game server: signs in, keeps itself connected, and hands messages on.
export class Net {
  constructor(E) { this.E = E; this.ws = null; this.want = this.up = false; this.me = this.lobby = this.room = null; this.why = ''; this.tries = 0; this.rtt = 80; this.pings = {}; this.pn = 0; }
  get cred() { try { return this.E.host.net?.() || null; } catch { return null; } }
  say(o) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); }
  raw(b) { if (this.ws?.readyState === 1 && this.ws.bufferedAmount < 4096) this.ws.send(b); }
  hold() { this.want = true; if (!this.ws) this.dial(); else this.say({ t: 'car', ...this.car() }); }
  drop() { this.want = false; clearTimeout(this.rt); clearInterval(this.pt); const w = this.ws; this.ws = null; this.up = false; this.room = this.lobby = null; if (w) { w.onclose = w.onmessage = null; try { w.close(); } catch { /* already gone */ } } }
  car() { const m = this.E.mine(); return { car: m.id, look: m.look }; }
  dial() {
    const c = this.cred; if (!c || (!c.token && !c.guest)) { this.why = 'login'; this.E.onNet?.(); return; } this.why = 'dial'; let w; try { w = this.ws = new WebSocket(c.url); } catch { this.why = 'down'; this.E.onNet?.(); return; } w.binaryType = 'arraybuffer';
    w.onopen = () => { w.send(JSON.stringify({ t: 'hi', ch: c.ch, token: c.token || undefined, guest: c.token ? undefined : c.guest, vid: c.vid, ...this.car() })); clearInterval(this.pt); this.pt = setInterval(() => { const n = ++this.pn; this.pings[n] = performance.now(); this.say({ t: 'ping', n }); }, 2500); };
    w.onmessage = e => { if (w !== this.ws) return; if (typeof e.data !== 'string') { if (e.data.byteLength === 40 && this.E.run?.o.net) this.E.run.snap(e.data); return; } let j; try { j = JSON.parse(e.data); } catch { return; } this.on(j); };
    w.onclose = () => { if (w !== this.ws) return; this.ws = null; this.up = false; clearInterval(this.pt); this.room = null; if (this.E.run?.o.net) this.E.netVoid(); if (['login', 'banned', 'elsewhere'].includes(this.why)) { this.want = false; this.E.onNet?.(); return; } this.why = 'down'; this.E.onNet?.(); if (this.want) this.rt = setTimeout(() => this.dial(), Math.min(8000, 400 * 1.7 ** this.tries++)); };
  }
  on(j) { const E = this.E; switch (j.t) { case 'pong': { const a = this.pings[j.n]; if (a) { this.rtt = this.rtt * 0.7 + (performance.now() - a) * 0.3; this.pings = {}; } return; } case 'me': this.me = j; this.up = true; this.why = ''; this.tries = 0; break; case 'bye': this.why = j.why === 'restart' ? 'down' : j.why; break; case 'lobby': this.lobby = j; break; case 'room': this.room = j; break; case 'out': this.room = null; break; case 'err': E.netErr?.(j.why); return; case 'start': E.netStart(j); return; case 'left': E.run?.left(j.id); return; case 'end': E.netEnd(j); return; } E.onNet?.(); }
}
