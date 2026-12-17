import { arco, boton, cada, caja, curva, gota, hoja, linea, lleva, n, ov, pincelada, pon, type Layer, type Nodo } from '../_taller/_b';
// dos toritos de Pucará con su cruz, pegados con barro en el caballete del techo
const C = { crema: '#f5e6c4', sombra: '#dcc08d', oxido: '#a5441f', hondo: '#6d2812', teja: '#b9532f', tejaLuz: '#d27a4e', tejaSom: '#7f331f', negro: '#1d1020', rojo: '#cf2230' };
const CUERPO: Nodo[] = [[-9.2, -9.4], [-6.6, -11], [-3, -10.6], [0.4, -10.5], [3, -12], [4.8, -13.8], [6.4, -15.9], [8.4, -16.4], [10, -15.2], [12.2, -13.2], [13.2, -11.7], [12.6, -10.1], [10.8, -9.6], [9, -9.2], [8.6, -7], [8.1, -4.4], [7.9, 0.4, 1], [4, 0.4, 1], [3.4, -2.8], [0.4, -3.6], [-3, -3.4], [-4.2, -2.4], [-4.6, 0.4, 1], [-8.6, 0.4, 1], [-9.2, -3], [-10.1, -6.4]];
const PANZA: Nodo[] = [[-10, -6.6], [-6, -5.2], [0, -5], [5, -5.6], [8.7, -7.4], [8.1, -4.4], [7.9, 0.4, 1], [4, 0.4, 1], [3.4, -2.8], [0.4, -3.6], [-3, -3.4], [-4.2, -2.4], [-4.6, 0.4, 1], [-8.6, 0.4, 1], [-9.2, -3]];
const P = (x: number, y: number, k: number, g: number, p: number[][]) => pincelada(lleva(p.map(([a, b]): Nodo => [a, b]), x, y, k, g).map(([a, b], i) => [a, b, p[i][2] * k] as const));
const espiral = (cx: number, cy: number, r: number, s: number, a0: number) => cada(13, (i) => { const t = i / 12, a = a0 + s * t * 8.2, q = r * (1 - 0.86 * t); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q, 0.95 - 0.45 * t]; });
const torito = (x: number, y: number, k: number, g: number, N: string): Layer[] => { const q = (p: Nodo[]) => curva(lleva(p, x, y, k, g)), z = (...p: number[][][]) => p.map((e) => P(x, y, k, g, e)), b = (u: number, v: number, r: number, s = r) => { const [[X, Y]] = lleva([[u, v]], x, y, k, g); return ov(X, Y, r * k, s * k); };
  return [
    pon(`${N}, cuerno y oreja de atrás`, C.oxido, z([[9.2, -15.8, 1.5], [11, -17.8, 1.3], [11.4, -20.2, 0.9], [10.2, -22, 0.2]])),
    pon(`${N}`, C.crema, [q(CUERPO), ...z([[-8.6, -8.6, 1.6], [-10.6, -9.6, 1.4], [-11.3, -11.8, 1.3], [-9.9, -13.6, 1.2], [-7.9, -13, 1.3], [-7.6, -11.4, 1.8]])]),
    pon(`${N}, sombra`, C.sombra, [q(PANZA), q([[9.4, -9.4], [11.4, -10.7], [13.1, -11.6], [12.6, -10.1], [10.8, -9.6]])]),
    // asa en el lomo, cuernos, oreja
    pon(`${N}, cuerno`, C.oxido, [...z([[6.9, -15.8, 1.7], [5.6, -18, 1.5], [5.8, -20.4, 1.1], [7.4, -22.2, 0.2]]), ...z([[-2.4, -10.4, 1.1], [-1.6, -12.8, 1.1], [0.6, -12.6, 1.1], [1, -10.6, 1.1]]), q([[6.6, -15.2], [4.6, -16.4], [2.9, -15.6], [4, -14.2], [6.2, -14]])]),
    // pintura del ceramista: espiral en el anca, roseta en la paletilla, golilla en el cuello
    pon(`${N}, espirales`, C.oxido, [...z(espiral(-5.2, -6.9, 2.5, 1, -2.6), espiral(0.3, -7.2, 2.1, -1, 0.4)), ...z([[5.7, -14.2, 0.8], [7.6, -12, 1.1], [8.3, -9.4, 0.7]], [[4.1, -12.8, 0.7], [6, -10.4, 1], [6.3, -7.8, 0.6]], [[-8.4, -1, 0.9], [-6.6, -1.5, 1.1], [-4.8, -1, 0.9]], [[4.2, -1, 0.9], [6, -1.5, 1.1], [7.8, -1, 0.9]]), b(4.7, -5.4, 0.62), ...cada(7, (i) => b(4.7 + Math.cos(i * 0.8976) * 1.5, -5.4 + Math.sin(i * 0.8976) * 1.5, 0.48))]),
    pon(`${N}, ojo y hocico`, C.negro, [b(9.1, -14, 1.05), b(12.3, -12, 0.36, 0.3), ...z([[10.4, -10.5, 0.2], [11.6, -10.9, 0.5], [12.8, -10.7, 0.2]])]), pon(`${N}, brillo del ojo`, C.crema, b(9.4, -14.3, 0.36)), pon(`${N}, lengua`, C.rojo, z([[11.6, -10.5, 0.8], [12.6, -10, 0.9], [13.3, -10.6, 0.5]])),
  ]; };
