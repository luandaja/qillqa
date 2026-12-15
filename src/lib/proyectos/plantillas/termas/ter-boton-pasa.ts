import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { TONOS } from '../_coleccion';

const [rosa, , guinda, uva] = TONOS[2];
const DEDOS = [[-13.5, -10], [-4.5, -17], [4.5, -16], [13.5, -7]] as const;
const dedo = ([x, y]: readonly [number, number]) => `M${x - 4} 30V${y}A4 4 0 0 1 ${x + 4} ${y}V30Z`;
// arrugas, como después de una hora en la poza
const arrugas = ([x, y]: readonly [number, number]) => [0.2, 2.2, 4.2, 10.6, 12.2].map((d, i) => `M${x - 2.2} ${y + d}Q${x - 0.6} ${y + d - 0.9 + (i % 2) * 1.6} ${x + 2.2} ${y + d - 0.2}`).join('');
export default {
  order: 2,
  id: 'ter-boton-pasa', name: 'Dedos de pasa', style: 'Divertido', occasion: 'Aguas termales',
  make: () => ({
    bg: bg({ a: rosa }),
    layers: [
      drawing(DEDOS.map(dedo).join(''), [60, 60], { name: 'Dedos', fill: guinda, y: 4 }),
      drawing(DEDOS.map(arrugas).join(''), [60, 60], { name: 'Arrugas', filled: false, stroke: 0.6, strokeColor: rosa, y: 4 }),
      drawing('M-40 9H40V40H-40Z', [80, 80], { name: 'Franja', fill: uva }),
      text('DEDOS DE PASA', { name: 'Frase', font: 'Anton', size: 6.6, color: '#fdf1e6', y: 14, maxW: 38 }),
    ],
  }),
} satisfies Template;
