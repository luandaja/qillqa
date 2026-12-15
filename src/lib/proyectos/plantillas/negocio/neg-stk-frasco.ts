import { drawing, shape, text, type AreaTemplate } from '../../../botones/templates/kit';
import { n } from '../_trazos';

/** Cartela de botica: esquinas mordidas hacia adentro. */
const cartela = (w: number, h: number, r: number) => {
  const x = w / 2, y = h / 2, a = (dx: number, dy: number) => `a${r} ${r} 0 0 0 ${n(dx)} ${n(dy)}`;
  return `M${n(-x + r)} ${n(-y)}H${n(x - r)}${a(r, r)}V${n(y - r)}${a(-r, r)}H${n(-x + r)}${a(-r, -r)}V${n(-y + r)}${a(r, -r)}Z`;
};
export default {
  order: 2,
  id: 'neg-stk-frasco', name: 'Etiqueta de frasco', style: 'Retro', occasion: 'Tu negocio',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1,
  make: () => ({
    layers: [
      drawing(cartela(57, 42, 5), [57, 42], { name: 'Papel', fill: '#5a1f3d' }),
      drawing(cartela(53.4, 38.4, 4.4), [53.4, 38.4], { name: 'Filete', filled: false, stroke: 0.6, strokeColor: '#f3e3c3' }),
      text('mermelada de', { name: 'Tipo', font: 'Instrument Serif', size: 6, color: '#f3e3c3', y: -11.4, maxW: 34 }),
      text('SAUCO', { name: 'Sabor', font: 'Abril Fatface', size: 15, spacing: 0.4, color: '#ffffff', y: -1.2, maxW: 46 }),
      shape('rect', 40, { name: 'Línea', h: 0.4, y: 7.2, fill: '#f3e3c3' }),
      text('250 g', { name: 'Peso', font: 'Space Grotesk Variable', weight: 700, size: 3.8, color: '#f3e3c3', x: -14.4, y: 11.6, maxW: 16 }),
      text('hecha en marzo', { name: 'Fecha', font: 'Space Grotesk Variable', weight: 700, size: 3.2, color: '#f3e3c3', x: 7.8, y: 11.6, maxW: 27 }),
    ],
  }),
} satisfies AreaTemplate;
