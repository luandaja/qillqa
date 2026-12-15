import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { LLAMA, TENEDOR_ESPATULA } from './_dibujos';

export default {
  order: 6,
  id: 'fam-polo-parrilla', name: 'Maestro parrillero', style: 'Ilustrado', occasion: 'Día del Padre',
  product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({
    layers: [
      drawing(...LLAMA, { name: 'Llama', x: 1.2, y: -45.34, fill: '#ea7b2e', group: 'parrilla', holes: true }),
      drawing(...TENEDOR_ESPATULA, { name: 'Tenedor y espátula', x: 0.35, y: -32.88, fill: '#f8f8f6', group: 'parrilla', holes: true }),
      text('MAESTRO', { name: 'Frase', font: 'Bebas Neue', size: 25.5, color: '#ea7b2e', x: 3.75, y: 71.54, spacing: 7.5, maxW: 200 }),
      text('PARRILLERO', { name: 'Título', font: 'Anton', size: 55.92, color: '#f8f8f6', y: 119.26, maxW: 245 }),
    ],
  }),
} satisfies AreaTemplate;
