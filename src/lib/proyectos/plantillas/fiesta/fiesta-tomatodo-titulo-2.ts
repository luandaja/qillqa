import { cada, caja, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
export default { order: 21, id: 'fiesta-tomatodo-titulo-2', name: 'Con título (escalímetro)', style: 'Tipográfico', occasion: 'Graduación', product: 'tomatodo', zone: 'nombre', base: '#f3efe6',
  make: () => ({ layers: justas([ text('Arq. Ximena', { name: 'Título y nombre', font: 'DM Serif Display', size: 22, color: '#1f2b4d', y: -3.6, maxW: 122 }),
    pon('Regla de escala', '#cfa449', [caja(-60.8, 8.6, 121.6, 1.1), ...cada(31, (i) => caja(-60.8 + i * 4.023, 8.6, 0.9, i % 10 === 0 ? 6.2 : i % 5 === 0 ? 4.8 : 3))]) ]) }) };
