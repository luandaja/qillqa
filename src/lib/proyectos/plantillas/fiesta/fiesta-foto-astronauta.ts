import { asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';
import { casco } from './_casco';

export default {
  order: 30,
  id: 'fiesta-foto-astronauta', name: 'Misión cumpleaños', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#1a1f4d', b: '#4b2f86', angle: 180 }),
      layers: [
        shape('circle', 92, { name: 'Luna', y: 57, fill: '#d8d3ea' }),
        ...([[-13, 17.6, 7], [17, 14.6, 5], [23, 21, 3.6]] as const).map(([x, y, d], i) => shape('circle', d, { name: `Cráter ${i + 1}`, h: d * 0.55, x, y, fill: '#bdb5d6' })),
        ...repetir('estrella-icono', 'Estrella', [[-21, -13, 3, 12], [-12, -23.6, 2.2], [13, -23, 2.6, 20], [22.5, -4, 2.4], [-25, 2, 2]], { tint: '#f3d23b' }),
        asset('cohete', round ? 10.5 : 13, { name: 'Cohete', x: round ? 20 : 22, y: round ? -13.4 : -18, rot: -8 }),
        ...casco(0.48, -2, -5.4),
        text('5 AÑOS', { name: 'Edad', font: 'Titan One', size: 9, color: '#e4572e', outline: 0.9, outlineColor: '#ffffff', y: 18.6, maxW: 36 }),
        text('Misión cumpleaños', { name: 'Frase', font: 'Fredoka Variable', weight: 700, size: 3.6, color: '#1a1f4d', y: round ? 24.2 : 24.8, maxW: round ? 25 : 29 }),
      ],
    });
  },
} satisfies Template;
