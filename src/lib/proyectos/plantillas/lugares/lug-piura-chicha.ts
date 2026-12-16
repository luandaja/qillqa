// Piura, gastronomía: la chicha de jora de Catacaos, la que acompaña al seco de chabelo. La chichera saca la chicha de la tinaja con un poto
// (calabaza seca) y ofrece otro; la bandera blanca es la señal de que hay chicha. La blusa de lunares, el sombrero de paja y las trenzas se
// ven en las figuras de Chulucanas; la postura y el dibujo son propios. Los ojos cerrados van como una sola curva, serenos.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { aro, BARRO as B, bola, faja, hilo, llena, lunar, nombre, pieza, plano, raya, rollo, trazo, vasija, type Masa } from './_negativo';
import type { Pt } from './_dibujo';

const pasos = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);

export default { order: 11, id: 'lug-piura-chicha', name: 'Piura, la chicha de jora', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pieza();
    p.echa('Suelo', B.humo, [llena([[-32, 14, 1], [-14, 14.4], [0, 14.6], [14, 14.4], [32, 14, 1], [32, 30, 1], [-32, 30, 1]], 5)]);
    // bandera blanca en su caña
    p.echa('Caña', B.siena, [raya([[-19.4, 14], [-17.2, -20.6]], 0.85)]);
    p.reserva('Bandera blanca', B.crema, [llena([[-17.3, -20, 1], [-13.4, -20.6], [-10, -19.2], [-6.4, -20, 1], [-7, -16.4], [-6.2, -13, 1], [-9.6, -12.2], [-13.2, -13.8], [-17, -13, 1]], 6)], 0.3);
    p.echa('Pliegues', B.arena, [trazo([[-13.6, -20], [-14.2, -17], [-13.4, -14.2]], 0.5, 0.2), trazo([[-10, -18.6], [-10.5, -16], [-9.7, -13]], 0.5, 0.2)]);
    // pollera: una vasija ancha
    const X = 6.4, falda = vasija(X, [[-1, 5.6], [2, 8.6], [6, 12.2], [10, 14.2], [13.6, 14.6], [16, 13.6]], 0.12), f = falda.en;
    p.echa('Pollera', B.humo, [falda.silueta]);
    p.reserva('Pollera, cenefa', B.terracota, [faja(f, 0.76, 0.93)], 0.22);
    p.echa('Pollera, triángulos', B.crema, pasos(-0.92, 0.76, 9).map((u) => plano(f, [u, 0.922], [u + 0.08, 0.78], [u + 0.16, 0.922])));
    p.reserva('Pollera, hilos', B.arena, [0.31, 0.42, 0.53, 0.64].map((v, j) => hilo(f, pasos(-0.9, 0.9, 28).map((u, i): [number, number] => [u, v + (i % 2 ? 0.018 : -0.018) * (1 + j * 0.2)]), 0.42)), 0.12);
    // trenza de atrás, torso y blusa
    const torso = vasija(X, [[-10.4, 2.4], [-8.6, 4.8], [-6.4, 6.2], [-2, 6.1], [0.6, 5.8]], 0.14);
    p.echa('Blusa', B.humo, [torso.silueta]);
    const t = torso.en, red = [0.3, 0.5, 0.7, 0.9].flatMap((v, j) => pasos(-0.84 + (j % 2) * 0.14, 0.84 - (j % 2) * 0.14, 6 - (j % 2)).map((u) => lunar(t, u, v, 0.115, 0.075, 12)));
    p.echa('Blusa, lunares', B.crema, red);
    // cuello y cara
    const piel = B.terracota, cx = X - 0.4, cy = -13.6;
    p.echa('Cuello', piel, [llena([[cx - 1.9, -11.5, 1], [cx + 2, -11.5, 1], [cx + 2.3, -9.4], [cx + 3.6, -8.2, 1], [cx + 0.3, -6.6], [cx - 3, -8.2, 1], [cx - 2, -9.4]], 4)]);
    p.echa('Pelo', B.humo, [llena([[cx - 4.5, -12], [cx - 4.7, -15.4], [cx - 3, -18], [cx, -18.8], [cx + 3.1, -18], [cx + 4.8, -15.4], [cx + 4.6, -12], [cx + 3, -10.4], [cx - 3, -10.4]], 6)]);
    p.echa('Cara', piel, [llena([[cx - 3.5, cy - 1.6], [cx - 1.6, cy - 3.5], [cx + 1.7, cy - 3.5], [cx + 3.6, cy - 1.6], [cx + 3.5, cy + 1], [cx + 2, cy + 3.2], [cx, cy + 3.9], [cx - 2, cy + 3.2], [cx - 3.5, cy + 1]], 6)]);
    const ojo = (s: number): Masa => trazo([[cx + s * 0.7, cy - 0.5], [cx + s * 1.05, cy - 0.12], [cx + s * 1.65, cy + 0.06], [cx + s * 2.25, cy - 0.14], [cx + s * 2.65, cy - 0.55]], 0.4, 0.3, 5);
    p.echa('Rasgos', B.humo, [ojo(-1), ojo(1), trazo([[cx - 2.75, cy - 1.55], [cx - 1.8, cy - 1.95], [cx - 0.8, cy - 1.85]], 0.3, 0.3), trazo([[cx + 2.75, cy - 1.55], [cx + 1.8, cy - 1.95], [cx + 0.8, cy - 1.85]], 0.3, 0.3), trazo([[cx - 1.2, cy + 2.05], [cx, cy + 2.4], [cx + 1.25, cy + 1.95]], 0.3, 0.26)]);
    p.echa('Nariz y mejillas', B.siena, [llena([[cx - 0.2, cy - 0.9, 1], [cx + 0.3, cy + 0.6], [cx + 0.75, cy + 1], [cx, cy + 1.4], [cx - 0.75, cy + 1], [cx - 0.35, cy + 0.5]], 4)]);
    // sombrero de paja: copa y ala, tejido en anillos
    const copa = vasija(X - 0.3, [[-22, 2.4], [-21.4, 3.6], [-19.4, 4.1], [-17.6, 4.3]], 0.16), ala: Masa = bola(X - 0.3, -17.3, 9.2, 2.5, 34, -0.04);
    p.reserva('Ala del sombrero', B.arena, [ala], 0.3).echa('Ala, tejido', B.siena, [[bola(X - 0.3, -17.3, 7.6, 1.85, 30, -0.04)[0], [...bola(X - 0.3, -17.3, 7.2, 1.62, 30, -0.04)[0]].reverse()]]);
    p.reserva('Copa del sombrero', B.arena, [[[...copa.silueta[0]]]], 0.24).echa('Cinta', B.humo, [faja(copa.en, 0.7, 1.02)]).echa('Cinta, puntos', B.crema, pasos(-0.75, 0.75, 6).map((u) => lunar(copa.en, u, 0.86, 0.08, 0.07, 8)));
    // tinaja
    const tin = vasija(-13, [[-3.6, 4.3], [-2.4, 3.6], [-1, 4.2], [2, 7.6], [6.6, 9.2], [11, 8], [15, 5]], 0.16), g = tin.en;
    p.echa('Tinaja, borde de humo', B.humo, [[[...tin.silueta[0].map(([x, y]): Pt => [-13 + (x + 13) * 1.07, 5 + (y - 5) * 1.05])]]]);
    p.echa('Tinaja', B.terracota, [tin.silueta]);
    p.reserva('Tinaja, franja', B.humo, [faja(g, 0.36, 0.74)], 0.2, B.siena);
    const us = [-0.82, -0.49, -0.165, 0.165, 0.49, 0.82];
    p.reserva('Tinaja, lunares', B.crema, us.map((u) => lunar(g, u, 0.55, 0.148, 0.155, 22)), 0.2).echa('Tinaja, aros', B.siena, us.flatMap((u) => [aro(g, u, 0.55, 0.085, 0.09, 0.32, 14), lunar(g, u, 0.55, 0.022, 0.024, 8)]));
    p.reserva('Boca de la tinaja', B.arena, [bola(-13, -3.7, 5.4, 1.75, 30)], 0.3).echa('Chicha', B.ocre, [bola(-13, -3.5, 4.2, 1.1, 26)]).echa('Espuma', B.crema, [bola(-15, -3.5, 0.6, 0.3, 9), bola(-13.6, -3.1, 0.45, 0.24, 8), bola(-11.2, -3.2, 0.5, 0.26, 8)]);
    // brazo que saca con el poto
    const b1 = rollo([[1.4, -6.4, 2.5], [-2.4, -5, 2.2], [-5.4, -6.4, 1.6], [-8.6, -9.2, 1.15]], 0.2);
    const manga = rollo([[2.2, -6.6, 2.9], [-1.2, -5.2, 3], [-3.6, -4.9, 2.9]], 0.3);
    p.echa('Brazo que sirve', piel, [b1.silueta]);
    p.reserva('Manga', B.humo, [manga.silueta], 0.22, B.arena).echa('Manga, lunares', B.crema, [0.18, 0.5, 0.82].flatMap((v, j) => pasos(-0.7 + (j % 2) * 0.2, 0.7 - (j % 2) * 0.2, 3 - (j % 2)).map((u) => lunar(manga.en, u, v, 0.17, 0.12, 12))));
    const poto = vasija(-10.8, [[-11, 3], [-9.4, 2.9], [-7.8, 1.7]], 0.2);
    p.reserva('Poto que sirve', B.arena, [poto.silueta], 0.28).echa('Poto, boca', B.siena, [bola(-10.8, -11, 3, 0.85, 22)]).echa('Dedos', piel, [0, 1, 2].map((i) => bola(-8.5 - i * 0.15, -10.1 + i * 0.95, 0.95, 0.52, 10, 0.1)));
    // brazo que ofrece
    const b2 = rollo([[11.8, -5.6, 2.5], [14.6, -1, 2.2], [12.6, 3.4, 1.8], [8.6, 4.6, 1.4]], 0.2), m2 = rollo([[11, -6.8, 2.8], [13.8, -4, 3], [15, -0.8, 2.9]], 0.3);
    p.reserva('Brazo que ofrece', piel, [b2.silueta], 0.22, B.humo);
    p.reserva('Otra manga', B.humo, [m2.silueta], 0.22, B.arena).echa('Otra manga, lunares', B.crema, [0.18, 0.5, 0.82].flatMap((v, j) => pasos(-0.7 + (j % 2) * 0.2, 0.7 - (j % 2) * 0.2, 3 - (j % 2)).map((u) => lunar(m2.en, u, v, 0.17, 0.12, 12))));
    // trenzas con su lazo
    const tr = (s: number) => pasos(0, 5, 5).map((i) => bola(cx + s * (4.4 + i * 0.12), -11.4 + i * 1.55, 1.05 - i * 0.07, 0.95, 12, s * 0.5));
    p.reserva('Trenzas', B.humo, [...tr(-1), ...tr(1)], 0.16, B.ocre);
    p.echa('Lazos', B.ocre, [-1, 1].map((s) => bola(cx + s * 5.1, -2.5, 0.7, 0.8, 10)));
    const mate = vasija(5.2, [[1.2, 4.2], [3.4, 4], [5.8, 2.2]], 0.2);
    p.reserva('Poto que ofrece', B.arena, [mate.silueta], 0.3, B.humo).echa('Poto, dibujo', B.siena, [...pasos(-0.75, 0.75, 6).map((u) => lunar(mate.en, u, 0.45, 0.07, 0.13, 10))]);
    p.echa('Poto, filo', B.crema, [bola(5.2, 1.2, 4.2, 1.2, 26)]).echa('Poto, chicha', B.ocre, [bola(5.2, 1.35, 3.5, 0.85, 22)]).echa('Dedos de la otra mano', piel, [0, 1, 2].map((i) => bola(8.7 - i * 0.35, 2.7 + i * 0.95, 1, 0.55, 10, 0.15)));
    nombre(p, 21, { r: 3.08, paso: 7.1, alto: 4.1, arco: -0.14 });
    return { bg: bg({ a: B.ocre }), layers: [...p.capas(), ...pie('Chicha de jora', B.humo, { esquina: 'arriba-derecha' })] };
  } } satisfies Template;
