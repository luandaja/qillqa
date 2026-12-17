import { n, type Pt } from './_b';
// Pieza de rompecabezas de verdad: cuello angosto y cabeza redonda. La lengüeta y el hueco salen de la misma curva, así encajan exacto.
export type Borde = 'recto' | 'lengua' | 'hueco';
/** Lado del cuerpo, y cuánto sale la lengüeta (o entra el hueco), en mm. */
export const LADO = 168, SALE = 43;
const R = 9, H = LADO / 2;
// un borde de -H a H: [a lo largo, hacia afuera]
const LENGUA: Pt[][] = [[[-46, 0], [-14.5, -6], [-11.5, 5]], [[-9.5, 12.5], [-22.5, 13], [-22.5, 24.5]], [[-22.5, 35.5], [-12.4, SALE], [0, SALE]], [[12.4, SALE], [22.5, 35.5], [22.5, 24.5]], [[22.5, 13], [9.5, 12.5], [11.5, 5]], [[14.5, -6], [46, 0], [H - R, 0]]];
/** Contorno con el cuerpo centrado en (0, 0). Los lados van como las agujas del reloj desde arriba. */
export const pieza = (arriba: Borde, derecha: Borde, abajo: Borde, izquierda: Borde) => {
  const giros: ((u: number, v: number) => Pt)[] = [(u, v) => [u, -H - v], (u, v) => [H + v, u], (u, v) => [-u, H + v], (u, v) => [-H - v, -u]], p = (q: Pt) => `${n(q[0])} ${n(q[1])}`;
  let d = `M${p(giros[0](-H + R, 0))}`;
  [arriba, derecha, abajo, izquierda].forEach((b, i) => { const g = giros[i], s = b === 'hueco' ? -1 : 1;
    d += b === 'recto' ? `L${p(g(H - R, 0))}` : LENGUA.map((c) => 'C' + c.map(([u, v]) => p(g(u, v * s))).join(' ')).join('');
    d += `Q${p(g(H, 0))} ${p(giros[(i + 1) % 4](-H + R, 0))}`; });
  return d + 'Z';
};
