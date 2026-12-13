// The show timeline. Everyone computes the same position in it from the shared clock, so everyone sees the same moment.
// Two modes:
//  - song (the live game): the real track in world/audio/, with a beat grid, energy envelopes and big hits measured
//    from the audio (world/audio/show.json).
//  - synth (only if show.json can't load): a fixed 140 BPM grid, music synthesised in music.js.

let DATA = null;
{
  try {
    const r = await fetch(new URL('./audio/show.json', import.meta.url).href, { cache: 'no-cache' });
    if (r.ok) DATA = await r.json();
  } catch (e) { DATA = null; }
}
export const SONG = !!DATA;

// ---------- section plans ----------
// id family drives the generic behaviour (startsWith 'drop' / 'build', 'verse', 'bridge', 'intro', 'outro');
// theme / storm / clones / moves / fx drive the scenes.
const M_INTRO = ['idle', 'idle', 'bounce', 'tpose'], M_BUILD = ['bounce', 'hype', 'hype', 'stomp'];
const M_DROP = ['tpose', 'rage', 'stomp', 'rage', 'floss', 'spin', 'rage', 'stomp'];
const M_VERSE = ['bounce', 'floss', 'sprinkler', 'bounce', 'wave', 'sprinkler', 'hype', 'floss'];
const M_BRIDGE = ['float', 'float', 'wave', 'float'], M_OUTRO = ['bounce', 'wave', 'idle', 'bow'];

const SYNTH_SECTIONS = [
  { id: 'intro',  bars: 8,  power: 0.25, label: 'INTRO',      theme: 'neon',  storm: 0,   clones: 0, moves: M_INTRO },
  { id: 'build1', bars: 8,  power: 0.6,  label: 'BUILD',      theme: 'neon',  storm: 0,   clones: 0, moves: M_BUILD },
  { id: 'drop1',  bars: 16, power: 1.0,  label: 'DROP',       theme: 'neon',  storm: 0,   clones: 1, moves: M_DROP },
  { id: 'verse',  bars: 16, power: 0.6,  label: 'VERSE',      theme: 'water', storm: 0,   clones: 0, moves: M_VERSE },
  { id: 'build2', bars: 8,  power: 0.7,  label: 'BUILD',      theme: 'water', storm: 0.3, clones: 0, moves: ['hype', 'stomp', 'hype', 'stomp'] },
  { id: 'drop2',  bars: 16, power: 1.0,  label: 'DROP',       theme: 'neon',  storm: 1,   clones: 0, moves: ['rage', 'spin', 'rage', 'stomp', 'tpose', 'floss', 'rage', 'stomp'] },
  { id: 'bridge', bars: 8,  power: 0.4,  label: 'BRIDGE',     theme: 'space', storm: 0,   clones: 0, moves: M_BRIDGE },
  { id: 'drop3',  bars: 16, power: 1.0,  label: 'FINAL DROP', theme: 'neon',  storm: 1,   clones: 1, moves: ['tpose', 'rage', 'spin', 'rage', 'stomp', 'rage', 'floss', 'stomp'] },
  { id: 'outro',  bars: 8,  power: 0.3,  label: 'OUTRO',      theme: 'space', storm: 0,   clones: 0, moves: M_OUTRO },
];

