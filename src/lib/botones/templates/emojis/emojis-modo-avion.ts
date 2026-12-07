// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, dims, frame, inside, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 6,
  // complementaria: avión azul-gris sobre durazno, dentro de un sello postal; azul profundo para el texto
  id: 'emojis-modo-avion', name: 'Modo avión (sello postal)', style: 'Retro', occasion: 'Memes',
  make: (s) => {
    const fr = frame('sello', { b: '#1D4E89', c: '#E07A5F' });
    const w = inside(s, fr);
    const { round } = dims(s);
    const blue = '#1D4E89';
    return {
      bg: bg({ a: '#FFE0C7' }),
      frame: fr,
      layers: [
        asset('avion', round ? 24 : 21, { x: w.x, y: w.y + (round ? -10 : -9.5) }),
        text('MODO', { font: 'Archivo Black', size: 4.9, color: blue, spacing: 1, x: w.x, y: w.y + (round ? 4.5 : 4) }),
        text('AVIÓN', { font: 'Anton', size: round ? 10 : 8.5, color: blue, spacing: 0.5, x: w.x, y: w.y + (round ? 15 : 12.8), ...drop('#F4A48A', 0.8) }),
      ],
    };
  },
};

export default plantilla;
