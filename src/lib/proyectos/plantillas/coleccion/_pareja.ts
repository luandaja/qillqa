// La foto que acompaña a un imán ilustrado: mismo tono, mismo lugar, y el cerro del dibujo sigue de largo por delante.
import type { Layer } from '../../../botones/model';
import { bg, shape, text, type Made } from '../../../botones/templates/kit';
import { cielo, claro, tierra } from '../_coleccion';

export const pareja = (capas: Layer[], frase: string, lugar: string): Made => ({
  bg: bg({ a: cielo }),
  layers: [
    ...capas,
    shape('rect', 64, { name: 'Tierra', h: 24, y: 20.5, fill: tierra }),
    text(frase, { name: 'Frase', font: 'Anton', size: 5.6, spacing: 0.2, color: claro, y: 15.2, maxW: 43 }),
    text(lugar, { name: 'Lugar', font: 'Space Grotesk Variable', weight: 700, size: 3.5, color: cielo, y: 21.3, maxW: 43 }),
  ],
});
