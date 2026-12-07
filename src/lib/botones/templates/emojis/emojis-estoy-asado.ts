// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 2,
  // análoga cálida: cara roja sobre semitono coral; el negro y el rojo de la cara cierran la paleta (punk)
  id: 'emojis-estoy-asado', name: 'Estoy asado (cara furiosa)', style: 'Punk', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'semitono', a: '#FF8A65', b: '#FFF1E8', tile: 7, alpha: 0.55 }),
      layers: [
        asset('furioso', round ? 31 : 28, { y: round ? -11.5 : -10.5 }),
        text('ESTOY', { font: 'Archivo Black', size: 5, color: '#1A1A1A', spacing: 0.6, y: round ? 6.5 : 6, rot: -4 }),
        text('ASADO', { font: 'Anton', size: 12, color: '#1A1A1A', spacing: 0.4, y: round ? 18.5 : 17.5, rot: -4, ...drop('#E4002B', 0.9) }),
      ],
    };
  },
};

export default plantilla;
