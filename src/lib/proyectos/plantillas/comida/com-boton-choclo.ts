import { drawing, type Template } from '../../../botones/templates/kit';
import { granos, ovalo } from '../_trazos';
import { fosforos } from './_mercado';

const HOJA = 'M0 14C-7 12-11.5 5-10.6-4C-7.4 0-4.6 5 0 14ZM0 14C7 12 11.5 5 10.6-4C7.4 0 4.6 5 0 14Z';
export default {
  order: 1,
  id: 'com-boton-choclo', name: 'Choclo', style: 'Ilustrado', occasion: 'Comida',
  make: fosforos('#c62f28', '#f8ebc6', 'CHOCLO', (y) => [
    ovalo(13.4, 26, { name: 'Coronta', fill: '#7a1713', y: y - 1 }),
    granos(13, 24, 5, 9, { name: 'Granos', fill: '#f8ebc6', y: y - 1 }),
    drawing(HOJA, [22, 28], { name: 'Panca', fill: '#1d6b48', y }),
  ]),
} satisfies Template;
