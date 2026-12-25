// Small shared helpers.
import * as THREE from 'three';
export { THREE };
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const rr = (a, b) => a + Math.random() * (b - a);
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const chance = p => Math.random() < p;
export const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const out3 = t => 1 - (1 - clamp(t)) ** 3;
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
export const wrap = a => { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; };
export const hyp = Math.hypot;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export function rng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; }
export function tex(w, h, draw, o = {}) {
  const t = new THREE.CanvasTexture(canvas(w, h, draw)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export const col = c => new THREE.Color(c);
// the site's own colours, read from its stylesheet, so the game follows the shop if the shop is repainted
export function siteTheme() {
  const cs = getComputedStyle(document.documentElement), v = (n, d) => (cs.getPropertyValue(n) || '').trim() || d;
  return { rosso: v('--rosso', '#c9252b'), rossoD: v('--rosso-d', '#9c1820'), verde: v('--verde', '#1d7a4b'), oro: v('--oro', '#d4951a'), crema: v('--crema', '#fff8ea'), board: v('--board', '#241a15'), board2: v('--board2', '#1b130f'), accent: v('--awn-accent', '#ffd27a') };
}
