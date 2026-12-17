// Una imagen sin fondo, lista para cortarse por su silueta, y sus colores. Solo píxeles, sin lienzo.
import { deltaE, oklch } from '../botones/color';

/** Debajo de esta opacidad (de 255) no se ve nada, pero correría el corte. */
const VEIL = 13;
/** Una mota menor a esta parte de la figura más grande es polvo del recorte, no dibujo. */
const DUST = 0.0002;

export interface Cut { /** Lo que ocupa el dibujo. */ readonly box: readonly [x: number, y: number, w: number, h: number]; /** No tiene nada transparente: el corte será un rectángulo. */ readonly solid: boolean }

/** Borra el velo y el polvo de `rgba` (lo cambia ahí mismo) y dice dónde está el dibujo. Nada si está vacía. */
export function tidyCut(rgba: Uint8ClampedArray, w: number, h: number): Cut | undefined {
  const n = w * h, id = new Int32Array(n), stack = new Int32Array(n), size = [0];
  let solid = true;
  for (let i = 0; i < n; i++) {
    const a = rgba[i * 4 + 3];
    if (a < 250) solid = false;
    if (a < VEIL) rgba[i * 4 + 3] = 0;
  }
  for (let s = 0; s < n; s++) {
    if (id[s] || !rgba[s * 4 + 3]) continue;
    const zone = size.length;
    let top = 0, count = 0;
    const push = (i: number) => { if (!id[i] && rgba[i * 4 + 3]) { id[i] = zone; stack[top++] = i; } };
    push(s);
    while (top) {
      const i = stack[--top], x = i % w;
      count++;
      if (x > 0) push(i - 1);
      if (x < w - 1) push(i + 1);
      if (i >= w) push(i - w);
      if (i < n - w) push(i + w);
    }
    size.push(count);
  }
  const least = size.reduce((a, b) => Math.max(a, b)) * DUST;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < n; i++) {
    if (!id[i]) continue;
    if (size[id[i]] < least) { rgba[i * 4 + 3] = 0; continue; }
    const x = i % w, y = (i - x) / w;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return x1 < 0 ? undefined : { box: [x0, y0, x1 - x0 + 1, y1 - y0 + 1], solid };
}

/** Los colores que más se ven, distintos entre sí, hasta cinco. Uno vivo pesa más que un gris del mismo tamaño. */
export function mainColors(rgba: Uint8ClampedArray): string[] {
  const bins = new Map<number, [n: number, r: number, g: number, b: number]>(), step = Math.max(1, Math.round(rgba.length / 4 / 60000)) * 4;
  let all = 0;
  for (let i = 0; i < rgba.length; i += step) {
    if (rgba[i + 3] < 200) continue;
    const [r, g, b] = [rgba[i], rgba[i + 1], rgba[i + 2]], key = (r >> 5) << 6 | (g >> 5) << 3 | b >> 5, bin = bins.get(key) ?? [0, 0, 0, 0];
    bin[0]++; bin[1] += r; bin[2] += g; bin[3] += b;
    bins.set(key, bin);
    all++;
  }
  const out: string[] = [];
  for (const { color } of [...bins.values()].filter(([n]) => n > all * 0.004).map(([n, ...sum]) => {
    const color = `#${sum.map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('')}`;
    return { color, weight: n * (0.25 + oklch(color).c * 6) };
  }).sort((a, b) => b.weight - a.weight)) if (out.length < 5 && out.every((c) => deltaE(c, color) > 15)) out.push(color);
  return out;
}
