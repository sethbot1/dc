// Turns what the server says about two teams into players the engine can draw, dressed in the two side colours.
import { MOODS, CAST } from '../data.js';
import { SKINS, HAIRC, HAIRS, PATTERNS } from '../engine/body.js';
import { SHOES } from '../data.js';
import { castLook } from '../save.js';
export const KIT2 = [['#c9252b', '#fff8ea', '#fff8ea'], ['#2f7dff', '#ffe04a', '#fff8ea']], SIDE = [['Reds', 'Rossi'], ['Blues', 'Azzurri']];
export const RULES = [['Normal', 'Normali'], ['Big heads', 'Testoni'], ['Turbo', 'Turbo']];
export const SAYS = [['Nice!', 'Bella!'], ["Let's go!", 'Andiamo!'], ['Good game', 'Bella partita'], ['Pass it!', 'Passala!'], ['Ready?', 'Pronti?'], ['Rematch?', 'Rivincita?'], ['Oof…', 'Ahia…'], ['Ciao!', 'Ciao!'], ["I'm open!", 'Sono libero!']];
const MK = Object.keys(MOODS); export const moodKey = i => MK[((i | 0) % MK.length + MK.length) % MK.length];
const at = (a, i) => a[(i | 0) % a.length] ?? a[0];
export function netLook(E, q, side, i) {
  const nm = E.L(SIDE[side]);
  if (q.cast != null) return castLook(CAST[q.cast % CAST.length], KIT2[side], 'plain', nm, i);
  const l = q.look || {}, b = q.build | 0; return { ...l, skin: at(SKINS, l.skin), hair: at(HAIRS, l.hair), hairc: at(HAIRC, l.hairc), kit: KIT2[side], pat: at(PATTERNS, l.pat), shoe: at(SHOES, l.shoe), team: nm, name: q.name, mass: [1, 1, 0.97, 0.97, 1.06, 1.18][b] || 1, h: [1, 1.01, 1, 0.98, 1.02, 1.06][b] || 1 };
}
export const netTeams = (E, T, rule) => T.map((t, s) => ({ name: E.L(SIDE[s]).toUpperCase(), color: t.color, lv: 0.5, style: {}, players: t.players.map((q, i) => ({ id: q.id, name: q.name, attr: q.attr, human: !!q.human, elo: q.elo, look: { ...netLook(E, q, s, i), big: rule === 1 } })) }));
export const RANKS = [[0, ['Concrete', 'Cemento'], '#9a8fb0'], [900, ['Street', 'Strada'], '#d08a4a'], [1050, ['Block', 'Quartiere'], '#c8d4e4'], [1200, ['City', 'Città'], '#ffc83a'], [1350, ['Star', 'Stella'], '#4af0c8'], [1550, ['Legend', 'Leggenda'], '#ff5a7a']];
export const rank = e => RANKS.filter(r => e >= r[0]).pop();
