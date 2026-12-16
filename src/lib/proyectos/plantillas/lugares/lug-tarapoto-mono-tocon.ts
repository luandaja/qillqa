// Tarapoto, fauna: el mono tocón de San Martín (Plecturocebus oenanthe), que no vive en ningún otro sitio del mundo. Pelaje pardo y espeso, pecho y vientre anaranjados,
// cara oscura con una franja clara que va sobre los ojos y baja por los lados; manos peludas; la cola, más larga que el cuerpo, cuelga y no agarra.
// Las parejas descansan con las colas enlazadas: aquí hacen la soga, que en la cerámica de Chazuta alude al agua y su fertilidad.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { barro, E, lleva, union } from './_lamas';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const CUERPO: Nodo[] = [[-2.6, -8], [-6, -5.4], [-7.6, -0.6], [-7.4, 4], [-5.6, 6.8], [0, 7.4], [5.4, 6.8], [6.6, 3.6], [6.4, -1.4], [4.8, -5.8], [2.4, -8]];
const CABEZA: Nodo[] = [[0, -5], [2.9, -4.4], [4.7, -2.2], [4.9, 0.6], [3.9, 3], [2, 4.5], [0, 5], [-2, 4.5], [-3.9, 3], [-4.9, 0.6], [-4.7, -2.2], [-2.9, -4.4]];
const MASCARA: Nodo[] = [[0, -2.5], [1.7, -3.2], [3.3, -2.2], [3.9, 0], [3.3, 2.4], [1.6, 3.9], [0, 4.3], [-1.6, 3.9], [-3.3, 2.4], [-3.9, 0], [-3.3, -2.2], [-1.7, -3.2]];
const CARA: Nodo[] = [[0, -1], [1.3, -1.7], [2.6, -1], [2.7, 0.5], [1.7, 1.6], [1.5, 2.8], [0, 3.4], [-1.5, 2.8], [-1.7, 1.6], [-2.7, 0.5], [-2.6, -1], [-1.3, -1.7]];

