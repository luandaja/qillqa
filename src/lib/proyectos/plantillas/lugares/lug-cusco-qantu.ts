// Cusco, flora: el qantu (Cantua buxifolia), con sus campanas colgando de la rama, cáliz pardo, tubo anaranjado y borde rosado.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, M, telar, type Hilo, conPie } from './_telar';
import { pie } from './_pie';

const tela = () => {
  const t = telar('k');
  t.franja(0, 5, 'm'); t.franja(5, 1, 'y'); t.franja(6, 8, 'f'); t.inti(6, 8, 'f', 'm', 'c', 14); t.franja(14, 1, 'y'); t.franja(15, 1, 'v');
  t.franja(16, 52, 'c'); t.zigzag(64, 3, 'y');
  // rama y hojitas
  t.linea([[0, 22], [8, 22], [13, 19], [24, 19], [29, 21], [41, 21]], 2, 's', true);
  const hoja = (x: number, y: number, s: number) => t.figura(x, y, s > 0 ? ['...vv', '..vgv', '.vgv.', 'vvv..'] : ['vv...', 'vgv..', '.vgv.', '..vvv'], true);
  hoja(3, 18, 1); hoja(17, 16, -1); hoja(33, 17, 1); hoja(9, 24, -1); hoja(1, 25, 1); hoja(27, 24, -1);
  /** Una campana colgada en `cx`; `h` = largo del tubo. Se dibuja media y se repite. */
  const flor = (cx: number, y: number, h: number, espejo = true) => {
    const put = (dx: number, j: number, c: Hilo) => { for (const x of [cx + dx, cx - 1 - dx]) { t.p(x, j, c); if (espejo) t.p(2 * M - 1 - x, j, c); } };
    const caliz = 9, w = (k: number) => (k < caliz ? Math.min(3, 1 + Math.floor(k / 2)) : 3 + Math.floor(((k - caliz) / h) * 2));
    for (let k = -2; k < 0; k++) put(0, y + k, 's');
    for (let k = 0; k < caliz + h; k++) for (let d = 0; d <= w(k); d++) put(d, y + k, d === w(k) ? 'k' : k < caliz ? (k === caliz - 1 ? (d % 2 ? 's' : 'n') : d === 1 ? 'v' : 's') : d === 0 ? 'y' : d === w(k) - 1 ? 'r' : 'n');
    const b = y + caliz + h; // el borde: los lóbulos se abren y se enroscan hacia arriba
    const L: readonly string[] = ['nnnrfk..kk', 'nnrffffkfk', 'rrfffcfffk', 'fffrffcfk.', 'ffrkffffk.', 'frk.kffk..', 'fk...kk...'];
    L.forEach((f, j) => [...f].forEach((c, d) => c !== '.' && put(d, b + j - 1, c as Hilo)));
    for (let k = 5; k < 13; k++) put(0, b + k, 'r'); for (let k = 5; k < 10; k++) put(2, b + k, k === 9 ? 'k' : 'r'); put(0, b + 12, 'k'); put(0, b + 13, 'k');
  };
  flor(17, 24, 7); flor(M, 23, 18, false);
  // capullos y botones entre las campanas
  t.figura(27, 23, ['..s..', '..s..', '.ksk.', 'ksvsk', 'ksvsk', 'ksvsk', 'ksvsk', '.knk.', '.knk.', '..k..'], true);
  const rombo = ['....r....', '...rfr...', '..rfnfr..', '.rfnynfr.', 'rfnykynfr', '.rfnynfr.', '..rfnfr..', '...rfr...', '....r....'];
  t.figura(12, 57, rombo, true); t.figura(24, 45, ['...m...', '..mfm..', '.mfyfm.', 'mfykyfm', '.mfyfm.', '..mfm..', '...m...'], true);
  t.figura(26, 58, ['...v...', '..vgv..', '.vgygv.', 'vgykygv', '.vgygv.', '..vgv..', '...v...'], true); t.figura(3, 47, ['..v..', '.vgv.', 'vgkgv', '.vgv.', '..v..'], true);
  t.franja(68, 1, 'v'); t.franja(69, 1, 'y'); t.franja(70, 10, 'm'); t.rotulo('CUSCO', 71, 'c'); t.franja(80, 1, 'y'); t.franja(81, 3, 'k');
  return t.capas();
};
export default { order: 5, id: 'lug-cusco-qantu', name: 'Cusco, el qantu', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.k }), layers: conPie(tela(), pie('Flor de qantu', LANA.c, { cantonera: LANA.m, filo: LANA.y })) }) } satisfies Template;
