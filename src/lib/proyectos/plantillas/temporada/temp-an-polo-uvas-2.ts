import { cada, hoja, pincelada, pon, punto } from '../_taller/_b'; import { hora, luz, uva } from '../_taller/_uva';
import { justas } from '../_taller/_justa';
const V = '#4f7d2c', K = 19, CY = -24;
export default { order: 12, id: 'temp-an-polo-uvas-2', name: 'Doce uvas, falta una', style: 'Gráfico', occasion: 'Año Nuevo', product: 'polo', tech: 'impreso', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: justas([
    pon('Uvas', V, cada(11, (i) => { const [x, y] = hora(i + 1, 94, CY), g = (i + 1) * 30; return uva(x, y, K, g) + luz(x, y, K, g); }), { holes: true }),
    // las agujas son el raspón que sobró: falta un minuto para las doce
    pon('Agujas', V, [pincelada([[4, CY + 16, 3], [0, CY, 6], [-4, CY - 26, 5], [-2, CY - 54, 4.2], [-6, CY - 72, 6.4]]), pincelada([[0, CY, 6], [-12, CY - 18, 5.4], [-21, CY - 32, 4.8], [-31, CY - 40, 6.6]]), hoja([-3.4, CY - 30], [26, CY - 50], 13, 0, 0.42), pincelada([[-3, CY - 50, 2.6], [-14, CY - 60, 3], [-14, CY - 72, 2.6], [-7, CY - 70, 1.8]]), punto(0, CY, 6.4)]),
  ]) }) };
