// Ayudantes compartidos por las plantillas de «grafico».
import type { TextLayer } from '../../model';

/** Ancho de la palabra por cada mm de `size` (fuente estática, sin espaciado). */
export const W: Record<string, number> = {
  estoy: 2.983, aquí: 2.334, lee: 1.667, más: 2.278,
};
/** Centro x para que la palabra empiece en x0. */
export const flush = (word: string, size: number, x0: number) => x0 + (W[word] * size) / 2;
/** Sombra desplazada nítida (de imprenta). */
export const crisp = (x: number, y: number, color: string): Partial<TextLayer> => ({ shadowX: x, shadowY: y, shadowBlur: 0, shadowColor: color });
