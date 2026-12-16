// Ica, flora: el algodón peruano (Gossypium barbadense). De algodón es la tela de base de muchos mantos paracas, e Ica sigue siendo la región
// que más produce. Va en damero, como el manto 1935.32.0187 de Gotemburgo: un bloque bordado y otro con la tela a la vista. Flor de cinco pétalos
// con mancha guinda al pie, amarilla al abrir y rosada al marchitarse (por eso rota el color); cápsula de tres partes, un copo por cada una.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { LANA as L, disco, figura, manto, pon, type Lana, type Sitio } from './_paracas';

const O = { x: 0, y: 0 }, gira = (f: readonly Pt[], k: number, desde = 0) => Array.from({ length: k }, (_, i) => pon(f, { ...O, g: desde + (i * 360) / k }));
const PETALO = figura([[0, -0.6, 1], [-1.7, -2.4], [-3.5, -4.6], [-3.3, -6.5], [-1.5, -7.2], [-0.1, -6.5, 1], [1.5, -7.2], [3.3, -6.3], [3.4, -4.5], [1.6, -2.3]], 3);
const MANCHA = figura([[0, 0, 1], [-1.4, -1.9], [-1.5, -3.6, 1], [-0.6, -2.7, 1], [0, -4.1, 1], [0.6, -2.7, 1], [1.5, -3.6, 1], [1.4, -1.9]], 2), VENAS = gira([[-1.5, -4.6], [-2.1, -6]], 5).concat(gira([[1.5, -4.6], [2.1, -6]], 5));
const SEPALO = figura([[0, -3, 1], [-1.7, -5.6, 1], [-1.1, -8.6, 1], [-0.35, -7.4, 1], [0, -9.2, 1], [0.35, -7.4, 1], [1.1, -8.6, 1], [1.7, -5.6, 1]], 1);
const COPO = figura([[-0.4, -3.9], [0.9, -4.2], [1.9, -3.2], [3, -2.9], [3.5, -1.6], [3, -0.5], [3.5, 0.8], [2.8, 2.1], [1.4, 2.2], [0.4, 3], [-0.9, 2.9], [-1.7, 1.9], [-3, 1.5], [-3.5, 0.2], [-2.8, -0.9], [-3.1, -2.2], [-2, -3.3], [-1.1, -3.1]], 2), COPOS = [pon(COPO, { x: 0, y: -4.2 }), pon(COPO, { x: -3.9, y: 1.1, g: -110 }), pon(COPO, { x: 3.9, y: 1.1, g: 115 })];
const CASCO = figura([[0, 0, 1], [2, -3], [1.8, -5.8], [0, -9.2, 1], [-1.8, -5.8], [-2, -3]], 3), CASCOS = [-57, 57, 180].map((g) => pon(CASCO, { x: 0, y: -0.6, g, s: g === 180 ? 0.66 : 0.94 }));
const TALLO = contorno([[0, 3], [0.2, 6], [0, 9.2]] as Nodo[], true, 3), HOJA = figura([[0, 0, 1], [1.2, -1.2], [2.6, -3.4], [5.6, -5, 1], [5.2, -2.4], [4.8, -1.5, 1], [6.4, -1.6], [9.2, 0.2, 1], [6.6, 1.2], [4.6, 1, 1], [4.8, 2.2], [4.4, 3.6, 1], [2.4, 2.8], [0.9, 1.2]], 2);
const ESPEJO = HOJA.map(([x, y]): Pt => [-x, y]), HOJAS = [HOJA, ESPEJO].map((f) => pon(f, { x: 0, y: 6.2, s: 0.95 })), NERVIOS = [1, -1].flatMap((k) => [[[0, 0], [6.6, 0]], [[1.2, 0], [4.3, -3.2]], [[1.4, 0], [3.6, 2.3]]].map((f) => f.map(([x, y]): Pt => [x * k * 0.95, 6.2 + y * 0.95])));

type Cuadro = Sitio & { l: Lana; h?: Lana };
const FLORES: readonly Cuadro[] = [{ x: 0, y: -15, l: L.oro, s: 0.94 }, { x: -16.6, y: 4.2, l: L.rosa, g: 180, s: 0.94 }, { x: 16.6, y: 4.2, l: L.crema, g: 180, s: 0.94 }];
const CAPULLOS: readonly Cuadro[] = [{ x: -15.2, y: -12.8, l: L.oliva, h: L.mostaza, s: 0.72 }, { x: 15.2, y: -12.8, l: L.celeste, h: L.noche, s: 0.72 }, { x: 0, y: 4.6, l: L.oro, h: L.marron, g: 180, s: 0.74 }];
const en = (c: readonly Cuadro[], fs: readonly (readonly Pt[])[]) => c.flatMap((q) => fs.map((f) => pon(f, q)));

const pieza = () => {
  const m = manto();
  m.pano('Tela de algodón', L.noche, [[-8.5, -28, 8.5, -5.4], [-28, -5.4, -8.5, 14.2], [8.5, -5.4, 28, 14.2]], 0.85);
  m.pano('Bloques bordados', L.guinda, [[-28, -28, -8.5, -5.4], [8.5, -28, 28, -5.4], [-8.5, -5.4, 8.5, 14.2]], 0.85);
  m.pano('Borde', L.oro, [[-28, 14.2, 28, 28]]).linea('Filo del borde', L.celeste, 0.7, [[[-28, 14.2], [28, 14.2]]]).ica(18.75, [L.guinda, L.crema, L.celeste], L.noche);
  m.color('Brácteas', L.salvia, en(FLORES, gira(SEPALO, 3, 0)), { luz: false });
  FLORES.forEach((q, i) => m.color(`Flor ${['amarilla', 'rosada', 'clara'][i]}`, q.l, en([q], gira(PETALO, 5)), { filo: L.noche[0], wf: 0.16, paso: 1, luz: q.l !== L.crema }));
  m.linea('Filo de los pétalos', L.noche, 0.32, en(FLORES, gira([...PETALO, PETALO[0]], 5)));
  m.color('Mancha al pie del pétalo', L.guinda, en(FLORES, gira(MANCHA, 5)), { liso: true });
  m.linea('Venas del pétalo', L.mostaza, 0.3, en(FLORES, VENAS));
  m.color('Columna', L.oro, FLORES.map((q) => pon(disco(0, 0, 1.5), q)), { liso: true, filo: L.noche[0], wf: 0.16 }).punto('Estambres', L.crema, 0.5, en(FLORES, [disco(0, 0, 0.85, 6)]).flat());
  for (const q of CAPULLOS) m.linea('Tallos', q.l, 0.9, en([q], [TALLO])).color('Hojas', q.l, en([q], HOJAS), { luz: false }).color('Cascos', q.h!, en([q], CASCOS), { luz: false, filo: L.crema[0], wf: 0.16 });
  m.linea('Nervios', L.noche, 0.32, en(CAPULLOS, NERVIOS));
  m.color('Copos', L.crema, en(CAPULLOS, COPOS), { filo: L.noche[0], wf: 0.16, paso: 0.95, luz: false });
  return m.capas();
};
export default { order: 16, id: 'lug-ica-algodon', name: 'Ica, el algodón', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: L.noche[0] }), layers: [...pieza(), ...pie('Algodón', L.crema[0], { corre: 1 })] }) } satisfies Template;
