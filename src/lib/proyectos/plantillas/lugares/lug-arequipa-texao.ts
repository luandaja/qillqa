// Arequipa, flora: el texao (Tropaeolum majus), la flor trepadora de los muros y andenes de la ciudad. Cinco pétalos: los dos de arriba con
// sus guías, los tres de abajo angostos en la uña; espuela larga atrás; hoja redonda con el pecíolo al centro y los nervios en rueda.
// Las hojas hacen aquí de rosetas y veneras: la misma talla, la planta del lugar.
import { bg } from '../../../botones/templates/kit';
import { BLANCA, disco, figura, lleva, muro, OCRE, ROJA, tallo, union } from './_sillar';
import { pie } from './_pie';
import { azar, type Nodo } from './_dibujo';
import { enRedondo } from './_redondo';

type H = readonly [x: number, y: number, r: number, g: number, sem: number];
const K = 8;
/** Escudo redondo apenas ondulado; el pecíolo no cae en el medio exacto. */
const hoja = ([x, y, r, g, sem]: H) => { const z = azar(sem), a = z(0, 6), b = z(0, 6); return figura(lleva(Array.from({ length: 22 }, (_, i): Nodo => { const t = (i / 22) * Math.PI * 2, v = 1 + 0.022 * Math.sin(3 * t + a) + 0.018 * Math.sin(7 * t + b); return [Math.cos(t) * v * r, Math.sin(t) * v * r * 0.95]; }), x, y, g), 1); };
const nervios = ([x, y, r, g]: H): Nodo[][] => Array.from({ length: K }, (_, i) => { const t = (i / K) * Math.PI * 2, a = [Math.cos(t), Math.sin(t) * 0.95], o = -0.26 * r; return lleva([[o + a[0] * r * 0.12, a[1] * r * 0.12], [o * 0.5 + a[0] * r * 0.5, a[1] * r * 0.5], [a[0] * r * 0.82, a[1] * r * 0.82]], x, y, g); });
/** Cada nervio se abre en dos antes del borde. */
const horquillas = ([x, y, r, g]: H): Nodo[][] => Array.from({ length: K }, (_, i) => { const t = (i / K) * Math.PI * 2, p = (u: number, d: number): Nodo => [Math.cos(t + d) * r * u - 0.26 * r * (1 - u), Math.sin(t + d) * r * u * 0.95]; return lleva([p(0.56, 0), p(0.83, 0.26)], x, y, g); });
const HOJAS: H[] = [[-12.4, -10.6, 6.7, 30, 3], [13.8, 7.2, 6.8, 200, 8], [-14.8, 8.4, 6.2, -60, 21], [17.6, -17, 5.6, 120, 5]];
// pétalos, con el centro de la flor en el origen y hacia la derecha
const ALTO: Nodo[] = [[0.9, -0.5, 1], [3, -2.2], [6.4, -4.3], [9.2, -3.5], [9.6, -1.6], [10.3, 0.2], [9.4, 2], [8.8, 3.8], [6, 4.2], [3, 2.1], [0.9, 0.5, 1]];
const BAJO: Nodo[] = [[1.2, -0.4, 1], [3.6, -0.7, 1], [4.6, -3], [7.4, -4], [9.4, -2.7], [9.8, -0.4], [9.9, 1.6], [8.8, 3.4], [6.4, 3.8], [4.4, 2.8], [3.6, 0.7, 1], [1.2, 0.4, 1]];
const X = 2.2, Y = -2.6;

