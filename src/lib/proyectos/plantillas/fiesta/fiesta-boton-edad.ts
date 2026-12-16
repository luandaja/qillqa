import { bg, dims, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';

const DESTELLOS_2 = 'M-18.68-7.11L-18.06-4.83L-15.78-4.21L-18.06-3.59L-18.68-1.31L-19.29-3.59L-21.58-4.21L-19.29-4.83ZM19.56 3.04L19.99 4.64L21.59 5.07L19.99 5.5L19.56 7.1L19.12 5.5L17.53 5.07L19.12 4.64Z';

export default {
  order: 1,
  id: 'fiesta-boton-edad', name: 'Mi número', style: 'Retro', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ffffff', kind: 'pattern', pattern: 'rayos', b: '#2457c5', alpha: 0.13, tile: 6.28 }),
      layers: [
        text('¡HOY CUMPLO!', { name: 'Frase', font: 'Fredoka Variable', size: 5.51, weight: 700, color: '#ffffff', spacing: 0.35, ...(round ? { y: -23.38, curve: 85.54, maxW: 49.9 } : { y: -19.08, maxW: 46.4, x: 0.17 }) }),
        text('7', { name: 'Edad', font: 'Titan One', size: 29, color: '#ffd23f', y: -3.11, maxW: 31.5, outline: 0.73, outlineColor: '#12224d', shadowX: 1.31, shadowY: 1.31, shadowBlur: 0, shadowColor: '#12224d' }),
        drawing(DESTELLOS_2, [43.17, 14.21], { name: 'Destellos', x: -0.44, y: -3.33, fill: '#ffffff' }),
        text('Piero', { name: 'Nombre', font: 'Pacifico', size: 7.54, color: '#ffffff', y: 18.48, maxW: 29 }),
      ],
    });
  },
} satisfies Template;
