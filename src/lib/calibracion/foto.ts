// De la foto de una hoja de prueba cortada a los puntos medidos. No usa el navegador: recibe grises y devuelve números.
// Los aros dan la perspectiva de la foto; cada hueco se mide contra su propio aro, así la curvatura del lente casi no cuenta.
import { RING, cornersOf, type Sheet } from './hoja';
import type { Pair, Point } from './ajuste';

export interface Gray { readonly w: number; readonly h: number; readonly at: Uint8Array | Uint8ClampedArray }
/** Proyección de mm a píxeles (3 × 3, con el último valor en 1). */
type Lens = readonly number[];
interface Blob { area: number; x: number; y: number; x0: number; y0: number; x1: number; y1: number; id: number }

export type Trouble = 'sin-aros' | 'sin-huecos' | 'borrosa';
/** `ring` y `hole` en mm dentro del recorte, que mide `PATCH` mm de lado. */
export interface Close { readonly pixels: Gray; readonly ring: Point; readonly hole: Point }
export type Reading = { ok: true; sheet: Sheet; pairs: Pair[]; close: Close[] } | { ok: false; why: Trouble; found: number };

const SEARCH = 1400;
export const PATCH = 44;
const PER_MM = 10;

/** Promedia bloques hasta que el lado largo quepa en `side`. */
function shrink(g: Gray, side: number): { g: Gray; k: number } {
  const k = Math.max(1, Math.ceil(Math.max(g.w, g.h) / side));
  if (k === 1) return { g, k };
  const w = Math.floor(g.w / k), h = Math.floor(g.h / k), at = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let s = 0;
    for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) s += g.at[(y * k + j) * g.w + x * k + i];
    at[y * w + x] = s / (k * k);
  }
  return { g: { w, h, at }, k };
}

/** Oscuro respecto a lo que tiene alrededor: aguanta sombras y luz despareja. */
function darkMask(g: Gray, reach: number, factor: number): Uint8Array {
  const { w, h, at } = g, row = w + 1, sum = new Float64Array(row * (h + 1));
  for (let y = 0; y < h; y++) {
    let run = 0;
    for (let x = 0; x < w; x++) { run += at[y * w + x]; sum[(y + 1) * row + x + 1] = sum[y * row + x + 1] + run; }
  }
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - reach), y1 = Math.min(h, y + reach + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - reach), x1 = Math.min(w, x + reach + 1);
      const mean = (sum[y1 * row + x1] - sum[y0 * row + x1] - sum[y1 * row + x0] + sum[y0 * row + x0]) / ((y1 - y0) * (x1 - x0));
      if (at[y * w + x] < mean * factor) out[y * w + x] = 1;
    }
  }
  return out;
}

/** Manchas conectadas de una máscara; `ids` dice a cuál pertenece cada píxel (0 = ninguna). */
function blobsOf(mask: Uint8Array, w: number, h: number): { blobs: Blob[]; ids: Int32Array } {
  const ids = new Int32Array(w * h), stack = new Int32Array(w * h), blobs: Blob[] = [];
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start] || ids[start]) continue;
    const b: Blob = { area: 0, x: 0, y: 0, x0: w, y0: h, x1: 0, y1: 0, id: blobs.length + 1 };
    let top = 0;
    stack[top++] = start; ids[start] = b.id;
    while (top) {
      const i = stack[--top], x = i % w, y = (i - x) / w;
      b.area++; b.x += x; b.y += y;
      if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y;
      const visit = (j: number) => { if (mask[j] && !ids[j]) { ids[j] = b.id; stack[top++] = j; } };
      if (x) visit(i - 1); if (x < w - 1) visit(i + 1); if (y) visit(i - w); if (y < h - 1) visit(i + w);
    }
    b.x = b.x / b.area + 0.5; b.y = b.y / b.area + 0.5;
    blobs.push(b);
  }
  return { blobs, ids };
}

const RATIO = (RING.inner / RING.outer) ** 2;
/** ¿Es un aro? Se mira si lo lleno ocupa lo que debe de su óvalo (vale también visto de lado) y si el centro está vacío. */
function isRing(b: Blob, ids: Int32Array, w: number): boolean {
  const bw = b.x1 - b.x0 + 1, bh = b.y1 - b.y0 + 1, size = Math.max(bw, bh);
  if (size < 14 || Math.min(bw, bh) / size < 0.4) return false;
  const full = b.area / ((Math.PI / 4) * bw * bh);
  if (full < (1 - RATIO) * 0.55 || full > (1 - RATIO) * 1.35) return false;
  const mx = (b.x0 + b.x1 + 1) / 2, my = (b.y0 + b.y1 + 1) / 2;
  if (Math.hypot(b.x - mx, b.y - my) > size * 0.08) return false;
  // del centro hacia afuera en ocho direcciones se cruza el aro siempre
  for (let k = 0; k < 8; k++) {
    const t = (k * Math.PI) / 4;
    let hit = false;
    for (let r = 0.2; r <= 1.02 && !hit; r += 0.04) {
      const x = Math.round(mx - 0.5 + Math.cos(t) * r * (bw / 2)), y = Math.round(my - 0.5 + Math.sin(t) * r * (bh / 2));
      if (ids[y * w + x] === b.id) { if (r < 0.4) return false; hit = true; }
    }
    if (!hit) return false;
  }
  return true;
}

