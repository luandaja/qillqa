import { bg, shape, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';
import { cielo, claro, dato, tierra } from '../_coleccion';
import { comun, enRuta, marca } from './_orilla';

// una parada con foto: sirve para cualquier lugar. El nombre va en una placa angosta arriba, que se lee sobre cualquier foto
export default {
  ...comun, order: 7, id: 'col-ruta-foto', name: 'Parada de ruta: tu foto con nombre',
  ...enRuta((pista, via) => ({
    bg: bg({ a: cielo }),
    layers: [
      slot(-32, -32, 32, 32), ...pista, ...marca(via),
      shape('rounded', 27, { name: 'Placa', h: 6.4, x: -7.4, y: -18.6, fill: tierra }), dato('Canta · 105 km', { name: 'Lugar', size: 3.5, color: claro, x: -7.4, y: -18.6, maxW: 24 }),
    ],
  })),
} satisfies Template;
