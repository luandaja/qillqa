import { asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado, repetir } from '../_piezas';

export default {
  order: 40,
  id: 'temp-vec-hal-dulces', name: 'A pedir dulces', style: 'Ilustrado', occasion: 'Halloween y Canción Criolla',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#3b1a63', b: '#e0622d', angle: 180 }),
      layers: [
        shape('circle', 36, { name: 'Luna', y: -7, fill: '#ffd98a' }),
        asset('telarana', 19, { name: 'Telaraña', x: round ? -18 : -21.6, y: round ? -18 : -21.6, opacity: 0.75 }),
        ...repetir('murcielago-icono', 'Murciélago', [[12.6, -16.4, 9, 10], [20.4, -9, 6, 18], [-9.4, -14.6, 5.6, -10]], { tint: '#240d3f' }),
        asset('fantasma', 13.4, { name: 'Fantasma', x: 18.4, y: 1.4, rot: 8 }),
        pintado('dibujo-gato', 21, ['#ffd98a', '#e0622d', '#240d3f'], { name: 'Gato', x: -14.4, y: 2.4 }),
        pintado('dibujo-calabaza', 20, ['#240d3f', '#ff8a2b', '#ff8a2b'], { name: 'Calabaza', x: 3.6, y: 5.4 }),
        shape('rect', 78, { name: 'Suelo', h: 28, y: 27.6, fill: '#240d3f' }),
        ...repetir('caramelo', 'Caramelo', [[-9.2, 14.6, 5.4, -20], [15.6, 14.6, 5.6, 24]]),
        asset('chupetin', 6.6, { name: 'Chupetín', x: 20.8, y: 12.4, rot: 10 }),
        text('¡A PEDIR DULCES!', { name: 'Frase', font: 'Titan One', size: round ? 4.9 : 5.8, color: '#ffb02e', y: round ? 20.6 : 22.4, maxW: round ? 35 : 48 }),
      ],
    });
  },
} satisfies Template;
