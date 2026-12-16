// Machu Picchu, turismo: la ciudadela como escena de quero. El Huayna Picchu en lajas de pasta, con su hombro largo a la derecha; el cerro
// chico a la izquierda; el morro del Intihuatana, los hastiales sin techo y los andenes. La escena va enmarcada, como en los vasos, por el
// arco iris que sale de la boca de dos felinos: acá, dos pumas de perfil que miran hacia afuera.
import { bg } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { achica, pasos } from './_bordado';
import { MADERA, PASTA, caja, campo, curva, disco, incision, mellas, mueve, pasta, rombo, union, UNION, veta } from './_quero';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const MEDIO_ARCO: Nodo[] = [[14.8, 5.5], [17.8, 5.2], [20.4, 3.6], [21.2, 0], [20.8, -5], [19, -11], [14.6, -16.4], [8.2, -19.9], [0, -20.9]];
const ARCO = pasos(contorno([...MEDIO_ARCO, ...MEDIO_ARCO.slice(0, -1).reverse().map(([x, y]): Nodo => [-x, y])], true, 8), 1.1);
const arco = (a: number, b: number): Pt[] => [...ARCO.map((p): Pt => [p.x + p.nx * a, p.y + p.ny * a]), ...[...ARCO].reverse().map((p): Pt => [p.x + p.nx * b, p.y + p.ny * b])];

// cabeza de puma de perfil: oreja redonda, frente curva, hocico corto, la quijada abierta
const PUMA: Pt[] = curva([-4.4, 6.2, 1], [-4.9, 2.4], [-4.6, -0.8], [-3.7, -2.6, 1], [-3.8, -4.4], [-2.6, -5.4], [-1.2, -4.8], [-0.8, -3.4, 1], [1, -3.2], [2.6, -2.3], [3.9, -1.6], [4.7, -0.9], [4.6, 0.2], [3.8, 0.7], [2, 0.8], [0.6, 2.1, 1], [2, 3.9], [3.3, 4], [3.5, 4.9], [2.2, 5.7], [0.6, 5.5], [0.4, 6.4, 1]);
const puma = (f: readonly Pt[]) => [mueve(f, 13.9, 3.6, -14, 1), mueve(f.map(([x, y]): Pt => [-x, y]), -13.9, 3.6, 14, 1)], todos = (fs: readonly (readonly Pt[])[]) => fs.flatMap(puma);
const OJO = curva([0.1, -0.5, 1], [0.9, -1.6], [2.4, -1.2, 1], [1.4, -0.4]), BIGOTES: Pt[][] = [[[2.4, -0.1], [0.2, 0.5]], [[2.5, 0.3], [0.5, 1.3]]], MANCHAS = [[-3, 0.6], [-1.6, 2], [-3.4, 3], [-1.9, 4.2], [-0.4, 4.2], [-3.4, 5.2]].map(([x, y]) => rombo(x, y, 0.46, 0.42));

// hastial sin techo, con su vano en trapecio y sus ventanas
const casa = (x: number, y: number, s = 1): Pt[] => mueve([[-2, 0], [-1.85, -2.9], [0, -5], [1.85, -2.9], [2, 0]], x, y, 0, s), vano = (x: number, y: number, s = 1): Pt[] => mueve([[-0.55, 0], [-0.38, -1.8], [0.38, -1.8], [0.55, 0]], x, y, 0, s), ventana = (x: number, y: number, s = 1): Pt[] => mueve([[-0.32, -2.7], [-0.22, -3.5], [0.22, -3.5], [0.32, -2.7]], x, y, 0, s);
type Casa = [number, number, number];
const FONDO: Casa[] = [[-0.6, 3.3, 1], [3.8, 2.7, 1.05], [8.2, 3.3, 1]], CERCA: Casa[] = [[1.2, 8.4, 1.32], [6.8, 8.4, 1.32]];
// andenes: la ladera se curva; cada grada es una franja de pasto y su muro de piedra
const loma = (x: number, y: number): number => y + (x * x) / 420;
const franja = (y: number, h: number): Pt[] => [...Array.from({ length: 19 }, (_, i): Pt => [-36 + i * 4, loma(-36 + i * 4, y)]), ...Array.from({ length: 19 }, (_, i): Pt => [36 - i * 4, loma(36 - i * 4, y + h)])];
const muro = (y: number, h: number, corre: number, par: number): Pt[][] => Array.from({ length: 22 }, (_, i) => i).filter((i) => i % 2 === par).map((i) => { const a = -36.8 + corre + i * 3.4, b = a + 3.4; return [[a, loma(a, y)], [b, loma(b, y)], [b, loma(b, y + h)], [a, loma(a, y + h)]] as Pt[]; });
// el morro del Intihuatana: gradas y, arriba, la piedra con su poste
const MORRO: Pt[][] = [[[-10.6, 8.6], [-10.4, 6.2], [-2.6, 6.2], [-2.4, 8.6]], [[-9.7, 6.2], [-9.5, 3.9], [-3.5, 3.9], [-3.3, 6.2]], [[-8.8, 3.9], [-8.6, 1.7], [-4.4, 1.7], [-4.2, 3.9]], [[-8, 1.7], [-7.8, -0.1], [-7.2, -0.1], [-7, -2.6], [-6, -2.8], [-5.7, -0.1], [-5.2, -0.1], [-5.1, 1.7]]];
// Huayna Picchu: pared a la izquierda, punta roma, hombro y lomo largo a la derecha
const PICO: Pt[][] = [
  [[-9.4, 3], [-7, -1.6], [-5.4, -6], [-4, -10.6], [-2.6, -14.2], [-2.8, -8], [-3.8, -2.4], [-4.4, 3]],
  [[-2.6, -14.2], [-1.2, -16.6], [0.3, -17.6], [0.9, -12], [0, -5], [-0.2, 3], [-4.4, 3], [-3.8, -2.4], [-2.8, -8]],
  [[0.3, -17.6], [1.8, -17.2], [3, -15], [4, -11.6], [4.2, -5.4], [4.6, 3], [-0.2, 3], [0, -5], [0.9, -12]],
  [[4, -11.6], [5.4, -10], [7.2, -9], [8.4, -6.2], [9.2, -2], [9.6, 3], [4.6, 3], [4.2, -5.4]],
  [[8.4, -6.2], [10.4, -4.2], [13, -2.4], [15, 0.4], [16.4, 3], [9.6, 3], [9.2, -2]]];
