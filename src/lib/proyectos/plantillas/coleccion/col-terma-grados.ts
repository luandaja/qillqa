import { drawing, text, type Template } from '../../../botones/templates/kit';
import { cerca, fondoCerca, fondoLejos, horizonte, lejos, onda, tierra } from '../_coleccion';
import { poly } from '../_trazos';
import { vapor } from './_terma';

// los grados en grande, saliendo del agua
export default {
  order: 32,
  id: 'col-terma-grados', name: 'Aguas termales: los grados', style: 'Colección', occasion: 'Aguas termales',
  fits: ['square'],
  make: () => {
    const m = horizonte([
      vapor([[-18, -4, 11], [18, -4, 11]], lejos, 1.3),
      fondoLejos(onda(-25, 25, 60, (t) => -1 + 1.4 * Math.sin(6 * Math.PI * t))),
      text('44 °C', { name: 'Temperatura', font: 'Anton', size: 15, color: tierra, y: -5.6, maxW: 34 }),
      fondoCerca(onda(-25, 25, 60, (t) => 4 - 1.4 * Math.sin(6 * Math.PI * t))),
      drawing(poly([[-32, 9], [-32, 7], ...onda(-25, 25, 60, (t) => 7 + 0.7 * Math.sin(6 * Math.PI * t)), [32, 7], [32, 9]]), [64, 40], { name: 'Fondo del agua', fill: tierra }),
    ], { lugar: 'COCALMAYO', dato: 'Santa Teresa, Cusco', fecha: '2026', numero: '' });
    m.layers = m.layers.filter((l) => l.name !== 'Número');
    for (const l of m.layers) if (l.name === 'Fecha') Object.assign(l, { x: 0, maxW: 40, color: cerca });
    return m;
  },
} satisfies Template;
