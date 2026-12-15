import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

const ETAPAS = [
  { cuando: '1 DÍA', x: -11.8, y: -11.8, color: '#f2836b' },
  { cuando: '4 MESES', x: 11.8, y: -11.8, color: '#2f8f8b' },
  { cuando: '8 MESES', x: -11.8, y: 11.8, color: '#e0a02f' },
  { cuando: '12 MESES', x: 11.8, y: 11.8, color: '#7a6bb0' },
];

export default {
  order: 33,
  id: 'fiesta-foto-meses', name: 'Mi primer añito (4 fotos)', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'pattern', a: '#f7dfc0', b: '#fdf3e2', pattern: 'estrellas', c: '#f5d3a8', tile: 9 }),
    layers: [
      ...ETAPAS.map(({ cuando, x, y, color }, i) => hueco('circle', 21.4, x, y, { name: `Foto ${i + 1}: ${cuando.toLowerCase()}`, stroke: 1.6, color })),
      ...ETAPAS.flatMap(({ cuando, x, y, color }) => {
        const ly = y < 0 ? y - 9.8 : y + 9.8;
        return [
          shape('rounded', 14.4, { name: `Placa ${cuando.toLowerCase()}`, h: 4.6, x: x * 0.8, y: ly, fill: color }),
          text(cuando, { name: cuando, font: 'Fredoka Variable', weight: 700, size: 2.95, color: '#ffffff', x: x * 0.8, y: ly + 0.1, maxW: 13 }),
        ];
      }),
      shape('sello', 17.6, { name: 'Sello', points: 12, inner: 0.88, fill: '#ffffff' }),
      text('1', { name: 'Edad', font: 'Titan One', size: 10, color: '#f2836b', y: -1.6 }),
      text('AÑITO', { name: 'Añito', font: 'Titan One', size: 2.9, color: '#2f8f8b', y: 4.6 }),
    ],
  }),
} satisfies Template;
