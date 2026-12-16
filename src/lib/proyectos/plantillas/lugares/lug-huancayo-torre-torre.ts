// Huancayo, turismo: Torre Torre, los pilares de tierra que la lluvia talla al este de la ciudad, contados en un mate entero.
// En la franja grande, los pilares (acanalados de arriba abajo, cima en muñón, unos sueltos y otros pegados en muro) con los eucaliptos y los
// cerros detrás; en la de abajo, la gente que baja a la feria, con el sombrero negro de ala ancha del valle.
import { bg, type Template } from '../../../botones/templates/kit';
import { ANILINA as T, corte, curva, disco, estrella, FUEGO as F, hojita, letras, mueve, perfil, pila, vuelta } from './_mate';
import { pie } from './_pie';
import type { Nodo, Pt } from './_dibujo';

const M = perfil([[-21.6, 3.4], [-20.6, 6.6], [-18, 10], [-13.5, 13.4], [-8, 16.6], [-2, 19.4], [4, 21.2], [9, 21.8], [14, 20.6], [18, 17.6], [21, 13], [22.8, 7.2], [23.2, 2]]);
/** Pilares de tierra, cada uno con su cima rota. Pie en el origen; la luz entra por la izquierda. */
const pilares: { en: Pt; cuerpo: Nodo[]; luz: Nodo[]; surcos: [Pt, Pt, number][] }[] = [
  // muro de la izquierda: dos cuerpos pegados
  { en: [-12.4, 3.6], cuerpo: [[-4.4, 0, 1], [-3.8, -3], [-3.5, -5.6, 1], [-2.9, -7, 1], [-2, -6.8, 1], [-1.5, -8.6, 1], [-0.2, -9, 1], [0.6, -8.2, 1], [1.5, -8, 1], [2, -6.7, 1], [3, -6.5, 1], [3.3, -4], [4.4, 0, 1]], luz: [[-3.9, 0, 1], [-3.3, -3], [-2.9, -5.6, 1], [-2.2, -6, 1], [-1.8, -3], [-2.2, 0, 1]], surcos: [[[0.1, -7.6], [0.3, -0.6], 0.9], [[1.9, -6], [2.3, -0.4], 0.75]] },
  // muñón ancho de la derecha
  { en: [14.6, 3], cuerpo: [[-4, 0, 1], [-3.3, -3], [-3.2, -5.2, 1], [-2.2, -5.8, 1], [-1.7, -7.2, 1], [-0.4, -6.6, 1], [0.8, -7.6, 1], [2, -7, 1], [2.4, -5.4, 1], [3, -5, 1], [3.2, -2.4], [4, 0, 1]], luz: [[-3.4, 0, 1], [-2.7, -3], [-2.6, -4.9, 1], [-1.6, -5.2, 1], [-1.2, -2.6], [-1.7, 0, 1]], surcos: [[[0.5, -6.6], [0.5, -0.4], 0.9], [[2, -5.4], [2.3, -0.6], 0.7]] },
  { en: [-5, 4.2], cuerpo: [[-2.9, 0, 1], [-2.1, -3.6], [-1.9, -8.6, 1], [-2.2, -10, 1], [-1.2, -11.6, 1], [0, -11.2, 1], [0.6, -12.2, 1], [1.5, -11, 1], [1.7, -7], [2, -3], [2.9, 0, 1]], luz: [[-2.3, 0, 1], [-1.5, -3.6], [-1.3, -8.4, 1], [-1.5, -9.8, 1], [-0.7, -10.6, 1], [-0.4, -6], [-0.8, 0, 1]], surcos: [[[0.5, -10.4], [0.7, -0.6], 0.95]] },
  { en: [8.2, 4], cuerpo: [[-2.8, 0, 1], [-2, -3.4], [-1.9, -7.8, 1], [-1.2, -9.4, 1], [-0.2, -9.2, 1], [0.5, -10.6, 1], [1.7, -10, 1], [1.9, -8.4, 1], [1.7, -4], [2.8, 0, 1]], luz: [[-2.2, 0, 1], [-1.4, -3.4], [-1.3, -7.5, 1], [-0.7, -8.4, 1], [-0.4, -5], [-0.8, 0, 1]], surcos: [[[0.8, -9.4], [0.8, -0.5], 0.95]] },
  // el mayor, suelto
  { en: [1.6, 5], cuerpo: [[-3.8, 0, 1], [-2.8, -4], [-2.5, -10], [-2.5, -13.6, 1], [-1.8, -15, 1], [-1.9, -16.4, 1], [-0.6, -17.8, 1], [0.6, -17.2, 1], [1.6, -17.6, 1], [2.1, -16, 1], [1.9, -14.4, 1], [2.4, -13.4, 1], [2.3, -8], [2.8, -4], [3.8, 0, 1]], luz: [[-3.1, 0, 1], [-2.1, -4], [-1.8, -10], [-1.8, -13.6, 1], [-1.1, -15, 1], [-1.1, -16.2, 1], [-0.4, -16.6, 1], [-0.4, -11], [-0.7, -5], [-1.2, 0, 1]], surcos: [[[0.5, -15.8], [0.6, -5], 1], [[1.5, -13], [1.9, -0.8], 0.8]] },
];
const SOMBRERO = [disco(0, -5.2, 1.65, 12, 0.42), curva([-0.8, -5.2, 1], [-0.72, -6], [0, -6.25], [0.72, -6], [0.8, -5.2, 1])], PIE: Pt[] = [[-0.2, -0.9], [-0.2, 0], [0.45, 0], [0.4, -0.9]];
const GENTE = {
  mujer: { abajo: [[-1.7, -0.7], [-1, -2.7], [1, -2.7], [1.7, -0.7]] as Pt[], arriba: curva([-1.15, -2.2, 1], [-1.2, -3.6], [-0.5, -4.4], [0.5, -4.4], [1.2, -3.6], [1.15, -2.2, 1], [0, -1.9]), pies: [-0.75, 0.5] },
  hombre: { abajo: [[-0.95, -0.6], [-0.85, -2.6], [0.85, -2.6], [0.95, -0.6], [0.2, -0.6], [0, -1.8], [-0.2, -0.6]] as Pt[], arriba: curva([-1.5, -1.9, 1], [-1.1, -3.6], [-0.45, -4.4], [0.45, -4.4], [1.1, -3.6], [1.5, -1.9, 1], [0, -1.5, 1]), pies: [-0.75, 0.35] },
};
// oveja de la feria, de perfil
const LANA = curva([-1.9, -2.2], [-1.6, -3], [-0.9, -3.1], [-0.4, -3.5], [0.3, -3.2], [0.9, -3.4], [1.4, -2.8], [1.5, -2], [1, -1.4], [0.2, -1.2], [-0.6, -1.4], [-1.4, -1.3]), CABEZA = curva([1.1, -3.2], [1.5, -3.9], [2.2, -3.8], [2.8, -3], [2.5, -2.6], [1.7, -2.5]), PATAS = [-1.2, -0.5, 0.5, 1].map((x): Pt[] => [[x, -1.6], [x + 0.06, 0], [x + 0.42, 0], [x + 0.42, -1.6]]);

