import { asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

/** Lado de cada vidrio y distancia de su centro al centro de la ventana. */
const L = 16.6, P = 9.1;
/** Guirnalda: cae en curva sobre el marco de la ventana. */
const RAMAS = [-18.4, -13.8, -9.2, -4.6, 0, 4.6, 9.2, 13.8, 18.4].map((x) => [x, -23.6 + 2 * (1 - (x / 18.4) ** 2)] as const);

export default {
  order: 30,
  id: 'temp-foto-nav-ventana', name: 'Ventana navideña (4 fotos)', style: 'Fotos', occasion: 'Navidad',
  make: (s) => {
    const { round } = dims(s), cy = -1.6;
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#8e1c2a', b: '#a62535', pattern: 'escamas', tile: 6, alpha: 0.5 }),
      layers: [
        shape('rect', 4 * P + 4.4, { name: 'Marco', h: 4 * P + 4.4, y: cy, fill: '#fff6e4' }),
        ...[[-P, -P], [P, -P], [-P, P], [P, P]].map(([x, y], i) => hueco('rect', L, x, cy + y, { name: `Foto ${i + 1}`, h: L })),
        ...repetir('hoja', 'Rama', RAMAS.flatMap(([x, y], i) => [[x, y, 7, i % 2 ? 20 : -60], [x + 1.6, y + 1.6, 5.6, i % 2 ? 130 : 80]] as [number, number, number, number][]), { tint: '#1f6b46', group: 'guirnalda' }),
        ...RAMAS.filter((_, i) => i % 2).map(([x, y], i) => shape('circle', 2.6, { name: `Luz ${i + 1}`, x, y: y + 1.6, fill: ['#ffd35c', '#ff5d5d', '#ffd35c', '#ff5d5d'][i], group: 'guirnalda' })),
        asset('campana', 8, { name: 'Campana', y: -20 }),
        shape('rect', round ? 46 : 48, { name: 'Alféizar', h: 9, y: 22, fill: '#1f6b46' }),
        text('Familia Quispe', { name: 'Familia', font: 'Pacifico', size: 6, color: '#fff6e4', y: 21.6, maxW: round ? 31 : 42 }),
      ],
    });
  },
} satisfies Template;
