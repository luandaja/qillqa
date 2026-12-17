import { caja, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// el letrero de la combi, con los paraderos del 24. Cada línea se cambia por la de cada familia
const R = '#c3242f', f = { font: 'Anton', color: '#f8f8f6', maxW: 68 };
export default { order: 54, id: 'nav-lima-tomatodo-ruta', name: 'La ruta del 24', style: 'Tipográfico', occasion: 'Navidad', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: justas([
    pon('Franja', R, [caja(-38, -55, 76, 23), caja(-38, -9.5, 76, 19), caja(-38, 33, 76, 22)]),
    text('MESA REDONDA', { ...f, name: 'Paradero 1', size: 14.4, y: -42.6 }), text('ABANCAY', { ...f, name: 'Paradero 2', size: 17, y: -20 }),
    text('DONDE LA TÍA', { ...f, name: 'Paradero 3', size: 13.6, y: 1.2 }), text('LA OTRA TÍA', { ...f, name: 'Paradero 4', size: 15, y: 22.4 }),
    text('CASA, 11:59', { ...f, name: 'Último paradero', size: 16, y: 45 }),
  ]) }) };
