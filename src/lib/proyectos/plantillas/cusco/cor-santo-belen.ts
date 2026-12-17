// Virgen de Belén, «Mamacha Belén», patrona jurada del Cusco: talla de vestir con el Niño en brazos, a veces «waltado», fajado
// como se carga a las wawas; rostro risueño; corona alta de orfebrería con esmaltes, el escudo del obispo Mollinedo y su cruz de
// remate; anda de plata labrada y repujada (Flores Ochoa y otros 2009; Andina 2019). El manto de triángulo, naranja con flores
// azules y brocateado de oro, es el de su pintura de 1740–1760 (Maggi y otros, UNLP). Se dibuja como la pinta la Escuela
// Cusqueña: el oro aplicado plano encima de la tela, el rostrillo de perlas y el galón de encaje por el borde.
import { P, punto, santo, type Pt } from './_corpus';
import { brocateado, coronaImperial, galonEncaje, rostrillo, rostroTalla, waltado } from './_imagen';
import { curva, pincelada } from '../lugares/_retablo';

const NARANJA = '#e2742c', NARANJA_OSCURO = '#a9481a', AZUL = '#2f4f9e', PIEL = '#f1cfb4', SOMBRA = '#d9a88a', RUBOR = '#eebca7';
const CARA: Pt = [0, -13.3], K = 1.05;
/** El manto: un triángulo que nace de la corona y se abre en campana hasta el anda, abierto por delante donde asoma el vestido. */
const MANTO: Pt[] = [[-3.3, -17.4], [3.3, -17.4], [4.7, -13.6], [6.4, -8], [8.6, -2.2], [11.2, 3.6], [12.3, 5.7], [5.6, 5.95], [3.4, -3], [1.7, -10.2], [-1.7, -10.2], [-3.4, -3], [-5.6, 5.95], [-12.3, 5.7], [-11.2, 3.6], [-8.6, -2.2], [-6.4, -8], [-4.7, -13.6]];
const ESQUINAS = new Set([0, 1, 6, 7, 12, 13]);
/** El vestido que se ve por la abertura del manto. */
const VESTIDO: Pt[] = [[-1.7, -10.4], [1.7, -10.4], [3.4, -3], [5.6, 6], [0, 6.1], [-5.6, 6], [-3.4, -3]];

