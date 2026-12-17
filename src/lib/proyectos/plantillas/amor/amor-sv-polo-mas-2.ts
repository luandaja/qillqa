import { text } from '../_taller/_b';
// la discusión de siempre, cada vez más fuerte: rojo habla desde la izquierda, rosado contesta desde la derecha
const F = { font: 'Fraunces Variable', weight: 900 }, R = '#c3242f', P = '#ef8fb1';
export default { order: 5, id: 'amor-sv-polo-mas-2', name: 'Te quiero más, la discusión', style: 'Tipográfico', occasion: 'San Valentín', product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: [
    text('te quiero', { x: -124, align: 'left', ...F, name: 'Frase 1', size: 27, color: R, y: -128, maxW: 125 }),
    text('yo más', { x: 124, align: 'right', ...F, name: 'Frase 2', size: 38, color: P, y: -93, maxW: 137 }),
    text('no, yo más', { x: -124, align: 'left', ...F, name: 'Frase 3', size: 38, color: R, y: -49, maxW: 207 }),
    text('no, yo más', { x: 124, align: 'right', ...F, name: 'Frase 4', size: 45.6, color: P, y: 2, maxW: 248 }),
    text('yo más', { x: -124, align: 'left', ...F, name: 'Frase 5', size: 69.4, color: R, y: 68, maxW: 248 }),
  ] }) };
