import { pon, text, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { ACORDE, CUERDAS, TRASTES, clavijero, corta, en, mano } from '../_taller/_todos-mano';
// el mástil cruza del hombro a la cintura; la mano está puesta en do mayor. Donde pasa el hueso, la cuerda se corta
const W = '#f8f8f6', O = '#ea7b2e', X = -14, Y = -45, K = 0.95, G = -38, q = en(X, Y, K, G), m = mano(ACORDE, { x: X, y: Y, k: K, g: G, aire: 2 });
export default { order: 21, id: 'temp-hc-polo-huesos-2', name: 'Criollo hasta los huesos (guitarra)', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla', product: 'polo', zone: 'frente', base: '#24272b',
  make: () => ({ layers: justas([
    pon('Cuerdas', O, corta(CUERDAS.map((y): [Pt, Pt, number] => [q(-121, y), q(60, y), 2]), m.bordes, 2.2)),
    pon('Mástil y trastes', O, corta([...TRASTES.slice(1, 9).map((x): [Pt, Pt, number] => [q(x, -26.6), q(x, 26.6), 2.6]), ...[-28, 28].map((y): [Pt, Pt, number] => [q(-122.3, y), q(62, y), 4.4])], m.bordes, 2.2)),
    pon('Cejuela', O, corta([[q(61.4, -30), q(61.4, 30), 4]], m.bordes, 2.2)), pon('Clavijero', O, clavijero(q), { holes: true }),
    pon('Mano de hueso', W, m.d),
    text('criollo', { name: 'Frase 1', font: 'Anton', size: 54, color: O, x: -54, y: 90, maxW: 132 }), text('hasta los huesos', { name: 'Frase 2', font: 'Anton', size: 22.6, color: W, x: -54, y: 131, maxW: 130 }),
  ]) }) };
