import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';

const renglon = (name: string, y: number, w = 44, x = 0) => shape('rect', w, { name, h: 0.35, x, y, fill: '#c8202f' });
const mini = (t: string, name: string, x: number, y: number) => text(t, { name, font: 'Space Grotesk Variable', weight: 700, size: 3, color: '#c8202f', x, y, maxW: 22 });
const mano = { font: 'Caveat Variable', weight: 700, color: '#1c3f94' } as const;
export default {
  order: 1,
  id: 'cla-stk-etiqueta', name: 'Etiqueta de cuaderno', style: 'Retro', occasion: 'Vuelta a clases',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1,
  make: () => ({
    layers: [
      placa(57, 42, 4, { name: 'Borde', fill: '#c8202f' }),
      placa(53.6, 38.6, 2.6, { name: 'Papel', fill: '#fdfaf0' }),
      text('Valeria Quispe', { name: 'Nombre', ...mano, size: 10.4, y: -11.4, maxW: 43 }),
      renglon('Renglón 1', -6.2), mini('nombre', 'Dice nombre', 0, -4),
      text('Matemática', { name: 'Curso', ...mano, size: 10.4, y: 3, maxW: 43 }),
      renglon('Renglón 2', 8), mini('curso', 'Dice curso', 0, 10.2),
      text('3.º B', { name: 'Salón', font: 'Archivo Black', size: 4, color: '#c8202f', y: 15, maxW: 30 }),
    ],
  }),
} satisfies AreaTemplate;
