// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, text, type Template } from '../kit';

/* ---------- San Valentín ---------- */
const plantilla: Template = {
  order: 4,
  // corazón en llamas que sangra por la esquina; consigna apilada, descentrada a propósito
  style: 'Consignas', occasion: 'San Valentín', id: 'stickers-me-gustas-harto', name: 'Me gustas harto',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.1 : 1;
    const yellow = '#FFD23F';
    return {
      bg: bg({ a: '#2B4A8B' }),
      layers: [
        asset('corazon-fuego', 34 * k, { x: 15.5 * k, y: 16.5 * k, rot: 14 }),
        text('ME\nGUSTAS\nHARTO', { font: 'Anton', size: 10 * k, color: yellow, spacing: 0.3, x: -7 * k, y: -6.5 * k }),
      ],
    };
  },
};

export default plantilla;
