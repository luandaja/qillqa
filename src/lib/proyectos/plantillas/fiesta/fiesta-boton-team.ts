import { bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { BIBERON, CENTRO } from './_dibujos';

const COSTURA = 'M-20.7-24.71L20.7-24.71A4 4 0 0 1 24.7-20.7L24.7 20.7A4 4 0 0 1 20.7 24.7L-20.7 24.7A4 4 0 0 1-24.71 20.7L-24.71-20.7A4 4 0 0 1-20.7-24.71Z';
const TETINA = 'M-0.82-1.53L-0.81-1.53A1.04 1.04 0 0 1 0.59-1.1L1.25 0.12A1.04 1.04 0 0 1 0.82 1.53L0.81 1.53A1.04 1.04 0 0 1-0.6 1.1L-1.25-0.12A1.04 1.04 0 0 1-0.82-1.53Z';
const MEDIDAS = 'M-1.67-1.49L-0.3-2.22A0.27 0.27 0 0 1 0.07-2.11L0.16-1.94A0.27 0.27 0 0 1 0.05-1.58L-1.32-0.85A0.27 0.27 0 0 1-1.69-0.96L-1.78-1.13A0.27 0.27 0 0 1-1.67-1.49ZM-0.85 0.03L-0.14-0.35A0.27 0.27 0 0 1 0.23-0.23L0.32-0.07A0.27 0.27 0 0 1 0.2 0.3L-0.51 0.68A0.27 0.27 0 0 1-0.88 0.57L-0.97 0.4A0.27 0.27 0 0 1-0.85 0.03ZM-0.04 1.57L1.33 0.84A0.27 0.27 0 0 1 1.7 0.95L1.79 1.12A0.27 0.27 0 0 1 1.67 1.49L0.31 2.22A0.27 0.27 0 0 1-0.06 2.1L-0.15 1.94A0.27 0.27 0 0 1-0.04 1.57Z';

export default {
  order: 9,
  id: 'fiesta-boton-team', name: 'Team niña / niño', style: 'Varsity', occasion: 'Baby shower',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ffffff', kind: 'pattern', pattern: 'lunares', b: '#f8c9d6', alpha: 0.55, tile: 4.6 }),
      layers: [
        round ? shape('circle', 51.6, { name: 'Centro', fill: '#f8c9d6' }) : drawing(...CENTRO, { name: 'Centro', fill: '#f8c9d6' }),
        round ? ring('circle', 49, 0.45, '#b8285e', { name: 'Costura', dash: 0.95 }) : drawing(COSTURA, [49.4, 49.4], { name: 'Costura', filled: false, stroke: 0.45, strokeColor: '#b8285e', dash: 0.95 }),
        text('TEAM', { name: 'Palabra chica', font: 'Fredoka Variable', size: 5.51, weight: 700, color: '#b8285e', x: 0.87, y: -12.84, spacing: 1.74, maxW: 32.5 }),
        text('NIÑA', { name: 'Equipo', font: 'Alfa Slab One', size: 12.31, color: '#b8285e', y: -0.84, maxW: 38.3 }),
        drawing(TETINA, [2.74, 3.31], { name: 'Tetina', x: -2.31, y: 7.53, fill: '#ffffff', group: 'biberon' }),
        drawing(...BIBERON, { name: 'Biberón', x: 0.62, y: 12.98, fill: '#b8285e', group: 'biberon' }),
        drawing(MEDIDAS, [3.63, 4.5], { name: 'Medidas', x: 0.28, y: 14.12, fill: '#ffffff', group: 'biberon' }),
      ],
    });
  },
} satisfies Template;
