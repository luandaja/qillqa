import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { poly } from '../_trazos';
import { placa } from '../stickers/_formas';

export default {
  order: 3,
  id: 'via-stk-nevado', name: 'Afiche del nevado', style: 'Ilustrado', occasion: 'Viajes',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 2,
  make: () => ({
    layers: [
      placa(56, 42, 1.5, { name: 'Cielo', fill: '#f3b562' }),
      drawing(poly([[-28, 2], [-20, -5], [-14, -2], [-7, -9], [4, 3], [14, -6], [21, -1], [28, -7], [28, 10], [-28, 10]]), [56, 19], { name: 'Cordillera', fill: '#d9825b' }),
      drawing(poly([[-24, 10], [-9, -8], [-5.5, -6], [1, -16.5], [6, -10.5], [9.5, -12], [25, 10]]), [56, 33], { name: 'Nevado', fill: '#22335e' }),
      drawing(poly([[-14, -2], [-9, -8], [-5.5, -6], [1, -16.5], [6, -10.5], [9.5, -12], [16, -3], [11.5, -5], [8.5, -1.5], [5, -6], [1.5, 0], [-2.5, -4], [-6, -0.5], [-9.5, -4]]), [56, 33], { name: 'Nieve', fill: '#fdf6e6' }),
      shape('rect', 56, { name: 'Franja', h: 13, y: 14.5, fill: '#a8322b' }),
      drawing(poly([[-28, 8.2], [-12, 5.4], [6, 8], [18, 6], [28, 7.6], [28, 10], [-28, 10]]), [56, 18], { name: 'Pampa', fill: '#a8322b' }),
      text('AUSANGATE', { name: 'Lugar', font: 'Anton', size: 8, spacing: 0.5, color: '#fdf6e6', y: 12.8, maxW: 48 }),
      text('6384 m', { name: 'Altura', font: 'Space Grotesk Variable', weight: 700, size: 3, color: '#f3b562', y: 18.4, maxW: 40 }),
    ],
  }),
} satisfies AreaTemplate;
