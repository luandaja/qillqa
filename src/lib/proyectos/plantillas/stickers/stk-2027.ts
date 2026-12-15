import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 15,
  id: 'stk-2027', name: 'Que sea bonito, 2027', style: 'Tipográfico', occasion: 'Año Nuevo',
  product: 'sticker', zone: 'contorno', base: '#1f2b4d', edge: 2.5,
  make: () => ({
    layers: [
      text('que sea bonito', { name: 'Deseo', font: 'Pacifico', size: 8.6, color: '#ffffff', y: -11, maxW: 50 }),
      text('2027', { name: 'Año', font: 'Alfa Slab One', size: 22, color: '#ef8fb1', y: 4, maxW: 57 }),
    ],
  }),
} satisfies AreaTemplate;
