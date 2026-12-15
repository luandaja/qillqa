import { asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';

const VINO = '#7a1f35', ORO = '#e9b44c', CREMA = '#fbf1dc', TINTA = '#2b1a24';
/** Escudo de 32 × 36 y sus dos cuarteles opuestos. */
const ESCUDO = 'M-16 -16C-10 -15 -5 -16 0 -18C5 -16 10 -15 16 -16L16 0C16 9 9 15 0 18C-9 15 -16 9 -16 0Z';
const CUARTELES = 'M0 -18C-5 -16 -10 -15 -16 -16L-16 -0.6L0 -0.6ZM0 -0.6L16 -0.6L16 0C16 9 9 15 0 18Z';

export default {
  order: 42,
  id: 'fiesta-vec-escudo-grad', name: 'Escudo de la facultad', style: 'Ilustrado', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#f0ddb8', b: CREMA, pattern: 'rombos', tile: 6, alpha: 0.55 }),
      layers: [
        ...[-1, 1].flatMap((k) => repetir('hoja', k < 0 ? 'Laurel izquierdo' : 'Laurel derecho',
          ([[20.6, 8, 60], [22.4, 2, 45], [22.6, -4.2, 25], [21, -10.2, 5]] as const).map(([x, y, g]) => [k * x, y, 7.4, k > 0 ? g : -90 - g] as [number, number, number, number]), { tint: '#4f7a4f', group: 'laurel' })),
        drawing(ESCUDO, [32, 36], { name: 'Escudo', w: 33, h: 37, y: -4.4, fill: CREMA, stroke: 1.8, strokeColor: TINTA }),
        drawing(CUARTELES, [32, 36], { name: 'Cuarteles', w: 32, h: 36, y: -4.4, fill: VINO }),
        drawing(ESCUDO, [32, 36], { name: 'Filete', w: 33, h: 37, y: -4.4, filled: false, stroke: 0.9, strokeColor: ORO }),
        asset('birrete-icono', 12, { name: 'Birrete', tint: ORO, x: -7.6, y: -12 }),
        asset('libro', 10.4, { name: 'Libro', tint: VINO, x: 7.8, y: -12 }),
        asset('globo-terraqueo-icono', 9.6, { name: 'Mundo', tint: VINO, x: -6.8, y: 1.6 }),
        asset('cohete-icono', 9.6, { name: 'Cohete', tint: ORO, x: 6.8, y: 1.6 }),
        ...repetir('estrella-icono', 'Estrella', [[-5.4, -25.2, 2.8], [0, -26, 3.8], [5.4, -25.2, 2.8]], { tint: ORO }),
        shape('cinta', round ? 50 : 55, { name: 'Cinta', h: 13, y: 17, fill: TINTA }),
        text('INGENIERÍA 2026', { name: 'Lema', font: 'Alfa Slab One', size: 4.8, color: ORO, y: 16, maxW: round ? 33 : 37 }),
      ],
    });
  },
} satisfies Template;
