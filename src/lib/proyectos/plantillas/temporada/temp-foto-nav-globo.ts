import { bg, dims, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

const NIEVE = [[-13, -14, 1.3], [-7, -19, 1], [4, -17.4, 1.4], [12, -13, 1.1], [15.6, -5, 1.3], [-16, -4.6, 1.2], [-11.6, -7.4, 0.9], [9, -20.4, 0.9], [13, 1.6, 1], [-14.6, 2.6, 1.1], [-2, -21.6, 1.1]] as const;

export default {
  order: 31,
  id: 'temp-foto-nav-globo', name: 'Bola de nieve', style: 'Fotos', occasion: 'Navidad',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'pattern', a: '#c5e3ea', b: '#1d5c73', c: '#ffffff', pattern: 'estrellas', alpha: 0.22, tile: 9 }),
      layers: [
        shape('circle', 41.6, { name: 'Vidrio', y: -6, fill: '#e6f5f8' }),
        hueco('circle', 37.6, 0, -6, { stroke: 1, color: '#ffffff' }),
        // la nieve del fondo va recortada por el mismo círculo del vidrio
        drawing('M-16.8 2C-11-2.4-6-1.2-1 0.4C5 2.4 10-3 16.8 1.2A18.4 18.4 0 0 1-16.8 2Z', [33.6, 20], { name: 'Nieve', y: 2.4, fill: '#ffffff' }),
        ...repetir('pino', 'Pino', [[-13.4, 2, 9.4], [-8.4, 4, 6.6], [13.2, 2.4, 8.6]], { tint: '#1f7a5c' }),
        ...NIEVE.map(([x, y, d], i) => shape('circle', d * 1.2, { name: `Copo ${i + 1}`, x, y, fill: '#ffffff' })),
        drawing('M-13.6-16C-8-20.4-2-20.6-1-19.8C-0.4-18.8-7-18-11.6-13.6C-15.4-9.8-16-5-17-5.2C-18-5.4-18-12-13.6-16Z', [36, 42], { name: 'Brillo', y: -6 + 6.2, x: 0.4, fill: '#ffffff', opacity: 0.7 }),
        drawing('M-15-6L15-6L19 6L-19 6Z', [38, 12], { name: 'Base', y: 18.4, fill: '#c8202f' }),
        shape('rounded', 33, { name: 'Aro de la base', h: 3.6, y: 12.6, fill: '#ffd35c' }),
        text('Navidad 2026', { name: 'Frase', font: 'Pacifico', size: round ? 5 : 5.4, color: '#ffffff', y: 18.8, maxW: 31 }),
      ],
    });
  },
} satisfies Template;
