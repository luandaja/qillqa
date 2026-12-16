import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 6,
  id: 'ami-gorro-siempre', name: 'Los de siempre', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'gorro', zone: 'frente', base: '#c9b48a',
  make: () => ({
    layers: [
      text('los de siempre', { name: 'Grupo', font: 'Instrument Serif', size: 21, color: '#1f2b4d', y: -6, maxW: 92 }),
      text('ALLISON', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 9.5, spacing: 1.2, color: '#1f2b4d', y: 13, maxW: 80 }),
    ],
  }),
} satisfies AreaTemplate;
