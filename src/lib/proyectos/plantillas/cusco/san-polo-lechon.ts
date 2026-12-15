import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 14,
  id: 'san-polo-lechon', name: 'Primero el lechón', style: 'Tipográfico', occasion: 'Todos los Santos',
  product: 'polo', zone: 'frente', base: '#d9c7a3',
  make: () => ({
    layers: [
      text('Primero\nel lechón,', { name: 'Frase', font: 'Instrument Serif', size: 62, color: '#161616', y: -66, maxW: 236 }),
      text('DESPUÉS LA DIETA', { name: 'Remate', font: 'Anton', size: 33, color: '#c3242f', y: 20, maxW: 236 }),
      text('Todos los Santos, Cusco', { name: 'Dato', font: 'Space Grotesk Variable', weight: 700, size: 15, color: '#161616', y: 60, maxW: 226 }),
    ],
  }),
} satisfies AreaTemplate;
