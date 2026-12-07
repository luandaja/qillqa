// Ayudantes compartidos por las plantillas de «peru».
import type { ShapeId } from '../../config';
import { newFilter, type Filter, type TextLayer } from '../../model';
import { dims, text } from '../kit';

/** Cuánto sube el centro de las mayúsculas respecto de `y` (baseline al medio), en em. Medido con el render. */
export const CAP_MID: Record<string, number> = { Anton: 0.149, 'Bebas Neue': 0.1, Bungee: 0.082, 'Archivo Black': 0.038 };
/** `y` para que el centro de las mayúsculas quede en `at`. */
export const capAt = (font: string, size: number, at: number) => at + (CAP_MID[font] ?? 0.1) * size;
/** Texto de una línea con las mayúsculas centradas en `at`. */
export const cap = (t: string, font: string, size: number, at: number, o: Partial<TextLayer> = {}): TextLayer =>
  text(t, { font, size, ...o, y: capAt(font, size, at) });
/** Sombra desplazada nítida (de imprenta). */
export const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });
export const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
export const sq = (s: ShapeId) => !dims(s).round;
/** Bandera del Cusco, de arriba abajo. */
export const CUSCO = ['#E4202A', '#F28C28', '#F7D417', '#3A9B48', '#36A9E1', '#1D4F9E', '#6B3A8E'];
