import { azar, boton, cada, linea, n, text } from '../../../proyectos/plantillas/_taller/_b';
// la tinta se acaba a media pasada: la trama crece de izquierda a derecha hasta tapar la letra
let r = azar(9);
const P = 1.75, X0 = -9;
const columna = (i: number) => { const x = X0 + i * P * 0.87; return cada(18, (j) => `M${n(x)} ${n(-16 + j * P + (i % 2 ? P / 2 : 0))}h.01`).join(''); };
export default { order: 4, id: 'chicha-ya-fue-2', name: 'Ya fue', style: 'Chicha',
  make: (s: any) => (r = azar(9), boton(s, '#ffd21f', () => [text('ya fue', { name: 'Frase', font: 'Anton', size: 25.5, color: '#ee1f7f', x: 3.8, y: -1, maxW: 63 }), ...cada(26, (i) => linea('Trama ' + (i + 1), '#ffd21f', 0.34 + (i / 25) * 1.72 + r(-0.06, 0.06), columna(i)))])) };
