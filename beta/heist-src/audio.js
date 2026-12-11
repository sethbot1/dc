// Every sound is synthesised with the Web Audio API: rifles, the suppressed pistol, glass, the alarm, birds, footsteps and a tense pulse.
export function createAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  const ac = new AC(), master = ac.createGain(); master.gain.value = 0.8; master.connect(ac.destination);
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.connect(master);
  const sfx = ac.createGain(); sfx.connect(comp);
  const mus = ac.createGain(); mus.gain.value = 0; mus.connect(comp);
  const amb = ac.createGain(); amb.gain.value = 0.5; amb.connect(comp);
  const nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  // a short room reverb for the house
  const verb = ac.createConvolver(); { const len = ac.sampleRate * 1.1, b = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); } verb.buffer = b; }
  const verbG = ac.createGain(); verbG.gain.value = 0.22; verb.connect(verbG).connect(comp);

  function out(vol = 1, pan = 0, wet = 0) {
    const g = ac.createGain(); g.gain.value = vol;
    let node = g;
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); node = p; }
    node.connect(sfx); if (wet) { const w = ac.createGain(); w.gain.value = wet; node.connect(w).connect(verb); }
    return g;
  }
  function tone(f, dur, type, vol, slide, when, dest) {
    const t = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || out()); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, f0, f1, vol, type, when, dest, q = 1) {
    const t = ac.currentTime + (when || 0), s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nb; s.loopStart = Math.random(); fl.type = type || 'bandpass'; fl.Q.value = q;
    fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl).connect(g).connect(dest || out()); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  }
  // ---- ambience: birds in the yard, a distant lawnmower hum ----
  let ambT = 0, birdT = 0;
  const hum = ac.createOscillator(), humF = ac.createBiquadFilter(), humG = ac.createGain(); hum.type = 'sawtooth'; hum.frequency.value = 62; humF.type = 'lowpass'; humF.frequency.value = 180; humG.gain.value = 0.012; hum.connect(humF).connect(humG).connect(amb); hum.start();
  function bird() {
    const d = out(0.04 + Math.random() * 0.05, Math.random() * 2 - 1); d.disconnect(); d.connect(amb);
    const f = 2400 + Math.random() * 2600, n = 2 + (Math.random() * 4 | 0);
    for (let i = 0; i < n; i++) tone(f * (1 + (Math.random() - 0.5) * 0.2), 0.07 + Math.random() * 0.06, 'sine', 0.5, (Math.random() - 0.4) * 1400, i * (0.09 + Math.random() * 0.05), d);
  }
  // ---- the tense pulse while you're spotted or the alarm is on ----
  let musOn = 0, musTimer = 0, step = 0, nextT = 0, musLevel = 0;
  const BASS = [38, 38, 41, 38, 36, 38, 43, 41];
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function schedule() {
    const ahead = ac.currentTime + 0.2;
    while (nextT < ahead) {
      const s16 = step % 16, bar = Math.floor(step / 16) % 8;
      if (s16 % 2 === 0) { const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = mtof(BASS[bar] + (s16 === 6 || s16 === 14 ? 12 : 0)); f.type = 'lowpass'; f.frequency.setValueAtTime(900, nextT); f.frequency.exponentialRampToValueAtTime(140, nextT + 0.12); g.gain.setValueAtTime(0.0001, nextT); g.gain.exponentialRampToValueAtTime(0.3, nextT + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, nextT + 0.14); o.connect(f).connect(g).connect(mus); o.start(nextT); o.stop(nextT + 0.2); }
      if (s16 === 0 || s16 === 8 || (musLevel > 1 && s16 === 10)) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(120, nextT); o.frequency.exponentialRampToValueAtTime(40, nextT + 0.15); g.gain.setValueAtTime(0.5, nextT); g.gain.exponentialRampToValueAtTime(0.0001, nextT + 0.2); o.connect(g).connect(mus); o.start(nextT); o.stop(nextT + 0.25); }
      if (s16 % 2 === 1 || musLevel > 1) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(s16 % 4 === 2 ? 0.12 : 0.05, nextT); g.gain.exponentialRampToValueAtTime(0.0001, nextT + 0.04); s.connect(f).connect(g).connect(mus); s.start(nextT, Math.random()); s.stop(nextT + 0.06); }
      if (s16 === 4 || s16 === 12) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.18 * (musLevel > 0 ? 1 : 0), nextT); g.gain.exponentialRampToValueAtTime(0.0001, nextT + 0.12); s.connect(f).connect(g).connect(mus); s.start(nextT, Math.random()); s.stop(nextT + 0.14); }
      step++; nextT += 60 / 132 / 4;
    }
  }
  // ---- alarm ----
  let alarmOsc = null, alarmG = null;
  const A = {
    ac, muted: false,
    resume() { if (ac.state !== 'running') ac.resume(); },
    setMute(m) { A.muted = m; master.gain.setTargetAtTime(m ? 0 : 0.8, ac.currentTime, 0.05); },
    tick(dt, outside) {
      ambT += dt; birdT -= dt; amb.gain.setTargetAtTime(outside ? 0.55 : 0.18, ac.currentTime, 0.4);
      if (birdT <= 0) { birdT = 0.8 + Math.random() * 3; bird(); }
    },
    // level: 0 off, 1 sneaking-but-spotted, 2 full fight / alarm
    music(level) {
      musLevel = level;
      if (level && !musOn) { musOn = 1; nextT = ac.currentTime + 0.05; step = 0; musTimer = setInterval(schedule, 50); }
      mus.gain.setTargetAtTime(level ? (level > 1 ? 0.5 : 0.3) : 0.0001, ac.currentTime, level ? 0.3 : 1.2);
      if (!level && musOn) { setTimeout(() => { if (!musLevel) { clearInterval(musTimer); musOn = 0; } }, 3000); }
    },
    rifle() { const d = out(0.85, 0, 0.5); noise(0.12, 4000, 600, 0.9, 'lowpass', 0, d); noise(0.04, 6000, 2500, 0.7, 'highpass', 0, d); tone(110, 0.16, 'sine', 0.9, -70, 0, d); tone(58, 0.22, 'triangle', 0.6, -20, 0, d); noise(0.35, 900, 120, 0.25, 'lowpass', 0.03, d); },
    pistol() { const d = out(0.55, 0, 0.15); noise(0.08, 1600, 300, 0.6, 'bandpass', 0, d, 0.7); tone(180, 0.05, 'triangle', 0.25, -100, 0, d); noise(0.03, 5000, 3000, 0.12, 'highpass', 0.04, d); },
    enemyShot(dist, pan, inside) { const v = Math.max(0.04, Math.min(0.75, 7 / (dist + 4))), d = out(v, pan, inside ? 0.6 : 0.2), lp = Math.max(800, 6000 - dist * 90); noise(0.14, lp, 400, 0.9, 'lowpass', 0, d); tone(95, 0.14, 'sine', 0.7, -50, 0, d); noise(0.04, 5000, 2200, 0.4 * (dist < 15 ? 1 : 0.3), 'highpass', 0, d); },
    whiz(pan) { const d = out(0.25, pan); noise(0.12, 3000, 6000, 0.5, 'bandpass', 0, d, 4); },
    impact(kind) { const d = out(0.22, 0); if (kind === 'flesh') { noise(0.08, 900, 200, 0.6, 'lowpass', 0, d); } else { noise(0.06, 2400, 900, 0.5, 'bandpass', 0, d); tone(1800 + Math.random() * 1200, 0.03, 'square', 0.04, 0, 0, d); } },
    hit() { tone(1900, 0.05, 'square', 0.08); tone(2600, 0.04, 'square', 0.05, 0, 0.01); },
    head() { tone(2400, 0.18, 'sine', 0.22); tone(3600, 0.12, 'sine', 0.12, 0, 0.02); noise(0.05, 4000, 2000, 0.15, 'highpass'); },
    kill() { tone(880, 0.08, 'square', 0.06); tone(1320, 0.12, 'square', 0.06, 0, 0.06); },
    reload(n) { const d = out(0.5); noise(0.05, 2500, 1200, 0.5, 'bandpass', 0.05, d); noise(0.04, 1800, 900, 0.6, 'bandpass', n * 0.45, d); tone(400, 0.04, 'square', 0.12, -200, n * 0.45, d); noise(0.06, 3000, 1500, 0.6, 'bandpass', n * 0.9, d); tone(900, 0.03, 'square', 0.12, 0, n * 0.92, d); },
    dry() { tone(1200, 0.03, 'square', 0.08); noise(0.02, 3000, 2000, 0.15, 'highpass'); },
    swap() { noise(0.12, 1500, 800, 0.25, 'bandpass'); tone(600, 0.04, 'square', 0.05, 200, 0.08); },
    knife() { noise(0.18, 1200, 5000, 0.35, 'bandpass', 0, null, 2); },
    step(surface, loud) { const d = out(loud ? 0.22 : 0.1); if (surface === 'grass') noise(0.09, 1400, 500, 0.4, 'bandpass', 0, d, 0.8); else if (surface === 'carpet') noise(0.07, 500, 200, 0.4, 'lowpass', 0, d); else { noise(0.05, 900, 250, 0.6, 'lowpass', 0, d); tone(140, 0.04, 'sine', 0.3, -60, 0, d); } },
    land() { noise(0.12, 600, 120, 0.4, 'lowpass'); },
    hurt() { tone(160, 0.18, 'sawtooth', 0.12, -80); noise(0.12, 800, 200, 0.3, 'lowpass'); },
    heart() { tone(55, 0.12, 'sine', 0.5, -15); tone(52, 0.12, 'sine', 0.4, -15, 0.18); },
    glass(dist = 2) { const v = Math.max(0.1, Math.min(0.9, 6 / (dist + 3))), d = out(v, 0, 0.4); noise(0.4, 7000, 2500, 0.6, 'highpass', 0, d); for (let i = 0; i < 12; i++) tone(2500 + Math.random() * 5000, 0.08 + Math.random() * 0.2, 'sine', 0.08, -400, Math.random() * 0.35, d); },
    pick() { tone(2200 + Math.random() * 600, 0.025, 'square', 0.04); noise(0.02, 4000, 3000, 0.08, 'highpass'); },
    unlock() { tone(700, 0.05, 'square', 0.12); tone(500, 0.08, 'square', 0.12, 0, 0.06); noise(0.4, 400, 200, 0.2, 'lowpass', 0.1); tone(220, 0.6, 'sawtooth', 0.04, 90, 0.15); },
    spotted() { tone(880, 0.12, 'triangle', 0.12); tone(660, 0.16, 'triangle', 0.1, 0, 0.1); },
    shout(pan) { const d = out(0.2, pan); tone(240, 0.22, 'sawtooth', 0.25, 60, 0, d); tone(300, 0.2, 'sawtooth', 0.15, -40, 0.18, d); },
    quack() { const d = out(0.7); for (let i = 0; i < 2; i++) { const t = i * 0.22; const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain(), tt = ac.currentTime + t; o.type = 'sawtooth'; o.frequency.setValueAtTime(520, tt); o.frequency.exponentialRampToValueAtTime(330, tt + 0.16); f.type = 'bandpass'; f.frequency.value = 1300; f.Q.value = 3; g.gain.setValueAtTime(0.0001, tt); g.gain.exponentialRampToValueAtTime(0.6, tt + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.18); o.connect(f).connect(g).connect(d); o.start(tt); o.stop(tt + 0.2); } },
    grab() { [0, 4, 7, 12, 16, 19, 24].forEach((s, i) => tone(mtof(72 + s), 0.3, 'triangle', 0.12, 0, i * 0.06)); A.quack(); },
    pickup() { tone(900, 0.06, 'square', 0.07); tone(1350, 0.09, 'square', 0.06, 0, 0.05); },
    heal() { [0, 7, 12].forEach((s, i) => tone(mtof(76 + s), 0.15, 'sine', 0.12, 0, i * 0.05)); },
    alarm(on) {
      if (on && !alarmOsc) {
        alarmOsc = ac.createOscillator(); const lfo = ac.createOscillator(), lg = ac.createGain(), f = ac.createBiquadFilter(); alarmG = ac.createGain();
        alarmOsc.type = 'square'; alarmOsc.frequency.value = 800; lfo.type = 'square'; lfo.frequency.value = 1.6; lg.gain.value = 180; lfo.connect(lg).connect(alarmOsc.frequency);
        f.type = 'lowpass'; f.frequency.value = 2200; alarmG.gain.value = 0.045; alarmOsc.connect(f).connect(alarmG).connect(sfx); alarmOsc.start(); lfo.start(); alarmOsc._lfo = lfo;
      } else if (!on && alarmOsc) { try { alarmOsc.stop(); alarmOsc._lfo.stop(); } catch (e) { } alarmOsc = null; }
    },
    engine(dist) { const d = out(Math.max(0.05, Math.min(0.6, 10 / (dist + 5)))); tone(60, 1.6, 'sawtooth', 0.3, 30, 0, d); noise(1.4, 400, 200, 0.3, 'lowpass', 0, d); tone(400, 0.5, 'sine', 0.05, -100, 1.2, d); },
    // tactical gear
    clink() { tone(2600 + Math.random() * 800, 0.04, 'triangle', 0.08); },
    pin() { tone(1800, 0.03, 'square', 0.06); noise(0.06, 3000, 1500, 0.15, 'highpass'); },
    bang(dist = 3) { const v = Math.max(0.15, Math.min(1, 8 / (dist + 3))), d = out(v, 0, 0.5); noise(0.25, 7000, 400, 1, 'lowpass', 0, d); noise(0.05, 9000, 4000, 0.9, 'highpass', 0, d); tone(70, 0.4, 'sine', 0.8, -40, 0, d); },
    ring(k = 1) { tone(3600, 2.6 * k, 'sine', 0.09 * k); tone(3720, 2.2 * k, 'sine', 0.05 * k); },
    hiss() { noise(1.6, 5000, 1800, 0.25, 'highpass', 0, out(0.5, 0, 0.3)); },
    beep(hi) { tone(hi ? 2400 : 1800, 0.05, 'square', 0.07); },
    boom(dist = 3) { const v = Math.max(0.2, Math.min(1, 10 / (dist + 3))), d = out(v, 0, 0.6); noise(0.9, 2500, 60, 1, 'lowpass', 0, d); tone(55, 0.8, 'sine', 0.9, -30, 0, d); noise(0.5, 4000, 900, 0.4, 'bandpass', 0.05, d); },
    whir(k) { tone(220 + k * 160, 0.09, 'sawtooth', 0.025, 40); },
    ping() { tone(1400, 0.08, 'sine', 0.12); tone(2100, 0.12, 'sine', 0.1, 0, 0.06); },
    zap() { noise(0.3, 6000, 600, 0.5, 'bandpass', 0, null, 3); tone(300, 0.3, 'square', 0.08, -200); },
    win() { [0, 4, 7, 12, 7, 12, 16, 19].forEach((s, i) => tone(mtof(67 + s), 0.25, 'triangle', 0.14, 0, i * 0.11)); },
    lose() { [12, 7, 3, 0].forEach((s, i) => tone(mtof(57 + s), 0.4, 'sawtooth', 0.08, 0, i * 0.2)); },
    destroy() { clearInterval(musTimer); A.alarm(false); try { hum.stop(); ac.close(); } catch (e) { } },
  };
  return A;
}
