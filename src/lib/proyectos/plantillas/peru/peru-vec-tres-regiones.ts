import { asset, bg, drawing, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { pintado, repetir } from '../_piezas';

export default {
  order: 40,
  id: 'peru-vec-tres-regiones', name: 'Costa, sierra y selva', style: 'Ilustrado', occasion: 'Fiestas Patrias', fits: ['square', 'round', 'round37'],
  make: (s) => enCara(s, {
      bg: bg({ kind: 'solid', a: '#9bd9e6' }),
      layers: [
        // sierra, arriba
        asset('sol', 11, { name: 'Sol', x: -15.4, y: -17.4, group: 'sierra' }),
        drawing('M-36 12L-36 2L-24 -8L-16 0L-4 -13L8 1L17 -9L36 8L36 12Z', [72, 25], { name: 'Nevados', y: -10.6, fill: '#6c4f8c', group: 'sierra' }),
        drawing('M-4 -13L-9.6 -6.8L-6 -7.6L-3.4 -5.4L-0.6 -7.6L2 -6ZM17 -9L12.4 -4L16 -5L18.6 -3.4L22.2 -4.6ZM-24 -8L-27.6 -5L-24 -5.4L-21 -5Z', [72, 26], { name: 'Nieve', y: -10.1, fill: '#ffffff', group: 'sierra' }),
        asset('condor', 11, { name: 'Cóndor', x: 9.4, y: -22.6, rot: -8, group: 'sierra' }),
        pintado('dibujo-llama', 15.4, ['#2a1a3a', '#e6334f', '#fff6e6'], { name: 'Llama', x: 14, y: -11, group: 'sierra' }),
        // costa, abajo a la izquierda
        shape('rect', 40, { name: 'Mar', h: 36, x: -20, y: 20, fill: '#1c86b8', group: 'costa' }),
        ...[8.6, 13.6, 18.6, 23.6].map((y, i) => shape('ola', 34, { name: `Ola ${i + 1}`, h: 2.6, x: -17, y: y + 1.4, fill: '#7fd0e6', opacity: 0.8, group: 'costa' })),
        asset('pescado', 10.4, { name: 'Pescado', x: -7.8, y: 15, flip: true, group: 'costa' }),
        shape('semicirculo', 13, { name: 'Islita', h: 4, x: -19, y: 20.6, fill: '#f6d68a', group: 'costa' }),
        asset('palmera', 12, { name: 'Palmera', tint: '#0b3a4a', x: -19, y: 14, group: 'costa' }),
        // selva, abajo a la derecha
        shape('rect', 40, { name: 'Selva', h: 36, x: 20, y: 20, fill: '#1f7a4a', group: 'selva' }),
        ...repetir('hoja', 'Hoja', [[5.4, 21.4, 10, 60], [22.8, 9.4, 10, -20], [20.4, 18.6, 9, 30], [12.6, 24, 9, 10], [4.6, 11, 7, 80]], { tint: '#4fb56c', group: 'selva' }),
        asset('loro', 12.6, { name: 'Loro', x: 12.6, y: 13.6, group: 'selva' }),
        shape('rect', 1.2, { name: 'Límite', h: 36, y: 20, fill: '#ffffff' }),
        shape('rect', 78, { name: 'Filete de la franja', h: 14, fill: '#ffffff' }),
        shape('rect', 78, { name: 'Franja', h: 12, fill: '#d91023' }),
        text('PERÚ', { name: 'Palabra', font: 'Alfa Slab One', size: 8.6, spacing: 2.4, color: '#ffffff', x: 1.2, y: 0.9 }),
      ],
    }),
} satisfies Template;
