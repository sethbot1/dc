// The six cars. Lengths in metres, z runs from the tail (-) to the nose (+). Curves are [z, value].
// p: what the engineers built (power in kW, mass in kg, grip, steering lock in degrees); parts from the garage change these.
export const CARS = [
  { id: 'moka', name: 'Moka 86', by: ['The starter coupe. Light, honest, and never in a hurry to grip.', 'Il coupé per iniziare. Leggero, onesto, e di aderenza ne ha poca.'], price: 0, tag: ['Street coupe, 1985', 'Coupé stradale, 1985'], drive: 'RWD',
    p: { kw: 118, kg: 960, grip: 1.0, lock: 42, rev: 7800, idle: 900, boost: 0.35, cyl: 4, gears: [3.6, 2.2, 1.55, 1.18, 0.94], fin: 4.6 },
    nose: 2.06, tail: -2.0, zf: 1.24, zr: -1.18, R: 0.305, W: 0.815,
    top: [[-2, .86], [-1.75, .895], [-1.2, .9], [.55, .885], [.95, .85], [1.6, .77], [2.06, .7]], belt: [[-2, .82], [-1.6, .87], [0, .87], [.8, .835], [1.6, .745], [2.06, .665]], sill: [[-2, .3], [-1.6, .2], [1.5, .19], [2.06, .24]], plan: [[-2, .75], [-1.88, .795], [-1.2, .815], [1.2, .81], [1.9, .775], [2.06, .725]],
    g: { z0: .82, z1: .1, z2: -.72, z3: -1.62, h: 1.29, wb: .735, wt: .565, bow: .1 }, noseP: [[0, -.05], [.22, .0], [.42, .02], [.6, -.02], [1, -.05]], tailP: [[0, .06], [.3, 0], [.6, .0], [1, .05]], crease: .7, flare: .035, bulge: .1, face: 'boxy', doors: [.52, -.62], wing: 0 },
  { id: 'sfoglia', name: 'Sfoglia S2', by: ['Made for hairpins. Changes direction before you finish thinking it.', 'Nata per i tornanti. Cambia direzione prima che tu ci pensi.'], price: 9000, tag: ['Touge roadster', 'Roadster da passo'], drive: 'RWD',
    p: { kw: 172, kg: 1080, grip: 1.1, lock: 45, rev: 9000, idle: 950, boost: 0.25, cyl: 4, gears: [3.3, 2.15, 1.6, 1.25, 1.02, .85], fin: 4.4 },
    nose: 2.1, tail: -1.98, zf: 1.26, zr: -1.14, R: 0.325, W: 0.87,
    top: [[-1.98, .9], [-1.7, .94], [-1.1, .93], [.4, .9], [.75, .87], [1.5, .74], [2.1, .6]], belt: [[-1.98, .84], [-1.5, .9], [-.6, .845], [.3, .83], [1.2, .79], [1.7, .7], [2.1, .56]], sill: [[-1.98, .3], [-1.55, .19], [1.5, .17], [2.1, .2]], plan: [[-1.98, .7], [-1.8, .79], [-1.15, .87], [-.3, .835], [.5, .835], [1.25, .87], [1.85, .79], [2.1, .62]],
    g: { z0: .66, z1: .0, z2: -.5, z3: -1.32, h: 1.23, wb: .735, wt: .53, bow: .16 }, noseP: [[0, .02], [.2, .05], [.5, .0], [1, -.2]], tailP: [[0, .1], [.35, .0], [.75, -.02], [1, .06]], crease: .62, flare: .05, bulge: .2, face: 'sharp', doors: [.42, -.66], wing: 0 },
  { id: 'diavoletto', name: 'Diavoletto Integra', by: ['A rally hatch with its front driveshafts cut. Boxy arches, bad manners.', 'Una compatta da rally senza trazione davanti. Parafanghi larghi, pessime maniere.'], price: 22000, tag: ['Converted rally hatch', 'Compatta da rally convertita'], drive: 'AWD → RWD',
    p: { kw: 232, kg: 1190, grip: 1.16, lock: 46, rev: 7400, idle: 1000, boost: 0.85, cyl: 4, gears: [3.4, 2.2, 1.55, 1.18, .95], fin: 4.2 },
    nose: 1.94, tail: -1.9, zf: 1.2, zr: -1.24, R: 0.325, W: 0.86,
    top: [[-1.9, .93], [-1.7, .96], [-1.2, .95], [.7, .93], [1.0, .895], [1.5, .84], [1.94, .755]], belt: [[-1.9, .9], [-1.4, .92], [.6, .885], [1.3, .82], [1.94, .715]], sill: [[-1.9, .3], [-1.6, .21], [1.4, .19], [1.94, .2]], plan: [[-1.9, .77], [-1.78, .82], [-1.2, .86], [-.7, .815], [.7, .815], [1.2, .86], [1.75, .82], [1.94, .755]],
    g: { z0: .92, z1: .32, z2: -1.32, z3: -1.86, h: 1.4, wb: .755, wt: .605, bow: .1 }, noseP: [[0, -.02], [.25, .03], [.5, .02], [1, -.05]], tailP: [[0, .05], [.4, .0], [1, .02]], crease: .74, flare: .07, bulge: .12, face: 'quad', doors: [.56, -.44], wing: 0, hatch: 1 },
  { id: 'bisonte', name: 'Bisonte 427', by: ['Seven litres, no apologies. The rear tyres are a suggestion.', 'Sette litri, zero scuse. Le gomme dietro sono un consiglio.'], price: 38000, tag: ['V8 muscle', 'Muscle V8'], drive: 'RWD',
    p: { kw: 352, kg: 1520, grip: 1.14, lock: 47, rev: 6600, idle: 780, boost: 0, cyl: 8, gears: [2.9, 1.95, 1.42, 1.1, .85], fin: 3.7 },
    nose: 2.42, tail: -2.34, zf: 1.5, zr: -1.3, R: 0.35, W: 0.965,
    top: [[-2.34, 1.0], [-2.0, 1.02], [-1.5, 1.0], [.45, .96], [.85, .93], [1.7, .9], [2.42, .8]], belt: [[-2.34, .93], [-1.7, .98], [-.8, .95], [-.3, .9], [.7, .9], [1.6, .87], [2.42, .76]], sill: [[-2.34, .34], [-1.8, .23], [1.8, .2], [2.42, .22]], plan: [[-2.34, .86], [-2.15, .92], [-1.35, .965], [-.4, .91], [.6, .92], [1.5, .955], [2.2, .9], [2.42, .82]],
    g: { z0: .72, z1: -.08, z2: -.82, z3: -1.86, h: 1.35, wb: .81, wt: .605, bow: .14 }, noseP: [[0, -.08], [.25, .0], [.5, -.02], [.8, .04], [1, .05]], tailP: [[0, .1], [.35, .0], [.8, .0], [1, .04]], crease: .66, flare: .05, bulge: .13, face: 'muscle', doors: [.5, -.72], wing: 0, dome: 1 },
  { id: 'shogun', name: 'Shogun RZ', by: ['The turbo legend. Quiet until four thousand, then hold on.', 'La leggenda turbo. Tranquilla fino a quattromila giri, poi reggiti.'], price: 60000, tag: ['Widebody turbo', 'Turbo widebody'], drive: 'RWD',
    p: { kw: 410, kg: 1430, grip: 1.24, lock: 49, rev: 7800, idle: 880, boost: 1.0, cyl: 6, gears: [3.2, 2.05, 1.45, 1.1, .88, .72], fin: 3.9 },
    nose: 2.26, tail: -2.24, zf: 1.32, zr: -1.24, R: 0.345, W: 0.945,
    top: [[-2.24, .96], [-1.95, 1.0], [-1.4, .99], [.45, .92], [.85, .88], [1.6, .77], [2.26, .62]], belt: [[-2.24, .88], [-1.75, .94], [-1.1, .93], [-.3, .855], [.6, .845], [1.3, .82], [1.85, .7], [2.26, .565]], sill: [[-2.24, .32], [-1.75, .19], [1.6, .16], [2.26, .17]], plan: [[-2.24, .74], [-2.0, .86], [-1.25, .945], [-.45, .87], [.45, .88], [1.3, .935], [1.95, .85], [2.26, .68]],
    g: { z0: .78, z1: -.04, z2: -.62, z3: -1.8, h: 1.245, wb: .775, wt: .555, bow: .18 }, noseP: [[0, .02], [.2, .06], [.5, .0], [1, -.17]], tailP: [[0, .12], [.35, .0], [.7, -.03], [1, .05]], crease: .6, flare: .06, bulge: .2, face: 'round', doors: [.46, -.68], wing: 0 },
  { id: 'fulmine', name: 'Fulmine V10', by: ['Ten cylinders behind your head. Loud enough to wake the next valley.', 'Dieci cilindri dietro la testa. Sveglia anche la valle accanto.'], price: 110000, tag: ['Canyon missile', 'Missile da canyon'], drive: 'RWD',
    p: { kw: 485, kg: 1390, grip: 1.32, lock: 48, rev: 8900, idle: 1050, boost: 0, cyl: 10, gears: [3.1, 2.1, 1.55, 1.22, 1.0, .82], fin: 4.0 },
    nose: 2.3, tail: -2.16, zf: 1.42, zr: -1.2, R: 0.35, W: 0.985,
    top: [[-2.16, .95], [-1.9, .98], [-1.2, .97], [.7, .84], [1.05, .79], [1.6, .69], [2.3, .47]], belt: [[-2.16, .87], [-1.7, .92], [-1.1, .9], [-.3, .77], [.5, .74], [1.2, .755], [1.75, .66], [2.3, .42]], sill: [[-2.16, .3], [-1.75, .17], [1.7, .13], [2.3, .13]], plan: [[-2.16, .84], [-1.95, .93], [-1.2, .985], [-.45, .915], [.4, .89], [1.4, .96], [2.0, .87], [2.3, .7]],
    g: { z0: 1.22, z1: .14, z2: -.42, z3: -1.86, h: 1.145, wb: .765, wt: .52, bow: .24 }, noseP: [[0, .08], [.25, .08], [.6, -.02], [1, -.16]], tailP: [[0, .22], [.35, .06], [.7, -.03], [1, .0]], crease: .52, flare: .04, bulge: .24, face: 'wedge', doors: [.72, -.4], wing: 0, mid: 1 },
];
export const PAINTS = [['Rosso', '#c4161c'], ['Arancio', '#f0560e'], ['Oro', '#d89a10'], ['Limone', '#f0d318'], ['Basilico', '#167a45'], ['Menta', '#4fd6b0'], ['Azzurro', '#2f8fe8'], ['Notte', '#16245e'], ['Viola', '#6a2ac8'], ['Magenta', '#d81e78'], ['Crema', '#efe6d2'], ['Argento', '#a9b2bd'], ['Grafite', '#33373e'], ['Nero', '#0a0a0d']];
export const FINISH = [['Gloss', 'Lucida'], ['Metallic', 'Metallizzata'], ['Matte', 'Opaca'], ['Pearlescent', 'Perlata']];
export const LIVERY = [['None', 'Nessuna'], ['Twin stripes', 'Doppia striscia'], ['Side slash', 'Taglio laterale'], ['Tricolore', 'Tricolore'], ['Works team', 'Squadra corse'], ['Lightning', 'Fulmine'], ['Checkers', 'Scacchi'], ['Two-tone', 'Bicolore']];
export const RIMS = [['Factory', 'Di serie'], ['Mesh', 'A rete'], ['Six star', 'Sei razze'], ['Turbofan', 'Turbofan'], ['Split ten', 'Dieci razze'], ['Deep dish', 'Canale largo']];
export const RIMC = [['Silver', '#c6ccd4'], ['Bronze', '#a06a30'], ['Gold', '#d9a63a'], ['White', '#eeeeea'], ['Black', '#17181b'], ['Red', '#c4161c'], ['Neon green', '#58e04a']];
// these came with a spoiler of their own, so they never get a second one on top
export const HAS_WING = ['sfoglia', 'bisonte', 'shogun', 'fulmine'];
export const WINGS = [['Factory', 'Di serie'], ['Ducktail', 'Codino'], ['GT wing', 'Ala GT'], ['Swan neck', 'Collo di cigno']];
export const GLOWS = [['Off', null], ['Rosso', '#ff1e2a'], ['Amber', '#ff8a1e'], ['Lime', '#7dff3a'], ['Ice', '#38d8ff'], ['Blue', '#3a5cff'], ['Violet', '#a63aff'], ['Pink', '#ff3aa8']];
export const FLAMES = [['Orange', '#ff8a2a'], ['Blue', '#4a90ff'], ['Violet', '#b45aff'], ['Green', '#5aff7a']];
export const SMOKES = [['White', '#e8eaf0'], ['Rosso', '#e05a5a'], ['Oro', '#e8b84a'], ['Menta', '#6fe0b8'], ['Azzurro', '#6aa8f0'], ['Viola', '#a87af0'], ['Pink', '#f07ab8'], ['Black', '#3a3a42']];
// what the garage sells: every level really changes the numbers the physics uses (see tune())
export const PARTS = [
  { k: 'eng', n: ['Engine and turbo', 'Motore e turbo'], d: ['Power, boost and top speed', 'Potenza, turbo e velocità massima'], c: [1500, 4200, 9500, 19000] },
  { k: 'tyr', n: ['Tyres', 'Gomme'], d: ['More side grip, less slide', 'Più tenuta, meno scivolate'], c: [900, 2600, 6000, 12000] },
  { k: 'sus', n: ['Suspension and angle kit', 'Assetto e kit angolo'], d: ['Steering lock and quicker switches', 'Più sterzo e cambi di lato più rapidi'], c: [1100, 3000, 7000, 14000] },
  { k: 'box', n: ['Gearbox', 'Cambio'], d: ['Closer ratios, faster shifts', 'Rapporti corti, cambiate veloci'], c: [1000, 2800, 6500, 12500] },
  { k: 'nos', n: ['Nitrous', 'Protossido'], d: ['A bottle, then a bigger one', 'Una bombola, poi una più grande'], c: [1200, 3200, 7500, 15000] },
  { k: 'kgs', n: ['Weight reduction', 'Alleggerimento'], d: ['Bare metal and carbon', 'Lamiera nuda e carbonio'], c: [800, 2400, 5800, 11500] },
];
export function tune(car, up = {}) {
  const p = car.p, L = k => up[k] || 0, e = L('eng');
  return { kw: p.kw * (1 + 0.15 * e), boost: p.boost + 0.12 * e, spool: 1 + 0.22 * e, rev: p.rev + 120 * e, idle: p.idle, cyl: p.cyl, kg: p.kg * (1 - 0.045 * L('kgs')), grip: p.grip * (1 + 0.05 * L('tyr')), smoke: 1 - 0.09 * L('tyr'), lock: p.lock + 3.2 * L('sus'), roll: 1 - 0.13 * L('sus'), agile: 1 + 0.09 * L('sus'), gears: p.gears.map(g => g * (1 + 0.012 * L('box'))), fin: p.fin * (1 - 0.018 * e), shift: 0.26 - 0.045 * L('box'), nos: L('nos') };
}
export const bars = t => ({ power: Math.min(1, t.kw / 780), angle: Math.min(1, (t.lock - 34) / 30), grip: Math.min(1, (t.grip - 0.75) / 0.9), response: Math.min(1, (t.agile * 0.5 + (0.34 - t.shift) * 2 + t.spool * 0.1) / 1.2), weight: Math.min(1, (1800 - t.kg) / 1100) });
export const LOOK0 = { paint: 0, fin: 0, liv: 0, livc: 10, wide: 0, wing: 0, rim: 0, rimc: 0, ride: 4, camb: 3, glow: 0, flame: 0, smoke: 0 };
export const LOOKN = { paint: PAINTS.length, fin: 4, liv: LIVERY.length, livc: PAINTS.length, wide: 2, wing: 4, rim: 6, rimc: RIMC.length, ride: 9, camb: 9, glow: GLOWS.length, flame: 4, smoke: 8 };
