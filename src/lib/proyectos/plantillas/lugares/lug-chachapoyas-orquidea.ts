// Chachapoyas, flora: Phragmipedium kovachii, orquídea que solo se conoce de unas pocas localidades de Amazonas y San Martín; crece sobre peñas de caliza a 1600–1950 m.
// Dos pétalos enormes y redondos (la flor llega a 20 cm), un sépalo chico arriba y otro detrás del labio, y el labio en copa, más oscuro; una flor por vara, hojas largas en abanico.
// Los pétalos se arman con hiladas que salen del centro; la peña de abajo es la misma caliza de los muros.
import { bg, type Template } from '../../../botones/templates/kit';
import { pie } from './_pie';
import { caja, cantera, curva, P } from './_lajas';
import type { Nodo, Pt } from './_dibujo';

export default { order: 26, id: 'lug-chachapoyas-orquidea', name: 'Chachapoyas, la orquídea kovachii', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const l = cantera(52).gasta('#e8d7b4', 16, -26, -26, 26, 8);
    // hojas en abanico, desde la peña
    const hoja = (x: number, y: number, mx: number, my: number, w: number) => ({ eje: [[0.4, 12], [mx, my], [x, y]] as Nodo[], ancho: (t: number) => w * Math.sin(Math.PI * Math.min(1, 0.22 + t * 0.78)) + 0.04, paso: 2.6 });
    l.hilera('Hojas de atrás', [hoja(-20.4, 1.6, -8.6, 4.6, 1.6), hoja(20.6, 2, 9, 4.8, 1.6)], P.musgo.slice(0, 2), 0.24, 0.6);
    l.hilera('Hojas', [hoja(-23.6, 7, -11, 8.4, 1.6), hoja(23.6, 7.4, 11.4, 8.6, 1.6)], P.musgo, 0.24, 0.6);
    l.hilera('Vara', [{ eje: [[0.4, 13], [-0.4, 7], [0, 0]], ancho: () => 0.7, paso: 2.2 }], P.musgo.slice(1), 0.2, 0.6);
    // la peña de caliza
    l.arma('Peña', [curva([[-30, 11.4, 1], [-22, 10.4, 1], [-15, 11.8, 1], [-8, 10.8, 1], [0, 11.6, 1], [8, 10.6, 1], [16, 11.8, 1], [23, 10.6, 1], [30, 11.4, 1], [30, 18, 1], [-30, 18, 1]], 1)], { tonos: P.ocre, alto: [1.6, 2.1], largo: [3, 6] });
    // sépalos: el de arriba y el que asoma detrás del labio
    const CX = 0, CY = -7.4, sep = (f: readonly Nodo[]) => curva(f.map(([x, y, e]): Nodo => e ? [CX + x, CY + y, 1] : [CX + x, CY + y]), 5);
    l.arma('Sépalos', [sep([[-1.8, -1, 1], [-3.8, -5.4], [-3.4, -9.8], [0, -13], [3.4, -9.8], [3.8, -5.4], [1.8, -1, 1]]), sep([[-3, 2, 1], [-4.9, 6], [-3.6, 10.6], [0, 12.6], [3.6, 10.6], [4.9, 6], [3, 2, 1]])], { tonos: ['#f0cfc4', '#e4b6ae', '#f7e0d3'], alto: [1.3, 1.8], largo: [1.6, 2.8], junta: 0.22 });
    // pétalos: hiladas en abanico desde el centro
    const PET: Nodo[] = [[1.4, -2, 1], [4.4, -6.6], [9.6, -9.6], [15.2, -8.6], [19.4, -4.4], [20, 1], [17, 5.4], [11.6, 6.9], [6.4, 4.6], [2.6, 1.4, 1]];
    const ab = (s: 1 | -1) => ({ tonos: P.violeta, mapa: (u: number, v: number): Pt => { const a = v * 0.055 - 0.12, R = u; return [CX + s * (R * Math.cos(a) + 0.5), CY + R * Math.sin(a)]; }, u: [1, 22] as const, v: [-24, 24] as const, alto: [2.7, 3.7] as const, largo: [2.4, 4] as const, junta: 0.26, tiembla: 0.05 });
    l.arma('Pétalos', ([1, -1] as const).map((s) => sep(PET.map(([x, y, e]): Nodo => e ? [s * x, y, 1] : [s * x, y]))), (i) => ab(i ? -1 : 1));
    // labio: copa honda, con su boca clara
    l.arma('Labio', [sep([[-4, 2, 1], [-4.9, 4.8], [-4.6, 8.4], [-2.6, 11.4], [0, 12.2], [2.6, 11.4], [4.6, 8.4], [4.9, 4.8], [4, 2, 1], [0, 3.4]])], { tonos: P.vino, mapa: (u, v) => [CX + u, CY + v + 0.05 * (25 - u * u) * 0.9], u: [-6, 6], v: [0, 13], alto: [1.3, 1.7], largo: [1.6, 2.6], junta: 0.22 });
    l.hilera('Borde de la boca', [{ eje: [[CX - 4.2, CY + 2], [CX - 3, CY + 5.2], [CX, CY + 6.6], [CX + 3, CY + 5.2], [CX + 4.2, CY + 2]], ancho: () => 0.6, paso: 1.7 }], P.crema, 0.18, 0.4);
    // la columna: escudo claro que tapa la boca a medias, con la punta amarilla
    l.arma('Columna', [sep([[-3, -1.8, 1], [-1.6, -2.8], [1.6, -2.8], [3, -1.8, 1], [2.5, 1.2], [1, 3.8], [-1, 3.8], [-2.5, 1.2]])], (i) => ({ tonos: ['#efc24a', '#f6d67c', '#e3ad33'], alto: [1.1, 1.5], largo: [1.5 + i, 2.4], junta: 0.2 }));

    l.echa('Faja del nombre', P.vino[0], [caja(-30, 16, 30, 30)]); l.hilera('Cornisa de la faja', [{ eje: [[-29, 16.2], [0, 16.2], [29, 16.2]], ancho: () => 0.5, paso: 4.6 }], P.crema, 0.22, 0.5);
    l.nombre(20.6, 4, P.enlucido, P.ocre[2]);
    return { bg: bg({ a: P.enlucido }), layers: [...l.capas, ...pie('Orquídea kovachii', P.vino[0], { corre: 2.6 })] };
  } } satisfies Template;
