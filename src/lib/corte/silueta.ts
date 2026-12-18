// La silueta de un dibujo, con un borde parejo alrededor: por ahí se corta un sticker. Solo geometría, sin lienzo.
import { areaOfLoop, contours, simplify, type Field, type Point } from './trazo';

const FAR = 1e12;

/**
 * Distancia al cuadrado (px²) al cero más cercano en una fila de `n`, sobre el mismo arreglo (Felzenszwalb y Huttenlocher).
 * Lo que está en FAR nunca es lo más cercano, así que no entra a la cuenta: casi todo el lienzo es aire.
 */
function edt1d(f: Float64Array, from: number, n: number, line: Float64Array, v: Int32Array, z: Float64Array) {
  let k = -1;
  for (let q = 0; q < n; q++) {
    const at = (line[q] = f[from + q]);
    if (at >= FAR) continue;
    let s = -FAR;
    while (k >= 0) {
      const r = v[k];
      s = (at - line[r] + q * q - r * r) / (2 * (q - r));
      if (s > z[k]) break;
      k--;
    }
    k++;
    v[k] = q; z[k] = k ? s : -FAR; z[k + 1] = FAR;
  }
  if (k < 0) return;
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    f[from + q] = line[r] + (q - r) ** 2;
  }
}
/** Columnas que se copian juntas: leerlas de a una salta de fila en fila y casi todo el tiempo se va en esperar a la memoria. */
const BLOCK = 16;
/** Lo que aporta un píxel según cuánto se llena (0–1), para no ir en escalera. */
const seed = (c: number) => (c <= 0 ? FAR : Math.max(0, 0.5 - c) ** 2);
/** Distancia en px de cada punto a la zona llena, sobre el mismo arreglo; `f` llega con el `seed` de cada píxel. */
function distance(f: Float64Array, w: number, h: number): Float64Array {
  const n = Math.max(w, h), line = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), cols = new Float64Array(BLOCK * h);
  for (let x = 0; x < w; x += BLOCK) {
    const m = Math.min(BLOCK, w - x);
    for (let y = 0; y < h; y++) for (let c = 0; c < m; c++) cols[c * h + y] = f[y * w + x + c];
    for (let c = 0; c < m; c++) edt1d(cols, c * h, h, line, v, z);
    for (let y = 0; y < h; y++) for (let c = 0; c < m; c++) f[y * w + x + c] = cols[c * h + y];
  }
  for (let y = 0; y < h; y++) edt1d(f, y * w, w, line, v, z);
  for (let i = 0; i < f.length; i++) f[i] = Math.sqrt(f[i]);
  return f;
}
/** La parte del lienzo con dibujo, más `pad` px alrededor: afuera no hay nada que medir. */
function cropOf({ w, h, at }: Field, pad: number) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let a = 0, b = w - 1;
    while (a < w && !(at[row + a] > 0)) a++;
    if (a === w) continue;
    while (!(at[row + b] > 0)) b--;
    if (a < x0) x0 = a;
    if (b > x1) x1 = b;
    if (y < y0) y0 = y;
    y1 = y;
  }
  if (x1 < 0) return null;
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
  return { x0, y0, w: Math.min(w, x1 + pad + 1) - x0, h: Math.min(h, y1 + pad + 1) - y0 };
}

const unit = (v: number) => Math.max(0, Math.min(1, v));
const inside = ([x, y]: Point, loop: Point[]) => {
  let hit = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const [xi, yi] = loop[i], [xj, yj] = loop[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

/** Pesos de una campana de ±10 puntos: el contorno trae un punto por píxel, más o menos. */
const BELL = Array.from({ length: 21 }, (_, i) => Math.exp(-((i - 10) ** 2) / 32));
/** Alisa el temblor de los píxeles (ondas de menos de un píxel de alto), que en una curva larga se nota. */
function smooth(loop: Point[]): Point[] {
  const n = loop.length;
  if (n < BELL.length * 2) return loop;
  const all = BELL.reduce((a, b) => a + b);
  return loop.map((_, i) => {
    let x = 0, y = 0;
    for (let k = 0; k < BELL.length; k++) { const p = loop[(i + k - 10 + n) % n]; x += p[0] * BELL[k]; y += p[1] * BELL[k]; }
    return [x / all, y / all];
  });
}

export interface Silhouette {
  /** Borde alrededor del dibujo (mm). */
  edge: number;
  /** Rendijas más angostas que el doble de esto se cierran: la cuchilla no entra bien y el sticker se rompería ahí (mm). */
  close?: number;
  /** Piezas menores a esto no se cortan (mm²). */
  speck?: number;
}
/**
 * Los contornos de corte de `art` (opacidad por píxel, `ppmm` píxeles por mm), en mm desde su centro. Sin huecos: lo de
 * adentro de una «O» queda en el sticker. Más de uno = piezas sueltas.
 */
export function silhouette({ w, h, at }: Field, ppmm: number, { edge, close = 1.2, speck = 2 }: Silhouette): Point[][] {
  const reach = (edge + close) * ppmm, back = close * ppmm;
  const box = cropOf({ w, h, at }, Math.ceil(reach) + 3);
  if (!box) return [];
  // crecer de más y volver: lo que se tocó en el camino queda unido
  const out = new Float64Array(box.w * box.h);
  for (let y = 0, i = 0; y < box.h; y++) for (let x = 0, j = (y + box.y0) * w + box.x0; x < box.w; x++) out[i++] = seed(at[j++]);
  distance(out, box.w, box.h);
  for (let i = 0; i < out.length; i++) out[i] = seed(unit(0.5 + out[i] - reach));
  const air = distance(out, box.w, box.h), field = new Float32Array(out.length);
  for (let i = 0; i < field.length; i++) field[i] = unit(0.5 + air[i] - back);
  const loops = contours({ w: box.w, h: box.h, at: field }, 0.5, box)
    .map((loop) => loop.map(([x, y]): Point => [(x - w / 2) / ppmm, (y - h / 2) / ppmm]))
    .sort((a, b) => Math.abs(areaOfLoop(b)) - Math.abs(areaOfLoop(a)));
  const kept: Point[][] = [];
  for (const loop of loops) {
    const area = areaOfLoop(loop);
    if (Math.abs(area) < speck || area * areaOfLoop(loops[0]) < 0 || kept.some((k) => inside(loop[0], k))) continue;
    kept.push(loop);
  }
  return kept.map((loop) => simplify(smooth(loop), 0.12 / ppmm)).filter((loop) => loop.length > 2);
}
