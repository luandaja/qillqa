// Arequipa, gastronomía: el rocoto (Capsicum pubescens), el de la picantería. Redondo como manzana, carne gruesa, semillas negras y flor
// morada: eso lo separa de los demás ajíes. Compuesto como los tableros del claustro de la Compañía: una mata que sale de un macetón y dos
// tallos que se cruzan varias veces y encierran el fruto.
import { bg, type Template } from '../../../botones/templates/kit';
import { AZUL, BLANCA, bloque, cartela, disco, figura, HOJA, lleva, losa, NERVIO, NEGRA, OCRE, ROJA, tallo } from './_sillar';
import { pie } from './_pie';
import type { Nodo, Pt } from './_dibujo';

const FRUTO: Nodo[] = [[0, -5.3], [2.6, -6.1], [5.6, -4.9], [6.7, -1.5], [5.8, 2.6], [3.6, 5.6], [0.4, 6.5], [-3, 5.8], [-5.6, 3], [-6.7, -1.2], [-5.5, -4.9], [-2.6, -6]];
const CALIZ: Nodo[] = [[-0.8, -6.9], [0.9, -6.9], [2.2, -6.2], [4.2, -5.6, 1], [2, -4.9], [1.6, -3.4, 1], [0.1, -4.5], [-1.6, -3.3, 1], [-2, -4.8], [-4.2, -5.4, 1], [-2.2, -6.2]];
// abierto: pulpa gruesa, dos celdas y la placenta con sus semillas
const CELDA: Nodo[] = [[-0.9, -3.6, 1], [-2.6, -4.3], [-4.6, -3.2], [-5, -0.6], [-4, 2.4], [-2, 4.3], [-0.8, 3.8, 1], [-1.5, 1], [-1.6, -1.4]];
const lado = (s: number) => [s * 16.3, -0.6, s * -7, 0.78, s < 0] as const;
const FLOR: Nodo[] = [[0.5, 0, 1], [1.3, -1.1], [2.6, -1.2], [3.7, 0, 1], [2.6, 1.2], [1.3, 1.1]];

