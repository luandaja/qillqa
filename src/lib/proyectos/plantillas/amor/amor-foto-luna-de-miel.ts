import { arc, asset, bg, dims, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { girar, hueco } from '../_piezas';

export default {
  order: 32,
  id: 'amor-foto-luna-de-miel', name: 'Pasaje a la luna de miel', style: 'Fotos', occasion: 'Boda',
  make: (s) => {
    const { round } = dims(s);
    const novios = { name: 'Novios', font: 'Pacifico', size: 7.2, color: '#ffe9c7' };
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#f0785a', b: '#8a2f63', angle: 180 }),
      layers: [
        shape('circle', 22, { name: 'Sol', x: 14, y: -17, fill: '#ffd27a' }),
        shape('nube', 20, { name: 'Nube 1', x: -19, y: 15, fill: '#ffffff', opacity: 0.28 }),
        shape('nube', 16, { name: 'Nube 2', x: 23, y: 18.5, fill: '#ffffff', opacity: 0.28 }),
        ...girar([
          shape('rounded', 51, { name: 'Sombra', h: 27, x: 0.8, y: 1, fill: '#4b1740', opacity: 0.35 }),
          shape('rect', 50, { name: 'Pasaje', h: 27, fill: '#fff8ea' }),
          shape('rect', 50, { name: 'Franja', h: 5.6, y: -10.7, fill: '#1f5c73' }),
          text('LUNA DE MIEL', { name: 'Título', font: 'Archivo Black', size: 3.4, spacing: 0.5, color: '#fff8ea', y: -10.65 }),
          hueco('rect', 16, -15.2, 2.8, { h: 18.4 }),
          ...[-1, 1].map((k) => shape('circle', 4, { name: k < 0 ? 'Perforado izquierdo' : 'Perforado derecho', x: k * 25, y: 2.6, fill: k < 0 ? '#b64c5f' : '#b9505f' })),
          text('LIM', { name: 'Salida', font: 'Anton', size: 7.2, color: '#1f5c73', x: 0.6, y: -1.4 }),
          asset('avion-icono', 5, { name: 'Avión', tint: '#f0785a', x: 8.8, y: -1.3, rot: 45 }),
          text('CUZ', { name: 'Destino', font: 'Anton', size: 7.2, color: '#1f5c73', x: 17, y: -1.4 }),
          shape('rect', 25, { name: 'Línea', h: 0.4, x: 8.8, y: 4, fill: '#d9c9a8' }),
          text('12 JUN 2027', { name: 'Fecha', font: 'JetBrains Mono', weight: 700, size: 3.3, color: '#3a2a35', x: 8.8, y: 6.6 }),
          text('ASIENTOS 2A Y 2B', { name: 'Asientos', font: 'JetBrains Mono', weight: 700, size: 2.6, color: '#f0785a', x: 8.8, y: 10.4 }),
        ], -5, 0, round ? -1.5 : -2),
        round ? arc('round', 'Ana y José', 'bottom', { ...novios, size: 6.4, inset: 5.6 }) : text('Ana y José', { ...novios, size: 8.4, y: 21 }),
      ],
    });
  },
} satisfies Template;
