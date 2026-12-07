// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, shape, text, type Template } from '../kit';

/* ---------- Deportes ---------- */
const plantilla: Template = {
  order: 7,
  // camiseta blanca con la franja roja en diagonal
  id: 'logros-vamos-peru', name: '¡Vamos Perú! (franja)', style: 'Consignas', occasion: 'Deportes',
  make: (s) => {
    const { round } = dims(s);
    const rot = 38;
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        shape('rect', 110, { h: round ? 34 : 32, rot, fill: '#D91023', name: 'Franja' }),
        text('¡VAMOS\nPERÚ!', { font: 'Anton', size: round ? 12.5 : 11.5, color: '#FFFFFF', spacing: 0.4, rot }),
      ],
    };
  },
};

export default plantilla;
