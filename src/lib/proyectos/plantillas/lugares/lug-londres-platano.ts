// Londres, flora: el plátano de Londres, el árbol de sus calles y plazas. Una ramita de otoño con dos hojas palmeadas de cinco lóbulos en
// punta (el del medio, el más largo; los dos de abajo, chicos) y, colgando de un solo pedúnculo largo, dos bolitas de semilla. Las hojas
// van en nácar crema y rosado, como se ponen en otoño, con las nervaduras en hilera blanca; las bolitas y la rama, en ahumado.
import { bg } from '../../../botones/templates/kit';
import { cerrada, conUnion, curva, NACAR, ovalo, PANO, pano, type Pt } from './_nacar';
import type { Nodo } from './_dibujo';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

/** Lóbulos de la hoja: ángulo desde la punta (grados) y largo, de la punta del medio hacia un lado; el otro lado es espejo. */
const LOBULOS: [number, number, 1?][] = [[0, 1.0, 1], [27, 0.68], [52, 0.93, 1], [84, 0.62], [112, 0.64, 1], [146, 0.44], [180, 0.22, 1]];
const hoja = (cx: number, cy: number, R: number, g: number) => {
  const a = (g * Math.PI) / 180, en = (t: number, r: number): Pt => { const b = a + (t * Math.PI) / 180; return [cx + Math.sin(b) * r * R, cy - Math.cos(b) * r * R]; };
  const nodo = (t: number, r: number, k?: 1): Nodo => (k ? [...en(t, r), 1] : en(t, r));
  const lado = LOBULOS.map(([t, r, k]) => nodo(t, r, k)), otro = LOBULOS.slice(1, -1).reverse().map(([t, r, k]) => nodo(-t, r, k));
  const borde = cerrada(...lado, ...otro), base = en(180, 0.2), nervios = [0, 52, -52].map((t): Pt[] => [[base[0], base[1]], en(t, t ? 0.66 : 0.74)]);
  return { borde, base, nervios };
};

const dibujo = () => {
  const p = pano();
  const h1 = hoja(-5.5, -7.6, 11.5, -6), h2 = hoja(10.0, -7.0, 9.0, 40);
  for (const [h, t] of [[h1, 'crema'], [h2, 'rosa']] as const) {
    p.hilera('Hojas', 'blanco', 1.1, h.borde, { cierra: true });
    for (const n of h.nervios) p.hilera('Hojas, nervaduras', 'blanco', 0.8, n, { aire: 0.15, mira: true });
    p.rellena(`Hoja ${t === 'crema' ? 'grande' : 'chica'}`, t, 0.95, h.borde, { orilla: 0.7, menos: h.nervios.map(([[x0, y0], [x1, y1]]) => { const l = Math.hypot(x1 - x0, y1 - y0), nx = (-(y1 - y0) / l) * 0.42, ny = ((x1 - x0) / l) * 0.42; return [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]] as Pt[]; }) });
  }
  // la rama, con los dos pecíolos
  p.hilera('Rama', 'ahumado', 1.25, curva([-15.2, 10.6], [-9.6, 5.4], [-3.4, 1.2], [3.0, -1.4]), { mira: true });
  p.hilera('Rama', 'ahumado', 0.95, [[-6.6, 3.0], h1.base], { mira: true }).hilera('Rama', 'ahumado', 0.95, [[3.0, -1.4], h2.base], { mira: true });
  // las dos bolitas y el pedúnculo largo de donde cuelgan
  const bolas: Pt[] = [[6.6, 4.0], [13.0, 7.0]];
  for (const [x, y] of bolas) { const b = ovalo(x, y, 2.9, 2.9, 30); p.hilera('Bolitas', 'blanco', 0.95, b, { cierra: true }); p.rellena('Bolitas', 'ahumado', 0.9, b, { orilla: 0.62 }); }
  p.hilera('Pedúnculo', 'ahumado', 0.75, curva([-0.4, 0.2], [2.6, 0.6], [5.0, 1.6], [6.6, 4.0], [9.8, 4.6], [13.0, 7.0]), { mira: true, aire: 0.12 });
  return p.capas();
};

export default enRedondo({ order: 40, id: 'lug-londres-platano', name: 'Londres, plátano de Londres', style: 'Lugares', occasion: 'Viajes', fits: ['square'],
  make: () => ({ bg: bg({ a: PANO.marengo }), layers: conUnion(dibujo(), pie('Plátano de Londres', NACAR.blanco)) }) });
