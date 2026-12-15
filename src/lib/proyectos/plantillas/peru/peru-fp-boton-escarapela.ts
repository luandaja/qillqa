import { bg, dims, drawing, ring, shape, text, type Made, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { PLIEGUES, PLIEGUES_ROJOS } from './_dibujos';

const ROSETA = 'M0-19.77Q2.57-21.18 4.73-19.19Q7.56-19.95 9.19-17.5Q12.12-17.56 13.11-14.8Q15.97-14.15 16.27-11.23Q18.89-9.91 18.48-7.01Q20.71-5.1 19.62-2.38Q21.33 0 19.62 2.38Q20.71 5.1 18.48 7.01Q18.89 9.91 16.27 11.23Q15.97 14.15 13.11 14.8Q12.12 17.56 9.19 17.5Q7.56 19.95 4.73 19.19Q2.57 21.18 0 19.77Q-2.57 21.18-4.73 19.19Q-7.56 19.95-9.19 17.5Q-12.12 17.56-13.11 14.8Q-15.97 14.15-16.27 11.23Q-18.89 9.91-18.48 7.01Q-20.71 5.1-19.62 2.38Q-21.33 0-19.62-2.38Q-20.71-5.1-18.48-7.01Q-18.89-9.91-16.27-11.23Q-15.97-14.15-13.11-14.8Q-12.12-17.56-9.19-17.5Q-7.56-19.95-4.73-19.19Q-2.57-21.18 0-19.77Z';
const ESTRELLAS = 'M5.38-1.89L5.78-0.83L6.91-0.78L6.02-0.08L6.33 1.01L5.38 0.38L4.44 1.01L4.74-0.08L3.86-0.78L4.99-0.83ZM0-1.03L0.4 0.04L1.53 0.08L0.64 0.79L0.94 1.88L0 1.25L-0.94 1.88L-0.64 0.79L-1.53 0.08L-0.4 0.04ZM-5.38-1.89L-4.99-0.83L-3.86-0.78L-4.74-0.08L-4.44 1.01L-5.38 0.38L-6.33 1.01L-6.02-0.08L-6.91-0.78L-5.78-0.83Z';
const CINTA_ROJA = 'M2.59-16.67L-10.17 20.45L-14.52 15.27L-21.15 16.67L-8.39-20.45ZM8.39-20.45L21.15 16.67L14.52 15.27L10.17 20.45L-2.59-16.67Z';
const CINTA_BLANCA = 'M-1.03-17.92L-13.79 19.2L-14.52 15.27L-17.53 17.92L-4.77-19.2ZM4.77-19.2L17.53 17.92L14.52 15.27L13.79 19.2L1.03-17.92Z';
const ROSETA_ROJA = 'M0-20.5Q2.33-22.2 4.26-20.04Q6.9-21.24 8.34-18.72Q11.16-19.34 12.04-16.58Q14.94-16.59 15.23-13.71Q18.06-13.12 17.75-10.24Q20.4-9.08 19.49-6.33Q21.84-4.64 20.38-2.15Q22.33 0 20.38 2.15Q21.84 4.64 19.49 6.33Q20.4 9.08 17.75 10.24Q18.06 13.12 15.23 13.71Q14.94 16.59 12.04 16.58Q11.16 19.34 8.34 18.72Q6.9 21.24 4.26 20.04Q2.33 22.2 0 20.5Q-2.33 22.2-4.26 20.04Q-6.9 21.24-8.34 18.72Q-11.16 19.34-12.04 16.58Q-14.94 16.59-15.23 13.71Q-18.06 13.12-17.75 10.24Q-20.4 9.08-19.49 6.33Q-21.84 4.64-20.38 2.15Q-22.33 0-20.38-2.15Q-21.84-4.64-19.49-6.33Q-20.4-9.08-17.75-10.24Q-18.06-13.12-15.23-13.71Q-14.94-16.59-12.04-16.58Q-11.16-19.34-8.34-18.72Q-6.9-21.24-4.26-20.04Q-2.33-22.2 0-20.5Z';
const ESTRELLAS_2 = 'M3.89-2L4.34-0.77L5.65-0.71L4.63 0.11L4.98 1.37L3.89 0.64L2.78 1.37L3.14 0.11L2.11-0.71L3.42-0.77ZM0-1.38L0.46-0.15L1.77-0.09L0.74 0.74L1.09 2L0 1.27L-1.09 2L-0.74 0.74L-1.77-0.09L-0.46-0.15ZM-3.89-2L-3.42-0.77L-2.11-0.71L-3.14 0.11L-2.78 1.37L-3.89 0.64L-4.98 1.37L-4.63 0.11L-5.65-0.71L-4.34-0.77Z';

const redonda = (): Made => ({
  bg: bg({ a: '#a3142b', kind: 'pattern', pattern: 'rayos', b: '#d3203a', alpha: 0.45, tile: 3.93 }),
  layers: [
    drawing(ROSETA, [40.95, 40.71], { name: 'Roseta', fill: '#ffffff' }),
    drawing(...PLIEGUES, { name: 'Pliegues', fill: '#a3142b', opacity: 0.09 }),
    shape('circle', 27.26, { name: 'Centro', fill: '#d3203a' }),
    ring('circle', 23.72, 0.48, '#ffffff'),
    text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 6.46, color: '#ffffff', y: 0.63, maxW: 19.6 }),
    text('28 DE JULIO', { name: 'Fecha', font: 'Space Grotesk Variable', size: 3.7, weight: 700, color: '#d3203a', y: -16.82, curve: 118.88, spacing: 0.35, maxW: 37.1 }),
    drawing(ESTRELLAS, [13.82, 3.77], { name: 'Estrellas', y: 16.53, fill: '#d3203a' }),
  ],
});

