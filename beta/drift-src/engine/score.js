// What a drift is worth: angle x speed x time, more near the wall, and a multiplier that lives as long as the slide does.
import { clamp, sm, hyp } from '../util.js';
export const WORD = { wall: ['Wall tap', 'Bacio al muro'], clip: ['Clipping zone', 'Zona'], manji: ['Manji', 'Manji'], entry: ['High-speed entry', 'Ingresso veloce'], near: ['Near miss', 'Per un pelo'], tandem: ['Door to door', 'Porta a porta'], bank: ['Banked', 'Incassato'], lost: ['Combo shattered', 'Combo in frantumi'] };
export class Score {
  constructor() { this.total = 0; this.pot = 0; this.mult = 1; this.t = 0; this.calm = 0; this.side = 0; this.sideT = 0; this.maxAng = 0; this.maxCombo = 0; this.maxMult = 1; this.clips = 0; this.tan = 0; this.tanT = 0; this.near = 0; this.dist = 0; this.time = 0; this.lastClip = -1; this.done = new Map(); this.ev = []; this.wallT = 0; this.driftT = 0; this.live = true; this.prox = 0; this.falls = 0; }
  say(k, n) { this.ev.push([k, Math.round(n || 0)]); }
  bonus(k, pts, m = 0.5) { pts *= (this.gain || 1) * (this.worth || 1); this.pot += pts; this.mult = Math.min(10, this.mult + m); this.say(k, pts); }
  update(dt, v, W, o = {}) {
    this.ev.length = 0; if (!this.live) return; this.time += dt; this.dist += v.speed * dt; const A = Math.abs(v.ang), deg = Math.min(80, A * 57.3), kmh = v.speed * 3.6; this.wallT -= dt; for (const e of v.ev || []) { if (e === 'crash') { this.lose(v.help === 0 ? 0.5 : 1); this.block = 0.8; } if (e === 'kiss' && v.drift && this.wallT <= 0 && this.pot > 60) { this.wallT = 1.4; this.bonus('wall', 350); } } this.block = Math.max(0, (this.block || 0) - dt);
    if (v.drift && !this.block) {
      const sd = Math.sign(v.ang); if (this.t === 0 && this.pot === 0 && kmh > 95) this.entry = 1; this.t += dt; this.driftT += dt; this.calm = 0; this.prox = v.gap != null ? 1 - clamp((v.gap - 0.15) / 1.7) : 0; const tand = o.tandem ? 1 : 0, go = sm(18, 48, kmh) * (this.gain || 1); this.pot += (this.worth || 1) * deg * kmh / 60 * 2.1 * dt * go * (1 + this.prox * 0.8) * (1 + tand * 0.6); this.mult = Math.min(10, this.mult + dt * go * (0.1 + 0.16 * deg / 40) * (1 + tand * 0.5)); if (this.entry && this.t > 0.7) { this.entry = 0; this.bonus('entry', 500); } this.maxAng = Math.max(this.maxAng, deg);
      if (this.side && sd !== this.side && this.sideT > 0.65 && this.t > 0.8 && kmh > 45) { const q = 0.7 ** (this.flips = (this.flips ?? -1) + 1); this.bonus('manji', Math.max(60, Math.round(40 * q) * 10), 0.5 * q); this.sideT = 0; } if (sd !== this.side) { this.side = sd; this.sideT = 0; } this.sideT += dt; if (tand) { this.tan += dt; this.tanT += dt; if (this.tanT > 1.4) { this.tanT = 0; this.bonus('tandem', 300, 0.35); } } else this.tanT = Math.max(0, this.tanT - dt);
      if (W.clips) for (let i = 0; i < W.clips.length; i++) { const c = W.clips[i]; let near; if (c.s != null) { const g = W.road.gap(c.s, v.s); near = Math.abs(g) < 5 && Math.abs(v.d - c.d) < 3.1; } else near = hyp(c.x - v.x, c.z - v.z) < c.r + 0.6; if (near && this.time - (this.done.get(i) ?? -99) > 9) { this.done.set(i, this.time); this.clips++; this.bonus('clip', 600); } }
    } else { this.prox = 0; this.calm += dt; if (this.pot > 0 && this.calm > (v.help === 0 ? 2.3 : 1.05)) this.bank(); }
    this.maxMult = Math.max(this.maxMult, this.mult); this.maxCombo = Math.max(this.maxCombo, this.pot * this.mult);
  }
  nearMiss() { this.near++; this.pot += 250; this.mult = Math.min(10, this.mult + 0.4); this.calm = Math.min(this.calm, 0.2); this.say('near', 250); }
  bank() { const p = this.pot * this.mult; if (p > 1) { this.total += p; if (p > 150) this.say('bank', p); } this.pot = 0; this.mult = 1; this.t = 0; this.side = 0; this.sideT = 0; this.entry = 0; this.flips = -1; }
  // a street car that touches a wall drops half of what it was holding, a drift car all of it
  lose(part = 1) { const all = this.pot * this.mult * part; if (all > 200) { this.falls++; this.say('lost', all); } this.mult = part < 1 ? Math.max(1, this.mult * 0.7) : 1; this.pot = part < 1 ? this.pot * (1 - part) / 0.7 : 0; if (this.mult === 1 && part < 1) this.pot = all / part * (1 - part); this.t = 0; if (part === 1) this.calm = 0; this.side = 0; this.entry = 0; this.flips = -1; }
  get value() { return this.total + this.pot * this.mult; }
  finish() { this.bank(); this.live = false; }
  sum() { return { total: Math.round(this.total), combo: Math.round(this.maxCombo), mult: this.maxMult, ang: this.maxAng, avg: this.time ? this.dist / this.time * 3.6 : 0, clips: this.clips, tan: this.tan, near: this.near, drift: this.driftT, time: this.time }; }
}
