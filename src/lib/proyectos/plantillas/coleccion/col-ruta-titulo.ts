import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { cerca, cielo, claro, tierra } from '../_coleccion';
import { comun, enRuta } from './_orilla';
import { VIAS, type Via } from '../../vias';

const sube = (via: Via) => (VIAS[via].lados as readonly string[]).includes('arr');
// la primera de una ruta, si se quiere: dice de qué viaje son las demás
export default {
  ...comun, order: 7, id: 'col-ruta-titulo', name: 'Título de una ruta',
  ...enRuta((pista, via) => ({
    bg: bg({ a: cielo }),
    layers: [
      shape('rect', 64, { name: 'Berma', h: 18, y: 25.5, fill: cerca }), ...pista,
      text('ROAD\nTRIP', { name: 'Título', font: 'Anton', size: 11.2, color: cerca, x: sube(via) ? -4.4 : 0, y: -7.8, maxW: sube(via) ? 30 : 40 }),
      text('Lima a Prusia', { name: 'Tramo', font: 'Space Grotesk Variable', weight: 700, size: 4.4, color: tierra, x: sube(via) ? -4.4 : 0, y: 8.4, maxW: sube(via) ? 32 : 42 }),
      text('574 km', { name: 'Distancia', font: 'Anton', size: 3.6, color: claro, x: -3, y: 21.8, maxW: 26 }),
    ],
  })),
} satisfies Template;
