import { pon, text, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { ACORDE, TRASTES, corta, en, mano } from '../_taller/_todos-mano';
// la mano sale del borde de abajo y agarra el mástil que cruza la luna; arriba, la frase en dos renglones que se leen desde el auto de atrás
const W = '#f8f8f6', K = 0.5, X = -4, Y = 7, G = 0, q = en(X, Y, K, G), m = mano(ACORDE, { x: X, y: Y, k: K, g: G, aire: 2.2, sin: [19, 20] });
export default { order: 27, id: 'temp-hc-auto-jaranero-2', name: 'Jaranero a bordo (mano de hueso)', style: 'Gráfico', occasion: 'Halloween y Canción Criolla', product: 'auto', zone: 'esquina', base: '#25282d',
  make: () => ({ layers: justas([
    pon('Mástil', W, corta([...TRASTES.slice(1, 8).map((x): [Pt, Pt, number] => [q(x, -27), q(x, 27), 2.6]), ...[-28, 28].map((y): [Pt, Pt, number] => [[-75, q(0, y)[1]], [75, q(0, y)[1]], 3.6]), [q(62, -27), q(62, 27), 4]], m.bordes, 2.6, () => false, 6)),
    pon('Cuerdas', W, corta([-10, 10].map((y): [Pt, Pt, number] => [[-75, q(0, y)[1]], [75, q(0, y)[1]], 2.5]), m.bordes, 2.6, () => false, 6)),
    pon('Dedos', W, m.d.slice(0, 15)), pon('Muñeca', W, m.d.slice(15)),
    text('jaranero', { name: 'Frase 1', font: 'Anton', size: 29.4, color: W, y: -55, maxW: 144 }), text('a bordo', { name: 'Frase 2', font: 'Anton', size: 29.4, color: W, y: -25.5, maxW: 144 }),
  ]) }) };
