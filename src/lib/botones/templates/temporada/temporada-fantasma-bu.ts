// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { bg, dims, shape, text, type Template } from '../kit';
import { crisp } from './_comun';

const plantilla: Template = {
  order: 8,
  // fantasma que se asoma desde abajo (sangra al corte), «¡BU!» arriba
  style: 'Kawaii', occasion: 'Halloween', id: 'temporada-fantasma-bu', name: 'Fantasma ¡bu!',
  make: (s) => {
    const { side, round } = dims(s);
    const k = round ? 1.12 : 1;
    const purple = '#3B1F5C';
    const gw = 32 * k, gtop = -5 * k, gh = side / 2 - gtop + 2;
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#F59A3A', b: '#EE8420', tile: 9 }),
      layers: [
        shape('arch', gw, { h: gh, y: gtop + gh / 2, fill: '#FFF8EC', name: 'Fantasma' }),
        shape('circle', 4.4 * k, { h: 6.4 * k, x: -5.2 * k, y: gtop + 11 * k, fill: purple, name: 'Ojo' }),
        shape('circle', 4.4 * k, { h: 6.4 * k, x: 5.2 * k, y: gtop + 11 * k, fill: purple, name: 'Ojo' }),
        shape('circle', 3.4 * k, { h: 4.4 * k, y: gtop + 18.5 * k, fill: purple, name: 'Boca' }),
        text('¡BU!', { font: 'Titan One', size: 13 * k, color: purple, y: -15 * k, ...crisp(0.8, '#FFF8EC') }),
      ],
    };
  },
};

export default plantilla;
