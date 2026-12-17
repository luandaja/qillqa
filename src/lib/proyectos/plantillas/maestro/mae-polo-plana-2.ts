import { caja, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const F = { font: 'Space Grotesk Variable', weight: 700 };
export default { order: 3, id: 'mae-polo-plana-2', name: 'La plana, con curso', style: 'Tipográfico', occasion: 'Día del Maestro', product: 'polo', zone: 'pecho', base: '#1f3b6e',
  make: () => ({ layers: justas([ pon('Filete', '#f3d23b', caja(-43, -25, 22, 2.2)), text('Marcela', { name: 'Nombre', ...F, size: 18.6, color: '#f8f8f6', x: -43, align: 'left', y: -9.4, maxW: 86 }), text('Matemática', { name: 'Curso', ...F, size: 12, color: '#f3d23b', x: -43, align: 'left', y: 8, maxW: 86 }), text('I. E. San Martín', { name: 'Colegio', ...F, size: 10, color: '#f8f8f6', x: -43, align: 'left', y: 22.4, maxW: 86 }) ]) }) };
