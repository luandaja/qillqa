// Quillabamba, turismo: Siete Tinajas (Echarati). Un lomo de granito liso, partido por una grieta en zigzag: el agua cavó en ella siete pozas
// hondas y resbala de una a otra por canales inclinados (foto del blog Turismo Quillabamba - La Convención, 2020). Cushma de hombre: las
// líneas que repiten a la línea son la roca gastada alrededor del agua, y las franjas paradas, quebradas, son las laderas.
// Las siete pozas están contadas de arriba abajo; tamaño, giro y recorrido son esquema, no un plano.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { pie } from './_pie';
import { CUSHMA as C, barro, caja, cierra, eco, mueve, nombre, pano, raya, tela } from './_cushma';

// cada poza: centro, medio ancho, medio alto y giro. El hueco se ve desde arriba y de frente: al fondo la pared oscura, adelante el agua al ras
const POZAS: [x: number, y: number, a: number, b: number, g: number][] = [[3.4, -17.6, 2, 1.5, 12], [-2.4, -13.6, 2.7, 1.8, -14], [4.4, -9, 3.2, 2.1, 12], [-4.2, -4.8, 4, 2.4, -10], [5, 0.2, 3.5, 2.2, 14], [-5, 5, 5, 2.7, -7], [4.6, 11, 7.4, 3, 4]];
const HUECO: Pt[] = [[-1, -0.1], [-0.62, -0.84], [0.1, -1], [0.74, -0.72], [1, 0.06], [0.66, 0.8], [-0.1, 1], [-0.76, 0.66]];
const AGUA: Pt[] = [[-0.86, 0.02], [-0.5, -0.34], [0.2, -0.42], [0.78, -0.2], [0.9, 0.12], [0.6, 0.7], [-0.1, 0.88], [-0.68, 0.56]];
const en = (f: readonly Pt[], i: number): Pt[] => { const [x, y, a, b, g] = POZAS[i]; return mueve(f.map(([u, v]): Pt => [u * a, v * b]), x, y, g); };
const huecos = POZAS.map((_, i) => en(HUECO, i)), aguas = POZAS.map((_, i) => en(AGUA, i));
// canales: salen por el labio de adelante, del lado de la poza que sigue, y entran por la pared del fondo
const CANALES: Pt[][] = [[[4.6, -28], [6.8, -28], [5, -22], [4.6, -17.8], [2.9, -17.8], [3.2, -22.4]], ...POZAS.slice(0, -1).map(([x, y, a, b], i): Pt[] => { const [u, v, c, d] = POZAS[i + 1], s = Math.sign(u - x), w = 0.62 + i * 0.1, p: Pt = [x + s * a * 0.42, y + b * 0.5], q: Pt = [u - s * c * 0.3, v - d * 0.12], m: Pt = [p[0] + (q[0] - p[0]) * 0.62, p[1] + (q[1] - p[1]) * 0.4]; return [[p[0] - w, p[1]], [p[0] + w, p[1]], [m[0] + w, m[1] - w * 0.3 * s], [q[0] + w * 1.2, q[1]], [q[0] - w * 1.2, q[1]], [m[0] - w, m[1] + w * 0.3 * s]]; })];
const HILOS = CANALES.map(([a, b, c, d, e, f]): Pt[] => [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [(c[0] + f[0]) / 2, (c[1] + f[1]) / 2], [(d[0] + e[0]) / 2, (d[1] + e[1]) / 2]]);
// la roca alrededor: el mismo borde repetido hacia afuera, cada vez más lejos
const CAUCE = [...huecos, ...CANALES].map(cierra);
const VUELTAS: [number, string][] = [[9.4, C.barro], [8.4, C.algodon], [6.4, C.barro], [5.5, C.pardo], [3.5, C.barro], [2.7, C.algodon]];
// las laderas: franjas paradas que se quiebran donde la grieta dobla
const borde = (s: number): Pt[] => [[s * 8.6 + 3, -28], [s * 8 + 2.6, -19.6], ...POZAS.slice(1).map(([x, y, a]): Pt => [x * 0.8 + s * (a * 0.7 + 7.4), y]), [s * 14, 18]];
const linea = (s: number, t: number): Pt[] => borde(s).map(([x, y]): Pt => [x + (s * 28 - x) * t, y]);
const franja = (s: number, u: number, v: number): Pt[] => [...linea(s, u), ...linea(s, v).reverse()];
// el monte arriba, en puntas, y una palmera en la ladera
const MONTE = [-1, 1].map((s): Pt[] => [[s > 0 ? 9 : -2.6, -28], ...(s > 0 ? [[8.4, -22], [10.6, -19.4], [12.4, -22], [15, -17.8], [17.4, -20.6], [20.4, -15.6], [23, -18.6], [28, -13]] : [[-3, -22.4], [-5.4, -19.2], [-7.4, -21.6], [-10.2, -17], [-12.6, -20], [-16, -15.2], [-18.8, -18.4], [-22, -13.6], [-28, -16]]) as Pt[], [s * 28, -28]]);
const puntas = (d: number) => MONTE.map((m) => m.slice(1, -1).map(([x, y]): Pt => [x, y - d]));
const PALMA: Pt[][] = [[[0, 0], [1.1, -3.4], [2.9, -3.9]], [[0, 0], [2.4, -2], [4, -0.8]], [[0, 0], [2.6, 0.2], [3.6, 2.4]], [[0, 0], [1.4, 1.4], [1.7, 3.4]]];
const PALMAS: [number, number, number][] = [[17.8, -14.6, 1.15]];
const HOJAS = PALMAS.flatMap(([x, y, k]) => [false, true].flatMap((e) => PALMA.map((f) => mueve(f, x, y, 0, k, e)))), TALLOS = PALMAS.map(([x, y, k]): Pt[] => [[x, y], [x, y + 9 * k]]);

