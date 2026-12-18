// Ponerle una paleta a un diseño entero. Lo usan el panel «Paletas» y las herramientas para agentes.
import { areaOf } from '../productos/superficies';
import { norm } from './color';
import type { Design } from './model';
import { recolor } from './recolor';
import { keepReadable } from './reshape';

/** Una copia de `base` con esa paleta. */
export function painted(base: Design, colors: string[], variant = 0) {
  const d = recolor(structuredClone(base), colors, variant);
  d.palette = colors.map(norm);
  // en un sticker el texto suele ir directo sobre el borde, que también cambió
  if (areaOf(d.shape)?.product.contour) keepReadable(d);
  return d;
}
