import { asset, bg, dims, ring, shape, text, type Template } from '../../../botones/templates/kit';
import { enCara } from '../_cara';
import { hueco, repetir } from '../_piezas';

export default {
  order: 32,
  id: 'fiesta-foto-quince', name: 'Mis quince', style: 'Fotos', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    return enCara(s, {
      bg: bg({ kind: 'gradient', a: '#d9a3c7', b: '#6d3a7c', angle: 180 }),
      layers: [
        ...repetir('destello-4', 'Destello', [[-21, -11, 6], [20.5, 14, 5, 20], [-22, 12, 4.4]], { tint: '#fff1d6' }),
        ring('circle', 35.6, 0.5, '#f6d894', { name: 'Aro fino', y: -5.6 }),
        hueco('circle', 31, 0, -5.6, { stroke: 1.8, color: '#f6d894' }),
        asset('corona-icono', 15, { name: 'Corona', tint: '#f6d894', y: -22.6 }),
        ...repetir('mariposa-icono', 'Mariposa', [[18.2, -12.4, 11, 28], [-18.6, 2.6, 9, -32], [21.4, 1.4, 6.4, 40]], { tint: '#ffffff' }),
        shape('rect', 72, { name: 'Banda', h: 22, y: 24.2, fill: '#54296a' }),
        shape('rect', 72, { name: 'Filete', h: 0.7, y: 13.4, fill: '#f6d894' }),
        text('Mis quince', { name: 'Título', font: 'Pacifico', size: round ? 7.4 : 8, color: '#ffffff', y: 18.2 }),
        text('VALENTINA', { name: 'Nombre', font: 'Bebas Neue', size: 3.6, spacing: 1.2, color: '#f6d894', x: 0.5, y: round ? 24.9 : 25.4, maxW: 26 }),
      ],
    });
  },
} satisfies Template;
