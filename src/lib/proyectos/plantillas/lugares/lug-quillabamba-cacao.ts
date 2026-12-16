// Quillabamba, gastronomía: el cacao chuncho, nativo de La Convención y domesticado por los matsigenka (Mincetur, 2019; ICCO T1.84). Mazorca
// chica, amarilla, que cuelga del tronco mismo; adentro, el grano va envuelto en pulpa blanca. Cushma de mujer: franjas echadas.
import { bg } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { pie } from './_pie';
import { CUSHMA as C, barro, cierra, eco, espejo, mueve, pano, raya, semillas, tela, traba, union } from './_cushma';
import { enRedondo } from './_redondo';

// mazorca parada, de 10 × 17: lomos que la recorren de punta a punta
const MAZORCA: Pt[] = [[-1.1, -8.4], [1.1, -8.4], [3.6, -6.2], [5, -2.4], [4.8, 2], [3, 6], [0.5, 8.8], [-0.5, 8.8], [-3, 6], [-4.8, 2], [-5, -2.4], [-3.6, -6.2]];
const lomo = (t: number): Pt[] => ([[0.7, -8], [3.5, -6], [4.9, -2.4], [4.7, 2], [2.9, 5.8], [0.4, 8.4]] as Pt[]).map(([x, y]): Pt => [x * t, y]);
const LOMOS = [-0.66, -0.36, 0.36, 0.66].map(lomo), RUGAS = [-0.84, -0.51, 0, 0.51, 0.84].flatMap((t, i) => [-4.6, -1.8, 1, 3.8].map((y): Pt => [t * (4.9 - Math.abs(y + 0.4) * 0.28), y + (i % 2) * 1.3]));
const DOS: [number, number, number, number][] = [[-11, -7.6, 12, 0.95], [11, -7.6, -10, 0.95]];
const en = (f: readonly Pt[]) => DOS.map(([x, y, g, s]) => mueve(f, x, y, g, s));
// la partida: cáscara gorda y el grano en dos hileras, apretado como choclo
const PX = 0, PY = 2.8, PARTIDA = mueve(MAZORCA, PX, PY, 90, 1.1), HUECO = mueve(MAZORCA, PX, PY, 90, 1.1).map(([x, y]): Pt => [PX + (x - PX) * 0.82, PY + (y - PY) * 0.72]);
const GRANO: Pt[] = [[-0.7, -1.7], [0.7, -1.7], [1.35, -0.4], [1.1, 1.3], [0, 1.8], [-1.1, 1.3], [-1.35, -0.4]];
const GRANOS = [-6.2, -3.2, -0.2, 2.8, 5.8].flatMap((x, i): Pt[][] => [mueve(GRANO, PX + x + 0.2, PY - 1.95, 4, i === 0 || i === 4 ? 0.82 : 1), mueve(GRANO, PX + x + 0.2, PY + 1.95, 184, i === 0 || i === 4 ? 0.82 : 1)]);
// el tronco abre arriba en dos ramas: entre las dos queda el sitio del rombo de unión
const LADO: Pt[] = [[0, -16], [3.6, -19.4], [7.4, -23], [10.4, -28], [14, -28], [10.4, -21.4], [6, -17], [3.2, -13.2], [3.6, -8], [3.2, 2], [4, 14]], TRONCO: Pt[] = [...LADO, ...espejo(LADO.slice(1)).reverse()], RAMA: Pt[] = [[1.6, -13.6], [4.8, -18.2], [8.8, -22], [12.2, -28]];
// hoja larga que cuelga, partida por el nervio, con sus venas en quiebre
const HOJA: Pt[] = [[0, 0], [2.6, 2.6], [3.7, 7], [3, 11.4], [0, 17], [-3, 11.4], [-3.7, 7], [-2.6, 2.6]], VENAS: Pt[][] = [[[0, 1.2], [0, 15]], ...([[2.6, 1.9], [5.2, 2.6], [7.8, 2.4], [10.4, 1.7]].map(([v, w]): Pt[] => [[-w, v + w * 0.8], [0, v], [w, v + w * 0.8]]))];
const HOJAS: [number, number, number, number][] = [[8, -20.2, -84, 0.68], [-3, 7.4, 83, 0.86], [3, 7.4, -83, 0.86]];
const ho = (f: readonly Pt[]) => HOJAS.map(([x, y, g, s]) => mueve(f, x, y, g, s));
// la flor del cacao sale del tronco, chiquita, de cinco puntas
const FLORES: Pt[] = [[-0.8, -9.4], [0.9, -13], [0.8, -5.8]], PETALOS = FLORES.flatMap(([x, y]) => [0, 1, 2, 3, 4].map((i): Pt => { const a = i * 1.2566 - 1.5708; return [x + Math.cos(a) * 0.95, y + Math.sin(a) * 0.95]; }));

export default enRedondo({ order: 12, id: 'lug-quillabamba-cacao', name: 'Quillabamba, el cacao chuncho', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: C.algodon }), layers: [
    ...tela([[-28, 6, 'corteza'], [-20.6, 1.2, 'pardo'], [-13, 2.4, 'corteza'], [-9.4, 1, 'pardo'], [-2.6, 1.2, 'pardo']], false, '#d8c7a3', 12),
    ...pano('Tronco', C.pardo, [TRONCO], C.barro, 0.8), ...barro('Tronco, dibujo', 0.5, [...traba(-2.6, 2.6, -13, 13, 5.2), RAMA, espejo(RAMA)]),
    ...pano('Hojas', C.corteza, ho(HOJA), C.barro, 0.8), ...raya('Hojas, venas', C.algodon, 0.42, VENAS.flatMap(ho)),
    ...barro('Pedúnculos', 0.9, [[[-6.6, -17.6], [-8.4, -17], [-9.2, -15.6]], [[6.6, -17.6], [8.6, -17], [9.4, -15.6]]]),
    ...pano('Mazorcas', C.raiz, en(MAZORCA), C.barro, 0.95), ...raya('Mazorcas, surcos', C.barro, 0.55, LOMOS.flatMap(en)), ...raya('Mazorcas, filo del lomo', C.blanco, 0.32, [-0.5, 0.14].map(lomo).map((l) => l.slice(1, 4)).flatMap(en)), ...semillas('Mazorcas, rugas', C.corteza, 0.5, RUGAS.flatMap((p) => en([p]).flat())),
    ...pano('Mazorca partida', C.raiz, [PARTIDA], C.barro, 0.95), ...raya('Cáscara, línea', C.corteza, 0.4, [cierra(eco(PARTIDA, 0.95))]), ...pano('Pulpa', C.corteza, [HUECO], C.barro, 0.5),
    ...pano('Granos con su pulpa', C.blanco, GRANOS, C.barro, 0.4), ...raya('Granos, línea', C.pardo, 0.3, GRANOS.map((g) => cierra(eco(g, 0.6)))),
    ...semillas('Flores, borde', C.barro, 1.5, PETALOS), ...semillas('Flores del tronco', C.blanco, 0.95, PETALOS), ...semillas('Flores, centro', C.achiote, 0.85, FLORES),
    ...union(), ...pie('Cacao chuncho', C.blanco, { cantonera: C.barro, filo: C.raiz, corre: -5.4 }),
  ] }) });
