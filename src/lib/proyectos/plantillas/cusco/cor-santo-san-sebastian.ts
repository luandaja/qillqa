// San Sebastián, de su distrito: atado a un árbol, con las flechas del martirio (dos de oro y dos de plata en la talla original).
// Al árbol le ponen ramas frescas de tuano y en la copa van loros, como ya lo pintó la serie del siglo XVII (Millones 2000;
// Bernales 1981; Congreso). Su anda es la más grande: no pasa por el Arco de Santa Ana.
import { cur, rot, vara } from './_atributos';
import { P, aureola, cara, curva, gota, hoja, mano, n, pincelada, punto, santo, type Lienzo, type Nodo, type Pt } from './_corpus';

const VERDES = ['#3f8a4a', '#2c6b3c', '#5fa55a'];
/** Una rama de tuano: hoja compuesta, con sus foliolos en pares. */
const tuano = (l: Lienzo, a: Pt, g: number, largo: number, i: number) => {
  const e = rot(a[0], a[1], g), d: string[] = [];
  for (let k = 1; k <= 6; k++) { const u = (k / 6.4) * largo, w = 1.6 * (1 - k / 9); for (const s of [1, -1]) d.push(hoja(e(u, 0), e(u + w * 0.5, s * w * 1.25), 0.5, 0, 0.45)); }
  d.push(hoja(e(largo, 0), e(largo + 1.5, 0), 0.5));
  l.pinta(`Tuano ${(i % 3) + 1}`, VERDES[i % 3], ...d);
  l.raya('Tuano, nervios', '#1f4d2c', 0.16, `M${e(0, 0).map(n).join(' ')}L${e(largo, 0).map(n).join(' ')}`);
};
/** Loro posado, de perfil: verde con la cabeza roja (en 1999 fue uno de cabeza roja) o amarillo. */
const loro = (l: Lienzo, x: number, y: number, s: 1 | -1, cabeza: string) => {
  const e = rot(x, y, 0), m = (u: number, v: number) => e(s * u, v);
  l.pinta('Loros', '#36a34a', cur(m, [[-0.3, -1.6], [0.9, -1.2], [1.1, 0.4], [0.4, 1.6], [-0.6, 3.6, 1], [-0.8, 1.4], [-1, -0.4]]));
  l.pinta('Loros, alas', '#1f6fb3', cur(m, [[-0.4, -0.4], [0.5, 0.1], [0, 1.8], [-0.7, 2.6, 1], [-0.8, 0.6]]));
  l.pinta(`Loros, cabeza ${cabeza}`, cabeza, punto(...m(0.15, -1.9), 0.95));
  l.pinta('Loros, pico', P.blanco, cur(m, [[0.9, -2.2], [1.6, -1.9], [1.2, -1.1, 1], [0.9, -1.5]]));
  l.pinta('Loros, ojo', P.rasgo, punto(...m(0.35, -2.05), 0.16));
};
/** Flecha clavada: el asta y las plumas que asoman. */
const flecha = (l: Lienzo, metal: 'oro' | 'plata', a: Pt, g: number) => {
  const e = rot(a[0], a[1], g), c = metal === 'oro' ? P.oro : P.plata;
  l.pinta(`Flechas de ${metal}`, c, vara(...e(0, 0), ...e(3.4, 0), 0.26));
  l.pinta('Flechas, plumas', P.blanco, cur(e, [[2.4, 0, 1], [3.8, -0.8, 1], [3.5, 0, 1], [3.8, 0.8, 1]]));
};

