// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, frame, inside, onBand, photo, shape, text, type Template } from '../kit';
import { look, bandText } from './_comun';

/* ---------- Boda ---------- */
const plantilla: Template = {
  order: 8,
  // foto en blanco y negro con borde de encaje, banda verde salvia con la noticia y la fecha en el tramo liso
  id: 'familia-se-casan', name: '¡Se casan! (encaje y foto)', style: 'Fotos', occasion: 'Boda',
  make: (s) => {
    const { side, round } = dims(s);
    const fr = frame('encaje', { a: '#FFFFFF', b: '#A88B5E', width: 7, gap: 'bottom' });
    const v = inside(s, fr);
    const top = v.y + (round ? 3 : 4);
    return {
      bg: bg({ a: '#4F6D5A' }),
      frame: fr,
      layers: [
        photo(side + 2, { filter: look({ mode: 'bn', contrast: 10 }) }),
        shape('rect', side + 4, { h: side / 2 - top + 2, y: (top + side / 2 + 2) / 2, fill: '#4F6D5A', name: 'Banda' }),
        text('¡Se casan!', { font: 'DM Serif Display', size: round ? 7.4 : 6.4, color: '#FFFFFF', y: top + (round ? 6.5 : 5.5) }),
        onBand(s, fr, '12 · 06 · 2027', 'bottom', { ...bandText(7), size: 4, color: '#6E5631' }),
      ],
    };
  },
};

export default plantilla;
