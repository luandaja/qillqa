import { caja, pon, text } from '../_taller/_b';
import { justas } from '../_taller/_justa';
// pallay: cada cuadro es un hilo levantado; cinco franjas anchas, y el árbol se para en el apellido
const C = 6, V = '#1f5b3c', R = '#b3202a';
const MOT: Record<string, string[]> = {
  ojo: ['..#..', '.#o#.', '#ooo#', '.#o#.', '..#..'],
  flor: ['.#.#.', '##o##', '.ooo.', '##o##', '.#.#.'],
  llama: ['.....#.', '.....##', '#...#..', '.####..', '.####..', '.#..#..', '.#..#..'],
  cerro: ['...#...', '..###..', '.##o##.', '##ooo##'],
  rombo: ['...#...', '..###..', '.##o##.', '##ooo##', '.##o##.', '..###..', '...#...'],
};
const FR = [['ojo', 1, 0], ['flor', 3, 1], ['llama', 3, 2], ['cerro', 4, 1], ['rombo', 5, 1]] as const;
const v: string[] = [], r: string[] = []; let y = -140;
FR.forEach(([m, k, s], f) => { const g = MOT[m], w = g[0].length, W = k * w + (k - 1) * s, x0 = -(W * C) / 2;
  for (let i = 0; i < k; i++) g.forEach((fila, j) => { for (let c = 0; c < w; c++) { const q = fila[c]; if (q !== '.') (q === 'o' ? r : v).push(caja(x0 + (i * (w + s) + c) * C, y + j * C, C - 0.6, C - 0.6)); } });
  y += g.length * C + 3.4; const L = W * C + (f === 4 ? 0 : C * 2); (f % 2 ? v : r).push(caja(-L / 2, y, L, 4.4)); y += 4.4 + 5.6; });
export default { order: 6, id: 'temp-nav-polo-arbol-2', name: 'Árbol de pallay', style: 'Tejido', occasion: 'Navidad', product: 'polo', tech: 'impreso', zone: 'frente', base: '#f4f2ec',
  make: () => ({ layers: justas([pon('Tejido verde', V, v), pon('Tejido rojo', R, r), text('familia Jacobo', { name: 'Familia', font: 'Fraunces Variable', weight: 900, size: 30, color: V, y: y + 19, maxW: 234 })]) }) };
