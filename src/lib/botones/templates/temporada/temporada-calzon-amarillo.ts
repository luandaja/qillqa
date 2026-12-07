// temporada: Temporada: Navidad, Año Nuevo, Halloween y Canción Criolla (31 de octubre).
import { type TextLayer } from '../../model';
import { bg, dims, shape, text, type Template } from '../kit';
import { crisp } from './_comun';

const plantilla: Template = {
  order: 6,
  // calzón amarillo dibujado (cintura + piernas recortadas) entre dos líneas de texto
  style: 'Chicha', occasion: 'Año Nuevo', id: 'temporada-calzon-amarillo', name: 'Calzón amarillo',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.06 : 1;
    const mag = '#E4007C', yellow = '#FFE500', ink = '#111111';
    const cw = 28 * k, top = -8.5 * k, bh = 13 * k;
    const leg = 19 * k;
    const t: Partial<TextLayer> = { font: 'Anton', size: 9.5, color: '#FFFFFF', spacing: 0.4, ...crisp(0.8, ink) };
    return {
      bg: bg({ a: mag }),
      layers: [
        shape('rect', cw, { h: 3.4 * k, y: top + 1.7 * k, fill: yellow, name: 'Elástico' }),
        shape('rect', cw, { h: bh, y: top + 4.6 * k + bh / 2, fill: yellow, name: 'Calzón' }),
        shape('circle', leg, { x: -cw / 2 - 1 * k, y: top + 4.6 * k + bh + 1.5 * k, fill: mag, name: 'Pierna' }),
        shape('circle', leg, { x: cw / 2 + 1 * k, y: top + 4.6 * k + bh + 1.5 * k, fill: mag, name: 'Pierna' }),
        text('CALZÓN', { ...t, y: round ? -16.5 : -15.5 }),
        text('AMARILLO', { ...t, y: round ? 16.5 : 17, ...(round ? { size: 9.2, spacing: 0.2 } : {}) }),
      ],
    };
  },
};

export default plantilla;
