// Ica, turismo: la laguna de Huacachina. La laguna alargada, su anillo de árboles y palmeras, las casas del malecón y la duna enorme que la
// encierra por atrás. El borde repite la palmera como los bordes de los mantos: una de pie, otra de cabeza, cambiando de lana.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, copa, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { LANA as L, bloque, cinta, figura, manto, pon, type Lana, type Sitio } from './_paracas';

// palmera de pie en el origen, de 10 de alto: tronco con escamas y siete hojas con flecos
const TRONCO = cinta([[0.3, 0], [-0.2, -3.4], [0.1, -6.8]], (t) => 1.25 - 0.4 * t), PALMAS: Nodo[][] = [[[0, -6.8], [-2, -8], [-4, -6.6]], [[0, -6.8], [2, -8], [4, -6.6]], [[0, -6.9], [-2, -9.4], [-4.2, -9]], [[0, -6.9], [2, -9.4], [4.2, -9]], [[0, -6.8], [-1.6, -6.4], [-2.6, -4.2]], [[0, -6.8], [1.6, -6.4], [2.6, -4.2]], [[0, -6.8], [0.2, -9], [0, -11]]];
const HOJAS = PALMAS.map((p) => cinta(p, (t) => 0.5 + 1.1 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.08)), 3)), NERVIOS = PALMAS.map((p) => contorno(p, true, 3));
const ANILLOS: Pt[][] = [-1.2, -2.6, -4, -5.4].map((y) => [[-0.7, y], [0.7, y]]);
type Palmera = Sitio & { h: Lana; t: Lana };
const BORDE: readonly Palmera[] = [-1, 1].flatMap((k) => ([[-9.8, L.oliva, L.noche], [0.8, L.noche, L.guinda], [11.2, L.guinda, L.oliva]] as const).map(([y, h, t], i): Palmera => (i + (k > 0 ? 1 : 0)) % 2 ? { x: 21.3 * k, y: y - 8.2, g: 180, s: 0.68, h, t } : { x: 21.3 * k, y, s: 0.68, h, t })).filter(({ x, y }) => x < 0 || y > -12); // arriba a la derecha va el pie
const ORILLA: readonly Palmera[] = [{ x: -11.6, y: 3.4, s: 1.02, h: L.oliva, t: L.marron }, { x: 11.2, y: 4.4, s: 0.94, espejo: true, h: L.oliva, t: L.marron }];

const CRESTA: Nodo[] = [[-18, -18], [-11, -20], [-4, -18], [2, -13.6], [9, -9.6], [18, -8]];
const LAGUNA = figura([[-9.6, 5.6], [-6, 3.9], [0, 3.3], [6, 3.7], [9.8, 5.4], [7.4, 7.4], [1.6, 8.6], [-5, 8]], 4);
// el anillo verde: copas redondas de huarango y arbusto, una pegada a la otra
const COPAS: readonly (readonly [number, number, number])[] = [[-13.4, 2.2, 2.6], [-9, 1, 2.4], [-5, 0.6, 2], [-1.6, 0.9, 1.7], [8.4, 1, 2.2], [13, 2.2, 2.8], [-15.2, 6.6, 2.6], [15.2, 6.8, 2.6]];
const en = (p: Palmera, fs: readonly (readonly Pt[])[]) => fs.map((f) => pon(f, p));

const pieza = () => {
  const m = manto(), ps = [...BORDE, ...ORILLA];
  m.pano('Borde', L.oro, [[-28, -28, -17.4, 14.2], [17.4, -28, 28, 14.2]]).pano('Faja del nombre', L.guinda, [[-28, 14.2, 28, 28]]).ica(18.75, [L.oro, L.crema, L.salvia], L.noche);
  m.pano('Cielo', L.guinda, [[-17.4, -28, 17.4, 14.2]]);
  m.color('Cerros lejanos', L.morado, [figura([[3, -10, 1], [6.4, -12.4], [8.6, -15], [10.4, -15.8], [12.4, -14.4], [14.4, -15], [16.4, -17.2], [17.4, -17.6, 1], [17.4, -4, 1], [4, -4, 1]])], { luz: false });
  m.color('Duna', L.oro, [figura([[-17.4, -18.2, 1], ...CRESTA.slice(1, -1), [17.4, -8, 1], [17.4, 14.2, 1], [-17.4, 14.2, 1]])], { eje: [contorno(CRESTA, true)], paso: 1.05 });
  m.color('Ladera en sombra', L.mostaza, [figura([[-4.6, -18.1, 1], [-4, -18], [2, -13.6], [9, -9.6], [17.4, -8, 1], [17.4, 2, 1], [11, 0.6], [6.4, -2.6], [4, -6.8], [0.8, -12.2], [-2.4, -16]])], { luz: false, eje: [contorno(CRESTA, true)] });
  m.color('Arena de cerca', L.crema, [figura([[-17.4, 8.6, 1], [-11, 10.6], [0, 11.4], [10, 10.8], [17.4, 9, 1], [17.4, 14.2, 1], [-17.4, 14.2, 1]])], {});
  m.color('Casas crema', L.crema, [bloque(1, -2.6, 4, 2.2)], { liso: true, filo: L.noche[0], wf: 0.16 }).color('Casas rosadas', L.rosa, [bloque(4.5, -3.8, 7, 2.2)], { liso: true, filo: L.noche[0], wf: 0.16 });
  m.linea('Ventanas', L.noche, 0.7, [[[1.9, -1], [1.9, -0.2]], [[3.1, -1], [3.1, -0.2]], [[5.2, -2.3], [5.2, -1.5]], [[6.3, -2.3], [6.3, -1.5]]]);
  m.color('Árboles', L.oliva, COPAS.map(([x, y, r]) => copa(x, y, r, r * 0.92, Math.round(x * 7 + 200), 8, 0.2)), { filo: L.noche[0], wf: 0.16, luz: false });
  m.color('Laguna', L.celeste, [LAGUNA], { filo: L.salvia[0], wf: 0.6, paso: 0.75 });
  m.linea('Filo de los costados', L.noche, 0.7, [[[-17.4, -28], [-17.4, 14.2]], [[17.4, -28], [17.4, 14.2]], [[-28, 14.2], [28, 14.2]]]);
  for (const [k, l] of [L.oliva, L.noche, L.guinda, L.marron].entries()) { const t = ps.filter((q) => q.t === l), h = ps.filter((q) => q.h === l), n = ['oliva', 'añil', 'guinda', 'pardo'][k];
    if (t.length) m.color(`Tronco ${n}`, l, t.flatMap((q) => en(q, [TRONCO])), { liso: true });
    if (h.length) m.color(`Palma ${n}`, l, h.flatMap((q) => en(q, HOJAS)), { liso: true, filo: L.crema[0], wf: 0.16 }); }
  m.linea('Escamas del tronco', L.crema, 0.28, ps.flatMap((q) => en(q, ANILLOS))).linea('Nervio de las palmas', L.salvia, 0.26, ps.flatMap((q) => en(q, NERVIOS)));
  return m.capas();
};
export default { order: 16, id: 'lug-ica-huacachina', name: 'Ica, la Huacachina', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: L.guinda[0] }), layers: [...pieza(), ...pie('Laguna Huacachina', L.crema[0], { esquina: 'arriba-derecha', corre: -5, cantonera: L.noche[0], filo: L.crema[0] })] }) } satisfies Template;
