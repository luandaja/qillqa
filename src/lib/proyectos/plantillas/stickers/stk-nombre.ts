import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { placa } from './_formas';

export default {
  order: 12,
  id: 'stk-nombre', name: 'Para sus cuadernos', style: 'Minimal', occasion: 'Día del Niño',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1.5,
  make: () => ({
    layers: [
      placa(58, 24, 12, { name: 'Placa', fill: '#f3d23b' }),
      text('Valeria', { name: 'Nombre', font: 'Fredoka Variable', weight: 600, size: 12, color: '#1f2b4d', y: -3, maxW: 44 }),
      text('3.º B', { name: 'Salón', font: 'Fredoka Variable', weight: 600, size: 4.8, color: '#1f2b4d', y: 6.6, maxW: 34 }),
    ],
  }),
} satisfies AreaTemplate;
