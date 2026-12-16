// Tacna, flora: el olivo. La región da más de siete de cada diez aceitunas del Perú. Es un olivo viejo, de tronco retorcido y hueco, hecho con
// la técnica de Miculla (la escena es propia, no copia un panel): hojas angostas en pares opuestos, aceitunas colgando y dos personas que las bajan con vara y las juntan.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { QUIETO, ROCA, SURCO, figura, grieta, panel, persona, pon, trazo } from './_miculla';

const TRONCO = figura([[-6.6, 12.6, 1], [-4.2, 10.6], [-3.3, 7], [-3.6, 3.4], [-2.4, 0.2], [0.6, 0.2], [2.8, 0.4], [2.6, 3.8], [3.4, 7.4], [4.4, 10.8], [7, 12.6, 1], [3.4, 12.2], [1.4, 11.2], [0, 12.8, 1], [-1.6, 11.4], [-3.4, 12.4]], 4);
const HUECO = figura([[-0.6, 4.2], [0.6, 5.4], [0.9, 8], [0.2, 10.2], [-0.8, 8.4], [-1.1, 6]], 3), VETAS = [trazo([[-2.1, 2.2], [-2, 6], [-2.8, 10.4]], 0.3, 0.6), trazo([[1.8, 2.4], [1.9, 6.4], [3.2, 10.6]], 0.3, 0.6)];
const RAMAS: readonly (readonly Nodo[])[] = [[[-1.4, 1.2], [-5.4, -2.4], [-10.4, -4.6], [-16.4, -4.4]], [[-1, 1], [-5, -6], [-9.4, -11], [-14.2, -14.4]], [[0.2, 1], [-0.8, -7], [0.6, -12], [0.2, -16.8]], [[1.2, 1], [5.4, -5.6], [9.8, -10.6], [14.8, -13.8]], [[1.6, 1.4], [6, -2], [11, -4], [16.8, -3.6]]];
/** Puntos de una curva a distancia pareja, con su giro en grados. */
const sobre = (pts: readonly Nodo[], paso: number, desde: number) => { const c = contorno(pts, true, 8), out: { x: number; y: number; g: number }[] = []; let s = desde;
  for (let i = 1; i < c.length; i++) { const [a, b] = c[i - 1], [u, v] = c[i], l = Math.hypot(u - a, v - b); while (s < l) { out.push({ x: a + ((u - a) * s) / l, y: b + ((v - b) * s) / l, g: (Math.atan2(v - b, u - a) * 180) / Math.PI }); s += paso; } s -= l; } return out; };
const HOJA = figura([[0, 0, 1], [1.8, -0.85], [3.9, -0.6], [5.6, 0, 1], [3.9, 0.6], [1.8, 0.85]], 3);
const HOJAS = RAMAS.flatMap((r) => { const ps = sobre(r, 3.5, 6.2); return [...ps.flatMap((p) => [-1, 1].map((k) => pon(HOJA, { x: p.x, y: p.y, g: p.g + 48 * k, s: 0.95 }))), pon(HOJA, { ...(([x, y]) => ({ x, y }))(r[r.length - 1]), g: ps[ps.length - 1].g })]; });
// aceitunas con su cabito: cuelgan a plomo entre hoja y hoja
const CUELGAN: readonly Pt[] = RAMAS.flatMap((r, i) => sobre(r, 3.5, 8).filter((_, j) => i === 2 ? j % 2 === 0 : true).map((p, j): Pt => [p.x + (i === 2 ? (j % 2 ? -1.6 : 1.6) : 0.2), p.y + 2.5]));
const ACEITUNA = figura([[0, -1.45], [0.75, -0.8], [0.85, 0.5], [0.1, 1.6, 1], [-0.85, 0.5], [-0.75, -0.8]], 3), CABITO = trazo([[0, -1.2, 1], [-0.2, -2.4, 1]], 0.4);
// quien baja la aceituna con vara y quien la recibe en la canasta
const VAREA = persona([[[2, -6.8], [3.4, -8.4, 1]], [[1.6, -5.4], [2.9, -6, 1]]], QUIETO, [-0.7]).map((f) => pon(f, { x: -17.6, y: 12.2, s: 0.86 })), VARA = trazo([[-15.2, 7.6, 1], [-12.2, -0.8, 1]], 0.7, 0.55);
const JUNTA = persona([[[-2.2, -5.4], [-3.6, -4.4, 1]], [[2.3, -5.6], [1.2, -3.8, 1]]], QUIETO, [0.7]).map((f) => pon(f, { x: 18, y: 12.2, s: 0.86 })), CANASTA = [figura([[10.2, 8.6, 1], [15, 8.6, 1], [14.5, 11.4], [13.6, 12.3, 1], [11.6, 12.3, 1], [10.7, 11.4]], 3), trazo([[10.7, 8.8], [12.6, 6.2], [14.6, 8.8]], 0.6)];
const DENTRO: readonly Pt[] = [[11.4, 8.1], [12.7, 7.8], [13.9, 8.2]];

const pieza = () => {
  const m = panel(ROCA.oxido, 53);
  m.caras([{ tono: 2, f: [[-28, 13.4], [-14, 14.5], [4, 13.7], [17, 14.5], [28, 13.4], [28, 28], [-28, 28]] }], [grieta([[-28, 13.4], [-14, 14.5], [4, 13.7], [17, 14.5], [28, 13.4]], 0.6)]);
  m.pica('Olivo', SURCO.crema, [TRONCO, ...RAMAS.map((r) => trazo(r, 2.2, 0.7, 6))], { grano: 0.8 }).reserva('Hueco del tronco', [HUECO, ...VETAS]);
  m.pica('Hojas', SURCO.crema, HOJAS, { borde: 0.02, grano: 0.14, golpe: 0.7 });
  const negras = CUELGAN.filter((_, i) => i % 3 === 1);
  m.reserva('Aire de las aceitunas', CUELGAN.map(([x, y]) => pon(ACEITUNA, { x, y, s: 1.42 })), ROCA.oxido[2]);
  m.pica('Aceitunas', SURCO.ocre, CUELGAN.flatMap(([x, y]) => [ACEITUNA, CABITO].map((f) => pon(f, { x, y, s: 1.06 }))), { borde: 0.04, grano: 0.3, golpe: 0.6 });
  m.reserva('Aceitunas maduras', [...negras, ...DENTRO].map(([x, y]) => pon(ACEITUNA, { x, y, s: 0.74 })), ROCA.oxido[3]);
  m.pica('Quienes cosechan', SURCO.crema, [...VAREA, VARA, ...JUNTA], { borde: 0.06, grano: 0.5, golpe: 0.7 }).pica('Canasta', SURCO.ocre, CANASTA, { borde: 0.05, grano: 0.6, golpe: 0.6 });
  return m.tacna().capas();
};
export default { order: 21, id: 'lug-tacna-olivo', name: 'Tacna, el olivo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: ROCA.oxido[0] }), layers: [...pieza(), ...pie('Olivo', SURCO.crema[0])] }) } satisfies Template;
