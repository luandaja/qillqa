import { text, type AreaTemplate } from '../../../botones/templates/kit';

export default {
  order: 1,
  id: 'pri-tomatodo-riegame', name: 'Riégame', style: 'Tipográfico', occasion: 'Primavera',
  product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({
    layers: [
      text('Riégame', { name: 'Título', font: 'DM Serif Display', size: 22, color: '#1f8a4c', y: -14, maxW: 72 }),
      text('cada dos horas.\nSol directo, no.', { name: 'Cuidados', font: 'Space Grotesk Variable', weight: 700, size: 8.8, color: '#161616', y: 11, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
