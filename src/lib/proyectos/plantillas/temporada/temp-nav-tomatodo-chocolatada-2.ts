import { justas } from '../_taller/_justa';
import { caja, pon, text } from '../_taller/_b';
// el vaso se vuelve jarro enlozado: los dos filetes azules y el nombre pintado a pincel
const A = '#2763b3', R = '#c3242f';
export default { order: 4, id: 'temp-nav-tomatodo-chocolatada-2', name: 'Jarro enlozado', style: 'Retro', occasion: 'Navidad', product: 'tomatodo', zone: 'frente', base: '#f3efe6',
  make: () => ({ layers: justas([
    pon('Filetes', A, [caja(-38, -55, 76, 9), caja(-38, -43, 76, 1.8), caja(-38, 46, 76, 9), caja(-38, 41.2, 76, 1.8)]),
    text('no es café,', { name: 'Frase', font: 'Shrikhand', size: 11.6, color: A, y: -23, rot: -5, maxW: 70 }), text('es chocolate', { name: 'Frase, segunda línea', font: 'Shrikhand', size: 11.6, color: A, y: -8.6, rot: -5, maxW: 74 }),
    text('Allison', { name: 'Nombre', font: 'Shrikhand', size: 22, color: R, y: 17, rot: -5, maxW: 68 }),
  ]) }) };
