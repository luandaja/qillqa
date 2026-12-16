// Machu Picchu, flora: el wakanki (Masdevallia veitchiana), la orquídea naranja de los muros; su nombre quiere decir «llorarás».
// Vaso de una sola superficie: una única especie, erguida y repetida sobre la línea de abajo, como las flores de los queros.
// Una flor por tallo, tres sépalos soldados (el de arriba chico y de cola larga), boca angosta y hojas en cinta.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Pt } from './_dibujo';
import { achica } from './_bordado';
import { MADERA, PASTA, caja, campo, curva, disco, incision, mellas, mueve, pasta, rombo, union, UNION, veta } from './_quero';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const CORONA = curva([-3.4, -0.2, 1], [-3, -2.6], [-1.5, -5], [-0.5, -8.6], [0.4, -14.6, 1], [0.6, -8.6], [1.6, -5], [3, -2.6], [3.4, -0.2, 1], [0, -1.6]);
const LADO = curva([-0.22, 1.6, 1], [-2.2, 0.6], [-4.6, 0.2], [-7.2, 1.6], [-8.6, 4.6], [-8, 7.8], [-6.2, 10], [-5.6, 12], [-6.6, 15.2, 1], [-4.4, 12.8], [-2.8, 11], [-0.22, 9.4, 1]);
// la mitad de adentro de cada sépalo, la que da a la costura
const DENTRO = curva([-0.22, 2.2, 1], [-2.6, 1.9], [-4.2, 3.6], [-4.6, 6.2], [-3.4, 8.6], [-0.22, 8.8, 1]), LENGUA = curva([-1.1, -2.4], [-0.45, -5], [0.15, -7.8, 1], [0.6, -5], [1.1, -2.4], [0, -2]);
const PECAS: Pt[] = [[-5, 1.7], [-6.6, 2.8], [-5.9, 4.5], [-7.4, 5], [-6, 6.6], [-6.8, 7.8], [-5, 8.8], [-3.6, 10]], ROCIO: Pt[] = [[-1.7, 3.6], [-3, 4.6], [-1.9, 5.5], [-3.2, 6.7], [-1.8, 7.5]];
const dos = (f: readonly Pt[]): Pt[][] => [[...f], f.map(([x, y]): Pt => [-x, y])];
const FLORES: [number, number, number, number][] = [[0, -6.8, 0, 0.96], [-15.2, -0.4, -7, 0.56], [15.4, 1.4, 8, 0.52]];
const en = (fs: readonly (readonly Pt[])[], cuales = FLORES) => cuales.flatMap(([x, y, g, s]) => fs.map((f) => mueve(f, x, y, g, s)));
const tallo = (...n: Pt[]): Pt[] => contorno(n, true, 4), TALLOS = [tallo([0, -1.6], [0.4, 5], [0.2, 14]), tallo([-14.9, 2.6], [-12.4, 8.4], [-9.4, 14]), tallo([15, 4], [12.8, 9], [9.6, 14])];
const cinta = (x: number, px: number, py: number, w: number): [Pt[], Pt[]] => { const eje = contorno([[x, 14.2], [x + (px - x) * 0.35, 14.2 + (py - 14.2) * 0.55], [px, py]], true, 6), lado = (l: number): Pt[] => eje.map(([u, v], i): Pt => { const t = i / (eje.length - 1), [a, b] = eje[Math.max(0, i - 1)], [c, d] = eje[Math.min(eje.length - 1, i + 1)], L = Math.hypot(c - a, d - b) || 1, k = l * w * (0.3 + 0.9 * t) * Math.sqrt(1 - t ** 5) * 0.5; return [u - ((d - b) / L) * k, v + ((c - a) / L) * k]; }); return [[...lado(-1), ...[...eje].reverse()], [...lado(1), ...[...eje].reverse()]]; };
const HOJAS = [cinta(-12.6, -20.8, 8, 3), cinta(-6.4, -8.4, 5, 3.6), cinta(-2.4, -4, 9.6, 2.8), cinta(3, 4.4, 8.6, 3), cinta(6.8, 9.6, 5.8, 3.4), cinta(12.8, 20.8, 8.8, 3)];
/** El dibujo entra entre las uniones y nace del zócalo. */
const K = 0.88, entra = (fs: readonly (readonly Pt[])[]) => fs.map((f) => f.map(([x, y]): Pt => [x * K, y * K]));
const libre = [...entra([...en([CORONA, ...dos(LADO)]), ...HOJAS.flat(), ...TALLOS]), ...UNION, caja(-29, -29, 20, 9), caja(-29, -29, 9, 20)];

export default enRedondo({ order: 6, id: 'lug-machupicchu-wakanki', name: 'Machu Picchu, el wakanki', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: MADERA }), layers: [
    ...veta(17), ...campo(31, [-22.6, -22, 22.6, 11.6], libre, ['amarillo', 'crema', 'turquesa', 'rojo'], 44, 0.62),
    ...achica([
      ...incision('Tallos, filo', null, 1.5, TALLOS), ...incision('Tallos', 'verde', 0.8, TALLOS), ...pasta('Hojas, un lado', 'verde', HOJAS.map((h) => h[0])), ...pasta('Hojas, otro lado', 'turquesa', HOJAS.map((h) => h[1])),
      ...pasta('Sépalos', 'rojo', en([CORONA, ...dos(LADO)]), 0.5), ...pasta('Púrpura de adentro', 'guinda', en(dos(DENTRO)), 0.3), ...pasta('Lengüeta', 'amarillo', en([LENGUA]), 0.3),
      ...pasta('Pecas', 'amarillo', en([...PECAS, ...ROCIO].flatMap((p) => dos(rombo(p[0], p[1], 0.36, 0.5)))), 0),
      ...pasta('Boca', 'negro', en([disco(0, 0.1, 1.9, 14, 1.75)]), 0.3), ...pasta('Columna', 'crema', en([curva([-0.8, -0.6], [0, -1.2], [0.8, -0.6], [0.4, 0.8], [0, 1.4, 1], [-0.4, 0.8])]), 0.2),
    ], K),
    ...mellas(9), ...union(),
    ...pie('Orquídea wakanki', PASTA.crema),
  ] }) });
