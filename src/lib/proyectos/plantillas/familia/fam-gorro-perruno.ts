import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { HUELLA } from './_huellas';

export default {
  order: 17,
  id: 'fam-gorro-perruno', name: 'Papá perruno', style: 'Gráfico', occasion: 'Mascotas',
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...HUELLA, { name: 'Huella', w: 35.86, h: 37, x: -29.88, y: 1.48, fill: '#f8f8f6' }),
      text('PAPÁ', { name: 'Título', font: 'Anton', size: 16.02, color: '#f8f8f6', x: 9.3, y: -4.24, maxW: 43.1 }),
      text('PERRUNO', { name: 'Palabra', font: 'Anton', size: 16.02, color: '#f8f8f6', x: 20.59, y: 12.84, maxW: 52.8 }),
    ],
  }),
} satisfies AreaTemplate;
