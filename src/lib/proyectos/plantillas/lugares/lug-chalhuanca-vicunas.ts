// Chalhuanca, fauna: las vicuñas de la puna de Aymaraes (Cotaruse), pintadas como en los abrigos: en fila, de perfil, mancha llena. Cuello
// delgado casi parado, orejas en punta, lomo recto y, en blanco, el mechón largo del pecho y la panza, que es lo que la distingue.
import { bg, type Template } from '../../../botones/templates/kit';
import { PARED, pared, poner, TAKU, VICUNA, VICUNA_LEJOS, VICUNA_PECHO } from './_taku';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';

const { granate, rojo, naranja, blanco } = TAKU;

export default { order: 2, id: 'lug-chalhuanca-vicunas', name: 'Chalhuanca, las vicuñas', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pared(PARED.crema, 11);
    p.fondo([[-16, -16, 16, 9, 1], [18, 4, 12, 9, 1]], [[-24, -29, 34, 1.8], [2, -29, 22, 2.4], [5, -29, 15, 1.4]], [[[-30, 12.4], [-16, 14], [-4, 13.2], [10, 14.6], [30, 12.6]], [[22, -30], [20.6, -22], [23, -15], [30, -11]]]);
    const v = (n: string, x: number, y: number, s: number, c: string, lejos: string, k: number) => {
      const en = (f: readonly Nodo[]) => poner(f, x, y, s);
      p.dedadas(`${n}, patas de atrás`, lejos, VICUNA_LEJOS.map((e) => [en(e), 1.6 * s, 0.2])).mancha(n, c, [en(VICUNA)], 0.11 * Math.sqrt(s), s > 0.6 ? 0.75 : 0.5);
      p.gasta(`${n}, descascarado`, en([[-11, -4], [4, -4.4], [8, -10], [9.4, -10], [8, 0], [2, 2], [-10, 3]]), k, 0.05, s > 0.6 ? 0.9 : 0.4);
      p.dedadas(`${n}, panza`, blanco, [[en([[-7, 2.6], [-1, 2.4], [5, 1.8]]), 1.5 * s, 0.3]]).mancha(`${n}, pecho`, blanco, [en(VICUNA_PECHO)], 0.06, 0.6);
    };
    v('Vicuña de arriba', -13.2, -6, 0.4, naranja, rojo, 8); v('Vicuña de abajo', -14.8, 7.7, 0.38, rojo, granate, 8);
    v('Vicuña grande', 7, 0.6, 0.95, granate, rojo, 34);
    p.yemas('Ojo', blanco, [[17.9, -14.6, 0.42]]);
    p.nombre(15.9, granate);
    return { bg: bg({ a: p.piedra }), layers: [...p.capas(), ...pie('Vicuñas de la puna', granate)] };
  } } satisfies Template;
