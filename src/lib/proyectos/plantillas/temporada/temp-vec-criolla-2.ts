import { boton, cada, curva, linea, lleva, n, ov, pon, poly, text, type Layer, type Nodo } from '../_taller/_b';
// bodegón cubista de papel recortado: el hueco del cajón es el punto y la boca de la guitarra, el cero de «31.10»
const G = '#8c1a2b', C = '#f3e2bf', N = '#19110f', R = '#c8352f', T = '#d8b27c';
const MEDIA: Nodo[] = [[-30, 0, 1], [-29.4, -8], [-23, -13.6], [-13, -13.4], [-6, -9.4], [1, -9], [7, -11.6], [13, -10.6], [17, -5.4], [17.4, 0, 1]];
const pon2 = (p: Nodo[], x: number, y: number, k: number, g: number, s = 1) => curva(lleva(p.map(([a, b, e]): Nodo => e ? [a, b * s, 1] : [a, b * s]), x, y, k, g));
const BX = 10.4, BY = 14.2, A = -32;
export default { order: 41, id: 'temp-vec-criolla-2', name: 'Bodegón criollo', style: 'Insignia', occasion: 'Halloween y Canción Criolla',
  make: (s: any) => boton(s, G, () => [
    pon('Mesa', '#5e0f1d', 'M-40 12L40 -2V40H-40Z'),
    // cajón en tres planos
    pon('Cajón, costado', T, poly([[14.4, -25.6], [24, -29.6], [23, 1], [13, 4]])), pon('Cajón, tapa', C, poly([[-25.4, -22.6], [14.4, -25.6], [13, 3], [-27.4, 2.2]])), pon('Cajón, canto', R, poly([[-25.4, -22.6], [14.4, -25.6], [24, -29.6], [-15, -31]])), pon('Cajón, tornillos', N, [[12.2, -23.2], [-25.4, -0.2]].map(([x, y]) => ov(x, y, 0.65))),
    text('31', { name: 'Día', font: 'Alfa Slab One', size: 22.5, color: N, x: -8.6, y: -8.8, rot: -2, maxW: 30 }), pon('Hueco del cajón: el punto', N, ov(8, -5.2, 3)),
    // guitarra partida por el medio, cada mitad en su plano
    pon('Mástil', T, curva(lleva([[14, -3.4, 1], [60, -2.6, 1], [60, 2.6, 1], [14, 3.4, 1]], BX, BY, 1, A))), pon('Guitarra, media caja', N, pon2(MEDIA, BX - 0.6, BY - 0.8, 1.06, A)), pon('Guitarra, la otra media', R, pon2(MEDIA, BX + 1.4, BY + 1.2, 1.06, A, -1)), pon('Mástil, medio en sombra', N, curva(lleva([[16, 0, 1], [60, 0, 1], [60, 2.6, 1], [16, 3.4, 1]], BX, BY, 1, A))),
    pon('Boca: el cero', C, ov(BX, BY, 7.4, 9.2)), pon('Boca', N, ov(BX, BY, 3.1, 5.4)),
    text('1', { name: 'Mes, primera cifra', font: 'Alfa Slab One', size: 22.5, color: C, x: -5.8, y: 15.8, maxW: 14 }),
    linea('Cuerdas', '#f3e2bf', 0.35, cada(3, (i) => { const [[a, b], [c, d]] = lleva([[-9, -1.6 + i * 1.6], [60, -1.2 + i * 1.2]], BX, BY, 1, A); return `M${n(a)} ${n(b)}L${n(c)} ${n(d)}`; })),
  ] as Layer[]) };
