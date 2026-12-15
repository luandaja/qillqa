import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const ARO_NARANJA = 'M-23.19-27.64L23.2-27.64A4.45 4.45 0 0 1 27.65-23.19L27.65 23.2A4.45 4.45 0 0 1 23.2 27.65L-23.19 27.65A4.45 4.45 0 0 1-27.64 23.2L-27.64-23.19A4.45 4.45 0 0 1-23.19-27.64Z';
const ARO_AMARILLO = 'M-23.2-26.3L23.2-26.3A3.1 3.1 0 0 1 26.3-23.2L26.3 23.2A3.1 3.1 0 0 1 23.2 26.3L-23.2 26.3A3.1 3.1 0 0 1-26.3 23.2L-26.3-23.2A3.1 3.1 0 0 1-23.2-26.3Z';
const ARO_VERDE = 'M-23.2-24.95L23.2-24.95A1.75 1.75 0 0 1 24.95-23.2L24.95 23.2A1.75 1.75 0 0 1 23.2 24.95L-23.2 24.95A1.75 1.75 0 0 1-24.95 23.2L-24.95-23.2A1.75 1.75 0 0 1-23.2-24.95Z';
const CENTRO = 'M-23.02-23.6L23.02-23.6A0.58 0.58 0 0 1 23.6-23.02L23.6 23.02A0.58 0.58 0 0 1 23.02 23.6L-23.02 23.6A0.58 0.58 0 0 1-23.6 23.02L-23.6-23.02A0.58 0.58 0 0 1-23.02-23.6Z';
const MURCIELAGO = 'M-1.04-0.48C-2.93-1.09-4.37-2.6-5.46-4.2C-6.63-2.33-8.24-1.27-10.5-1.47C-9.3-0.06-8.59 1.48-8.82 3.36C-7.68 2.27-6.28 1.93-5.25 3.36C-5.11 3.14-4.97 2.93-4.78 2.75C-4.08 2.08-3.2 2.16-2.57 2.87C-2.38 3.08-2.23 3.32-2.1 3.57C-1.84 2.95-1.56 2.48-0.94 2.21C-0.79 2.94-0.53 3.65 0 4.2C0.53 3.65 0.79 2.94 0.94 2.21C1.56 2.48 1.84 2.95 2.1 3.57C2.23 3.32 2.38 3.08 2.57 2.87C3.2 2.16 4.08 2.08 4.78 2.75C4.97 2.93 5.11 3.14 5.25 3.36C6.28 1.93 7.68 2.27 8.82 3.36C8.59 1.48 9.3-0.06 10.5-1.47C8.24-1.27 6.63-2.33 5.46-4.2C4.37-2.6 2.93-1.09 1.04-0.48L0.74-2.73L0-1.26L-0.73-2.73Z';

export default {
  order: 19,
  id: 'temp-hc-boton-truco', name: '¿Truco o jarana?', style: 'Chicha', occasion: 'Halloween y Canción Criolla',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ff3d8b' }),
      layers: [
        round ? shape('circle', 55.3, { name: 'Aro naranja', fill: '#ff7a1a' }) : drawing(ARO_NARANJA, [55.3, 55.3], { name: 'Aro naranja', fill: '#ff7a1a' }),
        round ? shape('circle', 52.6, { name: 'Aro amarillo', fill: '#ffd23f' }) : drawing(ARO_AMARILLO, [52.59, 52.59], { name: 'Aro amarillo', fill: '#ffd23f' }),
        round ? shape('circle', 49.9, { name: 'Aro verde', fill: '#2fe07b' }) : drawing(ARO_VERDE, [49.9, 49.9], { name: 'Aro verde', fill: '#2fe07b' }),
        round ? shape('circle', 47.2, { name: 'Centro', fill: '#15111d' }) : drawing(CENTRO, [47.2, 47.2], { name: 'Centro', fill: '#15111d' }),
        drawing(MURCIELAGO, [21, 8.4], { name: 'Murciélago', y: -15.84, fill: '#ff7a1a', holes: true }),
        text('¿TRUCO O', { name: 'Frase', font: 'Bungee', size: 6.67, color: '#ffd23f', y: -3.69, maxW: 42 }),
        text('JARANA?', { name: 'Palabra', font: 'Bungee', size: 8.24, color: '#ff3d8b', y: 5.87, maxW: 41.5, shadowX: 0.37, shadowY: 0.37, shadowBlur: 0, shadowColor: '#2fe07b' }),
        text('31 · OCT', { name: 'Fecha', font: 'Bungee', size: 3.8, color: '#ff7a1a', x: 0.15, y: 13.75, spacing: 0.3, maxW: 32 }),
      ],
    });
  },
} satisfies Template;
