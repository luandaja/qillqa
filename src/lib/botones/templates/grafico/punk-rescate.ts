// grafico: Gráfico (Swiss/Bauhaus), Minimal, Consignas y Punk.
import type { Layer } from '../../model';
import { bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  style: 'Punk', id: 'punk-rescate', name: 'Nota de rescate',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const ink = '#111111', pink = '#ff5fa2', paper = '#f2f2f2';
    // letra, fuente, tamaño, alto de caja, ancho de caja, ajuste vertical (× tamaño), caja, tinta, giro
    const rows: [string, string, number, number, number, string, string, number][][] = [
      [
        ['L', 'Anton', 11.5, 10, 0.149, ink, paper, -6],
        ['E', 'Abril Fatface', 13.5, 12, 0.068, '#ffffff', ink, 4],
        ['E', 'Bungee', 12.5, 12, 0.095, pink, ink, -3],
      ],
      [
        ['M', 'Special Elite', 13.5, 13, 0.14, '#ffffff', ink, 5],
        ['Á', 'Alfa Slab One', 12, 13, 0.09, ink, pink, -5],
        ['S', 'Bebas Neue', 14, 10, 0.1, pink, ink, 7],
      ],
    ];
    const gap = 1.6, h = 14.5;
    const layers: Layer[] = [];
    rows.forEach((row, j) => {
      const total = row.reduce((t, c) => t + c[3], 0) + gap * (row.length - 1);
      let x = -total / 2;
      const y = (j ? 9.2 : -9.2) * k;
      row.forEach(([ch, font, size, bw, dy, box, color, rot], i) => {
        const cx = (x + bw / 2) * k;
        const cy = y + (i % 2 ? 0.8 : -0.5) * k;
        x += bw + gap;
        layers.push(shape('rect', bw * k, { w: bw * k, h: (ch === 'Á' ? h + 1.5 : h) * k, x: cx, y: cy, rot, fill: box, name: `Caja ${ch}` }));
        layers.push(text(ch, { font, size: size * k, color, x: cx, y: cy + dy * size * k, rot }));
      });
    });
    layers.push(shape('cinta-adhesiva', 14, { w: 14, h: 5, rot: 32, x: -15 * k, y: -16.5 * k, fill: '#fff6c2', opacity: 0.85, name: 'Cinta' }));
    return {
      bg: bg({ kind: 'pattern', pattern: 'semitono', a: pink, b: paper, tile: 7, rot: -45, alpha: 0.75 }),
      layers,
    };
  },
};

export default plantilla;
