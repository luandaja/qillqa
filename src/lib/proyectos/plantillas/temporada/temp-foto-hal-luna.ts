import { arc, asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

/** Loma con una casona y su árbol seco, en silueta (76 mm de ancho). */
const LOMA = 'M-38 16L-38 -1C-30 -4 -24 -4 -18 -2L-18 -9L-19.4 -9L-14.6 -14.6L-9.8 -9L-11.2 -9L-11.2 -11.6L-8 -11.6L-8 -18L-9.2 -18L-5.4 -23L-1.6 -18L-2.8 -18L-2.8 -1.4C6 -0.6 12 -3 18 -3.4L18.4 -10L14.6 -14.4L15.2 -15L18.6 -11.8L19 -18L20 -18L20 -12.6L23.6 -16.6L24.2 -16L20.2 -10.4L20.4 -3.4C27 -3.4 33 -2 38 0L38 16Z';

export default {
  order: 35,
  id: 'temp-foto-hal-luna', name: 'Luna de brujas', style: 'Fotos', occasion: 'Halloween y Canción Criolla',
  make: (s) => {
    const { round } = dims(s);
    const frase = { name: 'Frase', font: 'Titan One', size: 5.8, color: '#ffae34' };
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#2a1247', b: '#7c2f7d', angle: 180 }),
      layers: [
        shape('circle', 46, { name: 'Halo', y: -4.4, fill: '#ffae34', opacity: 0.28 }),
        hueco('circle', 38, 0, -4.4, { stroke: 1.6, color: '#ffd58a', filter: { contrast: 8 } }),
        drawing(LOMA, [76, 39], { name: 'Loma', y: round ? 19.4 : 20, w: 76, h: 30, fill: '#160a26' }),
        shape('rect', 76, { name: 'Suelo', h: 12, y: 33, fill: '#160a26' }),
        ...repetir('murcielago-icono', 'Murciélago', [[-18.6, -14.6, 12, -16], [18.2, -18, 9, 14], [21.4, -6, 6.4, 8]], { tint: '#160a26' }),
        asset('calabaza', 8.6, { name: 'Calabaza', x: 10.6, y: round ? 12 : 14 }),
        round ? arc('round', 'NOCHE DE BRUJAS', 'bottom', { ...frase, size: 4.8, inset: 5 }) : text('NOCHE DE BRUJAS', { ...frase, y: 23, maxW: 47 }),
      ],
    });
  },
} satisfies Template;
