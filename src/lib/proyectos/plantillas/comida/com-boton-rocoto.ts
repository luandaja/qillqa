import { drawing, type Template } from '../../../botones/templates/kit';
import { fosforos } from './_mercado';

const FRUTO = 'M0-7.6C3-9.6 10.6-9 11.6-1.6C12.4 5 6.6 12 0 12C-6.6 12-12.4 5-11.6-1.6C-10.6-9-3-9.6 0-7.6Z';
const SOMBRA = 'M6.2-8.6C9-8 11.2-5.6 11.6-1.6C12.4 5 6.6 12 0 12C-2 12-4 11.4-5.8 10.2C4.4 9.6 9.4 1.2 6.2-8.6Z';
const BRILLO = 'M-8.2-2.4C-8-5-6.6-6.2-4.6-6.4C-6-4.6-6.6-2.4-6.6 0.6C-7.6 0-8.2-1-8.2-2.4Z';
const RABO = 'M-6.4-8.4C-4-8.2-2.6-9.4-1.4-10.4C-1.2-12-1.8-13.4-3-14.6L-.4-15.4C1-13.8 1.6-12 1.6-10.4C2.8-9.2 4.4-8.2 6.4-8.2C4.6-6 2.2-5.4 .2-6.6C-1.8-5.2-4.8-5.8-6.4-8.4Z';
export default {
  order: 2,
  id: 'com-boton-rocoto', name: 'Rocoto', style: 'Ilustrado', occasion: 'Comida',
  make: fosforos('#f4b92f', '#1c1b1a', 'ROCOTO', (y) => [
    drawing(FRUTO, [24, 24], { name: 'Rocoto', fill: '#d12d20', y: y + 1 }),
    drawing(SOMBRA, [24, 24], { name: 'Sombra', fill: '#8f1a14', y: y + 1 }),
    drawing(BRILLO, [24, 24], { name: 'Brillo', fill: '#f4b92f', y: y + 1 }),
    drawing(RABO, [24, 31], { name: 'Rabo', fill: '#1c1b1a', y: y + 1 }),
  ]),
} satisfies Template;
