// Ayudantes compartidos por las plantillas de «andino».
import type { ShapeId } from '../../config';
import { type TextLayer } from '../../model';
import { dims, text } from '../kit';

/** Cuánto sube el centro de las mayúsculas respecto de `y` (texto con baseline al medio), en em. */
export const CAP_MID: Record<string, number> = { Anton: 0.15, Bungee: 0.085, Shrikhand: 0.135, 'Bebas Neue': 0.1 };
/** `y` para que las mayúsculas queden centradas visualmente en `at`. */
export const capAt = (font: string, size: number, at: number) => at + (CAP_MID[font] ?? 0.1) * size;
/** Texto con sombra desplazada nítida (look de imprenta desfasada). */
export const punch = (t: string, font: string, size: number, at: number, o: Partial<TextLayer> = {}): TextLayer =>
  text(t, { font, size, y: capAt(font, size, at), shadowBlur: 0, ...o });
export const sq = (s: ShapeId) => !dims(s).round;
