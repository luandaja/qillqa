// POC pixel art: Qhapaq Ch'unchu. Corona de plumas paradas (con su cañón), máscara de malla con ojos azules y lunar, cintas,
// unku con su franja tejida, chonta labrada y la mano que la empuña.
import type { Template } from '../../../botones/templates/kit';
import { grilla, pixeles, piezaPixel, PX } from './_pixel';

const g = grilla(68, 72);
// las cintas que cuelgan del tocado, por detrás, abriéndose hacia abajo
for (let y = 22; y <= 52; y++) { const o = Math.floor((y - 22) / 8); for (const [x, c] of [[16, 'R'], [14, 'Y'], [12, 'G']] as const) g.par(x - o, y, c).par(x + 1 - o, y, c); }
// la cabellera, con mechones
g.rect(18, 22, 49, 55, 'k');
for (const x of [19, 49]) for (const y of [22, 55]) g.set(x === 19 ? 18 : 49, y, null);
for (let y = 26; y <= 54; y++) if (y % 4) { g.par(20, y, 'j'); g.par(23, y + 1, 'j'); }
// las plumas: seis por lado, de cuatro píxeles (borde, color, cañón, color), más altas al medio y abiertas hacia afuera
const COL = ['R', 'Y', 'B', 'R', 'Y', 'B'], OSC: Record<string, string> = { R: 'Q', Y: 'U', B: 'N' };
for (let k = 0; k < 6; k++) {
  const d = 5 - k, top = 1 + Math.round(d * 1.9), c = COL[d];
  for (let y = top; y <= 19; y++) {
    const off = -Math.round(((19 - y) * (d + 0.6)) / 13), x = 10 + 4 * k + off;
    if (y === top) { g.par(x + 1, y, c).par(x + 2, y, c); continue; }
    g.par(x, y, OSC[c]).par(x + 1, y, c).par(x + 2, y, y > top + 2 ? 'w' : c).par(x + 3, y, c);
  }
}
// la vincha: galón de oro arriba y abajo, espejos con su brillo y una fila de chaquira
g.rect(16, 18, 51, 22, 'v');
for (let x = 16; x <= 51; x++) { g.set(x, 18, 'o'); g.set(x, 21, 'o'); }
for (const x of [21, 33, 45]) g.rect(x, 19, x + 1, 20, 'c').set(x, 19, 'w');
for (let x = 17; x <= 50; x += 2) g.set(x, 22, 'w');
// la máscara: ribete de plata con remaches, la cara pintada, la trama fina de alambre y el brillo del metal
g.elipse(33.5, 38, 13.4, 15.6, 's');
g.elipse(33.5, 38, 11.6, 13.8, 'm');
g.elipse(33.5, 38, 11.6, 13.8, 'n', (x, y) => (x + y) % 4 === 0 || (x - y + 100) % 4 === 0);
g.elipse(27.5, 29.5, 3.4, 1.6, 'z', (x, y) => (x + y) % 4 !== 0 && (x - y + 100) % 4 !== 0);
for (const [x, y] of [[23, 27], [21, 36], [22, 45], [27, 51]] as const) g.par(x, y, 'w');
g.set(33, 53, 'w');
// cejas en arco, párpado rojo, ojos de iris azul con su brillo
g.dibujo(23, 27, ['.ddddd', 'd.....'], true);
g.dibujo(24, 31, ['.rrrrr', 'reiiee', '.eiie.', '..pp..'], true);
g.par(26, 32, 'w');
// nariz larga y recta, con su sombra; boca chica; el lunar
for (let y = 32; y <= 41; y++) { g.set(33, y, 'm').set(34, y, 'm').set(35, y, 'p'); }
g.dibujo(32, 42, ['ppppp']);
g.dibujo(31, 46, ['.rrrr.', '..QQ..']);
g.rect(41, 41, 42, 42, 'd');
// el pecho: unku que se abre en los hombros, con su lado en sombra, galón y lentejuelas en el borde
for (let y = 53; y <= 71; y++) {
  const hw = Math.round(15 + (y - 53) * 2.2), x0 = Math.ceil(33.5 - hw), x1 = Math.floor(33.5 + hw);
  for (let x = x0; x <= x1; x++) g.set(x, y, x > x1 - 4 ? 'u' : x < x0 + 3 ? 'u' : 't');
  g.set(x0, y, 'o').set(x0 + 1, y, 'o').set(x1, y, 'o').set(x1 - 1, y, 'o');
  if (y % 3 === 0) g.set(x0 + 3, y, 'w').set(x1 - 3, y, 'w');
}
// el cuello de oro y la chaquira
g.elipse(33.5, 52, 11.5, 3.2, 'o');
for (let x = 23; x <= 44; x++) g.set(x, 54, 'O');
for (let x = 23; x <= 44; x += 2) g.set(x, 55, 'w');
// la franja tejida: rombos escalonados amarillos con el centro rojo
g.rect(14, 60, 53, 66, 'K');
for (let x = 14; x <= 53; x++) { g.set(x, 60, 'w'); g.set(x, 66, 'w'); }
for (let x = 18; x <= 50; x += 6) g.dibujo(x - 2, 61, ['..y..', '.yry.', 'yrRry', '.yry.', '..y..']);
// la chonta labrada con su penacho, y la mano que la empuña
for (let y = 4; y <= 71; y++) g.set(60, y, 'b').set(61, y, y % 4 === 0 ? 'B' : 'b');
g.dibujo(59, 0, ['.bb.', '.bb.', 'bbbb', 'bbbb']);
g.dibujo(56, 10, ['R.......R', 'QR.....RQ', '.QR.Y.RQ.', '..QRYRQ..', '..QRYRQ..', '...QYQ...', '....Q....']);
g.dibujo(57, 43, ['..hhhh..', '.hhhhhh.', 'phhhhhhh', 'pphhhhhh', 'phhhhhhh', 'pphhhhhh', '.phhhhh.', '..hhhh..']);

