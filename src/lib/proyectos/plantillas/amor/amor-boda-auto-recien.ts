import { curva, girar, linea, lleva, pincelada, pon, text, type Layer, type Nodo } from '../_taller/_b';
// latas de leche vacías amarradas a la última letra: cada una rebota a su manera
const B = '#f8f8f6';
/** Lata echada: tapa abierta a la izquierda, dos nervios y la franja de la etiqueta, todo calado. */
const lata = (x: number, y: number, g: number, k = 1): string => { const q = (p: Nodo[]) => curva(lleva(p, x, y, k, g));
  return [
    q([[-13, -11.6, 1], [13.6, -11.6, 1], [16.6, -7], [17.4, 0], [16.6, 7], [13.6, 11.6, 1], [-13, 11.6, 1], [-10.4, 7], [-9.6, 0], [-10.4, -7]]),
    q([[2, -11.6, 1], [4.8, -6], [5.6, 0], [4.8, 6], [2, 11.6, 1], [4.8, 11.6, 1], [7.6, 6], [8.4, 0], [7.6, -6], [4.8, -11.6, 1]]),
    q([[-16, -11.8], [-13, -7], [-12.2, 0], [-13, 7], [-16, 11.8], [-19, 7], [-19.8, 0], [-19, -7]]),
    q([[-16, -8.4], [-14.9, -5], [-14.5, 0], [-14.9, 5], [-16, 8.4], [-17.1, 5], [-17.5, 0], [-17.1, -5]]),
  ].join(''); };
const L: [number, number, number, number][] = [[98, 20, 24, 1], [152, -18, -38, 1.02], [205, 18, 14, 1], [258, -12, -24, 1.02]];
// el cordel entra por la tapa de cada lata y sigue desde el fondo
const boca = ([x, y, g, k]: (typeof L)[number], u: number): Nodo => { const [a, b] = lleva([[u, 0]], x, y, k, g)[0]; return [a, b]; };
const tramo = (a: Nodo, b: Nodo, c: number) => pincelada([[a[0], a[1], 2.8], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + c, 2.8], [b[0], b[1], 2.8]]);
export default { order: 18, id: 'amor-boda-auto-recien', name: 'Recién casados', style: 'Gráfico', occasion: 'Boda', product: 'auto', zone: 'banda', base: '#25282d',
  make: () => ({ layers: [
    text('recién casados', { x: 59, align: 'right', name: 'Frase', font: 'DM Serif Display', size: 53, color: B, y: 4, maxW: 346 }),
    pon('Latas', B, L.map((l) => lata(...l)), { holes: true }),
    pon('Cordel', B, [pincelada([[57, 16.6, 2.6], [64, 22, 2.8], [70, 20, 2.8], [boca(L[0], -18.6)[0], boca(L[0], -18.6)[1], 2.8]]), tramo(boca(L[0], 20.6), boca(L[1], -18.6), 5), tramo(boca(L[1], 20.6), boca(L[2], -18.6), -4), tramo(boca(L[2], 20.6), boca(L[3], -18.6), 4)]),
  ] }) };
