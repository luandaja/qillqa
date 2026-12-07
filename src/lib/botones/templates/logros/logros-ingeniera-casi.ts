// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, text, type Template } from '../kit';
import { drop, birrete } from './_comun';

const plantilla: Template = {
  order: 4,
  // papel milimetrado de ingeniería, birrete y la corrección a plumón
  id: 'logros-ingeniera-casi', name: 'Ingeniera (casi)', style: 'Varsity', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.1 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'cuadricula', a: '#9CC3E6', b: '#F5F0E1', tile: 6, alpha: 0.7 }),
      layers: [
        ...birrete(0, round ? -14 : -13, k * 0.95, '#13294B', '#C23A17'),
        text('INGENIERA', { font: 'Anton', size: round ? 12 : 10.3, color: '#13294B', spacing: 0.1, y: round ? 3 : 2.5, ...drop('#9CC3E6', 0.8) }),
        text('(casi)', { font: 'Permanent Marker', size: round ? 7.5 : 7, color: '#C23A17', x: round ? 8 : 7, y: round ? 15 : 14, rot: -8 }),
      ],
    };
  },
};

export default plantilla;
