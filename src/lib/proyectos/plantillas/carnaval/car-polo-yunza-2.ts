import { azar, cada, curva, girar, lleva, pincelada, text, type Nodo, type Pt } from '../_taller/_b';
import { justas } from '../_taller/_justa';
import { pon } from '../_taller/_verano-ligero';
// la yunza cae: el árbol cargado de globos y baldes, el hacha todavía en el tronco
const B = '#f8f8f6', A = '#f3d23b', r = azar(41);
type V3 = [number, number, number];
// globo de agua colgado del nudo y balde colgado del asa
const globo = ([x, y]: Pt, k: number) => curva(lleva([[-1.6, 0, 1], [1.6, 0, 1], [2.6, 3.4], [10.4, 12], [13.4, 21], [9.6, 30.4], [0, 34], [-9.6, 30.4], [-13.4, 21], [-10.4, 12], [-2.6, 3.4]], x, y, k)) + curva(lleva([[-9.2, 22.6], [-7.6, 15.6], [-3, 10.6], [-3.4, 13.8], [-6, 18], [-6.8, 23]], x, y, k));
const balde = ([x, y]: Pt, k: number, g: number) => [pincelada(lleva([[-12.6, 15], [-9.6, 4.6], [0, 0], [9.6, 4.6], [12.6, 15]], x, y, k, g).map(([a, b]): V3 => [a, b, 2.2])), curva(lleva([[-14, 14, 1], [14, 14, 1], [13.6, 17.8, 1], [12.6, 17.8, 1], [9.6, 40, 1], [0, 41.6], [-9.6, 40, 1], [-12.6, 17.8, 1], [-13.6, 17.8, 1]], x, y, k, g))];
// armazón de la copa: cinco ramas que nacen del tronco y cuatro ramitas. [inicio, control, fin, grosor, grosor al final]
const S: Pt = [-7, -36], RAMAS: [Pt, Pt, Pt, number, number][] = [
  [[-12, -27], [-48, -84], [-126, -88], 14, 2.6], [[-9, -40], [-34, -112], [-94, -158], 11, 2.4], [[-7, -42], [-20, -110], [2, -168], 12, 2.4], [[-4, -40], [22, -104], [82, -158], 11, 2.4], [[-3, -34], [42, -82], [128, -92], 12, 2.6],
  [[-42.8, -105.5], [-78, -130], [-126, -126], 5, 2], [[30.5, -101.5], [70, -130], [124, -128], 5, 2], [[-11, -112], [-24, -138], [-44, -164], 4.6, 2], [[-10, -120], [16, -134], [36, -162], 4.6, 2]];
