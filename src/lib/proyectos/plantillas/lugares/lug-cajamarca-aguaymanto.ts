// Cajamarca, flora: el aguaymanto (Physalis peruviana), que crece solo en los valles interandinos y que en Cajamarca se estudia por sus
// poblaciones propias (San Pablo, Celendín, Cajabamba). Contado en fotos (Commons): flor amarilla de una sola pieza, abierta en cinco
// lóbulos, con cinco manchas oscuras junto al centro; fruto redondo dentro de un farol de papel de cinco sépalos con nervaduras; hoja ancha
// en corazón. En el campo, las espirales enlazadas y los puntos de los cuencos.
import { bg, type Template } from '../../../botones/templates/kit';
import { alfar, coma, en, enlazada, espiral, LOZA, mancha, pincel, punto } from './_cursivo';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';

export default { order: 19, id: 'lug-cajamarca-aguaymanto', name: 'Cajamarca, el aguaymanto', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const c = alfar();
    // el campo, con el vocabulario del cuenco
    c.pinta('Espirales enlazadas', 'marron', [pincel(enlazada(13.6, 10, 3, -14), 0.75, { sale: 0.5 })]);
    c.pinta('Espirales', 'rojo', ([[-20.2, 2.2, 2.3, 1]] as const).map(([x, y, s, m]) => pincel(espiral(x, y, s, 2, 40, m), 0.62)));
    c.pinta('Puntos', 'rojo', [[-21.4, -4], [-20.6, 8], [-17.6, 12.6], [21.4, 2.6], [2, 2], [3.4, 13.4], [22.2, 13.4]].map(([x, y]) => punto(x, y, 0.62)));
    // rama de una pincelada; las hojas, dos cargas con el nervio en reserva
    const hoja = (x: number, y: number, g: number, s: number, e = 0) => [-1, 1].map((m) => mancha(...en([[0.2 - e, (0.22 - e) * m, 1], [0.6, (2.8 + e) * m], [2.6, (4.9 + e) * m], [5.6, (4.7 + e) * m], [8.4, (2.7 + e) * m], [10.4, (1.3 + e) * m], [12.8 + e * 1.6, 0.1 * m, 1], [6, (0.34 - e) * m]], x, y, g, s)));
    const H: [number, number, number, number][] = [[-13.4, -18.6, 158, 0.78], [-3.6, -18, 92, 0.56], [3.6, -17.8, 8, 0.8]];
    c.pinta('Rama', 'negro', [pincel([[-30, -21.4], [-20, -19.6], [-10, -18], [0, -17.8], [5, -18.2], [8, -18.8]], 1.5, { sale: 0.6 }), pincel([[-11.6, -18.2], [-11.2, -15.6], [-11.4, -13]], 0.9, { sale: 0.6 }), pincel([[7.4, -19], [9.6, -15.4], [9.8, -10.6]], 0.95, { sale: 0.7 })]);
    c.pinta('Hojas, filo', 'caolin', H.flatMap((h) => hoja(...h, 0.5)));
    c.pinta('Hojas', 'negro', H.flatMap((h) => hoja(...h)));
    c.pinta('Hojas, nervios', 'caolin', H.flatMap(([x, y, g, s]) => [-1, 1].flatMap((m) => [1.6, 4, 6.4].map((u, i) => pincel(en([[u, 0.5 * m], [u + 1.1, (1.9 - i * 0.2) * m], [u + 2, (3.3 - i * 0.8) * m]], x, y, g, s), 0.42, { sale: 0.2 })))));
    // farol cerrado
    const f = (...p: Nodo[]) => en(p, -11.4, -13.4, 4, 1.02);
    c.pinta('Farol, filo', 'caolin', [mancha(...f([0, -0.9], [4, -0.5], [6.5, 3], [6.2, 7.2], [3.6, 10.8], [0.4, 14.4, 1], [-3.4, 10.8], [-6.2, 7.2], [-6.5, 3], [-4, -0.5]))]);
    c.pinta('Farol, papel', 'naranja', [mancha(...f([0, -0.4], [3.6, 0], [5.7, 3.2], [5.4, 7], [3, 10.4], [0.4, 13.4, 1], [-2.8, 10.4], [-5.4, 7], [-5.7, 3.2], [-3.6, 0]))]);
    c.pinta('Farol, red', 'rojo', [[-4.4, 2.6], [-2, 2], [0.6, 2.2], [3, 2.6], [-4.6, 5.2], [-2, 4.8], [0.6, 4.8], [3, 5.2], [-3.6, 7.8], [-1.6, 7.4], [0.6, 7.4], [2.2, 7.8]].map(([a, b]) => { const [[x, y]] = f([a, b]); return coma(x, y, 22, 1.7, 0.7); }));
    c.pinta('Farol, nervaduras', 'negro', [-5.7, -2.7, 0.1, 2.8, 5.7].map((a) => pincel(f([a * 0.15, -0.6], [a * 0.8, 1], [a, 4.6], [a * 0.72, 8.8], [0.4, 13.8]), 0.95, { entra: 0.9, sale: 0.25 })));
    // farol abierto: los cinco sépalos se echan hacia arriba y dejan colgar el fruto
    const X = 9.8, Y = -9.6, sep = (g: number, l: number, e = 0) => mancha(...en([[0, 0.4 + e, 1], [-2.7 - e, -2.8], [-3 - e, -6.2], [-1.6 - e, -9.4], [0.5, -12.4 - e * 1.6, 1], [2, -9.2], [3.1 + e, -6], [2.6 + e, -2.6]], X, Y, g, l));
    const G = [[-128, 0.94], [128, 0.94], [-84, 0.9], [84, 0.9]] as const;
    for (const [i, par] of [G.slice(2), G.slice(0, 2)].entries()) { c.pinta(`Sépalos ${i + 1}, filo`, 'caolin', par.map(([g, l]) => sep(g, l, 0.45))); c.pinta(`Sépalos ${i + 1}`, i ? 'naranja' : 'marron', par.map(([g, l]) => sep(g, l)));
      c.pinta(`Sépalos ${i + 1}, nervios`, 'negro', par.flatMap(([g, l]) => [[0, 0.5, 0.9], [-2.2, -0.2, 0.6], [2.4, 1, 0.6]].map(([a, b, w]) => pincel(en([[a * 0.3, -0.6], [a, -5], [b, a ? -10.4 : -12.2]], X, Y, g, l), w, { entra: 0.8, sale: 0.15 })))); }
    c.pinta('Fruto, filo', 'caolin', [punto(X, Y + 8, 6.5)]); c.pinta('Fruto', 'rojo', [punto(X, Y + 8, 5.9)]);
    c.pinta('Fruto, luz', 'naranja', [punto(X - 0.7, Y + 7.3, 4.9)]); c.pinta('Fruto, reflejo', 'caolin', [pincel([[X - 3.6, Y + 8.4], [X - 3.4, Y + 6], [X - 1.6, Y + 4.2]], 1.1, { entra: 0.4, sale: 0.2 })]);
    c.pinta('Cáliz', 'negro', [pincel([[X, Y - 1.4], [X, Y + 2.2]], 2, { entra: 0.6, sale: 0.5 }), ...[-38, 38].map((g) => pincel(en([[0, 0], [0, 3.4]], X, Y, g), 1.2, { sale: 0.1 }))]);
    // flor: cinco cargas anchas que se juntan, con la mancha de cada lóbulo
    const fx = -6.6, fy = 7.9, lob = (g: number, e = 0) => mancha(...en([[0, 0.6], [-1.6 - e, -2], [-3.1 - e, -4.3], [-2.5 - e, -6.1 - e], [0, -7.7 - e * 1.4, 1], [2.5 + e, -6.1 - e], [3.1 + e, -4.3], [1.6 + e, -2]], fx, fy, g, 0.82)), V = [0, 72, 144, 216, 288];
    c.pinta('Flor, cáliz', 'negro', V.map((g) => pincel(en([[0, -2], [0.2, -5], [0, -8]], fx, fy, g + 36, 0.82), 2.6, { entra: 0.9, sale: 0.1, panza: 0.4 })));
    c.pinta('Flor, filo', 'negro', V.map((g) => lob(g, 0.5))); c.pinta('Flor', 'naranja', V.map((g) => lob(g)));
    c.pinta('Flor, pliegues', 'caolin', V.map((g) => pincel(en([[0, -4], [0, -0.6]], fx, fy, g + 36, 0.82), 0.6, { sale: 0.5 })));
    c.pinta('Flor, manchas', 'negro', V.map((g) => pincel(en([[0, -3.6], [0, -1.2]], fx, fy, g), 1.7, { entra: 0.9, sale: 0.3 }))); c.pinta('Flor, centro', 'caolin', [punto(fx, fy, 1.15)]); c.pinta('Flor, anteras', 'rojo', [punto(fx, fy, 0.6)]);
    c.nombre('CAJAMARCA', 0, 19, 4, 0.85, 'negro');
    return { bg: bg({ a: LOZA.caolin }), layers: [...c.capas(), ...pie('Aguaymanto', LOZA.negro, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
