// La pieza entera, con su borde: un botón o un área tienen forma fija; un sticker, la de su propio dibujo.
import { silhouette } from '../corte/silueta';
import type { Point } from '../corte/trazo';
import { areaOf, faceBox, shapeOf, type SurfaceId } from '../productos/superficies';
import { shapePath } from './config';
import { edgeOf, groundOf, layerBox, paint, type Cut, type Design, type Sources } from './model';
import { cutFace, cutLoop } from './troquel';

export const isSticker = (id: SurfaceId) => Boolean(areaOf(id)?.product.contour);

/** Contorno de corte (mm, desde el centro de la pieza) y la caja que ocupa. */
export interface Outline { loops: Point[][]; box: { x0: number; y0: number; x1: number; y1: number } }

/** Cuánto se mira más allá del área: lo que se sale un poco también entra al contorno. */
const ROOM = 1.5;
/** `quick`: mientras se arrastra y en miniaturas (hay que rehacerlo a cada cuadro). `live`: en el lienzo, quieto. `fine`: lo que se corta. */
const DETAIL = { quick: { ppmm: 5, px: 240 }, live: { ppmm: 5, px: 440 }, fine: { ppmm: 14, px: 1700 } } as const;
const made = new Map<string, Outline>(), KEEP = 120;

const boxOf = (points: readonly Point[]) => points.reduce((b, [x, y]) => ({ x0: Math.min(b.x0, x), y0: Math.min(b.y0, y), x1: Math.max(b.x1, x), y1: Math.max(b.y1, y) }), { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
const fixed = new Map<string, Outline>();
/** El de un sticker de forma fija no mira el dibujo: se calcula una vez por forma, medida y borde. */
function fixedOutline(cut: Cut, face: number, edge: number): Outline {
  const key = `${cut}|${face}|${edge}`, hit = fixed.get(key);
  if (hit) return hit;
  const loop = cutLoop(cut, face, edge), out = { loops: [loop], box: boxOf(loop) };
  fixed.set(key, out);
  return out;
}

/** Cambia con lo que cambia el dibujo, también al llegar una fuente (otro ancho de letra) o una foto. */
const keyOf = (d: Design, src: Sources, detail: string) => JSON.stringify([
  detail, d.shape, edgeOf(d), d.bg.kind,
  d.layers.map((l) => (l.hidden ? 0 : [l, l.type === 'text' ? layerBox(l).w : l.type === 'image' ? (l.photo ? src.image(l) : src.muestra?.(l))?.width ?? 0 : 0])),
], (k, v) => (k === 'id' || k === 'name' || k === 'link' ? undefined : v));

export function outlineOf(d: Design, src: Sources, detail: keyof typeof DETAIL = 'live'): Outline {
  if (d.cut) return fixedOutline(d.cut, cutFace(d), edgeOf(d));
  const key = keyOf(d, src, detail), hit = made.get(key);
  if (hit) { made.delete(key); made.set(key, hit); return hit; }
  const sh = shapeOf(d.shape), edge = edgeOf(d), [fw, fh] = faceBox(sh);
  const span = Math.max(fw, fh) * ROOM + 2 * edge + 6, ppmm = Math.min(DETAIL[detail].ppmm, DETAIL[detail].px / span), px = Math.ceil(span * ppmm);
  const c = Object.assign(document.createElement('canvas'), { width: px, height: px }), ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.translate(px / 2 - (sh.side * ppmm) / 2, px / 2 - (sh.side * ppmm) / 2);
  paint(ctx, d, ppmm, src);
  const data = ctx.getImageData(0, 0, px, px).data, at = new Float32Array(px * px);
  for (let i = 0; i < at.length; i++) at[i] = data[i * 4 + 3] / 255;
  const loops = silhouette({ w: px, h: px, at }, ppmm, { edge }), all = loops.flat();
  const out: Outline = {
    loops,
    box: all.length
      ? boxOf(all)
      : { x0: -fw / 2, y0: -fh / 2, x1: fw / 2, y1: fh / 2 },
  };
  made.set(key, out);
  if (made.size > KEEP) made.delete(made.keys().next().value!);
  return out;
}
/** Ancho y alto del sticker cortado (mm). */
export const cutSize = (d: Design, src: Sources, detail: keyof typeof DETAIL = 'live'): [w: number, h: number] => { const { x0, y0, x1, y1 } = outlineOf(d, src, detail).box; return [x1 - x0, y1 - y0]; };

/** Traza los contornos con el origen donde esté el lienzo. */
export function traceLoops(ctx: CanvasRenderingContext2D, loops: Point[][], k = 1) {
  for (const loop of loops) {
    loop.forEach(([x, y], i) => (i ? ctx.lineTo(x * k, y * k) : ctx.moveTo(x * k, y * k)));
    ctx.closePath();
  }
}
/** Traza el borde de la pieza con su centro en (cx, cy), a `k` px por mm. */
export function tracePiece(ctx: CanvasRenderingContext2D, d: Design, src: Sources, cx: number, cy: number, k: number, detail: keyof typeof DETAIL = 'live') {
  if (!isSticker(d.shape)) { const sh = shapeOf(d.shape); shapePath(ctx, sh, sh.side, cx, cy, k); return; }
  ctx.save();
  ctx.translate(cx, cy);
  traceLoops(ctx, outlineOf(d, src, detail).loops, k);
  ctx.restore();
}

/** Fondo y capas, sin lo de atrás. En un sticker de forma fija, solo lo que cae en su cara: lo que el botón dobla no asoma al borde. */
export function paintArt(ctx: CanvasRenderingContext2D, d: Design, scale: number, src: Sources) {
  if (!d.cut) return paint(ctx, d, scale, src);
  const half = (shapeOf(d.shape).side * scale) / 2;
  ctx.save();
  ctx.translate(half, half);
  ctx.beginPath();
  traceLoops(ctx, fixedOutline(d.cut, cutFace(d), 0).loops, scale);
  ctx.clip();
  ctx.translate(-half, -half);
  paint(ctx, d, scale, src);
  ctx.restore();
}

/** La pieza con lo que tiene detrás: el fondo del botón, el color del producto o el borde del sticker. */
export function paintPiece(ctx: CanvasRenderingContext2D, d: Design, scale: number, src: Sources, detail: keyof typeof DETAIL = 'live') {
  const { side } = shapeOf(d.shape);
  if (isSticker(d.shape)) {
    ctx.save();
    ctx.translate((side * scale) / 2, (side * scale) / 2);
    ctx.beginPath();
    traceLoops(ctx, outlineOf(d, src, detail).loops, scale);
    ctx.fillStyle = groundOf({ ...d, bg: { ...d.bg, kind: 'none' } });
    ctx.fill();
    ctx.restore();
  } else if (d.bg.kind === 'none') {
    ctx.fillStyle = groundOf(d);
    ctx.fillRect(0, 0, side * scale, side * scale);
  }
  paintArt(ctx, d, scale, src);
}

/** El sticker ya cortado, con su borde y fondo transparente, a `k` px por mm. */
export function stickerCanvas(d: Design, k: number, src: Sources, detail: keyof typeof DETAIL = 'live') {
  const { x0, y0, x1, y1 } = outlineOf(d, src, detail).box, { side } = shapeOf(d.shape);
  const c = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.ceil((x1 - x0) * k) + 2), height: Math.max(1, Math.ceil((y1 - y0) * k) + 2) });
  const ctx = c.getContext('2d')!;
  ctx.translate(1 - (x0 + side / 2) * k, 1 - (y0 + side / 2) * k);
  paintPiece(ctx, d, k, src, detail);
  return c;
}
