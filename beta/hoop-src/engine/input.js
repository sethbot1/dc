// Keyboard, gamepads and touch, all turned into the same few buttons.
import { clamp, hyp } from '../util.js';
export const ACTS = ['shoot', 'pass', 'lob', 'cross', 'step', 'hesi', 'sprint'];
const K1 = { KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', ShiftLeft: 'sprint', Space: 'shoot', KeyE: 'pass', KeyF: 'lob', KeyQ: 'cross', KeyR: 'step', KeyC: 'hesi' };
const K2 = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', ShiftRight: 'sprint', Enter: 'shoot', NumpadEnter: 'shoot', Numpad0: 'shoot', Period: 'pass', KeyL: 'lob', Comma: 'cross', Slash: 'step', KeyM: 'hesi' };
export const LEGEND = [[['Move', 'Movimento'], 'WASD', '↑ ↓ ← →', 'LS'], [['Sprint', 'Scatto'], 'L Shift', 'R Shift', 'RT'], [['Shoot / layup / dunk (hold, let go on green) · Block / rebound', 'Tiro / appoggio / schiacciata (tieni premuto, lascia sul verde) · Stoppata / rimbalzo'], 'Space', 'Enter', 'X · Y'], [['Pass · Steal · Call for the ball (online)', 'Passaggio · Rubata · Chiama palla (online)'], 'E', '.', 'A · X'], [['Lob / alley-oop', 'Alto / alley-oop'], 'F', 'L', 'Y'], [['Crossover · Switch player', 'Crossover · Cambia giocatore'], 'Q', ',', 'B · A'], [['Step-back', 'Step-back'], 'R', '/', 'RS ↓'], [['Hesitation · Clamp stance (hold)', 'Esitazione · Marcatura stretta (tieni)'], 'C', 'M', 'RB · LT'], [['Camera', 'Visuale'], 'V', 'V', 'Back'], [['Pause', 'Pausa'], 'Esc', 'Esc', 'Start']];
class Pad { constructor() { this.x = 0; this.z = 0; this.d = {}; this.p = {}; this.r = {}; this.kind = 'key'; } hit(k) { return !!this.p[k]; } }
export class Input {
  constructor(root) {
    this.root = root; this.keys = new Set(); this.down = new Set(); this.pads = [new Pad(), new Pad()]; this.split = false; this.nav = []; this.touch = { x: 0, y: 0, on: {} }; this.prevPad = [{}, {}]; this.last = 'key';
    this.kd = e => { if (!this.live) return; if (e.target?.tagName === 'INPUT' && e.key !== 'Escape' && e.key !== 'Enter') return; if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^F\d+$/.test(e.key)) return; e.preventDefault(); e.stopPropagation(); if (e.repeat) { if (/Arrow/.test(e.code)) this.nav.push(e.code); return; } this.keys.add(e.code); this.down.add(e.code); this.nav.push(e.code); this.last = 'key'; this.onKey?.(e); };
    this.ku = e => { if (this.keys.delete(e.code)) { e.stopPropagation(); } }; this.bl = () => { this.keys.clear(); }; this.live = true; addEventListener('keydown', this.kd, true); addEventListener('keyup', this.ku, true); addEventListener('blur', this.bl);
  }
  poll() {
    const gp = [...(navigator.getGamepads?.() || [])].filter(g => g && g.connected); this.padN = gp.length;
    this.pads.forEach((P, i) => {
      const d = {}; let x = 0, z = 0; const map = (M) => { for (const c in M) if (this.keys.has(c) || this.down.has(c)) d[M[c]] = 1; }; if (i === 0) { map(K1); if (!this.split) map(K2); } else if (this.split) map(K2); x = (d.right || 0) - (d.left || 0); z = (d.down || 0) - (d.up || 0);
      const g = this.split ? (gp.length > 1 ? gp[i] : i === 1 ? gp[0] : null) : i === 0 ? gp[0] : null; const pv = this.prevPad[i]; const D = pv.D = {};
      if (g) { const b = k => g.buttons[k]?.pressed || g.buttons[k]?.value > 0.35, ax = k => { const v = g.axes[k] || 0; return Math.abs(v) < 0.18 ? 0 : v; }; if (ax(0) || ax(1)) { x = ax(0); z = ax(1); this.last = 'pad'; } const f = (n, v) => { if (v) { D[n] = 1; this.last = 'pad'; } }; f('A', b(0)); f('B', b(1)); f('X', b(2)); f('Y', b(3)); f('LB', b(4)); f('RB', b(5)); f('LT', b(6)); f('RT', b(7)); f('BK', b(8)); f('ST', b(9)); const rx = ax(2), ry = ax(3); f('RX', Math.abs(rx) > 0.6); f('RD', ry > 0.6); f('RU', ry < -0.6); f('DU', b(12) || ax(1) < -0.6); f('DD', b(13) || ax(1) > 0.6); f('DL', b(14) || ax(0) < -0.6); f('DR', b(15) || ax(0) > 0.6); if (b(12)) z = -1; if (b(13)) z = 1; if (b(14)) x = -1; if (b(15)) x = 1; if (D.RT) d.sprint = 1; const o = pv.o || {}, n = k => D[k] && !o[k]; for (const [k, c] of [['DU', 'ArrowUp'], ['DD', 'ArrowDown'], ['DL', 'ArrowLeft'], ['DR', 'ArrowRight'], ['A', 'Enter'], ['B', 'Escape'], ['LB', 'KeyQ'], ['RB', 'KeyE']]) if (n(k)) this.nav.push('pad:' + c); if (n('ST')) this.nav.push('pad:Start'); if (n('BK')) this.nav.push('pad:Back'); pv.o = D; }
      if (i === 0 && this.touch.live) { if (this.touch.x || this.touch.y) { x = this.touch.x; z = this.touch.y; } for (const k in this.touch.on) if (this.touch.on[k]) d[k] = 1; if (hyp(this.touch.x, this.touch.y) > 0.92) d.sprint = 1; }
      const m = hyp(x, z); if (m > 1) { x /= m; z /= m; } P.x = x; P.z = z; P.raw = d; P.pad = D; P.mode = P.mode || 'off';
      // the pad's buttons mean different things with and without the ball
      const off = P.off, all = { shoot: d.shoot || (off ? D.X : D.Y), pass: d.pass || (off ? D.A : D.X), lob: d.lob || (off && D.Y), cross: d.cross || (off ? D.B || D.RX : D.A || D.B), step: d.step || (off && D.RD), hesi: d.hesi || (off ? D.RB || D.RU : D.LT), sprint: d.sprint }; for (const k in all) { const v = all[k] ? 1 : 0; P.p[k] = v && !P.d[k]; P.r[k] = !v && P.d[k]; P.d[k] = v; }
    }); this.down.clear();
  }
  takeNav() { const n = this.nav; this.nav = []; return n; }
  dispose() { removeEventListener('keydown', this.kd, true); removeEventListener('keyup', this.ku, true); removeEventListener('blur', this.bl); }
}
