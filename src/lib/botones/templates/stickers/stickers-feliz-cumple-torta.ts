// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, frame, inside, type Template } from '../kit';
import { bandText } from './_comun';

/* ---------- Cumpleaños ---------- */
const plantilla: Template = {
  order: 5,
  // torta gigante dentro de un marco de estrellas; saludo en el tramo liso de arriba
  style: 'Kawaii', occasion: 'Cumpleaños', id: 'stickers-feliz-cumple-torta', name: 'Feliz cumple (torta y estrellas)',
  make: (s) => {
    const fr = frame('estrellas', { width: 8.5, a: '#D6245C', b: '#FFD23F', c: '#FFFFFF', gap: 'top' });
    const w = inside(s, fr);
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#FFE3A3', b: '#FFF3D6', tile: 8 }),
      layers: [
        asset('torta', w.w * 0.98, { x: w.x, y: w.y + w.r * 0.06 }),
        bandText(s, fr, 'FELIZ CUMPLE', 'top', { font: 'Anton', size: 5.2, spacing: 0.3, color: '#FFFFFF' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
