// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, shape, text, type Template } from '../kit';

const plantilla: Template = {
  order: 2,
  // muñeco de nieve en la Navidad cusqueña, que es de lluvia y no de nieve: sangra por abajo a la derecha, gotitas de sudor
  style: 'Gráfico', occasion: 'Navidad', id: 'stickers-me-derrito', name: 'Navidad sin nieve',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    const navy = '#1D3557';
    return {
      bg: bg({ kind: 'pattern', pattern: 'rayos', a: '#FFC94A', b: '#FFB627', tile: 10 }),
      layers: [
        asset('muneco-nieve', 37 * k, { x: 11 * k, y: 15 * k }),
        shape('gota', 4.2 * k, { x: -5 * k, y: 11 * k, rot: -20, fill: '#2F80C0', name: 'Gota' }),
        text('¡ME\nDERRITO!', { font: 'Anton', size: round ? 9.6 : 8.3, color: navy, spacing: 0.3, x: round ? -7.5 : -8, y: round ? -11.5 : -12.5, rot: -6 }),
      ],
    };
  },
};

export default plantilla;
