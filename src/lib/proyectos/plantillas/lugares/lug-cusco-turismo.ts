// Cusco, turismo. Se lee de arriba abajo como una lliclla: los apus (urqu puntas), la Compañía de Jesús en la Plaza de Armas y,
// abajo, las murallas en zigzag de Saqsaywaman.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, M, telar, conPie } from './_telar';
import { pie } from './_pie';

const tela = () => {
  const t = telar('k');
  t.franja(0, 5, 's'); t.franja(5, 1, 'y'); t.franja(6, 1, 'v');
  t.franja(7, 9, 'r'); t.cerros(7, 9, ['c', 'f', 'k', 'n']);
  t.franja(16, 1, 'y'); t.franja(17, 1, 'k');
  // la Compañía: dos torres, portada retablo con remate curvo y cúpula detrás
  t.franja(18, 36, 'f'); t.donde(18, 54, (x, y) => (x + y * 2) % 4 === 0 && y % 2 === 0 && 'r');
  const L = (x: number) => x; // mitad izquierda; lo demás es espejo
  t.masa([[34, 26], [36, 22], [39, 20], [45, 20], [48, 22], [50, 26]], 'a'); t.caja(41, 17, 2, 3, 'c'); // cúpula y linterna
  t.masa([[38, 26], [40, 22], [41, 22], [41, 26]], 'c', true);
  for (const [x, y, w, h, c] of [[14, 33, 14, 21, 'n'], [13, 32, 16, 1, 'c'], [15, 24, 12, 8, 'n'], [14, 23, 14, 1, 'c'], [28, 34, 14, 20, 'n']] as const) t.caja(L(x), y, w, h, c);
  for (const [x, y, w, h, c] of [[56, 33, 14, 21, 'n'], [55, 32, 16, 1, 'c'], [57, 24, 12, 8, 'n'], [56, 23, 14, 1, 'c'], [42, 34, 14, 20, 'n']] as const) t.caja(x, y, w, h, c);
  t.figura(15, 16, ['.....cc.....', '.....cc.....', '....aaaa....', '...aaaaaa...', '..aacaaaaa..', '..aacaaaaa..', '.aacaaaaaaa.'], true); // cúpulas de las torres
  // campanario de un arco por cara, entre columnas; abajo, muro con ventana angosta
  t.figura(15, 25, ['cnnnkkkknnnc', 'cnnkkkkkknnc', 'cnnkkyykknnc', 'cnnkkyykknnc', 'cnnkyyyyknnc', 'cnnkkkkkknnc', 'cnncccccccnc'.replace('cccccccn', 'ccccccnn')], true);
  t.linea([[14, 38], [27, 38]], 1, 'c', true); t.figura(19, 42, ['.cc.', 'ckkc', 'ckkc', 'ckkc', 'ckkc', 'cccc'], true); t.linea([[14, 50], [27, 50]], 1, 'c', true);
  for (let y = 39; y < 54; y++) { t.p(14, y, 'y'); t.p(69, y, 'y'); t.p(27, y, 'y'); t.p(56, y, 'y'); }
  // portada: remate trilobulado, ventana, columnas y puerta
  t.masa([[31, 34], [31, 31], [33, 28], [36, 28], [37, 26], [40, 24.4], [42, 24], [42, 34]], 'c', true); t.masa([[33, 34], [33, 31], [35, 30], [37, 30], [39, 27], [42, 26], [42, 34]], 'r', true);
  t.caja(30, 34, 24, 20, 'r'); t.linea([[30, 34], [41, 34]], 1, 'c', true); t.linea([[30, 42], [41, 42]], 1, 'c', true);
  t.figura(39, 28, ['.yy', 'ykk', 'ykk', 'ykk', 'ykk'], true);
  for (const x of [31, 35]) for (let y = 35; y < 54; y++) if (y !== 42) { t.p(x, y, y % 2 ? 'c' : 'y'); t.p(x + 1, y, 'c'); t.p(83 - x, y, y % 2 ? 'c' : 'y'); t.p(82 - x, y, 'c'); }
  t.figura(38, 35, ['.aaa', 'aakk', 'akkk', 'akkk', 'akkk', 'aaaa'], true);
  t.figura(38, 43, ['..yy', '.ykk', 'ykkk', 'ykkk', 'ykvv', 'ykvv', 'ykvv', 'ykvv', 'ykvv', 'ykvv', 'ykvv'], true);
  // hanaq pacha: chaskas a los lados
  t.figura(5, 24, ['...y...', '.y.c.y.', '..ccc..', 'yccrccy', '..ccc..', '.y.c.y.', '...y...'], true);
  t.figura(5, 38, ['...c...', '.c.y.c.', '..yyy..', 'cyykyyc', '..yyy..', '.c.y.c.', '...c...'], true);
  t.franja(54, 1, 'k'); t.franja(55, 1, 'y');
  // Saqsaywaman: dos de sus murallas en diente de sierra, con sus bloques y su sombra
  t.franja(56, 12, 'v');
  [56, 62].forEach((y, i) => t.donde(y, 68, (x, j) => {
    const u = (x - M + 601) % 14, top = y + Math.floor(Math.abs(u - 6.5) / 2), k = j - top;
    return k < 0 ? null : k === 0 ? 'c' : k === 4 ? 'k' : k > 4 ? (i ? 'g' : 'v') : k === 2 ? (u % 7 === 3 ? 'n' : 'c') : u % 7 === 0 ? 'n' : 'c'; }));
  t.franja(68, 1, 'k'); t.franja(69, 1, 'y'); t.franja(70, 14, 's'); t.rotulo('CUSCO', 71, 'c');
  t.franja(80, 1, 'y'); t.franja(81, 3, 'k');
  return t.capas();
};
export default { order: 5, id: 'lug-cusco-turismo', name: 'Cusco, la Compañía', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.k }), layers: conPie(tela(), pie('Templo de la Compañía', LANA.c, { cantonera: LANA.s, filo: LANA.y })) }) } satisfies Template;
