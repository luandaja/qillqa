import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { HUELLAS } from './_dibujos';

export default {
  order: 18,
  id: 'fam-tomatodo-huellas', name: 'Nombre con huellas', style: 'Manuscrito', occasion: 'Mascotas',
  product: 'tomatodo', zone: 'nombre', base: '#e8a3b5',
  make: () => ({
    layers: [
      text('Aghata', { name: 'Nombre', font: 'Pacifico', size: 18.6, color: '#1f2b4d', x: -18.75, maxW: 50 }),
      drawing(...HUELLAS, { name: 'Huellas', x: 21.76, y: -0.58, fill: '#f8f8f6' }),
    ],
  }),
} satisfies AreaTemplate;
