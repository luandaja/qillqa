import { bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { GRADA, ROSTRO } from './_dibujos';

const RAYOS_NARANJAS = 'M1.95-6.43L4-9.65L3.17-5.93ZM5.93-3.17L9.65-4L6.43-1.95ZM6.43 1.95L9.65 4L5.93 3.17ZM3.17 5.93L4 9.65L1.95 6.43ZM-1.95 6.43L-4 9.65L-3.17 5.93ZM-5.93 3.17L-9.65 4L-6.43 1.95ZM-6.43-1.95L-9.65-4L-5.93-3.17ZM-3.17-5.93L-4-9.65L-1.95-6.43Z';
const RAYOS_DORADOS = 'M-0.82-6.67L0-13.05L0.82-6.67ZM4.14-5.3L9.23-9.23L5.3-4.14ZM6.67-0.82L13.05 0L6.67 0.82ZM5.3 4.14L9.23 9.23L4.14 5.3ZM0.82 6.67L0 13.05L-0.82 6.67ZM-4.14 5.3L-9.23 9.23L-5.3 4.14ZM-6.67 0.82L-13.05 0L-6.67-0.82ZM-5.3-4.14L-9.23-9.23L-4.14-5.3Z';
const PUNTOS = 'M4.06-11.21A0.59 0.59 0 1 1 5.23-11.21A0.59 0.59 0 1 1 4.06-11.21ZM10.63-4.64A0.59 0.59 0 1 1 11.8-4.64A0.59 0.59 0 1 1 10.63-4.64ZM10.63 4.64A0.59 0.59 0 1 1 11.8 4.64A0.59 0.59 0 1 1 10.63 4.64ZM4.06 11.21A0.59 0.59 0 1 1 5.23 11.21A0.59 0.59 0 1 1 4.06 11.21ZM-5.23 11.21A0.59 0.59 0 1 1-4.06 11.21A0.59 0.59 0 1 1-5.23 11.21ZM-11.8 4.64A0.59 0.59 0 1 1-10.63 4.64A0.59 0.59 0 1 1-11.8 4.64ZM-11.8-4.64A0.59 0.59 0 1 1-10.63-4.64A0.59 0.59 0 1 1-11.8-4.64ZM-5.23-11.21A0.59 0.59 0 1 1-4.06-11.21A0.59 0.59 0 1 1-5.23-11.21Z';

export default {
  order: 1,
  id: 'peru-cusco-boton-inti', name: 'Inti Raymi', style: 'Andino', occasion: 'Día del Cusco',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#7a1624', kind: 'pattern', pattern: 'rayos', b: '#8f1d2c', alpha: 1, tile: 7.85 }),
      layers: [
        shape('rect', 69, { name: 'Banda', h: 11.02, y: 17.11, fill: '#fff1d6' }),
        drawing(...GRADA, { name: 'Grada', y: 18.04, fill: '#f2b134' }),
        drawing(RAYOS_NARANJAS, [19.3, 19.3], { name: 'Rayos naranjas', y: -4.35, fill: '#e8662f', group: 'sol' }),
        drawing(RAYOS_DORADOS, [26.1, 26.1], { name: 'Rayos dorados', y: -4.35, fill: '#f2b134', group: 'sol' }),
        drawing(PUNTOS, [23.61, 23.75], { name: 'Puntos', y: -4.35, fill: '#e8662f', group: 'sol' }),
        drawing('M-7.31 0A7.31 7.31 0 1 1 7.31 0A7.31 7.31 0 1 1-7.31 0Z', [14.62, 14.62], { name: 'Disco', y: -4.35, fill: '#f2b134', group: 'sol' }),
        ring('circle', 12.14, 0.44, '#8f1d2c', { y: -4.35, group: 'sol' }),
        drawing(...ROSTRO, { name: 'Rostro', y: -3.48, fill: '#8f1d2c', group: 'sol' }),
        text('INTI RAYMI', { name: 'Título', font: 'Anton', size: 8.15, color: '#8f1d2c', x: 0.18, y: 18.28, spacing: 0.35, maxW: 35.5 }),
        text('24 DE JUNIO · QOSQO', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, color: '#fff1d6', spacing: 0.46, ...(round ? { size: 3.7, y: -23.33, curve: 85.72, maxW: 51.4 } : { size: 4.29, y: -22.33, maxW: 53.5, x: 0.23 }) }),
      ],
    });
  },
} satisfies Template;
