import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { CAJON } from './_dibujos';

export default {
  order: 23,
  id: 'temp-hc-polo-cajon', name: 'Cajón embrujado', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  product: 'polo', zone: 'pecho', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...CAJON, { name: 'Cajón', x: 0.18, y: -0.47, fill: '#ea7b2e', group: 'cajon', holes: true }),
      drawing('M-4.72 7.56L-3.97-1.14Q-2.46-7.19 4.73-7.56L3.97-3.03Q0.95-2.65 0.95 1.89L1.32 7.56Z', [9.45, 15.12], { name: 'Tallo', x: 1.88, y: -33.35, fill: '#9ed8c3', group: 'cajon' }),
      text('JARANA', { name: 'Palabra', font: 'Bungee', size: 15.3, color: '#9ed8c3', y: 38.13, maxW: 75.6 }),
    ],
  }),
} satisfies AreaTemplate;
