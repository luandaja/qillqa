// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, text, type Template } from '../kit';
import { look, drop, slot, bandRect } from './_comun';

/* ---------- Día de la Madre ---------- */
const plantilla: Template = {
  order: 7,
  // análoga cálida (rojo carmín → ámbar): la foto en duotono con las mismas tintas que la banda.
  id: 'fotos-mama-desde', name: 'Mamá desde 1994 (duotono)', style: 'Retro', occasion: 'Día de la Madre',
  make: (s) => {
    const { side, round } = dims(s);
    const E = side / 2 + 1, top = round ? 4.5 : 5;
    return {
      bg: bg({ a: '#A4161A' }),
      layers: [
        slot(-E, -E, E, top, { filter: look({ mode: 'duo', dark: '#7A1414', light: '#FFD166', contrast: 12 }) }),
        bandRect(s, top, '#A4161A'),
        text('Mamá', { font: 'Shrikhand', size: round ? 12 : 11.5, color: '#FFF3D6', y: top + (round ? 8.6 : 8.2), ...drop('#6A0F12', 0.8) }),
        text('DESDE 1994', { font: 'Anton', size: 5, spacing: 0.9, color: '#FFD166', y: top + (round ? 16.4 : 15.6) }),
      ],
    };
  },
};

export default plantilla;
