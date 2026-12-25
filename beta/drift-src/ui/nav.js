// Moves the highlight with arrows, pad or mouse, and provides the rows every settings-style screen is made of.
import { esc } from '../util.js';
export { esc };
export class Nav {
  constructor(E) { this.E = E; this.el = null; this.i = 0; }
  bind(el, start = 0) { this.el = el; this.i = start; el.onpointermove = e => { if (e.pointerType === 'touch') return; const f = e.target.closest?.('[data-f]'); if (f && f !== this.cur()) this.set(this.all().indexOf(f), true); }; el.onclick = e => { const a = e.target.closest?.('.ar'), f = e.target.closest?.('[data-f]'); if (f) this.set(this.all().indexOf(f), true); if (a && f?._step) { this.E.audio.play('ui'); f._step(+a.dataset.d); } else if (f?._go) { this.E.audio.play('ok'); f._go(); } else if (f?._step) { this.E.audio.play('ui'); f._step(1); } }; this.set(start, true); }
  all() { return this.el ? [...this.el.querySelectorAll('[data-f]')].filter(x => !x.disabled) : []; } cur() { return this.all()[this.i]; }
  set(i, quiet) { const A = this.all(); if (!A.length) return; const n = Math.max(0, Math.min(A.length - 1, i)); const ch = n !== this.i; this.i = n; A.forEach((x, k) => { x.classList.toggle('f', k === n); x._focus && k === n && x._focus(); }); if (ch) this.E.audio.play('ui'); if (!quiet) A[n].scrollIntoView?.({ block: 'nearest' }); }
  key(c) {
    const A = this.all(), u = this.cur(); if (!u) return; if (c === 'Enter' || c === 'Space') { if (u._go) { this.E.audio.play('ok'); u._go(); } else u._step?.(1); return; } if ((c === 'ArrowLeft' || c === 'ArrowRight' || c === 'KeyA' || c === 'KeyD') && u._step) { this.E.audio.play('ui'); u._step(/Left|KeyA/.test(c) ? -1 : 1); return; } const D = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] }[c]; if (!D) return;
    const r = u.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let b = -1, bs = 1e9; A.forEach((x, k) => { if (x === u) return; const q = x.getBoundingClientRect(), dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy, al = dx * D[0] + dy * D[1], of = Math.abs(dx * D[1]) + Math.abs(dy * D[0]); if (al < 6) return; const s = al + of * (D[1] ? 0.35 : 1.6); if (s < bs) { bs = s; b = k; } }); if (b >= 0) this.set(b); else if (D[1]) this.set(D[1] > 0 ? 0 : A.length - 1);
  }
}
// {l: label, get: text, set(d): change} → a row with arrows
export function row(o) { const d = document.createElement('div'); d.className = 'sb-row'; d.dataset.f = ''; const l = document.createElement('label'); l.textContent = o.l; const v = document.createElement('div'); v.className = 'v'; v.innerHTML = '<button class="ar" data-d="-1" tabindex="-1">‹</button><b class="an"></b><button class="ar" data-d="1" tabindex="-1">›</button>'; const b = v.querySelector('b'), up = () => { const x = o.get(); if (typeof x === 'object') b.innerHTML = x.html; else b.textContent = x; }; up(); d.append(l, v); d._step = k => { o.set(k); up(); }; d._up = up; return d; }
export function go(t, f, alt) { const b = document.createElement('button'); b.className = 'sb-go an' + (alt ? ' alt' : ''); b.dataset.f = ''; b.textContent = t; b._go = f; return b; }
export const sw = c => ({ html: `<span class="sb-sw">${c.map(x => `<i style="background:${x}"></i>`).join('')}</span>` });
export function panel(title, sub) { const p = document.createElement('div'); p.className = 'sb-pan'; p.innerHTML = `<h2 class="an">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}`; return p; }