export default enRedondo({ order: 25, id: 'lug-tarapoto-mono-tocon', name: 'Tarapoto, el mono tocón', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = barro(23); l.vetas('#bd4730', 30); l.acomoda(0.83, 0, -3.8);
    const M = [{ x: -8.6, y: -2.6, e: false }, { x: 8.6, y: -2.6, e: true }], cada = <T,>(f: (m: (typeof M)[number], p: (q: readonly Nodo[], dx?: number, dy?: number, s?: number) => Nodo[]) => T[]): T[] => M.flatMap((m) => f(m, (q, dx = 0, dy = 0, s = 1) => lleva(lleva(q, dx, dy, 0, s), m.x, m.y, 0, 1, m.e)));
    // rama con hojas dentadas
    l.echa('Rama', E.negro, [l.mancha([[-30, 4.4], [-18, 5.6], [-8, 4.6], [0, 5.4], [8, 4.6], [18, 5.6], [30, 4], [30, 6.4], [18, 7.8], [8, 7], [0, 7.9], [-8, 7], [-18, 7.8], [-30, 6.8]], 5, 0.06)]);
    const H: Nodo[] = [[0, 0, 1], [2, -1.6], [4.8, -1.7], [8.6, 0, 1], [4.8, 1.6], [2, 1.4]], hs = [[-19.6, 7, 118, 0.9], [-14.6, 7.2, 64, 0.82], [19.6, 7, 62, 0.9], [14.6, 7.2, 116, 0.82], [-20.4, 5.8, -112, 0.82], [20.4, 5.8, -68, 0.82]] as const;
    l.echa('Hojas', E.negro, hs.map(([x, y, g, s]) => l.dentada(lleva(H, x, y, g, s), 0.6, 0.45))); l.echa('Nervios de las hojas', E.tierra, hs.map(([x, y, g, s]) => l.trazo(lleva([[1.2, 0], [4, 0.1], [7, 0]], x, y, g, s), 0.42, [0.9, 0.3], 3)));
    // las colas salen de atrás del cuerpo, cuelgan por delante de la rama y se trenzan: la soga
    const cola = (s: 1 | -1): Nodo[] => [[s * 4.6, 0], [s * 3.6, 4.4], [s * 1.5, 7], [s * -1.1, 8.8], [s * -1.75, 10.6], [s * -0.6, 12.2], [s * 1.2, 13.6], [s * 2, 15.2], [s * 1.7, 16.8]];
    const de = (s: 1 | -1, y0 = -9, y1 = 99) => contorno(cola(s), true, 8).filter(([, y]) => y > y0 && y < y1).map(([x, y]): Nodo => [x, y]);
    const vuelta = (nm: string, s: 1 | -1, y0?: number, y1?: number) => { const en = y0 === undefined ? 0 : 0.5; l.echa(`${nm}, filo`, E.pardo, [l.trazo(de(s, (y0 ?? -9) + en, (y1 ?? 99) - en), 2.9, [1, y1 ? 1 : 0.75], 1)]); l.echa(nm, E.tierra, [l.trazo(de(s, y0, y1 ?? 16.5), 2.15, [1, y1 ? 1 : 0.7], 1)]); };
    vuelta('Cola de ella', 1); vuelta('Cola de él', -1); vuelta('Cola de ella, vuelta de arriba', 1, 10.6, 15.2);
    l.echa('Puntas claras', E.blanco, ([1, -1] as const).map((s) => l.trazo(de(s, 15, 16.6), 2.1, [1, 0.7], 1)));
    l.echa('Pelos de las colas', E.pardo, ([[-1, 11.7], [0.5, 13], [-3, 5.4], [-1.4, 7.1], [0.2, 8.2], [1.6, 10], [3.1, 5.4]] as const).map(([x, y]) => l.trazo([[x - 0.45, y - 0.5], [x, y], [x + 0.35, y + 0.6]], 0.36, [0.6, 0.3], 2)));
    // cuerpos
    const pelo = (f: readonly Nodo[], d = 0.5, caida = 0.7) => l.pelaje(f, 0.34, d * 1.9, caida);
    l.echa('Cuerpos', E.tierra, cada((_, p) => [pelo(p(CUERPO))]));
    l.echa('Pecho', E.naranja, cada((_, p) => [pelo(p([[0, -5.4], [2.2, -3.4], [2.8, 0.6], [2, 5.2], [0, 6.4], [-2, 5.2], [-2.8, 0.6], [-2.2, -3.4]]), 0.35)]));
    // pelaje: pinceladas cortas que caen
    const mechas: Pt[] = [[-6.2, -2.4], [-5.1, -4.4], [-6.4, 0.2], [-6.2, 2.8], [5.3, -3.4], [5.7, -0.6], [5.6, 2.2]];
    l.echa('Pelaje', E.pardo, cada((_, p) => mechas.map(([x, y]) => l.trazo(p([[x, y], [x - Math.sign(x) * 0.1, y + 0.9], [x - Math.sign(x) * 0.4, y + 1.8]]), 0.42, [0.9, 0.3], 2))));
    // brazos que bajan hasta la rama, con las manos peludas
    const B: Nodo[][] = [[[-4.2, -4.6], [-4.9, 0.4], [-3.6, 5], [-3.2, 8.2]], [[4, -4.8], [4.7, 0.2], [3.5, 5], [3.1, 8.2]]];
    l.echa('Filo de los brazos', E.pardo, cada((_, p) => B.map((b) => l.trazo(p(b), 3.1, [0.25, 1], 6)))); l.echa('Brazos', E.tierra, cada((_, p) => B.map((b) => l.trazo(p(b), 2.5, [0.25, 1], 6))));
    l.echa('Dedos', E.pardo, cada((_, p) => B.flatMap((b) => { const [x, y] = b[3]; return [-0.95, -0.3, 0.35, 1].map((d) => l.trazo(p([[x + d, y - 0.3], [x + d * 1.15, y + 1.9]]), 0.62, [1, 0.7], 2)); })));
    // cabezas, ladeadas hacia la pareja
    const cab = (q: readonly Nodo[], s = 1) => lleva(q, 0.8, -10.9, 10, s);
    l.echa('Orejas', E.pardo, cada((_, p) => [-1, 1].map((s) => l.pelaje(p(cab([[s * 3.9, -1.6], [s * 5.4, -1.9], [s * 6, -0.2], [s * 5.4, 1.5], [s * 4, 1.2]])), 0.4, 0.5))));
    l.echa('Cabezas', E.tierra, cada((_, p) => [pelo(p(cab(CABEZA)), 0.5)]));
    l.echa('Mechas de la cabeza', E.pardo, cada((_, p) => ([[-2.6, -3.9, -3.2, -2.8], [-1.2, -4.6, -1.4, -3.3], [0.3, -4.8, 0.3, -3.4], [1.8, -4.4, 2, -3.2], [-4.4, -0.6, -4.3, 0.9], [4.4, -0.4, 4.3, 1.1], [-3.7, 2.4, -2.9, 3.6], [3.7, 2.4, 2.9, 3.6]] as const).map(([x, y, u, v]) => l.trazo(p(cab([[x, y], [u, v]])), 0.42, [0.8, 0.3], 2))));
    l.echa('Máscaras', E.blanco, cada((_, p) => [pelo(p(cab(MASCARA)), 0.3, 0.3)])); l.echa('Caras', E.negro, cada((_, p) => [l.mancha(p(cab(CARA)), 5, 0.02)]));
    const ojos = (dx: number) => M.flatMap((m) => [-1, 1].map((s): Pt => { const [x, y] = lleva(cab([[s * 1.3 + dx, -0.35]]), m.x, m.y, 0, 1, m.e)[0]; return [x, y]; }));
    l.echa('Ojos', E.tierra, ojos(0).map(([x, y]) => l.punto(x, y, 0.74))); l.echa('Pupilas', E.negro, ojos(0.16).map(([x, y]) => l.punto(x, y, 0.42)));
    l.echa('Hocicos', E.pardo, cada((_, p) => [l.mancha(p(cab([[-1.05, 1.2], [0, 0.4], [1.05, 1.2], [1, 2.5], [0, 2.95], [-1, 2.5]])), 4, 0.02)])); l.echa('Nariz y boca', E.negro, cada((_, p) => [l.trazo(p(cab([[-0.45, 1.3], [0, 1.6], [0.45, 1.3]])), 0.42, [0.8, 0.8], 3), l.trazo(p(cab([[-0.75, 2.25], [0, 2.45], [0.75, 2.25]])), 0.28, [0.6, 0.6], 3)]));
    // follaje que cuelga de arriba, en la esquina que no lleva texto
    l.acomoda(1, 0, 0);
    const F = [[27, -13, 178, 0.9], [26.6, -18.4, 160, 0.95], [24.6, -24, 136, 0.9], [18.6, -27, 112, 0.85]] as const;
    l.echa('Follaje', E.negro, F.map(([x, y, g, s]) => l.dentada(lleva(H, x, y, g, s), 0.6, 0.45))); l.echa('Nervios del follaje', E.tierra, F.map(([x, y, g, s]) => l.trazo(lleva([[1.2, 0], [4, 0.1], [7, 0]], x, y, g, s), 0.42, [0.9, 0.3], 3)));
    return { bg: bg({ a: E.rojo }), layers: [...l.capas, ...union(), ...pie('Mono tocón', E.blanco)] };
  } }, { sin: /ollaje$/ });