export default { order: 12, id: 'lug-quillabamba-tinajas', name: 'Quillabamba, Siete Tinajas', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: C.corteza }), layers: [
    ...tela([], true, '#8f4a30', 3),
    ...pano('Laderas, franjas pardas', C.pardo, [-1, 1].flatMap((s) => [franja(s, 0, 0.2), franja(s, 0.56, 0.74)])), ...pano('Laderas, franjas crudas', C.algodon, [-1, 1].flatMap((s) => [franja(s, 0.3, 0.46), franja(s, 0.84, 0.94)])),
    ...barro('Laderas, líneas', 0.5, [-1, 1].flatMap((s) => [0.2, 0.3, 0.46, 0.56, 0.74, 0.84, 0.94].map((t) => linea(s, t)))),
    ...pano('Monte', C.barro, MONTE), ...raya('Monte, línea amarilla', C.raiz, 0.5, puntas(1.3)), ...raya('Monte, líneas', C.pardo, 0.5, [...puntas(2.8), ...puntas(4.3)]),
    ...raya('Palmeras, sombra', C.barro, 1.75, [...HOJAS, ...TALLOS]), ...raya('Palmeras, tallos', C.raiz, 0.65, TALLOS), ...raya('Palmeras, hojas', C.algodon, 0.75, HOJAS),
    ...VUELTAS.flatMap(([w, c], i) => raya(`Roca gastada, vuelta ${i + 1}`, c, w, CAUCE)),
    ...pano('Tinajas, hueco', C.barro, huecos, C.barro, 0.5), ...pano('Canales', C.barro, CANALES, C.barro, 0.9),
    ...pano('Agua de las tinajas', C.blanco, aguas), ...pano('Agua que resbala', C.blanco, CANALES), ...raya('Agua, hilos', C.pardo, 0.28, HILOS),
    ...raya('Tinajas, ondas', C.pardo, 0.34, aguas.flatMap((t, i) => (i < 2 ? [0.5] : i < 5 ? [0.6] : [0.6, 1.2]).map((d) => eco(t, d).slice(4)))),
    ...pano('Franja del nombre', C.barro, [caja(-28, 16.4, 56, 12)]), ...raya('Franja, línea', C.raiz, 0.4, [[[-28, 16.4], [28, 16.4]]]), ...nombre('QUILLABAMBA', 0, 18.6, 3.6, { w: 0.85, color: C.blanco }),
    ...pie('Siete Tinajas', C.blanco, { cantonera: C.barro, filo: C.raiz }),
  ] }) } satisfies Template;
