import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 10,
  id: 'ami-polo-despedida', name: 'Andrea se casa', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'polo', zone: 'frente', base: '#e9b9c4',
  make: () => ({
    layers: [
      text('Andrea\nse casa', { name: 'Novia', font: 'Instrument Serif', size: 74, color: '#1f2b4d', y: -42, maxW: 236 }),
      text('y yo los presenté', { name: 'Quién', font: 'Space Grotesk Variable', weight: 700, size: 22, color: '#1f2b4d', y: 64, maxW: 236 }),
    ],
  }),
} satisfies AreaTemplate;
