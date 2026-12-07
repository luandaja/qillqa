// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, slot, bandRect } from './_comun';

/* ---------- Amistad (2 fotos) ---------- */
const plantilla: Template = {
  order: 9,
  // complementaria: verde azulado profundo + ámbar; las dos fotos separadas por un filete blanco.
  id: 'fotos-complices', name: 'Cómplices (2 fotos)', style: 'Fotos', occasion: 'Amistad',
  make: (s) => {
    const { side, round } = dims(s);
    const E = side / 2 + 1, g = 0.8, top = round ? 9 : 9.5;
    return {
      bg: bg({ a: '#FFFFFF' }),
      layers: [
        slot(-E, -E, -g, top, { name: 'Foto 1', filter: look({ sat: 10 }) }),
        slot(g, -E, E, top, { name: 'Foto 2', filter: look({ sat: 10 }) }),
        bandRect(s, top, '#0F6466'),
        shape('circle', 12, { y: round ? -4 : -3.5, fill: '#F7B32B', stroke: 1, strokeColor: '#FFFFFF', name: 'Insignia' }),
        text('&', { font: 'DM Serif Display', size: 10, color: '#2D1E2F', y: round ? -3.4 : -2.9 }),
        text('CÓMPLICES', { font: 'Anton', size: round ? 7.9 : 8.6, spacing: 0.6, color: '#FFFFFF', y: top + (round ? 7.6 : 7.4) }),
      ],
    };
  },
};

export default plantilla;