export default { order: 8, id: 'lug-arequipa-rocoto', name: 'Arequipa, el rocoto', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa('anil', 31, 7, -11), S = 1.13, OY = -4.4, en = (f: readonly Nodo[], e = false) => figura(lleva(f, 0, OY, 0, S, e), 5);
    // dos tallos desde el macetón: se cruzan abajo, encierran el fruto, se cruzan arriba y cuelgan los rocotos de los lados
    const t = (s: number): Nodo[] => [[s * 1.6, 11], [s * -1.2, 8], [s * -7.4, 5.4], [s * -9.5, -0.6], [s * -9, -8.6], [s * -4.4, -14.4], [s * 2, -17], [s * 8.6, -18.6], [s * 14.6, -16], [s * 16.2, -9.4], [s * 16.4, -4.9]];
    l.talla('Tallo de atrás', [tallo(t(-1), 1.9, [1, 0.8])], { cortes: [0.75] });
    l.talla('Tallo de adelante', [tallo(t(1), 1.9, [1, 0.6])], { cortes: [0.75] });
    const hojas = [-1, 1].flatMap((s) => ([[6.6, 7, 14, 1.12], [4.6, -16.8, -58, 0.62], [15.6, -13.4, 24, 0.62]] as const).map(([x, y, g, e]) => ({ f: lleva(HOJA, s * x, y, s < 0 ? -g : g, e, s < 0), n: lleva(NERVIO, s * x, y, s < 0 ? -g : g, e, s < 0) })));
    l.talla('Hojas', hojas.map((h) => figura(h.f, 3)), { cortes: [0.6] }).canal('Nervios', hojas.map((h) => h.n), 0.7);
    // rocotos enteros, colgando
    const lados = ([-1, 1] as const).map(lado);
    l.talla('Rocotos', lados.map(([x, y, g, e, m]) => figura(lleva(FRUTO, x, y, g, e, m), 5)), { p: ROJA, cortes: [0.75, 0.8, 0.8], sombra: 0.9 });
    l.talla('Cálices', lados.map(([x, y, g, e, m]) => figura(lleva(CALIZ, x, y, g, e, m), 3)), { cortes: [0.5], sombra: 0.45, sobre: ROJA[4] });
    // el de en medio, partido
    l.talla('Rocoto abierto', [en(FRUTO)], { p: ROJA, cortes: [0.7, 0.6], sombra: 0.9 });
    const celdas = [en(CELDA), en(CELDA, true)];
    l.echa('Celdas hundidas', ROJA[4], celdas); l.echa('Celdas, fondo', ROJA[3], celdas.map((c) => c.map(([x, y]): Pt => [x * 0.94 + 0.35, (y - OY) * 0.93 + OY + 0.5])));
    l.talla('Placenta', [figura(lleva([[-0.6, -5], [0.6, -5], [1, -3.6], [2.3, -1.8], [2.6, 0.6], [1.5, 2.8], [0.5, 3.4], [0.5, 5], [-0.5, 5], [-0.5, 3.4], [-1.5, 2.8], [-2.6, 0.6], [-2.3, -1.8], [-1, -3.6]], 0, OY, 0, S), 3)], { cortes: [0.5], sombra: 0.4, sobre: ROJA[3] });
    l.talla('Semillas negras', ([[-2.1, -2.6, 30], [2.1, -2.6, -30], [-2.9, -0.5, 0], [2.9, -0.5, 0], [-2.4, 1.8, -35], [2.4, 1.8, 35], [-0.9, -0.9, 10], [0.9, -0.9, -10], [0, 1.4, 0]] as const).map(([x, y, g]) => figura(lleva([[-0.72, 0], [0, -0.55], [0.72, 0], [0, 0.6]], x * S, OY + y * S, g), 2)), { p: NEGRA, cortes: [0.24], sombra: 0.25, sobre: ROJA[3] });
    l.talla('Cáliz de en medio', [figura([[-0.7, OY - 6, 1], [-1, OY - 7.8], [-0.6, OY - 9.6, 1], [0.9, OY - 9.6, 1], [0.8, OY - 7.8], [0.8, OY - 6, 1]], 2), figura(lleva([[-0.8, -6.5, 1], [0.8, -6.5, 1], [3, -5.9], [4.4, -5.2, 1], [1.6, -4.9], [0, -4.4, 1], [-1.6, -4.9], [-4.4, -5.2, 1], [-3, -5.9]], 0, OY, 0, S), 3)], { cortes: [0.45], sombra: 0.4, sobre: ROJA[4] });
    // flor de cinco pétalos, en el cruce de arriba
    l.talla('Flor', [0, 1, 2, 3, 4].map((i) => figura(lleva(FLOR, 0, -18.4, i * 72 - 90, 1.02), 3)), { cortes: [0.42], sombra: 0.6 }).talla('Flor, centro', [disco(0, -18.4, 1.2, 9)], { p: OCRE, cortes: [0.4], sombra: false });
    // macetón gallonado y cartela
    l.talla('Macetón', [figura([[-4.8, 10.6, 1], [4.8, 10.6, 1], [4.8, 12, 1], [3.6, 12.2, 1], [4.4, 14], [3, 16.6], [2.6, 18, 1], [-2.6, 18, 1], [-3, 16.6], [-4.4, 14], [-3.6, 12.2, 1], [-4.8, 12, 1]], 4)], { p: OCRE, cortes: [0.6] }).canal('Gallones', [[[-1.9, 12.6], [-2.2, 14.6], [-1.3, 16.6]], [[0, 12.6], [0, 16.7]], [[1.9, 12.6], [2.2, 14.6], [1.3, 16.6]]], 0.7, OCRE);
    l.talla('Franja', [bloque(-30, 17.6, 30, 30)], { cortes: [0.6], sombra: false });
    cartela(l, 'AREQUIPA', 3.8, 1.2, (x, y) => [x, 20.8 + y], AZUL, BLANCA[2]);
    l.poros(26, (x, y) => y > 18.4 && y < 23.6 && Math.abs(x) > 17.4);
    return { bg: bg({ a: l.fondo }), layers: [...l.capas(), ...pie('Rocoto', BLANCA[0], { letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