/** Resuelve la proyección que lleva cuatro puntos en mm a cuatro en píxeles. */
function lensOf(mm: readonly Point[], px: readonly Point[]): Lens | null {
  const m: number[][] = [];
  mm.forEach(([x, y], i) => {
    const [u, v] = px[i];
    m.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]);
  });
  for (let c = 0; c < 8; c++) {
    let best = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(m[r][c]) > Math.abs(m[best][c])) best = r;
    if (Math.abs(m[best][c]) < 1e-9) return null;
    [m[c], m[best]] = [m[best], m[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = m[r][c] / m[c][c];
      for (let k = c; k < 9; k++) m[r][k] -= f * m[c][k];
    }
  }
  return m.map((r, i) => r[8] / r[i]);
}
const see = (l: Lens, [x, y]: Point): Point => {
  const z = l[6] * x + l[7] * y + 1;
  return [(l[0] * x + l[1] * y + l[2]) / z, (l[3] * x + l[4] * y + l[5]) / z];
};

/** Cuatro puntos en el orden del reloj, o null si uno queda dentro de los otros. */
function around(p: Point[]): Point[] | null {
  const cx = p.reduce((s, [x]) => s + x, 0) / 4, cy = p.reduce((s, [, y]) => s + y, 0) / 4;
  const o = [...p].sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
  return o.every((a, i) => {
    const b = o[(i + 1) % 4], c = o[(i + 2) % 4];
    return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) > 0;
  }) ? o : null;
}

/** Prueba qué aro es cuál: el quinto tiene que caer donde la hoja lo dibuja. */
function match(rings: Point[], sheets: readonly Sheet[]): { sheet: Sheet; lens: Lens; off: number; corners: Point[]; fifth: Point } | null {
  let best: ReturnType<typeof match> = null;
  for (const set of fives(rings)) for (let k = 0; k < 5; k++) {
    const ordered = around(set.filter((_, i) => i !== k));
    if (!ordered) continue;
    for (const sheet of sheets) for (let turn = 0; turn < 4; turn++) {
      const corners = ordered.map((_, i) => ordered[(i + turn) % 4]);
      const lens = lensOf(cornersOf(sheet.frame), corners);
      if (!lens) continue;
      const [a, b] = see(lens, sheet.fifth), span = Math.hypot(corners[1][0] - corners[0][0], corners[1][1] - corners[0][1]) / sheet.frame.wide;
      const off = Math.hypot(a - set[k][0], b - set[k][1]) / span;
      if (!best || off < best.off) best = { sheet, lens, off, corners, fifth: set[k] };
    }
  }
  return best && best.off < 6 ? best : null;
}
function fives(p: Point[]): Point[][] {
  if (p.length <= 5) return p.length === 5 ? [p] : [];
  const out: Point[][] = [], pick = (from: number, set: Point[]) => {
    if (set.length === 5) { out.push(set); return; }
    for (let i = from; i < p.length; i++) pick(i + 1, [...set, p[i]]);
  };
  pick(0, []);
  return out;
}

function findRings(g: Gray, sheets: readonly Sheet[]) {
  let most = 0;
  for (const share of [12, 6, 24]) for (const factor of [0.75, 0.6, 0.88]) {
    const { blobs, ids } = blobsOf(darkMask(g, Math.round(Math.max(g.w, g.h) / share / 2), factor), g.w, g.h);
    const rings = blobs.filter((b) => isRing(b, ids, g.w)).sort((a, b) => b.area - a.area).slice(0, 8);
    const near = rings.filter((b) => b.area > rings[0].area / 6);
    most = Math.max(most, near.length);
    const hit = match(near.map((b): Point => [b.x, b.y]), sheets);
    if (hit) return { hit, most };
  }
  return { hit: null, most };
}

/** Recorte derecho y a escala alrededor de un aro, sacado de la foto entera. */
function patchAt(g: Gray, lens: Lens, [cx, cy]: Point): Gray {
  const side = PATCH * PER_MM, at = new Uint8Array(side * side);
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const [u, v] = see(lens, [cx + (x + 0.5) / PER_MM - PATCH / 2, cy + (y + 0.5) / PER_MM - PATCH / 2]);
    const px = Math.max(0, Math.min(g.w - 1.001, u - 0.5)), py = Math.max(0, Math.min(g.h - 1.001, v - 0.5));
    const i = Math.floor(px), j = Math.floor(py), fx = px - i, fy = py - j, o = j * g.w + i;
    at[y * side + x] = (g.at[o] * (1 - fx) + g.at[o + 1] * fx) * (1 - fy) + (g.at[o + g.w] * (1 - fx) + g.at[o + g.w + 1] * fx) * fy;
  }
  return { w: side, h: side, at };
}

