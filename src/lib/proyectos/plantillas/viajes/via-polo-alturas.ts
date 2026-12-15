import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { bloque } from '../_trazos';

const PASOS = [['3399 CUSCO', 54.6], ['2972 PÍSAC', 57.7], ['2792 OLLANTAYTAMBO', 30], ['4630 SALKANTAY', 39.7], ['2430 MACHU PICCHU', 32.3]] as const;
export default {
  order: 5,
  id: 'via-polo-alturas', name: 'Gira de altura', style: 'Tipográfico', occasion: 'Viajes',
  product: 'polo', zone: 'espalda', base: '#2f5d4a',
  make: () => ({
    layers: [
      ...bloque(PASOS.map(([t, size], i) => [t, size, { name: `Parada ${i + 1}`, color: i === 3 ? '#f3d23b' : '#f8f8f6' }]), 9, -22, 252),
      text('metros sobre el nivel del mar', { name: 'Remate', font: 'Space Grotesk Variable', weight: 700, size: 16.5, color: '#f8f8f6', y: 112, maxW: 250 }),
    ],
  }),
} satisfies AreaTemplate;