export default santo({
  id: 'san-sebastian', nombre: 'San Sebastián', orden: 4, sale: 'Parroquia de San Sebastián', fondo: 3,
  anda: { ancho: 10.6 },
  dibujo: (l) => {
    // el árbol: tronco detrás del santo y una copa de ramas de tuano
    l.pinta('Árbol', P.pardo, curva([[-1.6, 5.8, 1], [1.8, 5.8, 1], [1.4, -6], [1.6, -12.6], [4.6, -16.4], [3.8, -17], [0.6, -14.4], [-1.6, -17.4], [-2.6, -16.8], [-1.2, -12.8], [-1.2, -6]]));
    const brotes: [Pt, number, number][] = [[[-2, -16.8], 200, 6.4], [[-2, -17], 240, 5.6], [[0, -15.6], 265, 5], [[3.8, -16.6], 300, 5.8], [[4.2, -16.6], 335, 6.6], [[2.4, -15.4], 20, 5.2], [[-1.6, -16], 160, 5.8], [[0.4, -15], 285, 6.2], [[-1, -15.4], 215, 7], [[3, -16], 350, 4.8]];
    brotes.forEach(([a, g, largo], i) => tuano(l, a, g, largo, i));
    loro(l, -10.2, -15.4, 1, P.carmin); loro(l, 7.4, -20.6, -1, '#f2c12e');
    // el santo, atado: el brazo derecho arriba, sujeto a la rama; el izquierdo, atrás
    aureola(l, 0, -11.2, 3.2);
    const C = (pts: readonly Nodo[]) => curva(pts);
    l.pinta('Cuerpo', P.carne, C([[-3, -7.8], [-1, -8.4], [1, -8.4], [3.1, -7.8], [3.4, -5.6], [2.6, -3.4], [2.2, -1.2], [-2.2, -1.2], [-2.6, -3.4], [-3.2, -5.4]]));
    // brazo derecho, en alto
    l.pinta('Cuerpo', P.carne, pincelada([[-2.6, -7.6, 1.5], [-4.4, -10.4, 1.2], [-4.6, -13.4, 1], [-3.6, -15.6, 0.85]]));
    mano(l, -3.4, -16.1, -80, 0.95, 'Mano atada');
    l.raya('Soga', P.ocre, 0.35, `M-4.4 -15.6L-2.4 -16.2M-4.2 -16.4L-2.4 -17`);
    // brazo izquierdo, hacia atrás
    l.pinta('Cuerpo', P.carne, pincelada([[2.8, -7.4, 1.4], [3.6, -5, 1.1], [2.6, -2.8, 0.9]]));
    l.pinta('Cuerpo, sombra', P.carneSombra, gota([-0.2, -6.2], [-2.4, -6.8], 0.9, 0.3), gota([0.2, -6.2], [2.4, -6.8], 0.9, -0.3), pincelada([[0, -5.4, 0.12], [0, -3.4, 0.3], [0, -1.6, 0.12]]), gota([1.9, -2.4], [2.6, -5], 0.7));
    // piernas y el paño de la cintura
    l.pinta('Cuerpo', P.carne, curva([[-2.3, 1.6], [-0.1, 1.6], [-0.4, 4], [-0.6, 5.8, 1], [-2.2, 5.8, 1], [-2.2, 3.6]]), curva([[0.3, 1.6], [2.4, 1.6], [2.3, 3.6], [2.3, 5.8, 1], [0.7, 5.8, 1], [0.5, 4]]));
    l.pinta('Paño', P.blanco, curva([[-2.6, -1.8], [0, -1.4], [2.7, -1.8], [3.2, 1.2], [2.2, 2.6], [0.4, 1.8], [-1, 2.8], [-2.9, 1.4]]));
    l.pinta('Paño, pliegues', P.blancoSombra, gota([-1.6, 2.2], [-0.6, -1], 0.7), gota([1.8, 2], [1.2, -1], 0.6));
    l.raya('Galones de oro', P.oro, 0.4, curva([[-2.6, -1.6], [0, -1.2], [2.7, -1.6]], true));
    cara(l, 0, -11.2, 'joven', 1.05);
    // las cuatro flechas
    flecha(l, 'oro', [1.2, -5.4], 165); flecha(l, 'plata', [-1.2, -3.2], 15); flecha(l, 'oro', [-1.3, 3.8], 0); flecha(l, 'plata', [1.8, -2.4], 195);
  },
});
