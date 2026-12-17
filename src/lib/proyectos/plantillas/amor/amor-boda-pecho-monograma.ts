import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { LAUREL_MONOGRAMA } from './_dibujos';

export default {
  order: 15,
  id: 'amor-boda-pecho-monograma', name: 'Monograma con laurel', style: 'Clásico', occasion: 'Boda',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(...LAUREL_MONOGRAMA, { name: 'Laurel', y: 0.3, fill: '#cfa449' }),
      shape('heart', 11.82, { name: 'Corazón', h: 10.55, y: -37.36, fill: '#cfa449' }),
      text('E', { name: 'Inicial 1', font: 'Fraunces Variable', size: 34, weight: 900, color: '#1f2b4d', x: -15, y: 2.14, maxW: 24.3 }),
      text('Y', { name: 'Inicial 2', font: 'Fraunces Variable', size: 34, weight: 900, color: '#1f2b4d', x: 17, y: 2.14, maxW: 24.3 }),
      text('&', { name: 'Y', font: 'Fraunces Variable', size: 18, weight: 900, color: '#cfa449', x: 3, y: 8.9, maxW: 19.5 }),
    ],
  }),
} satisfies AreaTemplate;
