import { curva, linea, pincelada, pon, redonda, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// el calzón amarillo, tendido; el elástico y la costura se calan, así la tela del polo hace el resto
const A = '#f5c62c', B = '#f8f8f6', k = 1.75, y = 2, s = (v: number) => v * k, q = (p: Nodo[]) => curva(p.map(([a, b, e]): Nodo => e ? [s(a), s(b) + y, 1] : [s(a), s(b) + y]));
const costura = (e: 1 | -1) => pincelada(([[19.1, 2.5], [14.2, 3.3], [9.2, 5.4], [5.2, 9.2], [3, 12.8], [2, 15.9]] as const).map(([a, b]) => [s(a * e), s(b) + y, 1.5] as const));
export default { order: 16, id: 'temp-an-polo-calzon-2', name: 'Calzón tendido', style: 'Gráfico', occasion: 'Año Nuevo', product: 'polo', tech: 'impreso', zone: 'pecho', base: '#24272b',
  make: () => ({ layers: justas([
    linea('Cordel', B, 1.3, `M-44 ${y - s(9)}Q0 ${y - s(6.6)} 44 ${y - s(9)}`),
    pon('Calzón', A, [q([[-19.6, -7, 1], [-10, -5.8], [0, -5.5], [10, -5.8], [19.6, -7, 1], [20.4, -1], [20.2, 4.6, 1], [12.6, 6.6], [6.6, 11], [4, 16.4, 1], [0, 17.2], [-4, 16.4, 1], [-6.6, 11], [-12.6, 6.6], [-20.2, 4.6, 1], [-20.4, -1]]),
      q([[-19, -3, 1], [-10, -2.1], [0, -1.8], [10, -2.1], [19, -3, 1], [19, -2, 1], [10, -1.1], [0, -0.8], [-10, -1.1], [-19, -2, 1]]), costura(1), costura(-1)], { holes: true }),
    pon('Gancho', B, [-15.5, 15.5].flatMap((x) => [redonda(s(x - 1.5), y - s(12.4), s(1.25), s(9), s(0.5)), redonda(s(x + 0.25), y - s(12.4), s(1.25), s(9), s(0.5)), redonda(s(x - 1.4), y - s(8.8), s(2.8), s(1), s(0.3))])),
  ]) }) };
