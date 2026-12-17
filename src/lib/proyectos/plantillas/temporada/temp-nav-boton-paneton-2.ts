import { arco, azar, boton, cada, curva, ov, pon, text, type Layer, type Nodo } from '../_taller/_b';
import { escala } from '../_taller/_navidad-escala';
import { tajada } from '../_taller/_navidad-paneton';
// queda una tajada en el papel, y todos la están mirando
const r = azar(12), CY = 8, A = 23.4, B = 8.2, K = 34;
const pliegue = (i: number, a: number, b: number, y: number): [number, number] => { const t = (i / K) * Math.PI * 2; return [Math.cos(t) * a, y + Math.sin(t) * b]; };
const migas = cada(16, () => { const t = r(0, 6.28), q = r(0.5, 0.74), x = Math.cos(t) * A * q, y = CY + 2.6 + Math.sin(t) * B * q; return Math.abs(x + 1) < 11 && y < CY + 4 ? '' : ov(x, y, r(0.3, 0.8), r(0.25, 0.55)); });
export default { order: 2, id: 'temp-nav-boton-paneton-2', name: 'El último pedazo', style: 'Ilustrado', occasion: 'Navidad',
  make: (s: any) => boton(s, '#0f5c63', () => [...escala([
    pon('Sombra', '#0a4248', ov(1, CY + 4.6, 25.4, 8.6)),
    pon('Papel, pared', '#a8783c', curva(cada(K * 2, (i): Nodo => [...pliegue(i / 2, i % 2 ? A : A * 0.968, i % 2 ? B : B * 0.95, CY), 1] as Nodo))),
    pon('Papel, pliegues', '#8a5d29', cada(K, (i) => { const a = pliegue(i, A * 0.97, B * 0.96, CY), b = pliegue(i + 0.5, A, B, CY), c = pliegue(i + 0.5, A * 0.82, B * 0.8, CY + 2.2), d = pliegue(i, A * 0.8, B * 0.78, CY + 2.2); return curva([[...a, 1], [...b, 1], [...c, 1], [...d, 1]] as Nodo[]); })),
    pon('Papel, fondo', '#c9985a', ov(0, CY + 2, A * 0.82, B * 0.8)),
    pon('Sombra de la tajada', '#8a5d29', curva([[-9, CY + 3.4], [6, CY + 1.2], [17.6, CY + 1.4], [15, CY + 4.6], [2, CY + 6.6], [-8, CY + 6]])),
    ...tajada(-2.4, -7, 1.18, 0),
    pon('Migas', '#f6c64e', migas), pon('Pasa suelta', '#45192b', [ov(-15.4, CY + 2.2, 1.1, 0.7)]),
  ] as Layer[], 0.86, 0, -0.6),
    arco('ya no quería, pero quedaba uno', 23.4, 'abajo', { name: 'Frase', font: 'Fraunces Variable', weight: 900, size: 4.9, color: '#ffe9b8', maxW: 66 }),
  ] as Layer[]) };
