import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { HUELLA } from './_huellas';

export default {
  order: 16,
  id: 'fam-polo-manada', name: 'La manada', style: 'Gráfico', occasion: 'Mascotas',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      drawing(...HUELLA, { name: 'Huella', w: 44.58, h: 46, y: -18, fill: '#ea7b2e' }),
      text('PAPÁ', { name: 'Quién', font: 'Titan One', size: 23.4, color: '#1f2b4d', y: 21.31, maxW: 82.8 }),
      text('DE LA MANADA', { name: 'Frase', font: 'Bebas Neue', size: 12.6, color: '#ea7b2e', x: 0.54, y: 38.7, spacing: 1.08, maxW: 84.6 }),
    ],
  }),
} satisfies AreaTemplate;
