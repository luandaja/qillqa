import type { Layer } from '../../../botones/model';
import { drawing, shape } from '../../../botones/templates/kit';

/** Cajón peruano visto de frente y un poco de lado, de 14 × 18 a escala 1. */
export const cajonPeruano = (k: number, x: number, y: number, o: { rot?: number; tapa?: string; lado?: string; tinta?: string } = {}): Layer[] => {
  const { rot = 0, tapa = '#c9803f', lado = '#7d4420', tinta = '#2c130a' } = o;
  const at = { x, y, rot, group: 'cajon' };
  return [
    drawing('M4-9L7-7L7 9L4 8.6Z', [14, 18], { name: 'Costado del cajón', w: 14 * k, h: 18 * k, ...at, fill: lado }),
    drawing('M-7-9L4-9L4 8.6L-7 9Z', [14, 18], { name: 'Tapa del cajón', w: 14 * k, h: 18 * k, ...at, fill: tapa }),
    drawing('M-4.6 0A3.1 3.1 0 1 1 1.6 0A3.1 3.1 0 1 1-4.6 0Z', [14, 18], { name: 'Boca del cajón', w: 14 * k, h: 18 * k, ...at, fill: tinta }),
    ...([[-5.8, -7.8], [2.8, -7.8], [-5.8, 7.6], [2.8, 7.4]] as const).map(([dx, dy], i) => {
      const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
      return shape('circle', 0.9 * k, { name: `Tornillo ${i + 1}`, x: x + (dx * c - dy * s) * k, y: y + (dx * s + dy * c) * k, fill: tinta, group: 'cajon' });
    }),
  ];
};
