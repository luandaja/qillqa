import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { TONOS } from '../_coleccion';

const [cielo, , rojo, azul, claro] = TONOS[0];
// la poza es un tazón y la gente, las presas
const TAZON = 'M-25 -3H25Q24 17 9 18.6V21H-9V18.6Q-24 17 -25 -3Z';
const cabeza = (x: number) => `M${x - 5} -3Q${x - 4.6} -7.6 ${x - 2.4} -8.2A3.2 3.8 0 1 1 ${x + 2.4} -8.2Q${x + 4.6} -7.6 ${x + 5} -3Z`;
export default {
  order: 3,
  id: 'ter-stk-caldo', name: 'Modo caldo', style: 'Divertido', occasion: 'Aguas termales',
  product: 'sticker', zone: 'contorno', base: claro, edge: 2,
  make: () => ({
    layers: [
      drawing([-13, 0, 13].map(cabeza).join(''), [56, 48], { name: 'Gente', fill: azul }),
      drawing([-13, 0, 13].map((x) => `M${x - 3.4} -15.6h6.8v2.6h-6.8Z`).join(''), [56, 48], { name: 'Toallas', fill: cielo }),
      drawing(TAZON, [56, 48], { name: 'Tazón', fill: rojo }),
      drawing('M-25 -3H25Q25 -0.6 24.8 0.8H-24.8Q-25 -0.6 -25 -3Z', [56, 48], { name: 'Borde', fill: cielo }),
      text('MODO CALDO', { name: 'Frase', font: 'Anton', size: 8, color: claro, y: 9.2, maxW: 34 }),
    ],
  }),
} satisfies AreaTemplate;
