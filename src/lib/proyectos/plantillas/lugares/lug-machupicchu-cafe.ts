// Machu Picchu, gastronomía: el café de Santa Teresa y Huadquiña (denominación de origen), al otro lado del cerro. Al centro,
// una rama con sus hojas opuestas y las cerezas apretadas en cada nudo; en el campo, entre rombos y gotas, los granos ya tostados.
import { bg } from '../../../botones/templates/kit';
import { azar, type Pt } from './_dibujo';
import { achica } from './_bordado';
import { MADERA, PASTA, caja, campo, disco, incision, lamina, mellas, mueve, pasta, union, UNION } from './_quero';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

type Nudo = { p: Pt; hojas: ReturnType<typeof lamina>[]; frutos: Pt[] };
const nudo = (x: number, y: number, izq: Pt, der: Pt, w: number, frutos: Pt[]): Nudo => ({ p: [x, y], hojas: [lamina([x - 0.5, y], izq, w, 0.16), lamina([x + 0.5, y], der, w, 0.16)], frutos: frutos.map(([a, b]): Pt => [x + a, y + b]) });
const NUDOS = [
  nudo(0.4, 2.2, [-14.2, 6.6], [14.4, 5.2], 7, [[-2.6, 2.2], [0, 2.6], [2.6, 2.1], [-1.3, 4.1], [1.4, 4.3]]),
  nudo(-0.9, -5.4, [-14.6, -3.8], [13.6, -5.6], 6.6, [[-2.5, 1.9], [0.1, 2.5], [2.7, 1.9], [-1.2, 4.5]]),
  nudo(0.5, -12.4, [-12.6, -13.4], [13.6, -15.2], 5.8, [[-2.2, 1.8], [0.2, 2.3], [2.5, 1.5]]),
];
const PUNTA = [lamina([0.2, -17.4], [-6.6, -23], 3.2, 0.08), lamina([0.6, -17.4], [6.4, -23.4], 3.2, 0.08)];
const TALLO: Pt[] = [[1.4, 9.6], [0.4, 2.2], [-0.9, -5.4], [0.5, -12.4], [0.4, -17.6]];
const HOJAS = [...NUDOS.flatMap((q) => q.hojas), ...PUNTA], frutos = NUDOS.flatMap((q) => q.frutos);
let r = azar(4);
const cereza = ([x, y]: Pt): Pt[] => disco(x, y, 1.34, 12, 1.5), verde = (i: number) => [4, 8, 10, 11].includes(i), pinton = (i: number) => [2, 7].includes(i);
// el grano: media almendra con su raya, suelto a los lados de la rama
const GRANOS: [number, number, number][] = [[-17.8, -3.4, 62], [-20.6, -8.8, 118], [-16.6, -13.8, 20], [19.8, -13.2, 60], [18.4, -7.4, 124], [13.4, -19.6, 20], [-11.4, 9.6, 75], [11.6, 9.4, 110]];
/** El dibujo entra entre las uniones. */
const K = 0.92, DY = 1.2, entra = (fs: readonly (readonly Pt[])[]) => fs.map((f) => f.map(([x, y]): Pt => [x * K, y * K + DY]));
const libre = [...entra([...HOJAS.flatMap((h) => h.mitades), ...frutos.map((p) => disco(...p, 1.5, 8)), TALLO]), ...GRANOS.map(([x, y]) => disco(x, y, 1.6, 8)), ...UNION, caja(-29, -29, 19, 10), caja(-29, -29, 9, 18)];

export default enRedondo({ order: 6, id: 'lug-machupicchu-cafe', name: 'Machu Picchu, el café', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => (r = azar(4), { bg: bg({ a: PASTA.crema }), layers: [
    ...campo(3, [-22.4, -22, 22.4, 11.6], libre, ['amarillo', 'ocre', 'turquesa', 'rojo'], 40, 0.6),
    ...pasta('Granos', 'ocre', GRANOS.map(([x, y, g]) => mueve(disco(0, 0, 1.7, 14, 1.2), x, y, g)), 0.4), ...incision('Raya del grano', null, 0.4, GRANOS.map(([x, y, g]) => mueve([[-1.6, 0.1], [-0.6, -0.25], [0.5, 0.25], [1.6, -0.1]], x, y, g))),
    ...achica([
      ...incision('Rama, filo', null, 1.7, [TALLO]), ...incision('Rama', 'ocre', 0.95, [TALLO]),
      ...pasta('Hojas, lámina', 'verde', HOJAS.map((h) => h.mitades[0])), ...pasta('Hojas, envés', 'turquesa', HOJAS.map((h) => h.mitades[1])), ...incision('Venas', null, 0.3, HOJAS.flatMap((h) => h.venas)),
      ...pasta('Cerezas', 'rojo', frutos.filter((_, i) => !verde(i) && !pinton(i)).map(cereza), 0.5), ...pasta('Cerezas pintonas', 'amarillo', frutos.filter((_, i) => pinton(i)).map(cereza), 0.5), ...pasta('Cerezas verdes', 'verde', frutos.filter((_, i) => verde(i)).map(cereza), 0.5),
      ...pasta('Ombligos', 'negro', frutos.map(([x, y]) => disco(x + r(-0.2, 0.2), y + 0.75, 0.32, 6)), 0), ...incision('Luz de la cereza', 'crema', 0.3, frutos.map(([x, y]): Pt[] => [[x - 0.7, y + 0.1], [x - 0.5, y - 0.6], [x - 0.05, y - 0.9]])),
    ], K, 0, DY),
    ...mellas(21), ...union(),
    ...pie('Café', MADERA),
  ] }) });
