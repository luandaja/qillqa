// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, ring, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 6,
  // roseta: sello festoneado con costura y cinta a sangre
  id: 'premio-roseta', name: '1.er puesto', style: 'Premios',
  make: (s) => {
    const { F } = dims(s);
    const k = F / 50;
    const w = 36 * k, cy = -5 * k;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F3E1B6', b: '#FFF8E7', tile: 6 }),
      layers: [
        shape('sello', w, { points: 20, inner: 0.9, fill: '#E9C46A', y: cy, name: 'Sello' }),
        ring('circle', w * 0.76, 0.6, '#8E1028', { dash: 1, y: cy, name: 'Costura' }),
        text('1.er', { font: 'Abril Fatface', size: 12 * k, color: '#8E1028', y: cy - 1 * k }),
        shape('cinta', F * 1.12, { h: F * 0.34, y: 15 * k, fill: '#8E1028', name: 'Cinta' }),
        text('PUESTO', { font: 'Alfa Slab One', size: 5.4 * k, color: '#FFF8E7', spacing: 0.5, y: 15 * k - F * 0.34 * 0.125 }),
      ],
    };
  },
};

export default plantilla;
