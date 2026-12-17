// Separa un diseño plano en sus colores: cada tinta se pinta sola (blanca sobre negro) con el mismo motor del lienzo.
import { INK, assetOf } from '../botones/assets';
import { hex, luma } from '../botones/color';
import { paint, type Design, type Sources } from '../botones/model';
import { colorsOf, mapColors } from '../botones/recolor';
import { extent, shapeOf } from '../productos/superficies';
import { VINYLS } from '../productos/catalogo';
import { inkPaths, type Ink } from './svg';
import type { Field } from './trazo';

type Canvas = { width: number; height: number; getContext(k: '2d', o?: object): CanvasRenderingContext2D | null };
const MAX_PX = 4200;

/** El vinil más parecido, para llamar al color por su nombre. */
export function vinylName(color: string) {
  const a = hex(color), far = (h: string) => hex(h).reduce((s, v, i) => s + (v - a[i]) ** 2, 0);
  return Object.entries(VINYLS).sort((x, y) => far(x[1]) - far(y[1]))[0][0];
}

/** Sin lo que el vinil no puede hacer: fondo, transparencias, degradados, texturas, sombras difusas e imágenes a color. */
export function flatten(d: Design): Design {
  const c = structuredClone(d);
  c.bg = { ...c.bg, kind: 'none', grain: 0 };
  // un marco de botón queda guardado al pasar a un producto, pero no se ve
  delete c.frame;
  for (const l of c.layers) if (l.type === 'image' && !l.tint && assetOf(l.photo)?.recolor) l.tint = INK;
  c.layers = c.layers.filter((l) => !l.hidden && l.opacity > 0 && (l.type !== 'image' || l.tint));
  for (const l of c.layers) {
    l.opacity = 1;
    if (l.type !== 'text') { delete l.surface; delete l.grain; }
    if (l.type !== 'image') delete l.gradient;
    // la sombra queda nítida, también la de una sola medida (que siempre es difusa)
    if (l.type === 'text' && (l.shadow || l.shadowBlur)) Object.assign(l, { shadowX: l.shadowX ?? 0, shadowY: l.shadowY ?? l.shadow, shadowBlur: 0 });
  }
  return c;
}

/**
 * Las tintas de `d` como contornos en mm (origen: esquina de arriba a la izquierda del área).
 * `detail` = píxeles por mm con que se traza (pocos bastan para saber qué colores hay).
 * `src` debe teñir cada imagen con el `tint` de la capa que recibe (aquí, blanco o negro).
 */
export function separate(d: Design, canvas: (w: number, h: number) => Canvas, src: Sources, detail = 14): Ink[] {
  const flat = flatten(d), sh = shapeOf(d.shape), [w, h] = extent(sh);
  const ppmm = Math.min(detail, MAX_PX / Math.max(w, h)), W = Math.ceil(w * ppmm), H = Math.ceil(h * ppmm);
  const names = new Map<string, number>();
  return colorsOf(flat).sort((a, b) => luma(b) - luma(a)).map((color) => {
    const c = canvas(W, H), ctx = c.getContext('2d', { willReadFrequently: true })!;
    const only = mapColors(structuredClone(flat), (x) => (x === color ? '#ffffff' : '#000000'));
    ctx.translate(W / 2 - (sh.side * ppmm) / 2, H / 2 - (sh.side * ppmm) / 2);
    paint(ctx, only, ppmm, src);
    const base = vinylName(color), times = (names.get(base) ?? 0) + 1;
    names.set(base, times);
    return { color, name: times > 1 ? `${base} ${times}` : base, paths: inkPaths(whiteness(ctx.getImageData(0, 0, W, H).data, W, H), ppmm) };
  }).filter((i) => i.paths.length);
}

/** Cuánto hay de la tinta en cada píxel: blanco por opacidad. */
function whiteness(px: Uint8ClampedArray, w: number, h: number): Field {
  const at = new Float32Array(w * h);
  for (let i = 0; i < at.length; i++) at[i] = (px[i * 4] / 255) * (px[i * 4 + 3] / 255);
  return { w, h, at };
}

