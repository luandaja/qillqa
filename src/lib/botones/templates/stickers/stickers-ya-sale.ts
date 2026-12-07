// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, frame, inside, type Template } from '../kit';
import { bandText } from './_comun';

/* ---------- Baby shower ---------- */
const plantilla: Template = {
  order: 12,
  // pollito saliendo del huevo dentro del festón
  style: 'Kawaii', occasion: 'Baby shower', id: 'stickers-ya-sale', name: '¡Ya sale! (pollito)',
  make: (s) => {
    const fr = frame('feston', { width: 8, a: '#7CC6B3', b: '#FFFFFF', gap: 'bottom' });
    const w = inside(s, fr);
    return {
      bg: bg({ a: '#FFF6D6' }),
      layers: [
        asset('pollito', w.w * 0.98, { x: w.x, y: w.y - w.r * 0.02 }),
        bandText(s, fr, '¡YA SALE!', 'bottom', { font: 'Anton', size: 5.6, spacing: 0.6, color: '#1D3557' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