const CHICO: Pt[][] = [[[-17.4, 3], [-16.2, -1.6], [-14.6, -5.4], [-13, -7.4], [-12.8, -2], [-12.8, 3]], [[-13, -7.4], [-11.4, -5.8], [-9.8, -2], [-8, 3], [-12.8, 3], [-12.8, -2]]];
// monte que trepa por las lajas
const MONTE: Pt[][] = ([[-6, -2.4, 20], [-4.2, -8.4, 18], [-1, -12.6, 6], [-1.8, -7, 10], [-2.4, -1.4, 8], [2.2, -14, -8], [2.4, -9, 0], [2, -4.4, 0], [6, -7.4, -10], [6.6, -3, -8], [11, -1.8, -30], [-14.6, -2.6, 16], [-11.6, -3.4, -14]] as Casa[]).flatMap(([x, y, g]) => [mueve([[-0.5, -1.1], [-0.5, 0.7]], x, y, g), mueve([[0.4, -0.6], [0.4, 1.2]], x, y, g)]);
/** El dibujo entra entre las uniones. */
const K = 0.82, DY = -0.5, entra = (fs: readonly (readonly Pt[])[]) => fs.map((f) => f.map(([x, y]): Pt => [x * K, y * K + DY]));
const CIELO = [...entra([arco(-1.8, 1.8), ...PICO, ...CHICO, ...puma(PUMA)]), ...UNION];

export default enRedondo({ order: 6, id: 'lug-machupicchu-ciudadela', name: 'Machu Picchu, la ciudadela', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: MADERA }), layers: [
    ...veta(3),
    ...campo(5, [-15, -15.4, 15, -0.6], CIELO, ['crema', 'amarillo', 'rojo', 'turquesa'], 20, 0.7),
    ...campo(26, [-22.4, -22, 22.6, -3], [entra([ARCO.map((p): Pt => [p.x + p.nx * 1.5, p.y + p.ny * 1.5])])[0], ...UNION, caja(-29, -29, 22, 14), caja(-29, -29, 12, 30)], ['amarillo', 'crema', 'rojo'], 16, 0.5).map((l) => ({ ...l, name: l.name + ', de afuera' })),
    ...achica([
      ...pasta('Arco turquesa', 'turquesa', [arco(0.5, 1.55)], 0.32), ...pasta('Arco rojo', 'rojo', [arco(-0.55, 0.5)], 0.32), ...pasta('Arco amarillo', 'amarillo', [arco(-1.6, -0.55)], 0.32),
      ...pasta('Lajas verdes', 'verde', [PICO[1], PICO[3], CHICO[0]]), ...pasta('Lajas ocres', 'ocre', [PICO[0], PICO[4], CHICO[1]]), ...pasta('Lajas turquesas', 'turquesa', [PICO[2]]), ...incision('Monte', null, 0.36, MONTE),
      ...pasta('Hastiales del fondo', 'ocre', FONDO.map((c) => casa(...c)), 0.5), ...pasta('Morro del Intihuatana', 'amarillo', MORRO), ...pasta('Hastiales', 'crema', CERCA.map((c) => casa(...c)), 0.6),
      ...pasta('Vanos', 'negro', [...FONDO.map((c) => ventana(...c)), ...CERCA.flatMap((c) => [vano(...c), ventana(...c)])], 0),
      ...pasta('Pasto', 'verde', [franja(8.4, 1.1), franja(10.9, 1.1), franja(13.4, 4)]), ...pasta('Piedra clara', 'crema', [...muro(9.5, 1.4, 0, 0), ...muro(12, 1.4, 1.7, 1)], 0.36), ...pasta('Piedra ocre', 'ocre', [...muro(9.5, 1.4, 0, 1), ...muro(12, 1.4, 1.7, 0)], 0.36),
      ...pasta('Pumas', 'rojo', puma(PUMA), 0.6), ...pasta('Oreja por dentro', 'guinda', puma(curva([-3, -3], [-3.1, -4.1], [-2.4, -4.6], [-1.7, -4.1], [-1.6, -3.2])), 0), ...pasta('Ojos y colmillos', 'crema', [...puma(OJO), ...todos([[[3.7, 0.6], [2.8, 0.7], [3.4, 1.7]], [[3.1, 4], [2.3, 3.9], [2.5, 3]]])], 0.2),
      ...pasta('Pupilas, nariz y manchas', 'negro', [...puma(disco(1.4, -1, 0.42, 8)), ...puma([[4, -1.5], [4.8, -0.9], [4.6, -0.2], [4, -0.6]]), ...todos(MANCHAS)], 0), ...incision('Bigotes', 'crema', 0.24, todos(BIGOTES)),
    ], K, 0, DY),
    ...mellas(7), ...union(),
    ...pie('La ciudadela', PASTA.crema, { corre: 1.4 }),
  ] }) });
