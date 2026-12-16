// La silueta de un dibujo, con un borde parejo alrededor: por ahí se corta un sticker. Solo geometría, sin lienzo.
import { areaOfLoop, contours, simplify, type Field, type Point } from './trazo';

const FAR = 1e12;

/** Distancia al cuadrado (px²) al cero más cercano, en una fila o columna (Felzenszwalb y Huttenlocher). */
function edt1d(f: Float64Array, from: number, step: number, n: number, line: Float64Array, v: Int32Array, z: Float64Array) {
  for (let q = 0; q < n; q++) line[q] = f[from + q * step];
  let k = 0;
  v[0] = 0; z[0] = -FAR; z[1] = FAR;
  for (let q = 1; q < n; q++) {
    let s = 0;
    do {
      const r = v[k];
      s = (line[q] - line[r] + q * q - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q; z[k] = s; z[k + 1] = FAR;
  }
  k = 0;
  for (let q = 0; q < n; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    f[from + q * step] = line[r] + (q - r) ** 2;
  }
}
/** Distancia en px de cada punto a la zona llena; `cover` = cuánto se llena cada píxel (0–1), para no ir en escalera. */
function distance(cover: (i: number) => number, w: number, h: number): Float64Array {
  const f = new Float64Array(w * h), n = Math.max(w, h);
  for (let i = 0; i < f.length; i++) { const c = cover(i); f[i] = c <= 0 ? FAR : Math.max(0, 0.5 - c) ** 2; }
  const line = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < w; x++) edt1d(f, x, w, h, line, v, z);
  for (let y = 0; y < h; y++) edt1d(f, y * w, 1, w, line, v, z);
  for (let i = 0; i < f.length; i++) f[i] = Math.sqrt(f[i]);
  return f;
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
  // crecer de más y volver: lo que se tocó en el camino queda unido
  const out = distance((i) => at[i], w, h);
  const air = distance((i) => unit(0.5 + out[i] - reach), w, h);
  const field = new Float32Array(w * h);
  for (let i = 0; i < field.length; i++) field[i] = unit(0.5 + air[i] - back);
  const loops = contours({ w, h, at: field })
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