const conCintas = (): Made => ({
  bg: bg({ a: '#f4ede1' }),
  layers: [
    drawing(CINTA_ROJA, [42.29, 40.9], { name: 'Cinta roja', y: 14.5, fill: '#d3203a' }),
    drawing(CINTA_BLANCA, [35.06, 38.4], { name: 'Cinta blanca', y: 14.5, fill: '#ffffff' }),
    drawing(ROSETA_ROJA, [42.71, 42.5], { name: 'Roseta roja', y: -4.06, fill: '#d3203a' }),
    drawing(...PLIEGUES_ROJOS, { name: 'Pliegues rojos', y: -4.06, fill: '#a3142b', opacity: 0.45 }),
    drawing(ROSETA, [40.95, 40.71], { name: 'Roseta', w: 29.88, h: 29.7, y: -4.06, fill: '#ffffff' }),
    drawing(...PLIEGUES, { name: 'Pliegues', w: 28.23, h: 28.23, y: -4.06, fill: '#a3142b', opacity: 0.09 }),
    shape('circle', 19.33, { name: 'Centro', y: -4.06, fill: '#d3203a' }),
    ring('circle', 16.8, 0.34, '#ffffff', { y: -4.06 }),
    text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 4.57, color: '#ffffff', y: -3.61, maxW: 13.9 }),
    text('28 DE JULIO', { name: 'Fecha', font: 'Space Grotesk Variable', size: 4.29, weight: 700, color: '#d3203a', y: -16.06, curve: 166.7, spacing: 0.35, maxW: 27.9 }),
    drawing(ESTRELLAS_2, [11.3, 4], { name: 'Estrellas', y: 7.79, fill: '#d3203a' }),
  ],
});

export default {
  order: 9,
  id: 'peru-fp-boton-escarapela', name: 'Escarapela', style: 'Ilustrado', occasion: 'Fiestas Patrias',
  make: (s) => enCara(s, dims(s).round ? redonda() : conCintas()),
} satisfies Template;
