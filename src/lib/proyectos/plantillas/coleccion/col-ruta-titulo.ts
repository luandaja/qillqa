import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { cerca, cielo, claro, tierra } from '../_coleccion';
import { comun, enRuta } from './_orilla';
import { tramo } from './_paisaje';
import { VIAS, type Via } from '../../vias';
import type { Layer } from '../../../botones/model';

const sube = (via: Via) => (VIAS[via].lados as readonly string[]).includes('arr');
// la primera de una ruta: dice de qué viaje son las demás, que así no necesitan nombre
export default {
  ...comun, order: 7, id: 'col-ruta-titulo', name: 'Imán de ruta: título',
  ...enRuta((pista, via) => ({
    bg: bg({ a: cielo }),
    layers: [
      // hasta la pista: si empezara más abajo, quedaría una rendija de cielo
      shape('rect', 64, { name: 'Berma', h: 19, y: 23, fill: cerca }), ...pista,
      // si la pista baja por la derecha, el título va en dos renglones a su lado
      text(sube(via) ? 'ROAD\nTRIP' : 'ROAD TRIP', { name: 'Título', font: 'Anton', size: sube(via) ? 8.6 : 10.4, color: cerca, ...(sube(via) ? { x: -8, y: -11.4, maxW: 24 } : { y: -11.6, maxW: 42 }) }),
      text('574 km', { name: 'Distancia', font: 'Anton', size: 5, color: tierra, x: sube(via) ? -8 : 0, y: sube(via) ? 0.4 : -2, maxW: 24 }),
      { ...tramo('Lima a Prusia', via), size: 4.8, y: 19.4, color: claro } as Layer,
    ],
  })),
} satisfies Template;
