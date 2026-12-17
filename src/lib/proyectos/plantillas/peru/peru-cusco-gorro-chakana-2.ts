import { enCaja } from '../_taller/_area';
import { ov, pon } from '../_taller/_b';
// chakana de doce puntas, 45 mm: lámina dorada con su surco calado por dentro
const cruz = (m: number) => { const u = 7.5, p: [number, number][] = [], q = [[3 * u, u], [2 * u, u], [2 * u, 2 * u], [u, 2 * u], [u, 3 * u]].map(([x, y]) => [x - m, y - m]); for (const [sx, sy, r] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 0], [1, -1, 1]] as const) for (const [x, y] of r ? [...q].reverse() : q) p.push([x * sx, y * sy]); return `M${p.map(([x, y]) => `${x} ${y}`).join('L')}Z`; };
export default { order: 6, id: 'peru-cusco-gorro-chakana-2', name: 'Chakana', style: 'Andino', occasion: 'Día del Cusco', product: 'gorro', zone: 'frente', base: '#24272b',
  make: () => ({ layers: enCaja(45, 45, [pon('Chakana', '#cfa449', cruz(0) + cruz(2.6) + cruz(4.4) + ov(0, 0, 6.4), { holes: true })]) }) };
