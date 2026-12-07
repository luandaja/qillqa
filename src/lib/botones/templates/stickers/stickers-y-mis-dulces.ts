// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, text, type Template } from '../kit';
import { crisp } from './_comun';

/* ---------- Halloween ---------- */
const plantilla: Template = {
  order: 11,
  // calabaza gigante asomando desde abajo pidiendo lo suyo
  style: 'Fiesta', occasion: 'Halloween', id: 'stickers-y-mis-dulces', name: '¿Y mis dulces? (calabaza)',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#7A4FB0', b: '#5E3A87', c: '#7A4FB0', tile: 10 }),
      layers: [
        asset('calabaza', 38 * k, { y: 10 * k }),
        text('¿Y MIS\nDULCES?', { font: 'Titan One', size: 8 * k, color: '#FFB627', spacing: 0.2, y: -14 * k, ...crisp(0.8, '#2E1A47') }),
      ],
    };
  },
};

export default plantilla;
