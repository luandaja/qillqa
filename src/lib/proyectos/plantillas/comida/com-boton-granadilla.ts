import { shape, type Template } from '../../../botones/templates/kit';
import { semillas } from '../_trazos';
import { fosforos } from './_mercado';

export default {
  order: 4,
  id: 'com-boton-granadilla', name: 'Granadilla', style: 'Ilustrado', occasion: 'Comida',
  make: fosforos('#1f4c9b', '#fbf3df', 'GRANADILLA', (y) => [
    shape('circle', 25.5, { name: 'Cáscara', fill: '#f08a24', y }),
    shape('circle', 21.8, { name: 'Pulpa', fill: '#fbf3df', y }),
    semillas(24, 1.82, 1.5, { name: 'Gajos', fill: '#c9d3d6', y }),
    semillas(24, 1.82, 0.85, { name: 'Pepas', fill: '#17233f', y }),
  ]),
} satisfies Template;
