// Cusco, fauna: el puma. Cuerpo de perfil y cara de frente, como en la imaginería inca; en el lomo lleva rombos «inti» y
// alrededor van las garras («partinhakas»), que en Chinchero se tejen en las esquinas de la manta.
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar, conPie } from './_telar';
import { pie } from './_pie';

const tela = () => {
  const t = telar('k');
  t.franja(0, 5, 's'); t.franja(5, 1, 'y'); t.franja(6, 8, 'v'); t.cerros(6, 8, ['c', 'k', 'n']); t.franja(14, 1, 'y'); t.franja(15, 1, 'f');
  t.franja(16, 52, 'r'); t.donde(16, 68, (x, y) => (x * 2 + y) % 4 === 0 && x % 2 === 0 && 's');
  // cola: sube y se enrosca en escuadra
  t.linea([[62, 37], [67, 37], [71, 33], [71, 23], [68, 20], [60, 20], [57, 23], [57, 27], [59, 29], [63, 29]], 4, 'y');
  // cuerpo y patas
  t.masa([[26, 35], [30, 32], [62, 32], [68, 36], [70, 42], [70, 50], [71, 54], [71, 63], [63, 63], [63, 57], [60, 51], [55, 49], [42, 49], [40, 52], [40, 63], [31, 63], [31, 54], [26, 48]], 'y');
  t.masa([[44, 48], [50, 48], [50, 57], [52, 60], [52, 63], [43, 63], [43, 56]], 'n'); t.masa([[54, 48], [60, 50], [61, 57], [60, 63], [53, 63], [55, 57]], 'n');
  t.masa([[18, 46], [27, 46], [29, 52], [28, 63], [19, 63], [20, 54]], 'n');
  // garras
  for (const x of [20, 23, 26, 32, 35, 38, 44, 47, 50, 54, 57, 64, 67, 70]) { t.caja(x, 61, 1, 2, 'c'); t.p(x, 63, 'c'); }
  // rombos del lomo
  for (const x of [40, 49, 58]) t.figura(x, 36, ['....k....', '...kck...', '..kcrck..', '.kcrfrck.', 'kcrfkfrck', '.kcrfrck.', '..kcrck..', '...kck...', '....k....']);
  t.linea([[33, 33], [61, 33]], 1, 'n');
  // la cara, de frente
  t.figura(8, 22, [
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
  t.borde(17, 66, ['r', 's'], 'k');
  // partinhaka: garras en las esquinas
  t.figura(39, 19, ['c.c.c', 'c.c.c', 'ccccc', '.ccc.', '..c..']); t.figura(47, 22, ['c.c.c', 'c.c.c', 'ccccc', '.ccc.', '..c..'], false, { c: 'n' });
  t.figura(3, 53, ['...c...', '..cnc..', '.cnvnc.', 'cnvkvnc', '.cnvnc.', '..cnc..', '...c...']); t.figura(75, 44, ['...c...', '..cnc..', '.cnvnc.', 'cnvkvnc', '.cnvnc.', '..cnc..', '...c...']);
  t.franja(66, 2, 'v'); t.franja(68, 1, 'f'); t.franja(69, 1, 'y'); t.franja(70, 10, 's'); t.rotulo('CUSCO', 71, 'c'); t.franja(80, 1, 'y'); t.franja(81, 3, 'k');
  return t.capas();
};
export default { order: 5, id: 'lug-cusco-puma', name: 'Cusco, el puma', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.k }), layers: conPie(tela(), pie('Puma andino', LANA.c, { cantonera: LANA.s, filo: LANA.y, corre: 3, entra: 2.7 })) }) } satisfies Template;
