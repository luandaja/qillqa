// Tarapoto, flora: el sacha inchi (Plukenetia volubilis), el maní del inca; San Martín es la región que más produce y Lamas, una de las provincias con
// más sembradores. Enredadera de hoja acorazonada, borde aserrado y tres nervios; el fruto es una cápsula en estrella, casi siempre de cuatro puntas
// (a veces cinco), que al madurar se pone negra y guarda una semilla por celda. La panza de las vasijas de Chazuta lleva un tallo en S con roleos: aquí es el bejuco.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { barro, E, lleva, union } from './_lamas';
import type { Nodo } from './_dibujo';
import { enRedondo } from './_redondo';

/** Hoja: el pecíolo entra por el origen, entre los dos lóbulos, y la punta mira a +x. */
const HOJA: Nodo[] = [[0, 0, 1], [-1.5, -1.5], [-0.9, -3.5], [1.5, -4.2], [4.6, -3.2], [7.4, -1.5], [10.4, 0, 1], [7.4, 1.5], [4.6, 3.2], [1.5, 4.2], [-0.9, 3.5], [-1.5, 1.5]];
const NERVIOS: Nodo[][] = [[[0, 0], [4, 0.12], [8.6, 0]], [[0.2, -0.3], [1.6, -1.9], [4.6, -2.3]], [[0.2, 0.3], [1.6, 1.9], [4.6, 2.3]]];
const estrella = (k: number, R: number, q: number): Nodo[] => Array.from({ length: k }, (_, i) => { const a = (i * 2 * Math.PI) / k - Math.PI / 2, p = Math.PI / k, pt = (t: number, s: number): Nodo => [Math.cos(a + t) * s, Math.sin(a + t) * s]; return [pt(-p * 0.52, R * 0.71), [Math.cos(a) * R, Math.sin(a) * R, 1] as Nodo, pt(p * 0.52, R * 0.71), [Math.cos(a + p) * q, Math.sin(a + p) * q, 1] as Nodo]; }).flat();
const SEMILLA: Nodo[] = [[0, -1.75], [1.2, -0.9], [1.3, 0.5], [0, 1.6], [-1.3, 0.5], [-1.2, -0.9]], CELDA: Nodo[] = [[0, -1.6, 1], [1.8, -3.2], [1.95, -5.4], [0, -8.1, 1], [-1.95, -5.4], [-1.8, -3.2]];

export default enRedondo({ order: 25, id: 'lug-tarapoto-sacha-inchi', name: 'Tarapoto, el sacha inchi', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = barro(41); l.vetas(E.miel, 34); l.acomoda(0.86, 0, -2.3);
    // el bejuco: sube del zócalo por la izquierda, da la vuelta a la cápsula grande y se enrolla a la derecha
    const B: Nodo[][] = [[[-15.4, 17], [-12.4, 12.6], [-11.4, 7.6], [-13, 1.4], [-11.6, -5.4], [-6.4, -10.6], [0.6, -13], [8.4, -12], [13.8, -7.4], [15, -0.6], [13.4, 6.4], [16.6, 11], [20, 9.4], [20.4, 6.8], [18.2, 6.4]]];
    l.echa('Bejuco', E.negro, B.map((b) => l.trazo(b, 1.05, [1, 1], 8)));
    // hojas con su pecíolo: [raíz en el bejuco, sitio de la hoja, giro, tamaño, roja]
    const hs: [number, number, number, number, number, number, 0 | 1][] = [[-13, 2.6, -17.9, 2.4, -106, 0.84, 1], [-8.4, -8.8, -8.9, -12.2, -100, 0.74, 0], [2.4, -13, 5.6, -17.5, -4, 0.8, 1], [14.6, -3.6, 19.6, -3.4, -86, 0.76, 0], [-12.8, 11.2, -14.8, 9.6, 196, 0.72, 0], [-11.7, 8.4, -8.6, 11, 8, 0.8, 1], [13.6, 7.4, 11.2, 9.4, 164, 0.74, 0]];
    l.echa('Pecíolos', E.negro, hs.map(([a, b, x, y]) => l.trazo([[a, b], [(a + x) / 2, (b + y) / 2 - 0.4], [x, y]], 0.62, [1, 0.8], 3)));
    const zar: Nodo[][] = [[[-2.4, -12.6], [-1.4, -15.6], [-3, -17.6], [-5, -16.6], [-4.2, -15]], [[17.4, 11.6], [17.2, 14.6], [14.6, 15.6], [13.2, 13.8], [14.9, 12.9]]];
    l.echa('Zarcillos', E.rojo, zar.map((z) => l.trazo(z, 0.55, [0.9, 0.45], 6)));
    for (const c of [0, 1] as const) l.echa(c ? 'Hojas rojas' : 'Hojas negras', c ? E.rojo : E.negro, hs.filter((h) => h[6] === c).map(([, , x, y, g, s]) => l.dentada(lleva(HOJA, x, y, g, s), 0.5, 0.42)));
    l.echa('Nervios', E.blanco, hs.flatMap(([, , x, y, g, s]) => NERVIOS.map((q) => l.trazo(lleva(q, x, y, g, s), 0.44, [0.9, 0.35], 4))));
    // la cápsula grande, madura y abierta: cuatro celdas, cuatro semillas
    const X = 0.9, Y = -0.6, g = 6, R = 10.4;
    l.echa('Pedúnculo', E.negro, [l.trazo([[0.6, -13], [0.3, -11.4], [1, -9.6]], 0.9, [1, 1], 3)]);
    l.echa('Cápsula', E.negro, [l.mancha(lleva(estrella(4, R, 4.9), X, Y, g), 7, 0.04)]);
    const cs = [0, 1, 2, 3].map((i) => (p: readonly Nodo[]) => lleva(p, X, Y, g + i * 90));
    l.echa('Celdas', E.naranja, cs.map((c) => l.mancha(c(CELDA), 6, 0.03))); l.echa('Semillas', E.negro, cs.map((c) => l.mancha(c(SEMILLA.map(([x, y]): Nodo => [x, y - 4.9])), 5, 0.02)));
    l.echa('Costuras', E.blanco, cs.map((c) => l.trazo(c([[2.5, -3], [2.75, -5], [1.5, -7.6]]), 0.34, [0.6, 0.3], 4))); l.echa('Centro de la cápsula', E.blanco, [l.punto(X, Y, 0.8)]);
    // dos cápsulas tiernas, cerradas
    const ch = [[18.8, 4, 3.7, 14, 14.2, 1.6], [-17.2, -13.4, 3.7, -10, -11.6, -5.6]] as const;
    l.echa('Pedúnculos tiernos', E.negro, ch.map(([x, y, , , a, b]) => l.trazo([[a, b], [(a + x) / 2, (b + y) / 2 - 1], [x, y]], 0.62, [1, 0.8], 4)));
    l.echa('Cápsulas tiernas', E.naranja, ch.map(([x, y, s, a]) => l.mancha(lleva(estrella(4, s, s * 0.5), x, y, a), 5, 0.02)));
    l.echa('Costuras tiernas', E.negro, ch.flatMap(([x, y, s, a]) => [0, 1, 2, 3].map((i) => l.trazo(lleva([[0, -0.4], [0, -s * 0.8]], x, y, a + i * 90), 0.42, [0.9, 0.4], 2))));
    return { bg: bg({ a: E.tierra }), layers: [...l.capas, ...union(), ...pie('Sacha inchi', E.negro, { esquina: 'arriba-derecha' })] };
  } });
