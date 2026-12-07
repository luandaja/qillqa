// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, text, type Template } from '../kit';
import { crisp } from './_comun';

const plantilla: Template = {
  order: 6,
  // la edad enorme en serif setentera y un globo que se le escapa por la esquina
  style: 'Retro', occasion: 'Cumpleaños', id: 'stickers-30-y-bacan', name: '30 y bacán (globo)',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.1 : 1;
    const brown = '#8C3B1F';
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F9D9A8', b: '#F7E7CE', tile: 9 }),
      layers: [
        asset('globo', 26 * k, { x: 15 * k, y: -15 * k, rot: -18, flip: true }),
        text('30', { font: 'Shrikhand', size: 26 * k, color: brown, x: -3 * k, y: 0, ...crisp(1, '#E07A5F') }),
        text('Y SIGO BACÁN', { font: 'Anton', size: 5.6 * k, color: brown, spacing: 0.6, y: round ? 16.5 : 16 }),
      ],
    };
  },
};

export default plantilla;
