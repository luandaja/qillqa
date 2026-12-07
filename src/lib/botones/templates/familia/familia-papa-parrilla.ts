// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, shape, text, type Template } from '../kit';
import { drop } from './_comun';

const plantilla: Template = {
  order: 6,
  // camisa de franela a cuadros + banda crema: JEFE gigante
  id: 'familia-papa-parrilla', name: 'Jefe de la parrilla', style: 'Gráfico', occasion: 'Día del Padre',
  make: (s) => {
    const { side, round } = dims(s);
    return {
      bg: bg({ kind: 'pattern', pattern: 'escoces', a: '#6E1414', b: '#C8302C', c: '#F2B705', tile: 16, alpha: 0.75 }),
      layers: [
        shape('rect', side + 4, { h: round ? 27 : 26, fill: '#FFF4E0', name: 'Banda' }),
        text('JEFE', { font: 'Anton', size: round ? 17 : 16, color: '#18211D', spacing: 0.6, y: -2.6, ...drop('#C8302C', 1) }),
        text('DE LA PARRILLA', { font: 'Anton', size: 5, color: '#C8302C', spacing: 0.9, y: round ? 8.4 : 8.2 }),
      ],
    };
  },
};

export default plantilla;
