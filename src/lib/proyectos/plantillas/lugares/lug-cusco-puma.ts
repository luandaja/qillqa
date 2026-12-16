// Cusco, fauna: el puma. Cuerpo de perfil y cara de frente, como en la imaginería inca; en el lomo lleva rombos «inti» y
// alrededor van las garras («partinhakas»), que en Chinchero se tejen en las esquinas de la manta.
import { bg } from '../../../botones/templates/kit';
import { conUnion, LANA, telar } from './_telar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const tela = () => {
  const t = telar('r', 0, -8);
  // cola: sube y se enrosca en escuadra
  t.linea([[60, 37], [65, 37], [70, 32], [70, 23], [67, 20], [60, 20], [57, 23], [57, 27], [59, 29], [62, 29]], 4, 'y');
  // cuerpo y patas
  t.masa([[26, 35], [30, 32], [61, 32], [67, 36], [68, 42], [68, 50], [69, 54], [69, 63], [61, 63], [61, 57], [59, 51], [55, 49], [42, 49], [40, 52], [40, 63], [31, 63], [31, 54], [26, 48]], 'y');
  t.masa([[44, 48], [50, 48], [50, 57], [52, 60], [52, 63], [43, 63], [43, 56]], 'n'); t.masa([[53, 48], [58, 50], [59, 57], [58, 63], [52, 63], [53, 57]], 'n');
  t.masa([[18, 46], [27, 46], [29, 52], [28, 63], [19, 63], [20, 54]], 'n');
  // garras
  for (const x of [20, 23, 26, 32, 35, 38, 44, 47, 50, 53, 56, 62, 65, 68]) { t.caja(x, 61, 1, 2, 'c'); t.p(x, 63, 'c'); }
  // rombos del lomo
  for (const x of [46, 54, 62]) t.rombo(x, 40, ['k', 'c', 'f', 'k']);
  t.linea([[33, 33], [61, 33]], 1, 'n');
  // la cara, de frente
  t.figura(13, 22, [
    '..kkkk...............kkkk..',
    '.kyyyyk.............kyyyyk.',
    '.kyffyykkkkkkkkkkkkkyyffyk.',
    '.kyfffyyyyyyyyyyyyyyyfffyk.',
    '.kyyfyyyykyykykyykyyyyfyyk.',
    '..kyyyyyyykykykykyyyyyyyk..',
    '..kyyyyyyyyykykyyyyyyyyyk..',
    '.kyyykkkkkyyykyyykkkkkyyyk.',
    '.kyykccccckyyyyykccccckyyk.',
    '.kykcckkkcckyyykcckkkcckyk.',
    '.kykccknkcckyyykccknkcckyk.',
    '.kykcckkkcckyyykcckkkcckyk.',
    '.kyykccccckynnnykccccckyyk.',
    '.kyyykkkkkynnnnnykkkkkyyyk.',
    '.knnyyyyyyynnnnnyyyyyyynnk.',
    '..knnyyyyycknnnkcyyyyynnk..',
    '..kccccccccckkkcccccccccck.',
    'kkkckccckcccckccccckccckckk',
    '..kcccccccccckccccccccccck.',
    'kkkckccckcckkkkkcckccckckkk',
    '..kcccckkkkcccckkkkcccccck.',
    '...kcckfckcfffffckcfkcckk..',
    '....kkkffffffffffffffkkk...',
    '......kkkkkkkkkkkkkkkk.....',
  ].map((f) => { const a = [...f.padEnd(27, '.')]; for (let i = 0; i < 13; i++) a[26 - i] = a[i]; return a.join(''); }));
  t.borde('k');
  // partinhaka: garras en las esquinas
  t.figura(43, 21, ['c.c.c', 'c.c.c', 'ccccc', '.ccc.', '..c..']); t.figura(50, 24, ['c.c.c', 'c.c.c', 'ccccc', '.ccc.', '..c..'], false, { c: 'n' });
  t.punteado('s');
  return t.capas();
};
export default enRedondo({ order: 5, id: 'lug-cusco-puma', name: 'Cusco, el puma', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.r }), layers: conUnion(tela(), pie('Puma andino', LANA.c, { cantonera: LANA.s, filo: LANA.y, entra: 2.6, corre: 2 })) }) });