export default { order: 18, id: 'lug-huancayo-torre-torre', name: 'Huancayo, Torre Torre', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = pila(0.94, 0, 1.6), v = vuelta(0, M.medio, (y) => 1.2 + Math.max(0, (y + 22) * 0.07)), cr = (fill: string, w = 0.34) => ({ fill, linea: F.crema, w }), solo = (fill: string) => ({ fill });
    // sombra en el paño teñido y la calabaza
    l.pon('Sombra del mate', solo('#8e1f16'), disco(1.6, 22.6, 17, 40, 2.6));
    l.pon('Rabito', solo(F.cafe), curva([-1.3, -20.8, 1], [-1, -23], [0.6, -24.6, 1], [2, -24, 1], [1.3, -22.6], [1.5, -20.8, 1]));
    l.pon('Calabaza', solo(F.caramelo), M.silueta(0));
    l.pon('Base sin tallar', solo(F.miel), v.franja(20.6, 22.5));
    // cogote
    l.pon('Cogote quemado', solo(F.negro), v.franja(-21.5, -15.2));
    l.pon('Pétalos del cogote', solo(F.miel), ...[-3, -2, -1, 0, 1, 2, 3].map((i) => v.f(hojita([i * 7.4, -20.6], [i * 7.4, -15.9], 3.6))));
    l.pon('Pétalos, quemado', solo(F.cafe), ...[-3, -2, -1, 0, 1, 2, 3].map((i) => v.f(hojita([i * 7.4, -19.6], [i * 7.4, -16.3], 1.5))));
    l.pon('Campo negro', solo(F.negro), v.franja(-14.4, 6.2));
    // cerros y eucaliptos
    l.pon('Cerros', cr(F.cafe), v.f(curva([-33, 4, 1], [-33, -5.5, 1], [-26, -8], [-19, -5.4], [-12, -7.6], [-5, -5], [4, -7.4], [12, -5.2], [20, -8.2], [27, -5.6], [33, -7, 1], [33, 4, 1])));
    const arbol = (x: number, y: number, s: number, g = 0) => v.f(mueve(curva([0, 0, 1], [-1.5, -1.2], [-1.3, -2.6, 1], [-2.1, -3.4], [-1.5, -5, 1], [-1.8, -6], [-0.8, -8], [0, -9.4, 1], [1, -8], [1.7, -6.2], [1.3, -5, 1], [2.1, -3.6], [1.2, -2.6, 1], [1.4, -1.2]), x, y, g, s));
    const A = [[-25, 1, 1.05], [-19.6, 0.6, 1.2], [-15, 1.4, 0.95], [21, 0.4, 1.15], [26, 1, 1.05]] as const;
    l.pon('Eucaliptos', cr(T.monte), ...A.map(([x, y, s]) => arbol(x, y, s)));
    l.pon('Eucaliptos, hojas', solo(T.hoja), ...A.flatMap(([x, y, s]) => [[-0.5, -2], [0.5, -3.6], [-0.4, -5.2], [0.3, -6.8]].map(([a, b]) => v.f(hojita([x + (a - 0.5) * s, y + b * s], [x + (a + 0.6) * s, y + (b - 0.7) * s], 0.55 * s, 0, 0.5, 4)))));
    // pilares, de atrás adelante
    for (const { en: [x, y], cuerpo, luz, surcos } of pilares) { const q = (g: Pt[]) => v.f(mueve(g, x, y)); l.pon('Pilares', cr(F.caramelo), q(curva(...cuerpo))); l.pon('Pilares, cara al sol', solo(F.miel), q(curva(...luz))); l.pon('Surcos de lluvia', solo(F.cafe), ...surcos.map(([a, b, w]) => q(corte(a, b, w, 0.35)))); }
    l.pon('Ladera', cr(F.miel), v.f(curva([-33, 6.2, 1], [-33, 0.6, 1], [-24, 0.4], [-14, 3.4], [-7, 2.8], [0, 4.4], [8, 3], [17, 2.2], [26, 0.2], [33, 0.4, 1], [33, 6.2, 1])));
    l.pon('Ichu', solo(F.cafe), ...[-21, -14.5, -8, 5.4, 12, 18.6].flatMap((x, i) => [-0.9, 0, 0.9].map((d) => v.f(corte([x + d * 0.3, 5.2 - (i % 2) * 0.5], [x + d * 1.4, 2.8 + Math.abs(d) * 0.5 - (i % 2) * 0.5 + 0.6], 0.6, 0.35)))));
    l.pon('Estrellitas', solo(F.crema), ...([[-9.6, -10.6], [-3.4, -12], [7, -10.8], [13.4, -11.6], [-16.6, -11.4], [20, -11.4], [-24, -11], [12.2, -8.4]] as const).map(([x, y], i) => estrella(...v.p([x, y]), 0.95 - (i % 3) * 0.12, i)));
    // la feria
    l.pon('Campo de la feria', solo(F.miel), v.franja(8, 13.8));
    l.pon('Greca', solo(F.negro), v.franja(5.9, 8)); l.pon('Greca, zigzag', { linea: F.miel, w: 0.55 }, v.zigzag(6.4, 1.1, 1.5));
    const ropa = [[T.rojo, F.negro], [F.negro, T.guinda], [T.verde, T.rojo], [F.cafe, T.verde]] as const, fila = ['mujer', 'hombre', 'mujer', 'oveja', 'mujer', 'hombre', 'mujer', 'mujer', 'oveja', 'hombre', 'mujer'] as const;
    fila.forEach((q, i) => { const en = (g: Pt[]) => v.f(mueve(g, (i - 5) * 5.15, 13.4, 0, 0.88, i % 3 === 1)), [a, b] = ropa[i % 4];
      if (q === 'oveja') { l.pon('Pies', solo(F.negro), ...PATAS.map(en)); l.pon('Ovejas', solo(F.crema), en(LANA)); l.pon('Cabezas de oveja', solo(F.negro), en(CABEZA)); return; }
      const g = GENTE[q]; l.pon('Pies', solo(F.negro), ...g.pies.map((x) => en(mueve(PIE, x, 0)))); l.pon('Ropa', cr(a, 0.26), en(g.abajo)); l.pon('Ropa', cr(b, 0.24), en(g.arriba)); l.pon('Caras', solo(F.caramelo), en(disco(0, -4.75, 0.66, 9))); l.pon('Sombreros', solo(F.negro), ...SOMBRERO.map(en)); });
    // el nombre
    l.pon('Campo del nombre', solo(F.negro), v.franja(13.8, 20.6));
    l.pon('Rayas del buril', { linea: F.crema, w: 0.5 }, v.aro(-14.8), v.aro(5.9), v.aro(8), v.aro(13.8), v.aro(20.6));
    l.pon('Huancayo', solo(F.crema), ...letras('HUANCAYO', 4.2, 0.62, v.letra(17.2)));
    return { bg: bg({ a: T.rojo }), layers: [...l.capas(), ...pie('Torre Torre', F.crema)] };
  } } satisfies Template;
