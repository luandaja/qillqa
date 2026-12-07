// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, text, type Template } from '../kit';
import { crisp, racimo } from './_comun';

const plantilla: Template = {
  order: 5,
  // «12» gigante con un racimo de uvas verdes que se le apoya encima
  style: 'Gráfico', occasion: 'Año Nuevo', id: 'temporada-12-uvas', name: '12 uvas',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const purple = '#5A2D8C', lilac = '#E6DAFA', green = '#6BAF3A';
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#D7C4F5', b: lilac, tile: 9 }),
      layers: [
        text('12', { font: 'Titan One', size: 27 * k, color: purple, x: round ? -6.5 : -5, y: 0, ...crisp(1, green) }),
        ...racimo(round ? 12.5 : 12.5, round ? -14.5 : -13.5, 5 * k, green, purple, lilac),
        text('UVAS', { font: 'Archivo Black', size: 6 * k, spacing: 1.2, color: purple, y: 15.5 * k }),
      ],
    };
  },
};

export default plantilla;
