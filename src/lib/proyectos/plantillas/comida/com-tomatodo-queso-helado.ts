// El queso helado para cortar en vinil, a dos tintas y visto de tres cuartos: dos tajadas gruesas, como salen del molde, en el
// platito. Se arma por capas: debajo, cada tajada en canela (un poco más grande); encima, sus caras en blanco con un mm entre
// cara y cara, así el filo de la tajada queda dibujado en canela. Arriba, harta canela molida
// espolvoreada, y la cucharita al lado.
import { azar, cada, curva, ov, pincelada, poly, pon, type Nodo, type Pt } from '../_taller/_b';
import { tomatodoPlato } from './_plato';
import { PLATO } from './_queso-helado';

const W = '#f8f8f6', CANELA = '#6b4a32';
/** Polígono convexo corrido `d` mm hacia adentro (o hacia afuera, si `d` es negativo): cada lado paralelo al suyo. */
const encoge = (p: readonly Pt[], d: number): Pt[] => {
  const k = p.length, giro = Math.sign(p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % k]; return s + x * v - u * y; }, 0));
  const lado = (i: number) => { const [ax, ay] = p[i], [bx, by] = p[(i + 1) % k], l = Math.hypot(bx - ax, by - ay), nx = (-(by - ay) / l) * giro, ny = ((bx - ax) / l) * giro; return { ax: ax + nx * d, ay: ay + ny * d, dx: bx - ax, dy: by - ay }; };
  return p.map((_, i) => { const a = lado((i - 1 + k) % k), b = lado(i), det = a.dx * b.dy - a.dy * b.dx, t = ((b.ax - a.ax) * b.dy - (b.ay - a.ay) * b.dx) / det; return [a.ax + a.dx * t, a.ay + a.dy * t] as Pt; });
};
/** Una tajada echada: la cara de arriba (`a b c d`, desde atrás a la izquierda en el sentido del reloj; `d` queda a la derecha de `a`)
 *  y su alto `h`. Se ven la cara de arriba, el frente y el costado izquierdo. */
const tajada = (cara: Pt[], h: number) => {
  const [a, b, c, d] = cara, baja = ([x, y]: Pt): Pt => [x, y + h];
  return { silueta: [a, b, c, baja(c), baja(d), baja(a)] as Pt[], arriba: cara, frente: [d, c, baja(c), baja(d)] as Pt[], lado: [a, d, baja(d), baja(a)] as Pt[] };
};
const ATRAS = tajada([[-21.6, -14.6], [3.2, -16.8], [7.6, -9.2], [-17.2, -7]], 9);
const ADELANTE = tajada([[-6.4, -1.4], [18.4, -3.6], [22.8, 4], [-2, 6.2]], 9);
/** La canela molida: puntos de uno a uno y medio mm, más tupidos al medio de la cara, sin tocarse. */
const polvo = (cara: Pt[], semilla: number) => {
  const r = azar(semilla), [a, b, , d] = cara, puestos: [number, number, number][] = [];
  for (let i = 0; i < 400 && puestos.length < 52; i++) {
    const u = r(0.08, 0.92), v = r(0.12, 0.88), centro = Math.hypot(u - 0.5, (v - 0.5) * 1.2);
    if (r() < centro * 1.1) continue;
    const x = a[0] + (b[0] - a[0]) * u + (d[0] - a[0]) * v, y = a[1] + (b[1] - a[1]) * u + (d[1] - a[1]) * v, q = r(0.42, 0.66);
    if (puestos.every(([px, py, pq]) => Math.hypot(px - x, py - y) > pq + q + 0.8)) puestos.push([x, y, q]);
  }
  return puestos.map(([x, y, q]) => ov(x, y, q, q * 0.8)).join('');
};
const cu = ([u, v]: Pt): Pt => { const a = (-38 * Math.PI) / 180; return [14.2 + u * Math.cos(a) - v * Math.sin(a), -9.6 + u * Math.sin(a) + v * Math.cos(a)]; };
const elipse = (x: number, y: number, a: number, b: number) => curva(cada(40, (i): Nodo => { const t = (i / 40) * Math.PI * 2; return [x + Math.cos(t) * a, y + Math.sin(t) * b]; }));
export default tomatodoPlato(PLATO, {
  order: 59.5, base: '#e8a3b5', tinta: CANELA, frase: 'Con harta canela,\npor favor', firma: 'Arequipa',
  dibujo: () => [
    // el platito de tres cuartos, entero en canela: las tajadas blancas se leen encima; el filete va calado
    pon('Platito', CANELA, [elipse(0, 4.6, 33.6, 17.4), elipse(0, 4.6, 30.6, 15), elipse(0, 4.6, 29.6, 14.2)], { holes: true }),
    pon('Tajada de atrás, filo', CANELA, poly(encoge(ATRAS.silueta, -1))),
    pon('Tajada de atrás', W, [ATRAS.arriba, ATRAS.frente, ATRAS.lado].map((f) => poly(encoge(f, 0.48)))),
    pon('Tajada de adelante, filo', CANELA, poly(encoge(ADELANTE.silueta, -1))),
    pon('Tajada de adelante', W, [ADELANTE.arriba, ADELANTE.frente, ADELANTE.lado].map((f) => poly(encoge(f, 0.48)))),
    // la cucharita, con el mango afuera del plato y la luz calada en la cuenca
    pon('Cucharita', W, [curva(cada(20, (i): Nodo => { const t = (i / 20) * Math.PI * 2, u = Math.cos(t) * 4.2, v = Math.sin(t) * 2.7 * (u > 0 ? 0.82 : 1); return cu([u, v]); })),
      pincelada([[...cu([-2.6, -0.6]), 0.4], [...cu([-0.6, -1.1]), 1], [...cu([1.4, -0.8]), 0.4]])], { holes: true }),
    pon('Cucharita, mango', W, pincelada([[...cu([3, 0]), 1.3], [...cu([9, 0]), 1.3], [...cu([14.6, 0]), 1.6], [...cu([16.8, 0]), 2.2]])),
    pon('Canela molida', CANELA, [polvo(ATRAS.arriba, 7), polvo(ADELANTE.arriba, 12)]),
  ],
});
