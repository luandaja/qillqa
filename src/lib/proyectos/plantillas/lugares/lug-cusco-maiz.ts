// Cusco, gastronomía: el choclo del Valle Sagrado. El grano se teje con el damero que los q'ero llaman «rurukuna».
import { bg } from '../../../botones/templates/kit';
import { conUnion, LANA, telar, type Hilo } from './_telar';
import { pie } from './_pie';
import { enRedondo } from './_redondo';

const tela = () => {
  const t = telar('a');
  /** Todo encoge hacia el eje para que las hojas dejen libre el rombo de unión. */
  const e = (pts: readonly [number, number][]): [number, number][] => pts.map(([x, y]) => [42 + (x - 42) * 0.93, y * 0.9 - 2.6]);
  /** Grano de 4 × 4: esquinas en sombra, brillo arriba, y cada hilera corrida medio grano. */
  const grano = (cx: number, y0: number, luz: Hilo, medio: Hilo, junta: Hilo) => (x: number, y: number): Hilo => {
    const f = Math.floor((y - y0) / 4), u = (x - cx + 400 + (f % 2) * 2) % 4, v = (y - y0) % 4;
    return v === 3 || u === 3 ? junta : v === 0 && u === 0 ? 'c' : (f * 7 + Math.floor((x - cx + 400 + (f % 2) * 2) / 4) * 5) % 6 === 0 ? medio : luz; };
  // las dos mazorcas de atrás, tumbadas hacia afuera
  const lado: [number, number][] = [[14, 20], [18, 19], [22, 22], [26, 30], [29, 40], [30, 50], [26, 58], [20, 54], [14, 44], [11, 32], [11, 24]];
  t.masa(e(lado), grano(20, 18, 'n', 'r', 's'), true);
  t.masa(e([[7, 34], [11, 30], [13, 42], [19, 53], [27, 60], [24, 66], [14, 58], [8, 47]]), 'v', true); t.masa(e([[9, 38], [11, 35], [13, 45], [19, 55], [23, 60], [14, 54]]), 'g', true);
  // barbas
  for (const p of [[[42, 16], [42, 10]], [[40, 16], [38, 12], [38, 10]], [[38, 17], [35, 13], [34, 11]]] as [number, number][][]) t.linea(p, 1, 'y', true);
  // la mazorca grande
  const cob: [number, number][] = [[42, 18], [46, 19], [50, 23], [53, 30], [54, 40], [53, 52], [50, 62], [42, 67], [34, 62], [31, 52], [30, 40], [31, 30], [34, 23], [38, 19]];
  t.masa(e(cob.map(([x, y]) => [42 + (x - 42) * 1.13, 42 + (y - 42) * 1.04])), 'k'); t.masa(e(cob), grano(42, 19, 'c', 'n', 'y'));
  // panca: hojas que se abren en punta, con su nervio
  t.masa(e([[42, 68], [42, 58], [36, 60], [31, 52], [27, 40], [22, 30], [20, 24], [21, 40], [25, 54], [32, 64], [38, 68]]), 'k', true);
  t.masa(e([[42, 68], [42, 60], [36, 61], [31, 54], [27, 43], [22, 30], [22, 40], [26, 54], [33, 64], [38, 68]]), 'v', true);
  t.linea(e([[24, 37], [26, 45], [29, 53], [34, 60], [39, 64]]), 1, 'g', true);
  t.masa(e([[42, 68], [42, 56], [39, 50], [37, 46], [36, 56], [38, 64]]), 'k', true); t.masa(e([[42, 68], [42, 59], [39, 53], [38, 50], [37, 57], [39, 64]]), 'g', true); t.linea(e([[38, 54], [39, 60], [41, 66]]), 1, 'v', true);
  t.punteado('k');
  return t.capas();
};
export default enRedondo({ order: 5, id: 'lug-cusco-maiz', name: 'Cusco, el choclo', style: 'Lugares', occasion: 'Lugares del Perú', fits: ['square'], make: () => ({ bg: bg({ a: LANA.a }), layers: conUnion(tela(), pie('Maíz andino', LANA.c, { cantonera: LANA.s, filo: LANA.y, entra: 2.6 })) }) });
