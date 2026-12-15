import { drawing, text, type AreaTemplate } from '../../../botones/templates/kit';
import { n } from '../_trazos';

const arco = (w: number, h: number) => `M${n(-w / 2)} ${n(h / 2)}V${n(-h / 2 + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(w / 2)} ${n(-h / 2 + w / 2)}V${n(h / 2)}Z`;
/** Rama de olivo: tallo y hojas alternas. */
const HOJAS = [-9, -5.4, -1.8, 1.8, 5.4].map((x, i) => {
  const up = i % 2 ? 1 : -1;
  return `M${n(x)} 0Q${n(x + 0.6)} ${n(up * 3.4)} ${n(x + 5)} ${n(up * 3.8)}Q${n(x + 4)} ${n(up * 0.6)} ${n(x)} 0Z`;
}).join('') + 'M-12-.25H9.6V.25H-12ZM9 0Q11 -1.6 14 0Q11 1.6 9 0Z';
export default {
  order: 3,
  id: 'bau-stk-arco', name: 'Recuerdo en arco', style: 'Minimal', occasion: 'Bautizo y comunión',
  product: 'sticker', zone: 'contorno', base: '#ffffff', edge: 1,
  make: () => ({
    layers: [
      drawing(arco(40, 57), [40, 57], { name: 'Arco', fill: '#5f6f45' }),
      drawing(arco(36.4, 53.4), [36.4, 53.4], { name: 'Filete', filled: false, stroke: 0.45, strokeColor: '#f4f0e0' }),
      drawing(HOJAS, [28, 8], { name: 'Rama', y: -15, fill: '#f4f0e0' }),
      text('recuerdo de\nmi bautizo', { name: 'Frase', font: 'Instrument Serif', size: 5, color: '#f4f0e0', y: -3.4, maxW: 31 }),
      text('Joaquín', { name: 'Nombre', font: 'DM Serif Display', size: 9.6, color: '#ffffff', y: 9.4, maxW: 32 }),
      text('14.2.2027', { name: 'Fecha', font: 'Instrument Serif', size: 4.6, color: '#f4f0e0', y: 19, maxW: 28 }),
    ],
  }),
} satisfies AreaTemplate;
