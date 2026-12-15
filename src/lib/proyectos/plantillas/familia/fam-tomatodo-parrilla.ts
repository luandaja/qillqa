import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { LLAMA, TENEDOR_ESPATULA_PARRILLA } from './_dibujos';

export default {
  order: 7,
  id: 'fam-tomatodo-parrilla', name: 'Maestro parrillero', style: 'Ilustrado', occasion: 'Día del Padre',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      drawing(...LLAMA, { name: 'Llama', w: 52.76, h: 71.57, x: 0.46, y: -15.15, fill: '#ea7b2e', group: 'parrilla', holes: true }),
      drawing(...TENEDOR_ESPATULA_PARRILLA, { name: 'Tenedor y espátula', x: 0.13, y: -10.38, fill: '#f8f8f6', group: 'parrilla', holes: true }),
      text('MAESTRO', { name: 'Frase', font: 'Bebas Neue', size: 9.35, color: '#ea7b2e', x: 1.14, y: 29.24, spacing: 2.28, maxW: 60.8 }),
      text('PARRILLERO', { name: 'Título', font: 'Anton', size: 17, color: '#f8f8f6', y: 44.72, maxW: 73.3 }),
    ],
  }),
} satisfies AreaTemplate;
