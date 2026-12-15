import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { slot } from '../../../botones/templates/fotos/_comun';

const SANS = 'Space Grotesk Variable';
const dato = (rotulo: string, valor: string, x: number) => [
  text(valor, { name: rotulo, font: 'Anton', size: 6.6, color: '#16181d', x, y: 15.2, maxW: 13.4 }),
  text(rotulo, { name: `Rótulo ${rotulo}`, font: SANS, weight: 700, size: 2.7, color: '#16181d', x, y: 20.6, maxW: 14 }),
];
export default {
  order: 3,
  id: 'num-foto-carrera', name: 'Foto con tus números', style: 'Números', occasion: 'Números y récords',
  fits: ['square'],
  make: () => ({
    bg: bg({ a: '#ffd23f' }),
    layers: [
      slot(-32, -32, 32, 10),
      shape('rect', 64, { name: 'Tablero', h: 22, y: 20.4, fill: '#ffd23f' }),
      ...dato('km', '10,4', -15.6), ...dato('tiempo', '58:12', 0), ...dato('subida', '310 m', 15.6),
    ],
  }),
} satisfies Template;
