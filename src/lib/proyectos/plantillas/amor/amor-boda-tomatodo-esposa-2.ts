import { text } from '../_taller/_b';
// entrada de diccionario
const S = { font: 'Space Grotesk Variable', weight: 500, size: 9.8, color: '#161616' };
export default { order: 17, id: 'amor-boda-tomatodo-esposa-2', name: 'Esposa, definición', style: 'Tipográfico', occasion: 'Boda', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({ layers: [
    text('esposa', { x: -31.6, align: 'left', name: 'Palabra', font: 'DM Serif Display', size: 20.8, color: '#c3242f', y: -24, maxW: 69 }),
    text('f. La que', { x: -31, align: 'left', ...S, name: 'Definición 1', y: 0, maxW: 69 }), text('tenía razón,', { x: -31, align: 'left', ...S, name: 'Definición 2', y: 12.6, maxW: 69 }), text('desde 2027.', { x: -31, align: 'left', ...S, name: 'Definición 3', y: 25.2, maxW: 69 }),
  ] }) };
