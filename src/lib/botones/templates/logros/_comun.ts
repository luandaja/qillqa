// Ayudantes compartidos por las plantillas de «logros».
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type ImageLayer, type Layer, type TextLayer } from '../../model';
import { dims, photo, shape } from '../kit';

export const look = (o: Partial<Filter> = {}): Filter => ({ ...newFilter(), ...o });
/** Foto a sangre: cubre toda la pieza (el marco o las bandas tapan lo que sobra). */
export const fullPhoto = (s: ShapeId, o: Partial<ImageLayer> = {}) => photo(dims(s).side + 2, o);
/**
 * Hueco de foto recortado a un rectángulo propio (x0, y0)–(x1, y1), en mm desde el centro.
 * La foto arranca centrada en su hueco y lo cubre; lo que sobra no se sale (máscara `rect` con centro propio).
 */
export const slot = (x0: number, y0: number, x1: number, y1: number, o: Partial<ImageLayer> = {}): ImageLayer => {
  const x = (x0 + x1) / 2, y = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
  const p = photo(Math.max(w, h), { x, y, ...o });
  p.mask = { shape: 'rect', size: w, h, x, y, stroke: 0, color: '#ffffff' };
  return p;
};
/** Sombra desplazada nítida (look de impresión). */
export const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });
/** Letra de meme: condensada, blanca, con contorno negro. */
export const MEME: Partial<TextLayer> = { font: 'Anton', color: '#FFFFFF', outline: 0.55, outlineColor: '#111111', spacing: 0.3 };
/** Birrete: tabla en rombo, copa y borla. `k` = escala (1 ≈ 20 mm de ancho). */
export const birrete = (cx: number, cy: number, k: number, ink: string, tassel: string): Layer[] => [
  shape('semicirculo', 11 * k, { h: 5.5 * k, rot: 180, x: cx, y: cy + 3.2 * k, fill: ink, name: 'Copa' }),
  shape('rombo', 21 * k, { h: 8 * k, x: cx, y: cy, fill: ink, name: 'Tabla' }),
  shape('rect', 0.7 * k, { h: 6.5 * k, x: cx + 6 * k, y: cy + 3.4 * k, fill: tassel, name: 'Cordón' }),
  shape('gota', 2.4 * k, { h: 3.2 * k, x: cx + 6 * k, y: cy + 7 * k, fill: tassel, name: 'Borla' }),
];
/** Manzana para la profe: cuerpo, rabito y hoja. */
export const manzana = (cx: number, cy: number, k: number): Layer[] => [
  shape('rect', 0.8 * k, { h: 3 * k, x: cx + 0.3 * k, y: cy - 4.6 * k, rot: 12, fill: '#6B4423', name: 'Rabito' }),
  shape('gota', 2.6 * k, { h: 4 * k, x: cx + 2.4 * k, y: cy - 5 * k, rot: 60, fill: '#7BC67E', name: 'Hoja' }),
  shape('circle', 5.6 * k, { x: cx - 1.7 * k, y: cy, fill: '#E63946', name: 'Manzana' }),
  shape('circle', 5.6 * k, { x: cx + 1.7 * k, y: cy, fill: '#E63946', name: 'Manzana' }),
  shape('circle', 7 * k, { h: 5 * k, x: cx, y: cy + 1.6 * k, fill: '#E63946', name: 'Manzana' }),
];
