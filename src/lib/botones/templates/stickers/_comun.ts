// Ayudantes compartidos por las plantillas de «stickers».
import { CURVE_K, frameWidth, type Frame, type TextLayer } from '../../model';
import { dims, onBand } from '../kit';

export type S = Parameters<typeof dims>[0];
/** Sombra desplazada nítida (de imprenta). */
export const crisp = (d: number, color: string): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });
/** Alto de mayúscula por mm de `size`. */
export const CAP: Record<string, number> = { Anton: 0.86, 'Bebas Neue': 0.7 };
/** Como `onBand`, pero la letra queda ≥ 2,1 mm dentro de la cara aunque la banda sea angosta. */
export const bandText = (s: S, fr: Frame, t: string, where: 'top' | 'bottom', o: Partial<TextLayer>): TextLayer => {
  const { R, round } = dims(s);
  const l = onBand(s, fr, t, where, o);
  const cap = l.size * (CAP[l.font] ?? 0.72);
  const mid = R - Math.max(frameWidth(s, fr) / 2, 2.1 + cap / 2), up = where === 'top';
  return { ...l, y: up ? -mid : mid, curve: round ? (up ? 1 : -1) * (CURVE_K / mid) : 0 };
};
