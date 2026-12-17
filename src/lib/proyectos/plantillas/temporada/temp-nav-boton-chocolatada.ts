import { bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { PANETON_CINTA, PANETON_COPA, PANETON_CORTES, PANETON_LAZO, PANETON_MOLDE, PANETON_PLIEGUES, PANETON_ROJAS, PANETON_VERDES, VAPOR } from './_dibujos';

const ESTRELLAS = 'M-23.2-1.27L-22.83-0.38L-21.87-0.3L-22.6 0.32L-22.38 1.26L-23.2 0.76L-24.02 1.26L-23.8 0.32L-24.53-0.3L-23.57-0.38ZM23.2-1.27L23.57-0.38L24.53-0.3L23.8 0.32L24.02 1.26L23.2 0.76L22.38 1.26L22.6 0.32L21.87-0.3L22.83-0.38Z';
const ASA = 'M-3.4 0A3.4 3.4 0 1 0 3.4 0A3.4 3.4 0 1 0-3.4 0ZM-1.78 0A1.78 1.78 0 1 0 1.78 0A1.78 1.78 0 1 0-1.78 0Z';

export default {
  order: 1,
  id: 'temp-nav-boton-chocolatada', name: 'Chocolatada', style: 'Retro', occasion: 'Navidad',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#b8232f' }),
      layers: [
        ...(round ? [ring('circle', 38.8, 0.5, '#e2b04a')] : []),
        round ? shape('circle', 37, { name: 'Centro', fill: '#f4e6cb' }) : shape('rect', 69.6, { name: 'Centro', h: 32.48, fill: '#f4e6cb' }),
        ...(round ? [] : [drawing('M-34.8-15.2L34.8-15.2M-34.8 15.2L34.8 15.2', [69.6, 30.39], { name: 'Filetes', filled: false, stroke: 0.58, strokeColor: '#e2b04a' })]),
        ...(round ? [drawing(ESTRELLAS, [49.06, 2.53], { name: 'Estrellas', y: -0.13, fill: '#e2b04a' })] : []),
        text('CHOCOLATADA', { name: 'Título', font: 'Alfa Slab One', size: 5.48, color: '#f4e6cb', spacing: 0.33, ...(round ? { y: -22.53, curve: 88.78, maxW: 50.1 } : { y: -21.36, maxW: 53.6, x: 0.17 }) }),
        text('FAMILIA JACOBO', { name: 'Familia', font: 'Alfa Slab One', color: '#e2b04a', spacing: 0.46, ...(round ? { size: 4.6, y: 24.13, curve: -82.89, maxW: 53.2 } : { size: 3.75, y: 22.54, maxW: 41, x: 0.23 }) }),
        drawing(...PANETON_COPA, { name: 'Panetón', w: 12.02, h: 7.34, x: 8.1, y: -2.11, fill: '#a85a24', stroke: 0.4, strokeColor: '#3b2116', group: 'paneton' }),
        drawing(...PANETON_CORTES, { name: 'Cortes', w: 6.94, h: 4.7, x: 8.1, y: -2.86, filled: false, stroke: 0.56, strokeColor: '#e9b36b', group: 'paneton' }),
        drawing(...PANETON_ROJAS, { name: 'Frutas rojas', w: 8.93, h: 4.34, x: 8.34, y: -2.38, fill: '#c22a34', group: 'paneton' }),
        drawing(...PANETON_VERDES, { name: 'Frutas verdes', w: 5.94, h: 4.45, x: 8.91, y: -1.98, fill: '#2f8a4f', group: 'paneton' }),
        drawing(...PANETON_MOLDE, { name: 'Molde', w: 10.53, h: 11.12, x: 8.1, y: 5.02, fill: '#e2b04a', stroke: 0.4, strokeColor: '#3b2116', group: 'paneton' }),
        drawing(...PANETON_PLIEGUES, { name: 'Pliegues', w: 7.9, h: 8.72, x: 8.1, y: 5.49, filled: false, stroke: 0.34, strokeColor: '#b8822c', group: 'paneton' }),
        drawing(...PANETON_CINTA, { name: 'Cinta', w: 10.53, h: 2.52, x: 8.1, y: 6.01, fill: '#c22a34', group: 'paneton' }),
        drawing(...PANETON_LAZO, { name: 'Lazo', w: 7.43, h: 5.22, x: 8.1, y: 7.29, fill: '#c22a34', stroke: 0.4, strokeColor: '#3b2116', group: 'paneton' }),
        drawing(...VAPOR, { name: 'Vapor', x: -3.59, y: -9.32, filled: false, stroke: 0.81, strokeColor: '#b8822c', group: 'taza' }),
        drawing('M-11.01 0A11.02 1.62 0 1 0 11.02 0A11.02 1.62 0 1 0-11.01 0Z', [22.04, 3.34], { name: 'Plato', x: -3.59, y: 9.8, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-6.48 0A6.48 0.73 0 1 0 6.48 0A6.48 0.73 0 1 0-6.48 0Z', [12.96, 1.46], { name: 'Sombra del plato', x: -3.59, y: 10.12, fill: '#e8dcc6', group: 'taza' }),
        drawing(ASA, [6.8, 6.8], { name: 'Asa', x: 4.02, y: 1.05, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza', holes: true }),
        drawing('M-8.1-6.48L8.1-6.48L6.32 4.21Q5.83 6.48 3.89 6.48L-3.89 6.48Q-5.83 6.48-6.32 4.21Z', [16.2, 12.96], { name: 'Taza', x: -3.59, y: 2.67, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-7.29-1.62L7.29-1.62L6.75 1.62L-6.75 1.62Z', [14.58, 3.24], { name: 'Franja', x: -3.59, y: 2.67, fill: '#b8232f', group: 'taza' }),
        shape('star', 4.86, { name: 'Estrella', x: -3.59, y: 2.67, points: 5, inner: 0.43, fill: '#e2b04a', stroke: 0.27, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-0.49-4.22L0.48 4.21', [0.97, 8.43], { name: 'Brillo', x: 0.79, y: 2.03, filled: false, stroke: 0.81, strokeColor: '#e8dcc6', group: 'taza' }),
        drawing('M-8.1 0A8.1 1.62 0 1 0 8.1 0A8.1 1.62 0 1 0-8.1 0Z', [16.2, 3.24], { name: 'Borde', x: -3.59, y: -3.81, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-11.01 0A11.02 1.62 0 1 0 11.02 0A11.02 1.62 0 1 0-11.01 0Z', [22.04, 3.34], { name: 'Chocolate', w: 13.61, h: 2.1, x: -3.59, y: -3.61, fill: '#5a311c', group: 'taza' }),
      ],
    });
  },
} satisfies Template;
