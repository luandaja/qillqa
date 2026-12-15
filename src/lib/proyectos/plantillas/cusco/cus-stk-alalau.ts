import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 20,
  id: 'cus-stk-alalau', name: 'Diccionario de bolsillo', style: 'Tipográfico', occasion: 'Día del Cusco',
  product: 'sticker', zone: 'contorno', base: '#1b3f8b', edge: 3,
  make: () => ({
    layers: [
      text('¡ALALAU!', { name: 'Palabra', font: 'Titan One', size: 15, color: '#cfe9f7', rot: -5, y: -5, maxW: 52 }),
      text('(quechua) qué frío', { name: 'Significado', font: 'Instrument Serif', size: 6.2, color: '#ffffff', rot: -5, x: 1, y: 6.4, maxW: 44 }),
    ],
  }),
} satisfies AreaTemplate;
