import { type Template } from '../../../botones/templates/kit';
import { claro, horizonte, tierra } from '../_coleccion';
import { slot } from '../../../botones/templates/fotos/_comun';

// la foto llena el cielo hasta los dobleces; el número y la fecha van encima, en claro
export default {
  order: 6,
  id: 'col-viaje-foto', name: 'Imán de viaje: tu foto', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => {
    const m = horizonte([slot(-32, -32, 32, 9)], { lugar: 'HUCHUY QOSQO', dato: 'Lamay, Cusco', fecha: 'may 2026', numero: 'N.º 6' });
    for (const l of m.layers) if (l.type === 'text' && (l.name === 'Número' || l.name === 'Fecha')) Object.assign(l, { color: claro, shadow: 0.4, shadowColor: tierra });
    return m;
  },
} satisfies Template;
