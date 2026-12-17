import { boton, cada, caja, pon, text } from '../../../proyectos/plantillas/_taller/_b';
const A = 7, Y = -26.6, X = -20, S = 8.1;
// la agenda de la semana: arriba ya venían más lunes
export default { order: 2, id: 'reacciones-lunes-2', name: 'Lunes otra vez (agenda)', style: 'Gráfico', occasion: 'Memes',
  make: (s: any) => boton(s, '#f1efe8', () => [pon('Renglones', '#bdbab0', cada(10, (i) => caja(-40, Y - A / 2 + i * A, 80, 0.25))),
    ...cada(7, (i) => text(i < 6 ? 'lunes' : 'lunes otra vez', { name: 'Día ' + (i + 1), font: 'Bebas Neue', size: S, spacing: 0.15, color: i < 6 ? '#98968e' : '#d92b21', x: X + (i < 6 ? (1.9 * S + 0.6) / 2 : (4.9 * S + 2) / 2), y: Y + i * A + 0.4, maxW: i < 6 ? 26 : 42.4 }))]) };
