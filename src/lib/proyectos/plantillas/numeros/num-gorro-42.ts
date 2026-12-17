import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { VINYLS } from '../../../productos/catalogo';

export default {
  order: 13,
  id: 'num-gorro-42', name: '42,2', style: 'Números', occasion: 'Números y récords', also: ['Deportes'],
  product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('42,2', { name: 'Distancia', font: 'Anton', size: 30, color: VINYLS.naranja, y: -4, maxW: 92 }),
      text('y volvería', { name: 'Remate', font: 'Archivo Black', size: 9, color: VINYLS.blanco, y: 18.6, maxW: 80 }),
    ],
  }),
} satisfies AreaTemplate;
