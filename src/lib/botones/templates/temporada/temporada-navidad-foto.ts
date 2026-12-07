// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, frame, inside, photo, type Template } from '../kit';
import { look, bandText } from './_comun';

/* ---------- Navidad ---------- */
const plantilla: Template = {
  order: 1,
  // foto dentro del marco de acebo; el saludo va escrito en los tramos lisos de la banda
  style: 'Fotos', occasion: 'Navidad', id: 'temporada-navidad-foto', name: 'Jo jo jo (foto con acebo)',
  make: (s) => {
    const fr = frame('acebo', { width: 8.5, gap: 'top' });
    const w = inside(s, fr);
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        photo(w.w + 2, { x: w.x, y: w.y, filter: look({ contrast: 8, sat: 8 }) }),
        bandText(s, fr, 'JO JO JO', 'top', { font: 'Anton', size: 5.4, spacing: 0.6, color: '#D62828' }),
      ],
      frame: fr,
    };
  },
};

export default plantilla;
