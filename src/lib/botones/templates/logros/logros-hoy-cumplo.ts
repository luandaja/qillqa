// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, shape, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- Cumpleaños ---------- */
const plantilla: Template = {
  order: 1,
  // estallido chicha a sangre sobre rayos; cada palabra de un color
  id: 'logros-hoy-cumplo', name: '¡Hoy cumplo!', style: 'Chicha', occasion: 'Cumpleaños',
  make: (s) => {
    const { round } = dims(s);
    const w = round ? 62 : 52; // en el círculo los dientes amarillos asoman en el borde
    const z = round ? 12.5 : 11, y = round ? 6.9 : 6.1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFF27A', b: '#FFE500', tile: 9 }),
      layers: [
        shape('estallido', w, { points: 22, inner: 0.84, fill: '#E4007C', rot: 6, name: 'Estallido' }),
        text('¡HOY', { font: 'Anton', size: z, color: '#FFE500', spacing: 0.3, y: -y, ...drop('#111111', 0.9) }),
        text('CUMPLO!', { font: 'Anton', size: z, color: '#FFFFFF', spacing: 0.3, y, ...drop('#111111', 0.9) }),
      ],
    };
  },
};

export default plantilla;
