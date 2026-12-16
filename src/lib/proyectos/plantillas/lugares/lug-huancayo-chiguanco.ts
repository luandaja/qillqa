// Huancayo, fauna: el zorzal chiguanco (Turdus chiguanco), que en el valle del Mantaro anda en los árboles de guinda (Prunus serotina var. capuli).
// Es la cáscara del mate vista de cerca: dos franjas quemadas que dan la vuelta y, entre ellas, el campo color miel lleno de motivos chicos apretados
// (ramitas, pajaritos y estrellas). El plumaje no se pinta: son hileras de muescas de buril que siguen el cuerpo, de la cabeza a la cola.
// Del natural: cuerpo pardo parejo, pico fino y patas anaranjados, aro claro en el ojo, cola larga.
import { bg, type Template } from '../../../botones/templates/kit';
import { ANILINA as T, corte, curva, disco, estrella, FUEGO as F, hojita, letras, mueve, pila, raya, vuelta } from './_mate';
import { pie } from './_pie';
import { azar, type Nodo, type Pt } from './_dibujo';

const PICO = '#e8801a';
const CUERPO = curva([11.2, -8.4, 1], [10, -11.4], [6.8, -12.9], [3.2, -11.8], [0.4, -8.6], [-3.6, -5], [-8.6, -1.8], [-13.4, 1.4, 1], [-11, 4.6], [-5.4, 7.6], [1.6, 8], [7.4, 5], [10.4, 0], [10.6, -4.4], [10.8, -7, 1]);
const ALA = curva([3.8, -5.6, 1], [5.4, -2.6], [4, 1.2], [-0.6, 3.4], [-7, 4], [-15.4, 4.6, 1], [-10.4, 0.8], [-5, -2.2], [-0.4, -4.8]);
const PAJARITO: Nodo[] = [[2.7, -0.7, 1], [1.9, -1.1, 1], [1.3, -1.45], [0.6, -1.1], [0.2, -0.5], [-0.5, -0.9, 1], [-1.9, -2, 1], [-1.7, -0.6], [-1.3, 0.1], [-2.9, 0.3, 1], [-2.5, 0.8, 1], [-2.8, 1.3, 1], [-1, 1], [0.5, 0.95], [1.5, 0.2], [1.9, -0.6, 1]];
const lejos = ([x, y]: Pt, f: readonly Pt[]) => Math.min(...f.map(([a, b]) => Math.hypot(a - x, b - y)));
const en = ([x, y]: Pt, f: readonly Pt[]) => { let d = false; for (let i = 0, j = f.length - 1; i < f.length; j = i++) { const [a, b] = f[i], [u, v] = f[j]; if (b > y !== v > y && x < ((u - a) * (y - b)) / (v - b) + a) d = !d; } return d; };

