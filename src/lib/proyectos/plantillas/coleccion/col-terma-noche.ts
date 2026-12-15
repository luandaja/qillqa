import { drawing, type Template } from '../../../botones/templates/kit';
import { cielo, claro, fondoCerca, fondoLejos, horizonte, tierra } from '../_coleccion';
import { poza, vapor } from './_terma';

const ESTRELLAS = [[-20, -14, 0.5], [-13, -16, 0.35], [-6, -12, 0.45], [1, -16, 0.4], [6, -11.6, 0.3], [20, -10, 0.45], [-17, -9, 0.3]].map(([x, y, r]) => `M${x} ${y - r * 2.4}L${x + r * 0.7} ${y - r * 0.7}L${x + r * 2.4} ${y}L${x + r * 0.7} ${y + r * 0.7}L${x} ${y + r * 2.4}L${x - r * 0.7} ${y + r * 0.7}L${x - r * 2.4} ${y}L${x - r * 0.7} ${y - r * 0.7}Z`).join('');
export default {
  order: 31,
  id: 'col-terma-noche', name: 'Aguas termales: de noche', style: 'Colección', occasion: 'Aguas termales',
  fits: ['square'],
  make: () => {
    const m = horizonte([
      drawing(ESTRELLAS, [64, 40], { name: 'Estrellas', fill: claro }),
      drawing('M14.6 -15.6A5 5 0 1 0 18.4 -7.6A6.4 6.4 0 0 1 14.6 -15.6Z', [64, 40], { name: 'Luna', fill: claro }),
      fondoLejos([[-19, -5], [-12, -8], [-4, -5], [5, -9], [12, -5], [19, -6]]),
      fondoCerca([[-19, 0], [-12, -2.4], [12, -2.4], [19, 0]]),
      ...poza(3),
      vapor([[-12, -3.6, 8], [0, -5, 10], [11.6, -3.6, 6]]),
    ], { lugar: 'LARES', dato: 'Calca, Cusco', fecha: '2026', numero: '40 °C' }, 'Temperatura');
    m.bg.a = tierra;
    for (const l of m.layers) if (l.type === 'text' && (l.name === 'Temperatura' || l.name === 'Fecha')) l.color = cielo;
    return m;
  },
} satisfies Template;
