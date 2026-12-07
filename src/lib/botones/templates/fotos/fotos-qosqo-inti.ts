// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole, bandRect } from './_comun';

/* ---------- Día del Cusco ---------- */
const plantilla: Template = {
  order: 16,
  // tríada andina: carmesí (fondo), oro (inti) y azul tocapu (banda). La foto es la cara del sol.
  id: 'fotos-qosqo-inti', name: 'Qosqo (foto en el inti)', style: 'Andino', occasion: 'Día del Cusco',
  make: (s) => {
    const { round } = dims(s);
    const y = round ? -5 : -4.5, sun = round ? 53 : 48, d = round ? 35 : 32;
    const top = round ? 13 : 13.5;
    return {
      bg: bg({ kind: 'pattern', pattern: 'chakana', a: '#C42A3F', b: '#B3122E', tile: 10, alpha: 0.8 }),
      layers: [
        shape('sol', sun, { y, fill: '#F2B705', name: 'Inti' }),
        hole('circle', d, 0, y, { stroke: 1.4, color: '#1D3557', filter: look({ sat: 10, contrast: 6 }) }),
        bandRect(s, top, '#1D3557'),
        text('QOSQO', { font: 'Anton', size: 9, spacing: 1.6, color: '#F2B705', y: round ? 19.5 : 19.2 }),
      ],
    };
  },
};

export default plantilla;
