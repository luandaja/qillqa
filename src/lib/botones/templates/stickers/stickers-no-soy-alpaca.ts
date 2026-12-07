// stickers: Stickers: plantillas por ocasión hechas con la biblioteca de assets libres (emoji Fluent, iconos, banderas).
import { asset, bg, dims, text, type Template } from '../kit';
import { crisp } from './_comun';

/* ---------- Día del Cusco ---------- */
const plantilla: Template = {
  order: 7,
  // la llama enorme que sangra por abajo, aclarando quién es
  style: 'Andino', occasion: 'Día del Cusco', id: 'stickers-no-soy-alpaca', name: 'No soy alpaca (llama)',
  make: (s) => {
    const { round } = dims(s);
    const k = round ? 1.12 : 1;
    return {
      bg: bg({ kind: 'pattern', pattern: 'grada', a: '#F2B705', b: '#B3122E', tile: 10, alpha: 0.22 }),
      layers: [
        asset('llama', 36 * k, { x: 4 * k, y: 9 * k }),
        text('NO SOY\nALPACA', { font: 'Anton', size: round ? 9 : 8.4, color: '#F4EDE1', spacing: 0.4, x: round ? 2 : 3, y: round ? -12.5 : -13, ...crisp(0.8, '#1D3557') }),
      ],
    };
  },
};

export default plantilla;
