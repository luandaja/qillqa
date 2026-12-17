// El cuy al horno para cortar en vinil, a dos tintas: el cuy entero, abierto boca abajo y a lo largo del vaso, con la cabeza
// arriba y las cuatro patas estiradas, en marrón; calados, los ojos, la luz del lomo y las rajitas de la piel reventada del
// horno. Alrededor, en naranja, la fuente ovalada y las papas nativas; en marrón, las ramas de
// huacatay.
import { azar, cada, curva, pincelada, pon, type Nodo } from '../_taller/_b';
import { CUERPO, OREJA, PLATO, en, hojaEn, pt, trazoEn, type Lugar } from './_cuy-al-horno';
import { tomatodoPlato } from './_plato';

const M = '#6b4a32', NA = '#ea7b2e';
/** El cuy, cabeza arriba: el largo del cuerpo va de y = -28 a 24. */
const L: Lugar = [0, -1.6, 1.58, -90];
/** La piel reventada del horno: rajitas caladas sueltas en el lomo, cada una con su giro, lejos del borde y entre sí. */
const rajas = () => {
  const r = azar(9), puestas: [number, number, number][] = [];
  for (let i = 0; i < 400 && puestas.length < 11; i++) {
    const u = r(-10.6, 6.4), v = r(-4, 4), g = r(-0.7, 0.7);
    if ((u / 12) ** 2 + (v / 5.4) ** 2 > 0.72 || puestas.some(([a, b]) => Math.hypot(a - u, (b - v) * 1.4) < 3.2)) continue;
    puestas.push([u, v, g]);
  }
  return puestas.map(([u, v, g]) => trazoEn([[u - Math.cos(g) * 0.8, v - Math.sin(g) * 0.5, 0.3], [u, v, 0.56], [u + Math.cos(g) * 0.8, v + Math.sin(g) * 0.5, 0.3]], L));
};
/** Las orejas, chiquitas y pegadas a la cabeza. */
const oreja = (s: 1 | -1) => en(OREJA.map(([u, v]): Nodo => [9.4 + (u - 9.4) * 0.62, s * (4.3 + (-v - 4.3) * 0.6)]), L);
/** Papa nativa: la papa entera y, calada, la media luna del lado de la sombra. */
const papa = (l: Lugar) => en(cada(9, (j): Nodo => { const a = (j / 9) * Math.PI * 2, q = [1, 0.94, 1.04, 0.97, 1, 0.92, 1.05, 0.96, 1.02][j]; return [Math.cos(a) * 3.2 * q, Math.sin(a) * 2.4 * q]; }), l)
  + trazoEn([[-2, 0.9, 0.3], [-0.4, 1.4, 0.62], [1.4, 1.2, 0.6], [2.3, 0.5, 0.3]], l);
/** Ramita de huacatay: el tallo y sus hojitas angostas, de a pares. */
const ramita = (l: Lugar) => [
  trazoEn([[0, 0, 0.9], [2.6, -0.4, 0.8], [5.2, 0, 0.5]], l),
  ...[1, 2.3, 3.6].flatMap((u, i) => [1, -1].map((s) => hojaEn([u, -0.2], [u + 1.3, s * 1.8 - 0.2 - i * 0.1], 0.46, l, 0, 0.5))),
  hojaEn([4.8, 0], [6.8, -0.3], 0.5, l),
];

export default tomatodoPlato(PLATO, {
  order: 82, base: '#f3efe6', tinta: M, frase: 'Hoy toca cuy', firma: 'Tipón · Cusco',
  dibujo: () => [
    pon('Fuente', NA, [curva(cada(44, (i): Nodo => { const a = (i / 44) * Math.PI * 2; return [Math.cos(a) * 33.4, 3 + Math.sin(a) * 34.6]; })), curva(cada(44, (i): Nodo => { const a = (i / 44) * Math.PI * 2; return [Math.cos(a) * 32, 3 + Math.sin(a) * 33.2]; })),
      curva(cada(44, (i): Nodo => { const a = (i / 44) * Math.PI * 2; return [Math.cos(a) * 31, 3 + Math.sin(a) * 32.2]; })), curva(cada(44, (i): Nodo => { const a = (i / 44) * Math.PI * 2; return [Math.cos(a) * 30, 3 + Math.sin(a) * 31.2]; }))], { holes: true }),
    pon('Huacatay', M, [...ramita([-25.6, 14.6, 1.6, -70]), ...ramita([23.4, 21.4, 1.5, -116]), ...ramita([-21.8, -14, 1.5, -112])]),
    pon('Papas nativas', NA, [papa([-23.2, -0.4, 1.3, 96]), papa([22.6, 3, 1.25, 70]), papa([14.8, -20.2, 1.2, -24]), papa([8.6, 30.2, 1.3, 14]), papa([-9.6, 30.4, 1.2, -24])], { holes: true }),
    // patas, dedos y orejas van aparte del cuerpo: se juntan con él sin calarlo
    pon('Cuy, patas', M, [...[1, -1].flatMap((s) => [trazoEn([[3.6, 5.2 * s, 2.9], [5.6, 8 * s, 2.3], [7.2, 10 * s, 1.8]], L), trazoEn([[-8.2, 5.2 * s, 3.8], [-10.4, 8 * s, 2.9], [-12.2, 10 * s, 2.2]], L)]),
      ...[1, -1].flatMap((s) => [...[-55, -18, 18, 55].map((d) => { const a = Math.atan2(0.8 * s, 0.5) + ((d * Math.PI) / 180) * s; return hojaEn([7.2, 10.4 * s], [7.2 + Math.cos(a) * 1.9, 10.4 * s + Math.sin(a) * 1.9], 0.5, L); }),
        ...[-38, 0, 38].map((d) => { const a = Math.atan2(0.7 * s, -0.6) + ((d * Math.PI) / 180) * s; return hojaEn([-12.4, 10.6 * s], [-12.4 + Math.cos(a) * 2, 10.6 * s + Math.sin(a) * 2], 0.55, L); })]),
      oreja(1), oreja(-1)]),
    // calados: los ojos, la luz del lomo de los dos lados (le da el cuerpo redondo), las rajitas de la piel y las narices
    pon('Cuy', M, [en(CUERPO, L), ...rajas(),
      hojaEn([12.3, -2.9], [14.1, -2.3], 0.62, L, 0, 0.5), hojaEn([12.3, 2.9], [14.1, 2.3], 0.62, L, 0, 0.5),
      ...[1, -1].map((s) => trazoEn([[-12, 3.6 * s, 0.3], [-9.4, 5.6 * s, 0.6], [-4, 6.5 * s, 0.68], [2, 6.2 * s, 0.6], [6.6, 5 * s, 0.3]], L)),
      pincelada([[...pt(15.2, -0.6, L), 0.8], [...pt(15.8, -0.25, L), 0.8]]), pincelada([[...pt(15.2, 0.6, L), 0.8], [...pt(15.8, 0.25, L), 0.8]])], { holes: true }),
  ],
});
