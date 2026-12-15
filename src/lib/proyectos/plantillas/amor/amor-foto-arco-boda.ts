import { bg, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

const HOJAS_OSCURAS = [[-17.5, -15.5, 9, 10], [-19.5, -8.5, 8.5, -25], [-17.8, 8.8, 9, -130], [-11, 12.8, 9.5, 200], [17.6, -3, 9, 100], [18.3, 4, 9, 80], [13, 12.2, 9.5, 60], [3.8, 13.6, 8, 120]] as const;
const HOJAS_CLARAS = [[-11.5, -19.8, 8, 40], [-21, 1.5, 7.5, -60], [-20, 13.5, 8, 170], [-4.5, 14.4, 8, 150], [20.6, 11, 8.5, 70], [19.5, -9.5, 7, 70]] as const;

export default {
  order: 33,
  id: 'amor-foto-arco-boda', name: 'Arco de flores', style: 'Fotos', occasion: 'Boda',
  make: (s) => enCara(s, {
    bg: bg({ kind: 'solid', a: '#f7f1e6', grain: 0.12 }),
    layers: [
      hueco('arch', 31, 0, -4.2, { stroke: 1.1, color: '#c69a52' }),
      ...repetir('hoja', 'Hoja clara', HOJAS_CLARAS, { tint: '#a9bd9c', group: 'flores' }),
      ...repetir('hoja', 'Hoja', HOJAS_OSCURAS, { tint: '#5f7f64', group: 'flores' }),
      ...repetir('flor', 'Flor', [[-15.8, 11.6, 10], [-18.6, -13, 7.5], [17.6, 8.6, 9.5]], { tint: '#d98d7f', group: 'flores' }),
      ...repetir('flor', 'Flor pequeña', [[-8.8, 12.8, 6.5], [-15, -18.4, 5.5], [11.6, 12.6, 7], [18, 1, 6]], { tint: '#f0c4b4', group: 'flores' }),
      ...([[-15.8, 11.6, 2.8], [-18.6, -13, 2.1], [17.6, 8.6, 2.7]] as const).map(([x, y, d], i) => shape('circle', d, { name: `Centro ${i + 1}`, x, y, fill: '#c69a52', group: 'flores' })),
      text('Ana y José', { name: 'Novios', font: 'Pacifico', size: 5.4, color: '#3f5745', y: 20.1, maxW: 40 }),
      text('12 · 06 · 2027', { name: 'Fecha', font: 'Bebas Neue', size: 3.5, spacing: 0.6, color: '#a97c35', y: 25.7 }),
    ],
  }),
} satisfies Template;
