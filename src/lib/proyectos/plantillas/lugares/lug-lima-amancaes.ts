// Lima, flora: la flor de amancaes (Ismene amancaes), que sale en las lomas con la garúa de junio y era la protagonista de la fiesta de
// Amancaes, en el Rímac. Seis tépalos angostos, corona ancha de borde deshilachado con una estrella de seis franjas verdes y seis estambres.
// Pintada como los paisajes de los paños: loma aguada en cobalto, neblina en el blanco del vidriado.
import { bg, type Template } from '../../../botones/templates/kit';
import { bola, brocha, cortes, letras, llena, losetas, mueve, pano, perfil, una, VIDRIO as V } from './_azulejo';
import { pie } from './_pie';
import { azar, type Nodo } from './_dibujo';

/** El amarillo con poca agua: el filo de la flor a contraluz. */
const LUZ = '#fbdf76', CX = -5, CY = -5.8, GIRO = -8;
const rayo = (i: number, r: number, t = 0): [number, number] => { const a = ((i * 60 - 90 + GIRO + t) * Math.PI) / 180; return [CX + Math.cos(a) * r, CY + Math.sin(a) * r * 0.96]; };
const tepalo = (i: number): Nodo[] => mueve([[0, -1.6], [5, -1.5], [10.6, -2.1], [14.2, -1.2], [16.2, 0.3, 1], [13.8, 1.5], [10, 1.9], [5, 1.5], [0, 1.6]], CX, CY, i * 60 - 90 + GIRO + [0, 4, -3, 2, -4, 3][i], [1, 0.96, 0.94, 0.98, 0.96, 0.95][i]);
/** La corona mira un poco abajo y a la derecha: el fondo queda corrido y el labio de abajo es más ancho. */
const OX = CX + 0.9, OY = CY + 1.1;
const CORONA: Nodo[] = (() => { const r = azar(9), k = 84; return Array.from({ length: k }, (_, i): Nodo => { const a = (i / k) * 360, t = ((a + 30 - 90 + GIRO) * Math.PI) / 180, l = 9.1 + 1.5 * Math.abs(Math.cos((a * Math.PI) / 120)) - 0.5 * Math.cos((a * Math.PI) / 18) + (i % 2 ? r(0.05, 0.42) : -r(0.05, 0.32)); return [OX + Math.cos(t) * l, OY + Math.sin(t) * l * 0.97]; }); })();
const labio = (i: number, u: number, t = 0): [number, number] => { const a = ((i * 60 - 90 + GIRO + t) * Math.PI) / 180, r = u * 9.6; return [CX + (OX - CX) * u + Math.cos(a) * r, CY + (OY - CY) * u + Math.sin(a) * r * 0.97]; };
// la flor de costado: tubo, corona en campana y tépalos hacia atrás
const L = (f: Nodo[]) => mueve(f, 11.8, 2.4, 40, 0.84);
const CAMPANA: Nodo[] = [[-3.4, -1.1], [0, -2.2], [3.6, -4.8], [6.8, -5.8, 1], [7.6, -4.4], [7.1, -3, 1], [8.2, -1.6], [7.6, 0, 1], [8.4, 1.6], [7.4, 3, 1], [7.8, 4.6], [6.6, 5.6, 1], [3.4, 4.6], [0, 2.2], [-3.4, 1.1]];
const ATRAS: Nodo[][] = [[[-3, -1, 1], [0, -3.4], [3, -7.4], [7.4, -9.8, 1], [5, -5.4], [1.6, -2, 1]], [[-3, 1, 1], [0, 3.4], [3, 7.4], [7.6, 9.4, 1], [5.2, 5.2], [1.6, 2, 1]]];
const HOJAS: Nodo[][] = [[[1, 19, 1], [-3, 9], [-10, 5.6], [-16.6, 6.6], [-22, 11, 1], [-17.6, 9.6], [-10.6, 9.2], [-4.4, 12.6], [-2.6, 19, 1]], [[6, 19, 1], [9, 11], [15, 9], [20, 11], [23, 15, 1], [18, 13.4], [13.4, 13.4], [10.4, 19, 1]], [[-1, 19, 1], [-4, 12.8], [-9.6, 11.6], [-15, 15, 1], [-9, 14], [-5.4, 19, 1]]];
const ESCAPO: Nodo[] = [[2.6, 19, 1], [3, 10], [4.4, 4.6], [7.4, 4.6], [6.4, 10], [6.2, 19, 1]];
const BOTON: Nodo[] = [[8.4, 2.6, 1], [8.2, -1.4], [10.6, -6.6], [12.4, -8.8, 1], [12.4, -5], [11, -0.6], [9.8, 2.8, 1]];

