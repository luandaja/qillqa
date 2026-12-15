import { text, type AreaTemplate } from '../../../botones/templates/kit';
import { estratos, type Pt } from '../_trazos';

const CUMBRE: Pt[] = [[-35, 20.5], [-22, -4], [-14, -13], [-4, -38], [5, -22], [8.5, -13], [18, -28], [24, -10], [35, 20.5]];
export default {
  order: 6,
  id: 'via-tomatodo-cumbre', name: 'Cumbre a franjas', style: 'Minimal', occasion: 'Viajes',
  product: 'tomatodo', zone: 'frente', base: '#3d5a80',
  make: () => ({
    layers: [
      estratos(CUMBRE, -35, -20.6, 4, 2.6, 70, 80, { name: 'Nieve', y: -8, fill: '#f8f8f6' }),
      estratos(CUMBRE, -15.8, 17, 8, 2.2, 70, 80, { name: 'Roca', y: -8, fill: '#f3d23b' }),
      text('AUSANGATE', { name: 'Lugar', font: 'Bebas Neue', size: 19.5, color: '#f8f8f6', y: 27, maxW: 70 }),
      text('yo también subí', { name: 'Remate', font: 'Space Grotesk Variable', weight: 700, size: 8.7, color: '#f3d23b', y: 41, maxW: 70 }),
    ],
  }),
} satisfies AreaTemplate;
