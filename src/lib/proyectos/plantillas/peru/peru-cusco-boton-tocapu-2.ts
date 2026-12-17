import { letra } from '../../../botones/templates/kit';
import { boton, type Layer } from '../_taller/_b';
import { brillo, HEBRA, LANA, tejido, telar, type Hilo } from '../_taller/_cusco-tela';
// tocapus a la manera de los uncus incas, no calcados de una pieza: casillas de 12 hilos en cuatro lanas. «Qosqo» toma cuatro del medio
type T = (x: number, y: number) => Hilo | null; // x, y de 0 a 9 dentro de la casilla
const TOC: [Hilo, T][] = [
  ['s', (x, y) => x === y || x === y + 1 || y === x + 1 ? 'y' : (x > 5 && y < 4 && x < 9 && y > 0) || (x < 4 && y > 5 && x > 0 && y < 9) ? ((x === 7 && y === 2) || (x === 2 && y === 7) ? 's' : 'c') : null], // la «llave»
  ['c', (x, y) => y < 4 && Math.abs(x - 4.5) < 4 - y ? 'r' : (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? 'a' : null], // uncu de damero, en chiquito
  ['y', (x, y) => { const d = Math.max(Math.abs(x - 4.5), Math.abs(y - 4.5)); return d < 1 ? 'a' : d < 2 ? null : d < 3 ? 's' : d < 4 ? null : 'a'; }], // cuadros concéntricos
  ['a', (x, y) => { const u = x % 5, v = y % 5; return x < 10 && y < 10 && u > 0 && u < 4 && v > 0 && v < 4 ? (u === 2 && v === 2 ? 'a' : (x < 5) === (y < 5) ? 'c' : 'y') : null; }], // cuatro partes
  ['s', (x, y) => { const g = Math.floor(x / 2) + Math.floor(y / 2); return g % 4 === 0 ? 'c' : g % 4 === 2 ? 'a' : null; }], // gradas en diagonal
  ['c', (x, y) => { const d = Math.abs(x - 4.5) + Math.abs(y - 4.5); return d < 2 ? 's' : d < 4 ? null : d < 5.2 ? 's' : (x < 2 || x > 7) && (y < 2 || y > 7) ? 'y' : null; }], // rombo
  ['a', (x, y) => { const z = x % 4 < 2 ? x % 4 : 3 - (x % 4), v = (y + 10 - z * 2) % 5; return v < 2 ? 'y' : null; }], // olas
  ['y', (x, y) => Math.abs(x - y) < 1.5 || Math.abs(9 - x - y) < 1.5 ? 's' : (x === 4 || x === 5) && (y < 2 || y > 7) || (y === 4 || y === 5) && (x < 2 || x > 7) ? 'a' : null], // aspa
];
const ORDEN = [[0, 5, 2, 6, 1, 4, 7, 3], [3, 1, 4, 7, 0, 5, 2, 6], [6, 7, 0, 3, 5, 2, 1, 4], [2, 4, 0, 0, 0, 0, 6, 5], [5, 0, 7, 1, 6, 3, 4, 2], [1, 6, 3, 5, 2, 7, 0, 1], [4, 2, 1, 0, 4, 6, 3, 7]];
export default { order: 2, id: 'peru-cusco-boton-tocapu-2', name: 'Qosqo en tocapus', style: 'Andino', occasion: 'Día del Cusco',
  make: (s: any) => boton(s, LANA.k, () => { const t = telar('k');
    ORDEN.forEach((f, j) => f.forEach((k, i) => { if (j === 3 && i > 1 && i < 6) return; const [b, d] = TOC[k], X = -6 + i * 12 + 1, Y = j * 12 + 1; t.caja(X, Y, 10, 10, b); for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) { const h = d(x, y); if (h) t.p(X + x, Y + y, h); } }));
    t.caja(19, 37, 46, 10, 's');
    return [...tejido(t, { sin: true }), ...letra('telar', 'Qosqo', { rotulo: 'Nombre', caja: [72, 10], paso: HEBRA }, [
      ['placa', { name: 'Placa del nombre', fill: LANA.s }], ['letra', { name: 'Nombre tejido', fill: LANA.c }]]), 
      // la sombra y el brillo pasan por encima de todo: con candado, al tocar el nombre se elige el nombre
      ...brillo().map((l) => ({ ...l, locked: true }))] as Layer[]; }) };
