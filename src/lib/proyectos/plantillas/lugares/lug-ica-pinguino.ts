// Ica, fauna: el pingüino de Humboldt (Spheniscus humboldti) de Paracas y Ballestas, repetido como en el campo de un manto: a tresbolillo,
// con los colores rotando en diagonal y una fila de pie y otra de cabeza, que aquí es la que se zambulle. La herradura negra del pecho, la
// cinta clara que rodea la cara y la piel rosada del pico son las señas de la especie; en el vientre, la anchoveta que acaba de comer.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Nodo, Pt } from './_dibujo';
import { contorno } from './_dibujo';
import { pie } from './_pie';
import { LANA as L, figura, manto, pon, type Lana, type Sitio } from './_paracas';

const CUERPO = figura([[0.2, -8], [1.9, -7.5], [2.7, -6.2], [2.3, -4.6], [3.3, -2.9], [4.2, 0.2], [4, 3.6], [2.6, 6], [0, 6.8], [-2.7, 6.1], [-4.1, 3.6], [-4.3, 0.2], [-3.4, -2.8], [-2.1, -4.6], [-2, -6.4], [-1.1, -7.6]], 3);
const VIENTRE = figura([[0.5, -3.5], [2.2, -2.5], [3.1, 0.2], [3, 3.2], [1.8, 5.2], [0.2, 5.8], [-1.6, 5.1], [-2.8, 3], [-2.8, 0.2], [-1.6, -2.4]], 3);
const PICO = figura([[2.2, -7.1, 1], [3.7, -6.9], [4.9, -6], [4.9, -5.1, 1], [4, -5.3], [2.5, -5, 1]], 3), CARNE = figura([[2, -7, 1], [3.1, -6.9, 1], [2.9, -5.2, 1], [1.9, -5, 1]], 2);
const ALA_I = figura([[-3.3, -2.9, 1], [-5.4, -1.2], [-6.9, 1.6], [-7.2, 3.6], [-6.3, 3.4], [-5, 1.6], [-4.1, -0.2, 1]], 3), ALA_D = figura([[3.3, -2.9, 1], [5.4, -1.2], [6.9, 1.6], [7.2, 3.6], [6.3, 3.4], [5, 1.6], [4.1, -0.2, 1]], 3);
const PLUMAS: Pt[][] = [-1, 1].flatMap((k) => [[4.9, -0.7, 5.6, -1.2], [5.3, 0.6, 6.2, 0], [5.8, 1.8, 6.7, 1.3]].map(([a, b, c, d]): Pt[] => [[a * k, b], [c * k, d]]));
const PIE = (x: number) => figura([[x - 0.6, 5.8, 1], [x + 0.6, 5.8, 1], [x + 0.8, 6.8], [x + 1.6, 7.6], [x + 1.3, 8.1], [x + 0.65, 7.5, 1], [x + 0.4, 8.2], [x - 0.2, 8.2], [x - 0.45, 7.5, 1], [x - 1.1, 8.1], [x - 1.4, 7.6], [x - 0.8, 6.8]], 2);
const HERRADURA = contorno([[-1.7, 4.2], [-1.9, 1.4], [-1, -1.2], [0.4, -2], [1.6, -1.2], [2.3, 1.4], [2.2, 4.2]] as Nodo[], true, 3), CARA = contorno([[2.1, -7.3], [0.6, -7.1], [-0.8, -6.3], [-0.9, -5], [0.4, -4.1], [2, -4.4]] as Nodo[], true, 3);
const PEZ = figura([[0.2, -0.4], [0.9, 0.8], [0.8, 2], [0.25, 3.2, 1], [0.9, 4.3, 1], [-0.5, 4.3, 1], [0.1, 3.2, 1], [-0.5, 2], [-0.6, 0.8]], 3);

/** Cuatro juegos de lana: [cuerpo, pico y patas, anchoveta]. */
const JUEGOS: readonly (readonly [Lana, Lana, Lana])[] = [[L.guinda, L.mostaza, L.celeste], [L.noche, L.oro, L.guinda], [L.oliva, L.oro, L.guinda], [L.morado, L.mostaza, L.oliva]];
const FILA: readonly (Sitio & { j: number })[] = [
  { x: -15.2, y: -11.8, s: 0.93, j: 0 }, { x: 0.4, y: -11.8, s: 0.93, j: 1 }, { x: 16, y: -11.8, s: 0.93, j: 2 },
  { x: -23.6, y: 5.7, s: 0.93, g: 180, j: 2 }, { x: -7.8, y: 5.7, s: 0.93, g: 180, j: 3 }, { x: 8, y: 5.7, s: 0.93, g: 180, j: 0 }, { x: 23.8, y: 5.7, s: 0.93, g: 180, j: 1 }];
const todos = (f: readonly Pt[], cuales = FILA) => cuales.map((s) => pon(f, s));

const pieza = () => {
  const m = manto();
  m.pano('Mar', L.salvia, [[-28, -28, 28, 14.6]], 0.95);
  m.pano('Borde', L.guinda, [[-28, 14.6, 28, 28]], 0.85).linea('Filo del borde', L.oro, 0.7, [[[-28, 14.5], [28, 14.5]]]).ica(19, [L.oro, L.crema, L.celeste], L.noche);
  for (const [k, l] of [L.oro, L.mostaza].entries()) { const s = FILA.filter(({ j }) => JUEGOS[j][1] === l); m.color(`Patas y picos ${k + 1}`, l, s.flatMap((p) => [PICO, PIE(-1.7), PIE(1.9)].map((f) => pon(f, p))), { liso: true, filo: L.noche[1], wf: 0.16 }); }
  JUEGOS.forEach(([l], j) => { const s = FILA.filter((p) => p.j === j); m.color(['Pingüinos guinda', 'Pingüinos añil', 'Pingüinos oliva', 'Pingüinos morados'][j], l, s.flatMap((p) => [ALA_I, ALA_D, CUERPO].map((f) => pon(f, p))), { filo: L.crema[0], wf: 0.22, paso: 0.95 }); });
  m.color('Vientres', L.crema, todos(VIENTRE), { luz: false, paso: 1 }).color('Piel del pico', L.rosa, todos(CARNE), { liso: true });
  m.linea('Cinta de la cara', L.crema, 0.62, todos(CARA));
  JUEGOS.forEach(([l], j) => m.linea('Herraduras', l, 0.7, todos(HERRADURA, FILA.filter((q) => q.j === j))));
  JUEGOS.forEach(([, , p], j) => { const s = FILA.filter((q) => q.j === j); m.linea('Plumas del ala', p, 0.7, s.flatMap((q) => PLUMAS.map((f) => pon(f, q)))).color('Anchovetas', p, todos(PEZ, s), { liso: true }); });
  m.punto('Ojos', L.oro, 1.15, todos([[1, -6]]).flat()).punto('Pupilas', L.noche, 0.5, todos([[1, -6]]).flat());
  return m.capas();
};
export default { order: 16, id: 'lug-ica-pinguino', name: 'Ica, el pingüino de Humboldt', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: L.salvia[0] }), layers: [...pieza(), ...pie('Pingüino de Humboldt', L.noche[0], { corre: 6 })] }) } satisfies Template;
