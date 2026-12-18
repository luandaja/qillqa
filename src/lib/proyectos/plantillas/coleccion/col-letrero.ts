import { bg, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { claro, dato } from '../_coleccion';
import { MONTE } from './_biomas';
import { filo } from './_letrero';

// el letrero de la entrada del pueblo: la pieza entera es el tablero
export default {
  order: 8, id: 'col-letrero', name: 'Letrero de ciudad', style: 'Colección', occasion: 'Viajes', fits: ['square', 'round'],
  make: (s) => {
    const redondo = s === 'round', w = redondo ? 45 : 39;
    return { bg: bg({ a: MONTE }), layers: [
      redondo ? ring('circle', 53, 0.9, claro, { name: 'Filo del tablero' }) : filo(0, 0, 45, 45, 0.9),
      dato('BIENVENIDOS A', { name: 'Bienvenida', size: 4, spacing: 0.5, color: claro, y: -12.2, maxW: redondo ? 34 : w }),
      text('CANTA', { name: 'Lugar', font: 'Anton', size: 15.4, spacing: 0.3, color: claro, y: 0.2, maxW: w }),
      shape('rect', redondo ? 34 : w, { name: 'Raya', h: 0.6, y: 10.8, fill: claro }),
      dato('105 km', { name: 'Distancia', size: 4.2, color: claro, align: 'right', x: -2, y: 15.2, maxW: w / 2 - 4 }),
      dato('2850 m', { name: 'Altura', size: 4.2, color: claro, align: 'left', x: 2, y: 15.2, maxW: w / 2 - 4 }),
      shape('circle', 1.1, { name: 'Punto', x: 0, y: 15.2, fill: claro }),
    ] };
  },
} satisfies Template;
