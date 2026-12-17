import { justas } from '../_taller/_justa';
import { hueco, n, ov, pon, text, type Layer } from '../_taller/_b';
// El lugar es la persona: su foto es el marcador de ubicación, clavado en medio del barrio. Debajo, la frase y a cuánto queda.
const R = '#ef4a32', K = '#f8ecd0';
// el barrio echado en el suelo: cuadras en damero girado, más chatas al fondo
const suelo = (x: number, y: number): [number, number] => { const a = 0.5, u = x * Math.cos(a) - y * Math.sin(a), v = x * Math.sin(a) + y * Math.cos(a), k = 1 + v * 0.0016; return [u * k * 0.97, 52 + v * 0.27 * k]; };
const manzana = (i: number, j: number, w = 25, h = 19) => { const x = i * 31 - 12.5, y = j * 25 - 9.5; return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(([a, b]) => suelo(a, b)); };
const CUADRAS = Array.from({ length: 121 }, (_, q) => [(q % 11) - 5, Math.floor(q / 11) - 5]).filter(([i, j]) => { const x = i * 31, y = j * 25; return Math.hypot(x / 122, y / 108) < 1 && !(i === 1 && j === 0) && !(i === 0 && j === 1); });
const trazo = (p: number[][]) => 'M' + p.map(([x, y]) => `${n(x)} ${n(y)}`).join('L') + 'Z';
// cabeza redonda y dos tangentes hasta la punta
const PIN = 'M-2.4 49.4L-60 -17A78 78 0 1 1 60 -17L2.4 49.4Q0 52.4 -2.4 49.4Z';
export default { order: 37, id: 'amor-foto-polo-lugar', name: 'Mi lugar favorito (foto)', style: 'Fotos', occasion: 'San Valentín', product: 'polo', zone: 'frente', base: '#24272b', tech: 'impreso',
  make: () => ({ layers: justas([
    pon('Barrio', '#5d6870', CUADRAS.map(([i, j]) => trazo(manzana(i, j)))),
    pon('Parque', '#6fae78', [trazo(manzana(1, 0)), trazo(manzana(0, 1))]),
    pon('Sombra del marcador', '#14161a', ov(13, 53.6, 22, 4.2)),
    pon('Marcador', R, PIN),
    { ...hueco('circle', 134, 0, -67, { filter: { contrast: 8 } }), w: 196, x: 13, y: -67, photo: '', muestra: 'viajera@432,560,440,330' },
    text('mi lugar favorito', { name: 'Frase', font: 'DM Serif Display', size: 33, color: K, y: 109, maxW: 244 }),
    text('Andrea, a 0 km', { name: 'Nombre', font: 'Space Grotesk Variable', weight: 700, size: 15, color: R, y: 137, maxW: 200 }),
  ] as Layer[]) }) };
