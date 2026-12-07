// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 14,
  // análoga cálida: pierna dorada sobre mantel a cuadros rojo y crema; rojo vino para el texto
  id: 'emojis-domingo-pollito', name: 'Domingo de pollito (a la brasa)', style: 'Retro', occasion: 'Comida',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const wine = '#9B1B1F';
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadros', a: '#E63946', b: '#FFF4E6', tile: 9, alpha: 0.28 }),
      layers: [
        asset('pollo', 30 * k, { x: 3 * k, y: -2 * k, rot: -10 }),
        round
          ? arc(s, 'DOMINGO DE', 'top', { font: 'Archivo Black', size: 5, color: wine, spacing: 0.5 })
          : text('DOMINGO DE', { font: 'Archivo Black', size: 5, color: wine, spacing: 0.4, y: -19.5 }),
        text('POLLITO', { font: 'Shrikhand', size: round ? 7.5 : 8, color: wine, y: round ? 17 : 18, ...drop('#F2B705', 0.8) }),
      ],
    };
  },
};

export default plantilla;
