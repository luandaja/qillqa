// emojis: Emojis: un emoji Fluent (o una pareja) es el héroe; tipografía corta y fuerte lo acompaña.
import { arc, asset, bg, dims, text, type Template } from '../kit';

const plantilla: Template = {
  order: 12,
  // análoga de cielo (celeste → crema de amanecer); cóndor negro y blanco, nevado de base, texto azul andino
  id: 'emojis-vuela-alto', name: 'Vuela alto (cóndor y nevado)', style: 'Andino', occasion: 'Día del Cusco',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'gradient', a: '#A9DBF0', b: '#FCE9C8', angle: 90 }),
      layers: [
        asset('montana-nevada', 54 * k, { x: -6 * k, y: 27 * k }),
        asset('condor', round ? 31 : 33, { x: 2, y: round ? 3.5 : -1, rot: -6 }),
        round
          ? arc(s, 'VUELA ALTO', 'top', { font: 'Anton', size: 8.5, color: '#1D3557', spacing: 0.6, inset: 6.5 })
          : text('VUELA ALTO', { font: 'Anton', size: 9, color: '#1D3557', spacing: 0.6, y: -18 }),
      ],
    };
  },
};

export default plantilla;
