// Turning a block, a pick-up choice or a couch game into two teams.
import { CAST, BLOCKS } from '../data.js';
import { attrOf, lookOf, castLook, kitOf, kitOK } from '../save.js';
import { clamp } from '../util.js';
export const LV = [0.18, 0.42, 0.66, 0.9];
const lvAttr = (lv, st = {}, boss) => { const b = 50 + lv * 36 + (boss ? 8 : 0), r = () => Math.random() * 8 - 4; return [b + (st.drive || 0) * 10 + (st.post || 0) * 8 + r(), b + (st.three || 0) * 13 + r(), b + (st.drive || 0) * 6 + (st.pass || 0) * 6 + r(), b + (st.steal || 0) * 10 + (st.block || 0) * 8 + r(), b + (st.block || 0) * 10 + (st.drive || 0) * 6 + r()].map(v => Math.round(clamp(v, 30, 97))); };
export function mine(E, size, seed = 0) { const d = E.save, L = lookOf(d), pool = CAST.slice(seed % 4, seed % 4 + 6); const P = [{ name: d.name, attr: attrOf(d), look: L, me: true }]; for (let i = 1; i < size; i++) { const q = pool[i * 2 % 6]; P.push({ name: q.name, attr: lvAttr(0.52), look: castLook(q, L.kit, L.pat, 'Dueck', i) }); } return { name: d.name.toUpperCase(), color: L.kit[0], players: P, lv: 0.55, style: {} }; }
const rgb = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const near = (a, b) => { const p = rgb(a), q = rgb(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 120; };
// same colours as you? they turn up in their away kit
export const away = (kit, mineC) => { if (!near(kit[0], mineC)) return kit; const o = [kit[1], kit[2], '#fff8ea', '#1a1420'].find(c => c && !near(c, mineC) && !near(c, kit[0])); return [o, kit[0], kit[2]]; };
export function crew(E, i, size, lv) { const B = BLOCKS[i], b = { ...B, kit: away(B.kit, lookOf(E.save).kit[0]) }, T = E.L(b.crew), P = [{ name: b.boss.name, attr: lvAttr(lv, b.style, true), look: castLook(b.boss, b.kit, b.pat, 'DC', 0) }]; for (let k = 1; k < size; k++) { const q = CAST[(i * 3 + k * 4) % CAST.length]; P.push({ name: q.name, attr: lvAttr(lv, b.style), look: castLook(q, b.kit, b.pat, 'DC', k) }); } return { name: T, color: b.kit[0], players: P, lv, style: b.style }; }
export const moodKeys = M => Object.keys(M);
