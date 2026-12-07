// logros: Logros y ocasiones: cumpleaños, graduación, Día del Maestro, Día del Niño, deportes y memes.
import { bg, dims, frame, inside, text, type Template } from '../kit';
import { manzana } from './_comun';

/* ---------- Día del Maestro ---------- */
const plantilla: Template = {
  order: 5,
  // pizarra con marco de madera, tiza y manzana
  id: 'logros-gracias-profe', name: 'Gracias, profe (pizarra)', style: 'Gráfico', occasion: 'Día del Maestro',
  make: (s) => {
    const { round } = dims(s);
    const fr = frame('liso', { width: 5, a: '#A86B3C', b: '#E2B07A' });
    const v = inside(s, fr);
    const k = v.r / 20;
    return {
      bg: bg({ a: '#2F5D50', grain: 0.35 }),
      frame: fr,
      layers: [
        text('gracias', { font: 'Caveat Variable', size: 9.5 * k, color: '#FFFFFF', y: -9.5 * k, rot: -4 }),
        text('PROFE', { font: 'Anton', size: 12 * k, color: '#F7E08A', spacing: 0.5, y: 2 * k }),
        ...manzana(0, 14 * k, 0.75 * k),
      ],
    };
  },
};

export default plantilla;
