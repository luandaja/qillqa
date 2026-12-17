import { boton, cada, curva, hoja, n, pincelada, pon, text, type Layer, type Nodo } from '../../../proyectos/plantillas/_taller/_b';
// techo de barro visto de frente: cada teja es una media caña; el gato se hace teja encima de la cumbrera
const P = 5.1, teja = (x: number, y: number) => `M${n(x - P / 2)} ${n(y)}v5.4a${n(P / 2)} 2.9 0 0 0 ${P} 0v-5.4Z`;
const filas = [1.6, 8, 14.4, 20.8, 27.2], xs = (f: number) => cada(13, (i) => (i - 6) * P + (f % 2 ? 0 : P / 2));
const q = (...p: Nodo[]) => curva(p);
export default { order: 13, id: 'emojis-team-michi-2', name: 'Team michi (tejado)', style: 'Varsity', occasion: 'Mascotas',
  make: (s: any) => boton(s, '#f6e7c8', () => [
    pon('Sombra del techo', '#7c2f1a', `M-40 1.4h80v60h-80Z`),
    ...[...filas].reverse().flatMap((y, k) => { const f = filas.length - 1 - k; return [pon(`Hilera ${f + 1}`, f === 1 ? '#b24a26' : f % 2 ? '#bd5128' : '#c65c30', xs(f).map((x) => teja(x, y - 2)), { stroke: 0.55, strokeColor: '#7c2f1a' })]; }),
    pon('Lomo de las tejas', '#d97a48', filas.flatMap((y, f) => f === 1 ? [] : xs(f).map((x) => hoja([x - 1.2, y + 0.4], [x - 0.9, y + 4.6], 0.8, 0.12)))),
    // cumbrera
    pon('Cumbrera', '#c65c30', cada(9, (i) => { const x = (i - 4) * 8.4; return `M${n(x - 4.5)} 2.4c0 -2.6 0.6 -4 1.6 -4h6.4c1 0 1.4 1.4 1.4 4Z`; }), { stroke: 0.55, strokeColor: '#7c2f1a' }),
    pon('Gato', '#1c1416', [
      q([-19.4, 0.4, 1], [-20.2, -5], [-17.4, -12.4], [-11, -17], [-3, -18.2], [3.4, -15.8], [7.6, -11], [10, -5], [11, 0.4, 1]),
      q([6, -2.4], [4.9, -6], [5.2, -9.4], [6.4, -14.8, 1], [10, -12], [13.6, -12], [17.6, -14.4, 1], [18.4, -9], [18.6, -5.6], [17, -2], [14.4, -0.2], [9, -0.2]),
      pincelada([[-17, -2.4, 5.4], [-8, 0, 5], [3, 0.4, 4.4], [10, 0.2, 3.2]])]),
    pon('Gato, dibujo', '#c65c30', [pincelada([[-18, -7, 0.2], [-13.4, -3.8, 0.75], [-5, -2.5, 0.8], [3, -2.5, 0.7], [4.8, -3.8, 0.4], [4.2, -7, 0.6], [4.9, -10.4, 0.2]]), pincelada([[7.6, -6.2, 0.2], [8.8, -5.3, 0.7], [10, -6, 0.2]]), pincelada([[12.8, -6, 0.2], [14, -5.3, 0.7], [15.4, -6.2, 0.2]]), pincelada([[10.8, -3.5, 0.2], [11.5, -2.8, 0.9], [12.2, -3.5, 0.2]]), pincelada([[-12, -6.4, 0.2], [-11, -11, 0.75], [-5.6, -14.4, 0.2]])]),
    text('team michi', { name: 'Frase', font: 'JetBrains Mono', weight: 700, size: 5.8, spacing: P - 5.8 * 0.6, color: '#f6e7c8', y: 10.2, x: (P - 5.8 * 0.6) / 2, maxW: 51 }),
  ] as Layer[]) };
