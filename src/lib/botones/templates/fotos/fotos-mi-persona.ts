// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, hole } from './_comun';

/* ---------- Pareja ---------- */
const plantilla: Template = {
  order: 10,
  // análoga cálida suave (crema + tostado) con un solo acento rojo vino en el borde y la cinta; sin rosado ni script.
  id: 'fotos-mi-persona', name: 'Mi persona (corazón)', style: 'Retro', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    const hs = round ? 50 : 46, hy = round ? -2 : -2.5;
    const cy = round ? 15.5 : 15, cw = round ? 46 : 44;
    return {
      bg: bg({ kind: 'pattern', pattern: 'lunares', a: '#E6CFAE', b: '#F8EAD8', tile: 8 }),
      layers: [
        hole('heart', hs, 0, hy, { stroke: 1.4, color: '#9E1B2A', filter: look({ contrast: 6, sat: 6 }) }),
        shape('cinta', cw, { h: cw * 0.3, y: cy, fill: '#9E1B2A', name: 'Cinta' }),
        text('MI PERSONA', { font: 'Archivo Black', size: round ? 4.8 : 4.6, spacing: 0.5, color: '#F8EAD8', y: cy - 0.4 }),
      ],
    };
  },
};

export default plantilla;
