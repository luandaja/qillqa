// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 7,
  // Bauhaus: mano con corazón teñida, cuarto de círculo en la esquina y «te banco»
  id: 'reacciones-te-banco', name: 'Te banco', style: 'Gráfico', occasion: 'Amistad',
  make: (s) => {
    const { round, side } = dims(s);
    return {
      bg: bg({ a: '#F1FAEE' }),
      layers: [
        shape('cuarto', side * 0.62, { x: -side / 2 + side * 0.31, y: -side / 2 + side * 0.31, rot: 0, fill: '#F7B801', name: 'Cuarto' }),
        asset('mano-corazon', round ? 34 : 30, { tint: '#D62828', x: round ? 2 : 3, y: round ? -4 : -4 }),
        text('TE BANCO', { font: 'Archivo Black', size: round ? 6 : 7, color: '#003049', spacing: 0.4, y: round ? 16 : 17 }),
      ],
    };
  },
};

export default plantilla;
