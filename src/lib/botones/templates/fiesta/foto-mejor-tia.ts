// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, photo, shape, text, type Template } from '../kit';
import { look } from './_comun';

const plantilla: Template = {
  order: 3,
  style: 'Fotos', id: 'foto-mejor-tia', occasion: 'Amistad', name: 'La mejor tía (rayos)',
  make: (s) => {
    const { F, round } = dims(s);
    const p = photo(F * 0.72, { y: -1, filter: look({ sat: 10 }) });
    p.mask = { shape: 'circle', size: F * 0.7, stroke: 1.6, color: '#FFF3B0' };
    const w = round ? 58 : 46;
    const cy = round ? 14.5 : 13.5; // centro de la cinta (la banda queda un poco más arriba)
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#E85D04', b: '#FFBA08', tile: 9 }),
      layers: [
        p,
        shape('cinta', w, { name: 'Cinta', y: cy, fill: '#9D0208' }),
        text('LA MEJOR TÍA', { font: 'Bebas Neue', size: round ? 8 : 7.3, color: '#FFF3B0', spacing: 0.3, y: cy - (w * 0.34) * 0.125 + 0.3 }),
      ],
    };
  },
};

export default plantilla;