const quantile = (v: number[], q: number) => v.sort((a, b) => a - b)[Math.floor((v.length - 1) * q)];

/** Centro del aro y del hueco (mm dentro del recorte). */
function centres(p: Gray): { ring: Point; hole: Point | null } | null {
  const side = p.w, mid = side / 2, inner: number[] = [], all: number[] = [];
  for (let y = 0; y < side; y += 3) for (let x = 0; x < side; x += 3) {
    const r = Math.hypot(x - mid, y - mid) / PER_MM;
    if (r < RING.outer / 2 + 1) all.push(p.at[y * side + x]);
    if (r < RING.inner / 2 - 2) inner.push(p.at[y * side + x]);
  }
  const white = quantile(inner, 0.85), black = quantile(all, 0.05);
  if (white - black < 40) return null;
  const maskAt = (level: number, r = Infinity, [cx, cy]: Point = [mid, mid]) =>
    Uint8Array.from(p.at, (v, i) => (v < level && Math.hypot((i % side) + 0.5 - cx, Math.floor(i / side) + 0.5 - cy) < r ? 1 : 0));
  const { blobs, ids } = blobsOf(maskAt((white + black) / 2), side, side);
  const ring = blobs.filter((b) => isRing(b, ids, side)).sort((a, b) => b.area - a.area)[0];
  if (!ring) return null;
  // el hueco deja ver la mesa, que puede ser menos oscura que la tinta: se prueba de lo más oscuro a lo más claro
  const inside = (RING.inner / 2 - 0.4) * PER_MM, want = Math.PI * (RING.hole / 2) ** 2 * PER_MM ** 2;
  for (const share of [0.5, 0.62, 0.74, 0.84]) {
    const spots = blobsOf(maskAt(black + (white - black) * share, inside, [ring.x, ring.y]), side, side).blobs;
    const hole = spots.sort((a, b) => b.area - a.area)[0];
    if (!hole || hole.area < want * 0.6 || hole.area > want * 1.6) continue;
    const bw = hole.x1 - hole.x0 + 1, bh = hole.y1 - hole.y0 + 1, full = hole.area / ((Math.PI / 4) * bw * bh);
    if (Math.min(bw, bh) / Math.max(bw, bh) > 0.75 && full > 0.85) return { ring: [ring.x / PER_MM, ring.y / PER_MM], hole: [hole.x / PER_MM, hole.y / PER_MM] };
  }
  return { ring: [ring.x / PER_MM, ring.y / PER_MM], hole: null };
}

/** Lee una hoja de prueba ya cortada, puesta sobre algo oscuro. */
export function readPhoto(photo: Gray, sheets: readonly Sheet[]): Reading {
  const { g, k } = shrink(photo, SEARCH);
  const { hit, most } = findRings(g, sheets);
  if (!hit) return { ok: false, why: 'sin-aros', found: most };
  const { sheet } = hit, full = ([x, y]: Point): Point => [x * k, y * k];
  let spots = [...hit.corners, hit.fifth].map(full);
  const spots0 = spots, [a, b] = spots0, density = Math.hypot(b[0] - a[0], b[1] - a[1]) / sheet.frame.wide;
  if (density < 3) return { ok: false, why: 'borrosa', found: 5 };
  const places = [...cornersOf(sheet.frame), sheet.fifth];
  let close: (Close | null)[] = [];
  // dos vueltas: la primera afina los centros de los aros, la segunda mide con esa perspectiva afinada
  for (let round = 0; round < 2; round++) {
    const lens = lensOf(cornersOf(sheet.frame), spots.slice(0, 4));
    if (!lens) return { ok: false, why: 'sin-aros', found: 5 };
    const read = places.map((p) => { const pixels = patchAt(photo, lens, p), c = centres(pixels); return c && { pixels, ...c }; });
    if (read.some((r) => !r)) return { ok: false, why: 'borrosa', found: 5 };
    spots = read.map((r, i) => see(lens, [places[i][0] + r!.ring[0] - PATCH / 2, places[i][1] + r!.ring[1] - PATCH / 2]));
    close = read.map((r) => (r!.hole ? { pixels: r!.pixels, ring: r!.ring, hole: r!.hole } : null));
  }
  const seen = close.filter((c) => c !== null);
  // con tres huecos alcanza para el cálculo; con menos, no
  if (seen.length < 4) return { ok: false, why: 'sin-huecos', found: seen.length };
  const pairs = close.flatMap((c, i): Pair[] => (c ? [{ from: places[i], to: [places[i][0] + c.hole[0] - c.ring[0], places[i][1] + c.hole[1] - c.ring[1]] }] : []));
  return { ok: true, sheet, pairs, close: seen };
}

export const grayOf = ({ data, width, height }: { data: Uint8ClampedArray; width: number; height: number }): Gray => {
  const at = new Uint8Array(width * height);
  for (let i = 0, j = 0; j < at.length; i += 4, j++) at[j] = (data[i] * 54 + data[i + 1] * 183 + data[i + 2] * 19) >> 8;
  return { w: width, h: height, at };
};
