import type { Layer } from '../../../botones/model';
import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { RECTA, VIAS, type Via } from '../../vias';
import { carretera, cerca, cielo, claro, dato, filos, tierra } from '../_coleccion';
import { TRAZOS, tramo } from './_paisaje';

// para cualquier lugar, tenga o no dibujo: la foto lo llena todo y la carretera de la ruta le pasa por delante. Los kilómetros van en
// una placa, que se lee sobre cualquier foto, y las rayas de los costados separan la pista de una foto oscura
const armar = (via: Via) => ({
  bg: bg({ a: cielo }),
  layers: [
    slot(-32, -32, 32, 14),
    // hasta la pista: si empezara más abajo, quedaría una rendija de foto
    shape('rect', 64, { name: 'Berma', h: 19, y: 23, fill: cerca }), ...carretera(TRAZOS[via]), filos(TRAZOS[via]),
    shape('rounded', 15, { name: 'Placa', h: 9.6, x: -13.6, y: -16.8, fill: tierra }),
    dato('N.º 1', { name: 'Número', size: 3, color: cielo, x: -13.6, y: -19, maxW: 12.4 }),
    text('105 km', { name: 'Distancia', font: 'Anton', size: 4.2, color: claro, x: -13.6, y: -15.2, maxW: 12.4 }),
    { ...tramo('Canta', via), size: 4.8, y: 19.4 } as Layer,
  ],
});
export default {
  order: 7, id: 'col-ruta-foto', name: 'Imán de ruta: tu foto', style: 'Colección', occasion: 'Viajes', fits: ['square'],
  make: () => armar(RECTA),
  vias: Object.fromEntries((Object.keys(VIAS) as Via[]).filter((v) => v !== RECTA).map((v) => [v, () => armar(v)])),
} satisfies Template;
