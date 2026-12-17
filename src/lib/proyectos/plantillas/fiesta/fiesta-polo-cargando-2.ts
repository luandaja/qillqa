import { cada, caja, n, ov, pon, redonda, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
const N = '#24272b', A = '#f0b014';
export default { order: 12, id: 'fiesta-polo-cargando-2', name: 'Obra en curso', style: 'Gráfico', occasion: 'Baby shower', product: 'polo', zone: 'frente', base: '#f4f2ec', tech: 'impreso',
  make: () => ({ layers: justas([ pon('Estacas', N, ['M-84 92H-70V138L-77 148L-84 138Z', 'M70 92H84V138L77 148L70 138Z']),
    pon('Letrero', A, redonda(-125, -90, 250, 180, 7) + [[-114, -79], [114, -79], [-114, 79], [114, 79]].map(([x, y]) => ov(x, y, 3.4)).join(''), { holes: true }),
    pon('Franjas', N, cada(10, (i) => { const x = -110 + i * 23; return `M${n(x)} 82L${n(x + 11)} 60H${n(x + 23)}L${n(x + 12)} 82Z`; }).slice(0, 9)),
    text('OBRA', { name: 'Frase 1', font: 'Anton', size: 62, color: N, x: 0, y: -47, maxW: 200 }), text('EN CURSO', { name: 'Frase 2', font: 'Anton', size: 54, color: N, x: 0, y: 6, maxW: 222 }), text('entrega: junio 2027', { name: 'Entrega', font: 'Space Grotesk Variable', weight: 700, size: 21, color: N, x: 0, y: 43, maxW: 218 }) ]) }) };
