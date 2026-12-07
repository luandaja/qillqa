// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, frame, inside, onBand, text, type Template } from '../kit';
import { drop, bandText } from './_comun';

/* ---------- Día del Padre ---------- */
const plantilla: Template = {
  order: 5,
  // trofeo de barrio: laureles dorados, PA/PÁ apilado al centro, la frase en los tramos lisos
  id: 'familia-papa-barrio', name: 'El mejor papá del barrio', style: 'Premios', occasion: 'Día del Padre',
  make: (s) => {
    const { round } = dims(s);
    const fr = frame('laurel', { a: '#2A4F86', b: '#E9C46A', width: 8, gap: 'both' });
    const v = inside(s, fr);
    return {
      bg: bg({ a: '#2A4F86' }),
      frame: fr,
      layers: [
        text('PA\nPÁ', { font: 'Alfa Slab One', size: round ? 14 : 12, color: '#F4EDE1', spacing: 0.4, y: v.y + 0.6, ...drop('#152B4F', 0.9) }),
        onBand(s, fr, 'EL MEJOR', 'top', bandText(8)),
        onBand(s, fr, 'DEL BARRIO', 'bottom', bandText(8)),
      ],
    };
  },
};

export default plantilla;