// tejas de media caña: una hilera tapa a la de abajo
const fila = (y: number, corr: number) => cada(13, (i) => { const x = -39 + corr + i * 6.2; return `M${n(x - 2.75)} ${n(y - 9)}L${n(x + 2.75)} ${n(y - 9)}L${n(x + 3)} ${n(y)}Q${n(x)} ${n(y + 1.9)} ${n(x - 3)} ${n(y)}Z`; });
const brillo = (y: number, corr: number) => cada(13, (i) => { const x = -39 + corr + i * 6.2; return (i * 7 + Math.round(y)) % 5 === 0 ? '' : hoja([x - 1.2, y - 7.6], [x - 1.3, y + 0.3], 0.9, 0.06); });
const CY = 9.4, PANO = (w: number) => pincelada([[-4.1, -5.4, w], [-4.5, -9, w], [-3.6, -11.9, w], [0, -10.4, w], [3.6, -11.9, w], [4.5, -9, w], [4.2, -4.2, w]]);
export default { order: 41, id: 'peru-vec-marinera-2', name: 'Toritos en el techo', style: 'Ilustrado', occasion: 'Fiestas Patrias', fits: ['square', 'round', 'round37'],
  make: (s: any) => boton(s, '#233f86', () => [
    pon('Cerro', '#1a2f68', curva([[-40, 12, 1], [-40, 0], [-30, -3.4], [-19, -0.6], [-8, -6], [4, -3.4], [13, -8.4], [24, -4], [40, -7], [40, 12, 1]])),
    // techo, de abajo hacia arriba
    pon('Canales', C.tejaSom, caja(-40, CY, 80, 40)), ...[[33, 0], [26.6, 3.1], [20.2, 0]].flatMap(([y, c], i): Layer[] => [pon(`Tejas, hilera ${i + 1}`, C.teja, fila(y, c), { stroke: 0.45, strokeColor: C.hondo }), pon(`Tejas, hilera ${i + 1}, luz`, C.tejaLuz, brillo(y, c))]),
    pon('Líquenes', '#c9b26a', [[-13, 18.6], [-12.2, 19.6], [7, 23.8], [8, 24.6], [18.6, 18], [-21, 24.4], [-1, 29]].map(([x, y]) => ov(x, y, 0.5, 0.4))),
    // caballete
    pon('Barro del caballete', '#8a6a4a', curva([[-40, CY - 0.6, 1], [-26, CY - 1.1], [-14, CY - 2], [-4, CY - 1.2], [0, CY - 2.6], [4, CY - 1.2], [14, CY - 2], [26, CY - 1.1], [40, CY - 0.6, 1], [40, CY + 6.4, 1], [-40, CY + 6.4, 1]])),
    pon('Caballete', C.teja, cada(9, (i) => { const x = -38 + i * 8.6; return curva([[x, CY + 0.2], [x + 5, CY - 0.5], [x + 9.6, CY + 0.7, 1], [x + 9.9, CY + 4.8, 1], [x + 5, CY + 4.2], [x - 0.2, CY + 4.5, 1]]); }), { stroke: 0.45, strokeColor: C.hondo }), pon('Caballete, luz', C.tejaLuz, cada(9, (i) => { const x = -38 + i * 8.6; return hoja([x + 0.8, CY + 1.3], [x + 8.4, CY + 1.5], 0.9, 0.1); })),
    // cruz y banderita
    pon('Cruz', '#3b1c14', [caja(-0.95, -17.4, 1.9, 26), caja(-5.4, -12.2, 10.8, 1.9), ov(0, -17.6, 1.35), ov(-5.6, -11.25, 1.35), ov(5.6, -11.25, 1.35)]), pon('Banda de la cruz', C.rojo, PANO(2.7)), pon('Banda de la cruz, blanco', '#fbf3df', PANO(0.9)),
    ...torito(-15.6, CY - 1.4, 0.92, 2, 'Torito'), ...torito(14.8, CY - 1.4, 0.92, -1, 'Torito joven'),
    arco('felices fiestas', 23.6, 'arriba', { name: 'Frase', font: 'DM Serif Display', size: 6.4, color: C.crema, spacing: 0.15, maxW: 48 }),
  ] as Layer[]) };
