// Quillabamba, flora: el achiote (Bixa orellana), la semilla del rojo; Cusco es la región que más lo siembra y
// La Convención lo cultiva (Peruvian J. of Agronomy, 2020; tesis UNSAAC sobre La Convención, 2011-2015). Cápsula roja llena
// de púas que se abre en dos valvas; flor rosada de cinco pétalos; hoja en corazón. Cushma de hombre, con el dibujo en las franjas.
import { bg, type Template } from '../../../botones/templates/kit';
import type { Pt } from './_dibujo';
import { pie } from './_pie';
import { CUSHMA as C, barro, caja, cierra, eco, mueve, nombre, pano, raya, semillas, tela, traba } from './_cushma';

// cápsula: contorno de púas, cuerpo y costura; la punta mira para arriba
const CUERPO: Pt[] = [[0, -5.2], [2, -3], [3.2, 0], [2.8, 2.8], [1.2, 4.2], [-1.2, 4.2], [-2.8, 2.8], [-3.2, 0], [-2, -3]];
const PUAS: Pt[] = Array.from({ length: 52 }, (_, i): Pt => { const a = (i / 52) * Math.PI * 2 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), r = (i % 2 ? 1 : 1.46); return [c * 3.1 * r, (s < 0 ? s * 5 : s * 4.1) * (i % 2 ? 1 : 1.28)]; });
const CAPSULAS: [number, number, number, number][] = [[0, -15.6, 0, 1.08], [-9, -13.2, -32, 1], [9, -13.4, 32, 1]];
const cap = (f: readonly Pt[]) => CAPSULAS.map(([x, y, g, s]) => mueve(f, x, y, g, s));
// los pelos que se ven de frente: rayitas que salen del medio para afuera
const PELOS: Pt[][] = [-1, 1].flatMap((s) => [[0.7, -2.9], [0.8, -1.3], [1.8, -1.2], [0.8, 0.3], [1.9, 0.5], [0.8, 1.9], [1.8, 2.1]].map(([x, y]): Pt[] => [[s * x, y], [s * (x + 0.42), y - 0.6]]));
// la abierta: dos valvas y las semillas prendidas al medio de cada una
const VALVA: Pt[] = [[0, 4.6], [0.4, -1], [2.4, -5.6], [5.4, -5], [6.6, -1.2], [4.8, 2.8]];
const AX = 9.8, AY = -0.4, AG = 10, AS = 0.94, valvas = [false, true].map((e) => mueve(VALVA, AX, AY, AG, AS, e)), puasV = [false, true].flatMap((e) => ([[2.4, -5.6, 2, -7.4], [3.9, -5.4, 4, -7.2], [5.4, -5, 6.2, -6.6], [6, -3.1, 7.8, -3.8], [6.6, -1.2, 8.4, -1], [5.8, 0.8, 7.4, 1.6], [4.8, 2.8, 6, 4.2], [2.6, 3.7, 3.4, 5.4]] as const).map(([a, b, c, d]) => mueve([[a, b], [c, d]], AX, AY, AG, AS, e)));
const SEM = [false, true].flatMap((e) => mueve([[1.7, -2.6], [2.9, -3.9], [3.2, -2.1], [4.6, -3], [1.6, -0.6], [3.1, -0.3], [4.7, -1.1], [1.5, 1.4], [3, 1.5], [4.2, 0.7]], AX, AY, AG, AS, e));
const FX = -8.6, FY = -2, PETALO: Pt[] = [[0, -0.9], [1.9, -2.6], [2.1, -5], [0.6, -6.4], [-1, -6.2], [-2.1, -4.6], [-1.7, -2.4]], FLOR = Array.from({ length: 5 }, (_, i) => mueve(PETALO, FX, FY, i * 72, 0.96));
const HOJA: Pt[] = [[0, 0.8], [2.6, -0.8], [5, 0.8], [5.6, 4.4], [3.6, 8.6], [0, 13.6], [-3.6, 8.6], [-5.6, 4.4], [-5, 0.8], [-2.6, -0.8]];
const HOJAS: [number, number, number, number][] = [[-4, 7, 76, 0.92], [4, 7, -76, 0.92], [0, 5, 0, 0.68]];
const ho = (f: readonly Pt[]) => HOJAS.map(([x, y, g, s]) => mueve(f, x, y, g, s));

export default { order: 12, id: 'lug-quillabamba-achiote', name: 'Quillabamba, el achiote', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: C.algodon }), layers: [
    ...tela([[-28, 3, 'corteza'], [25, 3, 'corteza'], [-21.4, 1.4, 'corteza'], [20, 1.4, 'corteza'], [-18.4, 0.8, 'pardo'], [17.6, 0.8, 'pardo']], true, '#d8c7a3', 21),
    ...barro('Franjas, dibujo', 0.5, [...traba(-25, -21.4, -28, 17, 5), ...traba(21.4, 25, -28, 17, 5)]),
    ...barro('Ramas', 1, [[[0, 8], [0, -11]], [[0, -2.6], [-5, -6.4], [-6.8, -9.6]], [[0, -2.6], [5, -6.4], [6.8, -9.8]], [[0, 2.6], [-3.4, 1], [-6, -0.4]], [[0, 5.6], [5, 5], [9, 4.4]], [[0, 5], [-2.4, 7.2], [-5, 7]], [[0, 5.2], [2.4, 7.2], [5, 7]]]),
    ...pano('Hojas', C.pardo, ho(HOJA), C.barro, 0.85), ...raya('Hojas, venas', C.barro, 0.45, HOJAS.flatMap(([x, y, g, s]) => ([[[0, 0.6], [0, 12.4]], [[-4, 2.4], [0, 1.4], [4, 2.4]], [[-4.2, 5.4], [0, 3.6], [4.2, 5.4]], [[-3, 8.4], [0, 6.4], [3, 8.4]], [[-1.6, 10.8], [0, 9.2], [1.6, 10.8]]] as Pt[][]).map((l) => mueve(l, x, y, g, s)))),
    ...pano('Púas', C.corteza, cap(PUAS)), ...pano('Cápsulas', C.achiote, cap(CUERPO), C.barro, 0.55), ...barro('Costura', 0.5, cap([[0, -4.6], [0, 3.6]])), ...raya('Cápsulas, pelos', C.raiz, 0.34, PELOS.flatMap(cap)),
    ...raya('Púas de la abierta', C.corteza, 0.6, puasV), ...pano('Cápsula abierta', C.algodon, valvas, C.achiote, 1), ...raya('Valvas, línea', C.barro, 0.35, valvas.map((v) => cierra(eco(v, -0.55)))), ...semillas('Semillas', C.achiote, 1.25, SEM), ...semillas('Semillas, ojo', C.corteza, 0.4, SEM),
    ...pano('Flor', C.blanco, FLOR, C.barro, 0.6), ...raya('Flor, línea rosada', '#dc8a78', 0.5, FLOR.map((f) => cierra(eco(f, 0.8)))),
    ...semillas('Estambres', C.achiote, 0.55, Array.from({ length: 16 }, (_, i): Pt => { const a = i * 2.4, r = 0.45 * Math.sqrt(i); return [FX + Math.cos(a) * r, FY + Math.sin(a) * r]; })),
    ...pano('Orilla', C.algodon, [caja(-28, 16.4, 56, 12)]), ...barro('Orilla, línea', 0.6, [[[-28, 16.4], [28, 16.4]]]), ...nombre('QUILLABAMBA', 0, 18.6, 3.6, { w: 0.85 }),
    ...pie('Achiote', C.blanco, { cantonera: C.corteza, filo: C.raiz }),
  ] }) } satisfies Template;
