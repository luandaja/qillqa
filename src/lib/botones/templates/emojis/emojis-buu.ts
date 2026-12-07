// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, frame, inside, onBand, type Template } from '../kit';

const plantilla: Template = {
  order: 11,
  // complementaria: fantasma blanco sobre naranja calabaza dentro del marco morado de Halloween
  id: 'emojis-buu', name: '¡Buu! (fantasma)', style: 'Kawaii', occasion: 'Halloween',
  make: (s) => {
    const fr = frame('halloween', { width: 8.5, gap: 'bottom', a: '#5E3A87' });
    const w = inside(s, fr);
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#F59A3E', b: '#F28C28', tile: 9 }),
      frame: fr,
      layers: [
        asset('fantasma', w.w * 0.8, { x: w.x, y: w.y, rot: -8 }),
        onBand(s, fr, '¡BUU!', 'bottom', { font: 'Titan One', size: 6, spacing: 1.2, color: '#F7E9C8' }),
      ],
    };
  },
};

export default plantilla;
