// Tumbes, flora: el mangle rojo (Rhizophora mangle). Se para sobre raíces en arco que salen del tronco y entran al agua; las hojas, ovaladas
// y gruesas, van en roseta en la punta de cada rama; y la semilla germina colgada del árbol: el propágulo, largo como un lápiz (visto en foto).
// Cada raíz es una hilera de mullu, que le da el rojo del nombre; las hojas, de piedra verde partida en dos por el nervio.
import { bg } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { cinta, enCampo, enHileras, enHoja, enPedazos, juntoAUnion, mosaico, RESINA, siluetaHoja, UNION, union, VALVA as V } from './_mullu';
import type { Pt } from './_dibujo';
import { enRedondo } from './_redondo';

const AGUA = 8.6;
export default enRedondo({ order: 22, id: 'lug-tumbes-mangle', name: 'Tumbes, el mangle rojo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const m = mosaico(31, 0.8, AGUA, 7.6);
    // [altura de donde sale, dónde entra al agua, medio ancho]: ninguna igual a su par
    const raiz = (h: number, x: number, w: number) => cinta([[0.2 + Math.sign(x) * 0.5, h, w], [x * 0.34, h + 0.1, w], [x * 0.7, h + 2.3, w * 0.92], [x * 0.91, h + 6, w * 0.85], [x, 11.2 + (x % 1), w * 0.72]], 6);
    const brote = (x: number, y: number, d: number) => cinta([[x, y, 0.5], [x + d * 0.6, y + 1.2, 0.5], [x + d, y + 4, 0.46], [x + d * 1.1, 11, 0.4]], 6);
    const atras = [raiz(0.4, -6, 0.55), raiz(-0.8, 6.6, 0.55), raiz(-2.8, -14.8, 0.55), raiz(-3.6, 12.8, 0.55), raiz(-4.6, 18.8, 0.5)], adelante = [raiz(2.8, -3.3, 0.72), raiz(2, 4.3, 0.72), raiz(-1.6, -10.6, 0.76), raiz(-2.2, 9.7, 0.76), raiz(-4.4, -19.2, 0.76), raiz(-4.8, 16.2, 0.76), brote(-7.2, 0.4, -0.9), brote(11.4, -1, 1.9)], pies = [-19.2, -16.9, -14.8, -10.6, -8.2, -6, -3.3, 0.2, 4.3, 6.6, 9.7, 13.4, 16.2, 18.8];
    const tronco = cinta([[0.2, 11.4, 0.85], [0.2, 3, 1.1], [0, -3, 1.7], [-0.4, -8, 1.5], [0.2, -13, 1.1]], 6), ramas = [cinta([[-0.4, -7, 1], [-5, -9.4, 0.8], [-11, -9.6, 0.6], [-16, -10.6, 0.4]], 5), cinta([[0, -7.6, 1], [5, -10, 0.8], [10.6, -9.6, 0.6], [15.6, -11, 0.4]], 5), cinta([[0, -11, 0.9], [-3.4, -14.4, 0.7], [-7.4, -17, 0.4]], 5), cinta([[0.2, -11.4, 0.9], [4, -14.6, 0.7], [7.6, -17.4, 0.4]], 5)];
    // cielo y agua
    m.libre().nivel('Cielo').pega(enPedazos(-26, -26, 26, 7.6, 3.75, 21, UNION), (c, z) => z() < 0.8 || juntoAUnion(c) ? V.coral.slice(0, 2) : V.nacar.slice(0, 1), { tapa: UNION }).encaja();
    m.cama('Orilla del agua', [[[-36, AGUA - 0.2], [36, AGUA - 0.2], [36, 30], [-36, 30]]], 0);
    const mar = (y0: number, y1: number, semilla: number) => m.pega(enCampo(-35, y0, 35, y1, 1.6, 6, semilla, (x) => 0.22 * Math.sin(x * 0.7)), (c, z) => pies.some((x) => Math.abs(c.u - x) < 0.8) && c.v > 10.8 ? V.coral.slice(0, 1) : z() < 0.75 ? V.agua.slice(0, c.v < 10.4 ? 1 : 2) : V.lila.slice(0, 1));
    m.nivel('Agua'); mar(AGUA, 10.4, 14);
    // raíces
    const pone = (name: string, cs: readonly ReturnType<typeof cinta>[], t: readonly string[], d: number) => { m.cama(`Cama, ${name}`, cs.map((c) => c.silueta), d).nivel(name); cs.forEach((c, i) => m.pega(enHileras(c.en, c.largo, 1, 3, 60 + i, { traba: false }), t.slice(0, 2))); };
    pone('raíces de atrás', atras, V.parda.slice(0, 1), 0.34); pone('raíces', adelante, V.rojo.slice(0, 1), 0.4);
    m.cama('Cama, tronco', [tronco.silueta, ...ramas.map((r) => r.silueta)], 0.4).nivel('Tronco'); ramas.forEach((r, i) => m.pega(enHileras(r.en, r.largo, 1, 1.9, 80 + i), V.naranja.slice(0, 2))); m.pega(enHileras(tronco.en, tronco.largo, 2, 2, 77), (c) => (c.i ? V.rojo : V.naranja).slice(0, 2));
    // el agua de adelante tapa el pie de las raíces; abajo, su reflejo
    m.cama('Agua de adelante, resina', [[...Array.from({ length: 46 }, (_, i): Pt => [-36 + i * 1.6, 10.3 + 0.22 * Math.sin((-36 + i * 1.6) * 0.7)]), [36, 30], [-36, 30]]], 0).nivel('Agua de adelante'); mar(10.4, 15.2, 15);
    // propágulos
    const prop = [[-21, -8, 7], [-17.4, -7, 8.4], [17, -7.4, 8], [20.6, -8, 6.6], [-8.6, -6.4, 5]].map(([x, y, l]) => cinta([[x, y, 0.36], [x + 0.1, y + l * 0.5, 0.46], [x - 0.1, y + l * 0.85, 0.64], [x, y + l, 0.2]], 5));
    m.cama('Cama, propágulos', prop.map((p) => p.silueta), 0.36).nivel('Propágulos'); prop.forEach((p, i) => m.pega(enHileras(p.en, p.largo, 1, 1.8, 90 + i, { traba: false }), (c) => (c.v < 0.25 ? V.parda : c.v > 0.74 ? V.naranja : V.verde).slice(0, 1)));
    // hojas en roseta, en tres tandas: atrás, medio y adelante
    const roseta = (x: number, y: number, g: number, k: number, l: number): [Pt, Pt, number][] => Array.from({ length: k }, (_, i) => { const t = ((g + (i - (k - 1) / 2) * (300 / k)) * Math.PI) / 180, q = l * (i % 2 ? 0.94 : 1.06); return [[x + Math.cos(t) * 0.5, y + Math.sin(t) * 0.5], [x + Math.cos(t) * q, y + Math.sin(t) * q], l * 0.25]; });
    const tandas = [[[-11.4, -16, -110, 6, 5.3], [11.6, -16.2, -70, 6, 5.3], [0.2, -18.6, -90, 6, 5], [-4.4, -9.6, -120, 6, 4.9], [5.2, -9.8, -60, 6, 4.9]], [[-17.6, -11.6, -150, 6, 5.1], [17.6, -11.8, -30, 6, 5.1], [-6.4, -18, -110, 6, 5], [6.8, -18.2, -70, 6, 5]], [[-11.4, -9.8, -100, 7, 5.1], [11.4, -10, -80, 7, 5.1], [0.2, -13, -90, 7, 5.2]]] as const;
    tandas.forEach((t, i) => { const hs = t.flatMap(([x, y, g, k, l]) => roseta(x, y, g, k, l)), name = ['Hojas de atrás', 'Hojas', 'Hojas de adelante'][i]; m.cama(`${name}, cama`, hs.map(([a, b, w]) => siluetaHoja(a, b, w)), 0.3).nivel(name); hs.forEach(([a, b, w]) => m.pega(enHoja(a, b, w, 1), (c) => i ? (c.u < 0 ? V.verde : V.agua).slice(0, 2) : [c.u < 0 ? V.verde[2] : V.verde[1]])); });
    return { bg: bg({ a: RESINA }), layers: [...m.capas(), ...union(), ...pie('Mangle rojo', RESINA, { cantonera: V.nacar[0], filo: RESINA })] };
  } });
