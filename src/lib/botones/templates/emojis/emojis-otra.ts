// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, frame, inside, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 15,
  // complementaria: alien verde sobre violeta con cuadrícula neón; lima en el texto pixelado
  id: 'emojis-otra', name: '¡Otra! (gamer)', style: 'Chicha', occasion: 'Memes',
  make: (s) => {
    const fr = frame('neon', { a: '#46308C' });
    const w = inside(s, fr);
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#00AEEF', b: '#5B3A99', tile: 7, alpha: 0.3 }),
      frame: fr,
      layers: [
        asset('alien', w.w * 0.62, { x: w.x, y: w.y - w.r * 0.16 }),
        text('¡OTRA!', { font: 'Press Start 2P', size: 5, color: '#C8F000', spacing: 0.3, x: w.x, y: w.y + w.r * 0.66, ...drop('#2A1B5E', 0.6) }),
      ],
    };
  },
};

export default plantilla;