const en = ([a, m, b]: (typeof RAMAS)[0], t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * m[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * m[1] + t * t * b[1]];
const ramas = RAMAS.map((b) => pincelada(cada(9, (i): V3 => { const t = i / 8; return [...en(b, t), b[3] + (b[4] - b[3]) * Math.sqrt(t)]; })));
// lo que cuelga: de qué rama, a qué altura de ella, largo de la pita, tamaño
const CUELGA: ['g' | 'b', number, number, number, number, number][] = [['g', 0, 0.9, 10, 1, 0], ['b', 0, 0.55, 9, 1, -7], ['b', 4, 0.53, 9, 1, 6], ['g', 4, 0.91, 12, 1.05, 0], ['g', 5, 0.34, 7, 0.82, 0], ['g', 6, 0.36, 7, 0.82, 0], ['b', 8, 0.62, 5, 0.72, -5]];
const colgados = CUELGA.map(([q, b, t, l, k, g]) => { const [x, y] = en(RAMAS[b], t), p: Pt = [x, y + l]; return { q, p, k, g, pita: pincelada([[x, y - 3.6, 2], [x, y, 1.8], [x, y + l / 2, 1.8], [x, y + l + 1, 1.8]]) }; });
const SERP: [number, number, number, number, number, number][] = [[0, 0.74, 118, 8, 0, 0], [0, 0.3, 112, 8, 2, 0], [4, 0.31, 56, 6, 1, 0], [4, 0.74, 122, 7, 3.4, 0]];
// hojas de eucalipto: hoces largas que cuelgan, con la nervadura calada. Cada una entra solo si deja aire alrededor.
const ocupa: [number, number, number, number?][] = []; RAMAS.forEach((b, b0) => cada(41, (i) => ocupa.push([...en(b, i / 40), (b[3] + (b[4] - b[3]) * Math.sqrt(i / 40)) / 2 + 0.4, b0])));
colgados.forEach(({ q, p: [x, y], k }) => ocupa.push([x, y - 2, 3], ...(q === 'g' ? [[x, y + 18 * k, 15.5 * k]] : [[x, y + 7 * k, 11 * k], [x, y + 22 * k, 14 * k], [x, y + 33 * k, 12 * k]]) as V3[]));
SERP.forEach(([b, t, L]) => { const [x, y] = en(RAMAS[b], t); cada(Math.round(L / 6), (i) => ocupa.push([x, y + i * 6, 8.5])); }); cada(8, (i) => ocupa.push([-6 + i * 2, -34 + i * 8, 15]));
const hojas: string[] = [];
const brota = (b: number, t: number, giro: number, L: number) => { const R0 = RAMAS[b], [x, y] = en(R0, t), [u, v] = en(R0, Math.min(1.03, t + 0.03)), a0 = Math.atan2(v - y, u - x) + giro, dx = Math.cos(a0), dy = Math.sin(a0) + 0.35, m = Math.hypot(dx, dy), cx = dx / m, cy = dy / m, nx = -cy, ny = cx, comba = (giro > 0 ? -1 : 1) * 0.17 * L, w = L * 0.145, g0 = (R0[3] + (R0[4] - R0[3]) * Math.sqrt(t)) / 2;
  const q = (s: number, l: number): Pt => { const z = s * L, c = comba * 4 * s * (1 - s) + l; return [x + cx * z + nx * c, y + cy * z + ny * c]; }, ancho = (s: number) => w * Math.pow(Math.sin(Math.PI * Math.pow(s, 0.8)), 0.8);
  for (const s of [0.3, 0.45, 0.6, 0.75, 0.88, 1]) { const [X, Y] = q(s, 0), k = ancho(s) + 1.7; if (Math.abs(X) > 137 || Y < -177 || Y > -2) return; if (ocupa.some(([ox, oy, or, de]) => !(de === b && s < 0.5) && Math.hypot(ox - X, oy - Y) < or + (de === b ? k - 1 : k))) return; }
  for (const s of [0.16, 0.3, 0.45, 0.6, 0.75, 0.88, 1]) ocupa.push([...q(s, 0), ancho(s)]);
  const i0 = Math.max(0.02, (g0 - 1) / L), filo = [0.2, 0.36, 0.55, 0.76];
  hojas.push(curva([[...q(i0, -0.9), 1], ...filo.map((s): Nodo => q(s, -ancho(s))), [...q(1, 0), 1], ...filo.slice().reverse().map((s): Nodo => q(s, ancho(s))), [...q(i0, 0.9), 1]] as Nodo[]) + curva([[...q(0.3, 0), 1], q(0.5, -0.75), [...q(0.8, 0), 1], q(0.5, 0.75)] as Nodo[])); };
RAMAS.forEach((_, b) => { for (const g of [0.15, -0.5, 0.75]) brota(b, 1, g, 33); });
for (let i = 0; i < 5000; i++) { const b = Math.floor(r(0, 8.999)); brota(b, r(b < 5 ? 0.26 : 0.1, 0.98), (i % 2 ? 1 : -1) * r(0.45, 1.25), i < 1400 ? r(28, 35) : i < 3200 ? r(22, 28) : r(16, 22)); }
const serpentina = (x: number, y: number, L: number, amp: number, f: number) => pincelada(cada(11, (i) => { const t = i / 10; return [x + Math.sin(t * 9.4 + f) * amp * (0.5 + t * 0.6), y + L * t, i === 0 || i === 10 ? 2 : 6 + 1.8 * Math.cos(t * 9.4 + f)] as [number, number, number]; }));
// tronco con la mordida del hacha
const TRONCO: Nodo[] = [[-12, -222, 1], [10, -222, 1], [16, -160], [18, -62, 1], [0, -50, 1], [19, -40, 1], [21, -26], [30, -7, 1], [-31, -11, 1], [-22, -26], [-18, -90], [-16, -160]];
export default { order: 5, id: 'car-polo-yunza-2', name: 'La yunza (eucalipto)', style: 'Gráfico', occasion: 'Carnaval', product: 'polo', zone: 'espalda', base: '#b3202a',
  make: () => ({ layers: justas([
    ...[0, 1, 2].map((i) => pon(`Follaje ${i + 1}`, B, hojas.filter((_, k) => k % 3 === i), { holes: true })), pon('Ramas', B, ramas),
    pon('Serpentinas', A, SERP.map(([b, t, L, amp, f]) => { const [x, y] = en(RAMAS[b], t); return serpentina(x, y - 2, L, amp, f); })),
    pon('Pitas', A, colgados.map((c) => c.pita)), pon('Globos', A, colgados.filter((c) => c.q === 'g').map((c) => globo(c.p, c.k)), { holes: true }), pon('Baldes', A, colgados.filter((c) => c.q === 'b').flatMap((c) => balde(c.p, c.k, c.g))),
    ...girar([
      pon('Tronco', B, curva(TRONCO)),
      pon('Hacha, mango', B, pincelada([[38, -70, 6], [42, -46, 6.4], [50, -20, 6.6], [53, -4, 7], [55, 3, 8]])), pon('Hacha', A, curva([[4, -50.6, 1], [5, -62], [9, -71, 1], [20, -64.4], [31, -62.4, 1], [47, -62.4, 1], [48, -48, 1], [33, -46.6, 1], [23, -43], [13.6, -34, 1], [6.4, -41]])),
    ], -13, 44, 180),
    text('yo tumbé', { name: 'Frase 1', font: 'Anton', size: 38, color: A, x: -72, y: 104, maxW: 124 }), text('la yunza', { name: 'Frase 2', font: 'Anton', size: 38, color: A, x: -72, y: 146, maxW: 124 }),
    pon('Astillas', A, [[112, 96, 1.2, -30], [127, 110, 0.9, 20], [121, 128, 1, 60]].map(([x, y, k, g]) => curva(lleva([[-5, 0, 1], [0, -2.6], [6, 0, 1], [0, 2.4]], x, y, k, g)))),
  ]) }) };
