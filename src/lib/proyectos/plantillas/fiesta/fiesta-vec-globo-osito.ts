import { arc, asset, bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { repetir } from '../_piezas';

export default {
  order: 41,
  id: 'fiesta-vec-globo-osito', name: 'Osito en globo', style: 'Ilustrado', occasion: 'Baby shower',
  make: (s) => {
    const { round } = dims(s);
    const frase = { name: 'Frase', font: 'Titan One', size: 5.6, color: '#2f4a86' };
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#8fd0ea', b: '#fdf0d8', angle: 180 }),
      layers: [
        ...([[-20.5, -12, 13], [20.6, -5, 12], [-19, 9, 10]] as const).map(([x, y, w], i) => shape('nube', w, { name: `Nube ${i + 1}`, x, y, fill: '#ffffff' })),
        ...repetir('pajaro', 'Pájaro', [[19.4, -14.6, 5, -8], [-20, 1, 4.2, 6]], { tint: '#2f4a86' }),
        drawing('M-7 -4.6L-6 4M7 -4.6L6 4M-2.6 -3L-5.4 4M2.6 -3L5.4 4', [14, 9.2], { name: 'Cuerdas', y: 6.2, filled: false, stroke: 0.5, strokeColor: '#7a4a2b', group: 'globo' }),
        shape('circle', 28, { name: 'Globo', y: -10.6, fill: '#f2836b', group: 'globo' }),
        drawing('M0 -14C-7.6 -8 -7.6 6 -3 13.6L3 13.6C7.6 6 7.6 -8 0 -14Z', [28, 28], { name: 'Gajo central', y: -10.6, fill: '#fff4dc', group: 'globo' }),
        drawing('M0 -14C-2.8 -8 -2.8 6 -1.2 14L1.2 14C2.8 6 2.8 -8 0 -14ZM-9.6 -10.2C-14.6 -3 -13.6 6 -8 11.5L-5.6 12.8C-10.6 5 -10.6 -5 -5 -13ZM9.6 -10.2C14.6 -3 13.6 6 8 11.5L5.6 12.8C10.6 5 10.6 -5 5 -13Z', [28, 28], { name: 'Franjas', y: -10.6, fill: '#f5b93f', group: 'globo' }),
        asset('osito', 11.4, { name: 'Osito', y: 8.4, group: 'globo' }),
        drawing('M-5.6 -3.4L5.6 -3.4L4.4 3.4L-4.4 3.4Z', [11.2, 6.8], { name: 'Canasta', w: 12.6, h: 7, y: 13.4, fill: '#c98d5b', group: 'globo' }),
        shape('rounded', 13.8, { name: 'Borde de la canasta', h: 2.2, y: 10.4, fill: '#8a5a3c', group: 'globo' }),
        ...repetir('corazon-icono', 'Corazón', [[-8.8, 13.4, 3.4, -14], [9, 11, 2.8, 12]], { tint: '#f2836b' }),
        round ? arc('round', '¡YA CASI LLEGA!', 'bottom', { ...frase, size: 5, inset: 5 }) : text('¡YA CASI LLEGA!', { ...frase, y: 23, maxW: 47 }),
      ],
    });
  },
} satisfies Template;
