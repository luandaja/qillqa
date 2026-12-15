import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';

const vapor = [-22, 0, 22].map((x) => `M${x} -14C${x - 9} -22 ${x + 9} -30 ${x} -40`).join('');
export default {
  order: 4,
  id: 'ter-tomatodo-remojo', name: 'En remojo', style: 'Divertido', occasion: 'Aguas termales',
  product: 'tomatodo', zone: 'frente', base: '#3d5a80',
  make: () => ({
    layers: [
      drawing(vapor, [70, 84], { name: 'Vapor', filled: false, stroke: 4, strokeColor: '#f8f8f6' }),
      text('EN REMOJO', { name: 'Frase', font: 'Anton', size: 18, color: '#f8f8f6', y: 2, maxW: 66 }),
      drawing('M-34 16Q-25.5 10 -17 16T0 16T17 16T34 16V21Q25.5 27 17 21T0 21T-17 21T-34 21Z', [70, 84], { name: 'Agua', fill: '#f3d23b' }),
      text('no molestar', { name: 'Remate', font: 'Space Grotesk Variable', weight: 700, size: 9, color: '#f3d23b', y: 31, maxW: 66 }),
    ],
  }),
} satisfies AreaTemplate;
