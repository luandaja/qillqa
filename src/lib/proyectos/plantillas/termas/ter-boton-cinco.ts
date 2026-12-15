import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { TONOS } from '../_coleccion';
import { vapor } from '../coleccion/_terma';

const [agua, medio, , hondo, claro] = TONOS[1];
// la cabeza asoma y no piensa salir
export default {
  order: 1,
  id: 'ter-boton-cinco', name: 'Cinco minutitos más', style: 'Divertido', occasion: 'Aguas termales',
  make: () => ({
    bg: bg({ a: hondo }),
    layers: [
      text('CINCO MINUTITOS', { name: 'Frase', font: 'Anton', size: 6.6, color: agua, y: -15.6, maxW: 40 }),
      text('MÁS', { name: 'Remate', font: 'Anton', size: 12, color: claro, y: -2, maxW: 34 }),
      shape('circle', 10, { name: 'Cabeza', y: 11.6, fill: '#c0743c' }),
      shape('rect', 11, { name: 'Toalla', h: 3, y: 6.6, fill: claro }),
      shape('rect', 80, { name: 'Agua', h: 24, y: 24.4, fill: medio }),
      vapor([[-13, 11, 9], [13, 11, 9]], medio, 1.2),
      shape('rect', 22, { name: 'Onda 1', h: 0.8, x: -2, y: 15.4, fill: claro }),
      shape('rect', 12, { name: 'Onda 2', h: 0.8, x: 8, y: 18.2, fill: claro }),
    ],
  }),
} satisfies Template;
