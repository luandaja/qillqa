import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const OJOS_DIENTES = 'M-5.52-3.16A2.32 2.32 0 1 0-0.88-3.16A2.32 2.32 0 1 0-5.52-3.16ZM0.88-3.16A2.32 2.32 0 1 0 5.52-3.16A2.32 2.32 0 1 0 0.88-3.16ZM0-0.6L1.12 1.48L-1.12 1.48ZM-2.13 3.24L-2.03 3.24Q-1.63 3.24-1.63 3.64L-1.63 5.08Q-1.63 5.48-2.03 5.48L-2.13 5.48Q-2.53 5.48-2.53 5.08L-2.53 3.64Q-2.53 3.24-2.13 3.24ZM-0.05 3.24L0.05 3.24Q0.45 3.24 0.45 3.64L0.45 5.08Q0.45 5.48 0.05 5.48L-0.05 5.48Q-0.45 5.48-0.45 5.08L-0.45 3.64Q-0.45 3.24-0.05 3.24ZM2.03 3.24L2.13 3.24Q2.53 3.24 2.53 3.64L2.53 5.08Q2.53 5.48 2.13 5.48L2.03 5.48Q1.63 5.48 1.63 5.08L1.63 3.64Q1.63 3.24 2.03 3.24Z';
const BRILLO_OJOS = 'M-3.76 0A0.56 0.56 0 1 0-2.64 0A0.56 0.56 0 1 0-3.76 0ZM2.64 0A0.56 0.56 0 1 0 3.76 0A0.56 0.56 0 1 0 2.64 0Z';

export default {
  order: 20,
  id: 'temp-hc-boton-huesos', name: 'Criollo hasta los huesos', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ea7b2e' }),
      layers: [
        round ? shape('circle', 36.4, { name: 'Centro', fill: '#1a1420' }) : shape('rect', 69.6, { name: 'Centro', h: 33.64, fill: '#1a1420' }),
        ...(round ? [drawing('M-24.2 0A1.1 1.1 0 1 0-22 0A1.1 1.1 0 1 0-24.2 0ZM22 0A1.1 1.1 0 1 0 24.2 0A1.1 1.1 0 1 0 22 0Z', [48.4, 2.2], { name: 'Puntos', fill: '#1a1420' })] : []),
        text('CRIOLLO', { name: 'Título', font: 'Anton', color: '#1a1420', ...(round ? { size: 7, y: -21.17, curve: 94.47, spacing: 0.63, maxW: 34.6 } : { size: 8.04, y: -21.7, spacing: 0.7, maxW: 46.4, x: 0.35 }) }),
        text('HASTA LOS HUESOS', { name: 'Frase', font: 'Anton', color: '#1a1420', ...(round ? { size: 4.8, y: 23.52, curve: -85.04, spacing: 0.29, maxW: 62.2 } : { size: 6.09, y: 22.92, spacing: 0.35, maxW: 49.9, x: 0.17 }) }),
        drawing('M-4.64 5.16A8 8 0 1 1 4.64 5.16L4.64 7.76Q4.64 9.36 3.04 9.36L-3.04 9.36Q-4.64 9.36-4.64 7.76Z', [16, 18.72], { name: 'Calavera', y: 2.64, fill: '#f6efe0', stroke: 0.48, strokeColor: '#1a1420', group: 'calavera' }),
        drawing(OJOS_DIENTES, [11.04, 10.96], { name: 'Ojos y dientes', y: 5.4, fill: '#1a1420', group: 'calavera' }),
        drawing('M-0.72-1.76Q0.56 0.48 0.72 1.76', [1.44, 3.52], { name: 'Pómulo', x: -5.36, y: 7.2, filled: false, stroke: 0.64, strokeColor: '#d9ccb4', group: 'calavera' }),
        drawing(BRILLO_OJOS, [7.52, 1.12], { name: 'Brillo de los ojos', x: 0.48, y: 1.6, fill: '#f6efe0', group: 'calavera' }),
        drawing('M-12.7 1.56A12.8 2.08-7 1 0 12.7-1.56A12.8 2.08-7 1 0-12.7 1.56Z', [25.41, 5.18], { name: 'Ala del sombrero', y: -4.48, fill: '#e2c27a', stroke: 0.48, strokeColor: '#1a1420', group: 'calavera' }),
        drawing('M-5.72 4.24L-5.62-2.86Q-3.4-4.43-0.82-3.13Q1.37-5.01 3.91-4.03L5.72 2.84Q0.15 4.81-5.72 4.24Z', [11.43, 8.74], { name: 'Copa del sombrero', x: 0.04, y: -7.7, fill: '#e2c27a', stroke: 0.48, strokeColor: '#1a1420', group: 'calavera' }),
        drawing('M-3.88-2.91L-4.05 0.98M2.16-3.65L3.26 0.09M-9.53 3.59Q0.19 4.01 9.53 1.25', [19.06, 7.29], { name: 'Paja', y: -6.9, filled: false, stroke: 0.48, strokeColor: '#b8964a', group: 'calavera' }),
        drawing('M-5.76-0.1Q-0.04 0.32 5.41-1.47L5.77-0.07Q0.16 1.91-5.77 1.35Z', [11.53, 2.95], { name: 'Cinta', y: -5.28, fill: '#c3242f', stroke: 0.48, strokeColor: '#1a1420', group: 'calavera' }),
      ],
    });
  },
} satisfies Template;
