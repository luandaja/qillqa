// POC papel recortado: Qhapaq Qolla. El waq'ollo va calado de verdad: por los ojos y la boca se ve el papel negro de abajo.
import type { Template } from '../../../botones/templates/kit';
import { n, type Pt } from '../lugares/_dibujo';
import { pincelada } from '../lugares/_retablo';
import { lente, ovalo, piezaPapel, punto, recorte, rombo } from './_papel';

const ROJO = '#c8302f', AMARILLO = '#f2bf3a', VERDE = '#23885a', LANA = '#f6f0e4', GRANATE = '#8a1c30';
const make = () => piezaPapel({
  fondo: '#10362a', cerros: ['#174535', '#1e5440'], disco: '#e9d3a2', nombre: 'Qhapaq Qolla', que: 'ARRIEROS DEL QOLLAO',
  calados: ['Waq’ollo', 'Ojales', 'Lliclla', 'Vicuña', 'Mano'], planos: ['Borlas rojas', 'Borlas amarillas', 'Greca', 'Lentejuelas'],
  cinta: ['#1a1214', '#0c0809'], letra: AMARILLO, flor: [AMARILLO, ROJO],
  figura: (l) => {
    // el qepi a la espalda, con sus listas, y la vicuña echada encima (el ojo calado)
    l.pinta('Qepi', '#7e2a3a', recorte([[7.4, -2], [10, -6.2], [14.6, -7], [17.6, -3.6], [17.4, 3.2], [12.8, 5.4], [8.4, 4]], 0.12, 21));
    l.pinta('Qepi, listas', AMARILLO, ...[-3.4, 0.4].map((y) => recorte([[8.4, y], [12.4, y - 1.6], [17.4, y - 0.4], [17.4, y + 0.6], [12.4, y - 0.6], [8.5, y + 1]], 0.04, y)));
    l.pinta('Vicuña', '#b77a3f', recorte([[9.4, -5.6], [11.2, -7.4], [14, -7.6], [15.6, -7.1], [16.2, -8.8], [16.8, -10.2], [17.2, -12], [17.8, -10.4], [19.4, -9.8], [19.1, -9.2], [18, -9], [17.5, -7.4], [17, -5.6], [15.2, -5], [12, -5], [10.2, -4.6]], 0.06, 22) + rombo(18, -9.7, 0.22));
    l.pinta('Vicuña, panza', '#f1e6d2', recorte([[10.6, -5], [14.6, -5.3], [16.6, -5.8], [17.2, -7.6], [17.6, -8.9], [18.3, -9.1], [17.7, -7.2], [17.1, -5.3], [15, -4.7], [11.4, -4.5]], 0.04, 23));
    // el chicote: la trenza de cuero que sube ondeando, y su mango
    l.pinta('Chicote', '#4a2b1a', pincelada([[-17, 3, 0.9], [-18.2, -1.5, 0.8], [-16.6, -6.2, 0.65], [-17.6, -10.4, 0.45], [-16.6, -13.4, 0.15]]), `M-15.3 13L-14.3 13.2L-16.4 2.6L-17.4 2.8Z`);
    // la ropa negra, la lliclla calada en rombos (se ve la ropa por los huecos) y su lista amarilla
    l.pinta('Ropa', '#1d1719', recorte([[-6, 4.6], [6, 4.6], [14, 7.2], [20, 12], [23, 30], [-23, 30], [-20, 12], [-14, 7.2]], 0.1, 24));
    const pallay = [-12, -9, -6, -3, 0, 3, 6, 9, 12].map((x) => rombo(x, 8.1 + (x * x) / 80, 0.6, 0.75)).join('');
    l.pinta('Lliclla', GRANATE, recorte([[-15, 5.6], [0, 3.4], [15, 5.6], [19, 11.6], [0, 9.6], [-19, 11.6]], 0.1, 25) + pallay);
    l.pinta('Lliclla, lista', AMARILLO, recorte([[-17.2, 9.6], [0, 6.6], [17.2, 9.6], [17.6, 10.4], [0, 7.4], [-17.6, 10.4]], 0.04, 26));
    l.pinta('Lliclla, lista verde', VERDE, recorte([[-18.2, 10.9], [0, 8.4], [18.2, 10.9], [18.6, 11.6], [0, 9.2], [-18.6, 11.6]], 0.04, 27));
    // la chalina al cuello y su punta, con dos listas rojas
    l.pinta('Chalina', LANA, recorte([[-5.6, 3.4], [0, 4.8], [5.6, 3.4], [6, 5.2], [0, 6.8], [-5.6, 5.2]], 0.06, 28), recorte([[-2.4, 5.6], [-4.6, 5], [-5.8, 14], [-3, 14.4]], 0.06, 29));
    // el waq'ollo: papel negro detrás, y encima la lana, calada en los ojos y la boca
    const CARA: Pt[] = [[0, -12.8], [3.6, -12], [5.8, -9.4], [6.5, -4.6], [6, 0], [4.4, 3.4], [2, 5], [0, 5.3], [-2, 5], [-4.4, 3.4], [-6, 0], [-6.5, -4.6], [-5.8, -9.4], [-3.6, -12]];
    l.pinta('Waq’ollo, fondo', '#120e10', recorte(CARA.map(([x, y]) => [x * 0.96, y * 0.96]), 0.04, 30));
    l.pinta('Waq’ollo', LANA, recorte(CARA, 0.08, 31) + lente(-2.5, -6.3, 2.6, 1.2) + lente(2.5, -6.3, 2.6, 1.2) + lente(0, 2.5, 3.8, 0.55));
    // el bordado rojo: ojales alrededor de los ojos y la boca, la cruz del caporal y los rombos de las mejillas
    const ojal = (x: number, y: number, w: number, h: number) => lente(x, y, w + 1.1, h + 1.1) + lente(x, y, w, h);
    l.pinta('Ojales', ROJO, ojal(-2.5, -6.3, 2.6, 1.2) + ojal(2.5, -6.3, 2.6, 1.2) + ojal(0, 2.5, 3.8, 0.55),
      'M-0.45 -11.6h0.9v1.3h1.3v0.9h-1.3v1.5h-0.9v-1.5h-1.3v-0.9h1.3Z', ...[-1, 1].flatMap((s) => [-3.6, -1.8, 0].map((y) => rombo(s * 4.6, y, 0.55, 0.7))));
    l.raya('Greca', '#1d1719', 0.3, 'M-4.8 -8.6' + Array.from({ length: 8 }, (_, i) => `l0.5 ${i % 2 ? 0.45 : -0.45}`).join(''), 'M0.8 -8.6' + Array.from({ length: 8 }, (_, i) => `l0.5 ${i % 2 ? 0.45 : -0.45}`).join(''));
    // la nariz larga, un papel aparte pegado encima
    l.pinta('Nariz', LANA, recorte([[-0.6, -8.2], [0.6, -8.2], [1, -2.6], [1.5, 0.8], [0.1, 1.5], [-1.3, 0.9], [-0.9, -2.6]], 0.05, 32));
    // la montera: copa y ala, su galón, lentejuelas, y el aqarapi con sus borlitas
    l.pinta('Montera', GRANATE, recorte([[-5.8, -14], [-5.2, -18.6], [0, -20.2], [5.2, -18.6], [5.8, -14]], 0.08, 33), recorte([[-12.6, -12.6], [-6, -15], [0, -15.4], [6, -15], [12.6, -12.6], [12.2, -11.2], [0, -13.3], [-12.2, -11.2]], 0.08, 34));
    l.pinta('Montera, galón', '#e9b949', recorte([[-5.6, -15.6], [0, -16.6], [5.6, -15.6], [5.6, -14.8], [0, -15.8], [-5.6, -14.8]], 0.04, 35), recorte([[-12.4, -12.1], [0, -14.2], [12.4, -12.1], [12.3, -11.4], [0, -13.5], [-12.3, -11.4]], 0.04, 36));
    l.pinta('Lentejuelas', '#f4f1ea', ...[-3.6, -1.2, 1.2, 3.6].map((x) => punto(x, -18.2 + Math.abs(x) * 0.1, 0.45)));
    const ala = (x: number) => -11.5 - Math.cos((x / 12.4) * 1.5) * 1.9;
    const flecos = Array.from({ length: 23 }, (_, i) => -11 + i);
    l.pinta('Aqarapi', LANA, ...flecos.map((x, i) => `M${n(x - 0.16)} ${n(ala(x))}h0.32v${n(2 + (i % 2) * 0.8)}h-0.32Z`));
    l.pinta('Borlas rojas', ROJO, ...flecos.filter((_, i) => i % 2 === 0).map((x) => punto(x, ala(x) + 2.3, 0.45)));
    l.pinta('Borlas amarillas', AMARILLO, ...flecos.filter((_, i) => i % 2).map((x) => punto(x, ala(x) + 3.1, 0.45)));
    // la mano que empuña el chicote, con los dedos calados
    l.pinta('Mano', '#f0c2a4', recorte([[-18.2, 4.4], [-15, 4], [-14.2, 5.6], [-14.6, 8], [-17.6, 8.2], [-18.4, 6.4]], 0.05, 37) + [5.4, 6.3, 7.2].map((y) => `M-17.9 ${n(y)}L-15.7 ${n(y - 0.12)}L-15.7 ${n(y + 0.06)}L-17.9 ${n(y + 0.16)}Z`).join(''));
  },
});
export default { order: 4, id: 'poc-papel-qolla', name: 'POC papel: Qhapaq Qolla', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
