// Ayudantes compartidos por las plantillas de «fotos».
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer, type MaskId, type TextLayer } from '../../model';
import { dims, photo, shape } from '../kit';

export const look = (o: Partial<Filter> = {}): Filter => ({ ...newFilter(), ...o });
/** Sombra desplazada nítida (de imprenta). */
export const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });
/** Hueco con máscara centrada en (x, y); `h` solo para el rectángulo. La foto cubre el recorte con 1 mm de sobra. */
export const hole = (
  m: MaskId, size: number, x: number, y: number,
  o: { h?: number; stroke?: number; color?: string; filter?: Filter; name?: string } = {},
): ImageLayer => {
  const p = photo(Math.max(size, o.h ?? size) + 2, { x, y, filter: o.filter ?? look(), name: o.name ?? 'Foto' });
  p.mask = { shape: m, size, h: o.h, x, y, stroke: o.stroke ?? 0, color: o.color ?? '#FFFFFF' };
  return p;
};
/** Hueco rectangular de (x0, y0) a (x1, y1) en mm desde el centro (para fotos a sangre partidas). */
export const slot = (x0: number, y0: number, x1: number, y1: number, o: { filter?: Filter; name?: string } = {}) =>
  hole('rect', x1 - x0, (x0 + x1) / 2, (y0 + y1) / 2, { h: y1 - y0, ...o });
/** Banda horizontal que sangra hasta el corte: de `top` hacia abajo (o hacia arriba con `up`). */
export const bandRect = (s: ShapeId, top: number, fill: string, up = false) => {
  const E = dims(s).side / 2 + 1;
  const [a, b] = up ? [-E, top] : [top, E];
  return shape('rect', 2 * E, { h: b - a, y: (a + b) / 2, fill, name: 'Banda' });
};