export default { order: 18, id: 'lug-huancayo-chiguanco', name: 'Huancayo, el chiguanco', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = pila(), v = vuelta(0, () => 30, () => 5, 0.8), w = vuelta(0, () => 30, () => 2.4, 0.8), r = azar(77), cr = (fill: string, g = 0.45) => ({ fill, linea: F.crema, w: g }), solo = (fill: string) => ({ fill }), ocupa: Pt[][] = [];
    const RAMA: Nodo[] = [[-30, 11], [-20, 9.6], [-8, 9.7], [4, 9.2], [13, 8.4], [18, 5.8], [20.4, 1], [20.8, -4]];
    const hojas = [[20.8, -3.6, -100, 0.82], [-10.6, 10.2, 152, 0.46], [12, 9, 34, 0.5]] as const, racimo = [[17, 2], [13.6, 1.6], [15.2, 4.9]] as const;
    const H = (x: number, y: number, g: number, s: number) => mueve(hojita([0, 0], [10.6, 0], 3.8, 0.6, 0.42, 9), x, y, g, s);
    const cola = [[-22, 5.4, 2.2], [-22.4, 7.4, 2.3]].map(([a, b, k]) => hojita([-10.6, 2.6], [a, b], k, 0.1, 0.72, 8));
    ocupa.push(CUERPO, raya(...RAMA), ...hojas.map(([x, y, g, s]) => H(x, y, g, s)), ...racimo.map(([x, y]) => disco(x, y, 1.5, 8)), ...cola, [[12, -9], [14, -8.8], [16, -8.4], [12, -7.2], [14.6, -6.6]]);
    // motivos chicos, apretados: cada uno busca su hueco
    const ramitas: Pt[][] = [], aves: Pt[][] = [], luces: Pt[][] = [], puestos: [number, number, number][] = [];
    for (const [tipo, R, veces] of [[1, 2.35, 500], [0, 1.95, 2600], [2, 0.8, 4000]] as const) for (let i = 0; i < veces; i++) { const x = r(-27, 27), y = r(-15, 12.6), p: Pt = [x, y], techo = w.p([x / 1.1, -16.2])[1], piso = v.p([x / 1.1, 14.4])[1]; if (tipo === 1 && (aves.length > 6 || Math.abs(x) > 21)) continue;
      if (y - techo < R * 0.8 + 0.4 || piso - y < R * 0.8 + 0.4 || puestos.some(([a, b, q]) => Math.hypot(a - x, b - y) < q + R) || ocupa.some((f) => en(p, f) || lejos(p, f) < R + 0.55)) continue; puestos.push([x, y, R]);
      if (tipo === 1) aves.push(mueve(curva(...PAJARITO), x, y, r(-14, 8), 0.94, r() > 0.6)); else if (tipo === 2) luces.push(estrella(x, y, 0.78, r(0, 1))); else { const g = r(0, 360); for (const [a, b, c, d] of [[0.5, 0, 2, 0], [-0.4, -0.1, 0.7, -1.2], [-0.4, 0.1, 0.7, 1.2], [-1.4, -0.1, -0.5, -1.1], [-1.4, 0.1, -0.5, 1.1]]) ramitas.push(mueve(hojita([a, b], [c, d], 0.72, 0, 0.5, 3), x, y, g)); ramitas.push(mueve(corte([-2.1, 0], [1, 0], 0.4), x, y, g)); } }
    l.pon('Ramitas del campo', solo(F.caramelo), ...ramitas); l.pon('Pajaritos del campo', solo(F.cafe), ...aves); l.pon('Estrellitas del campo', solo(F.crema), ...luces);
    // cola, rama, hojas y guindas
    l.pon('Cola', cr(F.negro), ...cola);
    l.pon('Rama, filo', { linea: F.crema, w: 2.5 }, raya(...RAMA)); l.pon('Rama', { linea: F.cafe, w: 1.6 }, raya(...RAMA));
    for (const [x, y, g, s] of hojas) { l.pon('Hojas de guinda', cr(T.monte, 0.4), H(x, y, g, s)); l.pon('Hojas, muescas', solo(T.hoja), ...[2.2, 3.9, 5.6, 7.2].flatMap((t) => [-1, 1].map((d) => mueve(corte([t, d * 0.25 + 0.3], [t + 1.2, d * 1.1 + 0.35], 0.42), x, y, g, s)))); }
    l.pon('Cabitos', { linea: F.cafe, w: 0.5 }, ...racimo.map(([x, y]) => raya([20, -2.2], [x + (20 - x) * 0.3, y - 2.6], [x, y - 1])));
    l.pon('Guindas', cr(T.guinda, 0.4), ...racimo.map(([x, y]) => disco(x, y, 1.4, 18)));
    // patas: se agarran a la rama
    for (const x of [-0.6, 3.8]) l.pon('Patas', { linea: PICO, w: 0.75 }, raya([x - 0.5, 7], [x + 0.3, 9]), ...[-1.3, 0.1, 1.4].map((d) => raya([x + 0.3, 8.7], [x + 0.3 + d * 0.8, 9], [x + 0.4 + d, 10.1])));
    // pico fino, entreabierto
    l.pon('Pico', cr(PICO, 0.28), curva([10.4, -7.9, 1], [12.6, -7.5], [14.9, -6.7, 1], [12.4, -6.6], [10.4, -6.9, 1])); l.pon('Pico, parte de arriba', cr(PICO, 0.28), curva([10.2, -9.5, 1], [12.8, -9.4], [15.4, -8.7], [16, -8.1, 1], [13, -8.1], [10.4, -7.9, 1]));
    l.pon('Cuerpo', cr(F.cafe, 0.55), CUERPO);
    // muescas en hileras: cada fila corre a lo largo del cuerpo; arriba oscuras no, siempre claras, que es lo que deja el buril
    const OJO: Pt = [7.6, -9.2], filas: Pt[][] = [], pecho: Pt[][] = [];
    for (let i = 0; i < 24; i++) for (let j = 0; j < 30; j++) { const a = 12 - j * 1.45 - (i % 2) * 0.72, b = -9 + i * 1.02, g = (148 * Math.PI) / 180, x = 0 - a * Math.cos(g) - b * Math.sin(g), y = -2 - a * Math.sin(g) + b * Math.cos(g) * 1, p: Pt = [x, y]; if (!en(p, CUERPO) || lejos(p, CUERPO) < 0.85 || en(p, ALA) || lejos(p, ALA) < 0.85 || Math.hypot(x - OJO[0], y - OJO[1]) < 2) continue;
      const giro = x > 4 && y > -7 ? 108 : x > 1 && y < -5 ? 140 : 160, t = corte([-0.5, 0], [0.5, 0], 0.42, 0.35); (y > 1.6 || (x > 6 && y > -5.6) ? pecho : filas).push(mueve(t, x, y, giro)); }
    l.pon('Plumas, muescas', solo(F.caramelo), ...filas); l.pon('Pecho, muescas', solo(F.miel), ...pecho);
    // ala: plumas largas entre rayas y cobijas en escamas de muescas
    l.pon('Ala', cr(F.negro, 0.5), ALA);
    l.pon('Plumas largas', { linea: F.miel, w: 0.4 }, raya([0.4, 1.9], [-6.4, 2.8], [-13, 3.9]), raya([-1.4, 0.4], [-7, 1.6], [-12.6, 3.1]), raya([-2.6, -1.3], [-7, 0.2], [-11.4, 2]));
    const barbas: Pt[][] = []; for (const [a, b, c, d] of [[-0.2, 2.7, -11, 3.9], [-1.4, 1.2, -11.4, 2.8], [-3, -0.4, -10, 1.7]]) for (let i = 0; i < 9; i++) { const t = i / 8, x = a + (c - a) * t, y = b + (d - b) * t; barbas.push(corte([x + 0.45, y - 0.3], [x - 0.45, y + 0.3], 0.3)); }
    l.pon('Barbas, muescas', solo(F.caramelo), ...barbas);
    const cob: Pt[][] = []; for (const [x, y] of [[3, -3.5], [3.9, -1.5], [1.1, -2.9], [2.1, -1], [-0.8, -2], [0.3, -0.1]]) cob.push(mueve(raya([0.5, -0.8], [-0.6, -0.62], [-0.95, 0], [-0.6, 0.62], [0.5, 0.8]), x - 0.1, y, -26));
    l.pon('Cobijas', { linea: F.crema, w: 0.36 }, ...cob);
    l.pon('Ojo', { fill: F.negro, linea: T.amarillo, w: 0.42 }, disco(OJO[0], OJO[1], 1.1, 18));
    // franjas quemadas
    l.pon('Tostado de arriba', solo(F.negro), w.franja(-34, -16.6)); l.pon('Raya de buril', { linea: F.crema, w: 0.6 }, w.aro(-16.6)); l.pon('Greca de arriba', { linea: F.miel, w: 0.6 }, w.zigzag(-19.2, 1.3, 1.5).filter(([x]) => Math.abs(x) < 15.4));
    l.pon('Tostado de abajo', solo(F.negro), v.franja(14.6, 40)); l.pon('Raya de buril', { linea: F.crema, w: 0.6 }, v.aro(14.6));
    l.pon('Huancayo', solo(F.crema), ...letras('HUANCAYO', 4.5, 0.74, v.letra(19.1)));
    return { bg: bg({ a: F.miel }), layers: [...l.capas(), ...pie('Zorzal chiguanco', F.crema, { corre: 8 })] };
  } } satisfies Template;
