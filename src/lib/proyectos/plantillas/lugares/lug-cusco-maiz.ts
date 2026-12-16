// Cusco, gastronomía: el choclo del Valle Sagrado. El grano se teje con el damero que los q'ero llaman «rurukuna».
import { bg, type Template } from '../../../botones/templates/kit';
import { LANA, telar, type Hilo, conPie } from './_telar';
import { pie } from './_pie';

const tela = () => {
  const t = telar('k');
  t.franja(0, 5, 'v'); t.franja(5, 1, 'y'); t.damero(6, 6, 'c', 'k'); t.franja(12, 1, 'y'); t.franja(13, 1, 'r');
  t.franja(14, 54, 'a'); t.donde(14, 68, (x, y) => (x * 2 + y) % 4 === 0 && x % 2 === 0 && 'k');
  /** Grano de 4 × 4: esquinas en sombra, brillo arriba, y cada hilera corrida medio grano. */
  const grano = (cx: number, y0: number, luz: Hilo, medio: Hilo, junta: Hilo) => (x: number, y: number): Hilo => {
    const f = Math.floor((y - y0) / 4), u = (x - cx + 400 + (f % 2) * 2) % 4, v = (y - y0) % 4;
    return v === 3 || u === 3 ? junta : v === 0 && u === 0 ? 'c' : (f * 7 + Math.floor((x - cx + 400 + (f % 2) * 2) / 4) * 5) % 6 === 0 ? medio : luz; };
  // las dos mazorcas de atrás, tumbadas hacia afuera
  const lado: [number, number][] = [[14, 20], [18, 19], [22, 22], [26, 30], [29, 40], [30, 50], [26, 58], [20, 54], [14, 44], [11, 32], [11, 24]];
  t.masa(lado, grano(20, 18, 'n', 'r', 's'), true);
  t.masa([[7, 34], [11, 30], [13, 42], [19, 53], [27, 60], [24, 66], [14, 58], [8, 47]], 'v', true); t.masa([[9, 38], [11, 35], [13, 45], [19, 55], [23, 60], [14, 54]], 'g', true);
  // barbas
  for (const p of [[[42, 22], [42, 15]], [[40, 22], [38, 18], [38, 15]], [[38, 23], [35, 19], [34, 16]]] as [number, number][][]) t.linea(p, 1, 'y', true);
  // la mazorca grande
  const cob: [number, number][] = [[42, 18], [46, 19], [50, 23], [53, 30], [54, 40], [53, 52], [50, 62], [42, 67], [34, 62], [31, 52], [30, 40], [31, 30], [34, 23], [38, 19]];
  t.masa(cob.map(([x, y]) => [42 + (x - 42) * 1.13, 42 + (y - 42) * 1.04]), 'k'); t.masa(cob, grano(42, 19, 'c', 'n', 'y'));
  // panca: hojas que se abren en punta, con su nervio
  t.masa([[42, 68], [42, 58], [36, 60], [31, 52], [27, 40], [22, 30], [20, 24], [21, 40], [25, 54], [32, 64], [38, 68]], 'k', true);
  t.masa([[42, 68], [42, 60], [36, 61], [31, 54], [27, 43], [22, 30], [22, 40], [26, 54], [33, 64], [38, 68]], 'v', true);
  t.linea([[24, 37], [26, 45], [29, 53], [34, 60], [39, 64]], 1, 'g', true);
  t.masa([[42, 68], [42, 56], [39, 50], [37, 46], [36, 56], [38, 64]], 'k', true); t.masa([[42, 68], [42, 59], [39, 53], [38, 50], [37, 57], [39, 64]], 'g', true); t.linea([[38, 54], [39, 60], [41, 66]], 1, 'v', true);
  // inti: rombos chicos a los lados del tope
  t.figura(22, 15, ['...c...', '..cnc..', '.cnrnc.', 'cnrkrnc', '.cnrnc.', '..cnc..', '...c...'], true); t.figura(4, 16, ['..y..', '.yfy.', 'yfkfy', '.yfy.', '..y..'], true);
  t.figura(3, 60, ['...c...', '..cnc..', '.cnrnc.', 'cnrkrnc', '.cnrnc.', '..cnc..', '...c...'], true);
  t.franja(68, 1, 'r'); t.franja(69, 1, 'y'); t.franja(70, 10, 'v'); t.rotulo('CUSCO', 71, 'c'); t.franja(80, 1, 'y'); t.franja(81, 3, 'k');
  return t.capas();
};
export default { order: 5, id: 'lug-cusco-maiz', name: 'Cusco, el choclo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.k }), layers: conPie(tela(), pie('Choclo y maíz andino', LANA.c, { cantonera: LANA.v, filo: LANA.y })) }) } satisfies Template;
