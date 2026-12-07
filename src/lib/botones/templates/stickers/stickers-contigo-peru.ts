// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, shape, text, type Template } from '../kit';

/* ---------- Fiestas Patrias ---------- */
const plantilla: Template = {
  order: 10,
  // bandera como sticker inclinado (borde blanco y sombra) entre «CONTIGO» y un «PERÚ» gordo
  style: 'Varsity', occasion: 'Fiestas Patrias', id: 'stickers-contigo-peru', name: 'Contigo, Perú (bandera)',
  make: (s) => {
    const { round } = dims(s);
    const red = '#C20E1F';
    const fw = round ? 32 : 28, fh = fw / 1.5, fy = round ? -2 : -3.5, rot = -7;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FBE3DF', b: '#FFF6EC', tile: 9 }),
      layers: [
        shape('rect', fw + 3.2, { h: fh + 3.2, x: 1, y: fy + 1, rot, fill: '#8E0B18', name: 'Sombra' }),
        shape('rect', fw + 3.2, { h: fh + 3.2, y: fy, rot, fill: '#FFFFFF', name: 'Borde' }),
        asset('peru', fw, { y: fy, rot }),
        text('CONTIGO', { font: 'Anton', size: 5.6, color: red, spacing: 1.4, y: round ? -19.5 : -19.5 }),
        text('PERÚ', { font: 'Alfa Slab One', size: 9, color: red, spacing: 0.4, y: round ? 19 : 17.5 }),
      ],
    };
  },
};

export default plantilla;
