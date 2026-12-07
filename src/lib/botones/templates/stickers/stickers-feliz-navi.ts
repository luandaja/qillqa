// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, frame, inside, type Template } from '../kit';
import { bandText } from './_comun';

/* ---------- Navidad ---------- */
const plantilla: Template = {
  order: 1,
  // arbolito enorme dentro de las luces; «¡FELIZ NAVI!» en el tramo liso de abajo
  style: 'Fiesta', occasion: 'Navidad', id: 'stickers-feliz-navi', name: '¡Feliz Navi! (arbolito con luces)',
  make: (s) => {
    const fr = frame('luces', { width: 8.5, a: '#1E6B3A', b: '#FFFFFF', c: '#FFD23F', d: '#FF8FAB', gap: 'bottom' });
    const w = inside(s, fr);
    return {
      bg: bg({ a: '#FFF4E0' }),
      layers: [
        asset('arbol-navidad', w.w * 1.18, { x: w.x, y: w.y + w.r * 0.14 }),
        bandText(s, fr, '¡FELIZ NAVI!', 'bottom', { font: 'Anton', size: 5.6, spacing: 0.5, color: '#FFFFFF' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
