import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { BIBERON } from './_dibujos';

const TETINA_MEDIDAS = 'M-4.73-10.37L-4.73-10.37A2.11 2.11 0 0 1-1.87-9.5L-0.56-7.03A2.11 2.11 0 0 1-1.43-4.17L-1.43-4.17A2.11 2.11 0 0 1-4.29-5.04L-5.6-7.52A2.11 2.11 0 0 1-4.73-10.37ZM-1.21 3.05L1.57 1.57A0.54 0.54 0 0 1 2.3 1.8L2.49 2.16A0.54 0.54 0 0 1 2.27 2.89L-0.51 4.36A0.54 0.54 0 0 1-1.24 4.14L-1.43 3.78A0.54 0.54 0 0 1-1.21 3.05ZM0.44 6.15L1.9 5.37A0.54 0.54 0 0 1 2.63 5.6L2.82 5.96A0.54 0.54 0 0 1 2.6 6.69L1.14 7.46A0.54 0.54 0 0 1 0.41 7.24L0.22 6.88A0.54 0.54 0 0 1 0.44 6.15ZM2.09 9.25L4.86 7.77A0.54 0.54 0 0 1 5.59 8L5.78 8.36A0.54 0.54 0 0 1 5.56 9.09L2.79 10.56A0.54 0.54 0 0 1 2.06 10.34L1.87 9.98A0.54 0.54 0 0 1 2.09 9.25Z';

export default {
  order: 10,
  id: 'fiesta-polo-pecho-team', name: 'Team niña / niño', style: 'Varsity', occasion: 'Baby shower',
  product: 'polo', zone: 'pecho', base: '#f4f2ec',
  make: () => ({
    layers: [
      text('TEAM', { name: 'Palabra chica', font: 'Fredoka Variable', size: 12.5, weight: 700, color: '#1f2b4d', x: 1.8, y: -28.03, spacing: 3.6, maxW: 54 }),
      text('NIÑA', { name: 'Equipo', font: 'Alfa Slab One', size: 26.62, color: '#ef8fb1', y: -3.85, maxW: 82.8 }),
      drawing(...BIBERON, { name: 'Biberón', w: 19.22, h: 23.33, x: 1.25, y: 23.01, fill: '#ef8fb1', group: 'biberon' }),
      drawing(TETINA_MEDIDAS, [11.69, 21.24], { name: 'Tetina y medidas', x: -1.61, y: 19.25, fill: '#1f2b4d', group: 'biberon' }),
    ],
  }),
} satisfies AreaTemplate;
