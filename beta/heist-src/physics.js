// Moving people around the box world: walls push you out, floors and steps hold you up, rays find what a bullet or a look hits.
export const STEP = 0.45;

export function makePhys(W) {
  const B = W.boxes;
  // highest floor under a circle that is no more than a step above the feet
  function groundAt(x, z, r, feet) {
    let g = 0;
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; if (!b.on || !b.P || b.y1 > feet + STEP + 0.01 || b.y1 <= g) continue;
      const cx = x < b.x0 ? b.x0 : x > b.x1 ? b.x1 : x, cz = z < b.z0 ? b.z0 : z > b.z1 ? b.z1 : z;
      if ((x - cx) * (x - cx) + (z - cz) * (z - cz) < r * r) g = b.y1;
    }
    return g;
  }
  // lowest thing above the head (for jumping and standing up)
  function ceilingAt(x, z, r, from) {
    let c = 99;
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; if (!b.on || !b.P || b.y0 < from || b.y0 >= c) continue;
      const cx = x < b.x0 ? b.x0 : x > b.x1 ? b.x1 : x, cz = z < b.z0 ? b.z0 : z > b.z1 ? b.z1 : z;
      if ((x - cx) * (x - cx) + (z - cz) * (z - cz) < r * r) c = b.y0;
    }
    return c;
  }
  // push a standing cylinder (feet at p.y, height h) out of every box it overlaps
  function collide(p, r, h) {
    let hit = false;
    for (let it = 0; it < 2; it++) {
      for (let i = 0; i < B.length; i++) {
        const b = B[i]; if (!b.on || !b.P || b.y1 <= p.y + STEP || b.y0 >= p.y + h) continue;
        if (p.x + r < b.x0 || p.x - r > b.x1 || p.z + r < b.z0 || p.z - r > b.z1) continue;
        const cx = p.x < b.x0 ? b.x0 : p.x > b.x1 ? b.x1 : p.x, cz = p.z < b.z0 ? b.z0 : p.z > b.z1 ? b.z1 : p.z;
        let dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        hit = true;
        if (d2 > 1e-9) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
        else { // centre inside the box: leave by the nearest side
          const l = p.x - b.x0, rr = b.x1 - p.x, n = p.z - b.z0, f = b.z1 - p.z, m = Math.min(l, rr, n, f);
          if (m === l) p.x = b.x0 - r; else if (m === rr) p.x = b.x1 + r; else if (m === n) p.z = b.z0 - r; else p.z = b.z1 + r;
        }
      }
    }
    return hit;
  }
  // nearest box a ray hits. mask 'R' for bullets and sight, 'P' for walking checks. Returns {t, nx, ny, nz, b}
  const res = { t: 0, nx: 0, ny: 0, nz: 0, b: null };
  function ray(ox, oy, oz, dx, dy, dz, maxT, mask = 'R') {
    let best = maxT, bb = null, ax = 0;
    const ix = 1 / (dx || 1e-12), iy = 1 / (dy || 1e-12), iz = 1 / (dz || 1e-12);
    for (let i = 0; i < B.length; i++) {
      const b = B[i]; if (!b.on || !b[mask]) continue;
      let t0 = (b.x0 - ox) * ix, t1 = (b.x1 - ox) * ix, a = 0; if (t0 > t1) { const s = t0; t0 = t1; t1 = s; }
      let u0 = (b.y0 - oy) * iy, u1 = (b.y1 - oy) * iy; if (u0 > u1) { const s = u0; u0 = u1; u1 = s; }
      if (u0 > t0) { t0 = u0; a = 1; } if (u1 < t1) t1 = u1;
      let v0 = (b.z0 - oz) * iz, v1 = (b.z1 - oz) * iz; if (v0 > v1) { const s = v0; v0 = v1; v1 = s; }
      if (v0 > t0) { t0 = v0; a = 2; } if (v1 < t1) t1 = v1;
      if (t1 < t0 || t1 < 0 || t0 > best) continue;
      if (t0 < 0) continue;                                   // starting inside a box: ignore it
      best = t0; bb = b; ax = a;
    }
    if (!bb) return null;
    res.t = best; res.b = bb; res.nx = ax === 0 ? -Math.sign(dx) : 0; res.ny = ax === 1 ? -Math.sign(dy) : 0; res.nz = ax === 2 ? -Math.sign(dz) : 0;
    return res;
  }
  function clear(ax, ay, az, bx, by, bz, mask = 'R') {
    const dx = bx - ax, dy = by - ay, dz = bz - az, d = Math.hypot(dx, dy, dz); if (d < 1e-6) return true;
    return !ray(ax, ay, az, dx / d, dy / d, dz / d, d, mask);
  }
  // can a guard walk straight from a to b (feet height y)? checks a little either side of the line too
  function walkable(ax, az, bx, bz, y, r = 0.3) {
    const dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz); if (d < 0.05) return true;
    const px = -dz / d * r, pz = dx / d * r;
    for (const h of [0.6, 1.3]) for (const s of [-1, 0, 1]) if (!clear(ax + px * s, y + h, az + pz * s, bx + px * s, y + h, bz + pz * s, 'P')) return false;
    return true;
  }
  return { groundAt, ceilingAt, collide, ray, clear, walkable };
}
