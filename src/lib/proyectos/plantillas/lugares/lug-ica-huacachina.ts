// Ica, turismo: la laguna de Huacachina. La laguna alargada, su anillo de árboles y palmeras, las casas del malecón y la duna enorme que la
// encierra por atrás. Las palmeras de la orilla son las mismas que pasan de una pieza a la otra.
import { bg } from '../../../botones/templates/kit';
import { contorno, copa, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { CAMPO, LANA as L, PALMERA, bloque, figura, manto, pon, union, type Sitio } from './_paracas';
import { enRedondo } from './_redondo';

const ORILLA: readonly Sitio[] = [{ x: -12.2, y: 2.6, s: 1 }, { x: 12.2, y: 3.2, s: 0.92 }], orilla = (fs: readonly (readonly Pt[])[]) => ORILLA.flatMap((q) => fs.map((f) => pon(f, q)));
const CRESTA: Nodo[] = [[-29, -12], [-21, -16.4], [-12.6, -20], [-4.6, -18.6], [2.6, -14.4], [10.6, -10.6], [20, -8.4], [29, -7.8]];
const LAGUNA = figura([[-11.4, 4.2], [-7, 2.3], [0, 1.6], [7, 2.1], [11.6, 4], [8.8, 6.4], [1.9, 7.8], [-6, 7]], 4);
// el anillo verde: copas redondas de huarango y arbusto, una pegada a la otra
const COPAS: readonly (readonly [number, number, number])[] = [[-15.4, 1.6, 2.7], [-10, -0.2, 2.5], [-5.6, -0.9, 2.1], [-1.8, -0.8, 1.8], [9.6, -0.2, 2.3], [15, 1.4, 2.7], [-17, 6, 2.5], [17, 6, 2.5]];

const pieza = () => {
  const m = manto(), filo = L.noche[0];
  m.pano('Cielo', L.guinda, [[CAMPO[0][0], -28, CAMPO[0][2], 0]]);
  m.color('Cerros lejanos', L.morado, [figura([[3, -11, 1], [6.6, -13.4], [9, -15.8], [11, -16.4], [13.4, -14.6], [16, -12.2], [18.6, -11.6], [22, -9.6], [29, -9.2, 1], [29, -4, 1], [4, -4, 1]])], { luz: false });
  m.color('Duna', L.oro, [figura([[-29, -12, 1], ...CRESTA.slice(1, -1), [29, -7.8, 1], [29, 12.6, 1], [-29, 12.6, 1]])], { eje: [contorno(CRESTA, true)], paso: 1.25 });
  m.color('Ladera en sombra', L.mostaza, [figura([[-5.4, -18.8, 1], [-4.6, -18.6], [2.6, -14.4], [10.6, -10.6], [20, -8.4], [29, -7.8, 1], [29, 0.4, 1], [19, -0.6], [12, -1.6], [7, -4.4], [4.4, -8.4], [1, -13.2], [-2.6, -16.6]])], { luz: false, eje: [contorno(CRESTA, true)], paso: 1 });
  m.color('Arena de cerca', L.crema, [figura([[-29, 7.8, 1], [-19, 8.6], [-11, 9.4], [0, 10], [11, 9.5], [19, 8.8], [29, 8, 1], [29, 12.6, 1], [-29, 12.6, 1]])], {});
  m.color('Casas crema', L.crema, [bloque(0.8, -4.4, 4, 0.8)], { liso: true, filo, wf: 0.16 }).color('Casas rosadas', L.rosa, [bloque(4.6, -5.8, 7.4, 0.8)], { liso: true, filo, wf: 0.16 });
  m.linea('Ventanas', L.noche, 0.7, [[[1.8, -2.8], [1.8, -2]], [[3, -2.8], [3, -2]], [[5.4, -4.2], [5.4, -3.4]], [[6.6, -4.2], [6.6, -3.4]]]);
  m.color('Árboles', L.oliva, COPAS.map(([x, y, r]) => copa(x, y, r, r * 0.92, Math.round(x * 7 + 200), 8, 0.2)), { filo, wf: 0.16, luz: false });
  m.color('Laguna', L.celeste, [LAGUNA], { filo: L.salvia[0], wf: 0.6, paso: 0.8 });
  m.color('Tronco de las palmeras', L.marron, orilla([PALMERA.tronco]), { liso: true, filo: L.crema[0], wf: 0.2 }).color('Palmas', L.oliva, orilla(PALMERA.hojas), { liso: true, filo: L.crema[0], wf: 0.2 });
  m.linea('Nervios y escamas', L.crema, 0.28, orilla([...PALMERA.escamas, ...PALMERA.nervios]));
  return m.capas();
};
export default enRedondo({ order: 16, id: 'lug-ica-huacachina', name: 'Ica, la Huacachina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: L.guinda[0] }), layers: [...pieza(), ...union(), ...pie('Laguna Huacachina', L.crema[0], { esquina: 'arriba-derecha', corre: -1.2 })] }) });
