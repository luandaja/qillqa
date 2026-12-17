// Madrid, flora: el madroño (Arbutus unedo), el del escudo de la villa. Según Á. Zatón Romón («Simbología y leyendas en el escudo de Madrid»,
// Real Academia Matritense de Heráldica, 2016), el árbol del escudo vendría, entre leyenda e historia, del pleito por frutos y pastos, y se lo llamó madroño
// después, por el parecido de «madroño» con «Madrid» (heráldica parlante). Fichas de flora (MITECO, Junta de Andalucía, Gobierno de Canarias):
// hojas persistentes, alternas, lanceoladas, brillantes y de borde aserrado; flores urceoladas, como un cascabel, blancas o rosa pálido, en
// racimos colgantes; el fruto es una baya esférica y tuberculada que pasa del amarillo al rojo. Que flor y fruto se vean juntos en otoño es
// sabido, pero no lo leí en esas fichas. Una rama con seis hojas, un racimo de siete flores y cuatro frutos (tres rojos y uno que madura).
// En vidrio dorado: la rama es pan de oro con su sombra; hojas, flores y frutos son esmaltes con su filete; el nervio de la hoja es un filete
// y los granitos del fruto, perlas de oro. Fondo negro; «qué es» arriba a la izquierda.
import { bg } from '../../../botones/templates/kit';
import { liso, ovalo, pon, rotulo, tubo, union, VIDRIO as V, type Nodo, type Pt } from './_rotulo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Hoja lanceolada de `a` a `b`, de ancho `w`, con dientes chicos en los dos bordes y combada `c`. */
const hoja = ([ax, ay]: Pt, [bx, by]: Pt, w: number, c = 0): { borde: Pt[]; nervio: Pt[] } => {
  const l = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / l, uy = (by - ay) / l, k = 22, en = (t: number, d: number): Pt => { const e = d + c * Math.sin(t * Math.PI); return [ax + ux * t * l - uy * e, ay + uy * t * l + ux * e]; };
  const ancho = (t: number) => w * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.85)), 0.9);
  const lado = (s: number) => Array.from({ length: k + 1 }, (_, i): Pt => { const t = i / k; return en(t, s * (ancho(t) + (i % 2 && t > 0.12 && t < 0.9 ? 0.22 : 0))); });
  return { borde: [...lado(1), ...lado(-1).reverse().slice(1, -1)], nervio: Array.from({ length: 8 }, (_, i) => en(0.04 + (i / 7) * 0.86, 0)) };
};
/** Flor de madroño colgando de (0, 0): el cascabel y su boca de cinco dientecitos, abajo. */
const CASCABEL: Pt[] = [[-0.35, 0.15], [-0.85, 0.6], [-1.02, 1.3], [-0.85, 1.95], [-0.45, 2.25], [-0.55, 2.5], [-0.2, 2.38], [0, 2.55], [0.2, 2.38], [0.55, 2.5], [0.45, 2.25], [0.85, 1.95], [1.02, 1.3], [0.85, 0.6], [0.35, 0.15]];
const CALIZ: Pt[] = [[-0.5, 0.05], [0, -0.15], [0.5, 0.05], [0.42, 0.42], [0, 0.3], [-0.42, 0.42]];
/** Granitos del fruto: en tresbolillo, dentro del círculo. */
const granos = (x: number, y: number, r: number): Pt[] => { const out: Pt[] = [], p = 0.95; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const u = (i + (j % 2 ? 0.5 : 0)) * p, v = j * p * 0.87; if (Math.hypot(u, v) < r - 0.65) out.push([x + u, y + v]); } return out; };

export default enRedondo({ order: 42, id: 'lug-madrid-madrono', name: 'Madrid, el madroño', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => {
    const r = rotulo(V.negro);
    // la rama: sube del zócalo y se abre en dos brotes; las hojas se juntan en la punta de cada uno, cada una con su peciolo
    r.oro('Rama', [tubo([[2.6, 11.7], [1.4, 5.6], [0.8, 0.4], [-3, -4.2], [-6.6, -8.2]], (t) => 1.8 - t * 0.9, 8), tubo([[0.9, 1.2], [4.4, -3.6], [7.6, -7.8]], (t) => 1.1 - t * 0.35, 8)]);
    const H = [[-4, -5.2, -15.6, -7.6, 5.4, 0.8], [-5.6, -7, -12.6, -16.8, 5.2, -0.7], [-6.6, -8.2, -5.4, -20, 5, 0.6],
      [4.6, -3.8, 16.6, -9.6, 5.2, -0.8], [6.4, -6.2, 14.6, -17.2, 5.2, 0.7], [7.6, -7.8, 4.4, -19.6, 4.8, -0.6]] as const;
    const hojas = H.map(([ax, ay, bx, by, w, c]) => { const l = Math.hypot(bx - ax, by - ay), p: Pt = [ax + ((bx - ax) / l) * 1.3, ay + ((by - ay) / l) * 1.3]; return { ...hoja(p, [bx, by], w, c), peciolo: [[ax, ay], p] as Pt[] }; });
    r.filete('Peciolos', 0.5, hojas.map((h) => h.peciolo));
    r.esmalte('Hojas', V.hoja, hojas.map((h) => h.borde), 0.4).filete('Hojas, nervio', 0.34, hojas.map((h) => h.nervio));
    // el racimo de flores, colgando de la punta de la derecha
    const eje: Nodo[] = [[6, -5.4], [8.6, -3], [10.2, 0.6], [10.6, 4.6]];
    r.filete('Racimo', 0.42, [liso(eje, true, 8)]);
    const flores = [[8.2, -2.4, 16], [10.6, -2.2, -12], [9, 0.6, 18], [11.8, 1, -14], [9.4, 3.6, 12], [12, 4.4, -8], [10.6, 6.4, 2]] as const;
    r.filete('Rabillos', 0.28, flores.map(([x, y]): Pt[] => [[x < 10.4 ? x + 1.1 : x - 1.1, y - 0.8], [x, y]]));
    r.esmalte('Flores', V.marfil, flores.map(([x, y, g]) => pon(CASCABEL, x, y, g, 1.1)), 0.3);
    r.mancha('Cálices', V.hoja, ...flores.map(([x, y, g]) => pon(CALIZ, x, y, g, 1.1)));
    // los frutos, colgando del brote de la izquierda: tres maduros y uno que recién se pone naranja
    const frutos = [[-10.6, 1.8, 2.75, V.bermellon], [-5, 4.4, 2.6, V.bermellon], [-12.8, 7.6, 2.2, V.naranja], [-7.6, 9.2, 2, V.bermellon]] as const;
    r.filete('Rabillos de los frutos', 0.42, ([[[-2.6, -3.4], [-6.4, -2], [-9.6, -0.8]], [[-5.2, -2.3], [-5.2, 0.4], [-5, 1.9]], [[-8.4, -1.4], [-11.4, 2.6], [-12.6, 5.4]], [[-5.6, -1.6], [-7.2, 3], [-7.6, 7.2]]] as Nodo[][]).map((f) => liso(f, true, 6)));
    for (const [x, y, q, c] of frutos) r.esmalte(c === V.naranja ? 'Fruto que madura' : 'Frutos', c, [ovalo(x, y, q, q * 0.97, 30)], 0.42);
    r.perlas('Frutos, granitos', 0.36, frutos.flatMap(([x, y, q]) => granos(x, y, q)));
    return { bg: bg({ a: V.negro }), layers: [...r.capas(), ...union(), ...pie('Madroño', V.oro, { esquina: 'arriba-izquierda', letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } });
