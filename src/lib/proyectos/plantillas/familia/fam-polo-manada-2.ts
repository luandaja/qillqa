import { pon, text } from '../_taller/_b';
import { ligero } from '../lugares/_retablo';
import { CORREAS } from '../_taller/_mascotas-cortes';
import { justas } from '../_taller/_justa';
// por partes: cada gancho con su hueco, el nudo y las vueltas que pasan por debajo
const TROZOS = CORREAS.split(/(?=M)/).filter(Boolean), CORREA = Object.entries({ 'Gancho 1': [0, 4, 7], 'Gancho 2': [1, 5, 8], 'Gancho 3': [2, 6, 3], Nudo: [9], 'Vueltas del nudo': [10, 11, 12, 13, 14, 15] }).map(([k, q]) => [k, ligero(q.map((i) => TROZOS[i]).join(''), 5)]);
const M = '#1f2b4d', F = { font: 'Shrikhand', size: 27, color: M, y: -101, maxW: 76 };
export default { order: 16, id: 'fam-polo-manada-2', name: 'La manada (correas)', style: 'Gráfico', occasion: 'Mascotas', product: 'polo', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: justas([
    ...CORREA.map(([nombre, d]) => pon(nombre, '#ea7b2e', d, { holes: true, w: 75.4, h: 75.4, y: -4.6 })),
    text('Bruno', { ...F, name: 'Nombre 1', x: -79 }), text('Dana', { ...F, name: 'Nombre 2', x: 0 }), text('Moyo', { ...F, name: 'Nombre 3', x: 79 })]) }) };
