// Arequipa, turismo: el Misti desde un arco de sillar, como en el mirador de Yanahuara, que tiene escritos grabados en sus
// arcos; aquí va el nombre. Las jambas llevan el zigzag del tercio bajo de las columnas de la Compañía. El volcán se talla como la piedra:
// planos netos, faldas anchas cortadas por quebradas, cumbre apenas truncada.
import { bg, type Template } from '../../../botones/templates/kit';
import { BLANCA, bloque, cartela, figura, losa, OCRE, ROJA, roseta, tallo } from './_sillar';
import { pie } from './_pie';
import type { Nodo, Pt } from './_dibujo';

const CY = -0.5, R = 14.8, RA = 21.2;
const arco = (r: number, a0 = 180, a1 = 360, k = 28): Pt[] => Array.from({ length: k + 1 }, (_, i): Pt => { const t = ((a0 + ((a1 - a0) * i) / k) * Math.PI) / 180; return [Math.cos(t) * r, CY + Math.sin(t) * r]; });
const f = (...p: Nodo[]) => figura(p, 1), e = (...p: Pt[]) => f(...p.map(([x, y]): Nodo => [x, y, 1]));

export default { order: 8, id: 'lug-arequipa-misti', name: 'Arequipa, el Misti', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = losa('anil', 12, 0);
    // el volcán, más ancho que el arco: solo la cumbre y las faldas caben
    l.echa('Misti', BLANCA[3], [e([-19, 14], [-19, 7.6], [-15, 5], [-11, 2], [-7.4, -2], [-4.8, -5.4], [-3, -7.4], [-1.4, -7], [0.4, -7.9], [2.4, -7.2], [4.4, -5], [7.2, -1.6], [11, 2.4], [15, 5.4], [19, 7.8], [19, 14])]);
    l.echa('Misti, faldas en sombra', BLANCA[4], [e([0.4, -7.9], [2.4, -7.2], [4.4, -5], [7.2, -1.6], [11, 2.4], [15, 5.4], [19, 7.8], [19, 14], [10, 14], [8.6, 9], [5.4, 5.4], [5.8, 2.4], [2.6, -0.6], [2.4, -3.6], [0.6, -5.4]), e([-2.4, -5], [-2.2, -1.4], [-4.6, 3], [-6.6, 8.6], [-3.4, 5.4], [-1, 0.6], [-0.8, -3]), e([-6.2, -1.6], [-8, 2.6], [-12.4, 7.2], [-8.6, 5.6], [-5.6, 1.6])]);
    l.echa('Misti, faldas en luz', BLANCA[2], [e([-3, -7.4], [-4.8, -5.4], [-7.4, -2], [-11, 2], [-15, 5], [-12.2, 5.4], [-8, 1.6], [-5.2, -2.6], [-3.2, -4.8]), e([-0.6, -6], [0.8, -3.4], [0.8, 0.4], [3, 3.4], [3.4, 8.4], [0.8, 4.6], [-1, 8.4], [-0.2, 2], [-0.2, -2.6]), e([4, -3.6], [6.4, 0.4], [10.4, 4.4], [13.6, 8.6], [9.4, 5.6], [6.4, 3]) ]);
    l.echa('Misti, nieve de la cumbre', BLANCA[0], [e([-3, -7.4], [-1.4, -7], [0.4, -7.9], [2.4, -7.2], [3.6, -5.9], [2.4, -6.1], [1.8, -4.4], [0.8, -6], [-0.6, -5], [-1.2, -3.2], [-2, -5.6], [-3.4, -4.8], [-4.2, -6.1])]);
    // andenes de la campiña: muro de piedra y chacra
    const anden = (y: number, h: number, c: number, d: number): Pt[] => figura([[-17, y + c, 1], [-7, y + d], [2, y], [10, y - d], [17, y - c * 0.6, 1], [17, y + h, 1], [-17, y + h, 1]], 4);
    for (const [i, [y, c, d]] of ([[8.4, -0.6, 0.5], [12.4, 0.8, -0.6], [16.8, -0.9, 0.6], [21.6, 0.5, -0.4]] as const).entries()) l.talla(`Andén ${i + 1}, muro`, [anden(y, 14, c, d)], { cortes: [0.45], sombra: 0.4, sobre: i ? OCRE[4] : BLANCA[4] }).echa(`Andén ${i + 1}, chacra`, i % 2 ? OCRE[1] : OCRE[2], [anden(y + 2, 14, c, d)]);
    l.canal('Surcos de la chacra', [...Array.from({ length: 13 }, (_, i): Nodo[] => { const x = -13.6 + i * 2.2; return [[x, 15], [x - 0.5, 16.2]]; }), ...Array.from({ length: 12 }, (_, i): Nodo[] => { const x = -13 + i * 2.4; return [[x, 19.3], [x + 0.6, 21]]; })], 0.7, OCRE, 1);
    l.echa('Muros, juntas', BLANCA[4], ([[8.4, -0.6, 0.5], [12.4, 0.8, -0.6], [16.8, -0.9, 0.6], [21.6, 0.5, -0.4]] as const).flatMap(([y, , d], i) => [-13, -9.6, -6.4, -3, 0.4, 3.6, 7, 10.2, 13.2].map((x) => { const u = x + (i % 2) * 1.5, v = y + d * Math.cos((u + 7) / 5.4) * 0.8; return bloque(u - 0.1, v + 0.7, u + 0.1, v + 1.9); })));
    // el arco
    const muro: Pt[] = [[-30, -30], [30, -30], [30, 30], [R, 30], [R, CY], ...arco(R).reverse().slice(1), [-R, 30], [-30, 30]];
    l.echa('Intradós en sombra', BLANCA[4], [[[-R - 0.6, 30], ...arco(R + 0.6, 180, 318), ...arco(R, 180, 318).map(([x, y]): Pt => [x * 0.93 + 0.7, (y - CY) * 0.93 + CY + 0.5]).reverse(), [-R + 1.7, 30]]]); l.echa('Intradós en luz', BLANCA[1], [[...arco(R + 0.6, 318, 360), [R + 0.6, 30], [R - 1, 30], [R - 1, CY], ...arco(R, 318, 360).map(([x, y]): Pt => [x * 0.975 - 0.65, y + 0.1]).reverse()]]);
    l.talla('Muro', [muro], { cortes: [0.7], sombra: false });
    l.talla('Rosca', [[...arco(RA), ...arco(R + 0.8).reverse()]], { cortes: [0.75], sombra: 0.8, sobre: BLANCA[4] });
    l.echa('Rosca, almagre', ROJA[2], [[...arco(RA - 1.4, 183, 357), ...arco(R + 1.9, 183.4, 356.6).reverse()]]); l.echa('Rosca, filo en sombra', ROJA[4], [[...arco(RA - 1.4, 183, 357), ...arco(RA - 1.85, 183, 357).reverse()]]);
    // jambas en zigzag, imposta y rosetas
    const diente = (s: number, y: number): Pt[] => tallo([0, 1, 2, 3, 4].map((i): Nodo => [s * 19 + (i - 2) * 1.75, y + (i % 2 ? -1.1 : 1.1), 1]), 1.7, [1, 1], 1);
    l.echa('Jambas, fondo', BLANCA[4], [-1, 1].map((s) => bloque(s * 19 - 3.4, 4, s * 19 + 3.4, 28)));
    l.talla('Jambas en zigzag', [-1, 1].flatMap((s) => [6.2, 9, 11.8, 14.6, 17.4, 20.2, 23, 25.8].map((y) => diente(s, y))), { cortes: [0.5], sombra: false });
    l.talla('Imposta', [bloque(-23.4, 0, -R + 0.9, 3.4), bloque(R - 0.9, 0, 23.4, 3.4)], { cortes: [0.7], sombra: 0.8, sobre: BLANCA[4] });
    l.talla('Rosetas', roseta(18.8, -18.6, 3.7, 8, 12), { cortes: [0.34], sombra: 0.5, sobre: BLANCA[4] });
    const medio = (RA - 1.4 + R + 1.9) / 2;
    cartela(l, 'AREQUIPA', 2.35, 1.75, (x, y) => { const a = x / medio - Math.PI / 2, q = medio - y; return [Math.cos(a) * (q + 0.28), CY + Math.sin(a) * (q + 0.28)]; }, BLANCA, ROJA[2]);
    l.poros(46, (x, y) => Math.hypot(x, y - CY) > RA + 0.6 && y < -1 && Math.hypot(Math.abs(x) - 18.8, y + 18.6) > 6);
    return { bg: bg({ a: l.fondo }), layers: [...l.capas(), ...pie('Volcán Misti', ROJA[3], { letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
