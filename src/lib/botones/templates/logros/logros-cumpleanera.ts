// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { type TextLayer } from '../../model';
import { bg, dims, frame, onBand, type Template } from '../kit';
import { look, fullPhoto } from './_comun';

const plantilla: Template = {
  order: 2,
  // foto en la ventana de serpentinas; «cumpleañera / oficial» en los tramos lisos
  id: 'logros-cumpleanera', name: 'Cumpleañera oficial (foto)', style: 'Fiesta', occasion: 'Cumpleaños',
  make: (s) => {
    const fr = frame('serpentinas', { width: 7.5, gap: 'both', b: '#E4007C', c: '#0072BC' });
    const { round } = dims(s);
    const band: Partial<TextLayer> = { font: 'Anton', size: 5.3, spacing: 0.3 };
    return {
      bg: bg({ a: '#E4007C' }),
      frame: fr,
      layers: [
        fullPhoto(s, { filter: look({ sat: 10 }) }),
        // en el cuadrado la baja 0,6 mm: la tilde de la Ñ queda dentro de la zona segura
        ((t) => (round ? t : { ...t, y: t.y + 0.6 }))(onBand(s, fr, 'CUMPLEAÑERA', 'top', band)),
        onBand(s, fr, 'OFICIAL', 'bottom', { ...band, color: '#0072BC' }),
      ],
    };
  },
};

export default plantilla;
