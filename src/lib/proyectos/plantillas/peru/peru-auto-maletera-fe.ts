import { text } from '../_taller/_b';
// como el emblema que viene de fábrica: un solo blanco, al ras de la izquierda
const W = '#f8f8f6';
export default { order: 33, id: 'peru-auto-maletera-fe', name: '4×2 y con fe', style: 'Tipográfico', occasion: 'Para el auto', product: 'auto', zone: 'maletera', base: '#25282d',
  make: () => ({ layers: [
    text('4×2', { name: 'Frase', font: 'Archivo Black', size: 56, spacing: -1, color: W, x: -67, y: -13, maxW: 118 }), text('y con fe', { name: 'Remate', font: 'Archivo Black', size: 29, color: W, x: -62, y: 26.5, maxW: 130 }),
  ] }) };
