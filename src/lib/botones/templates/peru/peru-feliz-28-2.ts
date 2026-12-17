import { boton, cada, n, penumbra, photo, pon, text, linea, type Layer, type Pt } from '../../../proyectos/plantillas/_taller/_b';
// cadeneta de papel: el hilo cuelga flojo y cada banderita va doblada encima y pegada, ninguna igual a la otra
const hilo = (t: number): Pt => { const x = -36 + 72 * t; return [x, -17.4 - 7.4 * (x / 36) ** 2 + x * 0.02]; };
// cada una: dónde, ancho, alto, cuánto se mece, cuánto se dobla la punta
const GIRO = [4, -5, 3, -3, 5, -2, 3, -5, 4], PUNTA = [0.5, -0.7, 0.6, -0.5, 0.7, -0.6, 0.5, 0.7, -0.5], B = GIRO.map((g, i) => [(i + 0.5) / 9, 6.6, [8.6, 9.1, 8.5, 9, 8.6, 9.1, 8.7, 9, 8.6][i], g, PUNTA[i]]);
const pieza = ([t, w, h, g, c]: number[]) => { const [x, y] = hilo(t), [x1, y1] = hilo(t + 0.01), a = Math.atan2(y1 - y, x1 - x) + (g * Math.PI) / 180 * 0.6, p = (u: number, v: number) => { const X = u * w + Math.sin(v * Math.PI) * c, Y = v * h; return `${n(x + X * Math.cos(a) - Y * Math.sin(a))} ${n(y + X * Math.sin(a) + Y * Math.cos(a))}`; };
  const tira = (u0: number, u1: number, v0 = 0, v1 = 1) => `M${cada(7, (i) => p(u0, v0 + ((v1 - v0) * i) / 6)).join('L')}L${cada(7, (i) => p(u1, v1 - ((v1 - v0) * i) / 6)).join('L')}Z`;
  return { roja: tira(-0.5, -0.167) + tira(0.167, 0.5), blanca: tira(-0.17, 0.17), doblez: tira(-0.5, 0.5, -0.06, 0.12), pliegue: `M${p(c > 0 ? 0.5 : -0.5, 0.45)}L${p(c > 0 ? 0.5 : -0.5, 1)}L${p(c > 0 ? 0.12 : -0.12, 1)}Z`, punta: `M${p(c > 0 ? 0.5 : -0.5, 0.74)}L${p(c > 0 ? 0.16 : -0.16, 0.8)}L${p(c > 0 ? 0.2 : -0.2, 1.01)}Z`, hueco: `M${p(c > 0 ? 0.51 : -0.51, 0.73)}L${p(c > 0 ? 0.51 : -0.51, 1.02)}L${p(c > 0 ? 0.2 : -0.2, 1.02)}Z` }; };
const P = B.map(pieza), une = (k: keyof (typeof P)[0]) => P.map((q) => q[k]);
export default { order: 6, id: 'peru-feliz-28-2', name: 'Veintiocho con tu foto', style: 'Fotos', occasion: 'Fiestas Patrias',
  make: (s: any) => boton(s, '#1c0a0a', () => [
    photo(66, { photo: '', muestra: 'amigas@500,448,350,130', y: 1 }), penumbra('#1a0a0c', 13, 40),
    linea('Hilo', '#f3e6cf', 0.45, 'M' + cada(33, (i) => hilo(i / 32).map(n).join(' ')).join('L')),
    pon('Papel rojo', '#cf2230', une('roja')), pon('Papel blanco', '#fbf5e8', une('blanca')), pon('Papel, caída', '#3a0a14', une('pliegue'), { opacity: 0.22 }), pon('Doblez sobre el hilo', '#5e0a16', une('doblez'), { opacity: 0.25 }),
    text('28', { name: 'Número', font: 'DM Serif Display', size: 22, color: '#fffaf0', x: -9, y: 14.2, maxW: 23 }),
    text('de julio', { name: 'Mes', font: 'DM Serif Display', size: 5.4, color: '#fffaf0', x: 12.6, y: 18.2, maxW: 15.4 }),
  ] as Layer[]) };
