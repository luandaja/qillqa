import { arco, cada, caja, curva, linea, n, ov, pon, text, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { cerca, claro } from '../_coleccion';
import { MISTI } from '../_taller/_amigos-relieve';
const SANS = 'Space Grotesk Variable', oct = (r: number) => { const c = r * Math.tan(Math.PI / 8); return `M${n(-c)} ${n(-r)}L${n(c)} ${n(-r)}L${n(r)} ${n(-c)}L${n(r)} ${n(c)}L${n(c)} ${n(r)}L${n(-c)} ${n(r)}L${n(-r)} ${n(c)}L${n(-r)} ${n(-c)}Z`; };
const nieve = cada(18, (i) => [-4.7, -4.6, -2.4, -7.6, -0.3, -9, 1.8, -8.4, 3.6, -7, 5.2, -5, 4, -5.2, 3.4, -2.8, 2.3, -5, 1.2, -1.4, 0, -4.6, -1.2, -1.8, -2, -4.8, -3.2, -3.4, -3.6, -5].slice(i * 2, i * 2 + 2)).filter((p) => p.length).map(([x, y]) => `${n(x * 1.187)} ${n(7.4 + (y - 7.4) * 1.187)}`).join('L');
const K = 1.78, X0 = 15.1, BASE = 7.4, perfil = MISTI.filter(([x]) => Math.abs(x) * K * 0.72 < X0).map(([x, y]) => [x * K * 0.72, BASE + y * K] as const), alto = (x: number) => { const i = perfil.findIndex(([u]) => u >= x); if (i < 1) return perfil[Math.max(0, i)][1]; const [a, b] = perfil[i - 1], [c, d] = perfil[i]; return b + ((d - b) * (x - a)) / (c - a); };
// achurado de grabado: rayas que siguen la ladera, más juntas del lado de la sombra
const LINEAS = cada(27, (i) => { const x = -14 + i * 1.08, y = alto(x), s = x > 0 ? 1 : -1, l = x > 0 ? 8.4 : 4.6 + (i % 3) * 1.3, w = Math.min(BASE + 0.2, y + l); return Math.abs(x) < 13.6 && Math.abs(x + s * (w - y) * 0.42) < 14.2 && y < BASE - 1 ? `M${n(x)} ${n(y + (Math.abs(x) < 4.2 ? 3.4 + (i % 3) * 1.1 : 0.5))}L${n(x + s * (w - y) * 0.42)} ${n(w)}` : ''; }).join('');
const dovela = cada(19, (i) => { const a = Math.PI + (i * Math.PI) / 18; return `M${n(Math.cos(a) * 15.5)} ${n(-1.4 + Math.sin(a) * 15.5)}L${n(Math.cos(a) * 16.4)} ${n(-1.4 + Math.sin(a) * 16.4)}`; });
export default { order: 16, id: 'col-sello-octogono-2', name: 'Sello de viaje: volcán', style: 'Colección', occasion: 'Viajes', product: 'sticker', zone: 'contorno', base: claro, edge: 1.5,
  make: () => ({ layers: justas([
    pon('Papel', claro, oct(24)), linea('Borde', cerca, 1.2, oct(22.9)),
    // arco de sillar: la franja lleva el nombre
    pon('Arco de sillar', cerca, `M-21.8 ${BASE + 1}V-1.4A21.8 21.8 0 0 1 21.8 -1.4V${BASE + 1}H15.1V-1.4A15.1 15.1 0 0 0 -15.1 -1.4V${BASE + 1}Z`.replace(/21\.8/g, '21.2')), linea('Arco, filo', claro, 0.4, 'M-15.9 8V-1.4A15.9 15.9 0 0 1 15.9 -1.4V8'), linea('Arco, sillares', claro, 0.4, ['M-21.2 2.2H-15.9', 'M15.9 2.2H21.2', 'M-21.2 -1.4H-15.9', 'M15.9 -1.4H21.2', ...dovela.slice(1, 3), ...dovela.slice(16, 18)]),
    arco('AREQUIPA', 18.2, 'arriba', { name: 'Lugar', font: 'Anton', size: 4.9, spacing: 1.1, color: claro, maxW: 44 }, -1.1),
    pon('Misti', cerca, `M${perfil.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}L${n(X0)} ${BASE}L${-X0} ${BASE}Z`), pon('Nieve', claro, `M${nieve}Z`), linea('Misti, buril', claro, 0.36, LINEAS),
    pon('Suelo', cerca, caja(-22, BASE, 44, 0.9)), linea('Campiña', cerca, 0.4, ['M-21.4 10H21.4', 'M-20.6 11.6H20.6']),
    text('Volcán Misti', { name: 'Dato', font: SANS, weight: 700, size: 3.5, color: cerca, y: 14.2, maxW: 26 }), text('N.º 2', { name: 'Número', font: SANS, weight: 700, size: 3, color: cerca, x: -8.2, y: 18.3, maxW: 9 }), text('03.10.26', { name: 'Fecha', font: SANS, weight: 700, size: 3, color: cerca, x: 4.6, y: 18.3, maxW: 14 }),
  ]) }) };
