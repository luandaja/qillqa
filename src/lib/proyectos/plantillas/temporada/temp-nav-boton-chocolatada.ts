import { bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { FRUTAS_ROJAS, FRUTAS_VERDES, MOLDE, PLIEGUES, VAPOR } from './_dibujos';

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
        text('FAMILIA QUISPE', { name: 'Familia', font: 'Alfa Slab One', color: '#e2b04a', spacing: 0.46, ...(round ? { size: 4.6, y: 24.13, curve: -82.89, maxW: 53.2 } : { size: 3.75, y: 22.54, maxW: 41, x: 0.23 }) }),
        drawing(...MOLDE, { name: 'Molde', x: 8.96, y: 10.41, fill: '#d9a441', stroke: 0.36, strokeColor: '#3b2116', group: 'paneton' }),
        drawing(...PLIEGUES, { name: 'Pliegues', x: 8.97, y: 10.47, filled: false, stroke: 0.42, strokeColor: '#b8822c', group: 'paneton' }),
        drawing('M-5.94 3.09C-7.36 1.19-5.22-2.85 0-3.09C5.23-2.85 7.37 1.19 5.94 3.09Z', [12.74, 6.18], { name: 'Panetón', x: 8.96, y: 4.35, fill: '#a85a24', stroke: 0.36, strokeColor: '#3b2116', group: 'paneton' }),
        drawing('M-2.85-0.29Q0 0.66 2.86-0.29M-0.71-1.6Q0.24-0.05-0.23 1.61', [5.71, 3.21], { name: 'Cortes', x: 8.96, y: 3.45, filled: false, stroke: 0.48, strokeColor: '#e9b36b', group: 'paneton' }),
        drawing(...FRUTAS_ROJAS, { name: 'Frutas rojas', x: 9.2, y: 5, fill: '#c22a34', group: 'paneton' }),
        drawing(...FRUTAS_VERDES, { name: 'Frutas verdes', x: 7.42, y: 6.13, fill: '#2f8a4f', group: 'paneton' }),
        drawing(...VAPOR, { name: 'Vapor', x: -3.89, y: -8.12, filled: false, stroke: 0.81, strokeColor: '#fffaf0', group: 'taza' }),
        drawing('M-11.01 0A11.02 1.62 0 1 0 11.02 0A11.02 1.62 0 1 0-11.01 0Z', [22.04, 3.34], { name: 'Plato', x: -3.89, y: 11, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-6.48 0A6.48 0.73 0 1 0 6.48 0A6.48 0.73 0 1 0-6.48 0Z', [12.96, 1.46], { name: 'Sombra del plato', x: -3.89, y: 11.32, fill: '#e8dcc6', group: 'taza' }),
        drawing(ASA, [6.8, 6.8], { name: 'Asa', x: 3.72, y: 2.25, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza', holes: true }),
        drawing('M-8.1-6.48L8.1-6.48L6.32 4.21Q5.83 6.48 3.89 6.48L-3.89 6.48Q-5.83 6.48-6.32 4.21Z', [16.2, 12.96], { name: 'Taza', x: -3.89, y: 3.87, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-7.29-1.62L7.29-1.62L6.75 1.62L-6.75 1.62Z', [14.58, 3.24], { name: 'Franja', x: -3.89, y: 3.87, fill: '#b8232f', group: 'taza' }),
        shape('star', 4.86, { name: 'Estrella', x: -3.89, y: 3.87, points: 5, inner: 0.43, fill: '#e2b04a', stroke: 0.27, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-0.49-4.22L0.48 4.21', [0.97, 8.43], { name: 'Brillo', x: 0.49, y: 3.23, filled: false, stroke: 0.81, strokeColor: '#e8dcc6', group: 'taza' }),
        drawing('M-8.1 0A8.1 1.62 0 1 0 8.1 0A8.1 1.62 0 1 0-8.1 0Z', [16.2, 3.24], { name: 'Borde', x: -3.89, y: -2.61, fill: '#fffaf0', stroke: 0.45, strokeColor: '#3b2116', group: 'taza' }),
        drawing('M-11.01 0A11.02 1.62 0 1 0 11.02 0A11.02 1.62 0 1 0-11.01 0Z', [22.04, 3.34], { name: 'Chocolate', w: 13.61, h: 2.1, x: -3.89, y: -2.41, fill: '#5a311c', group: 'taza' }),
      ],
    });
  },
} satisfies Template;
