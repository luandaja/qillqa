// Machu Picchu, fauna: el tunqui, gallito de las rocas (Rupicola peruvianus), macho: rojo naranja, la cresta en disco que casi le tapa
// el pico, ala y cola negras, el parche gris perla sobre el ala, ojo claro y patas amarillas. De perfil, como los pájaros de los queros,
// hecho de plumas cortadas una por una. Vaso de dos paneles: arriba el nombre con su faja, abajo el monte de fondo verde.
import { bg, type Template } from '../../../botones/templates/kit';
import { contorno, type Pt } from './_dibujo';
import { MADERA, caja, campo, curva, disco, incision, lamina, letras, mellas, mueve, pasta, tocapus, veta } from './_quero';
import { pie } from './_pie';

const CUERPO = curva([-12, 3.6], [-9.4, -2], [-4.8, -3.6], [-1.2, -1.8], [2.6, 0.4], [6.6, 4], [9.6, 8.6], [8.4, 11.8], [4, 13.6], [-1.6, 13.8], [-6.8, 12], [-10.6, 8.2]);
// cabeza y cresta son un solo disco; el pico apenas asoma por debajo
const CABEZA = curva([-12.4, 3.4], [-14.8, 1.8], [-16.4, -1.6], [-15.4, -5.6], [-12, -8.4], [-7.8, -8.2], [-4.6, -5.6], [-3.2, -1.6], [-3.2, 2.6], [-5.4, 5.4], [-8.8, 6], [-11.2, 5]);
const PICO = curva([-11.4, 2, 1], [-14.2, 2.3], [-16, 4.2, 1], [-13.8, 4.4], [-11.2, 4.6, 1]);
const ARCO = contorno([[-12.4, 1], [-13.8, -2], [-13, -4.8], [-10.8, -6.4], [-8, -6.2], [-5.8, -4.6], [-4.4, -2.4]], true, 4);
const BARBAS = Array.from({ length: 11 }, (_, i): Pt[] => { const t = 2.85 + i * 0.325, c = Math.cos(t), q = Math.sin(t); return [[-9.6 + c * 5.1, -1.8 + q * 5.3], [-9.6 + c * 5.9, -1.8 + q * 6]]; });
const ALA = curva([-1.6, 3], [2, 2], [6, 4.4], [10.2, 8.6], [13.8, 13.2, 1], [9.4, 13], [4.4, 12], [0.4, 9.4], [-1.8, 6]);
const PARCHE = [curva([0.6, 3.2], [3.8, 3.2], [7, 6, 1], [3.6, 6.2], [0.8, 5]), curva([3, 5.9], [6.8, 6.4], [10, 9.4, 1], [6.4, 9.2], [3.8, 7.8])];
const COLA = [[[8.6, 10.6], [18, 17.2], [16.6, 18.8], [7, 13]], [[7.6, 12], [16, 19.4], [14.2, 20.6], [5.6, 13.4]]] as Pt[][];
// plumas del pecho y del lomo: filas de escamas en U, cada una en su corte
const U = (x: number, y: number, g: number, s = 1): Pt[] => mueve([[-1.15, -0.7], [-0.95, 0.5], [0, 1.1], [0.95, 0.5], [1.15, -0.7]], x, y, g, s);
const PLUMAS = [[-8.6, 7.4, 12], [-5.9, 6.8, 0], [-3.4, 5.8, -12], [-7.4, 9.5, 8], [-4.7, 9.1, -4], [-2.4, 8, -16], [-5.9, 11.2, 4], [-3.4, 11.1, -8], [-1.1, 10.2, -20], [-1.9, 12.6, -10], [0.6, 12, -24], [3, 12.5, -34], [-2, 0.2, -50], [0.9, 1.1, -52], [-3.4, 2.6, -30]].map(([x, y, g]) => U(x, y, g));
const RAMA = contorno([[-28, 13.6], [-18, 15], [-8, 16.2], [0, 16.4], [8, 18.4], [18, 22.4], [28, 24]], true, 4), RAMITAS: Pt[][] = [contorno([[-17, 15], [-19.4, 9], [-20, 4.6]], true, 4), contorno([[19, 22.6], [20.4, 14], [19.4, 8]], true, 4)];
const garra = (x: number, y: number): Pt[][] => [[[x, 13], [x + 0.1, y - 0.6]], [[x + 0.1, y - 0.6], [x - 1.4, y + 0.7]], [[x + 0.1, y - 0.6], [x + 0.1, y + 1.1]], [[x + 0.1, y - 0.6], [x + 1.5, y + 0.9]]];
const PATAS = [...garra(-3.6, 16), ...garra(1, 16.4)];
const HOJAS = [lamina([-19.6, 9], [-13.6, 8.6], 2.8), lamina([-19.8, 6.4], [-23.2, 1.2], 2.6), lamina([-20, 5], [-19, -3], 2.6), lamina([20.2, 15], [14.2, 11], 3), lamina([20, 11.4], [23, 5.2], 2.8), lamina([19.5, 8.6], [13.6, 4.4], 3), lamina([19.4, 8.4], [18.2, 0.4], 3), lamina([-12, 15.8], [-16.6, 19.6], 2.8), lamina([-6, 16.4], [-7, 20.6], 2.6), lamina([4, 17.2], [2.6, 22.8], 2.6)];
const LETRERO = [caja(-29, 20.2, 28.5, 9), caja(-29, 16, 14, 12)];
const libre = [CUERPO, CABEZA, PICO, ALA, ...COLA, ...HOJAS.flatMap((h) => h.mitades), RAMA, ...RAMITAS, ...PATAS, ...LETRERO];

