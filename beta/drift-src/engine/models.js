// The six real car models in public/models/ (made by tools/cars.mjs; who drew them: public/models/CREDITS.md). Fetched once, shared by every car on the road.
import { THREE, sm } from '../util.js';
const got = new Map(), wide = new Map(); let bad = [];
const url = id => new URL('../public/models/' + id + '.glb?v=10', import.meta.url).href;
function parse(buf) {
  const dv = new DataView(buf); if (dv.getUint32(0, true) !== 0x46546c67) throw Error('not a glb'); const n = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n))), o = 28 + n, T = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array }, m = { ...j.scenes[0].extras };
  for (const x of j.nodes) {
    const p = j.meshes[x.mesh].primitives[0], A = i => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], K = T[a.componentType]; return { a, d: new K(buf, o + v.byteOffset, v.byteLength / K.BYTES_PER_ELEMENT) }; }, P = A(p.attributes.POSITION), c = P.a.count, k = x.scale[0] / 32767, pos = new Float32Array(c * 3); for (let i = 0; i < c; i++) for (let e = 0; e < 3; e++) pos[i * 3 + e] = P.d[i * 4 + e] * k;
    const g = new THREE.BufferGeometry(), four = (name, at, size) => g.setAttribute(name, new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(A(at).d, 4), size, 0, true)); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); four('normal', p.attributes.NORMAL, 3); four('color', p.attributes.COLOR_0, 3); four('mat', p.attributes._MAT, 4); g.setIndex(new THREE.BufferAttribute(A(p.indices).d, 1)); g.computeBoundingSphere(); g.userData.keep = true; m[x.name] = g;
  }
  // how high the boot lid is, for bolting a wing on, and how wide the body is without its mirrors
  const p = m.body.attributes.position, z0 = m.body.boundingSphere.center.z, B = m.body.boundingBox || (m.body.computeBoundingBox(), m.body.boundingBox); m.tail = B.min.z; m.nose = B.max.z; m.deck = 0; m.half = 0; for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)), y = p.getY(i), z = p.getZ(i); if (z < m.tail + .34 && z > m.tail + .1 && x < .42) m.deck = Math.max(m.deck, y); if (y < .62) m.half = Math.max(m.half, x); } return m;
}
export const loadModels = ids => Promise.all(ids.filter(id => !got.has(id)).map(async id => { for (let k = 0; ; k++) try { const r = await fetch(url(id) + (k ? '&r=' + Date.now() : '')); if (!r.ok) throw Error(r.status); got.set(id, parse(await r.arrayBuffer())); return; } catch (e) { if (k > 1) { console.error('La Sbandata: public/models/' + id + '.glb did not load', e); bad.push(id); return; } await new Promise(f => setTimeout(f, 400)); } })).then(() => bad);
export const model = id => got.get(id);
// the wide kit pulls the arches out over wider tyres
export function wideBody(id) {
  if (wide.has(id)) return wide.get(id); const m = got.get(id), g = m.body.clone(), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(x); if (a < m.half * .55) continue; let k = 0; for (const w of [m.front, m.rear]) { const d = Math.hypot(z - w.z, (y - w.r) * .9); k = Math.max(k, sm(w.r + .42, w.r + .1, d) * (w === m.rear ? .075 : .055)); } p.setX(i, x + Math.sign(x) * k * sm(m.half * .55, m.half * .85, a)); } g.userData.keep = true; wide.set(id, g); return g;
}
export const freeModels = () => { for (const m of got.values()) for (const k of ['body', 'wheelF', 'wheelR']) m[k].dispose(); for (const m of got.values()) m.wing?.dispose(); for (const g of wide.values()) g.dispose(); wide.clear(); };
