// Tacna, fauna: el suri (Rhea pennata), el ñandú de la puna. Tacna guarda más suris que ninguna otra región del Perú (166 en el censo de 2016),
// en el área de conservación Vilacota Maure. Corre con sus crías detrás: es el macho quien cuida los huevos y los pollos.
import { bg, type Template } from '../../../botones/templates/kit';
import { type Nodo, type Pt } from './_dibujo';
import { pie } from './_pie';
import { ROCA, SURCO, figura, grieta, panel, pon, trazo, type Sitio } from './_miculla';

// suri a la carrera, mirando a la derecha; patas de tres dedos y plumas sueltas atrás
const CUERPO = figura([[8.4, -2.6], [6, -5], [1.6, -6.6], [-3.4, -6], [-7.6, -3.6], [-11.2, 0.4, 1], [-8.2, -0.2, 1], [-9.8, 2.8, 1], [-6.4, 1.6, 1], [-7, 4.6, 1], [-3.6, 2.8, 1], [-2.4, 4.6], [1.6, 4.4], [5.4, 2.6], [7.8, 0.2]], 4);
const CUELLO = trazo([[5.4, -1.6], [9.2, -4], [9.4, -8.2], [8.6, -12], [10, -15]], 3.6, 1.7, 6), CABEZA = figura([[8.4, -15.2], [9.4, -17], [11.4, -17], [12.6, -16], [15.4, -15.1, 1], [12.4, -14.3], [10.4, -13.6], [8.8, -14]], 4);
const PATA = (pts: Nodo[], g: number): Pt[][] => { const [x, y] = pts[pts.length - 1]; return [trazo(pts, 2, 1.1, 5), ...[-42, 0, 38].map((d) => pon(trazo([[-0.2, 0, 1], [3.5, 0.1, 1]], 1.05, 0.6), { x, y, g: g + d }))]; };
const ATRAS = PATA([[-1.4, 2.8, 1], [-3.4, 6.8, 1], [-9.2, 9.6, 1]], 128), ADELANTE = PATA([[2.8, 2.8, 1], [7.2, 5.2, 1], [8, 11.8, 1]], 12);
const SURI = [CUERPO, CUELLO, CABEZA, ...ATRAS, ...ADELANTE];
const PADRE: Sitio = { x: 3.4, y: -2.8, s: 1 }, CRIAS: readonly Sitio[] = [{ x: -14.4, y: 7.9, s: 0.33 }, { x: -17.6, y: -3.4, s: 0.29 }], VIEJA: Sitio = { x: -14.4, y: -13.4, s: 0.27 };
const OJO = figura([[10.2, -15.6], [10.8, -15.9], [11.3, -15.5], [10.8, -15.1]], 2);
const PLUMAS: Pt[][] = [[[-6.4, -2], [-3, -3.4], [0.4, -3.8]], [[-5.4, 0.4], [-2, -0.8], [1.6, -1]], [[-3.4, 2.4], [-0.4, 1.4], [2.6, 1.2]]].map((p) => trazo(p as unknown as Nodo[], 0.35, 0.9, 4));

const pieza = () => {
  const m = panel(ROCA.vino, 31);
  m.caras([{ tono: 1, f: [[-28, -28], [12, -28], [4, -23], [-9, -21], [-15.5, -19.2], [-20, -15.6], [-28, -14]] }, { tono: 2, f: [[-28, 12], [-16, 14.4], [2, 13.3], [16, 14.5], [28, 12.6], [28, 28], [-28, 28]] }, { tono: 2, f: [[28, -28], [21, -28], [19.6, -18], [22.4, -6], [20.6, 4], [28, 6]] }], [grieta([[-28, -14], [-20, -15.6], [-15.5, -19.2], [-9, -21], [4, -23], [12, -28]], 0.5), grieta([[-28, 12], [-16, 14.4], [2, 13.3], [16, 14.5], [28, 12.6]], 0.6)]);
  m.pica('Crías', SURCO.ocre, CRIAS.flatMap((s) => SURI.map((f) => pon(f, s))), { borde: 0.05, grano: 0.4 });
  m.pica('Cría vieja', SURCO.naranja, SURI.map((f) => pon(f, VIEJA)), { borde: 0.05, grano: 0.4 });
  m.pica('Suri', SURCO.crema, SURI.map((f) => pon(f, PADRE))).reserva('Ojo', [pon(OJO, PADRE)]).reserva('Plumas sin picar', PLUMAS.map((f) => pon(f, PADRE)));
  return m.tacna().capas();
};
export default { order: 21, id: 'lug-tacna-suri', name: 'Tacna, el suri', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: ROCA.vino[0] }), layers: [...pieza(), ...pie('Suri', SURCO.crema[0])] }) } satisfies Template;
