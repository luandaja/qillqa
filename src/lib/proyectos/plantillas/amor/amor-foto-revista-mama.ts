import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco } from '../_piezas';

/** Código de barras: anchos de barra y espacio, uno tras otro. */
const BARRAS = [0.5, 0.4, 0.3, 0.3, 0.8, 0.4, 0.3, 0.5, 0.5, 0.3, 0.9, 0.4, 0.3, 0.3, 0.5, 0.5, 0.8, 0.3, 0.3, 0.4, 0.5];
let bx = -BARRAS.reduce((a, b) => a + b, 0) / 2;
const CODIGO = BARRAS.map((w, i) => { const x0 = bx; bx += w; return i % 2 ? '' : `M${x0.toFixed(2)}-2L${bx.toFixed(2)}-2L${bx.toFixed(2)} 2L${x0.toFixed(2)} 2Z`; }).join('');

export default {
  order: 35,
  id: 'amor-foto-revista-mama', name: 'Portada de revista', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s) => {
    const { round } = dims(s);
    const L = round ? -9.4 : -12.5, B = round ? 13.5 : 14.5;
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#e9dfd2' }),
      layers: [
        hueco('rect', 72, 0, 0, { h: 72, filter: { contrast: 6 } }),
        shape('rect', 72, { name: 'Franja de arriba', h: round ? 14 : 14.5, y: round ? -29 : -29.5, fill: '#c2183c' }),
        text('EDICIÓN ESPECIAL', { name: 'Edición', font: 'Bebas Neue', size: round ? 3 : 3.6, spacing: 0.6, color: '#ffffff', y: round ? -23.8 : -25 }),
        text('MAMÁ', { name: 'Revista', font: 'Abril Fatface', size: round ? 12.6 : 16.8, color: '#c2183c', outline: 0.7, outlineColor: '#ffffff', y: round ? -14.2 : -13.8 }),
        shape('rect', 25, { name: 'Caja 1', h: 5.2, x: L, y: B - 6, fill: '#ffd23f' }),
        text('EXCLUSIVA', { name: 'Titular 1', font: 'Archivo Black', size: 3.4, color: '#2a1015', x: L, y: B - 5.9 }),
        shape('rect', 27, { name: 'Caja 2', h: 9, x: L + 1, y: B + 1.1, fill: '#ffffff' }),
        text('La mujer que\ntodo lo encuentra', { name: 'Titular 2', font: 'DM Serif Display', size: 3.6, color: '#2a1015', x: L + 1, y: B + 1.1, maxW: 25 }),
        shape('estallido', 14.5, { name: 'Sello', x: round ? 18.5 : 19.5, y: round ? 2 : 2.5, points: 18, inner: 0.86, fill: '#c2183c' }),
        text('N.º 1\nen casa', { name: 'Puesto', font: 'Archivo Black', size: 2.9, color: '#ffffff', x: round ? 18.5 : 19.5, y: round ? 2 : 2.5, rot: 8 }),
        shape('rect', 11.6, { name: 'Papel del código', h: 6, x: round ? 13.6 : 20, y: round ? 18.2 : 22, fill: '#ffffff' }),
        drawing(CODIGO, [9.8, 4], { name: 'Código de barras', x: round ? 13.6 : 20, y: round ? 18.2 : 22, fill: '#2a1015' }),
      ],
    });
  },
} satisfies Template;
