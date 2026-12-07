// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, frame, inside, photo, text, type Template } from '../kit';
import { look } from './_comun';

/* ---------- Amistad ---------- */
const plantilla: Template = {
  order: 9,
  // polaroid: la foto arriba y la dedicatoria escrita con plumón en el borde ancho de abajo
  id: 'familia-amigas-polaroid', name: 'Amigas x siempre (polaroid)', style: 'Fotos', occasion: 'Amistad',
  make: (s) => {
    const { round } = dims(s);
    const fr = frame('polaroid', { width: 6 });
    const v = inside(s, fr);
    return {
      bg: bg({ a: '#FBFAF6' }),
      frame: fr,
      layers: [
        photo(v.w + 4, { x: v.x, y: v.y, filter: look({ sat: 10, contrast: 6 }) }),
        text('AMIGAS\nX SIEMPRE', { font: 'Permanent Marker', size: round ? 5.2 : 6, color: '#2B59C3', rot: -3, y: round ? 18.4 : 16.9 }),
      ],
    };
  },
};

export default plantilla;