// Song mode: hand-placed on the measured structure (novelty peaks + energy), snapped to the beat grid below.
// fx tags: warp (hyperspace tunnel), meteors, lasers (eye lasers from the giant), halo, finale, fireworks
const SONG_SECTIONS = [
  { at: 0,   id: 'intro',  power: 0.3,  label: 'LANDING',            theme: 'neon',  storm: 0,   clones: 0, moves: M_INTRO, fx: ['halo'] },
  { at: 12,  id: 'build1', power: 0.6,  label: 'POWER UP',           theme: 'neon',  storm: 0,   clones: 0, moves: M_BUILD, fx: ['halo'] },
  { at: 20,  id: 'drop1',  power: 1.0,  label: 'TOUCHDOWN',          theme: 'neon',  storm: 0,   clones: 0, moves: M_DROP, fx: ['halo', 'fireworks'] },
  { at: 37,  id: 'verse',  power: 0.5,  label: 'AFTERSHOCK',         theme: 'neon',  storm: 0,   clones: 0, moves: M_VERSE, fx: [] },
  { at: 56,  id: 'build2', power: 0.7,  label: 'STORM WARNING',      theme: 'neon',  storm: 0.45, clones: 0, moves: M_BUILD, fx: [] },
  { at: 70,  id: 'build3', power: 0.75, label: 'THE CHARGE',         theme: 'neon',  storm: 0.7, clones: 0, moves: ['hype', 'stomp', 'hype', 'stomp'], fx: ['halo'] },
  { at: 76,  id: 'drop2',  power: 1.0,  label: 'LIGHTNING',          theme: 'neon',  storm: 1,   clones: 0, moves: ['rage', 'spin', 'rage', 'stomp', 'tpose', 'floss', 'rage', 'stomp'], fx: ['lasers', 'impact'] },
  { at: 128, id: 'bridge', power: 0.35, label: 'EYE OF THE STORM',   theme: 'neon',  storm: 0.25, clones: 0, moves: M_BRIDGE, fx: ['halo'] },
  { at: 138, id: 'drop3',  power: 1.0,  label: 'FIRE GIANTS',        theme: 'neon',  storm: 0.35, clones: 1, moves: M_DROP, fx: ['fireworks'] },
  { at: 178, id: 'verse',  power: 0.55, label: 'AFTERGLOW',          theme: 'neon',  storm: 0,   clones: 0.6, moves: M_VERSE, fx: ['halo'] },
  { at: 198, id: 'drop4',  power: 1.0,  label: 'LASER STORM',        theme: 'neon',  storm: 0,   clones: 0, moves: ['rage', 'spin', 'rage', 'stomp', 'tpose', 'floss', 'rage', 'stomp'], fx: ['lasers', 'fireworks', 'inferno'] },
  { at: 257, id: 'build6', power: 0.8,  label: 'INCOMING',           theme: 'neon',  storm: 0.3, clones: 0, moves: ['hype'], fx: [] },
  { at: 261, id: 'drop5',  power: 1.0,  label: 'METEOR RAIN',        theme: 'neon',  storm: 0.6, clones: 0, moves: ['stomp', 'rage', 'stomp', 'spin', 'rage', 'stomp'], fx: ['meteors', 'impact'] },
  { at: 282, id: 'verse',  power: 0.55, label: 'NIGHT DRIVE',        theme: 'neon',  storm: 0,   clones: 0, moves: ['bounce', 'wave', 'sprinkler', 'bounce'], fx: ['halo'] },
  { at: 320, id: 'verse',  power: 0.55, label: 'SINKING',            theme: 'water', storm: 0,   clones: 0, moves: ['float', 'wave', 'sprinkler', 'float'], fx: [] },
  { at: 336, id: 'drop6',  power: 1.0,  label: 'THE DEEP',           theme: 'water', storm: 0,   clones: 0, moves: ['rage', 'float', 'spin', 'rage', 'floss', 'float'], fx: ['halo', 'lasers'] },
  { at: 376, id: 'drop9',  power: 1.0,  label: 'RISE OF THE CLONES', theme: 'neon',  storm: 0.5, clones: 1, moves: ['tpose', 'rage', 'spin', 'rage', 'stomp', 'stomp'], fx: ['fireworks', 'lasers'] },
  { at: 388, id: 'bridge', power: 0.45, label: 'LIFTOFF',            theme: 'space', storm: 0,   clones: 0, moves: M_BRIDGE, fx: ['warp'] },
  { at: 398, id: 'build5', power: 0.75, label: 'WARP SPEED',         theme: 'space', storm: 0,   clones: 0, moves: ['float', 'hype', 'float', 'stomp'], fx: ['warp', 'halo'] },
  { at: 430, id: 'drop7',  power: 1.0,  label: 'GALAXY BRAIN',       theme: 'space', storm: 0,   clones: 0, moves: ['spin', 'rage', 'float', 'rage', 'floss', 'spin', 'stomp'], fx: ['warp', 'lasers', 'fireworks', 'halo'] },
  { at: 488, id: 'bridge', power: 0.35, label: 'ZERO G',             theme: 'space', storm: 0,   clones: 0, moves: ['float', 'float', 'wave', 'float'], fx: ['halo'] },
  { at: 512, id: 'drop8',  power: 1.0,  label: 'FINAL FORM',         theme: 'neon',  storm: 0.6,   clones: 1, moves: ['tpose', 'rage', 'spin', 'rage', 'stomp', 'rage', 'floss', 'stomp'], fx: ['lasers', 'fireworks', 'meteors', 'finale', 'halo'] },
  { at: 531, id: 'outro',  power: 0.3,  label: 'SEE YOU OUT THERE',  theme: 'space', storm: 0,   clones: 0, moves: M_OUTRO, fx: ['fireworks'] },
];

// ---------- grid ----------
export let BPM, BEAT, BAR, STEP, SHOW_LEN, TOTAL_BARS;
export let SECTIONS;
let BEATS = null, NB = 0, BT0 = 0, BT1 = 0;     // song mode: beat times, first/last interval for extrapolation
let ENV = null;

function lowerBound(arr, x) { let lo = 0, hi = arr.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= x) lo = m; else hi = m - 1; } return lo; }

