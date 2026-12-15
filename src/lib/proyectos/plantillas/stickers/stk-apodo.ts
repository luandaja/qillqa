import { photo, shape, text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'stk-apodo', name: 'Su cara y su apodo', style: 'Foto', occasion: 'Grupo de amigos',
  product: 'sticker', zone: 'contorno', base: '#ffffff',
  make: () => ({
    layers: [
      photo(48, { y: -5, mask: { shape: 'circle', size: 46, stroke: 0, color: '#ffffff', x: 0, y: -5 } }),
      shape('rect', 56, { name: 'Cinta', h: 13, y: 18, fill: '#f3d23b', rot: -4 }),
      text('EL QUE YA SALE', { name: 'Apodo', font: 'Anton', size: 8.6, color: '#161616', y: 18, rot: -4, maxW: 52 }),
    ],
  }),
} satisfies AreaTemplate;
