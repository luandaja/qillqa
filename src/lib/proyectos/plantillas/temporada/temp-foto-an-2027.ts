import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

const D = 11.6;
const cifra = (t: string, name: string, x: number, y: number, color: string) => text(t, { name, font: 'Alfa Slab One', size: 27, color, x, y });

export default {
  order: 33,
  id: 'temp-foto-an-2027', name: '2027 con tu cara en el cero', style: 'Fotos', occasion: 'Año Nuevo',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'pattern', a: '#f5c24c', b: '#17152b', c: '#ff5d8f', pattern: 'confeti', tile: 8, alpha: 0.55 }),
    layers: [
      shape('circle', 25.4, { name: 'Fondo del 0', x: D, y: -11, fill: '#17152b' }),
      cifra('2', 'Primera cifra', -D, -8, '#f5c24c'),
      hueco('circle', 20, D, -11, { stroke: 3.8, color: '#ff5d8f' }),
      cifra('2', 'Tercera cifra', -D + 0.6, 14.4, '#ff5d8f'),
      cifra('7', 'Última cifra', D, 14.4, '#f5c24c'),
      ...repetir('destello-4', 'Destello', [[0.2, 0.6, 5], [-25, 1.4, 4.2, 30], [25.4, 2.4, 4]], { tint: '#ffffff' }),
    ],
  }),
} satisfies Template;
