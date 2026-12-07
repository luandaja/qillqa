// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, frame, inside, text, type Template } from '../kit';
import { bandText } from './_comun';

const plantilla: Template = {
  order: 9,
  // choclazo cusqueño dentro del escalonado; QOSQO en la banda
  style: 'Andino', occasion: 'Día del Cusco', id: 'stickers-choclazo', name: '¡Choclazo! (grada)',
  make: (s) => {
    const fr = frame('grada', { width: 8.5, a: '#F4EDE1', b: '#2A9D8F', c: '#264653', gap: 'top' });
    const w = inside(s, fr);
    const green = '#264653';
    return {
      bg: bg({ a: '#F4EDE1' }),
      layers: [
        asset('choclo', w.w * 0.7, { x: w.x - w.r * 0.04, y: w.y - w.r * 0.24, rot: -18 }),
        text('¡CHOCLAZO!', { font: 'Anton', size: 6.6, color: green, spacing: 0.3, x: w.x, y: w.y + w.r * 0.7 }),
        bandText(s, fr, 'QOSQO', 'top', { font: 'Anton', size: 5.6, spacing: 1.2, color: green }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
