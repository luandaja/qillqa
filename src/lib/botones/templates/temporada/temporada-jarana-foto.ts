// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, frame, inside, photo, shape, text, type Template } from '../kit';
import { look } from './_comun';

/* ---------- Canción Criolla ---------- */
const plantilla: Template = {
  order: 9,
  // foto en sepia dentro de una guirnalda de claveles rojos; banda roja con «¡JARANA!»
  style: 'Fotos', occasion: 'Canción Criolla', id: 'temporada-jarana-foto', name: '¡Jarana! (foto con claveles)',
  make: (s) => {
    const fr = frame('flores', { a: '#FFF4E0', b: '#C1121F', c: '#2D6A4F', d: '#F2B705' });
    const w = inside(s, fr);
    const { round } = dims(s);
    const size = round ? 5.7 : 5.4, cap = size * 0.78;
    const ty = w.y + (round ? 12 : 12.5);
    const top = ty - cap / 2 - 2.6, bottom = w.y + w.r + 3; // la banda baja hasta debajo del marco
    return {
      bg: bg({ a: '#FFF4E0' }),
      layers: [
        photo(w.w + 2, { x: w.x, y: w.y, filter: look({ mode: 'sepia', contrast: 12 }) }),
        shape('rect', w.w + 4, { h: bottom - top, y: (top + bottom) / 2, fill: '#C1121F', name: 'Banda' }),
        text('¡JARANA!', { font: 'Alfa Slab One', size, color: '#FFF4E0', spacing: 0.3, x: w.x, y: ty }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
