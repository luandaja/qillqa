// Ayudantes compartidos por las plantillas de «familia».
import { newFilter, type Filter, type TextLayer } from '../../model';

export const look = (o: Partial<Filter>): Filter => ({ ...newFilter(), ...o });
/** Sombra desplazada nítida (de imprenta). */
export const drop = (color: string, d = 0.8): Partial<TextLayer> => ({ shadowX: d, shadowY: d, shadowBlur: 0, shadowColor: color });
/** Texto sobre el tramo liso de una banda de `w` mm: mayúscula de w − 4 mm (2 mm de aire al borde de la cara y a la ventana). */
export const bandText = (w: number, font = 'Bebas Neue', cap = 0.7) => ({ font, size: (w - 4) / cap, spacing: 0.35 });
