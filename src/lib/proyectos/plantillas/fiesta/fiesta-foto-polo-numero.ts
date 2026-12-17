import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { hueco } from '../_piezas';

export default {
  order: 47,
  id: 'fiesta-foto-polo-numero', name: 'Cumpleaños en grande (polo)', style: 'Fotos', occasion: 'Cumpleaños',
  product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({
    layers: [
      hueco('rect', 190, 0, -30, { h: 220, filter: { mode: 'bn', contrast: 14 } }),
      text('5', { name: 'Edad', font: 'Anton', size: 170, color: '#c3242f', x: 10, align: 'left', y: 54, maxW: 113 }),
      text('Piero', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 24, color: '#161616', x: -46, y: 102, maxW: 98 }),
    ],
  }),
} satisfies AreaTemplate;
