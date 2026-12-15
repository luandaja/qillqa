import { arc, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

export default {
  order: 31,
  id: 'amor-foto-flores-amigas', name: 'Amigas en flor (2 fotos)', style: 'Fotos', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    const letra = { name: 'Frase', font: 'Shrikhand', size: 7, color: '#fff3d6', shadowX: 0.5, shadowY: 0.6, shadowBlur: 0, shadowColor: '#0c3f3b' };
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#2a8a7c', b: '#1c6f66', pattern: 'ondas', tile: 9, alpha: 0.6 }),
      layers: [
        ...repetir('hoja', 'Hoja', [[-21, 12.5, 11, 150], [-2.5, 12.5, 10, 60], [22, 12.5, 10, 40], [3.5, -20.5, 10, -20]], { tint: '#9fce8a' }),
        shape('flor', 31, { name: 'Pétalos 1', points: 8, inner: 0.62, fill: '#f58fa8', x: -12.2, y: -7.6 }),
        hueco('circle', 20.5, -12.2, -7.6, { name: 'Foto 1', stroke: 1.8, color: '#ffd24a' }),
        shape('flor', 30, { name: 'Pétalos 2', points: 8, inner: 0.62, fill: '#f7913d', x: 12.6, y: -4.6 }),
        hueco('circle', 19.5, 12.6, -4.6, { name: 'Foto 2', stroke: 1.8, color: '#fff3d6' }),
        round ? { ...arc('round', 'Amigas siempre', 'bottom', { ...letra, size: 6.2, inset: 5.4 }) } : text('Amigas siempre', { ...letra, size: 7.6, y: 22.3, maxW: 52 }),
      ],
    });
  },
} satisfies Template;
