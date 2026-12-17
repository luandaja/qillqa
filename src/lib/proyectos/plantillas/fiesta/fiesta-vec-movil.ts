import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { asset } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado } from '../_piezas';

/** Hilos del móvil: dónde cuelgan y hasta dónde bajan. */
const HILOS = [[-20, -14.6, -6], [-10.4, -18.2, 3], [0, -19.4, -11], [10.4, -18.2, 3], [20, -14.6, -6]] as const;

export default {
  order: 40,
  id: 'fiesta-vec-movil', name: 'Móvil de cuna', style: 'Ilustrado', occasion: 'Baby shower',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#ffffff', b: '#bfdcea', pattern: 'lunares', tile: 9, alpha: 0.32 }),
      layers: [
        shape('rect', 0.6, { name: 'Cordón', h: 14, y: -26, fill: '#8a5a3c' }),
        ...HILOS.map(([x, y0, y1], i) => shape('rect', 0.4, { name: `Hilo ${i + 1}`, h: y1 - y0, x, y: (y0 + y1) / 2, fill: '#8a5a3c', group: 'movil' })),
        drawing('M-23.5 3.4C-14-4.6 14-4.6 23.5 3.4', [47, 8], { name: 'Percha', y: -16, filled: false, stroke: 2, strokeColor: '#c98d5b', group: 'movil' }),
        shape('circle', 3.4, { name: 'Bolita', y: -19.6, fill: '#f2836b', group: 'movil' }),
        pintado('dibujo-luna-dormida', 23, ['#3a3560', '#f2836b', '#ffe9a8'], { name: 'Luna', y: -1.4, group: 'movil' }),
        pintado('dibujo-nube', 12.6, ['#3a3560', '#7cc0d8', '#ffffff'], { name: 'Nube izquierda', x: -20, y: -2, group: 'movil' }),
        pintado('dibujo-nube', 12.6, ['#3a3560', '#7cc0d8', '#ffffff'], { name: 'Nube derecha', x: 20, y: -2, flip: true, group: 'movil' }),
        asset('osito', 10, { name: 'Osito', x: -12.4, y: 8, group: 'movil' }),
        asset('conejo', 10, { name: 'Conejo', x: 12.4, y: 8, group: 'movil' }),
        text('Dulce espera', { name: 'Frase', font: 'Pacifico', size: round ? 7 : 7.6, color: '#3a3560', y: 18, maxW: 42 }),
        text('BEBÉ JACOBO', { name: 'Bebé', font: 'Fredoka Variable', weight: 700, size: 3.5, spacing: 0.4, color: '#d9624a', y: round ? 25 : 25.4, maxW: 25 }),
      ],
    });
  },
} satisfies Template;
