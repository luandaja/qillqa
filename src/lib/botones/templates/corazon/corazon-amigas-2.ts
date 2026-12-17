import { bg, text } from '../kit';
import { azar, cada, curva, gota, n, ov, type Layer, type Nodo, type Pt } from '../../../proyectos/plantillas/_taller/_b';
import { lienzo } from '../../../proyectos/plantillas/lugares/_retablo';
const TUL = ['#f9c623', '#2ba39a', '#fdf1da', '#f17a24'];
// catmull-rom para repartir los lomos a distancia pareja
const camino = (pts: Pt[], k: number): Pt[] => { const f = (t: number): Pt => { const j = Math.min(pts.length - 2, Math.floor(t)), u = t - j, g = (a: 0 | 1) => { const p0 = pts[Math.max(0, j - 1)][a], p1 = pts[j][a], p2 = pts[j + 1][a], p3 = pts[Math.min(pts.length - 1, j + 2)][a]; return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u ** 3); }; return [g(0), g(1)]; }; const q = cada(200, (i) => f((i / 199) * (pts.length - 1))), d = [0]; q.forEach((p, i) => { if (i) d.push(d[i - 1] + Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1])); }); return cada(k, (i) => q[d.findIndex((v) => v >= (d[199] * i) / (k - 1) - 1e-6)]); };
const T = ['#241520', '#3d2632', '#7a5262'];
let r = azar(8);
// trenza plana de tres: cada mechón entra desde su canto y remata en punta bajo el del otro lado
const trenza = (l: ReturnType<typeof lienzo>, pts: Pt[], s: number, K = 13) => {
  const P = camino(pts, 121), en = (u: number, t: number): Pt => { const i = Math.max(0, Math.min(119, t * 120)), a = Math.floor(i), f = i - a, p = P[a], q = P[a + 1], h = P[Math.max(0, a - 3)], j = P[Math.min(120, a + 4)], d = Math.hypot(j[0] - h[0], j[1] - h[1]), w = 4.5 * (1 - 0.24 * t); return [p[0] + (q[0] - p[0]) * f - ((j[1] - h[1]) / d) * u * w * s, p[1] + (q[1] - p[1]) * f + ((j[0] - h[0]) / d) * u * w * s]; };
  l.pinta('Trenzas', T[0], curva([...cada(16, (i): Nodo => { const p = en(-0.8, i / 15); return [p[0], p[1]]; }), ...cada(16, (i): Nodo => { const p = en(0.8, 1 - i / 15); return [p[0], p[1]]; })]));
  cada(K * 2, (i) => { const c = i % 2 ? 1 : -1, t0 = (i / 2 - 0.9) / K, q = (u: number, v: number, e?: 1): Nodo => { const p = en(u * c, t0 + v / K); return e ? [p[0], p[1], 1] : [p[0], p[1]]; }; if (t0 + 1.75 / K > 1.02) return;
    l.pinta('Trenzas, mechones', T[1], curva([q(0.72, 0), q(1, 0.3), q(0.98, 0.72), q(0.7, 1.06), q(0.2, 1.46), q(-0.26, 1.78, 1), q(-0.14, 1.36), q(0.22, 0.6)]));
    l.raya('Trenzas, brillo', T[2], 0.32, curva([q(0.8, 0.34), q(0.5, 0.72), q(0.12, 1.2)], true), curva([q(0.82, 0.66), q(0.52, 0.98), q(0.2, 1.26)], true)); }); };
// pompón de lana: hebras que salen del centro, de largo disparejo
const pompon = (l: ReturnType<typeof lienzo>, x: number, y: number, R: number, i: number, c: [string, string, string]) => {
  const hebra = (k: number, a: number, b: number) => cada(k, (j) => { const g = (j / k) * 6.283 + r(-0.1, 0.1), z = r(a, b) * R, d = r(-0.25, 0.25); return `M${n(x + Math.cos(g) * R * 0.25)} ${n(y + Math.sin(g) * R * 0.25)}Q${n(x + Math.cos(g + d) * z * 0.6)} ${n(y + Math.sin(g + d) * z * 0.6)} ${n(x + Math.cos(g) * z)} ${n(y + Math.sin(g) * z)}`; });
  l.pinta(`Pompón ${i}`, c[0], ov(x, y, R * 0.88)); l.raya(`Pompón ${i}, hebras`, c[0], 0.42, ...hebra(34, 0.94, 1.1)); l.raya(`Pompón ${i}, sombra`, c[1], 0.3, ...hebra(17, 0.6, 1)); l.raya(`Pompón ${i}, luz`, c[2], 0.3, ...hebra(15, 0.5, 0.92)); };
export default { order: 7, id: 'corazon-amigas-2', name: 'Amigas', style: 'Corazón', occasion: 'Amistad', fits: ['heart'],
  make: () => { r = azar(8); const l = lienzo();
    // puntas sueltas, primero, para que queden bajo el amarre
    for (const s of [-1, 1]) cada(5, (j) => l.pinta('Puntas sueltas', T[j % 2], gota([s * (0.8 + j * 0.45), 8.6], [s * (0.3 + j * 0.95), 20.6 - j * 1.1 + (j % 2) * 0.6], 1.7, 0.5 * s)));
    for (const s of [-1, 1]) cada(4, (j) => l.raya('Puntas sueltas, brillo', T[2], 0.32, `M${n(s * (0.6 + j * 0.7))} 11.6Q${n(s * (1 + j * 1.05))} 14.4 ${n(s * (0.6 + j * 0.95))} ${n(18.6 - j * 1.1)}`));
    for (const s of [-1, 1]) trenza(l, [[s * 14, -36], [s * 17.2, -21], [s * 17.2, -9], [s * 11.6, 0.6], [s * 4.6, 6], [s * 1.9, 10]] as unknown as Pt[], s);
    [[-6.6, 13.4], [6.6, 13]].forEach(([x, y]) => l.raya('Lanas', '#fdf1da', 0.6, `M${n(x * 0.3)} 10.4Q${n(x * 0.9)} ${n(y - 4)} ${n(x)} ${n(y)}`));
    cada(4, (i) => l.pinta('Tullmas ' + (i + 1), TUL[i], curva([[-3.9 + i * 0.12, 6.6 + i * 1.15, 1], [0, 7.1 + i * 1.15], [3.9 - i * 0.12, 6.6 + i * 1.15, 1], [3.8 - i * 0.12, 7.8 + i * 1.15, 1], [0, 8.3 + i * 1.15], [-3.8 + i * 0.12, 7.8 + i * 1.15, 1]])));
    pompon(l, -6.6, 14, 2.7, 1, ['#f9c623', '#d99a0c', '#ffe68a']); pompon(l, 6.6, 13.6, 2.7, 2, ['#f17a24', '#c2540e', '#ffb27a']);
    return { bg: bg({ a: '#c3224f' }), layers: [...l.capas(), text('amigas', { name: 'Frase', font: 'Shrikhand', size: 8.6, color: '#fdf1da', y: -9, maxW: 21.6 })] as Layer[] }; } };
