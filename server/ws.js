// A small WebSocket server on top of node:http (the Dueck server uses no npm packages).
// Text and binary messages, ping/pong, size limits; anything malformed simply closes the connection.
"use strict";
const crypto = require("node:crypto");
const MAX = 4096, GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

class Sock {
  constructor(s) {
    this.s = s; this.buf = Buffer.alloc(0); this.parts = null; this.open = true; this.seen = Date.now();
    this.onmsg = this.onclose = () => {}; this.in = this.out = 0;
    s.setNoDelay(true); s.setTimeout(0);
    s.on("data", d => { this.in += d.length; this.seen = Date.now(); try { this.feed(d); } catch { this.kill(); } });
    s.on("error", () => this.kill()); s.on("close", () => this.kill()); s.on("end", () => this.kill());
  }
  feed(d) {
    this.buf = this.buf.length ? Buffer.concat([this.buf, d]) : d;
    while (this.open && this.buf.length >= 2) {
      const b = this.buf, fin = b[0] & 128, op = b[0] & 15; let n = b[1] & 127, o = 2;
      if (b[0] & 0x70 || !(b[1] & 128)) return this.close(1002);
      if (n === 126) { if (b.length < 4) return; n = b.readUInt16BE(2); o = 4; } else if (n === 127) return this.close(1009);
      if (n > MAX || (op >= 8 && (n > 125 || !fin))) return this.close(1009);
      if (b.length < o + 4 + n) return;
      const m = b.subarray(o, o + 4), p = Buffer.allocUnsafe(n); for (let i = 0; i < n; i++) p[i] = b[o + 4 + i] ^ m[i & 3];
      this.buf = b.subarray(o + 4 + n);
      if (op === 8) return this.close(1000); if (op === 9) { this.frame(10, p); continue; } if (op === 10) continue;
      if (op === 0) { if (!this.parts) return this.close(1002); this.parts.d.push(p); this.parts.n += n; if (this.parts.n > MAX) return this.close(1009); }
      else if (op === 1 || op === 2) { if (this.parts) return this.close(1002); this.parts = { op, d: [p], n }; } else return this.close(1002);
      if (fin) { const q = this.parts; this.parts = null; const all = q.d.length > 1 ? Buffer.concat(q.d) : q.d[0]; this.onmsg(q.op === 1 ? all.toString("utf8") : all); }
    }
  }
  frame(op, p) { if (!this.open || this.s.destroyed) return; const n = p.length; let h; if (n < 126) h = Buffer.from([128 | op, n]); else if (n < 65536) { h = Buffer.allocUnsafe(4); h[0] = 128 | op; h[1] = 126; h.writeUInt16BE(n, 2); } else { h = Buffer.allocUnsafe(10); h[0] = 128 | op; h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); } this.out += n + h.length; this.s.write(Buffer.concat([h, p])); }
  text(s) { this.frame(1, Buffer.from(s)); }
  // positions can be skipped for someone whose connection is choking: a newer one is right behind
  bin(b) { if (this.s.writableLength < 32768) this.frame(2, b); if (this.s.writableLength > 1e6) this.kill(); }
  close(code = 1000) { if (!this.open) return; const p = Buffer.allocUnsafe(2); p.writeUInt16BE(code); this.frame(8, p); this.s.end(); this.kill(); }
  kill() { if (!this.open) return; this.open = false; setTimeout(() => this.s.destroy(), 200).unref(); this.onclose(); }
}
function accept(req, socket, head) {
  const k = req.headers["sec-websocket-key"];
  if (req.method !== "GET" || String(req.headers.upgrade).toLowerCase() !== "websocket" || !/^[A-Za-z0-9+/]{22}==$/.test(k || "") || req.headers["sec-websocket-version"] !== "13") { refuse(socket, 400); return null; }
  socket.write("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: " + crypto.createHash("sha1").update(k + GUID).digest("base64") + "\r\n\r\n");
  const s = new Sock(socket); if (head && head.length) setImmediate(() => socket.emit("data", head)); return s;
}
function refuse(socket, code) { try { socket.end(`HTTP/1.1 ${code} ${code === 403 ? "Forbidden" : code === 503 ? "Busy" : "Bad Request"}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`); } catch { socket.destroy(); } }
module.exports = { accept, refuse };
