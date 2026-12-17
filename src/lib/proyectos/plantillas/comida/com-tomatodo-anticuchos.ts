// Los anticuchos para cortar en vinil, a dos tintas: tres palitos de caña abiertos en abanico, como se agarran en la carretilla,
// con sus trozos de corazón en rojo, cada uno con las marcas de la parrilla caladas; entre trozo y trozo asoma el palito. Abajo, a
// los lados, la papa dorada con lo tostado calado y la rueda de choclo. Palitos, papa, choclo y letras van en amarillo.
import { azar, cada, curva, hoja, pincelada, pon, type Nodo, type Pt } from '../_taller/_b';
import { mazorca, tomatodoPlato } from './_plato';
import { PLATO } from './_anticuchos';

const ROJO = '#c3242f', AM = '#f3d23b';
/** Los palitos salen de un mismo punto, abajo y fuera del vaso: `g` es cuánto se abre cada uno. */
const EJE = { x: 0, y: 58 }, PALITOS = [{ g: -15, de: 24, a: 81 }, { g: 0, de: 22, a: 90 }, { g: 15, de: 24, a: 81 }];
/** Un punto a `d` mm del eje, sobre el palito `g`; `v` lo corre de costado. */
const en = (g: number, d: number, v = 0): Pt => { const a = (g * Math.PI) / 180; return [EJE.x + Math.sin(a) * d + Math.cos(a) * v, EJE.y - Math.cos(a) * d + Math.sin(a) * v]; };
/** Trozo de corazón: un taco de esquinas gastadas, nunca dos iguales; calado, el surco de las dos rejillas. */
const trozo = (r: () => number, g: number, d: number) => {
  const w = 9 + r() * 0.8, h = 7.2 + r() * 0.8, giro = g + (r() - 0.5) * 16, a = (giro * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), [x, y] = en(g, d, (r() - 0.5) * 0.6);
  const at = (u: number, v: number): Pt => [x + u * c - v * s, y + u * s + v * c];
  const borde = cada(12, (i): Nodo => { const t = (i / 12) * Math.PI * 2 + 0.3, X = Math.cos(t), Y = Math.sin(t), k = 0.86 + r() * 0.2; return [...at((w / 2) * Math.sign(X) * Math.abs(X) ** 0.6 * k, (h / 2) * Math.sign(Y) * Math.abs(Y) ** 0.6 * k)]; });
  const marcas = [-2.3, 0.2, 2.6].map((u, i) => hoja(at(u - 1.2, -h / 2 + 1.4 + (i % 2) * 0.4), at(u + 1.2, h / 2 - 1.4), 1.1));
  return curva(borde) + marcas.join('');
};
/** Papa sancochada y dorada en la brasa: la papa entera y, calado, lo tostado y los ojos. */
const papa = (x: number, y: number, g: number) => {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), at = (u: number, v: number): Pt => [x + u * c - v * s, y + u * s + v * c];
  // lo dorado de la brasa: las dos marcas de la rejilla, caladas como en el corazón
  return curva(([[-6.4, -0.6], [-5, -4], [-0.6, -4.8], [4.4, -4], [6.6, -0.2], [5, 3.8], [0.4, 4.8], [-4.6, 3.8]] as const).map(([u, v]): Nodo => at(u, v)))
    + [-1.6, 1.8].map((u) => pincelada([[...at(u - 1.4, -2.9), 0.5], [...at(u, 0), 1.1], [...at(u + 1.4, 2.9), 0.5]])).join('');
};

export default tomatodoPlato(PLATO, {
  order: 39, base: '#2a2c30', tinta: AM, frase: 'Uno más y me voy', firma: 'Ximena',
  dibujo: () => {
    const r = azar(44);
    return [
      // el palito de caña: parejo y romo en el mango, afilado en la punta
      // solo se ve entre trozo y trozo: debajo del corazón no va, así lo calado de la rejilla no deja ver el palito
      pon('Palitos de caña', AM, PALITOS.flatMap(({ g, de, a }) => {
        const tramo = (d0: number, d1: number, w0: number, w1: number) => pincelada(cada(5, (i) => [...en(g, d0 + ((d1 - d0) * i) / 4), w0 + ((w1 - w0) * i) / 4] as const));
        return [tramo(de, a - 10 - 3 * 9.2 - 3, 1.8, 1.7), ...cada(3, (i) => tramo(a - 10 - (i + 1) * 9.2 + 3, a - 10 - i * 9.2 - 3, 1.7, 1.6)), pincelada([[...en(g, a - 10 + 3), 1.6], [...en(g, a - 2), 1.4], [...en(g, a + 0.6), 0.9], [...en(g, a + 2.6), 0.2]])];
      })),
      pon('Papa dorada', AM, [papa(-20.4, 25.6, -16)], { holes: true }),
      pon('Choclo', AM, mazorca(21, 25, 70, 7.6, 5.4)),
      pon('Corazón', ROJO, PALITOS.flatMap(({ g, a }) => cada(4, (i) => trozo(r, g, a - 10 - i * 9.2))), { holes: true }),
    ];
  },
});
