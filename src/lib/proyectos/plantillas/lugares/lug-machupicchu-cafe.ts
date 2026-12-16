// Machu Picchu, gastronomía: el café de Santa Teresa y Huadquiña (denominación de origen), al otro lado del cerro. Vaso de paneles
// verticales: al centro una rama con sus hojas opuestas y las cerezas apretadas en cada nudo; a los lados, columnas de cuadritos.
import { bg, type Template } from '../../../botones/templates/kit';
import { azar, type Pt } from './_dibujo';
import { MADERA, PASTA, caja, campo, disco, incision, lamina, letras, mellas, mueve, pasta, tocapus, veta } from './_quero';
import { pie } from './_pie';

type Nudo = { p: Pt; hojas: ReturnType<typeof lamina>[]; frutos: Pt[] };
const nudo = (x: number, y: number, izq: Pt, der: Pt, w: number, frutos: Pt[]): Nudo => ({ p: [x, y], hojas: [lamina([x - 0.5, y], izq, w, 0.16), lamina([x + 0.5, y], der, w, 0.16)], frutos: frutos.map(([a, b]): Pt => [x + a, y + b]) });
const NUDOS = [
  nudo(0.4, 2.2, [-14.2, 6.6], [14.4, 5.2], 7, [[-2.6, 2.2], [0, 2.6], [2.6, 2.1], [-1.3, 4.1], [1.4, 4.3]]),
  nudo(-0.9, -5.4, [-14.6, -3.8], [13.6, -5.6], 6.6, [[-2.5, 1.9], [0.1, 2.5], [2.7, 1.9], [-1.2, 4.5]]),
  nudo(0.5, -12.4, [-12.6, -13.4], [13.6, -15.2], 5.8, [[-2.2, 1.8], [0.2, 2.3], [2.5, 1.5]]),
];
const PUNTA = [lamina([0.2, -17.4], [-6.6, -23], 3.2, 0.08), lamina([0.6, -17.4], [6.4, -23.4], 3.2, 0.08)];
const TALLO: Pt[] = [[1.4, 9.6], [0.4, 2.2], [-0.9, -5.4], [0.5, -12.4], [0.4, -17.6]];
const HOJAS = [...NUDOS.flatMap((q) => q.hojas), ...PUNTA], frutos = NUDOS.flatMap((q) => q.frutos), r = azar(4);
const cereza = ([x, y]: Pt): Pt[] => disco(x, y, 1.34, 12, 1.5), verde = (i: number) => [4, 8, 10, 11].includes(i), pinton = (i: number) => [2, 7].includes(i);
// el grano: media almendra con su raya
const granos = Array.from({ length: 8 }, (_, i): [number, number, number] => [-13.3 + i * 3.8, 10.9, i % 2 ? 62 : 118]);
const columna = (x: number, t: number[]) => t.map((q, i) => [x, -28.8 + i * 4.4, q] as const);

export default { order: 6, id: 'lug-machupicchu-cafe', name: 'Machu Picchu, el café', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: MADERA }), layers: [
    ...veta(8), ...pasta('Franjas de la orilla', 'rojo', [caja(-29, -29, 6.6, 58), caja(22.4, -29, 6.6, 58)]), ...pasta('Panel del medio', 'crema', [caja(-17, -29, 34, 37.8)]),
    ...tocapus('Tocapus', [...columna(-21.9, [4, 2, 0, 3, 1, 5, 4, 2, 0, 3, 1, 5]).slice(3), ...columna(17.5, [1, 5, 3, 4, 2, 0, 1, 5, 3, 4, 2, 0])], 4.4),
    ...campo(3, [-16.4, -23.6, 16.4, 8.2], [...HOJAS.flatMap((h) => h.mitades), ...frutos.map((p) => disco(...p, 1.5, 8)), TALLO, caja(-29, -29, 14.2, 13.6)], ['amarillo', 'ocre', 'turquesa'], 22, 0.6),
    ...incision('Rama, filo', null, 1.7, [TALLO]), ...incision('Rama', 'ocre', 0.95, [TALLO]),
    ...pasta('Hojas, lámina', 'verde', HOJAS.map((h) => h.mitades[0])), ...pasta('Hojas, envés', 'turquesa', HOJAS.map((h) => h.mitades[1])), ...incision('Venas', null, 0.3, HOJAS.flatMap((h) => h.venas)),
    ...pasta('Cerezas', 'rojo', frutos.filter((_, i) => !verde(i) && !pinton(i)).map(cereza), 0.5), ...pasta('Cerezas pintonas', 'amarillo', frutos.filter((_, i) => pinton(i)).map(cereza), 0.5), ...pasta('Cerezas verdes', 'verde', frutos.filter((_, i) => verde(i)).map(cereza), 0.5),
    ...pasta('Ombligos', 'negro', frutos.map(([x, y]) => disco(x + r(-0.2, 0.2), y + 0.75, 0.32, 6)), 0), ...incision('Luz de la cereza', 'crema', 0.3, frutos.map(([x, y]): Pt[] => [[x - 0.7, y + 0.1], [x - 0.5, y - 0.6], [x - 0.05, y - 0.9]])),
    ...pasta('Franja de los granos', 'guinda', [caja(-17, 8.8, 34, 4.2)]),
    ...pasta('Granos', 'amarillo', granos.map(([x, y, g]) => mueve(disco(0, 0, 1.55, 14, 1.1), x, y, g)), 0), ...incision('Raya del grano', null, 0.4, granos.map(([x, y, g]) => mueve([[-1.5, 0.1], [-0.6, -0.22], [0.5, 0.22], [1.5, -0.1]], x, y, g))),
    ...mellas(21), ...letras('MACHU', 0, 14.1, 3.9, 'crema'), ...letras('PICCHU', 0, 19, 3.9, 'rojo'),
    ...pie('Café', PASTA.crema, { cantonera: PASTA.rojo, filo: MADERA }),
  ] }) } satisfies Template;
