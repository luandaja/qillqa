import { cada, caja, pincelada, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// el vaso como probeta: hasta dónde llega el agua de cada una
const B = '#f8f8f6', R = '#ef8fb1', ola = (x0: number, x1: number, y: number, w: number) => { const k = Math.round((x1 - x0) / 5); return pincelada(cada(k + 1, (i) => [x0 + (x1 - x0) * i / k, y + (i % 2 ? -1.3 : 1.3), w] as const)); };
export default { order: 14, id: 'fiesta-tomatodo-hidratando-2', name: 'Hidratando por dos (yo, tú)', style: 'Gráfico', occasion: 'Baby shower', product: 'tomatodo', zone: 'frente', base: '#2a2c30',
  make: () => ({ layers: justas([ pon('Regla', B, [caja(-36, -50, 1.6, 81), ...cada(15, (i) => caja(-36, -50 + i * 5.667, i % 9 ? 4.4 : 8.6, 1.6))]),
    pon('Nivel grande', B, ola(-23, 37, -49.2, 2.4)), text('yo', { name: 'Nombre 1', font: 'Fredoka Variable', weight: 700, size: 46, color: B, x: -21.1, align: 'left', y: -29, maxW: 58 }),
    pon('Nivel chico', R, ola(-23, 7, 1.8, 2.4)), text('tú', { name: 'Nombre 2', font: 'Fredoka Variable', weight: 700, size: 27, color: R, x: -22.5, align: 'left', y: 18.4, maxW: 28 }),
    text('hidratando por dos', { name: 'Frase', font: 'Fredoka Variable', weight: 700, size: 8.5, color: B, x: 0, y: 45, maxW: 76 }) ]) }) };
