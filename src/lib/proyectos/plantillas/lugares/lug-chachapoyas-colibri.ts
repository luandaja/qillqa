// Chachapoyas, fauna: el colibrí cola de espátula (Loddigesia mirabilis), que solo vive en el norte del Perú, sobre todo junto al Utcubamba. El macho tiene cuatro plumas
// en la cola y nada más: dos rectas en punta y dos larguísimas, peladas como alambre, que se cruzan y acaban en un disco azul violeta. Corona violeta azulada, garganta turquesa,
// pecho blanco con una línea oscura, espalda verde bronce. Cada pluma es una hilada que sigue el cuerpo; el alambre de la cola, una fila de lajas de canto.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { caja, cantera, curva, lleva, P } from './_lajas';
import type { Nodo } from './_dibujo';

export default { order: 26, id: 'lug-chachapoyas-colibri', name: 'Chachapoyas, el colibrí cola de espátula', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = cantera(63).gasta('#97301f', 16, -26, -26, 26, 14);
    // la rama, en dos tramos
    l.hilera('Rama', [{ eje: [[-29, 2], [-18, 0.8], [-6, 2.2], [6, 1.3], [17, 2.4], [29, 0.8]], ancho: (t) => 0.85 + 0.15 * Math.sin(t * 19), paso: 3.4 }], P.paja.slice(0, 2), 0.22, 0.6);
    const H: Nodo[] = [[0, 0, 1], [2.2, -1.9], [5, -1.9], [8.4, 0, 1], [5, 1.8], [2.2, 1.7]], hs = [[-20, 0.6, -122, 0.86], [-12.6, 0.8, -116, 0.8], [11.4, 1.2, -42, 0.86], [19, 1.8, -62, 0.95]] as const;
    l.arma('Hojas', hs.map(([x, y, g, s]) => curva(lleva(H, x, y, g, s), 4)), (i) => ({ tonos: P.musgo.slice(0, 2), giro: hs[i][2] + 64, alto: [1, 1.4], largo: [2, 4], junta: 0.2 }));
    // cola: las dos rectas y las dos de alambre, que se cruzan
    const z = (p: readonly Nodo[]) => p;
    l.hilera('Plumas rectas', [{ eje: z([[0.4, 1], [0.2, 6], [0.7, 12.6]]), ancho: (t) => 0.72 * (1 - t * 0.85), paso: 2.4 }, { eje: z([[2, 1], [2.5, 6], [2.5, 11.8]]), ancho: (t) => 0.72 * (1 - t * 0.85), paso: 2.4 }], [P.verdeagua[0]], 0.18, 0.5);
    l.hilera('Alambres de la cola', [{ eje: z([[-0.2, 1.2], [0.2, 4.6], [3.6, 8.6], [9.8, 11.6], [17, 9]]), ancho: () => 0.34, paso: 1.7 }, { eje: z([[2.4, 1.2], [2.2, 4.6], [-1.2, 8.6], [-8, 11.6], [-16, 8.8]]), ancho: () => 0.34, paso: 1.7 }], ['#86a8ce'], 0.16, 0.5);
    const D: Nodo[] = [[-3.2, -0.6], [-1.8, -2.5], [0.8, -2.9], [3, -1.5], [3.3, 0.9], [1.6, 2.7], [-1, 2.6], [-2.8, 1.2]], disc = [[19, 7.4, -30], [-18.2, 7.2, 212]] as const;
    l.arma('Espátulas', disc.map(([x, y, g]) => curva(lleva(D, x, y, g, 1.08), 5)), (i) => ({ tonos: P.azul.slice(0, 2), giro: disc[i][2], alto: [1.1, 1.5], largo: [1.4, 2.6], junta: 0.2 }));
    // el cuerpo, posado y mirando a la derecha
    l.arma('Ala de atrás', [curva([[-3.4, -11], [-6.2, -8], [-7.6, -2], [-7.2, 4.6, 1], [-3.6, 0.4], [-1.4, -5]], 5)], { tonos: P.verdeagua.slice(0, 1), giro: 100, alto: [0.9, 1.2], largo: [2, 3.6], junta: 0.2 });
    const cuerpo: Nodo[] = [[2.6, -15.6], [5.6, -13.6], [7, -9.6], [6.4, -4.6], [3.8, 0.2], [0.8, 2.4], [-1.8, 0.8], [-3.2, -4], [-2.8, -9.6], [-0.6, -14]];
    l.arma('Pecho', [curva(cuerpo, 5)], { tonos: P.crema.slice(0, 2), giro: 14, alto: [1.1, 1.5], largo: [1.5, 2.8], junta: 0.22 });
    l.arma('Línea del pecho', [curva([[4.9, -8.6, 1], [5.5, -7.4], [4.8, -3.6], [2.4, -0.2, 1], [3.4, -4]], 4)], { tonos: [P.barro], filo: 0.2, alto: [5, 6], largo: [9, 10] });
    l.arma('Espalda', [curva([[-0.6, -14.4], [1.4, -12.6], [1.2, -8], [0.6, -3], [0.8, 1.6, 1], [-1.8, 0.8], [-3.2, -4], [-2.8, -9.6]], 5)], { tonos: P.musgo.slice(0, 2), giro: 8, alto: [1, 1.4], largo: [1.4, 2.4], junta: 0.2 });
    l.arma('Ala', [curva([[-2.4, -11.6], [0.6, -10.2], [1.4, -6.4], [0, -1], [-2.4, 3.2], [-5.6, 7, 1], [-5.4, 1.6], [-4.8, -4], [-4, -9]], 5)], { tonos: P.verdeagua, giro: 104, alto: [1, 1.3], largo: [2, 3.8], junta: 0.22 });
    // cabeza: corona, garganta y pico
    l.hilera('Pico', [{ eje: [[7.4, -16.4], [12.4, -18], [17.4, -19.2]], ancho: (t) => 0.44 * (1 - t * 0.8), paso: 3 }], [P.gris[2]], 0.16, 0.45);
    l.arma('Garganta', [curva([[2.2, -14.6], [7.6, -15.8], [8.2, -13.6], [7.4, -10.4], [5.6, -8, 1], [3.4, -10]], 5)], { tonos: ['#3fa39a', '#2f857e'], giro: 34, alto: [0.95, 1.2], largo: [1.1, 1.7], junta: 0.18 });
    l.arma('Corona', [curva([[-1.2, -13.4], [-1.2, -17], [1, -20], [4.4, -20.8], [7.2, -18.9], [8.2, -16.4], [5.4, -15.4], [2.2, -14]], 5)], { tonos: ['#5a4b9c', '#6b5cb0', '#483c82'], giro: -24, alto: [1, 1.3], largo: [1.2, 2.2], junta: 0.2 });
    const o = (R: number, k = 12) => Array.from({ length: k }, (_, i): [number, number] => [4.4 + Math.cos((i / k) * 6.283) * R, -16.6 + Math.sin((i / k) * 6.283) * R]);
    l.echa('Aro del ojo', P.enlucido, [o(1.1)]); l.echa('Ojo', P.barro, [o(0.8)]);
    // patas
    l.hilera('Patas', [3.7, 5.3].flatMap((x) => [-0.42, 0, 0.42].map((d) => ({ eje: [[x - 0.5, -0.2], [x + d, 0.7], [x + d * 1.3, 2.1]] as Nodo[], ancho: (t: number) => 0.2 * (1 - t * 0.4), paso: 1.3 }))), [P.gris[2]], 0.1, 0.3);
    l.echa('Faja del nombre', P.hondo, [caja(-30, 16, 30, 30)]); l.zigzag('Zigzag', -30, 30, 14.2, 16.6, 13, P.crema.slice(0, 2), P.barro, 0.4);
    l.nombre(20.6, 4, P.enlucido, P.ocre[2]);
    return { bg: bg({ a: P.rojo }), layers: [...l.capas, ...pie('Colibrí cola de espátula', P.enlucido, { corre: 1.6 })] };
  } } satisfies Template;
