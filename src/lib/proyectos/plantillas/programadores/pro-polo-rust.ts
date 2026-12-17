import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 26,
  id: 'pro-polo-rust', name: 'Lo reescribo en Rust', style: 'Tipográfico', occasion: 'Programadores',
  product: 'polo', zone: 'espalda', base: '#24272b',
  make: () => ({
    layers: [
      text('LO REESCRIBO\nEN RUST', { name: 'Frase', font: 'Anton', size: 64, color: '#f8f8f6', y: -88, maxW: 262 }),
      text('sprint 14 de 2', { name: 'Remate', font: 'JetBrains Mono', weight: 700, size: 30, color: '#ea7b2e', y: 14, maxW: 256 }),
    ],
  }),
} satisfies AreaTemplate;
