import { boton, cada, caja, girar, hueco, linea, pincelada, pon, redonda, text, type Layer } from '../_taller/_b';
const AMBAR = '#f2a63b', W = 27, H = 18.4, Y = 13.1;
const hueca = (x: number, y: number) => redonda(x - 0.85, y - 0.6, 1.7, 1.2, 0.35);
const LUGAR = ['Foto de arriba, izquierda', 'Foto de arriba, derecha', 'Foto de abajo, izquierda', 'Foto de abajo, derecha'];
const tira = (y: number, n0: number, fotos: string[]): Layer[] => [
  pon(n0 === 24 ? 'Película de arriba' : 'Película de abajo', '#17120f', caja(-40, y - 12.4, 80, 24.8)),
  pon(n0 === 24 ? 'Perforación de arriba' : 'Perforación de abajo', '#f1e7d3', cada(26, (i) => hueca(-38 + i * 3.04, y - 11.1) + hueca(-38 + i * 3.04, y + 11.1))),
  ...fotos.map((f, i) => ({ ...hueco('rect', W, (i - 0.5) * (W + 1.5), y, { h: H, name: LUGAR[n0 - 24 + i] }), photo: '', muestra: '' + f })),
];
export default { order: 37, id: 'temp-foto-an-ocho', name: 'Lo mejor del año', style: 'Fotos', occasion: 'Año Nuevo',
  make: (s: any) => boton(s, '#f1e7d3', () => [
    ...girar([...tira(-Y, 24, ['amigas@570,550,640,400', 'pareja@420,540,640,400']), ...tira(Y, 26, ['bebe@580,480,640,400', 'familia@430,480,640,400'])], -7, -1, 0),
    // lápiz graso: una vuelta y pico, apretada y floja
    pon('Lápiz graso', '#e02a1f', pincelada([[3.5, 4.6, 0.5], [10, 1.4, 1.1], [20, 0.6, 1.4], [27.2, 5.4, 1.5], [27.6, 14.6, 1.2], [21.6, 21.4, 1.5], [10.6, 23.6, 1.6], [2.2, 20.4, 1.2], [0.6, 12, 1], [4.4, 3.4, 1.3], [13, -0.8, 1], [21, -1.8, 0.4]])),
    text('2026', { name: 'Año', font: 'Permanent Marker', size: 8.6, color: '#e02a1f', x: -13.6, y: 1.4, rot: -9, maxW: 22, outline: 1.1, outlineColor: '#17120f' }),
  ]) };
