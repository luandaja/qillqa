import { text } from '../_taller/_b';
// el hueco de la placa empieza a la derecha: todo termina 70 mm antes
const F = { font: 'DM Serif Display', color: '#161616' };
export default { order: 36, id: 'amor-auto-maletera-novios-2', name: 'Recién casados, con fecha', style: 'Tipográfico', occasion: 'Boda', product: 'auto', zone: 'maletera', base: '#e9eaec',
  make: () => ({ layers: [
    text('recién', { x: -128, align: 'left', ...F, name: 'Frase 1', size: 31, y: -14, maxW: 88 }), text('casados', { x: -128, align: 'left', ...F, name: 'Frase 2', size: 31, y: 19, maxW: 112 }),
    text('12.06', { x: -7, align: 'left', ...F, name: 'Día y mes', size: 29, y: -13.5, maxW: 70 }), text('2027', { x: -7, align: 'left', ...F, name: 'Año', size: 29, y: 19.5, maxW: 70 }),
  ] }) };
