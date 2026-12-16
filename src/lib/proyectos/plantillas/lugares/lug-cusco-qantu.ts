// Cusco, flora: el qantu (Cantua buxifolia), con sus campanas colgando de la rama, cáliz pardo, tubo anaranjado y borde rosado.
import { bg } from '../../../botones/templates/kit';
import { conUnion, LANA, M, telar, type Hilo } from './_telar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const tela = () => {
  const t = telar('a', 0, -8);
  // rama y hojitas
  t.linea([[0, 22], [8, 22], [13, 19], [24, 19], [29, 21], [41, 21]], 2, 'g', true); t.linea([[0, 23], [8, 23], [13, 20], [24, 20], [29, 22], [41, 22]], 1, 'v', true);
  const HOJA = ['gg...', 'gvg..', '.gvg.', '..ggg'], ALREVES = HOJA.map((f) => [...f].reverse().join(''));
  t.figura(24, 16, HOJA, true); t.figura(73, 24, HOJA); t.figura(66, 15, ALREVES); t.figura(74, 18, ALREVES);
  /** Una campana colgada en `cx`; `h` = largo del tubo. Se dibuja media y se repite. */
  const flor = (cx: number, y: number, h: number, espejo = true) => {
    const put = (dx: number, j: number, c: Hilo) => { for (const x of [cx + dx, cx - 1 - dx]) { t.p(x, j, c); if (espejo) t.p(2 * M - 1 - x, j, c); } };
    const caliz = 9, w = (k: number) => (k < caliz ? Math.min(3, 1 + Math.floor(k / 2)) : 3 + Math.floor(((k - caliz) / h) * 2));
    for (let k = -2; k < 0; k++) put(0, y + k, 's');
    for (let k = 0; k < caliz + h; k++) for (let d = 0; d <= w(k); d++) put(d, y + k, d === w(k) ? 'c' : k < caliz ? (k === caliz - 1 ? (d % 2 ? 's' : 'n') : d === 1 ? 'v' : 's') : d === 0 ? 'y' : d === w(k) - 1 ? 'r' : 'n');
    const b = y + caliz + h; // el borde: los lóbulos se abren y se enroscan hacia arriba
    const L: readonly string[] = ['nnnrfc..cc', 'nnrffffcfc', 'rrfffcfffc', 'fffrffcfc.', 'ffrcffffc.', 'frc.cffc..', 'fc...cc...'];
    L.forEach((f, j) => [...f].forEach((c, d) => c !== '.' && put(d, b + j - 1, c as Hilo)));
    for (let k = 5; k < 13; k++) put(0, b + k, 'y'); for (let k = 5; k < 10; k++) put(2, b + k, k === 9 ? 'c' : 'y'); put(0, b + 12, 'c'); put(0, b + 13, 'c');
  };
  flor(19, 24, 10); flor(M, 23, 18, false);
  // capullos y botones entre las campanas
  t.figura(27, 23, ['..g..', '..g..', '.csc.', 'csvsc', 'csvsc', 'csvsc', 'csvsc', '.cnc.', '.cnc.', '..c..'], true);
  for (const x of [30, 53]) t.rombo(x, 62, ['c', 'n', 'r', 'k']); for (const x of [13, 70]) t.rombo(x, 63, ['g', 'v', 'y']);
  t.punteado('k');
  return t.capas();
};
export default enRedondo({ order: 5, id: 'lug-cusco-qantu', name: 'Cusco, el qantu', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.a }), layers: conUnion(tela(), pie('Flor de qantu', LANA.c, { cantonera: LANA.s, filo: LANA.y, entra: 2.6 })) }) });
