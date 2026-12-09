// Engine, tyres, wind, little sound effects and three synth radio stations, all made with the Web Audio API.
export function createAudio() {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  const ac = new AC(), master = ac.createGain(); master.gain.value = 0.8; master.connect(ac.destination);
  const sfxBus = ac.createGain(), musBus = ac.createGain(); sfxBus.connect(master); musBus.connect(master); musBus.gain.value = 0.5;
  const comp = ac.createDynamicsCompressor(); comp.connect(master); sfxBus.disconnect(); sfxBus.connect(comp);
  const noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const noise = () => { const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.start(); return s; };
  // engine
  const eo1 = ac.createOscillator(), eo2 = ac.createOscillator(), eo3 = ac.createOscillator(), ef = ac.createBiquadFilter(), eg = ac.createGain();
  eo1.type = 'sawtooth'; eo2.type = 'square'; eo3.type = 'triangle'; ef.type = 'lowpass'; ef.frequency.value = 600; ef.Q.value = 2; eg.gain.value = 0;
  const g1 = ac.createGain(), g2 = ac.createGain(), g3 = ac.createGain(); g1.gain.value = 0.5; g2.gain.value = 0.22; g3.gain.value = 0.5;
  eo1.connect(g1).connect(ef); eo2.connect(g2).connect(ef); eo3.connect(g3).connect(ef); ef.connect(eg).connect(sfxBus); eo1.start(); eo2.start(); eo3.start();
  // tyres
  const tn = noise(), tf = ac.createBiquadFilter(), tg = ac.createGain(); tf.type = 'bandpass'; tf.frequency.value = 1500; tf.Q.value = 3; tg.gain.value = 0; tn.connect(tf).connect(tg).connect(sfxBus);
  // wind + road roar
  const wn = noise(), wf = ac.createBiquadFilter(), wg = ac.createGain(); wf.type = 'lowpass'; wf.frequency.value = 400; wg.gain.value = 0; wn.connect(wf).connect(wg).connect(sfxBus);
  // nitro / surface rumble
  const nn = noise(), nf = ac.createBiquadFilter(), ng = ac.createGain(); nf.type = 'highpass'; nf.frequency.value = 1800; ng.gain.value = 0; nn.connect(nf).connect(ng).connect(sfxBus);
  const rn = noise(), rf = ac.createBiquadFilter(), rg = ac.createGain(); rf.type = 'lowpass'; rf.frequency.value = 220; rg.gain.value = 0; rn.connect(rf).connect(rg).connect(sfxBus);
  const A = {
    ac, muted: false,
    resume() { if (ac.state !== 'running') ac.resume(); },
    setMute(m) { A.muted = m; master.gain.setTargetAtTime(m ? 0 : 0.8, ac.currentTime, 0.05); },
    setMusic(v) { musBus.gain.setTargetAtTime(v * 0.6, ac.currentTime, 0.1); },
    setSfx(v) { sfxBus.gain.setTargetAtTime(v, ac.currentTime, 0.1); },
    // per frame: rpm 0..1.1, throttle 0..1, speed m/s, slip 0..1, nitro bool, surface
    update(rpm, thr, speed, slip, nitro, surf, active, pitchK) {
      const t = ac.currentTime, f = (46 + rpm * 150) * (pitchK || 1);
      eo1.frequency.setTargetAtTime(f, t, 0.03); eo2.frequency.setTargetAtTime(f * 0.5, t, 0.03); eo3.frequency.setTargetAtTime(f * 1.5, t, 0.03);
      ef.frequency.setTargetAtTime(380 + rpm * 1300 + thr * 900, t, 0.05); eg.gain.setTargetAtTime(active ? 0.13 + thr * 0.1 : 0, t, 0.06);
      tg.gain.setTargetAtTime(active ? Math.min(0.22, slip * 0.25) : 0, t, 0.04); tf.frequency.setTargetAtTime(1100 + slip * 900, t, 0.1);
      wg.gain.setTargetAtTime(active ? Math.min(0.2, speed * speed * 0.000045) : 0, t, 0.1); wf.frequency.setTargetAtTime(300 + speed * 18, t, 0.1);
      ng.gain.setTargetAtTime(nitro ? 0.12 : 0, t, 0.05);
      rg.gain.setTargetAtTime(active && surf !== 'asphalt' ? Math.min(0.25, speed * 0.005) : active ? Math.min(0.06, speed * 0.0012) : 0, t, 0.1); rf.frequency.setTargetAtTime(surf === 'asphalt' ? 160 : 420, t, 0.2);
    },
    tone(freq, dur = 0.15, type = 'sine', vol = 0.25, slide = 0, when = 0) {
      const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(sfxBus); o.start(t); o.stop(t + dur + 0.05);
    },
    hit(power) { const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = 'lowpass'; f.frequency.value = 600 + power * 60; g.gain.setValueAtTime(Math.min(0.7, 0.1 + power * 0.04), t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35); s.connect(f).connect(g).connect(sfxBus); s.start(t, Math.random()); s.stop(t + 0.4); A.tone(90, 0.25, 'sine', Math.min(0.5, 0.1 + power * 0.03), -50); },
    coin() { A.tone(1318, 0.09, 'square', 0.12); A.tone(1760, 0.22, 'square', 0.12, 0, 0.08); },
    cp() { A.tone(880, 0.12, 'triangle', 0.22); A.tone(1320, 0.18, 'triangle', 0.18, 0, 0.07); },
    beep(go) { A.tone(go ? 1100 : 600, go ? 0.5 : 0.18, 'square', 0.22); },
    medal() { [523, 659, 784, 1046].forEach((f, i) => A.tone(f, 0.25, 'triangle', 0.2, 0, i * 0.11)); },
    splash() { const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = 'bandpass'; f.frequency.value = 900; g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); s.connect(f).connect(g).connect(sfxBus); s.start(t, Math.random()); s.stop(t + 0.9); },
    land(p) { A.tone(70, 0.3, 'sine', Math.min(0.5, p * 0.03), -30); },
  };
  // ----- radio: three little synth stations, scheduled a moment ahead
  const ST = [
    { name: 'Radio Dueck FM', bpm: 112, root: 57, prog: [0, -4, -2, -5], scale: [0, 3, 7, 10, 12, 15], wave: 'sawtooth', kick: true },
    { name: 'Costa Chill', bpm: 84, root: 52, prog: [0, -5, -3, -7], scale: [0, 4, 7, 11, 14], wave: 'triangle', kick: false },
    { name: 'Nitro Night 99', bpm: 136, root: 55, prog: [0, 0, -2, -4], scale: [0, 3, 7, 12, 15, 19], wave: 'square', kick: true },
  ];
  let cur = -1, step = 0, nextT = 0, timer = 0;
  const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
  function note(freq, t, dur, type, vol, dest) { const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = type; o.frequency.value = freq; f.type = 'lowpass'; f.frequency.value = 2200; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(f).connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.05); }
  function drum(t, kind) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; if (kind === 'k') { f.type = 'lowpass'; f.frequency.value = 140; g.gain.setValueAtTime(0.8, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); note(60, t, 0.16, 'sine', 0.6, musBus); } else { f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); } s.connect(f).connect(g).connect(musBus); s.start(t, Math.random()); s.stop(t + 0.25); }
  function sched() {
    if (cur < 0) return; const s = ST[cur], sd = 60 / s.bpm / 4;
    while (nextT < ac.currentTime + 0.2) {
      const bar = Math.floor(step / 16) % 4, p = s.prog[bar], i = step % 16, root = s.root + p;
      if (s.kick && i % 4 === 0) drum(nextT, 'k'); if (i % 2 === 1 || (s.bpm > 100 && i % 2 === 0)) drum(nextT, 'h');
      if (i % 4 === 0 || (i % 8 === 6)) note(mtof(root - 12), nextT, sd * 3, 'sawtooth', 0.22, musBus);
      const arp = [0, 2, 1, 3, 2, 4, 3, 1][i % 8] % s.scale.length; if (i % 2 === 0) note(mtof(root + 12 + s.scale[arp]), nextT, sd * 1.8, s.wave, 0.07, musBus);
      if (i === 0) for (const k of [0, 7, 12]) note(mtof(root + k), nextT, sd * 15, 'triangle', 0.05, musBus);
      nextT += sd; step++;
    }
  }
  A.station = () => cur; A.stations = ST.map(s => s.name);
  A.tune = (n) => { cur = n; step = 0; nextT = ac.currentTime + 0.1; clearInterval(timer); if (n >= 0) timer = setInterval(sched, 40); };
  A.dispose = () => { clearInterval(timer); try { ac.close().catch(() => { }); } catch (e) { } };
  return A;
}
