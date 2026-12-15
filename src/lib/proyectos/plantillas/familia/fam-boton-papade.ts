import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { TRAMA } from './_huellas';

const HUELLA = 'M0.43 0.09C1.65-0.13 2.5 0.63 3.39 1.55C4.27 2.48 5.42 2.82 5.41 3.81C5.39 4.72 4.37 5.08 3.45 4.97C2.71 4.88 1.99 4.87 1.29 4.99C0.59 5.11-0.09 5.38-0.75 5.71C-1.58 6.13-2.66 6.14-2.99 5.29C-3.33 4.36-2.38 3.65-1.86 2.48C-1.35 1.3-0.8 0.31 0.43 0.09ZM-5.1-0.53A1.21 1.6-38 1 1-3.19-2.01A1.21 1.6-38 1 1-5.1-0.53ZM-3.08-3.26A1.28 1.78-18 1 1-0.64-4.05A1.28 1.78-18 1 1-3.08-3.26ZM0.01-4.17A1.28 1.78-2 1 1 2.57-4.26A1.28 1.78-2 1 1 0.01-4.17ZM3.11-3.12A1.21 1.6 18 1 1 5.4-2.38A1.21 1.6 18 1 1 3.11-3.12Z';
const HUESO = 'M-5.28-0.32A0.97 0.97 0 1 0-3.36-0.52A0.97 0.97 0 1 0-5.28-0.32ZM-5.1 1.41A0.97 0.97 0 1 0-3.18 1.21A0.97 0.97 0 1 0-5.1 1.41ZM3.18-1.21A0.97 0.97 0 1 0 5.1-1.41A0.97 0.97 0 1 0 3.18-1.21ZM3.36 0.52A0.97 0.97 0 1 0 5.28 0.32A0.97 0.97 0 1 0 3.36 0.52ZM-4.31-0.32L4.15-1.21L4.31 0.32L-4.15 1.21Z';

export default {
  order: 13,
  id: 'fam-boton-papade', name: 'Papá de…', style: 'Manuscrito', occasion: 'Mascotas',
  make: (s) => enCara(s, {
    bg: bg({ a: '#8fd3c1' }),
    layers: [
      drawing(...TRAMA, { name: 'Huesos y huellas', w: 80, h: 80, fill: '#e76f51', opacity: 0.12 }),
      drawing(HUELLA, [11.02, 11.98], { name: 'Huella', x: -0.24, y: -16.97, fill: '#e76f51' }),
      text('PAPÁ DE', { name: 'Frase', font: 'Bebas Neue', size: 6.67, color: '#1e2a33', x: 0.35, y: -6.31, spacing: 0.7, maxW: 49.4 }),
      text('Rocky', { name: 'Nombre', font: 'Pacifico', size: 11.6, color: '#1e2a33', y: 7.63, maxW: 48.3 }),
      drawing(HUESO, [10.58, 4.55], { name: 'Hueso', y: 21.17, fill: '#e76f51' }),
    ],
  }),
} satisfies Template;