export default santo({
  id: 'belen', nombre: 'Virgen de Belén', orden: 14, sale: 'Parroquia de Belén', fondo: 1, anda: { cirios: true },
  silueta: [[-3, -22], [3, -22], [4.7, -13.6], [8.6, -2.2], [12.3, 5.7], [-12.3, 5.7], [-8.6, -2.2], [-4.7, -13.6]],
  dibujo: (l) => {
    l.pinta('Vestido', '#f4ead6', curva(VESTIDO.map((p, i) => (i >= 3 && i <= 5 ? [...p, 1] as [number, number, 1] : p))));
    // el puño de encaje de la mano que sostiene al Niño, que va sobre el vestido
    l.pinta('Vestido', '#f4ead6', curva([[1.4, -0.9], [2.5, -0.9], [2.6, 0.5], [1.4, 0.6]]));
    l.pinta('Manto', NARANJA, curva(MANTO.map((p, i) => (ESQUINAS.has(i) ? [...p, 1] as [number, number, 1] : p))));
    // el forro, que asoma en una franja oscura junto al galón y da el grosor de la tela
    l.raya('Manto, forro', NARANJA_OSCURO, 0.9, curva([[-4.4, -14], [-6.1, -8.2], [-8.3, -2.4], [-10.9, 3.4], [-11.8, 5.2]], true), curva([[4.4, -14], [6.1, -8.2], [8.3, -2.4], [10.9, 3.4], [11.8, 5.2]], true));
    // el brocateado: el mismo dibujo de oro con flores azules sobre el manto y, más menudo, sobre el vestido
    brocateado(l, 'Brocateado', P.oro, AZUL, VESTIDO, 2.4, 0.75);
    brocateado(l, 'Brocateado', P.oro, AZUL, MANTO, 3.25, 0.95);
    // la cabellera natural, que cae por delante sobre el manto
    l.pinta('Cabellera', '#5a3820', pincelada([[-3.3, -12, 0.9], [-3.75, -10, 1], [-3.55, -8.2, 0.85], [-3.95, -6.4, 0.6], [-3.8, -5, 0.2]]), pincelada([[3.4, -12, 0.9], [4.1, -10.2, 1], [4.4, -8.6, 0.8], [4.85, -7, 0.25]]));
    galonEncaje(l, [
      [[[-3.4, -17.3], [-4.8, -13.6], [-6.5, -8], [-8.7, -2.2], [-11.3, 3.6], [-12.3, 5.6]], 1], [[[3.4, -17.3], [4.8, -13.6], [6.5, -8], [8.7, -2.2], [11.3, 3.6], [12.3, 5.6]], -1],
      [[[-1.75, -10.1], [-3.45, -3], [-5.7, 5.9]], -1], [[[1.75, -10.1], [3.45, -3], [5.7, 5.9]], 1],
    ]);
    rostrillo(l, ...CARA, K);
    rostroTalla(l, ...CARA, K, { piel: PIEL, sombra: SOMBRA, rubor: RUBOR, pelo: '#3a2316', iris: '#4a2c1a', risa: 0.4 });
    // las joyas del Corpus: dos vueltas de perlas que bajan de la toca, y el broche: un rubí con su perla pinjante; va en las mismas capas que el rostrillo
    const vuelta = (a: number, b: number) => Array.from({ length: 9 }, (_, i) => { const x = -a + (i * a) / 4; return punto(x, b + (-9.7 - b) * (x / a) ** 2, 0.24); });
    l.pinta('Rostrillo, perlas', P.blanco, ...vuelta(2.4, -8.5), ...vuelta(2.9, -7.4), punto(0, -4.55, 0.4));
    l.pinta('Rostrillo, piedras', P.carmin, punto(0, -6.2, 0.62));
    // el cetro en la mano derecha de la Virgen, a la altura del pecho: vara de oro con nudos y su remate de flor de lis
    l.pinta('Cetro', P.oro, `M-5.5 1.6L-5.05 1.7L-3.55 -9.6L-4 -9.7Z`, punto(-4.55, -5.8, 0.4), punto(-4.18, -8.6, 0.36), punto(-3.75, -10.15, 0.5),
      curva([[-3.75, -10.6], [-3.3, -11.6], [-3.6, -12.6, 1], [-3.95, -11.6], [-4.25, -11.3], [-4.6, -11.9, 1], [-4.15, -10.7]]));
    // el Niño waltado en el brazo izquierdo de la Virgen, y la mano que lo sostiene por debajo
    waltado(l, 3.1, -6.6, 1, -18, { faja: '#f7f0e2', cinta: P.oro, piel: PIEL, sombra: SOMBRA, rubor: RUBOR });
    l.pinta('Mano', PIEL, curva([[2.2, -0.6], [3.4, -1.2], [5, -1.6], [5.6, -1.1], [5, -0.6], [5.6, -0.3], [5, 0.1], [3.4, 0.3], [2.3, 0.2]]));
    l.pinta('Mano, sombra', SOMBRA, pincelada([[3.6, -0.55, 0.06], [4.6, -0.75, 0.14], [5.3, -0.75, 0.05]]), pincelada([[3.6, -0.05, 0.05], [4.6, -0.2, 0.12], [5.3, -0.25, 0.04]]));
    // la mano derecha, que empuña el cetro, con el puño de encaje
    l.pinta('Toca', P.blanco, curva([[-6.4, -2.5], [-5.2, -3.6], [-4.4, -3], [-5.6, -1.7]]));
    l.pinta('Mano', PIEL, curva([[-5.6, -3.6], [-4.4, -4.3], [-3.6, -4.1], [-3.4, -3.3], [-3.8, -2.4], [-4.8, -2.2], [-5.4, -2.6]]));
    l.pinta('Mano, sombra', SOMBRA, pincelada([[-4.35, -3.9, 0.05], [-3.7, -3.5, 0.1], [-3.7, -2.8, 0.04]]), pincelada([[-4.7, -3.2, 0.04], [-4.1, -2.9, 0.09], [-4, -2.5, 0.03]]));
    coronaImperial(l, CARA[0], -17.5, 1, { escudo: true, alto: 1.15 });
  },
});
