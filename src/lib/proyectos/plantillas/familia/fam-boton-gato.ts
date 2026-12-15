import { bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { BIGOTES_BOCA } from './_dibujos';
import { TRAMA } from './_huellas';

const OREJAS_2 = 'M-12.52 7.53L-13.13-6.52Q-12.98-8.04-11.6-7.28L-1.83-1.63ZM12.52 7.53L13.13-6.52Q12.98-8.04 11.6-7.28L1.83-1.63Z';
const CABEZA = 'M-12.82-3.05C-13.43-10.99-7.33-14.04 0-14.04C7.33-14.04 13.43-10.99 12.82-3.05C14.04 2.44 13.43 7.33 10.38 10.38C7.33 13.43 3.66 14.04 0 14.04C-3.66 14.04-7.33 13.43-10.38 10.38C-13.43 7.33-14.04 2.44-12.82-3.05Z';
const RAYAS = 'M-0.92-9.61L0.92-9.61L0.49-5.64L-0.49-5.64ZM-4.58-9L-2.75-9.46L-2.63-6.56L-3.36-6.44ZM4.58-9L2.75-9.46L2.63-6.56L3.36-6.44ZM-13.43 5.04L-10.38 5.65L-13.13 6.87ZM13.43 5.04L10.38 5.65L13.13 6.87ZM-13.13 8.09L-10.69 8.09L-12.52 9.62ZM13.13 8.09L10.69 8.09L12.52 9.62Z';
const OJOS = 'M-7.94 0A2.75 2.75 0 1 1-2.44 0A2.75 2.75 0 1 1-7.94 0ZM2.44 0A2.75 2.75 0 1 1 7.94 0A2.75 2.75 0 1 1 2.44 0Z';
const PUPILAS = 'M-5.98 0A0.79 2.14 0 1 1-4.4 0A0.79 2.14 0 1 1-5.98 0ZM4.4 0A0.79 2.14 0 1 1 5.98 0A0.79 2.14 0 1 1 4.4 0Z';
const BRILLOS = 'M-5.68 0A0.49 0.49 0 1 1-4.71 0A0.49 0.49 0 1 1-5.68 0ZM4.7 0A0.49 0.49 0 1 1 5.67 0A0.49 0.49 0 1 1 4.7 0Z';
const CORONA = 'M0.52-2.67L2.51 0.81L4.68-1.36C4.17-1.85 4.59-2.73 5.3-2.62C6.03-2.51 6.14-1.52 5.47-1.22L4.88 3.79C4.86 3.94 4.73 4.06 4.58 4.06L-4.58 4.06C-4.73 4.06-4.86 3.94-4.88 3.79L-5.47-1.22C-6.14-1.52-6.03-2.51-5.3-2.62C-4.59-2.73-4.17-1.85-4.68-1.36L-2.51 0.81L-0.52-2.67C-0.65-2.79-0.74-2.94-0.78-3.11C-0.83-3.35-0.76-3.6-0.6-3.79C-0.48-3.93-0.32-4.02-0.14-4.05C0.65-4.19 1.12-3.2 0.52-2.67Z';

export default {
  order: 12,
  id: 'fam-boton-gato', name: 'Su majestad el michi', style: 'Ilustrado', occasion: 'Mascotas',
  make: (s) => enCara(s, {
    bg: bg({ a: '#3b4a6b' }),
    layers: [
      drawing(...TRAMA, { name: 'Huesos y huellas', w: 80, h: 80, fill: '#f4ead5', opacity: 0.13 }),
      drawing(OREJAS_2, [26.26, 15.06], { name: 'Orejas', y: -13.94, fill: '#e9934a', stroke: 0.92, strokeColor: '#e9934a', group: 'gato' }),
      drawing('M-10.69 4.12L-11.3-4.12L-4.58-0.46ZM10.69 4.12L11.3-4.12L4.58-0.46Z', [22.59, 8.24], { name: 'Interior de las orejas', y: -13.89, fill: '#f2a5a0', opacity: 0.85, group: 'gato' }),
      drawing(CABEZA, [26.82, 28.09], { name: 'Cabeza', y: -2.75, fill: '#e9934a', group: 'gato' }),
      drawing(RAYAS, [26.87, 19.23], { name: 'Rayas', y: -7.18, fill: '#c4642a', group: 'gato' }),
      shape('circle', 10.38, { name: 'Hocico', h: 7.33, y: 3.97, fill: '#ffffff', opacity: 0.35, group: 'gato' }),
      drawing(OJOS, [15.88, 5.5], { name: 'Ojos', y: -3.97, fill: '#c8e06a', group: 'gato' }),
      drawing(PUPILAS, [11.97, 4.28], { name: 'Pupilas', y: -3.67, fill: '#2a2320', group: 'gato' }),
      drawing(BRILLOS, [11.36, 0.98], { name: 'Brillos', x: 0.92, y: -4.58, fill: '#ffffff', group: 'gato' }),
      drawing('M-8.24 1.53A3.05 3.05 0 0 1-2.14 1.53ZM2.14 1.53A3.05 3.05 0 0 1 8.24 1.53Z', [16.49, 3.05], { name: 'Párpados', y: -6.57, fill: '#e9934a', group: 'gato' }),
      drawing('M-1.53-0.84L1.53-0.84L0 0.84Z', [3.05, 1.68], { name: 'Nariz', y: 0.84, fill: '#f2a5a0', stroke: 0.61, strokeColor: '#f2a5a0', group: 'gato' }),
      drawing(...BIGOTES_BOCA, { name: 'Bigotes y boca', y: 0.65, fill: '#2a2320', group: 'gato' }),
      drawing(CORONA, [11.84, 8.12], { name: 'Corona', y: -19.63, fill: '#f3c63b', group: 'gato' }),
      shape('circle', 1.47, { name: 'Joya', y: -17.71, fill: '#2a2320', opacity: 0.35, group: 'gato' }),
      drawing('M-21.63-3.57L-13-3.57L-13 3.56L-21.63 3.56L-18.94 0ZM21.63-3.57L13-3.57L13 3.56L21.63 3.56L18.94 0Z', [43.26, 7.13], { name: 'Puntas de la cinta', y: 15.23, fill: '#f4ead5', group: 'cinta' }),
      drawing('M-16.24-0.26L-13-0.26L-13 0.26ZM16.24-0.26L13-0.26L13 0.26Z', [32.48, 0.52], { name: 'Sombra de la cinta', y: 18.53, fill: '#000000', opacity: 0.35, group: 'cinta' }),
      shape('rect', 32.48, { name: 'Cinta', h: 8.7, y: 13.92, fill: '#f4ead5', group: 'cinta' }),
      text('PELUSA', { name: 'Nombre', font: 'Titan One', size: 6.09, color: '#3b4a6b', y: 13.97, maxW: 28, group: 'cinta' }),
    ],
  }),
} satisfies Template;
