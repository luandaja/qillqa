import { bg, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { OJOS_BIGOTE_BOCA } from './_dibujos';

const RAYOS_AMARILLOS = 'M-1.48-9.82L0-14.79L1.48-9.82ZM5.89-7.99L10.46-10.46L7.99-5.89ZM9.82-1.48L14.79 0L9.82 1.48ZM7.99 5.89L10.46 10.46L5.89 7.99ZM1.48 9.82L0 14.79L-1.48 9.82ZM-5.89 7.99L-10.46 10.46L-7.99 5.89ZM-9.82 1.48L-14.79 0L-9.82-1.48ZM-7.99-5.89L-10.46-10.46L-5.89-7.99Z';
const RAYOS_NARANJAS = 'M2.68-9.56L4.93-11.91L4.87-8.65ZM8.65-4.87L11.91-4.93L9.56-2.68ZM9.56 2.68L11.91 4.93L8.65 4.87ZM4.87 8.65L4.93 11.91L2.68 9.56ZM-2.68 9.56L-4.93 11.91L-4.87 8.65ZM-8.65 4.87L-11.91 4.93L-9.56 2.68ZM-9.56-2.68L-11.91-4.93L-8.65-4.87ZM-4.87-8.65L-4.93-11.91L-2.68-9.56Z';
const CACHETES = 'M-6.76 0A1.06 1.06 0 1 1-4.65 0A1.06 1.06 0 1 1-6.76 0ZM4.65 0A1.06 1.06 0 1 1 6.76 0A1.06 1.06 0 1 1 4.65 0Z';

export default {
  order: 3,
  id: 'fam-boton-tayta', name: 'Tayta, el sol de la casa', style: 'Andino', occasion: 'Día del Padre',
  make: (s) => enCara(s, {
    bg: bg({ a: '#f2b33d', kind: 'pattern', pattern: 'rayos', b: '#1f2b4d', alpha: 0.07, tile: 3.93 }),
    layers: [
      drawing(RAYOS_AMARILLOS, [29.58, 29.58], { name: 'Rayos amarillos', y: -9.28, fill: '#f2b33d', stroke: 0.42, strokeColor: '#f2b33d', group: 'sol' }),
      drawing(RAYOS_NARANJAS, [23.82, 23.82], { name: 'Rayos naranjas', y: -9.28, fill: '#e2683c', stroke: 0.42, strokeColor: '#e2683c', group: 'sol' }),
      shape('circle', 16.9, { name: 'Cara', y: -9.28, fill: '#f2b33d', group: 'sol' }),
      ring('circle', 14.79, 0.34, '#e2683c', { name: 'Costura', y: -9.28, dash: 0.4, group: 'sol' }),
      drawing(...OJOS_BIGOTE_BOCA, { name: 'Ojos, bigote y boca', y: -8, fill: '#1f2b4d', group: 'sol' }),
      drawing(CACHETES, [13.52, 2.11], { name: 'Cachetes', y: -8.43, fill: '#e2683c', opacity: 0.45, group: 'sol' }),
      text('EL SOL DE LA CASA', { name: 'Frase', font: 'Bebas Neue', size: 4.18, color: '#f2b33d', x: 0.18, y: 9.7, spacing: 0.35, maxW: 48.4 }),
      text('TAYTA', { name: 'Título', font: 'Alfa Slab One', size: 9.66, color: '#f4ead5', y: 18.4, maxW: 38.2 }),
    ],
  }),
} satisfies Template;
