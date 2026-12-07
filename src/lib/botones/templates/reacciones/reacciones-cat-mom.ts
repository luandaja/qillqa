// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 9,
  // silueta de gato gigante teñida que sube desde abajo; «cat mom» en serif gorda
  id: 'reacciones-cat-mom', name: 'Cat mom', style: 'Kawaii', occasion: 'Mascotas',
  make: (s) => {
    const { round } = dims(s);
    return {
      bg: bg({ a: '#FFC8DD' }),
      layers: [
        asset('gato-icono', round ? 46 : 42, { tint: '#4A3B6B', y: round ? 15 : 14 }),
        text('cat mom', { font: 'Shrikhand', size: round ? 8.6 : 8.2, color: '#4A3B6B', y: round ? -15 : -14.5, ...drop('#FFFFFF', 0.7) }),
        asset('patita-icono', 6, { tint: '#E4007C', x: round ? 0 : 0, y: round ? -22.5 : -21.5, rot: 0 }),
      ],
    };
  },
};

export default plantilla;
