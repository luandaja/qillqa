// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, frame, onBand, type Template } from '../kit';
import { look, fullPhoto } from './_comun';

/* ---------- Graduación ---------- */
const plantilla: Template = {
  order: 3,
  // foto dentro de laureles, el logro en el tramo liso de abajo
  id: 'logros-lo-logre', name: '¡Lo logré! (laurel)', style: 'Premios', occasion: 'Graduación',
  make: (s) => {
    const fr = frame('laurel', { width: 7.5, gap: 'bottom', a: '#2A4F86' });
    return {
      bg: bg({ a: '#2A4F86' }),
      frame: fr,
      layers: [
        fullPhoto(s, { filter: look({ contrast: 8 }) }),
        onBand(s, fr, '¡LO LOGRÉ!', 'bottom', { font: 'Anton', size: dims(s).round ? 5.4 : 5, spacing: 0.5 }),
      ],
    };
  },
};

export default plantilla;
