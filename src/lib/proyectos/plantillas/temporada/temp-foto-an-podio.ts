import { arc, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

const PISO = 24;
const PUESTOS = [
  { n: '2', x: -16.6, alto: 12, color: '#35b6b4' },
  { n: '1', x: 0, alto: 18, color: '#ffc93c' },
  { n: '3', x: 16.6, alto: 8.6, color: '#ff7a59' },
];

export default {
  order: 34,
  id: 'temp-foto-an-podio', name: 'Lo mejor del año (3 fotos)', style: 'Fotos', occasion: 'Año Nuevo',
  make: (s) => {
    const { round } = dims(s);
    const titulo = { name: 'Título', font: 'Archivo Black', size: 4.3, spacing: 0.3, color: '#ffffff' };
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#3d2c78', b: '#2c1f5c', pattern: 'rayos', tile: 8 }),
      layers: [
        ...PUESTOS.flatMap(({ n, x, alto, color }) => {
          const tope = PISO - alto - 5;
          return [
            shape('rect', 16, { name: `Cajón ${n}`, h: alto + 20, x, y: tope + (alto + 20) / 2, fill: color }),
            hueco('rect', 15, x, tope - 8.4, { name: `Foto del puesto ${n}`, h: 15.4, stroke: 1.2, color: '#ffffff' }),
            text(n, { name: `Puesto ${n}`, font: 'Titan One', size: n === '1' ? 10 : 7.4, color: '#2c1f5c', x, y: tope + (n === '1' ? 6.6 : 5) }),
          ];
        }),
        repetir('corona-icono', 'Corona', [[0, -18.4, 8.6]], { tint: '#ffc93c' })[0],
        round ? arc('round', 'LO MEJOR DEL 2026', 'top', { ...titulo, inset: 3.8 }) : text('LO MEJOR DEL 2026', { ...titulo, size: 4.7, y: -25.2, maxW: 50 }),
      ],
    });
  },
} satisfies Template;
