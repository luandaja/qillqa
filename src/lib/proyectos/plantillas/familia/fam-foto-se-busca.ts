import { asset, bg, dims, drawing, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco } from '../_piezas';

/** Papel con los bordes rotos, de 44 × 54 mm. */
const PAPEL = 'M-21.6-26.4L-16-26.9L-13.4-26.1L-7-26.8L-1.5-26.2L4-27L9.6-26.3L15-26.8L21.4-26.2L21.9-19L21.1-13.5L21.8-7L21.2-1L22 6L21.3 12L21.8 18L20.6 23.2L17 26.2L12-25.9L12 26.4L6 26.9L1-26L1 26.1L-5 27L-11 26.2L-16 26.8L-21.2 26.2L-21.9 20L-21.2 14L-21.8 7L-21.1 1L-21.9-6L-21.2-12L-21.8-19Z'
  .replace('L12-25.9', '').replace('L1-26L1 26.1', 'L1 26.1');

export default {
  order: 32,
  id: 'fam-foto-se-busca', name: 'Se busca: ladrón de pantuflas', style: 'Fotos', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 0.94 : 1;
    const tinta = '#3a2113';
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#8a5631', grain: 0.3 }),
      layers: [
        ...[-21, -7, 7, 21].map((y, i) => shape('rect', 72, { name: `Tabla ${i + 1}`, h: 0.7, y, fill: '#5e3719' })),
        ...([[-25, -14], [25, 0], [-25, 14]] as const).map(([x, y], i) => shape('circle', 1.3, { name: `Clavo ${i + 1}`, x, y, fill: '#4a2a12' })),
        ...girar([
          drawing(PAPEL, [44, 54], { name: 'Sombra', w: 44 * k, h: 54 * k, x: 1, y: 1, fill: '#2e180a', opacity: 0.45 }),
          drawing(PAPEL, [44, 54], { name: 'Cartel', w: 44 * k, h: 54 * k, fill: '#f0dcb0' }),
          text('SE BUSCA', { name: 'Título', font: 'Alfa Slab One', size: 6.9, color: tinta, y: -17.6, maxW: 36 }),
          hueco('rect', 25, 0, -2, { h: 22, stroke: 1, color: tinta, filter: { mode: 'sepia', contrast: 8 } }),
          text('LADRÓN DE PANTUFLAS', { name: 'Delito', font: 'Bebas Neue', size: 4.3, spacing: 0.2, color: '#a3281c', y: 13, maxW: 36 }),
          text('Recompensa: 1 hueso', { name: 'Recompensa', font: 'Alfa Slab One', size: 3.1, color: tinta, y: 17.8, maxW: 33 }),
          ring('circle', 9, 0.7, '#a3281c', { name: 'Aro del sello', x: 14, y: 3.6 }),
          asset('patita-icono', 5.8, { name: 'Huella', tint: '#a3281c', x: 14, y: 3.6, rot: 18 }),
        ], -3, 0, round ? 0 : 0.4),
        shape('circle', 2.6, { name: 'Chinche', x: -1.2, y: round ? -23 : -24.2, fill: '#c8352a' }),
      ],
    });
  },
} satisfies Template;
