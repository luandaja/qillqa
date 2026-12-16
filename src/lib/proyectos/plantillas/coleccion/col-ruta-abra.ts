import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { cabeza, carretera, cerca, cielo, claro, lejos, tierra } from '../_coleccion';
import { placa } from '../stickers/_formas';
import { abra, apacheta } from './_abra';

// la carretera que cruza de lado a lado calza con la de los otros tramos; el zigzag sale de ella, detrás del letrero
export default {
  order: 9,
  id: 'col-ruta-abra', name: 'Imán de ruta: abra', style: 'Colección', occasion: 'Viajes',
  fits: ['square'],
  make: () => ({
    bg: bg({ a: cielo }),
    layers: [
      shape('rect', 64, { name: 'Campo', h: 34, y: 16, fill: lejos }),
      ...abra(0, -6.4),
      ...carretera([[-25, 9], [25, 9]]),
      shape('rect', 64, { name: 'Berma', h: 16, y: 25, fill: cerca }),
      drawing('M-15.4 17h1.8V34h-1.8ZM5.6 17h1.8V34h-1.8Z', [64, 40], { name: 'Postes', fill: tierra }),
      placa(33, 16.8, 1.6, { name: 'Borde del letrero', x: -4, y: 11.6, fill: claro }),
      placa(31.6, 15.4, 1.1, { name: 'Letrero', x: -4, y: 11.6, fill: tierra }),
      text('4316 m', { name: 'Distancia', font: 'Anton', size: 8, color: claro, x: -4, y: 10, maxW: 27 }),
      text('Abra Málaga', { name: 'Tramo', font: 'Space Grotesk Variable', weight: 700, size: 3.8, color: cielo, x: -4, y: 16.2, maxW: 27.5 }),
      ...apacheta(17.8, 22.2),
      ...cabeza('N.º 3', 'jul 2026'),
    ],
  }),
} satisfies Template;
