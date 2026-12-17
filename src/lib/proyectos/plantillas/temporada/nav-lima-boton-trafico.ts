import { ligero } from '../lugares/_retablo';
import { boton, cada, caja, curva, ov, pon, redonda, text, type Layer, type Nodo } from '../_taller/_b';
// la noche del 24 en fila: las únicas luces de Navidad que avanzan cero
const sedan: Nodo[] = [[-6.2, 3.6, 1], [-6.4, 0.4], [-5.6, -1.4], [-4.2, -4.6], [-3, -5.4], [3, -5.4], [4.2, -4.6], [5.6, -1.4], [6.4, 0.4], [6.2, 3.6, 1]];
const combi: Nodo[] = [[-6, 3.6, 1], [-6.2, -2], [-5.7, -8.4], [-4.6, -9.8], [4.6, -9.8], [5.7, -8.4], [6.2, -2], [6, 3.6, 1]];
type Carro = [x: number, tipo: 's' | 'c' | 't'];
const fila = (y: number, k: number, tono: string, vidrio: string, luz: string, cs: Carro[], nom: string): Layer[] => {
  const m = (p: Nodo[], x: number) => ligero(curva(p.map(([a, b, e]) => (e ? [x + a * k, y + b * k, 1] : [x + a * k, y + b * k]) as Nodo)), 5), c = (x: number, a: number, b: number, w: number, h: number, q = 0.4) => redonda(x + a * k, y + b * k, w * k, h * k, +Math.min(q * k, (h * k) / 2.01).toFixed(2));
  return [
    pon(`Carros ${nom}`, tono, cs.flatMap(([x, t]) => [m(t === 'c' ? combi : sedan, x), c(x, -5.6, 3, 2.2, 1.9), c(x, 3.4, 3, 2.2, 1.9), ...(t === 't' ? [] : [])])),
    pon(`Lunas ${nom}`, vidrio, cs.map(([x, t]) => t === 'c' ? c(x, -4.6, -8.2, 9.2, 4.6, 0.8) : m([[-4.4, -1.6, 1], [-3.2, -4.4], [3.2, -4.4], [4.4, -1.6, 1]], x))),
    ...(cs.some((q) => q[1] === 't') ? [pon(`Regalo ${nom}`, '#b3202a', cs.filter((q) => q[1] === 't').map(([x]) => c(x, -3.2, -9, 6.4, 3.6, 0.2))), pon(`Regalo, cinta ${nom}`, '#f4bb2e', cs.filter((q) => q[1] === 't').flatMap(([x]) => [c(x, -0.5, -9, 1, 3.6, 0.1), ov(x - 1 * k, y - 9.5 * k, 1 * k, 0.6 * k), ov(x + 1 * k, y - 9.5 * k, 1 * k, 0.6 * k)]))] : []),
    pon(`Resplandor ${nom}`, '#ff2a1f', cs.flatMap(([x]) => [-4.9, 4.9].map((a) => ov(x + a * k, y + 0.5 * k, 2.6 * k, 2.1 * k))), { opacity: 0.24 }), pon(`Luces ${nom}`, luz, cs.flatMap(([x]) => [c(x, -6, -0.3, 2.5, 1.6, 0.7), c(x, 3.5, -0.3, 2.5, 1.6, 0.7)])),
  ];
};
export default { order: 52, id: 'nav-lima-boton-trafico', name: 'Ya estoy llegando', style: 'Ilustrado', occasion: 'Navidad',
  make: (s: any) => boton(s, '#15172e', () => [
    ...fila(-2, 0.5, '#272a4a', '#3b4069', '#e23a2c', cada(9, (i): Carro => [-29 + i * 7.2, 's']), 'del fondo'),
    ...fila(4.6, 0.78, '#31355b', '#4a5180', '#ff2a1f', cada(6, (i): Carro => [-28 + i * 11.2, i === 3 ? 'c' : i === 1 ? 't' : 's']), 'de atrás'),
    ...fila(13.4, 1.16, '#3b4069', '#5f6899', '#ff4433', cada(4, (i): Carro => [-24.6 + i * 16.4, i === 1 ? 'c' : 's']), 'del medio'),
    ...fila(25.4, 1.55, '#4a5180', '#7c86b8', '#ff4433', [[-12, 's'], [11.4, 't'], [35, 's'], [-35.4, 'c']], 'de adelante'),
    text('ya estoy', { name: 'Frase 1', font: 'Bricolage Grotesque Variable', weight: 800, size: 8.8, color: '#ffffff', y: -19.8, maxW: 38 }), text('llegando', { name: 'Frase 2', font: 'Bricolage Grotesque Variable', weight: 800, size: 8.8, color: '#ffffff', y: -10.2, maxW: 46 }),
  ] as Layer[]) };
