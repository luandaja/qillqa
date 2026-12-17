import { bg, dims } from '../kit';
import { curva, hoja, lleva, ov, pincelada, pon, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// para 25 mm: la llama asoma desde abajo; solo orejas, flequillo y ojos
const C = '#f8ecd3', S = '#d9bd92', N = '#2a1512', F = '#e43a83';
export default { order: 6, id: 'mini-llama-2', name: 'Llama de cerca', style: 'Mini', occasion: 'Día del Cusco', fits: ['round37', 'round25'],
  make: (s: any) => { const k = dims(s).R / 14.2, q = (p: Nodo[], m = 1) => curva(lleva(p, 0, 0, k, 0, m)), dos = (p: Nodo[]) => q(p) + q(p, -1), P = (p: [number, number, number][], m = 1) => pincelada(p.map(([x, y, w]) => [x * k * m, y * k, w * k] as const)), O = (x: number, y: number, r: number, b = r) => ov(x * k, y * k, r * k, b * k);
    return { bg: bg({ a: '#9e1631' }), layers: [
      pon('Orejas', C, dos([[2.2, 0.6, 1], [2.4, -3.6], [4, -7.6], [5.6, -9.6], [5.2, -11.8, 1], [7.6, -10.4], [8.6, -7], [7.8, -3], [6.2, 1.2, 1]])), pon('Orejas por dentro', S, dos([[3.8, -0.4, 1], [4, -3.6], [5.6, -7], [6.6, -9], [7.1, -6.6], [6.5, -3], [5.2, 0.2, 1]])),
      pon('Cabeza', C, q([[-7.6, 18, 1], [-8, 9], [-7.2, 3.4], [-4.6, -0.4], [0, -1.4], [4.6, -0.4], [7.2, 3.4], [8, 9], [7.6, 18, 1]])),
      pon('Flequillo, sombra', S, [hoja([-3.4, 0.4].map((v) => v * k) as any, [-4.6 * k, 5 * k], 1.4 * k, 0.3), hoja([3.4 * k, 0.4 * k], [4.6 * k, 5 * k], 1.4 * k, -0.3), hoja([0, 0], [0.2 * k, 5.6 * k], 1.7 * k, 0.2)]), pon('Flequillo', C, [hoja([-1.8 * k, -1 * k], [-2.8 * k, 4.6 * k], 1.5 * k, 0.4), hoja([1.8 * k, -1 * k], [2.6 * k, 4.8 * k], 1.5 * k, -0.4), q([[-4.2, 0.8], [-3, -2.4], [0, -3.2], [3, -2.4], [4.2, 0.8], [2, 1.6], [0, 1.2], [-2, 1.6]])]),
      pon('Ojos', N, [O(-5, 7.4, 1.55, 1.7), O(5, 7.4, 1.55, 1.7), ...[1, -1].flatMap((m) => [P([[3.4, 6.4, 0.5], [5, 5.4, 0.7], [6.6, 6, 0.6], [8.2, 4.8, 0.15]], m), P([[6.4, 6.6, 0.5], [8.4, 6.4, 0.12]], m)])]), pon('Brillo', '#fff', [O(-4.5, 6.7, 0.48), O(5.5, 6.7, 0.48)]),
      pon('Hocico', S, q([[-2.6, 18, 1], [-2.6, 12.6], [0, 10.8], [2.6, 12.6], [2.6, 18, 1]])),
      // aretes de lana
      pon('Aretes', F, [1, -1].flatMap((m) => [P([[7.2, -2, 0.5], [8.9, -1.2, 0.5], [9.4, 0.4, 0.6]], m), P([[9.4, 0.2, 1.3], [9, 2.6, 1.1], [8.5, 4, 0.2]], m), P([[9.5, 0.2, 1.3], [9.7, 2.8, 1.1], [9.6, 4.4, 0.2]], m), P([[9.6, 0.2, 1.3], [10.6, 2.4, 1.1], [10.9, 3.8, 0.2]], m)])),
    ] }; } };
