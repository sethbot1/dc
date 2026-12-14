// The show's music, synthesised live with WebAudio (no audio files, nothing copyrighted).
// A dark 140 BPM trap beat in F# minor. Notes are scheduled from the shared show clock, so a late joiner hears
// the same bar everyone else hears. Drop your own track in later by replacing this module's start().
import { BEAT, BAR, STEP, SECTIONS, SHOW_LEN, SONG, locate, hash } from './show.js';

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = [[54, 57, 61], [50, 54, 57], [57, 61, 64], [52, 56, 59]];   // F#m  D  A  E
const ROOTS = [42, 38, 45, 40];                                            // bass notes (midi)
const BELL = [66, 69, 71, 73, 76, 78];                                     // F# minor pentatonic-ish

export class Music {
  constructor(showTime) {
    this.showTime = showTime;           // () => seconds into the (looping) show, on the shared clock
    this.ctx = null; this.running = false; this.muted = false;
    this.nextStep = 0;
  }
  get state() { return this.ctx ? this.ctx.state : 'none'; }

  async start() {
    // the show's sound never follows the game's own sound setting. On iPhone and iPad this also lets it play with the
    // silent switch on, like a video does (where the browser supports it)
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { /* */ }
    if (!this.ctx) this.build();
    try { await this.ctx.resume(); } catch (e) { /* needs a tap first */ }
    this.running = true;
    if (SONG) { this.loadSong(); if (!this.timer) this.timer = setInterval(() => this.songTick(), 120); this.songTick(); return this.ctx.state === 'running'; }
    this.nextStep = Math.ceil(this.showTime() / STEP);
    if (!this.timer) this.timer = setInterval(() => this.tick(), 40);
    return this.ctx.state === 'running';
  }
  async resume() { if (this.ctx) { try { await this.ctx.resume(); } catch (e) { /* */ } } return this.state === 'running'; }
  // ---------- song mode: the real track, kept locked to the shared show clock ----------
  loadSong() {
    if (this.songP) return this.songP;
    const urls = ['./audio/show.ogg', './audio/show.mp3'].map(u => new URL(u, import.meta.url).href);
    this.songP = (async () => {
      for (const u of urls) {
        try { const r = await fetch(u); if (!r.ok) continue; const buf = await r.arrayBuffer(); this.song = await this.ctx.decodeAudioData(buf); this.songTick(); return true; }
        catch (e) { console.warn('song load failed', u, e); }
      }
      console.warn('no song file, falling back to the synth'); this.songMissing = true; this.nextStep = Math.ceil(this.showTime() / STEP);
      clearInterval(this.timer); this.timer = setInterval(() => this.tick(), 40); return false;
    })();
    return this.songP;
  }
  latency() { return this.ctx ? (this.ctx.outputLatency || 0) + (this.ctx.baseLatency || 0) : 0; }
  // where the track should be right now (seconds), and where it is
  songWant() { return ((this.showTime() + this.latency()) % this.song.duration + this.song.duration) % this.song.duration; }
  songPos() { return this.src ? this.srcOff + (this.ctx.currentTime - this.srcAt) : -1; }
  songTick() {
    if (!this.running || !this.ctx || !this.song) return;
    if (this.ctx.state !== 'running') { if (this.src) { try { this.src.stop(); } catch (e) { /* */ } this.src = null; } return; }
    const want = this.songWant(), pos = this.songPos();
    this.drift = pos < 0 ? 0 : (pos - want);
    if (!this.src || Math.abs(this.drift) > 0.045 || pos >= this.song.duration - 0.05) this.seekSong(want);
  }
  seekSong(want) {
    if (this.src) { const old = this.src, g = this.srcG; g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.008); setTimeout(() => { try { old.stop(); } catch (e) { /* */ } old.disconnect(); }, 80); }
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain(); src.buffer = this.song;
    g.gain.setValueAtTime(0, this.ctx.currentTime); g.gain.linearRampToValueAtTime(1, this.ctx.currentTime + 0.02);
    src.connect(g); g.connect(this.songBus);
    const at = this.ctx.currentTime + 0.02, off = (want + 0.02) % this.song.duration;
    src.start(at, off); this.src = src; this.srcG = g; this.srcAt = at; this.srcOff = off; this.seeks = (this.seeks || 0) + 1;
    src.onended = () => { if (this.src === src) this.src = null; };
  }

  stop() { this.running = false; clearInterval(this.timer); this.timer = 0; if (this.ctx) this.ctx.close(); this.ctx = null; }
  setMuted(m) { this.muted = m; if (this.master) { this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05); this.songMaster.gain.setTargetAtTime(m ? 0 : 1, this.ctx.currentTime, 0.05); } }

  build() {
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const master = this.master = ctx.createGain(); master.gain.value = this.muted ? 0 : 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.18;
    master.connect(comp); comp.connect(ctx.destination);
    this.songBus = ctx.createGain(); this.songBus.gain.value = 1; this.songBus.connect(this.songMaster = ctx.createGain()); this.songMaster.gain.value = this.muted ? 0 : 1; this.songMaster.connect(ctx.destination);
    this.sfxGain = SONG ? 0.35 : 1;
    this.bus = ctx.createGain(); this.bus.connect(master);
    // reverb
    const len = ctx.sampleRate * 2.8, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const conv = ctx.createConvolver(); conv.buffer = ir;
    this.verb = ctx.createGain(); this.verb.gain.value = 0.5; this.verb.connect(conv);
    const vf = ctx.createBiquadFilter(); vf.type = 'lowpass'; vf.frequency.value = 5500; conv.connect(vf); vf.connect(master);
    // dotted-eighth echo
    const dl = ctx.createDelay(1.5); dl.delayTime.value = BEAT * 0.75;
    const fb = ctx.createGain(); fb.gain.value = 0.38;
    const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 2800;
    this.echo = ctx.createGain(); this.echo.gain.value = 0.5;
    this.echo.connect(dl); dl.connect(df); df.connect(fb); fb.connect(dl); df.connect(master);
    // soft clip for the 808 so it carries on small speakers
    const ws = this.sat = ctx.createWaveShaper(); const cv = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; cv[i] = Math.tanh(x * 2.4); }
    ws.curve = cv; ws.connect(this.bus);
    // noise buffer
    const nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = nb;
  }

  // ---------- instruments ----------
  env(g, t, a, peak, d) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  osc(type, f, t, dur, peak, a = 0.005, dest = this.bus, send = 0, echo = 0) {
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    this.env(g, t, a, peak, dur);
    o.connect(g); g.connect(dest);
    if (send) { const s = this.ctx.createGain(); s.gain.value = send; g.connect(s); s.connect(this.verb); }
    if (echo) { const s = this.ctx.createGain(); s.gain.value = echo; g.connect(s); s.connect(this.echo); }
    o.start(t); o.stop(t + a + dur + 0.05); return { o, g };
  }
  kick(t, v = 1) {
    const { o } = this.osc('sine', 150, t, 0.42, 1.0 * v, 0.002, this.sat);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    this.noiseHit(t, 0.02, 0.35 * v, 3000, 'highpass');
  }
  bass(t, midi, dur, v = 1) {
    const f = mtof(midi), { o } = this.osc('sine', f, t, dur, 0.95 * v, 0.006, this.sat);
    o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    this.osc('triangle', f * 2, t, dur * 0.6, 0.14 * v, 0.006, this.sat);
  }
  noiseHit(t, dur, peak, freq, type = 'highpass', q = 0.7, send = 0) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q;
    this.env(g, t, 0.001, peak, dur); s.connect(f); f.connect(g); g.connect(this.bus);
    if (send) { const x = this.ctx.createGain(); x.gain.value = send; g.connect(x); x.connect(this.verb); }
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  clap(t, v = 1) { for (let i = 0; i < 3; i++) this.noiseHit(t + i * 0.011, 0.06 + i * 0.05, 0.5 * v, 1500, 'bandpass', 1.1, i === 2 ? 0.5 : 0); }
  hat(t, v = 0.5, open = false) { this.noiseHit(t, open ? 0.22 : 0.04, 0.22 * v, 8500, 'highpass'); }
  pad(t, notes, dur, v = 1) {
    for (const n of notes) for (const det of [-9, 8]) {
      const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = mtof(n + 12); o.detune.value = det;
      f.type = 'lowpass'; f.frequency.setValueAtTime(380, t); f.frequency.linearRampToValueAtTime(1500, t + dur * 0.6); f.Q.value = 0.8;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045 * v, t + dur * 0.35); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(this.bus);
      const s = this.ctx.createGain(); s.gain.value = 0.6; g.connect(s); s.connect(this.verb);
      o.start(t); o.stop(t + dur + 0.05);
    }
  }
  bell(t, midi, v = 1) {
    const f = mtof(midi);
    this.osc('sine', f, t, 0.9, 0.2 * v, 0.003, this.bus, 0.7, 0.8);
    this.osc('sine', f * 2.76, t, 0.35, 0.05 * v, 0.003, this.bus, 0.5);
  }
  riser(t, dur, v = 1) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 2.5;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(9000, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5 * v, t + dur);
    s.connect(f); f.connect(g); g.connect(this.bus);
    const o = this.osc('sawtooth', 200, t, dur, 0.06 * v, dur * 0.95); o.o.frequency.exponentialRampToValueAtTime(1800, t + dur);
    s.start(t); s.stop(t + dur + 0.05);
  }
  thunder(delay = 0.5, v = 1) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    v *= SONG && !this.songMissing ? 0.3 : 1;
    const t = this.ctx.currentTime + delay;
    this.noiseHit(t, 0.12, 0.8 * v, 1800, 'lowpass', 0.5, 0.2);                       // the crack
    for (let i = 0; i < 4; i++) this.noiseHit(t + 0.1 + i * 0.35, 1.6 + i * 0.5, 0.6 * v / (1 + i * 0.4), 260 - i * 40, 'lowpass', 0.7, 0.7);   // the roll
    const { o } = this.osc('sine', 62, t, 2.4, 0.7 * v, 0.02, this.sat, 0.5); o.frequency.exponentialRampToValueAtTime(26, t + 2);
  }
  boom(t, v = 1) {
    if (!this.ctx) return;
    if (SONG && !this.songMissing) return;            // the track has its own low end
    const { o } = this.osc('sine', 90, t, 1.8, 1.0 * v, 0.003, this.sat, 0.4); o.frequency.exponentialRampToValueAtTime(28, t + 1.2);
    this.noiseHit(t, 1.4, 0.55 * v, 600, 'lowpass', 0.7, 0.8);
  }

  // ---------- the score ----------
  tick() {
    if (!this.running || !this.ctx) return;
    const now = this.showTime(), ahead = 0.35;
    if (this.ctx.state !== 'running') { this.nextStep = Math.ceil(now / STEP); return; }     // blocked until a tap: don't pile notes up
    if (this.nextStep * STEP < now - 0.1) this.nextStep = Math.ceil(now / STEP);       // came back from a stall
    const off = this.ctx.currentTime - now;
    while (this.nextStep * STEP < now + ahead) {
      const n = this.nextStep++;
      this.playStep(n, off + n * STEP);
    }
  }
  playStep(n, at) {
    if (at < this.ctx.currentTime) return;
    const L = locate(n * STEP + 1e-6), id = L.sec.id, step = n % 16, bar = L.bar, sb = L.secBar;
    const chord = Math.floor((bar % 8) / 2) % 4, root = ROOTS[chord];
    const drop = id.startsWith('drop'), build = id.startsWith('build'), verse = id === 'verse', bridge = id === 'bridge', intro = id === 'intro', outro = id === 'outro';
    const r = hash(n + 0.5), last2 = sb >= L.sec.bars - 2;

    if (step === 0 && sb % 2 === 0) {                              // chords every two bars
      if (!(drop && false)) this.pad(at, CHORDS[chord], BAR * 2, drop ? 0.7 : 1);
    }
    if (step === 0 && sb === 0 && (drop || id === 'build1')) this.boom(at, drop ? 1 : 0.5);
    if (step === 0 && sb === 0 && drop) this.noiseHit(at, 1.6, 0.35, 5000, 'highpass', 0.5, 0.9);
    if (step === 0 && sb === 0 && (id === 'build1' || id === 'build2')) this.riser(at, L.sec.bars * BAR, 0.9);
    if (step === 0 && sb === L.sec.bars - 1 && verse) this.riser(at, BAR, 0.7);

    // drums
    if (drop) {
      const kp = [0, 6, 10, bar % 4 === 3 ? 14 : -1];
      if (kp.includes(step)) this.kick(at, step === 0 ? 1 : 0.85);
      if (step === 8) this.clap(at, 1);
      if (step % 2 === 0) this.hat(at, step % 4 === 0 ? 0.45 : 0.3, step === 6 || step === 14);
      if (bar % 2 === 1 && step >= 12) this.hat(at, 0.28 + 0.1 * (step - 12));
      if (step % 4 === 2 && r > 0.55) this.hat(at, 0.25);
    } else if (verse) {
      if (step === 0 || step === 10) this.kick(at, 0.8);
      if (step === 8) this.clap(at, 0.7);
      if (step % 4 === 0) this.hat(at, 0.3);
      if (step === 14 && sb % 2 === 1) this.hat(at, 0.3);
    } else if (build) {
      if (step === 0 || (sb >= 4 && step === 8)) this.kick(at, 0.7);
      if (last2 || sb >= 4) { if (step % 2 === 0) this.clap(at, 0.25 + 0.5 * (sb + step / 16) / L.sec.bars); }
      if (last2) this.hat(at, 0.3 + 0.35 * (step / 16));
      if (sb === L.sec.bars - 1 && step >= 8) this.clap(at, 0.5 + 0.1 * (step - 8));
    } else if (bridge) {
      if (step === 0 && sb % 2 === 0) this.kick(at, 0.55);
      if (step % 8 === 4) this.hat(at, 0.2);
    } else if (outro || intro) {
      if (step === 0 && !intro && sb < 4) this.kick(at, 0.5);
      if (intro && sb >= 4 && step === 0) this.kick(at, 0.45);
    }

    // 808
    if (drop || verse || (build && sb >= 4)) {
      const pat = drop ? [0, 3, 6, 10, 12] : [0, 6, 10];
      if (pat.includes(step)) this.bass(at, root + (step === 12 ? 12 : 0), STEP * (step === 6 ? 3 : 4.2) , drop ? 1 : 0.85);
    } else if (bridge && step === 0) this.bass(at, root + 12, BAR * 0.9, 0.5);

    // bells / lead
    const dense = drop ? 0.55 : verse ? 0.35 : (bridge || intro || outro) ? 0.3 : 0.2;
    if (step % 2 === 0 && hash(n * 3.1) < dense) this.bell(at, BELL[Math.floor(hash(n * 7.7) * BELL.length)] - (bridge ? 0 : 0), drop ? 0.9 : 0.7);
    if (drop && step === 0) this.bell(at, CHORDS[chord][2] + 24, 0.7);
  }
}
export { SHOW_LEN, SECTIONS };
