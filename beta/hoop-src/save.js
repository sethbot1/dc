// The save: filled in and tidied every time it is read, so an old or broken one can never stop the game.
import { clamp } from './util.js';
import { SKINS, HAIRC, HAIRS, PATTERNS } from './engine/body.js';
import { BLOCKS, BUILDS, KITS, SHOES, CAST, MOODS } from './data.js';
export const LOOK_N = { skin: SKINS.length, hair: HAIRS.length, hairc: HAIRC.length, kit: KITS.length + BLOCKS.length, vest: 4, pat: PATTERNS.length, shoe: SHOES.length, sock: 3, sleeve: 4, bands: 4, chain: 2, headband: 2, tights: 4, beard: 3, paint: 2 };
const LOOK_D = { skin: 2, hair: 0, hairc: 4, kit: 0, num: 7, vest: 0, pat: 3, shoe: 1, sock: 1, sleeve: 1, bands: 2, chain: 1, headband: 0, tights: 0, beard: 0, paint: 0 };
const SET_D = { music: 6, sfx: 8, crowd: 7, mute: 0, meter: 0, cam: 0, diff: 1, preset: 2, bloom: 2, wet: 2, people: 2, ink: 2, auto: 1 };
const SET_M = { music: 10, sfx: 10, crowd: 10, mute: 1, meter: 2, cam: 2, diff: 3, preset: 3, bloom: 2, wet: 2, people: 2, ink: 4, auto: 1 };
const int = (v, d, m) => { v = Math.floor(+v); return isFinite(v) && v >= 0 && v <= m ? v : d; }, obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export function tidy(d) {
  d.look = obj(d.look); for (const k in LOOK_D) d.look[k] = int(d.look[k], LOOK_D[k], (k === 'num' ? 99 : LOOK_N[k] - 1)); d.name = typeof d.name === 'string' && d.name.trim() ? d.name.trim().slice(0, 11) : 'Dueck'; d.build = int(d.build, 0, BUILDS.length - 1); d.lit = [...new Set((Array.isArray(d.lit) ? d.lit : []).filter(i => Number.isInteger(i) && i >= 0 && i < BLOCKS.length))]; let n = 0; while (d.lit.includes(n)) n++; d.lit = d.lit.filter(i => i < n);
  d.pts = Array.from({ length: 5 }, (_, i) => int(d.pts?.[i], 0, 60)); if (d.pts.reduce((a, b) => a + b, 0) > d.lit.length * 6) d.pts = [0, 0, 0, 0, 0]; d.set = obj(d.set); for (const k in SET_D) d.set[k] = int(d.set[k], SET_D[k], SET_M[k]); d.pu = obj(d.pu); const u = d.pu; u.size = int(u.size, 1, 2); u.to = int(u.to, 0, 1); u.pts = int(u.pts, 0, 1); u.mood = int(u.mood, 0, Object.keys(MOODS).length - 1); u.crew = int(u.crew, 0, BLOCKS.length); d.st = obj(d.st); for (const k of ['w', 'l', 'pts', 'grn', 'ank', 'dnk', 'games', 'best']) d.st[k] = int(d.st[k], 0, 1e9); d.gym = obj(d.gym); for (const k of ['shot', 'cross', 'slam']) d.gym[k] = int(d.gym[k], 0, 99); return d;
}
export const freePts = d => d.lit.length * 6 - d.pts.reduce((a, b) => a + b, 0);
export const attrOf = d => BUILDS[d.build].a.map((v, i) => Math.min(99, v + d.pts[i]));
export const kitOf = i => (i < KITS.length ? KITS[i] : BLOCKS[i - KITS.length].kit);
export const kitOK = (d, i) => i < KITS.length || d.lit.includes(i - KITS.length);
export function lookOf(d) { const l = d.look, m = [1, 1, 0.97, 0.97, 1.06, 1.18][d.build], h = [1, 1.01, 1, 0.98, 1.02, 1.06][d.build]; return { ...l, skin: SKINS[l.skin], hair: HAIRS[l.hair], hairc: HAIRC[l.hairc], kit: kitOf(kitOK(d, l.kit) ? l.kit : 0), pat: PATTERNS[l.pat], shoe: SHOES[l.shoe], team: 'Dueck', name: d.name, mass: m, h }; }
export function castLook(q, kit, pat, team, i) { const n = CAST.indexOf(q); return { sleeve: 0, bands: 0, chain: 0, sock: 1, vest: (i || 0) % 4, ...q, skin: SKINS[q.skin], hairc: HAIRC[q.hairc], hair: q.hair, kit, pat, shoe: SHOES[(Math.max(0, n) + (i || 0) * 3) % SHOES.length], team, name: q.name }; }
