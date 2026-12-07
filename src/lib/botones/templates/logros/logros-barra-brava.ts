// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, frame, inside, onBand, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 8,
  // banderola dentro de cuadros de meta; la dedicatoria en el tramo liso
  id: 'logros-barra-brava', name: 'Barra brava de mi hijo', style: 'Varsity', occasion: 'Deportes',
  make: (s) => {
    const fr = frame('cuadros', { width: 7.5, gap: 'bottom' });
    const v = inside(s, fr);
    const { round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'diagonal', a: '#F2B705', b: '#D62839', tile: 8, alpha: 0.25 }),
      frame: fr,
      layers: [
        text('BARRA\nBRAVA', { font: 'Anton', size: round ? 11 : 10.5, color: '#FFFFFF', spacing: 0.4, y: v.y - 0.6, ...drop('#18211D', 0.9) }),
        onBand(s, fr, 'DE MI HIJO', 'bottom', { font: 'Anton', size: 5.2, spacing: 0.5 }),
      ],
    };
  },
};

export default plantilla;
