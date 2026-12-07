// reacciones: Reacciones: memes hechos solo con la biblioteca libre (caras Fluent, iconos teñidos), amistad,
import { asset, band, bg, dims, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // insignia: banda con «lunes / otra vez» y la cara derretida gigante al centro; rayas en las esquinas
  id: 'reacciones-lunes', name: 'Lunes otra vez', style: 'Gráfico', occasion: 'Memes',
  make: (s) => {
    const { round, R } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayas', a: '#B8C7E0', b: '#D6E0F0', tile: 8, rot: 45 }),
      layers: [
        ...band(s, 'LUNES', 'OTRA VEZ', { inset: round ? 2 : 0.5, size: round ? 6 : 5.2, color: '#3D5A80', ink: '#FFFFFF', font: 'Anton', spacing: 0.6 }),
        asset('derretido', (R - (round ? 10 : 8.5)) * 2 * 0.92, { y: 1 }),
      ],
    };
  },
};

export default plantilla;
