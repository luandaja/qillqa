// Ayudantes compartidos por las plantillas de «emojis».
import type { TextLayer } from '../../model';

/** Sombra desplazada nítida (de imprenta). */
export const drop = (c: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: c });
