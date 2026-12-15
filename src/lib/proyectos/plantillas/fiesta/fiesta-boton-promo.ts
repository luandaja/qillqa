import { bg, dims, drawing, ring, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { CENTRO } from './_dibujos';

const BORLA = 'M-3.04-4.86L3.59-4.41L3.59-4.65C3.59-5.1 4.27-5.1 4.27-4.65L4.27 1.89L4.55 1.89L4.96 5.24L2.89 5.24L3.31 1.89L3.59 1.89L3.59-3.86L-3.14-4.32C-3.34-4.15-3.6-4.08-3.85-4.06C-4.21-4.04-5.03-4.2-4.95-4.71C-4.84-5.36-3.39-5.4-3.04-4.86Z';
const LAUREL = 'M-14.73-8.51A0.85 2.03-85 1 1-14.59-10.21A0.85 2.03-85 1 1-14.73-8.51ZM-17.66-3.1A0.85 2.03-104 1 1-18.08-4.74A0.85 2.03-104 1 1-17.66-3.1ZM-18.67 2.98A0.85 2.03-123 1 1-19.59 1.56A0.85 2.03-123 1 1-18.67 2.98ZM-17.63 9.06A0.85 2.03-142 1 1-18.97 8.02A0.85 2.03-142 1 1-17.63 9.06ZM14.73-8.51A0.85 2.03-95 1 1 14.59-10.21A0.85 2.03-95 1 1 14.73-8.51ZM17.66-3.1A0.85 2.03-76 1 1 18.08-4.74A0.85 2.03-76 1 1 17.66-3.1ZM18.67 2.98A0.85 2.03-57 1 1 19.59 1.56A0.85 2.03-57 1 1 18.67 2.98ZM17.63 9.06A0.85 2.03-38 1 1 18.97 8.02A0.85 2.03-38 1 1 17.63 9.06Z';

export default {
  order: 16,
  id: 'fiesta-boton-promo', name: 'Escudo de promo', style: 'Varsity', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#22336b', kind: 'pattern', pattern: 'rayos', b: '#16234a', alpha: 0.8, tile: 4.49 }),
      layers: [
        round ? ring('circle', 53.4, 0.7, '#cfa449') : drawing(...CENTRO, { name: 'Aro', w: 52.66, h: 52.66, filled: false, stroke: 0.7, strokeColor: '#cfa449' }),
        drawing('M-9.86-2.82L0-6.17L9.86-2.82L0 0.53ZM-5.32-0.39L0 1.42L5.32-0.39L5.32 4.77Q0 7.59-5.32 4.77Z', [19.72, 12.35], { name: 'Birrete', y: -7.04, fill: '#f6efdc', group: 'birrete' }),
        drawing(BORLA, [9.91, 10.48], { name: 'Borla', x: 3.96, y: -5.21, fill: '#cfa449', group: 'birrete' }),
        text('2026', { name: 'Año', font: 'Alfa Slab One', size: 10.65, color: '#cfa449', y: 6.55, maxW: 29 }),
        drawing(LAUREL, [41.79, 20.45], { name: 'Laurel', y: -1.78, fill: '#cfa449' }),
        text('PROMOCIÓN', { name: 'Palabra', font: 'Fredoka Variable', size: 4.35, weight: 700, color: '#f6efdc', spacing: 0.7, ...(round ? { y: -23, curve: 86.97, maxW: 47.6 } : { y: -21.63, maxW: 45.3, x: 0.35 }) }),
        text('LOS IMPARABLES', { name: 'Promo', font: 'Fredoka Variable', size: 4.35, weight: 700, color: '#f6efdc', spacing: 0.46, ...(round ? { y: 22.95, curve: -87.15, maxW: 52.2 } : { y: 20.13, maxW: 46.4, x: 0.23 }) }),
      ],
    });
  },
} satisfies Template;
