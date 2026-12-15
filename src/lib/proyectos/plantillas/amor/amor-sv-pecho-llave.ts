import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { LLAVE } from './_dibujos';

export default {
  order: 9,
  id: 'amor-sv-pecho-llave', name: 'Llave', style: 'Minimal', occasion: 'San Valentín',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(...LLAVE, { name: 'Llave', y: -13.18, fill: '#c3242f', holes: true }),
      text('JOSÉ', { name: 'Nombre', font: 'Bebas Neue', size: 21.08, color: '#161616', x: 0.85, y: 35.41, spacing: 1.69, maxW: 80.81 }),
    ],
  }),
} satisfies AreaTemplate;
