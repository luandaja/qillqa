// Piura, fauna: la ballena jorobada (Megaptera novaeangliae), la que salta frente a Los Órganos y Máncora. La panza va a la vista, con sus
// surcos (tiene de 14 a 35; aquí se ven los de un lado), la aleta de un tercio del cuerpo con nudos en el filo, y los nudos de la cabeza.
// El cuerpo es un rollo de barro: el lomo lo ennegrece el humo y la panza es lo que se tapó con arcilla.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { aro, BARRO as B, bola, crece, hilo, llena, lunar, nombre, pieza, rollo, type Masa } from './_negativo';
import type { Nodo, Pt } from './_dibujo';

const pasos = (a: number, b: number, k: number) => Array.from({ length: k + 1 }, (_, i) => a + ((b - a) * i) / k);
const ola = (y: number, alto: number, largo: number, fase: number): Pt[] => pasos(-32, 32, 96).map((x): Pt => [x, y - alto + alto * Math.abs(Math.cos(((x + fase) / largo) * Math.PI))]);

export default { order: 11, id: 'lug-piura-ballena', name: 'Piura, la ballena jorobada', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pieza(0.96, 14), c = rollo([[9.8, 20, 9.4], [9.4, 12, 9.2], [7.6, 4, 9.2], [4, -3.4, 8.9], [-1.6, -9.8, 7.9], [-8.2, -14.4, 5.9], [-13.6, -17, 3.5], [-15.6, -17.8, 2.2]], 0.3), en = c.en;
    // el agua que levantó: lunares que siguen el lomo, cada vez más chicos
    p.echa('Gotas en el aire', B.siena, [1.36, 1.72, 2.1].flatMap((d, j) => pasos(0.2, 0.93, 15 - j * 2).map((v) => { const a = en(0, v), b = en(1, v), r = 0.62 - j * 0.13 - v * 0.14, q: Pt = [a[0] + (b[0] - a[0]) * d, a[1] + (b[1] - a[1]) * d]; return bola(q[0], q[1], r, r, 9); }).filter((m) => m[0][0][1] > -22 && m[0][0][0] > -9)));
    // aleta de atrás, por el lomo
    const atras: Nodo[] = [[10, -2, 1], [12.6, -8.2], [16.6, -13], [20.4, -15.6], [21.9, -15.2], [21.6, -12.8], [18.8, -8], [15.6, -2.6], [13, 3, 1]];
    p.echa('Aleta de atrás', B.humo, [llena(atras, 6), ...[[13.4, -10], [15.6, -12.7], [18, -14.7]].map(([x, y]) => bola(x, y, 0.75, 0.75, 9))]);
    p.echa('Cuerpo, humo', B.humo, [c.silueta, bola(-14.9, -18.1, 1.7, 1.15, 20, 0.3)]);
    // panza: del mentón a la cintura
    // del ojo para adelante, la orilla es la boca: abajo la mandíbula con sus surcos, arriba el hocico negro
    const borde = (v: number) => { const t = Math.max(0, Math.min(1, (v - 0.46) / 0.26)), s = t * t * (3 - 2 * t); return (0.02 + 0.1 * Math.sin(v * 8 + 0.4)) * (1 - s) + (0.3 - 0.1 * Math.sin((v - 0.7) * 9)) * s; };
    const panza: Masa = [[...pasos(0, 1, 34).map((v) => en(-0.985, v)), ...pasos(0, 0.995, 40).reverse().map((v) => en(borde(v), v))]];
    p.reserva('Panza', B.crema, [panza, bola(-15.9, -17.2, 1.7, 1.5, 18, 0.5)], 0.24);
    p.echa('Surcos', B.humo, pasos(0, 7, 7).map((i) => hilo(en, pasos(0, 0.95 - i * 0.025, 30).map((v): [number, number] => [-0.84 + ((borde(v) + 0.76) * i) / 7.6, v]), 0.46, 0.24)));
    // boca, ojo y nudos de la cabeza
    p.reserva('Ojo', B.crema, [lunar(en, 0.53, 0.675, 0.12, 0.021, 14)], 0.2).echa('Ojo, centro', B.humo, [lunar(en, 0.53, 0.675, 0.06, 0.012, 10)]);
    const nudos = [[0.78, 0.75], [0.76, 0.8], [0.74, 0.85], [0.72, 0.9], [0.46, 0.76], [0.44, 0.82], [0.43, 0.88], [0.45, 0.94]] as const;
    p.reserva('Nudos de la cabeza', B.arena, nudos.map(([u, v]) => bola(...en(u, v), 0.4, 0.4, 10)), 0.14);
    // aleta de adelante: un tercio del cuerpo, con nudos en el filo
    const aleta: Nodo[] = [[7.2, -2], [3, -3.5], [-3, -3.9], [-9, -2.6], [-14.4, 0.6], [-18.6, 4.8], [-20.9, 8.8], [-20.3, 9.7], [-17.6, 8.6], [-13.4, 5.6], [-8.4, 3.4], [-2.6, 2.6], [3, 2.4], [6.6, 1.4]];
    const nudo = [[0, -3.8], [-3.8, -3.6], [-7.4, -2.9], [-10.8, -1.5], [-13.8, 0.5], [-16.4, 2.9]] as const, brazo = (d: number): Masa[] => [d ? crece(llena(aleta, 8), d) : llena(aleta, 8), ...nudo.map(([x, y]) => bola(x, y, 0.85 + d, 0.85 + d, 14))];
    p.echa('Aleta, humo', B.humo, [...brazo(0.55), llena([[5, -3.4, 1], [11, -4, 1], [12, 7, 1], [10.2, 5.2], [8, 3.2], [4.4, 2.2, 1]])]);
    p.reserva('Aleta', B.crema, brazo(0), 0.22);
    const pintas = [[-17, 5.5, 0.6], [-14.4, 3.2, 0.8], [-11.2, 1.4, 0.98], [-7.5, 0.3, 1.12], [-3.4, -0.4, 1.25], [1, -0.6, 1.35]] as const;
    p.echa('Aleta, pintas', B.humo, pintas.map(([x, y, r]) => bola(x, y, r, r * 0.9, 18))).echa('Aleta, punto', B.crema, pintas.slice(2).map(([x, y, r]) => bola(x, y, r * 0.36, r * 0.36, 10)));
    // fila de lunares del lomo
    const lomo = pasos(0.175, 0.59, 5).map((v, i) => ({ v, d: 0.036 - i * 0.0012 }));
    p.reserva('Lunares del lomo', B.arena, lomo.map(({ v, d }) => lunar(en, 0.6, v, 0.2, d, 20)), 0.24).echa('Aros del lomo', B.siena, lomo.flatMap(({ v, d }) => [aro(en, 0.6, v, 0.115, d * 0.58, 0.36, 14), lunar(en, 0.6, v, 0.026, d * 0.14, 8)]));
    // mar
    const capaOla = (y: number, a: number, l: number, f: number): Masa => [[...ola(y, a, l, f), [32, 30], [-32, 30]]];
    p.reserva('Espuma', B.crema, [capaOla(13.6, 1.5, 4.6, 0), ...[[-1.2, 11.8, 1.9], [1.4, 12, 1.8], [17, 11.8, 1.9], [19.6, 13, 1.7], [-4, 12.4, 1.3]].map(([x, y, r]) => bola(x, y, r, r, 18))], 0.3);
    p.echa('Ola', B.ocre, [capaOla(14.9, 1.2, 4.6, 2.3)]).echa('Mar', B.humo, [capaOla(16, 1.2, 4.6, 0)]);
    nombre(p, 20.2);
    return { bg: bg({ a: B.terracota }), layers: [...p.capas(), ...pie('Ballena jorobada', B.crema)] };
  } } satisfies Template;
