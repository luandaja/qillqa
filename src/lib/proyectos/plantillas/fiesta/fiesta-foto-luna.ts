import { bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

export default {
  order: 36,
  id: 'fiesta-foto-luna', name: 'Llegó de la luna', style: 'Fotos', occasion: 'Baby shower',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#22305e', b: '#5c6bab', angle: 180 }),
      layers: [
        shape('circle', 42, { name: 'Luna', x: -2.6, y: -5.4, fill: '#ffe3a1' }),
        ...([[-20, -8, 2.6], [-18.6, 1, 3.4], [-19.4, -14.6, 1.8]] as const).map(([x, y, d], i) => shape('circle', d, { name: `Cráter ${i + 1}`, x, y, fill: '#f5cd7c' })),
        hueco('circle', 31.6, 2.4, -6.6, { stroke: 1.4, color: '#ffffff' }),
        ...repetir('estrella-icono', 'Estrella', [[22, -15, 3.6, 12], [-21.6, -17.4, 2.6], [24, -2, 2.4, 20], [14, -24.4, 2.4]], { tint: '#ffe3a1' }),
        shape('nube', 25, { name: 'Nube derecha', x: 17, y: 11.4, fill: '#ffffff' }),
        shape('nube', 22, { name: 'Nube izquierda', x: -17.4, y: 12.4, fill: '#ffffff' }),
        shape('rect', 72, { name: 'Cielo de nubes', h: 26, y: 26.6, fill: '#ffffff' }),
        text('Mateo', { name: 'Nombre', font: 'Pacifico', size: round ? 8.4 : 9.4, color: '#22305e', y: round ? 17.4 : 18, maxW: 40 }),
        text('3,2 kg · 50 cm · 12.03.27', { name: 'Datos', font: 'Fredoka Variable', weight: 700, size: 3.2, color: '#5c6bab', y: round ? 23.9 : 25, maxW: round ? 30 : 46 }),
      ],
    });
  },
} satisfies Template;
