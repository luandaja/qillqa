import type { Template } from '../../../botones/templates/kit';
import { mancha } from '../_trazos';
import { fosforos } from './_mercado';

export default {
  order: 3,
  id: 'com-boton-papa', name: 'Papa nativa', style: 'Ilustrado', occasion: 'Comida',
  make: fosforos('#1f6f54', '#f4e9cf', 'PAPA NATIVA', (y) => [
    mancha(14.6, 11.4, [[2, 0.04, 1], [3, 0.03, 2]], { name: 'Cáscara', fill: '#2a1640', y }),
    mancha(13.2, 10, [[2, 0.04, 1], [3, 0.03, 2]], { name: 'Pulpa', fill: '#f4e9cf', y }),
    mancha(10.6, 7.6, [[7, 0.08, 0.4], [3, 0.05, 2]], { name: 'Anillo', fill: '#6d2c8e', y }),
    mancha(7.4, 5, [[5, 0.13, 1.2], [2, 0.05, 0]], { name: 'Claro', fill: '#f4e9cf', y }),
    mancha(4.2, 2.7, [[5, 0.16, 0.3]], { name: 'Corazón', fill: '#6d2c8e', y }),
  ]),
} satisfies Template;
