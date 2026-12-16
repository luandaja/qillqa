// Tacna, gastronomía: el picante a la tacneña, que se hace a leña y en olla de barro: papa, mondongo, pata de res, charqui y ají panca, y se come con
// marraqueta. Va como una escena de panel: uno mueve la olla con el cucharón, y arriba el ají y el pan; la olla deja ver lo que tiene adentro.
import { bg, type Template } from '../../../botones/templates/kit';
import { type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { QUIETO, ROCA, SURCO, figura, grieta, panel, persona, pon, trazo } from './_miculla';

const OLLA = figura([[-7.8, -7, 1], [7.8, -7, 1], [9.2, -4.4], [11, -1], [10.6, 2.8], [7.6, 6.4], [3.4, 7.8], [-3.4, 7.8], [-7.6, 6.4], [-10.6, 2.8], [-11, -1], [-9.2, -4.4]], 4), ADENTRO = figura([[-6.6, -5.2, 1], [6.6, -5.2, 1], [7.8, -3.4], [9.2, -0.6], [8.9, 2.2], [6.4, 5], [2.8, 6.2], [-2.8, 6.2], [-6.4, 5], [-8.9, 2.2], [-9.2, -0.6], [-7.8, -3.4]], 4);
const BORDE = trazo([[-9.4, -7.5, 1], [9.4, -7.5, 1]], 2), ASAS = [-1, 1].map((k) => trazo([[8.8 * k, -4.4], [11.8 * k, -5], [12.8 * k, -2.8], [10.8 * k, -1.2]], 1.15));
const PAPA = figura([[-1.5, -0.9, 1], [0.6, -1.3], [1.7, -0.4], [1.3, 1.1, 1], [-0.7, 1.3], [-1.7, 0.4]], 2), PAPAS: readonly (readonly [number, number, number, number])[] = [[-4.4, -3, 10, 1.1], [0.2, -3, -20, 1.1], [4.8, -2.7, 30, 1.1], [-6.6, 0.9, -10, 1], [-2.3, 0.8, 60, 1.15], [2.4, 1, 5, 1.2], [6.6, 1.3, -40, 1.05], [-3.6, 4.2, 20, 0.95], [0.4, 4.5, 70, 0.85], [4.1, 4.2, 10, 0.9]];
const TIRAS: Nodo[][] = [[[-7.6, -1.6], [-6, -1.1], [-5, -0.4]], [[-2.2, -1.4], [-0.4, -0.9], [1, -1.3]], [[3.4, -0.6], [4.8, -0.2], [6, -0.8]], [[-6.6, 3.2], [-5.6, 3], [-4.6, 2.2]], [[-1.2, 3], [0.4, 2.6], [1.6, 3]], [[5, 2.8], [6.2, 3.6], [6, 4.4]]];
const AJI = figura([[0, -0.9, 1], [1.6, -1.1], [3.6, -0.9], [5.4, 0.1], [6.3, 1.6, 1], [4.4, 1.1], [2.4, 1.1], [0, 0.9, 1]], 3), RABO: Pt[][] = [trazo([[0.2, -1, 1], [0.2, 1, 1]], 0.8), trazo([[0, 0], [-1.2, -0.1], [-2, -0.8]], 0.65, 0.5)];
// marraqueta: dos panes pegados, cada uno partido a lo largo
const PAN = figura([[-3.4, -0.4], [-2.6, -1.8], [-1, -2], [0, -1.4, 1], [1, -2], [2.6, -1.8], [3.4, -0.4], [3.4, 0.6], [2.6, 1.8], [1, 2], [0, 1.4, 1], [-1, 2], [-2.6, 1.8], [-3.4, 0.6]], 3), TAJOS: Pt[][] = [trazo([[-2.9, 0, 1], [2.9, 0, 1]], 0.36), trazo([[0, -1.4, 1], [0, 1.4, 1]], 0.4)];
const LLAMAS = [-7, -3.6, 0, 3.6, 7].map((x, i) => figura([[x - 1.5, 2.4, 1], [x - 1.7, 0.6], [x - 0.5, -0.4], [x + (i % 2 ? 0.4 : -0.2), -2.6 - (i % 2) * 0.4, 1], [x + 1.2, -0.4], [x + 1.6, 1], [x + 1.4, 2.4, 1]], 3)), LENA = [trazo([[-9.4, 2.6, 1], [8.6, 3.8, 1]], 1.2, 1), trazo([[-8.4, 4, 1], [9.6, 2.5, 1]], 1, 1.2)];

const X = 4.2, Y = -0.4, en = (fs: readonly (readonly Pt[])[], x = X, y = Y, s = 1, g = 0, espejo = false) => fs.map((f) => pon(f, { x, y, s, g, espejo }));
// quien cocina: un brazo en la cadera, el otro en el cucharón, que entra por la boca de la olla
const COCINA = en(persona([[[-2.2, -5.6], [-1, -3.9, 1]], [[2.4, -9.4], [3.9, -15.1, 1]]], QUIETO, [-1, 0, 1]), -16, 12.2, 1.45), CUCHARON = trazo([[-13.4, -10.6, 1], [0.6, -6.6, 1]], 1.15);

const pieza = () => {
  const m = panel(ROCA.negra, 12, -1, 9);
  m.caras([{ tono: 1, f: [[-28, -28], [-4.6, -28], [-6, -20.6], [-11, -18.6], [-17.6, -13.5], [-20.6, -6.5], [-28, -4.5]] }, { tono: 2, f: [[28, -28], [23, -28], [21.6, -19], [23.4, -9], [21.8, 3], [28, 8]] }, { tono: 2, f: [[-28, 13.3], [-12, 14.5], [6, 13.6], [20, 14.5], [28, 13.4], [28, 28], [-28, 28]] }], [grieta([[-28, -4.5], [-20.6, -6.5], [-17.6, -13.5], [-11, -18.6], [-6, -20.6], [-4.6, -28]], 0.45), grieta([[-28, 13.3], [-12, 14.5], [6, 13.6], [20, 14.5], [28, 13.4]], 0.6)]);
  m.pica('Leña', SURCO.ocre, en(LENA, X, 8.6), { borde: 0.08, grano: 0.5, golpe: 0.8 }).pica('Candela', SURCO.naranja, en(LLAMAS, X, 8.8), { borde: 0.08, grano: 0.5, golpe: 0.75 });
  m.pica('Olla', SURCO.ocre, en([OLLA, BORDE, ...ASAS]), { borde: 0.12, grano: 0.7 });
  m.pica('Ají panca', SURCO.naranja, en([ADENTRO]), { borde: 0.1, grano: 0.8, golpe: 0.85 });
  m.pica('Papas', SURCO.crema, PAPAS.map(([x, y, g, s]) => pon(PAPA, { x: x + X, y: y + Y, g, s })), { borde: 0.05, grano: 0.5, golpe: 0.75 }).reserva('Charqui y mondongo', en(TIRAS.map((t) => trazo(t, 0.75, 0.6))));
  m.pica('Quien cocina', SURCO.crema, [...COCINA, CUCHARON], { borde: 0.08, grano: 0.6, golpe: 0.8 });
  m.pica('Ajíes', SURCO.naranja, [...en([AJI], -2.6, -19, 1.18, 72), ...en([AJI], 2.6, -19.4, 1.18, 58)], { borde: 0.07, grano: 0.6, golpe: 0.8 }).pica('Rabos del ají', SURCO.ocre, [...en(RABO, -2.6, -19, 1.18, 72), ...en(RABO, 2.6, -19.4, 1.18, 58)], { borde: 0.05, grano: 0.3, golpe: 0.6 });
  m.pica('Marraqueta', SURCO.crema, en([PAN], 13, -16.4, 1.5, -10), { borde: 0.09, grano: 0.8 }).reserva('Tajos del pan', en(TAJOS, 13, -16.4, 1.5, -10));
  return m.tacna().capas();
};
export default { order: 21, id: 'lug-tacna-picante', name: 'Tacna, el picante', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: ROCA.negra[0] }), layers: [...pieza(), ...pie('Picante a la tacneña', SURCO.crema[0])] }) } satisfies Template;