export default enRedondo({ order: 8, id: 'lug-arequipa-texao', name: 'Arequipa, el texao', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = muro('almagre', 52, { liso: -11, s: 0.83, piso: 17.6 });
    l.talla('Guía', [tallo([[-13, 20], [-9.6, 15], [-7, 10.6], [-6.6, 6], [-8, -1.6], [-4.8, -9], [2, -14.4], [9, -16.4], [13.4, -12], [12.6, -4], [12.6, 2], [13.6, 6]], 1.7)], { cortes: [0.65] });
    l.talla('Pecíolos', [tallo([[-8.6, -4], [-11, -5.4], [-12.6, -9]], 1.1), tallo([[-7.4, 11], [-11, 12.4], [-14.6, 9]], 1.1), tallo([[10, -16], [13.6, -19.6], [17, -17.6]], 1.1)], { cortes: [0.4], sombra: false });
    // flor de costado: cáliz con su espuela larga y pétalos que se abren
    const C = (f: readonly Nodo[]) => figura(lleva(f, 0.6, 12.4, 6, 0.9), 3);
    l.talla('Pedúnculo', [tallo([[-7, 4.6], [-4.8, 8.6], [0.8, 11.8]], 1.1)], { cortes: [0.4], sombra: 0.5 });
    l.talla('Capullo, pétalos de atrás', [C([[0.6, -1.2, 1], [2.2, -3], [5, -3.9], [7, -3.2], [6.4, -1.6], [4, -0.6, 1], [2, 0, 1]])], { p: OCRE, cortes: [0.5], sombra: 0.7 });
    l.talla('Capullo, pétalos de adelante', [C([[0.8, -0.4, 1], [3.4, -0.9], [6.8, -1.4], [8, 0.2], [7.2, 2], [4.6, 2.6], [2, 1.5, 1]])], { p: OCRE, cortes: [0.5], sombra: 0.5, sobre: OCRE[4] });
    l.talla('Capullo, espuela', [C([[3.2, -1.3, 1], [1.2, -1.9], [-0.6, -1.4], [-3, -0.4], [-5.2, 0.8], [-6.4, 2.8], [-6, 3.6, 1], [-4.6, 2.2], [-2.4, 1.5], [0.2, 1.7], [1.6, 2], [3.4, 1.9, 1], [2.4, 0.3]])], { cortes: [0.45], sombra: 0.5 });
    l.talla('Hojas', HOJAS.map(hoja), { cortes: [0.8], sombra: 1 }).canal('Nervios en rueda', [...HOJAS.flatMap(nervios), ...HOJAS.flatMap(horquillas)], 0.66, BLANCA, 1).talla('Ombligos', HOJAS.map(([x, y, r, g]) => { const a = (g * Math.PI) / 180; return disco(x - Math.cos(a) * r * 0.26, y - Math.sin(a) * r * 0.26, 0.8, 8); }), { cortes: [0.3], sombra: 0.3, sobre: BLANCA[4] });
    l.talla('Flor, pétalos de abajo', [18, 90, 162].map((g) => figura(lleva(BAJO, X, Y, g, 0.98), 4)), { p: OCRE, cortes: [0.6, 0.6], sombra: 1 });
    l.talla('Flor, pétalos de arriba', [-54, -126].map((g) => figura(lleva(ALTO, X, Y, g, 1.02), 4)), { p: OCRE, cortes: [0.6, 0.6], sombra: 0.8 });
    l.canal('Guías de la flor', [-54, -126].flatMap((g) => [[[1.6, 0], [4, 0], [7, 0]], [[1.8, -0.6], [3.8, -1.3], [6.2, -2.2]], [[1.8, 0.6], [3.8, 1.3], [6.2, 2.2]]].map((c) => lleva(c as unknown as Nodo[], X, Y, g, 1.02))), 0.85, ROJA);
    l.canal('Pliegues de abajo', [18, 90, 162].flatMap((g) => [[[4.6, 0], [8, 0]]].map((c) => lleva(c as unknown as Nodo[], X, Y, g))), 0.6, OCRE);
    l.echa('Garganta', ROJA[4], [disco(X, Y, 1.75, 12)]); l.echa('Estambres', OCRE[0], [0, 72, 144, 216, 288].map((g) => disco(X + Math.cos((g * Math.PI) / 180) * 0.85, Y + Math.sin((g * Math.PI) / 180) * 0.85, 0.4, 6)));
    return { bg: bg({ a: l.fondo }), layers: [...l.capas(), ...union(), ...pie('Flor de texao', BLANCA[0], { corre: 1.7, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } }, { k: 0.88, sin: /^Pintura gastada/ });
