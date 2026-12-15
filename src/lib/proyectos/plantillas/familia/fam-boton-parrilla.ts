import { bg, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { CHISPAS } from './_dibujos';

const LLAMA_2 = 'M-0.19 14.79C-7.88 14.79-11.43 10.06-10.84 4.14C-10.25 0-7.88-1.78-8.18-6.51C-5.22-4.74-3.74-2.37-3.74 0C-2.85-5.33-0.19-9.47-1.08-14.8C3.66-11.84 6.32-7.11 5.14-1.78C6.91-3.26 7.5-5.63 6.91-7.99C10.46-3.85 11.65 1.18 10.46 5.91C9.28 11.24 5.14 14.79-0.19 14.79Z';
const LLAMA_CHICA = 'M0.29 7.99C-3.85 7.99-5.63 5.03-5.33 2.07C-5.04-0.89-3.26-2.07-3.26-5.03C-1.19-3.55-0.6-1.78-0.6-0.3C0.29-2.66 2.07-5.03 1.77-7.99C4.43-5.03 5.62-1.48 5.32 2.07C5.02 5.62 2.95 7.99 0.29 7.99Z';
const BORDE_TENEDOR = 'M-8.71-7.83L-9.7-10.72L-7.47-8.64L-4.25-3.67L-1.02-5.77L-4.25-10.73L-5.24-13.62L-3.01-11.54L1.02-5.33Q1.67-4.34 0.67-3.7L-0.19-3.13L1-1.08L9.25 11.2Q10.22 12.68 9.13 13.39Q8.04 14.1 7.07 12.61L-0.79 0.08L-2.18-1.84L-3.05-1.28Q-4.04-0.64-4.68-1.63ZM7.37 11.71A0.56 0.56 0 1 0 8.31 11.1A0.56 0.56 0 1 0 7.37 11.71Z';
const BORDE_ESPATULA = 'M4.69-13.12L9.16-10.22Q10.15-9.58 9.51-8.59L5.32-2.13Q4.67-1.14 3.68-1.78L2.44-2.59L0.73-0.17L-7.13 12.36Q-8.1 13.85-9.19 13.14Q-10.28 12.43-9.31 10.95L-1.06-1.33L0.46-3.88L-0.78-4.69Q-1.78-5.33-1.13-6.32L3.06-12.78Q3.7-13.77 4.69-13.12ZM4.14-11.72L4.98-11.17L1.6-5.96L0.75-6.51ZM5.7-10.71L6.54-10.16L3.16-4.95L2.32-5.49ZM7.26-9.69L8.11-9.14L4.72-3.93L3.88-4.48ZM-8.37 10.85A0.56 0.56 0 1 0-7.43 11.46A0.56 0.56 0 1 0-8.37 10.85Z';

export default {
  order: 2,
  id: 'fam-boton-parrilla', name: 'Maestro parrillero', style: 'Ilustrado', occasion: 'Día del Padre',
  make: (s) => enCara(s, {
    bg: bg({ a: '#22262b' }),
    layers: [
      drawing(...CHISPAS, { name: 'Chispas', x: -0.31, y: 14.78, fill: '#ea7b2e', opacity: 0.31 }),
      drawing(LLAMA_2, [21.81, 29.59], { name: 'Llama', x: 0.19, y: -9.57, fill: '#ea7b2e', group: 'parrilla' }),
      drawing(LLAMA_CHICA, [10.73, 15.98], { name: 'Llama chica', x: -0.29, y: -3.36, fill: '#f3c63b', group: 'parrilla' }),
      drawing(BORDE_TENEDOR, [19.41, 27.24], { name: 'Borde del tenedor', x: -1.07, y: -7.6, fill: '#22262b', stroke: 1.18, strokeColor: '#22262b', group: 'parrilla' }),
      drawing(BORDE_TENEDOR, [19.41, 27.24], { name: 'Tenedor', x: -1.07, y: -7.6, fill: '#f4ead5', group: 'parrilla', holes: true }),
      drawing(BORDE_ESPATULA, [19.53, 26.75], { name: 'Borde de la espátula', x: 1.13, y: -7.35, fill: '#22262b', stroke: 1.18, strokeColor: '#22262b', group: 'parrilla' }),
      drawing(BORDE_ESPATULA, [19.53, 26.75], { name: 'Espátula', x: 1.13, y: -7.35, fill: '#f4ead5', group: 'parrilla', holes: true }),
      text('MAESTRO', { name: 'Frase', font: 'Bebas Neue', size: 4.64, color: '#ea7b2e', x: 0.35, y: 9.34, spacing: 0.7, maxW: 22.8 }),
      text('PARRILLERO', { name: 'Título', font: 'Anton', size: 8.6, color: '#f4ead5', y: 17.21, maxW: 37.1 }),
    ],
  }),
} satisfies Template;
