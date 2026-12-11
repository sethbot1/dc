// The house, built from the photos: a greige-sided suburban two-storey with a front porch on white columns, a front gable on
// the left wing, two dormers on the middle, and the garage wing on the right with its own gable. Brown shingles, dark shutters,
// white trim, a long fresh-black driveway, a weeping willow, a young maple in the rock bed and a big lawn. Inside: the living
// room with the stacked-stone fireplace and leather couches, the maple kitchen with burgundy walls and the steel fridge, the
// garage, two bedrooms, and the bonus room upstairs under the sloped ceiling, where the Golden Dueck sits.
//
// Everything that blocks is an axis-aligned box in W.boxes: P = blocks people, R = blocks bullets and sight.
// x runs left to right as you face the house from the street, z comes toward the street, y is up. Metres.
import * as THREE from 'three';
import { Kit, worldUV, rng, mergeGeometries, clamp } from './util.js';
import * as TX from './textures.js';

export const RZ = 8;   // how far the garage wing reaches toward the street (the middle's front is z = 0)
export const F0 = 0.35, F1 = 3.25;          // ground floor and upstairs floor heights
const C0 = 3.0;                              // ground-floor ceiling
export const uTime = { value: 0 };

function std(o) { return new THREE.MeshStandardMaterial(o); }
function windy(mat, amp = 0.06, freq = 1.6) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wp = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 wp = vec3(0.0);
      #endif
      float sway = sin(uTime * ${freq.toFixed(2)} + wp.x * 0.35 + wp.z * 0.27) + 0.4 * sin(uTime * ${(freq * 2.3).toFixed(2)} + wp.x);
      float k = ${amp.toFixed(3)} * WINDK;
      transformed.x += sway * k; transformed.z += cos(uTime * ${(freq * 0.8).toFixed(2)} + wp.z * 0.3) * k * 0.6;`);
    if (mat.userData.tweak) mat.userData.tweak(sh);
  };
  mat.customProgramCacheKey = () => 'windy' + amp + '_' + freq + '_' + (mat.userData.key || '');
  return mat;
}

export function buildWorld(scene, lowEnd) {
  const T = {
    siding: TX.siding(), shingles: TX.shingles(), grass: TX.grass(), asph: TX.asphalt(true), street: TX.asphalt(false), conc: TX.concrete(),
    gravel: TX.gravel(), mulch: TX.mulch(), stone: TX.stone(), carpet: TX.carpet(), tile: TX.tile(), wood: TX.woodFloor(), maple: TX.maple(),
    paint: TX.paint(), leather: TX.leather(), gdoor: TX.garageDoor(), louver: TX.louvers(), bead: TX.beadboard(),
  };
  // material key -> [material, tile size in metres for world UVs]
  const M = {
    siding: [std({ color: '#857a64', map: T.siding, bumpMap: T.siding, bumpScale: 1.5, roughness: 0.72 }), 1.2],
    sidingW: [std({ color: '#e8e6e0', map: T.siding, bumpMap: T.siding, bumpScale: 1.5, roughness: 0.7 }), 1.2],
    trim: [std({ color: '#f2f0e8', roughness: 0.45 }), 1],
    shutter: [std({ color: '#4b2520', map: T.louver, roughness: 0.55 }), 0.5],
    roof: [std({ color: '#ffffff', map: T.shingles, bumpMap: T.shingles, bumpScale: 2, roughness: 0.92 }), 1.6],
    roofW: [std({ color: '#8a8a8a', map: T.shingles, roughness: 0.9 }), 1.6],
    dry: [std({ color: '#efebe2', map: T.paint, roughness: 0.9 }), 2],
    found: [std({ color: '#a09c93', map: T.conc, roughness: 0.95 }), 2],
    conc: [std({ color: '#ffffff', map: T.conc, roughness: 0.9 }), 3],
    asph: [std({ color: '#ffffff', map: T.asph, roughness: 0.55 }), 4],
    street: [std({ color: '#ffffff', map: T.street, roughness: 0.85 }), 6],
    gravel: [std({ color: '#ffffff', map: T.gravel, roughness: 0.9 }), 1.4],
    mulch: [std({ color: '#ffffff', map: T.mulch, roughness: 1 }), 1.5],
    stone: [std({ color: '#ffffff', map: T.stone, bumpMap: T.stone, bumpScale: 3, roughness: 0.9 }), 1.3],
    carpet: [std({ color: '#ffffff', map: T.carpet, roughness: 1 }), 1],
    carpetB: [std({ color: '#c7c0d6', map: T.carpet, roughness: 1 }), 1],
    tile: [std({ color: '#ffffff', map: T.tile, roughness: 0.35 }), 0.9],
    wood: [std({ color: '#ffffff', map: T.wood, roughness: 0.45 }), 1.6],
    maple: [std({ color: '#ffffff', map: T.maple, roughness: 0.5 }), 0.7],
    tan: [std({ color: '#b99f7d', map: T.paint, roughness: 0.85 }), 2],
    burg: [std({ color: '#701c22', map: T.paint, roughness: 0.8 }), 2],
    beige: [std({ color: '#ddd0bb', map: T.paint, roughness: 0.85 }), 2],
    blue: [std({ color: '#a8b8c6', map: T.paint, roughness: 0.85 }), 2],
    sage: [std({ color: '#b2bb98', map: T.paint, roughness: 0.85 }), 2],
    gwall: [std({ color: '#d9d7d0', map: T.paint, roughness: 0.95 }), 2],
    gdoor: [std({ color: '#ffffff', map: T.gdoor, roughness: 0.6 }), 2.3],
    bead: [std({ color: '#ffffff', map: T.bead, roughness: 0.7 }), 0.5],
    counter: [std({ color: '#1d1e21', roughness: 0.42, metalness: 0.05 }), 1],
    steel: [std({ color: '#cfd2d6', roughness: 0.28, metalness: 1 }), 1],
    black: [std({ color: '#121214', roughness: 0.5 }), 1],
  };
  const VC = std({ vertexColors: true, roughness: 0.62 });
  const VCL = std({ vertexColors: true, roughness: 0.42, map: T.leather });          // leather
  const VCM = std({ vertexColors: true, roughness: 0.25, metalness: 0.85 });         // metal bits
  const glassMat = new THREE.MeshPhysicalMaterial({ color: '#9db4c4', metalness: 0, roughness: 0.04, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 });
  const darkGlass = std({ color: '#1d2830', roughness: 0.08, metalness: 0.6, envMapIntensity: 1.4 });

  const G = new Map(), boxes = [], glass = [], lights = [];
  const put = (key, g) => { if (g.index) g = g.toNonIndexed(); let a = G.get(key); if (!a) G.set(key, a = []); a.push(g); };
  function bx(key, x0, y0, z0, x1, y1, z1, col) {
    if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0]; if (z1 < z0) [z0, z1] = [z1, z0];
    if (key) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); worldUV(g, M[key][1]); put(key, g); }
    if (col) { const b = { x0, y0, z0, x1, y1, z1, P: col.includes('P'), R: col.includes('R'), on: true }; boxes.push(b); return b; }
  }
  // rectangles of a wall around its holes, in (along, up) coordinates
  function rects(a0, a1, y0, y1, holes = []) {
    const out = []; let a = a0;
    for (const h of [...holes].sort((p, q) => p.a0 - q.a0)) {
      const h0 = Math.max(h.a0, a0), h1 = Math.min(h.a1, a1); if (h1 <= h0) continue;
      if (h0 > a) out.push([a, h0, y0, y1]);
      const hy0 = Math.max(h.y0, y0), hy1 = Math.min(h.y1, y1);
      if (hy0 > y0) out.push([h0, h1, y0, Math.min(hy0, y1)]);
      if (hy1 < y1) out.push([h0, h1, Math.max(hy1, y0), y1]);
      a = h1;
    }
    if (a < a1) out.push([a, a1, y0, y1]);
    return out.filter(r => r[1] - r[0] > 0.002 && r[3] - r[2] > 0.002);
  }
  // a frame for one wall face: along = a, up = y, d = distance out of the face (negative goes into the wall)
  function face(axis, c, out) {
    return {
      box(key, a0, a1, y0, y1, d0, d1, col) {
        const p0 = c + out * d0, p1 = c + out * d1;
        return axis === 'z' ? bx(key, a0, y0, p0, a1, y1, p1, col) : bx(key, p0, y0, a0, p1, y1, a1, col);
      },
      pt(a, y, d) { return axis === 'z' ? new THREE.Vector3(a, y, c + out * d) : new THREE.Vector3(c + out * d, y, a); },
    };
  }
  // outside wall: siding skin, foundation, interior paint (per stretch), and the collider
  function extWall(axis, c, out, a0, a1, y1, holes, inner, sidingKey = 'siding', y0 = 0) {
    const F = face(axis, c, out);
    for (const r of rects(a0, a1, Math.max(F0, y0), y1, holes)) F.box(sidingKey, r[0], r[1], r[2], r[3], -0.045, 0);
    for (const r of rects(a0 - 0.03, a1 + 0.03, y0, F0, holes)) F.box('found', r[0], r[1], r[2], r[3], -0.06, 0.025);
    for (const r of rects(a0, a1, y0, y1, holes)) F.box(null, r[0], r[1], r[2], r[3], -0.2, 0, 'PR');
    for (const s of inner) for (const r of rects(Math.max(a0, s.a0), Math.min(a1, s.a1), s.y0, s.y1, holes)) F.box(s.k, r[0], r[1], r[2], r[3], -0.2, -0.165);
    // white corner boards at both ends
    F.box('trim', a0 - 0.02, a0 + 0.11, F0, y1, -0.03, 0.025); F.box('trim', a1 - 0.11, a1 + 0.02, F0, y1, -0.03, 0.025);
  }
  // inside wall: a painted skin each side, cased openings
  function intWall(axis, c, a0, a1, y0, y1, holes, kNeg, kPos, t = 0.12) {
    const N = face(axis, c, -1), P = face(axis, c, 1);
    for (const r of rects(a0, a1, y0, y1, holes)) { N.box(kNeg, r[0], r[1], r[2], r[3], 0, t / 2); P.box(kPos, r[0], r[1], r[2], r[3], 0, t / 2); P.box(null, r[0], r[1], r[2], r[3], -t / 2, t / 2, 'PR'); }
    for (const h of holes) {
      for (const s of [N, P]) { s.box('trim', h.a0 - 0.08, h.a0, y0, h.y1 + 0.08, t / 2, t / 2 + 0.02); s.box('trim', h.a1, h.a1 + 0.08, y0, h.y1 + 0.08, t / 2, t / 2 + 0.02); s.box('trim', h.a0 - 0.08, h.a1 + 0.08, h.y1, h.y1 + 0.08, t / 2, t / 2 + 0.02); }
      P.box('trim', h.a0, h.a0 + 0.02, y0, h.y1, -t / 2, t / 2); P.box('trim', h.a1 - 0.02, h.a1, y0, h.y1, -t / 2, t / 2); P.box('trim', h.a0, h.a1, h.y1 - 0.02, h.y1, -t / 2, t / 2);
      // baseboards stop at the opening; draw them on the solid stretches
    }
    for (const r of rects(a0, a1, y0, y0 + 0.1, holes)) { N.box('trim', r[0], r[1], r[2], r[3], t / 2, t / 2 + 0.015); P.box('trim', r[0], r[1], r[2], r[3], t / 2, t / 2 + 0.015); }
  }
  // a window in an outside wall: casing, sill, jambs, muntins, the glass (its own mesh, so it can shatter), shutters, blinds
  function win(axis, c, out, a0, a1, y0, y1, o = {}) {
    const F = face(axis, c, out), w = a1 - a0, h = y1 - y0, cw = 0.1;
    F.box('trim', a0 - cw, a0, y0 - 0.02, y1 + cw, -0.03, 0.03); F.box('trim', a1, a1 + cw, y0 - 0.02, y1 + cw, -0.03, 0.03);
    F.box('trim', a0 - cw - 0.03, a1 + cw + 0.03, y1 + cw - 0.02, y1 + cw + 0.05, -0.03, 0.05);
    F.box('trim', a0 - cw - 0.02, a1 + cw + 0.02, y0 - 0.06, y0, -0.03, 0.07);
    if (!o.deco) {
      F.box('trim', a0, a0 + 0.04, y0, y1, -0.2, 0); F.box('trim', a1 - 0.04, a1, y0, y1, -0.2, 0); F.box('trim', a0, a1, y1 - 0.04, y1, -0.2, 0); F.box('trim', a0, a1, y0, y0 + 0.04, -0.2, 0);
      F.box('trim', a0 - 0.08, a1 + 0.08, y0 - 0.04, y0 + 0.02, -0.26, -0.15);              // inside stool
      if (!o.door) F.box(null, a0, a1, y0, y1, -0.2, 0, 'P');                               // you can't climb through
    }
    // sashes: a middle rail and a grid in the top sash like the photos
    const gd = o.deco ? 0.012 : -0.085;
    F.box('trim', a0, a1, y0 + h * 0.5 - 0.025, y0 + h * 0.5 + 0.025, gd - 0.03, gd + 0.015);
    const cols = o.cols || (w > 1.4 ? 4 : 2);
    if (o.grid !== false) {
      for (let i = 1; i < cols; i++) { const a = a0 + w * i / cols; F.box('trim', a - 0.012, a + 0.012, y0 + h * 0.5, y1, gd - 0.01, gd + 0.012); if (o.grid === 'full') F.box('trim', a - 0.012, a + 0.012, y0, y0 + h * 0.5, gd - 0.01, gd + 0.012); }
      F.box('trim', a0, a1, y0 + h * 0.75 - 0.012, y0 + h * 0.75 + 0.012, gd - 0.01, gd + 0.012);
    }
    if (w > 1.6) F.box('trim', (a0 + a1) / 2 - 0.04, (a0 + a1) / 2 + 0.04, y0, y1, gd - 0.03, gd + 0.015);   // a double window: post in the middle
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.deco ? darkGlass : glassMat);
    const pc = F.pt((a0 + a1) / 2, (y0 + y1) / 2, o.deco ? 0.008 : -0.1);
    gm.position.copy(pc); if (axis === 'x') gm.rotation.y = Math.PI / 2; gm.renderOrder = 2; scene.add(gm);
    if (!o.deco) {
      const b = axis === 'z' ? { x0: a0, x1: a1, z0: c + out * -0.11, z1: c + out * -0.09 } : { z0: a0, z1: a1, x0: c + out * -0.11, x1: c + out * -0.09 };
      if (b.x1 < b.x0) [b.x0, b.x1] = [b.x1, b.x0]; if (b.z1 < b.z0) [b.z0, b.z1] = [b.z1, b.z0];
      b.y0 = y0; b.y1 = y1; glass.push({ mesh: gm, b, broken: false, door: !!o.door, center: pc });
    }
    if (o.sh) { const sw = Math.min(0.55, w * 0.46); F.box('shutter', a0 - cw - 0.05 - sw, a0 - cw - 0.05, y0 - 0.02, y1 + 0.06, 0, 0.04); F.box('shutter', a1 + cw + 0.05, a1 + cw + 0.05 + sw, y0 - 0.02, y1 + 0.06, 0, 0.04); }
    if (o.blind) F.box('maple', a0 + 0.02, a1 - 0.02, y1 - h * o.blind, y1 - 0.03, -0.24, -0.22);
  }
  // A roof plane. Built with its ridge along z at the origin, then turned and moved. s = which side it falls to.
  function roofSlab(ridgeAxis, rx, rz, yR, half, yE, s, L0, L1, over = 0.4, opt = {}) {
    const th = Math.atan2(yR - yE, half), cs = Math.cos(th), sn = Math.sin(th), slope = (half + over) / cs + 0.06, len = L1 - L0;
    const mk = (key, t, drop) => {
      const g = new THREE.BoxGeometry(slope, t, len);
      const p = g.attributes.position, uv = new Float32Array(p.count * 2), tl = M[key][1];
      for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getZ(i) + (L0 + L1) / 2) / tl; uv[i * 2 + 1] = (-(p.getX(i) + slope / 2) * 1) / tl; }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      // top-surface centre in the canonical frame (ridge at x=0, falling toward +x*s)
      const mx = s * (slope / 2 - 0.06) * cs, my = yR - (slope / 2 - 0.06) * sn;
      g.translate(0, -t / 2 - drop, 0); g.rotateZ(-s * th); g.translate(mx, my, 0);
      return g;
    };
    const parts = [['roof', mk(opt.key || 'roof', 0.09, 0)]];
    if (opt.under) parts.push([opt.under, mk(opt.under, 0.02, 0.2)]);
    // fascia board along the eave
    const fx = s * (half + over), fy = yE - over * (yR - yE) / half;
    const fg = new THREE.BoxGeometry(0.05, 0.22, len); fg.translate(fx, fy - 0.08, 0); worldUV(fg, 1); parts.push(['trim', fg]);
    for (const [key, g] of parts) {
      if (ridgeAxis === 'x') g.rotateY(Math.PI / 2);
      g.translate(rx, 0, rz + (ridgeAxis === 'z' ? (L0 + L1) / 2 : 0));
      if (ridgeAxis === 'x') g.translate((L0 + L1) / 2, 0, 0);
      put(key, g);
    }
  }
  // gable triangle of siding (above the wall plates)
  function gable(axis, c, out, a0, a1, yb, yt, key = 'siding') {
    const sh = new THREE.Shape(); sh.moveTo(a0, yb); sh.lineTo(a1, yb); sh.lineTo((a0 + a1) / 2, yt); sh.lineTo(a0, yb);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.045, bevelEnabled: false });
    if (axis === 'z') g.translate(0, 0, out > 0 ? c - 0.045 : c);
    else { g.rotateY(-Math.PI / 2); g.translate(out > 0 ? c : c + 0.045, 0, 0); }
    worldUV(g, M[key][1]); put(key, g);
    // rake boards up both edges
    const len = Math.hypot((a1 - a0) / 2, yt - yb), ang = Math.atan2(yt - yb, (a1 - a0) / 2);
    for (const sgn of [-1, 1]) {
      const rg = new THREE.BoxGeometry(len + 0.3, 0.2, 0.06); rg.rotateZ(sgn < 0 ? ang : -ang);
      rg.translate((a0 + a1) / 2 + sgn * (a1 - a0) / 4, (yb + yt) / 2 - 0.05, 0);
      if (axis === 'z') rg.translate(0, 0, c + out * 0.05); else { rg.rotateY(-Math.PI / 2); rg.translate(c + out * 0.05, 0, 0); }
      worldUV(rg, 1); put('trim', rg);
    }
  }

  // ===================== GROUND =====================
  const ground = new THREE.PlaneGeometry(400, 400, 100, 100); ground.rotateX(-Math.PI / 2);
  { // patchy lawn: greener near the house, drier in the sun like the photo's right side
    const p = ground.attributes.position, col = new Float32Array(p.count * 3), R = rng(5);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const n = Math.sin(x * 0.13 + 1.3) * Math.cos(z * 0.11) * 0.5 + Math.sin(x * 0.041 - z * 0.057) * 0.5 + (R() - 0.5) * 0.15;
      const dry = clamp(0.35 + n * 0.45 + (x > 0 && z > 4 && z < 34 ? 0.25 : 0), 0, 1);
      col[i * 3] = 0.8 + dry * 0.55; col[i * 3 + 1] = 0.95 + dry * 0.12; col[i * 3 + 2] = 0.75 + dry * 0.05;
    }
    ground.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const u = ground.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, p.getX(i) / 3, p.getZ(i) / 3);
  }
  const gm = new THREE.Mesh(ground, std({ map: T.grass, vertexColors: true, roughness: 0.95, color: '#a9b98f' })); gm.receiveShadow = true; scene.add(gm);
  function flat(key, pts, y) {
    const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ShapeGeometry(sh, 12); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); worldUV(g, M[key][1]); put(key, g);
  }
  // street, curb and the driveway (straight from the street, flaring out wide in front of the porch, like the photo)
  bx('street', -200, -0.05, 34.8, 200, 0.012, 46);
  bx('conc', -200, 0, 34.5, 200, 0.08, 34.8);
  bx('conc', -200, 0, 46, 200, 0.08, 46.3);
  flat('asph', [[-5.7, 34.6], [-1.1, 34.6], [-0.9, 13], [-0.35, 6], [-0.35, 2.8], [-10.7, 2.8], [-10.9, 5.2], [-6.8, 9.5], [-6.0, 14]], 0.016);
  flat('asph', [[15.1, 34.6], [19.6, 34.6], [19.6, -9.9], [13.05, -9.9], [13.05, -3.0], [15.1, 0.2]], 0.016);
  // the rock bed along the front of the middle and garage, with black edging, and a mulch ring under the willow
  const bedPts = []; for (let i = 0; i <= 24; i++) { const t = i / 24, x = -0.2 + t * 13.4; bedPts.push([x, x < 5 ? 3.0 + (x + 0.2) / 5.2 * 1.6 + Math.sin(t * 7) * 0.15 : RZ + 1.7 + Math.sin(t * 9) * 0.2]); }
  flat('gravel', [[-0.2, 0.1], ...bedPts, [13.2, RZ], [5, RZ], [5, 0.1]], 0.03);
  for (let i = 0; i < bedPts.length - 1; i++) { const [xa, za] = bedPts[i], [xb, zb] = bedPts[i + 1], g = new THREE.BoxGeometry(Math.hypot(xb - xa, zb - za) + 0.02, 0.07, 0.04); g.rotateY(-Math.atan2(zb - za, xb - xa)); g.translate((xa + xb) / 2, 0.035, (za + zb) / 2); worldUV(g, 1); put('black', g); }
  { const ring = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; ring.push([-14 + Math.cos(a) * 1.6, 6 + Math.sin(a) * 1.6]); } flat('mulch', ring, 0.025); }
  // back patio
  bx('conc', -2.2, 0, -13.6, 5.2, F0 - 0.05, -10, 'PR');

  // ===================== HOUSE SHELL =====================
  // L wing x[-10,-3] two storeys, C middle x[-3,5] storey and a half, R garage x[5,13] sticking out to z=RZ
  const LE = 5.8, CE = 4.3, RE = 3.6, LR = 8.95, CR = 8.55, RR = 7.2;
  const inL0 = [{ a0: -10, a1: -3, y0: F0, y1: C0, k: 'tan' }];
  // FRONT of L and C (z = 0)
  const frontHoles = [
    { a0: -7.5, a1: -5.0, y0: 0.95, y1: 2.45 },                              // big porch window
    { a0: -8.35, a1: -7.35, y0: 3.75, y1: 5.2 }, { a0: -5.75, a1: -4.75, y0: 3.75, y1: 5.2 },
    { a0: -1.9, a1: -1.0, y0: F0, y1: 2.45 },                                // front door
    { a0: 2.1, a1: 3.5, y0: 0.95, y1: 2.45 },
  ];
  extWall('z', 0, 1, -10, -3, LE, frontHoles, [...inL0, { a0: -10, a1: -3, y0: F1, y1: 5.75, k: 'blue' }]);
  extWall('z', 0, 1, -3, 5, CE, frontHoles, [{ a0: -3, a1: 5, y0: F0, y1: C0, k: 'beige' }]);
  win('z', 0, 1, -7.5, -5.0, 0.95, 2.45, { blind: 0.3, cols: 4 });
  win('z', 0, 1, -8.35, -7.35, 3.75, 5.2, { sh: 1 }); win('z', 0, 1, -5.75, -4.75, 3.75, 5.2, { sh: 1 });
  win('z', 0, 1, 2.1, 3.5, 0.95, 2.45, { sh: 1, cols: 3 });
  // FRONT of R: the garage wing sticks out past the porch (z = RZ), with a side return facing the maple
  const rFront = [{ a0: 6.2, a1: 7.3, y0: 0.95, y1: 2.45 }, { a0: 10.7, a1: 11.8, y0: 0.95, y1: 2.45 }];
  extWall('z', RZ, 1, 5, 13, RE, rFront, [{ a0: 5, a1: 13, y0: 0.1, y1: C0, k: 'gwall' }], 'siding', 0);
  win('z', RZ, 1, 6.2, 7.3, 0.95, 2.45, { sh: 1 }); win('z', RZ, 1, 10.7, 11.8, 0.95, 2.45, { sh: 1 });
  extWall('x', 5, -1, 0, RZ, RE, [{ a0: 2.0, a1: 3.1, y0: 0.95, y1: 2.45 }, { a0: 5.2, a1: 6.3, y0: 0.95, y1: 2.45 }], [{ a0: 0, a1: RZ, y0: 0.1, y1: C0, k: 'gwall' }], 'siding', 0);
  win('x', 5, -1, 2.0, 3.1, 0.95, 2.45, { sh: 1 }); win('x', 5, -1, 5.2, 6.3, 0.95, 2.45, { sh: 1 });
  // BACK (z = -10)
  const backHoles = [
    { a0: -8.0, a1: -6.8, y0: 1.3, y1: 2.35 }, { a0: -7.2, a1: -6.2, y0: 3.75, y1: 5.2 },
    { a0: -2.4, a1: -1.4, y0: 1.1, y1: 2.35 }, { a0: 0.8, a1: 2.8, y0: F0, y1: 2.45 },   // kitchen window, the slider
    { a0: 8.4, a1: 9.4, y0: 1.2, y1: 2.2 },
  ];
  extWall('z', -10, -1, -10, -3, LE, backHoles, [{ a0: -10, a1: -3, y0: F0, y1: C0, k: 'burg' }, { a0: -10, a1: -3, y0: F1, y1: 5.75, k: 'sage' }]);
  extWall('z', -10, -1, -3, 5, CE, backHoles, [{ a0: -3, a1: 5, y0: F0, y1: C0, k: 'burg' }]);
  extWall('z', -10, -1, 5, 13, RE, backHoles, [{ a0: 5, a1: 13, y0: 0.1, y1: C0, k: 'gwall' }], 'siding', 0);
  win('z', -10, -1, -8.0, -6.8, 1.3, 2.35, { blind: 0.35 }); win('z', -10, -1, -7.2, -6.2, 3.75, 5.2, { sh: 1 });
  win('z', -10, -1, -2.4, -1.4, 1.1, 2.35, {}); win('z', -10, -1, 8.4, 9.4, 1.2, 2.2, { grid: false });
  win('z', -10, -1, 0.8, 2.8, F0, 2.45, { door: true, grid: false });       // the sliding door: shoot it and walk in
  // WEST side of L (x = -10)
  const westHoles = [{ a0: -1.3, a1: -0.5, y0: 1.0, y1: 2.45 }, { a0: -8.6, a1: -7.6, y0: 1.3, y1: 2.35 }, { a0: -2.9, a1: -2.0, y0: 3.75, y1: 5.2 }, { a0: -8.0, a1: -7.1, y0: 3.75, y1: 5.2 }];
  extWall('x', -10, -1, -10, 0, LE, westHoles, [{ a0: -5, a1: 0, y0: F0, y1: C0, k: 'tan' }, { a0: -10, a1: -5, y0: F0, y1: C0, k: 'burg' }, { a0: -5, a1: 0, y0: F1, y1: 5.75, k: 'blue' }, { a0: -10, a1: -5, y0: F1, y1: 5.75, k: 'sage' }]);
  for (const h of westHoles) win('x', -10, -1, h.a0, h.a1, h.y0, h.y1, { blind: h.y0 < 2 ? 0.3 : 0 });
  // EAST side of R (x = 13): the open garage door
  extWall('x', 13, 1, -10, RZ, RE, [{ a0: -9.2, a1: -3.6, y0: 0.1, y1: 2.4 }], [{ a0: -10, a1: RZ, y0: 0.1, y1: C0, k: 'gwall' }], 'siding', 0);
  { const F = face('x', 13, 1); F.box('trim', -9.35, -9.2, 0.1, 2.5, -0.2, 0.03); F.box('trim', -3.6, -3.45, 0.1, 2.5, -0.2, 0.03); F.box('trim', -9.35, -3.45, 2.4, 2.55, -0.2, 0.03); }
  bx('gdoor', 10.4, 2.42, -9.15, 12.95, 2.47, -3.65);                     // the door, rolled up under the ceiling
  bx('black', 10.4, 2.47, -6.5, 12.9, 2.52, -6.3);
  // the C gables stand above the lower roofs at both ends; the wing gables face front and back
  gable('z', 0, 1, -10.0, -3.0, LE, LR); gable('z', -10, -1, -10.0, -3.0, LE, LR);
  gable('z', RZ, 1, 5.0, 13.0, RE, RR); gable('z', -10, -1, 5.0, 13.0, RE, RR);
  gable('x', 5, 1, -10, 0, CE, CR); gable('x', -3, -1, -10, 0, CE, CR);
  win('z', 0, 1, -6.9, -6.1, 7.0, 7.8, { deco: 1, grid: false }); bx('shutter', -6.85, 7.05, 0.02, -6.15, 7.75, 0.06);   // the louvred attic vent
  win('z', RZ, 1, 8.5, 9.5, 4.3, 5.5, { deco: 1 });                                                                       // garage gable window
  // roofs
  roofSlab('z', -6.5, 0, LR, 3.5, LE, -1, -10.4, 0.4, 0.4);
  roofSlab('z', -6.5, 0, LR, 3.5, LE, 1, -10.4, 0.4, 0.0);
  roofSlab('x', 0, -5, CR, 5, CE, -1, -3.0, 5.35, 0.4, { under: 'dry' });    // falls to the front (z+)... see below
  roofSlab('x', 0, -5, CR, 5, CE, 1, -3.0, 5.35, 0.4, { under: 'dry' });
  roofSlab('z', 9, 0, RR, 4, RE, -1, -10.35, RZ + 0.35, 0.0);
  roofSlab('z', 9, 0, RR, 4, RE, 1, -10.35, RZ + 0.35, 0.35);
  // dormers on the front slope of the middle, like the photo
  for (const xc of [-0.6, 2.2]) {
    const zf = -0.45, yb = CE + 0.85 * -zf, yt = 6.15, zb = -(yt - CE) / 0.85, hw = 0.62;
    bx('siding', xc - hw, yb - 0.05, zf - 0.04, xc + hw, yt, zf);
    for (const sx of [-1, 1]) { const sh = new THREE.Shape(); sh.moveTo(zf, yb - 0.05); sh.lineTo(zf, yt); sh.lineTo(zb, yt); sh.lineTo(zf, yb - 0.05); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }); g.rotateY(-Math.PI / 2); g.translate(xc + sx * hw + (sx > 0 ? 0 : 0.04), 0, 0); worldUV(g, 1.2); put('siding', g); }
    gable('z', zf, 1, xc - hw - 0.02, xc + hw + 0.02, yt, yt + 0.55);
    roofSlab('z', xc, 0, yt + 0.55, hw, yt, -1, zb - 0.1, zf + 0.18, 0.12); roofSlab('z', xc, 0, yt + 0.55, hw, yt, 1, zb - 0.1, zf + 0.18, 0.12);
    win('z', zf, 1, xc - 0.38, xc + 0.38, yb + 0.25, yt - 0.18, { deco: 1, cols: 2 });
  }
  // the porch: slab, square white columns, beam, beadboard ceiling, shed roof
  bx('conc', -10.15, 0, 0, -0.45, F0, 2.75, 'PR');
  for (const x of [-9.85, -7.0, -4.1, -0.75]) { bx('trim', x - 0.11, F0, 2.34, x + 0.11, 2.9, 2.56, 'PR'); bx('trim', x - 0.15, F0, 2.3, x + 0.15, F0 + 0.18, 2.6); bx('trim', x - 0.15, 2.75, 2.3, x + 0.15, 2.9, 2.6); }
  bx('trim', -10.15, 2.9, 2.3, -0.45, 3.12, 2.62);
  bx('bead', -10.15, 3.08, 0, -0.45, 3.12, 2.6);
  roofSlab('x', 0, 0, 3.62, 2.6, 3.15, -1, -10.25, -0.35, 0.3);
  // front door: white panel door on a hinge, a black lantern beside it, house numbers on the column
  const door = new THREE.Group(); door.position.set(-1.9, F0, -0.1); scene.add(door);
  { const k = new Kit(); k.box(0.9, 2.1, 0.05, '#ece9e1', 0.45, 1.05, 0); for (const [y, h] of [[0.55, 0.7], [1.55, 0.8]]) for (const x of [0.25, 0.65]) { k.box(0.3, h, 0.02, '#ddd9ce', x, y, 0.03); k.box(0.3, h, 0.02, '#ddd9ce', x, y, -0.03); } k.sph(0.035, '#c9a45a', 0.8, 1.0, 0.06); k.sph(0.035, '#c9a45a', 0.8, 1.0, -0.06); k.box(0.05, 0.08, 0.03, '#c9a45a', 0.8, 1.12, 0.06); const m = k.mesh(VCM); m.castShadow = true; door.add(m); }
  const doorBox = bx(null, -1.9, F0, -0.18, -1.0, 2.45, -0.02, 'PR');
  bx('trim', -2.0, F0, -0.2, -1.9, 2.55, 0.03); bx('trim', -1.0, F0, -0.2, -0.9, 2.55, 0.03); bx('trim', -2.0, 2.45, -0.2, -0.9, 2.55, 0.03);
  { const k = new Kit(); k.box(0.16, 0.26, 0.14, '#18181a', 0, 0, 0); k.box(0.11, 0.18, 0.1, '#ffe2a0', 0, 0, 0.03); k.cone(0.13, 0.08, '#18181a', 0, 0.17, 0, 4); const m = k.mesh(std({ vertexColors: true, roughness: 0.5, emissive: '#3a2a10' })); m.position.set(-2.25, 1.85, 0.1); scene.add(m); }
  { const k = new Kit(); k.box(0.02, 0.12, 0.09, '#111', 0, 0, 0); k.box(0.02, 0.12, 0.09, '#111', 0, 0, 0.12); const m = k.mesh(VC); m.position.set(-0.63, 2.4, 2.42); scene.add(m); }
  // porch furniture: two Adirondack chairs, a little bistro set, hanging flower baskets
  for (const [x, ry] of [[-8.7, 0.25], [-7.65, -0.15]]) {
    const k = new Kit(), c = '#1c2420';
    for (let i = 0; i < 6; i++) k.box(0.09, 0.03, 0.55, c, -0.25 + i * 0.1, 0.38, 0.02, -0.12);
    for (let i = 0; i < 6; i++) k.box(0.08, 0.75, 0.025, c, -0.25 + i * 0.1, 0.78, -0.33 - (i % 2 ? 0.01 : 0), -0.35);
    for (const s of [-1, 1]) { k.box(0.12, 0.025, 0.62, c, s * 0.38, 0.6, 0.02); k.box(0.04, 0.6, 0.04, c, s * 0.38, 0.3, 0.27); k.box(0.04, 0.4, 0.04, c, s * 0.3, 0.2, -0.22); }
    const m = k.mesh(VC); m.position.set(x, F0, 1.3); m.rotation.y = ry; m.castShadow = true; scene.add(m); bx(null, x - 0.45, F0, 0.95, x + 0.45, F0 + 0.7, 1.65, 'P');
  }
  { const k = new Kit(); k.cyl(0.3, 0.3, 0.03, '#2a2a2a', 0, 0.72, 0, 20); k.cyl(0.02, 0.02, 0.7, '#2a2a2a', 0, 0.36, 0); k.cyl(0.2, 0.22, 0.02, '#2a2a2a', 0, 0.01, 0);
    for (const s of [-1, 1]) { k.cyl(0.2, 0.2, 0.03, '#c9c9c4', s * 0.6, 0.45, 0, 14); for (const a of [0, 1.6, 3.2, 4.8]) k.cyl(0.012, 0.012, 0.45, '#c9c9c4', s * 0.6 + Math.cos(a) * 0.15, 0.22, Math.sin(a) * 0.15); k.box(0.36, 0.4, 0.03, '#c9c9c4', s * 0.6 + s * 0.17, 0.66, 0, 0, Math.PI / 2); }
    const m = k.mesh(VCM); m.position.set(-5.2, F0, 1.5); m.castShadow = true; scene.add(m); bx(null, -6.0, F0, 1.2, -4.4, F0 + 0.75, 1.8, 'P'); }
  for (const x of [-7.0, -4.1]) { const k = new Kit(); k.cyl(0.004, 0.004, 0.4, '#222', 0, -0.2, 0); k.cyl(0.2, 0.13, 0.18, '#3a2a1e', 0, -0.48, 0); const R = rng(x * 9 | 0); for (let i = 0; i < 26; i++) { const a = R() * 6.3, d = R() * 0.2; k.sph(0.06 + R() * 0.04, i % 3 ? '#3f7a2a' : (R() < .5 ? '#e05a9a' : '#f2f2f2'), Math.cos(a) * d, -0.38 + R() * 0.12 - (d > 0.15 ? R() * 0.2 : 0), Math.sin(a) * d, 1, 1, 1, 6); } const m = k.mesh(VC); m.position.set(x, 2.9, 2.2); scene.add(m); }

  // ===================== FLOORS & CEILINGS =====================
  bx('found', -10, 0, -10, 5, F0 - 0.05, 0, 'PR');
  bx('carpet', -10, F0 - 0.05, -5, -3, F0, 0);
  bx('wood', -3, F0 - 0.05, -5, 5, F0, 0);
  bx('tile', -10, F0 - 0.05, -10, 5, F0, -5);
  bx('conc', 5, 0, -10, 13, 0.1, RZ, 'PR');
  // upstairs floor, with the stairwell hole x[0.4,4.0] z[-4.9,-3.8]
  const slab = (x0, z0, x1, z1, fin) => { bx('dry', x0, C0, z0, x1, F1 - 0.05, z1, 'PR'); bx(fin, x0, F1 - 0.05, z0, x1, F1, z1); };
  slab(-10, -10, -3, 0, 'carpet'); slab(-3, -10, 0.4, 0, 'carpetB'); slab(0.4, -10, 4.0, -4.9, 'carpetB'); slab(0.4, -3.8, 4.0, 0, 'carpetB'); slab(4.0, -10, 5, 0, 'carpetB');
  bx('dry', 5, C0, -10, 13, 3.08, RZ, 'R');                               // garage ceiling
  bx('dry', -10, 5.75, -10, -3, 5.83, 0, 'R');                            // bedroom ceilings
  bx('dry', -3, 5.75, -8.15, 5, 5.82, -1.85, 'R');                        // bonus room flat ceiling
  bx(null, -3, 4.62, -1.85, 5, 5.8, -0.6, 'R'); bx(null, -3, 4.62, -9.4, 5, 5.8, -8.15, 'R');   // the sloped bits, for sight lines

  // ===================== INSIDE WALLS =====================
  // ground floor
  intWall('x', -3, -5, 0, F0, C0, [{ a0: -3.8, a1: -1.4, y0: F0, y1: 2.45 }], 'tan', 'beige');
  intWall('z', -5, -10, -3, F0, C0, [{ a0: -7, a1: -4, y0: F0, y1: 2.45 }], 'burg', 'tan');
  intWall('z', -5, -3, 5, F0, C0, [{ a0: -2.5, a1: -0.5, y0: F0, y1: 2.45 }], 'burg', 'beige');
  intWall('x', 5, -10, -5, 0.1, C0, [{ a0: -8.8, a1: -7.9, y0: 0.1, y1: 2.15 }], 'burg', 'gwall'); intWall('x', 5, -5, 0, 0.1, C0, [], 'beige', 'gwall');
  // upstairs
  intWall('x', -3, -10, 0, F1, 5.75, [{ a0: -3.4, a1: -2.5, y0: F1, y1: F1 + 2.1 }], 'blue', 'beige');
  intWall('z', -5, -10, -3, F1, 5.75, [{ a0: -5.0, a1: -4.1, y0: F1, y1: F1 + 2.1 }], 'sage', 'blue');
  intWall('z', -0.6, -3, 5, F1, 4.62, [], 'beige', 'beige');              // knee walls under the slopes
  intWall('z', -9.4, -3, 5, F1, 4.62, [], 'beige', 'beige');
  intWall('x', 4.94, -10, 0, F1, 5.75, [], 'beige', 'beige');
  // the stairs: 15 steps rising toward the garage side, then a landing; railings round the hole upstairs
  const NS = 15, SX0 = 0.4, SX1 = 4.0, RUN = (SX1 - SX0) / NS, RISE = (F1 - F0) / NS;
  for (let i = 0; i < NS; i++) {
    const x0 = SX0 + i * RUN, top = F0 + RISE * (i + 1);
    bx(null, x0, F0, -4.9, SX1, top, -3.8, 'PR');
    bx('wood', x0, top - 0.04, -4.9, x0 + RUN + 0.02, top, -3.8);
    bx('trim', x0, top - RISE, -3.82, x0 + RUN, top - 0.04, -3.8);
    bx('trim', x0 - 0.005, top - RISE, -4.9, x0 + 0.015, top - 0.04, -3.82);
  }
  
  { const sh = new THREE.Shape(); sh.moveTo(SX0, F0); sh.lineTo(SX1, F0); sh.lineTo(SX1, F1 - 0.1); sh.lineTo(SX0, F0); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }); g.translate(0, 0, -3.8); worldUV(g, 2); put('beige', g); }
  const rail = (x0, z0, x1, z1, y0, y1) => { bx('trim', x0, y1 - 0.06, z0, x1, y1, z1, 'P'); const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.14)); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; bx('trim', x - 0.017, y0, z - 0.017, x + 0.017, y1 - 0.05, z + 0.017); } };
  rail(SX0, -3.8, SX1, -3.7, F1, F1 + 0.95); rail(SX0 - 0.1, -4.9, SX0, -3.7, F1, F1 + 0.95); rail(SX0, -5.0, SX1, -4.9, F1, F1 + 0.95);
  for (let i = 0; i < NS; i += 1) { const x = SX0 + i * RUN + RUN / 2, y = F0 + RISE * (i + 1); bx('trim', x - 0.017, y, -3.86, x + 0.017, y + 0.9, -3.83); }
  { const len = Math.hypot(SX1 - SX0, F1 - F0), g = new THREE.BoxGeometry(len, 0.06, 0.07); g.rotateZ(Math.atan2(F1 - F0, SX1 - SX0)); g.translate((SX0 + SX1) / 2, (F0 + F1) / 2 + 0.95, -3.845); worldUV(g, 1); put('trim', g); }
  bx('trim', SX1 - 0.06, F0, -3.9, SX1 + 0.04, F1 + 1.0, -3.8);
  // baseboard under the knee walls and window trims inside are drawn with the walls

  // ===================== FURNITURE =====================
  const props = new Kit(), leatherKit = new Kit(), metalKit = new Kit();
  const prop = (k, x0, y0, z0, x1, y1, z1, col, c = 'PR') => { k.box(x1 - x0, y1 - y0, z1 - z0, col, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); if (c) bx(null, x0, y0, z0, x1, y1, z1, c); };
  // ---- living room: stacked-stone fireplace on the west wall, mantel, TV, leather sofas, ottoman, lamps, ceiling fan
  bx('stone', -10, F0, -3.6, -9.4, C0, -1.4, 'PR');
  bx('black', -9.42, F0 + 0.25, -3.0, -9.38, F0 + 0.95, -2.0);
  bx('maple', -9.45, 1.72, -3.75, -9.15, 1.8, -1.25);
  bx('conc', -10, F0, -3.9, -9.0, F0 + 0.06, -1.1);
  { const ft = TX.fire(); const fire = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.5), std({ color: '#000', emissive: '#ffffff', emissiveMap: ft, emissiveIntensity: 2.4, transparent: true, alphaMap: ft })); fire.userData.fire = 1; lights.fire = fire; fire.rotation.y = Math.PI / 2; fire.position.set(-9.37, F0 + 0.52, -2.5); scene.add(fire);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.6), std({ map: TX.picture(3), roughness: 0.6 })); pic.rotation.y = Math.PI / 2; pic.position.set(-9.39, 2.2, -2.5); scene.add(pic); }
  const flowers = (x, y, z) => { props.cyl(0.08, 0.06, 0.25, '#7a3a2a', x, y + 0.12, z, 10); for (let i = 0; i < 9; i++) props.sph(0.05, i % 2 ? '#c03a2a' : '#3a6a2a', x + Math.sin(i * 2.1) * 0.12, y + 0.32 + (i % 3) * 0.06, z + Math.cos(i * 2.1) * 0.12, 1, 1, 1, 6); };
  flowers(-9.3, 1.8, -1.9);
  prop(props, -9.95, F0, -4.75, -9.45, F0 + 0.55, -3.75, '#2a1c14');
  { const tv = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.58), std({ map: TX.tvScreen(), emissive: '#ffffff', emissiveMap: TX.tvScreen(), emissiveIntensity: 0.35, roughness: 0.2 })); tv.rotation.y = Math.PI / 2; tv.position.set(-9.6, F0 + 0.95, -4.25); scene.add(tv); props.box(0.06, 0.62, 1.06, '#101010', -9.64, F0 + 0.95, -4.25); }
  const sofa = (x0, z0, x1, z1, faceDir) => {           // faceDir: which way you look sitting on it ('+z','-z','+x','-x')
    leatherKit.box(x1 - x0, 0.42, z1 - z0, '#5a2a1a', (x0 + x1) / 2, F0 + 0.21, (z0 + z1) / 2);
    const along = faceDir[1] === 'z' ? 'x' : 'z', back = faceDir[0] === '+' ? -1 : 1;
    if (along === 'x') { const zb = back < 0 ? z0 + 0.12 : z1 - 0.12; leatherKit.box(x1 - x0, 0.5, 0.24, '#4e2416', (x0 + x1) / 2, F0 + 0.62, zb); for (const x of [x0 + 0.1, x1 - 0.1]) leatherKit.box(0.2, 0.25, z1 - z0, '#4e2416', x, F0 + 0.55, (z0 + z1) / 2); for (let i = 0; i < 3; i++) leatherKit.box((x1 - x0 - 0.4) / 3 - 0.02, 0.12, z1 - z0 - 0.3, '#61301e', x0 + 0.2 + (i + 0.5) * (x1 - x0 - 0.4) / 3, F0 + 0.47, (z0 + z1) / 2 - back * 0.1); }
    else { const xb = back < 0 ? x0 + 0.12 : x1 - 0.12; leatherKit.box(0.24, 0.5, z1 - z0, '#4e2416', xb, F0 + 0.62, (z0 + z1) / 2); for (const z of [z0 + 0.1, z1 - 0.1]) leatherKit.box(x1 - x0, 0.25, 0.2, '#4e2416', (x0 + x1) / 2, F0 + 0.55, z); for (let i = 0; i < 3; i++) leatherKit.box(x1 - x0 - 0.3, 0.12, (z1 - z0 - 0.4) / 3 - 0.02, '#61301e', (x0 + x1) / 2 - back * 0.1, F0 + 0.47, z0 + 0.2 + (i + 0.5) * (z1 - z0 - 0.4) / 3); }
    bx(null, x0, F0, z0, x1, F0 + 0.85, z1, 'PR');
  };
  sofa(-8.6, -0.95, -5.7, -0.12, '-z'); sofa(-9.2, -4.85, -7.3, -4.0, '+z');
  leatherKit.box(0.8, 0.4, 0.8, '#3e1c10', -7.25, F0 + 0.2, -2.55); bx(null, -7.65, F0, -2.95, -6.85, F0 + 0.4, -2.15, 'P');
  leatherKit.box(0.15, 0.06, 0.6, '#7a2a1a', -5.95, F0 + 0.53, -0.6);
  for (const [x, z] of [[-9.3, -0.5], [-5.3, -0.4]]) { props.cyl(0.02, 0.02, 1.45, '#222', x, F0 + 0.73, z); props.cyl(0.15, 0.15, 0.02, '#222', x, F0 + 0.01, z); props.cyl(0.13, 0.2, 0.3, '#efe4c8', x, F0 + 1.5, z, 14); }
  props.box(2.6, 0.01, 1.9, '#7a5a3c', -7.0, F0 + 0.005, -2.6);
  { const k = new Kit(); k.cyl(0.02, 0.02, 0.3, '#555', 0, -0.15, 0); k.cyl(0.12, 0.1, 0.12, '#555', 0, -0.32, 0); k.sph(0.12, '#f4e8c8', 0, -0.42, 0, 1, 0.6, 1); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; k.box(0.6, 0.015, 0.14, '#6b4a2a', Math.cos(a) * 0.4, -0.3, Math.sin(a) * 0.4, 0, -a, 0.08); } const fan = k.mesh(VC); fan.position.set(-6.5, C0, -2.5); scene.add(fan); lights.fan = fan; }
  // ---- foyer: a console table and a mirror
  prop(props, 4.5, F0, -2.6, 4.9, F0 + 0.8, -1.2, '#3a2a1e'); props.box(0.02, 0.9, 0.7, '#c8d6e0', 4.93, 1.7, -1.9);
  flowers(4.7, F0 + 0.8, -1.9);
  // ---- kitchen: maple cabinets on the back and west walls, dark counters, steel fridge, range, microwave, island and stools
  const baseCab = (x0, z0, x1, z1) => { bx('maple', x0, F0, z0, x1, F0 + 0.88, z1, 'PR'); bx('counter', x0 - (z1 - z0 > 0.7 ? 0 : 0.02), F0 + 0.88, z0 - 0.02, x1 + 0.02, F0 + 0.92, z1 + 0.02); };
  baseCab(-9.95, -9.95, -6.1, -9.35); baseCab(-5.1, -9.95, -4.35, -9.35); baseCab(-9.95, -9.35, -9.35, -6.8);
  bx('steel', -6.1, F0, -9.95, -5.12, F0 + 0.9, -9.3, 'PR'); bx('black', -6.1, F0 + 0.9, -9.95, -5.12, F0 + 0.94, -9.35);
  bx('steel', -6.1, F0 + 1.45, -9.95, -5.12, F0 + 1.85, -9.55, 'R');                              // microwave
  bx('black', -5.9, F0 + 1.52, -9.555, -5.45, F0 + 1.78, -9.54);
  bx('steel', -4.3, F0, -9.95, -3.35, F0 + 1.82, -9.2, 'PR');                                     // fridge
  bx('black', -3.83, F0 + 0.1, -9.205, -3.82, F0 + 1.75, -9.19);
  for (const x of [-3.88, -3.77]) bx('steel', x - 0.015, F0 + 0.7, -9.18, x + 0.015, F0 + 1.3, -9.15);
  bx('black', -4.15, F0 + 1.15, -9.2, -3.98, F0 + 1.45, -9.18);
  const upper = (x0, x1) => { bx('maple', x0, F0 + 1.45, -9.95, x1, F0 + 2.3, -9.62); const n = Math.max(1, Math.round((x1 - x0) / 0.45)); for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n; bx('maple', a + 0.03, F0 + 1.49, -9.62, a + (x1 - x0) / n - 0.03, F0 + 2.26, -9.6); } };
  upper(-9.95, -8.15); upper(-6.65, -6.1); upper(-5.1, -4.35); upper(-4.3, -3.35);
  bx('maple', -9.95, F0 + 1.45, -9.35, -9.62, F0 + 2.3, -8.65);
  for (let i = 0; i < 9; i++) { const x0 = -9.95 + i * 0.43; if (x0 > -6.2) break; bx('maple', x0 + 0.03, F0 + 0.08, -9.35, x0 + 0.4, F0 + 0.84, -9.33); }
  bx('steel', -7.75, F0 + 0.86, -9.85, -7.05, F0 + 0.93, -9.45);          // sink
  metalKit.cyl(0.015, 0.015, 0.3, '#ccc', -7.4, F0 + 1.08, -9.85); metalKit.cyl(0.012, 0.012, 0.18, '#ccc', -7.4, F0 + 1.22, -9.76, 8, Math.PI / 2);
  bx('maple', -7.7, F0, -7.7, -5.55, F0 + 0.9, -6.6, 'PR'); bx('counter', -7.85, F0 + 0.9, -7.8, -5.4, F0 + 0.95, -6.3);
  for (const x of [-7.25, -6.6, -5.95]) { props.cyl(0.19, 0.19, 0.06, '#9a6a3a', x, F0 + 0.68, -6.05, 14); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) props.cyl(0.018, 0.018, 0.68, '#7a4a2a', x + a * 0.12, F0 + 0.34, -6.05 + b * 0.12, 6); bx(null, x - 0.2, F0, -6.25, x + 0.2, F0 + 0.7, -5.85, 'P'); }
  props.cyl(0.14, 0.12, 0.1, '#e8d8a8', -6.8, F0 + 1.0, -7.1, 14); for (let i = 0; i < 4; i++) props.sph(0.045, '#ffd23f', -6.8 + Math.sin(i) * 0.06, F0 + 1.07, -7.1 + Math.cos(i) * 0.06, 1.6, 0.8, 1, 6);
  // ---- dining table and chairs by the slider
  prop(props, 1.2, F0 + 0.72, -7.6, 3.0, F0 + 0.76, -6.4, '#5a3a22', 'P');
  for (const [x, z] of [[1.25, -7.55], [2.95, -7.55], [1.25, -6.45], [2.95, -6.45]]) props.box(0.06, 0.72, 0.06, '#4a2e1a', x, F0 + 0.36, z);
  bx(null, 1.2, F0, -7.6, 3.0, F0 + 0.76, -6.4, 'P');
  for (const [x, z, r] of [[1.6, -8.0, 0], [2.6, -8.0, 0], [1.6, -6.0, Math.PI], [2.6, -6.0, Math.PI]]) {
    const k = new Kit(); k.box(0.42, 0.05, 0.42, '#5a3a22', 0, 0.46, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(0.04, 0.46, 0.04, '#4a2e1a', a * 0.18, 0.23, b * 0.18); k.box(0.42, 0.5, 0.04, '#4a2e1a', 0, 0.74, -0.19);
    const m = k.mesh(VC); m.position.set(x, F0, z); m.rotation.y = r; m.castShadow = true; scene.add(m); bx(null, x - 0.22, F0, z - 0.22, x + 0.22, F0 + 0.5, z + 0.22, 'P');
  }
  // ---- garage: a silver sedan, shelves, a workbench, the water heater
  { const k = new Kit(), body = '#9aa1a8';
    k.box(4.5, 0.62, 1.8, body, 0, 0.6, 0); k.box(2.4, 0.55, 1.62, body, -0.15, 1.18, 0); k.box(2.3, 0.48, 1.64, '#1a2026', -0.15, 1.2, 0);
    k.box(0.05, 0.2, 1.5, '#d8d8d8', 2.26, 0.65, 0); k.box(0.05, 0.2, 1.5, '#7a1010', -2.26, 0.7, 0);
    for (const [x, z] of [[1.45, 0.86], [-1.45, 0.86], [1.45, -0.86], [-1.45, -0.86]]) { k.cyl(0.34, 0.34, 0.24, '#141414', x, 0.34, z, 16, Math.PI / 2); k.cyl(0.2, 0.2, 0.25, '#bfc3c8', x, 0.34, z, 12, Math.PI / 2); }
    const m = k.mesh(std({ vertexColors: true, roughness: 0.25, metalness: 0.6 })); m.position.set(9.3, 0.1, -7.7); m.castShadow = true; scene.add(m);
    bx(null, 7.05, 0.1, -8.6, 11.55, 1.35, -6.8, 'PR'); }
  for (let i = 0; i < 4; i++) bx('maple', 5.3, 0.1 + 0.15 + i * 0.5, -9.95, 8.6, 0.1 + 0.18 + i * 0.5, -9.45);
  for (const x of [5.35, 6.95, 8.55]) bx('black', x - 0.03, 0.1, -9.95, x + 0.03, 2.0, -9.45);
  bx(null, 5.3, 0.1, -9.95, 8.6, 2.0, -9.45, 'PR');
  { const R = rng(77); for (let i = 0; i < 12; i++) { const x = 5.5 + R() * 2.9, y = 0.28 + Math.floor(R() * 4) * 0.5, c = ['#c84a2a', '#2a5ac8', '#e8c84a', '#3a8a3a', '#6a6a6a'][i % 5]; props.box(0.25 + R() * 0.3, 0.2 + R() * 0.2, 0.35, c, x, y + 0.12, -9.7); } }
  prop(props, 5.15, 0.1, -5.2, 5.75, 0.95, -3.2, '#6a4a2a'); for (let i = 0; i < 6; i++) props.box(0.04, 0.2, 0.02, '#888', 5.1, 1.5 + (i % 2) * 0.25, -5 + i * 0.3);
  metalKit.cyl(0.3, 0.3, 1.5, '#d8d8d0', 12.4, 0.85, 0.3); bx(null, 12.1, 0.1, 0, 12.7, 1.6, 0.6, 'PR');
  // ---- bonus room (photo 5): air hockey, sofa and TV, bookcases, a bar table, and the Golden Dueck on its pedestal
  { const k = new Kit(); k.box(1.8, 0.12, 0.9, '#1a1a1a', 0, 0.75, 0); k.box(1.72, 0.01, 0.82, '#f4f4f4', 0, 0.815, 0); k.box(0.01, 0.012, 0.82, '#c02020', 0, 0.82, 0); k.cyl(0.04, 0.04, 0.02, '#c02020', -0.6, 0.83, 0.1); k.cyl(0.04, 0.04, 0.02, '#2040c0', 0.55, 0.83, -0.1);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(0.08, 0.7, 0.08, '#1a1a1a', a * 0.8, 0.35, b * 0.38); k.box(1.8, 0.08, 0.06, '#c02020', 0, 0.62, 0.45); k.box(1.8, 0.08, 0.06, '#c02020', 0, 0.62, -0.45);
    const m = k.mesh(VC); m.position.set(2.5, F1, -2.5); m.castShadow = true; scene.add(m); bx(null, 1.6, F1, -2.95, 3.4, F1 + 0.82, -2.05, 'PR'); }
  sofaUp(-0.6, -7.4, 0.3, -5.4);
  function sofaUp(x0, z0, x1, z1) { leatherKit.box(x1 - x0, 0.42, z1 - z0, '#2e2e34', (x0 + x1) / 2, F1 + 0.21, (z0 + z1) / 2); leatherKit.box(0.24, 0.5, z1 - z0, '#26262c', x1 - 0.12, F1 + 0.62, (z0 + z1) / 2); for (const z of [z0 + 0.1, z1 - 0.1]) leatherKit.box(x1 - x0, 0.25, 0.2, '#26262c', (x0 + x1) / 2, F1 + 0.55, z); bx(null, x0, F1, z0, x1, F1 + 0.85, z1, 'PR'); }
  prop(props, -2.95, F1, -7.0, -2.55, F1 + 0.5, -5.8, '#4a3020');
  { const tv = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.58), std({ map: TX.tvScreen(), emissive: '#fff', emissiveMap: TX.tvScreen(), emissiveIntensity: 0.4 })); tv.rotation.y = Math.PI / 2; tv.position.set(-2.72, F1 + 0.88, -6.4); scene.add(tv); props.box(0.05, 0.62, 1.06, '#101010', -2.76, F1 + 0.88, -6.4); }
  prop(props, -1.7, F1, -6.8, -1.1, F1 + 0.42, -6.0, '#5a3a22');
  for (const z of [-8.9, -8.3]) { prop(props, 4.5, F1, z - 0.28, 4.88, F1 + 1.3, z + 0.28, '#6a4a2a', 'PR'); const R = rng(z * 100 | 0); for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) props.box(0.2, 0.18 + R() * 0.08, 0.05 + R() * 0.03, ['#8a2a2a', '#2a4a8a', '#e8d8b0', '#3a6a3a', '#222'][Math.floor(R() * 5)], 4.62, F1 + 0.15 + s * 0.31, z - 0.2 + i * 0.08); }
  props.cyl(0.32, 0.32, 0.04, '#222', -2.0, F1 + 1.0, -1.6, 16); props.cyl(0.04, 0.04, 1.0, '#222', -2.0, F1 + 0.5, -1.6); props.cyl(0.22, 0.25, 0.03, '#222', -2.0, F1 + 0.015, -1.6);
  for (const [x, z] of [[-2.45, -1.6], [-1.55, -1.6]]) { props.cyl(0.16, 0.16, 0.05, '#2a2a2a', x, F1 + 0.75, z, 12); props.cyl(0.025, 0.025, 0.75, '#888', x, F1 + 0.37, z); }
  bx(null, -2.5, F1, -2.0, -1.5, F1 + 1.0, -1.2, 'P');
  props.box(3.2, 0.01, 2.2, '#6a2a2a', 0.5, F1 + 0.005, -6.4);
  // ---- bedrooms
  const bed = (x0, z0, x1, z1, cover) => { prop(props, x0, F1, z0, x1, F1 + 0.55, z1, '#f4f2ea'); props.box(x1 - x0 - 0.3, 0.06, z1 - z0 + 0.02, cover, (x0 + x1) / 2 + 0.15, F1 + 0.56, (z0 + z1) / 2); props.box(0.1, 1.1, z1 - z0 + 0.1, '#4a2e1a', x0 + 0.05, F1 + 0.55, (z0 + z1) / 2); props.box(0.4, 0.14, 0.6, '#fff', x0 + 0.35, F1 + 0.63, z0 + 0.4); props.box(0.4, 0.14, 0.6, '#fff', x0 + 0.35, F1 + 0.63, z1 - 0.4); };
  bed(-9.95, -3.5, -7.8, -1.5, '#3a5a8a'); prop(props, -9.95, F1, -4.2, -9.45, F1 + 0.55, -3.7, '#4a2e1a'); prop(props, -9.95, F1, -1.3, -9.45, F1 + 0.55, -0.8, '#4a2e1a');
  prop(props, -6.4, F1, -4.9, -4.9, F1 + 0.95, -4.4, '#4a2e1a');
  bed(-9.95, -8.8, -8.4, -7.0, '#8a3a5a'); prop(props, -4.0, F1, -9.9, -3.2, F1 + 0.75, -9.3, '#6a4a2a');
  { const p1 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), std({ map: TX.picture(9) })); p1.position.set(-6.5, F1 + 1.5, -4.93); scene.add(p1); const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.5), std({ map: TX.picture(17) })); p2.rotation.y = -Math.PI / 2; p2.position.set(-3.08, 1.6, -0.9); scene.add(p2); }
  // ---- outside: patio table and a grill on the back slab
  { const k = new Kit(); k.cyl(0.55, 0.55, 0.04, '#2a2a2a', 0, 0.72, 0, 20); k.cyl(0.03, 0.03, 0.72, '#2a2a2a', 0, 0.36, 0); k.cyl(0.02, 0.02, 2.2, '#ddd', 0, 1.1, 0); k.cone(1.3, 0.5, '#1f5a3a', 0, 2.0, 0, 8);
    const m = k.mesh(VC); m.position.set(-0.4, F0 - 0.05, -12.0); m.castShadow = true; scene.add(m); bx(null, -0.95, F0, -12.55, 0.15, F0 + 0.75, -11.45, 'PR'); }
  { const k = new Kit(); k.box(1.2, 0.5, 0.6, '#151515', 0, 0.95, 0); k.cyl(0.3, 0.3, 1.2, '#151515', 0, 1.2, 0, 14, 0, 0, Math.PI / 2); for (const x of [-0.5, 0.5]) k.box(0.05, 0.7, 0.5, '#333', x, 0.35, 0); const m = k.mesh(VCM); m.position.set(4.2, F0 - 0.05, -12.4); m.castShadow = true; scene.add(m); bx(null, 3.5, F0, -12.75, 4.9, F0 + 1.4, -12.05, 'PR'); }

  for (const [k, mat] of [[props, VC], [leatherKit, VCL], [metalKit, VCM]]) { const m = k.mesh(mat); m.castShadow = true; m.receiveShadow = true; scene.add(m); }

  // ===================== THE GOLDEN DUECK =====================
  const DUCK = new THREE.Vector3(2.6, F1, -7.9);
  const goldMat = new THREE.MeshPhysicalMaterial({ color: '#e89a10', metalness: 1, roughness: 0.28, emissive: '#7a4a00', emissiveIntensity: 0.35, envMapIntensity: 1.3 });   // no clearcoat: its white reflection made the duck look silver
  const duck = new THREE.Group();
  { const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), goldMat); body.scale.set(1.25, 0.85, 1); body.position.set(0, 0.16, 0);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 28, 20), goldMat); head.position.set(0.17, 0.38, 0);
    const beak = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 12), goldMat); beak.scale.set(1.3, 0.45, 0.9); beak.position.set(0.3, 0.36, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 16), goldMat); tail.rotation.z = 1.1; tail.position.set(-0.25, 0.26, 0);
    const eyeM = std({ color: '#111', roughness: 0.2 }); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), eyeM); e.position.set(0.24, 0.43, s * 0.075); duck.add(e); }
    for (const m of [body, head, beak, tail]) { m.castShadow = true; duck.add(m); } }
  const duckRoot = new THREE.Group(); duckRoot.position.set(DUCK.x, DUCK.y + 1.12, DUCK.z); duckRoot.add(duck); scene.add(duckRoot);
  { const k = new Kit(); k.box(0.62, 0.1, 0.62, '#2a2a2e', 0, 0.05, 0); k.box(0.46, 0.9, 0.46, '#efeee8', 0, 0.55, 0); k.box(0.6, 0.08, 0.6, '#2a2a2e', 0, 1.04, 0); k.box(0.3, 0.06, 0.012, '#c9a45a', 0, 0.75, 0.236);
    const m = k.mesh(std({ vertexColors: true, roughness: 0.35, metalness: 0.2 })); m.position.copy(DUCK); m.castShadow = true; m.receiveShadow = true; scene.add(m); bx(null, DUCK.x - 0.31, F1, DUCK.z - 0.31, DUCK.x + 0.31, F1 + 1.08, DUCK.z + 0.31, 'PR');
    const cg = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.62, 0.56), new THREE.MeshPhysicalMaterial({ color: '#d8e6ee', roughness: 0.03, transparent: true, opacity: 0.1, depthWrite: false, envMapIntensity: 0.5 })); cg.position.set(DUCK.x, F1 + 1.39, DUCK.z); scene.add(cg); duckRoot.userData.case = cg; }

  // ===================== TREES, SHRUBS, NEIGHBOURS =====================
  const leafTex = TX.leafCard(3, 96, 34), leafTex2 = TX.leafCard(8, 88, 30), redTex = TX.leafCard(13, 350, 28), strandTex = TX.willowStrand(), willowCrown = TX.leafCard(21, 80, 40);
  const leafMat = (tex, amp) => { const m = windy(std({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.8 }), amp); m.defines = { WINDK: '1.0' }; return m; };
  const depthFor = tex => new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.45 });
  const barkKit = new Kit();
  function cards(tex, list, size, amp = 0.05) {
    const g = new THREE.PlaneGeometry(size, size), mesh = new THREE.InstancedMesh(g, leafMat(tex, amp), list.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    list.forEach((p, i) => { e.set(p.rx, p.ry, p.rz); q.setFromEuler(e); m4.compose(new THREE.Vector3(p.x, p.y, p.z), q, new THREE.Vector3(p.s, p.s, p.s)); mesh.setMatrixAt(i, m4); c.setHSL(0.27 + (p.h || 0), 0.4, 0.42 + (p.l || 0)); mesh.setColorAt(i, c.set('#ffffff').multiplyScalar(0.8 + (p.l || 0) * 2)); });
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.customDepthMaterial = depthFor(tex); scene.add(mesh); return mesh;
  }
  function maple(x, z, s, seed, tex = leafTex, n = 170) {
    const R = rng(seed);
    barkKit.cyl(0.09 * s, 0.16 * s, 3.2 * s, '#5b4a3a', x, 1.6 * s, z, 8);
    for (let i = 0; i < 5; i++) { const a = R() * 6.3, l = 1.4 * s; barkKit.cyl(0.03 * s, 0.07 * s, l, '#5b4a3a', x + Math.cos(a) * l * 0.3, 3.0 * s + i * 0.2 * s, z + Math.sin(a) * l * 0.3, 6, Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); }
    const list = [];
    for (let i = 0; i < n; i++) { const u = R() * 2 - 1, th = R() * 6.283, rr_ = Math.cbrt(R()), sq = Math.sqrt(1 - u * u); list.push({ x: x + Math.cos(th) * sq * rr_ * 2.1 * s, y: 4.0 * s + u * rr_ * 2.0 * s, z: z + Math.sin(th) * sq * rr_ * 2.1 * s, rx: R() * 3, ry: R() * 3, rz: R() * 3, s: (0.8 + R() * 0.5) * s, l: (R() - 0.5) * 0.15 }); }
    cards(tex, list, 1.5); bx(null, x - 0.15 * s, 0, z - 0.15 * s, x + 0.15 * s, 3 * s, z + 0.15 * s, 'PR');
  }
  function willow(x, z) {
    const R = rng(99);
    barkKit.cyl(0.18, 0.3, 2.6, '#4e4236', x, 1.3, z, 10);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.3 + R() * 0.5; barkKit.cyl(0.05, 0.12, 2.6, '#4e4236', x + Math.cos(a) * 0.7, 3.4, z + Math.sin(a) * 0.7, 6, Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
    const g = new THREE.PlaneGeometry(0.7, 1); g.translate(0, -0.5, 0);
    const N = lowEnd ? 260 : 520, mat = windy(std({ map: strandTex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 }), 0.0, 1.2);
    mat.defines = { WINDK: '1.0' }; mat.userData.key = 'willow';
    mat.userData.tweak = sh => { sh.vertexShader = sh.vertexShader.replace('float k = 0.000 * WINDK;', 'float k = -position.y * 0.18;'); };
    const mesh = new THREE.InstancedMesh(g, mat, N), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    // strands hang from a rounded crown: short near the top, long and nearly to the ground round the outside
    const RAD = 3.6, TOP = 3.4;
    for (let i = 0; i < N; i++) {
      const a = R() * 6.283, d = RAD * Math.pow(R(), 0.45), dome = Math.sqrt(Math.max(0, 1 - (d / RAD) * (d / RAD))), top = TOP + dome * 3.0 + R() * 0.25;
      const len = Math.max(0.8, (top - 0.5) * (0.35 + (1 - dome) * 0.6) * (0.75 + R() * 0.35));
      e.set((R() - 0.5) * 0.15, R() * 3.2, (R() - 0.5) * 0.15); q.setFromEuler(e); m4.compose(new THREE.Vector3(x + Math.cos(a) * d, top, z + Math.sin(a) * d), q, new THREE.Vector3(0.9 + R() * 0.4, len, 1)); mesh.setMatrixAt(i, m4);
    }
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.customDepthMaterial = depthFor(strandTex); scene.add(mesh); bx(null, x - 0.3, 0, z - 0.3, x + 0.3, 3, z + 0.3, 'PR');
    const crown = [];
    for (let i = 0; i < 70; i++) { const u = R(), th = R() * 6.283, d = RAD * 0.85 * Math.sqrt(u); crown.push({ x: x + Math.cos(th) * d, y: TOP + Math.sqrt(Math.max(0, 1 - u)) * 2.9 + R() * 0.3, z: z + Math.sin(th) * d, rx: R() * 3, ry: R() * 3, rz: R() * 3, s: 1.1 + R() * 0.5, l: 0.05 }); }
    cards(willowCrown, crown, 1.6, 0.03);
  }
  function shrub(x, z, r, tex, seed, h = 1) {
    const R = rng(seed), list = [];
    for (let i = 0; i < 14; i++) { const a = R() * 6.3, d = R() * r * 0.6; list.push({ x: x + Math.cos(a) * d, y: r * h * (0.45 + R() * 0.6), z: z + Math.sin(a) * d, rx: R() * 3, ry: R() * 3, rz: R() * 3, s: r * (0.9 + R() * 0.4), l: (R() - 0.5) * 0.1 }); }
    return list;
  }
  willow(-14, 6);
  maple(2.2, 3.3, 0.95, 4, leafTex, 150);
  // shrubs in the rock bed: dark evergreens and red barberries, like the photo
  { const ev = [], red = []; const R = rng(55);
    for (const [x, z, r] of [[0.8, 1.2, 0.75], [4.0, 1.9, 0.65], [4.2, 3.9, 0.55], [8.4, RZ + 0.9, 0.6], [12.4, RZ + 0.8, 0.7], [-0.1, 1.9, 0.5]]) ev.push(...shrub(x, z, r, leafTex2, (x * 13) | 0, 1.4));
    for (const [x, z, r] of [[6.0, RZ + 0.9, 0.6], [9.6, RZ + 1.0, 0.65], [11.1, RZ + 0.8, 0.55], [3.0, 2.6, 0.45]]) red.push(...shrub(x, z, r, redTex, (x * 17) | 0, 1.1));
    cards(leafTex2, ev, 1.0, 0.02); cards(redTex, red, 0.9, 0.02); void R; }
  // trees around the yard and down the street, for the skyline
  const R9 = rng(31);
  for (const [x, z, s] of [[-24, -18, 1.4], [-30, 12, 1.2], [24, -22, 1.5], [30, 16, 1.0], [-8, -26, 1.6], [10, -30, 1.3], [-40, -6, 1.5], [44, -10, 1.4], [-20, 58, 1.3], [18, 60, 1.5], [52, 55, 1.2], [-55, 52, 1.4]]) maple(x, z, s, (R9() * 1000) | 0, R9() < 0.5 ? leafTex : leafTex2, lowEnd ? 90 : 140);
  { const m = barkKit.mesh(std({ vertexColors: true, roughness: 0.95 })); m.castShadow = true; scene.add(m); }
  // neighbouring houses: the white one on the right like the photo, one on the left, two across the street
  function neighbour(x, z, w, d, sidingKey, roofKey, rot = 0) {
    const g0 = new THREE.Group(); g0.position.set(x, 0, z); g0.rotation.y = rot; scene.add(g0);
    const sm = M[sidingKey][0], rm = M[roofKey][0];
    const body = new THREE.BoxGeometry(w, 5.6, d); body.translate(0, 2.8, 0); worldUV(body, 1.2); const bm = new THREE.Mesh(body, sm); bm.castShadow = bm.receiveShadow = true; g0.add(bm);
    const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.4, 0); sh.lineTo(w / 2 + 0.4, 0); sh.lineTo(0, 2.8); sh.lineTo(-w / 2 - 0.4, 0);
    const rg = new THREE.ExtrudeGeometry(sh, { depth: d + 0.6, bevelEnabled: false }); rg.translate(0, 5.6, -d / 2 - 0.3); const ruv = rg.attributes.position, uvA = new Float32Array(ruv.count * 2); for (let i = 0; i < ruv.count; i++) { uvA[i * 2] = ruv.getZ(i) / 1.6; uvA[i * 2 + 1] = (ruv.getY(i) + Math.abs(ruv.getX(i))) / 1.6; } rg.setAttribute('uv', new THREE.BufferAttribute(uvA, 2));
    const rm2 = new THREE.Mesh(rg, rm); rm2.castShadow = true; g0.add(rm2);
    for (const fz of [d / 2 + 0.01]) for (const [wx, wy] of [[-w / 4, 1.6], [w / 4, 1.6], [-w / 4, 4.2], [w / 4, 4.2], [0, 4.2]]) { const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), darkGlass); wm.position.set(wx, wy, fz); g0.add(wm); const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), M.trim[0]); fr.position.set(wx, wy, fz - 0.005); g0.add(fr); }
    const gd = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.3), M.gdoor[0]); gd.position.set(w / 2 - 1.8, 1.15, d / 2 + 0.01); g0.add(gd);
    const sw = Math.abs(Math.sin(rot)) > 0.5; boxes.push({ x0: x - (sw ? d : w) / 2, y0: 0, z0: z - (sw ? w : d) / 2, x1: x + (sw ? d : w) / 2, y1: 8, z1: z + (sw ? w : d) / 2, P: true, R: true, on: true });
  }
  neighbour(31, -5, 10, 11, 'sidingW', 'roofW'); neighbour(-33, -4, 11, 10, 'siding', 'roof');
  neighbour(-14, 62, 12, 10, 'sidingW', 'roof', Math.PI); neighbour(16, 63, 11, 10, 'siding', 'roofW', Math.PI);
  // the property's soft edges: invisible walls far out so nobody wanders off into the void
  bx(null, -48, 0, -40, -47, 6, 50, 'P'); bx(null, 47, 0, -40, 48, 6, 50, 'P'); bx(null, -48, 0, -41, 48, 6, -40, 'P'); bx(null, -48, 0, 49, 48, 6, 50, 'P');

  // ===================== MERGE =====================
  for (const [key, list] of G) {
    const g = mergeGeometries(list, false); list.forEach(x => x.dispose());
    const m = new THREE.Mesh(g, M[key][0]); m.castShadow = !['street', 'asph', 'gravel', 'mulch', 'carpet', 'carpetB', 'tile', 'wood', 'bead'].includes(key); m.receiveShadow = true; scene.add(m);
  }

  // ===================== LIGHTS INSIDE =====================
  const lamp = (x, y, z, i, d, c = '#ffd9a8') => { const l = new THREE.PointLight(c, i * 0.42, d, 1.4); l.position.set(x, y, z); scene.add(l); lights.push(l); return l; };
  lamp(-6.5, 2.2, -2.5, 14, 9); lamp(-5.5, 2.25, -7.5, 14, 10); lamp(1.2, 2.2, -2.4, 10, 8); lamp(9, 2.4, -5, 12, 10, '#e8f0ff');
  lamp(0.5, 5.0, -5, 16, 10); lamp(-6.5, 5.0, -4.6, 10, 9);
  const duckLight = lamp(DUCK.x, F1 + 2.3, DUCK.z + 1.1, 2.6, 4, '#ffd070');
  if (lowEnd) lights.slice(3, 6).forEach(l => { l.intensity = 0; l.visible = false; });

  // ===================== NAVIGATION =====================
  // waypoints the guards walk between (x, z, floor y)
  const N = [
    [-3.5, 33, 0], [-3.3, 20, 0], [-5.5, 6.5, 0], [-5.5, 1.5, F0], [-1.45, 1.2, F0], [-13, 1, 0], [-13, -14, 0], [1.8, -14.5, 0], [1.8, -11.2, F0], [16.5, -14, 0], [16.5, -6.4, 0], [16.5, 4, 0], [17, 30, 0],
    [-1.45, -0.9, F0], [1.2, -2.2, F0], [-3, -2.6, F0], [-5.8, -2.6, F0], [-5.5, -5, F0], [-4.0, -8.2, F0], [-1.5, -5, F0], [1.8, -9.25, F0], [5, -8.35, F0], [6.2, -5.9, 0.1], [9.8, -5.0, 0.1], [13, -5.0, 0.1], [-0.25, -4.35, F0],
    [4.45, -4.35, F1], [4.45, -6.2, F1], [0.0, -6.4, F1], [-2.2, -4.0, F1], [0.0, -2.4, F1], [-3.0, -2.95, F1], [-6.2, -2.5, F1], [-4.55, -5.0, F1], [-6.0, -7.4, F1],
  ].map(([x, z, y], i) => ({ i, x, z, y, nb: [] }));
  const E = [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 7], [7, 8], [7, 9], [9, 10], [10, 11], [11, 1], [11, 12], [12, 0],
    [4, 13, 'door'], [13, 14], [14, 25], [14, 15], [15, 16], [16, 17], [17, 18], [14, 19], [19, 18], [18, 20], [20, 8, 'slider'], [20, 21], [21, 22], [22, 23], [23, 24], [24, 10], [25, 26],
    [26, 27], [27, 28], [28, 29], [29, 30], [29, 31], [31, 32], [32, 33], [33, 34]];
  for (const [a, b, gate] of E) { N[a].nb.push({ j: b, gate }); N[b].nb.push({ j: a, gate }); }

  const slider = glass.find(g => g.door);
  slider.block = bx(null, 0.8, F0, -10.2, 2.8, 2.45, -9.8, 'P');
  const W = {
    boxes, glass, nav: N, lights, duckRoot, duckLight, DUCK, door, doorBox, slider, doorOpen: false,
    spawn: new THREE.Vector3(-3.5, 0, 32.5), van: new THREE.Vector3(-6.5, 0, 38.6),
    frontDoor: new THREE.Vector3(-1.45, F0, 0.55),
    medkits: [new THREE.Vector3(-4.6, F0, -9.0), new THREE.Vector3(-2.2, F1, -8.4), new THREE.Vector3(-9.2, F1, -6.0)],
    ammo: [new THREE.Vector3(6.2, 0.1, -9.1), new THREE.Vector3(3.9, F1, -1.2), new THREE.Vector3(-8.8, F0, -6.0)],
    // where the guards start: [x, y, z, facing, patrol waypoints]
    guards: [
      [-5.5, F0, 1.6, 0, [3, 2]], [1.8, 0, -14.5, 3.1, [7, 6]], [16.5, 0, -6.4, 1.6, [10, 11]],
      // 'hold' = inside defenders that never leave the house; the rest roam and will come out after you
      [-6.0, F0, -1.8, -1.2, null, 'hold'], [-3.5, F0, -7.6, 2.2, null], [10.2, 0.1, -4.6, 1.2, null, 'hold'], [2.4, F0, -1.4, 0.4, null],
      [-6.8, F1, -3.2, 0.6, null, 'hold'], [-5.5, F1, -7.8, 1.0, null, 'hold'], [-1.0, F1, -6.6, -0.6, null, 'hold'], [0.6, F1, -2.0, 0.2, null], [4.0, F1, -7.4, -2.6, null, 'hold'],
    ],
    inside(p) { return p.x > -10 && p.x < 13 && p.z > -10 && p.z < (p.x > 5 ? RZ : 0) && p.y > -0.5; },
    openDoor() { if (W.doorOpen) return; W.doorOpen = true; doorBox.on = false; },
    update(dt, t) {
      uTime.value = t;
      if (W.doorOpen && door.rotation.y < 1.62) door.rotation.y = Math.min(1.62, door.rotation.y + dt * 3.2);
      if (lights.fan) lights.fan.rotation.y += dt * 3;
      if (lights.fire) lights.fire.material.emissiveIntensity = 2.2 + Math.sin(t * 13) * 0.25 + Math.sin(t * 31) * 0.15;
    },
  };
  return W;
}

// A grass layer of instanced blade clumps over the lawn, swaying.
export function buildGrass(scene, W, count) {
  if (!count) return null;
  const g = new THREE.BufferGeometry(), pos = [], col = [], R = rng(17);
  for (let b = 0; b < 4; b++) {
    const a = b / 4 * Math.PI + R() * 0.5, ox = (R() - 0.5) * 0.18, oz = (R() - 0.5) * 0.18, h = 0.16 + R() * 0.14, w = 0.035, lean = (R() - 0.5) * 0.12;
    const cx = Math.cos(a) * w, cz = Math.sin(a) * w, tx = ox + Math.cos(a + 1.5) * lean, tz = oz + Math.sin(a + 1.5) * lean;
    pos.push(ox - cx, 0, oz - cz, ox + cx, 0, oz + cz, tx, h, tz);
    const base = [0.025, 0.05, 0.01], tip = [0.11, 0.19, 0.035];
    col.push(...base, ...base, ...tip);
    pos.push(ox + cx, 0, oz + cz, ox - cx, 0, oz - cz, tx, h, tz); col.push(...base, ...base, ...tip);   // the back face, wound the other way
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0);
  const mat = windy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), 0.0, 2.0);
  mat.defines = { WINDK: '1.0' }; mat.userData.key = 'grass';
  mat.userData.tweak = sh => { sh.vertexShader = sh.vertexShader.replace('float k = 0.000 * WINDK;', 'float k = position.y * 0.25;'); };
  const mesh = new THREE.InstancedMesh(g, mat, count), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  const blocked = (x, z) => {
    if (z > 34.3) return true;                                                    // street
    if (x > -10.6 && x < 13.3 && z > -10.3 && z < (x > 4.8 ? RZ + 0.2 : 2.9)) return true;   // house and porch
    if (z > 2.7 && z < 34.6 && x > -6.2 + (z < 14 ? -(14 - z) * 0.55 : 0) && x < -0.8 + (z < 13 ? 0.5 : 0)) return true;   // driveway (roughly)
    if (x > 15 && x < 19.7 && z < 34.6 && z > -10) return true;                  // side drive
    if (x > -0.4 && x < 13.3 && z < (x < 5 ? 5.0 : RZ + 2.0) && z > 0) return true;   // rock bed
    if (x > -2.3 && x < 5.3 && z < -9.9 && z > -13.7) return true;                // patio
    if (Math.hypot(x + 14, z - 6) < 1.7) return true;
    return false;
  };
  let i = 0, tries = 0;
  while (i < count && tries < count * 4) {
    tries++;
    const x = (R() - 0.5) * 84, z = -36 + R() * 70;
    if (blocked(x, z)) continue;
    const s = 0.8 + R() * 0.7; e.set(0, R() * 6.3, 0); q.setFromEuler(e); m4.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.8 + R() * 0.5), s)); mesh.setMatrixAt(i, m4);
    const dry = x > 0 && z > 4 ? 0.25 : 0; c.setRGB(0.85 + dry + R() * 0.2, 0.95 + R() * 0.1, 0.7 + R() * 0.15); mesh.setColorAt(i, c); i++;
  }
  mesh.count = i; mesh.receiveShadow = true; mesh.frustumCulled = false; scene.add(mesh); return mesh;
}

// The getaway van (black, a gold duck on the side) and the guards' black SUV.
export function makeVan() {
  const k = new Kit(), b = '#17181b';
  k.box(5.4, 1.9, 2.05, b, 0, 1.35, 0); k.box(1.2, 1.0, 2.0, b, 2.6, 0.9, 0); k.box(0.9, 0.75, 1.9, '#1c2630', 2.75, 1.75, 0);
  k.box(1.2, 0.6, 2.07, '#1c2630', 1.7, 1.9, 0); k.box(0.1, 0.25, 1.9, '#d8d8d8', 3.21, 0.85, 0);
  for (const [x, z] of [[2.0, 0.95], [-1.8, 0.95], [2.0, -0.95], [-1.8, -0.95]]) { k.cyl(0.42, 0.42, 0.3, '#0c0c0c', x, 0.42, z, 18, Math.PI / 2); k.cyl(0.24, 0.24, 0.31, '#6a6a6a', x, 0.42, z, 12, Math.PI / 2); }
  k.box(0.08, 0.2, 2.0, '#8a1010', -2.72, 1.1, 0);
  const m = k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.55 }));
  const logo = canvasLogo(); for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.2), new THREE.MeshStandardMaterial({ map: logo, transparent: true, roughness: 0.4 })); p.position.set(-0.7, 1.45, s * 1.03); if (s < 0) p.rotation.y = Math.PI; m.add(p); }
  m.castShadow = true; return m;
}
function canvasLogo() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 220; const g = c.getContext('2d');
  g.fillStyle = '#ffc52e'; g.beginPath(); g.ellipse(100, 130, 70, 48, 0, 0, 7); g.fill(); g.beginPath(); g.arc(150, 70, 38, 0, 7); g.fill(); g.fillStyle = '#ff8c1a'; g.beginPath(); g.ellipse(196, 76, 26, 12, 0, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(160, 60, 6, 0, 7); g.fill();
  g.fillStyle = '#ffc52e'; g.font = '900 54px Arial Black, Arial'; g.fillText('QUACK &', 230, 95); g.fillText('SONS', 230, 150); g.font = '700 26px Arial'; g.fillStyle = '#ddd'; g.fillText('PLUMBING · 24/7', 232, 190);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function makeSUV() {
  const k = new Kit(), b = '#0b0b0d';
  k.box(4.9, 1.0, 2.0, b, 0, 0.95, 0); k.box(3.2, 0.8, 1.9, b, -0.4, 1.85, 0); k.box(3.1, 0.6, 1.92, '#141b22', -0.4, 1.9, 0);
  k.box(0.08, 0.18, 1.6, '#e8e8e8', 2.46, 1.05, 0); for (const s of [-1, 1]) k.box(0.06, 0.12, 0.25, '#2a5aff', 2.47, 1.25, s * 0.5);
  for (const [x, z] of [[1.6, 0.95], [-1.6, 0.95], [1.6, -0.95], [-1.6, -0.95]]) { k.cyl(0.45, 0.45, 0.32, '#0a0a0a', x, 0.45, z, 18, Math.PI / 2); k.cyl(0.26, 0.26, 0.33, '#444', x, 0.45, z, 12, Math.PI / 2); }
  const m = k.mesh(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.7 })); m.castShadow = true; return m;
}