export default { order: 6, id: 'lug-machupicchu-gallito', name: 'Machu Picchu, el gallito de las rocas', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: MADERA }), layers: [
    ...veta(23), ...pasta('Faja del nombre', 'amarillo', [caja(-29, -29, 58, 13)]), ...tocapus('Tocapus', [5, 2, 4, 1, 3, 0, 2, 5, 4, 1, 3, 0, 2, 5].map((t, i) => [-25.2 + i * 3.6, -15.5, t] as const), 3.6),
    ...pasta('Fondo del monte', 'verde', [caja(-29, -11.3, 58, 41)]), ...campo(14, [-23, -10.6, 23, 23], libre, ['crema', 'amarillo', 'guinda'], 36, 0.6),
    ...incision('Rama, filo', null, 2, [RAMA]), ...incision('Ramitas', null, 1, RAMITAS), ...incision('Rama', 'ocre', 1.2, [RAMA]),
    ...pasta('Hojas, un lado', 'turquesa', HOJAS.map((h) => h.mitades[0])), ...pasta('Hojas, otro lado', 'crema', HOJAS.map((h) => h.mitades[1])),
    ...pasta('Cola', 'negro', COLA), ...incision('Patas, filo', null, 1.3, PATAS), ...incision('Patas', 'amarillo', 0.75, PATAS),
    ...pasta('Filo del cuerpo', 'rojo', [CUERPO, CABEZA], 0.9), ...pasta('Cuerpo', 'rojo', [CUERPO, CABEZA], 0), ...incision('Plumas', null, 0.36, PLUMAS), ...pasta('Ala', 'negro', [ALA], 0.5), ...pasta('Parche gris', 'crema', PARCHE, 0.4), ...incision('Remeras', 'ocre', 0.3, [[[2, 8], [6.4, 10.6], [11.6, 12.6]], [[0.4, 6.8], [4.4, 10], [8.8, 12.2]]]),
    ...incision('Raya de la cresta', null, 0.4, [ARCO, ...BARBAS]), ...pasta('Pico', 'amarillo', [PICO]),
    ...pasta('Ojo', 'crema', [disco(-8.6, 0.6, 1.3, 14)], 0.4), ...pasta('Pupila', 'negro', [disco(-8.6, 0.6, 0.62, 10)], 0),
    ...mellas(33, 110, LETRERO), ...letras('MACHU PICCHU', 0, -21.6, 4, 'guinda'),
    ...pie('Gallito de las rocas', MADERA, { esquina: 'abajo-izquierda', corre: 6.7 }),
  ] }) } satisfies Template;
