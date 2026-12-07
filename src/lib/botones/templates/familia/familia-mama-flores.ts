// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, frame, inside, onBand, photo, type Template } from '../kit';
import { look, bandText } from './_comun';

const plantilla: Template = {
  order: 4,
  // guirnalda de flores alrededor de la foto, el nombre en el tramo liso de abajo
  id: 'familia-mama-flores', name: 'Mamá linda (flores y foto)', style: 'Fotos', occasion: 'Día de la Madre',
  make: (s) => {
    const { side } = dims(s);
    const fr = frame('flores', { width: 8, gap: 'bottom' });
    const v = inside(s, fr);
    return {
      bg: bg({ a: '#F7E7CE' }),
      frame: fr,
      layers: [
        photo(side + 2, { x: v.x, y: v.y, filter: look({ sat: 8, contrast: 5 }) }),
        onBand(s, fr, 'MAMÁ LINDA', 'bottom', { ...bandText(8), size: 5.4, spacing: 0.2, color: '#8C3B1F' }),
      ],
    };
  },
};

export default plantilla;
