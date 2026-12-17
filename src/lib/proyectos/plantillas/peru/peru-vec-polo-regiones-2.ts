import { cada, linea, n, pincelada, pon } from '../_taller/_b';
// una sola línea: nace en la voluta de la ola, sube por los andenes y termina hecha hoja, cerca del cuello
const W = '#f8f8f6', A = '#f5c62c', G = 10.6;
const VOLUTA = cada(27, (i): [number, number, number] => { const t = i / 26, a = ((-520 + 432 * t) * Math.PI) / 180, r = 9 + 45 * t ** 1.25; return [-62 + Math.cos(a) * r * 0.98, 84 + Math.sin(a) * r, 3 + (G - 3) * Math.min(1, t * 2.2)]; });
const [X, Y] = VOLUTA[26], k = [18, 21];
// muros de andén, apenas echados hacia el cerro; cada uno un poco más angosto que el de abajo
let x = 108, y = 106, gradas = ''; for (const [ancho, alto] of [[31, 22], [29, 22], [28, 21], [27, 21], [25, 20]]) { x -= 3; y -= alto; gradas += `L${x} ${y}`; x -= ancho; gradas += `L${x} ${y}`; }
export default { order: 42, id: 'peru-vec-polo-regiones-2', name: 'De la ola a la hoja', style: 'Ilustrado', occasion: 'Fiestas Patrias', product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({ layers: [pon('Ola', W, pincelada(VOLUTA)), linea('Agua y andenes', W, G, `M${n(X)} ${n(Y)}C${n(X + 42)} ${n(Y - 5.6)} -2 122 58 124H92C106 124 110 118 108 106${gradas}C${x - 5} ${y - 26} ${x - 2} ${y - 46} -32 -62`),
    linea('Hoja', A, G, 'M-32 -62C-78 -112 -6 -152 104 -140C98 -84 30 -38 -32 -62C-4 -86 28 -106 62 -119')] }) };