export default { order: 1, id: 'lug-lima-amancaes', name: 'Lima, la flor de amancaes', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => {
    const p = pano([...una(losetas(cortes(-28, 8, 7), cortes(-32, 8, 6), V.blanco), 12, -32, 16, 24, V.blanco), ...losetas([-28, -16, -8, 0, 8, 16, 28], [16, 24], (i) => i > 0 && i < 5 ? V.blanco : V.cobalto), ...losetas(cortes(-28, 8, 7), [24, 28], V.cobalto)], 23);
    const r = azar(5), corrido = [0.2, 0.18] as const, campo = { solo: (l: { y: number }) => l.y < 16 },  pet = [0, 1, 2, 3, 4, 5].map(tepalo);
    p.pinta('Garúa', V.celeste, [brocha([[-28, -19.4], [-16, -20.6], [-4, -19.6], [2, -20.4]], 1.6, 0.2), brocha([[-28, -13.6], [-22, -14.4], [-16, -13.8]], 1.2, 0.2)])
      .pinta('Loma de lejos', V.celeste, [llena([[-28, 16, 1], [-28, -3, 1], [-21, -5], [-14, -9.6], [-6, -11.4], [2, -8.6], [9, -10.4], [15.4, -10.2], [21, -6.2], [28, -5, 1], [28, 16, 1]])])
      .pinta('Loma de cerca', V.cobalto, [llena([[-28, 16, 1], [-28, 3.4, 1], [-20, 1], [-11, 2.6], [-2, 0.6], [7, 2.4], [15, 0], [22, 2.4], [28, 1.6, 1], [28, 16, 1]])], { hornada: true })
      .pinta('Loma, otra aguada', '#3f5cae', [brocha([[-27, 5.4], [-20, 3.2], [-12, 4.6], [-5, 3.2]], 1.4, 0.2), brocha([[9, 4.6], [16, 2.4], [22, 4.6], [27, 4]], 1.4, 0.2)])
      .pinta('Neblina', V.blanco, [brocha([[-28, 0.4], [-19, -1.8], [-9, -0.6], [2, -2.2], [12, -0.8], [20, -2.4], [28, -1]], 1.7, 0.6)])
      .pinta('Amancaes de la loma', V.amarillo, Array.from({ length: 26 }, () => { const x = r(-26, 26), y = r(6, 14.6); return bola(x, y, r(0.4, 0.75), r(0.3, 0.5), 6); }))
      .pinta('Hojas', V.verde, [...HOJAS, ESCAPO].map((h) => llena(h)), { corrido, hornada: true, ...campo }).pinta('Hojas, luz', V.agua, [brocha([[-2.4, 11.6], [-9, 7.2], [-17, 7.8]], 0.9, 0.2), brocha([[10.6, 12.4], [15, 10.6], [19.6, 12.2]], 0.8, 0.2), brocha([[4.2, 15.8], [4.4, 10], [5.4, 5.2]], 0.8, 0.5)])
      .pinta('Contorno de hojas', V.manganeso, [...HOJAS, ESCAPO].map((h) => perfil(h, 0.46)), campo)
      .pinta('Flor de costado', V.amarillo, [...ATRAS, CAMPANA].map((f) => llena(L(f))), { corrido, hornada: true }).pinta('Flor de costado, sombra', V.ocre, [llena(L([[-3.4, 1.1], [0, 1.6], [3.6, 3.4], [6.6, 5.6, 1], [3.4, 4.6], [0, 2.4]])), brocha(L([[1.6, -0.6], [4.4, -1.4], [6.8, -2]]), 0.7, 0.2)])
      .pinta('Botón y tubo', V.verde, [llena(BOTON), llena([[5, 5.4, 1], [5.6, 2.4], [8.6, 0.2], [11.6, -1], [12, 0.6], [9.4, 2.2], [7.6, 5, 1]])]).pinta('Botón, luz', V.amarillo, [llena([[11, -6.2], [12.4, -8.8, 1], [12.2, -5.4], [10.6, -2.4]])])
      .pinta('Contorno de costado', V.manganeso, [...ATRAS.map((f) => perfil(L(f), 0.44)), perfil(L(CAMPANA), 0.5), perfil(BOTON, 0.44), ...[[[-2, -0.4], [2, -1], [6.8, -2.8]], [[-2, 0.3], [2, 0.6], [7.2, 1.2]]].map((f) => brocha(L(f as unknown as Nodo[]), 0.34, 0.3))])
      .pinta('Reserva', V.blanco, [...pet.map((t) => perfil(t, 1.5)), perfil(CORONA, 1.4, 1)])
      .pinta('Tépalos', V.amarillo, pet.map((t) => llena(t)), { corrido, hornada: true }).pinta('Tépalos, luz', LUZ, pet.map((_, i) => brocha([rayo(i, 9, -4), rayo(i, 11.6, -3), rayo(i, 15, -1)].map(([x, y]): Nodo => [x, y]), 1.3, 0.2))).pinta('Tépalos, nervio', V.ocre, pet.map((_, i) => brocha([rayo(i, 9, 2), rayo(i, 11.6, 2), rayo(i, 15.6, 1)].map(([x, y]): Nodo => [x, y]), 0.55, 0.2)))
      .pinta('Contorno de tépalos', V.manganeso, pet.map((t) => perfil(t, 0.52)))
      .pinta('Corona', V.amarillo, [llena(CORONA, 1)], { hornada: true }).pinta('Corona, luz', LUZ, [0, 1, 2, 3, 4, 5].map((i) => brocha([labio(i, 0.5, 14), labio(i, 0.72, 15), labio(i, 0.93, 12)].map(([x, y]): Nodo => [x, y]), 1.7, 0.3)))
      .pinta('Corona, pliegues', V.ocre, [0, 1, 2, 3, 4, 5].map((i) => brocha([labio(i, 0.34, 30), labio(i, 0.6, 32), labio(i, 0.9, 30)].map(([x, y]): Nodo => [x, y]), 0.6, 0.2)))
      .pinta('Estrella verde', V.verde, [...[0, 1, 2, 3, 4, 5].map((i) => brocha([labio(i, 0.02), labio(i, 0.4), labio(i, 0.78)].map(([x, y]): Nodo => [x, y]), 1.45, 0.25)), bola(CX, CY, 1.3)])
      .pinta('Contorno de corona', V.manganeso, [perfil(CORONA, 0.46, 1)])
      .pinta('Estambres', V.blanco, [0, 1, 2, 3, 4, 5].map((i) => brocha([labio(i, 0.1, 30), labio(i, 0.4, 20), labio(i, 0.58, 34)].map(([x, y]): Nodo => [x, y]), 0.5, 0.8))).pinta('Anteras', V.manganeso, [0, 1, 2, 3, 4, 5].map((i) => { const [x, y] = labio(i, 0.58, 35); return bola(x, y, 1.1, 0.5, 8, ((i * 60 + 10) * Math.PI) / 180); }))
      .pinta('Lima', V.cobalto, letras('LIMA', [[-12, 20], [-4, 20], [4, 20], [12, 20]], 5));
    return { bg: bg({ a: V.junta }), layers: [...p.capas, ...pie('Flor de amancaes', V.cobalto, { esquina: 'arriba-derecha', corre: 2.1, letra: { font: 'Fraunces Variable', weight: 700 } })] };
  } } satisfies Template;
