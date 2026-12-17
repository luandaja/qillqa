// Chupe de camarones: el caldo anaranjado de leche y ají con los camarones de río enteros encima, con sus tenazas; adentro, el
// huevo escalfado, la papa amarilla, la rueda de choclo, el queso en cubos y las hierbas. En plato hondo, que no se desborde.
import { loza, R, type Plato } from './_plato';
import { azar, cada, curva, hoja, n, ov, pincelada, pon, linea, type Layer, type Nodo } from '../_taller/_b';

const K = (c: string, w = 0.35) => ({ stroke: w, strokeColor: c });
const C = {
  caldo: '#eda24c', caldoHondo: '#a65a1a', crema: '#f7cd84', aceite: '#d2581f',
  camaron: '#cf3020', camaronLuz: '#ef7a4c', camaronHondo: '#6c160b',
  blanco: '#fffaf0', blancoHondo: '#c4b58e', yema: '#f2a51c',
  amarillo: '#f3cc48', amarilloHondo: '#a7801a',
  hierba: '#4f7f2b', hierbaHondo: '#2a4915',
};
type P = readonly [number, number];
type T = (p: P) => [number, number];
const va = (x: number, y: number, g: number, k = 1, espejo = false): T => { const a = (g * Math.PI) / 180, c = Math.cos(a) * k, s = Math.sin(a) * k; return ([u, v0]) => { const v = espejo ? -v0 : v0; return [x + u * c - v * s, y + u * s + v * c]; }; };

/* Un camarón de río visto desde arriba, con la cabeza hacia la izquierda y la cola que se recoge hacia abajo. */
const LOMO: [number, number, number][] = [[1.6, 0, 4.6], [3.6, 0.3, 4.5], [5.6, 1.1, 4.1], [7.2, 2.5, 3.5], [8.3, 4.3, 2.9], [8.6, 6.2, 2.2], [8.1, 7.8, 1.4]];
const camaron = (f: T, k: number) => {
  const pin = (p: [number, number, number][]) => pincelada(p.map(([x, y, w]) => [...f([x, y]), w * k] as [number, number, number]));
  const cuerpo = pin(LOMO);
  const cabeza = curva(([[-5.6, 0], [-4, -2.1], [-0.5, -2.6], [2.6, -2.1], [3.2, 0], [2.6, 2.1], [-0.5, 2.6], [-4, 2.1]] as P[]).map(f));
  const pico = hoja(f([-5.2, 0]), f([-7.8, -0.2]), 0.35 * k);
  const cola = [[6.4, 10.2], [8.4, 10.8], [10.2, 9.8]].map(([x, y]) => hoja(f([8.2, 7.4]), f([x, y]), 0.95 * k, 0, 0.6)).join('');
  const brazo = (s: 1 | -1) => pin([[-3, 1.8 * s, 1.2], [-6, 3.8 * s, 1.05], [-8.4, 4.8 * s, 1.1]]) + hoja(f([-8, 4.7 * s]), f([-12.8, 4.9 * s]), 1.45 * k, 0, 0.35) + hoja(f([-8.8, 5.7 * s]), f([-12.2, 6.8 * s]), 0.6 * k, 0);
  const anillos = LOMO.slice(1, 6).map(([x, y, w], i) => { const [a, b] = LOMO[i], [c, d] = LOMO[i + 2], l = Math.hypot(c - a, d - b), nx = -(d - b) / l, ny = (c - a) / l, h = w * 0.42; return hoja(f([x + nx * h, y + ny * h]), f([x - nx * h, y - ny * h]), 0.2 * k, 0.45 * k); }).join('');
  const luz = pin([[2, -0.9, 1.3], [4, -0.7, 1.3], [5.8, 0, 1.1], [7.2, 1.2, 0.8]]) + hoja(f([-3.6, -0.8]), f([1.4, -1.1]), 0.6 * k, 0.1);
  const antenas = [`M${f([-5.2, -0.8]).map(n).join(' ')}Q${f([-9.6, -2.4]).map(n).join(' ')} ${f([-11.6, -7.6]).map(n).join(' ')}`, `M${f([-5.2, 0.8]).map(n).join(' ')}Q${f([-10.4, -0.6]).map(n).join(' ')} ${f([-14.2, -3.2]).map(n).join(' ')}`];
  const ojos = ov(...f([-4.5, -1.6]), 0.5 * k) + ov(...f([-4.5, 1.6]), 0.5 * k);
  return { cuerpo, cabeza, pico, cola, brazos: brazo(1) + brazo(-1), anillos, luz, antenas, ojos };
};

