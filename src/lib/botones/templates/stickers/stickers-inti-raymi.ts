// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 8,
  // el inti enorme sale detrás de dos cerros; el nombre de la fiesta va en la falda lisa del cerro
  style: 'Gráfico', occasion: 'Día del Cusco', id: 'stickers-inti-raymi', name: 'Inti Raymi (sol y cerros)',
  make: (s) => {
    const { round, side } = dims(s);
    const k = round ? 1.12 : 1;
    const plum = '#7E1D58';
    const base = 10 * k; // donde empieza la falda lisa
    return {
      bg: bg({ a: '#7CCBE3' }),
      layers: [
        asset('sol', 40 * k, { x: 3 * k, y: -9 * k }),
        shape('triangulo', 40 * k, { h: 26 * k, x: -13 * k, y: base - 12 * k, fill: plum, name: 'Cerro' }),
        shape('triangulo', 34 * k, { h: 20 * k, x: 14 * k, y: base - 9 * k, fill: plum, name: 'Cerro' }),
        shape('rect', side, { h: side / 2 - base + 1, y: (base + side / 2) / 2, fill: plum, name: 'Falda' }),
        text('INTI RAYMI', { font: 'Anton', size: 7.6 * k, color: '#FFD23F', spacing: 0.6, y: base + 6.5 * k }),
      ],
    };
  },
};

export default plantilla;
