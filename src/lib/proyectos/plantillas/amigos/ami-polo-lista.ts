import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'ami-polo-lista', name: 'La lista', style: 'Tipográfico', occasion: 'Grupo de amigos',
  product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('Allison y\nPiero y\nKenneth y\nDiego.', { name: 'Nombres', font: 'Space Grotesk Variable', weight: 700, size: 39, color: '#161616', y: -32, maxW: 236 }),
      text('(yo soy Allison)', { name: 'Quién', font: 'Instrument Serif', size: 25, color: '#c3242f', y: 92, maxW: 220 }),
    ],
  }),
} satisfies AreaTemplate;
