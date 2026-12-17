import { text } from '../../../botones/templates/kit';
// el interior de una carta: lo que lleva lo dibuja el plumón. Los nombres son de ejemplo.
export default { order: 10, id: 'carta-dedicatoria', name: 'Dedicatoria', style: 'Tipográfico', occasion: 'Navidad', product: 'carta', zone: 'interior', size: 'r20', base: '#f4f2ec',
  make: () => ({ layers: [
    text('Querido Amaru:', { name: 'Para', font: 'plumon:hershey-script', weight: 400, size: 10, color: '#18211d', y: -38, maxW: 84 }),
    text('que esta Navidad\nnos encuentre juntos', { name: 'Mensaje', font: 'plumon:hershey-script', weight: 400, size: 8.5, color: '#18211d', y: 0, maxW: 88 }),
    text('Ximena', { name: 'De', font: 'plumon:hershey-script', weight: 400, size: 10, color: '#18211d', y: 38, maxW: 70 }),
  ] }) };
