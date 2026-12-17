import { justas } from '../_taller/_justa';
import { cada, curva, pincelada, pon, type Nodo } from '../_taller/_b';
import { escala } from '../_taller/_navidad-escala';
import { BRILLOS, MODO, PANETON } from '../_taller/_navidad-masa';
// la frase es la masa: se infla, hace la copa y rebalsa el pirotín
const O = '#cfa449', C = '#f8f8f6';
const tope = (x: number) => 17.4 - 3 * (Math.abs(x) / 45) ** 4;
const molde: Nodo[] = [...cada(21, (i): Nodo => { const x = -32 + i * 3.2; return [x, tope(x) + (i % 2 ? 1.7 : 0), 1]; }), [27.4, 27.2, 1], [-27.4, 27.2, 1]];
const raja = (t: number) => { const a = 32 * t, b = 27.4 * t; return curva([[a - 0.8, tope(a) + 3.4, 1], [a + 0.8, tope(a) + 3.4, 1], [b + 0.7, 25.6, 1], [b - 0.7, 25.6, 1]]); };
export default { order: 7, id: 'temp-nav-gorro-paneton', name: 'Modo panetón', style: 'Tipográfico', occasion: 'Navidad', product: 'gorro', zone: 'frente', base: '#b3202a',
  make: () => ({ layers: justas(escala([
    pon('Pirotín', C, curva(molde) + cada(10, (i) => raja((i - 4.5) / 5)).join(''), { holes: true }),
    pon('Modo', O, MODO, { stroke: 0.5, strokeColor: O }), pon('Panetón', O, PANETON, { stroke: 0.5, strokeColor: O }),
    pon('Brillo de la masa', C, BRILLOS.map(([a, b, c]) => pincelada([[...a, 0.8], [...b, 1.4], [...c, 1]]))),
  ], 0.95, 0, 0)) }) };
