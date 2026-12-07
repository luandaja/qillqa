// retro: Retro, Varsity, Premios y Kawaii: soles setenteros, insignias de equipo, rosetas y caritas.
import { bg, dims, shape, text, type Template } from '../kit';
import { carita } from './_comun';

const plantilla: Template = {
  order: 9,
  // carita de flor festoneada, palabra en quechua
  id: 'kawaii-kusi', name: 'Kusi', style: 'Kawaii',
  make: (s) => {
    const { F } = dims(s);
    const k = F / 50;
    const w = 34 * k, cy = -4 * k;
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FF8FAB', b: '#FFD6E0', alpha: 0.45, tile: 9 }),
      layers: [
        shape('sello', w, { points: 12, inner: 0.84, fill: '#ffffff', stroke: 0.8, strokeColor: '#5B3A29', y: cy, name: 'Carita' }),
        ...carita(0, cy, 1.15 * k, '#5B3A29', '#FF8FAB'),
        text('¡KUSI!', { font: 'Titan One', size: 7.5 * k, color: '#5B3A29', spacing: 0.4, y: cy + w / 2 + 5 * k }),
      ],
    };
  },
};

export default plantilla;