if (SONG) {
  BEATS = Float64Array.from(DATA.beats); NB = BEATS.length;
  BT0 = BEATS[1] - BEATS[0]; BT1 = BEATS[NB - 1] - BEATS[NB - 2];
  const iv = []; for (let i = 1; i < NB; i++) iv.push(BEATS[i] - BEATS[i - 1]); iv.sort((a, b) => a - b);
  BEAT = iv[iv.length >> 1]; BPM = 60 / BEAT; BAR = BEAT * 4; STEP = BEAT / 4;
  SHOW_LEN = DATA.dur || (DATA.E.length / 20);
  ENV = { E: DATA.E, B: DATA.B, H: DATA.H, fr: 20, hits: DATA.hits || [] };
  SECTIONS = SONG_SECTIONS.map(s => ({ ...s }));
  for (let i = 0; i < SECTIONS.length; i++) {
    const s = SECTIONS[i];
    s.beat0 = i === 0 ? 0 : Math.round(beatsAt(s.at));   // snap to the nearest beat
    s.t0 = i === 0 ? 0 : beatTime(s.beat0);
  }
  for (let i = 0; i < SECTIONS.length; i++) {
    const s = SECTIONS[i], n = SECTIONS[i + 1];
    s.t1 = n ? n.t0 : SHOW_LEN; s.beat1 = n ? n.beat0 : beatsAt(SHOW_LEN);
    s.bars = Math.max(1, Math.round((s.beat1 - s.beat0) / 4)); s.start = s.beat0 / 4;
    // local tempo decides double-time dancing in the half-time stretches
    const bpm = 60 * (s.beat1 - s.beat0) / Math.max(1e-3, s.t1 - s.t0);
    s.bpm = bpm; s.mult = bpm < 95 ? 2 : 1;
  }
  TOTAL_BARS = Math.round(beatsAt(SHOW_LEN) / 4);
} else {
  BPM = 140; BEAT = 60 / BPM; BAR = BEAT * 4; STEP = BEAT / 4;
  SECTIONS = SYNTH_SECTIONS.map(s => ({ ...s, fx: [], mult: 1 }));
  let acc = 0;
  for (const s of SECTIONS) { s.start = acc; s.beat0 = acc * 4; acc += s.bars; s.beat1 = acc * 4; s.t0 = s.beat0 * BEAT; s.t1 = s.beat1 * BEAT; }
  TOTAL_BARS = acc; SHOW_LEN = TOTAL_BARS * BAR;
}

// fractional beat count at show time c (inside one cycle)
export function beatsAt(c) {
  if (!BEATS) return c / BEAT;
  if (c <= BEATS[0]) return (c - BEATS[0]) / BT0;
  if (c >= BEATS[NB - 1]) return NB - 1 + (c - BEATS[NB - 1]) / BT1;
  const i = lowerBound(BEATS, c);
  return i + (c - BEATS[i]) / (BEATS[i + 1] - BEATS[i]);
}
// show time (inside one cycle) of fractional beat n
export function beatTime(n) {
  if (!BEATS) return n * BEAT;
  if (n <= 0) return BEATS[0] + n * BT0;
  if (n >= NB - 1) return BEATS[NB - 1] + (n - NB + 1) * BT1;
  const i = Math.floor(n); return BEATS[i] + (n - i) * (BEATS[i + 1] - BEATS[i]);
}
function envAt(arr, c) {
  const x = c * ENV.fr, i = Math.floor(x); if (i < 0) return arr[0]; if (i >= arr.length - 1) return arr[arr.length - 1] || 0;
  return arr[i] + (arr[i + 1] - arr[i]) * (x - i);
}
// big measured hits (bass transients) between show times a and b (inside one cycle)
// how open the singer's mouth is at show time c (0..1), from the measured vocal track
export function mouthAt(c) {
  if (!DATA || !DATA.mouth) return 0;
  const M = DATA.mouth.M, x = (((c % SHOW_LEN) + SHOW_LEN) % SHOW_LEN) * DATA.mouth.fr, i = Math.floor(x);
  if (i < 0 || i >= M.length - 1) return 0;
  return (M[i] + (M[i + 1] - M[i]) * (x - i)) / 99;
}
export function hitsBetween(a, b) {
  if (!ENV) return 0; let n = 0; for (const h of ENV.hits) if (h > a && h <= b) n++; return n;
}

let lastSi = 0;
export function locate(t) {
  const c = ((t % SHOW_LEN) + SHOW_LEN) % SHOW_LEN;
  const beats = beatsAt(c), beat = Math.floor(beats), bar = Math.floor(beats / 4);
  let si = lastSi;
  if (!(SECTIONS[si].t0 <= c && c < SECTIONS[si].t1)) { si = SECTIONS.length - 1; while (si > 0 && SECTIONS[si].t0 > c) si--; lastSi = si; }
  const sec = SECTIONS[si];
  const secBeats = beats - sec.beat0;
  let e = 0.5, bass = 0.5, hi = 0.3;
  if (ENV) { e = envAt(ENV.E, c); bass = envAt(ENV.B, c); hi = envAt(ENV.H, c); }
  // power: the section's intent, pushed around by how loud the track actually is right now
  const power = ENV ? Math.min(1.15, Math.max(0.08, sec.power * (0.45 + 0.85 * e))) : sec.power;
  return {
    t: c, cycle: Math.floor(t / SHOW_LEN), bar, barPhase: beats / 4 - bar, secBar: Math.floor(secBeats / 4),
    beats, beat, b: beats - beat, si, sec, secT: (c - sec.t0) / Math.max(1e-3, sec.t1 - sec.t0), power,
    e, bass, hi, mult: sec.mult || 1, song: SONG,
  };
}

export const fract = x => x - Math.floor(x);
export const hash = n => fract(Math.sin(n * 127.1 + 311.7) * 43758.5453);
export const smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
