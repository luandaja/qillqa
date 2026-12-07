// fiesta: Fotos, eventos y fiestas: cumpleaños, promo, baby shower, Navidad, mamá, credenciales.
import { bg, dims, shape, text, type Template } from '../kit';
import { look, fullPhoto } from './_comun';

const plantilla: Template = {
  order: 5,
  style: 'Fiesta', id: 'fiesta-baby-shower', occasion: 'Baby shower', name: 'Baby shower en nube',
  make: (s) => {
    const { F, round } = dims(s);
    const w = F * 1.15;
    const y = round ? 18 : 16;
    return {
      bg: bg({ a: '#A9D6F5' }),
      layers: [
        fullPhoto(s, { filter: look({ bright: 5 }) }),
        shape('nube', w, { name: 'Nube sombra', x: 1.2, y: y - 1.2, fill: '#A9D6F5' }),
        shape('nube', w, { name: 'Nube', y, fill: '#FFF9EC' }),
        text('BABY\nSHOWER', { font: 'Fredoka Variable', weight: 700, size: 6.4, color: '#2D3142', spacing: 0.3, y: y - 1.5 }),
      ],
    };
  },
};

export default plantilla;
