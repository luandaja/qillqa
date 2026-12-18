import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { claro, dato } from '../_coleccion';
import { MONTE } from './_biomas';
import { filo } from './_letrero';

// el mismo letrero, cortado por su borde
export default {
  order: 8, id: 'col-letrero-stk', name: 'Letrero de ciudad', style: 'Colección', occasion: 'Viajes', also: ['Para el auto'],
  product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({ layers: [
    shape('rounded', 62, { name: 'Tablero', h: 34, fill: MONTE }), filo(0, 0, 59.4, 31.4, 0.7),
    text('CANTA', { name: 'Lugar', font: 'Anton', size: 14.6, spacing: 0.3, color: claro, y: -4, maxW: 52 }),
    dato('105 km', { name: 'Distancia', size: 4.8, color: claro, align: 'right', x: -2.2, y: 9.2, maxW: 23 }),
    dato('2850 m', { name: 'Altura', size: 4.8, color: claro, align: 'left', x: 2.2, y: 9.2, maxW: 23 }),
    shape('circle', 1.2, { name: 'Punto', x: 0, y: 9.2, fill: claro }),
  ] }),
} satisfies AreaTemplate;
