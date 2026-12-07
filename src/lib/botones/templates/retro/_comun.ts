// Ayudantes compartidos por las plantillas de «retro».
import type { Layer } from '../../model';
import { shape } from '../kit';

/** Carita kawaii: ojos con brillo, cachetes y sonrisa. `k` = escala (1 ≈ cara de 20 mm). */
export const carita = (cx: number, cy: number, k: number, ink: string, blush: string): Layer[] => [
  shape('circle', 4.4 * k, { h: 2.6 * k, x: cx - 7 * k, y: cy + 2.6 * k, fill: blush, name: 'Cachete' }),
  shape('circle', 4.4 * k, { h: 2.6 * k, x: cx + 7 * k, y: cy + 2.6 * k, fill: blush, name: 'Cachete' }),
  shape('circle', 3 * k, { x: cx - 4.6 * k, y: cy, fill: ink, name: 'Ojo' }),
  shape('circle', 3 * k, { x: cx + 4.6 * k, y: cy, fill: ink, name: 'Ojo' }),
  shape('circle', 1.1 * k, { x: cx - 4.1 * k, y: cy - 0.6 * k, fill: '#ffffff', name: 'Brillo' }),
  shape('circle', 1.1 * k, { x: cx + 5.1 * k, y: cy - 0.6 * k, fill: '#ffffff', name: 'Brillo' }),
  shape('arcoiris', 5 * k, { h: 2.5 * k, inner: 0.5, rot: 180, y: cy + 2.4 * k, fill: ink, name: 'Sonrisa' }),
];
