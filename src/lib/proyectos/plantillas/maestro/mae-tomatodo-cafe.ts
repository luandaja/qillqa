import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 2,
  id: 'mae-tomatodo-cafe', name: 'Segunda hora', style: 'Tipográfico', occasion: 'Día del Maestro',
  product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({
    layers: [
      text('Segunda\nhora,\nsegundo\ncafé.', { name: 'Frase', font: 'DM Serif Display', size: 17.5, color: '#f8f8f6', y: -11, maxW: 72 }),
      text('Profe Mario', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 9, color: '#f3d23b', y: 42, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
