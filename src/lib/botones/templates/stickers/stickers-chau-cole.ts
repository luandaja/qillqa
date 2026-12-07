// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, frame, inside, text, type Template } from '../kit';
import { crisp } from './_comun';

/* ---------- Graduación ---------- */
const plantilla: Template = {
  order: 13,
  // birrete volando sobre la despedida, entre laureles
  style: 'Premios', occasion: 'Graduación', id: 'stickers-chau-cole', name: '¡Chau, cole! (birrete)',
  make: (s) => {
    const fr = frame('laurel', { width: 6.5, a: '#264A7A', b: '#E9C46A' });
    const w = inside(s, fr);
    const navy = '#264A7A';
    return {
      bg: bg({ a: '#FFF4E0' }),
      layers: [
        asset('birrete', w.w * 0.56, { x: w.x + w.r * 0.14, y: w.y - w.r * 0.48, rot: -14 }),
        text('¡CHAU,\nCOLE!', { font: 'Anton', size: 9.6 * (w.r / 18.5), color: navy, spacing: 0.4, x: w.x, y: w.y + w.r * 0.28, ...crisp(0.8, '#E9C46A') }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
