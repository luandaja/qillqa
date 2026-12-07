// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, shape, text, type Template } from '../kit';
import { look, slot } from './_comun';

/* ---------- Aniversario (2 fotos: antes y ahora) ---------- */
const plantilla: Template = {
  order: 11,
  // análoga cálida: vino + oro viejo; arriba la foto vieja en sepia, abajo la de hoy a color.
  id: 'fotos-antes-ahora', name: '10 años: antes y ahora', style: 'Premios', occasion: 'Aniversario',
  make: (s) => {
    const { side, round } = dims(s);
    const E = side / 2 + 1, b = round ? 8 : 7.5;
    return {
      bg: bg({ a: '#7A1F2B' }),
      layers: [
        slot(-E, -E, E, -b, { name: 'Foto antes', filter: look({ mode: 'sepia', contrast: 10 }) }),
        slot(-E, b, E, E, { name: 'Foto ahora', filter: look({ sat: 10, contrast: 5 }) }),
        shape('rect', side + 4, { h: 0.7, y: -b + 1.4, fill: '#F2CF7A', name: 'Filete' }),
        shape('rect', side + 4, { h: 0.7, y: b - 1.4, fill: '#F2CF7A', name: 'Filete' }),
        text('10 AÑOS', { font: 'Alfa Slab One', size: round ? 8.4 : 8, spacing: 0.6, color: '#F2CF7A', y: 0.2 }),
      ],
    };
  },
};

export default plantilla;
