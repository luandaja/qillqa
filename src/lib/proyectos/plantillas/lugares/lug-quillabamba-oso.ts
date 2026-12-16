// Quillabamba, fauna: el oso de anteojos (Tremarctos ornatus), maeni en matsigenka. Según los pueblos de la zona la flora y la fauna de
// Megantoni, en La Convención, las protege Tasorinshi Maeni, el oso de anteojos (Field Museum, Rapid Inventories 15, 2004). Va de frente y
// sentado, y su cuerpo negro es la franja del nombre, sobre una «cushma de venado» toda parda; la máscara clara de su cara se arma con el mismo quiebre de línea.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { pie } from './_pie';
import { CUSHMA as C, barro, cierra, corta, eco, espejo, nombre, pano, raya, semillas, tela, traba } from './_cushma';

const par = (...f: Pt[][]): Pt[][] => f.flatMap((g) => [g, espejo(g)]);
const sim = (m: Pt[]): Pt[] => [...m, ...espejo(m).reverse()];
const CABEZA = sim(([[0, -20.6], [4.4, -20.2], [7.6, -17.8], [9.2, -14], [8.8, -9.6], [6.6, -6], [3.6, -3.2], [0, -2.6]] as Pt[]).reverse());
const OREJA: Pt[] = [[5.2, -18.4], [5.6, -21.4], [7.6, -22.6], [9.8, -21.6], [10.4, -19.2], [9, -16.4]];
const CUERPO = sim(([[0, -6], [6, -5.6], [12, -2.6], [15.6, 2.6], [17.6, 9], [20, 14.4], [23.6, 16.8], [23.6, 28], [0, 28]] as Pt[]).reverse());
const BRAZO: Pt[] = [[13.6, 1], [16.4, 6.4], [15.2, 10.6], [10.6, 13.2], [5.4, 13], [3.6, 10.8], [5.2, 8.4], [9.4, 8], [10.6, 4.6]];
// la máscara: aro que baja de la frente, rodea el ojo por fuera y llega a la garganta
const ANTEOJO: Pt[] = [[1, -17.2], [3.6, -17.6], [6.6, -15.4], [7.2, -11.8], [5.6, -8], [3.4, -5.4], [2.6, -6.6], [4.4, -9], [5.6, -12], [5.2, -14.4], [3.4, -15.9], [1.6, -15.2]];
const HOCICO = sim(([[0, -11.6], [1.6, -11.4], [3, -8.4], [2.8, -5.6], [1.4, -4], [0, -3.8]] as Pt[]).reverse());
const PECHERA = sim(([[0, 5.6], [1.6, 3.4], [2.8, 0], [4.4, -2.8], [2.8, -3.2], [1.4, -1.4], [0, -0.6]] as Pt[]).reverse());
const garra = (x: number, y: number): Pt[] => [[x - 0.45, y], [x + 0.45, y], [x, y + 1.8]];
const GARRAS = [4.5, 5.8, 7.1, 8.4, 9.7].map((x, i) => garra(x, [11.9, 12.8, 12.9, 12.9, 12.9][i]));

export default { order: 12, id: 'lug-quillabamba-oso', name: 'Quillabamba, el oso de anteojos', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: C.corteza }), layers: [
    ...tela([[-28, 5, 'algodon'], [23, 5, 'algodon'], [-20.4, 1.6, 'pardo'], [18.8, 1.6, 'pardo']], true, '#8f4a30', 9),
    ...barro('Franjas, dibujo', 0.55, [...traba(-25.4, -23, -28, 28, 4.6), ...traba(23, 25.4, -28, 28, 4.6)]), ...barro('Franjas, línea', 0.5, [-23, -20.4, -18.8, 18.8, 20.4, 23].map((x): Pt[] => [[x, -28], [x, 28]])),
    ...pano('Oso', C.barro, [CUERPO, CABEZA, OREJA, espejo(OREJA)], C.raiz, 0.5), ...pano('Oso, barro', C.barro, [CUERPO, CABEZA, OREJA, espejo(OREJA)]),
    ...raya('Pelaje, dibujo', C.pardo, 0.42, corta([-1, 1].flatMap((s) => [...traba(s > 0 ? 3 : -8, s > 0 ? 8 : -3, -5, 11.4, 5.2), ...traba(s > 0 ? 8.6 : -13.6, s > 0 ? 13.6 : -8.6, -5, 11.4, 5.2)]), eco(CUERPO, 1), [BRAZO, espejo(BRAZO), eco(CABEZA, -0.9), eco(PECHERA, -0.9)])),
    ...pano('Brazos', C.barro, par(BRAZO), C.pardo, 0.5), ...raya('Brazos, línea', C.pardo, 0.35, par(cierra(eco(BRAZO, 1)))),
    ...pano('Orejas', C.corteza, par(eco(OREJA, 1.15))),
    ...pano('Pechera', C.algodon, [PECHERA]), ...barro('Pechera, quiebres', 0.4, [[[-2.6, -1.6], [0, 1.2], [2.6, -1.6]], [[-1.9, 0.8], [0, 3], [1.9, 0.8]]]),
    ...pano('Anteojos', C.algodon, par(ANTEOJO)), ...pano('Hocico', C.pardo, [HOCICO]), ...raya('Hocico, línea', C.barro, 0.4, [[[-1.5, -5.6], [0, -6.6], [1.5, -5.6]], [[0, -6.6], [0, -8]]]),
    ...pano('Nariz', C.barro, [[[-1.5, -9.6], [1.5, -9.6], [1, -8.2], [0, -7.5], [-1, -8.2]]]),
    ...semillas('Ojos', C.raiz, 2, [[-3.3, -12.8], [3.3, -12.8]]), ...semillas('Ojos, niña', C.barro, 1, [[-3.3, -12.8], [3.3, -12.8]]),
    ...raya('Frente', C.pardo, 0.42, [[[-2.2, -18.9], [0, -17.4], [2.2, -18.9]], [[-3.8, -19.2], [0, -16.2], [3.8, -19.2]]]),
    ...pano('Garras', C.blanco, par(...GARRAS)),
    ...nombre('QUILLABAMBA', 0, 18.8, 3.8, { w: 0.9, color: C.algodon }),
    ...pie('Oso de anteojos', C.algodon, { cantonera: C.barro, filo: C.raiz, corre: -4 }),
  ] }) } satisfies Template;
