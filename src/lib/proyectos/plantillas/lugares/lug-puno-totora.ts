// Puno, flora: la totora del Titicaca. El tallo es raso que se afina hasta la punta; la flor, espiguillas de hebras canela que se abren en borla.
// Bajo el agua se ve lo que se come: el «chullu», la base blanca del tallo, y el rizoma que la amarra al fondo.
import { bg } from '../../../botones/templates/kit';
import { azar, contorno, type Pt } from './_dibujo';
import { HILO as H, TELA, achica, hebras, huso, lentejuelas, onda, raso, union, type Tira } from './_bordado';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const AGUA = 7, K = 0.84, DY = -1.6;
/** Dos matas: los tallos salen juntos del rizoma y se abren. */
const tallo = (x: number, px: number, py: number, w: number, viento = 0): Tira => ({ eje: [[x, AGUA + 0.6], [x + (px - x) * 0.3 - viento, AGUA + (py - AGUA) * 0.38], [x + (px - x) * 0.64 - viento, AGUA + (py - AGUA) * 0.72], [px, py]], w: (t) => w * (1 - 0.74 * t) });
const ATRAS = [tallo(-15.6, -21.6, -5, 1.7, -0.6), tallo(-8.6, -4, -21.6, 1.8), tallo(-5.2, -0.6, -8, 1.7, 0.6), tallo(4.6, 3.6, -8.4, 1.7), tallo(10.4, 12.6, -20.6, 1.8, 0.6), tallo(16, 21.8, -2, 1.7, 0.8)], DELANTE = [tallo(-12, -13.6, -19, 2.3), tallo(7.6, 5, -21.8, 2.4, -0.4), tallo(13, 17.4, -14.6, 2.3, 0.6)];
const chullu = [[-15.6, -14.6], [-12, -11.6], [-8.6, -8.8], [-5.2, -6], [4.6, 5.4], [7.6, 8.2], [10.4, 10.8], [13, 13.2], [16, 15.6]].map(([x, z], i): Tira => ({ eje: [[x, AGUA], [(x + z) / 2, AGUA + 3], [z, 13]], w: i % 2 ? 2 : 1.6 }));
/** La flor: rayos desiguales que cuelgan de un mismo punto bajo la punta del tallo, con un manojo apretado de espiguillas. */
const flor = (x: number, y: number, lado: number, s = 1): { rayos: Pt[][]; espigas: Pt[][]; puntas: Pt[][] } => { const r = azar(Math.round(x * 10 + 900)), rayos: Pt[][] = [], espigas: Pt[][] = [], puntas: Pt[][] = [];
  for (const [u, v] of [[-5.2, -2.4], [-4, 3], [0.2, 4.6], [4.4, 2.8], [5.6, -2.6], [0.2, 0]]) { const a = x + u * lado * s, b = y + v * s, g = Math.atan2(v + 0.6, u * lado || 0.1);
    rayos.push(contorno([[x, y], [x + u * lado * s * 0.6, y + v * s * 0.6 - Math.abs(u) * 0.22], [a, b]], true, 3));
    // borla: hebras que nacen juntas y se abren, unas canela y otras claras
    for (let i = 0; i < 9; i++) { const q = g + (i - 4) * 0.33 + r(-0.07, 0.07), z = r(1.8, 2.7) * (1 - Math.abs(i - 4) * 0.07), l: Pt[] = [[a - Math.cos(g) * 0.5, b - Math.sin(g) * 0.5], [a + Math.cos(q) * z, b + Math.sin(q) * z]]; (i % 3 === 1 ? puntas : espigas).push(l); } }
  return { rayos, espigas, puntas }; };
const FLOR = [flor(-13.2, -13, 1), flor(4.4, -15.4, -1), flor(16.2, -6, 1, 0.8)];

export default enRedondo({ order: 15, id: 'lug-puno-totora', name: 'Puno, la totora', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'],
  make: () => ({ bg: bg({ a: TELA.morado }), layers: [
    ...achica([
      ...raso('Tallos de atrás', ATRAS, ['#083d24', '#16763f', '#4fbf78'], 3, 0.66), ...raso('Tallos', DELANTE, ['#3c5210', '#7fb52e', '#e2f58a'], 4, 0.56),
      ...raso('Chullu', chullu, ['#8d8a6a', H.perla, '#ffffff'], 5, 0.6),
      ...raso('Rizoma', [{ eje: [[-20, 13.6], [-8, 14.2], [6, 13.4], [20, 14]], w: huso(2.4, 0.1, 0.1) }], ['#7a2a08', H.naranja, '#ffcf9a'], 8, 0.6),
    ], K, 0, DY),
    ...hebras('Agua', H.azul, 0.6, [1.4, 3.2, 5, 6.8].map((y, i) => onda(K * AGUA + DY + y, i))), ...hebras('Filo del agua', H.turquesa, 0.8, [onda(K * AGUA + DY, 2)]),
    ...achica([
      ...hebras('Rayos', H.lima, 0.6, FLOR.flatMap((f) => f.rayos)),
      ...hebras('Espiguillas, sombra', '#4a1c08', 0.95, FLOR.flatMap((f) => [...f.espigas, ...f.puntas])), ...hebras('Espiguillas', '#d9823a', 0.5, FLOR.flatMap((f) => f.espigas)), ...hebras('Espiguillas claras', '#ffd79a', 0.45, FLOR.flatMap((f) => f.puntas)),
      ...lentejuelas('Lentejuelas sueltas', [[-1.2, -3.4], [20.8, 2.4]], 1.15, H.plata, TELA.morado),
    ], K, 0, DY),
    ...union(),
    ...pie('Totora', H.luz, { esquina: 'arriba-derecha' }),
  ] }) });
