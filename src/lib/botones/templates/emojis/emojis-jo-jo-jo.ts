// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, frame, inside, onBand, type Template } from '../kit';

const plantilla: Template = {
  order: 9,
  // complementaria: gorro rojo y barba blanca sobre menta, marco de acebo (verde + rojo)
  id: 'emojis-jo-jo-jo', name: '¡Jo jo jo! (Papá Noel)', style: 'Fiesta', occasion: 'Navidad',
  make: (s) => {
    const fr = frame('acebo', { width: 8.5, gap: 'bottom' });
    const w = inside(s, fr);
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#BFE3C8', b: '#D8F0DE', tile: 8 }),
      frame: fr,
      layers: [
        asset('papa-noel', w.w * 0.9, { x: w.x, y: w.y - w.r * 0.04 }),
        onBand(s, fr, '¡JO JO JO!', 'bottom', { font: 'Anton', size: 6, spacing: 0.8, color: '#C1121F' }),
      ],
    };
  },
};

export default plantilla;