const make = () => piezaPixel({
  fondo: '#3d1a4f', tramado: '#4a2460', nombre: 'QHAPAQ CH’UNCHU', que: 'Guardianes de la Virgen',
  figura: (l) => pixeles(l, g, [
    ['R', 'Rojo', '#cf2a2f'], ['Q', 'Rojo oscuro', '#8f1d22'], ['Y', 'Amarillo', '#f5c431'], ['U', 'Amarillo oscuro', '#c98a1a'], ['B', 'Azul', '#2f5bb5'], ['N', 'Azul oscuro', '#1c3064'], ['G', 'Verde', '#1f7a4c'],
    ['k', 'Cabellera', '#151214'], ['j', 'Cabellera, brillo', '#3a3440'], ['v', 'Vincha', '#7a1f35'], ['o', 'Oro', '#e9b949'], ['O', 'Oro oscuro', '#a8731c'], ['c', 'Espejos', '#9fd3e6'], ['w', 'Blanco', '#f7f1e3'],
    ['s', 'Ribete', '#9aa3ae'], ['m', 'Máscara', '#f3d9c8'], ['z', 'Máscara, brillo', '#fff1e8'], ['n', 'Malla', '#d9b8a6'], ['p', 'Sombra', '#c99a84'], ['e', 'Ojos', '#ffffff'], ['i', 'Iris', '#3c86d1'], ['r', 'Rojo vivo', '#e0393e'], ['d', 'Rasgos', '#2a1715'],
    ['t', 'Unku', '#c42b2f'], ['u', 'Unku, sombra', '#8f1d22'], ['K', 'Franja', '#1d1a1c'], ['y', 'Rombos', '#f5c431'], ['b', 'Chonta', '#3d2a1d'], ['L', 'Chonta, labrado', '#6b4a32'], ['h', 'Mano', '#f0c2a4'],
  ], -34 * PX, -26.4),
});
export default { order: 1, id: 'poc-pixel-chuncho', name: 'POC pixel: Qhapaq Ch’unchu', style: 'POC', occasion: 'Virgen del Carmen', fits: ['square'], make } as Template;
