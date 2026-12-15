import { bg, dims, drawing, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { BRILLOS } from './_dibujos';

const UVAS_2 = 'M-8.7-7.56A2.9 2.9 0 1 0-2.9-7.56A2.9 2.9 0 1 0-8.7-7.56ZM-2.9-7.56A2.9 2.9 0 1 0 2.9-7.56A2.9 2.9 0 1 0-2.9-7.56ZM2.9-7.56A2.9 2.9 0 1 0 8.7-7.56A2.9 2.9 0 1 0 2.9-7.56ZM-11.6-2.52A2.9 2.9 0 1 0-5.8-2.52A2.9 2.9 0 1 0-11.6-2.52ZM-5.8-2.52A2.9 2.9 0 1 0 0-2.52A2.9 2.9 0 1 0-5.8-2.52ZM0-2.52A2.9 2.9 0 1 0 5.8-2.52A2.9 2.9 0 1 0 0-2.52ZM5.8-2.52A2.9 2.9 0 1 0 11.6-2.52A2.9 2.9 0 1 0 5.8-2.52ZM-8.7 2.53A2.9 2.9 0 1 0-2.9 2.53A2.9 2.9 0 1 0-8.7 2.53ZM-2.9 2.53A2.9 2.9 0 1 0 2.9 2.53A2.9 2.9 0 1 0-2.9 2.53ZM2.9 2.53A2.9 2.9 0 1 0 8.7 2.53A2.9 2.9 0 1 0 2.9 2.53ZM-5.8 7.57A2.9 2.9 0 1 0 0 7.57A2.9 2.9 0 1 0-5.8 7.57ZM0 7.57A2.9 2.9 0 1 0 5.8 7.57A2.9 2.9 0 1 0 0 7.57Z';

export default {
  order: 11,
  id: 'temp-an-boton-uvas', name: '12 uvas', style: 'Ilustrado', occasion: 'Año Nuevo',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ a: '#ffffff', kind: 'pattern', pattern: 'rayos', b: '#f6d343', alpha: 0.18, tile: 5.24 }),
      layers: [
        drawing('M0.45 3.05Q0.89-0.72-0.56-3.04', [1.11, 6.09], { name: 'Tallo', x: -0.45, y: -9.01, filled: false, stroke: 0.93, strokeColor: '#6b4a32', group: 'racimo' }),
        drawing('M-4.1 2.19C-3.21-2.06 0.65-3.7 4.09-2.17C3.44 1.54-0.08 3.83-4.1 2.19Z', [8.19, 5.46], { name: 'Hoja', x: 4.25, y: -11.92, fill: '#2f9e5a', stroke: 0.35, strokeColor: '#3c1556', group: 'racimo' }),
        drawing('M-3.07 1.63L3.08-1.63', [6.15, 3.27], { name: 'Nervio', x: 4.04, y: -11.8, filled: false, stroke: 0.29, strokeColor: '#3c1556', group: 'racimo' }),
        drawing(UVAS_2, [23.2, 20.93], { name: 'Uvas', y: 2.76, fill: '#6a2c91', stroke: 0.35, strokeColor: '#3c1556', group: 'racimo' }),
        drawing(...BRILLOS, { name: 'Brillos', x: -1.02, y: 1.75, fill: '#ffffff', opacity: 0.6, group: 'racimo' }),
        text('12 UVAS', { name: 'Título', font: 'Titan One', color: '#1d2747', ...(round ? { size: 6.2, y: -22.65, curve: 88.29, spacing: 0.5, maxW: 41 } : { size: 7.54, y: -22.13, spacing: 0.46, maxW: 46.4, x: 0.23 }) }),
        text('12 DESEOS', { name: 'Deseo', font: 'Titan One', color: '#1d2747', spacing: 0.45, ...(round ? { size: 5.6, y: 23.19, curve: -86.26, maxW: 55.3 } : { size: 6.38, y: 22.72, maxW: 48.8, x: 0.23 }) }),
      ],
    });
  },
} satisfies Template;
