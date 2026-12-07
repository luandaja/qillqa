// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { bg, dims, text, type Template } from '../kit';
import { look, hole } from './_comun';

/* ---------- Memes ---------- */
const plantilla: Template = {
  order: 13,
  // análoga terrosa de afiche del oeste: papel, café tabaco y rojo óxido para el remate.
  id: 'fotos-se-busca', name: 'Se busca (recompensa)', style: 'Punk', occasion: 'Memes',
  make: (s) => {
    const { round } = dims(s);
    const w = round ? 35 : 36, h = round ? 23 : 25;
    return {
      bg: bg({ a: '#F1E0C0', grain: 0.45 }),
      layers: [
        text('SE BUSCA', { font: 'Alfa Slab One', size: round ? 7.3 : 7.4, spacing: 0.4, color: '#3B2314', y: round ? -14.2 : -16.8 }),
        hole('rect', w, 0, round ? 1.8 : 0.6, { h, stroke: 0.9, color: '#3B2314', filter: look({ mode: 'sepia', contrast: 14 }) }),
        text('RECOMPENSA: S/ 5', { font: 'Anton', size: 4.3, spacing: 0.4, color: '#A4161A', y: round ? 18.6 : 18.8 }),
      ],
    };
  },
};

export default plantilla;
