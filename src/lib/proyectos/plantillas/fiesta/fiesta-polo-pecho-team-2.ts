import { caja, pincelada, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const A = '#1f2b4d', R = '#e0678f';
export default { order: 10, id: 'fiesta-polo-pecho-team-2', name: 'Voto por niña / niño', style: 'Gráfico', occasion: 'Baby shower', product: 'polo', zone: 'pecho', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: justas([ text('voto', { name: 'Frase 1', font: 'Archivo Black', size: 25, color: A, x: -43, align: 'left', y: -25, maxW: 86 }), text('por', { name: 'Frase 2', font: 'Archivo Black', size: 25, color: A, x: -43, align: 'left', y: -3.6, maxW: 86 }), text('niña', { name: 'Por quién', font: 'Archivo Black', size: 25, color: A, x: -43, align: 'left', y: 21, maxW: 60 }),
    pon('Recuadro', A, caja(19.6, 11.4, 20, 20) + caja(21.9, 13.7, 15.4, 15.4), { holes: true }), pon('Aspa', R, [pincelada([[17.6, 8, 1.4], [25, 16.4, 3.2], [32.6, 25, 3.5], [41.6, 33.6, 1.5]]), pincelada([[42.4, 6.4, 1.5], [35, 15.6, 3.3], [26.4, 26, 3.6], [18.8, 34.6, 1.6]])]) ]) }) };
