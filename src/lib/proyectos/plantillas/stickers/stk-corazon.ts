import { shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 10,
  id: 'stk-corazon', name: 'Dos nombres en un corazón', style: 'Corazón', occasion: 'San Valentín',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      shape('heart', 56, { name: 'Corazón', fill: '#c3242f' }),
      text('Andrea\n& Luis', { name: 'Nombres', font: 'DM Serif Display', size: 10.5, color: '#ffffff', y: -0.5, maxW: 36 }),
    ],
  }),
} satisfies AreaTemplate;
