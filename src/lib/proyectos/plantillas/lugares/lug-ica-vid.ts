// Ica, gastronomía: la uva y la botija del pisco. La botija es la de las bodegas iqueñas: de bala, sin asas, de boca angosta. La vid sale de ella como
// los apéndices que nacen de las figuras en los mantos: una cinta con dientes que se dobla y termina en otra figura, aquí el racimo y la hoja.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { LANA as L, cinta, dientes, disco, figura, manto, pon, zigzag, type Lana } from './_paracas';

const par = (f: readonly Pt[]): Pt[] => f.map(([x, y]): Pt => [-x, y]), ambos = (fs: readonly (readonly Pt[])[]) => fs.flatMap((f) => [f, par(f)]);
const BOTIJA = figura([[-1.6, -11.2, 1], [-1.9, -12.6], [0, -13], [1.9, -12.6], [1.6, -11.2, 1], [2, -9.8], [4.6, -6.6], [6.3, -1], [6.7, 5], [6, 10], [4.6, 12.4, 1], [-4.6, 12.4, 1], [-6, 10], [-6.7, 5], [-6.3, -1], [-4.6, -6.6], [-2, -9.8]], 4);
const FAJA = (y0: number, y1: number, a: number, b: number): Pt[] => [[-a, y0], [a, y0], [b, y1], [-b, y1]];
const SARMIENTO: Nodo[] = [[0.4, -12.6], [2.6, -16], [8, -18.2], [13.8, -17], [17.2, -12.8], [16.6, -8.8], [14.4, -6.4]], EJE = contorno(SARMIENTO, true, 5);
const ZARCILLO = contorno([[16.9, -9.4], [20, -9.2], [20.6, -6.6], [18.9, -6], [18.6, -7.4]] as Nodo[], true, 4);
const HOJA = figura([[0, 0, 1], [-2.6, 0.9], [-4.7, -0.6, 1], [-3.6, -2.2], [-5.2, -5, 1], [-2.6, -5], [-1.6, -5.6, 1], [0, -8.2, 1], [1.6, -5.6, 1], [2.6, -5], [5.2, -5, 1], [3.6, -2.2], [4.7, -0.6, 1], [2.6, 0.9]], 3);
const NERVIO: Pt[][] = [[[0, 0], [0, -6.6]], [[0, -0.6], [-3.9, -4.2]], [[0, -0.6], [3.9, -4.2]], [[0, -0.2], [-3.4, -0.5]], [[0, -0.2], [3.4, -0.5]]];
const HOJAS = [{ x: 9.9, y: -14.9, g: 186, s: 0.86 }], CABITOS: Pt[][] = [[[10, -18], [9.9, -14.5]], [[14.7, -7.2], [14.7, -3.4]]];
// racimo: filas de 4, 3, 4, 3, 2 y 1
const RACIMO: Pt[] = [[-3.6, 0], [-1.2, -0.4], [1.2, -0.4], [3.6, 0], [-2.4, 2], [0, 1.8], [2.4, 2], [-3.3, 4], [-1.1, 4], [1.1, 4], [3.3, 4], [-2.1, 6.1], [0, 6.1], [2.1, 6.1], [-1.1, 8.2], [1.1, 8.2], [0, 10.2]];
const K = 1.16, uvas = (x: number, y: number, r: number) => RACIMO.map(([u, v]) => disco(x + u * K, y + v * K, r, 10));

const pieza = () => {
  const m = manto();
  m.pano('Tela', L.noche, [[-28, -28, 28, 28]], 1.1);
  m.pano('Borde', L.oliva, [[-28, 14.2, 28, 28]]).linea('Filo del borde', L.guinda, 0.7, [[[-28, 14.2], [28, 14.2]]]).ica(18.75, [L.crema, L.oro, L.rosa], L.noche);
  m.color('Sarmiento', L.oliva, ambos([cinta(SARMIENTO, 1.7)]), { eje: [EJE, par(EJE)], luz: false, filo: L.salvia[0], wf: 0.18 });
  m.color('Dientes del sarmiento', L.salvia, ambos(dientes(EJE, 1.7, 1.6).slice(3, -1)), { liso: true }).color('Sarmiento por dentro', L.salvia, ambos([cinta(SARMIENTO, 0.5)]), { liso: true });
  m.linea('Cabitos', L.oliva, 1, ambos(CABITOS));
  m.linea('Zarcillos', L.oro, 0.55, ambos([ZARCILLO]));
  m.color('Hojas', L.salvia, ambos(HOJAS.map((s) => pon(HOJA, s))), { filo: L.noche[0], wf: 0.3 }).linea('Nervios', L.oliva, 0.5, ambos(HOJAS.flatMap((s) => NERVIO.map((f) => pon(f, s)))));
  const juegos: readonly [string, Lana, Lana, number][] = [['Uva quebranta', L.guinda, L.rosa, -14.7], ['Uva italia', L.oro, L.oliva, 14.7]];
  for (const [nombre, l, centro, x] of juegos) { m.color(nombre, l, uvas(x, -2.8, 1.46), { filo: L.crema[0], wf: 0.2, liso: true }); m.punto(`${nombre}, ojo`, centro, 1.2, RACIMO.map(([u, v]): Pt => [x + u * K, v * K - 2.8])); }
  m.color('Botija', L.mostaza, [BOTIJA], { filo: L.crema[0], wf: 0.3 });
  m.color('Fajas de la botija', L.guinda, [FAJA(-3.4, -0.4, 5.5, 6.3), FAJA(6.4, 9.4, 6.5, 6.1)], { luz: false, paso: 0.75 }).color('Faja del medio', L.celeste, [FAJA(0.2, 5.8, 6.4, 6.6)], { luz: false });
  m.linea('Zigzag', L.crema, 0.5, [zigzag([-5, -1.2], [5.2, -1.2], 6, -1.3), zigzag([-5.8, 8.6], [5.6, 8.6], 7, -1.3)]);
  m.color('Racimo menor', L.guinda, RACIMO.slice(0, 14).map(([u, v]) => disco(u * 0.62, 1.4 + v * 0.56, 0.62, 8)), { liso: true, filo: L.crema[0], wf: 0.12 });
  return m.capas();
};
export default { order: 16, id: 'lug-ica-vid', name: 'Ica, la uva y la botija', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: L.noche[0] }), layers: [...pieza(), ...pie('Uva y botija de pisco', L.crema[0], { corre: 4 })] }) } satisfies Template;
