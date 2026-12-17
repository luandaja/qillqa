import { letra } from '../../../botones/templates/kit';
import { azar, boton, cada, linea } from '../_taller/_b';
import { cruces, HILO_HONDO, HILO_ROJO } from '../_taller/_boda-puntocruz';
// pañuelo de ajuar: lino crudo, las iniciales casi de borde a borde y la fecha debajo, en el mismo punto
let r = azar(8);
const orilla = (y: number) => cada(27, (i) => cruces(i % 2 ? ['#..', '.#.', '..#'] : ['..#', '.#.', '#..'], -40.5 * 0.96 + i * 3 * 0.96, y, 0.96, 0.12));
const filas = [...orilla(-20.6), ...orilla(22.6)];
export default { order: 12, id: 'amor-boda-boton-monograma-2', name: 'Monograma de ajuar', style: 'Bordado', occasion: 'Boda',
  make: (s: any) => (r = azar(8), boton(s, '#e6dac1', () => [
    linea('Trama del lino', '#d8c9aa', 0.26, cada(60, (i) => `M-36 ${(-35 + i * 1.19 + r(-0.12, 0.12)).toFixed(2)}h72`)), linea('Urdimbre del lino', '#f1e8d4', 0.22, cada(60, (i) => `M${(-35 + i * 1.19 + r(-0.12, 0.12)).toFixed(2)} -36v72`)),
    linea('Nudos del lino', '#c9b78f', 0.4, cada(26, () => `M${r(-30, 30).toFixed(1)} ${r(-30, 30).toFixed(1)}h${r(1.4, 4).toFixed(1)}`)),
    linea('Orilla', HILO_ROJO, 0.42, filas.flat()),
    ...letra('cruz-iniciales', 'E + Y', { rotulo: 'Iniciales', caja: [43, 24], paso: 1.16, y: -2.6 }, [
      ['abajo', { name: 'Iniciales, puntada de abajo', stroke: 0.5, strokeColor: HILO_HONDO }], ['encima', { name: 'Iniciales, puntada de encima', stroke: 0.5, strokeColor: HILO_ROJO }]]),
    ...letra('cruz-renglon', '12.06.2027', { rotulo: 'Fecha', caja: [52, 11], paso: 0.78, y: 17.95, aire: 0.1 }, [['todo', { name: 'Fecha', stroke: 0.34, strokeColor: HILO_ROJO }]]),
  ])) };
