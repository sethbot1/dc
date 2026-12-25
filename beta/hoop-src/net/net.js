// The line to the game server: signs in, keeps itself connected, and hands messages to whoever is listening.
export class Net {
  constructor(E) { this.E = E; this.ws = null; this.want = false; this.up = false; this.me = null; this.lobby = null; this.room = null; this.q = null; this.why = ''; this.rtt = 80; this.tries = 0; this.pn = 0; this.pings = {}; this.bubs = {}; }
  get cred() { try { return this.E.host.net?.() || null; } catch { return null; } }
  say(o) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); }
  raw(b) { if (this.ws?.readyState === 1 && this.ws.bufferedAmount < 4096) this.ws.send(b); }
  hold() { this.want = true; if (!this.ws) this.dial(); }
  drop() { this.want = false; clearTimeout(this.rt); clearInterval(this.pt); const w = this.ws; this.ws = null; this.up = false; this.room = this.q = this.lobby = null; if (w) { w.onclose = w.onmessage = null; try { w.close(); } catch { /* already gone */ } } }
  change() { this.E.onNet?.(); }
  look() { const d = this.E.save; return { look: d.look, build: d.build }; }
  dial() {
    const c = this.cred; if (!c || (!c.token && !c.guest)) { this.why = 'login'; this.change(); return; } this.why = 'dial'; let w; try { w = this.ws = new WebSocket(c.url); } catch { this.why = 'down'; this.change(); return; } w.binaryType = 'arraybuffer';
    w.onopen = () => { w.send(JSON.stringify({ t: 'hi', ch: c.ch, token: c.token || undefined, guest: c.token ? undefined : c.guest, vid: c.vid, ...this.look() })); clearInterval(this.pt); this.pt = setInterval(() => { const n = ++this.pn; this.pings[n] = performance.now(); this.say({ t: 'ping', n }); }, 2000); };
    w.onmessage = e => { if (w !== this.ws) return; if (typeof e.data !== 'string') { this.E.match?.net && this.E.match.snap(e.data); return; } let j; try { j = JSON.parse(e.data); } catch { return; } this.on(j); };
    w.onclose = () => { if (w !== this.ws) return; this.ws = null; this.up = false; clearInterval(this.pt); if (['login', 'banned', 'elsewhere'].includes(this.why)) { this.want = false; this.room = this.q = null; this.change(); return; } this.why = 'down'; this.change(); if (this.want) this.rt = setTimeout(() => this.dial(), Math.min(8000, 400 * 1.7 ** this.tries++)); };
  }
  on(j) {
    const E = this.E, m = E.match?.net ? E.match : null; switch (j.t) {
      case 'e': m?.push(j); return; case 'pong': { const a = this.pings[j.n]; if (a) { const r = performance.now() - a; this.rtt = this.got ? Math.min(400, this.rtt * 0.7 + r * 0.3) : r; this.got = 1; this.pings = {}; } return; }
      case 'me': this.me = j; this.up = true; this.why = ''; this.tries = 0; break; case 'bye': this.why = j.why === 'restart' ? 'down' : j.why; break; case 'lobby': j.at = performance.now(); this.lobby = j; break; case 'room': this.room = j; this.q = null; break; case 'out': this.room = null; break;
      case 'queued': this.q = { sizes: j.sizes, since: performance.now() - j.wait }; break; case 'unqueued': this.q = null; break; case 'top': this.top = j.rows; break; case 'err': E.netErr?.(j.why); return; case 'bub': if (m) m.bub(j.seat, j.n); else this.bubs[j.id] = { n: j.n, a: performance.now() }; break;
      case 'start': this.q = null; this.change(); E.netStart(j); return; case 'sync': m?.sync(j); return; case 'note': m?.note(j); return; case 'end': this.me = j.me || this.me; E.netEnd(j); return; case 'void': E.netVoid(); return; case 'closed': E.netClosed?.(); return;
    } this.change();
  }
}
