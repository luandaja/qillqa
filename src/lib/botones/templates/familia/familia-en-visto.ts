// familia: Familia y ocasiones: San Valentín, Día de la Madre, Día del Padre, baby shower, boda y amistad.
import { bg, dims, shape, text, type Template } from '../kit';
import { drop } from './_comun';

/* ---------- San Valentín ---------- */
const plantilla: Template = {
  order: 1,
  // anti-cursi: corazón partido por un rayo y la frase que todos conocen
  id: 'familia-en-visto', name: 'Me dejaste en visto', style: 'Punk', occasion: 'San Valentín',
  make: (s) => {
    const { round } = dims(s);
    const hy = round ? -4 : -3.5;
    const hw = round ? 23 : 22;
    return {
      bg: bg({ a: '#F4F1EA', grain: 0.25 }),
      layers: [
        text('ME DEJASTE', { font: 'Archivo Black', size: round ? 4.8 : 5.2, color: '#111111', spacing: 0.35, y: round ? -18 : -17.5 }),
        shape('heart', hw, { fill: '#E4002B', y: hy, rot: -8, name: 'Corazón' }),
        shape('rayo', hw * 0.95, { w: hw * 0.3, x: 0.5, y: hy + 0.5, rot: -8, fill: '#F4F1EA', name: 'Grieta' }),
        text('EN VISTO', { font: 'Anton', size: round ? 11.5 : 10.6, color: '#111111', spacing: 0.3, y: round ? 13 : 14, ...drop('#E4002B', 0.8) }),
      ],
    };
  },
};

export default plantilla;
