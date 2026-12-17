import { boton, cada, caja, linea, n, ov, pincelada, pon, text } from '../../../proyectos/plantillas/_taller/_b';
// afiche de paredón en tres tintas planas, con el arpa andina parada: columna labrada, clavijero en S y caja ancha de duelas con sus bocas
const K = 0.305, X = 0.8, Y = -22.4, x = (u: number) => X + u * K, y = (v: number) => Y + v * K, P = (u: number, v: number) => `${n(x(u))} ${n(y(v))}`, ROSA = '#e4007c', B = '#ffffff';
const CAJA = `M${P(52, 17)}L${P(62, 15)}C${P(72, 44)} ${P(77, 72)} ${P(76, 97)}L${P(64, 106)}L${P(34, 106)}L${P(0, 90)}Z`;
// clavijero: alto en la columna, baja en S y cae en la punta de la caja
const S = (t: number): [number, number] => { const q = [[6, 7], [24, -10], [30, 25], [60, 17]], u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; return [b.reduce((s, w, i) => s + w * q[i][0], 0), b.reduce((s, w, i) => s + w * q[i][1], 0)]; };
const pinc = (p: [number, number, number][]) => pincelada(p.map(([u, v, w]) => [x(u), y(v), w * K] as const));
const cuerdas = cada(12, (i) => { const [u, v] = S(0.13 + i * 0.066), b = u - 1.5, f = 92 - ((b - 12) / 45) * 74; return `M${P(u, v)}L${P(b, f)}`; });
export default { order: 3, id: 'chicha-gran-baile-2', name: 'Gran baile (arpa)', style: 'Chicha',
  make: (s: any) => boton(s, ROSA, () => [ pon('Franja negra', '#17101c', caja(-40, -40, 80, 29)), pon('Franja naranja', '#ff6a13', caja(-40, 8.6, 80, 32)),
    pon('Caja del arpa', B, CAJA), linea('Duelas', ROSA, 0.45, [`M${P(55, 17)}L${P(34, 106)}`, `M${P(59, 16)}L${P(56, 106)}`]),
    linea('Cuerdas', B, 0.3, cuerdas), pon('Bocas', ROSA, [ov(x(17.4), y(80), 1.15, 1.4), ov(x(31), y(84), 1.15, 1.5), ov(x(36.4), y(59), 0.7, 0.95)]), linea('Cuerdas sobre la caja', ROSA, 0.4, `M${P(54, 20)}L${P(13, 95)}`),
    pon('Columna y clavijero', B, [`M${P(1.6, 0)}L${P(10, 0)}L${P(9.4, 8)}L${P(7.4, 102)}L${P(-1, 102)}L${P(2.6, 8)}Z`, pinc(cada(9, (i) => { const [u, v] = S(i / 8); return [u, v, 8 - Math.abs(i - 4) * 0.1] as [number, number, number]; }))]), pon('Patas', B, [pinc([[40, 104, 5], [38, 109, 4]]), pinc([[66, 102, 5], [70, 108, 4]])]),
    text('GRAN', { name: 'Línea 1', font: 'Anton', size: 8.6, color: '#d8f01f', x: -11, y: -16.2, maxW: 18 }), text('BAILE', { name: 'Línea 2', font: 'Anton', size: 11.6, color: '#d8f01f', x: -13.4, y: -1.2, maxW: 23 }),
    text('12 DIC', { name: 'Fecha', font: 'Anton', size: 12.8, color: '#17101c', y: 19.9, maxW: 36.5 }) ]) };
