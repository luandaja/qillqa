// Tacna, turismo: el Arco Parabólico del Paseo Cívico, de cantería rosada, con Bolognesi a la izquierda y Grau a la derecha, cada uno en su
// pedestal, por delante y por fuera de los pies del arco. Está picado sobre un bloque de Miculla: alrededor quedan, más viejos y más oscuros,
// el que lleva culebras en los brazos, dos que bailan y un camélido.
import { bg, type Template } from '../../../botones/templates/kit';
import { type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { BAILA, CAMELIDO, QUIETO, ROCA, SURCO, culebra, figura, grieta, panel, persona, pon, trazo } from './_miculla';

const CIMA = -22, PIE = 10, fuera = (y: number) => 11.6 * Math.sqrt((y - CIMA) / (PIE - CIMA)), dentro = (y: number) => 8.4 * Math.sqrt(Math.max(0, y - CIMA - 2) / (PIE - CIMA - 2));
const paso = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + (b - a) * (i / k) ** 2);
const FUERA = paso(CIMA, PIE, 12), DENTRO = paso(CIMA + 2, PIE, 12);
const ARCO: Pt[] = [...[...FUERA].reverse().map((y): Pt => [-fuera(y), y]), ...FUERA.slice(1).map((y): Pt => [fuera(y), y]), ...[...DENTRO].reverse().map((y): Pt => [dentro(y), y]), ...DENTRO.slice(1).map((y): Pt => [-dentro(y), y])];
const JUNTAS: Pt[][] = [-18.6, -14.6, -10, -5, 0.2].flatMap((y) => [-1, 1].map((k) => trazo([[k * (dentro(y + 0.9) - 0.3), y + 0.9, 1], [k * (fuera(y) + 0.3), y, 1]], 0.34)));
// héroe de pie: casaca larga, hombreras, brazos a los lados
const HEROE: Pt[][] = [figura([[-0.8, -7.6], [0, -8.4], [0.8, -7.6], [0.55, -6.5], [-0.55, -6.5]]), figura([[-0.5, -6.7, 1], [0.5, -6.7, 1], [1.9, -6.1], [2.1, -3.6], [1.5, -3.1, 1], [1.6, -1.4, 1], [0.9, -1.3, 1], [1, 0, 1], [0.15, 0, 1], [0, -1.2, 1], [-0.15, 0, 1], [-1, 0, 1], [-0.9, -1.3, 1], [-1.6, -1.4, 1], [-1.5, -3.1, 1], [-2.1, -3.6], [-1.9, -6.1]], 2)];
const heroe = (x: number) => HEROE.map((f) => pon(f, { x, y: 7.2, s: 1.02 })), caja = (x0: number, y0: number, x1: number, y1: number): Pt[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

const pieza = () => {
  const m = panel(ROCA.azul, 77, 1, 6);
  m.caras([{ tono: 1, f: [[-28, -28], [4, -28], [-5, -24.4], [-14, -20], [-19.6, -15.4], [-28, -13]] }, { tono: 2, f: [[28, -7], [24.4, -4], [22.8, 2], [23.4, 9], [20, 13.9], [28, 14.4]] }, { tono: 2, f: [[-28, 22], [-8, 24.6], [12, 23.4], [28, 25], [28, 28], [-28, 28]] }], [grieta([[-28, 13.2], [-6, 14.5], [11, 13.4], [28, 14.4]], 0.7), grieta([[-28, -13], [-19.6, -15.4], [-14, -20], [-5, -24.4], [4, -28]], 0.45)]);
  const brazos: Nodo[][] = [[[-2.6, -6.7], [-3.9, -8.8, 1]], [[2.6, -6.7], [3.9, -8.8, 1]]];
  m.pica('Bailarín de las culebras', SURCO.ocre, [...persona(brazos, QUIETO, [-1, 1]), culebra(-3.9, -8.9, 9, 0.7, 3, 0.8), culebra(3.9, -8.9, 9, 0.7, 3, 0.8, -1)].map((f) => pon(f, { x: -15.9, y: -3.9, s: 0.98 })), { borde: 0.06, grano: 0.5, golpe: 0.62 });
  m.pica('Camélidos viejos', SURCO.naranja, [{ x: 14.8, y: -5.4, s: 0.76, espejo: true }].flatMap((s) => CAMELIDO.map((f) => pon(f, s))), { borde: 0.06, grano: 0.5, golpe: 0.7 });
  m.pica('Bailarines', SURCO.naranja, [-1, 1].flatMap((k) => persona([[[1.6, -5.6], [2.9, -7.2, 1]], [[-1.8, -6], [-2.8, -4.4, 1]]], BAILA, [0.6]).map((f) => pon(f, { x: 3 * k - 0.1, y: 5.2, s: 0.76 }))), { borde: 0.05, grano: 0.45, golpe: 0.62 });
  m.pica('Arco', SURCO.crema, [ARCO], { grano: 0.9, borde: 0.1 }).reserva('Juntas de cantería', JUNTAS);
  m.pica('Bolognesi y Grau', SURCO.crema, [...heroe(-14.6), ...heroe(14.6)], { grano: 0.4, borde: 0.05, golpe: 0.7 });
  m.pica('Pedestales y gradas', SURCO.ocre, [caja(-17.4, 7.7, -12.1, 9.9), caja(12.1, 7.7, 17.4, 9.9), caja(-2.4, 7.5, 2.4, 9.9), caja(-19.4, 10.6, 19.4, 11.8)], { grano: 0.6, borde: 0.08, golpe: 0.8 });
  return m.tacna().capas();
};
export default { order: 21, id: 'lug-tacna-arco', name: 'Tacna, el Arco Parabólico', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: ROCA.azul[0] }), layers: [...pieza(), ...pie('Arco Parabólico', SURCO.crema[0], { esquina: 'arriba-derecha' })] }) } satisfies Template;
