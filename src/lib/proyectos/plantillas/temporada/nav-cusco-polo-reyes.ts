import { cada, caja, curva, gota, lleva, ov, pincelada, pon, text, type Nodo } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { rey } from '../_taller/_navidad-cuello';
// los tres reyes de cuello largo, en el puesto, y la pregunta de todo comprador
const C = '#fbeccb', O = '#eba52f', K = 1.72, Y = -42;
const mueve = (d: string, x: number) => { let i = 0; return d.replace(/([a-zA-Z])([^a-zA-Z]*)/g, (_, c: string, v: string) => { const q = (v.match(/-?\d*\.?\d+/g) ?? []).map(Number), A = c === c.toUpperCase(), L = c.toLowerCase(); i = 0;
  if (L === 'z') return 'Z'; if (L === 'a') return c + [q[0] * K, q[1] * K, q[2], q[3], q[4], q[5] * K + (A ? x : 0), q[6] * K + (A ? Y : 0)].map((n) => +n.toFixed(2)).join(' '); if (L === 'h') return c + (q[0] * K + (A ? x : 0)).toFixed(2); if (L === 'v') return c + (q[0] * K + (A ? Y : 0)).toFixed(2);
  return c + q.map((n) => (n * K + (A ? (i++ % 2 ? Y : x) : 0)).toFixed(2)).join(' '); }); };
const rombo = (x: number, y: number, a: number, b: number) => `M${x} ${y - b}L${x + a} ${y}L${x} ${y + b}L${x - a} ${y}Z`;
// cada manto con su tejido calado; abajo, la misma cenefa
const cenefa = cada(7, (i) => rombo(-15 + i * 5, 43.6 + 1.6 * (1 - ((i - 3) / 3) ** 2), 1.9, 2.7));
const TEJIDO = [
  [...cada(4, (f) => cada(f + 2, (i) => rombo((i - (f + 1) / 2) * 6.4, 10 + f * 7.4, 2.2, 2.9)).join('')), ...cenefa],
  [...[-1, 1].flatMap((m) => [[3.4, 8.4], [7, 13]].map(([a, b]) => curva(lleva([[a, 2 + a * 0.4], [a + 1.1, 18], [b, 37, 1], [b - 2.6, 37.6, 1], [a - 0.9, 18]], 0, 0, 1, 0, m)))), ...cenefa],
  [...cada(4, (f) => { const y = 8 + f * 7.6, w = 7.4 + f * 1.9; return curva([[-w, y, 1], [0, y + 5, 1], [w, y, 1], [w + 0.3, y + 2.6, 1], [0, y + 7.6, 1], [-w - 0.3, y + 2.6, 1]]); }), ...cenefa],
];
const XS = [-80, 0, 80], R = [rey(0), rey(1), rey(2)];
export default { order: 41, id: 'nav-cusco-polo-reyes', name: '¿Y llevando los tres?', style: 'Artesanía', occasion: 'Navidad', product: 'polo', tech: 'impreso', zone: 'frente', base: '#24272b',
  make: () => ({ layers: justas([
    pon('Mantos', C, R.flatMap((t, i) => [...t.manto, ...TEJIDO[i]].map((d) => mueve(d, XS[i]))), { holes: true }), pon('Cuellos', O, R.map((t, i) => mueve(t.cara[0], XS[i]))),
    // ojos, cejas, bigote y piedras se calan: se ve el polo
    pon('Caras', O, R.flatMap((t, i) => [t.cara[1], ...[-2, 2].flatMap((e) => [ov(e, -36, 0.85, 1.05), pincelada([[e - 1.5, -38.5, 0.75], [e, -39.1, 0.95], [e + 1.5, -38.5, 0.75]])]), ...(i === 2 ? [...t.barba, ov(0, -30.6, 1.1, 0.6)] : [])].map((d) => mueve(d, XS[i]))), { holes: true }),
    pon('Barbas', C, R.slice(0, 2).flatMap((t, i) => [...t.barba, ov(0, -31, 1.4, 0.75)].map((d) => mueve(d, XS[i]))), { holes: true }),
    pon('Coronas', C, R.flatMap((t, i) => [...t.corona, ...[-2.8, 0, 2.8].map((a) => rombo(a, [-42.4, -40.8, -42][i], 0.85, 1.1))].map((d) => mueve(d, XS[i]))), { holes: true }),
    text('¿y llevando los tres?', { name: 'Frase', font: 'Fraunces Variable', weight: 900, size: 25, color: O, y: 76, maxW: 236 }), text('Santurantikuy 2026', { name: 'Lugar y año', font: 'Fraunces Variable', weight: 900, size: 13.5, color: C, y: 104, maxW: 180 }),
  ]) }) };
