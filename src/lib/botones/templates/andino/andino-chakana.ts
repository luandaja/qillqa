// andino: Andino (tocapu, chakana, grada, kené) y Chicha (afiche flúor peruano en colores que sí salen en impresora casera).
import { bg, dims, shape, text, type Template } from '../kit';
import { capAt } from './_comun';

const plantilla: Template = {
  order: 7,
  style: 'Andino', id: 'andino-chakana', name: 'Chakana allin',
  make: (s) => {
    const { side } = dims(s);
    const u = side / 5; // un escalón de la chakana
    return {
      bg: bg({ a: '#F28C28' }),
      layers: [
        shape('chakana', side, { x: 1, y: 1, fill: '#6A0F49', name: 'Sombra' }),
        shape('chakana', side, { fill: '#B3122E', name: 'Chakana' }),
        text('ALLIN', { font: 'Anton', size: u * 1.25, color: '#FFF4E0', y: capAt('Anton', u * 1.25, -u * 0.3) }),
        text('KAWSAY', { font: 'Anton', size: u * 0.38, spacing: 0.8, color: '#FFF4E0', y: capAt('Anton', u * 0.38, u * 1.05) }),
      ],
    };
  },
};

export default plantilla;
