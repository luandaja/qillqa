// POC papel recortado: Qhapaq Ch'unchu.
import type { Template } from '../../../botones/templates/kit';
import { hoja, n, type Pt } from '../lugares/_dibujo';
import { pincelada } from '../lugares/_retablo';
import { lente, ovalo, piezaPapel, punto, recorte, rombo } from './_papel';

const ROJO = '#d33a35', AMARILLO = '#f2bf3a', AZUL = '#2f5fb8';
const make = () => piezaPapel({
  fondo: '#3a1848', cerros: ['#4c2360', '#5c2c72'], disco: '#f0d9a8', nombre: 'Qhapaq Ch’unchu', que: 'GUARDIANES DE LA VIRGEN',
  calados: ['Plumas rojas', 'Plumas amarillas', 'Plumas azules', 'Máscara', 'Franja', 'Mano'], planos: ['Espejos', 'Rasgos', 'Iris', 'Boca y párpados'],
  cinta: ['#1d1420', '#0f0a12'], letra: '#f2bf3a', flor: [AMARILLO, ROJO],
  figura: (l) => {
    // las cintas que cuelgan del tocado
    for (const [i, c] of [[0, ROJO], [1, AMARILLO]] as const) l.pinta(`Cintas ${i ? 'amarillas' : 'rojas'}`, c, ...[-1, 1].map((s) => pincelada([[s * (6.6 + i), -10.5, 1], [s * (8.2 + i * 1.2), -2, 1], [s * (8.6 + i * 1.6), 6, 1]])));
    // la cabellera
    l.pinta('Cabellera', '#16111a', recorte([[-6.6, -11.4], [6.6, -11.4], [8.2, -4], [8.8, 5.4], [6, 6.4], [-6, 6.4], [-8.8, 5.4], [-8.2, -4]], 0.12, 11));
    // la corona de plumas: cada pluma con su cañón calado al medio
    const COL = [ROJO, AMARILLO, AZUL], NOM = ['Plumas rojas', 'Plumas amarillas', 'Plumas azules'];
    for (let i = 0; i < 15; i++) {
      const t = (i / 14) * 2 - 1, x = t * 6.8, y = -11.6 - (1 - t * t) * 1.3, a = -Math.PI / 2 + t * 0.42, L = 12.6 - Math.abs(t) * 2.6;
      const b: Pt = [x + Math.cos(a) * L, y + Math.sin(a) * L], c: Pt = [x + Math.cos(a) * L * 0.25, y + Math.sin(a) * L * 0.25], m: Pt = [x + Math.cos(a) * L * 0.9, y + Math.sin(a) * L * 0.9];
      const k = Math.round(Math.abs(t) * 7) % 3;
      l.pinta(NOM[k], COL[k], hoja([x, y], b, 2.1, 0, 0.62) + hoja(c, m, 0.32, 0, 0.5));
    }
    // la vincha y sus espejos
    l.pinta('Vincha', '#7a1f35', recorte([[-7.4, -10.6], [-7, -12.8], [0, -14.6], [7, -12.8], [7.4, -10.6], [0, -12.3]], 0.08, 12));
    l.pinta('Espejos', '#b9e2f0', ...[-4.4, 0, 4.4].map((x) => punto(x, -12.4 - (4.4 - Math.abs(x)) * 0.22, 0.62)));
    // el unku, el cuello de oro y la franja tejida, calada en rombos sobre un papel amarillo
    l.pinta('Unku', '#c42b2f', recorte([[-5.6, 4.4], [5.6, 4.4], [13, 7.2], [19.5, 12.4], [23, 30], [-23, 30], [-19.5, 12.4], [-13, 7.2]], 0.12, 13));
    l.pinta('Cuello', '#e9b949', recorte([[-7.4, 4.2], [7.4, 4.2], [9.4, 6.2], [0, 8.6], [-9.4, 6.2]], 0.08, 14));
    const banda = (y: number): Pt[] => [[-13, y + 1.6], [-6, y + 0.4], [0, y], [6, y + 0.4], [13, y + 1.6]];
    l.pinta('Franja, fondo', AMARILLO, recorte([...banda(10), ...banda(13).reverse()], 0.06, 15));
    l.pinta('Franja', '#1d1a1c', recorte([...banda(10), ...banda(13).reverse()], 0.06, 15) + [-10, -7.5, -5, -2.5, 0, 2.5, 5, 7.5, 10].map((x) => rombo(x, 11.5 + (x * x) / 95, 0.85, 1)).join(''));
    // la máscara: el ribete de plata debajo y encima el papel claro, calado en rombos como la malla
    l.pinta('Ribete', '#9aa3ae', recorte(ovalo(0, -4.4, 6.1, 7.4, 32), 0.08, 16));
    const huecos: string[] = [];
    for (let y = -10.6; y < 1.8; y += 0.85) for (let x = -5.2 + (Math.round(y / 0.85) % 2 ? 0.42 : 0); x < 5.3; x += 0.85) if ((x / 5) ** 2 + ((y + 4.4) / 6.4) ** 2 < 0.86 && !(Math.abs(y + 5.3) < 1 && Math.abs(Math.abs(x) - 2.3) < 1.4) && !(Math.abs(y - 0.6) < 0.7 && Math.abs(x) < 1.4)) huecos.push(rombo(x, y, 0.2));
    l.pinta('Máscara', '#f6e2d2', recorte(ovalo(0, -4.4, 5.3, 6.6, 32), 0.06, 17) + huecos.join(''));
    // los rasgos, pegados encima: nariz larga en un papel apenas más oscuro, ojos azules, cejas, boca, lunar
    l.pinta('Nariz', '#e9c5b0', recorte([[-0.35, -6.4], [0.35, -6.4], [1, -1.7], [0, -1.2], [-0.9, -1.7]], 0.04, 18));
    l.pinta('Ojos', '#ffffff', lente(-2.3, -5.3, 2.4, 0.9), lente(2.3, -5.3, 2.4, 0.9));
    l.pinta('Iris', '#3c86d1', punto(-2.2, -5.3, 0.46), punto(2.2, -5.3, 0.46));
    l.pinta('Boca y párpados', '#d8343a', `M${n(-3.5)} -5.7Q-2.3 -6.75 -1.1 -5.7Q-2.3 -6.2 -3.5 -5.7Z`, `M3.5 -5.7Q2.3 -6.75 1.1 -5.7Q2.3 -6.2 3.5 -5.7Z`, lente(0, 0.6, 1.9, 0.75));
    l.pinta('Rasgos', '#2a1715', hoja([-4, -7.3], [-0.9, -7.7], 0.55, -0.4), hoja([4, -7.3], [0.9, -7.7], 0.55, 0.4), punto(2.8, -1.5, 0.38));
    // la chonta con su penacho, y la mano que la empuña, con los dedos calados
    l.pinta('Chonta', '#3d2a1d', `M15 14.5L15.95 14.6L16.75 -18.6L15.85 -18.7Z`, hoja([15.8, -18.2], [16.5, -22.6], 1.3, 0, 0.5));
    l.pinta('Penacho', ROJO, hoja([16, -16], [18.6, -11.6], 1.5, 0, 0.6), hoja([16, -16], [13.6, -11.9], 1.5, 0, 0.6), hoja([16.1, -16], [16.7, -10.8], 1.3, 0, 0.6));
    l.pinta('Mano', '#f0c2a4', recorte([[14.1, 1.9], [17.3, 1.5], [18.2, 2.9], [17.8, 5.5], [14.6, 5.8], [13.9, 4]], 0.05, 19) + [2.9, 3.8, 4.7].map((y) => `M${n(14.4)} ${n(y)}L${n(16.6)} ${n(y - 0.12)}L${n(16.6)} ${n(y + 0.06)}L${n(14.4)} ${n(y + 0.16)}Z`).join(''));
  },
});
export default { order: 3, id: 'poc-papel-chuncho', name: 'POC papel: Qhapaq Ch’unchu', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
