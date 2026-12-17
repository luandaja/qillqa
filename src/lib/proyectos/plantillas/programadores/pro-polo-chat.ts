import { text, type AreaTemplate } from '../../../botones/templates/kit';

// una línea del chat: quién habla arriba, lo que dice al medio y la verdad abajo
export default {
  order: 11,
  id: 'pro-polo-chat', name: '¡Tienes toda la razón!', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      text('> la IA', { name: 'Quién', font: 'JetBrains Mono', weight: 700, size: 17, color: '#f3d23b', y: -92, maxW: 220 }),
      text('¡TIENES TODA\nLA RAZÓN!', { name: 'Dice', font: 'Anton', size: 54, color: '#f8f8f6', y: -24, maxW: 232 }),
      text('// y lo vuelve a hacer igual', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 14, color: '#f3d23b', y: 58, maxW: 228 }),
    ],
  }),
} satisfies AreaTemplate;
