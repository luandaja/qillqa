// fotos: Fotos: cada plantilla gira alrededor de un hueco de foto (la dueña pone la suya después; el filtro ya viene puesto).
import { asset, bg, dims, text, type Template } from '../kit';
import { look, hole, bandRect } from './_comun';

/* ---------- Graduación ---------- */
const plantilla: Template = {
  order: 2,
  // análoga cálida extendida: oro viejo de fondo, vino en la banda y el birrete, crema en la letra.
  id: 'fotos-clase-2026', name: 'Clase 2026 (arco y birrete)', style: 'Varsity', occasion: 'Graduación',
  make: (s) => {
    const { round } = dims(s);
    const top = round ? 11 : 11.5;
    const a = round ? 36 : 33;
    const ay = top + 2 - a / 2;
    return {
      bg: bg({ kind: 'pattern', pattern: 'estrellas', a: '#F6D98B', b: '#E3AE3E', c: '#F6D98B', tile: 9, alpha: 0.8 }),
      layers: [
        hole('arch', a, 0, ay, { stroke: 1.4, color: '#FFF4E0', filter: look({ contrast: 6 }) }),
        asset('birrete-icono', round ? 15 : 14, { tint: '#7A1530', x: a / 2 - 2.5, y: ay - a / 2 + 5, rot: 18 }),
        bandRect(s, top, '#7A1530'),
        text('CLASE 2026', { font: 'Anton', size: round ? 7.2 : 7.5, color: '#FFF4E0', spacing: 0.5, y: round ? 17.6 : 18.2 }),
      ],
    };
  },
};

export default plantilla;