export const PLATO: Plato = {
  id: 'chupe-de-camarones', nombre: 'Chupe de camarones', region: 'Arequipa', de: 'Arequipa',
  etiquetas: 'chupe, chupe de camarones, camarones, camarón de río, sopa, huevo, choclo, queso, picantería, arequipa, comida, plato',
  dibujo: () => {
    const r = azar(46), RC = 17.6;
    const cams = [camaron(va(-1.4, -8, -6, 0.94), 0.94), camaron(va(9.8, 3.4, 116, 0.92, true), 0.92)];
    const todos = (k: keyof ReturnType<typeof camaron>) => cams.map((c) => c[k]).flat() as string[];
    // rueda de choclo: la tusa al centro y los granos alrededor
    const CX = -10.4, CY = 3.4;
    const granos = cada(14, (i) => { const a = (i / 14) * Math.PI * 2; return ov(CX + Math.cos(a) * 3.5, CY + Math.sin(a) * 3.5, 1.15, 1.15); });
    const cubo = (x: number, y: number, g: number, s: number): [string, string] => { const f = va(x, y, g); return [curva([[...f([-s, -s]), 1], [...f([s, -s]), 1], [...f([s + 0.5, -s + 0.6]), 1], [...f([s + 0.5, s + 0.6]), 1], [...f([-s + 0.5, s + 0.6]), 1], [...f([-s, s]), 1]] as Nodo[]), curva([[...f([-s, -s]), 1], [...f([s, -s]), 1], [...f([s, s]), 1], [...f([-s, s]), 1]] as Nodo[])]; };
    const cubos = [cubo(3.6, 10.6, 12, 1.5), cubo(-4.2, 12.4, -20, 1.3), cubo(12.2, -6.8, 30, 1.3)];
    const hierbas: [number, number, number][] = [[-13, -4.6, 30], [-11.2, -6.6, -40], [6.4, 13.2, 80], [8.6, 12, 10], [14.4, 0.4, -60], [-2.6, 6.8, 120]];
    const huevo = curva(cada(16, (i): Nodo => { const a = (i / 16) * Math.PI * 2, q = 5.4 + [0.5, -0.3, 0.6, 0, -0.4, 0.4, 0.2, -0.5][i % 8]; return [-1.8 + Math.cos(a) * q * 1.1, 4.8 + Math.sin(a) * q * 0.9]; }));
    const capas: Layer[] = [
      ...loza(R, '#2f5d9e'),
      pon('Caldo', C.caldo, ov(0, 0, RC), K(C.caldoHondo)),
      pon('Caldo, crema', C.crema, [pincelada([[-12, -9, 0.3], [-6, -12.6, 1.4], [2, -13.8, 1.6], [9, -11.6, 1.2], [12.6, -8, 0.3]]), pincelada([[-14, 8, 0.3], [-9.6, 11.6, 1.2], [-4, 14.6, 1.3], [1, 15.4, 0.3]]), pincelada([[6, -2, 0.3], [9.6, -1.2, 1.1], [12.6, 2.6, 0.3]])]),
      pon('Caldo, aceite de ají', C.aceite, cada(20, () => { const a = r(0, 6.28), d = r(4, RC - 1.6); return ov(Math.cos(a) * d, Math.sin(a) * d, r(0.3, 0.75)); })),
      // papa amarilla y choclo
      pon('Papa amarilla', C.amarillo, curva([[7.2, -2.2], [9.8, -3.6], [12.6, -2.8], [13.6, 0], [12.4, 2.4], [9.4, 2.8], [7.2, 1.4]]), K(C.amarilloHondo)),
      pon('Papa, sombra', C.amarilloHondo, hoja([8.4, 2], [12.8, 1.4], 0.45, 0.2)),
      pon('Choclo, granos', C.amarillo, granos, K(C.amarilloHondo, 0.3)),
      pon('Choclo, tusa', C.crema, ov(CX, CY, 2.3), K(C.amarilloHondo, 0.3)),
      // huevo escalfado
      pon('Huevo', C.blanco, huevo, K(C.blancoHondo)),
      pon('Yema', C.yema, ov(-1.2, 4.2, 2.7, 2.5), K(C.amarilloHondo)),
      pon('Queso, costado', C.blancoHondo, cubos.map((c) => c[0])),
      pon('Queso en cubos', C.blanco, cubos.map((c) => c[1]), K(C.blancoHondo, 0.3)),
      pon('Hierbas', C.hierba, hierbas.map(([x, y, g]) => { const a = (g * Math.PI) / 180; return hoja([x - Math.cos(a) * 1.3, y - Math.sin(a) * 1.3], [x + Math.cos(a) * 1.3, y + Math.sin(a) * 1.3], 0.75); }), K(C.hierbaHondo, 0.25)),
      // los camarones encima de todo
      linea('Camarones, antenas', C.camaronHondo, 0.28, todos('antenas')),
      pon('Camarones, tenazas', C.camaron, todos('brazos'), K(C.camaronHondo)),
      pon('Camarones', C.camaron, [...todos('cuerpo'), ...todos('cola'), ...todos('pico')], K(C.camaronHondo)),
      pon('Camarones, cabeza', C.camaron, todos('cabeza'), K(C.camaronHondo)),
      pon('Camarones, luz', C.camaronLuz, todos('luz')),
      pon('Camarones, anillos', C.camaronHondo, todos('anillos')),
      pon('Camarones, ojos', C.camaronHondo, todos('ojos')),
    ];
    return capas;
  },
};
