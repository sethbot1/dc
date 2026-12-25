// OPEN GYM: a free hoop, and three drills that teach the timing everything else depends on.
import { MOODS } from '../data.js';
import { panel, go, esc } from '../ui/nav.js';
import { mine } from './common.js';
import { CAST } from '../data.js';
import { castLook } from '../save.js';
import { hyp } from '../util.js';
const D = {
  free: { n: ['Shootaround', 'Tiro libero'], d: ['Just you, the ball and the chain net. Try every move.', 'Solo tu, la palla e la rete di ferro. Prova ogni mossa.'] },
  shot: { n: ['Green light', 'Luce verde'], d: ['Hold shoot, let go when the bar reaches green. Ten shots.', 'Tieni premuto tiro e lascia quando la barra è sul verde. Dieci tiri.'], of: 10 },
  cross: { n: ['Break ankles', 'Rompi caviglie'], d: ['Get close, then cross over the way the defender is not going. Three falls.', 'Vai vicino, poi incrocia dal lato opposto al difensore. Tre cadute.'], of: 3 },
  slam: { n: ['Above the rim', 'Sopra il ferro'], d: ['Sprint in and hold shoot for three dunks, then time three blocks.', 'Scatta e tieni premuto tiro per tre schiacciate, poi stoppa tre tiri.'], of: 6 },
};
export function open(E, el) { const L = E.L, p = panel(L(['Open gym', 'Palestra']), L(['No clock, no score. New here? Do the three drills in order.', 'Niente tempo, niente punti. Prima volta? Fai i tre esercizi in ordine.'])); E.dress(null); E.view = 'menu'; for (const k in D) { const b = document.createElement('button'), o = D[k], best = E.save.gym[k]; b.className = 'hp-row'; b.dataset.f = ''; b.innerHTML = `<label><span class="an" style="font-size:24px;font-weight:400">${esc(L(o.n))}</span><br><span style="font-weight:500;font-size:13.5px">${esc(L(o.d))}</span></label>${o.of ? `<b class="an" style="font-size:22px;padding-right:12px;color:${best >= o.of ? '#4af08a' : '#ffd27a'}">${best}/${o.of}</b>` : ''}`; b._go = () => start(E, k); p.append(b); } el.append(p); E.nav.bind(p, 0); return { back: () => E.open('menu') }; }
const SP = [[0, 5.2], [3.4, 3.6], [-3.4, 3.6], [0, 7.1], [4.9, 5], [-4.9, 5], [6.9, 0.6], [-6.9, 0.6], [2.6, 6.8], [0, 8.2]];
export function start(E, k) {
  const L = E.L, o = D[k]; let n = 0, shots = 0, phase = 0, done = false; const A = mine(E, 1), q = CAST[k === 'slam' ? 7 : 1], foe = { name: 'Coach', color: '#1d7a4b', lv: 0.3, style: {}, players: k === 'free' || k === 'shot' ? [] : [{ name: 'Coach', attr: k === 'cross' ? [50, 50, 50, 46, 60] : [60, 60, 60, 40, 55], look: castLook(q, ['#1d7a4b', '#fff8ea', '#fff8ea'], 'plain', 'Coach', 1) }] }; const hud = x => E.hud.goal({ t: L(o.n), p: x || L(o.d), n: o.of ? `${n} / ${o.of}` : null });
  const back = m => { const p = m.team(0)[0]; m.b.shot = null; if (k === 'shot') { const s = SP[Math.min(9, shots)]; p.place(s[0], s[1]); } else if (p.st && p.st.k !== 'cele') { /* finish landing first */ } if (k === 'cross' || k === 'slam') { m.check(k === 'slam' && phase ? 1 : 0); return; } p.st = null; m.give(p); m.cleared = true; m.flow = 'live'; m.ft = 0; };
  const finish = m => { if (done) return; done = true; const first = E.save.gym[k] < o.of && n >= o.of; E.save.gym[k] = Math.max(E.save.gym[k], n); E.audio.play('win'); const pay = first ? E.host.pay(500) : 0; E.store(); setTimeout(() => { if (E.match === m) E.results(m, { drill: L(o.n), n, of: o.of, pay }); }, 1000); };
  E.play({ mode: 'gym', mood: 'notte', teams: () => [A, foe], to: 99, clock: 0, lv: 0.3, pts: [1, 2], easy: k === 'cross' ? 2.1 : 1, checkT: 0.5, diffW: k === 'free' ? 1.2 : 1.45, block: k === 'slam', gym: back, again: () => start(E, k), begin: m => { hud(); m.ready = 1; back(m); }, on: (ev, d, m) => {
    if (ev === 'miss' || ev === 'block') setTimeout(() => { if (E.match === m && m.b.state !== 'held' && m.flow === 'live' && !done) { m.flow = 'dead'; m.ft = 0; m.deadT = 0.1; } }, k === 'free' ? 2600 : 900); if (k === 'shot' && ev === 'release') { shots++; if (d.J.green) n++; hud(L([`${10 - shots} shots left`, `${10 - shots} tiri rimasti`])); if (shots >= 10) finish(m); }
    if (k === 'cross') { if (ev === 'ankle') { n = Math.min(3, n + 1); hud(); if (n >= 3) finish(m); } if (ev === 'turn') setTimeout(() => E.match === m && !done && m.check(0), 500); }
    if (k === 'slam') { if (!phase && ev === 'score' && d.s.kind === 'dunk') { n++; hud(); if (n >= 3) { phase = 1; hud(L(['Now defend. Jump just as the coach shoots.', 'Ora difendi. Salta quando il coach tira.'])); } } if (phase && ev === 'block' && d.team === 0) { n = Math.min(6, n + 1); hud(L(['Jump just as the coach shoots.', 'Salta quando il coach tira.'])); if (n >= 6) finish(m); } if (ev === 'turn' && d.team !== (phase ? 1 : 0)) setTimeout(() => E.match === m && !done && m.check(phase ? 1 : 0), 700); }
  } });
}
