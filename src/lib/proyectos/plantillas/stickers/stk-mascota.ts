import { photo, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 13,
  id: 'stk-mascota', name: 'Tu mascota, recortada', style: 'Foto', occasion: 'Mascotas',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 2.5,
  make: () => ({
    layers: [
      photo(46, { y: -5 }),
      text('NIKKI', { name: 'Nombre', font: 'Titan One', size: 15, color: '#f3d23b', outline: 1.1, outlineColor: '#161616', y: 19, maxW: 54 }),
    ],
  }),
} satisfies AreaTemplate;
