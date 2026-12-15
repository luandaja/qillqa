import { bg, dims, drawing, ring, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { ARGOLLAS } from './_dibujos';

const DESTELLOS = 'M-22.41 5.22L-22.06 6.62L-20.67 6.96L-22.06 7.3L-22.41 8.7L-22.75 7.3L-24.15 6.96L-22.75 6.62ZM22.41 5.22L22.75 6.62L24.15 6.96L22.75 7.3L22.41 8.7L22.06 7.3L20.67 6.96L22.06 6.62ZM0-8.7L0.4-7.07L2.03-6.67L0.4-6.27L0-4.64L-0.4-6.27L-2.03-6.67L-0.4-7.07Z';
const DESTELLOS_ESQUINAS = 'M-23.66-25.52L-23.29-24.04L-21.81-23.66L-23.29-23.29L-23.66-21.81L-24.04-23.29L-25.52-23.66L-24.04-24.04ZM23.66-25.52L24.04-24.04L25.52-23.66L24.04-23.29L23.66-21.81L23.29-23.29L21.81-23.66L23.29-24.04ZM-23.66 21.81L-23.29 23.29L-21.81 23.66L-23.29 24.04L-23.66 25.52L-24.04 24.04L-25.52 23.66L-24.04 23.29ZM23.66 21.81L24.04 23.29L25.52 23.66L24.04 24.04L23.66 25.52L23.29 24.04L21.81 23.66L23.29 23.29Z';

export default {
  order: 13,
  id: 'amor-boda-boton-recien', name: 'Recién casados', style: 'Retro', occasion: 'Boda',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#1f2b4d' }),
      layers: [
        ...(round ? [] : [drawing(DESTELLOS_ESQUINAS, [51.04, 51.04], { name: 'Destellos de las esquinas', fill: '#c9a24a' })]),
        ring('circle', 53, 0.46, '#c9a24a'),
        text('RECIÉN', { name: 'Palabra de arriba', font: 'Space Grotesk Variable', size: 4.93, weight: 700, color: '#f6f0e4', y: -21.97, curve: 91.05, spacing: 0.69, maxW: 47.5 }),
        text('CASADOS', { name: 'Palabra de abajo', font: 'Space Grotesk Variable', size: 4.93, weight: 700, color: '#f6f0e4', y: 23.39, curve: -85.51, spacing: 0.69, maxW: 47.5 }),
        drawing(DESTELLOS, [48.3, 17.4], { name: 'Destellos', y: -6.96, fill: '#c9a24a' }),
        drawing(...ARGOLLAS, { name: 'Argollas', y: -2.61, fill: '#c9a24a' }),
        text('2027', { name: 'Año', font: 'Bebas Neue', size: 5.8, color: '#f6f0e4', x: 0.29, y: 10.15, spacing: 0.58, maxW: 17.4 }),
      ],
    });
  },
} satisfies Template;
