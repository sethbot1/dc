// Every texture in the game is painted on a canvas here, so the bundle carries no image files.
import * as THREE from 'three';
import { canvasTex, rng } from './util.js';

function noise(g, w, h, amt, seed = 1, mono = true) {
  const d = g.getImageData(0, 0, w, h), a = d.data, R = rng(seed);
  for (let i = 0; i < a.length; i += 4) { const n = (R() - 0.5) * amt; if (mono) { a[i] += n; a[i + 1] += n; a[i + 2] += n; } else { a[i] += (R() - .5) * amt; a[i + 1] += (R() - .5) * amt; a[i + 2] += (R() - .5) * amt; } }
  g.putImageData(d, 0, 0);
}
const hsl = (h, s, l) => `hsl(${h},${s}%,${l}%)`;

// Vinyl lap siding: light grey laps (the material color tints them), a shadow under each lap. One tile is 1.2 m with 8 laps.
export function siding() {
  return canvasTex(256, 256, (g, w, h) => {
    const lap = h / 8;
    for (let i = 0; i < 8; i++) {
      const y = i * lap, gr = g.createLinearGradient(0, y, 0, y + lap);
      gr.addColorStop(0, '#f4f4f4'); gr.addColorStop(0.85, '#d8d8d8'); gr.addColorStop(1, '#b8b8b8');
      g.fillStyle = gr; g.fillRect(0, y, w, lap);
      g.fillStyle = 'rgba(0,0,0,.38)'; g.fillRect(0, y + lap - 3, w, 3);
      g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, y, w, 1.5);
    }
    // faint wood-grain streaks the vinyl is moulded with
    const R = rng(7); g.strokeStyle = 'rgba(0,0,0,.05)';
    for (let i = 0; i < 260; i++) { const y = R() * h, x = R() * w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 20 + R() * 60, y + (R() - .5)); g.stroke(); }
    noise(g, w, h, 10, 3);
  });
}
// Architectural shingles in mixed browns. Tile 1 m, 5 courses.
export function shingles() {
  return canvasTex(512, 512, (g, w, h) => {
    const R = rng(11), rows = 10, rh = h / rows;
    g.fillStyle = '#3b2c24'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) {
      let x = -R() * 60;
      while (x < w) {
        const tw = 40 + R() * 50, l = 22 + R() * 16, hu = 18 + R() * 14;
        g.fillStyle = hsl(hu, 22 + R() * 14, l); g.fillRect(x, r * rh, tw - 2, rh - 3);
        // granules
        for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(${R() < .5 ? '0,0,0' : '255,240,220'},${0.08 + R() * 0.12})`; g.fillRect(x + R() * tw, r * rh + R() * rh, 2, 2); }
        x += tw;
      }
      g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, r * rh + rh - 4, w, 4);
    }
    noise(g, w, h, 18, 5);
  });
}
export function grass() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#4d7a2a'; g.fillRect(0, 0, w, h);
    const R = rng(21);
    for (let i = 0; i < 9000; i++) {
      const x = R() * w, y = R() * h, l = 22 + R() * 26, hu = 70 + R() * 35;
      g.strokeStyle = hsl(hu, 40 + R() * 25, l); g.lineWidth = 1 + R();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 4, y - 4 - R() * 7); g.stroke();
    }
    noise(g, w, h, 16, 9);
  });
}
export function asphalt(dark = true) {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = dark ? '#202124' : '#4a4b4e'; g.fillRect(0, 0, w, h);
    const R = rng(dark ? 31 : 32);
    for (let i = 0; i < 14000; i++) { const v = (dark ? 40 : 70) + R() * 70; g.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + R() * 0.5})`; g.fillRect(R() * w, R() * h, 1 + R() * 1.6, 1 + R() * 1.6); }
    if (!dark) { g.strokeStyle = 'rgba(20,20,20,.5)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (R() - .5) * 50; y += (R() - .5) * 50; g.lineTo(x, y); } g.stroke(); } }
    noise(g, w, h, 14, 33);
  });
}
export function concrete() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#b7b3aa'; g.fillRect(0, 0, w, h);
    const R = rng(41);
    for (let i = 0; i < 60; i++) { const x = R() * w, y = R() * h, r = 20 + R() * 70, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${R() < .5 ? '90,85,80' : '230,228,220'},.12)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 5000; i++) { const v = 120 + R() * 90; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(R() * w, R() * h, 1.5, 1.5); }
    g.fillStyle = 'rgba(60,60,60,.45)'; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h);
    noise(g, w, h, 10, 43);
  });
}
export function gravel() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#6d6b67'; g.fillRect(0, 0, w, h); const R = rng(51);
    for (let i = 0; i < 1300; i++) { const v = 90 + R() * 120, x = R() * w, y = R() * h, r = 2 + R() * 5; g.fillStyle = `rgb(${v},${v - 4},${v - 8})`; g.beginPath(); g.ellipse(x, y, r, r * (0.6 + R() * 0.4), R() * 3, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .35, 0, 7); g.fill(); }
  });
}
export function mulch() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#3a2618'; g.fillRect(0, 0, w, h); const R = rng(52);
    for (let i = 0; i < 1600; i++) { g.fillStyle = hsl(18 + R() * 14, 40, 12 + R() * 18); g.save(); g.translate(R() * w, R() * h); g.rotate(R() * 3); g.fillRect(-5, -1.2, 6 + R() * 8, 2.4); g.restore(); }
  });
}
// stacked ledgestone for the fireplace
export function stone() {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#3c3833'; g.fillRect(0, 0, w, h); const R = rng(61);
    let y = 0;
    while (y < h) {
      const rh = 14 + R() * 26; let x = -R() * 40;
      while (x < w) { const rw = 40 + R() * 110, l = 42 + R() * 30, hu = 25 + R() * 20; g.fillStyle = hsl(hu, 8 + R() * 14, l); g.fillRect(x + 2, y + 2, rw - 3, rh - 3); g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x + 2, y + 2, rw - 3, 3); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x + 2, y + rh - 5, rw - 3, 3); x += rw; }
      y += rh;
    }
    noise(g, w, h, 22, 63);
  });
}
export function carpet(base = '#cfc2ad') {
  return canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); noise(g, w, h, 34, 71); });
}
export function tile() {
  return canvasTex(256, 256, (g, w, h) => {
    const R = rng(81), n = 2, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = hsl(36, 20 + R() * 8, 72 + R() * 6); g.fillRect(i * s, j * s, s, s); }
    noise(g, w, h, 14, 83, false);
    g.fillStyle = '#8f877a'; for (let i = 0; i <= n; i++) { g.fillRect(i * s - 2, 0, 4, h); g.fillRect(0, i * s - 2, w, 4); }
  });
}
export function woodFloor() {
  return canvasTex(512, 512, (g, w, h) => {
    const R = rng(91), pw = w / 6;
    for (let i = 0; i < 6; i++) { let y = -R() * 200; while (y < h) { const L = 150 + R() * 250; g.fillStyle = hsl(28 + R() * 8, 40 + R() * 15, 30 + R() * 14); g.fillRect(i * pw, y, pw - 2, L - 2); for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(0,0,0,${0.05 + R() * .08})`; g.fillRect(i * pw + R() * pw, y, 1, L); } y += L; } }
    noise(g, w, h, 12, 93);
  });
}
// light maple, grain running up and down
export function maple() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#c9a06a'; g.fillRect(0, 0, w, h); const R = rng(101);
    for (let i = 0; i < 160; i++) { const x = R() * w; g.strokeStyle = `rgba(${R() < .5 ? '120,80,40' : '240,210,160'},${0.1 + R() * 0.15})`; g.lineWidth = 1 + R() * 2; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (R() - .5) * 20, h * .3, x + (R() - .5) * 20, h * .7, x + (R() - .5) * 10, h); g.stroke(); }
    noise(g, w, h, 10, 103);
  });
}
export function paint() {
  return canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#ededed'; g.fillRect(0, 0, w, h); noise(g, w, h, 8, 111); });
}
export function leather() {
  return canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, w, h); noise(g, w, h, 30, 121); });
}
export function garageDoor() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#f2f2ef'; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, r * 64 + 61, w, 3); for (let c = 0; c < 4; c++) { g.strokeStyle = 'rgba(0,0,0,.12)'; g.lineWidth = 3; g.strokeRect(c * 64 + 8, r * 64 + 10, 48, 42); } }
    noise(g, w, h, 8, 131);
  });
}
export function louvers() {
  return canvasTex(64, 128, (g, w, h) => {
    g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { const y = i * 8; g.fillStyle = '#efefef'; g.fillRect(0, y, w, 4); g.fillStyle = '#8a8a8a'; g.fillRect(0, y + 5, w, 3); }
  });
}
export function beadboard() {
  return canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#f4f2ec'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.14)'; for (let i = 0; i < 8; i++) g.fillRect(i * 16, 0, 2, h); });
}
// leaves on a transparent card, for the maple and the shrubs
export function leafCard(seed = 1, hue = 95, light = 32) {
  return canvasTex(256, 256, (g, w, h) => {
    const R = rng(seed);
    for (let i = 0; i < 260; i++) {
      const a = R() * 6.283, d = Math.sqrt(R()) * 110, x = w / 2 + Math.cos(a) * d, y = h / 2 + Math.sin(a) * d * 0.9, s = 7 + R() * 9;
      g.fillStyle = hsl(hue + (R() - .5) * 26, 45 + R() * 25, light + (R() - .3) * 22);
      g.save(); g.translate(x, y); g.rotate(R() * 6.3); g.beginPath(); g.ellipse(0, 0, s, s * 0.55, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-s, 0); g.lineTo(s, 0); g.stroke(); g.restore();
    }
  });
}
// one hanging willow strand: a thin twig with narrow leaves all the way down
export function willowStrand() {
  return canvasTex(64, 256, (g, w, h) => {
    const R = rng(141);
    for (let s = 0; s < 3; s++) {
      const x0 = 14 + s * 18;
      g.strokeStyle = '#5a6a2a'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(x0 + (R() - .5) * 10, h / 2, x0 + (R() - .5) * 8, h - 4); g.stroke();
      for (let y = 4; y < h - 6; y += 4 + R() * 3) {
        const x = x0 + (R() - .5) * 6 + (y / h) * (R() - .5) * 6, side = R() < .5 ? -1 : 1, L = 7 + R() * 8;
        g.fillStyle = hsl(78 + R() * 22, 45 + R() * 20, 32 + R() * 22);
        g.save(); g.translate(x, y); g.rotate(side * (0.25 + R() * 0.4)); g.beginPath(); g.ellipse(side * L / 2, 0, L / 2, 1.6, 0, 0, 7); g.fill(); g.restore();
      }
    }
  });
}
export function bulletHole() {
  const t = canvasTex(64, 64, (g, w, h) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.22, 'rgba(15,12,10,.95)'); gr.addColorStop(0.35, 'rgba(60,50,40,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
export function flash() {
  const t = canvasTex(128, 128, (g, w, h) => {
    g.translate(64, 64);
    for (let i = 0; i < 7; i++) { g.rotate(Math.PI * 2 / 7 + 0.2); const gr = g.createLinearGradient(0, 0, 60, 0); gr.addColorStop(0, 'rgba(255,240,200,1)'); gr.addColorStop(1, 'rgba(255,140,30,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, -7); g.lineTo(60, 0); g.lineTo(0, 7); g.fill(); }
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 34); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(0.4, 'rgba(255,200,90,.85)'); gr.addColorStop(1, 'rgba(255,120,0,0)'); g.fillStyle = gr; g.fillRect(-64, -64, 128, 128);
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
export function glow() {
  const t = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
// a tiny framed picture, for the walls
export function picture(seed) {
  return canvasTex(128, 96, (g, w, h) => {
    const R = rng(seed), sk = g.createLinearGradient(0, 0, 0, h); sk.addColorStop(0, hsl(200 + R() * 30, 50, 65)); sk.addColorStop(1, hsl(30 + R() * 30, 60, 75)); g.fillStyle = sk; g.fillRect(0, 0, w, h);
    g.fillStyle = hsl(100 + R() * 40, 30, 30); g.beginPath(); g.moveTo(0, h * .7); for (let x = 0; x <= w; x += 8) g.lineTo(x, h * (.55 + R() * .15)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; g.strokeRect(0, 0, w, h);
  });
}
export function tvScreen() {
  return canvasTex(256, 144, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#173a6a'); gr.addColorStop(1, '#0a1428'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#ffd23f'; g.font = '900 28px Arial Black,Arial'; g.textAlign = 'center'; g.fillText('DUECK TV', w / 2, h / 2 + 4); g.fillStyle = '#fff8'; g.font = '700 12px Arial'; g.fillText('the duck is safe. probably.', w / 2, h / 2 + 26);
  });
}
// gas fire: a row of flames on black, used as both colour and see-through mask
export function fire() {
  const t = canvasTex(128, 64, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const R = rng(151);
    for (let i = 0; i < 14; i++) { const x = 8 + i * 8.5 + R() * 4, fh = 26 + R() * 26, gr = g.createLinearGradient(0, h, 0, h - fh); gr.addColorStop(0, '#ffb040'); gr.addColorStop(0.15, '#ff8a10'); gr.addColorStop(0.6, '#e04a00'); gr.addColorStop(1, 'rgba(120,20,0,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 6, h - 6); g.quadraticCurveTo(x - 5, h - fh * 0.5, x + (R() - 0.5) * 4, h - fh); g.quadraticCurveTo(x + 5, h - fh * 0.5, x + 6, h - 6); g.fill(); }
    g.fillStyle = '#3a2a20'; g.fillRect(0, h - 7, w, 7); g.fillStyle = '#5a4030'; for (let i = 0; i < 5; i++) g.fillRect(4 + i * 25, h - 11, 20, 6);
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
// a soft, lumpy puff of smoke
export function smokePuff() {
  const t = canvasTex(128, 128, (g) => {
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * 6.283, r = Math.random() * 26, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, s = 22 + Math.random() * 20;
      const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
