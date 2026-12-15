import { asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado } from '../_piezas';

const COPOS = [[-22, -8, 1.3], [-14, -19, 1], [-6, -23, 1.3], [5, -20, 1], [22, -13, 1.2], [13, -23, 0.9], [-24, 1, 1], [24.6, -2, 1], [-9, -13, 0.9], [-2.6, -8, 1.1], [3, -13, 0.9]] as const;

export default {
  order: 42,
  id: 'temp-vec-nav-andina', name: 'Navidad andina', style: 'Ilustrado', occasion: 'Navidad',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#14264f', b: '#3f6fa3', angle: 180 }),
      layers: [
        drawing('M-36 16L-36 4L-22 -8L-12 2L4 -15L16 0L24 -7L36 5L36 16Z', [72, 31], { name: 'Nevados', y: 2, fill: '#7fa6cf' }),
        drawing('M4 -15L-2.4 -8.2L1.6 -9.4L4.6 -6.6L7.4 -9.2L10 -7.5ZM-22 -8L-26.6 -4L-22.6 -4.8L-18.4 -4.4ZM24 -7L20 -3.4L24 -4.4L28 -3Z', [72, 31], { name: 'Nieve de los cerros', y: 2, fill: '#ffffff' }),
        ...COPOS.map(([x, y, d], i) => shape('circle', d, { name: `Copo ${i + 1}`, x, y, fill: '#ffffff' })),
        asset('estrella', 8, { name: 'Estrella', x: -16.4, y: -16.4 }),
        drawing('M-36 -3C-22 -8 -10 -1 2 -3C14 -5 24 -8 36 -2L36 16L-36 16Z', [72, 24], { name: 'Suelo nevado', y: 20, fill: '#ffffff' }),
        shape('rect', 72, { name: 'Nieve del borde', h: 10, y: 32, fill: '#ffffff' }),
        pintado('dibujo-arbol-navidad', 25, ['#14264f', '#e6334f', '#2f9a63'], { name: 'Árbol', x: 12.6, y: 2 }),
        pintado('dibujo-llama', 26, ['#14264f', '#e6334f', '#fff3dc'], { name: 'Llama', x: -8.4, y: 2.6 }),
        pintado('dibujo-chullo', 8.6, ['#14264f', '#e6334f', '#ffc94d'], { name: 'Chullo', x: -0.1, y: -10.8, rot: 8 }),
        asset('regalo', 7, { name: 'Regalo', x: 20.4, y: 12.6 }),
        text('Feliz Navidad', { name: 'Frase', font: 'Pacifico', size: round ? 6.8 : 8, color: '#c8202f', y: round ? 21 : 22, maxW: round ? 36 : 46 }),
      ],
    });
  },
} satisfies Template;
