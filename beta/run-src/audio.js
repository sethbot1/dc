// Sound effects and a little tarantella (mandolin and accordion), all made with the Web Audio API.
export function createAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  const ac = new AC(), master = ac.createGain(); master.gain.value = 0.7; master.connect(ac.destination);
  const comp = ac.createDynamicsCompressor(); comp.connect(master);
  const sfx = ac.createGain(); sfx.connect(comp); const mus = ac.createGain(); mus.gain.value = 0.32; mus.connect(comp);
  const nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function tone(f, dur, type = 'sine', vol = 0.2, slide = 0, when = 0, bus = sfx) {
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, f0, f1, vol = 0.2, type = 'bandpass') {
    const t = ac.currentTime, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; fl.type = type; fl.Q.value = 1.2;
    fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(sfx); s.start(t); s.stop(t + dur + 0.05);
  }
  // ---- the tune: a tarantella in A minor, 16 bars of 6/8, mandolin over an accordion oom-pa-pa ----
  // each note is [midi, length in eighths]; 0 is a rest
  const MEL = [
    [76, 1], [81, 1], [81, 1], [81, 2], [79, 1], [77, 1], [76, 1], [74, 1], [76, 3],
    [74, 1], [77, 1], [77, 1], [77, 2], [76, 1], [74, 1], [72, 1], [71, 1], [72, 3],
    [71, 1], [74, 1], [74, 1], [74, 2], [72, 1], [71, 1], [69, 1], [68, 1], [71, 3],
    [72, 1], [71, 1], [69, 1], [71, 1], [72, 1], [74, 1], [76, 3], [69, 3],
    [69, 1], [72, 1], [76, 1], [81, 2], [80, 1], [81, 1], [83, 1], [84, 1], [83, 3],
    [77, 1], [81, 1], [77, 1], [74, 2], [77, 1], [76, 1], [72, 1], [69, 1], [72, 3],
    [71, 1], [68, 1], [64, 1], [68, 2], [71, 1], [72, 1], [76, 1], [72, 1], [69, 3],
    [71, 1], [72, 1], [74, 1], [76, 1], [74, 1], [71, 1], [69, 3], [0, 3]];
  const CH = ['Am', 'Am', 'Dm', 'Am', 'E', 'E', 'Am', 'Am', 'Am', 'Am', 'Dm', 'Am', 'E', 'Am', 'E', 'Am'];
  const CHORD = { Am: [45, 57, 60, 64], Dm: [50, 57, 62, 65], E: [40, 56, 59, 64] };
  const SCALE = [9, 11, 0, 2, 4, 5, 8];   // A harmonic minor
  const third = m => { if (!m) return 0; const pc = m % 12, i = SCALE.indexOf(pc); if (i < 0) return m - 3; const lo = SCALE[(i + 5) % 7]; let d = pc - lo; if (d <= 0) d += 12; return m - d; };
  // the mandolin: a bright pluck, picked fast (tremolo) on the long notes
  function mando(m, t, dur, vol) {
    const n = dur > 0.25 ? Math.floor(dur / 0.055) : 1;
    for (let i = 0; i < n; i++) {
      const tt = t + i * 0.055, o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), v = vol * (i ? 0.62 : 1);
      o.type = 'triangle'; o2.type = 'square'; o.frequency.value = mtof(m); o2.frequency.value = mtof(m) * 2.002;
      f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
      g.gain.setValueAtTime(v, tt); g.gain.exponentialRampToValueAtTime(0.0001, tt + (n > 1 ? 0.09 : 0.22));
      const g2 = ac.createGain(); g2.gain.value = 0.25; o.connect(f); o2.connect(g2).connect(f); f.connect(g).connect(mus);
      o.start(tt); o2.start(tt); o.stop(tt + 0.25); o2.stop(tt + 0.25);
    }
  }
  // the accordion: reedy, short chord stabs and a bass note
  function squeeze(ms, t, dur, vol) {
    const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'lowpass'; f.frequency.value = 1500; f.Q.value = 1;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.setValueAtTime(vol, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    f.connect(g).connect(mus);
    for (const m of ms) for (const det of [1, 1.004]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m) * det; o.connect(f); o.start(t); o.stop(t + dur + 0.05); }
  }
  const EIGHTH = 60 / (132 * 3);   // dotted quarter = 132
  let playing = false, nextT = 0, mi = 0, mt = 0, step8 = 0, timer = 0;
  function schedule() {
    const ahead = ac.currentTime + 0.25;
    while (nextT < ahead) {
      const bar = Math.floor(step8 / 6) % 16, pos = step8 % 6, ch = CHORD[CH[bar]];
      if (pos === 0) squeeze([ch[0]], nextT, EIGHTH * 1.6, 0.16);
      else if (pos === 3) squeeze([ch[0] + 7], nextT, EIGHTH * 1.6, 0.13);
      else squeeze(ch.slice(1), nextT, EIGHTH * 0.7, 0.05);
      if (mt <= step8) { const [m, d] = MEL[mi]; if (m) { mando(m, nextT, d * EIGHTH, 0.2); mando(third(m), nextT, d * EIGHTH, 0.09); } mt += d; mi = (mi + 1) % MEL.length; }
      step8++; nextT += EIGHTH;
      if (step8 >= 96) { step8 = 0; mt = 0; mi = 0; }
    }
  }
  const A = {
    ac, muted: false,
    resume() { if (ac.state !== 'running') ac.resume(); },
    setMute(m) { A.muted = m; master.gain.setTargetAtTime(m ? 0 : 0.7, ac.currentTime, 0.05); },
    music(on) { if (on === playing) return; playing = on; if (on) { nextT = ac.currentTime + 0.1; step8 = 0; mt = 0; mi = 0; timer = setInterval(schedule, 60); mus.gain.setTargetAtTime(0.32, ac.currentTime, 0.1); } else { clearInterval(timer); mus.gain.setTargetAtTime(0.0001, ac.currentTime, 0.05); } },
    coin(n = 0) { const p = 1 + Math.min(n, 8) * 0.03; tone(1320 * p, 0.08, 'square', 0.07); tone(1760 * p, 0.14, 'square', 0.06, 0, 0.05); },
    jump() { tone(300, 0.18, 'triangle', 0.18, 500); noise(0.15, 800, 2500, 0.06); },
    roll() { noise(0.3, 1800, 300, 0.12); },
    lane() { noise(0.09, 2500, 1200, 0.05, 'highpass'); },
    land() { noise(0.08, 400, 120, 0.12, 'lowpass'); },
    stumble() { tone(200, 0.25, 'sawtooth', 0.15, -120); noise(0.2, 600, 200, 0.2, 'lowpass'); },
    crash() { tone(130, 0.5, 'sawtooth', 0.22, -90); noise(0.5, 900, 80, 0.35, 'lowpass'); tone(90, 0.6, 'square', 0.12, -40, 0.05); },
    power() { [0, 4, 7, 12, 16].forEach((s, i) => tone(mtof(72 + s), 0.16, 'square', 0.07, 0, i * 0.06)); },
    smash() { noise(0.25, 2000, 300, 0.2); tone(500, 0.12, 'square', 0.06, -300); },
    best() { [0, 3, 7, 12].forEach((s, i) => mando(69 + s, ac.currentTime + i * 0.12, 0.2, 0.22)); },
    whistle() { tone(2400, 0.35, 'sine', 0.08, 300); tone(2450, 0.35, 'sine', 0.05, 280); },
    destroy() { clearInterval(timer); try { ac.close(); } catch (e) { } },
  };
  return A;
}
