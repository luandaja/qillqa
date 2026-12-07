// Ayudantes compartidos por las plantillas de «temporada».
import { CURVE_K, frameWidth, newFilter, type Filter, type Frame, type Layer, type TextLayer } from '../../model';
import { dims, onBand, shape } from '../kit';

export const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
/** Sombra desplazada nítida (de imprenta). */
export const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });
/** Alto de mayúscula por mm de `size` (medido con la fuente del render). */
export const CAP: Record<string, number> = { Anton: 0.86, 'Bebas Neue': 0.7 };
/**
 * Como `onBand`, pero sin salirse de la zona segura: la letra queda ≥ 2,1 mm dentro de la cara aunque
 * la banda sea angosta (si hace falta, el texto se corre hacia la ventana en vez de quedar centrado).
 */
export const bandText = (s: Parameters<typeof dims>[0], fr: Frame, t: string, where: 'top' | 'bottom', o: Partial<TextLayer>): TextLayer => {
  const { R, round } = dims(s);
  const l = onBand(s, fr, t, where, o);
  const cap = l.size * (CAP[l.font] ?? 0.72);
  const mid = R - Math.max(frameWidth(s, fr) / 2, 2.1 + cap / 2), up = where === 'top';
  return { ...l, y: up ? -mid : mid, curve: round ? (up ? 1 : -1) * (CURVE_K / mid) : 0 };
};
/** Gira un punto (x, y) `deg` grados alrededor de (cx, cy). */
export const turn = (x: number, y: number, deg: number, cx = 0, cy = 0): [number, number] => {
  const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};
/** Racimo de uvas (3-2-1) con tallo y hoja; (cx, cy) = centro de la fila de arriba, `d` = diámetro de cada uva, `cut` = contorno de separación. */
export const racimo = (cx: number, cy: number, d: number, grape: string, stem: string, cut: string): Layer[] => {
  const s = d * 0.92, h = d * 0.8;
  const pts: [number, number][] = [[-s, 0], [0, 0], [s, 0], [-s / 2, h], [s / 2, h], [0, 2 * h]];
  return [
    shape('rect', d * 0.22, { h: d * 0.9, x: cx, y: cy - d * 0.85, rot: 12, fill: stem, name: 'Tallo' }),
    shape('gota', d * 0.9, { x: cx - d * 0.75, y: cy - d * 0.95, rot: -60, fill: grape, name: 'Hoja' }),
    ...pts.map(([x, y]) => shape('circle', d, { x: cx + x, y: cy + y, fill: grape, stroke: d * 0.14, strokeColor: cut, name: 'Uva' })),
  ];
};
