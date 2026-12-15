import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from '../stickers/_formas';
import { filas } from './_panel';

export default {
  order: 7,
  id: 'num-stk-ficha-auto', name: 'Ficha del auto', style: 'Números', occasion: 'Números y récords',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      placa(44, 56, 2.5, { name: 'Ficha', fill: '#e9e4d4' }),
      shape('rect', 38, { name: 'Banda', h: 10.5, y: -19.6, fill: '#1f4d3a' }),
      text('EL FIEL', { name: 'Auto', font: 'Archivo Black', size: 6, color: '#e9e4d4', y: -19.5, maxW: 34 }),
      ...filas([
        { rotulo: 'Año', valor: '1998' }, { rotulo: 'Motor', valor: '1.6' }, { rotulo: 'Dueños', valor: '3' }, { rotulo: 'Viajes', valor: '41' }, { rotulo: 'Grúas', valor: '2' },
      ], { y: -8.6, alto: 7.1, w: 38, rotulo: 3.7, valor: 4.8, ink: '#1f4d3a', raya: 0.4 }),
    ],
  }),
} satisfies AreaTemplate;
