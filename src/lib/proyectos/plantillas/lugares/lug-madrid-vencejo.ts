// Madrid, fauna: el vencejo común (Apus apus). Llega a las ciudades a finales de abril y cría en los huecos de los edificios, a cierta altura
// (MITECO, Timanfaya); para la ciudad de Madrid se estimaron unas 50.000 aves (MITECO, ficha de la especie, dato de 1988). Se ve desde abajo,
// como se lo ve en el cielo de Madrid: alas largas en hoz, el brazo corto y la mano larga; cuerpo de huso, cola corta y ahorquillada, la
// garganta clara; la cabeza, un poco vuelta, deja ver un ojo. Detrás, dos más chicos que pasan lejos.
// En vidrio dorado: el ave es pan de oro con su sombra; las plumas de la mano, la horquilla y la cobija se sacan con punta; la garganta es
// esmalte marfil con su filete; el ojo, aro de oro y niña negra. Fondo granate; «qué es» arriba a la derecha.
import { bg } from '../../../botones/templates/kit';
import { liso, pon, rotulo, union, VIDRIO as V, type Nodo, type Pt } from './_rotulo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

// el ave mirando a +x, de punta de cola (x = -10) a pico (x = 6,6); el ala derecha hacia +y
const CUERPO: Nodo[] = [[6.6, 0, 1], [6.1, 1.25], [4.8, 1.85], [2.6, 2.05], [-0.6, 1.9], [-3.6, 1.35], [-6, 0.95, 1], [-10.1, 1.75, 1], [-8.6, 0, 1], [-10.1, -1.75, 1], [-6, -0.95, 1], [-3.6, -1.35], [-0.6, -1.9], [2.6, -2.05], [4.8, -1.85], [6.1, -1.25]];
/** El ala: borde de ataque hasta la muñeca, la mano en hoz hasta la punta y el borde de fuga de vuelta. */
const ALA: Nodo[] = [[3, 1.4, 1], [4.4, 4], [5, 7], [4.2, 10.4], [1.8, 14.2], [-1.6, 17.4], [-4.2, 19.2, 1], [-2.8, 16.8], [-1.6, 13.4], [-0.9, 10], [-1, 7.4], [-1.7, 5.2], [-1.2, 2.8], [0.2, 1.5, 1]];
/** Rayas de la mano (primarias), del filo de la cobija y la horquilla de la cola. */
const PLUMAS: Nodo[][] = [[[3.4, 9.2], [1.6, 12.6], [-1.2, 15.8]], [[2.2, 8.6], [0.6, 11.8], [-1.6, 14.4]], [[1.1, 8.2], [-0.2, 10.8], [-1.4, 12.6]]];
const COBIJA: Nodo[] = [[2.4, 2.4], [3.2, 4.6], [3.1, 7.2]];
const GARGANTA: Nodo[] = [[6.15, 0.1, 1], [5.6, 1], [4.4, 1.25], [3.6, 0.6], [3.5, 0], [3.7, -0.45], [4.6, -0.6], [5.7, -0.5]];

export default enRedondo({ order: 43, id: 'lug-madrid-vencejo', name: 'Madrid, el vencejo', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const r = rotulo(V.granate);
    const ave = (name: string, x: number, y: number, g: number, s: number, chico = false) => {
      const en = (f: readonly Nodo[]): Pt[] => pon(liso(f, false, 6), x, y, g, s), abierta = (f: readonly Nodo[]): Pt[] => pon(liso(f, true, 6), x, y, g, s), espejo = (f: readonly Nodo[]): Nodo[] => f.map(([a, b, e]): Nodo => (e ? [a, -b, 1] : [a, -b]));
      r.oro(name, [en(ALA), en(espejo(ALA)), en(CUERPO)], { k: chico ? 0.6 : 1 });
      if (chico) return;
      r.raya(`${name}, plumas`, 0.26, ...[...PLUMAS, ...PLUMAS.map(espejo), COBIJA, espejo(COBIJA)].map(abierta), abierta([[-6.2, 0], [-8, 0]]));
      r.esmalte(`${name}, garganta`, V.marfil, [en(GARGANTA)], 0.3);
      const [ox, oy] = pon([[4.9, -1.2]], x, y, g, s)[0]; r.ojo(`${name}, ojo`, ox, oy, 0.5);
    };
    ave('Vencejos de lejos', -14.2, 6.2, -24, 0.34, true);
    ave('Vencejos de lejos 2', 14.4, 1.2, -10, 0.28, true);
    ave('Vencejo', -1.2, -6.4, -33, 0.92);
    return { bg: bg({ a: V.granate }), layers: [...r.capas(), ...union(), ...pie('Vencejo común', V.oro, { esquina: 'arriba-derecha', letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } });
