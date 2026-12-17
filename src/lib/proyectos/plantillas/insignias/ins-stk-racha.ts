import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { n, poly, type Pt } from '../_trazos';

/** Hexágono con una punta arriba, como las insignias de los juegos. */
const hexagono = (w: number): string => poly(Array.from({ length: 6 }, (_, i): Pt => { const a = (Math.PI / 3) * i - Math.PI / 2; return [Math.cos(a) * w / 2, Math.sin(a) * w / 2]; }));
// el cuadro de contribuciones: diez semanas de cuatro días, más verde los días de más código
const VERDES = ['#22432f', '#2f7249', '#4fa565', '#a3dc8b'];
const nivel = (i: number, j: number) => (i * 7 + j * 3 + ((i * j) % 5) + (i > 6 ? 1 : 0)) % 4;
const celdas = (k: number) => Array.from({ length: 40 }, (_, c) => ({ i: c % 10, j: Math.floor(c / 10) }))
  .filter(({ i, j }) => nivel(i, j) === k).map(({ i, j }) => `M${n(-15.8 + i * 3.2)} ${n(-6.2 + j * 3.2)}h2.6v2.6h-2.6Z`).join('');

export default {
  order: 10,
  id: 'ins-stk-racha', name: 'Racha de 100 días', style: 'Insignia', occasion: 'Insignias y medallas',
  product: 'sticker', zone: 'contorno', base: '#14231d', edge: 1.4,
  make: () => ({
    layers: [
      drawing(hexagono(60), [52, 60], { name: 'Canto', fill: '#c9a24a', gradient: true, fill2: '#8f6c25' }),
      drawing(hexagono(53), [46, 53], { name: 'Esmalte', fill: '#14231d' }),
      text('RACHA DE', { name: 'Logro', font: 'JetBrains Mono', weight: 700, size: 3.4, spacing: 0.4, color: '#a3dc8b', y: -19.6, maxW: 30 }),
      text('100', { name: 'Cifra', font: 'Anton', size: 13, color: '#f1e9d2', y: -8.4, maxW: 30 }),
      text('días programando', { name: 'Qué', font: 'JetBrains Mono', weight: 700, size: 3.2, color: '#f1e9d2', y: 1.6, maxW: 36 }),
      ...VERDES.map((c, k) => drawing(celdas(k), [32, 13], { name: `Días ${k + 1}`, fill: c, y: 11.6 })),
    ],
  }),
} satisfies AreaTemplate;
