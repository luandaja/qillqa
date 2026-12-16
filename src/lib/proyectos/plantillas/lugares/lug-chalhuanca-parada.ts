// Chalhuanca, punto especial: no es un destino sino la parada en la ruta entre Lima y Cusco, después de cruzar la puna de las vicuñas.
// Pintado con tierra de color sobre la pared, como los abrigos de Apurímac: la carretera es una sola dedada larga que baja de los cerros,
// y el auto va chico, del porte en que esos pintores ponían a la gente al lado de los animales.
import { bg, type Template } from '../../../botones/templates/kit';
import { PARED, pared, poner, TAKU, VICUNA, VICUNA_LEJOS, VICUNA_PECHO, type Dedada } from './_taku';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';

const { granate, rojo, naranja, ocre, blanco, carbon, verde } = TAKU;
// la carretera, de los cerros al primer plano: angosta lejos, ancha cerca
const EJE: readonly [x: number, y: number, medio: number][] = [[-1.5, -10.4, 0.35], [-6, -8.6, 0.5], [-12, -6.6, 0.75], [-14.4, -4.4, 1], [-10, -2.2, 1.25], [-6, -0.2, 1.5], [-5, 2.5, 1.8], [-9.6, 5.4, 2.1], [-17, 8.4, 2.4], [-30, 11, 2.7]];
const lado = (s: number): Nodo[] => EJE.map(([x, y, m], i) => { const a = EJE[Math.max(0, i - 1)], b = EJE[Math.min(EJE.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - (s * m * (b[1] - a[1])) / l, y + (s * m * (b[0] - a[0])) / l]; });
const AUTO: Nodo[] = [[-4.4, 0.2, 1], [-4.5, -1.5], [-3.2, -1.9], [-2.2, -3.6], [1.2, -3.7], [2.6, -2], [4.3, -1.6], [4.5, 0.2, 1]];

export default { order: 2, id: 'lug-chalhuanca-parada', name: 'Chalhuanca, la parada', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pared(PARED.crema, 11), en = (f: readonly Nodo[]) => poner(f, 10.8, 0.2, 0.88), coche = (f: readonly Nodo[]) => poner(f, -15.4, 6.4, 0.92, true, -0.2);
    p.fondo([[-16, -18, 15, 8, 1], [18, 4, 12, 9, 1]], [[2, -29, 14, 2], [5, -29, 9, 1.2]], [[[-30, 13.4], [-16, 14.4], [-4, 13.8], [10, 14.8], [30, 13.4]]]);
    p.mancha('Carretera', carbon, [[...lado(1), ...lado(-1).reverse()]], 0.08, 0.8);
    p.dedadas('Carretera, línea', ocre, ([[[-12.6, -5.8], [-13.6, -4.8]], [[-9.6, -1.9], [-7.4, -0.9]], [[-5.2, 1.4], [-5.6, 3]]] as Nodo[][]).map((e): Dedada => [e, 0.5, 0.15]), 0.03);
    // cerros: una dedada por cada lomo
    const cerro = (dy: number): Nodo[] => [[-30, -8 + dy], [-22, -10.4 + dy], [-14, -13.6 + dy], [-6, -12 + dy], [2, -15 + dy], [10, -12.4 + dy], [19, -14.6 + dy], [30, -10.4 + dy]];
    for (const [c, dy] of [[naranja, 0], [ocre, 2.1], [verde, 4.2]] as const) p.dedadas(`Cerros, ${c}`, c, [[cerro(dy), 1.9, 0.4] as Dedada], 0.14);
    // el auto, en la curva de adelante
    p.mancha('Auto', rojo, [coche(AUTO)], 0.07, 0.6).mancha('Auto, lunas', blanco, [coche([[-1.9, -2.9], [-0.5, -3], [-0.5, -1.9], [-2.5, -1.9]]), coche([[0.2, -3], [1, -2.9], [1.8, -1.9], [0.2, -1.9]])], 0.04, 0.5);
    const ruedas = coche([[-2.6, 0.3], [2.7, 0.3]]); p.yemas('Ruedas', granate, ruedas.map(([x, y]) => [x, y, 1.15] as const)).yemas('Ruedas, centro', blanco, ruedas.map(([x, y]) => [x, y, 0.4] as const));
    // la vicuña que se queda mirando
    p.dedadas('Vicuña, patas de atrás', rojo, VICUNA_LEJOS.map((e): Dedada => [en(e), 1.5, 0.2])).mancha('Vicuña', granate, [en(VICUNA)]);
    p.gasta('Vicuña, descascarado', en([[-11, -4], [4, -4.4], [8, -10], [9.4, -10], [8, 0], [2, 2], [-10, 3]]), 30, 0.05, 0.9);
    p.dedadas('Vicuña, panza', blanco, [[en([[-7, 2.6], [-1, 2.4], [5, 1.8]]), 1.4, 0.3]]).mancha('Vicuña, pecho', blanco, [en(VICUNA_PECHO)], 0.06, 0.6);
    p.yemas('Ojo', blanco, [[20.9, -13.9, 0.4]]);
    p.nombre(15.9, granate);
    return { bg: bg({ a: p.piedra }), layers: [...p.capas(), ...pie('Parada entre Lima y Cusco', granate, { corre: 9.5 })] };
  } } satisfies Template;
