import { cada, caja, curva, n, pincelada, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// la gorra hace de birrete: la borla cae desde la última letra hacia la visera
const B = '#f8f8f6', A = '#e0b23c';
export default { order: 20, id: 'fiesta-gorro-egresada-2', name: 'Egresada (borla)', style: 'Varsity', occasion: 'Graduación', product: 'gorro', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({ layers: justas([ pon('Cordón', A, pincelada([[38.4, -14, 1.5], [40.2, -20.6, 1.5], [45, -20.8, 1.5], [46.6, -15.4, 1.5], [45.8, -7, 1.5], [45, 2, 1.5]])),
    pon('Borla', A, [curva([[42.9, 1.4, 1], [47.1, 1.4, 1], [47.6, 5.2, 1], [42.4, 5.2, 1]]), ...cada(5, (i) => { const u = i - 2; return curva([[45 + u * 1.04 - 0.4, 6.6, 1], [45 + u * 1.04 + 0.4, 6.6, 1], [45 + u * 1.42 + 0.68, 15], [45 + u * 1.5 + 0.62, 24.6 - Math.abs(u) * 0.5, 1], [45 + u * 1.5 - 0.62, 25 - Math.abs(u) * 0.5, 1], [45 + u * 1.42 - 0.68, 15]]); })]), text('egresada', { name: 'Título', font: 'Alfa Slab One', size: 19.4, color: B, x: 43.3, align: 'right', y: -11, maxW: 93 }) ]) }) };
