import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado, repetir } from '../_piezas';

const ROJO = '#d91023', TINTA = '#2a0f14';
const banderin = (pares: number) => Array.from({ length: 9 }, (_, i) => {
  if (i % 2 !== pares) return '';
  const x = -32 + i * 8, y = (t: number) => -4 + 7 * (1 - (t / 32) ** 2);
  return `M${x - 3.6} ${y(x - 3.6).toFixed(1)}L${x + 3.6} ${y(x + 3.6).toFixed(1)}L${x} ${(y(x) + 7).toFixed(1)}Z`;
}).join('');

export default {
  order: 41,
  id: 'peru-vec-marinera', name: 'Marinera del 28', style: 'Ilustrado', occasion: 'Fiestas Patrias', fits: ['square', 'round', 'round37'],
  make: (s) => {
    const { round } = dims(s);
    const frase = { name: 'Frase', font: 'Alfa Slab One', size: 5.8, color: '#ffffff' };
    return enCara(s, {
      bg: bg({ kind: 'solid', a: '#fbe6c4' }),
      layers: [
        shape('circle', 40, { name: 'Sol', y: -2, fill: '#f7b733' }),
        ...repetir('destello-4', 'Destello', [[-20.4, -6, 5.4], [21, -2, 5, 20]], { tint: ROJO }),
        drawing(banderin(0), [72, 24], { name: 'Banderines rojos', y: -24.4, fill: ROJO, group: 'banderines' }),
        drawing(banderin(1), [72, 24], { name: 'Banderines blancos', y: -24.4, fill: '#ffffff', group: 'banderines' }),
        shape('rect', 78, { name: 'Pista', h: 28, y: 27.4, fill: ROJO }),
        shape('rect', 78, { name: 'Filete', h: 1.2, y: 14.4, fill: '#ffffff' }),
        pintado('dibujo-torito-pucara', 14.6, [TINTA, ROJO, '#ffffff'], { name: 'Torito', x: -17.4, y: 8.4 }),
        pintado('dibujo-marinera', 34, [TINTA, ROJO, '#ffffff'], { name: 'Marinera', x: 2.4, y: -1.6 }),
        pintado('dibujo-picarones', 12.4, [TINTA, '#d98a2b', '#ffffff'], { name: 'Picarones', x: 19, y: 10.6 }),
        text('¡FELICES FIESTAS!', { ...frase, y: round ? 19.6 : 21.8, maxW: round ? 39 : 50 }),
      ],
    });
  },
} satisfies Template;
