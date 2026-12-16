// Tarapoto, turismo: la catarata de Ahuashiyacu, a 14 km, en la Cordillera Escalera. Una sola caída delgada que sale de una hendidura
// alta, tropieza con un saliente a media altura y se abre en hilos hasta una poza baja. Contada en quingos, como los lee Chazuta: los cerros, de punta;
// el agua, de onda. Las volutas dentadas son los brotes enrollados de los helechos.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { barro, caja, E, lleva } from './_lamas';
import type { Nodo, Pt } from './_dibujo';

const FRONDA: Nodo[] = [[0, 0, 1], [2.2, -1.7], [5, -2], [7.6, -0.8], [9, 1.2, 1], [6.8, 0.5], [4.6, 0], [2.2, 0.1]];

export default { order: 25, id: 'lug-tarapoto-ahuashiyacu', name: 'Tarapoto, Ahuashiyacu', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = barro(77); l.vetas(E.miel, 22, -30, -28, 30, 0);
    const linea = (p: readonly Pt[], d = 0): Nodo[] => p.map(([x, y]): Nodo => [x, y + d, 1]);
    // cerros del fondo
    const F: Pt[] = [[-30, 1], [-18.4, -10], [-14.4, -6], [-6.4, -18.4], [0, -13], [0.2, -13], [8, -21], [16, -9.6], [23, -18], [30, -8]];
    l.echa('Cerros del fondo', E.rojo, [[...F, [30, 12], [-30, 12]]]);
    l.echa('Quingos del fondo', E.tierra, [2.2, 3.8].flatMap((d, i) => [l.trazo(linea(F.slice(0, 5), d), i ? 0.42 : 0.6, [1, 1], 4), l.trazo(linea(F.slice(5), d), i ? 0.42 : 0.6, [1, 1], 4)]));
    // paredones: suben en escalera hacia la hendidura y se juntan abajo
    const IZ: Pt[] = [[-30, 2], [-25, -5], [-20.4, 0.6], [-14, -9.6], [-10.2, -4.6], [-4.4, -17.4], [-1.5, -13.2]], DE: Pt[] = [[1.9, -13.2], [5, -18.2], [11, -5], [15, -10.4], [21, -0.4], [26, -6], [30, -0.6]];
    l.echa('Paredones', E.negro, [l.mancha([...linea(IZ), [0.2, -12.4, 1], ...linea(DE), [30, 13, 1], [-30, 13, 1]], 1, 0.04)]);
    const par = (p: readonly Pt[], d: number, w: number) => l.trazo(linea(p, d), w, [0.9, 0.6], 4);
    l.echa('Quingos de los cerros', E.blanco, [[1.9, 0.52], [5, 0.52]].flatMap(([d, w]) => [par(IZ.slice(0, 6), d, w), par([...DE.slice(1)], d, w)]));
    l.echa('Quingos rojos de los cerros', E.naranja, [par(IZ.slice(0, 6), 3.4, 0.7), par(DE.slice(1), 3.4, 0.7)]);
    // la caída: nace fina, tropieza en el saliente y se abre
    l.echa('Caída', E.blanco, [l.mancha([[-1.35, -13.1, 1], [0.2, -12.5, 1], [1.75, -13.1, 1], [1.2, -11.4], [1.3, -7.6], [1.6, -3.4], [1.9, 0.6], [3.2, 4.6], [4.4, 11.4, 1], [-4, 11.4, 1], [-3, 6.4], [-2.9, 2], [-2.3, -0.8], [-1, -2.2], [-0.9, -6.4], [-0.7, -11.2]], 5, 0.06)]);
    const hilo = (x0: number, x1: number, y0: number, y1: number, k: number, f: number): Nodo[] => Array.from({ length: k + 1 }, (_, i): Nodo => [x0 + ((x1 - x0) * i) / k + (i % 2 ? 0.3 : -0.3) * f, y0 + ((y1 - y0) * i) / k]);
    l.echa('Hilos del agua', E.negro, [l.trazo(hilo(0.25, 0.35, -11.6, -2.6, 5, 1), 0.42, [0.5, 0.4]), l.trazo(hilo(-1.4, -2.5, 0.4, 8.6, 5, 1), 0.46, [0.6, 0.3]), l.trazo(hilo(0, 0.1, -0.6, 9.2, 6, 1), 0.46, [0.6, 0.3]), l.trazo(hilo(1.2, 2.6, 1.6, 9, 4, 1), 0.46, [0.6, 0.3])]);
    l.echa('Salientes de roca', E.pardo, ([[-3.2, -3.4, -7.4, -2.6], [-3.6, -1.7, -6.4, -1], [3.3, -4, 6.6, -3.4], [3.7, -2.2, 8, -1.2], [4.2, -0.4, 6.8, 0.3], [-4.4, 3.4, -7.8, 4.2], [4.8, 4.6, 8.4, 5.2]] as const).map(([a, b, c, d]) => l.trazo([[a, b], [(a + c) / 2, (b + d) / 2 - 0.25], [c, d]], 1.05, [0.9, 0.25], 4)));
    // poza y espuma
    l.echa('Poza', E.blanco, [l.mancha([[-30, 10.2, 1], [-20, 9.5], [-12, 10.4], [-5.6, 9.2], [5.6, 9.2], [12, 10.4], [20, 9.5], [30, 10.2, 1], [30, 17, 1], [-30, 17, 1]], 5, 0.04)]);
    l.echa('Quingos del río', E.negro, l.quingo(-30, 30, 11.9, 5, 1, { k: 2, aire: 2.9, w: 0.52, onda: true })); l.echa('Quingo rojo del río', E.rojo, l.quingo(-30, 30, 13.35, 5, 1, { k: 1, w: 0.7, onda: true }));
    // helechos: hojas abiertas y brotes enrollados
    const mata: [number, number, number, number, 1 | -1][] = [[-10, 10.6, -96, 0.82, -1], [-10.4, 10.6, -38, 0.6, 1], [-17, 10.8, -64, 0.95, 1], [-18, 10.8, -126, 0.86, -1], [-24, 10.8, -66, 0.9, 1], [10, 10.6, -84, 0.82, 1], [10.4, 10.6, -142, 0.6, -1], [17, 10.8, -116, 0.95, -1], [18, 10.8, -54, 0.86, 1], [24, 10.8, -114, 0.9, -1]];
    const fr = (q: readonly Nodo[], [x, y, g, s, e]: (typeof mata)[number]) => lleva(q.map(([a, b, c]): Nodo => c ? [a, b * e, 1] : [a, b * e]), x, y, g, s);
    l.echa('Frondas', E.tierra, mata.map((m) => l.dentada(fr(FRONDA, m), 0.5, 0.42))); l.echa('Nervios de las frondas', E.negro, mata.map((m) => l.trazo(fr([[1, -0.5], [4.6, -1], [7.8, 0.3]], m), 0.36, [0.8, 0.3], 3)));
    const hel: [number, number, number, number, number, 1 | -1][] = [[-13.6, 10.6, -14.2, 0.6, 2.4, 1], [-21.4, 10.8, -22, 3, 2, 1], [13.6, 10.6, 14.4, 1.8, 2.4, -1], [21.4, 10.8, 21.6, -0.4, 2.1, -1]];
    const vs = hel.map(([, , x, y, s, e]) => l.voluta(x, y, s, e > 0 ? 0.5 : Math.PI - 0.5, e > 0 ? -1 : 1, 0.86, 9));
    l.echa('Tallos de los helechos', E.naranja, hel.map(([x0, y0, x, y, s, e]) => l.trazo([[x0, y0], [(x0 + x + e * s) / 2, (y0 + y) / 2 + 1.4], [x + e * s * 0.6, y + s * 0.34]], 0.8, [1, 0.8])));
    l.echa('Volutas de los helechos', E.naranja, vs.map((v) => v.lleno)); l.echa('Botones de los helechos', E.blanco, vs.map((v) => v.punto));
    l.echa('Base roja', E.rojo, [caja(-30, 16.2, 30, 32)]); l.echa('Filete de la base', E.negro, [l.trazo([[-30, 16.3], [0, 16.1], [30, 16.3]], 0.7, [1, 1])]);
    l.nombre(20.4, 4.3, E.blanco, E.tierra);
    return { bg: bg({ a: E.tierra }), layers: [...l.capas, ...pie('Catarata de Ahuashiyacu', E.negro, { corre: 4.6 })] };
  } } satisfies Template;
